
import React, { useState } from 'react';
import { ModuleData, PaymentConfig, Invoice } from '../types';
import { 
  X, ShieldCheck, ArrowRight, CreditCard, 
  Wallet, Smartphone, Globe, CheckCircle2, 
  Zap, Loader2 
} from 'lucide-react';
import { db } from '../services/db';

interface CheckoutModalProps {
  product: ModuleData;
  payments: PaymentConfig;
  onClose: () => void;
  onSuccess: (invoice: Invoice) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, payments, onClose, onSuccess }) => {
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handlePurchase = (method: string) => {
    setSelectedMethod(method);
    setStep('processing');
    
    // Simulate Processing Node
    setTimeout(() => {
      // Fix: Mapped product price fields to Invoice fields correctly
      const invoice: Invoice = {
        id: 'INV-' + Math.floor(Math.random() * 900000),
        orderId: 'ORD-' + Math.floor(Math.random() * 9000),
        clientName: 'Invitado Master',
        clientEmail: 'user@universal.tech',
        productName: product.title,
        amount: product.priceUsd || 'Bajo Cotización',
        amountUsd: product.priceUsd || '0',
        amountCop: product.priceCop || '0',
        paymentMethod: method,
        date: new Date().toLocaleDateString(),
        status: 'Paid'
      };
      
      db.saveInvoice(invoice);
      setStep('success');
      setTimeout(() => onSuccess(invoice), 2000);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-brand-dark/95 backdrop-blur-3xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl glass-card rounded-[64px] border border-white/10 p-12 shadow-3xl animate-in zoom-in-95">
        <button onClick={onClose} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors">
          <X size={32} />
        </button>

        {step === 'selection' && (
          <div className="space-y-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-[9px] font-black uppercase tracking-widest">
                <Zap size={14} /> Protocolo de Adquisición
              </div>
              <h2 className="text-4xl font-display font-black text-white uppercase tracking-tighter">
                Confirmar Checkout
              </h2>
              <p className="text-slate-400 text-lg">Estás adquiriendo: <span className="text-white font-bold">{product.title}</span></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: 'binance', name: 'Binance Pay', icon: <Wallet className="text-brand-gold" /> },
                { id: 'paypal', name: 'PayPal Global', icon: <CreditCard className="text-brand-blue" /> },
                { id: 'nequi', name: 'Nequi / Bancolombia', icon: <Smartphone className="text-brand-vivid" /> },
                { id: 'nubank', name: 'NuBank Business', icon: <Globe className="text-brand-electric" /> }
              ].map(method => (
                <button 
                  key={method.id}
                  onClick={() => handlePurchase(method.name)}
                  className="p-8 glass-card rounded-[32px] border border-white/5 hover:border-brand-cyan hover:bg-white/5 transition-all text-left flex items-center gap-6 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-bold uppercase tracking-tighter">{method.name}</p>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">Gateway Seguro</p>
                  </div>
                  <ArrowRight size={20} className="text-slate-700 group-hover:text-brand-cyan transition-colors" />
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 pt-6 border-t border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-widest">
               <ShieldCheck size={16} className="text-brand-emerald" /> Encriptación AES-256 Validada
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="py-20 flex flex-col items-center text-center space-y-10 animate-in fade-in">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-brand-cyan/20 border-t-brand-cyan animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <Loader2 className="text-brand-cyan animate-pulse" size={40} />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter">Sincronizando Nodo</h3>
              <p className="text-slate-500 font-mono text-xs uppercase tracking-widest animate-pulse">Establishing contact with payment gateway...</p>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="py-20 flex flex-col items-center text-center space-y-10 animate-in zoom-in-95">
             <div className="w-32 h-32 rounded-full bg-brand-emerald/20 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,148,0.3)]">
                <CheckCircle2 className="text-brand-emerald" size={64} />
             </div>
             <div className="space-y-4">
              <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Protocolo Exitoso</h3>
              <p className="text-slate-400">Tu factura está siendo generada y sincronizada con el Hub.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
