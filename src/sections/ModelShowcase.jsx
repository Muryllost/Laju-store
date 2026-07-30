import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProducts } from "../context/ProductsContext";

const AUTO_MS = 4200;

export default function ModelShowcase() {
  const { produtos } = useProducts();
  const looks = useMemo(() => {
    const destaques = produtos
      .filter((p) => p.destaqueHero)
      .sort((a, b) => (a.ordemHero || 0) - (b.ordemHero || 0));
    // se nenhuma peça estiver marcada como destaque, usa as 4 primeiras do catálogo
    return destaques.length > 0 ? destaques : produtos.slice(0, 4);
  }, [produtos]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const atual = looks[index] || produtos[0];

  useEffect(() => {
    if (paused || looks.length === 0) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % looks.length);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [paused, looks.length]);

  return (
    <div
      className="relative mx-auto flex w-full max-w-md flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* soft arch backdrop — signature shape */}
      <div className="absolute -top-10 left-1/2 h-[110%] w-[130%] -translate-x-1/2 rounded-[999px] bg-laju-arch" />
      <motion.div
        className="absolute -right-6 top-10 h-24 w-24 rounded-full bg-laju-rose-light/50 blur-2xl animate-float"
        aria-hidden
      />
      <motion.div
        className="absolute -left-8 bottom-24 h-28 w-28 rounded-full bg-laju-sand blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
        aria-hidden
      />

      {/* vertical "LOOK" tag — editorial signature */}
      <div className="absolute -left-4 top-10 z-20 hidden -rotate-90 items-center gap-3 md:flex">
        <span className="h-px w-10 bg-laju-ink/30" />
        <span className="font-display text-[11px] uppercase tracking-widest2 text-laju-ink-soft">
          Look {String(index + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}
        </span>
      </div>

      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[36px] bg-laju-mist shadow-soft">
        <AnimatePresence mode="wait">
          <motion.img
            key={atual.id}
            src={atual.imagem}
            alt={atual.nome}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </AnimatePresence>

        {/* floating info card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`info-${atual.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/85 p-4 backdrop-blur-md shadow-card"
          >
            <span className="text-[10px] uppercase tracking-widest2 text-laju-rose-deep">
              {atual.categoria}
            </span>
            <div className="mt-1 flex items-center justify-between gap-3">
              <h3 className="font-display text-[15px] font-semibold text-laju-ink">{atual.nome}</h3>
              <span className="whitespace-nowrap font-display text-[15px] font-semibold text-laju-rose-deep">
                {atual.preco}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* thumbnails */}
      <div className="mt-6 flex items-center justify-center gap-3">
        {looks.map((look, i) => (
          <button
            key={look.id}
            onClick={() => setIndex(i)}
            className="group relative h-16 w-12 overflow-hidden rounded-xl"
            aria-label={`Ver look ${look.nome}`}
          >
            <img
              src={look.imagem}
              alt={look.nome}
              className={`h-full w-full object-cover transition-all duration-500 ${
                i === index ? "opacity-100 scale-100" : "opacity-45 scale-95 group-hover:opacity-80"
              }`}
            />
            <span
              className={`pointer-events-none absolute inset-0 rounded-xl border-2 transition-colors duration-500 ${
                i === index ? "border-laju-rose" : "border-transparent"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
