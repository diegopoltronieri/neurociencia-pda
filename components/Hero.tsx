import React from 'react';
import Button from './Button';
import CountdownTimer from './CountdownTimer';
import { ChevronDown, CheckCircle, MapPin, Calendar, Users } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/neuroscience/1920/1080?grayscale&blur=2" 
          alt="Auditorium Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-brand-dark/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center pt-24 md:pt-20">
        
        <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/50 text-gold-400 text-xs md:text-sm font-semibold uppercase tracking-wider">
                <Users size={14} />
                <span>Exclusivo para 10 Alunos</span>
             </div>
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-gray-300 text-xs md:text-sm font-semibold uppercase tracking-wider">
                <Calendar size={14} />
                <span>08 de Março • Serra/ES</span>
             </div>
        </div>
        
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight max-w-5xl text-glow uppercase">
          Neurociência para <span className="text-gold-500">Alta Performance</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-4xl leading-relaxed font-light">
          A imersão exclusiva baseada no Best-Seller <strong className="text-white">O PODER DA AÇÃO</strong> que desbloqueia sua capacidade de agir e conquistar resultados extraordinários.
        </p>

        {/* Countdown Timer added here for urgency */}
        <div className="mb-8">
          <p className="text-xs text-gold-500 font-bold uppercase tracking-[0.2em] mb-2">A transformação começa em:</p>
          <CountdownTimer />
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full justify-center max-w-2xl mb-12">
          <a href="#inscricao" className="w-full md:w-auto">
            <Button fullWidth className="md:px-12 text-xl">QUERO MINHA VAGA</Button>
          </a>
        </div>

        {/* Social Proof Mini */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-400 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle className="text-gold-500" size={18} />
            <span>Ciência Aplicada</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="text-gold-500" size={18} />
            <span>Atenção Individual</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="text-gold-500" size={18} />
            <span>Multivix Jacaraípe</span>
          </div>
        </div>

        <div className="absolute bottom-8 animate-bounce text-gray-500">
          <ChevronDown size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;