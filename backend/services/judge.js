const axios = require('axios');

const PISTON_URL = 'http://localhost:2000/api/v2/execute';

async function runCode(language, code, stdin = '') {
    const submitRes = await axios.post(
        PISTON_URL,
        {
            language: language,
            version: '*',
            files: [
                {
                    content: code
                }
            ],
            stdin: stdin
        }
    );
    return submitRes.data;
}

function checkTestCase(actualOutput, expectedOutput) {
    return (actualOutput || '').trim() === expectedOutput.trim();
}

async function judgeSubmission(language, code, testCases) {
    const results = [];
    for (const test of testCases) {
        const result = await runCode(language, code, test.input);
        const compileError = result.compile && result.compile.code !== 0 ? result.compile.output : '';
        const runtimeStdout = result.run ? result.run.stdout : '';
        const runtimeStderr = result.run ? result.run.stderr : '';
        const isTLE = result.run && (result.run.signal === 'SIGKILL' || result.run.signal === 'SIGTERM');
        const hasRuntimeError = !result.run || result.run.code !== 0 || result.run.signal !== null;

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

    const pythonCode = `
a, b = map(int, input().split())
print(a + b)
`;

    judgeSubmission('python', pythonCode, testCases)
        .then(results => console.log(JSON.stringify(results, null, 2)))
        .catch(err => console.error('Error:', err.response ? err.response.data : err.message));

    const infiniteLoopCode = `
#include <iostream>
using namespace std;
int main() {
    while(true) {}
    return 0;
}
`;

    const wrongCppCode = `
#include <iostream>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    cout << a - b << endl;
    return 0;
}
`;

    judgeSubmission('cpp', wrongCppCode, testCases)
        .then(results => console.log(JSON.stringify(results, null, 2)))
        .catch(err => console.error('Error:', err.response ? err.response.data : err.message));

    judgeSubmission('cpp', infiniteLoopCode, [{ input: '', expectedOutput: '' }])
        .then(results => console.log(JSON.stringify(results, null, 2)))
        .catch(err => console.error('Error:', err.response ? err.response.data : err.message));
}

module.exports = {judgeSubmission,runCode}