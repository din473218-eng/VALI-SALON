import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Clock } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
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
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-16"
    >
      {/* Background Image with zoom-in and soft dark gold overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80')`,
          }}
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/80 via-transparent to-[#0d0d0d]/40" />
      </div>

      {/* Floating Sparkles in the background */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 bg-gold-400 rounded-full blur-[1px] opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-gold-300 rounded-full blur-[2px] opacity-30 animate-pulse" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-1/2 right-10 w-2.5 h-2.5 bg-gold-400 rounded-full blur-[1.5px] opacity-25 animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Floating Luxury Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-2 bg-black/65 border border-gold-400/35 backdrop-blur-md px-4 py-2 rounded-full mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-100 font-semibold">
            VALI SALON • PARIS • MILAN • NEW YORK
          </span>
        </motion.div>

        {/* Brand Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <h2 className="text-sm sm:text-base tracking-[0.4em] uppercase text-gold-300 font-light mb-2">
            WELCOME TO VALI SALON
          </h2>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight text-white leading-none">
            Luxury Beauty <br />
            <span className="italic font-normal font-serif gold-gradient-text">Experience</span>
          </h1>
        </motion.div>

        {/* Description Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="text-sm sm:text-base md:text-lg text-zinc-300 font-light max-w-2xl leading-relaxed tracking-wide mb-10"
        >
          Professional hair, beauty, skincare, and styling services designed specifically to celebrate your individuality, helping you look and feel your absolute best.
        </motion.p>

        {/* Buttons Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full justify-center"
        >
          <button
            onClick={(e) => handleScrollTo(e, '#booking')}
            className="w-full sm:w-auto bg-gold-400 hover:bg-gold-500 text-white text-xs font-semibold tracking-widest px-8 py-4 rounded-full shadow-[0_5px_20px_rgba(197,160,89,0.35)] hover:shadow-[0_8px_25px_rgba(197,160,89,0.5)] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group"
          >
            <span>BOOK APPOINTMENT</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={(e) => handleScrollTo(e, '#services')}
            className="w-full sm:w-auto bg-neutral-950/70 hover:bg-neutral-900 border border-gold-400/30 text-white text-xs font-semibold tracking-widest px-8 py-4 rounded-full backdrop-blur-sm hover:border-gold-400 transition-all duration-300 cursor-pointer"
          >
            VIEW SERVICES
          </button>
        </motion.div>

        {/* Quick Hour Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 flex items-center gap-6 text-[10px] sm:text-xs tracking-widest uppercase text-gold-200/90"
        >
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span>Open Daily: 9:00 AM - 8:00 PM</span>
          </div>
          <span className="text-zinc-600">|</span>
          <span>Walk-ins Welcome (Subject to availability)</span>
        </motion.div>
      </div>

      {/* Decorative luxury bottom border fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-beige-100 to-transparent pointer-events-none" />
    </section>
  );
}
