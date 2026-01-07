
import React, { useState } from 'react';
import { User } from '../types';
import { Shield, Lock, Mail, User as UserIcon, ArrowRight, Loader2, CheckCircle, Globe } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    company: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // MASTER CREDENTIALS: john474nvallejo@gmail.com / 0713root
    const ADMIN_EMAIL = 'john474nvallejo@gmail.com';
    const ADMIN_PASS = '0713root';

    setTimeout(() => {
      if (activeTab === 'login') {
        if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASS) {
          const adminUser: User = {
            id: 'MASTER-UNIVERSAL-01',
            name: 'Johnatan Vallejo',
            email: ADMIN_EMAIL,
            role: 'admin',
            lastLogin: new Date().toISOString()
          };
          onLogin(adminUser);
        } else {
          const users = JSON.parse(localStorage.getItem('universal_registered_users') || '[]');
          const foundUser = users.find((u: any) => u.email === formData.email && u.password === formData.password);
          
          if (foundUser) {
            onLogin({
              id: foundUser.id,
              name: foundUser.name,
              email: foundUser.email,
              role: 'client',
              company: foundUser.company,
              lastLogin: new Date().toISOString()
            });
          } else {
            setError('Acceso denegado. Protocolo Universal no reconoce estas credenciales.');
            setLoading(false);
          }
        }
      } else {
        const users = JSON.parse(localStorage.getItem('universal_registered_users') || '[]');
        if (users.find((u: any) => u.email === formData.email)) {
          setError('Identidad ya registrada en la base Universal.');
          setLoading(false);
          return;
        }

        const newUser = {
          id: 'USR-' + Math.floor(Math.random() * 90000),
          name: formData.name,
          email: formData.email,
          password: formData.password,
          company: formData.company,
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('universal_registered_users', JSON.stringify(users));
        
        setSuccess(true);
        setTimeout(() => {
          setActiveTab('login');
          setSuccess(false);
          setLoading(false);
        }, 2000);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-3xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-xl glass-card rounded-[64px] border border-white/10 p-10 md:p-20 shadow-[0_60px_120px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-500 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-cyan via-brand-vivid to-brand-gold"></div>
        
        <button onClick={onClose} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors p-2">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="text-center mb-14">
          <div className="w-24 h-24 rounded-[32px] bg-brand-cyan/10 border-2 border-brand-cyan/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(0,223,216,0.2)]">
            <Globe className="text-brand-cyan animate-pulse" size={48} />
          </div>
          <h2 className="text-4xl font-display font-black text-white uppercase tracking-tighter">
            {activeTab === 'login' ? 'Universal Access' : 'Register Node'}
          </h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.6em] mt-4">Universal Business Technology // Master Portal</p>
        </div>

        {success ? (
          <div className="py-16 text-center animate-in fade-in slide-in-from-bottom-6">
             <div className="w-24 h-24 rounded-full bg-brand-emerald/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(0,255,148,0.3)]">
                <CheckCircle className="text-brand-emerald" size={48} />
             </div>
             <p className="text-white font-black text-2xl uppercase tracking-tighter">Nodo Registrado</p>
             <p className="text-slate-500 text-sm mt-3 uppercase tracking-widest">Estableciendo enlace de login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {activeTab === 'register' && (
              <div className="space-y-8">
                <div className="relative">
                  <UserIcon className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
                  <input required placeholder="Identidad de Usuario" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl px-16 py-6 text-white font-bold outline-none focus:border-brand-cyan transition-all text-lg placeholder:text-slate-700" />
                </div>
                <div className="relative">
                  <Shield className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
                  <input placeholder="Entidad Corporativa" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl px-16 py-6 text-white font-bold outline-none focus:border-brand-cyan transition-all text-lg placeholder:text-slate-700" />
                </div>
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
              <input required type="email" placeholder="Canal de Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl px-16 py-6 text-white font-bold outline-none focus:border-brand-cyan transition-all text-lg placeholder:text-slate-700" />
            </div>
            
            <div className="relative">
              <Lock className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
              <input required type="password" placeholder="Protocolo de Acceso" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl px-16 py-6 text-white font-bold outline-none focus:border-brand-cyan transition-all text-lg placeholder:text-slate-700" />
            </div>

            {error && <p className="text-rose-500 text-[10px] font-black text-center animate-pulse uppercase tracking-[0.3em] bg-rose-500/10 py-4 rounded-xl border border-rose-500/20">{error}</p>}

            <button disabled={loading} className="w-full py-8 bg-white text-brand-dark rounded-3xl font-display font-black text-xl uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-brand-cyan hover:text-white transition-all shadow-[0_30px_60px_rgba(0,0,0,0.3)] disabled:opacity-50 active:scale-95 group">
              {loading ? <Loader2 className="animate-spin" /> : activeTab === 'login' ? 'Authorize Gateway' : 'Create Node'}
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>

            <div className="pt-10 border-t border-white/5 flex flex-col items-center gap-4">
              <button type="button" onClick={() => setActiveTab(activeTab === 'login' ? 'register' : 'login')} className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-colors">
                {activeTab === 'login' ? '¿No posees identidad? Registrar' : '¿Ya eres parte? Iniciar Sesión'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
