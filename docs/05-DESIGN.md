# 05 · Design

Design system em `assets/css/styles.css` — variáveis HSL iguais às da referência.

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `hsl(30 60% 97%)` | fundo creme |
| `--fg` | `hsl(25 40% 18%)` | texto |
| `--primary` | `hsl(25 100% 50%)` | laranja (títulos, ênfase, CTA padrão) |
| `--secondary` | `hsl(37 100% 85%)` | pêssego |
| `--accent` | `hsl(45 100% 65%)` | amarelo (barra de progresso) |
| `--green` | `hsl(145 63% 42%)` | CTA de conversão (pulsa) |
| `--border` | `hsl(30 40% 88%)` | bordas |
| `--muted-fg` | `hsl(25 25% 45%)` | texto secundário |
| `--destructive` | `hsl(0 84% 60%)` | ❌ alertas |

- **Fonte:** Poppins (Google Fonts, `display=swap`).
- **Shell:** `.app` = coluna, `max-width: 512px`, `height: 100dvh`, scroll interno em `.scroll`.
- **Topbar** (telas 2–28): voltar + logo + barra de progresso `(página−1)/28`.
- **Utilitários principais:** `.btn-quiz`, `.btn-quiz-green`, `.quiz-option` (+`.selected`), `.card`, `.insight`, `.insight-box`, `.check-row`, `.step-card`, `.value-display`, `.stepper`, `.forecast*`, `.offer*`, `.faq*`.
- **Animações:** `pulse-scale` (CTA verde), `bounce-horizontal` (setas), `bounce-vertical` (⬇️), `fade-in`, `pulse-soft`; gráfico da previsão anima via `.is-ready` (clip-path + stroke-dashoffset).
- **Acessibilidade:** `aria-live="polite"` no app, `aria-pressed` nas opções múltiplas, `aria-expanded` no FAQ, `prefers-reduced-motion` desliga animações.

## Imagens (`assets/img/`)

| Arquivo | Onde |
|---|---|
| `logo.png` | topbar, capa, passo 2 do "como age" |
| `cover-doutora.webp` | capa (padrão) — médica especialista com shake cremoso |
| `cover-antes.jpg` / `cover-depois.jpg` | capa alternativa (`?capa=antes`) |
| `body-medio.webp`, `body-acima.webp`, `body-sobrepeso.webp`, `body-plussize.webp` | tela 3 |
| `body-areas.webp` | tela 4 |
| `entrevista-globo.webp` | tela 6 |
| `icon-antes.png` | passo 1 do "como age" |
| `commitment-antes-depois.png` | tela 22 |
| `depoimento-antes-depois.jpg` | tela 25 (Rose) |
| `antes-depois-maria.jpg`, `antes-depois-rosana.jpg`, `antes-depois-fernanda.jpg`, `antes-depois-claudia.jpg` | tela 26 |
