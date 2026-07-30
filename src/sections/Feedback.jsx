import { Quote, Star } from "lucide-react";
import testimonials from "../data/testimonials.json";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

export default function Feedback() {
  return (
    <section id="feedback" className="section-pad py-24 md:py-32">
      <SectionHeading
        eyebrow="Depoimentos"
        title="Quem veste, recomenda"
        description="Prints reais do Instagram em breve. Por enquanto, algumas palavras de quem já faz parte da família LAJU."
        align="center"
      />

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} direction="up" delay={i * 0.1}>
            <div className="flex h-full flex-col gap-5 rounded-[26px] card-surface p-7">
              <Quote className="text-laju-rose" size={26} strokeWidth={1.5} />
              <p className="flex-1 font-body text-sm leading-relaxed text-laju-ink-soft">"{t.texto}"</p>
              <div className="flex gap-0.5 text-laju-rose">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={13} className="fill-laju-rose" />
                ))}
              </div>
              <div className="flex items-center gap-3 border-t border-laju-ink/10 pt-4">
                <img src={t.avatar} alt={t.nome} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="font-display text-sm font-medium text-laju-ink">{t.nome}</p>
                  <p className="text-xs text-laju-ink-soft/70">{t.cidade}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
