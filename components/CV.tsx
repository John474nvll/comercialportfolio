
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
    { label: 'Cloud Architecture (Next.js/Node)', val: 98, color: 'brand-cyan' },
    { label: 'AI Engineering (LLMs/Agents)', val: 95, color: 'brand-emerald' },
    { label: 'E-commerce & Payments Gateways', val: 97, color: 'brand-vivid' },
    { label: 'SEO & Technical Marketing', val: 92, color: 'brand-gold' },
    { label: 'Mobile Native (Flutter/RN)', val: 88, color: 'brand-blue' }
  ];

  return (
    <div id="cv" className="py-60 px-6 relative bg-slate-900/5 overflow-hidden reveal">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-40">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full glass-card border-brand-cyan/30 text-brand-cyan text-[11px] font-black uppercase tracking-[0.8em] shadow-xl animate-pulse">
              <Shield size={16} /> MASTER PROFILE NODES
            </div>
            <h3 className="text-8xl md:text-[14rem] font-display font-black text-white tracking-tighter uppercase leading-[0.75]">
              Master<br />
              <span className="gradient-text-vibrant italic">Experience</span>
            </h3>
          </div>
          <div className="lg:max-w-2xl border-l-4 border-brand-cyan/40 pl-16 mb-6">
            <p className="text-slate-300 font-medium text-4xl leading-relaxed font-accent opacity-95 italic">
              "Liderando la vanguardia digital desde Medellín para el mundo. Una trayectoria forjada en la resolución de problemas complejos y el diseño de arquitecturas escalables."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-24">
          
          {/* Main Experience Timeline */}
          <div className="xl:col-span-8 space-y-16">
            <div className="flex items-center gap-6 mb-16">
               <Briefcase className="text-brand-cyan" size={40} />
               <h4 className="text-4xl font-display font-black text-white uppercase tracking-widest">Trayectoria Profesional</h4>
            </div>
            
            <div className="space-y-16 relative border-l-4 border-white/5 ml-8 pl-16 py-4">
              {experiences.map((exp, i) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[84px] top-0 w-16 h-16 rounded-[24px] bg-brand-dark border-4 flex items-center justify-center text-white transition-all shadow-xl group-hover:scale-110 border-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-dark`}>
                    <span className="font-display font-black text-xl">{i + 1}</span>
                  </div>
                  
                  <div className="p-16 rounded-[80px] glass-card border-2 border-white/5 hover:border-brand-cyan/40 transition-all duration-1000 shadow-5xl relative overflow-hidden group/card bg-white/5">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover/card:opacity-[0.1] transition-opacity duration-1000">
                      <Zap size={250} />
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12 relative z-10">
                      <div>
                        <h5 className="text-5xl font-display font-black text-white uppercase tracking-tighter leading-none mb-4 group-hover/card:text-brand-cyan transition-colors">{exp.role}</h5>
                        <div className="flex items-center gap-4">
                           <div className="w-8 h-8 rounded-lg bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                              <Globe size={16} />
                           </div>
                           <p className="text-brand-cyan font-accent text-[12px] font-black uppercase tracking-[0.5em]">{exp.company}</p>
                        </div>
                      </div>
                      <span className="px-8 py-4 rounded-3xl bg-brand-dark/80 backdrop-blur-3xl border-2 border-white/10 text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-4 shadow-xl">
                        <Calendar size={18} className="text-brand-cyan" /> {exp.period}
                      </span>
                    </div>
                    
                    <p className="text-slate-300 text-2xl font-medium leading-relaxed mb-12 font-accent group-hover/card:text-white transition-colors border-l-2 border-white/10 pl-8">{exp.description}</p>
                    
                    <div className="flex flex-wrap gap-4 relative z-10">
                      {exp.techStack.map(tag => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-[0.3em] bg-white/5 border-2 border-white/5 px-6 py-3 rounded-2xl text-slate-500 group-hover/card:text-brand-cyan group-hover/card:border-brand-cyan/40 transition-all">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Skills & Academic Nodes */}
          <div className="xl:col-span-4 space-y-20">
            
            {/* Skills Matrix */}
            <div className="p-16 rounded-[80px] glass-card border-4 border-brand-cyan/20 space-y-16 shadow-5xl bg-brand-cyan/5">
               <div className="flex items-center gap-6">
                 <Target className="text-brand-cyan" size={40} />
                 <h4 className="text-white font-display font-black text-4xl uppercase tracking-tighter">Skill Matrix</h4>
               </div>
               <div className="space-y-10">
                  {skills.map(stat => (
                    <div key={stat.label} className="space-y-4">
                       <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em]">
                          <span className="text-slate-400">{stat.label}</span>
                          <span className="text-brand-cyan">{stat.val}%</span>
                       </div>
                       <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                          <div className={`h-full bg-brand-cyan transition-all duration-[4000ms] ease-out shadow-[0_0_20px_#00DFD8]`} style={{ width: `${stat.val}%` }}></div>
                       </div>
                    </div>
                  ))}
               </div>
               <div className="pt-10 border-t border-white/10 text-center">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em]">SYNC_EFFICIENCY: 99.9%</p>
               </div>
            </div>

            {/* Academic Nodes */}
            <div className="space-y-12">
              <div className="flex items-center gap-6">
                 <GraduationCap className="text-brand-gold" size={36} />
                 <h4 className="text-white font-display font-black text-3xl uppercase tracking-widest">Formación Académica</h4>
              </div>
              <div className="space-y-8">
                {education.map(edu => (
                  <div key={edu.id} className="p-12 rounded-[60px] glass-card border-2 border-white/5 hover:border-brand-gold/40 hover:bg-brand-gold/5 transition-all group">
                    <h5 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-4 group-hover:text-brand-gold transition-colors leading-tight">{edu.degree}</h5>
                    <p className="text-[12px] font-black text-brand-gold uppercase tracking-[0.4em] mb-6 opacity-80">{edu.institution}</p>
                    <div className="flex justify-between items-center pt-6 border-t border-white/5">
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{edu.period}</span>
                      <Shield size={20} className="text-slate-800" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Grid */}
            <div className="space-y-12">
              <div className="flex items-center gap-6">
                 <Award className="text-brand-emerald" size={36} />
                 <h4 className="text-white font-display font-black text-3xl uppercase tracking-widest">Master Certifications</h4>
              </div>
              <div className="grid grid-cols-1 gap-6">
                 {certifications.map(cert => (
                   <div key={cert.id} className="flex items-center gap-8 p-10 rounded-[48px] glass-card border-2 border-white/5 hover:border-brand-emerald/40 hover:bg-brand-emerald/5 transition-all group shadow-2xl">
                      <div className="w-20 h-20 rounded-[28px] bg-brand-emerald/10 flex items-center justify-center text-brand-emerald group-hover:scale-110 group-hover:bg-brand-emerald group-hover:text-brand-dark transition-all shadow-xl">
                         <CheckCircle2 size={40} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-display font-black text-white uppercase tracking-tight group-hover:text-brand-emerald transition-colors leading-none">{cert.name}</p>
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">VALIDATED_OS // {cert.year}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
