
import React, { useState } from 'react';
import { PaymentConfig } from '../types';
import { 
  ShieldCheck, ExternalLink, Share2, ArrowLeft, Copy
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
    { id: 'paypal', name: 'PayPal Global', details: config.paypalLink, icon: '💎', type: 'fiat', link: config.paypalLink },
    { id: 'binance', name: 'Binance Pay', details: `🆔 ID: ${config.binanceId}`, icon: '🪙', type: 'crypto' },
    { id: 'nubank', name: 'NuBank Business', details: `🏦 Ahorros: ${config.nubankAccount}`, icon: '💜', type: 'fiat' }
  ];

  return (
    <div id="payments" className="py-40 px-6 relative overflow-hidden bg-brand-dark">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="section-wrapper">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-24 items-start">
          
          <div className="xl:col-span-7 space-y-16">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card border-brand-cyan/20 text-brand-cyan text-[10px] font-black uppercase tracking-[0.4em] shadow-xl">
                <ShieldCheck size={16} /> Secure Settlement Node
              </div>
              <h2 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
                Financial <br />
                <span className="gradient-text-vibrant italic">Protocols</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {methods.map((m) => (
                <div key={m.id} className="group p-10 glass-morphism rounded-[48px] border-white/10 hover:border-brand-cyan/30 transition-all duration-500 relative overflow-hidden flex flex-col justify-between h-72">
                  <div className="space-y-4 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center text-4xl border border-white/10 group-hover:scale-110 transition-all">{m.icon}</div>
                    <div>
                      <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight">{m.name}</h4>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">{m.type} protocol</p>
                    </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    {m.link ? (
                      <a href={m.link} target="_blank" className="w-full py-5 bg-white text-brand-dark rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-cyan hover:text-white transition-all">
                        Open Gateway <ExternalLink size={14} />
                      </a>
                    ) : (
                      <button onClick={() => copyToClipboard(m.details, m.id)} className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all border ${copied === m.id ? 'bg-brand-emerald text-white border-brand-emerald' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'}`}>
                        {copied === m.id ? 'Copiado ✓' : 'Copiar Detalles'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5 flex justify-center sticky top-40">
            <div className="w-full max-w-[420px] bg-[#1a0026] rounded-[48px] overflow-hidden shadow-3xl border border-white/5 flex flex-col">
              <div className="p-8 flex items-center gap-6 text-white border-b border-white/5">
                 <ArrowLeft size={24} /> <h3 className="text-xl font-bold">Tu QR Negocios</h3>
              </div>
              <div className="flex-1 p-10 flex flex-col items-center justify-center space-y-12">
                <div className="flex items-center gap-8 text-4xl font-display font-black text-white italic tracking-tighter">
                   <span className="text-brand-cyan">Bre-B</span> | N<div className="w-2.5 h-2.5 bg-brand-pink rounded-sm animate-pulse"></div>
                </div>
                <div className="relative bg-white p-8 rounded-[40px] shadow-3xl">
                   <svg className="w-56 h-56" viewBox="0 0 100 100" fill="#1a0026"><path d="M5 5h30v30h-30zM10 10v20h20v-20zM65 5h30v30h-30zM5 65h30v30h-30zM45 45h10v10h-10zM55 55h10v10h-10z" /></svg>
                   <div className="absolute inset-x-0 top-0 h-1 bg-brand-cyan/50 shadow-[0_0_15px_rgba(0,223,216,1)] animate-scanline"></div>
                </div>
                <div className="text-center">
                   <h4 className="text-white text-2xl font-bold tracking-tight">Universal Bussines Technology</h4>
                   <p className="text-slate-500 text-sm font-medium">Johnatan Vallejo</p>
                </div>
                <div className="w-full space-y-4">
                   <button onClick={() => copyToClipboard(config.nequiKey, 'nequi-qr')} className="w-full bg-[#2a1a3a] border border-white/10 rounded-2xl py-6 flex items-center justify-center gap-6 active:scale-95 transition-all text-white font-mono text-2xl font-black">
                      {copied === 'nequi-qr' ? 'COPIADO' : config.nequiKey}
                   </button>
                   <p className="text-center text-slate-400 text-sm font-bold">Llave • Nequi Negocios</p>
                </div>
              </div>
              <button className="w-full p-8 border-t border-white/5 bg-white text-brand-dark flex items-center justify-center gap-4 text-sm font-black uppercase tracking-widest hover:bg-slate-100 transition-colors">
                 <Share2 size={20} /> Compartir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
