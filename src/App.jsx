import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import PortfolioShowcase from './components/PortfolioShowcase';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Footer from './components/Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registra o ScrollTrigger globalmente no app principal
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  
  useEffect(() => {
    // Efeito de revelação fade-in global sutil ao carregar a página
    const ctx = gsap.context(() => {
      gsap.fromTo('main', 
        { opacity: 0 },
        { opacity: 1, duration: 1.0, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidiana text-marfim overflow-x-hidden selection:bg-champagne selection:text-obsidiana">
      
      {/* Barra de Navegação Flutuante */}
      <Navbar />

      <main className="relative z-10 opacity-0">
        {/* Hero Section */}
        <Hero />

        {/* Portfolio Showcase (13 Landing Pages) */}
        <PortfolioShowcase />

        {/* Features Section (Micro-UIs Interativas) */}
        <Features />

        {/* Philosophy Section (Manifesto Parallax) */}
        <Philosophy />

        {/* Protocol Section (Sticky Stacking Cards) */}
        <Protocol />
      </main>

      {/* Footer */}
      <Footer />
      
    </div>
  );
}
