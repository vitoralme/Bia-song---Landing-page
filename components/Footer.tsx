import React from 'react';
import { ShieldCheck, Play } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080808] py-8 border-t border-white/5 relative z-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">

          {/* Left: Logo Brand */}
          <div className="flex items-center gap-3 group cursor-default">
            <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/Logo.png" alt="Logo" width={100} height={100} />
          </div>

          {/* Center: Copyright */}
          <p className="text-gray-500 text-xs md:text-sm font-medium text-center md:text-left order-3 md:order-2">
            Do Zero aos Charts – Bia Song | Todos os direitos reservados © 2025.
          </p>

          {/* Right: Privacy Link */}
          <a href="#" className="flex items-center gap-2 text-white hover:text-[#73FF00] transition-colors group order-2 md:order-3">
            <div className="p-1 rounded-full border border-gray-700 group-hover:border-[#73FF00] transition-colors">
              <ShieldCheck size={14} className="text-[#73FF00]" />
            </div>
            <span className="text-sm font-bold underline decoration-gray-700 underline-offset-4 group-hover:decoration-[#73FF00]">Desenvolvido por <span className="font-light text-gray-400"></span></span>
          </a>

        </div>
      </div>
    </footer>
  );
};