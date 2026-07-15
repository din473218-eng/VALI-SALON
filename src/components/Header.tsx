import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

interface HeaderProps {
  onOpenBookings: () => void;
  bookingCount: number;
}

export default function Header({ onOpenBookings, bookingCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-dark-lux/95 backdrop-blur-md border-b border-gold-400/15 py-3.5 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center group-hover:border-gold-400 transition-colors bg-dark-lux/40">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-white font-light group-hover:text-gold-300 transition-colors">
                VALI<span className="text-gold-400 ml-1 font-normal">SALON</span>
              </span>
              <p className="text-[9px] tracking-[0.3em] text-gold-300/80 uppercase font-light">
                Luxury Aesthetics
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs tracking-widest text-zinc-300 hover:text-gold-400 uppercase font-medium transition-colors relative py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            {bookingCount > 0 && (
              <button
                id="view-local-bookings-btn"
                onClick={onOpenBookings}
                className="relative flex items-center gap-2 bg-dark-lux border border-gold-400/30 text-xs tracking-widest text-gold-400 px-4 py-2.5 rounded-full hover:bg-neutral-900 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>MY APPOINTMENTS</span>
                <span className="absolute -top-1.5 -right-1.5 bg-gold-400 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {bookingCount}
                </span>
              </button>
            )}

            <a
              id="header-cta-book-btn"
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              className="bg-gold-400 hover:bg-gold-500 text-white text-xs font-semibold tracking-widest px-6 py-3 rounded-full shadow-[0_4px_14px_rgba(197,160,89,0.25)] hover:shadow-[0_6px_20px_rgba(197,160,89,0.4)] transition-all duration-300"
            >
              BOOK NOW
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            {bookingCount > 0 && (
              <button
                onClick={onOpenBookings}
                className="relative p-2 bg-neutral-900 border border-gold-400/20 rounded-full text-gold-400"
              >
                <Calendar className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-gold-400 text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {bookingCount}
                </span>
              </button>
            )}

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-gold-400 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-30 lg:hidden"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-neutral-950 border-l border-gold-400/15 z-40 p-8 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-8 border-b border-zinc-800/60">
                  <span className="font-serif text-lg tracking-widest text-white">
                    VALI<span className="text-gold-400"> SALON</span>
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-zinc-400 hover:text-gold-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 mt-10">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="font-sans text-sm tracking-widest text-zinc-300 hover:text-gold-400 uppercase font-medium py-2 transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-4">
                {bookingCount > 0 && (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenBookings();
                    }}
                    className="flex items-center justify-center gap-2 bg-neutral-900 border border-gold-400/25 text-xs tracking-widest text-gold-400 py-3 rounded-full"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>VIEW {bookingCount} APPOINTMENTS</span>
                  </button>
                )}

                <a
                  href="#booking"
                  onClick={(e) => handleLinkClick(e, '#booking')}
                  className="bg-gold-400 text-white text-center text-xs font-semibold tracking-widest py-3.5 rounded-full shadow-lg hover:bg-gold-500 transition-colors"
                >
                  BOOK AN APPOINTMENT
                </a>
                <p className="text-center text-[10px] text-zinc-500 uppercase tracking-widest">
                  Mon - Sun: 9:00 AM - 8:00 PM
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
