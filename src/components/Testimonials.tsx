import { motion } from "motion/react";

const reviews = [
  {
    name: "Carolina Ferreira",
    rating: 5,
    text: "O atendimento e a elegância deste lugar me conquistaram. Sem falar na pizza que é divinamente leve!"
  },
  {
    name: "Marcos Almeida",
    rating: 5,
    text: "Simplesmente a melhor pizzaria da região. A verdadeira crosta italiana, o molho no ponto. Perfeito."
  },
  {
    name: "Beatriz Nogueira",
    rating: 5,
    text: "Espaço acolhedor, romântico e uma pizza de pepperoni que derrete na boca. Voltarei em breve!"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-stone-900 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-amber-500 tracking-widest text-sm uppercase mb-4 font-semibold">O que Dizem</h3>
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Alegria à Mesa</h2>
        
        <div className="flex flex-col items-center justify-center mb-16 space-y-2">
          <div className="flex items-center text-amber-500">
             <span className="text-3xl font-serif font-bold text-white mr-3">4,8</span>
             {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 mx-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
          </div>
          <p className="text-stone-400 font-light text-sm uppercase tracking-widest"><span className="text-white font-medium">263</span> avaliações no Google</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-stone-950 p-10 border border-stone-800"
            >
              <div className="flex justify-center mb-6">
                {[...Array(rev.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-amber-500 mx-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-300 font-light italic mb-6 leading-relaxed">"{rev.text}"</p>
              <h5 className="text-amber-500 font-serif tracking-wide">{rev.name}</h5>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
