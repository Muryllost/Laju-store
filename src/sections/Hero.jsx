import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import ModelShowcase from "./ModelShowcase";
import { openWhatsAppGeneral } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* ambient decorative shapes */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-laju-rose-pale blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-laju-sand blur-3xl" />

      <div className="section-pad relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className="flex flex-col gap-7">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow"
          >
            Coleção 2026 · Nova Estação
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-laju-ink md:text-6xl lg:text-[64px]"
          >
            Vista sua <span className="font-serif-accent text-laju-rose-deep">melhor</span> versão.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="max-w-md font-body text-lg text-laju-ink-soft"
          >
            Moda feminina que conecta gerações. Peças autorais, atemporais e feitas para acompanhar
            cada fase da sua história.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-2 flex flex-wrap items-center gap-4"
          >
            <button onClick={() => openWhatsAppGeneral()} className="btn-primary">
              <MessageCircle size={16} />
              Comprar pelo WhatsApp
            </button>
            <a href="#colecao" className="btn-outline">
              Ver coleção
              <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-laju-ink/10 pt-6 sm:gap-x-8"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-laju-ink">+5 mil</p>
              <p className="text-xs uppercase tracking-widest2 text-laju-ink-soft/70">Clientes vestidas</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-laju-ink">4.9★</p>
              <p className="text-xs uppercase tracking-widest2 text-laju-ink-soft/70">Avaliação média</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-laju-ink">100%</p>
              <p className="text-xs uppercase tracking-widest2 text-laju-ink-soft/70">Feito com afeto</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <ModelShowcase />
        </motion.div>
      </div>
    </section>
  );
}
