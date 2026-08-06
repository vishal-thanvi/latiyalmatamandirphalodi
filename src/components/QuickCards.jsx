import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, BookOpen, Camera, Video, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

const QuickCards = () => {
  const cards = [
    {
      id: 'aarti',
      title: 'दैनिक दर्शन एवं आरती समय',
      subtitle: 'मंगला, भोग एवं संध्या आरती समय',
      icon: Clock,
      link: '/aarti',
      badge: 'आरती समय'
    },
    {
      id: 'history',
      title: 'मंदिर का पावन इतिहास',
      subtitle: 'विक्रम संवत 1450 से आस्था का केंद्र',
      icon: BookOpen,
      link: '/history',
      badge: 'पौराणिक इतिहास'
    },
    {
      id: 'photos',
      title: 'दिव्य फोटो गैलरी',
      subtitle: 'माँ लटियाल भवानी के HD दर्शन',
      icon: Camera,
      link: '/gallery/photos',
      badge: 'HD दर्शन'
    },
    {
      id: 'videos',
      title: 'वीडियो एवं भजन संग्रह',
      subtitle: 'मंदिर आरती व विशेष उत्सव वीडियो',
      icon: Video,
      link: '/gallery/videos',
      badge: 'वीडियो'
    },
    {
      id: 'events',
      title: 'धार्मिक उत्सव व मेला',
      subtitle: 'नवरात्र, पाटोत्सव एवं आगामी आयोजन',
      icon: Calendar,
      link: '/events',
      badge: 'आयोजन'
    },
    {
      id: 'committee',
      title: 'मंदिर न्यास समिति',
      subtitle: 'गौ-सेवा, व्यवस्था व सामाजिक कार्य',
      icon: ShieldCheck,
      link: '/committee',
      badge: 'न्यास सेवा'
    }
  ];

  return (
    <section className="py-14 bg-ivory bg-temple-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-saffron font-bold text-xs uppercase tracking-widest font-mukta border border-gold/40 px-3 py-1 rounded-full bg-gold/10">
            मुख्य आकर्षण एवं सुविधाएँ
          </span>
          <h2 className="font-tiro text-3xl sm:text-4xl font-bold text-navy-dark mt-2">
            श्री लटियाल धाम की प्रमुख सेवाएँ
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-navy via-gold to-saffron mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Card Grid (Radha Keli Kunj Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const IconComp = card.icon;
            return (
              <Link
                key={card.id}
                to={card.link}
                className="group bg-white rounded-lg border-2 border-gold/30 hover:border-gold shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between transform hover:-translate-y-1.5"
              >
                {/* Top Header of Card */}
                <div className="bg-gradient-to-r from-navy-header to-navy p-4 text-ivory flex items-center justify-between border-b-2 border-gold/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/60 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-tiro font-bold text-gold-light text-base group-hover:text-gold transition-colors">
                      {card.title}
                    </span>
                  </div>
                  <span className="text-[10px] bg-gold text-navy font-bold px-2 py-0.5 rounded font-tiro shadow-sm">
                    {card.badge}
                  </span>
                </div>

                {/* Body Content of Card */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="font-mukta text-sm text-navy-dark/80 font-medium leading-relaxed mb-4">
                    {card.subtitle}
                  </p>

                  <div className="flex items-center text-saffron font-mukta font-bold text-xs group-hover:text-navy transition-colors">
                    <span>विस्तार से देखें</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default QuickCards;
