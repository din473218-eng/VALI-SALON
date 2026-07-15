import { motion } from 'motion/react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 bg-white border-y border-beige-200"
    >
      {/* Decorative luxury background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            CLIENT LOVE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            Testimonials of <span className="italic font-normal gold-gradient-text">Gratitude</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto mb-4" />
          <p className="text-sm text-zinc-500 font-light leading-relaxed">
            Discover why our clients return to us session after session. Experience beauty that is more than just surface-deep.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative p-8 rounded-2xl bg-beige-100/50 border border-gold-400/10 hover:border-gold-400/30 hover:shadow-lg transition-all duration-500 flex flex-col justify-between"
            >
              {/* Giant elegant quote icon inside card */}
              <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 group-hover:text-gold-500 transition-all duration-500 pointer-events-none">
                <Quote className="w-16 h-16 text-gold-400" />
              </div>

              <div>
                {/* Stars Indicator */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-gold-500 text-gold-500 group-hover:scale-110 transition-transform"
                      style={{ transitionDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>

                {/* Testimonial Review Content */}
                <p className="text-sm sm:text-base text-zinc-700 font-light leading-relaxed italic mb-8 relative z-10">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Client Profile Section */}
              <div className="flex items-center gap-4 border-t border-zinc-200 pt-6 mt-2">
                {/* Avatar Frame with gold outline */}
                <div className="relative w-12 h-12 rounded-full p-[1px] bg-beige-200 border border-gold-400/25 group-hover:border-gold-400/50 transition-colors">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-dark-lux font-medium text-base tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] tracking-widest text-gold-500 uppercase font-semibold">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
