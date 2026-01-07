
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Design } from './components/Design';
import { Projects } from './components/Projects';
import { CV } from './components/CV';
import { Quotation } from './components/Quotation';
import { Payments } from './components/Payments';
import { Contact } from './components/Contact';
import { ChatBot } from './components/ChatBot';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { User } from './types';
import { Github, Linkedin, Twitter, Instagram, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('digital_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('digital_user', JSON.stringify(userData));
    setShowAuth(false);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('digital_user');
    setView('landing');
  };

  const togglePortal = () => {
    if (user) {
      setView(view === 'landing' ? 'dashboard' : 'landing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowAuth(true);
    }
  };

  useEffect(() => {
    if (view === 'dashboard') return;
    
    const handleScroll = () => {
      const sections = ['hero', 'services', 'design', 'projects', 'quotation'];
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  return (
    <div className={`min-h-screen transition-colors duration-700 bg-slate-950 text-white selection:bg-brand-purple/40`}>
      <Navbar 
        activeSection={activeSection} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        isDarkMode={isDarkMode}
        isLoggedIn={!!user}
        onPortalClick={togglePortal}
        onHomeClick={() => setView('landing')}
      />
      
      <main className="relative animate-in fade-in duration-1000">
        {view === 'landing' ? (
          <>
            <section id="hero" className="overflow-hidden"><Hero /></section>
            <div className="neon-line opacity-40 mx-auto max-w-7xl"></div>
            <section id="services" className="bg-slate-900/10"><Services /></section>
            <section id="design"><Design /></section>
            <div className="neon-line opacity-40 mx-auto max-w-7xl rotate-1"></div>
            <section id="projects"><Projects /></section>
            <section id="cv" className="bg-slate-900/20"><CV /></section>
            <section id="quotation" className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent"></div>
              <Quotation />
            </section>
            <section id="payments"><Payments /></section>
            <section id="contact"><Contact /></section>
          </>
        ) : (
          user && <Dashboard user={user} onLogout={handleLogout} />
        )}
      </main>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />}

      <footer className="pt-32 pb-16 px-6 relative overflow-hidden bg-black border-t border-white/5 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-purple to-transparent shadow-[0_0_20px_#a855f7]"></div>
        
        <div className="max-w-4xl mx-auto space-y-16 relative z-10">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase leading-none">
              Johnatan<br />
              <span className="gradient-text italic">Digital Solution</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
              Transformando ambiciones en ecosistemas digitales escalables. Arquitectura de software orientada a resultados globales.
            </p>
          </div>

          <div className="flex justify-center items-center flex-wrap gap-4">
            <a href="#" className="p-4 rounded-2xl glass hover:text-brand-purple transition-all hover:-translate-y-2 group border border-white/10">
              <Github size={24} className="group-hover:drop-shadow-[0_0_8px_currentColor]" />
            </a>
            <a href="#" className="p-4 rounded-2xl glass hover:text-brand-blue transition-all hover:-translate-y-2 group border border-white/10">
              <Linkedin size={24} className="group-hover:drop-shadow-[0_0_8px_currentColor]" />
            </a>
            <a href="#" className="p-4 rounded-2xl glass hover:text-brand-cyan transition-all hover:-translate-y-2 group border border-white/10">
              <Twitter size={24} className="group-hover:drop-shadow-[0_0_8px_currentColor]" />
            </a>
            <a href="#" className="p-4 rounded-2xl glass hover:text-brand-pink transition-all hover:-translate-y-2 group border border-white/10">
              <Instagram size={24} className="group-hover:drop-shadow-[0_0_8px_currentColor]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/5">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Expertise</h4>
              <p className="text-sm font-bold text-slate-300">Software Architecture</p>
              <p className="text-sm font-bold text-slate-300">UI/UX Creative Direction</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Localización</h4>
              <p className="text-sm font-bold text-slate-300">Medellín, Colombia</p>
              <p className="text-sm font-bold text-slate-300">Presencia Remota Global</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Contacto</h4>
              <p className="text-sm font-bold text-brand-purple">john474nvallejo@gmail.com</p>
              <p className="text-sm font-bold text-slate-300">+57 319 736 8698</p>
            </div>
          </div>

          <div className="pt-12 flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-brand-emerald/5 border border-brand-emerald/20 text-brand-emerald text-[9px] font-black uppercase tracking-[0.3em]">
              <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse shadow-[0_0_10px_#10b981]"></span>
              Queue Status: Available for Projects
            </div>
            <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.5em]">
              © {new Date().getFullYear()} Johnatan Vallejo Architect. High Performance Engineering.
            </p>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
