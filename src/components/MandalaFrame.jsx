import React from 'react';
import { getAssetUrl } from '../utils/assetPath';

const MandalaFrame = ({ imageSrc, imageAlt = "श्री लटियाल माता", className = "w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px]" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      
      {/* Background Soft Golden Radiance */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/25 via-saffron/10 to-transparent rounded-full blur-2xl animate-pulse"></div>

      {/* 1. FIRST OUTER GOLDEN RING (ROTATES LEFT / COUNTER-CLOCKWISE) */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 w-full h-full animate-spin text-gold drop-shadow-[0_0_15px_rgba(223,171,38,0.5)]"
        style={{ animationDuration: '32s', animationDirection: 'reverse' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldRingGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8E08C" />
            <stop offset="40%" stopColor="#DFAB26" />
            <stop offset="70%" stopColor="#F5C538" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>

        <g transform="translate(250, 250)">
          {/* 24 Sleek Outer Filigree Petal Points */}
          {[...Array(24)].map((_, i) => {
            const angle = (i * 360) / 24;
            return (
              <g key={i} transform={`rotate(${angle})`}>
                {/* Sleek Outer Petal */}
                <path
                  d="M 0,-244 C 12,-230 18,-218 0,-206 C -18,-218 -12,-230 0,-244 Z"
                  fill="url(#goldRingGrad1)"
                  stroke="#7A5600"
                  strokeWidth="1"
                />
                {/* Pearl dot on outer point */}
                <circle cx="0" cy="-242" r="2" fill="#FFF" />
              </g>
            );
          })}

          {/* Outer Border Ring Lines */}
          <circle cx="0" cy="0" r="212" fill="none" stroke="url(#goldRingGrad1)" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="206" fill="none" stroke="#7A5600" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      </svg>

      {/* 2. SECOND INNER GOLDEN RING (ROTATES RIGHT / CLOCKWISE) */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 w-full h-full animate-spin text-gold drop-shadow-[0_0_10px_rgba(245,197,56,0.6)]"
        style={{ animationDuration: '24s', animationDirection: 'normal' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldRingGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5C538" />
            <stop offset="50%" stopColor="#DFAB26" />
            <stop offset="100%" stopColor="#F8E08C" />
          </linearGradient>
        </defs>

        <g transform="translate(250, 250)">
          {/* 16 Inner Ornate Lotus Arcs */}
          {[...Array(16)].map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <g key={i} transform={`rotate(${angle})`}>
                <path
                  d="M 0,-202 C 15,-190 20,-178 0,-168 C -20,-178 -15,-190 0,-202 Z"
                  fill="url(#goldRingGrad2)"
                  stroke="#7A5600"
                  strokeWidth="1"
                />
                <circle cx="0" cy="-196" r="2" fill="#FFF" />
              </g>
            );
          })}

          {/* Inner Ring Boundary Lines */}
          <circle cx="0" cy="0" r="172" fill="none" stroke="url(#goldRingGrad2)" strokeWidth="2" />
        </g>
      </svg>

      {/* 3. LARGER CENTRAL MATA PHOTO CIRCLE CUTOUT (Enlarged Photo Size) */}
      <div className="relative z-10 w-[78%] h-[78%] rounded-full p-1.5 bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-2xl border-2 border-gold-bright flex items-center justify-center overflow-hidden">
        <img
          src={getAssetUrl(imageSrc)}
          alt={imageAlt}
          className="w-full h-full object-cover rounded-full shadow-inner transform hover:scale-105 transition-transform duration-700"
        />
      </div>

    </div>
  );
};

export default MandalaFrame;
