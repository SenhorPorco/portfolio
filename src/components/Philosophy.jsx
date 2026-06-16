import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Philosophy() {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    // Efeito Parallax no Background com ScrollTrigger
    gsap.fromTo(bgRef.current,
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Revelação dos Textos
    gsap.fromTo(text1Ref.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 0.6,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: text1Ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo(text2Ref.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: text2Ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section 
      id="philosophy"
      ref={containerRef}
      className="relative w-full py-32 md:py-48 bg-obsidiana flex items-center justify-center overflow-hidden px-6 md:px-16 border-t border-white/5"
    >
      {/* Parallax Background Texture */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-20"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1920&auto=format&fit=crop')`,
        }}
      />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidiana via-transparent to-obsidiana pointer-events-none" />

      {/* Manifesto Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center select-none space-y-8">
        
        {/* Declaração de Contraste 1 */}
        <p 
          ref={text1Ref}
          className="font-sans-premium text-base md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
        >
          A maioria do desenvolvimento foca em: templates de baixa qualidade, genéricos e rápidos.
        </p>

        {/* Linha separadora discreta */}
        <div className="w-12 h-[1px] bg-champagne/30 mx-auto my-6" />

        {/* Declaração de Contraste 2 */}
        <h3 
          ref={text2Ref}
          className="font-sans-premium text-3xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
        >
          Nós focamos em: <br />
          <span className="font-serif-premium text-champagne italic font-normal text-4xl md:text-7xl block mt-4">
            experiências digitais autorais, fluidas e inesquecíveis.
          </span>
        </h3>

      </div>
    </section>
  );
}
