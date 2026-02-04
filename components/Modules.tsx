import React from 'react';
import { MODULES } from '../constants';

const Modules: React.FC = () => {
  return (
    <section id="modulos" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            O Que Você Vai <span className="text-gold-500">Aprender</span>
          </h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Durante a imersão, você passará por uma jornada profunda de autoconhecimento e planejamento estratégico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {MODULES.map((module, index) => (
            <div key={index} className="group bg-neutral-900 border border-neutral-800 p-8 rounded-2xl hover:border-gold-500/50 hover:bg-neutral-800 transition-all duration-300">
              <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center mb-6 text-black group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-gold-500/20">
                {module.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors">
                {module.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {module.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Modules;