
import React from 'react';

export const CV: React.FC = () => {
  const experiences = [
    {
      year: '2022 - Now',
      role: 'Fullstack Architect',
      company: 'Universal Business Tech',
      desc: 'Escalado de arquitecturas en la nube y optimización masiva de paneles CRM.'
    },
    {
      year: '2020 - 2022',
      role: 'Senior Mobile Dev',
      company: 'Tech Solutions Global',
      desc: 'Liderazgo en apps nativas de alto rendimiento con integración de hardware.'
    },
    {
      year: '2018 - 2020',
      role: 'Web Specialist',
      company: 'Digital Factory',
      desc: 'Interfaces reactivas de vanguardia y despliegue de microservicios API.'
    }
  ];

  return (
    <div className="py-32 px-6 relative bg-slate-900/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-10 mb-24">
          <div className="space-y-4">
            <h2 className="text-sm font-black text-brand-pink uppercase tracking-[0.6em] mb-2">Proven Expertise</h2>
            <h3 className="text-6xl md:text-8xl font-display font-black dark:text-white tracking-tighter uppercase leading-[0.85]">Career<br /><span className="gradient-text italic">Timeline</span></h3>
          </div>
          <div className="flex gap-4">
            <button className="group px-10 py-5 glass border border-white/10 rounded-[32px] font-display font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-4">
              Download CV
              <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          {/* Left Column: Experience Timeline */}
          <div className="xl:col-span-8 space-y-10">
            {experiences.map((exp, i) => (
              <div key={i} className="group relative glass p-12 rounded-[56px] border border-white/5 bento-card overflow-hidden">
                <div className="absolute top-0 right-0 p-12 font-mono font-black text-white/5 text-[120px] tracking-tighter leading-none select-none">0{i+1}</div>
                <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
                  <div className="text-brand-pink font-display font-black text-2xl tracking-tighter whitespace-nowrap bg-brand-pink/10 px-6 py-2 rounded-2xl border border-brand-pink/20">{exp.year}</div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-display font-black text-white tracking-tight leading-none">{exp.role}</h4>
                    <p className="text-slate-400 font-mono font-bold uppercase tracking-[0.3em] text-[10px]">{exp.company}</p>
                    <p className="text-slate-400 text-lg leading-relaxed max-w-xl font-medium">{exp.desc}</p>
                    
                    <div className="flex gap-2 pt-4">
                      {['Scalability', 'Security', 'Fast-Delivery'].map(tag => (
                        <span key={tag} className="text-[8px] font-black uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/10 text-slate-500">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Dynamic Skills Dashboard */}
          <div className="xl:col-span-4 space-y-10">
            <div className="glass p-12 rounded-[56px] border border-white/5 bento-card">
              <h4 className="text-2xl font-display font-black text-white mb-10 tracking-tight uppercase">Tech Radar</h4>
              <div className="flex flex-wrap gap-3">
                {['React', 'Node.js', 'Typescript', 'Firebase', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Tailwind', 'DevOps'].map((skill) => (
                  <span key={skill} className="px-6 py-3 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-widest transition-all hover:bg-brand-purple hover:text-white cursor-default">{skill}</span>
                ))}
              </div>
            </div>

            <div className="glass p-12 rounded-[56px] border border-white/5 bento-card bg-gradient-to-br from-brand-blue/10 to-transparent">
              <h4 className="text-2xl font-display font-black text-white mb-10 tracking-tight uppercase">Efficiency</h4>
              <div className="space-y-8">
                {[
                  { label: 'Cloud Architecture', value: 95, color: 'brand-blue' },
                  { label: 'System Optimization', value: 90, color: 'brand-purple' },
                  { label: 'UI Precision', value: 98, color: 'brand-cyan' }
                ].map((stat) => (
                  <div key={stat.label} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{stat.label}</span>
                      <span className="text-2xl font-display font-black text-white leading-none">{stat.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full bg-${stat.color} transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)]`} style={{ width: `${stat.value}%` }}></div>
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
