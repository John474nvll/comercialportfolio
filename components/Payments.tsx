
import React, { useState, useEffect } from 'react';
import { PaymentMethod } from '../types';
import { 
  CreditCard, ShieldCheck, Zap, Globe, 
  Copy, CheckCircle, ExternalLink, RefreshCw,
  Wallet, Bitcoin, Landmark, Smartphone
} from 'lucide-react';

export const Payments: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const methods: PaymentMethod[] = [
    {
      id: 'paypal',
      name: 'PayPal Global',
      details: '🔗 paypal.me/johnatandeveloper',
      icon: '💎',
      type: 'fiat',
      link: 'https://paypal.me/johnatandeveloper'
    },
    {
      id: 'wompi',
      name: 'Wompi Checkout',
      details: 'Tarjetas de Crédito / PSE',
      icon: '⚡',
      type: 'local',
      link: 'https://checkout.wompi.pa/l/test_VPOS_yJ8ob0'
    },
    {
      id: 'binance',
      name: 'Binance Pay',
      details: '🆔 ID: 721869741',
      icon: '🪙',
      type: 'crypto'
    },
    {
      id: 'nequi',
      name: 'Nequi / Bancolombia',
      details: '📱 0091100278',
      icon: '💳',
      type: 'local'
    },
    {
      id: 'nubank',
      name: 'NuBank (Brasil/COL)',
      details: '🏦 Ahorros: 50822348',
      icon: '💜',
      type: 'fiat'
    },
    {
      id: 'western',
      name: 'Western Union',
      details: '👤 Johnatan Vallejo M.',
      icon: '🌍',
      type: 'fiat'
    }
  ];

  const processingSteps = [
    { label: 'Secure Link', icon: <RefreshCw size={14} /> },
    { label: 'Asset Verification', icon: <ShieldCheck size={14} /> },
    { label: 'Service Deployment', icon: <Zap size={14} /> }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % processingSteps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="payments" className="py-40 px-6 relative overflow-hidden bg-carbon">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="section-wrapper">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-24 items-start">
          
          {/* Left Column - Sales Info & Logic */}
          <div className="xl:col-span-7 space-y-16">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card border-brand-cyan/20 text-brand-cyan text-[10px] font-black uppercase tracking-[0.4em] shadow-xl">
                <ShieldCheck size={16} /> Secured Payment Gateway v3.1
              </div>
              <h2 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
                Fast Assets<br />
                <span className="gradient-text-vibrant italic">Transfer</span>
              </h2>
              <p className="text-slate-400 text-xl font-medium max-w-2xl leading-relaxed">
                Nuestra infraestructura financiera admite pagos en FIAT, Crypto y transferencias locales directas. Transacciones protegidas de punto a punto.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {methods.map((m) => (
                <div key={m.id} className="group p-10 glass-card rounded-[48px] border-white/5 hover:border-brand-cyan/30 transition-all duration-500 relative overflow-hidden flex flex-col justify-between h-72">
                  <div className="absolute -top-10 -right-10 text-9xl opacity-[0.03] grayscale group-hover:grayscale-0 group-hover:opacity-[0.08] transition-all transform rotate-12 group-hover:rotate-0 group-hover:scale-110">
                    {m.icon}
                  </div>
                  
                  <div className="space-y-4 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-3xl shadow-inner border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                      {m.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-display font-black text-white leading-none uppercase tracking-tight">{m.name}</h4>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">{m.type} protocol</p>
                    </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <p className="text-sm text-slate-400 font-mono font-bold truncate pr-10">{m.details}</p>
                    {m.link ? (
                      <a href={m.link} target="_blank" className="w-full py-5 bg-white text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:scale-105 transition-all">
                        Open Portal <ExternalLink size={14} />
                      </a>
                    ) : (
                      <button 
                        onClick={() => copyToClipboard(m.details, m.id)}
                        className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all border ${copied === m.id ? 'bg-brand-emerald border-brand-emerald text-white' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
                      >
                        {copied === m.id ? (
                          <>Copied <CheckCircle size={14} /></>
                        ) : (
                          <>Copy Details <Copy size={14} /></>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Monitor Simulation */}
            <div className="glass-card rounded-[48px] p-10 border-white/10 bg-slate-950/20">
               <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex-1 space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">Live Transaction Pipeline</h5>
                    <div className="flex gap-4">
                       {processingSteps.map((step, idx) => (
                         <div key={idx} className={`flex-1 flex flex-col items-center gap-3 transition-all duration-700 ${activeStep === idx ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-2 scale-90'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activeStep === idx ? 'bg-brand-cyan text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'bg-white/10 text-white'}`}>
                               {step.icon}
                            </div>
                            <span className="text-[8px] font-black uppercase tracking-widest text-center">{step.label}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div className="h-20 w-[1px] bg-white/10 hidden md:block"></div>
                  <div className="flex flex-col items-center md:items-end">
                     <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Network Status</p>
                     <div className="flex items-center gap-2 px-4 py-2 bg-brand-emerald/10 border border-brand-emerald/20 rounded-full text-brand-emerald font-black text-[9px] uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse"></div>
                        Gateway Optimized
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column - Nequi Special Card */}
          <div className="xl:col-span-5 flex justify-center sticky top-40">
            <div className="relative w-full max-w-[450px] group">
              {/* Floating Background Effects */}
              <div className="absolute -inset-10 bg-brand-purple/10 blur-[120px] rounded-full group-hover:bg-brand-purple/20 transition-all duration-1000 animate-pulse-soft"></div>
              
              <div className="nequi-card rounded-[64px] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden border border-white/10 transform transition-all duration-1000 group-hover:rotate-y-12 group-hover:-translate-y-4">
                
                {/* Glossy Overlay */}
                <div className="absolute top-0 left-[-100%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent skew-x-[-25deg] pointer-events-none group-hover:left-[100%] transition-all duration-[1500ms]"></div>

                <div className="flex items-center justify-between mb-16 mt-4">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-cyan-400 rounded-xl flex items-center justify-center font-display font-black text-slate-950 text-xl">B</div>
                      <span className="text-3xl font-display font-black text-white italic tracking-tighter">Bre-B</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className="text-4xl font-display font-black text-white italic tracking-tighter">N</span>
                      <div className="w-3 h-3 bg-brand-pink rounded-sm mb-6 animate-bounce shadow-[0_0_15px_#ec4899]"></div>
                   </div>
                </div>

                <div className="relative mb-16 flex justify-center">
                   <div className="absolute -inset-6 bg-brand-blue/20 rounded-3xl transform -rotate-12 group-hover:rotate-12 transition-transform duration-1000"></div>
                   <div className="relative bg-white p-8 rounded-3xl shadow-3xl transform transition-transform group-hover:scale-110">
                      <svg className="w-48 h-48" viewBox="0 0 100 100">
                         <rect width="100" height="100" fill="white" />
                         <rect x="10" y="10" width="25" height="25" fill="#1a0026" />
                         <rect x="65" y="10" width="25" height="25" fill="#1a0026" />
                         <rect x="10" y="65" width="25" height="25" fill="#1a0026" />
                         <rect x="40" y="40" width="20" height="20" fill="#1a0026" />
                         <rect x="70" y="70" width="20" height="20" fill="#1a0026" />
                         {/* Faux QR dots */}
                         <rect x="45" y="15" width="10" height="10" fill="#1a0026" />
                         <rect x="15" y="45" width="10" height="10" fill="#1a0026" />
                      </svg>
                   </div>
                </div>

                <div className="text-center space-y-4 mb-12">
                   <h4 className="text-white text-3xl font-display font-black tracking-tighter uppercase leading-none">Universal <br /> Business Tech</h4>
                   <p className="text-[11px] text-slate-500 font-black uppercase tracking-[0.4em]">Johnatan Vallejo Architect</p>
                </div>

                <div className="relative group/num">
                  <button 
                    onClick={() => copyToClipboard('0091100278', 'nequi-main')}
                    className="w-full bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-[32px] p-8 flex items-center justify-between active:scale-95 transition-all hover:border-brand-purple/40 shadow-2xl"
                  >
                    <Smartphone size={24} className="text-brand-purple group-hover/num:scale-110 transition-transform" />
                    <span className="text-white font-display text-3xl font-black tracking-[0.3em]">{copied === 'nequi-main' ? 'COPIADO' : '0091100278'}</span>
                    <Copy size={24} className="text-slate-600 group-hover/num:text-white transition-colors" />
                  </button>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-40 group-hover/num:opacity-100 transition-opacity">
                     <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.6em]">Digital Payment ID</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
