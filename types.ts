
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
  priceUsd: string;
  priceCop: string;
}

export interface Project {
  id: string;
  name: string;
  url: string;
  category: string;
  image: string;
  description?: string;
  techStack?: string[];
  stats?: { label: string; value: string }[];
}

export interface CatalogItem {
  id: string;
  category: string;
  title: string;
  description: string;
  priceUsd: string;
  priceCop: string;
  originalPriceUsd?: string;
  discountTag?: string;
  image: string;
  features: string[];
  accent: string;
  templateType: 'Ecommerce' | 'AI Bot' | 'Dashboard' | 'Protocol' | 'Web App' | 'SaaS' | 'SEO';
}

export interface Invoice {
  id: string;
  orderId: string;
  clientName: string;
  clientEmail: string;
  productName: string;
  amount: string;
  amountUsd: string;
  amountCop: string;
  paymentMethod: string;
  date: string;
  status: 'Paid' | 'Pending' | 'Cancelled';
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface PaymentConfig {
  nequiKey: string;
  paypalLink: string;
  binanceId: string;
  nubankAccount: string;
  stripeKey: string;
  mercadopagoLink: string;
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

export type AppView = 'landing' | 'dashboard' | 'module' | 'invoice' | 'shop';

export interface ModuleData {
  type: 'service' | 'project' | 'product';
  id: string;
  title: string;
  content: string;
  image: string;
  priceUsd?: string;
  priceCop?: string;
  originalPriceUsd?: string;
  details?: string[];
  link?: string;
}

export interface SiteConfig {
  siteTitle: string;
  heroText: string;
  accentColor: string;
  brandName: string;
  footerText: string;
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
  historyYears: string;
  projectImage: string;
  paymentMethod: string;
  verifiedAmountUsd: string;
  verifiedAmountCop: string;
}

// Added missing DesignService interface
export interface DesignService {
  title: string;
  category: string;
  image: string;
  tags: string[];
}
