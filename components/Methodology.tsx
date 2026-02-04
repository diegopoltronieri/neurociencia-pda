import React from 'react';
import { BookOpen, GraduationCap, Atom, BrainCircuit } from 'lucide-react';

const Methodology: React.FC = () => {
  const areas = [
    "Neurociência",
    "Programação Neurolinguística",
    "Psicologia Positiva",
    "Antropologia",
    "Pedagogia",
    "Administração",
    "Física Quântica"
  ];

  const authors = [
    "Daniel Goleman",
    "Shawn Achor",
    "James Fowler",
    "Nicholas Christakis",
    "Amy Cuddy",
    "Adam Grant",
    "Robert Emmons",
    "Michael McCullough",
    "Maciel Losada",
    "Tony Robbins",
    "Fritjof Capra",
    "Brian Greene"
  ];

  return (
    <section className="py-20 bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Atom size={14} />
            <span>Base Científica</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Referencial <span className="text-gold-500">Teórico</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            O Curso <strong className="text-white">O Poder da Ação</strong> não é baseado em "achismos". Ele se fundamenta em conceitos e pesquisas profundas das seguintes áreas:
          </p>
        </div>

        {/* Areas of Study */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {areas.map((area, index) => (
            <div 
              key={index}
              className="px-6 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-gray-200 font-semibold hover:border-gold-500/50 hover:text-gold-500 transition-colors cursor-default shadow-md"
            >
              {area}
            </div>
          ))}
        </div>

        {/* Authors */}
        <div className="bg-brand-darker p-8 md:p-12 rounded-3xl border border-neutral-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="text-center mb-8 relative z-10">
                <BrainCircuit className="w-12 h-12 text-gold-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Autores e Pesquisadores de Base</h3>
                <p className="text-gray-500 text-sm uppercase tracking-wide">Gigantes sobre cujos ombros nos apoiamos</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 relative z-10">
                {authors.map((author, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-gold-500 rounded-full"></div>
                        <span className="text-gray-300 text-sm md:text-base">{author}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;