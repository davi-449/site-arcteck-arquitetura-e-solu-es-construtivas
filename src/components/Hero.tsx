import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star, ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleCTAClick = () => {
    window.open('https://wa.me/5511995257741', '_blank');
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] max-h-screen bg-[#0F1011] overflow-hidden flex items-center pt-16"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-terracotta/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-brand-terracotta/5 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full h-full lg:h-[85%]">
          {/* Left Column: Copy & Actions */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center space-y-5 z-10">
            {/* Tag/Kicker */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/[0.04] border border-white/[0.08] px-3.5 py-1.5 rounded-full w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-brand-terracotta animate-pulse" />
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-brand-champagne uppercase font-sans">
                Alto Padrão em Santo André
              </span>
            </motion.div>

            {/* Headline H1 (Constraint: Max 4xl mobile, 5xl desktop, localized) */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-title tracking-tight text-brand-champagne leading-[1.1]"
            >
              O escritório de arquitetura de interiores da{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-terracotta to-[#E2A779]">
                Rua Cel. Abílio Soares
              </span>{' '}
              que redefine o luxo em{' '}
              <span className="border-b-2 border-brand-terracotta/40">Santo André</span>.
            </motion.h1>

            {/* Subtitle (Constraint: Max text-lg or text-xl) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base lg:text-lg text-brand-muted font-sans leading-relaxed max-w-xl"
            >
              Projetamos e executamos espaços autorais e soluções construtivas completas. Unimos a sofisticação da alta decoração à engenharia de precisão para criar ambientes únicos.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={handleCTAClick}
                className="group px-7 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-brand-champagne bg-brand-terracotta hover:bg-brand-terracotta/90 transition-all duration-300 shadow-xl shadow-brand-terracotta/20 flex items-center justify-center space-x-3 transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Solicitar Briefing Exclusivo</span>
              </button>
              
              <a
                href="#portfolio"
                className="group px-6 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-brand-champagne hover:bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Ver Portfólio</span>
                <ArrowRight className="w-4 h-4 text-brand-terracotta group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Visual Component with Glassmorphism Card */}
          <div className="col-span-1 lg:col-span-6 relative h-[320px] sm:h-[400px] lg:h-full flex items-center justify-center">
            {/* Main Visual Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full h-[90%] lg:h-[80%] rounded-2xl overflow-hidden shadow-2xl group border border-white/[0.05]"
            >
              {/* Overlay shadow gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/45 via-transparent to-brand-dark/20 z-10 pointer-events-none" />

              {/* Premium Project Image */}
              <img
                src="/images/img_1.jpg"
                alt="Projeto de interiores Arcteck"
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />

              {/* Apple Glassmorphism Review Card (Rule 5: Gold Rating from Google Maps) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 z-20 glass-card reflective-border rounded-xl p-4 md:p-5 flex items-center justify-between"
              >
                <div className="flex flex-col space-y-1.5">
                  <div className="flex items-center space-x-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-brand-gold text-brand-gold"
                      />
                    ))}
                    <span className="text-xs font-bold text-brand-champagne font-sans ml-1">
                      4.9
                    </span>
                  </div>
                  <p className="text-[11px] md:text-xs text-[#D1D1D1] font-medium font-sans">
                    Excelente (Baseado em 34 avaliações no Google Maps)
                  </p>
                </div>
                
                <div className="flex flex-col items-end border-l border-white/[0.08] pl-4">
                  <span className="text-[9px] uppercase tracking-widest text-brand-terracotta font-semibold">
                    Arcteck
                  </span>
                  <span className="text-[10px] text-brand-muted mt-0.5">
                    Centro, Sto André
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
