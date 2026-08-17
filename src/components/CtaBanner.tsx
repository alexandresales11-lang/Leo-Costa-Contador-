import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Clock, MessageSquare, PhoneCall } from 'lucide-react';
import { BRAND_CONFIG } from '../data';

interface CtaBannerProps {
  onOpenModal: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenModal }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#080E21] via-[#0D1836] to-[#060B19] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-gradient-to-b from-[#152752] via-[#101E3F] to-[#0A132B] border-2 border-[#D4AF37] p-8 sm:p-12 lg:p-16 shadow-2xl text-center relative overflow-hidden">
          
          {/* Top tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A2E5A] border border-[#D4AF37]/40 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-6">
            <Clock className="w-3.5 h-3.5" />
            Vagas Limitadas para Consultoria Gratuita
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading max-w-3xl mx-auto leading-tight">
            Pare de Pagar Impostos Excessivos e <span className="gold-gradient-text">Impulsione Seu Lucro</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed font-light">
            Agende hoje mesmo uma consultoria estratégica gratuita de 20 minutos com a equipe do <strong>Léo Costa</strong> e descubra como economizar até 60% de tributos dentro da lei.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenModal}
              id="cta-bottom-primary"
              className="w-full sm:w-auto gold-gradient-btn px-8 py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-2xl cursor-pointer hover:scale-105 transition-transform"
            >
              <Calendar className="w-5 h-5" />
              <span>QUERO MINHA CONSULTORIA GRATUITA</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 hover:text-emerald-200 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chamar no WhatsApp ({BRAND_CONFIG.phone})</span>
            </a>
          </div>

          {/* Micro badges */}
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100% Gratuito e Sem Compromisso
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              Atendimento em até 15 minutos
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              Sigilo Total e Segurança LGPD
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
