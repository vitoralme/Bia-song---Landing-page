import React from 'react';
import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  const scrollToOffer = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#01F9DC]/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/4"></div>

      {/* Background Huge Text - Decorative */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 font-black text-[20vw] leading-none text-white opacity-[0.02] select-none pointer-events-none whitespace-nowrap z-0 tracking-tighter hidden lg:block">
        Garantia
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="max-w-xl order-2 lg:order-1">

            {/* Standardized Subtitle */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#73FF00] text-xl">✦</span>
              <span className="text-gray-400 uppercase tracking-widest text-sm font-bold">Garantia Blindada</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter text-white">
              Risco <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC]">Zero</span>:
            </h2>

            <div className="space-y-6 text-gray-300 text-lg font-medium leading-relaxed">
              <p>
                Eu sei que investir no seu conhecimento pode gerar dúvidas, e é por isso que quero tirar todo o risco das suas mãos.
              </p>
              <p>
                Ao se inscrever no <strong className="text-[#73FF00]">Do Zero aos Charts</strong>, você terá 15 dias completos para assistir às aulas, aplicar os conteúdos e sentir se essa experiência realmente faz sentido para você.
              </p>
              <p className="border-l-2 border-[#73FF00]/30 pl-4 text-gray-400 text-base italic">
                "Essa é a minha forma de mostrar o quanto acredito no poder transformador deste método e no impacto que ele pode ter nos seus resultados."
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-6">
              <button
                onClick={scrollToOffer}
                className="group w-full sm:w-auto bg-gradient-to-r from-[#73FF00] to-[#01F9DC] text-black px-8 py-4 rounded-full font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_30px_rgba(115,255,0,0.3)] hover:scale-105"
              >
                Quero me inscrever sem nenhum risco
                <ArrowUpRight size={20} className="bg-black/10 p-0.5 rounded-full transition-transform group-hover:rotate-45" />
              </button>
              <Lock size={32} className="text-[#73FF00] hidden sm:block opacity-80" />
            </div>
          </div>

          {/* Right Content - Animated Badge */}
          <div className="relative flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              {/* Dashed Ring */}
              <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-spin-slow"></div>

              {/* Inner Ring */}
              <div className="absolute inset-4 border border-white/5 rounded-full"></div>

              {/* The Number 7 */}
              <span className="text-9xl md:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#73FF00] to-[#01F9DC] relative z-10 leading-none drop-shadow-[0_0_30px_rgba(115,255,0,0.3)]">
                15
              </span>

              {/* Circular Text SVG */}
              <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100" style={{ animationDuration: '20s' }}>
                <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                <text className="text-[9px] font-bold uppercase tracking-[0.25em] fill-white">
                  <textPath href="#curve">
                    • Dias de Garantia • Risco Zero
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};