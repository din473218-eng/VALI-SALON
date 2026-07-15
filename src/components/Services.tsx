import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Palette, Sparkles, Flower, Eye, Heart, Star, Zap, Smile, Clock, DollarSign, Calendar } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'makeup' | 'nails' | 'wellness'>('all');

  const categories = [
    { id: 'all', name: 'ALL SERVICES' },
    { id: 'hair', name: 'HAIR ARTISTRY' },
    { id: 'makeup', name: 'COUTURE MAKEUP' },
    { id: 'nails', name: 'NAIL LOUNGE' },
    { id: 'wellness', name: 'WELLNESS & SPA' },
  ];

  const filteredServices = activeTab === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(service => service.category === activeTab);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Scissors': return <Scissors className="w-5 h-5 text-gold-500" />;
      case 'Palette': return <Palette className="w-5 h-5 text-gold-500" />;
      case 'Sparkle': return <Sparkles className="w-5 h-5 text-gold-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-gold-500" />;
      case 'Flower': return <Flower className="w-5 h-5 text-gold-500" />;
      case 'Eye': return <Eye className="w-5 h-5 text-gold-500" />;
      case 'Heart': return <Heart className="w-5 h-5 text-gold-500" />;
      case 'Star': return <Star className="w-5 h-5 text-gold-500" />;
      case 'Zap': return <Zap className="w-5 h-5 text-gold-500" />;
      case 'Smile': return <Smile className="w-5 h-5 text-gold-500" />;
      default: return <Sparkles className="w-5 h-5 text-gold-500" />;
    }
  };

  const handleBookNow = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const element = document.querySelector('#booking');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="services"
      className="relative py-24 bg-white border-y border-beige-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            OUR TREATMENT MENU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            Bespoke Salon <span className="italic font-normal gold-gradient-text">Services</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto mb-4" />
          <p className="text-sm text-zinc-500 font-light leading-relaxed">
            Every service is tailored precisely to your hair type, skin composition, and personal aesthetics. Discover absolute pampering designed to enhance your natural grace.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-[10px] sm:text-xs tracking-widest font-semibold uppercase transition-all duration-300 border cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-gold-400 text-white border-gold-400 shadow-sm'
                  : 'bg-beige-100 text-zinc-600 border-beige-300 hover:text-dark-lux hover:border-gold-400/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Cards Grid with staggered entry */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex flex-col justify-between bg-beige-100/50 border border-gold-400/10 hover:border-gold-400/30 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-500"
              >
                {/* Image Container with zoom effect */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle vignette gold overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-lux/80 via-dark-lux/10 to-transparent" />

                  {/* Floating Icon Badges */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-gold-400/20 flex items-center justify-center">
                    {getIconComponent(service.iconName)}
                  </div>

                  {/* Price & Duration Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-[10px] tracking-widest font-semibold uppercase text-gold-300 bg-dark-lux/75 backdrop-blur-sm px-2.5 py-1 rounded">
                      {service.duration}
                    </span>
                    <span className="text-xl font-serif font-light text-white flex items-center bg-dark-lux/75 backdrop-blur-sm px-3 py-1 rounded">
                      <span className="text-xs text-gold-400 mr-0.5">$</span>
                      {service.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif text-xl font-light text-dark-lux mb-2 group-hover:text-gold-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed line-clamp-3 mb-6">
                      {service.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleBookNow(service.title)}
                    className="w-full bg-white border border-gold-400/20 text-zinc-700 hover:text-white hover:bg-gold-400 text-[10px] sm:text-xs font-semibold tracking-widest py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>BOOK NOW</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
