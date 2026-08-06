import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, HeartHandshake, Award, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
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

  // Load sliders.json and temple.json dynamically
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

  if (!templeData || slides.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16" />
        <span className="mt-4 font-tiro text-xl text-navy font-bold animate-pulse">
          ॥ जय माँ लटियाल भवानी ॥
        </span>
      </div>
    );
  }

  return (
    <div className="relative side-ornate-border">
      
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
                  {slides[currentSlide]?.title || "शारदीय नवरात्र महोत्सव"}
                </h1>

                <p className="font-tiro text-lg sm:text-2xl text-saffron-light font-semibold tracking-wider drop-shadow-md">
                  {slides[currentSlide]?.subtitle || "नौ दिव्य दिन, महाआरती और अलौकिक उत्सव"}
                </p>

                <div className="pt-1">
                  <span className="inline-block border border-gold/40 px-4 py-1.5 bg-navy-card/80 rounded-full text-sm sm:text-base text-ivory/90 font-mukta shadow-inner">
                    {slides[currentSlide]?.tagline || "अक्टूबर २०२६ - मंदिर न्यास फलोदी"}
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/aarti"
                  className="btn-gold-glow px-7 py-3 bg-gold hover:bg-gold-bright text-navy-dark rounded-full font-mukta text-base font-bold shadow-lg border border-gold-light transition-all transform hover:-translate-y-0.5"
                >
                  दर्शन समय देखें
                </Link>
                <Link
                  to="/gallery/photos"
                  className="btn-gold-glow px-7 py-3 bg-navy-card/90 hover:bg-navy text-gold-bright rounded-full font-mukta text-base font-bold border-2 border-gold/75 transition-all transform hover:-translate-y-0.5"
                >
                  दिव्य गैलरी
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: CIRCULAR MATA PHOTO WITH OPPOSING DUAL-ROTATING GOLDEN MANDALA BORDERS */}
            <div className="lg:col-span-5 flex justify-center items-center pt-4 lg:pt-0">
              <MandalaFrame
                imageSrc={slides[currentSlide]?.image || "/assets/gallery/images/deity.jpg"}
                imageAlt={slides[currentSlide]?.title || "श्री लटियाल माता"}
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
              aria-label={`Slide ${idx + 1}`}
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
                    खेजड़ बेरी राय भवानी लटियाल माता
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
                    <h4 className="font-tiro font-bold text-navy text-base">ऐतिहासिक भव्यता</h4>
                    <p className="font-mukta text-xs text-navy-dark/75 mt-1">विक्रम संवत 1450 के पूर्व से सिद्ध पीठ आस्था का केंद्र।</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-gold/20 flex items-start gap-3">
                  <HeartHandshake className="w-7 h-7 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-tiro font-bold text-navy text-base">लोक कल्याण & गौ सेवा</h4>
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

            {/* Traditional Temple Deity Photo Frame (Carved Gold Floral Frame with 3D Swastik Doors) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <DeityPhotoFrame
                imageSrc="/assets/gallery/images/deity.jpg"
                imageAlt="श्री लटियाल माता प्रतिमा"
                className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] aspect-[4/5]"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 5. QUICK AARTI TIMINGS DASHBOARD (Radha Keli Kunj Style) */}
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

      {/* 6. FACILITY HIGHLIGHTS SECTION */}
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

