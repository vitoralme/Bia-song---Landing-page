import React from 'react';
import { Play } from 'lucide-react';

export const PainPoints: React.FC = () => {
    return (
        <section className="px-6 py-20 relative overflow-hidden">

            {/* Background Flow Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#73FF00]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto max-w-7xl relative z-10">

                {/* Standardized Subtitle */}
                <div className="flex justify-center mb-6">
                    <div className="flex items-center gap-2">
                        <span className="text-[#73FF00] text-xl">✦</span>
                        <span className="text-gray-400 uppercase tracking-widest text-sm font-bold">Resultados Reais</span>
                    </div>
                </div>

                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-black mb-4 text-white tracking-tight">
                        Resultados <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC]">Comprovados</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
                        Não é sorte. É método. Veja quem aplicou e entrou nos charts.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Testimonial Card 1 */}
                    <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm rounded-[2rem] p-4 border border-white/5 hover:border-[#73FF00]/30 transition-all group shadow-lg">
                        <div className="relative rounded-[1.5rem] overflow-hidden aspect-video bg-zinc-900 mb-4">
                            <iframe
                                className="w-full h-full object-cover"
                                src="https://www.youtube.com/embed/_J-AvB1J8NE"
                                title="Mc Braz falando sobre a Bia Song"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="px-2 pb-2">
                            <h3 className="font-bold text-lg text-white">MC Braz</h3>
                            <p className="text-sm text-gray-500">"A estratégia mudou meu game no Spotify..."</p>
                        </div>
                    </div>

                    {/* Testimonial Card - Sofia Brasil (Replaces Stat Cards) */}
                    <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm rounded-[2rem] p-4 border border-white/5 hover:border-[#73FF00]/30 transition-all group shadow-lg">
                        <div className="relative rounded-[1.5rem] overflow-hidden aspect-video bg-zinc-900 mb-4">
                            <iframe
                                className="w-full h-full object-cover"
                                src="https://www.youtube.com/embed/w6943-T6GcA"
                                title="Sofia Brasil falando sobre a Bia Song"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="px-2 pb-2">
                            <h3 className="font-bold text-lg text-white">Sofia Brasil</h3>
                            <p className="text-sm text-gray-500">"Agora meu lançamento tem estratégia e resultado real."</p>
                        </div>
                    </div>

                    {/* Graph/Stats Image Card */}
                    <div className="lg:col-span-2 bg-[#1A1A1A]/80 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden shadow-lg relative group h-full min-h-[300px]">
                        <img
                            src="https://site.biasong.com.br/wp-content/uploads/2026/01/Deu-Samba-com-zoom-melhor.jpeg"
                            alt="Gráfico de Ouvintes Spotify"
                            loading="lazy"
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
                        <div className="absolute bottom-6 left-6 z-10">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-2 h-2 rounded-full bg-[#73FF00] animate-pulse"></div>
                                <p className="text-[#73FF00] text-xs font-bold uppercase tracking-wider">Dados Reais</p>
                            </div>
                            <p className="text-white font-bold text-xl md:text-2xl drop-shadow-lg">4.1M+ Ouvintes</p>
                            <p className="text-gray-400 text-sm font-medium mt-1">Crescimento de +1.195%</p>
                        </div>
                    </div>

                    {/* Testimonial Card 2 */}
                    <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm rounded-[2rem] p-4 border border-white/5 hover:border-[#73FF00]/30 transition-all group shadow-lg">
                        <div className="relative rounded-[1.5rem] overflow-hidden aspect-video bg-zinc-900 mb-4">
                            <iframe
                                className="w-full h-full object-cover"
                                src="https://www.youtube.com/embed/nzc6ftZWk5g"
                                title="Juliana Arv falando sobre a Bia Song"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="px-2 pb-2">
                            <h3 className="font-bold text-lg text-white">Juliana Arv</h3>
                            <p className="text-sm text-gray-500">"Entendi que não preciso viralizar para ter renda."</p>
                        </div>
                    </div>

                    {/* NEW ROW 1: Single image full width - Hidden on mobile */}
                    <div className="hidden lg:block lg:col-span-4 bg-[#1A1A1A]/80 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden shadow-lg relative group h-[300px] md:h-[500px]">
                        <img
                            src="https://site.biasong.com.br/wp-content/uploads/2026/01/Depoimento.jpeg"
                            alt="Spotify Dashboard Growth"
                            loading="lazy"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        />
                    </div>

                </div>
            </div>
        </section >
    );
};