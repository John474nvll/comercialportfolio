
import React, { useState } from 'react';
import { Menu, X, Shield, LayoutGrid } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  toggleTheme: () => void;
  isDarkMode: boolean;
  isLoggedIn: boolean;
  onPortalClick: () => void;
  onHomeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, toggleTheme, isLoggedIn, onPortalClick, onHomeClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Inicio', id: 'hero' },
    { label: 'Servicios', id: 'services' },
    { label: 'Diseño', id: 'design' },
    { label: 'Proyectos', id: 'projects' },
    { label: 'Cotizar', id: 'quotation' },
  ];

  const scrollTo = (id: string) => {
    onHomeClick();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-6">
      <div className="max-w-7xl mx-auto glass-card rounded-[32px] px-8 py-4 flex items-center justify-between shadow-2xl relative">
        
        {/* Logo */}
        <div className="flex items-center gap-4 cursor-pointer group" onClick={onHomeClick}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center font-display font-black text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-transform">
            JV
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-lg tracking-tighter uppercase leading-none">
              Johnatan <span className="text-brand-purple italic">Digital</span>
            </span>
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-500">Fullstack Architect</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group ${
                activeSection === item.id 
                ? 'text-white bg-white/10' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-brand-purple rounded-full blur-[2px]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onPortalClick}
            className="hidden md:flex px-8 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-white/10 transition-all items-center gap-3"
          >
            <Shield size={14} className={isLoggedIn ? 'text-brand-emerald' : 'text-slate-500'} />
            {isLoggedIn ? 'Mi Panel' : 'Client Access'}
          </button>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-white"
          >
            {isMenuOpen ? <X size={24} /> : <LayoutGrid size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 top-[110px] mx-6 h-[calc(100vh-140px)] lg:hidden glass-card rounded-[48px] z-[90] transition-all duration-500 overflow-hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
          <div className="p-10 flex flex-col items-center justify-center h-full gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-3xl font-display font-black text-white uppercase tracking-tighter hover:text-brand-purple transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={onPortalClick}
              className="w-full py-7 bg-gradient-to-r from-brand-purple to-brand-blue text-white font-display font-black text-xl rounded-3xl uppercase tracking-widest shadow-2xl"
            >
              {isLoggedIn ? 'Mi Dashboard' : 'Acceso Clientes'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
