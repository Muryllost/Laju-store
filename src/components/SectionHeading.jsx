import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 max-w-xl ${alignment}`}>
      {eyebrow && (
        <Reveal direction="up" duration={0.6}>
          <span className={`eyebrow ${light ? "text-white/70" : ""}`}>{eyebrow}</span>
        </Reveal>
      )}
      <Reveal direction="up" delay={0.08} duration={0.8}>
        <h2
          className={`font-display font-semibold leading-[1.08] tracking-tight text-4xl md:text-5xl ${
            light ? "text-white" : "text-laju-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="up" delay={0.16} duration={0.8}>
          <p className={`font-body text-base md:text-lg ${light ? "text-white/75" : "text-laju-ink-soft"}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
