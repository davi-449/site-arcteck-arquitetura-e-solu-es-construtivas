import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MessageSquare } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'Residencial' | 'Corporativo' | 'Gourmet';
  location: string;
  image: string;
  desc: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Penthouse Bairro Jardim',
    category: 'Residencial',
    location: 'Bairro Jardim, Santo André',
    image: '/images/img_2.jpg',
    desc: 'Integração completa de ambientes sociais, combinando painéis de nogueira, iluminação cênica integrada em LED e mobiliário de alta curadoria brasileira.',
  },
  {
    id: 2,
    title: 'Suíte Master Cel. Abílio',
    category: 'Residencial',
    location: 'Centro, Santo André',
    image: '/images/img_3.jpg',
    desc: 'Quarto principal projetado com closet invisível em vidro reflecta bronze, cabeceira estofada em linho sob medida e automação de iluminação e persianas.',
  },
  {
    id: 3,
    title: 'Espaço Gourmet Campestre',
    category: 'Gourmet',
    location: 'Bairro Campestre, Santo André',
    image: '/images/img_4.png',
    desc: 'Área gourmet equipada com bancada em quartzito escovado, marcenaria planejada com ferragens ocultas alemãs e churrasqueira embutida de alta performance.',
  },
  {
    id: 4,
    title: 'Lounge Corporativo ABC',
    category: 'Corporativo',
    location: 'Centro, Santo André',
    image: '/images/img_5.jpg',
    desc: 'Recepção e sala de reuniões executiva projetadas para impactar clientes. Uso de revestimentos acústicos nobres e divisórias em vidro duplo acústico.',
  }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'Todos' | 'Residencial' | 'Corporativo' | 'Gourmet'>('Todos');

  const filteredProjects = activeCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const handleProjectInquiry = (projectName: string) => {
    const text = encodeURIComponent(`Olá Arcteck, gostaria de falar sobre um projeto semelhante ao "${projectName}".`);
    window.open(`https://wa.me/5511995257741?text=${text}`, '_blank');
  };

  return (
    <section id="portfolio" className="py-24 bg-[#141517] relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-terracotta/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta">
              Portfólio Exclusivo
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-title text-brand-champagne mt-2">
              Projetos Realizados que Inspiram
            </h2>
            <p className="text-sm text-brand-muted mt-3">
              Cada ambiente é o resultado de um estudo profundo de ergonomia, acústica, volumetria e desejos individuais de nossos clientes.
            </p>
          </div>
          
          {/* Categories Selector */}
          <div className="flex flex-wrap gap-2 md:self-end">
            {(['Todos', 'Residencial', 'Corporativo', 'Gourmet'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-terracotta text-brand-champagne font-semibold shadow-lg shadow-brand-terracotta/20'
                    : 'bg-[#1C1D1F] text-[#B0B0B0] hover:text-brand-champagne border border-white/[0.04]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden glass-panel border border-white/[0.05] h-[400px] md:h-[450px]"
              >
                {/* Background image & gradient overlay */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-90" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-terracotta/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-[11px] text-brand-muted font-medium font-sans">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold font-title text-brand-champagne mb-2 group-hover:text-brand-terracotta transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-xs md:text-sm text-brand-muted mb-6 line-clamp-3 opacity-90 leading-relaxed max-w-lg">
                    {project.desc}
                  </p>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleProjectInquiry(project.title)}
                      className="px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-brand-champagne bg-brand-terracotta hover:bg-brand-terracotta/90 transition-all duration-300 flex items-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Falar sobre este projeto</span>
                    </button>
                    
                    <button
                      onClick={() => handleProjectInquiry(project.title)}
                      className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.2] transition-all flex items-center justify-center text-brand-champagne group/btn"
                      aria-label="Detalhes do projeto"
                    >
                      <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
