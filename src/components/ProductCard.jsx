import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import { openWhatsAppInterest } from "../utils/whatsapp";
import ProductModal from "./ProductModal";

export default function ProductCard({ produto, index = 0 }) {
  const [hover, setHover] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);
  const { isFavorito, toggleFavorito } = useFavorites();
  const favorito = isFavorito(produto.id);

  return (
    <>
      <motion.article
        className="group relative flex flex-col"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-laju-mist">
          <motion.img
            src={produto.imagem}
            alt={produto.nome}
            className="absolute inset-0 h-full w-full object-cover"
            animate={{ opacity: hover ? 0 : 1, scale: hover ? 1.06 : 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.img
            src={produto.imagemHover || produto.imagem}
            alt={`${produto.nome} - verso`}
            className="absolute inset-0 h-full w-full object-cover"
            animate={{ opacity: hover ? 1 : 0, scale: hover ? 1.06 : 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* badges */}
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {produto.novo && (
              <span className="rounded-full bg-laju-rose px-3 py-1 font-display text-[10px] uppercase tracking-widest2 text-white shadow-sm">
                Novo
              </span>
            )}
          </div>

          {/* quick actions */}
          <motion.div
            className="absolute right-4 top-4 flex flex-col gap-2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: hover ? 1 : 0, x: hover ? 0 : 10 }}
            transition={{ duration: 0.35 }}
          >
            <button
              onClick={() => toggleFavorito(produto.id)}
              aria-label="Favoritar"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-laju-ink shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              <Heart size={15} className={favorito ? "fill-laju-rose text-laju-rose" : ""} />
            </button>
            <button
              onClick={() => setModalAberto(true)}
              aria-label="Ver detalhes"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-laju-ink shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              <Eye size={15} />
            </button>
          </motion.div>

          {/* interest CTA slides up on hover */}
          <motion.button
            onClick={() => openWhatsAppInterest(produto)}
            className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 rounded-full bg-white/95 py-3 font-display text-xs font-medium uppercase tracking-wide text-laju-ink shadow-card backdrop-blur-sm"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 16 }}
            transition={{ duration: 0.35 }}
          >
            <ShoppingBag size={14} />
            Tenho interesse
          </motion.button>
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] uppercase tracking-widest2 text-laju-ink-soft/70">
              {produto.categoria}
            </span>
            <h3 className="font-display text-[15px] font-medium text-laju-ink">{produto.nome}</h3>
          </div>
          <span className="whitespace-nowrap font-display text-[15px] font-semibold text-laju-rose-deep">
            {produto.preco}
          </span>
        </div>
      </motion.article>

      <ProductModal
        produto={modalAberto ? produto : null}
        onClose={() => setModalAberto(false)}
        isFavorito={favorito}
        onToggleFavorito={toggleFavorito}
      />
    </>
  );
}
