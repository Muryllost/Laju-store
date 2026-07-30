import { Heart, MessageCircle } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { openWhatsAppInterest } from "../utils/whatsapp";
import { useFavorites } from "../hooks/useFavorites";

export default function MostLoved() {
  const { produtos } = useProducts();
  const base = produtos.filter((p) => p.maisAmado);
  const amados = base.length > 0 ? base : produtos.slice(0, 4);
  const { isFavorito, toggleFavorito } = useFavorites();

  return (
    <section id="amados" className="section-pad py-24 md:py-32">
      <SectionHeading
        eyebrow="Curadoria da comunidade"
        title="Mais amados pelas nossas clientes"
        description="As peças favoritas de quem já veste LAJU — validadas por quem entende de estilo."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6 md:grid-rows-2">
        {amados.map((produto, i) => {
          const destaque = i === 0;
          const favorito = isFavorito(produto.id);
          return (
            <Reveal
              key={produto.id}
              direction="scale"
              delay={i * 0.08}
              className={destaque ? "md:col-span-3 md:row-span-2" : "md:col-span-3"}
            >
              <div
                className={`group relative h-full overflow-hidden rounded-[28px] ${
                  destaque ? "aspect-[4/5] md:aspect-auto" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-laju-ink/75 via-laju-ink/0 to-transparent" />

                <button
                  onClick={() => toggleFavorito(produto.id)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm transition hover:bg-white"
                  aria-label="Favoritar"
                >
                  <Heart size={16} className={favorito ? "fill-laju-rose text-laju-rose" : "text-laju-ink"} />
                </button>

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6">
                  <span className="text-[11px] uppercase tracking-widest2 text-white/70">
                    {produto.categoria}
                  </span>
                  <h3 className={`font-display font-semibold text-white ${destaque ? "text-2xl" : "text-lg"}`}>
                    {produto.nome}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-medium text-white/90">
                      {produto.preco}
                    </span>
                    <button
                      onClick={() => openWhatsAppInterest(produto)}
                      className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-display text-xs font-medium text-laju-ink transition hover:bg-laju-rose hover:text-white"
                    >
                      <MessageCircle size={13} />
                      Tenho interesse
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
