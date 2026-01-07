
import React from 'react';
import { ArrowUpRight, Search, BarChart4, MessageSquareCode, Globe2, ShoppingBag, Database, Zap, Cpu, Star, Rocket, Sparkles } from 'lucide-react';
import { ModuleData, Service } from '../types';

interface ServicesProps {
  services: Service[];
  onSelectModule: (module: ModuleData) => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onSelectModule }) => {
  
  const getIcon = (iconName: string, accentClass: string) => {
    const commonProps = { size: 48, className: `transition-all duration-700 ${accentClass}` };
    switch(iconName) {
      case 'Search': return <Search {...commonProps} />;
      case 'BarChart4': return <BarChart4 {...commonProps} />;
      case 'Globe2': return <Globe2 {...commonProps} />;
      case 'MessageSquareCode': return <MessageSquareCode {...commonProps} />;
      case 'ShoppingBag': return <ShoppingBag {...commonProps} />;
      case 'Database': return <Database {...commonProps} />;
      case 'Cpu': return <Cpu {...commonProps} />;
      case 'Rocket': return <Rocket {...commonProps} />;
      default: return <Sparkles {...commonProps} />;
    }
  };

  return (
    <div id="services" className="py-60 relative overflow-hidden">
      {/* Background Ambience Layers */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-cyan/10 blur-[250px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-electric/10 blur-[200px] rounded-full pointer-events-none [animation-delay:2s]"></div>
      
      <div className="section-wrapper relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-end mb-40">
          <div className="space-y-10 animate-slide-up">
            <h2 className="text-[14px] font-black text-brand-cyan uppercase tracking-[1.2em] drop-shadow-2xl">UNIVERSAL PROTOCOLS</h2>
            <h3 className="text-8xl md:text-[12rem] font-display font-black text-white leading-[0.8] uppercase tracking-tighter">
              COSMIC<br />
              <span className="gradient-text-vibrant italic animate-text-glow">SOLUTIONS</span>
            </h3>
          </div>
          <div className="lg:max-w-2xl border-l-4 border-brand-wine/40 pl-16 mb-6">
            <p className="text-slate-300 font-medium text-3xl leading-relaxed font-accent opacity-95 italic">
              Arquitecturas digitales orquestadas con la precisión de una nebulosa. Ingeniería de alto impacto diseñada para dominar el escenario global desde el corazón de Medellín.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {services.map((s, idx) => (
            <div 
              key={s.id} 
              role="button"
              tabIndex={0}
              aria-label={`Servicio: ${s.title}`}
              onClick={() => onSelectModule({ type: 'service', id: s.id, title: s.title, content: s.description, image: s.image, details: s.details })}
              className={`group relative glass-card p-16 rounded-[80px] flex flex-col items-start cursor-pointer transition-all duration-1000 h-[720px] overflow-hidden border-2
                ${s.id === 'seo' ? 'border-brand-cyan/20 hover:border-brand-cyan/60 hover:shadow-[0_0_80px_rgba(0,223,216,0.25)]' : 
                  s.id === 'ai' ? 'border-brand-emerald/20 hover:border-brand-emerald/60 hover:shadow-[0_0_80px_rgba(0,255,148,0.25)]' : 
                  'border-brand-vivid/20 hover:border-brand-vivid/60 hover:shadow-[0_0_80px_rgba(255,0,128,0.25)]'}
                animate-slide-up`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              {/* Card Galaxy Background Layer */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={s.image} 
                  className="w-full h-full object-cover transition-all duration-[5000ms] group-hover:scale-110 brightness-[0.2] group-hover:brightness-[0.4]" 
                  alt={s.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-transparent to-brand-dark/80"></div>
                {/* Micro-stars texture blend */}
                <div className="absolute inset-0 opacity-10 mix-blend-screen" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
              </div>

              <div className="relative z-10 w-full h-full flex flex-col">
                <div className="flex justify-between items-start mb-20">
                  <div className={`p-10 rounded-[40px] bg-white/5 backdrop-blur-3xl border border-white/10 ${s.accent} group-hover:scale-110 group-hover:bg-white group-hover:text-brand-dark transition-all duration-700 shadow-2xl overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {getIcon(s.icon, s.accent)}
                  </div>
                  <div className="flex items-center gap-3 px-8 py-3 bg-brand-dark/80 backdrop-blur-2xl rounded-full border border-white/10 text-[11px] font-black text-brand-gold uppercase tracking-[0.3em] shadow-xl">
                    <Star size={16} fill="currentColor" className="animate-pulse" /> UNIVERSAL ELITE
                  </div>
                </div>
                
                <h4 className="text-6xl font-display font-black text-white mb-10 uppercase tracking-tighter leading-[0.9] group-hover:translate-x-3 transition-transform duration-700">
                  {s.title.split(' ')[0]}<br />
                  <span className={`${s.accent} italic`}>{s.title.split(' ').slice(1).join(' ')}</span>
                </h4>
                
                <div className="space-y-12 flex-1">
                  <p className="text-slate-300 text-2xl leading-relaxed font-accent group-hover:text-white transition-colors duration-500 opacity-90 border-l-2 border-white/10 pl-6">
                    {s.description}
                  </p>
                  
                  {/* Service Features Preview with Neon Pills */}
                  <div className="flex flex-wrap gap-4 pt-6">
                    {s.details?.slice(0, 4).map((detail, dIdx) => (
                      <span key={dIdx} className="px-6 py-2.5 rounded-2xl bg-white/5 border border-white/5 text-[10px] font-black uppercase text-slate-400 tracking-widest whitespace-nowrap group-hover:border-white/20 transition-all">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="w-full flex items-center justify-between pt-16 border-t border-white/10 mt-auto">
                  <div className="flex flex-col">
                    <span className={`text-[12px] font-black uppercase tracking-[0.6em] ${s.accent} drop-shadow-2xl`}>CORE HEALTH</span>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">99.9% UPTIME NODE</span>
                  </div>
                  <div className="w-24 h-24 rounded-[40px] bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-brand-cyan group-hover:text-brand-dark group-hover:border-brand-cyan transition-all shadow-[0_20px_40px_rgba(0,0,0,0.5)] group-hover:rotate-12 active:scale-90">
                    <ArrowUpRight size={48} />
                  </div>
                </div>
              </div>

              {/* Decorative Corner Glow */}
              <div className={`absolute -bottom-32 -right-32 w-64 h-64 blur-[100px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-1000
                ${s.id === 'seo' ? 'bg-brand-cyan' : s.id === 'ai' ? 'bg-brand-emerald' : 'bg-brand-vivid'}`}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
