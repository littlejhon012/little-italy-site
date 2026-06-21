import { motion } from "motion/react";

export function Inspiration() {
  return (
    <section className="py-24 bg-stone-900 relative border-y border-stone-800">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2 
          className="text-3xl md:text-5xl font-serif text-white leading-relaxed italic"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          "Inspirada nos vibrantes bairros italianos da Califórnia e NY, a <span className="text-amber-500 font-bold not-italic tracking-wider uppercase text-2xl md:text-4xl">Little Italy</span> traz a autêntica cultura e a tradição apaixonada dos imigrantes italianos na América."
        </motion.h2>
      </div>
    </section>
  );
}
