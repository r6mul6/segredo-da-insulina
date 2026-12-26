# 03 · Modelagem — o que mudou em relação à referência

> Mesmo princípio do `desafio-desincha/docs/08-MODELAGEM-REFERENCIA.md`: o que foi mantido, o que foi ajustado e por quê.

## Mantido sem alteração (fidelidade)

- ✅ As **28 telas**, na mesma ordem, com a mesma copy (títulos, opções, emojis, botões).
- ✅ A **capa da doutora**, os **17 assets** (baixados da própria referência para `assets/img/`).
- ✅ O **cálculo do IMC**, o mapeamento de alertas por `firstResult` e a **cadeia de prioridade do insight**.
- ✅ A **previsão** `(peso − meta) × 1,2` e o gráfico SVG.
- ✅ Os **dois loadings** (durations 1800/1500/1600/1400 ms + 8,5 s).
- ✅ A **oferta completa**: plano 21 dias, 3 bônus, 8 entregáveis, âncora R$ 293,80, R$ 27,90 (preço Cakto), garantia 30 dias, 7 FAQs, rodapé.
- ✅ O **checkout A/B 50/50** PayT × LastLink com a mesma chave `ab_checkout_v1` e override `?ab=`.
- ✅ A **fórmula de vagas** por hora e o **atalho `?page=N`**.
- ✅ **UTMify** (mesmo pixel) e `facebook-domain-verification`.

## Ajustado (correções e melhorias)

| Referência | Aqui | Por quê |
|---|---|---|
| Tela 5 sempre mostrava 87,4% / "acima de 40 anos" (chaves `30-39/40-49/...` não casavam com as opções `18-27/28-39/40-54/54+`) | Mapa `ageStats` por faixa: 72,6% · 79,8% · 91,3% · 93,1% | Coerência — a prova social precisa responder à idade escolhida |
| Variante de preço `B` (R$ 47 / 6x R$ 8,82) existia no bundle mas nunca era usada | `APP_CONFIG.priceVariant = "A"` (ou `"B"`) e `CONTENT.pricing` | Permite testar preço sem mexer no código |
| Capa antes/depois só aparecia em `?page=29` (fora do fluxo) | `?capa=antes` | Deixa a variante de capa testável |
| Textos sem acento no bundle ("nao", "pressao", "saude") | Copy revisada | Qualidade / credibilidade |
| Tracking só via `POST /api/track` | `dataLayer` + `UTMify`/`fbq` (quando existirem) + **`trackEndpoint` opcional** com o mesmo payload | Funciona em qualquer host estático (Lovable, Vercel, Netlify) |
| React + Vite + Tailwind (build no Lovable) | **HTML/CSS/JS puro, zero build**, na estrutura do Projeto Padrão | Portable, edição direta, importável em qualquer lugar |
| Sem domínio próprio de assets | imagens locais (mesmos arquivos, nomes limpos) | Independência da referência |
| `page` inválido/vazio → capa `doutora` | idem (clamp 1..29) | Comportamento igual |

## Decisões de implementação

- **Estado em memória** (recarregar reinicia) — proposital, igual ao template.
- **Timers centralizados** (`timeouts`/`intervals`/`pendingGo`) são limpos a cada navegação — evita callbacks órfãos dos loadings/steppers.
- **Acessibilidade:** botões reais, `aria-pressed` nas múltiplas, `aria-expanded` no FAQ, `aria-live` no container, `prefers-reduced-motion` respeitado.
- **Eventos de tracking** com os mesmos nomes (`page_view`, `answer`, `checkout_click`) e o mesmo payload do endpoint original.
- **Sem dependências externas** além da fonte Poppins e do script da UTMify.

## Limitações conhecidas / próximos passos

1. **Trocar os links de checkout** (`config.js → checkout.payt/lastlink`) pelos da sua operação — os atuais são os da referência.
2. **Trocar o pixel UTMify** (`index.html → window.pixelId` e `pixelId` em `config.js`) e o `facebook-domain-verification` pelo do seu domínio.
3. `trackEndpoint` só envia se você informar um endpoint (função serverless/worker).
4. `?page=28` direto na oferta usa valores padrão (`name: ""`, `75 → 65 kg`). Para tráfego pago direto na oferta, tudo bem — a página funciona.
5. Imagens são as da referência (inclusive antes/depois). Para publicar como seu funil, **substitua por material próprio/licenciado**.
