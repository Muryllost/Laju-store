import { AnimatePresence, motion } from "framer-motion";
import { Heart, MessageCircle, X } from "lucide-react";
import { openWhatsAppInterest } from "../utils/whatsapp";

export default function ProductModal({ produto, onClose, isFavorito, onToggleFavorito }) {
  return (
    <AnimatePresence>
      {produto && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-laju-ink/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-soft md:grid-cols-2"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-laju-ink backdrop-blur-sm transition hover:bg-white"
              aria-label="Fechar"
            >
              <X size={18} />
            </button>

            <div className="relative h-72 md:h-full">
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="h-full w-full object-cover"
              />
              {produto.novo && (
                <span className="absolute left-4 top-4 rounded-full bg-laju-rose px-3 py-1 font-display text-[11px] uppercase tracking-widest2 text-white">
                  Novo
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 p-8 md:p-10">
              <div className="flex flex-col gap-3">
                <span className="eyebrow">{produto.categoria}</span>
                <h3 className="font-display text-2xl font-semibold text-laju-ink">{produto.nome}</h3>
                <p className="font-body text-sm leading-relaxed text-laju-ink-soft">{produto.descricao}</p>

                {produto.tamanhos && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {produto.tamanhos.map((t) => (
                      <span
                        key={t}
                        className="flex h-9 min-w-9 items-center justify-center rounded-full border border-laju-ink/15 px-3 font-display text-xs text-laju-ink-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-2xl font-semibold text-laju-rose-deep">
                  {produto.preco}
                </span>
                <button
                  onClick={() => onToggleFavorito(produto.id)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-laju-ink/15 transition hover:border-laju-rose"
                  aria-label="Favoritar"
                >
                  <Heart
                    size={18}
                    className={isFavorito ? "fill-laju-rose text-laju-rose" : "text-laju-ink"}
                  />
                </button>
              </div>

              <button
                onClick={() => openWhatsAppInterest(produto)}
                className="btn-primary w-full"
              >
                <MessageCircle size={16} />
                Tenho interesse
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
