
import React from 'react';
import { Invoice } from '../types';
import { Download, Share2, CheckCircle2, Shield, Printer, ArrowLeft } from 'lucide-react';

interface InvoiceViewProps {
  invoice: Invoice;
  onClose: () => void;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({ invoice, onClose }) => {
  return (
    <div className="min-h-screen pt-40 pb-20 px-6 bg-brand-dark flex flex-col items-center animate-in fade-in duration-700">
      <div className="max-w-4xl w-full space-y-10">
        
        <div className="flex justify-between items-center">
           <button onClick={onClose} className="flex items-center gap-3 text-slate-500 hover:text-white font-black uppercase text-[10px] tracking-widest transition-colors">
              <ArrowLeft size={16} /> Volver al Ecosistema
           </button>
           <div className="flex gap-4">
              <button className="p-4 glass-card rounded-2xl border-white/10 text-slate-400 hover:text-brand-cyan transition-all"><Printer size={20} /></button>
              <button className="p-4 glass-card rounded-2xl border-white/10 text-slate-400 hover:text-brand-cyan transition-all"><Download size={20} /></button>
           </div>
        </div>

        {/* Technical Blueprint Invoice */}
        <div className="glass-card rounded-[64px] border-2 border-brand-cyan/20 p-16 md:p-24 shadow-3xl relative overflow-hidden bg-brand-cyan/5">
           {/* Grid Background */}
           <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
           
           <div className="relative z-10 space-y-20">
              <div className="flex flex-col md:flex-row justify-between items-start gap-12 border-b border-brand-cyan/20 pb-16">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="w-16 h-16 bg-brand-cyan rounded-2xl flex items-center justify-center text-brand-dark font-black text-2xl">UB</div>
                       <div>
                          <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter">Universal Tech</h2>
                          <p className="text-brand-cyan text-[10px] font-black uppercase tracking-[0.5em]">Digital Architecture</p>
                       </div>
                    </div>
                    <div className="space-y-1 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                       <p>Node: Medellín Core</p>
                       <p>Protocol: 3205434546</p>
                       <p>Web: universal-business.tech</p>
                    </div>
                 </div>

                 <div className="text-right space-y-6">
                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-[9px] font-black uppercase tracking-widest">
                       <CheckCircle2 size={14} /> Transacción Verificada
                    </div>
                    <div className="space-y-1">
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">ID de Factura</p>
                       <p className="text-4xl font-display font-black text-white tracking-tighter">{invoice.id}</p>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                 <div className="space-y-8">
                    <div className="space-y-2">
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Cliente / Nodo Destino</p>
                       <p className="text-2xl font-bold text-white uppercase">{invoice.clientName}</p>
                       <p className="text-slate-400 font-mono text-sm">{invoice.clientEmail}</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Fecha de Emisión</p>
                       <p className="text-xl font-bold text-white">{invoice.date}</p>
                    </div>
                 </div>
                 <div className="space-y-8 text-right md:text-left">
                    <div className="space-y-2">
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Método de Pago</p>
                       <p className="text-2xl font-bold text-white uppercase">{invoice.paymentMethod}</p>
                    </div>
                    <div className="space-y-2">
                       <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Status del Nodo</p>
                       <p className="text-xl font-black text-brand-emerald uppercase tracking-widest">PROCESADO</p>
                    </div>
                 </div>
              </div>

              <div className="bg-brand-dark/40 rounded-[40px] border border-white/5 p-12 space-y-8">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 border-b border-white/5 pb-6">
                    <span>Producto / Servicio</span>
                    <span>Inversión</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <p className="text-3xl font-display font-black text-white uppercase tracking-tighter">{invoice.productName}</p>
                    <p className="text-3xl font-display font-black text-brand-cyan tracking-tighter">{invoice.amount}</p>
                 </div>
                 <p className="text-slate-500 text-xs italic font-medium leading-relaxed">
                   Adquisición de arquitectura digital con soporte prioritario y despliegue en infraestructura global.
                 </p>
              </div>

              <div className="flex flex-col items-center gap-8 pt-10 border-t border-white/5">
                 <div className="flex gap-4">
                    <Shield size={32} className="text-brand-cyan opacity-40" />
                    <CheckCircle2 size={32} className="text-brand-emerald opacity-40" />
                 </div>
                 <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.8em] text-center">
                    AUTHENTIC UNIVERSAL BLUEPRINT // SECURITY NODE VALIDATED
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
