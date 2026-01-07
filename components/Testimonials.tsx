
import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import { Testimonial } from '../types';

const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Sofia Rodriguez', role: 'CTO', company: 'MexTech', content: 'Universal Business transformó nuestra infraestructura en tiempo récord. La integración de IA es impecable.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=sofia', country: 'México', flagUrl: 'https://flagcdn.com/mx.svg' },
  { id: '2', name: 'Lucas Bianchi', role: 'Director de Innovación', company: 'Baires Global', content: 'Increíble visión técnica. Johnatan entiende el mercado latinoamericano como nadie.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=lucas', country: 'Argentina', flagUrl: 'https://flagcdn.com/ar.svg' },
  { id: '3', name: 'James Wilson', role: 'Founder', company: 'Silicon Valley AI', content: 'Top-tier engineering from Medellín to the world. A strategic partner for our SaaS.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=james', country: 'USA', flagUrl: 'https://flagcdn.com/us.svg' },
  { id: '4', name: 'Valentina Gomez', role: 'CEO', company: 'Andes Logistics', content: 'La arquitectura RAG que implementaron redujo nuestros costos operativos en un 40%.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=valentina', country: 'Colombia', flagUrl: 'https://flagcdn.com/co.svg' },
  { id: '5', name: 'Marco Rossi', role: 'Tech Lead', company: 'Italia Design', content: 'L’estetica e le prestazioni sono di altissimo livello. Un lavoro magistrale.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=marco', country: 'Italia', flagUrl: 'https://flagcdn.com/it.svg' },
  { id: '6', name: 'Carlos Mendoza', role: 'Gerente IT', company: 'Chile Cloud', content: 'Escalabilidad sin fricciones. Universal Tech es el futuro de la ingeniería web.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=carlos', country: 'Chile', flagUrl: 'https://flagcdn.com/cl.svg' }
];

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % MOCK_TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-40 relative overflow-hidden bg-[#020617]/50">
      <div className="absolute inset-0 bg-brand-cyan/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="section-wrapper relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-brand-gold uppercase tracking-[0.8em]">Global Recognition</h2>
            <h3 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter">
              Universal <br />
              <span className="gradient-text-vibrant italic">Trust</span>
            </h3>
          </div>
          <p className="text-slate-500 text-xl font-medium max-w-sm border-l border-white/10 pl-8 font-accent">
            Respaldados por líderes tecnológicos en más de 15 países. Ingeniería sin fronteras.
          </p>
        </div>

        <div className="relative h-[500px]">
          {MOCK_TESTIMONIALS.map((t, i) => {
            const isActive = i === active;
            return (
              <div 
                key={t.id}
                className={`absolute inset-0 transition-all duration-1000 flex items-center justify-center ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
              >
                <div className="glass-card rounded-[64px] p-12 md:p-20 max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 border-brand-cyan/20 relative overflow-hidden">
                  <div className="absolute top-10 right-10 text-brand-cyan opacity-10">
                    <Quote size={120} />
                  </div>
                  
                  <div className="md:col-span-4 flex flex-col items-center justify-center gap-6">
                    <div className="relative w-40 h-40 rounded-[40px] overflow-hidden border-4 border-white/10 shadow-2xl">
                      <img src={t.avatar} className="w-full h-full object-cover" alt={t.name} />
                      <div className="absolute bottom-0 right-0 w-12 h-12 rounded-2xl bg-white p-1 shadow-xl">
                        <img src={t.flagUrl} className="w-full h-full object-cover rounded-xl" alt={t.country} />
                      </div>
                    </div>
                    <div className="text-center">
                      <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight">{t.name}</h4>
                      <p className="text-brand-cyan text-[10px] font-black uppercase tracking-widest mt-1">{t.role} @ {t.company}</p>
                    </div>
                  </div>

                  <div className="md:col-span-8 flex flex-col justify-center space-y-10">
                    <div className="flex gap-2">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} className="text-brand-gold" fill="currentColor" />)}
                    </div>
                    <p className="text-2xl md:text-4xl font-display font-bold text-slate-200 leading-tight italic">
                      "{t.content}"
                    </p>
                    <div className="flex items-center gap-4 text-slate-500 text-xs font-black uppercase tracking-widest">
                      <Globe size={16} /> Node: {t.country} Operations
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-4">
            <button 
              onClick={() => setActive(prev => (prev - 1 + MOCK_TESTIMONIALS.length) % MOCK_TESTIMONIALS.length)}
              className="w-14 h-14 rounded-2xl glass-card border-white/10 flex items-center justify-center text-white hover:bg-brand-cyan transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setActive(prev => (prev + 1) % MOCK_TESTIMONIALS.length)}
              className="w-14 h-14 rounded-2xl glass-card border-white/10 flex items-center justify-center text-white hover:bg-brand-cyan transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
