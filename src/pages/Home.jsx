import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  HeartHandshake,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  MapPin,
  HelpCircle,
  ChevronDown,
  Navigation,
  Sun,
  Utensils
} from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import TempleBell from '../components/TempleBell';
import DailyQuote from '../components/DailyQuote';
import QuickCards from '../components/QuickCards';
import MandalaFrame from '../components/MandalaFrame';
import DeityPhotoFrame from '../components/DeityPhotoFrame';
import { getAssetUrl } from '../utils/assetPath';

const Home = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [templeData, setTempleData] = useState(null);
  const [aartiData, setAartiData] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  // Load sliders.json, temple.json, and aarti.json dynamically
  useEffect(() => {
    fetch(getAssetUrl('/assets/data/sliders.json'))
      .then((res) => res.json())
      .then((data) => setSlides(data))
      .catch((err) => console.error('Error loading sliders:', err));

    fetch(getAssetUrl('/assets/data/temple.json'))
      .then((res) => res.json())
      .then((data) => setTempleData(data))
      .catch((err) => console.error('Error loading temple details:', err));

    fetch(getAssetUrl('/assets/data/aarti.json'))
      .then((res) => res.json())
      .then((data) => setAartiData(data))
      .catch((err) => console.error('Error loading aarti details:', err));
  }, []);

  // Automate slideshow
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides]);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "श्री लटियाल माता मंदिर कहाँ स्थित है?",
      answer: "श्री लटियाल माता मंदिर राजस्थान राज्य के फलोदी जिले (जोधपुर संभाग) में मुख्य बाजार, किला रोड पर स्थित है।"
    },
    {
      question: "माता लटियाल को 'खेजड़लेरी राय भवानी' क्यों कहा जाता है?",
      answer: "ऐतिहासिक मान्यताओं के अनुसार विक्रम संवत 1450 के पूर्व माता जी फलोदी में पवित्र शमी (खेजड़ी) वृक्ष के नीचे प्रकट हुई थीं। इसीलिए इन्हें श्रद्धापूर्वक 'खेजड़लेरी राय भवानी' के नाम से जाना जाता है।"
    },
    {
      question: "लटियाल माता किसकी कुलदेवी हैं?",
      answer: "श्री लटियाल माता मुख्य रूप से पुष्करणा ब्राह्मण (बिस्सा बिरादरी) समाज की कुलदेवी हैं। इसके अलावा देश-विदेश के लाखों श्रद्धालु माता जी को अपनी आराध्या देवी मानते हैं।"
    },
    {
      question: "मंदिर में नित्य आरती का क्या समय रहता है?",
      answer: "मंदिर में नित्य प्रातः 06:00 बजे मंगला आरती, दोपहर 12:15 बजे राजभोग आरती और सायं 07:15 बजे भव्य संध्या आरती का आयोजन होता है।"
    },
    {
      question: "फलोदी स्थित लटियाल माता मंदिर कैसे पहुँचें?",
      answer: "फलोदी जंक्शन रेलवे स्टेशन से मंदिर मात्र 2 किमी की दूरी पर है। निकटतम हवाई अड्डा जोधपुर (लगभग 135 किमी) है। जोधपुर, बीकानेर और जैसलमेर से नियमित बसें एवं टैक्सियाँ उपलब्ध हैं।"
    },
    {
      question: "क्या मंदिर में श्रद्धालुओं के ठहरने और भोजन की व्यवस्था है?",
      answer: "हाँ, मंदिर न्यास द्वारा वातानुकूलित एवं साधारण विश्राम गृह (धर्मशाला) तथा निःशुल्क अन्नपूर्णा भोजनशाला संचालित की जाती है।"
    }
  ];

  // Homepage Rich Structured Data (Schema.org)
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HinduTemple",
        "@id": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/#temple",
        "name": "श्री लटियाल माता मंदिर (Shri Latiyal Mata Mandir)",
        "alternateName": ["खेजड़लेरी राय भवानी", "Latiyal Mata Temple Phalodi", "लटियाल माता मंदिर फलोदी"],
        "url": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/",
        "logo": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/assets/logo/logo.svg",
        "image": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/assets/hero/background.jpg",
        "description": "श्री लटियाल माता मंदिर, फलोदी (राजस्थान) की आधिकारिक वेबसाइट। खेजड़लेरी राय भवानी कुलदेवी के दर्शन, आरती का समय, इतिहास, समाचार, उत्सव एवं दान संबंधी जानकारी।",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "किला रोड, मुख्य बाजार",
          "addressLocality": "फलोदी",
          "addressRegion": "राजस्थान",
          "postalCode": "342301",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "27.1312",
          "longitude": "72.3643"
        },
        "telephone": "+91-2928-222123",
        "openingHours": "Mo-Su 05:00-21:00"
      },
      {
        "@type": "FAQPage",
        "@id": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/#faq",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  if (!templeData || slides.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16 animate-pulse" />
        <span className="mt-4 font-tiro text-xl text-navy font-bold animate-pulse">
          ॥ जय माँ लटियाल भवानी ॥
        </span>
      </div>
    );
  }

  return (
    <div className="relative side-ornate-border">
      <SEO
        title="श्री लटियाल माता मंदिर, फलोदी (राजस्थान) | Shri Latiyal Mata Mandir, Phalodi"
        description="श्री लटियाल माता मंदिर फलोदी (राजस्थान) की आधिकारिक वेबसाइट। खेजड़लेरी राय भवानी कुलदेवी दर्शन, आरती समय, इतिहास, उत्सव एवं दान।"
        canonical="/"
        schema={homeSchema}
      />

      {/* 1. HERO SECTION WITH LEFT CONTENT & RIGHT ROTATING GOLDEN MANDALA MATA PHOTO */}
      <section className="relative min-h-[580px] lg:min-h-[640px] w-full overflow-hidden flex items-center bg-navy-dark border-b-4 border-gold py-12 lg:py-16">
        {/* Particle Overlay */}
        <GoldParticles />

        {/* Ambient Radial Glowing Aura Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-light/40 via-navy-dark to-navy-dark opacity-90"></div>

        {/* Main 2-Column Split Hero Layout */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: HERO TEXT & CTA BUTTONS */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
              
              <div className="flex items-center gap-3">
                <Diya className="w-10 h-10 animate-float-slow shrink-0" />
                <span className="bg-gold/20 text-gold-bright text-xs sm:text-sm font-bold px-3.5 py-1 rounded-full border border-gold/40 font-tiro uppercase tracking-wider">
                  ॥ श्री लटियाल माता मंदिर न्यास, फलोदी ॥
                </span>
              </div>

              <div className="space-y-3 transition-all duration-500">
                <h1 className="font-tiro text-3xl sm:text-5xl lg:text-6xl font-bold text-gold-bright tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] leading-tight">
                  {slides[currentSlide]?.title || "श्री लटियाal माता मंदिर फलोदी"}
                </h1>

                <p className="font-tiro text-lg sm:text-2xl text-saffron-light font-semibold tracking-wider drop-shadow-md">
                  {slides[currentSlide]?.subtitle || "खेजड़लेरी राय भवानी • कुलदेवी माँ लटियाल"}
                </p>

                <div className="pt-1">
                  <span className="inline-block border border-gold/40 px-4 py-1.5 bg-navy-card/80 rounded-full text-sm sm:text-base text-ivory/90 font-mukta shadow-inner">
                    {slides[currentSlide]?.tagline || "खेजड़लेरी राय भवानी, फलोदी राजस्थान"}
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/aarti"
                  className="btn-gold-glow px-7 py-3 bg-gold hover:bg-gold-bright text-navy-dark rounded-full font-mukta text-base font-bold shadow-lg border border-gold-light transition-all transform hover:-translate-y-0.5"
                >
                  दर्शन एवं आरती समय
                </Link>
                <Link
                  to="/gallery/photos"
                  className="btn-gold-glow px-7 py-3 bg-navy-card/90 hover:bg-navy text-gold-bright rounded-full font-mukta text-base font-bold border-2 border-gold/75 transition-all transform hover:-translate-y-0.5"
                >
                  दिव्य दर्शन गैलरी
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: CIRCULAR MATA PHOTO WITH OPPOSING DUAL-ROTATING GOLDEN MANDALA BORDERS */}
            <div className="lg:col-span-5 flex justify-center items-center pt-4 lg:pt-0">
              <MandalaFrame
                imageSrc={slides[currentSlide]?.image || "/assets/gallery/images/deity.jpg"}
                imageAlt={slides[currentSlide]?.title || "श्री लटियाल माता फलोदी"}
                className="w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px]"
              />
            </div>

          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'bg-gold w-7' : 'bg-white/40 w-2.5 hover:bg-white/70'
              }`}
              aria-label={`स्लाइड ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. DAILY DIVINE QUOTE / SUVICHAR TICKER */}
      <DailyQuote />

      {/* 3. QUICK CATEGORY CARDS GRID (Radha Keli Kunj Style) */}
      <QuickCards />

      {/* 4. TEMPLE INTRODUCTION & DEITY FEATURE SECTION */}
      <section className="py-16 bg-ivory relative bg-temple-pattern">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Introduction */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="flex items-center gap-3">
                <TempleBell className="w-12 h-12 text-gold shrink-0" />
                <div>
                  <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta">कुलदेवी महिमा</span>
                  <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark">
                    खेजड़लेरी राय भवानी लटियाल माता
                  </h2>
                </div>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-navy via-gold to-saffron rounded-full"></div>
              
              <p className="font-mukta text-lg text-navy-dark/90 leading-relaxed text-justify">
                {templeData.introduction}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-gold/20 flex items-start gap-3">
                  <Award className="w-7 h-7 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-tiro font-bold text-navy text-base">ऐतिहासिक भव्यता</h3>
                    <p className="font-mukta text-xs text-navy-dark/75 mt-1">विक्रम संवत 1450 के पूर्व से सिद्ध पीठ आस्था का केंद्र।</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-gold/20 flex items-start gap-3">
                  <HeartHandshake className="w-7 h-7 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-tiro font-bold text-navy text-base">लोक कल्याण & गौ सेवा</h3>
                    <p className="font-mukta text-xs text-navy-dark/75 mt-1">निःशुल्क अन्नपूर्णा भोजनशाला, गौशाला व स्वास्थ्य सेवा।</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="font-mukta inline-flex items-center font-bold text-saffron hover:text-navy transition-colors group text-base"
                >
                  विस्तार से पढ़ें <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform ml-1" />
                </Link>
              </div>
            </div>

            {/* Traditional Temple Deity Photo Frame */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <DeityPhotoFrame
                imageSrc="/assets/gallery/images/deity.jpg"
                imageAlt="श्री लटियाल माता प्रतिमा फलोदी"
                className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] aspect-[4/5]"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 5. DETAILED TEMPLE HISTORY & IMPORTANCE SECTION */}
      <section className="py-16 bg-gradient-to-b from-ivory via-amber-50/40 to-ivory relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-left">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
              इतिहास एवं महिमा
            </span>
            <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
              श्री लटियाal माता मंदिर का पावन इतिहास
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-gold/30 shadow-md hover:shadow-lg transition-all space-y-3">
              <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center border border-saffron/30 text-saffron">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-tiro text-xl font-bold text-navy">प्राकट्य कथा एवं शमी (खेजड़ी) वृक्ष</h3>
              <p className="font-mukta text-sm text-navy-dark/85 leading-relaxed text-justify">
                मान्यता है कि राव चूड़ा जी के शासनकाल (विक्रम संवत 1450 के पूर्व) में फलोदी में पवित्र शमी (खेजड़ी) वृक्ष के झुरमुट में माँ लटियाल भवानी प्रकट हुई थीं। इसी पावन शमी वृक्ष के कारण भगवती को <strong>"खेजड़लेरी राय भवानी"</strong> कहा जाता है।
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gold/30 shadow-md hover:shadow-lg transition-all space-y-3">
              <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center border border-saffron/30 text-saffron">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-tiro text-xl font-bold text-navy">बिस्सा पुष्करणा समाज की कुलदेवी</h3>
              <p className="font-mukta text-sm text-navy-dark/85 leading-relaxed text-justify">
                बिस्सा (पुष्करणा ब्राह्मण) समाज माता लटियाल को अपनी आदिशक्ति कुलदेवी मानता है। बिस्सा बिरादरी के परिवार देश-विदेश के कोने-कोने से अपने बच्चों का मुंडन, नवविवाहित जोड़ों की जात (धोक) अर्पण करने फलोदी धाम आते हैं।
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gold/30 shadow-md hover:shadow-lg transition-all space-y-3">
              <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center border border-saffron/30 text-saffron">
                <Sun className="w-6 h-6" />
              </div>
              <h3 className="font-tiro text-xl font-bold text-navy">पीले बलुआ पत्थर का भव्य स्थापत्य</h3>
              <p className="font-mukta text-sm text-navy-dark/85 leading-relaxed text-justify">
                जैसलमेरी व फलोदी के प्रसिद्ध पीले बलुआ पत्थर से निर्मित यह मंदिर स्थापत्य कला की अद्भुत मिसाल है। गर्भगृह, सभामंडप और नक्काशीदार खंभे श्रद्धालुओं को असीम दिव्य शांति प्रदान करते हैं।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. QUICK AARTI TIMINGS DASHBOARD */}
      {aartiData && (
        <section className="py-16 bg-navy text-ivory relative rajasthani-border-top border-t-8 border-gold">
          <GoldParticles />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="bg-gold/20 text-gold-bright text-xs font-bold px-3 py-1 rounded-full border border-gold/40 font-tiro uppercase">
                दैनिक दर्शन
              </span>
              <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-gold-bright mt-2 mb-2">
                नित्य आरती एवं दर्शन समय
              </h2>
              <div className="flex justify-center items-center gap-2">
                <div className="h-0.5 w-12 bg-gold"></div>
                <Clock className="w-5 h-5 text-saffron" />
                <div className="h-0.5 w-12 bg-gold"></div>
              </div>
              <p className="font-mukta text-sm text-ivory/80 mt-2">
                सिद्ध पीठ माँ लटियाल भवानी की दिव्य आरती में सम्मिलित होकर पुण्य लाभ प्राप्त करें
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aartiData.timings.map((aarti) => (
                <div
                  key={aarti.id}
                  className="bg-navy-card/90 border-2 border-gold/40 hover:border-gold hover:bg-navy-header p-6 rounded-lg text-center transition-all duration-300 group hover:-translate-y-1 shadow-lg"
                >
                  <div className="w-12 h-12 bg-gold/15 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold/50 group-hover:bg-gold/30">
                    <Clock className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-tiro text-xl font-bold text-gold-bright mb-2">{aarti.name}</h3>
                  <span className="font-mukta inline-block bg-gold text-navy-dark font-bold text-base px-4 py-1 rounded-full mb-3 shadow-sm">
                    {aarti.time}
                  </span>
                  <p className="font-mukta text-xs text-ivory/80 leading-relaxed">{aarti.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/aarti"
                className="font-mukta inline-flex items-center justify-center px-7 py-3 bg-gold hover:bg-gold-bright text-navy-dark font-bold rounded-full transition-colors shadow-lg"
              >
                सम्पूर्ण आरती स्तुति एवं नियम पढ़ें
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 7. FESTIVALS & NAVRATRI SECTION */}
      <section className="py-16 bg-ivory relative bg-temple-pattern">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
              पर्व एवं महामहोत्सव
            </span>
            <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
              नवरात्र एवं प्रमुख वार्षिक उत्सव
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white p-6 rounded-xl border-2 border-gold/30 shadow-sm hover:border-gold hover:shadow-md transition-all flex gap-4 items-start">
              <div className="w-12 h-12 bg-saffron/15 rounded-full flex items-center justify-center text-saffron shrink-0 border border-saffron/30">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mukta text-xs font-bold text-saffron bg-saffron/10 px-2 py-0.5 rounded border border-saffron/30">अक्टूबर 2026</span>
                <h3 className="font-tiro text-xl font-bold text-navy mt-1 mb-2">शारदीय नवरात्र महामहोत्सव</h3>
                <p className="font-mukta text-sm text-navy-dark/85 leading-relaxed">
                  नौ दिनों तक माँ लटियाल भवानी का नौ दिव्य स्वरूपों में अलौकिक श्रृंगार, शतचंडी महायज्ञ, अखंड ज्योत एवं अष्टमी को भव्य छप्पन भोग एवं महाआरती का आयोजन होता है।
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border-2 border-gold/30 shadow-sm hover:border-gold hover:shadow-md transition-all flex gap-4 items-start">
              <div className="w-12 h-12 bg-saffron/15 rounded-full flex items-center justify-center text-saffron shrink-0 border border-saffron/30">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mukta text-xs font-bold text-saffron bg-saffron/10 px-2 py-0.5 rounded border border-saffron/30">सितंबर 2026</span>
                <h3 className="font-tiro text-xl font-bold text-navy mt-1 mb-2">भाद्रपद शुक्ल दशमी (वार्षिक मेला)</h3>
                <p className="font-mukta text-sm text-navy-dark/85 leading-relaxed">
                  वार्षिक तेजा दशमी मेले के सुअवसर पर मंदिर शिखर पर ध्वजारोहण, शोभायात्रा, रात्रि जागरण एवं सामूहिक जात धोक का आयोजन बड़े हर्षोल्लास से होता है।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PHILANTHROPY, GAUSHALA & COMMITTEE SECTION */}
      <section className="py-16 bg-navy-dark text-ivory relative border-y-4 border-gold">
        <GoldParticles />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="bg-gold/20 text-gold-bright text-xs font-bold px-3 py-1 rounded-full border border-gold/40 font-tiro uppercase">
                लोक कल्याण एवं धर्मार्थ कार्य
              </span>
              <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-gold-bright">
                श्री लटियाल माता मंदिर न्यास, फलोदी
              </h2>
              <p className="font-mukta text-base text-ivory/90 leading-relaxed text-justify">
                मंदिर न्यास द्वारा धार्मिक गतिविधियों के साथ-साथ निःशुल्क अन्नपूर्णा रसोई (भोजनशाला), श्री लटियाल गौशाला संचालन, शीतल पेयजल व्यवस्था, सौर ऊर्जा ग्रिड एवं स्वास्थ्य शिविरों का नियमित संचालन किया जाता है।
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/committee"
                  className="px-6 py-2.5 bg-gold hover:bg-gold-bright text-navy-dark font-bold font-mukta text-sm rounded-full transition-colors shadow-md"
                >
                  न्यास समिति देखें
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-2.5 bg-navy-card hover:bg-navy text-gold-bright font-bold font-mukta text-sm rounded-full border border-gold/50 transition-colors"
                >
                  दान एवं सेवा हेतु संपर्क
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-navy-card/90 p-4 rounded-lg border border-gold/30 text-center">
                <Utensils className="w-8 h-8 text-saffron mx-auto mb-2" />
                <h3 className="font-tiro font-bold text-gold text-base">अन्नपूर्णा भोजनशाला</h3>
                <p className="font-mukta text-xs text-ivory/80 mt-1">श्रद्धालुओं हेतु निःशुल्क सात्विक महाप्रसाद</p>
              </div>
              <div className="bg-navy-card/90 p-4 rounded-lg border border-gold/30 text-center">
                <ShieldCheck className="w-8 h-8 text-saffron mx-auto mb-2" />
                <h3 className="font-tiro font-bold text-gold text-base">श्री गौशाला सेवा</h3>
                <p className="font-mukta text-xs text-ivory/80 mt-1">गौ माता संरक्षण एवं हरा चारा व्यवस्था</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. HOW TO REACH PHALODI TEMPLE SECTION */}
      <section className="py-16 bg-ivory relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-left">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
              मार्गदर्शिका
            </span>
            <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
              फलोदी मंदिर कैसे पहुँचें? (How to Reach)
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm hover:border-gold transition-all">
              <div className="w-10 h-10 bg-gold/15 rounded-full flex items-center justify-center text-saffron font-bold mb-4 border border-gold/40">
                1
              </div>
              <h3 className="font-tiro text-lg font-bold text-navy mb-2">रेल मार्ग (Railway)</h3>
              <p className="font-mukta text-xs text-navy-dark/80 leading-relaxed">
                फलोदी जंक्शन (PLC) रेलवे स्टेशन देश के प्रमुख शहरों जैसे जोधपुर, दिल्ली, बीकानेर, जैसलमेर एवं अहमदाबाद से सीधी रेल सेवा से जुड़ा है। स्टेशन से मंदिर 2 किमी दूरी पर ऑटो उपलब्ध हैं।
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm hover:border-gold transition-all">
              <div className="w-10 h-10 bg-gold/15 rounded-full flex items-center justify-center text-saffron font-bold mb-4 border border-gold/40">
                2
              </div>
              <h3 className="font-tiro text-lg font-bold text-navy mb-2">सड़क मार्ग (Roadways)</h3>
              <p className="font-mukta text-xs text-navy-dark/80 leading-relaxed">
                फलोदी राष्ट्रीय राजमार्ग NH-11 पर स्थित है। जोधपुर (135 किमी), बीकानेर (160 किमी) और जैसलमेर (165 किमी) से राजस्थान राज्य परिवहन निगम (RSRTC) एवं निजी बसें निरंतर संचालित होती हैं।
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gold/20 shadow-sm hover:border-gold transition-all">
              <div className="w-10 h-10 bg-gold/15 rounded-full flex items-center justify-center text-saffron font-bold mb-4 border border-gold/40">
                3
              </div>
              <h3 className="font-tiro text-lg font-bold text-navy mb-2">हवाई मार्ग (Airway)</h3>
              <p className="font-mukta text-xs text-navy-dark/80 leading-relaxed">
                निकटतम हवाई अड्डा जोधपुर एयरपोर्ट (JDH) लगभग 135 किमी दूर है। हवाई अड्डे से फलोदी के लिए सीधी टैक्सी, कैब एवं बस सुविधा सुलभता से उपलब्ध है।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQS SECTION WITH ACCORDION */}
      <section className="py-16 bg-gradient-to-b from-amber-50/40 via-ivory to-amber-50/40 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-left">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
              जिज्ञासा एवं समाधान
            </span>
            <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
              अक्सर पूछे जाने वाले प्रश्न (FAQs)
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-gold/30 overflow-hidden shadow-sm hover:border-gold transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-tiro text-lg font-bold text-navy hover:bg-gold/5 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-expanded={openFaq === idx}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-saffron shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-saffron transition-transform duration-300 shrink-0 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4 pt-1 font-mukta text-sm text-navy-dark/90 leading-relaxed border-t border-gold/15 bg-ivory/50"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FACILITY HIGHLIGHTS SECTION */}
      <section className="py-16 bg-ivory relative bg-temple-pattern">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
              श्रद्धालु सुविधाएँ
            </span>
            <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
              मंदिर परिसर में उपलब्ध सुविधाएँ
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {templeData.facilities.slice(0, 5).map((fac) => (
              <div
                key={fac.id}
                className="bg-white p-5 rounded-lg shadow-sm border-2 border-gold/20 hover:border-gold hover:shadow-md transition-all text-center flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-saffron/30">
                    <Calendar className="w-6 h-6 text-saffron" />
                  </div>
                  <h3 className="font-tiro text-lg font-bold text-navy mb-2">{fac.title}</h3>
                  <p className="font-mukta text-xs text-navy-dark/80 leading-relaxed">{fac.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
