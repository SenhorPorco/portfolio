import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const ctaRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Efeito sutil de zoom no background ao carregar
    gsap.fromTo(bgRef.current, 
      { scale: 1.15, opacity: 0 },
      { scale: 1.0, opacity: 0.6, duration: 2.2, ease: 'power3.out' }
    );

    // Timeline para animações do texto e CTA
    const tl = gsap.timeline();
    tl.fromTo(text1Ref.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: 'power4.out', delay: 0.4 }
    );
    tl.fromTo(text2Ref.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' },
      '-=0.7'
    );
    tl.fromTo(ctaRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );
  }, []);

  const scrollToProjects = () => {
    const showCase = document.getElementById('showcase');
    if (showCase) {
      showCase.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen bg-obsidiana flex items-end justify-start overflow-hidden px-6 md:px-16 pb-20 md:pb-28"
    >
      {/* Background Image with Dark Golden Luxe Texture */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop')`,
        }}
      />
      
      {/* Deep Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidiana via-obsidiana/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidiana/80 via-transparent to-transparent pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl text-left select-none">
        <div ref={text1Ref} className="overflow-hidden">
          <p className="font-mono-premium text-xs md:text-sm text-champagne uppercase tracking-[0.25em] mb-4 font-bold">
            TECNOLOGIA CRIATIVA • DESIGN AUTORAL
          </p>
        </div>
        
        <h1 className="font-sans-premium text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          <div ref={text1Ref} className="block text-white/95">
            O design cinematográfico encontra a
          </div>
          <div ref={text2Ref} className="block font-serif-premium text-champagne text-5xl md:text-8xl mt-2 italic font-normal">
            Alta Performance.
          </div>
        </h1>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-10">
          <button 
            onClick={scrollToProjects}
            className="magnetic-btn px-8 py-4 bg-champagne hover:bg-white text-obsidiana font-bold uppercase tracking-wider text-xs rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(201,168,76,0.3)] hover:shadow-[0_4px_25px_rgba(255,255,255,0.4)]"
          >
            Explorar Projetos
          </button>
          
          <button 
            onClick={scrollToProjects}
            className="group hover-lift flex items-center gap-3 text-white/70 hover:text-champagne font-mono-premium text-xs tracking-wider uppercase transition-all duration-300"
          >
            <span>Ver Coleção</span>
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-champagne/40 transition-all">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </button>
        </div>
      </div>

      {/* Detail Accent Line */}
      <div className="absolute bottom-0 right-16 w-[1px] h-32 bg-gradient-to-t from-champagne/40 to-transparent hidden md:block" />
    </section>
  );
}
