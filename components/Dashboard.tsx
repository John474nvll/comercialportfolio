
import React, { useState, useEffect } from 'react';
import { User, Transaction } from '../types';
import { 
  Terminal, Server, ShieldCheck, Database, 
  Layers, BarChart3, BellRing, UserCircle, 
  LogOut, TrendingUp, CreditCard, Download, 
  Mail, Search, CheckCircle2, AlertCircle,
  Wifi, Globe, RefreshCcw
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'console' | 'finance'>('console');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const isAdmin = user.email === 'john474nvallejo@gmail.com';

  useEffect(() => {
    // Simulated initial data
    const initialData: Transaction[] = [
      { id: 'TX-9901', clientName: 'Alexander Pierce', clientEmail: 'alex@company.com', amount: 550, date: '2024-05-15', status: 'completed', services: ['E-commerce Master'], method: 'PayPal' },
      { id: 'TX-9902', clientName: 'Maria Garcia', clientEmail: 'maria@web.es', amount: 300, date: '2024-05-16', status: 'completed', services: ['Growth & SEO'], method: 'Binance' },
      { id: 'TX-9903', clientName: 'Tech Innovators', clientEmail: 'info@tech.com', amount: 1200, date: '2024-05-18', status: 'pending', services: ['Custom Fullstack'], method: 'Nequi' },
    ];
    setTransactions(initialData);
  }, []);

  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const generateReceipt = (tx: Transaction) => {
    alert(`Generando Recibo para ${tx.id}...\nUn comprobante ha sido enviado a ${tx.clientEmail} con copia a john474nvallejo@gmail.com`);
  };

  const paymentApis = [
    { name: 'PayPal SDK', status: 'online', latency: '45ms' },
    { name: 'WhatsApp Meta', status: 'online', latency: '12ms' },
    { name: 'Wompi Core', status: 'online', latency: '88ms' },
    { name: 'Binance Pay', status: 'maintenance', latency: '---' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-carbon">
      <div className="section-wrapper">
        {/* Header Section */}
        <div className="flex flex-col xl:flex-row justify-between items-center gap-12 mb-16 glass-card p-12 rounded-[56px] border-white/10">
          <div className="flex items-center gap-10">
            <div className="relative group">
              <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-brand-purple to-brand-blue p-[2px]">
                <div className="w-full h-full rounded-[38px] bg-slate-900 flex items-center justify-center overflow-hidden">
                   <UserCircle size={60} className="text-slate-700" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-emerald rounded-full border-4 border-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tighter">
                   {isAdmin ? 'System Hub' : 'Client Console'}
                 </h1>
                 <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border uppercase tracking-widest ${isAdmin ? 'bg-brand-emerald/20 text-brand-emerald border-brand-emerald/20' : 'bg-brand-purple/20 text-brand-purple border-brand-purple/20'}`}>
                   {isAdmin ? 'Master Administrator' : 'Verified Client'}
                 </span>
              </div>
              <p className="text-slate-500 font-mono text-[11px] uppercase tracking-widest">Global Status: Operational // Sync: Live</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             {isAdmin && (
               <div className="flex gap-4 mr-4">
                  <button 
                    onClick={() => setActiveTab('console')}
                    className={`px-10 py-5 rounded-[24px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeTab === 'console' ? 'bg-white text-brand-dark shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'glass-card text-slate-400 hover:text-white'}`}
                  >
                    <Server size={14} /> Ecosystem
                  </button>
                  <button 
                    onClick={() => setActiveTab('finance')}
                    className={`px-10 py-5 rounded-[24px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeTab === 'finance' ? 'bg-white text-brand-dark shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'glass-card text-slate-400 hover:text-white'}`}
                  >
                    <CreditCard size={14} /> Finance API
                  </button>
               </div>
             )}
             <button 
                onClick={onLogout}
                className="px-10 py-5 bg-red-500/10 border border-red-500/20 text-red-400 font-display font-black rounded-[24px] uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all flex items-center gap-4"
              >
                Logout <LogOut size={16} />
              </button>
          </div>
        </div>

        {activeTab === 'console' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 glass-card rounded-[64px] border-white/10 p-14 relative overflow-hidden group">
               <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-brand-cyan/5 blur-[100px] pointer-events-none"></div>
               <div className="flex items-center justify-between mb-12">
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-widest flex items-center gap-4">
                    <Terminal className="text-brand-cyan" /> active_deployments.sh
                  </h3>
                  <RefreshCcw size={18} className="text-slate-600 animate-spin-slow cursor-pointer hover:text-white transition-colors" />
               </div>
               <div className="space-y-8">
                  {[
                    { name: 'Rediseño E-commerce Luxury', progress: 85, tag: 'UI/UX Revamp', status: 'optimizing' },
                    { name: 'WhatsApp Bot Integration', progress: 42, tag: 'API Core', status: 'testing' },
                    { name: 'Corporate SEO Hub', progress: 100, tag: 'Technical SEO', status: 'deployed' }
                  ].map((p, i) => (
                    <div key={i} className="bg-white/[0.03] rounded-[40px] p-10 border border-white/5 hover:border-white/10 transition-all">
                      <div className="flex justify-between items-end mb-6">
                        <div>
                          <h4 className="text-2xl font-display font-black text-white uppercase tracking-tighter">{p.name}</h4>
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-[0.3em]">{p.tag}</span>
                        </div>
                        <div className="text-right">
                          <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border mb-2 inline-block ${p.status === 'deployed' ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20' : 'bg-brand-blue/10 text-brand-blue border-brand-blue/20'}`}>
                            {p.status}
                          </span>
                          <div className="text-3xl font-display font-black text-white tracking-tighter">{p.progress}%</div>
                        </div>
                      </div>
                      <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[2px]">
                        <div className={`h-full rounded-full transition-all duration-1000 ${p.progress === 100 ? 'bg-brand-emerald' : 'bg-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.4)]'}`} style={{ width: `${p.progress}%` }}></div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="lg:col-span-4 space-y-10">
               <div className="glass-card rounded-[64px] border-white/10 p-12 space-y-10">
                  <h3 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-3">
                    <ShieldCheck className="text-brand-purple" /> Gateway Core
                  </h3>
                  <div className="space-y-6">
                     {paymentApis.map((api, i) => (
                       <div key={i} className="flex justify-between items-center p-6 bg-white/[0.03] rounded-[32px] border border-white/5">
                          <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${api.status === 'online' ? 'bg-brand-emerald shadow-[0_0_8px_#10b981]' : 'bg-amber-500 shadow-[0_0_8px_#f59e0b]'}`}></div>
                            <div>
                               <p className="text-xs font-black text-white uppercase tracking-widest">{api.name}</p>
                               <p className="text-[9px] font-mono text-slate-500">{api.status === 'online' ? 'CONNECTED' : 'STANDBY'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono font-black text-brand-purple">{api.latency}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="glass-card rounded-[64px] border-white/10 p-12 bg-gradient-to-br from-brand-purple/5 to-transparent">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 mb-8">Traffic Origins</h4>
                  <div className="space-y-6">
                     {[
                       { loc: 'Bogotá, CO', hits: 1420, trend: '+12%' },
                       { loc: 'Miami, US', hits: 856, trend: '+5%' },
                       { loc: 'Madrid, ES', hits: 432, trend: '-2%' }
                     ].map((t, i) => (
                       <div key={i} className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                             <Globe size={16} className="text-slate-500" />
                             <span className="text-sm font-bold text-slate-300">{t.loc}</span>
                          </div>
                          <div className="text-right">
                             <p className="text-sm font-black text-white">{t.hits}</p>
                             <p className={`text-[9px] font-black ${t.trend.startsWith('+') ? 'text-brand-emerald' : 'text-red-500'}`}>{t.trend}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Financial Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="glass-card p-14 rounded-[64px] border-white/10 border-l-4 border-l-brand-emerald relative overflow-hidden group">
                <div className="absolute top-[-20%] right-[-10%] text-white/[0.02] transform rotate-12 transition-transform group-hover:scale-110"><TrendingUp size={200} /></div>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-6">Master Revenue</p>
                <div className="flex items-center justify-between relative z-10">
                   <h4 className="text-6xl font-display font-black text-white tracking-tighter">${totalRevenue} <span className="text-xl font-medium text-slate-500">USD</span></h4>
                   <TrendingUp className="text-brand-emerald" size={40} />
                </div>
              </div>
              <div className="glass-card p-14 rounded-[64px] border-white/10 border-l-4 border-l-brand-blue relative overflow-hidden group">
                <div className="absolute top-[-20%] right-[-10%] text-white/[0.02] transform rotate-12 transition-transform group-hover:scale-110"><Database size={200} /></div>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-6">Active Ecosystems</p>
                <div className="flex items-center justify-between relative z-10">
                   <h4 className="text-6xl font-display font-black text-white tracking-tighter">{transactions.length}</h4>
                   <Layers className="text-brand-blue" size={40} />
                </div>
              </div>
              <div className="glass-card p-14 rounded-[64px] border-white/10 border-l-4 border-l-brand-purple relative overflow-hidden group">
                <div className="absolute top-[-20%] right-[-10%] text-white/[0.02] transform rotate-12 transition-transform group-hover:scale-110"><BellRing size={200} /></div>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-6">Incoming Inquiries</p>
                <div className="flex items-center justify-between relative z-10">
                   <h4 className="text-6xl font-display font-black text-white tracking-tighter">1</h4>
                   <Wifi className="text-brand-purple" size={40} />
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="glass-card rounded-[80px] border-white/10 overflow-hidden shadow-2xl">
               <div className="p-14 border-b border-white/5 flex flex-col xl:flex-row justify-between items-center gap-10">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-display font-black text-white uppercase tracking-widest flex items-center gap-6">
                      <CreditCard className="text-brand-emerald" /> financial_ledger.bin
                    </h3>
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] ml-14">Blockchain Verified Transactions</p>
                  </div>
                  <div className="relative w-full xl:w-[500px]">
                    <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
                    <input 
                      type="text" 
                      placeholder="Search ledger by ID, client or method..."
                      className="w-full bg-slate-900/50 border border-white/10 rounded-[32px] pl-20 pr-10 py-6 text-base text-white focus:border-brand-emerald outline-none transition-all"
                    />
                  </div>
               </div>
               
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                        <th className="px-14 py-10">Transaction Entity</th>
                        <th className="px-10 py-10">Architecture Module</th>
                        <th className="px-10 py-10">Quantum / Method</th>
                        <th className="px-10 py-10">System Status</th>
                        <th className="px-14 py-10 text-right">Gateway Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                          <td className="px-14 py-10">
                            <div className="font-display font-black text-white text-xl tracking-tight uppercase group-hover:text-brand-cyan transition-colors">{tx.id}</div>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{tx.clientName} // {tx.clientEmail}</div>
                          </td>
                          <td className="px-10 py-10">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest bg-white/5 px-6 py-2.5 rounded-full border border-white/10 group-hover:border-brand-blue/30 transition-all">
                               {tx.services[0]}
                            </span>
                          </td>
                          <td className="px-10 py-10">
                            <div className="text-2xl font-display font-black text-white tracking-tighter">${tx.amount}</div>
                            <div className="text-[10px] text-brand-emerald uppercase font-black tracking-[0.2em]">{tx.method} PAYWAY</div>
                          </td>
                          <td className="px-10 py-10">
                            <div className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] ${tx.status === 'completed' ? 'text-brand-emerald' : tx.status === 'pending' ? 'text-amber-500' : 'text-rose-500'}`}>
                               <div className={`w-2 h-2 rounded-full ${tx.status === 'completed' ? 'bg-brand-emerald' : tx.status === 'pending' ? 'bg-amber-500' : 'bg-rose-500'} shadow-[0_0_10px_currentColor]`}></div>
                               {tx.status}
                            </div>
                          </td>
                          <td className="px-14 py-10 text-right">
                             <div className="flex justify-end gap-4">
                                <button 
                                  onClick={() => generateReceipt(tx)}
                                  className="p-5 rounded-[20px] glass-card hover:bg-white hover:text-slate-950 transition-all shadow-xl group-hover:scale-110"
                                  title="Export Digital Receipt"
                                >
                                  <Download size={22} />
                                </button>
                                <button 
                                  className="p-5 rounded-[20px] glass-card hover:bg-brand-blue hover:text-white transition-all shadow-xl group-hover:scale-110"
                                  title="Dispatch SMTP Copy"
                                >
                                  <Mail size={22} />
                                </button>
                             </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
               <div className="p-10 bg-white/[0.01] border-t border-white/5 text-center">
                  <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.8em]">End of Ledger // Total Records: {transactions.length}</p>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
