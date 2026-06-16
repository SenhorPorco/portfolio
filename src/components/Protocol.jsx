import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Protocol() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    // Registrando plugin
    gsap.registerPlugin(ScrollTrigger);

    const cards = [card1Ref.current, card2Ref.current, card3Ref.current];

    // Configuração inicial: Card 1 visível, Card 2 e 3 posicionados abaixo e invisíveis
    gsap.set(cards[1], { yPercent: 120, scale: 0.9, opacity: 0 });
    gsap.set(cards[2], { yPercent: 120, scale: 0.9, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0,
        pin: pinRef.current,
        invalidateOnRefresh: true
      }
    });

    // Animação Card 1 para Card 2
    tl.to(cards[0], {
      scale: 0.9,
      opacity: 0.5,
      filter: 'blur(10px)',
      duration: 1.0
    }, 'card1_to_card2');

    tl.to(cards[1], {
      yPercent: 0,
      scale: 1.0,
      opacity: 1,
      duration: 1.0
    }, 'card1_to_card2');

    // Animação Card 2 para Card 3
    tl.to(cards[1], {
      scale: 0.9,
      opacity: 0.5,
      filter: 'blur(10px)',
      duration: 1.0
    }, 'card2_to_card3');

    tl.to(cards[0], {
      scale: 0.85,
      opacity: 0.2,
      duration: 1.0
    }, 'card2_to_card3');

    tl.to(cards[2], {
      yPercent: 0,
      scale: 1.0,
      opacity: 1,
      duration: 1.0
    }, 'card2_to_card3');

  }, []);

  return (
    <section 
      id="protocol" 
      ref={sectionRef} 
      className="relative w-full h-[300vh] bg-[#0D0D12]"
    >
      {/* Wrapper Fixo do Pino */}
      <div 
        ref={pinRef} 
        className="w-full h-screen flex flex-col justify-center items-center overflow-hidden px-4 md:px-6"
      >
        
        {/* Cabeçalho Fixo sobre a seção sticky */}
        <div className="absolute top-20 text-center z-10 select-none">
          <p className="font-mono-premium text-[11px] text-champagne uppercase tracking-[0.2em] font-bold mb-2">
            METODOLOGIA DE TRABALHO
          </p>
          <h2 className="font-sans-premium text-2xl md:text-4xl font-extrabold text-white">
            O Protocolo de <span className="font-serif-premium text-champagne italic font-normal">Execução</span>
          </h2>
        </div>

        {/* Container dos Cards */}
        <div className="relative w-full max-w-4xl h-[60vh] md:h-[55vh] flex items-center justify-center mt-12">
          
          {/* CARD 1: Concepção & Wireframing */}
          <div 
            ref={card1Ref}
            className="absolute w-full h-full glass-panel rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
          >
            <div className="flex-1 text-left space-y-4">
              <span className="font-mono-premium text-xs text-champagne font-bold tracking-widest uppercase block">// PASSO 01</span>
              <h3 className="font-sans-premium text-xl md:text-3xl font-extrabold text-white uppercase tracking-wide">
                Concepção & Wireframing
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Estudamos a psicologia de compra do público-alvo, modelamos o fluxo de decisão do usuário e criamos a estrutura com foco absoluto em conversão (CRO).
              </p>
            </div>
            
            {/* SVG Animação 1: Círculos Concêntricos Girando */}
            <div className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full" viewBox="0 0 200 200">
                {/* Círculo Externo */}
                <circle 
                  cx="100" cy="100" r="80" 
                  stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 8" 
                  fill="none" className="origin-center animate-[spin_30s_linear_infinite]" 
                />
                {/* Círculo Intermediário */}
                <circle 
                  cx="100" cy="100" r="55" 
                  stroke="#FAF8F5" strokeWidth="1" strokeDasharray="4 6" opacity="0.5"
                  fill="none" className="origin-center animate-[spin_20s_linear_infinite_reverse]" 
                />
                {/* Círculo Interno */}
                <circle 
                  cx="100" cy="100" r="30" 
                  stroke="#C9A84C" strokeWidth="2" strokeDasharray="8 4"
                  fill="none" className="origin-center animate-[spin_10s_linear_infinite]" 
                />
                <circle cx="100" cy="100" r="6" fill="#C9A84C" />
              </svg>
            </div>
          </div>

          {/* CARD 2: Desenvolvimento de Alta Fidelidade */}
          <div 
            ref={card2Ref}
            className="absolute w-full h-full glass-panel rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
          >
            <div className="flex-1 text-left space-y-4">
              <span className="font-mono-premium text-xs text-champagne font-bold tracking-widest uppercase block">// PASSO 02</span>
              <h3 className="font-sans-premium text-xl md:text-3xl font-extrabold text-white uppercase tracking-wide">
                Código de Alta Fidelidade
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Transformação fiel do design em código limpo, otimizado e responsivo. Integração perfeita com frameworks modernos como React e Tailwind CSS.
              </p>
            </div>
            
            {/* SVG Animação 2: Linha de Escaneamento Laser */}
            <div className="w-40 h-40 md:w-56 md:h-56 relative border border-white/5 rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center flex-shrink-0">
              {/* Grade de Pontos */}
              <svg className="w-full h-full opacity-30" viewBox="0 0 100 100">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="5" cy="5" r="1" fill="#FAF8F5" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
              {/* Linha de Scanner Laser */}
              <div className="absolute left-0 w-full h-[2px] bg-champagne shadow-[0_0_8px_#C9A84C] animate-[bounce_3.5s_ease-in-out_infinite]" />
            </div>
          </div>

          {/* CARD 3: Otimização & Lançamento */}
          <div 
            ref={card3Ref}
            className="absolute w-full h-full glass-panel rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
          >
            <div className="flex-1 text-left space-y-4">
              <span className="font-mono-premium text-xs text-champagne font-bold tracking-widest uppercase block">// PASSO 03</span>
              <h3 className="font-sans-premium text-xl md:text-3xl font-extrabold text-white uppercase tracking-wide">
                Otimização & Performance
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Testes severos de carregamento em múltiplos dispositivos, refatoração de assets para SEO de ponta e conexão das ferramentas de análise.
              </p>
            </div>
            
            {/* SVG Animação 3: Linha EKG Pulsante */}
            <div className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-32" viewBox="0 0 300 100">
                <path
                  d="M0,50 L50,50 L65,25 L75,75 L85,40 L95,60 L105,50 L150,50 L165,10 L180,90 L195,35 L210,65 L225,50 L300,50"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ekg-line"
                />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
