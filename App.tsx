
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
import { ModuleDetail } from './components/ModuleDetail';
import { User, AppView, ModuleData, HeroSlide, Service, Project, PaymentConfig, ExperienceRecord, EducationRecord, Certification, Order } from './types';
import { Github, Linkedin, Instagram } from 'lucide-react';

const DEFAULT_HERO: HeroSlide[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2232', tag: 'NEURAL ARCHITECTURE', title: 'Johnatan Vallejo', desc: 'Desarrollador Full Stack & Líder IT. Orquestando el futuro digital con IA y arquitecturas escalables.', color: 'brand-cyan' },
  { id: '2', src: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070', tag: 'VIVID COMMERCE', title: 'High-Fidelity UI', desc: 'Interfaces ultra-fluidas diseñadas para una experiencia de usuario sin fricciones.', color: 'brand-vivid' },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [activeModule, setActiveModule] = useState<ModuleData | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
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

  const [experienceData] = useState<ExperienceRecord[]>([
    { id: '1', role: 'Desarrollador Web Full Stack', company: 'Client First Services (Medellín)', period: '07/2020 - Presente', description: 'Atención para sistemas informáticos de clientes como IBM, Mercado Libre, P&G. Actualización de software, testeo y desarrollo de intranets corporativas.', techStack: ['React', 'Node.js', 'SQL', 'Testing'] },
    { id: '2', role: 'Líder IT', company: 'Comware S.A.S', period: '11/2017 - 07/2019', description: 'Encargado del área IT para Tigoune en el oriente antioqueño liderando atenciones técnicas y coordinando kioskos virtuales, CRM y sistemas de pago.', techStack: ['Liderazgo', 'CRM', 'Sistemas de Pago', 'Gestión'] },
    { id: '3', role: 'Analista de Software', company: 'Priceless de Colombia / Compufacil', period: '01/2017 - 11/2017', description: 'Programación de sistemas para audiencias virtuales, consultas judiciales y aplicativos en servidores hosting locales.', techStack: ['Java', 'SQL', 'Linux', 'Spring Boot'] }
  ]);

  const [educationData] = useState<EducationRecord[]>([
    { id: 'e1', degree: 'Carrera en Desarrollo Full Stack', institution: 'Acámica / Digital House', period: '12/2020 - 07/2022' },
    { id: 'e2', degree: 'Especialización en Seguridad Informática', institution: 'SENA', period: '01/2013 - 07/2013' },
    { id: 'e3', degree: 'Tecnólogo en Administración de Redes Informáticas', institution: 'SENA', period: '10/2008 - 05/2010' }
  ]);

  const [certifications] = useState<Certification[]>([
    { id: 'c1', name: 'ITIL v4 2020', year: '2020' },
    { id: 'c2', name: 'Cisco CCNA 1 & 2', year: '2010' },
    { id: 'c3', name: 'Programación Avanzada IA - Platzi', year: '2023' }
  ]);

  useEffect(() => {
    const savedUser = localStorage.getItem('digital_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedOrders = localStorage.getItem('nexus_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    const initialServices: Service[] = [
      { id: 'seo', title: 'SEO Core Tech', description: 'Optimización semántica extrema para dominar los algoritmos de búsqueda. Resultados garantizados < 3 meses.', icon: 'Search', accent: 'text-brand-cyan', image: 'https://images.unsplash.com/photo-1551288049-bbda38a594a0', details: ['Indexación Inmediata', 'Core Web Vitals 100', 'Keyword Dominance', 'Semantic SEO V3'] },
      { id: 'ai', title: 'AI Agent V99', description: 'Agentes inteligentes para WhatsApp que cierran ventas 24/7 sin intervención humana.', icon: 'Cpu', accent: 'text-brand-emerald', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995', details: ['Meta Cloud API Native', 'Lead Filtering', 'CRM Sync', 'Automated Quoting'] },
      { id: 'ecom', title: 'E-commerce Engine', description: 'Plataformas de venta masiva diseñadas para la conversión. Integración total con pasarelas locales.', icon: 'ShoppingBag', accent: 'text-brand-vivid', image: 'https://images.unsplash.com/photo-1557821552-17105176677c', details: ['One-Click Checkout', 'Inventory Sync', 'Global Payments', 'Customer Analytics'] }
    ];
    setServicesData(initialServices);

    const initialProjects: Project[] = [
      { id: 'p1', name: 'Constructora TEN', category: 'Enterprise Web', url: 'https://constructora-ten.vercel.app', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab', description: 'Ecosistema corporativo para el sector inmobiliario con visualización de proyectos en tiempo real.', stats: [{label: 'Conversion', value: '+45%'}, {label: 'Performance', value: '98%'}] },
      { id: 'p2', name: 'AI Voice Agent', category: 'Automation', url: 'https://apis-whatsapp-twilio-voz-agent-v99t.vercel.app/dashboard', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3', description: 'Sistema de agentes de voz para call centers inteligentes. Reducción drástica de costos operativos.', stats: [{label: 'Efficiency', value: '80%'}, {label: 'Latency', value: '250ms'}] },
      { id: 'p3', name: 'SEO WP Endpoint', category: 'WordPress Expert', url: 'https://seo-end-point-wp-z139.vercel.app/', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0', description: 'Arquitectura WordPress optimizada al límite para posicionamiento orgánico extremo.', stats: [{label: 'Traffic', value: '3x'}, {label: 'Load Time', value: '0.8s'}] }
    ];
    setProjectsData(initialProjects);
  }, []);

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('nexus_orders', JSON.stringify(newOrders));
  };

  const handleSelectModule = (m: ModuleData) => {
    setActiveModule(m);
    setView('module');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-purple/40 font-sans">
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
            <section id="personal"><CV experiences={experienceData} education={educationData} certifications={certifications} /></section>
            <section id="projects"><Projects projects={projectsData} onSelectProject={handleSelectModule} /></section>
            <section id="quotation"><Quotation /></section>
            <section id="payments"><Payments config={paymentConfig} /></section>
            <section id="contact"><Contact /></section>
          </div>
        )}

        {view === 'dashboard' && user && (
          <Dashboard 
            user={user} 
            onLogout={() => { setUser(null); setView('landing'); }} 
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

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={(u) => { setUser(u); setView('dashboard'); setShowAuth(false); }} />}

      <footer className="pt-32 pb-16 px-6 bg-brand-dark border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-cyan to-transparent opacity-20"></div>
        <div className="section-wrapper text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
             <div className="text-left space-y-4">
               <h2 className="text-4xl font-display font-black tracking-tighter uppercase text-white">
                 Johnatan Vallejo<br />
                 <span className="gradient-text-vibrant italic">Master Architect</span>
               </h2>
               <p className="text-slate-500 max-w-xs text-xs font-medium uppercase tracking-widest leading-relaxed">Arquitecturas de alto rendimiento orquestadas para el mercado global.</p>
             </div>
             <div className="flex gap-6">
                {[
                  { icon: Github, url: 'https://github.com/johnvll/hv' },
                  { icon: Linkedin, url: 'https://www.linkedin.com/in/johnatan-vallejo-60938a190' },
                  { icon: Instagram, url: 'https://www.instagram.com/johnncloudy/' }
                ].map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass-morphism border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:border-brand-cyan transition-all">
                    <social.icon size={20} />
                  </a>
                ))}
             </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.6em]">© 2026 JOHNATAN VALLEJO MARULANDA. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
      <ChatBot onOrderGenerated={(order) => {
        const current = JSON.parse(localStorage.getItem('nexus_orders') || '[]');
        const updated = [...current, order];
        localStorage.setItem('nexus_orders', JSON.stringify(updated));
        setOrders(updated);
      }} />
    </div>
  );
};

// Fix: Added missing default export for App component to resolve import error in index.tsx
export default App;
