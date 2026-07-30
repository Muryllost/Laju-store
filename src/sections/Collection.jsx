import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { useProducts } from "../context/ProductsContext";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";

export default function Collection() {
  const { produtos } = useProducts();
  const base = produtos.filter((p) => p.novo);
  const novidades = base.length > 0 ? base : produtos;
  const loopSlides = [...novidades, ...novidades]; // continuidade visual do loop

  return (
    <section id="colecao" className="section-pad py-24 md:py-32">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Nova coleção"
          title="Recém-chegadas para você"
          description="Peças selecionadas a dedo, direto do ateliê para o seu guarda-roupa."
        />
      </div>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={1.25}
        spaceBetween={20}
        freeMode
        loop
        autoplay={{ delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true }}
        speed={1600}
        breakpoints={{
          640: { slidesPerView: 2.2, spaceBetween: 24 },
          1024: { slidesPerView: 3.2, spaceBetween: 28 },
          1280: { slidesPerView: 4.2, spaceBetween: 32 },
        }}
        className="!overflow-hidden !px-1 !py-2"
      >
        {loopSlides.map((produto, i) => (
          <SwiperSlide key={`${produto.id}-${i}`}>
            <ProductCard produto={produto} index={i} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
