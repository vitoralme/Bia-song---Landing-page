import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Play, ChevronDown, ChevronUp, BookOpen, Clock, Star, Zap, HardDrive, Layout, Target, BarChart3, GraduationCap, Lock } from 'lucide-react';

interface Lesson {
    title: string;
    duration?: string;
    isHighlight?: boolean;
}

interface Module {
    id: number;
    label: string;
    title: string;
    lessons: Lesson[];
    icon: React.ReactNode;
}

export const Process: React.FC = () => {
    const [expandedModule, setExpandedModule] = useState<number | null>(1);

    const modules: Module[] = [
        {
            id: 1,
            label: "Módulo 01",
            title: "Apresentação e Boas-vindas",
            icon: <Star className="text-[#73FF00]" size={24} />,
            lessons: [
                { title: "Vídeo 1 – Boas-vindas" },
                { title: "Vídeo 2 - Apresentação" },
                { title: "Vídeo 3 - Sobre o Suporte do Curso" }
            ]
        },
        {
            id: 2,
            label: "Módulo 02",
            title: "Antes de pôr a mão na massa, planeje!",
            icon: <Target className="text-[#01F9DC]" size={24} />,
            lessons: [
                { title: "Vídeo 3 - Como as pessoas consomem música" },
                { title: "Vídeo 4 – DSPs" },
                { title: "Vídeo 5 – Sobre o Spotify" },
                { title: "Vídeo 6 – O que é um planejamento de carreira" },
                { title: "Vídeo 7 – Por que todo mundo está lançando single?" },
                { title: "Vídeo 8 – Método 3Cs" },
                { title: "Vídeo 9 – Criar um lançamento do zero com objetivos metas." },
                { title: "Vídeo 10 – Check-up de lançamento para evitar erros", isHighlight: true }
            ]
        },
        {
            id: 3,
            label: "Módulo 03",
            title: "Pitch na prática",
            icon: <Layout className="text-[#73FF00]" size={24} />,
            lessons: [
                { title: "Vídeo 11 – O que é Pitch e porque fazer" },
                { title: "Vídeo 12 – Informações (extremamente) importantes sobre o Pitch" },
                { title: "Vídeo 13 – O que os curadores pensam?" },
                { title: "Vídeo 14 - 500 caracteres não suficientes?" },
                { title: "Vídeo 15 – Truque de descrição de playlists" },
                { title: "Vídeo 16 – Como fazer um pitch na prática (Spotify)", isHighlight: true },
                { title: "Vídeo 17 – Como fazer um Pitch na prática (Amazon)", isHighlight: true }
            ]
        },
        {
            id: 4,
            label: "Módulo 04",
            title: "Charts na Prática",
            icon: <BarChart3 className="text-[#01F9DC]" size={24} />,
            lessons: [
                { title: "Vídeo 18 – Desvendando os Charts" },
                { title: "Vídeo 19 – Como acessar os Charts na prática" },
                { title: "Vídeo 20 – Checklist final: você tem o necessário para entrar nos Charts?" },
                { title: "Vídeo 21 – Mercado de playlist de usuários" },
                { title: "Vídeo 22 – Parabéns!" }
            ]
        },
        {
            id: 5,
            label: "Bônus 01",
            title: "Storytelling no Pitch",
            icon: <Zap className="text-[#73FF00]" size={24} />,
            lessons: [
                { title: "Bônus 1 - Storytelling do Pitch" }
            ]
        },
        {
            id: 6,
            label: "Bônus 02",
            title: "Como se manter nas playlists",
            icon: <Zap className="text-[#01F9DC]" size={24} />,
            lessons: [
                { title: "Bônus 2 - Como se manter em uma playlist Editorial" }
            ]
        }
    ];

    const scrollToOffer = () => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-24 relative overflow-hidden bg-[#080808]">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#73FF00]/5 blur-[120px] rounded-full pointer-events-none -z-0"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">

                {/* Header Section */}
                <div className="text-center mb-20">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <GraduationCap className="text-[#73FF00]" size={20} />
                        <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Conteúdo Completo</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6 mt-2">
                        Dentro da nossa <span className="text-gradient">Plataforma</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
                        O passo a passo estratégico dividido em módulos práticos para você dominar o mercado musical.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto space-y-4">
                    {modules.map((module) => (
                        <div
                            key={module.id}
                            className={`overflow-hidden rounded-[1.5rem] border transition-all duration-300 h-fit ${expandedModule === module.id
                                ? 'border-[#73FF00]/30 bg-[#121212] shadow-[0_0_30px_rgba(115,255,0,0.1)]'
                                : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                                }`}
                        >
                            <button
                                onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                                className="w-full px-8 py-6 flex items-center justify-between gap-4 text-left font-bold"
                            >
                                <div className="flex items-center gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${expandedModule === module.id ? 'bg-[#73FF00]/10' : 'bg-white/5'
                                        }`}>
                                        {module.icon}
                                    </div>
                                    <div>
                                        <span className="text-[#73FF00] text-xs uppercase tracking-widest block mb-1">{module.label}</span>
                                        <h3 className="text-xl md:text-2xl text-white tracking-tight leading-tight">{module.title}</h3>
                                    </div>
                                </div>
                                <div className="shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                                    {expandedModule === module.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                            </button>

                            <div
                                className={`transition-all duration-500 ease-in-out ${expandedModule === module.id ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 px-0 py-0'
                                    }`}
                            >
                                <div className="px-8 pb-8 pt-2 space-y-2">
                                    {module.lessons.map((lesson, idx) => (
                                        <div
                                            key={idx}
                                            className={`flex items-center justify-between gap-4 py-3 px-3 rounded-xl border-b border-white/[0.05] group cursor-default last:border-0 transition-all duration-300 ${lesson.isHighlight ? 'bg-[#73FF00]/5 border border-[#73FF00]/20 shadow-[0_0_15px_rgba(115,255,0,0.05)]' : ''}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${lesson.isHighlight ? 'bg-[#73FF00]/20' : 'bg-white/5 group-hover:bg-[#73FF00]/20'}`}>
                                                    <Play size={14} className={`transition-colors ${lesson.isHighlight ? 'text-[#73FF00]' : 'text-gray-500 group-hover:text-[#73FF00]'}`} />
                                                </div>
                                                <div className="flex flex-col md:flex-row md:items-center gap-2">
                                                    <span className={`text-sm md:text-base font-medium transition-colors ${lesson.isHighlight ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                                                        {lesson.title}
                                                    </span>
                                                    {lesson.isHighlight && (
                                                        <span className="inline-flex items-center gap-1 bg-[#73FF00] text-black text-[10px] font-black px-2 py-0.5 rounded-full animate-pulse uppercase">
                                                            <Zap size={10} fill="currentColor" /> Aula Prática Chave
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <Lock size={16} className={`shrink-0 transition-colors ${lesson.isHighlight ? 'text-[#73FF00]' : 'text-gray-600 group-hover:text-[#73FF00]'}`} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};