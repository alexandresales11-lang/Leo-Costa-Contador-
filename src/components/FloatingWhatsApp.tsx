import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, CheckCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../data';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickQuestions = [
    "Gostaria de agendar uma consultoria gratuita.",
    "Quero abrir uma empresa sem taxas.",
    "Preciso trocar de contador sem burocracia.",
    "Quero fazer um planejamento tributário."
  ];

  const handleSend = (text: string) => {
    const url = `https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Popover Chat Drawer */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-[#0C152C] border-2 border-[#D4AF37]/50 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Header with Léo Costa photo */}
          <div className="p-4 bg-gradient-to-r from-[#162752] to-[#0E1A38] border-b border-[#D4AF37]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#E5C365] to-[#B68C22] p-[2px]">
                  <div className="w-full h-full rounded-full bg-[#080E21] flex items-center justify-center font-serif font-bold text-white text-xs">
                    LC
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0C152C]"></span>
              </div>
              <div>
                <h4 className="font-bold text-white text-sm font-serif">{BRAND_CONFIG.founder}</h4>
                <span className="text-[11px] text-emerald-400 font-medium">Online agora no WhatsApp</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body with simulated bubble */}
          <div className="p-4 space-y-3 bg-[#080E21]/90">
            <div className="p-3 rounded-xl rounded-tl-none bg-[#142347] border border-white/10 text-slate-200 text-xs sm:text-sm leading-relaxed shadow-sm">
              <p>Olá! 👋 Sou o <strong>Léo Costa</strong> da Leonardo Contabilidade.</p>
              <p className="mt-1">Como posso te ajudar a pagar menos impostos e organizar sua empresa hoje?</p>
              <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400 mt-1">
                <span>Agora</span>
                <CheckCheck className="w-3 h-3 text-sky-400" />
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-semibold text-slate-400 block">Opções rápidas:</span>
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="w-full p-2.5 rounded-lg bg-[#0F1C3B] hover:bg-[#1C3163] border border-white/10 hover:border-[#D4AF37]/50 text-left text-xs text-slate-200 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="line-clamp-1">{q}</span>
                  <Send className="w-3 h-3 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Custom text input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (customMsg.trim()) handleSend(customMsg);
              }}
              className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Digite sua dúvida..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg bg-[#050A17] border border-white/15 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C365] text-black transition-colors cursor-pointer"
                aria-label="Enviar"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center gap-3 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white shadow-2xl shadow-emerald-500/40 border-2 border-emerald-300 transition-all transform hover:scale-105 cursor-pointer"
        aria-label="Falar no WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping pointer-events-none"></span>
        
        <MessageSquare className="w-6 h-6 fill-white" />
        
        <span className="hidden sm:inline-block font-bold text-sm tracking-wide">
          Fale com o Léo Costa
        </span>

        {/* Unread dot */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#060B19]">
          1
        </span>
      </button>

    </div>
  );
};
