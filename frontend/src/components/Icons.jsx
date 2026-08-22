// src/components/Icons.jsx
// Premium Vector SVG Icon Suite with Duo-Tone Accents and Gradients

import React from 'react';

// General UI Icons with crisp stroke and aesthetic detailing
export const SparklesIcon = ({ size = 18, color = '#e11d48' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.4 7.6L20 10L14.4 12.4L12 18L9.6 12.4L4 10L9.6 7.6L12 2Z" fill="url(#sparkle-grad)" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M19 16L20.2 18.8L23 20L20.2 21.2L19 24L17.8 21.2L15 20L17.8 18.8L19 16Z" fill="#fda4af" />
    <path d="M5 2L5.8 3.8L7.6 4.6L5.8 5.4L5 7.2L4.2 5.4L2.4 4.6L4.2 3.8L5 2Z" fill="#fda4af" />
    <defs>
      <linearGradient id="sparkle-grad" x1="4" y1="2" x2="20" y2="18" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f43f5e" />
        <stop offset="1" stopColor="#be123c" />
      </linearGradient>
    </defs>
  </svg>
);

export const BrainIcon = ({ size = 18, color = '#e11d48' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04Z" fill="#ffe4e6" fillOpacity="0.3" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04Z" fill="#ffe4e6" fillOpacity="0.3" />
    <path d="M12 4v16" strokeDasharray="2 2" />
  </svg>
);

export const CodeIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" stroke="#fda4af" strokeWidth="1.8" />
  </svg>
);

export const KeyIcon = ({ size = 16, color = '#be123c' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7.5" cy="15.5" r="5" fill="#ffe4e6" stroke={color} strokeWidth="1.8" />
    <circle cx="7.5" cy="15.5" r="2" fill={color} />
    <path d="M11 12L21 2M21 2H16.5M21 2V6.5M17 6L19 8M14 9L16 11" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RocketIcon = ({ size = 16, color = '#ea580c' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.5 16.5C3.5 17.5 3 20 3 20C3 20 5.5 19.5 6.5 18.5C7.5 17.5 7.5 16 6.5 15C5.5 14 4 14 4.5 16.5Z" fill="#ffedd5" stroke={color} strokeWidth="1.5" />
    <path d="M14.5 3.5C12 6 10 9.5 10 13L11 14L14.5 10.5M14.5 3.5C17.5 3.5 20.5 6.5 20.5 9.5C20.5 9.5 17 11.5 14.5 14L13.5 13L17 9.5M14.5 3.5L20.5 9.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="15.5" cy="8.5" r="1.5" fill={color} />
  </svg>
);

export const TargetIcon = ({ size = 16, color = '#e11d48' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill="#fff1f2" />
    <circle cx="12" cy="12" r="5" stroke="#f43f5e" strokeWidth="1.6" fill="#ffe4e6" />
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

export const LayersIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" fill="#ffe4e6" fillOpacity="0.4" />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>
);

export const LightbulbIcon = ({ size = 18, color = '#e11d48' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 18H15M10 21H14M12 2A7 7 0 0 0 5 9C5 12.3 7 14.5 8 16H16C17 14.5 19 12.3 19 9A7 7 0 0 0 12 2Z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="#fff1f2" />
    <path d="M12 6V9M10 8L12 9L14 8" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FlameIcon = ({ size = 18, color = '#f43f5e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C10.5 4.5 9 6.5 9 9.5C9 11.2 10.3 12.5 12 12.5C13.7 12.5 15 11.2 15 9.5C15 6.5 13.5 4.5 12 2Z" fill="#ffedd5" />
    <path d="M12 2C7.5 6.5 4 11 4 15.5C4 19.6 7.6 23 12 23C16.4 23 20 19.6 20 15.5C20 11 16.5 6.5 12 2Z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="url(#flame-grad)" />
    <path d="M12 15C10.9 15 10 15.9 10 17C10 18.5 11.2 19.5 12 20C12.8 19.5 14 18.5 14 17C14 15.9 13.1 15 12 15Z" fill="#ffffff" />
    <defs>
      <linearGradient id="flame-grad" x1="12" y1="2" x2="12" y2="23" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fb7185" stopOpacity="0.6" />
        <stop offset="1" stopColor="#e11d48" stopOpacity="0.9" />
      </linearGradient>
    </defs>
  </svg>
);

export const BookOpenIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3H8A4 4 0 0 1 12 7V21A3 3 0 0 0 9 18H2Z" fill="#ffe4e6" fillOpacity="0.3" />
    <path d="M22 3H16A4 4 0 0 0 12 7V21A3 3 0 0 1 15 18H22Z" fill="#ffe4e6" fillOpacity="0.3" />
  </svg>
);

export const SearchIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2.5" />
  </svg>
);

export const ShuffleIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 3 21 3 21 8" />
    <line x1="4" y1="20" x2="21" y2="3" />
    <polyline points="21 16 21 21 16 21" />
    <line x1="15" y1="15" x2="21" y2="21" />
    <line x1="4" y1="4" x2="9" y2="9" />
  </svg>
);

export const CheckIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const ChevronDownIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ChevronUpIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

export const ChevronRightIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const ChevronLeftIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

export const CompassIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" fill="#ffe4e6" fillOpacity="0.2" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#e11d48" stroke="#be123c" />
  </svg>
);

export const LogOutIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export const PlayIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export const CheckCircleIcon = ({ size = 18, color = '#16a34a' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export const AlertTriangleIcon = ({ size = 18, color = '#f59e0b' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" fill="#fef3c7" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export const ClockIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// -------------------------------------------------------------
// PREMIUM CHAPTER ARTWORK SVGS (Bespoke 32x32 Vector Badges)
// -------------------------------------------------------------

export const ChapterIconSVG = ({ chapterId, size = 32 }) => {
  switch (chapterId) {
    case 'ch-1-arrays-hashing':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="2" y="6" width="28" height="20" rx="6" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
          <rect x="6" y="10" width="5" height="12" rx="2" fill="#fda4af" />
          <rect x="13.5" y="10" width="5" height="12" rx="2" fill="#fb7185" />
          <rect x="21" y="10" width="5" height="12" rx="2" fill="#e11d48" />
          <path d="M8.5 2v4M23.5 2v4M8.5 26v4M23.5 26v4" stroke="#be123c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ch-2-two-pointers':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="2" y="12" width="28" height="8" rx="4" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.8" />
          <path d="M4 8L9 12L4 16" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 8L23 12L28 16" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="3.5" fill="#be123c" />
        </svg>
      );

    case 'ch-3-sliding-window':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="3" y="13" width="26" height="6" rx="3" fill="#f1f5f9" />
          <rect x="8" y="7" width="16" height="18" rx="4" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="11" cy="16" r="2.5" fill="#fb7185" />
          <circle cx="16" cy="16" r="2.5" fill="#e11d48" />
          <circle cx="21" cy="16" r="2.5" fill="#be123c" />
          <path d="M24 10L27 10" stroke="#be123c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ch-4-stack':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="24" rx="11" ry="4" fill="#fecdd3" stroke="#e11d48" strokeWidth="1.8" />
          <ellipse cx="16" cy="18" rx="11" ry="4" fill="#fda4af" stroke="#e11d48" strokeWidth="1.8" />
          <ellipse cx="16" cy="12" rx="11" ry="4" fill="#fff1f2" stroke="#be123c" strokeWidth="2" />
          <path d="M16 3V9M13 6L16 3L19 6" stroke="#be123c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ch-5-binary-search':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="14" cy="14" r="9" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
          <line x1="14" y1="8" x2="14" y2="20" stroke="#fda4af" strokeWidth="1.8" strokeDasharray="2 2" />
          <line x1="8" y1="14" x2="20" y2="14" stroke="#fda4af" strokeWidth="1.8" strokeDasharray="2 2" />
          <circle cx="14" cy="14" r="3" fill="#be123c" />
          <path d="M21 21L29 29" stroke="#be123c" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'ch-6-linked-lists':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="3" y="11" width="8" height="10" rx="3" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <rect x="21" y="11" width="8" height="10" rx="3" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <path d="M11 16H20M20 16L17 13M20 16L17 19" stroke="#be123c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="7" cy="16" r="1.5" fill="#be123c" />
          <circle cx="25" cy="16" r="1.5" fill="#be123c" />
        </svg>
      );

    case 'ch-7-trees':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="7" r="4.5" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
          <circle cx="8" cy="23" r="4" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
          <circle cx="24" cy="23" r="4" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
          <path d="M13 11L9.5 19M19 11L22.5 19" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="7" r="1.5" fill="#be123c" />
        </svg>
      );

    case 'ch-8-bst':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="6" r="4" fill="#fb7185" />
          <circle cx="8" cy="18" r="3.5" fill="#fda4af" />
          <circle cx="24" cy="18" r="3.5" fill="#e11d48" />
          <path d="M14 9L10 15M18 9L22 15" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 27H28" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
        </svg>
      );

    case 'ch-9-backtracking':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path d="M18 3L6 17H15L13 29L25 15H16L18 3Z" fill="url(#backtrack-grad)" stroke="#be123c" strokeWidth="1.8" strokeLinejoin="round" />
          <defs>
            <linearGradient id="backtrack-grad" x1="6" y1="3" x2="25" y2="29" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fb7185" />
              <stop offset="1" stopColor="#e11d48" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'ch-10-heap':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="16,4 28,26 4,26" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" strokeLinejoin="round" />
          <line x1="10" y1="15" x2="22" y2="15" stroke="#fda4af" strokeWidth="1.8" />
          <circle cx="16" cy="10" r="2.5" fill="#be123c" />
          <circle cx="11" cy="21" r="2" fill="#fda4af" />
          <circle cx="21" cy="21" r="2" fill="#fda4af" />
        </svg>
      );

    case 'ch-11-graphs-bfs-dfs':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="7" cy="9" r="3.5" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <circle cx="25" cy="9" r="3.5" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <circle cx="16" cy="24" r="4" fill="#ffe4e6" stroke="#be123c" strokeWidth="2" />
          <circle cx="24" cy="23" r="2" fill="#fda4af" />
          <path d="M10 10L22 10M8 12L14 21M24 12L18 21" stroke="#fda4af" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'ch-12-graphs-topo-unionfind':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="3" y="5" width="10" height="8" rx="2" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <rect x="19" y="5" width="10" height="8" rx="2" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <rect x="11" y="19" width="10" height="8" rx="2" fill="#ffe4e6" stroke="#be123c" strokeWidth="2" />
          <path d="M8 13V16H13V19M24 13V16H19V19" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ch-13-1d-dp':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path d="M3 26H7V20H13V14H19V8H25V2H29" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 26C8 25 12 18 16 13C20 8 24 4 28 3" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="13" r="3" fill="#be123c" />
        </svg>
      );

    case 'ch-14-2d-dp':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#fff1f2" stroke="#e11d48" strokeWidth="1.8" />
          <line x1="12" y1="4" x2="12" y2="28" stroke="#fecdd3" strokeWidth="1.5" />
          <line x1="20" y1="4" x2="20" y2="28" stroke="#fecdd3" strokeWidth="1.5" />
          <line x1="4" y1="12" x2="28" y2="12" stroke="#fecdd3" strokeWidth="1.5" />
          <line x1="4" y1="20" x2="28" y2="20" stroke="#fecdd3" strokeWidth="1.5" />
          <path d="M6 6L14 14L22 22" stroke="#be123c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="2.5" fill="#be123c" />
        </svg>
      );

    case 'ch-15-intervals-greedy':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="8" width="16" height="5" rx="2.5" fill="#fda4af" />
          <rect x="12" y="15" width="16" height="5" rx="2.5" fill="#fb7185" />
          <rect x="7" y="22" width="12" height="5" rx="2.5" fill="#e11d48" />
          <line x1="15" y1="4" x2="15" y2="28" stroke="#be123c" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );

    case 'ch-16-trie-advanced':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="5" r="3" fill="#be123c" />
          <circle cx="9" cy="14" r="2.8" fill="#fda4af" />
          <circle cx="23" cy="14" r="2.8" fill="#fda4af" />
          <circle cx="5" cy="24" r="2.5" fill="#e11d48" />
          <circle cx="13" cy="24" r="2.5" fill="#e11d48" />
          <circle cx="23" cy="24" r="2.5" fill="#e11d48" />
          <path d="M14 7L10 12M18 7L22 12M8 16L6 22M10 16L12 22M23 16V22" stroke="#be123c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
          <path d="M12 16H20M16 12V20" stroke="#be123c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};
