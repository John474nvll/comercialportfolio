
import { Service, Project, Order, User, SiteConfig, PaymentConfig, Invoice, Brand } from '../types';

const STORAGE_KEYS = {
  SERVICES: 'universal_db_services',
  PROJECTS: 'universal_db_projects',
  ORDERS: 'universal_db_orders',
  INVOICES: 'universal_db_invoices',
  SITE_CONFIG: 'universal_db_config',
  PAYMENTS: 'universal_db_payments',
  BRANDS: 'universal_db_brands'
};

export const db = {
  getServices: (): Service[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SERVICES);
    return data ? JSON.parse(data) : [
      { id: 'web-pro', title: 'Websites Pro', description: 'Landing Pages y sitios premium con Next.js 15, SEO optimizado y rendimiento extremo.', details: ['Next.js 15 Core', 'SEO Domination', 'Lighthouse 100', 'Edge Deployment'], icon: 'Globe2', accent: 'text-brand-cyan', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=2069', priceUsd: '$800', priceCop: '$3,200,000' },
      { id: 'ecom-full', title: 'E-commerce Elite', description: 'Tiendas online con pasarelas integrales (Nequi, PayPal, Mercado Pago) y control de stock IA.', details: ['Multi-Gateway Pay', 'Stock AI Control', 'Admin Panel', 'Secure SSL'], icon: 'ShoppingBag', accent: 'text-brand-vivid', image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089', priceUsd: '$1,200', priceCop: '$4,800,000' },
      { id: 'ai-bots', title: 'IA & Automations', description: 'Bots de WhatsApp y soporte automático conectados a tu CRM con Inteligencia Artificial.', details: ['WhatsApp Cloud API', 'GPT-4o Logic', 'Lead Qualification', '24/7 Automation'], icon: 'Cpu', accent: 'text-brand-emerald', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070', priceUsd: '$1,900', priceCop: '$7,600,000' }
    ];
  },

  getBrands: (): Brand[] => {
    const data = localStorage.getItem(STORAGE_KEYS.BRANDS);
    return data ? JSON.parse(data) : [
      { id: 'b1', name: 'Vercel', logo: 'https://assets.vercel.com/image/upload/v1588853335/repositories/vercel/logo.png' },
      { id: 'b2', name: 'Google Cloud', logo: 'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24dp.svg' },
      { id: 'b3', name: 'Nequi', logo: 'https://nequi.com.co/wp-content/uploads/2021/04/Logo-Nequi.svg' },
      { id: 'b4', name: 'Stripe', logo: 'https://images.ctfassets.net/fzn2n16ihyn9/52v6zBy9qVsS7Y9vOQh00/df186f2649ca305a2f570075d9e5b38e/stripe-logo-blue.png' },
      { id: 'b5', name: 'OpenAI', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg' }
    ];
  },

  getProjects: (): Project[] => {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },

  getOrders: (): Order[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
  saveOrder: (order: Order) => {
    const orders = db.getOrders();
    const updated = [order, ...orders];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    return updated;
  },

  getInvoices: (): Invoice[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.INVOICES) || '[]'),
  saveInvoice: (invoice: Invoice) => {
    const invoices = db.getInvoices();
    const updated = [invoice, ...invoices];
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
    return updated;
  },

  getPayments: (): PaymentConfig => JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || JSON.stringify({
    nequiKey: '3205434546',
    paypalLink: 'https://paypal.me/johnatandeveloper',
    binanceId: '721869741',
    nubankAccount: '50822348',
    stripeKey: '',
    mercadopagoLink: ''
  })),

  getConfig: (): SiteConfig => JSON.parse(localStorage.getItem(STORAGE_KEYS.SITE_CONFIG) || JSON.stringify({
    siteTitle: '🔥 DIGITAL SOLUTION | Johnatan Vallejo',
    heroText: 'Orquestando soluciones digitales de alto impacto.',
    accentColor: '#00DFD8',
    brandName: 'Digital Solution',
    footerText: '© 2025 DIGITAL SOLUTION - Johnatan Vallejo Architect. ALL RIGHTS RESERVED.'
  })),

  exportDB: () => {
    const fullDB = { 
      services: db.getServices(), 
      projects: db.getProjects(), 
      orders: db.getOrders(), 
      invoices: db.getInvoices(), 
      config: db.getConfig(), 
      payments: db.getPayments(),
      brands: db.getBrands()
    };
    const blob = new Blob([JSON.stringify(fullDB, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digital_solution_backup_${new Date().getTime()}.json`;
    a.click();
  },

  importDB: (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      Object.keys(STORAGE_KEYS).forEach((key) => {
        const storageKey = STORAGE_KEYS[key as keyof typeof STORAGE_KEYS];
        const dataKey = key.toLowerCase();
        if (data[dataKey]) localStorage.setItem(storageKey, JSON.stringify(data[dataKey]));
      });
      return true;
    } catch (e) { return false; }
  }
};
