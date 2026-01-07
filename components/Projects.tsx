
import React from 'react';
import { Project, ModuleData } from '../types';
import { ExternalLink, Code2, Globe, Server, Smartphone, BarChart3, Star } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  onSelectProject: (module: ModuleData) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, onSelectProject }) => {
  return (
    <div id="projects" className="py-48 px-6 relative bg-gradient-to-b from-brand-dark to-[#040815] tex-waves-purple overflow-hidden reveal">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-vivid/5 blur-[200px] pointer-events-none"></div>
      
      <div className="section-wrapper">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-32">
          <div className="space-y-6 animate-slide-up">
            <h2 className="text-[11px] font-black text-brand-vivid uppercase tracking-[1em]">Production Ecosystems</h2>
            <h3 className="text-7xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
              Universal<br />
              <span className="gradient-text-vibrant italic">Showcase</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-sm font-accent text-xl italic border-l-2 border-brand-vivid/30 pl-10 opacity-80 animate-slide-up [animation-delay:200ms]">
            Cada ecosistema es un experimento cinemático de alta fidelidad, diseñado para escalar sin límites bajo el sello de Universal Tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {projects.map((p, idx) => (
            <div 
              key={p.id} 
              onClick={() => onSelectProject({ type: 'project', id: p.id, title: p.name, content: p.description || '', image: p.image, link: p.url, details: p.stats?.map(s => `${s.label}: ${s.value}`) })}
              className="group glass-card rounded-[72px] overflow-hidden border border-white/5 hover:neon-border-magenta transition-all duration-700 hover:shadow-[0_60px_100px_rgba(255,0,128,0.15)] cursor-pointer animate-slide-up"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="relative h-[420px] overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 brightness-[0.5] group-hover:brightness-[0.8]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent"></div>
                <div className="absolute top-10 left-10">
                  <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-brand-dark/60 backdrop-blur-2xl border border-white/10 shadow-2xl">
                     <Star size={12} className="text-brand-gold animate-pulse" fill="currentColor" />
                     <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">{p.category}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-14 space-y-10 relative bg-brand-dark/20">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-[24px] bg-brand-vivid/10 flex items-center justify-center text-brand-vivid group-hover:bg-brand-vivid group-hover:text-white transition-all duration-500 shadow-xl">
                    <BarChart3 size={32} />
                  </div>
                  <div>
                    <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter leading-none group-hover:text-brand-vivid transition-colors">
                      {p.name}
                    </h4>
                    <p className="text-[11px] font-black uppercase text-slate-600 tracking-[0.4em] mt-2">Protocol: Enterprise 2025</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-5">
                   {p.stats?.map((s, idx) => (
                     <div key={idx} className="bg-white/5 rounded-[30px] p-6 border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">{s.label}</p>
                        <p className="text-2xl font-display font-black text-brand-cyan uppercase tracking-tighter leading-none">{s.value}</p>
                     </div>
                   ))}
                </div>

                <div className="pt-10 border-t border-white/10 flex items-center justify-between">
                  <div className="flex gap-5 text-slate-600">
                    <Code2 size={20} className="hover:text-brand-vivid transition-colors" />
                    <Globe size={20} className="hover:text-brand-cyan transition-colors" />
                    <Smartphone size={20} className="hover:text-brand-emerald transition-colors" />
                  </div>
                  <div className="flex items-center gap-4 px-10 py-5 bg-white text-brand-dark rounded-3xl font-display font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-vivid hover:text-white transition-all shadow-2xl group-hover:scale-105 active:scale-95">
                    Explore Node <ExternalLink size={16} />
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
