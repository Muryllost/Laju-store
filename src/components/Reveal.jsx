import { motion } from "framer-motion";

/**
 * Envolve qualquer conteúdo com uma entrada suave ao rolar a página.
 * direction: "up" | "down" | "left" | "right" | "scale" | "blur"
 */
export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.9,
  className = "",
  once = true,
  amount = 0.25,
}) {
  const variants = {
    up: { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } },
    down: { initial: { opacity: 0, y: -40 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 } },
    blur: {
      initial: { opacity: 0, filter: "blur(10px)", y: 20 },
      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
    },
  };

  const chosen = variants[direction] || variants.up;

  return (
    <motion.div
      className={className}
      initial={chosen.initial}
      whileInView={chosen.animate}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
