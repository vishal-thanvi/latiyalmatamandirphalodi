import React, { useState } from 'react';
import { Sparkles, Quote, RefreshCw } from 'lucide-react';
import Diya from './Diya';

const DailyQuote = () => {
  const quotes = [
    {
      text: "सच्चे मन से कुलदेवी माँ लटियाल भवानी का स्मरण करने वाले भक्त पर सदैव उनकी कृपा दृष्टि बनी रहती है।",
      author: "— श्री लटियाल माता महिमा"
    },
    {
      text: "धर्म, गौ-सेवा एवं सत्य के मार्ग पर चलना ही माँ लटियाल भवानी की सबसे बड़ी पूजा और आराधना है।",
      author: "— अमर वाणी सन्देश"
    },
    {
      text: "खेजड़लेरी राय भवानी का पावन दरबार हर दुःख और संताप को हरने वाला दिव्य आशियाना है।",
      author: "— सिद्ध पीठ लटियाल धाम"
    }
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <div className="bg-gradient-to-r from-navy-header via-navy to-navy-header text-ivory py-6 px-4 border-y-2 border-gold relative shadow-lg overflow-hidden">
      {/* Background Subtle Sparkle Accent */}
      <div className="absolute inset-0 bg-temple-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Diya Badge */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="w-14 h-14 bg-navy-card rounded-full border-2 border-gold/60 flex items-center justify-center p-1 shadow-md">
            <Diya className="w-10 h-10" />
          </div>
          <div>
            <span className="bg-gold/20 text-gold-bright text-xs font-bold px-2.5 py-0.5 rounded border border-gold/40 font-tiro uppercase tracking-wider">
              आज का सुविचार
            </span>
            <h3 className="font-tiro text-lg font-bold text-gold-light mt-0.5">
              दैनिक दिव्य सन्देश
            </h3>
          </div>
        </div>

        {/* Center Quote Display */}
        <div className="flex-1 text-center md:text-left px-4">
          <div className="flex items-start gap-2 justify-center md:justify-start">
            <Quote className="w-5 h-5 text-saffron shrink-0 rotate-180 opacity-75 mt-1" />
            <div>
              <p className="font-tiro text-lg md:text-xl text-gold-light leading-relaxed font-semibold">
                "{quotes[quoteIndex].text}"
              </p>
              <span className="font-mukta text-xs text-saffron font-bold block mt-1">
                {quotes[quoteIndex].author}
              </span>
            </div>
          </div>
        </div>

        {/* Right Change Button */}
        <button
          onClick={nextQuote}
          aria-label="अगला दिव्य सन्देश देखें"
          className="shrink-0 flex items-center gap-2 bg-gold/10 hover:bg-gold/20 text-gold border border-gold/40 px-4 py-2 rounded-full text-xs font-mukta font-bold transition-all hover:scale-105 active:scale-95 shadow-sm focus:outline-none focus:ring-2 focus:ring-gold"
          title="अगला सन्देश देखें"
        >
          <RefreshCw className="w-3.5 h-3.5 text-saffron animate-spin-slow" />
          <span>अन्य सन्देश</span>
        </button>

      </div>
    </div>
  );
};

export default DailyQuote;
