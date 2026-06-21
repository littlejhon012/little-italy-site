import { MapPin, Phone, Instagram, Wine } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Wine className="w-12 h-12 mx-auto text-amber-500 mb-6" strokeWidth={1} />
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Tradição. Paixão. Little Italy.</h2>
            <p className="text-stone-400 font-light max-w-2xl mx-auto mb-10 text-lg">
              Deixe que nossa família cuide de cada detalhe da sua experiência, garantindo sabor autêntico e atendimento inesquecível.
            </p>
            <a 
              href="https://wa.me/5511991666787" 
              className="inline-flex items-center bg-amber-500 hover:bg-amber-400 text-stone-950 px-10 py-4 uppercase tracking-[0.15em] font-bold text-sm transition-all shadow-xl shadow-amber-900/20 hover:-translate-y-1"
            >
              Fazer Minha Reserva Agora
            </a>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 justify-between items-center text-center md:text-left text-sm font-light">
          
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTivTiMaSmo2z4B9fkdyoS7yGfwlebhu8bOZXgG-favlNUjULBx"
                alt="Little Italy"
                className="w-12 h-12 rounded-full border border-amber-500/30"
                referrerPolicy="no-referrer"
              />
              <span className="text-white font-serif tracking-widest text-xl">LITTLE ITALY</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-left"><MapPin className="w-8 h-8 md:w-5 md:h-5 text-amber-500 flex-shrink-0" /> R. Lino Coutinho, 236 - Ipiranga, São Paulo - SP</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-amber-500" /> (11) 2539-0910<br/>(11) 99166-6787</p>
              </div>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=R.+Lino+Coutinho,+236+-+Ipiranga,+São+Paulo+-+SP,+04207-000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-stone-700 hover:border-amber-500 text-stone-300 hover:text-amber-500 px-4 py-2 text-xs uppercase tracking-widest transition-colors"
                title="Traçar rota no Google Maps"
              >
                <MapPin className="w-3 h-3" />
                Como Chegar
              </a>
            </div>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="https://www.instagram.com/littleitalysp" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors"><Instagram className="w-6 h-6" /></a>
          </div>

          <div className="text-center md:text-right">
            <p>© {new Date().getFullYear()} Little Italy Pizzaria.</p>
            <p>Sabor que conecta e emociona.</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
