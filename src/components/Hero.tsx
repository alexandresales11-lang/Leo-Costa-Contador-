import React from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  Target, 
  Calendar, 
  BarChart2, 
  ArrowRight, 
  CheckCircle2, 
  Eye, 
  Lock, 
  Award,
  Sparkles,
  PhoneCall,
  MessageCircle
} from 'lucide-react';
import { BRAND_CONFIG, CORE_PILLARS, FOOTER_PILLARS } from '../data';

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#E5C365]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#E5C365]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#E5C365]" />;
      case 'Target': return <Target className="w-5 h-5 text-[#E5C365]" />;
      default: return <Sparkles className="w-5 h-5 text-[#E5C365]" />;
    }
  };

  const getFooterIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle2': return <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />;
      case 'Eye': return <Eye className="w-4 h-4 text-[#D4AF37]" />;
      case 'Lock': return <Lock className="w-4 h-4 text-[#D4AF37]" />;
      case 'Award': return <Award className="w-4 h-4 text-[#D4AF37]" />;
      default: return <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />;
    }
  };

  return (
    <section className="relative pt-24 sm:pt-28 md:pt-36 pb-14 md:pb-24 overflow-hidden navy-deep-bg">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#1E3A8A]/15 rounded-full blur-[140px] pointer-events-none -z-0"></div>
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Eyebrow Badge */}
        <div className="flex justify-center lg:justify-start mb-3 sm:mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#122044] border border-[#D4AF37]/40 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
            <span className="text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[0.25em] text-[#F3E5AB] uppercase font-serif">
              CONTABILIDADE ESTRATÉGICA
            </span>
          </div>
        </div>

        {/* Main Grid: Left Copy & Right 3D Visual Plaque */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          
          {/* Left Column: Headlines, Subtitle, (Mobile Photo), CTA, 4 Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 text-center lg:text-left">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-[1.15] tracking-tight">
              <span className="text-white drop-shadow-md block">
                CONTABILIDADE
              </span>
              <span className="gold-gradient-text block mt-0.5 sm:mt-1">
                ESTRATÉGICA PARA
              </span>
              <span className="gold-gradient-text block">
                RESULTADOS REAIS
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Soluções contábeis inteligentes para impulsionar o <strong className="text-[#F3E5AB] font-semibold">seu negócio</strong> com máxima economia de impostos e zero burocracia.
            </p>

            {/* MOBILE ONLY: Executive Photo Card right in the first fold */}
            <div className="block lg:hidden my-2 max-w-sm mx-auto w-full">
              <div className="relative rounded-2xl bg-gradient-to-b from-[#132247] via-[#0D1836] to-[#070D1F] p-3 sm:p-4 border-2 border-[#D4AF37]/50 shadow-2xl shadow-black/80">
                {/* Visual badge top */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[#D4AF37]/20 mb-2.5 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[#E5C365] font-bold text-[11px]">Atendimento Ativo</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[10px]">CRC: Regular</span>
                </div>

                {/* Primary Reference Image Render */}
                <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/40 shadow-inner bg-black/40">
                  <img 
                    src={BRAND_CONFIG.heroImageUrl} 
                    alt="Leonardo Contabilidade - Léo Costa"
                    className="w-full h-auto object-cover max-h-[300px] sm:max-h-[380px] object-top rounded-lg"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B19]/85 via-transparent to-transparent pointer-events-none"></div>
                  
                  {/* Bottom overlay badge inside image */}
                  <div className="absolute bottom-2 left-2 right-2 p-2.5 rounded-lg bg-[#0A132B]/90 backdrop-blur-md border border-[#D4AF37]/40 flex items-center justify-between text-left">
                    <div>
                      <p className="font-serif font-bold text-white text-xs">Léo Costa</p>
                      <p className="text-[10px] text-[#E5C365]">Especialista Tributário & Consultor</p>
                    </div>
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 rounded bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[10px] font-semibold text-[#F3E5AB] transition-colors"
                    >
                      @{BRAND_CONFIG.instagram}
                    </a>
                  </div>
                </div>

                {/* Quick Info Points */}
                <div className="grid grid-cols-2 gap-2 mt-2.5 text-center text-xs">
                  <div className="p-1.5 rounded-lg bg-[#142347]/60 border border-white/5">
                    <span className="text-[#D4AF37] font-bold block text-xs sm:text-sm">ZERO</span>
                    <span className="text-slate-300 text-[10px]">Taxa de Abertura</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[#142347]/60 border border-white/5">
                    <span className="text-emerald-400 font-bold block text-xs sm:text-sm">15 Minutos</span>
                    <span className="text-slate-300 text-[10px]">Resposta Rápida</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions / CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                onClick={onOpenModal}
                id="hero-primary-cta"
                className="w-full sm:w-auto gold-gradient-btn px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-2 cursor-pointer group shadow-xl hover:scale-105 transition-transform"
              >
                <span>AGENDAR CONSULTORIA GRATUITA</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 sm:px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-slate-200 hover:text-white font-semibold text-sm md:text-base flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Micro social proof under buttons */}
            <div className="flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-400 pt-0.5">
              <div className="flex -space-x-2">
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-700 border-2 border-[#0A1224] flex items-center justify-center text-[10px] font-bold text-amber-300">👨‍⚕️</span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-600 border-2 border-[#0A1224] flex items-center justify-center text-[10px] font-bold text-amber-300">👩‍💼</span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-500 border-2 border-[#0A1224] flex items-center justify-center text-[10px] font-bold text-amber-300">👨‍💻</span>
              </div>
              <span className="text-[11px] sm:text-xs">Mais de <strong>180+ empresas e profissionais</strong> atendidos</span>
            </div>

            {/* 4 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-2 text-left">
              {CORE_PILLARS.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="group p-3 sm:p-3.5 rounded-xl bg-[#0F1C3B]/80 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 hover:bg-[#152752]/90 transition-all duration-300 flex items-start gap-3 shadow-md"
                >
                  <div className="p-2 sm:p-2.5 rounded-lg bg-gradient-to-br from-[#1E3260] to-[#0D1832] border border-[#D4AF37]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
                    {getPillarIcon(pillar.icon)}
                  </div>
                  <div>
                    <h2 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase font-serif group-hover:text-[#F3E5AB] transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-relaxed font-sans">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* DESKTOP ONLY: Right Column Plaque / Brand Showcase Visual */}
          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer decorative glowing border */}
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#D4AF37]/30 via-transparent to-[#D4AF37]/20 blur-xl opacity-75"></div>
              
              <div className="relative rounded-2xl bg-gradient-to-b from-[#132247] via-[#0D1836] to-[#070D1F] p-4 sm:p-5 border-2 border-[#D4AF37]/50 shadow-2xl shadow-black/80">
                {/* Visual badge top */}
                <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20 mb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[#E5C365] font-semibold">Atendimento Ativo</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">CRC: Regular</span>
                </div>

                {/* Primary Reference Image Render with Luxury Frame */}
                <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/40 shadow-inner bg-black/40 group">
                  <img 
                    src={BRAND_CONFIG.heroImageUrl} 
                    alt="Leonardo Contabilidade - Contabilidade Estratégica para Resultados Reais"
                    className="w-full h-auto object-cover rounded-lg transform group-hover:scale-[1.02] transition-transform duration-500"
                    loading="eager"
                  />
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B19]/80 via-transparent to-transparent pointer-events-none"></div>
                  
                  {/* Bottom overlay badge inside image */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-[#0A132B]/90 backdrop-blur-md border border-[#D4AF37]/40 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-serif font-bold text-white">Léo Costa</p>
                      <p className="text-[11px] text-[#E5C365]">Especialista Tributário & Consultor</p>
                    </div>
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[11px] font-semibold text-[#F3E5AB] transition-colors"
                    >
                      @{BRAND_CONFIG.instagram}
                    </a>
                  </div>
                </div>

                {/* Quick Info Points */}
                <div className="grid grid-cols-2 gap-2 mt-3 text-center text-xs">
                  <div className="p-2 rounded-lg bg-[#142347]/60 border border-white/5">
                    <span className="text-[#D4AF37] font-bold block text-sm">ZERO</span>
                    <span className="text-slate-300 text-[11px]">Taxa de Abertura</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#142347]/60 border border-white/5">
                    <span className="text-emerald-400 font-bold block text-sm">15 Minutos</span>
                    <span className="text-slate-300 text-[11px]">Tempo Médio Resposta</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Banner from the reference card: "AGENDE UMA CONSULTORIA GRATUITA" */}
        <div className="mt-12 lg:mt-16 p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0E1A38] via-[#152752] to-[#0E1A38] border-2 border-[#D4AF37]/40 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left: Agenda & Icon */}
            <div className="flex items-center gap-4 text-left">
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#E5C365] to-[#B68C22] text-[#080D1D] shadow-lg flex-shrink-0">
                <Calendar className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#E5C365] font-bold font-serif">
                  DIAGNÓSTICO INICIAL SEM CUSTO
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white font-heading">
                  AGENDE UMA CONSULTORIA GRATUITA
                </h3>
              </div>
            </div>

            {/* Middle: Value note */}
            <div className="hidden lg:flex items-center gap-3 text-sm text-slate-300 max-w-sm border-x border-white/10 px-6">
              <BarChart2 className="w-6 h-6 text-[#E5C365] flex-shrink-0" />
              <span>
                Soluções sob medida para levar sua empresa <strong className="text-[#F3E5AB]">mais longe</strong> e pagar menos tributos.
              </span>
            </div>

            {/* Right: CTA Button */}
            <div className="w-full md:w-auto flex flex-col items-center sm:items-end gap-1 flex-shrink-0">
              <button
                onClick={onOpenModal}
                id="hero-banner-cta"
                className="w-full sm:w-auto gold-gradient-btn px-8 py-3.5 rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>QUERO RESULTADOS</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">
                Fale com especialista agora
              </span>
            </div>

          </div>
        </div>

        {/* 4 Bottom Trust Badges directly from the reference */}
        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {FOOTER_PILLARS.map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 tracking-wider uppercase font-serif">
              {getFooterIcon(item.icon)}
              <span>{item.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
