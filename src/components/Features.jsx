import React, { useEffect, useState, useRef } from 'react';
import { Terminal, Calendar, Sparkles, Code, Cpu } from 'lucide-react';
import { gsap } from 'gsap';

// --- CARD 1: Diagnostic Shuffler ---
function DiagnosticShuffler() {
  const [items, setItems] = useState([
    { id: 1, title: "ScrollTrigger Cinema", desc: "Animações coordenadas de forma milimétrica com a rolagem do usuário." },
    { id: 2, title: "Interações Magnéticas", desc: "Botões e elementos que respondem ao ponteiro com peso e física real." },
    { id: 3, title: "Micro-Transições", desc: "Feedback visual imediato a cada hover, clique e transição de tela." }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prevItems => {
        const next = [...prevItems];
        const last = next.pop();
        next.unshift(last);
        return next;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-60 w-full flex items-center justify-center overflow-hidden">
      {items.map((item, index) => {
        // Estilo baseado na profundidade (index no array ordenado)
        const scale = 1 - index * 0.08;
        const translateY = index * 24;
        const opacity = 1 - index * 0.35;
        const zIndex = 10 - index;

        return (
          <div
            key={item.id}
            className="absolute w-full max-w-[320px] p-5 rounded-2xl bg-obsidiana/90 border border-champagne/20 shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-700"
            style={{
              transform: `translateY(${translateY}px) scale(${scale})`,
              opacity: opacity,
              zIndex: zIndex,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-champagne"></span>
              <h4 className="font-sans-premium text-sm font-bold text-white uppercase tracking-wider">{item.title}</h4>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

// --- CARD 2: Telemetry Typewriter ---
function TelemetryTypewriter() {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  
  const phrases = [
    '// Verificando alinhamento de subpixels... OK',
    '// Validando proporções de tela e margens... 1:1',
    '// Otimizando renderização HSL e sombras...',
    '// Garantindo build livre de erros de lints...',
    '// Estrutura atômica de componentes validada.'
  ];

  useEffect(() => {
    let timer;
    const currentPhrase = phrases[phraseIndex];
    
    if (charIndex < currentPhrase.length) {
      timer = setTimeout(() => {
        setText(prev => prev + currentPhrase[charIndex]);
        setCharIndex(prev => prev + 1);
      }, 50);
    } else {
      // Espera antes de ir para a próxima frase
      timer = setTimeout(() => {
        setText('');
        setCharIndex(0);
        setPhraseIndex(prev => (prev + 1) % phrases.length);
      }, 2500);
    }

    return () => clearTimeout(timer);
  }, [charIndex, phraseIndex]);

  return (
    <div className="w-full p-4 rounded-xl bg-black/60 border border-white/5 font-mono-premium text-xs text-left h-48 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 select-none">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-champagne" />
          <span className="text-white/70 font-semibold tracking-wider uppercase text-[10px]">Pixel_Telemetry.sys</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
          <span className="text-[10px] text-green-500 font-bold">LIVE FEED</span>
        </div>
      </div>
      
      <div className="flex-1 text-[11px] leading-relaxed text-white/90 overflow-y-auto space-y-1">
        <div className="text-white/40">// Telemetry terminal online...</div>
        <div className="text-champagne/90">{text}<span className="w-1 h-3.5 bg-champagne inline-block ml-1 animate-pulse"></span></div>
      </div>
      
      <div className="text-[9px] text-white/30 text-right mt-2 pt-1 border-t border-white/5 uppercase">
        Verificação 1:1 Realizada com Sucesso
      </div>
    </div>
  );
}

// --- CARD 3: Cursor Protocol Scheduler ---
function CursorProtocolScheduler() {
  const [activeDay, setActiveDay] = useState(null);
  const [saveStatus, setSaveStatus] = useState('Salvar');
  const cursorRef = useRef(null);
  const calendarRef = useRef(null);

  useEffect(() => {
    const runAnimation = () => {
      if (!cursorRef.current || !calendarRef.current) return;
      
      const dayElement = calendarRef.current.querySelector('[data-day="4"]'); // Quarta-feira
      const saveBtn = calendarRef.current.querySelector('#save-btn');
      
      if (!dayElement || !saveBtn) return;

      const rectDay = dayElement.getBoundingClientRect();
      const rectCal = calendarRef.current.getBoundingClientRect();
      const rectSave = saveBtn.getBoundingClientRect();

      // Posição inicial fora do calendário
      gsap.set(cursorRef.current, { x: -30, y: 150, opacity: 0 });

      const tl = gsap.timeline({ repeat: -1 });

      // 1. Cursor entra na tela
      tl.to(cursorRef.current, { opacity: 1, duration: 0.5 });
      
      // 2. Cursor move até o dia
      const targetX = rectDay.left - rectCal.left + rectDay.width / 2;
      const targetY = rectDay.top - rectCal.top + rectDay.height / 2;
      
      tl.to(cursorRef.current, { x: targetX, y: targetY, duration: 1.2, ease: 'power2.inOut' });
      
      // 3. Cursor clica (press visual)
      tl.to(cursorRef.current, { scale: 0.8, duration: 0.15 });
      tl.call(() => {
        setActiveDay(4); // ativa quarta
      });
      tl.to(cursorRef.current, { scale: 1.0, duration: 0.15 });
      
      // 4. Cursor move até o botão salvar
      const saveX = rectSave.left - rectCal.left + rectSave.width / 2;
      const saveY = rectSave.top - rectCal.top + rectSave.height / 2;
      
      tl.to(cursorRef.current, { x: saveX, y: saveY, duration: 1.0, ease: 'power2.inOut', delay: 0.5 });
      
      // 5. Clica em salvar
      tl.to(cursorRef.current, { scale: 0.8, duration: 0.15 });
      tl.call(() => {
        setSaveStatus('Sucesso!');
      });
      tl.to(cursorRef.current, { scale: 1.0, duration: 0.15 });
      
      // 6. Fade out do cursor
      tl.to(cursorRef.current, { opacity: 0, duration: 0.5, delay: 0.8 });
      tl.call(() => {
        // Reset estados
        setActiveDay(null);
        setSaveStatus('Salvar');
      });
      tl.delay(1.5);
    };

    const timer = setTimeout(runAnimation, 1000);
    return () => clearTimeout(timer);
  }, []);

  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <div ref={calendarRef} className="relative w-full p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col justify-between h-48 select-none overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 mb-2">
        <Calendar className="w-3.5 h-3.5 text-champagne" />
        <span className="text-white/70 font-semibold tracking-wider uppercase text-[10px]">Conversão / Call Scheduler</span>
      </div>

      {/* Grid de dias da semana */}
      <div className="grid grid-cols-7 gap-1.5 my-2">
        {days.map((day, idx) => (
          <div
            key={idx}
            data-day={idx}
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono-premium text-[11px] font-bold border transition-all duration-300 ${
              activeDay === idx 
                ? 'bg-champagne/20 border-champagne text-champagne scale-105 shadow-[0_0_12px_rgba(201,168,76,0.3)]'
                : 'border-white/5 bg-white/5 text-white/50'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Botão Salvar simulado */}
      <button
        id="save-btn"
        className={`w-full py-2 rounded-lg font-sans-premium font-bold text-xs uppercase tracking-wider border transition-all duration-300 ${
          saveStatus === 'Sucesso!'
            ? 'bg-green-500/20 border-green-500 text-green-400'
            : 'bg-champagne/10 border-champagne/20 text-champagne'
        }`}
      >
        {saveStatus}
      </button>

      {/* Cursor SVG Simulado */}
      <svg
        ref={cursorRef}
        className="absolute w-4 h-4 pointer-events-none z-30 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]"
        viewBox="0 0 24 24"
        fill="none"
        style={{ transformOrigin: 'top left' }}
      >
        <path
          d="M4 4L11 20L14 14L20 11L4 4Z"
          fill="#FAF8F5"
          stroke="#C9A84C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// --- CONTAINER PRINCIPAL DA SEÇÃO ---
export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Animação de entrada dos cards quando visíveis
    gsap.fromTo(sectionRef.current.querySelectorAll('.feature-card'),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section 
      id="features" 
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-obsidiana px-6 md:px-16"
    >
      <div className="max-w-5xl mx-auto">
        {/* Título da Seção */}
        <div className="text-center md:text-left mb-16 md:mb-20">
          <p className="font-mono-premium text-[11px] text-champagne uppercase tracking-[0.2em] font-bold mb-2">
            PROPOSTAS DE VALOR
          </p>
          <h2 className="font-sans-premium text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Engenharia de Interfaces <span className="font-serif-premium text-champagne italic font-normal">Premium</span>
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-xl mt-4 leading-relaxed">
            Unindo design de vanguarda e performance técnica implacável para capturar a atenção de clientes qualificados.
          </p>
        </div>

        {/* Grade de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          
          {/* Card 1 */}
          <div className="feature-card glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between h-[420px] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <Sparkles className="w-5 h-5 text-champagne" />
              </div>
              <h3 className="font-sans-premium text-lg font-bold text-white mb-2 uppercase tracking-wide">Design Cinematográfico</h3>
              <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-6">
                Animações com peso físico e transições intencionais. Menos ruído, mais impacto estético.
              </p>
            </div>
            <DiagnosticShuffler />
          </div>

          {/* Card 2 */}
          <div className="feature-card glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between h-[420px] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <Code className="w-5 h-5 text-champagne" />
              </div>
              <h3 className="font-sans-premium text-lg font-bold text-white mb-2 uppercase tracking-wide">Pixel Perfect 1:1</h3>
              <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-6">
                Construção cirúrgica de layout seguindo à risca as proporções de design e responsividade sem falhas.
              </p>
            </div>
            <TelemetryTypewriter />
          </div>

          {/* Card 3 */}
          <div className="feature-card glass-panel p-8 rounded-[2.5rem] flex flex-col justify-between h-[420px] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <Cpu className="w-5 h-5 text-champagne" />
              </div>
              <h3 className="font-sans-premium text-lg font-bold text-white mb-2 uppercase tracking-wide">Foco em Conversão (CRO)</h3>
              <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-6">
                Fluxos estruturados para guiar o olhar e a ação dos usuários. Otimização técnica focada em vendas.
              </p>
            </div>
            <CursorProtocolScheduler />
          </div>

        </div>
      </div>
    </section>
  );
}
