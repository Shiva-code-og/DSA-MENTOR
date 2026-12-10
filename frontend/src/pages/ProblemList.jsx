// src/pages/ProblemList.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchChapterModules, fetchRandomLeetCodeProblem, CHAPTER_CONFIGS } from '../api/modulesData';
import api from '../api/axios';
import { chapterPracticeFocus, videoPracticeKey } from '../api/guidedPractice';
import { useAuth } from '../context/AuthContext';
import {
  SparklesIcon,
  BookOpenIcon,
  CodeIcon,
  SearchIcon,
  ShuffleIcon,
  FlameIcon,
  CompassIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  LightbulbIcon,
  KeyIcon,
  RocketIcon,
  TargetIcon,
  LayersIcon,
  ChapterIconSVG
} from '../components/Icons';
import './ProblemList.css';

export default function ProblemList() {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [streak, setStreak] = useState(0);
  const [pickingRandom, setPickingRandom] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL');
  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'MUST_DO' | 'QUALIFIER' | 'UNSOLVED'
  const [selectedChapterFilter, setSelectedChapterFilter] = useState('ALL');

  // Track open/collapsed state of chapters (all open by default)
  const [expandedChapters, setExpandedChapters] = useState(() => {
    const initial = {};
    CHAPTER_CONFIGS.forEach(ch => {
      initial[ch.id] = true;
    });
    return initial;
  });

  // Track expanded cheatsheets
  const [expandedCheatsheets, setExpandedCheatsheets] = useState({});

  const solvedStorageKey = `dsa_solved_problems_${user?.id || 'guest'}`;

  // Solved state tracking in localStorage (scoped per user)
  const [solvedProblems, setSolvedProblems] = useState(() => {
    try {
      const saved = localStorage.getItem(solvedStorageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(solvedStorageKey);
      setSolvedProblems(saved ? JSON.parse(saved) : {});
    } catch {
      setSolvedProblems({});
    }
  }, [solvedStorageKey]);

  // Fetch user's real streak from backend
  useEffect(() => {
    if (!token) {
      setStreak(0);
      return;
    }
    api.get('/auth/me')
      .then((res) => {
        setStreak(res.data?.stats?.streak ?? 0);
      })
      .catch(() => {
        setStreak(0);
      });
  }, [token, user?.id]);

  // Fetch dynamic chapter modules on mount
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchChapterModules()
      .then((data) => {
        if (isMounted) {
          setModules(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Error fetching live chapter modules:', err);
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleSolved = (pId, e) => {
    e.stopPropagation();
    setSolvedProblems(prev => {
      if (!prev[pId] && localStorage.getItem(videoPracticeKey(user?.id, pId))) return prev;
      const updated = { ...prev, [pId]: !prev[pId] };
      try {
        localStorage.setItem(solvedStorageKey, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to save solved state:', err);
      }
      return updated;
    });
  };

  const toggleChapter = (chapterId) => {
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const toggleCheatsheet = (chapterId, e) => {
    e.stopPropagation();
    setExpandedCheatsheets(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const expandAll = () => {
    const allExpanded = {};
    modules.forEach(ch => {
      allExpanded[ch.id] = true;
    });
    setExpandedChapters(allExpanded);
  };

  const collapseAll = () => {
    const allCollapsed = {};
    modules.forEach(ch => {
      allCollapsed[ch.id] = false;
    });
    setExpandedChapters(allCollapsed);
  };

  // Flattened problems for stats
  const allProblems = useMemo(() => {
    const list = [];
    modules.forEach(mod => {
      mod.mustDoConceptSums.forEach(p => list.push(p));
      mod.qualifierSums.forEach(p => list.push(p));
    });
    return list;
  }, [modules]);

  const totalProblemsCount = allProblems.length;
  const totalMustDoCount = allProblems.filter(p => p.isMustDo).length;
  const totalSolvedCount = useMemo(() => {
    return allProblems.filter(p => solvedProblems[p.id]).length;
  }, [allProblems, solvedProblems]);

  const overallProgressPct = Math.round((totalSolvedCount / (totalProblemsCount || 1)) * 100);

  // Filter modules and problems according to search, difficulty, and type
  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return modules.map(mod => {
      // If filtering by specific chapter
      if (selectedChapterFilter !== 'ALL' && mod.id !== selectedChapterFilter) {
        return null;
      }

      const matchProblem = (p, isMustDo) => {
        // Difficulty filter
        if (selectedDifficulty !== 'ALL' && (p.difficulty || '').toUpperCase() !== selectedDifficulty) {
          return false;
        }

        // Type filter
        if (filterType === 'MUST_DO' && !isMustDo) return false;
        if (filterType === 'QUALIFIER' && isMustDo) return false;
        if (filterType === 'UNSOLVED' && solvedProblems[p.id]) return false;

        // Search query
        if (query) {
          const matchTitle = (p.title || '').toLowerCase().includes(query);
          const matchId = String(p.frontendQuestionId || p.id).includes(query);
          const matchPattern = (p.pattern || '').toLowerCase().includes(query);
          const matchWhy = (p.whyMustDo || p.qualificationGoal || '').toLowerCase().includes(query);
          const matchComp = (p.companies || []).some(c => c.toLowerCase().includes(query));
          const matchChapter = mod.title.toLowerCase().includes(query) || mod.tagline.toLowerCase().includes(query);

          if (!matchTitle && !matchId && !matchPattern && !matchWhy && !matchComp && !matchChapter) {
            return false;
          }
        }

        return true;
      };

      const filteredMustDo = mod.mustDoConceptSums.filter(p => matchProblem(p, true));
      const filteredQualifiers = mod.qualifierSums.filter(p => matchProblem(p, false));

      if (filteredMustDo.length === 0 && filteredQualifiers.length === 0) {
        if (query && (mod.title.toLowerCase().includes(query) || mod.tagline.toLowerCase().includes(query))) {
          return {
            ...mod,
            mustDoConceptSums: mod.mustDoConceptSums,
            qualifierSums: mod.qualifierSums
          };
        }
        return null;
      }

      return {
        ...mod,
        mustDoConceptSums: filteredMustDo,
        qualifierSums: filteredQualifiers
      };
    }).filter(Boolean);
  }, [modules, searchQuery, selectedDifficulty, filterType, selectedChapterFilter, solvedProblems]);

  const handlePickRandom = async () => {
    if (pickingRandom) return;
    setPickingRandom(true);
    try {
      const random = await fetchRandomLeetCodeProblem(solvedProblems);
      if (random) {
        navigate(`/problems/${random.frontendQuestionId || random.id || random.titleSlug}`);
        return;
      }
    } catch (err) {
      console.error('Failed to fetch random LeetCode problem:', err);
    } finally {
      setPickingRandom(false);
    }

    // Fallback to loaded chapter pool if full API fails
    const unsolved = allProblems.filter(p => !solvedProblems[p.id]);
    const pool = unsolved.length > 0 ? unsolved : allProblems;
    if (pool.length === 0) return;
    const random = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/problems/${random.frontendQuestionId || random.id || random.titleSlug}`);
  };

  const handleResumeNext = () => {
    const nextUnsolvedMustDo = allProblems.find(p => p.isMustDo && !solvedProblems[p.id]);
    const chosen = nextUnsolvedMustDo || allProblems.find(p => !solvedProblems[p.id]) || allProblems[0];
    if (chosen) {
      navigate(`/problems/${chosen.frontendQuestionId || chosen.id || chosen.titleSlug}`);
    }
  };

  return (
    <div className="dsa-curriculum-container">
      {/* 1. Navigation Sidebar */}
      <aside className="dsa-sidebar">
        <div className="dsa-sidebar-header">
          <div className="dsa-curriculum-badge">
            <SparklesIcon size={14} color="#e11d48" />
            <span>Structured Roadmap</span>
          </div>
          <h2 className="dsa-sidebar-title">16 DSA Chapters</h2>
        </div>

        <div className="dsa-sidebar-nav">
          <button
            className={`dsa-nav-item ${selectedChapterFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedChapterFilter('ALL')}
          >
            <LayersIcon size={16} color={selectedChapterFilter === 'ALL' ? '#be123c' : '#64748b'} />
            <span className="nav-item-label">All 16 Chapters</span>
            <span className="nav-item-count">{allProblems.length}</span>
          </button>

          <div className="dsa-nav-divider">CHAPTERS</div>

          <div className="dsa-chapters-quicklist">
            {(modules.length > 0 ? modules : CHAPTER_CONFIGS).map(mod => {
              const modProblems = [...(mod.mustDoConceptSums || []), ...(mod.qualifierSums || [])];
              const modSolved = modProblems.filter(p => solvedProblems[p.id]).length;
              const isComplete = modSolved === modProblems.length && modProblems.length > 0;

              return (
                <button
                  key={mod.id}
                  className={`dsa-chapter-quicklink ${selectedChapterFilter === mod.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedChapterFilter(mod.id);
                    const el = document.getElementById(mod.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  <span className="chapter-icon">
                    <ChapterIconSVG chapterId={mod.id} size={18} />
                  </span>
                  <div className="chapter-info">
                    <span className="chapter-num">Ch. {mod.chapterNumber}</span>
                    <span className="chapter-name">{mod.title.replace(' Masterclass', '')}</span>
                  </div>
                  <span className={`chapter-progress-pill ${isComplete ? 'complete' : ''}`}>
                    {modSolved}/{modProblems.length || '•'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="dsa-sidebar-footer">
          <div className="streak-callout">
            <FlameIcon size={18} color="#f43f5e" />
            <div>
              <div className="streak-callout-title">
                {streak > 0 ? `${streak} Day${streak === 1 ? '' : 's'} Streak!` : '0 Days Streak'}
              </div>
              <div className="streak-callout-sub">
                {streak > 0 ? 'Keep the momentum going' : 'Solve a problem today to start!'}
              </div>
            </div>
          </div>
          <Link to="/custom" className="dsa-sidebar-sandbox-btn">
            <CodeIcon size={15} color="#fff" />
            <span>AI Code Sandbox</span>
          </Link>
        </div>
      </aside>

      {/* 2. Main Curriculum Content */}
      <main className="dsa-main-curriculum">
        {/* Top Hero Banner & Metrics */}
        <section className="dsa-hero-banner">
          <div className="hero-content">
            <div className="hero-tags">
              <span className="hero-tag-badge">
                <TargetIcon size={13} color="#e11d48" />
                Conceptual Understanding & Future Qualification
              </span>
              <span className="hero-tag-badge highlight">
                <RocketIcon size={13} color="#ea580c" />
                Live API & FAANG High-Frequency Curriculum
              </span>
            </div>
            <h1 className="hero-title">DSA Chapter-Wise Concept Modules</h1>
            <p className="hero-subtitle">
              Master the must-do LeetCode sums designed to build indestructible conceptual anchors, then conquer the qualification sums that test interview variations.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="hero-stats-grid">
            <div className="stat-card">
              <div className="stat-value">{modules.length || 16}</div>
              <div className="stat-label">Chapters / Modules</div>
            </div>

            <div className="stat-card">
              <div className="stat-value">{totalMustDoCount}</div>
              <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <KeyIcon size={12} color="#be123c" /> Must-Do Anchors
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-value">{totalSolvedCount} / {totalProblemsCount || '...'}</div>
              <div className="stat-label">Sums Solved ({overallProgressPct}%)</div>
            </div>

            <div className="stat-card action-stat">
              <button onClick={handleResumeNext} className="hero-resume-btn">
                <SparklesIcon size={13} color="#ffffff" />
                <span>Next Unsolved</span>
              </button>
              <button onClick={handlePickRandom} disabled={pickingRandom} className="hero-random-btn" title="Pick Random LeetCode Problem">
                <ShuffleIcon size={13} />
                <span>{pickingRandom ? 'Picking...' : 'Random'}</span>
              </button>
            </div>
          </div>

          {/* Global Progress Bar */}
          <div className="overall-progress-bar-wrap">
            <div className="overall-progress-bar-track">
              <div
                className="overall-progress-bar-fill"
                style={{ width: `${Math.max(overallProgressPct, 3)}%` }}
              />
            </div>
          </div>
        </section>

        {/* Search, Filter & View Controls */}
        <section className="dsa-controls-panel">
          <div className="controls-search-row">
            <div className="search-box">
              <SearchIcon size={16} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search sums by name, #ID, concept pattern, company, or chapter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button className="clear-search-btn" onClick={() => setSearchQuery('')}>×</button>
              )}
            </div>

            <div className="filter-selects">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="custom-select"
              >
                <option value="ALL">All Difficulties</option>
                <option value="EASY">Easy Only</option>
                <option value="MEDIUM">Medium Only</option>
                <option value="HARD">Hard Only</option>
              </select>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="custom-select"
              >
                <option value="ALL">All Problem Types</option>
                <option value="MUST_DO">🔑 Must-Do Concepts Only</option>
                <option value="QUALIFIER">🚀 Interview Qualifiers Only</option>
                <option value="UNSOLVED">⏳ Unsolved Only</option>
              </select>
            </div>
          </div>

          <div className="controls-toggle-row">
            <div className="view-mode-tabs">
              <button
                className={`view-mode-btn ${selectedChapterFilter === 'ALL' ? 'active' : ''}`}
                onClick={() => setSelectedChapterFilter('ALL')}
              >
                All Chapters View
              </button>
              {selectedChapterFilter !== 'ALL' && (
                <button
                  className="view-mode-btn active"
                  onClick={() => setSelectedChapterFilter('ALL')}
                >
                  Filtered: {modules.find(c => c.id === selectedChapterFilter)?.title} ✕
                </button>
              )}
            </div>

            <div className="expand-collapse-actions">
              <button onClick={expandAll} className="toggle-all-btn">
                <ChevronDownIcon size={14} /> Expand All
              </button>
              <button onClick={collapseAll} className="toggle-all-btn">
                <ChevronUpIcon size={14} /> Collapse All
              </button>
            </div>
          </div>
        </section>

        {/* Chapter Modules List */}
        <section className="dsa-modules-stream">
          {loading ? (
            <div className="loading-state-box">
              <SparklesIcon size={32} color="#e11d48" />
              <h3>Fetching Dynamic LeetCode Modules...</h3>
              <p>Connecting to live problem repository and building conceptual roadmap.</p>
            </div>
          ) : filteredModules.length === 0 ? (
            <div className="empty-state-box">
              <SearchIcon size={32} color="#e11d48" />
              <h3>No sums found matching your criteria</h3>
              <p>Try clearing your search query or relaxing your difficulty filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDifficulty('ALL');
                  setFilterType('ALL');
                  setSelectedChapterFilter('ALL');
                }}
                className="reset-filters-btn"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredModules.map((module) => {
              const isExpanded = expandedChapters[module.id] !== false;
              const isCheatsheetOpen = expandedCheatsheets[module.id] === true;
              
              const allModProblems = [...module.mustDoConceptSums, ...module.qualifierSums];
              const solvedCount = allModProblems.filter(p => solvedProblems[p.id]).length;
              const modProgressPct = Math.round((solvedCount / (allModProblems.length || 1)) * 100);
              const isChapterDone = solvedCount === allModProblems.length && allModProblems.length > 0;

              return (
                <div
                  key={module.id}
                  id={module.id}
                  className={`dsa-module-card ${isChapterDone ? 'module-completed' : ''}`}
                >
                  {/* Module Header */}
                  <div
                    className="module-card-header"
                    onClick={() => toggleChapter(module.id)}
                  >
                    <div className="module-header-left">
                      <span className="module-emoji-icon">
                        <ChapterIconSVG chapterId={module.id} size={32} />
                      </span>
                      <div className="module-titles">
                        <div className="module-meta-tags">
                          <span className="chapter-badge">Chapter {module.chapterNumber}</span>
                          <span className="complexity-badge">
                            Time: {module.complexity.time} • Space: {module.complexity.space}
                          </span>
                        </div>
                        <h2 className="module-main-title">{module.title}</h2>
                        <p className="module-tagline">{module.tagline}</p>
                      </div>
                    </div>

                    <div className="module-header-right">
                      <div className="module-progress-summary">
                        <div className="progress-numbers">
                          <span className="solved-counter">
                            <strong>{solvedCount}</strong> / {allModProblems.length} Solved
                          </span>
                          <span className="progress-percent">{modProgressPct}%</span>
                        </div>
                        <div className="module-mini-track">
                          <div
                            className="module-mini-fill"
                            style={{ width: `${Math.max(modProgressPct, solvedCount > 0 ? 5 : 0)}%` }}
                          />
                        </div>
                      </div>

                      <button
                        className="module-collapse-toggle"
                        aria-label="Toggle Chapter"
                      >
                        {isExpanded ? <ChevronUpIcon size={18} /> : <ChevronDownIcon size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Module Collapsible Body */}
                  {isExpanded && (
                    <div className="module-card-body">
                      {/* Concept & Mental Model Cheatsheet Accordion */}
                      {module.cheatsheet && (
                        <div className={`concept-cheatsheet-box ${isCheatsheetOpen ? 'expanded' : ''}`}>
                          <div
                            className="cheatsheet-header"
                            onClick={(e) => toggleCheatsheet(module.id, e)}
                          >
                            <div className="cheatsheet-title">
                              <LightbulbIcon size={16} color="#e11d48" />
                              <span>💡 Chapter Mental Model & Conceptual Cheatsheet</span>
                            </div>
                            <span className="cheatsheet-toggle-hint">
                              {isCheatsheetOpen ? 'Hide Cheatsheet ▲' : 'View Pattern Intuition ▼'}
                            </span>
                          </div>

                          {isCheatsheetOpen && (
                            <div className="cheatsheet-content">
                              <div className="cheatsheet-mental-model">
                                <strong>Mental Model:</strong> {module.cheatsheet.mentalModel}
                              </div>

                              <div className="cheatsheet-grid">
                                <div className="cheatsheet-col">
                                  <span className="cheatsheet-col-title">🎯 Core Sub-Patterns</span>
                                  <ul className="cheatsheet-list">
                                    {module.cheatsheet.keyPatterns.map((pat, idx) => (
                                      <li key={idx}>{pat}</li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="cheatsheet-col warning">
                                  <span className="cheatsheet-col-title">⚠️ Common Interview Pitfalls</span>
                                  <p className="pitfall-text">{module.cheatsheet.pitfalls}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Section 1: Must-Do Conceptual Anchors */}
                      {module.mustDoConceptSums.length > 0 && (
                        <div className="problems-section-block">
                          <div className="section-block-header must-do">
                            <div className="section-title-wrap">
                              <KeyIcon size={16} color="#be123c" />
                              <span className="section-title-text">Must-Do Conceptual Anchors</span>
                            </div>
                            <span className="section-description-text">
                              {chapterPracticeFocus[module.chapterNumber - 1]}
                            </span>
                          </div>

                          <nav className="chapter-practice-path" aria-label="Guided problem order">
                            <ol>
                              {module.mustDoConceptSums.map(p => (
                                <li key={p.id}><Link to={`/problems/${p.frontendQuestionId || p.id}`}>{p.title}</Link></li>
                              ))}
                            </ol>
                          </nav>

                          <div className="problems-grid">
                            {module.mustDoConceptSums.map((p) => {
                              const isSolved = Boolean(solvedProblems[p.id]);
                              const practiceOnly = Boolean(localStorage.getItem(
                                videoPracticeKey(user?.id, p.frontendQuestionId || p.id)
                              ));
                              const diffClass = p.difficulty.toLowerCase();

                              return (
                                <div
                                  key={p.id}
                                  className={`problem-card anchor-card ${isSolved ? 'solved' : ''}`}
                                >
                                  <div className="problem-card-top">
                                    <button
                                      className={`solved-checkbox-btn ${isSolved ? 'checked' : ''}`}
                                      onClick={(e) => toggleSolved(p.id, e)}
                                      disabled={practiceOnly && !isSolved}
                                      title={isSolved ? "Mark as Unsolved" : practiceOnly ? "Video practice earns no credit" : "Mark as Solved"}
                                    >
                                      {isSolved && <CheckIcon size={14} color="#fff" />}
                                    </button>

                                    <div className="problem-main-info">
                                      <div className="problem-title-row">
                                        <Link
                                          to={`/problems/${p.frontendQuestionId || p.id || p.titleSlug}`}
                                          className="problem-name-link"
                                        >
                                          <span className="problem-id">#{p.frontendQuestionId || p.id}</span>
                                          <span className="problem-title-text">{p.title}</span>
                                        </Link>
                                      </div>

                                      <div className="problem-badges-row">
                                        <span className={`diff-pill ${diffClass}`}>{p.difficulty}</span>
                                        {practiceOnly && <span className="pattern-pill">Practice only</span>}
                                        {p.pattern && (
                                          <span className="pattern-pill">
                                            <TargetIcon size={11} color="#64748b" /> {p.pattern}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="problem-card-bottom">
                                    <div className="companies-pills">
                                      {p.companies?.slice(0, 3).map((comp, idx) => (
                                        <span key={idx} className="comp-tag">{comp}</span>
                                      ))}
                                    </div>

                                    <Link
                                      to={`/problems/${p.frontendQuestionId || p.id || p.titleSlug}`}
                                      className="solve-cta-btn"
                                    >
                                      <span>Solve</span>
                                      <span className="arrow">➔</span>
                                    </Link>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Section 2: Future Interview Qualifiers */}
                      {module.qualifierSums.length > 0 && (
                        <div className="problems-section-block qualifiers">
                          <div className="section-block-header qualifiers">
                            <div className="section-title-wrap">
                              <RocketIcon size={16} color="#c2410c" />
                              <span className="section-title-text">Future Interview Qualifiers</span>
                            </div>
                            <span className="section-description-text">
                              High-frequency variations tested in technical interviews
                            </span>
                          </div>

                          <div className="problems-grid">
                            {module.qualifierSums.map((p) => {
                              const isSolved = Boolean(solvedProblems[p.id]);
                              const diffClass = p.difficulty.toLowerCase();

                              return (
                                <div
                                  key={p.id}
                                  className={`problem-card qualifier-card ${isSolved ? 'solved' : ''}`}
                                >
                                  <div className="problem-card-top">
                                    <button
                                      className={`solved-checkbox-btn ${isSolved ? 'checked' : ''}`}
                                      onClick={(e) => toggleSolved(p.id, e)}
                                      title={isSolved ? "Mark as Unsolved" : "Mark as Solved"}
                                    >
                                      {isSolved && <CheckIcon size={14} color="#fff" />}
                                    </button>

                                    <div className="problem-main-info">
                                      <div className="problem-title-row">
                                        <Link
                                          to={`/problems/${p.frontendQuestionId || p.id || p.titleSlug}`}
                                          className="problem-name-link"
                                        >
                                          <span className="problem-id">#{p.frontendQuestionId || p.id}</span>
                                          <span className="problem-title-text">{p.title}</span>
                                        </Link>
                                      </div>

                                      <div className="problem-badges-row">
                                        <span className={`diff-pill ${diffClass}`}>{p.difficulty}</span>
                                        {p.pattern && (
                                          <span className="pattern-pill">
                                            <TargetIcon size={11} color="#64748b" /> {p.pattern}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="problem-card-bottom">
                                    <div className="companies-pills">
                                      {p.companies?.slice(0, 3).map((comp, idx) => (
                                        <span key={idx} className="comp-tag">{comp}</span>
                                      ))}
                                    </div>

                                    <Link
                                      to={`/problems/${p.frontendQuestionId || p.id || p.titleSlug}`}
                                      className="solve-cta-btn qualifier-cta"
                                    >
                                      <span>Solve</span>
                                      <span className="arrow">➔</span>
                                    </Link>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}