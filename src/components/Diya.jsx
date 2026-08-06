import React from 'react';

const Diya = ({ className = 'w-12 h-12' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full filter drop-shadow-[0_2px_8px_rgba(114,86,195,0.3)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Diya Plate/Base */}
        <ellipse cx="50" cy="75" rx="35" ry="12" fill="#C8A27B" stroke="#AA7C11" strokeWidth="2" />
        <ellipse cx="50" cy="72" rx="30" ry="9" fill="#FAFAF6" opacity="0.3" />

        {/* Main Clay Bowl */}
        <path
          d="M15 65 C15 85, 85 85, 85 65 C85 55, 75 50, 50 50 C25 50, 15 55, 15 65 Z"
          fill="url(#clayGradient)"
          stroke="#24184e"
          strokeWidth="1.5"
        />

        {/* Bowl Rim & Inner oil */}
        <path
          d="M20 62 C20 76, 80 76, 80 62 C80 58, 70 56, 50 56 C30 56, 20 58, 20 62 Z"
          fill="#AA7C11"
        />
        <path
          d="M25 62 C25 72, 75 72, 75 62 C75 60, 65 59, 50 59 C35 59, 25 60, 25 62 Z"
          fill="#FFDF73"
          opacity="0.9"
        />

        {/* Flame Wick holder */}
        <path d="M50 58 L50 48" stroke="#24184e" strokeWidth="3" strokeLinecap="round" />

        {/* Glowing Flame (Animated via tailwind's animate-diya-glow) */}
        <g className="animate-diya-glow origin-bottom" style={{ transformOrigin: '50px 48px' }}>
          {/* Outer Glow */}
          <path
            d="M50 15 C42 30, 42 48, 50 48 C58 48, 58 30, 50 15 Z"
            fill="#FF9933"
            opacity="0.8"
            filter="drop-shadow(0 0 8px #FF9933)"
          />
          {/* Inner Core Flame */}
          <path
            d="M50 23 C45 32, 45 48, 50 48 C55 48, 55 32, 50 23 Z"
            fill="#F3E5AB"
          />
          {/* Center Brightest Core */}
          <path
            d="M50 32 C48 38, 48 48, 50 48 C52 48, 52 38, 50 32 Z"
            fill="#FFFFFF"
          />
        </g>

        {/* Gradients Definitions */}
        <defs>
          <linearGradient id="clayGradient" x1="50" y1="50" x2="50" y2="85" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7256c3" />
            <stop offset="0.5" stopColor="#4a3594" />
            <stop offset="1" stopColor="#24184e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default Diya;
