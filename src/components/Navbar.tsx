import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-stone-950/95 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-white">
        <a href="#home" className="flex items-center gap-3">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTivTiMaSmo2z4B9fkdyoS7yGfwlebhu8bOZXgG-favlNUjULBx"
            alt="Little Italy"
            className="w-10 h-10 rounded-full border border-amber-500/50"
            referrerPolicy="no-referrer"
          />
          <span className="text-xl font-serif font-bold tracking-widest text-amber-500 hidden sm:block">
            LITTLE ITALY
          </span>
        </a>
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-wider font-medium">
          <a href="#about" className="hover:text-amber-500 transition-colors">História</a>
          <a href="#menu" className="hover:text-amber-500 transition-colors">Pizzas</a>
          <a href="#testimonials" className="hover:text-amber-500 transition-colors">Clientes</a>
        </div>
        <a 
          href="https://wa.me/5511991666787" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:inline-flex border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-stone-950 px-6 py-2 rounded-none transition-all font-medium text-sm tracking-widest uppercase"
        >
          Reserva Mágica
        </a>
      </div>
    </motion.nav>
  );
}
