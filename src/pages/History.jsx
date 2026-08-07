import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, HelpCircle, History as HistoryIcon, ShieldAlert } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const History = () => {
  const [templeData, setTempleData] = useState(null);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/temple.json'))
      .then((res) => res.json())
      .then((data) => setTempleData(data))
      .catch((err) => console.error('Error loading history data:', err));
  }, []);

  if (!templeData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16 animate-pulse" />
      </div>
    );
  }

  const historySchema = {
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
        "name": "पौराणिक इतिहास (History)",
        "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/history"
      }
    ]
  };

  // Sample historical milestones
  const milestones = [
    {
      year: 'विक्रम संवत १४५० (लगभग)',
      title: 'मां लटियाल भवानी का प्राकट्य',
      description: 'राव चूड़ा जी के शासनकाल में फलोदी में खेजड़ी वृक्ष के नीचे माता रानी का प्राकट्य हुआ। माता जी ने बिस्सा समाज के पूर्वजों को दर्शन दिए थे।',
    },
    {
      year: 'विक्रम संवत १५००-१६००',
      title: 'प्रथम भव्य मंदिर का निर्माण',
      description: 'स्थानीय श्रद्धालुओं तथा बिस्सा समाज के सहयोग से माता रानी की दिव्य प्रतिमा को स्थापित करने के लिए बलुआ पत्थर से प्रथम गर्भगृह का निर्माण किया गया।',
    },
    {
      year: 'विक्रम संवत १९७०',
      title: 'सभामंडप का विस्तार',
      description: 'मंदिर परिसर में भक्तों के बैठने तथा उत्सवों के आयोजन के लिए नक्काशीदार खंभों वाले बड़े सभामंडप और प्रदक्षिणा पथ का निर्माण पूरा हुआ।',
    },
    {
      year: 'वर्ष २०१२-२०१५',
      title: 'शिखर जीर्णोद्धार एवं सुवर्ण कलश स्थापना',
      description: 'मंदिर न्यास फलोदी द्वारा भव्य नक्काशीदार पीले बलुआ पत्थर के ऊंचे शिखर का जीर्णोद्धार कराया गया और शीर्ष पर सोने का कलश व ध्वजा स्थापित की गई।',
    },
    {
      year: 'वर्ष २०२६',
      title: 'आधुनिक भक्त सुविधाओं का विकास',
      description: 'विशाल धर्मशाला, पेयजल, सुरक्षा व्यवस्था, सौर ऊर्जा ग्रिड एवं डिजिटल सूचना प्रणाली का सुचारू संचालन प्रारंभ किया गया।',
    },
  ];

  return (
    <div className="pt-24 bg-ivory relative min-h-screen bg-temple-pattern pb-16">
      <SEO
        title="पौराणिक इतिहास एवं कथा | श्री लटियाल माता मंदिर फलोदी (खेजड़लेरी राय भवानी)"
        description="श्री लटियाल माता मंदिर का सदियों पुराना गौरवशाली इतिहास, प्राकट्य कथा, शमी (खेजड़ी) वृक्ष का महत्व एवं ऐतिहासिक घटनाक्रम।"
        canonical="/history"
        schema={historySchema}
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
            मंदिर का गौरवशाली इतिहास
          </motion.h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            सदियों पुरानी आस्था और लोक परंपराओं का पावन सफर
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-16 text-left">
        
        {/* Core Legend section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3">
              <HistoryIcon className="w-8 h-8 text-saffron" />
              <h2 className="font-tiro text-2xl sm:text-3xl font-bold text-maroon-dark">
                {templeData.history.title}
              </h2>
            </div>
            <div className="w-20 h-0.5 bg-gold"></div>
            <p className="font-mukta text-lg text-maroon-dark/95 leading-relaxed text-justify">
              {templeData.history.description}
            </p>
            <p className="font-mukta text-base text-maroon-dark/85 leading-relaxed text-justify">
              माताजी को <strong>'खेजड़लेरी राय भवानी'</strong> के रूप में पूजा जाता है। यह नाम उस पवित्र 'खेजड़ी' (शमी) वृक्ष के कारण मिला जो कि मंदिर परिसर में आज भी फल-फूल रहा है। ऐतिहासिक मान्यताओं के अनुसार माताजी ने इसी शमी वृक्ष के झुरमुट में अपने भक्तों को अभय प्रदान किया था।
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative border-4 border-gold/60 p-2 rounded-2xl bg-white shadow-xl max-w-sm">
              <img
                src={getAssetUrl("/assets/gallery/images/khejri.jpg")}
                alt="ऐतिहासिक खेजड़ी वृक्ष (खेजड़लेरी)"
                className="w-full h-auto rounded-xl hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width="360"
                height="480"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-maroon-dark/90 text-gold-light text-center py-2 px-3 rounded-lg text-xs font-tiro border border-gold/50">
                पवित्र खेजड़लेरी (शमी वृक्ष)
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mt-20">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-tiro text-2xl sm:text-3xl font-bold text-maroon-dark">
              ऐतिहासिक घटनाक्रम (Timeline)
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-2 rounded-full"></div>
            <p className="font-mukta text-sm text-maroon-dark/70 mt-2">
              मंदिर के प्राकट्य से लेकर आधुनिक काल तक की यात्रा
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="relative border-l-4 border-gold/40 ml-4 md:ml-32 space-y-12">
            {milestones.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline Circle Bullet */}
                <div className="absolute -left-3.5 top-1.5 w-6 h-6 rounded-full bg-saffron border-4 border-ivory flex items-center justify-center shadow-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>

                {/* Date Label for Desktop */}
                <div className="hidden md:block absolute -left-36 top-1.5 w-32 text-right font-tiro font-bold text-saffron text-sm pr-4">
                  {item.year}
                </div>

                {/* Content Card */}
                <div className="bg-white p-6 rounded-xl border border-gold/15 shadow-sm hover:shadow-md transition-all">
                  <span className="inline-block md:hidden font-tiro font-bold text-saffron text-xs mb-1.5 bg-saffron/10 px-2 py-0.5 rounded border border-saffron/30">
                    {item.year}
                  </span>
                  <h3 className="font-tiro text-xl font-bold text-maroon mb-2">
                    {item.title}
                  </h3>
                  <p className="font-mukta text-sm text-maroon-dark/80 leading-relaxed text-justify">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default History;
