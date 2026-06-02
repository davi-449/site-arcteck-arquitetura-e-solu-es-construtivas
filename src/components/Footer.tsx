import React from 'react';
import { Compass, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511995257741', '_blank');
  };

  const handleMaps = () => {
    window.open('https://maps.google.com/maps?q=-23.660982,-46.522736&z=15', '_blank');
  };

  return (
    <footer className="bg-[#0A0B0C] border-t border-white/[0.06] pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        
        {/* Brand Info */}
        <div className="col-span-12 md:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <Compass className="w-7 h-7 text-brand-terracotta" />
            <div className="flex flex-col">
              <span className="font-title font-bold text-lg tracking-wider text-brand-champagne uppercase">
                Arcteck
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-brand-muted -mt-1">
                Arquitetura & Construção
              </span>
            </div>
          </div>
          <p className="text-xs text-brand-muted max-w-sm leading-relaxed">
            Arcteck Arquitetura e Soluções Construtivas. Criamos espaços de interiores sofisticados e projetos de engenharia civil com alto padrão e responsabilidade total.
          </p>
          <div className="flex space-x-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-brand-terracotta flex items-center justify-center text-brand-muted hover:text-brand-champagne transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-brand-terracotta flex items-center justify-center text-brand-muted hover:text-brand-champagne transition-all">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Rápidos */}
        <div className="col-span-6 md:col-span-3 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-widest text-brand-champagne">
            Navegação
          </h4>
          <ul className="space-y-2.5 text-xs text-brand-muted">
            <li>
              <a href="#hero" className="hover:text-brand-terracotta transition-colors">
                Início
              </a>
            </li>
            <li>
              <a href="#diferenciais" className="hover:text-brand-terracotta transition-colors">
                Diferenciais
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-brand-terracotta transition-colors">
                Portfólio
              </a>
            </li>
            <li>
              <a href="#dominancia" className="hover:text-brand-terracotta transition-colors">
                Localização
              </a>
            </li>
          </ul>
        </div>

        {/* Endereço & Contatos */}
        <div className="col-span-12 md:col-span-5 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-widest text-brand-champagne">
            Contato & Endereço
          </h4>
          <ul className="space-y-3 text-xs text-brand-muted">
            <li className="flex items-start space-x-2.5 cursor-pointer hover:text-brand-champagne transition-colors" onClick={handleMaps}>
              <MapPin className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
              <span>R. Cel. Abílio Soares, 27 - Centro, Santo André - SP, 09015-525</span>
            </li>
            <li className="flex items-center space-x-2.5 cursor-pointer hover:text-brand-champagne transition-colors" onClick={handleWhatsApp}>
              <Phone className="w-4 h-4 text-brand-terracotta shrink-0" />
              <span>(11) 99525-7741 (WhatsApp / Fone)</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-brand-terracotta shrink-0" />
              <span>contato@arcteck.com.br</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between text-[11px] text-brand-muted space-y-4 md:space-y-0">
        <div>
          <span>&copy; {currentYear} Arcteck Arquitetura e Soluções Construtivas. Todos os direitos reservados.</span>
        </div>
        <div className="flex space-x-4">
          <span className="hover:text-brand-champagne transition-colors cursor-pointer">Políticas de Privacidade</span>
          <span>&middot;</span>
          <span className="hover:text-brand-champagne transition-colors cursor-pointer">Termos de Uso</span>
        </div>
      </div>
    </footer>
  );
}
