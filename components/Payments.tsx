
import React, { useState } from 'react';
import { PaymentConfig } from '../types';
import { 
  ShieldCheck, ExternalLink, Share2, ArrowLeft, Copy, Check, 
  Wallet, CreditCard, Smartphone, Zap, Globe, Lock, Shield,
  QrCode, Info
} from 'lucide-react';

interface PaymentsProps {
  config: PaymentConfig;
}

export const Payments: React.FC<PaymentsProps> = ({ config }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const methods = [
    { 
      id: 'paypal', 
      name: 'PayPal Global', 
      details: config.paypalLink, 
      icon: <CreditCard size={32} />, 
      type: 'FIAT PROTOCOL', 
      link: config.paypalLink,
      color: 'border-brand-blue/30',
      bg: 'bg-brand-blue/5'
    },
    { 
      id: 'binance', 
      name: 'Binance Pay', 
      details: config.binanceId, 
      icon: <Wallet size={32} />, 
      type: 'CRYPTO PROTOCOL', 
      link: `https://pay.binance.com/en/checkout/${config.binanceId}`,
      color: 'border-brand-gold/30',
      bg: 'bg-brand-gold/5'
    },
    { 
      id: 'nubank', 
      name: 'NuBank Business', 
      details: config.nubankAccount, 
      icon: <Globe size={32} />, 
      type: 'DIRECT FIAT', 
      link: `https://nubank.com.br/pagar/${config.nubankAccount}`,
      color: 'border-brand-electric/30',
      bg: 'bg-brand-electric/5'
    }
  ];

  return (
    <div id="payments" className="py-48 px-6 relative overflow-hidden bg-brand-dark min-h-screen flex items-center">
      {/* Galaxy Background Engine */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop" 
          className="w-full h-full object-cover"
          alt="Payment Galaxy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/80 to-brand-dark"></div>
      </div>

      <div className="section-wrapper relative z-10 w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-24 items-start">
          
          <div className="xl:col-span-7 space-y-16">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full glass-card border-brand-electric/40 text-brand-electric text-[11px] font-black uppercase tracking-[0.5em] shadow-[0_0_30px_rgba(121,40,202,0.3)] bg-brand-electric/5">
                <Lock size={16} /> SECURE SETTLEMENT NODE V3.1
              </div>
              <h2 className="text-7xl md:text-[10rem] font-display font-black text-white tracking-tighter uppercase leading-[0.8] animate-slide-up">
                FINANCIAL <br />
                <span className="gradient-text-vibrant italic drop-shadow-[0_0_30px_rgba(255,0,128,0.5)]">PROTOCOLS</span>
              </h2>
              <p className="text-slate-400 text-2xl font-medium leading-relaxed max-w-2xl font-accent opacity-90 border-l-4 border-brand-wine pl-8">
                Pagos encriptados y directos. Adquisición instantánea de ecosistemas Digital Solution con respaldo técnico en el nodo de Medellín.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {methods.map((m) => (
                <div key={m.id} className={`group p-12 glass-card rounded-[64px] border-2 ${m.color} hover:border-brand-electric transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[420px] shadow-2xl ${m.bg}`}>
                  {/* Decorative Gradient */}
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-electric/10 blur-[100px] rounded-full group-hover:bg-brand-electric/20 transition-all"></div>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="w-20 h-20 rounded-[32px] bg-white/5 flex items-center justify-center text-white border border-white/10 group-hover:scale-110 group-hover:bg-brand-electric group-hover:text-white transition-all shadow-xl">
                        {m.id === 'paypal' ? <CreditCard size={32} /> : m.id === 'binance' ? <Zap size={32} className="text-brand-gold" /> : <Globe size={32} className="text-brand-electric" />}
                      </div>
                      <div className="px-5 py-2 rounded-full bg-brand-dark/40 border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-500">
                        {m.type}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-3xl font-display font-black text-white uppercase tracking-tighter">{m.name}</h4>
                      <p className="text-[11px] font-black uppercase text-slate-500 tracking-[0.4em] mt-3">Gateway: Verified Endpoint</p>
                    </div>
                  </div>

                  <div className="space-y-5 relative z-10">
                    <div className="flex items-center gap-4 bg-brand-dark/60 p-5 rounded-3xl border border-white/5">
                      <p className="flex-1 text-white font-mono text-xs opacity-80 truncate">{m.details}</p>
                      <button 
                        onClick={() => copyToClipboard(m.details, m.id)}
                        className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-brand-electric hover:bg-white/10 transition-all"
                        title="Copiar ID"
                      >
                        {copied === m.id ? <Check size={18} className="text-brand-emerald" /> : <Copy size={18} />}
                      </button>
                    </div>
                    
                    <a 
                      href={m.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full py-7 bg-white text-brand-dark rounded-3xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-brand-electric hover:text-white transition-all shadow-3xl transform hover:scale-[1.02] active:scale-95"
                    >
                      ABRIR PASARELA <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEQUI BUSINESS QR REDESIGN */}
          <div className="xl:col-span-5 flex justify-center sticky top-40">
            <div className="w-full max-w-[480px] bg-[#120014] rounded-[80px] overflow-hidden shadow-[0_80px_160px_rgba(0,0,0,0.8)] border-2 border-white/5 flex flex-col group relative">
              {/* Header: Bre-B | N */}
              <div className="p-10 flex flex-col items-center justify-center pt-20">
                <div className="flex items-center gap-6 mb-12">
                   <div className="flex items-center gap-2">
                     <span className="text-4xl font-display font-black tracking-tighter text-[#00E5FF]">Bre-B</span>
                     <div className="w-1.5 h-10 bg-white/20 rounded-full mx-4"></div>
                     <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#DA0081] font-black text-xl">N</div>
                     </div>
                   </div>
                </div>

                {/* QR Container */}
                <div className="relative bg-white p-12 rounded-[56px] shadow-[0_40px_80px_rgba(0,0,0,0.4)] group-hover:scale-105 transition-transform duration-700">
                  <div className="w-64 h-64 bg-white flex items-center justify-center">
                    {/* Simulated QR Pattern High Fidelity */}
                    <svg className="w-full h-full" viewBox="0 0 100 100" fill="#000">
                       <path d="M5 5h30v30H5zm5 5v20h20V10zm55-5h30v30H65zm5 5v20h20V10zM5 65h30v30H5zm5 5v20h20V70zM45 5h10v10H45zm0 20h10v10H45zm15 0h10v10H60zm0 15h10v10H60zm15 0h10v10H75zm15 0h10v10H90zm-45 15h10v10H45zm15 0h10v10H60zm15 0h10v10H75zm15 0h10v10H90zm-45 15h10v10H45zm15 0h10v10H60zm15 0h10v10H75zm15 0h10v10H90zm-45 15h10v10H45zm15 0h10v10H60zm15 0h10v10H75zm15 0h10v10H90z" />
                    </svg>
                  </div>
                </div>

                {/* Metadata */}
                <div className="text-center mt-12 space-y-3">
                   <h3 className="text-2xl font-display font-bold text-white tracking-wide">Digital Solution</h3>
                   <p className="text-slate-400 text-lg font-medium">Johnatan Vallejo</p>
                </div>

                {/* Phone Display / Llave */}
                <div className="w-full mt-10 px-10">
                  <div className="w-full bg-white/5 border border-white/10 rounded-[32px] py-6 px-8 flex items-center justify-between group/key hover:bg-white/10 transition-all cursor-pointer" onClick={() => copyToClipboard(config.nequiKey, 'nequi-main')}>
                    <div className="flex items-center gap-5">
                       <Zap className="text-brand-cyan" size={24} />
                       <span className="text-2xl font-mono font-bold text-white">{config.nequiKey}</span>
                    </div>
                    {copied === 'nequi-main' ? <Check size={20} className="text-brand-emerald" /> : <Copy size={20} className="text-slate-500" />}
                  </div>
                  <p className="text-center mt-6 text-white/60 text-[13px] font-bold uppercase tracking-widest">Llave • Nequi Negocios</p>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={() => window.open(`https://wa.me/573197368698?text=He%20realizado%20un%20pago%20al%20nodo%20Digital%20Solution.`, '_blank')}
                className="w-full py-10 mt-10 border-t border-white/5 flex items-center justify-center gap-4 text-white font-bold tracking-widest hover:bg-white/5 transition-all"
              >
                 <Share2 size={20} /> Compartir Comprobante
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
