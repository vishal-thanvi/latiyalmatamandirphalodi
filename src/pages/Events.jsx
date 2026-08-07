import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Award, Star } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/events.json'))
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error('Error loading events:', err));
  }, []);

  const eventsSchema = {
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
        "name": "उत्सव एवं आयोजन (Events)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/events"
      }
    ]
  };

  // Animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="उत्सव, मेला एवं धार्मिक कार्यक्रम | श्री लटियाल माता मंदिर फलोदी"
        description="श्री लटियाल माता मंदिर फलोदी में आयोजित होने वाले शारदीय एवं चैत्र नवरात्र महोत्सव, भाद्रपद तेजा दशमी वार्षिक मेला एवं कार्तिक दीपोत्सव।"
        canonical="/events"
        schema={eventsSchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            समाचार, उत्सव एवं आयोजन
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            श्री लटियाल माता मंदिर में आयोजित होने वाले धार्मिक अनुष्ठान एवं मुख्य मेले
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {events.map((event) => (
            <motion.div
              key={event.id}
              variants={cardVariants}
              className="bg-white rounded-2xl overflow-hidden border border-gold/15 hover:border-gold/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Event Image Banner */}
              <div className="relative h-64 overflow-hidden bg-maroon-dark/5">
                <img
                  src={getAssetUrl(event.image)}
                  alt={event.title}
                  loading="lazy"
                  width="480"
                  height="270"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                
                {/* Event Category Badge */}
                <div className="absolute top-4 left-4 bg-maroon-dark/90 text-gold-light font-mukta font-bold text-xs py-1.5 px-3 rounded-full border border-gold/40 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-gold-light text-gold-light" />
                  <span>
                    {event.type === 'major' ? 'प्रमुख महोत्सव' : ''}
                    {event.type === 'festival' ? 'त्योहार / पर्व' : ''}
                    {event.type === 'fair' ? 'वार्षिक मेला' : ''}
                    {event.type === 'puja' ? 'विशेष पूजन' : ''}
                  </span>
                </div>
              </div>

              {/* Event Text Description */}
              <div className="p-6 flex-grow space-y-4">
                <h2 className="font-tiro text-2xl font-bold text-maroon leading-tight">
                  {event.title}
                </h2>
                
                <div className="flex flex-wrap gap-4 text-sm font-mukta text-maroon-dark/80">
                  <div className="flex items-center gap-1.5 bg-saffron/10 text-saffron-dark font-bold px-3 py-1 rounded-full border border-saffron/20">
                    <Calendar className="w-4 h-4" />
                    <span>आयोजन समय: {event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gold/10 text-gold-dark font-bold px-3 py-1 rounded-full border border-gold/20">
                    <Clock className="w-4 h-4" />
                    <span>अवधि: {event.duration}</span>
                  </div>
                </div>

                <p className="font-mukta text-sm text-maroon-dark/80 leading-relaxed text-justify">
                  {event.description}
                </p>
              </div>

              {/* Decorative Diya Accent at Card base */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gold/10 bg-maroon-dark/[0.02]">
                <span className="font-tiro text-xs text-saffron italic">
                  ॥ जय माँ खेजड़लेरी राय भवानी ॥
                </span>
                <Diya className="w-8 h-8" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </div>
  );
};

export default Events;
