/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 01: STORE CENTRAL & BARRAMENTO REATIVO
   Arquivo: js/core/store.js
   Responsabilidades:
     - Persistência IndexedDB (LivroDaAlmaV42DB) com fallback localStorage
     - Gestão multi-perfil isolada (criar, trocar, duplicar, importar, excluir)
     - Barramento de eventos reativo (ac:recalc, speed:recalc, inventory:changed,
       loadout:changed, profile:switched, decision:sealed/unsealed) — fix B3.1/B3.2
     - Decisões Irreversíveis Seladas estendidas para Grau de Relíquia (I–V) e
       Trilha Evolutiva (destravamento exclusivo no Modo Mestre) — fix B3.1
     - Grimório estruturado por classe (spells.byClass) — base para B5.1/B5.2
     - Estado completo da Oficina NPC v3.0 (artesãos, encomendas e log) — base B8
     - Preferências globais de UI/Acessibilidade (incl. Alto Contraste) — fix B0.4
     - Máquina do Tempo (Snapshots), Backup Total (.json) e delegação limpa para
       LIVRO_ALMA_ECONOMY (Entrega 02) e LIVRO_ALMA_ENCUMBRANCE (Entrega 03)
   ============================================================================ */

(function (global) {
  "use strict";

  const APP_VERSION = "4.2.0";
  const DB_NAME = "LivroDaAlmaV42DB";
  const DB_VERSION = 1;
  const IDB_STORE = "app_state";
  const IDB_KEY = "root_v42";
  const LS_KEY = "livro_da_alma_v42_state";
  const MAX_SNAPSHOTS = 25;

  // Tabela oficial D&D 5.5e (PHB 2024) — XP mínimo por Nível (1 a 20)
  const XP_THRESHOLDS = [
    0, 300, 900, 2700, 6500,
    14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000,
    195000, 225000, 265000, 305000, 355000
  ];

  // Regras padrão da campanha v4.2
  const DEFAULT_CAMPAIGN_RULES = {
    highLoot: true,                // Padrão v4.1/v4.2: +1 Atrib. nos Graus I, III e V
    optCriticosBrutais: false,     // 13 Tabelas d100 de Crítico Brutal
    optCondicoesHumanoides: false, // 11 Condições Humanoides Opcionais
    showTravelSupplies: false,     // Suprimentos diários de viagem
    countCoinWeight: false         // 50 moedas = 0,5 kg (opcional)
  };

  // Preferências globais de interface (aplicadas já na Tela Zero / Capítulo 0)
  const DEFAULT_UI_PREFS = {
    themeMode: "class_light",      // "class_light" | "class_dark" | "parchment"
    fontScale: 100,                // 90..125
    cleanFont: false,
    highContrast: false,           // B0.4: sincronizado com html[data-high-contrast]
    beginnerMode: true             // B0.4: ativa Glossário Vivo inline clicável
  };

  let state = null;
  let dbInstance = null;
  let storageBackend = "localStorage";
  let isReady = false;
  let saveTimer = null;
  const listeners = {};

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS PUROS & ACESSORES DE MOTORES DESACOPLADOS
     -------------------------------------------------------------------------- */
  function getEconomy() {
    return global.LIVRO_ALMA_ECONOMY || null;
  }

  function getEncumbrance() {
    return global.LIVRO_ALMA_ENCUMBRANCE || null;
  }

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return obj;
    }
  }

  function rollDie(sides) {
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(sides);
    }
    return Math.floor(Math.random() * Math.max(2, Number(sides) || 20)) + 1;
  }

  function genId(prefix) {
    const p = prefix || "id";
    const rnd = rollDie(999999).toString(36);
    return `${p}_${Date.now().toString(36)}_${rnd}`;
  }

  function nowShortBr() {
    try {
      const d = new Date();
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const hh = String(d.getHours()).padStart(2, "0");
      const mi = String(d.getMinutes()).padStart(2, "0");
      return `${dd}/${mm} ${hh}:${mi}`;
    } catch (_) {
      return "agora";
    }
  }

  function clamp(n, min, max) {
    const v = Number(n);
    if (Number.isNaN(v)) return min;
    return Math.max(min, Math.min(max, v));
  }

  /* --------------------------------------------------------------------------
     2. BARRAMENTO DE EVENTOS REATIVO (FIX B3.1 CA & B3.2 DESLOCAMENTO)
     -------------------------------------------------------------------------- */
  function on(eventName, handler) {
    if (!eventName || typeof handler !== "function") return () => {};
    if (!listeners[eventName]) listeners[eventName] = [];
    if (!listeners[eventName].includes(handler)) listeners[eventName].push(handler);
    return () => off(eventName, handler);
  }

  function off(eventName, handler) {
    const arr = listeners[eventName];
    if (!arr) return;
    const idx = arr.indexOf(handler);
    if (idx >= 0) arr.splice(idx, 1);
  }

  function emit(eventName, payload) {
    const arr = listeners[eventName];
    if (Array.isArray(arr)) {
      arr.slice().forEach((fn) => {
        try {
          fn(payload);
        } catch (err) {
          console.error(`[STORE:${eventName}]`, err);
        }
      });
    }
    if (eventName !== "*") {
      const wild = listeners["*"];
      if (Array.isArray(wild)) {
        wild.slice().forEach((fn) => {
          try {
            fn({ event: eventName, payload });
          } catch (_) {}
        });
      }
    }
  }

  function notifyVitalsRecalc(profile, reason) {
    const prof = profile || getActiveProfile();
    if (!prof) return;
    emit("ac:recalc", { profileId: prof.id, profile: prof, reason: reason || "vitals" });
    emit("speed:recalc", { profileId: prof.id, profile: prof, reason: reason || "vitals" });
  }

  function updateCachedVitals(profile, vitals) {
    const prof = profile || getActiveProfile();
    if (!prof || !prof.character || !vitals) return;
    let changed = false;
    if (vitals.ac != null && Number(vitals.ac) !== prof.character.cachedAC) {
      prof.character.cachedAC = Number(vitals.ac);
      changed = true;
    }
    if (vitals.acBreakdown != null) {
      prof.character.acBreakdown = String(vitals.acBreakdown);
    }
    if (vitals.speed != null && Number(vitals.speed) !== prof.character.cachedSpeed) {
      prof.character.cachedSpeed = Number(vitals.speed);
      changed = true;
    }
    if (vitals.speedBreakdown != null) {
      prof.character.speedBreakdown = String(vitals.speedBreakdown);
    }
    if (changed) {
      emit("vitals:updated", {
        profileId: prof.id,
        ac: prof.character.cachedAC,
        acBreakdown: prof.character.acBreakdown,
        speed: prof.character.cachedSpeed,
        speedBreakdown: prof.character.speedBreakdown
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. FÁBRICAS DE ESTADO (CAMPANHA, PERFIL, GRIMÓRIO POR CLASSE & RELÍQUIAS)
     -------------------------------------------------------------------------- */
  function createDefaultContainers() {
    return [
      { id: "cont_mochila", name: "Mochila", icon: "🎒", capacityKg: 35, weightless: false, carried: true },
      { id: "cont_cinto",   name: "Cinto & Bolsos", icon: "💼", capacityKg: 10, weightless: false, carried: true },
      { id: "cont_montaria",name: "Alforje / Montaria", icon: "🐎", capacityKg: 120, weightless: false, carried: false }
    ];
  }

  function createClassSpellbookEntry() {
    return {
      cantripIds: [],
      preparedIds: [],
      spellbookIds: [],
      alwaysPreparedIds: [],
      slotsUsed: [0, 0, 0, 0, 0, 0, 0, 0, 0],
      pactSlotsUsed: 0
    };
  }

  function createDefaultRelicRecord(itemId, baseMaterial) {
    return {
      itemId: itemId || "",
      grau: 0,
      sealedGrau: 0,              // B3.1: Grau selado (irreversível p/ jogador)
      trilhaId: null,
      sealedTrilhaId: null,       // B3.1: Trilha selada (irreversível p/ jogador)
      trilhaName: "",
      element: null,
      evoAttrChoices: {},         // { 1: "FOR", 2: "CON", ... }
      chargesSpent: 0,
      durabilityPenalty: 0,
      oilActiveUntilDay: 0,
      isMasterwork: false,
      isHaste: false,
      materials: [baseMaterial || "ferro"],
      elementiumType: "Fogo",
      modifications: [],
      enchantments: []
    };
  }

  function createDefaultArtisans() {
    if (global.GRIMORIO_NPCS_MONSTROS && typeof global.GRIMORIO_NPCS_MONSTROS.getDefaultArtisansCopy === "function") {
      return global.GRIMORIO_NPCS_MONSTROS.getDefaultArtisansCopy();
    }
    return [];
  }

  function createDefaultCampaign() {
    return {
      name: "Crônica do Livro da Alma",
      time: {
        day: 1,
        hour: 8,
        minute: 0,
        moonPhaseIdx: 0,
        weather: "Limpo"
      },
      rules: Object.assign({}, DEFAULT_CAMPAIGN_RULES),
      customTitles: [],
      partyRoster: [],
      artisans: createDefaultArtisans(),
      workshopOrders: [],
      workshopLog: []
    };
  }

  function createDefaultRootState() {
    return {
      version: APP_VERSION,
      gmPin: "1234",
      gmUnlocked: false,
      activeProfileId: null,
      uiPrefs: Object.assign({}, DEFAULT_UI_PREFS),
      campaign: createDefaultCampaign(),
      profiles: [],
      snapshots: []
    };
  }

  function createProfileObject(opts) {
    const o = opts || {};
    const id = o.id || genId("prof");
    const stamp = nowShortBr();

    return {
      id,
      createdAt: o.createdAt || stamp,
      updatedAt: stamp,
      wizardCompleted: Boolean(o.wizardCompleted),

      appearance: {
        coverTexture: o.coverTexture || "couro_antigo",
        waxSealIcon: o.waxSealIcon || "📖",
        motto: o.motto || "",
        portraitDataUrl: o.portraitDataUrl || "",
        themeMode: o.themeMode || "class_light",
        themeClassOverride: o.themeClassOverride || "auto"
      },

      character: {
        name: String(o.name || "Novo Aventureiro").trim() || "Novo Aventureiro",
        speciesId: o.speciesId || "humano",
        subraceId: o.subraceId || "",
        backgroundId: o.backgroundId || "guia",
        alignment: o.alignment || "Neutro e Bom",
        trinket: o.trinket || "",
        classes: Array.isArray(o.classes) ? deepClone(o.classes) : [],
        baseAttrs: Object.assign({ FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 }, o.baseAttrs || {}),
        originBonuses: Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, o.originBonuses || {}),
        asiBonuses: Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, o.asiBonuses || {}),
        hpCurrent: Number(o.hpCurrent) || 10,
        hpMax: Number(o.hpMax) || 10,
        hpTemp: 0,
        hitDiceSpent: {},
        deathSaves: { succ: 0, fail: 0 },
        inspiration: false,
        exhaustion: 0,
        conditions: [],
        humanoidConditions: [],
        skills: {},                 // { atletismo: 0|1|2 }
        saveProfs: [],              // ["FOR", "CON"]
        toolProfs: [],              // ["ferramentas_ferreiro", ...]
        instrumentProfs: [],        // ["inst_alaude", ...] — B2.5
        armorWeaponProfs: "",
        languages: "Comum",
        xp: Number(o.xp) || 0,
        xpMode: "xp",               // "xp" | "milestone"
        feats: [],
        customFeatures: [],
        sealedDecisions: {},        // { key: { title, value, classId, classLevel, sealedAt, kind } }
        gmOverrides: {},            // { ruleId: { title, reason, grantedAt } }
        unlockedMaterialIds: [],    // Tiers B–SS desbloqueados (Códex #033)
        classResources: {},         // { resId: { spent, maxOverride } }
        classState: {},             // Estado dinâmico por classe (Fúria, Postura, etc.)
        cachedAC: 10,
        acBreakdown: "Base 10 + DES 0",
        cachedSpeed: 9,
        speedBreakdown: "Base 9 m",
        turnEconomy: { action: false, bonus: false, reaction: false, moveUsed: 0 },
        macros: [],
        rollLog: []
      },

      spells: {
        manualCaster: false,
        castingAttrOverride: "AUTO",
        activeClassTab: null,
        byClass: {},                // B5.1/B5.2: grimórios isolados por classe
        slotsUsed: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        pactSlotsUsed: 0,
        arcanumUsed: {},
        innateUsesSpent: {},
        cantripIds: [],
        preparedIds: [],
        spellbookIds: [],
        extraAlwaysPrepared: [],
        metamagicIds: [],
        invocationIds: [],
        concentration: null,
        customSpells: []
      },

      inventory: {
        currencies: { pc: 0, pp: 0, pe: 0, po: Number(o.startGoldPo) || 0, pl: 0 },
        autoChange: true,
        orbs: { comum: 0, incomum: 0, raro: 0, muito_raro: 0, lendario: 0 },
        containers: createDefaultContainers(),
        activeContainerId: "cont_mochila",
        items: [],
        loadout: {
          mainHandId: null,
          offHandId: null,
          reserveId: null,
          armorId: null,
          shieldId: null,
          focusId: null
        },
        attunedIds: [],
        herbs: { verde: 0, azul: 0, vermelho: 0, amarelo: 0, branco: 0, preto: 0, marrom: 0 },
        oilUses: 0,
        supplies: { rations: 5, water: 2, torches: 5 },
        ammoCraftedStock: [],
        ammoStock: {},
        ammoModStock: {},
        powderStock: {}
      },

      relics: {
        activeItemId: null,
        byItemId: {},
        vault: []
      },

      crafting: {
        knownRecipes: {
          herbalismo: [],
          venenos: [],
          bombas: [],
          cozinha: [],
          artifice: []
        },
        log: []
      },

      companions: [],
      titles: [],

      chronicle: {
        timeline: [],
        oathsScars: [],
        bio: "",
        quests: [],
        sessions: [],
        documents: [],
        npcsLocs: []
      },

      arena: {
        scenarioId: "dojo",
        log: [],
        stats: { rounds: 0, totalDamage: 0, hits: 0, misses: 0, crits: 0 }
      }
    };
  }

  /* --------------------------------------------------------------------------
     4. NORMALIZAÇÃO & MIGRAÇÃO SEGURA DE PERFIS/ESTADO (v4.0/v4.1 → v4.2)
     -------------------------------------------------------------------------- */
  function normalizeProfile(raw) {
    const base = createProfileObject({ id: raw && raw.id, name: raw && raw.character && raw.character.name });
    if (!raw || typeof raw !== "object") return base;

    base.createdAt = raw.createdAt || base.createdAt;
    base.updatedAt = raw.updatedAt || base.updatedAt;
    base.wizardCompleted = Boolean(raw.wizardCompleted);

    if (raw.appearance) Object.assign(base.appearance, raw.appearance);
    if (raw.character) {
      Object.assign(base.character, raw.character);
      if (!Array.isArray(base.character.classes)) base.character.classes = [];
      if (!Array.isArray(base.character.toolProfs)) base.character.toolProfs = [];
      if (!Array.isArray(base.character.instrumentProfs)) base.character.instrumentProfs = [];
      if (!Array.isArray(base.character.conditions)) base.character.conditions = [];
      if (!Array.isArray(base.character.humanoidConditions)) base.character.humanoidConditions = [];
      if (!Array.isArray(base.character.feats)) base.character.feats = [];
      if (!Array.isArray(base.character.customFeatures)) base.character.customFeatures = [];
      if (!Array.isArray(base.character.unlockedMaterialIds)) base.character.unlockedMaterialIds = [];
      if (!Array.isArray(base.character.macros)) base.character.macros = [];
      if (!Array.isArray(base.character.rollLog)) base.character.rollLog = [];
      if (!base.character.sealedDecisions || typeof base.character.sealedDecisions !== "object") base.character.sealedDecisions = {};
      if (!base.character.gmOverrides || typeof base.character.gmOverrides !== "object") base.character.gmOverrides = {};
      if (!base.character.classResources || typeof base.character.classResources !== "object") base.character.classResources = {};
      if (!base.character.classState || typeof base.character.classState !== "object") base.character.classState = {};
      if (!base.character.deathSaves) base.character.deathSaves = { succ: 0, fail: 0 };
      if (!base.character.turnEconomy) base.character.turnEconomy = { action: false, bonus: false, reaction: false, moveUsed: 0 };
    }

    if (raw.spells) {
      Object.assign(base.spells, raw.spells);
      if (!base.spells.byClass || typeof base.spells.byClass !== "object") base.spells.byClass = {};
      if (!Array.isArray(base.spells.slotsUsed) || base.spells.slotsUsed.length !== 9) {
        base.spells.slotsUsed = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      }
    }

    if (raw.inventory) {
      Object.assign(base.inventory, raw.inventory);
      base.inventory.currencies = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, raw.inventory.currencies || {});
      base.inventory.orbs = Object.assign({ comum: 0, incomum: 0, raro: 0, muito_raro: 0, lendario: 0 }, raw.inventory.orbs || {});
      base.inventory.loadout = Object.assign({ mainHandId: null, offHandId: null, reserveId: null, armorId: null, shieldId: null, focusId: null }, raw.inventory.loadout || {});
      base.inventory.herbs = Object.assign({ verde: 0, azul: 0, vermelho: 0, amarelo: 0, branco: 0, preto: 0, marrom: 0 }, raw.inventory.herbs || {});
      base.inventory.supplies = Object.assign({ rations: 5, water: 2, torches: 5 }, raw.inventory.supplies || {});
      if (!Array.isArray(base.inventory.containers) || !base.inventory.containers.length) base.inventory.containers = createDefaultContainers();
      if (!Array.isArray(base.inventory.items)) base.inventory.items = [];
      if (!Array.isArray(base.inventory.attunedIds)) base.inventory.attunedIds = [];
    }

    if (raw.relics) {
      Object.assign(base.relics, raw.relics);
      if (!base.relics.byItemId || typeof base.relics.byItemId !== "object") base.relics.byItemId = {};
      if (!Array.isArray(base.relics.vault)) base.relics.vault = [];
      // Garante campos de selamento irreversível em relíquias migradas (B3.1)
      Object.keys(base.relics.byItemId).forEach((k) => {
        const rec = Object.assign(createDefaultRelicRecord(k), base.relics.byItemId[k] || {});
        if ((rec.grau || 0) > (rec.sealedGrau || 0)) rec.sealedGrau = rec.grau;
        if (rec.trilhaId && !rec.sealedTrilhaId) rec.sealedTrilhaId = rec.trilhaId;
        base.relics.byItemId[k] = rec;
      });
    }

    if (raw.crafting) {
      Object.assign(base.crafting, raw.crafting);
      base.crafting.knownRecipes = Object.assign(
        { herbalismo: [], venenos: [], bombas: [], cozinha: [], artifice: [] },
        raw.crafting.knownRecipes || {}
      );
      if (!Array.isArray(base.crafting.log)) base.crafting.log = [];
    }

    if (Array.isArray(raw.companions)) base.companions = deepClone(raw.companions);
    if (Array.isArray(raw.titles)) base.titles = deepClone(raw.titles);
    if (raw.chronicle) Object.assign(base.chronicle, raw.chronicle);
    if (raw.arena) Object.assign(base.arena, raw.arena);

    return base;
  }

  function normalizeRootState(raw) {
    const root = createDefaultRootState();
    if (!raw || typeof raw !== "object") return root;

    root.version = APP_VERSION;
    root.gmPin = String(raw.gmPin || "1234");
    root.gmUnlocked = Boolean(raw.gmUnlocked);
    root.uiPrefs = Object.assign({}, DEFAULT_UI_PREFS, raw.uiPrefs || {});

    if (raw.campaign) {
      root.campaign = Object.assign(createDefaultCampaign(), raw.campaign);
      root.campaign.time = Object.assign({ day: 1, hour: 8, minute: 0, moonPhaseIdx: 0, weather: "Limpo" }, raw.campaign.time || {});
      root.campaign.rules = Object.assign({}, DEFAULT_CAMPAIGN_RULES, raw.campaign.rules || {});
      if (!Array.isArray(root.campaign.artisans) || !root.campaign.artisans.length) {
        root.campaign.artisans = createDefaultArtisans();
      }
      if (!Array.isArray(root.campaign.workshopOrders)) root.campaign.workshopOrders = [];
      if (!Array.isArray(root.campaign.workshopLog)) root.campaign.workshopLog = [];
      if (!Array.isArray(root.campaign.partyRoster)) root.campaign.partyRoster = [];
      if (!Array.isArray(root.campaign.customTitles)) root.campaign.customTitles = [];
    }

    root.profiles = Array.isArray(raw.profiles) ? raw.profiles.map(normalizeProfile) : [];
    root.snapshots = Array.isArray(raw.snapshots) ? raw.snapshots.slice(0, MAX_SNAPSHOTS) : [];

    if (raw.activeProfileId && root.profiles.some((p) => p.id === raw.activeProfileId)) {
      root.activeProfileId = raw.activeProfileId;
    } else {
      root.activeProfileId = root.profiles.length ? root.profiles[0].id : null;
    }

    return root;
  }

  /* --------------------------------------------------------------------------
     5. CAMADA DE PERSISTÊNCIA (INDEXEDDB COM FALLBACK LOCALSTORAGE)
     -------------------------------------------------------------------------- */
  function openIdb() {
    return new Promise((resolve) => {
      if (!global.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = (ev) => resolve(ev.target.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function idbRead(db) {
    return new Promise((resolve) => {
      if (!db) { resolve(null); return; }
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function idbWrite(db, data) {
    return new Promise((resolve) => {
      if (!db) { resolve(false); return; }
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(data, IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  function lsRead() {
    try {
      const txt = global.localStorage.getItem(LS_KEY);
      return txt ? JSON.parse(txt) : null;
    } catch (_) {
      return null;
    }
  }

  function lsWrite(data) {
    try {
      global.localStorage.setItem(LS_KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  }

  async function init() {
    if (isReady && state) return state;

    dbInstance = await openIdb();
    let loaded = null;

    if (dbInstance) {
      storageBackend = "IndexedDB";
      loaded = await idbRead(dbInstance);
    }
    if (!loaded) {
      loaded = lsRead();
      if (loaded && !dbInstance) storageBackend = "localStorage";
    }

    state = normalizeRootState(loaded);
    isReady = true;

    // Garante artesãos padrão carregados após scripts de dados
    if (!state.campaign.artisans.length) {
      state.campaign.artisans = createDefaultArtisans();
    }

    persistNow();
    emit("store:ready", { backend: storageBackend, profileCount: state.profiles.length });
    return state;
  }

  function persistNow() {
    if (!state) return;
    lsWrite(state);
    if (dbInstance) idbWrite(dbInstance, state);
  }

  function save(reason) {
    if (!state) state = createDefaultRootState();
    const active = getActiveProfile();
    if (active) active.updatedAt = nowShortBr();

    if (saveTimer) global.clearTimeout(saveTimer);
    saveTimer = global.setTimeout(() => {
      persistNow();
    }, 60);

    emit("store:saved", { reason: reason || "save", activeProfileId: state.activeProfileId });
    return true;
  }

  /* --------------------------------------------------------------------------
     6. ACESSORES PRINCIPAIS: CAMPANHA, UI PREFS, PERFIS & MODO MESTRE
     -------------------------------------------------------------------------- */
  function ensureState() {
    if (!state) state = createDefaultRootState();
    return state;
  }

  function getState() {
    return ensureState();
  }

  function getCampaign() {
    return ensureState().campaign;
  }

  function getUiPrefs() {
    return ensureState().uiPrefs;
  }

  function setUiPref(key, val) {
    const prefs = getUiPrefs();
    prefs[key] = val;
    save(`ui:pref:${key}`);
    emit("ui:prefs-changed", { key, val, prefs });
    return prefs;
  }

  function getStorageBackend() {
    return storageBackend;
  }

  function getProfiles() {
    return ensureState().profiles;
  }

  function getProfileById(id) {
    if (!id) return null;
    return getProfiles().find((p) => p && p.id === id) || null;
  }

  function getActiveProfile() {
    const st = ensureState();
    if (!st.activeProfileId) return null;
    return getProfileById(st.activeProfileId);
  }

  function createProfile(opts) {
    const st = ensureState();
    const prof = createProfileObject(opts);
    st.profiles.push(prof);
    st.activeProfileId = prof.id;
    save("profile:created");
    emit("profile:created", { profile: prof });
    emit("profile:switched", { profile: prof });
    notifyVitalsRecalc(prof, "profile:created");
    return prof;
  }

  function switchProfile(profileId) {
    const st = ensureState();
    if (profileId === null) {
      st.activeProfileId = null;
      save("profile:zero");
      emit("profile:switched", { profile: null });
      return null;
    }
    const target = getProfileById(profileId);
    if (!target) return null;
    st.activeProfileId = target.id;
    save("profile:switched");
    emit("profile:switched", { profile: target });
    notifyVitalsRecalc(target, "profile:switched");
    return target;
  }

  function duplicateProfile(profileId) {
    const src = getProfileById(profileId) || getActiveProfile();
    if (!src) return null;
    const copy = normalizeProfile(deepClone(src));
    copy.id = genId("prof");
    copy.createdAt = nowShortBr();
    copy.character.name = `${src.character.name} (Cópia)`;
    ensureState().profiles.push(copy);
    ensureState().activeProfileId = copy.id;
    save("profile:duplicated");
    emit("profile:created", { profile: copy });
    emit("profile:switched", { profile: copy });
    return copy;
  }

  function deleteProfile(profileId) {
    const st = ensureState();
    const before = st.profiles.length;
    st.profiles = st.profiles.filter((p) => p && p.id !== profileId);
    if (st.profiles.length === before) return false;
    if (st.activeProfileId === profileId) {
      st.activeProfileId = st.profiles.length ? st.profiles[0].id : null;
    }
    save("profile:deleted");
    emit("profile:deleted", { profileId });
    emit("profile:switched", { profile: getActiveProfile() });
    return true;
  }

  /* ---- MODO MESTRE (PIN) & REGRAS DA CAMPANHA ---- */
  function isGmUnlocked() {
    return Boolean(ensureState().gmUnlocked);
  }

  function unlockGm(pinAttempt) {
    const st = ensureState();
    if (String(pinAttempt || "").trim() === String(st.gmPin || "1234")) {
      st.gmUnlocked = true;
      save("gm:unlocked");
      emit("gm:changed", { unlocked: true });
      return { ok: true };
    }
    return { ok: false, reason: "PIN incorreto." };
  }

  function lockGm() {
    const st = ensureState();
    st.gmUnlocked = false;
    save("gm:locked");
    emit("gm:changed", { unlocked: false });
    return true;
  }

  function changeGmPin(oldPin, newPin) {
    const st = ensureState();
    if (String(oldPin || "").trim() !== String(st.gmPin || "1234")) {
      return { ok: false, reason: "PIN atual incorreto." };
    }
    const clean = String(newPin || "").trim();
    if (clean.length < 4 || clean.length > 12) {
      return { ok: false, reason: "O novo PIN deve ter entre 4 e 12 caracteres." };
    }
    st.gmPin = clean;
    save("gm:pin-changed");
    return { ok: true };
  }

  function isRuleEnabled(ruleKey) {
    const rules = getCampaign().rules || DEFAULT_CAMPAIGN_RULES;
    if (ruleKey in rules) return Boolean(rules[ruleKey]);
    return Boolean(DEFAULT_CAMPAIGN_RULES[ruleKey]);
  }

  function setCampaignRule(ruleKey, enabled) {
    const camp = getCampaign();
    if (!camp.rules) camp.rules = Object.assign({}, DEFAULT_CAMPAIGN_RULES);
    camp.rules[ruleKey] = Boolean(enabled);
    save(`rule:${ruleKey}`);
    emit("campaign:rule-changed", { key: ruleKey, value: camp.rules[ruleKey] });
    notifyVitalsRecalc(getActiveProfile(), `rule:${ruleKey}`);
    return camp.rules[ruleKey];
  }

  /* ---- ARTESÃOS NPC & FILA DE ENCOMENDAS (OFICINA v3.0 — B8) ---- */
  function getArtisans() {
    const camp = getCampaign();
    if (!Array.isArray(camp.artisans) || !camp.artisans.length) {
      camp.artisans = createDefaultArtisans();
    }
    return camp.artisans;
  }

  function setArtisans(list) {
    if (!Array.isArray(list)) return false;
    getCampaign().artisans = deepClone(list);
    save("gm:artisans-updated");
    emit("workshop:artisans-changed", { count: list.length });
    return true;
  }

  function getWorkshopOrders(profileId) {
    const list = getCampaign().workshopOrders || [];
    if (!profileId) return list;
    return list.filter((o) => !o.profileId || o.profileId === profileId);
  }

  function addWorkshopOrder(order) {
    const camp = getCampaign();
    if (!Array.isArray(camp.workshopOrders)) camp.workshopOrders = [];
    const curDay = (camp.time && camp.time.day) || 1;
    const curHour = (camp.time && camp.time.hour) || 8;
    const hours = Math.max(1, Number(order.hours) || 8);
    const totalHoursNow = (curDay - 1) * 24 + curHour;
    const entry = Object.assign({
      id: genId("ord"),
      profileId: order.profileId || (getActiveProfile() ? getActiveProfile().id : null),
      title: order.title || "Encomenda",
      npcName: order.npcName || "Artesão",
      targetName: order.targetName || "",
      hoursTotal: hours,
      hoursRemaining: hours,
      createdAtTotalHours: totalHoursNow,
      completed: false,
      createdAt: nowShortBr()
    }, order || {});
    camp.workshopOrders.unshift(entry);
    save("workshop:order-added");
    emit("workshop:orders-changed", { order: entry });
    return entry;
  }

  /* --------------------------------------------------------------------------
     7. NÍVEL, BP, XP, GRIMÓRIO POR CLASSE, RECEITAS & MATERIAIS DESBLOQUEADOS
     -------------------------------------------------------------------------- */
  function getProfileTotalLevel(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 1;
    const sum = p.character.classes.reduce((acc, c) => acc + (parseInt(c && c.level, 10) || 0), 0);
    return clamp(sum || 1, 1, 20);
  }

  function getBP(levelOrProfile) {
    const lvl = typeof levelOrProfile === "number"
      ? clamp(levelOrProfile, 1, 20)
      : getProfileTotalLevel(levelOrProfile);
    return Math.ceil(lvl / 4) + 1;
  }

  function getXpProgress(profile) {
    const p = profile || getActiveProfile();
    const lvl = getProfileTotalLevel(p);
    const currentXp = Math.max(0, Number(p && p.character && p.character.xp) || 0);
    const curFloor = XP_THRESHOLDS[lvl - 1] || 0;
    const nextNeed = lvl < 20 ? XP_THRESHOLDS[lvl] : XP_THRESHOLDS[19];

    let eligibleLevelByXp = 1;
    for (let i = 0; i < XP_THRESHOLDS.length; i++) {
      if (currentXp >= XP_THRESHOLDS[i]) eligibleLevelByXp = i + 1;
    }

    const span = Math.max(1, nextNeed - curFloor);
    const pct = lvl >= 20 ? 100 : clamp(Math.round(((currentXp - curFloor) / span) * 100), 0, 100);

    return {
      level: lvl,
      currentXp,
      curFloor,
      nextNeed,
      xpRemaining: Math.max(0, nextNeed - currentXp),
      pct,
      eligibleLevelByXp,
      canLevelUp: lvl < 20 && eligibleLevelByXp > lvl
    };
  }

  function addXp(amount, reason, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character) return { ok: false };
    const delta = parseInt(amount, 10) || 0;
    p.character.xp = Math.max(0, (Number(p.character.xp) || 0) + delta);
    const progress = getXpProgress(p);
    if (delta !== 0 && p.chronicle && Array.isArray(p.chronicle.timeline)) {
      const day = (getCampaign().time && getCampaign().time.day) || 1;
      p.chronicle.timeline.unshift({
        id: genId("ev"),
        day,
        dateBr: nowShortBr(),
        kind: "xp",
        title: `${delta > 0 ? "+" : ""}${delta} XP`,
        text: String(reason || "Experiência registrada.")
      });
    }
    save("xp:changed");
    emit("xp:changed", { profileId: p.id, delta, progress });
    return { ok: true, progress };
  }

  function ensureClassSpellbook(classId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.spells || !classId) return createClassSpellbookEntry();
    if (!p.spells.byClass || typeof p.spells.byClass !== "object") p.spells.byClass = {};
    if (!p.spells.byClass[classId]) {
      p.spells.byClass[classId] = createClassSpellbookEntry();
    }
    return p.spells.byClass[classId];
  }

  function learnRecipe(domain, recipeId, label, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.crafting || !domain || !recipeId) return false;
    if (!p.crafting.knownRecipes[domain]) p.crafting.knownRecipes[domain] = [];
    if (!p.crafting.knownRecipes[domain].includes(recipeId)) {
      p.crafting.knownRecipes[domain].push(recipeId);
      save(`recipe:learned:${domain}`);
      emit("recipe:learned", { profileId: p.id, domain, recipeId, label });
      return true;
    }
    return false;
  }

  function hasLearnedRecipe(domain, recipeId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.crafting || !p.crafting.knownRecipes) return false;
    const arr = p.crafting.knownRecipes[domain];
    return Array.isArray(arr) && arr.includes(recipeId);
  }

  function unlockMaterial(materialId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !materialId) return false;
    if (!Array.isArray(p.character.unlockedMaterialIds)) p.character.unlockedMaterialIds = [];
    if (!p.character.unlockedMaterialIds.includes(materialId)) {
      p.character.unlockedMaterialIds.push(materialId);
      save("codex:material-unlocked");
      emit("material:unlocked", { profileId: p.id, materialId });
      return true;
    }
    return false;
  }

  /* --------------------------------------------------------------------------
     8. DECISÕES IRREVERSÍVEIS SELADAS (#019) & RELÍQUIAS IRREVERSÍVEIS (B3.1)
        - Escolhas de Classe/Subclasse, Grau de Relíquia (I–V) e Trilha Evolutiva
          são permanentes para o jogador e só podem ser destravadas pelo Mestre!
     -------------------------------------------------------------------------- */
  function sealDecision(key, meta, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !key) return false;
    if (!p.character.sealedDecisions) p.character.sealedDecisions = {};
    const info = typeof meta === "object" && meta !== null
      ? Object.assign({ title: key, value: "", sealedAt: nowShortBr() }, meta)
      : { title: key, value: String(meta || ""), sealedAt: nowShortBr() };
    p.character.sealedDecisions[key] = info;
    save(`decision:sealed:${key}`);
    emit("decision:sealed", { profileId: p.id, key, info });
    return true;
  }

  function isDecisionSealed(key, profile) {
    const p = profile || getActiveProfile();
    return Boolean(p && p.character && p.character.sealedDecisions && p.character.sealedDecisions[key]);
  }

  function getSealedDecision(key, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !p.character.sealedDecisions) return null;
    return p.character.sealedDecisions[key] || null;
  }

  function ensureRelicRecord(itemId, profile, defaultMaterial) {
    const p = profile || getActiveProfile();
    if (!p || !itemId) return createDefaultRelicRecord(itemId, defaultMaterial);
    if (!p.relics) p.relics = { activeItemId: null, byItemId: {}, vault: [] };
    if (!p.relics.byItemId) p.relics.byItemId = {};
    if (!p.relics.byItemId[itemId]) {
      p.relics.byItemId[itemId] = createDefaultRelicRecord(itemId, defaultMaterial);
    }
    return p.relics.byItemId[itemId];
  }

  function getRelicRecord(itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.relics || !p.relics.byItemId || !itemId) return null;
    return p.relics.byItemId[itemId] || null;
  }

  function getAwakenedItemsSummary(profile) {
    const p = profile || getActiveProfile();
    const map = (p && p.relics && p.relics.byItemId) || {};
    const items = (p && p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const validIds = new Set(items.map((it) => it && it.id));

    const awakenedIds = [];
    const grau2PlusIds = [];
    Object.keys(map).forEach((id) => {
      if (!validIds.has(id)) return;
      const g = Number(map[id] && map[id].grau) || 0;
      if (g >= 1) awakenedIds.push(id);
      if (g >= 2) grau2PlusIds.push(id);
    });

    return {
      awakenedIds,
      grau2PlusIds,
      countAwakened: awakenedIds.length,
      countGrau2Plus: grau2PlusIds.length
    };
  }

  /**
   * B3.1: Despertar de Relíquia irreversível para o jogador.
   * Só permite avançar o Grau (newGrau > rec.sealedGrau). Reversão apenas via Mestre!
   */
  function sealRelicGrau(itemId, newGrau, attrChoice, profile) {
    const p = profile || getActiveProfile();
    if (!p || !itemId) return { ok: false, reason: "Item inválido." };
    const target = clamp(parseInt(newGrau, 10) || 0, 0, 5);
    const rec = ensureRelicRecord(itemId, p);
    const currentSealed = Number(rec.sealedGrau || rec.grau || 0);

    if (target < currentSealed && !isGmUnlocked()) {
      return { ok: false, reason: "O Despertar de Relíquia é irreversível. Apenas o Mestre pode reverter um Grau selado." };
    }
    if (target === currentSealed) {
      return { ok: false, reason: `Esta Relíquia já está selada no Grau ${currentSealed}.` };
    }

    // Verifica regra Anti-Combo (máximo 1 item simultâneo em Grau II+)
    if (target >= 2) {
      const sum = getAwakenedItemsSummary(p);
      const otherG2 = sum.grau2PlusIds.find((id) => id !== itemId);
      if (otherG2 && !isGmUnlocked()) {
        return { ok: false, reason: "Regra Anti-Combo: você já possui outra Relíquia despertada em Grau II+." };
      }
    }

    rec.grau = target;
    rec.sealedGrau = target;
    if (attrChoice) {
      if (!rec.evoAttrChoices) rec.evoAttrChoices = {};
      rec.evoAttrChoices[target] = attrChoice;
    }

    const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
    const itemName = invItem ? invItem.name : itemId;
    sealDecision(`relic_grau:${itemId}`, {
      kind: "relic_grau",
      itemId,
      title: `Despertar de Relíquia — ${itemName}`,
      value: `Grau ${["0", "I", "II", "III", "IV", "V"][target] || target}${attrChoice ? ` (+1 ${attrChoice})` : ""}`
    }, p);

    notifyVitalsRecalc(p, "relic:grau-sealed");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    return { ok: true, relic: rec };
  }

  /**
   * B3.1: Escolha de Trilha Evolutiva irreversível para o jogador após selada.
   */
  function sealRelicTrilha(itemId, trilhaId, trilhaName, element, profile) {
    const p = profile || getActiveProfile();
    if (!p || !itemId || !trilhaId) return { ok: false, reason: "Trilha inválida." };
    const rec = ensureRelicRecord(itemId, p);

    if (rec.sealedTrilhaId && rec.sealedTrilhaId !== trilhaId && !isGmUnlocked()) {
      return { ok: false, reason: "A Trilha Evolutiva desta Relíquia já está selada. Apenas o Mestre pode destravá-la." };
    }

    rec.trilhaId = trilhaId;
    rec.sealedTrilhaId = trilhaId;
    rec.trilhaName = trilhaName || trilhaId;
    if (element) rec.element = element;

    const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
    const itemName = invItem ? invItem.name : itemId;
    sealDecision(`relic_trilha:${itemId}`, {
      kind: "relic_trilha",
      itemId,
      title: `Trilha Evolutiva — ${itemName}`,
      value: `${rec.trilhaName}${rec.element ? ` (${rec.element})` : ""}`
    }, p);

    notifyVitalsRecalc(p, "relic:trilha-sealed");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    return { ok: true, relic: rec };
  }

  /**
   * Destravamento universal de Decisões Seladas (incluindo Grau e Trilha de Relíquia).
   * EXCLUSIVO DO MODO MESTRE.
   */
  function unsealDecision(key, profile) {
    if (!isGmUnlocked()) {
      return { ok: false, reason: "Somente o Mestre pode destravar decisões irreversíveis seladas." };
    }
    const p = profile || getActiveProfile();
    if (!p || !p.character || !key) return { ok: false, reason: "Perfil ou chave inválida." };

    if (key.startsWith("relic_grau:")) {
      const itemId = key.slice("relic_grau:".length);
      const rec = getRelicRecord(itemId, p);
      if (rec) {
        const nextGrau = Math.max(0, (Number(rec.grau) || 1) - 1);
        rec.grau = nextGrau;
        rec.sealedGrau = nextGrau;
        if (rec.evoAttrChoices) delete rec.evoAttrChoices[nextGrau + 1];
        if (nextGrau < 2) {
          rec.trilhaId = null;
          rec.sealedTrilhaId = null;
          rec.trilhaName = "";
          if (p.character.sealedDecisions) delete p.character.sealedDecisions[`relic_trilha:${itemId}`];
        }
        emit("relic:updated", { profileId: p.id, itemId, relic: rec });
      }
    } else if (key.startsWith("relic_trilha:")) {
      const itemId = key.slice("relic_trilha:".length);
      const rec = getRelicRecord(itemId, p);
      if (rec) {
        rec.trilhaId = null;
        rec.sealedTrilhaId = null;
        rec.trilhaName = "";
        rec.element = null;
        emit("relic:updated", { profileId: p.id, itemId, relic: rec });
      }
    }

    if (p.character.sealedDecisions && key in p.character.sealedDecisions) {
      delete p.character.sealedDecisions[key];
    }

    save(`gm:unseal:${key}`);
    emit("decision:unsealed", { profileId: p.id, key });
    notifyVitalsRecalc(p, `gm:unseal:${key}`);
    return { ok: true };
  }

  function gmRevertRelicGrau(itemId, targetGrau, profile) {
    if (!isGmUnlocked()) return { ok: false, reason: "Ação exclusiva do Modo Mestre." };
    const p = profile || getActiveProfile();
    const rec = getRelicRecord(itemId, p);
    if (!rec) return { ok: false, reason: "Relíquia não encontrada." };
    const g = clamp(parseInt(targetGrau, 10) || 0, 0, 5);
    rec.grau = g;
    rec.sealedGrau = g;
    if (rec.evoAttrChoices) {
      Object.keys(rec.evoAttrChoices).forEach((k) => {
        if (Number(k) > g) delete rec.evoAttrChoices[k];
      });
    }
    if (g < 2) {
      rec.trilhaId = null;
      rec.sealedTrilhaId = null;
      rec.trilhaName = "";
      if (p.character.sealedDecisions) delete p.character.sealedDecisions[`relic_trilha:${itemId}`];
    }
    if (g === 0 && p.character.sealedDecisions) {
      delete p.character.sealedDecisions[`relic_grau:${itemId}`];
    } else {
      const invItem = (p.inventory && p.inventory.items || []).find((i) => i && i.id === itemId);
      sealDecision(`relic_grau:${itemId}`, {
        kind: "relic_grau",
        itemId,
        title: `Despertar de Relíquia — ${invItem ? invItem.name : itemId}`,
        value: `Grau ${["0", "I", "II", "III", "IV", "V"][g] || g}`
      }, p);
    }
    save("gm:relic-grau-reverted");
    emit("relic:updated", { profileId: p.id, itemId, relic: rec });
    notifyVitalsRecalc(p, "gm:relic-grau-reverted");
    return { ok: true, relic: rec };
  }

  /* --------------------------------------------------------------------------
     9. INVENTÁRIO, LOADOUT REATIVO (B3.1), SINTONIZAÇÃO & DELEGAÇÕES
     -------------------------------------------------------------------------- */
  function getMaxAttunementSlots(profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 3;
    const art = p.character.classes.find((c) => c && c.classId === "artifice");
    const artLvl = art ? (parseInt(art.level, 10) || 0) : 0;
    if (artLvl >= 18) return 6;
    if (artLvl >= 14) return 5;
    if (artLvl >= 10) return 4;
    return 3;
  }

  function addItemToInventory(itemSpec, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemSpec) return { ok: false, reason: "Perfil ou item inválido." };

    const containerId = itemSpec.containerId || p.inventory.activeContainerId || "cont_mochila";
    const qty = Math.max(1, Number(itemSpec.qty) || 1);
    const weightKg = Math.max(0, Number(itemSpec.weightKg) || 0);

    // Validação de capacidade rígida do contêiner via encumbrance-engine (Entrega 03)
    const enc = getEncumbrance();
    if (enc && typeof enc.canFitInContainer === "function") {
      const fit = enc.canFitInContainer(p, containerId, weightKg * qty);
      if (!fit.ok) return fit;
    }

    // Empilha apenas itens consumíveis/munição/materiais sem instância única
    const canStack = !itemSpec.nonStackable && !itemSpec.weaponId && !itemSpec.armorId && !itemSpec.shieldId && !itemSpec.focusId &&
      ["ammo", "consumable", "material", "bomb"].includes(itemSpec.category);

    if (canStack) {
      const existing = p.inventory.items.find((it) =>
        it &&
        it.containerId === containerId &&
        it.name === itemSpec.name &&
        it.category === itemSpec.category &&
        (it.materialId || "") === (itemSpec.materialId || "") &&
        (it.expiresAtTotalHours || 0) === (itemSpec.expiresAtTotalHours || 0)
      );
      if (existing) {
        existing.qty = (Number(existing.qty) || 1) + qty;
        save("inv:item-stacked");
        emit("inventory:changed", { profileId: p.id, item: existing });
        notifyVitalsRecalc(p, "inv:item-stacked");
        return { ok: true, item: existing, stacked: true };
      }
    }

    const entry = Object.assign({
      id: genId("itm"),
      name: "Item",
      category: "quest",
      qty,
      weightKg,
      valuePo: 0,
      containerId,
      desc: ""
    }, itemSpec, { qty, weightKg, containerId });

    if (!entry.id) entry.id = genId("itm");
    p.inventory.items.unshift(entry);
    save("inv:item-added");
    emit("inventory:changed", { profileId: p.id, item: entry });
    notifyVitalsRecalc(p, "inv:item-added");
    return { ok: true, item: entry, stacked: false };
  }

  function removeItemFromInventory(itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemId) return false;
    const before = p.inventory.items.length;
    p.inventory.items = p.inventory.items.filter((it) => it && it.id !== itemId);
    if (p.inventory.items.length === before) return false;

    // Limpa referências no loadout e na sintonização
    const lo = p.inventory.loadout || {};
    Object.keys(lo).forEach((slot) => {
      if (lo[slot] === itemId) lo[slot] = null;
    });
    if (Array.isArray(p.inventory.attunedIds)) {
      p.inventory.attunedIds = p.inventory.attunedIds.filter((id) => id !== itemId);
    }

    save("inv:item-removed");
    emit("inventory:changed", { profileId: p.id, removedId: itemId });
    emit("loadout:changed", { profileId: p.id });
    notifyVitalsRecalc(p, "inv:item-removed");
    return true;
  }

  function equipItemToSlot(slot, itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !slot) return { ok: false, reason: "Slot inválido." };
    const lo = p.inventory.loadout;
    if (!(slot in lo)) return { ok: false, reason: `Slot desconhecido: ${slot}` };

    if (itemId === null) {
      lo[slot] = null;
    } else {
      const exists = p.inventory.items.some((it) => it && it.id === itemId);
      if (!exists) return { ok: false, reason: "Item não encontrado no inventário." };
      // Remove o mesmo item de outro slot de mão se já estiver equipado lá
      ["mainHandId", "offHandId", "reserveId", "shieldId", "focusId"].forEach((s) => {
        if (s !== slot && lo[s] === itemId) lo[s] = null;
      });
      lo[slot] = itemId;
    }

    save(`loadout:${slot}`);
    emit("loadout:changed", { profileId: p.id, slot, itemId });
    notifyVitalsRecalc(p, `loadout:${slot}`); // B3.1: recalcula CA e Deslocamento imediatamente!
    return { ok: true, loadout: lo };
  }

  function toggleAttunement(itemId, profile) {
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !itemId) return { ok: false, reason: "Item inválido." };
    if (!Array.isArray(p.inventory.attunedIds)) p.inventory.attunedIds = [];

    const idx = p.inventory.attunedIds.indexOf(itemId);
    if (idx >= 0) {
      p.inventory.attunedIds.splice(idx, 1);
      save("inv:unattuned");
      emit("inventory:changed", { profileId: p.id, itemId, attuned: false });
      notifyVitalsRecalc(p, "inv:unattuned");
      return { ok: true, attuned: false };
    }

    const maxSlots = getMaxAttunementSlots(p);
    if (p.inventory.attunedIds.length >= maxSlots && !isGmUnlocked()) {
      return { ok: false, reason: `Limite de Sintonização atingido (${maxSlots}/${maxSlots}).` };
    }
    p.inventory.attunedIds.push(itemId);
    save("inv:attuned");
    emit("inventory:changed", { profileId: p.id, itemId, attuned: true });
    notifyVitalsRecalc(p, "inv:attuned");
    return { ok: true, attuned: true };
  }

  /* ---- DELEGAÇÕES SEGURAS PARA ECONOMY-ENGINE & ENCUMBRANCE-ENGINE ---- */
  function getTotalCopper(currencies) {
    const eco = getEconomy();
    if (eco && typeof eco.getTotalCopper === "function") return eco.getTotalCopper(currencies);
    const c = currencies || {};
    return Math.round(
      (Number(c.pc) || 0) +
      (Number(c.pp) || 0) * 10 +
      (Number(c.pe) || 0) * 50 +
      (Number(c.po) || 0) * 100 +
      (Number(c.pl) || 0) * 1000
    );
  }

  function addMoney(amount, unit, opts) {
    const eco = getEconomy();
    if (eco && typeof eco.addMoney === "function") return eco.addMoney(amount, unit, opts);
    const p = (opts && opts.profile) || getActiveProfile();
    if (!p || !p.inventory) return { ok: false, reason: "Sem perfil ativo." };
    const u = String(unit || "po").toLowerCase();
    p.inventory.currencies[u] = Math.max(0, (Number(p.inventory.currencies[u]) || 0) + (Number(amount) || 0));
    save("economy:add-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true };
  }

  function spendMoney(amount, unit, opts) {
    const eco = getEconomy();
    if (eco && typeof eco.spendMoney === "function") return eco.spendMoney(amount, unit, opts);
    const p = (opts && opts.profile) || getActiveProfile();
    if (!p || !p.inventory) return { ok: false, reason: "Sem perfil ativo." };
    const costCopper = getTotalCopper({ [String(unit || "po").toLowerCase()]: Number(amount) || 0 });
    const haveCopper = getTotalCopper(p.inventory.currencies);
    if (haveCopper < costCopper) return { ok: false, reason: "Saldo insuficiente." };
    const rem = haveCopper - costCopper;
    p.inventory.currencies = {
      pl: Math.floor(rem / 1000),
      po: Math.floor((rem % 1000) / 100),
      pe: 0,
      pp: Math.floor((rem % 100) / 10),
      pc: rem % 10
    };
    save("economy:spend-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true };
  }

  function adjustOrbs(tier, delta, profile) {
    const eco = getEconomy();
    if (eco && typeof eco.adjustOrbs === "function") return eco.adjustOrbs(tier, delta, profile);
    const p = profile || getActiveProfile();
    if (!p || !p.inventory || !p.inventory.orbs) return { ok: false };
    const cur = Number(p.inventory.orbs[tier]) || 0;
    const next = cur + (parseInt(delta, 10) || 0);
    if (next < 0) return { ok: false, reason: "Orbes insuficientes." };
    p.inventory.orbs[tier] = next;
    save("economy:orbs-fallback");
    emit("economy:changed", { profileId: p.id });
    return { ok: true, count: next };
  }

  function getEncumbranceState(profile) {
    const p = profile || getActiveProfile();
    const enc = getEncumbrance();
    if (enc && typeof enc.getEncumbranceState === "function") return enc.getEncumbranceState(p);
    return {
      carriedKg: 0,
      maxCarryKg: 200,
      pct: 0,
      level: 0,
      isOverloaded: false,
      speedPenaltyMeters: 0,
      hasDisadvantagePhysical: false,
      summary: "Dentro do limite confortável.",
      travelPenaltyNote: ""
    };
  }

  /* --------------------------------------------------------------------------
     10. MÁQUINA DO TEMPO (SNAPSHOTS) & BACKUP TOTAL / IMPORTAÇÃO DE PERFIL
     -------------------------------------------------------------------------- */
  function createSnapshot(label, isAuto) {
    const st = ensureState();
    const active = getActiveProfile();
    const snap = {
      id: genId("snap"),
      label: String(label || (active ? `Snapshot — ${active.character.name}` : "Snapshot Manual")),
      isAuto: Boolean(isAuto),
      createdAt: nowShortBr(),
      activeProfileId: st.activeProfileId,
      campaign: deepClone(st.campaign),
      profiles: deepClone(st.profiles)
    };
    st.snapshots.unshift(snap);
    if (st.snapshots.length > MAX_SNAPSHOTS) st.snapshots.length = MAX_SNAPSHOTS;
    save("snapshot:created");
    emit("snapshots:changed", { count: st.snapshots.length });
    return snap;
  }

  function restoreSnapshot(snapId) {
    const st = ensureState();
    const snap = st.snapshots.find((s) => s && s.id === snapId);
    if (!snap) return { ok: false, reason: "Snapshot não encontrado." };
    st.campaign = normalizeRootState({ campaign: snap.campaign }).campaign;
    st.profiles = Array.isArray(snap.profiles) ? snap.profiles.map(normalizeProfile) : [];
    st.activeProfileId = snap.activeProfileId && st.profiles.some((p) => p.id === snap.activeProfileId)
      ? snap.activeProfileId
      : (st.profiles[0] ? st.profiles[0].id : null);
    persistNow();
    emit("store:restored", { snapId });
    emit("profile:switched", { profile: getActiveProfile() });
    notifyVitalsRecalc(getActiveProfile(), "snapshot:restored");
    return { ok: true };
  }

  function deleteSnapshot(snapId) {
    const st = ensureState();
    st.snapshots = st.snapshots.filter((s) => s && s.id !== snapId);
    save("snapshot:deleted");
    emit("snapshots:changed", { count: st.snapshots.length });
    return true;
  }

  function exportFullBackup() {
    const st = ensureState();
    return {
      format: "LIVRO_DA_ALMA_BACKUP",
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      data: deepClone(st)
    };
  }

  function importFullBackup(parsed) {
    if (!parsed || typeof parsed !== "object") return { ok: false, reason: "Arquivo JSON inválido." };
    const payload = parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
    if (!Array.isArray(payload.profiles)) return { ok: false, reason: "Estrutura de backup não reconhecida." };
    state = normalizeRootState(payload);
    persistNow();
    emit("store:restored", { fullBackup: true });
    emit("profile:switched", { profile: getActiveProfile() });
    notifyVitalsRecalc(getActiveProfile(), "backup:imported");
    return { ok: true, profileCount: state.profiles.length };
  }

  function exportProfile(profileId) {
    const prof = getProfileById(profileId) || getActiveProfile();
    if (!prof) return null;
    return {
      format: "LIVRO_DA_ALMA_PROFILE",
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      profile: deepClone(prof)
    };
  }

  function importProfile(parsed) {
    if (!parsed || typeof parsed !== "object") return { ok: false, reason: "Arquivo inválido." };
    const raw = parsed.profile || (parsed.character ? parsed : null);
    if (!raw || !raw.character) return { ok: false, reason: "Nenhum personagem válido encontrado neste arquivo." };
    const prof = normalizeProfile(raw);
    prof.id = genId("prof");
    prof.wizardCompleted = true;
    ensureState().profiles.push(prof);
    ensureState().activeProfileId = prof.id;
    save("profile:imported");
    emit("profile:created", { profile: prof });
    emit("profile:switched", { profile: prof });
    notifyVitalsRecalc(prof, "profile:imported");
    return { ok: true, profile: prof };
  }

  /* --------------------------------------------------------------------------
     11. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_STORE v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_STORE = {
    APP_VERSION,
    XP_THRESHOLDS,
    DEFAULT_CAMPAIGN_RULES,
    DEFAULT_UI_PREFS,

    // Ciclo de vida e persistência
    init,
    save,
    persistNow,
    getState,
    getCampaign,
    getUiPrefs,
    setUiPref,
    getStorageBackend,

    // Barramento reativo
    on,
    off,
    emit,
    notifyVitalsRecalc,
    updateCachedVitals,

    // Perfis
    getProfiles,
    getProfileById,
    getActiveProfile,
    createProfile,
    switchProfile,
    duplicateProfile,
    deleteProfile,
    normalizeProfile,

    // Modo Mestre, Regras & Oficina NPC v3.0
    isGmUnlocked,
    unlockGm,
    lockGm,
    changeGmPin,
    isRuleEnabled,
    setCampaignRule,
    getArtisans,
    setArtisans,
    getWorkshopOrders,
    addWorkshopOrder,

    // Evolução, Grimório por Classe, Receitas & Materiais
    getProfileTotalLevel,
    getBP,
    getXpProgress,
    addXp,
    ensureClassSpellbook,
    learnRecipe,
    hasLearnedRecipe,
    unlockMaterial,

    // Decisões Irreversíveis & Relíquias Irreversíveis (B3.1)
    sealDecision,
    isDecisionSealed,
    getSealedDecision,
    unsealDecision,
    ensureRelicRecord,
    getRelicRecord,
    getAwakenedItemsSummary,
    sealRelicGrau,
    sealRelicTrilha,
    gmRevertRelicGrau,

    // Inventário, Loadout, Sintonização & Delegações
    getMaxAttunementSlots,
    addItemToInventory,
    removeItemFromInventory,
    equipItemToSlot,
    toggleAttunement,
    getTotalCopper,
    addMoney,
    spendMoney,
    adjustOrbs,
    getEncumbranceState,

    // Snapshots & Backup
    createSnapshot,
    restoreSnapshot,
    deleteSnapshot,
    exportFullBackup,
    importFullBackup,
    exportProfile,
    importProfile,

    // Utilitários
    genId,
    deepClone,
    nowShortBr,
    rollDie
  };
})(window);
