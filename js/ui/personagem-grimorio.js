/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.7: GRIMÓRIO TÁTICO (MESA PRESENCIAL)
   Arquivo: js/ui/personagem-grimorio.js
   Exportação Global: window.LIVRO_ALMA_GRIMORIO
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Mudanças v7.2:
     - Removida a Constelação SVG individual (unificada na Árvore da Alma no Lote 5)
     - Removidas todas as rolagens digitais de ataque, dano, cura e concentração
     - Modal de Conjuração gerencia espaços (Base, Círculo Superior, Pacto,
       Ritual e Livre), Concentração e exibe CD/Ataque/Fórmula para dados físicos
     - Mantidos Favoritos (⭐), Renderização Progressiva, Multiclasse, Livro do
       Mago, Inatas (40 Espécies), Talentos, Títulos e Metamagias/Invocações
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
    viewMode: "prepared", // prepared | catalog | innate | options
    circleFilter: "all",
    schoolFilter: "all",
    searchQuery: "",
    extraSearchQuery: "",
    favoritesOnly: false,
    ritualOnly: false,
    concOnly: false
  };

  let activeSpellsRenderer = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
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

  function ico(name, size) {
    const ic = global.LIVRO_ALMA_ICONS;
    return ic && typeof ic.render === "function" ? ic.render(name, size || 15) : "";
  }

  function renderSpellCorners(kind) {
    if (!kind) return "";
    const cls = kind === "learned" ? "la-corners la-corners-learned" : "la-corners la-corners-prepared";
    return `<span class="${cls}" aria-hidden="true"><i class="la-c-tl"></i><i class="la-c-tr"></i><i class="la-c-bl"></i><i class="la-c-br"></i></span>`;
  }

  const PERMANENT_CASTER_IDS = new Set(["bardo", "feiticeiro", "bruxo", "guerreiro", "ladino", "psionico"]);

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function slug(str) {
    return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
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
    let base = [];
    if (magApi) {
      if (typeof magApi.getAll === "function") base = magApi.getAll();
      else if (Array.isArray(magApi.LIST)) base = magApi.LIST;
      else if (Array.isArray(magApi.SPELLS)) base = magApi.SPELLS;
    }
    const hb = global.LIVRO_ALMA_HOMEBREW;
    if (hb && typeof hb.getSpells === "function") {
      const custom = hb.getSpells();
      if (Array.isArray(custom) && custom.length) {
        const seen = new Set(base.map((x) => getSpellKey(x)));
        const merged = base.slice();
        custom.forEach((sp) => {
          const k = getSpellKey(sp);
          if (k && !seen.has(k)) {
            seen.add(k);
            merged.push(sp);
          }
        });
        return merged;
      }
    }
    return base;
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
     2. NORMALIZAÇÃO BIDIRECIONAL & FAVORITOS EM MAGIAS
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
    const list = Array.isArray(sp.cls)
      ? sp.cls
      : (Array.isArray(sp.classes) ? sp.classes : (Array.isArray(sp.cl) ? sp.cl : []));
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
     4. CONJURAÇÃO PRESENCIAL (GASTO DE ESPAÇO, UPCASTING, RITUAL & CONCENTRAÇÃO)
     -------------------------------------------------------------------------- */
  function performSpellCast(prof, spellDef, cfg) {
    const spState = ensureSpellsState(prof);
    const o = cfg || {};
    const spellName = (spellDef && (spellDef.n || spellDef.name)) || o.fallbackName || "Magia";
    const baseLvl = o.circle != null ? Number(o.circle) : getSpellLevel(spellDef);
    const castCircle = Math.max(baseLvl, Number(o.castCircle) || baseLvl);
    const isUpcast = baseLvl > 0 && castCircle > baseLvl;
    const spellDC = Number(o.spellDC) || 10;
    const spellAtk = Number(o.spellAtk) || 2;
    const spellMod = Number(o.spellMod) || 0;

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
          slotMsg = "Sem espaço disponível (Conjuração Livre)";
        }
      }
    }

    const prevConc = spState.concentration;
    if (spellDef && spellDef.conc) spState.concentration = spellName;

    const refNotes = [];
    if (prevConc && spellDef && spellDef.conc && norm(prevConc) !== norm(spellName)) {
      refNotes.push(`Encerrou Conc. (${esc(prevConc)})`);
    }
    if (spellDef && spellDef.atk) refNotes.push(`Ataque <strong>${fmtMod(spellAtk)}</strong>`);
    if (spellDef && spellDef.save) refNotes.push(`TR ${esc(spellDef.save)} <strong>CD ${spellDC}</strong>`);
    if (spellDef && spellDef.dmg) refNotes.push(`Dano: <strong>${esc(spellDef.dmg)} ${esc(spellDef.dmgType || "")}</strong>`);
    if (spellDef && spellDef.heal) refNotes.push(`Cura: <strong>${esc(spellDef.heal)}${fmtMod(spellMod)}</strong>`);

    playSfx("focus");
    toast(`🔮 <strong>${esc(spellName)}</strong> (${esc(slotMsg)})${refNotes.length ? ` • ${refNotes.join(" • ")}` : ""}`, 4600);
  }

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
          <div class="inline-controls wrap" style="justify-content:space-between;">
            ${(() => {
              const rolls = global.LIVRO_ALMA_ROLLS;
              const charLvl = (prof && prof.character && Array.isArray(prof.character.classes))
                ? Math.max(1, prof.character.classes.reduce((acc, c) => acc + (parseInt(c && c.level, 10) || 0), 0))
                : 1;
              const info = rolls && typeof rolls.analyzeSpellRollability === "function"
                ? rolls.analyzeSpellRollability(spellDef, { charLevel: charLvl, spellMod: o.spellMod, spellAtk: o.spellAtk })
                : null;
              return info && info.isRollable
                ? `<button type="button" id="btn-cm-roll-opt" class="btn btn-gold btn-sm">Rolar ${esc(info.buttonLabel)}</button>`
                : `<span></span>`;
            })()}
            <button type="button" id="btn-cm-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          </div>`}
      </div>
    `, "modal-sm");

    if (!body) return;

    const btnCancel = body.querySelector("#btn-cm-cancel");
    if (btnCancel) btnCancel.onclick = () => sh.closeDialog();

    const btnRollOpt = body.querySelector("#btn-cm-roll-opt");
    if (btnRollOpt) {
      btnRollOpt.onclick = () => {
        const rolls = global.LIVRO_ALMA_ROLLS;
        if (rolls && typeof rolls.rollSpellQuick === "function") {
          rolls.rollSpellQuick(prof, spellDef, {
            spellAtk: o.spellAtk,
            spellDC: o.spellDC,
            spellMod: o.spellMod
          });
        }
      };
    }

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
     5. INATAS, TALENTOS, TÍTULOS & RENDER PRINCIPAL DO GRIMÓRIO (v7.2)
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
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
            <h3 style="display:inline-flex; align-items:center; gap:0.36rem; margin:0;">${ico("sparkle", 16)} Magias Inatas — ${esc((spObj && spObj.name) || ch.speciesId)}</h3>
            <div class="tag-list">
              <span class="badge badge-arcane">Atributo Racial: ${racialAttr} (${fmtMod(racialMod)})</span>
              <span class="badge badge-wax">CD ${racialDC}</span>
              <span class="badge badge-gold">Ataque ${fmtMod(racialAtk)}</span>
            </div>
          </div>
          <div class="la-bar-right">
            <label for="gr-racial-attr" class="inline-field" style="font-size:0.8rem;">
              Atrib. Racial:
              <select id="gr-racial-attr" name="grimorioRacialAttr">
                ${["INT", "SAB", "CAR"].map((a) => `<option value="${a}" ${racialAttr === a ? "selected" : ""}>${a} (${fmtMod(getMod(finals[a]))})</option>`).join("")}
              </select>
            </label>
          </div>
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
                <article class="spell-card la-spell-learned" style="border-left-color:var(--emerald);">
                  ${renderSpellCorners("learned")}
                  <div class="spell-card-head">
                    <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("sparkle", 14)} ${esc(rs.name)}</strong>
                    <span class="badge ${isCantrip ? "badge-emerald" : "badge-gold"}">
                      ${isCantrip ? (Number(rs.circle) === 0 ? "Truque (À vontade)" : "À vontade") : `Grátis: ${avail}/${maxFree} (Longo)`}
                    </span>
                  </div>
                  <div class="muted-note" style="font-size:0.75rem;">Origem: ${esc(rs.origin || (spObj && spObj.name) || "Espécie")}${def ? ` • ${esc(def.t || "1 Ação")} • ${esc(def.r || "—")}` : ""}</div>
                  ${def && def.desc ? `<p style="font-size:0.79rem; margin-top:0.2rem;">${esc(def.desc)}</p>` : ""}
                  <div class="la-card-footer-split">
                    <div class="la-bar-left"><span class="badge badge-ink">Inata</span></div>
                    <div class="la-bar-right">
                      ${!isCantrip && spent > 0 ? `<button type="button" class="btn btn-ink btn-sm" data-innate-rec="${esc(iKey)}">↺ Rec.</button>` : ""}
                      <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(rs.name)}" data-innate-key="${isCantrip ? "" : esc(iKey)}" data-innate-circle="${Number(rs.circle) || 0}" ${!isCantrip && avail <= 0 ? "disabled" : ""}>
                        ${ico("bolt", 13)} ${isCantrip ? "Conjurar" : "Usar Grátis"}
                      </button>
                      ${!isCantrip && slotsInfo && (slotsInfo.standard[(Number(rs.circle) || 1) - 1] > 0 || slotsInfo.pact.slots > 0) ? `
                        <button type="button" class="btn btn-arcane btn-sm" data-cast-innate-slot="${esc(rs.name)}" data-innate-circle="${Number(rs.circle) || 1}">${ico("magic", 13)} Usar Slot</button>` : ""}
                    </div>
                  </div>
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Sua espécie atual não possui magias inatas desbloqueadas neste nível.</p>`}
      </div>

      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.5rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.22rem;">
            <h3 style="margin:0;">Magias de Talentos &amp; Adicionais (${extraKeys.length})</h3>
            ${grantFeats.length
              ? `<div class="tag-list">${grantFeats.map((gf) => `<span class="badge badge-gold">${esc(gf.name)}</span>`).join("")}</div>`
              : `<div class="muted-note">Adicione truques ou magias de 1º/2º círculo concedidas por Talentos.</div>`}
          </div>
        </div>

        <div class="la-filter-strip">
          <div class="la-bar-left">
            <input type="text" id="gr-extra-search" name="grimorioExtraSpellSearch" placeholder="Buscar truque ou magia (0–2º círc.) para vincular..." value="${esc(ui.extraSearchQuery)}">
          </div>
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
                <article class="spell-card la-spell-learned" style="border-left-color:var(--gold);">
                  ${renderSpellCorners("learned")}
                  <div class="spell-card-head">
                    <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("sparkle", 14)} ${esc(nm)}</strong>
                    <span class="badge badge-gold">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
                  </div>
                  ${def && def.desc ? `<p style="font-size:0.79rem; margin-top:0.2rem;">${esc(def.desc)}</p>` : ""}
                  <div class="la-card-footer-split">
                    <div class="la-bar-left"><span class="badge badge-ink">Aprendida</span></div>
                    <div class="la-bar-right">
                      <button type="button" class="btn btn-ink btn-sm" data-toggle-extra="${esc(ek)}" title="Remover">Remover</button>
                      <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(nm)}" data-innate-circle="${lvl}">${ico("bolt", 13)} Conjurar</button>
                    </div>
                  </div>
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Nenhuma magia extra vinculada ainda.</p>`}
      </div>

      ${titleInnates.length ? `
        <div class="parchment-box">
          <div class="la-split-bar" style="margin-bottom:0.5rem;">
            <div class="la-bar-left">
              <h3 style="display:inline-flex; align-items:center; gap:0.35rem; margin:0;">${ico("crown", 16)} Magias Concedidas por Títulos (${titleInnates.length})</h3>
            </div>
          </div>
          <div class="card-grid">
            ${titleInnates.map((inSp) => `
              <article class="spell-card la-spell-learned" style="border-left-color:var(--arcane);">
                ${renderSpellCorners("learned")}
                <div class="spell-card-head">
                  <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("crown", 14)} ${esc(inSp.name)}</strong>
                  <span class="badge badge-gold">${esc(inSp.titleName || "Título")}</span>
                </div>
                <div class="muted-note">Usos: ${esc(inSp.uses || "1")} • Recarga: ${inSp.rest === "none" ? "À vontade" : "Descanso Longo"}</div>
                <div class="la-card-footer-split">
                  <div class="la-bar-left"><span class="badge badge-ink">Título</span></div>
                  <div class="la-bar-right">
                    <button type="button" class="btn btn-wax btn-sm" data-cast-innate="${esc(inSp.name)}" data-innate-circle="1">${ico("bolt", 13)} Conjurar</button>
                  </div>
                </div>
              </article>`).join("")}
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
      : { innateSpells: [], knowsAllCantrips: false, extraSlotPerUnlockedCircle: 0 };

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

    // Sem classe conjuradora (apenas Inatas / Talentos / Títulos)
    if (!activeCaster) {
      container.innerHTML = `
        <div class="parchment-box" style="margin-bottom:0.75rem;">
          <div class="box-header">
            <div>
              <h2 style="display:inline-flex; align-items:center; gap:0.4rem;">${ico("magic", 20)} Grimório — Conjuração Inata &amp; Talentos</h2>
              <p class="muted-note">Você acessa o Grimório através da sua Espécie, Talentos ou Títulos.</p>
            </div>
            <span class="badge badge-emerald">${innateTotalCount} magia(s)</span>
          </div>
        </div>
        ${renderInnateAndFeatsHtml(prof, allSpells, finals, bp, totalLvl, titleBon, null)}
      `;
      bindInnateEvents(prof, container, allSpells, racialDC, racialAtk, racialMod, null, container);
      enhanceSpellScope(container);
      return;
    }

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
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left">
            <h2 style="display:inline-flex; align-items:center; gap:0.4rem; margin:0;">${ico("magic", 20)} Grimório — ${esc(activeCaster.name)} (Nv. ${activeCaster.level})</h2>
            ${casters.length > 1 ? `
              <div class="segmented">
                ${casters.map((c) => `<button type="button" class="seg-btn ${c.classId === activeCaster.classId ? "active" : ""}" data-gr-cls="${esc(c.classId)}">${esc(c.name)} ${c.level}</button>`).join("")}
              </div>` : ""}
          </div>
          <div class="la-bar-right">
            <span class="badge badge-arcane">Atributo: ${activeCaster.spellAttr} (${fmtMod(spellMod)})</span>
            <span class="badge badge-wax">CD Magia: ${spellDC}</span>
            <span class="badge badge-gold">Ataque Mágico: ${fmtMod(spellAtk)}</span>
          </div>
        </div>

        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left">
            <span class="badge ${cantripCount >= limits.maxCantrips ? "badge-gold" : "badge-emerald"}">Truques: ${cantripCount} / ${titleBon.knowsAllCantrips ? "Todos" : limits.maxCantrips}</span>
            <span class="badge ${prepCount >= limits.maxPrepared ? "badge-wax" : "badge-emerald"}">Preparadas: ${prepCount} / ${limits.maxPrepared}</span>
            ${activeCaster.usesSpellbook ? `<span class="badge badge-steel">Livro: ${bucket.spellbook.length} / ${limits.maxSpellbook}+</span>` : ""}
            <span class="badge badge-ink">Círculo Máx.: ${limits.maxCircle}º</span>
          </div>
          <div class="la-bar-right">
            ${spState.concentration
              ? `<span class="badge badge-arcane">Conc.: ${esc(spState.concentration)}</span>
                 <button type="button" id="btn-gr-drop-conc" class="btn btn-ink btn-sm">Encerrar</button>`
              : `<span class="muted-note">Sem Concentração ativa</span>`}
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
                <strong>Pacto (${slotsInfo.pact.circle}º · Curto)</strong>
                <span class="badge ${pAvail > 0 ? "badge-gold" : "badge-ink"}">${pAvail}/${pMax}</span>
                <button type="button" class="btn btn-wax btn-sm" id="btn-pact-spend" ${pAvail <= 0 ? "disabled" : ""}>−</button>
                <button type="button" class="btn btn-emerald btn-sm" id="btn-pact-rec" ${pSpent <= 0 ? "disabled" : ""}>+</button>
              </div>`;
          })() : ""}
        </div>
      </div>

      <div class="parchment-box">
        <div class="la-split-bar" style="margin-bottom:0.45rem;">
          <div class="la-bar-left">
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${ui.viewMode === "prepared" ? "active" : ""}" data-gr-mode="prepared" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico("book", 14)} <span>Meu Grimório (${cantripCount + prepCount})</span></button>
              <button type="button" class="seg-btn ${ui.viewMode === "catalog" ? "active" : ""}" data-gr-mode="catalog" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico("codex", 14)} <span>Catálogo ${esc(activeCaster.name)} (${classSpells.length})</span></button>
              <button type="button" class="seg-btn ${ui.viewMode === "innate" ? "active" : ""}" data-gr-mode="innate" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico("sparkle", 14)} <span>Inatas &amp; Talentos (${innateTotalCount + grantFeats.length})</span></button>
              ${hasOptionsTab ? `<button type="button" class="seg-btn ${ui.viewMode === "options" ? "active" : ""}" data-gr-mode="options" style="display:inline-flex; align-items:center; gap:0.32rem;">${ico("magic", 14)} <span>${activeCaster.classId === "feiticeiro" ? "Metamagias" : "Invocações"}</span></button>` : ""}
            </div>
          </div>
          <div class="la-bar-right">
            ${(ui.viewMode === "prepared" || ui.viewMode === "catalog") ? `
              <div class="la-spell-legend">
                <span class="la-spell-legend-item" title="Cantos completos: conhecimento permanente"><i class="la-swatch-learned"></i> Aprendida</span>
                <span class="la-spell-legend-item" title="Cantos discretos: preparação temporária do dia"><i class="la-swatch-prepared"></i> Preparada</span>
              </div>
              <span class="badge badge-ink">${filteredSpells.length} exibida(s)</span>` : ""}
          </div>
        </div>

        ${(ui.viewMode === "prepared" || ui.viewMode === "catalog") ? `
          <div class="la-filter-strip">
            <div class="la-bar-left">
              <input type="text" id="gr-search" name="grimorioSearch" placeholder="Buscar magia por nome ou efeito..." value="${esc(ui.searchQuery)}">
              <select id="gr-circle" name="grimorioCircle" aria-label="Filtrar círculo">
                <option value="all">Todos Círculos</option>
                <option value="0" ${ui.circleFilter === "0" ? "selected" : ""}>Truques (0)</option>
                ${Array.from({ length: limits.maxCircle }, (_, i) => i + 1).map((c) => `<option value="${c}" ${ui.circleFilter === String(c) ? "selected" : ""}>${c}º Círculo</option>`).join("")}
              </select>
              <select id="gr-school" name="grimorioSchool" aria-label="Filtrar escola">
                <option value="all">Todas Escolas</option>
                ${["Abjuração", "Adivinhação", "Conjuração", "Encantamento", "Evocação", "Ilusão", "Necromancia", "Transmutação"].map((sc) => `<option value="${sc}" ${ui.schoolFilter === sc ? "selected" : ""}>${sc}</option>`).join("")}
              </select>
            </div>
            <div class="la-bar-right">
              <label class="check-pill" for="gr-ritual"><input type="checkbox" id="gr-ritual" name="grimorioRitual" ${ui.ritualOnly ? "checked" : ""}><span>Ritual</span></label>
              <label class="check-pill" for="gr-conc"><input type="checkbox" id="gr-conc" name="grimorioConc" ${ui.concOnly ? "checked" : ""}><span>Conc.</span></label>
              <button type="button" id="btn-gr-fav-only" class="btn btn-sm ${ui.favoritesOnly ? "btn-gold" : "btn-ink"}" title="Mostrar apenas magias favoritadas">${ico("star", 13)} Favoritas (${favCountInPool})</button>
            </div>
          </div>

          <div id="gr-spells-grid" class="card-grid"></div>
        ` : (ui.viewMode === "options"
          ? renderMetamagicOrInvocationsHtml(activeCaster, spState)
          : renderInnateAndFeatsHtml(prof, allSpells, finals, bp, totalLvl, titleBon, slotsInfo))}
      </div>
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
          ? `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:1rem;">Nenhuma magia preparada ainda. Clique em <strong>Catálogo ${esc(activeCaster.name)}</strong> acima para escolher!</div>`
          : `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:1rem;">Nenhuma magia encontrada com estes filtros.</div>`);

      const sr = getSearch();
      if (sr && typeof sr.createProgressiveRenderer === "function") {
        activeSpellsRenderer = sr.createProgressiveRenderer({
          items: filteredSpells,
          container: gridEl,
          batchSize: SPELL_BATCH_SIZE,
          emptyHtml: emptyMsg,
          renderItemHtml: (s) => renderSpellCardHtml(s, activeCaster, bucket, titleBon, prof, spellDC, spellAtk, spellMod, totalLvl),
          onAfterChunk: (el) => {
            const sent = el.querySelector(":scope > button.full-width");
            if (sent) sent.style.gridColumn = "1 / -1";
            enhanceSpellScope(el);
          }
        });
      } else {
        gridEl.innerHTML = filteredSpells.length
          ? filteredSpells.map((s) => renderSpellCardHtml(s, activeCaster, bucket, titleBon, prof, spellDC, spellAtk, spellMod, totalLvl)).join("")
          : emptyMsg;
        enhanceSpellScope(gridEl);
      }

      gridEl.onclick = (ev) => {
        const target = ev.target && ev.target.closest
          ? ev.target.closest("[data-fav-spell], [data-toggle-spell], [data-toggle-book], [data-cast-spell], [data-roll-spell]")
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
                toast(`Limite atingido: máximo ${limits.maxCantrips} Truque(s).`);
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
                toast(`Limite de Preparadas atingido (${bucket.prepared.length}/${limits.maxPrepared}).`);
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
            spellDC, spellAtk, spellMod, slotsInfo,
            onComplete: saveAndRedraw
          });
          return;
        }

        if (target.hasAttribute("data-roll-spell")) {
          const key = target.dataset.rollSpell;
          const sp = findSpellDefByNameOrKey(key, allSpells) || makeFallbackSpellObj(key, 0);
          const rolls = global.LIVRO_ALMA_ROLLS;
          if (rolls && typeof rolls.rollSpellQuick === "function") {
            rolls.rollSpellQuick(prof, sp, { spellDC, spellAtk, spellMod });
          }
        }
      };
    }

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

    bindInnateEvents(prof, container, allSpells, racialDC, racialAtk, racialMod, slotsInfo, container);
    if (!gridEl) enhanceSpellScope(container);
  }

  function bindInnateEvents(prof, scopeEl, allSpells, racialDC, racialAtk, racialMod, slotsInfo, rootContainer) {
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
        const pos = e.target.selectionStart;
        ui.extraSearchQuery = e.target.value;
        render(prof, rootContainer || scopeEl);
        const again = (rootContainer || scopeEl).querySelector("#gr-extra-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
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
          fallbackName: nm, circle, spellDC: racialDC, spellAtk: racialAtk, spellMod: racialMod,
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
          fallbackName: nm, circle, spellDC: racialDC, spellAtk: racialAtk, spellMod: racialMod, slotsInfo,
          onComplete: commit
        });
      };
    });
  }

  function renderSpellCardHtml(s, caster, bucket, titleBon, prof, spellDC, spellAtk, spellMod, totalLvl) {
    const lvl = getSpellLevel(s);
    const key = getSpellKey(s);
    const isFav = Boolean(prof && isFavoriteSpell(prof, key));
    const isAlways = (bucket.alwaysPrepared || []).includes(key);
    const isPrepared = lvl > 0 && bucket.prepared.includes(key);
    const isOwned = lvl === 0
      ? (titleBon.knowsAllCantrips || bucket.cantrips.includes(key))
      : (isPrepared || isAlways);
    const inBook = caster.usesSpellbook && lvl > 0 && bucket.spellbook.includes(key);

    const isPermanentCaster = PERMANENT_CASTER_IDS.has(caster.classId) || caster.casterType === "pact" || caster.casterType === "third";
    const isLearnedPermanent = lvl === 0
      ? isOwned
      : (inBook || isAlways || (isPermanentCaster && isPrepared));
    const isTempPrepared = !isLearnedPermanent && isPrepared;
    const ornamentKind = isLearnedPermanent ? "learned" : (isTempPrepared ? "prepared" : "");
    const cardStateClass = isLearnedPermanent ? " la-spell-learned" : (isTempPrepared ? " la-spell-prepared" : "");

    const statusBadge = isLearnedPermanent && isPrepared && caster.usesSpellbook
      ? `<span class="badge badge-gold">No Livro · Preparada</span>`
      : (isLearnedPermanent
        ? `<span class="badge badge-ink">${lvl === 0 ? "Aprendida" : (inBook ? "No Livro" : "Aprendida")}</span>`
        : (isTempPrepared ? `<span class="badge badge-gold">Preparada</span>` : ""));

    const rollsApi = global.LIVRO_ALMA_ROLLS || null;
    const rollInfo = (isOwned && rollsApi && typeof rollsApi.analyzeSpellRollability === "function")
      ? rollsApi.analyzeSpellRollability(s, { charLevel: totalLvl || 1, spellMod, spellAtk })
      : null;

    return `
      <article class="spell-card${cardStateClass}" style="border-left-color:${isFav ? "var(--gold)" : (isLearnedPermanent ? "var(--arcane)" : (isTempPrepared ? "var(--la-gold)" : "var(--border-strong)"))};">
        ${renderSpellCorners(ornamentKind)}
        <div class="spell-card-head">
          <div class="inline-controls" style="gap:0.28rem;">
            <button type="button" class="btn btn-ink btn-sm" style="padding:0.18rem 0.42rem; min-height:28px;" data-fav-spell="${esc(key)}" title="${isFav ? "Remover dos Favoritos" : "Favoritar magia"}">${ico(isFav ? "star" : "starOutline", 14)}</button>
            <strong style="display:inline-flex; align-items:center; gap:0.28rem; font-size:0.92rem;">${ico(lvl === 0 ? "sparkle" : "magic", 14)} ${esc(s.n || s.name)}</strong>
          </div>
          <div class="inline-controls">
            <span class="badge ${lvl === 0 ? "badge-emerald" : "badge-arcane"}">${lvl === 0 ? "Truque" : `${lvl}º Círc.`}</span>
            ${s.homebrew ? `<span class="badge badge-gold">Homebrew</span>` : ""}
            ${rollInfo && rollInfo.isRollable ? `<button type="button" class="btn btn-ink btn-sm" data-roll-spell="${esc(key)}" title="Rolar ${esc(rollInfo.buttonLabel)} em 1 clique">${ico("dice", 13)} ${esc(rollInfo.buttonLabel)}</button>` : ""}
            ${isOwned ? `<button type="button" class="btn btn-wax btn-sm" data-cast-spell="${esc(key)}">${ico("bolt", 13)} Conjurar</button>` : ""}
          </div>
        </div>
        <div class="tag-list">
          <span class="tag-chip">${esc(s.s || "Magia")}</span>
          <span class="tag-chip">${esc(s.t || "1 Ação")}</span>
          <span class="tag-chip">${esc(s.r || "—")}</span>
          <span class="tag-chip">${esc(s.d || "Inst.")}</span>
          ${s.conc ? `<span class="badge badge-gold">Conc.</span>` : ""}
          ${s.rit ? `<span class="badge badge-steel">Ritual</span>` : ""}
          ${s.atk ? `<span class="badge badge-wax">Atq ${fmtMod(spellAtk)}</span>` : ""}
          ${s.save ? `<span class="badge badge-wax">TR ${esc(s.save)} CD ${spellDC}</span>` : ""}
          ${s.dmg ? `<span class="badge badge-gold">${esc(s.dmg)} ${esc(s.dmgType || "")}</span>` : ""}
          ${s.heal ? `<span class="badge badge-emerald">Cura ${esc(s.heal)}</span>` : ""}
        </div>
        <p style="font-size:0.8rem; margin-top:0.2rem;">${esc(s.desc || "")}</p>
        ${s.up ? `<div class="muted-note" style="font-size:0.75rem;"><strong>Em círculos superiores:</strong> ${esc(s.up)}</div>` : ""}
        ${s.mat ? `<div class="muted-note" style="font-size:0.74rem;"><strong>Material:</strong> ${esc(s.mat)}</div>` : ""}
        <div class="la-card-footer-split">
          <div class="la-bar-left">${statusBadge}</div>
          <div class="la-bar-right">
            ${caster.usesSpellbook && lvl > 0 ? `
              <button type="button" class="btn btn-sm ${inBook ? "btn-steel" : "btn-ink"}" data-toggle-book="${esc(key)}">
                ${ico("book", 13)} ${inBook ? "No Livro" : "+ Copiar p/ Livro"}
              </button>` : ""}
            <button type="button" class="btn btn-sm ${isOwned ? "btn-emerald" : "btn-gold"}" data-toggle-spell="${esc(key)}" data-spell-lvl="${lvl}">
              ${isOwned ? (lvl === 0 || isPermanentCaster ? "✓ Aprendida" : "✓ Preparada") : (lvl === 0 || isPermanentCaster ? "+ Aprender" : "+ Preparar")}
            </button>
          </div>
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
              <article class="spell-card${on ? " la-spell-learned" : ""}" style="border-left-color:${on ? "var(--gold)" : "var(--border)"};">
                ${on ? renderSpellCorners("learned") : ""}
                <div class="spell-card-head">
                  <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("sparkle", 14)} ${esc(m.name)}</strong>
                  <button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-ink"}" data-toggle-meta="${esc(m.id)}">${on ? "✓ Conhecida" : "+ Selecionar"}</button>
                </div>
                <div class="muted-note">Custo: ${esc(m.cost || "1 PF")}</div>
                <p style="font-size:0.8rem;">${esc(m.desc || "")}</p>
              </article>`;
          }).join("")}
        </div>`;
    }

    const invs = (magApi && Array.isArray(magApi.ELDRITCH_INVOCATIONS)) ? magApi.ELDRITCH_INVOCATIONS : [];
    return `
      <div class="card-grid">
        ${invs.map((inv) => {
          const on = spState.invocationIds.includes(inv.id);
          return `
            <article class="spell-card${on ? " la-spell-learned" : ""}" style="border-left-color:${on ? "var(--arcane)" : "var(--border)"};">
              ${on ? renderSpellCorners("learned") : ""}
              <div class="spell-card-head">
                <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("magic", 14)} ${esc(inv.name)}</strong>
                <button type="button" class="btn btn-sm ${on ? "btn-emerald" : "btn-ink"}" data-toggle-invoc="${esc(inv.id)}">${on ? "✓ Ativa" : "+ Selecionar"}</button>
              </div>
              ${inv.prereq ? `<div class="muted-note">Prérreq.: ${esc(inv.prereq)}</div>` : ""}
              <p style="font-size:0.8rem;">${esc(inv.desc || "")}</p>
            </article>`;
        }).join("")}
      </div>`;
  }

  global.LIVRO_ALMA_GRIMORIO = {
    render,
    openCastSpellModal,
    toggleFavoriteSpell
  };
})(window);
