import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare } from 'lucide-react';

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // WhatsApp Inquiry link
  const whatsappUrl = `https://api.whatsapp.com/send?phone=33142685300&text=Hi%20VALI%20SALON%20Paris!%20I%20would%20like%20to%20inquire%20about%20booking%20a%20luxury%20beauty%20or%20styling%20session.`;

  return (
    <div id="floating-actions" className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-black border border-gold-400/30 text-gold-400 flex items-center justify-center hover:bg-neutral-900 hover:border-gold-400 shadow-xl transition-all duration-300 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.a
        id="floating-whatsapp-concierge"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-[0_4px_20px_rgba(16,185,129,0.4)] hover:shadow-[0_6px_25px_rgba(16,185,129,0.6)] hover:scale-105 transition-all duration-300 relative group"
        aria-label="Chat with Vali Salon concierge on WhatsApp"
      >
        {/* Glowing visual effect ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-600 opacity-20 animate-ping group-hover:hidden" />
        
        {/* Custom luxury SVG/Lucide chat representation */}
        <MessageSquare className="w-6 h-6 fill-white text-emerald-600" />
        
        {/* Hover label tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 px-4 py-2 bg-neutral-950 border border-gold-400/20 text-[10px] tracking-widest text-gold-400 font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden sm:inline-block shadow-lg">
          WHATSAPP CONCIERGE
        </span>
      </motion.a>
    </div>
  );
}
