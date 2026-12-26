/* ============================================================
   CONFIG — ajuste comercial aqui
   ============================================================ */
window.APP_CONFIG = {
  brand: "Segredo da Insulina",
  product: "Segredo da Insulina",

  // Oferta
  // "A" → R$ 27,90 (preço do checkout Cakto)  |  "B" → R$ 47 (legado)
  // O preço/parcelas/anchor ficam em content.js (CONTENT.pricing).
  priceVariant: "A",
  price: 27.9,          // valor enviado ao Meta Pixel (InitiateCheckout / OfferViewed / Lead)
  guaranteeDays: 30,
  currency: "BRL",

  // Checkout — Cakto (padrão). O A/B PayT x LastLink (modo "ab") segue disponível
  // para teste: mode: "ab" | "payt" | "lastlink" | "cakto".
  // Override por URL: ?ab=cakto | ?ab=payt | ?ab=lastlink
  checkout: {
    mode: "cakto",
    cakto: "https://pay.cakto.com.br/t97bwkv_759614",
    payt: "https://checkout.payt.com.br/c1335faf2cc7c64c3f15e91af7812571",
    lastlink: "https://lastlink.com/p/C23B1D3A1/checkout-payment/"
  },

  // Identificador do quiz enviado ao endpoint de tracking
  quizId: {
    cakto: "segredo-da-insulina",
    payt: "segredo-da-insulina",
    lastlink: "segredo-insulina-lastlink"
  },

  // Tracking
  // trackEndpoint: ex. "https://seu-endpoint.com/api/track" — vazio = só dataLayer
  trackEndpoint: "",
  debug: true,

  // Mídia (não usada neste funil — a referência é 100% texto/imagem)
  media: { useVideo: false, useAudio: false }
};
