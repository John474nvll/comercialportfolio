
export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  techStack: string[];
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  year: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  tag: string;
  title: string;
  desc: string;
  color: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
  accent: string;
  image: string;
}

export interface Project {
  id: string;
  name: string;
  url: string;
  category: string;
  image: string;
  description?: string;
  stats?: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
  country: string;
  flagUrl: string;
}

export interface PaymentConfig {
  nequiKey: string;
  paypalLink: string;
  binanceId: string;
  nubankAccount: string;
  stripeKey: string;
  mercadopagoLink: string;
}

export interface SiteConfig {
  siteTitle: string;
  heroText: string;
  accentColor: string;
  brandName: string;
  footerText: string;
}

export interface SubPage {
  id: string;
  slug: string;
  title: string;
  sections: {
    type: 'hero' | 'text' | 'image' | 'services' | 'contact';
    content: any;
  }[];
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export interface SocialPost {
  id: string;
  platform: 'Instagram' | 'LinkedIn' | 'X';
  content: string;
  status: 'Draft' | 'Published';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin';
  avatar?: string;
  company?: string;
  lastLogin?: string;
}

export interface Order {
  id: string;
  clientName: string;
  service: string;
  budget: string;
  priority: 'Alta' | 'Media' | 'Baja';
  objective: string;
  date: string;
  status: 'Lead' | 'Cotizado' | 'Facturado' | 'Finalizado';
}

export type AppView = 'landing' | 'dashboard' | 'module' | 'subpage';

export interface ModuleData {
  type: 'service' | 'project';
  id: string;
  title: string;
  content: string;
  image: string;
  details?: string[];
  link?: string;
}

// Added missing DesignService interface used in components/Design.tsx
export interface DesignService {
  title: string;
  category: string;
  image: string;
  tags: string[];
}
