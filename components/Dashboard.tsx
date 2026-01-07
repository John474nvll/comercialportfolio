
import React, { useState } from 'react';
import { User, Order, Transaction, SystemLog, Service, Project, PaymentConfig } from '../types';
import { 
  Terminal, LogOut, Cpu, BarChart3, Edit3, Server, Database, Save, Trash2, Plus, 
  FileText, TrendingUp, DollarSign, Clock, CheckCircle2, AlertCircle
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  dbData: {
    hero: any[];
    services: Service[];
    projects: Project[];
    payments: PaymentConfig;
    orders: Order[];
  };
  onUpdateData: (type: string, data: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, dbData, onUpdateData }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'billing' | 'engine'>('overview');
  const isAdmin = user.role === 'admin';

  const updateOrderStatus = (id: string, newStatus: Order['status']) => {
    const updated = dbData.orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
    onUpdateData('orders', updated);
  };

  const deleteOrder = (id: string) => {
    onUpdateData('orders', dbData.orders.filter(o => o.id !== id));
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-brand-dark">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="glass-morphism rounded-[40px] p-8 flex flex-col xl:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-brand-purple flex items-center justify-center text-white font-black text-2xl">{user.name[0]}</div>
            <div>
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter">Nexus Master Control</h2>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Auth Level: {user.role}</p>
            </div>
          </div>
          <div className="flex gap-4">
            {['overview', 'billing', 'engine'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab as any)} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-brand-dark' : 'bg-white/5 text-slate-400'}`}>
                {tab}
              </button>
            ))}
            <button onClick={onLogout} className="p-3 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"><LogOut size={20} /></button>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-cyan">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Pipeline Value</p>
              <div className="text-5xl font-display font-black text-white">$12.4k</div>
            </div>
            <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-emerald">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Nexus Orders</p>
              <div className="text-5xl font-display font-black text-white">{dbData.orders.length}</div>
            </div>
            <div className="glass-card p-10 rounded-[40px] border-l-4 border-brand-purple">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">SLA Uptime</p>
              <div className="text-5xl font-display font-black text-white">99.9%</div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="glass-card rounded-[56px] p-12 space-y-10 border border-white/5">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter">Facturación & Pedidos</h3>
              <div className="flex gap-3">
                 <span className="px-4 py-2 rounded-lg bg-brand-emerald/10 text-brand-emerald text-[9px] font-black uppercase tracking-widest">Revenue Optimizer: On</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <th className="pb-6">ID Pedido</th>
                    <th className="pb-6">Cliente</th>
                    <th className="pb-6">Servicio</th>
                    <th className="pb-6">Presupuesto</th>
                    <th className="pb-6">Estado</th>
                    <th className="pb-6 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {dbData.orders.length === 0 ? (
                    <tr><td colSpan={6} className="py-10 text-center text-slate-600 font-black uppercase text-[10px] tracking-widest">Sin pedidos registrados via Nexus AI</td></tr>
                  ) : (
                    dbData.orders.map(order => (
                      <tr key={order.id} className="group hover:bg-white/5 transition-all">
                        <td className="py-8 font-mono text-brand-cyan">{order.id}</td>
                        <td className="py-8 font-bold text-white">{order.clientName}</td>
                        <td className="py-8 text-slate-400">{order.service}</td>
                        <td className="py-8 font-black text-brand-emerald">{order.budget}</td>
                        <td className="py-8">
                          <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            order.status === 'Lead' ? 'bg-brand-blue/10 text-brand-blue' :
                            order.status === 'Cotizado' ? 'bg-brand-gold/10 text-brand-gold' :
                            'bg-brand-emerald/10 text-brand-emerald'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-8 text-right">
                          <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => updateOrderStatus(order.id, 'Facturado')} className="p-2 bg-white/5 text-brand-cyan rounded-lg" title="Facturar"><FileText size={16} /></button>
                            <button onClick={() => deleteOrder(order.id)} className="p-2 bg-rose-500/10 text-rose-500 rounded-lg"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'engine' && (
          <div className="glass-card rounded-[56px] p-12 space-y-12 border border-white/5">
             <div className="flex justify-between items-center">
                <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter">Ecosistema Global</h3>
                <button onClick={() => alert('Sincronizando...')} className="px-10 py-5 bg-brand-cyan text-brand-dark rounded-2xl font-display font-black text-xs uppercase tracking-widest flex items-center gap-3">
                   <Save size={18} /> Guardar Cambios
                </button>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Nequi Negocios Key</label>
                   <input value={dbData.payments.nequiKey} onChange={(e) => onUpdateData('payments', {...dbData.payments, nequiKey: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-mono text-brand-vivid" />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Binance Merchant ID</label>
                   <input value={dbData.payments.binanceId} onChange={(e) => onUpdateData('payments', {...dbData.payments, binanceId: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-mono text-brand-gold" />
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
