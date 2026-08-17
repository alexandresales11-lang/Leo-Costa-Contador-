import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Send,
  Building,
  DollarSign,
  Target,
  ShieldAlert
} from 'lucide-react';
import { BRAND_CONFIG } from '../data';

export const QuickDiagnosticQuiz: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState({
    businessStage: '',
    revenue: '',
    mainChallenge: '',
    userName: '',
    userPhone: ''
  });

  const handleSelect = (field: string, value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    setStep(prev => prev + 1);
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({
      businessStage: '',
      revenue: '',
      mainChallenge: '',
      userName: '',
      userPhone: ''
    });
  };

  const getDiagnosticRecommendation = () => {
    if (answers.businessStage.includes('Pessoa Física') || answers.businessStage.includes('Autônomo')) {
      return {
        title: "Urgência Alta: Risco de Pagar até 27,5% no IRPF",
        description: "Você está recolhendo impostos como Pessoa Física ou sem o enquadramento correto. A abertura ou migração para PJ pode reduzir sua tributação para apenas 6% no Simples Nacional com Fator R.",
        action: "Economia potencial estimada de mais de 60% em impostos mensais."
      };
    }
    if (answers.mainChallenge.includes('Pagar menos impostos')) {
      return {
        title: "Oportunidade de Revisão e Elisão Fiscal Imediata",
        description: "Grande parte das empresas no Brasil pagam mais impostos do que deveriam por falta de planejamento tributário ativo e segregação correta de CNAEs e ICMS.",
        action: "Revisão dos últimos meses para enquadramento no melhor anexo ou Lucro Presumido."
      };
    }
    if (answers.mainChallenge.includes('não responde') || answers.mainChallenge.includes('Lento')) {
      return {
        title: "Migração Gratuita & Suporte Imediato no WhatsApp",
        description: "Contabilidade não pode ser um obstáculo no seu dia a dia. Com o Léo Costa, você tem canal direto no WhatsApp com respostas em até 15 minutos e zero dor de cabeça na transição.",
        action: "Transição 100% conduzida por nossa equipe sem taxas de entrada."
      };
    }
    return {
      title: "Diagnóstico Personalizado Pronto para Implementação",
      description: "Sua empresa tem alto potencial de otimização de caixa e conformidade com a consultoria estratégica da Leonardo Contabilidade.",
      action: "Agende sua conversa sem custo para traçar o plano de ação."
    };
  };

  const sendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const recommendation = getDiagnosticRecommendation();
    const text = `*DIAGNÓSTICO FISCAL - SITE LEONARDO CONTABILIDADE*\n` +
      `👤 *Nome:* ${answers.userName || 'Empreendedor'}\n` +
      `🏢 *Situação:* ${answers.businessStage}\n` +
      `💰 *Faturamento:* ${answers.revenue}\n` +
      `🎯 *Principal Desafio:* ${answers.mainChallenge}\n` +
      `📋 *Diagnóstico Inicial:* ${recommendation.title}\n\n` +
      `Olá Léo, acabei de gerar meu diagnóstico no site e quero agendar minha consultoria gratuita para resolver isso!`;

    const url = `https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="diagnostico" className="py-20 bg-[#080E21] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <ClipboardCheck className="w-3.5 h-3.5" />
            Em menos de 1 minuto
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Diagnóstico de <span className="gold-gradient-text">Saúde Fiscal & Tributária</span>
          </h2>
          <p className="text-slate-300 mt-2 text-sm sm:text-base">
            Responda 3 perguntas rápidas e receba uma análise instantânea do seu negócio com o Léo Costa.
          </p>
        </div>

        {/* Quiz Container */}
        <div className="p-6 sm:p-10 rounded-2xl bg-gradient-to-b from-[#121F42] to-[#0A132B] border-2 border-[#D4AF37]/40 shadow-2xl relative">
          
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center text-xs text-[#F3E5AB] font-bold uppercase tracking-wider mb-2">
              <span>Etapa {Math.min(step, 4)} de 4</span>
              <span>{step === 1 ? '25%' : step === 2 ? '50%' : step === 3 ? '75%' : '100% Concluído'}</span>
            </div>
            <div className="w-full h-2 bg-[#070D1E] rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-[#B68C22] via-[#E5C365] to-[#D4AF37] transition-all duration-500 rounded-full"
                style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-[#E5C365]" />
                Qual é a situação atual do seu negócio?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Tenho empresa ativa (ME/EPP/LTDA)', sub: 'Já tenho CNPJ e contador atual' },
                  { label: 'Sou MEI e quero desenquadrar', sub: 'Estou ultrapassando o limite anual' },
                  { label: 'Sou Autônomo / Pessoa Física', sub: 'Trabalho como PF e pago muito IR' },
                  { label: 'Quero abrir meu primeiro CNPJ', sub: 'Vou começar um novo negócio' }
                ].map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect('businessStage', opt.label)}
                    className="p-4 rounded-xl bg-[#0E1834] border border-white/10 hover:border-[#D4AF37] hover:bg-[#162752] text-left transition-all cursor-pointer group"
                  >
                    <span className="font-bold text-white text-sm block group-hover:text-[#F3E5AB]">
                      {opt.label}
                    </span>
                    <span className="text-xs text-slate-400 mt-1 block">
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#E5C365]" />
                Qual é o seu faturamento médio mensal estimado?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Até R$ 10.000 / mês', sub: 'Início de operação ou MEI' },
                  { label: 'De R$ 10.000 a R$ 30.000 / mês', sub: 'Simples Nacional em expansão' },
                  { label: 'De R$ 30.000 a R$ 80.000 / mês', sub: 'Médio porte / Fator R estratégico' },
                  { label: 'Acima de R$ 80.000 / mês', sub: 'Alto faturamento / Lucro Presumido' }
                ].map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect('revenue', opt.label)}
                    className="p-4 rounded-xl bg-[#0E1834] border border-white/10 hover:border-[#D4AF37] hover:bg-[#162752] text-left transition-all cursor-pointer group"
                  >
                    <span className="font-bold text-white text-sm block group-hover:text-[#F3E5AB]">
                      {opt.label}
                    </span>
                    <span className="text-xs text-slate-400 mt-1 block">
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-[#E5C365]" />
                Qual é o seu principal objetivo ou maior dor hoje?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Pagar menos impostos legalmente', sub: 'Sinto que estou perdendo dinheiro todo mês' },
                  { label: 'Contador atual lento / não responde', sub: 'Demora dias para emitir guias ou tirar dúvidas' },
                  { label: 'Medo da Receita / Regularizar débitos', sub: 'Preciso de certidão negativa e zero riscos' },
                  { label: 'Terceirizar financeiro & BPO', sub: 'Quero focar em vendas e delegar contas' }
                ].map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect('mainChallenge', opt.label)}
                    className="p-4 rounded-xl bg-[#0E1834] border border-white/10 hover:border-[#D4AF37] hover:bg-[#162752] text-left transition-all cursor-pointer group"
                  >
                    <span className="font-bold text-white text-sm block group-hover:text-[#F3E5AB]">
                      {opt.label}
                    </span>
                    <span className="text-xs text-slate-400 mt-1 block">
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: RESULT & ACTION */}
          {step === 4 && (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              {(() => {
                const rec = getDiagnosticRecommendation();
                return (
                  <div>
                    {/* Recommendation Box */}
                    <div className="p-5 sm:p-6 rounded-xl bg-[#0C1733] border-2 border-[#D4AF37] shadow-lg">
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-lg bg-[#D4AF37]/20 text-[#E5C365] flex-shrink-0">
                          <Sparkles className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#E5C365]">
                            Diagnóstico Preliminar
                          </span>
                          <h4 className="text-lg font-black text-white mt-0.5">
                            {rec.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                            {rec.description}
                          </p>
                          <div className="mt-3 p-2.5 rounded-lg bg-[#14244D] border border-emerald-500/30 text-xs text-emerald-300 font-semibold flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            <span>{rec.action}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contact details to send via WhatsApp */}
                    <form onSubmit={sendToWhatsApp} className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            Seu Nome ou Nome da Empresa:
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Dr. Ricardo / Clínica Saúde"
                            value={answers.userName}
                            onChange={(e) => setAnswers({ ...answers, userName: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-[#0A1224] border border-white/20 text-white placeholder-slate-500 text-sm focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            Seu WhatsApp para contato:
                          </label>
                          <input
                            type="tel"
                            placeholder="Ex: (74) 99999-9999"
                            value={answers.userPhone}
                            onChange={(e) => setAnswers({ ...answers, userPhone: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl bg-[#0A1224] border border-white/20 text-white placeholder-slate-500 text-sm focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                        <button
                          type="submit"
                          className="w-full sm:flex-1 gold-gradient-btn py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>ENVIAR DIAGNÓSTICO DIRETO AO LÉO COSTA</span>
                        </button>

                        <button
                          type="button"
                          onClick={resetQuiz}
                          className="px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Refazer
                        </button>
                      </div>
                    </form>
                  </div>
                );
              })()}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
