import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Instagram, 
  Mic, 
  TrendingUp, 
  Star, 
  Play, 
  Pause, 
  CheckCheck, 
  Heart, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  Volume2,
  PhoneCall,
  Award
} from 'lucide-react';
import { TESTIMONIALS_DATA, BRAND_CONFIG } from '../data';
import { TestimonialItem } from '../types';

export const SocialProofHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'whatsapp' | 'direct' | 'audio' | 'case'>('all');
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<{ [key: string]: number }>({});
  const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});

  const timerRef = useRef<number | null>(null);

  const toggleAudio = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setPlayingAudioId(id);
      if (timerRef.current) clearInterval(timerRef.current);
      
      // Simulate audio playing progress
      timerRef.current = window.setInterval(() => {
        setAudioProgress((prev) => {
          const current = prev[id] || 0;
          if (current >= 100) {
            setPlayingAudioId(null);
            if (timerRef.current) clearInterval(timerRef.current);
            return { ...prev, [id]: 0 };
          }
          return { ...prev, [id]: current + 5 };
        });
      }, 300);
    }
  };

  const toggleLike = (id: string) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const filteredItems = TESTIMONIALS_DATA.filter(item => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="resultados" className="py-20 bg-[#060B19] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#1E3A8A]/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#122044] border border-[#D4AF37]/30 text-[#E5C365] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Resultados Comprovados
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading">
            O Que Dizem Quem Já <span className="gold-gradient-text">Economizou Conosco</span>
          </h2>
          <p className="text-slate-300 mt-3 text-base md:text-lg">
            Veja conversas reais, áudios de WhatsApp e mensagens de empresários que transformaram sua gestão fiscal com o Léo Costa.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'all'
                  ? 'gold-gradient-btn text-black shadow-lg'
                  : 'bg-[#101B38] text-slate-300 border border-white/10 hover:border-[#D4AF37]/40'
              }`}
            >
              <span>Todos os Resultados</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/20">{TESTIMONIALS_DATA.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'whatsapp'
                  ? 'bg-emerald-600 text-white shadow-lg border border-emerald-400'
                  : 'bg-[#101B38] text-slate-300 border border-white/10 hover:border-emerald-500/40'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Prints de WhatsApp</span>
            </button>

            <button
              onClick={() => setActiveTab('direct')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'direct'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-[#101B38] text-slate-300 border border-white/10 hover:border-pink-500/40'
              }`}
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Direct do Instagram</span>
            </button>

            <button
              onClick={() => setActiveTab('audio')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'audio'
                  ? 'bg-amber-600 text-white shadow-lg border border-amber-400'
                  : 'bg-[#101B38] text-slate-300 border border-white/10 hover:border-amber-500/40'
              }`}
            >
              <Mic className="w-4 h-4 text-amber-400" />
              <span>Áudios de Clientes</span>
            </button>

            <button
              onClick={() => setActiveTab('case')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'case'
                  ? 'bg-blue-600 text-white shadow-lg border border-blue-400'
                  : 'bg-[#101B38] text-slate-300 border border-white/10 hover:border-blue-500/40'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span>Cases de Economia</span>
            </button>
          </div>
        </div>

        {/* Testimonials Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isPlaying = playingAudioId === item.id;
            const progress = audioProgress[item.id] || 0;
            const isLiked = likedPosts[item.id] || false;

            // RENDER: Audio Testimonial Card
            if (item.category === 'audio') {
              return (
                <div 
                  key={item.id}
                  className="p-6 rounded-2xl bg-gradient-to-b from-[#132247] to-[#0A1329] border-2 border-amber-500/40 shadow-xl flex flex-col justify-between hover:border-amber-400 transition-all duration-300 relative group"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
                        <Mic className="w-4 h-4" />
                      </span>
                      <span className="text-amber-300 font-bold uppercase tracking-wider">Áudio de WhatsApp</span>
                    </div>
                    <span className="text-slate-400 text-[11px]">{item.date}</span>
                  </div>

                  <div className="my-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-[#D4AF37] flex items-center justify-center text-black font-black text-sm shadow-md">
                        {item.clientName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                          {item.clientName}
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        </h4>
                        <p className="text-xs text-slate-300">{item.role} • {item.businessType}</p>
                      </div>
                    </div>

                    {/* Audio Player Component */}
                    <div className="p-3.5 rounded-xl bg-[#091124] border border-amber-500/30">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleAudio(item.id)}
                          type="button"
                          className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-[#D4AF37] hover:scale-105 text-black flex items-center justify-center shadow-lg transition-transform cursor-pointer flex-shrink-0"
                          aria-label={isPlaying ? "Pausar áudio" : "Tocar áudio"}
                        >
                          {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                        </button>

                        <div className="flex-1">
                          {/* Animated sound bars */}
                          <div className="flex items-center gap-1 h-7">
                            {[40, 70, 90, 60, 100, 45, 80, 65, 95, 50, 75, 85, 40, 60, 90, 70].map((h, i) => {
                              const isActive = (i / 16) * 100 <= progress;
                              return (
                                <div
                                  key={i}
                                  className={`flex-1 rounded-full transition-all duration-200 ${
                                    isActive ? 'bg-[#D4AF37]' : 'bg-slate-700'
                                  }`}
                                  style={{
                                    height: isPlaying ? `${Math.max(20, (h * (Math.sin(Date.now() / 200 + i) + 1.2)) / 2)}%` : `${h}%`
                                  }}
                                ></div>
                              );
                            })}
                          </div>
                          
                          <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                            <span className={isPlaying ? 'text-[#E5C365] font-bold' : ''}>
                              {isPlaying ? `0:${Math.floor((progress / 100) * 48).toString().padStart(2, '0')}` : '0:00'}
                            </span>
                            <span>{item.audioDuration || '0:48'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 italic mt-3 bg-white/5 p-2.5 rounded-lg border border-white/5">
                      "{item.content}"
                    </p>
                  </div>

                  {item.savedAmount && (
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">Resultado alcançado:</span>
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                        {item.savedAmount}
                      </span>
                    </div>
                  )}
                </div>
              );
            }

            // RENDER: WhatsApp Print Card
            if (item.category === 'whatsapp') {
              return (
                <div 
                  key={item.id}
                  className="p-5 rounded-2xl bg-[#0B1424] border-2 border-emerald-500/30 shadow-xl flex flex-col justify-between hover:border-emerald-400 transition-all duration-300"
                >
                  {/* Top Bar simulating WhatsApp Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs bg-[#0F2236]/60 -m-5 mb-4 p-4 rounded-t-2xl">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                        {item.clientName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white flex items-center gap-1">
                          {item.clientName}
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-normal">Cliente</span>
                        </div>
                        <span className="text-[10px] text-emerald-400">online</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400">{item.date}</span>
                  </div>

                  {/* Chat Bubble View */}
                  <div className="my-2 space-y-2">
                    <div className="p-3.5 rounded-xl rounded-tl-none bg-[#112D32] border border-emerald-500/30 text-slate-100 text-xs sm:text-sm leading-relaxed shadow-sm">
                      <p>{item.content}</p>
                      <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-300/70 mt-1.5">
                        <span>16:42</span>
                        <CheckCheck className="w-3.5 h-3.5 text-sky-400" />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#0F1C36] border border-white/5 text-[11px] text-slate-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                      <span><strong>Destaque:</strong> {item.highlight}</span>
                    </div>
                  </div>

                  {/* Footer Meta */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{item.businessType}</span>
                    {item.savedAmount ? (
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40">
                        {item.savedAmount}
                      </span>
                    ) : (
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            // RENDER: Direct Instagram Card
            if (item.category === 'direct') {
              return (
                <div 
                  key={item.id}
                  className="p-5 rounded-2xl bg-gradient-to-b from-[#18112E] to-[#0A0D1E] border-2 border-pink-500/30 shadow-xl flex flex-col justify-between hover:border-pink-400 transition-all duration-300"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <div className="flex items-center gap-2">
                      <Instagram className="w-4 h-4 text-pink-400" />
                      <span className="font-bold text-pink-300">Direct Instagram</span>
                    </div>
                    <span className="text-slate-400 text-[11px]">@{BRAND_CONFIG.instagram}</span>
                  </div>

                  <div className="my-4">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                        <div className="w-full h-full rounded-full bg-[#0E1528] flex items-center justify-center text-white text-xs font-bold">
                          {item.clientName.charAt(0)}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs">{item.clientName}</h4>
                        <p className="text-[11px] text-slate-400">{item.role}</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#20153B] border border-pink-500/20 text-slate-200 text-xs sm:text-sm leading-relaxed relative">
                      <p>{item.content}</p>
                      <button 
                        onClick={() => toggleLike(item.id)}
                        className={`absolute -bottom-2.5 right-3 p-1 rounded-full border text-[10px] flex items-center gap-1 transition-all cursor-pointer ${
                          isLiked 
                            ? 'bg-pink-600 text-white border-pink-400 scale-110' 
                            : 'bg-[#150F26] text-pink-300 border-pink-500/40 hover:bg-pink-900/50'
                        }`}
                      >
                        <Heart className={`w-3 h-3 ${isLiked ? 'fill-white' : ''}`} />
                        <span>{isLiked ? 1 : 'Curtir'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{item.businessType}</span>
                    {item.savedAmount && (
                      <span className="text-pink-300 font-bold text-xs bg-pink-950/60 px-2 py-0.5 rounded border border-pink-500/30">
                        {item.savedAmount}
                      </span>
                    )}
                  </div>
                </div>
              );
            }

            // RENDER: Case Study Card
            return (
              <div 
                key={item.id}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#132247] to-[#0A1329] border-2 border-[#D4AF37]/40 shadow-xl flex flex-col justify-between hover:border-[#D4AF37] transition-all duration-300"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-1.5 text-[#E5C365] font-bold uppercase tracking-wider">
                    <Award className="w-4 h-4 text-[#D4AF37]" />
                    Case de Sucesso
                  </div>
                  <span className="text-slate-400 text-[11px]">{item.date}</span>
                </div>

                <div className="my-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-[#1E3260] border border-[#D4AF37]/40 flex items-center justify-center text-xl">
                      🏢
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.clientName}</h4>
                      <p className="text-xs text-slate-300">{item.businessType}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#091329] border border-[#D4AF37]/30 my-3">
                    <span className="text-xs font-bold text-[#F3E5AB] block mb-1">
                      {item.highlight}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Impacto no Caixa:</span>
                  <span className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#D4AF37]/20 to-emerald-500/20 text-[#F3E5AB] text-xs font-black border border-[#D4AF37]/50">
                    {item.savedAmount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Social Proof Action CTA */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-gradient-to-r from-[#0E1A38] via-[#14264F] to-[#0E1A38] border border-[#D4AF37]/30 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="text-lg font-bold text-white font-serif">
              Quer ver sua empresa com esses mesmos resultados?
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Faça como mais de 180 empresários. Solicite um diagnóstico tributário sem compromisso.
            </p>
          </div>
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient-btn px-6 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap shadow-lg flex-shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>FALAR DIRETO COM O LÉO</span>
          </a>
        </div>

      </div>
    </section>
  );
};
