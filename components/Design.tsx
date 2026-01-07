
import React from 'react';
import { DesignService } from '../types';
import { Palette, Sparkles, Monitor } from 'lucide-react';

export const Design: React.FC = () => {
  const designs: DesignService[] = [
    { title: 'Cyber Branding', category: 'Brand', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071', tags: ['Logo', 'Color Kit'] },
    { title: 'Abstract UI Kit', category: 'Web', image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070', tags: ['Figma', 'UX'] },
    { title: 'Social Dynamics', category: 'Graphic', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974', tags: ['Motion', 'IG/FB'] },
    { title: 'Minimalist UX', category: 'Brand', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1964', tags: ['Style', 'Voice'] }
  ];

  return (
    <div className="py-32 relative overflow-hidden bg-slate-900/40">
      <div className="section-wrapper">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24">
          <div className="max-w-3xl">
            <h2 className="text-[10px] font-black text-brand-pink uppercase tracking-[0.8em] mb-6">Creative Studio</h2>
            <h3 className="text-7xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.8]">
              Design <br />
              <span className="gradient-text-vibrant italic">Aesthetics</span>
            </h3>
            <div className="flex flex-wrap gap-8 pt-6">
              <div className="flex items-center gap-3 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                <Palette size={20} className="text-brand-pink" /> Visual Identity
              </div>
              <div className="flex items-center gap-3 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                <Monitor size={20} className="text-brand-blue" /> Web Systems
              </div>
              <div className="flex items-center gap-3 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                <Sparkles size={20} className="text-brand-cyan" /> User Experience
              </div>
            </div>
          </div>
          <p className="text-slate-500 text-xl font-medium max-w-sm lg:pt-16 border-l border-white/10 pl-10 text-justify">
            Fusionamos la estética minimalista con la funcionalidad de alto rendimiento. Diseño que no solo se ve bien, sino que vende.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {designs.map((design, i) => (
            <div key={i} className="group relative h-[500px] rounded-[60px] overflow-hidden glass-card border-white/5 bento-card shadow-2xl">
              <img 
                src={design.image} 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0" 
                alt={design.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent p-12 flex flex-col justify-end">
                <div className="translate-y-6 group-hover:translate-y-0 transition-all duration-500">
                  <span className="bg-brand-pink/20 text-brand-pink text-[9px] font-black uppercase tracking-[0.3em] px-6 py-2 rounded-full mb-6 border border-brand-pink/20 backdrop-blur-md inline-block">Studio: {design.category}</span>
                  <h4 className="text-5xl font-display font-black text-white mb-6 uppercase tracking-tighter leading-none">{design.title}</h4>
                  <div className="flex gap-4">
                    {design.tags.map(t => (
                      <span key={t} className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest"># {t}</span>
                    ))}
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
