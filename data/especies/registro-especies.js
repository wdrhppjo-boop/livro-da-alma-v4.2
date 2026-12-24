/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.1: REGISTRADOR MODULAR DE ESPÉCIES
   Arquivo: data/especies/registro-especies.js
   Dependências: Nenhuma (carregado antes dos arquivos individuais de espécies
                 PHB 2024 e dos pacotes especies-multiverso-1.js / 2.js)
   Responsabilidades v4.3:
     - Registrar e normalizar todas as espécies (10 PHB 2024 + 30 Multiverso
       adaptadas pela regra oficial 5e → 5.5e: sem bônus de atributo na espécie)
     - Suporte completo a Tipo de Criatura (Humanoide, Feérico, etc.), tags
       especiais (Elfo, Anão, Gnomo, Goblinoide), expectativa de vida e resumo
     - Resolução de deslocamentos (Caminhada, Voo com trava de armadura,
       Natação e Escalada), Visão no Escuro, Armadura Natural (Tortuga/Reptante),
       Golpes Desarmados Raciais (1d6), Iniciativa (+BP Laparlonj), Porte
       Poderoso/Equino e Conjuração Racial (escolha INT/SAB/CAR)
     - Registro em lote (`registerSpeciesBatch`) para arquivos de expansão
     - Total retrocompatibilidade com os 10 arquivos da v4.2 (incl. Golias,
       Orc e Aasimar preservados integralmente)
   ============================================================================ */

(function (global) {
  "use strict";

  const LIST = [];
  const BY_ID = {};
  const BY_NORM_NAME = {};

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function deepClone(obj) {
    try { return JSON.parse(JSON.stringify(obj)); } catch (_) { return obj; }
  }

  /* --------------------------------------------------------------------------
     1. NORMALIZADOR DE SUBESPÉCIES / LINHAGENS & ESPÉCIES (v4.3)
     -------------------------------------------------------------------------- */
  function normalizeSubrace(raw, idx) {
    if (!raw) return null;
    if (typeof raw === "string") {
      return {
        id: norm(raw).replace(/[^a-z0-9]+/g, "_") || `sub_${idx}`,
        name: raw,
        summary: "",
        desc: "",
        speed: null,
        speedMeters: null,
        darkvision: null,
        damageType: null,
        resistances: [],
        saveAdvantages: [],
        skillChoice: null,
        traits: [],
        innateSpells: [],
        mechanics: {}
      };
    }
    const spd = raw.speed != null ? Number(raw.speed) : (raw.speedMeters != null ? Number(raw.speedMeters) : null);
    return {
      id: raw.id || norm(raw.name || `sub_${idx}`).replace(/[^a-z0-9]+/g, "_"),
      name: raw.name || `Linhagem ${idx + 1}`,
      summary: raw.summary || raw.desc || "",
      desc: raw.desc || raw.summary || "",
      speed: spd,
      speedMeters: spd,
      darkvision: raw.darkvision != null ? Number(raw.darkvision) : null,
      damageType: raw.damageType || null,
      resistances: Array.isArray(raw.resistances) ? raw.resistances.slice() : [],
      saveAdvantages: Array.isArray(raw.saveAdvantages) ? raw.saveAdvantages.slice() : [],
      skillChoice: raw.skillChoice ? deepClone(raw.skillChoice) : null,
      traits: Array.isArray(raw.traits) ? raw.traits.slice() : [],
      innateSpells: Array.isArray(raw.innateSpells) ? raw.innateSpells.slice() : [],
      mechanics: raw.mechanics && typeof raw.mechanics === "object" ? deepClone(raw.mechanics) : {}
    };
  }

  function normalizeSpecies(raw) {
    const id = norm(raw.id || raw.name || "especie").replace(/[^a-z0-9_]+/g, "_");
    const speedVal = Number(raw.speed != null ? raw.speed : raw.speedMeters) || 9;
    const rawSubs = Array.isArray(raw.subraces) ? raw.subraces
      : (Array.isArray(raw.subspecies) ? raw.subspecies : []);
    const subraces = rawSubs.map(normalizeSubrace).filter(Boolean);

    const sizeOptions = Array.isArray(raw.sizeOptions) && raw.sizeOptions.length
      ? raw.sizeOptions.slice()
      : (String(raw.size || "Médio").includes("ou") ? ["Médio", "Pequeno"] : [raw.size || "Médio"]);

    const mech = Object.assign({
      fly: false,
      flyNoMedHeavy: false,
      swim: false,
      climb: false,
      blocksArmor: false,
      naturalAcBase: null,        // ex.: 17 (Tortuga) ou 13 (Reptante)
      naturalAcAddDex: false,     // true (Reptante), false (Tortuga)
      initAddBP: false,           // true (Laparlonj)
      powerfulBuild: Boolean(raw.powerfulBuild || Number(raw.carryMultiplier) >= 2),
      reachBonusM: 0,             // 1.5 (Bugurso em seu turno)
      unarmedAttack: null,        // { name, die: "1d6", damageType: "Cortante"|"Perfurante"|"Concussão" }
      castingAttrChoice: Boolean(raw.castingAttrChoice)
    }, raw.mechanics || {});

    if (mech.powerfulBuild && (!raw.carryMultiplier || Number(raw.carryMultiplier) < 2)) {
      raw.carryMultiplier = 2;
    }

    const summary = raw.summary || raw.flavor || (Array.isArray(raw.traits) && raw.traits[0] ? raw.traits[0].name : "");

    return {
      id,
      name: raw.name || "Espécie",
      enName: raw.enName || "",
      source: raw.source || "PHB 2024",
      icon: raw.icon || "🧙",
      creatureType: raw.creatureType || "Humanoide",
      creatureTags: Array.isArray(raw.creatureTags) ? raw.creatureTags.slice() : [],
      lifespan: raw.lifespan || "~100 anos",
      flavor: raw.flavor || summary,
      summary,
      size: raw.size || sizeOptions[0] || "Médio",
      sizeOptions,
      speed: speedVal,
      speedMeters: speedVal,
      darkvision: Math.max(0, Number(raw.darkvision) || 0),
      carryMultiplier: Math.max(0.5, Number(raw.carryMultiplier) || (mech.powerfulBuild ? 2 : 1)),
      powerfulBuild: Boolean(mech.powerfulBuild),
      hpPerLevelBonus: Math.max(0, Number(raw.hpPerLevelBonus) || 0),
      longRestHours: Number(raw.longRestHours) || 8,
      extraOriginFeat: Boolean(raw.extraOriginFeat),
      castingAttrChoice: Boolean(mech.castingAttrChoice),
      subraceLabel: raw.subraceLabel || (subraces.length ? "Linhagem / Ancestralidade" : ""),
      subraces,
      subspecies: subraces.map((s) => s.name),
      fixedSkills: Array.isArray(raw.fixedSkills) ? raw.fixedSkills.slice() : [],
      skillChoice: raw.skillChoice ? deepClone(raw.skillChoice) : null,
      toolProfsFixed: Array.isArray(raw.toolProfsFixed) ? raw.toolProfsFixed.slice() : [],
      toolProfsChoice: raw.toolProfsChoice ? deepClone(raw.toolProfsChoice) : null,
      resistances: Array.isArray(raw.resistances) ? raw.resistances.slice() : [],
      saveAdvantages: Array.isArray(raw.saveAdvantages) ? raw.saveAdvantages.slice() : [],
      traits: Array.isArray(raw.traits) ? raw.traits.slice() : [],
      innateSpells: Array.isArray(raw.innateSpells) ? raw.innateSpells.slice() : [],
      levelMilestones: Array.isArray(raw.levelMilestones) ? raw.levelMilestones.slice() : [],
      resources: Array.isArray(raw.resources) ? raw.resources.slice() : [],
      mechanics: mech,
      computeSpeedBonus: typeof raw.computeSpeedBonus === "function" ? raw.computeSpeedBonus : null
    };
  }

  /* --------------------------------------------------------------------------
     2. REGISTRO & BUSCA DE ESPÉCIES (INDIVIDUAL & EM LOTE)
     -------------------------------------------------------------------------- */
  function registerSpecies(raw) {
    if (!raw || !(raw.id || raw.name)) return null;
    const sp = normalizeSpecies(raw);

    const existingIdx = LIST.findIndex((x) => x.id === sp.id);
    if (existingIdx >= 0) LIST[existingIdx] = sp;
    else LIST.push(sp);

    BY_ID[sp.id] = sp;
    BY_NORM_NAME[norm(sp.name)] = sp;
    if (sp.enName) BY_NORM_NAME[norm(sp.enName)] = sp;
    return sp;
  }

  function registerSpeciesBatch(entries, opts) {
    const skipIds = new Set(((opts && opts.skipExistingIds) || []).map(norm));
    let count = 0;
    (entries || []).forEach((raw) => {
      if (!raw || !(raw.id || raw.name)) return;
      const cid = norm(raw.id || raw.name).replace(/[^a-z0-9_]+/g, "_");
      if (skipIds.has(cid) && BY_ID[cid]) return;
      if (registerSpecies(raw)) count++;
    });
    return count;
  }

  function getAll() {
    return LIST.slice();
  }

  function getById(id) {
    if (!id) return null;
    return BY_ID[id] || BY_ID[norm(id)] || BY_NORM_NAME[norm(id)] || null;
  }

  function findByName(name) {
    if (!name) return null;
    return BY_NORM_NAME[norm(name)] || BY_ID[norm(name)] || null;
  }

  function getSubrace(speciesId, subraceIdOrName) {
    const sp = getById(speciesId);
    if (!sp || !subraceIdOrName || !sp.subraces.length) return null;
    const q = norm(subraceIdOrName);
    return sp.subraces.find((s) => norm(s.id) === q || norm(s.name) === q) || null;
  }

  /* --------------------------------------------------------------------------
     3. RESOLVEDORES MECÂNICOS (DESLOCAMENTO, VOO/NATAÇÃO, ARMAS NATURAIS, B4.3)
     -------------------------------------------------------------------------- */
  function getEffectiveSpeed(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return 9;
    const sub = getSubrace(sp.id, subraceId);
    if (sub && Number(sub.speed) > 0) return Number(sub.speed);
    return Number(sp.speed) || 9;
  }

  function getMovementModes(speciesId, subraceId) {
    const sp = getById(speciesId);
    const walk = getEffectiveSpeed(speciesId, subraceId);
    const m = (sp && sp.mechanics) || {};
    return {
      walk,
      fly: m.fly ? walk : 0,
      flyNoMedHeavy: Boolean(m.flyNoMedHeavy),
      swim: m.swim ? walk : 0,
      climb: m.climb ? walk : 0
    };
  }

  function getEffectiveDarkvision(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return 0;
    const sub = getSubrace(sp.id, subraceId);
    const subDv = sub && sub.darkvision != null ? Number(sub.darkvision) : 0;
    return Math.max(Number(sp.darkvision) || 0, subDv);
  }

  function getCreatureType(speciesId) {
    const sp = getById(speciesId);
    if (!sp) return { type: "Humanoide", tags: [] };
    return { type: sp.creatureType || "Humanoide", tags: (sp.creatureTags || []).slice() };
  }

  function getEffectiveUnarmedAttack(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return null;
    const sub = getSubrace(sp.id, subraceId);
    if (sub && sub.mechanics && sub.mechanics.unarmedAttack) return deepClone(sub.mechanics.unarmedAttack);
    if (sp.mechanics && sp.mechanics.unarmedAttack) return deepClone(sp.mechanics.unarmedAttack);
    return null;
  }

  function getResistances(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return [];
    const set = new Set(sp.resistances || []);
    const sub = getSubrace(sp.id, subraceId);
    if (sub && Array.isArray(sub.resistances)) {
      sub.resistances.forEach((r) => { if (r) set.add(r); });
    }
    return Array.from(set);
  }

  function getEffectiveTraits(speciesId, subraceId, totalLevel) {
    const sp = getById(speciesId);
    if (!sp) return [];
    const lvl = Math.max(1, parseInt(totalLevel, 10) || 1);
    const out = [];

    (sp.traits || []).forEach((tr) => {
      if (!tr) return;
      if (tr.minLevel && lvl < Number(tr.minLevel)) return;
      out.push(Object.assign({ source: sp.name }, tr));
    });

    const sub = getSubrace(sp.id, subraceId);
    if (sub) {
      if (sub.desc) {
        out.push({
          name: `${sp.subraceLabel || "Linhagem"}: ${sub.name}`,
          desc: sub.desc,
          source: sub.name
        });
      }
      (sub.traits || []).forEach((tr) => {
        if (!tr) return;
        if (tr.minLevel && lvl < Number(tr.minLevel)) return;
        out.push(Object.assign({ source: sub.name }, tr));
      });
    }

    return out;
  }

  function getInnateSpellsForLevel(speciesId, subraceId, totalLevel) {
    const sp = getById(speciesId);
    if (!sp) return [];
    const lvl = Math.max(1, parseInt(totalLevel, 10) || 1);
    const sub = getSubrace(sp.id, subraceId);
    const pool = (sp.innateSpells || []).concat(sub ? (sub.innateSpells || []) : []);

    return pool
      .filter((s) => s && lvl >= (Number(s.minLevel) || 1))
      .map((s) => Object.assign({
        origin: sub ? `${sp.name} (${sub.name})` : sp.name,
        freePerLong: Number(s.freePerLong) || 0,
        circle: Number(s.circle) || 0
      }, s));
  }

  function getCreationChoices(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return null;
    const sub = getSubrace(sp.id, subraceId);
    return {
      speciesId: sp.id,
      speciesName: sp.name,
      creatureType: sp.creatureType,
      hasSubraceChoice: sp.subraces.length > 0,
      subraceLabel: sp.subraceLabel || "Linhagem / Subespécie",
      subraces: sp.subraces.slice(),
      hasSizeChoice: sp.sizeOptions.length > 1,
      sizeOptions: sp.sizeOptions.slice(),
      castingAttrChoice: sp.castingAttrChoice,
      extraOriginFeat: sp.extraOriginFeat,
      fixedSkills: sp.fixedSkills.slice(),
      skillChoice: (sub && sub.skillChoice) ? deepClone(sub.skillChoice) : (sp.skillChoice ? deepClone(sp.skillChoice) : null),
      toolProfsFixed: sp.toolProfsFixed.slice(),
      toolProfsChoice: sp.toolProfsChoice ? deepClone(sp.toolProfsChoice) : null
    };
  }

  function getLevelUpDecisions(speciesId, targetTotalLevel, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return [];
    const lvl = Math.max(1, parseInt(targetTotalLevel, 10) || 1);
    const decisions = [];

    (sp.levelMilestones || []).forEach((ms) => {
      if (ms && Number(ms.lvl) === lvl) decisions.push(deepClone(ms));
    });

    const newSpells = getInnateSpellsForLevel(sp.id, subraceId, lvl).filter((s) => Number(s.minLevel) === lvl && lvl > 1);
    if (newSpells.length) {
      decisions.push({
        id: `sp_innate_${sp.id}_${lvl}`,
        lvl,
        kind: "info",
        title: `Magia Inata Desbloqueada (${sp.name})`,
        desc: `Você desbloqueou: ${newSpells.map((s) => s.name).join(", ")}.`,
        category: "optional_reversible"
      });
    }

    return decisions;
  }

  function getResourcePools(speciesId, subraceId, totalLevel, bp) {
    const sp = getById(speciesId);
    if (!sp || !Array.isArray(sp.resources) || !sp.resources.length) return [];
    const lvl = Math.max(1, parseInt(totalLevel, 10) || 1);
    const profBonus = Math.max(2, parseInt(bp, 10) || 2);

    return sp.resources
      .filter((r) => r && lvl >= (Number(r.minLevel) || 1))
      .map((r) => {
        let max = 1;
        if (r.max === "BP") max = profBonus;
        else if (typeof r.max === "function") max = Math.max(1, Number(r.max(lvl, profBonus, subraceId)) || 1);
        else max = Math.max(1, Number(r.max) || 1);

        return {
          id: r.id,
          name: r.name,
          max,
          rest: r.rest || "long",
          desc: r.desc || "",
          source: sp.name
        };
      });
  }

  function buildSummary(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return "";
    const sub = getSubrace(sp.id, subraceId);
    const modes = getMovementModes(sp.id, subraceId);
    const dv = getEffectiveDarkvision(sp.id, subraceId);
    const parts = [
      sp.creatureType !== "Humanoide" ? sp.creatureType : `Porte: ${sp.size}`,
      `Desl.: ${modes.walk} m`
    ];
    if (modes.fly > 0) parts.push(`Voo ${modes.fly} m`);
    if (modes.swim > 0) parts.push(`Natação ${modes.swim} m`);
    if (modes.climb > 0) parts.push(`Escalada ${modes.climb} m`);
    if (dv > 0) parts.push(`Visão no Escuro ${dv} m`);
    if (sp.carryMultiplier > 1) parts.push(`Carga ×${sp.carryMultiplier}`);
    if (sp.hpPerLevelBonus > 0) parts.push(`+${sp.hpPerLevelBonus} PV/nv`);
    if (sub) parts.unshift(sub.name);
    return parts.join(" • ");
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ESPECIES v4.3)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ESPECIES = {
    LIST,
    BY_ID,
    BY_NORM_NAME,
    registerSpecies,
    registerSpeciesBatch,
    getAll,
    getById,
    findByName,
    getSubrace,
    getEffectiveSpeed,
    getMovementModes,
    getEffectiveDarkvision,
    getCreatureType,
    getEffectiveUnarmedAttack,
    getResistances,
    getEffectiveTraits,
    getInnateSpellsForLevel,
    getCreationChoices,
    getLevelUpDecisions,
    getResourcePools,
    buildSummary
  };
})(window);
