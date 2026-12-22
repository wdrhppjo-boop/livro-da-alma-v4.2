/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 95: FICHA — GRIMÓRIO & CONJURAÇÃO
   Arquivo: js/ui/personagem-grimorio.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Correções consolidadas:
     - B0.1: Todos os campos possuem `id` e `name` exclusivos
     - B0.2: Apenas ícones compatíveis com Windows 10
     - B5.1 / B5.2: Motor próprio por classe (`spells.byClass`) com trava real
       de limites de Truques e Magias Preparadas + Grimório do Mago + Espaços
       de Magia (Círculos 1–9) e Magia de Pacto (Bruxo / Xamã)
     - B5.3: Cartões sem overflow de texto (`spell-card`, `spell-card-head`)
   ============================================================================ */

(function (global) {
  "use strict";

  const FULL_SLOTS_TABLE = [
    [],
    [2,0,0,0,0,0,0,0,0], [3,0,0,0,0,0,0,0,0], [4,2,0,0,0,0,0,0,0], [4,3,0,0,0,0,0,0,0],
    [4,3,2,0,0,0,0,0,0], [4,3,3,0,0,0,0,0,0], [4,3,3,1,0,0,0,0,0], [4,3,3,2,0,0,0,0,0],
    [4,3,3,3,1,0,0,0,0], [4,3,3,3,2,0,0,0,0], [4,3,3,3,2,1,0,0,0], [4,3,3,3,2,1,0,0,0],
    [4,3,3,3,2,1,1,0,0], [4,3,3,3,2,1,1,0,0], [4,3,3,3,2,1,1,1,0], [4,3,3,3,2,1,1,1,0],
    [4,3,3,3,2,1,1,1,1], [4,3,3,3,3,1,1,1,1], [4,3,3,3,3,2,1,1,1], [4,3,3,3,3,2,2,1,1]
  ];

  const PACT_SLOTS_TABLE = [
    { slots: 0, circle: 1 },
    { slots: 1, circle: 1 }, { slots: 2, circle: 1 }, { slots: 2, circle: 2 }, { slots: 2, circle: 2 },
    { slots: 2, circle: 3 }, { slots: 2, circle: 3 }, { slots: 2, circle: 4 }, { slots: 2, circle: 4 },
    { slots: 2, circle: 5 }, { slots: 2, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 },
    { slots: 3, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 },
    { slots: 4, circle: 5 }, { slots: 4, circle: 5 }, { slots: 4, circle: 5 }, { slots: 4, circle: 5 }
  ];

  const ui = {
    activeClassId: null,
    viewMode: "prepared", // prepared | catalog | options
    circleFilter: "all",
    schoolFilter: "all",
    searchQuery: "",
    ritualOnly: false,
    concOnly: false
  };

  const castLogs = [];

  /* --------------------------------------------------------------------------
     1. ACESSORES & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpells()  { return global.LIVRO_ALMA_MAGIAS || null; }
  function getTitles()  { return global.LIVRO_ALMA_TITULOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollFormula(expr) {
    const raw = String(expr || "").trim();
    if (!raw) return null;
    const parts = raw.split("+").map((p) => p.trim()).filter(Boolean);
    let total = 0;
    const details = [];
    parts.forEach((p) => {
      const m = p.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10);
        const sides = parseInt(m[2], 10);
        let sub = 0;
        for (let i = 0; i < cnt; i++) sub += rollDie(sides);
        total += sub;
        details.push(`${cnt}d${sides}=${sub}`);
      } else {
        const n = parseInt(p, 10);
        if (Number.isFinite(n)) {
          total += n;
          details.push(String(n));
        }
      }
    });
    return { total, details: details.join(" + ") };
  }

  function getEffectiveAttrs(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      const r = prereq.getEffectiveAttributes(prof);
      if (r && r.finals) return r.finals;
    }
    return (prof && prof.character && (prof.character.finalAttrs || prof.character.baseAttrs)) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
  }

  function getTotalLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function ensureSpellsState(prof) {
    if (!prof.spells || typeof prof.spells !== "object") {
      prof.spells = { byClass: {}, slotsSpent: {}, pactSpent: 0, concentration: null, metamagicIds: [], invocationIds: [] };
    }
    if (!prof.spells.byClass || typeof prof.spells.byClass !== "object") prof.spells.byClass = {};
    if (!prof.spells.slotsSpent || typeof prof.spells.slotsSpent !== "object") prof.spells.slotsSpent = {};
    if (!Array.isArray(prof.spells.metamagicIds)) prof.spells.metamagicIds = [];
    if (!Array.isArray(prof.spells.invocationIds)) prof.spells.invocationIds = [];
    return prof.spells;
  }

  function ensureClassSpellBucket(prof, classId) {
    const sp = ensureSpellsState(prof);
    if (!sp.byClass[classId] || typeof sp.byClass[classId] !== "object") {
      sp.byClass[classId] = { cantrips: [], prepared: [], spellbook: [] };
    }
    const b = sp.byClass[classId];
    if (!Array.isArray(b.cantrips)) b.cantrips = [];
    if (!Array.isArray(b.prepared)) b.prepared = [];
    if (!Array.isArray(b.spellbook)) b.spellbook = [];
    return b;
  }

  /* --------------------------------------------------------------------------
     2. CÁLCULO DE LIMITES & ESPAÇOS POR CLASSE (TRAVA REAL — FIX B5.1/B5.2)
     -------------------------------------------------------------------------- */
  function getCasterClassesForProfile(prof) {
    const clsApi = getClasses();
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    const casters = [];

    list.forEach((entry) => {
      if (!entry || (Number(entry.level) || 0) <= 0) return;
      const def = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
      if (!def) return;
      const cType = def.casterType || "none";
      const subNorm = norm(entry.subclass);
      const isThirdSub = cType === "none" && Number(entry.level) >= 3 && (
        subNorm.includes("cavaleiro arcano") || subNorm.includes("trapaceiro arcano")
      );
      if (cType !== "none" || isThirdSub) {
        casters.push({
          classId: def.id,
          name: def.name,
          level: Number(entry.level) || 1,
          subclass: entry.subclass || "",
          casterType: isThirdSub ? "third" : cType,
          spellAttr: def.spellAttr || (isThirdSub ? "INT" : "INT"),
          usesSpellbook: def.id === "mago",
          def
        });
      }
    });

    return casters;
  }

  function computeClassSpellLimits(caster, finals) {
    const magApi = getSpells();
    if (magApi && typeof magApi.getClassLimits === "function") {
      const fromEngine = magApi.getClassLimits(caster.classId, caster.level, finals);
      if (fromEngine && Number.isFinite(fromEngine.maxPrepared)) return fromEngine;
    }

    const lvl = Math.max(1, Math.min(20, caster.level));
    const mod = getMod(finals[caster.spellAttr]);
    const id = caster.classId;
    const type = caster.casterType;

    let maxCircle = 1;
    if (type === "full") maxCircle = Math.min(9, Math.ceil(lvl / 2));
    else if (type === "pact") maxCircle = Math.min(5, Math.ceil(lvl / 2));
    else if (type === "half") maxCircle = Math.min(5, Math.ceil(lvl / 4));
    else if (type === "third") maxCircle = Math.min(4, Math.max(1, Math.ceil((lvl - 2) / 6)));

    let maxCantrips = 0;
    if (type === "full" || type === "pact") {
      maxCantrips = lvl >= 10 ? 4 : (lvl >= 4 ? 3 : 2);
      if (id === "feiticeiro") maxCantrips += 2;
      if (id === "mago" || id === "clerigo") maxCantrips += 1;
    } else if (id === "artifice") {
      maxCantrips = lvl >= 14 ? 4 : (lvl >= 10 ? 3 : 2);
    } else if (type === "third") {
      maxCantrips = lvl >= 10 ? 3 : 2;
    }

    let maxPrepared = Math.max(1, lvl + mod);
    if (type === "full") {
      maxPrepared = Math.min(25, Math.max(2, lvl + Math.max(1, mod) + (lvl >= 1 ? 2 : 0)));
      if (id === "feiticeiro" || id === "bardo") maxPrepared = Math.min(22, lvl + 3);
      if (id === "mago") maxPrepared = Math.min(25, Math.max(4, lvl + 3));
    } else if (type === "pact") {
      maxPrepared = Math.min(15, lvl + 1);
    } else if (type === "half") {
      maxPrepared = Math.max(2, Math.floor(lvl / 2) + Math.max(1, mod));
    } else if (type === "third") {
      maxPrepared = Math.max(3, Math.floor(lvl / 2) + 1);
    }

    const maxSpellbook = id === "mago" ? (6 + (lvl - 1) * 2) : 0;
    return { maxCantrips, maxPrepared, maxCircle, maxSpellbook };
  }

  function computeCombinedSpellSlots(casters, titleBon) {
    let effFullLvl = 0;
    let pactLvl = 0;
    casters.forEach((c) => {
      if (c.casterType === "full") effFullLvl += c.level;
      else if (c.casterType === "half") effFullLvl += Math.ceil(c.level / 2);
      else if (c.casterType === "third") effFullLvl += Math.floor(c.level / 3);
      else if (c.casterType === "pact") pactLvl += c.level;
    });

    const cappedFull = Math.min(20, effFullLvl);
    const standard = cappedFull > 0 ? FULL_SLOTS_TABLE[cappedFull].slice() : [0,0,0,0,0,0,0,0,0];
    const extraPerCircle = (titleBon && titleBon.extraSlotPerUnlockedCircle) || 0;
    if (extraPerCircle > 0) {
      for (let i = 0; i < standard.length; i++) {
        if (standard[i] > 0) standard[i] += extraPerCircle;
      }
    }

    const pact = pactLvl > 0 ? PACT_SLOTS_TABLE[Math.min(20, pactLvl)] : { slots: 0, circle: 1 };
    return { standard, pact };
  }

  function getAllSpellsCatalog() {
    const magApi = getSpells();
    if (!magApi) return [];
    if (typeof magApi.getAll === "function") return magApi.getAll();
    if (Array.isArray(magApi.LIST)) return magApi.LIST;
    if (Array.isArray(magApi.SPELLS)) return magApi.SPELLS;
    return [];
  }

  function getSpellKey(sp) {
    return sp.id || norm(sp.n || sp.name);
  }

  function spellBelongsToClass(sp, classId) {
    if (!sp || !classId) return false;
    const list = Array.isArray(sp.cls) ? sp.cls : (Array.isArray(sp.classes) ? sp.classes : []);
    if (!list.length) return true;
    const id = norm(classId);
    // Classes extras mapeadas para listas oficiais quando aplicável
    const aliasMap = {
      martir: ["clerigo", "paladino"],
      xama: ["druida", "bruxo"],
      shinobi: ["mago", "patrulheiro"]
    };
    if (list.some((c) => norm(c) === id)) return true;
    if (aliasMap[id]) return list.some((c) => aliasMap[id].includes(norm(c)));
    return false;
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA SUB-ABA GRIMÓRIO
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const magApi = getSpells();
    const titApi = getTitles();
    if (!prof || !prof.character || !container || !st) return;

    const spState = ensureSpellsState(prof);
    const totalLvl = getTotalLevel(prof);
    const bp = Math.ceil(totalLvl / 4) + 1;
    const finals = getEffectiveAttrs(prof);
    const titleBon = (titApi && typeof titApi.computeTitleMechanicalBonuses === "function")
      ? titApi.computeTitleMechanicalBonuses(prof)
      : { innateSpells: [], knowsAllCantrips: false, extraSlotPerUnlockedCircle: 0, spellCritRange: 20 };

    const casters = getCasterClassesForProfile(prof);
    const allSpells = getAllSpellsCatalog();

    // Personagem sem classe conjuradora
    if (!casters.length) {
      const innates = titleBon.innateSpells || [];
      container.innerHTML = `
        <div class="parchment-box">
          <div class="box-header">
            <h2>🔮 Grimório &amp; Magias Inatas</h2>
            <span class="badge badge-ink">Sem classe conjuradora ativa</span>
          </div>
          <p class="muted-note">Este personagem ainda não possui níveis em uma classe conjuradora (ou subclasse conjuradora no Nv. 3). Magias concedidas por Espécie, Talentos ou Títulos aparecem abaixo.</p>
          ${innates.length ? `
            <div class="card-grid" style="margin-top:0.6rem;">
              ${innates.map((inSp) => `
                <div class="spell-card" style="border-left-color:var(--arcane);">
                  <div class="spell-card-head">
                    <strong>✨ ${esc(inSp.name)}</strong>
                    <span class="badge badge-gold">${esc(inSp.titleName || "Inata")}</span>
                  </div>
                  <div class="muted-note">Usos: ${esc(inSp.uses || "1")} • Recarga: ${inSp.rest === "none" ? "À vontade" : "Descanso Longo"}</div>
                </div>`).join("")}
            </div>` : ""}
        </div>`;
      return;
    }

    if (!ui.activeClassId || !casters.some((c) => c.classId === ui.activeClassId)) {
      ui.activeClassId = casters[0].classId;
    }

    const activeCaster = casters.find((c) => c.classId === ui.activeClassId) || casters[0];
    const bucket = ensureClassSpellBucket(prof, activeCaster.classId);
    const limits = computeClassSpellLimits(activeCaster, finals);
    const slotsInfo = computeCombinedSpellSlots(casters, titleBon);

    const spellMod = getMod(finals[activeCaster.spellAttr]);
    const spellDC = 8 + bp + spellMod;
    const spellAtk = bp + spellMod;

    const cantripCount = titleBon.knowsAllCantrips ? allSpells.filter((s) => Number(s.l) === 0).length : bucket.cantrips.length;
    const prepCount = bucket.prepared.length;
    const gmMode = isGm();

    const classSpells = allSpells.filter((s) => {
      const lvl = Number(s.l != null ? s.l : s.level) || 0;
      if (lvl > limits.maxCircle && !gmMode) return false;
      return spellBelongsToClass(s, activeCaster.classId);
    });

    const filteredSpells = classSpells.filter((s) => {
      const lvl = Number(s.l != null ? s.l : s.level) || 0;
      const key = getSpellKey(s);
      if (ui.viewMode === "prepared") {
        const isCantripOwned = lvl === 0 && (titleBon.knowsAllCantrips || bucket.cantrips.includes(key));
        const isPrep = lvl > 0 && bucket.prepared.includes(key);
        const isBook = activeCaster.usesSpellbook && lvl > 0 && bucket.spellbook.includes(key);
        if (!isCantripOwned && !isPrep && !isBook) return false;
      }
      if (ui.circleFilter !== "all" && String(lvl) !== String(ui.circleFilter)) return false;
      if (ui.schoolFilter !== "all" && norm(s.s || s.school) !== norm(ui.schoolFilter)) return false;
      if (ui.ritualOnly && !s.rit) return false;
      if (ui.concOnly && !s.conc) return false;
      if (ui.searchQuery.trim()) {
        const q = norm(ui.searchQuery);
        const hay = norm(`${s.n || s.name} ${s.en || ""} ${s.s || ""} ${s.desc || ""}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (Number(a.l) - Number(b.l)) || String(a.n || "").localeCompare(String(b.n || ""), "pt-BR"));

    const hasOptionsTab = activeCaster.classId === "feiticeiro" || activeCaster.classId === "bruxo";

    container.innerHTML = `
      <!-- CABEÇALHO DE CONJURAÇÃO, LIMITES & ESPAÇOS -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div class="inline-controls wrap">
            <h2>🔮 Grimório — ${esc(activeCaster.name)} (Nv. ${activeCaster.level})</h2>
            ${casters.length > 1 ? `
              <div class="segmented">
                ${casters.map((c) => `<button type="button" class="seg-btn ${c.classId === activeCaster.classId ? "active" : ""}" data-gr-cls="${esc(c.classId)}">${esc(c.name)} ${c.level}</button>`).join("")}
              </div>` : ""}
          </div>
          <div class="tag-list">
            <span class="badge badge-arcane">Atributo: ${activeCaster.spellAttr} (${fmtMod(spellMod)})</span>
            <span class="badge badge-wax">🎯 CD Magia: ${spellDC}</span>
            <span class="badge badge-gold">⚡ Ataque Mágico: ${fmtMod(spellAtk)}</span>
            ${titleBon.spellCritRange < 20 ? `<span class="badge badge-wax">Crítico ${titleBon.spellCritRange}–20</span>` : ""}
          </div>
        </div>

        <!-- LIMITES COM TRAVA REAL (B5.1 / B5.2) + CONCENTRAÇÃO -->
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.55rem;">
          <div class="tag-list">
            <span class="badge ${cantripCount >= limits.maxCantrips ? "badge-gold" : "badge-emerald"}">
              ✨ Truques: ${cantripCount} / ${titleBon.knowsAllCantrips ? "Todos" : limits.maxCantrips}
            </span>
            <span class="badge ${prepCount >= limits.maxPrepared ? "badge-wax" : "badge-emerald"}">
              📖 Preparadas: ${prepCount} / ${limits.maxPrepared}
            </span>
            ${activeCaster.usesSpellbook ? `<span class="badge badge-steel">📚 Livro de Magias: ${bucket.spellbook.length} / ${limits.maxSpellbook}+</span>` : ""}
            <span class="badge badge-ink">Círculo Máx.: ${limits.maxCircle}º</span>
          </div>
          <div class="inline-controls">
            ${spState.concentration
              ? `<span class="badge badge-arcane">🧠 Conc.: ${esc(spState.concentration)}</span>
                 <button type="button" id="btn-gr-drop-conc" class="btn btn-ink btn-sm">✕ Encerrar</button>`
              : `<span class="muted-note">🧠 Sem Concentração ativa</span>`}
          </div>
        </div>

        <!-- ESPAÇOS DE MAGIA (CÍRCULOS 1–9 + PACTO) -->
        <div class="tag-list" style="gap:0.45rem;">
          ${slotsInfo.standard.map((max, idx) => {
            if (max <= 0) return "";
            const circle = idx + 1;
            const spent = Math.max(0, Math.min(max, Number(spState.slotsSpent[circle]) || 0));
            const avail = max - spent;
            return `
              <div class="check-pill" style="gap:0.4rem;">
                <strong>${circle}º Círc.</strong>
                <span class="badge ${avail > 0 ? "badge-arcane" : "badge-ink"}">${avail}/${max}</span>
                <button type="button" class="btn btn-wax btn-sm" data-slot-spend="${circle}" data-slot-max="${max}" ${avail <= 0 ? "disabled" : ""}>−</button>
                <button type="button" class="btn btn-emerald btn-sm" data-slot-rec="${circle}" ${spent <= 0 ? "disabled" : ""}>+</button>
              </div>`;
          }).join("")}

          ${slotsInfo.pact.slots > 0 ? (() => {
            const pMax = slotsInfo.pact.slots;
            const pSpent = Math.max(0, Math.min(pMax, Number(spState.pactSpent) || 0));
            const pAvail = pMax - pSpent;
            return `
              <div class="check-pill" style="border-color:var(--arcane); gap:0.4rem;">
                <strong>🔮 Pacto (${slotsInfo.pact.circle}º • Curto)</strong>
                <span class="badge ${pAvail > 0 ? "badge-gold" : "badge-ink"}">${pAvail}/${pMax}</span>
                <button type="button" class="btn btn-wax btn-sm" id="btn-pact-spend" ${pAvail <= 0 ? "disabled" : ""}>−</button>
                <button type="button" class="btn btn-emerald btn-sm" id="btn-pact-rec" ${pSpent <= 0 ? "disabled" : ""}>+</button>
              </div>`;
          })() : ""}
        </div>
      </div>

      <!-- BARRA DE MODOS & FILTROS -->
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div class="segmented wrap">
            <button type="button" class="seg-btn ${ui.viewMode === "prepared" ? "active" : ""}" data-gr-mode="prepared">📖 Meu Grimório (${cantripCount + prepCount})</button>
            <button type="button" class="seg-btn ${ui.viewMode === "catalog" ? "active" : ""}" data-gr-mode="catalog">📚 Catálogo ${esc(activeCaster.name)} (${classSpells.length})</button>
            ${hasOptionsTab ? `<button type="button" class="seg-btn ${ui.viewMode === "options" ? "active" : ""}" data-gr-mode="options">✨ ${activeCaster.classId === "feiticeiro" ? "Metamagias" : "Invocações"}</button>` : ""}
          </div>
          <span class="badge badge-ink">${filteredSpells.length} exibida(s)</span>
        </div>

        ${ui.viewMode !== "options" ? `
          <div class="shelf-controls-row">
            <input type="text" id="gr-search" name="grimorioSearch" placeholder="🔍 Buscar magia por nome ou efeito..." value="${esc(ui.searchQuery)}">
            <select id="gr-circle" name="grimorioCircle" aria-label="Filtrar círculo">
              <option value="all">Todos Círculos</option>
              <option value="0" ${ui.circleFilter === "0" ? "selected" : ""}>Truques (0)</option>
              ${Array.from({ length: limits.maxCircle }, (_, i) => i + 1).map((c) => `<option value="${c}" ${ui.circleFilter === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
            </select>
            <select id="gr-school" name="grimorioSchool" aria-label="Filtrar escola">
              <option value="all">Todas Escolas</option>
              ${["Abjuração", "Adivinhação", "Conjuração", "Encantamento", "Evocação", "Ilusão", "Necromancia", "Transmutação"].map((sc) => `<option value="${sc}" ${ui.schoolFilter === sc ? "selected" : ""}>${sc}</option>`).join("")}
            </select>
            <label class="check-pill" for="gr-ritual"><input type="checkbox" id="gr-ritual" name="grimorioRitual" ${ui.ritualOnly ? "checked" : ""}><span>Ritual</span></label>
            <label class="check-pill" for="gr-conc"><input type="checkbox" id="gr-conc" name="grimorioConc" ${ui.concOnly ? "checked" : ""}><span>Conc.</span></label>
          </div>` : ""}

        ${ui.viewMode === "options" ? renderMetamagicOrInvocationsHtml(activeCaster, spState) : `
          ${filteredSpells.length ? `
            <div class="card-grid">
              ${filteredSpells.map((s) => renderSpellCardHtml(s, activeCaster, bucket, titleBon)).join("")}
            </div>` : `
            <div class="muted-note" style="text-align:center; padding:1rem;">
              ${ui.viewMode === "prepared"
                ? `Nenhuma magia preparada ainda. Clique em <strong>📚 Catálogo ${esc(activeCaster.name)}</strong> acima para escolher seus Truques e Magias!`
                : "Nenhuma magia encontrada com estes filtros."}
            </div>`}`}
      </div>

      ${castLogs.length ? `
        <div class="parchment-box">
          <div class="box-header">
            <h4>✨ Registro de Conjurações</h4>
            <button type="button" id="btn-gr-clear-log" class="btn btn-ink btn-sm">Limpar</button>
          </div>
          <div class="combat-log">
            ${castLogs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[${l.time}]</small> ${l.html}</div>`).join("")}
          </div>
        </div>` : ""}
    `;

    /* ==================== EVENTOS ==================== */
    const saveAndRedraw = () => {
      st.save("spells:updated");
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
    };

    container.querySelectorAll("[data-gr-cls]").forEach((b) => {
      b.onclick = () => { ui.activeClassId = b.dataset.grCls; ui.circleFilter = "all"; playSfx("click"); render(prof, container); };
    });
    container.querySelectorAll("[data-gr-mode]").forEach((b) => {
      b.onclick = () => { ui.viewMode = b.dataset.grMode; playSfx("click"); render(prof, container); };
    });

    const sInp = container.querySelector("#gr-search");
    if (sInp) sInp.oninput = (e) => { ui.searchQuery = e.target.value; render(prof, container); };
    const cSel = container.querySelector("#gr-circle");
    if (cSel) cSel.onchange = (e) => { ui.circleFilter = e.target.value; render(prof, container); };
    const scSel = container.querySelector("#gr-school");
    if (scSel) scSel.onchange = (e) => { ui.schoolFilter = e.target.value; render(prof, container); };
    const ritChk = container.querySelector("#gr-ritual");
    if (ritChk) ritChk.onchange = (e) => { ui.ritualOnly = e.target.checked; render(prof, container); };
    const concChk = container.querySelector("#gr-conc");
    if (concChk) concChk.onchange = (e) => { ui.concOnly = e.target.checked; render(prof, container); };

    const btnDropConc = container.querySelector("#btn-gr-drop-conc");
    if (btnDropConc) btnDropConc.onclick = () => { spState.concentration = null; playSfx("click"); saveAndRedraw(); };

    // Espaços de Magia
    container.querySelectorAll("[data-slot-spend]").forEach((b) => {
      b.onclick = () => {
        const c = b.dataset.slotSpend;
        const max = parseInt(b.dataset.slotMax, 10) || 1;
        spState.slotsSpent[c] = Math.min(max, (Number(spState.slotsSpent[c]) || 0) + 1);
        playSfx("click");
        saveAndRedraw();
      };
    });
    container.querySelectorAll("[data-slot-rec]").forEach((b) => {
      b.onclick = () => {
        const c = b.dataset.slotRec;
        spState.slotsSpent[c] = Math.max(0, (Number(spState.slotsSpent[c]) || 0) - 1);
        playSfx("heal");
        saveAndRedraw();
      };
    });
    const bPactSp = container.querySelector("#btn-pact-spend");
    if (bPactSp) bPactSp.onclick = () => { spState.pactSpent = Math.min(slotsInfo.pact.slots, (Number(spState.pactSpent) || 0) + 1); playSfx("click"); saveAndRedraw(); };
    const bPactRc = container.querySelector("#btn-pact-rec");
    if (bPactRc) bPactRc.onclick = () => { spState.pactSpent = Math.max(0, (Number(spState.pactSpent) || 0) - 1); playSfx("heal"); saveAndRedraw(); };

    // Preparar / Despreparar com TRAVA REAL DE LIMITES (B5.1 / B5.2)
    container.querySelectorAll("[data-toggle-spell]").forEach((b) => {
      b.onclick = () => {
        const key = b.dataset.toggleSpell;
        const lvl = parseInt(b.dataset.spellLvl, 10) || 0;
        if (lvl === 0) {
          if (bucket.cantrips.includes(key)) {
            bucket.cantrips = bucket.cantrips.filter((x) => x !== key);
            playSfx("click");
          } else {
            if (!gmMode && bucket.cantrips.length >= limits.maxCantrips) {
              playSfx("jam");
              toast(`🔒 Limite atingido: <strong>${activeCaster.name} Nv. ${activeCaster.level}</strong> suporta no máximo <strong>${limits.maxCantrips} Truque(s)</strong>.`);
              return;
            }
            bucket.cantrips.push(key);
            playSfx("unlock");
          }
        } else {
          if (bucket.prepared.includes(key)) {
            bucket.prepared = bucket.prepared.filter((x) => x !== key);
            playSfx("click");
          } else {
            if (!gmMode && bucket.prepared.length >= limits.maxPrepared) {
              playSfx("jam");
              toast(`🔒 Limite de Preparadas atingido (${bucket.prepared.length}/${limits.maxPrepared})! Desprepare uma magia antes de adicionar outra.`);
              return;
            }
            if (activeCaster.usesSpellbook && !bucket.spellbook.includes(key)) {
              bucket.spellbook.push(key);
            }
            bucket.prepared.push(key);
            playSfx("unlock");
          }
        }
        saveAndRedraw();
      };
    });

    // Livro de Magias do Mago
    container.querySelectorAll("[data-toggle-book]").forEach((b) => {
      b.onclick = () => {
        const key = b.dataset.toggleBook;
        if (bucket.spellbook.includes(key)) {
          bucket.spellbook = bucket.spellbook.filter((x) => x !== key);
          bucket.prepared = bucket.prepared.filter((x) => x !== key);
        } else {
          bucket.spellbook.push(key);
        }
        playSfx("page");
        saveAndRedraw();
      };
    });

    // Conjurar Magia (CSPRNG + Concentração + Gasto de Slot)
    container.querySelectorAll("[data-cast-spell]").forEach((b) => {
      b.onclick = () => {
        const key = b.dataset.castSpell;
        const sp = classSpells.find((x) => getSpellKey(x) === key);
        if (!sp) return;
        const lvl = Number(sp.l) || 0;

        let slotMsg = "Truque (0 espaços)";
        if (lvl > 0) {
          const maxStd = slotsInfo.standard[lvl - 1] || 0;
          const spentStd = Number(spState.slotsSpent[lvl]) || 0;
          if (maxStd > spentStd) {
            spState.slotsSpent[lvl] = spentStd + 1;
            slotMsg = `Espaço de ${lvl}º Círculo`;
          } else if (slotsInfo.pact.slots > (Number(spState.pactSpent) || 0) && slotsInfo.pact.circle >= lvl) {
            spState.pactSpent = (Number(spState.pactSpent) || 0) + 1;
            slotMsg = `Magia de Pacto (${slotsInfo.pact.circle}º Círculo)`;
          } else {
            slotMsg = "Sem espaço disponível (Conjuração Livre/Ritual)";
          }
        }

        if (sp.conc) spState.concentration = sp.n || sp.name;

        const extraRolls = [];
        if (sp.atk) {
          const r = rollDie(20);
          extraRolls.push(`Ataque: <strong>${r + spellAtk}</strong> (d20=${r}${r >= titleBon.spellCritRange ? " 🌟CRÍTICO!" : ""})`);
        }
        if (sp.save) extraRolls.push(`TR ${sp.save} <strong>CD ${spellDC}</strong>`);
        if (sp.dmg) {
          const dr = rollFormula(sp.dmg);
          if (dr) extraRolls.push(`Dano: <strong>${dr.total} ${esc(sp.dmgType || "")}</strong> [${dr.details}]`);
        }
        if (sp.heal) {
          const hr = rollFormula(sp.heal);
          if (hr) extraRolls.push(`Cura: <strong>+${hr.total + spellMod} PV</strong> [${hr.details}${fmtMod(spellMod)}]`);
        }

        playSfx("focus");
        const logLine = `🔮 <strong>${esc(sp.n || sp.name)}</strong> (${esc(slotMsg)})${extraRolls.length ? ` • ${extraRolls.join(" • ")}` : ""}`;
        castLogs.unshift({
          time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          html: logLine,
          cls: "log-hit"
        });
        if (castLogs.length > 25) castLogs.length = 25;
        toast(logLine);
        saveAndRedraw();
      };
    });

    // Metamagias / Invocações
    container.querySelectorAll("[data-toggle-meta]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleMeta;
        if (spState.metamagicIds.includes(id)) spState.metamagicIds = spState.metamagicIds.filter((x) => x !== id);
        else spState.metamagicIds.push(id);
        playSfx("click");
        saveAndRedraw();
      };
    });
    container.querySelectorAll("[data-toggle-invoc]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleInvoc;
        if (spState.invocationIds.includes(id)) spState.invocationIds = spState.invocationIds.filter((x) => x !== id);
        else spState.invocationIds.push(id);
        playSfx("click");
        saveAndRedraw();
      };
    });

    const clrLog = container.querySelector("#btn-gr-clear-log");
    if (clrLog) clrLog.onclick = () => { castLogs.length = 0; render(prof, container); };
  }

  function renderSpellCardHtml(s, caster, bucket, titleBon) {
    const lvl = Number(s.l != null ? s.l : s.level) || 0;
    const key = getSpellKey(s);
    const isOwned = lvl === 0
      ? (titleBon.knowsAllCantrips || bucket.cantrips.includes(key))
      : bucket.prepared.includes(key);
    const inBook = caster.usesSpellbook && lvl > 0 && bucket.spellbook.includes(key);

    return `
      <article class="spell-card" style="border-left-color:${isOwned ? "var(--arcane)" : "var(--border-strong)"};">
        <div class="spell-card-head">
          <strong style="font-size:0.92rem;">${lvl === 0 ? "✨" : "🔮"} ${esc(s.n || s.name)}</strong>
          <div class="inline-controls">
            <span class="badge ${lvl === 0 ? "badge-emerald" : "badge-arcane"}">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
            ${isOwned ? `<button type="button" class="btn btn-wax btn-sm" data-cast-spell="${esc(key)}">⚡ Conjurar</button>` : ""}
          </div>
        </div>
        <div class="tag-list">
          <span class="tag-chip">${esc(s.s || "Magia")}</span>
          <span class="tag-chip">⏱️ ${esc(s.t || "1 Ação")}</span>
          <span class="tag-chip">📏 ${esc(s.r || "—")}</span>
          <span class="tag-chip">⏳ ${esc(s.d || "Inst.")}</span>
          ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
          ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
        </div>
        <p style="font-size:0.8rem; margin-top:0.2rem;">${esc(s.desc || "")}</p>
        ${s.up ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Em círculos superiores:</strong> ${esc(s.up)}</div>` : ""}
        ${s.mat ? `<div class="muted-note" style="font-size:0.74rem;"><strong>Material:</strong> ${esc(s.mat)}</div>` : ""}
        <div class="inline-controls wrap" style="margin-top:0.3rem; justify-content:flex-end;">
          ${caster.usesSpellbook && lvl > 0 ? `
            <button type="button" class="btn btn-sm ${inBook ? "btn-steel" : "btn-ink"}" data-toggle-book="${esc(key)}">
              ${inBook ? "📚 No Livro" : "+ Copiar p/ Livro"}
            </button>` : ""}
          <button type="button" class="btn btn-sm ${isOwned ? "btn-emerald" : "btn-gold"}" data-toggle-spell="${esc(key)}" data-spell-lvl="${lvl}">
            ${isOwned ? "✓ Preparada" : (lvl === 0 ? "+ Aprender Truque" : "+ Preparar")}
          </button>
        </div>
      </article>`;
  }

  function renderMetamagicOrInvocationsHtml(caster, spState) {
    const magApi = getSpells();
    if (caster.classId === "feiticeiro") {
      const list = (magApi && Array.isArray(magApi.METAMAGICS)) ? magApi.METAMAGICS : [];
      return `
        <div class="card-grid">
          ${list.map((m) => {
            const on = spState.metamagicIds.includes(m.id);
            return `
              <div class="spell-card" style="border-left-color:${on ? "var(--gold)" : "var(--border)"};">
                <div class="spell-card-head">
                  <strong>✨ ${esc(m.name)}</strong>
                  <button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-ink"}" data-toggle-meta="${esc(m.id)}">${on ? "✓ Conhecida" : "+ Selecionar"}</button>
                </div>
                <div class="muted-note">Custo: ${esc(m.cost || "1 PF")}</div>
                <p style="font-size:0.8rem;">${esc(m.desc || "")}</p>
              </div>`;
          }).join("")}
        </div>`;
    }

    const invs = (magApi && Array.isArray(magApi.ELDRITCH_INVOCATIONS)) ? magApi.ELDRITCH_INVOCATIONS : [];
    return `
      <div class="card-grid">
        ${invs.map((inv) => {
          const on = spState.invocationIds.includes(inv.id);
          return `
            <div class="spell-card" style="border-left-color:${on ? "var(--arcane)" : "var(--border)"};">
              <div class="spell-card-head">
                <strong>👁️ ${esc(inv.name)}</strong>
                <button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-ink"}" data-toggle-invoc="${esc(inv.id)}">${on ? "✓ Ativa" : "+ Selecionar"}</button>
              </div>
              ${inv.prereq ? `<div class="muted-note">Prérreq.: ${esc(inv.prereq)}</div>` : ""}
              <p style="font-size:0.8rem;">${esc(inv.desc || "")}</p>
            </div>`;
        }).join("")}
      </div>`;
  }

  global.LIVRO_ALMA_GRIMORIO = {
    render
  };
})(window);
