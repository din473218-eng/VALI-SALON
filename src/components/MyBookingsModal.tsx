import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, Trash2, ShieldAlert } from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingRemoved: () => void;
}

export default function MyBookingsModal({ isOpen, onClose, onBookingRemoved }: MyBookingsModalProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);

  // Load bookings from localStorage
  const loadBookings = () => {
    const currentBookingsJson = localStorage.getItem('vali_salon_bookings');
    if (currentBookingsJson) {
      setBookings(JSON.parse(currentBookingsJson));
    } else {
      setBookings([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadBookings();
    }
  }, [isOpen]);

  const handleCancelClick = (bookingId: string) => {
    setBookingToCancel(bookingId);
  };

  const confirmCancellation = () => {
    if (!bookingToCancel) return;

    const updatedBookings = bookings.filter((b) => b.id !== bookingToCancel);
    localStorage.setItem('vali_salon_bookings', JSON.stringify(updatedBookings));
    
    setBookings(updatedBookings);
    setBookingToCancel(null);
    onBookingRemoved(); // Update badge count in header
  };

  const handleScrollToBookingSection = () => {
    onClose();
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
    <AnimatePresence>
      {isOpen && (
        <div id="my-bookings-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-full max-w-xl bg-neutral-950 border border-gold-400/25 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl max-h-[85vh] flex flex-col justify-between"
          >
            {/* Top gold line */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800/60 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full border border-gold-400/20 flex items-center justify-center">
                  <Calendar className="w-4.5 h-4.5 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white font-light">My Saved Appointments</h3>
                  <p className="text-[9px] tracking-widest text-zinc-500 uppercase">Vali Salon Client Portal</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable list content */}
            <div className="flex-grow overflow-y-auto pr-1 space-y-4 max-h-[50vh]">
              {bookings.length === 0 ? (
                /* Empty state */
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4 text-zinc-600">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-white font-light text-base mb-1">No upcoming sessions</h4>
                  <p className="text-xs text-zinc-500 font-light max-w-xs leading-relaxed mb-6">
                    You currently have no scheduled treatments recorded in this browser session.
                  </p>
                  <button
                    onClick={handleScrollToBookingSection}
                    className="bg-gradient-to-r from-gold-500 to-gold-400 text-black text-xs font-semibold tracking-widest px-6 py-2.5 rounded-full shadow"
                  >
                    SCHEDULE TREATMENTS
                  </button>
                </div>
              ) : (
                /* Bookings list */
                bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-5 rounded-xl bg-neutral-900/50 border border-neutral-800/80 hover:border-gold-400/15 transition-colors relative group"
                  >
                    {/* ID badge and Cancel action */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[9px] tracking-widest text-gold-300 font-semibold bg-neutral-950 px-2.5 py-1 rounded border border-gold-400/15">
                          ID: {booking.id}
                        </span>
                      </div>
                      <button
                        onClick={() => handleCancelClick(booking.id)}
                        className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-neutral-950 transition-all focus:outline-none"
                        title="Cancel Appointment"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>

                    {/* Title */}
                    <h4 className="font-serif text-base text-white font-light tracking-wide mb-3">
                      {booking.service}
                    </h4>

                    {/* Meta info columns */}
                    <div className="grid grid-cols-2 gap-4 text-xs text-zinc-400 font-light pt-2.5 border-t border-zinc-800/60">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-400/60" />
                        <span>
                          {new Date(booking.date).toLocaleDateString('en-US', {
                            month: 'short', day: 'numeric', year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold-400/60" />
                        <span>{booking.time}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Actions footer */}
            <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-500 font-light">
              <span>Saved locally in your secure session</span>
              <button
                onClick={onClose}
                className="text-gold-400 hover:text-gold-300 tracking-wider uppercase font-semibold focus:outline-none"
              >
                CLOSE PORTAL
              </button>
            </div>

            {/* Secondary Inner Confirmation modal overlay (prevents accidents) */}
            <AnimatePresence>
              {bookingToCancel && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-40 bg-black/95 flex flex-col items-center justify-center p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-red-400/10 border border-red-500/25 flex items-center justify-center text-red-400 mb-4 animate-pulse">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-white font-light text-lg mb-2">Cancel Appointment?</h4>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm mb-6">
                    Are you absolutely sure you want to release this luxury treatment slot? This action is irreversible.
                  </p>
                  
                  <div className="flex items-center gap-4 w-full max-w-xs">
                    <button
                      onClick={confirmCancellation}
                      className="flex-1 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold tracking-widest py-3 rounded-full cursor-pointer"
                    >
                      CONFIRM CANCEL
                    </button>
                    <button
                      onClick={() => setBookingToCancel(null)}
                      className="flex-1 bg-neutral-900 hover:bg-neutral-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-widest py-3 rounded-full cursor-pointer"
                    >
                      GO BACK
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
