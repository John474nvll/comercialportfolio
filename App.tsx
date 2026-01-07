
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
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('digital_user');
    if (savedUser) setUser(JSON.parse(savedUser));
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
    } else {
      setShowAuth(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-purple/40 font-sans">
      <Navbar 
        activeSection={activeSection} 
        toggleTheme={() => {}} 
        isDarkMode={true}
        isLoggedIn={!!user}
        onPortalClick={togglePortal}
        onHomeClick={() => setView('landing')}
      />
      
      <main className="relative animate-in fade-in duration-700">
        {view === 'landing' ? (
          <>
            <section id="hero"><Hero /></section>
            <section id="services"><Services /></section>
            <section id="design"><Design /></section>
            <section id="projects"><Projects /></section>
            <section id="cv"><CV /></section>
            <section id="quotation"><Quotation /></section>
            <section id="payments"><Payments /></section>
            <section id="contact"><Contact /></section>
          </>
        ) : (
          user && <Dashboard user={user} onLogout={handleLogout} />
        )}
      </main>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />}

      <footer className="pt-32 pb-16 px-6 bg-black border-t border-white/5">
        <div className="section-wrapper text-center">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase mb-12">
            Johnatan<br />
            <span className="gradient-text-vibrant italic">Digital Architect</span>
          </h2>
          
          <div className="flex justify-center gap-6 mb-16">
            <a href="#" className="p-4 rounded-2xl glass-card hover:text-brand-purple transition-all hover:-translate-y-2"><Github size={24} /></a>
            <a href="#" className="p-4 rounded-2xl glass-card hover:text-brand-blue transition-all hover:-translate-y-2"><Linkedin size={24} /></a>
            <a href="#" className="p-4 rounded-2xl glass-card hover:text-brand-pink transition-all hover:-translate-y-2"><Instagram size={24} /></a>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col items-center gap-6">
            <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.6em]">
              © 2025 JOHNATAN VALLEJO ARCHITECT. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
