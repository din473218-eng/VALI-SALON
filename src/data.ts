import { Service, WhyChooseUsItem, Testimonial, GalleryItem, PricingCategory } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'haircut-styling',
    title: 'Haircut & Styling',
    category: 'hair',
    description: 'Precision couture haircuts, customized blowouts, and runway-ready styling tailored to your unique facial features and texture.',
    price: 85,
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    iconName: 'Scissors'
  },
  {
    id: 'hair-coloring',
    title: 'Hair Coloring',
    category: 'hair',
    description: 'Expert hand-painted balayage, multi-dimensional highlights, babylights, and luxury full-color transformations using premium nourishing formulas.',
    price: 180,
    duration: '150 min',
    image: 'https://images.unsplash.com/photo-1605497746444-17dbd873c6a5?auto=format&fit=crop&w=800&q=80',
    iconName: 'Palette'
  },
  {
    id: 'hair-treatment',
    title: 'Hair Treatment',
    category: 'hair',
    description: 'Restorative deep-conditioning masks, Olaplex bond repair, scalp detoxes, and moisture infusions designed to restore shine and vitality.',
    price: 95,
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkles'
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    category: 'makeup',
    description: 'Ethereal, long-lasting wedding day makeup. Includes pre-wedding trial, premium lashes, airbrush option, and a customized skin-prep regimen.',
    price: 250,
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkle'
  },
  {
    id: 'party-makeup',
    title: 'Party Makeup',
    category: 'makeup',
    description: 'Glamorous evening looks, smokey eyes, or sleek minimalist makeup using premium cosmetics from Chanel, Dior, and Charlotte Tilbury.',
    price: 110,
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkles'
  },
  {
    id: 'facial-treatments',
    title: 'Facial Treatments',
    category: 'wellness',
    description: 'Anti-aging double-cleanse facials, custom microdermabrasion, lymphatic drainage, and customized collagen-infused mask treatments.',
    price: 125,
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
    iconName: 'Flower'
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    category: 'nails',
    description: 'Nourishing botanical soak, expert cuticle grooming, sugar scrubs, hot stone massage, and professional lacquer application.',
    price: 75,
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkles'
  },
  {
    id: 'eyebrows-threading',
    title: 'Eyebrows & Threading',
    category: 'makeup',
    description: 'High-definition eyebrow shaping, mapping, organic cotton threading, and tinting to perfectly frame and lift your gaze.',
    price: 40,
    duration: '30 min',
    image: 'https://images.unsplash.com/photo-1522337060762-efb37f7822b8?auto=format&fit=crop&w=800&q=80',
    iconName: 'Eye'
  },
  {
    id: 'waxing',
    title: 'Waxing',
    category: 'wellness',
    description: 'Ultra-hygienic premium lavender wax that minimizes irritation, leaving your skin beautifully soft and completely hair-free.',
    price: 60,
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    iconName: 'Heart'
  },
  {
    id: 'nail-art',
    title: 'Nail Art',
    category: 'nails',
    description: 'Couture hand-painted nail designs, chrome finishes, elegant French accents, and high-fashion custom embellishments.',
    price: 90,
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    iconName: 'Star'
  },
  {
    id: 'keratin-treatment',
    title: 'Keratin Treatment',
    category: 'hair',
    description: 'Premium brazilian-style blowout using formaldehyde-free liquid keratin to seal cuticles, eliminate frizz, and provide sleek results.',
    price: 220,
    duration: '120 min',
    image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80',
    iconName: 'Zap'
  },
  {
    id: 'massage-spa',
    title: 'Massage & Spa',
    category: 'wellness',
    description: 'Holistic deep tissue, aromatherapy oil, or Swedish massage. Restores balance, relieves tension, and nurtures mental tranquility.',
    price: 140,
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80',
    iconName: 'Smile'
  }
];

export const WHY_CHOOSE_US_DATA: WhyChooseUsItem[] = [
  {
    id: 'certified-experts',
    title: 'Certified Beauty Experts',
    description: 'Our stylists and aesthetic specialists hold international accreditations and masterclass diplomas from London, Paris, and Milan.',
    iconName: 'Award'
  },
  {
    id: 'premium-products',
    title: 'Premium Products',
    description: 'We exclusively work with ultra-luxury brands such as Oribe, Kérastase, Chanel, and SkinCeuticals to ensure zero damage and long-lasting care.',
    iconName: 'Sparkles'
  },
  {
    id: 'hygienic-environment',
    title: 'Hygienic Environment',
    description: 'We maintain absolute medical-grade sanitization. Every station, comb, and brush is sterilized, and we utilize organic, eco-safe single-use kits.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'affordable-luxury',
    title: 'Affordable Luxury',
    description: 'Indulge in a premium, 5-star customized spa and salon experience designed to be accessible, transparent, and fair in pricing.',
    iconName: 'Gem'
  },
  {
    id: 'personalized-care',
    title: 'Personalized Care',
    description: 'Every appointment begins with a thorough individual consultation to analyze your skin, hair type, and color palette before styling.',
    iconName: 'HeartHandshake'
  },
  {
    id: 'latest-beauty-trends',
    title: 'Latest Beauty Trends',
    description: 'Our team continuously updates their techniques with the latest global runway styles, clean non-toxic methods, and modern aesthetic tools.',
    iconName: 'TrendingUp'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g-1',
    category: 'styling',
    title: 'Couture Blonde Balayage',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-2',
    category: 'makeup',
    title: 'Ethereal Bridal Elegance',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-3',
    category: 'nails',
    title: 'Gold Accent Custom Chrome',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-4',
    category: 'spa',
    title: 'Botanical Face Massage',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-5',
    category: 'interior',
    title: 'Vali Salon Premium Interior',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-6',
    category: 'styling',
    title: 'Sleek Caramel Blowout',
    image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-7',
    category: 'makeup',
    title: 'Luxury Editorial Smokey Glow',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g-8',
    category: 'spa',
    title: 'Sensory Hot Stone Therapy',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    name: 'Alessandra V.',
    role: 'Loyal Client',
    review: 'VALI SALON is absolute perfection. The atmosphere is calm and incredibly luxurious. Alessandra did my blonde balayage and it is the healthiest and most vibrant my hair has ever looked. High-end service from the second you walk in.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't-2',
    name: 'Seraphina K.',
    role: 'Bride',
    review: 'I booked VALI SALON for my wedding day makeup and hair. The trial was flawless, but the wedding day exceeded all expectations! They prepped my skin so meticulously that my makeup lasted all night through tears and dancing. Truly a premium experience.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't-3',
    name: 'Victoria M.',
    role: 'Fashion Designer',
    review: 'As someone who is very particular about aesthetics, I was blown away by the sleek black, beige, and gold interior design of the salon, but more importantly, by the sheer talent. The manicure with gold chrome nail art was magnificent!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const PRICING_DATA: PricingCategory[] = [
  {
    title: 'Hair & Styling Services',
    items: [
      { name: 'Couture Haircut & Blowout', price: '$85+', description: 'Includes relaxing double-wash, custom hair mask, and specialized styling.' },
      { name: 'Luxury Full Balayage', price: '$195+', description: 'Hand-painted premium lightener with personalized gloss/toner treatment.' },
      { name: 'Signature Keratin Treatment', price: '$220+', description: 'Formaldehyde-free smoothing blowout that eliminates frizz for up to 5 months.' },
      { name: 'Kérastase Fusio-Dose Ritual', price: '$65', description: 'Bespoke micro-emulsion scalp & hair fiber booster for instant hair nutrition.' }
    ]
  },
  {
    title: 'Aesthetic Makeup & Lashes',
    items: [
      { name: 'Premium Editorial Makeup', price: '$110', description: 'Perfect for events. Full face couture cosmetic design with silk individual lashes.' },
      { name: 'The Bride Signature Package', price: '$280+', description: 'Includes preview consultation, luxury collagen skin-prep, and bridal touch-up kit.' },
      { name: 'Lash Lift & Brow Lamination Duo', price: '$130', description: 'Saves time! Organic curl infusion with high-definition eyebrow mapping and tinting.' },
      { name: 'HD Eyebrow Thread & Tint', price: '$45', description: 'Flawless shaping using organic thread and vegan-friendly brow tint.' }
    ]
  },
  {
    title: 'Nail Lounge & Skincare',
    items: [
      { name: 'Signature Spa Gel Manicure', price: '$75', description: 'Warm herbal soak, cuticle oil therapy, organic salt exfoliation, and gel application.' },
      { name: 'Gold Chrome Nail Art Set', price: '$95', description: 'Full acrylic extensions or overlay with customized hand-painted luxury detailing.' },
      { name: 'Anti-Aging Hydra-Facial Ritual', price: '$145', description: 'Deep vacuum pore extraction, lymphatic skin massage, and high-purity hyaluronic spray.' },
      { name: 'Holistic Body Massage (75 Min)', price: '$120', description: 'Aromatherapy hot stone treatment targeting deep stress points.' }
    ]
  }
];
