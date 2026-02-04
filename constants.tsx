import React from 'react';
import { Target, Zap, Brain, Map } from 'lucide-react';
import { FAQItem, ModuleInfo, Testimonial } from './types';

export const COURSE_DETAILS = `
Nome do Curso: Neurociência para Alta Performance
Subtítulo: A imersão exclusiva baseada no Best-Seller O PODER DA AÇÃO.
Conceito: Não é um evento motivacional, é uma experiência de alto poder transformacional baseada em 25 anos de mapeamento de padrões de sucesso.
Instrutor: Diego Poltronieri (Pós-Graduado em Neurociência, Comunicação e Desenvolvimento Humano, Empresário, Treinador).
Credenciais: Master Coaching Integral Sistêmico, Hipnose Ericksoniana, Método CIS, Mindfulness.
Frase do Instrutor: "Coach não é ciência, é método!"
Objetivo: Clareza de objetivos, Inteligência Emocional, Reprogramação de Crenças e Plano de Ação.
Alerta: "2026 corre sérios riscos de ser mais um ano comum se você não agir agora."
Data: 08 de março.
Horário: 9h às 19h.
Local: Multivix em Jacaraipe, SERRA - ES.
Garantia: Transformação Garantida ou Seu Dinheiro de Volta.
Preço: De R$ 997,00 por R$ 297,00 à vista ou 12x de R$ 28,07.
Kit Exclusivo: Apostila + Caneta + Pulseira.

REFERENCIAL TEÓRICO:
O curso se fundamenta em conceitos e pesquisas da: Neurociência, Programação Neurolinguística, Psicologia Positiva, Antropologia, Pedagogia, Administração, Física Quântica.
Autores base: Daniel Goleman, Shawn Achor, James Fowler, Nicholas Christakis, Amy Cuddy, Adam Grant, Robert Emmons, Michael McCullough, Maciel Losada, Tony Robbins, Fritjof Capra, Brian Greene.

PÚBLICO ALVO:
Para os inconformados, inquietos, que decidiram acordar do sono da vitimização.
Para quem deseja: Realizar sonhos ousados, Exterminar a procrastinação, Ativar alta performance, Experimentar metanoia, Viver livre de fraturas emocionais, Destravar resultados financeiros, Acessar lugares inimagináveis, Conquistar família feliz, Construir relacionamentos duradouros.
Aviso: Após acessar esse poder, não haverá mais volta para uma vida medíocre.
`;

export const MODULES: ModuleInfo[] = [
  {
    title: "Clareza de Objetivos",
    description: "Defina metas neurológicamente corretas e alcançáveis, eliminando a confusão mental que impede seu progresso.",
    icon: <Target className="w-8 h-8 text-brand-darker" />
  },
  {
    title: "Inteligência Emocional",
    description: "Aprenda a gerenciar suas emoções para alta performance, utilizando o sistema límbico a seu favor.",
    icon: <Brain className="w-8 h-8 text-brand-darker" />
  },
  {
    title: "Reprogramação de Crenças",
    description: "Elimine as barreiras mentais e sinapses viciosas que te impedem de crescer há anos.",
    icon: <Zap className="w-8 h-8 text-brand-darker" />
  },
  {
    title: "Plano de Ação",
    description: "Saia do evento com um passo a passo prático e validado para aplicar imediatamente em sua vida.",
    icon: <Map className="w-8 h-8 text-brand-darker" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dr. Ricardo Silva",
    role: "Médico e Empresário",
    content: "Entender a base científica por trás da procrastinação mudou meu jogo. Não é motivação barata, é neurociência pura.",
    image: "https://picsum.photos/seed/ricardo/100/100"
  },
  {
    name: "Ana Costa",
    role: "Executiva de Vendas",
    content: "A atenção exclusiva dada aos 10 alunos fez toda a diferença. O Diego dissecou meus bloqueios mentais na hora.",
    image: "https://picsum.photos/seed/ana/100/100"
  },
  {
    name: "Felipe Oliveira",
    role: "Engenheiro",
    content: "Lógico, prático e direto. Saí com um mapa mental claro de como meu cérebro funciona e como fazê-lo trabalhar por mim.",
    image: "https://picsum.photos/seed/felipe/100/100"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Preciso ter conhecimento prévio em neurociência?",
    answer: "Não. Diego Poltronieri traduz conceitos complexos em ferramentas práticas e aplicáveis para sua rotina profissional e pessoal."
  },
  {
    question: "Por que apenas 10 alunos?",
    answer: "Para garantir que cada aluno tenha acesso direto ao treinador e receba uma mentoria personalizada durante a imersão."
  },
  {
    question: "Como funciona a garantia?",
    answer: "Sua garantia é nossa prioridade. Se você não sentir uma transformação real ao final da imersão, devolvemos seu investimento. Sem risco."
  },
  {
    question: "O que está incluso no valor?",
    answer: "Imersão de 10 horas, Kit Exclusivo (Apostila, Caneta, Pulseira), Coffee Break e Networking de elite."
  }
];