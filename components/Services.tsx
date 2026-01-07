
import React from 'react';
import { Layout, ShoppingBag, Smartphone, Database, Zap, Cpu, ArrowUpRight, Search, BarChart4, MessageSquareCode, Globe2 } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      id: 'marketing',
      title: 'Growth Marketing',
      description: 'Estrategias de pauta y SEO de alto impacto para dominar los buscadores y redes sociales.',
      icon: <BarChart4 size={40} />,
      accent: 'text-brand-pink',
      bg: 'hover:bg-brand-pink/5',
      border: 'hover:border-brand-pink/30'
    },
    {
      id: 'cms',
      title: 'CMS Ecosystem',
      description: 'Experto en WordPress, Tienda Nube, Wix y Shopify. Tiendas listas para vender en tiempo récord.',
      icon: <Globe2 size={40} />,
      accent: 'text-brand-blue',
      bg: 'hover:bg-brand-blue/5',
      border: 'hover:border-brand-blue/30'
    },
    {
      id: 'bots',
      title: 'AI Bot Agent',
      description: 'Bots inteligentes para WhatsApp y Web que cierran ventas y dan soporte 24/7 de forma humana.',
      icon: <MessageSquareCode size={40} />,
      accent: 'text-brand-emerald',
      bg: 'hover:bg-brand-emerald/5',
      border: 'hover:border-brand-emerald/30'
    },
    {
      id: 'seo',
      title: 'Technical SEO',
      description: 'Optimización extrema de carga y estructura para posicionarte en el Top 1 de Google.',
      icon: <Search size={40} />,
      accent: 'text-brand-cyan',
      bg: 'hover:bg-brand-cyan/5',
      border: 'hover:border-brand-cyan/30'
    },
    {
      id: 'ecomm',
      title: 'E-commerce Master',
      description: 'Pasarelas de pago locales (Nequi, Wompi) e internacionales (PayPal, Stripe) integradas.',
      icon: <ShoppingBag size={40} />,
      accent: 'text-brand-purple',
      bg: 'hover:bg-brand-purple/5',
      border: 'hover:border-brand-purple/30'
    },
    {
      id: 'fullstack',
      title: 'Custom Fullstack',
      description: 'Desarrollo a medida con React, Node y Cloud Infrastructure para proyectos complejos.',
      icon: <Database size={40} />,
      accent: 'text-brand-cyan',
      bg: 'hover:bg-brand-cyan/5',
      border: 'hover:border-brand-cyan/30'
    }
  ];

  return (
    <div className="py-40 relative">
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-32">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-brand-purple uppercase tracking-[0.8em]">360° Digital Agency</h2>
            <h3 className="text-6xl md:text-9xl font-display font-black text-white leading-[0.85] uppercase tracking-tighter">
              The Growth<br />
              <span className="gradient-text-vibrant italic">Ecosystem</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-lg font-medium text-xl leading-relaxed border-l-2 border-white/10 pl-10 mb-2">
            No solo creamos código, construimos máquinas de ventas. Desde SEO técnico hasta automatización con IA y plataformas No-Code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div 
              key={s.id} 
              className={`group glass-card p-14 rounded-[72px] flex flex-col items-start ${s.bg} ${s.border} transition-all duration-500`}
            >
              <div className={`mb-10 p-6 rounded-3xl bg-white/5 ${s.accent} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
                {s.icon}
              </div>
              <h4 className="text-4xl font-display font-black text-white mb-6 uppercase tracking-tighter leading-tight">{s.title}</h4>
              <p className="text-slate-400 text-lg leading-relaxed font-medium mb-12 flex-1">{s.description}</p>
              
              <div className="w-full flex items-center justify-between pt-8 border-t border-white/5">
                <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${s.accent}`}>Ready for Scale</span>
                <button className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-white group-hover:bg-white group-hover:text-brand-dark transition-all">
                   <ArrowUpRight size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
