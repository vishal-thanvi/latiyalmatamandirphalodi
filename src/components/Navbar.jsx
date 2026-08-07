import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import TempleBell from './TempleBell';
import { getAssetUrl } from '../utils/assetPath';

const logoSrc = getAssetUrl("/assets/logo/logo.svg");

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'होम', path: '/' },
    { name: 'मंदिर परिचय', path: '/about' },
    { name: 'इतिहास', path: '/history' },
    { name: 'आरती समय', path: '/aarti' },
    { name: 'फोटो गैलरी', path: '/gallery/photos' },
    { name: 'वीडियो गैलरी', path: '/gallery/videos' },
    { name: 'आरती व पाठ (PDF)', path: '/gallery/documents' },
    { name: 'समाचार एवं आयोजन', path: '/events' },
    { name: 'न्यास समिति', path: '/committee' },
    { name: 'संपर्क करें', path: '/contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 navy-header-gradient ${
        scrolled ? 'py-1.5 shadow-2xl' : 'py-2.5'
      }`}
    >
      <div className="max-w-[98%] 2xl:max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Details */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="relative w-10 h-10 md:w-13 md:h-13 bg-white/10 rounded-full p-0.5 border-2 border-gold group-hover:scale-105 transition-transform duration-300 shadow-md">
              <img
                src={logoSrc}
                alt="Shri Latiyal Mata Mandir Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col text-left whitespace-nowrap">
              <span className="font-tiro text-base md:text-xl xl:text-2xl font-bold text-gold-bright group-hover:text-white transition-colors tracking-wide drop-shadow-sm">
                श्री लटियाल माता मंदिर
              </span>
              <span className="font-mukta text-[10px] md:text-xs text-sandstone font-medium tracking-wider">
                फलोदी, राजस्थान (भारत)
              </span>
            </div>
          </Link>

          {/* Desktop Links - Always Single Line */}
          <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5 overflow-hidden">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-2 xl:px-3 py-1.5 rounded text-xs xl:text-sm font-medium font-mukta whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-gold text-navy-dark font-bold shadow-sm'
                      : 'text-ivory/90 hover:text-gold hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            {/* Ringing Temple Bell Action Button */}
            <div className="ml-1 pl-1 border-l border-gold/40 flex items-center shrink-0">
              <TempleBell className="w-8 h-8 xl:w-9 xl:h-9 hover:scale-110 transition-transform duration-200" />
            </div>
          </div>

          {/* Mobile Menu Button & Bell */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <TempleBell className="w-8 h-8" />
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gold hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold transition-colors border border-gold/30"
              aria-label="मुख्य मेनु खोले"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden fixed inset-y-0 right-0 max-w-xs w-full bg-navy-dark border-l-2 border-gold shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 bg-navy border-b border-gold/30">
          <div className="flex items-center gap-2">
            <img src={logoSrc} alt="Shri Latiyal Mata Mandir Logo" className="w-8 h-8 rounded-full border border-gold" />
            <span className="font-tiro font-bold text-gold text-base whitespace-nowrap">लटियाल माता मंदिर</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="नेविगेशन बंद करें"
            className="p-1.5 rounded-md text-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="px-3 py-4 space-y-1 overflow-y-auto max-h-[calc(100vh-80px)]">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-3 py-2.5 rounded-md text-base font-medium font-mukta border-b border-gold/10 whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gold text-navy-dark font-bold pl-4 border-l-4 border-l-navy-header'
                    : 'text-ivory hover:bg-white/10 hover:text-gold'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
