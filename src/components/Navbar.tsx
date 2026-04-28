export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 sticky top-0 z-50 bg-[#111]/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        {/* Placeholder for Logo - should be SVG or actual image */}
        <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1776996996/WhatsApp_Image_2026-04-23_at_11.02.25_PM_wyc9vy.jpg" alt="Logo Link" className="w-12 h-12 rounded-lg object-contain" />
        <span className="text-lg font-bold tracking-widest">LINK HIGIENIZADOR</span>
      </div>
      <div className="flex items-center gap-8">
        <span className="text-sm uppercase tracking-widest hidden md:block">Como Funciona</span>
        <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:scale-105 hover:bg-brand-gold transition-all duration-300">
          ENCONTRAR CABINA
        </button>
      </div>
    </nav>
  );
}
