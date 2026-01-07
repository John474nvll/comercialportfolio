
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChatSession } from '../services/gemini';
import { 
  MessageCircle, X, Send, Bot, Zap, Share2, 
  Database, UserRound, Headset, Sparkles,
  ChevronRight, ChevronLeft, MoreVertical
} from 'lucide-react';
import { Order } from '../types';

interface ChatBotProps {
  onOrderGenerated?: (order: Order) => void;
}

export const ChatBot: React.FC<ChatBotProps> = ({ onOrderGenerated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDockVisible, setIsDockVisible] = useState(true);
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
    <div className="fixed bottom-6 right-6 z-[150] flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[420px] h-[650px] glass-card rounded-[40px] overflow-hidden flex flex-col shadow-2xl border-brand-cyan/20 animate-in fade-in slide-in-from-bottom-4 duration-300 mb-2 pointer-events-auto">
          <div className="p-6 bg-gradient-to-r from-brand-blue/80 to-brand-cyan/80 flex justify-between items-center backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center border border-white/20 shadow-lg">
                <Bot className="text-white" size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-display font-black uppercase text-xs tracking-widest leading-none">Nexus AI</span>
                <span className="text-[8px] font-black uppercase text-white/70 tracking-widest mt-0.5">Online Architecture</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
               <button onClick={speakToHuman} className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all">
                 <UserRound size={16} />
               </button>
               <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors p-2">
                 <X size={20} />
               </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-5 bg-brand-dark/95 custom-scrollbar">
            {messages.map((m, i) => {
              const orderData = parseOrder(m.text);
              return (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-5 rounded-[24px] text-xs leading-relaxed max-w-[85%] shadow-lg ${
                    m.role === 'user' 
                      ? 'bg-brand-blue text-white rounded-tr-none' 
                      : 'bg-white/5 border border-white/10 text-slate-300 rounded-tl-none'
                  }`}>
                    {m.text}
                    {orderData && (
                      <div className="mt-4 flex flex-col gap-2">
                        <button onClick={() => { onOrderGenerated?.(orderData); alert('Pedido Sincronizado.'); }} className="w-full py-3 bg-brand-cyan text-brand-dark rounded-xl font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90">
                          <Database size={14} /> Sincronizar Hub
                        </button>
                        <button onClick={() => window.open(`https://wa.me/573197368698?text=${encodeURIComponent(m.text)}`)} className="w-full py-3 bg-brand-emerald text-brand-dark rounded-xl font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90">
                          <Share2 size={14} /> WhatsApp
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start">
                 <div className="p-4 bg-white/5 rounded-2xl animate-pulse border border-white/5">
                    <div className="flex gap-1.5">
                       <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce"></div>
                       <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    </div>
                 </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-brand-dark border-t border-white/5">
            <div className="flex gap-3">
               <input 
                type="text" 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
                placeholder="Escalar proyecto..." 
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white text-xs focus:border-brand-cyan outline-none transition-all placeholder:text-slate-600" 
              />
               <button onClick={handleSend} disabled={isLoading || !input.trim()} className="w-12 h-12 bg-brand-cyan rounded-xl flex items-center justify-center text-brand-dark transition-all active:scale-95 disabled:opacity-30">
                 <Send size={18} />
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Dock & Mini-Panel */}
      <div className="flex flex-col items-end gap-3 pointer-events-auto">
        {isDockVisible ? (
          <div className="flex flex-col items-end gap-3 p-2 rounded-[32px] glass-card border-white/10 bg-brand-dark/30 animate-in slide-in-from-right-4 duration-300">
            {/* Toggle Hide Button (Internal) */}
            <button 
              onClick={() => setIsDockVisible(false)}
              className="p-2 text-slate-500 hover:text-white transition-colors"
              title="Ocultar Panel"
            >
              <ChevronRight size={16} />
            </button>

            <div className="flex flex-col gap-2 pb-2 px-1">
              {/* WhatsApp Button (Compact) */}
              <button 
                onClick={speakToHuman}
                className="flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] px-4 py-3 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 group"
              >
                <div className="flex flex-col items-end leading-none">
                  <span className="text-[7px] font-black uppercase tracking-widest text-white/70">Chat</span>
                  <span className="text-[10px] font-black uppercase text-white">Humano</span>
                </div>
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white backdrop-blur-sm">
                  <MessageCircle size={18} />
                </div>
              </button>

              {/* AI Agent Button (Compact) */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95 border border-white/10 ${
                  isOpen ? 'bg-brand-vivid text-white' : 'bg-gradient-to-br from-brand-blue to-brand-cyan text-white'
                }`}
              >
                <div className="flex flex-col items-end leading-none">
                  <span className="text-[7px] font-black uppercase tracking-widest text-white/70">Nexus</span>
                  <span className="text-[10px] font-black uppercase text-white italic">Agente IA</span>
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white border border-white/10 relative">
                  <Bot size={20} />
                  {!isOpen && <div className="absolute -top-1 -right-1 w-2 h-2 bg-brand-emerald rounded-full border-2 border-brand-dark animate-pulse"></div>}
                </div>
              </button>
            </div>
          </div>
        ) : (
          /* Mini-Panel / Anchored Bubble (Collapsed State) */
          <button 
            onClick={() => setIsDockVisible(true)}
            className="w-12 h-12 glass-card border-white/10 bg-brand-cyan/20 rounded-2xl flex items-center justify-center text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark transition-all shadow-2xl animate-in fade-in duration-300 group"
            title="Mostrar Canales"
          >
             <MoreVertical size={20} className="group-hover:rotate-90 transition-transform" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-vivid rounded-full animate-pulse border-2 border-brand-dark"></div>
          </button>
        )}
      </div>
    </div>
  );
};
