/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 2: CASCA, MODO MOBILE DEDICADO, OMNIBOX & PWA
   Arquivo: js/ui/shell.js
   Novidades v6.0 (Lotes 0 + 1 + 2):
     - Fonte única de versão (LIVRO_ALMA_VERSION / LIVRO_ALMA_STORE)
     - Painel de Diagnóstico PWA, Banner de Atualização & 3 Auto-Backups
     - Trava Rápida do Mestre em 1 clique (#btn-hdr-gm-lock)
     - Omnibox (Ctrl+K), Central de Rolagens 5.5e (Alt+D) & Ações 2024
     - Seletor Visual de Interface nas Configurações (Auto / Desktop / Celular)
       e Densidade/Fonte (Compacta / Padrão / Grande) — Itens 19 e 21
     - Navegação Inferior fixa (Zona do Polegar) + Gaveta "Mais" — Item 20
     - Atalho direto para Modo Combate Compacto e Calculadora de Dano
   ============================================================================ */

(function (global) {
  "use strict";

  const PREFS_KEY = "livro_alma_v43_ui_prefs";
  const LEGACY_PREFS_KEY = "livro_alma_v42_ui_prefs";
  const MOBILE_AUTO_BREAKPOINT = 768;

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const GRAU_ROMAN = ["0", "I", "II", "III", "IV", "V"];
  const RELIC_MIN_LVL = [1, 4, 8, 12, 16, 19];

  const XP_TABLE_55E = [
    0, 0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
  ];

  const SKILL_LABELS = {
    acrobacia: "Acrobacia",
    adestrar_animais: "Adestrar Animais",
    arcanismo: "Arcanismo",
    atletismo: "Atletismo",
    atuacao: "Atuação",
    enganacao: "Enganação",
    furtividade: "Furtividade",
    historia: "História",
    intimidacao: "Intimidação",
    intuicao: "Intuição",
    investigacao: "Investigação",
    medicina: "Medicina",
    natureza: "Natureza",
    percepcao: "Percepção",
    persuasao: "Persuasão",
    prestidigitacao: "Prestidigitação",
    religiao: "Religião",
    sobrevivencia: "Sobrevivência"
  };

  const OPTIONAL_RULES_META = [
    { key: "allowMulticlass",        defaultVal: true,  label: "Permitir Multiclasse (5.5e)" },
    { key: "highLoot",               defaultVal: true,  label: "High Loot (Relíquias sem +1 Atrib. em II/IV)" },
    { key: "optCriticosBrutais",     defaultVal: true,  label: "Críticos Brutais (5 Neutros + 13 Tabelas d100)" },
    { key: "optCondicoesHumanoides", defaultVal: true,  label: "11 Condições Humanoides Opcionais" },
    { key: "optRegra50",             defaultVal: false, label: "Regra dos 50% (Ensanguentado → Vulnerável)" },
    { key: "optAtaqueRaspao",        defaultVal: true,  label: "Ataque de Raspão (igualar CA = ½ dano)" },
    { key: "optPesoMoedas",          defaultVal: true,  label: "Peso Físico das Moedas (100 moedas = 1 kg)" }
  ];

  const uiState = {
    activeView: "view-home",
    activeFichaSub: "sub-ficha-status",
    activeArsenalSub: "sub-arsenal-forja",
    themeMode: "parchment",   // parchment | class-light | class-dark
    highContrast: false,
    treeLayout: "arvore",     // "arvore" (Experiência SVG Global) | "lista" (Blocos & Listas)
    layoutMode: "auto",       // "auto" | "desktop" | "mobile"
    mobileDensity: "normal",  // "compact" | "normal" | "large"
    booted: false,
    unlockModalShowing: false
  };

  const pwaState = {
    registration: null,
    waitingWorker: null,
    updateAvailable: false,
    dismissedBanner: false,
    cacheName: "verificando...",
    swVersion: "",
    coreAssetCount: 0,
    reloadingOnController: false
  };

  let resizeTimer = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES, VERSÃO CENTRALIZADA & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getAudio()    { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getDamage()   { return global.LIVRO_ALMA_DAMAGE || null; }
  function getClasses()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()    { return global.LIVRO_ALMA_TALENTOS || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function getVersionInfo() {
    const st = getStore();
    if (global.LIVRO_ALMA_VERSION && global.LIVRO_ALMA_VERSION.short) {
      return global.LIVRO_ALMA_VERSION;
    }
    if (st && st.VERSION_INFO && st.VERSION_INFO.short) {
      return st.VERSION_INFO;
    }
    const ver = (st && st.APP_VERSION) || "6.0.0";
    const shortVer = (st && st.APP_DISPLAY_VERSION) || "v6.0";
    return {
      version: ver,
      short: shortVer,
      build: (st && st.APP_BUILD_TAG) || ver,
      schemaVersion: (st && st.SCHEMA_VERSION) || 6,
      label: `Livro da Alma ${shortVer}`,
      fullLabel: `Livro da Alma ${shortVer} (${ver})`
    };
  }

  function getVersionShort() {
    return getVersionInfo().short || "v6.0";
  }

  function getVersionSlug() {
    return String(getVersionShort() || "v6.0").toLowerCase().replace(/[^a-z0-9]+/g, "");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function fmtBytes(bytes) {
    const b = Math.max(0, Number(bytes) || 0);
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1).replace(".", ",")} KB`;
    return `${(b / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
  }

  function playSfx(name) {
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function loadPrefs() {
    try {
      const raw = global.localStorage.getItem(PREFS_KEY) || global.localStorage.getItem(LEGACY_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (["parchment", "class-light", "class-dark"].includes(parsed.themeMode)) {
            uiState.themeMode = parsed.themeMode;
          }
          if (["arvore", "lista"].includes(parsed.treeLayout)) {
            uiState.treeLayout = parsed.treeLayout;
          }
          if (["auto", "desktop", "mobile"].includes(parsed.layoutMode)) {
            uiState.layoutMode = parsed.layoutMode;
          }
          if (["compact", "normal", "large"].includes(parsed.mobileDensity)) {
            uiState.mobileDensity = parsed.mobileDensity;
          }
          uiState.highContrast = Boolean(parsed.highContrast);
        }
      }
    } catch (_) {}

    const st = getStore();
    if (st && typeof st.getUiPrefs === "function") {
      const sp = st.getUiPrefs() || {};
      if (["auto", "desktop", "mobile"].includes(sp.layoutMode) && uiState.layoutMode === "auto") {
        uiState.layoutMode = sp.layoutMode;
      }
      if (["compact", "normal", "large"].includes(sp.mobileDensity) && uiState.mobileDensity === "normal") {
        uiState.mobileDensity = sp.mobileDensity;
      }
    }
  }

  function savePrefs() {
    try {
      global.localStorage.setItem(PREFS_KEY, JSON.stringify({
        themeMode: uiState.themeMode,
        highContrast: uiState.highContrast,
        treeLayout: uiState.treeLayout,
        layoutMode: uiState.layoutMode,
        mobileDensity: uiState.mobileDensity
      }));
    } catch (_) {}
    const st = getStore();
    if (st && typeof st.setUiPref === "function") {
      const prefs = (typeof st.getUiPrefs === "function" ? st.getUiPrefs() : null) || {};
      if (prefs.themeMode !== uiState.themeMode) st.setUiPref("themeMode", uiState.themeMode);
      if (prefs.highContrast !== uiState.highContrast) st.setUiPref("highContrast", uiState.highContrast);
      if (prefs.treeLayout !== uiState.treeLayout) st.setUiPref("treeLayout", uiState.treeLayout);
      if (prefs.layoutMode !== uiState.layoutMode) st.setUiPref("layoutMode", uiState.layoutMode);
      if (prefs.mobileDensity !== uiState.mobileDensity) st.setUiPref("mobileDensity", uiState.mobileDensity);
    }
  }

  function getTreeLayout() {
    return uiState.treeLayout === "lista" ? "lista" : "arvore";
  }

  function isSvgExperience() {
    return getTreeLayout() === "arvore";
  }

  function setTreeLayout(mode, opts) {
    const next = mode === "lista" ? "lista" : "arvore";
    uiState.treeLayout = next;
    savePrefs();
    if (!(opts && opts.silent)) playSfx("click");
    renderActiveView();
    if (opts && opts.notify) {
      toast(next === "arvore"
        ? "🌳 Modo Visual alterado para <strong>Experiência SVG Global</strong> (Árvore, Grimórios & Bancadas)."
        : "📋 Modo Visual alterado para <strong>Blocos & Listas</strong>.");
    }
    return next;
  }

  function getLayoutMode() {
    return ["auto", "desktop", "mobile"].includes(uiState.layoutMode) ? uiState.layoutMode : "auto";
  }

  function getResolvedLayout() {
    const m = getLayoutMode();
    if (m === "mobile" || m === "desktop") return m;
    const vw = global.innerWidth || (global.document && global.document.documentElement && global.document.documentElement.clientWidth) || 1024;
    return vw <= MOBILE_AUTO_BREAKPOINT ? "mobile" : "desktop";
  }

  function setLayoutMode(mode, opts) {
    const next = ["auto", "desktop", "mobile"].includes(mode) ? mode : "auto";
    uiState.layoutMode = next;
    savePrefs();
    applyLayoutPreferences();
    if (!(opts && opts.silent)) playSfx("click");
    if (opts && opts.notify) {
      const lbl = next === "mobile" ? "Celular (Forçado)" : (next === "desktop" ? "Desktop (Forçado)" : `Automático (${getResolvedLayout() === "mobile" ? "Celular" : "Desktop"})`);
      toast(`📱 Interface alterada para <strong>${esc(lbl)}</strong>.`);
    }
    return next;
  }

  function getMobileDensity() {
    return ["compact", "normal", "large"].includes(uiState.mobileDensity) ? uiState.mobileDensity : "normal";
  }

  function setMobileDensity(density, opts) {
    const next = ["compact", "normal", "large"].includes(density) ? density : "normal";
    uiState.mobileDensity = next;
    savePrefs();
    applyLayoutPreferences();
    if (!(opts && opts.silent)) playSfx("click");
    if (opts && opts.notify) {
      const lbl = next === "large" ? "Fonte Grande (18px)" : (next === "compact" ? "Compacta (15px)" : "Padrão (16px)");
      toast(`🔤 Escala de leitura ajustada para <strong>${esc(lbl)}</strong>.`);
    }
    return next;
  }

  function applyLayoutPreferences() {
    const root = global.document && global.document.documentElement;
    if (!root) return;
    const mode = getLayoutMode();
    const resolved = getResolvedLayout();
    const density = getMobileDensity();

    root.dataset.layoutMode = mode;
    root.dataset.layoutResolved = resolved;
    root.dataset.mobileDensity = density;
    syncMobileBottomNav();
  }

  function getTotalLevelSafe(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function getBpSafe(level) {
    const lvl = Math.max(1, Number(level) || 1);
    const st = getStore();
    if (st && typeof st.getBP === "function") return Number(st.getBP(lvl)) || (Math.ceil(lvl / 4) + 1);
    return Math.ceil(lvl / 4) + 1;
  }

  function getBookTierFallback(lvl) {
    const n = Math.max(1, Number(lvl) || 1);
    if (n >= 17) return { id: "codice_estelar", tier: 4, icon: "🌌", name: "Códice Estelar" };
    if (n >= 11) return { id: "grimorio_ouro",  tier: 3, icon: "📙", name: "Grimório de Couro e Ouro" };
    if (n >= 5)  return { id: "ferro_prata",    tier: 2, icon: "📘", name: "Tomo de Ferro e Prata" };
    return { id: "viajante", tier: 1, icon: "📓", name: "Caderno de Viajante" };
  }

  function getBookTierSafe(profOrLvl) {
    const st = getStore();
    const isNum = typeof profOrLvl === "number";
    const lvl = isNum ? profOrLvl : getTotalLevelSafe(profOrLvl);
    if (st && typeof st.getBookTier === "function") {
      try {
        const res = st.getBookTier(profOrLvl);
        if (res && typeof res === "object" && res.name) return res;
        if (isNum) {
          const fallbackObj = st.getBookTier({ character: { classes: [{ classId: "guerreiro", level: lvl }] } });
          if (fallbackObj && typeof fallbackObj === "object" && fallbackObj.name) return fallbackObj;
        }
      } catch (_) {}
    }
    return getBookTierFallback(lvl);
  }

  function getXpProgressSafe(prof) {
    const st = getStore();
    const raw = (st && typeof st.getXpProgress === "function") ? (st.getXpProgress(prof) || {}) : {};

    const rawLvl = raw.level != null ? raw.level : raw.currentLevel;
    const lvl = Number.isFinite(Number(rawLvl)) ? Math.max(1, Math.min(20, Number(rawLvl))) : getTotalLevelSafe(prof);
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

  function getClassAsiMilestones(classId, clsDef) {
    const st = getStore();
    if (st && typeof st.getClassAsiLevels === "function") {
      const arr = st.getClassAsiLevels(classId);
      if (Array.isArray(arr) && arr.length) return arr;
    }
    if (clsDef && Array.isArray(clsDef.asiLevels) && clsDef.asiLevels.length) return clsDef.asiLevels;
    const cid = norm(classId);
    if (cid === "guerreiro" || cid === "lutador") return [4, 6, 8, 12, 14, 16, 19];
    if (cid === "ladino" || cid === "shinobi" || cid === "curandeiro") return [4, 8, 10, 12, 16, 19];
    return [4, 8, 12, 16, 19];
  }

  function getSubclassGateLevel(clsDef) {
    if (!clsDef) return 3;
    if (Number.isFinite(Number(clsDef.subclassLevel)) && Number(clsDef.subclassLevel) >= 1) {
      return Number(clsDef.subclassLevel);
    }
    if (Array.isArray(clsDef.progression)) {
      const firstSub = clsDef.progression.find((p) => p && p.isSubclassMilestone);
      if (firstSub && Number.isFinite(Number(firstSub.lvl))) return Number(firstSub.lvl);
    }
    return 3;
  }

  function grantsFightingStyleAt(classId, nextClassLvl, subclassName, featsAtLvl) {
    const cid = norm(classId);
    const sub = norm(subclassName || "");
    if (cid === "guerreiro" && nextClassLvl === 1) return true;
    if (cid === "guerreiro" && (sub.includes("campeao") || sub.includes("champion")) && nextClassLvl === 7) return true;
    if (cid === "paladino" && nextClassLvl === 2) return true;
    if (cid === "patrulheiro" && nextClassLvl === 2) return true;
    if (cid === "bardo" && (sub.includes("espadas") || sub.includes("swords")) && nextClassLvl === 3) return true;
    if (Array.isArray(featsAtLvl) && featsAtLvl.some((f) => norm(f && f.name).includes("estilo de luta"))) return true;
    return false;
  }

  function detectExpertiseCountAt(featsAtLvl) {
    if (!Array.isArray(featsAtLvl)) return 0;
    for (let i = 0; i < featsAtLvl.length; i++) {
      const txt = `${featsAtLvl[i].name || ""} ${featsAtLvl[i].desc || ""}`;
      const n = norm(txt);
      if (n.includes("especializacao") || n.includes("espec.)")) {
        const m1 = txt.match(/Especializa[çc][ãa]o\s*\(\+?(\d+)\)/i);
        if (m1) return Math.max(1, parseInt(m1[1], 10));
        const m2 = txt.match(/\+(\d+)\s*Espec/i);
        if (m2) return Math.max(1, parseInt(m2[1], 10));
        return 2;
      }
    }
    return 0;
  }

  function getRuleVal(ruleKey, fallback) {
    const st = getStore();
    if (st && typeof st.isRuleEnabled === "function") return Boolean(st.isRuleEnabled(ruleKey));
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    if (camp && camp.rules && ruleKey in camp.rules) return Boolean(camp.rules[ruleKey]);
    return Boolean(fallback);
  }

  function setRuleVal(ruleKey, enabled) {
    const st = getStore();
    if (!st) return;
    if (typeof st.setCampaignRule === "function") {
      st.setCampaignRule(ruleKey, Boolean(enabled));
    } else if (typeof st.setRuleEnabled === "function") {
      st.setRuleEnabled(ruleKey, Boolean(enabled));
    } else if (typeof st.getCampaign === "function" && st.getCampaign()) {
      const camp = st.getCampaign();
      if (!camp.rules) camp.rules = {};
      camp.rules[ruleKey] = Boolean(enabled);
      st.save(`config:rule:${ruleKey}`);
    }
  }

  function getThemeLabel(mode) {
    if (mode === "class-light") return "Tema da Classe (Claro)";
    if (mode === "class-dark")  return "Tema da Classe (Escuro)";
    return "Pergaminho Clássico";
  }

  function isAudioMutedSafe() {
    const audio = getAudio();
    if (audio) {
      if (typeof audio.isMuted === "function") return Boolean(audio.isMuted());
      if (typeof audio.muted === "boolean") return audio.muted;
    }
    const btn = global.document && global.document.getElementById("btn-hdr-audio");
    if (btn && (btn.textContent || "").includes("🔇")) return true;
    return false;
  }

  function getProfileClassSummary(prof) {
    if (!prof || !prof.character) return "Sem Classe";
    const clsApi = getClasses();
    const list = Array.isArray(prof.character.classes) ? prof.character.classes : [];
    if (!list.length) return "Aventureiro Nv. 1";
    return list
      .filter((e) => e && (Number(e.level) || 0) > 0)
      .map((e) => {
        const def = clsApi && clsApi.getClassById ? clsApi.getClassById(e.classId) : null;
        const label = def ? def.name : (e.classId || "Classe");
        return `${label} ${e.level}${e.subclass ? ` (${e.subclass})` : ""}`;
      })
      .join(" / ");
  }

  function getProfileSpeciesName(prof) {
    if (!prof || !prof.character || !prof.character.speciesId) return "Espécie";
    const spApi = getSpecies();
    const sp = spApi && spApi.getById ? spApi.getById(prof.character.speciesId) : null;
    return sp ? sp.name : prof.character.speciesId;
  }

  function getProfileTotalGoldPo(prof) {
    if (!prof || !prof.inventory) return 0;
    const econ = getEconomy();
    if (econ && typeof econ.getTotalGoldPo === "function") return econ.getTotalGoldPo(prof);
    const st = getStore();
    if (st && typeof st.getTotalCopper === "function") {
      return Math.round((st.getTotalCopper(prof.inventory.currencies) / 100) * 100) / 100;
    }
    return 0;
  }

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
  }

  /* --------------------------------------------------------------------------
     2. ESTILOS AUTO-INJETADOS DO LIVRO VIVO & BOTÕES DINÂMICOS (LOTE 0–2)
     -------------------------------------------------------------------------- */
  function injectLivingBookStyles() {
    if (!global.document || global.document.getElementById("la-living-book-v43-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-living-book-v43-style";
    style.textContent = `
      .btn-ascend-pulse {
        background: linear-gradient(135deg, #d99b26, #f5c84c, #c27d14);
        color: #1c1005 !important;
        border: 1.5px solid #fff2b2 !important;
        font-weight: 800;
        box-shadow: 0 0 0 0 rgba(245, 200, 76, 0.72);
        animation: laAscendPulse 1.8s infinite;
      }
      @keyframes laAscendPulse {
        0%   { box-shadow: 0 0 0 0 rgba(245, 200, 76, 0.72); transform: scale(1); }
        60%  { box-shadow: 0 0 0 10px rgba(245, 200, 76, 0); transform: scale(1.03); }
        100% { box-shadow: 0 0 0 0 rgba(245, 200, 76, 0); transform: scale(1); }
      }
      .la-badge-new {
        display: inline-block;
        margin-left: 0.35rem;
        padding: 0.06rem 0.36rem;
        font-size: 0.62rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        border-radius: 999px;
        background: #b91c1c;
        color: #fff8eb;
        vertical-align: middle;
        animation: laNewBounce 2.2s infinite;
      }
      @keyframes laNewBounce {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.65; }
      }
      .vital-chip.bloodied {
        border-color: #dc2626 !important;
        background: rgba(220, 38, 38, 0.16) !important;
      }
      html[data-book-tier="ferro_prata"] .app-header { border-bottom: 2px solid #94a3b8; }
      html[data-book-tier="grimorio_ouro"] .app-header {
        border-bottom: 2px solid #d4a64a;
        box-shadow: 0 3px 16px rgba(212, 166, 74, 0.25);
      }
      html[data-book-tier="codice_estelar"] .app-header {
        border-bottom: 2px solid #c084fc;
        box-shadow: 0 4px 20px rgba(192, 132, 252, 0.32);
      }
      .ascension-hero-banner {
        text-align: center;
        padding: 0.85rem;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(217, 155, 38, 0.16), rgba(168, 85, 247, 0.12));
        border: 1.5px solid var(--gold, #b88a35);
        margin-bottom: 0.7rem;
      }
      .ascension-quote {
        margin: 0.55rem auto;
        padding: 0.55rem 0.75rem;
        border-left: 3px solid var(--gold, #b88a35);
        background: rgba(184, 138, 53, 0.1);
        font-style: italic;
        border-radius: 4px;
        text-align: left;
      }
    `;
    global.document.head.appendChild(style);
  }

  function ensureHeaderDynamicButtons() {
    if (!global.document) return;

    const vitalsWrap = global.document.getElementById("hdr-quick-vitals");
    if (vitalsWrap && !global.document.getElementById("btn-hdr-ascend")) {
      const btn = global.document.createElement("button");
      btn.type = "button";
      btn.id = "btn-hdr-ascend";
      btn.className = "vital-chip clickable btn-ascend-pulse hidden";
      btn.title = "Ritual de Ascensão disponível! Clique para evoluir de nível.";
      btn.textContent = "✨ Ascender";
      btn.onclick = () => openAscensionModal();
      vitalsWrap.appendChild(btn);
    }

    const actionsWrap = global.document.querySelector("#app-header .header-actions");
    if (!actionsWrap) return;

    const firstAction = actionsWrap.firstChild;

    if (!global.document.getElementById("btn-hdr-search")) {
      const sBtn = global.document.createElement("button");
      sBtn.type = "button";
      sBtn.id = "btn-hdr-search";
      sBtn.className = "btn btn-gold btn-sm";
      sBtn.title = "Busca Global Omnibox (Ctrl+K)";
      sBtn.textContent = "🔍";
      actionsWrap.insertBefore(sBtn, firstAction);
    }

    if (!global.document.getElementById("btn-hdr-dice")) {
      const dBtn = global.document.createElement("button");
      dBtn.type = "button";
      dBtn.id = "btn-hdr-dice";
      dBtn.className = "btn btn-emerald btn-sm";
      dBtn.title = "Central de Rolagens 5.5e (Alt+D)";
      dBtn.textContent = "🎲";
      const sRef = global.document.getElementById("btn-hdr-search");
      if (sRef && sRef.nextSibling) actionsWrap.insertBefore(dBtn, sRef.nextSibling);
      else actionsWrap.insertBefore(dBtn, actionsWrap.firstChild);
    }

    if (!global.document.getElementById("btn-hdr-actions24")) {
      const aBtn = global.document.createElement("button");
      aBtn.type = "button";
      aBtn.id = "btn-hdr-actions24";
      aBtn.className = "btn btn-ink btn-sm";
      aBtn.title = "Guia Rápido de Ações de Combate 2024";
      aBtn.textContent = "⚔️";
      const dRef = global.document.getElementById("btn-hdr-dice");
      if (dRef && dRef.nextSibling) actionsWrap.insertBefore(aBtn, dRef.nextSibling);
      else actionsWrap.insertBefore(aBtn, actionsWrap.firstChild);
    }

    if (!global.document.getElementById("btn-hdr-qr")) {
      const qrBtn = global.document.createElement("button");
      qrBtn.type = "button";
      qrBtn.id = "btn-hdr-qr";
      qrBtn.className = "btn btn-ink btn-sm";
      qrBtn.title = "Ler QR Code ou colar código LA4";
      qrBtn.textContent = "📷";
      qrBtn.onclick = () => {
        const qr = getQr();
        if (qr && typeof qr.openScannerModal === "function") { playSfx("click"); qr.openScannerModal(); }
        else toast("⚠️ Motor QR não carregado.");
      };
      const timeBtn = global.document.getElementById("btn-hdr-time");
      if (timeBtn && timeBtn.nextSibling) actionsWrap.insertBefore(qrBtn, timeBtn.nextSibling);
      else actionsWrap.appendChild(qrBtn);
    }

    if (!global.document.getElementById("btn-hdr-settings")) {
      const cfgBtn = global.document.createElement("button");
      cfgBtn.type = "button";
      cfgBtn.id = "btn-hdr-settings";
      cfgBtn.className = "btn btn-ink btn-sm";
      cfgBtn.title = "Configurações, Layout Mobile, Experiência SVG, Tema, Áudio, Regras, Backup & Diagnóstico PWA";
      cfgBtn.textContent = "⚙ Config.";
      const gmBtn = global.document.getElementById("btn-hdr-gm");
      if (gmBtn) actionsWrap.insertBefore(cfgBtn, gmBtn);
      else actionsWrap.appendChild(cfgBtn);
    }

    if (!global.document.getElementById("btn-hdr-gm-lock")) {
      const lockBtn = global.document.createElement("button");
      lockBtn.type = "button";
      lockBtn.id = "btn-hdr-gm-lock";
      lockBtn.className = "btn btn-wax btn-sm gm-quicklock-btn hidden";
      lockBtn.title = "Trava Rápida: trancar Hub do Mestre com PIN em 1 clique";
      lockBtn.textContent = "🔒 Trancar";
      actionsWrap.appendChild(lockBtn);
    }
  }

  /* --------------------------------------------------------------------------
     3. TOASTS, MODAL UNIVERSAL & GLOSSÁRIO VIVO INLINE
     -------------------------------------------------------------------------- */
  function toast(html, durationMs) {
    const container = global.document.getElementById("toast-container");
    if (!container) return;
    const node = global.document.createElement("div");
    node.className = "toast-msg";
    node.innerHTML = html;
    container.appendChild(node);
    const ms = Math.max(1900, Number(durationMs) || 3500);
    global.setTimeout(() => {
      node.style.opacity = "0";
      node.style.transition = "opacity 0.25s ease";
      global.setTimeout(() => node.remove(), 260);
    }, ms);
  }

  function isDialogOpen() {
    const backdrop = global.document.getElementById("app-modal-backdrop");
    return Boolean(backdrop && !backdrop.classList.contains("hidden"));
  }

  function openDialog(titleText, bodyHtml, sizeClass) {
    const backdrop = global.document.getElementById("app-modal-backdrop");
    const dialog = global.document.getElementById("app-modal-dialog");
    const titleEl = global.document.getElementById("app-modal-title");
    const bodyEl = global.document.getElementById("app-modal-body");
    if (!backdrop || !dialog || !titleEl || !bodyEl) return null;

    dialog.className = `modal-dialog ${sizeClass || "modal-md"}`;
    titleEl.textContent = titleText || getVersionInfo().label;
    bodyEl.innerHTML = bodyHtml || "";
    backdrop.classList.remove("hidden");
    enhanceGlossary(bodyEl);
    return bodyEl;
  }

  function closeDialog() {
    const backdrop = global.document.getElementById("app-modal-backdrop");
    if (backdrop) backdrop.classList.add("hidden");
    uiState.unlockModalShowing = false;
    global.setTimeout(() => flushPendingUnlockModals(), 180);
  }

  function enhanceGlossary(rootEl) {
    const gl = getGlossary();
    if (!gl || !rootEl) return;
    if (typeof gl.enhanceContainer === "function") gl.enhanceContainer(rootEl);
    else if (typeof gl.enhance === "function") gl.enhance(rootEl);
  }

  /* --------------------------------------------------------------------------
     4. TEMA DINÂMICO, PATAMAR DO LIVRO, ALTO CONTRASTE & ÁUDIO
     -------------------------------------------------------------------------- */
  function applyVisualPreferences() {
    const root = global.document.documentElement;
    if (!root) return;

    applyLayoutPreferences();

    root.dataset.highContrast = uiState.highContrast ? "true" : "false";
    const btnContrast = global.document.getElementById("btn-hdr-contrast");
    if (btnContrast) {
      btnContrast.classList.toggle("btn-gold", uiState.highContrast);
      btnContrast.classList.toggle("btn-ink", !uiState.highContrast);
      btnContrast.title = uiState.highContrast ? "Alto Contraste: ATIVO" : "Ativar Alto Contraste";
    }

    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const clsApi = getClasses();
    const entries = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    const prefClass = (prof && prof.character && prof.character.preferredThemeClass) || null;

    const tier = prof ? getBookTierSafe(prof) : null;
    root.dataset.bookTier = tier ? tier.id : "viajante";
    root.dataset.bookTierNum = tier ? String(tier.tier) : "1";

    const vShort = getVersionShort();
    const verTag = global.document.getElementById("header-version-tag");
    if (verTag) {
      verTag.textContent = tier ? `${vShort} • ${tier.icon} ${tier.name}` : `${vShort} • D&D 5.5e`;
    }

    if (clsApi && typeof clsApi.applyThemeToDocument === "function") {
      const resolved = clsApi.applyThemeToDocument(
        entries,
        uiState.themeMode,
        prefClass,
        uiState.themeMode === "parchment"
      );
      const emb = global.document.getElementById("header-emblem");
      if (emb && resolved && resolved.theme && resolved.theme.emblem) {
        emb.textContent = resolved.theme.emblem;
      }
    }

    const btnTheme = global.document.getElementById("btn-hdr-theme");
    if (btnTheme) {
      const labels = { parchment: "📜", "class-light": "☀️", "class-dark": "🌙" };
      btnTheme.textContent = labels[uiState.themeMode] || "🎨";
      btnTheme.title = `Tema: ${getThemeLabel(uiState.themeMode)}`;
    }

    const audio = getAudio();
    if (audio && typeof audio.syncHeaderAudioBtn === "function") {
      audio.syncHeaderAudioBtn();
    }
  }

  function cycleThemeMode() {
    const order = ["parchment", "class-light", "class-dark"];
    const idx = order.indexOf(uiState.themeMode);
    uiState.themeMode = order[(idx + 1) % order.length];
    savePrefs();
    applyVisualPreferences();
    playSfx("click");
    toast(`🎨 Tema alterado para <strong>${esc(getThemeLabel(uiState.themeMode))}</strong>.`);
  }

  function toggleHighContrast() {
    uiState.highContrast = !uiState.highContrast;
    savePrefs();
    applyVisualPreferences();
    playSfx("click");
    toast(uiState.highContrast ? "👁️ <strong>Alto Contraste ativado</strong>." : "👁️ Alto Contraste desativado.");
  }

  /* --------------------------------------------------------------------------
     5. DIAGNÓSTICO PWA, CICLO DO SERVICE WORKER & BANNER DE ATUALIZAÇÃO
     -------------------------------------------------------------------------- */
  function showPwaUpdateBanner(customMsg) {
    pwaState.updateAvailable = true;
    if (pwaState.dismissedBanner) return;
    const banner = global.document && global.document.getElementById("pwa-update-banner");
    const txt = global.document && global.document.getElementById("pwa-update-text");
    if (txt && customMsg) txt.innerHTML = customMsg;
    if (banner) banner.classList.remove("hidden");
  }

  function hidePwaUpdateBanner(markDismissed) {
    if (markDismissed) pwaState.dismissedBanner = true;
    const banner = global.document && global.document.getElementById("pwa-update-banner");
    if (banner) banner.classList.add("hidden");
  }

  async function querySwVersion() {
    const info = {
      cacheName: pwaState.cacheName || "sem cache SW",
      version: pwaState.swVersion || "",
      coreAssetCount: pwaState.coreAssetCount || 0,
      hasController: false
    };

    try {
      if (global.navigator && "serviceWorker" in global.navigator) {
        const reg = pwaState.registration || await global.navigator.serviceWorker.getRegistration();
        if (reg) pwaState.registration = reg;
        const worker = global.navigator.serviceWorker.controller || (reg && (reg.active || reg.waiting));
        info.hasController = Boolean(global.navigator.serviceWorker.controller);

        if (worker && typeof global.MessageChannel === "function") {
          const swResp = await new Promise((resolve) => {
            const ch = new global.MessageChannel();
            const timer = global.setTimeout(() => resolve(null), 1100);
            ch.port1.onmessage = (ev) => {
              global.clearTimeout(timer);
              resolve(ev.data || null);
            };
            try {
              worker.postMessage({ type: "GET_VERSION" }, [ch.port2]);
            } catch (_) {
              global.clearTimeout(timer);
              resolve(null);
            }
          });
          if (swResp && swResp.cacheName) {
            info.cacheName = swResp.cacheName;
            info.version = swResp.version || "";
            info.coreAssetCount = Number(swResp.coreAssetCount) || 0;
            pwaState.cacheName = info.cacheName;
            pwaState.swVersion = info.version;
            pwaState.coreAssetCount = info.coreAssetCount;
            return info;
          }
        }
      }

      if (global.caches && typeof global.caches.keys === "function") {
        const keys = await global.caches.keys();
        const found = keys.find((k) => String(k).startsWith("livro-da-alma-")) || keys[0];
        info.cacheName = found || "nenhum cache gravado";
        pwaState.cacheName = info.cacheName;
      } else {
        info.cacheName = "indisponível (file:// ou sem SW)";
      }
    } catch (_) {
      info.cacheName = "indisponível";
    }
    return info;
  }

  async function checkPwaUpdates(silent) {
    if (!(global.navigator && "serviceWorker" in global.navigator)) {
      if (!silent) toast("ℹ️ Service Worker indisponível neste navegador.");
      return { ok: false, updateFound: false };
    }
    try {
      const reg = pwaState.registration || await global.navigator.serviceWorker.getRegistration();
      if (!reg) {
        if (!silent) toast("ℹ️ Nenhum Service Worker registrado (modo local).");
        return { ok: false, updateFound: false };
      }
      pwaState.registration = reg;
      await reg.update();
      await querySwVersion();
      if (reg.waiting) {
        pwaState.waitingWorker = reg.waiting;
        pwaState.dismissedBanner = false;
        showPwaUpdateBanner();
        if (!silent) toast("✨ Nova versão encontrada! Clique em <strong>Recarregar Nova Versão</strong>.");
        return { ok: true, updateFound: true };
      }
      if (!silent) toast(`✅ App atualizado! Cache ativo: <strong>${esc(pwaState.cacheName)}</strong>.`);
      return { ok: true, updateFound: false };
    } catch (_) {
      if (!silent) toast("⚠️ Não foi possível verificar atualizações (modo offline).");
      return { ok: false, updateFound: false };
    }
  }

  async function applyPwaUpdate(forceClearCache) {
    try {
      if (pwaState.waitingWorker) {
        pwaState.waitingWorker.postMessage({ type: "SKIP_WAITING" });
      }
      if (forceClearCache) {
        if (global.caches && typeof global.caches.keys === "function") {
          const keys = await global.caches.keys();
          await Promise.all(keys.map((k) => global.caches.delete(k)));
        }
        if (global.navigator && global.navigator.serviceWorker) {
          const reg = pwaState.registration || await global.navigator.serviceWorker.getRegistration();
          if (reg && reg.active) reg.active.postMessage({ type: "CLEAR_CACHES" });
          if (reg && typeof reg.update === "function") await reg.update();
        }
      }
    } catch (_) {}
    global.location.reload();
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in global.navigator) || !/^https?:$/i.test(global.location.protocol)) return;

    global.navigator.serviceWorker.addEventListener("message", (event) => {
      const data = event.data || {};
      if (data.type === "SW_ACTIVATED" && data.cacheName) {
        const prev = pwaState.cacheName;
        pwaState.cacheName = data.cacheName;
        pwaState.swVersion = data.version || "";
        pwaState.coreAssetCount = Number(data.coreAssetCount) || 0;
        if (prev && prev !== "verificando..." && prev !== data.cacheName) {
          pwaState.dismissedBanner = false;
          showPwaUpdateBanner(`✨ Versão <strong>${esc(data.cacheName)}</strong> instalada! Recarregue para aplicar os novos arquivos (dados intactos).`);
        }
      }
    });

    global.navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (pwaState.reloadingOnController) return;
      if (pwaState.updateAvailable) {
        pwaState.reloadingOnController = true;
        global.location.reload();
      }
    });

    global.navigator.serviceWorker.register("sw.js").then((reg) => {
      pwaState.registration = reg;
      if (reg.waiting) {
        pwaState.waitingWorker = reg.waiting;
        showPwaUpdateBanner();
      }

      reg.addEventListener("updatefound", () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && global.navigator.serviceWorker.controller) {
            pwaState.waitingWorker = newWorker;
            pwaState.dismissedBanner = false;
            showPwaUpdateBanner();
          }
        });
      });

      querySwVersion();
    }).catch(() => {});
  }

  /* --------------------------------------------------------------------------
     6. PAINEL UNIFICADO DE CONFIGURAÇÕES, MODO MOBILE, DIAGNÓSTICO & BACKUPS
     -------------------------------------------------------------------------- */
  function openSettingsModal() {
    const st = getStore();
    const audio = getAudio();
    playSfx("click");

    const renderSettingsBody = (body) => {
      if (!body) return;
      const vInfo = getVersionInfo();
      const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
      const muted = isAudioMutedSafe();
      const hasMixer = Boolean(audio && typeof audio.openModal === "function");
      const curTree = getTreeLayout();
      const curLayout = getLayoutMode();
      const resolvedLayout = getResolvedLayout();
      const curDensity = getMobileDensity();

      const diag = (st && typeof st.getStorageDiagnostics === "function")
        ? st.getStorageDiagnostics()
        : {
            appVersion: vInfo.version, displayVersion: vInfo.short, buildTag: vInfo.build,
            schemaVersion: vInfo.schemaVersion, storageBackend: "localStorage",
            serviceWorkerSupported: Boolean(global.navigator && "serviceWorker" in global.navigator),
            online: true, profileCount: 0, snapshotCount: 0, autoBackupCount: 0, maxAutoBackups: 3,
            totalLocalStorageBytes: 0, quotaEstimateBytes: 5 * 1024 * 1024, usedPct: 0,
            lastMigration: { migrated: false }
          };
      const autoBackups = (st && typeof st.getAutoBackups === "function") ? st.getAutoBackups() : [];
      const meterCls = diag.usedPct >= 80 ? "danger" : (diag.usedPct >= 55 ? "warn" : "");

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem;">
          <!-- SELETOR DE INTERFACE: AUTO / DESKTOP / CELULAR + DENSIDADE (ITENS 19 & 21) -->
          <div class="parchment-box" style="border-color:var(--wax);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>📱 Layout da Interface &amp; Leitura</strong>
              <span class="badge ${resolvedLayout === "mobile" ? "badge-wax" : "badge-steel"}">
                Ativo: ${resolvedLayout === "mobile" ? "📱 Celular" : "🖥️ Desktop"}
              </span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.45rem;">
              Altera apenas a apresentação visual (barra inferior na zona do polegar, gavetas deslizantes e botões maiores no modo <strong>Celular</strong>) sem mudar nada nos seus dados.
            </p>
            <div class="segmented wrap" style="margin-bottom:0.5rem;">
              <button type="button" class="seg-btn ${curLayout === "auto" ? "active" : ""}" data-cfg-layout="auto">✨ Auto (Tela)</button>
              <button type="button" class="seg-btn ${curLayout === "desktop" ? "active" : ""}" data-cfg-layout="desktop">🖥️ Desktop</button>
              <button type="button" class="seg-btn ${curLayout === "mobile" ? "active" : ""}" data-cfg-layout="mobile">📱 Celular</button>
            </div>
            <div class="mini-label" style="margin-bottom:0.25rem;">Densidade &amp; Tamanho da Fonte (Mesa com pouca luz)</div>
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${curDensity === "compact" ? "active" : ""}" data-cfg-density="compact">Compacta</button>
              <button type="button" class="seg-btn ${curDensity === "normal" ? "active" : ""}" data-cfg-density="normal">Padrão</button>
              <button type="button" class="seg-btn ${curDensity === "large" ? "active" : ""}" data-cfg-density="large">Fonte Grande</button>
            </div>
          </div>

          <!-- MODO VISUAL GLOBAL: EXPERIÊNCIA SVG vs BLOCOS & LISTAS -->
          <div class="parchment-box" style="border-color:var(--gold);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🌳 Experiência Visual do Livro da Alma</strong>
              <span class="badge badge-gold">${curTree === "arvore" ? "Experiência SVG" : "Blocos & Listas"}</span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.45rem;">
              Escolha entre a <strong>Experiência SVG Interativa</strong> (árvores e constelações com pan/zoom na Jornada, Grimórios e 6 Bancadas) ou a visão tradicional em <strong>Blocos &amp; Listas</strong>.
            </p>
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${curTree === "arvore" ? "active" : ""}" data-cfg-tree="arvore">🌳 Experiência SVG Global</button>
              <button type="button" class="seg-btn ${curTree === "lista" ? "active" : ""}" data-cfg-tree="lista">📋 Blocos &amp; Listas</button>
            </div>
          </div>

          <!-- APARÊNCIA, ACESSIBILIDADE & ÁUDIO -->
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Aparência, Acessibilidade &amp; Áudio</strong>
              <span class="badge badge-ink">${esc(vInfo.label)}</span>
            </div>
            <div class="inline-controls wrap" style="gap:0.45rem;">
              <button type="button" id="cfg-btn-theme" class="btn btn-ink btn-sm">Tema: <strong>${esc(getThemeLabel(uiState.themeMode))}</strong> (alternar)</button>
              <button type="button" id="cfg-btn-contrast" class="btn ${uiState.highContrast ? "btn-gold" : "btn-ink"} btn-sm">Alto Contraste: <strong>${uiState.highContrast ? "ON" : "OFF"}</strong></button>
              <button type="button" id="cfg-btn-mute" class="btn ${muted ? "btn-wax" : "btn-emerald"} btn-sm">${muted ? "🔇 Som Silenciado" : "🔊 Som Ativo"}</button>
              ${hasMixer ? `<button type="button" id="cfg-btn-mixer" class="btn btn-ink btn-sm">Mesa de Som</button>` : ""}
            </div>
          </div>

          <!-- MODO MESTRE & REGRAS DA CAMPANHA -->
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Modo Mestre &amp; Regras da Campanha</strong>
              <span class="badge ${isGm ? "badge-gold" : "badge-ink"}">${isGm ? "Mestre Desbloqueado" : "Modo Jogador"}</span>
            </div>
            <div style="margin-bottom:0.45rem;">
              <button type="button" id="cfg-btn-gm" class="btn ${isGm ? "btn-wax" : "btn-gold"} btn-sm">
                ${isGm ? "🔒 Trancar Modo Mestre" : "🔓 Desbloquear Modo Mestre (PIN)"}
              </button>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.28rem;">
              ${OPTIONAL_RULES_META.map((r) => {
                const on = getRuleVal(r.key, r.defaultVal);
                return `
                  <label class="check-pill" for="cfg-rule-${esc(r.key)}" style="justify-content:flex-start; ${!isGm ? "opacity:0.82; cursor:default;" : ""}">
                    <input type="checkbox" id="cfg-rule-${esc(r.key)}" name="cfgRule_${esc(r.key)}" data-cfg-rule="${esc(r.key)}" ${on ? "checked" : ""} ${!isGm ? "disabled" : ""}>
                    <span>${esc(r.label)}</span>
                  </label>`;
              }).join("")}
            </div>
            ${!isGm ? `<div class="muted-note" style="font-size:0.75rem; margin-top:0.3rem;">Regras da campanha ficam somente leitura para jogadores. Destrave o Modo Mestre para alterá-las.</div>` : ""}
          </div>

          <!-- PAINEL DE DIAGNÓSTICO PWA & ATUALIZAÇÃO ASSISTIDA -->
          <div class="parchment-box" style="border-color:var(--steel);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🩺 Diagnóstico PWA &amp; Armazenamento</strong>
              <span id="cfg-pwa-status-badge" class="badge ${pwaState.updateAvailable ? "badge-gold" : (diag.online ? "badge-emerald" : "badge-steel")}">
                ${pwaState.updateAvailable ? "✨ Atualização Pronta" : (diag.online ? "Online • PWA" : "Modo Offline")}
              </span>
            </div>

            <div class="diag-grid">
              <div class="diag-stat-card">
                <span class="diag-label">Versão / Schema</span>
                <span class="diag-value">${esc(diag.displayVersion)} <small class="muted-note">(S${diag.schemaVersion})</small></span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Cache Ativo (SW)</span>
                <span class="diag-value" id="cfg-pwa-cache-val">${esc(pwaState.cacheName)}</span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Banco / Perfis</span>
                <span class="diag-value">${esc(diag.storageBackend)} • ${diag.profileCount}</span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Uso localStorage</span>
                <span class="diag-value">${fmtBytes(diag.totalLocalStorageBytes)} (${diag.usedPct}%)</span>
              </div>
            </div>

            <div class="diag-meter" title="Uso estimado da cota do localStorage (${fmtBytes(diag.totalLocalStorageBytes)} de ~5 MB)">
              <div class="diag-meter-fill ${meterCls}" style="width:${Math.max(2, diag.usedPct)}%;"></div>
            </div>
            <div class="muted-note" style="font-size:0.74rem; margin-bottom:0.5rem;">
              Ficha principal: <strong>${fmtBytes(diag.mainStateBytes)}</strong> • Auto-backups: <strong>${fmtBytes(diag.autoBackupsBytes)}</strong>
              ${diag.lastMigration && diag.lastMigration.migrated ? ` • Migrado de <strong>${esc(diag.lastMigration.fromVersion)}</strong> sem perda de dados.` : ""}
            </div>

            <div class="inline-controls wrap" style="gap:0.45rem;">
              <button type="button" id="cfg-btn-check-update" class="btn btn-steel btn-sm">🔍 Verificar Atualização</button>
              <button type="button" id="cfg-btn-refresh-cache" class="btn ${pwaState.updateAvailable ? "btn-gold" : "btn-emerald"} btn-sm">🔄 Recarregar Nova Versão</button>
            </div>
            <p class="muted-note" style="font-size:0.74rem; margin-top:0.35rem;">
              Recarregar renova apenas o cache de arquivos do <code>sw.js</code> — seus personagens salvos no dispositivo permanecem 100% intactos.
            </p>
          </div>

          <!-- BACKUP MANUAL & ANEL DE 3 AUTO-BACKUPS PRÉ-IMPORTAÇÃO -->
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>💾 Backup (.json) &amp; Auto-Backups Seguros (${autoBackups.length}/${diag.maxAutoBackups})</strong>
              <button type="button" id="cfg-btn-make-autobkp" class="btn btn-ink btn-sm">+ Salvar Ponto</button>
            </div>
            <div class="inline-controls wrap" style="gap:0.45rem; margin-bottom:0.45rem;">
              <button type="button" id="cfg-btn-export" class="btn btn-gold btn-sm">📤 Exportar Backup (.json)</button>
              <button type="button" id="cfg-btn-import" class="btn btn-ink btn-sm">📥 Importar Backup (.json)</button>
            </div>
            <p class="muted-note" style="font-size:0.74rem; margin:0;">
              Antes de qualquer importação <code>.json</code>, o app grava automaticamente um ponto de restauração (mantendo os 3 mais recentes).
            </p>
            <div class="autobackup-list">
              ${autoBackups.length ? autoBackups.map((ab) => `
                <div class="autobackup-row">
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(ab.reason)}</strong>
                    <div class="muted-note" style="font-size:0.72rem;">${esc(ab.createdAt)} • ${ab.profileCount} perfil(is) • ${fmtBytes(ab.sizeBytes)}</div>
                  </div>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-emerald btn-sm" data-restore-autobkp="${esc(ab.id)}">↩ Restaurar</button>
                    <button type="button" class="btn btn-ink btn-sm" data-del-autobkp="${esc(ab.id)}" title="Remover este ponto">🗑️</button>
                  </div>
                </div>`).join("") : `
                <div class="muted-note" style="font-size:0.76rem; padding:0.35rem 0;">Nenhum auto-backup registrado ainda.</div>`}
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-cfg-layout]").forEach((btn) => {
        btn.onclick = () => {
          setLayoutMode(btn.dataset.cfgLayout, { notify: true });
          renderSettingsBody(body);
        };
      });

      body.querySelectorAll("[data-cfg-density]").forEach((btn) => {
        btn.onclick = () => {
          setMobileDensity(btn.dataset.cfgDensity, { notify: true });
          renderSettingsBody(body);
        };
      });

      body.querySelectorAll("[data-cfg-tree]").forEach((btn) => {
        btn.onclick = () => {
          setTreeLayout(btn.dataset.cfgTree, { notify: true });
          renderSettingsBody(body);
        };
      });

      body.querySelector("#cfg-btn-theme").onclick = () => { cycleThemeMode(); renderSettingsBody(body); };
      body.querySelector("#cfg-btn-contrast").onclick = () => { toggleHighContrast(); renderSettingsBody(body); };
      body.querySelector("#cfg-btn-mute").onclick = () => {
        if (audio && typeof audio.toggleMute === "function") {
          const mutedNow = audio.toggleMute();
          toast(mutedNow ? "🔇 Som silenciado." : "🔊 Efeitos sonoros ativados.");
        }
        renderSettingsBody(body);
      };

      const btnMixer = body.querySelector("#cfg-btn-mixer");
      if (btnMixer && audio && typeof audio.openModal === "function") {
        btnMixer.onclick = () => { closeDialog(); audio.openModal(); };
      }

      body.querySelector("#cfg-btn-gm").onclick = () => { closeDialog(); openGmPinModal(); };

      body.querySelectorAll("[data-cfg-rule]").forEach((chk) => {
        chk.onchange = () => {
          if (!(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked())) return;
          setRuleVal(chk.dataset.cfgRule, chk.checked);
          playSfx("click");
          renderHeaderAndChrome();
          toast(`Regra <strong>${esc(chk.dataset.cfgRule)}</strong> ${chk.checked ? "ativada" : "desativada"}.`);
        };
      });

      body.querySelector("#cfg-btn-check-update").onclick = async () => {
        playSfx("click");
        await checkPwaUpdates(false);
        const cacheEl = body.querySelector("#cfg-pwa-cache-val");
        if (cacheEl) cacheEl.textContent = pwaState.cacheName;
      };

      body.querySelector("#cfg-btn-refresh-cache").onclick = () => {
        playSfx("click");
        applyPwaUpdate(true);
      };

      body.querySelector("#cfg-btn-export").onclick = () => shareOrExportBackup(null);
      body.querySelector("#cfg-btn-import").onclick = () => {
        const inp = global.document.getElementById("input-home-import-json");
        if (inp) { closeDialog(); inp.click(); }
      };

      body.querySelector("#cfg-btn-make-autobkp").onclick = () => {
        if (st && typeof st.createAutoBackup === "function") {
          st.createAutoBackup("Ponto manual de segurança");
          playSfx("coin");
          toast("💾 Ponto de restauração salvo!");
          renderSettingsBody(body);
        }
      };

      body.querySelectorAll("[data-restore-autobkp]").forEach((btn) => {
        btn.onclick = () => {
          if (!(st && typeof st.restoreAutoBackup === "function")) return;
          const res = st.restoreAutoBackup(btn.dataset.restoreAutobkp);
          if (res && res.ok) {
            playSfx("unlock");
            closeDialog();
            renderAll();
            toast(`↩ Auto-backup restaurado (${res.profileCount} perfil[is])!`);
          } else {
            playSfx("jam");
            toast(`⚠️ ${esc((res && res.reason) || "Falha ao restaurar auto-backup.")}`);
          }
        };
      });

      body.querySelectorAll("[data-del-autobkp]").forEach((btn) => {
        btn.onclick = () => {
          if (st && typeof st.deleteAutoBackup === "function") {
            st.deleteAutoBackup(btn.dataset.delAutobkp);
            playSfx("click");
            renderSettingsBody(body);
          }
        };
      });

      querySwVersion().then((swInfo) => {
        const cacheEl = body.querySelector("#cfg-pwa-cache-val");
        if (cacheEl && swInfo && swInfo.cacheName) {
          cacheEl.textContent = swInfo.cacheName;
        }
      });
    };

    const body = openDialog(`⚙ Configurações & Diagnóstico (${getVersionShort()})`, "", "modal-md");
    renderSettingsBody(body);
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     7. NAVEGAÇÃO INFERIOR MOBILE (ZONA DO POLEGAR) & GAVETA "MAIS" (ITEM 20)
     -------------------------------------------------------------------------- */
  function getMobileThirdSlotTarget() {
    const st = getStore();
    const prereq = getPrereq();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const map = (prereq && typeof prereq.getProgressiveUnlockMap === "function")
      ? prereq.getProgressiveUnlockMap(prof)
      : { grimorio: true, arsenal: true };

    if (prof && (map.grimorio || isGm)) {
      return { kind: "grimorio", icon: "🔮", label: "Magias" };
    }
    if (map.arsenal || isGm) {
      return { kind: "arsenal", icon: "⚒️", label: "Arsenal" };
    }
    if (prof) {
      return { kind: "inventario", icon: "🎒", label: "Mochila" };
    }
    return { kind: "home", icon: "📖", label: "Perfis" };
  }

  function syncMobileBottomNav() {
    const nav = global.document && global.document.getElementById("mobile-bottom-nav");
    if (!nav) return;

    const third = getMobileThirdSlotTarget();
    const icoEl = global.document.getElementById("mbn-magias-ico");
    const lblEl = global.document.getElementById("mbn-magias-lbl");
    if (icoEl) icoEl.textContent = third.icon;
    if (lblEl) lblEl.textContent = third.label;

    const isCompact = Boolean(
      global.LIVRO_ALMA_STATUS &&
      typeof global.LIVRO_ALMA_STATUS.isCombatCompactMode === "function" &&
      global.LIVRO_ALMA_STATUS.isCombatCompactMode()
    );

    const activeSlot = (() => {
      if (uiState.activeView === "view-ficha") {
        if (uiState.activeFichaSub === "sub-ficha-status") return isCompact ? "combate" : "ficha";
        if (third.kind === "grimorio" && uiState.activeFichaSub === "sub-ficha-grimorio") return "magias";
        if (third.kind === "inventario" && uiState.activeFichaSub === "sub-ficha-inventario") return "magias";
        return "ficha";
      }
      if (third.kind === "arsenal" && uiState.activeView === "view-arsenal") return "magias";
      if (third.kind === "home" && uiState.activeView === "view-home") return "magias";
      return "mais";
    })();

    nav.querySelectorAll(".mbn-btn[data-mbn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mbn === activeSlot);
    });
  }

  function openMobileMoreSheet() {
    const st = getStore();
    const prereq = getPrereq();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const map = (prereq && typeof prereq.getProgressiveUnlockMap === "function")
      ? prereq.getProgressiveUnlockMap(prof)
      : { arsenal: true, oficina: true, arena: true, codex: true };
    const muted = isAudioMutedSafe();

    playSfx("click");

    const tiles = [
      { id: "home",      ico: "📖", label: "Capítulo 0 (Perfis)" },
      ...(map.arsenal || isGm ? [{ id: "arsenal", ico: "⚔️", label: "Arsenal & Bancadas" }] : []),
      ...(map.oficina || isGm ? [{ id: "oficina", ico: "🔨", label: "Oficina NPC" }] : []),
      ...(map.arena || isGm   ? [{ id: "arena",   ico: "🎯", label: "Arena 2D" }] : []),
      { id: "codex",     ico: "📚", label: "Códex Vivo" },
      ...(prof ? [{ id: "dmgcalc", ico: "🩸", label: "Calc. Dano" }] : []),
      { id: "dice",      ico: "🎲", label: "Central de Dados" },
      { id: "actions24", ico: "⚔️", label: "Ações 2024" },
      { id: "qr",        ico: "📷", label: "Central QR (LA4)" },
      { id: "settings",  ico: "⚙",  label: "Configurações" },
      { id: "theme",     ico: "🎨", label: `Tema: ${uiState.themeMode === "parchment" ? "Perg." : (uiState.themeMode === "class-dark" ? "Escuro" : "Claro")}` },
      { id: "contrast",  ico: "👁️", label: uiState.highContrast ? "Contraste: ON" : "Alto Contraste" },
      { id: "audio",     ico: muted ? "🔇" : "🔊", label: muted ? "Som: Mudo" : "Som: Ativo" },
      isGm
        ? { id: "mestre",   ico: "👑", label: "Hub do Mestre" }
        : { id: "gm_unlock", ico: "🔒", label: "Modo Mestre (PIN)" }
    ];

    const body = openDialog("☰ Menu & Ferramentas", `
      <div class="no-glossary">
        <div class="mobile-more-grid">
          ${tiles.map((t) => `
            <button type="button" class="mobile-more-tile" data-mm-act="${esc(t.id)}">
              <span class="mm-ico">${t.ico}</span>
              <span>${esc(t.label)}</span>
            </button>`).join("")}
        </div>
        ${isGm ? `
          <div style="margin-top:0.65rem;">
            <button type="button" id="btn-mm-gm-lock" class="btn btn-wax full-width">🔒 Trancar Hub do Mestre (1 clique)</button>
          </div>` : ""}
      </div>
    `, "modal-md");

    if (!body) return;

    body.querySelectorAll("[data-mm-act]").forEach((btn) => {
      btn.onclick = () => {
        const act = btn.dataset.mmAct;
        closeDialog();
        if (act === "home") switchView("view-home");
        else if (act === "arsenal") switchView("view-arsenal");
        else if (act === "oficina") switchView("view-oficina");
        else if (act === "arena") switchView("view-arena");
        else if (act === "codex") switchView("view-codex");
        else if (act === "mestre") switchView("view-mestre");
        else if (act === "gm_unlock") openGmPinModal();
        else if (act === "dmgcalc") openDamageCalculator();
        else if (act === "dice") openDiceDrawer();
        else if (act === "actions24") openActions2024Modal();
        else if (act === "qr") {
          const qr = getQr();
          if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
          else toast("⚠️ Motor QR não carregado.");
        } else if (act === "settings") openSettingsModal();
        else if (act === "theme") cycleThemeMode();
        else if (act === "contrast") toggleHighContrast();
        else if (act === "audio") {
          const audio = getAudio();
          if (audio && typeof audio.toggleMute === "function") {
            const mNow = audio.toggleMute();
            toast(mNow ? "🔇 Som silenciado." : "🔊 Efeitos sonoros ativados.");
          }
        }
      };
    });

    const lockBtn = body.querySelector("#btn-mm-gm-lock");
    if (lockBtn) lockBtn.onclick = () => quickLockGm();
  }

  /* --------------------------------------------------------------------------
     8. DESABROCHAR PROGRESSIVO
     -------------------------------------------------------------------------- */
  function setBadgeOnButton(btn, unseen) {
    if (!btn) return;
    let badge = btn.querySelector(".la-badge-new");
    if (unseen) {
      if (!badge) {
        badge = global.document.createElement("span");
        badge.className = "la-badge-new";
        badge.textContent = "NOVO";
        btn.appendChild(badge);
      }
    } else if (badge) {
      badge.remove();
    }
  }

  function applyProgressiveBloom() {
    const st = getStore();
    const prereq = getPrereq();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());

    const map = (prereq && typeof prereq.getProgressiveUnlockMap === "function")
      ? prereq.getProgressiveUnlockMap(prof)
      : { gmBypass: isGm, ficha: Boolean(prof), grimorio: true, companheiros: true, arsenal: true, reliquias: true, bancadas: true, oficina: true, arena: true, codex: true, mestre: isGm };

    const relBud = (prof && st && typeof st.getRelicAwakeningBudget === "function")
      ? st.getRelicAwakeningBudget(prof)
      : { purchasedCredits: 0, usedGraus: 0, ascensionRemaining: 0 };
    const showRelicsSub = Boolean(
      isGm || map.reliquias || relBud.purchasedCredits > 0 || relBud.usedGraus > 0 || relBud.ascensionRemaining > 0
    );

    const navRules = {
      "view-home":    true,
      "view-ficha":   Boolean(prof || isGm),
      "view-arsenal": Boolean(map.arsenal || showRelicsSub),
      "view-oficina": Boolean(map.oficina),
      "view-arena":   Boolean(map.arena),
      "view-codex":   Boolean(map.codex),
      "view-mestre":  Boolean(isGm)
    };

    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => {
      const vid = tab.dataset.view;
      if (vid in navRules) tab.classList.toggle("hidden", !navRules[vid]);
      const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `tab:${vid}`);
      setBadgeOnButton(tab, Boolean(unseen && navRules[vid]));
    });

    const fichaSubRules = {
      "sub-ficha-status":       true,
      "sub-ficha-grimorio":     Boolean(map.grimorio),
      "sub-ficha-companheiros": Boolean(map.companheiros),
      "sub-ficha-inventario":   true,
      "sub-ficha-jornada":      true,
      "sub-ficha-cronica":      true
    };

    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => {
      const sid = btn.dataset.fichaSub;
      if (sid in fichaSubRules) btn.classList.toggle("hidden", !fichaSubRules[sid]);
      const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `sub:${sid}`);
      setBadgeOnButton(btn, Boolean(unseen && fichaSubRules[sid]));
    });

    const arsenalSubRules = {
      "sub-arsenal-forja":   showRelicsSub,
      "sub-arsenal-bancada": Boolean(map.bancadas)
    };

    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => {
      const sid = btn.dataset.arsenalSub;
      if (sid in arsenalSubRules) btn.classList.toggle("hidden", !arsenalSubRules[sid]);
      const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `sub:${sid}`);
      setBadgeOnButton(btn, Boolean(unseen && arsenalSubRules[sid]));
    });

    if (uiState.activeView !== "view-wizard" && navRules[uiState.activeView] === false) {
      uiState.activeView = "view-home";
      global.document.querySelectorAll(".app-view").forEach((s) => s.classList.toggle("active", s.id === "view-home"));
      global.document.querySelectorAll("#main-nav .nav-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === "view-home"));
    }
    if (uiState.activeView === "view-ficha" && fichaSubRules[uiState.activeFichaSub] === false) {
      uiState.activeFichaSub = "sub-ficha-status";
    }
    if (uiState.activeView === "view-arsenal" && arsenalSubRules[uiState.activeArsenalSub] === false) {
      uiState.activeArsenalSub = showRelicsSub ? "sub-arsenal-forja" : "sub-arsenal-bancada";
    }

    syncMobileBottomNav();
  }

  function flushPendingUnlockModals() {
    const st = getStore();
    if (!st || typeof st.shiftPendingUnlockModal !== "function") return;
    if (uiState.unlockModalShowing || isDialogOpen()) return;
    const prof = st.getActiveProfile();
    if (!prof) return;

    const next = st.shiftPendingUnlockModal(prof);
    if (!next) return;

    uiState.unlockModalShowing = true;
    playSfx("bloom");
    const body = openDialog(`${next.icon || "✨"} ${next.kicker || "Novo Desbloqueio"}`, `
      <div class="ascension-hero-banner no-glossary">
        <div style="font-size:2.7rem; line-height:1.1; margin-bottom:0.3rem;">${esc(next.icon || "✨")}</div>
        <div class="mini-label" style="margin-bottom:0.2rem;">${esc(next.kicker || "O Livro da Alma Desabrochou")}</div>
        <h3 style="margin:0.15rem 0 0.45rem;">${esc(next.title || "Mecânica Desbloqueada")}</h3>
        <p style="margin:0; font-size:0.92rem; line-height:1.5;">${esc(next.desc || "")}</p>
      </div>
      <div style="display:flex; justify-content:center; margin-top:0.65rem;">
        <button type="button" id="btn-unlock-ack" class="btn btn-gold">✨ Explorar no Livro</button>
      </div>
    `, "modal-sm");

    if (body) {
      const ack = body.querySelector("#btn-unlock-ack");
      if (ack) ack.onclick = () => closeDialog();
    }
  }

  /* --------------------------------------------------------------------------
     9. RITUAL DE ASCENSÃO COMPLETO (TODAS AS ESCOLHAS DE CADA NÍVEL)
     -------------------------------------------------------------------------- */
  function getClassSubclassesList(clsDef) {
    if (!clsDef) return [];
    const raw = clsDef.subclasses || clsDef.archetypes || [];
    if (!Array.isArray(raw)) return [];
    return raw.map((sc) => {
      if (typeof sc === "string") return { id: sc, name: sc, summary: "" };
      return { id: sc.id || sc.name, name: sc.name || sc.id, summary: sc.summary || sc.desc || "" };
    }).filter((x) => x.name);
  }

  function getEligibleFeatsForLevel(prof, nextTotalLvl, catFilter) {
    const fApi = getFeats();
    if (!fApi) return [];
    const list = typeof fApi.getAll === "function" ? fApi.getAll() : (Array.isArray(fApi.LIST) ? fApi.LIST : []);
    const owned = new Set((prof.character.feats || []).map((f) => norm(typeof f === "string" ? f : (f && f.id))));
    return list.filter((ft) => {
      if (!ft) return false;
      const cat = norm(ft.category || "geral");
      if (catFilter === "estilo") return cat === "estilo" && !owned.has(norm(ft.id));
      if (cat !== "geral" && !(cat === "epica" && nextTotalLvl >= 19)) return false;
      if (owned.has(norm(ft.id)) && !ft.repeatable) return false;
      if (typeof fApi.evaluateFeatForProfile === "function") {
        const simProf = Object.assign({}, prof, {
          character: Object.assign({}, prof.character, {
            classes: (prof.character.classes || []).map((c, idx) => idx === 0 ? Object.assign({}, c, { level: (Number(c.level) || 1) + 1 }) : c)
          })
        });
        const ev = fApi.evaluateFeatForProfile(ft, simProf, false);
        return Boolean(ev && ev.ok);
      }
      return true;
    }).sort((a, b) => String(a.name).localeCompare(String(b.name), "pt-BR"));
  }

  function getAwakenableEquipmentOptions(prof, nextTotalLvl, st) {
    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const summary = st && typeof st.getAwakenedItemsSummary === "function" ? st.getAwakenedItemsSummary(prof) : { grau2PlusIds: [] };
    const eqItems = items.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.weaponId || it.armorId || it.shieldId || it.focusId || ["weapon", "armor", "shield", "focus", "equip"].includes(it.category)));

    return eqItems.map((it) => {
      const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
      const curG = Number((rec && rec.grau) || 0);
      const nextG = curG + 1;
      const antiBlocked = nextG >= 2 && summary.grau2PlusIds.some((id) => id !== it.id);
      const lvlReq = RELIC_MIN_LVL[nextG] || 4;
      const canNow = nextG <= 5 && nextTotalLvl >= lvlReq && !antiBlocked;
      return {
        id: it.id,
        name: (rec && rec.customName) || it.name,
        curGrau: curG,
        nextGrau: nextG,
        canNow,
        reason: nextG > 5 ? "Grau Máx." : (antiBlocked ? "Anti-Combo (G.II+)" : (nextTotalLvl < lvlReq ? `Exige Nv.${lvlReq}` : ""))
      };
    });
  }

  function openAscensionModal(profOverride) {
    const st = getStore();
    const prereq = getPrereq();
    const clsApi = getClasses();
    const audio = getAudio();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!st || !prof) { toast("⚠️ Selecione um personagem primeiro."); return; }

    const prog = getXpProgressSafe(prof);
    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    if (prog.level >= 20) { toast("✨ Este personagem já alcançou o Nível máximo (20)!"); return; }
    if (!prog.canLevelUp && !isGm) {
      toast(`⏳ Faltam <strong>${prog.xpRemaining.toLocaleString("pt-BR")} XP</strong> para o Nível ${prog.nextLevel} (ou aguarde um Marco do Mestre).`);
      return;
    }

    const eff = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(prof)
      : { mods: { CON: 0 }, finals: prof.character.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 } };
    const finals = eff.finals || prof.character.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const conMod = Number(eff.mods && eff.mods.CON) || 0;
    const isDwarf = norm(prof.character.speciesId) === "anao";
    const hasTough = (prof.character.feats || []).some((f) => {
      const key = norm(typeof f === "string" ? f : (f && (f.id || f.name)));
      return key === "vigoroso" || key === "tough";
    });

    const primaryEntry = (prof.character.classes && prof.character.classes[0]) || { classId: "guerreiro", level: 1, subclass: "" };
    const allClasses = clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const allowMulticlass = Boolean((typeof st.isRuleEnabled === "function" && st.isRuleEnabled("allowMulticlass")) || isGm);

    const modalState = {
      selectedClassId: primaryEntry.classId,
      hpMethod: "average",
      rolledHpByClass: {},
      chosenSubclass: "",
      pickedExpertise: [],
      pickedStyleId: "",
      pickedClassChoices: {},
      milestoneKind: "asi",
      asiAttr1: "FOR",
      asiAttr2: "CON",
      featSearch: "",
      pickedFeatId: "",
      pickedFeatAsiAttr: "",
      relicTargetItemId: "__reserve__",
      relicAttrChoice: "FOR"
    };

    const firstNonMax = ATTRS.find((k) => (Number(finals[k]) || 10) < 20) || "FOR";
    const secondNonMax = ATTRS.find((k) => k !== firstNonMax && (Number(finals[k]) || 10) < 20) || firstNonMax;
    modalState.asiAttr1 = firstNonMax;
    modalState.asiAttr2 = secondNonMax;

    const renderAscensionStep = () => {
      const existingEntry = (prof.character.classes || []).find((c) => c && norm(c.classId) === norm(modalState.selectedClassId));
      const nextClassLvl = existingEntry ? (parseInt(existingEntry.level, 10) || 0) + 1 : 1;
      const clsDef = clsApi && clsApi.getClassById ? clsApi.getClassById(modalState.selectedClassId) : null;
      const hitDie = Number(clsDef && clsDef.hitDie) || 8;
      const subclassGate = getSubclassGateLevel(clsDef);
      const needsSubclass = Boolean((!existingEntry || !existingEntry.subclass) && nextClassLvl >= subclassGate);
      const subclasses = getClassSubclassesList(clsDef);

      if (needsSubclass && !modalState.chosenSubclass && subclasses.length) {
        modalState.chosenSubclass = subclasses[0].name;
      }

      const effectiveSub = needsSubclass ? modalState.chosenSubclass : ((existingEntry && existingEntry.subclass) || "");
      const featsAtLvl = ((clsDef && Array.isArray(clsDef.progression)) ? clsDef.progression : []).filter((p) => Number(p.lvl) === nextClassLvl);
      const subFeatsAtLvl = (effectiveSub && clsDef && clsDef.subclassDetails && Array.isArray(clsDef.subclassDetails[effectiveSub]))
        ? clsDef.subclassDetails[effectiveSub].filter((sf) => Number(sf.lvl) === nextClassLvl)
        : [];

      const avgPreview = st.rollLevelUpHp(hitDie, conMod, { method: "average", isDwarf, hasTough });
      const rolledForClass = modalState.rolledHpByClass[modalState.selectedClassId] || null;
      const activeHpPreview = modalState.hpMethod === "roll" ? rolledForClass : avgPreview;

      const curBp = getBpSafe(prog.level);
      const nextBp = getBpSafe(prog.nextLevel);
      const curTier = getBookTierSafe(prog.level);
      const nextTier = getBookTierSafe(prog.nextLevel);
      const curHpMax = Math.max(1, Number(prof.character.hpMax != null ? prof.character.hpMax : (prof.character.vitals && prof.character.vitals.hpMax)) || 10);

      const grantsAsi = getClassAsiMilestones(modalState.selectedClassId, clsDef).includes(nextClassLvl);
      const grantsStyle = grantsFightingStyleAt(modalState.selectedClassId, nextClassLvl, effectiveSub, featsAtLvl);
      const expertiseNeeded = detectExpertiseCountAt(featsAtLvl);
      const structuralChoices = featsAtLvl.filter((f) => f && f.choiceKey && Array.isArray(f.choices) && f.choices.length);

      const skillMap = (prof.character && prof.character.skills) || {};
      const eligibleExpSkills = Object.keys(SKILL_LABELS).filter((sid) => Number(skillMap[sid]) === 1);
      const expPool = eligibleExpSkills.length >= expertiseNeeded
        ? eligibleExpSkills
        : Object.keys(SKILL_LABELS).filter((sid) => Number(skillMap[sid]) < 2);
      modalState.pickedExpertise = modalState.pickedExpertise.filter((sid) => expPool.includes(sid)).slice(0, expertiseNeeded);

      const styleFeats = grantsStyle ? getEligibleFeatsForLevel(prof, prog.nextLevel, "estilo") : [];
      if (grantsStyle && styleFeats.length && !styleFeats.some((s) => s.id === modalState.pickedStyleId)) {
        modalState.pickedStyleId = styleFeats[0].id;
      }

      const qFt = norm(modalState.featSearch);
      const eligibleFeats = grantsAsi ? getEligibleFeatsForLevel(prof, prog.nextLevel, "marco") : [];
      const filteredFeats = eligibleFeats.filter((ft) => !qFt || norm(`${ft.name} ${ft.summary || ""} ${ft.source || ""}`).includes(qFt));
      if (grantsAsi && filteredFeats.length && !filteredFeats.some((f) => f.id === modalState.pickedFeatId)) {
        modalState.pickedFeatId = filteredFeats[0].id;
      }
      const pickedFeatObj = eligibleFeats.find((f) => f.id === modalState.pickedFeatId) || null;
      if (pickedFeatObj && Array.isArray(pickedFeatObj.asiChoices) && pickedFeatObj.asiChoices.length) {
        if (!pickedFeatObj.asiChoices.includes(modalState.pickedFeatAsiAttr)) {
          modalState.pickedFeatAsiAttr = pickedFeatObj.asiChoices[0];
        }
      } else {
        modalState.pickedFeatAsiAttr = "";
      }

      const relicEquipOpts = grantsAsi ? getAwakenableEquipmentOptions(prof, prog.nextLevel, st) : [];
      const selectedRelicOpt = relicEquipOpts.find((o) => o.id === modalState.relicTargetItemId) || null;
      const highLootOn = getRuleVal("highLoot", true);
      const relicNeedsAttr = selectedRelicOpt && (
        [1, 3, 5].includes(selectedRelicOpt.nextGrau) || (!highLootOn && [2, 4].includes(selectedRelicOpt.nextGrau))
      );

      const ownedIds = (prof.character.classes || []).map((c) => norm(c.classId));
      const multiclassCandidates = allowMulticlass
        ? allClasses.filter((c) => !ownedIds.includes(norm(c.id)))
        : [];

      const body = openDialog(`✨ Ritual de Ascensão — Nível ${prog.level} → ${prog.nextLevel}`, `
        <div class="no-glossary">
          <div class="ascension-hero-banner">
            <div style="font-size:2rem;">${nextTier.tier > curTier.tier ? esc(nextTier.icon) : "🌟"}</div>
            <h3 style="margin:0.15rem 0;">${esc(prof.character.name)} ascende ao Nível ${prog.nextLevel}!</h3>
            <div class="muted-note">
              ${prog.pendingLevels > 1 ? `🔥 <strong>${prog.pendingLevels} níveis pendentes</strong> — concluiremos um nível por vez.` : "Revise o que você ganha e conclua suas escolhas abaixo."}
            </div>
            <div class="tag-list" style="justify-content:center; margin-top:0.4rem;">
              ${nextBp > curBp ? `<span class="badge badge-gold">⬆️ BP: +${curBp} → +${nextBp}</span>` : `<span class="badge badge-ink">BP: +${nextBp}</span>`}
              ${nextTier.tier > curTier.tier ? `<span class="badge badge-arcane">${esc(nextTier.icon)} ${esc(nextTier.name)}!</span>` : ""}
              ${grantsAsi ? `<span class="badge badge-emerald">🌳 Marco: ASI / Talento / Relíquia</span>` : ""}
              ${grantsStyle ? `<span class="badge badge-steel">⚔️ Estilo de Luta</span>` : ""}
              ${expertiseNeeded > 0 ? `<span class="badge badge-gold">🎯 +${expertiseNeeded} Especialização</span>` : ""}
            </div>
          </div>

          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <label for="asc-class-sel" class="mini-label">1. Classe a evoluir (+1 nível):</label>
            <select id="asc-class-sel" name="ascensionClassId" style="width:100%; margin-top:0.25rem;">
              <optgroup label="Suas Classes Atuais">
                ${(prof.character.classes || []).map((ce) => {
                  const cd = clsApi && clsApi.getClassById ? clsApi.getClassById(ce.classId) : null;
                  const lbl = `${cd ? cd.name : ce.classId} (Nv. ${ce.level} → ${(parseInt(ce.level, 10) || 0) + 1} • d${cd ? cd.hitDie : 8})`;
                  return `<option value="${esc(ce.classId)}" ${norm(modalState.selectedClassId) === norm(ce.classId) ? "selected" : ""}>${esc(lbl)}</option>`;
                }).join("")}
              </optgroup>
              ${multiclassCandidates.length ? `
                <optgroup label="Abrir Novo Ramo (Multiclasse 5.5e)">
                  ${multiclassCandidates.map((mc) => {
                    const chk = prereq && typeof prereq.checkMulticlassPrereq === "function"
                      ? prereq.checkMulticlassPrereq(prof, mc.id)
                      : { ok: true, reason: "" };
                    return `<option value="${esc(mc.id)}" ${norm(modalState.selectedClassId) === norm(mc.id) ? "selected" : ""} ${!chk.ok ? "disabled" : ""}>${chk.ok ? "✨ " : "🔒 "}${esc(mc.name)} (d${mc.hitDie})${!chk.ok ? ` — ${esc(chk.reason)}` : ""}</option>`;
                  }).join("")}
                </optgroup>` : ""}
            </select>

            ${needsSubclass ? `
              <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
                <label for="asc-sub-sel" class="mini-label">🔏 Subclasse (Escolha Irreversível — Nv. ${nextClassLvl}):</label>
                ${subclasses.length ? `
                  <select id="asc-sub-sel" name="ascensionSubclass" style="width:100%; margin-top:0.25rem;">
                    ${subclasses.map((sc) => `<option value="${esc(sc.name)}" ${modalState.chosenSubclass === sc.name ? "selected" : ""}>${esc(sc.name)}${sc.summary ? ` — ${esc(sc.summary)}` : ""}</option>`).join("")}
                  </select>` : `
                  <input type="text" id="asc-sub-inp" name="ascensionSubclassCustom" value="${esc(modalState.chosenSubclass)}" placeholder="Informe o nome da Subclasse..." style="width:100%; margin-top:0.25rem;">`}
              </div>` : ""}

            ${(featsAtLvl.length || subFeatsAtLvl.length) ? `
              <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
                <div class="mini-label" style="margin-bottom:0.25rem;">✨ Características recebidas neste nível:</div>
                <div style="display:flex; flex-direction:column; gap:0.25rem;">
                  ${featsAtLvl.map((f) => `<div style="font-size:0.79rem;"><strong>• ${esc(f.name)}:</strong> ${esc(f.desc || f.summary || "")}</div>`).join("")}
                  ${subFeatsAtLvl.map((sf) => `<div style="font-size:0.79rem; color:var(--arcane);"><strong>★ [${esc(effectiveSub)}] ${esc(sf.name)}:</strong> ${esc(sf.desc || "")}</div>`).join("")}
                </div>
              </div>` : ""}
          </div>

          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>❤️ 2. Pontos de Vida do Nível (d${hitDie} • CON ${conMod >= 0 ? "+" : ""}${conMod})</strong>
              <div class="segmented">
                <button type="button" class="seg-btn ${modalState.hpMethod === "average" ? "active" : ""}" id="btn-asc-hp-avg">📊 Média (+${avgPreview.gained})</button>
                <button type="button" class="seg-btn ${modalState.hpMethod === "roll" ? "active" : ""}" id="btn-asc-hp-roll">🎲 Rolar 1d${hitDie}</button>
              </div>
            </div>

            ${modalState.hpMethod === "average" ? `
              <p class="muted-note" style="margin:0; font-size:0.8rem;">
                Fixo garantido: <strong>${avgPreview.finalRoll}</strong> + CON (${conMod >= 0 ? "+" : ""}${conMod})${avgPreview.extraFlat ? ` + Bônus (${avgPreview.extraFlat})` : ""} = <strong>+${avgPreview.gained} PV</strong>
                (Máx.: ${curHpMax} → <strong>${curHpMax + avgPreview.gained}</strong>).
              </p>` : `
              <div>
                <p class="muted-note" style="margin:0 0 0.4rem; font-size:0.78rem;">Se cair <strong>1</strong> na primeira rolagem, o Livro faz <strong>1 rerrolagem automática</strong>.</p>
                ${rolledForClass ? `
                  <div class="feature-card" style="border-left-color:var(--emerald);">
                    <strong>🎲 1d${hitDie} = ${rolledForClass.finalRoll}</strong>
                    ${rolledForClass.rerolledOne ? ` <span class="badge badge-gold">✨ Caiu 1 → Rerrolado!</span>` : ""}
                    <span class="muted-note"> → <strong>+${rolledForClass.gained} PV</strong> (Máx.: ${curHpMax} → <strong>${curHpMax + rolledForClass.gained}</strong>)</span>
                  </div>` : `
                  <button type="button" id="btn-asc-do-roll" class="btn btn-gold full-width">🎲 Rolar Dado de Vida (1d${hitDie})</button>`}
              </div>`}
          </div>

          ${expertiseNeeded > 0 ? `
            <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--gold);">
              <div class="box-header" style="margin-bottom:0.3rem;">
                <strong>🎯 Especialização em Perícias (escolha ${expertiseNeeded})</strong>
                <span class="badge ${modalState.pickedExpertise.length === expertiseNeeded ? "badge-emerald" : "badge-wax"}">${modalState.pickedExpertise.length} / ${expertiseNeeded}</span>
              </div>
              <div class="tactical-checks">
                ${expPool.map((sid) => {
                  const on = modalState.pickedExpertise.includes(sid);
                  const dis = !on && modalState.pickedExpertise.length >= expertiseNeeded;
                  return `
                    <label class="check-pill" for="asc-exp-${esc(sid)}" style="${dis ? "opacity:0.5;" : ""}">
                      <input type="checkbox" id="asc-exp-${esc(sid)}" name="ascExp_${esc(sid)}" data-asc-exp="${esc(sid)}" ${on ? "checked" : ""} ${dis ? "disabled" : ""}>
                      <span>${esc(SKILL_LABELS[sid] || sid)}</span>
                    </label>`;
                }).join("")}
              </div>
            </div>` : ""}

          ${grantsStyle && styleFeats.length ? `
            <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--steel);">
              <label for="asc-style-sel" class="mini-label">⚔️ Estilo de Luta da Classe:</label>
              <select id="asc-style-sel" name="ascStyleSelect" style="width:100%; margin-top:0.25rem;">
                ${styleFeats.map((sf) => `<option value="${esc(sf.id)}" ${modalState.pickedStyleId === sf.id ? "selected" : ""}>${esc(sf.name)} — ${esc(sf.summary || "")}</option>`).join("")}
              </select>
            </div>` : ""}

          ${structuralChoices.map((feat) => {
            const curVal = modalState.pickedClassChoices[feat.choiceKey] || (feat.choices[0] && feat.choices[0].id) || "";
            modalState.pickedClassChoices[feat.choiceKey] = curVal;
            return `
              <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--arcane);">
                <label for="asc-cc-${esc(feat.choiceKey)}" class="mini-label">🔱 Escolha de Classe — ${esc(feat.name)}:</label>
                <select id="asc-cc-${esc(feat.choiceKey)}" name="ascChoice_${esc(feat.choiceKey)}" data-asc-cc="${esc(feat.choiceKey)}" style="width:100%; margin-top:0.25rem;">
                  ${feat.choices.map((c) => `<option value="${esc(c.id)}" ${curVal === c.id ? "selected" : ""}>${esc(c.name)} — ${esc(c.summary || "")}</option>`).join("")}
                </select>
              </div>`;
          }).join("")}

          ${grantsAsi ? `
            <div class="parchment-box" style="margin-bottom:0.65rem; border-color:var(--emerald);">
              <div class="box-header" style="margin-bottom:0.35rem;">
                <strong>🌳 Marco de Evolução — Escolha 1 Via (${esc((clsDef && clsDef.name) || modalState.selectedClassId)} Nv. ${nextClassLvl})</strong>
              </div>
              <div class="segmented wrap" style="margin-bottom:0.5rem;">
                <button type="button" class="seg-btn ${modalState.milestoneKind === "asi" ? "active" : ""}" data-asc-mk="asi">📈 +2 Atributos</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "feat" ? "active" : ""}" data-asc-mk="feat">🏆 Talento${prog.nextLevel >= 19 ? " / Épica" : ""}</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "relic" ? "active" : ""}" data-asc-mk="relic">✨ Despertar Relíquia</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "defer" ? "active" : ""}" data-asc-mk="defer">⏳ Decidir Depois</button>
              </div>

              ${modalState.milestoneKind === "asi" ? `
                <div class="field-pair">
                  <label for="asc-asi-1">1º Ponto (+1 • teto 20)
                    <select id="asc-asi-1" name="ascAsiFirst">
                      ${ATTRS.map((k) => `<option value="${k}" ${modalState.asiAttr1 === k ? "selected" : ""} ${(Number(finals[k]) || 10) >= 20 ? "disabled" : ""}>${k} (atual: ${finals[k]})</option>`).join("")}
                    </select>
                  </label>
                  <label for="asc-asi-2">2º Ponto (+1 — pode repetir p/ +2)
                    <select id="asc-asi-2" name="ascAsiSecond">
                      ${ATTRS.map((k) => `<option value="${k}" ${modalState.asiAttr2 === k ? "selected" : ""} ${(Number(finals[k]) || 10) >= 20 ? "disabled" : ""}>${k} (atual: ${finals[k]})</option>`).join("")}
                    </select>
                  </label>
                </div>` : ""}

              ${modalState.milestoneKind === "feat" ? `
                <div>
                  <input type="text" id="asc-feat-search" name="ascFeatSearch" value="${esc(modalState.featSearch)}" placeholder="🔍 Filtrar talentos elegíveis (${eligibleFeats.length})..." style="width:100%; margin-bottom:0.35rem;">
                  <select id="asc-feat-sel" name="ascFeatSelect" style="width:100%;">
                    ${filteredFeats.length
                      ? filteredFeats.map((ft) => `<option value="${esc(ft.id)}" ${modalState.pickedFeatId === ft.id ? "selected" : ""}>${ft.category === "epica" ? "👑 " : ""}${esc(ft.name)} (${esc(ft.source || "PHB 2024")})</option>`).join("")
                      : `<option value="">Nenhum talento elegível encontrado</option>`}
                  </select>
                  ${pickedFeatObj ? `
                    <div class="muted-note" style="font-size:0.78rem; margin-top:0.3rem;">${esc(pickedFeatObj.summary || "")}</div>
                    ${Array.isArray(pickedFeatObj.asiChoices) && pickedFeatObj.asiChoices.length ? `
                      <label for="asc-feat-asi" class="inline-field" style="margin-top:0.35rem;">+1 Atributo do Talento:
                        <select id="asc-feat-asi" name="ascFeatAsi">
                          ${pickedFeatObj.asiChoices.map((k) => `<option value="${k}" ${modalState.pickedFeatAsiAttr === k ? "selected" : ""}>+1 ${k} (atual: ${finals[k]})</option>`).join("")}
                        </select>
                      </label>` : ""}` : ""}
                </div>` : ""}

              ${modalState.milestoneKind === "relic" ? `
                <div>
                  <label for="asc-rel-item" class="mini-label" style="display:block;">Equipamento para Despertar / Evoluir:
                    <select id="asc-rel-item" name="ascRelicTarget" style="width:100%; margin-top:0.2rem;">
                      <option value="__reserve__" ${modalState.relicTargetItemId === "__reserve__" ? "selected" : ""}>🎟️ Guardar +1 Crédito de Despertar (escolher item depois no Arsenal)</option>
                      ${relicEquipOpts.map((o) => `
                        <option value="${esc(o.id)}" ${modalState.relicTargetItemId === o.id ? "selected" : ""} ${!o.canNow ? "disabled" : ""}>
                          ${o.canNow ? "✨ " : "🔒 "}${esc(o.name)} — Grau ${GRAU_ROMAN[o.curGrau]} → ${GRAU_ROMAN[o.nextGrau]}${o.reason ? ` (${esc(o.reason)})` : ""}
                        </option>`).join("")}
                    </select>
                  </label>
                  ${relicNeedsAttr ? `
                    <label for="asc-rel-attr" class="inline-field" style="margin-top:0.4rem;">+1 Atributo da Relíquia (Grau ${GRAU_ROMAN[selectedRelicOpt.nextGrau]}):
                      <select id="asc-rel-attr" name="ascRelicAttr">
                        ${ATTRS.map((k) => `<option value="${k}" ${modalState.relicAttrChoice === k ? "selected" : ""}>+1 ${k}</option>`).join("")}
                      </select>
                    </label>` : ""}
                  <p class="muted-note" style="font-size:0.76rem; margin-top:0.3rem;">Escolher esta via consome seu Marco de Evolução deste nível em troca de despertar/evoluir uma Relíquia.</p>
                </div>` : ""}

              ${modalState.milestoneKind === "defer" ? `
                <p class="muted-note" style="font-size:0.79rem; margin:0;">Você acumulará <strong>+1 Ponto de Evolução</strong> livre e poderá gastá-lo depois em <strong>Jornada → Talentos &amp; ASI</strong> ou em <strong>Arsenal → Despertar &amp; Relíquias</strong>.</p>` : ""}
            </div>` : ""}

          <div class="inline-controls" style="justify-content:space-between;">
            <button type="button" id="btn-asc-cancel" class="btn btn-ink">Depois</button>
            <button type="button" id="btn-asc-confirm" class="btn btn-wax" ${!activeHpPreview ? "disabled" : ""}>
              ✨ Confirmar Ascensão ao Nível ${prog.nextLevel}
            </button>
          </div>
        </div>
      `, "modal-md");

      if (!body) return;

      const clsSel = body.querySelector("#asc-class-sel");
      if (clsSel) {
        clsSel.onchange = (e) => {
          modalState.selectedClassId = e.target.value;
          modalState.chosenSubclass = "";
          modalState.pickedExpertise = [];
          modalState.pickedClassChoices = {};
          playSfx("click");
          renderAscensionStep();
        };
      }

      const subSel = body.querySelector("#asc-sub-sel");
      if (subSel) subSel.onchange = (e) => { modalState.chosenSubclass = e.target.value; renderAscensionStep(); };
      const subInp = body.querySelector("#asc-sub-inp");
      if (subInp) subInp.oninput = (e) => { modalState.chosenSubclass = e.target.value; };

      const btnAvg = body.querySelector("#btn-asc-hp-avg");
      const btnRollTab = body.querySelector("#btn-asc-hp-roll");
      if (btnAvg) btnAvg.onclick = () => { modalState.hpMethod = "average"; playSfx("click"); renderAscensionStep(); };
      if (btnRollTab) btnRollTab.onclick = () => { modalState.hpMethod = "roll"; playSfx("click"); renderAscensionStep(); };

      const btnDoRoll = body.querySelector("#btn-asc-do-roll");
      if (btnDoRoll) {
        btnDoRoll.onclick = () => {
          if (!modalState.rolledHpByClass[modalState.selectedClassId]) {
            const rolled = st.rollLevelUpHp(hitDie, conMod, { method: "roll", isDwarf, hasTough });
            modalState.rolledHpByClass[modalState.selectedClassId] = rolled;
            playSfx(rolled && rolled.rerolledOne ? "crit" : "dice");
          }
          renderAscensionStep();
        };
      }

      body.querySelectorAll("[data-asc-exp]").forEach((chk) => {
        chk.onchange = () => {
          const sid = chk.dataset.ascExp;
          if (chk.checked) {
            if (!modalState.pickedExpertise.includes(sid) && modalState.pickedExpertise.length < expertiseNeeded) {
              modalState.pickedExpertise.push(sid);
            }
          } else {
            modalState.pickedExpertise = modalState.pickedExpertise.filter((x) => x !== sid);
          }
          renderAscensionStep();
        };
      });

      const stySel = body.querySelector("#asc-style-sel");
      if (stySel) stySel.onchange = (e) => { modalState.pickedStyleId = e.target.value; };

      body.querySelectorAll("[data-asc-cc]").forEach((sel) => {
        sel.onchange = () => { modalState.pickedClassChoices[sel.dataset.ascCc] = sel.value; };
      });

      body.querySelectorAll("[data-asc-mk]").forEach((btn) => {
        btn.onclick = () => {
          modalState.milestoneKind = btn.dataset.ascMk;
          playSfx("click");
          renderAscensionStep();
        };
      });

      const a1Sel = body.querySelector("#asc-asi-1");
      if (a1Sel) a1Sel.onchange = (e) => { modalState.asiAttr1 = e.target.value; };
      const a2Sel = body.querySelector("#asc-asi-2");
      if (a2Sel) a2Sel.onchange = (e) => { modalState.asiAttr2 = e.target.value; };

      const ftSearch = body.querySelector("#asc-feat-search");
      if (ftSearch) {
        ftSearch.oninput = (e) => {
          const pos = e.target.selectionStart;
          modalState.featSearch = e.target.value;
          renderAscensionStep();
          const re = global.document.querySelector("#asc-feat-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }
      const ftSel = body.querySelector("#asc-feat-sel");
      if (ftSel) ftSel.onchange = (e) => { modalState.pickedFeatId = e.target.value; renderAscensionStep(); };
      const ftAsi = body.querySelector("#asc-feat-asi");
      if (ftAsi) ftAsi.onchange = (e) => { modalState.pickedFeatAsiAttr = e.target.value; };

      const relSel = body.querySelector("#asc-rel-item");
      if (relSel) relSel.onchange = (e) => { modalState.relicTargetItemId = e.target.value; renderAscensionStep(); };
      const relAttr = body.querySelector("#asc-rel-attr");
      if (relAttr) relAttr.onchange = (e) => { modalState.relicAttrChoice = e.target.value; };

      body.querySelector("#btn-asc-cancel").onclick = closeDialog;
      body.querySelector("#btn-asc-confirm").onclick = () => {
        if (!activeHpPreview) { playSfx("jam"); toast("⚠️ Role o Dado de Vida ou escolha a Média Fixa."); return; }

        if (!existingEntry && !isGm) {
          if (!allowMulticlass) { playSfx("jam"); toast("⚠️ Multiclasse desativada nesta campanha."); return; }
          if (prereq && typeof prereq.checkMulticlassPrereq === "function") {
            const mcChk = prereq.checkMulticlassPrereq(prof, modalState.selectedClassId);
            if (mcChk && !mcChk.ok) { playSfx("jam"); toast(`⚠️ ${esc(mcChk.reason || "Pré-requisito de multiclasse não atendido.")}`); return; }
          }
        }

        if (needsSubclass && !modalState.chosenSubclass.trim()) {
          playSfx("jam");
          toast("⚠️ Escolha uma Subclasse antes de confirmar este nível.");
          return;
        }

        if (expertiseNeeded > 0 && modalState.pickedExpertise.length < expertiseNeeded) {
          playSfx("jam");
          toast(`⚠️ Escolha ${expertiseNeeded} perícia(s) para Especialização.`);
          return;
        }

        let milestoneChoice = null;
        if (grantsAsi && modalState.milestoneKind !== "defer") {
          if (modalState.milestoneKind === "asi") {
            const a1 = modalState.asiAttr1;
            const a2 = modalState.asiAttr2;
            if (a1 === a2 && (Number(finals[a1]) || 10) >= 19) {
              playSfx("jam");
              toast(`⚠️ ${a1} já está em ${finals[a1]} — escolha outro atributo para o 2º ponto (teto 20).`);
              return;
            }
            const attrs = {};
            attrs[a1] = (attrs[a1] || 0) + 1;
            attrs[a2] = (attrs[a2] || 0) + 1;
            milestoneChoice = {
              kind: "asi",
              attrs,
              title: a1 === a2 ? `ASI (+2 ${a1})` : `ASI (+1 ${a1}, +1 ${a2})`
            };
          } else if (modalState.milestoneKind === "feat") {
            if (!pickedFeatObj) { playSfx("jam"); toast("⚠️ Selecione um Talento elegível."); return; }
            milestoneChoice = {
              kind: "feat",
              feat: pickedFeatObj,
              asiAttr: modalState.pickedFeatAsiAttr || null,
              title: `Talento: ${pickedFeatObj.name}`
            };
          } else if (modalState.milestoneKind === "relic") {
            if (selectedRelicOpt && selectedRelicOpt.canNow) {
              milestoneChoice = {
                kind: "relic",
                itemId: selectedRelicOpt.id,
                targetGrau: selectedRelicOpt.nextGrau,
                attrChoice: relicNeedsAttr ? modalState.relicAttrChoice : null,
                title: `Despertar Relíquia — ${selectedRelicOpt.name} (Grau ${GRAU_ROMAN[selectedRelicOpt.nextGrau]})`
              };
            } else {
              milestoneChoice = {
                kind: "relic",
                title: "Crédito de Despertar de Relíquia (reservado)"
              };
            }
          }
        }

        const classChoicesPayload = structuralChoices.map((feat) => {
          const val = modalState.pickedClassChoices[feat.choiceKey];
          const opt = feat.choices.find((c) => c.id === val);
          return { choiceKey: feat.choiceKey, title: feat.name, value: val, label: opt ? opt.name : val };
        });

        const fightingStyleFeat = grantsStyle ? (styleFeats.find((s) => s.id === modalState.pickedStyleId) || null) : null;

        const res = st.commitLevelUp({
          classId: modalState.selectedClassId,
          subclass: needsSubclass ? modalState.chosenSubclass.trim() : "",
          hpMethod: modalState.hpMethod,
          preRolledHp: activeHpPreview,
          expertiseSkills: modalState.pickedExpertise.slice(),
          fightingStyleFeat,
          classChoices: classChoicesPayload,
          milestoneChoice
        }, prof);

        if (!res || !res.ok) {
          playSfx("jam");
          toast(`⚠️ ${esc((res && res.reason) || "Não foi possível concluir a ascensão.")}`);
          return;
        }

        const enriched = Object.assign({}, res, {
          earnedDeferredPoint: Boolean(grantsAsi && modalState.milestoneKind === "defer"),
          choseRelicCredit: Boolean(milestoneChoice && milestoneChoice.kind === "relic")
        });

        if (audio && typeof audio.playAscensionFanfare === "function") {
          audio.playAscensionFanfare(Boolean(res.quote && res.quote.isMilestone), Boolean(res.tierChanged));
        } else {
          playSfx("ascension");
        }

        renderAll();
        showAscensionCelebrationModal(prof, enriched);
      };
    };

    renderAscensionStep();
  }

  function showAscensionCelebrationModal(prof, res) {
    const tierObj = res.newTier || getBookTierSafe(res.newLevel);
    const hpGained = (res.hpRes && res.hpRes.gained) || 0;
    const quoteText = (res.quote && res.quote.fullText) || "A alma se fortalece a cada desafio vencido.";
    const summaries = Array.isArray(res.appliedSummaries) ? res.appliedSummaries : [];

    const body = openDialog(`🌟 Ascensão Concluída — Nível ${res.newLevel}!`, `
      <div class="no-glossary">
        <div class="ascension-hero-banner">
          <div style="font-size:2.8rem; line-height:1.1;">${res.tierChanged ? esc(tierObj.icon) : "🌟"}</div>
          <h3 style="margin:0.2rem 0 0.35rem;">${esc(prof.character.name)} — Nível ${res.newLevel}</h3>
          <div class="tag-list" style="justify-content:center;">
            <span class="badge badge-emerald">❤️ +${hpGained} PV (Máx. ${prof.character.hpMax})</span>
            <span class="badge badge-gold">📖 ${esc(tierObj.name)}</span>
            ${res.earnedDeferredPoint ? `<span class="badge badge-arcane">🌳 +1 Ponto de Evolução guardado</span>` : ""}
          </div>
          ${summaries.length ? `
            <div class="tag-list" style="justify-content:center; margin-top:0.4rem;">
              ${summaries.map((s) => `<span class="tag-chip">✓ ${esc(s)}</span>`).join("")}
            </div>` : ""}
          <div class="ascension-quote">"${esc(quoteText)}"</div>
        </div>

        <div class="parchment-box" style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.65rem; padding:0.5rem 0.65rem;">
          <span class="muted-note" style="font-size:0.78rem;">💾 Dica de segurança: guarde uma cópia atualizada da sua ficha após evoluir.</span>
          <button type="button" id="btn-cel-backup" class="btn btn-ink btn-sm">📤 Backup (.json)</button>
        </div>

        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="inline-controls wrap">
            <button type="button" id="btn-cel-tree" class="btn btn-emerald btn-sm">🌳 Árvore da Alma</button>
            ${res.choseRelicCredit ? `<button type="button" id="btn-cel-relics" class="btn btn-wax btn-sm">✨ Abrir Relíquias</button>` : ""}
          </div>
          ${res.remainingPendingLevels > 0
            ? `<button type="button" id="btn-cel-next-lvl" class="btn btn-gold btn-ascend-pulse">✨ Ascender para o Nível ${res.newLevel + 1} (${res.remainingPendingLevels} restante[s])</button>`
            : `<button type="button" id="btn-cel-done" class="btn btn-gold">📜 Continuar Aventura</button>`}
        </div>
      </div>
    `, "modal-md");

    if (!body) return;
    body.querySelector("#btn-cel-backup").onclick = () => shareOrExportBackup(null);
    body.querySelector("#btn-cel-tree").onclick = () => {
      closeDialog();
      switchView("view-ficha");
      switchFichaSub("sub-ficha-jornada");
    };
    const btnRel = body.querySelector("#btn-cel-relics");
    if (btnRel) {
      btnRel.onclick = () => {
        closeDialog();
        switchView("view-arsenal");
        switchArsenalSub("sub-arsenal-forja");
      };
    }
    const btnNext = body.querySelector("#btn-cel-next-lvl");
    if (btnNext) btnNext.onclick = () => openAscensionModal(prof);
    const btnDone = body.querySelector("#btn-cel-done");
    if (btnDone) btnDone.onclick = closeDialog;
  }

  /* --------------------------------------------------------------------------
     10. CABEÇALHO REATIVO & TRAVA RÁPIDA DO MESTRE (1 CLIQUE)
     -------------------------------------------------------------------------- */
  function computeQuickVitals(prof) {
    if (!prof || !prof.character) return { hpCur: "—", hpMax: "—", hpTemp: 0, ac: "—", speedM: "—", isBloodied: false };
    const ch = prof.character;
    const vit = ch.vitals || {};
    const prereq = getPrereq();

    let ac = Number(vit.acOverride);
    if (!Number.isFinite(ac) || ac <= 0) {
      if (prereq && typeof prereq.computeAC === "function") {
        const res = prereq.computeAC(prof);
        ac = (res && Number(res.ac != null ? res.ac : res.total)) || 10;
      } else {
        const dex = Number((ch.baseAttrs && ch.baseAttrs.DES) || 10);
        ac = 10 + Math.floor((dex - 10) / 2);
      }
    }

    let speedM = 9;
    if (prereq && typeof prereq.computeSpeed === "function") {
      const sRes = prereq.computeSpeed(prof);
      speedM = (sRes && Number(sRes.speed != null ? sRes.speed : sRes.total)) || 9;
    } else {
      const spApi = getSpecies();
      const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
      if (sp && (sp.speedMeters || sp.speed)) speedM = Number(sp.speedMeters || sp.speed);
    }

    const hpMax = Math.max(1, Number(ch.hpMax != null ? ch.hpMax : vit.hpMax) || 10);
    const rawCur = ch.hpCurrent != null ? ch.hpCurrent : vit.hpCurrent;
    const hpCur = Math.max(0, Math.min(hpMax, rawCur != null && Number.isFinite(Number(rawCur)) ? Number(rawCur) : hpMax));
    const hpTemp = Math.max(0, Number(ch.hpTemp != null ? ch.hpTemp : vit.hpTemp) || 0);
    const isBloodied = hpCur <= Math.floor(hpMax / 2);

    return { hpCur, hpMax, hpTemp, ac, speedM, isBloodied };
  }

  function renderHeaderAndChrome() {
    ensureHeaderDynamicButtons();
    const st = getStore();
    const timeApi = getTime();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());

    const nameEl   = global.document.getElementById("hdr-hero-name");
    const subEl    = global.document.getElementById("hdr-hero-sub");
    const hpEl     = global.document.getElementById("hdr-hp-chip");
    const acEl     = global.document.getElementById("hdr-ac-chip");
    const spdEl    = global.document.getElementById("hdr-spd-chip");
    const goldEl   = global.document.getElementById("btn-hdr-gold");
    const ascendEl = global.document.getElementById("btn-hdr-ascend");

    if (prof && prof.character) {
      const v = computeQuickVitals(prof);
      const xpProg = getXpProgressSafe(prof);

      if (nameEl) nameEl.textContent = prof.character.name || "Sem Nome";
      if (subEl)  subEl.textContent  = `${getProfileSpeciesName(prof)} • ${getProfileClassSummary(prof)}`;
      if (hpEl) {
        hpEl.textContent = `❤️ ${v.hpCur}/${v.hpMax}${v.hpTemp > 0 ? ` (+${v.hpTemp})` : ""}`;
        hpEl.classList.toggle("bloodied", v.isBloodied);
        hpEl.title = v.isBloodied ? "Pontos de Vida (≤ 50% — Ensanguentado / Vulnerável)" : "Pontos de Vida";
      }
      if (acEl)   acEl.textContent   = `🛡️ CA ${v.ac}`;
      if (spdEl)  spdEl.textContent  = `🧭 ${v.speedM} m`;
      if (goldEl) goldEl.textContent = `💰 ${fmtPo(getProfileTotalGoldPo(prof))}`;

      if (ascendEl) {
        const ready = Boolean(xpProg && xpProg.canLevelUp);
        ascendEl.classList.toggle("hidden", !ready);
        if (ready) {
          ascendEl.textContent = `✨ Ascender Nv.${xpProg.nextLevel}`;
          ascendEl.title = `XP/Marco pronto! Clique para iniciar o Ritual de Ascensão (${xpProg.pendingLevels} nível[is] pendente[s]).`;
        }
      }
    } else {
      if (nameEl) nameEl.textContent = "Nenhum Personagem";
      if (subEl)  subEl.textContent  = "Crie ou selecione no Capítulo 0";
      if (hpEl)   { hpEl.textContent = "❤️ —/—"; hpEl.classList.remove("bloodied"); }
      if (acEl)   acEl.textContent   = "🛡️ —";
      if (spdEl)  spdEl.textContent  = "🧭 — m";
      if (goldEl) goldEl.textContent = "💰 0 po";
      if (ascendEl) ascendEl.classList.add("hidden");
    }

    const timeBtn = global.document.getElementById("btn-hdr-time");
    if (timeBtn) {
      if (timeApi && typeof timeApi.getFormattedClock === "function") {
        timeBtn.textContent = `⏳ ${timeApi.getFormattedClock()}`;
      } else {
        const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
        const d = (camp && camp.time && camp.time.day) || 1;
        const h = String((camp && camp.time && camp.time.hour) || 8).padStart(2, "0");
        timeBtn.textContent = `⏳ Dia ${d} • ${h}:00`;
      }
    }

    const gmBtn = global.document.getElementById("btn-hdr-gm");
    if (gmBtn) {
      gmBtn.textContent = isGm ? "👑" : "🔒";
      gmBtn.classList.toggle("btn-gold", isGm);
      gmBtn.classList.toggle("btn-wax", !isGm);
      gmBtn.title = isGm ? "Abrir Hub do Mestre" : "Desbloquear Modo Mestre (PIN)";
    }

    const gmQuickLockBtn = global.document.getElementById("btn-hdr-gm-lock");
    if (gmQuickLockBtn) {
      gmQuickLockBtn.classList.toggle("hidden", !isGm);
    }

    applyVisualPreferences();
    applyProgressiveBloom();
  }

  function quickLockGm() {
    const st = getStore();
    if (!st || !(typeof st.isGmUnlocked === "function" && st.isGmUnlocked())) return false;
    if (typeof st.lockGm === "function") st.lockGm();
    playSfx("lock");
    if (isDialogOpen()) closeDialog();
    if (uiState.activeView === "view-mestre") switchView("view-home");
    else renderAll();
    toast("🔒 Hub do Mestre trancado com PIN (Modo Jogador ativo).");
    return true;
  }

  /* --------------------------------------------------------------------------
     11. MODAIS RÁPIDOS DO CABEÇALHO (OMNIBOX, DADOS, DANO, AÇÕES, MOEDAS, GM)
     -------------------------------------------------------------------------- */
  function openOmnibox(initialQuery, initialCategory) {
    const sr = getSearch();
    if (sr && typeof sr.openOmnibox === "function") {
      sr.openOmnibox(initialQuery, initialCategory);
      return true;
    }
    toast("⚠️ Motor de Busca Global não carregado.");
    return false;
  }

  function openDiceDrawer() {
    const dice = getDice();
    if (dice && typeof dice.toggleDrawer === "function") {
      dice.toggleDrawer();
      return true;
    }
    toast("⚠️ Central de Rolagens 5.5e não carregada.");
    return false;
  }

  function openDamageCalculator(profOverride, opts) {
    const dmgApi = getDamage();
    const st = getStore();
    const prof = profOverride || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (dmgApi && typeof dmgApi.openDamageCalculatorModal === "function") {
      dmgApi.openDamageCalculatorModal(prof, opts);
      return true;
    }
    toast("⚠️ Calculadora de Dano não carregada.");
    return false;
  }

  function openActions2024Modal(initialGroup) {
    const gl = getGlossary();
    if (gl && typeof gl.openActions2024Modal === "function") {
      gl.openActions2024Modal(initialGroup);
      return true;
    }
    if (gl && typeof gl.openGlossaryModal === "function") {
      gl.openGlossaryModal("");
      return true;
    }
    return false;
  }

  function openGoldModal() {
    const st = getStore();
    const econ = getEconomy();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (!prof) { toast("⚠️ Selecione ou crie um personagem primeiro."); return; }

    const cur = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, (prof.inventory && prof.inventory.currencies) || {});
    const totalPo = getProfileTotalGoldPo(prof);

    const body = openDialog("💰 Bolsa das 5 Moedas (PC / PP / PE / PO / PL)", `
      <div class="no-glossary">
        <div class="box-header">
          <span>Saldo consolidado: <strong>${fmtPo(totalPo)}</strong></span>
          <span class="badge badge-ink">50 moedas = 0,5 kg</span>
        </div>
        <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));">
          <label for="gold-inp-pc">Cobre (PC)<input type="number" id="gold-inp-pc" name="currencyPc" min="0" value="${cur.pc}"></label>
          <label for="gold-inp-pp">Prata (PP)<input type="number" id="gold-inp-pp" name="currencyPp" min="0" value="${cur.pp}"></label>
          <label for="gold-inp-pe">Electro (PE)<input type="number" id="gold-inp-pe" name="currencyPe" min="0" value="${cur.pe}"></label>
          <label for="gold-inp-po">Ouro (PO)<input type="number" id="gold-inp-po" name="currencyPo" min="0" value="${cur.po}"></label>
          <label for="gold-inp-pl">Platina (PL)<input type="number" id="gold-inp-pl" name="currencyPl" min="0" value="${cur.pl}"></label>
        </div>
        <div class="inline-controls wrap" style="margin-top:0.75rem; justify-content:space-between;">
          <div class="inline-controls wrap">
            <button type="button" id="btn-gold-add-10" class="btn btn-emerald btn-sm">+10 po</button>
            <button type="button" id="btn-gold-add-100" class="btn btn-emerald btn-sm">+100 po</button>
            <button type="button" id="btn-gold-sub-10" class="btn btn-ink btn-sm">−10 po</button>
            <button type="button" id="btn-gold-compact" class="btn btn-ink btn-sm">🗜️ Compactar</button>
          </div>
          <button type="button" id="btn-gold-save" class="btn btn-gold">💾 Salvar Moedas</button>
        </div>
      </div>
    `, "modal-md");
    if (!body) return;

    const readInputs = () => ({
      pc: Math.max(0, parseInt(body.querySelector("#gold-inp-pc").value, 10) || 0),
      pp: Math.max(0, parseInt(body.querySelector("#gold-inp-pp").value, 10) || 0),
      pe: Math.max(0, parseInt(body.querySelector("#gold-inp-pe").value, 10) || 0),
      po: Math.max(0, parseInt(body.querySelector("#gold-inp-po").value, 10) || 0),
      pl: Math.max(0, parseInt(body.querySelector("#gold-inp-pl").value, 10) || 0)
    });

    body.querySelector("#btn-gold-add-10").onclick = () => { const el = body.querySelector("#gold-inp-po"); el.value = (parseInt(el.value, 10) || 0) + 10; };
    body.querySelector("#btn-gold-add-100").onclick = () => { const el = body.querySelector("#gold-inp-po"); el.value = (parseInt(el.value, 10) || 0) + 100; };
    body.querySelector("#btn-gold-sub-10").onclick = () => { const el = body.querySelector("#gold-inp-po"); el.value = Math.max(0, (parseInt(el.value, 10) || 0) - 10); };
    body.querySelector("#btn-gold-compact").onclick = () => {
      prof.inventory.currencies = readInputs();
      if (econ && typeof econ.compactCurrencies === "function") {
        const r = econ.compactCurrencies(prof);
        playSfx("coin");
        openGoldModal();
        toast(`🗜️ ${esc(r.message || "Moedas compactadas!")}`);
      }
    };
    body.querySelector("#btn-gold-save").onclick = () => {
      if (!prof.inventory) prof.inventory = { currencies: {}, items: [], containers: [], herbs: {}, orbs: {} };
      prof.inventory.currencies = readInputs();
      st.save("economy:manual-edit");
      st.emit("economy:changed", { profileId: prof.id });
      playSfx("coin");
      closeDialog();
      renderAll();
      toast(`💰 Bolsa atualizada: <strong>${fmtPo(getProfileTotalGoldPo(prof))}</strong>.`);
    };
  }

  function openTimeModal() {
    const timeApi = getTime();
    if (timeApi && typeof timeApi.openTempoModal === "function") { timeApi.openTempoModal(); return; }

    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    const clock = (timeApi && typeof timeApi.getFormattedClock === "function") ? timeApi.getFormattedClock() : "Dia 1 • 08:00";

    const body = openDialog("⏳ Relógio da Campanha & Descansos", `
      <div class="no-glossary">
        <div class="box-header">
          <strong>🕒 Agora: ${esc(clock)}</strong>
          <span class="badge badge-gold">Integrado a Encomendas &amp; Validade 24h</span>
        </div>
        <div class="inline-controls wrap" style="margin-bottom:0.65rem;">
          <button type="button" id="btn-tm-1h" class="btn btn-ink btn-sm">+1 Hora</button>
          <button type="button" id="btn-tm-4h" class="btn btn-ink btn-sm">+4 Horas</button>
          <button type="button" id="btn-tm-8h" class="btn btn-ink btn-sm">+8 Horas</button>
          <button type="button" id="btn-tm-24h" class="btn btn-ink btn-sm">+1 Dia (24h)</button>
        </div>
        <div class="field-pair">
          <button type="button" id="btn-tm-short" class="btn btn-emerald" ${!prof ? "disabled" : ""}>⛺ Descanso Curto (1h)</button>
          <button type="button" id="btn-tm-long" class="btn btn-gold" ${!prof ? "disabled" : ""}>🌙 Descanso Longo (8h)</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    const adv = (hrs) => {
      if (timeApi && typeof timeApi.advanceHours === "function") timeApi.advanceHours(hrs, { reason: "shell:clock" });
      playSfx("click");
      closeDialog();
      renderAll();
      toast(`⏳ Tempo avançado em <strong>+${hrs}h</strong>.`);
    };
    body.querySelector("#btn-tm-1h").onclick = () => adv(1);
    body.querySelector("#btn-tm-4h").onclick = () => adv(4);
    body.querySelector("#btn-tm-8h").onclick = () => adv(8);
    body.querySelector("#btn-tm-24h").onclick = () => adv(24);
    body.querySelector("#btn-tm-short").onclick = () => {
      if (timeApi && typeof timeApi.performShortRest === "function") timeApi.performShortRest(prof);
      else adv(1);
      playSfx("heal");
      closeDialog();
      renderAll();
      toast("⛺ <strong>Descanso Curto (1h)</strong> concluído!");
    };
    body.querySelector("#btn-tm-long").onclick = () => {
      if (timeApi && typeof timeApi.performLongRest === "function") timeApi.performLongRest(prof);
      else adv(8);
      playSfx("heal");
      closeDialog();
      renderAll();
      toast("🌙 <strong>Descanso Longo (8h)</strong> concluído!");
    };
  }

  function openGmPinModal() {
    const st = getStore();
    if (!st) return;

    if (typeof st.isGmUnlocked === "function" && st.isGmUnlocked()) {
      quickLockGm();
      return;
    }

    const body = openDialog("👑 Acesso ao Modo Mestre", `
      <div class="no-glossary">
        <p class="muted-note">Informe o PIN do Mestre para destravar o Hub do Mestre, Bestiário completo, Tesouros, 150 Títulos e controles da campanha (padrão inicial: <strong>1234</strong>).</p>
        <div class="inline-controls" style="margin-top:0.55rem;">
          <label for="gm-pin-input" class="inline-field" style="flex:1;">
            PIN:
            <input type="password" id="gm-pin-input" name="gmPinCode" placeholder="Digite o PIN..." autocomplete="off" style="flex:1;">
          </label>
          <button type="button" id="btn-gm-pin-submit" class="btn btn-gold">🔓 Desbloquear</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    const inp = body.querySelector("#gm-pin-input");
    const submit = () => {
      const code = (inp.value || "").trim();
      const res = typeof st.unlockGm === "function" ? st.unlockGm(code) : (code === "1234");
      const ok = typeof res === "boolean" ? res : Boolean(res && res.ok);
      if (!ok) {
        playSfx("jam");
        toast(`⚠️ ${esc((res && res.reason) || "PIN incorreto.")}`);
        return;
      }
      playSfx("unlock");
      closeDialog();
      renderAll();
      toast("👑 <strong>Modo Mestre desbloqueado!</strong> Use <strong>🔒 Trancar</strong> no topo para travar em 1 clique.");
    };
    body.querySelector("#btn-gm-pin-submit").onclick = submit;
    inp.onkeydown = (e) => { if (e.key === "Enter") submit(); };
    global.setTimeout(() => inp.focus(), 40);
  }

  /* --------------------------------------------------------------------------
     12. CAPÍTULO 0 — PERFIS & BACKUP / COMPARTILHAMENTO ANDROID
     -------------------------------------------------------------------------- */
  function renderHomeView() {
    const st = getStore();
    const grid = global.document.getElementById("home-profiles-grid");
    const countBadge = global.document.getElementById("home-profile-count");
    const titleEl = global.document.getElementById("home-title");
    if (titleEl) titleEl.textContent = `📖 ${getVersionInfo().label}`;
    if (!grid || !st) return;

    const list = typeof st.getProfiles === "function" ? st.getProfiles() : [];
    const active = typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (countBadge) countBadge.textContent = `${list.length} ${list.length === 1 ? "perfil" : "perfis"}`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="parchment-box" style="grid-column:1/-1; text-align:center;">
          <h3>Nenhum personagem salvo ainda</h3>
          <p class="muted-note">Clique em <strong>✨ Criar Novo Personagem</strong> acima ou importe um backup <code>.json</code> para começar sua jornada.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const isAct = active && active.id === p.id;
      const v = computeQuickVitals(p);
      const tier = getBookTierSafe(p);
      const xpProg = getXpProgressSafe(p);
      return `
        <article class="profile-card ${isAct ? "active-profile" : ""}">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>${esc(tier.icon)} ${esc((p.character && p.character.name) || "Sem Nome")}</strong>
            <div class="inline-controls">
              ${xpProg && xpProg.canLevelUp ? `<span class="badge badge-gold">✨ Nv.${xpProg.nextLevel}!</span>` : ""}
              ${isAct ? `<span class="badge badge-wax">Ativo</span>` : `<span class="badge badge-ink">Salvo</span>`}
            </div>
          </div>
          <div class="muted-note">${esc(getProfileSpeciesName(p))} • ${esc(getProfileClassSummary(p))}</div>
          <div class="muted-note" style="font-size:0.75rem; margin-top:0.12rem;">${esc(tier.name)}</div>
          <div class="tag-list" style="margin-top:0.35rem;">
            <span class="tag-chip">❤️ ${v.hpCur}/${v.hpMax}</span>
            <span class="tag-chip">🛡️ CA ${v.ac}</span>
            <span class="tag-chip">🧭 ${v.speedM} m</span>
            <span class="tag-chip">💰 ${fmtPo(getProfileTotalGoldPo(p))}</span>
          </div>
          <div class="inline-controls wrap" style="margin-top:0.45rem; justify-content:space-between;">
            <button type="button" class="btn btn-wax btn-sm" data-open-profile="${esc(p.id)}">📜 Abrir Livro</button>
            <div class="inline-controls">
              <button type="button" class="btn btn-ink btn-sm" data-share-profile="${esc(p.id)}" title="Compartilhar ficha (.json)">📤</button>
              <button type="button" class="btn btn-ink btn-sm" data-dup-profile="${esc(p.id)}" title="Duplicar perfil">📄</button>
              <button type="button" class="btn btn-ink btn-sm" data-del-profile="${esc(p.id)}" title="Excluir perfil">🗑️</button>
            </div>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-profile]").forEach((btn) => {
      btn.onclick = () => { st.switchProfile(btn.dataset.openProfile); playSfx("page"); switchView("view-ficha"); };
    });
    grid.querySelectorAll("[data-share-profile]").forEach((btn) => {
      btn.onclick = () => shareOrExportBackup(btn.dataset.shareProfile);
    });
    grid.querySelectorAll("[data-dup-profile]").forEach((btn) => {
      btn.onclick = () => { st.duplicateProfile(btn.dataset.dupProfile); playSfx("click"); renderHomeView(); toast("📄 Perfil duplicado com sucesso!"); };
    });
    grid.querySelectorAll("[data-del-profile]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.delProfile;
        const target = list.find((x) => x.id === pid);
        const body = openDialog("🗑️ Excluir Personagem", `
          <div class="no-glossary">
            <p>Deseja remover permanentemente <strong>${esc((target && target.character && target.character.name) || "este perfil")}</strong> deste dispositivo?</p>
            <p class="muted-note">Dica: exporte um Backup (.json) antes se quiser guardar uma cópia.</p>
            <div class="inline-controls" style="justify-content:flex-end; margin-top:0.75rem;">
              <button type="button" id="btn-del-cancel" class="btn btn-ink btn-sm">Cancelar</button>
              <button type="button" id="btn-del-confirm" class="btn btn-wax btn-sm">🗑️ Confirmar Exclusão</button>
            </div>
          </div>
        `, "modal-sm");
        if (!body) return;
        body.querySelector("#btn-del-cancel").onclick = closeDialog;
        body.querySelector("#btn-del-confirm").onclick = () => {
          st.deleteProfile(pid);
          playSfx("click");
          closeDialog();
          renderAll();
          toast("🗑️ Personagem removido.");
        };
      };
    });
  }

  async function shareOrExportBackup(singleProfileId) {
    const st = getStore();
    if (!st) return;

    const isSingle = Boolean(singleProfileId);
    const payload = isSingle ? st.exportProfile(singleProfileId) : st.exportFullBackup();
    if (!payload) { toast("⚠️ Nada para exportar."); return; }

    const dateTag = new Date().toISOString().slice(0, 10);
    const vSlug = getVersionSlug();
    const vShort = getVersionShort();
    const safeName = isSingle
      ? norm(payload.profile && payload.profile.character && payload.profile.character.name).replace(/[^a-z0-9]+/g, "-") || "heroi"
      : "completo";
    const filename = `livro-da-alma-${vSlug}-${safeName}-${dateTag}.json`;
    const jsonStr = JSON.stringify(payload, null, 2);

    if (global.navigator && typeof global.navigator.share === "function" && typeof global.File === "function") {
      try {
        const file = new global.File([jsonStr], filename, { type: "application/json" });
        if (!global.navigator.canShare || global.navigator.canShare({ files: [file] })) {
          await global.navigator.share({
            title: isSingle ? `Ficha — ${payload.profile.character.name}` : `Backup Livro da Alma ${vShort}`,
            text: "Backup da ficha do Livro da Alma (D&D 5.5e).",
            files: [file]
          });
          playSfx("coin");
          toast("📤 Backup compartilhado!");
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = global.URL.createObjectURL(blob);
    const a = global.document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    global.URL.revokeObjectURL(url);
    playSfx("coin");
    toast(`📤 Backup <strong>${esc(filename)}</strong> salvo!`);
  }

  function handleImportBackupFile(file) {
    const st = getStore();
    if (!file || !st) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        const res = st.importFullBackup(data);
        if (res && res.ok === false) throw new Error(res.reason || "Formato inválido.");
        playSfx("unlock");
        renderAll();
        toast(res && res.autoBackupId
          ? "📥 Backup importado! Um <strong>auto-backup de segurança</strong> do estado anterior foi salvo nas Configurações."
          : "📥 Backup importado e sincronizado com sucesso!");
      } catch (err) {
        playSfx("jam");
        toast(`⚠️ Erro ao importar JSON: ${esc(err.message)}`);
      }
    };
    reader.readAsText(file);
  }

  /* --------------------------------------------------------------------------
     13. NAVEGAÇÃO ENTRE VISÕES & SUB-ABAS
     -------------------------------------------------------------------------- */
  function renderActiveView() {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    const viewEl = global.document.getElementById(uiState.activeView);

    if (uiState.activeView === "view-home") {
      renderHomeView();
    } else if (uiState.activeView === "view-wizard") {
      if (global.LIVRO_ALMA_WIZARD && typeof global.LIVRO_ALMA_WIZARD.render === "function") global.LIVRO_ALMA_WIZARD.render();
    } else if (uiState.activeView === "view-ficha") {
      renderFichaSubpanel(prof);
    } else if (uiState.activeView === "view-arsenal") {
      renderArsenalSubpanel(prof);
    } else if (uiState.activeView === "view-oficina") {
      if (global.LIVRO_ALMA_OFICINA_UI && typeof global.LIVRO_ALMA_OFICINA_UI.render === "function") global.LIVRO_ALMA_OFICINA_UI.render(prof);
    } else if (uiState.activeView === "view-arena") {
      if (global.LIVRO_ALMA_ARENA && typeof global.LIVRO_ALMA_ARENA.render === "function") global.LIVRO_ALMA_ARENA.render(prof);
    } else if (uiState.activeView === "view-codex") {
      if (global.LIVRO_ALMA_CODEX_UI && typeof global.LIVRO_ALMA_CODEX_UI.render === "function") global.LIVRO_ALMA_CODEX_UI.render(prof);
    } else if (uiState.activeView === "view-mestre") {
      if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.render === "function") global.LIVRO_ALMA_MESTRE_HUB.render(prof);
    }

    syncMobileBottomNav();
    if (viewEl) enhanceGlossary(viewEl);
  }

  function renderFichaSubpanel(prof) {
    const sub = uiState.activeFichaSub;
    const container = global.document.getElementById(sub);
    if (!container) return;

    if (!prof) {
      container.innerHTML = `
        <div class="parchment-box" style="text-align:center;">
          <h3>Nenhum Personagem Selecionado</h3>
          <p class="muted-note">Crie ou abra um personagem no <strong>📖 Capítulo 0</strong> para acessar sua ficha completa.</p>
          <button type="button" id="btn-empty-goto-home" class="btn btn-wax btn-sm" style="margin-top:0.5rem;">📖 Ir para o Capítulo 0</button>
        </div>`;
      const b = container.querySelector("#btn-empty-goto-home");
      if (b) b.onclick = () => switchView("view-home");
      return;
    }

    if (sub === "sub-ficha-status" && global.LIVRO_ALMA_STATUS) global.LIVRO_ALMA_STATUS.render(prof, container);
    else if (sub === "sub-ficha-grimorio" && global.LIVRO_ALMA_GRIMORIO) global.LIVRO_ALMA_GRIMORIO.render(prof, container);
    else if (sub === "sub-ficha-companheiros" && global.LIVRO_ALMA_COMPANHEIROS) global.LIVRO_ALMA_COMPANHEIROS.render(prof, container);
    else if (sub === "sub-ficha-inventario" && global.LIVRO_ALMA_INVENTARIO) global.LIVRO_ALMA_INVENTARIO.render(prof, container);
    else if (sub === "sub-ficha-jornada" && global.LIVRO_ALMA_JORNADA) global.LIVRO_ALMA_JORNADA.render(prof, container);
    else if (sub === "sub-ficha-cronica" && global.LIVRO_ALMA_CRONICA) global.LIVRO_ALMA_CRONICA.render(prof, container);
  }

  function renderArsenalSubpanel(prof) {
    if (uiState.activeArsenalSub === "sub-arsenal-forja") {
      if (global.LIVRO_ALMA_RELIQUIAS_UI && typeof global.LIVRO_ALMA_RELIQUIAS_UI.render === "function") {
        global.LIVRO_ALMA_RELIQUIAS_UI.render(prof);
      }
    } else if (global.LIVRO_ALMA_BANCADAS_UI && typeof global.LIVRO_ALMA_BANCADAS_UI.render === "function") {
      global.LIVRO_ALMA_BANCADAS_UI.render(prof);
    }
  }

  function switchView(viewId) {
    const st = getStore();
    if (viewId === "view-mestre" && !(st && st.isGmUnlocked && st.isGmUnlocked())) {
      openGmPinModal();
      return;
    }

    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (prof && st && typeof st.markBadgeSeen === "function") st.markBadgeSeen(prof, `tab:${viewId}`);

    uiState.activeView = viewId;
    global.document.querySelectorAll(".app-view").forEach((sec) => sec.classList.toggle("active", sec.id === viewId));
    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewId));

    renderHeaderAndChrome();
    renderActiveView();
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchFichaSub(subId) {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (prof && st && typeof st.markBadgeSeen === "function") st.markBadgeSeen(prof, `sub:${subId}`);

    uiState.activeFichaSub = subId;
    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => btn.classList.toggle("active", btn.dataset.fichaSub === subId));
    global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((pan) => pan.classList.toggle("active", pan.id === subId));
    playSfx("page");
    renderHeaderAndChrome();
    renderActiveView();
  }

  function switchArsenalSub(subId) {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (prof && st && typeof st.markBadgeSeen === "function") st.markBadgeSeen(prof, `sub:${subId}`);

    uiState.activeArsenalSub = subId;
    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => btn.classList.toggle("active", btn.dataset.arsenalSub === subId));
    global.document.querySelectorAll("#view-arsenal .char-subpanel").forEach((pan) => pan.classList.toggle("active", pan.id === subId));
    playSfx("page");
    renderHeaderAndChrome();
    renderActiveView();
  }

  function renderAll() {
    renderHeaderAndChrome();
    renderActiveView();
    flushPendingUnlockModals();
  }

  /* --------------------------------------------------------------------------
     14. BINDING DE EVENTOS ESTÁTICOS, RESIZE MOBILE & BOOTSTRAP
     -------------------------------------------------------------------------- */
  function bindEvents() {
    const byId = (id) => global.document.getElementById(id);

    if (byId("btn-brand-home")) byId("btn-brand-home").onclick = () => switchView("view-home");
    if (byId("btn-hdr-search")) byId("btn-hdr-search").onclick = () => openOmnibox();
    if (byId("btn-hdr-dice")) byId("btn-hdr-dice").onclick = () => openDiceDrawer();
    if (byId("btn-hdr-actions24")) byId("btn-hdr-actions24").onclick = () => openActions2024Modal();
    if (byId("btn-hdr-gold")) byId("btn-hdr-gold").onclick = openGoldModal;
    if (byId("btn-hdr-time")) byId("btn-hdr-time").onclick = openTimeModal;
    if (byId("btn-hdr-theme")) byId("btn-hdr-theme").onclick = cycleThemeMode;
    if (byId("btn-hdr-contrast")) byId("btn-hdr-contrast").onclick = toggleHighContrast;
    if (byId("btn-hdr-settings")) byId("btn-hdr-settings").onclick = openSettingsModal;

    if (byId("btn-hdr-gm")) {
      byId("btn-hdr-gm").onclick = () => {
        const st = getStore();
        if (st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked()) {
          playSfx("click");
          switchView("view-mestre");
        } else {
          openGmPinModal();
        }
      };
    }

    if (byId("btn-hdr-gm-lock")) {
      byId("btn-hdr-gm-lock").onclick = () => quickLockGm();
    }

    if (byId("btn-pwa-reload")) {
      byId("btn-pwa-reload").onclick = () => applyPwaUpdate(false);
    }
    if (byId("btn-pwa-dismiss")) {
      byId("btn-pwa-dismiss").onclick = () => hidePwaUpdateBanner(true);
    }

    // Barra de Navegação Inferior Mobile (Zona do Polegar)
    global.document.querySelectorAll("#mobile-bottom-nav .mbn-btn[data-mbn]").forEach((btn) => {
      btn.onclick = () => {
        const slot = btn.dataset.mbn;
        const st = getStore();
        const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
        playSfx("click");

        if (slot === "ficha") {
          if (!prof) { switchView("view-home"); return; }
          if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.setCombatCompactMode === "function") {
            global.LIVRO_ALMA_STATUS.setCombatCompactMode(false, { silent: true });
          }
          uiState.activeFichaSub = "sub-ficha-status";
          global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-status"));
          global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-status"));
          switchView("view-ficha");
          return;
        }

        if (slot === "combate") {
          if (!prof) { switchView("view-home"); toast("⚠️ Abra ou crie um personagem para entrar no Modo Combate."); return; }
          if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.setCombatCompactMode === "function") {
            global.LIVRO_ALMA_STATUS.setCombatCompactMode(true, { silent: true });
          }
          uiState.activeFichaSub = "sub-ficha-status";
          global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-status"));
          global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-status"));
          switchView("view-ficha");
          return;
        }

        if (slot === "magias") {
          const third = getMobileThirdSlotTarget();
          if (third.kind === "grimorio") {
            uiState.activeFichaSub = "sub-ficha-grimorio";
            global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-grimorio"));
            global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-grimorio"));
            switchView("view-ficha");
          } else if (third.kind === "arsenal") {
            switchView("view-arsenal");
          } else if (third.kind === "inventario") {
            uiState.activeFichaSub = "sub-ficha-inventario";
            global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-inventario"));
            global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-inventario"));
            switchView("view-ficha");
          } else {
            switchView("view-home");
          }
          return;
        }

        if (slot === "busca") {
          openOmnibox();
          return;
        }

        if (slot === "mais") {
          openMobileMoreSheet();
        }
      };
    });

    const audioBtn = byId("btn-hdr-audio");
    if (audioBtn) {
      audioBtn.onclick = () => {
        const audio = getAudio();
        if (audio && typeof audio.toggleMute === "function") {
          const mutedNow = audio.toggleMute();
          toast(mutedNow ? "🔇 Som silenciado." : "🔊 Efeitos sonoros ativados.");
        }
      };
      audioBtn.oncontextmenu = (e) => {
        e.preventDefault();
        const audio = getAudio();
        if (audio && typeof audio.openModal === "function") audio.openModal();
      };
    }

    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => {
      tab.onclick = () => { playSfx("click"); switchView(tab.dataset.view); };
    });
    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => {
      btn.onclick = () => switchFichaSub(btn.dataset.fichaSub);
    });
    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => {
      btn.onclick = () => switchArsenalSub(btn.dataset.arsenalSub);
    });

    if (byId("btn-home-new-hero")) {
      byId("btn-home-new-hero").onclick = () => {
        if (global.LIVRO_ALMA_WIZARD && typeof global.LIVRO_ALMA_WIZARD.startNew === "function") global.LIVRO_ALMA_WIZARD.startNew();
        switchView("view-wizard");
      };
    }
    if (byId("btn-wizard-cancel")) byId("btn-wizard-cancel").onclick = () => switchView("view-home");
    if (byId("btn-home-export-json")) byId("btn-home-export-json").onclick = () => shareOrExportBackup(null);
    if (byId("btn-home-import-json") && byId("input-home-import-json")) {
      byId("btn-home-import-json").onclick = () => byId("input-home-import-json").click();
      byId("input-home-import-json").onchange = (e) => {
        if (e.target.files && e.target.files[0]) handleImportBackupFile(e.target.files[0]);
        e.target.value = "";
      };
    }

    if (byId("btn-app-modal-close")) byId("btn-app-modal-close").onclick = closeDialog;
    if (byId("app-modal-backdrop")) {
      byId("app-modal-backdrop").onclick = (e) => { if (e.target === byId("app-modal-backdrop")) closeDialog(); };
    }
    global.document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isDialogOpen()) closeDialog();
    });

    global.addEventListener("resize", () => {
      if (getLayoutMode() !== "auto") return;
      if (resizeTimer) global.clearTimeout(resizeTimer);
      resizeTimer = global.setTimeout(() => applyLayoutPreferences(), 90);
    });
  }

  function registerSubmodules() {
    const modules = [
      global.LIVRO_ALMA_WIZARD,
      global.LIVRO_ALMA_RELIQUIAS_UI,
      global.LIVRO_ALMA_BANCADAS_UI,
      global.LIVRO_ALMA_OFICINA_UI,
      global.LIVRO_ALMA_ARENA,
      global.LIVRO_ALMA_CODEX_UI,
      global.LIVRO_ALMA_MESTRE_HUB
    ];
    modules.forEach((mod) => {
      if (mod && typeof mod.init === "function") {
        try { mod.init(API); } catch (err) { console.error("Erro ao inicializar módulo UI:", err); }
      }
    });
  }

  function boot() {
    if (uiState.booted) return;
    uiState.booted = true;
    loadPrefs();
    applyLayoutPreferences();
    injectLivingBookStyles();
    ensureHeaderDynamicButtons();

    const st = getStore();
    if (st && typeof st.on === "function") {
      [
        "vitals:updated", "vitals:recalc", "economy:changed", "time:changed",
        "gm:changed", "titles:changed", "spells:changed", "inventory:changed",
        "xp:changed", "bloom:badge-changed", "relic:updated"
      ].forEach((ev) => {
        st.on(ev, () => renderHeaderAndChrome());
      });

      st.on("ui:prefs-changed", (ev) => {
        if (ev && ev.key === "combatCompactMode") syncMobileBottomNav();
      });

      st.on("store:ready", () => { renderAll(); });
      st.on("profile:switched", () => { renderAll(); });
      st.on("store:restored", () => { renderAll(); });

      st.on("ascension:ready", (ev) => {
        renderHeaderAndChrome();
        playSfx("xp_ready");
        if (ev) {
          toast(`✨ <strong>Ascensão disponível!</strong> Toque em <strong>✨ Ascender Nv.${ev.nextLevel}</strong> no topo quando estiver pronto.`, 5000);
        }
      });

      st.on("bloom:unlocked", () => {
        renderHeaderAndChrome();
        flushPendingUnlockModals();
      });

      st.on("ui:toast", (ev) => {
        if (ev && ev.html) toast(ev.html);
      });
    }

    if (st && typeof st.init === "function") st.init();

    const gl = getGlossary();
    if (gl && typeof gl.init === "function") gl.init(API);

    const sr = getSearch();
    if (sr && typeof sr.init === "function") sr.init(API);

    const dice = getDice();
    if (dice && typeof dice.init === "function") dice.init(API);

    bindEvents();
    registerSubmodules();
    renderAll();
    registerServiceWorker();
  }

  /* --------------------------------------------------------------------------
     15. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SHELL` v6.0)
     -------------------------------------------------------------------------- */
  const API = {
    getVersionInfo,
    getVersionShort,
    getActiveView: () => uiState.activeView,
    getActiveFichaSub: () => uiState.activeFichaSub,
    getActiveArsenalSub: () => uiState.activeArsenalSub,
    getTreeLayout,
    setTreeLayout,
    isSvgExperience,
    getLayoutMode,
    getResolvedLayout,
    setLayoutMode,
    getMobileDensity,
    setMobileDensity,
    openMobileMoreSheet,
    switchView,
    switchFichaSub,
    switchArsenalSub,
    renderAll,
    renderHeaderAndChrome,
    renderHomeView,
    applyProgressiveBloom,
    openAscensionModal,
    openSettingsModal,
    openOmnibox,
    openDiceDrawer,
    openDamageCalculator,
    openActions2024Modal,
    quickLockGm,
    checkPwaUpdates,
    applyPwaUpdate,
    querySwVersion,
    shareOrExportBackup,
    exportBackupJson: () => shareOrExportBackup(null),
    openDialog,
    closeDialog,
    openGoldModal,
    openTimeModal,
    openGmPinModal,
    toast,
    enhanceGlossary,
    getProfileClassSummary,
    getProfileSpeciesName,
    getProfileTotalGoldPo,
    fmtPo,
    esc,
    playSfx
  };

  global.LIVRO_ALMA_SHELL = API;
  global.LIVRO_ALMA_CONFIG = { open: openSettingsModal };

  if (global.document.readyState === "loading") {
    global.document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
