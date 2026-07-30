import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import SectionHeading from "../components/SectionHeading";
import { openWhatsAppInterest } from "../utils/whatsapp";

export default function LooksOfWeek() {
  const { produtos } = useProducts();
  const base = produtos.filter((p) => p.semana);
  const looks = base.length > 0 ? base : produtos.slice(0, 4);
  const swiperRef = useRef(null);

  return (
    <section id="looks" className="bg-laju-ink py-24 md:py-32">
      <div className="section-pad mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Editorial"
          title="Looks da semana"
          description="Combinações inspiradas em como as mulheres reais se vestem — do café da manhã à night."
          light
        />
        <div className="flex gap-3">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
            aria-label="Anterior"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
            aria-label="Próximo"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        onSwiper={(s) => (swiperRef.current = s)}
        slidesPerView={1.15}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 1.6, spaceBetween: 24 },
          1024: { slidesPerView: 2.3, spaceBetween: 28 },
          1440: { slidesPerView: 3.1, spaceBetween: 32 },
        }}
        className="section-pad !overflow-hidden !py-2"
      >
        {looks.map((look) => (
          <SwiperSlide key={look.id}>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-[28px]">
              <img
                src={look.imagem}
                alt={look.nome}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6">
                <span className="text-[11px] uppercase tracking-widest2 text-white/70">
                  {look.categoria}
                </span>
                <h3 className="font-display text-2xl font-semibold text-white">{look.nome}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-medium text-white/90">{look.preco}</span>
                  <button
                    onClick={() => openWhatsAppInterest(look)}
                    className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-display text-xs font-medium text-laju-ink transition hover:bg-laju-rose hover:text-white"
                  >
                    <MessageCircle size={14} />
                    Quero esse
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
