import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  TrendingDown, 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  HelpCircle,
  Percent,
  Coins,
  FileSpreadsheet
} from 'lucide-react';
import { BRAND_CONFIG } from '../data';

interface SegmentOption {
  id: string;
  name: string;
  icon: string;
  defaultTaxUnoptimized: number; // in %
  optimizedTaxRate: number;      // in %
  factorRApplicable: boolean;
  tip: string;
}

const SEGMENTS: SegmentOption[] = [
  {
    id: 'saude',
    name: 'Médicos & Saúde',
    icon: '🩺',
    defaultTaxUnoptimized: 15.5,
    optimizedTaxRate: 6.0,
    factorRApplicable: true,
    tip: 'Com Fator R ou Equiparação Hospitalar, a alíquota cai de 15,5% para 6% no Simples.'
  },
  {
    id: 'ti',
    name: 'TI, Devs & Serviços Digitais',
    icon: '💻',
    defaultTaxUnoptimized: 15.5,
    optimizedTaxRate: 6.0,
    factorRApplicable: true,
    tip: 'Planejamento de folha de pró-labore de 28% garante enquadramento no Anexo III (6%).'
  },
  {
    id: 'infoproduto',
    name: 'Infoprodutos & Afiliados',
    icon: '🚀',
    defaultTaxUnoptimized: 15.5,
    optimizedTaxRate: 6.0,
    factorRApplicable: true,
    tip: 'Divisão correta de e-book (isento de ICMS) e curso online reduz drasticamente a DARF.'
  },
  {
    id: 'ecommerce',
    name: 'E-commerce & Varejo',
    icon: '📦',
    defaultTaxUnoptimized: 8.5,
    optimizedTaxRate: 4.0,
    factorRApplicable: false,
    tip: 'Segregação de ICMS-ST e produtos monofásicos evita pagamento duplo na DAS.'
  },
  {
    id: 'consultoria',
    name: 'Consultoria & Advocacia',
    icon: '⚖️',
    defaultTaxUnoptimized: 15.5,
    optimizedTaxRate: 6.0,
    factorRApplicable: true,
    tip: 'Sociedade individual ou Unipessoal com enquadramento estratégico no Simples Nacional.'
  },
  {
    id: 'outros',
    name: 'Outros Prestadores',
    icon: '🏢',
    defaultTaxUnoptimized: 16.0,
    optimizedTaxRate: 6.0,
    factorRApplicable: true,
    tip: 'Estudo personalizado de CNAEs para evitar anexos caros da Receita Federal.'
  }
];

export const TaxSimulator: React.FC = () => {
  const [selectedSegment, setSelectedSegment] = useState<SegmentOption>(SEGMENTS[0]);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(35000);
  const [hasEmployees, setHasEmployees] = useState<boolean>(true);

  // Calculations
  const calculations = useMemo(() => {
    // 1. Pessoa Física (Worst case: 27.5% IR + 20% INSS capped)
    const pfTax = monthlyRevenue * 0.275;
    
    // 2. Unoptimized PJ (Standard Simples Anexo V or generic)
    const unoptimizedRate = selectedSegment.defaultTaxUnoptimized / 100;
    const unoptimizedTax = monthlyRevenue * unoptimizedRate;

    // 3. Optimized PJ with Leonardo Contabilidade
    const optimizedRate = selectedSegment.optimizedTaxRate / 100;
    const optimizedTax = monthlyRevenue * optimizedRate;

    // Monthly & Annual Savings compared to unoptimized
    const monthlySavings = Math.max(0, unoptimizedTax - optimizedTax);
    const annualSavings = monthlySavings * 12;

    // Compared to PF
    const savingsVsPF = (pfTax - optimizedTax) * 12;

    return {
      pfTax,
      unoptimizedTax,
      optimizedTax,
      monthlySavings,
      annualSavings,
      savingsVsPF,
      effectiveRate: selectedSegment.optimizedTaxRate
    };
  }, [monthlyRevenue, selectedSegment]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);
  };

  const generateWhatsAppLink = () => {
    const text = `Olá Léo! Fiz a simulação no site para o segmento *${selectedSegment.name}* com faturamento de *${formatCurrency(monthlyRevenue)}/mês*.\nO simulador apontou uma economia estimada de *${formatCurrency(calculations.annualSavings)}/ano*.\nGostaria de receber uma análise detalhada para o meu caso!`;
    return `https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="simulador" className="py-20 bg-[#080E21] relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#1E3A8A]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Ferramenta Interativa Exclusiva
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading">
            Simulador de <span className="gold-gradient-text">Economia Tributária</span>
          </h2>
          <p className="text-slate-300 mt-3 text-base md:text-lg">
            Descubra em segundos quanto a sua empresa pode economizar todos os meses aplicando estratégias legais de redução fiscal.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Column (Left) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#111F42] to-[#0A132B] border-2 border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between">
            <div>
              {/* Step 1: Select Segment */}
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F3E5AB] mb-3">
                1. Selecione o ramo da sua atividade:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-8">
                {SEGMENTS.map((seg) => {
                  const isSelected = selectedSegment.id === seg.id;
                  return (
                    <button
                      key={seg.id}
                      onClick={() => setSelectedSegment(seg)}
                      type="button"
                      className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1.5 cursor-pointer ${
                        isSelected 
                          ? 'bg-[#1D3264] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/15 ring-1 ring-[#D4AF37]' 
                          : 'bg-[#0E1834]/80 border-white/10 hover:border-white/20 hover:bg-[#132147]'
                      }`}
                    >
                      <span className="text-xl">{seg.icon}</span>
                      <span className={`text-xs font-semibold ${isSelected ? 'text-white font-bold' : 'text-slate-300'}`}>
                        {seg.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Step 2: Revenue Slider */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#F3E5AB]">
                    2. Faturamento médio mensal estimado:
                  </label>
                  <span className="text-xl sm:text-2xl font-black text-[#E5C365] font-serif bg-[#0B1530] px-3.5 py-1 rounded-lg border border-[#D4AF37]/30">
                    {formatCurrency(monthlyRevenue)}
                  </span>
                </div>

                <input
                  type="range"
                  min={5000}
                  max={250000}
                  step={5000}
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                  className="w-full h-3 bg-[#172852] rounded-lg appearance-none cursor-pointer accent-[#D4AF37] border border-[#D4AF37]/20"
                />

                {/* Quick select buttons */}
                <div className="flex flex-wrap gap-2 mt-3 text-xs">
                  <span className="text-slate-400 self-center mr-1">Atalhos:</span>
                  {[15000, 30000, 50000, 100000, 180000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setMonthlyRevenue(val)}
                      type="button"
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                        monthlyRevenue === val 
                          ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold' 
                          : 'bg-[#152347] text-slate-300 border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {formatCurrency(val)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Segment Pro-Tip Box */}
              <div className="p-3.5 rounded-xl bg-[#091329]/90 border border-[#D4AF37]/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#E5C365] flex-shrink-0 mt-0.5" />
                <div className="text-xs text-slate-300">
                  <strong className="text-[#F3E5AB] block mb-0.5">Estratégia do Léo Costa para {selectedSegment.name}:</strong>
                  {selectedSegment.tip}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>* Valores estimativos baseados na legislação tributária vigente.</span>
              <span className="text-[#E5C365] font-semibold">100% Dentro da Lei</span>
            </div>
          </div>

          {/* Results Column (Right Card) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#162752] via-[#0E1B3D] to-[#070F24] border-2 border-[#D4AF37] shadow-2xl shadow-[#D4AF37]/15 flex flex-col justify-between relative overflow-hidden">
            
            {/* Top Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/20">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F3E5AB]">
                Resultado da Simulação
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                Economia Alta
              </span>
            </div>

            {/* Big Savings Number Display */}
            <div className="my-6 text-center">
              <span className="text-xs uppercase tracking-widest text-slate-300 block mb-1">
                Economia estimada com o Léo Costa
              </span>
              <div className="text-3xl sm:text-4xl md:text-5xl font-black gold-gradient-text font-serif">
                {formatCurrency(calculations.annualSavings)}
              </div>
              <span className="text-xs text-[#E5C365] font-medium block mt-1">
                + {formatCurrency(calculations.monthlySavings)} a mais no seu bolso por mês
              </span>
            </div>

            {/* Comparison bars */}
            <div className="space-y-3 my-4 text-xs">
              
              {/* Without planning */}
              <div className="p-3 rounded-xl bg-[#0B1530] border border-red-500/20">
                <div className="flex justify-between items-center text-slate-300 mb-1">
                  <span className="font-semibold text-rose-300">Sem Planejamento (Contabilidade Comum):</span>
                  <span className="font-bold text-rose-400">{formatCurrency(calculations.unoptimizedTax)}/mês</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">Alíquota cheia ({selectedSegment.defaultTaxUnoptimized}%) sem enquadramento ideal</span>
              </div>

              {/* With Leonardo Contabilidade */}
              <div className="p-3 rounded-xl bg-[#0F2044] border border-[#D4AF37]/50 shadow-inner">
                <div className="flex justify-between items-center text-white mb-1">
                  <span className="font-bold text-[#F3E5AB] flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    Com Leonardo Contabilidade:
                  </span>
                  <span className="font-black text-emerald-400 text-sm">{formatCurrency(calculations.optimizedTax)}/mês</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#D4AF37] to-emerald-400 rounded-full" style={{ width: `${(selectedSegment.optimizedTaxRate / selectedSegment.defaultTaxUnoptimized) * 85}%` }}></div>
                </div>
                <span className="text-[10px] text-emerald-300 mt-1 block font-medium">Alíquota otimizada (~{calculations.effectiveRate}%) com gestão de pró-labore e Fator R</span>
              </div>

            </div>

            {/* Action Button to WhatsApp with dynamic payload */}
            <div className="mt-4 pt-4 border-t border-[#D4AF37]/20 flex flex-col gap-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full gold-gradient-btn py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] transition-transform"
              >
                <span>QUERO ESTA ECONOMIA NO MEU CNPJ</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-center text-slate-300">
                Receba o relatório completo direto com o Léo no WhatsApp
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
