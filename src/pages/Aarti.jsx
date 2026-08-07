import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Copy, Check, Printer, FileText } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const Aarti = () => {
  const [aartiData, setAartiData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/aarti.json'))
      .then((res) => res.json())
      .then((data) => setAartiData(data))
      .catch((err) => console.error('Error loading aarti details:', err));
  }, []);

  const handleCopy = () => {
    if (!aartiData) return;
    navigator.clipboard.writeText(aartiData.lyrics[0].text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!aartiData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16 animate-pulse" />
      </div>
    );
  }

  const aartiSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "मुख्य पृष्ठ (Home)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "आरती समय व स्तुति (Aarti)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/aarti"
      }
    ]
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="नित्य आरती समय एवं स्तुति | श्री लटियाल माता मंदिर फलोदी (मंगला, राजभोग, संध्या)"
        description="श्री लटियाल माता मंदिर फलोदी की दैनिक आरती का समय (मंगला प्रातः 06:00, राजभोग 12:15, संध्या 07:15) एवं श्री लटियाल माता जी की सम्पूर्ण आरती व स्तुति।"
        canonical="/aarti"
        schema={aartiSchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            नित्य आरती एवं प्रार्थना दर्शन
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            श्री लटियाल माता मंदिर में होने वाली दैनिक आरती एवं स्तुति
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-16 text-left">
        
        {/* Timings Grid */}
        <div className="space-y-6 mb-16">
          <h2 className="font-tiro text-2xl font-bold text-maroon border-l-4 border-gold pl-3">
            दैनिक आरती सारिणी (Aarti Timings)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aartiData.timings.map((aarti) => (
              <div
                key={aarti.id}
                className="bg-white p-6 rounded-xl border border-gold/15 shadow-sm hover:border-gold/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center border border-saffron/20 mb-4 text-saffron">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-tiro text-lg font-bold text-maroon mb-2">{aarti.name}</h3>
                  <span className="font-mukta inline-block bg-saffron/10 text-saffron-dark font-bold text-base px-3.5 py-0.5 rounded-full mb-3 border border-saffron/20">
                    {aarti.time}
                  </span>
                  <p className="font-mukta text-xs text-maroon-dark/80 leading-relaxed">{aarti.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lyrics Panel */}
        <div className="bg-white rounded-2xl border border-gold/15 shadow-md overflow-hidden printable-area">
          <div className="bg-maroon-dark/5 p-4 border-b border-gold/10 flex flex-wrap justify-between items-center gap-4">
            <h2 className="font-tiro text-xl font-bold text-maroon flex items-center gap-2">
              <FileText className="w-5 h-5 text-saffron" />
              {aartiData.lyrics[0].title}
            </h2>
            
            {/* Copy & Print buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                aria-label="आरती टेक्स्ट कॉपी करें"
                className="font-mukta inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gold/20 hover:border-gold text-maroon text-xs font-bold rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-gold"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" /> कॉपी हो गया
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> कॉपी करें
                  </>
                )}
              </button>
              <button
                onClick={handlePrint}
                aria-label="आरती प्रिंट करें"
                className="font-mukta inline-flex items-center gap-1.5 px-3 py-1.5 bg-saffron text-white hover:bg-saffron-dark text-xs font-bold rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <Printer className="w-3.5 h-3.5" /> प्रिंट करें (Print)
              </button>
            </div>
          </div>

          {/* Aarti Lyrics Content */}
          <div className="p-8 sm:p-12 text-center max-w-2xl mx-auto whitespace-pre-line font-tiro text-lg sm:text-xl text-maroon-dark leading-loose tracking-wide">
            {aartiData.lyrics[0].text}
          </div>
          
          <div className="bg-maroon-dark/5 py-4 border-t border-gold/10 text-center font-tiro text-xs text-saffron">
            ॥ इति श्री लटियाल माता जी की आरती संपूर्ण ॥
          </div>
        </div>

      </div>

    </div>
  );
};

export default Aarti;
