import React from 'react';
import Button from './Button';
import { Check, Calendar, MapPin, Clock, Gift, ShieldCheck } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="inscricao" className="py-24 bg-gradient-to-b from-brand-darker to-black">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-neutral-900 rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl shadow-gold-500/10 relative">
            
            {/* Ribbon */}
            <div className="absolute top-0 right-0 z-10">
                <div className="bg-gold-500 text-black text-xs font-bold px-12 py-2 transform rotate-45 translate-x-14 translate-y-6 shadow-md border-b-2 border-black/10">
                    APENAS 10 VAGAS
                </div>
            </div>

            <div className="flex flex-col lg:flex-row">
                {/* Event Details */}
                <div className="lg:w-5/12 p-8 lg:p-12 bg-neutral-800 flex flex-col justify-center gap-6 border-b lg:border-b-0 lg:border-r border-neutral-700">
                    <h3 className="text-2xl font-bold text-white mb-2">Detalhes da Imersão</h3>
                    
                    <div className="flex items-start gap-4">
                        <Calendar className="text-gold-500 shrink-0" />
                        <div>
                            <p className="text-white font-semibold">Data</p>
                            <p className="text-gray-400 text-sm">08 de Março</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                        <Clock className="text-gold-500 shrink-0" />
                        <div>
                            <p className="text-white font-semibold">Horário</p>
                            <p className="text-gray-400 text-sm">09h às 19h (10 horas)</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <MapPin className="text-gold-500 shrink-0" />
                        <div>
                            <p className="text-white font-semibold">Local</p>
                            <p className="text-gray-400 text-sm">Multivix<br/>Jacaraipe, SERRA - ES</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                         <Gift className="text-gold-500 shrink-0" />
                         <div>
                             <p className="text-white font-semibold">Kit Exclusivo</p>
                             <p className="text-gray-400 text-sm">Apostila + Caneta + Pulseira</p>
                         </div>
                    </div>
                </div>

                {/* Offer */}
                <div className="lg:w-7/12 p-8 lg:p-12 text-center lg:text-left">
                    <h3 className="text-gray-400 text-lg uppercase tracking-wide mb-2">Investimento na sua Mente</h3>
                    
                    <div className="flex flex-col items-center lg:items-start mb-6">
                        <span className="text-gray-500 line-through text-lg mb-1">De R$ 997,00</span>
                        <div className="flex items-end justify-center lg:justify-start gap-2">
                            <div className="text-5xl font-black text-white">R$ 297</div>
                            <span className="text-gray-400 text-sm mb-2">à vista</span>
                        </div>
                        <p className="text-gold-500 font-bold mt-2 text-xl">ou 12x de R$ 28,07</p>
                    </div>
                    
                    <div className="bg-gold-500/10 border border-gold-500/20 rounded-lg p-4 mb-8 text-center flex items-center justify-center gap-3">
                        <ShieldCheck className="text-gold-500" />
                        <p className="text-gold-500 font-bold text-sm">Transformação Garantida ou Seu Dinheiro de Volta</p>
                    </div>

                    <ul className="space-y-3 mb-8 text-left max-w-sm mx-auto lg:mx-0">
                        <li className="flex items-center gap-3 text-gray-300">
                            <Check className="text-green-500 shrink-0" size={20} />
                            <span>Acesso exclusivo ao treinador (10 pessoas)</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-300">
                            <Check className="text-green-500 shrink-0" size={20} />
                            <span>Ferramentas de Neurociência Aplicada</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-300">
                            <Check className="text-green-500 shrink-0" size={20} />
                            <span>Coffee Break Completo</span>
                        </li>
                    </ul>

                    <a href="https://pagamento.sejaefi.com.br/botao-de-pagamento/ae009c12-6832-411c-81ac-d2a030cfee55" target="_blank" rel="noopener noreferrer">
                        <Button fullWidth className="animate-pulse">
                            QUERO MINHA VAGA EXCLUSIVA
                        </Button>
                    </a>
                    
                    <div className="mt-6 text-xs text-gray-500 text-center lg:text-left leading-relaxed">
                        "Sua garantia é nossa prioridade. Se você não sentir uma transformação real ao final da imersão, devolvemos seu investimento. Sem complicação. Sem risco."
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;