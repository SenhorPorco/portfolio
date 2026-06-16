import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 rounded-full border transition-all duration-500 px-6 py-3 md:py-4 flex items-center justify-between ${
          scrolled
            ? 'bg-obsidiana/80 backdrop-blur-xl border-champagne/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border-white/5'
        }`}
      >
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-2 cursor-pointer font-sans-premium text-lg font-bold tracking-tight text-white hover-lift"
        >
          <span>MAYCON LIMA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse"></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <button onClick={() => scrollToSection('showcase')} className="hover:text-champagne hover-lift transition-all">Projetos</button>
          <button onClick={() => scrollToSection('features')} className="hover:text-champagne hover-lift transition-all">Diferenciais</button>
          <button onClick={() => scrollToSection('philosophy')} className="hover:text-champagne hover-lift transition-all">Manifesto</button>
          <button onClick={() => scrollToSection('protocol')} className="hover:text-champagne hover-lift transition-all">Processo</button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white/80 hover:text-champagne transition-all"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-obsidiana/95 backdrop-blur-2xl transition-all duration-500 md:hidden flex flex-col justify-center items-center gap-8 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button 
          onClick={() => scrollToSection('showcase')} 
          className="text-2xl font-serif-premium text-white hover:text-champagne transition-all"
        >
          Projetos
        </button>
        <button 
          onClick={() => scrollToSection('features')} 
          className="text-2xl font-serif-premium text-white hover:text-champagne transition-all"
        >
          Diferenciais
        </button>
        <button 
          onClick={() => scrollToSection('philosophy')} 
          className="text-2xl font-serif-premium text-white hover:text-champagne transition-all"
        >
          Manifesto
        </button>
        <button 
          onClick={() => scrollToSection('protocol')} 
          className="text-2xl font-serif-premium text-white hover:text-champagne transition-all"
        >
          Processo
        </button>
      </div>
    </>
  );
}
