import { motion } from "motion/react";
import { Flame, HeartHandshake, Star, ShieldCheck } from "lucide-react";

export function About() {
  const cards = [
    {
      icon: Flame,
      title: "Pizzas Exclusivas",
      desc: "Fermentação lenta de 72h e os processos artesanais garantem bordas perfeitas e uma digestibilidade incrível."
    },
    {
      icon: Star,
      title: "Produtos Premium",
      desc: "Dos tomates San Marzano às autênticas mozzarellas, cada ingrediente é selecionado buscando excelência absoluta."
    },
    {
      icon: HeartHandshake,
      title: "Atendimento Humanizado",
      desc: "Nossa equipe especializada cuida de cada detalhe com um sorriso, transformando sua visita em uma experiência única."
    },
    {
      icon: ShieldCheck,
      title: "Ambiente Higienizado",
      desc: "Cuidado absoluto com a sua segurança e bem-estar, mantendo processos de sanitização rigorosos nos salões e na cozinha."
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-950 text-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-amber-500 tracking-widest text-sm uppercase mb-4 font-semibold">Nossa Essência</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">A Arte de Servir e Emocionar</h2>
            <p className="text-lg text-stone-400 font-light mb-6 leading-relaxed">
              Acreditamos que preparar uma pizza é um ritual de amor. Desde o bater da massa até o calor intenso do nosso forno a lenha, preservamos processos que homenageiam nossos antepassados.
            </p>
            <p className="text-lg text-stone-400 font-light leading-relaxed mb-8">
              Na Little Italy, nosso foco vai além da culinária — temos o compromisso em oferecer um ambiente perfeito para sua noite. Desfrute de nossas mesas externas em dias agradáveis ou aqueça-se próximo à lareira no inverno. Oferecemos opções para todos, incluindo deliciosas criações vegetarianas, em um espaço desenhado para criar momentos inesquecíveis.
            </p>
            <a 
              href="https://wa.me/5511991666787" 
              className="inline-flex items-center text-amber-500 uppercase tracking-widest font-bold text-sm hover:text-white transition-colors group"
            >
              Fale com nossa equipe
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>

          <motion.div 
            className="flex gap-4 h-[500px]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-1/2 h-full overflow-hidden mt-8">
              <img 
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=2070&auto=format&fit=crop" 
                alt="Chef preparing pizza" 
                className="w-full h-full object-cover rounded-sm hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="w-1/2 h-full overflow-hidden mb-8">
              <img 
                src="https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop" 
                alt="Wood fired oven" 
                className="w-full h-full object-cover rounded-sm hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </motion.div>
        </div>

        {/* Services / Diferentials grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 bg-stone-900 border border-stone-800 hover:border-amber-500/30 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-stone-950 border border-stone-800 text-amber-500 mb-6 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
                <card.icon className="w-6 h-6" />
              </div>
              <h4 className="text-white font-serif text-xl mb-3">{card.title}</h4>
              <p className="text-stone-400 font-light text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
