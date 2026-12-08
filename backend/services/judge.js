const axios = require('axios');

const PISTON_URL = process.env.PISTON_URL || 'http://localhost:2000/api/v2/execute';
const JUDGE0_URL = process.env.JUDGE0_URL || 'https://judge0-ce.p.rapidapi.com/submissions';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY;
const JUDGE0_API_HOST = process.env.JUDGE0_API_HOST || 'judge0-ce.p.rapidapi.com';

const JUDGE0_LANGUAGE_IDS = {
    cpp: 54,        // C++ (GCC 9.2.0)
    python: 71,     // Python (3.8.1)
    javascript: 63, // JavaScript (Node.js)
    java: 62        // Java (OpenJDK)
};

function encodeBase64(str = '') {
    return Buffer.from(str, 'utf8').toString('base64');
}

function decodeBase64(str) {
    if (!str) return '';
    return Buffer.from(str, 'base64').toString('utf8');
}

async function runWithJudge0(language, code, stdin = '') {
    const languageId = JUDGE0_LANGUAGE_IDS[language];
    if (!languageId) {
        throw new Error(`Unsupported language for Judge0: ${language}`);
    }

    const headers = { 'Content-Type': 'application/json' };
    if (JUDGE0_API_KEY) {
        headers['X-RapidAPI-Key'] = JUDGE0_API_KEY;
        headers['X-RapidAPI-Host'] = JUDGE0_API_HOST;
    }

    const res = await axios.post(
        `${JUDGE0_URL}?base64_encoded=true&wait=true`,
        {
            source_code: encodeBase64(code),
            language_id: languageId,
            stdin: encodeBase64(stdin)
        },
        { headers }
    );

    const data = res.data;
    const statusId = data.status?.id;
    const stdout = decodeBase64(data.stdout);
    const stderr = decodeBase64(data.stderr);
    const compileOutput = decodeBase64(data.compile_output);
    const message = decodeBase64(data.message);

    // Normalize into the same shape as Piston so judgeSubmission works uniformly
    const isCompileError = statusId === 6;
    const isTLE = statusId === 5;
    const isRuntimeError = statusId >= 7 && statusId <= 14;

    return {
        compile: {
            code: isCompileError ? 1 : 0,
            output: compileOutput
        },
        run: {
            stdout,
            stderr: stderr || message,
            code: isRuntimeError || isTLE ? 1 : 0,
            signal: isTLE ? 'SIGKILL' : null
        }
    };
}

async function runWithPiston(language, code, stdin = '') {
    const submitRes = await axios.post(
        PISTON_URL,
        {
            language: language,
            version: '*',
            files: [{ content: code }],
            stdin: stdin
        }
    );
    return submitRes.data;
}

async function runCode(language, code, stdin = '') {
    if (JUDGE0_API_KEY || process.env.JUDGE0_URL) {
        return runWithJudge0(language, code, stdin);
    }
    return runWithPiston(language, code, stdin);
}

function checkTestCase(actualOutput, expectedOutput) {
    return (actualOutput || '').trim() === expectedOutput.trim();
}

async function judgeSubmission(language, code, testCases) {
    const results = [];
    for (const test of testCases) {
        const result = await runCode(language, code, test.input);
        const compileError = result.compile?.code
            ? result.compile.output || result.compile.stderr || 'Compilation failed'
            : '';
        const runtimeStdout = result.run ? result.run.stdout : '';
        const runtimeStderr = result.run ? result.run.stderr : '';
        const isTLE = result.run && (result.run.signal === 'SIGKILL' || result.run.signal === 'SIGTERM');
        const hasRuntimeError = !result.run || result.run.code !== 0 || Boolean(result.run.signal);

        let status = 'Accepted';
        if (compileError) {
            status = 'Compilation Error';
        } else if (isTLE) {
            status = 'Time Limit Exceeded';
        } else if (hasRuntimeError) {
            status = 'Runtime Error';
        } else if (!checkTestCase(runtimeStdout, test.expectedOutput)) {
            status = 'Wrong Answer';
        }

        const error = compileError || runtimeStderr || (isTLE ? 'Time Limit Exceeded' : (result.run && result.run.signal ? `Terminated with signal ${result.run.signal}` : ''));
        const passed = status === 'Accepted';

        results.push({
            input: test.input,
            expected: test.expectedOutput,
            actual: runtimeStdout,
            passed,
            error,
            status
        });
    }
    return results;
}

// ---- Test run (only runs when executed directly) ----
if (require.main === module) {
    const cppCode = `
#include <iostream>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
`;

    const testCases = [
        { input: '3 4', expectedOutput: '7' },
        { input: '10 20', expectedOutput: '30' },
        { input: '-5 5', expectedOutput: '0' }
    ];

    judgeSubmission('cpp', cppCode, testCases)
        .then(results => console.log(JSON.stringify(results, null, 2)))
        .catch(err => console.error('Error:', err.response ? err.response.data : err.message));
}

module.exports = { judgeSubmission, runCode };
