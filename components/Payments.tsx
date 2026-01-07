
import React, { useState } from 'react';
import { PaymentConfig } from '../types';
import { 
  ShieldCheck, ExternalLink, Share2, ArrowLeft, Copy, Check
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
    { id: 'binance', name: 'Binance Pay', details: config.binanceId, icon: '🪙', type: 'crypto' },
    { id: 'nubank', name: 'NuBank Business', details: config.nubankAccount, icon: '💜', type: 'fiat' }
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
              <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xl font-accent">
                Protocolos de transacciones encriptadas de extremo a extremo para la adquisición de ecosistemas Universal Tech.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {methods.map((m) => (
                <div key={m.id} className="group p-10 glass-morphism rounded-[48px] border-white/10 hover:border-brand-cyan/30 transition-all duration-500 relative overflow-hidden flex flex-col justify-between h-80">
                  <div className="space-y-4 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center text-4xl border border-white/10 group-hover:scale-110 group-hover:bg-white transition-all shadow-xl">{m.icon}</div>
                    <div>
                      <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight">{m.name}</h4>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">{m.type} protocol activated</p>
                    </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    {m.link ? (
                      <a href={m.link} target="_blank" rel="noopener noreferrer" className="w-full py-5 bg-white text-brand-dark rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-cyan hover:text-white transition-all shadow-2xl">
                        Open Gateway <ExternalLink size={14} />
                      </a>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-white font-mono text-xs opacity-60 text-center truncate">{m.details}</p>
                        <button onClick={() => copyToClipboard(m.details, m.id)} className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all border ${copied === m.id ? 'bg-brand-emerald text-white border-brand-emerald' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'}`}>
                          {copied === m.id ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar Hash</>}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5 flex justify-center sticky top-40">
            <div className="w-full max-w-[440px] glass-card rounded-[60px] overflow-hidden shadow-[0_60px_100px_rgba(0,0,0,0.6)] border-2 border-white/10 flex flex-col">
              <div className="p-8 flex items-center gap-6 text-white border-b border-white/5 bg-gradient-to-r from-brand-blue/20 to-brand-cyan/20">
                 <ArrowLeft size={24} className="opacity-50" /> <h3 className="text-xl font-display font-black uppercase tracking-widest">Nequi Gateway</h3>
              </div>
              <div className="flex-1 p-10 flex flex-col items-center justify-center space-y-12 bg-brand-dark/50">
                <div className="flex items-center gap-8 text-4xl font-display font-black text-white italic tracking-tighter">
                   <span className="text-brand-cyan">UNIVERSAL</span> <div className="w-3 h-3 bg-brand-vivid rounded-sm animate-pulse"></div> <span className="text-brand-vivid">TECH</span>
                </div>
                <div className="relative bg-white p-10 rounded-[48px] shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                   <svg className="w-56 h-56" viewBox="0 0 100 100" fill="#020617"><path d="M5 5h30v30h-30zM10 10v20h20v-20zM65 5h30v30h-30zM5 65h30v30h-30zM45 45h10v10h-10zM55 55h10v10h-10zM45 65h10v10h-10zM65 45h10v10h-10z" /></svg>
                   <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-cyan/60 shadow-[0_0_30px_rgba(0,223,216,1)] animate-shimmer opacity-80"></div>
                </div>
                <div className="text-center space-y-2">
                   <h4 className="text-white text-2xl font-display font-black uppercase tracking-tighter">Business Settlement QR</h4>
                   <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Johnatan Vallejo Marulanda // CO</p>
                </div>
                <div className="w-full space-y-4">
                   <button onClick={() => copyToClipboard(config.nequiKey, 'nequi-qr')} className="w-full bg-white/5 border-2 border-brand-cyan/30 rounded-3xl py-7 flex items-center justify-center gap-6 active:scale-95 transition-all text-brand-cyan font-mono text-3xl font-black shadow-lg group hover:bg-brand-cyan hover:text-brand-dark">
                      {copied === 'nequi-qr' ? 'COPIADO ✓' : config.nequiKey}
                   </button>
                   <p className="text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">Settlement Key • Medellín Node</p>
                </div>
              </div>
              <button 
                onClick={() => window.open(`https://wa.me/573197368698?text=Hola, acabo de realizar un pago a Universal Business Technology`, '_blank')}
                className="w-full p-10 border-t border-white/5 bg-white text-brand-dark flex items-center justify-center gap-4 text-[12px] font-black uppercase tracking-[0.3em] hover:bg-brand-cyan hover:text-white transition-all shadow-xl active:scale-95"
              >
                 <Share2 size={20} /> Dispatch Proof to Architect
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
