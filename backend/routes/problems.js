const express = require('express');
const Problem = require('../models/Problem');
const CustomSubmission = require('../models/CustomSubmission');
const auth = require('../middleware/auth');

const router = express.Router();
const { generateTestCases, generateHint, getSolution, evaluateCustomProblem } = require('../services/ai');

// Evaluate any custom user problem + code & save to user's history
router.post('/custom-evaluate', auth, async (req, res) => {
  try {
    const { problemStatement, code, language = 'cpp', useDeepThinking = false, save = true, sampleInput = '' } = req.body;
    if (typeof problemStatement !== 'string' || !problemStatement.trim() ||
        typeof code !== 'string' || !code.trim()) {
      return res.status(400).json({ error: 'Problem statement and code are required' });
    }

    if (!['cpp', 'python'].includes(language) || typeof sampleInput !== 'string') {
      return res.status(400).json({ error: 'Invalid language or sample input' });
    }
    const evaluation = await evaluateCustomProblem(problemStatement, code, language, useDeepThinking === true, sampleInput);
    if (save === false) return res.json(evaluation);
    
    // Save to user's personal history
    const saved = await CustomSubmission.create({
      userId: req.userId,
      problemStatement,
      code,
      language,
      aiEvaluation: evaluation
    });

    res.json({
      ...evaluation,
      savedId: saved._id,
      createdAt: saved.createdAt
    });
  } catch (err) {
    res.status(err.status === 503 ? 503 : 500).json({
      error: err.status === 503 ? err.message : 'Could not save your evaluation. Please try again.'
    });
  }
});

router.post('/workspace/hint', auth, async (req, res) => {
  try {
    const { problemStatement, code, hintLevel } = req.body;
    const hint = await generateHint(problemStatement, code, null, hintLevel);
    res.json({ hint });
  } catch (err) {
    res.status(err.status === 503 ? 503 : 500).json({ error: err.message });
  }
});

router.post('/workspace/solution', auth, async (req, res) => {
  try {
    const { problemStatement, language, useDeepThinking } = req.body;
    res.json(await getSolution(problemStatement, language, useDeepThinking));
  } catch (err) {
    res.status(err.status === 503 ? 503 : 500).json({ error: err.message });
  }
});

// Get user's custom question history
router.get('/custom-history', auth, async (req, res) => {
  try {
    const history = await CustomSubmission.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single saved custom problem item
router.get('/custom-history/:id', auth, async (req, res) => {
  try {
    const item = await CustomSubmission.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ error: 'History item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { difficulty, tag } = req.query;
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;
    if (tag) filter.tags = tag;

    const problems = await Problem.find(filter).select('-sampleTestCases');
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });
    res.json(problem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/generate-tests', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const generatedTests = await generateTestCases(problem.statement);
    res.json(generatedTests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Full solution reveal: approach + walkthrough + optimal code
router.post('/:id/solution', auth, async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const { language = 'cpp', useDeepThinking = false } = req.body;
    const solution = await getSolution(problem.statement, language, useDeepThinking);
    res.json(solution);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;