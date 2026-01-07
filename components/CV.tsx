
import React from 'react';
import { ExperienceRecord, EducationRecord, Certification } from '../types';
import { Briefcase, GraduationCap, Award, CheckCircle2, Calendar, Target, Zap, Shield, Globe } from 'lucide-react';

interface CVProps {
  experiences: ExperienceRecord[];
  education: EducationRecord[];
  certifications: Certification[];
}

export const CV: React.FC<CVProps> = ({ experiences, education, certifications }) => {
  const skills = [
    { label: 'Python / ML', val: 97, color: 'brand-gold', neon: 'neon-border-pina' },
    { label: 'React / Fullstack', val: 90, color: 'brand-cyan', neon: 'neon-border-cian' },
    { label: 'Flutter / Mobile', val: 85, color: 'brand-emerald', neon: 'neon-border-kiwi' },
    { label: 'Swift / iOS', val: 70, color: 'brand-vivid', neon: 'neon-border-magenta' },
    { label: 'IT Security / Net', val: 92, color: 'brand-wine', neon: 'neon-border-vinotinto' }
  ];

  return (
    <div className="py-40 px-6 relative bg-slate-900/5 tex-circuit-pink overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-32">
          <div className="space-y-6">
            <h2 className="text-[11px] font-black text-brand-lime uppercase tracking-[0.8em] animate-pulse">System Administrator Profile</h2>
            <h3 className="text-7xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
              Master<br />
              <span className="gradient-text-vibrant italic">Architect</span>
            </h3>
          </div>
          <div className="lg:max-w-lg border-l-2 border-brand-lime/30 pl-12 space-y-8">
            <p className="text-slate-400 text-xl font-medium leading-relaxed font-accent">
              Líder IT con más de 10 años de trayectoria técnica. Especialista en orquestar ecosistemas digitales complejos desde el Core hasta el UX final, con base sólida en redes, seguridad y IA.
            </p>
            <div className="flex flex-wrap gap-4">
               {['PHP', 'Java', 'HTML5', 'SQL', 'Node.js', 'C++', 'Laravel'].map(s => (
                 <span key={s} className="px-6 py-2 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black text-slate-300 uppercase tracking-widest hover:border-brand-lime transition-colors">{s}</span>
               ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16">
          {/* Timeline Experience - Neon Uva/Wine */}
          <div className="xl:col-span-8 space-y-12">
            <h4 className="flex items-center gap-4 text-3xl font-display font-black text-white uppercase tracking-widest mb-10">
               <Briefcase className="text-brand-electric" /> Production History
            </h4>
            
            <div className="space-y-12 relative border-l-2 border-white/5 ml-6 pl-12 py-4">
              {experiences.map((exp, i) => (
                <div key={exp.id} className="relative group">
                  <div className={`absolute -left-[61px] top-0 w-12 h-12 rounded-2xl bg-brand-dark border-2 flex items-center justify-center text-white transition-all shadow-xl group-hover:scale-110 ${i % 2 === 0 ? 'border-brand-electric neon-border-uva' : 'border-brand-wine neon-border-vinotinto'}`}>
                    {i + 1}
                  </div>
                  
                  <div className="p-12 rounded-[56px] glass-card border-white/5 hover:border-white/20 transition-all duration-700 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                      <Zap size={120} />
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 relative z-10">
                      <div>
                        <h5 className="text-4xl font-display font-black text-white uppercase tracking-tight leading-none mb-3 group-hover:text-brand-cyan transition-colors">{exp.role}</h5>
                        <p className="text-brand-cyan font-accent text-[11px] font-black uppercase tracking-[0.3em]">{exp.company}</p>
                      </div>
                      <span className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
                        <Calendar size={14} className="text-brand-electric" /> {exp.period}
                      </span>
                    </div>
                    
                    <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 font-accent group-hover:text-white transition-colors">{exp.description}</p>
                    
                    <div className="flex flex-wrap gap-3 relative z-10">
                      {exp.techStack.map(tag => (
                        <span key={tag} className="text-[9px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/5 px-5 py-2.5 rounded-xl text-slate-500 group-hover:text-brand-cyan group-hover:border-brand-cyan/30 transition-all">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Education & Skills - Neon Pineapple/Kiwi/Lime */}
          <div className="xl:col-span-4 space-y-16">
            
            {/* Efficiency Radar - Real CV Stats */}
            <div className="p-12 rounded-[60px] glass-card border-2 neon-border-limon space-y-12 shadow-3xl bg-brand-lime/5">
               <div className="flex items-center gap-4">
                 <Target className="text-brand-lime" size={32} />
                 <h4 className="text-white font-display font-black text-3xl uppercase tracking-tighter">Skill Radar</h4>
               </div>
               <div className="space-y-8">
                  {skills.map(stat => (
                    <div key={stat.label} className="space-y-3">
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">{stat.label}</span>
                          <span className="text-white">{stat.val}%</span>
                       </div>
                       <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                          <div className={`h-full bg-${stat.color} transition-all duration-[3000ms] ease-out shadow-[0_0_15px_currentColor]`} style={{ width: `${stat.val}%` }}></div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Education - Neon Pineapple */}
            <div className="space-y-10">
              <h4 className="flex items-center gap-4 text-3xl font-display font-black text-white uppercase tracking-widest">
                 <GraduationCap className="text-brand-gold" /> Academy
              </h4>
              <div className="space-y-6">
                {education.map(edu => (
                  <div key={edu.id} className="p-10 rounded-[48px] glass-card border-2 neon-border-pina hover:bg-brand-gold/5 transition-all group cursor-default">
                    <h5 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-3 leading-tight group-hover:text-brand-gold transition-colors">{edu.degree}</h5>
                    <p className="text-[11px] font-black text-brand-gold uppercase tracking-[0.3em] mb-4 opacity-80">{edu.institution}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{edu.period}</span>
                      <Shield size={16} className="text-slate-800" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certs Grid - Neon Kiwi */}
            <div className="space-y-10">
              <h4 className="flex items-center gap-4 text-3xl font-display font-black text-white uppercase tracking-widest">
                 <Award className="text-brand-emerald" /> Mastery
              </h4>
              <div className="grid grid-cols-1 gap-6">
                 {certifications.map(cert => (
                   <div key={cert.id} className="flex items-center gap-8 p-8 rounded-[40px] glass-card border-2 neon-border-kiwi hover:bg-brand-emerald/5 transition-all group">
                      <div className="w-16 h-16 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:scale-110 transition-transform shadow-xl">
                         <CheckCircle2 size={32} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-lg font-display font-black text-white uppercase tracking-tight leading-tight group-hover:text-brand-emerald transition-colors">{cert.name}</p>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Status: Validated // {cert.year}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            {/* Networking Stats - Global Scope */}
            <div className="p-12 rounded-[56px] glass-card border-2 neon-border-cian bg-brand-cyan/5 text-center space-y-6">
               <Globe className="text-brand-cyan mx-auto" size={48} />
               <h5 className="text-2xl font-display font-black text-white uppercase tracking-tighter">Global Connectivity</h5>
               <p className="text-slate-500 text-xs font-black uppercase tracking-[0.4em]">Multi-Protocol Node Deployment Ready</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
