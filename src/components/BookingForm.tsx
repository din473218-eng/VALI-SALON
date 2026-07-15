import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, Sparkles, CheckCircle2, ShieldCheck, HeartHandshake, FileText } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { Booking } from '../types';

interface BookingFormProps {
  selectedService: string;
  onBookingAdded: () => void;
  onClearSelectedService: () => void;
}

export default function BookingForm({ selectedService, onBookingAdded, onClearSelectedService }: BookingFormProps) {
  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null);

  // Set selected service from props if chosen from another section
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const servicesList = SERVICES_DATA.map((s) => s.title);

  const availableTimeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.service || !formData.date || !formData.time) {
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API response time
    setTimeout(() => {
      const newBooking: Booking = {
        id: 'VALI-' + Math.floor(Math.random() * 90000 + 10000),
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        date: formData.date,
        time: formData.time,
        message: formData.message,
        status: 'confirmed', // Confirmed directly for prototype convenience
        createdAt: new Date().toISOString()
      };

      // Get current bookings, append new one
      const currentBookingsJson = localStorage.getItem('vali_salon_bookings');
      const currentBookings: Booking[] = currentBookingsJson ? JSON.parse(currentBookingsJson) : [];
      currentBookings.unshift(newBooking);
      localStorage.setItem('vali_salon_bookings', JSON.stringify(currentBookings));

      // Reset Form State
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });

      setLatestBooking(newBooking);
      setIsSubmitting(false);
      setShowSuccessModal(true);
      onBookingAdded(); // Trigger count update
      onClearSelectedService(); // Reset global selection
    }, 1200);
  };

  // Prevent past date selections in HTML5 calendar input
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section
      id="booking"
      className="relative py-24 bg-beige-100 border-b border-beige-200"
    >
      {/* Decorative luxury gold ambient blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-gold-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column (5 cols): Guidelines / Policies Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl bg-white border border-gold-400/10 shadow-sm relative">
            {/* Elegant Background Gold Accent Line */}
            <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-gold-400/50 via-gold-400/10 to-transparent" />

            <div>
              <span className="text-xs text-gold-500 font-semibold tracking-widest uppercase mb-2 block font-sans">
                VALI COUTURE EXPERIENCE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-dark-lux tracking-tight leading-tight mb-4">
                Booking Information & <span className="italic font-normal gold-gradient-text">Policies</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed mb-8">
                Welcome to VALI SALON. To preserve the tranquil luxury of our sanctuary, we kindly request our guests review the following pre-visit guidelines.
              </p>

              {/* Steps/Guidelines */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold-400/25 flex items-center justify-center shrink-0 bg-beige-100">
                    <ShieldCheck className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-serif text-dark-lux font-medium text-sm tracking-wide mb-1">Health & Sanitization</h4>
                    <p className="text-xs text-zinc-600 font-light leading-relaxed">
                      All workstations are fully sanitized before every client. Single-use kits are used for manicures and skincare.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold-400/25 flex items-center justify-center shrink-0 bg-beige-100">
                    <Clock className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-serif text-dark-lux font-medium text-sm tracking-wide mb-1">Arrival Policy</h4>
                    <p className="text-xs text-zinc-600 font-light leading-relaxed">
                      We advise arriving 10 minutes prior to your slot to complete our individual skin and hair consultation card over a selection of organic tea or champagne.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border border-gold-400/25 flex items-center justify-center shrink-0 bg-beige-100">
                    <HeartHandshake className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-serif text-dark-lux font-medium text-sm tracking-wide mb-1">Cancellation Policy</h4>
                    <p className="text-xs text-zinc-600 font-light leading-relaxed">
                      Should you need to reschedule or cancel your session, please kindly inform us at least 24 hours in advance to avoid a service holding fee.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote of luxury */}
            <div className="mt-12 p-4 bg-beige-100/50 border border-gold-400/10 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <Sparkles className="w-12 h-12 text-gold-500" />
              </div>
              <p className="text-xs text-gold-500 italic font-serif leading-relaxed">
                "Beauty is the ultimate expression of inner peace. Let us elevate yours."
              </p>
              <span className="text-[9px] tracking-widest uppercase text-zinc-500 font-bold block mt-2">— VALI Creative Director</span>
            </div>
          </div>

          {/* Right Column (7 cols): Booking Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-gold-400/10 shadow-sm relative">
            <h3 className="font-serif text-xl sm:text-2xl text-dark-lux font-light tracking-wide mb-2">
              Schedule Your Session
            </h3>
            <p className="text-xs text-zinc-500 font-light mb-8">
              Fill out the form below to secure your luxury styling or spa treatment.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              {/* Name field */}
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <User className="w-4 h-4 text-gold-500" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Elizabeth Sterling"
                    className="w-full bg-beige-100 text-dark-lux placeholder-zinc-400 text-sm py-3.5 pl-11 pr-4 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Email & Phone side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                      <Phone className="w-4 h-4 text-gold-500" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 (555) 019-2834"
                      className="w-full bg-beige-100 text-dark-lux placeholder-zinc-400 text-sm py-3.5 pl-11 pr-4 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                      <Mail className="w-4 h-4 text-gold-500" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. elizabeth@luxury.com"
                      className="w-full bg-beige-100 text-dark-lux placeholder-zinc-400 text-sm py-3.5 pl-11 pr-4 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Service Selection Dropdown */}
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                  Select Beauty Service
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <Sparkles className="w-4 h-4 text-gold-500" />
                  </span>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-beige-100 text-dark-lux text-sm py-3.5 pl-11 pr-10 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300 appearance-none"
                  >
                    <option value="" disabled className="text-zinc-400">Choose a treatments service...</option>
                    {servicesList.map((serviceName) => (
                      <option key={serviceName} value={serviceName} className="text-dark-lux bg-white">
                        {serviceName}
                      </option>
                    ))}
                  </select>
                  {/* Custom Arrow */}
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-zinc-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Preferred Date & Preferred Time side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                      <Calendar className="w-4 h-4 text-gold-500" />
                    </span>
                    <input
                      type="date"
                      name="date"
                      required
                      min={getTodayDateString()}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-beige-100 text-dark-lux text-sm py-3.5 pl-11 pr-4 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                      <Clock className="w-4 h-4 text-gold-500" />
                    </span>
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-beige-100 text-dark-lux text-sm py-3.5 pl-11 pr-10 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300 appearance-none"
                    >
                      <option value="" disabled className="text-zinc-400">Select a time slot...</option>
                      {availableTimeSlots.map((slot) => (
                        <option key={slot} value={slot} className="text-dark-lux bg-white">
                          {slot}
                        </option>
                      ))}
                    </select>
                    {/* Custom Arrow */}
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-zinc-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message field */}
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">
                  Special Instructions or Message <span className="text-[10px] text-zinc-400 lowercase tracking-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <span className="absolute top-3.5 left-3.5 pointer-events-none">
                    <MessageSquare className="w-4 h-4 text-gold-500" />
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please specify any hair conditions, makeup themes, skin allergies, or stylist preferences..."
                    className="w-full bg-beige-100 text-dark-lux placeholder-zinc-400 text-sm py-3.5 pl-11 pr-4 rounded-xl border border-beige-300 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="book-appointment-submit-btn"
                disabled={isSubmitting}
                className="w-full bg-gold-400 hover:bg-gold-500 text-white text-xs font-semibold tracking-widest py-4 rounded-xl shadow-sm disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>TRANSMITTING DETAILS...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4 animate-pulse" />
                    <span>BOOK APPOINTMENT</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Animation Modal Overlay */}
      <AnimatePresence>
        {showSuccessModal && latestBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="booking-success-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="w-full max-w-lg bg-white border border-gold-400/20 rounded-3xl p-8 relative overflow-hidden shadow-2xl text-center"
            >
              {/* Gold Top Gilded Accent */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

              {/* Success Icon */}
              <div className="w-16 h-16 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-gold-500 animate-bounce" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl text-dark-lux font-light mb-2">
                Appointment Scheduled!
              </h3>
              <p className="text-xs text-gold-600 tracking-widest uppercase mb-6 font-semibold">
                CONFIRMATION ID: {latestBooking.id}
              </p>

              {/* Booking Summary Box */}
              <div className="bg-beige-100 border border-beige-200 rounded-xl p-5 text-left space-y-3 mb-6">
                <div className="flex justify-between border-b border-zinc-200 pb-2">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">Client</span>
                  <span className="text-xs text-dark-lux font-medium">{latestBooking.name}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 pb-2">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">Treatment</span>
                  <span className="text-xs text-gold-600 font-semibold">{latestBooking.service}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-200 pb-2">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">Date</span>
                  <span className="text-xs text-dark-lux font-medium">
                    {new Date(latestBooking.date).toLocaleDateString('en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">Time Slot</span>
                  <span className="text-xs text-dark-lux font-medium">{latestBooking.time}</span>
                </div>
              </div>

              {/* Explainer instructions */}
              <p className="text-xs text-zinc-600 font-light leading-relaxed mb-6">
                Your luxury booking has been locked. An automatic invitation has been sent to <span className="text-dark-lux font-medium">{latestBooking.email}</span>. A luxury stylist from VALI SALON will call you shortly on <span className="text-dark-lux font-medium">{latestBooking.phone}</span> to finalize your custom preferences.
              </p>

              {/* Action Close */}
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-gold-400 hover:bg-gold-500 text-white text-xs font-semibold tracking-widest py-3 rounded-full shadow-md transition-colors cursor-pointer"
              >
                RETURN TO SALON
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
