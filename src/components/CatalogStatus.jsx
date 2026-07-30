import { AlertCircle, RefreshCw } from "lucide-react";
import { useProducts } from "../context/ProductsContext";

export default function CatalogStatus() {
  const { carregando, erro, usandoPlanilha } = useProducts();

  if (!usandoPlanilha || (!carregando && !erro)) return null;

  return (
    <div
      className={`fixed inset-x-0 top-0 z-[70] flex items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium text-white ${
        erro ? "bg-laju-rose-deep" : "bg-laju-ink"
      }`}
    >
      {erro ? (
        <>
          <AlertCircle size={13} /> {erro}
        </>
      ) : (
        <>
          <RefreshCw size={13} className="animate-spin" /> Atualizando catálogo a partir da planilha...
        </>
      )}
    </div>
  );
}
