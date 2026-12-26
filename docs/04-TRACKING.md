# 04 · Tracking e parâmetros

## Eventos enviados (mesmos nomes da referência)

| `event_type` | Quando | `field_name` / `field_value` |
|---|---|---|
| `experience_init` | boot | — |
| `page_view` | a cada troca de tela | — (`page_number` = 1..28) |
| `answer` | a cada resposta | campo e valor (array → JSON string) |
| `checkout_click` | clique em "QUERO COMEÇAR" / "QUERO COMEÇAR AGORA!" | `page_number: 28` |

Payload (igual ao `/api/track` da referência):

```json
{
  "quiz_id": "segredo-da-insulina",
  "session_id": "uuid",
  "event_type": "answer",
  "page_number": 11,
  "field_name": "barriers",
  "field_value": "[\"financeiro\",\"tempo\"]",
  "utm_source": "...", "utm_medium": "...", "utm_campaign": "...",
  "utm_content": "...", "utm_term": "...", "fbclid": "...", "gclid": "..."
}
```

- Todos os eventos também vão para `window.dataLayer` (formato `{ event, event_type, ... }`) e para o console se `debug: true`.
- `POST` para `APP_CONFIG.trackEndpoint` (sendBeacon com fallback `fetch`) **só se** o endpoint estiver preenchido.

## UTMs

- Lidas da URL (priority) e persistidas em `localStorage["segredo.utm"]`.
- Repassadas ao link do checkout junto com `sid` (session id).

## Checkout (Cakto)

| | Cakto (**padrão**) | PayT (legado) | LastLink (legado) |
|---|---|---|---|
| URL | `https://pay.cakto.com.br/t97bwkv_759614` | `checkout.payt.com.br/c1335faf...` | `lastlink.com/p/C23B1D3A1/checkout-payment/` |
| `quiz_id` | `segredo-da-insulina` | `segredo-da-insulina` | `segredo-insulina-lastlink` |

- `APP_CONFIG.checkout.mode`: **`"cakto"`** (padrão atual) · `"ab"` (volta ao 50/50 PayT x LastLink, persistido em `localStorage["ab_checkout_v1"]`) · `"payt"` · `"lastlink"`.
- Forçar por URL: `?ab=cakto`, `?ab=payt` ou `?ab=lastlink` (persiste em `localStorage["ab_checkout_v1"]`).
- O link do checkout recebe as UTMs + `sid` automaticamente (`tracking.js → checkoutUrl()`).
- O `pixel.js` da UTMify precisa estar configurado com o pixel Cakto/checkout para o `Purchase` (postback).

## Parâmetros de URL

| Parâmetro | Efeito |
|---|---|
| `?page=N` | abre direto na tela N (1..28). Ex.: `?page=28` = oferta |
| `?ab=cakto\|payt\|lastlink` | força a variante de checkout e persiste |
| `?capa=antes` | usa a capa alternativa antes/depois |

## Meta Pixel (fbq) — ID `2166134190771816`

Base code no `<head>` do `index.html` (e em `src/routes/__root.tsx` no projeto Lovable): `fbq('init', '2166134190771816')` + `fbq('track', 'PageView')` + `<noscript>`.

| Evento | Tipo | Quando dispara | Dados |
|---|---|---|---|
| `PageView` | padrão | carregamento da página (base code) | — |
| `QuizStart` | custom | 1ª vez que chega na tela 2 (começou o quiz) | `{ step: 1 }` |
| `Lead` | padrão | tela 25 — diagnóstico (quiz concluído) | `{ content_name, value: 27.9, currency: "BRL" }` |
| `QuizComplete` | custom | tela 25 (junto do Lead) | `{ step: 28 }` |
| `ViewContent` | padrão | **automático do pixel UTMify** a cada carregamento de página | (UTMify) |
| `OfferViewed` | custom | tela 28 — oferta vista | `{ content_name, content_ids, content_type, value: 27.9, currency: "BRL" }` |
| `InitiateCheckout` | padrão | clique em "QUERO COMEÇAR 🥰" / "QUERO COMEÇAR AGORA! 🔥" | `{ content_name, content_ids, content_type, value: 27.9, currency: "BRL", num_items: 1 }` |

- Implementado em `assets/js/tracking.js` (`funnelPage(page)` chamado no `render()` do `app.js`; `checkoutClick()` chamado no clique dos CTAs da oferta).
- **Por que `OfferViewed` e não `ViewContent` na tela 28:** o `pixel.js` da UTMify dispara `ViewContent` sozinho via `fbq` a cada carregamento (testado ao vivo). Se o funil também disparasse `ViewContent`, o evento apareceria em dobro no Gerenciador de Eventos. Assim: `ViewContent` = UTMify (carregamento); `OfferViewed` = oferta vista (custom).
- Cada evento dispara **uma vez por carregamento** (controle `pixelFired`).
- `value`/`currency` vêm de `APP_CONFIG.price` (27.9) e `currency: "BRL"`.
- **`Purchase` não é disparado no funil** — o checkout é externo (Cakto). Configure o Purchase no checkout/UTMify (API de Conversões/postback) apontando para o pixel `2166134190771816`.

## UTMify / Meta

No `<head>` do `index.html`:
- `cdn.utmify.com.br/scripts/utms/latest.js` (captura de UTMs)
- `cdn.utmify.com.br/scripts/pixel/pixel.js` com `window.pixelId = "6b2f0d6c337b8ba25bcdada5"` (pixel UTMify da operação)
- `facebook-domain-verification` = `27nre2xeip4zpbsdu63pkub1ax2gr4` (troque pelo código do seu domínio no Business Manager do pixel `2166134190771816`)

> Se aparecer `PageView`/eventos em dobro no Gerenciador de Eventos, é porque o pixel UTMify e o pixel nativo estão ambos ativos: desative o envio automático de um deles (ex.: remover o `pixel.js` da UTMify e manter só o `latest.js`).
