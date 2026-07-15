import { motion } from 'motion/react';
import { Sparkles, Award, Star, ShieldCheck } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years of Elegance', value: '12+', icon: Award },
    { label: 'Happy Clients', value: '15K+', icon: Star },
    { label: 'Expert Stylists', value: '18+', icon: Sparkles },
    { label: 'Safety Approved', value: '100%', icon: ShieldCheck },
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-beige-100 overflow-hidden"
    >
      {/* Decorative luxury gold ambient blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Overlapping Images */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full max-w-[450px] mx-auto lg:mx-0">
              {/* Back background gold frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold-400/30 rounded-2xl pointer-events-none" />

              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl z-10 border border-gold-400/15"
              >
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
                  alt="Vali Salon Styling Experience"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-lux/75 via-dark-lux/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs text-gold-300 font-medium tracking-widest uppercase mb-1">SIGNATURE EXPERIENCE</p>
                  <h4 className="font-serif text-lg text-white">"Pampering is our absolute philosophy."</h4>
                </div>
              </motion.div>

              {/* Overlapping Floating Small Image */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -right-6 -bottom-6 w-[180px] sm:w-[220px] aspect-[4/3] rounded-xl overflow-hidden shadow-lg z-20 border border-gold-400/30 hidden sm:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=500&q=80"
                  alt="Luxury stations"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Text & Stats */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            {/* Tagline */}
            <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase mb-3">
              ABOUT VALI SALON
            </span>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight leading-tight mb-6">
              A Symphony of Luxury, <br />
              <span className="italic font-normal gold-gradient-text">Artistry & Care</span>
            </h2>

            {/* Description Paragraphs */}
            <div className="space-y-4 font-sans text-sm sm:text-base text-zinc-700 font-light leading-relaxed">
              <p>
                Founded on the values of absolute prestige and tailored artistry, <strong>VALI SALON</strong> has become a sanctuary of luxury beauty. We specialize in bespoke hair couture, high-definition makeup, meticulous nail care, and sensory botanical skincare rituals.
              </p>
              <p>
                Our mission is simple: to provide an extraordinary escape from the ordinary. Within our beautifully curated walls, you will experience the utmost levels of client service, delivered by internationally trained stylists using only the world's most premium, non-toxic products.
              </p>
              <p className="text-zinc-500 italic">
                Whether you seek a subtle elegance or a dramatic high-fashion transformation, our specialists curate each treatment to perfect your vision.
              </p>
            </div>

            {/* Stats Block Grid */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="p-4 bg-white border border-gold-400/10 rounded-xl hover:border-gold-400/30 transition-all duration-300 group shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-gold-500 group-hover:scale-110 transition-transform" />
                      <span className="font-serif text-2xl sm:text-3xl font-light text-dark-lux group-hover:text-gold-600">
                        {stat.value}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
