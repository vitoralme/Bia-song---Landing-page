import React from 'react';
import { Check, X } from 'lucide-react';

export const TargetAudience: React.FC = () => {
    const withoutMethod = [
        "Lança músicas no escuro e ninguém ouve",
        "Gasta dinheiro com anúncios sem retorno",
        "Não entende as métricas do Spotify",
        "Sente frustração a cada lançamento fracassado",
        "Depende de sorte ou viralização no TikTok"
    ];

    const withMethod = [
        "Planejamento estratégico de 360º na carreira",
        "Investimento inteligente que retorna em fãs",
        "Como entrar em playlists",
        "Clareza do próximo passo e consistência",
        "Crescimento previsível e sustentável"
    ];

    return (
        <section className="py-24 relative overflow-hidden">

            {/* Connecting Background Glow (Bottom Left) */}
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#73FF00]/10 blur-[150px] rounded-full pointer-events-none translate-y-1/3 -translate-x-1/4"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">

                {/* Headline */}
                <div className="text-center mb-16 max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-tight text-white">
                        Com o <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC] italic">Do Zero aos Charts</span>, cada dia é mais produtivo, lucrativo e profissional.
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">

                    {/* CARD: SEM O MÉTODO (Dark Surface) */}
                    <div className="bg-[#121212]/80 backdrop-blur-md border border-white/5 text-gray-400 rounded-[2.5rem] p-8 md:p-12 relative group hover:border-white/10 transition-colors">
                        <div className="absolute top-8 right-8 text-[#222]">
                            <X size={100} strokeWidth={4} className="opacity-20" />
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4 text-center uppercase tracking-wider">
                            Sem o Método
                        </h3>

                        <ul className="space-y-6">
                            {withoutMethod.map((item, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                        <X size={14} className="text-red-500" strokeWidth={3} />
                                    </div>
                                    <p className="font-medium leading-tight">{item}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CARD: COM O MÉTODO (White Surface - High Contrast) */}
                    <div className="bg-white text-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-[0_0_50px_-12px_rgba(115,255,0,0.3)] relative transform md:-translate-y-4">
                        <div className="absolute top-8 right-8 text-[#73FF00]">
                            <Check size={100} strokeWidth={4} className="opacity-20" />
                        </div>

                        <h3 className="text-2xl font-black text-black mb-8 border-b border-gray-100 pb-4 text-center uppercase tracking-wider">
                            Com o Método
                        </h3>

                        <ul className="space-y-6">
                            {withMethod.map((item, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded bg-black flex items-center justify-center shrink-0 mt-0.5">
                                        <Check size={14} className="text-[#73FF00]" strokeWidth={4} />
                                    </div>
                                    <p className="font-bold leading-tight">{item}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};