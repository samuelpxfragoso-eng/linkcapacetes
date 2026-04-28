import { motion } from 'motion/react';

export default function BacteriostaticSection() {
  return (
    <section className="py-24 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:flex-row-reverse">
        <div className="max-w-xl">
          <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Defesa de Longa Duração</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">TAXA BACTERIOSTÁTICA SUPERIOR A 99,9%</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">O sistema Link não apenas limpa, mas cria um escudo protetor que impede a reprodução de colônias bacterianas no interior do seu equipamento.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 border border-gray-800 rounded-xl">
              <div className="w-10 h-10 rounded bg-gray-900 flex items-center justify-center">⚡</div>
              <div>
                <h4 className="font-bold text-lg">TAXA DE INIBIÇÃO DIRETA</h4>
                <p className="text-gray-500 text-sm">Efeito residual prolongado.</p>
              </div>
            </div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/2 h-[300px] md:h-[500px] rounded-3xl overflow-hidden relative shadow-2xl shine-effect">
          <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1777252325/WhatsApp_Image_2026-04-26_at_9.50.04_PM_1_m6iiln.jpg" alt="Taxa Bacteriostática" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
