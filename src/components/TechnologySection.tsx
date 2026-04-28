import { motion } from 'motion/react';

export default function TechnologySection() {
  return (
    <section className="py-24 px-8 bg-[#111]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Funcionamento do Sistema</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">TECNOLOGIA DE NÉVOA SECA (DRY FOG)</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">Baseado em um processo de nebulização de alta performance, o sistema Link garante esterilização total sem encharcar o acolchoado.</p>
          <div className="space-y-6">
            {['Névoa Ultra-Fina', 'Ação 360° Real', 'Esterilização Total', 'Pronto para uso'].map((item) => (
              <div key={item} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">⚡</div>
                <span className="font-bold text-lg">{item.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full lg:w-1/2 h-[300px] md:h-[500px] bg-gray-800 rounded-3xl overflow-hidden relative shadow-2xl shine-effect">
          <video src="https://res.cloudinary.com/dqukldtq1/video/upload/v1777252106/video_Grok_00010__ggildd.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
          <div className="absolute top-4 right-4 bg-brand-gold/10 text-brand-gold px-3 py-1 rounded-full text-xs font-bold animate-pulse">LIVE RENDER</div>
        </motion.div>
      </div>
    </section>
  );
}
