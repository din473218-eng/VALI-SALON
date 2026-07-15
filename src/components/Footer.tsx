import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Instagram, Facebook, Send, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerServices = [
    'Haircut & Couture Styling',
    'Multi-Dimensional Coloring',
    'Signature Keratin Ritual',
    'The Bride Makeup',
    'Sensory Massage & Spa',
    'Nail Lounge Artistry'
  ];

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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
    <footer id="main-footer" className="bg-[#111111] text-zinc-400 border-t border-gold-400/10 pt-16 pb-8 relative overflow-hidden">
      {/* Golden top gradient trim line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-gold-400/20 flex items-center justify-center bg-zinc-900/50">
                <Sparkles className="w-4.5 h-4.5 text-gold-500" />
              </div>
              <div>
                <span className="font-serif text-xl tracking-[0.2em] text-white font-light">
                  VALI<span className="text-gold-400 font-normal">SALON</span>
                </span>
                <p className="text-[9px] tracking-[0.3em] text-gold-300 uppercase">Luxury Aesthetics</p>
              </div>
            </a>
            
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Bespoke hair design, couture makeup, and sensory wellness rituals housed inside a tranquil sanctuary. Committed to sustainable, non-toxic beauty and absolute personal artistry.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-neutral-800 flex items-center justify-center text-zinc-400 hover:text-gold-400 hover:border-gold-400/30 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-neutral-800 flex items-center justify-center text-zinc-400 hover:text-gold-400 hover:border-gold-400/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 border border-neutral-800 flex items-center justify-center text-zinc-400 hover:text-gold-400 hover:border-gold-400/30 transition-all duration-300"
                aria-label="Pinterest"
              >
                {/* Custom styled P for Pinterest inside circle */}
                <span className="font-serif text-sm font-semibold relative -top-[0.5px]">P</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-white tracking-widest text-xs uppercase font-semibold">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs sm:text-sm text-zinc-400 hover:text-gold-400 transition-colors uppercase tracking-wider font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services Menu (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-white tracking-widest text-xs uppercase font-semibold">
              TREATMENTS
            </h4>
            <ul className="space-y-2.5">
              {footerServices.map((serviceName) => (
                <li key={serviceName}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="text-xs sm:text-sm text-zinc-400 hover:text-gold-400 transition-colors font-light"
                  >
                    {serviceName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h4 className="font-serif text-white tracking-widest text-xs uppercase font-semibold">
                VALI GAZETTE
              </h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Subscribe to receive seasonal lookbooks, luxury skincare advice, and exclusive access to member-only styling weeks.
              </p>
              
              {/* Newsletter form with feedback */}
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-zinc-900 border border-neutral-800 rounded-xl py-3 pl-4 pr-10 text-xs text-white focus:outline-none focus:border-gold-400 placeholder-zinc-500 transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 rounded-lg bg-gold-400 text-white hover:bg-gold-500 flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                
                <AnimatePresence>
                  {isSubscribed && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[10px] text-gold-400 uppercase tracking-widest font-semibold"
                    >
                      ✓ Welcome to the inner circle.
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>

            {/* Quick Contact line */}
            <div className="space-y-1.5 text-xs text-zinc-400 font-light">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>+33 (1) 42 68 53 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <span>prestige@valisalon.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-zinc-500 tracking-wider font-light uppercase text-center sm:text-left">
            © {new Date().getFullYear()} VALI SALON PARIS. ALL RIGHTS RESERVED. ELÉGANCE ABSOLUE.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] text-zinc-500 hover:text-gold-400 transition-colors uppercase tracking-wider font-light">
              Privacy Policy
            </a>
            <span className="text-zinc-800 text-xs">•</span>
            <a href="#" className="text-[10px] text-zinc-500 hover:text-gold-400 transition-colors uppercase tracking-wider font-light">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
