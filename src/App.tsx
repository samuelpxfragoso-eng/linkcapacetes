/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import Marquee from './components/Marquee';
import Navbar from './components/Navbar';
import HowItWorks from './components/HowItWorks';
import TechnologySection from './components/TechnologySection';
import BacteriostaticSection from './components/BacteriostaticSection';
import DryingSection from './components/DryingSection';
import LaundrySection from './components/LaundrySection';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="bg-[#111] min-h-screen text-white">
      <Marquee />
      <Navbar />
      <main>
        <section className="px-8 py-12 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Tecnologia 360° disponível</span>
            <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">SEU CAPACETE <span className="text-blue-500">NOVO DE NOVO.</span></h1>
            <p className="text-gray-400 text-base md:text-lg max-w-lg mb-10 leading-relaxed">Refine a experiência de pilotagem com a revolução da <span className="font-bold text-white">Limpeza por Fumaça Técnica</span>. Desinfecção profunda em minutos, sem umidade e com máxima segurança.</p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <button className="bg-brand-gold text-black px-8 py-4 rounded-full font-bold hover:scale-105 shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                COMEÇAR LIMPEZA
              </button>
              <button className="border border-gray-600 px-8 py-4 rounded-full font-bold hover:bg-white/5 transition-colors">
                FICHA TÉCNICA
              </button>
            </div>
          </motion.div>
          <div className="w-full lg:w-1/2 h-[300px] md:h-[450px] bg-gray-800 rounded-3xl overflow-hidden relative shadow-2xl shine-effect">
            <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1777251445/WhatsApp_Image_2026-04-26_at_9.50.04_PM_3_drd1a8.jpg" alt="Equipamento Link" className="w-full h-full object-cover" />
          </div>
        </section>
        <HowItWorks />
        <TechnologySection />
        <BacteriostaticSection />
        <DryingSection />
        <LaundrySection />
      </main>
      <Footer />
    </div>
  );
}
