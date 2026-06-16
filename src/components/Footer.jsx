import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#07070a] text-white/60 pt-20 pb-10 px-6 md:px-16 rounded-t-[4rem] border-t border-white/5 select-none">
      
      {/* Botão Flutuante Voltar ao Topo */}
      <button 
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-champagne text-obsidiana flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg hover:scale-105"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-16 border-b border-white/5 text-left">
        
        {/* Coluna 1: Nome da Marca & Slogan */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 font-sans-premium text-lg font-bold text-white tracking-tight">
            <span>MAYCON LIMA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-champagne"></span>
          </div>
          <p className="text-white/40 text-xs md:text-sm leading-relaxed max-w-sm">
            Construindo landing pages cinematográficas e de alta fidelidade que transformam visualizações em clientes qualificados.
          </p>
        </div>

        {/* Coluna 2: Navegação */}
        <div className="space-y-4">
          <h4 className="font-sans-premium text-xs text-white uppercase font-bold tracking-widest">// SEÇÕES</h4>
          <ul className="space-y-2 text-xs md:text-sm">
            <li><a href="#showcase" className="hover:text-champagne transition-colors">Projetos</a></li>
            <li><a href="#features" className="hover:text-champagne transition-colors">Diferenciais</a></li>
            <li><a href="#philosophy" className="hover:text-champagne transition-colors">Manifesto</a></li>
            <li><a href="#protocol" className="hover:text-champagne transition-colors">Processo</a></li>
          </ul>
        </div>

      </div>

      {/* Linha Final de Status e Copy */}
      <div className="max-w-5xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        
        {/* Status Operacional Pulsante */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-4 py-2 rounded-full font-mono-premium text-[10px] text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="uppercase tracking-wider">SYSTEM OPERATIONAL</span>
        </div>

        {/* Copy */}
        <div className="text-white/30 font-mono-premium">
          &copy; {currentYear} Maycon Lima. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}
