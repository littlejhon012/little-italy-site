import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/5511991666787?text=Ol%C3%A1,%20gostaria%20de%20fazer%20uma%20reserva%20na%20Little%20Italy!"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center p-4 bg-amber-500 text-stone-950 rounded-full shadow-2xl hover:bg-amber-400 transition-colors"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring" }}
      aria-label="Reservar pelo WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </motion.a>
  );
}
