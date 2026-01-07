
import React, { useState } from 'react';
import { 
  Send, Mail, MessageCircle, MapPin, 
  Linkedin, Github, Instagram, ArrowRight,
  Clock, ShieldCheck, Zap, UserCheck, CheckCircle,
  RefreshCw
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('ESTABLISHING CONNECTION...');
    
    // WhatsApp Number: +57 319 736 8698
    setTimeout(() => {
      const waMessage = `🚀 *NUEVA PROPUESTA DE PROYECTO*\n\n👤 *Lead:* ${formData.name}\n📧 *Email:* ${formData.email}\n\n📝 *Mensaje:* ${formData.message}\n\n_Origen: Johnatan Digital Portfolio_`;
      
      setStatus('OPENING GATEWAY...');
      setIsSent(true);
      
      setTimeout(() => {
        window.open(`https://wa.me/573197368698?text=${encodeURIComponent(waMessage)}`, '_blank');
        setStatus('');
        setFormData({ name: '', email: '', message: '' });
        setIsSent(false);
      }, 1500);
    }, 2000);
  };

  return (
    <div id="contact" className="py-40 px-6 relative bg-carbon">
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          
          {/* Contact Information Side */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card border-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-[0.5em] shadow-xl">
                 <Zap size={14} className="animate-pulse" /> Available for Scale
              </div>
              <h2 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
                Let's Build <br />
                <span className="gradient-text-vibrant italic">Impact</span>
              </h2>
              <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-md">
                ¿Listo para transformar tu visión en una arquitectura digital robusta? Iniciemos el diagnóstico técnico hoy mismo.
              </p>
            </div>

            <div className="space-y-8">
               <a href="https://wa.me/573197368698" target="_blank" rel="noopener noreferrer" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-purple group-hover:scale-110 group-hover:bg-brand-purple group-hover:text-white transition-all shadow-xl">
                     <MessageCircle size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-1">WhatsApp Direct</p>
                    <p className="text-2xl font-display font-black text-white uppercase tracking-tight group-hover:text-brand-purple transition-colors">+57 319 736 8698</p>
                  </div>
               </a>
               
               <a href="mailto:john474nvallejo@gmail.com" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-blue group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all shadow-xl">
                     <Mail size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-1">Corporate Email</p>
                    <p className="text-2xl font-display font-black text-white uppercase tracking-tight group-hover:text-brand-blue transition-colors">john474nvallejo@gmail.com</p>
                  </div>
               </a>

               <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-emerald group-hover:scale-110 group-hover:bg-brand-emerald group-hover:text-white transition-all shadow-xl">
                     <MapPin size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-1">Current Node</p>
                    <p className="text-2xl font-display font-black text-white uppercase tracking-tight">Medellín, Colombia</p>
                  </div>
               </div>
            </div>

            {/* Availability Indicators */}
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 glass-card rounded-3xl border-white/5 flex flex-col items-center gap-2 text-center">
                  <Clock size={20} className="text-brand-cyan mb-2" />
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Response Time</span>
                  <span className="text-xs font-bold text-white uppercase tracking-tighter">&lt; 2 Hours</span>
               </div>
               <div className="p-6 glass-card rounded-3xl border-white/5 flex flex-col items-center gap-2 text-center">
                  <UserCheck size={20} className="text-brand-emerald mb-2" />
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Active Clients</span>
                  <span className="text-xs font-bold text-white uppercase tracking-tighter">04 Limited Slots</span>
               </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-purple/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            <form onSubmit={handleSubmit} className="glass-card p-12 md:p-16 rounded-[64px] border-white/10 space-y-8 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden">
              
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan"></div>

              <div className="space-y-4">
                <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter flex items-center gap-4">
                  <Send className="text-brand-purple" /> Secure Submission
                </h3>
                <p className="text-slate-500 text-sm font-medium">Completa el formulario para iniciar la consultoría técnica. Encriptación SSL de 256 bits.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-4">Nombre / Empresa</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Ej. Alexander Pierce / Tech Inc" 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-brand-purple focus:bg-slate-900 transition-all placeholder:text-slate-700"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-4">Canal de Respuesta (Email)</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="nombre@empresa.com" 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-brand-blue focus:bg-slate-900 transition-all placeholder:text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-4">Especificaciones de la Propuesta</label>
                <textarea 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe el reto técnico o el ecosistema que deseas escalar..." 
                  className="w-full bg-slate-900/50 border border-white/10 rounded-3xl px-8 py-6 text-white font-bold outline-none focus:border-brand-emerald focus:bg-slate-900 transition-all placeholder:text-slate-700 resize-none"
                />
              </div>

              <div className="pt-6">
                <button 
                  type="submit"
                  disabled={status !== '' || isSent}
                  className={`relative w-full py-10 rounded-[32px] font-display font-black text-2xl uppercase tracking-[0.2em] shadow-2xl overflow-hidden transition-all duration-500 active:scale-95 disabled:grayscale
                    ${isSent 
                      ? 'bg-brand-emerald text-white' 
                      : 'bg-white text-slate-950 hover:bg-slate-100 hover:scale-[1.02]'
                    }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-6">
                    {status ? (
                       <>
                         <RefreshCw className="animate-spin" size={28} />
                         <span>{status}</span>
                       </>
                    ) : isSent ? (
                       <>
                         <CheckCircle size={28} />
                         <span>Gateway Open</span>
                       </>
                    ) : (
                       <>
                         <span>Dispatch Core</span>
                         <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
                       </>
                    )}
                  </div>
                  
                  {!status && !isSent && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-purple/5 to-transparent skew-x-[-25deg] animate-shimmer"></div>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[9px] font-black text-slate-700 uppercase tracking-[0.4em]">
                 <div className="h-[1px] w-12 bg-white/5"></div>
                 <ShieldCheck size={14} className="text-brand-emerald" />
                 SMTP Verified Gateway
                 <div className="h-[1px] w-12 bg-white/5"></div>
              </div>
            </form>

            {/* Social Dock */}
            <div className="mt-16 flex justify-center gap-4">
               {[
                 { icon: <Linkedin size={24} />, color: 'hover:text-brand-blue', label: 'LinkedIn', url: 'https://www.linkedin.com/in/johnatan-vallejo-60938a190' },
                 { icon: <Github size={24} />, color: 'hover:text-brand-cyan', label: 'GitHub', url: 'https://github.com/jclouds312' },
                 { icon: <Instagram size={24} />, color: 'hover:text-brand-pink', label: 'Instagram', url: 'https://www.instagram.com/johnncloudy/' }
               ].map((social, i) => (
                 <a 
                  key={i} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`p-6 glass-card rounded-3xl border-white/10 text-slate-500 ${social.color} transition-all duration-500 hover:-translate-y-2 hover:bg-white/5 hover:border-white/20`}
                  title={social.label}
                 >
                   {social.icon}
                 </a>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
