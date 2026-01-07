
import React, { useState, useRef } from 'react';
import { 
  ShoppingCart, ChevronLeft, ChevronRight, Zap, Bot, Layout, Globe, Star, 
  ArrowUpRight, Cpu, Layers, Terminal, ShieldCheck, Gamepad2, Database, 
  Palette, Code2, Server, HeartPulse, Pill, FileText, Store, Search, 
  TrendingUp, Megaphone, Share2, Tag, Percent, ClipboardCheck, Activity,
  Truck, Shield, Box, Code, BrainCircuit, Smartphone, MessageSquare
} from 'lucide-react';
import { CatalogItem, ModuleData } from '../types';

interface CatalogProps {
  onSelectProduct: (module: ModuleData) => void;
}

const PRODUCTS: CatalogItem[] = [
  {
    id: 'prod-landing',
    category: 'WEBSITES PRO',
    title: 'Landing Elite Node',
    description: 'Arquitectura ultra-rápida en Next.js 15. SEO optimizado para dominar Google y diseño UI/UX de alto impacto.',
    priceUsd: '$800',
    priceCop: '$3,200,000 COP',
    image: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=2070',
    features: ['Next.js 15 Core', 'Tailwind Ultra-UI', 'Edge Deployment', 'SEO Domination'],
    accent: 'border-white/20 text-white shadow-[0_0_30px_rgba(255,255,255,0.1)]',
    templateType: 'Web App'
  },
  {
    id: 'prod-ecom',
    category: 'TIENDAS ONLINE',
    title: 'OmniShop Enterprise',
    description: 'Ecosistema de ventas completo con pagos integrados: Nequi, PayPal, Wompi y gestión de inventarios con IA.',
    priceUsd: '$1,200',
    priceCop: '$4,800,000 COP',
    originalPriceUsd: '$1,600',
    discountTag: 'ELITE 2025',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089',
    features: ['Multi-Gateway Pay', 'Stock Sync AI', 'Admin Dashboard', 'Customer CRM'],
    accent: 'border-brand-vivid/40 text-brand-vivid shadow-[0_0_30px_rgba(255,0,128,0.1)]',
    templateType: 'Ecommerce'
  },
  {
    id: 'prod-apps',
    category: 'APPS MÓVILES',
    title: 'Universal App Node',
    description: 'Desarrollo de aplicaciones nativas para iOS y Android. Apps empresariales e internas de alta fidelidad técnica.',
    priceUsd: '$3,500',
    priceCop: '$14,000,000 COP',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070',
    features: ['Flutter/Swift Core', 'Cloud Sync', 'Push Notifications', 'App Store Ready'],
    accent: 'border-brand-blue/40 text-brand-blue shadow-[0_0_30px_rgba(0,124,240,0.1)]',
    templateType: 'SaaS'
  },
  {
    id: 'prod-crm',
    category: 'DASHBOARDS / CRM',
    title: 'Nexus Data Hub',
    description: 'Paneles de control avanzados, análisis en tiempo real y gestión granular de usuarios para grandes empresas.',
    priceUsd: '$2,800',
    priceCop: '$11,200,000 COP',
    image: 'https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?q=80&w=2070',
    features: ['Role Architecture', 'Data Analytics', 'BI Integration', 'Safe Export'],
    accent: 'border-brand-gold/40 text-brand-gold shadow-[0_0_30px_rgba(255,251,125,0.1)]',
    templateType: 'Dashboard'
  },
  {
    id: 'prod-ai',
    category: 'AUTOMATIZACIÓN IA',
    title: 'Neuro Agent V2',
    description: 'Bots de WhatsApp y soporte automático. CRM conectado con IA para respuestas inteligentes y cierre de ventas.',
    priceUsd: '$1,900',
    priceCop: '$7,600,000 COP',
    originalPriceUsd: '$2,500',
    discountTag: 'AI BUNDLE',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070',
    features: ['WhatsApp Cloud API', 'GPT-4o Logic', 'Lead Qualification', '24/7 Automation'],
    accent: 'border-brand-emerald/40 text-brand-emerald shadow-[0_0_30px_rgba(0,255,148,0.1)]',
    templateType: 'AI Bot'
  },
  {
    id: 'prod-seo',
    category: 'SEO ESTRATÉGICO',
    title: 'Algorithm Dominator',
    description: 'Estrategia integral para posicionar tu marca en el Top 1 de Google. Auditoría técnica y red de backlinks.',
    priceUsd: '$850/m',
    priceCop: '$3,400,000 COP/m',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026',
    features: ['Technical Audit', 'Backlink Network', 'Content Strategy', 'KPI Reporting'],
    accent: 'border-brand-cyan/40 text-brand-cyan shadow-[0_0_30px_rgba(0,223,216,0.1)]',
    templateType: 'SEO'
  }
];

export const Catalog: React.FC<CatalogProps> = ({ onSelectProduct }) => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const sliderRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Web App', 'Ecommerce', 'SaaS', 'Dashboard', 'AI Bot', 'SEO'];
  
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesTab = activeTab === 'All' || p.templateType === activeTab;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div id="catalog" className="min-h-screen py-40 relative bg-brand-dark overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      <div className="absolute top-0 right-0 w-[1400px] h-[800px] bg-brand-cyan/10 blur-[250px] rounded-full pointer-events-none animate-pulse"></div>

      <div className="section-wrapper relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-24 animate-slide-up">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full glass-card border-brand-cyan/40 text-brand-cyan text-[11px] font-black uppercase tracking-[0.6em] border-2 shadow-3xl">
              <Cpu size={18} className="animate-spin-slow" /> MASTER_OS_CATALOG v7.9.5
            </div>
            <h2 className="text-8xl md:text-[12rem] font-display font-black text-white uppercase tracking-tighter leading-[0.8]">
              Nexus <br />
              <span className="gradient-text-vibrant italic">Inventory</span>
            </h2>
            <div className="relative max-w-2xl group">
               <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-brand-cyan transition-colors" size={24} />
               <input 
                type="text" 
                placeholder="Escanea el inventario técnico..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border-2 border-white/10 rounded-[50px] px-20 py-8 text-white font-bold outline-none focus:border-brand-cyan transition-all placeholder:text-slate-700 text-xl shadow-4xl"
               />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 bg-brand-dark/50 p-4 rounded-[50px] border-2 border-white/10 backdrop-blur-3xl shadow-3xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-10 py-5 rounded-[30px] text-[11px] font-black uppercase tracking-widest transition-all duration-700 flex items-center gap-4 ${
                  activeTab === cat 
                    ? 'bg-white text-brand-dark shadow-[0_20px_60px_rgba(255,255,255,0.3)] scale-110 rotate-1' 
                    : 'text-slate-500 hover:text-white hover:bg-white/10'
                }`}
              >
                {activeTab === cat && <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse"></div>}
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative group/slider">
          <div 
            ref={sliderRef}
            className="flex gap-16 overflow-x-auto pb-32 snap-x snap-mandatory no-scrollbar"
          >
            {filteredProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => onSelectProduct({ 
                  type: 'product', 
                  id: p.id, 
                  title: p.title, 
                  content: p.description, 
                  image: p.image, 
                  priceUsd: p.priceUsd,
                  priceCop: p.priceCop,
                  originalPriceUsd: p.originalPriceUsd,
                  details: p.features 
                })}
                className={`flex-shrink-0 w-full md:w-[600px] lg:w-[750px] snap-center glass-card rounded-[100px] overflow-hidden border-2 ${p.accent} group cursor-pointer transition-all duration-1000 hover:translate-y-[-30px] hover:shadow-[0_100px_200px_rgba(0,0,0,0.8)]`}
              >
                <div className="relative h-[550px] overflow-hidden">
                  <img src={p.image} className="w-full h-full object-cover transition-transform duration-[20000ms] group-hover:scale-125 brightness-[0.7] group-hover:brightness-[1.0]" alt={p.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/10 to-transparent"></div>
                  
                  <div className="absolute top-12 left-12 flex items-center gap-8 px-10 py-5 bg-brand-dark/90 backdrop-blur-3xl rounded-full border-2 border-white/20 shadow-4xl">
                    <div className="p-3 bg-brand-cyan/20 rounded-2xl text-brand-cyan group-hover:animate-spin">
                       <Zap size={24} />
                    </div>
                    <span className="text-white text-[13px] font-black uppercase tracking-[0.4em]">{p.category}</span>
                  </div>

                  {p.discountTag && (
                    <div className="absolute top-12 right-12 px-10 py-5 bg-brand-vivid rounded-full text-[13px] font-black text-white uppercase tracking-widest shadow-4xl animate-bounce border-2 border-white/20">
                      <Percent size={18} className="inline mr-2" /> {p.discountTag}
                    </div>
                  )}

                  <div className="absolute bottom-12 right-12 p-12 glass-card bg-brand-dark/80 backdrop-blur-3xl rounded-[60px] border-2 border-brand-cyan/60 text-white shadow-5xl transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-1000">
                    <p className="text-[11px] font-black uppercase tracking-widest text-brand-cyan mb-4 flex items-center gap-3"><Shield size={14} /> Global Solution Protocol</p>
                    <div className="flex flex-col items-end">
                      {p.originalPriceUsd && (
                        <span className="text-xl line-through text-slate-500 font-bold mb-2">{p.originalPriceUsd} USD</span>
                      )}
                      <p className="text-6xl font-display font-black tracking-tighter text-white">{p.priceUsd} <span className="text-2xl text-brand-cyan">USD</span></p>
                      <p className="text-2xl font-display font-bold text-slate-400 mt-2">{p.priceCop}</p>
                    </div>
                  </div>
                </div>

                <div className="p-20 space-y-16 relative bg-brand-dark/60">
                  <div className="flex justify-between items-start">
                    <div className="space-y-6">
                      <h4 className="text-7xl font-display font-black text-white uppercase tracking-tighter leading-[0.8] group-hover:text-brand-cyan transition-colors">{p.title}</h4>
                      <div className="flex items-center gap-5 text-brand-emerald text-[14px] font-black uppercase tracking-[0.5em]">
                        <ShieldCheck size={20} className="animate-pulse" /> SYSTEM_OS_VERIFIED
                      </div>
                    </div>
                    <div className="w-32 h-32 rounded-[50px] bg-brand-cyan/10 border-4 border-brand-cyan/20 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-dark transition-all duration-1000 shadow-5xl group-hover:rotate-[45deg] group-hover:scale-110">
                      <ArrowUpRight size={64} />
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-3xl font-accent leading-relaxed opacity-90 italic">"{p.description}"</p>
                  
                  <div className="grid grid-cols-2 gap-8 pt-16 border-t border-white/10">
                    {p.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-6 p-8 rounded-[40px] bg-white/5 border-2 border-white/5 hover:bg-brand-cyan/10 transition-all group/feat shadow-xl">
                        <div className="w-3.5 h-3.5 rounded-full bg-brand-cyan shadow-[0_0_20px_#00DFD8] animate-pulse"></div>
                        <span className="text-[14px] font-black uppercase text-slate-400 tracking-widest group-hover/feat:text-white">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-16 text-[12px] font-black text-slate-700 uppercase tracking-[0.8em]">
                    <div className="flex items-center gap-5">
                      <Terminal size={18} /> STACK: {p.templateType.toUpperCase()}
                    </div>
                    <div className="flex items-center gap-5">
                      <Activity size={18} /> NATIVE_SYNC_READY
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-12 mt-16">
            <button onClick={() => scroll('left')} className="w-24 h-24 rounded-full glass-card border-2 border-white/10 flex items-center justify-center text-white hover:bg-brand-cyan hover:text-brand-dark hover:scale-125 transition-all shadow-5xl"><ChevronLeft size={48} /></button>
            <button onClick={() => scroll('right')} className="w-24 h-24 rounded-full glass-card border-2 border-white/10 flex items-center justify-center text-white hover:bg-brand-cyan hover:text-brand-dark hover:scale-125 transition-all shadow-5xl"><ChevronRight size={48} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};
