// src/pages/ProblemDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api, { apiErrorMessage } from '../api/axios';
import { getProblemById, fetchAllLeetCodeProblems } from '../api/problemsData';
import {
  SparklesIcon,
  BrainIcon,
  PlayIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  LightbulbIcon,
  ClockIcon,
  CompassIcon,
  CodeIcon,
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '../components/Icons';
import { CHAPTER_CONFIGS } from '../api/modulesData';
import { guidedPractice, videoPracticeKey } from '../api/guidedPractice';
import { useAuth } from '../context/AuthContext';
import GuidedPractice from '../components/GuidedPractice';
import './ProblemDetail.css';

export default function ProblemDetail() {
  const { id } = useParams();
  return <ProblemWorkspace key={id} id={id} />;
}

function ProblemWorkspace({ id }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [problem, setProblem] = useState(null);
  const [problemStatement, setProblemStatement] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('cpp');
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'hints' | 'solution' | 'submissions'
  const [consoleTab, setConsoleTab] = useState('testcase'); // 'testcase' | 'result'
  const [customInput, setCustomInput] = useState('');
  const [problemError, setProblemError] = useState('');
  const [submissionError, setSubmissionError] = useState('');
  const [solutionError, setSolutionError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState(null);
  const [hint, setHint] = useState('');
  const [hintLevel, setHintLevel] = useState(1);
  const [loadingHint, setLoadingHint] = useState(false);
  const [solution, setSolution] = useState(null);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [useDeepThinking, setUseDeepThinking] = useState(false);

  useEffect(() => {
    let isMounted = true;
    getProblemById(id).then((p) => {
      if (!p) throw new Error('Problem not found');
      if (isMounted) {
        setProblem(p);
        const statement = p.html
          ? new DOMParser().parseFromString(p.html, 'text/html').body.textContent.trim()
          : p.statement;
        setProblemStatement(`${p.title}\n\n${statement}`);
        const starter = p.starterCode?.[language] || (
          language === 'cpp'
            ? `class Solution {\npublic:\n    // Write your solution for ${p.title}\n    \n};`
            : `class Solution:\n    # Write your solution for ${p.title}\n    pass`
        );
        setCode(starter);
        if (p.testCases && p.testCases[0]) {
          setCustomInput(p.testCases[0].input || '');
        }
      }
    }).catch(() => {
      if (isMounted) setProblemError('Could not load this problem.');
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Update starter code when language changes if code is still at starter
  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setSolution(null);
    setSolutionError('');
    if (problem) {
      const newStarter = problem.starterCode?.[newLang] || (
        newLang === 'cpp'
          ? `class Solution {\npublic:\n    // Solution in C++\n    \n};`
          : `class Solution:\n    # Solution in Python\n    pass`
      );
      setCode(newStarter);
    }
  };

  const problemId = String(problem?.frontendQuestionId || id);
  const lesson = guidedPractice[problemId];
  const chapter = CHAPTER_CONFIGS.find(({ anchorIds, qualifierIds }) =>
    anchorIds.includes(problemId) || qualifierIds.includes(problemId)
  );
  const chapterPath = chapter ? [...chapter.anchorIds, ...chapter.qualifierIds] : [];
  const chapterIndex = chapterPath.indexOf(problemId);
  const previousId = chapterPath[chapterIndex - 1];
  const nextId = chapterPath[chapterIndex + 1];
  const practiceKey = videoPracticeKey(user?.id, problemId);
  const [openedVideo, setOpenedVideo] = useState(false);
  const videoPractice = Boolean(lesson && (openedVideo || localStorage.getItem(practiceKey)));

  const openVideo = () => {
    localStorage.setItem(practiceKey, '1');
    setOpenedVideo(true);
    window.open(`https://www.youtube.com/watch?v=${lesson[4]}`, '_blank', 'noopener,noreferrer');
  };

  const handleNextProblem = async () => {
    if (chapter) {
      if (nextId) navigate(`/problems/${nextId}`);
      return;
    }
    const list = await fetchAllLeetCodeProblems();
    const curIdx = list.findIndex(p => String(p.frontendQuestionId || p.id) === String(id));
    if (curIdx !== -1 && curIdx < list.length - 1) {
      const nextP = list[curIdx + 1];
      navigate(`/problems/${nextP.frontendQuestionId || nextP.id}`);
    }
  };

  const handlePrevProblem = async () => {
    if (chapter) {
      if (previousId) navigate(`/problems/${previousId}`);
      return;
    }
    const list = await fetchAllLeetCodeProblems();
    const curIdx = list.findIndex(p => String(p.frontendQuestionId || p.id) === String(id));
    if (curIdx > 0) {
      const prevP = list[curIdx - 1];
      navigate(`/problems/${prevP.frontendQuestionId || prevP.id}`);
    }
  };

  const handleSubmitOrRun = async (save) => {
    if (lesson && (videoPractice || localStorage.getItem(practiceKey))) save = false;
    setSubmitting(true);
    setConsoleTab('result');
    setActiveTab('submissions');
    setSubmission(null);
    setSubmissionError('');
    try {
      if (!code.trim()) {
        setSubmissionError('Enter your code before evaluating.');
        return;
      }

      if (save && problem.platformId) {
        const { data } = await api.post('/submissions', { problemId: problem.platformId, code, language });
        const passed = data.results.filter(result => result.passed).length;
        setSubmission({
          verdict: data.status === 'passed' ? 'Accepted' : 'Failed',
          summary: `${passed}/${data.results.length} test cases passed.`,
          timeComplexity: data.aiComplexity?.time,
          spaceComplexity: data.aiComplexity?.space,
          issues: data.results.filter(result => !result.passed).map(result =>
            result.error || `${result.status}: expected ${result.expected}, got ${result.actual}`
          ),
        });
      } else {
        const { data } = await api.post('/problems/custom-evaluate', {
          problemStatement,
          code,
          language,
          useDeepThinking,
          save,
          sampleInput: save ? '' : customInput,
        });
        setSubmission(data);
      }
    } catch (err) {
      setSubmissionError(apiErrorMessage(err, 'Evaluation failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGetHint = async () => {
    setLoadingHint(true);
    try {
      const { data } = await api.post('/problems/workspace/hint', { problemStatement, code, hintLevel });
      setHint(data.hint);
      setHintLevel(prev => Math.min(prev + 1, 3));
    } catch (err) {
      setHint(apiErrorMessage(err, 'Could not get a hint. Please try again.'));
    } finally {
      setLoadingHint(false);
    }
  };

  const handleGetSolution = async () => {
    setLoadingSolution(true);
    setSolutionError('');
    try {
      const { data } = await api.post('/problems/workspace/solution', { problemStatement, language, useDeepThinking });
      setSolution(data);
    } catch (err) {
      setSolutionError(apiErrorMessage(err, 'Could not load the solution. Please try again.'));
    } finally {
      setLoadingSolution(false);
    }
  };

  if (!problem) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', background: '#1a1a1a', minHeight: '100vh', color: '#eff1f6' }}>
        <SparklesIcon size={32} color="#ffa116" />
        <p style={{ marginTop: 14, fontSize: 16, fontWeight: 600 }}>{problemError || 'Loading LeetCode Workspace...'}</p>
        {problemError && <Link to="/problems">Browse problems</Link>}
      </div>
    );
  }

  const diffClass = (problem.difficulty || 'Medium').toLowerCase();

  return (
    <div className="lc-workspace-page">
      {/* 1. Top IDE Toolbar */}
      <header className="lc-workspace-topbar">
        <div className="topbar-left">
          <Link to="/problems" className="btn-nav-back">
            <span>☰ Problem List</span>
          </Link>

          <div className="topbar-nav-arrows">
            <button onClick={handlePrevProblem} className="btn-nav-arrow" title="Previous Problem" disabled={Boolean(chapter && !previousId)}>
              <ChevronLeftIcon size={14} />
            </button>
            <button onClick={handleNextProblem} className="btn-nav-arrow" title="Next Problem" disabled={Boolean(chapter && !nextId)}>
              <ChevronRightIcon size={14} />
            </button>
          </div>
        </div>

        <div className="topbar-center">
          <button
            onClick={() => handleSubmitOrRun(false)}
            disabled={submitting}
            className="btn-run-code"
          >
            <PlayIcon size={13} color="#eff1f6" />
            <span>AI Preview</span>
          </button>

          <button
            onClick={() => handleSubmitOrRun(true)}
            disabled={submitting || videoPractice}
            className="btn-submit-code"
          >
            {submitting ? (
              <>
                <SparklesIcon size={14} color="#ffffff" />
                <span>Judging...</span>
              </>
            ) : (
              <>
                <CheckCircleIcon size={14} color="#ffffff" />
                <span>{videoPractice ? 'Practice only' : 'Submit'}</span>
              </>
            )}
          </button>

          <button
            onClick={() => setUseDeepThinking(!useDeepThinking)}
            className="btn-ai-deep-toggle"
            title="Toggle Deep Mathematical Invariant Reasoning"
          >
            <BrainIcon size={14} color="#ffa116" />
            <span>{useDeepThinking ? '🧠 Deep R1 Active' : '⚡ Fast LPU'}</span>
          </button>
        </div>

        <div className="topbar-right">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="lc-lang-select"
          >
            <option value="cpp">C++ (GCC 13)</option>
            <option value="python">Python 3.11</option>
          </select>
        </div>
      </header>

      {/* 2. Split Resizable Workspace */}
      <div className="lc-split-workspace">
        {/* Left Tabbed Pane */}
        <div className="lc-left-pane">
          {/* Tab Bar */}
          <div className="lc-pane-tab-bar">
            <button
              onClick={() => setActiveTab('description')}
              className={`lc-pane-tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            >
              <BookOpenIcon size={14} />
              <span>Description</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('hints');
                if (!lesson && !hint) handleGetHint();
              }}
              className={`lc-pane-tab-btn ${activeTab === 'hints' ? 'active' : ''}`}
            >
              <LightbulbIcon size={14} />
              <span>{lesson ? 'Editorial & Links' : 'Editorial & Hints'}</span>
            </button>

            {!lesson && (
              <button
                onClick={() => {
                  setActiveTab('solution');
                  if (!solution && !loadingSolution) handleGetSolution();
                }}
                className={`lc-pane-tab-btn ${activeTab === 'solution' ? 'active' : ''}`}
              >
                <SparklesIcon size={14} />
                <span>Solutions</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('submissions')}
              className={`lc-pane-tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
            >
              <CheckCircleIcon size={14} />
              <span>Submissions</span>
            </button>
          </div>

          {/* Tab Scroll Content */}
          <div className="lc-pane-scroll-content">
            {/* Description Tab */}
            {activeTab === 'description' && (
              <div>
                <div className="lc-problem-header">
                  <h1 className="lc-prob-title">
                    {problem.frontendQuestionId || problem.id}. {problem.title}
                  </h1>

                  <div className="lc-prob-meta-row">
                    <span className={`lc-diff-badge diff-badge-${diffClass}`}>
                      {problem.difficulty}
                    </span>

                    {problem.category && (
                      <span className="lc-tag-chip" style={{ background: '#ffe4e6', color: '#be123c', fontWeight: 700 }}>
                        📂 {problem.category}
                      </span>
                    )}

                    {problem.pattern && (
                      <span className="lc-tag-chip" style={{ background: '#fff1f2', color: '#e11d48', fontWeight: 700, borderColor: '#fecdd3' }}>
                        🎯 {problem.pattern}
                      </span>
                    )}

                    {problem.companies?.slice(0, 3).map((comp, idx) => (
                      <span key={idx} className="lc-tag-chip">
                        🏢 {comp}
                      </span>
                    ))}
                  </div>

                  {problem.coreConcept && (
                    <div style={{ background: '#fff9fa', border: '1px solid #fecdd3', borderLeft: '4px solid #e11d48', padding: '12px 16px', borderRadius: 8, marginBottom: 18 }}>
                      <strong style={{ color: '#be123c', fontSize: 13, display: 'block', marginBottom: 4 }}>
                        💡 Foundation Invariant:
                      </strong>
                      <p style={{ color: '#475569', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                        {problem.coreConcept}
                      </p>
                    </div>
                  )}
                </div>

                {lesson && (
                  <div className="guided-practice">
                    <section>
                      <h3>Need a starting point?</h3>
                      <p>{lesson[1]}</p>
                      <button className="btn-get-hint" onClick={() => setActiveTab('hints')}>
                        Open guided practice
                      </button>
                    </section>
                  </div>
                )}

                <div className="lc-prob-body">
                  {problem.html ? (
                    <div
                      className="lc-rendered-html-content"
                      dangerouslySetInnerHTML={{ __html: problem.html }}
                    />
                  ) : (
                    <>
                      <p style={{ whiteSpace: 'pre-line' }}>{problem.statement}</p>

                      {/* Examples Section */}
                      {problem.examples?.map((ex, i) => (
                        <div key={i} className="lc-example-box">
                          <span className="example-label">Example {i + 1}:</span>
                          <div><strong>Input:</strong> {ex.input}</div>
                          <div><strong>Output:</strong> {ex.output}</div>
                          {ex.explanation && <div><strong>Explanation:</strong> {ex.explanation}</div>}
                        </div>
                      ))}

                      {/* Constraints */}
                      {problem.constraints && problem.constraints.length > 0 && (
                        <div className="lc-constraints-box">
                          <h4 className="constraints-heading">Constraints:</h4>
                          <ul className="constraints-list">
                            {problem.constraints.map((c, i) => (
                              <li key={i}><code>{c}</code></li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {lesson && activeTab === 'hints' && (
              <GuidedPractice
                lesson={lesson}
                nextId={nextId}
                videoPractice={videoPractice}
                onOpenVideo={openVideo}
                busy={submitting}
              />
            )}

            {/* Editorial / Hints Tab */}
            {!lesson && activeTab === 'hints' && (
              <div className="lc-hints-container">
                <div className="hint-step-card">
                  <div className="hint-step-header">
                    <LightbulbIcon size={16} />
                    <span>Socratic Mentor Hint (Level {hintLevel > 1 ? hintLevel - 1 : 1} of 3)</span>
                  </div>
                  <p className="hint-step-text">{hint || 'Loading progressive Socratic hint...'}</p>
                </div>

                {hintLevel <= 3 && (
                  <button
                    onClick={handleGetHint}
                    disabled={loadingHint}
                    className="btn-get-hint"
                  >
                    <LightbulbIcon size={15} color="#1a1a1a" />
                    <span>{loadingHint ? 'Generating Next Clue...' : `💡 Unlock Hint ${hintLevel}`}</span>
                  </button>
                )}
              </div>
            )}

            {/* Solutions Tab */}
            {!lesson && activeTab === 'solution' && (
              <div className="lc-solutions-container">
                {!loadingSolution && !solution ? (
                  <div>
                    {solutionError && <p role="alert">{solutionError}</p>}
                    <button className="btn-run-code" onClick={handleGetSolution}>Load solution</button>
                  </div>
                ) : loadingSolution ? (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: '#9ca3af' }}>
                    <SparklesIcon size={24} color="#ffa116" />
                    <p style={{ marginTop: 8 }}>Computing full optimal approach walkthrough...</p>
                  </div>
                ) : (
                  <div className="solution-card">
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: '#ffffff' }}>
                      🧠 Optimal Approach & Logic
                    </h3>
                    <p className="solution-approach-text">{solution.approach}</p>

                    <div className="solution-complexity-strip">
                      <span><strong>⏱ Time:</strong> {solution.timeComplexity}</span>
                      <span><strong>💾 Space:</strong> {solution.spaceComplexity}</span>
                    </div>

                    <div style={{ marginBottom: 14 }}>
                      <strong style={{ fontSize: 13, color: '#ffa116' }}>Step-by-Step Walkthrough:</strong>
                      <pre style={{ background: '#181818', padding: 12, borderRadius: 6, fontSize: 12.5, marginTop: 6, color: '#d1d5db', whiteSpace: 'pre-wrap' }}>
                        {solution.walkthrough}
                      </pre>
                    </div>

                    <div className="solution-code-frame">
                      <Editor
                        height="260px"
                        language={language === 'cpp' ? 'cpp' : 'python'}
                        value={solution.optimalCode}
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
                )}
              </div>
            )}

            {/* Submissions / AI Diagnosis Tab */}
            {activeTab === 'submissions' && (
              <div className="lc-submissions-container">
                {submissionError && <p role="alert">{submissionError}</p>}
                {!submission && !submitting && !submissionError && (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: '#909090' }}>
                    <CheckCircleIcon size={32} color="#444444" />
                    <p style={{ marginTop: 10 }}>{videoPractice
                      ? 'Use AI Preview for feedback on your practice attempt.'
                      : 'Use Submit to save your attempt or AI Preview to get feedback.'}</p>
                  </div>
                )}

                {submitting && (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: '#ffa116' }}>
                    <SparklesIcon size={32} color="#ffa116" />
                    <p style={{ marginTop: 10, fontWeight: 600 }}>Evaluating your code...</p>
                  </div>
                )}

                {submission && (
                  <div>
                    <div className={`sub-verdict-banner ${submission.verdict?.trim().toLowerCase() === 'accepted' ? 'passed' : 'failed'}`}>
                      <div className="verdict-title-row">
                        {submission.verdict?.trim().toLowerCase() === 'accepted' ? (
                          <CheckCircleIcon size={20} color="#00b8a3" />
                        ) : (
                          <AlertTriangleIcon size={20} color="#ff375f" />
                        )}
                        <span>{submission.verdict}</span>
                      </div>

                      <div className="complexity-pills-row">
                        <span className="complexity-pill-tag">
                          ⏱ {submission.timeComplexity || 'Unavailable'}
                        </span>
                        <span className="complexity-pill-tag">
                          💾 {submission.spaceComplexity || 'Unavailable'}
                        </span>
                      </div>
                    </div>

                    <div style={{ background: '#242424', padding: 16, borderRadius: 8, marginTop: 14, border: '1px solid #333333' }}>
                      <h4 style={{ fontSize: 14, fontWeight: 700, color: '#eff1f6', marginBottom: 6 }}>
                        AI Evaluation & Complexity Note
                      </h4>
                      <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6 }}>
                        {submission.summary}
                      </p>
                    </div>

                    {submission.whatYouDidRight && (
                      <div style={{ background: 'rgba(0,184,163,0.08)', border: '1px solid #00b8a3', padding: 14, borderRadius: 8, marginTop: 12 }}>
                        <strong style={{ color: '#00b8a3', fontSize: 13 }}>✅ What You Did Right:</strong>
                        <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>{submission.whatYouDidRight}</p>
                      </div>
                    )}

                    {Boolean(submission.issues?.length) && (
                      <div style={{ background: 'rgba(255,55,95,0.08)', border: '1px solid #ff375f', padding: 14, borderRadius: 8, marginTop: 12 }}>
                        <strong style={{ color: '#ff375f', fontSize: 13 }}>⚠️ Issues & Edge Cases:</strong>
                        <p style={{ fontSize: 13, color: '#d1d5db', marginTop: 4 }}>
                          {Array.isArray(submission.issues) ? submission.issues.join(', ') : submission.issues}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor & Bottom Console */}
        <div className="lc-right-pane">
          <div className="lc-editor-header">
            <div className="editor-title">
              <CodeIcon size={15} color="#ffa116" />
              <span>Solution Code ({language.toUpperCase()})</span>
            </div>

            <div className="editor-actions">
              <button
                onClick={() => {
                  const starter = problem.starterCode?.[language] || '';
                  setCode(starter);
                }}
                className="btn-editor-action"
                title="Reset code template"
              >
                ↺ Reset
              </button>
            </div>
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

          {/* Bottom Console Panel */}
          <div className="lc-bottom-console">
            <div className="console-tab-bar">
              <button
                onClick={() => setConsoleTab('testcase')}
                className={`console-tab-btn ${consoleTab === 'testcase' ? 'active' : ''}`}
              >
                Testcase
              </button>
              <button
                onClick={() => setConsoleTab('result')}
                className={`console-tab-btn ${consoleTab === 'result' ? 'active' : ''}`}
              >
                Evaluation Result
              </button>
            </div>

            <div className="console-body">
              {consoleTab === 'testcase' && (
                <div>
                  <textarea
                    rows={4}
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Enter input test case..."
                    className="testcase-input-box"
                  />
                </div>
              )}

              {consoleTab === 'result' && (
                <div>
                  {submitting ? (
                    <p style={{ color: '#ffa116', fontSize: 13 }}>Evaluating your code...</p>
                  ) : submissionError ? (
                    <p role="alert">{submissionError}</p>
                  ) : submission ? (
                    <div>
                      <span style={{ color: submission.verdict?.trim().toLowerCase() === 'accepted' ? '#00b8a3' : '#ff375f', fontWeight: 700 }}>
                        {submission.verdict}
                      </span>
                      <p style={{ fontSize: 12.5, color: '#9ca3af', marginTop: 4 }}>
                        Time: {submission.timeComplexity} | Space: {submission.spaceComplexity}
                      </p>
                    </div>
                  ) : (
                    <p style={{ color: '#8a8a8a', fontSize: 13 }}>Preview or submit your code to see feedback.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}