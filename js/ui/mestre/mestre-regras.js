/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.1: ENCICLOPÉDIA ÚNICA DO MESTRE
   Arquivo: js/ui/mestre/mestre-regras.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_REGRAS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico de Rolagens 5.5e)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/mestre/phb-referencia-mestre.js (LIVRO_ALMA_MESTRE_REGRAS_DATA)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS / GRIMORIO_REGRAS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
   Novidades v6.0 (Lote 6):
     - Lista progressiva (lotes de 60) no catálogo de Magias sem corte de 160
     - Correção de pré-requisitos em Talentos (`prereqText`) e leitura universal
       das 40 Origens
     - Registro de Críticos Brutais (1d100), Teste de Dureza e Sangue (1d8) na
       Central de Rolagens 5.5e
     - Críticos Brutais e 11 Condições reconhecidos como ATIVOS por padrão
     - Glossário Vivo clicável nos painéis de detalhe e modais expandidos
   ============================================================================ */

(function (global) {
  "use strict";

  const SPELLS_BATCH_SIZE = 60;

  const SUB_TABS = [
    { id: "regras",     label: "📘 Regras & Prioridade" },
    { id: "condicoes",  label: "🩸 Condições (15+11)" },
    { id: "magias",     label: "🔮 Magias p/ Classe" },
    { id: "talentos",   label: "🏆 Talentos & Dádivas" },
    { id: "classes",    label: "⚔️ Classes (19)" },
    { id: "especies",   label: "🧬 Espécies & Origens" },
    { id: "roladores",  label: "🎲 Roladores de Mesa" }
  ];

  const CRIT_DAMAGE_TYPES = [
    { id: "cortante",   label: "⚔️ Cortante" },
    { id: "perfurante", label: "🗡️ Perfurante" },
    { id: "concussao",  label: "🔨 Concussão" },
    { id: "fogo",       label: "🔥 Fogo" },
    { id: "frio",       label: "❄️ Frio" },
    { id: "eletrico",   label: "⚡ Elétrico" },
    { id: "acido",      label: "🧪 Ácido" },
    { id: "veneno",     label: "☠️ Veneno" },
    { id: "trovejante", label: "🌩️ Trovejante" },
    { id: "necrotico",  label: "💀 Necrótico" },
    { id: "radiante",   label: "☀️ Radiante" },
    { id: "psiquico",   label: "🧠 Psíquico" },
    { id: "energia",    label: "✨ Energia" }
  ];

  const DEFAULT_ON_RULE_KEYS = new Set([
    "optCriticosBrutais",
    "optCondicoesHumanoides",
    "optAtaqueRaspao",
    "optPesoMoedas",
    "highLoot",
    "allowMulticlass"
  ]);

  const FALLBACK_HUMANOID_CONDITIONS = [
    { id: "hemorragia",      icon: "🩸", name: "Hemorragia",         effect: "Sofre dano contínuo de sangramento no início do turno até receber cura mágica ou teste de Medicina (CD 10–15)." },
    { id: "queimando",       icon: "🔥", name: "Queimando",          effect: "Sofre 1d4+ de dano de Fogo no início do turno até gastar Ação (ou cair Caído/rolar) para apagar as chamas." },
    { id: "ensopado",        icon: "💧", name: "Ensopado",           effect: "Vulnerável a dano Elétrico e Frio; Resistência a dano de Fogo; apaga condição Queimando." },
    { id: "inflamavel",      icon: "🛢️", name: "Inflamável",         effect: "Coberto por óleo ou resina: primeiro dano de Fogo sofrido causa dano extra e aplica Queimando." },
    { id: "membro_inut",     icon: "🦴", name: "Membro Inutilizado", effect: "Braço ou perna lesionado por crítico: não pode usar o membro (ou deslocamento cai pela metade) até tratamento médico/mágico." },
    { id: "ferimento_int",   icon: "💔", name: "Ferimento Interno",  effect: "Ao realizar Ação ou correr, faz TR CON ou sofre dor aguda e perde reação/concentração." },
    { id: "manco",           icon: "🦿", name: "Manco",              effect: "Deslocamento reduzido pela metade e Desvantagem em testes de Acrobacia/Atletismo para saltar ou correr." },
    { id: "mudo",            icon: "🤐", name: "Mudo",               effect: "Incapaz de falar ou conjurar magias com componente Verbal (V)." },
    { id: "visao_prej",      icon: "👁️", name: "Visão Prejudicada",  effect: "Desvantagem em Percepção visual e ataques à distância além de 6 m." },
    { id: "vulneravel",      icon: "🎯", name: "Vulnerável",         effect: "Sofre dano dobrado (×2) de ataques — gatilho principal da Regra dos 50% (Ensanguentado)." },
    { id: "atordoado_leve",  icon: "💫", name: "Abalado / Tonto",    effect: "Perde a Reação e só pode escolher entre Ação OU Movimento no próximo turno." }
  ];

  const FALLBACK_NEUTRAL_CRITS = [
    { id: "n1", name: "Golpe Devastador",  desc: "Maximiza 1 dos dados extras de dano do Acerto Crítico." },
    { id: "n2", name: "Quebra de Postura", desc: "Empurra o alvo 3 m para trás OU derruba o alvo Caído (TR FOR/DES CD 8 + BP + Atributo)." },
    { id: "n3", name: "Desarme Tático",    desc: "Alvo faz TR FOR/DES ou larga 1 item empunhado a 1,5 m." },
    { id: "n4", name: "Abertura Letal",    desc: "O próximo ataque de um aliado contra o alvo antes do seu próximo turno tem Vantagem." },
    { id: "n5", name: "Pressão Implacável",desc: "O alvo perde a Reação até o início do seu próximo turno e reduz deslocamento em −3 m." }
  ];

  let activeSpellsListRenderer = null;

  const ui = {
    subTab: "regras",
    ruleQuery: "",
    ruleCat: "all",
    onlyOverrides: false,
    selectedRuleId: null,
    condQuery: "",
    condSource: "all", // all | phb | campaign
    spellQuery: "",
    spellClass: "all",
    spellCircle: "all",
    spellSchool: "all",
    spellRitual: false,
    spellConc: false,
    selectedSpellKey: null,
    featQuery: "",
    featCat: "all",
    selectedFeatId: null,
    classQuery: "",
    selectedClassId: null,
    selectedSubclass: "",
    eoMode: "especies", // especies | origens
    eoQuery: "",
    selectedEoId: null,
    critDmgType: "cortante",
    lastCritResult: null,
    durabilityDie: "d6",
    durabilityMatId: "",
    lastDurabilityResult: null,
    finePoisonId: "",
    fineQty: 1,
    fineCustomPo: 200,
    lastBloodResult: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getData()     { return global.LIVRO_ALMA_MESTRE_REGRAS_DATA || null; }
  function getAddApi()   { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.GRIMORIO_REGRAS_ADICIONAIS || null; }
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getSpells()   { return global.LIVRO_ALMA_MAGIAS || null; }
  function getFeats()    { return global.LIVRO_ALMA_TALENTOS || null; }
  function getClasses()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOrigins()  { return global.LIVRO_ALMA_ORIGENS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getVenenos()  { return global.LIVRO_ALMA_VENENOS || null; }
  function getHerbApi()  { return global.LIVRO_ALMA_HERBALISMO || null; }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function destroyProgressiveSpells() {
    if (activeSpellsListRenderer && typeof activeSpellsListRenderer.destroy === "function") {
      try { activeSpellsListRenderer.destroy(); } catch (_) {}
    }
    activeSpellsListRenderer = null;
  }

  function isRuleFlagActive(ruleFlagKey) {
    if (!ruleFlagKey) return true;
    const st = global.LIVRO_ALMA_STORE || null;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (camp && camp.rules && camp.rules[ruleFlagKey] !== undefined) {
      return Boolean(camp.rules[ruleFlagKey]);
    }
    if (DEFAULT_ON_RULE_KEYS.has(ruleFlagKey)) return true;
    if (st && typeof st.isRuleEnabled === "function") return Boolean(st.isRuleEnabled(ruleFlagKey));
    return false;
  }

  function getFeatPrereqLabel(ft) {
    if (!ft) return "";
    if (ft.prereqText) return String(ft.prereqText);
    if (typeof ft.prereq === "string") return ft.prereq;
    return "";
  }

  function getAllOriginsNormalized() {
    const orApi = getOrigins();
    if (!orApi) return [];
    if (typeof orApi.getAllBackgrounds === "function") return orApi.getAllBackgrounds();
    if (typeof orApi.getAll === "function") return orApi.getAll();
    if (Array.isArray(orApi.BACKGROUNDS_DB)) return orApi.BACKGROUNDS_DB;
    if (Array.isArray(orApi.BACKGROUNDS)) return orApi.BACKGROUNDS;
    if (Array.isArray(orApi.LIST)) return orApi.LIST;
    return [];
  }

  function getSpellLevel(s) {
    if (!s) return 0;
    const raw = s.l != null ? s.l : (s.level != null ? s.level : s.circle);
    return Math.max(0, parseInt(raw, 10) || 0);
  }

  function spellMatchesClass(sp, classId) {
    if (!classId || classId === "all") return true;
    const list = Array.isArray(sp.cls) ? sp.cls : (Array.isArray(sp.classes) ? sp.classes : []);
    if (!list.length) return false;
    const id = norm(classId);
    const aliases = { martir: ["clerigo", "paladino"], xama: ["druida", "bruxo"], shinobi: ["mago", "patrulheiro"] };
    if (list.some((c) => norm(c) === id)) return true;
    if (aliases[id]) return list.some((c) => aliases[id].includes(norm(c)));
    return false;
  }

  /* --------------------------------------------------------------------------
     2. SUB-ABA 1: REGRAS UNIFICADAS (PRIORIDADE DA CAMPANHA SOBRE PHB 5.5e)
     -------------------------------------------------------------------------- */
  function renderRegrasSub(bodyEl, rootRender, hub) {
    const data = getData();
    if (!data) { bodyEl.innerHTML = `<div class="muted-note">Arquivo <code>data/mestre/phb-referencia-mestre.js</code> não carregado.</div>`; return; }

    const q = norm(ui.ruleQuery);
    const topics = (data.TOPICS || []).filter((t) => {
      if (ui.ruleCat !== "all" && t.category !== ui.ruleCat) return false;
      if (ui.onlyOverrides && !t.priorityOverride) return false;
      if (q && !norm(`${t.title} ${t.summary} ${t.campaignText || ""} ${t.phbText || ""} ${(t.bullets || []).join(" ")}`).includes(q)) return false;
      return true;
    }).sort((a, b) => (b.priorityOverride ? 1 : 0) - (a.priorityOverride ? 1 : 0));

    if (topics.length && (!ui.selectedRuleId || !topics.some((t) => t.id === ui.selectedRuleId))) {
      ui.selectedRuleId = topics[0].id;
    }
    const sel = topics.find((t) => t.id === ui.selectedRuleId) || null;

    const buildTopicHtml = (t, hideExpand) => {
      const flagActive = isRuleFlagActive(t.ruleFlagKey);
      return `
        <div class="gm-stat-panel ${t.priorityOverride ? "gm-rule-priority" : ""}">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <div>
              <h3>${t.priorityOverride ? "⚡ " : "📘 "}${hub.esc(t.title)}</h3>
              <div class="muted-note" style="font-size:0.78rem;">${hub.esc(t.summary)}</div>
            </div>
            <div class="inline-controls wrap">
              <span class="badge ${t.priorityOverride ? "badge-wax" : "badge-steel"}">${hub.esc(t.badge || "PHB 5.5e")}</span>
              ${t.ruleFlagKey ? `<span class="badge ${flagActive ? "badge-emerald" : "badge-ink"}">${flagActive ? "Ativa na Mesa" : "Desativada em Mesa"}</span>` : ""}
              ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-rule="1">⛶ Expandir</button>` : ""}
            </div>
          </div>

          ${t.priorityOverride && t.campaignText ? `
            <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem; background:rgba(143,29,36,0.07);">
              <strong style="color:var(--wax-dark);">⚡ Regra Vigente da Campanha (Sobrescreve o PHB 5.5e)</strong>
              <p style="font-size:0.86rem; line-height:1.5; margin:0.3rem 0 0;">${hub.esc(t.campaignText)}</p>
            </div>
            ${t.phbText ? `
              <details class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.5rem;">
                <summary style="cursor:pointer; font-weight:700; font-size:0.8rem;">📘 Ver Regra Base do PHB 5.5e (substituída acima)</summary>
                <p style="font-size:0.81rem; margin:0.35rem 0 0;">${hub.esc(t.phbText)}</p>
              </details>` : ""}
          ` : `
            <p style="font-size:0.86rem; line-height:1.5; margin:0 0 0.5rem;">${hub.esc(t.phbText || "")}</p>
          `}

          ${(t.bullets && t.bullets.length) ? `
            <ul style="margin:0 0 0.35rem 1.15rem; font-size:0.82rem; line-height:1.45;">
              ${t.bullets.map((b) => `<li style="margin-bottom:0.2rem;">${hub.esc(b)}</li>`).join("")}
            </ul>` : ""}
        </div>`;
    };

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <input type="text" id="gm-reg-q" placeholder="🔍 Buscar regra (ações, combate, viagem, carga, comércio, críticos...)" value="${hub.esc(ui.ruleQuery)}">
        <select id="gm-reg-cat">
          <option value="all">Todas Seções (${(data.TOPICS || []).length})</option>
          ${(data.CATEGORIES || []).map((c) => `<option value="${c.id}" ${ui.ruleCat === c.id ? "selected" : ""}>${c.icon} ${hub.esc(c.label)}</option>`).join("")}
        </select>
        <label class="check-pill" for="gm-reg-ovr">
          <input type="checkbox" id="gm-reg-ovr" ${ui.onlyOverrides ? "checked" : ""}>
          <span>⚡ Só Regras da Campanha (${data.getPriorityOverrides().length})</span>
        </label>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div class="gm-list-scroll">
            ${topics.map((t) => `
              <button type="button" class="gm-list-item ${sel && sel.id === t.id ? "active" : ""}" data-mr-pick="${hub.esc(t.id)}">
                <span style="min-width:0;">
                  <strong>${t.priorityOverride ? "⚡ " : "📘 "}${hub.esc(t.title)}</strong><br>
                  <small class="muted-note">${hub.esc(t.summary.slice(0, 68))}${t.summary.length > 68 ? "…" : ""}</small>
                </span>
                <span class="badge ${t.priorityOverride ? "badge-wax" : "badge-ink"}">${t.priorityOverride ? "Campanha" : "5.5e"}</span>
              </button>`).join("") || `<div class="muted-note">Nenhuma regra encontrada.</div>`}
          </div>
        </div>
        <div id="mr-rule-detail" class="gm-detail-col">
          ${sel ? buildTopicHtml(sel, false) : `<div class="muted-note">Selecione um tópico à esquerda.</div>`}
        </div>
      </div>`;

    hub.bindSearchKeepFocus("#gm-reg-q", (v) => { ui.ruleQuery = v; }, rootRender);
    bodyEl.querySelector("#gm-reg-cat").onchange = (e) => { ui.ruleCat = e.target.value; rootRender(); };
    bodyEl.querySelector("#gm-reg-ovr").onchange = (e) => { ui.onlyOverrides = e.target.checked; rootRender(); };
    bodyEl.querySelectorAll("[data-mr-pick]").forEach((b) => {
      b.onclick = () => { ui.selectedRuleId = b.dataset.mrPick; hub.playSfx("click"); rootRender(); };
    });
    const bExp = bodyEl.querySelector("[data-mr-exp-rule]");
    if (bExp && sel) bExp.onclick = () => hub.openExpandedModal(sel.title, buildTopicHtml(sel, true));

    enhanceScope(bodyEl.querySelector("#mr-rule-detail"));
  }

  /* --------------------------------------------------------------------------
     3. SUB-ABA 2: CONDIÇÕES UNIFICADAS (15 PHB 5.5e + 11 HUMANOIDES DA MESA)
     -------------------------------------------------------------------------- */
  function renderCondicoesSub(bodyEl, rootRender, hub) {
    const data = getData();
    const addApi = getAddApi();
    const phbList = ((data && data.STANDARD_CONDITIONS) || []).map((c) => Object.assign({}, c, { source: "phb", badge: "PHB 5.5e" }));

    const rawHum = (addApi && (addApi.HUMANOID_CONDITIONS || addApi.CONDICOES_HUMANOIDES)) || FALLBACK_HUMANOID_CONDITIONS;
    const campList = (Array.isArray(rawHum) ? rawHum : Object.values(rawHum)).map((c) => ({
      id: c.id || norm(c.name),
      icon: c.icon || "🩸",
      name: c.name || c.label || "Condição",
      effect: c.effect || c.desc || c.summary || "",
      cure: c.cure || c.tratamento || "",
      source: "campaign",
      badge: "⚡ Campanha"
    }));

    const humActive = isRuleFlagActive("optCondicoesHumanoides");
    const q = norm(ui.condQuery);
    const all = campList.concat(phbList).filter((c) => {
      if (ui.condSource !== "all" && c.source !== ui.condSource) return false;
      if (q && !norm(`${c.name} ${c.effect} ${c.cure || ""}`).includes(q)) return false;
      return true;
    });

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <input type="text" id="gm-cnd-q" placeholder="🔍 Filtrar condições (hemorragia, paralisado, exaustão, invisível...)" value="${hub.esc(ui.condQuery)}">
        <div class="segmented">
          <button type="button" class="seg-btn ${ui.condSource === "all" ? "active" : ""}" data-cnd-src="all">Todas (${phbList.length + campList.length})</button>
          <button type="button" class="seg-btn ${ui.condSource === "campaign" ? "active" : ""}" data-cnd-src="campaign">⚡ Campanha (${campList.length})</button>
          <button type="button" class="seg-btn ${ui.condSource === "phb" ? "active" : ""}" data-cnd-src="phb">📘 PHB 5.5e (${phbList.length})</button>
        </div>
        <span class="badge ${humActive ? "badge-emerald" : "badge-ink"}">11 Condições: ${humActive ? "ATIVAS (Padrão)" : "Desativadas"}</span>
      </div>

      <div id="mr-cond-grid" class="card-grid" style="max-height:540px; overflow-y:auto;">
        ${all.map((c) => `
          <article class="feature-card ${c.source === "campaign" ? "gm-rule-priority" : ""}" style="border-left-color:${c.source === "campaign" ? "var(--wax)" : "var(--steel)"};">
            <div class="spell-card-head" style="margin-bottom:0.2rem;">
              <strong>${hub.esc(c.icon)} ${hub.esc(c.name)}</strong>
              <span class="badge ${c.source === "campaign" ? "badge-wax" : "badge-steel"}">${hub.esc(c.badge)}</span>
            </div>
            <p style="font-size:0.81rem; margin:0; line-height:1.45;">${hub.esc(c.effect)}</p>
            ${c.cure ? `<div class="muted-note" style="font-size:0.75rem; margin-top:0.25rem;"><strong>Tratamento:</strong> ${hub.esc(c.cure)}</div>` : ""}
          </article>`).join("") || `<div class="muted-note">Nenhuma condição encontrada.</div>`}
      </div>`;

    hub.bindSearchKeepFocus("#gm-cnd-q", (v) => { ui.condQuery = v; }, rootRender);
    bodyEl.querySelectorAll("[data-cnd-src]").forEach((b) => {
      b.onclick = () => { ui.condSource = b.dataset.cndSrc; hub.playSfx("click"); rootRender(); };
    });
    enhanceScope(bodyEl.querySelector("#mr-cond-grid"));
  }

  /* --------------------------------------------------------------------------
     4. SUB-ABA 3: CATÁLOGO DE MAGIAS PROGRESSIVO POR CLASSE, CÍRCULO & ESCOLA
     -------------------------------------------------------------------------- */
  function renderMagiasSub(bodyEl, rootRender, hub) {
    const magApi = getSpells();
    const clsApi = getClasses();
    const sr = getSearch();
    if (!magApi) { bodyEl.innerHTML = `<div class="muted-note">Motor de Magias não carregado.</div>`; return; }

    destroyProgressiveSpells();

    const allSpells = typeof magApi.getAll === "function" ? magApi.getAll() : (magApi.LIST || magApi.SPELLS || []);
    const allClasses = clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const casterClasses = allClasses.filter((c) => c && (c.casterType && c.casterType !== "none"));

    const q = norm(ui.spellQuery);
    const filtered = allSpells.filter((s) => {
      const lvl = getSpellLevel(s);
      if (ui.spellClass !== "all" && !spellMatchesClass(s, ui.spellClass)) return false;
      if (ui.spellCircle !== "all" && String(lvl) !== String(ui.spellCircle)) return false;
      if (ui.spellSchool !== "all" && norm(s.s || s.school) !== norm(ui.spellSchool)) return false;
      if (ui.spellRitual && !s.rit) return false;
      if (ui.spellConc && !s.conc) return false;
      if (q && !norm(`${s.n || s.name} ${s.en || ""} ${s.s || ""} ${s.desc || ""}`).includes(q)) return false;
      return true;
    }).sort((a, b) => (getSpellLevel(a) - getSpellLevel(b)) || String(a.n || a.name).localeCompare(String(b.n || b.name), "pt-BR"));

    const keyOf = (s) => s.id || norm(s.n || s.name);
    if (filtered.length && (!ui.selectedSpellKey || !filtered.some((s) => keyOf(s) === ui.selectedSpellKey))) {
      ui.selectedSpellKey = keyOf(filtered[0]);
    }
    const byKeyMap = new Map(filtered.map((s) => [keyOf(s), s]));

    const buildSpellDetail = (s, hideExpand) => {
      const lvl = getSpellLevel(s);
      const clsList = Array.isArray(s.cls) ? s.cls : (Array.isArray(s.classes) ? s.classes : []);
      return `
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <div>
              <h3>${lvl === 0 ? "✨" : "🔮"} ${hub.esc(s.n || s.name)}</h3>
              ${s.en ? `<div class="muted-note" style="font-size:0.77rem;"><em>${hub.esc(s.en)}</em></div>` : ""}
            </div>
            <div class="inline-controls wrap">
              <span class="badge ${lvl === 0 ? "badge-emerald" : "badge-arcane"}">${lvl === 0 ? "Truque (0)" : `${lvl}º Círculo`}</span>
              ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-sp="1">⛶ Expandir</button>` : ""}
            </div>
          </div>
          <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
            <span class="tag-chip">${hub.esc(s.s || s.school || "Magia")}</span>
            <span class="tag-chip">⏱️ ${hub.esc(s.t || "1 Ação")}</span>
            <span class="tag-chip">📏 ${hub.esc(s.r || "—")}</span>
            <span class="tag-chip">⏳ ${hub.esc(s.d || "Instantânea")}</span>
            ${s.conc ? `<span class="badge badge-gold">Concentração</span>` : ""}
            ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
            ${s.save ? `<span class="badge badge-wax">TR ${hub.esc(s.save)}</span>` : ""}
            ${s.dmg ? `<span class="badge badge-wax">💥 ${hub.esc(s.dmg)} ${hub.esc(s.dmgType || "")}</span>` : ""}
            ${s.heal ? `<span class="badge badge-emerald">💚 Cura ${hub.esc(s.heal)}</span>` : ""}
          </div>
          <p style="font-size:0.86rem; line-height:1.5; margin:0 0 0.45rem;">${hub.esc(s.desc || "")}</p>
          ${s.up ? `<div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.4rem; font-size:0.81rem;"><strong>Em Círculos Superiores:</strong> ${hub.esc(s.up)}</div>` : ""}
          ${s.mat ? `<div class="muted-note" style="font-size:0.78rem; margin-bottom:0.4rem;"><strong>Materiais:</strong> ${hub.esc(s.mat)}</div>` : ""}
          <div class="tag-list no-glossary" style="padding-top:0.35rem; border-top:1px dashed var(--border);">
            <span class="mini-label">Classes que podem conjurar:</span>
            ${clsList.length ? clsList.map((c) => `<span class="badge badge-ink">${hub.esc(c)}</span>`).join("") : `<span class="muted-note">Universal / Especial</span>`}
          </div>
        </div>`;
    };

    const renderSpellRowHtml = (s) => {
      const k = keyOf(s);
      const l = getSpellLevel(s);
      return `
        <button type="button" class="gm-list-item ${ui.selectedSpellKey === k ? "active" : ""}" data-mr-sp="${hub.esc(k)}">
          <span><strong>${hub.esc(s.n || s.name)}</strong><br><small class="muted-note">${hub.esc(s.s || "Magia")} • ${hub.esc(s.t || "1 Ação")}</small></span>
          <span class="badge ${l === 0 ? "badge-emerald" : "badge-arcane"}">${l === 0 ? "0" : `${l}º`}</span>
        </button>`;
    };

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <input type="text" id="gm-sp-q" placeholder="🔍 Buscar magia (${allSpells.length} no compêndio)..." value="${hub.esc(ui.spellQuery)}">
        <select id="gm-sp-cls">
          <option value="all">Todas as Classes</option>
          ${casterClasses.map((c) => `<option value="${hub.esc(c.id)}" ${ui.spellClass === c.id ? "selected" : ""}>${hub.esc(c.name)}</option>`).join("")}
        </select>
        <select id="gm-sp-cir">
          <option value="all">Todos Círculos</option>
          <option value="0" ${ui.spellCircle === "0" ? "selected" : ""}>Truques (0)</option>
          ${[1,2,3,4,5,6,7,8,9].map((c) => `<option value="${c}" ${ui.spellCircle === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
        </select>
        <select id="gm-sp-sch">
          <option value="all">Todas Escolas</option>
          ${["Abjuração", "Adivinhação", "Conjuração", "Encantamento", "Evocação", "Ilusão", "Necromancia", "Transmutação"].map((sc) => `<option value="${sc}" ${ui.spellSchool === sc ? "selected" : ""}>${sc}</option>`).join("")}
        </select>
        <label class="check-pill" for="gm-sp-rit"><input type="checkbox" id="gm-sp-rit" ${ui.spellRitual ? "checked" : ""}><span>Ritual</span></label>
        <label class="check-pill" for="gm-sp-conc"><input type="checkbox" id="gm-sp-conc" ${ui.spellConc ? "checked" : ""}><span>Conc.</span></label>
        <span class="badge badge-ink">${filtered.length}</span>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div id="mr-sp-list" class="gm-list-scroll"></div>
        </div>
        <div id="mr-sp-detail" class="gm-detail-col"></div>
      </div>`;

    const listEl = bodyEl.querySelector("#mr-sp-list");
    const detailEl = bodyEl.querySelector("#mr-sp-detail");

    const renderDetail = () => {
      const sel = byKeyMap.get(ui.selectedSpellKey) || null;
      detailEl.innerHTML = sel ? buildSpellDetail(sel, false) : `<div class="muted-note">Selecione uma magia à esquerda.</div>`;
      const bExp = detailEl.querySelector("[data-mr-exp-sp]");
      if (bExp && sel) bExp.onclick = () => hub.openExpandedModal(`🔮 ${sel.n || sel.name}`, buildSpellDetail(sel, true));
      enhanceScope(detailEl);
    };

    if (sr && typeof sr.createProgressiveRenderer === "function") {
      activeSpellsListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: listEl,
        batchSize: SPELLS_BATCH_SIZE,
        emptyHtml: `<div class="muted-note">Nenhuma magia encontrada.</div>`,
        renderItemHtml: renderSpellRowHtml
      });
    } else {
      listEl.innerHTML = filtered.map(renderSpellRowHtml).join("") || `<div class="muted-note">Nenhuma magia encontrada.</div>`;
    }

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-mr-sp]") : null;
      if (!btn) return;
      ui.selectedSpellKey = btn.dataset.mrSp;
      listEl.querySelectorAll("[data-mr-sp].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetail();
    };

    hub.bindSearchKeepFocus("#gm-sp-q", (v) => { ui.spellQuery = v; }, rootRender);
    bodyEl.querySelector("#gm-sp-cls").onchange = (e) => { ui.spellClass = e.target.value; rootRender(); };
    bodyEl.querySelector("#gm-sp-cir").onchange = (e) => { ui.spellCircle = e.target.value; rootRender(); };
    bodyEl.querySelector("#gm-sp-sch").onchange = (e) => { ui.spellSchool = e.target.value; rootRender(); };
    bodyEl.querySelector("#gm-sp-rit").onchange = (e) => { ui.spellRitual = e.target.checked; rootRender(); };
    bodyEl.querySelector("#gm-sp-conc").onchange = (e) => { ui.spellConc = e.target.checked; rootRender(); };

    renderDetail();
  }

  /* --------------------------------------------------------------------------
     5. SUB-ABA 4: TALENTOS & DÁDIVAS ÉPICAS (CORRIGIDO `prereqText`)
     -------------------------------------------------------------------------- */
  function renderTalentosSub(bodyEl, rootRender, hub) {
    const fApi = getFeats();
    if (!fApi) { bodyEl.innerHTML = `<div class="muted-note">Catálogo de Talentos não carregado.</div>`; return; }

    const all = typeof fApi.getAll === "function" ? fApi.getAll() : (fApi.LIST || []);
    const q = norm(ui.featQuery);
    const filtered = all.filter((ft) => {
      if (ui.featCat !== "all" && norm(ft.category) !== norm(ui.featCat)) return false;
      if (q && !norm(`${ft.name} ${ft.enName || ""} ${getFeatPrereqLabel(ft)} ${ft.summary || ""} ${ft.desc || ""} ${ft.source || ""}`).includes(q)) return false;
      return true;
    }).sort((a, b) => String(a.name).localeCompare(String(b.name), "pt-BR"));

    if (filtered.length && (!ui.selectedFeatId || !filtered.some((f) => f.id === ui.selectedFeatId))) {
      ui.selectedFeatId = filtered[0].id;
    }
    const sel = filtered.find((f) => f.id === ui.selectedFeatId) || null;

    const catLabels = { origem: "Origem", estilo: "Estilo de Luta", geral: "Talento Geral", guia: "Guia da Campanha", epica: "👑 Dádiva Épica" };
    const buildFeatHtml = (ft, hideExpand) => {
      const prereqStr = getFeatPrereqLabel(ft);
      return `
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <div>
              <h3>${ft.category === "epica" ? "👑 " : "🏆 "}${hub.esc(ft.name)}</h3>
              <div class="muted-note" style="font-size:0.77rem;">${hub.esc(catLabels[ft.category] || ft.category || "Talento")} • ${hub.esc(ft.source || "PHB 2024")}</div>
            </div>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-ft="1">⛶ Expandir</button>` : ""}
          </div>
          <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
            ${prereqStr ? `<span class="badge badge-wax">Prérreq.: ${hub.esc(prereqStr)}</span>` : `<span class="badge badge-emerald">Sem pré-requisito</span>`}
            ${Array.isArray(ft.asiChoices) && ft.asiChoices.length ? `<span class="badge badge-gold">+1 ${ft.asiChoices.join(" / ")} (teto ${ft.asiCap || 20})</span>` : ""}
            ${ft.repeatable ? `<span class="badge badge-steel">Repetível</span>` : ""}
          </div>
          ${ft.summary ? `<p style="font-size:0.86rem; font-weight:600; margin:0 0 0.4rem;">${hub.esc(ft.summary)}</p>` : ""}
          ${ft.desc ? `<p style="font-size:0.84rem; line-height:1.5; margin:0 0 0.4rem;">${hub.esc(ft.desc)}</p>` : ""}
          ${Array.isArray(ft.benefits) && ft.benefits.length ? `
            <ul style="margin:0 0 0 1.15rem; font-size:0.82rem; line-height:1.45;">
              ${ft.benefits.map((b) => `<li style="margin-bottom:0.18rem;">${hub.esc(typeof b === "string" ? b : `${b.name}: ${b.desc}`)}</li>`).join("")}
            </ul>` : ""}
        </div>`;
    };

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <input type="text" id="gm-ft-q" placeholder="🔍 Filtrar talentos e dádivas (${all.length})..." value="${hub.esc(ui.featQuery)}">
        <select id="gm-ft-cat">
          <option value="all">Todas Categorias (${all.length})</option>
          ${Object.keys(catLabels).map((k) => `<option value="${k}" ${ui.featCat === k ? "selected" : ""}>${catLabels[k]}</option>`).join("")}
        </select>
        <span class="badge badge-ink">${filtered.length}</span>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div class="gm-list-scroll">
            ${filtered.map((ft) => `
              <button type="button" class="gm-list-item ${sel && sel.id === ft.id ? "active" : ""}" data-mr-ft="${hub.esc(ft.id)}">
                <span><strong>${hub.esc(ft.name)}</strong><br><small class="muted-note">${hub.esc(ft.source || "PHB 2024")}</small></span>
                <span class="badge ${ft.category === "epica" ? "badge-gold" : "badge-ink"}">${hub.esc(catLabels[ft.category] || ft.category)}</span>
              </button>`).join("") || `<div class="muted-note">Nenhum talento encontrado.</div>`}
          </div>
        </div>
        <div id="mr-feat-detail" class="gm-detail-col">
          ${sel ? buildFeatHtml(sel, false) : `<div class="muted-note">Selecione um talento à esquerda.</div>`}
        </div>
      </div>`;

    hub.bindSearchKeepFocus("#gm-ft-q", (v) => { ui.featQuery = v; }, rootRender);
    bodyEl.querySelector("#gm-ft-cat").onchange = (e) => { ui.featCat = e.target.value; rootRender(); };
    bodyEl.querySelectorAll("[data-mr-ft]").forEach((b) => { b.onclick = () => { ui.selectedFeatId = b.dataset.mrFt; hub.playSfx("click"); rootRender(); }; });
    const bExp = bodyEl.querySelector("[data-mr-exp-ft]");
    if (bExp && sel) bExp.onclick = () => hub.openExpandedModal(`🏆 ${sel.name}`, buildFeatHtml(sel, true));

    enhanceScope(bodyEl.querySelector("#mr-feat-detail"));
  }

  /* --------------------------------------------------------------------------
     6. SUB-ABA 5: 19 CLASSES (PROGRESSÃO NV. 1–20 & SUBCLASSES)
     -------------------------------------------------------------------------- */
  function renderClassesSub(bodyEl, rootRender, hub) {
    const clsApi = getClasses();
    if (!clsApi) { bodyEl.innerHTML = `<div class="muted-note">Classes não carregadas.</div>`; return; }

    const all = typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const q = norm(ui.classQuery);
    const filtered = all.filter((c) => !q || norm(`${c.name} ${c.summary || ""} ${(c.subclasses || []).map((s) => s.name || s).join(" ")}`).includes(q));

    if (filtered.length && (!ui.selectedClassId || !filtered.some((c) => c.id === ui.selectedClassId))) {
      ui.selectedClassId = filtered[0].id;
      ui.selectedSubclass = "";
    }
    const sel = filtered.find((c) => c.id === ui.selectedClassId) || null;
    const subList = sel && Array.isArray(sel.subclasses) ? sel.subclasses.map((s) => typeof s === "string" ? { name: s, summary: "" } : s) : [];
    if (sel && subList.length && !subList.some((s) => s.name === ui.selectedSubclass)) {
      ui.selectedSubclass = subList[0].name;
    }

    const buildClassHtml = (c, hideExpand) => {
      const prog = Array.isArray(c.progression) ? c.progression : [];
      const byLvl = {};
      prog.forEach((p) => { const l = Number(p.lvl) || 1; if (!byLvl[l]) byLvl[l] = []; byLvl[l].push(p); });
      const subDetails = (c.subclassDetails && ui.selectedSubclass && c.subclassDetails[ui.selectedSubclass]) || [];

      return `
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <div>
              <h3>⚔️ ${hub.esc(c.name)}</h3>
              <div class="muted-note" style="font-size:0.78rem;">Dado de Vida: d${c.hitDie || 8} • Conjuração: ${hub.esc(c.casterType || "none")}${c.spellAttr ? ` (${c.spellAttr})` : ""}</div>
            </div>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-cls="1">⛶ Expandir</button>` : ""}
          </div>
          <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
            ${c.saves ? `<span class="badge badge-steel">TR: ${hub.esc(Array.isArray(c.saves) ? c.saves.join(", ") : c.saves)}</span>` : ""}
            ${c.primaryAttrs ? `<span class="badge badge-gold">Primários: ${hub.esc(Array.isArray(c.primaryAttrs) ? c.primaryAttrs.join(", ") : c.primaryAttrs)}</span>` : ""}
            ${c.asiLevels ? `<span class="badge badge-emerald">Marcos ASI: ${c.asiLevels.join(", ")}</span>` : ""}
          </div>
          ${c.summary || c.desc ? `<p style="font-size:0.83rem; margin:0 0 0.5rem;">${hub.esc(c.summary || c.desc)}</p>` : ""}

          ${subList.length ? `
            <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
              <div class="inline-controls wrap no-glossary" style="justify-content:space-between; margin-bottom:0.3rem;">
                <strong>🔱 Subclasses (${subList.length})</strong>
                <select id="gm-cls-sub-sel" style="max-width:260px;">
                  ${subList.map((sc) => `<option value="${hub.esc(sc.name)}" ${ui.selectedSubclass === sc.name ? "selected" : ""}>${hub.esc(sc.name)}</option>`).join("")}
                </select>
              </div>
              ${subDetails.length ? subDetails.map((sf) => `<div style="font-size:0.79rem; margin-top:0.2rem;"><strong>Nv. ${sf.lvl} — ${hub.esc(sf.name)}:</strong> ${hub.esc(sf.desc || "")}</div>`).join("") : `<div class="muted-note" style="font-size:0.78rem;">${hub.esc((subList.find((x) => x.name === ui.selectedSubclass) || {}).summary || "Subclasse disponível no marco de classe.")}</div>`}
            </div>` : ""}

          <div class="mini-label no-glossary" style="margin-bottom:0.25rem;">📈 Progressão Completa (Níveis 1–20)</div>
          <div style="max-height:310px; overflow-y:auto; display:flex; flex-direction:column; gap:0.25rem;">
            ${Object.keys(byLvl).sort((a, b) => Number(a) - Number(b)).map((lvl) => `
              <div style="padding:0.35rem 0.45rem; border-radius:6px; border:1px solid var(--border); font-size:0.79rem;">
                <strong style="color:var(--wax);">Nível ${lvl}:</strong>
                ${byLvl[lvl].map((f) => `<span><strong>${hub.esc(f.name)}</strong>${f.desc ? ` — ${hub.esc(f.desc)}` : ""}</span>`).join(" • ")}
              </div>`).join("")}
          </div>
        </div>`;
    };

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <input type="text" id="gm-cls-q" placeholder="🔍 Filtrar as ${all.length} classes ou subclasses..." value="${hub.esc(ui.classQuery)}">
      </div>
      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div class="gm-list-scroll">
            ${filtered.map((c) => `
              <button type="button" class="gm-list-item ${sel && sel.id === c.id ? "active" : ""}" data-mr-cls="${hub.esc(c.id)}">
                <span><strong>${hub.esc(c.name)}</strong><br><small class="muted-note">d${c.hitDie || 8} • ${(c.subclasses || []).length} subclasses</small></span>
                <span class="badge badge-steel">${hub.esc(c.casterType && c.casterType !== "none" ? c.casterType : "Marcial")}</span>
              </button>`).join("")}
          </div>
        </div>
        <div id="mr-class-detail" class="gm-detail-col">${sel ? buildClassHtml(sel, false) : ""}</div>
      </div>`;

    hub.bindSearchKeepFocus("#gm-cls-q", (v) => { ui.classQuery = v; }, rootRender);
    bodyEl.querySelectorAll("[data-mr-cls]").forEach((b) => { b.onclick = () => { ui.selectedClassId = b.dataset.mrCls; ui.selectedSubclass = ""; hub.playSfx("click"); rootRender(); }; });
    const subSel = bodyEl.querySelector("#gm-cls-sub-sel");
    if (subSel) subSel.onchange = (e) => { ui.selectedSubclass = e.target.value; rootRender(); };
    const bExp = bodyEl.querySelector("[data-mr-exp-cls]");
    if (bExp && sel) bExp.onclick = () => hub.openExpandedModal(`⚔️ ${sel.name}`, buildClassHtml(sel, true));

    enhanceScope(bodyEl.querySelector("#mr-class-detail"));
  }

  /* --------------------------------------------------------------------------
     7. SUB-ABA 6: 40 ESPÉCIES & 40 ORIGENS (ANTECEDENTES)
     -------------------------------------------------------------------------- */
  function renderEspeciesOrigensSub(bodyEl, rootRender, hub) {
    const spApi = getSpecies();
    const isSp = ui.eoMode === "especies";
    const list = isSp
      ? (spApi ? (typeof spApi.getAll === "function" ? spApi.getAll() : (spApi.LIST || [])) : [])
      : getAllOriginsNormalized();

    const q = norm(ui.eoQuery);
    const filtered = list.filter((x) => !q || norm(`${x.name} ${x.summary || ""} ${x.flavor || ""} ${x.desc || ""} ${x.source || ""}`).includes(q))
      .sort((a, b) => String(a.name).localeCompare(String(b.name), "pt-BR"));

    if (filtered.length && (!ui.selectedEoId || !filtered.some((x) => x.id === ui.selectedEoId))) {
      ui.selectedEoId = filtered[0].id;
    }
    const sel = filtered.find((x) => x.id === ui.selectedEoId) || null;

    const buildDetail = (x, hideExpand) => {
      if (isSp) {
        const traits = Array.isArray(x.traits) ? x.traits : [];
        const subs = Array.isArray(x.subraces) ? x.subraces : [];
        return `
          <div class="gm-stat-panel">
            <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
              <div>
                <h3>🧬 ${hub.esc(x.name)}</h3>
                <div class="muted-note" style="font-size:0.78rem;">${hub.esc(x.creatureType || "Humanoide")} • Porte ${hub.esc(x.size || "Médio")} • Desl. ${x.speedMeters || x.speed || 9} m • ${hub.esc(x.source || "PHB 2024")}</div>
              </div>
              ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-eo="1">⛶ Expandir</button>` : ""}
            </div>
            ${x.summary || x.desc ? `<p style="font-size:0.84rem; margin:0 0 0.45rem;">${hub.esc(x.summary || x.desc)}</p>` : ""}
            ${traits.map((tr) => `<div style="font-size:0.81rem; margin-bottom:0.28rem;"><strong>• ${hub.esc(tr.name || "Traço")}:</strong> ${hub.esc(tr.desc || tr.text || "")}</div>`).join("")}
            ${subs.length ? `
              <div class="feature-card" style="border-left-color:var(--emerald); margin-top:0.45rem;">
                <strong>🌿 Linhagens / Subespécies (${subs.length})</strong>
                ${subs.map((sr) => `<div style="font-size:0.79rem; margin-top:0.2rem;"><strong>${hub.esc(sr.name)}:</strong> ${hub.esc(sr.desc || sr.summary || "")}</div>`).join("")}
              </div>` : ""}
          </div>`;
      }
      const toolLabel = (x.toolProfsChoice && x.toolProfsChoice.label) || x.tool || "";
      return `
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <div>
              <h3>📜 ${hub.esc(x.name)}</h3>
              <div class="muted-note" style="font-size:0.78rem;">Origem / Antecedente • ${hub.esc(x.source || "PHB 2024")}</div>
            </div>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mr-exp-eo="1">⛶ Expandir</button>` : ""}
          </div>
          <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
            ${x.originFeat ? `<span class="badge badge-gold">🏆 Talento: ${hub.esc(x.originFeat)}</span>` : ""}
            ${Array.isArray(x.attrs || x.asiChoices) ? `<span class="badge badge-steel">Atributos: ${(x.attrs || x.asiChoices).join(", ")}</span>` : ""}
            ${Array.isArray(x.skills) ? `<span class="badge badge-emerald">Perícias: ${x.skills.join(", ")}</span>` : ""}
            ${toolLabel ? `<span class="badge badge-ink">🛠️ ${hub.esc(toolLabel)}</span>` : ""}
          </div>
          ${x.summary || x.flavor || x.desc ? `<p style="font-size:0.84rem; line-height:1.5;">${hub.esc(x.summary || x.flavor || x.desc)}</p>` : ""}
          ${x.equipment ? `<div class="muted-note" style="font-size:0.79rem; margin-top:0.35rem;"><strong>Equipamento Inicial:</strong> ${hub.esc(typeof x.equipment === "string" ? x.equipment : JSON.stringify(x.equipment))}</div>` : ""}
        </div>`;
    };

    bodyEl.innerHTML = `
      <div class="shelf-controls-row no-glossary" style="margin-bottom:0.55rem;">
        <div class="segmented">
          <button type="button" class="seg-btn ${isSp ? "active" : ""}" data-eo-m="especies">🧬 40 Espécies</button>
          <button type="button" class="seg-btn ${!isSp ? "active" : ""}" data-eo-m="origens">📜 40 Origens</button>
        </div>
        <input type="text" id="gm-eo-q" placeholder="🔍 Filtrar ${isSp ? "espécies" : "origens"} (${list.length})..." value="${hub.esc(ui.eoQuery)}">
        <span class="badge badge-ink">${filtered.length}</span>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div class="gm-list-scroll">
            ${filtered.map((x) => `
              <button type="button" class="gm-list-item ${sel && sel.id === x.id ? "active" : ""}" data-mr-eo="${hub.esc(x.id)}">
                <span><strong>${hub.esc(x.name)}</strong><br><small class="muted-note">${hub.esc(isSp ? `${x.size || "Médio"} • ${x.speedMeters || x.speed || 9} m` : (x.originFeat || "Origem"))}</small></span>
                <span class="badge badge-ink">${hub.esc(x.source || "5.5e")}</span>
              </button>`).join("")}
          </div>
        </div>
        <div id="mr-eo-detail" class="gm-detail-col">${sel ? buildDetail(sel, false) : ""}</div>
      </div>`;

    bodyEl.querySelectorAll("[data-eo-m]").forEach((b) => { b.onclick = () => { ui.eoMode = b.dataset.eoM; ui.selectedEoId = null; hub.playSfx("click"); rootRender(); }; });
    hub.bindSearchKeepFocus("#gm-eo-q", (v) => { ui.eoQuery = v; }, rootRender);
    bodyEl.querySelectorAll("[data-mr-eo]").forEach((b) => { b.onclick = () => { ui.selectedEoId = b.dataset.mrEo; hub.playSfx("click"); rootRender(); }; });
    const bExp = bodyEl.querySelector("[data-mr-exp-eo]");
    if (bExp && sel) bExp.onclick = () => hub.openExpandedModal(sel.name, buildDetail(sel, true));

    enhanceScope(bodyEl.querySelector("#mr-eo-detail"));
  }

  /* --------------------------------------------------------------------------
     8. SUB-ABA 7: 4 ROLADORES & CALCULADORAS RÁPIDAS (CENTRAL DE ROLAGENS 5.5e)
     -------------------------------------------------------------------------- */
  function rollBrutalCritNow(dmgTypeId, hub) {
    const addApi = getAddApi();
    if (addApi && typeof addApi.rollBrutalCrit === "function") {
      const r = addApi.rollBrutalCrit(dmgTypeId);
      if (r) {
        return {
          roll: r.roll || r.d100,
          range: r.range || "",
          title: r.title || r.name || `Resultado #${r.roll}`,
          effect: r.effect || r.desc || "",
          dmgType: r.damageTypeId || dmgTypeId,
          dmgTypeName: r.damageTypeName || dmgTypeId
        };
      }
    }
    const tables = addApi && (addApi.BRUTAL_CRIT_TABLES || addApi.CRIT_TABLES || addApi.TABELAS_CRITICOS);
    const d100 = hub.rollDie(100);
    if (tables && tables[dmgTypeId] && Array.isArray(tables[dmgTypeId])) {
      const hit = tables[dmgTypeId].find((e) => d100 >= (e.min || 1) && d100 <= (e.max || 100)) || tables[dmgTypeId][0];
      return { roll: d100, range: "", title: hit.title || hit.name || `Efeito ${d100}`, effect: hit.effect || hit.desc || "", dmgType: dmgTypeId, dmgTypeName: dmgTypeId };
    }
    const sev = d100 >= 95 ? "Catastrófico (+2 dados maximizados + condição severa!)" : (d100 >= 75 ? "Grave (+1 dado extra + condição do elemento)" : (d100 >= 40 ? "Moderado (efeito tático do elemento)" : "Leve (impacto padrão reforçado)"));
    return { roll: d100, range: "", title: `Crítico ${dmgTypeId.toUpperCase()} (${d100})`, effect: sev, dmgType: dmgTypeId, dmgTypeName: dmgTypeId };
  }

  function renderRoladoresSub(bodyEl, rootRender, hub) {
    const addApi = getAddApi();
    const matApi = getMats();
    const venApi = getVenenos();
    const herbApi = getHerbApi();

    const matsList = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    const illegalPoisons = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST.filter((v) => v && v.isIllegal) : [];
    if (illegalPoisons.length && !ui.finePoisonId) ui.finePoisonId = illegalPoisons[0].id;
    const selPoison = illegalPoisons.find((p) => p.id === ui.finePoisonId) || null;
    const fineUnitPo = selPoison ? Number(selPoison.pricePo || 0) : Number(ui.fineCustomPo || 0);
    const fineTotalPo = fineUnitPo * Math.max(1, ui.fineQty) * 10;

    const neutralCrits = (addApi && Array.isArray(addApi.NEUTRAL_CRIT_EFFECTS) && addApi.NEUTRAL_CRIT_EFFECTS.length)
      ? addApi.NEUTRAL_CRIT_EFFECTS
      : ((addApi && Array.isArray(addApi.NEUTRAL_CRITS) && addApi.NEUTRAL_CRITS.length) ? addApi.NEUTRAL_CRITS : FALLBACK_NEUTRAL_CRITS);

    const bloodTable = (herbApi && Array.isArray(herbApi.BLOOD_COMPATIBILITY)) ? herbApi.BLOOD_COMPATIBILITY : [];
    const critsActive = isRuleFlagActive("optCriticosBrutais");

    bodyEl.innerHTML = `
      <div class="two-col-layout">
        <!-- 1. ROLADOR DE CRÍTICOS BRUTAIS (1d100 × 13 TIPOS + 5 NEUTROS) -->
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
            <h3>💥 Rolador de Críticos Brutais (1d100)</h3>
            <span class="badge ${critsActive ? "badge-emerald" : "badge-ink"}">${critsActive ? "ATIVO (Padrão)" : "Desativado"}</span>
          </div>
          <div class="inline-controls wrap no-glossary" style="margin:0.45rem 0;">
            <select id="gm-rl-crit-type" style="flex:1;">
              ${CRIT_DAMAGE_TYPES.map((t) => `<option value="${t.id}" ${ui.critDmgType === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
            </select>
            <button type="button" id="btn-gm-roll-crit" class="btn btn-wax btn-sm">🎲 Rolar 1d100</button>
          </div>
          ${ui.lastCritResult ? `
            <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.45rem;">
              <strong>🎲 d100 = ${ui.lastCritResult.roll} — ${hub.esc(ui.lastCritResult.title)}</strong>
              <p style="font-size:0.82rem; margin:0.2rem 0 0;">${hub.esc(ui.lastCritResult.effect)}</p>
            </div>` : ""}
          <details style="margin-top:0.35rem;">
            <summary style="cursor:pointer; font-size:0.79rem; font-weight:700;">Ver os 5 Efeitos Críticos Neutros (alternativa ao d100)</summary>
            <div style="margin-top:0.3rem; font-size:0.78rem;">
              ${neutralCrits.map((n) => `<div style="margin-bottom:0.18rem;"><strong>• ${hub.esc(n.name)}:</strong> ${hub.esc(n.summary || n.desc || n.effect || "")}</div>`).join("")}
            </div>
          </details>
        </div>

        <!-- 2. TESTE DE DUREZA DE MATERIAL -->
        <div class="gm-stat-panel">
          <h3>⚒️ Teste de Dureza &amp; Desgaste</h3>
          <p class="muted-note" style="font-size:0.77rem;">Tirar <strong>1 ou 2</strong> no Dado de Dureza causa <strong>−1 de Desgaste</strong> no equipamento (quebra em −5).</p>
          <div class="inline-controls wrap no-glossary" style="margin:0.45rem 0;">
            ${matsList.length ? `
              <select id="gm-rl-dur-mat" style="flex:1;">
                <option value="">Escolher dado manualmente...</option>
                ${matsList.map((m) => `<option value="${hub.esc(m.id)}" ${ui.durabilityMatId === m.id ? "selected" : ""}>${hub.esc(m.name)} (T${m.tier} • ${hub.esc(m.hardness || "d6")})</option>`).join("")}
              </select>` : ""}
            <select id="gm-rl-dur-die" style="width:92px;">
              ${["d4", "d6", "d8", "d10", "d12", "inf"].map((d) => `<option value="${d}" ${ui.durabilityDie === d ? "selected" : ""}>${d === "inf" ? "∞ Indestr." : d}</option>`).join("")}
            </select>
            <button type="button" id="btn-gm-roll-dur" class="btn btn-gold btn-sm">🎲 Testar Dureza</button>
          </div>
          ${ui.lastDurabilityResult ? `
            <div class="feature-card" style="border-left-color:${ui.lastDurabilityResult.worn ? "var(--wax)" : "var(--emerald)"};">
              <strong>${ui.lastDurabilityResult.worn ? "💥 DESGASTE (−1)!" : "✅ RESISTIU INTACTO!"}</strong>
              <div style="font-size:0.81rem; margin-top:0.15rem;">${hub.esc(ui.lastDurabilityResult.msg)}</div>
            </div>` : ""}
        </div>

                <!-- 3. CALCULADORA DE MULTA 10× (DINÂMICA — TODOS OS VENENOS ILEGAIS) -->
        <div class="gm-stat-panel no-glossary">
          <div class="box-header" style="margin-bottom:0.25rem;">
            <h3>⚖️ Calculadora de Multa 10×</h3>
            <span class="badge badge-wax">${illegalPoisons.length} Ilegais</span>
          </div>
          <div class="field-pair" style="margin:0.45rem 0;">
            ${illegalPoisons.length ? `
              <label for="gm-rl-ven">Veneno Ilegal (${illegalPoisons.length})
                <select id="gm-rl-ven">
                  ${illegalPoisons.map((v) => `<option value="${hub.esc(v.id)}" ${ui.finePoisonId === v.id ? "selected" : ""}>[G${v.illegalDegree}] ${hub.esc(v.name)} (${hub.fmtPo(v.pricePo)})</option>`).join("")}
                </select>
              </label>` : `
              <label for="gm-rl-ven-po">Valor unitário (po)<input type="number" id="gm-rl-ven-po" min="1" value="${ui.fineCustomPo}"></label>`}
            <label for="gm-rl-ven-qty">Doses Apreendidas<input type="number" id="gm-rl-ven-qty" min="1" max="99" value="${ui.fineQty}"></label>
          </div>
          <div class="feature-card" style="border-left-color:var(--wax);">
            <strong>Multa Legal (10×): <span style="color:var(--wax);">${hub.fmtPo(fineTotalPo)}</span></strong>
            <div class="muted-note" style="font-size:0.76rem; margin-top:0.15rem;">
              ${selPoison ? `Grau Ilegal ${selPoison.illegalDegree} (${hub.esc(selPoison.type || "Veneno")}) • Confisco obrigatório + penalidade criminal conforme a cidade.` : "Confisco + multa de 10× o valor de mercado."}
            </div>
          </div>
          ${global.LIVRO_ALMA_CERVEJEIRO ? `
            <details style="margin-top:0.45rem;">
              <summary style="cursor:pointer; font-size:0.78rem; font-weight:700;">🍺 Escala de Embriaguez &amp; Graus Etílicos (I–V)</summary>
              <div style="margin-top:0.3rem; font-size:0.75rem; line-height:1.42;">
                <div style="margin-bottom:0.25rem;"><strong>CD TR CON:</strong> I (10) • II (12) • III (14) • IV (16) • V (18) — <em>Anões e resist. a veneno têm Vantagem</em>.</div>
                ${(global.LIVRO_ALMA_CERVEJEIRO.INTOXICATION_STAGES || []).map((st) => `<div><strong>${st.level}. ${st.icon} ${hub.esc(st.name)}:</strong> ${hub.esc(st.effect)}</div>`).join("")}
              </div>
            </details>` : ""}
        </div>


        <!-- 4. SORTEADOR DE TIPO SANGUÍNEO (1d8 • CURANDEIRO) -->
        <div class="gm-stat-panel no-glossary">
          <div class="box-header" style="margin-bottom:0.35rem;">
            <h3>🩸 Tipo Sanguíneo (1d8 • Hematologia)</h3>
            <button type="button" id="btn-gm-roll-blood" class="btn btn-wax btn-sm">🎲 Rolar 1d8</button>
          </div>
          ${ui.lastBloodResult ? `
            <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.4rem;">
              <strong>🎲 d8 = ${ui.lastBloodResult.d8} → Tipo ${hub.esc(ui.lastBloodResult.type)}</strong>
              <div style="font-size:0.79rem; margin-top:0.15rem;">Doa p/: ${hub.esc((ui.lastBloodResult.donatesTo || []).join(", "))} • Recebe de: ${hub.esc((ui.lastBloodResult.receivesFrom || []).join(", "))}</div>
            </div>` : ""}
          ${bloodTable.length ? `
            <div style="font-size:0.76rem; line-height:1.45;">
              ${bloodTable.map((b) => `<div><strong>${b.d8}. ${hub.esc(b.type)}</strong> — Doa: ${hub.esc(b.donatesTo.join(", "))}</div>`).join("")}
            </div>` : `<div class="muted-note">1: O− • 2: O+ • 3: A− • 4: A+ • 5: B− • 6: B+ • 7: AB− • 8: AB+</div>`}
        </div>
      </div>`;

    bodyEl.querySelector("#gm-rl-crit-type").onchange = (e) => { ui.critDmgType = e.target.value; };
    bodyEl.querySelector("#btn-gm-roll-crit").onclick = () => {
      ui.lastCritResult = rollBrutalCritNow(ui.critDmgType, hub);
      recordInDice({
        label: `Crítico Brutal (${ui.lastCritResult.dmgTypeName})`,
        source: "Regras do Mestre",
        expression: "1d100",
        total: ui.lastCritResult.roll,
        breakdown: `${ui.lastCritResult.title} — ${ui.lastCritResult.effect}`,
        isCrit: true,
        damageType: ui.lastCritResult.dmgType
      });
      hub.playSfx("crit");
      rootRender();
    };

    const matSel = bodyEl.querySelector("#gm-rl-dur-mat");
    if (matSel) {
      matSel.onchange = (e) => {
        ui.durabilityMatId = e.target.value;
        const m = matsList.find((x) => x.id === ui.durabilityMatId);
        if (m && m.hardness) {
          const h = norm(m.hardness);
          ui.durabilityDie = h.includes("12") ? "d12" : (h.includes("10") ? "d10" : (h.includes("8") ? "d8" : (h.includes("4") ? "d4" : (h.includes("inf") || h.includes("ind") ? "inf" : "d6"))));
        }
        rootRender();
      };
    }
    bodyEl.querySelector("#gm-rl-dur-die").onchange = (e) => { ui.durabilityDie = e.target.value; };
    bodyEl.querySelector("#btn-gm-roll-dur").onclick = () => {
      if (ui.durabilityDie === "inf") {
        ui.lastDurabilityResult = { worn: false, msg: "Material indestrutível (∞): nunca sofre desgaste comum." };
        hub.playSfx("unlock");
        rootRender();
        return;
      }
      const sides = parseInt(ui.durabilityDie.replace("d", ""), 10) || 6;
      const r = hub.rollDie(sides);
      const worn = r <= 2;
      ui.lastDurabilityResult = {
        worn,
        msg: `Rolou 1${ui.durabilityDie} = ${r}. ${worn ? "Caiu 1 ou 2: o item sofre −1 de Desgaste!" : "Caiu 3+: o equipamento resistiu sem danos."}`
      };
      recordInDice({
        label: `Teste de Dureza (1${ui.durabilityDie})`,
        source: "Regras do Mestre",
        expression: `1${ui.durabilityDie}`,
        total: r,
        breakdown: worn ? "Sofreu −1 de Desgaste!" : "Resistiu intacto!"
      });
      hub.playSfx(worn ? "jam" : "anvil");
      rootRender();
    };

    const vSel = bodyEl.querySelector("#gm-rl-ven");
    if (vSel) vSel.onchange = (e) => { ui.finePoisonId = e.target.value; rootRender(); };
    const vPo = bodyEl.querySelector("#gm-rl-ven-po");
    if (vPo) vPo.oninput = (e) => { ui.fineCustomPo = Math.max(1, Number(e.target.value) || 1); rootRender(); };
    const vQty = bodyEl.querySelector("#gm-rl-ven-qty");
    if (vQty) vQty.oninput = (e) => { ui.fineQty = Math.max(1, parseInt(e.target.value, 10) || 1); rootRender(); };

    bodyEl.querySelector("#btn-gm-roll-blood").onclick = () => {
      const r = hub.rollDie(8);
      const hit = bloodTable.find((b) => Number(b.d8) === r) || { d8: r, type: ["O−", "O+", "A−", "A+", "B−", "B+", "AB−", "AB+"][r - 1], donatesTo: ["Compatíveis"], receivesFrom: ["Compatíveis"] };
      ui.lastBloodResult = hit;
      recordInDice({
        label: "Tipo Sanguíneo (Hematologia)",
        source: "Regras do Mestre",
        expression: "1d8",
        total: `${r} (${hit.type})`,
        breakdown: `Doa p/: ${(hit.donatesTo || []).join(", ")}`
      });
      hub.playSfx("dice");
      rootRender();
    };

    enhanceScope(bodyEl);
  }

  /* --------------------------------------------------------------------------
     9. RENDER PRINCIPAL DA ABA REGRAS & ENCICLOPÉDIA
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { bodyEl, rootRender, hub } = ctx;
    destroyProgressiveSpells();

    bodyEl.innerHTML = `
      <div class="segmented wrap no-glossary" style="margin-bottom:0.65rem;">
        ${SUB_TABS.map((t) => `<button type="button" class="seg-btn ${ui.subTab === t.id ? "active" : ""}" data-mr-sub="${t.id}">${t.label}</button>`).join("")}
      </div>
      <div id="mestre-regras-body"></div>`;

    bodyEl.querySelectorAll("[data-mr-sub]").forEach((b) => {
      b.onclick = () => { ui.subTab = b.dataset.mrSub; hub.playSfx("click"); rootRender(); };
    });

    const subEl = bodyEl.querySelector("#mestre-regras-body");
    if (ui.subTab === "regras")         renderRegrasSub(subEl, rootRender, hub);
    else if (ui.subTab === "condicoes") renderCondicoesSub(subEl, rootRender, hub);
    else if (ui.subTab === "magias")    renderMagiasSub(subEl, rootRender, hub);
    else if (ui.subTab === "talentos")  renderTalentosSub(subEl, rootRender, hub);
    else if (ui.subTab === "classes")   renderClassesSub(subEl, rootRender, hub);
    else if (ui.subTab === "especies")  renderEspeciesOrigensSub(subEl, rootRender, hub);
    else                                renderRoladoresSub(subEl, rootRender, hub);
  }

  const API = { render };
  global.LIVRO_ALMA_MESTRE_REGRAS = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("regras", API);
  }
})(window);
