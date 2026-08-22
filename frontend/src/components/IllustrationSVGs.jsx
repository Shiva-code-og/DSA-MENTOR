// src/components/IllustrationSVGs.jsx
// Premium Editorial Vector Illustrations inspired by modern SaaS & Gamma line-art aesthetics

import React from 'react';

// 1. AI Algorithm & Neural Code Architecture
export const AIAlgorithmNetworkIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Central AI Core */}
    <circle cx="140" cy="100" r="32" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
    <circle cx="140" cy="100" r="22" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="140" y="105" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="800" fontFamily="sans-serif">AI</text>

    {/* Brain convolution arcs */}
    <path d="M125 90C125 84 132 80 140 80C148 80 155 84 155 90" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
    <path d="M128 112C128 116 133 120 140 120C147 120 152 116 152 112" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />

    {/* Left Connection: Code Node */}
    <path d="M108 100H65M65 100L80 65M65 100L80 135" stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 3" />
    <rect x="40" y="80" width="40" height="40" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    <text x="60" y="105" textAnchor="middle" fill="#2563eb" fontSize="14" fontWeight="800">&lt;/&gt;</text>

    {/* Top-Left: User Profile Node */}
    <circle cx="80" cy="65" r="14" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
    <circle cx="80" cy="61" r="5" fill="#3b82f6" />
    <path d="M72 73C72 69 76 68 80 68C84 68 88 69 88 73" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" />

    {/* Bottom-Left: Server Stack */}
    <rect x="62" y="135" width="36" height="24" rx="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
    <line x1="68" y1="143" x2="90" y2="143" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="68" y1="151" x2="84" y2="151" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />

    {/* Right Connection: Tree & Graph Nodes */}
    <path d="M172 100H215M215 100L200 65M215 100L200 135" stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 3" />

    {/* Top-Right: Analytics Chart */}
    <rect x="185" y="45" width="40" height="34" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    <line x1="192" y1="70" x2="192" y2="60" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="198" y1="70" x2="198" y2="52" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="204" y1="70" x2="204" y2="64" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="210" y1="70" x2="210" y2="55" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" />

    {/* Bottom-Right: Code Window */}
    <rect x="185" y="125" width="45" height="32" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    <circle cx="192" cy="132" r="2" fill="#ef4444" />
    <circle cx="198" cy="132" r="2" fill="#f59e0b" />
    <circle cx="204" cy="132" r="2" fill="#10b981" />
    <line x1="192" y1="143" x2="218" y2="143" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="192" y1="149" x2="210" y2="149" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />

    {/* Glowing particles */}
    <circle cx="100" cy="55" r="2.5" fill="#3b82f6" />
    <circle cx="175" cy="45" r="2" fill="#60a5fa" />
    <circle cx="170" cy="165" r="2.5" fill="#2563eb" />
  </svg>
);

// 2. Data Pipeline & Algorithm Funnel
export const DataPipelineFunnelIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Large Funnel */}
    <path d="M100 45H180L155 110V145L125 145V110L100 45Z" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="140" cy="45" rx="40" ry="10" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />

    {/* Input array elements entering top */}
    <rect x="115" y="20" width="16" height="12" rx="2" fill="#3b82f6" />
    <rect x="135" y="15" width="16" height="12" rx="2" fill="#60a5fa" />
    <rect x="153" y="22" width="14" height="12" rx="2" fill="#93c5fd" />

    {/* Circulation loop arrows */}
    <path d="M85 70C75 85 75 105 88 120C92 125 98 128 105 130" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    <path d="M100 135L108 130L102 124" fill="#3b82f6" />

    <path d="M195 70C205 85 205 105 192 120C188 125 182 128 175 130" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    <path d="M180 135L172 130L178 124" fill="#3b82f6" />

    {/* Filtered Sorted Array exiting bottom */}
    <rect x="105" y="158" width="70" height="22" rx="6" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    <rect x="112" y="163" width="14" height="12" rx="2" fill="#2563eb" />
    <rect x="130" y="163" width="14" height="12" rx="2" fill="#3b82f6" />
    <rect x="148" y="163" width="14" height="12" rx="2" fill="#60a5fa" />
    <path d="M140 148V155" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />

    {/* Binary nodes orbit */}
    <circle cx="65" cy="95" r="12" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="65" y="99" textAnchor="middle" fill="#2563eb" fontSize="10" fontWeight="700">O(1)</text>

    <circle cx="215" cy="95" r="12" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="215" y="99" textAnchor="middle" fill="#2563eb" fontSize="10" fontWeight="700">O(N)</text>
  </svg>
);

// 3. Developer Achieving Algorithmic Breakthrough
export const DeveloperBreakthroughIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Desk Surface */}
    <line x1="30" y1="160" x2="250" y2="160" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

    {/* Laptop Device */}
    <rect x="65" y="105" width="60" height="42" rx="4" fill="#f8fafc" stroke="#2563eb" strokeWidth="2" />
    <polygon points="55,148 135,148 130,154 60,154" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
    {/* Code syntax on screen */}
    <line x1="72" y1="115" x2="105" y2="115" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
    <line x1="72" y1="122" x2="118" y2="122" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
    <line x1="78" y1="129" x2="98" y2="129" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
    <line x1="78" y1="136" x2="112" y2="136" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />

    {/* Developer Character */}
    {/* Torso */}
    <path d="M140 160C140 135 155 120 175 120C195 120 210 135 210 160" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
    {/* Head & Hair */}
    <circle cx="175" cy="92" r="16" fill="#ffffff" stroke="#2563eb" strokeWidth="2.2" />
    <path d="M162 88C162 76 172 74 185 76C190 77 192 82 188 88" fill="#2563eb" />
    {/* Face profile looking at laptop */}
    <circle cx="170" cy="92" r="2" fill="#2563eb" />
    <path d="M165 98C168 101 173 101 175 98" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />

    {/* Arm typing on laptop */}
    <path d="M160 135L120 148" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />

    {/* Glowing Lightbulb "Aha!" Moment */}
    <circle cx="175" cy="45" r="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
    <path d="M171 59H179M172 62H178M175 35V38M166 40L168 42M184 40L182 42" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="175" cy="45" r="4" fill="#f59e0b" />

    {/* Floating accepted badge */}
    <g transform="translate(195, 80)">
      <rect width="60" height="24" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="6" fill="#10b981" />
      <path d="M9 12L11 14L15 10" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="24" y="16" fill="#047857" fontSize="10" fontWeight="800">Accepted</text>
    </g>
  </svg>
);

// 4. System Architecture & High-Tech Graph Skyline
export const SystemArchitectureSkylineIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Skyline Background Line Art */}
    <rect x="50" y="80" width="30" height="90" rx="2" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
    <rect x="90" y="55" width="36" height="115" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
    <line x1="108" y1="35" x2="108" y2="55" stroke="#3b82f6" strokeWidth="2" />
    <rect x="135" y="70" width="32" height="100" rx="2" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
    <rect x="175" y="90" width="30" height="80" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.8" />
    <rect x="212" y="110" width="28" height="60" rx="2" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />

    {/* Windows inside main tower */}
    <rect x="98" y="70" width="6" height="6" fill="#2563eb" />
    <rect x="112" y="70" width="6" height="6" fill="#2563eb" />
    <rect x="98" y="85" width="6" height="6" fill="#2563eb" />
    <rect x="112" y="85" width="6" height="6" fill="#2563eb" />
    <rect x="98" y="100" width="6" height="6" fill="#2563eb" />
    <rect x="112" y="100" width="6" height="6" fill="#2563eb" />

    {/* Ground Bridge & Roadway */}
    <path d="M20 170H260" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 170C80 185 200 185 240 170" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />

    {/* Lead Engineer / Architect in Foreground */}
    <circle cx="50" cy="115" r="10" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    {/* Hard Hat */}
    <path d="M40 112C40 105 45 102 50 102C55 102 60 105 60 112H40Z" fill="#2563eb" />
    <path d="M38 112H62" stroke="#2563eb" strokeWidth="2" />
    {/* Body */}
    <path d="M36 170V140C36 130 42 125 50 125C58 125 64 130 64 140V170" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
    {/* Blueprint scroll */}
    <path d="M46 142L58 135" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// 5. Complexity Analytics & Benchmark Metrics
export const ComplexityAnalyticsIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Card Container */}
    <rect x="35" y="30" width="210" height="140" rx="12" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
    <rect x="35" y="30" width="210" height="30" rx="12" fill="#eff6ff" />
    <line x1="35" y1="60" x2="245" y2="60" stroke="#2563eb" strokeWidth="1.5" />

    {/* Header Controls */}
    <circle cx="50" cy="45" r="4" fill="#ef4444" />
    <circle cx="62" cy="45" r="4" fill="#f59e0b" />
    <circle cx="74" cy="45" r="4" fill="#10b981" />
    <text x="140" y="49" textAnchor="middle" fill="#1e40af" fontSize="10.5" fontWeight="800">Big-O Execution Metrics</text>

    {/* Chart Grid Lines */}
    <line x1="55" y1="85" x2="225" y2="85" stroke="#f1f5f9" strokeWidth="1.5" />
    <line x1="55" y1="115" x2="225" y2="115" stroke="#f1f5f9" strokeWidth="1.5" />
    <line x1="55" y1="145" x2="225" y2="145" stroke="#cbd5e1" strokeWidth="2" />

    {/* O(N log N) Curve */}
    <path d="M55 140C85 138 120 125 150 105C180 85 200 70 225 65" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
    {/* O(1) Constant Flat line */}
    <line x1="55" y1="135" x2="225" y2="135" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />

    {/* Plot Points */}
    <circle cx="150" cy="105" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
    <circle cx="225" cy="65" r="5" fill="#2563eb" />

    {/* Time badge */}
    <rect x="160" y="85" width="52" height="20" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
    <text x="186" y="99" textAnchor="middle" fill="#1d4ed8" fontSize="9.5" fontWeight="800">0.42 ms</text>
  </svg>
);

// 6. Deep Thinking & Conceptual Mastery
export const ConceptualMasteryIllustration = ({ width = 280, height = 200 }) => (
  <svg width={width} height={height} viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Relaxed Master Developer in Ergonomic Lounger */}
    {/* Chair */}
    <path d="M70 145C85 145 100 130 115 130C140 130 155 145 180 145H215" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    <path d="M70 145V170M215 145V170" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />

    {/* Person in flow state */}
    <path d="M90 125C100 120 110 115 125 115H150C165 115 175 125 185 140L195 160" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
    <circle cx="85" cy="105" r="13" fill="#ffffff" stroke="#2563eb" strokeWidth="2.2" />
    <path d="M75 102C75 94 82 92 90 94C95 95 98 99 94 105" fill="#2563eb" />

    {/* Floating Data Structures in Thoughts */}
    {/* Tree */}
    <g transform="translate(130, 40)">
      <circle cx="15" cy="5" r="4" fill="#3b82f6" />
      <circle cx="5" cy="20" r="3.5" fill="#60a5fa" />
      <circle cx="25" cy="20" r="3.5" fill="#60a5fa" />
      <line x1="12" y1="8" x2="7" y2="17" stroke="#3b82f6" strokeWidth="1.5" />
      <line x1="18" y1="8" x2="23" y2="17" stroke="#3b82f6" strokeWidth="1.5" />
    </g>

    {/* Linked Node */}
    <g transform="translate(180, 50)">
      <rect width="20" height="14" rx="3" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
      <path d="M20 7H28M28 7L25 4M28 7L25 10" stroke="#2563eb" strokeWidth="1.5" />
      <rect x="28" y="0" width="20" height="14" rx="3" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
    </g>

    {/* Sparkles */}
    <circle cx="115" cy="65" r="2" fill="#3b82f6" />
    <circle cx="215" cy="35" r="2.5" fill="#60a5fa" />
    <path d="M125 30L128 36L134 39L128 42L125 48L122 42L116 39L122 36Z" fill="#93c5fd" />
  </svg>
);
