import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, Play, FileText, Image as ImageIcon, Video, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const Gallery = () => {
  const location = useLocation();
  const [galleryItems, setGalleryItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Modals state
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);

  // Determine active tab from URL path
  let activeTab = 'photos';
  if (location.pathname.includes('/videos')) activeTab = 'videos';
  else if (location.pathname.includes('/documents')) activeTab = 'documents';

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/gallery.json'))
      .then((res) => res.json())
      .then((data) => setGalleryItems(data))
      .catch((err) => console.error('Error loading gallery items:', err));
  }, []);

  const gallerySchema = {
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
        "name": "दिव्य गैलरी (Gallery)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/gallery/photos"
      }
    ]
  };

  // Filter items based on active tab and category
  const filteredItems = galleryItems.filter((item) => {
    if (activeTab === 'photos' && item.type === 'image') {
      return activeCategory === 'All' ? true : item.category === activeCategory;
    }
    if (activeTab === 'videos' && item.type === 'video') {
      return true;
    }
    if (activeTab === 'documents' && item.type === 'document') {
      return true;
    }
    return false;
  });

  // Get unique image categories for filters
  const imageCategories = ['All', ...new Set(
    galleryItems.filter(item => item.type === 'image').map(item => item.category)
  )];

  // Lightbox handlers
  const openLightbox = (url) => {
    const idx = filteredItems.findIndex((item) => item.url === url);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    } else {
      setLightboxIndex(filteredItems.length - 1);
    }
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex < filteredItems.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    } else {
      setLightboxIndex(0);
    }
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="दिव्य दर्शन फोटो एवं वीडियो गैलरी | श्री लटियाल माता मंदिर फलोदी"
        description="श्री लटियाल माता मंदिर फलोदी के दिव्य श्रृंगार दर्शन फोटो, आरती भजन वीडियो एवं धार्मिक पीडीएफ दस्तावेज़ संग्रह।"
        canonical={`/gallery/${activeTab}`}
        schema={gallerySchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            दिव्य दर्शन एवं मीडिया गैलरी
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            मां लटियाल भवानी के फोटो, वीडियो एवं मंदिर के आवश्यक दस्तावेज़
          </p>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex justify-center border-b-2 border-gold/30 mb-8">
          <div className="flex space-x-2 md:space-x-8 font-mukta font-bold text-base">
            <Link
              to="/gallery/photos"
              onClick={() => setActiveCategory('All')}
              className={`py-3 px-4 border-b-4 transition-all flex items-center gap-2 ${
                activeTab === 'photos'
                  ? 'border-gold text-maroon font-bold'
                  : 'border-transparent text-maroon-dark/60 hover:text-maroon'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-saffron" />
              फोटो गैलरी (Photos)
            </Link>
            <Link
              to="/gallery/videos"
              className={`py-3 px-4 border-b-4 transition-all flex items-center gap-2 ${
                activeTab === 'videos'
                  ? 'border-gold text-maroon font-bold'
                  : 'border-transparent text-maroon-dark/60 hover:text-maroon'
              }`}
            >
              <Video className="w-4 h-4 text-saffron" />
              वीडियो गैलरी (Videos)
            </Link>
            <Link
              to="/gallery/documents"
              className={`py-3 px-4 border-b-4 transition-all flex items-center gap-2 ${
                activeTab === 'documents'
                  ? 'border-gold text-maroon font-bold'
                  : 'border-transparent text-maroon-dark/60 hover:text-maroon'
              }`}
            >
              <FileText className="w-4 h-4 text-saffron" />
              आरती एवं शक्ति भक्ति पाठ एवं अन्य पीडीएफ
            </Link>
          </div>
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'photos' && (
            <motion.div
              key="photos-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Category Filter Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 bg-maroon-dark/5 p-3 rounded-lg border border-gold/15 max-w-fit mx-auto">
                <span className="font-mukta text-xs text-maroon-dark/70 font-semibold px-2 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> फ़िल्टर:
                </span>
                {imageCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-label={`फ़िल्टर श्रेणी: ${cat}`}
                    className={`font-mukta text-sm px-3.5 py-1 rounded-full border transition-all focus:outline-none focus:ring-2 focus:ring-gold ${
                      activeCategory === cat
                        ? 'bg-saffron border-saffron text-white shadow-sm font-semibold'
                        : 'bg-white border-gold/20 text-maroon hover:border-gold/50'
                    }`}
                  >
                    {cat === 'All' ? 'सभी तस्वीरें' : cat}
                  </button>
                ))}
              </div>

              {/* Photos Masonry / Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gold/15 hover:border-gold/40 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => openLightbox(item.url)}
                  >
                    <div className="relative overflow-hidden aspect-[4/3] bg-maroon-dark/5">
                      <img
                        src={getAssetUrl(item.thumbnail)}
                        alt={item.title}
                        loading="lazy"
                        width="360"
                        height="270"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Zoom icon overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gold/90 text-maroon-dark flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                          <Eye className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 text-left">
                      <span className="font-mukta text-xs text-saffron font-bold">{item.category}</span>
                      <h2 className="font-tiro text-base font-bold text-maroon mt-1 leading-snug">{item.title}</h2>
                      <p className="font-mukta text-xs text-maroon-dark/65 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'videos' && (
            <motion.div
              key="videos-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gold/15 hover:border-gold/40 transition-all flex flex-col justify-between"
                >
                  <div
                    className="relative overflow-hidden aspect-video bg-black cursor-pointer group"
                    onClick={() => setActiveVideoUrl(item.url)}
                  >
                    <img
                      src={getAssetUrl(item.thumbnail)}
                      alt={item.title}
                      loading="lazy"
                      width="480"
                      height="270"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/55 transition-colors">
                      <div className="w-14 h-14 bg-saffron text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-gold group-hover:scale-115 transition-transform duration-300">
                        <Play className="w-6 h-6 fill-white ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5 text-left flex-grow">
                    <h2 className="font-tiro text-lg font-bold text-maroon leading-snug">{item.title}</h2>
                    <p className="font-mukta text-sm text-maroon-dark/75 mt-2 leading-relaxed">{item.description}</p>
                    <span className="inline-block mt-3 text-xs font-mukta font-medium text-maroon-dark/50">प्रकाशन तिथि: {item.date}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'documents' && (
            <motion.div
              key="documents-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-xl border border-gold/15 hover:border-gold/40 shadow-sm flex flex-col sm:flex-row gap-5 items-start text-left hover:shadow-md transition-all"
                >
                  <div className="w-14 h-14 bg-maroon-dark/5 rounded-xl border border-gold/20 flex items-center justify-center text-maroon shrink-0">
                    <FileText className="w-8 h-8 text-saffron" />
                  </div>
                  <div className="flex-grow space-y-2">
                    <h2 className="font-tiro text-lg font-bold text-maroon leading-snug">{item.title}</h2>
                    <p className="font-mukta text-xs text-maroon-dark/75">{item.description}</p>
                    
                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={getAssetUrl(item.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mukta inline-flex items-center gap-1.5 px-4 py-1.5 bg-gold/15 hover:bg-gold/30 text-maroon-dark font-bold text-xs rounded-full transition-colors border border-gold/30 focus:outline-none focus:ring-2 focus:ring-gold"
                      >
                        <Eye className="w-3.5 h-3.5" /> दस्तावेज़ देखें
                      </a>
                      <a
                        href={getAssetUrl(item.url)}
                        download
                        className="font-mukta inline-flex items-center gap-1.5 px-4 py-1.5 bg-saffron text-white hover:bg-saffron-dark font-bold text-xs rounded-full transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-gold"
                      >
                        <Download className="w-3.5 h-3.5" /> डाउनलोड करें
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. LIGHTBOX MODAL FOR PHOTOS */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              aria-label="लाइटबॉक्स बंद करें"
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Nav */}
            <button
              onClick={prevImage}
              aria-label="पिछली तस्वीर देखें"
              className="absolute left-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-gold transition-all"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={getAssetUrl(filteredItems[lightboxIndex]?.url)}
                alt={filteredItems[lightboxIndex]?.title}
                className="max-w-full max-h-[75vh] object-contain rounded border border-gold/30 shadow-2xl"
              />
              <div className="text-center mt-4 text-white font-mukta max-w-xl">
                <span className="text-saffron font-bold text-xs">{filteredItems[lightboxIndex]?.category}</span>
                <h3 className="font-tiro text-lg text-gold-light mt-1 font-bold">{filteredItems[lightboxIndex]?.title}</h3>
                <p className="text-sm text-ivory/80 mt-1">{filteredItems[lightboxIndex]?.description}</p>
              </div>
            </motion.div>

            {/* Right Nav */}
            <button
              onClick={nextImage}
              aria-label="अगली तस्वीर देखें"
              className="absolute right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-gold transition-all"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. VIDEO IFRAME MODAL */}
      <AnimatePresence>
        {activeVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
            onClick={() => setActiveVideoUrl(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveVideoUrl(null)}
              aria-label="वीडियो प्लेयर बंद करें"
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Player Container */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden border border-gold/40 shadow-2xl bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={activeVideoUrl}
                title="श्री लटियाल माता मंदिर वीडियो"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Gallery;
