import { motion } from 'motion/react';

export default function DryingSection() {
  return (
    <section className="py-24 px-8 bg-[#111]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Engenharia Térmica</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">SECAGEM TRIDIMENSIONAL DE ALTA POTÊNCIA</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">A tecnologia que permite o uso imediato. O ar quente envolve o equipamento em um fluxo circular contínuo, penetrando nas espumas mais densas.</p>
        </div>
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/2 h-[300px] md:h-[500px] rounded-3xl overflow-hidden relative shadow-2xl shine-effect">
          <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1777252658/WhatsApp_Image_2026-04-26_at_9.50.03_PM_1_bdfcs4.jpg" alt="Secagem Tridimensional" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
