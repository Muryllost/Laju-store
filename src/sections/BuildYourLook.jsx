import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import SectionHeading from "../components/SectionHeading";
import { openWhatsAppGeneral } from "../utils/whatsapp";

// Combinações curadas manualmente a partir dos IDs do catálogo padrão — 100% visual, sem backend.
// Se o catálogo estiver vindo da planilha do Google com outros IDs, os combos sem
// nenhuma peça correspondente são simplesmente ocultados (veja fallback abaixo).
const COMBOS_PADRAO = [
  { titulo: "Trabalho com atitude", ids: [4, 10, 7] },
  { titulo: "Festa inesquecível", ids: [9, 13] },
  { titulo: "Fim de semana leve", ids: [2, 6] },
  { titulo: "Inverno aconchegante", ids: [8, 14, 7] },
];

export default function BuildYourLook() {
  const { produtos } = useProducts();
  const [ativo, setAtivo] = useState(0);

  const getProduto = (id) => produtos.find((p) => p.id === id);

  const combosValidos = useMemo(() => {
    const montados = COMBOS_PADRAO.map((c) => ({ ...c, pecas: c.ids.map(getProduto).filter(Boolean) })).filter(
      (c) => c.pecas.length > 0
    );
    // fallback: catálogo totalmente novo (planilha) sem os IDs esperados —
    // monta 2 combos automáticos a partir das categorias disponíveis.
    if (montados.length === 0 && produtos.length > 0) {
      return [
        { titulo: "Seleção do momento", pecas: produtos.slice(0, 3) },
        { titulo: "Favoritos da coleção", pecas: produtos.slice(3, 5) },
      ].filter((c) => c.pecas.length > 0);
    }
    return montados;
  }, [produtos]);

  const combo = combosValidos[ativo] || combosValidos[0];
  const pecas = combo?.pecas || [];
  const total = pecas.reduce((sum, p) => sum + Number(p.preco.replace(/[^\d,]/g, "").replace(",", ".")), 0);

  if (!combo) return null;

  return (
    <section className="section-pad py-24 md:py-32">
      <SectionHeading
        eyebrow="Monte seu look"
        title="Combinações prontas para se inspirar"
        description="Selecione um estilo de look e veja como as peças conversam entre si."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        {combosValidos.map((c, i) => (
          <button
            key={c.titulo}
            onClick={() => setAtivo(i)}
            className={`rounded-full border px-5 py-2.5 font-display text-sm transition-all duration-400 ${
              ativo === i
                ? "border-laju-ink bg-laju-ink text-white"
                : "border-laju-ink/15 text-laju-ink-soft hover:border-laju-rose"
            }`}
          >
            {c.titulo}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={ativo}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 rounded-[32px] card-surface p-6 md:grid-cols-[1.4fr_1fr] md:p-10"
        >
          <div className={`grid gap-4 ${pecas.length > 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-2"}`}>
            {pecas.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`overflow-hidden rounded-2xl ${i === 0 && pecas.length === 2 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}
              >
                <img src={p.imagem} alt={p.nome} className="h-full w-full object-cover" />
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl font-semibold text-laju-ink">{combo.titulo}</h3>
              <ul className="flex flex-col gap-3">
                {pecas.map((p) => (
                  <li key={p.id} className="flex items-center justify-between border-b border-laju-ink/10 pb-3 text-sm">
                    <span className="text-laju-ink-soft">{p.nome}</span>
                    <span className="font-display font-medium text-laju-ink">{p.preco}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest2 text-laju-ink-soft/70">Total do look</span>
                <span className="font-display text-xl font-semibold text-laju-rose-deep">
                  R$ {total.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <button
                onClick={() =>
                  openWhatsAppGeneral(
                    `Olá! Gostei do look "${combo.titulo}" do site. Pode me ajudar a fechar essa combinação?`
                  )
                }
                className="btn-primary mt-4 w-full"
              >
                <MessageCircle size={16} />
                Quero esse look
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
