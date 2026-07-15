export interface Service {
  id: string;
  title: string;
  category: 'hair' | 'makeup' | 'nails' | 'wellness';
  description: string;
  price: number;
  duration: string;
  image: string;
  iconName: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  image: string;
}

export interface GalleryItem {
  id: string;
  category: 'styling' | 'makeup' | 'nails' | 'spa' | 'interior';
  title: string;
  image: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface PricingCategory {
  title: string;
  items: {
    name: string;
    price: string;
    description?: string;
  }[];
}
