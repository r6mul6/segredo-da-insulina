/* ============================================================
   CONTENT — toda a copy do funil "Segredo da Insulina"
   Modelado a partir da referência (segredo-insulina-quiz.vercel.app)
   Fluxo: 28 telas — capa, 22 perguntas/interações, análise,
   diagnóstico, prova, loading, oferta.
   ============================================================ */
window.CONTENT = (function () {

  /* ---------------- helpers de personalização ---------------- */

  // Idade → estatística de prova social (faixa → %)
  const ageStats = {
    "18-27": { pct: "72,6%", label: "27 anos" },
    "28-39": { pct: "79,8%", label: "39 anos" },
    "40-54": { pct: "91,3%", label: "54 anos" },
    "54+":   { pct: "93,1%", label: "60 anos" }
  };

  // Áreas do corpo → artigo + label (para a frase "acúmulo de gordura na barriga")
  const areaArticle = {
    papada:     { artigo: "na",  label: "Papada" },
    bracos:     { artigo: "nos", label: "Braços" },
    barriga:    { artigo: "na",  label: "Barriga" },
    cintura:    { artigo: "na",  label: "Cintura" },
    gluteos:    { artigo: "nos", label: "Glúteos" },
    coxas:      { artigo: "nas", label: "Coxas" },
    "corpo-todo": { artigo: "no", label: "Corpo Todo" }
  };

  function areaPhrase(areas) {
    const list = (areas || [])
      .filter((a) => areaArticle[a] && a !== "corpo-todo")
      .map((a) => `${areaArticle[a].artigo} ${areaArticle[a].label}`);
    if (list.length === 0) return "na Barriga";
    if (list.length === 1) return list[0];
    if (list.length === 2) return `${list[0]} e ${list[1]}`;
    const last = list[list.length - 1];
    return `${list.slice(0, -1).join(", ")} e ${last}`;
  }

  /* ---------------- perguntas ---------------- */

  const age = [
    { value: "18-27", emoji: "🌸", label: "18 – 27 anos" },
    { value: "28-39", emoji: "💐", label: "28 – 39 anos" },
    { value: "40-54", emoji: "🌺", label: "40 – 54 anos" },
    { value: "54+",   emoji: "🌷", label: "54+ anos" }
  ];

  const bodyTypes = [
    { value: "medio",        label: "Médio",         img: "assets/img/body-medio.webp" },
    { value: "acima-do-peso", label: "Acima do peso", img: "assets/img/body-acima.webp" },
    { value: "sobrepeso",    label: "Sobrepeso",     img: "assets/img/body-sobrepeso.webp" },
    { value: "plus-size",    label: "Plus Size",     img: "assets/img/body-plussize.webp" }
  ];

  const bodyAreas = [
    { value: "papada",     emoji: "😊", label: "Papada" },
    { value: "bracos",     emoji: "💪", label: "Braços" },
    { value: "barriga",    emoji: "🤰", label: "Barriga" },
    { value: "cintura",    emoji: "💝", label: "Cintura" },
    { value: "gluteos",    emoji: "🍑", label: "Glúteos" },
    { value: "coxas",      emoji: "🦵", label: "Coxas" },
    { value: "corpo-todo", emoji: "✨", label: "Corpo Todo" }
  ];

  const weightImpact = [
    { value: "autoestima",     emoji: "💔", title: "Minha autoestima",     desc: "Me olho no espelho e não me reconheço mais" },
    { value: "saude",          emoji: "🩺", title: "Minha saúde",          desc: "Sinto que minha saúde está em risco" },
    { value: "relacionamentos", emoji: "👥", title: "Meus relacionamentos", desc: "Evito sair, tirar foto ou me encontrar com pessoas" },
    { value: "rotina",         emoji: "📅", title: "Minha rotina",         desc: "Não tenho energia pra cuidar da família e de mim mesma" }
  ];

  const appearance = [
    { value: "varias-vezes", emoji: "😞", label: "Sim, várias vezes. Perco e logo ganho de volta" },
    { value: "nao-mantem",   emoji: "😶", label: "Sim, mas nunca consigo manter" },
    { value: "primeira-vez", emoji: "✨", label: "Estou tentando pela primeira vez de verdade" },
    { value: "tudo",         emoji: "😩", label: "Já tentei de tudo e nada funcionou" }
  ];

  const barriers = [
    { value: "dinheiro",   emoji: "💸", label: "Já gastei dinheiro e não tive resultado" },
    { value: "financeiro", emoji: "💰", label: "Não tenho condições de pagar o Ozempic" },
    { value: "constancia", emoji: "📉", label: "Começo e não consigo manter" },
    { value: "fome",       emoji: "🍫", label: "Sinto fome e acabo cedendo" },
    { value: "tempo",      emoji: "⏰", label: "Não tenho tempo para dietas" }
  ];

  const goals = [
    { value: "saude",      emoji: "❤️", label: "Melhorar minha saúde" },
    { value: "peso",       emoji: "⚖️", label: "Perder peso de verdade" },
    { value: "desinchar",  emoji: "💧", label: "Desinchar logo na primeira semana" },
    { value: "energia",    emoji: "⚡", label: "Ter mais energia no dia a dia" },
    { value: "autoestima", emoji: "🌸", label: "Me sentir bem comigo mesma" }
  ];

  const bloating = [
    { value: "sempre",    emoji: "😣", label: "Sim, quase todo dia me sinto inchada" },
    { value: "as-vezes",  emoji: "😐", label: "Às vezes, especialmente à noite" },
    { value: "raramente", emoji: "😊", label: "Raramente" }
  ];

  const routine = [
    { value: "fora",    emoji: "🏢", label: "Trabalho fora de casa" },
    { value: "home",    emoji: "🏠", label: "Trabalho em casa / home office" },
    { value: "casa",    emoji: "👨‍👩‍👧", label: "Cuido da casa e da família" },
    { value: "corrida", emoji: "🏃‍♀️", label: "Tenho uma rotina bastante corrida e irregular" }
  ];

  const sleep = [
    { value: "menos-5", emoji: "😴", label: "Menos de 5h" },
    { value: "5-7",     emoji: "🌙", label: "5 – 7 horas" },
    { value: "7-9",     emoji: "😊", label: "7 – 9 horas" },
    { value: "mais-9",  emoji: "💤", label: "Mais de 9h" }
  ];

  const commitment = [
    { value: "sim",     emoji: "😍", label: "Sim, me comprometo!" },
    { value: "hoje",    emoji: "🤩", label: "Quero começar hoje mesmo" },
    { value: "duvidas", emoji: "🤔", label: "Ainda tenho algumas dúvidas" }
  ];

  const firstResult = [
    { value: "saude",      emoji: "❤️", label: "Melhorar minha saúde" },
    { value: "peso",       emoji: "⚖️", label: "Perder peso de verdade" },
    { value: "desinchar",  emoji: "💧", label: "Desinchar logo na primeira semana" },
    { value: "energia",    emoji: "⚡", label: "Ter mais energia no dia a dia" },
    { value: "autoestima", emoji: "🌸", label: "Me sentir bem comigo mesma" }
  ];

  /* ---------------- passos de "como age" ---------------- */

  const howItWorks = [
    { number: 1, icon: "assets/img/icon-antes.png",  title: "Antes",                 desc: "Metabolismo travado, fome constante" },
    { number: 2, icon: "assets/img/logo.png",        title: "Segredo da Insulina",  desc: "Mistura natural que ativa o sinal de saciedade" },
    { number: 3, icon: "🔥",                          title: "Metabolismo reativado", desc: "Corpo para de segurar gordura" },
    { number: 4, icon: "✨",                          title: "Corpo responde",        desc: "Resultado visível na 1ª semana" }
  ];

  const howItWorksChecks = [
    "Use ingredientes naturais",
    "1 a 2 vezes ao dia",
    "Receita 100% Natural"
  ];

  /* ---------------- análise / loading / diagnóstico ---------------- */

  const analysisSteps = [
    { label: "Calculando Faixa de Peso", icon: "⚖️", duration: 1800 },
    { label: "Avaliando Idade",          icon: "🎂", duration: 1500 },
    { label: "Analisando Alertas",       icon: "🔍", duration: 1600 },
    { label: "Mapeando Benefícios",      icon: "✨", duration: 1400 }
  ];

  const routineLoadingSteps = [
    "Montando sua rotina de 21 dias",
    "Personalizando seu Segredo da Insulina",
    "Calculando Ingredientes e receitas",
    "Preparando seus bônus exclusivos",
    "Rotina Pronta"
  ];

  // Sinais de alerta: o primeiro muda conforme a resposta "firstResult"
  function alerts(state) {
    const lead =
      state.firstResult === "saude"      ? "Saúde em risco" :
      state.firstResult === "peso"       ? "Resistência ao emagrecimento" :
      state.firstResult === "desinchar"  ? "Inflamação e inchaço" :
      state.firstResult === "energia"    ? "Baixa energia" :
      state.firstResult === "autoestima" ? "Autoestima comprometida" :
      "Metabolismo travado";
    return [
      lead,
      "Hormônio da saciedade fora de sincronia",
      "Metabolismo lento",
      "Resistência ao emagrecimento abdominal"
    ];
  }

  // Frase de insight — ordem de prioridade das respostas
  function insight(state) {
    if ((state.barriers || []).includes("financeiro"))
      return "🌿 GLP-1 desregulado. O que a caneta de R$1.000 trata, o Segredo da Insulina faz por R$5.";
    if (state.appearance === "tudo")
      return "🌿 Resistência ao emagrecimento identificada. Seu corpo adaptou e o Segredo da Insulina muda isso.";
    if (state.bloating === "sempre")
      return "🌿 Inflamação intestinal identificada. O Segredo da Insulina começa a agir na primeira semana.";
    if ((state.bodyAreas || []).includes("barriga"))
      return "🌿 Acúmulo de gordura abdominal identificado. É exatamente o que o Segredo da Insulina ataca.";
    if (state.weightImpact === "autoestima")
      return "🌿 Cortisol elevado identificado. O Segredo da Insulina age no hormônio que acumula gordura na barriga.";
    if (state.sleep === "menos-5" || state.sleep === "5-7")
      return "🌿 Sono insuficiente travando seu metabolismo. O Segredo da Insulina age nesse ciclo.";
    return "🌿 Metabolismo desregulado identificado. O Segredo da Insulina recalibra o sinal de saciedade.";
  }

  const benefits = [
    "Metabolismo reativado",
    "Barriga desinchada nos primeiros dias",
    "Fome controlada sem remédio",
    "Mais energia e Saúde",
    "Sem efeito sanfona",
    "Sobremesas que não travam o resultado"
  ];

  /* ---------------- prova social ---------------- */

  const diagnosisTestimonial = {
    img: "assets/img/depoimento-antes-depois.jpg",
    quote: "Perdi 11kg em 5 semanas!",
    name: "Rose, 52 anos - São Paulo"
  };

  const testimonials = [
    { quote: "Perdi 9kg em 21 dias. Tive que jogar algumas calças e shorts fora.", name: "Maria",   age: 47, result: "-9kg",  image: "assets/img/antes-depois-maria.jpg" },
    { quote: "Minha pressão normalizou e o médico reduziu meu remédio.",          name: "Rosana",  age: 52, result: "-7kg",  image: "assets/img/antes-depois-rosana.jpg" },
    { quote: "Me olhei no espelho e me reconheci de novo.",                       name: "Fernanda", age: 43, result: "-11kg", image: "assets/img/antes-depois-fernanda.jpg" },
    { quote: "Voltei a ter energia pra cuidar dos meus filhos.",                  name: "Claudia", age: 36, result: "-8kg",  image: "assets/img/antes-depois-claudia.jpg" }
  ];

  /* ---------------- oferta ---------------- */

  const pricing = {
    A: { price: "R$ 27,90", installments: "Ou em até 12x no cartão", anchor: "R$ 293,80" },
    B: { price: "R$ 47", installments: "Ou 6x de R$ 8,82", anchor: "R$ 293,80" }
  };

  const bonuses = [
    { title: "Bônus 1: Dicas para acelerar resultado", desc: "São dicas que vão aumentar seus resultados em até 30%" },
    { title: "Bônus 2: 40 Sobremesas que aceleram o Metabolismo", desc: "Você pode comer doces sem problemas" },
    { title: "Bônus 3: 20 Shakes Emagrecedores", desc: "Vitaminas, shakes e bebidas deliciosas" }
  ];

  const deliverables = [
    { text: "Receitas completas do Segredo da Insulina", bonus: false },
    { text: "Rotina de 21 dias passo a passo", bonus: false },
    { text: "Acesso ao Aplicativo Exclusivo", bonus: false },
    { text: "Lista completa dos ingredientes", bonus: false },
    { text: "Acesso vitalício ao app", bonus: false },
    { text: "BÔNUS: Dicas para acelerar resultados", bonus: true },
    { text: "BÔNUS: 20 Shakes para emagrecer", bonus: true },
    { text: "BÔNUS: 40 sobremesas que aceleram metabolismo", bonus: true }
  ];

  const faq = [
    { q: "O Segredo da Insulina realmente funciona?", a: "Sim. A fórmula é baseada em ingredientes termogênicos comprovados que aceleram o metabolismo e queimam gordura localizada. Milhares de mulheres já comprovaram os resultados em até 30 dias." },
    { q: "Quanto tempo leva para ver resultados?", a: "A maioria das mulheres percebe diferença já na primeira semana. Resultados visíveis de perda de peso aparecem entre 7 e 14 dias seguindo o protocolo corretamente." },
    { q: "É seguro? Tem efeitos colaterais?", a: "100% seguro. São ingredientes naturais e caseiros. Não é remédio, não precisa de receita médica e não causa efeitos colaterais." },
    { q: "Como vou receber o protocolo?", a: "Imediatamente após o pagamento, você recebe acesso ao aplicativo exclusivo com a receita completa, protocolo de 30 dias e todos os bônus. Acesso vitalício e instantâneo." },
    { q: "E se não funcionar pra mim?", a: "Você tem 30 dias de garantia incondicional. Se não gostar ou não ver resultado, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é ZERO." },
    { q: "O pagamento é seguro?", a: "Totalmente. Usamos plataforma de pagamento criptografada, a mesma utilizada por grandes empresas. Seus dados estão 100% protegidos." },
    { q: "Preciso comprar ingredientes caros?", a: "Não! Todos os ingredientes são baratos e encontrados em qualquer supermercado. Você gasta menos de R$15 por semana." }
  ];

  const guarantee = {
    badge: ["GARANTIA", "30", "DIAS"],
    title: "Garantia de Reembolso",
    paragraphs: [
      "Todo produto é obrigado a dar no mínimo 7 dias de garantia, porém confiamos tanto na fórmula que oferecemos 30 dias corridos.",
      "Ou seja, se você não gostar ou não funcionar pra você, nós reembolsaremos cada centavo que você pagou, sem questionar."
    ]
  };

  /* ---------------- plano de 21 dias (oferta) ---------------- */

  function planMilestones(kgTotal) {
    return [
      { day: "Em 7 dias",  desc: "Desincha e vê os primeiros resultados", icon: "✨" },
      { day: "Em 14 dias", desc: `Perda de até ${Math.round(kgTotal / 2)}kg`, icon: "🔥" },
      { day: "Em 21 dias", desc: `Perda de até ${kgTotal}kg`, icon: "🏆", isMeta: true }
    ];
  }

  return {
    age, ageStats, areaArticle, areaPhrase,
    bodyTypes, bodyAreas, weightImpact, appearance, barriers, goals, bloating,
    routine, sleep, commitment, firstResult,
    howItWorks, howItWorksChecks,
    analysisSteps, routineLoadingSteps,
    alerts, insight, benefits,
    diagnosisTestimonial, testimonials,
    pricing, bonuses, deliverables, faq, guarantee, planMilestones
  };
})();
