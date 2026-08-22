const mongoose = require('mongoose');

const customSubmissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problemStatement: { type: String, required: true },
  code: { type: String, required: true },
  language: { type: String, required: true, default: 'cpp' },
  aiEvaluation: {
    summary: String,
    verdict: String,
    timeComplexity: String,
    spaceComplexity: String,
    complexityReasoning: String,
    whatYouDidRight: String,
    issues: [String],
    direction: String,
    testCases: [
      { input: String, expected: String, explanation: String }
    ],
    optimalSolution: {
      approach: String,
      walkthrough: String,
      optimalCode: String,
      timeComplexity: String,
      spaceComplexity: String
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('CustomSubmission', customSubmissionSchema);
