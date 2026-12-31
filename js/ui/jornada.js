/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 4 (HOTFIX): ÁRVORE DA ALMA UNIFICADA (6 RAMOS,
   19 TEMAS DE CLASSE, RAÍZES DE EVOLUÇÃO & BLINDAGEM CONTRA NULL/UNDEFINED)
   Arquivo: js/ui/jornada.js
   Exportação Global: window.LIVRO_ALMA_JORNADA
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/canvas-viewport.js (LIVRO_ALMA_CANVAS_VIEWPORT)
     - js/core/soul-tree-engine.js (LIVRO_ALMA_SOUL_TREE — <canvas> 2D HiDPI)
     - js/core/art-engine.js (LIVRO_ALMA_ART — Miniaturas nos nós)
     - js/core/sheet-engine.js (LIVRO_ALMA_SHEET — Conjuração & Vitais)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const XP_TABLE_55E = [
    0, 0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
  ];
  const GRAU_ROMAN = ["0", "I", "II", "III", "IV", "V"];
  const RELIC_GRAU_LEVELS = [
    { grau: 1, minLvl: 4,  title: "Despertar Inicial",  desc: "+1 mágico, Sintonização e +1 Atributo (teto 20)." },
    { grau: 2, minLvl: 8,  title: "Afinidade Elemental", desc: "+1d6 elemental e escolha IRREVERSÍVEL da Trilha Evolutiva." },
    { grau: 3, minLvl: 12, title: "Maestria Desperta",  desc: "+2 mágico e +1 Carga de Trilha por Descanso Curto." },
    { grau: 4, minLvl: 16, title: "Poder Elevado",      desc: "Dano elemental sobe para 1d8 e técnica avançada da Trilha." },
    { grau: 5, minLvl: 19, title: "Relíquia Ancestral", desc: "+3 mágico, +1 Atributo (teto 30) e Técnica Suprema." }
  ];
  const RELIC_TRILHAS_FALLBACK = [
    { id: "vanguarda",  name: "Vanguarda",    desc: "Foco em impacto consistente, postura firme e quebra de defesa." },
    { id: "tempestade", name: "Tempestade",   desc: "Foco em velocidade, golpes encadeados, alcance elemental e mobilidade." },
    { id: "bastiao",    name: "Bastião",      desc: "Foco em proteção, redução de dano, guarda reativa e controle de área." },
    { id: "arcana",     name: "Sábio Arcano", desc: "Foco em canalização mística, CD ampliada e efeitos elementais puros." }
  ];

  const WORKBENCH_META_9 = [
    { id: "forja",      icon: "⚒️", name: "Forja (D–C)",        tool: "Ferramentas de Ferreiro / Ofício",  artSpec: { toolId: "ferramentas_ferreiro", name: "Ferramentas de Ferreiro", category: "tool" }, desc: "Forja de equipamentos em materiais Tier D e C e reparo de campanha." },
    { id: "herbalismo", icon: "🌿", name: "Herbalismo",         tool: "Kit de Herbalismo",                  artSpec: { toolId: "kit_herbalismo", name: "Kit de Herbalismo", category: "tool" }, desc: "Coleta de Ramos, receitas herbais e Bálsamos Médicos para as 11 Condições." },
    { id: "venenos",    icon: "☠️", name: "Venenos",            tool: "Kit de Venenos",                     artSpec: { toolId: "kit_venenos", name: "Kit de Venenos", category: "tool" }, desc: "60 fórmulas de venenos (legais e ilegais), extração pós-combate e toxicologia." },
    { id: "bombas",     icon: "💣", name: "Bombas & Munição",   tool: "Suplementos de Detonação",           artSpec: { toolId: "suplementos_detonacao", name: "Suplementos de Detonação", category: "tool" }, desc: "18 bombas/bombinhas, 11 pólvoras e produção de munição para armas de fogo." },
    { id: "cozinha",    icon: "🍲", name: "Cozinha Monstruosa", tool: "Utensílios de Cozinheiro",           artSpec: { toolId: "utensilios_cozinheiro", name: "Utensílios de Cozinheiro", category: "tool" }, desc: "Refeições Mágicas, Petiscos, 21 Mutações Culinárias e 11 Temperos." },
    { id: "alquimia",   icon: "🧪", name: "Alquimia",           tool: "Kit de Alquimista",                  artSpec: { toolId: "suprimentos_alquimista", name: "Kit de Alquimista", category: "tool" }, desc: "13 Elixires de Resistência, Óleos de Arma/Têmpera e Poções Arcanas." },
    { id: "cervejeiro", icon: "🍺", name: "Cervejeiro",         tool: "Suprimentos de Cervejeiro",          artSpec: { toolId: "suprimentos_cervejeiro", name: "Suprimentos de Cervejeiro", category: "tool" }, desc: "50 bebidas fermentadas em lote/barrilete, maturação e escala etílica." },
    { id: "artifice",   icon: "⚙️", name: "Artífice",           tool: "Artífice + Ferramentas Funileiro",   artSpec: { toolId: "ferramentas_funileiro", name: "Ferramentas de Funileiro", category: "tool" }, desc: "55 Planos de Replicação, 31 itens de Funileiro Mágico e Elixires." },
    { id: "xama",       icon: "🍃", name: "Xamã",               tool: "Xamã + Kit de Herbalismo",           artSpec: { name: "Ramo Verde", subType: "herb" }, desc: "30 Conjurações Herbáceas, 22 Arcanos do Tarô e 6 Possessões de Orixás." }
  ];

  const FEAT_CATEGORIES = [
    { id: "all",    label: "Todas Categorias" },
    { id: "origem", label: "Origem (50)" },
    { id: "estilo", label: "Estilos de Luta" },
    { id: "geral",  label: "Gerais (Nv. 4+)" },
    { id: "epica",  label: "Dádivas Épicas (Nv. 19+)" }
  ];

  const FEAT_SOURCES = [
    { id: "all",              label: "Todas as Fontes" },
    { id: "PHB 2024",         label: "Talentos Base" },
    { id: "Guia da Campanha", label: "Talentos Especiais" },
    { id: "Livro da Alma",    label: "Grimório" }
  ];

  const ui = {
    activeSection: "arvore",  // arvore | talentos | proficiencias
    localTreeLayout: "null",
    treeViewMode: "fog",      // fog | open
    showLostBranches: true,
    treeClassIdx: 0,
    draftSelections: {},
    featCat: "all",
    featSource: "all",
    featQuery: "",
    featFavoritesOnly: false,
    showLockedFeats: true,
    showFeatPicker: false
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getSoulTree() { return global.LIVRO_ALMA_SOUL_TREE || null; }
  function getSheet()    { return global.LIVRO_ALMA_SHEET || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOrigins()  { return global.LIVRO_ALMA_ORIGENS || null; }
  function getFeats()    { return global.LIVRO_ALMA_TALENTOS || null; }
  function getTitles()   { return global.LIVRO_ALMA_TITULOS || null; }
  function getBancadas() { return global.LIVRO_ALMA_BANCADAS || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }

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

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  const TREE_LAYOUT_STORAGE_KEY = "livro_alma_v72_tree_layout";

function getTreeLayoutMode() {
  if (ui.localTreeLayout === "arvore" || ui.localTreeLayout === "lista") {
    return ui.localTreeLayout;
  }
  try {
    const saved = global.localStorage.getItem(TREE_LAYOUT_STORAGE_KEY);
    if (saved === "lista" || saved === "arvore") {
      ui.localTreeLayout = saved;
      return saved;
    }
  } catch (_) {}
  ui.localTreeLayout = "arvore";
  return "arvore";
}

function setTreeLayoutMode(mode, prof, rootContainer) {
  const next = mode === "lista" ? "lista" : "arvore";
  ui.localTreeLayout = next;
  try { global.localStorage.setItem(TREE_LAYOUT_STORAGE_KEY, next); } catch (_) {}
  const st = getStore();
  if (st && typeof st.setUiPref === "function") {
    try { st.setUiPref("treeLayout", next); } catch (_) {}
  }
  const sh = getShell();
  if (sh && typeof sh.setTreeLayout === "function") {
    try { sh.setTreeLayout(next, { silent: true }); } catch (_) {}
  }
  playSfx("click");
  render(prof, rootContainer);
}

  function getTotalLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function getBpSafe(level) {
    const st = getStore();
    if (st && typeof st.getBP === "function") return st.getBP(level);
    return Math.ceil(Math.max(1, Number(level) || 1) / 4) + 1;
  }

  function getXpProgressSafe(prof) {
    const st = getStore();
    const raw = (st && typeof st.getXpProgress === "function") ? (st.getXpProgress(prof) || {}) : {};

    const rawLvl = raw.level != null ? raw.level : raw.currentLevel;
    const lvl = Number.isFinite(Number(rawLvl)) ? Math.max(1, Math.min(20, Number(rawLvl))) : getTotalLevel(prof);
    const nextLvl = Math.min(20, Number.isFinite(Number(raw.nextLevel)) ? Number(raw.nextLevel) : lvl + 1);

    const rawXp = raw.xp != null
      ? raw.xp
      : (raw.currentXp != null
        ? raw.currentXp
        : (raw.totalXp != null ? raw.totalXp : (prof && prof.character && prof.character.xp)));
    const xp = Math.max(0, Number(rawXp) || 0);

    const rawFloor = raw.xpCurrentFloor != null ? raw.xpCurrentFloor : (raw.currentFloor != null ? raw.currentFloor : raw.floorXp);
    const floor = Number.isFinite(Number(rawFloor)) ? Number(rawFloor) : (XP_TABLE_55E[lvl] || 0);

    const rawNext = raw.xpNextThreshold != null
      ? raw.xpNextThreshold
      : (raw.nextThreshold != null ? raw.nextThreshold : (raw.nextXp != null ? raw.nextXp : raw.nextLevelXp));
    const next = Number.isFinite(Number(rawNext)) ? Number(rawNext) : (lvl < 20 ? XP_TABLE_55E[lvl + 1] : XP_TABLE_55E[20]);

    const rawRem = raw.xpRemaining != null
      ? raw.xpRemaining
      : (raw.remainingXp != null ? raw.remainingXp : (raw.missingXp != null ? raw.missingXp : raw.xpToNext));
    const remaining = Number.isFinite(Number(rawRem)) ? Math.max(0, Number(rawRem)) : Math.max(0, next - xp);

    const rawPct = raw.pct != null ? raw.pct : (raw.percent != null ? raw.percent : raw.progressPct);
    const pct = Number.isFinite(Number(rawPct))
      ? Math.max(0, Math.min(100, Math.round(Number(rawPct))))
      : (lvl >= 20 ? 100 : Math.max(0, Math.min(100, Math.round(((xp - floor) / Math.max(1, next - floor)) * 100))));

    const rawMilestones = raw.milestoneLevels != null
      ? raw.milestoneLevels
      : (raw.pendingMilestones != null
        ? raw.pendingMilestones
        : (raw.milestones != null ? raw.milestones : (prof && prof.character && prof.character.milestoneLevels)));
    const milestoneLevels = Math.max(0, Number(rawMilestones) || 0);

    const pendingLevels = Number.isFinite(Number(raw.pendingLevels))
      ? Math.max(0, Number(raw.pendingLevels))
      : (lvl < 20 && (xp >= next || milestoneLevels > 0) ? 1 : 0);

    const canLevelUp = typeof raw.canLevelUp === "boolean"
      ? raw.canLevelUp
      : (typeof raw.readyToLevelUp === "boolean"
        ? raw.readyToLevelUp
        : (lvl < 20 && (xp >= next || milestoneLevels > 0)));

    return {
      level: lvl, nextLevel: nextLvl, xp, xpCurrentFloor: floor, xpNextThreshold: next,
      xpRemaining: remaining, pct, pendingLevels, canLevelUp, milestoneLevels
    };
  }

  function getEffectiveAttrs(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      try {
        const r = prereq.getEffectiveAttributes(prof);
        if (r && r.finals) return r.finals;
      } catch (_) {}
    }
    return (prof && prof.character && (prof.character.finalAttrs || prof.character.baseAttrs)) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
  }

  /**
   * Normaliza o bloco de conjuração vindo do sheet-engine.js para qualquer
   * variação de formato (evita TypeError em `.castingClasses`, `.standard`, `.pact`).
   */
  function normalizeSpellInfoSafe(snap, prof) {
    const raw = (snap && snap.spellcasting && typeof snap.spellcasting === "object") ? snap.spellcasting : {};
    const rawClasses = Array.isArray(raw.castingClasses)
      ? raw.castingClasses
      : (Array.isArray(raw.classes) ? raw.classes : (Array.isArray(raw.sources) ? raw.sources : []));

    const castingClasses = rawClasses.map((cc) => {
      if (!cc || typeof cc !== "object") return null;
      return {
        className: cc.className || cc.name || cc.classId || "Conjurador",
        attrKey: cc.attrKey || cc.attr || cc.spellAttr || "INT",
        saveDC: Number(cc.saveDC != null ? cc.saveDC : (cc.dc != null ? cc.dc : 10)),
        attackBonus: Number(cc.attackBonus != null ? cc.attackBonus : (cc.atk != null ? cc.atk : 2))
      };
    }).filter(Boolean);

    const stdOut = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    const rawStd = raw.standard || raw.slots || raw.slotsByCircle || raw.standardSlots || null;
    if (Array.isArray(rawStd)) {
      for (let i = 0; i < 9; i++) stdOut[i] = Math.max(0, Number(rawStd[i]) || 0);
    } else if (rawStd && typeof rawStd === "object") {
      for (let c = 1; c <= 9; c++) {
        const v = rawStd[c] != null ? rawStd[c] : rawStd[String(c)];
        stdOut[c - 1] = Math.max(0, Number(typeof v === "object" && v ? (v.max || v.total || 0) : v) || 0);
      }
    }

    const rawPact = (raw.pact && typeof raw.pact === "object") ? raw.pact : {};
    const pact = {
      slots: Math.max(0, Number(rawPact.slots != null ? rawPact.slots : (rawPact.max || 0)) || 0),
      circle: Math.max(1, Math.min(5, Number(rawPact.circle != null ? rawPact.circle : (rawPact.level || 1)) || 1))
    };

    const hasAnySlots = stdOut.some((v) => v > 0) || pact.slots > 0;
    const hasCasting = Boolean(raw.hasCasting || raw.enabled || hasAnySlots || castingClasses.length > 0);
    const spState = (prof && prof.spells) || {};
    const concentration = raw.concentration || spState.concentration || null;

    return { hasCasting, hasAnySlots, castingClasses, standard: stdOut, pact, concentration };
  }

  function getFavoriteFeatIds(prof) {
    const ch = prof && prof.character;
    if (!ch) return [];
    if (!Array.isArray(ch.favoriteFeatIds)) ch.favoriteFeatIds = [];
    return ch.favoriteFeatIds;
  }

  function toggleFavoriteFeat(prof, featId) {
    const st = getStore();
    if (!prof || !prof.character || !featId) return false;
    const list = getFavoriteFeatIds(prof);
    const idx = list.indexOf(featId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(featId);
    if (st) st.save("jornada:feat-fav");
    return idx < 0;
  }

  function getSealedValue(ch, key) {
    if (!ch || !ch.sealedDecisions) return "";
    const entry = ch.sealedDecisions[key];
    if (!entry) return "";
    return typeof entry === "object" ? String(entry.value || "") : String(entry);
  }

  function getAllFeatsCatalog() {
    const fApi = getFeats();
    if (!fApi) return [];
    if (typeof fApi.getAll === "function") return fApi.getAll();
    if (Array.isArray(fApi.LIST)) return fApi.LIST;
    return [];
  }

  function resolveFeatDef(f) {
    const fApi = getFeats();
    const fid = typeof f === "string" ? f : (f && f.id);
    if (!fid) return null;
    if (fApi && typeof fApi.getById === "function") {
      const hit = fApi.getById(fid);
      if (hit) return hit;
    }
    return getAllFeatsCatalog().find((x) => x && x.id === fid) || null;
  }

  function resolveOriginObj(ch) {
    const origApi = getOrigins();
    const oid = ch && (ch.originId || ch.backgroundId || ch.background);
    if (!oid) return null;
    if (origApi) {
      if (typeof origApi.getById === "function") {
        const hit = origApi.getById(oid);
        if (hit) return hit;
      }
      if (typeof origApi.getBackgroundById === "function") {
        const hit = origApi.getBackgroundById(oid);
        if (hit) return hit;
      }
      const list = (typeof origApi.getAll === "function" ? origApi.getAll() : null)
        || (typeof origApi.getAllBackgrounds === "function" ? origApi.getAllBackgrounds() : null)
        || origApi.BACKGROUNDS_55E
        || origApi.BACKGROUNDS
        || origApi.LIST
        || [];
      const found = list.find((o) => o && (norm(o.id) === norm(oid) || norm(o.name) === norm(oid)));
      if (found) return found;
    }
    return { id: oid, name: String(oid) };
  }

  function getClassAsiMilestones(classId) {
    const cid = norm(classId);
    if (cid === "guerreiro" || cid === "lutador") return [4, 6, 8, 12, 14, 16, 19];
    if (cid === "ladino" || cid === "shinobi" || cid === "curandeiro") return [4, 8, 10, 12, 16, 19];
    return [4, 8, 12, 16, 19];
  }

  function getEvolutionBudgetSafe(prof) {
    const st = getStore();
    if (st && typeof st.getEvolutionBudget === "function") {
      const b = st.getEvolutionBudget(prof);
      if (b && Number.isFinite(Number(b.available))) return b;
    }

    const ch = (prof && prof.character) || {};
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    let earned = 0;
    classes.forEach((ce) => {
      if (!ce) return;
      const lvl = Number(ce.level) || 0;
      getClassAsiMilestones(ce.classId).forEach((g) => { if (lvl >= g) earned += 1; });
    });

    const asiSpent = Array.isArray(ch.asiHistory) ? ch.asiHistory.length : 0;
    const featSpent = (ch.feats || []).filter((f) => {
      if (!f) return false;
      const def = resolveFeatDef(f);
      const cat = norm((def && def.category) || (typeof f === "object" && f.category) || "");
      const src = norm((typeof f === "object" && f.source) || "");
      const isFreeObj = typeof f === "object" && Boolean(f.freeGrant);
      if (isFreeObj || cat === "origem" || cat === "estilo" || src.includes("origem") || src.includes("especie") || src.includes("humano") || src.includes("estilo") || src.includes("mestre")) {
        return false;
      }
      if (typeof f === "object" && f.spentBudget === true) return true;
      return cat === "geral" || cat === "epica";
    }).length;

    const spent = asiSpent + featSpent;
    return { earned, spent, available: Math.max(0, earned - spent), asiSpent, featSpent };
  }

  function getFightingStyleBudget(prof) {
    const ch = (prof && prof.character) || {};
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    let earned = 0;

    classes.forEach((ce) => {
      if (!ce) return;
      const cid = norm(ce.classId);
      const lvl = Number(ce.level) || 0;
      const sub = norm(ce.subclass || "");
      if (cid === "guerreiro" && lvl >= 1) {
        earned += 1;
        if ((sub.includes("campeao") || sub.includes("champion")) && lvl >= 7) earned += 1;
      } else if (cid === "paladino" && lvl >= 2) earned += 1;
      else if (cid === "patrulheiro" && lvl >= 2) earned += 1;
      else if (cid === "bardo" && (sub.includes("espadas") || sub.includes("swords")) && lvl >= 3) earned += 1;
    });

    const featStyles = (ch.feats || []).filter((f) => {
      if (!f) return false;
      const def = resolveFeatDef(f);
      const cat = norm((def && def.category) || (typeof f === "object" && f.category) || "");
      const src = norm((typeof f === "object" && f.source) || "");
      return cat === "estilo" || src.includes("estilo de luta");
    }).length;

    const sealedStyles = Object.keys(ch.sealedDecisions || {}).filter((k) => {
      const kn = norm(k);
      return kn.includes("fighting_style") || kn.includes("estilo_luta") || kn.includes("estilo-de-luta");
    }).length;

    const spent = Math.max(featStyles, sealedStyles);
    return { earned, spent, available: Math.max(0, earned - spent) };
  }

  function evaluateFeatAcquisition(feat, ev, totalLvl, budget, styleBudget, gmMode) {
    if (!feat) return { canPick: false, reason: "Talento inválido.", costsBudget: false, usesStyleSlot: false };
    const cat = norm(feat.category || "geral");

    if (ev && ev.alreadyOwned && !feat.repeatable) {
      return { canPick: false, reason: "Você já possui este talento.", costsBudget: false, usesStyleSlot: false };
    }
    if (gmMode) {
      return {
        canPick: true,
        reason: "",
        costsBudget: (cat === "geral" || cat === "epica") && budget.available > 0,
        usesStyleSlot: cat === "estilo" && styleBudget.available > 0
      };
    }
    if (cat === "origem") {
      return { canPick: false, reason: "Talentos de Origem são exclusivos da Criação do Personagem (ou concessão do Mestre).", costsBudget: false, usesStyleSlot: false };
    }
    if (cat === "estilo") {
      if (styleBudget.available <= 0) return { canPick: false, reason: "Sem escolha de Estilo de Luta pendente (Guerreiro Nv. 1, Paladino/Patrulheiro Nv. 2+, Bardo das Espadas Nv. 3+ ou Campeão Nv. 7+).", costsBudget: false, usesStyleSlot: false };
      if (ev && !ev.ok) return { canPick: false, reason: (ev.reasons || []).join(" • ") || "Pré-requisitos não atendidos.", costsBudget: false, usesStyleSlot: false };
      return { canPick: true, reason: "", costsBudget: false, usesStyleSlot: true };
    }
    if (cat === "epica") {
      if (totalLvl < 19) return { canPick: false, reason: "Dádivas Épicas exigem Nível Total 19+.", costsBudget: true, usesStyleSlot: false };
      if (budget.available <= 0) return { canPick: false, reason: "Sem Ponto de Evolução disponível para Dádiva Épica.", costsBudget: true, usesStyleSlot: false };
      if (ev && !ev.ok) return { canPick: false, reason: (ev.reasons || []).join(" • ") || "Pré-requisitos não atendidos.", costsBudget: true, usesStyleSlot: false };
      return { canPick: true, reason: "", costsBudget: true, usesStyleSlot: false };
    }
    if (budget.available <= 0) {
      return { canPick: false, reason: "Sem Ponto de Evolução disponível (ganhos em Nv. 4, 8, 12, 16, 19; Guerreiro 6/14; Ladino 10).", costsBudget: true, usesStyleSlot: false };
    }
    if (ev && !ev.ok) return { canPick: false, reason: (ev.reasons || []).join(" • ") || "Pré-requisitos não atendidos.", costsBudget: true, usesStyleSlot: false };
    return { canPick: true, reason: "", costsBudget: true, usesStyleSlot: false };
  }

  function pushTimeline(prof, title, text) {
    const st = getStore();
    if (!prof) return;
    if (!prof.chronicle) prof.chronicle = { timeline: [] };
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    prof.chronicle.timeline.unshift({
      id: (st && typeof st.genId === "function") ? st.genId("ev") : `ev_${Date.now()}`,
      day: (camp && camp.time && camp.time.day) || 1,
      dateBr: (st && typeof st.nowShortBr === "function") ? st.nowShortBr() : "",
      kind: "level_up",
      title,
      text
    });
  }

  function getSubclassesNormalized(clsDef) {
    if (!clsDef) return [];
    const raw = clsDef.subclasses || clsDef.archetypes || [];
    if (!Array.isArray(raw)) return [];
    return raw.map((sb) => {
      if (typeof sb === "string") return { id: sb, name: sb, summary: "" };
      return { id: sb.id || sb.name, name: sb.name || sb.id, summary: sb.summary || sb.desc || "" };
    }).filter((x) => x.name);
  }

  function getAwakenedRelics(prof) {
    const byId = (prof && prof.relics && prof.relics.byItemId) || {};
    return Object.keys(byId)
      .map((k) => Object.assign({ _itemKey: k }, byId[k]))
      .filter((r) => r && Number(r.grau) >= 1)
      .sort((a, b) => (Number(b.grau) || 0) - (Number(a.grau) || 0));
  }

  function getRelicTrilhasForProfile(prof) {
    const awakened = getAwakenedRelics(prof);
    const mainRelic = awakened.find((r) => Number(r.grau) >= 2) || awakened[0] || null;
    let mainRelicInvItem = null;
    let trilhas = RELIC_TRILHAS_FALLBACK;

    if (mainRelic && prof && prof.inventory && Array.isArray(prof.inventory.items)) {
      const targetId = mainRelic.itemInstanceId || mainRelic._itemKey;
      mainRelicInvItem = prof.inventory.items.find((it) => it && it.id === targetId) || null;
      const armApi = getArmas();
      const refId = mainRelicInvItem && (mainRelicInvItem.weaponId || mainRelicInvItem.armorId || mainRelicInvItem.shieldId || mainRelicInvItem.focusId);
      const wDef = (armApi && refId)
        ? (typeof armApi.resolveItem === "function" ? armApi.resolveItem(refId) : (typeof armApi.getById === "function" ? armApi.getById(refId) : null))
        : null;
      if (wDef && Array.isArray(wDef.trilhas) && wDef.trilhas.length) trilhas = wDef.trilhas;
      else if (wDef && Array.isArray(wDef.paths) && wDef.paths.length) trilhas = wDef.paths;
    }
    return { mainRelic, mainRelicInvItem, trilhas };
  }

  function getActiveTitlesList(prof) {
    const titApi = getTitles();
    if (titApi && typeof titApi.getActiveTitles === "function") {
      try {
        const list = titApi.getActiveTitles(prof);
        if (Array.isArray(list)) return list;
      } catch (_) {}
    }
    const raw = Array.isArray(prof && prof.titles)
      ? prof.titles.filter((entry) => entry && !entry.revoked)
      : ((prof && prof.titles && Array.isArray(prof.titles.active)) ? prof.titles.active : []);
    return raw.map((entry) => {
      const id = typeof entry === "string" ? entry : (entry && (entry.id || entry.titleId));
      const def = titApi && typeof titApi.getById === "function" ? titApi.getById(id) : null;
      return def || { id, name: (typeof entry === "object" && entry.name) || id || "Título" };
    }).filter(Boolean);
  }

  function getMountsInInventory(prof) {
    const prereq = getPrereq();
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    if (prereq && typeof prereq.isMountOrAnimalItem === "function") {
      return items.filter((it) => prereq.isMountOrAnimalItem(it));
    }
    return items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      const c = norm(it.category);
      const n = norm(it.name);
      if (["sela", "arreio", "alforje", "barda", "estabulo", "forragem", "carroca", "carruagem"].some((t) => n.includes(t))) return false;
      return c === "mount" || n.includes("cavalo") || n.includes("ponei") || n.includes("mula") || n.includes("camelo") || n.includes("mastim") || n.includes("elefante") || n.includes("grifo");
    });
  }

  /* --------------------------------------------------------------------------
     2. PRÉVIA DO PRÓXIMO NÍVEL (PLANEJAMENTO DE SUBIDA DE NÍVEL)
     -------------------------------------------------------------------------- */
  function buildNextLevelPreviewHtml(prof, clsApi, spApi, totalLvl, xpProg) {
    if (!prof || !prof.character || totalLvl >= 20) return "";
    const ch = prof.character;
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const focusIdx = ui.treeClassIdx < classes.length ? ui.treeClassIdx : 0;
    const entry = classes[focusIdx] || classes[0];
    if (!entry) return "";

    const clsDef = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    const clsName = (clsDef && clsDef.name) || entry.classId;
    const nextTotalLvl = totalLvl + 1;
    const nextClassLvl = (Number(entry.level) || 1) + 1;
    const hitDie = Number(clsDef && clsDef.hitDie) || 8;
    const finals = getEffectiveAttrs(prof);
    const conMod = getMod(finals.CON);
    const isDwarf = norm(ch.speciesId) === "anao";
    const hasTough = (ch.feats || []).some((f) => {
      const k = norm(typeof f === "string" ? f : (f && (f.id || f.name)));
      return k === "vigoroso" || k === "tough";
    });
    const avgGain = Math.max(1, Math.floor(hitDie / 2) + 1 + conMod + (isDwarf ? 1 : 0) + (hasTough ? 2 : 0));

    const curBp = getBpSafe(totalLvl);
    const nextBp = getBpSafe(nextTotalLvl);
    const subGate = Number(clsDef && clsDef.subclassLevel) || 3;
    const needsSub = !entry.subclass && nextClassLvl >= subGate;
    const grantsAsi = getClassAsiMilestones(entry.classId).includes(nextClassLvl);
    const tierUp = nextTotalLvl === 5 ? "📘 Tomo de Ferro e Prata"
      : (nextTotalLvl === 11 ? "📙 Grimório de Couro e Ouro"
        : (nextTotalLvl === 17 ? "🌌 Códice Estelar" : ""));

    const nextFeats = ((clsDef && Array.isArray(clsDef.progression)) ? clsDef.progression : [])
      .filter((p) => Number(p.lvl) === nextClassLvl);
    const nextSubFeats = (entry.subclass && clsDef && clsDef.subclassDetails && Array.isArray(clsDef.subclassDetails[entry.subclass]))
      ? clsDef.subclassDetails[entry.subclass].filter((sf) => Number(sf.lvl) === nextClassLvl)
      : [];
    const spMilestones = (spApi && typeof spApi.getLevelUpDecisions === "function")
      ? spApi.getLevelUpDecisions(ch.speciesId, nextTotalLvl, ch.subraceId)
      : [];

    const highlights = [
      `❤️ +${avgGain} PV (média d${hitDie} + CON${isDwarf ? " + Anão" : ""}${hasTough ? " + Vigoroso" : ""})`
    ];
    if (nextBp > curBp) highlights.push(`⬆️ BP +${curBp} → +${nextBp}`);
    if (needsSub) highlights.push(`🔱 Escolha de Subclasse`);
    if (grantsAsi) highlights.push(`🌳 Marco: ASI / Talento / Relíquia`);
    if (tierUp) highlights.push(tierUp);

    return `
      <details class="parchment-box" style="margin-bottom:0.75rem; border-color:${xpProg.canLevelUp ? "var(--gold)" : "var(--steel)"};" ${xpProg.canLevelUp ? "open" : ""}>
        <summary style="cursor:pointer; font-weight:800; font-size:0.86rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.4rem;">
          <span>🔭 Prévia do Próximo Nível — ${esc(clsName)} Nv. ${nextClassLvl} (Total ${nextTotalLvl})</span>
          <span class="badge ${xpProg.canLevelUp ? "badge-gold" : "badge-steel"}">
            ${xpProg.canLevelUp ? "✨ Pronto para Ascender!" : `Faltam ${xpProg.xpRemaining.toLocaleString("pt-BR")} XP`}
          </span>
        </summary>
        <div style="margin-top:0.5rem;">
          <div class="tag-list" style="margin-bottom:0.45rem;">
            ${highlights.map((h) => `<span class="badge badge-ink">${esc(h)}</span>`).join("")}
          </div>
          ${(nextFeats.length || nextSubFeats.length || spMilestones.length) ? `
            <div style="display:flex; flex-direction:column; gap:0.25rem; font-size:0.8rem;">
              ${nextFeats.map((f) => `<div><strong>• ${esc(f.name)}:</strong> ${esc(f.desc || f.summary || "")}</div>`).join("")}
              ${nextSubFeats.map((sf) => `<div style="color:var(--arcane);"><strong>★ [${esc(entry.subclass)}] ${esc(sf.name)}:</strong> ${esc(sf.desc || "")}</div>`).join("")}
              ${spMilestones.map((ms) => `<div><strong>🧬 ${esc(ms.title)}:</strong> ${esc(ms.desc)}</div>`).join("")}
            </div>` : `<div class="muted-note" style="font-size:0.79rem;">Progressão de Dados de Vida, espaços de magia e recursos da classe.</div>`}
          ${xpProg.canLevelUp ? `
            <div style="text-align:right; margin-top:0.5rem;">
              <button type="button" id="btn-jn-prev-ascend" class="btn btn-gold btn-sm">✨ Abrir Ritual de Ascensão agora</button>
            </div>` : ""}
        </div>
      </details>`;
  }

  /* --------------------------------------------------------------------------
     3. CONSTRUTOR DA ÁRVORE DA ALMA UNIFICADA (6 RAMOS — 2880×1440 • BLINDADO)
     -------------------------------------------------------------------------- */
  function buildSoulTreeConfig(prof, clsApi, spApi, totalLvl, gmMode) {
    const ch = prof.character;
    const prereq = getPrereq();
    const sheet = getSheet();
    const banApi = getBancadas();
    const soulTree = getSoulTree();
    const classes = ch.classes || [];
    const focusIdx = ui.treeClassIdx < classes.length ? ui.treeClassIdx : 0;
    const entry = classes[focusIdx] || classes[0];
    const clsDef = entry && clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    const clsLvl = Math.max(1, Number(entry && entry.level) || 1);
    const clsName = (clsDef && clsDef.name) || (entry && entry.classId) || "Classe";
    const subGate = Number(clsDef && clsDef.subclassLevel) || 3;
    const subclasses = getSubclassesNormalized(clsDef);
    const clsTheme = soulTree && typeof soulTree.resolveClassTheme === "function"
      ? soulTree.resolveClassTheme(entry ? entry.classId : "default")
      : { accent: "#facc15", accentGlow: "#fde047", bgBot: "#2b2006", emblem: "🌱" };

    const isOpen = ui.treeViewMode === "open" || gmMode;
    const showLost = isOpen || ui.showLostBranches;
    const fogHorizon = Math.min(20, Math.max(clsLvl + 2, clsLvl < subGate ? subGate : clsLvl + 2));
    const maxLvl = isOpen ? 20 : fogHorizon;

    const W = 3000;
    const H = 1640;
    const ROOT_X = 1500;
    const ROOT_Y = 1455;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (from, to, bough, state, curve, extra) => {
      edges.push(Object.assign({ fromId: from.id, toId: to.id, bough, state, curve: curve || "organic" }, extra || {}));
    };

    const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const orig = resolveOriginObj(ch);
    const finals = getEffectiveAttrs(prof);
    const awakenedRelics = getAwakenedRelics(prof);
    const activeTitles = getActiveTitlesList(prof);
    const budget = getEvolutionBudgetSafe(prof);

    let snap = null;
    if (sheet && typeof sheet.buildSheetSnapshot === "function") {
      try { snap = sheet.buildSheetSnapshot(prof); } catch (_) { snap = null; }
    }

    // ==================== RAIZ CENTRAL ====================
    const rootNodeObj = addNode({
      id: "soul_root",
      x: ROOT_X,
      y: ROOT_Y,
      r: 38,
      bough: "root",
      alwaysVisible: true,
      status: "reached",
      icon: "✦",
      badge: `Nv.${totalLvl}`,
      shortLabel: trunc(ch.name || "Herói", 16),
      title: `Raiz da Alma — ${ch.name || "Aventureiro"}`,
      subtitle: `${(sp && sp.name) || ch.speciesId || "Espécie"} • ${orig ? orig.name : "Origem"} • ${clsName} Nv.${clsLvl} (Total ${totalLvl}/20)`,
      desc: "Núcleo unificado da sua ficha: Linhagem/Talentos, Grimório, Companheiros, Classe (1–20), Relíquias/Títulos e 9 Bancadas. Use pinça/zoom, Tela Cheia ou isole qualquer ramo acima.",
      details: [
        `Atributos: ${ATTR_KEYS.map((k) => `${k} ${finals[k]}`).join(" • ")}`,
        `Bônus de Proficiência: +${getBpSafe(totalLvl)}`,
        `Classes: ${classes.map((c) => `${c.classId} ${c.level}${c.subclass ? ` (${c.subclass})` : ""}`).join(" / ")}`
      ]
    });

    /* ========================================================================
       RAMO 1 (EXTREMA ESQUERDA): LINHAGEM, ESPÉCIE, ORIGEM, ASI & TALENTOS
       Cresce do tronco para a esquerda e para cima formando o braço ocidental da copa
       ======================================================================== */
    const leftEntry = addNode({
      id: "bough_left_root",
      x: 965,
      y: 965,
      r: 26,
      bough: "left",
      status: "reached",
      icon: "✿",
      badge: "",
      shortLabel: trunc((sp && sp.name) || "Espécie", 15),
      title: `Linhagem & Espécie: ${(sp && sp.name) || ch.speciesId || "Espécie"}`,
      subtitle: spApi && spApi.buildSummary ? spApi.buildSummary(ch.speciesId, ch.subraceId) : "Raízes Biológicas",
      desc: (sp && (sp.summary || sp.flavor)) || "Características herdadas da sua espécie e origem.",
      details: ((sp && sp.traits) || []).map((t) => `${t.name}: ${t.desc || ""}`)
    });
    addEdge(rootNodeObj, leftEntry, "left", "active", "organic", { isPrimaryBough: true, tapered: true });

    const subraces = (sp && Array.isArray(sp.subraces)) ? sp.subraces : [];
    if (subraces.length) {
      const pickedSubId = ch.subraceId || "";
      const pickedSub = subraces.find((s) => norm(s.id) === norm(pickedSubId) || norm(s.name) === norm(pickedSubId)) || subraces[0];
      const chosenSubNode = addNode({
        id: `subrace_${pickedSub.id || "main"}`,
        x: 745,
        y: 1035,
        r: 20,
        bough: "left",
        status: "reached",
        icon: "✦",
        badge: "✓",
        shortLabel: trunc(pickedSub.name, 15),
        title: `Linhagem Escolhida: ${pickedSub.name}`,
        subtitle: `Sub-raça de ${(sp && sp.name) || "Espécie"}`,
        desc: pickedSub.desc || pickedSub.summary || "Linhagem racial ativa do personagem.",
        details: (pickedSub.traits || []).map((t) => `${t.name}: ${t.desc || ""}`)
      });
      addEdge(leftEntry, chosenSubNode, "left", "active", "organic");

      if (showLost) {
        const lostSubs = subraces.filter((s) => s !== pickedSub).slice(0, 5);
        lostSubs.forEach((ls, idx) => {
          const lx = 515 + (idx % 2) * 95;
          const ly = 965 - Math.floor(idx / 2) * 74;
          const lNode = addNode({
            id: `subrace_lost_${ls.id || idx}`,
            x: lx,
            y: ly,
            r: 13,
            bough: "left",
            status: "lost",
            icon: "⊘",
            badge: "",
            shortLabel: trunc(ls.name, 13),
            title: `Ramo Perdido — ${ls.name}`,
            subtitle: `Linhagem não escolhida de ${(sp && sp.name) || "Espécie"}`,
            desc: ls.desc || ls.summary || "Esta linhagem alternativa deixou de estar disponível quando sua herança racial foi definida.",
            details: ["Caminho selado na Criação do Personagem."]
          });
          addEdge(leftEntry, lNode, "left", "lost", "organic");
        });
      }
    }

    const originFeats = (ch.feats || []).filter((f) => {
      if (!f) return false;
      const def = resolveFeatDef(f);
      const cat = norm((def && def.category) || (typeof f === "object" && f.category) || "");
      const src = norm((typeof f === "object" && f.source) || "");
      return cat === "origem" || src.includes("origem") || src.includes("especie") || src.includes("humano");
    });
    const origNode = addNode({
      id: "left_origin",
      x: 780,
      y: 915,
      r: 20,
      bough: "left",
      status: "reached",
      icon: "§",
      badge: originFeats.length ? `${originFeats.length}` : "",
      shortLabel: trunc((orig && orig.name) || "Origem", 15),
      title: `Origem: ${(orig && orig.name) || "Personalizada"}`,
      subtitle: "Antecedente & Talentos de Origem",
      desc: (orig && orig.flavor) || "História pregressa que moldou suas primeiras perícias e talento inicial.",
      details: originFeats.length
        ? originFeats.map((f) => {
            const d = resolveFeatDef(f);
            return `• ${(d && d.name) || (typeof f === "string" ? f : f.name)}: ${(d && d.summary) || ""}`;
          })
        : ["Nenhum talento de origem registrado."]
    });
    addEdge(leftEntry, origNode, "left", "active", "organic");

    const asiGates = getClassAsiMilestones(entry ? entry.classId : "guerreiro");
    const asiList = Array.isArray(ch.asiHistory) ? ch.asiHistory : [];
    const budgetFeats = (ch.feats || []).filter((f) => {
      if (!f || typeof f !== "object") return false;
      const def = resolveFeatDef(f);
      const cat = norm((def && def.category) || f.category || "");
      if (cat === "origem" || cat === "estilo") return false;
      return cat === "geral" || cat === "epica" || f.spentBudget === true;
    });

    const spentRecords = [
      ...asiList.map((a) => ({
        kind: "asi",
        level: Number(a.level) || 4,
        label: Object.keys(a.changes || {}).map((k) => `+${a.changes[k]} ${k}`).join(" / ") || "ASI +2",
        summary: "Melhoria de Atributo selada neste marco."
      })),
      ...budgetFeats.map((f) => {
        const def = resolveFeatDef(f);
        return {
          kind: "feat",
          level: Number(f.level) || 4,
          label: (def && def.name) || f.name,
          summary: (def && def.summary) || "Talento selado neste marco."
        };
      })
    ].sort((a, b) => a.level - b.level);

    let prevLeftAsi = leftEntry;
    asiGates.forEach((gateLvl, idx) => {
      if (!isOpen && gateLvl > maxLvl) return;
      const t = asiGates.length > 1 ? idx / (asiGates.length - 1) : 0;
      // Arco frondoso abrindo para fora-esquerda e curvando para a copa superior
      const ax = Math.round(765 - Math.sin(t * Math.PI * 0.85) * 355 - t * 95);
      const ay = Math.round(975 - t * 655);

      const reached = clsLvl >= gateLvl;
      const rec = spentRecords[idx] || null;
      const isEpicGate = gateLvl >= 19;
      const status = reached ? (rec ? "reached" : "pending") : "future";

      const asiNode = addNode({
        id: `left_asi_${gateLvl}`,
        x: ax,
        y: ay,
        r: isEpicGate ? 24 : 20,
        bough: "left",
        status,
        icon: isEpicGate ? "👑" : (rec ? (rec.kind === "asi" ? "📈" : "🏆") : "★"),
        badge: `Nv.${gateLvl}`,
        shortLabel: rec ? trunc(rec.label, 15) : (isEpicGate ? "Dádiva Épica" : `Marco Nv.${gateLvl}`),
        title: isEpicGate ? `Ápice de Talento / Dádiva Épica (Nv. ${gateLvl})` : `Marco de Evolução — Nível ${gateLvl}`,
        subtitle: rec ? `Selado: ${rec.label}` : (reached ? "Ponto de Evolução disponível!" : `Desbloqueia no Nível ${gateLvl} de ${clsName}`),
        desc: rec
          ? rec.summary
          : (reached
              ? "Você alcançou este marco de evolução. Escolha +2 em Atributos (ASI) ou um Talento elegível."
              : "Ao alcançar este nível de classe, você ganhará +1 Ponto de Evolução para investir em ASI ou Talento."),
        details: [
          `Orçamento atual: ${budget.available} ponto(s) disponível(is) (${budget.spent}/${budget.earned} usados).`,
          isEpicGate ? "No Nível 19+ também libera Dádivas Épicas (teto de atributo 30)." : "Permite +2 em 1 atributo, +1/+1 em 2 atributos ou 1 Talento Geral."
        ],
        action: reached && !rec ? { kind: "open_talentos" } : null
      });
      addEdge(prevLeftAsi, asiNode, "left", reached ? (rec ? "active" : "pending") : "future", "organic");

      if (showLost && reached && rec) {
        const altLabel = rec.kind === "asi" ? "Talento Alternativo" : "ASI (+2 Atrib.)";
        const lostAlt = addNode({
          id: `left_asi_lost_${gateLvl}`,
          x: Math.max(82, ax - 124),
          y: ay + 14,
          r: 13,
          bough: "left",
          status: "lost",
          icon: "⊘",
          badge: "",
          shortLabel: trunc(altLabel, 14),
          title: `Ramo Perdido — ${altLabel} (Nv. ${gateLvl})`,
          subtitle: `Alternativa não escolhida no Marco Nv. ${gateLvl}`,
          desc: rec.kind === "asi"
            ? `Neste marco você optou por ${rec.label}, deixando de pegar um Talento Geral.`
            : `Neste marco você optou pelo talento ${rec.label}, abrindo mão do aumento direto de +2 em Atributos.`,
          details: ["Cada marco de evolução permite apenas uma das duas vias."]
        });
        addEdge(asiNode, lostAlt, "left", "lost", "organic");
      }

      prevLeftAsi = asiNode;
    });

    /* ========================================================================
       RAMO 2 (MEIO-ESQUERDA): 🔮 GRIMÓRIO, MAGIAS & CÍRCULOS (0º–9º)
       ======================================================================== */
    const spState = prof.spells || {};
    const spellInfo = normalizeSpellInfoSafe(snap, prof);
    let prereqMagic = false;
    if (prereq && typeof prereq.hasSpellcastingAccess === "function") {
      try { prereqMagic = Boolean(prereq.hasSpellcastingAccess(prof)); } catch (_) { prereqMagic = false; }
    }
    const hasMagicAccess = Boolean(spellInfo.hasCasting || prereqMagic);
    const cantripCount = Array.isArray(spState.cantripIds) ? spState.cantripIds.length : 0;
    const preparedCount = Array.isArray(spState.preparedIds) ? spState.preparedIds.length : 0;
    const innateExtrasCount = Array.isArray(spState.extraAlwaysPrepared) ? spState.extraAlwaysPrepared.length : 0;
    const castHeaderTxt = spellInfo.castingClasses.length
      ? spellInfo.castingClasses.map((cc) => `${cc.className} (${cc.attrKey}): CD ${cc.saveDC} • Atq ${fmtMod(cc.attackBonus)}`).join(" | ")
      : (hasMagicAccess ? "Conjuração Inata / Talento" : "Nenhuma fonte de conjuração ativa");

    const magicEntry = addNode({
      id: "bough_magic_root",
      x: 1155,
      y: 845,
      r: 25,
      bough: "magic",
      status: hasMagicAccess ? "reached" : "future",
      icon: "✧",
      badge: hasMagicAccess ? `${cantripCount + preparedCount}` : "•",
      shortLabel: "Grimório",
      title: "Ramo Arcano & Divino — Grimório & Círculos",
      subtitle: castHeaderTxt,
      desc: hasMagicAccess
        ? (spellInfo.concentration ? `Concentração ativa: ${spellInfo.concentration}. Explore seus círculos de magia acima ou abra o Grimório completo.` : "Visão panorâmica de Truques, Círculos de Magia (1º–9º), Pacto e Magias Inatas.")
        : "Desbloqueia automaticamente ao ganhar nível em classe conjuradora, traço de espécie inata ou talento como Iniciado em Magia.",
      details: hasMagicAccess
        ? [
            `Truques conhecidos: ${cantripCount}`,
            `Magias preparadas/conhecidas: ${preparedCount}`,
            `Extras/Talentos: ${innateExtrasCount}`
          ]
        : [],
      action: hasMagicAccess ? { kind: "open_grimorio" } : null
    });
    addEdge(rootNodeObj, magicEntry, "magic", hasMagicAccess ? "active" : "future", "organic", { isPrimaryBough: true, tapered: true });

    if (hasMagicAccess) {
      const cantNode = addNode({
        id: "magic_circle_0",
        x: 945,
        y: 880,
        r: 19,
        bough: "magic",
        status: cantripCount > 0 ? "reached" : "pending",
        icon: "0º",
        badge: `${cantripCount}`,
        shortLabel: `Truques (${cantripCount})`,
        title: "Truques (Círculo 0 — À Vontade)",
        subtitle: `${cantripCount} truque(s) no Grimório • 0 espaços`,
        desc: "Truques podem ser conjurados à vontade sem consumir espaços de magia.",
        action: { kind: "open_grimorio" }
      });
      addEdge(magicEntry, cantNode, "magic", cantripCount > 0 ? "active" : "pending", "organic");

      const innateNode = addNode({
        id: "magic_innate",
        x: 1080,
        y: 840,
        r: 17,
        bough: "magic",
        status: innateExtrasCount > 0 ? "reached" : "future",
        icon: "✦",
        badge: `${innateExtrasCount}`,
        shortLabel: "Inatas/Extras",
        title: "Magias Inatas, Talentos & Títulos",
        subtitle: `${innateExtrasCount} magia(s) extra(s) registrada(s)`,
        desc: "Magias concedidas pela Espécie, por Talentos (ex.: Iniciado em Magia) ou por Títulos.",
        action: { kind: "open_grimorio" }
      });
      addEdge(magicEntry, innateNode, "magic", innateExtrasCount > 0 ? "active" : "future", "organic");

      let highestUnlockedCircle = 0;
      for (let c = 1; c <= 9; c++) {
        if ((spellInfo.standard[c - 1] || 0) > 0 || (spellInfo.pact.slots > 0 && spellInfo.pact.circle >= c)) {
          highestUnlockedCircle = c;
        }
      }
      const classMaxCircle = clsDef && clsDef.casterType === "full" ? 9
        : (clsDef && (clsDef.casterType === "half" || clsDef.casterType === "pact") ? 5
          : (clsDef && clsDef.casterType === "third" ? 4 : Math.max(1, highestUnlockedCircle)));
      const circlesToDraw = isOpen ? Math.max(highestUnlockedCircle, classMaxCircle) : Math.max(1, highestUnlockedCircle);

      let prevMagicNode = magicEntry;
      for (let c = 1; c <= circlesToDraw; c++) {
        const maxStd = spellInfo.standard[c - 1] || 0;
        const spentStd = Math.max(0, Math.min(maxStd, Number(spState.slotsSpent && spState.slotsSpent[c]) || 0));
        const availStd = maxStd - spentStd;
        const isPactC = spellInfo.pact.slots > 0 && spellInfo.pact.circle === c;
        const pactAvail = isPactC ? Math.max(0, spellInfo.pact.slots - (Number(spState.pactSpent) || 0)) : 0;

        const unlocked = maxStd > 0 || isPactC || c <= highestUnlockedCircle;
        const slotTxt = maxStd > 0 ? `${availStd}/${maxStd}` : (isPactC ? `P:${pactAvail}/${spellInfo.pact.slots}` : "—");

        const t = circlesToDraw > 1 ? (c - 1) / (circlesToDraw - 1) : 0;
        // Ramo arcano sobe em arco gracioso para esquerda-cima e fecha em copa
        const mx = Math.round(975 - Math.sin(t * Math.PI * 0.92) * 215 + (c % 2 === 0 ? -36 : 36));
        const my = Math.round(810 - t * 565);

        const cNode = addNode({
          id: `magic_circle_${c}`,
          x: mx,
          y: my,
          r: unlocked ? 20 : 15,
          bough: "magic",
          status: !unlocked ? "future" : ((availStd > 0 || pactAvail > 0) ? "reached" : "pending"),
          icon: unlocked ? `${c}º` : "•",
          badge: slotTxt,
          shortLabel: `${c}º Círculo`,
          title: `Magias de ${c}º Círculo`,
          subtitle: unlocked
            ? `Espaços disponíveis: ${slotTxt}${isPactC ? " (Recarrega em Descanso Curto)" : " (Recarrega em Descanso Longo)"}`
            : `Círculo futuro — desbloqueia em níveis superiores de conjurador`,
          desc: unlocked
            ? "Abra o Grimório para preparar, favoritar ou gastar espaços deste círculo."
            : "Continue evoluindo sua classe conjuradora para liberar espaços deste círculo.",
          action: { kind: "open_grimorio" }
        });
        addEdge(prevMagicNode, cNode, "magic", unlocked ? ((availStd > 0 || pactAvail > 0) ? "active" : "pending") : "future", "organic");
        prevMagicNode = cNode;
      }
    }

    /* ========================================================================
       RAMO 3 (ESQUERDA INTERNA): 🐾 COMPANHEIROS, FORMA SELVAGEM & MONTARIAS
       ======================================================================== */
    let rawCompEl = null;
    if (prereq && typeof prereq.getCompanionEligibility === "function") {
      try { rawCompEl = prereq.getCompanionEligibility(prof); } catch (_) { rawCompEl = null; }
    }
    const compEl = Object.assign({
      hasTab: false, canFamiliar: false, canPactChain: false,
      canWildShape: false, wildShapeMaxCr: 0, wildShapeAllowSwim: false, wildShapeAllowFly: false,
      canRangerBeast: false, canSteed: false, canArtificerConstruct: false, canSummonSpell: false
    }, rawCompEl || {});

    const ownedCompanions = Array.isArray(prof.companions) ? prof.companions.filter(Boolean) : [];
    const mountsList = getMountsInInventory(prof);
    const hasCompBranch = Boolean(compEl.hasTab || ownedCompanions.length > 0 || mountsList.length > 0);
    const totalCompCount = ownedCompanions.length + mountsList.length;

    const compEntry = addNode({
      id: "bough_comp_root",
      x: 1300,
      y: 745,
      r: 24,
      bough: "companions",
      status: hasCompBranch ? "reached" : "future",
      icon: "◈",
      badge: totalCompCount > 0 ? `${totalCompCount}` : (hasCompBranch ? "OK" : "•"),
      shortLabel: "Companheiros",
      title: `Companheiros, Familiares & Montarias (${totalCompCount} ativo[s])`,
      subtitle: hasCompBranch ? "Vínculos bestiais, constructos, formas selvagens e montarias" : "Desbloqueia via classe (Druida, Patrulheiro, Paladino, Artífice, Bruxo, Mago) ou montaria",
      desc: hasCompBranch
        ? "Gerencie PV, CA e habilidades dos seus companheiros ativos ou invoque novas criaturas elegíveis (modo Zero-Spoiler)."
        : "Ao adquirir montaria no Inventário ou desbloquear características de Familiar, Forma Selvagem, Fera ou Constructo, este ramo floresce.",
      details: [
        ...(compEl.canWildShape ? [`Forma Selvagem: ND máx. ${compEl.wildShapeMaxCr}${compEl.wildShapeAllowSwim ? " • Natação" : ""}${compEl.wildShapeAllowFly ? " • Voo" : ""}`] : []),
        ...(compEl.canFamiliar ? [`Familiar${compEl.canPactChain ? " (Pacto da Corrente)" : ""}`] : []),
        ...(compEl.canRangerBeast ? ["Companheiro Animal (Patrulheiro)"] : []),
        ...(compEl.canSteed ? ["Montaria Sagrada (Paladino)"] : []),
        ...(compEl.canArtificerConstruct ? ["Constructo / Defensor (Artífice)"] : []),
        ...(mountsList.length ? [`Montaria(s) no Inventário: ${mountsList.map((m) => m.name).join(", ")}`] : [])
      ],
      action: hasCompBranch ? { kind: "open_companheiros" } : null
    });
    addEdge(rootNodeObj, compEntry, "companions", hasCompBranch ? "active" : "future", "organic", { isPrimaryBough: true, tapered: true });

    if (hasCompBranch) {
      const compTraits = [];
      if (compEl.canWildShape) {
        compTraits.push({
          id: "comp_wildshape", icon: "◈", short: `Selvagem ND${compEl.wildShapeMaxCr}`,
          title: `Forma Selvagem (ND até ${compEl.wildShapeMaxCr})`,
          sub: `${compEl.wildShapeAllowSwim ? "Natação ✓" : "Sem natação"} • ${compEl.wildShapeAllowFly ? "Voo ✓" : "Sem voo"}`,
          desc: "Transformação bestial disponível na sub-aba Companheiros com filtro Zero-Spoiler."
        });
      }
      if (compEl.canFamiliar) {
        compTraits.push({
          id: "comp_familiar", icon: "✦", short: compEl.canPactChain ? "Pacto Corrente" : "Familiar",
          title: compEl.canPactChain ? "Familiar do Pacto da Corrente" : "Vínculo de Familiar",
          sub: "Espírito aliado vinculado ao conjurador",
          desc: "Permite invocar e controlar seu Familiar diretamente pela sub-aba Companheiros."
        });
      }
      if (compEl.canRangerBeast) {
        compTraits.push({ id: "comp_ranger", icon: "◆", short: "Fera Aliada", title: "Companheiro Bestial", sub: "Mestre das Feras", desc: "Aliado fiel que evolui junto ao seu nível de Patrulheiro." });
      }
      if (compEl.canSteed) {
        compTraits.push({ id: "comp_steed", icon: "♞", short: "Montaria Div.", title: "Convocar Montaria", sub: "Paladino / Magia", desc: "Montaria celestial, feérica ou infernal vinculada à sua mente." });
      }
      if (compEl.canArtificerConstruct) {
        compTraits.push({ id: "comp_construct", icon: "⚙", short: "Constructo", title: "Constructo do Artífice", sub: "Defensor de Aço / Homúnculo", desc: "Autômato arcano criado pela sua engenharia." });
      }

      let prevComp = compEntry;
      let curY = 775;

      compTraits.forEach((ct, idx) => {
        const cx = Math.round(1185 - idx * 24 + (idx % 2 === 0 ? -28 : 34));
        const node = addNode({
          id: ct.id,
          x: cx,
          y: curY,
          r: 18,
          bough: "companions",
          status: "reached",
          icon: ct.icon,
          badge: "✓",
          shortLabel: trunc(ct.short, 14),
          title: ct.title,
          subtitle: ct.sub,
          desc: ct.desc,
          action: { kind: "open_companheiros" }
        });
        addEdge(prevComp, node, "companions", "active", "organic");
        prevComp = node;
        curY -= 104;
      });

      const activeCreatures = [
        ...ownedCompanions.map((c, idx) => ({
          id: `comp_owned_${c.id || idx}`,
          icon: "◈",
          name: c.name || c.creatureName || "Companheiro",
          sub: `${c.kind || "Aliado"} • PV ${c.hpCurrent != null ? c.hpCurrent : "?"}/${c.hpMax || "?"}${c.ac ? ` • CA ${c.ac}` : ""}`,
          desc: c.notes || "Companheiro ativo registrado no seu perfil."
        })),
        ...mountsList.slice(0, 3).map((m, idx) => ({
          id: `comp_mount_${m.id || idx}`,
          icon: "♞",
          name: m.name || "Montaria",
          sub: "Montaria física no Inventário",
          desc: m.desc || "Montaria disponível para viagem e transporte de carga."
        }))
      ].slice(0, 6);

      activeCreatures.forEach((cr, idx) => {
        const cx = Math.round(1165 + (idx % 2 === 0 ? 44 : -42) + idx * 14);
        const cy = Math.max(230, curY - idx * 96);
        const node = addNode({
          id: cr.id,
          x: cx,
          y: cy,
          r: 19,
          bough: "companions",
          status: "reached",
          icon: cr.icon,
          badge: "Ativo",
          shortLabel: trunc(cr.name, 14),
          title: cr.name,
          subtitle: cr.sub,
          desc: cr.desc,
          action: { kind: "open_companheiros" }
        });
        addEdge(prevComp, node, "companions", "active", "organic");
        prevComp = node;
      });
    }

    /* ========================================================================
       RAMO 4 (TRONCO CENTRAL): ⚔️ TRILHA DA CLASSE 1–20 + SUBCLASSES
       ======================================================================== */
    const progByLvl = {};
    ((clsDef && Array.isArray(clsDef.progression)) ? clsDef.progression : []).forEach((p) => {
      const l = Number(p.lvl) || 1;
      if (!progByLvl[l]) progByLvl[l] = [];
      progByLvl[l].push(p);
    });

    const keystones = new Set([1, subGate, 5, 11, 17, 20]);
    let prevCenterNode = null;

    for (let lvl = 1; lvl <= maxLvl; lvl++) {
      const t = (lvl - 1) / 19;
      const cy = Math.round(1235 - t * 1025);
      const isKeystone = keystones.has(lvl);
      const cx = isKeystone ? ROOT_X : (lvl % 2 === 0 ? ROOT_X - 42 : ROOT_X + 42);
      const r = lvl === 1 || lvl === subGate || lvl === 20 ? 23 : (isKeystone ? 20 : 15);

      const reached = lvl <= clsLvl;
      const isCurrent = lvl === clsLvl;
      const featsAtLvl = progByLvl[lvl] || [];
      const isSubLvl = lvl === subGate;
      const hasPendingChoice = reached && (
        (isSubLvl && !(entry && entry.subclass)) ||
        featsAtLvl.some((f) => f.choiceKey && Array.isArray(f.choices) && f.choices.length && !getSealedValue(ch, f.choiceKey))
      );

      const status = hasPendingChoice
        ? "pending"
        : (isCurrent ? "current" : (reached ? "reached" : "future"));

      const tierName = lvl === 5 ? "Tomo de Ferro e Prata"
        : (lvl === 11 ? "Grimório de Couro e Ouro"
          : (lvl === 17 ? "Códice Estelar" : ""));
      const bpUp = [5, 9, 13, 17].includes(lvl);
      const featNames = featsAtLvl.map((f) => f.name).filter(Boolean);

      const lvlNode = addNode({
        id: `cls_lvl_${lvl}`,
        x: cx,
        y: cy,
        r,
        bough: "center",
        status,
        icon: isSubLvl ? "✦" : (lvl === 20 ? "♛" : String(lvl)),
        badge: isSubLvl && entry && entry.subclass ? "✓" : (bpUp ? `BP+${getBpSafe(lvl)}` : ""),
        shortLabel: isSubLvl
          ? (entry && entry.subclass ? trunc(entry.subclass, 16) : `Subclasse Nv.${lvl}`)
          : (featNames[0] ? trunc(featNames[0], 15) : `Nível ${lvl}`),
        title: `${clsName} — Nível ${lvl}${isSubLvl ? " (Marco de Subclasse)" : ""}`,
        subtitle: reached ? (isCurrent ? "Nível atual da classe" : "Nível alcançado") : "Nível futuro (desbloqueia ao ascender)",
        desc: featsAtLvl.length
          ? featsAtLvl.map((f) => `${f.name}: ${f.desc || f.summary || ""}`).join("\n")
          : "Evolução de Dados de Vida, espaços de magia e recursos da classe.",
        details: [
          ...(tierName ? [`Evolução física do Livro: ${tierName}`] : []),
          ...(bpUp ? [`Bônus de Proficiência sobe para +${getBpSafe(lvl)}`] : []),
          ...(isSubLvl ? [entry && entry.subclass ? `Subclasse selada: ${entry.subclass}` : "Escolha de Subclasse pendente!"] : [])
        ]
      });

      if (lvl === 1) {
        addEdge(rootNodeObj, lvlNode, "center", "active", "vertical", { isPrimaryBough: true, tapered: true });
      } else if (prevCenterNode) {
        addEdge(prevCenterNode, lvlNode, "center", reached ? (hasPendingChoice ? "pending" : "active") : "future", "vertical");
      }

      if (isSubLvl && subclasses.length) {
        const sealedSubName = (entry && entry.subclass) || "";
        const subDraftKey = `subclass:${entry.classId}:${focusIdx}`;
        const draftSubName = ui.draftSelections[subDraftKey] || "";

        const siblings = subclasses.filter((sb) => {
          if (!sealedSubName) return true;
          if (norm(sb.name) === norm(sealedSubName)) return true;
          return showLost;
        });

        const leftSide = [];
        const rightSide = [];
        siblings.forEach((sb, i) => {
          if (i % 2 === 0) leftSide.push(sb);
          else rightSide.push(sb);
        });

        const placeSubWing = (list, dir) => {
          const cnt = list.length;
          list.forEach((sb, idx) => {
            const isChosen = Boolean(sealedSubName && norm(sb.name) === norm(sealedSubName));
            const isDraft = Boolean(!sealedSubName && draftSubName && norm(sb.name) === norm(draftSubName));
            const isLost = Boolean(sealedSubName && !isChosen);

            const spreadY = cnt > 1 ? ((idx / (cnt - 1)) - 0.5) * Math.min(200, cnt * 48) : 0;
            const colOffset = idx % 2 === 0 ? 128 : 178;
            const sx = Math.round(ROOT_X + dir * colOffset);
            const sy = Math.max(140, Math.min(1060, Math.round(cy - 28 + spreadY)));

            const stState = isChosen ? "reached" : (isLost ? "lost" : (isDraft ? "draft" : (reached ? "pending" : "future")));
            const sNode = addNode({
              id: `subcls_${norm(sb.id || sb.name).replace(/[^a-z0-9]+/g, "_")}`,
              x: sx,
              y: sy,
              r: isChosen ? 19 : 14,
              bough: "center",
              status: stState,
              icon: isChosen ? "★" : (isLost ? "⊘" : (isDraft ? "✎" : "✦")),
              badge: isChosen ? "Selada" : "",
              shortLabel: trunc(sb.name, 14),
              title: isLost ? `Ramo Perdido — Subclasse: ${sb.name}` : `Subclasse: ${sb.name}`,
              subtitle: isChosen
                ? `Caminho selado de ${clsName}`
                : (isLost ? `Ramo perdido ao selar "${sealedSubName}"` : (reached ? "Clique abaixo para testar em Rascunho ou Selar" : `Disponível no Nível ${subGate} de ${clsName}`)),
              desc: sb.summary || `Especialização de ${clsName}.`,
              details: isLost
                ? [`Você escolheu "${sealedSubName}", selando permanentemente este ramo alternativo.`, "Apenas o Mestre pode alterar uma Subclasse já selada."]
                : (isChosen ? [`Subclasse ativa e selada em ${clsName}.`] : [`Alcança no Nível ${subGate} de ${clsName}.`]),
              action: (reached && (!sealedSubName || gmMode))
                ? { kind: "pick_subclass_direct", classIdx: focusIdx, classId: entry.classId, subName: sb.name, level: lvl }
                : null
            });

            addEdge(lvlNode, sNode, "center", isChosen ? "active" : (isLost ? "lost" : (reached ? "pending" : "future")), "organic");
          });
        };

        placeSubWing(leftSide, -1);
        placeSubWing(rightSide, 1);
      }

      featsAtLvl.forEach((feat) => {
        if (!(feat.choiceKey && Array.isArray(feat.choices) && feat.choices.length)) return;
        const sealedVal = getSealedValue(ch, feat.choiceKey);
        const draftVal = ui.draftSelections[feat.choiceKey] || "";
        const dir = cx <= ROOT_X ? -1 : 1;

        const optsToShow = feat.choices.filter((c) => {
          if (!sealedVal) return true;
          if (c.id === sealedVal) return true;
          return showLost;
        }).slice(0, 6);

        optsToShow.forEach((opt, idx) => {
          const isChosen = Boolean(sealedVal && opt.id === sealedVal);
          const isLost = Boolean(sealedVal && !isChosen);
          const isDraft = Boolean(!sealedVal && draftVal === opt.id);
          const ox = Math.round(cx + dir * (96 + (idx % 2) * 44));
          const oy = Math.max(115, Math.min(1060, Math.round(cy - 16 + (idx - (optsToShow.length - 1) / 2) * 38)));

          const cNode = addNode({
            id: `choice_${feat.choiceKey}_${opt.id}`,
            x: ox,
            y: oy,
            r: isChosen ? 15 : 12,
            bough: "center",
            status: isChosen ? "reached" : (isLost ? "lost" : (isDraft ? "draft" : (reached ? "pending" : "future"))),
            icon: isChosen ? "✓" : (isLost ? "⊘" : "?"),
            badge: "",
            shortLabel: trunc(opt.name, 13),
            title: isLost ? `Ramo Perdido — ${opt.name}` : `${feat.name}: ${opt.name}`,
            subtitle: isChosen ? "Escolha selada" : (isLost ? `Descartada em ${feat.name}` : `Opção de ${feat.name} (Nv. ${lvl})`),
            desc: opt.summary || opt.desc || feat.desc || "",
            details: isLost ? ["Este galho foi fechado quando outra opção foi selada."] : [],
            action: (reached && (!sealedVal || gmMode))
              ? { kind: "pick_class_choice", choiceKey: feat.choiceKey, choiceId: opt.id, choiceName: opt.name, featName: feat.name, classId: entry.classId, level: lvl }
              : null
          });

          addEdge(lvlNode, cNode, "center", isChosen ? "active" : (isLost ? "lost" : (reached ? "pending" : "future")), "organic");
        });
      });

      prevCenterNode = lvlNode;
    }

    /* ========================================================================
       RAMO 5 (MEIO-DIREITA): 🔥 RELÍQUIAS (GRAUS I–V), 4 TRILHAS & TÍTULOS
       ======================================================================== */
    const { mainRelic, mainRelicInvItem, trilhas } = getRelicTrilhasForProfile(prof);
    const maxGrau = awakenedRelics.reduce((m, r) => Math.max(m, Number(r.grau) || 0), 0);
    const mainRelicArt = mainRelicInvItem
      ? Object.assign({}, mainRelicInvItem, { element: (mainRelic && mainRelic.element) || "" })
      : null;

    const rightEntry = addNode({
      id: "bough_right_root",
      x: 1845,
      y: 845,
      r: 26,
      bough: "right",
      status: totalLvl >= 4 || maxGrau >= 1 ? "reached" : "future",
      icon: "◆",
      artItem: maxGrau >= 1 ? mainRelicArt : null,
      badge: maxGrau > 0 ? `G.${GRAU_ROMAN[maxGrau]}` : "",
      shortLabel: "Relíquias",
      title: "Forja da Alma — Relíquias & Legado",
      subtitle: awakenedRelics.length
        ? `${awakenedRelics.length} Relíquia(s) desperta(s) • Maior Grau: ${GRAU_ROMAN[maxGrau]}`
        : "Despertar disponível a partir do Nível 4 (Grau I)",
      desc: "Suas armas, armaduras, escudos e focos despertam junto à sua alma em 5 Graus evolutivos e 1 Trilha definitiva no Grau II.",
      details: awakenedRelics.length
        ? awakenedRelics.map((r) => `• ${r.customName}: Grau ${GRAU_ROMAN[r.grau]}${r.element ? ` • ${r.element}` : ""}`)
        : ["Acesse Arsenal & Bancadas → Despertar & Relíquias para vincular seu primeiro item no Nível 4."],
      action: { kind: "open_relics" }
    });
    addEdge(rootNodeObj, rightEntry, "right", maxGrau >= 1 || totalLvl >= 4 ? "active" : "future", "organic", { isPrimaryBough: true, tapered: true });

    // Arco ascendente abrindo para direita-cima em forma de copa
    const grauCoords = [
      { x: 2020, y: 860 },
      { x: 2135, y: 710 },
      { x: 2180, y: 550 },
      { x: 2140, y: 395 },
      { x: 2035, y: 265 }
    ];
    let prevRelNode = rightEntry;

    RELIC_GRAU_LEVELS.forEach((gInfo, idx) => {
      if (!isOpen && gInfo.minLvl > maxLvl) return;
      const pos = grauCoords[idx];
      const hasForged = maxGrau >= gInfo.grau;
      const lvlReady = totalLvl >= gInfo.minLvl;
      const status = hasForged ? "reached" : (lvlReady ? "pending" : "future");

      const gNode = addNode({
        id: `rel_grau_${gInfo.grau}`,
        x: pos.x,
        y: pos.y,
        r: gInfo.grau === 2 || gInfo.grau === 5 ? 23 : 19,
        bough: "right",
        status,
        icon: GRAU_ROMAN[gInfo.grau],
        artItem: hasForged ? mainRelicArt : null,
        badge: `Nv.${gInfo.minLvl}`,
        shortLabel: `Grau ${GRAU_ROMAN[gInfo.grau]}`,
        title: `Relíquia — Grau ${GRAU_ROMAN[gInfo.grau]} (${gInfo.title})`,
        subtitle: hasForged ? `Alcançado${mainRelic ? ` em ${mainRelic.customName}` : ""}` : (lvlReady ? "Pronto para despertar no Arsenal!" : `Exige Nível Total ${gInfo.minLvl}+`),
        desc: gInfo.desc,
        details: gInfo.grau === 2
          ? ["Regra Anti-Combo: no máximo 1 equipamento em Grau II+.", "Ao selar a Trilha Evolutiva, as outras 3 trilhas tornam-se Ramos Perdidos neste item."]
          : [],
        action: { kind: "open_relics" }
      });
      addEdge(prevRelNode, gNode, "right", hasForged ? "active" : (lvlReady ? "pending" : "future"), "organic");

      if (gInfo.grau === 2 && trilhas.length) {
        const sealedTrilhaId = (mainRelic && mainRelic.trilhaSealed && mainRelic.trilhaId) ? mainRelic.trilhaId : "";
        const draftTrilhaId = (mainRelic && !mainRelic.trilhaSealed && mainRelic.trilhaId) ? mainRelic.trilhaId : "";
        const trCoords = [
          { x: 2295, y: 745 },
          { x: 2325, y: 655 },
          { x: 2305, y: 565 },
          { x: 2265, y: 485 }
        ];

        trilhas.slice(0, 4).forEach((tr, ti) => {
          const isChosen = Boolean(sealedTrilhaId && norm(tr.id) === norm(sealedTrilhaId));
          const isLost = Boolean(sealedTrilhaId && !isChosen);
          const isDraft = Boolean(!sealedTrilhaId && draftTrilhaId && norm(tr.id) === norm(draftTrilhaId));
          if (isLost && !showLost) return;

          const tc = trCoords[ti] || { x: 2295, y: 640 - ti * 45 };
          const trNode = addNode({
            id: `rel_trilha_${tr.id}`,
            x: tc.x,
            y: tc.y,
            r: isChosen ? 18 : 13,
            bough: "right",
            status: isChosen ? "reached" : (isLost ? "lost" : (isDraft ? "draft" : (lvlReady ? "pending" : "future"))),
            icon: isChosen ? "★" : (isLost ? "⊘" : "◆"),
            badge: "",
            shortLabel: trunc(tr.name.replace(/^Trilha d[ao]\s+/i, ""), 12),
            title: isLost ? `Ramo Perdido — ${tr.name}` : `Trilha de Relíquia: ${tr.name}`,
            subtitle: isChosen ? `Trilha selada em ${mainRelic ? mainRelic.customName : "Relíquia"}` : (isLost ? "Trilha fechada após selagem no Grau II" : "Trilha Evolutiva de Relíquia (Grau II)"),
            desc: tr.desc || "Especialização irreversível da Relíquia.",
            details: isLost ? ["Apenas o Mestre pode destravar uma Trilha de Relíquia já selada."] : [],
            action: { kind: "open_relics" }
          });
          addEdge(gNode, trNode, "right", isChosen ? "active" : (isLost ? "lost" : (lvlReady ? "pending" : "future")), "organic");
        });
      }

      prevRelNode = gNode;
    });

    const isGmActive = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    if (activeTitles.length > 0 || isGmActive) {
      const titleHub = addNode({
        id: "right_titles_hub",
        x: 1785,
        y: 780,
        r: 20,
        bough: "right",
        status: activeTitles.length > 0 ? "reached" : "future",
        icon: "♛",
        badge: `${activeTitles.length}`,
        shortLabel: `Títulos (${activeTitles.length})`,
        title: `Legado & Títulos Conquistados (${activeTitles.length})`,
        subtitle: "Reconhecimentos narrativos e feitos épicos da campanha",
        desc: activeTitles.length
          ? "Seus títulos ativos concedem passivas, técnicas e prestígio em toda a campanha."
          : "Títulos são conquistados por grandes feitos em mesa ou entregues via QR pelo Mestre (Zero-Spoiler).",
        details: activeTitles.length ? activeTitles.map((t) => `• ${t.name}${t.summary ? ` — ${t.summary}` : ""}`) : ["Nenhum título conquistado ainda."],
        action: { kind: "open_cronica" }
      });
      addEdge(rightEntry, titleHub, "right", activeTitles.length > 0 ? "active" : "future", "organic");

      activeTitles.slice(0, 5).forEach((tObj, ti) => {
        const tx = 1780 + (ti % 2) * 72 + ti * 12;
        const ty = Math.max(255, 650 - ti * 86);
        const tNode = addNode({
          id: `right_title_${tObj.id || ti}`,
          x: tx,
          y: ty,
          r: 15,
          bough: "right",
          status: "reached",
          icon: "♛",
          badge: "",
          shortLabel: trunc(tObj.name, 13),
          title: `Título Ativo: ${tObj.name}`,
          subtitle: tObj.tier ? `Patamar ${String(tObj.tier).toUpperCase()}` : "Crônica & Títulos",
          desc: tObj.effect || tObj.summary || "Título conquistado durante a campanha.",
          details: [],
          action: { kind: "open_cronica" }
        });
        addEdge(titleHub, tNode, "right", "active", "organic");
      });
    }

    /* ========================================================================
       RAMO 6 (EXTREMA DIREITA): AS 9 BANCADAS DO JOGADOR EM LEQUE ASCENDENTE
       ======================================================================== */
    const benchChecks = WORKBENCH_META_9.map((bm) => {
      let chk = { ok: false, hasProf: false, hasPhys: false, blockedByDroppedPack: false, reasons: [] };
      try {
        if (banApi && typeof banApi.checkBenchAccess === "function") {
          const r = banApi.checkBenchAccess(bm.id, prof);
          if (r && typeof r === "object") chk = Object.assign(chk, r);
        } else if (prereq && typeof prereq.checkWorkbenchAccess === "function") {
          const r = prereq.checkWorkbenchAccess(bm.id, prof);
          if (r && typeof r === "object") {
            chk = {
              ok: Boolean(r.ok),
              hasProf: Boolean(r.hasProf),
              hasPhys: Boolean(r.hasPhysical || r.hasPhys),
              blockedByDroppedPack: Boolean(r.blockedByDroppedPack),
              reasons: Array.isArray(r.reasons) ? r.reasons : (r.reason ? [r.reason] : [])
            };
          }
        }
      } catch (_) {}
      return { meta: bm, chk };
    });
    const unlockedBenchesCount = benchChecks.filter((x) => x.chk && x.chk.ok).length;

    const benchEntry = addNode({
      id: "bough_benches_root",
      x: 2035,
      y: 965,
      r: 26,
      bough: "benches",
      status: unlockedBenchesCount > 0 ? "reached" : "future",
      icon: "⚒",
      badge: `${unlockedBenchesCount}/9`,
      shortLabel: "9 Bancadas",
      title: `Ofícios & 9 Bancadas do Jogador (${unlockedBenchesCount}/9 liberadas)`,
      subtitle: "Trava Dupla: Proficiência + Kit Físico Acessível no Inventário",
      desc: "Cada bancada de criação de mesa aparece acima. Bancadas liberadas exibem a ilustração do seu kit; bancadas amarelas indicam kit guardado na mochila largada ou falta de apenas 1 dos requisitos.",
      details: benchChecks.map(({ meta, chk }) => `${chk.ok ? "[OK]" : (chk.hasProf || chk.hasPhys ? "[PARCIAL]" : "[BLOQ]")} ${meta.name} (${meta.tool})`),
      action: { kind: "open_bench", benchId: (benchChecks.find((x) => x.chk.ok) || benchChecks[0]).meta.id, benchName: "Bancadas" }
    });
    addEdge(rootNodeObj, benchEntry, "benches", unlockedBenchesCount > 0 ? "active" : "future", "organic", { isPrimaryBough: true, tapered: true });

    // 9 Bancadas distribuídas em 3 sub-galhos ascendentes formando a lateral direita frondosa da árvore
    const benchArcCoords = [
      { x: 2230, y: 990 },
      { x: 2435, y: 905 },
      { x: 2605, y: 785 },
      { x: 2350, y: 790 },
      { x: 2525, y: 655 },
      { x: 2645, y: 525 },
      { x: 2410, y: 560 },
      { x: 2525, y: 415 },
      { x: 2345, y: 345 }
    ];
    const benchNodes = [];
    benchChecks.forEach(({ meta, chk }, idx) => {
      const pos = benchArcCoords[idx] || { x: 2440, y: 900 - idx * 70 };
      const status = chk.ok ? "reached" : ((chk.hasProf || chk.hasPhys || chk.blockedByDroppedPack) ? "pending" : "future");

      const bNode = addNode({
        id: `bench_${meta.id}`,
        x: pos.x,
        y: pos.y,
        r: chk.ok ? 22 : 17,
        bough: "benches",
        status,
        icon: "⚒",
        artItem: chk.ok ? meta.artSpec : null,
        badge: chk.ok ? "OK" : (chk.blockedByDroppedPack ? "Moch." : "•"),
        shortLabel: trunc(meta.name, 15),
        title: `Bancada: ${meta.name}`,
        subtitle: chk.ok
          ? `Liberada (${meta.tool})`
          : (chk.blockedByDroppedPack ? "Kit dentro de mochila largada no chão" : `Requer: ${meta.tool}`),
        desc: meta.desc,
        details: chk.ok
          ? ["Proficiência e posse física confirmadas.", "Clique abaixo para abrir diretamente esta bancada."]
          : (chk.reasons && chk.reasons.length ? chk.reasons : [`Exige proficiência e posse física de ${meta.tool} no Inventário.`]),
        action: { kind: "open_bench", benchId: meta.id, benchName: meta.name }
      });
      benchNodes.push(bNode);
      // Liga cada bancada ao seu sub-ramo natural para formar bifurcações vegetais reais (e não um leque de fios soltos)
      const parentNode = idx === 0 || idx === 3 || idx === 6
        ? benchEntry
        : benchNodes[idx - 1];
      addEdge(parentNode, bNode, "benches", chk.ok ? "active" : (status === "pending" ? "pending" : "future"), "organic");
    });

    const lostCount = nodes.filter((n) => n.status === "lost").length;
    const leftCount = (ch.feats ? ch.feats.length : 0) + (ch.asiHistory ? ch.asiHistory.length : 0);
    const rightCount = maxGrau + activeTitles.length;

    const boughs = [
      {
        id: "left",
        label: "Linhagem & Talentos",
        shortLabel: "Linhagem",
        icon: "",
        color: "#22a866",
        glow: "#4ade80",
        dark: "#0a2a1a",
        text: "#042111",
        count: leftCount,
        labelPos: { x: 935, y: 1045 }
      },
      {
        id: "magic",
        label: "Grimório & Magias",
        shortLabel: "Grimório",
        icon: "",
        color: "#9348dc",
        glow: "#c084fc",
        dark: "#26103c",
        text: "#faf5ff",
        count: cantripCount + preparedCount,
        labelPos: { x: 1140, y: 925 }
      },
      {
        id: "companions",
        label: "Companheiros",
        shortLabel: "Companh.",
        icon: "",
        color: "#0e9b8a",
        glow: "#5eead4",
        dark: "#0b2a27",
        text: "#f0fdfa",
        count: totalCompCount,
        labelPos: { x: 1300, y: 822 }
      },
      {
        id: "center",
        label: clsName,
        shortLabel: "Classe",
        icon: "",
        color: clsTheme.accent || "#d4a024",
        glow: clsTheme.accentGlow || "#fde047",
        dark: clsTheme.bgBot || "#2b2006",
        text: "#1f1404",
        countText: `NV. ${clsLvl}`,
        labelPos: { x: ROOT_X, y: 1340 }
      },
      {
        id: "right",
        label: "Relíquias & Títulos",
        shortLabel: "Relíquias",
        icon: "",
        color: "#d43f5e",
        glow: "#fb7185",
        dark: "#2d0b14",
        text: "#fff1f2",
        count: rightCount,
        labelPos: { x: 1860, y: 925 }
      },
      {
        id: "benches",
        label: "9 Bancadas",
        shortLabel: "Bancadas",
        icon: "",
        color: "#2b92cc",
        glow: "#7dd3fc",
        dark: "#0c2438",
        text: "#f0f9ff",
        countText: `${unlockedBenchesCount}/9`,
        labelPos: { x: 2065, y: 1045 }
      }
    ];

    return {
      width: W,
      height: H,
      classId: entry ? entry.classId : "default",
      heroLevel: totalLvl,
      boughs,
      nodes,
      edges,
      lostCount,
      fogBannerText: !isOpen && maxLvl < 20
        ? `Névoa da Jornada — Níveis ${maxLvl + 1}–20 ocultos (ative "1–20" para explorar tudo)`
        : ""
    };
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  function renderInspectorHtml(node) {
    if (!node) {
      return `
        <div class="parchment-box st-inspector-card" style="border-color:var(--border-strong);">
          <div class="muted-note" style="text-align:center;">
            ✨ <strong>Toque em qualquer nó da Árvore da Alma</strong> acima para explorar seus efeitos, selar escolhas, abrir Companheiros, Grimório ou uma Bancada, ou inspecionar <strong>Ramos Perdidos (⊘)</strong>.
          </div>
        </div>`;
    }

    const statusMeta = {
      reached: { label: "✓ Alcançado / Selado",    cls: "badge-emerald", border: "var(--emerald)" },
      current: { label: "🌟 Nível Atual",          cls: "badge-gold",    border: "var(--gold)" },
      pending: { label: "⚠️ Escolha / Atenção",    cls: "badge-wax",     border: "var(--wax)" },
      draft:   { label: "📝 Em Rascunho",          cls: "badge-gold",    border: "var(--gold)" },
      lost:    { label: "⊘ Ramo Perdido",          cls: "badge-ink",     border: "#64748b" },
      future:  { label: "🔒 Nível / Acesso Futuro", cls: "badge-steel",  border: "var(--steel)" }
    }[node.status] || { label: "Nó", cls: "badge-ink", border: "var(--gold)" };

    const act = node.action || null;
    let actionHtml = "";

    if (act && act.kind === "pick_subclass_direct") {
      const subDraftKey = `subclass:${act.classId}:${act.classIdx}`;
      const isDrafting = ui.draftSelections[subDraftKey] === act.subName;
      actionHtml = `
        <div class="la-card-footer-split">
          <span class="muted-note" style="font-size:0.74rem;">Ao selar, todas as outras subclasses viram Ramos Perdidos (⊘).</span>
          <div class="la-bar-right">
            <button type="button" class="btn btn-ink btn-sm" id="btn-st-draft-sub" data-dkey="${esc(subDraftKey)}" data-subname="${esc(act.subName)}">
              ${isDrafting ? "✓ Em Rascunho" : "Marcar em Rascunho"}
            </button>
            <button type="button" class="btn btn-gold btn-sm" id="btn-st-seal-sub-direct" data-cidx="${act.classIdx}" data-subname="${esc(act.subName)}">
              Selar "${esc(act.subName)}" Definitivamente
            </button>
          </div>
        </div>`;
    } else if (act && act.kind === "pick_class_choice") {
      actionHtml = `
        <div class="la-card-footer-split">
          <span class="muted-note" style="font-size:0.74rem;">Escolha definitiva de progressão.</span>
          <div class="la-bar-right">
            <button type="button" class="btn btn-ink btn-sm" id="btn-st-draft-choice" data-ckey="${esc(act.choiceKey)}" data-cid="${esc(act.choiceId)}">Testar Rascunho</button>
            <button type="button" class="btn btn-gold btn-sm" id="btn-st-seal-choice-direct"
              data-ckey="${esc(act.choiceKey)}" data-cid="${esc(act.choiceId)}" data-cname="${esc(act.choiceName)}"
              data-fname="${esc(act.featName)}" data-clsid="${esc(act.classId)}" data-lvl="${act.level}">
              Selar "${esc(act.choiceName)}"
            </button>
          </div>
        </div>`;
    } else if (act && act.kind === "open_talentos") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-gold btn-sm" id="btn-st-goto-talentos">Abrir Talentos &amp; ASI</button></div></div>`;
    } else if (act && act.kind === "open_grimorio") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-arcane btn-sm" id="btn-st-goto-grimorio">Abrir Grimório Completo</button></div></div>`;
    } else if (act && act.kind === "open_companheiros") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-emerald btn-sm" id="btn-st-goto-companheiros">Abrir Companheiros &amp; Vínculos</button></div></div>`;
    } else if (act && act.kind === "open_relics") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-wax btn-sm" id="btn-st-goto-relics">Ir para Despertar &amp; Relíquias</button></div></div>`;
    } else if (act && act.kind === "open_cronica") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-arcane btn-sm" id="btn-st-goto-cronica">Abrir Crônica &amp; Diário</button></div></div>`;
    } else if (act && act.kind === "open_bench") {
      actionHtml = `<div class="la-card-footer-split"><span></span><div class="la-bar-right"><button type="button" class="btn btn-steel btn-sm" id="btn-st-goto-bench" data-bench-id="${esc(act.benchId || "forja")}">Abrir Bancada: ${esc(act.benchName || "Bancadas")}</button></div></div>`;
    }

    return `
      <div class="parchment-box st-inspector-card" style="border-color:${statusMeta.border};">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${esc(node.title)}</h3>
            <div class="muted-note" style="font-size:0.8rem;">${esc(node.subtitle || "")}</div>
          </div>
          <span class="badge ${statusMeta.cls}">${statusMeta.label}</span>
        </div>
        ${node.desc ? `<p style="font-size:0.84rem; white-space:pre-line; margin:0.2rem 0 0.35rem;">${esc(node.desc)}</p>` : ""}
        ${(node.details && node.details.length) ? `
          <ul style="margin:0.25rem 0 0 1.1rem; font-size:0.79rem;">
            ${node.details.map((d) => `<li style="margin-bottom:0.15rem;">${esc(d)}</li>`).join("")}
          </ul>` : ""}
        ${actionHtml}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     4. MODAIS DE EVOLUÇÃO: ASI (+2 / +1+1) & AQUISIÇÃO DE TALENTO COM TRAVAS
     -------------------------------------------------------------------------- */
  function openAsiModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;

    const budget = getEvolutionBudgetSafe(prof);
    const gmMode = isGm();
    if (!gmMode && budget.available <= 0) {
      playSfx("jam");
      toast("Sem Pontos de Evolução disponíveis! Você ganha pontos nos marcos de classe (Nv. 4, 8, 12, 16, 19).");
      return;
    }

    const finals = getEffectiveAttrs(prof);
    const body = sh.openDialog("Melhoria de Atributo (ASI: +2 ou +1/+1)", `
      <div class="no-glossary">
        <p class="muted-note">Distribua <strong>+2 pontos</strong> em 1 Atributo ou <strong>+1 em 2 Atributos</strong> distintos (teto 20). ${gmMode ? "<em>(Modo Mestre: sem restrição de orçamento)</em>" : `Consome 1 Ponto de Evolução (disp.: <strong>${budget.available}</strong>).`}</p>
        <div class="field-pair" style="margin-top:0.55rem;">
          <label for="asi-sel-1">1º Ponto (+1)
            <select id="asi-sel-1" name="asiAttrFirst">
              ${ATTR_KEYS.map((k) => `<option value="${k}" ${finals[k] >= 20 ? "disabled" : ""}>${k} (atual: ${finals[k]}${finals[k] >= 20 ? " — Máx." : ""})</option>`).join("")}
            </select>
          </label>
          <label for="asi-sel-2">2º Ponto (+1 — pode repetir p/ +2)
            <select id="asi-sel-2" name="asiAttrSecond">
              ${ATTR_KEYS.map((k) => `<option value="${k}" ${finals[k] >= 20 ? "disabled" : ""}>${k} (atual: ${finals[k]}${finals[k] >= 20 ? " — Máx." : ""})</option>`).join("")}
            </select>
          </label>
        </div>
        <div style="text-align:right; margin-top:0.75rem;">
          <button type="button" id="btn-asi-apply" class="btn btn-gold">Selar Melhoria de Atributo</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-asi-apply").onclick = () => {
      const a1 = body.querySelector("#asi-sel-1").value;
      const a2 = body.querySelector("#asi-sel-2").value;
      if (a1 === a2 && (Number(finals[a1]) || 10) >= 19) {
        playSfx("jam");
        toast(`${a1} já está em ${finals[a1]} — escolha outro atributo para o 2º ponto (teto 20).`);
        return;
      }

      const ch = prof.character;
      if (!ch.baseAttrs) ch.baseAttrs = { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
      ch.baseAttrs[a1] = Math.min(20, (Number(ch.baseAttrs[a1]) || 10) + 1);
      ch.baseAttrs[a2] = Math.min(20, (Number(ch.baseAttrs[a2]) || 10) + 1);

      if (!Array.isArray(ch.asiHistory)) ch.asiHistory = [];
      ch.asiHistory.push({
        id: typeof st.genId === "function" ? st.genId("asi") : `asi_${Date.now()}`,
        level: getTotalLevel(prof),
        changes: a1 === a2 ? { [a1]: 2 } : { [a1]: 1, [a2]: 1 },
        freeGrant: gmMode && budget.available <= 0,
        at: typeof st.nowShortBr === "function" ? st.nowShortBr() : ""
      });

      const label = a1 === a2 ? `+2 ${a1}` : `+1 ${a1} e +1 ${a2}`;
      pushTimeline(prof, "Melhoria de Atributo (ASI)", `Selou ${label} no Nível ${getTotalLevel(prof)}.`);
      st.save("jornada:asi");
      if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:asi");
      sh.closeDialog();
      playSfx("seal");
      sh.renderHeaderAndChrome();
      render(prof, container);
      toast(`ASI selado: <strong>${label}</strong>!`);
    };
  }

  function openAcquireFeatModal(prof, feat, evalInfo, container) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st || !feat) return;

    const gmMode = isGm();
    const totalLvl = getTotalLevel(prof);
    const budget = getEvolutionBudgetSafe(prof);
    const styleBudget = getFightingStyleBudget(prof);
    const gate = evaluateFeatAcquisition(feat, evalInfo, totalLvl, budget, styleBudget, gmMode);

    if (!gate.canPick) {
      playSfx("jam");
      toast(`Bloqueado: ${esc(gate.reason)}`);
      return;
    }

    const finals = getEffectiveAttrs(prof);
    const asiChoices = Array.isArray(feat.asiChoices) && feat.asiChoices.length ? feat.asiChoices : null;
    const cap = Number(feat.asiCap) || (feat.category === "epica" ? 30 : 20);

    const commitFeat = (chosenAttr) => {
      const recheck = evaluateFeatAcquisition(
        feat, evalInfo, getTotalLevel(prof), getEvolutionBudgetSafe(prof), getFightingStyleBudget(prof), isGm()
      );
      if (!recheck.canPick) {
        playSfx("jam");
        toast(`Bloqueado: ${esc(recheck.reason)}`);
        return;
      }

      const ch = prof.character;
      if (!Array.isArray(ch.feats)) ch.feats = [];
      const curLvl = getTotalLevel(prof);

      if (chosenAttr && ATTR_KEYS.includes(chosenAttr)) {
        if (!ch.baseAttrs) ch.baseAttrs = { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
        const curFinal = Number(finals[chosenAttr]) || 10;
        if (curFinal < cap) ch.baseAttrs[chosenAttr] = (Number(ch.baseAttrs[chosenAttr]) || 10) + 1;
      }

      if (feat.mechanical && Array.isArray(feat.mechanical.grantTools)) {
        if (!Array.isArray(ch.toolProfs)) ch.toolProfs = [];
        feat.mechanical.grantTools.forEach((tid) => {
          if (!ch.toolProfs.includes(tid)) ch.toolProfs.push(tid);
        });
        ch.proficientTools = ch.toolProfs.slice();
      }

      const grantsFirearms = Boolean(
        (feat.mechanical && feat.mechanical.grantsFirearmProf) ||
        ["atirador_de_polvora", "pistoleiro_de_fronteira", "atirador", "mestre_de_armas_de_fogo"].includes(norm(feat.id))
      );
      if (grantsFirearms && !norm(ch.armorWeaponProfs || "").includes("fogo")) {
        ch.armorWeaponProfs = ch.armorWeaponProfs ? `${ch.armorWeaponProfs}; Armas de Fogo` : "Armas de Fogo";
      }

      const sourceLabel = recheck.usesStyleSlot
        ? `Estilo de Luta (Nv. ${curLvl})`
        : (gmMode && !recheck.costsBudget ? "Concedido pelo Mestre" : `Nível ${curLvl}`);

      ch.feats.push({
        id: feat.id,
        name: feat.name,
        category: feat.category,
        source: sourceLabel,
        level: curLvl,
        asiAttr: chosenAttr || null,
        spentBudget: Boolean(recheck.costsBudget),
        freeGrant: gmMode && !recheck.costsBudget
      });

      pushTimeline(prof, `Talento Selado: ${feat.name}`, `${chosenAttr ? `(+1 ${chosenAttr}) ` : ""}${feat.summary || ""}`);
      st.save("jornada:feat-add");
      if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:feat-add");
      if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
      playSfx("seal");
      sh.closeDialog();
      sh.renderHeaderAndChrome();
      render(prof, container);
      toast(`Talento <strong>${esc(feat.name)}</strong>${chosenAttr ? ` (+1 ${chosenAttr})` : ""} selado!`);
    };

    const badgeText = gate.usesStyleSlot
      ? "Usa 1 escolha de Estilo de Luta da classe"
      : (gmMode && !gate.costsBudget ? "Concessão GM" : (gate.costsBudget ? "Consome 1 Ponto de Evolução" : ""));

    const body = sh.openDialog(`Selar Talento — ${feat.name}`, `
      <div class="no-glossary">
        <div class="tag-list" style="margin-bottom:0.45rem;">
          <span class="badge badge-ink">Prérreq.: ${esc(feat.prereqText || "Nenhum")}</span>
          ${badgeText ? `<span class="badge ${gmMode && !gate.costsBudget ? "badge-arcane" : "badge-emerald"}">${esc(badgeText)}</span>` : ""}
        </div>
        <p style="font-size:0.86rem; margin-bottom:0.45rem;">${esc(feat.summary || "")}</p>
        ${(feat.benefits || []).length ? `
          <ul style="margin:0 0 0.6rem 1.1rem; font-size:0.81rem;">
            ${feat.benefits.map((b) => `<li style="margin-bottom:0.2rem;">${esc(b)}</li>`).join("")}
          </ul>` : ""}

        ${asiChoices ? `
          <div class="parchment-box" style="margin-bottom:0.6rem;">
            <label for="feat-asi-attr" class="mini-label">Escolha o Atributo que recebe +1 (teto ${cap}):
              <select id="feat-asi-attr" name="featAsiChoice" style="width:100%; margin-top:0.25rem;">
                ${asiChoices.map((k) => `<option value="${k}" ${finals[k] >= cap ? "disabled" : ""}>+1 em ${k} (atual: ${finals[k]} → ${Math.min(cap, finals[k] + 1)})</option>`).join("")}
              </select>
            </label>
          </div>` : ""}

        <div class="inline-controls" style="justify-content:flex-end;">
          <button type="button" id="btn-ft-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="button" id="btn-ft-confirm" class="btn btn-gold">Confirmar &amp; Selar</button>
        </div>
      </div>
    `, "modal-md");
    if (!body) return;

    body.querySelector("#btn-ft-cancel").onclick = () => sh.closeDialog();
    body.querySelector("#btn-ft-confirm").onclick = () => {
      const sel = body.querySelector("#feat-asi-attr");
      commitFeat(sel ? sel.value : null);
    };
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DA SUB-ABA JORNADA & ÁRVORE DA ALMA
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();
    if (!prof || !prof.character || !container || !st) return;

    const ch = prof.character;
    if (!Array.isArray(ch.classes)) ch.classes = [];
    if (!Array.isArray(ch.feats)) ch.feats = [];
    if (!ch.sealedDecisions || typeof ch.sealedDecisions !== "object") ch.sealedDecisions = {};

    const totalLvl = getTotalLevel(prof);
    const bp = getBpSafe(totalLvl);
    const tier = typeof st.getBookTier === "function" ? st.getBookTier(prof) : { icon: "📓", name: "Caderno de Viajante", tier: 1 };
    const xpProg = getXpProgressSafe(prof);
    const budget = getEvolutionBudgetSafe(prof);
    const styleBudget = getFightingStyleBudget(prof);
    const gmMode = isGm();

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.45rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
            <h2 style="margin:0;">Árvore da Alma &amp; Evolução</h2>
            <div class="tag-list">
              <span class="badge badge-gold">Nível ${totalLvl} / 20</span>
              <span class="badge badge-steel">BP +${bp}</span>
              <span class="badge badge-arcane">${esc(tier.name)}</span>
              <span class="badge ${budget.available > 0 ? "badge-emerald" : "badge-ink"}" title="Marcos de ASI / Talento ganhos: ${budget.earned} • Usados: ${budget.spent}">
                Pontos de Evolução: ${budget.available} disp. (${budget.spent}/${budget.earned})
              </span>
              ${styleBudget.available > 0 ? `<span class="badge badge-emerald">Estilo de Luta: ${styleBudget.available} pendente</span>` : ""}
            </div>
          </div>
          <div class="la-bar-right">
            ${xpProg.canLevelUp
              ? `<button type="button" id="btn-jn-ascend" class="btn btn-gold btn-ascend-pulse">Ascender para o Nível ${xpProg.nextLevel}</button>`
              : (gmMode && totalLvl < 20
                  ? `<button type="button" id="btn-jn-gm-milestone" class="btn btn-gold btn-sm">+1 Marco de Nível (GM)</button>`
                  : "")}
          </div>
        </div>

        <div style="margin:0.45rem 0 0.65rem;">
          <div class="la-split-bar" style="font-size:0.8rem; margin-bottom:0.2rem;">
            <span><strong>Experiência:</strong> ${xpProg.xp.toLocaleString("pt-BR")} XP${totalLvl < 20 ? ` / ${xpProg.xpNextThreshold.toLocaleString("pt-BR")} XP` : " (Nível Máximo)"}</span>
            <span class="muted-note">
              ${xpProg.milestoneLevels > 0
                ? `${xpProg.milestoneLevels} Marco(s) aguardando Ascensão`
                : (totalLvl < 20
                    ? (xpProg.canLevelUp ? "Pronto para Ascender!" : `Faltam ${xpProg.xpRemaining.toLocaleString("pt-BR")} XP p/ Nv. ${xpProg.nextLevel}`)
                    : "Ápice alcançado!")}
            </span>
          </div>
          <div style="width:100%; height:10px; background:rgba(0,0,0,0.16); border-radius:999px; overflow:hidden; border:1px solid var(--border);">
            <div style="width:${xpProg.pct}%; height:100%; background:linear-gradient(90deg, #b88a35, #f5c84c); transition:width 0.3s ease;"></div>
          </div>
        </div>

        <div class="la-split-bar">
          <div class="la-bar-left">
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${ui.activeSection === "arvore" ? "active" : ""}" data-jn-sec="arvore">Árvore da Alma (6 Ramos)</button>
              <button type="button" class="seg-btn ${ui.activeSection === "talentos" ? "active" : ""}" data-jn-sec="talentos">Talentos (${ch.feats.length}) &amp; ASI</button>
              <button type="button" class="seg-btn ${ui.activeSection === "proficiencias" ? "active" : ""}" data-jn-sec="proficiencias">Proficiências &amp; Idiomas</button>
            </div>
          </div>

          <div class="la-bar-right">
            <label for="jn-xp-add-inp" class="inline-field" style="font-size:0.8rem;">+XP:
              <input type="number" id="jn-xp-add-inp" name="jornadaAddXp" min="1" value="100" style="width:76px;">
            </label>
            <button type="button" id="btn-jn-xp-add" class="btn btn-emerald btn-sm">+ Somar XP</button>
            ${gmMode ? `<button type="button" id="btn-jn-gm-set-xp" class="btn btn-ink btn-sm" title="Definir XP exato (Modo Mestre)">Definir</button>` : ""}
          </div>
        </div>
      </div>

      ${buildNextLevelPreviewHtml(prof, clsApi, spApi, totalLvl, xpProg)}

      <div id="jornada-section-body"></div>
    `;

    container.querySelectorAll("[data-jn-sec]").forEach((b) => {
      b.onclick = () => { ui.activeSection = b.dataset.jnSec; playSfx("click"); render(prof, container); };
    });

    const openAsc = () => {
      if (sh && typeof sh.openAscensionModal === "function") sh.openAscensionModal(prof);
    };
    const btnAsc = container.querySelector("#btn-jn-ascend");
    if (btnAsc) btnAsc.onclick = openAsc;
    const btnPrevAsc = container.querySelector("#btn-jn-prev-ascend");
    if (btnPrevAsc) btnPrevAsc.onclick = openAsc;

    const btnGmMl = container.querySelector("#btn-jn-gm-milestone");
    if (btnGmMl) {
      btnGmMl.onclick = () => {
        if (typeof st.grantMilestoneLevel === "function") st.grantMilestoneLevel(1, "Marco concedido na Jornada (Mestre)", prof);
        else { ch.milestoneLevels = (Number(ch.milestoneLevels) || 0) + 1; st.save("jornada:gm-milestone"); }
        playSfx("ascension");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, container);
        toast("<strong>+1 Marco de Nível</strong> concedido! Clique em Ascender para evoluir.");
      };
    }

    container.querySelector("#btn-jn-xp-add").onclick = () => {
      const addVal = Math.max(1, parseInt(container.querySelector("#jn-xp-add-inp").value, 10) || 0);
      let ready = false;
      if (typeof st.addXp === "function") {
        const r = st.addXp(addVal, "Registro na Jornada", prof);
        ready = Boolean(r && r.progress && (r.progress.canLevelUp || r.progress.readyToLevelUp));
      } else {
        ch.xp = (Number(ch.xp) || 0) + addVal;
        st.save("jornada:add-xp");
        ready = getXpProgressSafe(prof).canLevelUp;
      }
      playSfx(ready ? "ascension" : "xp_gain");
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
      toast(`<strong>+${addVal.toLocaleString("pt-BR")} XP</strong> registrados!`);
    };

    const btnSetXp = container.querySelector("#btn-jn-gm-set-xp");
    if (btnSetXp) {
      btnSetXp.onclick = () => {
        const val = Math.max(0, parseInt(container.querySelector("#jn-xp-add-inp").value, 10) || 0);
        ch.xp = val;
        st.save("jornada:gm-set-xp");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, container);
        toast(`XP definido para <strong>${val.toLocaleString("pt-BR")}</strong>.`);
      };
    }

    const body = container.querySelector("#jornada-section-body");
    if (ui.activeSection === "arvore") renderArvoreSection(prof, body, container, clsApi, spApi, totalLvl, gmMode);
    else if (ui.activeSection === "talentos") renderTalentosSection(prof, body, container, totalLvl, budget, styleBudget, gmMode);
    else renderProficienciasSection(prof, body, container, origApi, gmMode);
  }

  /* --------------------------------------------------------------------------
     6. SEÇÃO 1: ÁRVORE DA ALMA UNIFICADA (<canvas> 2D HiDPI OU LISTA VERTICAL)
     -------------------------------------------------------------------------- */
  function renderArvoreSection(prof, body, rootContainer, clsApi, spApi, totalLvl, gmMode) {
    const st = getStore();
    const sh = getShell();
    const soulTree = getSoulTree();
    const hasCanvasEngine = Boolean(soulTree && typeof soulTree.mount === "function" && global.LIVRO_ALMA_CANVAS_VIEWPORT);
    const ch = prof.character;
    const classes = ch.classes || [];
    if (!classes.length) {
      body.innerHTML = `<div class="parchment-box"><p class="muted-note">Nenhuma classe registrada neste personagem.</p></div>`;
      return;
    }
    if (ui.treeClassIdx >= classes.length) ui.treeClassIdx = 0;

    const layoutMode = getTreeLayoutMode();
    const entry = classes[ui.treeClassIdx];
    const clsDef = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    const clsLvl = Math.max(1, Number(entry.level) || 1);

    if (layoutMode === "lista" || !hasCanvasEngine) {
      const subGate = Number(clsDef && clsDef.subclassLevel) || 3;
      const fogLimit = Math.min(20, Math.max(clsLvl + 2, clsLvl < subGate ? subGate : clsLvl + 2));
      const maxLevelShown = (ui.treeViewMode === "open" || gmMode) ? 20 : fogLimit;

      body.innerHTML = `
        ${layoutMode !== "lista" && !hasCanvasEngine ? `<div class="lock-notice" style="margin-bottom:0.55rem;">Motor <code>js/core/canvas-viewport.js</code> ou <code>js/core/soul-tree-engine.js</code> não carregado no <code>index.html</code> — exibindo modo Lista Vertical.</div>` : ""}
        <div class="parchment-box" style="margin-bottom:0.7rem;">
          <div class="la-split-bar">
            <div class="la-bar-left">
              <div class="segmented">
                <button type="button" class="seg-btn" data-tree-layout="arvore">Árvore Frondosa</button>
                <button type="button" class="seg-btn active" data-tree-layout="lista">Lista Vertical</button>
              </div>
              <div class="segmented">
                <button type="button" class="seg-btn ${ui.treeViewMode === "fog" ? "active" : ""}" data-tree-mode="fog">Névoa</button>
                <button type="button" class="seg-btn ${ui.treeViewMode === "open" ? "active" : ""}" data-tree-mode="open">Completo (1–20)</button>
              </div>
            </div>
            ${classes.length > 1 ? `
              <div class="la-bar-right">
                <div class="segmented">
                  ${classes.map((ce, idx) => {
                    const cd = clsApi && clsApi.getClassById ? clsApi.getClassById(ce.classId) : null;
                    return `<button type="button" class="seg-btn ${idx === ui.treeClassIdx ? "active" : ""}" data-tree-cls="${idx}">${esc((cd && cd.name) || ce.classId)} ${ce.level}</button>`;
                  }).join("")}
                </div>
              </div>` : ""}
          </div>
        </div>
        ${buildListTreeHtml(prof, clsApi, spApi, totalLvl, maxLevelShown, gmMode)}
      `;
      bindListInteractions(prof, body, rootContainer, clsApi, entry, clsDef, clsLvl, totalLvl, gmMode, st, sh);
      enhanceScope(body);
      return;
    }

    let built;
    try {
      built = buildSoulTreeConfig(prof, clsApi, spApi, totalLvl, gmMode);
    } catch (err) {
      console.error("[Livro da Alma] Erro ao construir grafo da Árvore da Alma:", err);
      body.innerHTML = `
        <div class="parchment-box" style="border-color:var(--wax);">
          <h3>⚠️ Erro ao montar a Árvore da Alma</h3>
          <p class="muted-note" style="font-size:0.82rem;"><code>${esc(err && err.message ? err.message : String(err))}</code></p>
          <button type="button" id="btn-st-fallback-list" class="btn btn-gold btn-sm">📋 Abrir em Lista Vertical</button>
        </div>`;
      const bFb = body.querySelector("#btn-st-fallback-list");
      if (bFb) bFb.onclick = () => setTreeLayoutMode("lista", prof, rootContainer);
      return;
    }

    const subBarHtml = classes.length > 1 ? `
      <div class="st-bough-bar" style="padding:0.35rem 0.72rem;">
        <span class="st-bough-label" style="align-self:center;">Tronco da Classe:</span>
        ${classes.map((ce, idx) => {
          const cd = clsApi && clsApi.getClassById ? clsApi.getClassById(ce.classId) : null;
          return `<button type="button" class="st-hud-btn ${idx === ui.treeClassIdx ? "active" : ""}" data-tree-cls="${idx}">⚔️ ${esc((cd && cd.name) || ce.classId)} Nv.${ce.level}</button>`;
        }).join("")}
      </div>` : "";

    body.innerHTML = `<div id="soul-tree-host"></div>${gmMode ? `<div style="margin-top:0.7rem;" id="soul-tree-gm-host">${buildGmArvoreBoxHtml(prof, clsApi, totalLvl)}</div>` : ""}`;

    const safeSlug = norm(ch.name || "heroi").replace(/[^a-z0-9]+/g, "-") || "heroi";
    const host = body.querySelector("#soul-tree-host");
    let mounted = null;

    try {
      mounted = soulTree.mount(host, {
        treeId: `soul_tree_v72_c2d_${prof.id || "hero"}`,
        classId: built.classId,
        heroLevel: built.heroLevel,
        exportFilename: `arvore-da-alma-${safeSlug}.png`,
        width: built.width,
        height: built.height,
        heightPx: 620,
        boughs: built.boughs,
        nodes: built.nodes,
        edges: built.edges,
        fogBannerText: built.fogBannerText,
        subBarHtml,
        legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#64748b; border:1px dashed #cbd5e1;"></span> ⊘ Ramo Perdido</span>`,
        extraTopControlsHtml: `
          <button type="button" class="st-hud-btn active" data-tree-layout="arvore">Árvore</button>
          <button type="button" class="st-hud-btn" data-tree-layout="lista">Lista</button>
          <span style="opacity:0.35;">|</span>
          <button type="button" class="st-hud-btn ${ui.treeViewMode === "fog" ? "active" : ""}" data-tree-mode="fog">Névoa</button>
          <button type="button" class="st-hud-btn ${ui.treeViewMode === "open" ? "active" : ""}" data-tree-mode="open">1–20</button>
          <button type="button" class="st-hud-btn ${ui.showLostBranches ? "active" : ""}" data-st-toggle-lost="1" title="Mostra ou oculta galhos perdidos por suas escolhas">
            ⊘ Perdidos${built.lostCount ? ` (${built.lostCount})` : ""}
          </button>`,
        renderInspector: (node) => renderInspectorHtml(node),
        bindInspector: (inspEl) => {
          const btnDraftSub = inspEl.querySelector("#btn-st-draft-sub");
          if (btnDraftSub) {
            btnDraftSub.onclick = () => {
              ui.draftSelections[btnDraftSub.dataset.dkey] = btnDraftSub.dataset.subname;
              playSfx("draft");
              toast(`📝 Subclasse <strong>${esc(btnDraftSub.dataset.subname)}</strong> marcada em rascunho.`);
              render(prof, rootContainer);
            };
          }

          const btnSealSub = inspEl.querySelector("#btn-st-seal-sub-direct");
          if (btnSealSub) {
            btnSealSub.onclick = () => {
              const cIdx = parseInt(btnSealSub.dataset.cidx, 10) || 0;
              const targetEntry = classes[cIdx] || entry;
              const subName = btnSealSub.dataset.subname;
              if (!targetEntry || !subName) return;
              const targetDef = clsApi && clsApi.getClassById ? clsApi.getClassById(targetEntry.classId) : clsDef;
              targetEntry.subclass = subName;
              delete ui.draftSelections[`subclass:${targetEntry.classId}:${cIdx}`];
              if (typeof st.sealDecision === "function") {
                st.sealDecision(`subclass:${targetEntry.classId}`, {
                  kind: "mandatory_irreversible",
                  classId: targetEntry.classId,
                  classLevel: Number(targetEntry.level) || 1,
                  title: `Subclasse (${(targetDef && targetDef.name) || targetEntry.classId})`,
                  value: subName
                }, prof);
              } else {
                ch.sealedDecisions[`subclass:${targetEntry.classId}`] = subName;
              }
              pushTimeline(prof, `Subclasse Selada: ${subName}`, `Escolha definitiva selada em ${(targetDef && targetDef.name) || targetEntry.classId}.`);
              st.save("jornada:subclass-sealed");
              if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
              playSfx("seal");
              if (sh) sh.renderHeaderAndChrome();
              render(prof, rootContainer);
              toast(`🔏 Subclasse <strong>${esc(subName)}</strong> selada! Os demais ramos agora aparecem como Ramos Perdidos (⊘).`);
            };
          }

          const btnDraftCh = inspEl.querySelector("#btn-st-draft-choice");
          if (btnDraftCh) {
            btnDraftCh.onclick = () => {
              ui.draftSelections[btnDraftCh.dataset.ckey] = btnDraftCh.dataset.cid;
              playSfx("draft");
              render(prof, rootContainer);
            };
          }

          const btnSealCh = inspEl.querySelector("#btn-st-seal-choice-direct");
          if (btnSealCh) {
            btnSealCh.onclick = () => {
              const key = btnSealCh.dataset.ckey;
              const val = btnSealCh.dataset.cid;
              const title = btnSealCh.dataset.fname || key;
              const cname = btnSealCh.dataset.cname || val;
              if (typeof st.sealDecision === "function") {
                st.sealDecision(key, {
                  kind: "mandatory_irreversible",
                  classId: btnSealCh.dataset.clsid || entry.classId,
                  classLevel: parseInt(btnSealCh.dataset.lvl, 10) || 1,
                  title,
                  value: val
                }, prof);
              } else {
                ch.sealedDecisions[key] = val;
              }
              delete ui.draftSelections[key];
              pushTimeline(prof, `Escolha Selada: ${title}`, `Opção "${cname}" selada na Árvore da Alma.`);
              st.save("jornada:choice-sealed");
              if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
              playSfx("seal");
              render(prof, rootContainer);
              toast(`🔏 Escolha <strong>${esc(cname)}</strong> selada!`);
            };
          }

          const btnTal = inspEl.querySelector("#btn-st-goto-talentos");
          if (btnTal) btnTal.onclick = () => { ui.activeSection = "talentos"; playSfx("click"); render(prof, rootContainer); };

          const btnGrim = inspEl.querySelector("#btn-st-goto-grimorio");
          if (btnGrim && sh) btnGrim.onclick = () => { sh.switchView("view-ficha"); sh.switchFichaSub("sub-ficha-grimorio"); };

          const btnComp = inspEl.querySelector("#btn-st-goto-companheiros");
          if (btnComp && sh) btnComp.onclick = () => { sh.switchView("view-ficha"); sh.switchFichaSub("sub-ficha-companheiros"); };

          const btnRel = inspEl.querySelector("#btn-st-goto-relics");
          if (btnRel && sh) btnRel.onclick = () => { sh.switchView("view-arsenal"); sh.switchArsenalSub("sub-arsenal-forja"); };

          const btnCro = inspEl.querySelector("#btn-st-goto-cronica");
          if (btnCro && sh) btnCro.onclick = () => { sh.switchView("view-ficha"); sh.switchFichaSub("sub-ficha-cronica"); };

          const btnBench = inspEl.querySelector("#btn-st-goto-bench");
          if (btnBench && sh) {
            btnBench.onclick = () => {
              const bid = btnBench.dataset.benchId || "forja";
              sh.switchView("view-arsenal");
              sh.switchArsenalSub("sub-arsenal-bancada");
              if (global.LIVRO_ALMA_BANCADAS_UI && typeof global.LIVRO_ALMA_BANCADAS_UI.setActiveBench === "function") {
                global.LIVRO_ALMA_BANCADAS_UI.setActiveBench(bid);
              }
            };
          }

          enhanceScope(inspEl);
        },
        onBindExtraHud: (shellEl) => {
          shellEl.querySelectorAll("[data-tree-layout]").forEach((b) => {
            b.onclick = () => setTreeLayoutMode(b.dataset.treeLayout, prof, rootContainer);
          });
          shellEl.querySelectorAll("[data-tree-mode]").forEach((b) => {
            b.onclick = () => {
              ui.treeViewMode = b.dataset.treeMode;
              if (ui.treeViewMode === "open") ui.showLostBranches = true;
              playSfx("click");
              render(prof, rootContainer);
            };
          });
          shellEl.querySelectorAll("[data-tree-cls]").forEach((b) => {
            b.onclick = () => { ui.treeClassIdx = parseInt(b.dataset.treeCls, 10) || 0; playSfx("click"); render(prof, rootContainer); };
          });
          const btnLost = shellEl.querySelector("[data-st-toggle-lost]");
          if (btnLost) {
            btnLost.onclick = () => {
              ui.showLostBranches = !ui.showLostBranches;
              playSfx("click");
              render(prof, rootContainer);
            };
          }
        }
      });

      // Garante medição real do <canvas> após o painel ficar visível no DOM
      if (mounted && mounted.viewport) {
        global.requestAnimationFrame(() => {
          if (!host.isConnected) return;
          mounted.viewport.resize();
          mounted.viewport.requestRender();
        });
        global.setTimeout(() => {
          if (!host.isConnected) return;
          mounted.viewport.resize();
          mounted.viewport.requestRender();
        }, 120);
      }
    } catch (err) {
      console.error("[Livro da Alma] Erro ao renderizar Canvas da Árvore da Alma:", err);
      host.innerHTML = `
        <div class="parchment-box" style="border-color:var(--wax);">
          <h3>⚠️ Falha ao renderizar o Canvas da Árvore da Alma</h3>
          <p class="muted-note" style="font-size:0.82rem;"><code>${esc(err && err.message ? err.message : String(err))}</code></p>
          <button type="button" id="btn-st-fallback-list2" class="btn btn-gold btn-sm">📋 Abrir em Lista Vertical</button>
        </div>`;
      const bFb2 = host.querySelector("#btn-st-fallback-list2");
      if (bFb2) bFb2.onclick = () => setTreeLayoutMode("lista", prof, rootContainer);
    }

    const gmHost = body.querySelector("#soul-tree-gm-host");
    if (gmHost) bindGmBoxButtons(gmHost, prof, entry, st, sh, rootContainer);
  }

  /* --------------------------------------------------------------------------
     6B. MODO LISTA VERTICAL
     -------------------------------------------------------------------------- */
  function buildChoiceControlsHtml(entry, clsDef, clsLvl, subGate, subclasses, featsAtLvl, isReached, ch, gmMode, subDraftKey) {
    const isSubLvl = clsLvl === subGate;
    const currentSubDraft = ui.draftSelections[subDraftKey] != null ? ui.draftSelections[subDraftKey] : (entry.subclass || "");
    const subSealed = Boolean(entry.subclass) && !gmMode;

    const subHtml = isSubLvl ? `
      <div style="margin:0.3rem 0; padding:0.42rem; border-radius:7px; background:rgba(184,138,53,0.1); border:1px dashed var(--gold);">
        <div class="box-header" style="margin-bottom:0.18rem;">
          <strong>🔏 Subclasse (${esc((clsDef && clsDef.name) || entry.classId)})</strong>
          ${entry.subclass ? `<span class="badge badge-emerald">${subSealed ? "Selada" : "GM"}: ${esc(entry.subclass)}</span>` : `<span class="badge badge-wax">Rascunho</span>`}
        </div>
        ${isReached ? (subSealed ? `
          <div class="muted-note" style="font-size:0.78rem;">Selada: <strong>${esc(entry.subclass)}</strong>.</div>
        ` : `
          <div class="inline-controls wrap" style="margin-top:0.22rem;">
            ${subclasses.length ? `
              <select id="jn-sub-draft-${esc(subDraftKey)}" name="jornadaSubDraft_${esc(subDraftKey)}" data-draft-sub="${esc(subDraftKey)}" style="flex:1;">
                <option value="">— Testar Subclasse —</option>
                ${subclasses.map((sb) => `<option value="${esc(sb.name)}" ${currentSubDraft === sb.name ? "selected" : ""}>${esc(sb.name)}${sb.summary ? ` — ${esc(sb.summary)}` : ""}</option>`).join("")}
              </select>` : `
              <input type="text" id="jn-sub-draft-${esc(subDraftKey)}" name="jornadaSubDraft_${esc(subDraftKey)}" data-draft-sub="${esc(subDraftKey)}" value="${esc(currentSubDraft)}" placeholder="Nome da Subclasse..." style="flex:1;">`}
            <button type="button" class="btn btn-gold btn-sm" data-seal-sub="${esc(subDraftKey)}" data-seal-sub-idx="${entry._classIdx}" ${!currentSubDraft ? "disabled" : ""}>Selar</button>
          </div>
        `) : `<div class="muted-note" style="font-size:0.76rem;">Escolha definitiva de Subclasse no Nível ${subGate} da classe.</div>`}
      </div>` : "";

    const featsHtml = featsAtLvl.length ? `
      <div style="display:flex; flex-direction:column; gap:0.28rem; margin-top:0.28rem;">
        ${featsAtLvl.map((feat) => {
          const hasChoice = Boolean(feat.choiceKey && Array.isArray(feat.choices) && feat.choices.length);
          const sealedVal = hasChoice ? getSealedValue(ch, feat.choiceKey) : "";
          const draftVal = hasChoice ? (ui.draftSelections[feat.choiceKey] != null ? ui.draftSelections[feat.choiceKey] : sealedVal) : "";
          const choiceLocked = Boolean(sealedVal) && !gmMode;
          const chosenObj = hasChoice ? feat.choices.find((c) => c.id === (sealedVal || draftVal)) : null;

          return `
            <div style="padding:0.28rem 0.42rem; border-radius:6px; background:rgba(0,0,0,0.04); border:1px solid var(--border); font-size:0.78rem;">
              <div class="box-header" style="margin-bottom:0.08rem; padding-bottom:0.15rem;">
                <strong>${esc(feat.name)}</strong>
                ${hasChoice ? (sealedVal ? `<span class="badge badge-emerald">Selada: ${esc(chosenObj ? chosenObj.name : sealedVal)}</span>` : `<span class="badge badge-wax">Pendente</span>`) : ""}
              </div>
              <div style="font-size:0.77rem;">${esc(feat.desc || feat.summary || "")}</div>
              ${hasChoice && isReached && !choiceLocked ? `
                <div class="inline-controls wrap" style="margin-top:0.3rem;">
                  <select id="jn-ch-${esc(feat.choiceKey)}" name="jornadaChoice_${esc(feat.choiceKey)}" data-draft-choice="${esc(feat.choiceKey)}" style="flex:1;">
                    <option value="">— Explorar opção —</option>
                    ${feat.choices.map((c) => `<option value="${esc(c.id)}" ${draftVal === c.id ? "selected" : ""}>${esc(c.name)} — ${esc(c.summary || "")}</option>`).join("")}
                  </select>
                  <button type="button" class="btn btn-gold btn-sm" data-seal-choice="${esc(feat.choiceKey)}" data-seal-title="${esc(feat.name)}" data-seal-cls="${esc(entry.classId)}" data-seal-lvl="${clsLvl}" ${!draftVal ? "disabled" : ""}>Selar</button>
                </div>` : ""}
            </div>`;
        }).join("")}
      </div>` : "";

    return { subHtml, featsHtml };
  }

  function buildListTreeHtml(prof, clsApi, spApi, totalLvl, maxLevelShown, gmMode) {
    const ch = prof.character;
    const classes = ch.classes || [];
    const entry = Object.assign({}, classes[ui.treeClassIdx], { _classIdx: ui.treeClassIdx });
    const clsDef = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    const clsLvl = Math.max(1, Number(entry.level) || 1);
    const subGate = Number(clsDef && clsDef.subclassLevel) || 3;
    const subclasses = getSubclassesNormalized(clsDef);
    const asiGates = getClassAsiMilestones(entry.classId);

    const progByLvl = {};
    ((clsDef && Array.isArray(clsDef.progression)) ? clsDef.progression : []).forEach((p) => {
      const l = Number(p.lvl) || 1;
      if (!progByLvl[l]) progByLvl[l] = [];
      progByLvl[l].push(p);
    });

    const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const spTraitsNow = spApi && typeof spApi.getEffectiveTraits === "function"
      ? spApi.getEffectiveTraits(ch.speciesId, ch.subraceId, totalLvl)
      : ((sp && sp.traits) || []);

    const subDraftKey = `subclass:${entry.classId}:${ui.treeClassIdx}`;
    const nodesHtml = [];

    for (let lvl = 1; lvl <= maxLevelShown; lvl++) {
      const isReached = lvl <= clsLvl;
      const isCurrent = lvl === clsLvl;
      const featsAtLvl = progByLvl[lvl] || [];
      const isSubLvl = lvl === subGate;
      const isAsiLvl = asiGates.includes(lvl);
      const isBpUp = [5, 9, 13, 17].includes(lvl);
      const tierUpgrade = lvl === 5 ? "Tomo de Ferro e Prata" : (lvl === 11 ? "Grimório de Couro e Ouro" : (lvl === 17 ? "Códice Estelar" : ""));
      const spMilestones = (spApi && typeof spApi.getLevelUpDecisions === "function")
        ? spApi.getLevelUpDecisions(ch.speciesId, lvl, ch.subraceId)
        : [];

      const hasPendingChoice = isReached && (
        (isSubLvl && !entry.subclass) ||
        featsAtLvl.some((f) => f.choiceKey && Array.isArray(f.choices) && f.choices.length && !getSealedValue(ch, f.choiceKey))
      );

      const borderCol = hasPendingChoice ? "var(--wax)" : (isCurrent ? "var(--gold)" : (isReached ? "var(--emerald)" : "var(--border)"));
      const stateBadge = hasPendingChoice
        ? `<span class="badge badge-wax">Escolha Pendente</span>`
        : (isCurrent ? `<span class="badge badge-gold">Nível Atual</span>` : (isReached ? `<span class="badge badge-emerald">Alcançado</span>` : `<span class="badge badge-ink">Futuro</span>`));

      const { subHtml, featsHtml } = buildChoiceControlsHtml(
        entry, clsDef, lvl, subGate, subclasses, featsAtLvl, isReached, ch, gmMode, subDraftKey
      );

      nodesHtml.push(`
        <div class="feature-card" style="border-left-width:4px; border-left-color:${borderCol}; opacity:${isReached ? "1" : "0.72"};">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <div class="inline-controls wrap">
              <strong>Nível ${lvl}</strong>
              ${stateBadge}
              ${isAsiLvl ? `<span class="badge badge-gold">ASI / Talento</span>` : ""}
              ${isBpUp ? `<span class="badge badge-steel">BP +${getBpSafe(lvl)}</span>` : ""}
              ${tierUpgrade ? `<span class="badge badge-arcane">${tierUpgrade}</span>` : ""}
            </div>
            ${isReached && isAsiLvl ? `<button type="button" class="btn btn-ink btn-sm" data-goto-talentos="1">Abrir Talentos/ASI</button>` : ""}
          </div>
          ${subHtml}
          ${featsHtml || (!isSubLvl && !isAsiLvl ? `<div class="muted-note" style="font-size:0.78rem;">Progressão de Dados de Vida, espaços de magia e recursos de classe.</div>` : "")}
          ${spMilestones.length ? `
            <div style="margin-top:0.3rem; padding-top:0.25rem; border-top:1px dashed var(--border);">
              ${spMilestones.map((ms) => `<div style="font-size:0.78rem;"><strong>🧬 ${esc(ms.title)}:</strong> ${esc(ms.desc)}</div>`).join("")}
            </div>` : ""}
        </div>`);
    }

    return `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>📋 Trilha de ${esc((clsDef && clsDef.name) || entry.classId)} (Nv. ${clsLvl})</h3>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${nodesHtml.join("")}
            ${maxLevelShown < 20 ? `
              <div class="parchment-box" style="text-align:center; border-style:dashed;">
                <p class="muted-note" style="margin:0 0 0.35rem;"><strong>Névoa da Jornada ativa:</strong> os níveis ${maxLevelShown + 1}–20 serão revelados conforme você ascender.</p>
                <button type="button" id="btn-tree-reveal-all" class="btn btn-ink btn-sm">🗺️ Abrir Planejamento Completo (1–20)</button>
              </div>` : ""}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="parchment-box">
            <div class="box-header">
              <h3>🧬 Espécie: ${esc((sp && sp.name) || ch.speciesId)}</h3>
              <span class="badge badge-emerald">${esc(spApi && spApi.buildSummary ? spApi.buildSummary(ch.speciesId, ch.subraceId) : "Desl. 9 m")}</span>
            </div>
            ${spTraitsNow.length ? `
              <div style="display:flex; flex-direction:column; gap:0.38rem;">
                ${spTraitsNow.map((tr) => `
                  <div class="feature-card" style="border-left-color:var(--emerald);">
                    <strong>${esc(tr.name)}</strong>
                    <p style="font-size:0.79rem; margin:0.15rem 0 0;">${esc(tr.desc || "")}</p>
                  </div>`).join("")}
              </div>` : `<p class="muted-note">Espécie personalizada.</p>`}
          </div>

          ${gmMode ? buildGmArvoreBoxHtml(prof, clsApi, totalLvl) : ""}
        </div>
      </div>
    `;
  }

  function buildGmArvoreBoxHtml(prof, clsApi, totalLvl) {
    const classes = (prof.character && prof.character.classes) || [];
    const entry = classes[ui.treeClassIdx] || classes[0];
    if (!entry) return "";
    const clsDef = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    return `
      <div class="parchment-box" style="border-color:var(--gold);">
        <div class="box-header">
          <h4>👑 Ajustes do Mestre (Modo GM)</h4>
          <span class="badge badge-gold">Apenas Mestre</span>
        </div>
        <p class="muted-note" style="font-size:0.78rem;">No Modo Mestre você pode destravar qualquer Subclasse/Escolha selada, conceder Marcos de Nível ou ajustar níveis diretamente.</p>
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          ${entry.level > 1 ? `<button type="button" id="btn-gm-lvl-down" class="btn btn-ink btn-sm">−1 Nível em ${esc((clsDef && clsDef.name) || entry.classId)}</button>` : ""}
          <button type="button" id="btn-gm-force-asc" class="btn btn-gold btn-sm" ${totalLvl >= 20 ? "disabled" : ""}>✨ Abrir Ritual de Ascensão</button>
        </div>
      </div>`;
  }

  function bindGmBoxButtons(body, prof, entry, st, sh, rootContainer) {
    const gmDown = body.querySelector("#btn-gm-lvl-down");
    if (gmDown && entry) {
      gmDown.onclick = () => {
        if (entry.level > 1) {
          entry.level -= 1;
          st.save("jornada:gm-lvl-down");
          if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:gm-lvl-down");
          if (sh) sh.renderHeaderAndChrome();
          render(prof, rootContainer);
          toast(`Nível reduzido para ${entry.level}.`);
        }
      };
    }
    const gmForce = body.querySelector("#btn-gm-force-asc");
    if (gmForce && sh && typeof sh.openAscensionModal === "function") {
      gmForce.onclick = () => sh.openAscensionModal(prof);
    }
  }

  function bindListInteractions(prof, body, rootContainer, clsApi, entry, clsDef, clsLvl, totalLvl, gmMode, st, sh) {
    const ch = prof.character;
    const classes = ch.classes || [];

    body.querySelectorAll("[data-tree-layout]").forEach((b) => {
      b.onclick = () => setTreeLayoutMode(b.dataset.treeLayout, prof, rootContainer);
    });
    body.querySelectorAll("[data-tree-cls]").forEach((b) => {
      b.onclick = () => { ui.treeClassIdx = parseInt(b.dataset.treeCls, 10) || 0; playSfx("click"); render(prof, rootContainer); };
    });
    body.querySelectorAll("[data-tree-mode]").forEach((b) => {
      b.onclick = () => { ui.treeViewMode = b.dataset.treeMode; playSfx("click"); render(prof, rootContainer); };
    });
    const revAll = body.querySelector("#btn-tree-reveal-all");
    if (revAll) revAll.onclick = () => { ui.treeViewMode = "open"; playSfx("click"); render(prof, rootContainer); };

    body.querySelectorAll("[data-goto-talentos]").forEach((b) => {
      b.onclick = () => { ui.activeSection = "talentos"; playSfx("click"); render(prof, rootContainer); };
    });

    body.querySelectorAll("[data-draft-sub]").forEach((el) => {
      const evType = el.tagName === "INPUT" ? "input" : "change";
      el.addEventListener(evType, () => {
        ui.draftSelections[el.dataset.draftSub] = el.value;
        playSfx("draft");
        if (evType === "change") render(prof, rootContainer);
        else {
          const btn = body.querySelector(`[data-seal-sub="${el.dataset.draftSub}"]`);
          if (btn) btn.disabled = !el.value.trim();
        }
      });
    });

    body.querySelectorAll("[data-seal-sub]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.sealSub;
        const cIdx = parseInt(btn.dataset.sealSubIdx, 10);
        const targetEntry = Number.isFinite(cIdx) && classes[cIdx] ? classes[cIdx] : entry;
        const targetDef = clsApi && clsApi.getClassById ? clsApi.getClassById(targetEntry.classId) : clsDef;
        const val = String(ui.draftSelections[key] || "").trim();
        if (!val || !targetEntry) return;
        targetEntry.subclass = val;
        delete ui.draftSelections[key];
        if (typeof st.sealDecision === "function") {
          st.sealDecision(`subclass:${targetEntry.classId}`, {
            kind: "mandatory_irreversible",
            classId: targetEntry.classId,
            classLevel: Number(targetEntry.level) || 1,
            title: `Subclasse (${(targetDef && targetDef.name) || targetEntry.classId})`,
            value: val
          }, prof);
        } else {
          ch.sealedDecisions[`subclass:${targetEntry.classId}`] = val;
        }
        pushTimeline(prof, `Subclasse Selada: ${val}`, `Escolha definitiva selada em ${(targetDef && targetDef.name) || targetEntry.classId} Nv. ${targetEntry.level}.`);
        st.save("jornada:subclass-sealed");
        if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("seal");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
        toast(`Subclasse <strong>${esc(val)}</strong> selada na Árvore da Alma!`);
      };
    });

    body.querySelectorAll("[data-draft-choice]").forEach((sel) => {
      sel.onchange = () => { ui.draftSelections[sel.dataset.draftChoice] = sel.value; playSfx("draft"); render(prof, rootContainer); };
    });

    body.querySelectorAll("[data-seal-choice]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.sealChoice;
        const title = btn.dataset.sealTitle || key;
        const cId = btn.dataset.sealCls || entry.classId;
        const cL = parseInt(btn.dataset.sealLvl, 10) || clsLvl;
        const val = ui.draftSelections[key];
        if (!val) return;
        if (typeof st.sealDecision === "function") {
          st.sealDecision(key, {
            kind: "mandatory_irreversible",
            classId: cId,
            classLevel: cL,
            title,
            value: val
          }, prof);
        } else {
          ch.sealedDecisions[key] = val;
        }
        delete ui.draftSelections[key];
        pushTimeline(prof, `Escolha Selada: ${title}`, `Opção "${val}" selada na Árvore da Alma.`);
        st.save("jornada:choice-sealed");
        if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("seal");
        render(prof, rootContainer);
        toast(`Escolha <strong>${esc(title)}</strong> selada!`);
      };
    });

    bindGmBoxButtons(body, prof, entry, st, sh, rootContainer);
  }

  /* --------------------------------------------------------------------------
     7. SEÇÃO 2: TALENTOS & ASI (COM FAVORITOS ⭐ & FILTRO UNIFICADO v7.2)
     -------------------------------------------------------------------------- */
  function renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode) {
    const st = getStore();
    const sh = getShell();
    const fApi = getFeats();
    const ch = prof.character;
    const allFeats = getAllFeatsCatalog();
    const favIds = getFavoriteFeatIds(prof);
    const favSet = new Set(favIds);

    const isLivroAlmaSrc = ui.featSource === "Livro da Alma";
    const filteredRes = (fApi && typeof fApi.filterFeats === "function")
      ? fApi.filterFeats({
          category: ui.featCat,
          source: isLivroAlmaSrc ? "all" : ui.featSource,
          query: ui.featQuery,
          respectGmBypass: gmMode
        }, prof, ui.showLockedFeats)
      : { visible: allFeats.map((item) => ({ item, eval: { ok: false, alreadyOwned: false, reasons: ["Motor de pré-requisitos não carregado."] } })), hiddenCount: 0 };

    let visibleEntries = filteredRes.visible.slice();
    if (isLivroAlmaSrc) {
      visibleEntries = visibleEntries.filter((entry) => entry && entry.item && norm(entry.item.source).includes("livro da alma"));
    }
    if (ui.featFavoritesOnly) {
      visibleEntries = visibleEntries.filter((entry) => entry && entry.item && favSet.has(entry.item.id));
    }
    visibleEntries.sort((a, b) => {
      const fa = favSet.has(a.item.id) ? 1 : 0;
      const fb = favSet.has(b.item.id) ? 1 : 0;
      if (fb !== fa) return fb - fa;
      return String(a.item.name || "").localeCompare(String(b.item.name || ""), "pt-BR");
    });

    const canSpendAsi = gmMode || budget.available > 0;
    const canPickAny = gmMode || budget.available > 0 || styleBudget.available > 0;
    const totalPending = budget.available + styleBudget.available;

    const evalById = {};
    visibleEntries.forEach((entry) => {
      if (entry && entry.item && entry.item.id) evalById[entry.item.id] = entry.eval;
    });

    body.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.15rem;">
            <h3 style="margin:0;">Seus Talentos Ativos (${ch.feats.length})</h3>
            <div class="muted-note" style="font-size:0.8rem;">
              Orçamento de Evolução (ASI / Geral / Épica): <strong>${budget.available} disponível(is)</strong> de ${budget.earned} marco(s) ganho(s)
              ${styleBudget.earned > 0 ? ` • Estilos de Luta pendentes: <strong>${styleBudget.available}</strong>/${styleBudget.earned}` : ""}
              ${gmMode ? " • Modo Mestre (livre)" : ""}.
            </div>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-jn-open-asi" class="btn btn-gold btn-sm" ${!canSpendAsi ? "disabled" : ""} title="${canSpendAsi ? "Gasta 1 Ponto de Evolução para +2 ou +1/+1" : "Sem Pontos de Evolução disponíveis"}">+2 ASI (Atributos)</button>
            <button type="button" id="btn-jn-toggle-feats" class="btn ${ui.showFeatPicker ? "btn-ink" : (canPickAny ? "btn-wax" : "btn-ink")} btn-sm">
              ${ui.showFeatPicker
                ? "✕ Fechar Catálogo"
                : (canPickAny
                    ? (gmMode ? `+ Gerenciar Talentos (GM • ${allFeats.length})` : `+ Escolher Talento (${totalPending} disp.)`)
                    : `Consultar Talentos (${favIds.length} ★)`)}
            </button>
          </div>
        </div>

        ${!gmMode && !canPickAny ? `
          <div class="lock-notice" style="margin-bottom:0.55rem;">
            <strong>Novos talentos travados fora dos marcos de evolução:</strong>
            Talentos de <strong>Origem (50)</strong> só entram na Criação do Personagem; <strong>Estilos de Luta</strong> nos marcos de classe; <strong>Gerais</strong> e <strong>Épicas</strong> exigem Ponto de Evolução (Nv. 4, 8, 12, 16, 19; Guerreiro 6/14; Ladino 10) ou concessão do Mestre. Use <strong>★</strong> no catálogo para favoritar talentos para os próximos níveis!
          </div>` : ""}

        ${ch.feats.length ? `
          <div class="card-grid">
            ${ch.feats.map((f, idx) => {
              const def = resolveFeatDef(f);
              const catMeta = (def && fApi && fApi.CATEGORIES && fApi.CATEGORIES[def.category]) || { icon: "★", label: "Talento" };
              return `
                <article class="feat-card" style="border-left-color:var(--gold);">
                  <div class="spell-card-head">
                    <strong>${esc((def && def.name) || (typeof f === "string" ? f : f.name))}</strong>
                    ${gmMode ? `<button type="button" class="btn btn-ink btn-sm" data-rem-feat="${idx}" title="Remover talento (Modo Mestre)">✕</button>` : `<span class="badge badge-emerald">Selado</span>`}
                  </div>
                  <div class="muted-note" style="font-size:0.75rem;">
                    ${esc((typeof f === "object" && f.source) || catMeta.label)}${typeof f === "object" && f.asiAttr ? ` • +1 ${esc(f.asiAttr)}` : ""}
                  </div>
                  <p style="font-size:0.8rem; margin:0.2rem 0 0;">${esc((def && def.summary) || "")}</p>
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Nenhum talento registrado ainda.</p>`}
      </div>

      ${ui.showFeatPicker ? `
        <div class="parchment-box">
          <div class="la-split-bar" style="margin-bottom:0.55rem;">
            <div class="la-bar-left">
              <h3 style="margin:0;">Catálogo de Talentos (${visibleEntries.length} exibidos de ${allFeats.length})${!canPickAny ? " — Planejamento" : ""}</h3>
            </div>
            <div class="la-bar-right">
              <button type="button" id="btn-jn-feat-fav-only" class="btn btn-sm ${ui.featFavoritesOnly ? "btn-gold" : "btn-ink"}">★ Favoritos (${favIds.length})</button>
              <label class="check-pill" for="jn-feat-show-locked" style="font-size:0.78rem;">
                <input type="checkbox" id="jn-feat-show-locked" name="jornadaShowLockedFeats" ${ui.showLockedFeats ? "checked" : ""}>
                <span>Bloqueados (${filteredRes.hiddenCount || 0})</span>
              </label>
            </div>
          </div>

          <div class="la-filter-strip" style="margin-bottom:0.65rem;">
            <input type="text" id="jn-feat-search" name="jornadaFeatSearch" placeholder="Filtrar por nome, benefício ou pré-requisito..." value="${esc(ui.featQuery)}">
            <select id="jn-feat-cat" name="jornadaFeatCategory" aria-label="Filtrar categoria">
              ${FEAT_CATEGORIES.map((c) => `<option value="${c.id}" ${ui.featCat === c.id ? "selected" : ""}>${c.label}</option>`).join("")}
            </select>
            <select id="jn-feat-src" name="jornadaFeatSource" aria-label="Filtrar fonte">
              ${FEAT_SOURCES.map((s) => `<option value="${s.id}" ${ui.featSource === s.id ? "selected" : ""}>${s.label}</option>`).join("")}
            </select>
          </div>

          <div class="card-grid">
            ${visibleEntries.length ? visibleEntries.map(({ item: ft, eval: ev }) => {
              const catMeta = (fApi && fApi.CATEGORIES && fApi.CATEGORIES[ft.category]) || { icon: "★", label: ft.category, badgeClass: "badge-ink" };
              const gate = evaluateFeatAcquisition(ft, ev, totalLvl, budget, styleBudget, gmMode);
              const isOwnedLocked = Boolean(ev && ev.alreadyOwned && !ft.repeatable);
              const isFav = favSet.has(ft.id);

              return `
                <article class="feat-card" style="border-left-color:${isOwnedLocked ? "var(--emerald)" : (isFav ? "var(--gold)" : (gate.canPick ? "var(--arcane)" : "var(--border-strong)"))}; opacity:${gate.canPick || isOwnedLocked || isFav ? "1" : "0.75"};">
                  <div class="spell-card-head">
                    <div class="inline-controls" style="gap:0.25rem;">
                      <button type="button" class="btn btn-ink btn-sm" style="padding:0.08rem 0.34rem; min-height:28px;" data-fav-feat="${esc(ft.id)}" title="${isFav ? "Remover dos Favoritos" : "Favoritar talento para próximos níveis"}">${isFav ? "★" : "☆"}</button>
                      <strong>${esc(ft.name)}</strong>
                    </div>
                    <span class="badge ${catMeta.badgeClass}">${esc(catMeta.label)}</span>
                  </div>
                  <div class="muted-note" style="font-size:0.73rem;">
                    Prérreq.: <strong>${esc(ft.prereqText || "Nenhum")}</strong>
                  </div>
                  <p style="font-size:0.79rem; margin:0.2rem 0;">${esc(ft.summary || "")}</p>
                  ${!isOwnedLocked && gate.reason ? `<div style="font-size:0.73rem; color:var(--wax-dark); margin-bottom:0.25rem;">${esc(gate.reason)}</div>` : ""}
                  <div class="la-card-footer-split">
                    <span></span>
                    <div class="la-bar-right">
                      ${isOwnedLocked
                        ? `<span class="badge badge-emerald">Já Possui</span>`
                        : `<button type="button" class="btn btn-sm ${gate.canPick ? "btn-gold" : "btn-ink"}" data-add-feat="${esc(ft.id)}" ${!gate.canPick ? "disabled" : ""}>${gate.canPick ? (gmMode && !gate.costsBudget && !gate.usesStyleSlot ? "+ Conceder (GM)" : "+ Selecionar") : "Travado"}</button>`}
                    </div>
                  </div>
                </article>`;
            }).join("") : `<div class="muted-note" style="grid-column:1/-1; text-align:center; padding:0.75rem;">Nenhum talento corresponde aos filtros atuais.</div>`}
          </div>
        </div>` : ""}
    `;

    body.querySelector("#btn-jn-open-asi").onclick = () => openAsiModal(prof, rootContainer);
    body.querySelector("#btn-jn-toggle-feats").onclick = () => { ui.showFeatPicker = !ui.showFeatPicker; playSfx("click"); render(prof, rootContainer); };

    const btnFavOnly = body.querySelector("#btn-jn-feat-fav-only");
    if (btnFavOnly) {
      btnFavOnly.onclick = () => {
        ui.featFavoritesOnly = !ui.featFavoritesOnly;
        playSfx("click");
        renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode);
      };
    }

    body.querySelectorAll("[data-fav-feat]").forEach((btn) => {
      btn.onclick = () => {
        toggleFavoriteFeat(prof, btn.dataset.favFeat);
        playSfx("click");
        renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode);
      };
    });

    const chkLocked = body.querySelector("#jn-feat-show-locked");
    if (chkLocked) chkLocked.onchange = (e) => { ui.showLockedFeats = e.target.checked; render(prof, rootContainer); };

    const fs = body.querySelector("#jn-feat-search");
    if (fs) {
      fs.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.featQuery = e.target.value;
        renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode);
        const again = body.querySelector("#jn-feat-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
    const fc = body.querySelector("#jn-feat-cat");
    if (fc) fc.onchange = (e) => { ui.featCat = e.target.value; renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode); };
    const fsrc = body.querySelector("#jn-feat-src");
    if (fsrc) fsrc.onchange = (e) => { ui.featSource = e.target.value; renderTalentosSection(prof, body, rootContainer, totalLvl, budget, styleBudget, gmMode); };

    body.querySelectorAll("[data-add-feat]").forEach((b) => {
      b.onclick = () => {
        const fid = b.dataset.addFeat;
        const ft = (fApi && fApi.getById ? fApi.getById(fid) : null) || allFeats.find((x) => x.id === fid);
        if (ft) openAcquireFeatModal(prof, ft, evalById[fid] || null, rootContainer);
      };
    });

    body.querySelectorAll("[data-rem-feat]").forEach((b) => {
      b.onclick = () => {
        if (!gmMode) return;
        const idx = parseInt(b.dataset.remFeat, 10);
        ch.feats.splice(idx, 1);
        st.save("jornada:gm-feat-rem");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:gm-feat-rem");
        playSfx("click");
        if (sh) sh.renderHeaderAndChrome();
        render(prof, rootContainer);
      };
    });

    enhanceScope(body);
  }

  /* --------------------------------------------------------------------------
     8. SEÇÃO 3: PROFICIÊNCIAS (FERRAMENTAS, ARMAS DE FOGO & IDIOMAS)
     -------------------------------------------------------------------------- */
  function renderProficienciasSection(prof, body, rootContainer, origApi, gmMode) {
    const st = getStore();
    const prereq = getPrereq();
    const ch = prof.character;
    if (!Array.isArray(ch.toolProfs)) ch.toolProfs = Array.isArray(ch.proficientTools) ? ch.proficientTools.slice() : [];
    if (!Array.isArray(ch.languages)) ch.languages = ["Comum"];

    const allTools = [].concat(
      (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [],
      (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : []
    );

    const resolveToolLabel = (tid) => {
      const f = allTools.find((t) => t.id === tid);
      return f ? f.name : tid;
    };

    const hasFirearms = Boolean(prereq && typeof prereq.hasFirearmProficiency === "function" && prereq.hasFirearmProficiency(prof));

    body.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>Ferramentas &amp; Instrumentos Proficientes</h3>
            <span class="badge ${gmMode ? "badge-gold" : "badge-steel"}">${ch.toolProfs.length}${gmMode ? " • Editável (GM)" : " • Selado"}</span>
          </div>
          <p class="muted-note" style="font-size:0.76rem; margin-bottom:0.45rem;">Proficiência habilita sua Bancada quando combinada com a posse física acessível do kit no <strong>Inventário</strong>.</p>
          <div class="tag-list" style="margin-bottom:0.65rem;">
            ${ch.toolProfs.length ? ch.toolProfs.map((tid) => `
              <span class="tag-chip">${esc(resolveToolLabel(tid))}${gmMode ? ` <button type="button" style="border:none;background:none;cursor:pointer;color:var(--wax);font-weight:700;" data-del-tool="${esc(tid)}" title="Remover (Modo Mestre)">✕</button>` : ""}</span>
            `).join("") : `<span class="muted-note">Nenhuma ferramenta registrada.</span>`}
          </div>

          ${gmMode ? `
            <div class="inline-controls wrap">
              <select id="jn-add-tool-sel" name="jornadaAddTool" style="flex:1;">
                ${allTools.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join("")}
              </select>
              <button type="button" id="btn-jn-add-tool" class="btn btn-gold btn-sm">+ Conceder (GM)</button>
            </div>` : `
            <div class="lock-notice" style="font-size:0.78rem;">
              <strong>Edição bloqueada para jogadores:</strong> novas proficiências em ferramentas e instrumentos só são obtidas na <strong>Criação do Personagem</strong>, ao selar um <strong>Talento/Marco de evolução</strong> que conceda a ferramenta, ou por concessão do <strong>Mestre</strong>.
            </div>`}

          <div style="margin-top:0.65rem; padding-top:0.45rem; border-top:1px dashed var(--border); font-size:0.8rem;">
            ${ch.armorWeaponProfs ? `<div><strong>Armaduras &amp; Armas:</strong> ${esc(ch.armorWeaponProfs)}</div>` : ""}
            <div style="margin-top:0.35rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.35rem;">
              <span class="badge ${hasFirearms ? "badge-emerald" : "badge-ink"}">🔫 Armas de Fogo: ${hasFirearms ? "Proficiente (soma BP e Maestrias)" : "Sem Proficiência"}</span>
              ${gmMode && !hasFirearms ? `<button type="button" id="btn-jn-gm-grant-firearm" class="btn btn-gold btn-sm">+ Conceder Armas de Fogo (GM)</button>` : ""}
            </div>
          </div>
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>Idiomas Conhecidos</h3>
            <span class="badge badge-ink">${ch.languages.length}</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.65rem;">
            ${ch.languages.map((lg, idx) => `
              <span class="tag-chip">${esc(lg)} <button type="button" style="border:none;background:none;cursor:pointer;color:var(--wax);font-weight:700;" data-del-lang="${idx}">✕</button></span>
            `).join("")}
          </div>
          <div class="inline-controls wrap">
            <input type="text" id="jn-add-lang-inp" name="jornadaAddLang" placeholder="Ex.: Élfico, Dracônico, Gíria de Ladrão..." style="flex:1;">
            <button type="button" id="btn-jn-add-lang" class="btn btn-emerald btn-sm">+ Idioma</button>
          </div>
        </div>
      </div>
    `;

    const btnAddTool = body.querySelector("#btn-jn-add-tool");
    if (btnAddTool && gmMode) {
      btnAddTool.onclick = () => {
        if (!isGm()) return;
        const tid = body.querySelector("#jn-add-tool-sel").value;
        if (tid && !ch.toolProfs.includes(tid)) {
          ch.toolProfs.push(tid);
          ch.proficientTools = ch.toolProfs.slice();
          pushTimeline(prof, "Proficiência em Ferramenta (Mestre)", `Recebeu proficiência em ${resolveToolLabel(tid)}.`);
          st.save("jornada:gm-tool-add");
          if (typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
          playSfx("unlock");
          render(prof, rootContainer);
          toast(`Ferramenta concedida: <strong>${esc(resolveToolLabel(tid))}</strong>.`);
        }
      };
    }

    const btnGmFirearm = body.querySelector("#btn-jn-gm-grant-firearm");
    if (btnGmFirearm && gmMode) {
      btnGmFirearm.onclick = () => {
        if (!isGm()) return;
        ch.armorWeaponProfs = ch.armorWeaponProfs ? `${ch.armorWeaponProfs}; Armas de Fogo` : "Armas de Fogo";
        pushTimeline(prof, "Proficiência em Armas de Fogo (Mestre)", "Recebeu proficiência com Armas de Fogo.");
        st.save("jornada:gm-firearm-add");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:gm-firearm-add");
        playSfx("unlock");
        render(prof, rootContainer);
        toast("🔫 Proficiência em <strong>Armas de Fogo</strong> concedida!");
      };
    }

    if (gmMode) {
      body.querySelectorAll("[data-del-tool]").forEach((b) => {
        b.onclick = () => {
          if (!isGm()) return;
          ch.toolProfs = ch.toolProfs.filter((x) => x !== b.dataset.delTool);
          ch.proficientTools = ch.toolProfs.slice();
          st.save("jornada:gm-tool-del");
          render(prof, rootContainer);
        };
      });
    }

    body.querySelector("#btn-jn-add-lang").onclick = () => {
      const val = body.querySelector("#jn-add-lang-inp").value.trim();
      if (val && !ch.languages.includes(val)) {
        ch.languages.push(val);
        st.save("jornada:lang-add");
        playSfx("click");
        render(prof, rootContainer);
      }
    };
    body.querySelectorAll("[data-del-lang]").forEach((b) => {
      b.onclick = () => {
        ch.languages.splice(parseInt(b.dataset.delLang, 10), 1);
        st.save("jornada:lang-del");
        render(prof, rootContainer);
      };
    });
  }

  global.LIVRO_ALMA_JORNADA = {
    render
  };
})(window);
