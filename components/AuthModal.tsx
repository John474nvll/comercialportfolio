
import React, { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: any) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Admin Credentials Logic
    const ADMIN_EMAIL = 'john474nvallejo@gmail.com';
    const ADMIN_PASS = 'admin2025'; // Simulated password for demo

    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        onLogin({
          id: 'MASTER-ADMIN-01',
          name: 'Johnatan Vallejo',
          email: ADMIN_EMAIL,
          role: 'admin'
        });
      } else if (isLogin) {
        // Mock Client login
        onLogin({
          id: 'USR-' + Math.floor(Math.random() * 9000),
          name: 'Verified Client',
          email: email,
          role: 'client'
        });
      } else {
        setError('Acceso denegado. Contacte soporte para registro.');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-3xl" onClick={onClose}></div>
      <div className="relative w-full max-w-md glass-card rounded-[56px] border border-white/10 p-12 shadow-[0_40px_100px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-brand-purple to-brand-blue rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
             <span className="text-white font-display font-black text-3xl">JV</span>
          </div>
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-tighter">
            {isLogin ? 'System Login' : 'Client Access'}
          </h3>
          <p className="text-slate-500 text-sm mt-2 font-medium">Authentication Required // AES-256</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Corporate Identifier</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-white font-bold outline-none focus:border-brand-purple transition-all" 
              placeholder="user@enterprise.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Access Key</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-white font-bold outline-none focus:border-brand-purple transition-all" 
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-400 text-[10px] font-black uppercase tracking-widest text-center">{error}</p>}

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-6 bg-white text-brand-dark font-display font-black rounded-3xl uppercase tracking-widest shadow-2xl disabled:opacity-50 flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-brand-dark/30 border-t-brand-dark rounded-full animate-spin"></div>
            ) : (
              'Unlock Console'
            )}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-700">Protected by Johnatan Vallejo Cyber-Security</p>
        </div>
      </div>
    </div>
  );
};
