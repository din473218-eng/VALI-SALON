import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import MyBookingsModal from './components/MyBookingsModal';
import { Booking } from './types';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [isBookingsModalOpen, setIsBookingsModalOpen] = useState<boolean>(false);
  const [bookingCount, setBookingCount] = useState<number>(0);

  // Read current bookings count to render badge
  const updateBookingCount = () => {
    const currentBookingsJson = localStorage.getItem('vali_salon_bookings');
    if (currentBookingsJson) {
      try {
        const bookings: Booking[] = JSON.parse(currentBookingsJson);
        setBookingCount(bookings.length);
      } catch (e) {
        setBookingCount(0);
      }
    } else {
      setBookingCount(0);
    }
  };

  useEffect(() => {
    updateBookingCount();
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  const handleClearSelectedService = () => {
    setSelectedService('');
  };

  return (
    <div className="relative font-sans text-dark-lux bg-beige-100 min-h-screen">
      {/* 1. Preloader Screen */}
      <LoadingScreen />

      {/* 2. Sticky Gold Gilded Header */}
      <Header
        onOpenBookings={() => setIsBookingsModalOpen(true)}
        bookingCount={bookingCount}
      />

      {/* 3. Immersive Parallax Hero */}
      <Hero />

      {/* 4. Luxury Brand Philosophy (About) */}
      <About />

      {/* 5. Custom Staggered Treatments Menu (Services) */}
      <Services onSelectService={handleSelectService} />

      {/* 6. High-End Gilded Advantages (Why Choose Us) */}
      <WhyChooseUs />

      {/* 7. Filterable Masonry Portfolio & Lightbox Slider (Gallery) */}
      <Gallery />

      {/* 8. Brochure Style Menu (Pricing) */}
      <Pricing />

      {/* 9. Gilded Gratitude Reviews (Testimonials) */}
      <Testimonials />

      {/* 10. High-Fidelity Booking Scheduler (Booking Form) */}
      <BookingForm
        selectedService={selectedService}
        onBookingAdded={updateBookingCount}
        onClearSelectedService={handleClearSelectedService}
      />

      {/* 11. Place Vendôme Concierge (Contact) */}
      <Contact />

      {/* 12. Elegant Footer & Quick Directories */}
      <Footer />

      {/* 13. Floating Actions (WhatsApp + Scroll-to-Top) */}
      <FloatingButtons />

      {/* 14. Local Live Client Booking Manager Drawer/Modal */}
      <MyBookingsModal
        isOpen={isBookingsModalOpen}
        onClose={() => setIsBookingsModalOpen(false)}
        onBookingRemoved={updateBookingCount}
      />
    </div>
  );
}
