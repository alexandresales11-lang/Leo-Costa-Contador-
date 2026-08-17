import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Send, 
  User, 
  Phone, 
  Building, 
  DollarSign, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { BRAND_CONFIG, SERVICES_LIST } from '../data';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Planejamento Tributário & Redução de Impostos',
    monthlyRevenue: 'De R$ 20.000 a R$ 50.000',
    preferredTime: 'Manhã (08h às 12h)'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `*SOLICITAÇÃO DE CONSULTORIA GRATUITA - LEONARDO CONTABILIDADE*\n` +
      `👤 *Nome:* ${formData.name}\n` +
      `📱 *WhatsApp:* ${formData.phone}\n` +
      `✉️ *E-mail:* ${formData.email || 'Não informado'}\n` +
      `🛠️ *Interesse:* ${formData.service}\n` +
      `💰 *Faturamento:* ${formData.monthlyRevenue}\n` +
      `⏰ *Melhor Horário:* ${formData.preferredTime}\n\n` +
      `Olá Léo Costa, preenchi o formulário no site e gostaria de confirmar o agendamento da minha consultoria estratégica gratuita!`;

    const url = `https://wa.me/${BRAND_CONFIG.rawPhone}?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      window.open(url, '_blank');
      onClose();
      setSubmitted(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#132247] via-[#0E1A38] to-[#070E22] border-2 border-[#D4AF37] p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2E5A] border border-[#D4AF37]/40 text-[#E5C365] text-xs font-bold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" />
            Atendimento Personalizado
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white font-heading">
            Agendar <span className="gold-gradient-text">Consultoria Gratuita</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            20 minutos de diagnóstico sem custo com o especialista <strong>Léo Costa</strong>.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-in zoom-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white font-serif">Redirecionando para o WhatsApp...</h4>
            <p className="text-xs text-slate-300">
              Sua mensagem está sendo preparada com todos os dados. Em instantes o Léo Costa vai te atender!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                Seu Nome Completo: *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Ex: Dr. Marcelo Ramos"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#D4AF37]"
                />
                <User className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  WhatsApp com DDD: *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="(74) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Phone className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  E-mail: (Opcional)
                </label>
                <input
                  type="email"
                  placeholder="seuemail@empresa.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                Serviço de Maior Interesse:
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
              >
                {SERVICES_LIST.map((s) => (
                  <option key={s.id} value={s.title} className="bg-[#080F21] text-white">
                    {s.title}
                  </option>
                ))}
                <option value="Troca de Contador Sem Burocracia" className="bg-[#080F21] text-white">
                  Troca de Contador Sem Burocracia
                </option>
                <option value="Abertura de Nova Empresa (Grátis)" className="bg-[#080F21] text-white">
                  Abertura de Nova Empresa (Grátis)
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Faturamento Mensal:
                </label>
                <select
                  value={formData.monthlyRevenue}
                  onChange={(e) => setFormData({ ...formData, monthlyRevenue: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Até R$ 10.000 / mês" className="bg-[#080F21]">Até R$ 10.000 / mês</option>
                  <option value="De R$ 10.000 a R$ 30.000" className="bg-[#080F21]">De R$ 10.000 a R$ 30.000</option>
                  <option value="De R$ 30.000 a R$ 80.000" className="bg-[#080F21]">De R$ 30.000 a R$ 80.000</option>
                  <option value="Acima de R$ 80.000 / mês" className="bg-[#080F21]">Acima de R$ 80.000 / mês</option>
                  <option value="Ainda não faturei (Novo CNPJ)" className="bg-[#080F21]">Novo CNPJ (Zero)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Melhor Período:
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#080F21] border border-white/20 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Manhã (08h às 12h)" className="bg-[#080F21]">Manhã (08h às 12h)</option>
                  <option value="Tarde (13h às 18h)" className="bg-[#080F21]">Tarde (13h às 18h)</option>
                  <option value="Qualquer Horário" className="bg-[#080F21]">Qualquer Horário</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                id="modal-submit-btn"
                className="w-full gold-gradient-btn py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>CONFIRMAR AGENDAMENTO NO WHATSAPP</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Seus dados estão protegidos sob sigilo contábil e LGPD.</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
