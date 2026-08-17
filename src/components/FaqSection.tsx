import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from 'lucide-react';
import { FAQ_DATA, BRAND_CONFIG } from '../data';

interface FaqSectionProps {
  onOpenModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#060B19] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Tire Suas Dúvidas
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Perguntas <span className="gold-gradient-text">Frequentes</span>
          </h2>
          <p className="text-slate-300 mt-2 text-sm sm:text-base">
            Tudo o que você precisa saber sobre como trabalhamos e como transformamos sua gestão contábil.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-gradient-to-b from-[#111F3E] to-[#0A1329] border border-[#D4AF37]/25 overflow-hidden transition-all duration-200 shadow-md"
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-white font-serif flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] flex-shrink-0"></span>
                    {item.question}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-[#162752] text-[#E5C365] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 animate-in slide-in-from-top-2 duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Box */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#0F1C3B] to-[#162955] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-base font-bold text-white font-serif">
              Ainda tem alguma dúvida específica para o seu caso?
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Chame o Léo Costa no WhatsApp e receba uma resposta em minutos.
            </p>
          </div>
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap shadow-lg flex-shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>TIRAR DÚVIDA NO WHATSAPP</span>
          </a>
        </div>

      </div>
    </section>
  );
};
