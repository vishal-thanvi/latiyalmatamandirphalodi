import React, { useState, useEffect, useRef } from 'react';
import Diya from './Diya';
import { getAssetUrl } from '../utils/assetPath';

const DeityPhotoFrame = ({
  imageSrc = "/assets/gallery/images/deity.jpg",
  imageAlt = "श्री लटियाल माता",
  className = "w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5]"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const frameRef = useRef(null);

  // Trigger inward 3D Gate opening on scroll into view (opens inwards & disappears completely)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsOpen(true);
          }, 300);
          observer.disconnect(); // Never close after opening
        }
      },
      { threshold: 0.35 }
    );

    if (frameRef.current) {
      observer.observe(frameRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={`relative flex items-center justify-center ${className}`}>
      
      {/* Background Divine Golden Aura Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/35 via-saffron/10 to-transparent rounded-2xl blur-2xl animate-pulse"></div>

      {/* SLEEK CARVED GOLDEN FLORAL SCROLL PICTURE FRAME */}
      <div className="relative z-10 w-full h-full p-4 sm:p-5 bg-gradient-to-b from-[#F8E08C] via-[#DFAB26] to-[#B8860B] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.85)] border-2 border-[#F5C538] flex items-center justify-center">
        
        {/* SVG CARVED GOLDEN LEAF/FLORAL SCROLL PATTERN BORDER */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="scrollGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2A1" />
              <stop offset="40%" stopColor="#DFAB26" />
              <stop offset="70%" stopColor="#F5C538" />
              <stop offset="100%" stopColor="#7A5600" />
            </linearGradient>

            <pattern id="floralScrollPattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0,10 C 5,0 15,20 20,10 C 15,0 5,20 0,10 Z" fill="none" stroke="#7A5600" strokeWidth="1.5" opacity="0.6" />
              <circle cx="10" cy="10" r="2" fill="#F8E08C" />
            </pattern>
          </defs>

          {/* Outer Polished Gold Bevel Line */}
          <rect x="2" y="2" width="calc(100% - 4px)" height="calc(100% - 4px)" rx="6" fill="none" stroke="#F5C538" strokeWidth="2" />
          
          {/* Repeated Carved Floral Scroll Pattern Band */}
          <rect x="4" y="4" width="calc(100% - 8px)" height="calc(100% - 8px)" rx="4" fill="url(#floralScrollPattern)" opacity="0.4" />
          
          {/* Inner Polished Gold Lip */}
          <rect x="18" y="18" width="calc(100% - 36px)" height="calc(100% - 36px)" rx="2" fill="none" stroke="#FFF2A1" strokeWidth="2" />
        </svg>

        {/* Inner Dark Teakwood Recess */}
        <div className="w-full h-full bg-[#180C05] rounded p-1.5 relative flex items-center justify-center border border-[#DFAB26]/80 overflow-hidden">
          
          {/* Sleek Inner Golden Hairline */}
          <div className="absolute inset-1 border border-[#F8E08C]/60 rounded pointer-events-none z-20"></div>

          {/* 4 FRAME CORNER SWASTIKS (卐) */}
          <div className="absolute top-1 left-1.5 z-20 font-tiro text-xs text-gold-bright font-bold pointer-events-none drop-shadow">卐</div>
          <div className="absolute top-1 right-1.5 z-20 font-tiro text-xs text-gold-bright font-bold pointer-events-none drop-shadow">卐</div>
          <div className="absolute bottom-1 left-1.5 z-20 font-tiro text-xs text-gold-bright font-bold pointer-events-none drop-shadow">卐</div>
          <div className="absolute bottom-1 right-1.5 z-20 font-tiro text-xs text-gold-bright font-bold pointer-events-none drop-shadow">卐</div>

          {/* ANCIENT TEMPLE ARCH (MEHRAB) TOP ACCENT */}
          <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-1 bg-[#2B170B] px-3 py-0.5 rounded-full border border-[#D4AF37]/80 shadow-md">
            <span className="font-tiro text-[11px] text-[#F8E08C] font-bold tracking-wider">॥ 卐 शुभ-लाभ कपाट 卐 ॥</span>
          </div>

          {/* 3D PERSPECTIVE ANCIENT RAMAYAN / MAHARAJA GATE CONTAINER */}
          <div className="relative w-full h-full rounded overflow-hidden [perspective:1200px]">
            
            {/* CENTRAL DEITY PHOTO (REVEALED BEHIND GATES) */}
            <div className="w-full h-full relative z-10 rounded overflow-hidden shadow-inner">
              <img
                src={getAssetUrl(imageSrc)}
                alt={imageAlt}
                className="w-full h-full object-cover rounded transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 opacity-40"></div>
            </div>

            {/* --- LEFT GATE PANEL (OPENS INWARDS & DISAPPEARS / GAYAB HO JAYE) --- */}
            <div
              className="absolute top-0 left-0 w-1/2 h-full z-30 transition-all duration-[1600ms] cubic-bezier(0.16,1,0.3,1) bg-gradient-to-r from-[#2B170B] via-[#422512] to-[#1F1007] border-r-2 border-[#D4AF37] shadow-2xl flex flex-col justify-between p-3 rounded-l"
              style={{
                transformOrigin: 'left center',
                transform: isOpen ? 'perspective(1200px) rotateY(90deg)' : 'perspective(1200px) rotateY(0deg)',
                opacity: isOpen ? 0 : 1,
                visibility: isOpen ? 'hidden' : 'visible',
                pointerEvents: isOpen ? 'none' : 'auto'
              }}
            >
              {/* Wood Grain Latticework Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1.5px)] [background-size:16px_16px] opacity-25"></div>
              
              <div className="w-full h-2.5 border-y border-[#D4AF37]/80 bg-[#140A04] relative my-2 z-10 flex justify-around items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
              </div>

              {/* CENTER PROMINENT GOLDEN SWASTIK (卐) EMBLEM ON LEFT DOOR */}
              <div className="relative z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#F5C538] bg-gradient-to-br from-[#3A1F0D] via-[#1A0D05] to-[#2B170B] flex items-center justify-center shadow-2xl my-auto mx-auto border-double">
                <span className="font-tiro text-xl sm:text-2xl text-gold-bright font-bold">卐</span>
              </div>

              <div className="w-full h-2.5 border-y border-[#D4AF37]/80 bg-[#140A04] relative my-2 z-10 flex justify-around items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
              </div>

              {/* ANCIENT BRASS STUDDED STUDS GRID */}
              <div className="absolute inset-x-2 inset-y-6 grid grid-cols-2 grid-rows-6 gap-2 pointer-events-none opacity-80">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gradient-to-br from-[#F8E08C] via-[#D4AF37] to-[#5C4000] border border-[#3A1F0D] shadow-md justify-self-center align-self-center"></div>
                ))}
              </div>

              {/* TRADITIONAL BRASS RING HANDLE */}
              <div className="absolute right-1 top-1/2 transform -translate-y-1/2 z-20 w-7 h-7 rounded-full border-2 border-[#D4AF37] bg-[#1A0D05] flex items-center justify-center shadow-lg">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#F8E08C]"></div>
              </div>
            </div>

            {/* --- RIGHT GATE PANEL (OPENS INWARDS & DISAPPEARS / GAYAB HO JAYE) --- */}
            <div
              className="absolute top-0 right-0 w-1/2 h-full z-30 transition-all duration-[1600ms] cubic-bezier(0.16,1,0.3,1) bg-gradient-to-l from-[#2B170B] via-[#422512] to-[#1F1007] border-l-2 border-[#D4AF37] shadow-2xl flex flex-col justify-between p-3 rounded-r"
              style={{
                transformOrigin: 'right center',
                transform: isOpen ? 'perspective(1200px) rotateY(-90deg)' : 'perspective(1200px) rotateY(0deg)',
                opacity: isOpen ? 0 : 1,
                visibility: isOpen ? 'hidden' : 'visible',
                pointerEvents: isOpen ? 'none' : 'auto'
              }}
            >
              {/* Wood Grain Latticework Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1.5px)] [background-size:16px_16px] opacity-25"></div>

              <div className="w-full h-2.5 border-y border-[#D4AF37]/80 bg-[#140A04] relative my-2 z-10 flex justify-around items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
              </div>

              {/* CENTER PROMINENT GOLDEN SWASTIK (卐) EMBLEM ON RIGHT DOOR */}
              <div className="relative z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#F5C538] bg-gradient-to-br from-[#3A1F0D] via-[#1A0D05] to-[#2B170B] flex items-center justify-center shadow-2xl my-auto mx-auto border-double">
                <span className="font-tiro text-xl sm:text-2xl text-gold-bright font-bold">卐</span>
              </div>

              <div className="w-full h-2.5 border-y border-[#D4AF37]/80 bg-[#140A04] relative my-2 z-10 flex justify-around items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#F5C538] shadow-sm"></div>
              </div>

              {/* ANCIENT BRASS STUDDED STUDS GRID */}
              <div className="absolute inset-x-2 inset-y-6 grid grid-cols-2 grid-rows-6 gap-2 pointer-events-none opacity-80">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gradient-to-br from-[#F8E08C] via-[#D4AF37] to-[#5C4000] border border-[#3A1F0D] shadow-md justify-self-center align-self-center"></div>
                ))}
              </div>

              {/* TRADITIONAL BRASS RING HANDLE */}
              <div className="absolute left-1 top-1/2 transform -translate-y-1/2 z-20 w-7 h-7 rounded-full border-2 border-[#D4AF37] bg-[#1A0D05] flex items-center justify-center shadow-lg">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#F8E08C]"></div>
              </div>
            </div>

          </div>

          {/* FLOATING DECORATIVE DIYA AT BOTTOM */}
          <div className="absolute bottom-1.5 right-1.5 z-40 drop-shadow-lg">
            <Diya className="w-6 h-6" />
          </div>

        </div>
      </div>

    </div>
  );
};

export default DeityPhotoFrame;
