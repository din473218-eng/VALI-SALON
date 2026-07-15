import { motion } from 'motion/react';
import { Award, Sparkles, ShieldCheck, Gem, HeartHandshake, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data';

export default function WhyChooseUs() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award': return <Award className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      case 'Sparkles': return <Sparkles className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      case 'Gem': return <Gem className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      case 'HeartHandshake': return <HeartHandshake className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      case 'TrendingUp': return <TrendingUp className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
      default: return <Sparkles className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />;
    }
  };

  return (
    <section
      id="why-choose-us"
      className="relative py-24 bg-beige-100 border-b border-beige-200"
    >
      {/* Decorative luxury radial background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(197,160,89,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            WHY VALI SALON
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            The Standard of <span className="italic font-normal gold-gradient-text">Excellence</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto" />
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group p-8 rounded-2xl bg-white border border-gold-400/10 hover:border-gold-400/30 hover:shadow-lg transition-all duration-500"
            >
              {/* Icon Frame */}
              <div className="w-16 h-16 rounded-2xl bg-beige-100 border border-gold-400/20 flex items-center justify-center mb-6 group-hover:bg-gold-400 group-hover:border-gold-400 transition-all duration-500">
                {getIcon(item.iconName)}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-light text-dark-lux mb-3 group-hover:text-gold-600 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-zinc-600 font-light leading-relaxed group-hover:text-zinc-700 transition-colors">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
