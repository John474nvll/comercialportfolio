
import React, { useState, useEffect } from 'react';
import { 
  Calculator, CheckCircle, Smartphone, Layout, Database, 
  Cpu, ShoppingBag, Zap, ArrowRight, Search, BarChart4, 
  MessageSquareCode, Globe, ShieldCheck, CreditCard,
  Loader2
} from 'lucide-react';

interface QuotationService {
  id: string;
  label: string;
  price: number;
  description: string;
  icon: React.ReactNode;
  accent: string;
  image: string;
}

export const Quotation: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [total, setTotal] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services: QuotationService[] = [
    { 
      id: 'seo_core', 
      label: 'SEO Core & Ranking', 
      price: 300, 
      description: 'Ingeniería SEO avanzada para dominar los primeros puestos de Google y Bing.',
      icon: <Search size={32} />, 
      accent: 'pink',
      image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=2062'
    },
    { 
      id: 'cms', 
      label: 'CMS Ecosystem', 
      price: 150, 
      description: 'Implementación experta en WP, Wix, Shopify y Tienda Nube.',
      icon: <Layout size={32} />, 
      accent: 'blue',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072'
    },
    { 
      id: 'bots', 
      label: 'AI Bots (WA)', 
      price: 400, 
      description: 'Agentes inteligentes con WhatsApp Cloud API y Meta.',
      icon: <MessageSquareCode size={32} />, 
      accent: 'emerald',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=2010'
    },
    { 
      id: 'ecom', 
      label: 'E-commerce Pro', 
      price: 550, 
      description: 'Tiendas de alto rendimiento con pasarelas integradas.',
      icon: <ShoppingBag size={32} />, 
      accent: 'purple',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089'
    },
    { 
      id: 'web', 
      label: 'Corporate Web', 
      price: 250, 
      description: 'Sitios web corporativos con diseño minimalista y ultra rápido.',
      icon: <Globe size={32} />, 
      accent: 'cyan',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070'
    },
    { 
      id: 'api', 
      label: 'Advanced Core', 
      price: 350, 
      description: 'Infraestructura API, Webhooks y microservicios robustos.',
      icon: <Zap size={32} />, 
      accent: 'amber',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2013'
    },
  ];

  useEffect(() => {
    const sum = selectedServices.reduce((acc, id) => {
      const s = services.find(serv => serv.id === id);
      return acc + (s ? s.price : 0);
    }, 0);
    setTotal(sum);
  }, [selectedServices]);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleQuote = async () => {
    if (!name || !email || selectedServices.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulación de conexión a Backend & APIs de Pago
    setTimeout(() => {
      const servicesText = selectedServices.map(id => services.find(s => s.id === id)?.label).join(', ');
      const msg = `🚀 *NUEVA COTIZACIÓN SISTEMA DIGITAL*\n\n👤 *Cliente:* ${name}\n📧 *Email:* ${email}\n\n🛠 *Servicios:* ${servicesText}\n💰 *Inversión:* $${total} USD\n\n_Estado: Pendiente de Confirmación de Pago_`;
      
      setIsProcessing(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        window.open(`https://wa.me/573197368698?text=${encodeURIComponent(msg)}`, '_blank');
        setIsSuccess(false);
      }, 2000);
    }, 2500);
  };

  const colors: Record<string, string> = {
    pink: 'from-pink-500 to-rose-600 border-pink-500/50 text-pink-400',
    blue: 'from-blue-500 to-indigo-600 border-blue-500/50 text-blue-400',
    emerald: 'from-emerald-500 to-teal-600 border-emerald-500/50 text-emerald-400',
    purple: 'from-purple-500 to-violet-600 border-purple-500/50 text-purple-400',
    cyan: 'from-cyan-500 to-sky-600 border-cyan-500/50 text-cyan-400',
    amber: 'from-amber-500 to-orange-600 border-amber-500/50 text-amber-400',
  };

  return (
    <div className="py-40 px-6 relative overflow-hidden bg-carbon">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="section-wrapper relative z-10">
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full glass-card border-white/10 text-brand-purple text-[11px] font-black uppercase tracking-[0.5em] shadow-2xl animate-pulse">
            <Calculator size={16} /> Business Unit Estimator v4.0
          </div>
          <h3 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
            Scale your<br />
            <span className="gradient-text-vibrant italic">Ecosystem</span>
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium text-xl leading-relaxed">
            Selecciona los módulos de arquitectura para tu negocio. Generamos una propuesta técnica vinculada a nuestras pasarelas de pago automáticas.
          </p>
        </div>

        {/* Improved Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {services.map((s) => (
            <div
              key={s.id}
              onClick={() => toggleService(s.id)}
              className={`group relative h-[450px] rounded-[64px] border-2 transition-all duration-700 cursor-pointer overflow-hidden transform hover:-translate-y-4 ${
                selectedServices.includes(s.id)
                ? `border-${s.accent}-500 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] ring-4 ring-${s.accent}-500/20`
                : 'border-white/5 hover:border-white/20'
              }`}
            >
              {/* Card Image Background */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={s.image} 
                  alt={s.label} 
                  className={`w-full h-full object-cover transition-all duration-1000 ${
                    selectedServices.includes(s.id) ? 'scale-110 brightness-75' : 'scale-100 brightness-50 grayscale group-hover:grayscale-0 group-hover:brightness-75'
                  }`} 
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent ${
                  selectedServices.includes(s.id) ? 'opacity-90' : 'opacity-70 group-hover:opacity-85'
                }`}></div>
              </div>

              {/* Content */}
              <div className="relative z-10 h-full p-12 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className={`p-6 rounded-[32px] bg-slate-950/60 backdrop-blur-xl border border-white/10 ${colors[s.accent].split(' ')[2]} shadow-2xl transform group-hover:rotate-12 transition-transform duration-500`}>
                    {s.icon}
                  </div>
                  {selectedServices.includes(s.id) && (
                    <div className="bg-white rounded-full p-2 shadow-[0_0_20px_#fff]">
                      <CheckCircle className="text-slate-950" size={24} />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter leading-none">
                    {s.label}
                  </h4>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
                    {s.description}
                  </p>
                  <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-1">Módulo Base</p>
                      <p className="text-3xl font-display font-black text-white tracking-tighter">
                        ${s.price} <span className="text-sm font-medium text-slate-500 uppercase">USD</span>
                      </p>
                    </div>
                    <div className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-white/10 bg-white/5 ${selectedServices.includes(s.id) ? 'bg-white text-slate-950 font-black' : 'text-slate-400'}`}>
                      {selectedServices.includes(s.id) ? 'Incluido' : 'Seleccionar'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary & Checkout Section */}
        <div className="glass-card p-12 md:p-24 rounded-[80px] border border-white/10 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
          {/* Internal Shimmer effect */}
          <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-[-25deg] pointer-events-none group-hover:left-[150%] transition-all duration-[2000ms]"></div>
          
          <div className="flex flex-col lg:flex-row gap-20 items-center relative z-10">
            <div className="flex-1 space-y-12 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 ml-6">Identidad / Empresa</label>
                  <div className="relative">
                     <input 
                        type="text" 
                        placeholder="John Doe / Tech Inc"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-[32px] px-10 py-7 text-xl text-white outline-none font-bold focus:border-brand-purple transition-all placeholder:text-slate-700"
                      />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 ml-6">Canal de Contacto (Email)</label>
                  <input 
                    type="email" 
                    placeholder="direct@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-[32px] px-10 py-7 text-xl text-white outline-none font-bold focus:border-brand-blue transition-all placeholder:text-slate-700"
                  />
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-10 p-12 rounded-[48px] bg-white/[0.02] border border-white/5 relative group">
                 <div className="absolute inset-0 bg-brand-purple/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[48px]"></div>
                 <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center text-5xl shadow-[0_20px_40px_rgba(168,85,247,0.3)] animate-float">
                   💳
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <p className="text-[12px] font-black uppercase tracking-[0.5em] text-slate-500 mb-2">Presupuesto Proyectado</p>
                    <div className="flex flex-wrap justify-center md:justify-start items-baseline gap-4">
                      <span className="text-7xl md:text-8xl font-display font-black text-white tracking-tighter">${total}</span>
                      <span className="text-2xl font-display font-black text-brand-cyan tracking-widest">USD</span>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="p-4 glass-card rounded-2xl border-white/5 opacity-50"><ShieldCheck size={20} className="text-brand-emerald" /></div>
                    <div className="p-4 glass-card rounded-2xl border-white/5 opacity-50"><CreditCard size={20} className="text-brand-blue" /></div>
                 </div>
              </div>
            </div>

            <div className="w-full lg:w-auto flex flex-col items-center gap-6">
              <button 
                onClick={handleQuote}
                disabled={!name || !email || selectedServices.length === 0 || isProcessing || isSuccess}
                className={`relative w-full lg:w-[350px] py-10 rounded-[40px] font-display font-black text-2xl uppercase tracking-widest transition-all duration-500 shadow-2xl flex items-center justify-center gap-6 overflow-hidden
                  ${isSuccess 
                    ? 'bg-brand-emerald text-white scale-105' 
                    : 'bg-white text-slate-950 hover:scale-105 active:scale-95 disabled:opacity-20 disabled:grayscale'
                  }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={32} />
                    <span>Conectando...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle size={32} />
                    <span>Enviado</span>
                  </>
                ) : (
                  <>
                    <span>Procesar</span>
                    <ArrowRight size={28} />
                  </>
                )}
                
                {/* Internal Shimmer for button */}
                <div className="absolute top-0 left-[-100%] w-[100%] h-full bg-gradient-to-r from-transparent via-slate-950/5 to-transparent skew-x-[-25deg] animate-shimmer"></div>
              </button>
              
              <div className="flex items-center gap-4 text-slate-600 font-black text-[9px] uppercase tracking-[0.4em]">
                 <span className="w-2 h-2 rounded-full bg-brand-emerald shadow-[0_0_8px_#10b981]"></span>
                 Gateway API Secured 256-bit
              </div>
            </div>
          </div>
        </div>

        {/* Footer Payment logos */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
           {['PayPal', 'Binance Pay', 'Stripe', 'Wompi', 'Nequi', 'Western Union'].map((pay) => (
             <span key={pay} className="font-display font-black text-xl text-white tracking-tighter uppercase">{pay}</span>
           ))}
        </div>
      </div>
    </div>
  );
};
