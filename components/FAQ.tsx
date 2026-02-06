import React from 'react';
import { Plus, Asterisk, MessageCircleQuestion } from 'lucide-react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Preciso pagar para participar?",
    answer: "Sim. O Do Zero aos Charts é um treinamento completo e pago, mas com um valor simbólico comparado ao conteúdo entregue. O investimento é acessível justamente para que você possa ter acesso a um treinamento de alto nível sem precisar gastar milhares de reais em mentorias particulares."
  },
  {
    question: "As aulas ficam gravadas?",
    answer: "Sim. Todas as aulas são gravadas e hospedadas em nossa área de membros exclusiva. Você terá acesso para rever o conteúdo quantas vezes quiser, no seu próprio ritmo, garantindo que nenhum detalhe da estratégia se perca."
  },
  {
    question: "Preciso ter experiência com música?",
    answer: "Não. O método foi estruturado para atender tanto quem nunca lançou uma música quanto quem já possui lançamentos mas não obtém resultados. A metodologia é clara, prática e acessível, indo do básico até estratégias avançadas de algoritmo."
  },
  {
    question: "Onde assistirei as aulas?",
    answer: "O curso é 100% online. Assim que sua inscrição for confirmada, você receberá um e-mail com seus dados de acesso à plataforma. Você pode assistir pelo computador, tablet ou celular, de qualquer lugar do mundo com internet."
  }
];

export const FAQ: React.FC = () => {
  return (
    <section className="py-24 bg-[#050505] relative">

      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-[#73FF00]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Header Style Reference */}
        <div className="flex flex-col items-center mb-16 relative">

          {/* Standardized Subtitle - Centered above headline */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#73FF00] text-xl">✦</span>
            <span className="text-gray-400 uppercase tracking-widest text-sm font-bold">Dúvidas Frequentes</span>
          </div>

          <div className="flex justify-center items-center gap-4">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight text-center">
              Perguntas Frequentes
            </h2>
            <Asterisk size={48} className="text-[#73FF00] animate-spin-slow hidden md:block" />
          </div>
        </div>

        {/* Grid Layout 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 hover:border-[#73FF00]/30 transition-all group relative overflow-hidden"
            >
              {/* Top Row: Tag & Icon */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  <MessageCircleQuestion size={14} />
                  <span>{`{ DÚVIDA }`}</span>
                </div>
                <Plus className="text-white group-hover:text-[#73FF00] transition-colors" size={24} />
              </div>

              {/* Question */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 leading-tight">
                {index + 1}. {item.question}
              </h3>

              {/* Answer - Visible as per reference style */}
              <div className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
                {item.answer}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};