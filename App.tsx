import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Modules from './components/Modules';
import Instructor from './components/Instructor';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Methodology from './components/Methodology';
import TargetAudience from './components/TargetAudience';
import { AlertTriangle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-brand-darker text-white scroll-smooth">
      <Navbar />
      <Hero />
      
      {/* Introduction/Hook */}
      <div id="beneficios" className="bg-brand-darker py-24 px-4 text-center border-b border-neutral-900">
        <div className="container mx-auto max-w-4xl">
          <div className="inline-block px-4 py-1 mb-6 border border-gold-500 rounded-full text-gold-500 text-sm font-bold tracking-widest uppercase">
            Metodologia Validada
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-8 text-white leading-tight">
            ESSE NÃO É MAIS UM EVENTO MOTIVACIONAL, É UMA <span className="text-gold-500">EXPERIÊNCIA DE ALTO PODER TRANSFORMACIONAL</span>
          </h2>
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
            <p>
              Este evento é resultado de mais de <strong>25 anos mapeando os padrões ocultos</strong> por trás das pessoas de maior sucesso no Brasil e no mundo.
            </p>
            <p>
              Uma experiência transformacional inédita, projetada para <strong className="text-white">reprogramar completamente a sua estrutura mental</strong> e levar você ao topo em todas as áreas da sua vida.
            </p>
            <p>
              Com as técnicas e ferramentas mais avançadas fundamentadas na neurociência, aperfeiçoadas há mais de 25 anos, para ativar sua máxima capacidade de realização. <span className="italic text-gold-500">Uma experiência única, que marcará essa e as futuras gerações para sempre!</span>
            </p>
          </div>
        </div>
      </div>

      <Modules />
      
      <Methodology />

      <TargetAudience />
      
      {/* Urgency Section */}
      <div className="bg-red-900/10 py-20 border-y border-red-900/30">
        <div className="container mx-auto px-4 text-center max-w-4xl">
           <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-6 animate-pulse" />
           <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
             O que você perde se não fizer a Imersão?
           </h2>
           <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
             <span className="text-red-500 font-bold">2026 corre sérios riscos de ser mais um ano comum</span>, com os mesmos problemas profissionais, emocionais, financeiros, familiares, conjugais e a mesma vida sem graça que você vive por anos, deixando para depois a realização dos seus sonhos MAIS OUSADOS…
           </p>
           <p className="mt-6 text-lg font-bold text-white uppercase tracking-widest">
             …e talvez esse “depois” nunca chegue!
           </p>
        </div>
      </div>

      <Instructor />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
      
      {/* AI Assistant */}
      <ChatWidget />
    </div>
  );
}

export default App;