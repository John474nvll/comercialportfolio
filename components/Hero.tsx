
import React, { useState, useEffect } from 'react';
import { 
  Rocket, ArrowRight, Zap, ChevronRight, ChevronLeft, 
  ShieldCheck, Star, Users, TrendingUp, Sparkles,
  Bot, ShoppingCart, Code2, Search
} from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const galleryImages = [
    { 
      src: 'https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=2062', 
      alt: 'SEO Core Mastery', 
      tag: 'SEO CORE',
      title: 'Domina los Buscadores',
      desc: 'No solo es tráfico, es autoridad. Escalamos tu ranking en Google con ingeniería SEO de precisión.'
    },
    { 
      src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop', 
      alt: 'AI-Powered Sales Machines', 
      tag: 'AUTOMATION CORE',
      title: 'Vende mientras duermes',
      desc: 'Implementamos bots de IA que cierran ventas 24/7 en WhatsApp y Web.'
    },
    { 
      src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop', 
      alt: 'High Performance E-commerce', 
      tag: 'GROWTH ENGINE',
      title: 'E-commerce de Élite',
      desc: 'Tiendas ultra rápidas optimizadas para convertir cada clic en una transacción.'
    },
    { 
      src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop', 
      alt: 'Scalable Software Ecosystems', 
      tag: 'MASTER ARCHITECTURE',
      title: 'Software de Clase Mundial',
      desc: 'Construimos la infraestructura tecnológica que soporta el crecimiento global.'
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % galleryImages.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden bg-carbon">
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-purple/10 blur-[140px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[5%] right-[-5%] w-[500px] h-[500px] bg-brand-cyan/10 blur-[120px] rounded-full pointer-events-none animate-float"></div>
      
      <div className="section-wrapper w-full grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-center relative z-20">
        
        {/* Marketing Side */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-brand-purple/30 text-brand-purple text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl animate-in slide-in-from-left duration-700">
            <Sparkles size={14} className="animate-pulse" /> #1 Digital Growth Architect 2025
          </div>

          <div className="space-y-6">
            <h1 className="text-6xl sm:text-7xl xl:text-9xl font-display font-black tracking-tighter leading-[0.85] text-white uppercase animate-in fade-in slide-in-from-bottom duration-1000">
              Ignite Your<br />
              <span className="gradient-text-vibrant italic">Revenue</span>
            </h1>
          </div>

          <p className="text-slate-400 text-xl xl:text-2xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            No somos solo una agencia; somos tu <span className="text-white font-extrabold border-b-2 border-brand-cyan">partner de escala</span>. Convertimos tecnología compleja en rentabilidad líquida inmediata.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start pt-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
            <button 
              onClick={() => document.getElementById('quotation')?.scrollIntoView({behavior: 'smooth'})}
              className="group relative px-12 py-7 bg-white text-brand-dark font-display font-black rounded-[32px] hover:scale-105 active:scale-95 transition-all shadow-[0_30px_60px_-15px_rgba(255,255,255,0.2)] flex items-center justify-center gap-4 uppercase tracking-widest text-xs overflow-hidden"
            >
              <span className="relative z-10">Start Scaling Now</span>
              <Rocket size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-blue opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>
            
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}
              className="px-12 py-7 glass-card text-white font-display font-black rounded-[32px] border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-4 uppercase tracking-widest text-xs"
            >
              Our Solutions <ArrowRight size={20} />
            </button>
          </div>

          {/* Social Proof Mini Section */}
          <div className="pt-12 flex flex-wrap justify-center lg:justify-start items-center gap-10 opacity-60 animate-in fade-in duration-1000 delay-500">
             <div className="flex items-center gap-3">
               <div className="flex -space-x-3">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-black">U{i}</div>
                 ))}
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">50+ Projects Launched</span>
             </div>
             <div className="h-1 w-1 rounded-full bg-slate-800"></div>
             <div className="flex items-center gap-2">
               <Star size={14} className="text-amber-500 fill-amber-500" />
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Trust</span>
             </div>
          </div>
        </div>

        {/* Dynamic Showcase Side */}
        <div className="lg:col-span-6 xl:col-span-5 relative h-[600px] xl:h-[750px] w-full flex items-center justify-center perspective-1000">
           <div className="relative w-full h-full p-6 animate-in zoom-in duration-1000">
              {galleryImages.map((img, i) => (
                <div 
                  key={i} 
                  className={`absolute inset-0 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform rounded-[80px] overflow-hidden glass-card p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] ${
                    activeSlide === i 
                    ? 'opacity-100 scale-100 translate-x-0 rotate-0 z-20 pointer-events-auto' 
                    : 'opacity-0 scale-90 translate-x-20 -rotate-6 z-0 pointer-events-none'
                  }`}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover rounded-[72px] brightness-[0.45] transition-all duration-1000 group-hover:brightness-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent p-16 flex flex-col justify-end text-left">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-cyan font-black text-[9px] tracking-[0.4em] mb-6 w-fit uppercase">{img.tag}</span>
                    <h4 className="text-white font-display font-black text-4xl xl:text-6xl uppercase tracking-tighter leading-[0.9] mb-6">
                      {img.title}
                    </h4>
                    <p className="text-slate-300 text-lg font-medium leading-relaxed mb-10 max-w-sm">
                      {img.desc}
                    </p>
                    <div className="flex gap-4">
                       <div className={`h-1.5 rounded-full transition-all duration-1000 ${activeSlide === i ? 'w-24 bg-brand-cyan' : 'w-4 bg-white/10'}`}></div>
                       <div className={`h-1.5 rounded-full transition-all duration-1000 ${activeSlide === i ? 'w-8 bg-white/40' : 'w-4 bg-white/10'}`}></div>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           
           {/* Slider Navigation Icons */}
           <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30">
              {galleryImages.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveSlide(i)}
                  className={`h-2.5 rounded-full transition-all duration-700 ${activeSlide === i ? 'w-20 bg-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.6)]' : 'w-4 bg-white/10 hover:bg-white/30'}`}
                />
              ))}
           </div>
        </div>
      </div>

      {/* Services Fast-Ribbon */}
      <div className="mt-24 lg:mt-32 w-full max-w-[1600px] px-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
         <div className="glass-card rounded-[48px] border-white/5 p-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4 text-center group cursor-default">
               <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform"><Bot size={30} /></div>
               <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-1">AI Bots</h5>
                  <p className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">Automation</p>
               </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center group cursor-default">
               <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform"><ShoppingCart size={30} /></div>
               <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-1">E-commerce</h5>
                  <p className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">Growth</p>
               </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center group cursor-default">
               <div className="w-16 h-16 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:scale-110 transition-transform"><TrendingUp size={30} /></div>
               <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-1">SEO Tech</h5>
                  <p className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">Ranking</p>
               </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center group cursor-default">
               <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform"><Code2 size={30} /></div>
               <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Custom Apps</h5>
                  <p className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">Scalability</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
