
import React from 'react';
import { ModuleData } from '../types';
import { 
  ArrowLeft, CheckCircle2, Zap, Sparkles, 
  ExternalLink, ArrowRight, Star, CreditCard, 
  Bot, MessageCircle, ShoppingCart, Tag, Percent, Shield,
  Terminal, Layers, Globe, Code, Database, Cpu
} from 'lucide-react';

interface ModuleDetailProps {
  data: ModuleData;
  onBack: () => void;
  onBuy: (data: ModuleData) => void;
  onContactAI: (data: ModuleData) => void;
  allModules?: ModuleData[];
  onSelectModule?: (module: ModuleData) => void;
}

export const ModuleDetail: React.FC<ModuleDetailProps> = ({ data, onBack, onBuy, onContactAI, allModules, onSelectModule }) => {
  
  const renderIcon = () => {
    switch(data.type) {
       case 'service': return <Cpu className="text-brand-cyan" size={48} />;
       case 'product': return <ShoppingCart className="text-brand-vivid" size={48} />;
       case 'project': return <Globe className="text-brand-emerald" size={48} />;
       default: return <Sparkles className="text-brand-gold" size={48} />;
    }
  };

  return (
    <div className="min-h-screen pt-48 pb-32 px-10 relative overflow-hidden bg-brand-dark">
      {/* Cinematic Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <img src={data.image} className="w-full h-full object-cover blur-[140px] scale-150 opacity-40" alt="" />
        <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-3xl"></div>
      </div>

      <div className="max-w-[1500px] mx-auto">
        <button 
          onClick={onBack}
          className="group mb-20 flex items-center gap-6 px-10 py-5 glass-card rounded-3xl border-2 border-white/10 text-white font-black text-[11px] uppercase tracking-[0.4em] hover:bg-white/10 hover:border-brand-cyan transition-all shadow-5xl"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-3 transition-transform" />
          VOLVER AL NODO ANTERIOR
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start mb-40 animate-in slide-in-from-bottom-10 duration-1000">
          <div className="lg:col-span-7 space-y-20">
            <div className="space-y-12">
              <div className="flex items-center gap-6">
                <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full glass-card border-2 border-white/10 text-brand-cyan text-[12px] font-black uppercase tracking-[0.8em] shadow-4xl">
                  <Terminal size={18} /> {data.type.toUpperCase()} PROTOCOL
                </div>
                {data.link && (
                  <a href={data.link} target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-2xl border-white/10 text-slate-400 hover:text-brand-cyan transition-all">
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>

              <h1 className="text-8xl md:text-[12rem] font-display font-black text-white uppercase tracking-tighter leading-[0.75] drop-shadow-5xl">
                {data.title.split(' ')[0]}<br />
                <span className="gradient-text-vibrant italic">{data.title.split(' ').slice(1).join(' ')}</span>
              </h1>
              
              <div className="p-16 rounded-[80px] glass-card border-2 border-white/5 bg-white/5 backdrop-blur-3xl space-y-10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-10 text-white/5 group-hover:text-brand-cyan/10 transition-colors duration-1000">
                    <Layers size={200} />
                 </div>
                 <h3 className="text-4xl font-display font-black text-white uppercase tracking-tight flex items-center gap-6">
                    <Shield className="text-brand-cyan" size={32} /> Abstract del Sistema
                 </h3>
                 <p className="text-slate-300 text-3xl md:text-4xl font-medium leading-relaxed font-accent opacity-95 italic">
                   "{data.content}"
                 </p>
              </div>
            </div>

            {data.details && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.details.map((detail, idx) => (
                  <div key={idx} className="p-12 rounded-[56px] glass-card border-2 border-white/5 flex items-center gap-8 group hover:border-brand-cyan/40 transition-all hover:bg-white/5 shadow-3xl">
                    <div className="w-20 h-20 rounded-3xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 group-hover:bg-brand-cyan group-hover:text-brand-dark transition-all shadow-4xl">
                      <CheckCircle2 size={40} />
                    </div>
                    <div>
                      <p className="text-white font-black text-2xl leading-tight uppercase tracking-tighter">{detail.split(':')[0]}</p>
                      {detail.includes(':') && <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">{detail.split(':')[1]}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-16 flex flex-wrap gap-10">
               <button 
                onClick={() => onBuy(data)}
                className="px-20 py-12 bg-white text-brand-dark font-display font-black rounded-[50px] text-2xl uppercase tracking-[0.4em] hover:bg-brand-cyan hover:scale-105 transition-all shadow-[0_40px_100px_rgba(255,255,255,0.1)] flex items-center gap-8 group"
              >
                ADQUIRIR <ShoppingCart size={32} className="group-hover:rotate-12 transition-transform" />
              </button>

              <button 
                onClick={() => onContactAI(data)}
                className="px-16 py-12 glass-card text-white font-display font-black rounded-[50px] text-lg uppercase tracking-[0.4em] border-2 border-white/10 hover:bg-white/10 transition-all flex items-center gap-8"
              >
                CONSULTAR IA <Bot size={32} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="sticky top-40">
              <div className="relative group">
                <div className="absolute -inset-10 bg-gradient-to-br from-brand-blue via-brand-vivid to-brand-cyan blur-[120px] opacity-20 group-hover:opacity-60 transition-opacity duration-1000"></div>
                <div className="relative rounded-[100px] overflow-hidden border-4 border-white/10 shadow-[0_120px_250px_rgba(0,0,0,0.9)] group-hover:rotate-1 transition-all duration-1000">
                  <img src={data.image} className="w-full h-[850px] object-cover transition-transform duration-[30000ms] group-hover:scale-125" alt={data.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/10 to-transparent"></div>
                  
                  {/* Overlay icon depending on type */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150 opacity-0 group-hover:opacity-40 transition-all duration-1000 rotate-[45deg] group-hover:rotate-0">
                     {renderIcon()}
                  </div>
                </div>

                <div className="absolute -bottom-20 -right-16 glass-card p-16 rounded-[80px] border-4 border-brand-cyan/40 shadow-6xl animate-float bg-brand-dark/90 backdrop-blur-3xl z-20 w-full max-w-md">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-5 h-5 bg-brand-emerald rounded-full animate-pulse shadow-[0_0_20px_#00FF94]"></div>
                    <span className="text-[14px] font-black uppercase text-slate-500 tracking-[1em]">VALUED_NODE</span>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-6">
                    {data.originalPriceUsd && (
                      <span className="text-3xl line-through text-slate-600 font-bold">{data.originalPriceUsd} USD</span>
                    )}
                    <div className="text-9xl font-display font-black text-white tracking-tighter leading-none">
                      {data.priceUsd ? data.priceUsd : '---'} <span className="text-3xl text-brand-cyan">USD</span>
                    </div>
                    <div className="text-4xl font-display font-black text-brand-emerald tracking-tight italic opacity-90">
                      {data.priceCop || 'REQ_COTIZACIÓN'}
                    </div>
                  </div>

                  <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-2 gap-6">
                    <div className="px-6 py-4 bg-brand-emerald/10 border-2 border-brand-emerald/30 rounded-3xl text-[10px] font-black text-brand-emerald uppercase tracking-widest flex items-center justify-center gap-3">
                      <Shield size={16} /> SAFE_LINK
                    </div>
                    <div className="px-6 py-4 bg-brand-vivid/10 border-2 border-brand-vivid/30 rounded-3xl text-[10px] font-black text-brand-vivid uppercase tracking-widest flex items-center justify-center gap-3">
                      <Zap size={16} /> FAST_SYNC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Nodes / Modules Suggestions */}
        {allModules && (
          <div className="mt-60 space-y-20">
            <div className="flex justify-between items-end border-b border-white/10 pb-16">
               <div>
                  <span className="text-[11px] font-black text-brand-cyan uppercase tracking-[1em] mb-4 block">NEURAL NETWORK</span>
                  <h2 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter">Nodos <br /> Relacionados</h2>
               </div>
               <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="w-24 h-24 rounded-full glass-card border-white/10 flex items-center justify-center text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark transition-all">
                  <Zap size={40} />
               </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {allModules.filter(m => m.id !== data.id).slice(0, 3).map((m) => (
                  <div 
                    key={m.id} 
                    onClick={() => onSelectModule?.(m)}
                    className="group glass-card rounded-[64px] overflow-hidden border-2 border-white/5 cursor-pointer hover:border-brand-cyan/40 transition-all duration-700"
                  >
                     <div className="relative h-72 overflow-hidden">
                        <img src={m.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={m.title} />
                        <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <span className="px-8 py-4 bg-brand-cyan text-brand-dark font-black rounded-2xl uppercase tracking-widest text-xs">Sincronizar Nodo</span>
                        </div>
                     </div>
                     <div className="p-10 space-y-4">
                        <span className="text-[10px] font-black uppercase text-brand-cyan tracking-widest">{m.type.toUpperCase()}</span>
                        <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter leading-none group-hover:text-brand-cyan transition-colors">{m.title}</h4>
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
