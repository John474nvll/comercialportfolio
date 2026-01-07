
import React from 'react';
import { ModuleData } from '../types';
import { ArrowLeft, CheckCircle2, Zap, Sparkles, ExternalLink, ArrowRight, Star } from 'lucide-react';

interface ModuleDetailProps {
  data: ModuleData;
  onBack: () => void;
  allModules?: ModuleData[];
  onSelectModule?: (module: ModuleData) => void;
}

export const ModuleDetail: React.FC<ModuleDetailProps> = ({ data, onBack, allModules, onSelectModule }) => {
  const suggestions = allModules?.filter(m => m.id !== data.id).slice(0, 3) || [];

  return (
    <div className="min-h-screen pt-40 pb-24 px-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <img src={data.image} className="w-full h-full object-cover blur-3xl scale-150" alt="" />
        <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="group mb-12 flex items-center gap-4 px-8 py-4 glass-morphism rounded-2xl border-white/10 text-white font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all shadow-2xl"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" />
          Volver al Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-40">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-morphism border-brand-cyan/20 text-brand-cyan text-[10px] font-black uppercase tracking-[0.5em]">
                <Sparkles size={14} className="text-brand-gold animate-pulse" /> {data.type === 'service' ? 'Expertise Module' : 'Success Case Study'}
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter leading-none">
                {data.title}
              </h1>
              <p className="text-slate-300 text-xl md:text-2xl font-medium leading-relaxed font-accent opacity-90">
                {data.content}
              </p>
            </div>

            {data.details && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.details.map((detail, idx) => (
                  <div key={idx} className="p-8 rounded-[32px] glass-morphism border-white/5 flex flex-col gap-4 group hover:border-brand-cyan/30 transition-all hover:bg-white/5">
                    <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                      <CheckCircle2 size={24} />
                    </div>
                    <p className="text-white font-bold text-lg leading-tight uppercase tracking-tighter">{detail}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-10 flex flex-wrap gap-6">
              {data.link ? (
                <a 
                  href={data.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-12 py-7 bg-white text-brand-dark font-display font-black rounded-3xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center gap-4"
                >
                  Visitar Endpoint <ExternalLink size={18} />
                </a>
              ) : (
                <button 
                  onClick={() => document.getElementById('quotation')?.scrollIntoView({behavior: 'smooth'})}
                  className="px-12 py-7 bg-brand-cyan text-white font-display font-black rounded-3xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center gap-4"
                >
                  Iniciar Proyecto <Zap size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-blue to-brand-vivid blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative rounded-[60px] overflow-hidden border-2 border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
                <img src={data.image} className="w-full h-[600px] object-cover transition-transform duration-[10000ms] group-hover:scale-110" alt={data.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent"></div>
              </div>

              {/* Stats Overlay */}
              <div className="absolute -bottom-10 -right-10 glass-morphism p-10 rounded-[48px] border-white/10 shadow-3xl animate-float">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-3 h-3 bg-brand-emerald rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Node Status</span>
                </div>
                <div className="text-4xl font-display font-black text-white">ACTIVE</div>
                <div className="mt-4 flex items-center gap-1.5 text-brand-gold text-[10px] font-black uppercase tracking-widest">
                   <Star size={12} fill="currentColor" /> Verified 5.0
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions Section */}
        {suggestions.length > 0 && (
          <div className="space-y-16 animate-in slide-in-from-bottom-10 duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-10 gap-6">
              <div className="space-y-4">
                 <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Ecosistemas Relacionados</p>
                 <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tighter">Continuar Exploración</h2>
              </div>
              <p className="text-slate-500 max-w-xs text-xs font-medium leading-relaxed italic">Arquitecturas sugeridas para escalar tu infraestructura digital.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {suggestions.map((s) => (
                <div 
                  key={s.id} 
                  onClick={() => onSelectModule?.(s)}
                  className="group glass-card rounded-[48px] overflow-hidden border border-white/5 hover:border-brand-cyan/30 transition-all cursor-pointer hover:-translate-y-4 duration-500"
                >
                  <div className="h-56 relative overflow-hidden">
                    <img src={s.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={s.title} />
                    <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div className="p-10 space-y-6">
                    <div className="flex justify-between items-center">
                       <span className="text-[8px] font-black text-brand-cyan uppercase tracking-[0.3em] px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20">{s.type} Node</span>
                       <Star size={14} className="text-brand-gold" fill="currentColor" />
                    </div>
                    <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight leading-tight">{s.title}</h4>
                    <div className="flex items-center justify-between text-slate-500 group-hover:text-white transition-all pt-4 border-t border-white/5">
                      <span className="text-[10px] font-black uppercase tracking-widest">Ver Detalles</span>
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
