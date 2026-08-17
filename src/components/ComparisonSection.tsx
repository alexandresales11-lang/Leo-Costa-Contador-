import React from 'react';
import { Check, X, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { COMPARISON_DATA, BRAND_CONFIG } from '../data';

interface ComparisonSectionProps {
  onOpenModal: () => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ onOpenModal }) => {
  return (
    <section id="diferenciais" className="py-20 bg-[#060B19] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5" />
            Vantagem Competitiva
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading">
            Por Que Escolher a <span className="gold-gradient-text">Leonardo Contabilidade?</span>
          </h2>
          <p className="text-slate-300 mt-3 text-base md:text-lg">
            Veja a diferença prática entre ter um simples emissor de guias ou um estrategista contábil ao seu lado.
          </p>
        </div>

        {/* Comparison Table / Grid Card */}
        <div className="rounded-2xl bg-gradient-to-b from-[#111F3F] to-[#0A132B] border-2 border-[#D4AF37]/40 shadow-2xl overflow-hidden">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-[#162752] border-b border-[#D4AF37]/30 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <div className="col-span-12 md:col-span-4 p-4 sm:p-5 text-slate-300">
              Critério de Avaliação
            </div>
            <div className="col-span-6 md:col-span-4 p-4 sm:p-5 text-rose-300 bg-rose-950/20 border-l md:border-l border-white/10 text-center md:text-left">
              Contabilidade Tradicional
            </div>
            <div className="col-span-6 md:col-span-4 p-4 sm:p-5 text-[#F3E5AB] bg-[#D4AF37]/10 border-l border-[#D4AF37]/30 flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              Leonardo Contabilidade
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/5">
            {COMPARISON_DATA.map((row, idx) => (
              <div 
                key={idx}
                className="grid grid-cols-12 text-xs sm:text-sm transition-colors hover:bg-white/[0.02]"
              >
                {/* Feature Name */}
                <div className="col-span-12 md:col-span-4 p-4 sm:p-5 font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {row.feature}
                </div>

                {/* Traditional Bureau */}
                <div className="col-span-6 md:col-span-4 p-4 sm:p-5 text-slate-400 bg-rose-950/10 border-l border-white/5 flex items-start gap-2">
                  <div className="p-1 rounded bg-rose-500/20 text-rose-400 flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="leading-relaxed">{row.traditional}</span>
                </div>

                {/* Leonardo Contabilidade */}
                <div className="col-span-6 md:col-span-4 p-4 sm:p-5 text-slate-200 bg-[#D4AF37]/5 border-l border-[#D4AF37]/20 flex items-start gap-2">
                  <div className="p-1 rounded bg-emerald-500/20 text-emerald-400 flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="leading-relaxed font-medium text-[#F3E5AB]">{row.leonardo}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer CTA */}
          <div className="p-6 bg-[#0E1A38] border-t border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h3 className="text-base font-bold text-white font-serif">
                Pronto para fazer a migração sem nenhum estresse?
              </h3>
              <p className="text-xs text-slate-300">
                Nós cuidamos de toda a comunicação com seu contador antigo. Taxa de migração ZERO.
              </p>
            </div>

            <button
              onClick={onOpenModal}
              className="gold-gradient-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer shadow-lg whitespace-nowrap"
            >
              <span>MIGRAR MINHA EMPRESA AGORA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
