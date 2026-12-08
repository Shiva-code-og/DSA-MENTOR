// src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
  SparklesIcon,
  BrainIcon,
  CodeIcon,
  BookOpenIcon,
  ClockIcon
} from '../components/Icons';
import './Profile.css';

export default function Profile() {
  const { token, logout } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [customHistory, setCustomHistory] = useState([]);
  const [platformSubmissions, setPlatformSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);
  const [activeTab, setActiveTab] = useState('custom'); // 'custom' | 'platform'
  const [error, setError] = useState('');
  const [sessionExpired, setSessionExpired] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const config = { signal: controller.signal };
    setLoading(true);
    setError('');
    setSessionExpired(false);
    setSelectedHistoryItem(null);

    Promise.all([
      api.get('/auth/me', config),
      api.get('/problems/custom-history', config),
      api.get('/submissions', config)
    ]).then(([me, history, submissions]) => {
      if (controller.signal.aborted) return;
      setProfileData(me.data);
      setCustomHistory(history.data);
      setPlatformSubmissions(submissions.data);
    }).catch(err => {
      if (controller.signal.aborted) return;
      setError(err.response?.status === 401
        ? 'Your session expired. Sign in again to see your activity.'
        : 'Could not load your profile and activity. Please try again.');
      setSessionExpired(err.response?.status === 401);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [token, reload]);

  const getVerdictClass = (v = '') => {
    const verdict = (v || '').trim().toLowerCase();
    if (verdict === 'accepted' || verdict === 'passed') {
      return 'verdict-accepted';
    }
    if (verdict.includes('inefficient')) {
      return 'verdict-inefficient';
    }
    return 'verdict-failed';
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <SparklesIcon size={32} color="#ffa116" />
        <p className="profile-loading-text">Loading your profile and activity...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-loading">
        <p role="alert">{error}</p>
        {sessionExpired ? (
          <Link to="/login" onClick={logout} className="profile-btn-cta">Sign in</Link>
        ) : (
          <button onClick={() => setReload(value => value + 1)} className="profile-btn-cta">Try again</button>
        )}
      </div>
    );
  }

  const { user, stats } = profileData;
  const selectedEvaluation = selectedHistoryItem?.aiEvaluation;
  const memberSince = user.createdAt
    ? `Member since ${new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}`
    : 'Active DSA Mentor Member';

  return (
    <div className="profile-container">
      {/* User Info & Stats Banner */}
      <div className="profile-user-banner">
        <div className="profile-user-left">
          <div className="profile-avatar">
            {user.name ? user.name.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : 'U')}
          </div>
          <div>
            <h1 className="profile-user-name">{user.name || 'DSA Learner'}</h1>
            <p className="profile-user-email">{user.email || ''}</p>
            <span className="profile-member-since">
              <ClockIcon size={13} color="#ffa116" /> {memberSince}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="profile-stats-grid">
          <div className="profile-stat-card">
            <span className="profile-stat-val">{stats.streak ?? 0}d</span>
            <span className="profile-stat-label">Day Streak</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-val">{stats.customEvaluations}</span>
            <span className="profile-stat-label">Custom Evaluations</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-val">{stats.totalSubmissions}</span>
            <span className="profile-stat-label">Submissions</span>
          </div>
          <div className="profile-stat-card">
            <span className="profile-stat-val stat-success">{stats.passRate ?? 0}%</span>
            <span className="profile-stat-label">Acceptance</span>
          </div>
        </div>
      </div>

      {/* Main Content: Tabs & History */}
      <div className="profile-main-content">
        {/* Navigation Tabs */}
        <div className="profile-tabs-row">
          <button
            onClick={() => { setActiveTab('custom'); setSelectedHistoryItem(null); }}
            className={`profile-nav-tab ${activeTab === 'custom' ? 'active' : ''}`}
          >
            <BrainIcon size={16} />
            <span>Saved Custom Problems & AI Diagnoses ({customHistory.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('platform'); setSelectedHistoryItem(null); }}
            className={`profile-nav-tab ${activeTab === 'platform' ? 'active' : ''}`}
          >
            <BookOpenIcon size={16} />
            <span>Curated Problem Submissions ({platformSubmissions.length})</span>
          </button>
        </div>

        {/* Tab 1: Custom Problem History */}
        {activeTab === 'custom' && (
          <div className="profile-tab-grid">
            {/* List of past custom questions */}
            <div className="profile-history-list">
              {customHistory.length === 0 ? (
                <div className="profile-empty-card">
                  <CodeIcon size={32} color="#ffa116" />
                  <h3 style={{ marginTop: 12, fontSize: 16, color: '#eff1f6' }}>No custom problems yet</h3>
                  <p style={{ fontSize: 13, color: '#8a8a8a', marginTop: 4 }}>
                    Try the AI Sandbox to evaluate any DSA problem from LeetCode or homework.
                  </p>
                  <Link to="/custom" className="profile-btn-cta">
                    Open AI Sandbox →
                  </Link>
                </div>
              ) : (
                customHistory.map((item) => {
                  const evalData = item.aiEvaluation || {};
                  const isSelected = selectedHistoryItem?._id === item._id;
                  return (
                    <div
                      key={item._id}
                      onClick={() => {
                        setSelectedHistoryItem(item);
                      }}
                      className={`profile-history-item-card ${isSelected ? 'selected' : ''}`}
                    >
                      <div className="history-item-header">
                        <span className={`profile-badge ${getVerdictClass(evalData.verdict || 'Unavailable')}`}>
                          {evalData.verdict || 'Unavailable'}
                        </span>
                        <span className="history-date-text">
                          {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <h4 className="history-item-title">
                        {item.problemStatement ? item.problemStatement.substring(0, 95) + '...' : 'Custom Problem'}
                      </h4>

                      <div className="history-item-footer">
                        <span className="history-lang-tag">
                          <CodeIcon size={12} color="#ffa116" /> {item.language?.toUpperCase() || 'C++'}
                        </span>
                        {evalData.timeComplexity && (
                          <span className="history-complexity-snippet">
                            {evalData.timeComplexity} | {evalData.spaceComplexity}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Detail Preview Panel */}
            <div className="profile-detail-panel">
              {!selectedHistoryItem ? (
                <div className="profile-placeholder-detail">
                  <BrainIcon size={40} color="#ffa116" />
                  <h3 style={{ marginTop: 14, fontSize: 18, color: '#eff1f6' }}>Select a Past Problem</h3>
                  <p style={{ fontSize: 14, color: '#8a8a8a', maxWidth: 360, marginTop: 6, margin: '6px auto 0' }}>
                    Select an evaluation to see your code, AI feedback, and the suggested solution.
                  </p>
                </div>
              ) : (
                <div className="profile-selected-detail-content">
                  {/* Problem Header */}
                  <div className="profile-detail-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                      <span className={`profile-badge ${getVerdictClass(selectedHistoryItem.aiEvaluation?.verdict)}`}>
                        {selectedHistoryItem.aiEvaluation?.verdict || 'Unavailable'}
                      </span>
                      <span className="history-date-text">
                        {new Date(selectedHistoryItem.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="detail-section-heading">Problem Statement</h3>
                    <p className="detail-statement-text">{selectedHistoryItem.problemStatement}</p>
                  </div>

                  {/* Submitted Code */}
                  <div className="profile-detail-card">
                    <h3 className="detail-section-heading">Your Submitted Code ({selectedHistoryItem.language})</h3>
                    <div className="profile-editor-frame">
                      <Editor
                        height="220px"
                        language={selectedHistoryItem.language === 'cpp' ? 'cpp' : 'python'}
                        value={selectedHistoryItem.code}
                        theme="vs-dark"
                        options={{
                          readOnly: true,
                          fontSize: 13,
                          minimap: { enabled: false },
                          scrollBeyondLastLine: false,
                        }}
                      />
                    </div>
                  </div>

                  {/* AI Diagnosis Cards */}
                  {selectedEvaluation && (
                    <div className="profile-detail-card">
                      <h3 className="detail-section-heading">AI Mentor Diagnosis</h3>
                      <p className="detail-statement-text">
                        Time {selectedEvaluation.timeComplexity || 'unavailable'} ? Space {selectedEvaluation.spaceComplexity || 'unavailable'}
                      </p>
                      {selectedEvaluation.complexityReasoning && (
                        <p className="detail-statement-text">{selectedEvaluation.complexityReasoning}</p>
                      )}
                      <p style={{ fontSize: 13.5, color: '#d1d5db', marginBottom: 12 }}>
                        {selectedEvaluation.summary}
                      </p>

                      {selectedEvaluation.whatYouDidRight && (
                        <div style={{ background: 'rgba(0,184,163,0.08)', border: '1px solid #00b8a3', padding: 12, borderRadius: 6, marginBottom: 10 }}>
                          <strong style={{ color: '#00b8a3', fontSize: 12.5 }}>✅ What You Did Right:</strong>
                          <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>{selectedEvaluation.whatYouDidRight}</p>
                        </div>
                      )}

                      {Boolean(selectedEvaluation.issues?.length) && (
                        <div style={{ background: 'rgba(255,55,95,0.08)', border: '1px solid #ff375f', padding: 12, borderRadius: 6 }}>
                          <strong style={{ color: '#ff375f', fontSize: 12.5 }}>⚠️ Issues & Edge Cases:</strong>
                          <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>
                            {Array.isArray(selectedEvaluation.issues) ? selectedEvaluation.issues.join(', ') : selectedEvaluation.issues}
                          </p>
                        </div>
                      )}
                      {selectedEvaluation.direction && (
                        <p className="detail-statement-text">{selectedEvaluation.direction}</p>
                      )}
                    </div>
                  )}

                  {selectedEvaluation?.optimalSolution?.optimalCode && (
                    <div className="profile-detail-card">
                      <h3 className="detail-section-heading">Suggested Solution</h3>
                      <p className="detail-statement-text">{selectedEvaluation.optimalSolution.approach}</p>
                      <p className="detail-statement-text">{selectedEvaluation.optimalSolution.walkthrough}</p>
                      <div className="profile-editor-frame">
                        <Editor
                          height="240px"
                          language={selectedHistoryItem.language}
                          value={selectedEvaluation.optimalSolution.optimalCode}
                          theme="vs-dark"
                          options={{ readOnly: true, minimap: { enabled: false } }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Platform Submissions History */}
        {activeTab === 'platform' && (
          <div className="profile-platform-section">
            {platformSubmissions.length === 0 ? (
              <div className="profile-empty-card">
                <BookOpenIcon size={32} color="#ffa116" />
                <h3 style={{ marginTop: 12, fontSize: 16, color: '#eff1f6' }}>No submissions yet</h3>
                <p style={{ fontSize: 13, color: '#8a8a8a', marginTop: 4 }}>
                  Browse our curated problem set to start testing code against the sandbox.
                </p>
                <Link to="/problems" className="profile-btn-cta">
                  View Problems →
                </Link>
              </div>
            ) : (
              <div className="profile-platform-grid">
                {platformSubmissions.map((sub) => {
                  const isPassed = sub.status === 'passed';
                  return (
                    <div key={sub._id} className="profile-sub-card">
                      <div className="profile-sub-header">
                        <div>
                          <h4 className="profile-sub-title">{sub.problemId?.title || 'Problem Challenge'}</h4>
                          <span className="profile-sub-diff">{sub.problemId?.difficulty || 'Practice'}</span>
                        </div>
                        <span
                          className={`profile-badge ${isPassed ? 'verdict-accepted' : 'verdict-failed'}`}
                        >
                          {isPassed ? 'Accepted' : 'Failed'}
                        </span>
                      </div>

                      {sub.aiComplexity && (
                        <div className="profile-complexity-row">
                          <span>⏱ {sub.aiComplexity.time}</span>
                          <span>💾 {sub.aiComplexity.space}</span>
                        </div>
                      )}

                      <div className="profile-sub-footer">
                        <span className="history-date-text">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </span>
                        <Link to={`/problems/${sub.problemId?._id || sub.problemId}`} className="profile-link-reopen">
                          Open Problem →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
