import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    { title: "COLOQUE O CAPACETE", desc: "Insira o equipamento no compartimento central." },
    { title: "ESCOLHA O CICLO", desc: "Selecione o tipo de higienização na tela touch HD." },
    { title: "PAGAMENTO DIGITAL", desc: "Transação automática via terminal Nayax integrado." },
    { title: "RETIRADA PRONTA", desc: "Retire seu capacete seco e esterilizado." },
  ];
  return (
    <section className="py-24 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Fluxo de Experiência</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-16">O PRODUTO <br/>LINK HIGIENIZADOR</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1777251456/WhatsApp_Image_2026-04-26_at_9.50.03_PM_jwsofj.jpg" alt="Estação Link" className="bg-gray-800 rounded-3xl h-[300px] md:h-[500px] w-full object-cover shine-effect" />
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-6 border border-gray-800 rounded-2xl hover:border-brand-gold/30 transition-all cursor-pointer group">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-gold transition-colors">0{index + 1} {step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
