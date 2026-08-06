import React from 'react';

const TempleBell = ({ className = 'w-16 h-16' }) => {
  return (
    <div
      className={`select-none relative flex flex-col items-center justify-center ${className}`}
      title="श्री लटियाल माता दिव्य घंटी"
    >
      <div
        className="animate-bell-swing origin-top"
        style={{ transformOrigin: '50% 5%' }}
      >
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full filter drop-shadow-[0_4px_6px_rgba(114,86,195,0.2)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="15" r="10" fill="none" stroke="url(#goldGradient)" strokeWidth="4" />
          <rect x="47" y="20" width="6" height="15" fill="url(#goldGradient)" />

          <path
            d="M25 60 C25 35, 75 35, 75 60 L78 85 C78 90, 82 92, 85 95 C82 95, 18 95, 15 95 C18 92, 22 90, 22 85 Z"
            fill="url(#goldGradient)"
            stroke="#AA7C11"
            strokeWidth="1.5"
          />

          <line x1="23" y1="55" x2="77" y2="55" stroke="#AA7C11" strokeWidth="2" />
          <line x1="20" y1="75" x2="80" y2="75" stroke="#AA7C11" strokeWidth="2" />

          <text
            x="50"
            y="70"
            fontFamily="'Tiro Devanagari Hindi', 'serif'"
            fontSize="12"
            fill="#7256c3"
            fontWeight="bold"
            textAnchor="middle"
            opacity="0.8"
          >
            ॐ
          </text>

          <path
            d="M12 95 C12 92, 88 92, 88 95 C88 102, 12 102, 12 95 Z"
            fill="url(#goldGradientDark)"
            stroke="#AA7C11"
            strokeWidth="1"
          />

          <circle
            cx="50"
            cy="106"
            r="7"
            fill="#7256c3"
            stroke="url(#goldGradient)"
            strokeWidth="2"
          />
          <line
            x1="50"
            y1="95"
            x2="50"
            y2="100"
            stroke="#7256c3"
            strokeWidth="3"
          />

          <defs>
            <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#AA7C11" />
              <stop offset="30%" stopColor="#F3E5AB" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#AA7C11" />
            </linearGradient>
            <linearGradient id="goldGradientDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#805B00" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default TempleBell;