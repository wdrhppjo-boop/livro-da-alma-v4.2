/* ============================================================================
   LIVRO DA ALMA v8.2.0 — LOTE 2, ENTREGA 2.2b: CASCA DUAL-UX EDITORIAL
   SIDEBAR EM COURO, FAIXA ILUSTRADA, ÍCONES SVG AUTORAIS & MOBILE LIMPO
   Arquivo: js/ui/shell.js
   Exportação Global: window.LIVRO_ALMA_SHELL
   ============================================================================ */

(function (global) {
  "use strict";

  const SHELL_VERSION = "8.4.0";
  const SHELL_SHORT_VERSION = "v8.4";

  const PREFS_KEY = "livro_alma_v43_ui_prefs";
  const LEGACY_PREFS_KEY = "livro_alma_v42_ui_prefs";
  const ACC_STATE_KEY = "livro_alma_v9_acc_state";
  const MOBILE_AUTO_BREAKPOINT = 699;
  const TABLET_COLLAPSE_MAX = 1080;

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
    { key: "allowMulticlass",        defaultVal: true,  label: "Permitir Multiclasse" },
    { key: "highLoot",               defaultVal: true,  label: "High Loot (Relíquias sem +1 Atrib. em II/IV)" },
    { key: "optCriticosBrutais",     defaultVal: true,  label: "Críticos Brutais (Tabelas Informativas d100)" },
    { key: "optCondicoesHumanoides", defaultVal: true,  label: "Condições Expandidas de Combate" },
    { key: "optRegra50",             defaultVal: false, label: "Regra dos 50% (Ensanguentado → Vulnerável)" },
    { key: "optAtaqueRaspao",        defaultVal: true,  label: "Ataque de Raspão (igualar CA = ½ dano)" },
    { key: "optPesoMoedas",          defaultVal: true,  label: "Peso Físico das Moedas (100 moedas = 1 kg)" }
  ];

  const HERO_CLASS_ROLE_HINTS = {
    barbaro:     "barbaro berserker",
    bardo:       "bardo menestrel",
    bruxo:       "bruxo ocultista",
    clerigo:     "clerigo sacerdote",
    druida:      "druida xama",
    feiticeiro:  "feiticeiro mago",
    guerreiro:   "cavaleiro guarda soldado",
    ladino:      "ladino assassino",
    mago:        "mago arquimago",
    monge:       "monge asceta",
    paladino:    "paladino cavaleiro",
    patrulheiro: "patrulheiro arqueiro",
    artifice:    "artifice alquimista",
    martir:      "sacerdote clerigo",
    xama:        "xama druida",
    shinobi:     "shinobi assassino",
    curandeiro:  "curandeiro sacerdote",
    cozinheiro:  "alquimista mercador",
    lutador:     "gladiador barbaro"
  };

  const THEME_MODES = ["parchment", "night-vellum", "ivory-royal", "class-light", "class-dark"];
  const BOOK_TIER_ROMAN = ["I", "I", "II", "III", "IV"];
  const PROGRESSIVE_CHAPTERS = [
    { key: "grimorio",     label: "Grimório de Magias" },
    { key: "companheiros", label: "Companheiros & Montarias" },
    { key: "arsenal",      label: "Arsenal, Relíquias & Bancadas" },
    { key: "jornada",      label: "Jornada & Ascensão" },
    { key: "cronica",      label: "Crônica & Diário" }
  ];

  const uiState = {
    activeView: "view-home",
    activeFichaSub: "sub-ficha-status",
    activeArsenalSub: "sub-arsenal-forja",
    themeMode: "parchment",   // parchment | night-vellum | ivory-royal | class-light | class-dark
    highContrast: false,
    layoutMode: "auto",       // "auto" | "desktop" | "mobile"
    mobileDensity: "normal",  // "compact" | "normal" | "large"
    sidebarCollapsed: false,
    sidebarToggledManually: false,
    chapterPrefs: { mode: "smart", hidden: {} },
    drawerOnClose: null,
    accStateCache: null,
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
     1. ACESSORES, ÍCONES SVG AUTORAIS, RETRATO UNIFICADO & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()         { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()       { return global.LIVRO_ALMA_ECONOMY || null; }
  function getPrereq()        { return global.LIVRO_ALMA_PREREQ || null; }
  function getTime()          { return global.LIVRO_ALMA_TIME || null; }
  function getAudio()         { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }
  function getQr()            { return global.LIVRO_ALMA_QR || null; }
  function getSearch()        { return global.LIVRO_ALMA_SEARCH || null; }
  function getDice()          { return global.LIVRO_ALMA_DICE || null; }
  function getClasses()       { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()       { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()         { return global.LIVRO_ALMA_TALENTOS || null; }
  function getGlossary()      { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getArtSuite()      { return global.LIVRO_ALMA_ART_SUITE || null; }
  function getArt()           { return global.LIVRO_ALMA_ART || null; }
  function getCreatureArt()   { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getEmblemArt()     { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getHeraldryArt()   { return global.LIVRO_ALMA_HERALDRY || null; }
  function getPortraitPhoto() { return global.LIVRO_ALMA_PORTRAIT_PHOTO || null; }

  function ico(name, size, tone) {
    const api = global.LIVRO_ALMA_ICONS;
    if (api && typeof api.get === "function") {
      return api.get(name, { size: size || 16, tone: tone || "current" });
    }
    return "";
  }

  function hydrateIcons(scope) {
    const api = global.LIVRO_ALMA_ICONS;
    if (api && typeof api.hydrate === "function") {
      api.hydrate(scope || global.document);
    }
  }

  function getArtSuiteReport(silent) {
    const suite = getArtSuite();
    if (suite && typeof suite.runDiagnostics === "function") {
      return suite.runDiagnostics({ silent: silent !== false });
    }
    const iApi = getArt();
    const cApi = getCreatureArt();
    const eApi = getEmblemArt();
    const itemStats = iApi && typeof iApi.getStats === "function" ? iApi.getStats() : null;
    const cStats = cApi && typeof cApi.getStats === "function" ? cApi.getStats() : null;
    const eStats = eApi && typeof eApi.getStats === "function" ? eApi.getStats() : null;
    const cCount = cStats ? (Number(cStats.archetypeCount) || 0) : 0;
    const packsLoaded = cStats && Array.isArray(cStats.packs) ? cStats.packs.length : 0;
    return {
      version: SHELL_VERSION,
      ok: Boolean(iApi && cApi && eApi && cCount >= 180),
      items: { loaded: Boolean(iApi), stats: itemStats },
      creatures: {
        loaded: Boolean(cApi),
        archetypeCount: cCount,
        expectedCount: 180,
        packsLoaded,
        expectedPacks: 8,
        missingPacks: [],
        cacheSize: cStats ? (Number(cStats.cacheSize) || 0) : 0
      },
      emblems: {
        loaded: Boolean(eApi),
        frameCount: eStats ? (Number(eStats.frameCount) || 0) : 0,
        divisionCount: eStats ? (Number(eStats.divisionCount) || 0) : 0,
        nativeChargeCount: eStats ? (Number(eStats.nativeChargeCount) || 0) : 0,
        creatureBridgeActive: Boolean(eStats && eStats.creatureBridgeActive),
        cacheSize: eStats ? (Number(eStats.cacheSize) || 0) : 0
      }
    };
  }

  function getVersionInfo() {
    const st = getStore();
    const schemaVersion = (st && st.SCHEMA_VERSION) || 9;
    return {
      version: SHELL_VERSION,
      short: SHELL_SHORT_VERSION,
      build: SHELL_VERSION,
      schemaVersion,
      label: "Livro da Alma",
      fullLabel: "Livro da Alma"
    };
  }

  function getVersionShort() {
    return getVersionInfo().short || SHELL_SHORT_VERSION;
  }

  function getVersionSlug() {
    return String(getVersionShort() || SHELL_SHORT_VERSION).toLowerCase().replace(/[^a-z0-9]+/g, "");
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

  function renderProceduralHeroThumb(prof, sizePx) {
    const cArt = getCreatureArt();
    if (!cArt || typeof cArt.renderThumbHtml !== "function" || !prof || !prof.character) return "";
    const ch = prof.character;
    const ws = ch.classState && ch.classState.activeWildShape;
    if (ws && ws.name) {
      return cArt.renderThumbHtml({
        id: ws.monsterId || `ws_${ws.name}`,
        name: ws.speciesName || ws.name,
        type: ws.type || "Besta",
        size: ws.size || "Médio",
        cr: ws.cr || "1/4",
        ac: Number(ws.ac) || 12,
        speed: ws.speed || "9 m"
      }, { size: sizePx || 64, round: true });
    }

    const spName = getProfileSpeciesName(prof);
    const spIdNorm = norm(ch.speciesId || spName);
    const primaryClass = (Array.isArray(ch.classes) && ch.classes[0]) || { classId: "guerreiro", level: 1 };
    const clsNorm = norm(primaryClass.classId);
    const roleHint = HERO_CLASS_ROLE_HINTS[clsNorm] || "guerreiro";
    const focus = ["auto", "species", "class"].includes(ch.portraitFocus) ? ch.portraitFocus : "auto";
    const isHumanLike = !spIdNorm || spIdNorm === "humano" || norm(spName) === "humano" || norm(spName) === "humana";

    let resolvedName = roleHint;
    let resolvedType = "humanoide";
    if (focus === "class") {
      resolvedName = roleHint;
    } else if (focus === "species" || !isHumanLike) {
      if (spIdNorm === "aasimar") { resolvedName = "anjo deva"; resolvedType = "celestial"; }
      else if (spIdNorm === "fada") { resolvedName = "pixie sprite"; resolvedType = "fada"; }
      else if (spIdNorm === "tortuga") { resolvedName = "tartaruga"; }
      else if (spIdNorm === "tritao") { resolvedName = "tritao"; }
      else if (spIdNorm === "laparlonj") { resolvedName = "lebre coelho"; }
      else if (spIdNorm === "morfos") { resolvedName = "lobisomem licantropo"; }
      else if (isHumanLike) { resolvedName = roleHint; }
      else { resolvedName = spName; }
    }

    const v = computeQuickVitals(prof);
    return cArt.renderThumbHtml({
      id: `hero_${prof.id || ch.name || "heroi"}_${focus}_${spIdNorm}_${clsNorm}`,
      name: resolvedName,
      tag: ch.subraceId || primaryClass.subclass || "",
      type: resolvedType,
      size: "Médio",
      cr: getTotalLevelSafe(prof),
      ac: Number(v.ac) || 12
    }, { size: sizePx || 64, round: true });
  }

  function renderHeroAvatarUnified(prof, opts) {
    const o = opts || {};
    const size = Math.max(32, parseInt(o.size, 10) || 84);
    const photoApi = getPortraitPhoto();
    const fallbackHtml = prof
      ? renderProceduralHeroThumb(prof, size)
      : `<span class="la-avatar-placeholder">${ico("book", Math.round(size * 0.45), "goldHi")}</span>`;
    const pidAttr = prof && prof.id ? ` data-la-photo-prof="${esc(prof.id)}"` : "";
    const actionAttr = `data-la-open-photo="1"${pidAttr}`;

    if (photoApi && typeof photoApi.renderHeroAvatarHtml === "function") {
      const wsActive = Boolean(o.respectWildShape && prof && prof.character && prof.character.classState && prof.character.classState.activeWildShape);
      if (!wsActive) {
        return photoApi.renderHeroAvatarHtml(prof, Object.assign({}, o, {
          size,
          fallbackHtml,
          actionAttr
        }));
      }
    }

    return `
      <div class="la-avatar-wrap" style="width:${size}px; height:${size}px;">
        <div class="la-avatar-ring"${o.clickableFrame ? ` ${actionAttr} role="button" tabindex="0"` : ""}>
          <div class="la-avatar-inner">${fallbackHtml}</div>
        </div>
      </div>`;
  }

  function renderHeroCrestHtml(prof, sizePx) {
    const size = Math.max(40, parseInt(sizePx, 10) || 68);
    const heraldry = getHeraldryArt();
    if (heraldry && typeof heraldry.renderThumbHtml === "function") {
      return heraldry.renderThumbHtml(prof, { size });
    }
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function") return "";
    if (!prof || !prof.character) {
      return emb.renderThumbHtml({ id: "crest_livro_alma_default", name: "Livro da Alma", kind: "reino", motto: "" }, { frame: "shield_heater", ribbon: false, size });
    }
    const ch = prof.character;
    return emb.renderThumbHtml({
      id: `crest_${prof.id || ch.name || "heroi"}`,
      name: ch.name || "Herói",
      kind: getProfileClassSummary(prof),
      subtitle: `${getProfileSpeciesName(prof)} ${ch.backgroundId || ""} ${ch.alignment || ""}`,
      motto: ""
    }, { frame: "shield_heater", ribbon: false, size });
  }


  function openHeroPhotoModal(profOverride) {
    const st = getStore();
    const photoApi = getPortraitPhoto();
    const prof = profOverride || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!prof) {
      toast("Abra ou crie um personagem no Capítulo 0 para importar uma foto.");
      return;
    }
    if (photoApi && typeof photoApi.openPhotoImportModal === "function") {
      photoApi.openPhotoImportModal(prof, { onChanged: () => renderAll() });
      return;
    }
    toast("Motor de importação de foto não carregado.");
  }

  function loadPrefs() {
    try {
      const raw = global.localStorage.getItem(PREFS_KEY) || global.localStorage.getItem(LEGACY_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (THEME_MODES.includes(parsed.themeMode)) {
            uiState.themeMode = parsed.themeMode;
          }
          if (["auto", "desktop", "mobile"].includes(parsed.layoutMode)) {
            uiState.layoutMode = parsed.layoutMode;
          }
          if (["compact", "normal", "large"].includes(parsed.mobileDensity)) {
            uiState.mobileDensity = parsed.mobileDensity;
          }
          uiState.highContrast = Boolean(parsed.highContrast);
          uiState.sidebarCollapsed = Boolean(parsed.sidebarCollapsed);
          uiState.sidebarToggledManually = Boolean(parsed.sidebarToggledManually);
          if (parsed.chapterPrefs && typeof parsed.chapterPrefs === "object") {
            const cm = ["smart", "all", "custom"].includes(parsed.chapterPrefs.mode) ? parsed.chapterPrefs.mode : "smart";
            const hid = (parsed.chapterPrefs.hidden && typeof parsed.chapterPrefs.hidden === "object") ? parsed.chapterPrefs.hidden : {};
            uiState.chapterPrefs = { mode: cm, hidden: Object.assign({}, hid) };
          }
        }
      }
    } catch (_) {}

    const st = getStore();
    if (st && typeof st.getUiPrefs === "function") {
      const sp = st.getUiPrefs() || {};
      if (THEME_MODES.includes(sp.themeMode) && uiState.themeMode === "parchment") {
        uiState.themeMode = sp.themeMode;
      }
      if (["auto", "desktop", "mobile"].includes(sp.layoutMode) && uiState.layoutMode === "auto") {
        uiState.layoutMode = sp.layoutMode;
      }
      if (["compact", "normal", "large"].includes(sp.mobileDensity) && uiState.mobileDensity === "normal") {
        uiState.mobileDensity = sp.mobileDensity;
      }
      if (typeof sp.sidebarCollapsed === "boolean" && uiState.sidebarToggledManually) {
        uiState.sidebarCollapsed = sp.sidebarCollapsed;
      }
    }

    if (!uiState.sidebarToggledManually) {
      const vw = global.innerWidth || (global.document && global.document.documentElement && global.document.documentElement.clientWidth) || 1280;
      if (vw > MOBILE_AUTO_BREAKPOINT && vw <= TABLET_COLLAPSE_MAX) {
        uiState.sidebarCollapsed = true;
      }
    }
  }

  function savePrefs() {
    try {
      global.localStorage.setItem(PREFS_KEY, JSON.stringify({
        themeMode: uiState.themeMode,
        highContrast: uiState.highContrast,
        layoutMode: uiState.layoutMode,
        mobileDensity: uiState.mobileDensity,
        sidebarCollapsed: uiState.sidebarCollapsed,
        sidebarToggledManually: uiState.sidebarToggledManually,
        chapterPrefs: uiState.chapterPrefs
      }));
    } catch (_) {}
    const st = getStore();
    if (st && typeof st.setUiPref === "function") {
      const prefs = (typeof st.getUiPrefs === "function" ? st.getUiPrefs() : null) || {};
      if (prefs.themeMode !== uiState.themeMode) st.setUiPref("themeMode", uiState.themeMode);
      if (prefs.highContrast !== uiState.highContrast) st.setUiPref("highContrast", uiState.highContrast);
      if (prefs.layoutMode !== uiState.layoutMode) st.setUiPref("layoutMode", uiState.layoutMode);
      if (prefs.mobileDensity !== uiState.mobileDensity) st.setUiPref("mobileDensity", uiState.mobileDensity);
      if (prefs.sidebarCollapsed !== uiState.sidebarCollapsed) st.setUiPref("sidebarCollapsed", uiState.sidebarCollapsed);
    }
  }

  function loadAccState() {
    if (uiState.accStateCache) return uiState.accStateCache;
    try {
      const raw = global.localStorage.getItem(ACC_STATE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      uiState.accStateCache = (parsed && typeof parsed === "object") ? parsed : {};
    } catch (_) {
      uiState.accStateCache = {};
    }
    return uiState.accStateCache;
  }

  function getAccordionState(key, defaultOpen) {
    if (!key) return Boolean(defaultOpen);
    const map = loadAccState();
    if (Object.prototype.hasOwnProperty.call(map, key)) {
      return Boolean(map[key]);
    }
    return Boolean(defaultOpen);
  }

  function setAccordionState(key, isOpen) {
    if (!key) return;
    const map = loadAccState();
    map[key] = Boolean(isOpen);
    try {
      global.localStorage.setItem(ACC_STATE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function bindAccordions(scope) {
    const root = scope || global.document;
    if (!root || typeof root.querySelectorAll !== "function") return;
    root.querySelectorAll("details.la-accordion[data-la-acc]").forEach((det) => {
      const key = det.dataset.laAcc;
      if (!key) return;
      if (det.dataset.accForceOpen === "1") {
        det.open = true;
      } else {
        const defOpen = det.dataset.accDefault !== "closed";
        det.open = getAccordionState(key, defOpen);
      }
      if (det.dataset.laAccBound === "1") return;
      det.dataset.laAccBound = "1";
      det.addEventListener("toggle", () => {
        setAccordionState(key, det.open);
      });
    });
  }

  function getTreeLayout()   { return "lista"; }
  function isSvgExperience() { return false; }
  function setTreeLayout()   { return "lista"; }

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
    renderAll();
    if (!(opts && opts.silent)) playSfx("click");
    if (opts && opts.notify) {
      const lbl = next === "mobile" ? "Celular (Forçado)" : (next === "desktop" ? "Computador / Tablet (Forçado)" : `Automático (${getResolvedLayout() === "mobile" ? "Celular" : "Computador / Tablet"})`);
      toast(`Interface alterada para <strong>${esc(lbl)}</strong>.`);
    }
    return next;
  }

  function setSidebarCollapsed(collapsed, opts) {
    uiState.sidebarCollapsed = Boolean(collapsed);
    if (!(opts && opts.auto)) {
      uiState.sidebarToggledManually = true;
    }
    savePrefs();
    applyLayoutPreferences();
    renderHeaderAndChrome();
    if (!(opts && opts.silent)) playSfx("click");
    return uiState.sidebarCollapsed;
  }

  function toggleSidebarCollapsed() {
    return setSidebarCollapsed(!uiState.sidebarCollapsed);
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
      toast(`Escala de leitura ajustada para <strong>${esc(lbl)}</strong>.`);
    }
    return next;
  }

  function applyLayoutPreferences() {
    const root = global.document && global.document.documentElement;
    if (!root) return;
    const mode = getLayoutMode();
    const resolved = getResolvedLayout();
    const density = getMobileDensity();

    if (resolved === "desktop" && !uiState.sidebarToggledManually) {
      const vw = global.innerWidth || root.clientWidth || 1280;
      uiState.sidebarCollapsed = vw <= TABLET_COLLAPSE_MAX;
    }

    root.dataset.layoutMode = mode;
    root.dataset.layoutResolved = resolved;
    root.dataset.mobileDensity = density;
    root.dataset.sidebarCollapsed = uiState.sidebarCollapsed ? "true" : "false";

    const btnCol = global.document.getElementById("btn-sb-collapse");
    if (btnCol) {
      btnCol.innerHTML = ico(uiState.sidebarCollapsed ? "chevronRight" : "chevronLeft", 14);
      btnCol.title = uiState.sidebarCollapsed ? "Expandir menu lateral" : "Recolher menu lateral";
    }
    syncMobileBottomNav();
    if (global.LIVRO_ALMA_TOUCH) {
      if (typeof global.LIVRO_ALMA_TOUCH.detectDeviceCapabilities === "function") global.LIVRO_ALMA_TOUCH.detectDeviceCapabilities();
      if (typeof global.LIVRO_ALMA_TOUCH.syncWakeLock === "function") global.LIVRO_ALMA_TOUCH.syncWakeLock();
      if (typeof global.LIVRO_ALMA_TOUCH.syncThemeColor === "function") global.LIVRO_ALMA_TOUCH.syncThemeColor();
    }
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
    if (n >= 17) return { id: "codice_estelar", tier: 4, icon: "✦", name: "Códice Estelar" };
    if (n >= 11) return { id: "grimorio_ouro",  tier: 3, icon: "◈", name: "Grimório de Couro e Ouro" };
    if (n >= 5)  return { id: "ferro_prata",    tier: 2, icon: "◆", name: "Tomo de Ferro e Prata" };
    return { id: "viajante", tier: 1, icon: "•", name: "Caderno de Viajante" };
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
    if (mode === "night-vellum") return "Tomo Noturno";
    if (mode === "ivory-royal")  return "Velo de Marfim";
    if (mode === "class-light")  return "Alma da Classe (Claro)";
    if (mode === "class-dark")   return "Alma da Classe (Noturno)";
    return "Pergaminho Clássico";
  }

  function isAudioMutedSafe() {
    const audio = getAudio();
    if (audio) {
      if (typeof audio.isMuted === "function") return Boolean(audio.isMuted());
      if (typeof audio.muted === "boolean") return audio.muted;
    }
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
     2. ESTILOS AUTO-INJETADOS DO LIVRO VIVO & BOTÕES DINÂMICOS
     -------------------------------------------------------------------------- */
  function injectLivingBookStyles() {
    if (!global.document || global.document.getElementById("la-living-book-v43-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-living-book-v43-style";
    style.textContent = `
      .btn-ascend-pulse {
        background: linear-gradient(135deg, #c9922b, #e3bd64, #a87216) !important;
        color: #1c1005 !important;
        border: 1.5px solid #f7e2a8 !important;
        font-weight: 800;
        box-shadow: 0 0 0 0 rgba(227, 189, 100, 0.7);
        animation: laAscendPulse 1.8s infinite;
      }
      @keyframes laAscendPulse {
        0%   { box-shadow: 0 0 0 0 rgba(227, 189, 100, 0.7); transform: scale(1); }
        60%  { box-shadow: 0 0 0 9px rgba(227, 189, 100, 0); transform: scale(1.02); }
        100% { box-shadow: 0 0 0 0 rgba(227, 189, 100, 0); transform: scale(1); }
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
        background: #85181d;
        color: #fff8eb;
        vertical-align: middle;
      }
      .vital-chip.bloodied {
        border-color: #85181d !important;
        background: rgba(133, 24, 29, 0.16) !important;
      }
      .ascension-hero-banner {
        text-align: center;
        padding: 0.85rem;
        border-radius: 10px;
        background: linear-gradient(135deg, rgba(184, 142, 61, 0.16), rgba(91, 50, 117, 0.12));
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
      .la-scroll-ascend-link {
        display: inline-flex;
        align-items: center;
        gap: 0.2rem;
        margin-left: 0.3rem;
        padding: 0.1rem 0.5rem;
        border-radius: 999px;
        border: 1px solid #7a581c;
        background: linear-gradient(135deg, #e5c26c, #bc8e32);
        color: #241508;
        font-family: var(--la-font-display);
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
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
      btn.textContent = "Ascender";
      btn.onclick = () => openAscensionModal();
      vitalsWrap.appendChild(btn);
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

  function isDrawerOpen() {
    const bd = global.document && global.document.getElementById("la-detail-drawer-backdrop");
    return Boolean(bd && bd.classList.contains("open"));
  }

  function openDrawer(opts) {
    const o = opts || {};
    const bd = global.document && global.document.getElementById("la-detail-drawer-backdrop");
    const kickerEl = global.document && global.document.getElementById("la-drawer-kicker");
    const titleEl = global.document && global.document.getElementById("la-drawer-title");
    const bodyEl = global.document && global.document.getElementById("la-drawer-body");
    const footerEl = global.document && global.document.getElementById("la-drawer-footer");
    if (!bd || !titleEl || !bodyEl) return null;

    if (kickerEl) {
      kickerEl.textContent = o.kicker || "";
      kickerEl.style.display = o.kicker ? "" : "none";
    }
    titleEl.textContent = o.title || "Detalhes";
    bodyEl.innerHTML = o.bodyHtml || "";
    if (footerEl) footerEl.innerHTML = o.footerHtml || "";

    uiState.drawerOnClose = typeof o.onClose === "function" ? o.onClose : null;
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");

    hydrateIcons(bodyEl);
    if (footerEl) hydrateIcons(footerEl);
    enhanceGlossary(bodyEl);

    if (typeof o.onBind === "function") {
      try { o.onBind(bodyEl, footerEl); } catch (_) {}
    }
    return bodyEl;
  }

  function closeDrawer() {
    const bd = global.document && global.document.getElementById("la-detail-drawer-backdrop");
    if (!bd) return;
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    const cb = uiState.drawerOnClose;
    uiState.drawerOnClose = null;
    if (typeof cb === "function") {
      try { cb(); } catch (_) {}
    }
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
    hydrateIcons(bodyEl);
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
      verTag.textContent = tier ? `${tier.name}` : "Grimório Digital";
    }

    if (clsApi && typeof clsApi.applyThemeToDocument === "function") {
      clsApi.applyThemeToDocument(
        entries,
        uiState.themeMode,
        prefClass,
        uiState.themeMode === "parchment"
      );
    }

    const themeTitle = `Temas do Grimório · Atual: ${getThemeLabel(uiState.themeMode)}`;
    const isDarkTone = uiState.themeMode === "night-vellum" || uiState.themeMode === "class-dark";
    const sbTheme = global.document.getElementById("btn-sb-theme");
    if (sbTheme) {
      sbTheme.innerHTML = ico(isDarkTone ? "moon" : "palette", 15);
      sbTheme.title = themeTitle;
      sbTheme.classList.toggle("active", isDarkTone);
    }

    const audio = getAudio();
    if (audio && typeof audio.syncHeaderAudioBtn === "function") {
      audio.syncHeaderAudioBtn();
    } else {
      const sbAudio = global.document.getElementById("btn-sb-audio");
      if (sbAudio) {
        const muted = isAudioMutedSafe();
        sbAudio.innerHTML = ico(muted ? "audioOff" : "audioOn", 15);
        sbAudio.title = muted ? "Som silenciado — clique para abrir a Mesa de Som" : "Som ativo — clique para abrir a Mesa de Som";
        sbAudio.classList.toggle("is-muted", muted);
      }
    }
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.syncThemeColor === "function") {
      global.LIVRO_ALMA_TOUCH.syncThemeColor();
    }
  }

  function setThemeMode(mode, opts) {
    const next = THEME_MODES.includes(mode) ? mode : "parchment";
    uiState.themeMode = next;
    savePrefs();
    applyVisualPreferences();
    if (!opts || !opts.silent) {
      playSfx("page");
      toast(`Tema alterado para <strong>${esc(getThemeLabel(next))}</strong>.`);
    }
  }

  function cycleThemeMode() {
    const idx = THEME_MODES.indexOf(uiState.themeMode);
    const next = THEME_MODES[(idx + 1) % THEME_MODES.length];
    setThemeMode(next);
  }

  function openThemePickerModal() {
    const st = getStore();
    const clsApi = getClasses();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const entries = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes.filter((e) => e && (Number(e.level) || 0) > 0) : [];
    const prefClass = (prof && prof.character && prof.character.preferredThemeClass) || null;
    const resolvedLight = clsApi && typeof clsApi.resolveCharacterTheme === "function"
      ? clsApi.resolveCharacterTheme(entries, "class-light", prefClass, false).theme
      : null;
    const resolvedDark = clsApi && typeof clsApi.resolveCharacterTheme === "function"
      ? clsApi.resolveCharacterTheme(entries, "class-dark", prefClass, false).theme
      : null;

    const cards = [
      {
        id: "parchment",
        title: "Pergaminho Clássico",
        desc: "Papel envelhecido, couro marrom, lacre carmesim e dourado.",
        spine: "#2b1c12", border: "#c49b4f", page: "#f0e4cc", ink: "#2a1b10", accent: "#7d2125"
      },
      {
        id: "night-vellum",
        title: "Tomo Noturno",
        desc: "Velino escuro confortável para sessões à noite, com ouro suave.",
        spine: "#19110c", border: "#b58e44", page: "#1e1813", ink: "#efe2c8", accent: "#9e2e34"
      },
      {
        id: "ivory-royal",
        title: "Velo de Marfim",
        desc: "Folha clara luminosa encadernada em couro bordô real.",
        spine: "#2e1319", border: "#cfa85b", page: "#f7f2e7", ink: "#20150e", accent: "#7b1e28"
      },
      {
        id: "class-light",
        title: "Alma da Classe (Claro)",
        desc: entries.length ? `Paleta inspirada em ${resolvedLight && resolvedLight.name ? resolvedLight.name : "sua classe"} sobre pergaminho.` : "Adapta-se às cores da classe do personagem ativo.",
        spine: (resolvedLight && resolvedLight.leatherMid) || "#322419",
        border: (resolvedLight && resolvedLight.leatherBorder) || "#c49b4f",
        page: (resolvedLight && resolvedLight.parchBase) || "#f0e4cc",
        ink: (resolvedLight && resolvedLight.ink) || "#24170f",
        accent: (resolvedLight && resolvedLight.accent) || "#7d2125"
      },
      {
        id: "class-dark",
        title: "Alma da Classe (Noturno)",
        desc: entries.length ? `Versão noturna da aura de ${resolvedDark && resolvedDark.name ? resolvedDark.name : "sua classe"}.` : "Versão noturna adaptada à classe do personagem ativo.",
        spine: (resolvedDark && resolvedDark.leatherBot) || "#18100c",
        border: (resolvedDark && resolvedDark.leatherBorder) || "#c49b4f",
        page: (resolvedDark && resolvedDark.parchBase) || "#181310",
        ink: (resolvedDark && resolvedDark.ink) || "#f2e7d3",
        accent: (resolvedDark && resolvedDark.accent) || "#9e2e34"
      }
    ];

    const renderPicker = () => {
      const multiClassSelect = entries.length > 1 && (uiState.themeMode === "class-light" || uiState.themeMode === "class-dark")
        ? `
          <div class="parchment-box" style="margin-top:0.65rem;">
            <label for="sel-theme-pref-class" style="display:flex; align-items:center; justify-content:space-between; gap:0.6rem; flex-wrap:wrap; font-size:0.84rem; font-weight:700;">
              <span>Classe principal do tema (Multiclasse)</span>
              <select id="sel-theme-pref-class" style="min-width:170px;">
                <option value="">Automática (maior nível)</option>
                ${entries.map((e) => {
                  const def = clsApi && clsApi.getClassById ? clsApi.getClassById(e.classId) : null;
                  return `<option value="${esc(e.classId)}" ${prefClass === e.classId ? "selected" : ""}>${esc(def ? def.name : e.classId)} (Nv. ${e.level})</option>`;
                }).join("")}
              </select>
            </label>
          </div>`
        : "";

      const html = `
        <div class="no-glossary">
          <p class="muted-note" style="margin:0 0 0.65rem; font-size:0.84rem;">
            Escolha a encadernação e o papel do seu Livro da Alma. A mudança é imediata em todo o grimório.
          </p>
          <div class="la-theme-grid">
            ${cards.map((c) => {
              const isAct = uiState.themeMode === c.id;
              return `
                <button type="button" class="la-theme-card ${isAct ? "active" : ""}" data-pick-theme="${esc(c.id)}">
                  <div class="la-theme-book-swatch">
                    <div class="la-theme-swatch-spine" style="background:${c.spine}; border-right-color:${c.border};">
                      <span style="width:10px; height:10px; border-radius:50%; background:${c.accent}; border:1.5px solid ${c.border};"></span>
                    </div>
                    <div class="la-theme-swatch-page" style="background:${c.page};">
                      <div class="la-theme-swatch-line" style="background:${c.ink};"></div>
                      <div class="la-theme-swatch-line short" style="background:${c.accent};"></div>
                    </div>
                  </div>
                  <div class="la-theme-card-title">
                    <span>${esc(c.title)}</span>
                    ${isAct ? ico("check", 15, "wax") : ""}
                  </div>
                  <div class="la-theme-card-desc">${esc(c.desc)}</div>
                </button>`;
            }).join("")}
          </div>
          ${multiClassSelect}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.6rem; flex-wrap:wrap; margin-top:0.75rem; padding-top:0.6rem; border-top:1px solid var(--la-gold-hairline);">
            <button type="button" id="btn-theme-toggle-contrast" class="btn ${uiState.highContrast ? "btn-gold" : "btn-ink"} btn-sm">
              ${ico("eye", 14)} Alto Contraste: ${uiState.highContrast ? "Ativo" : "Desativado"}
            </button>
            <button type="button" id="btn-theme-done" class="btn btn-gold btn-sm">Concluir</button>
          </div>
        </div>`;

      const body = openDialog("Temas do Grimório", html, "modal-md");
      if (!body) return;
      body.querySelectorAll("[data-pick-theme]").forEach((btn) => {
        btn.onclick = () => {
          setThemeMode(btn.dataset.pickTheme, { silent: true });
          playSfx("page");
          renderPicker();
        };
      });
      const selPref = body.querySelector("#sel-theme-pref-class");
      if (selPref && prof && prof.character && st) {
        selPref.onchange = () => {
          prof.character.preferredThemeClass = selPref.value || null;
          st.save("theme:preferredClass");
          applyVisualPreferences();
          openThemePickerModal();
        };
      }
      const btnHC = body.querySelector("#btn-theme-toggle-contrast");
      if (btnHC) btnHC.onclick = () => { toggleHighContrast(); renderPicker(); };
      const btnDone = body.querySelector("#btn-theme-done");
      if (btnDone) btnDone.onclick = () => closeDialog();
    };

    playSfx("click");
    renderPicker();
  }

  function openPrintableSheetModal(profOverride) {
    const st = getStore();
    const prof = profOverride || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!prof || !prof.character) {
      toast("Abra um personagem para gerar sua Folha de Pergaminho Imprimível.");
      return;
    }
    const shEng = global.LIVRO_ALMA_SHEET;
    const clsApi = getClasses();
    const v = getQuickVitals(prof);
    const totalLvl = getTotalLevelSafe(prof);
    const tier = getBookTierSafe(prof);
    const spName = getProfileSpeciesName(prof);
    const clsSum = getProfileClassSummary(prof);
    const snap = (shEng && typeof shEng.buildSheetSnapshot === "function") ? shEng.buildSheetSnapshot(prof) : null;
    const scores = (snap && snap.finals) || (prof.character.attributes) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const pb = (snap && snap.bp) || (2 + Math.floor((Math.max(1, totalLvl) - 1) / 4));
    const fmtMod = (val) => {
      const m = Math.floor(((Number(val) || 10) - 10) / 2);
      return m >= 0 ? `+${m}` : String(m);
    };

    const profSkills = [];
    if (snap && Array.isArray(snap.skills) && snap.skills.length) {
      snap.skills.forEach((sk) => {
        if (!sk || !sk.proficient) return;
        const tot = Number(sk.total) || 0;
        const sign = tot >= 0 ? `+${tot}` : String(tot);
        profSkills.push(`${sk.name} (${sign}${sk.expertise ? ", Esp." : ""})`);
      });
    } else {
      const skMap = (prof.character && prof.character.skills) || {};
      Object.keys(SKILL_LABELS).forEach((k) => {
        const lv = Number(skMap[k]) || 0;
        if (lv > 0) profSkills.push(`${SKILL_LABELS[k]}${lv >= 2 ? " (Especialista)" : ""}`);
      });
    }

    const attacks = (snap && snap.attacks && Array.isArray(snap.attacks.accessible) && snap.attacks.accessible.length)
      ? snap.attacks.accessible
      : [];
    const formatAtkHit = (atk) => {
      const n = Number(atk && (atk.atkBonus != null ? atk.atkBonus : atk.toHit)) || 0;
      return n >= 0 ? `+${n}` : String(n);
    };
    const formatAtkDmg = (atk) => {
      if (!atk) return "—";
      if (atk.damageLabel) return atk.damageLabel;
      const die = atk.dmgDie || "1d4";
      const bonus = Number(atk.dmgBonus) || 0;
      const bonusTxt = bonus > 0 ? `+${bonus}` : (bonus < 0 ? String(bonus) : "");
      return `${die}${bonusTxt}${atk.dmgType ? ` ${atk.dmgType}` : ""}`;
    };

    const bioMotto = String((prof.appearance && prof.appearance.motto) || (prof.chronicle && prof.chronicle.motto) || "").trim();
    const bioNotes = (prof.chronicle && prof.chronicle.bio) ? String(prof.chronicle.bio).trim() : "";
    const activeVows = (prof.chronicle && Array.isArray(prof.chronicle.vows))
      ? prof.chronicle.vows.filter((vw) => vw && vw.status !== "broken").slice(0, 4)
      : [];
    const scars = (prof.chronicle && Array.isArray(prof.chronicle.scars))
      ? prof.chronicle.scars.slice(0, 3)
      : [];

    const html = `
      <div class="no-glossary">
        <div class="la-sheet-no-print" style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.7rem;">
          <span class="muted-note" style="font-size:0.82rem;">Pré-visualização editorial pronta para impressão ou exportação em PDF pelo navegador.</span>
          <div class="inline-controls">
            <button type="button" id="btn-do-print-sheet" class="btn btn-gold btn-sm">${ico("print", 14)} Imprimir / Salvar PDF</button>
          </div>
        </div>

        <article class="la-print-sheet">
          <header class="la-print-header">
            <div style="min-width:0; flex:1;">
              <h2 class="la-print-title">${esc(prof.character.name || "Herói Sem Nome")}</h2>
              <p class="la-print-sub">${esc(spName)} · ${esc(clsSum)} · Nível ${totalLvl} · ${esc(tier.name)}</p>
              ${bioMotto ? `<p style="margin:0.35rem 0 0; font-style:italic; color:#5a2420;">“${esc(bioMotto)}”</p>` : ""}
            </div>
            <div style="text-align:right; font-size:0.82rem; color:#4d3826; flex-shrink:0;">
              <div><strong>CA:</strong> ${v.ac} · <strong>PV:</strong> ${v.hpCur}/${v.hpMax}</div>
              <div><strong>Iniciativa:</strong> ${v.init >= 0 ? `+${v.init}` : v.init} · <strong>Desl.:</strong> ${v.speed} m</div>
              <div><strong>Proficiência:</strong> +${pb} · <strong>Ouro:</strong> ${esc(fmtPo(getProfileTotalGoldPo(prof)))}</div>
            </div>
          </header>

          <div class="la-print-grid-6">
            ${ATTRS.map((a) => `
              <div class="la-print-attr">
                <span>${a}</span>
                <strong>${fmtMod(scores[a])}</strong>
                <span>${Number(scores[a]) || 10}</span>
              </div>`).join("")}
          </div>

          <div class="la-print-2col">
            <div class="la-print-box">
              <h4>Ataques &amp; Ações Equipadas</h4>
              ${attacks.length ? attacks.slice(0, 6).map((atk) => `
                <div style="display:flex; justify-content:space-between; gap:0.4rem; padding:0.2rem 0; border-bottom:1px dotted rgba(138,100,35,0.35);">
                  <strong>${esc(atk.name || "Ataque")}</strong>
                  <span>${esc(formatAtkHit(atk))} · ${esc(formatAtkDmg(atk))}</span>
                </div>`).join("") : `<div style="color:#6c543d;">Configure armas equipadas na Ficha ou Mochila.</div>`}
            </div>

            <div class="la-print-box">
              <h4>Perícias &amp; Idiomas</h4>
              <div>${profSkills.length ? esc(profSkills.join(", ")) : "Nenhuma perícia proficiente marcada."}</div>
              ${Array.isArray(prof.character.languages) && prof.character.languages.length
                ? `<div style="margin-top:0.35rem;"><strong>Idiomas:</strong> ${esc(prof.character.languages.join(", "))}</div>`
                : ""}
            </div>

            <div class="la-print-box">
              <h4>Juramentos, Cicatrizes &amp; Crônica</h4>
              ${activeVows.length ? activeVows.map((vw) => `<div style="margin-bottom:0.2rem;">• <strong>${esc(vw.title || "Juramento")}</strong>${vw.status === "fulfilled" ? " (Cumprido)" : ""}</div>`).join("") : ""}
              ${scars.length ? `<div style="margin-top:0.25rem; color:#5a2420;"><strong>Marcas:</strong> ${esc(scars.map((sc) => sc.title).join("; "))}</div>` : ""}
              ${bioNotes ? `<p style="margin:0.25rem 0 0; white-space:pre-line;">${esc(bioNotes.slice(0, 420))}${bioNotes.length > 420 ? "…" : ""}</p>` : (!activeVows.length && !scars.length ? `<div style="color:#6c543d;">Registre sua história e juramentos na aba Crônica.</div>` : "")}
            </div>

            <div class="la-print-box">
              <h4>Anotações de Mesa</h4>
              <div style="min-height:76px; background:repeating-linear-gradient(to bottom, transparent 0, transparent 21px, rgba(138,100,35,0.28) 21px, rgba(138,100,35,0.28) 22px);"></div>
            </div>
          </div>
        </article>
      </div>`;

    const body = openDialog(`Folha de Pergaminho — ${prof.character.name || "Personagem"}`, html, "modal-lg");
    if (!body) return;
    playSfx("page");
    const printBtn = body.querySelector("#btn-do-print-sheet");
    if (printBtn) {
      printBtn.onclick = () => {
        const docBody = global.document && global.document.body;
        if (!docBody) return;
        docBody.classList.add("la-printing-sheet");
        const cleanup = () => {
          docBody.classList.remove("la-printing-sheet");
          global.removeEventListener("afterprint", cleanup);
        };
        global.addEventListener("afterprint", cleanup);
        global.setTimeout(() => {
          try { global.print(); } catch (_) { cleanup(); }
          global.setTimeout(cleanup, 1200);
        }, 60);
      };
    }
  }

  function triggerPageTurn(el) {
    if (!el || !el.classList) return;
    el.classList.remove("la-page-turn-in");
    void el.offsetWidth;
    el.classList.add("la-page-turn-in");
  }

  function toggleHighContrast() {
    uiState.highContrast = !uiState.highContrast;
    savePrefs();
    applyVisualPreferences();
    playSfx("click");
    toast(uiState.highContrast ? "<strong>Alto Contraste ativado</strong>." : "Alto Contraste desativado.");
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
      if (!silent) toast("Service Worker indisponível neste navegador.");
      return { ok: false, updateFound: false };
    }
    try {
      const reg = pwaState.registration || await global.navigator.serviceWorker.getRegistration();
      if (!reg) {
        if (!silent) toast("Nenhum Service Worker registrado (modo local).");
        return { ok: false, updateFound: false };
      }
      pwaState.registration = reg;
      await reg.update();
      await querySwVersion();
      if (reg.waiting) {
        pwaState.waitingWorker = reg.waiting;
        pwaState.dismissedBanner = false;
        showPwaUpdateBanner();
        if (!silent) toast("Nova versão encontrada! Clique em <strong>Recarregar Nova Versão</strong>.");
        return { ok: true, updateFound: true };
      }
      if (!silent) toast(`App atualizado! Cache ativo: <strong>${esc(pwaState.cacheName)}</strong>.`);
      return { ok: true, updateFound: false };
    } catch (_) {
      if (!silent) toast("Não foi possível verificar atualizações (modo offline).");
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
          showPwaUpdateBanner(`Versão <strong>${esc(data.cacheName)}</strong> instalada! Recarregue para aplicar os novos arquivos (dados intactos).`);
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
     6. PAINEL UNIFICADO DE CONFIGURAÇÕES, DUAL-UX, ARTE, PWA & BACKUPS
     -------------------------------------------------------------------------- */
  function openSettingsModal() {
    const st = getStore();
    const audio = getAudio();
    playSfx("click");

    const renderSettingsBody = (body) => {
      if (!body) return;
      const vInfo = getVersionInfo();
      const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
      const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
      const muted = isAudioMutedSafe();
      const hasMixer = Boolean(audio && typeof audio.openModal === "function");
      const curLayout = getLayoutMode();
      const resolvedLayout = getResolvedLayout();
      const curDensity = getMobileDensity();
      const photoApi = getPortraitPhoto();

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

      const artRep = getArtSuiteReport(true);
      const itemStats = artRep.items && artRep.items.stats;
      const itemCountTxt = itemStats && (itemStats.archetypeCount || itemStats.silhouetteCount || itemStats.drawerCount)
        ? `${itemStats.archetypeCount || itemStats.silhouetteCount || itemStats.drawerCount} silhuetas`
        : (artRep.items.loaded ? "Ativo (133+)" : "Ausente");
      const itemCache = itemStats && Number.isFinite(Number(itemStats.cacheSize)) ? Number(itemStats.cacheSize) : 0;
      const totalArtCache = itemCache + (artRep.creatures.cacheSize || 0) + (artRep.emblems.cacheSize || 0);
      const matDiag = global.LIVRO_ALMA_MATERIALS && typeof global.LIVRO_ALMA_MATERIALS.getDiagnostics === "function"
        ? global.LIVRO_ALMA_MATERIALS.getDiagnostics()
        : null;

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="parchment-box" style="border-color:var(--wax);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Layout da Interface</strong>
              <span class="badge ${resolvedLayout === "mobile" ? "badge-wax" : "badge-steel"}">
                Ativo: ${resolvedLayout === "mobile" ? "Celular" : "Computador / Tablet"}
              </span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.45rem;">
              Automático aplica <strong>Computador / Tablet</strong> (≥ 700px) e <strong>Celular</strong> (&lt; 700px). Você pode alternar livremente sem alterar seus dados.
            </p>
            <div class="segmented wrap" style="margin-bottom:0.5rem;">
              <button type="button" class="seg-btn ${curLayout === "auto" ? "active" : ""}" data-cfg-layout="auto">Automático</button>
              <button type="button" class="seg-btn ${curLayout === "desktop" ? "active" : ""}" data-cfg-layout="desktop">Computador / Tablet</button>
              <button type="button" class="seg-btn ${curLayout === "mobile" ? "active" : ""}" data-cfg-layout="mobile">Celular</button>
            </div>
            <div class="mini-label" style="margin-bottom:0.25rem;">Densidade &amp; Tamanho da Fonte</div>
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${curDensity === "compact" ? "active" : ""}" data-cfg-density="compact">Compacta</button>
              <button type="button" class="seg-btn ${curDensity === "normal" ? "active" : ""}" data-cfg-density="normal">Padrão</button>
              <button type="button" class="seg-btn ${curDensity === "large" ? "active" : ""}" data-cfg-density="large">Fonte Grande</button>
            </div>
          </div>

          ${(() => {
            const touchApi = global.LIVRO_ALMA_TOUCH;
            if (!touchApi) return "";
            const tp = touchApi.getPrefs();
            const td = touchApi.getDeviceInfo();
            const devLbl = td.deviceClass === "phone" ? "Celular" : (td.deviceClass === "tablet" ? "Tablet (Toque)" : "Computador");
            return `
              <div class="parchment-box">
                <div class="box-header" style="margin-bottom:0.35rem;">
                  <strong>Celular, Tablet &amp; Qualidade de Vida</strong>
                  <span class="badge badge-ink">${esc(devLbl)}</span>
                </div>
                <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.48rem;">
                  Gestos táteis, botão Voltar inteligente, tela acesa e vibração funcionam no celular e também em tablets (mesmo no layout de computador).
                </p>
                <div class="inline-controls wrap" style="gap:0.45rem; margin-bottom:0.5rem;">
                  ${td.canInstall ? `<button type="button" id="cfg-btn-pwa-install" class="btn btn-gold btn-sm">${ico("download", 14)} Instalar no Aparelho</button>` : ""}
                  ${td.wakeLockSupported ? `<button type="button" id="cfg-btn-wakelock-now" class="btn ${td.wakeLockActive ? "btn-gold" : "btn-ink"} btn-sm">${ico("sun", 14)} ${td.wakeLockActive ? "Tela Acesa: Ativa" : "Manter Tela Acesa"}</button>` : ""}
                </div>
                <div class="mini-label" style="margin-bottom:0.25rem;">Lado dos Atalhos de Polegar</div>
                <div class="segmented wrap" style="margin-bottom:0.55rem;">
                  <button type="button" class="seg-btn ${tp.handedness === "right" ? "active" : ""}" data-cfg-hand="right">Destro (Direita)</button>
                  <button type="button" class="seg-btn ${tp.handedness === "left" ? "active" : ""}" data-cfg-hand="left">Canhoto (Esquerda)</button>
                </div>
                <div class="la-touch-cfg-grid">
                  ${td.wakeLockSupported ? `
                    <label class="la-touch-cfg-row" for="cfg-tp-autowake">
                      <span><strong>Tela acesa automática em Combate</strong><div class="muted-note" style="font-size:0.72rem;">Evita que o visor apague durante os turnos</div></span>
                      <input type="checkbox" id="cfg-tp-autowake" data-cfg-touch="autoWakeInCombat" ${tp.autoWakeInCombat ? "checked" : ""}>
                    </label>` : ""}
                  <label class="la-touch-cfg-row" for="cfg-tp-haptics">
                    <span><strong>Vibração tátil (Háptico)</strong><div class="muted-note" style="font-size:0.72rem;">Toques sutis em PV, magias, dados e críticos</div></span>
                    <input type="checkbox" id="cfg-tp-haptics" data-cfg-touch="hapticsEnabled" ${tp.hapticsEnabled ? "checked" : ""}>
                  </label>
                  <label class="la-touch-cfg-row" for="cfg-tp-swipe">
                    <span><strong>Deslizar entre sub-abas (Swipe)</strong><div class="muted-note" style="font-size:0.72rem;">Arraste horizontalmente na Ficha e no Arsenal</div></span>
                    <input type="checkbox" id="cfg-tp-swipe" data-cfg-touch="swipeTabsEnabled" ${tp.swipeTabsEnabled ? "checked" : ""}>
                  </label>
                  <label class="la-touch-cfg-row" for="cfg-tp-pull">
                    <span><strong>Arrastar para fechar gavetas</strong><div class="muted-note" style="font-size:0.72rem;">Puxe a alça superior para baixo para dispensar</div></span>
                    <input type="checkbox" id="cfg-tp-pull" data-cfg-touch="pullDismissEnabled" ${tp.pullDismissEnabled ? "checked" : ""}>
                  </label>
                  <label class="la-touch-cfg-row" for="cfg-tp-longpress">
                    <span><strong>Toque longo acelerado em PV</strong><div class="muted-note" style="font-size:0.72rem;">Segure −1/+1 ou −5/+5 para ajustar continuamente</div></span>
                    <input type="checkbox" id="cfg-tp-longpress" data-cfg-touch="longPressEnabled" ${tp.longPressEnabled ? "checked" : ""}>
                  </label>
                  ${td.shakeSupported ? `
                    <label class="la-touch-cfg-row" for="cfg-tp-shake">
                      <span><strong>Sacudir para rolar dados</strong><div class="muted-note" style="font-size:0.72rem;">Chacoalhe o aparelho com a gaveta de dados aberta</div></span>
                      <input type="checkbox" id="cfg-tp-shake" data-cfg-touch-shake="1" ${tp.shakeToRoll ? "checked" : ""}>
                    </label>` : ""}
                  <label class="la-touch-cfg-row" for="cfg-tp-scroll">
                    <span><strong>Memória de rolagem por aba</strong><div class="muted-note" style="font-size:0.72rem;">Volta ao ponto exato onde você parou na lista</div></span>
                    <input type="checkbox" id="cfg-tp-scroll" data-cfg-touch="scrollMemoryEnabled" ${tp.scrollMemoryEnabled ? "checked" : ""}>
                  </label>
                  <label class="la-touch-cfg-row" for="cfg-tp-thumb">
                    <span><strong>Botões flutuantes de polegar</strong><div class="muted-note" style="font-size:0.72rem;">Exibe Voltar ao Topo e atalho de Tela Acesa</div></span>
                    <input type="checkbox" id="cfg-tp-thumb" data-cfg-touch="thumbToolsEnabled" ${tp.thumbToolsEnabled ? "checked" : ""}>
                  </label>
                </div>
              </div>`;
          })()}

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Aparência, Foto do Personagem &amp; Áudio</strong>
            </div>
            <div class="inline-controls wrap" style="gap:0.45rem;">
              ${prof && photoApi ? `<button type="button" id="cfg-btn-hero-photo" class="btn btn-gold btn-sm">Foto de ${esc((prof.character && prof.character.name) || "Herói")}</button>` : ""}
              <button type="button" id="cfg-btn-theme" class="btn btn-ink btn-sm">Temas: <strong>${esc(getThemeLabel(uiState.themeMode))}</strong></button>
              <button type="button" id="cfg-btn-contrast" class="btn ${uiState.highContrast ? "btn-gold" : "btn-ink"} btn-sm">Alto Contraste: <strong>${uiState.highContrast ? "Ativo" : "Desativado"}</strong></button>
              <button type="button" id="cfg-btn-mute" class="btn ${muted ? "btn-wax" : "btn-emerald"} btn-sm">${muted ? "Som Silenciado" : "Som Ativo"}</button>
              ${hasMixer ? `<button type="button" id="cfg-btn-mixer" class="btn btn-ink btn-sm">Mesa de Som</button>` : ""}
              ${prof ? `<button type="button" id="cfg-btn-print" class="btn btn-ink btn-sm">${ico("print", 13)} Imprimir Ficha</button>` : ""}
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Capítulos Visíveis do Livro</strong>
              <span class="badge badge-ink">${uiState.chapterPrefs.mode === "all" ? "Todos Abertos" : (uiState.chapterPrefs.mode === "custom" ? "Personalizado" : "Progressivo")}</span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.45rem;">
              Controle se os capítulos avançados se revelam conforme o nível do personagem, se ficam todos abertos ou personalizados.
            </p>
            <div class="segmented wrap">
              <button type="button" class="seg-btn ${uiState.chapterPrefs.mode === "smart" ? "active" : ""}" data-cfg-chap-mode="smart">Progressivo (Nível)</button>
              <button type="button" class="seg-btn ${uiState.chapterPrefs.mode === "all" ? "active" : ""}" data-cfg-chap-mode="all">Mostrar Todos</button>
              <button type="button" class="seg-btn ${uiState.chapterPrefs.mode === "custom" ? "active" : ""}" data-cfg-chap-mode="custom">Personalizado</button>
            </div>
            ${uiState.chapterPrefs.mode === "custom" ? `
              <div class="la-chapter-toggle-grid">
                ${PROGRESSIVE_CHAPTERS.map((ch) => {
                  const vis = !uiState.chapterPrefs.hidden[ch.key];
                  return `
                    <label class="la-chapter-toggle-row" for="cfg-ch-${esc(ch.key)}">
                      <span>${esc(ch.label)}</span>
                      <input type="checkbox" id="cfg-ch-${esc(ch.key)}" data-cfg-chap-key="${esc(ch.key)}" ${vis ? "checked" : ""}>
                    </label>`;
                }).join("")}
              </div>` : ""}
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Modo Mestre &amp; Regras da Mesa</strong>
              <span class="badge ${isGm ? "badge-gold" : "badge-ink"}">${isGm ? "Mestre Desbloqueado" : "Modo Jogador"}</span>
            </div>
            <div style="margin-bottom:0.45rem;">
              <button type="button" id="cfg-btn-gm" class="btn ${isGm ? "btn-wax" : "btn-gold"} btn-sm">
                ${isGm ? "Trancar Modo Mestre" : "Desbloquear Modo Mestre (PIN)"}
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
            ${!isGm ? `<div class="muted-note" style="font-size:0.75rem; margin-top:0.3rem;">Regras da mesa ficam somente leitura para jogadores. Destrave o Modo Mestre para alterá-las.</div>` : ""}
          </div>

          ${(() => {
            const clk = global.LIVRO_ALMA_CLOCK;
            const nowInfo = clk && typeof clk.getNowInfo === "function" ? clk.getNowInfo() : { day: 1, timeLabel: "08:00" };
            return `
              <div class="parchment-box" style="border-color:var(--la-gold-hairline);">
                <div class="box-header" style="margin-bottom:0.35rem;">
                  <strong>Relógio Vivo do Grimório</strong>
                  <span class="badge badge-gold">Dia ${nowInfo.day} • ${esc(nowInfo.timeLabel || nowInfo.timeStr || "08:00")}</span>
                </div>
                <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.48rem;">
                  Acompanhe visualmente a passagem das horas e dias da campanha com o relógio antigo animado, descansos e timeskip.
                </p>
                <div class="inline-controls wrap" style="gap:0.45rem;">
                  <button type="button" id="cfg-btn-open-clock" class="btn btn-gold btn-sm">Abrir Relógio Vivo</button>
                  ${isGm ? `<button type="button" id="cfg-btn-open-homebrew" class="btn btn-ink btn-sm">Oficina de Homebrew (Mestre)</button>` : ""}
                </div>
              </div>`;
          })()}

          ${(() => {
            const drv = global.LIVRO_ALMA_DRIVE;
            const bridge = global.LIVRO_ALMA_FIREBASE_BRIDGE;
            const drvUser = bridge && typeof bridge.getUserSummary === "function" ? bridge.getUserSummary() : null;
            const drvHasTok = Boolean(bridge && typeof bridge.getAccessToken === "function" && bridge.getAccessToken());
            return `
              <div class="parchment-box" style="border-color:var(--la-gold-hairline);">
                <div class="box-header" style="margin-bottom:0.35rem;">
                  <strong>Sincronização em Nuvem — Google Drive</strong>
                  <span class="badge ${drvUser && drvHasTok ? "badge-emerald" : "badge-ink"}">${drvUser && drvHasTok ? esc(drvUser.email || "Conectado") : "Desconectado"}</span>
                </div>
                <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.48rem;">
                  Salve e restaure backups do Grimório na pasta dedicada <strong>"Livro da Alma"</strong> do seu Google Drive (permissão restrita apenas aos arquivos do app).
                </p>
                <div class="inline-controls wrap" style="gap:0.45rem;">
                  <button type="button" id="cfg-btn-open-drive" class="btn btn-gold btn-sm" ${drv ? "" : "disabled"}>Abrir Sincronização Google Drive</button>
                </div>
              </div>`;
          })()}

          <div class="parchment-box" style="border-color:var(--steel);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Armazenamento &amp; Cache Offline</strong>
              <span id="cfg-pwa-status-badge" class="badge ${pwaState.updateAvailable ? "badge-gold" : (diag.online ? "badge-emerald" : "badge-steel")}">
                ${pwaState.updateAvailable ? "Atualização Pronta" : (diag.online ? "Conectado" : "Modo Offline")}
              </span>
            </div>
            <div class="diag-grid">
              <div class="diag-stat-card">
                <span class="diag-label">Perfis Salvos</span>
                <span class="diag-value">${diag.profileCount}</span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Espaço Utilizado</span>
                <span class="diag-value">${fmtBytes(diag.totalLocalStorageBytes)} (${diag.usedPct}%)</span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Ilustrações em Cache</span>
                <span class="diag-value">${totalArtCache}</span>
              </div>
              <div class="diag-stat-card">
                <span class="diag-label">Auto-Backups</span>
                <span class="diag-value">${autoBackups.length}/${diag.maxAutoBackups}</span>
              </div>
            </div>
            <div class="diag-meter">
              <div class="diag-meter-fill ${meterCls}" style="width:${Math.max(2, diag.usedPct)}%;"></div>
            </div>
            <div class="inline-controls wrap" style="gap:0.45rem; margin-top:0.45rem;">
              <button type="button" id="cfg-btn-art-clear" class="btn btn-ink btn-sm">Limpar Cache de Arte</button>
              <button type="button" id="cfg-btn-check-update" class="btn btn-steel btn-sm">Verificar Atualização</button>
              <button type="button" id="cfg-btn-refresh-cache" class="btn ${pwaState.updateAvailable ? "btn-gold" : "btn-emerald"} btn-sm">Recarregar Aplicativo</button>
              ${global.LIVRO_ALMA_TOUCH && global.LIVRO_ALMA_TOUCH.getStoragePersisted() === false
                ? `<button type="button" id="cfg-btn-persist-storage" class="btn btn-gold btn-sm">Proteger Dados Locais</button>`
                : (global.LIVRO_ALMA_TOUCH && global.LIVRO_ALMA_TOUCH.getStoragePersisted() === true
                  ? `<span class="badge badge-emerald">Dados Protegidos</span>` : "")}
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Backup (.json) &amp; Auto-Backups (${autoBackups.length}/${diag.maxAutoBackups})</strong>
              <button type="button" id="cfg-btn-make-autobkp" class="btn btn-ink btn-sm">+ Salvar Ponto</button>
            </div>
            <div class="inline-controls wrap" style="gap:0.45rem; margin-bottom:0.45rem;">
              <button type="button" id="cfg-btn-export" class="btn btn-gold btn-sm">Exportar Backup (.json)</button>
              <button type="button" id="cfg-btn-import" class="btn btn-ink btn-sm">Importar Backup (.json)</button>
            </div>
            <div class="autobackup-list">
              ${autoBackups.length ? autoBackups.map((ab) => `
                <div class="autobackup-row">
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(ab.reason)}</strong>
                    <div class="muted-note" style="font-size:0.72rem;">${esc(ab.createdAt)} • ${ab.profileCount} perfil(is) • ${fmtBytes(ab.sizeBytes)}</div>
                  </div>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-emerald btn-sm" data-restore-autobkp="${esc(ab.id)}">Restaurar</button>
                    <button type="button" class="btn btn-ink btn-sm" data-del-autobkp="${esc(ab.id)}" title="Remover este ponto">✕</button>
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

      const touchApi = global.LIVRO_ALMA_TOUCH;
      if (touchApi) {
        const bInstall = body.querySelector("#cfg-btn-pwa-install");
        if (bInstall) {
          bInstall.onclick = async () => {
            await touchApi.promptInstall();
            renderSettingsBody(body);
          };
        }
        const bWakeNow = body.querySelector("#cfg-btn-wakelock-now");
        if (bWakeNow) {
          bWakeNow.onclick = async () => {
            await touchApi.toggleManualWakeLock(true);
            renderSettingsBody(body);
          };
        }
        body.querySelectorAll("[data-cfg-hand]").forEach((btn) => {
          btn.onclick = () => {
            touchApi.setPref("handedness", btn.dataset.cfgHand);
            playSfx("click");
            renderSettingsBody(body);
          };
        });
        body.querySelectorAll("[data-cfg-touch]").forEach((chk) => {
          chk.onchange = () => {
            touchApi.setPref(chk.dataset.cfgTouch, chk.checked);
            playSfx("click");
          };
        });
        const chkShake = body.querySelector("[data-cfg-touch-shake]");
        if (chkShake) {
          chkShake.onchange = async () => {
            const on = await touchApi.toggleShakeToRoll(true);
            chkShake.checked = Boolean(on);
          };
        }
        const bPersist = body.querySelector("#cfg-btn-persist-storage");
        if (bPersist) {
          bPersist.onclick = async () => {
            await touchApi.requestPersistentStorage();
            renderSettingsBody(body);
          };
        }
      }

      const bHeroPhoto = body.querySelector("#cfg-btn-hero-photo");
      if (bHeroPhoto) {
        bHeroPhoto.onclick = () => {
          closeDialog();
          openHeroPhotoModal(prof);
        };
      }

      body.querySelector("#cfg-btn-theme").onclick = () => { closeDialog(); openThemePickerModal(); };
      body.querySelector("#cfg-btn-contrast").onclick = () => { toggleHighContrast(); renderSettingsBody(body); };
      body.querySelector("#cfg-btn-mute").onclick = () => {
        if (audio && typeof audio.toggleMute === "function") {
          const mutedNow = audio.toggleMute();
          applyVisualPreferences();
          toast(mutedNow ? "Som silenciado." : "Efeitos sonoros ativados.");
        }
        renderSettingsBody(body);
      };

      const btnMixer = body.querySelector("#cfg-btn-mixer");
      if (btnMixer && audio && typeof audio.openModal === "function") {
        btnMixer.onclick = () => { closeDialog(); audio.openModal(); };
      }

      const btnCfgPrint = body.querySelector("#cfg-btn-print");
      if (btnCfgPrint) {
        btnCfgPrint.onclick = () => { closeDialog(); openPrintableSheetModal(prof); };
      }

      body.querySelectorAll("[data-cfg-chap-mode]").forEach((btn) => {
        btn.onclick = () => {
          uiState.chapterPrefs.mode = btn.dataset.cfgChapMode;
          savePrefs();
          applyProgressiveBloom();
          playSfx("click");
          renderSettingsBody(body);
        };
      });
      body.querySelectorAll("[data-cfg-chap-key]").forEach((inp) => {
        inp.onchange = () => {
          uiState.chapterPrefs.hidden[inp.dataset.cfgChapKey] = !inp.checked;
          savePrefs();
          applyProgressiveBloom();
        };
      });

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

      const btnOpenClk = body.querySelector("#cfg-btn-open-clock");
      if (btnOpenClk) {
        btnOpenClk.onclick = () => {
          closeDialog();
          if (global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.openClockModal === "function") {
            global.LIVRO_ALMA_CLOCK.openClockModal();
          }
        };
      }
      const btnOpenHb = body.querySelector("#cfg-btn-open-homebrew");
      if (btnOpenHb) {
        btnOpenHb.onclick = () => {
          closeDialog();
          if (global.LIVRO_ALMA_HOMEBREW && typeof global.LIVRO_ALMA_HOMEBREW.openWorkshopModal === "function") {
            global.LIVRO_ALMA_HOMEBREW.openWorkshopModal();
          }
        };
      }
      const btnOpenDrv = body.querySelector("#cfg-btn-open-drive");
      if (btnOpenDrv) {
        btnOpenDrv.onclick = () => {
          closeDialog();
          if (global.LIVRO_ALMA_DRIVE && typeof global.LIVRO_ALMA_DRIVE.openDriveSyncModal === "function") {
            global.LIVRO_ALMA_DRIVE.openDriveSyncModal();
          }
        };
      }

      const btnArtDiag = body.querySelector("#cfg-btn-art-diag");
      if (btnArtDiag) {
        btnArtDiag.onclick = () => {
          const rep = getArtSuiteReport(false);
          playSfx(rep.ok ? "unlock" : "jam");
          toast(rep.ok
            ? `Ilustrações verificadas: <strong>${rep.creatures.archetypeCount} criaturas</strong> e <strong>${rep.emblems.frameCount} molduras</strong>.`
            : `Carregamento parcial: ${rep.creatures.archetypeCount}/${rep.creatures.expectedCount} criaturas.`);
          renderSettingsBody(body);
        };
      }

      const btnArtClear = body.querySelector("#cfg-btn-art-clear");
      if (btnArtClear) {
        btnArtClear.onclick = () => {
          const suite = getArtSuite();
          if (suite && typeof suite.clearAllCaches === "function") {
            suite.clearAllCaches();
          } else {
            const iApi = getArt();
            const cApi = getCreatureArt();
            const eApi = getEmblemArt();
            if (iApi && typeof iApi.clearCache === "function") iApi.clearCache();
            if (cApi && typeof cApi.clearCache === "function") cApi.clearCache();
            if (eApi && typeof eApi.clearCache === "function") eApi.clearCache();
          }
          playSfx("click");
          toast("Cache de ilustrações limpo.");
          renderActiveView();
          renderSettingsBody(body);
        };
      }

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
          toast("Ponto de restauração salvo!");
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
            toast(`Auto-backup restaurado (${res.profileCount} perfil[is])!`);
          } else {
            playSfx("jam");
            toast(`${esc((res && res.reason) || "Falha ao restaurar auto-backup.")}`);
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

    const body = openDialog("Configurações & Backups", "", "modal-md");
    renderSettingsBody(body);
  }

  /* --------------------------------------------------------------------------
     7. NAVEGAÇÃO INFERIOR MOBILE (5 DESTINOS FIXOS) & GAVETA MENU (3 SEÇÕES)
     -------------------------------------------------------------------------- */
  function getFichaSubRules(prof) {
    const st = getStore();
    const prereq = getPrereq();
    const activeProf = prof !== undefined ? prof : (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    const map = (prereq && typeof prereq.getProgressiveUnlockMap === "function")
      ? prereq.getProgressiveUnlockMap(activeProf)
      : { gmBypass: isGm, ficha: Boolean(activeProf), grimorio: false, companheiros: false, arsenal: false, reliquias: false, bancadas: false, titulos: false, codex: true, mestre: isGm };

    const chapMode = (uiState.chapterPrefs && uiState.chapterPrefs.mode) || "smart";
    const chapHidden = (uiState.chapterPrefs && uiState.chapterPrefs.hidden) || {};
    const allowChapter = (key, smartDefault) => {
      if (chapMode === "all") return true;
      if (chapMode === "custom") return !chapHidden[key];
      return Boolean(smartDefault);
    };

    return {
      "sub-ficha-status":       true,
      "sub-ficha-grimorio":     Boolean(activeProf) && allowChapter("grimorio", Boolean(map.grimorio)),
      "sub-ficha-companheiros": Boolean(activeProf) && allowChapter("companheiros", Boolean(map.companheiros)),
      "sub-ficha-inventario":   true,
      "sub-ficha-jornada":      allowChapter("jornada", true),
      "sub-ficha-cronica":      allowChapter("cronica", true)
    };
  }

  function syncMobileBottomNav() {
    const nav = global.document && global.document.getElementById("mobile-bottom-nav");
    const isCompact = Boolean(
      global.LIVRO_ALMA_STATUS &&
      typeof global.LIVRO_ALMA_STATUS.isCombatCompactMode === "function" &&
      global.LIVRO_ALMA_STATUS.isCombatCompactMode()
    );

    if (global.document && global.document.documentElement) {
      const combatActive = uiState.activeView === "view-ficha" && uiState.activeFichaSub === "sub-ficha-status" && isCompact;
      global.document.documentElement.dataset.combatCompact = combatActive ? "true" : "false";
    }
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.syncWakeLock === "function") {
      global.LIVRO_ALMA_TOUCH.syncWakeLock();
    }

    if (!nav) return;

    const rules = getFichaSubRules();
    const showGrimorio = Boolean(rules["sub-ficha-grimorio"]);
    const magiasBtn = nav.querySelector('.mbn-btn[data-mbn="magias"]');
    if (magiasBtn) {
      magiasBtn.classList.toggle("hidden", !showGrimorio);
      magiasBtn.setAttribute("aria-hidden", showGrimorio ? "false" : "true");
    }

    const activeSlot = (() => {
      if (uiState.activeView === "view-ficha") {
        if (uiState.activeFichaSub === "sub-ficha-status") return isCompact ? "combate" : "ficha";
        if (uiState.activeFichaSub === "sub-ficha-grimorio") return showGrimorio ? "magias" : "ficha";
        if (uiState.activeFichaSub === "sub-ficha-inventario") return "mochila";
        return "ficha";
      }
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
      : { arsenal: true, codex: true };
    const muted = isAudioMutedSafe();

    playSfx("click");

    const mesaTiles = [
      ...(prof ? [{ id: "gold",         iconName: "coins",   label: `Bolsa (${fmtPo(getProfileTotalGoldPo(prof))})` }] : []),
      ...(prof ? [{ id: "living_clock", iconName: "compass", label: "Relógio Vivo" }] : []),
      ...(prof ? [{ id: "short_rest",   iconName: "camp",    label: "Descanso Curto" }] : []),
      ...(prof ? [{ id: "long_rest",    iconName: "moon",    label: "Descanso Longo" }] : []),
      ...(prof ? [{ id: "sealed_inbox", iconName: "scroll",  label: "Cartas Seladas" }] : []),
      { id: "actions24", iconName: "swords", label: "Ações de Combate" },
      ...(isGm ? [{ id: "dice", iconName: "dice", label: "Dados do Mestre" }] : []),
      ...(prof ? [{ id: "hero_photo", iconName: "shield", label: "Retrato e Brasão" }] : [])
    ];

    const chapModeMenu = (uiState.chapterPrefs && uiState.chapterPrefs.mode) || "smart";
    const chapHiddenMenu = (uiState.chapterPrefs && uiState.chapterPrefs.hidden) || {};
    const showArsenalMenu = Boolean(prof) && (
      chapModeMenu === "all" ? true : (chapModeMenu === "custom" ? !chapHiddenMenu.arsenal : Boolean(map.arsenal))
    );

    const grimorioTiles = [
      { id: "home", iconName: "book", label: "Início (Perfis)" },
      ...(showArsenalMenu ? [{ id: "arsenal", iconName: "anvil", label: "Arsenal e Ofícios" }] : []),
      ...(isGm ? [{ id: "homebrew_ws", iconName: "quill", label: "Oficina Homebrew" }] : []),
      { id: "codex", iconName: "codex", label: "Códex de Regras" },
      { id: "qr", iconName: "qr", label: "Central QR" },
      { id: "drive_sync", iconName: "download", label: "Google Drive" },
      isGm
        ? { id: "mestre", iconName: "crown", label: "Hub do Mestre" }
        : { id: "gm_unlock", iconName: "lock", label: "Modo Mestre (PIN)" }
    ];

    const touchApi = global.LIVRO_ALMA_TOUCH;
    const prefTiles = [
      { id: "theme", iconName: "palette", label: `Temas (${getThemeLabel(uiState.themeMode).split(" ")[0]})` },
      ...(touchApi && touchApi.isWakeLockSupported() ? [{ id: "wakelock", iconName: "sun", label: touchApi.isWakeLockActive() ? "Tela Acesa: ON" : "Manter Tela Acesa" }] : []),
      ...(touchApi && touchApi.canShowInstallAction() ? [{ id: "install_pwa", iconName: "download", label: "Instalar App" }] : []),
      ...(prof ? [{ id: "print_sheet", iconName: "print", label: "Imprimir Ficha" }] : []),
      { id: "contrast", iconName: "eye", label: uiState.highContrast ? "Contraste: Ativo" : "Alto Contraste" },
      { id: "audio", iconName: muted ? "audioOff" : "audioOn", label: muted ? "Som: Mudo" : "Mesa de Som" },
      { id: "settings", iconName: "settings", label: "Configurações" }
    ];

    const renderGroup = (title, items) => {
      if (!items.length) return "";
      return `
        <div class="la-menu-group">
          <div class="la-menu-group-title">${esc(title)}</div>
          <div class="la-menu-grid">
            ${items.map((t) => `
              <button type="button" class="la-menu-tile" data-mm-act="${esc(t.id)}">
                <span style="display:inline-flex; flex-shrink:0;">${ico(t.iconName, 18, "gold")}</span>
                <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(t.label)}</span>
              </button>`).join("")}
          </div>
        </div>`;
    };

    const footerHtml = isGm
      ? `<button type="button" id="btn-mm-gm-lock" class="btn btn-wax full-width"><span style="display:inline-flex; align-items:center; gap:0.35rem;">${ico("lock", 14)} Trancar Hub do Mestre</span></button>`
      : "";

    openDrawer({
      kicker: prof && prof.character ? `${prof.character.name || "Herói"} • Nv. ${getTotalLevelSafe(prof)}` : "Livro da Alma",
      title: "Menu Rápido",
      bodyHtml: `
        ${renderGroup("Ações de Mesa", mesaTiles)}
        ${renderGroup("Grimório", grimorioTiles)}
        ${renderGroup("Preferências", prefTiles)}
      `,
      footerHtml,
      onBind: (body, footer) => {
        body.querySelectorAll("[data-mm-act]").forEach((btn) => {
          btn.onclick = () => {
            const act = btn.dataset.mmAct;
            closeDrawer();
            if (act === "home") switchView("view-home");
            else if (act === "hero_photo") {
              const heraldry = getHeraldryArt();
              if (heraldry && typeof heraldry.openCrestInspectorModal === "function") heraldry.openCrestInspectorModal(prof);
              else openHeroPhotoModal(prof);
            }
            else if (act === "gold") openGoldModal();
            else if (act === "arsenal") switchView("view-arsenal");
            else if (act === "codex") switchView("view-codex");
            else if (act === "mestre") switchView("view-mestre");
            else if (act === "gm_unlock") openGmPinModal();
            else if (act === "short_rest") openShortRestModal();
            else if (act === "long_rest") openLongRestModal();
            else if (act === "living_clock" && global.LIVRO_ALMA_CLOCK) global.LIVRO_ALMA_CLOCK.openClockModal();
            else if (act === "sealed_inbox" && global.LIVRO_ALMA_SEALED) global.LIVRO_ALMA_SEALED.openInboxModal(prof);
            else if (act === "homebrew_ws" && global.LIVRO_ALMA_HOMEBREW) global.LIVRO_ALMA_HOMEBREW.openWorkshopModal();
            else if (act === "drive_sync" && global.LIVRO_ALMA_DRIVE) global.LIVRO_ALMA_DRIVE.openDriveSyncModal();
            else if (act === "dice") openDiceDrawer();
            else if (act === "actions24") openActions2024Modal();
            else if (act === "qr") {
              const qr = getQr();
              if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
              else toast("Motor QR não carregado.");
            } else if (act === "settings") openSettingsModal();
            else if (act === "theme") openThemePickerModal();
            else if (act === "wakelock" && global.LIVRO_ALMA_TOUCH) global.LIVRO_ALMA_TOUCH.toggleManualWakeLock(true);
            else if (act === "install_pwa" && global.LIVRO_ALMA_TOUCH) global.LIVRO_ALMA_TOUCH.promptInstall();
            else if (act === "print_sheet") openPrintableSheetModal(prof);
            else if (act === "contrast") toggleHighContrast();
            else if (act === "audio") {
              const audio = getAudio();
              if (audio && typeof audio.openModal === "function") audio.openModal();
              else if (audio && typeof audio.toggleMute === "function") {
                const mNow = audio.toggleMute();
                applyVisualPreferences();
                toast(mNow ? "Som silenciado." : "Efeitos sonoros ativados.");
              }
            }
          };
        });
        const lockBtn = footer && footer.querySelector("#btn-mm-gm-lock");
        if (lockBtn) lockBtn.onclick = () => { closeDrawer(); quickLockGm(); };
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. DESABROCHAR PROGRESSIVO (SIDEBAR DESKTOP + ABAS LEGADAS + SUB-ABAS)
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
      : { gmBypass: isGm, ficha: Boolean(prof), grimorio: true, companheiros: true, arsenal: true, reliquias: true, bancadas: true, codex: true, mestre: isGm };

    const relBud = (prof && st && typeof st.getRelicAwakeningBudget === "function")
      ? st.getRelicAwakeningBudget(prof)
      : { purchasedCredits: 0, usedGraus: 0, ascensionRemaining: 0 };
    const showRelicsSub = Boolean(
      map.reliquias || relBud.purchasedCredits > 0 || relBud.usedGraus > 0 || relBud.ascensionRemaining > 0
    );

    const chapMode = (uiState.chapterPrefs && uiState.chapterPrefs.mode) || "smart";
    const chapHidden = (uiState.chapterPrefs && uiState.chapterPrefs.hidden) || {};
    const allowChapter = (key, smartDefault) => {
      if (chapMode === "all") return true;
      if (chapMode === "custom") return !chapHidden[key];
      return Boolean(smartDefault);
    };

    const showArsenal = allowChapter("arsenal", Boolean(map.arsenal || showRelicsSub));
    const showRelicsFinal = chapMode === "all" || (chapMode === "custom" ? !chapHidden.arsenal : showRelicsSub);
    const showBancadasFinal = chapMode === "all" || (chapMode === "custom" ? !chapHidden.arsenal : Boolean(map.bancadas));

    const navRules = {
      "view-home":    true,
      "view-ficha":   Boolean(prof),
      "view-arsenal": Boolean(prof && showArsenal),
      "view-codex":   Boolean(map.codex !== false),
      "view-mestre":  Boolean(isGm)
    };

    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => {
      const vid = tab.dataset.view;
      if (vid in navRules) tab.classList.toggle("hidden", !navRules[vid]);
      const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `tab:${vid}`);
      setBadgeOnButton(tab, Boolean(unseen && navRules[vid]));
    });

    global.document.querySelectorAll("#la-sb-nav .la-sb-item[data-sb-view]").forEach((btn) => {
      const vid = btn.dataset.sbView;
      const visible = vid === "view-mestre" ? true : (vid in navRules ? navRules[vid] : true);
      btn.classList.toggle("hidden", !visible);
      if (vid !== "view-mestre" && btn.dataset.sbCombat !== "1") {
        const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `tab:${vid}`);
        setBadgeOnButton(btn, Boolean(unseen && visible));
      }
    });

    const fichaSubRules = {
      "sub-ficha-status":       true,
      "sub-ficha-grimorio":     Boolean(prof) && allowChapter("grimorio", Boolean(map.grimorio)),
      "sub-ficha-companheiros": Boolean(prof) && allowChapter("companheiros", Boolean(map.companheiros)),
      "sub-ficha-inventario":   true,
      "sub-ficha-jornada":      allowChapter("jornada", true),
      "sub-ficha-cronica":      allowChapter("cronica", true)
    };

    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => {
      const sid = btn.dataset.fichaSub;
      if (sid in fichaSubRules) btn.classList.toggle("hidden", !fichaSubRules[sid]);
      const unseen = prof && st && typeof st.isBadgeUnseen === "function" && st.isBadgeUnseen(prof, `sub:${sid}`);
      const allowBadge = sid === "sub-ficha-cronica" ? Boolean(map.titulos) : Boolean(fichaSubRules[sid]);
      setBadgeOnButton(btn, Boolean(unseen && allowBadge));
    });

    const arsenalSubRules = {
      "sub-arsenal-forja":   showRelicsFinal,
      "sub-arsenal-bancada": showBancadasFinal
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
    if (fichaSubRules[uiState.activeFichaSub] === false) {
      uiState.activeFichaSub = "sub-ficha-status";
      global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) =>
        b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-status")
      );
      global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((pan) =>
        pan.classList.toggle("active", pan.id === "sub-ficha-status")
      );
    }
    if (uiState.activeView === "view-arsenal" && arsenalSubRules[uiState.activeArsenalSub] === false) {
      uiState.activeArsenalSub = showRelicsFinal ? "sub-arsenal-forja" : "sub-arsenal-bancada";
      global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((b) =>
        b.classList.toggle("active", b.dataset.arsenalSub === uiState.activeArsenalSub)
      );
      global.document.querySelectorAll("#view-arsenal .char-subpanel").forEach((pan) =>
        pan.classList.toggle("active", pan.id === uiState.activeArsenalSub)
      );
    }

    syncDesktopSidebarActive();
    syncMobileBottomNav();
  }

  function syncDesktopSidebarActive() {
    const isCompact = Boolean(
      global.LIVRO_ALMA_STATUS &&
      typeof global.LIVRO_ALMA_STATUS.isCombatCompactMode === "function" &&
      global.LIVRO_ALMA_STATUS.isCombatCompactMode()
    );
    const inCombatView = uiState.activeView === "view-ficha" && uiState.activeFichaSub === "sub-ficha-status" && isCompact;

    const nav = global.document && global.document.getElementById("la-sb-nav");
    if (nav) {
      nav.querySelectorAll(".la-sb-item[data-sb-view]").forEach((btn) => {
        const vid = btn.dataset.sbView;
        if (vid === "view-ficha") {
          btn.classList.toggle("active", uiState.activeView === "view-ficha" && !inCombatView);
        } else {
          btn.classList.toggle("active", uiState.activeView === vid);
        }
      });
      const sbCombat = global.document.getElementById("sb-item-combate");
      if (sbCombat) sbCombat.classList.toggle("active", inCombatView);
    }

    const modeSwitch = global.document && global.document.getElementById("la-ficha-mode-switch");
    const btnFull = global.document && global.document.getElementById("btn-ficha-mode-full");
    const btnCombat = global.document && global.document.getElementById("btn-ficha-mode-combat");
    if (modeSwitch) {
      const showMode = uiState.activeView === "view-ficha" && uiState.activeFichaSub === "sub-ficha-status";
      modeSwitch.style.visibility = showMode ? "visible" : "hidden";
      modeSwitch.style.pointerEvents = showMode ? "auto" : "none";
    }
    if (btnFull) btnFull.classList.toggle("active", !isCompact);
    if (btnCombat) btnCombat.classList.toggle("active", isCompact);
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
    const body = openDialog(`${next.kicker || "Novo Desbloqueio"}`, `
      <div class="ascension-hero-banner no-glossary">
        <div style="margin-bottom:0.35rem;">${ico("sparkle", 34, "gold")}</div>
        <div class="mini-label" style="margin-bottom:0.2rem;">${esc(next.kicker || "O Livro da Alma Desabrochou")}</div>
        <h3 style="margin:0.15rem 0 0.45rem;">${esc(next.title || "Mecânica Desbloqueada")}</h3>
        <p style="margin:0; font-size:0.92rem; line-height:1.5;">${esc(next.desc || "")}</p>
      </div>
      <div style="display:flex; justify-content:center; margin-top:0.65rem;">
        <button type="button" id="btn-unlock-ack" class="btn btn-gold">Explorar no Livro</button>
      </div>
    `, "modal-sm");

    if (body) {
      const ack = body.querySelector("#btn-unlock-ack");
      if (ack) ack.onclick = () => closeDialog();
    }
  }

  /* --------------------------------------------------------------------------
     9. RITUAL DE ASCENSÃO COMPLETO (MÉDIA FIXA OU DADO FÍSICO DA MESA)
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
    if (!st || !prof) { toast("Selecione um personagem primeiro."); return; }

    const prog = getXpProgressSafe(prof);
    const isGm = Boolean(typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
    if (prog.level >= 20) { toast("Este personagem já alcançou o Nível máximo (20)!"); return; }
    if (!prog.canLevelUp && !isGm) {
      toast(`Faltam <strong>${prog.xpRemaining.toLocaleString("pt-BR")} XP</strong> para o Nível ${prog.nextLevel} (ou aguarde um Marco do Mestre).`);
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
    const primaryDef = clsApi && clsApi.getClassById ? clsApi.getClassById(primaryEntry.classId) : null;
    const initialHitDie = Number(primaryDef && primaryDef.hitDie) || 8;
    const allClasses = clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const allowMulticlass = Boolean((typeof st.isRuleEnabled === "function" && st.isRuleEnabled("allowMulticlass")) || isGm);

    const modalState = {
      selectedClassId: primaryEntry.classId,
      hpMethod: "average",
      manualHpRoll: Math.floor(initialHitDie / 2) + 1,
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
      modalState.manualHpRoll = Math.max(1, Math.min(hitDie, parseInt(modalState.manualHpRoll, 10) || (Math.floor(hitDie / 2) + 1)));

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
      const manualPreview = st.rollLevelUpHp(hitDie, conMod, { method: "manual", manualRoll: modalState.manualHpRoll, isDwarf, hasTough });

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

      const body = openDialog(`Ritual de Ascensão — Nível ${prog.level} → ${prog.nextLevel}`, `
        <div class="no-glossary">
          <div class="ascension-hero-banner">
            <div style="margin-bottom:0.2rem;">${ico("sparkle", 28, "gold")}</div>
            <h3 style="margin:0.15rem 0;">${esc(prof.character.name)} ascende ao Nível ${prog.nextLevel}!</h3>
            <div class="muted-note">
              ${prog.pendingLevels > 1 ? `<strong>${prog.pendingLevels} níveis pendentes</strong> — concluiremos um nível por vez.` : "Revise o que você ganha e conclua suas escolhas abaixo."}
            </div>
            <div class="tag-list" style="justify-content:center; margin-top:0.4rem;">
              ${nextBp > curBp ? `<span class="badge badge-gold">BP: +${curBp} → +${nextBp}</span>` : `<span class="badge badge-ink">BP: +${nextBp}</span>`}
              ${nextTier.tier > curTier.tier ? `<span class="badge badge-arcane">${esc(nextTier.name)}!</span>` : ""}
              ${grantsAsi ? `<span class="badge badge-emerald">Marco: ASI / Talento / Relíquia</span>` : ""}
              ${grantsStyle ? `<span class="badge badge-steel">Estilo de Luta</span>` : ""}
              ${expertiseNeeded > 0 ? `<span class="badge badge-gold">+${expertiseNeeded} Especialização</span>` : ""}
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
                <optgroup label="Abrir Nova Classe (Multiclasse)">
                  ${multiclassCandidates.map((mc) => {
                    const chk = prereq && typeof prereq.checkMulticlassPrereq === "function"
                      ? prereq.checkMulticlassPrereq(prof, mc.id)
                      : { ok: true, reason: "" };
                    return `<option value="${esc(mc.id)}" ${norm(modalState.selectedClassId) === norm(mc.id) ? "selected" : ""} ${!chk.ok ? "disabled" : ""}>${esc(mc.name)} (d${mc.hitDie})${!chk.ok ? ` — ${esc(chk.reason)}` : ""}</option>`;
                  }).join("")}
                </optgroup>` : ""}
            </select>

            ${needsSubclass ? `
              <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
                <label for="asc-sub-sel" class="mini-label">Subclasse (Escolha Irreversível — Nv. ${nextClassLvl}):</label>
                ${subclasses.length ? `
                  <select id="asc-sub-sel" name="ascensionSubclass" style="width:100%; margin-top:0.25rem;">
                    ${subclasses.map((sc) => `<option value="${esc(sc.name)}" ${modalState.chosenSubclass === sc.name ? "selected" : ""}>${esc(sc.name)}${sc.summary ? ` — ${esc(sc.summary)}` : ""}</option>`).join("")}
                  </select>` : `
                  <input type="text" id="asc-sub-inp" name="ascensionSubclassCustom" value="${esc(modalState.chosenSubclass)}" placeholder="Informe o nome da Subclasse..." style="width:100%; margin-top:0.25rem;">`}
              </div>` : ""}

            ${(featsAtLvl.length || subFeatsAtLvl.length) ? `
              <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
                <div class="mini-label" style="margin-bottom:0.25rem;">Características recebidas neste nível:</div>
                <div style="display:flex; flex-direction:column; gap:0.25rem;">
                  ${featsAtLvl.map((f) => `<div style="font-size:0.79rem;"><strong>• ${esc(f.name)}:</strong> ${esc(f.desc || f.summary || "")}</div>`).join("")}
                  ${subFeatsAtLvl.map((sf) => `<div style="font-size:0.79rem; color:var(--arcane);"><strong>★ [${esc(effectiveSub)}] ${esc(sf.name)}:</strong> ${esc(sf.desc || "")}</div>`).join("")}
                </div>
              </div>` : ""}
          </div>

          <div class="parchment-box" style="margin-bottom:0.55rem;">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>2. Pontos de Vida do Nível (d${hitDie} • CON ${conMod >= 0 ? "+" : ""}${conMod})</strong>
              <div class="segmented">
                <button type="button" class="seg-btn ${modalState.hpMethod === "average" ? "active" : ""}" id="btn-asc-hp-avg">Média (+${avgPreview.gained})</button>
                <button type="button" class="seg-btn ${modalState.hpMethod === "manual" ? "active" : ""}" id="btn-asc-hp-manual">Dado Físico</button>
              </div>
            </div>

            ${modalState.hpMethod === "average" ? `
              <p class="muted-note" style="margin:0; font-size:0.8rem;">
                Fixo garantido: <strong>${avgPreview.finalRoll}</strong> + CON (${conMod >= 0 ? "+" : ""}${conMod})${avgPreview.extraFlat ? ` + Bônus (${avgPreview.extraFlat})` : ""} = <strong>+${avgPreview.gained} PV</strong>
                (Máx.: ${curHpMax} → <strong>${curHpMax + avgPreview.gained}</strong>).
              </p>` : `
              <div>
                <p class="muted-note" style="margin:0 0 0.4rem; font-size:0.78rem;">Role seu <strong>1d${hitDie}</strong> físico na mesa e informe abaixo o número obtido (sem somar CON):</p>
                <div class="inline-controls wrap" style="align-items:center;">
                  <label for="inp-asc-hp-manual" class="inline-field">
                    Resultado do d${hitDie}:
                    <input type="number" id="inp-asc-hp-manual" name="ascManualHpRoll" min="1" max="${hitDie}" value="${modalState.manualHpRoll}" style="width:74px;">
                  </label>
                  <span id="lbl-asc-manual-preview" class="badge badge-emerald">
                    +${manualPreview.gained} PV (Máx.: ${curHpMax} → ${curHpMax + manualPreview.gained})
                  </span>
                </div>
              </div>`}
          </div>

          ${expertiseNeeded > 0 ? `
            <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--gold);">
              <div class="box-header" style="margin-bottom:0.3rem;">
                <strong>Especialização em Perícias (escolha ${expertiseNeeded})</strong>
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
              <label for="asc-style-sel" class="mini-label">Estilo de Luta da Classe:</label>
              <select id="asc-style-sel" name="ascStyleSelect" style="width:100%; margin-top:0.25rem;">
                ${styleFeats.map((sf) => `<option value="${esc(sf.id)}" ${modalState.pickedStyleId === sf.id ? "selected" : ""}>${esc(sf.name)} — ${esc(sf.summary || "")}</option>`).join("")}
              </select>
            </div>` : ""}

          ${structuralChoices.map((feat) => {
            const curVal = modalState.pickedClassChoices[feat.choiceKey] || (feat.choices[0] && feat.choices[0].id) || "";
            modalState.pickedClassChoices[feat.choiceKey] = curVal;
            return `
              <div class="parchment-box" style="margin-bottom:0.55rem; border-color:var(--arcane);">
                <label for="asc-cc-${esc(feat.choiceKey)}" class="mini-label">Escolha de Classe — ${esc(feat.name)}:</label>
                <select id="asc-cc-${esc(feat.choiceKey)}" name="ascChoice_${esc(feat.choiceKey)}" data-asc-cc="${esc(feat.choiceKey)}" style="width:100%; margin-top:0.25rem;">
                  ${feat.choices.map((c) => `<option value="${esc(c.id)}" ${curVal === c.id ? "selected" : ""}>${esc(c.name)} — ${esc(c.summary || "")}</option>`).join("")}
                </select>
              </div>`;
          }).join("")}

          ${grantsAsi ? `
            <div class="parchment-box" style="margin-bottom:0.65rem; border-color:var(--emerald);">
              <div class="box-header" style="margin-bottom:0.35rem;">
                <strong>Marco de Evolução — Escolha 1 Via (${esc((clsDef && clsDef.name) || modalState.selectedClassId)} Nv. ${nextClassLvl})</strong>
              </div>
              <div class="segmented wrap" style="margin-bottom:0.5rem;">
                <button type="button" class="seg-btn ${modalState.milestoneKind === "asi" ? "active" : ""}" data-asc-mk="asi">+2 Atributos</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "feat" ? "active" : ""}" data-asc-mk="feat">Talento${prog.nextLevel >= 19 ? " / Épica" : ""}</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "relic" ? "active" : ""}" data-asc-mk="relic">Despertar Relíquia</button>
                <button type="button" class="seg-btn ${modalState.milestoneKind === "defer" ? "active" : ""}" data-asc-mk="defer">Decidir Depois</button>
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
                  <input type="text" id="asc-feat-search" name="ascFeatSearch" value="${esc(modalState.featSearch)}" placeholder="Filtrar talentos elegíveis (${eligibleFeats.length})..." style="width:100%; margin-bottom:0.35rem;">
                  <select id="asc-feat-sel" name="ascFeatSelect" style="width:100%;">
                    ${filteredFeats.length
                      ? filteredFeats.map((ft) => `<option value="${esc(ft.id)}" ${modalState.pickedFeatId === ft.id ? "selected" : ""}>${esc(ft.name)}</option>`).join("")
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
                      <option value="__reserve__" ${modalState.relicTargetItemId === "__reserve__" ? "selected" : ""}>Guardar +1 Crédito de Despertar (escolher item depois no Arsenal)</option>
                      ${relicEquipOpts.map((o) => `
                        <option value="${esc(o.id)}" ${modalState.relicTargetItemId === o.id ? "selected" : ""} ${!o.canNow ? "disabled" : ""}>
                          ${esc(o.name)} — Grau ${GRAU_ROMAN[o.curGrau]} → ${GRAU_ROMAN[o.nextGrau]}${o.reason ? ` (${esc(o.reason)})` : ""}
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
                <p class="muted-note" style="font-size:0.79rem; margin:0;">Você acumulará <strong>+1 Ponto de Evolução</strong> livre e poderá gastá-lo depois em <strong>Jornada</strong> ou em <strong>Arsenal → Despertar &amp; Relíquias</strong>.</p>` : ""}
            </div>` : ""}

          <div class="inline-controls" style="justify-content:space-between;">
            <button type="button" id="btn-asc-cancel" class="btn btn-ink">Depois</button>
            <button type="button" id="btn-asc-confirm" class="btn btn-wax">
              Confirmar Ascensão ao Nível ${prog.nextLevel}
            </button>
          </div>
        </div>
      `, "modal-md");

      if (!body) return;

      const clsSel = body.querySelector("#asc-class-sel");
      if (clsSel) {
        clsSel.onchange = (e) => {
          modalState.selectedClassId = e.target.value;
          const nextDef = clsApi && clsApi.getClassById ? clsApi.getClassById(modalState.selectedClassId) : null;
          const nextDie = Number(nextDef && nextDef.hitDie) || 8;
          modalState.manualHpRoll = Math.floor(nextDie / 2) + 1;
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
      const btnManualTab = body.querySelector("#btn-asc-hp-manual");
      if (btnAvg) btnAvg.onclick = () => { modalState.hpMethod = "average"; playSfx("click"); renderAscensionStep(); };
      if (btnManualTab) btnManualTab.onclick = () => { modalState.hpMethod = "manual"; playSfx("click"); renderAscensionStep(); };

      const inpManual = body.querySelector("#inp-asc-hp-manual");
      const lblManual = body.querySelector("#lbl-asc-manual-preview");
      if (inpManual) {
        inpManual.oninput = (e) => {
          const val = Math.max(1, Math.min(hitDie, parseInt(e.target.value, 10) || 1));
          modalState.manualHpRoll = val;
          const pv = st.rollLevelUpHp(hitDie, conMod, { method: "manual", manualRoll: val, isDwarf, hasTough });
          if (lblManual) lblManual.textContent = `+${pv.gained} PV (Máx.: ${curHpMax} → ${curHpMax + pv.gained})`;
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
        const finalHpPreview = modalState.hpMethod === "manual"
          ? st.rollLevelUpHp(hitDie, conMod, { method: "manual", manualRoll: modalState.manualHpRoll, isDwarf, hasTough })
          : avgPreview;

        if (!existingEntry && !isGm) {
          if (!allowMulticlass) { playSfx("jam"); toast("Multiclasse desativada nesta campanha."); return; }
          if (prereq && typeof prereq.checkMulticlassPrereq === "function") {
            const mcChk = prereq.checkMulticlassPrereq(prof, modalState.selectedClassId);
            if (mcChk && !mcChk.ok) { playSfx("jam"); toast(`${esc(mcChk.reason || "Pré-requisito de multiclasse não atendido.")}`); return; }
          }
        }

        if (needsSubclass && !modalState.chosenSubclass.trim()) {
          playSfx("jam");
          toast("Escolha uma Subclasse antes de confirmar este nível.");
          return;
        }

        if (expertiseNeeded > 0 && modalState.pickedExpertise.length < expertiseNeeded) {
          playSfx("jam");
          toast(`Escolha ${expertiseNeeded} perícia(s) para Especialização.`);
          return;
        }

        let milestoneChoice = null;
        if (grantsAsi && modalState.milestoneKind !== "defer") {
          if (modalState.milestoneKind === "asi") {
            const a1 = modalState.asiAttr1;
            const a2 = modalState.asiAttr2;
            if (a1 === a2 && (Number(finals[a1]) || 10) >= 19) {
              playSfx("jam");
              toast(`${a1} já está em ${finals[a1]} — escolha outro atributo para o 2º ponto (teto 20).`);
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
            if (!pickedFeatObj) { playSfx("jam"); toast("Selecione um Talento elegível."); return; }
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
          manualRoll: modalState.manualHpRoll,
          preRolledHp: finalHpPreview,
          expertiseSkills: modalState.pickedExpertise.slice(),
          fightingStyleFeat,
          classChoices: classChoicesPayload,
          milestoneChoice
        }, prof);

        if (!res || !res.ok) {
          playSfx("jam");
          toast(`${esc((res && res.reason) || "Não foi possível concluir a ascensão.")}`);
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

    const body = openDialog(`Ascensão Concluída — Nível ${res.newLevel}!`, `
      <div class="no-glossary">
        <div class="ascension-hero-banner">
          <div style="margin-bottom:0.2rem;">${ico("sparkle", 34, "gold")}</div>
          <h3 style="margin:0.2rem 0 0.35rem;">${esc(prof.character.name)} — Nível ${res.newLevel}</h3>
          <div class="tag-list" style="justify-content:center;">
            <span class="badge badge-emerald">+${hpGained} PV (Máx. ${prof.character.hpMax})</span>
            <span class="badge badge-gold">${esc(tierObj.name)}</span>
            ${res.earnedDeferredPoint ? `<span class="badge badge-arcane">+1 Ponto de Evolução guardado</span>` : ""}
          </div>
          ${summaries.length ? `
            <div class="tag-list" style="justify-content:center; margin-top:0.4rem;">
              ${summaries.map((s) => `<span class="tag-chip">✓ ${esc(s)}</span>`).join("")}
            </div>` : ""}
          <div class="ascension-quote">"${esc(quoteText)}"</div>
        </div>

        <div class="parchment-box" style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.65rem; padding:0.5rem 0.65rem;">
          <span class="muted-note" style="font-size:0.78rem;">Dica de segurança: guarde uma cópia atualizada da sua ficha após evoluir.</span>
          <button type="button" id="btn-cel-backup" class="btn btn-ink btn-sm">Backup (.json)</button>
        </div>

        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="inline-controls wrap">
            <button type="button" id="btn-cel-tree" class="btn btn-emerald btn-sm">Árvore da Alma</button>
            ${res.choseRelicCredit ? `<button type="button" id="btn-cel-relics" class="btn btn-wax btn-sm">Abrir Relíquias</button>` : ""}
          </div>
          ${res.remainingPendingLevels > 0
            ? `<button type="button" id="btn-cel-next-lvl" class="btn btn-gold btn-ascend-pulse">Ascender para o Nível ${res.newLevel + 1} (${res.remainingPendingLevels} restante[s])</button>`
            : `<button type="button" id="btn-cel-done" class="btn btn-gold">Continuar Aventura</button>`}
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
     10. SINCRONIZAÇÃO DUAL-UX (SIDEBAR COURO, FAIXA ILUSTRADA & HEADER MOBILE)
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

  function openHpAdjustDrawer(prof) {
    const st = getStore();
    if (!prof || !prof.character || !st) return;
    const ch = prof.character;
    const sheet = global.LIVRO_ALMA_SHEET || null;

    const renderBody = (body) => {
      if (!body) return;
      const snap = sheet && typeof sheet.buildSheetSnapshot === "function" ? sheet.buildSheetSnapshot(prof) : null;
      const hpMax = snap ? snap.hp.max : Math.max(1, Number(ch.hpMax) || 10);
      const hpCur = snap ? snap.hp.current : Math.max(0, Math.min(hpMax, Number(ch.hpCurrent) || 0));
      const hpTemp = snap ? snap.hp.temp : Math.max(0, Number(ch.hpTemp) || 0);
      const pct = Math.max(0, Math.min(100, Math.round((hpCur / Math.max(1, hpMax)) * 100)));
      const isBloodied = hpCur <= Math.floor(hpMax / 2);
      const ds = (snap && snap.hp && snap.hp.deathSaves) || { ok: 0, fail: 0 };

      body.innerHTML = `
        <div class="parchment-box" style="text-align:center;">
          <div class="mini-label">Pontos de Vida Atuais</div>
          <div class="la-hp-huge" style="margin:0.2rem 0 0.4rem;">${hpCur} <small>/ ${hpMax}</small>${hpTemp > 0 ? ` <small style="color:var(--la-gold-dark);">+${hpTemp} Temp</small>` : ""}</div>
          <div class="la-hp-track" style="height:8px; margin-bottom:0.65rem;">
            <div class="la-hp-fill${isBloodied || hpCur === 0 ? " bloodied" : ""}" style="width:${pct}%;"></div>
          </div>
          <div class="inline-controls wrap" style="justify-content:center; gap:0.35rem;">
            <button type="button" class="btn btn-ink btn-sm" data-dr-hp="-10">−10</button>
            <button type="button" class="btn btn-ink btn-sm" data-dr-hp="-5">−5</button>
            <button type="button" class="btn btn-ink btn-sm" data-dr-hp="-1">−1</button>
            <button type="button" class="btn btn-emerald btn-sm" data-dr-hp="1">+1</button>
            <button type="button" class="btn btn-emerald btn-sm" data-dr-hp="5">+5</button>
            <button type="button" class="btn btn-emerald btn-sm" data-dr-hp="10">+10</button>
          </div>
        </div>

        <div class="parchment-box">
          <div class="mini-label" style="margin-bottom:0.4rem;">Aplicar Valor Específico</div>
          <div class="inline-controls wrap" style="gap:0.4rem;">
            <label for="dr-hp-delta" class="inline-field">Valor:
              <input type="number" id="dr-hp-delta" min="1" value="5" style="width:76px;">
            </label>
            <button type="button" id="dr-btn-dmg" class="btn btn-wax btn-sm">− Dano</button>
            <button type="button" id="dr-btn-heal" class="btn btn-emerald btn-sm">+ Cura</button>
            <button type="button" id="dr-btn-temp" class="btn btn-gold btn-sm">+ Temp</button>
          </div>
        </div>

        <div class="parchment-box">
          <div class="mini-label" style="margin-bottom:0.35rem;">Ajuste de PV Máximo</div>
          <div class="inline-controls wrap" style="justify-content:space-between;">
            <label for="dr-hp-max" class="inline-field">PV Máx:
              <input type="number" id="dr-hp-max" min="1" value="${hpMax}" style="width:86px;">
            </label>
            <button type="button" id="dr-btn-full-hp" class="btn btn-ink btn-sm">Restaurar Máximo</button>
          </div>
        </div>

        ${hpCur === 0 ? `
          <div class="parchment-box" style="border-color:var(--la-wax);">
            <div class="mini-label" style="color:var(--la-wax); margin-bottom:0.4rem;">Testes contra a Morte</div>
            <div class="inline-controls wrap" style="justify-content:space-between;">
              <div class="inline-controls" style="gap:0.45rem;">
                <span style="font-size:0.8rem;">Sucessos: <strong>${ds.ok}/3</strong></span>
                <button type="button" id="dr-ds-ok" class="btn btn-emerald btn-sm">+1 ✓</button>
                <span style="font-size:0.8rem;">Falhas: <strong>${ds.fail}/3</strong></span>
                <button type="button" id="dr-ds-fail" class="btn btn-wax btn-sm">+1 ✕</button>
              </div>
              <button type="button" id="dr-ds-reset" class="btn btn-ink btn-sm">Zerar</button>
            </div>
          </div>` : ""}
      `;

      const commit = () => {
        st.syncCharacterCompatibility(prof);
        st.save("vitals:drawer-hp");
        st.notifyVitalsRecalc(prof, "vitals:drawer-hp");
        renderBody(body);
        renderAll();
      };

      const applyDelta = (delta) => {
        const vit = ch.vitals || (ch.vitals = {});
        const curMax = Math.max(1, Number(ch.hpMax) || 10);
        const curHp = Math.max(0, Math.min(curMax, Number(ch.hpCurrent) || 0));
        const curTemp = Math.max(0, Number(ch.hpTemp) || 0);
        if (delta < 0) {
          let rem = Math.abs(delta);
          const absorb = Math.min(curTemp, rem);
          ch.hpTemp = Math.max(0, curTemp - absorb);
          rem -= absorb;
          ch.hpCurrent = Math.max(0, curHp - rem);
          vit.hpTemp = ch.hpTemp;
          vit.hpCurrent = ch.hpCurrent;
          playSfx(ch.hpCurrent === 0 ? "jam" : "hit");
        } else if (delta > 0) {
          ch.hpCurrent = Math.min(curMax, curHp + delta);
          vit.hpCurrent = ch.hpCurrent;
          if (ch.hpCurrent > 0) {
            ch.deathSaves = { succ: 0, fail: 0 };
            vit.deathSaves = { ok: 0, fail: 0 };
          }
          playSfx("heal");
        }
        commit();
      };

      body.querySelectorAll("[data-dr-hp]").forEach((b) => {
        b.onclick = () => applyDelta(parseInt(b.dataset.drHp, 10) || 0);
      });
      const readVal = () => Math.max(1, parseInt((body.querySelector("#dr-hp-delta") || {}).value, 10) || 1);
      body.querySelector("#dr-btn-dmg").onclick = () => applyDelta(-readVal());
      body.querySelector("#dr-btn-heal").onclick = () => applyDelta(readVal());
      body.querySelector("#dr-btn-temp").onclick = () => {
        ch.hpTemp = Math.max(Number(ch.hpTemp) || 0, readVal());
        if (ch.vitals) ch.vitals.hpTemp = ch.hpTemp;
        playSfx("click");
        commit();
      };
      body.querySelector("#dr-hp-max").onchange = (e) => {
        ch.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
        if (ch.vitals) ch.vitals.hpMax = ch.hpMax;
        if (ch.hpCurrent > ch.hpMax) {
          ch.hpCurrent = ch.hpMax;
          if (ch.vitals) ch.vitals.hpCurrent = ch.hpMax;
        }
        commit();
      };
      body.querySelector("#dr-btn-full-hp").onclick = () => {
        ch.hpCurrent = Math.max(1, Number(ch.hpMax) || 10);
        if (ch.vitals) ch.vitals.hpCurrent = ch.hpCurrent;
        ch.deathSaves = { succ: 0, fail: 0 };
        if (ch.vitals) ch.vitals.deathSaves = { ok: 0, fail: 0 };
        playSfx("heal");
        commit();
      };
      const bOk = body.querySelector("#dr-ds-ok");
      const bFail = body.querySelector("#dr-ds-fail");
      const bReset = body.querySelector("#dr-ds-reset");
      if (bOk) bOk.onclick = () => {
        const vit = ch.vitals || (ch.vitals = {});
        const cur = vit.deathSaves || { ok: 0, fail: 0 };
        cur.ok = Math.min(3, (Number(cur.ok) || 0) + 1);
        vit.deathSaves = cur;
        ch.deathSaves = { succ: cur.ok, fail: cur.fail };
        playSfx("click");
        commit();
      };
      if (bFail) bFail.onclick = () => {
        const vit = ch.vitals || (ch.vitals = {});
        const cur = vit.deathSaves || { ok: 0, fail: 0 };
        cur.fail = Math.min(3, (Number(cur.fail) || 0) + 1);
        vit.deathSaves = cur;
        ch.deathSaves = { succ: cur.ok, fail: cur.fail };
        playSfx("jam");
        commit();
      };
      if (bReset) bReset.onclick = () => {
        const vit = ch.vitals || (ch.vitals = {});
        vit.deathSaves = { ok: 0, fail: 0 };
        ch.deathSaves = { succ: 0, fail: 0 };
        playSfx("click");
        commit();
      };
    };

    openDrawer({
      kicker: ch.name || "Personagem",
      title: "Pontos de Vida & Sobrevivência",
      onBind: (body) => renderBody(body)
    });
  }

  function openConditionsDrawer(prof) {
    const st = getStore();
    const sheet = global.LIVRO_ALMA_SHEET || null;
    const extraRules = global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null;
    if (!prof || !prof.character || !st || !sheet) return;
    const ch = prof.character;
    const humCondsDb = (extraRules && Array.isArray(extraRules.HUMANOID_CONDITIONS)) ? extraRules.HUMANOID_CONDITIONS : [];

    const renderBody = (body) => {
      if (!body) return;
      const snap = sheet.buildSheetSnapshot(prof);
      if (!snap) return;
      const exh = snap.conditions.exhaustion || 0;

      const unifiedConds = sheet.CONDITIONS_55E.map((c) => ({
        kind: "std",
        id: c.id,
        name: c.name,
        title: c.hint || "",
        on: (ch.conditions || []).includes(c.id)
      }));
      if (snap.rules.optCondicoesHumanoides && humCondsDb.length) {
        humCondsDb.forEach((hc) => {
          unifiedConds.push({
            kind: "hum",
            id: hc.id,
            name: hc.name,
            title: `${hc.summary || ""}${hc.cure ? ` • Cura: ${hc.cure}` : ""}`,
            on: (ch.humanoidConditions || []).some((x) => norm(x) === norm(hc.name) || norm(x) === norm(hc.id))
          });
        });
      }
      unifiedConds.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));

      body.innerHTML = `
        <div class="parchment-box">
          <div class="inline-controls wrap" style="justify-content:space-between;">
            <div>
              <strong>Exaustão: ${exh}/6</strong>
              ${exh > 0 ? `<div class="muted-note" style="font-size:0.76rem;">Penalidade atual: ${snap.conditions.d20Penalty} em testes d20</div>` : ""}
            </div>
            <div class="inline-controls" style="gap:0.3rem;">
              <button type="button" id="dr-exh-dec" class="btn btn-ink btn-sm" ${exh <= 0 ? "disabled" : ""}>−</button>
              <button type="button" id="dr-exh-inc" class="btn btn-wax btn-sm" ${exh >= 6 ? "disabled" : ""}>+</button>
            </div>
          </div>
        </div>

        <div class="parchment-box">
          <div class="mini-label" style="margin-bottom:0.45rem;">Condições Ativas (${snap.conditions.totalActiveCount})</div>
          <div class="tactical-checks">
            ${unifiedConds.map((c) => `
              <label class="check-pill" for="dr-${c.kind}-${esc(c.id)}" title="${esc(c.title)}" style="${c.on ? "border-color:var(--wax); background:rgba(141,29,34,0.14);" : ""}">
                <input type="checkbox" id="dr-${c.kind}-${esc(c.id)}" ${c.kind === "std" ? `data-dr-cond="${esc(c.id)}"` : `data-dr-hcond="${esc(c.name)}"`} ${c.on ? "checked" : ""}>
                <span>${esc(c.name)}</span>
              </label>`).join("")}
          </div>
        </div>
      `;

      const commit = () => {
        st.syncCharacterCompatibility(prof);
        st.save("vitals:drawer-conds");
        st.notifyVitalsRecalc(prof, "vitals:drawer-conds");
        renderBody(body);
        renderAll();
      };

      const bDec = body.querySelector("#dr-exh-dec");
      const bInc = body.querySelector("#dr-exh-inc");
      if (bDec) bDec.onclick = () => { ch.exhaustion = Math.max(0, exh - 1); if (ch.vitals) ch.vitals.exhaustion = ch.exhaustion; playSfx("click"); commit(); };
      if (bInc) bInc.onclick = () => { ch.exhaustion = Math.min(6, exh + 1); if (ch.vitals) ch.vitals.exhaustion = ch.exhaustion; playSfx("jam"); commit(); };

      body.querySelectorAll("[data-dr-cond]").forEach((chk) => {
        chk.onchange = () => {
          const cid = chk.dataset.drCond;
          if (!Array.isArray(ch.conditions)) ch.conditions = [];
          if (chk.checked) {
            if (!ch.conditions.includes(cid)) ch.conditions.push(cid);
          } else {
            ch.conditions = ch.conditions.filter((x) => x !== cid);
          }
          if (ch.vitals) ch.vitals.conditions = ch.conditions.slice();
          playSfx("click");
          commit();
        };
      });
      body.querySelectorAll("[data-dr-hcond]").forEach((chk) => {
        chk.onchange = () => {
          const cname = chk.dataset.drHcond;
          if (!Array.isArray(ch.humanoidConditions)) ch.humanoidConditions = [];
          if (chk.checked) {
            if (!ch.humanoidConditions.some((x) => norm(x) === norm(cname))) ch.humanoidConditions.push(cname);
          } else {
            ch.humanoidConditions = ch.humanoidConditions.filter((x) => norm(x) !== norm(cname));
          }
          playSfx("click");
          commit();
        };
      });
    };

    openDrawer({
      kicker: ch.name || "Personagem",
      title: "Condições & Exaustão",
      footerHtml: `<button type="button" id="dr-open-defenses" class="btn btn-ink btn-sm">Gerenciar Defesas</button>`,
      onBind: (body, footer) => {
        renderBody(body);
        const bDef = footer && footer.querySelector("#dr-open-defenses");
        if (bDef) {
          bDef.onclick = () => {
            closeDrawer();
            if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openDefensesModal === "function") {
              global.LIVRO_ALMA_STATUS.openDefensesModal(prof, () => renderAll());
            }
          };
        }
      }
    });
  }

  function renderFichaVitalsBar(prof) {
    const bar = global.document && global.document.getElementById("la-ficha-vitals-bar");
    if (!bar) return;
    /* Na aba Status, a ficha em 3 colunas já exibe o cartão iluminado VITAIS no centro;
       mantemos a faixa fixa nas abas secundárias (Grimório, Companheiros, Mochila, Jornada, Crônica) */
    if (!prof || !prof.character || uiState.activeView !== "view-ficha" || uiState.activeFichaSub === "sub-ficha-status") {
      bar.classList.remove("has-hero");
      bar.innerHTML = "";
      return;
    }

    const st = getStore();
    const sheet = global.LIVRO_ALMA_SHEET || null;
    const snap = sheet && typeof sheet.buildSheetSnapshot === "function" ? sheet.buildSheetSnapshot(prof) : null;
    const ch = prof.character;

    const vFallback = computeQuickVitals(prof);
    const hpCur = snap ? snap.hp.current : vFallback.hpCur;
    const hpMax = snap ? snap.hp.max : vFallback.hpMax;
    const hpTemp = snap ? snap.hp.temp : vFallback.hpTemp;
    const hpPct = snap ? snap.hp.pct : Math.max(0, Math.min(100, Math.round((Number(hpCur) / Math.max(1, Number(hpMax) || 1)) * 100)));
    const isBloodied = snap ? (snap.hp.isBloodied || snap.hp.current === 0) : vFallback.isBloodied;

    const acTotal = snap ? snap.ac.total : vFallback.ac;
    const acTip = snap ? snap.ac.breakdown : "Classe de Armadura";
    const initTotal = snap ? snap.initiative.total : 0;
    const initFmt = `${initTotal >= 0 ? "+" : ""}${initTotal}${snap && snap.initiative.advantage ? " ▲" : (snap && snap.initiative.disadvantage ? " ▼" : "")}`;
    const spdTotal = snap ? snap.speed.total : vFallback.speedM;
    const bpTotal = snap ? snap.bp : getBpSafe(getTotalLevelSafe(prof));
    const percPass = snap ? snap.passives.perception : 10;
    const hdAvail = snap ? snap.hitDice.available : getTotalLevelSafe(prof);
    const hdMax = snap ? snap.hitDice.max : getTotalLevelSafe(prof);
    const condCount = snap ? snap.conditions.totalActiveCount : 0;
    const exh = snap ? snap.conditions.exhaustion : 0;
    const hasAlert = condCount > 0 || exh > 0;

    bar.classList.add("has-hero");
    bar.innerHTML = `
      <div class="la-fvb-hp-cluster">
        <div class="la-fvb-hp-readout">
          <div class="la-fvb-hp-num${isBloodied ? " bloodied" : ""}">
            <span style="display:inline-flex; align-items:center; gap:0.25rem;">${ico("heart", 15, "wax")} ${hpCur}</span>
            <small>/ ${hpMax}${hpTemp > 0 ? ` (+${hpTemp}T)` : ""}</small>
          </div>
          <div class="la-fvb-hp-bar">
            <div class="la-fvb-hp-fill${isBloodied ? " bloodied" : ""}" style="width:${hpPct}%;"></div>
          </div>
        </div>
        <div class="la-fvb-hp-btns">
          <button type="button" class="la-fvb-step neg" data-fvb-hp="-5" title="Aplicar 5 de dano">−5</button>
          <button type="button" class="la-fvb-step neg" data-fvb-hp="-1" title="Aplicar 1 de dano">−1</button>
          <button type="button" class="la-fvb-step pos" data-fvb-hp="1" title="Curar 1 PV">+1</button>
          <button type="button" class="la-fvb-step pos" data-fvb-hp="5" title="Curar 5 PV">+5</button>
          <button type="button" id="btn-fvb-hp-adjust" class="la-fvb-step" title="Ajustar PV, Temp, Máximo e Morte">Ajustar</button>
        </div>
      </div>

      <div class="la-fvb-divider" aria-hidden="true"></div>

      <div class="la-fvb-stats">
        <button type="button" id="btn-fvb-ac" class="la-fvb-stat" title="${esc(acTip)} — clique para Defesas">
          <span class="la-fvb-lbl">CA</span>
          <span class="la-fvb-val">${acTotal}</span>
        </button>
        <div class="la-fvb-stat" title="${esc((snap && snap.initiative.breakdown) || "Iniciativa")}">
          <span class="la-fvb-lbl">Iniciativa</span>
          <span class="la-fvb-val">${initFmt}</span>
        </div>
        <div class="la-fvb-stat" title="${esc((snap && snap.speed.breakdown) || "Deslocamento")}">
          <span class="la-fvb-lbl">Desl.</span>
          <span class="la-fvb-val">${spdTotal} m</span>
        </div>
        <div class="la-fvb-stat" title="Bônus de Proficiência">
          <span class="la-fvb-lbl">BP</span>
          <span class="la-fvb-val">+${bpTotal}</span>
        </div>
        <div class="la-fvb-stat" title="Percepção Passiva">
          <span class="la-fvb-lbl">Perc. Pass.</span>
          <span class="la-fvb-val">${percPass}</span>
        </div>
        <div class="la-fvb-stat" title="Dados de Vida Disponíveis">
          <span class="la-fvb-lbl">DV</span>
          <span class="la-fvb-val">${hdAvail}/${hdMax}</span>
        </div>
      </div>

      <div class="la-fvb-right">
        <button type="button" id="btn-fvb-insp" class="btn btn-sm ${ch.inspiration ? "btn-gold" : "btn-ink"}" title="Alternar Inspiração Heroica" style="min-height:30px; padding:0.15rem 0.55rem;">
          <span style="display:inline-flex; align-items:center; gap:0.25rem;">${ico("star", 13, ch.inspiration ? "ink" : "gold")} ${ch.inspiration ? "Inspirado" : "Inspiração"}</span>
        </button>
        <button type="button" id="btn-fvb-conds" class="${hasAlert ? "la-fvb-cond-note" : "btn btn-ink btn-sm"}" title="Gerenciar Condições e Exaustão" style="${hasAlert ? "" : "min-height:30px; padding:0.15rem 0.55rem;"}">
          ${hasAlert ? `Condições (${condCount}${exh > 0 ? ` · Ex.${exh}` : ""})` : "Condições"}
        </button>
      </div>
    `;

    bar.querySelectorAll("[data-fvb-hp]").forEach((btn) => {
      btn.onclick = () => {
        const delta = parseInt(btn.dataset.fvbHp, 10) || 0;
        const vit = ch.vitals || (ch.vitals = {});
        const curMax = Math.max(1, Number(ch.hpMax) || 10);
        const curHp = Math.max(0, Math.min(curMax, Number(ch.hpCurrent) || 0));
        const curTemp = Math.max(0, Number(ch.hpTemp) || 0);
        if (delta < 0) {
          let rem = Math.abs(delta);
          const absorb = Math.min(curTemp, rem);
          ch.hpTemp = Math.max(0, curTemp - absorb);
          rem -= absorb;
          ch.hpCurrent = Math.max(0, curHp - rem);
          vit.hpTemp = ch.hpTemp;
          vit.hpCurrent = ch.hpCurrent;
          const concSpell = prof.spells && prof.spells.concentration;
          if (ch.hpCurrent === 0 && concSpell) {
            prof.spells.concentration = null;
            toast(`0 PV — Concentração em <strong>${esc(concSpell)}</strong> encerrada.`, 4200);
          } else if (concSpell && Math.abs(delta) > 0) {
            const rolls = global.LIVRO_ALMA_ROLLS;
            if (rolls && typeof rolls.openConcentrationCheckModal === "function") {
              setTimeout(() => rolls.openConcentrationCheckModal(prof, Math.abs(delta)), 40);
            } else {
              const concDc = Math.min(30, Math.max(10, Math.floor(Math.abs(delta) / 2)));
              toast(`<strong>Concentração (${esc(concSpell)}):</strong> role TR de CON <strong>CD ${concDc}</strong>!`, 4600);
            }
          }
          playSfx(ch.hpCurrent === 0 ? "jam" : "hit");
        } else if (delta > 0) {
          ch.hpCurrent = Math.min(curMax, curHp + delta);
          vit.hpCurrent = ch.hpCurrent;
          if (ch.hpCurrent > 0) {
            ch.deathSaves = { succ: 0, fail: 0 };
            vit.deathSaves = { ok: 0, fail: 0 };
          }
          playSfx("heal");
        }
        if (st) {
          st.syncCharacterCompatibility(prof);
          st.save("vitals:strip-hp");
          st.notifyVitalsRecalc(prof, "vitals:strip-hp");
        }
        renderAll();
      };
    });

    const bAdj = bar.querySelector("#btn-fvb-hp-adjust");
    if (bAdj) bAdj.onclick = () => { playSfx("click"); openHpAdjustDrawer(prof); };

    const bAc = bar.querySelector("#btn-fvb-ac");
    if (bAc) {
      bAc.onclick = () => {
        playSfx("click");
        if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openDefensesModal === "function") {
          global.LIVRO_ALMA_STATUS.openDefensesModal(prof, () => renderAll());
        }
      };
    }

    const bInsp = bar.querySelector("#btn-fvb-insp");
    if (bInsp) {
      bInsp.onclick = () => {
        ch.inspiration = !ch.inspiration;
        if (ch.vitals) ch.vitals.heroicInspiration = ch.inspiration;
        playSfx("click");
        if (st) {
          st.syncCharacterCompatibility(prof);
          st.save("vitals:strip-insp");
          st.notifyVitalsRecalc(prof, "vitals:strip-insp");
        }
        renderAll();
      };
    }

    const bConds = bar.querySelector("#btn-fvb-conds");
    if (bConds) bConds.onclick = () => { playSfx("click"); openConditionsDrawer(prof); };
  }

  function renderDesktopSidebarAndScroll(prof, isGm, v, xpProg) {
    const byId = (id) => global.document.getElementById(id);

    const sbAvatar = byId("la-sb-avatar-slot");
    const sbName = byId("la-sb-hero-name");
    const sbSub = byId("la-sb-hero-sub");
    const sbTierLbl = byId("la-sb-tier-label");
    const sbCrestBtn = byId("btn-sb-crest");
    const sbBolsaBtn = byId("sb-item-bolsa");
    const sbDescansoBtn = byId("sb-item-descanso");
    const sbCombateBtn = byId("sb-item-combate");
    const sbDiceNav = byId("sb-item-dice");

    const scrollTitle = byId("la-scroll-title");
    const scrollSub = byId("la-scroll-sub");
    const scrollCrest = byId("la-scroll-crest-slot");

    const tbSection = byId("la-tb-section");
    const tbSep = byId("la-tb-sep");
    const tbContext = byId("la-tb-context");
    const tbAscBtn = byId("btn-tb-ascend");
    const tbAscLbl = byId("tb-ascend-label");
    const tbGoldBtn = byId("btn-tb-gold");
    const tbGoldLbl = byId("tb-gold-label");
    const tbRestBtn = byId("btn-tb-rest");
    const tbRestPop = byId("la-tb-rest-popover");
    const tbDiceBtn = byId("btn-tb-dice");
    const tbGmLockBtn = byId("btn-tb-gm-lock");

    if (global.document && global.document.documentElement) {
      global.document.documentElement.dataset.heroBloodied = (prof && v && v.isBloodied) ? "true" : "false";
    }

    if (sbAvatar) {
      const avSize = uiState.sidebarCollapsed ? 40 : 112;
      sbAvatar.innerHTML = `<div class="la-sb-avatar-showcase" title="${prof ? "Clique para editar foto ou ver brasão" : "Selecione um personagem"}">${renderHeroAvatarUnified(prof, {
        size: avSize,
        showEditBadge: Boolean(prof && !uiState.sidebarCollapsed),
        clickableFrame: Boolean(prof),
        respectWildShape: false
      })}</div>`;
    }

    const viewTitles = {
      "view-home":    "Início",
      "view-wizard":  "Criação de Personagem",
      "view-ficha":   "Ficha",
      "view-arsenal": "Arsenal & Ofícios",
      "view-codex":   "Códex",
      "view-mestre":  "Hub do Mestre"
    };
    const fichaSubTitles = {
      "sub-ficha-status":       "Status",
      "sub-ficha-grimorio":     "Grimório",
      "sub-ficha-companheiros": "Companheiros",
      "sub-ficha-inventario":   "Mochila",
      "sub-ficha-jornada":      "Jornada",
      "sub-ficha-cronica":      "Crônica"
    };
    const arsenalSubTitles = {
      "sub-arsenal-forja":   "Relíquias",
      "sub-arsenal-bancada": "Bancadas"
    };

    if (tbSection) tbSection.textContent = viewTitles[uiState.activeView] || "Livro da Alma";
    if (scrollTitle) scrollTitle.textContent = "LIVRO DA ALMA";

    if (prof && prof.character) {
      const totalLvl = getTotalLevelSafe(prof);
      const tier = getBookTierSafe(prof);
      const spName = getProfileSpeciesName(prof);
      const clsSum = getProfileClassSummary(prof);
      const goldStr = fmtPo(getProfileTotalGoldPo(prof));
      const ready = Boolean(xpProg && xpProg.canLevelUp);

      if (sbName) sbName.textContent = prof.character.name || "Sem Nome";
      if (sbSub) sbSub.textContent = `${spName} • Nv. ${totalLvl}`;
      if (sbTierLbl) sbTierLbl.textContent = `Patamar ${BOOK_TIER_ROMAN[tier.tier] || "I"} · ${tier.name}`;
      if (sbCrestBtn) sbCrestBtn.classList.add("hidden");
      if (sbBolsaBtn) sbBolsaBtn.disabled = false;
      if (sbDescansoBtn) sbDescansoBtn.disabled = false;
      if (sbCombateBtn) sbCombateBtn.disabled = false;

      if (scrollSub) {
        const clsClean = String(clsSum || "").replace(/\s*\d+\s*$/, "").trim() || clsSum;
        const ascPart = ready
          ? ` <span class="la-scroll-sep">·</span> <button type="button" class="la-scroll-ascend-link" data-scroll-ascend="1" title="Ritual de Ascensão pronto">${ico("sparkle", 13, "gold")} Ascensão</button>`
          : "";
        scrollSub.innerHTML = `<span>${esc(prof.character.name || "Herói")}</span> <span class="la-scroll-sep">·</span> <span>${esc(spName)} ${esc(clsClean)}</span> <span class="la-scroll-sep">·</span> <span>Nível ${totalLvl}</span>${ascPart}`;
      }
      if (scrollCrest) {
        scrollCrest.innerHTML = renderHeroCrestHtml(prof, 78);
        scrollCrest.title = `Brasão de ${prof.character.name || "Herói"} — clique para inspecionar`;
      }

      if (tbContext) {
        let subPart = "";
        if (uiState.activeView === "view-ficha") {
          subPart = ` — ${fichaSubTitles[uiState.activeFichaSub] || "Status"}`;
        } else if (uiState.activeView === "view-arsenal") {
          subPart = ` — ${arsenalSubTitles[uiState.activeArsenalSub] || ""}`;
        }
        tbContext.textContent = `${prof.character.name || "Herói"} · ${clsSum}${subPart}`;
      }
      if (tbSep) tbSep.style.display = "";

      if (tbGoldLbl) tbGoldLbl.textContent = goldStr;
      if (tbGoldBtn) tbGoldBtn.disabled = false;
      if (tbRestBtn) tbRestBtn.disabled = false;
      const tbRestLbl = byId("tb-rest-label");
      if (tbRestLbl && global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.getNowInfo === "function") {
        const clkInfo = global.LIVRO_ALMA_CLOCK.getNowInfo();
        tbRestLbl.textContent = `D${clkInfo.day} · ${clkInfo.timeLabel}`;
      }
      const sbSealedBtn = byId("sb-item-sealed");
      if (sbSealedBtn) {
        sbSealedBtn.disabled = false;
        const unread = global.LIVRO_ALMA_SEALED && typeof global.LIVRO_ALMA_SEALED.getUnreadCount === "function"
          ? global.LIVRO_ALMA_SEALED.getUnreadCount(prof)
          : 0;
        const lbl = sbSealedBtn.querySelector(".la-sb-label");
        if (lbl) lbl.textContent = unread > 0 ? `Cartas Seladas (${unread})` : "Cartas Seladas";
      }
      if (tbAscBtn) {
        tbAscBtn.classList.toggle("hidden", !ready);
        if (ready && tbAscLbl) tbAscLbl.textContent = `Ascender Nv.${xpProg.nextLevel}`;
      }
    } else {
      if (sbName) sbName.textContent = "Nenhum Personagem";
      if (sbSub) sbSub.textContent = "Abra ou crie em Início";
      if (sbTierLbl) sbTierLbl.textContent = "";
      if (sbCrestBtn) sbCrestBtn.classList.add("hidden");
      if (sbBolsaBtn) sbBolsaBtn.disabled = true;
      if (sbDescansoBtn) sbDescansoBtn.disabled = true;
      const sbSealedBtn = byId("sb-item-sealed");
      if (sbSealedBtn) sbSealedBtn.disabled = true;
      if (sbCombateBtn) sbCombateBtn.disabled = true;

      if (scrollSub) scrollSub.textContent = "Grimório Pessoal · Abra ou crie um personagem em Início";
      if (scrollCrest) {
        scrollCrest.innerHTML = renderHeroCrestHtml(null, 74);
        scrollCrest.title = "Ir para Início e selecionar um personagem";
      }

      if (tbContext) tbContext.textContent = "Selecione ou crie um personagem";
      if (tbSep) tbSep.style.display = "";
      if (tbGoldLbl) tbGoldLbl.textContent = "0 po";
      if (tbGoldBtn) tbGoldBtn.disabled = true;
      if (tbRestBtn) tbRestBtn.disabled = true;
      if (tbRestPop) tbRestPop.classList.add("hidden");
      if (tbAscBtn) tbAscBtn.classList.add("hidden");
    }

    if (tbDiceBtn) tbDiceBtn.classList.toggle("hidden", !isGm);
    if (sbDiceNav) sbDiceNav.classList.toggle("hidden", !isGm);
    if (tbGmLockBtn) {
      tbGmLockBtn.innerHTML = ico(isGm ? "unlock" : "lock", 15);
      tbGmLockBtn.classList.toggle("active", isGm);
      tbGmLockBtn.title = isGm ? "Modo Mestre ativo — clique para trancar (PIN)" : "Desbloquear Modo Mestre (PIN)";
    }

    const sbGmLockBtn = byId("btn-sb-gm-lock");
    if (sbGmLockBtn) {
      sbGmLockBtn.innerHTML = ico(isGm ? "unlock" : "lock", 15);
      sbGmLockBtn.classList.toggle("active", isGm);
      sbGmLockBtn.title = isGm ? "Modo Mestre ativo — clique para trancar (PIN)" : "Desbloquear Modo Mestre (PIN)";
    }

    renderFichaVitalsBar(prof);
    syncDesktopSidebarActive();
  }

  function renderMobileHeader(prof, v, xpProg) {
    const byId = (id) => global.document.getElementById(id);
    const mhAvatar = byId("la-mh-avatar-slot");
    const mhName = byId("la-mh-name");
    const mhHp = byId("btn-mh-hp");
    const mhAc = byId("btn-mh-ac");
    const mhAsc = byId("btn-mh-ascend");

    if (mhAvatar) {
      mhAvatar.innerHTML = renderHeroAvatarUnified(prof, {
        size: 44,
        showEditBadge: false,
        clickableFrame: Boolean(prof),
        respectWildShape: true
      });
    }

    if (prof && prof.character) {
      const totalLvl = getTotalLevelSafe(prof);
      if (mhName) mhName.textContent = `${prof.character.name || "Herói"} · Nv. ${totalLvl}`;
      if (mhHp) {
        mhHp.innerHTML = `${ico("heart", 12, "wax")} <span>${v.hpCur}/${v.hpMax} PV</span>`;
        mhHp.classList.toggle("bloodied", v.isBloodied);
      }
      if (mhAc) mhAc.innerHTML = `${ico("shield", 12, "gold")} <span>CA ${v.ac}</span>`;
      if (mhAsc) {
        const ready = Boolean(xpProg && xpProg.canLevelUp);
        mhAsc.classList.toggle("hidden", !ready);
        if (ready) mhAsc.innerHTML = `${ico("sparkle", 11, "gold")} <span>Nv.${xpProg.nextLevel}</span>`;
      }
    } else {
      if (mhName) mhName.textContent = getVersionInfo().label;
      if (mhHp) mhHp.innerHTML = `<span>Sem herói ativo</span>`;
      if (mhAc) mhAc.innerHTML = `<span>CA —</span>`;
      if (mhAsc) mhAsc.classList.add("hidden");
    }
  }

  function renderHeaderAndChrome() {
    ensureHeaderDynamicButtons();
    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());

    const v = prof && prof.character ? computeQuickVitals(prof) : { hpCur: "—", hpMax: "—", hpTemp: 0, ac: "—", speedM: "—", isBloodied: false };
    const xpProg = prof && prof.character ? getXpProgressSafe(prof) : null;

    renderDesktopSidebarAndScroll(prof, isGm, v, xpProg);
    renderMobileHeader(prof, v, xpProg);

    const nameEl   = global.document.getElementById("hdr-hero-name");
    const subEl    = global.document.getElementById("hdr-hero-sub");
    const hpEl     = global.document.getElementById("hdr-hp-chip");
    const acEl     = global.document.getElementById("hdr-ac-chip");
    const spdEl    = global.document.getElementById("hdr-spd-chip");
    const goldEl   = global.document.getElementById("btn-hdr-gold");
    const ascendEl = global.document.getElementById("btn-hdr-ascend");

    if (prof && prof.character) {
      if (nameEl) nameEl.textContent = prof.character.name || "Sem Nome";
      if (subEl)  subEl.textContent  = `${getProfileSpeciesName(prof)} • ${getProfileClassSummary(prof)}`;
      if (hpEl) {
        hpEl.textContent = `${v.hpCur}/${v.hpMax}${v.hpTemp > 0 ? ` (+${v.hpTemp})` : ""} PV`;
        hpEl.classList.toggle("bloodied", v.isBloodied);
      }
      if (acEl)   acEl.textContent   = `CA ${v.ac}`;
      if (spdEl)  spdEl.textContent  = `${v.speedM} m`;
      if (goldEl) goldEl.textContent = `${fmtPo(getProfileTotalGoldPo(prof))}`;
      if (ascendEl) {
        const ready = Boolean(xpProg && xpProg.canLevelUp);
        ascendEl.classList.toggle("hidden", !ready);
        if (ready) ascendEl.textContent = `Ascender Nv.${xpProg.nextLevel}`;
      }
    } else {
      if (nameEl) nameEl.textContent = "Nenhum Personagem";
      if (subEl)  subEl.textContent  = "Crie ou selecione no Capítulo 0";
      if (hpEl)   { hpEl.textContent = "—/— PV"; hpEl.classList.remove("bloodied"); }
      if (acEl)   acEl.textContent   = "CA —";
      if (spdEl)  spdEl.textContent  = "— m";
      if (goldEl) goldEl.textContent = "0 po";
      if (ascendEl) ascendEl.classList.add("hidden");
    }

    const shortRestBtn = global.document.getElementById("btn-hdr-short-rest");
    const longRestBtn = global.document.getElementById("btn-hdr-long-rest");
    if (shortRestBtn) shortRestBtn.disabled = !prof;
    if (longRestBtn) longRestBtn.disabled = !prof;

    const diceBtn = global.document.getElementById("btn-hdr-dice");
    if (diceBtn) diceBtn.classList.toggle("hidden", !isGm);

    const gmBtn = global.document.getElementById("btn-hdr-gm");
    if (gmBtn) {
      gmBtn.classList.toggle("btn-gold", isGm);
      gmBtn.classList.toggle("btn-wax", !isGm);
    }

    const gmQuickLockBtn = global.document.getElementById("btn-hdr-gm-lock");
    if (gmQuickLockBtn) gmQuickLockBtn.classList.toggle("hidden", !isGm);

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
    toast("Hub do Mestre trancado com PIN (Modo Jogador ativo).");
    return true;
  }

  /* --------------------------------------------------------------------------
     11. MODAIS RÁPIDOS (OMNIBOX, DADOS MESTRE, DESCANSO 5.5e, MOEDAS, GM PIN)
     -------------------------------------------------------------------------- */
  function openOmnibox(initialQuery, initialCategory) {
    const sr = getSearch();
    if (sr && typeof sr.openOmnibox === "function") {
      sr.openOmnibox(initialQuery, initialCategory);
      return true;
    }
    toast("Motor de Busca Global não carregado.");
    return false;
  }

  function openDiceDrawer() {
    const st = getStore();
    if (!(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked())) {
      toast("A Central de Dados digital é exclusiva do <strong>Modo Mestre</strong>. Jogadores usam dados físicos na mesa.");
      return false;
    }
    const dice = getDice();
    if (dice && typeof dice.toggleDrawer === "function") {
      dice.toggleDrawer();
      return true;
    }
    toast("Central de Rolagens do Mestre não carregada.");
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

  function openShortRestModal(profOverride) {
    const st = getStore();
    const timeApi = getTime();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!prof || !prof.character) { toast("Selecione ou crie um personagem primeiro."); return; }

    if (timeApi && typeof timeApi.openShortRestModal === "function") {
      timeApi.openShortRestModal(prof);
      return;
    }

    const totalLvl = getTotalLevelSafe(prof);
    const spentVal = typeof prof.character.hitDiceSpent === "object"
      ? Object.values(prof.character.hitDiceSpent || {}).reduce((s, n) => s + (Number(n) || 0), 0)
      : (Number(prof.character.vitals && prof.character.vitals.hitDiceSpent) || 0);
    const availHd = Math.max(0, totalLvl - spentVal);
    const v = computeQuickVitals(prof);

    const body = openDialog("Descanso Curto", `
      <div class="no-glossary">
        <p class="muted-note" style="margin-top:0;">
          Recupere PV gastando <strong>Dados de Vida</strong> (rolados fisicamente na mesa) e recarregue recursos de Descanso Curto.
        </p>
        <div class="tag-list" style="margin-bottom:0.6rem;">
          <span class="badge badge-wax">PV: ${v.hpCur}/${v.hpMax}</span>
          <span class="badge badge-emerald">Dados de Vida disponíveis: ${availHd}/${totalLvl}</span>
        </div>
        <div class="field-pair" style="margin-bottom:0.7rem;">
          <label for="sr-hd-spend">Dados de Vida gastos
            <input type="number" id="sr-hd-spend" name="shortRestHdSpend" min="0" max="${availHd}" value="0">
          </label>
          <label for="sr-hp-heal">PV recuperados (dado físico + CON)
            <input type="number" id="sr-hp-heal" name="shortRestHpHeal" min="0" max="${Math.max(0, v.hpMax - v.hpCur)}" value="0">
          </label>
        </div>
        <div class="inline-controls" style="justify-content:flex-end;">
          <button type="button" id="btn-sr-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="button" id="btn-sr-confirm" class="btn btn-emerald">Concluir Descanso Curto</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-sr-cancel").onclick = closeDialog;
    body.querySelector("#btn-sr-confirm").onclick = () => {
      const hdSpend = Math.max(0, Math.min(availHd, parseInt(body.querySelector("#sr-hd-spend").value, 10) || 0));
      const hpHeal = Math.max(0, parseInt(body.querySelector("#sr-hp-heal").value, 10) || 0);

      if (hpHeal > 0) prof.character.hpCurrent = Math.min(v.hpMax, v.hpCur + hpHeal);
      if (hdSpend > 0 && prof.character.vitals) {
        prof.character.vitals.hitDiceSpent = Math.min(totalLvl, (Number(prof.character.vitals.hitDiceSpent) || 0) + hdSpend);
      }
      if (prof.spells) prof.spells.pactSlotsUsed = 0;

      if (timeApi && typeof timeApi.performShortRest === "function") {
        timeApi.performShortRest(prof, { hitDiceSpent: hdSpend, hpHealed: hpHeal, skipModal: true });
      } else {
        st.syncCharacterCompatibility(prof);
        if (typeof st.recordRestHistory === "function") {
          st.recordRestHistory({ kind: "short", profileId: prof.id, summary: `+${hpHeal} PV, ${hdSpend} DV gasto(s)` });
        } else {
          st.save("rest:short");
        }
      }

      playSfx("rest_short");
      closeDialog();
      renderAll();
      toast(`<strong>Descanso Curto</strong> concluído!${hpHeal > 0 ? ` (+${hpHeal} PV)` : ""}`);
    };
  }

  function openLongRestModal(profOverride) {
    const st = getStore();
    const timeApi = getTime();
    const prof = profOverride || (st && st.getActiveProfile ? st.getActiveProfile() : null);
    if (!prof || !prof.character) { toast("Selecione ou crie um personagem primeiro."); return; }

    if (timeApi && typeof timeApi.openLongRestModal === "function") {
      timeApi.openLongRestModal(prof);
      return;
    }

    const v = computeQuickVitals(prof);
    const curExh = Math.max(0, Number(prof.character.exhaustion) || 0);

    const body = openDialog("Descanso Longo", `
      <div class="no-glossary">
        <p class="muted-note" style="margin-top:0;">Ao concluir um <strong>Descanso Longo</strong>:</p>
        <ul style="margin:0.35rem 0 0.7rem 1.15rem; font-size:0.84rem; line-height:1.5;">
          <li>Restaura <strong>PV ao máximo</strong> (${v.hpCur} → <strong>${v.hpMax}</strong>) e zera testes contra morte.</li>
          <li>Recupera <strong>todos os Dados de Vida</strong> gastos.</li>
          <li>Recarrega <strong>espaços de magia</strong>, magia de pacto, usos inatos e recursos de classe.</li>
          ${curExh > 0 ? `<li>Reduz <strong>1 nível de Exaustão</strong> (${curExh} → ${curExh - 1}).</li>` : `<li>Exaustão atual: <strong>0</strong>.</li>`}
        </ul>
        <label class="check-pill" for="chk-lr-day" style="margin-bottom:0.7rem;">
          <input type="checkbox" id="chk-lr-day" name="longRestAdvanceDay" checked>
          <span>Avançar +1 dia no contador da Crônica</span>
        </label>
        <div class="inline-controls" style="justify-content:flex-end;">
          <button type="button" id="btn-lr-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="button" id="btn-lr-confirm" class="btn btn-gold">Concluir Descanso Longo</button>
        </div>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-lr-cancel").onclick = closeDialog;
    body.querySelector("#btn-lr-confirm").onclick = () => {
      const advanceDay = Boolean(body.querySelector("#chk-lr-day") && body.querySelector("#chk-lr-day").checked);

      if (timeApi && typeof timeApi.performLongRest === "function") {
        timeApi.performLongRest(prof, { advanceDay, skipModal: true });
      } else {
        prof.character.hpCurrent = v.hpMax;
        prof.character.hpTemp = 0;
        prof.character.deathSaves = { succ: 0, fail: 0 };
        prof.character.hitDiceSpent = {};
        if (prof.character.vitals) prof.character.vitals.hitDiceSpent = 0;
        if (curExh > 0) prof.character.exhaustion = Math.max(0, curExh - 1);
        if (prof.spells) {
          prof.spells.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          prof.spells.pactSlotsUsed = 0;
          prof.spells.arcanumUsed = {};
          prof.spells.innateUsesSpent = {};
          if (prof.spells.byClass && typeof prof.spells.byClass === "object") {
            Object.keys(prof.spells.byClass).forEach((cid) => {
              if (prof.spells.byClass[cid]) {
                prof.spells.byClass[cid].slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
                prof.spells.byClass[cid].pactSlotsUsed = 0;
              }
            });
          }
        }
        if (advanceDay) {
          const camp = st.getCampaign();
          if (camp) {
            if (!camp.time) camp.time = { day: 1 };
            camp.time.day = (Number(camp.time.day) || 1) + 1;
          }
        }
        st.syncCharacterCompatibility(prof);
        if (typeof st.recordRestHistory === "function") {
          st.recordRestHistory({ kind: "long", profileId: prof.id, summary: `PV cheios (${v.hpMax}), todos DV e magias restaurados` });
        } else {
          st.save("rest:long");
        }
      }

      playSfx("rest_long");
      closeDialog();
      renderAll();
      toast("<strong>Descanso Longo</strong> concluído! PV, Dados de Vida e recursos restaurados.");
    };
  }

  function openGoldModal() {
    const st = getStore();
    const econ = getEconomy();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (!prof) { toast("Selecione ou crie um personagem primeiro."); return; }

    const cur = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, (prof.inventory && prof.inventory.currencies) || {});
    const totalPo = getProfileTotalGoldPo(prof);

    const body = openDialog("Bolsa das 5 Moedas (PC / PP / PE / PO / PL)", `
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
            <button type="button" id="btn-gold-compact" class="btn btn-ink btn-sm">Compactar</button>
          </div>
          <button type="button" id="btn-gold-save" class="btn btn-gold">Salvar Moedas</button>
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
        toast(`${esc(r.message || "Moedas compactadas!")}`);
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
      toast(`Bolsa atualizada: <strong>${fmtPo(getProfileTotalGoldPo(prof))}</strong>.`);
    };
  }

  function openGmPinModal() {
    const st = getStore();
    if (!st) return;

    if (typeof st.isGmUnlocked === "function" && st.isGmUnlocked()) {
      quickLockGm();
      return;
    }

    const body = openDialog("Acesso ao Modo Mestre", `
      <div class="no-glossary">
        <p class="muted-note">Informe o PIN do Mestre para destravar o Hub do Mestre, Bestiário, Oficina de Encomendas, Dados do Mestre, Geradores, Títulos e controles da mesa (padrão inicial: <strong>1234</strong>).</p>
        <div class="inline-controls" style="margin-top:0.55rem;">
          <label for="gm-pin-input" class="inline-field" style="flex:1;">
            PIN:
            <input type="password" id="gm-pin-input" name="gmPinCode" placeholder="Digite o PIN..." autocomplete="off" style="flex:1;">
          </label>
          <button type="button" id="btn-gm-pin-submit" class="btn btn-gold">Desbloquear</button>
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
        toast(`${esc((res && res.reason) || "PIN incorreto.")}`);
        return;
      }
      playSfx("unlock");
      closeDialog();
      renderAll();
      toast("<strong>Modo Mestre desbloqueado!</strong> Clique no cadeado na barra lateral para trancar em 1 clique.");
    };
    body.querySelector("#btn-gm-pin-submit").onclick = submit;
    inp.onkeydown = (e) => { if (e.key === "Enter") submit(); };
    global.setTimeout(() => inp.focus(), 40);
  }

  /* --------------------------------------------------------------------------
     12. CAPÍTULO 0 — PERFIS COM FOTO/RETRATO DOURADO & ÍCONES AUTORAIS
     -------------------------------------------------------------------------- */
  function renderHomeView() {
    const st = getStore();
    const photoApi = getPortraitPhoto();
    const grid = global.document.getElementById("home-profiles-grid");
    const countBadge = global.document.getElementById("home-profile-count");
    const titleEl = global.document.getElementById("home-title");
    if (titleEl) titleEl.textContent = getVersionInfo().label;
    if (!grid || !st) return;

    const list = typeof st.getProfiles === "function" ? st.getProfiles() : [];
    const active = typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (countBadge) countBadge.textContent = `${list.length} ${list.length === 1 ? "perfil" : "perfis"}`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="parchment-box" style="grid-column:1/-1; text-align:center;">
          <h3>Nenhum personagem salvo ainda</h3>
          <p class="muted-note">Clique em <strong>Criar Novo Personagem</strong> acima ou importe um backup <code>.json</code> para começar sua jornada.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const isAct = active && active.id === p.id;
      const v = computeQuickVitals(p);
      const tier = getBookTierSafe(p);
      const xpProg = getXpProgressSafe(p);
      const avatarHtml = renderHeroAvatarUnified(p, {
        size: 54,
        showEditBadge: true,
        clickableFrame: true,
        editTitle: `Alterar foto de ${(p.character && p.character.name) || "personagem"}`
      });
      return `
        <article class="profile-card la-profile-card-v9 ${isAct ? "active-profile" : ""}">
          <div class="box-header" style="margin-bottom:0; align-items:center;">
            <div style="display:flex; align-items:center; gap:0.65rem; min-width:0; flex:1;">
              ${avatarHtml}
              <div style="min-width:0; flex:1;">
                <strong style="font-size:1rem;">${esc((p.character && p.character.name) || "Sem Nome")}</strong>
                <div class="muted-note" style="font-size:0.8rem;">${esc(getProfileSpeciesName(p))} · ${esc(getProfileClassSummary(p))}</div>
                <div class="muted-note" style="font-size:0.73rem;">${esc(tier.name)}</div>
              </div>
            </div>
            <div class="inline-controls">
              ${xpProg && xpProg.canLevelUp ? `<span class="badge badge-gold">Nv.${xpProg.nextLevel}!</span>` : ""}
              ${isAct ? `<span class="badge badge-wax">Ativo</span>` : ""}
            </div>
          </div>
          <div class="la-meta-line">
            <span style="display:inline-flex;align-items:center;gap:0.22rem;">${ico("heart", 13, "wax")} <strong>${v.hpCur}/${v.hpMax}</strong> PV</span>
            <span class="la-meta-dot">·</span>
            <span style="display:inline-flex;align-items:center;gap:0.22rem;">${ico("shield", 13, "gold")} CA <strong>${v.ac}</strong></span>
            <span class="la-meta-dot">·</span>
            <span>${v.speedM} m</span>
            <span class="la-meta-dot">·</span>
            <span style="display:inline-flex;align-items:center;gap:0.22rem;">${ico("coins", 13, "gold")} ${fmtPo(getProfileTotalGoldPo(p))}</span>
          </div>
          <div class="la-card-footer-split">
            <div class="la-bar-left">
              <button type="button" class="btn btn-wax btn-sm" data-open-profile="${esc(p.id)}">Abrir Ficha</button>
              <button type="button" class="btn btn-gold btn-sm" data-combat-profile="${esc(p.id)}" title="Abrir diretamente em Modo Combate">Combate</button>
            </div>
            <div class="la-bar-right">
              <button type="button" class="btn btn-ink btn-sm" data-share-profile="${esc(p.id)}" title="Compartilhar ficha (.json)">Exportar</button>
              <button type="button" class="btn btn-ink btn-sm" data-dup-profile="${esc(p.id)}" title="Duplicar perfil">Duplicar</button>
              <button type="button" class="btn btn-ink btn-sm" data-del-profile="${esc(p.id)}" title="Excluir perfil">✕</button>
            </div>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-profile]").forEach((btn) => {
      btn.onclick = () => { st.switchProfile(btn.dataset.openProfile); playSfx("page"); openFichaInMode(false); };
    });
    grid.querySelectorAll("[data-combat-profile]").forEach((btn) => {
      btn.onclick = () => { st.switchProfile(btn.dataset.combatProfile); playSfx("page"); openFichaInMode(true); };
    });
    grid.querySelectorAll("[data-share-profile]").forEach((btn) => {
      btn.onclick = () => shareOrExportBackup(btn.dataset.shareProfile);
    });
    grid.querySelectorAll("[data-dup-profile]").forEach((btn) => {
      btn.onclick = () => {
        const srcProf = list.find((x) => x.id === btn.dataset.dupProfile);
        const dup = st.duplicateProfile(btn.dataset.dupProfile);
        if (dup && dup.id && srcProf && photoApi && typeof photoApi.duplicatePhotoForProfile === "function") {
          photoApi.duplicatePhotoForProfile(srcProf, dup.id);
        }
        playSfx("click");
        renderHomeView();
        toast("Perfil duplicado com sucesso!");
      };
    });
    grid.querySelectorAll("[data-del-profile]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.delProfile;
        const target = list.find((x) => x.id === pid);
        const body = openDialog("Excluir Personagem", `
          <div class="no-glossary">
            <p>Deseja remover permanentemente <strong>${esc((target && target.character && target.character.name) || "este perfil")}</strong> deste dispositivo?</p>
            <p class="muted-note">Dica: exporte um Backup (.json) antes se quiser guardar uma cópia.</p>
            <div class="inline-controls" style="justify-content:flex-end; margin-top:0.75rem;">
              <button type="button" id="btn-del-cancel" class="btn btn-ink btn-sm">Cancelar</button>
              <button type="button" id="btn-del-confirm" class="btn btn-wax btn-sm">Confirmar Exclusão</button>
            </div>
          </div>
        `, "modal-sm");
        if (!body) return;
        body.querySelector("#btn-del-cancel").onclick = closeDialog;
        body.querySelector("#btn-del-confirm").onclick = () => {
          if (target && photoApi && typeof photoApi.clearPhoto === "function") {
            photoApi.clearPhoto(target, { silent: true });
          }
          st.deleteProfile(pid);
          playSfx("click");
          closeDialog();
          renderAll();
          toast("Personagem removido.");
        };
      };
    });
  }

  async function shareOrExportBackup(singleProfileId) {
    const st = getStore();
    if (!st) return;

    const isSingle = Boolean(singleProfileId);
    const payload = isSingle ? st.exportProfile(singleProfileId) : st.exportFullBackup();
    if (!payload) { toast("Nada para exportar."); return; }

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
            title: isSingle ? `Ficha — ${payload.profile.character.name}` : "Backup Livro da Alma",
            text: "Backup da ficha do Livro da Alma.",
            files: [file]
          });
          playSfx("coin");
          toast("Backup compartilhado!");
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
    toast(`Backup <strong>${esc(filename)}</strong> salvo!`);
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
          ? "Backup importado! Um <strong>auto-backup de segurança</strong> do estado anterior foi salvo nas Configurações."
          : "Backup importado e sincronizado com sucesso!");
      } catch (err) {
        playSfx("jam");
        toast(`Erro ao importar JSON: ${esc(err.message)}`);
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
    } else if (uiState.activeView === "view-codex") {
      if (global.LIVRO_ALMA_CODEX_UI && typeof global.LIVRO_ALMA_CODEX_UI.render === "function") global.LIVRO_ALMA_CODEX_UI.render(prof);
    } else if (uiState.activeView === "view-mestre") {
      if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.render === "function") global.LIVRO_ALMA_MESTRE_HUB.render(prof);
    }

    syncDesktopSidebarActive();
    syncMobileBottomNav();
    hydrateIcons(viewEl || global.document);
    bindAccordions(viewEl || global.document);

    if (viewEl) {
      const suite = getArtSuite();
      if (suite && typeof suite.hydrateElements === "function") suite.hydrateElements(viewEl);
      enhanceGlossary(viewEl);
    }
  }

  function renderFichaSubpanel(prof) {
    const sub = uiState.activeFichaSub;
    const container = global.document.getElementById(sub);
    if (!container) return;

    if (!prof) {
      container.innerHTML = `
        <div class="parchment-box" style="text-align:center;">
          <h3>Nenhum Personagem Selecionado</h3>
          <p class="muted-note">Crie ou abra um personagem no <strong>Capítulo 0</strong> para acessar sua ficha completa.</p>
          <button type="button" id="btn-empty-goto-home" class="btn btn-wax btn-sm" style="margin-top:0.5rem;">Ir para o Capítulo 0</button>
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

  function openFichaInMode(compactCombat) {
    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (!prof) {
      switchView("view-home");
      toast("Abra ou crie um personagem primeiro.");
      return;
    }
    if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.setCombatCompactMode === "function") {
      global.LIVRO_ALMA_STATUS.setCombatCompactMode(Boolean(compactCombat), { silent: true });
    }
    uiState.activeFichaSub = "sub-ficha-status";
    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-status"));
    global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-status"));
    switchView("view-ficha");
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
    let activeSec = null;
    global.document.querySelectorAll(".app-view").forEach((sec) => {
      const isTarget = sec.id === viewId;
      sec.classList.toggle("active", isTarget);
      if (isTarget) activeSec = sec;
    });
    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewId));

    playSfx("page");
    triggerPageTurn(activeSec);
    renderHeaderAndChrome();
    renderActiveView();
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.recordNavigation === "function") {
      global.LIVRO_ALMA_TOUCH.recordNavigation();
    }
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchFichaSub(subId) {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    const rules = getFichaSubRules(prof);
    if (subId in rules && !rules[subId]) {
      if (subId === "sub-ficha-grimorio") {
        toast("O Grimório desabrocha assim que o personagem aprende a conjurar magias ou truques.");
      } else if (subId === "sub-ficha-companheiros") {
        toast("A aba Companheiros desabrocha ao adquirir um animal/montaria ou habilidade de invocação.");
      }
      subId = "sub-ficha-status";
    }
    if (prof && st && typeof st.markBadgeSeen === "function") st.markBadgeSeen(prof, `sub:${subId}`);

    if (subId === "sub-ficha-status" && global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.setCombatCompactMode === "function") {
      global.LIVRO_ALMA_STATUS.setCombatCompactMode(false, { silent: true });
    }

    uiState.activeFichaSub = subId;
    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => btn.classList.toggle("active", btn.dataset.fichaSub === subId));
    let activePan = null;
    global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((pan) => {
      const isTarget = pan.id === subId;
      pan.classList.toggle("active", isTarget);
      if (isTarget) activePan = pan;
    });
    playSfx("page");
    triggerPageTurn(activePan);
    renderHeaderAndChrome();
    renderActiveView();
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.recordNavigation === "function") {
      global.LIVRO_ALMA_TOUCH.recordNavigation();
    }
  }

  function switchArsenalSub(subId) {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (prof && st && typeof st.markBadgeSeen === "function") st.markBadgeSeen(prof, `sub:${subId}`);

    uiState.activeArsenalSub = subId;
    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => btn.classList.toggle("active", btn.dataset.arsenalSub === subId));
    let activePan = null;
    global.document.querySelectorAll("#view-arsenal .char-subpanel").forEach((pan) => {
      const isTarget = pan.id === subId;
      pan.classList.toggle("active", isTarget);
      if (isTarget) activePan = pan;
    });
    playSfx("page");
    triggerPageTurn(activePan);
    renderHeaderAndChrome();
    renderActiveView();
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.recordNavigation === "function") {
      global.LIVRO_ALMA_TOUCH.recordNavigation();
    }
  }

  function renderAll() {
    renderHeaderAndChrome();
    renderActiveView();
    flushPendingUnlockModals();
  }

  /* --------------------------------------------------------------------------
     14. BINDING DUAL-UX (SIDEBAR COURO, HEADER MOBILE, FOTO & BOOTSTRAP)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    const byId = (id) => global.document.getElementById(id);

    if (byId("btn-sb-collapse")) byId("btn-sb-collapse").onclick = () => toggleSidebarCollapsed();
    if (byId("btn-tb-sidebar-toggle")) byId("btn-tb-sidebar-toggle").onclick = () => toggleSidebarCollapsed();
    if (byId("btn-home-install-pwa")) {
      byId("btn-home-install-pwa").onclick = () => {
        if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.promptInstall === "function") {
          global.LIVRO_ALMA_TOUCH.promptInstall();
        }
      };
    }

    if (byId("btn-sb-crest")) {
      byId("btn-sb-crest").onclick = () => {
        const st = getStore();
        const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
        if (!prof) { switchView("view-home"); return; }
        playSfx("page");
        const heraldry = getHeraldryArt();
        if (heraldry && typeof heraldry.openCrestInspectorModal === "function") {
          heraldry.openCrestInspectorModal(prof);
        } else {
          openHeroPhotoModal(prof);
        }
      };
    }

    global.document.querySelectorAll("#la-sb-nav .la-sb-item[data-sb-view]").forEach((btn) => {
      btn.onclick = () => {
        const vid = btn.dataset.sbView;
        playSfx("click");
        if (vid === "view-ficha") {
          openFichaInMode(false);
        } else {
          switchView(vid);
        }
      };
    });

    if (byId("sb-item-combate")) {
      byId("sb-item-combate").onclick = () => {
        playSfx("click");
        openFichaInMode(true);
      };
    }
    if (byId("sb-item-bolsa")) {
      byId("sb-item-bolsa").onclick = () => {
        playSfx("click");
        openGoldModal();
      };
    }
    if (byId("sb-item-descanso")) {
      byId("sb-item-descanso").onclick = () => {
        playSfx("click");
        if (global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.openClockModal === "function") {
          global.LIVRO_ALMA_CLOCK.openClockModal();
        } else {
          openShortRestModal();
        }
      };
    }
    if (byId("sb-item-sealed")) {
      byId("sb-item-sealed").onclick = () => {
        playSfx("click");
        if (global.LIVRO_ALMA_SEALED && typeof global.LIVRO_ALMA_SEALED.openInboxModal === "function") {
          global.LIVRO_ALMA_SEALED.openInboxModal();
        }
      };
    }

    const scrollSubEl = byId("la-scroll-sub");
    if (scrollSubEl) {
      scrollSubEl.addEventListener("click", (ev) => {
        const btn = ev.target && ev.target.closest ? ev.target.closest("[data-scroll-ascend]") : null;
        if (btn) {
          ev.preventDefault();
          openAscensionModal();
        }
      });
    }

    /* Barra Superior Fixa Desktop & Tablet */
    if (byId("btn-tb-ascend")) byId("btn-tb-ascend").onclick = () => openAscensionModal();
    if (byId("btn-tb-gold")) byId("btn-tb-gold").onclick = openGoldModal;
    if (byId("btn-tb-actions")) byId("btn-tb-actions").onclick = () => openActions2024Modal();
    if (byId("btn-tb-search")) byId("btn-tb-search").onclick = () => openOmnibox();
    if (byId("btn-tb-dice")) byId("btn-tb-dice").onclick = () => openDiceDrawer();
    if (byId("btn-tb-gm-lock")) byId("btn-tb-gm-lock").onclick = () => openGmPinModal();
    if (byId("btn-tb-qr")) {
      byId("btn-tb-qr").onclick = () => {
        const qr = getQr();
        if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
        else toast("Motor QR não carregado.");
      };
    }

    const tbRestBtn = byId("btn-tb-rest");
    const tbRestPop = byId("la-tb-rest-popover");
    const closeRestPop = () => {
      if (tbRestPop) tbRestPop.classList.add("hidden");
      if (tbRestBtn) tbRestBtn.setAttribute("aria-expanded", "false");
    };
    if (tbRestBtn && tbRestPop) {
      tbRestBtn.onclick = (ev) => {
        ev.stopPropagation();
        if (tbRestBtn.disabled) return;
        const willOpen = tbRestPop.classList.contains("hidden");
        tbRestPop.classList.toggle("hidden", !willOpen);
        tbRestBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        playSfx("click");
      };
      if (byId("btn-tb-living-clock")) {
        byId("btn-tb-living-clock").onclick = () => {
          closeRestPop();
          if (global.LIVRO_ALMA_CLOCK && typeof global.LIVRO_ALMA_CLOCK.openClockModal === "function") {
            global.LIVRO_ALMA_CLOCK.openClockModal();
          }
        };
      }
      if (byId("btn-tb-short-rest")) {
        byId("btn-tb-short-rest").onclick = () => { closeRestPop(); openShortRestModal(); };
      }
      if (byId("btn-tb-long-rest")) {
        byId("btn-tb-long-rest").onclick = () => { closeRestPop(); openLongRestModal(); };
      }
      global.document.addEventListener("click", (ev) => {
        if (!tbRestPop.classList.contains("hidden") && !tbRestPop.contains(ev.target) && ev.target !== tbRestBtn && !tbRestBtn.contains(ev.target)) {
          closeRestPop();
        }
      });
    }

    /* Alternador Completa | Combate na Ficha (Desktop & Tablet) */
    if (byId("btn-ficha-mode-full")) byId("btn-ficha-mode-full").onclick = () => { playSfx("click"); openFichaInMode(false); };
    if (byId("btn-ficha-mode-combat")) byId("btn-ficha-mode-combat").onclick = () => { playSfx("click"); openFichaInMode(true); };

    if (byId("sb-item-dice")) byId("sb-item-dice").onclick = () => { playSfx("click"); openDiceDrawer(); };
    if (byId("btn-sb-theme")) byId("btn-sb-theme").onclick = openThemePickerModal;
    if (byId("btn-sb-settings")) byId("btn-sb-settings").onclick = openSettingsModal;
    if (byId("btn-sb-search")) byId("btn-sb-search").onclick = () => openOmnibox();
    if (byId("btn-sb-actions")) byId("btn-sb-actions").onclick = () => openActions2024Modal();
    if (byId("btn-sb-print")) byId("btn-sb-print").onclick = () => openPrintableSheetModal();
    if (byId("btn-sb-gm-lock")) byId("btn-sb-gm-lock").onclick = () => openGmPinModal();
    if (byId("btn-sb-qr")) {
      byId("btn-sb-qr").onclick = () => {
        const qr = getQr();
        if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
        else toast("Motor QR não carregado.");
      };
    }

    const sbAudioBtn = byId("btn-sb-audio");
    if (sbAudioBtn) {
      sbAudioBtn.onclick = () => {
        const audio = getAudio();
        if (audio && typeof audio.openModal === "function") {
          playSfx("click");
          audio.openModal();
        } else if (audio && typeof audio.toggleMute === "function") {
          const mutedNow = audio.toggleMute();
          applyVisualPreferences();
          toast(mutedNow ? "Som silenciado." : "Efeitos sonoros ativados.");
        }
      };
      sbAudioBtn.oncontextmenu = (e) => {
        e.preventDefault();
        const audio = getAudio();
        if (audio && typeof audio.toggleMute === "function") {
          const mutedNow = audio.toggleMute();
          applyVisualPreferences();
          toast(mutedNow ? "Som silenciado." : "Efeitos sonoros ativados.");
        }
      };
    }

    const scrollCrestBtn = byId("la-scroll-crest-slot");
    if (scrollCrestBtn) {
      scrollCrestBtn.onclick = () => {
        const st = getStore();
        const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
        if (!prof) { switchView("view-home"); return; }
        playSfx("page");
        const heraldry = getHeraldryArt();
        if (heraldry && typeof heraldry.openCrestInspectorModal === "function") {
          heraldry.openCrestInspectorModal(prof);
        } else {
          openHeroPhotoModal(prof);
        }
      };
    }

    if (byId("btn-mh-hp")) byId("btn-mh-hp").onclick = () => { playSfx("click"); openFichaInMode(true); };
    if (byId("btn-mh-ac")) {
      byId("btn-mh-ac").onclick = () => {
        const st = getStore();
        const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
        playSfx("click");
        if (prof && global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openDefensesModal === "function") {
          global.LIVRO_ALMA_STATUS.openDefensesModal(prof, () => renderAll());
        } else {
          openFichaInMode(false);
        }
      };
    }
    if (byId("btn-mh-ascend")) byId("btn-mh-ascend").onclick = () => openAscensionModal();
    if (byId("btn-mh-search")) byId("btn-mh-search").onclick = () => openOmnibox();

    if (byId("btn-brand-home")) byId("btn-brand-home").onclick = () => switchView("view-home");
    if (byId("btn-hdr-search")) byId("btn-hdr-search").onclick = () => openOmnibox();
    if (byId("btn-hdr-dice")) byId("btn-hdr-dice").onclick = () => openDiceDrawer();
    if (byId("btn-hdr-actions24")) byId("btn-hdr-actions24").onclick = () => openActions2024Modal();
    if (byId("btn-hdr-gold")) byId("btn-hdr-gold").onclick = openGoldModal;
    if (byId("btn-hdr-short-rest")) byId("btn-hdr-short-rest").onclick = () => openShortRestModal();
    if (byId("btn-hdr-long-rest")) byId("btn-hdr-long-rest").onclick = () => openLongRestModal();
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

    if (byId("btn-hdr-gm-lock")) byId("btn-hdr-gm-lock").onclick = () => quickLockGm();
    if (byId("btn-pwa-reload")) byId("btn-pwa-reload").onclick = () => applyPwaUpdate(false);
    if (byId("btn-pwa-dismiss")) byId("btn-pwa-dismiss").onclick = () => hidePwaUpdateBanner(true);

    /* Barra Inferior Celular: Combate, Ficha, Magias, Mochila, Menu */
    global.document.querySelectorAll("#mobile-bottom-nav .mbn-btn[data-mbn]").forEach((btn) => {
      btn.onclick = () => {
        const slot = btn.dataset.mbn;
        const st = getStore();
        const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
        playSfx("click");

        if (slot === "combate") {
          openFichaInMode(true);
          return;
        }
        if (slot === "ficha") {
          openFichaInMode(false);
          return;
        }
        if (slot === "magias") {
          if (!prof) {
            switchView("view-home");
            toast("Abra ou crie um personagem primeiro.");
            return;
          }
          const rules = getFichaSubRules(prof);
          if (!rules["sub-ficha-grimorio"]) {
            toast("O Grimório desabrocha assim que o personagem aprende a conjurar magias ou truques.");
            return;
          }
          uiState.activeFichaSub = "sub-ficha-grimorio";
          global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-grimorio"));
          global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-grimorio"));
          switchView("view-ficha");
          return;
        }
        if (slot === "mochila") {
          if (!prof) {
            switchView("view-home");
            toast("Abra ou crie um personagem primeiro.");
            return;
          }
          uiState.activeFichaSub = "sub-ficha-inventario";
          global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((b) => b.classList.toggle("active", b.dataset.fichaSub === "sub-ficha-inventario"));
          global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((p) => p.classList.toggle("active", p.id === "sub-ficha-inventario"));
          switchView("view-ficha");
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
          applyVisualPreferences();
          toast(mutedNow ? "Som silenciado." : "Efeitos sonoros ativados.");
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
    if (byId("btn-home-drive-sync")) {
      byId("btn-home-drive-sync").onclick = () => {
        playSfx("click");
        if (global.LIVRO_ALMA_DRIVE && typeof global.LIVRO_ALMA_DRIVE.openDriveSyncModal === "function") {
          global.LIVRO_ALMA_DRIVE.openDriveSyncModal();
        }
      };
    }
    if (byId("btn-home-export-json")) byId("btn-home-export-json").onclick = () => shareOrExportBackup(null);
    if (byId("btn-home-import-json") && byId("input-home-import-json")) {
      byId("btn-home-import-json").onclick = () => byId("input-home-import-json").click();
      byId("input-home-import-json").onchange = (e) => {
        if (e.target.files && e.target.files[0]) handleImportBackupFile(e.target.files[0]);
        e.target.value = "";
      };
    }

    const triggerPhotoFromTarget = (triggerEl) => {
      const st = getStore();
      const pid = triggerEl.getAttribute("data-la-photo-prof");
      let targetProf = null;
      if (pid && st && typeof st.getProfiles === "function") {
        targetProf = st.getProfiles().find((p) => p && p.id === pid) || null;
      }
      if (!targetProf && st && typeof st.getActiveProfile === "function") {
        targetProf = st.getActiveProfile();
      }
      if (targetProf) openHeroPhotoModal(targetProf);
    };

    global.document.addEventListener("click", (ev) => {
      const trigger = ev.target && ev.target.closest ? ev.target.closest("[data-la-open-photo]") : null;
      if (!trigger) return;
      ev.stopPropagation();
      triggerPhotoFromTarget(trigger);
    });

    global.document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        closeRestPop();
        if (isDrawerOpen()) {
          closeDrawer();
          return;
        }
        if (isDialogOpen()) {
          closeDialog();
          return;
        }
      }
      if ((ev.key === "Enter" || ev.key === " ") && ev.target && ev.target.hasAttribute && ev.target.hasAttribute("data-la-open-photo")) {
        ev.preventDefault();
        triggerPhotoFromTarget(ev.target);
      }
    });

    if (byId("btn-la-drawer-close")) byId("btn-la-drawer-close").onclick = closeDrawer;
    if (byId("la-detail-drawer-backdrop")) {
      byId("la-detail-drawer-backdrop").onclick = (e) => {
        if (e.target === byId("la-detail-drawer-backdrop")) closeDrawer();
      };
    }

    if (byId("btn-app-modal-close")) byId("btn-app-modal-close").onclick = closeDialog;
    if (byId("app-modal-backdrop")) {
      byId("app-modal-backdrop").onclick = (e) => { if (e.target === byId("app-modal-backdrop")) closeDialog(); };
    }

    global.addEventListener("resize", () => {
      if (getLayoutMode() !== "auto") return;
      if (resizeTimer) global.clearTimeout(resizeTimer);
      resizeTimer = global.setTimeout(() => {
        const prev = global.document.documentElement.dataset.layoutResolved;
        const prevCol = global.document.documentElement.dataset.sidebarCollapsed;
        applyLayoutPreferences();
        const next = global.document.documentElement.dataset.layoutResolved;
        const nextCol = global.document.documentElement.dataset.sidebarCollapsed;
        if (prev !== next) renderAll();
        else if (prevCol !== nextCol) renderHeaderAndChrome();
      }, 110);
    });
  }

  function registerSubmodules() {
    const modules = [
      global.LIVRO_ALMA_WIZARD,
      global.LIVRO_ALMA_RELIQUIAS_UI,
      global.LIVRO_ALMA_BANCADAS_UI,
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
        "vitals:updated", "vitals:recalc", "economy:changed", "rest:recorded",
        "gm:changed", "titles:changed", "spells:changed", "inventory:changed",
        "xp:changed", "bloom:badge-changed", "relic:updated"
      ].forEach((ev) => {
        st.on(ev, () => renderHeaderAndChrome());
      });

      st.on("profile:portrait-changed", () => { renderAll(); });

      st.on("ui:prefs-changed", (ev) => {
        if (ev && ev.key === "combatCompactMode") {
          syncDesktopSidebarActive();
          syncMobileBottomNav();
        }
      });

      st.on("store:ready", () => { renderAll(); });
      st.on("profile:switched", () => { renderAll(); });
      st.on("store:restored", () => { renderAll(); });

      st.on("ascension:ready", (ev) => {
        renderHeaderAndChrome();
        playSfx("xp_ready");
        if (ev) {
          toast(`<strong>Ascensão disponível!</strong> Clique em <strong>Ascender Nv.${ev.nextLevel}</strong> para evoluir.`, 5000);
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
    hydrateIcons(global.document);
    renderAll();
    registerServiceWorker();
    if (global.LIVRO_ALMA_TOUCH && typeof global.LIVRO_ALMA_TOUCH.init === "function") {
      global.LIVRO_ALMA_TOUCH.init(API);
    }
  }

  /* --------------------------------------------------------------------------
     15. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SHELL` v8.2.0)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: SHELL_VERSION,
    getVersionInfo,
    getVersionShort,
    getArtSuiteReport,
    ico,
    hydrateIcons,
    getActiveView: () => uiState.activeView,
    getActiveFichaSub: () => uiState.activeFichaSub,
    getActiveArsenalSub: () => uiState.activeArsenalSub,
    getTreeLayout,
    setTreeLayout,
    isSvgExperience,
    getLayoutMode,
    getResolvedLayout,
    setLayoutMode,
    setSidebarCollapsed,
    toggleSidebarCollapsed,
    getMobileDensity,
    setMobileDensity,
    renderHeroAvatarUnified,
    renderHeroCrestHtml,
    openHeroPhotoModal,
    openFichaInMode,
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
    openThemePickerModal,
    openPrintableSheetModal,
    setThemeMode,
    cycleThemeMode,
    openOmnibox,
    openDiceDrawer,
    openActions2024Modal,
    openShortRestModal,
    openLongRestModal,
    openTimeModal: openShortRestModal,
    quickLockGm,
    checkPwaUpdates,
    applyPwaUpdate,
    querySwVersion,
    shareOrExportBackup,
    exportBackupJson: () => shareOrExportBackup(null),
    openDialog,
    closeDialog,
    openDrawer,
    closeDrawer,
    isDrawerOpen,
    getAccordionState,
    setAccordionState,
    bindAccordions,
    openHpAdjustDrawer,
    openConditionsDrawer,
    openGoldModal,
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
