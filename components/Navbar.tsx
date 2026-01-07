
import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, LayoutGrid, Zap, ShoppingBag, Home, Layers, Eye, Smartphone, Cpu, MessageCircle, Briefcase, Boxes } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  toggleTheme: () => void;
  isDarkMode: boolean;
  isLoggedIn: boolean;
  onPortalClick: () => void;
  onHomeClick: () => void;
  onShopClick: () => void;
  onSectionClick: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, isLoggedIn, onPortalClick, onHomeClick, onShopClick, onSectionClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', id: 'landing', icon: <Home size={14} />, action: onHomeClick },
    { label: 'Tienda', id: 'shop', icon: <ShoppingBag size={14} />, action: onShopClick },
    { label: 'Servicios', id: 'services', icon: <Layers size={14} />, action: () => onSectionClick('services') },
    { label: 'Experiencia', id: 'cv', icon: <Briefcase size={14} />, action: () => onSectionClick('cv') },
    { label: 'Proyectos', id: 'projects', icon: <Eye size={14} />, action: () => onSectionClick('projects') },
    { label: 'Pagos', id: 'payments', icon: <Zap size={14} />, action: () => onSectionClick('payments') },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-700 ${scrolled ? 'p-2 md:p-4' : 'p-4 md:p-8'}`}>
      <div className={`max-w-7xl mx-auto rounded-[40px] px-10 py-5 flex items-center justify-between transition-all duration-700 ${scrolled ? 'glass-card border-brand-cyan/30 shadow-[0_40px_80px_rgba(0,0,0,0.6)] bg-brand-dark/90 backdrop-blur-3xl' : 'bg-transparent'}`}>
        
        <div className="flex items-center gap-6 cursor-pointer group" onClick={onHomeClick}>
          {/* Logo Mejorado: Estilo Nexo Arquitectónico */}
          <div className="relative w-14 h-14 group">
            <div className="absolute inset-0 bg-brand-cyan blur-xl opacity-20 group-hover:opacity-60 transition-opacity"></div>
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-brand-blue via-brand-vivid to-brand-cyan p-[2px] shadow-[0_0_40px_rgba(0,223,216,0.4)] group-hover:rotate-[360deg] transition-all duration-1000 relative z-10">
              <div className="w-full h-full rounded-[14px] bg-brand-dark flex items-center justify-center overflow-hidden">
                <Boxes className="text-white group-hover:scale-110 transition-transform" size={24} />
              </div>
            </div>
            {/* Elemento decorativo orbital */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-brand-vivid rounded-full border-2 border-brand-dark animate-pulse z-20"></div>
          </div>
          
          <div className="flex flex-col">
            <span className="font-display font-black text-2xl tracking-tighter uppercase leading-none text-white group-hover:text-brand-cyan transition-colors">
               𝗗𝗜𝗚𝗜𝗧𝗔𝗟 <span className="text-brand-cyan italic">𝗦𝗢𝗟𝗨𝗧𝗜𝗢𝗡</span>
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.6em] text-slate-500 mt-1">BUILD v7.9.5-SOLUTIONS</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { item.action(); setIsMenuOpen(false); }}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all relative group flex items-center gap-3 ${
                activeSection === item.id 
                ? 'text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20' 
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {item.icon}
              {item.label}
              {activeSection === item.id && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-brand-cyan rounded-full shadow-[0_0_20px_rgba(0,223,216,1)]"></div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <button 
            onClick={onPortalClick}
            className="hidden md:flex px-10 py-4 rounded-2xl bg-white text-brand-dark text-[10px] font-black uppercase tracking-[0.4em] hover:bg-brand-cyan hover:text-white hover:scale-110 active:scale-95 transition-all items-center gap-4 shadow-3xl"
          >
            <Shield size={16} className={isLoggedIn ? 'text-brand-emerald' : 'text-slate-900'} />
            {isLoggedIn ? 'Master Node' : 'Access Portal'}
          </button>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all shadow-2xl border-2 ${isMenuOpen ? 'bg-brand-vivid border-brand-vivid scale-90' : 'glass-card border-white/10 hover:border-brand-cyan'}`}
          >
            {isMenuOpen ? <X size={32} /> : <LayoutGrid size={32} />}
          </button>
        </div>

        {/* Overlay de Navegación Dinámico */}
        <div className={`fixed inset-0 top-0 left-0 w-full h-screen bg-brand-dark/98 backdrop-blur-3xl z-[300] transition-all duration-700 flex flex-col justify-center items-center ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>
          
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 w-20 h-20 rounded-[30px] glass-card border-brand-vivid/30 flex items-center justify-center text-brand-vivid shadow-[0_0_40px_rgba(255,0,128,0.3)] hover:scale-110 transition-transform">
            <X size={48} />
          </button>

          <div className="relative z-10 flex flex-col items-center gap-8 w-full px-12 animate-in slide-in-from-top-10 duration-700">
            <div className="flex flex-col items-center gap-4 mb-10">
               <div className="w-24 h-24 rounded-3xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan shadow-3xl mb-4">
                  <Cpu size={48} className="animate-spin-slow" />
               </div>
               <h2 className="text-4xl font-display font-black text-white uppercase tracking-[0.5em]">MENU_PRINCIPAL</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => { item.action(); setIsMenuOpen(false); }}
                  className={`group relative overflow-hidden p-10 rounded-[40px] flex items-center gap-10 transition-all duration-500 border-2 ${activeSection === item.id ? 'bg-brand-cyan border-brand-cyan text-brand-dark' : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-brand-cyan'}`}
                >
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-500 ${activeSection === item.id ? 'bg-brand-dark text-brand-cyan' : 'bg-white/5 text-slate-400 group-hover:bg-brand-cyan group-hover:text-brand-dark'}`}>
                    {React.cloneElement(item.icon as React.ReactElement, { size: 40 })}
                  </div>
                  <div className="text-left">
                    <span className="block text-4xl md:text-5xl font-display font-black uppercase tracking-tighter">{item.label}</span>
                    <span className="block text-[10px] font-black uppercase tracking-[0.3em] opacity-50 mt-1">Acceder al nodo v7.9.5</span>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-10"></div>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full max-w-4xl">
               <button 
                onClick={() => { onPortalClick(); setIsMenuOpen(false); }}
                className="flex-1 py-10 bg-gradient-to-r from-brand-blue via-brand-vivid to-brand-cyan text-white font-display font-black text-2xl rounded-[40px] uppercase tracking-[0.2em] shadow-[0_40px_80px_rgba(0,0,0,0.6)] flex items-center justify-center gap-8 group hover:scale-105 transition-all"
              >
                <Shield size={36} className="group-hover:rotate-12 transition-transform" />
                {isLoggedIn ? 'IR AL HUB' : 'AUTENTICAR'}
              </button>

              <button 
                onClick={() => { onSectionClick('contact'); setIsMenuOpen(false); }}
                className="flex-1 py-10 glass-card text-white font-display font-black text-2xl rounded-[40px] uppercase tracking-[0.2em] flex items-center justify-center gap-8 hover:bg-white/10 transition-all border-2 border-white/10"
              >
                <MessageCircle size={36} />
                CONTACTO
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
