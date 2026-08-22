// src/pages/Landing.jsx
// Magnific Japanese Editorial Hero Layout for DSA Mentor

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  SparklesIcon,
  BookOpenIcon,
  CodeIcon,
  FlameIcon,
  CompassIcon,
  LayersIcon,
  SearchIcon,
  RocketIcon,
  ChevronRightIcon
} from '../components/Icons';
import './Landing.css';

export default function Landing() {
  const { token } = useAuth();

  return (
    <div className="magnific-hero-wrapper">
      {/* 1. Left Minimal Icon Rail */}
      <aside className="magnific-left-rail">
        <Link to="/" className="rail-icon-btn active" title="Home Overview">
          <CompassIcon size={20} color="#18181b" />
        </Link>

        <Link to="/problems" className="rail-icon-btn" title="16 Chapters Roadmap">
          <LayersIcon size={20} color="#71717a" />
        </Link>

        <Link to="/custom" className="rail-icon-btn" title="AI Code Sandbox">
          <CodeIcon size={20} color="#71717a" />
        </Link>

        <Link to={token ? "/profile" : "/login"} className="rail-icon-btn" title="Profile & Progress">
          <FlameIcon size={20} color="#71717a" />
        </Link>
      </aside>

      {/* 2. Main Presentation Canvas Card */}
      <div className="magnific-main-card">
        {/* Top Navbar inside Canvas */}
        <header className="magnific-card-header">
          <div className="magnific-brand-left">
            <Link to="/" className="magnific-logo-link">
              <span className="magnific-logo-bold">DSA</span>
              <span className="magnific-logo-sub">MENTOR</span>
            </Link>
          </div>

          <nav className="magnific-menu-nav">
            <Link to="/" className="magnific-nav-item active-text">
              HOME
            </Link>

            <Link to="/problems" className="magnific-nav-item tab-highlight">
              <span>16 CHAPTERS</span>
            </Link>

            <Link to="/custom" className="magnific-nav-item">
              AI SANDBOX
            </Link>

            <Link to={token ? "/profile" : "/login"} className="magnific-nav-item">
              {token ? "PROFILE" : "SIGN IN"}
            </Link>

            <Link to="/problems" className="magnific-nav-search" title="Search Problems">
              <SearchIcon size={16} color="#18181b" />
            </Link>
          </nav>
        </header>

        {/* Split Hero Layout */}
        <div className="magnific-hero-body">
          {/* Left Column: Black & White Illustration */}
          <div className="magnific-art-column">
            <div className="magnific-art-frame">
              <img
                src="/images/hero_group_people.jpg"
                alt="DSA Mentor Community and Engineers"
                className="magnific-art-img"
              />
              <div className="art-corner-tag">
                <span>EST. 2026</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bold Typography & Action Call */}
          <div className="magnific-text-column">
            <div className="magnific-heading-wrap">
              <h1 className="magnific-hero-title">
                HELLO <span className="title-people">PE<span className="yellow-o">O</span>PLE!</span>
              </h1>
              <div className="magnific-accent-line" />
            </div>

            <p className="magnific-hero-desc">
              Master 16 core algorithmic chapters with indestructible mental models, Socratic AI pair programming, and live LeetCode test execution. No memorization—just pure conceptual clarity.
            </p>

            <div className="magnific-action-row">
              <Link to="/problems" className="magnific-know-more-btn">
                <span>START SOLVING</span>
                <span className="btn-arrow">&rarr;</span>
              </Link>

              <Link to="/custom" className="magnific-secondary-btn">
                <span>OPEN AI SANDBOX</span>
              </Link>
            </div>

            <div className="magnific-bottom-meta">
              <div className="yellow-dots-pagination">
                <span className="dot active" />
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>

              <div className="meta-stats-tag">
                <span>100+ Must-Do Concepts &bull; Zero Hardcoding</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
