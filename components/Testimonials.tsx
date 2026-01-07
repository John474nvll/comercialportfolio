
import React, { useState, useEffect } from 'react';
import { 
  Star, Quote, ChevronLeft, ChevronRight, Globe, 
  ShieldCheck, CreditCard, DollarSign, Wallet,
  Calendar, CheckCircle2, Smartphone, MapPin
} from 'lucide-react';
import { Testimonial } from '../types';

const MOCK_TESTIMONIALS: Testimonial[] = [
  { 
    id: '1', name: 'Dr. Alejandro Posada', role: 'CEO', company: 'Medellín Health Core', 
    content: 'La arquitectura de Johnatan en nuestro ecosistema de clínicas en Antioquia fue transformadora. Su sistema de facturación DIAN y gestión de citas es infalible.', 
    rating: 5, avatar: 'https://i.pravatar.cc/150?u=alejandro', country: 'Colombia', flagUrl: 'https://flagcdn.com/co.svg',
    historyYears: '2022 - 2025', projectImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053',
    paymentMethod: 'Nequi', verifiedAmountUsd: '$60,000 USD', verifiedAmountCop: '$240,000,000 COP'
  },
  { 
    id: '2', name: 'Claudia Holguín', role: 'Digital Architect', company: 'Bogotá Retail Group', 
    content: 'Un socio de alta fidelidad. Sus tiendas web en Next.js dominan el mercado de la capital con tiempos de carga menores a 0.5 segundos.', 
    rating: 5, avatar: 'https://i.pravatar.cc/150?u=claudia', country: 'Colombia', flagUrl: 'https://flagcdn.com/co.svg',
    historyYears: '2023 - 2025', projectImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070',
    paymentMethod: 'PayPal', verifiedAmountUsd: '$45,000 USD', verifiedAmountCop: '$180,000,000 COP'
  },
  { 
    id: '3', name: 'Ing. Mateo Giraldo', role: 'CTO', company: 'Cali Tech Lab', 
    content: 'Johnatan orquestó nuestra infraestructura de software para supermercados en el Valle. Eficiencia pura en control de inventarios y POS.', 
    rating: 5, avatar: 'https://i.pravatar.cc/150?u=mateo', country: 'Colombia', flagUrl: 'https://flagcdn.com/co.svg',
    historyYears: '2021 - 2025', projectImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074',
    paymentMethod: 'Binance', verifiedAmountUsd: '$12,500 USDT', verifiedAmountCop: '$50,000,000 COP'
  }
];

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % MOCK_TESTIMONIALS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const getPaymentIcon = (method: string) => {
    switch(method) {
      case 'Binance': return <Wallet className="text-brand-gold" size={24} />;
      case 'PayPal': return <CreditCard className="text-brand-blue" size={24} />;
      case 'Nequi': return <Smartphone className="text-brand-vivid" size={24} />;
      default: return <DollarSign className="text-brand-emerald" size={24} />;
    }
  };

  return (
    <section className="water-bg py-60 relative overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] pointer-events-none"></div>
      
      <div className="section-wrapper relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16 mb-40">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-6 px-10 py-4 rounded-full glass-card border-brand-cyan/30 text-white text-[13px] font-black uppercase tracking-[1em] animate-pulse shadow-5xl">
              <Globe size={24} className="text-brand-cyan" /> UNIVERSAL SUCCESS NODES
            </div>
            <h3 className="text-8xl md:text-[15rem] font-display font-black text-white uppercase tracking-tighter leading-[0.75]">
              Verified <br />
              <span className="italic opacity-80 gradient-text-vibrant">Results</span>
            </h3>
          </div>
          <div className="max-w-xl border-l-4 border-brand-cyan/60 pl-16 space-y-10">
            <p className="text-white text-4xl font-accent italic leading-relaxed font-light">
              "Ingeniería que trasciende fronteras, validada por socios en Medellín, Bogotá, Cali y el ecosistema global."
            </p>
            <div className="flex items-center gap-6 text-brand-gold font-black uppercase tracking-[0.5em] text-sm">
              <CheckCircle2 size={32} /> NODE STATUS: PLATINUM_VALIDATED
            </div>
          </div>
        </div>

        <div className="relative min-h-[900px]">
          {MOCK_TESTIMONIALS.map((t, i) => {
            const isActive = i === active;
            return (
              <div 
                key={t.id}
                className={`absolute inset-0 transition-all duration-[1500ms] cubic-bezier(0.23, 1, 0.32, 1) flex items-center justify-center ${isActive ? 'opacity-100 translate-y-0 scale-100 rotate-0' : 'opacity-0 translate-y-40 scale-90 rotate-2 pointer-events-none'}`}
              >
                <div className="glass-card rounded-[120px] w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-4 border-white/10 shadow-[0_120px_250px_rgba(0,0,0,0.9)]">
                  
                  <div className="lg:col-span-5 relative h-full min-h-[500px]">
                    <img 
                      src={t.projectImage} 
                      className="absolute inset-0 w-full h-full object-cover brightness-[0.3] group-hover:scale-110 transition-all duration-[5000ms]" 
                      alt="Project" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-cyan/70 via-transparent to-brand-dark/20 p-20 flex flex-col justify-end gap-12">
                      
                      <div className="relative w-64 h-64 group">
                         <div className="absolute inset-0 bg-brand-cyan rounded-full blur-[60px] opacity-50 animate-pulse"></div>
                         <div className="relative w-full h-full rounded-[80px] overflow-hidden border-8 border-white/20 shadow-5xl group-hover:rotate-6 transition-transform">
                           <img src={t.avatar} className="w-full h-full object-cover" alt={t.name} />
                           <div className="absolute bottom-4 right-4 w-20 h-20 bg-white rounded-3xl p-2 shadow-6xl">
                              <img src={t.flagUrl} className="w-full h-full object-cover rounded-2xl" alt={t.country} />
                           </div>
                         </div>
                      </div>

                      <div className="space-y-6">
                        <h4 className="text-7xl font-display font-black text-white uppercase tracking-tight leading-none drop-shadow-5xl">{t.name}</h4>
                        <p className="text-brand-gold text-[14px] font-black uppercase tracking-[0.8em]">{t.role} @ {t.company}</p>
                        <div className="flex items-center gap-10 pt-8 border-t border-white/20">
                           <div className="flex flex-col">
                              <span className="text-[11px] font-black text-white/60 uppercase tracking-[0.5em]">Global Location</span>
                              <span className="text-white font-mono text-xl flex items-center gap-3 mt-2"><MapPin size={20} /> {t.country}</span>
                           </div>
                           <div className="flex flex-col">
                              <span className="text-[11px] font-black text-white/60 uppercase tracking-[0.5em]">System ID</span>
                              <span className="text-white font-mono text-xl mt-2">OS-B-{t.id}0025</span>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-20 md:p-32 flex flex-col justify-between space-y-24 relative bg-brand-dark/50">
                    <div className="absolute top-20 right-20 text-brand-cyan opacity-10">
                      <Quote size={250} />
                    </div>

                    <div className="space-y-16 relative z-10">
                      <div className="flex gap-4">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} size={48} className="text-brand-gold" fill="currentColor" />)}
                      </div>
                      <p className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] italic tracking-tight drop-shadow-3xl">
                        "{t.content}"
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t-2 border-white/10 pt-20 relative z-10">
                       <div className="bg-white/5 p-12 rounded-[60px] border-2 border-white/5 flex items-center gap-10 group hover:bg-brand-cyan/20 transition-all shadow-4xl">
                          <div className="w-24 h-24 rounded-3xl bg-white/10 flex items-center justify-center text-brand-cyan shadow-5xl">
                             <ShieldCheck size={48} />
                          </div>
                          <div>
                            <p className="text-[12px] font-black text-slate-500 uppercase tracking-[0.6em] mb-2">Partnership</p>
                            <p className="text-3xl font-display font-black text-white uppercase tracking-tighter">Verified Node</p>
                          </div>
                       </div>
                       
                       <div className="bg-white/5 p-12 rounded-[60px] border-2 border-white/5 flex items-center gap-10 group hover:bg-brand-emerald/20 transition-all shadow-4xl">
                          <div className="w-24 h-24 rounded-3xl bg-white/10 flex items-center justify-center text-brand-emerald shadow-5xl">
                             {getPaymentIcon(t.paymentMethod)}
                          </div>
                          <div>
                            <p className="text-[12px] font-black text-slate-500 uppercase tracking-[0.6em] mb-2">Capital Flow</p>
                            <p className="text-4xl font-display font-black text-brand-emerald uppercase tracking-tighter">{t.verifiedAmountUsd}</p>
                            <p className="text-lg font-bold text-slate-400 mt-1 opacity-60">{t.verifiedAmountCop}</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-20">
            <button 
              onClick={() => setActive(prev => (prev - 1 + MOCK_TESTIMONIALS.length) % MOCK_TESTIMONIALS.length)}
              className="w-28 h-28 rounded-[40px] glass-card border-4 border-white/20 flex items-center justify-center text-white hover:bg-brand-cyan hover:text-brand-dark transition-all hover:scale-125 hover:rotate-[-10deg] active:scale-90 group shadow-5xl"
            >
              <ChevronLeft size={48} className="group-hover:-translate-x-3 transition-transform" />
            </button>
            <div className="flex gap-8">
               {MOCK_TESTIMONIALS.map((_, i) => (
                 <div key={i} className={`h-3 transition-all duration-1000 rounded-full ${i === active ? 'w-24 bg-brand-cyan shadow-[0_0_30px_#00DFD8]' : 'w-3 bg-white/20'}`}></div>
               ))}
            </div>
            <button 
              onClick={() => setActive(prev => (prev + 1) % MOCK_TESTIMONIALS.length)}
              className="w-28 h-28 rounded-[40px] glass-card border-4 border-white/20 flex items-center justify-center text-white hover:bg-brand-cyan hover:text-brand-dark transition-all hover:scale-125 hover:rotate-[10deg] active:scale-90 group shadow-5xl"
            >
              <ChevronRight size={48} className="group-hover:translate-x-3 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
