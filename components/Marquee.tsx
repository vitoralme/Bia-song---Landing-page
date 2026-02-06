import React from 'react';
import { Asterisk, Target } from 'lucide-react';

export const Marquee: React.FC = () => {
  const words = [
    "Estratégia de Carreira",
    "Do Absoluto Zero",
    "Com Bia Song",
    "Liberdade Artística",
    "100% Estratégico",
    "Conteúdo Didático",
    "100% Online"
  ];

  return (
    <div className="bg-[#050505] border-y border-[#73FF00] py-4 overflow-hidden relative z-20 select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center shrink-0">
            {/* Start Identifier Icon */}
            <Target className="text-[#73FF00] mx-8" size={24} strokeWidth={1.5} />

            {words.map((word, idx) => (
              <React.Fragment key={idx}>
                <span className="text-gray-200 font-normal text-sm md:text-base uppercase tracking-[0.2em]">
                  {word}
                </span>
                <div className="mx-8 flex items-center justify-center">
                  <Asterisk className="text-[#73FF00]" size={16} />
                </div>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};