export default function Footer() {
  return (
    <footer className="py-24 px-8 bg-[#111] border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <img src="https://res.cloudinary.com/dqukldtq1/image/upload/v1776996996/WhatsApp_Image_2026-04-23_at_11.02.25_PM_wyc9vy.jpg" alt="Logo Link" className="w-12 h-12 rounded-lg mb-4 object-contain" />
          <p className="text-gray-400 max-w-xs">Pioneira em tecnologia de higienização autônoma para motociclistas. Transformando a experiência de pilotagem através da saúde e inovação.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-green-500">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            SISTEMAS ONLINE - VERSÃO 2.4.0
          </div>
        </div>
        <div>
          <h5 className="font-bold mb-4 uppercase tracking-widest">Plataforma</h5>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li>Início</li>
            <li>Sobre nós</li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-4 uppercase tracking-widest">Suporte</h5>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li>0800 123 4567</li>
            <li>contato@linkcabinas.com.br</li>
            <li>F.A.Q</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-gray-600 text-xs flex justify-between">
        <p>© 2024 LINK HIGIENIZADOR DE CAPACETES. CODED FOR PERFORMANCE.</p>
        <div className="flex gap-4">
          <span>PRIVACIDADE</span>
          <span>TERMOS DE USO</span>
        </div>
      </div>
    </footer>
  );
}
