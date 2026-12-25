# 01 · Raio-X da referência

> **Referência analisada:** https://segredo-insulina-quiz.vercel.app/
> Capturada em 25/12/2026 · bundle `/assets/index-DHgdJe4q.js` + `index-BvuoaYKC.css`
> Modelo aqui: cópia estática zero-build em [`../index.html`](../index.html) (mesma copy, mesmo fluxo).

---

## 1. O que é

Funil **quiz interativo de 28 telas** para o produto **Segredo da Insulina** — uma "mistura natural de R$ 5" (receita caseira com ingredientes de supermercado) posicionada como alternativa de baixo custo ao **Ozempic** para **mulheres acima de 40**.

| Item | Valor |
|---|---|
| Produto | Segredo da Insulina — receita + app exclusivo + rotina de 21 dias |
| Promessa | "É só tomar isso antes de dormir para perder 11kg!" (meta description) |
| Gatilho central | **Ancoragem no Ozempic**: "a caneta custa R$ 1.000/mês; o Segredo faz o mesmo por menos de R$ 5" |
| Público | Mulheres 40+ (idade é a primeira pergunta) |
| Preço | **R$ 37** (6x R$ 6,94) · âncora **R$ 293,80** · garantia **30 dias** |
| Ativo de conversão | "rotina de 21 dias personalizada" gerada "só uma vez" |
| Stack | SPA React 18 + Vite + Tailwind + Radix (built no Lovable), hospedada na Vercel |
| Rota | `/?page=N` — uma única rota, o "página" é estado interno (1 a 28) |
| Mídia | zero vídeo/áudio — só texto, emoji e 17 imagens estáticas |
| Fonte | Poppins (400–900) |

---

## 2. As 28 telas (na ordem)

| # | Tela | Tipo | Pergunta / título | Campo salvo |
|---|------|------|-------------------|-------------|
| 1 | Capa | Interação | "AS MULHERES ACIMA DE 40 ESTÃO TROCANDO O **OZEMPIC** POR ESSA MISTURA DE **R$5**" + foto da médica + "+12.847 mulheres" | — |
| 2 | Idade | Escolha única (4) | Qual a sua idade? | `age` |
| 3 | Corpo hoje | Escolha única com imagem (4) | Como está seu corpo hoje? | `bodyType` |
| 4 | Áreas do corpo | **Múltipla** (7) | Onde você mais sente que o seu corpo mudou? | `bodyAreas[]` |
| 5 | Prova social | Leitura | "Você não está sozinha." — **91,3%** das mulheres acima de 54 relatam acúmulo de gordura **na barriga e nas coxas** | eco da idade + áreas |
| 6 | Matéria | Leitura | "O efeito do Ozempic por R$ 5 ⭐" — print de matéria | — |
| 7 | Nome | Input | Como posso te chamar? | `name` |
| 8 | Peso hoje | Escolha única (4) | **{nome}**, o que mais te incomoda no seu peso hoje? | `weightImpact` |
| 9 | Tentativas | Escolha única (4) | Você já tentou emagrecer antes? | `appearance` |
| 10 | Virada | Leitura | **{nome}**, seu corpo aprendeu a resistir. "É biologia, não falta de força de vontade." | — |
| 11 | Barreiras | **Múltipla** (5) | O que mais te impede de emagrecer hoje? | `barriers[]` |
| 12 | Ozempic | Leitura | "A caneta Ozempic custa R$ 1.000 por mês e para de funcionar quando a gente para de usar." | — |
| 13 | Objetivos | **Múltipla** (5) | O que você quer conquistar? | `goals[]` |
| 14 | Inchaço | Escolha única (3) | Você tem inchaço, barriga dura ou digestão lenta com frequência? | `bloating` |
| 15 | Como age | Leitura (4 passos) | **{nome}**, veja como o Segredo da Insulina age! 🎉 | — |
| 16 | Peso atual | Stepper (±1/±5) | Qual é seu peso atual? (padrão 75 · 45–150 kg) | `weight` |
| 17 | Altura | Stepper | Qual é sua altura? (padrão 165 · 140–200 cm) | `height` |
| 18 | Peso desejado | Stepper | Qual é seu peso desejado? (padrão 65 · 40–peso−1) | `desiredWeight` |
| 19 | Previsão | Leitura + gráfico | **{nome}**, esse objetivo é totalmente alcançável! (IMC, meta, curva) | — |
| 20 | Rotina | Escolha única (4) | Como é sua rotina diária? | `routine[]` |
| 21 | Sono | Escolha única (4) | Quantas horas você dorme por noite? | `sleep` |
| 22 | Compromisso | Escolha única (3) + foto antes/depois | Você se compromete a aplicar a rotina por pelo menos 1 semana? | `commitment` |
| 23 | Primeiro resultado | Escolha única (5) | Qual resultado você quer ver primeiro? | `firstResult` |
| 24 | Análise | Loading (4 passos) | "Preparando sua análise, {nome}..." — 6,3 s | — |
| 25 | Diagnóstico | Leitura | **{nome}**, sua análise está pronta. — IMC + 4 alertas + insight + 6 benefícios + depoimento Rose | eco de tudo |
| 26 | Depoimentos | Prova social (4) | "Veja quem já transformou o corpo com o Segredo da Insulina" | — |
| 27 | Rotina pronta | Loading (5 passos, 8,5 s) | "Sua rotina do Segredo da Insulina de 21 dias está pronta!" | — |
| 28 | **Oferta** | Página de venda | "{nome}, sua rotina de 21 dias com Segredo da Insulina foi Gerada com Sucesso" | checkout |

> **Atalho de tráfego:** `?page=N` abre qualquer tela direto (ex.: `?page=28` cai na oferta).
> No app original, a tela "fora do switch" (`?page=29`) mostra uma **capa alternativa antes/depois** — não ligada no fluxo padrão. Aqui virou `?capa=antes`.

---

## 3. Micro-decisões que fazem o funil funcionar

- **Lead sem atrito.** A primeira tela já tem CTA ("QUERO DESCOBRIR MINHA VERSÃO") e a promessa visual da transformação — não há formulário, e-mail ou cadastro em nenhum momento.
- **Ganho de compromisso a cada tela.** 22 interações: escolhas têm 300 ms de transição (a seleção "pisca" antes de avançar). Múltiplas escolhas exigem tocar em **Continuar** com ≥1 opção.
- **Nome no meio do caminho (tela 7).** Só depois de 5 telas o nome é pedido, e a partir daí ele personaliza **8 telas** + oferta.
- **Diagnóstico "de verdade".** A tela 25 não é só copy: calcula **IMC real** (`peso / altura²`, piso 24,9 → "Normal" vira "Sobrepeso/Obesidade" acima do piso), escolhe **4 alertas** (o primeiro muda pela resposta `firstResult`) e um **insight** por regra de prioridade:
  1. `barriers` contém `financeiro` → "GLP-1 desregulado..."
  2. `appearance === "tudo"` → "Resistência ao emagrecimento identificada..."
  3. `bloating === "sempre"` → "Inflamação intestinal identificada..."
  4. `bodyAreas` contém `barriga` → "Acúmulo de gordura abdominal identificado..."
  5. `weightImpact === "autoestima"` → "Cortisol elevado identificado..."
  6. `sleep` em `menos-5`/`5-7` → "Sono insuficiente travando seu metabolismo..."
  7. fallback → "Metabolismo desregulado identificado..."
- **Prova social quantificada e local.** Tela 5 usa a **idade** (faixa) e as **áreas do corpo** escolhidas para escrever a frase ("...acúmulo de gordura **na barriga e nas coxas**").
- **Previsão de resultado com números do usuário.** Tela 19 projeta perda = `(peso − meta) × 1,2` kg e o peso projetado = `peso − perda`. Gráfico SVG animado com "hoje → meta → projetado 🔥".
- **Urgência calculada pelo relógio.** Faixa de vagas = `round(8 − (hora − 7) × 7/16)` (8 à madrugada → 1 às 23h), recalculada a cada minuto.
- **Dois loadings longos** (≈6,3 s + 8,5 s) para "gerar" análise e rotina — percepção de valor e tempo para o pixel.
- **Oferta = consequência do quiz.** O plano de 21 dias, os "resultados esperados" e os marcos (7/14/21 dias) usam o **peso e a meta** da usuária.
- **Checkout A/B 50/50.** Metade do tráfego vai para o **PayT**, metade para o **LastLink**; a escolha persiste em `localStorage["ab_checkout_v1"]` e pode ser forçada com `?ab=payt` / `?ab=lastlink`.
- **UTMs repassadas ao checkout** (+ `sid` de sessão).

---

## 4. Oferta (tela 28)

Ordem dos blocos:

1. **Faixa de vagas** sticky ("🔥 Restam N vagas do plano para mulheres 40-54 hoje")
2. Headline com nome + subheadline ("exclusivo e gerado só uma vez")
3. Card **"Seu Plano Exclusivo — 21 Dias de Tratamento"**: metas Em 7 dias / Em 14 dias (perda/2) / Em 21 dias (perda×1,2, badge META) + faixa "🎯 Resultado esperado: até −Xkg em 21 dias"
4. **3 bônus**: Dicas para acelerar resultado · 40 Sobremesas que aceleram o Metabolismo · 20 Shakes Emagrecedores
5. Card **"Tudo que você terá acesso garantindo — Até {data por extenso}"**: 5 entregáveis + 3 bônus
   - âncora ~~TUDO ISSO DE R$ 293,80~~ → **POR APENAS R$ 37** → *Ou 6x de R$ 6,94*
6. CTA verde **"QUERO COMEÇAR 🥰"**
7. **Garantia de 30 dias** (texto: "todo produto é obrigado a dar no mínimo 7 dias...")
8. **FAQ** (7 perguntas em acordeão)
9. CTA final **"QUERO COMEÇAR AGORA! 🔥"**
10. Rodapé de segurança ("🔒 Pagamento 100% seguro...")

**Variantes de preço encontradas no bundle** (a `B` não é usada no fluxo padrão):

| Variante | Preço | Parcelas | Checkout (PayT) |
|---|---|---|---|
| A (em uso) | R$ 37 | 6x R$ 6,94 | `checkout.payt.com.br/c1335faf...` |
| B | R$ 47 | 6x R$ 8,82 | `checkout.payt.com.br/259ae3f8...` |

---

## 5. Tracking da referência

- **Endpoint:** `POST /api/track` (função serverless deles) via `navigator.sendBeacon`.
- **Payload:**

```json
{
  "quiz_id": "segredo-da-insulina",          // ou "segredo-insulina-lastlink" conforme a variante
  "session_id": "uuid",
  "event_type": "page_view | answer | checkout_click",
  "page_number": 12,
  "field_name": "barriers",
  "field_value": "[\"financeiro\"]",
  "utm_source": "...", "utm_medium": "...", "utm_campaign": "...",
  "utm_content": "...", "utm_term": "...", "fbclid": "..."
}
```

- `page_view` a cada troca de tela; `answer` a cada resposta; `checkout_click` ao clicar no CTA da oferta.
- UTMs persistidas em `sessionStorage` + `localStorage` (chave `qa_utm_v1`).
- **UTMify** no `<head>`: `cdn.utmify.com.br/scripts/utms/latest.js` + pixel `pixel.js` com `window.pixelId = "6a440a436249c9e5d780020d"`.
- Meta `facebook-domain-verification` = `27nre2xeip4zpbsdu63pkub1ax2gr4`.

---

## 6. Design (tokens extraídos do CSS)

| Token | HSL | Uso |
|---|---|---|
| `--background` | `30 60% 97%` (~#FCF5ED) | fundo creme do app |
| `--foreground` | `25 40% 18%` | texto marrom |
| `--primary` / `--coral` | `25 100% 50%` | laranja das ênfases, títulos e CTA padrão |
| `--secondary` | `37 100% 85%` | pêssego (pílulas, garantia) |
| `--accent` | `45 100% 65%` | amarelo (gradiente da barra de progresso) |
| `--btn-green` | `145 63% 42%` | verde dos CTAs de conversão (pulsa) |
| `--bege` / `--border` | `30 40% 88%` | bordas de opções/cards |
| `--muted-foreground` | `25 25% 45%` | textos secundários |
| `--destructive` | `0 84% 60%` | ❌ dos alertas |

- Layout: coluna única **max-width 512 px** (`max-w-lg`), **altura 100dvh**, topo fixo (voltar + logo + barra de progresso) e área com scroll interno.
- Capa em 3 blocos: título (20px/1.1 preto) → foto (ocupa o restante) → prova + CTA + selos.
- Botões: `.btn-quiz` (laranja) e `.btn-quiz-green` (verde com `pulse-scale 2s infinite`).
- Opções: `.quiz-option` com borda 2px, hover pêssego, `.selected` pêssego + ring laranja.
- Tipografia: títulos 24px bold; corpo 14–16px; microtextos 10–12px — escala bem "mobile-first de quiz".

---

## 7. Pontos fortes × brechas que encontramos

**Fortes (copiados):**
1. Quiz longo com micro-compromissos + nome no meio.
2. Ancoragem Ozempic R$ 1.000 → R$ 5 e depois R$ 37.
3. Prova social numerada e personalizada pela idade/áreas.
4. Diagnóstico calculado (IMC, alertas por resposta, insight por regra).
5. Previsão de resultado com o peso da usuária (gráfico).
6. Oferta em blocos claros: plano → bônus → stack → âncora → preço → garantia → FAQ.
7. Checkout A/B 50/50 + UTMs no gateway + `?page=` para deep-link.
8. Zero fricção: sem e-mail, sem login, sem vídeo.

**Brechas/erros do original (corrigidos na cópia):**
1. **Faixas de idade não batiam com as chaves da estatística**: as opções são `18-27 / 28-39 / 40-54 / 54+`, mas a tabela de `%` é `30-39 / 40-49 / 50-59 / 60+` → a tela 5 **sempre** mostrava "87,4% / acima de 40 anos". Corrigimos o mapa (e deixamos conservador).
2. **Variante B de preço (R$ 47) sem uso** — a oferta chama sempre `priceVariant: "A"`. Deixamos configurável em `config.js`.
3. **Capa antes/depois** existia no bundle mas não era acessível pelo fluxo (`default:` do switch). Virou `?capa=antes`.
4. **Stat hardcoded** `d = 8 vagas` — recalculada por hora (mesma fórmula), ok.
5. **Tracking depende de backend próprio** (`/api/track`). Aqui é opcional (`trackEndpoint`).
6. **`utm_medium=`, `utm_content=`, `utm_term=` vazios** iam no link do checkout; mantivemos (inofensivo).
7. Textos com acentos faltando em alguns campos do bundle ("nao", "pressao"…). Revisados.
8. Claims fortes (Ozempic, "Médica", antes/depois, "+12.847", "pressão normalizou") — **validar com o jurídico/Anvisa antes de escalar**.
