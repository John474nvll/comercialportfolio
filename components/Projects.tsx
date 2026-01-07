
import React from 'react';
import { Project, ModuleData } from '../types';
import { ExternalLink, Code2, Globe, Server, Smartphone } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  onSelectProject: (module: ModuleData) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, onSelectProject }) => {
  return (
    <div className="py-40 px-6 relative bg-gradient-to-b from-slate-950/80 to-slate-900/50">
      <div className="section-wrapper">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-32">
          <div className="space-y-6">
            <h2 className="text-[11px] font-black text-brand-purple uppercase tracking-[0.8em]">Successful Case Studies</h2>
            <h3 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
              Real World<br />
              <span className="gradient-text-vibrant italic">Impact</span>
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((p) => (
            <div 
              key={p.id} 
              onClick={() => onSelectProject({ type: 'project', id: p.id, title: p.name, content: p.description || '', image: p.image, link: p.url, details: p.stats?.map(s => `${s.label}: ${s.value}`) })}
              className="group glass-card rounded-[64px] overflow-hidden border border-white/10 hover:border-brand-purple/40 transition-all duration-700 hover:shadow-2xl cursor-pointer"
            >
              <div className="relative h-80 overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75" />
                <div className="absolute top-8 left-8"><span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full border border-white/20">{p.category}</span></div>
              </div>
              <div className="p-12 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple"><Code2 size={24} /></div>
                  <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter leading-none">{p.name}</h4>
                </div>
                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex gap-4"><Globe size={18} className="text-slate-600" /><Server size={18} className="text-slate-600" /><Smartphone size={18} className="text-slate-600" /></div>
                  <div className="flex items-center gap-4 px-8 py-4 bg-white text-brand-dark rounded-3xl font-display font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">Explore <ExternalLink size={16} /></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
