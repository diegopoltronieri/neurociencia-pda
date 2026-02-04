import React, { useState, useEffect } from 'react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-sm py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-xl md:text-2xl font-black text-white tracking-tighter uppercase">
          Neurociência <span className="text-gold-500">& Performance</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300">
          <a href="#beneficios" className="hover:text-gold-500 transition-colors">A Imersão</a>
          <a href="#modulos" className="hover:text-gold-500 transition-colors">Neurociência</a>
          <a href="#instrutor" className="hover:text-gold-500 transition-colors">Treinador</a>
          <a href="#depoimentos" className="hover:text-gold-500 transition-colors">Resultados</a>
        </div>
        <div>
          <a href="#inscricao">
            <Button variant="outline" className="text-xs md:text-sm px-4 md:px-6 py-2 !font-bold">INSCREVER-SE AGORA</Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;