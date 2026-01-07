
import React, { useState, useEffect } from 'react';
import { 
  Rocket, ArrowRight, Sparkles, 
  Bot, ShoppingCart, TrendingUp, Code2, 
  Star
} from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const galleryImages = [
    { 
      src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop', 
      tag: 'AUTOMATION',
      title: 'Vende mientras duermes',
      desc: 'Bots de IA que cierran ventas 24/7.'
    },
    { 
      src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop', 
      tag: 'GROWTH',
      title: 'E-commerce de Élite',
      desc: 'Tiendas optimizadas para convertir.'
    },
    { 
      src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop', 
      tag: 'ARCHITECTURE',
      title: 'Software de Clase Mundial',
      desc: 'Infraestructura que soporta tu éxito.'
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % galleryImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden bg-carbon">
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-purple/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="section-wrapper w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-20 items-center relative z-20">
        
        {/* Marketing Side */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-6 md:space-y-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-6 md:py-2.5 rounded-full glass-card border-brand-purple/30 text-brand-purple text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] mx-auto lg:mx-0">
            <Sparkles size={12} className="animate-pulse" /> #1 Growth Architect 2025
          </div>

          <h1 className="text-5xl sm:text-7xl xl:text-9xl font-display font-black tracking-tighter leading-[0.9] text-white uppercase animate-in fade-in slide-in-from-bottom duration-700">
            Ignite Your<br />
            <span className="gradient-text-vibrant italic">Revenue</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-2xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Transformamos tecnología compleja en <span className="text-white font-extrabold border-b-2 border-brand-cyan">rentabilidad líquida</span> inmediata para tu negocio.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button 
              onClick={() => document.getElementById('quotation')?.scrollIntoView({behavior: 'smooth'})}
              className="px-8 py-5 md:px-12 md:py-7 bg-white text-brand-dark font-display font-black rounded-3xl hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-4 uppercase tracking-widest text-[10px] md:text-xs"
            >
              Start Now <Rocket size={18} />
            </button>
            
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}
              className="px-8 py-5 md:px-12 md:py-7 glass-card text-white font-display font-black rounded-3xl border border-white/10 transition-all flex items-center justify-center gap-4 uppercase tracking-widest text-[10px] md:text-xs"
            >
              Solutions <ArrowRight size={18} />
            </button>
          </div>

          <div className="pt-8 flex flex-wrap justify-center lg:justify-start items-center gap-6 md:gap-10 opacity-60">
             <div className="flex items-center gap-2">
               <Star size={12} className="text-amber-500 fill-amber-500" />
               <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-500">Global Trust</span>
             </div>
             <div className="flex items-center gap-2">
               <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-500">50+ Solutions Delivered</span>
             </div>
          </div>
        </div>

        {/* Dynamic Showcase Side - Optimized for Mobile */}
        <div className="lg:col-span-6 xl:col-span-5 relative h-[350px] md:h-[500px] xl:h-[650px] w-full mt-8 md:mt-0">
           <div className="relative w-full h-full">
              {galleryImages.map((img, i) => (
                <div 
                  key={i} 
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] transform rounded-[40px] md:rounded-[60px] overflow-hidden glass-card ${
                    activeSlide === i 
                    ? 'opacity-100 scale-100 translate-x-0 rotate-0 z-20' 
                    : 'opacity-0 scale-95 translate-x-12 rotate-2 z-0'
                  }`}
                >
                  <img src={img.src} className="w-full h-full object-cover brightness-[0.4]" alt={img.tag} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-8 md:p-12 flex flex-col justify-end">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-brand-cyan font-black text-[8px] tracking-[0.3em] mb-4 w-fit uppercase border border-white/10">{img.tag}</span>
                    <h4 className="text-white font-display font-black text-3xl md:text-5xl uppercase tracking-tighter leading-none mb-3">{img.title}</h4>
                    <p className="text-slate-300 text-sm md:text-lg font-medium leading-tight">{img.desc}</p>
                  </div>
                </div>
              ))}
           </div>
           
           <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30">
              {galleryImages.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${activeSlide === i ? 'w-10 bg-brand-cyan shadow-[0_0_10px_#06b6d4]' : 'w-2 bg-white/20'}`}
                />
              ))}
           </div>
        </div>
      </div>

      {/* Fast Ribbon - Mobile Friendly Grid */}
      <div className="mt-20 w-full px-5 lg:px-10">
         <div className="glass-card rounded-[32px] p-6 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Bot />, label: 'AI Bots', color: 'brand-purple' },
              { icon: <ShoppingCart />, label: 'E-commerce', color: 'brand-blue' },
              { icon: <TrendingUp />, label: 'SEO Tech', color: 'brand-emerald' },
              { icon: <Code2 />, label: 'Custom Apps', color: 'brand-cyan' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 text-center">
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-${item.color}/10 flex items-center justify-center text-${item.color}`}>
                   {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                </div>
                <h5 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white leading-none">{item.label}</h5>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};
