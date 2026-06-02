import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Diferenciais from './components/Diferenciais';
import Portfolio from './components/Portfolio';
import BentoLocal from './components/BentoLocal';
import Footer from './components/Footer';
import { MessageSquare } from 'lucide-react';

function LandingPage() {
  const handleFloatingCTA = () => {
    window.open('https://wa.me/5511995257741', '_blank');
  };

  return (
    <div className="relative min-h-screen bg-[#0F1011] overflow-x-hidden selection:bg-brand-terracotta selection:text-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <Diferenciais />
        <Portfolio />
        <BentoLocal />
      </main>
      <Footer />

      {/* Floating CTA WhatsApp (premium style) */}
      <button
        onClick={handleFloatingCTA}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand-terracotta hover:bg-brand-terracotta/90 text-brand-champagne shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-brand-terracotta/50"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageSquare className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6" />
        <span className="absolute right-full mr-3 bg-brand-dark/90 text-brand-champagne border border-white/[0.08] px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
          WhatsApp Online
        </span>
      </button>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}
