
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
}

export interface Transaction {
  id: string;
  clientName: string;
  clientEmail: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  services: string[];
  method: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin';
  avatar?: string;
}

// Added to fix error in components/Payments.tsx: Module '"../types"' has no exported member 'PaymentMethod'.
export interface PaymentMethod {
  id: string;
  name: string;
  details: string;
  icon: string;
  link?: string;
}

// Added to fix error in components/Design.tsx: Module '"../types"' has no exported member 'DesignService'.
export interface DesignService {
  title: string;
  category: string;
  image: string;
  tags: string[];
}
