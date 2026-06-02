import React from 'react';
import { Layers3, Award, Hammer } from 'lucide-react';

export default function Diferenciais() {
  const cards = [
    {
      icon: <Layers3 className="w-6 h-6 text-brand-terracotta" />,
      title: 'Hiper-realismo 3D',
      desc: 'Visualize cada centímetro do seu projeto com texturas realistas, incidência solar precisa e curadoria real de mobiliário antes de assentar o primeiro tijolo.'
    },
    {
      icon: <Award className="w-6 h-6 text-brand-terracotta" />,
      title: 'Curadoria de Luxo',
      desc: 'Parcerias com as melhores marmorarias, marcenarias e marcas de design assinado do país, garantindo descontos corporativos repassados integralmente ao cliente.'
    },
    {
      icon: <Hammer className="w-6 h-6 text-brand-terracotta" />,
      title: 'Engenharia Integrada',
      desc: 'Nossa equipe de engenharia valida todos os layouts. Sem surpresas com tubulações, fiação, pilares ou limitações estruturais de condomínios.'
    }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-[#0F1011] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta">
            Diferenciais de Elite
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-title text-brand-champagne mt-2">
            A Experiência do Alto Padrão Sem Conflitos
          </h2>
          <p className="text-sm md:text-base text-brand-muted mt-3">
            Garantimos a tradução perfeita entre a inspiração inicial e a montagem final, com controle completo de custos e prazos.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="glass-panel hover:bg-white/[0.04] transition-all duration-500 rounded-3xl p-8 flex flex-col space-y-6 hover:-translate-y-1 relative group"
            >
              {/* Reflective shine effect on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-brand-terracotta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center group-hover:border-brand-terracotta/40 transition-colors duration-300">
                {card.icon}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold font-title text-brand-champagne group-hover:text-brand-terracotta transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-xs md:text-sm text-brand-muted leading-relaxed font-sans">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
