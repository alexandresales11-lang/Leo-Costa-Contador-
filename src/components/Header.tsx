import React, { useState, useEffect } from 'react';
import { Phone, Instagram, MessageSquare, Menu, X, ArrowRight, Shield, Award } from 'lucide-react';
import { BRAND_CONFIG } from '../data';

interface HeaderProps {
  onOpenModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#060B19]/95 backdrop-blur-md border-b border-[#D4AF37]/20 py-3 shadow-2xl shadow-black/50' 
        : 'bg-gradient-to-b from-[#060B19] via-[#060B19]/80 to-transparent py-5'
    }`}>
      {/* Top micro bar on desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden md:flex items-center justify-between text-xs text-slate-300 border-b border-white/5 pb-2">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-[#E5C365]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Plantão WhatsApp: Disponível Agora
          </span>
          <span className="text-slate-400">|</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            {BRAND_CONFIG.crc}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a 
            href={BRAND_CONFIG.instagramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 text-[#D4AF37]" />
            @{BRAND_CONFIG.instagram}
          </a>
          <span className="text-slate-500">•</span>
          <a 
            href={BRAND_CONFIG.whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            ({BRAND_CONFIG.phone})
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#1B2B50] to-[#0A1224] border border-[#D4AF37]/40 shadow-lg shadow-[#D4AF37]/10 group-hover:border-[#D4AF37] transition-all">
            <span className="font-serif font-black text-xl gold-gradient-text tracking-tighter">LC</span>
            <div className="absolute -inset-0.5 rounded-xl bg-[#D4AF37]/20 blur-sm -z-10 group-hover:bg-[#D4AF37]/40 transition-all"></div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg font-bold tracking-wider text-white group-hover:text-[#F3E5AB] transition-colors">
                LEONARDO
              </span>
            </div>
            <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-semibold uppercase -mt-0.5">
              CONTABILIDADE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200">
          <a href="#solucoes" className="hover:text-[#D4AF37] transition-colors py-1">Soluções</a>
          <a href="#simulador" className="hover:text-[#D4AF37] transition-colors py-1 flex items-center gap-1.5">
            <span>Simulador Tributário</span>
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#D4AF37]/20 text-[#E5C365] rounded border border-[#D4AF37]/30">NOVO</span>
          </a>
          <a href="#resultados" className="hover:text-[#D4AF37] transition-colors py-1">Resultados Reais</a>
          <a href="#diferenciais" className="hover:text-[#D4AF37] transition-colors py-1">Diferenciais</a>
          <a href="#sobre" className="hover:text-[#D4AF37] transition-colors py-1">Sobre o Léo Costa</a>
          <a href="#faq" className="hover:text-[#D4AF37] transition-colors py-1">Dúvidas</a>
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenModal}
            id="header-consultoria-btn"
            className="gold-gradient-btn px-5 py-2.5 rounded-lg text-xs md:text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <span>Agendar Consultoria Grátis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenModal}
            className="gold-gradient-btn px-3 py-1.5 rounded-lg text-xs font-bold sm:hidden"
          >
            Consultoria
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-white"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[73px] bg-[#0A1224] border-b border-[#D4AF37]/30 p-6 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-[#E5C365]">
            <span>Léo Costa Contador</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              WhatsApp Online
            </span>
          </div>
          <nav className="flex flex-col gap-3 font-medium text-slate-200">
            <a 
              href="#solucoes" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Soluções & Serviços
            </a>
            <a 
              href="#simulador" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37] flex items-center justify-between"
            >
              <span>Simulador Tributário</span>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#D4AF37]/20 text-[#E5C365] rounded border border-[#D4AF37]/30">Calcular Economia</span>
            </a>
            <a 
              href="#diagnostico" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Diagnóstico de Saúde Fiscal
            </a>
            <a 
              href="#resultados" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Depoimentos & Provas Reais
            </a>
            <a 
              href="#diferenciais" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Por Que a Leonardo Contabilidade
            </a>
            <a 
              href="#sobre" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Sobre Léo Costa
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-white/5 hover:text-[#D4AF37]"
            >
              Perguntas Frequentes
            </a>
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full gold-gradient-btn py-3 rounded-xl font-bold text-center text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              Agendar Consultoria Grátis
            </button>
            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold rounded-xl text-center text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Chamar no WhatsApp ({BRAND_CONFIG.phone})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
