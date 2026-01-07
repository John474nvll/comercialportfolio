
import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, LayoutGrid, Zap } from 'lucide-react';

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', id: 'hero' },
    { label: 'Servicios', id: 'services' },
    { label: 'Bio', id: 'personal' },
    { label: 'Ecosistemas', id: 'projects' },
    { label: 'Pagos', id: 'payments' },
  ];

  const scrollTo = (id: string) => {
    onHomeClick();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'p-4' : 'p-8'}`}>
      <div className={`max-w-7xl mx-auto rounded-[32px] px-8 py-5 flex items-center justify-between transition-all duration-500 ${scrolled ? 'glass-morphism border-brand-cyan/20 shadow-2xl' : 'bg-transparent'}`}>
        
        {/* Logo HD */}
        <div className="flex items-center gap-5 cursor-pointer group" onClick={onHomeClick}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-blue via-brand-vivid to-brand-cyan p-[2px] shadow-[0_0_30px_rgba(0,223,216,0.2)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
            <div className="w-full h-full rounded-[14px] bg-brand-dark flex items-center justify-center font-display font-black text-white text-lg">
              JV
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tighter uppercase leading-none text-white group-hover:text-brand-cyan transition-colors">
              Johnatan <span className="text-multicolor italic">Digital</span>
            </span>
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-500 mt-1">Fullstack Architect</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] transition-all relative group ${
                activeSection === item.id 
                ? 'text-brand-cyan' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-brand-cyan rounded-full shadow-[0_0_15px_rgba(0,223,216,0.8)]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onPortalClick}
            className="hidden md:flex px-8 py-3.5 rounded-xl bg-white text-brand-dark text-[9px] font-black uppercase tracking-[0.3em] hover:bg-brand-cyan hover:text-white hover:scale-105 active:scale-95 transition-all items-center gap-3 shadow-xl"
          >
            <Shield size={14} className={isLoggedIn ? 'text-brand-emerald' : 'text-slate-950'} />
            {isLoggedIn ? 'Dashboard' : 'Nexus Entry'}
          </button>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-12 h-12 rounded-xl glass-morphism border-white/10 flex items-center justify-center text-white"
          >
            {isMenuOpen ? <X size={24} /> : <LayoutGrid size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 top-[100px] mx-4 h-[calc(100vh-140px)] lg:hidden glass-morphism rounded-[48px] z-[90] transition-all duration-700 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'}`}>
          <div className="p-12 flex flex-col items-center justify-center h-full gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-4xl font-display font-black text-white uppercase tracking-tighter hover:text-brand-cyan transition-all"
              >
                {item.label}
              </button>
            ))}
            <div className="w-full h-px bg-white/5 my-4"></div>
            <button 
              onClick={onPortalClick}
              className="w-full py-8 bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-display font-black text-xl rounded-3xl uppercase tracking-widest"
            >
              {isLoggedIn ? 'Master Panel' : 'Secure Entry'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
