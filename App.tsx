import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { PainPoints } from './components/PainPoints';
import { Process } from './components/Process';
import { TargetAudience } from './components/TargetAudience';
import { About } from './components/About';
import { LeadForm } from './components/LeadForm';
import { Guarantee } from './components/Guarantee';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';

const App: React.FC = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col font-sans text-white">
      <main className="flex-grow">
        <Hero />
        <Marquee />
        <PainPoints /> {/* Depoimentos */}
        <Process /> {/* Explicação e Módulos */}
        <TargetAudience /> {/* Para quem é */}
        <About />
        <LeadForm /> {/* Preço */}
        <Guarantee /> {/* Nova seção de Garantia */}
        <FAQ />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default App;