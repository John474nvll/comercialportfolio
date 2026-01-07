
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
      case 'Search': return <Search size={40} />;
      case 'BarChart4': return <BarChart4 size={40} />;
      case 'Globe2': return <Globe2 size={40} />;
      case 'MessageSquareCode': return <MessageSquareCode size={40} />;
      case 'ShoppingBag': return <ShoppingBag size={40} />;
      case 'Database': return <Database size={40} />;
      case 'Cpu': return <Cpu size={40} />;
      default: return <Zap size={40} />;
    }
  };

  return (
    <div id="services" className="py-40 relative">
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-32">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-brand-purple uppercase tracking-[0.8em]">Deployment Hub</h2>
            <h3 className="text-6xl md:text-9xl font-display font-black text-white leading-[0.85] uppercase tracking-tighter">
              Advanced<br />
              <span className="gradient-text-vibrant italic">Solutions</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-lg font-medium text-xl leading-relaxed border-l-2 border-white/10 pl-10 mb-2">
            Arquitecturas de alto rendimiento diseñadas para dominar el mercado digital 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div 
              key={s.id} 
              onClick={() => onSelectModule({ type: 'service', id: s.id, title: s.title, content: s.description, image: s.image, details: s.details })}
              className={`group relative glass-card p-14 rounded-[72px] flex flex-col items-start cursor-pointer transition-all duration-700 overflow-hidden h-[540px] shadow-2xl border-white/5 hover:border-brand-cyan/30`}
            >
              <div className="absolute inset-0 z-0">
                <img src={s.image} className="w-full h-full object-cover opacity-20 group-hover:opacity-60 transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-110" alt={s.title} />
                <div className="absolute inset-0 bg-slate-950/70 group-hover:bg-slate-950/40 transition-all duration-700"></div>
              </div>

              <div className="relative z-10 w-full h-full flex flex-col">
                <div className="flex justify-between items-start mb-10">
                  <div className={`p-6 rounded-3xl bg-white/5 ${s.accent} group-hover:scale-110 transition-all duration-500 w-fit shadow-xl`}>
                    {getIcon(s.icon)}
                  </div>
                  <div className="flex items-center gap-1.5 px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-black text-brand-gold">
                    <Star size={12} fill="currentColor" /> 5.0 Review
                  </div>
                </div>
                
                <h4 className="text-4xl font-display font-black text-white mb-6 uppercase tracking-tighter leading-tight">{s.title}</h4>
                <p className="text-slate-400 text-lg leading-relaxed font-medium mb-12 flex-1 group-hover:text-white transition-colors">{s.description}</p>
                
                <div className="w-full flex items-center justify-between pt-8 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${s.accent}`}>Production Node</span>
                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest mt-1">SLA 99.9%</span>
                  </div>
                  <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-white group-hover:bg-white group-hover:text-brand-dark transition-all shadow-xl"><ArrowUpRight size={24} /></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
