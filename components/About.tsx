import React from 'react';
import { ArrowRight, Users } from 'lucide-react';

export const About: React.FC = () => {
    const scrollToOffer = () => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-24 bg-white text-black relative z-20 w-full rounded-[1rem] md:rounded-[2rem] overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">

                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left Content */}
                    <div className="w-full lg:w-6/12 relative">
                        <div className="relative">

                            {/* Standardized Subtitle (Dark text for white bg) */}
                            <div className="flex items-center gap-2 mb-6">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC] text-xl font-bold">✦</span>
                                <span className="text-gray-500 uppercase tracking-widest text-sm font-bold">Mentora</span>
                            </div>

                            {/* Headline */}
                            <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight leading-none">
                                Bia <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#02B39E] to-[#01F9DC]">Song</span>
                            </h2>

                            {/* Bio Text */}
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium mb-10">
                                <p>
                                    Bia Song é mineira, nascida e criada no Vale do Jequitinhonha, entre instrumentos musicais e grandes sonhos. Desde cedo entendeu que a arte vai além do palco ela também precisa ser protegida, valorizada e administrada com inteligência. Hoje, é sócia-fundadora da ObraDigital, empresa referência na administração de direitos autorais que gerencia mais de 6.000 obras de mais de 200 artistas independentes.
                                </p>
                                <p>
                                    Com uma trajetória que começou na ONErpm, onde atuou como Coordenadora e liderou a expansão da empresa em Belo Horizonte MG, Bia Song acumulou conhecimento prático sobre os desafios enfrentados por artistas independentes. Foi ali que desenvolveu sua visão de um mercado mais transparente, justo e sustentável pilares que carrega em todos os seus projetos.
                                </p>
                                <p>
                                    Atualmente, também é sócia e gestora de carreira do cantor MC Braz, um dos nomes em ascensão no funk nacional, e participa ativamente da construção de projetos voltados para o fortalecimento da cena musical brasileira, com foco especial em artistas de comunidades e regiões tradicionalmente subvalorizadas pela indústria.
                                </p>
                                <p>
                                    Bia Song une estratégia, sensibilidade artística e visão empreendedora para transformar a forma como artistas lidam com seus direitos, sua carreira e seu futuro.
                                </p>
                            </div>

                            {/* CTA Button */}
                            <div className="mb-10">
                                <button
                                    onClick={scrollToOffer}
                                    className="inline-flex items-center gap-2 bg-black text-white px-8 py-5 rounded-full font-bold uppercase tracking-wide hover:bg-gray-800 transition-all shadow-xl hover:scale-105"
                                >
                                    Quero aprender com a Bia
                                    <ArrowRight size={20} className="text-[#73FF00]" />
                                </button>
                            </div>

                        </div>
                    </div>

                    {/* Right Image Grid */}
                    <div className="w-full lg:w-6/12 flex justify-center lg:justify-end">
                        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4 w-full max-w-2xl">

                            {/* Main Large Image */}
                            <div className="col-span-2 md:col-span-7 relative group overflow-hidden rounded-[2rem] shadow-2xl aspect-[4/5] md:aspect-auto md:h-[600px]">
                                <img
                                    src="https://site.biasong.com.br/wp-content/uploads/2026/01/MC-Braz.jpeg"
                                    alt="Bia Song Portrait"
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                            </div>

                            {/* Two Smaller Images Column/Row */}
                            <div className="col-span-2 md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4 md:h-[600px]">
                                <div className="relative group overflow-hidden rounded-[1.5rem] md:rounded-[2rem] shadow-xl aspect-square md:aspect-auto md:h-full">
                                    <img
                                        src="https://site.biasong.com.br/wp-content/uploads/2026/01/bia4.jpg"
                                        alt="Bia Song Business"
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                                </div>
                                <div className="relative group overflow-hidden rounded-[1.5rem] md:rounded-[2rem] shadow-xl aspect-square md:aspect-auto md:h-full">
                                    <img
                                        src="https://site.biasong.com.br/wp-content/uploads/2026/01/bia3.jpg"
                                        alt="Music Studio"
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};