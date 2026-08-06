import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, Share2, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopBar = () => {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const newsItems = [
    "श्री लटियाal माता मंदिर फलोदी में नित्य मंगला आरती प्रातः 05:30 बजे प्रारंभ होती है।",
    "भाद्रपद शुक्ला नवमी पर सिद्ध पीठ लटियाल मंदिर में वार्षिक पाटोत्सव एवं भव्य श्रृंगार।",
    "मंदिर न्यास द्वारा संचालित निःशुल्क अन्नपूर्णा भोजनशाला एवं गौ-सेवा में दान हेतु संपर्क करें।"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [newsItems.length]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect to gallery or search target
      navigate('/gallery/photos');
    }
  };

  // Format today's date in Hindi
  const todayDateStr = new Date().toLocaleDateString('hi-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-[#f0ece1] text-navy-dark text-xs border-b border-gold/40 py-1.5 px-4 hidden sm:block relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Live Date & News Ticker */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <div className="flex items-center gap-1.5 text-navy-dark/70 font-semibold shrink-0 font-mukta border-r border-gold/30 pr-3">
            <Calendar className="w-3.5 h-3.5 text-saffron" />
            <span>{todayDateStr}</span>
          </div>

          <div className="flex items-center gap-2 overflow-hidden flex-1">
            <span className="bg-navy text-gold text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 font-tiro shadow-sm">
              ताज़ा समाचार
            </span>

            <div className="flex items-center gap-1 shrink-0 text-navy/60">
              <button
                onClick={() => setCurrentNewsIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length)}
                className="hover:text-navy transition-colors p-0.5"
                title="पिछला समाचार"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length)}
                className="hover:text-navy transition-colors p-0.5"
                title="अगला समाचार"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="font-mukta text-navy-dark/90 truncate font-medium animate-fadeIn">
              {newsItems[currentNewsIndex]}
            </p>
          </div>
        </div>

        {/* Right: Search Bar & Social Icons */}
        <div className="flex items-center gap-4 shrink-0">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              placeholder="सर्च करें..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-36 md:w-48 bg-white border border-gold/40 rounded-l-md px-2.5 py-1 text-xs text-navy focus:outline-none focus:border-navy"
            />
            <button
              type="submit"
              className="bg-navy hover:bg-navy-card text-gold p-1.5 rounded-r-md border border-l-0 border-gold/40 transition-colors"
              title="सर्च करें"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Social Links */}
          <div className="flex items-center gap-2 border-l border-gold/30 pl-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-85 transition-opacity"
              title="Facebook"
            >
              <span className="font-bold text-[10px]">f</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-6 h-6 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:opacity-85 transition-opacity"
              title="YouTube"
            >
              <span className="font-bold text-[10px]">▶</span>
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-85 transition-opacity"
              title="WhatsApp"
            >
              <span className="font-bold text-[10px]">WA</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
