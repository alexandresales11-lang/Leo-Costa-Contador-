import React from 'react';
import { 
  Stethoscope, 
  Laptop, 
  ShoppingCart, 
  Sparkles, 
  Scale, 
  Store, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { NICHE_DATA, BRAND_CONFIG } from '../data';

interface NichesSectionProps {
  onOpenModal: () => void;
}

export const NichesSection: React.FC<NichesSectionProps> = ({ onOpenModal }) => {
  const getNicheIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-[#E5C365]" />;
      case 'Laptop': return <Laptop className="w-6 h-6 text-[#E5C365]" />;
      case 'ShoppingCart': return <ShoppingCart className="w-6 h-6 text-[#E5C365]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#E5C365]" />;
      case 'Scale': return <Scale className="w-6 h-6 text-[#E5C365]" />;
      case 'Store': return <Store className="w-6 h-6 text-[#E5C365]" />;
      default: return <Sparkles className="w-6 h-6 text-[#E5C365]" />;
    }
  };

  return (
    <section className="py-20 bg-[#080E21] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <TrendingDown className="w-3.5 h-3.5" />
            Expertise Setorial
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading">
            Especialistas no <span className="gold-gradient-text">Seu Segmento</span>
          </h2>
          <p className="text-slate-300 mt-3 text-base md:text-lg">
            Cada atividade econômica possui regras fiscais específicas. Aplicamos os benefícios e isenções exatos para o seu ramo.
          </p>
        </div>

        {/* Niches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NICHE_DATA.map((niche, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#111F3E] to-[#0A1329] border border-[#D4AF37]/25 hover:border-[#D4AF37] shadow-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-[#1D3264] border border-[#D4AF37]/30 group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                    {getNicheIcon(niche.icon)}
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                    {niche.stat}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-serif group-hover:text-[#F3E5AB] transition-colors">
                  {niche.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {niche.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href={`https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(`Olá Léo! Sou do segmento *${niche.title}* e gostaria de ver as opções de economia tributária para minha empresa.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#E5C365] hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Ver planejamento para meu ramo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
