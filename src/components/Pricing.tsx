import { motion } from 'motion/react';
import { Calendar, Compass, Sparkles } from 'lucide-react';
import { PRICING_DATA } from '../data';

export default function Pricing() {
  const handleScrollToBooking = () => {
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
      id="pricing"
      className="relative py-24 bg-beige-100 border-b border-beige-200"
    >
      {/* Decorative luxury gold ambient blob */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-gold-300/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            ESTHÉTIQUE MENU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            Signature Pricing <span className="italic font-normal gold-gradient-text">Brochure</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto mb-4" />
          <p className="text-sm text-zinc-500 font-light leading-relaxed">
            Transparent pricing for our most popular bespoke treatments. Connect with us for any fully customized luxury packages.
          </p>
        </div>

        {/* Brochure Columns Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {PRICING_DATA.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="relative p-8 rounded-2xl bg-white border border-gold-400/10 hover:border-gold-400/30 transition-all duration-500 h-full flex flex-col justify-between shadow-sm"
            >
              {/* Gold Top Gilded Accent Ribbon */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2.5 mb-8">
                  <div className="w-8 h-8 rounded-full bg-beige-100 border border-gold-400/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-gold-500" />
                  </div>
                  <h3 className="font-serif text-lg tracking-wide text-gold-500 font-medium">
                    {category.title}
                  </h3>
                </div>

                {/* Service Items List */}
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div key={item.name} className="group">
                      {/* Name & Price with Dot Spacing */}
                      <div className="flex items-end justify-between gap-4 mb-1">
                        <span className="font-serif text-base text-dark-lux font-light tracking-wide group-hover:text-gold-500 transition-colors">
                          {item.name}
                        </span>
                        {/* Dot leader lines */}
                        <div className="flex-grow border-b border-dashed border-zinc-200 group-hover:border-gold-400/20 transition-colors mx-2 relative -top-1" />
                        <span className="font-serif text-gold-500 font-medium whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>

                      {/* Description if present */}
                      {item.description && (
                        <p className="text-xs text-zinc-500 font-light leading-relaxed group-hover:text-zinc-600 transition-colors">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Trigger Button at footer of card */}
              <button
                onClick={handleScrollToBooking}
                className="w-full mt-10 border border-gold-400/20 bg-white hover:bg-gold-400 text-xs tracking-widest text-zinc-600 hover:text-white font-semibold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>BOOK APPOINTMENT</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Dynamic callout banner */}
        <div className="mt-16 bg-white border border-gold-400/10 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-gold-400/30 flex items-center justify-center hidden sm:flex bg-beige-100">
              <Compass className="w-6 h-6 text-gold-500" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-dark-lux font-light mb-1">Need a fully customized package?</h4>
              <p className="text-xs text-zinc-500 font-light">Whether it is for private wedding entourages, high-profile shoots, or complete wellness days, our experts can design it.</p>
            </div>
          </div>
          <button
            onClick={handleScrollToBooking}
            className="w-full md:w-auto bg-gold-400 hover:bg-gold-500 text-white text-xs font-semibold tracking-widest px-6 py-3.5 rounded-full shadow-md shrink-0 cursor-pointer transition-colors"
          >
            CONSULT STYLIST
          </button>
        </div>
      </div>
    </section>
  );
}
