import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { openWhatsAppGeneral } from "../utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <motion.button
      onClick={() => openWhatsAppGeneral()}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-laju-ink px-5 py-4 text-white shadow-soft"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="hidden font-display text-sm font-medium sm:inline">Fale conosco</span>
    </motion.button>
  );
}
