import React, { useState } from 'react';
import { 
  Calculator, 
  Building2, 
  PieChart, 
  BarChart3, 
  Users2, 
  FileCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { SERVICES_LIST, BRAND_CONFIG } from '../data';
import { ServiceItem } from '../types';

interface ServicesProps {
  onOpenModal: () => void;
}

export const ServicesSection: React.FC<ServicesProps> = ({ onOpenModal }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator': return <Calculator className="w-6 h-6 text-[#E5C365]" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-[#E5C365]" />;
      case 'PieChart': return <PieChart className="w-6 h-6 text-[#E5C365]" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-[#E5C365]" />;
      case 'Users2': return <Users2 className="w-6 h-6 text-[#E5C365]" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-[#E5C365]" />;
      default: return <Sparkles className="w-6 h-6 text-[#E5C365]" />;
    }
  };

  return (
    <section id="solucoes" className="py-20 bg-[#060B19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Ecossistema Completo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading">
            Soluções Sob Medida para o <span className="gold-gradient-text">Crescimento do seu Negócio</span>
          </h2>
          <p className="text-slate-300 mt-3 text-base md:text-lg">
            Muito mais que emitir guias de impostos: somos parceiros estratégicos para blindar seu patrimônio e aumentar sua margem de lucro.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#111F3F] to-[#0A1329] border border-[#D4AF37]/25 hover:border-[#D4AF37] shadow-xl flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
            >
              <div>
                {/* Top icon and tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#1E3260] to-[#0D1832] border border-[#D4AF37]/30 group-hover:scale-110 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>
                  {service.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#D4AF37]/20 text-[#F3E5AB] border border-[#D4AF37]/40">
                      {service.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#F3E5AB] transition-colors font-serif leading-snug">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-sans">
                  {service.shortDesc}
                </p>

                {/* Benefits List */}
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-semibold text-[#E5C365] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Ver detalhes</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(`Olá Léo! Gostaria de saber mais sobre o serviço de *${service.title}* para minha empresa.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-[#192C54] hover:bg-[#D4AF37] hover:text-black text-xs font-bold text-slate-200 transition-all flex items-center gap-1 border border-[#D4AF37]/30"
                >
                  <span>Contratar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Modal if clicked */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="max-w-lg w-full rounded-2xl bg-gradient-to-b from-[#132247] to-[#0A132B] border-2 border-[#D4AF37] p-6 shadow-2xl relative">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold p-1"
                aria-label="Fechar"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#1E3260] border border-[#D4AF37]/40">
                  {getServiceIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#E5C365] font-bold">
                    Especialidade Leonardo Contabilidade
                  </span>
                  <h4 className="text-xl font-bold text-white font-serif">
                    {selectedService.title}
                  </h4>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed my-4">
                {selectedService.fullDesc}
              </p>

              <div className="p-3.5 rounded-xl bg-[#091124] border border-[#D4AF37]/30 my-4">
                <span className="text-xs font-bold text-[#F3E5AB] block mb-2">Principais Entregas:</span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedService.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(`Olá Léo! Quero agendar uma consultoria sobre *${selectedService.title}*.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 gold-gradient-btn py-3 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2"
                >
                  <span>FALAR COM LÉO COSTA</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-3 rounded-xl bg-white/10 text-slate-300 text-sm font-semibold hover:bg-white/20"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
