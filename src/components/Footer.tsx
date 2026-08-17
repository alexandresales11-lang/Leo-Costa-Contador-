import React from 'react';
import { Instagram, Phone, Mail, MapPin, Award, ShieldCheck, Heart } from 'lucide-react';
import { BRAND_CONFIG, FOOTER_PILLARS } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040711] text-slate-400 text-xs border-t border-[#D4AF37]/20 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B2B50] to-[#0A1224] border border-[#D4AF37]/50 shadow-md">
                <span className="font-serif font-black text-lg gold-gradient-text">LC</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold text-white tracking-wider">
                  LEONARDO CONTABILIDADE
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-semibold uppercase">
                  CONTABILIDADE ESTRATÉGICA
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Soluções contábeis inteligentes para impulsionar o seu negócio. Gestão inteligente, redução de impostos, conformidade fiscal e suporte próximo no WhatsApp.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#111C36] hover:bg-[#D4AF37] hover:text-black border border-white/10 text-slate-300 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#111C36] hover:bg-emerald-500 hover:text-white border border-white/10 text-slate-300 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-[#F3E5AB]">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#solucoes" className="hover:text-[#D4AF37] transition-colors">Soluções & Serviços</a></li>
              <li><a href="#simulador" className="hover:text-[#D4AF37] transition-colors">Simulador Tributário</a></li>
              <li><a href="#diagnostico" className="hover:text-[#D4AF37] transition-colors">Diagnóstico de Saúde Fiscal</a></li>
              <li><a href="#resultados" className="hover:text-[#D4AF37] transition-colors">Depoimentos & Provas Reais</a></li>
              <li><a href="#diferenciais" className="hover:text-[#D4AF37] transition-colors">Comparativo de Mercado</a></li>
              <li><a href="#sobre" className="hover:text-[#D4AF37] transition-colors">Sobre Léo Costa</a></li>
              <li><a href="#faq" className="hover:text-[#D4AF37] transition-colors">Perguntas Frequentes</a></li>
            </ul>
          </div>

          {/* Contact & Hours (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-[#F3E5AB]">
              Atendimento & Contato
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>WhatsApp: ({BRAND_CONFIG.phone})</span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>Instagram: @{BRAND_CONFIG.instagram}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>{BRAND_CONFIG.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>{BRAND_CONFIG.location}</span>
              </p>
              <p className="flex items-center gap-2 text-[#E5C365]">
                <Award className="w-4 h-4 flex-shrink-0" />
                <span>{BRAND_CONFIG.crc}</span>
              </p>
            </div>
          </div>

        </div>

        {/* 4 Pillars in Footer */}
        <div className="py-6 border-b border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {FOOTER_PILLARS.map((p, i) => (
            <div key={i} className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-serif">
              {p.label}
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>
            © {new Date().getFullYear()} Leonardo Contabilidade. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1">
            Contabilidade Estratégica para Resultados Reais.
          </p>
        </div>

      </div>
    </footer>
  );
};
