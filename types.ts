
export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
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

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
  origin: string;
}

export interface Transaction {
  id: string;
  clientName: string;
  clientEmail: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed' | 'processing';
  services: string[];
  method: string;
  taxId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin';
  avatar?: string;
  lastLogin?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  details: string;
  icon: string;
  link?: string;
  type: 'fiat' | 'crypto' | 'local';
}

export interface DesignService {
  title: string;
  category: string;
  image: string;
  tags: string[];
}
