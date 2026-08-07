import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Compass, ShieldCheck, HeartHandshake } from 'lucide-react';
import Diya from './Diya';
import { getAssetUrl } from '../utils/assetPath';

const logoSrc = getAssetUrl("/assets/logo/logo.svg");

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-ivory relative z-10 border-t-4 border-gold shadow-2xl">
      {/* Decorative Top Gold & Navy Bar */}
      <div className="h-1 bg-gradient-to-r from-gold via-saffron to-gold"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand/Logo Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white/10 rounded-full p-0.5 border-2 border-gold shadow-md shrink-0">
                <img src={logoSrc} alt="Latiyal Mata Mandir" className="w-full h-full object-contain rounded-full" />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="font-tiro text-xl font-bold text-gold-bright">श्री लटियाल माता मंदिर</h3>
                <span className="font-mukta text-xs text-sandstone font-medium">फलोदी, राजस्थान (भारत)</span>
              </div>
            </div>
            <p className="font-mukta text-sm text-ivory/90 leading-relaxed">
              खेजड़लेरी राय भवानी लटियाल माता बिस्सा (पुष्करणा ब्राह्मण) समाज की कुलदेवी हैं। यह ऐतिहासिक देवालय भक्तों की अगाध श्रद्धा और आध्यात्मिक ऊर्जा का पावन केंद्र है।
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3 pt-1">
              <Diya className="w-9 h-9" />
              <span className="font-tiro text-sm text-gold font-bold">॥ जय माँ लटियाल भवानी ॥</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-tiro text-lg font-bold text-gold-bright border-b-2 border-gold/40 pb-1.5 mb-4 w-fit">
              त्वरित लिंक (Quick Links)
            </h4>
            <ul className="space-y-2 font-mukta text-sm w-full">
              <li>
                <Link to="/about" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> मंदिर परिचय व महिमा
                </Link>
              </li>
              <li>
                <Link to="/history" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> पौराणिक इतिहास
                </Link>
              </li>
              <li>
                <Link to="/aarti" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> नित्य आरती समय व स्तुति
                </Link>
              </li>
              <li>
                <Link to="/gallery/photos" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> दिव्य फोटो गैलरी
                </Link>
              </li>
              <li>
                <Link to="/gallery/videos" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> वीडियो संग्रह व भजन
                </Link>
              </li>
              <li>
                <Link to="/gallery/documents" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> आरती एवं शक्ति भक्ति पाठ (PDF)
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-ivory/90 hover:text-gold-bright transition-colors flex items-center justify-center md:justify-start gap-2 py-0.5">
                  <Compass className="w-3.5 h-3.5 text-saffron shrink-0" /> उत्सव एवं आगामी कार्यक्रम
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-tiro text-lg font-bold text-gold-bright border-b-2 border-gold/40 pb-1.5 mb-4 w-fit">
              संपर्क सूत्र (Contact Info)
            </h4>
            <ul className="space-y-3 font-mukta text-sm text-ivory/90">
              <li className="flex items-start justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-ivory/90">किला रोड, मुख्य बाजार, फलोदी, राजस्थान - 342301</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span className="text-ivory/90">+91 2928 222123, +91 94141 85000</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="text-ivory/90">info@shrilatiyalmatamandir.org</span>
              </li>
            </ul>
          </div>

          {/* Trust Info & Legal */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <h4 className="font-tiro text-lg font-bold text-gold-bright border-b-2 border-gold/40 pb-1.5 mb-4 w-fit">
              श्री लटियाल माता मंदिर न्यास
            </h4>
            <p className="font-mukta text-xs text-ivory/90 leading-relaxed">
              मंदिर विकास, गौशाला संचालन, निःशुल्क भोजन व्यवस्था तथा जनहित कार्यों हेतु दान राशि आयकर अधिनियम की धारा 80G के अंतर्गत कर मुक्त है।
            </p>
            <div className="flex items-center gap-2 border border-gold/40 bg-navy p-2.5 rounded-md text-xs text-gold-bright w-full justify-center md:justify-start shadow-inner">
              <ShieldCheck className="w-5 h-5 text-saffron shrink-0" />
              <span className="font-tiro">पंजीकृत देवस्थान विभाग राजस्थान सरकार</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/80 font-mukta gap-4">
          <p>© {currentYear} श्री लटियाल माता मंदिर न्यास, फलोदी (राजस्थान)। सर्वाधिकार सुरक्षित।</p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="text-ivory/90 hover:text-gold-bright transition-colors font-bold">दान करें (Donate)</Link>
            <span className="text-gold/50">•</span>
            <Link to="/committee" className="text-ivory/90 hover:text-gold-bright transition-colors">न्यास समिति</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

