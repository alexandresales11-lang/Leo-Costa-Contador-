import React from 'react';
import { DollarSign, Building, ShieldCheck, Clock } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const stats = [
    {
      value: "+R$ 2.4M",
      label: "Em impostos economizados",
      sub: "Redução legal e recuperação tributária",
      icon: DollarSign,
      color: "text-[#E5C365]"
    },
    {
      value: "+180",
      label: "Empresas e CNPJs Atendidos",
      sub: "Em diversos estados do Brasil",
      icon: Building,
      color: "text-blue-400"
    },
    {
      value: "100%",
      label: "Conformidade e Zero Multas",
      sub: "Auditoria fiscal rigorosa e pontual",
      icon: ShieldCheck,
      color: "text-emerald-400"
    },
    {
      value: "15 min",
      label: "Tempo Médio de Atendimento",
      sub: "Suporte humano direto no WhatsApp",
      icon: Clock,
      color: "text-amber-400"
    }
  ];

  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-gradient-to-b from-[#111F3F] to-[#0A1329] border border-[#D4AF37]/30 shadow-xl flex items-center gap-4 hover:border-[#D4AF37]/60 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-[#1A2E5A]/60 border border-white/5 flex-shrink-0 group-hover:scale-110 transition-transform">
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs font-bold text-[#F3E5AB] uppercase tracking-wide">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-400 font-light mt-0.5">
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
