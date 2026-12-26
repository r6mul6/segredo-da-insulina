# Segredo da Insulina · Quiz Interativo

Modelagem do funil **Segredo da Insulina** (referência: [segredo-insulina-quiz.vercel.app](https://segredo-insulina-quiz.vercel.app/)) na estrutura do Projeto Padrão.

> **No ar — GitHub Pages:** https://r6mul6.github.io/segredo-da-insulina/
> **No ar — Lovable:** https://simple-project-playground.lovable.app/ (projeto `projeto insulina`, sincronizado via GitHub com `r6mul6/projeto-insulina`)
> Repositório: https://github.com/r6mul6/segredo-da-insulina

Quiz mobile-first de **28 telas** — capa, 22 interações, análise, diagnóstico, prova social, loading e oferta — com checkout A/B (PayT × LastLink), UTMs e estatísticas personalizadas.

> **Oferta:** R$ 37 (6x R$ 6,94) · âncora R$ 293,80 · garantia de 30 dias · 3 bônus · rotina de 21 dias personalizada.
> **Público:** mulheres acima de 40 · **Gatilho:** ancoragem no Ozempic (R$ 1.000/mês → R$ 5).

Mobile-first, zero build, roda em qualquer navegador (HTML/CSS/JS puro).

---

## Rodar

Abra `index.html` no navegador. Para testar com servidor local:

```bash
python -m http.server 8080
# http://localhost:8080
```

---

## Estrutura

```
index.html
assets/
  css/styles.css        Design system (creme, laranja, verde CTA, Poppins)
  js/config.js          Configuração comercial, checkout A/B, tracking
  js/content.js         Copy, opções, provas, oferta, FAQ
  js/tracking.js        UTMs, sessão, A/B de checkout, dataLayer
  js/app.js             Motor do fluxo (28 telas + binds)
  img/                  17 imagens (logo, capa, corpos, depoimentos, ...)
docs/
  00-INDICE.md
  01-ANALISE-REFERENCIA.md   Raio-X da referência
  02-FLUXOGRAMA.md
  03-MODELAGEM.md
  04-TRACKING.md
  05-DESIGN.md
  06-LOVABLE.md              GitHub → Lovable
```

---

## Fluxo

```
1 Capa → 2 Idade → 3 Corpo → 4 Áreas → 5 Prova social → 6 Matéria → 7 Nome
→ 8 Peso hoje → 9 Tentativas → 10 Virada → 11 Barreiras → 12 Ozempic
→ 13 Objetivos → 14 Inchaço → 15 Como age → 16 Peso → 17 Altura
→ 18 Meta → 19 Previsão → 20 Rotina → 21 Sono → 22 Compromisso
→ 23 Primeiro resultado → 24 Análise → 25 Diagnóstico → 26 Depoimentos
→ 27 Rotina pronta → 28 Oferta → Checkout
```

- **3 múltiplas escolhas:** áreas do corpo, barreiras, objetivos (botão *Continuar* exige ≥1).
- **Nome** entra na tela 7 e personaliza 8 telas + oferta.
- **Diagnóstico real:** IMC calculado + alertas por `firstResult` + insight por prioridade.
- **Previsão:** perda `(peso − meta) × 1,2` → plano de 21 dias usa esses kg.

---

## Configuração

Edite `assets/js/config.js`:

```js
priceVariant: "A",                 // "A" = R$ 37 | "B" = R$ 47 (CONTENT.pricing)
checkout: {
  mode: "cakto",                   // "cakto" (padrão) | "ab" 50/50 | "payt" | "lastlink"
  cakto: "https://pay.cakto.com.br/t97bwkv_759614",
  payt: "https://checkout.payt.com.br/c1335faf...",
  lastlink: "https://lastlink.com/p/C23B1D3A1/checkout-payment/"
},
trackEndpoint: "",                 // opcional: endpoint de eventos
debug: true
```

No `index.html`: `window.pixelId` (UTMify) e `facebook-domain-verification` — troque pelos seus.

### Parâmetros de URL

```
?page=28            abre direto na oferta (1..28)
?ab=cakto           força checkout Cakto (padrão)
?ab=payt            força checkout PayT (legado)
?ab=lastlink        força checkout LastLink (legado)
?capa=antes         capa alternativa (antes/depois)
```

---

## Tracking

- Eventos: `experience_init`, `page_view`, `answer`, `checkout_click` (mesmos nomes da referência).
- UTMs persistidas (`localStorage["segredo.utm"]`) e repassadas ao checkout junto com `sid`.
- `dataLayer` + UTMify (pixel) + `POST` opcional via `APP_CONFIG.trackEndpoint`.
- Detalhes em [`docs/04-TRACKING.md`](docs/04-TRACKING.md).

---

## Notas técnicas

- Zero dependências (fora Poppins e UTMify): JS e CSS puros.
- Estado em memória — recarregar reinicia o diagnóstico (proposital).
- Timers limpos a cada troca de tela (loadings, steppers).
- `aria-live`, `aria-pressed`, `aria-expanded`, `prefers-reduced-motion`.
- Imagens e checkout atuais são os da referência — troque pelos seus antes de publicar.

---

## Publicar no Lovable

Veja [`docs/06-LOVABLE.md`](docs/06-LOVABLE.md): o Lovable não importa repos existentes via Git sync — use o ZIP (`segredo-da-insulina-lovable.zip`) em **Import project → Upload code**, depois **Publish**.
