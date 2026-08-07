import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Landmark, QrCode, AlertCircle, HeartHandshake, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import Diya from '../components/Diya';
import GoldParticles from '../components/GoldParticles';
import { getAssetUrl } from '../utils/assetPath';

const Contact = () => {
  const [contactInfo, setContactInfo] = useState(null);
  const [formState, setFormState] = useState({ name: '', phone: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    fetch(getAssetUrl('/assets/data/contact.json'))
      .then((res) => res.json())
      .then((data) => setContactInfo(data))
      .catch((err) => console.error('Error loading contact info:', err));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.phone) return;
    setFormSubmitted(true);
    setFormState({ name: '', phone: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  if (!contactInfo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
        <Diya className="w-16 h-16 animate-pulse" />
      </div>
    );
  }

  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "name": "श्री लटियाल माता मंदिर फलोदी",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "किला रोड, मुख्य बाजार",
          "addressLocality": "फलोदी",
          "addressRegion": "राजस्थान",
          "postalCode": "342301",
          "addressCountry": "IN"
        },
        "telephone": "+91-2928-222123"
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
            "name": "संपर्क एवं दान (Contact)",
            "item": "https://vishal-thanvi.github.io/latiyalmatamandirphalodi/contact"
          }
        ]
      }
    ]
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen relative bg-temple-pattern pb-20">
      <SEO
        title="संपर्क सूत्र एवं दान सहयोग | श्री लटियाल माता मंदिर फलोदी"
        description="श्री लटियाल माता मंदिर फलोदी का आधिकारिक पता, फोन नंबर, मानचित्र दिशा-निर्देश एवं बैंक खाता विवरण (दान राशि 80G कर मुक्त)।"
        canonical="/contact"
        schema={contactSchema}
      />
      
      {/* Header */}
      <div className="bg-maroon-dark text-ivory py-16 relative overflow-hidden text-center rajasthani-border-bottom border-b-8 border-gold">
        <GoldParticles />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-3">
            <Diya className="w-12 h-12" />
          </div>
          <h1 className="font-tiro text-3xl sm:text-5xl font-bold text-gold-light">
            संपर्क एवं सहयोग (Contact & Donation)
          </h1>
          <p className="font-mukta text-sandstone text-base mt-2">
            श्री लटियाल माता मंदिर न्यास से संपर्क करें अथवा सेवा कार्यों में दान सहयोग प्रदान करें
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 text-left">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Form & Info */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Contact Details Card */}
            <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm space-y-6">
              <h2 className="font-tiro text-2xl font-bold text-maroon flex items-center gap-2">
                <MapPin className="w-6 h-6 text-saffron shrink-0" />
                संपर्क विवरण
              </h2>
              <div className="w-16 h-0.5 bg-gold"></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mukta text-sm text-maroon-dark/85">
                <div className="space-y-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-maroon">मंदिर का पता:</h3>
                      <p className="text-xs text-maroon-dark/75 mt-1">{contactInfo.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-maroon">दूरभाष (Phone):</h3>
                      <p className="text-xs text-maroon-dark/75 mt-1">{contactInfo.phone}, {contactInfo.mobile}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-maroon">ईमेल (Email):</h3>
                      <p className="text-xs text-maroon-dark/75 mt-1">{contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-maroon">दर्शन समय:</h3>
                      <div className="text-xs text-maroon-dark/75 mt-1 space-y-0.5">
                        <p>ग्रीष्मकाल: {contactInfo.openingHours.summer}</p>
                        <p>शीतकाल: {contactInfo.openingHours.winter}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="bg-white rounded-2xl border border-gold/15 overflow-hidden shadow-sm h-80">
              <iframe
                title="Latiyal Mata Mandir Map"
                src={contactInfo.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Interactive Form */}
            <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm">
              <h2 className="font-tiro text-2xl font-bold text-maroon mb-2">
                हमसे संपर्क करें (Quick Inquiry)
              </h2>
              <div className="w-16 h-0.5 bg-gold mb-6"></div>

              {formSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold">संदेश सफलतापूर्वक भेजा गया!</h3>
                    <p className="text-xs text-green-700 mt-1 font-mukta">
                      हम आपके संदेश की समीक्षा करेंगे और शीघ्र ही आपसे संपर्क करेंगे। जय माँ लटियाल भवानी।
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-mukta text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-maroon font-bold mb-1.5">आपका नाम *</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="नाम दर्ज करें"
                        className="w-full border border-gold/20 rounded-lg px-3 py-2 bg-ivory/30 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-maroon font-bold mb-1.5">मोबाइल नंबर *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="मोबाइल नंबर दर्ज करें"
                        className="w-full border border-gold/20 rounded-lg px-3 py-2 bg-ivory/30 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-maroon font-bold mb-1.5">ईमेल (वैकल्पिक)</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="ईमेल दर्ज करें"
                      className="w-full border border-gold/20 rounded-lg px-3 py-2 bg-ivory/30 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-maroon font-bold mb-1.5">संदेश/प्रार्थना</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="अपना संदेश यहाँ लिखें"
                      className="w-full border border-gold/20 rounded-lg px-3 py-2 bg-ivory/30 focus:outline-none focus:border-saffron resize-none focus:ring-2 focus:ring-gold"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    aria-label="संदेश जमा करें"
                    className="btn-gold-glow px-6 py-2.5 bg-maroon-dark text-white rounded-lg font-bold shadow-md hover:bg-maroon transition-all focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    संदेश भेजें
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Right Column: Donation details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Donation Card */}
            <div className="bg-maroon-dark text-ivory p-6 rounded-2xl border border-gold/30 shadow-lg relative overflow-hidden">
              <GoldParticles />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="w-8 h-8 text-gold-light shrink-0" />
                  <h2 className="font-tiro text-2xl font-bold text-gold-light">
                    {contactInfo.donation.title}
                  </h2>
                </div>
                <div className="w-16 h-0.5 bg-saffron"></div>

                <p className="font-mukta text-xs text-ivory/85 leading-relaxed text-justify">
                  {contactInfo.donation.description}
                </p>

                {/* Bank Account Details */}
                <div className="bg-black/35 border border-gold/30 p-4 rounded-xl font-mukta space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-gold-light font-bold">
                    <Landmark className="w-4 h-4 text-saffron shrink-0" />
                    <span>{contactInfo.donation.bankName}</span>
                  </div>
                  <div className="w-full h-px bg-gold/20"></div>
                  
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-ivory/60 font-semibold">खाता धारक:</span>
                    <span className="col-span-2 text-gold-light font-bold text-right">{contactInfo.donation.accountName}</span>

                    <span className="text-ivory/60 font-semibold">खाता संख्या:</span>
                    <span className="col-span-2 text-gold-light font-bold text-right tracking-wider">{contactInfo.donation.accountNumber}</span>

                    <span className="text-ivory/60 font-semibold">IFSC कोड:</span>
                    <span className="col-span-2 text-gold-light font-bold text-right tracking-wider">{contactInfo.donation.ifscCode}</span>

                    <span className="text-ivory/60 font-semibold">शाखा:</span>
                    <span className="col-span-2 text-gold-light font-bold text-right">{contactInfo.donation.branchName}</span>
                  </div>
                </div>

                {/* QR Code Placeholder Card */}
                <div className="bg-white text-maroon p-5 rounded-xl border border-gold/30 text-center space-y-4">
                  <div className="flex items-center justify-center gap-1.5 text-maroon font-bold text-sm font-mukta">
                    <QrCode className="w-5 h-5 text-saffron" />
                    <span>यूपीआई (UPI) स्कैन भुगतान</span>
                  </div>
                  
                  {/* Mock QR image */}
                  <div className="relative w-44 h-44 bg-ivory border-2 border-gold/30 rounded-lg mx-auto flex items-center justify-center p-2 shadow-inner">
                    <img
                      src={getAssetUrl(contactInfo.donation.qrPlaceholder)}
                      alt="Donation UPI QR Code"
                      loading="lazy"
                      width="160"
                      height="160"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="font-mukta text-xs text-maroon-dark/70 font-semibold leading-relaxed">
                    क्यूआर कोड स्कैन करके सीधे बैंक खाते में सुरक्षित दान भेजें।
                  </p>
                </div>

                <div className="flex items-start gap-2 text-xs text-gold-light bg-black/20 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                  <span className="font-mukta leading-relaxed text-justify">
                    कर छूट प्राप्त करने के लिए कृपया दान जमा करने के पश्चात दान की रसीद अथवा स्क्रीनशॉट मंदिर कार्यालय में प्रस्तुत करें या ईमेल करें।
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;
