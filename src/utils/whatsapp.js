import { WHATSAPP_NUMBER } from "./config";

/**
 * Monta o link do WhatsApp com a mensagem pré-preenchida
 * com os dados do produto, e abre em uma nova aba.
 */
export function openWhatsAppInterest(produto) {
  const mensagem = `Olá! Tenho interesse na peça ${produto.nome}${
    produto.cor ? " " + produto.cor : ""
  }. Pode me enviar mais informações?`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function openWhatsAppGeneral(mensagem = "Olá! Vim pelo site da LAJU STORE e gostaria de saber mais sobre a coleção.") {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
