const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');
const Submission = require('../models/Submission');
const CustomSubmission = require('../models/CustomSubmission');

const router = express.Router();

// SIGNUP
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists with this email' });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, passwordHash });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Compute consecutive daily activity streak ending today or yesterday
function calculateStreak(dates) {
    if (!dates || dates.length === 0) return 0;

    const activeDays = new Set(
        dates.map(d => new Date(d).toISOString().slice(0, 10))
    );

    const today = new Date();
    const toKey = (date) => date.toISOString().slice(0, 10);

    let cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    if (!activeDays.has(toKey(cursor))) {
        cursor.setUTCDate(cursor.getUTCDate() - 1);
        if (!activeDays.has(toKey(cursor))) {
            return 0;
        }
    }

    let streak = 0;
    while (activeDays.has(toKey(cursor))) {
        streak++;
        cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return streak;
}

// GET Current user profile and activity stats
router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-passwordHash');
        if (!user) return res.status(404).json({ error: 'User not found' });

        const [submissions, customSubmissions] = await Promise.all([
            Submission.find({ userId: req.userId }).select('status createdAt').lean(),
            CustomSubmission.find({ userId: req.userId }).select('aiEvaluation.verdict createdAt').lean()
        ]);

        const totalSubmissions = submissions.length;
        const passedSubmissions = submissions.filter(s => s.status === 'passed').length;
        const customEvaluations = customSubmissions.length;
        const customPassed = customSubmissions.filter(c => {
            const verdict = c.aiEvaluation?.verdict?.trim().toLowerCase();
            return verdict === 'accepted' || verdict === 'passed';
        }).length;

        const totalAttempts = totalSubmissions + customEvaluations;
        const totalPassed = passedSubmissions + customPassed;
        const passRate = totalAttempts > 0 ? Math.round((totalPassed / totalAttempts) * 100) : 0;

        const allDates = [
            ...submissions.map(s => s.createdAt),
            ...customSubmissions.map(c => c.createdAt)
        ].filter(Boolean);
        const streak = calculateStreak(allDates);

        res.json({
            user,
            stats: {
                totalSubmissions,
                passedSubmissions,
                customEvaluations,
                passRate,
                streak
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;