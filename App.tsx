
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { CV } from './components/CV';
import { Testimonials } from './components/Testimonials';
import { Quotation } from './components/Quotation';
import { Payments } from './components/Payments';
import { Contact } from './components/Contact';
import { ChatBot } from './components/ChatBot';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { ModuleDetail } from './components/ModuleDetail';
import { User, AppView, ModuleData, HeroSlide, Service, Project, PaymentConfig, ExperienceRecord, Order, SiteConfig, SubPage } from './types';
import { Github, Linkedin, Instagram, MessageCircle, Moon, Sun, ArrowLeft } from 'lucide-react';

const DEFAULT_HERO: HeroSlide[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop', tag: 'UNIVERSAL MASTER ARCHITECT', title: 'Johnatan Vallejo', desc: 'Orquestando el futuro digital desde Medellín para el cosmos. Ingeniería de alto rendimiento en la era de la Singularidad.', color: 'brand-cyan' },
  { id: '2', src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop', tag: 'UNIVERSAL CORE AI', title: 'Intelligent Systems', desc: 'Universal Business Technology: Ecosistemas intergalácticos que aprenden, escalan y dominan el flujo de datos global.', color: 'brand-vivid' },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeModule, setActiveModule] = useState<ModuleData | null>(null);
  const [activeSubPage, setActiveSubPage] = useState<SubPage | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [visitorHistory, setVisitorHistory] = useState<any[]>([]);
  
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('universal_site_config');
    return saved ? JSON.parse(saved) : {
      siteTitle: 'Johnatan Vallejo | Master Architect',
      heroText: 'Orquestando el futuro digital desde Medellín para el cosmos. Ingeniería de alto rendimiento.',
      accentColor: '#00DFD8',
      brandName: 'Universal Business Tech',
      footerText: '© 2025 UNIVERSAL BUSINESS TECHNOLOGY. ALL RIGHTS RESERVED.'
    };
  });

  const [heroSlides] = useState<HeroSlide[]>(DEFAULT_HERO);
  const [servicesData, setServicesData] = useState<Service[]>([]);
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(() => {
    const saved = localStorage.getItem('universal_payment_config');
    return saved ? JSON.parse(saved) : {
      nequiKey: '3197368698',
      paypalLink: 'https://paypal.me/johnatandeveloper',
      binanceId: '721869741',
      nubankAccount: '50822348',
      stripeKey: '',
      mercadopagoLink: ''
    };
  });

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('universal_theme', theme);
  }, [theme]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('universal_theme') as 'dark' | 'light';
    if (savedTheme) setTheme(savedTheme);

    const savedUser = localStorage.getItem('universal_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedOrders = localStorage.getItem('universal_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    const history = JSON.parse(localStorage.getItem('universal_visitors') || '[]');
    const newVisit = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      lang: navigator.language
    };
    const updatedHistory = [newVisit, ...history].slice(0, 100);
    localStorage.setItem('universal_visitors', JSON.stringify(updatedHistory));
    setVisitorHistory(updatedHistory);

    const initialServices: Service[] = [
      { id: 'seo', title: 'Cosmic SEO Node', description: 'Visibilidad a escala universal. Dominamos el algoritmo de búsqueda galáctico.', icon: 'Search', accent: 'text-brand-cyan', image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2070&auto=format&fit=crop', details: ['Indexación AI-Ready', 'Lighthouse 100/100', 'Core Web Vitals Elite'] },
      { id: 'ai', title: 'Nebula RAG Core', description: 'Agentes inteligentes con memoria estelar persistente para ventas automáticas.', icon: 'Cpu', accent: 'text-brand-emerald', image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop', details: ['Meta Cloud API Integration', 'Persistente Knowledge Base'] },
      { id: 'ecom', title: 'Infinite E-commerce', description: 'Tiendas de rendimiento extremo para negocios masivos y escalables.', icon: 'ShoppingBag', accent: 'text-brand-vivid', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2010&auto=format&fit=crop', details: ['Headless Architecture', 'Edge Payment Processing'] }
    ];
    setServicesData(initialServices);

    const initialProjects: Project[] = [
      { id: 'p1', name: 'Universal Business Tech', category: 'Enterprise Core', url: 'https://universalbussinestechnology.000webhostapp.com/', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop', description: 'Ecosistema centralizado de gestión.', stats: [{label: 'Tech', value: 'PHP/JS'}, {label: 'Scope', value: 'Global'}] },
      { id: 'p2', name: 'Software Store Engine', category: 'E-commerce IA', url: 'https://tienda-de-software.minegos.co/', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop', description: 'Tienda automatizada de licencias.', stats: [{label: 'Uptime', value: '99.9%'}] }
    ];
    setProjectsData(initialProjects);
  }, []);

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('universal_orders', JSON.stringify(newOrders));
  };

  const handleUpdatePayments = (newConfig: PaymentConfig) => {
    setPaymentConfig(newConfig);
    localStorage.setItem('universal_payment_config', JSON.stringify(newConfig));
  };

  const handleSelectModule = (m: ModuleData) => {
    setActiveModule(m);
    setView('module');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('universal_user', JSON.stringify(u));
    setView('dashboard');
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('universal_user');
    setView('landing');
  };

  const experiences: ExperienceRecord[] = [
    { id: 'exp1', role: 'Universal Web Architect', company: siteConfig.brandName, period: '07/2020 - Presente', description: 'Orquestando sistemas informáticos de alto rendimiento y escalabilidad masiva.', techStack: ['PHP', 'React', 'Node.js', 'AI RAG'] }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${theme === 'dark' ? 'bg-brand-dark text-white' : 'bg-brand-soft text-slate-900'} selection:bg-brand-cyan/40 font-sans`}>
      <Navbar 
        activeSection="hero"
        toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
        isDarkMode={theme === 'dark'}
        isLoggedIn={!!user}
        onPortalClick={() => user ? setView('dashboard') : setShowAuth(true)}
        onHomeClick={() => { setView('landing'); setActiveModule(null); setActiveSubPage(null); }}
      />
      
      {/* Floating Theme Toggle */}
      <button 
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="fixed bottom-8 left-8 z-[110] w-16 h-16 glass-card rounded-2xl flex items-center justify-center shadow-3xl hover:scale-110 active:scale-95 transition-all border-brand-cyan/20"
      >
        {theme === 'dark' ? <Sun size={28} className="text-brand-gold" /> : <Moon size={28} className="text-brand-blue" />}
      </button>

      <main className="relative">
        {view === 'landing' && (
          <div className="animate-in fade-in duration-1000">
            <section id="hero">
              <Hero 
                slides={heroSlides} 
                onExplore={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})} 
              />
            </section>
            <section id="services"><Services services={servicesData} onSelectModule={handleSelectModule} /></section>
            <section id="personal"><CV experiences={experiences} education={ExperiencesData.education} certifications={ExperiencesData.certifications} /></section>
            <section id="testimonials"><Testimonials /></section>
            <section id="projects"><Projects projects={projectsData} onSelectProject={handleSelectModule} /></section>
            <section id="quotation"><Quotation onOrderGenerated={(o) => handleUpdateOrders([...orders, o])} /></section>
            <section id="payments"><Payments config={paymentConfig} /></section>
            <section id="contact"><Contact /></section>
          </div>
        )}

        {view === 'dashboard' && user && (
          <Dashboard 
            user={user} 
            onLogout={handleLogout} 
            visitorHistory={visitorHistory}
            dbData={{ hero: heroSlides, services: servicesData, projects: projectsData, payments: paymentConfig, orders }}
            onUpdateData={(type, data) => {
              if (type === 'orders') handleUpdateOrders(data);
              if (type === 'payments') handleUpdatePayments(data);
            }}
          />
        )}

        {view === 'module' && activeModule && (
          <ModuleDetail 
            data={activeModule} 
            onBack={() => setView('landing')} 
            allModules={[
              ...servicesData.map(s => ({type: 'service', ...s, content: s.description, title: s.title} as any)), 
              ...projectsData.map(p => ({type: 'project', title: p.name, content: p.description, ...p} as any))
            ]}
            onSelectModule={handleSelectModule}
          />
        )}
      </main>

      <a 
        href="https://wa.me/573197368698?text=Hola%20Johnatan,%20vi%20tu%20plataforma%20Universal%20Tech%20y%20me%20gustaría%20una%20consultoría." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[110] w-20 h-20 bg-brand-emerald rounded-3xl flex items-center justify-center text-brand-dark shadow-[0_25px_50px_rgba(0,255,148,0.4)] hover:scale-110 active:scale-95 transition-all animate-float-fast"
      >
        <MessageCircle size={44} />
      </a>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />}

      <footer className="pt-48 pb-24 px-6 relative overflow-hidden text-center">
        <div className="section-wrapper">
          <div className="flex flex-col md:flex-row justify-between items-center gap-16 mb-24">
             <div className="text-left space-y-6">
               <h2 className="text-5xl font-display font-black tracking-tighter uppercase leading-none">
                 Johnatan Vallejo<br />
                 <span className="gradient-text-vibrant italic">{siteConfig.brandName}</span>
               </h2>
               <p className="text-slate-500 max-w-sm text-sm font-black uppercase tracking-[0.5em] leading-relaxed">
                 The Universal Standard for Digital Excellence.
               </p>
             </div>
             <div className="flex gap-8">
                {[
                  { icon: Github, url: 'https://github.com/johnvll/hv' },
                  { icon: Linkedin, url: 'https://www.linkedin.com/in/johnatan-vallejo-60938a190' },
                  { icon: Instagram, url: 'https://www.instagram.com/johnncloudy/' }
                ].map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-20 h-20 rounded-3xl glass-card border-white/10 flex items-center justify-center text-slate-500 hover:text-brand-cyan hover:border-brand-cyan transition-all transform hover:-translate-y-4 hover:bg-white/10">
                    <social.icon size={32} />
                  </a>
                ))}
             </div>
          </div>
          <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
             <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.6em]">{siteConfig.footerText}</p>
             <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="text-[11px] font-black uppercase tracking-widest text-brand-cyan flex items-center gap-3">
                <ArrowLeft size={16} className="rotate-90" /> VOLVER AL ORIGEN
             </button>
          </div>
        </div>
      </footer>
      <ChatBot onOrderGenerated={(order) => {
        const current = JSON.parse(localStorage.getItem('universal_orders') || '[]');
        const updated = [...current, order];
        localStorage.setItem('universal_orders', JSON.stringify(updated));
        setOrders(updated);
      }} />
    </div>
  );
};

const ExperiencesData = {
  education: [
    { id: 'edu1', degree: 'Singularidad IA & Machine Learning', institution: 'Platzi', period: '2022 - 2023' },
    { id: 'edu2', degree: 'Master Full Stack Development', institution: 'Digital House', period: '12/2020 - 07/2022' }
  ],
  certifications: [
    { id: 'cert1', name: 'ITIL v4 Foundation', year: '2020' },
    { id: 'cert2', name: 'Cisco CCNA Certified', year: '2010' }
  ]
};

export default App;
