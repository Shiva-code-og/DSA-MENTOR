const express = require('express') 
const Submission = require('../models/Submission') 
const Problem = require('../models/Problem')
const {judgeSubmission} = require('../services/judge')
const auth = require('../middleware/auth')
const { estimateComplexity, generateHint, evaluateApproach } = require('../services/ai');
const router = express.Router() ; 
const { empiricalCheck } = require('../services/complexity');

router.post('/',auth,async (req,res) => {
    try {
        const {problemId , code , language} = req.body ; 
        const problem = await Problem.findById(problemId) ; 
        if (!problem) return res.status(404).json({error:'Problem Not Found'})
        
        if (!problem.sampleTestCases?.length) {
            return res.status(422).json({ error: 'This problem has no test cases configured' });
        }

        const results = await judgeSubmission(language,code,problem.sampleTestCases) 
        const status = results.every(r=>r.passed) ? 'passed' : 'failed'
        let aiComplexity = null 
        try {
            aiComplexity = await estimateComplexity(code, language);
        } catch (err) {
            console.error('AI complexity estimation failed:', err.message);
        }
            const submission = await Submission.create({
            userId : req.userId , 
            problemId,
            code,
            language,
            status,
            results,
            aiComplexity
        })
        res.status(201).json(submission) 
        
    } catch (err) {
        res.status(500).json({error:err.message}) 
    }
})

// Get a specific submission by id 


router.get('/:id',auth,async (req,res) => {
    try {
        const submission = await Submission.findOne({ _id: req.params.id, userId: req.userId });
        if (!submission) return res.status(404).json({error:'Submission Not Found'}) ;
        res.json(submission)
    } catch (err) {
        res.status(500).json({error:err.message})
    }
})

// Get all submissions by the logged-in user 

router.get('/',auth , async (req,res) => {
    try {
        const submissions = await Submission.find({userId: req.userId}).populate('problemId','title difficulty').sort({ createdAt: -1 })
        res.json(submissions)
    } catch (err) {
        res.status(500).json({error:err.message}) 
    }
})

router.post('/:id/hint', auth, async (req, res) => {
  try {
    const { hintLevel } = req.body; // 1, 2, or 3
    const submission = await Submission.findOne({ _id: req.params.id, userId: req.userId }).populate('problemId');
    if (!submission) return res.status(404).json({ error: 'Submission not found' });

    const failedCase = submission.results.find(r => !r.passed);
    if (!failedCase) return res.json({ message: 'All tests passed, no hint needed' });

    const hint = await generateHint(
      submission.problemId.statement,
      submission.code,
      failedCase,
      hintLevel || 1
    );
    res.json({ hint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id/empirical-complexity', auth, async (req, res) => {
  try {
    const submission = await Submission.findOne({ _id: req.params.id, userId: req.userId });
    if (!submission) return res.status(404).json({ error: 'Submission not found' });

    const timings = await empiricalCheck(submission.language, submission.code);
    res.json({ timings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Evaluate user's approach — structured AI feedback
router.post('/:id/evaluate', auth, async (req, res) => {
  try {
    const submission = await Submission.findOne({ _id: req.params.id, userId: req.userId }).populate('problemId');
    if (!submission) return res.status(404).json({ error: 'Submission not found' });

    const feedback = await evaluateApproach(
      submission.problemId.statement,
      submission.code,
      submission.language,
      submission.results
    );
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router
