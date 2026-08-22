// src/components/ArtisticIllustrations.jsx
// Editorial character portraits with organic brush blobs & textured styling

import React from 'react';

// Hero Main Character: Curious Learner with Cobalt Blob
export const HeroArtisticPortrait = ({ width = 240, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Organic Cobalt Blue Brush Blob */}
    <path
      d="M120 18C165 10 205 35 215 75C225 115 195 160 150 172C105 184 55 168 40 128C25 88 75 26 120 18Z"
      fill="#2563eb"
    />
    <path
      d="M140 25C175 20 200 45 208 80C216 115 190 150 155 160C120 170 70 155 58 120C46 85 105 30 140 25Z"
      fill="#1d4ed8"
      opacity="0.5"
    />

    {/* Stylized Character Face */}
    {/* Neck */}
    <path d="M108 128V155C108 162 132 162 132 155V128" fill="#fed7aa" stroke="#18181b" strokeWidth="2.5" />
    {/* Head / Cheeks */}
    <path
      d="M85 85C85 55 102 48 120 48C138 48 155 55 155 85C155 115 142 132 120 132C98 132 85 115 85 85Z"
      fill="#ffedd5"
      stroke="#18181b"
      strokeWidth="3"
    />

    {/* Rosy Cheeks */}
    <circle cx="98" cy="96" r="9" fill="#f87171" opacity="0.6" />
    <circle cx="142" cy="96" r="9" fill="#f87171" opacity="0.6" />

    {/* Eyes looking thoughtfully up and to the right */}
    <ellipse cx="106" cy="84" rx="3.5" ry="4" fill="#18181b" />
    <ellipse cx="134" cy="84" rx="3.5" ry="4" fill="#18181b" />
    <circle cx="108" cy="82" r="1.2" fill="#ffffff" />
    <circle cx="136" cy="82" r="1.2" fill="#ffffff" />

    {/* Soft subtle smile & nose */}
    <path d="M120 86V92" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
    <path d="M115 104C118 107 122 107 125 104" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />

    {/* Haircut */}
    <path
      d="M85 75C83 50 100 42 120 42C140 42 157 50 155 75C152 62 142 55 130 55C118 55 100 64 85 75Z"
      fill="#18181b"
    />
    <path d="M152 75C156 95 152 110 148 116" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
    <path d="M88 75C84 95 88 110 92 116" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// Card 1 Character: Thinker with companion
export const Part01Portrait = ({ width = 160, height = 140 }) => (
  <svg width={width} height={height} viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Blue brush shape */}
    <ellipse cx="80" cy="70" rx="55" ry="48" fill="#e0e7ff" />
    <path d="M60 40C85 20 120 30 130 65C140 100 110 125 75 120C40 115 35 60 60 40Z" fill="#3b82f6" opacity="0.85" />
    
    {/* Head */}
    <circle cx="80" cy="75" r="28" fill="#ffedd5" stroke="#18181b" strokeWidth="2.5" />
    <circle cx="68" cy="82" r="6" fill="#f87171" opacity="0.6" />
    <circle cx="92" cy="82" r="6" fill="#f87171" opacity="0.6" />
    <circle cx="74" cy="72" r="2.5" fill="#18181b" />
    <circle cx="86" cy="72" r="2.5" fill="#18181b" />
    <path d="M78 86C80 88 82 88 84 86" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
    
    {/* Dark bob hair */}
    <path d="M54 75C52 50 65 48 80 48C95 48 108 50 106 75C102 60 92 56 80 56C68 56 58 64 54 75Z" fill="#18181b" />
  </svg>
);

// Card 2 Character: Mindful girl portrait
export const Part02Portrait = ({ width = 160, height = 140 }) => (
  <svg width={width} height={height} viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="70" rx="45" fill="#fef3c7" />
    {/* Character with long black hair */}
    <path d="M55 70C55 120 62 130 80 130C98 130 105 120 105 70C105 45 95 35 80 35C65 35 55 45 55 70Z" fill="#18181b" />
    <ellipse cx="80" cy="78" rx="18" ry="20" fill="#ffedd5" stroke="#18181b" strokeWidth="2.5" />
    <circle cx="72" cy="84" r="4.5" fill="#f87171" opacity="0.6" />
    <circle cx="88" cy="84" r="4.5" fill="#f87171" opacity="0.6" />
    <circle cx="75" cy="76" r="2" fill="#18181b" />
    <circle cx="85" cy="76" r="2" fill="#18181b" />
    <path d="M78 88C80 90 82 90 84 88" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Card 3 Character: Creative coder with green accent
export const Part03Portrait = ({ width = 160, height = 140 }) => (
  <svg width={width} height={height} viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="80" cy="70" rx="50" ry="45" fill="#dcfce7" />
    {/* Green shirt / sweater */}
    <path d="M58 115C58 100 70 95 80 95C90 95 102 100 102 115V135H58V115Z" fill="#10b981" stroke="#18181b" strokeWidth="2" />
    {/* Head */}
    <circle cx="80" cy="72" r="22" fill="#ffedd5" stroke="#18181b" strokeWidth="2.5" />
    <circle cx="70" cy="78" r="5" fill="#f87171" opacity="0.6" />
    <circle cx="90" cy="78" r="5" fill="#f87171" opacity="0.6" />
    <circle cx="75" cy="70" r="2.5" fill="#18181b" />
    <circle cx="85" cy="70" r="2.5" fill="#18181b" />
    {/* White / Silver streak hair */}
    <path d="M60 68C58 48 70 45 80 45C90 45 102 48 100 68C95 55 90 52 80 52C70 52 65 58 60 68Z" fill="#e2e8f0" stroke="#18181b" strokeWidth="2" />
  </svg>
);

// Card 4 Character: Ochre textured portrait
export const Part04Portrait = ({ width = 160, height = 140 }) => (
  <svg width={width} height={height} viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ochre textured background */}
    <rect x="25" y="20" width="110" height="100" rx="10" fill="#fef08a" />
    <path d="M40 30L45 110M65 25L70 115M105 25L100 115" stroke="#ca8a04" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 4" />
    {/* Face emerging from bottom */}
    <path d="M55 90C55 65 68 55 80 55C92 55 105 65 105 90C105 125 55 125 55 90Z" fill="#ffedd5" stroke="#18181b" strokeWidth="2.5" />
    <ellipse cx="70" cy="85" rx="3" ry="3.5" fill="#18181b" />
    <ellipse cx="90" cy="85" rx="3" ry="3.5" fill="#18181b" />
    <path d="M78 98C80 100 82 100 84 98" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
    {/* Hair crown */}
    <path d="M52 75C50 50 65 42 80 42C95 42 110 50 108 75Z" fill="#18181b" />
  </svg>
);
