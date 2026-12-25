# 06 · GitHub → Lovable (lançamento)

## 1) GitHub

Repositório: **https://github.com/r6mul6/segredo-da-insulina** (público, branch `main`).

```bash
git clone https://github.com/r6mul6/segredo-da-insulina.git
# editar, commitar e dar push — o repo é a fonte de verdade do modelo
```

## 2) Lovable — como o projeto entra lá

> **Importante (doc oficial do Lovable, dez/2026):** o **Git sync não importa** um repositório existente — ele só *cria* um repositório novo a partir de um projeto Lovable. Para começar a partir de um repo, o caminho é **ZIP + “Upload code”**.

1. Baixe o ZIP pronto: `Projeto Padrão/segredo-da-insulina-lovable.zip` (ou GitHub → **Code → Download ZIP**).
2. No Lovable: dashboard → botão **+** do prompt → **Import project to Lovable**.
3. Em *App builders* escolha **Upload code** (*Everything else*).
4. Arraste o ZIP → **Start import**.
5. O Lovable lê o código, reconstrói o app no stack dele (TanStack Start) e abre o editor com um preview.
6. Confira o preview e, se quiser garantir fidelidade, cole o **prompt de modelagem** abaixo no chat do projeto.
7. Clique em **Publish** → o app fica público em `https://<seu-projeto>.lovable.app`.
8. (Opcional) **Settings → Domains** para plugar o domínio próprio.
9. (Opcional) **More → Developer → Git → Connect** cria um **novo** repositório GitHub sincronizado com o projeto Lovable (não é o `r6mul6/segredo-da-insulina` original).

### Alternativa sem ZIP — Import from URL

Se você publicar o modelo antes em qualquer host estático (Vercel, Netlify, GitHub Pages), dá para usar
`https://lovable.dev/free-import` → *Website* → colar a URL pública. O Lovable reconstrói o que é visível (texto, imagens, fontes, cores e layout) — o comportamento (quiz/estado/tracking) precisa ser reaplicado (use o prompt abaixo).

---

## Prompt de modelagem (colar no chat do Lovable)

```
Este projeto é o funil "Segredo da Insulina": um quiz mobile-first de 28 telas em página única
(estado em memória, sem rotas) + oferta com checkout A/B. O código-fonte de referência está em
assets/js/content.js (toda a copy), assets/js/app.js (telas e lógica), assets/css/styles.css
(design system) e assets/img (17 imagens).

Reconstrua/ajuste mantendo FIELMENTE a copy em português e o fluxo:

1. Layout: coluna única max-width 512px, altura 100dvh, fundo creme (#FFF5EB / hsl(30 60% 97%)),
   fonte Poppins. Topbar fixa (voltar + logo + barra de progresso) visível nas telas 2 a 28.
   Cores: laranja hsl(25 100% 50%), verde CTA hsl(145 63% 42%), pêssego hsl(37 100% 85%).
2. Telas na ordem (page 1..28):
   1 capa "AS MULHERES ACIMA DE 40 ESTÃO TROCANDO O OZEMPIC POR ESSA MISTURA DE R$5" (foto da médica)
   2 idade · 3 corpo hoje · 4 áreas do corpo (múltipla) · 5 prova social (idade+áreas) · 6 matéria
   7 nome · 8 incômodo com o peso · 9 tentativas · 10 "seu corpo aprendeu a resistir"
   11 barreiras (múltipla) · 12 Ozempic R$1.000 vs R$5 · 13 objetivos (múltipla) · 14 inchaço
   15 como age · 16 peso · 17 altura · 18 peso desejado · 19 previsão (gráfico SVG animado)
   20 rotina · 21 sono · 22 compromisso · 23 primeiro resultado · 24 loading de análise (~6,3s)
   25 diagnóstico (IMC real, alertas por firstResult, insight por prioridade, benefícios, depoimento)
   26 depoimentos · 27 loading "rotina de 21 dias" (~8,5s) · 28 oferta.
3. Escolhas únicas avançam sozinhas após 300ms; múltiplas têm botão Continuar desabilitado até 1 seleção.
4. Personalização: {nome} nas telas 8,10,15,19,25,28; IMC = max(24.9, peso/altura²);
   perda projetada = round((peso − meta) * 1.2); plano de 21 dias usa esses kg;
   vagas = round(8 − (hora−7)*7/16) (8 antes das 7h, 1 após 23h).
5. Oferta: plano 21 dias + 3 bônus + stack de R$ 293,80 → R$ 37 (6x R$ 6,94) + garantia 30 dias
   + FAQ (7 perguntas em acordeão) + CTAs verdes. Dois CTAs "QUERO COMEÇAR" e "QUERO COMEÇAR AGORA! 🔥".
6. Checkout A/B 50/50: PayT https://checkout.payt.com.br/c1335faf2cc7c64c3f15e91af7812571
   e LastLink https://lastlink.com/p/C23B1D3A1/checkout-payment/ — persistir em localStorage
   (chave ab_checkout_v1), permitir override ?ab=payt|lastlink e anexar UTMs + sid ao link.
7. Parâmetros de URL: ?page=N abre direto na tela N; ?capa=antes usa a capa antes/depois.
8. Tracking: dataLayer + eventos page_view (a cada tela), answer (campo/valor) e checkout_click (tela 28),
   UTMs persistidas em localStorage, script UTMify + pixel 6a440a436249c9e5d780020d no <head>.
9. Não remova nenhuma tela, opção, emoji, bônus nem FAQ. Não adicione login, e-mail ou vídeo.
```

---

## 3) Depois de publicado — checklist

- [ ] Trocar `APP_CONFIG.checkout.payt` / `.lastlink` pelos checkouts da sua operação.
- [ ] Trocar `window.pixelId` (UTMify) e `facebook-domain-verification` pelo seu domínio.
- [ ] Definir `APP_CONFIG.trackEndpoint` se quiser o log de eventos no seu backend.
- [ ] Revisar claims (Ozempic, "Médica", antes/depois, "+12.847") — jurídico/Anvisa.
- [ ] Subir fotos/depoimentos próprios (as imagens atuais são da referência).
- [ ] Testar `?page=28` (deep-link da oferta), `?ab=payt`, `?ab=lastlink`, `?capa=antes`.
- [ ] Conferir checkout com UTMs + `sid` no link final.
