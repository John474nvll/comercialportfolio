
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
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
import { CheckoutModal } from './components/CheckoutModal';
import { InvoiceView } from './components/InvoiceView';
import { Brands } from './components/Brands';
import { User, AppView, ModuleData, HeroSlide, Service, Project, PaymentConfig, Order, SiteConfig, Invoice } from './types';
import { db } from './services/db';

const DEFAULT_HERO: HeroSlide[] = [
  { 
    id: '1', 
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072', 
    tag: 'MASTER ARCHITECT NODE', 
    title: 'Johnatan Vallejo', 
    desc: 'Arquitecto Master en Ingeniería Digital. Orquestando ecosistemas de alto rendimiento con precisión intergaláctica.', 
    color: 'brand-cyan' 
  },
  { 
    id: '2', 
    src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072', 
    tag: 'UNIVERSAL CORE AI', 
    title: 'Intelligent Systems', 
    desc: 'Ecosistemas que aprenden, escalan y dominan el flujo de datos global bajo arquitectura Universal.', 
    color: 'brand-vivid' 
  },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeModule, setActiveModule] = useState<ModuleData | null>(null);
  const [activeInvoice, setActiveInvoice] = useState<Invoice | null>(null);
  const [purchasingProduct, setPurchasingProduct] = useState<ModuleData | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(db.getConfig());
  const [servicesData, setServicesData] = useState<Service[]>(db.getServices());
  const [projectsData, setProjectsData] = useState<Project[]>(db.getProjects());
  const [orders, setOrders] = useState<Order[]>(db.getOrders());
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(db.getPayments());

  useEffect(() => {
    document.documentElement.className = theme;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [theme, view, activeModule]);

  const handleUpdateData = () => {
    setServicesData(db.getServices());
    setProjectsData(db.getProjects());
    setSiteConfig(db.getConfig());
    setPaymentConfig(db.getPayments());
  };

  const handleSelectModule = (m: ModuleData) => {
    setActiveModule(m);
    setView('module');
  };

  const handlePurchaseSuccess = (invoice: Invoice) => {
    setPurchasingProduct(null);
    setActiveInvoice(invoice);
    setView('invoice');
  };

  const handleNavigate = (targetView: AppView) => {
    setView(targetView);
    setActiveModule(null);
    setActiveInvoice(null);
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${theme === 'dark' ? 'bg-brand-dark text-white' : 'bg-brand-soft text-slate-900'}`}>
      <Navbar 
        activeSection={view}
        toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
        isDarkMode={theme === 'dark'}
        isLoggedIn={!!user}
        onPortalClick={() => user ? setView('dashboard') : setShowAuth(true)}
        onHomeClick={() => handleNavigate('landing')}
        onShopClick={() => handleNavigate('shop')}
        onSectionClick={(sectionId) => {
           handleNavigate('landing');
           setTimeout(() => {
             const el = document.getElementById(sectionId);
             if (el) el.scrollIntoView({ behavior: 'smooth' });
           }, 100);
        }}
      />
      
      <main className="relative">
        {view === 'landing' && (
          <div className="animate-in fade-in duration-1000">
            <Hero slides={DEFAULT_HERO} onExplore={() => handleNavigate('shop')} />
            
            <Brands />

            {/* Services Hub */}
            <Services services={servicesData} onSelectModule={handleSelectModule} />
            
            {/* Master Experience / History Section */}
            <CV 
              experiences={ExperiencesData.experiences} 
              education={ExperiencesData.education} 
              certifications={ExperiencesData.certifications} 
            />
            
            <Testimonials />
            
            {/* Portfolio Showcase */}
            <Projects projects={projectsData} onSelectProject={handleSelectModule} />
            
            {/* AI Quotation Engine */}
            <Quotation onOrderGenerated={(o) => { db.saveOrder(o); setOrders(db.getOrders()); }} />
            
            <Payments config={paymentConfig} />
            <Contact />
          </div>
        )}

        {view === 'shop' && (
          <div className="animate-in slide-in-from-bottom-10 duration-700">
             <Catalog onSelectProduct={handleSelectModule} />
          </div>
        )}

        {view === 'dashboard' && user && (
          <Dashboard 
            user={user} 
            onLogout={() => { setUser(null); setView('landing'); }} 
            dbData={{ services: servicesData, projects: projectsData, payments: paymentConfig, orders }}
            onUpdateData={() => handleUpdateData()}
          />
        )}

        {view === 'module' && activeModule && (
          <ModuleDetail 
            data={activeModule} 
            onBack={() => {
              if (activeModule.type === 'product') setView('shop');
              else setView('landing');
            }} 
            onBuy={(m) => setPurchasingProduct(m)}
            onContactAI={() => { setView('landing'); setTimeout(() => { /* focus chatbot */ }, 100); }}
            allModules={[
              ...servicesData.map(s => ({type:'service', ...s} as any)), 
              ...projectsData.map(p => ({type:'project', title:p.name, ...p} as any))
            ]}
            onSelectModule={handleSelectModule}
          />
        )}

        {view === 'invoice' && activeInvoice && (
          <InvoiceView invoice={activeInvoice} onClose={() => { setView('landing'); setActiveInvoice(null); }} />
        )}
      </main>

      {purchasingProduct && (
        <CheckoutModal 
          product={purchasingProduct} 
          payments={paymentConfig} 
          onClose={() => setPurchasingProduct(null)} 
          onSuccess={handlePurchaseSuccess} 
        />
      )}

      <ChatBot onOrderGenerated={(o) => { db.saveOrder(o); setOrders(db.getOrders()); }} />
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={(u) => { setUser(u); setView('dashboard'); setShowAuth(false); }} />}

      <footer className="py-24 px-6 text-center border-t border-white/5 bg-brand-dark/30 backdrop-blur-md">
        <p className="text-[11px] font-black text-slate-700 uppercase tracking-[0.6em]">{siteConfig.footerText}</p>
        <p className="text-[8px] font-black text-slate-800 uppercase tracking-[0.4em] mt-4 italic">BUILD v8.0-UNIVERSAL-ARCHITECT</p>
      </footer>
    </div>
  );
};

// Historia Laboral Enriquecida
const ExperiencesData = {
  experiences: [
    { 
      id: 'exp1', 
      role: 'Master Digital Architect & Senior Lead', 
      company: 'Digital Solution / UB Tech', 
      period: '2020 - Actualidad', 
      description: 'Liderando el diseño y despliegue de ecosistemas digitales de alto impacto para empresas en Colombia e internacionales. Especialista en orquestar arquitecturas con Next.js, IA generativa y pasarelas de pago complejas.', 
      techStack: ['Next.js 15', 'Node.js', 'Google Cloud', 'OpenAI', 'Payment Gateways'] 
    },
    { 
      id: 'exp2', 
      role: 'Fullstack Developer Senior', 
      company: 'Enterprise Solutions Medellín', 
      period: '2016 - 2020', 
      description: 'Desarrollo de software empresarial crítico, incluyendo sistemas POS, control de inventarios y facturación electrónica para grandes superficies.', 
      techStack: ['React', 'Laravel', 'PostgreSQL', 'AWS', 'Docker'] 
    },
    { 
      id: 'exp3', 
      role: 'Web & Systems Engineer', 
      company: 'Digital Agency Hub', 
      period: '2012 - 2016', 
      description: 'Arquitectura de sitios web corporativos y plataformas de e-commerce personalizadas. Implementación de estrategias SEO que llevaron a clientes al Top 1 de Google.', 
      techStack: ['WordPress', 'PHP', 'MySQL', 'jQuery', 'SEO Pro'] 
    }
  ],
  education: [
    { 
      id: 'edu1', 
      degree: 'Ingeniería de Sistemas', 
      institution: 'Universidad de Antioquia (UdeA)', 
      period: '2010 - 2015' 
    },
    { 
      id: 'edu2', 
      degree: 'Master en Inteligencia Artificial aplicada a Negocios', 
      institution: 'Platzi / MIT OpenCourseWare', 
      period: '2022' 
    }
  ],
  certifications: [
    { id: 'cert1', name: 'Google Cloud Professional Architect', year: '2023' },
    { id: 'cert2', name: 'SCRUM Master Certified', year: '2021' },
    { id: 'cert3', name: 'Advanced SEO & SEM Expert', year: '2020' }
  ]
};

export default App;
