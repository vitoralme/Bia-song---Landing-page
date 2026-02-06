import React from 'react';
import { Button } from './ui/Button';
import { Check, ShieldCheck, CreditCard } from 'lucide-react';

export const LeadForm: React.FC = () => {
    return (
        <section id="pricing" className="py-20 relative overflow-hidden">

            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#73FF00]/10 blur-[100px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[550px] bg-[#73FF00]/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-2xl relative z-10">

                {/* The Card */}
                <div className="bg-[#0f0f0f]/90 backdrop-blur-xl border border-white/10 rounded-[2rem] shadow-2xl relative overflow-hidden group">

                    {/* Top Border Gradient */}
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#73FF00] to-transparent opacity-70"></div>

                    <div className="px-8 py-10 md:px-12 md:py-12 text-center">

                        {/* Standardized Subtitle - Centered */}
                        <div className="flex justify-center mb-6">
                            <div className="flex items-center gap-2">
                                <span className="text-[#73FF00] text-lg">✦</span>
                                <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Investimento</span>
                            </div>
                        </div>

                        {/* Header Logo Area */}
                        <div className="mb-8">
                            <h3 className="text-4xl font-black text-white tracking-tighter uppercase">
                                Do Zero <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC]">Aos Charts</span>
                            </h3>
                            <div className="flex justify-center gap-4 mt-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                <span>Estratégia</span>
                                <span>•</span>
                                <span>Lançamento</span>
                                <span>•</span>
                                <span>Carreira</span>
                            </div>
                        </div>

                        {/* Pricing Block */}
                        <div className="mb-8">
                            <p className="text-gray-500 text-sm line-through decoration-gray-500 mb-2">De R$ 679,00</p>
                            <div className="flex flex-col items-center leading-none">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-white text-xl font-medium uppercase">POR 12X</span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#73FF00] to-[#01F9DC] text-[2rem] md:text-7xl font-black tracking-tighter">
                                        R$ 10,03
                                    </span>
                                </div>
                                <p className="text-[#01F9DC] text-xl mt-3 font-bold uppercase tracking-wide">ou R$ 97,00 à vista</p>
                            </div>
                        </div>

                        <p className="text-gray-300 font-medium mb-8">Você vai receber:</p>

                        {/* Benefits List */}
                        <div className="text-left space-y-4 mb-10">
                            {[
                                "Acesso imediato e vitalício às aulas",
                                "Método validado: Do Zero ao Editorial",
                                "Bônus 1: Checklist de Lançamento",
                                "Bônus 2: Módulo Direito Autoral",
                                "Acesso à comunidade de alunos",
                                "Suporte para dúvidas na plataforma"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full border border-[#73FF00]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#73FF00] bg-[#73FF00]/5">
                                        <Check size={12} strokeWidth={3} />
                                    </div>
                                    <span className="text-gray-300 text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <Button variant="primary" fullWidth className="py-2 text-lg shadow-[0_20px_40px_rgba(115,255,0,0.2)] hover:scale-[1.02] transition-transform active:scale-[0.98] mb-8 font-black uppercase tracking-widest">
                            Liberar Acesso às Aulas!
                        </Button>

                        {/* Footer Icons */}
                        <div className="border-t border-white/5 pt-8">
                            <div className="flex justify-center items-center gap-5 mb-6 grayscale opacity-60">
                                <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/MasterCard_Logo.svg_.png" alt="Logo" width={40} height={40} loading="lazy" />
                                <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/visa-17.png" alt="Logo" width={40} height={40} loading="lazy" />
                                <img src="https://site.biasong.com.br/wp-content/uploads/2026/01/logo-pix.png" alt="Logo" width={40} height={40} loading="lazy" />
                            </div>

                            <div className="flex flex-col gap-3 justify-center items-center text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={14} className="text-[#73FF00]" />
                                    Compra 100% Segura
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={14} className="text-[#73FF00]" />
                                    Garantia Incondicional 15 Dias
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};