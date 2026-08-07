import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Heart, HelpCircle, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const About = () => {
  const [templeData, setTempleData] = useState(null);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/temple.json'))
      .then((res) => res.json())
      .then((data) => setTempleData(data))
      .catch((err) => console.error('Error loading temple data:', err));
  }, []);

  if (!templeData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16 animate-pulse" />
      </div>
    );
  }

  // Schema.org BreadcrumbList for About page
  const aboutSchema = {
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
        "name": "मंदिर परिचय (About)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/about"
      }
    ]
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  return (
    <div className="pt-24 bg-ivory relative min-h-screen bg-temple-pattern pb-16">
      <SEO
        title="मंदिर परिचय एवं महिमा | श्री लटियाल माता मंदिर फलोदी (खेजड़लेरी राय भवानी)"
        description="श्री लटियाल माता मंदिर फलोदी का विस्तृत परिचय, कुलदेवी महिमा, स्थापत्य कला एवं मंदिर परिसर में श्रद्धालुओं हेतु उपलब्ध सुविधाओं की पूरी जानकारी।"
        canonical="/about"
        schema={aboutSchema}
      />
      
      {/* Page Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-3"
          >
            <Diya className="w-12 h-12" />
          </motion.div>
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light"
          >
            श्री लटियाल माता मंदिर परिचय
          </motion.h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            खेजड़लेरी राय भवानी कुलदेवी मंदिर, फलोदी (राजस्थान)
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Section 1: Detailed Welcome / Intro */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6 text-left">
              <div className="flex items-center gap-2">
                <h2 className="font-tiro text-2xl font-bold text-maroon border-l-4 border-gold pl-3">
                  मां लटियाल भवानी (खेजड़लेरी राय)
                </h2>
              </div>
              <p className="font-mukta text-lg text-maroon-dark/95 leading-relaxed text-justify">
                {templeData.introduction}
              </p>
              <p className="font-mukta text-base text-maroon-dark/80 leading-relaxed text-justify">
                श्री लटियाल माता को बिस्सा (पुष्करणा ब्राह्मण) जाति के लोग अपनी कुलदेवी मानते हैं। माता लटियाल का यह पवित्र मंदिर राजस्थान की लोक संस्कृति, गौरवमयी आस्था, और सांप्रदायिक सौहार्द का जीवंत प्रतीक है। देश के विभिन्न कोनों से श्रद्धालु यहाँ शीश नवाने आते हैं और मनवांछित फल प्राप्त करते हैं।
              </p>
            </div>
            
            {/* Image Box */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="border-4 border-gold/60 p-2 rounded-2xl bg-white shadow-xl max-w-sm w-full">
                <img
                  src={getAssetUrl("/assets/gallery/images/deity.jpg")}
                  alt="श्री लटियाल माता मंदिर फलोदी"
                  className="w-full h-auto rounded-xl hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  width="400"
                  height="500"
                />
              </div>
            </div>
          </motion.div>

          {/* Section 2: Architecture Highlights */}
          <motion.div variants={itemVariants} className="bg-maroon-dark text-ivory p-8 sm:p-12 rounded-2xl shadow-xl relative overflow-hidden border border-gold/30">
            <GoldParticles />
            <div className="relative z-10 text-left space-y-8">
              <div className="text-center md:text-left">
                <h2 className="font-tiro text-2xl sm:text-3xl font-bold text-gold-light">
                  {templeData.architecture.title}
                </h2>
                <div className="w-20 h-0.5 bg-saffron mt-2 mx-auto md:mx-0"></div>
              </div>
              
              <p className="font-mukta text-lg text-ivory/90 leading-relaxed text-justify">
                {templeData.architecture.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {templeData.architecture.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="bg-black/30 border border-gold/20 p-6 rounded-xl hover:border-gold hover:bg-black/40 transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center border border-gold/30 mb-4">
                      <CheckCircle2 className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="font-tiro text-lg font-bold text-gold-light mb-2">{feature.title}</h3>
                    <p className="font-mukta text-xs text-ivory/80 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Section 3: Value cards / facilities */}
          <motion.div variants={itemVariants} className="text-left space-y-8">
            <div className="text-center">
              <span className="text-saffron font-bold text-sm tracking-wider font-mukta">सुविधाएं एवं व्यवस्थाएं</span>
              <h2 className="font-tiro text-2xl sm:text-3xl font-bold text-maroon-dark mt-1">
                श्रद्धालुओं हेतु मंदिर परिसर में उपलब्ध सुविधाएं
              </h2>
              <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {templeData.facilities.map((facility) => (
                <div
                  key={facility.id}
                  className="bg-white p-6 rounded-xl border border-gold/10 hover:border-gold/30 hover:shadow-md transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-saffron/10 rounded-full flex items-center justify-center border border-saffron/20 shrink-0 text-saffron">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-tiro text-lg font-bold text-maroon">{facility.title}</h3>
                    <p className="font-mukta text-sm text-maroon-dark/85 mt-1">{facility.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>

    </div>
  );
};

export default About;
