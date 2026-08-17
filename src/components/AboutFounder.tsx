import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  Instagram, 
  MessageSquare, 
  Phone, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { BRAND_CONFIG } from '../data';

interface AboutFounderProps {
  onOpenModal: () => void;
}

export const AboutFounder: React.FC<AboutFounderProps> = ({ onOpenModal }) => {
  return (
    <section id="sobre" className="py-20 bg-[#080E21] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Visual Column Left */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#D4AF37]/40 via-transparent to-[#D4AF37]/20 blur-lg"></div>
              
              <div className="relative rounded-2xl bg-gradient-to-b from-[#132247] via-[#0E1A38] to-[#070E22] p-5 border-2 border-[#D4AF37]/50 shadow-2xl">
                <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/40 shadow-inner">
                  <img 
                    src={BRAND_CONFIG.heroImageUrl} 
                    alt="Léo Costa - Leonardo Contabilidade Estratégica"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B19]/80 via-transparent to-transparent"></div>
                </div>

                {/* Founder Info Overlay Card */}
                <div className="mt-4 p-4 rounded-xl bg-[#091329]/95 border border-[#D4AF37]/30 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white">{BRAND_CONFIG.founder}</h3>
                      <p className="text-xs text-[#E5C365]">{BRAND_CONFIG.founderTitle}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                      CRC Ativo
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-xs">
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg bg-pink-900/30 hover:bg-pink-900/50 border border-pink-500/40 text-pink-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>@{BRAND_CONFIG.instagram}</span>
                    </a>

                    <a
                      href={BRAND_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg bg-emerald-900/30 hover:bg-emerald-900/50 border border-emerald-500/40 text-emerald-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Authority Column Right */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest self-start">
              <Briefcase className="w-3.5 h-3.5" />
              Liderança & Visão Estratégica
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading leading-tight">
              Mais Que Contabilidade: <span className="gold-gradient-text">Estratégia para o Seu Lucro</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Olá! Sou <strong>Léo Costa</strong>, fundador da <strong>Leonardo Contabilidade</strong>. Ao longo da minha trajetória, vi centenas de empresários talentosos pagando impostos indevidos, travados por burocracias ou sofrendo com contadores que demoram dias para responder um simples e-mail.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Fundei a Leonardo Contabilidade com uma missão clara: <strong>unir tecnologia de ponta, planejamento tributário agressivo (100% legal) e atendimento humano próximo</strong>. Aqui, você não é apenas um número de CNPJ. Você tem um consultor financeiro de confiança a uma mensagem de distância no WhatsApp.
            </p>

            {/* Checklist items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Atendimento direto com especialistas",
                "Planejamento tributário personalizado",
                "Suporte prioritário via WhatsApp",
                "Auditoria fiscal contra riscos da Receita",
                "Migração e Abertura com custo zero",
                "Atendimento em todo o território nacional"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Direct CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={onOpenModal}
                className="w-full sm:w-auto gold-gradient-btn px-7 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>AGENDAR REUNIÃO COM LÉO COSTA</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>Siga @{BRAND_CONFIG.instagram}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
