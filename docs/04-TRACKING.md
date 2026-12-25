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

## Checkout A/B

| | PayT | LastLink |
|---|---|---|
| URL | `checkout.payt.com.br/c1335faf2cc7c64c3f15e91af7812571` | `lastlink.com/p/C23B1D3A1/checkout-payment/` |
| `quiz_id` | `segredo-da-insulina` | `segredo-insulina-lastlink` |

- 50/50 aleatório, persistido em `localStorage["ab_checkout_v1"]`.
- Forçar: `?ab=payt` ou `?ab=lastlink`.
- `APP_CONFIG.checkout.mode`: `"ab"` (padrão) · `"payt"` · `"lastlink"`.

## Parâmetros de URL

| Parâmetro | Efeito |
|---|---|
| `?page=N` | abre direto na tela N (1..28). Ex.: `?page=28` = oferta |
| `?ab=payt\|lastlink` | força variante de checkout e persiste |
| `?capa=antes` | usa a capa alternativa antes/depois |

## UTMify / Meta

No `<head>` do `index.html`:
- `cdn.utmify.com.br/scripts/utms/latest.js` (captura de UTMs)
- `cdn.utmify.com.br/scripts/pixel/pixel.js` com `window.pixelId = "6a440a436249c9e5d780020d"` (o mesmo da referência)
- `facebook-domain-verification` = `27nre2xeip4zpbsdu63pkub1ax2gr4`

> Troque pixel/verificação pelos seus antes de publicar.
