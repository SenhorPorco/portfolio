import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';

export default function Pricing() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Revelação dos cards de preço
    const cards = containerRef.current.querySelectorAll('.pricing-card');
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  const handleContact = (planName) => {
    const message = encodeURIComponent(`Olá Maycon! Gostaria de fazer um orçamento para o plano: ${planName}.`);
    window.open(`https://wa.me/5500000000000?text=${message}`, '_blank');
  };

  return (
    <section 
      id="pricing"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 bg-[#0D0D12] px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Cabeçalho */}
        <div className="text-center mb-16 md:mb-20 select-none">
          <p className="font-mono-premium text-[11px] text-champagne uppercase tracking-[0.2em] font-bold mb-2">
            PLANOS E VALORES
          </p>
          <h2 className="font-sans-premium text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Comece Seu <span className="font-serif-premium text-champagne italic font-normal">Projeto</span>
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto mt-4 leading-relaxed">
            Selecione o plano ideal para a sua marca ou agende uma reunião para discutir um escopo personalizado.
          </p>
        </div>

        {/* Grade de Preços */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch">
          
          {/* Plano 1: Essencial */}
          <div className="pricing-card pricing-card-1 glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between h-full shadow-[0_15px_35px_rgba(0,0,0,0.4)]">
            <div>
              <div className="text-left mb-6">
                <span className="font-mono-premium text-[10px] text-white/40 uppercase font-bold tracking-widest block mb-2">
                  // Básico
                </span>
                <h3 className="font-sans-premium text-lg font-bold text-white uppercase tracking-wider">
                  Essencial
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white">R$</span>
                  <span className="text-4xl font-extrabold text-white">1.490</span>
                  <span className="text-xs text-white/50 font-medium font-sans-premium ml-1">/projeto</span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/10 my-6" />

              {/* Lista de Features */}
              <ul className="space-y-4 text-left mb-8">
                {['1 Landing Page Completa', 'Design 100% Responsivo', 'Foco em UX (Usabilidade)', 'Integração com WhatsApp / E-mail', 'Configuração de SEO Básico', 'Entrega em 7 dias úteis'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70 text-xs md:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-champagne/60 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleContact('Essencial')}
              className="magnetic-btn w-full py-3.5 rounded-full border border-champagne/20 text-champagne hover:bg-champagne/10 text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
            >
              Escolher Essencial
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Plano 2: Performance (Destaque) */}
          <div className="pricing-card pricing-card-2 p-8 rounded-[2.5rem] bg-champagne/10 border-2 border-champagne flex flex-col justify-between h-full shadow-[0_20px_45px_rgba(201,168,76,0.15)] relative md:-translate-y-4 md:scale-[1.03]">
            {/* Tag Recomendado */}
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-champagne text-obsidiana text-[9px] font-mono-premium font-bold tracking-widest uppercase shadow-md">
              Mais Solicitado
            </span>

            <div>
              <div className="text-left mb-6">
                <span className="font-mono-premium text-[10px] text-champagne uppercase font-bold tracking-widest block mb-2">
                  // Otimizado
                </span>
                <h3 className="font-sans-premium text-lg font-bold text-white uppercase tracking-wider">
                  Performance
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white">R$</span>
                  <span className="text-5xl font-extrabold text-white">2.890</span>
                  <span className="text-xs text-white/50 font-medium font-sans-premium ml-1">/projeto</span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-champagne/20 my-6" />

              {/* Lista de Features */}
              <ul className="space-y-4 text-left mb-8">
                {['Design Cinematográfico Exclusivo', 'Animações GSAP Fluidas', 'Estruturação Focada em CRO', 'Integração com Analytics / Pixel', 'Otimização de Velocidade Ultra-Rápida', 'Suporte Técnico por 30 dias', 'Entrega em 12 dias úteis'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/95 text-xs md:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-champagne flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleContact('Performance')}
              className="magnetic-btn w-full py-4 rounded-full bg-champagne text-obsidiana hover:bg-white text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(201,168,76,0.3)]"
            >
              Iniciar Performance
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Plano 3: Enterprise */}
          <div className="pricing-card pricing-card-3 glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between h-full shadow-[0_15px_35px_rgba(0,0,0,0.4)]">
            <div>
              <div className="text-left mb-6">
                <span className="font-mono-premium text-[10px] text-white/40 uppercase font-bold tracking-widest block mb-2">
                  // Sob Medida
                </span>
                <h3 className="font-sans-premium text-lg font-bold text-white uppercase tracking-wider">
                  Enterprise
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">Sob Consulta</span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/10 my-6" />

              {/* Lista de Features */}
              <ul className="space-y-4 text-left mb-8">
                {['Múltiplas Landing Pages (Funil)', 'Copywriting e Storytelling Profissional', 'Integração de Sistemas complexos', 'Testes A/B e Otimização Mensal', 'Consultoria em Funil de Vendas', 'SLA de Suporte Dedicado'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70 text-xs md:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-champagne/60 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleContact('Enterprise')}
              className="magnetic-btn w-full py-3.5 rounded-full border border-champagne/20 text-champagne hover:bg-champagne/10 text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
            >
              Falar com Maycon
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
