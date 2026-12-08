const Groq = require('groq-sdk');
const { OpenAI } = require('openai');

const requestOptions = { timeout: 25000, maxRetries: 0 };
const groq = process.env.GROQ_API_KEY
  ? new Groq({ ...requestOptions, apiKey: process.env.GROQ_API_KEY })
  : null;
const deepseek = process.env.DEEPSEEK_API_KEY 
  ? new OpenAI({ ...requestOptions, baseURL: 'https://api.deepseek.com', apiKey: process.env.DEEPSEEK_API_KEY })
  : null;

const GROQ_MODEL = 'openai/gpt-oss-20b';
const GROQ_DEEP_MODEL = 'openai/gpt-oss-120b';

async function chat(prompt, useDeepThinking = false, parse = value => value, jsonObject = false) {
    const groqProvider = { client: groq, model: useDeepThinking ? GROQ_DEEP_MODEL : GROQ_MODEL };
    const deepseekProvider = { client: deepseek, model: 'deepseek-chat' };
    const providers = useDeepThinking
        ? [deepseekProvider, groqProvider]
        : [groqProvider, deepseekProvider];

    for (const { client, model } of providers) {
        if (!client) continue;
        try {
            const completion = await client.chat.completions.create({
                model,
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.2,
                ...(jsonObject && { response_format: { type: 'json_object' } }),
            });
            const content = completion.choices?.[0]?.message?.content?.trim();
            if (!content) throw new Error('Empty AI response');
            return parse(content);
        } catch (err) {
            console.warn('AI response failed:', model, err.status || err.code || err.name);
        }
    }
    throw Object.assign(new Error('The AI service is unavailable. Please try again shortly.'), { status: 503 });
}

function parseJson(content) {
    return JSON.parse(content.replace(/^\x60\x60\x60(?:json)?\s*([\s\S]*?)\s*\x60\x60\x60$/i, '$1'));
}

function parseCustomEvaluation(content) {
    const evaluation = parseJson(content);
    const isText = value => typeof value === 'string';
    const fields = ['summary', 'verdict', 'timeComplexity', 'spaceComplexity',
        'complexityReasoning', 'whatYouDidRight', 'direction'];
    const solutionFields = ['approach', 'walkthrough', 'optimalCode', 'timeComplexity', 'spaceComplexity'];
    if (!fields.every(field => isText(evaluation?.[field]) && evaluation[field].trim()) ||
        !Array.isArray(evaluation.issues) || !evaluation.issues.every(isText) ||
        !Array.isArray(evaluation.testCases) ||
        !evaluation.testCases.every(test => ['input', 'expected', 'explanation'].every(field => isText(test?.[field]))) ||
        !solutionFields.every(field => isText(evaluation.optimalSolution?.[field]) && evaluation.optimalSolution[field].trim())) {
        throw new Error('Incomplete evaluation response');
    }
    return evaluation;
}

// Estimate time/space complexity of user code
async function estimateComplexity(code, language) {
    const prompt = `Analyze this ${language} code and estimate its time and space complexity.

Code:
${code}

Respond with ONLY valid JSON, no markdown formatting, no backticks:
{"time": "O(...)", "space": "O(...)", "reasoning": "one sentence explanation"}`;

    return chat(prompt, false, parseJson, true);
}

// Generate edge-case test cases for a problem
async function generateTestCases(problemStatement) {
    const prompt = `Given this problem statement, generate 5 edge case test cases: empty/minimal input, maximum reasonable size, duplicate values, negative numbers if applicable, and one boundary value case.

Problem: ${problemStatement}

Respond with ONLY a valid JSON array, no markdown formatting, no backticks:
[{"input": "...", "expectedOutput": "...", "category": "..."}]`;

    return chat(prompt, false, parseJson);
}

// Socratic hint — progressively more specific
async function generateHint(problemStatement, userCode, failedTestCase, hintLevel = 2) {
    const levelInstructions = {
        1: "Give a very vague, high-level nudge. Do not mention specific data structures or algorithms.",
        2: "Give a more specific hint about which part of the logic is likely wrong.",
        3: "Point to the almost-exact issue but still don't give the corrected code.",
        low: "Give a very vague, high-level nudge. Do not mention specific data structures or algorithms.",
        medium: "Give a more specific hint about which part of the logic is likely wrong.",
        high: "Point to the almost-exact issue but still don't give the corrected code."
    };

    const testCase = Array.isArray(failedTestCase) ? (failedTestCase[0] || {}) : (failedTestCase || {});

    const prompt = `Problem: ${problemStatement}
User's code: ${userCode}
Failed on input: ${testCase.input || 'N/A'}, expected: ${testCase.expected || testCase.expectedOutput || 'N/A'}, got: ${testCase.actual || 'N/A'}
${levelInstructions[hintLevel] || levelInstructions[2]}
Respond with ONLY the hint text, 2-3 sentences, phrased as a guiding question where possible.`;

    return await chat(prompt, false);
}

// Evaluate user's approach — structured feedback
async function evaluateApproach(problemStatement, code, language, results, useDeepThinking = false) {
    const failedCount = results.filter(r => !r.passed).length;
    const totalCount = results.length;
    const failedCases = results.filter(r => !r.passed).slice(0, 2);

    const prompt = `You are a senior software engineer doing a code review for a developer learning DSA.

Problem: ${problemStatement}

User's ${language} code (supports LeetCode class/method style OR Competitive Programming stdin/stdout format):
${code}

Test results: ${totalCount - failedCount}/${totalCount} passed.
${failedCases.length > 0 ? `Failed on: ${failedCases.map(t => `input="${t.input}", expected="${t.expected}", got="${t.actual}"`).join(' | ')}` : ''}

Give structured feedback. Respond with ONLY valid JSON, no markdown:
{
  "whatYouDidRight": "1-2 sentences about what is correct or good in their approach",
  "issues": "1-3 sentences about what is wrong, unhandled edge cases, or inefficiencies",
  "direction": "1-2 sentences pointing them toward the right approach WITHOUT giving the solution",
  "complexityNote": "brief note on their current time/space complexity and what optimal looks like"
}`;

    return chat(prompt, useDeepThinking, parseJson, true);
}

// Full solution reveal — approach + walkthrough + optimal code
async function getSolution(problemStatement, language, useDeepThinking = false) {
    const lang = language === 'python' ? 'Python' : 'C++';

    const prompt = `You are a world-class DSA competitive programmer and LeetCode mentor. A student wants to understand the exact optimal solution to this problem.

Problem Statement:
${problemStatement}

Provide a 100% correct, runnable, optimal solution. 
IMPORTANT FORMATTING RULES:
- Seamlessly support both LeetCode method style (class Solution / function signature) and competitive programming standard input/output format.
- If the problem explicitly asks for standard input (cin / input()), include a runnable main() driver with standard I/O.
- If the problem is in LeetCode format, provide the clean class Solution / function with standard types (vector, unordered_map, list, etc.) along with a concise example driver.
- Ensure the code handles edge cases (empty inputs, single element, negative numbers, large constraints).

Respond with ONLY valid JSON, no markdown formatting outside JSON, no backticks:
{
  "approach": "2-3 sentences explaining the core algorithm/intuition — name the algorithmic technique (e.g. Monotonic Stack, Two Pointers, Dynamic Programming, Hash Map), and explain WHY it is optimal.",
  "walkthrough": "Step-by-step trace through one concrete example showing the state of variables/data structures at each step.",
  "optimalCode": "Complete, clean, commented ${lang} solution",
  "timeComplexity": "O(...) with clear mathematical reason",
  "spaceComplexity": "O(...) with clear memory allocation reason"
}`;

    return chat(prompt, useDeepThinking, parseJson, true);
}

// Comprehensive evaluation of a custom user-submitted problem & code (LeetCode style or CP style)
async function evaluateCustomProblem(problemStatement, code, language, useDeepThinking = false, sampleInput = '') {
    const lang = language === 'python' ? 'Python' : 'C++';

    const prompt = `You are an expert DSA mentor AI evaluating a student's custom problem and their submitted code.

Problem Statement (from LeetCode, Codeforces, or custom interview):
${problemStatement}

Student's ${lang} Code (supports LeetCode class Solution, standalone functions, or full CP main() programs):
${code}

${sampleInput ? `Include a predicted result for this input in your analysis: ${sampleInput}` : ''}

Perform a complete deep analysis of their algorithm and code logic regardless of whether they wrote a LeetCode class method or a full main() script.
Respond with ONLY valid JSON, no markdown formatting, no backticks:
{
  "summary": "1-2 sentence high level overview of whether this code solves the problem and how well",
  "verdict": "Accepted / Logic Error / Edge Case Failure / Inefficient Approach / Syntax Error",
  "timeComplexity": "O(...)",
  "spaceComplexity": "O(...)",
  "complexityReasoning": "One sentence explaining the time & space complexity",
  "whatYouDidRight": "1-2 sentences highlighting the positive aspects of the code structure or algorithmic choices",
  "issues": [
    "Specific issue or unhandled edge case 1",
    "Specific issue or inefficiency 2"
  ],
  "direction": "1-2 guiding hints on how to fix or optimize this approach",
  "testCases": [
    { "input": "sample input 1", "expected": "expected output", "explanation": "why this is a good test case" },
    { "input": "sample input 2 (edge case)", "expected": "expected output", "explanation": "boundary/edge case" }
  ],
  "optimalSolution": {
    "approach": "Detailed explanation of the optimal algorithmic technique",
    "walkthrough": "Step-by-step trace through an example",
    "optimalCode": "Clean, optimal, commented ${lang} code (compatible with LeetCode format)",
    "timeComplexity": "O(...)",
    "spaceComplexity": "O(...)"
  }
}`;

    return chat(prompt, useDeepThinking, parseCustomEvaluation, true);
}

module.exports = { 
  estimateComplexity, 
  generateTestCases, 
  generateHint, 
  evaluateApproach, 
  getSolution, 
  evaluateCustomProblem 
};