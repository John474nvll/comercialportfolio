
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { CV } from './components/CV';
import { Quotation } from './components/Quotation';
import { Payments } from './components/Payments';
import { Contact } from './components/Contact';
import { ChatBot } from './components/ChatBot';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { ModuleDetail } from './components/ModuleDetail';
import { User, AppView, ModuleData, HeroSlide, Service, Project, PaymentConfig, ExperienceRecord, EducationRecord, Certification, Order } from './types';
import { Github, Linkedin, Instagram } from 'lucide-react';

const DEFAULT_HERO: HeroSlide[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072', tag: 'UNIVERSAL MASTER ARCHITECT', title: 'Johnatan Vallejo', desc: 'Ingeniería de alto rendimiento. Desarrollador Full Stack & Líder IT orquestando el futuro digital desde Medellín para el mundo.', color: 'brand-cyan' },
  { id: '2', src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070', tag: 'UNIVERSAL CORE AI', title: 'Intelligent Systems', desc: 'Universal Business Technology: Ecosistemas que aprenden y escalan. Integración nativa de LLMs para automatización total.', color: 'brand-vivid' },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [activeModule, setActiveModule] = useState<ModuleData | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [visitorHistory, setVisitorHistory] = useState<any[]>([]);
  
  const [heroSlides] = useState<HeroSlide[]>(DEFAULT_HERO);
  const [servicesData, setServicesData] = useState<Service[]>([]);
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>({
    nequiKey: '3197368698',
    paypalLink: 'https://paypal.me/johnatandeveloper',
    binanceId: '721869741',
    nubankAccount: '50822348'
  });

  useEffect(() => {
    // Auth Persist
    const savedUser = localStorage.getItem('universal_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    // Data Load
    const savedOrders = localStorage.getItem('universal_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    // Visitor Tracker
    const history = JSON.parse(localStorage.getItem('universal_visitors') || '[]');
    const newVisit = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      lang: navigator.language
    };
    const updatedHistory = [newVisit, ...history].slice(0, 50);
    localStorage.setItem('universal_visitors', JSON.stringify(updatedHistory));
    setVisitorHistory(updatedHistory);

    const initialServices: Service[] = [
      { id: 'seo', title: 'Universal SEO Node', description: 'Posicionamiento basado en semántica y autoridad técnica. Dominamos el algoritmo de búsqueda de Google 2025 con IA.', icon: 'Search', accent: 'text-brand-cyan', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015', details: ['Indexación AI-Ready', 'Core Web Vitals Elite', 'Semantic Graph Domination', 'Lighthouse 100/100'] },
      { id: 'ai', title: 'Universal RAG Core', description: 'Agentes conversacionales con memoria persistente y acceso a datos en tiempo real para ventas automatizadas 24/7.', icon: 'Cpu', accent: 'text-brand-emerald', image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=2010', details: ['Meta Cloud API Integration', 'Persistente Knowledge Base', 'Lead Scoring Automático', 'Multi-Language Support'] },
      { id: 'ecom', title: 'Infinite E-commerce', description: 'Tiendas de rendimiento extremo con arquitecturas headless. Escalabilidad masiva bajo el sello de Universal Business Technology.', icon: 'ShoppingBag', accent: 'text-brand-vivid', image: 'https://images.unsplash.com/photo-1523474253046-7cd2ad070262?q=80&w=2070', details: ['Headless Architecture', 'Edge Payment Processing', 'Real-time Stock Sync', 'Next.js 15 Ready'] }
    ];
    setServicesData(initialServices);

    const initialProjects: Project[] = [
      { id: 'p1', name: 'Universal Business Tech', category: 'Enterprise Core', url: 'https://universalbussinestechnology.000webhostapp.com/', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070', description: 'Ecosistema centralizado para la gestión de pedidos y entrega de e-commerce.', stats: [{label: 'Tech', value: 'PHP/JS'}, {label: 'Scope', value: 'Regional'}] },
      { id: 'p2', name: 'Software Store Engine', category: 'E-commerce IA', url: 'https://tienda-de-software.minegos.co/', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072', description: 'Tienda automatizada para distribución de licencias y servicios digitales.', stats: [{label: 'Uptime', value: '99.9%'}, {label: 'Automation', value: 'High'}] },
      { id: 'p3', name: 'Gastos Conductor AI', category: 'Mobile / SaaS', url: 'https://gastoscontrolconductor.000webhostapp.com/', image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2037', description: 'Aplicativo de control logístico y financiero para transportadores.', stats: [{label: 'Platform', value: 'Hybrid'}, {label: 'UI', value: 'Custom'}] }
    ];
    setProjectsData(initialProjects);
  }, []);

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('universal_orders', JSON.stringify(newOrders));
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
    { id: 'exp1', role: 'Desarrollador Web Full Stack', company: 'Universal Business Technology (Medellín)', period: '07/2020 - Presente', description: 'Líder técnico orquestando sistemas informáticos para clientes globales. Desarrollo de aplicativos corporativos de alto impacto.', techStack: ['PHP', 'React', 'Node.js', 'MySQL', 'APIs'] },
    { id: 'exp2', role: 'Líder IT', company: 'Comware S.A.S', period: '11/2017 - 07/2019', description: 'Coordinación de plataformas de autogestión y CRM para TigoUne a nivel nacional.', techStack: ['C++', 'CRM', 'Networks', 'IT Management'] },
    { id: 'exp3', role: 'Analista de Software', company: 'Priceless de Colombia / Compufacil', period: '01/2017 - 11/2017', description: 'Programación de sistemas para audiencias virtuales y web para consultas judiciales.', techStack: ['Java Spring', 'Linux', 'SQL', 'JavaScript'] },
    { id: 'exp4', role: 'Líder Administrativo IT', company: 'Universal Servicios Tecnológicos', period: '05/2014 - 12/2016', description: 'Desarrollador full stack encargado de sistemas de pedidos y e-commerce.', techStack: ['Laravel', 'CodeIgniter', 'Angular', 'MVC'] }
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-cyan/40 font-sans">
      <Navbar 
        activeSection="hero"
        toggleTheme={() => {}} 
        isDarkMode={true}
        isLoggedIn={!!user}
        onPortalClick={() => user ? setView('dashboard') : setShowAuth(true)}
        onHomeClick={() => { setView('landing'); setActiveModule(null); }}
      />
      
      <main className="relative">
        {view === 'landing' && (
          <div className="animate-in fade-in duration-1000">
            <section id="hero"><Hero slides={heroSlides} onExplore={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})} /></section>
            <section id="services"><Services services={servicesData} onSelectModule={handleSelectModule} /></section>
            <section id="personal"><CV experiences={experiences} education={ExperiencesData.education} certifications={ExperiencesData.certifications} /></section>
            <section id="projects"><Projects projects={projectsData} onSelectProject={handleSelectModule} /></section>
            <section id="quotation"><Quotation /></section>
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
              if (type === 'payments') setPaymentConfig(data);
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

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />}

      <footer className="pt-32 pb-16 px-6 bg-brand-dark border-t border-white/5 relative overflow-hidden">
        <div className="section-wrapper text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
             <div className="text-left space-y-4">
               <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white">
                 Johnatan Vallejo<br />
                 <span className="gradient-text-vibrant italic">Universal Business Technology</span>
               </h2>
               <p className="text-slate-500 max-w-xs text-xs font-black uppercase tracking-[0.4em] leading-relaxed">High Performance Engineering & Universal AI Solutions.</p>
             </div>
             <div className="flex gap-6">
                {[
                  { icon: Github, url: 'https://github.com/johnvll/hv' },
                  { icon: Linkedin, url: 'https://www.linkedin.com/in/johnatan-vallejo-60938a190' },
                  { icon: Instagram, url: 'https://www.instagram.com/johnncloudy/' }
                ].map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass-card border-white/10 flex items-center justify-center text-slate-500 hover:text-brand-cyan hover:border-brand-cyan transition-all transform hover:-translate-y-2">
                    <social.icon size={20} />
                  </a>
                ))}
             </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.6em]">© 2025 UNIVERSAL BUSINESS TECHNOLOGY. ALL RIGHTS RESERVED.</p>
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

// Auxiliary Data
const ExperiencesData = {
  education: [
    { id: 'edu1', degree: 'IA & Machine Learning Avanzado', institution: 'Platzi', period: '2022 - 2023' },
    { id: 'edu2', degree: 'Carrera Desarrollo Full Stack', institution: 'Digital House', period: '12/2020 - 07/2022' },
    { id: 'edu3', degree: 'Especialización Seguridad Informática', institution: 'SENA', period: '2013' },
    { id: 'edu4', degree: 'Tecnólogo Administración de Redes', institution: 'SENA', period: '2008 - 2010' }
  ],
  certifications: [
    { id: 'cert1', name: 'ITIL v4 Foundation', year: '2020' },
    { id: 'cert2', name: 'Cisco CCNA Certified', year: '2010' },
    { id: 'cert3', name: 'Advanced Java Programming', year: '2011' }
  ]
};

export default App;
