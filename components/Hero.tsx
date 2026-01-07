
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Rocket, ArrowRight, Sparkles, 
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { HeroSlide } from '../types';

interface HeroProps {
  slides: HeroSlide[];
  onExplore?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ slides, onExplore }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-32 overflow-hidden bg-brand-dark">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-brand-cyan/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-brand-vivid/10 rounded-full blur-[150px] animate-pulse-glow pointer-events-none"></div>

      <div className="section-wrapper w-full grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-center relative z-20">
        
        {/* Text Content Side */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-12 text-center lg:text-left">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-brand-cyan/20 text-brand-cyan text-[10px] font-black uppercase tracking-[0.5em] mx-auto lg:mx-0 shadow-[0_0_30px_rgba(0,223,216,0.2)]">
              <Sparkles size={14} className="text-brand-gold animate-pulse" /> Architecture Excellence 2025
            </div>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-9xl font-display font-black text-white uppercase tracking-[-0.05em] leading-[0.85] animate-slide-up [animation-delay:200ms]">
              {slides[activeSlide]?.title.split(' ')[0]} <br />
              <span className="gradient-text-vibrant italic block py-2">
                {slides[activeSlide]?.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="text-slate-300 text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium font-accent animate-slide-up [animation-delay:400ms]">
              {slides[activeSlide]?.desc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start pt-6 animate-slide-up [animation-delay:600ms]">
            <button 
              onClick={() => document.getElementById('quotation')?.scrollIntoView({behavior: 'smooth'})}
              className="group relative px-12 py-7 bg-white text-brand-dark font-display font-black rounded-3xl hover:scale-105 active:scale-95 transition-all shadow-[0_30px_60px_-15px_rgba(0,223,216,0.4)] flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-vivid opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <span className="relative z-10 group-hover:text-white transition-colors">Start Evolution</span>
              <Rocket size={18} className="relative z-10 group-hover:rotate-12 group-hover:text-white transition-all" />
            </button>
            
            <button 
              onClick={onExplore}
              className="group px-12 py-7 glass-card text-white font-display font-black rounded-3xl border border-white/10 hover:bg-white/5 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs"
            >
              The Blueprint <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

        {/* Cinematic Slider */}
        <div 
          className="lg:col-span-6 xl:col-span-5 relative h-[600px] md:h-[750px] w-full animate-slide-in-right"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
           <div className="relative w-full h-full perspective-2000">
              {slides.map((img, i) => (
                <div 
                  key={img.id} 
                  className={`absolute inset-0 transition-all duration-[1500ms] cubic-bezier(0.19, 1, 0.22, 1) transform rounded-[64px] md:rounded-[80px] overflow-hidden ${
                    activeSlide === i 
                    ? 'opacity-100 scale-100 translate-z-0 translate-x-0 rotate-0 z-30 shadow-[0_60px_100px_-25px_rgba(0,0,0,0.8)] border-2 border-white/10' 
                    : activeSlide === (i + 1) % slides.length 
                      ? 'opacity-30 scale-90 translate-x-32 -rotate-12 z-10 blur-xl translate-y-16'
                      : 'opacity-0 scale-75 -translate-x-32 rotate-12 z-0'
                  }`}
                >
                  <img src={img.src} className="w-full h-full object-cover brightness-[0.4] transition-transform duration-[20000ms] ease-linear" alt={img.tag} />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/20 to-transparent p-12 md:p-16 flex flex-col justify-end z-20">
                    <div className="space-y-6">
                      <span className="px-5 py-1.5 rounded-full bg-white/10 text-brand-cyan font-black text-[9px] tracking-[0.4em] w-fit uppercase border border-white/10 backdrop-blur-3xl">{img.tag}</span>
                      <h4 className="text-white font-display font-black text-6xl md:text-8xl uppercase tracking-tighter leading-[0.85]">{img.title}</h4>
                      <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed max-w-sm font-accent opacity-80">{img.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           
           <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-between px-8 z-40">
              <div className="flex gap-3">
                 {slides.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setActiveSlide(i)}
                      className={`h-1 rounded-full transition-all duration-1000 ${activeSlide === i ? 'w-20 bg-brand-cyan shadow-[0_0_15px_rgba(0,223,216,1)]' : 'w-4 bg-white/10'}`}
                    />
                 ))}
              </div>
              <div className="flex gap-4">
                 <button onClick={prevSlide} className="w-12 h-12 rounded-xl glass-card border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all hover:scale-110 active:scale-90"><ChevronLeft size={20} /></button>
                 <button onClick={nextSlide} className="w-12 h-12 rounded-xl glass-card border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all hover:scale-110 active:scale-90"><ChevronRight size={20} /></button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
