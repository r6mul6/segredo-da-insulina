/* ============================================================
   APP — motor do funil "Segredo da Insulina"
   28 telas: capa → 22 perguntas/interações → análise →
   diagnóstico → depoimentos → loading → oferta (checkout A/B)
   Parâmetros de URL:
     ?page=N        abre direto na tela N (1..28)
     ?ab=payt|lastlink  força a variante de checkout
     ?capa=antes    usa a capa alternativa (antes/depois)
   ============================================================ */
(function () {
  "use strict";

  const CFG = window.APP_CONFIG;
  const C = window.CONTENT;
  const T = window.Track;
  const app = document.getElementById("app");

  const TOTAL_PAGES = 29;  // 1..28 são telas; 29 é o limite p/ barra
  const OFFER_PAGE = 28;

  /* ---------------- utilidades ---------------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- estado ---------------- */
  const state = {
    page: 1,
    age: "",
    bodyType: "",
    bodyAreas: [],
    name: "",
    weightImpact: "",
    appearance: "",
    barriers: [],
    goals: [],
    weight: 75,
    height: 165,
    desiredWeight: 65,
    routine: [],
    sleep: "",
    commitment: "",
    bloating: "",
    firstResult: ""
  };

  (function readUrl() {
    const p = new URLSearchParams(location.search);
    const n = parseInt(p.get("page"), 10);
    state.page = (Number.isFinite(n) && n >= 1) ? n : 1;
  })();

  const coverAlt = new URLSearchParams(location.search).get("capa") === "antes";

  /* ---------------- timers ---------------- */
  let timeouts = [];
  let intervals = [];
  let pendingGo = null;

  function cleanup() {
    timeouts.forEach(clearTimeout);
    intervals.forEach(clearInterval);
    timeouts = []; intervals = []; pendingGo = null;
  }
  function later(fn, ms) {
    const t = setTimeout(fn, ms);
    timeouts.push(t);
    return t;
  }
  function every(fn, ms) {
    const iv = setInterval(fn, ms);
    intervals.push(iv);
    return iv;
  }

  /* ---------------- navegação ---------------- */
  function go(page) {
    cleanup();
    state.page = Math.max(1, Math.min(TOTAL_PAGES, page));
    render();
  }
  function next() { go(state.page + 1); }
  function back() { go(Math.max(1, state.page - 1)); }
  function answerAndAdvance(field, value, delay) {
    updateState(field, value);
    clearTimeout(pendingGo);
    pendingGo = setTimeout(next, delay == null ? 300 : delay);
    timeouts.push(pendingGo);
  }
  function updateState(field, value) {
    state[field] = value;
    T.event("answer", state.page, field, typeof value === "object" ? JSON.stringify(value) : String(value));
  }

  /* ---------------- helpers de UI ---------------- */
  function trustHtml() {
    return `<div class="cover__trust">
      <span><span class="tick">✓</span> 100% gratuito</span>
      <span class="sep">·</span>
      <span><span class="tick">✓</span> Resultado na hora</span>
      <span class="sep">·</span>
      <span><span class="tick">✓</span> 100% natural</span>
    </div>`;
  }

  // lista de opções simples (emoji + label)
  function optionsSimple(list, selected, extraClass) {
    return `<div class="options options--mt">` + list.map((o) => {
      const sel = Array.isArray(selected) ? selected.includes(o.value) : selected === o.value;
      return `<button type="button" class="quiz-option ${extraClass || ""} ${sel ? "selected" : ""}" data-value="${esc(o.value)}">
        ${o.emoji ? `<span class="opt-emoji">${o.emoji}</span>` : ""}
        <span class="opt-label">${esc(o.label)}</span>
      </button>`;
    }).join("") + `</div>`;
  }

  function multiOptions(list, selectedArr, extraClass) {
    return `<div class="options options--mt">` + list.map((o) => {
      const sel = (selectedArr || []).includes(o.value);
      return `<button type="button" class="quiz-option ${extraClass || ""} ${sel ? "selected" : ""}" data-value="${esc(o.value)}" aria-pressed="${sel}">
        ${o.emoji ? `<span class="opt-emoji">${o.emoji}</span>` : ""}
        <span class="opt-label">${esc(o.label)}</span>
      </button>`;
    }).join("") + `</div>`;
  }

  function continueBtn(label, disabled) {
    return `<button type="button" class="btn-quiz" data-next ${disabled ? "disabled" : ""}>${label || "Continuar"}</button>`;
  }

  /* ============================================================
     TELAS
     ============================================================ */

  // 1 · capa (doutora)
  function screenCoverDoutora() {
    return `<div class="screen screen--cover fade-in">
      <img src="assets/img/logo.png" alt="Segredo da Insulina" class="cover__logo">
      <h1 class="cover__title">AS MULHERES ACIMA DE 40 ESTÃO TROCANDO O <span class="gradient-text">OZEMPIC</span> POR ESSA MISTURA DE <span class="gradient-text">R$5</span></h1>
      <p class="cover__sub">Veja os resultados já nos primeiros dias.</p>
      <div class="cover__hero">
        <div class="cover__glow"></div>
        <img src="assets/img/cover-doutora.webp" alt="Médica especialista com shake cremoso do Segredo da Insulina" class="cover__photo">
        <div class="cover__badge"><span class="emoji">🩺</span><div><b>Médica</b><small>ESPECIALISTA</small></div></div>
        <div class="cover__tag">a mistura de R$5</div>
      </div>
      <div class="cover__proof"><strong>+12.847 mulheres</strong> já descobriram a versão certa para o seu corpo</div>
      <button type="button" class="btn-quiz-green btn-sm" data-next>QUERO DESCOBRIR MINHA VERSÃO</button>
      ${trustHtml()}
    </div>`;
  }

  // 1b · capa alternativa (antes/depois) — ?capa=antes
  function screenCoverAntesDepois() {
    return `<div class="screen screen--cover screen--cover-alt fade-in">
      <img src="assets/img/logo.png" alt="Segredo da Insulina" class="cover__logo">
      <h1 class="cover__title">AS MULHERES ACIMA DE 40 ESTÃO TROCANDO O <span class="gradient-text">OZEMPIC</span> POR ESSA MISTURA DE <span class="gradient-text">R$5</span></h1>
      <p class="cover__sub">Veja os resultados já nos primeiros dias.</p>
      <div class="cover__hero">
        <div class="cover__pair">
          <div class="cover__pair-col">
            <div class="cover__pair-fig cover__pair-fig--before"><img src="assets/img/cover-antes.jpg" alt="Antes"></div>
            <div class="cover__pair-tag">ANTES</div>
          </div>
          <div class="cover__pair-col">
            <div class="cover__pair-fig cover__pair-fig--after"><img src="assets/img/cover-depois.jpg" alt="Depois"></div>
            <div class="cover__pair-tag cover__pair-tag--after">DEPOIS</div>
          </div>
        </div>
        <div class="cover__delta">
          <div class="cover__delta-arrow">→</div>
          <div class="cover__delta-kg">-12kg</div>
          <div class="cover__delta-days">em 21 dias</div>
        </div>
      </div>
      <div class="cover__proof"><strong>+12.847 mulheres</strong> já descobriram a versão certa para o seu corpo</div>
      <button type="button" class="btn-quiz-green btn-sm" data-next>QUERO DESCOBRIR MINHA VERSÃO</button>
      ${trustHtml()}
    </div>`;
  }

  // 2 · idade
  function screenAge() {
    return `<div class="screen fade-in">
      <h2 class="title">Qual a sua idade?</h2>
      ${optionsSimple(C.age, state.age, "opt--lg")}
    </div>`;
  }

  // 3 · corpo hoje
  function screenBodyType() {
    return `<div class="screen fade-in">
      <h2 class="title title--extrabold">Como está seu <span class="gradient-text">corpo hoje</span>?</h2>
      <div class="body-grid">
        ${C.bodyTypes.map((o) => `<button type="button" class="quiz-option ${state.bodyType === o.value ? "selected" : ""}" data-value="${esc(o.value)}">
          <img src="${esc(o.img)}" alt="${esc(o.label)}" loading="lazy">
          <span class="opt-label">${esc(o.label)}</span>
        </button>`).join("")}
      </div>
    </div>`;
  }

  // 4 · áreas do corpo (multi)
  function screenBodyAreas() {
    return `<div class="screen fade-in">
      <h2 class="title title--sm title--tight">Onde você mais sente que o seu <span class="gradient-text">corpo mudou</span>?</h2>
      <div class="areas-layout">
        <div class="areas-figure"><img src="assets/img/body-areas.webp" alt="Áreas do corpo" loading="lazy"></div>
        <div class="areas-list">
          ${C.bodyAreas.map((o) => {
            const sel = state.bodyAreas.includes(o.value);
            return `<button type="button" class="quiz-option opt--sm ${sel ? "selected" : ""}" data-value="${esc(o.value)}" aria-pressed="${sel}">
              <span>${o.emoji}</span><span class="opt-label opt-label--sm">${esc(o.label)}</span>
            </button>`;
          }).join("")}
        </div>
      </div>
      ${continueBtn("Continuar", state.bodyAreas.length === 0)}
    </div>`;
  }

  // 5 · prova social (estatística por idade + área)
  function screenSocialProof() {
    const st = C.ageStats[state.age] || { pct: "87,4%", label: "40 anos" };
    const phrase = C.areaPhrase(state.bodyAreas);
    return `<div class="screen screen--center fade-in">
      <div class="icon-circle"><span>🤝</span></div>
      <h2 class="title">Você não está <span class="gradient-text">sozinha.</span></h2>
      <div class="card card--pad card--center stat">
        <div class="stat__num">${esc(st.pct)}</div>
        <p class="stat__cap">das mulheres acima de ${esc(st.label)}</p>
        <p class="stat__txt">relatam acúmulo de gordura <span class="gradient-text">${esc(phrase)}</span> mesmo sem comer muito.</p>
      </div>
      <button type="button" class="btn-quiz" data-next>Entendi, quero continuar</button>
    </div>`;
  }

  // 6 · matéria (entrevista)
  function screenInterview() {
    return `<div class="screen fade-in">
      <h2 class="title">O efeito do Ozempic por R$ 5 ⭐</h2>
      <div class="figure-card"><img src="assets/img/entrevista-globo.webp" alt="Matéria sobre metabolismo e emagrecimento"></div>
      ${continueBtn("Continuar")}
    </div>`;
  }

  // 7 · nome
  function screenName() {
    return `<div class="screen screen--center fade-in" style="gap:24px">
      <h2 class="title title--extrabold">Como posso te chamar?</h2>
      <input type="text" class="name-input" id="nameInput" value="${esc(state.name)}" placeholder="Seu primeiro nome" autocomplete="given-name" autocapitalize="words" maxlength="24">
      <button type="button" class="btn-quiz" data-next id="nameNext" ${state.name.trim() ? "" : "disabled"}>Continuar</button>
    </div>`;
  }

  // 8 · o que mais incomoda no peso
  function screenWeightImpact() {
    return `<div class="screen fade-in">
      <h2 class="title"><span class="gradient-text">${esc(state.name || "Você")}</span>, o que mais te incomoda no seu peso hoje?</h2>
      <div class="options options--mt">
        ${C.weightImpact.map((o) => `<button type="button" class="quiz-option opt--top ${state.weightImpact === o.value ? "selected" : ""}" data-value="${esc(o.value)}">
          <span class="opt-emoji">${o.emoji}</span>
          <span class="opt-body"><span class="opt-title">${esc(o.title)}</span><span class="opt-desc">${esc(o.desc)}</span></span>
        </button>`).join("")}
      </div>
    </div>`;
  }

  // 9 · já tentou emagrecer
  function screenAppearance() {
    return `<div class="screen fade-in">
      <h2 class="title">Você já tentou <span class="gradient-text">emagrecer antes</span>?</h2>
      ${optionsSimple(C.appearance, state.appearance, "opt--sm")}
    </div>`;
  }

  // 10 · virada (corpo aprendeu a resistir)
  function screenReframe() {
    return `<div class="screen screen--center fade-in" style="gap:20px">
      <div style="font-size:48px;line-height:1">🧬</div>
      <h2 class="title title--sm"><span class="gradient-text">${esc(state.name || "Você")}</span>, seu corpo aprendeu a resistir.</h2>
      <p style="font-size:16px;color:var(--muted-fg);line-height:1.6">É biologia, não falta de força de vontade.</p>
      <p style="font-size:16px;font-weight:600;line-height:1.6">O Segredo da Insulina muda esse sinal por dentro.</p>
      <button type="button" class="btn-quiz" data-next>Entendi, continuar</button>
    </div>`;
  }

  // 11 · barreiras (multi)
  function screenBarriers() {
    return `<div class="screen fade-in">
      <h2 class="title">O que mais te impede de emagrecer hoje?</h2>
      <p class="sub" style="margin-top:-4px">Selecione todas que se aplicam</p>
      ${multiOptions(C.barriers, state.barriers, "opt--sm")}
      ${continueBtn("Continuar", state.barriers.length === 0)}
    </div>`;
  }

  // 12 · Ozempic R$ 1.000 vs Segredo R$ 5
  function screenOzempic() {
    return `<div class="screen screen--center fade-in" style="gap:20px">
      <div style="font-size:48px;line-height:1">💉</div>
      <h2 class="title title--sm">A caneta Ozempic custa R$ 1.000 por mês e para de funcionar quando a gente para de usar.</h2>
      <div class="insight-box">
        <p>O <span class="gradient-text">Segredo da Insulina</span> faz o mesmo por menos de <span class="gradient-text">R$5 no mercado</span>.</p>
        <p class="insight-sub">Sem ingrediente caro. Sem farmácia. Só o liquidificador.</p>
      </div>
      ${continueBtn("Continuar")}
    </div>`;
  }

  // 13 · objetivos (multi)
  function screenGoals() {
    return `<div class="screen fade-in">
      <h2 class="title">O que você quer <span class="gradient-text">conquistar</span>?</h2>
      <p class="sub" style="margin-top:-4px">Selecione todas que se aplicam</p>
      ${multiOptions(C.goals, state.goals, "opt--sm")}
      ${continueBtn("Continuar", state.goals.length === 0)}
    </div>`;
  }

  // 14 · inchaço
  function screenBloating() {
    return `<div class="screen fade-in">
      <h2 class="title">Você tem inchaço, barriga dura ou digestão lenta com frequência?</h2>
      ${optionsSimple(C.bloating, state.bloating, "opt--sm")}
    </div>`;
  }

  // 15 · como age
  function screenHowItWorks() {
    return `<div class="screen fade-in" style="padding-top:24px;gap:20px">
      <h2 class="title"><span class="gradient-text">${esc(state.name || "Você")}</span>, veja como o Segredo da Insulina age! 🎉</h2>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${C.howItWorksChecks.map((t) => `<div class="check-row"><span class="check">✓</span><span class="txt">${esc(t)}</span></div>`).join("")}
      </div>
      <div class="steps-grid">
        ${C.howItWorks.map((s) => {
          const isImg = /\.(png|jpe?g|webp|svg)$/i.test(s.icon);
          return `<div class="step-card">
            <div class="step-card__num">${s.number}</div>
            <div class="step-card__icon">${isImg ? `<img src="${esc(s.icon)}" alt="${esc(s.title)}">` : `<span>${s.icon}</span>`}</div>
            <div class="step-card__title">${esc(s.title)}</div>
            <div class="step-card__desc">${esc(s.desc)}</div>
          </div>`;
        }).join("")}
      </div>
      <button type="button" class="btn-quiz" data-next>Entendi! Continuar 🚀</button>
    </div>`;
  }

  // 16/17/18 · peso, altura, peso desejado
  function screenWeight() {
    return `<div class="screen screen--center fade-in" style="gap:24px">
      <h2 class="title title--extrabold">Qual é seu <span class="gradient-text">peso atual</span>?</h2>
      <div class="value-display"><span id="valueDisplay">${state.weight}</span><span class="unit">kg</span></div>
      ${stepperHtml()}
      <button type="button" class="btn-quiz" data-next>Continuar</button>
    </div>`;
  }
  function screenHeight() {
    return `<div class="screen screen--center fade-in" style="gap:24px">
      <h2 class="title title--extrabold">Qual é sua <span class="gradient-text">altura</span>?</h2>
      <div class="value-display"><span id="valueDisplay">${state.height}</span><span class="unit">cm</span></div>
      ${stepperHtml()}
      <button type="button" class="btn-quiz" data-next>Continuar</button>
    </div>`;
  }
  function screenDesiredWeight() {
    if (state.desiredWeight >= state.weight) state.desiredWeight = Math.max(40, state.weight - 1);
    const diff = state.weight - state.desiredWeight;
    return `<div class="screen screen--center fade-in" style="gap:24px">
      <h2 class="title title--extrabold">Qual é seu <span class="gradient-text">peso desejado</span>?</h2>
      <div class="value-display"><span id="valueDisplay">${state.desiredWeight}</span><span class="unit">kg</span></div>
      ${stepperHtml()}
      ${diff > 0 ? `<div class="meta-pill" id="metaPill">Meta: perder ${diff} kg 🎯</div>` : ""}
      <button type="button" class="btn-quiz" data-next>Continuar</button>
    </div>`;
  }
  function stepperHtml() {
    return `<div class="stepper">
      <button type="button" data-delta="-5">-5</button>
      <button type="button" data-delta="-1">−</button>
      <button type="button" data-delta="1">+</button>
      <button type="button" data-delta="5">+5</button>
    </div>`;
  }

  // 19 · previsão de resultado
  function screenForecast() {
    const diff = state.weight - state.desiredWeight;
    const projectedLoss = Math.round(diff * 1.2);
    const projectedWeight = state.weight - projectedLoss;
    return `<div class="screen screen--center fade-in" style="gap:20px">
      <h2 class="title title--sm"><span class="gradient-text">${esc(state.name || "Você")}</span>, esse objetivo é totalmente alcançável!</h2>
      <div class="forecast" id="forecast">
        <div class="forecast__goal">
          <div class="forecast__goal-row">
            <div class="forecast__goal-col"><b>${state.weight}kg</b><small>hoje</small></div>
            <div class="forecast__arrow">→</div>
            <div class="forecast__goal-col forecast__goal-col--target"><b>${state.desiredWeight}kg</b><small>sua meta</small></div>
          </div>
          <div class="forecast__goal-pill" style="text-align:center"><span>Meta: perder ${diff}kg</span></div>
        </div>
        <div class="forecast__card">
          <p class="forecast__label">Previsão de resultado</p>
          <div class="forecast__chart">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="hsl(25 100% 50%)" stop-opacity="0.3"></stop>
                  <stop offset="100%" stop-color="hsl(25 100% 50%)" stop-opacity="0.02"></stop>
                </linearGradient>
              </defs>
              <path class="forecast__area" d="M5,10 L20,15 L40,30 L55,45 L70,55 L85,63 L95,85 L95,100 L5,100 Z" fill="url(#chartGrad)"></path>
              <path class="forecast__line" d="M5,10 L20,15 L40,30 L55,45 L70,55 L85,63 L95,85" fill="none" stroke="hsl(25 100% 50%)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
              <line class="forecast__dot-line" x1="0" y1="55" x2="100" y2="55" stroke="hsl(25 100% 50%)" stroke-width="0.5" stroke-dasharray="2,2"></line>
            </svg>
            <div class="forecast__tag forecast__tag--today">
              <span class="forecast__dot"></span>
              <div><b>${state.weight}kg</b><br><small>hoje</small></div>
            </div>
            <div class="forecast__tag forecast__tag--meta">
              <small>meta</small><span class="forecast__dot forecast__dot--primary"></span><b>${state.desiredWeight}kg</b>
            </div>
            <div class="forecast__tag forecast__tag--future">
              <span class="forecast__dot forecast__dot--future"></span><b>${projectedWeight}kg</b><span class="fire">🔥</span>
            </div>
          </div>
          <p class="forecast__foot">Com o método certo, você pode chegar até <b>${projectedWeight}kg</b> — <span class="strong">${projectedLoss}kg a menos!</span></p>
        </div>
      </div>
      <button type="button" class="btn-quiz" data-next>VAMOS LÁ</button>
    </div>`;
  }

  // 20 · rotina
  function screenRoutine() {
    return `<div class="screen fade-in">
      <h2 class="title">Como é sua <span class="gradient-text">rotina diária</span>?</h2>
      ${optionsSimple(C.routine, state.routine, "")}
    </div>`;
  }

  // 21 · sono
  function screenSleep() {
    return `<div class="screen fade-in">
      <h2 class="title title--extrabold">Quantas horas <span class="gradient-text">você dorme por noite</span>?</h2>
      ${optionsSimple(C.sleep, state.sleep, "")}
    </div>`;
  }

  // 22 · compromisso
  function screenCommitment() {
    return `<div class="screen fade-in" style="padding:24px 20px;gap:16px;align-items:center">
      <div class="commitment-wrap">
        <img src="assets/img/commitment-antes-depois.png" alt="Transformação antes e depois">
        <div class="commitment-arrow"><span><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"></path></svg></span></div>
      </div>
      <div class="unlock-pill"><span class="emoji">🎁</span><span>PARA LIBERAR SEU PLANO, PRECISO SABER:</span></div>
      <h2 class="title title--sm">Você se compromete a aplicar <span class="gradient-text">a rotina</span> por pelo menos 1 semana para poder ver os resultados?</h2>
      <div class="options" style="width:100%">
        ${C.commitment.map((o) => `<button type="button" class="quiz-option ${state.commitment === o.value ? "selected" : ""}" data-value="${esc(o.value)}">
          <span class="opt-emoji">${o.emoji}</span><span class="opt-label">${esc(o.label)}</span>
        </button>`).join("")}
      </div>
    </div>`;
  }

  // 23 · resultado que quer ver primeiro
  function screenFirstResult() {
    return `<div class="screen fade-in">
      <h2 class="title">Qual resultado você quer ver <span class="gradient-text">primeiro</span>?</h2>
      ${optionsSimple(C.firstResult, state.firstResult, "opt--sm")}
    </div>`;
  }

  // 24 · análise (loading)
  function screenAnalysis() {
    return `<div class="screen screen--center fade-in" style="gap:32px">
      <div style="display:flex;flex-direction:column;gap:8px;align-items:center">
        <div style="font-size:36px;line-height:1;animation:pulse-soft 1.6s ease-in-out infinite">🧠</div>
        <h2 class="title title--sm">Preparando sua análise, <span class="gradient-text">${esc(state.name || "Você")}</span>...</h2>
        <p class="sub">Nosso sistema está processando seus dados</p>
      </div>
      <div class="analysis" id="analysisSteps">
        ${C.analysisSteps.map((s, i) => `<div class="astep astep--pending" data-i="${i}">
          <div class="astep__icon">${s.icon}</div>
          <div class="astep__body">
            <div class="astep__label">${esc(s.label)}</div>
            <div class="astep__bar"><div class="astep__fill" style="width:0%"></div></div>
          </div>
        </div>`).join("")}
      </div>
      <div class="analysis__total">
        <div class="analysis__total-track"><div class="analysis__total-fill" id="analysisTotalFill" style="width:0%"></div></div>
        <p class="analysis__pct" id="analysisPct">0% concluído</p>
      </div>
    </div>`;
  }

  // 25 · diagnóstico
  function screenDiagnosis() {
    const h = state.height / 100;
    const imc = Math.max(24.9, state.weight / (h * h));
    const imcLabel = imc >= 30 ? "Obesidade" : imc >= 25 ? "Sobrepeso" : "Normal";
    const alertList = C.alerts(state);
    const benefitList = C.benefits;
    const tip = C.insight(state);
    return `<div class="screen fade-in" style="padding-top:24px;gap:20px">
      <h2 class="title title--sm"><span class="gradient-text">${esc(state.name || "Você")}</span>, sua análise está pronta.</h2>
      <div class="diag-card">
        <div class="diag-card__top"></div>
        <div class="diag-card__body">
          <div style="text-align:center">
            <div class="imc-num">${imc.toFixed(1)}</div>
            <div class="imc-sub">Seu IMC: <b>${imcLabel}</b></div>
          </div>
          <hr class="divider">
          <div style="width:100%">
            <p class="alert-title">⚠️ Sinais de alerta identificados:</p>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${alertList.map((a) => `<div class="alert-item"><span class="x">❌</span> ${esc(a)}</div>`).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="insight">${esc(tip)}</div>
      <div style="width:100%">
        <h3 class="benefit-title">Benefícios do <span class="gradient-text">Segredo da Insulina</span> 👇</h3>
        <div class="benefit-list">
          ${benefitList.map((b) => `<div class="benefit-item"><span class="ok">✅</span> ${esc(b)}</div>`).join("")}
        </div>
      </div>
      <div class="proof-card">
        <img src="${esc(C.diagnosisTestimonial.img)}" alt="Depoimento antes e depois" loading="lazy">
        <div class="proof-card__body">
          <p class="proof-card__quote">"${esc(C.diagnosisTestimonial.quote)}"</p>
          <p class="proof-card__name">${esc(C.diagnosisTestimonial.name)}</p>
          <div class="stars">⭐⭐⭐⭐⭐</div>
        </div>
      </div>
      <button type="button" class="btn-quiz" data-next>Continuar</button>
    </div>`;
  }

  // 26 · depoimentos
  function screenTestimonials() {
    return `<div class="screen fade-in" style="padding-top:24px;gap:16px;align-items:center">
      <h2 class="title title--sm">Veja quem já transformou o corpo com o <span class="gradient-text">Segredo da Insulina</span></h2>
      <div class="testimonials">
        ${C.testimonials.map((t) => `<div class="testimonial">
          <img src="${esc(t.image)}" alt="Antes e depois - ${esc(t.name)}" loading="lazy">
          <div class="testimonial__body">
            <div class="testimonial__result">${esc(t.result)}</div>
            <p class="testimonial__quote">"${esc(t.quote)}"</p>
            <p class="testimonial__name">${esc(t.name)}, ${t.age} anos</p>
            <div class="stars">⭐⭐⭐⭐⭐</div>
          </div>
        </div>`).join("")}
      </div>
      <button type="button" class="btn-quiz-green" data-next>Quero essa transformação</button>
    </div>`;
  }

  // 27 · rotina pronta (loading 21 dias)
  function screenRoutineLoading() {
    return `<div class="screen screen--center fade-in" style="gap:24px">
      <div class="routine-ready">
        <div class="emoji">✨</div>
        <h2>Sua rotina do <strong>Segredo da Insulina</strong> de <strong>21 dias</strong> está pronta!</h2>
      </div>
      <div class="routine-arrow bounce-vertical">⬇️</div>
      <div class="routine-steps" id="routineSteps">
        ${C.routineLoadingSteps.map((s, i) => `<div class="rstep ${i === 0 ? "" : "rstep--pending"}" data-i="${i}">${i === 0 ? "⏳" : "◻️"} <span>${esc(s)}</span></div>`).join("")}
      </div>
      <div class="progress-track"><div class="progress-fill" id="routineFill" style="width:0%"></div></div>
    </div>`;
  }

  // 28 · oferta
  function vacanciesNow() {
    const h = new Date().getHours();
    if (h < 7) return 8;
    if (h >= 23) return 1;
    return Math.max(1, Math.round(8 - (h - 7) * (7 / 16)));
  }

  function screenOffer() {
    const price = C.pricing[CFG.priceVariant] || C.pricing.A;
    const base = state.weight - state.desiredWeight;
    const kgTotal = Math.max(1, base);
    const kgProjected = Math.round(kgTotal * 1.2);
    const milestones = C.planMilestones(kgProjected);
    const vac = vacanciesNow();
    const dateLong = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    const checkout = T.checkoutUrl();
    return `<div class="screen screen--offer fade-in">
      <div class="offer-strip" id="offerStrip">🔥 Restam <b id="vacancies">${vac}</b> <span id="vacWord">${vac === 1 ? "vaga" : "vagas"}</span> do plano para mulheres 40-54 hoje</div>
      <div class="offer">
        <div class="offer__intro">
          <h1><span class="gradient-text">${esc(state.name || "Você")}</span>, sua rotina de 21 dias com Segredo da Insulina foi Gerada com Sucesso</h1>
          <p>Ele é exclusivo e gerado só uma vez, não saia dessa página para não perder</p>
        </div>

        <div class="offer-card">
          <div class="offer-card__head">
            <div class="offer-card__eyebrow">Seu Plano Exclusivo</div>
            <div class="offer-card__title">21 Dias de Tratamento</div>
          </div>
          <div class="offer-card__body">
            ${milestones.map((m) => `<div class="milestone">
              <span class="milestone__icon">${m.icon}</span>
              <div class="milestone__body"><div class="milestone__day">${esc(m.day)}</div><div class="milestone__desc">${esc(m.desc)}</div></div>
              ${m.isMeta ? `<span class="milestone__tag">META</span>` : ""}
            </div>`).join("")}
            <div class="offer-result">🎯 Resultado esperado: até -${kgProjected}kg em 21 dias</div>
          </div>
        </div>

        <h2 class="offer-h2">Você ainda leva <span class="gradient-text">3 bônus</span> para acelerar seus resultados</h2>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${C.bonuses.map((b) => `<div class="bonus">
            <span class="bonus__icon">🎁</span>
            <div><div class="bonus__title">${esc(b.title)}</div><div class="bonus__desc">${esc(b.desc)}</div></div>
          </div>`).join("")}
        </div>

        <div class="offer-card">
          <div class="offer-card__head">
            <div class="offer-card__eyebrow">Veja</div>
            <div class="offer-card__title offer-card__title--sm">Tudo que você terá acesso garantindo</div>
            <div class="offer-card__date">Até ${esc(dateLong)}</div>
          </div>
          <div class="offer-card__body">
            ${C.deliverables.map((d) => `<div class="deliverable"><span class="deliverable__icon">${d.bonus ? "🎁" : "✅"}</span><span>${esc(d.text)}</span></div>`).join("")}
            <div class="price-block">
              <div class="price-anchor">TUDO ISSO DE ${esc(price.anchor)}</div>
              <div class="price-label">POR APENAS</div>
              <div class="price-value">${esc(price.price)}</div>
              <div class="price-installments">${esc(price.installments)}</div>
            </div>
          </div>
        </div>

        <a href="${esc(checkout)}" class="btn-quiz-green" data-checkout>QUERO COMEÇAR 🥰</a>

        <div class="guarantee">
          <div class="guarantee__seal">GARANTIA<br>${CFG.guaranteeDays}<br>DIAS</div>
          <div class="guarantee__title">${esc(C.guarantee.title)}</div>
          ${C.guarantee.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>

        <div class="faq">
          <h3 class="faq-title">❓ Perguntas Frequentes</h3>
          ${C.faq.map((f, i) => `<div class="faq-item" data-faq="${i}">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>${esc(f.q)}</span>
              <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
            </button>
            <div class="faq-a">${esc(f.a)}</div>
          </div>`).join("")}
        </div>

        <a href="${esc(checkout)}" class="btn-quiz-green" data-checkout>QUERO COMEÇAR AGORA! 🔥</a>
        <div class="offer-safe">🔒 Pagamento 100% seguro · Seus dados estão protegidos</div>
      </div>
    </div>`;
  }

  /* ============================================================
     RENDER + BIND por tela
     ============================================================ */
  function render() {
    const p = state.page;
    const showBar = p > 1 && p < TOTAL_PAGES;
    const pct = Math.max(0, Math.min(100, ((p - 1) / (TOTAL_PAGES - 1)) * 100));

    let html = "";
    if (showBar) {
      html += `<header class="topbar">
        <div class="topbar__row">
          <button type="button" class="topbar__back" id="backBtn" aria-label="Voltar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
          </button>
          <img src="assets/img/logo.png" alt="Segredo da Insulina" class="topbar__logo">
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </header>`;
    }
    html += `<div class="scroll" id="scroll">${screenFor(p)}</div>`;
    app.innerHTML = html;

    const scroll = $("#scroll");
    if (scroll) scroll.scrollTop = 0;

    bind(p);
    T.event("page_view", p);
    T.funnelPage(p);
  }

  function screenFor(p) {
    switch (p) {
      case 1:  return coverAlt ? screenCoverAntesDepois() : screenCoverDoutora();
      case 2:  return screenAge();
      case 3:  return screenBodyType();
      case 4:  return screenBodyAreas();
      case 5:  return screenSocialProof();
      case 6:  return screenInterview();
      case 7:  return screenName();
      case 8:  return screenWeightImpact();
      case 9:  return screenAppearance();
      case 10: return screenReframe();
      case 11: return screenBarriers();
      case 12: return screenOzempic();
      case 13: return screenGoals();
      case 14: return screenBloating();
      case 15: return screenHowItWorks();
      case 16: return screenWeight();
      case 17: return screenHeight();
      case 18: return screenDesiredWeight();
      case 19: return screenForecast();
      case 20: return screenRoutine();
      case 21: return screenSleep();
      case 22: return screenCommitment();
      case 23: return screenFirstResult();
      case 24: return screenAnalysis();
      case 25: return screenDiagnosis();
      case 26: return screenTestimonials();
      case 27: return screenRoutineLoading();
      case 28: return screenOffer();
      default: return screenCoverDoutora();
    }
  }

  /* ---------------- binds ---------------- */

  function bind(p) {
    const backBtn = $("#backBtn");
    if (backBtn) backBtn.addEventListener("click", back);

    // botão genérico "continuar" (na tela 7 o nome é salvo pelo bindName)
    if (p !== 7) {
      $$("[data-next]").forEach((btn) => btn.addEventListener("click", () => { if (!btn.disabled) next(); }));
    }

    switch (p) {
      case 1: break; // só o botão genérico

      case 2: // idade
        optionsAnswer("age");
        break;

      case 3: // corpo hoje
        optionsAnswer("bodyType");
        break;

      case 4: bindMulti("bodyAreas", ".areas-list .quiz-option");
        break;

      case 5: break;

      case 6: break;

      case 7: bindName(p);
        break;

      case 8: optionsAnswer("weightImpact");
        break;

      case 9: optionsAnswer("appearance");
        break;

      case 10: break;

      case 11: bindMulti("barriers", ".options .quiz-option");
        break;

      case 12: break;

      case 13: bindMulti("goals", ".options .quiz-option");
        break;

      case 14: optionsAnswer("bloating");
        break;

      case 15: break;

      case 16: bindStepper({ field: "weight", min: 45, max: 150, unit: "kg" });
        break;

      case 17: bindStepper({ field: "height", min: 140, max: 200, unit: "cm" });
        break;

      case 18: bindStepper({ field: "desiredWeight", min: 40, max: state.weight - 1, unit: "kg", meta: true });
        break;

      case 19: bindForecast();
        break;

      case 20: optionsAnswer("routine", true);
        break;

      case 21: optionsAnswer("sleep");
        break;

      case 22: optionsAnswer("commitment");
        break;

      case 23: optionsAnswer("firstResult");
        break;

      case 24: runAnalysis();
        break;

      case 25: break;

      case 26: break;

      case 27: runRoutineLoading();
        break;

      case 28: bindOffer();
        break;
    }
  }

  // opções de escolha única → salva e avança após 300ms
  function optionsAnswer(field, asArray) {
    $$(".quiz-option[data-value]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        const v = btn.dataset.value;
        $$(".quiz-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        answerAndAdvance(field, asArray ? [v] : v, 300);
      });
    });
  }

  // opções de múltipla escolha (toggle) + botão continuar habilitado
  function bindMulti(field, selector) {
    const btns = $$(selector);
    const nextBtn = $("[data-next]");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.value;
        const arr = (state[field] || []).slice();
        const i = arr.indexOf(v);
        if (i >= 0) arr.splice(i, 1); else arr.push(v);
        updateState(field, arr);
        const on = arr.includes(v);
        btn.classList.toggle("selected", on);
        btn.setAttribute("aria-pressed", on);
        if (nextBtn) nextBtn.disabled = arr.length === 0;
      });
    });
  }

  function bindName(p) {
    const input = $("#nameInput");
    const btn = $("#nameNext");
    if (!input || !btn) return;
    input.addEventListener("input", () => {
      const v = input.value;
      btn.disabled = !v.trim();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        updateState("name", input.value.trim());
        next();
      }
    });
    btn.addEventListener("click", () => {
      if (!input.value.trim()) return;
      updateState("name", input.value.trim());
      next();
    });
  }

  // stepper de peso/altura/peso desejado
  function bindStepper(cfg) {
    const display = $("#valueDisplay");
    const pill = $("#metaPill");
    $$(".stepper button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = parseInt(btn.dataset.delta, 10);
        const cur = state[cfg.field];
        const val = Math.max(cfg.min, Math.min(cfg.max, cur + delta));
        if (val === cur) return;
        state[cfg.field] = val;
        if (display) display.textContent = val;
        T.event("answer", state.page, cfg.field, String(val));
        if (cfg.meta && pill) {
          const diff = state.weight - state.desiredWeight;
          pill.textContent = diff > 0 ? `Meta: perder ${diff} kg 🎯` : "";
          pill.style.display = diff > 0 ? "" : "none";
        }
      });
    });
  }

  function bindForecast() {
    const f = $("#forecast");
    if (!f) return;
    later(() => f.classList.add("is-ready"), 60);
  }

  // 24 · análise: encadeia os 4 passos com barra individual + % total
  function runAnalysis() {
    const steps = C.analysisSteps;
    const totalFill = $("#analysisTotalFill");
    const pctEl = $("#analysisPct");
    let idx = 0;

    function runStep() {
      if (idx >= steps.length) {
        later(next, 600);
        return;
      }
      const el = $(`.astep[data-i="${idx}"]`);
      if (!el) return;
      el.className = "astep astep--active";
      const duration = steps[idx].duration;
      const tick = 30;
      let elapsed = 0;

      const iv = every(() => {
        elapsed += tick;
        const prog = Math.min((elapsed / duration) * 100, 100);
        const fill = el.querySelector(".astep__fill");
        if (fill) fill.style.width = prog + "%";
        const totalPct = Math.min(((idx + prog / 100) / steps.length) * 100, 100);
        if (totalFill) totalFill.style.width = totalPct + "%";
        if (pctEl) pctEl.textContent = Math.round(totalPct) + "% concluído";

        if (elapsed >= duration) {
          clearInterval(iv);
          el.className = "astep astep--done";
          const icon = el.querySelector(".astep__icon");
          if (icon) icon.textContent = "✅";
          later(() => { idx++; runStep(); }, 300);
        }
      }, tick);
    }
    runStep();
  }

  // 27 · rotina pronta: 5 passos + barra + auto-avanço em 8,5s
  function runRoutineLoading() {
    const steps = C.routineLoadingSteps;
    const fill = $("#routineFill");
    let idx = 0;
    let pct = 0;

    every(() => {
      idx = Math.min(idx + 1, steps.length - 1);
      $$("#routineSteps .rstep").forEach((el, i) => {
        const txt = el.querySelector("span");
        el.classList.remove("rstep--pending", "rstep--done");
        if (i < idx) { el.firstChild.textContent = "✅ "; el.classList.add("rstep--done"); }
        else if (i === idx) { el.firstChild.textContent = "⏳ "; }
        else { el.firstChild.textContent = "◻️ "; el.classList.add("rstep--pending"); }
        if (txt) txt.textContent = steps[i];
      });
    }, 1200);

    every(() => {
      pct = Math.min(pct + 1.5, 100);
      if (fill) fill.style.width = pct + "%";
    }, 100);

    later(next, 8500);
  }

  // 28 · oferta: FAQ + checkout + vagas
  function bindOffer() {
    // FAQ (acordeão — uma aberta por vez)
    $$(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      q.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        $$(".faq-item").forEach((it) => {
          it.classList.remove("open");
          const b = it.querySelector(".faq-q");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("open");
          q.setAttribute("aria-expanded", "true");
        }
      });
    });

    // CTA → registra checkout_click e segue pro gateway
    $$("[data-checkout]").forEach((a) => {
      a.addEventListener("click", () => {
        T.event("checkout_click", OFFER_PAGE);
        T.checkoutClick();
      });
    });

    // vagas: recalcula a cada minuto
    const vacEl = $("#vacancies");
    const wordEl = $("#vacWord");
    every(() => {
      const v = vacanciesNow();
      if (vacEl) vacEl.textContent = v;
      if (wordEl) wordEl.textContent = v === 1 ? "vaga" : "vagas";
    }, 60000);
  }

  /* ---------------- boot ---------------- */
  T.init();
  render();

})();
