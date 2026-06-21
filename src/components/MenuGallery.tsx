import { motion } from "motion/react";

const pizzas = [
  {
    name: "Margherita di Savoia",
    desc: "Molho de tomate San Marzano orgânico, fior di latte, azeite extra virgem e manjericão fresco.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop"
  },
  {
    name: "Pepperoni Speciale",
    desc: "Pepperoni artesanal defumado sobre uma base de fior di latte cremosa com toques de mel levemente apimentado.",
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop"
  },
  {
    name: "Rústica da Calabria",
    desc: "Linguiça calabresa curada, cebola roxa marinada, orégano selvagem e parmesão envelhecido.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop"
  },
  {
    name: "Burrata Dourada",
    desc: "Burrata italiana fresca servida inteira sobre pesto de manjericão, confit de tomates cereja e amêndoas torradas.",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
  }
];

export function MenuGallery() {
  return (
    <section id="menu" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-amber-500 tracking-widest text-sm uppercase mb-4 font-semibold">Galeria de Sabores</h3>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Obras-Primas do Nosso Forno</h2>
          <p className="text-stone-400 font-light">Explosão de texturas, contrastes apaixonantes e aromas que despertam a memória afetiva.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pizzas.map((pizza, i) => (
            <motion.div 
              key={i}
              className="group relative overflow-hidden h-[400px] cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <img 
                src={pizza.img} 
                alt={pizza.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h4 className="text-white font-serif text-3xl mb-3">{pizza.name}</h4>
                <p className="text-stone-300 font-light text-sm max-w-sm transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {pizza.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <a 
              href="https://wa.me/5511991666787" 
              className="inline-block border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-stone-950 px-10 py-4 uppercase tracking-[0.15em] font-bold text-sm transition-all"
            >
              Ver Menu Completo no WhatsApp
            </a>
        </div>
      </div>
    </section>
  );
}
