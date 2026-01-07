
import React from 'react';
import { db } from '../services/db';

export const Brands: React.FC = () => {
  const brands = db.getBrands();

  return (
    <div className="py-20 bg-brand-dark/50 border-y border-white/5 overflow-hidden">
      <div className="section-wrapper">
        <p className="text-center text-[10px] font-black text-slate-700 uppercase tracking-[1em] mb-12">Global Partnerships & Tech Stack Nodes</p>
        
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
           {brands.map((brand) => (
             <div key={brand.id} className="h-10 md:h-14 flex items-center justify-center group">
               <img 
                 src={brand.logo} 
                 alt={brand.name} 
                 className="h-full object-contain filter invert group-hover:filter-none transition-all" 
               />
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
