require('dotenv').config();
const mongoose = require('mongoose');
const Problem = require('./models/Problem');

const problems = [
  {
    title: "Sum of Two Numbers",
    statement: "Read two integers a and b from input, separated by a space. Print their sum.",
    difficulty: "easy",
    tags: ["math", "basics"],
    sampleTestCases: [
      { input: "3 4", expectedOutput: "7" },
      { input: "10 20", expectedOutput: "30" },
      { input: "-5 5", expectedOutput: "0" }
    ]
  },
  {
    title: "Reverse a String",
    statement: "Read a single string from input. Print the string reversed.",
    difficulty: "easy",
    tags: ["strings"],
    sampleTestCases: [
      { input: "hello", expectedOutput: "olleh" },
      { input: "world", expectedOutput: "dlrow" },
      { input: "a", expectedOutput: "a" }
    ]
  },
  {
    title: "Find Maximum in Array",
    statement: "Read an integer n, then n space-separated integers. Print the maximum value.",
    difficulty: "easy",
    tags: ["arrays"],
    sampleTestCases: [
      { input: "5\n3 7 2 9 4", expectedOutput: "9" },
      { input: "3\n1 1 1", expectedOutput: "1" },
      { input: "4\n-5 -2 -8 -1", expectedOutput: "-1" }
    ]
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected, seeding...');
    await Problem.deleteMany({}); // clear existing problems first, avoid duplicates on re-run
    await Problem.insertMany(problems);
    console.log(`Seeded ${problems.length} problems`);
    mongoose.disconnect();
  })
  .catch(err => console.error('Seed error:', err.message));