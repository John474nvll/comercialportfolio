
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Rocket, ArrowRight, Sparkles, 
  ChevronLeft, ChevronRight, Zap, ShieldCheck
} from 'lucide-react';
import { HeroSlide } from '../types';

interface HeroProps {
  slides: HeroSlide[];
  onExplore?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ slides, onExplore }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  // URLs de video de demostración ultra-premium
  const videos = [
    'https://cdn.pixabay.com/video/2021/04/12/70860-536961448_large.mp4', // Dev abstract
    'https://cdn.pixabay.com/video/2020/09/23/50531-462140417_large.mp4'  // Digital structure
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative min-h-[110vh] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Video Background Layer */}
      <div className="absolute inset-0 z-0">
        <video 
          key={videos[activeSlide % videos.length]}
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-30 grayscale brightness-50 scale-110"
        >
          <source src={videos[activeSlide % videos.length]} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark"></div>
      </div>

      <div className="section-wrapper w-full grid grid-cols-1 lg:grid-cols-12 gap-20 items-center relative z-20">
        
        <div className="lg:col-span-7 space-y-12 text-center lg:text-left">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full glass-card border-brand-cyan/40 text-brand-cyan text-[11px] font-black uppercase tracking-[0.6em] mx-auto lg:mx-0 shadow-[0_0_50px_rgba(0,223,216,0.3)]">
              <Zap size={16} className="text-brand-gold animate-pulse" /> 2025 MASTER ARCHITECTURE NODE
            </div>
          </div>

          <div className="space-y-8">
            <h1 className="text-8xl md:text-[11rem] font-display font-black text-white uppercase tracking-tighter leading-[0.8] animate-slide-up [animation-delay:200ms]">
              {slides[activeSlide]?.title.split(' ')[0]} <br />
              <span className="gradient-text-vibrant italic block py-4 drop-shadow-[0_0_30px_rgba(255,0,128,0.3)]">
                {slides[activeSlide]?.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="text-slate-300 text-2xl md:text-3xl max-w-3xl mx-auto lg:mx-0 leading-relaxed font-accent font-medium opacity-90 animate-slide-up [animation-delay:400ms]">
              {slides[activeSlide]?.desc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start pt-10 animate-slide-up [animation-delay:600ms]">
            <button 
              onClick={() => document.getElementById('quotation')?.scrollIntoView({behavior: 'smooth'})}
              className="btn-buy group relative px-16 py-8 rounded-[40px] flex items-center justify-center gap-6"
            >
              <span>Escalar Ahora</span>
              <Rocket size={24} className="group-hover:rotate-12 transition-transform" />
            </button>
            
            <button 
              onClick={onExplore}
              className="group px-16 py-8 glass-card text-white font-display font-black rounded-[40px] border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-6 uppercase tracking-[0.3em] text-xs"
            >
              The Blueprint <ArrowRight size={24} className="group-hover:translate-x-3 transition-transform" />
            </button>
          </div>

          <div className="pt-16 flex flex-wrap justify-center lg:justify-start gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
             <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest"><ShieldCheck className="text-brand-emerald" /> Cloud Native</div>
             <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest"><Zap className="text-brand-gold" /> AI Optimized</div>
             <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest"><Sparkles className="text-brand-cyan" /> Ultra Fidelity</div>
          </div>
        </div>

        {/* Feature Visual */}
        <div className="lg:col-span-5 relative hidden lg:block animate-float-slow">
           <div className="relative w-full h-[700px] glass-card rounded-[80px] border-2 border-white/10 overflow-hidden shadow-[0_80px_160px_rgba(0,0,0,0.8)]">
              <img src={slides[activeSlide]?.src} className="w-full h-full object-cover transition-transform duration-[15000ms] scale-110 group-hover:scale-100" alt="Tech" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent p-16 flex flex-col justify-end">
                 <div className="space-y-4">
                    <span className="text-[10px] font-black text-brand-cyan uppercase tracking-[0.5em]">{slides[activeSlide]?.tag}</span>
                    <h4 className="text-4xl font-display font-black text-white uppercase tracking-tight">Active Ecosytem V5</h4>
                 </div>
              </div>
           </div>
           {/* Floating elements */}
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-vivid/20 blur-3xl rounded-full"></div>
           <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-cyan/20 blur-3xl rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
