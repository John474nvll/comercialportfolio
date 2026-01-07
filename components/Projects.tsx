
import React from 'react';
import { Project } from '../types';
import { ExternalLink, Code2, Globe, Server, Smartphone, Megaphone, ShoppingCart } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 'wp-expert',
      name: 'SEO & WP Endpoint',
      category: 'WordPress / SEO',
      url: 'https://seo-end-point-wp-z139.vercel.app/',
      image: 'https://images.unsplash.com/photo-1551288049-bbda38a594a0?q=80&w=2070',
      description: 'Optimización de carga y posicionamiento orgánico para ecosistemas basados en WordPress.'
    },
    {
      id: 'wa-voice',
      name: 'AI Agent V99',
      category: 'AI / Automation',
      url: 'https://apis-whatsapp-twilio-voz-agent-v99t.vercel.app/dashboard',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070',
      description: 'Sistema de agentes de voz e IA para automatización de flujos de ventas por WhatsApp.'
    },
    {
      id: 'biz-social',
      name: 'Biz Connect Social',
      category: 'Marketing / Social',
      url: 'https://whats--bussinestechnol.replit.app/',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071',
      description: 'Plataforma de networking y marketing directo para empresas tecnológicas.'
    },
    {
      id: 'constructora',
      name: 'Constructora TEN',
      category: 'Engineering / Web',
      url: 'https://constructora-ten.vercel.app',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
      description: 'Infraestructura digital completa para gestión inmobiliaria de alto nivel.'
    }
  ];

  return (
    <div className="py-40 px-6 relative bg-gradient-to-b from-slate-950/80 to-slate-900/50">
      <div className="section-wrapper">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-32">
          <div className="space-y-6">
            <h2 className="text-[11px] font-black text-brand-purple uppercase tracking-[0.8em]">Successful Case Studies</h2>
            <h3 className="text-6xl md:text-9xl font-display font-black text-white tracking-tighter uppercase leading-[0.85]">
              Real World<br />
              <span className="gradient-text-vibrant italic">Impact</span>
            </h3>
          </div>
          <p className="text-slate-400 text-xl font-medium max-w-sm lg:pt-16 border-l-2 border-white/10 pl-10 text-justify">
            Desde la optimización SEO hasta el despliegue de agentes inteligentes. Resultados medibles en cada línea de código.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((p) => (
            <div 
              key={p.id} 
              className="group glass-card rounded-[64px] overflow-hidden border border-white/10 hover:border-brand-purple/40 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(168,85,247,0.2)]"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75 group-hover:brightness-100"
                />
                <div className="absolute top-8 left-8">
                   <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full border border-white/20">
                      {p.category}
                   </span>
                </div>
              </div>
              
              <div className="p-12 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                    {p.category.includes('Marketing') ? <Megaphone size={24} /> : p.category.includes('WP') ? <ShoppingCart size={24} /> : <Code2 size={24} />}
                  </div>
                  <h4 className="text-4xl font-display font-black text-white uppercase tracking-tighter leading-none">{p.name}</h4>
                </div>
                
                <p className="text-slate-400 text-lg leading-relaxed font-medium line-clamp-2">
                  {p.description}
                </p>

                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex gap-4">
                    <Globe size={18} className="text-slate-600" />
                    <Server size={18} className="text-slate-600" />
                    <Smartphone size={18} className="text-slate-600" />
                  </div>
                  <a 
                    href={p.url} 
                    target="_blank" 
                    className="flex items-center gap-4 px-8 py-4 bg-white text-brand-dark rounded-3xl font-display font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                  >
                    Explore <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
