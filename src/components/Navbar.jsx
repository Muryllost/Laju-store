import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, Heart, X } from "lucide-react";
import { BRAND_NAME } from "../utils/config";
import { useFavorites } from "../hooks/useFavorites";

const LINKS = [
  { label: "Coleção", href: "#colecao" },
  { label: "Estilos", href: "#estilos" },
  { label: "Looks da Semana", href: "#looks" },
  { label: "Mais Amados", href: "#amados" },
  { label: "Sobre", href: "#feedback" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { favoritos } = useFavorites();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-laju-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(43,35,32,0.06)]" : "bg-transparent"
      }`}
    >
      <div className="section-pad flex items-center justify-between py-5">
        <a href="#topo" className="font-display text-xl font-semibold tracking-[0.15em] text-laju-ink">
          LAJU<span className="text-laju-rose">.</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-[13px] font-medium uppercase tracking-wide text-laju-ink-soft transition-colors hover:text-laju-rose-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="hidden h-10 w-10 items-center justify-center rounded-full transition hover:bg-laju-rose/10 md:flex"
            aria-label="Buscar"
          >
            <Search size={18} />
          </button>
          <button
            className="relative hidden h-10 w-10 items-center justify-center rounded-full transition hover:bg-laju-rose/10 md:flex"
            aria-label="Favoritos"
          >
            <Heart size={18} />
            {favoritos.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-laju-rose text-[9px] font-semibold text-white">
                {favoritos.length}
              </span>
            )}
          </button>
          <a href="#colecao" className="btn-primary hidden !py-3 !px-6 text-xs md:inline-flex">
            Ver coleção
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-laju-rose/10 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-laju-cream lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="section-pad flex items-center justify-between py-5">
              <span className="font-display text-xl font-semibold tracking-[0.15em]">LAJU.</span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-laju-rose/10"
                aria-label="Fechar menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className="section-pad flex flex-col gap-6 py-10">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="font-display text-3xl font-medium text-laju-ink"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
