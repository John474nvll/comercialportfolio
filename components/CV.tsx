
import React from 'react';
import { ExperienceRecord, EducationRecord, Certification } from '../types';
import { Briefcase, GraduationCap, Award, CheckCircle2, Calendar, Globe, Rocket, Shield } from 'lucide-react';

interface CVProps {
  experiences: ExperienceRecord[];
  education: EducationRecord[];
  certifications: Certification[];
}

export const CV: React.FC<CVProps> = ({ experiences, education, certifications }) => {
  return (
    <div className="py-40 px-6 relative bg-slate-900/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-32">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-brand-pink uppercase tracking-[0.8em]">Professional Profile</h2>
            <h3 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
              Master<br />
              <span className="gradient-text-vibrant italic">Timeline</span>
            </h3>
          </div>
          <div className="lg:max-w-sm border-l-2 border-white/10 pl-10 space-y-6">
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Líder IT con más de 10 años de trayectoria técnica. Especialista en orquestar ecosistemas digitales complejos desde el Core hasta el UX final.
            </p>
            <div className="flex flex-wrap gap-4">
               {['React (90%)', 'Flutter (85%)', 'Python (97%)', 'IA & ML'].map(s => (
                 <span key={s} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-slate-300 uppercase tracking-widest">{s}</span>
               ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16">
          {/* Timeline Experience */}
          <div className="xl:col-span-8 space-y-12">
            <h4 className="flex items-center gap-4 text-2xl font-display font-black text-white uppercase tracking-widest mb-10">
               <Briefcase className="text-brand-pink" /> Experiencia Core
            </h4>
            
            <div className="space-y-12 relative border-l border-white/10 ml-4 pl-12 py-4">
              {experiences.map((exp, i) => (
                <div key={exp.id} className="relative group">
                  {/* Point */}
                  <div className="absolute -left-[53px] top-0 w-10 h-10 rounded-2xl bg-brand-dark border-2 border-brand-pink flex items-center justify-center text-brand-pink group-hover:bg-brand-pink group-hover:text-white transition-all shadow-xl">
                    {i + 1}
                  </div>
                  
                  <div className="p-10 rounded-[48px] glass-morphism border-white/5 hover:border-brand-pink/30 transition-all duration-500 border-glow-hover">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                      <div>
                        <h5 className="text-3xl font-display font-black text-white uppercase tracking-tight leading-none mb-2">{exp.role}</h5>
                        <p className="text-brand-pink font-mono text-[10px] font-black uppercase tracking-widest">{exp.company}</p>
                      </div>
                      <span className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Calendar size={12} /> {exp.period}
                      </span>
                    </div>
                    <p className="text-slate-400 text-lg font-medium leading-relaxed mb-8">{exp.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {exp.techStack.map(tag => (
                        <span key={tag} className="text-[8px] font-black uppercase tracking-[0.2em] bg-white/5 px-4 py-2 rounded-lg text-slate-500 group-hover:text-slate-300 transition-colors">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Education & Skills */}
          <div className="xl:col-span-4 space-y-12">
            
            {/* Education */}
            <div className="space-y-10">
              <h4 className="flex items-center gap-4 text-2xl font-display font-black text-white uppercase tracking-widest">
                 <GraduationCap className="text-brand-blue" /> Educación
              </h4>
              <div className="space-y-6">
                {education.map(edu => (
                  <div key={edu.id} className="p-8 rounded-[40px] glass-morphism border-white/5 hover:border-brand-blue/30 transition-all group">
                    <h5 className="text-xl font-display font-black text-white uppercase tracking-tight mb-2 leading-tight">{edu.degree}</h5>
                    <p className="text-[10px] font-black text-brand-blue uppercase tracking-widest mb-4">{edu.institution}</p>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certs Grid */}
            <div className="space-y-10">
              <h4 className="flex items-center gap-4 text-2xl font-display font-black text-white uppercase tracking-widest">
                 <Award className="text-brand-gold" /> Certificaciones
              </h4>
              <div className="grid grid-cols-1 gap-4">
                 {certifications.map(cert => (
                   <div key={cert.id} className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-gold/30 transition-all">
                      <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                         <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white uppercase tracking-tight leading-tight">{cert.name}</p>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">Status: Mastered // {cert.year}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            {/* Core Stats */}
            <div className="p-10 rounded-[48px] bg-gradient-to-br from-brand-blue/20 to-brand-vivid/20 border border-white/10 space-y-8 shadow-2xl">
               <h4 className="text-white font-display font-black text-2xl uppercase tracking-tighter">Efficiency Radar</h4>
               <div className="space-y-6">
                  {[
                    { label: 'Scalability Arch', val: 95, color: 'brand-blue' },
                    { label: 'AI Integration', val: 88, color: 'brand-emerald' },
                    { label: 'Full Stack Flow', val: 97, color: 'brand-cyan' }
                  ].map(stat => (
                    <div key={stat.label} className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">{stat.label}</span>
                          <span className="text-white">{stat.val}%</span>
                       </div>
                       <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full bg-${stat.color} transition-all duration-[2000ms] ease-out`} style={{ width: `${stat.val}%` }}></div>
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
