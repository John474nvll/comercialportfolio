
import React from 'react';
import { Project, ModuleData } from '../types';
import { ExternalLink, Code2, Globe, Server, Smartphone, BarChart3, Star, Zap, Cpu, Search } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  onSelectProject: (module: ModuleData) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, onSelectProject }) => {
  const getProjectIcon = (category: string) => {
    switch (category) {
      case 'AI NODES': return <Cpu size={24} />;
      case 'DATA ARCH': return <Database size={24} />;
      case 'BACKEND': return <Server size={24} />;
      case 'MARKETING': return <Search size={24} />;
      case 'GAME DEV': return <Gamepad2 size={24} />;
      default: return <Globe size={24} />;
    }
  };

  return (
    <div id="projects" className="py-48 px-6 relative bg-gradient-to-b from-brand-dark to-[#040815] overflow-hidden reveal">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-vivid/5 blur-[200px] rounded-full pointer-events-none opacity-40 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[1000px] h-[1000px] bg-brand-cyan/5 blur-[250px] rounded-full pointer-events-none opacity-30 [animation-delay:3s]"></div>
      
      <div className="section-wrapper relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-40">
          <div className="space-y-10 animate-slide-up">
            <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full glass-card border-brand-vivid/30 text-brand-vivid text-[10px] font-black uppercase tracking-[0.8em] shadow-xl">
              <Zap size={16} className="animate-pulse" /> LIVE PRODUCTION SYSTEMS
            </div>
            <h3 className="text-8xl md:text-[14rem] font-display font-black text-white tracking-tighter uppercase leading-[0.75]">
              Universal<br />
              <span className="gradient-text-vibrant italic">Showcase</span>
            </h3>
          </div>
          <div className="lg:max-w-xl border-l-4 border-brand-vivid/40 pl-16 mb-6">
            <p className="text-slate-300 font-medium text-4xl leading-relaxed font-accent opacity-95 italic">
              "Cada ecosistema es una obra de ingeniería cinemática, validada para escalar sin límites bajo arquitectura Universal."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {projects.map((p, idx) => (
            <div 
              key={p.id} 
              className="group glass-card rounded-[80px] overflow-hidden border-2 border-white/5 hover:border-brand-vivid/40 transition-all duration-[1000ms] hover:shadow-[0_80px_160px_rgba(255,0,128,0.2)] cursor-pointer animate-slide-up relative"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="relative h-[480px] overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover transition-transform duration-[15000ms] group-hover:scale-125 brightness-[0.4] group-hover:brightness-[0.7]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent"></div>
                
                {/* Floating Tag */}
                <div className="absolute top-12 left-12">
                  <div className="flex items-center gap-4 px-8 py-4 rounded-full bg-brand-dark/80 backdrop-blur-3xl border-2 border-white/10 shadow-4xl transform group-hover:translate-x-4 transition-transform duration-700">
                     <Star size={16} className="text-brand-gold animate-pulse" fill="currentColor" />
                     <span className="text-white text-[12px] font-black uppercase tracking-[0.4em]">{p.category}</span>
                  </div>
                </div>

                {/* Quick Link Button */}
                <a 
                  href={p.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute top-12 right-12 w-16 h-16 rounded-3xl bg-white text-brand-dark flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-brand-vivid hover:text-white shadow-5xl z-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={24} />
                </a>

                {/* Tech Preview Bubble */}
                <div className="absolute bottom-12 left-12 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition-all duration-700 delay-100">
                   {p.techStack?.map((tag, tIdx) => (
                     <span key={tIdx} className="px-5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-3xl border border-white/20 text-[9px] font-black text-white uppercase tracking-widest">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
              
              <div 
                className="p-16 space-y-12 relative bg-brand-dark/40"
                onClick={() => onSelectProject({ type: 'project', id: p.id, title: p.name, content: p.description || '', image: p.image, link: p.url, details: p.stats?.map(s => `${s.label}: ${s.value}`) })}
              >
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 rounded-[40px] bg-brand-vivid/10 flex items-center justify-center text-brand-vivid group-hover:bg-brand-vivid group-hover:text-white transition-all duration-700 shadow-3xl group-hover:rotate-[45deg]">
                    {getProjectIcon(p.category)}
                  </div>
                  <div>
                    <h4 className="text-6xl font-display font-black text-white uppercase tracking-tighter leading-none group-hover:text-brand-vivid transition-colors">
                      {p.name}
                    </h4>
                    <p className="text-[12px] font-black uppercase text-slate-700 tracking-[0.6em] mt-3">DEPLOYED: 2025_CORE</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                   {p.stats?.map((s, sIdx) => (
                     <div key={sIdx} className="bg-white/5 rounded-[40px] p-8 border border-white/5 hover:bg-brand-vivid/10 transition-all group/stat">
                        <p className="text-[11px] font-black uppercase text-slate-600 tracking-widest mb-3 group-hover/stat:text-white">{s.label}</p>
                        <p className="text-4xl font-display font-black text-brand-cyan uppercase tracking-tighter leading-none group-hover/stat:scale-110 transition-transform">{s.value}</p>
                     </div>
                   ))}
                </div>

                <div className="pt-12 border-t border-white/10 flex items-center justify-between">
                  <div className="flex gap-6 text-slate-700">
                    <Code2 size={24} className="hover:text-brand-vivid transition-colors" />
                    <Globe size={24} className="hover:text-brand-cyan transition-colors" />
                    <Smartphone size={24} className="hover:text-brand-emerald transition-colors" />
                  </div>
                  <div className="flex items-center gap-6 px-12 py-6 bg-white text-brand-dark rounded-[35px] font-display font-black text-sm uppercase tracking-[0.3em] hover:bg-brand-vivid hover:text-white transition-all shadow-4xl group-hover:scale-110 active:scale-95">
                    ANALIZAR NODO <ArrowRight size={20} />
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

const Database = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
    <path d="M3 12A9 3 0 0 0 21 12"/>
  </svg>
);

const Gamepad2 = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/>
    <circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/>
    <rect x="2" y="6" width="20" height="12" rx="2"/>
  </svg>
);

const ArrowRight = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
  </svg>
);
