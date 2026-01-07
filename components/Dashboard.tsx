
import React, { useState, useEffect, useRef } from 'react';
import { User, Transaction, SystemLog } from '../types';
import { 
  Terminal, Server, ShieldCheck, Database, 
  Layers, BellRing, UserCircle, 
  LogOut, TrendingUp, CreditCard, Download, 
  Mail, Search, CheckCircle2, AlertCircle,
  Globe, RefreshCcw, Activity, Cpu, 
  ArrowUpRight, BarChart3, Lock
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'console' | 'finance' | 'nexus'>('console');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);
  const isAdmin = user.email === 'john474nvallejo@gmail.com';

  useEffect(() => {
    // Mock Data Expansion
    const initialData: Transaction[] = [
      { id: 'TX-9901', clientName: 'Alexander Pierce', clientEmail: 'alex@company.com', amount: 550, date: '2024-05-15', status: 'completed', services: ['E-commerce Master'], method: 'PayPal' },
      { id: 'TX-9902', clientName: 'Maria Garcia', clientEmail: 'maria@web.es', amount: 300, date: '2024-05-16', status: 'completed', services: ['Growth & SEO'], method: 'Binance' },
      { id: 'TX-9903', clientName: 'Tech Innovators', clientEmail: 'info@tech.com', amount: 1200, date: '2024-05-18', status: 'processing', services: ['Custom Fullstack'], method: 'Nequi' },
      { id: 'TX-9904', clientName: 'Global Retail', clientEmail: 'ops@retail.io', amount: 2450, date: '2024-05-20', status: 'completed', services: ['AI Bot Integration'], method: 'Stripe' },
    ];
    setTransactions(initialData);

    const initialLogs: SystemLog[] = [
      { id: 'L1', timestamp: '10:45:01', level: 'info', message: 'Auth engine initialized', origin: 'GATEWAY' },
      { id: 'L2', timestamp: '10:45:04', level: 'success', message: 'Firebase context synchronized', origin: 'DB-SYNC' },
      { id: 'L3', timestamp: '10:46:12', level: 'warn', message: 'High latency detected in Tokyo Node', origin: 'CDN-EDGE' },
    ];
    setLogs(initialLogs);

    // Simulated log stream
    const interval = setInterval(() => {
      const newLog: SystemLog = {
        id: Math.random().toString(),
        timestamp: new Date().toLocaleTimeString(),
        level: Math.random() > 0.8 ? 'warn' : 'info',
        message: `Heartbeat received from ${['WP-CLUSTER', 'AI-ENGINE', 'PAY-CORE'][Math.floor(Math.random()*3)]}`,
        origin: 'SYSTEM'
      };
      setLogs(prev => [...prev.slice(-15), newLog]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen pt-28 pb-12 px-4 md:px-10 bg-carbon overflow-hidden">
      <div className="section-wrapper max-w-[1600px]">
        {/* Header Superior - Identity Bar */}
        <div className="glass-card rounded-[40px] md:rounded-[64px] p-8 md:p-12 mb-12 flex flex-col xl:flex-row gap-8 items-center justify-between border-white/5 shadow-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 blur-[80px] rounded-full group-hover:bg-brand-purple/10 transition-all"></div>
          
          <div className="flex items-center gap-6 w-full xl:w-auto relative z-10">
            <div className="relative">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-[32px] bg-gradient-to-br from-brand-purple to-brand-blue p-[2px] shadow-2xl animate-float">
                <div className="w-full h-full rounded-[30px] bg-slate-900 flex items-center justify-center font-display font-black text-white text-3xl">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-emerald rounded-full border-4 border-slate-950 animate-pulse"></div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl md:text-4xl font-display font-black text-white uppercase tracking-tighter">
                  {isAdmin ? 'Ecosystem Master' : 'Client Terminal'}
                </h2>
                <span className="hidden md:block text-[9px] font-black uppercase bg-white/5 border border-white/10 px-4 py-1 rounded-full text-slate-500 tracking-[0.3em]">
                  UID: {user.id}
                </span>
              </div>
              <p className="text-slate-400 font-mono text-xs mt-1 flex items-center gap-2">
                <Activity size={12} className="text-brand-emerald" /> System Operational // Node-JS-18-X
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full xl:w-auto relative z-10">
             <button 
              onClick={() => setActiveTab('console')} 
              className={`flex-1 xl:flex-none px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${activeTab === 'console' ? 'bg-white text-slate-950 shadow-[0_20px_40px_rgba(255,255,255,0.1)] scale-105' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}
             >
                <Cpu size={14} /> Core Deploy
             </button>
             <button 
              onClick={() => setActiveTab('finance')} 
              className={`flex-1 xl:flex-none px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${activeTab === 'finance' ? 'bg-white text-slate-950 shadow-[0_20px_40px_rgba(255,255,255,0.1)] scale-105' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}
             >
                <BarChart3 size={14} /> Finance API
             </button>
             <button 
              onClick={() => setActiveTab('nexus')} 
              className={`flex-1 xl:flex-none px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${activeTab === 'nexus' ? 'bg-white text-slate-950 shadow-[0_20px_40px_rgba(255,255,255,0.1)] scale-105' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}
             >
                <Globe size={14} /> Nexus
             </button>
             <button onClick={onLogout} className="px-6 py-4 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all">
                <LogOut size={16} />
             </button>
          </div>
        </div>

        {/* Tab Content - Logic */}
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          {activeTab === 'console' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Terminal Logs */}
              <div className="lg:col-span-8 glass-card rounded-[48px] border-white/10 p-10 bg-slate-950/40 relative overflow-hidden group">
                 <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                    <h3 className="text-lg font-display font-black text-white uppercase tracking-widest flex items-center gap-3">
                       <Terminal size={20} className="text-brand-purple" /> sys_events.log
                    </h3>
                    <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-rose-500/30"></div>
                       <div className="w-3 h-3 rounded-full bg-amber-500/30"></div>
                       <div className="w-3 h-3 rounded-full bg-emerald-500/30"></div>
                    </div>
                 </div>
                 
                 <div className="font-mono text-[11px] h-[400px] overflow-y-auto space-y-2 custom-scrollbar pr-4">
                    {logs.map((log) => (
                      <div key={log.id} className="flex gap-4 group/item">
                        <span className="text-slate-600">[{log.timestamp}]</span>
                        <span className={`font-black ${log.level === 'success' ? 'text-brand-emerald' : log.level === 'warn' ? 'text-amber-500' : 'text-brand-blue'}`}>
                          {log.origin}::{log.level.toUpperCase()}
                        </span>
                        <span className="text-slate-300 group-hover/item:text-white transition-colors">{log.message}</span>
                      </div>
                    ))}
                    <div ref={logEndRef}></div>
                 </div>

                 <div className="mt-8 flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Listening on port 8080...</span>
                 </div>
              </div>

              {/* Server Stats */}
              <div className="lg:col-span-4 space-y-8">
                 <div className="glass-card rounded-[40px] p-8 border-brand-blue/20 bg-gradient-to-br from-brand-blue/5 to-transparent">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Resource Allocation</h4>
                    <div className="space-y-6">
                       {[
                         { label: 'CPU Usage', value: 42, color: 'brand-blue' },
                         { label: 'Cloud RAM', value: 68, color: 'brand-purple' },
                         { label: 'SSD Throughput', value: 12, color: 'brand-cyan' }
                       ].map(stat => (
                         <div key={stat.label} className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black uppercase">
                               <span className="text-slate-400">{stat.label}</span>
                               <span className="text-white">{stat.value}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                               <div className={`h-full bg-${stat.color} transition-all duration-1000`} style={{ width: `${stat.value}%` }}></div>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="glass-card rounded-[40px] p-8 space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-3">
                       <ShieldCheck size={16} className="text-brand-emerald" /> Gateway Integrity
                    </h4>
                    <div className="space-y-3">
                       {['Firebase Core', 'Meta Cloud API', 'Stripe Connect'].map(api => (
                         <div key={api} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                            <span className="text-xs font-bold text-slate-300">{api}</span>
                            <span className="text-[8px] font-black bg-brand-emerald/20 text-brand-emerald px-2 py-0.5 rounded-full">ACTIVE</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="space-y-10">
               {/* Financial Metrics */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-card p-10 rounded-[48px] border-l-4 border-l-brand-emerald bg-gradient-to-r from-brand-emerald/5 to-transparent relative overflow-hidden group">
                     <div className="absolute -right-4 -bottom-4 text-white/5 rotate-12 group-hover:scale-110 transition-transform"><TrendingUp size={160} /></div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Total Liquid Assets</p>
                     <div className="flex items-baseline gap-3 relative z-10">
                        <span className="text-6xl font-display font-black text-white tracking-tighter">${totalRevenue}</span>
                        <span className="text-xl font-bold text-brand-emerald tracking-widest">USD</span>
                     </div>
                  </div>
                  <div className="glass-card p-10 rounded-[48px] border-l-4 border-l-brand-purple bg-gradient-to-r from-brand-purple/5 to-transparent relative overflow-hidden group">
                     <div className="absolute -right-4 -bottom-4 text-white/5 -rotate-12 group-hover:scale-110 transition-transform"><Layers size={160} /></div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Active Deployments</p>
                     <div className="flex items-baseline gap-3 relative z-10">
                        <span className="text-6xl font-display font-black text-white tracking-tighter">{transactions.length}</span>
                        <span className="text-xl font-bold text-brand-purple tracking-widest">ECOS</span>
                     </div>
                  </div>
                  <div className="glass-card p-10 rounded-[48px] border-l-4 border-l-brand-blue bg-gradient-to-r from-brand-blue/5 to-transparent relative overflow-hidden group">
                     <div className="absolute -right-4 -bottom-4 text-white/5 group-hover:scale-110 transition-transform"><BellRing size={160} /></div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Pending Pipeline</p>
                     <div className="flex items-baseline gap-3 relative z-10">
                        <span className="text-6xl font-display font-black text-white tracking-tighter">04</span>
                        <span className="text-xl font-bold text-brand-blue tracking-widest">REQ</span>
                     </div>
                  </div>
               </div>

               {/* Transactions Table Expansion */}
               <div className="glass-card rounded-[56px] overflow-hidden border-white/10 shadow-3xl">
                  <div className="p-10 border-b border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8 bg-slate-900/40">
                    <div className="space-y-1">
                       <h3 className="text-2xl font-display font-black text-white uppercase tracking-widest flex items-center gap-4">
                          <CreditCard size={24} className="text-brand-emerald" /> financial_ledger.bin
                       </h3>
                       <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest ml-10">SHA-256 Encrypted Transcriptions</p>
                    </div>
                    <div className="relative w-full lg:w-[450px]">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search ledger by client, ID or module..."
                        className="w-full bg-slate-950/50 border border-white/10 rounded-2xl pl-16 pr-8 py-5 text-sm text-white focus:border-brand-emerald outline-none transition-all placeholder:text-slate-700"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                         <tr className="border-b border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                           <th className="px-10 py-8">Entity Identifier</th>
                           <th className="px-6 py-8">Deployment Module</th>
                           <th className="px-6 py-8">Quantum Value</th>
                           <th className="px-6 py-8">System Status</th>
                           <th className="px-10 py-8 text-right">Gateway Access</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                         {transactions.map((tx) => (
                           <tr key={tx.id} className="group hover:bg-white/[0.03] transition-colors">
                             <td className="px-10 py-8">
                                <div className="font-display font-black text-white text-xl uppercase tracking-tighter group-hover:text-brand-cyan transition-colors">{tx.id}</div>
                                <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">{tx.clientName} // {tx.method}</div>
                             </td>
                             <td className="px-6 py-8">
                                <span className="text-[9px] font-black text-slate-300 bg-white/5 px-4 py-2 rounded-xl border border-white/10 group-hover:border-brand-blue/30 transition-all uppercase tracking-widest">
                                   {tx.services[0]}
                                </span>
                             </td>
                             <td className="px-6 py-8">
                                <div className="text-2xl font-display font-black text-white tracking-tighter">${tx.amount}</div>
                                <div className="text-[9px] text-brand-emerald font-black uppercase tracking-widest">Verified Assets</div>
                             </td>
                             <td className="px-6 py-8">
                                <div className={`flex items-center gap-3 text-[9px] font-black uppercase tracking-widest ${tx.status === 'completed' ? 'text-brand-emerald' : tx.status === 'processing' ? 'text-brand-blue animate-pulse' : 'text-amber-500'}`}>
                                   <div className={`w-2 h-2 rounded-full ${tx.status === 'completed' ? 'bg-brand-emerald shadow-[0_0_8px_#10b981]' : tx.status === 'processing' ? 'bg-brand-blue shadow-[0_0_8px_#3b82f6]' : 'bg-amber-500'}`}></div>
                                   {tx.status}
                                </div>
                             </td>
                             <td className="px-10 py-8 text-right">
                                <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                   <button className="p-4 rounded-xl glass-card hover:bg-white hover:text-slate-950 transition-all shadow-xl"><Download size={18} /></button>
                                   <button className="p-4 rounded-xl glass-card hover:bg-brand-blue hover:text-white transition-all shadow-xl"><Mail size={18} /></button>
                                </div>
                             </td>
                           </tr>
                         ))}
                       </tbody>
                    </table>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'nexus' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
               <div className="glass-card rounded-[48px] p-12 space-y-10 border-white/10 h-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple to-brand-blue"></div>
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-widest">Global Traffic Node</h3>
                  <div className="space-y-8">
                     {[
                       { loc: 'Bogotá, CO', traffic: '1.2 TB', health: 98, trend: 'up' },
                       { loc: 'Miami, US', traffic: '850 GB', health: 94, trend: 'up' },
                       { loc: 'Madrid, ES', traffic: '420 GB', health: 100, trend: 'stable' },
                       { loc: 'Mexico City, MX', traffic: '2.1 TB', health: 91, trend: 'down' }
                     ].map((node, i) => (
                       <div key={i} className="flex justify-between items-center group/node">
                          <div className="flex items-center gap-5">
                             <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover/node:bg-brand-purple/10 group-hover/node:text-brand-purple transition-all">
                                <Globe size={24} />
                             </div>
                             <div>
                                <p className="text-sm font-black text-white uppercase tracking-widest">{node.loc}</p>
                                <p className="text-[10px] text-slate-500 font-mono">BANDWIDTH: {node.traffic}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className={`text-xs font-black ${node.health > 95 ? 'text-brand-emerald' : 'text-amber-500'}`}>{node.health}% HEAT</p>
                             <ArrowUpRight size={14} className={`ml-auto ${node.trend === 'up' ? 'text-brand-emerald rotate-0' : node.trend === 'down' ? 'text-rose-500 rotate-90' : 'text-slate-600 rotate-45'}`} />
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="glass-card rounded-[48px] p-12 space-y-10 border-white/10 h-full bg-slate-950/20">
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-widest">Active Ecosytem Mesh</h3>
                  <div className="relative h-64 w-full flex items-center justify-center">
                     <div className="absolute w-40 h-40 border border-brand-purple/20 rounded-full animate-ping opacity-20"></div>
                     <div className="absolute w-60 h-60 border border-brand-blue/10 rounded-full animate-pulse opacity-10"></div>
                     <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.4)]">
                        <Lock size={32} className="text-white" />
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">ENCRYPTION PROTOCOL</span>
                        <span className="text-[10px] font-black text-brand-cyan">ECDSA-P384</span>
                     </div>
                     <div className="flex justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">ACTIVE NODES</span>
                        <span className="text-[10px] font-black text-brand-emerald">100% ONLINE</span>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
