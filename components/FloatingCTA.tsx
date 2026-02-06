import React, { useEffect, useState } from 'react';
import { Button } from './ui/Button';
import { Play } from 'lucide-react';

export const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the Hero section (approx 600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOffer = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <>
      {/* DESKTOP VERSION (Bottom Right Floating Glass Card) */}
      <div className="hidden md:flex fixed bottom-8 right-8 z-50 animate-fade-in-up">
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4 w-[380px] transition-all hover:bg-black/70">
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-lg">Pronto para começar?</span>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#73FF00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#73FF00]"></span>
            </span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Junte-se a mais de 500 artistas e domine os charts.
          </p>
          <Button variant="primary" onClick={scrollToOffer} className="py-3 px-6 text-base font-bold w-full shadow-[0_0_20px_rgba(115,255,0,0.2)]">
            Quero minha vaga
          </Button>
        </div>
      </div>

      {/* MOBILE VERSION (Fixed Bottom Bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-t border-white/10 p-4 pb-6 safe-area-bottom animate-slide-up">
        <div className="flex items-center justify-between gap-4">
          {/* Simple Logo */}
          <div className="flex items-center gap-2">
            <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/Logo.png" alt="Logo" width={100} height={100} />
          </div>

          {/* Button */}
          <Button variant="cta" onClick={scrollToOffer} className="py-2 px-6 text-xs flex-1">
            Garantir Acesso
          </Button>
        </div>
      </div>
    </>
  );
};