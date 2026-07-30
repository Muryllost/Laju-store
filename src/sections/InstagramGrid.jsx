import { Instagram } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import Reveal from "../components/Reveal";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../utils/config";

export default function InstagramGrid() {
  const { produtos } = useProducts();
  const fotos = produtos.slice(0, 6);

  return (
    <section className="section-pad py-24 md:py-32">
      <Reveal direction="up" className="flex flex-col items-center gap-3 text-center">
        <span className="eyebrow flex items-center gap-2">
          <Instagram size={14} /> {INSTAGRAM_HANDLE}
        </span>
        <h2 className="font-display text-4xl font-semibold text-laju-ink md:text-5xl">
          Siga a LAJU no Instagram
        </h2>
        <p className="max-w-md text-laju-ink-soft">
          Bastidores, novidades em primeira mão e looks reais de quem já é da família.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-3 gap-2 md:gap-4 lg:grid-cols-6">
        {fotos.map((f, i) => (
          <Reveal key={f.id} direction="scale" delay={i * 0.05} className="aspect-square overflow-hidden rounded-2xl">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-full w-full"
            >
              <img
                src={f.imagem}
                alt={f.nome}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-laju-ink/0 transition-colors duration-500 group-hover:bg-laju-ink/40">
                <Instagram
                  className="text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  size={22}
                />
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
          <Instagram size={16} />
          Ver Instagram
        </a>
      </div>
    </section>
  );
}
