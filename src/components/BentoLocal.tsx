import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, MapPin, Phone, Star } from 'lucide-react';

export default function BentoLocal() {
  const handleDirectionsClick = () => {
    window.open('https://maps.google.com/maps?q=-23.660982,-46.522736&z=15', '_blank');
  };

  return (
    <section id="dominancia" className="py-24 bg-[#0F1011] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta">
            Dominância Regional
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-title text-brand-champagne mt-2">
            Presença Física no Coração do ABC
          </h2>
          <p className="text-sm md:text-base text-brand-muted mt-3">
            Localizado no Centro de Santo André, nosso showroom e escritório técnico estão posicionados para atender projetos de alto padrão em toda a região metropolitana.
          </p>
        </div>

        {/* Bento Box Asymmetric Grid */}
        <div className="grid grid-cols-12 gap-6 auto-rows-[220px] md:auto-rows-[250px]">
          
          {/* Card 1: Sales Copy (Asymmetric Dominance) - col-span-12 lg:col-span-5 row-span-2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-12 lg:col-span-5 row-span-2 glass-panel reflective-border rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-2 text-brand-terracotta mb-4">
                <Target className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider font-sans">Diferencial Executivo</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-title text-brand-champagne leading-snug">
                Por que a Arcteck domina o mercado em Santo André?
              </h3>
              <p className="text-xs md:text-sm text-brand-muted mt-4 leading-relaxed">
                Diferente de escritórios que entregam apenas desenhos conceituais, a Arcteck é uma união entre **arquitetura de alto padrão e soluções construtivas**. Nós projetamos, organizamos o cronograma e executamos a obra com equipe própria. 
              </p>
              <p className="text-xs md:text-sm text-brand-muted mt-3 leading-relaxed">
                Isso garante que o projeto aprovado em 3D seja exatamente o entregue no mundo real, livre de estresse técnico, atrasos comuns do mercado e aditivos orçamentários indesejados.
              </p>
            </div>
            
            <div className="border-t border-white/[0.06] pt-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs text-brand-muted">Projetos Executados</span>
                <span className="text-2xl font-bold text-brand-terracotta font-title">100% Autoria</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-xs text-brand-muted">Responsabilidade</span>
                <span className="text-sm font-semibold text-brand-champagne">Turnkey Premium</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Map Embed - col-span-12 lg:col-span-7 row-span-2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-12 lg:col-span-7 row-span-2 glass-panel reflective-border rounded-3xl p-3 flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-6 left-6 z-10 glass-card rounded-xl px-4 py-2 border border-white/[0.1] backdrop-blur-md">
              <p className="text-[11px] text-[#F7F5F0] font-medium flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
                <span>R. Cel. Abílio Soares, 27 - Centro</span>
              </p>
            </div>
            
            <div className="w-full h-full rounded-2xl overflow-hidden relative">
              <iframe
                title="Localização Arcteck"
                className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[300px]"
                loading="lazy"
                src="https://maps.google.com/maps?q=-23.660982,-46.522736&z=15&output=embed"
              ></iframe>
            </div>
          </motion.div>

          {/* Card 3: Google Rating Stat Card - col-span-12 md:col-span-6 lg:col-span-4 row-span-1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-12 md:col-span-6 lg:col-span-4 row-span-1 glass-panel hover:bg-white/[0.04] transition-colors duration-300 rounded-3xl p-6 flex flex-col justify-between cursor-pointer"
            onClick={handleDirectionsClick}
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-brand-gold fill-brand-gold" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                Google Maps
              </span>
            </div>
            <div>
              <p className="text-4xl font-bold font-title text-brand-champagne">4.9 / 5.0</p>
              <p className="text-xs text-brand-muted mt-1">
                Avaliação de 34 clientes locais reais com satisfação máxima documentada.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Endereço & Contatos Rápidos - col-span-12 md:col-span-6 lg:col-span-4 row-span-1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-12 md:col-span-6 lg:col-span-4 row-span-1 glass-panel rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-brand-terracotta" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-terracotta">
                Atendimento
              </span>
            </div>
            <div>
              <p className="text-base font-bold text-brand-champagne font-title">
                Agendamentos no ABC
              </p>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                WhatsApp: (11) 99525-7741 <br />
                Telefone: (11) 99525-7741
              </p>
            </div>
          </motion.div>

          {/* Card 5: Selo de Qualidade Construtiva - col-span-12 md:col-span-12 lg:col-span-4 row-span-1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-12 md:col-span-12 lg:col-span-4 row-span-1 glass-panel rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-brand-terracotta" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E2A779]">
                Garantia
              </span>
            </div>
            <div>
              <p className="text-base font-bold text-brand-champagne font-title">
                Projetos & Obras As-Built
              </p>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Supervisão de engenharia integral que respeita normas técnicas, prazos de condomínio e orçamentação rígida.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
