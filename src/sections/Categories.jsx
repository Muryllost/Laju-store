import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import categorias from "../data/categories.json";
import { useProducts } from "../context/ProductsContext";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { X } from "lucide-react";

export default function Categories() {
  const { produtos } = useProducts();
  const [ativo, setAtivo] = useState(null);

  const filtrados = useMemo(() => {
    if (!ativo) return [];
    return produtos.filter((p) => p.estilos?.includes(ativo));
  }, [ativo, produtos]);

  return (
    <section id="estilos" className="section-pad py-24 md:py-32">
      <SectionHeading
        eyebrow="Escolha seu estilo"
        title="Qual é o seu jeito de vestir hoje?"
        description="Selecione um estilo e veja a curadoria feita especialmente para o seu momento."
      />

      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {categorias.map((cat, i) => {
          const selecionado = ativo === cat.nome;
          return (
            <Reveal key={cat.nome} direction="scale" delay={i * 0.06}>
              <motion.button
                onClick={() => setAtivo(selecionado ? null : cat.nome)}
                whileHover={{ y: -6 }}
                className={`group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-[26px] shadow-soft transition-all duration-500 ${
                  selecionado ? "ring-2 ring-laju-rose ring-offset-2 ring-offset-laju-cream" : ""
                }`}
              >
                <img
                  src={cat.imagem}
                  alt={cat.nome}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-laju-ink/80 via-laju-ink/10 to-transparent" />
                <div className="relative z-10 flex flex-col gap-1 p-5 text-left">
                  <h3 className="font-display text-xl font-semibold text-white">{cat.nome}</h3>
                  <p className="text-xs text-white/75">{cat.descricao}</p>
                </div>
              </motion.button>
            </Reveal>
          );
        })}
      </div>

      <AnimatePresence>
        {ativo && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-14 flex items-center justify-between border-b border-laju-ink/10 pb-4">
              <h4 className="font-display text-lg font-medium text-laju-ink">
                Curadoria <span className="text-laju-rose-deep">{ativo}</span>{" "}
                <span className="text-laju-ink-soft/60">({filtrados.length} peças)</span>
              </h4>
              <button
                onClick={() => setAtivo(null)}
                className="flex items-center gap-1 text-sm text-laju-ink-soft hover:text-laju-rose-deep"
              >
                <X size={14} /> limpar filtro
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {filtrados.map((produto, i) => (
                <ProductCard key={produto.id} produto={produto} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
