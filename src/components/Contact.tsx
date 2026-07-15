import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Calendar, Compass, ExternalLink } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: MapPin,
      title: 'Our Sanctuary',
      value: '18 Place Vendôme, 75001 Paris, France',
      actionText: 'Get Directions',
      actionHref: 'https://maps.google.com/?q=18+Place+Vendome+75001+Paris+France',
    },
    {
      icon: Phone,
      title: 'Reservations & Concierge',
      value: '+33 (1) 42 68 53 00',
      actionText: 'Call Salon',
      actionHref: 'tel:+33142685300',
    },
    {
      icon: Mail,
      title: 'Prestige Inquiries',
      value: 'prestige@valisalon.com',
      actionText: 'Send Email',
      actionHref: 'mailto:prestige@valisalon.com',
    },
    {
      icon: Clock,
      title: 'Hours of Pampering',
      value: 'Mon - Sun: 09:00 AM - 08:00 PM',
      extra: 'Including select bank holidays',
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 bg-white border-t border-beige-200"
    >
      {/* Decorative luxury background glow */}
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-gold-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            FIND VALI SALON
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            Connect With <span className="italic font-normal gold-gradient-text">Our Stylists</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto" />
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column (5 cols): Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-dark-lux font-light tracking-wide mb-2">
                Prestige Contact Details
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-light leading-relaxed mb-8">
                Connect with our concierge or visit our Place Vendôme flagship. Standard appointments can be locked via our online scheduler, while private salon buyout reservations should be negotiated directly over phone.
              </p>

              {/* Direct Details Card Items */}
              <div className="space-y-6">
                {contactDetails.map((detail, idx) => {
                  const Icon = detail.icon;
                  return (
                    <motion.div
                      key={detail.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="flex gap-4 p-4 rounded-xl bg-beige-100/50 border border-gold-400/10 hover:border-gold-400/30 transition-all duration-300 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-full border border-gold-400/20 flex items-center justify-center shrink-0 bg-white">
                        <Icon className="w-4 h-4 text-gold-500" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-1">
                          {detail.title}
                        </h4>
                        <p className="text-sm text-dark-lux font-light tracking-wide mb-1.5">
                          {detail.value}
                        </p>
                        {detail.actionHref && (
                          <a
                            href={detail.actionHref}
                            target={detail.actionHref.startsWith('http') ? '_blank' : '_self'}
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-600 hover:text-gold-700 tracking-wider uppercase transition-colors"
                          >
                            <span>{detail.actionText}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {detail.extra && (
                          <p className="text-[11px] text-zinc-500 font-light">
                            {detail.extra}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Map Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden border border-gold-400/10 hover:border-gold-400/30 transition-all duration-500 bg-beige-100 aspect-[16/10] min-h-[300px] sm:min-h-[400px] shadow-sm relative"
          >
            {/* Embedded France Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2372545899665!2d2.3271790772412883!3d48.868032771333465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3dbbd59265%3A0x63d04d7e96b677a2!2sPl.%20Vend%C3%B4me%2C%2075001%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(15%) contrast(100%) brightness(100%)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vali Salon Place Vendome Paris map locator"
            />
            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-gold-400/20 px-4 py-2.5 rounded-lg flex items-center gap-2 pointer-events-none shadow-sm">
              <Compass className="w-4 h-4 text-gold-500 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-[10px] tracking-widest text-dark-lux uppercase font-bold">PLACE VENDÔME Sanctuary</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
