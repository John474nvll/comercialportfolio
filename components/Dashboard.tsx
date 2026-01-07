
import React, { useState, useEffect } from 'react';
import { User, Order, Service, Project, PaymentConfig, SEOData, SocialPost } from '../types';
import { generateGrowthContent } from '../services/gemini';
import { 
  LogOut, TrendingUp, Save, Trash2, Globe, Share2, 
  Sparkles, Instagram, Linkedin, Search, Loader2, CheckCircle2,
  Settings, Zap, BarChart3, Database, FileText, Users, Eye,
  Activity, ShieldCheck, Monitor, Clock, MessageSquare
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  visitorHistory: any[];
  dbData: {
    hero: any[];
    services: Service[];
    projects: Project[];
    payments: PaymentConfig;
    orders: Order[];
  };
  onUpdateData: (type: string, data: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, visitorHistory, dbData, onUpdateData }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'billing' | 'visitors' | 'growth' | 'engine'>('overview');
  const [seo, setSeo] = useState<SEOData>({
    title: 'Universal Business Tech | Master Architect',
    description: 'Soluciones Fullstack e IA de alto impacto en Medellín.',
    keywords: 'SEO, AI, React, Node, Web Development Medellín, Universal Business',
    ogImage: 'https://cdn-icons-png.flaticon.com/512/3665/3665923.png'
  });
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [generatingPost, setGeneratingPost] = useState(false);
  const [postTopic, setPostTopic] = useState('');

  useEffect(() => {
    const savedSeo = localStorage.getItem('universal_seo');
    if (savedSeo) setSeo(JSON.parse(savedSeo));
    const savedPosts = localStorage.getItem('universal_posts');
    if (savedPosts) setSocialPosts(JSON.parse(savedPosts));
  }, []);

  const saveSeo = () => {
    localStorage.setItem('universal_seo', JSON.stringify(seo));
    alert('SEO Engine Updated Successfully');
  };

  const handleCreatePost = async (platform: 'Instagram' | 'LinkedIn') => {
    if (!postTopic) return;
    setGeneratingPost(true);
    try {
      const content = await generateGrowthContent(postTopic, platform);
      const newPost: SocialPost = {
        id: 'POST-' + Date.now(),
        platform,
        content: content || 'Error',
        status: 'Draft',
        date: new Date().toLocaleDateString()
      };
      const updated = [newPost, ...socialPosts];
      setSocialPosts(updated);
      localStorage.setItem('universal_posts', JSON.stringify(updated));
      setPostTopic('');
    } catch (e) { console.error(e); } finally { setGeneratingPost(false); }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-brand-dark relative overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none tex-matrix-gold"></div>

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        <header className="glass-card rounded-[40px] p-8 flex flex-col xl:flex-row justify-between items-center gap-8 border-white/10 shadow-3xl">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-cyan to-brand-vivid flex items-center justify-center text-white font-black text-3xl shadow-2xl animate-pulse">
              {user.name[0]}
            </div>
            <div>
              <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter">Universal Master Node</h2>
              <p className="text-brand-cyan text-[10px] font-black uppercase tracking-[0.6em] mt-1">Admin Session Active // Medellín_CO</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 bg-white/5 p-2 rounded-[24px]">
            {[
              { id: 'overview', icon: BarChart3, label: 'Stats' },
              { id: 'billing', icon: Database, label: 'Orders' },
              { id: 'visitors', icon: Eye, label: 'Visitors' },
              { id: 'growth', icon: TrendingUp, label: 'AI Growth' },
              { id: 'engine', icon: Settings, label: 'Core' }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)} 
                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-white text-brand-dark shadow-xl scale-105' : 'text-slate-500 hover:text-white'}`}
              >
                <tab.icon size={14} /> {tab.label}
              </button>
            ))}
            <button onClick={onLogout} className="p-3 rounded-xl bg-brand-wine/20 text-brand-wine hover:bg-brand-wine hover:text-white transition-all"><LogOut size={20} /></button>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               <div className="glass-card p-10 rounded-[40px] border-b-4 border-brand-cyan space-y-4">
                  <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] font-black tracking-widest">
                     <span>Total Visits</span> <Users size={16} />
                  </div>
                  <div className="text-5xl font-display font-black text-white">{visitorHistory.length}</div>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-b-4 border-brand-vivid space-y-4">
                  <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] font-black tracking-widest">
                     <span>Active Leads</span> <Activity size={16} />
                  </div>
                  <div className="text-5xl font-display font-black text-white">{dbData.orders.length}</div>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-b-4 border-brand-emerald space-y-4">
                  <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] font-black tracking-widest">
                     <span>AI Status</span> <Zap size={16} />
                  </div>
                  <div className="text-5xl font-display font-black text-brand-emerald">99.9%</div>
               </div>
               <div className="glass-card p-10 rounded-[40px] border-b-4 border-brand-gold space-y-4">
                  <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] font-black tracking-widest">
                     <span>Revenue Est.</span> <Database size={16} />
                  </div>
                  <div className="text-5xl font-display font-black text-white">$12k+</div>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="glass-card p-10 rounded-[50px] space-y-8 border-white/5">
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter flex items-center gap-4">
                     <ShieldCheck className="text-brand-cyan" /> Plugin & System Hub
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                     {[
                        { label: 'SEO Engine V5', status: 'Running', color: 'text-brand-cyan' },
                        { label: 'WA Bot Manager', status: 'Active', color: 'text-brand-emerald' },
                        { label: 'Crypto Gateway', status: 'Standby', color: 'text-brand-gold' },
                        { label: 'RAG Knowledge', status: 'Synced', color: 'text-brand-vivid' }
                     ].map((plugin, i) => (
                        <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col gap-2">
                           <span className="text-xs font-black text-white uppercase tracking-widest">{plugin.label}</span>
                           <span className={`text-[9px] font-black uppercase tracking-widest ${plugin.color}`}>{plugin.status}</span>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="glass-card p-10 rounded-[50px] space-y-8 border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5"><Monitor size={120} /></div>
                  <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter flex items-center gap-4">
                     <Clock className="text-brand-gold" /> Node Live Feed
                  </h3>
                  <div className="space-y-4">
                     {visitorHistory.slice(0, 5).map((visit, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl text-[10px] font-mono text-slate-500">
                           <span className="text-brand-cyan">{new Date(visit.timestamp).toLocaleTimeString()}</span>
                           <span className="truncate max-w-[150px]">{visit.userAgent}</span>
                           <span className="text-white uppercase font-black">{visit.platform}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'visitors' && (
          <div className="glass-card rounded-[56px] p-12 space-y-10 border border-white/5 animate-in slide-in-from-right-10 duration-700">
            <div className="flex justify-between items-center">
               <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Universal Visitor History</h3>
               <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Real-time Node Telemetry</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">
                    <th className="pb-8">Timestamp</th>
                    <th className="pb-8">Identity Node</th>
                    <th className="pb-8">Architecture</th>
                    <th className="pb-8">Language</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {visitorHistory.map(visit => (
                    <tr key={visit.id} className="text-slate-400 font-mono text-xs hover:bg-white/5 transition-all">
                       <td className="py-6 text-brand-cyan">{new Date(visit.timestamp).toLocaleString()}</td>
                       <td className="py-6">{visit.id}</td>
                       <td className="py-6 truncate max-w-xs">{visit.userAgent}</td>
                       <td className="py-6 text-white font-black">{visit.lang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="glass-card rounded-[56px] p-12 space-y-10 border border-white/5 animate-in slide-in-from-bottom-10">
             <div className="flex justify-between items-center">
               <h3 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Universal Leads & Orders</h3>
               <button onClick={() => window.open('https://wa.me/573197368698', '_blank')} className="flex items-center gap-3 px-6 py-3 bg-brand-emerald text-brand-dark rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                  <MessageSquare size={16} /> Open WA Manager
               </button>
             </div>
             <div className="grid grid-cols-1 gap-4">
                {dbData.orders.length === 0 ? (
                  <div className="py-20 text-center border-2 border-dashed border-white/10 rounded-3xl text-slate-700 font-black uppercase tracking-[0.6em]">No Leads Captured via AI Node</div>
                ) : (
                  dbData.orders.map(order => (
                    <div key={order.id} className="p-8 rounded-[40px] bg-white/5 border border-white/5 hover:neon-border-cian transition-all flex flex-col md:flex-row justify-between items-center gap-8 group">
                       <div className="flex items-center gap-8">
                          <div className="w-16 h-16 rounded-2xl bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-black text-xl">
                             #{order.id.split('-')[1]}
                          </div>
                          <div>
                             <h4 className="text-2xl font-display font-black text-white uppercase tracking-tight">{order.clientName}</h4>
                             <p className="text-brand-cyan text-[10px] font-black uppercase tracking-widest mt-1">{order.service}</p>
                          </div>
                       </div>
                       <div className="flex gap-12 text-center">
                          <div>
                             <p className="text-slate-600 text-[8px] font-black uppercase tracking-widest mb-1">Budget</p>
                             <p className="text-xl font-display font-black text-white">{order.budget}</p>
                          </div>
                          <div>
                             <p className="text-slate-600 text-[8px] font-black uppercase tracking-widest mb-1">Status</p>
                             <span className="px-4 py-1.5 rounded-full bg-brand-vivid/10 text-brand-vivid text-[9px] font-black uppercase tracking-widest">{order.status}</span>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button className="p-4 bg-white text-brand-dark rounded-2xl shadow-xl hover:bg-brand-cyan hover:text-white transition-all"><FileText size={18} /></button>
                          <button onClick={() => onUpdateData('orders', dbData.orders.filter(o => o.id !== order.id))} className="p-4 bg-rose-500/10 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all"><Trash2 size={18} /></button>
                       </div>
                    </div>
                  ))
                )}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
