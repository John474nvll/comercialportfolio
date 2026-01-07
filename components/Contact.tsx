
import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Enviando...');
    // Simulate WhatsApp or email redirect
    const waMessage = `Nuevo mensaje de ${formData.name} (${formData.email}): ${formData.message}`;
    setTimeout(() => {
      window.open(`https://wa.me/573197368698?text=${encodeURIComponent(waMessage)}`, '_blank');
      setStatus('Redirigiendo a WhatsApp...');
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div>
              <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.4em] mb-4">Let's Connect</h2>
              <h3 className="text-5xl md:text-7xl font-black dark:text-white light:text-slate-900 tracking-tighter leading-none mb-8 uppercase">
                Hagamos algo <br />
                <span className="gradient-text italic">Extraordinario</span>
              </h3>
              <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-lg leading-relaxed max-w-md font-medium">
                ¿Tienes una idea desafiante? Estoy listo para construir la infraestructura digital que tu negocio necesita.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="glass p-8 rounded-[32px] border border-white/5 bento-card">
                 <p className="text-[10px] font-black uppercase text-purple-500 mb-2 tracking-widest">WhatsApp</p>
                 <p className="text-xl font-black dark:text-white light:text-slate-900">+57 319 736 8698</p>
               </div>
               <div className="glass p-8 rounded-[32px] border border-white/5 bento-card">
                 <p className="text-[10px] font-black uppercase text-blue-500 mb-2 tracking-widest">Email</p>
                 <p className="text-xl font-black dark:text-white light:text-slate-900 truncate">john474nvallejo@gmail.com</p>
               </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-purple-500/10 blur-[100px] rounded-full -z-10"></div>
            <form onSubmit={handleSubmit} className="glass p-12 rounded-[48px] border border-white/10 space-y-6 shadow-2xl">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Tu Nombre</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ej. Alexander Pierce" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 dark:text-white light:text-slate-900 outline-none focus:ring-2 focus:ring-purple-500 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email de Negocio</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="nombre@empresa.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 dark:text-white light:text-slate-900 outline-none focus:ring-2 focus:ring-purple-500 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Propuesta / Mensaje</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="¿Cómo puedo ayudarte a escalar?" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 dark:text-white light:text-slate-900 outline-none focus:ring-2 focus:ring-purple-500 transition-all font-medium resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={status !== '' && status !== 'Redirigiendo a WhatsApp...'}
                className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl uppercase tracking-[0.2em] text-sm"
              >
                {status || 'Enviar Mensaje Directo'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
