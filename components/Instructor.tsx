import React from 'react';
import { CheckCircle, Instagram } from 'lucide-react';

const Instructor: React.FC = () => {
  return (
    <section id="instrutor" className="py-24 bg-white text-brand-darker">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-gold-500 rounded-tr-[100px] rounded-bl-[100px] transform rotate-3 scale-95 opacity-20"></div>
            <img 
                src="https://brvix.poderdaacao.com/wp-content/uploads/2026/02/08-marco.jpg" 
                alt="Diego Poltronieri" 
                className="relative rounded-tr-[100px] rounded-bl-[100px] shadow-2xl w-full object-cover h-[600px] grayscale hover:grayscale-0 transition-all duration-500"
            />
        </div>
        <div className="lg:w-1/2 space-y-6">
          <div className="inline-block px-4 py-1 bg-black text-white rounded-full text-xs font-bold uppercase tracking-wide mb-2">
            Neurociência & Desenvolvimento Humano
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black leading-tight">
            Diego <span className="text-gold-600">Poltronieri</span>
          </h2>
          
          <div className="text-lg text-gray-700 space-y-4 font-medium">
             <p>Casado, Pai do Davi, Cristão.</p>
             <p>
               Empresário, Treinador, Palestrante e Ator. Bacharel em Administração, Neurocientista, Especialista em Tecnologia, Expert em Comunicação e Desenvolvimento Humano.
             </p>
             <p>
                Analista Comportamental, Especialista em Negócios de Alta Performance e Docente na Escola de Serviço Público do Espírito Santo (ESESP).
             </p>
          </div>

          <div className="p-6 bg-neutral-100 rounded-xl border-l-4 border-gold-500 my-6">
            <p className="text-xl font-bold italic text-gray-800">
                "Coach não é ciência, é método!"
            </p>
            <p className="text-sm text-gray-500 mt-2">
                Fundador da Embaixada Geração de Valor da Serra e Embaixador do Poder da Ação.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-black uppercase tracking-wide mb-3">Principais Formações:</h4>
            {[
                "Pós-Graduação em Neurociência, Comunicação e Desenv. Humano",
                "Formação Internacional em Master Coaching Integral Sistêmico",
                "Método CIS (Inteligência Emocional)",
                "Hipnose Ericksoniana",
                "Business High Performance",
                "Mindfulness & Comunicação Não Violenta (CNV) 2.0"
            ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                    <CheckCircle size={18} className="text-gold-600 mt-1 shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                </div>
            ))}
          </div>

          <a 
            href="https://www.instagram.com/idiegopoltronieri/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-black hover:text-gold-600 font-bold transition-colors border-b-2 border-black hover:border-gold-600 pb-1"
          >
            <Instagram size={20} />
            Siga no Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Instructor;