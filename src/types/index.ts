export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  formattedPrice: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to select icons
}
