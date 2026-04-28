export default function LaundrySection() {
  return (
    <section className="py-24 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <span className="text-brand-gold text-sm font-medium tracking-widest uppercase mb-4 block">Lavanderia Inteligente</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">CONHEÇA A LINK LAVANDERIA</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">Mais que limpeza de capacetes, oferecemos uma experiência completa de lavanderia self-service. Tecnologia de ponta para cuidar de suas roupas de forma rápida, eficiente e autônoma.</p>
          <a href="https://link-lavanderia.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-block bg-brand-gold text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-all">VISITAR SITE DA LAVANDERIA ➔</a>
        </div>
        <div className="w-full lg:w-1/2 h-[300px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl shine-effect">
          <video src="https://res.cloudinary.com/dqukldtq1/video/upload/v1777253864/link_grok_video_kxlmum.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
