
import React, { useState, useEffect } from 'react';
import { User, Order, Service, Project, PaymentConfig, Invoice } from '../types';
import { db } from '../services/db';
import { 
  repairSourceCode, generateMarketingContent, generateAppPrototype 
} from '../services/gemini';
import { 
  LogOut, Database, BarChart3, Activity, Settings, 
  Download, Upload, Plus, Edit3, Trash2, Zap, 
  FileText, ShieldCheck, DollarSign, Users,
  CheckCircle, Clock, Trash, Code, Sparkles, BrainCircuit,
  Terminal, Layout, Save, RefreshCw, Eye
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onUpdateData: () => void;
  dbData: {
    services: Service[];
    projects: Project[];
    payments: PaymentConfig;
    orders: Order[];
  };
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onUpdateData, dbData }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'content' | 'billing' | 'ai_studio' | 'builder'>('stats');
  const [invoices, setInvoices] = useState<Invoice[]>(db.getInvoices());
  
  // AI States
  const [repairCode, setRepairCode] = useState('');
  const [repairContext, setRepairContext] = useState('');
  const [repairResult, setRepairResult] = useState('');
  const [isRepairing, setIsRepairing] = useState(false);

  const [aiTopic, setAiTopic] = useState('');
  const [aiContentResult, setAiContentResult] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const [builderPrompt, setBuilderPrompt] = useState('');
  const [builderResult, setBuilderResult] = useState<any>(null);
  const [isBuilding, setIsBuilding] = useState(false);

  useEffect(() => {
    setInvoices(db.getInvoices());
  }, [activeTab]);

  const handleRepair = async () => {
    if (!repairCode) return;
    setIsRepairing(true);
    const result = await repairSourceCode(repairCode, repairContext);
    setRepairResult(result || 'Error en enlace neuronal.');
    setIsRepairing(false);
  };

  const handleAiContent = async () => {
    if (!aiTopic) return;
    setIsAiGenerating(true);
    const result = await generateMarketingContent(aiTopic);
    setAiContentResult(result || '');
    setIsAiGenerating(false);
  };

  const handleBuildPrototype = async () => {
    if (!builderPrompt) return;
    setIsBuilding(true);
    const result = await generateAppPrototype(builderPrompt);
    try {
      setBuilderResult(JSON.parse(result || '{}'));
    } catch(e) { setBuilderResult({ error: 'JSON Invalido' }); }
    setIsBuilding(false);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Master Control Bar */}
        <header className="glass-card rounded-[40px] p-8 flex flex-col lg:flex-row justify-between items-center gap-6 border-white/10 shadow-3xl bg-brand-dark/60 backdrop-blur-3xl sticky top-24 z-50">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-cyan via-brand-vivid to-brand-gold flex items-center justify-center text-white font-black text-2xl shadow-xl">
              {user.name[0]}
            </div>
            <div>
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter">Digital Solution v8.0</h2>
              <p className="text-brand-cyan text-[8px] font-black uppercase tracking-[0.4em] mt-1">Master: {user.name} // Status: Superuser</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 p-2 rounded-[28px] border border-white/10">
            {[
              { id: 'stats', icon: Activity, label: 'Nodes' },
              { id: 'content', icon: Database, label: 'Inventory' },
              { id: 'ai_studio', icon: Sparkles, label: 'AI Studio' },
              { id: 'builder', icon: Layout, label: 'App Builder' },
              { id: 'billing', icon: FileText, label: 'Billing' }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)} 
                className={`px-5 py-2.5 rounded-2xl text-[8px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-white text-brand-dark shadow-xl scale-105' : 'text-slate-500 hover:text-white'}`}
              >
                <tab.icon size={12} /> {tab.label}
              </button>
            ))}
            <button onClick={onLogout} className="p-2.5 rounded-2xl bg-brand-wine/20 text-brand-wine hover:bg-brand-wine hover:text-white transition-all"><LogOut size={16} /></button>
          </div>
        </header>

        {/* Tab Content */}
        <div className="animate-in fade-in duration-700">
          
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-cyan space-y-4">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Financial Ledger</span>
                  <div className="text-5xl font-display font-black text-white">${invoices.length} Invoices</div>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-emerald space-y-4">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Active Leads</span>
                  <div className="text-5xl font-display font-black text-white">{dbData.orders.length}</div>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-gold space-y-4">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Backup Status</span>
                  <div className="text-xs font-black text-brand-emerald">SYNCED TO LOCALSTORAGE</div>
                  <button onClick={() => db.exportDB()} className="text-[9px] font-black uppercase text-brand-cyan hover:underline">Exportar Ahora</button>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-vivid space-y-4">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">System Load</span>
                  <div className="text-5xl font-display font-black text-brand-cyan">0.02ms</div>
               </div>
            </div>
          )}

          {activeTab === 'ai_studio' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* Code Repair Tool */}
               <div className="glass-card rounded-[50px] p-12 border-white/10 space-y-8">
                  <div className="flex items-center gap-4 text-brand-cyan">
                    <Code size={32} />
                    <h4 className="text-2xl font-display font-black uppercase">Source Repair Node</h4>
                  </div>
                  <div className="space-y-4">
                    <textarea 
                      placeholder="Pega aquí el código fuente con bugs..." 
                      className="w-full bg-brand-dark/50 border border-white/10 rounded-3xl p-6 text-xs font-mono text-white outline-none focus:border-brand-cyan resize-none h-[250px]"
                      value={repairCode}
                      onChange={(e) => setRepairCode(e.target.value)}
                    />
                    <input 
                      placeholder="Contexto: ¿Qué debería hacer este código?" 
                      className="w-full bg-brand-dark/50 border border-white/10 rounded-2xl p-4 text-xs text-white"
                      value={repairContext}
                      onChange={(e) => setRepairContext(e.target.value)}
                    />
                    <button 
                      onClick={handleRepair}
                      disabled={isRepairing}
                      className="w-full py-4 bg-brand-cyan text-brand-dark font-black rounded-2xl flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-xl"
                    >
                      {isRepairing ? <RefreshCw className="animate-spin" /> : <ShieldCheck />} REPARAR NODO
                    </button>
                  </div>
                  {repairResult && (
                    <div className="p-6 bg-brand-dark border border-white/5 rounded-3xl text-xs text-slate-400 font-mono overflow-auto max-h-[300px] custom-scrollbar whitespace-pre-wrap">
                       {repairResult}
                    </div>
                  )}
               </div>

               {/* Marketing AI Creator */}
               <div className="glass-card rounded-[50px] p-12 border-white/10 space-y-8">
                  <div className="flex items-center gap-4 text-brand-vivid">
                    <Sparkles size={32} />
                    <h4 className="text-2xl font-display font-black uppercase">Content Studio IA</h4>
                  </div>
                  <div className="space-y-6">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Generador de Estrategia Publicitaria</p>
                     <input 
                       placeholder="Tema: Nueva tienda Next.js para retail..." 
                       className="w-full bg-brand-dark/50 border border-white/10 rounded-2xl p-4 text-xs text-white"
                       value={aiTopic}
                       onChange={(e) => setAiTopic(e.target.value)}
                     />
                     <button 
                      onClick={handleAiContent}
                      disabled={isAiGenerating}
                      className="w-full py-4 bg-brand-vivid text-white font-black rounded-2xl flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-xl"
                    >
                      {isAiGenerating ? <RefreshCw className="animate-spin" /> : <Zap />} GENERAR CAMPAÑA
                    </button>
                  </div>
                  {aiContentResult && (
                    <div className="p-8 bg-white/5 rounded-[40px] text-sm text-slate-300 leading-relaxed font-accent italic overflow-auto max-h-[400px]">
                       {aiContentResult}
                    </div>
                  )}
               </div>
            </div>
          )}

          {activeTab === 'builder' && (
            <div className="glass-card rounded-[64px] p-16 border-white/10 space-y-12">
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-brand-gold/20 flex items-center justify-center text-brand-gold shadow-2xl">
                    <BrainCircuit size={40} />
                  </div>
                  <div>
                    <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Web App Architect Builder</h4>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">System Generator v1.0</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5 space-y-8">
                     <div className="space-y-4">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-4">Prompt de Arquitectura</label>
                        <textarea 
                          placeholder="Ej. Una aplicación de gestión de inventarios para farmacias con dashboard de ventas..." 
                          className="w-full bg-brand-dark/50 border border-white/10 rounded-[40px] p-8 text-sm text-white outline-none focus:border-brand-gold resize-none h-[250px]"
                          value={builderPrompt}
                          onChange={(e) => setBuilderPrompt(e.target.value)}
                        />
                     </div>
                     <button 
                        onClick={handleBuildPrototype}
                        disabled={isBuilding}
                        className="w-full py-8 bg-brand-gold text-brand-dark font-display font-black text-2xl rounded-[40px] uppercase tracking-widest shadow-3xl hover:scale-105 transition-all"
                     >
                        {isBuilding ? <RefreshCw className="animate-spin" /> : 'CONSTRUIR PROTOTIPO'}
                     </button>
                  </div>

                  <div className="lg:col-span-7 bg-brand-dark/50 border border-white/5 rounded-[50px] p-10">
                     {builderResult ? (
                       <div className="space-y-10">
                          <div className="flex justify-between items-center border-b border-white/10 pb-6">
                             <h5 className="text-3xl font-display font-black text-brand-gold uppercase">{builderResult.name}</h5>
                             <Save className="text-slate-700 cursor-pointer hover:text-white" />
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                             <div className="space-y-4">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Modules</p>
                                <ul className="space-y-2">
                                   {builderResult.modules?.map((m: any, i: number) => <li key={i} className="text-xs text-white bg-white/5 p-3 rounded-xl border border-white/5">{m}</li>)}
                                </ul>
                             </div>
                             <div className="space-y-4">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tech Stack</p>
                                <ul className="space-y-2">
                                   {builderResult.techStack?.map((t: any, i: number) => <li key={i} className="text-xs text-brand-cyan bg-brand-cyan/10 p-3 rounded-xl border border-brand-cyan/20">{t}</li>)}
                                </ul>
                             </div>
                          </div>
                          <div className="pt-6 border-t border-white/10">
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Features Engine</p>
                             <div className="flex flex-wrap gap-3">
                                {builderResult.features?.map((f: any, i: number) => <span key={i} className="px-4 py-2 bg-white/5 text-[9px] font-bold text-slate-400 rounded-full border border-white/5">{f}</span>)}
                             </div>
                          </div>
                       </div>
                     ) : (
                       <div className="h-full flex flex-col items-center justify-center text-center opacity-20 space-y-6">
                          <Terminal size={100} />
                          <p className="text-xl font-display font-black uppercase">Esperando Prompt de Construcción</p>
                       </div>
                     )}
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="glass-card rounded-[64px] p-16 border-white/10 animate-in slide-in-from-bottom-10 space-y-12">
               <div className="flex justify-between items-center">
                  <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Commercial Ledger</h3>
                  <div className="flex gap-4">
                     <button onClick={() => db.exportDB()} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase text-white hover:bg-white/10">Export PDF/JSON</button>
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/10">
                           <th className="pb-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">ID Invoice</th>
                           <th className="pb-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">Client Identity</th>
                           <th className="pb-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">Product</th>
                           <th className="pb-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">Amount</th>
                           <th className="pb-8 text-[10px] font-black uppercase text-slate-500 tracking-widest">Method</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {invoices.map(inv => (
                          <tr key={inv.id} className="group hover:bg-white/5 transition-colors">
                             <td className="py-6 font-mono text-xs text-brand-cyan">{inv.id}</td>
                             <td className="py-6 font-bold text-white uppercase text-sm">{inv.clientName}</td>
                             <td className="py-6 text-slate-400 text-sm">{inv.productName}</td>
                             <td className="py-6 font-black text-brand-emerald">{inv.amountUsd}</td>
                             <td className="py-6">
                                <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-black text-slate-400 uppercase">{inv.paymentMethod}</span>
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in">
               <div className="glass-card rounded-[56px] p-12 border-white/5 space-y-10">
                  <div className="flex justify-between items-center border-b border-white/10 pb-8">
                     <h4 className="text-3xl font-display font-black text-white uppercase">Service Inventory</h4>
                     <button className="p-3 bg-brand-cyan rounded-xl text-brand-dark hover:scale-110 transition-transform"><Plus size={20} /></button>
                  </div>
                  <div className="space-y-4">
                     {dbData.services.map(s => (
                       <div key={s.id} className="p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-brand-cyan/40 transition-all">
                          <div className="flex items-center gap-6">
                             <div className="w-12 h-12 rounded-xl overflow-hidden"><img src={s.image} className="w-full h-full object-cover" /></div>
                             <span className="text-white font-bold uppercase tracking-tight text-sm">{s.title}</span>
                          </div>
                          <div className="flex gap-2">
                             <button className="p-2 text-slate-500 hover:text-brand-cyan"><Edit3 size={16} /></button>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
               
               <div className="glass-card rounded-[56px] p-12 border-white/5 flex flex-col items-center justify-center space-y-10 text-center">
                  <div className="w-32 h-32 rounded-[40px] bg-brand-cyan/20 flex items-center justify-center text-brand-cyan shadow-4xl animate-pulse">
                     <Settings size={64} />
                  </div>
                  <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter">System Configuration</h4>
                  <div className="grid grid-cols-2 gap-4 w-full">
                     <label className="flex items-center gap-4 p-6 glass-card rounded-3xl border-white/10 cursor-pointer hover:bg-white/5 transition-all">
                        <Upload className="text-brand-cyan" size={24} />
                        <div className="text-left">
                           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Import DB</p>
                           <input type="file" onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (res) => {
                                  if (db.importDB(res.target?.result as string)) {
                                    alert('Ecosistema Sincronizado.');
                                    onUpdateData();
                                  }
                                };
                                reader.readAsText(file);
                              }
                           }} className="hidden" />
                        </div>
                     </label>
                     <button onClick={() => db.exportDB()} className="flex items-center gap-4 p-6 glass-card rounded-3xl border-white/10 hover:bg-white/5 transition-all">
                        <Download className="text-brand-gold" size={24} />
                        <div className="text-left">
                           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Backup Cloud</p>
                        </div>
                     </button>
                  </div>
               </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
