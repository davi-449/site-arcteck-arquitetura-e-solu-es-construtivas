import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Compass } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTAClick = () => {
    window.open('https://wa.me/5511995257741', '_blank');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/80 backdrop-blur-md border-b border-white/[0.08] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center space-x-2 group">
          <Compass className="w-8 h-8 text-brand-terracotta transition-transform duration-500 group-hover:rotate-45" />
          <div className="flex flex-col">
            <span className="font-title font-bold text-xl tracking-wider text-brand-champagne uppercase">
              Arcteck
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-brand-muted -mt-1">
              Arquitetura & Construção
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#hero" className="text-sm font-medium text-brand-champagne hover:text-brand-terracotta transition-colors duration-200">
            Início
          </a>
          <a href="#diferenciais" className="text-sm font-medium text-[#D1D1D1] hover:text-brand-terracotta transition-colors duration-200">
            Diferenciais
          </a>
          <a href="#portfolio" className="text-sm font-medium text-[#D1D1D1] hover:text-brand-terracotta transition-colors duration-200">
            Portfólio
          </a>
          <a href="#dominancia" className="text-sm font-medium text-[#D1D1D1] hover:text-brand-terracotta transition-colors duration-200">
            Escritório
          </a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={handleCTAClick}
            className="relative px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-champagne bg-brand-terracotta hover:bg-brand-terracotta/90 transition-all duration-300 shadow-lg shadow-brand-terracotta/20 hover:shadow-brand-terracotta/40 transform hover:-translate-y-0.5 flex items-center space-x-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Falar com Especialista</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-brand-champagne hover:text-brand-terracotta transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-xl border-b border-white/[0.08] py-6 px-6 animate-fade-in">
          <div className="flex flex-col space-y-4">
            <a
              href="#hero"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-brand-champagne border-b border-white/[0.04] pb-2"
            >
              Início
            </a>
            <a
              href="#diferenciais"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-[#D1D1D1] border-b border-white/[0.04] pb-2"
            >
              Diferenciais
            </a>
            <a
              href="#portfolio"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-[#D1D1D1] border-b border-white/[0.04] pb-2"
            >
              Portfólio
            </a>
            <a
              href="#dominancia"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-[#D1D1D1] border-b border-white/[0.04] pb-2"
            >
              Escritório
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleCTAClick();
              }}
              className="w-full py-3 rounded-xl text-sm font-semibold uppercase tracking-wider text-brand-champagne bg-brand-terracotta flex items-center justify-center space-x-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar com Especialista</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
