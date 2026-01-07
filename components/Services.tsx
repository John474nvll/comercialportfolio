import React from 'react';
import { ArrowUpRight, Search, BarChart4, MessageSquareCode, Globe2, ShoppingBag, Database, Zap, Cpu, Star } from 'lucide-react';
import { ModuleData, Service } from '../types';

interface ServicesProps {
  services: Service[];
  onSelectModule: (module: ModuleData) => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onSelectModule }) => {
  
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Search': return <Search size={32} />;
      case 'BarChart4': return <BarChart4 size={32} />;
      case 'Globe2': return <Globe2 size={32} />;
      case 'MessageSquareCode': return <MessageSquareCode size={32} />;
      case 'ShoppingBag': return <ShoppingBag size={32} />;
      case 'Database': return <Database size={32} />;
      case 'Cpu': return <Cpu size={32} />;
      default: return <Zap size={32} />;
    }
  };

  return (
    <div id="services" className="py-48 relative tex-dots-emerald overflow-hidden reveal">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-emerald/10 blur-[150px] rounded-full pointer-events-none animate-pulse"></div>
      
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-32">
          <div className="space-y-6 animate-slide-up">
            <h2 className="text-[11px] font-black text-brand-emerald uppercase tracking-[1em]">Universal Business Technology</h2>
            <h3 className="text-7xl md:text-9xl font-display font-black text-white leading-[0.85] uppercase tracking-tighter">
              Business<br />
              <span className="gradient-text-vibrant italic">Solutions</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-lg font-medium text-xl leading-relaxed border-l-2 border-brand-emerald/30 pl-10 mb-2 font-accent opacity-80 animate-slide-up [animation-delay:200ms]">
            Arquitecturas orquestadas para la máxima rentabilidad y escalabilidad. Ingeniería de alto impacto diseñada en Medellín por Johnatan Vallejo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((s, idx) => (
            <div 
              key={s.id} 
              onClick={() => onSelectModule({ type: 'service', id: s.id, title: s.title, content: s.description, image: s.image, details: s.details })}
              className={`group relative glass-card p-14 rounded-[64px] flex flex-col items-start cursor-pointer transition-all duration-700 h-[620px] shadow-3xl border-white/5 
                ${s.id === 'seo' ? 'hover:neon-border-cian' : s.id === 'ai' ? 'hover:neon-border-kiwi' : 'hover:neon-border-magenta'}
                animate-slide-up`}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Card Background Texture */}
              <div className="absolute inset-0 z-0 rounded-[64px] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <img 
                  src={s.image} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 brightness-[0.2]" 
                  alt={s.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-transparent to-brand-dark/90"></div>
              </div>

              <div className="relative z-10 w-full h-full flex flex-col">
                <div className="flex justify-between items-start mb-14">
                  <div className={`p-7 rounded-[30px] bg-white/5 ${s.accent} group-hover:scale-110 group-hover:bg-white transition-all duration-500 w-fit group-hover:text-brand-dark shadow-[0_20px_40px_rgba(0,0,0,0.3)]`}>
                    {getIcon(s.icon)}
                  </div>
                  <div className="flex items-center gap-1.5 px-5 py-2.5 bg-brand-dark/80 backdrop-blur-xl rounded-full border border-white/10 text-[10px] font-black text-brand-gold uppercase tracking-widest">
                    <Star size={12} fill="currentColor" /> Universal Elite
                  </div>
                </div>
                
                <h4 className="text-4xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-tight group-hover:text-white transition-colors">
                  {s.title}
                </h4>
                <p className="text-slate-400 text-lg leading-relaxed font-accent mb-14 flex-1 group-hover:text-slate-200 transition-colors opacity-80 group-hover:opacity-100">
                  {s.description}
                </p>
                
                <div className="w-full flex items-center justify-between pt-10 border-t border-white/10">
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${s.accent}`}>Node Performance</span>
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">SLA Verified 99.9%</span>
                  </div>
                  <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-brand-dark group-hover:border-white transition-all shadow-2xl group-hover:scale-105 active:scale-95">
                    <ArrowUpRight size={28} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};