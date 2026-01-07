
import React, { useState, useEffect } from 'react';
import { 
  Calculator, CheckCircle, ShoppingBag, Zap, 
  ArrowRight, Search, BarChart4, MessageSquareCode, 
  Globe, ShieldCheck, CreditCard, Loader2, Layout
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
      id: 'marketing', 
      label: 'Growth & SEO', 
      price: 300, 
      description: 'Pauta y posicionamiento orgánico avanzado.',
      icon: <BarChart4 size={24} />, 
      accent: 'pink',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015'
    },
    { 
      id: 'cms', 
      label: 'CMS Ecosystem', 
      price: 150, 
      description: 'WordPress, Wix, Shopify y Tienda Nube.',
      icon: <Layout size={24} />, 
      accent: 'blue',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072'
    },
    { 
      id: 'bots', 
      label: 'AI Bots (WA)', 
      price: 400, 
      description: 'WhatsApp Cloud API con agentes inteligentes.',
      icon: <MessageSquareCode size={24} />, 
      accent: 'emerald',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=2010'
    },
    { 
      id: 'ecom', 
      label: 'E-commerce Pro', 
      price: 550, 
      description: 'Tiendas de alto rendimiento con pagos.',
      icon: <ShoppingBag size={24} />, 
      accent: 'purple',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089'
    },
    { 
      id: 'web', 
      label: 'Corporate Web', 
      price: 250, 
      description: 'Diseño minimalista corporativo ultra rápido.',
      icon: <Globe size={24} />, 
      accent: 'cyan',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070'
    },
    { 
      id: 'api', 
      label: 'Advanced Core', 
      price: 350, 
      description: 'Webhooks y microservicios robustos.',
      icon: <Zap size={24} />, 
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
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      const msg = `🚀 NUEVA COTIZACIÓN: ${name} solicita ${selectedServices.length} servicios por $${total} USD.`;
      setTimeout(() => {
        window.open(`https://wa.me/573197368698?text=${encodeURIComponent(msg)}`, '_blank');
        setIsSuccess(false);
      }, 1500);
    }, 2000);
  };

  const getAccentClass = (accent: string) => {
    const classes: Record<string, string> = {
      pink: 'border-brand-pink text-brand-pink',
      blue: 'border-brand-blue text-brand-blue',
      emerald: 'border-brand-emerald text-brand-emerald',
      purple: 'border-brand-purple text-brand-purple',
      cyan: 'border-brand-cyan text-brand-cyan',
      amber: 'border-brand-amber text-brand-amber',
    };
    return classes[accent] || '';
  };

  return (
    <div id="quotation" className="py-24 px-5 bg-carbon relative">
      <div className="section-wrapper">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-card border-white/10 text-brand-purple text-[10px] font-black uppercase tracking-widest shadow-lg">
            <Calculator size={14} /> Estimator v4.0
          </div>
          <h2 className="text-4xl md:text-7xl font-display font-black text-white uppercase tracking-tighter">
            Build your <span className="gradient-text-vibrant italic">Stack</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm md:text-lg font-medium">Selecciona tus módulos y obtén un presupuesto inmediato.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((s) => (
            <div
              key={s.id}
              onClick={() => toggleService(s.id)}
              className={`group relative h-[380px] md:h-[450px] rounded-[40px] border-2 transition-all duration-500 cursor-pointer overflow-hidden ${
                selectedServices.includes(s.id)
                ? `${getAccentClass(s.accent)} ring-4 ring-opacity-20 shadow-2xl scale-[1.02]`
                : 'border-white/5 grayscale group-hover:grayscale-0'
              }`}
            >
              <img src={s.image} className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" alt={s.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-8 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <div className={`p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 ${selectedServices.includes(s.id) ? 'text-white' : 'text-slate-400'}`}>
                    {s.icon}
                  </div>
                  {selectedServices.includes(s.id) && (
                    <div className="bg-white rounded-full p-1.5 shadow-lg"><CheckCircle className="text-slate-950" size={18} /></div>
                  )}
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-display font-black text-white uppercase tracking-tighter">{s.label}</h4>
                  <p className="text-slate-400 text-xs font-medium leading-snug">{s.description}</p>
                  <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                    <p className="text-2xl font-display font-black text-white">${s.price} <span className="text-[10px] text-slate-500 uppercase">USD</span></p>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border ${selectedServices.includes(s.id) ? 'bg-white text-slate-950 border-white' : 'border-white/10 text-slate-500'}`}>
                      {selectedServices.includes(s.id) ? 'Incluido' : 'Seleccionar'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-[40px] md:rounded-[60px] p-8 md:p-16 border border-white/10 shadow-3xl">
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="flex-1 w-full space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" placeholder="Nombre / Empresa" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-purple"
                />
                <input 
                  type="email" placeholder="Email Contacto" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-blue"
                />
              </div>
              <div className="bg-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 border border-white/5">
                <div className="text-center md:text-left flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Total Estimado</p>
                  <p className="text-6xl font-display font-black text-white tracking-tighter">${total} <span className="text-sm font-medium text-brand-cyan">USD</span></p>
                </div>
                <div className="flex gap-4">
                  <ShieldCheck className="text-brand-emerald" size={24} />
                  <CreditCard className="text-brand-blue" size={24} />
                </div>
              </div>
            </div>

            <button 
              onClick={handleQuote}
              disabled={!name || !email || selectedServices.length === 0 || isProcessing}
              className={`w-full lg:w-80 py-8 rounded-3xl font-display font-black text-xl uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-4 ${
                isSuccess ? 'bg-brand-emerald text-white' : 'bg-white text-slate-950 active:scale-95 disabled:opacity-20'
              }`}
            >
              {isProcessing ? <Loader2 className="animate-spin" size={24} /> : isSuccess ? <CheckCircle size={24} /> : 'Procesar'}
              {!isProcessing && !isSuccess && <ArrowRight size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
