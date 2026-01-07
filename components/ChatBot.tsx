
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChatSession } from '../services/gemini';
import { MessageCircle, X, Send, Bot, Zap, Share2, Database, Phone, UserRound } from 'lucide-react';
import { Order } from '../types';

interface ChatBotProps {
  onOrderGenerated?: (order: Order) => void;
}

export const ChatBot: React.FC<ChatBotProps> = ({ onOrderGenerated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Sistemas activos. Soy el Arquitecto Virtual de Universal Business Technology. ¿Qué ecosistema digital deseas escalar hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen && !chatSessionRef.current) {
      chatSessionRef.current = getGeminiChatSession();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const parseOrder = (text: string): Order | null => {
    try {
      if (!text.includes('[RESUMEN DE PEDIDO]')) return null;
      const lines = text.split('\n');
      return {
        id: 'ORD-' + Math.floor(Math.random() * 9000),
        clientName: lines.find(l => l.includes('Cliente:'))?.split(':')[1].trim() || 'Desconocido',
        service: lines.find(l => l.includes('Interés:'))?.split(':')[1].trim() || 'Servicio General',
        budget: lines.find(l => l.includes('Presupuesto:'))?.split(':')[1].trim() || 'Por definir',
        priority: (lines.find(l => l.includes('Prioridad:'))?.split(':')[1].trim() || 'Media') as any,
        objective: lines.find(l => l.includes('Objetivo:'))?.split(':')[1].trim() || 'Sin descripción',
        date: new Date().toLocaleDateString(),
        status: 'Lead'
      };
    } catch (e) { return null; }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const result = await chatSessionRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'bot', text: result.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Protocolo interrumpido. Por favor, reintenta el enlace neuronal.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const speakToHuman = () => {
    window.open(`https://wa.me/573197368698?text=Hola,%20necesito%20hablar%20con%20el%20Arquitecto%20Johnatan%20Vallejo.`, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {isOpen ? (
        <div className="w-[90vw] sm:w-[440px] h-[700px] glass-card rounded-[48px] overflow-hidden flex flex-col shadow-3xl border-brand-cyan/30 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="p-8 bg-gradient-to-r from-brand-blue to-brand-cyan flex justify-between items-center relative">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shadow-xl"><Bot className="text-white" size={24} /></div>
              <div className="flex flex-col">
                <span className="text-white font-display font-black uppercase text-sm tracking-widest">Universal Agent</span>
                <span className="text-[8px] font-black uppercase text-white/60 tracking-widest">Operational // V.5.0</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <button onClick={speakToHuman} title="Hablar con Humano" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-brand-dark transition-all"><Phone size={18} /></button>
               <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors p-2"><X size={28} /></button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-brand-dark/95 custom-scrollbar">
            {messages.map((m, i) => {
              const orderData = parseOrder(m.text);
              return (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-6 rounded-[32px] text-sm leading-relaxed max-w-[85%] shadow-xl ${m.role === 'user' ? 'bg-brand-blue text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-none font-accent'}`}>
                    {m.text}
                    {orderData && (
                      <div className="mt-6 flex flex-col gap-4">
                        <button onClick={() => { onOrderGenerated?.(orderData); alert('Pedido Inyectado al Dashboard.'); }} className="w-full py-4 bg-brand-cyan text-brand-dark rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl">
                          <Database size={16} /> Sync to Admin Hub
                        </button>
                        <button onClick={() => window.open(`https://wa.me/573197368698?text=${encodeURIComponent(m.text)}`)} className="w-full py-4 bg-brand-emerald text-brand-dark rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl">
                          <Share2 size={16} /> Dispatch via WhatsApp
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start">
                 <div className="p-6 bg-white/5 rounded-[32px] rounded-tl-none animate-pulse">
                    <div className="flex gap-2">
                       <div className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce"></div>
                       <div className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.2s]"></div>
                       <div className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                 </div>
              </div>
            )}
          </div>

          <div className="p-8 bg-brand-dark border-t border-white/10 space-y-4">
            <div className="flex gap-4">
               <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Consultar protocolos..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white text-sm focus:border-brand-cyan outline-none transition-all" />
               <button onClick={handleSend} disabled={isLoading || !input.trim()} className="w-16 h-16 bg-brand-cyan rounded-2xl flex items-center justify-center text-brand-dark transition-all active:scale-90 hover:scale-105 shadow-2xl disabled:opacity-30"><Send size={24} /></button>
            </div>
            <div className="flex justify-center gap-6">
               <button onClick={speakToHuman} className="text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-brand-emerald flex items-center gap-2 transition-all">
                  <UserRound size={12} /> Consultoría Humana
               </button>
               <span className="text-slate-800 text-[9px] font-black">|</span>
               <button onClick={() => setMessages([{ role: 'bot', text: 'Canales reiniciados. ¿Qué ecosistema digital deseas orquestar?' }])} className="text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-brand-vivid flex items-center gap-2 transition-all">
                  <Zap size={12} /> Reiniciar Enlace
               </button>
            </div>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="w-24 h-24 rounded-[40px] bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-white shadow-[0_30px_60px_rgba(0,124,240,0.3)] hover:scale-110 active:scale-90 transition-all animate-float">
          <Bot size={44} />
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-emerald rounded-full border-4 border-brand-dark animate-pulse"></div>
        </button>
      )}
    </div>
  );
};
