/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.14b: MOTOR DE PRÉ-REQUISITOS,
   VITAIS, PROFICIÊNCIA EM ARMAS DE FOGO & DESABROCHAR PROGRESSIVO
   Arquivo: js/core/prereq-engine.js
   Exportação Global: window.LIVRO_ALMA_PREREQ
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/armas/titulos-escudos.js (GRIMORIO_DEFESAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Mudanças v7.2 (Lote 3C):
     - Bancada de Bombas exige EXCLUSIVAMENTE "Suplementos de Detonação"
       (`suplementos_detonacao`) em proficiência + posse física acessível
     - Detecção estrita de Armas de Fogo (`isFirearmItem` / `hasFirearmProficiency`),
       integrada aos novos Talentos de Origem (`atirador_de_polvora` e
       `pistoleiro_de_fronteira`) e `mechanical.grantsFirearmProf`
     - Mantida trava de Mochila Largada e remoção de Arena/Meditação/Oficina NPC
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  // Marcos de nível mínimo para despertar cada Grau de Relíquia (I–V)
  const RELIC_LEVEL_GATES = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 19 };

  // Condições que zeram completamente o deslocamento na 5.5e
  const ZERO_SPEED_CONDITIONS = [
    "agarrado", "impedido", "paralisado", "atordoado", "petrificado", "inconsciente"
  ];

  // Espécies com Porte Poderoso / Equino (dobram capacidade de carga)
  const POWERFUL_BUILD_SPECIES = ["golias", "orc", "bugurso", "centauro", "firbolg"];

  // Espécies com deslocamento especial nativo
  const SPECIES_MOVEMENT_FALLBACK = {
    aarakocra:    { walk: 9,    fly: true,  flyNoMedHeavy: true },
    fada:         { walk: 9,    fly: true,  flyNoMedHeavy: true },
    centauro:     { walk: 12 },
    genasi_ar:    { walk: 10.5 },
    satiro:       { walk: 10.5 },
    golias:       { walk: 10.5 },
    elfo_marinho: { walk: 9,    swim: true },
    genasi_agua:  { walk: 9,    swim: true },
    reptante:     { walk: 9,    swim: true },
    tritao:       { walk: 9,    swim: true },
    tabaxi:       { walk: 9,    climb: true }
  };

  // Espécies que concedem conjuração inata (abrem o Grimório no nível indicado)
  const SPECIES_SPELLCASTING_MIN_LEVEL = {
    aasimar: 1,
    elfo: 1,
    gnomo: 1,
    tiefling: 1,
    aarakocra: 3,
    duergar: 3,
    fada: 1,
    firbolg: 1,
    genasi_agua: 1,
    genasi_ar: 1,
    genasi_fogo: 1,
    genasi_terra: 1,
    githyanki: 1,
    githzerai: 1,
    gnomo_das_profundezas: 3,
    tritao: 1,
    yuan_ti: 1
  };

  // Talentos que concedem magias/truques e desbloqueiam o Grimório
  const SPELLCASTING_FEATS = [
    "iniciado_em_magia", "iniciado em magia",
    "aprendiz_de_magia", "aprendiz de magia",
    "tocado_pelas_fadas", "tocado pelas fadas",
    "tocado_pelas_sombras", "tocado pelas sombras",
    "ritualista", "conjurador_ritual", "conjurador ritual",
    "telecinetico", "telepatico", "telepata"
  ];

  // Itens que parecem relacionados a montaria, mas são arreios, serviços ou veículos (NÃO são animais)
  const NON_MOUNT_ITEM_TOKENS = [
    "sela", "arreio", "alforje", "freio", "barda", "armadura de montaria",
    "estabulo", "forragem", "racao", "ferradura", "carroca", "carruagem",
    "mensageiro", "trofeu", "estatueta", "chicote", "espora", "redea"
  ];

  const MOUNT_ITEM_IDS = [
    "mt_mula", "mt_ponei", "mt_cavalo_tracao", "mt_cavalo_montaria",
    "mt_cavalo_guerra", "mt_camelo", "mt_mastim", "mt_elefante"
  ];

  const MOUNT_ANIMAL_TOKENS = [
    "cavalo", "ponei", "mula", "burro", "camelo", "mastim", "elefante",
    "grifo", "hipogrifo", "pegaso", "pesadelo", "montaria",
    "cao de guarda", "lobo domesticado", "falcao", "coruja"
  ];

  // Magias que contêm "invocar/conjurar/animar", mas NÃO invocam criaturas ou companheiros
  const NON_CREATURE_SUMMON_TOKENS = [
    "saraivada", "rajada", "relampago", "trovao", "chuva", "nevoa",
    "alimento", "comida", "agua", "corda", "chama", "espada", "laminas"
  ];

  const CREATURE_SUMMON_SPELL_TOKENS = [
    "encontrar familiar", "convocar familiar", "find familiar",
    "encontrar montaria", "convocar montaria", "montaria fantasmagorica", "find steed", "phantom steed",
    "invocar besta", "invocar feerico", "invocar morto", "invocar elemental",
    "invocar aberra", "invocar celestial", "invocar constructo", "invocar dragao",
    "invocar espirito", "invocar infernal", "invocar sombra", "invocar demonio",
    "invocar fada", "invocar animal",
    "conjurar animais", "conjurar elementa", "conjurar feerico", "conjurar seres",
    "conjurar celestial", "conjurar bestas",
    "animar mortos", "criar mortos", "danca macabra", "criar homunculo", "homunculo",
    "cao fiel", "servo invisivel", "aliado planar", "guardiao da fe", "despertar", "simulacro",
    "summon ", "conjure "
  ];

  // Talentos conhecidos que concedem Proficiência em Armas de Fogo
  const FIREARM_PROF_FEATS = [
    "atirador_de_polvora", "atirador de polvora",
    "pistoleiro_de_fronteira", "pistoleiro de fronteira",
    "atirador", "gunner", "pistoleiro",
    "especialista_em_polvora", "especialista em polvora",
    "mestre_de_armas_de_fogo", "mestre de armas de fogo"
  ];

  const FIREARM_NAME_TOKENS = [
    "pistola", "mosquete", "bacamarte", "arcabuz", "canhao",
    "revolver", "rifle", "escopeta", "espingarda", "garrucha",
    "trabuco", "carabina", "flintlock", "blunderbuss"
  ];

  // Regras de acesso às 9 Bancadas do Jogador (trava dupla: proficiência + kit físico acessível)
  const WORKBENCH_REQUIREMENTS = {
    forja: {
      id: "forja",
      name: "Forja do Jogador (Tiers D e C)",
      toolIds: ["ferramentas_ferreiro", "ferramentas_carpinteiro", "ferramentas_entalhador", "ferramentas_coureiro", "ferramentas_joalheiro", "ferramentas_funileiro", "ferramentas_pedreiro"],
      toolKeywords: ["ferreiro", "carpinteiro", "entalhador", "coureiro", "joalheiro", "funileiro", "pedreiro"],
      allowArtificerBypassProf: true
    },
    herbalismo: {
      id: "herbalismo",
      name: "Bancada de Herbalismo",
      toolIds: ["kit_herbalismo"],
      toolKeywords: ["herbalismo", "ervas"],
      allowClassesProf: ["druida", "curandeiro", "xama"]
    },
    venenos: {
      id: "venenos",
      name: "Bancada de Venenos",
      toolIds: ["kit_venenos", "kit_envenenamento"],
      toolKeywords: ["veneno", "envenenamento"],
      allowClassesProf: []
    },
    bombas: {
      id: "bombas",
      name: "Bancada de Bombas & Munição de Fogo",
      toolIds: ["suplementos_detonacao"],
      toolKeywords: ["detonacao"],
      allowArtificerBypassProf: false
    },
    cozinha: {
      id: "cozinha",
      name: "Bancada de Cozinha",
      toolIds: ["utensilios_cozinheiro"],
      toolKeywords: ["cozinheiro", "cozinha"],
      allowClassesProf: ["cozinheiro"]
    },
    alquimia: {
      id: "alquimia",
      name: "Bancada de Alquimia",
      toolIds: ["suprimentos_alquimista"],
      toolKeywords: ["alquimista"],
      allowArtificerBypassProf: false
    },
    cervejeiro: {
      id: "cervejeiro",
      name: "Bancada de Cervejeiro",
      toolIds: ["suprimentos_cervejeiro"],
      toolKeywords: ["cervejeiro", "cervejeira"],
      allowClassesProf: []
    },
    artifice: {
      id: "artifice",
      name: "Bancada do Artífice",
      toolIds: ["ferramentas_funileiro"],
      toolKeywords: ["funileiro", "artifice"],
      allowClassesOnly: ["artifice"]
    },
    xama: {
      id: "xama",
      name: "Bancada do Xamã",
      toolIds: ["kit_herbalismo"],
      toolKeywords: ["herbalismo", "ervas"],
      allowClassesOnly: ["xama"]
    }
  };

  let boundReactive = false;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS DE LEITURA MODULAR
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getEncumbrance() { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getClassesApi()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpeciesApi()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getTalentosApi() { return global.LIVRO_ALMA_TALENTOS || null; }
  function getArmasApi()    { return global.GRIMORIO_ARMAS || null; }
  function getDefesasApi()  { return global.GRIMORIO_DEFESAS || null; }
  function getMatApi()      { return global.GRIMORIO_MATERIAIS || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function isGm() {
    const store = getStore();
    return Boolean(store && typeof store.isGmUnlocked === "function" && store.isGmUnlocked());
  }

  function isItemAccessible(profile, itemOrId) {
    const p = resolveProfile(profile);
    if (!p || !itemOrId) return false;
    const enc = getEncumbrance();
    if (enc && typeof enc.isItemAccessible === "function") return enc.isItemAccessible(itemOrId, p);
    const st = getStore();
    if (st && typeof st.isItemInDroppedContainer === "function") return !st.isItemInDroppedContainer(itemOrId, p);
    return true;
  }

  function getClassLevel(profile, classId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 0;
    const target = norm(classId);
    return p.character.classes
      .filter((c) => c && norm(c.classId) === target)
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getSubclass(profile, classId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return "";
    const target = norm(classId);
    const entry = p.character.classes.find((c) => c && norm(c.classId) === target);
    return entry ? String(entry.subclass || "") : "";
  }

  function hasClass(profile, classId, minLevel) {
    return getClassLevel(profile, classId) >= (minLevel || 1);
  }

  function hasFeat(profile, featIdOrName) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.feats)) return false;
    const q = norm(featIdOrName);
    return p.character.feats.some((f) => {
      if (!f) return false;
      if (typeof f === "string") return norm(f) === q;
      return norm(f.id) === q || norm(f.name) === q;
    });
  }

  function hasTitle(profile, titleIdOrName) {
    const p = resolveProfile(profile);
    if (!p || !Array.isArray(p.titles)) return false;
    const q = norm(titleIdOrName);
    return p.titles.some((t) => t && !t.revoked && (norm(t.id) === q || norm(t.name) === q));
  }

  function getSpeciesObj(speciesId) {
    if (!speciesId) return null;
    const spApi = getSpeciesApi();
    if (spApi && typeof spApi.getById === "function") {
      const found = spApi.getById(speciesId);
      if (found) return found;
    }
    const clsApi = getClassesApi();
    if (clsApi && typeof clsApi.getSpeciesById === "function") {
      return clsApi.getSpeciesById(speciesId);
    }
    return null;
  }

  function getClassObj(classId) {
    if (!classId) return null;
    const clsApi = getClassesApi();
    if (clsApi && typeof clsApi.getClassById === "function") {
      return clsApi.getClassById(classId);
    }
    return null;
  }

  function resolveCatalogEquipment(invItem) {
    if (!invItem) return null;
    const armApi = getArmasApi();
    const defApi = getDefesasApi();
    const idCandidates = [invItem.armorId, invItem.shieldId, invItem.focusId, invItem.weaponId, invItem.catalogId].filter(Boolean);

    for (let i = 0; i < idCandidates.length; i++) {
      const id = idCandidates[i];
      if (defApi && typeof defApi.getById === "function") {
        const d = defApi.getById(id);
        if (d) return d;
      }
      if (armApi && armApi.BY_ID && armApi.BY_ID[id]) return armApi.BY_ID[id];
    }

    const nm = norm(invItem.name);
    if (defApi && Array.isArray(defApi.LIST)) {
      const byName = defApi.LIST.find((d) => d && norm(d.name) === nm);
      if (byName) return byName;
    }
    if (armApi && Array.isArray(armApi.LIST)) {
      const byName = armApi.LIST.find((w) => w && norm(w.name) === nm);
      if (byName) return byName;
    }
    return null;
  }

  function getMaterialBonusForItem(invItem, relicRec) {
    const matApi = getMatApi();
    const matIds = (relicRec && Array.isArray(relicRec.materials) && relicRec.materials.length)
      ? relicRec.materials
      : (invItem && invItem.materialId ? [invItem.materialId] : []);

    let bonus = 0;
    if (matApi && matIds.length) {
      if (typeof matApi.resolveJoinedMaterials === "function") {
        const j = matApi.resolveJoinedMaterials(matIds, {
          isMasterwork: Boolean(relicRec && relicRec.isMasterwork),
          isHaste: Boolean(relicRec && relicRec.isHaste)
        });
        bonus = Number(j && j.effectiveBonus != null ? j.effectiveBonus : (j && j.bonus)) || 0;
      } else if (typeof matApi.getById === "function") {
        const m = matApi.getById(matIds[0]);
        bonus = m ? (Number(m.bonus) || 0) : 0;
        if (relicRec && relicRec.isMasterwork) bonus = Math.min(3, bonus + 1);
        if (relicRec && relicRec.isHaste) bonus -= 1;
      }
    } else if (invItem && invItem.materialBonus != null) {
      bonus = Number(invItem.materialBonus) || 0;
    }

    const penalty = relicRec ? (Number(relicRec.durabilityPenalty) || 0) : 0;
    return bonus + penalty;
  }

  /* --------------------------------------------------------------------------
     2. REGRAS AUTOMÁTICAS DAS 40 ESPÉCIES & LIMIAR DE 50% PV
     -------------------------------------------------------------------------- */
  function hasPowerfulBuild(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    const spId = norm(p.character.speciesId);
    if (POWERFUL_BUILD_SPECIES.includes(spId)) return true;
    const spObj = getSpeciesObj(spId);
    return Boolean(spObj && (spObj.powerfulBuild || (spObj.mechanics && spObj.mechanics.powerfulBuild)));
  }

  function canWearArmor(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return { ok: true, reason: "" };
    const spId = norm(p.character.speciesId);
    const spObj = getSpeciesObj(spId);
    if (spId === "tortuga" || (spObj && spObj.mechanics && spObj.mechanics.blocksArmor)) {
      return {
        ok: false,
        reason: "Tortugas possuem casco natural (CA fixa 17) e não podem vestir armaduras leves, médias ou pesadas (escudos funcionam normalmente)."
      };
    }
    return { ok: true, reason: "" };
  }

  function getHpThresholdState(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return { hpCur: 10, hpMax: 10, halfThreshold: 5, pct: 100, isBloodied: false, isVulnerable50: false };
    const ch = p.character;
    const hpMax = Math.max(1, Number(ch.hpMax || (ch.vitals && ch.vitals.hpMax)) || 10);
    const hpCur = Math.max(0, Number(ch.hpCurrent != null ? ch.hpCurrent : (ch.vitals && ch.vitals.hpCurrent)) || 0);
    const half = Math.floor(hpMax / 2);
    const isBloodied = hpCur > 0 && hpCur <= half;
    const store = getStore();
    const rule50On = Boolean(store && typeof store.isRuleEnabled === "function" && store.isRuleEnabled("optRegra50"));
    return {
      hpCur,
      hpMax,
      halfThreshold: half,
      pct: Math.round((hpCur / hpMax) * 100),
      isBloodied,
      isVulnerable50: isBloodied && rule50On
    };
  }

  /* --------------------------------------------------------------------------
     3. ATRIBUTOS EFETIVOS (REGRA 5.5e)
     -------------------------------------------------------------------------- */
  function getEffectiveAttributes(profile) {
    const p = resolveProfile(profile);
    const store = getStore();
    const empty = { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    if (!p || !p.character) {
      return {
        base: Object.assign({}, empty),
        origin: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        asi: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        feat: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        relic: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        finals: Object.assign({}, empty),
        mods: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
        totalLevel: 1,
        bp: 2
      };
    }

    const ch = p.character;
    const base = Object.assign({}, empty, ch.baseAttrs || {});
    const rawOrigin = ch.originBonuses || ch.originAsi || {};
    const origin = Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, rawOrigin);
    const asi = Object.assign({ FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 }, ch.asiBonuses || {});
    const feat = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const relic = { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const epicCaps = { FOR: 20, DES: 20, CON: 20, INT: 20, SAB: 20, CAR: 20 };

    (ch.feats || []).forEach((f) => {
      if (!f || typeof f !== "object") return;
      if (f.attrChoice && ATTRS.includes(f.attrChoice)) {
        feat[f.attrChoice] += Number(f.attrBonus) || 1;
        if (f.isEpic || norm(f.category) === "epico" || norm(f.category) === "epica" || norm(f.category) === "dadiva epica") {
          epicCaps[f.attrChoice] = Math.max(epicCaps[f.attrChoice], 30);
        }
      }
      if (f.asiAttr && ATTRS.includes(f.asiAttr) && (f.isEpic || norm(f.category) === "epica")) {
        epicCaps[f.asiAttr] = Math.max(epicCaps[f.asiAttr], 30);
      }
    });

    const highLoot = store ? store.isRuleEnabled("highLoot") : true;
    const invItems = (p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const validIds = new Set(invItems.map((i) => i && i.id));
    const relicsMap = (p.relics && p.relics.byItemId) || {};

    Object.keys(relicsMap).forEach((itemId) => {
      if (!validIds.has(itemId)) return;
      const rec = relicsMap[itemId];
      const gMax = Number(rec && rec.grau) || 0;
      if (gMax <= 0 || !rec.evoAttrChoices) return;
      for (let g = 1; g <= gMax; g++) {
        if (highLoot && (g === 2 || g === 4)) continue;
        const attr = rec.evoAttrChoices[g];
        if (attr && ATTRS.includes(attr)) {
          relic[attr] += 1;
          if (g === 5) epicCaps[attr] = Math.max(epicCaps[attr], 30);
        }
      }
    });

    const finals = {};
    const mods = {};
    ATTRS.forEach((a) => {
      const raw = (Number(base[a]) || 10) + (Number(origin[a]) || 0) + (Number(asi[a]) || 0) + feat[a] + relic[a];
      finals[a] = Math.max(1, Math.min(epicCaps[a], raw));
    });

    const attunedSet = new Set((p.inventory && p.inventory.attunedIds) || []);
    invItems.forEach((it) => {
      if (!it || !it.attrFloor || typeof it.attrFloor !== "object") return;
      if (!isItemAccessible(p, it)) return;
      if (it.requiresAttunement && !attunedSet.has(it.id)) return;
      ATTRS.forEach((a) => {
        const floorVal = Number(it.attrFloor[a]) || 0;
        if (floorVal > finals[a]) finals[a] = floorVal;
      });
    });

    ATTRS.forEach((a) => { mods[a] = getMod(finals[a]); });

    const totalLevel = store ? store.getProfileTotalLevel(p) : 1;
    const bp = store ? store.getBP(totalLevel) : 2;

    return { base, origin, asi, feat, relic, finals, mods, totalLevel, bp };
  }

  /* --------------------------------------------------------------------------
     4. MOTOR DE CA REATIVA INSTANTÂNEA (RESPEITANDO MOCHILA LARGADA)
     -------------------------------------------------------------------------- */
  function computeAC(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) {
      return { total: 10, ac: 10, breakdown: "Base 10", wearingArmor: false, armorCategory: null, hasShield: false, strPenalty: false };
    }

    const ch = p.character;
    const spId = norm(ch.speciesId);
    const { finals, mods } = getEffectiveAttributes(p);
    const items = (p.inventory && Array.isArray(p.inventory.items)) ? p.inventory.items : [];
    const lo = (p.inventory && p.inventory.loadout) || {};
    const relicsMap = (p.relics && p.relics.byItemId) || {};

    const armorCheck = canWearArmor(p);
    const armorSlotId = lo.armorId || lo.armorItemId || null;
    const shieldSlotId = lo.shieldId || lo.shieldItemId || null;

    const armorInv = (armorCheck.ok && armorSlotId)
      ? items.find((i) => i && i.id === armorSlotId && isItemAccessible(p, i))
      : null;
    const armorDef = armorInv ? resolveCatalogEquipment(armorInv) : null;
    const armorRelic = armorInv ? relicsMap[armorInv.id] : null;

    const shieldInv = shieldSlotId
      ? items.find((i) => i && i.id === shieldSlotId && isItemAccessible(p, i))
      : null;
    const shieldDef = shieldInv ? resolveCatalogEquipment(shieldInv) : null;
    const shieldRelic = shieldInv ? relicsMap[shieldInv.id] : null;

    const isArmorPiece = Boolean(
      (armorDef && armorDef.isArmorPiece) ||
      (armorInv && (armorInv.isArmorPiece || norm(armorInv.armorId) === "peca_armadura" || norm(armorInv.name).includes("peca de armadura")))
    );
    const wearingRealArmor = Boolean(armorInv && !isArmorPiece);
    const hasShield = Boolean(shieldInv);

    const parts = [];
    let baseAc = 10 + mods.DES;
    let baseLabel = `Sem Armadura (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES})`;
    let armorCategory = null;
    let strPenalty = false;

    const naturalCandidates = [];
    if (spId === "tortuga") {
      naturalCandidates.push({ val: 17, label: "Casco Natural Tortuga (CA fixa 17)" });
    }
    if (spId === "reptante") {
      naturalCandidates.push({ val: 13 + mods.DES, label: `Escamas Reptante (13 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES})` });
    }

    if (wearingRealArmor) {
      const cat = (armorDef && armorDef.armorCategory) || armorInv.armorCategory || "Leve";
      armorCategory = cat;
      const acBase = Number((armorDef && armorDef.acBase != null) ? armorDef.acBase : (armorInv.acBase != null ? armorInv.acBase : (armorInv.baseAC != null ? armorInv.baseAC : 11)));
      const strReq = Number((armorDef && armorDef.strReq) || armorInv.strReq || 0);
      if (strReq > 0 && finals.FOR < strReq) strPenalty = true;

      let dexCap = armorDef && armorDef.dexCap !== undefined
        ? armorDef.dexCap
        : (cat === "Pesada" ? 0 : cat === "Média" ? 2 : null);

      if (cat === "Média" && dexCap === 2) {
        const hasMedMaster = hasFeat(p, "mestre_armaduras_medias") || hasFeat(p, "Mestre em Armaduras Médias");
        const hasRelicDex3 = armorRelic && Number(armorRelic.grau) >= 2 &&
          ["camisao_elfico", "peitoral_duelista", "meia_fantasma"].includes(armorRelic.trilhaId);
        const hasGibaoG4 = armorRelic && Number(armorRelic.grau) >= 4 && armorDef && armorDef.id === "gibao_peles";
        if (hasMedMaster || hasRelicDex3 || hasGibaoG4) dexCap = 3;
      }

      const appliedDex = dexCap === 0 ? 0 : (dexCap == null ? mods.DES : Math.min(mods.DES, dexCap));
      const matBonus = getMaterialBonusForItem(armorInv, armorRelic);
      const magicBonus = Number(armorInv.magicAcBonus || armorInv.magicBonus) || 0;

      const armorAcVal = acBase + appliedDex + matBonus + magicBonus;
      const pieces = [`${armorInv.name} (${acBase})`];
      if (dexCap !== 0 && appliedDex !== 0) pieces.push(`DES ${appliedDex >= 0 ? "+" : ""}${appliedDex}`);
      if (matBonus !== 0) pieces.push(`Mat ${matBonus >= 0 ? "+" : ""}${matBonus}`);
      if (magicBonus !== 0) pieces.push(`Mág +${magicBonus}`);

      const bestNatural = naturalCandidates.sort((a, b) => b.val - a.val)[0];
      if (bestNatural && bestNatural.val > armorAcVal) {
        baseAc = bestNatural.val;
        baseLabel = bestNatural.label;
      } else {
        baseAc = armorAcVal;
        baseLabel = pieces.join(" ");
      }
    } else {
      const candidates = [{ val: 10 + mods.DES, label: `Base (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES})` }]
        .concat(naturalCandidates);

      const pieceBase = isArmorPiece
        ? ((armorRelic && Number(armorRelic.grau) >= 4) ? 3 : Number((armorDef && armorDef.acBonus) || 2))
        : 0;
      const pieceMat = isArmorPiece ? getMaterialBonusForItem(armorInv, armorRelic) : 0;
      const pieceTotal = isArmorPiece ? (pieceBase + pieceMat) : 0;

      if (isArmorPiece) {
        candidates.push({
          val: 10 + mods.DES + pieceTotal,
          label: `Peça de Armadura (10 + DES ${mods.DES >= 0 ? "+" : ""}${mods.DES} + ${pieceTotal})`
        });
      }

      if (hasClass(p, "barbaro")) {
        const modA = mods.DES;
        const modB = mods.CON;
        if (isArmorPiece) {
          const best = Math.max(modA, modB) + Math.max(Math.min(modA, modB), pieceTotal);
          candidates.push({ val: 10 + best, label: `Defesa Bárbaro + Peça (10 + ${best})` });
        } else {
          candidates.push({ val: 10 + modA + modB, label: "Defesa Bárbaro (10 + DES + CON)" });
        }
      }

      if (!hasShield && (hasClass(p, "monge") || hasClass(p, "shinobi"))) {
        const modA = mods.DES;
        const modB = mods.SAB;
        const clsLbl = hasClass(p, "monge") ? "Monge" : "Shinobi";
        if (isArmorPiece) {
          const best = Math.max(modA, modB) + Math.max(Math.min(modA, modB), pieceTotal);
          candidates.push({ val: 10 + best, label: `Defesa ${clsLbl} + Peça (10 + ${best})` });
        } else {
          candidates.push({ val: 10 + modA + modB, label: `Defesa ${clsLbl} (10 + DES + SAB)` });
        }
      }

      if (hasClass(p, "feiticeiro", 3) && norm(getSubclass(p, "feiticeiro")).includes("drac")) {
        candidates.push({ val: 10 + mods.DES + mods.CAR, label: "Resiliência Dracônica (10 + DES + CAR)" });
      }

      if (ch.classState && ch.classState.mageArmorActive) {
        candidates.push({ val: 13 + mods.DES, label: "Armadura Arcana (13 + DES)" });
      }

      candidates.sort((a, b) => b.val - a.val);
      baseAc = candidates[0].val;
      baseLabel = candidates[0].label;
    }

    parts.push(baseLabel);
    let totalAc = baseAc;

    if (hasShield) {
      const shBase = Number((shieldDef && shieldDef.acBonus) || shieldInv.acBonus || 2);
      const shMat = getMaterialBonusForItem(shieldInv, shieldRelic);
      const shMag = Number(shieldInv.magicAcBonus || shieldInv.magicBonus) || 0;
      const shTotal = shBase + shMat + shMag;
      totalAc += shTotal;
      parts.push(`${shieldInv.name} (+${shTotal})`);
      const shStrReq = Number((shieldDef && shieldDef.strReq) || shieldInv.strReq || 0);
      if (shStrReq > 0 && finals.FOR < shStrReq) strPenalty = true;
    }

    if (spId === "tortuga" && ch.classState && ch.classState.tortugaShellActive) {
      totalAc += 4;
      parts.push("Casco Defensivo (+4)");
    }

    if (spId === "morfos" && norm(ch.subraceId).includes("pele") && ch.classState && ch.classState.morfismoActive) {
      totalAc += 1;
      parts.push("Morfismo: Pele de Fera (+1)");
    }

    if (wearingRealArmor && (hasFeat(p, "estilo_defesa") || hasFeat(p, "Defesa"))) {
      totalAc += 1;
      parts.push("Estilo Defesa (+1)");
    }

    const attunedSet = new Set((p.inventory && p.inventory.attunedIds) || []);
    items.forEach((it) => {
      if (!it || it.id === armorSlotId || it.id === shieldSlotId) return;
      if (!isItemAccessible(p, it)) return;
      const extra = Number(it.acBonusMisc) || 0;
      if (extra === 0) return;
      if (it.requiresAttunement && !attunedSet.has(it.id)) return;
      totalAc += extra;
      parts.push(`${it.name} (${extra >= 0 ? "+" : ""}${extra})`);
    });

    (ch.classes || []).forEach((cEntry) => {
      const clsObj = getClassObj(cEntry && cEntry.classId);
      if (clsObj && typeof clsObj.computeACBonus === "function") {
        const res = clsObj.computeACBonus(p, {
          wearingRealArmor, armorCategory, hasShield, mods, finals,
          classLevel: parseInt(cEntry.level, 10) || 1,
          subclass: cEntry.subclass || ""
        });
        if (res && Number(res.bonus)) {
          totalAc += Number(res.bonus);
          parts.push(`${res.label || clsObj.name} (${res.bonus >= 0 ? "+" : ""}${res.bonus})`);
        }
      }
    });

    if (ch.classState && ch.classState.lutadorStance === "defensiva" && !parts.some((x) => norm(x).includes("defensiva"))) {
      totalAc += 2;
      parts.push("Postura Defensiva (+2)");
    }

    const tempAcBonus = Number(ch.classState && ch.classState.tempAcBonus) || 0;
    if (tempAcBonus !== 0) {
      totalAc += tempAcBonus;
      parts.push(`Temp. (${tempAcBonus >= 0 ? "+" : ""}${tempAcBonus})`);
    }

    const breakdown = parts.join(" • ");
    const store = getStore();
    if (store && typeof store.updateCachedVitals === "function") {
      store.updateCachedVitals(p, { ac: totalAc, acBreakdown: breakdown });
    }

    return {
      total: totalAc,
      ac: totalAc,
      breakdown,
      wearingArmor: wearingRealArmor,
      isArmorPiece,
      armorCategory,
      hasShield,
      strPenalty
    };
  }

  /* --------------------------------------------------------------------------
     5. MOTOR DE DESLOCAMENTO REAL (INCL. CONDIÇÕES, EXAUSTÃO & VOO BLOQUEADO)
     -------------------------------------------------------------------------- */
  function computeSpeed(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) {
      return { total: 9, speed: 9, baseMeters: 9, flySpeed: 0, swimSpeed: 0, climbSpeed: 0, flyBlocked: false, breakdown: "Base 9 m", blocked: false };
    }

    const ch = p.character;
    const spId = norm(ch.speciesId);
    const spObj = getSpeciesObj(spId);
    const fb = SPECIES_MOVEMENT_FALLBACK[spId] || {};

    let baseMeters = Number((spObj && (spObj.speed || spObj.speedMeters)) || fb.walk) || 9;
    let spLabel = (spObj && spObj.name) || "Base";

    if (spObj && ch.subraceId && Array.isArray(spObj.subraces)) {
      const sub = spObj.subraces.find((s) => s && (s.id === ch.subraceId || norm(s.name) === norm(ch.subraceId)));
      if (sub && Number(sub.speed || sub.speedMeters) > 0) {
        baseMeters = Number(sub.speed || sub.speedMeters);
        spLabel = `${spObj.name} (${sub.name})`;
      }
    }

    const parts = [`${spLabel} (${baseMeters} m)`];
    let speed = baseMeters;
    const acInfo = computeAC(p);

    (ch.classes || []).forEach((cEntry) => {
      if (!cEntry) return;
      const cid = norm(cEntry.classId);
      const lvl = parseInt(cEntry.level, 10) || 0;
      const clsObj = getClassObj(cid);

      if (clsObj && typeof clsObj.computeSpeedBonus === "function") {
        const res = clsObj.computeSpeedBonus(p, {
          classLevel: lvl, subclass: cEntry.subclass || "",
          wearingArmor: acInfo.wearingArmor, armorCategory: acInfo.armorCategory, hasShield: acInfo.hasShield
        });
        if (res && Number(res.bonus)) {
          speed += Number(res.bonus);
          parts.push(`${res.label || clsObj.name} (${res.bonus >= 0 ? "+" : ""}${res.bonus} m)`);
        }
        return;
      }

      if (cid === "barbaro" && lvl >= 5 && acInfo.armorCategory !== "Pesada") {
        speed += 3; parts.push("Movimento Rápido Bárbaro (+3 m)");
      } else if (cid === "monge" && lvl >= 2 && !acInfo.wearingArmor && !acInfo.hasShield) {
        const monkBonus = lvl >= 18 ? 9 : lvl >= 14 ? 7.5 : lvl >= 10 ? 6 : lvl >= 6 ? 4.5 : 3;
        speed += monkBonus; parts.push(`Movimento Sem Armadura (+${monkBonus} m)`);
      } else if (cid === "shinobi" && lvl >= 2 && acInfo.armorCategory !== "Pesada" && acInfo.armorCategory !== "Média") {
        const shBonus = lvl >= 14 ? 6 : lvl >= 6 ? 4.5 : 3;
        speed += shBonus; parts.push(`Passo Shinobi (+${shBonus} m)`);
      } else if (cid === "patrulheiro" && lvl >= 6 && acInfo.armorCategory !== "Pesada") {
        speed += 3; parts.push("Errante Patrulheiro (+3 m)");
      }
    });

    if (ch.classState && ch.classState.lutadorStance === "agil" && !parts.some((x) => norm(x).includes("agil"))) {
      speed += 3; parts.push("Postura Ágil (+3 m)");
    }

    if (spId === "morfos" && norm(ch.subraceId).includes("passo") && ch.classState && ch.classState.morfismoActive) {
      speed += 3; parts.push("Morfismo: Passo Ágil (+3 m)");
    }

    if (hasFeat(p, "veloz") || hasFeat(p, "Veloz") || hasFeat(p, "movel") || hasFeat(p, "Móvel")) {
      speed += 3; parts.push("Talento Veloz (+3 m)");
    }

    if (acInfo.strPenalty) {
      speed -= 3; parts.push("FOR insuficiente na Armadura (−3 m)");
    }

    const enc = getEncumbrance();
    const encState = enc && typeof enc.getEncumbranceState === "function" ? enc.getEncumbranceState(p) : null;
    if (encState && encState.isOverloaded) {
      if (encState.isImmobilized) {
        speed = Math.min(speed, 1.5); parts.push("Peso Excessivo (teto 1,5 m)");
      } else if (encState.speedPenaltyMeters > 0) {
        speed -= encState.speedPenaltyMeters; parts.push(`${encState.label} (−${encState.speedPenaltyMeters} m)`);
      }
    }

    const exh = Math.max(0, Math.min(6, parseInt(ch.exhaustion, 10) || 0));
    if (exh > 0) {
      const exhPen = exh * 1.5;
      speed -= exhPen; parts.push(`Exaustão Nv.${exh} (−${exhPen} m)`);
    }

    const humConds = (ch.humanoidConditions || []).map(norm);
    if (humConds.includes("manco")) { speed -= 1.5; parts.push("Manco (−1,5 m)"); }
    if (humConds.includes("perna inutilizada")) { speed = Math.floor((speed / 2) * 2) / 2; parts.push("Perna Inutilizada (½)"); }

    if (spId === "tabaxi" && ch.classState && ch.classState.felineAgilityActive) {
      speed *= 2; parts.push("Agilidade Felina (×2)");
    }

    const activeConds = (ch.conditions || []).map(norm);
    const zeroCond = activeConds.find((c) => ZERO_SPEED_CONDITIONS.includes(c));
    let blocked = false;
    if (spId === "tortuga" && ch.classState && ch.classState.tortugaShellActive) {
      speed = 0; blocked = true; parts.push("Casco Defensivo (0 m)");
    } else if (zeroCond) {
      speed = 0; blocked = true; parts.push(`Condição ${zeroCond} (0 m)`);
    } else if (activeConds.includes("lento") || activeConds.includes("lentidao")) {
      speed = Math.max(0, speed - 3); parts.push("Lentidão (−3 m)");
    }

    const finalSpeed = Math.max(0, Math.round(speed * 10) / 10);

    const hasFlyTrait = Boolean(fb.fly || (spObj && spObj.mechanics && spObj.mechanics.fly));
    const flyBlockedByArmor = Boolean(
      hasFlyTrait &&
      (fb.flyNoMedHeavy || (spObj && spObj.mechanics && spObj.mechanics.flyNoMedHeavy)) &&
      (acInfo.armorCategory === "Média" || acInfo.armorCategory === "Pesada")
    );
    const flySpeed = (!blocked && hasFlyTrait && !flyBlockedByArmor) ? finalSpeed : 0;
    const swimSpeed = (!blocked && (fb.swim || (spObj && spObj.mechanics && spObj.mechanics.swim))) ? finalSpeed : 0;
    const climbSpeed = (!blocked && (fb.climb || (spObj && spObj.mechanics && spObj.mechanics.climb))) ? finalSpeed : 0;

    if (hasFlyTrait) {
      parts.push(flyBlockedByArmor ? "Voo BLOQUEADO (Armadura Média/Pesada)" : `Voo ${flySpeed} m`);
    }
    if (swimSpeed > 0) parts.push(`Natação ${swimSpeed} m`);
    if (climbSpeed > 0) parts.push(`Escalada ${climbSpeed} m`);

    const breakdown = parts.join(" • ");
    const store = getStore();
    if (store && typeof store.updateCachedVitals === "function") {
      store.updateCachedVitals(p, { speed: finalSpeed, speedBreakdown: breakdown });
    }

    return {
      total: finalSpeed,
      speed: finalSpeed,
      baseMeters,
      flySpeed,
      swimSpeed,
      climbSpeed,
      flyBlocked: flyBlockedByArmor,
      breakdown,
      blocked
    };
  }

  function computeInitiative(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return { total: 0, breakdown: "DES +0" };
    const { mods, bp } = getEffectiveAttributes(p);
    const spId = norm(p.character.speciesId);

    let total = mods.DES;
    const parts = [`DES ${mods.DES >= 0 ? "+" : ""}${mods.DES}`];

    let addedBp = false;
    if (spId === "laparlonj") {
      total += bp;
      addedBp = true;
      parts.push(`Disparo da Lebre (+${bp})`);
    }
    if (hasFeat(p, "alerta") || hasFeat(p, "Alerta")) {
      if (!addedBp) {
        total += bp;
        addedBp = true;
        parts.push(`Talento Alerta (+${bp})`);
      } else {
        parts.push("Talento Alerta (BP já aplicado)");
      }
    }
    if (!addedBp && hasClass(p, "bardo", 2)) {
      const halfBp = Math.floor(bp / 2);
      total += halfBp;
      parts.push(`Versatilidade Bardo (+${halfBp})`);
    }

    return { total, breakdown: parts.join(" • ") };
  }

  /* --------------------------------------------------------------------------
     6. DESABROCHAR PROGRESSIVO (LIMPO v7.2 — SEM ARENA/MEDITAÇÃO/OFICINA)
     -------------------------------------------------------------------------- */
  function collectProfileSpellNames(profile, includeCantrips) {
    const p = resolveProfile(profile);
    const sp = p && p.spells;
    if (!sp || typeof sp !== "object") return [];
    const out = [];
    const pushArr = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((v) => {
        const s = typeof v === "string" ? v : (v && (v.name || v.id));
        const n = norm(s);
        if (n) out.push(n);
      });
    };
    if (includeCantrips) pushArr(sp.cantripIds);
    pushArr(sp.preparedIds);
    pushArr(sp.spellbookIds);
    pushArr(sp.extraAlwaysPrepared);
    if (sp.byClass && typeof sp.byClass === "object") {
      Object.keys(sp.byClass).forEach((cid) => {
        const b = sp.byClass[cid];
        if (!b || typeof b !== "object") return;
        if (includeCantrips) pushArr(b.cantrips);
        pushArr(b.prepared);
        pushArr(b.spellbook);
      });
    }
    return out;
  }

  function isCreatureSummonSpellName(spellName) {
    const s = norm(spellName);
    if (!s) return false;
    if (NON_CREATURE_SUMMON_TOKENS.some((tok) => s.includes(tok))) return false;
    return CREATURE_SUMMON_SPELL_TOKENS.some((tok) => s.includes(tok));
  }

  function hasSpellcastingAccess(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    if (p.spells && p.spells.manualCaster) return true;

    const totalLvl = getStore() ? getStore().getProfileTotalLevel(p) : Math.max(1, (p.character.classes || []).reduce((acc, c) => acc + (parseInt(c && c.level, 10) || 0), 0));

    const hasCasterClass = (p.character.classes || []).some((ce) => {
      if (!ce) return false;
      const lvl = parseInt(ce.level, 10) || 0;
      if (lvl <= 0) return false;
      const co = getClassObj(ce.classId);
      if (co && co.casterType && co.casterType !== "none") return true;
      const cid = norm(ce.classId);
      const sub = norm(ce.subclass);
      if (lvl >= 3 && (
        sub.includes("cavaleiro arcano") ||
        sub.includes("cavaleiro mistico") ||
        sub.includes("trapaceiro arcano") ||
        sub.includes("ladino arcano") ||
        (cid === "monge" && (sub.includes("guerreiro das sombras") || sub.includes("caminho das sombras") || sub.includes("sombras")))
      )) {
        return true;
      }
      return false;
    });
    if (hasCasterClass) return true;

    const spApi = getSpeciesApi();
    if (spApi && typeof spApi.getInnateSpellsForLevel === "function") {
      try {
        const innate = spApi.getInnateSpellsForLevel(p.character.speciesId, p.character.subraceId, totalLvl);
        if (Array.isArray(innate) && innate.length > 0) return true;
      } catch (_) {}
    } else {
      const spId = norm(p.character.speciesId);
      const minSpLvl = SPECIES_SPELLCASTING_MIN_LEVEL[spId];
      if (minSpLvl && totalLvl >= minSpLvl) return true;
      if (spId === "kobold" && norm(p.character.subraceId).includes("feitic")) return true;
    }

    const fApi = getTalentosApi();
    if ((p.character.feats || []).some((f) => {
      if (!f) return false;
      const fid = typeof f === "string" ? f : (f.id || "");
      if (fid && fApi && typeof fApi.getById === "function") {
        const def = fApi.getById(fid);
        if (def && def.mechanical && def.mechanical.grantsSpellcasting) return true;
      }
      const key = norm(typeof f === "string" ? f : (f.id || f.name));
      return Boolean(key) && SPELLCASTING_FEATS.some((sf) => key === norm(sf) || key.includes(norm(sf)));
    })) return true;

    const learnedSpells = collectProfileSpellNames(p, true);
    if (learnedSpells.length > 0) return true;

    return false;
  }

  function hasEligibleWorkbench(profile) {
    const p = resolveProfile(profile);
    const keys = Object.keys(WORKBENCH_REQUIREMENTS);
    const eligible = keys.filter((k) => checkWorkbenchAccess(k, p).ok);
    return { any: eligible.length > 0, eligible };
  }

  function isMountOrAnimalItem(item) {
    if (!item || (Number(item.qty) || 0) <= 0) return false;
    const cat = norm(item.category);
    const sub = norm(item.subCategory || item.subcategory || item.group || "");
    const itemId = norm(item.itemId || item.catalogId || item.id || "");
    const nm = norm(item.name || "");

    if (sub === "arreio" || sub === "veiculo" || sub === "servico") return false;
    if (NON_MOUNT_ITEM_TOKENS.some((tok) => nm.includes(tok))) return false;

    if (cat === "mount" || cat === "montaria" || cat === "animal" || sub === "montaria") return true;
    if (itemId && MOUNT_ITEM_IDS.includes(itemId)) return true;
    return MOUNT_ANIMAL_TOKENS.some((tok) => nm.includes(tok));
  }

  function hasMountInInventory(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    return p.inventory.items.some((it) => isMountOrAnimalItem(it));
  }

  function getProgressiveUnlockMap(profile) {
    const p = resolveProfile(profile);
    const gm = isGm();
    const store = getStore();
    const totalLvl = store ? store.getProfileTotalLevel(p) : 1;

    if (gm) {
      return {
        gmBypass: true,
        ficha: true,
        grimorio: true,
        companheiros: true,
        inventario: true,
        jornada: true,
        cronica: true,
        titulos: true,
        arsenal: true,
        reliquias: true,
        bancadas: true,
        eligibleWorkbenches: Object.keys(WORKBENCH_REQUIREMENTS),
        codex: true,
        mestre: true
      };
    }

    if (!p) {
      return {
        gmBypass: false,
        ficha: false,
        grimorio: false,
        companheiros: false,
        inventario: false,
        jornada: false,
        cronica: false,
        titulos: false,
        arsenal: false,
        reliquias: false,
        bancadas: false,
        eligibleWorkbenches: [],
        codex: true,
        mestre: false
      };
    }

    const grimorio = hasSpellcastingAccess(p) || hasGmOverride(p, "tab:grimorio");
    const compEl = getCompanionEligibility(p);
    const companheiros = compEl.hasTab || hasMountInInventory(p) || hasGmOverride(p, "tab:companheiros");
    const sumRelics = store ? store.getAwakenedItemsSummary(p) : { countAwakened: 0 };
    const reliquias = totalLvl >= 4 || sumRelics.countAwakened > 0 || hasGmOverride(p, "tab:reliquias");
    const wb = hasEligibleWorkbench(p);
    const bancadas = wb.any || hasGmOverride(p, "tab:bancadas");
    const titulos = (Array.isArray(p.titles) && p.titles.some((t) => t && !t.revoked)) || hasGmOverride(p, "tab:titulos");
    const arsenal = reliquias || bancadas || hasGmOverride(p, "tab:arsenal");

    return {
      gmBypass: false,
      ficha: true,
      grimorio,
      companheiros,
      inventario: true,
      jornada: true,
      cronica: true,
      titulos,
      arsenal,
      reliquias,
      bancadas,
      eligibleWorkbenches: wb.eligible,
      codex: true,
      mestre: false
    };
  }

  function isCodexChapterUnlocked(chapterId, profile) {
    if (isGm()) return true;
    const p = resolveProfile(profile);
    if (!p || !p.bloom || !Array.isArray(p.bloom.unlockedCodexChapters)) {
      return ["base", "combate", "glossario"].includes(chapterId);
    }
    return p.bloom.unlockedCodexChapters.includes(chapterId) || hasGmOverride(p, `codex:${chapterId}`);
  }

  /* --------------------------------------------------------------------------
     7. PROFICIÊNCIAS (INCL. ARMAS DE FOGO), POSSE FÍSICA & 9 BANCADAS
     -------------------------------------------------------------------------- */
  function isFirearmItem(item, defOverride) {
    const def = defOverride || resolveCatalogEquipment(item) || item || {};
    if (def.isFirearm || (item && item.isFirearm)) return true;
    if (norm(def.group) === "fogo" || norm(def.group) === "armas de fogo") return true;
    if (norm(def.proficiency).includes("fogo") || norm(def.proficiency).includes("firearm")) return true;
    if (norm(def.category).includes("fogo")) return true;

    const st = norm(def.spriteType || (item && item.spriteType) || "");
    if (["pistol", "musket", "cannon", "blunderbuss", "arquebus", "rifle"].some((t) => st.includes(t))) {
      return true;
    }

    const nm = norm((def && def.name) || (item && item.name) || "");
    return FIREARM_NAME_TOKENS.some((tok) => nm.includes(tok));
  }

  function hasFirearmProficiency(profile) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    if (isGm() || hasGmOverride(p, "prof:firearms")) return true;

    const ch = p.character;
    const classesList = Array.isArray(ch.classes) ? ch.classes : [];

    // Artífice (D&D 5.5e) possui proficiência nativa em Armas de Fogo
    if (hasClass(p, "artifice", 1)) return true;

    // Proficiências de texto das classes ou registradas manualmente na ficha
    const clsProfStr = classesList.map((ce) => {
      const co = getClassObj(ce && ce.classId);
      if (!co) return "";
      return norm(`${co.weaponProf || ""} ${(co.extraWeaponProfs || []).join(" ")}`);
    }).join(" ") + " " + norm(ch.armorWeaponProfs || "");

    if (clsProfStr.includes("fogo") || clsProfStr.includes("firearm")) return true;

    // Talentos conhecidos + leitura dinâmica de mechanical.grantsFirearmProf
    if (FIREARM_PROF_FEATS.some((fid) => hasFeat(p, fid))) return true;

    const fApi = getTalentosApi();
    if (Array.isArray(ch.feats) && fApi && typeof fApi.getById === "function") {
      const viaDef = ch.feats.some((f) => {
        const fid = typeof f === "string" ? f : (f && f.id);
        const def = fid ? fApi.getById(fid) : null;
        return Boolean(def && def.mechanical && def.mechanical.grantsFirearmProf);
      });
      if (viaDef) return true;
    }

    return false;
  }

  function isProficientWithItem(profile, item) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !item) return false;
    if (isGm()) return true;

    const ch = p.character;
    const profText = norm(ch.armorWeaponProfs || "");
    const classesList = Array.isArray(ch.classes) ? ch.classes : [];
    const def = resolveCatalogEquipment(item) || item;

    const kind = def.itemKind || item.category || "weapon";
    const itemName = norm(def.name || item.name);
    if (itemName && profText.includes(itemName)) return true;

    const clsProfStr = classesList.map((ce) => {
      const co = getClassObj(ce && ce.classId);
      if (!co) return "";
      return norm(`${co.armorProf || ""} ${co.weaponProf || ""} ${(co.extraWeaponProfs || []).join(" ")}`);
    }).join(" ") + " " + profText;

    if (kind === "shield" || def.group === "Escudos") return clsProfStr.includes("escudo");

    if (kind === "armor" || def.group === "Armaduras") {
      if (!canWearArmor(p).ok) return false;
      if (def.isArmorPiece) return true;
      const cat = norm(def.armorCategory || item.armorCategory || "leve");
      if (clsProfStr.includes("todas")) return true;
      if (cat.includes("pesad")) return clsProfStr.includes("pesad");
      if (cat.includes("medi")) return clsProfStr.includes("medi") || clsProfStr.includes("pesad");
      return clsProfStr.includes("leve") || clsProfStr.includes("medi") || clsProfStr.includes("pesad");
    }

    if (kind === "focus" || def.group === "Focos") return hasSpellcastingAccess(p);

    // Regra estrita v7.2: Armas de Fogo exigem proficiência específica em Armas de Fogo
    if (isFirearmItem(item, def)) {
      return hasFirearmProficiency(p);
    }

    const wpProf = norm(def.proficiency || "");
    if (wpProf.includes("marcial")) {
      if (clsProfStr.includes("marcia")) return true;
      if (def.hasAcuidade && clsProfStr.includes("acuidade")) return true;
      if (def.isLight && clsProfStr.includes("leve")) return true;
      return false;
    }
    return clsProfStr.includes("simple") || clsProfStr.includes("todas") || classesList.length > 0;
  }

  function hasToolProficiency(profile, toolIdOrKeyword) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    const q = norm(toolIdOrKeyword);
    const list = (p.character.toolProfs || []).map(norm);
    return list.some((t) => t === q || t.includes(q) || q.includes(t));
  }

  function hasInstrumentProficiency(profile, instIdOrKeyword) {
    const p = resolveProfile(profile);
    if (!p || !p.character) return false;
    const q = norm(instIdOrKeyword);
    const list = (p.character.instrumentProfs || []).map(norm);
    const tools = (p.character.toolProfs || []).map(norm);
    return list.concat(tools).some((t) => t === q || t.includes(q) || q.includes(t));
  }

  function hasPhysicalTool(profile, toolIds, keywords, opts) {
    const p = resolveProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    const ids = (Array.isArray(toolIds) ? toolIds : [toolIds]).filter(Boolean).map(norm);
    const kws = (Array.isArray(keywords) ? keywords : [keywords]).filter(Boolean).map(norm);
    const ignoreDropped = Boolean(opts && opts.ignoreDropped);

    return p.inventory.items.some((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (!ignoreDropped && !isItemAccessible(p, it)) return false;
      const tid = norm(it.toolId || it.instrumentId || "");
      const nm = norm(it.name || "");
      if (tid && ids.includes(tid)) return true;
      return kws.some((kw) => kw && nm.includes(kw));
    });
  }

  function checkWorkbenchAccess(workbenchKey, profile) {
    const p = resolveProfile(profile);
    const req = WORKBENCH_REQUIREMENTS[workbenchKey];
    if (!req) return { ok: false, hasProf: false, hasPhysical: false, reason: "Bancada desconhecida." };

    if (isGm() || hasGmOverride(p, `bancada:${workbenchKey}`)) {
      return { ok: true, hasProf: true, hasPhysical: true, bypassedByGm: true, reason: "" };
    }
    if (!p) return { ok: false, hasProf: false, hasPhysical: false, reason: "Nenhum perfil ativo." };

    if (Array.isArray(req.allowClassesOnly) && req.allowClassesOnly.length) {
      const okClass = req.allowClassesOnly.some((cid) => hasClass(p, cid));
      if (!okClass) {
        return { ok: false, hasProf: false, hasPhysical: false, reason: `Esta bancada é exclusiva para a classe ${req.allowClassesOnly.join(" / ")}.` };
      }
    }

    const hasClassProf = Array.isArray(req.allowClassesProf) && req.allowClassesProf.some((cid) => hasClass(p, cid));
    const artBypass = Boolean(req.allowArtificerBypassProf && hasClass(p, "artifice"));
    const hasProf = hasClassProf || artBypass ||
      req.toolIds.some((tid) => hasToolProficiency(p, tid)) ||
      req.toolKeywords.some((kw) => hasToolProficiency(p, kw));

    const hasPhysicalNow = hasPhysicalTool(p, req.toolIds, req.toolKeywords);
    const hasPhysicalInDropped = !hasPhysicalNow && hasPhysicalTool(p, req.toolIds, req.toolKeywords, { ignoreDropped: true });

    if (hasProf && hasPhysicalInDropped) {
      return {
        ok: false,
        hasProf: true,
        hasPhysical: false,
        blockedByDroppedPack: true,
        reason: `Seu kit físico para ${req.name} está dentro de uma mochila largada no chão. Recolha a mochila no Inventário para operar a bancada.`
      };
    }
    if (!hasProf && !hasPhysicalNow) {
      return { ok: false, hasProf: false, hasPhysical: false, reason: `Exige proficiência e posse física da ferramenta no Inventário para usar ${req.name}.` };
    }
    if (!hasProf) {
      return { ok: false, hasProf: false, hasPhysical: true, reason: `Você possui a ferramenta na mochila, mas falta proficiência para operar ${req.name}.` };
    }
    if (!hasPhysicalNow) {
      return { ok: false, hasProf: true, hasPhysical: false, reason: `Você tem proficiência, mas precisa portar o kit físico no Inventário para operar ${req.name}.` };
    }

    return { ok: true, hasProf: true, hasPhysical: true, reason: "" };
  }

  function canUseBrownBranch(profile) {
    if (isGm()) return true;
    return hasClass(profile, "curandeiro", 10);
  }

  /* --------------------------------------------------------------------------
     8. PRÉ-REQUISITOS DE MULTICLASSE, TALENTOS & DESPERTAR DE RELÍQUIAS
     -------------------------------------------------------------------------- */
  function checkMulticlassPrereq(profile, targetClassId) {
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !targetClassId) return { ok: false, reason: "Classe inválida." };
    if (isGm() || hasGmOverride(p, `multiclass:${targetClassId}`)) {
      return { ok: true, bypassedByGm: true, reason: "" };
    }
    if (store && !store.isRuleEnabled("allowMulticlass")) {
      return { ok: false, reason: "Multiclasse desativada pelo Mestre nesta campanha." };
    }

    const { finals } = getEffectiveAttributes(p);
    const checkOne = (cid) => {
      const cls = getClassObj(cid);
      if (!cls || !cls.multiclassPrereq) return { ok: true };
      const pr = cls.multiclassPrereq;
      if (pr.anyOf && Array.isArray(pr.anyOf)) {
        const pass = pr.anyOf.some((a) => (finals[a] || 10) >= (pr.min || 13));
        return pass ? { ok: true } : { ok: false, reason: `${cls.name} exige ${pr.anyOf.join(" ou ")} ${pr.min || 13}+.` };
      }
      if (pr.allOf && Array.isArray(pr.allOf)) {
        const missing = pr.allOf.filter((a) => (finals[a] || 10) < (pr.min || 13));
        return !missing.length ? { ok: true } : { ok: false, reason: `${cls.name} exige ${pr.allOf.join(" e ")} ${pr.min || 13}+ (falta ${missing.join(", ")}).` };
      }
      return { ok: true };
    };

    const enterCheck = checkOne(targetClassId);
    if (!enterCheck.ok) return enterCheck;

    const primary = p.character.classes && p.character.classes[0];
    if (primary && norm(primary.classId) !== norm(targetClassId)) {
      const exitCheck = checkOne(primary.classId);
      if (!exitCheck.ok) return exitCheck;
    }

    return { ok: true, reason: "" };
  }

  function checkFeatPrereq(profile, feat) {
    const p = resolveProfile(profile);
    if (!p || !feat) return { ok: false, reason: "Talento inválido." };
    if (isGm() || hasGmOverride(p, `feat:${feat.id}`)) return { ok: true, bypassedByGm: true, reason: "" };

    if (!feat.repeatable && hasFeat(p, feat.id)) {
      return { ok: false, reason: "Este talento já foi adquirido e não pode ser repetido." };
    }

    const { finals, totalLevel } = getEffectiveAttributes(p);
    const minLvl = Number(feat.minLevel) || (norm(feat.category).includes("epico") || norm(feat.category).includes("epica") ? 19 : norm(feat.category).includes("geral") ? 4 : 1);
    if (totalLevel < minLvl) {
      return { ok: false, reason: `Exige Nível ${minLvl}+ (você está no Nível ${totalLevel}).` };
    }

    if (feat.reqAttr && typeof feat.reqAttr === "object") {
      if (Array.isArray(feat.reqAttr.anyOf)) {
        const minVal = Number(feat.reqAttr.min) || 13;
        if (!feat.reqAttr.anyOf.some((a) => (finals[a] || 10) >= minVal)) {
          return { ok: false, reason: `Exige ${feat.reqAttr.anyOf.join(" ou ")} ${minVal}+.` };
        }
      }
      if (Array.isArray(feat.reqAttr.allOf)) {
        const minVal = Number(feat.reqAttr.min) || 13;
        const missing = feat.reqAttr.allOf.filter((a) => (finals[a] || 10) < minVal);
        if (missing.length) {
          return { ok: false, reason: `Exige ${feat.reqAttr.allOf.join(" e ")} ${minVal}+ (falta ${missing.join(", ")}).` };
        }
      }
    }

    if (feat.reqFeat && !hasFeat(p, feat.reqFeat)) {
      return { ok: false, reason: `Exige o talento prévio "${feat.reqFeatLabel || feat.reqFeat}".` };
    }

    if (feat.reqClass && !hasClass(p, feat.reqClass, feat.reqClassLevel || 1)) {
      return { ok: false, reason: `Exige classe ${feat.reqClass} Nv.${feat.reqClassLevel || 1}+.` };
    }

    if (Array.isArray(feat.forbidClasses) && feat.forbidClasses.some((cid) => hasClass(p, cid))) {
      return { ok: false, reason: `Indisponível para personagens com níveis em ${feat.forbidClasses.join(", ")}.` };
    }

    if (feat.reqSpellcasting && !hasSpellcastingAccess(p)) {
      return { ok: false, reason: "Exige característica Conjuração ou Magia de Pacto." };
    }

    if (feat.reqFightingStyle) {
      const hasFS = hasClass(p, "guerreiro", 1) || hasClass(p, "paladino", 2) || hasClass(p, "patrulheiro", 2) || hasClass(p, "lutador", 1);
      if (!hasFS) return { ok: false, reason: "Exige característica Estilo de Luta." };
    }

    return { ok: true, reason: "" };
  }

  function checkRelicAwakening(profile, itemId, targetGrau) {
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !itemId) return { ok: false, reason: "Item inválido." };

    const g = Math.max(1, Math.min(5, parseInt(targetGrau, 10) || 1));
    const totalLvl = store.getProfileTotalLevel(p);
    const reqLvl = RELIC_LEVEL_GATES[g] || 4;
    const rec = store.getRelicRecord(itemId, p);
    const curGrau = Number(rec && rec.grau) || 0;

    if (g < curGrau && !isGm()) return { ok: false, reason: "O Despertar de Relíquia é irreversível. Apenas o Mestre pode reverter." };
    if (g > curGrau + 1 && !isGm()) return { ok: false, reason: `Desperte primeiro o Grau ${curGrau + 1} antes de avançar para o Grau ${g}.` };
    if (totalLvl < reqLvl && !isGm() && !hasGmOverride(p, `relic:${itemId}:g${g}`)) {
      return { ok: false, reason: `Grau ${g} exige Nível ${reqLvl}+ (atual: Nível ${totalLvl}).` };
    }

    if (g >= 2) {
      const sum = store.getAwakenedItemsSummary(p);
      const otherG2 = sum.grau2PlusIds.find((id) => id !== itemId);
      if (otherG2 && !isGm() && !hasGmOverride(p, "anticombo")) {
        return { ok: false, reason: "Regra Anti-Combo: apenas 1 Relíquia pode estar desperta em Grau II+ simultaneamente." };
      }
    }

    return { ok: true, reason: "" };
  }

  /* --------------------------------------------------------------------------
     9. ZERO-SPOILER DE COMPANHEIROS & FORMA SELVAGEM
     -------------------------------------------------------------------------- */
  function getCompanionEligibility(profile) {
    const p = resolveProfile(profile);
    if (!p) {
      return {
        hasTab: false, hasOwnedMount: false, canFamiliar: false, canPactChain: false, canWildShape: false,
        wildShapeMaxCr: 0, wildShapeAllowSwim: false, wildShapeAllowFly: false,
        canRangerBeast: false, canSteed: false, canArtificerConstruct: false,
        canSummonSpell: false, allowedTitleTags: []
      };
    }

    const druLvl = getClassLevel(p, "druida");
    const druSub = norm(getSubclass(p, "druida"));
    const xamLvl = getClassLevel(p, "xama");
    const xamSub = norm(getSubclass(p, "xama"));
    const brxLvl = getClassLevel(p, "bruxo");
    const brxSub = norm(getSubclass(p, "bruxo"));
    const palLvl = getClassLevel(p, "paladino");
    const patLvl = getClassLevel(p, "patrulheiro");
    const patSub = norm(getSubclass(p, "patrulheiro"));
    const artLvl = getClassLevel(p, "artifice");
    const artSub = norm(getSubclass(p, "artifice"));

    const canWildShape = druLvl >= 2 || (xamLvl >= 3 && xamSub.includes("best"));
    let wildShapeMaxCr = 0;
    if (druLvl >= 2) {
      const isMoon = druSub.includes("lua");
      wildShapeMaxCr = isMoon ? Math.max(1, Math.floor(druLvl / 3)) : (druLvl >= 8 ? 1 : druLvl >= 4 ? 0.5 : 0.25);
    } else if (xamLvl >= 3 && xamSub.includes("best")) {
      wildShapeMaxCr = xamLvl >= 12 ? 2 : xamLvl >= 6 ? 1 : 0.5;
    }
    const wildShapeAllowSwim = druLvl >= 4 || xamLvl >= 6;
    const wildShapeAllowFly = druLvl >= 8 || xamLvl >= 10;

    const allKnownSpells = collectProfileSpellNames(p, false);
    const invocs = ((p.spells && p.spells.invocationIds) || []).map(norm).filter(Boolean);
    const infusions = Array.isArray(p.character && p.character.infusions)
      ? p.character.infusions.map((x) => norm(typeof x === "string" ? x : (x && (x.id || x.name)))).filter(Boolean)
      : [];

    // Familiar só ativa com magia de familiar aprendida/preparada, Companheiro Selvagem (Druida Nv.2+) ou Pacto da Corrente
    const hasFamiliarSpell = druLvl >= 2 || allKnownSpells.some((s) => s.includes("familiar"));
    const canPactChain = brxLvl >= 1 && (invocs.some((i) => i.includes("corrente") || i.includes("chain")) || brxSub.includes("corrente"));
    const canSteed = palLvl >= 5 || allKnownSpells.some((s) =>
      s.includes("encontrar montaria") || s.includes("convocar montaria") ||
      s.includes("montaria fantasmagorica") || s.includes("find steed") || s.includes("corcel")
    );
    const canRangerBeast = patLvl >= 3 && (patSub.includes("fera") || patSub.includes("besta"));
    const canArtificerConstruct = (artLvl >= 3 && (
      artSub.includes("ferreiro de batalha") || artSub.includes("batalha") || artSub.includes("artilheiro")
    )) || (artLvl >= 2 && infusions.some((inf) => inf.includes("homunculo")));
    const canSummonSpell = allKnownSpells.some((s) => isCreatureSummonSpellName(s));

    const allowedTitleTags = [];
    if (hasTitle(p, "Fidalgo Eterno")) allowedTitleTags.push("title_gold_dragon");
    if (hasTitle(p, "Exército de Um Só")) allowedTitleTags.push("title_warrior");
    if (hasTitle(p, "Matador de Dragões")) allowedTitleTags.push("title_giant");

    const hasOwned = Array.isArray(p.companions) && p.companions.length > 0;
    const hasOwnedMount = hasMountInInventory(p);
    const hasTab = isGm() || hasOwned || hasOwnedMount || hasFamiliarSpell || canPactChain || canWildShape ||
      canRangerBeast || canSteed || canArtificerConstruct || canSummonSpell || allowedTitleTags.length > 0;

    return {
      hasTab,
      hasOwnedMount,
      canFamiliar: hasFamiliarSpell || canPactChain,
      canPactChain,
      canWildShape,
      wildShapeMaxCr,
      wildShapeAllowSwim,
      wildShapeAllowFly,
      canRangerBeast,
      canSteed,
      canArtificerConstruct,
      canSummonSpell,
      allowedTitleTags
    };
  }

  function canViewFullCompanionStats(creatureId, profile) {
    if (isGm()) return true;
    const p = resolveProfile(profile);
    if (!p || !creatureId) return false;
    return Array.isArray(p.companions) && p.companions.some((c) => c && (c.creatureId === creatureId || c.id === creatureId));
  }

  function isCreatureVisibleToPlayer(creature, profile) {
    if (!creature) return false;
    if (isGm()) return true;
    const p = resolveProfile(profile);
    if (!p) return false;
    if (canViewFullCompanionStats(creature.id, p)) return true;

    const el = getCompanionEligibility(p);
    const tags = Array.isArray(creature.playerTags) ? creature.playerTags : [];
    if (tags.includes("mount_common")) return Boolean(el.hasOwnedMount);
    if (tags.includes("familiar") && el.canFamiliar) return true;
    if (tags.includes("pact_chain_familiar") && el.canPactChain) return true;
    if (tags.includes("ranger_companion") && el.canRangerBeast) return true;
    if (tags.includes("steed_spell") && el.canSteed) return true;
    if (tags.includes("artificer_construct") && el.canArtificerConstruct) return true;
    if (tags.includes("summon_spell") && el.canSummonSpell) return true;
    if (el.allowedTitleTags.some((t) => tags.includes(t))) return true;

    if (tags.includes("wild_shape") && el.canWildShape) {
      const cr = Number(creature.crNum != null ? creature.crNum : creature.cr) || 0;
      if (cr > el.wildShapeMaxCr) return false;
      if (creature.hasFly && !el.wildShapeAllowFly) return false;
      if (creature.hasSwim && !el.wildShapeAllowSwim) return false;
      return true;
    }

    return false;
  }

  /* --------------------------------------------------------------------------
     10. EXCEÇÕES DA MESA ("DECISÃO DO MESTRE") & CERIMÔNIA DE DESBLOQUEIO
     -------------------------------------------------------------------------- */
  function hasGmOverride(profile, ruleId) {
    const p = resolveProfile(profile);
    if (!p || !p.character || !p.character.gmOverrides || !ruleId) return false;
    return Boolean(p.character.gmOverrides[ruleId]);
  }

  function grantGmOverride(ruleId, title, reason, profile) {
    if (!isGm()) return { ok: false, reason: "Exclusivo do Modo Mestre." };
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !ruleId) return { ok: false, reason: "Dados inválidos." };

    if (!p.character.gmOverrides) p.character.gmOverrides = {};
    p.character.gmOverrides[ruleId] = {
      ruleId,
      title: String(title || ruleId),
      reason: String(reason || "Autorizado pelo Mestre."),
      grantedAt: store.nowShortBr()
    };
    store.save(`gm:override:${ruleId}`);
    store.emit("gm:override-changed", { profileId: p.id, ruleId, active: true });
    store.evaluateBloomUnlocks(p, { silent: false });
    return { ok: true };
  }

  function revokeGmOverride(ruleId, profile) {
    if (!isGm()) return { ok: false, reason: "Exclusivo do Modo Mestre." };
    const p = resolveProfile(profile);
    const store = getStore();
    if (!p || !store || !ruleId) return { ok: false, reason: "Dados inválidos." };

    if (p.character.gmOverrides && ruleId in p.character.gmOverrides) {
      delete p.character.gmOverrides[ruleId];
      store.save(`gm:revoke-override:${ruleId}`);
      store.emit("gm:override-changed", { profileId: p.id, ruleId, active: false });
    }
    return { ok: true };
  }

  function showUnlockMoment(cfg) {
    const sh = global.LIVRO_ALMA_SHELL;
    const o = cfg || {};
    if (sh && typeof sh.openDialog === "function") {
      sh.openDialog(`${o.icon || "✨"} ${o.title || "Marco Desbloqueado"}`, `
        <div class="parchment-box no-glossary" style="text-align:center; padding:1.1rem;">
          <div style="font-size:2.6rem; margin-bottom:0.35rem;">${esc(o.icon || "✨")}</div>
          ${o.kicker ? `<div class="mini-label" style="margin-bottom:0.25rem;">${esc(o.kicker)}</div>` : ""}
          <h3 style="margin:0.2rem 0 0.5rem;">${esc(o.title || "")}</h3>
          ${o.desc ? `<p style="font-size:0.93rem; line-height:1.5;">${esc(o.desc)}</p>` : ""}
          ${o.reason ? `<blockquote style="margin:0.65rem auto 0; font-style:italic;">"${esc(o.reason)}"</blockquote>` : ""}
        </div>
      `, "modal-sm");
    } else if (sh && typeof sh.toast === "function") {
      sh.toast(`${o.icon || "✨"} <strong>${esc(o.title || "")}</strong>`);
    }
  }

  /* --------------------------------------------------------------------------
     11. ASSINATURA REATIVA AUTOMÁTICA & EXPORTAÇÃO GLOBAL (`v7.2`)
     -------------------------------------------------------------------------- */
  function recalcAllVitals(profile) {
    const p = resolveProfile(profile);
    if (!p) return null;
    const ac = computeAC(p);
    const spd = computeSpeed(p);
    const ini = computeInitiative(p);
    return { ac, speed: spd, initiative: ini };
  }

  function bindReactiveVitals() {
    if (boundReactive) return;
    const store = getStore();
    if (!store || typeof store.on !== "function") return;
    boundReactive = true;

    store.on("ac:recalc", (ev) => {
      computeAC(ev && ev.profile ? ev.profile : store.getActiveProfile());
    });
    store.on("speed:recalc", (ev) => {
      computeSpeed(ev && ev.profile ? ev.profile : store.getActiveProfile());
    });
    store.on("store:ready", () => {
      const active = store.getActiveProfile();
      if (active) recalcAllVitals(active);
    });
  }

  bindReactiveVitals();

  global.LIVRO_ALMA_PREREQ = {
    ATTRS,
    RELIC_LEVEL_GATES,
    WORKBENCH_REQUIREMENTS,
    POWERFUL_BUILD_SPECIES,

    // Inicialização & recálculo reativo
    init: bindReactiveVitals,
    recalcAllVitals,
    computeAC,
    computeArmorClass: computeAC,
    computeSpeed,
    computeSpeedMeters: computeSpeed,
    computeInitiative,
    getEffectiveAttributes,
    getHpThresholdState,

    // Regras automáticas das espécies & personagem
    hasPowerfulBuild,
    canWearArmor,
    hasSpellcastingAccess,
    isItemAccessible,
    getMod,
    getClassLevel,
    getSubclass,
    hasClass,
    hasFeat,
    hasTitle,
    resolveCatalogEquipment,
    getMaterialBonusForItem,

    // Desabrochar Progressivo
    getProgressiveUnlockMap,
    isCodexChapterUnlocked,

    // Proficiências (incl. Armas de Fogo) & Bancadas
    isFirearmItem,
    hasFirearmProficiency,
    isProficientWithItem,
    hasToolProficiency,
    hasInstrumentProficiency,
    hasPhysicalTool,
    checkWorkbenchAccess,
    canUseBrownBranch,

    // Pré-requisitos & Relíquias
    checkMulticlassPrereq,
    checkFeatPrereq,
    checkRelicAwakening,

    // Companheiros Zero-Spoiler & Montarias
    isMountOrAnimalItem,
    hasMountInInventory,
    isCreatureSummonSpellName,
    getCompanionEligibility,
    canViewFullCompanionStats,
    isCreatureVisibleToPlayer,

    // Decisão do Mestre & Cerimônia
    hasGmOverride,
    grantGmOverride,
    revokeGmOverride,
    showUnlockMoment
  };
})(window);
