import { motion } from "motion/react";

export default function Marquee() {
  return (
    <div className="bg-[#FFD700] text-black text-sm font-bold py-2 overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-block"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        <span className="mx-4">• ELIMINAÇÃO DE 99.9% DE BACTÉRIAS</span>
        <span className="mx-4">• TECNOLOGIA DE FUMAÇA TÉCNICA 360°</span>
        <span className="mx-4">• SECAGEM DUPLEX 3D</span>
        <span className="mx-4">• PRONTO PARA PILOTAR</span>
        <span className="mx-4">• LIMPEZA PROFUNDA EM 5 MINUTOS</span>
        {/* Repeat to ensure continuous look */}
        <span className="mx-4">• ELIMINAÇÃO DE 99.9% DE BACTÉRIAS</span>
        <span className="mx-4">• TECNOLOGIA DE FUMAÇA TÉCNICA 360°</span>
        <span className="mx-4">• SECAGEM DUPLEX 3D</span>
        <span className="mx-4">• PRONTO PARA PILOTAR</span>
        <span className="mx-4">• LIMPEZA PROFUNDA EM 5 MINUTOS</span>
      </motion.div>
    </div>
  );
}
