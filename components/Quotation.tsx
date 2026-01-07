
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, ShoppingBag, Zap, 
  Globe, ShieldCheck, Loader2,
  Layers, Cpu, Mail, Send, History, Sparkles, ArrowRight,
  Database, Network, Activity, Monitor
} from 'lucide-react';
import { generateArchitectureProposal } from '../services/gemini';

interface Proposal {
  title: string;
  summary: string;
  deliverables: string[];
  techStack: string[];
  priceRange: string;
  timeline: string;
}

export const Quotation: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [status, setStatus] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleGenerateProposal = async () => {
    if (!name || !requirements) return;
    setIsGenerating(true);
    setStatus('ORCHESTRATING UNIVERSAL CORE...');
    
    const result = await generateArchitectureProposal(name, company || 'Independent Entity', requirements);
    
    if (result) {
      setProposal(result);
    }
    setIsGenerating(false);
    setStatus('');
  };

  const handleDispatch = () => {
    setIsSent(true);
    setStatus('ENCRYPTING UNIVERSAL PROTOCOLS...');
    
    setTimeout(() => {
      setStatus('DISPATCHING COPIES...');
      setTimeout(() => {
        const waMessage = `🚀 *UNIVERSAL PROPOSAL GENERATED*\n\n👤 *Client:* ${name}\n🏢 *Company:* ${company}\n📧 *Email:* ${email}\n\n📋 *Proposal:* ${proposal?.title}\n💰 *Investment:* ${proposal?.priceRange}\n⏳ *Timeline:* ${proposal?.timeline}\n\n_System: Universal Business Technology AI Node._`;
        window.open(`https://wa.me/573197368698?text=${encodeURIComponent(waMessage)}`, '_blank');
        setIsSent(false);
        setStatus('');
      }, 2000);
    }, 1500);
  };

  return (
    <div id="quotation" className="py-48 px-6 bg-[#020617] relative tex-matrix-gold overflow-hidden reveal">
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-cyan/10 blur-[180px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[1000px] h-[1000px] bg-brand-vivid/10 blur-[180px] rounded-full pointer-events-none animate-pulse"></div>

      <div className="section-wrapper relative z-10">
        <div className="text-center mb-32 space-y-10 max-w-5xl mx-auto animate-slide-up">
          <div className="inline-flex items-center gap-4 px-10 py-4 rounded-full glass-card border-brand-cyan/40 text-brand-cyan text-[12px] font-black uppercase tracking-[0.6em] shadow-[0_0_50px_rgba(0,223,216,0.3)] animate-float">
            <Cpu size={20} className="animate-spin-slow" /> 🔥 𝗨𝗡𝗜𝗩𝗘𝗥𝗦𝗔𝗟 — 𝗕𝗨𝗦𝗜𝗡𝗘𝗦𝗦 — TECH V5.2
          </div>
          <h2 className="text-7xl md:text-[10rem] font-display font-black text-white uppercase tracking-tighter leading-none">
            Architect <br />
            <span className="gradient-text-vibrant italic">Your Growth</span>
          </h2>
          <p className="text-slate-400 text-2xl md:text-3xl font-accent italic opacity-80 max-w-3xl mx-auto leading-relaxed">
            Inyecta tus requerimientos técnicos en el Hub de Universal Business y deja que nuestra IA diseñe tu ecosistema.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 items-start">
          
          <div className="xl:col-span-5 space-y-10 animate-in slide-in-from-left duration-1000">
            <div className="glass-card rounded-[70px] p-16 neon-border-pina space-y-12 bg-brand-gold/5 backdrop-blur-3xl transform hover:scale-[1.02] transition-all">
              <div className="flex items-center gap-8">
                 <div className="w-20 h-20 rounded-3xl bg-brand-gold/20 flex items-center justify-center text-brand-gold shadow-[0_0_30px_rgba(255,251,125,0.5)]">
                    <Layers size={40} />
                 </div>
                 <div>
                    <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Blueprint Input</h3>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Medellín Node // Deployment Active</p>
                 </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-500 ml-6">User Identity</label>
                  <input 
                    type="text" placeholder="Tu Nombre Completo" value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-[35px] px-10 py-7 text-white font-bold outline-none focus:neon-border-cian transition-all placeholder:text-slate-800 text-lg"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-500 ml-6">Corporate Origin</label>
                  <input 
                    type="text" placeholder="Empresa / Proyecto" value={company} onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-[35px] px-10 py-7 text-white font-bold outline-none focus:neon-border-limon transition-all placeholder:text-slate-800 text-lg"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-500 ml-6">Secure Gateway (Email)</label>
                  <input 
                    type="email" placeholder="email@universal.com" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-[35px] px-10 py-7 text-white font-bold outline-none focus:neon-border-magenta transition-all placeholder:text-slate-800 text-lg"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-500 ml-6">Technical Scope</label>
                  <textarea 
                    rows={5} placeholder="Describe el ecosistema que deseas escalar..." 
                    value={requirements} onChange={(e) => setRequirements(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-[50px] px-10 py-8 text-white font-bold outline-none focus:neon-border-uva transition-all placeholder:text-slate-800 resize-none text-lg"
                  />
                </div>

                <button 
                  onClick={handleGenerateProposal}
                  disabled={!name || !requirements || isGenerating}
                  className="w-full py-10 bg-white text-slate-950 rounded-[40px] font-display font-black text-2xl uppercase tracking-[0.2em] hover:bg-brand-gold hover:scale-[1.05] transition-all shadow-3xl flex items-center justify-center gap-6 group disabled:opacity-30"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={32} /> : (
                    <>
                      Scale Engine
                      <Sparkles size={32} className="group-hover:rotate-12 transition-transform text-brand-gold" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7 h-full">
            {!proposal && !isGenerating ? (
              <div className="h-[950px] glass-card rounded-[70px] neon-border-cian bg-brand-cyan/5 p-16 md:p-24 space-y-16 animate-in fade-in duration-1000 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <Network size={400} />
                </div>
                
                <div className="relative z-10 space-y-10">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-[30px] bg-brand-cyan/20 flex items-center justify-center text-brand-cyan animate-pulse">
                      <Monitor size={48} />
                    </div>
                    <div>
                      <h3 className="text-5xl font-display font-black text-white uppercase tracking-tighter">Universal Architect Hub</h3>
                      <p className="text-brand-cyan text-[11px] font-black uppercase tracking-[0.6em] mt-2">System Status: Ready for Initialization</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                     <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
                        <Activity className="text-brand-lime" size={24} />
                        <h4 className="text-white font-bold text-xl uppercase tracking-tighter">Live Telemetry</h4>
                        <p className="text-slate-500 text-sm font-medium">Arquitecturas optimizadas en tiempo real mediante LLMs de última generación.</p>
                     </div>
                     <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 space-y-4">
                        <Database className="text-brand-vivid" size={24} />
                        <h4 className="text-white font-bold text-xl uppercase tracking-tighter">Asset Processing</h4>
                        <p className="text-slate-500 text-sm font-medium">Gestión integral de recursos, costos y timelines para tu infraestructura.</p>
                     </div>
                  </div>

                  <div className="space-y-8 pt-10">
                     <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.4em] text-slate-600">
                        <span>Node Performance</span>
                        <span className="text-brand-emerald">99.9% Uptime</span>
                     </div>
                     <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-brand-cyan via-brand-vivid to-brand-gold w-3/4 animate-shimmer"></div>
                     </div>
                     <div className="flex justify-between items-center bg-white/5 p-8 rounded-[40px] border border-white/10">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                              <Zap size={24} />
                           </div>
                           <span className="text-white font-black uppercase tracking-widest text-sm">Deployment Ready</span>
                        </div>
                        <span className="text-slate-500 font-mono text-xs">LOC: MEDELLIN_CO</span>
                     </div>
                  </div>

                  <div className="pt-12 text-center">
                    <p className="text-slate-400 font-accent italic text-lg leading-relaxed max-w-sm mx-auto opacity-60">
                      "Ingresa tus datos a la izquierda para orquestar tu propuesta técnica cinemática instantáneamente."
                    </p>
                  </div>
                </div>
              </div>
            ) : isGenerating ? (
              <div className="h-[950px] glass-card rounded-[70px] neon-border-cian flex flex-col items-center justify-center text-center p-24 space-y-16 bg-brand-cyan/5">
                 <div className="relative">
                    <div className="w-56 h-56 rounded-[60px] border-4 border-brand-cyan/30 animate-spin-slow"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-brand-cyan">
                       <Cpu size={80} className="animate-pulse" />
                    </div>
                 </div>
                 <div className="space-y-8">
                    <p className="text-brand-cyan text-xl font-black uppercase tracking-[0.6em] animate-pulse">{status}</p>
                    <div className="w-80 h-3 bg-white/5 rounded-full overflow-hidden mx-auto border border-white/10">
                       <div className="h-full bg-brand-cyan animate-shimmer w-full"></div>
                    </div>
                 </div>
              </div>
            ) : (
              <div className="h-full glass-card rounded-[70px] neon-border-kiwi bg-brand-emerald/5 p-16 md:p-24 space-y-16 animate-slide-in-right shadow-[0_60px_120px_rgba(0,255,148,0.2)]">
                <div className="absolute top-10 right-10 text-brand-emerald opacity-20">
                   <Sparkles size={120} />
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-10 relative z-10">
                  <div className="space-y-4">
                    <h3 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter leading-none">{proposal.title}</h3>
                    <p className="text-brand-emerald text-[12px] font-black uppercase tracking-[0.6em]">Universal Business Tech Solution</p>
                  </div>
                  <div className="p-8 bg-brand-emerald/20 text-brand-emerald rounded-[35px] border-2 border-brand-emerald/40 shadow-[0_0_40px_rgba(0,255,148,0.5)]">
                     <ShieldCheck size={48} />
                  </div>
                </div>

                <div className="p-12 rounded-[50px] bg-white/5 border-2 neon-border-limon space-y-6 shadow-xl">
                  <p className="text-slate-300 text-2xl italic leading-relaxed font-accent">"{proposal.summary}"</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="space-y-10">
                    <h4 className="text-sm font-black text-slate-500 uppercase tracking-[0.4em] flex items-center gap-4">
                       <Zap size={20} className="text-brand-gold" /> Deliverables
                    </h4>
                    <ul className="space-y-6">
                      {proposal.deliverables.map((d, i) => (
                        <li key={i} className="flex items-center gap-5 text-xl text-white font-bold hover:translate-x-4 transition-all">
                           <div className="w-3 h-3 rounded-full bg-brand-emerald"></div> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-10">
                    <h4 className="text-sm font-black text-slate-500 uppercase tracking-[0.4em] flex items-center gap-4">
                       <Globe size={20} className="text-brand-cyan" /> Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-4">
                      {proposal.techStack.map((t, i) => (
                        <span key={i} className="px-6 py-3 bg-white/5 rounded-2xl text-[12px] font-black uppercase tracking-widest text-brand-cyan border-2 border-brand-cyan/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-white/10">
                   <div className="p-10 rounded-[45px] bg-brand-wine/10 neon-border-vinotinto">
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4">Investment</p>
                      <p className="text-6xl font-display font-black text-brand-gold">{proposal.priceRange} <span className="text-xl">USD</span></p>
                   </div>
                   <div className="p-10 rounded-[45px] bg-brand-electric/10 neon-border-uva">
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4">Phase Duration</p>
                      <p className="text-6xl font-display font-black text-brand-cyan">{proposal.timeline}</p>
                   </div>
                </div>

                <button 
                  onClick={handleDispatch}
                  disabled={isSent}
                  className={`w-full py-12 rounded-[45px] font-display font-black text-3xl uppercase tracking-[0.3em] shadow-3xl flex items-center justify-center gap-8 transition-all
                    ${isSent ? 'bg-brand-emerald text-white' : 'bg-brand-vivid text-white hover:scale-[1.05] neon-border-magenta shadow-brand-vivid/40'}`}
                >
                  {isSent ? <Loader2 className="animate-spin" size={40} /> : (
                    <>
                      <Send size={32} /> Dispatch Proposal
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
