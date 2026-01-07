
import React, { useState, useEffect } from 'react';
import { PaymentMethod } from '../types';

export const Payments: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    const cleanText = text.replace(/[^0-9]/g, '').slice(-10); // Extract core number if needed or use full text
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
      link: 'https://paypal.me/johnatandeveloper'
    },
    {
      id: 'wompi',
      name: 'Wompi (Tarjetas)',
      details: 'Paga con Visa/Mastercard',
      icon: '⚡',
      link: 'https://checkout.wompi.pa/l/test_VPOS_yJ8ob0'
    },
    {
      id: 'binance',
      name: 'Binance Pay',
      details: '🆔 ID: 721869741',
      icon: '🪙',
    },
    {
      id: 'nubank',
      name: 'Nubank',
      details: '🏦 Ahorros: 50822348',
      icon: '💳',
    },
    {
      id: 'western',
      name: 'Western Union',
      details: '👤 Johnatan Vallejo Marulanda',
      icon: '🌍',
    }
  ];

  // Initialize PayPal Buttons if SDK is available
  useEffect(() => {
    const checkPayPal = setInterval(() => {
      // @ts-ignore
      if (window.paypal && document.getElementById('paypal-button-container')) {
        clearInterval(checkPayPal);
        // @ts-ignore
        window.paypal.Buttons({
          style: {
            layout: 'horizontal',
            color: 'gold',
            shape: 'pill',
            label: 'pay',
          },
          createOrder: (data: any, actions: any) => {
            return actions.order.create({
              purchase_units: [{ amount: { value: '50.00' } }]
            });
          }
        }).render('#paypal-button-container');
      }
    }, 500);
    return () => clearInterval(checkPayPal);
  }, []);

  return (
    <div className="py-32 px-6 relative overflow-hidden bg-slate-950/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        {/* Payment Options Grid */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-4">
            <h2 className="text-sm font-black text-cyan-500 uppercase tracking-[0.6em] mb-4">Secured Checkout</h2>
            <h3 className="text-6xl md:text-8xl font-display font-black text-white tracking-tighter leading-none uppercase">Gateway de <br /><span className="gradient-text italic">Pago</span></h3>
            <p className="text-slate-400 text-xl font-medium max-w-lg">Transacciones protegidas con estándares internacionales. Paga con moneda local o activos digitales.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {methods.map((m) => (
              <div key={m.id} className="group p-8 glass rounded-[32px] border border-white/5 hover:border-cyan-500/30 transition-all relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] text-6xl opacity-5 grayscale group-hover:grayscale-0 transition-all">{m.icon}</div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl shadow-inner">{m.icon}</div>
                  <h4 className="text-xl font-display font-black text-white leading-none">{m.name}</h4>
                </div>
                <p className="text-sm text-slate-400 font-medium mb-6">{m.details}</p>
                
                {m.link ? (
                  <a href={m.link} target="_blank" className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-black uppercase tracking-widest text-center block transition-all">Pagar Ahora</a>
                ) : (
                  <button 
                    onClick={() => copyToClipboard(m.details, m.id!)}
                    className="w-full py-4 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center transition-all text-cyan-400"
                  >
                    {copied === m.id ? '¡Copiado! ✅' : 'Copiar Datos'}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* PayPal SDK Placeholder */}
          <div className="p-8 glass rounded-[40px] border border-white/5">
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6 text-center">Checkout Express con PayPal</p>
             <div id="paypal-button-container" className="w-full max-w-sm mx-auto"></div>
          </div>
        </div>

        {/* Nequi Visual Card */}
        <div className="lg:col-span-5 flex justify-center perspective-1000">
          <div className="relative w-full max-w-[420px] animate-float-slow group">
            <div className="absolute -inset-10 bg-purple-600/30 blur-[100px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-1000"></div>
            
            <div className="nequi-card rounded-[50px] p-10 shadow-2xl relative overflow-hidden border border-white/10 transform group-hover:rotate-y-12 transition-transform duration-700">
              <div className="flex items-center justify-center gap-8 mb-12 mt-6">
                 <span className="text-4xl font-display font-black text-cyan-400 tracking-tighter">Bre-B</span>
                 <div className="h-10 w-[1px] bg-white/20"></div>
                 <div className="flex items-center gap-1">
                    <span className="text-3xl font-display font-black text-white italic tracking-tighter">N</span>
                    <div className="w-2.5 h-2.5 bg-pink-500 rounded-sm mb-6 animate-pulse"></div>
                 </div>
              </div>

              <div className="relative mb-12 flex justify-center">
                 <div className="absolute -inset-4 bg-blue-500 rounded-3xl transform -rotate-6 opacity-30 group-hover:rotate-6 transition-transform duration-1000"></div>
                 <div className="relative bg-white p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform transition-transform group-hover:scale-105">
                    <svg className="w-48 h-48" viewBox="0 0 100 100">
                       <rect width="100" height="100" fill="white" />
                       <path d="M0 0h30v30H0zm40 0h30v30H40zm0 40h30v30H40zM0 40h30v30H0zM20 20h10v10H20zM60 20h10v10H60zM20 60h10v10H20z" fill="#1a0026" />
                       <rect x="70" y="70" width="30" height="30" fill="#1a0026" />
                       <path d="M5 5h20v20H5V5zm45 0h20v20H45V5zm0 45h20v20H45v-20zM5 45h20v20H5v-20z" fill="white" />
                       <path d="M7 7h16v16H7V7zm47 0h16v16H47V7zm0 47h16v16H47v-16zM7 47h16v16H7v-16z" fill="#1a0026" />
                    </svg>
                 </div>
              </div>

              <div className="text-center space-y-3 mb-10">
                 <h4 className="text-white text-2xl font-display font-black tracking-tight">Universal Bussines Tech</h4>
                 <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Johnatan Vallejo Architect</p>
              </div>

              <button 
                onClick={() => copyToClipboard('0091100278', 'nequi-main')}
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center justify-between group/key active:scale-95 transition-all"
              >
                 <svg className="w-6 h-6 text-purple-400 group-hover/key:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
                 </svg>
                 <span className="text-white font-display text-2xl font-black tracking-[0.2em]">{copied === 'nequi-main' ? 'COPIADO' : '0091100278'}</span>
                 <div className="w-6 h-6 opacity-0 group-hover/key:opacity-100 transition-opacity">📋</div>
              </button>

              <div className="text-center mt-6">
                 <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.5em]">Llave Nequi Negocios</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
