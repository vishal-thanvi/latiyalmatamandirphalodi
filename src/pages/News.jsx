import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Search, Newspaper, X, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/news.json'))
      .then((res) => res.json())
      .then((data) => setNewsList(data))
      .catch((err) => console.error('Error loading news:', err));
  }, []);

  const newsSchema = {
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
        "name": "समाचार एवं घोषणाएं (News)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/news"
      }
    ]
  };

  // Filter based on search query
  const filteredNews = newsList.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="ताजा समाचार एवं घोषणाएं | श्री लटियाल माता मंदिर फलोदी"
        description="श्री लटियाल माता मंदिर न्यास फलोदी से जुड़ी ताजा खबरें, प्रेस विज्ञप्ति, आयोजन घोषणाएं एवं विकास कार्य।"
        canonical="/news"
        schema={newsSchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            ताजा समाचार एवं घोषणाएं
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            श्री लटियाल माता मंदिर न्यास से जुड़े नवीनतम समाचार, निर्णय एवं जनकल्याणकारी कार्यक्रम
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 text-left">
        
        {/* Search Bar */}
        <div className="mb-10 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-maroon-dark/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="समाचार या घोषणा खोजें..."
              aria-label="समाचार या घोषणा खोजें"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gold/30 bg-white focus:outline-none focus:border-saffron font-mukta text-sm shadow-sm"
            />
          </div>
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-mukta text-lg text-maroon-dark/60">कोई समाचार नहीं मिला।</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden border border-gold/15 hover:border-gold/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-48 bg-maroon-dark/5 overflow-hidden">
                    <img src={getAssetUrl(item.image)} alt={item.title} loading="lazy" width="360" height="200" className="w-full h-full object-cover" />
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-saffron font-mukta font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>दिनांक: {item.date}</span>
                    </div>
                    <h2 className="font-tiro text-lg font-bold text-maroon leading-snug">
                      {item.title}
                    </h2>
                    <p className="font-mukta text-xs text-maroon-dark/75 leading-relaxed text-justify">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Footer read button */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedNews(item)}
                    aria-label={`पूरा समाचार पढ़ें: ${item.title}`}
                    className="w-full font-mukta flex items-center justify-center gap-1 py-2 bg-maroon-dark/5 hover:bg-saffron hover:text-white text-maroon font-bold text-xs rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    पूरा समाचार पढ़ें <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. DETAIL NEWS MODAL */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-gold/30 text-left max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Image */}
              <div className="relative h-64 bg-black overflow-hidden shrink-0">
                <img src={getAssetUrl(selectedNews.image)} alt={selectedNews.title} className="w-full h-full object-cover opacity-90" />
                <button
                  onClick={() => setSelectedNews(null)}
                  aria-label="समाचार विवरण बंद करें"
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details content */}
              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-saffron font-mukta">
                  <Calendar className="w-4 h-4" />
                  <span>प्रकाशन तिथि: {selectedNews.date}</span>
                </div>

                <h3 className="font-tiro text-2xl font-bold text-maroon leading-tight">
                  {selectedNews.title}
                </h3>

                <div className="w-16 h-0.5 bg-gold"></div>

                <p className="font-mukta text-sm text-maroon-dark/95 leading-relaxed text-justify whitespace-pre-line">
                  {selectedNews.content}
                </p>
              </div>

              {/* Bottom footer bar */}
              <div className="p-4 border-t border-gold/15 bg-maroon-dark/[0.02] flex justify-between items-center shrink-0">
                <span className="font-tiro text-xs text-saffron italic">॥ श्री लटियाल माता मंदिर न्यास, फलोदी ॥</span>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="font-mukta text-xs font-bold text-maroon hover:text-saffron transition-colors"
                >
                  बंद करें
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default News;
