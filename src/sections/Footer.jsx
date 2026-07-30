import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { BRAND_NAME, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../utils/config";
import { openWhatsAppGeneral } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-laju-ink pt-20 text-white">
      <div className="section-pad grid grid-cols-1 gap-12 pb-16 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="font-display text-2xl font-semibold tracking-[0.15em]">
            LAJU<span className="text-laju-rose">.</span>
          </span>
          <p className="max-w-xs text-sm text-white/60">
            Moda feminina que conecta gerações. Peças autorais pensadas para acompanhar cada
            fase da sua história.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-display text-sm uppercase tracking-widest2 text-white/50">Navegação</span>
          <a href="#colecao" className="text-sm text-white/75 transition hover:text-laju-rose-light">Coleção</a>
          <a href="#estilos" className="text-sm text-white/75 transition hover:text-laju-rose-light">Estilos</a>
          <a href="#looks" className="text-sm text-white/75 transition hover:text-laju-rose-light">Looks da Semana</a>
          <a href="#amados" className="text-sm text-white/75 transition hover:text-laju-rose-light">Mais Amados</a>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-display text-sm uppercase tracking-widest2 text-white/50">Fale com a gente</span>
          <button
            onClick={() => openWhatsAppGeneral()}
            className="flex items-center gap-2 text-sm text-white/75 transition hover:text-laju-rose-light"
          >
            <MessageCircle size={15} /> WhatsApp
          </button>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-white/75 transition hover:text-laju-rose-light"
          >
            <Instagram size={15} /> {INSTAGRAM_HANDLE}
          </a>
          <span className="flex items-center gap-2 text-sm text-white/75">
            <MapPin size={15} /> Atendimento em todo o Brasil
          </span>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="section-pad text-center text-xs text-white/40">
          © {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
