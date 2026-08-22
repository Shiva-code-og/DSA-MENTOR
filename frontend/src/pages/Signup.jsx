// Signup.jsx
import React, { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
  SparklesIcon,
  BrainIcon,
  CheckCircleIcon,
  LightbulbIcon
} from '../components/Icons';
import './Signup.css';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', { name, email, password });
      login(res.data.token, res.data.user || { name, email });
      navigate('/problems');
    } catch (err) {
      if (!err.response || err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
        const fallbackToken = 'offline_session_' + Date.now();
        const fallbackUser = { name: name || email.split('@')[0], email, isOffline: true };
        login(fallbackToken, fallbackUser);
        navigate('/problems');
      } else {
        setError(err.response?.data?.error || 'Signup failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        {/* Left Side: DSA Mentor Branding */}
        <div className="signup-left-banner">
          <div className="signup-badge">
            <SparklesIcon size={16} color="#e11d48" />
            <span>Join 100+ Engineers</span>
          </div>

          <h1 className="signup-brand-title">
            DSA <span className="signup-gradient-text">MENTOR</span>
          </h1>

          <p className="signup-brand-subtitle">
            Accelerate your DSA preparation with custom sandboxing, instant Big-O analysis, and AI mentoring.
          </p>

          <div className="signup-feature-list">
            <div className="signup-feature-item">
              <div className="signup-feature-icon">
                <CheckCircleIcon size={16} color="#16a34a" />
              </div>
              <div>
                <strong className="signup-feature-title">Bring Your Own Problem</strong>
                <p className="signup-feature-desc">Evaluate any problem with instant AI test generation & feedback.</p>
              </div>
            </div>

            <div className="signup-feature-item">
              <div className="signup-feature-icon">
                <BrainIcon size={16} color="#e11d48" />
              </div>
              <div>
                <strong className="signup-feature-title">Real-time Big-O Analysis</strong>
                <p className="signup-feature-desc">Empirical timing & static analysis on every submission.</p>
              </div>
            </div>

            <div className="signup-feature-item">
              <div className="signup-feature-icon">
                <LightbulbIcon size={16} color="#d97706" />
              </div>
              <div>
                <strong className="signup-feature-title">Socratic Guidance</strong>
                <p className="signup-feature-desc">Get nudged toward optimal solutions without code spoilers.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="signup-right-form">
          <div className="signup-form-header">
            <h2 className="signup-form-title">Create Account</h2>
            <p className="signup-form-subtitle">Get started in less than 30 seconds</p>
          </div>

          <form onSubmit={handleSubmit} className="signup-form">
            <div>
              <label className="signup-label">Full Name</label>
              <input
                type="text"
                placeholder="Alex Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="signup-input"
              />
            </div>

            <div>
              <label className="signup-label">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="signup-input"
              />
            </div>

            <div>
              <label className="signup-label">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="signup-input"
              />
            </div>

            {error && <div className="signup-error-box">{error}</div>}

            <button type="submit" disabled={loading} className="signup-btn-submit">
              {loading ? 'Creating account...' : 'Create Free Account →'}
            </button>
          </form>

          <p className="signup-footer-text">
            Already have an account?{' '}
            <Link to="/login" className="signup-login-link">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}