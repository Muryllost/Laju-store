import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import produtosLocais from "../data/products.json";
import { GOOGLE_SHEET_CSV_URL } from "../utils/config";

const ProductsContext = createContext(null);

const ehVerdadeiro = (valor) => {
  if (typeof valor !== "string") return Boolean(valor);
  const v = valor.trim().toLowerCase();
  return v === "sim" || v === "true" || v === "verdadeiro" || v === "1" || v === "x";
};

const dividirLista = (valor) =>
  (valor || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

// Transforma uma linha da planilha do Google no mesmo formato usado pelo products.json
function linhaParaProduto(linha, index) {
  return {
    id: Number(linha.id) || index + 1,
    nome: (linha.nome || "").trim(),
    preco: (linha.preco || "").trim(),
    categoria: (linha.categoria || "").trim(),
    estilos: dividirLista(linha.estilos),
    imagem: (linha.imagem || "").trim(),
    imagemHover: (linha.imagemHover || linha.imagem || "").trim(),
    tamanhos: dividirLista(linha.tamanhos),
    novo: ehVerdadeiro(linha.novo),
    maisAmado: ehVerdadeiro(linha.maisAmado),
    semana: ehVerdadeiro(linha.semana),
    destaqueHero: ehVerdadeiro(linha.destaqueHero),
    ordemHero: linha.ordemHero ? Number(linha.ordemHero) : undefined,
    cor: (linha.cor || "").trim(),
    descricao: (linha.descricao || "").trim(),
  };
}

export function ProductsProvider({ children }) {
  const [produtos, setProdutos] = useState(produtosLocais);
  const [carregando, setCarregando] = useState(Boolean(GOOGLE_SHEET_CSV_URL));
  const [erro, setErro] = useState(null);
  const usandoPlanilha = Boolean(GOOGLE_SHEET_CSV_URL);

  useEffect(() => {
    if (!GOOGLE_SHEET_CSV_URL) return; // sem link configurado: fica no catálogo local

    Papa.parse(GOOGLE_SHEET_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (resultado) => {
        const produtosDaPlanilha = resultado.data
          .filter((linha) => linha.nome && linha.nome.trim())
          .map(linhaParaProduto);

        if (produtosDaPlanilha.length > 0) {
          setProdutos(produtosDaPlanilha);
        } else {
          setErro("A planilha respondeu, mas nenhuma linha válida foi encontrada.");
        }
        setCarregando(false);
      },
      error: () => {
        setErro("Não foi possível carregar a planilha. Mostrando o catálogo salvo localmente.");
        setCarregando(false);
      },
    });
  }, []);

  const value = useMemo(
    () => ({ produtos, carregando, erro, usandoPlanilha }),
    [produtos, carregando, erro, usandoPlanilha]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) {
    throw new Error("useProducts precisa ser usado dentro de <ProductsProvider>");
  }
  return ctx;
}
