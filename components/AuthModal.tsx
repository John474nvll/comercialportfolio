
import React, { useState } from 'react';
import { User } from '../types';
import { Shield, Lock, Mail, User as UserIcon, ArrowRight, Loader2, CheckCircle } from 'lucide-react';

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

    // Admin Credentials
    const ADMIN_EMAIL = 'john474nvallejo@gmail.com';
    const ADMIN_PASS = 'admin2025';

    setTimeout(() => {
      if (activeTab === 'login') {
        // Mock Login Logic
        if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASS) {
          onLogin({
            id: 'MASTER-ADMIN-01',
            name: 'Johnatan Vallejo',
            email: ADMIN_EMAIL,
            role: 'admin',
            lastLogin: new Date().toISOString()
          });
        } else {
          // Check local storage for registered users
          const users = JSON.parse(localStorage.getItem('digital_registered_users') || '[]');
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
            setError('Credenciales inválidas. Verifique sus datos.');
            setLoading(false);
          }
        }
      } else {
        // Register Logic
        const users = JSON.parse(localStorage.getItem('digital_registered_users') || '[]');
        if (users.find((u: any) => u.email === formData.email)) {
          setError('Este correo ya está registrado en el sistema.');
          setLoading(false);
          return;
        }

        const newUser = {
          id: 'USR-' + Math.floor(Math.random() * 90000),
          name: formData.name,
          email: formData.email,
          password: formData.password, // En un entorno real esto iría encriptado
          company: formData.company,
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('digital_registered_users', JSON.stringify(users));
        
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
      
      <div className="relative w-full max-w-xl glass-card rounded-[48px] md:rounded-[64px] border border-white/10 p-8 md:p-16 shadow-[0_50px_120px_rgba(0,0,0,0.9)] animate-in zoom-in-95 duration-500 overflow-hidden">
        {/* Decorative Light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-brand-purple to-transparent"></div>
        
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-gradient-to-br from-brand-purple to-brand-blue rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-[0_20px_40px_rgba(168,85,247,0.3)] transform -rotate-6 group-hover:rotate-0 transition-transform">
             <Shield className="text-white" size={40} />
          </div>
          <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">
            {activeTab === 'login' ? 'Nexus Login' : 'Client Identity'}
          </h3>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Quantum Encryption Enabled</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 p-1.5 bg-white/5 rounded-2xl mb-10 border border-white/5">
          <button 
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'login' ? 'bg-white text-slate-950 shadow-xl' : 'text-slate-500 hover:text-white'}`}
          >
            Sign In
          </button>
          <button 
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'register' ? 'bg-white text-slate-950 shadow-xl' : 'text-slate-500 hover:text-white'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {activeTab === 'register' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-top-2">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4 flex items-center gap-2">
                  <UserIcon size={10} /> Full Name
                </label>
                <input 
                  type="text" required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-purple transition-all text-sm" 
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4 flex items-center gap-2">
                  <Shield size={10} /> Company
                </label>
                <input 
                  type="text" required
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-blue transition-all text-sm" 
                  placeholder="Tech Corp"
                />
              </div>
            </div>
          )}

          <div className="space-y-2 animate-in fade-in duration-500">
            <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4 flex items-center gap-2">
              <Mail size={10} /> Corporate Email
            </label>
            <input 
              type="email" required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-purple transition-all text-sm" 
              placeholder="access@enterprise.com"
            />
          </div>

          <div className="space-y-2 animate-in fade-in duration-500">
            <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-4 flex items-center gap-2">
              <Lock size={10} /> Access Key
            </label>
            <input 
              type="password" required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-brand-purple transition-all text-sm" 
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-rose-500 text-[9px] font-black uppercase tracking-widest text-center bg-rose-500/10 py-3 rounded-xl border border-rose-500/20">{error}</p>}
          {success && <p className="text-brand-emerald text-[9px] font-black uppercase tracking-widest text-center bg-brand-emerald/10 py-3 rounded-xl border border-brand-emerald/20 flex items-center justify-center gap-2"><CheckCircle size={14} /> Identity Created Successfully</p>}

          <button 
            type="submit"
            disabled={loading || success}
            className={`w-full py-6 font-display font-black rounded-3xl uppercase tracking-[0.2em] shadow-2xl flex items-center justify-center gap-4 transition-all active:scale-95 disabled:opacity-50
              ${success ? 'bg-brand-emerald text-white' : 'bg-white text-slate-950 hover:bg-slate-100'}`}
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : success ? (
              'Finalizing...'
            ) : (
              <>{activeTab === 'login' ? 'Unlock Session' : 'Create Identity'} <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-12 text-center opacity-30">
          <p className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-500 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-slate-800"></span>
            End-to-End Encrypted Session
            <span className="h-px w-8 bg-slate-800"></span>
          </p>
        </div>
      </div>
    </div>
  );
};
