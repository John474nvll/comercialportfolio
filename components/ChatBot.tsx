import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChatSession } from '../services/gemini';
import { MessageCircle, X, Send, Bot, User, Zap, Share2, Database } from 'lucide-react';
import { Order } from '../types';

interface ChatBotProps {
  onOrderGenerated?: (order: Order) => void;
}

export const ChatBot: React.FC<ChatBotProps> = ({ onOrderGenerated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Sistemas activos. Soy el Arquitecto Virtual de Universal Business Technology. ¿Qué ecosistema digital deseas escalar hoy en Medellín o el mundo?' }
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
      setMessages(prev => [...prev, { role: 'bot', text: 'Error de enlace neuronal en el nodo Universal.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="w-[90vw] sm:w-[420px] h-[650px] glass-card rounded-[40px] overflow-hidden flex flex-col shadow-3xl border-brand-cyan/30 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="p-6 bg-gradient-to-r from-brand-blue to-brand-cyan flex justify-between items-center relative">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><Bot className="text-white" size={20} /></div>
              <span className="text-white font-display font-black uppercase text-sm tracking-widest">Universal AI Agent</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors"><X size={24} /></button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-brand-dark/95 custom-scrollbar">
            {messages.map((m, i) => {
              const orderData = parseOrder(m.text);
              return (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-5 rounded-[28px] text-[13px] leading-relaxed max-w-[85%] ${m.role === 'user' ? 'bg-brand-blue text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-none'}`}>
                    {m.text}
                    {orderData && (
                      <div className="mt-4 flex flex-col gap-3">
                        <button onClick={() => onOrderGenerated?.(orderData)} className="w-full py-3 bg-brand-cyan text-brand-dark rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-105 transition-all">
                          <Database size={14} /> Registrar en Dashboard
                        </button>
                        <button onClick={() => window.open(`https://wa.me/573197368698?text=${encodeURIComponent(m.text)}`)} className="w-full py-3 bg-brand-emerald text-brand-dark rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-105 transition-all">
                          <Share2 size={14} /> Despachar WhatsApp
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 bg-brand-dark border-t border-white/10 flex gap-3">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Escribe tu requerimiento..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:border-brand-cyan outline-none" />
            <button onClick={handleSend} disabled={isLoading || !input.trim()} className="w-14 h-14 bg-brand-cyan rounded-2xl flex items-center justify-center text-brand-dark transition-transform active:scale-90"><Send size={20} /></button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="w-20 h-20 rounded-[30px] bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-white shadow-3xl animate-float"><MessageCircle size={32} /></button>
      )}
    </div>
  );
};