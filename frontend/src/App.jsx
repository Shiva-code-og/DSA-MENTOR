// App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProblemList from './pages/ProblemList';
import ProblemDetail from './pages/ProblemDetail';
import CustomProblem from './pages/CustomProblem';
import Profile from './pages/Profile';
import {
  SparklesIcon,
  BookOpenIcon,
  LogOutIcon,
  CodeIcon,
  CompassIcon,
  FlameIcon,
  LayersIcon
} from './components/Icons';
import './App.css';

function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

function Nav() {
  const { token, logout } = useAuth();
  const location = useLocation();
  const isHomeActive = location.pathname === '/';
  const isProblemsActive = location.pathname.startsWith('/problems');

  // Hide global navbar on hero landing page for pure immersive magazine aesthetic
  if (isHomeActive) {
    return null;
  }

  return (
    <header className="nav-header">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="nav-brand">
            <div className="nav-logo-badge">
              <SparklesIcon size={17} color="#e11d48" />
            </div>
            <span>DSA Mentor</span>
          </Link>

          <nav className="nav-links">
            <Link
              to="/problems"
              className={`nav-link ${isProblemsActive ? 'active' : ''}`}
            >
              <BookOpenIcon size={15} color={isProblemsActive ? '#be123c' : '#64748b'} />
              <span>16 Chapters</span>
            </Link>

            <Link
              to="/custom"
              className={`nav-link ${location.pathname === '/custom' ? 'active' : ''}`}
            >
              <CodeIcon size={15} color={location.pathname === '/custom' ? '#be123c' : '#64748b'} />
              <span>AI Sandbox / Custom</span>
            </Link>

            {token && (
              <Link
                to="/profile"
                className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
              >
                <CompassIcon size={15} color={location.pathname === '/profile' ? '#be123c' : '#64748b'} />
                <span>My Profile & History</span>
              </Link>
            )}
          </nav>
        </div>

        <div className="nav-right">
          {token ? (
            <div className="nav-user-actions">
              <div className="nav-streak-badge" title="Daily Streak Active">
                <FlameIcon size={14} color="#e11d48" />
                <span>3 Days</span>
              </div>
              <Link to="/profile" className="nav-profile-btn">
                <span>👤 Profile</span>
              </Link>
              <button onClick={logout} className="nav-logout-btn" title="Sign Out">
                <LogOutIcon size={14} color="#64748b" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="nav-auth-buttons">
              <Link to="/login" className="nav-login-btn">
                Sign In
              </Link>
              <Link to="/signup" className="nav-signup-btn">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/problems" element={<ProblemList />} />
            <Route path="/problems/:id" element={<ProblemDetail />} />
            <Route path="/custom" element={<PrivateRoute><CustomProblem /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}