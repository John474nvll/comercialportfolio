
import React, { useState } from 'react';
import { 
  ShieldCheck, Loader2,
  Layers, Cpu, Send, Sparkles,
  Network, HelpCircle, X, Zap, 
  Terminal, Code
} from 'lucide-react';
import { generateArchitectureProposal, getAIHelp } from '../services/gemini';
import { Order } from '../types';

interface Proposal {
  title: string;
  summary: string;
  deliverables: string[];
  techStack: string[];
  priceRange: string;
  timeline: string;
}

interface QuotationProps {
  onOrderGenerated?: (order: Order) => void;
}

export const Quotation: React.FC<QuotationProps> = ({ onOrderGenerated }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [status, setStatus] = useState('');
  const [isSent, setIsSent] = useState(false);
  
  const [showHelp, setShowHelp] = useState(false);
  const [helpQuery, setHelpQuery] = useState('');
  const [helpResponse, setHelpResponse] = useState('');
  const [isHelpLoading, setIsHelpLoading] = useState(false);

  const handleGenerateProposal = async () => {
    if (!name || !requirements) return;
    setIsGenerating(true);
    setStatus('CONECTANDO NODO DE ARQUITECTURA...');
    
    try {
      const result = await generateArchitectureProposal(name, company || 'Independiente', requirements);
      // Fixed: Parsing the JSON string result from Gemini API
      if (result) {
        try {
          const parsed = typeof result === 'string' ? JSON.parse(result) : result;
          setProposal(parsed);
        } catch (parseError) {
          console.error('Failed to parse proposal result', parseError);
          alert('Error al procesar la propuesta generada. Intente de nuevo.');
        }
      }
    } catch (e) {
      console.error(e);
      alert('Error de enlace neuronal. Reintenta.');
    } finally {
      setIsGenerating(false);
      setStatus('');
    }
  };

  const handleAIHelp = async () => {
    if (!helpQuery) return;
    setIsHelpLoading(true);
    try {
      const response = await getAIHelp(helpQuery);
      setHelpResponse(response || 'No se pudo obtener ayuda.');
    } catch (e) {
      setHelpResponse('Error de conexión con el nodo de IA.');
    } finally {
      setIsHelpLoading(false);
    }
  };

  const handleDispatch = () => {
    if (!proposal) return;
    setIsSent(true);
    setStatus('SYNCING TO UNIVERSAL HUB...');
    
    const newOrder: Order = {
      id: 'ORD-' + Math.floor(Math.random() * 9000),
      clientName: name,
      service: proposal.title,
      budget: proposal.priceRange,
      priority: 'Alta',
      objective: proposal.summary,
      date: new Date().toLocaleDateString(),
      status: 'Lead'
    };

    setTimeout(() => {
      onOrderGenerated?.(newOrder);
      const waMessage = `🚀 *UNIVERSAL PROPOSAL GENERATED*\n\n👤 *Client:* ${name}\n🏢 *Company:* ${company}\n📋 *Proposal:* ${proposal.title}\n💰 *Investment:* ${proposal.priceRange}\n⏳ *Timeline:* ${proposal.timeline}\n\n_System: Universal AI Agent._`;
      window.open(`https://wa.me/573205434546?text=${encodeURIComponent(waMessage)}`, '_blank');
      setIsSent(false);
      setStatus('');
      alert('Propuesta despachada y guardada en el Dashboard.');
    }, 2000);
  };

  return (
    <div id="quotation" className="py-48 px-6 bg-brand-dark relative overflow-hidden">
      
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#FFFB7D 1px, transparent 1px), linear-gradient(90deg, #FFFB7D 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

      {isGenerating && (
        <div className="fixed inset-0 z-[500] bg-brand-dark/95 backdrop-blur-3xl flex flex-col items-center justify-center">
          <div className="relative">
             <div className="w-48 h-48 rounded-full border-2 border-brand-cyan/20 border-t-brand-cyan animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <Cpu size={48} className="text-brand-cyan animate-pulse" />
             </div>
          </div>
          <p className="mt-12 text-brand-cyan font-display font-black text-2xl uppercase tracking-[0.5em] animate-pulse">{status}</p>
          <div className="mt-6 flex flex-col items-center text-slate-500 font-mono text-xs">
             <span>> ANALYZING REQUIREMENTS...</span>
             <span>> GENERATING MARKETING STRATEGY...</span>
             <span>> CALCULATING ROI & SCALABILITY...</span>
          </div>
        </div>
      )}

      <div className="section-wrapper relative z-10">
        <div className="text-center mb-32 space-y-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-4 px-10 py-4 rounded-full glass-card border-brand-cyan/40 text-brand-cyan text-[12px] font-black uppercase tracking-[0.6em] shadow-[0_0_50px_rgba(0,223,216,0.3)] animate-float">
            <Cpu size={20} className="animate-spin-slow" /> ESTRATEGIA UNIVERSAL V6.5
          </div>
          <h2 className="text-7xl md:text-[11rem] font-display font-black text-white uppercase tracking-tighter leading-none">
            Architect <br />
            <span className="gradient-text-vibrant italic">Universal Growth</span>
          </h2>
          <p className="text-slate-500 text-2xl font-accent max-w-2xl mx-auto italic font-medium">
            Propuestas dinámicas integrando SEO, Marketing Digital y Desarrollo de Software escalable orquestado por IA.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 items-start">
          <div className="xl:col-span-5 space-y-10">
            <div className="glass-card rounded-[70px] p-16 space-y-12 backdrop-blur-3xl relative overflow-hidden group">
              <div className="absolute -top-24 -left-24 w-60 h-60 bg-brand-cyan/10 blur-[100px] rounded-full"></div>
              
              <button 
                onClick={() => setShowHelp(true)}
                className="absolute top-10 right-10 w-16 h-16 rounded-[24px] bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan hover:bg-brand-cyan hover:text-white transition-all shadow-xl group"
              >
                <HelpCircle size={28} className="group-hover:rotate-12 transition-transform" />
              </button>

              <div className="flex items-center gap-8">
                 <div className="w-24 h-24 rounded-3xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan shadow-[0_0_30px_rgba(0,223,216,0.5)]">
                    <Layers size={48} />
                 </div>
                 <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Entrada del Nodo</h3>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-6">Identidad / Empresa</label>
                  <input type="text" placeholder="Ej. Tech Solutions" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-[35px] px-10 py-7 text-white font-bold outline-none focus:border-brand-cyan transition-all placeholder:text-slate-800 text-lg" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-6">Email Corporativo</label>
                  <input type="email" placeholder="email@dominio.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-[35px] px-10 py-7 text-white font-bold outline-none focus:border-brand-cyan transition-all placeholder:text-slate-800 text-lg" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-6">Definición de Requerimientos</label>
                  <textarea rows={5} placeholder="Ej. Necesito un E-commerce con integración DIAN y estrategia SEO..." value={requirements} onChange={(e) => setRequirements(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-[50px] px-10 py-8 text-white font-bold outline-none focus:border-brand-cyan transition-all placeholder:text-slate-800 resize-none text-lg" />
                </div>

                <button onClick={handleGenerateProposal} disabled={!name || !requirements || isGenerating} className="w-full py-12 bg-white text-brand-dark rounded-[40px] font-display font-black text-3xl uppercase tracking-[0.3em] hover:bg-brand-cyan hover:text-white hover:scale-[1.05] transition-all shadow-3xl flex items-center justify-center gap-8 group disabled:opacity-30">
                  <span>ORQUESTAR</span>
                  <Sparkles size={32} className="text-brand-gold animate-pulse" />
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            {proposal ? (
              <div className="glass-card rounded-[70px] bg-brand-emerald/5 p-16 md:p-24 space-y-16 animate-slide-in-right shadow-[0_60px_120px_rgba(0,255,148,0.2)] border-2 border-brand-emerald/20">
                <div className="flex justify-between items-start gap-10">
                  <h3 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter leading-none">{proposal.title}</h3>
                  <div className="p-10 bg-brand-emerald/20 text-brand-emerald rounded-[40px] border-2 border-brand-emerald/40 shadow-xl"><ShieldCheck size={56} /></div>
                </div>
                <p className="text-slate-300 text-3xl italic font-accent font-medium leading-relaxed">"{proposal.summary}"</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="p-12 rounded-[50px] bg-brand-wine/10 group hover:bg-brand-wine/20 transition-all border border-brand-wine/30">
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.5em] mb-6">Inversión Estimada</p>
                      <p className="text-7xl font-display font-black text-brand-gold">{proposal.priceRange}</p>
                   </div>
                   <div className="p-12 rounded-[50px] bg-brand-electric/10 group hover:bg-brand-electric/20 transition-all border border-brand-electric/30">
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.5em] mb-6">Tiempo de Despliegue</p>
                      <p className="text-7xl font-display font-black text-brand-cyan">{proposal.timeline}</p>
                   </div>
                </div>
                
                <div className="space-y-6">
                   <p className="text-[12px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-3"><Terminal size={16} /> Arquitectura Técnica Sugerida</p>
                   <div className="flex flex-wrap gap-4">
                      {proposal.techStack.map(t => (
                        <span key={t} className="px-8 py-3 rounded-2xl bg-white/5 border border-white/10 text-[11px] font-black text-white uppercase tracking-widest hover:border-brand-cyan transition-colors">{t}</span>
                      ))}
                   </div>
                </div>

                <button onClick={handleDispatch} disabled={isSent} className={`w-full py-14 rounded-[50px] font-display font-black text-4xl uppercase tracking-[0.4em] shadow-3xl flex items-center justify-center gap-10 transition-all ${isSent ? 'bg-brand-emerald text-white' : 'btn-buy text-white hover:scale-[1.05]'}`}>
                  {isSent ? <Loader2 className="animate-spin" size={48} /> : <><Send size={40} /> ADQUIRIR PROTOCOLO</>}
                </button>
                <p className="text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.6em]">Consúltanos para planes de marketing y SEO prioritario.</p>
              </div>
            ) : (
              <div className="h-full min-h-[900px] glass-card rounded-[70px] bg-brand-cyan/5 p-24 flex flex-col items-center justify-center text-center space-y-12 border-2 border-brand-cyan/20">
                 <div className="relative">
                    <Network size={160} className="text-brand-cyan opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Zap size={60} className="text-brand-cyan animate-pulse" />
                    </div>
                 </div>
                 <h3 className="text-6xl font-display font-black text-white uppercase tracking-tighter">Universal AI Architecture Hub</h3>
                 <p className="text-slate-500 text-2xl font-accent max-w-xl mx-auto italic font-medium leading-relaxed">
                   "Orquestando infraestructuras de alto impacto para negocios que dominan su nicho."
                 </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showHelp && (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-3xl" onClick={() => setShowHelp(false)}></div>
          <div className="relative w-full max-w-3xl glass-card rounded-[56px] border border-white/10 p-16 shadow-3xl animate-in zoom-in-95 duration-500 overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-cyan to-brand-vivid"></div>
             <button onClick={() => setShowHelp(false)} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors p-4"><X size={40} /></button>
             <h3 className="text-5xl font-display font-black text-white uppercase tracking-tighter mb-10 flex items-center gap-6">
                <Sparkles className="text-brand-cyan" /> AI Support Node
             </h3>
             <div className="space-y-10">
                <p className="text-slate-400 text-xl font-accent">¿Dudas sobre WordPress, SEO o Facturación Electrónica? Nuestro nodo IA tiene las respuestas.</p>
                <div className="flex gap-6">
                   <input value={helpQuery} onChange={e => setHelpQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAIHelp()} placeholder="¿Cómo integrar la DIAN en mi e-commerce?" className="flex-1 bg-white/5 border border-white/10 rounded-3xl px-10 py-6 text-white text-lg outline-none focus:border-brand-cyan" />
                   <button onClick={handleAIHelp} disabled={isHelpLoading} className="px-12 py-6 bg-brand-cyan text-brand-dark rounded-3xl font-display font-black uppercase text-sm hover:scale-105 active:scale-95 transition-all shadow-xl">CONSULTAR</button>
                </div>
                {helpResponse && (
                  <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-slate-200 text-lg leading-relaxed font-accent max-h-[400px] overflow-y-auto custom-scrollbar">
                    <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                       <Code size={20} className="text-brand-cyan" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Respuesta del Nodo AI</span>
                    </div>
                    {helpResponse}
                  </div>
                )}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
