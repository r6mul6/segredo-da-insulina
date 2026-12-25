/* ============================================================
   TRACKING — UTMs + sessão + A/B de checkout + dataLayer
   Modelado do /api/track da referência:
     { quiz_id, session_id, event_type, page_number,
       field_name, field_value, utm_*, fbclid }
   O POST só acontece se APP_CONFIG.trackEndpoint estiver preenchido.
   ============================================================ */
window.Track = (function () {
  const CFG = window.APP_CONFIG || {};
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
  const UTM_STORE = "segredo.utm";
  const SID_STORE = "segredo.sid";
  const AB_KEY = "ab_checkout_v1"; // mesma chave da referência

  let utm = {};
  let sessionId = null;
  let abVariant = null;
  let started = false;

  function uuid() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    } catch (e) {}
    return "s_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function readUrl() {
    const p = new URLSearchParams(location.search);
    const out = {};
    UTM_KEYS.forEach((k) => { if (p.get(k)) out[k] = p.get(k); });
    return out;
  }

  function resolveAb() {
    const mode = CFG.checkout && CFG.checkout.mode;
    if (mode === "payt" || mode === "lastlink") return mode;
    try {
      const fromUrl = new URLSearchParams(location.search).get("ab");
      if (fromUrl === "payt" || fromUrl === "lastlink") {
        try { localStorage.setItem(AB_KEY, fromUrl); } catch (e) {}
        return fromUrl;
      }
      const saved = localStorage.getItem(AB_KEY);
      if (saved === "payt" || saved === "lastlink") return saved;
    } catch (e) {}
    const picked = Math.random() < 0.5 ? "lastlink" : "payt";
    try { localStorage.setItem(AB_KEY, picked); } catch (e) {}
    return picked;
  }

  function init() {
    // 1) UTMs: prioriza URL, senão o que já estava salvo
    const fromUrl = readUrl();
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(UTM_STORE) || "{}"); } catch (e) { saved = {}; }
    utm = Object.keys(fromUrl).length ? fromUrl : saved;
    try { localStorage.setItem(UTM_STORE, JSON.stringify(utm)); } catch (e) {}

    // 2) sessão
    try {
      sessionId = sessionStorage.getItem(SID_STORE);
      if (!sessionId) {
        sessionId = uuid();
        sessionStorage.setItem(SID_STORE, sessionId);
      }
    } catch (e) { sessionId = uuid(); }

    // 3) variante de checkout (A/B)
    abVariant = resolveAb();

    // 4) dataLayer
    window.dataLayer = window.dataLayer || [];

    started = true;
    event("experience_init", 0, null, null);
    return utm;
  }

  // posta no endpoint no formato da referência (se configurado)
  function post(body) {
    const url = CFG.trackEndpoint;
    if (!url) return;
    try {
      const s = JSON.stringify(body);
      if (navigator.sendBeacon) {
        const blob = new Blob([s], { type: "application/json" });
        if (navigator.sendBeacon(url, blob)) return;
      }
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: s,
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function event(type, page, field, value) {
    const cleanValue =
      value == null ? null :
      typeof value === "object" ? JSON.stringify(value) : String(value);

    const payload = Object.assign({
      event_type: type,
      event: type, // compatível com o dataLayer do projeto padrão
      quiz_id: (CFG.quizId || {})[abVariant] || CFG.brand,
      session_id: sessionId,
      page_number: page || 0,
      field_name: field || null,
      field_value: cleanValue,
      ts: new Date().toISOString()
    }, utm);

    if (window.dataLayer) window.dataLayer.push(payload);
    if (CFG.debug) console.log("[track]", type, payload);

    post({
      quiz_id: payload.quiz_id,
      session_id: sessionId,
      event_type: type,
      page_number: page || 0,
      field_name: field || null,
      field_value: cleanValue,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
      utm_content: utm.utm_content,
      utm_term: utm.utm_term,
      fbclid: utm.fbclid || null,
      gclid: utm.gclid || null
    });
  }

  function standard(name, data) {
    const payload = Object.assign({}, utm, data || {});
    if (window.dataLayer) window.dataLayer.push({ event: name, standard: true, ...payload });
    if (CFG.debug) console.log("[track:std]", name, payload);
    try { if (typeof window.fbq === "function") window.fbq("track", name, payload); } catch (e) {}
  }

  // URL do checkout da variante sorteada + UTMs + sid
  function checkoutUrl() {
    const base = (CFG.checkout || {})[abVariant] || "";
    if (!base) return "";
    try {
      const u = new URL(base);
      Object.keys(utm).forEach((k) => u.searchParams.set(k, utm[k]));
      if (sessionId) u.searchParams.set("sid", sessionId);
      return u.toString();
    } catch (e) { return base; }
  }

  return {
    init, event, standard, checkoutUrl,
    get utm() { return utm; },
    get sessionId() { return sessionId; },
    get abVariant() { return abVariant; },
    get started() { return started; }
  };
})();
