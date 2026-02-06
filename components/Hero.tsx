import React, { useEffect } from 'react';
import { Button } from './ui/Button';
import { CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToOffer = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Inject the Vturb script dynamically to ensure the video loads
  useEffect(() => {
    const scriptId = 'scr_691b201dd7bb68d8e32e4a89';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      // This is the specific script URL for the video ID provided (691b201dd7bb68d8e32e4a89)
      script.src = "https://scripts.converteai.net/86ad8771-657c-4660-99be-fcff012c81a0/players/691b201dd7bb68d8e32e4a89/player.js";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  const benefits = [
    "Plataformas digitais: A chance mais democrática",
    "Passo a passo para playlists editoriais",
    "Lançamento profissional sem gravadora",
    "Método 3Cs: Plays em carreira"
  ];

  return (
    <section className="relative pt-4 pb-12 md:pt-8 md:pb-20 overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#73FF00]/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Connection Glow to next section (Bottom Right) */}
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#01F9DC]/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center text-center">

        <div className="space-y-2 max-w-4xl mx-auto flex flex-col items-center">
          <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/Logo.png" alt="Logo" className="w-32 md:w-32 mb-4" />

          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black leading-tight text-white tracking-tight">
            Sua música <span className="text-gray600 decoration-[#73FF00] decoration-4">não falhou.</span><br />
            Ela só nunca foi lançada do <span className="text-gradient">jeito certo.</span>
          </h1>

          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed font-medium">
            O método para entrar nas playlists editoriais e transformar plays em renda — <strong className="text-white">sem gravadora e sem viralizar.</strong>
          </p>

          {/* Benefits Grid - Centered (Simplified for space) */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {benefits.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="text-[#73FF00] shrink-0" size={14} />
                <span className="text-gray-400 text-[10px] md:text-xs font-medium text-left">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Container - Vturb Implementation */}
        <div className="w-full max-w-4xl mt-2 relative">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#121212] shadow-[0_20px_50px_-12px_rgba(115,255,0,0.15)] group">

            {/* Vturb Smartplayer Code */}
            {/* @ts-ignore */}
            <div id="vid_691b201dd7bb68d8e32e4a89" style={{ position: 'relative', width: '100%', padding: '56.25% 0 0' }}>
              <img id="thumb_691b201dd7bb68d8e32e4a89" src="https://images.converteai.net/86ad8771-657c-4660-99be-fcff012c81a0/players/691b201dd7bb68d8e32e4a89/thumbnail.jpg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} alt="thumbnail" />
              <div id="backdrop_691b201dd7bb68d8e32e4a89" style={{ WebkitBackdropFilter: 'blur(5px)', backdropFilter: 'blur(5px)', position: 'absolute', top: 0, height: '100%', width: '100%' }}></div>
            </div>

          </div>

          {/* Decoration Glow */}
          <div className="absolute -bottom-10 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#73FF00] to-transparent opacity-50 blur-sm"></div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="cta" onClick={scrollToOffer}>
            Quero Minha Música no Radar!
          </Button>
        </div>
      </div>
    </section>
  );
};