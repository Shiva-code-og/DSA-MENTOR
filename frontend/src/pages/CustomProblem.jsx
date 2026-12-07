// src/pages/CustomProblem.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import {
  SparklesIcon,
  BrainIcon,
  CodeIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  LightbulbIcon,
  BookOpenIcon,
  ClockIcon,
  CompassIcon
} from '../components/Icons';
import './CustomProblem.css';

export default function CustomProblem() {
  const [problemStatement, setProblemStatement] = useState(
    'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Assume exactly one solution exists.'
  );
  const [code, setCode] = useState(
`class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`
  );
  const [language, setLanguage] = useState('cpp');
  const [useDeepThinking, setUseDeepThinking] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('approach');

  const handleEvaluate = async (e) => {
    if (e) e.preventDefault();
    if (!problemStatement.trim() || !code.trim()) {
      setError('Please provide both the problem statement and your code!');
      return;
    }
    setEvaluating(true);
    setResult(null);
    setError(null);
    try {
      const res = await api.post('/problems/custom-evaluate', {
        problemStatement,
        code,
        language,
        useDeepThinking,
      });
      setResult(res.data);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        'Evaluation failed';
      setError(msg);
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="lc-sandbox-page">
      {/* Top Header Toolbar */}
      <header className="lc-sandbox-topbar">
        <div className="sandbox-title-wrap">
          <Link to="/problems" className="btn-nav-back">
            <span>☰ Problem List</span>
          </Link>
          <span className="sandbox-title-text">Broad AI Problem Sandbox</span>
          <span className="sandbox-badge-ai">Universal Evaluator</span>
        </div>

        <div className="topbar-center">
          <button
            onClick={() => setUseDeepThinking(!useDeepThinking)}
            className="btn-ai-deep-toggle"
          >
            <BrainIcon size={14} color="#ffa116" />
            <span>{useDeepThinking ? '🧠 Deep R1 Mode' : '⚡ Sub-500ms Fast LPU'}</span>
          </button>

          <button
            onClick={handleEvaluate}
            disabled={evaluating}
            className="btn-submit-code"
          >
            {evaluating ? (
              <>
                <SparklesIcon size={14} color="#ffffff" />
                <span>Evaluating...</span>
              </>
            ) : (
              <>
                <CheckCircleIcon size={14} color="#ffffff" />
                <span>Evaluate & Save</span>
              </>
            )}
          </button>
        </div>

        <div className="topbar-right">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="lc-lang-select"
          >
            <option value="cpp">C++ (GCC 13)</option>
            <option value="python">Python 3.11</option>
          </select>
        </div>
      </header>

      {/* 2-Column Split Workspace */}
      <div className="lc-sandbox-workspace">
        {/* Left Column: Problem Input & Diagnosis */}
        <div className="lc-sandbox-left">
          <div className="sandbox-input-card">
            <div className="sandbox-card-header">
              <BookOpenIcon size={16} color="#ffa116" />
              <span>1. Problem Statement (LeetCode / Custom)</span>
            </div>
            <textarea
              rows={4}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              placeholder="Paste any custom question or problem constraints here..."
              className="sandbox-textarea"
            />
          </div>

          {/* Error Banner */}
          {error && (
            <div className="sandbox-input-card" style={{ borderColor: '#ff375f', background: 'rgba(255,55,95,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#ff375f', fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>
                <AlertTriangleIcon size={15} color="#ff375f" />
                <span>Evaluation Failed</span>
              </div>
              <p style={{ fontSize: 13, color: '#f3f4f6', lineHeight: 1.5, margin: 0 }}>{error}</p>
            </div>
          )}

          {/* AI Result Card */}
          {result && (
            <div className="sandbox-input-card" style={{ borderColor: '#383838' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ color: result.verdict?.toLowerCase().includes('accepted') ? '#00b8a3' : '#ffc01e', fontWeight: 800, fontSize: 16 }}>
                  {result.verdict}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="complexity-pill-tag">⏱ {result.timeComplexity}</span>
                  <span className="complexity-pill-tag">💾 {result.spaceComplexity}</span>
                </div>
              </div>

              <p style={{ fontSize: 13.5, color: '#d1d5db', lineHeight: 1.6, marginBottom: 12 }}>
                {result.summary}
              </p>

              {result.whatYouDidRight && (
                <div style={{ background: 'rgba(0,184,163,0.08)', border: '1px solid #00b8a3', padding: 12, borderRadius: 6, marginBottom: 10 }}>
                  <strong style={{ color: '#00b8a3', fontSize: 12.5 }}>✅ What You Did Right:</strong>
                  <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>{result.whatYouDidRight}</p>
                </div>
              )}

              {result.issues && (
                <div style={{ background: 'rgba(255,55,95,0.08)', border: '1px solid #ff375f', padding: 12, borderRadius: 6, marginBottom: 10 }}>
                  <strong style={{ color: '#ff375f', fontSize: 12.5 }}>⚠️ Issues & Bottlenecks:</strong>
                  <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>
                    {Array.isArray(result.issues) ? result.issues.join(', ') : result.issues}
                  </p>
                </div>
              )}

              {result.optimalSolution && (
                <div style={{ background: '#181818', padding: 14, borderRadius: 8, border: '1px solid #333333', marginTop: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: '#ffa116', fontWeight: 700, fontSize: 13.5 }}>
                    <SparklesIcon size={14} color="#ffa116" />
                    <span>Optimal Code Breakdown</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 10 }}>{result.optimalSolution.approach}</p>
                  <pre style={{ background: '#121212', padding: 10, borderRadius: 6, color: '#00b8a3', fontSize: 12, overflowX: 'auto' }}>
                    {result.optimalSolution.optimalCode}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Code Editor */}
        <div className="lc-sandbox-right">
          <div className="lc-editor-header">
            <div className="editor-title">
              <CodeIcon size={15} color="#ffa116" />
              <span>2. Code Workspace ({language.toUpperCase()})</span>
            </div>
            <span style={{ fontSize: 12, color: '#8a8a8a' }}>Supports class Solution & int main()</span>
          </div>

          <div className="lc-monaco-wrapper">
            <Editor
              height="100%"
              language={language === 'cpp' ? 'cpp' : 'python'}
              value={code}
              onChange={(val) => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 12 },
                automaticLayout: true,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
