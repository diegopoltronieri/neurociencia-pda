import React from 'react';
import { Check, Flame } from 'lucide-react';

const TargetAudience: React.FC = () => {
  const targets = [
    "Realizar sonhos e metas mais ousadas",
    "Exterminar a procrastinação de suas vidas",
    "Ativar a verdadeira alta performance",
    "Experimentar uma metanoia completa",
    "Viver uma vida livre de fraturas emocionais",
    "Destravar maiores resultados financeiros",
    "Acessar lugares e posições inimagináveis",
    "Conquistar uma família saudável e feliz",
    "Construir relacionamentos duradouros",
    "Participar de uma transformação histórica",
    "Transformar todo o seu ecossistema"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-neutral-900 to-brand-darker relative border-y border-neutral-800">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
            Para quem é o <span className="text-gold-500">Neurociência para Alta Performance?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Para os <strong className="text-white">inconformados</strong>, os <strong className="text-white">inquietos</strong>, aqueles que decidiram acordar do sono, da vitimização e do fracasso. Aqueles que aceitaram o chamado de viver uma vida extraordinária.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {targets.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold-500/30 transition-colors">
              <div className="bg-gold-500/20 p-2 rounded-full shrink-0">
                <Check className="text-gold-500 w-5 h-5" />
              </div>
              <span className="text-gray-200 font-medium">{item}</span>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-red-600/10 border border-red-500/50 rounded-2xl p-8 md:p-10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-red-600/5 group-hover:bg-red-600/10 transition-colors duration-500"></div>
            <Flame className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
            <h3 className="text-2xl font-bold text-white mb-4 uppercase">
              Atenção: Acesso Irreversível
            </h3>
            <p className="text-lg md:text-xl text-gray-300">
              Após acessar esse poder, <span className="text-white font-bold underline decoration-red-500 decoration-2 underline-offset-4">não haverá mais volta para uma vida medíocre</span>. Deseja prosseguir?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;