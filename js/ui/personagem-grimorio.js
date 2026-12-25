/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 4, ENTREGA 4.1: GRIMÓRIO TÁTICO (FAVORITOS,
   CONJURAÇÃO EM CÍRCULO SUPERIOR, RITUAL & CONCENTRAÇÃO INTEGRADA)
   Arquivo: js/ui/personagem-grimorio.js
   Exportação Global: window.LIVRO_ALMA_GRIMORIO
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/svg-tree-engine.js (LIVRO_ALMA_SVG_TREE)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico & Críticos Brutais)
     - js/core/damage-engine.js (LIVRO_ALMA_DAMAGE — Teste de Concentração)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/personagem-status.js (LIVRO_ALMA_STATUS — Fallback Críticos)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Novidades v6.0 (Lote 4):
     - Favoritos (⭐) persistentes em magias com filtro dedicado e ordenação
       prioritária tanto em Blocos quanto nos popovers da Constelação SVG
     - Modal de Conjuração Inteligente: escolha de Círculo Superior (Upcasting),
       Espaço de Pacto, Modo Ritual (0 espaços) ou Conjuração Livre
     - Alerta preventivo de troca de Concentração e botão rápido 🎲 TR CON
   ============================================================================ */

(function (global) {
  "use strict";

  const SPELL_BATCH_SIZE = 36;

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

  const SPELL_GRANTING_FEAT_IDS = [
    "iniciado_em_magia", "aprendiz_de_magia", "tocado_pelas_fadas",
    "tocado_pelas_sombras", "ritualista", "telecinetico", "telepatico"
  ];

  const ui = {
    activeClassId: null,
    viewMode: "prepared", // prepared | catalog | innate | options (modo Blocos)
    svgShowCatalog: false,
    svgShowLocked: true,
    circleFilter: "all",
    schoolFilter: "all",
    searchQuery: "",
    extraSearchQuery: "",
    favoritesOnly: false,
    ritualOnly: false,
    concOnly: false
  };

  const castLogs = [];
  let activeSpellsRenderer = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getSvgTree()  { return global.LIVRO_ALMA_SVG_TREE || null; }
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getDamage()   { return global.LIVRO_ALMA_DAMAGE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()    { return global.LIVRO_ALMA_TALENTOS || null; }
  function getSpells()   { return global.LIVRO_ALMA_MAGIAS || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }

  function enhanceSpellScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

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

  function slug(str) {
    return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function trunc(str, maxLen) {
    const s = String(str || "").trim();
    return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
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

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function isSvgModeActive() {
    const sh = getShell();
    if (sh && typeof sh.getTreeLayout === "function") return sh.getTreeLayout() === "arvore";
    return true;
  }

  function switchGlobalLayout(mode) {
    const sh = getShell();
    if (sh && typeof sh.setTreeLayout === "function") {
      sh.setTreeLayout(mode, { silent: false });
    }
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(s);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollFormula(expr, doubleDice) {
    const raw = String(expr || "").trim();
    if (!raw) return null;
    const parts = raw.split("+").map((p) => p.trim()).filter(Boolean);
    let total = 0;
    const details = [];
    parts.forEach((p) => {
      const m = p.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10) * (doubleDice ? 2 : 1);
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

  function getSpellLevel(s) {
    if (!s) return 0;
    const raw = s.l != null ? s.l : (s.level != null ? s.level : s.circle);
    return Math.max(0, parseInt(raw, 10) || 0);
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
    if (!sp) return "";
    return sp.id || norm(sp.n || sp.name);
  }

  function extractRefString(ref) {
    if (!ref) return "";
    if (typeof ref === "string") return ref.trim();
    if (typeof ref === "object") return String(ref.id || ref.key || ref.n || ref.name || "").trim();
    return String(ref).trim();
  }

  function findSpellDefByNameOrKey(ref, allSpells) {
    const raw = extractRefString(ref);
    if (!raw) return null;
    const qNorm = norm(raw);
    const qSlug = slug(raw);
    const list = allSpells || getAllSpellsCatalog();

    const found = list.find((s) => {
      if (!s) return false;
      const k = getSpellKey(s);
      if (k === raw || norm(k) === qNorm || slug(k) === qSlug) return true;
      const pt = s.n || s.name || "";
      if (norm(pt) === qNorm || slug(pt) === qSlug) return true;
      if (s.en && (norm(s.en) === qNorm || slug(s.en) === qSlug)) return true;
      return false;
    });
    if (found) return found;

    const magApi = getSpells();
    if (magApi && typeof magApi.findSpellByName === "function") return magApi.findSpellByName(raw);
    return null;
  }

  function canonicalizeSpellRef(ref, allSpells) {
    const raw = extractRefString(ref);
    if (!raw) return "";
    const def = findSpellDefByNameOrKey(raw, allSpells);
    return def ? getSpellKey(def) : raw;
  }

  function mergeCanonicalLists(lists, allSpells) {
    const out = [];
    const seen = new Set();
    (lists || []).forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item) => {
        const key = canonicalizeSpellRef(item, allSpells);
        if (key && !seen.has(key)) {
          seen.add(key);
          out.push(key);
        }
      });
    });
    return out;
  }

  /* --------------------------------------------------------------------------
     2. NORMALIZAÇÃO BIDIRECIONAL & FAVORITOS EM MAGIAS (LOTE 4)
     -------------------------------------------------------------------------- */
  function ensureSpellsState(prof) {
    if (!prof.spells || typeof prof.spells !== "object") prof.spells = {};
    const sp = prof.spells;
    if (!sp.byClass || typeof sp.byClass !== "object") sp.byClass = {};
    if (!sp.slotsSpent || typeof sp.slotsSpent !== "object") sp.slotsSpent = {};
    if (!Array.isArray(sp.slotsUsed) || sp.slotsUsed.length !== 9) {
      sp.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    }
    for (let c = 1; c <= 9; c++) {
      if (sp.slotsSpent[c] == null && Number(sp.slotsUsed[c - 1]) > 0) {
        sp.slotsSpent[c] = Number(sp.slotsUsed[c - 1]) || 0;
      }
    }
    if (sp.pactSpent == null && Number(sp.pactSlotsUsed) > 0) {
      sp.pactSpent = Number(sp.pactSlotsUsed) || 0;
    }
    if (!sp.innateSpent || typeof sp.innateSpent !== "object") sp.innateSpent = {};
    if (sp.innateUsesSpent && typeof sp.innateUsesSpent === "object") {
      Object.keys(sp.innateUsesSpent).forEach((k) => {
        if (sp.innateSpent[k] == null) sp.innateSpent[k] = Number(sp.innateUsesSpent[k]) || 0;
      });
    }
    if (!Array.isArray(sp.extraAlwaysPrepared)) sp.extraAlwaysPrepared = [];
    if (!Array.isArray(sp.metamagicIds)) sp.metamagicIds = [];
    if (!Array.isArray(sp.invocationIds)) sp.invocationIds = [];
    if (!Array.isArray(sp.cantripIds)) sp.cantripIds = [];
    if (!Array.isArray(sp.preparedIds)) sp.preparedIds = [];
    if (!Array.isArray(sp.spellbookIds)) sp.spellbookIds = [];
    if (!Array.isArray(sp.favoriteIds)) sp.favoriteIds = [];
    return sp;
  }

  function isFavoriteSpell(prof, spellKey) {
    const sp = ensureSpellsState(prof);
    return Boolean(spellKey && sp.favoriteIds.includes(spellKey));
  }

  function toggleFavoriteSpell(prof, spellKey) {
    const sp = ensureSpellsState(prof);
    if (!spellKey) return false;
    const idx = sp.favoriteIds.indexOf(spellKey);
    if (idx >= 0) {
      sp.favoriteIds.splice(idx, 1);
      return false;
    }
    sp.favoriteIds.push(spellKey);
    return true;
  }

  function getSubclassAlwaysPreparedKeys(caster, allSpells) {
    if (!caster || !caster.subclass || !caster.def || !caster.def.subclassAlwaysPrepared) return [];
    const map = caster.def.subclassAlwaysPrepared;
    const subKey = Object.keys(map).find((k) => norm(k) === norm(caster.subclass));
    if (!subKey || !map[subKey]) return [];
    const byLvl = map[subKey];
    const names = [];
    Object.keys(byLvl).forEach((lvlStr) => {
      if (Number(lvlStr) <= caster.level && Array.isArray(byLvl[lvlStr])) {
        names.push(...byLvl[lvlStr]);
      }
    });
    return mergeCanonicalLists([names], allSpells);
  }

  function ensureClassSpellBucket(prof, classId, allSpells, castersCount, casterObj) {
    const sp = ensureSpellsState(prof);
    const catalog = allSpells || getAllSpellsCatalog();

    let targetKey = classId;
    if (!sp.byClass[targetKey]) {
      const altKey = Object.keys(sp.byClass).find((k) => norm(k) === norm(classId));
      if (altKey) {
        sp.byClass[classId] = sp.byClass[altKey];
        if (altKey !== classId) delete sp.byClass[altKey];
      } else {
        sp.byClass[classId] = {
          cantrips: [], cantripIds: [],
          prepared: [], preparedIds: [],
          spellbook: [], spellbookIds: [],
          alwaysPrepared: [], alwaysPreparedIds: []
        };
      }
    }

    const b = sp.byClass[classId];

    let cantrips = mergeCanonicalLists([b.cantrips, b.cantripIds], catalog);
    let prepared = mergeCanonicalLists([b.prepared, b.preparedIds], catalog);
    let spellbook = mergeCanonicalLists([b.spellbook, b.spellbookIds], catalog);
    let alwaysPrepared = mergeCanonicalLists([
      b.alwaysPrepared,
      b.alwaysPreparedIds,
      casterObj ? getSubclassAlwaysPreparedKeys(casterObj, catalog) : []
    ], catalog);

    const hasAnyOtherBucketSpells = Object.keys(sp.byClass).some((cid) => {
      if (cid === classId) return false;
      const ob = sp.byClass[cid];
      return ob && (
        (ob.cantrips && ob.cantrips.length) || (ob.cantripIds && ob.cantripIds.length) ||
        (ob.prepared && ob.prepared.length) || (ob.preparedIds && ob.preparedIds.length) ||
        (ob.spellbook && ob.spellbook.length) || (ob.spellbookIds && ob.spellbookIds.length)
      );
    });

    const singleCaster = (castersCount || 1) <= 1 || !hasAnyOtherBucketSpells;
    const filterRootList = (arr, onlyCircleZero) => {
      const merged = mergeCanonicalLists([arr], catalog);
      return merged.filter((key) => {
        const def = findSpellDefByNameOrKey(key, catalog);
        if (def) {
          const l = getSpellLevel(def);
          if (onlyCircleZero && l !== 0) return false;
          if (!onlyCircleZero && l === 0) return false;
          if (!singleCaster && !spellBelongsToClass(def, classId)) return false;
        }
        return true;
      });
    };

    if (!cantrips.length && sp.cantripIds.length) {
      cantrips = filterRootList(sp.cantripIds, true);
    }
    if (!prepared.length && sp.preparedIds.length) {
      const extraSet = new Set(mergeCanonicalLists([sp.extraAlwaysPrepared], catalog));
      prepared = filterRootList(sp.preparedIds, false).filter((k) => !extraSet.has(k));
    }
    if (!spellbook.length && sp.spellbookIds.length) {
      spellbook = filterRootList(sp.spellbookIds, false);
    }

    if (classId === "mago" && prepared.length) {
      spellbook = mergeCanonicalLists([spellbook, prepared], catalog);
    }

    b.cantrips = cantrips;
    b.cantripIds = cantrips.slice();
    b.prepared = prepared;
    b.preparedIds = prepared.slice();
    b.spellbook = spellbook;
    b.spellbookIds = spellbook.slice();
    b.alwaysPrepared = alwaysPrepared;
    b.alwaysPreparedIds = alwaysPrepared.slice();

    return b;
  }

  function syncFlatSpellIndex(prof) {
    const sp = ensureSpellsState(prof);
    const cantSet = new Set();
    const prepSet = new Set();
    const bookSet = new Set();

    Object.keys(sp.byClass || {}).forEach((cid) => {
      const b = sp.byClass[cid];
      if (!b) return;
      b.cantripIds = Array.isArray(b.cantrips) ? b.cantrips.slice() : [];
      b.preparedIds = Array.isArray(b.prepared) ? b.prepared.slice() : [];
      b.spellbookIds = Array.isArray(b.spellbook) ? b.spellbook.slice() : [];
      b.alwaysPreparedIds = Array.isArray(b.alwaysPrepared) ? b.alwaysPrepared.slice() : [];

      b.cantripIds.forEach((k) => cantSet.add(k));
      b.preparedIds.forEach((k) => prepSet.add(k));
      b.alwaysPreparedIds.forEach((k) => prepSet.add(k));
      b.spellbookIds.forEach((k) => bookSet.add(k));
    });
    (sp.extraAlwaysPrepared || []).forEach((k) => prepSet.add(k));

    sp.cantripIds = Array.from(cantSet);
    sp.preparedIds = Array.from(prepSet);
    sp.spellbookIds = Array.from(bookSet);

    for (let c = 1; c <= 9; c++) {
      sp.slotsUsed[c - 1] = Math.max(0, Number(sp.slotsSpent[c]) || 0);
    }
    sp.pactSlotsUsed = Math.max(0, Number(sp.pactSpent) || 0);
    sp.innateUsesSpent = Object.assign({}, sp.innateSpent);
  }

  /* --------------------------------------------------------------------------
     3. LIMITES, ESPAÇOS & MAGIAS INATAS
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
        subNorm.includes("cavaleiro arcano") || subNorm.includes("cavaleiro mistico") || subNorm.includes("trapaceiro arcano")
      );
      if (cType !== "none" || isThirdSub) {
        casters.push({
          classId: def.id,
          name: def.name,
          level: Number(entry.level) || 1,
          subclass: entry.subclass || "",
          casterType: isThirdSub ? "third" : cType,
          spellAttr: def.spellAttr || "INT",
          usesSpellbook: def.id === "mago",
          def
        });
      }
    });

    return casters;
  }

  function getMaxPossibleCircle(casterType) {
    if (casterType === "full") return 9;
    if (casterType === "half" || casterType === "pact") return 5;
    if (casterType === "third") return 4;
    return 1;
  }

  function getMinClassLevelForCircle(casterType, circle) {
    const c = Math.max(1, Number(circle) || 1);
    if (casterType === "full" || casterType === "pact") return Math.max(1, c * 2 - 1);
    if (casterType === "half") return c === 1 ? 1 : (c - 1) * 4 + 1;
    if (casterType === "third") return c === 1 ? 3 : (c === 2 ? 7 : (c === 3 ? 13 : 19));
    return 1;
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
      maxPrepared = Math.min(25, Math.max(2, lvl + Math.max(1, mod) + 2));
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

  function spellBelongsToClass(sp, classId) {
    if (!sp || !classId) return false;
    const list = Array.isArray(sp.cls) ? sp.cls : (Array.isArray(sp.classes) ? sp.classes : []);
    if (!list.length) return true;
    const id = norm(classId);
    const aliasMap = {
      martir: ["clerigo", "paladino"],
      xama: ["druida", "bruxo"],
      shinobi: ["mago", "patrulheiro"]
    };
    if (list.some((c) => norm(c) === id)) return true;
    if (aliasMap[id]) return list.some((c) => aliasMap[id].includes(norm(c)));
    return false;
  }

  function getSpeciesInnateSpells(prof, totalLvl) {
    const spApi = getSpecies();
    const ch = prof && prof.character;
    if (!spApi || !ch || typeof spApi.getInnateSpellsForLevel !== "function") return [];
    return spApi.getInnateSpellsForLevel(ch.speciesId, ch.subraceId, totalLvl) || [];
  }

  function getSpellGrantingFeats(prof) {
    const feats = (prof && prof.character && Array.isArray(prof.character.feats)) ? prof.character.feats : [];
    const fApi = getFeats();
    const out = [];
    feats.forEach((f) => {
      const id = norm(typeof f === "string" ? f : (f && (f.id || f.name)));
      const def = fApi && typeof fApi.getById === "function" ? fApi.getById(id) : null;
      const isGrant = SPELL_GRANTING_FEAT_IDS.some((k) => id.includes(k)) ||
        Boolean(def && def.mechanical && def.mechanical.grantsSpellcasting);
      if (isGrant) {
        out.push({
          id: def ? def.id : id,
          name: (def && def.name) || (typeof f === "string" ? f : f.name) || id,
          summary: (def && def.summary) || ""
        });
      }
    });
    return out;
  }

  function makeFallbackSpellObj(key, levelGuess) {
    return {
      id: key,
      n: String(key).replace(/_/g, " "),
      l: Number(levelGuess) || 0,
      s: "Magia",
      t: "1 Ação",
      r: "—",
      d: "Instantânea",
      desc: "Magia registrada no grimório do personagem."
    };
  }

  /* --------------------------------------------------------------------------
     4. CONJURAÇÃO UNIFICADA, CÍRCULO SUPERIOR, RITUAL & CONCENTRAÇÃO (LOTE 4)
     -------------------------------------------------------------------------- */
  function triggerQuickConcentrationCheck(prof, onDone) {
    const dmgApi = getDamage();
    if (dmgApi && typeof dmgApi.rollConcentrationSave === "function") {
      dmgApi.rollConcentrationSave(prof, 10);
      if (typeof onDone === "function") onDone();
      return;
    }

    const st = getStore();
    const dice = getDice();
    const finals = getEffectiveAttrs(prof);
    const bp = st ? st.getBP(getTotalLevel(prof)) : 2;
    const ch = prof.character || {};
    const isProfCon = Array.isArray(ch.saveProfs) && ch.saveProfs.includes("CON");
    const exhPen = Math.max(0, Math.min(6, Number(ch.exhaustion) || 0)) * -2;
    const bonus = getMod(finals.CON) + (isProfCon ? bp : 0) + exhPen;
    const r = rollDie(20);
    const total = r + bonus;
    const passed = total >= 10;
    const spellName = (prof.spells && prof.spells.concentration) || "Magia";

    if (!passed && prof.spells) {
      prof.spells.concentration = null;
      if (st) st.save("spells:conc-failed");
    }
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll({
        label: `Concentração (${spellName}) • CD 10`,
        source: "Grimório",
        expression: `1d20${fmtMod(bonus)}`,
        total,
        breakdown: `[${r}] ${fmtMod(bonus)} • ${passed ? "Mantida!" : "Perdida!"}`
      });
    }
    playSfx(passed ? "unlock" : "jam");
    toast(
      passed
        ? `🧠 <strong>Concentração mantida</strong> em ${esc(spellName)}! TR CON <strong>${total}</strong> vs CD 10`
        : `💥 <strong>Concentração perdida</strong> em ${esc(spellName)}! TR CON <strong>${total}</strong> vs CD 10`,
      4500
    );
    if (typeof onDone === "function") onDone();
  }

  function performSpellCast(prof, spellDef, cfg) {
    const st = getStore();
    const dice = getDice();
    const spState = ensureSpellsState(prof);
    const o = cfg || {};
    const spellName = (spellDef && (spellDef.n || spellDef.name)) || o.fallbackName || "Magia";
    const baseLvl = o.circle != null ? Number(o.circle) : getSpellLevel(spellDef);
    const castCircle = Math.max(baseLvl, Number(o.castCircle) || baseLvl);
    const isUpcast = baseLvl > 0 && castCircle > baseLvl;
    const spellDC = Number(o.spellDC) || 10;
    const spellAtk = Number(o.spellAtk) || 2;
    const spellMod = Number(o.spellMod) || 0;
    const critMin = Number(o.critMin) || 20;

    let slotMsg = o.slotLabel || (baseLvl === 0 ? "Truque (0 espaços)" : "Conjuração Livre");
    if (o.asRitual) {
      slotMsg = "📖 Ritual (+10 min • 0 espaços)";
    } else if (o.consumeInnateKey) {
      spState.innateSpent[o.consumeInnateKey] = (Number(spState.innateSpent[o.consumeInnateKey]) || 0) + 1;
    } else if (o.slotsInfo && baseLvl > 0 && !o.skipSlot) {
      if (o.usePact) {
        const pMax = o.slotsInfo.pact.slots || 0;
        const pSpent = Number(spState.pactSpent) || 0;
        if (pMax > pSpent && o.slotsInfo.pact.circle >= baseLvl) {
          spState.pactSpent = pSpent + 1;
          slotMsg = `Magia de Pacto (${o.slotsInfo.pact.circle}º Círculo${o.slotsInfo.pact.circle > baseLvl ? " • Superior" : ""})`;
        } else {
          slotMsg = "Sem espaço de Pacto (Conjuração Livre)";
        }
      } else {
        const maxStd = o.slotsInfo.standard[castCircle - 1] || 0;
        const spentStd = Number(spState.slotsSpent[castCircle]) || 0;
        if (maxStd > spentStd) {
          spState.slotsSpent[castCircle] = spentStd + 1;
          slotMsg = isUpcast
            ? `Espaço de ${castCircle}º Círculo (Superior • base ${baseLvl}º)`
            : `Espaço de ${castCircle}º Círculo`;
        } else if (o.slotsInfo.pact.slots > (Number(spState.pactSpent) || 0) && o.slotsInfo.pact.circle >= baseLvl) {
          spState.pactSpent = (Number(spState.pactSpent) || 0) + 1;
          slotMsg = `Magia de Pacto (${o.slotsInfo.pact.circle}º Círculo)`;
        } else {
          slotMsg = "Sem espaço disponível (Conjuração Livre/Ritual)";
        }
      }
    }

    const prevConc = spState.concentration;
    if (spellDef && spellDef.conc) spState.concentration = spellName;

    const extraRolls = [];
    const plainRolls = [slotMsg];
    let isCrit = false;
    let isFumble = false;
    let headlineTotal = baseLvl === 0 ? "Truque" : `${castCircle}º`;

    if (prevConc && spellDef && spellDef.conc && norm(prevConc) !== norm(spellName)) {
      extraRolls.push(`Encerrou Conc. anterior (${esc(prevConc)})`);
    }

    if (spellDef && spellDef.atk) {
      const r = rollDie(20);
      isCrit = r >= critMin;
      isFumble = r === 1;
      headlineTotal = r + spellAtk;
      extraRolls.push(`Ataque: <strong>${r + spellAtk}</strong> (d20=${r}${isCrit ? " 🌟CRÍTICO!" : ""})`);
      plainRolls.push(`Ataque ${r + spellAtk} (d20=${r}${fmtMod(spellAtk)})`);
    }
    if (spellDef && spellDef.save) {
      extraRolls.push(`TR ${spellDef.save} <strong>CD ${spellDC}</strong>`);
      plainRolls.push(`TR ${spellDef.save} CD ${spellDC}`);
      if (headlineTotal === "Truque" || headlineTotal === `${castCircle}º`) headlineTotal = `CD ${spellDC}`;
    }
    if (spellDef && spellDef.dmg) {
      const dr = rollFormula(spellDef.dmg, isCrit);
      if (dr) {
        extraRolls.push(`Dano base: <strong>${dr.total} ${esc(spellDef.dmgType || "")}</strong> [${dr.details}]`);
        plainRolls.push(`Dano ${dr.total} ${spellDef.dmgType || ""} [${dr.details}]`);
        if (typeof headlineTotal !== "number") headlineTotal = dr.total;
      }
    }
    if (spellDef && spellDef.heal) {
      const hr = rollFormula(spellDef.heal, false);
      if (hr) {
        const healTot = hr.total + spellMod;
        extraRolls.push(`Cura base: <strong>+${healTot} PV</strong> [${hr.details}${fmtMod(spellMod)}]`);
        plainRolls.push(`Cura +${healTot} PV [${hr.details}${fmtMod(spellMod)}]`);
        if (typeof headlineTotal !== "number") headlineTotal = `+${healTot}`;
      }
    }
    if (isUpcast && spellDef && spellDef.up) {
      extraRolls.push(`📈 <em>Superior (${castCircle}º):</em> ${esc(spellDef.up)}`);
    }

    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll({
        label: `Magia: ${spellName}${isUpcast ? ` (${castCircle}º)` : (o.asRitual ? " [Ritual]" : "")}`,
        source: "Grimório",
        expression: (spellDef && (spellDef.dmg || spellDef.heal)) || (baseLvl === 0 ? "Truque" : `${castCircle}º Círc.`),
        total: headlineTotal,
        breakdown: plainRolls.join(" • "),
        isCrit,
        isFumble,
        damageType: (spellDef && spellDef.dmgType) || "energia"
      });
    }

    playSfx(isCrit ? "crit" : "focus");
    const logLine = `🔮 <strong>${esc(spellName)}</strong> (${esc(slotMsg)})${extraRolls.length ? ` • ${extraRolls.join(" • ")}` : ""}`;
    castLogs.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html: logLine,
      cls: "log-hit"
    });
    if (castLogs.length > 25) castLogs.length = 25;
    toast(logLine, 4500);

    if (isCrit && st && st.isRuleEnabled("optCriticosBrutais")) {
      const dmgKey = (spellDef && spellDef.dmgType) || "energia";
      if (dice && typeof dice.openBrutalCritModal === "function") {
        dice.openBrutalCritModal(dmgKey, spellName);
      } else if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openBrutalCritModal === "function") {
        global.LIVRO_ALMA_STATUS.openBrutalCritModal(dmgKey, spellName);
      }
    }
  }

  /**
   * Modal de Conjuração Inteligente (Lote 4):
   * Truques (nível 0) sem conflito de Concentração conjuram imediatamente;
   * Magias de 1º+ círculo ou com troca de Concentração abrem o seletor rápido.
   */
  function openCastSpellModal(prof, spellDef, cfg) {
    const sh = getShell();
    const spState = ensureSpellsState(prof);
    const o = cfg || {};
    const baseLvl = getSpellLevel(spellDef);
    const spellName = (spellDef && (spellDef.n || spellDef.name)) || o.fallbackName || "Magia";
    const willSwapConc = Boolean(spellDef && spellDef.conc && spState.concentration && norm(spState.concentration) !== norm(spellName));

    const finish = (castOpts) => {
      performSpellCast(prof, spellDef, Object.assign({}, o, castOpts));
      if (typeof o.onComplete === "function") o.onComplete();
    };

    if ((baseLvl === 0 && !willSwapConc) || !sh || typeof sh.openDialog !== "function") {
      finish({ castCircle: baseLvl });
      return;
    }

    const slotsInfo = o.slotsInfo || { standard: [0,0,0,0,0,0,0,0,0], pact: { slots: 0, circle: 1 } };
    const stdOptions = [];
    for (let c = Math.max(1, baseLvl); c <= 9; c++) {
      const max = slotsInfo.standard[c - 1] || 0;
      if (max <= 0) continue;
      const spent = Math.max(0, Math.min(max, Number(spState.slotsSpent[c]) || 0));
      const avail = max - spent;
      stdOptions.push({ circle: c, avail, max, isUpcast: c > baseLvl });
    }

    const pactMax = (slotsInfo.pact && slotsInfo.pact.slots) || 0;
    const pactCircle = (slotsInfo.pact && slotsInfo.pact.circle) || 1;
    const pactAvail = Math.max(0, pactMax - (Number(spState.pactSpent) || 0));
    const canUsePact = baseLvl > 0 && pactMax > 0 && pactCircle >= baseLvl;
    const isRitual = Boolean(spellDef && spellDef.rit);

    const body = sh.openDialog(`⚡ Conjurar — ${spellName}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.55rem;">
        <div class="tag-list">
          <span class="badge ${baseLvl === 0 ? "badge-emerald" : "badge-arcane"}">${baseLvl === 0 ? "Truque (0)" : `${baseLvl}º Círculo`}</span>
          ${spellDef && spellDef.s ? `<span class="tag-chip">${esc(spellDef.s)}</span>` : ""}
          ${spellDef && spellDef.t ? `<span class="tag-chip">⏱️ ${esc(spellDef.t)}</span>` : ""}
          ${spellDef && spellDef.r ? `<span class="tag-chip">📏 ${esc(spellDef.r)}</span>` : ""}
          ${spellDef && spellDef.conc ? `<span class="badge badge-gold">🧠 Concentração</span>` : ""}
          ${isRitual ? `<span class="badge badge-steel">📖 Ritual</span>` : ""}
        </div>

        ${willSwapConc ? `
          <div class="lock-notice" style="font-size:0.81rem;">
            ⚠️ <strong>Atenção à Concentração:</strong> você já está mantendo <strong>${esc(spState.concentration)}</strong>. Conjurar <strong>${esc(spellName)}</strong> encerrará a concentração anterior!
          </div>` : ""}

        ${spellDef && spellDef.up ? `
          <div class="feature-card" style="border-left-color:var(--gold); font-size:0.79rem;">
            <strong>📈 Em círculos superiores:</strong> ${esc(spellDef.up)}
          </div>` : ""}

        ${baseLvl === 0 ? `
          <div class="inline-controls" style="justify-content:flex-end;">
            <button type="button" id="btn-cm-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-cm-cantrip" class="btn btn-wax">⚡ Confirmar Truque (Trocar Conc.)</button>
          </div>` : `
          <div class="parchment-box">
            <div class="mini-label" style="margin-bottom:0.35rem;">Escolha o Espaço ou Modo de Conjuração:</div>
            <div style="display:flex; flex-direction:column; gap:0.35rem;">
              ${stdOptions.map((opt) => `
                <button type="button" class="vault-item" style="cursor:pointer; margin:0; text-align:left; ${opt.avail <= 0 ? "opacity:0.55;" : ""}" data-cm-circle="${opt.circle}" ${opt.avail <= 0 ? "disabled" : ""}>
                  <span>
                    <strong>🔮 ${opt.circle}º Círculo</strong>
                    ${opt.isUpcast ? `<span class="badge badge-gold" style="margin-left:0.25rem;">Superior (+${opt.circle - baseLvl})</span>` : `<span class="badge badge-arcane" style="margin-left:0.25rem;">Base</span>`}
                  </span>
                  <span class="badge ${opt.avail > 0 ? "badge-emerald" : "badge-ink"}">${opt.avail}/${opt.max} disp.</span>
                </button>`).join("")}

              ${canUsePact ? `
                <button type="button" class="vault-item" style="cursor:pointer; margin:0; text-align:left; border-color:var(--arcane); ${pactAvail <= 0 ? "opacity:0.55;" : ""}" id="btn-cm-pact" ${pactAvail <= 0 ? "disabled" : ""}>
                  <span><strong>✨ Magia de Pacto (${pactCircle}º Círculo)</strong> <small class="muted-note">• Recarrega em Descanso Curto</small></span>
                  <span class="badge ${pactAvail > 0 ? "badge-gold" : "badge-ink"}">${pactAvail}/${pactMax} disp.</span>
                </button>` : ""}

              ${isRitual ? `
                <button type="button" class="vault-item" style="cursor:pointer; margin:0; text-align:left; border-color:var(--steel);" id="btn-cm-ritual">
                  <span><strong>📖 Conjurar como Ritual</strong> <small class="muted-note">• +10 minutos • 0 espaços gastos</small></span>
                  <span class="badge badge-steel">Grátis</span>
                </button>` : ""}

              <button type="button" class="vault-item" style="cursor:pointer; margin:0; text-align:left;" id="btn-cm-free">
                <span><strong>✨ Conjuração Livre</strong> <small class="muted-note">• Pergaminho, item mágico ou habilidade (0 espaços)</small></span>
                <span class="badge badge-ink">Sem Slot</span>
              </button>
            </div>
          </div>
          <div style="text-align:right;">
            <button type="button" id="btn-cm-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          </div>`}
      </div>
    `, "modal-sm");

    if (!body) return;

    const btnCancel = body.querySelector("#btn-cm-cancel");
    if (btnCancel) btnCancel.onclick = () => sh.closeDialog();

    const btnCantrip = body.querySelector("#btn-cm-cantrip");
    if (btnCantrip) {
      btnCantrip.onclick = () => {
        sh.closeDialog();
        finish({ castCircle: 0 });
      };
    }

    body.querySelectorAll("[data-cm-circle]").forEach((btn) => {
      btn.onclick = () => {
        const chosen = parseInt(btn.dataset.cmCircle, 10) || baseLvl;
        sh.closeDialog();
        finish({ castCircle: chosen, usePact: false, asRitual: false, skipSlot: false });
      };
    });

    const btnPact = body.querySelector("#btn-cm-pact");
    if (btnPact) {
      btnPact.onclick = () => {
        sh.closeDialog();
        finish({ castCircle: pactCircle, usePact: true, asRitual: false, skipSlot: false });
      };
    }

    const btnRit = body.querySelector("#btn-cm-ritual");
    if (btnRit) {
      btnRit.onclick = () => {
        sh.closeDialog();
        finish({ castCircle: baseLvl, asRitual: true, skipSlot: true });
      };
    }

    const btnFree = body.querySelector("#btn-cm-free");
    if (btnFree) {
      btnFree.onclick = () => {
        sh.closeDialog();
        finish({ castCircle: baseLvl, skipSlot: true, slotLabel: "Conjuração Livre (0 espaços)" });
      };
    }
  }

  /* --------------------------------------------------------------------------
     5. CARDS RICOS PARA A JANELA FLUTUANTE DA ÁRVORE SVG (MAGIA & CÍRCULO)
     -------------------------------------------------------------------------- */
  function renderPopoverSpellCard(node, spellDC, spellAtk, prof) {
    const s = node.spellDef || {};
    const lvl = Number(node.circle != null ? node.circle : getSpellLevel(s)) || 0;
    const spKey = getSpellKey(s);
    const isFav = Boolean(prof && spKey && isFavoriteSpell(prof, spKey));
    const isLocked = node.status === "future";
    const statusBadge = node.status === "reached"
      ? { cls: "badge-emerald", text: node.statusLabel || (lvl === 0 ? "✓ Aprendido" : "✓ Preparada") }
      : (node.status === "draft"
          ? { cls: "badge-steel", text: "📚 No Livro" }
          : (node.status === "pending"
              ? { cls: "badge-gold", text: node.statusLabel || "Recarregar" }
              : { cls: "badge-ink", text: node.statusLabel || "🔒 Bloqueada / Catálogo" }));

    return `
      <div class="parchment-box st-inspector-card" style="border-left:4px solid ${isLocked ? "#64748b" : (isFav ? "var(--gold)" : (lvl === 0 ? "var(--emerald)" : "var(--arcane)"))};">
        <div class="spell-card-head" style="margin-bottom:0.3rem;">
          <div class="inline-controls" style="gap:0.3rem;">
            ${spKey ? `<button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.34rem; min-height:28px;" data-fav-spell="${esc(spKey)}" title="${isFav ? "Remover dos Favoritos" : "Favoritar magia"}">${isFav ? "⭐" : "☆"}</button>` : ""}
            <div>
              <h3 style="font-size:0.98rem;">${esc(node.icon || "🔮")} ${esc(node.title)}</h3>
              <div class="muted-note" style="font-size:0.76rem;">${esc(node.subtitle || "")}</div>
            </div>
          </div>
          <span class="badge ${statusBadge.cls}">${esc(statusBadge.text)}</span>
        </div>

        <div class="tag-list" style="margin-bottom:0.4rem;">
          <span class="badge ${lvl === 0 ? "badge-emerald" : "badge-arcane"}">${lvl === 0 ? "Truque (0)" : `${lvl}º Círculo`}</span>
          ${s.s || s.school ? `<span class="tag-chip">${esc(s.s || s.school)}</span>` : ""}
          ${s.t ? `<span class="tag-chip">⏱️ ${esc(s.t)}</span>` : ""}
          ${s.r ? `<span class="tag-chip">📏 ${esc(s.r)}</span>` : ""}
          ${s.d ? `<span class="tag-chip">⏳ ${esc(s.d)}</span>` : ""}
          ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
          ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
        </div>

        ${(s.atk || s.save || s.dmg || s.heal) ? `
          <div class="tag-list" style="margin-bottom:0.4rem;">
            ${s.atk ? `<span class="badge badge-wax">⚡ Ataque ${fmtMod(spellAtk)}</span>` : ""}
            ${s.save ? `<span class="badge badge-wax">🎯 TR ${esc(s.save)} CD ${spellDC}</span>` : ""}
            ${s.dmg ? `<span class="badge badge-gold">💥 ${esc(s.dmg)} ${esc(s.dmgType || "")}</span>` : ""}
            ${s.heal ? `<span class="badge badge-emerald">💚 Cura ${esc(s.heal)}</span>` : ""}
          </div>` : ""}

        <p style="font-size:0.81rem; margin:0.2rem 0 0.35rem; line-height:1.45;">${esc(s.desc || node.desc || "Magia do compêndio.")}</p>

        ${s.up ? `<div class="muted-note" style="font-size:0.75rem; margin-bottom:0.2rem;"><strong>Em círculos superiores:</strong> ${esc(s.up)}</div>` : ""}
        ${s.mat ? `<div class="muted-note" style="font-size:0.74rem; margin-bottom:0.25rem;"><strong>Componentes Materiais:</strong> ${esc(s.mat)}</div>` : ""}

        ${node.actionsHtml ? `
          <div class="inline-controls wrap" style="margin-top:0.5rem; padding-top:0.42rem; border-top:1px dashed var(--border); justify-content:flex-end;">
            ${node.actionsHtml}
          </div>` : ""}
      </div>`;
  }

  function renderPopoverCircleCard(node, prof) {
    const owned = Array.isArray(node.circleSpells) ? node.circleSpells : [];
    const isLocked = node.status === "future";

    return `
      <div class="parchment-box st-inspector-card">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${esc(node.icon)} ${esc(node.title)}</h3>
            <div class="muted-note" style="font-size:0.77rem;">${esc(node.subtitle || "")}</div>
          </div>
          <span class="badge ${isLocked ? "badge-ink" : "badge-arcane"}">${esc(node.badge || "")}</span>
        </div>

        ${node.desc ? `<p style="font-size:0.8rem; margin:0 0 0.45rem;">${esc(node.desc)}</p>` : ""}

        ${node.actionsHtml ? `
          <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
            ${node.actionsHtml}
          </div>` : ""}

        ${!isLocked ? `
          <div class="mini-label" style="margin-bottom:0.3rem;">📖 Aprendidas / Preparadas neste Nível (${owned.length})</div>
          ${owned.length ? `
            <div style="display:flex; flex-direction:column; gap:0.35rem;">
              ${owned.map((item) => {
                const s = item.def || {};
                const fav = Boolean(prof && isFavoriteSpell(prof, item.key));
                return `
                  <div class="feature-card" style="padding:0.45rem 0.55rem; border-left-color:${fav ? "var(--gold)" : (item.isPrep ? "var(--arcane)" : "var(--steel)")};">
                    <div class="spell-card-head">
                      <strong style="font-size:0.84rem;">${fav ? "⭐ " : ""}${item.isPrep ? "🔮" : "📚"} ${esc(s.n || s.name || item.key)}</strong>
                      <div class="inline-controls">
                        <button type="button" class="btn btn-ink btn-sm" data-open-spell-node="${esc(item.nodeId)}" title="Abrir card completo da magia">Card</button>
                        ${item.isPrep ? `<button type="button" class="btn btn-wax btn-sm" data-cast-spell="${esc(item.key)}">⚡</button>` : ""}
                      </div>
                    </div>
                    <div class="muted-note" style="font-size:0.73rem;">${esc(s.s || "")} • ${esc(s.t || "1 Ação")} • ${esc(s.r || "—")}${s.conc ? " • Conc." : ""}${s.rit ? " • Ritual" : ""}</div>
                  </div>`;
              }).join("")}
            </div>` : `<div class="muted-note" style="font-size:0.78rem;">Nenhuma magia preparada neste nível ainda. Ative <strong>📚 + Catálogo</strong> no topo do mapa para escolher.</div>`}
        ` : ""}
      </div>`;
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     6. EXPERIÊNCIA SVG — ÁRVORE ARCANA POR NÍVEL + CARDS FLUTUANTES
     -------------------------------------------------------------------------- */
  function renderGrimorioSvgExperience(prof, container, ctx) {
    const svgEngine = getSvgTree();
    const st = getStore();
    const sh = getShell();
    const spState = ensureSpellsState(prof);
    const {
      casters, activeCaster, bucket, limits, slotsInfo, classSpells,
      allSpells, racialSpells, titleBon, spellDC, spellAtk, spellMod,
      racialDC, racialAtk, racialMod, gmMode
    } = ctx;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (from, to, bough, state, curve) => {
      edges.push({ fromId: from.id, toId: to.id, bough, state, curve: curve || "organic" });
    };

    const hasCaster = Boolean(activeCaster);
    const titleInnates = titleBon.innateSpells || [];
    const extraKeys = spState.extraAlwaysPrepared || [];
    const innateCount = racialSpells.length + extraKeys.length + titleInnates.length;

    const maxClassCircle = hasCaster ? getMaxPossibleCircle(activeCaster.casterType) : 1;
    const circlesToRender = hasCaster
      ? (ui.svgShowLocked ? maxClassCircle : Math.max(1, limits.maxCircle))
      : 1;

    // Resolve todos os truques aprendidos diretamente do bucket
    let ownedCantrips = [];
    if (hasCaster) {
      if (titleBon.knowsAllCantrips) {
        ownedCantrips = classSpells.filter((s) => getSpellLevel(s) === 0);
      } else {
        ownedCantrips = (bucket.cantrips || []).map((key) => findSpellDefByNameOrKey(key, allSpells) || makeFallbackSpellObj(key, 0));
      }
      ownedCantrips.sort((a, b) => {
        const fa = isFavoriteSpell(prof, getSpellKey(a)) ? 1 : 0;
        const fb = isFavoriteSpell(prof, getSpellKey(b)) ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return String(a.n || a.name || "").localeCompare(String(b.n || b.name || ""), "pt-BR");
      });
    }
    const ownedCantripKeys = new Set(ownedCantrips.map((s) => getSpellKey(s)));

    // Resolve todas as magias preparadas / sempre preparadas / do Livro por círculo (1..9)
    const ownedByCircle = {};
    if (hasCaster) {
      const alwaysSet = new Set(bucket.alwaysPrepared || []);
      const prepSet = new Set([...(bucket.prepared || []), ...alwaysSet]);
      const bookSet = new Set(activeCaster.usesSpellbook ? (bucket.spellbook || []) : []);
      const unionKeys = Array.from(new Set([...prepSet, ...bookSet]));

      unionKeys.forEach((key) => {
        const def = findSpellDefByNameOrKey(key, allSpells) || makeFallbackSpellObj(key, 1);
        const c = getSpellLevel(def);
        if (c === 0) {
          if (!ownedCantripKeys.has(getSpellKey(def))) {
            ownedCantripKeys.add(getSpellKey(def));
            ownedCantrips.push(def);
          }
          return;
        }
        if (!ownedByCircle[c]) ownedByCircle[c] = [];
        ownedByCircle[c].push({
          key: getSpellKey(def),
          def,
          isPrep: prepSet.has(key) || prepSet.has(getSpellKey(def)),
          isAlways: alwaysSet.has(key) || alwaysSet.has(getSpellKey(def)),
          inBook: bookSet.has(key) || bookSet.has(getSpellKey(def))
        });
      });
    }

    const totalPreparedResolved = Object.keys(ownedByCircle).reduce(
      (sum, c) => sum + ownedByCircle[c].filter((x) => x.isPrep).length, 0
    );

    const cantripRows = Math.ceil((ownedCantrips.length + (ui.svgShowCatalog ? 10 : 0)) / 2);
    const H = Math.max(1200, 340 + circlesToRender * 128, 430 + cantripRows * 92);
    const W = 1660;
    const rootY = H - 110;
    const boughBaseY = H - 245;

    const rootNode = addNode({
      id: "grim_root",
      x: 830,
      y: rootY,
      r: 30,
      bough: "root",
      alwaysVisible: true,
      status: "reached",
      icon: "🔮",
      badge: hasCaster ? `CD ${spellDC}` : `CD ${racialDC}`,
      shortLabel: hasCaster ? trunc(activeCaster.name, 14) : "Grimório",
      title: hasCaster ? `Núcleo Arcano — ${activeCaster.name} (Nv. ${activeCaster.level})` : "Núcleo Arcano — Conjuração Inata",
      subtitle: hasCaster
        ? `Atributo ${activeCaster.spellAttr} (${fmtMod(spellMod)}) • CD ${spellDC} • Ataque ${fmtMod(spellAtk)}`
        : `Atributo Racial (${fmtMod(racialMod)}) • CD ${racialDC} • Ataque ${fmtMod(racialAtk)}`,
      desc: spState.concentration
        ? `Concentração ativa em: ${spState.concentration}.`
        : "Clique em qualquer Círculo para ver os cards de suas magias naquele nível, ou clique direto em uma magia para abrir o card completo.",
      details: hasCaster
        ? [
            `Truques: ${titleBon.knowsAllCantrips ? "Todos" : `${ownedCantrips.length}/${limits.maxCantrips}`}`,
            `Preparadas: ${totalPreparedResolved}/${limits.maxPrepared}`,
            `Favoritas: ${spState.favoriteIds.length} magia(s)`,
            ...(activeCaster.usesSpellbook ? [`Livro de Magias: ${bucket.spellbook.length} copiadas`] : []),
            `Círculo Atual: ${limits.maxCircle}º (Máx. da Classe: ${maxClassCircle}º)`
          ]
        : [`Magias inatas, de talentos e títulos: ${innateCount}`],
      actionsHtml: spState.concentration
        ? `<button type="button" class="btn btn-arcane btn-sm" data-svg-roll-conc="1">🎲 TR CON (${esc(spState.concentration)})</button>
           <button type="button" class="btn btn-ink btn-sm" data-svg-drop-conc="1">✕ Encerrar Concentração</button>`
        : ""
    });

    const boughs = [];

    if (hasCaster) {
      const cantripCount = ownedCantrips.length;

      boughs.push({
        id: "cantrips",
        label: "Truques (0)",
        shortLabel: "Truques",
        icon: "✨",
        color: "#22d37a",
        glow: "#4ade80",
        dark: "#0a2a1a",
        text: "#042111",
        count: cantripCount,
        labelPos: { x: 375, y: H - 150 },
        focusCam: { x: 265, y: -140, scale: 1.42 }
      });

      boughs.push({
        id: "circles",
        label: `Círculos (1º–${circlesToRender}º)`,
        shortLabel: "Círculos",
        icon: "🔮",
        color: "#a855f7",
        glow: "#c084fc",
        dark: "#26103c",
        text: "#faf5ff",
        count: totalPreparedResolved,
        labelPos: { x: 830, y: H - 172 },
        focusCam: { x: -330, y: -150, scale: 1.35 }
      });

      boughs.push({
        id: "innate",
        label: "Inatas & Talentos",
        shortLabel: "Inatas",
        icon: "🧬",
        color: "#facc15",
        glow: "#fde047",
        dark: "#2a2008",
        text: "#1c1304",
        count: innateCount,
        labelPos: { x: 1285, y: H - 150 },
        focusCam: { x: -960, y: -140, scale: 1.42 }
      });

      const hasOptions = activeCaster.classId === "feiticeiro" || activeCaster.classId === "bruxo";
      if (hasOptions) {
        const optCount = activeCaster.classId === "feiticeiro" ? spState.metamagicIds.length : spState.invocationIds.length;
        boughs.push({
          id: "options",
          label: activeCaster.classId === "feiticeiro" ? "Metamagias" : "Invocações",
          shortLabel: activeCaster.classId === "feiticeiro" ? "Metamagia" : "Invocações",
          icon: "🔥",
          color: "#f43f5e",
          glow: "#fb7185",
          dark: "#2d0b14",
          text: "#fff1f2",
          count: optCount,
          labelPos: { x: 1470, y: Math.round(H * 0.42) },
          focusCam: { x: -1160, y: 20, scale: 1.45 }
        });
      }

      // ---- RAMO ESQUERDO: ✨ TRUQUES (NÍVEL 0) ----
      const allClassCantrips = classSpells.filter((s) => getSpellLevel(s) === 0);
      const catalogCantrips = ui.svgShowCatalog
        ? allClassCantrips.filter((s) => !ownedCantripKeys.has(getSpellKey(s))).slice(0, 12)
        : [];
      const cantripsToPlace = ownedCantrips.concat(catalogCantrips);

      const cantCircleCards = ownedCantrips.map((s) => ({
        key: getSpellKey(s),
        nodeId: `sp_c_${getSpellKey(s)}`,
        def: s,
        isPrep: true
      }));

      const cantHub = addNode({
        id: "grim_cantrip_hub",
        nodeKind: "circle",
        x: 470,
        y: boughBaseY,
        r: 25,
        bough: "cantrips",
        status: "reached",
        icon: "0º",
        badge: `${cantripCount}/${titleBon.knowsAllCantrips ? "∞" : limits.maxCantrips}`,
        shortLabel: `Truques (${cantripCount})`,
        title: `Truques (Nível 0) — ${activeCaster.name}`,
        subtitle: `${cantripCount} aprendido(s) de ${titleBon.knowsAllCantrips ? "todos" : limits.maxCantrips} • 0 espaços`,
        desc: "Truques aprendidos brilham como nós finais conectados a este ramo. Clique em qualquer nó para abrir o card completo.",
        circleSpells: cantCircleCards
      });
      edges.push({
        fromId: "grim_root",
        toId: cantHub.id,
        d: `M 812 ${H - 18} L 812 ${rootY} C 812 ${rootY - 75}, 625 ${boughBaseY + 60}, ${cantHub.x} ${cantHub.y}`,
        bough: "cantrips",
        state: "active"
      });

      cantripsToPlace.forEach((s, idx) => {
        const key = getSpellKey(s);
        const isOwned = ownedCantripKeys.has(key);
        const isFav = isFavoriteSpell(prof, key);
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const nx = Math.max(95, 360 - col * 145 - (row % 2) * 20);
        const ny = Math.max(110, boughBaseY - 110 - row * 86);

        const cNode = addNode({
          id: `sp_c_${key}`,
          nodeKind: "spell",
          circle: 0,
          spellDef: s,
          x: nx,
          y: ny,
          r: isOwned ? (isFav ? 20 : 18) : 13,
          bough: "cantrips",
          status: isOwned ? "reached" : "future",
          statusLabel: isOwned ? "✓ Truque Aprendido" : "🔒 Catálogo (Não Aprendido)",
          icon: isOwned ? (isFav ? "⭐" : "✨") : "🔒",
          badge: s.conc ? "C" : "",
          shortLabel: trunc(s.n || s.name, 14),
          title: s.n || s.name,
          subtitle: isOwned ? `${activeCaster.name} • Truque Aprendido` : `Disponível no catálogo de ${activeCaster.name}`,
          actionsHtml: `
            ${isOwned ? `<button type="button" class="btn btn-wax btn-sm" data-cast-spell="${esc(key)}">⚡ Conjurar</button>` : ""}
            <button type="button" class="btn btn-sm ${isOwned ? "btn-ink" : "btn-emerald"}" data-toggle-spell="${esc(key)}" data-spell-lvl="0">
              ${isOwned ? "✕ Esquecer" : "+ Aprender Truque"}
            </button>`
        });
        addEdge(cantHub, cNode, "cantrips", isOwned ? "active" : "future", "organic");
      });

      // ---- TRONCO CENTRAL: 🔮 CÍRCULOS DE MAGIA (1º ao máximo da classe) ----
      let prevCircleNode = null;
      const topPad = 115;
      const usableH = Math.max(460, boughBaseY - topPad);

      for (let c = 1; c <= circlesToRender; c++) {
        const t = circlesToRender > 1 ? (c - 1) / (circlesToRender - 1) : 0.15;
        const cy = Math.round(boughBaseY - t * usableH);
        const cx = 830;

        const isUnlockedCircle = c <= limits.maxCircle || gmMode;
        const reqClassLvl = getMinClassLevelForCircle(activeCaster.casterType, c);
        const maxStd = slotsInfo.standard[c - 1] || 0;
        const spentStd = Math.max(0, Math.min(maxStd, Number(spState.slotsSpent[c]) || 0));
        const availStd = maxStd - spentStd;
        const isPactCircle = slotsInfo.pact.slots > 0 && slotsInfo.pact.circle === c;
        const pactAvail = isPactCircle ? Math.max(0, slotsInfo.pact.slots - (Number(spState.pactSpent) || 0)) : 0;

        const ownedEntries = (ownedByCircle[c] || []).slice().sort((a, b) => {
          const fa = isFavoriteSpell(prof, a.key) ? 1 : 0;
          const fb = isFavoriteSpell(prof, b.key) ? 1 : 0;
          if (fb !== fa) return fb - fa;
          return (b.isPrep ? 1 : 0) - (a.isPrep ? 1 : 0);
        });
        const ownedKeysAtC = new Set(ownedEntries.map((x) => x.key));
        const prepCountAtC = ownedEntries.filter((x) => x.isPrep).length;
        const classSpellsAtC = classSpells.filter((s) => getSpellLevel(s) === c);

        const slotTxt = maxStd > 0
          ? `${availStd}/${maxStd}`
          : (isPactCircle ? `P:${pactAvail}/${slotsInfo.pact.slots}` : "0");

        const circleCardEntries = ownedEntries.map((item) => ({
          key: item.key,
          nodeId: `sp_${c}_${item.key}`,
          def: item.def,
          isPrep: item.isPrep
        }));

        const cNode = addNode({
          id: `grim_circle_${c}`,
          nodeKind: "circle",
          x: cx,
          y: cy,
          r: isUnlockedCircle ? 24 : 18,
          bough: "circles",
          status: !isUnlockedCircle ? "future" : ((availStd > 0 || pactAvail > 0 || prepCountAtC > 0) ? "reached" : "pending"),
          icon: isUnlockedCircle ? `${c}º` : "🔒",
          badge: isUnlockedCircle ? `${prepCountAtC}p•${slotTxt}` : `Nv.${reqClassLvl}`,
          shortLabel: isUnlockedCircle ? `${c}º Círc. (${ownedEntries.length})` : `${c}º (Nv.${reqClassLvl})`,
          title: `Magias de ${c}º Círculo`,
          subtitle: isUnlockedCircle
            ? `${prepCountAtC} preparada(s)${activeCaster.usesSpellbook ? ` • ${ownedEntries.length} no Livro` : ""} • Espaços: ${slotTxt}`
            : `🔒 Bloqueado — Desbloqueia em ${activeCaster.name} Nível ${reqClassLvl}`,
          desc: isUnlockedCircle
            ? "Controle os espaços deste círculo ou clique em qualquer magia preparada nos ramos laterais."
            : `Continue evoluindo ${activeCaster.name} até o Nível ${reqClassLvl} para desbloquear magias de ${c}º Círculo.`,
          circleSpells: circleCardEntries,
          actionsHtml: isUnlockedCircle ? `
            ${maxStd > 0 ? `
              <button type="button" class="btn btn-wax btn-sm" data-slot-spend="${c}" data-slot-max="${maxStd}" ${availStd <= 0 ? "disabled" : ""}>−1 Espaço</button>
              <button type="button" class="btn btn-emerald btn-sm" data-slot-rec="${c}" ${spentStd <= 0 ? "disabled" : ""}>+1 Recuperar</button>` : ""}
            ${isPactCircle ? `
              <button type="button" class="btn btn-arcane btn-sm" id="btn-pact-spend" ${pactAvail <= 0 ? "disabled" : ""}>−1 Pacto</button>
              <button type="button" class="btn btn-gold btn-sm" id="btn-pact-rec" ${(Number(spState.pactSpent) || 0) <= 0 ? "disabled" : ""}>+1 Pacto</button>` : ""}` : ""
        });

        if (c === 1) {
          edges.push({
            fromId: "grim_root",
            toId: cNode.id,
            d: `M 830 ${H - 18} L 830 ${cNode.y}`,
            bough: "circles",
            state: "active"
          });
        } else if (prevCircleNode) {
          addEdge(prevCircleNode, cNode, "circles", isUnlockedCircle ? "active" : "future", "vertical");
        }

        if (isUnlockedCircle) {
          const catalogEntries = ui.svgShowCatalog
            ? classSpellsAtC
                .filter((s) => !ownedKeysAtC.has(getSpellKey(s)))
                .slice(0, 8)
                .map((s) => ({ key: getSpellKey(s), def: s, isPrep: false, isAlways: false, inBook: false }))
            : [];

          const listAtC = ownedEntries.concat(catalogEntries);
          listAtC.forEach((item, idx) => {
            const s = item.def;
            const key = item.key;
            const isFav = isFavoriteSpell(prof, key);
            const dir = idx % 2 === 0 ? -1 : 1;
            const step = Math.floor(idx / 2);
            const colInWing = step % 3;
            const rowInWing = Math.floor(step / 3);
            const sx = Math.round(cx + dir * (114 + colInWing * 76));
            const sy = Math.max(80, Math.min(H - 170, Math.round(cy + ((step % 2 === 0 ? -1 : 1) * 24) - rowInWing * 48)));

            const sNode = addNode({
              id: `sp_${c}_${key}`,
              nodeKind: "spell",
              circle: c,
              spellDef: s,
              x: sx,
              y: sy,
              r: item.isPrep ? (isFav ? 20 : 18) : (item.inBook ? 15 : 12),
              bough: "circles",
              status: item.isPrep ? "reached" : (item.inBook ? "draft" : "future"),
              statusLabel: item.isAlways ? "★ Sempre Preparada" : (item.isPrep ? "✓ Preparada" : (item.inBook ? "📚 No Livro" : "🔒 Catálogo")),
              icon: item.isPrep ? (isFav ? "⭐" : "🔮") : (item.inBook ? "📚" : "🔒"),
              badge: s.conc ? "C" : (s.rit ? "R" : ""),
              shortLabel: trunc(s.n || s.name, 14),
              title: s.n || s.name,
              subtitle: item.isPrep
                ? `${activeCaster.name} • Preparada (${c}º Círculo)`
                : (item.inBook ? "No Livro de Magias — clique em + Preparar para ativar" : `Disponível no catálogo de ${activeCaster.name}`),
              actionsHtml: `
                ${item.isPrep ? `<button type="button" class="btn btn-wax btn-sm" data-cast-spell="${esc(key)}">⚡ Conjurar (${c}º)</button>` : ""}
                ${activeCaster.usesSpellbook ? `<button type="button" class="btn btn-sm ${item.inBook ? "btn-steel" : "btn-ink"}" data-toggle-book="${esc(key)}">${item.inBook ? "📚 No Livro" : "+ Livro"}</button>` : ""}
                ${!item.isAlways ? `<button type="button" class="btn btn-sm ${item.isPrep ? "btn-emerald" : "btn-gold"}" data-toggle-spell="${esc(key)}" data-spell-lvl="${c}">
                  ${item.isPrep ? "✓ Preparada" : "+ Preparar"}
                </button>` : ""}`
            });
            addEdge(cNode, sNode, "circles", item.isPrep ? "active" : (item.inBook ? "pending" : "future"), "organic");
          });
        }

        prevCircleNode = cNode;
      }

      // ---- RAMO DIREITO: 🧬 INATAS, TALENTOS & TÍTULOS ----
      const innateHub = addNode({
        id: "grim_innate_hub",
        x: 1190,
        y: boughBaseY,
        r: 25,
        bough: "innate",
        status: innateCount > 0 ? "reached" : "future",
        icon: "🧬",
        badge: `${innateCount}`,
        shortLabel: "Inatas & Extras",
        title: `Magias Inatas, Talentos & Títulos (${innateCount})`,
        subtitle: `Atributo Racial • CD ${racialDC} • Ataque ${fmtMod(racialAtk)}`,
        desc: "Magias concedidas pela Espécie (40 Espécies), por Talentos ou por Títulos."
      });
      edges.push({
        fromId: "grim_root",
        toId: innateHub.id,
        d: `M 848 ${H - 18} L 848 ${rootY} C 848 ${rootY - 75}, 1035 ${boughBaseY + 60}, ${innateHub.x} ${innateHub.y}`,
        bough: "innate",
        state: innateCount > 0 ? "active" : "future"
      });

      const innateItems = buildInnateItemsList(prof, racialSpells, extraKeys, titleInnates, allSpells, spState, slotsInfo);
      innateItems.forEach((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ix = Math.min(W - 95, 1280 + col * 145 + (row % 2) * 20);
        const iy = Math.max(125, boughBaseY - 110 - row * 86);
        const iNode = addNode({
          id: item.id,
          nodeKind: "spell",
          circle: item.circle,
          spellDef: item.def,
          x: ix,
          y: iy,
          r: 17,
          bough: "innate",
          status: item.status,
          statusLabel: item.status === "reached" ? "✓ Disponível" : "⏳ Sem uso grátis",
          icon: item.icon,
          badge: item.badge,
          shortLabel: trunc(item.name, 14),
          title: item.name,
          subtitle: item.subtitle,
          actionsHtml: item.actionsHtml
        });
        addEdge(innateHub, iNode, "innate", item.status === "reached" ? "active" : "pending", "organic");
      });

      // ---- RAMO CARMESIM: 🔥 METAMAGIAS / INVOCAÇÕES ----
      if (hasOptions) {
        const magApi = getSpells();
        const isSorc = activeCaster.classId === "feiticeiro";
        const optList = isSorc
          ? ((magApi && Array.isArray(magApi.METAMAGICS)) ? magApi.METAMAGICS : [])
          : ((magApi && Array.isArray(magApi.ELDRITCH_INVOCATIONS)) ? magApi.ELDRITCH_INVOCATIONS : []);
        const activeIds = isSorc ? spState.metamagicIds : spState.invocationIds;

        const optHub = addNode({
          id: "grim_opt_hub",
          x: 1430,
          y: Math.round(H * 0.36),
          r: 22,
          bough: "options",
          status: activeIds.length > 0 ? "reached" : "pending",
          icon: isSorc ? "✨" : "👁️",
          badge: `${activeIds.length}`,
          shortLabel: isSorc ? "Metamagia" : "Invocações",
          title: isSorc ? "Metamagias de Feiticeiro" : "Invocações Místicas de Bruxo",
          subtitle: `${activeIds.length} ativa(s)`,
          desc: "Clique em qualquer nó conectado para ativar ou desativar diretamente."
        });
        addEdge(innateHub, optHub, "options", activeIds.length > 0 ? "active" : "pending", "organic");

        const toShowOpts = (ui.svgShowCatalog || ui.svgShowLocked ? optList : optList.filter((o) => activeIds.includes(o.id))).slice(0, 10);
        toShowOpts.forEach((opt, idx) => {
          const on = activeIds.includes(opt.id);
          const ox = 1365 + (idx % 2) * 145;
          const oy = Math.max(95, Math.round(H * 0.36) - 85 - Math.floor(idx / 2) * 62);
          const oNode = addNode({
            id: `opt_${opt.id}`,
            x: ox,
            y: oy,
            r: on ? 16 : 12,
            bough: "options",
            status: on ? "reached" : "future",
            icon: on ? "★" : "🔒",
            badge: "",
            shortLabel: trunc(opt.name, 13),
            title: opt.name,
            subtitle: opt.cost || opt.prereq || (isSorc ? "Metamagia" : "Invocação"),
            desc: opt.desc || "",
            actionsHtml: isSorc
              ? `<button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-gold"}" data-toggle-meta="${esc(opt.id)}">${on ? "✓ Conhecida" : "+ Selecionar"}</button>`
              : `<button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-gold"}" data-toggle-invoc="${esc(opt.id)}">${on ? "✓ Ativa" : "+ Selecionar"}</button>`
          });
          addEdge(optHub, oNode, "options", on ? "active" : "future", "organic");
        });
      }
    } else {
      // CONJURADOR APENAS POR ESPÉCIE / TALENTO / TÍTULO
      boughs.push({
        id: "innate",
        label: "Espécie & Inatas",
        shortLabel: "Espécie",
        icon: "🧬",
        color: "#22d37a",
        glow: "#4ade80",
        dark: "#0a2a1a",
        text: "#042111",
        count: racialSpells.length,
        labelPos: { x: 460, y: H - 155 },
        focusCam: { x: 220, y: -90, scale: 1.4 }
      });
      boughs.push({
        id: "extras",
        label: "Talentos & Títulos",
        shortLabel: "Talentos",
        icon: "🏆",
        color: "#facc15",
        glow: "#fde047",
        dark: "#2a2008",
        text: "#1c1304",
        count: extraKeys.length + titleInnates.length,
        labelPos: { x: 1200, y: H - 155 },
        focusCam: { x: -860, y: -90, scale: 1.4 }
      });

      const spHub = addNode({
        id: "grim_sp_hub",
        x: 540,
        y: boughBaseY,
        r: 25,
        bough: "innate",
        status: racialSpells.length ? "reached" : "future",
        icon: "🧬",
        badge: `${racialSpells.length}`,
        shortLabel: "Inatas",
        title: "Magias Inatas da Espécie",
        subtitle: `CD ${racialDC} • Ataque ${fmtMod(racialAtk)}`,
        desc: racialSpells.length ? "Clique em qualquer magia ligada para abrir seu card e conjurar." : "Sua espécie não possui magias inatas neste nível."
      });
      addEdge(rootNode, spHub, "innate", racialSpells.length ? "active" : "future", "organic");

      const innateOnly = buildInnateItemsList(prof, racialSpells, [], [], allSpells, spState, null);
      innateOnly.forEach((item, idx) => {
        const n = addNode({
          id: item.id,
          nodeKind: "spell",
          circle: item.circle,
          spellDef: item.def,
          x: 340 + (idx % 2) * 170,
          y: Math.max(150, boughBaseY - 125 - Math.floor(idx / 2) * 110),
          r: 19,
          bough: "innate",
          status: item.status,
          icon: "🧬",
          badge: item.badge,
          shortLabel: trunc(item.name, 15),
          title: item.name,
          subtitle: item.subtitle,
          actionsHtml: item.actionsHtml
        });
        addEdge(spHub, n, "innate", n.status === "reached" ? "active" : "pending", "organic");
      });

      const exHub = addNode({
        id: "grim_ex_hub",
        x: 1120,
        y: boughBaseY,
        r: 25,
        bough: "extras",
        status: (extraKeys.length + titleInnates.length) > 0 ? "reached" : "future",
        icon: "🏆",
        badge: `${extraKeys.length + titleInnates.length}`,
        shortLabel: "Talentos/Títulos",
        title: "Magias de Talentos & Títulos",
        subtitle: "Vincule novas magias de talentos no modo Blocos ou conjure as vinculadas aqui.",
        desc: "Todas as magias extras e de títulos aparecem conectadas a este ramo."
      });
      addEdge(rootNode, exHub, "extras", (extraKeys.length + titleInnates.length) > 0 ? "active" : "future", "organic");

      const extrasOnly = buildInnateItemsList(prof, [], extraKeys, titleInnates, allSpells, spState, null);
      extrasOnly.forEach((item, idx) => {
        const n = addNode({
          id: item.id,
          nodeKind: "spell",
          circle: item.circle,
          spellDef: item.def,
          x: 1090 + (idx % 2) * 180,
          y: Math.max(150, boughBaseY - 125 - Math.floor(idx / 2) * 110),
          r: 18,
          bough: "extras",
          status: "reached",
          icon: item.icon,
          badge: item.badge,
          shortLabel: trunc(item.name, 15),
          title: item.name,
          subtitle: item.subtitle,
          actionsHtml: item.actionsHtml
        });
        addEdge(exHub, n, "extras", "active", "organic");
      });
    }

    const subBarHtml = casters.length > 1 ? `
      <div style="display:flex; gap:0.35rem; flex-wrap:wrap; padding:0.35rem 0.72rem; background:rgba(8,12,22,0.72); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.72rem; color:#94a3b8; align-self:center;">Classe Conjuradora:</span>
        ${casters.map((c) => `<button type="button" class="st-hud-btn ${c.classId === activeCaster.classId ? "active" : ""}" data-gr-cls="${esc(c.classId)}">🔮 ${esc(c.name)} Nv.${c.level}</button>`).join("")}
      </div>` : "";

    container.innerHTML = `<div id="grimorio-svg-host"></div>${renderCastLogHtml()}`;
    const host = container.querySelector("#grimorio-svg-host");

    const saveAndRedraw = () => {
      syncFlatSpellIndex(prof);
      st.save("spells:svg-updated");
      st.emit("spells:changed", { profileId: prof.id });
      if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
    };

    svgEngine.mount(host, {
      treeId: `grimorio_${prof.id || "hero"}_${activeCaster ? activeCaster.classId : "innate"}`,
      width: W,
      height: H,
      heightPx: 590,
      boughs,
      nodes,
      edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado / Catálogo</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn active" data-gr-layout="arvore">🌳 Constelação SVG</button>
        <button type="button" class="st-hud-btn" data-gr-layout="lista">📋 Blocos</button>
        ${hasCaster ? `
          <span style="opacity:0.35;">|</span>
          <button type="button" class="st-hud-btn ${ui.svgShowLocked ? "active" : ""}" data-gr-svg-locked="1" title="Mostra círculos futuros ainda bloqueados">🔒 Círculos Futuros</button>
          <button type="button" class="st-hud-btn ${ui.svgShowCatalog ? "active" : ""}" data-gr-svg-cat="1" title="Mostra magias não aprendidas do catálogo para preparar">📚 + Catálogo</button>` : ""}`,
      renderInspector: (node) => {
        if (!node) return "";
        if (node.nodeKind === "spell") return renderPopoverSpellCard(node, hasCaster ? spellDC : racialDC, hasCaster ? spellAtk : racialAtk, prof);
        if (node.nodeKind === "circle") return renderPopoverCircleCard(node, prof);
        return svgEngine.renderDefaultCard(node);
      },
      bindInspector: (inspEl, node, utils) => {
        const rollConc = inspEl.querySelector("[data-svg-roll-conc]");
        if (rollConc) rollConc.onclick = () => triggerQuickConcentrationCheck(prof, saveAndRedraw);

        const dropConc = inspEl.querySelector("[data-svg-drop-conc]");
        if (dropConc) dropConc.onclick = () => { spState.concentration = null; playSfx("click"); saveAndRedraw(); };

        inspEl.querySelectorAll("[data-fav-spell]").forEach((b) => {
          b.onclick = () => {
            toggleFavoriteSpell(prof, b.dataset.favSpell);
            playSfx("click");
            saveAndRedraw();
          };
        });

        inspEl.querySelectorAll("[data-open-spell-node]").forEach((b) => {
          b.onclick = () => {
            const target = nodes.find((n) => n.id === b.dataset.openSpellNode);
            if (target && utils && typeof utils.openPopoverForNode === "function") {
              playSfx("click");
              utils.openPopoverForNode(target, { restore: false });
            }
          };
        });

        inspEl.querySelectorAll("[data-slot-spend]").forEach((b) => {
          b.onclick = () => {
            const c = b.dataset.slotSpend;
            const max = parseInt(b.dataset.slotMax, 10) || 1;
            spState.slotsSpent[c] = Math.min(max, (Number(spState.slotsSpent[c]) || 0) + 1);
            playSfx("click");
            saveAndRedraw();
          };
        });
        inspEl.querySelectorAll("[data-slot-rec]").forEach((b) => {
          b.onclick = () => {
            const c = b.dataset.slotRec;
            spState.slotsSpent[c] = Math.max(0, (Number(spState.slotsSpent[c]) || 0) - 1);
            playSfx("heal");
            saveAndRedraw();
          };
        });
        const bPactSp = inspEl.querySelector("#btn-pact-spend");
        if (bPactSp && slotsInfo) bPactSp.onclick = () => { spState.pactSpent = Math.min(slotsInfo.pact.slots, (Number(spState.pactSpent) || 0) + 1); playSfx("click"); saveAndRedraw(); };
        const bPactRc = inspEl.querySelector("#btn-pact-rec");
        if (bPactRc) bPactRc.onclick = () => { spState.pactSpent = Math.max(0, (Number(spState.pactSpent) || 0) - 1); playSfx("heal"); saveAndRedraw(); };

        inspEl.querySelectorAll("[data-toggle-spell]").forEach((b) => {
          b.onclick = () => {
            if (!activeCaster || !bucket) return;
            const key = b.dataset.toggleSpell;
            const lvl = parseInt(b.dataset.spellLvl, 10) || 0;
            if (lvl === 0) {
              if (bucket.cantrips.includes(key)) { bucket.cantrips = bucket.cantrips.filter((x) => x !== key); playSfx("click"); }
              else {
                if (!gmMode && bucket.cantrips.length >= limits.maxCantrips) {
                  playSfx("jam");
                  toast(`🔒 Limite atingido: máximo ${limits.maxCantrips} Truque(s).`);
                  return;
                }
                bucket.cantrips.push(key);
                playSfx("unlock");
              }
            } else {
              if (bucket.prepared.includes(key)) { bucket.prepared = bucket.prepared.filter((x) => x !== key); playSfx("click"); }
              else {
                if (!gmMode && bucket.prepared.length >= limits.maxPrepared) {
                  playSfx("jam");
                  toast(`🔒 Limite de Preparadas atingido (${bucket.prepared.length}/${limits.maxPrepared}).`);
                  return;
                }
                if (activeCaster.usesSpellbook && !bucket.spellbook.includes(key)) bucket.spellbook.push(key);
                bucket.prepared.push(key);
                playSfx("unlock");
              }
            }
            saveAndRedraw();
          };
        });

        inspEl.querySelectorAll("[data-toggle-book]").forEach((b) => {
          b.onclick = () => {
            if (!bucket) return;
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

        inspEl.querySelectorAll("[data-cast-spell]").forEach((b) => {
          b.onclick = () => {
            const key = b.dataset.castSpell;
            const sp = findSpellDefByNameOrKey(key, allSpells) || makeFallbackSpellObj(key, 0);
            openCastSpellModal(prof, sp, {
              spellDC, spellAtk, spellMod, critMin: titleBon.spellCritRange || 20, slotsInfo,
              onComplete: saveAndRedraw
            });
          };
        });

        inspEl.querySelectorAll("[data-toggle-meta]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.toggleMeta;
            spState.metamagicIds = spState.metamagicIds.includes(id)
              ? spState.metamagicIds.filter((x) => x !== id)
              : spState.metamagicIds.concat(id);
            playSfx("click");
            saveAndRedraw();
          };
        });
        inspEl.querySelectorAll("[data-toggle-invoc]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.toggleInvoc;
            spState.invocationIds = spState.invocationIds.includes(id)
              ? spState.invocationIds.filter((x) => x !== id)
              : spState.invocationIds.concat(id);
            playSfx("click");
            saveAndRedraw();
          };
        });

        bindInnateAndLogEvents(prof, inspEl, allSpells, racialDC, racialAtk, racialMod, titleBon.spellCritRange || 20, slotsInfo, container);
        enhanceSpellScope(inspEl);
      },
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-gr-layout]").forEach((b) => {
          b.onclick = () => switchGlobalLayout(b.dataset.grLayout);
        });
        const btnLk = shellEl.querySelector("[data-gr-svg-locked]");
        if (btnLk) btnLk.onclick = () => { ui.svgShowLocked = !ui.svgShowLocked; playSfx("click"); render(prof, container); };
        const btnCat = shellEl.querySelector("[data-gr-svg-cat]");
        if (btnCat) btnCat.onclick = () => { ui.svgShowCatalog = !ui.svgShowCatalog; playSfx("click"); render(prof, container); };
        shellEl.querySelectorAll("[data-gr-cls]").forEach((b) => {
          b.onclick = () => { ui.activeClassId = b.dataset.grCls; playSfx("click"); render(prof, container); };
        });
      }
    });

    const clrLog = container.querySelector("#btn-gr-clear-log");
    if (clrLog) clrLog.onclick = () => { castLogs.length = 0; render(prof, container); };
  }

  function buildInnateItemsList(prof, racialSpells, extraKeys, titleInnates, allSpells, spState, slotsInfo) {
    const out = [];
    (racialSpells || []).forEach((rs, idx) => {
      const iKey = `sp_${norm(prof.character.speciesId)}_${norm(rs.name)}_${idx}`;
      const maxFree = Number(rs.freePerLong) || 0;
      const spent = Math.max(0, Number(spState.innateSpent[iKey]) || 0);
      const avail = Math.max(0, maxFree - spent);
      const isCantrip = Number(rs.circle) === 0 || maxFree === 0;
      const def = findSpellDefByNameOrKey(rs.name, allSpells);
      out.push({
        id: `in_sp_${idx}`,
        name: rs.name,
        circle: Number(rs.circle) || 0,
        icon: "🧬",
        badge: isCantrip ? "∞" : `${avail}/${maxFree}`,
        status: isCantrip || avail > 0 ? "reached" : "pending",
        subtitle: `Espécie: ${rs.origin || "Racial"} • ${isCantrip ? "À vontade" : `${avail}/${maxFree} grátis (Longo)`}`,
        def,
        actionsHtml: `
          ${!isCantrip && spent > 0 ? `<button type="button" class="btn btn-ink btn-sm" data-innate-rec="${esc(iKey)}">↺ Rec.</button>` : ""}
          <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(rs.name)}" data-innate-key="${isCantrip ? "" : esc(iKey)}" data-innate-circle="${Number(rs.circle) || 0}" ${!isCantrip && avail <= 0 ? "disabled" : ""}>⚡ Conjurar</button>
          ${!isCantrip && slotsInfo && (slotsInfo.standard[(Number(rs.circle) || 1) - 1] > 0 || slotsInfo.pact.slots > 0) ? `<button type="button" class="btn btn-arcane btn-sm" data-cast-innate-slot="${esc(rs.name)}" data-innate-circle="${Number(rs.circle) || 1}">🔮 Usar Slot</button>` : ""}`
      });
    });

    (extraKeys || []).forEach((ek, idx) => {
      const def = findSpellDefByNameOrKey(ek, allSpells);
      const nm = (def && (def.n || def.name)) || ek;
      const lvl = getSpellLevel(def);
      out.push({
        id: `in_ex_${idx}`,
        name: nm,
        circle: lvl,
        icon: "🏆",
        badge: lvl === 0 ? "0" : `${lvl}º`,
        status: "reached",
        subtitle: "Magia de Talento / Extra",
        def,
        actionsHtml: `
          <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(nm)}" data-innate-circle="${lvl}">⚡ Conjurar</button>
          <button type="button" class="btn btn-ink btn-sm" data-toggle-extra="${esc(ek)}">✕ Remover</button>`
      });
    });

    (titleInnates || []).forEach((tSp, idx) => {
      const def = findSpellDefByNameOrKey(tSp.name, allSpells);
      out.push({
        id: `in_tit_${idx}`,
        name: tSp.name,
        circle: 1,
        icon: "👑",
        badge: "Tít.",
        status: "reached",
        subtitle: `Título: ${tSp.titleName || "Condecoração"}`,
        def,
        actionsHtml: `<button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(tSp.name)}" data-innate-circle="1">⚡ Conjurar</button>`
      });
    });

    return out;
  }

  /* --------------------------------------------------------------------------
     7. MODO BLOCOS & LISTAS (PROGRESSIVO + FAVORITOS + CONCENTRAÇÃO + INATAS)
     -------------------------------------------------------------------------- */
  function renderInnateAndFeatsHtml(prof, allSpells, finals, bp, totalLvl, titleBon, slotsInfo) {
    const ch = prof.character;
    const spState = ensureSpellsState(prof);
    const spApi = getSpecies();
    const spObj = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const racialAttr = ["INT", "SAB", "CAR"].includes(ch.speciesCastAttr) ? ch.speciesCastAttr : "CAR";
    const racialMod = getMod(finals[racialAttr]);
    const racialDC = 8 + bp + racialMod;
    const racialAtk = bp + racialMod;

    const racialSpells = getSpeciesInnateSpells(prof, totalLvl);
    const grantFeats = getSpellGrantingFeats(prof);
    const titleInnates = titleBon.innateSpells || [];
    const extraKeys = spState.extraAlwaysPrepared || [];

    const extraCatalogMatches = ui.extraSearchQuery.trim().length >= 2
      ? allSpells.filter((s) => {
          const lvl = getSpellLevel(s);
          if (lvl > 2 && !isGm()) return false;
          return norm(`${s.n || s.name} ${s.s || ""}`).includes(norm(ui.extraSearchQuery));
        }).slice(0, 12)
      : [];

    return `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h3>🧬 Magias Inatas — ${esc((spObj && spObj.name) || ch.speciesId)}</h3>
            <div class="tag-list" style="margin-top:0.2rem;">
              <span class="badge badge-arcane">Atributo Racial: ${racialAttr} (${fmtMod(racialMod)})</span>
              <span class="badge badge-wax">🎯 CD ${racialDC}</span>
              <span class="badge badge-gold">⚡ Ataque ${fmtMod(racialAtk)}</span>
            </div>
          </div>
          <label for="gr-racial-attr" class="inline-field" style="font-size:0.8rem;">
            Atrib. Racial:
            <select id="gr-racial-attr" name="grimorioRacialAttr">
              ${["INT", "SAB", "CAR"].map((a) => `<option value="${a}" ${racialAttr === a ? "selected" : ""}>${a} (${fmtMod(getMod(finals[a]))})</option>`).join("")}
            </select>
          </label>
        </div>

        ${racialSpells.length ? `
          <div class="card-grid">
            ${racialSpells.map((rs, idx) => {
              const iKey = `sp_${norm(ch.speciesId)}_${norm(rs.name)}_${idx}`;
              const maxFree = Number(rs.freePerLong) || 0;
              const spent = Math.max(0, Number(spState.innateSpent[iKey]) || 0);
              const avail = Math.max(0, maxFree - spent);
              const def = findSpellDefByNameOrKey(rs.name, allSpells);
              const isCantrip = Number(rs.circle) === 0 || maxFree === 0;

              return `
                <article class="spell-card" style="border-left-color:var(--emerald);">
                  <div class="spell-card-head">
                    <strong>🧬 ${esc(rs.name)}</strong>
                    <span class="badge ${isCantrip ? "badge-emerald" : "badge-gold"}">
                      ${isCantrip ? (Number(rs.circle) === 0 ? "Truque (À vontade)" : "À vontade") : `Grátis: ${avail}/${maxFree} (Longo)`}
                    </span>
                  </div>
                  <div class="muted-note" style="font-size:0.75rem;">Origem: ${esc(rs.origin || (spObj && spObj.name) || "Espécie")}${def ? ` • ${esc(def.t || "1 Ação")} • ${esc(def.r || "—")}` : ""}</div>
                  ${def && def.desc ? `<p style="font-size:0.79rem; margin-top:0.2rem;">${esc(def.desc)}</p>` : ""}
                  <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.3rem;">
                    ${!isCantrip && spent > 0 ? `<button type="button" class="btn btn-ink btn-sm" data-innate-rec="${esc(iKey)}">↺ Rec.</button>` : ""}
                    <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(rs.name)}" data-innate-key="${isCantrip ? "" : esc(iKey)}" data-innate-circle="${Number(rs.circle) || 0}" ${!isCantrip && avail <= 0 ? "disabled" : ""}>
                      ⚡ ${isCantrip ? "Conjurar" : "Conjurar Grátis"}
                    </button>
                    ${!isCantrip && slotsInfo && (slotsInfo.standard[(Number(rs.circle) || 1) - 1] > 0 || slotsInfo.pact.slots > 0) ? `
                      <button type="button" class="btn btn-arcane btn-sm" data-cast-innate-slot="${esc(rs.name)}" data-innate-circle="${Number(rs.circle) || 1}">🔮 Usar Slot</button>` : ""}
                  </div>
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Sua espécie atual não possui magias inatas desbloqueadas neste nível.</p>`}
      </div>

      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h3>🏆 Magias de Talentos &amp; Extras (${extraKeys.length})</h3>
            ${grantFeats.length
              ? `<div class="tag-list" style="margin-top:0.2rem;">${grantFeats.map((gf) => `<span class="badge badge-gold">🏆 ${esc(gf.name)}</span>`).join("")}</div>`
              : `<div class="muted-note">Adicione truques ou magias de 1º/2º círculo concedidas por Talentos.</div>`}
          </div>
        </div>

        <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
          <input type="text" id="gr-extra-search" name="grimorioExtraSpellSearch" placeholder="🔍 Buscar truque ou magia (0–2º círc.) para vincular..." value="${esc(ui.extraSearchQuery)}" style="flex:1;">
        </div>

        ${extraCatalogMatches.length ? `
          <div class="tag-list" style="margin-bottom:0.55rem;">
            ${extraCatalogMatches.map((m) => {
              const mk = getSpellKey(m);
              const added = extraKeys.includes(mk);
              const ml = getSpellLevel(m);
              return `
                <button type="button" class="btn btn-sm ${added ? "btn-emerald" : "btn-ink"}" data-toggle-extra="${esc(mk)}">
                  ${added ? "✓" : "+"} ${esc(m.n || m.name)} (${ml === 0 ? "Truque" : `${ml}º`})
                </button>`;
            }).join("")}
          </div>` : ""}

        ${extraKeys.length ? `
          <div class="card-grid">
            ${extraKeys.map((ek) => {
              const def = findSpellDefByNameOrKey(ek, allSpells);
              const nm = (def && (def.n || def.name)) || ek;
              const lvl = getSpellLevel(def);
              return `
                <article class="spell-card" style="border-left-color:var(--gold);">
                  <div class="spell-card-head">
                    <strong>✨ ${esc(nm)}</strong>
                    <div class="inline-controls">
                      <span class="badge badge-gold">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
                      <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(nm)}" data-innate-circle="${lvl}">⚡ Conjurar</button>
                      <button type="button" class="btn btn-ink btn-sm" data-toggle-extra="${esc(ek)}" title="Remover">✕</button>
                    </div>
                  </div>
                  ${def && def.desc ? `<p style="font-size:0.79rem; margin-top:0.2rem;">${esc(def.desc)}</p>` : ""}
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Nenhuma magia extra vinculada ainda.</p>`}
      </div>

      ${titleInnates.length ? `
        <div class="parchment-box">
          <div class="box-header"><h3>👑 Magias Concedidas por Títulos (${titleInnates.length})</h3></div>
          <div class="card-grid">
            ${titleInnates.map((inSp) => `
              <div class="spell-card" style="border-left-color:var(--arcane);">
                <div class="spell-card-head">
                  <strong>👑 ${esc(inSp.name)}</strong>
                  <span class="badge badge-gold">${esc(inSp.titleName || "Título")}</span>
                </div>
                <div class="muted-note">Usos: ${esc(inSp.uses || "1")} • Recarga: ${inSp.rest === "none" ? "À vontade" : "Descanso Longo"}</div>
                <div style="text-align:right; margin-top:0.3rem;">
                  <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(inSp.name)}" data-innate-circle="1">⚡ Conjurar</button>
                </div>
              </div>`).join("")}
          </div>
        </div>` : ""}
    `;
  }

  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const titApi = getTitles();
    if (!prof || !prof.character || !container || !st) return;

    if (activeSpellsRenderer && typeof activeSpellsRenderer.destroy === "function") {
      activeSpellsRenderer.destroy();
      activeSpellsRenderer = null;
    }

    const spState = ensureSpellsState(prof);
    const totalLvl = getTotalLevel(prof);
    const bp = st.getBP(totalLvl);
    const finals = getEffectiveAttrs(prof);
    const titleBon = (titApi && typeof titApi.computeTitleMechanicalBonuses === "function")
      ? titApi.computeTitleMechanicalBonuses(prof)
      : { innateSpells: [], knowsAllCantrips: false, extraSlotPerUnlockedCircle: 0, spellCritRange: 20 };

    const casters = getCasterClassesForProfile(prof);
    const allSpells = getAllSpellsCatalog();
    const racialSpells = getSpeciesInnateSpells(prof, totalLvl);
    const grantFeats = getSpellGrantingFeats(prof);
    const innateTotalCount = racialSpells.length + (spState.extraAlwaysPrepared || []).length + (titleBon.innateSpells || []).length;

    const racialAttr = ["INT", "SAB", "CAR"].includes(prof.character.speciesCastAttr) ? prof.character.speciesCastAttr : "CAR";
    const racialMod = getMod(finals[racialAttr]);
    const racialDC = 8 + bp + racialMod;
    const racialAtk = bp + racialMod;
    const gmMode = isGm();

    if (casters.length && (!ui.activeClassId || !casters.some((c) => c.classId === ui.activeClassId))) {
      ui.activeClassId = casters[0].classId;
    }

    const activeCaster = casters.length ? (casters.find((c) => c.classId === ui.activeClassId) || casters[0]) : null;
    const bucket = activeCaster ? ensureClassSpellBucket(prof, activeCaster.classId, allSpells, casters.length, activeCaster) : null;
    const limits = activeCaster ? computeClassSpellLimits(activeCaster, finals) : null;
    const slotsInfo = casters.length ? computeCombinedSpellSlots(casters, titleBon) : null;
    const spellMod = activeCaster ? getMod(finals[activeCaster.spellAttr]) : racialMod;
    const spellDC = 8 + bp + spellMod;
    const spellAtk = bp + spellMod;

    const classSpells = activeCaster ? allSpells.filter((s) => {
      const lvl = getSpellLevel(s);
      if (lvl > limits.maxCircle && !gmMode) return false;
      return spellBelongsToClass(s, activeCaster.classId);
    }) : [];

    if (isSvgModeActive() && getSvgTree()) {
      renderGrimorioSvgExperience(prof, container, {
        casters, activeCaster, bucket, limits, slotsInfo, classSpells,
        allSpells, racialSpells, titleBon, spellDC, spellAtk, spellMod,
        racialDC, racialAtk, racialMod, finals, bp, totalLvl, gmMode
      });
      return;
    }

    // MODO BLOCOS & LISTAS — Sem classe conjuradora
    if (!activeCaster) {
      container.innerHTML = `
        <div class="parchment-box" style="margin-bottom:0.75rem;">
          <div class="box-header">
            <div>
              <h2>🔮 Grimório — Conjuração Inata &amp; Talentos</h2>
              <p class="muted-note">Você acessa o Grimório através da sua Espécie, Talentos ou Títulos.</p>
            </div>
            <div class="inline-controls wrap">
              <div class="segmented">
                <button type="button" class="seg-btn" data-gr-layout="arvore">🌳 Constelação SVG</button>
                <button type="button" class="seg-btn active" data-gr-layout="lista">📋 Blocos</button>
              </div>
              <span class="badge badge-emerald">${innateTotalCount} magia(s)</span>
            </div>
          </div>
        </div>
        ${renderInnateAndFeatsHtml(prof, allSpells, finals, bp, totalLvl, titleBon, null)}
        ${renderCastLogHtml()}
      `;
      container.querySelectorAll("[data-gr-layout]").forEach((b) => { b.onclick = () => switchGlobalLayout(b.dataset.grLayout); });
      bindInnateAndLogEvents(prof, container, allSpells, racialDC, racialAtk, racialMod, titleBon.spellCritRange || 20, null, container);
      enhanceSpellScope(container);
      return;
    }

    // MODO BLOCOS & LISTAS — Com classe conjuradora
    const cantripCount = titleBon.knowsAllCantrips ? allSpells.filter((s) => getSpellLevel(s) === 0).length : bucket.cantrips.length;
    const prepCount = bucket.prepared.length;

    const sourcePool = ui.viewMode === "prepared"
      ? (() => {
          const keys = new Set([
            ...bucket.cantrips,
            ...bucket.prepared,
            ...(bucket.alwaysPrepared || []),
            ...(activeCaster.usesSpellbook ? bucket.spellbook : [])
          ]);
          const map = new Map();
          if (titleBon.knowsAllCantrips) {
            classSpells.filter((s) => getSpellLevel(s) === 0).forEach((s) => map.set(getSpellKey(s), s));
          }
          keys.forEach((k) => {
            const def = findSpellDefByNameOrKey(k, allSpells) || makeFallbackSpellObj(k, bucket.cantrips.includes(k) ? 0 : 1);
            map.set(getSpellKey(def), def);
          });
          return Array.from(map.values());
        })()
      : classSpells;

    const favCountInPool = sourcePool.filter((s) => isFavoriteSpell(prof, getSpellKey(s))).length;

    const filteredSpells = sourcePool.filter((s) => {
      const lvl = getSpellLevel(s);
      if (ui.favoritesOnly && !isFavoriteSpell(prof, getSpellKey(s))) return false;
      if (ui.circleFilter !== "all" && String(lvl) !== String(ui.circleFilter)) return false;
      if (ui.schoolFilter !== "all" && norm(s.s || s.school) !== norm(ui.schoolFilter)) return false;
      if (ui.ritualOnly && !s.rit) return false;
      if (ui.concOnly && !s.conc) return false;
      if (ui.searchQuery.trim()) {
        const q = norm(ui.searchQuery);
        if (!norm(`${s.n || s.name} ${s.en || ""} ${s.s || ""} ${s.desc || ""}`).includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const fa = isFavoriteSpell(prof, getSpellKey(a)) ? 1 : 0;
      const fb = isFavoriteSpell(prof, getSpellKey(b)) ? 1 : 0;
      if (fb !== fa) return fb - fa;
      return (getSpellLevel(a) - getSpellLevel(b)) || String(a.n || "").localeCompare(String(b.n || ""), "pt-BR");
    });

    const hasOptionsTab = activeCaster.classId === "feiticeiro" || activeCaster.classId === "bruxo";

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div class="inline-controls wrap">
            <h2>🔮 Grimório — ${esc(activeCaster.name)} (Nv. ${activeCaster.level})</h2>
            <div class="segmented">
              <button type="button" class="seg-btn" data-gr-layout="arvore">🌳 Constelação SVG</button>
              <button type="button" class="seg-btn active" data-gr-layout="lista">📋 Blocos</button>
            </div>
            ${casters.length > 1 ? `
              <div class="segmented">
                ${casters.map((c) => `<button type="button" class="seg-btn ${c.classId === activeCaster.classId ? "active" : ""}" data-gr-cls="${esc(c.classId)}">${esc(c.name)} ${c.level}</button>`).join("")}
              </div>` : ""}
          </div>
          <div class="tag-list">
            <span class="badge badge-arcane">Atributo: ${activeCaster.spellAttr} (${fmtMod(spellMod)})</span>
            <span class="badge badge-wax">🎯 CD Magia: ${spellDC}</span>
            <span class="badge badge-gold">⚡ Ataque Mágico: ${fmtMod(spellAtk)}</span>
          </div>
        </div>

        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.55rem;">
          <div class="tag-list">
            <span class="badge ${cantripCount >= limits.maxCantrips ? "badge-gold" : "badge-emerald"}">✨ Truques: ${cantripCount} / ${titleBon.knowsAllCantrips ? "Todos" : limits.maxCantrips}</span>
            <span class="badge ${prepCount >= limits.maxPrepared ? "badge-wax" : "badge-emerald"}">📖 Preparadas: ${prepCount} / ${limits.maxPrepared}</span>
            ${activeCaster.usesSpellbook ? `<span class="badge badge-steel">📚 Livro: ${bucket.spellbook.length} / ${limits.maxSpellbook}+</span>` : ""}
            <span class="badge badge-ink">Círculo Máx.: ${limits.maxCircle}º</span>
          </div>
          <div class="inline-controls wrap">
            ${spState.concentration
              ? `<span class="badge badge-arcane">🧠 Conc.: ${esc(spState.concentration)}</span>
                 <button type="button" id="btn-gr-roll-conc" class="btn btn-arcane btn-sm" title="Rolar TR de Constituição para manter Concentração (CD 10+)">🎲 TR CON</button>
                 <button type="button" id="btn-gr-drop-conc" class="btn btn-ink btn-sm">✕ Encerrar</button>`
              : `<span class="muted-note">🧠 Sem Concentração ativa</span>`}
          </div>
        </div>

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

      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div class="segmented wrap">
            <button type="button" class="seg-btn ${ui.viewMode === "prepared" ? "active" : ""}" data-gr-mode="prepared">📖 Meu Grimório (${cantripCount + prepCount})</button>
            <button type="button" class="seg-btn ${ui.viewMode === "catalog" ? "active" : ""}" data-gr-mode="catalog">📚 Catálogo ${esc(activeCaster.name)} (${classSpells.length})</button>
            <button type="button" class="seg-btn ${ui.viewMode === "innate" ? "active" : ""}" data-gr-mode="innate">🧬 Inatas &amp; Talentos (${innateTotalCount + grantFeats.length})</button>
            ${hasOptionsTab ? `<button type="button" class="seg-btn ${ui.viewMode === "options" ? "active" : ""}" data-gr-mode="options">✨ ${activeCaster.classId === "feiticeiro" ? "Metamagias" : "Invocações"}</button>` : ""}
          </div>
          ${ui.viewMode === "prepared" || ui.viewMode === "catalog" ? `<span class="badge badge-ink">${filteredSpells.length} exibida(s)</span>` : ""}
        </div>

        ${(ui.viewMode === "prepared" || ui.viewMode === "catalog") ? `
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
            <button type="button" id="btn-gr-fav-only" class="btn btn-sm ${ui.favoritesOnly ? "btn-gold" : "btn-ink"}" title="Mostrar apenas magias favoritadas">⭐ Favoritas (${favCountInPool})</button>
            <label class="check-pill" for="gr-ritual"><input type="checkbox" id="gr-ritual" name="grimorioRitual" ${ui.ritualOnly ? "checked" : ""}><span>Ritual</span></label>
            <label class="check-pill" for="gr-conc"><input type="checkbox" id="gr-conc" name="grimorioConc" ${ui.concOnly ? "checked" : ""}><span>Conc.</span></label>
          </div>

          <div id="gr-spells-grid" class="card-grid"></div>
        ` : (ui.viewMode === "options"
          ? renderMetamagicOrInvocationsHtml(activeCaster, spState)
          : renderInnateAndFeatsHtml(prof, allSpells, finals, bp, totalLvl, titleBon, slotsInfo))}
      </div>

      ${renderCastLogHtml()}
    `;

    const saveAndRedraw = () => {
      syncFlatSpellIndex(prof);
      st.save("spells:updated");
      st.emit("spells:changed", { profileId: prof.id });
      if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
    };

    const gridEl = container.querySelector("#gr-spells-grid");
    if (gridEl) {
      const emptyMsg = ui.favoritesOnly
        ? `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:1rem;">Nenhuma magia marcada como favorita neste filtro. Toque em <strong>☆</strong> no card de qualquer magia para favoritar!</div>`
        : (ui.viewMode === "prepared"
          ? `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:1rem;">Nenhuma magia preparada ainda. Clique em <strong>📚 Catálogo ${esc(activeCaster.name)}</strong> acima para escolher!</div>`
          : `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:1rem;">Nenhuma magia encontrada com estes filtros.</div>`);

      const sr = getSearch();
      if (sr && typeof sr.createProgressiveRenderer === "function") {
        activeSpellsRenderer = sr.createProgressiveRenderer({
          items: filteredSpells,
          container: gridEl,
          batchSize: SPELL_BATCH_SIZE,
          emptyHtml: emptyMsg,
          renderItemHtml: (s) => renderSpellCardHtml(s, activeCaster, bucket, titleBon, prof),
          onAfterChunk: (el) => {
            const sent = el.querySelector(":scope > button.full-width");
            if (sent) sent.style.gridColumn = "1 / -1";
            enhanceSpellScope(el);
          }
        });
      } else {
        gridEl.innerHTML = filteredSpells.length
          ? filteredSpells.map((s) => renderSpellCardHtml(s, activeCaster, bucket, titleBon, prof)).join("")
          : emptyMsg;
        enhanceSpellScope(gridEl);
      }

      // Delegação única na grade progressiva garante cliques funcionando em todos os lotes carregados
      gridEl.onclick = (ev) => {
        const target = ev.target && ev.target.closest
          ? ev.target.closest("[data-fav-spell], [data-toggle-spell], [data-toggle-book], [data-cast-spell]")
          : null;
        if (!target) return;

        if (target.hasAttribute("data-fav-spell")) {
          toggleFavoriteSpell(prof, target.dataset.favSpell);
          playSfx("click");
          saveAndRedraw();
          return;
        }

        if (target.hasAttribute("data-toggle-spell")) {
          const key = target.dataset.toggleSpell;
          const lvl = parseInt(target.dataset.spellLvl, 10) || 0;
          if (lvl === 0) {
            if (bucket.cantrips.includes(key)) { bucket.cantrips = bucket.cantrips.filter((x) => x !== key); playSfx("click"); }
            else {
              if (!gmMode && bucket.cantrips.length >= limits.maxCantrips) {
                playSfx("jam");
                toast(`🔒 Limite atingido: máximo ${limits.maxCantrips} Truque(s).`);
                return;
              }
              bucket.cantrips.push(key);
              playSfx("unlock");
            }
          } else {
            if (bucket.prepared.includes(key)) { bucket.prepared = bucket.prepared.filter((x) => x !== key); playSfx("click"); }
            else {
              if (!gmMode && bucket.prepared.length >= limits.maxPrepared) {
                playSfx("jam");
                toast(`🔒 Limite de Preparadas atingido (${bucket.prepared.length}/${limits.maxPrepared})!`);
                return;
              }
              if (activeCaster.usesSpellbook && !bucket.spellbook.includes(key)) bucket.spellbook.push(key);
              bucket.prepared.push(key);
              playSfx("unlock");
            }
          }
          saveAndRedraw();
          return;
        }

        if (target.hasAttribute("data-toggle-book")) {
          const key = target.dataset.toggleBook;
          if (bucket.spellbook.includes(key)) {
            bucket.spellbook = bucket.spellbook.filter((x) => x !== key);
            bucket.prepared = bucket.prepared.filter((x) => x !== key);
          } else {
            bucket.spellbook.push(key);
          }
          playSfx("page");
          saveAndRedraw();
          return;
        }

        if (target.hasAttribute("data-cast-spell")) {
          const key = target.dataset.castSpell;
          const sp = findSpellDefByNameOrKey(key, allSpells) || makeFallbackSpellObj(key, 0);
          openCastSpellModal(prof, sp, {
            spellDC, spellAtk, spellMod, critMin: titleBon.spellCritRange || 20, slotsInfo,
            onComplete: saveAndRedraw
          });
        }
      };
    }

    container.querySelectorAll("[data-gr-layout]").forEach((b) => { b.onclick = () => switchGlobalLayout(b.dataset.grLayout); });
    container.querySelectorAll("[data-gr-cls]").forEach((b) => {
      b.onclick = () => { ui.activeClassId = b.dataset.grCls; ui.circleFilter = "all"; playSfx("click"); render(prof, container); };
    });
    container.querySelectorAll("[data-gr-mode]").forEach((b) => {
      b.onclick = () => { ui.viewMode = b.dataset.grMode; playSfx("click"); render(prof, container); };
    });

    const sInp = container.querySelector("#gr-search");
    if (sInp) {
      sInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.searchQuery = e.target.value;
        render(prof, container);
        const again = container.querySelector("#gr-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
    const cSel = container.querySelector("#gr-circle");
    if (cSel) cSel.onchange = (e) => { ui.circleFilter = e.target.value; render(prof, container); };
    const scSel = container.querySelector("#gr-school");
    if (scSel) scSel.onchange = (e) => { ui.schoolFilter = e.target.value; render(prof, container); };
    const favBtn = container.querySelector("#btn-gr-fav-only");
    if (favBtn) favBtn.onclick = () => { ui.favoritesOnly = !ui.favoritesOnly; playSfx("click"); render(prof, container); };
    const ritChk = container.querySelector("#gr-ritual");
    if (ritChk) ritChk.onchange = (e) => { ui.ritualOnly = e.target.checked; render(prof, container); };
    const concChk = container.querySelector("#gr-conc");
    if (concChk) concChk.onchange = (e) => { ui.concOnly = e.target.checked; render(prof, container); };

    const btnRollConc = container.querySelector("#btn-gr-roll-conc");
    if (btnRollConc) btnRollConc.onclick = () => triggerQuickConcentrationCheck(prof, saveAndRedraw);

    const btnDropConc = container.querySelector("#btn-gr-drop-conc");
    if (btnDropConc) btnDropConc.onclick = () => { spState.concentration = null; playSfx("click"); saveAndRedraw(); };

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

    container.querySelectorAll("[data-toggle-meta]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleMeta;
        spState.metamagicIds = spState.metamagicIds.includes(id)
          ? spState.metamagicIds.filter((x) => x !== id)
          : spState.metamagicIds.concat(id);
        playSfx("click");
        saveAndRedraw();
      };
    });
    container.querySelectorAll("[data-toggle-invoc]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleInvoc;
        spState.invocationIds = spState.invocationIds.includes(id)
          ? spState.invocationIds.filter((x) => x !== id)
          : spState.invocationIds.concat(id);
        playSfx("click");
        saveAndRedraw();
      };
    });

    bindInnateAndLogEvents(prof, container, allSpells, racialDC, racialAtk, racialMod, titleBon.spellCritRange || 20, slotsInfo, container);
    if (!gridEl) enhanceSpellScope(container);
  }

  function bindInnateAndLogEvents(prof, scopeEl, allSpells, racialDC, racialAtk, racialMod, critMin, slotsInfo, rootContainer) {
    const st = getStore();
    const sh = getShell();
    const spState = ensureSpellsState(prof);

    const commit = () => {
      syncFlatSpellIndex(prof);
      st.save("spells:innate-updated");
      st.emit("spells:changed", { profileId: prof.id });
      if (sh) sh.renderHeaderAndChrome();
      render(prof, rootContainer || scopeEl);
    };

    const rAttrSel = scopeEl.querySelector("#gr-racial-attr");
    if (rAttrSel) rAttrSel.onchange = (e) => { prof.character.speciesCastAttr = e.target.value; playSfx("click"); commit(); };

    const exSearch = scopeEl.querySelector("#gr-extra-search");
    if (exSearch) {
      exSearch.oninput = (e) => {
        ui.extraSearchQuery = e.target.value;
        render(prof, rootContainer || scopeEl);
        const again = (rootContainer || scopeEl).querySelector("#gr-extra-search");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      };
    }

    scopeEl.querySelectorAll("[data-toggle-extra]").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.toggleExtra;
        if (spState.extraAlwaysPrepared.includes(k)) { spState.extraAlwaysPrepared = spState.extraAlwaysPrepared.filter((x) => x !== k); playSfx("click"); }
        else { spState.extraAlwaysPrepared.push(k); playSfx("unlock"); }
        commit();
      };
    });

    scopeEl.querySelectorAll("[data-innate-rec]").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.innateRec;
        spState.innateSpent[k] = Math.max(0, (Number(spState.innateSpent[k]) || 0) - 1);
        playSfx("heal");
        commit();
      };
    });

    scopeEl.querySelectorAll("[data-cast-innate]").forEach((b) => {
      b.onclick = () => {
        const nm = b.dataset.castInnate;
        const iKey = b.dataset.innateKey || "";
        const circle = parseInt(b.dataset.innateCircle, 10) || 0;
        const def = findSpellDefByNameOrKey(nm, allSpells);
        performSpellCast(prof, def, {
          fallbackName: nm, circle, spellDC: racialDC, spellAtk: racialAtk, spellMod: racialMod, critMin,
          consumeInnateKey: iKey || null, skipSlot: true,
          slotLabel: iKey ? "Uso Racial Grátis (1×/Longo)" : "Inata / Talento"
        });
        commit();
      };
    });

    scopeEl.querySelectorAll("[data-cast-innate-slot]").forEach((b) => {
      b.onclick = () => {
        const nm = b.dataset.castInnateSlot;
        const circle = parseInt(b.dataset.innateCircle, 10) || 1;
        const def = findSpellDefByNameOrKey(nm, allSpells);
        openCastSpellModal(prof, def || makeFallbackSpellObj(nm, circle), {
          fallbackName: nm, circle, spellDC: racialDC, spellAtk: racialAtk, spellMod: racialMod, critMin, slotsInfo,
          onComplete: commit
        });
      };
    });

    const clrLog = scopeEl.querySelector("#btn-gr-clear-log");
    if (clrLog) clrLog.onclick = () => { castLogs.length = 0; render(prof, rootContainer || scopeEl); };
  }

  function renderCastLogHtml() {
    if (!castLogs.length) return "";
    return `
      <div class="parchment-box no-glossary" style="margin-top:0.75rem;">
        <div class="box-header">
          <h4>✨ Registro de Conjurações</h4>
          <button type="button" id="btn-gr-clear-log" class="btn btn-ink btn-sm">Limpar</button>
        </div>
        <div class="combat-log">
          ${castLogs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[${l.time}]</small> ${l.html}</div>`).join("")}
        </div>
      </div>`;
  }

  function renderSpellCardHtml(s, caster, bucket, titleBon, prof) {
    const lvl = getSpellLevel(s);
    const key = getSpellKey(s);
    const isFav = Boolean(prof && isFavoriteSpell(prof, key));
    const isOwned = lvl === 0
      ? (titleBon.knowsAllCantrips || bucket.cantrips.includes(key))
      : (bucket.prepared.includes(key) || (bucket.alwaysPrepared || []).includes(key));
    const inBook = caster.usesSpellbook && lvl > 0 && bucket.spellbook.includes(key);

    return `
      <article class="spell-card" style="border-left-color:${isFav ? "var(--gold)" : (isOwned ? "var(--arcane)" : "var(--border-strong)")};">
        <div class="spell-card-head">
          <div class="inline-controls" style="gap:0.25rem;">
            <button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.34rem; min-height:28px;" data-fav-spell="${esc(key)}" title="${isFav ? "Remover dos Favoritos" : "Favoritar magia"}">${isFav ? "⭐" : "☆"}</button>
            <strong style="font-size:0.92rem;">${lvl === 0 ? "✨" : "🔮"} ${esc(s.n || s.name)}</strong>
          </div>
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
    render,
    openCastSpellModal,
    toggleFavoriteSpell
  };
})(window);
