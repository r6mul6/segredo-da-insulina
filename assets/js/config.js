/* ============================================================
   CONFIG — ajuste comercial aqui
   ============================================================ */
window.APP_CONFIG = {
  brand: "Segredo da Insulina",
  product: "Segredo da Insulina",

  // Oferta
  // "A" → R$ 37 (6x R$ 6,94)  |  "B" → R$ 47 (6x R$ 8,82)
  // O preço/parcelas/anchor ficam em content.js (CONTENT.pricing).
  priceVariant: "A",
  price: 37,            // valor enviado ao Meta Pixel (InitiateCheckout / ViewContent / Lead)
  guaranteeDays: 30,
  currency: "BRL",

  // Checkout — A/B 50/50 entre PayT e LastLink (igual à referência).
  // mode: "ab" (sorteia e persiste) | "payt" | "lastlink" (força um)
  // Override por URL: ?ab=payt  ou  ?ab=lastlink
  checkout: {
    mode: "ab",
    payt: "https://checkout.payt.com.br/c1335faf2cc7c64c3f15e91af7812571",
    lastlink: "https://lastlink.com/p/C23B1D3A1/checkout-payment/"
  },

  // Identificador do quiz enviado ao endpoint de tracking
  quizId: {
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
