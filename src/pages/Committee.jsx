import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Phone, Users } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const Committee = () => {
  const [committee, setCommittee] = useState([]);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/committee.json'))
      .then((res) => res.json())
      .then((data) => setCommittee(data))
      .catch((err) => console.error('Error loading committee:', err));
  }, []);

  const committeeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "name": "श्री लटियाल माता मंदिर न्यास, फलोदी",
        "url": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/committee",
        "logo": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/assets/logo/logo.svg",
        "description": "श्री लटियाल माता मंदिर फलोदी का पंजीकृत धार्मिक एवं धर्मार्थ न्यास मंडल।"
      },
      {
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
            "name": "न्यास समिति (Committee)",
            "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/committee"
          }
        ]
      }
    ]
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="मंदिर न्यास समिति एवं प्रबंधक | श्री लटियाल माता मंदिर फलोदी"
        description="श्री लटियाल माता मंदिर न्यास फलोदी के अधिकृत न्यासी मंडल, प्रबन्धक समिति एवं विकास कार्यों का परिचय।"
        canonical="/committee"
        schema={committeeSchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            श्री लटियाल माता मंदिर न्यास समिति
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            मंदिर के कुशल संचालन, सुरक्षा एवं विकास कार्यों हेतु समर्पित न्यासी मंडल
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 text-left">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="flex justify-center text-saffron mb-2">
            <Users className="w-10 h-10" />
          </div>
          <h2 className="font-tiro text-2xl font-bold text-maroon-dark">
            अध्यक्षीय संदेश एवं परिचय
          </h2>
          <p className="font-mukta text-base text-maroon-dark/80 leading-relaxed text-justify sm:text-center">
            श्री लटियाल माता मंदिर ट्रस्ट, फलोदी एक पंजीकृत धार्मिक एवं सामाजिक न्यास है। न्यास मंडल का मुख्य उद्देश्य माताजी की दैनिक पूजा-अर्चना को विधि-विधान से संपन्न कराना, मंदिर की ऐतिहासिक पीले बलुआ पत्थर की वास्तुकला को संरक्षित रखना और श्रद्धालुओं के सुगम दर्शन हेतु सुविधाओं का निरंतर विस्तार करना है।
          </p>
          <div className="w-24 h-0.5 bg-gold mx-auto"></div>
        </div>

        {/* Committee Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {committee.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-gold/15 hover:border-gold/35 shadow-sm hover:shadow-md transition-all flex flex-col items-center p-6 text-center"
            >
              {/* Member Photo */}
              <div className="w-32 h-32 rounded-full overflow-hidden p-1 border-2 border-gold shadow-md mb-4 bg-maroon-dark/5">
                <img
                  src={getAssetUrl(member.photo)}
                  alt={member.name}
                  loading="lazy"
                  width="128"
                  height="128"
                  className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Designation Badge */}
              <span className="font-mukta inline-block bg-saffron/10 border border-saffron/25 text-saffron-dark font-bold text-xs py-1 px-3 rounded-full mb-3">
                {member.designation}
              </span>

              {/* Member Details */}
              <h3 className="font-tiro text-xl font-bold text-maroon mb-2">
                {member.name}
              </h3>
              
              <p className="font-mukta text-xs text-maroon-dark/75 leading-relaxed">
                {member.description}
              </p>

              {/* Trust validation stamp at bottom */}
              <div className="flex items-center gap-1.5 text-xs text-gold-dark font-bold mt-4 pt-4 border-t border-gold/10 w-full justify-center">
                <ShieldCheck className="w-4 h-4 text-saffron" />
                <span>अधिकृत न्यास सदस्य</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Committee;
