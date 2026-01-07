
import React, { useState, useEffect } from 'react';
import { 
  Rocket, ArrowRight, Sparkles, 
  Zap, ShieldCheck, Globe, Star, ChevronRight,
  Cpu, Activity, Target, Shield, MousePointer2, Boxes
} from 'lucide-react';
import { HeroSlide } from '../types';

interface HeroProps {
  slides: HeroSlide[];
  onExplore?: () => void;
}

const GALAXY_IMAGES = [
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2022',
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072',
  'https://images.unsplash.com/photo-1506318137071-a8e063b4bcc0?q=80&w=2070',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072',
  'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2008'
];

const MASTER_ARCHITECT_IMG = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop';

export const Hero: React.FC<HeroProps> = ({ slides, onExplore }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 10000);
    const bgTimer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % GALAXY_IMAGES.length);
    }, 12000);
    return () => {
      clearInterval(slideTimer);
      clearInterval(bgTimer);
    };
  }, [slides.length]);

  return (
    <div className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Galaxy Background Slider */}
      <div className="absolute inset-0 -z-10">
        {GALAXY_IMAGES.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out ${bgIndex === idx ? 'opacity-100 scale-110' : 'opacity-0 scale-100'}`}
            style={{ 
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.3) saturate(1.4) contrast(1.1)'
            }}
          ></div>
        ))}
        {/* Parallax Starfield */}
        <div className="absolute inset-[-50%] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-15 animate-star-drift pointer-events-none"></div>
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(#00DFD8 1px, transparent 1px), linear-gradient(90deg, #00DFD8 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>
      </div>
      
      {/* Atmosphere Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-transparent to-brand-dark z-0"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,223,216,0.03)_0%,rgba(2,6,23,0.85)_100%)]"></div>

      <div className="section-wrapper w-full grid grid-cols-1 lg:grid-cols-12 gap-24 items-center relative z-20 pt-10 pb-20">
        
        {/* Text Hub */}
        <div className="lg:col-span-7 space-y-12 text-center lg:text-left">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-4 px-10 py-4 rounded-full glass-card border-brand-cyan/40 text-brand-cyan text-[12px] font-black uppercase tracking-[0.6em] mx-auto lg:mx-0 shadow-[0_0_60px_rgba(0,223,216,0.3)] bg-brand-cyan/10 backdrop-blur-3xl border-2 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <Sparkles size={18} className="text-brand-gold animate-pulse" /> 
              🔥 𝗗 𝗜 𝗚 𝗜 𝗧 𝗔 𝗟 — 𝗦 𝗢 𝗟 𝗨 𝗧 𝗜 𝗢 𝗡 V7.9.5
            </div>
          </div>

          <div className="space-y-6">
            <h1 className="text-[6.5rem] md:text-[10rem] xl:text-[13rem] font-display font-black text-white uppercase tracking-tighter leading-[0.75] animate-slide-up drop-shadow-[0_40px_80px_rgba(0,0,0,0.9)]">
              {slides[activeSlide]?.title.split(' ')[0]} <br />
              <span className="gradient-text-vibrant italic block py-6 drop-shadow-[0_0_30px_rgba(0,223,216,0.5)]">
                {slides[activeSlide]?.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="text-slate-200 text-2xl md:text-3xl xl:text-4xl max-w-4xl mx-auto lg:mx-0 leading-relaxed font-accent font-light opacity-90 animate-slide-up italic bg-brand-dark/40 backdrop-blur-md rounded-[40px] p-10 border border-white/5 inline-block shadow-2xl">
              <span className="text-brand-cyan font-bold">Architect Master Node.</span> <br />
              Orquestando ecosistemas de alto rendimiento con precisión intergaláctica.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start pt-10">
            <button 
              onClick={() => document.getElementById('catalog')?.scrollIntoView({behavior: 'smooth'})}
              className="group relative overflow-hidden px-16 py-10 rounded-[50px] flex items-center justify-center gap-6 text-white font-display font-black text-2xl uppercase tracking-[0.2em] shadow-[0_0_80px_rgba(0,223,216,0.4)] transition-all bg-gradient-to-r from-brand-blue to-brand-cyan hover:scale-105 active:scale-95 border-b-4 border-white/20"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <span>DOMINAR EL MERCADO</span>
              <Rocket size={32} className="group-hover:rotate-12 group-hover:translate-x-2 transition-transform" />
            </button>
            
            <button 
              onClick={onExplore}
              className="group px-14 py-10 glass-card text-white font-display font-black rounded-[50px] border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-6 uppercase tracking-[0.4em] text-sm backdrop-blur-3xl border-2 shadow-2xl relative"
            >
              VER ESTRUCTURA <ArrowRight size={28} className="group-hover:translate-x-3 transition-transform" />
            </button>
          </div>

          <div className="pt-24 flex flex-wrap justify-center lg:justify-start gap-12">
             <div className="flex items-center gap-5 text-[11px] font-black uppercase tracking-[0.5em] text-white/80 group bg-white/5 px-8 py-4 rounded-full border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all shadow-xl">
                <ShieldCheck className="text-brand-emerald group-hover:scale-125 transition-transform" size={24} /> CLOUD MASTER
             </div>
             <div className="flex items-center gap-5 text-[11px] font-black uppercase tracking-[0.5em] text-white/80 group bg-white/5 px-8 py-4 rounded-full border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all shadow-xl">
                <Zap className="text-brand-gold group-hover:scale-125 transition-transform" size={24} /> AI NATIVE
             </div>
             <div className="flex items-center gap-5 text-[11px] font-black uppercase tracking-[0.5em] text-white/80 group bg-white/5 px-8 py-4 rounded-full border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all shadow-xl">
                <Globe className="text-brand-cyan group-hover:scale-125 transition-transform" size={24} /> GLOBAL SCALE
             </div>
          </div>
        </div>

        {/* Visual Node */}
        <div className="lg:col-span-5 relative hidden lg:block perspective-1000">
           <div className="relative w-full aspect-[4/5] glass-card rounded-[100px] border-2 border-white/10 overflow-hidden shadow-[0_100px_200px_rgba(0,0,0,0.95)] animate-float-slow group transition-all duration-1000 hover:rotate-3 hover:scale-105">
              
              <img 
                src={MASTER_ARCHITECT_IMG} 
                className="w-full h-full object-cover transition-transform duration-[30000ms] group-hover:scale-110 scale-100 brightness-[0.7] group-hover:brightness-[1.0]" 
                alt="Master Architect Johnatan" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
              
              {/* Scifi Data Scan */}
              <div className="absolute inset-0 pointer-events-none opacity-50 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-cyan/60 animate-scanLine shadow-[0_0_20px_#00DFD8]"></div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-16 bg-gradient-to-t from-brand-dark via-brand-dark/95 to-transparent">
                 <div className="space-y-6">
                    <div className="w-20 h-2 bg-brand-cyan rounded-full mb-6 shadow-[0_0_40px_rgba(0,223,216,1)]"></div>
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[12px] font-black text-brand-cyan uppercase tracking-[1em]">CORE_READY</span>
                        <h4 className="text-6xl font-display font-black text-white uppercase tracking-tighter leading-none group-hover:text-brand-cyan transition-colors mt-2">
                          JOHNATAN <br /> <span className="text-brand-vivid">VALLEJO</span>
                        </h4>
                      </div>
                      <div className="w-20 h-20 rounded-3xl bg-brand-cyan/20 border-2 border-brand-cyan/40 flex items-center justify-center text-brand-cyan shadow-4xl group-hover:bg-brand-cyan group-hover:text-brand-dark transition-all">
                        <Boxes size={40} className="animate-pulse" />
                      </div>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="absolute -top-10 -right-10 w-44 h-44 glass-card rounded-[50px] border-4 border-brand-vivid animate-float flex flex-col items-center justify-center shadow-[0_0_80px_rgba(255,0,128,0.4)] z-30">
              <span className="text-[10px] font-black text-white uppercase tracking-widest mb-1">NODE_LVL</span>
              <span className="text-6xl font-display font-black text-white">12</span>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes scanLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1200%); }
        }
        .animate-scanLine { animation: scanLine 4s linear infinite; }
        .perspective-1000 { perspective: 1200px; }
      `}</style>
    </div>
  );
};
