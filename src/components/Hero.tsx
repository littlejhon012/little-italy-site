import { motion } from "motion/react";

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 transform hover:scale-100 transition-transform duration-[20s] ease-out"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white mt-16 md:mt-0">
        <motion.p 
          className="text-amber-400 text-sm md:text-base font-sans tracking-[0.25em] uppercase mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          O Encontro Perfeito
        </motion.p>
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Tradição que <br /> <span className="text-amber-500 italic">Emociona</span>
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl text-stone-300 font-sans max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Descubra a essência da verdadeira pizza artesanal. Um refúgio acolhedor onde ingredientes premium e amor de família se encontram na sua mesa.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="https://wa.me/5511991666787?text=Ol%C3%A1,%20gostaria%20de%20fazer%20uma%20reserva!" target="_blank" rel="noopener noreferrer">
            <button className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-8 py-4 uppercase tracking-[0.15em] font-bold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl shadow-amber-900/50">
              Garanta Sua Mesa
            </button>
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="text-stone-400 text-xs tracking-widest uppercase mb-2 font-sans">Role para descobrir</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-stone-400 to-transparent" />
      </motion.div>
    </section>
  );
}
