/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 10: REGISTRADOR MODULAR DE ESPÉCIES
   Arquivo: data/especies/registro-especies.js
   Dependências: Nenhuma (carregado antes dos 10 arquivos individuais em
                 data/especies/humano.js ... aasimar.js)
   Responsabilidades:
     - Registrar e normalizar cada espécie autônoma da 5.5e (PHB 2024)
     - Resolver deslocamento efetivo (espécie + subespécie — Fix B3.2),
       visão no escuro, multiplicador de carga e duração de Descanso Longo
     - Resolver traços, resistências, magias inatas por nível/linhagem,
       recursos próprios de espécie e decisões de criação/evolução (Fix B4.3)
     - Manter retrocompatibilidade com `subspecies` e `SPECIES_55E`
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
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return obj;
    }
  }

  /* --------------------------------------------------------------------------
     1. NORMALIZADOR DE SUBESPÉCIES / LINHAGENS & ESPÉCIES
     -------------------------------------------------------------------------- */
  function normalizeSubrace(raw, idx) {
    if (!raw) return null;
    if (typeof raw === "string") {
      return {
        id: norm(raw).replace(/[^a-z0-9]+/g, "_") || `sub_${idx}`,
        name: raw,
        desc: "",
        speed: null,
        speedMeters: null,
        darkvision: null,
        damageType: null,
        resistances: [],
        traits: [],
        innateSpells: []
      };
    }
    const spd = raw.speed != null ? Number(raw.speed) : (raw.speedMeters != null ? Number(raw.speedMeters) : null);
    return {
      id: raw.id || norm(raw.name || `sub_${idx}`).replace(/[^a-z0-9]+/g, "_"),
      name: raw.name || `Linhagem ${idx + 1}`,
      desc: raw.desc || "",
      speed: spd,
      speedMeters: spd,
      darkvision: raw.darkvision != null ? Number(raw.darkvision) : null,
      damageType: raw.damageType || null,
      resistances: Array.isArray(raw.resistances) ? raw.resistances.slice() : [],
      traits: Array.isArray(raw.traits) ? raw.traits.slice() : [],
      innateSpells: Array.isArray(raw.innateSpells) ? raw.innateSpells.slice() : []
    };
  }

  function normalizeSpecies(raw) {
    const id = norm(raw.id || raw.name || "especie").replace(/[^a-z0-9_]+/g, "_");
    const speedVal = Number(raw.speed != null ? raw.speed : raw.speedMeters) || 9;
    const rawSubs = Array.isArray(raw.subraces) ? raw.subraces : (Array.isArray(raw.subspecies) ? raw.subspecies : []);
    const subraces = rawSubs.map(normalizeSubrace).filter(Boolean);
    const sizeOptions = Array.isArray(raw.sizeOptions) && raw.sizeOptions.length
      ? raw.sizeOptions.slice()
      : (String(raw.size || "Médio").includes("ou") ? ["Médio", "Pequeno"] : [raw.size || "Médio"]);

    return {
      id,
      name: raw.name || "Espécie",
      enName: raw.enName || "",
      source: raw.source || "PHB 2024",
      icon: raw.icon || "🧙",
      flavor: raw.flavor || "",
      size: raw.size || sizeOptions[0] || "Médio",
      sizeOptions,
      speed: speedVal,
      speedMeters: speedVal,
      darkvision: Math.max(0, Number(raw.darkvision) || 0),
      carryMultiplier: Math.max(0.5, Number(raw.carryMultiplier) || 1),
      powerfulBuild: Boolean(raw.powerfulBuild || Number(raw.carryMultiplier) >= 2),
      hpPerLevelBonus: Math.max(0, Number(raw.hpPerLevelBonus) || 0),
      longRestHours: Number(raw.longRestHours) || 8,
      extraOriginFeat: Boolean(raw.extraOriginFeat),
      subraceLabel: raw.subraceLabel || (subraces.length ? "Linhagem / Ancestralidade" : ""),
      subraces,
      subspecies: subraces.map((s) => s.name), // retrocompatibilidade v4.1
      skillChoice: raw.skillChoice ? deepClone(raw.skillChoice) : null,
      toolProfsFixed: Array.isArray(raw.toolProfsFixed) ? raw.toolProfsFixed.slice() : [],
      toolProfsChoice: raw.toolProfsChoice ? deepClone(raw.toolProfsChoice) : null,
      resistances: Array.isArray(raw.resistances) ? raw.resistances.slice() : [],
      saveAdvantages: Array.isArray(raw.saveAdvantages) ? raw.saveAdvantages.slice() : [],
      traits: Array.isArray(raw.traits) ? raw.traits.slice() : [],
      innateSpells: Array.isArray(raw.innateSpells) ? raw.innateSpells.slice() : [],
      levelMilestones: Array.isArray(raw.levelMilestones) ? raw.levelMilestones.slice() : [],
      resources: Array.isArray(raw.resources) ? raw.resources.slice() : [],
      computeSpeedBonus: typeof raw.computeSpeedBonus === "function" ? raw.computeSpeedBonus : null
    };
  }

  /* --------------------------------------------------------------------------
     2. REGISTRO & BUSCA DE ESPÉCIES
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

  function getAll() {
    return LIST.slice();
  }

  function getById(id) {
    if (!id) return null;
    const direct = BY_ID[id] || BY_ID[norm(id)];
    if (direct) return direct;
    return BY_NORM_NAME[norm(id)] || null;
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
     3. RESOLVEDORES MECÂNICOS (DESLOCAMENTO B3.2, VISÃO, TRAÇOS, MAGIAS, B4.3)
     -------------------------------------------------------------------------- */
  function getEffectiveSpeed(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return 9;
    const sub = getSubrace(sp.id, subraceId);
    if (sub && Number(sub.speed) > 0) return Number(sub.speed);
    return Number(sp.speed) || 9;
  }

  function getEffectiveDarkvision(speciesId, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return 0;
    const sub = getSubrace(sp.id, subraceId);
    const subDv = sub && sub.darkvision != null ? Number(sub.darkvision) : 0;
    return Math.max(Number(sp.darkvision) || 0, subDv);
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

  function getCreationChoices(speciesId) {
    const sp = getById(speciesId);
    if (!sp) return null;
    return {
      speciesId: sp.id,
      speciesName: sp.name,
      hasSubraceChoice: sp.subraces.length > 0,
      subraceLabel: sp.subraceLabel || "Linhagem / Subespécie",
      subraces: sp.subraces.slice(),
      hasSizeChoice: sp.sizeOptions.length > 1,
      sizeOptions: sp.sizeOptions.slice(),
      extraOriginFeat: sp.extraOriginFeat,
      skillChoice: sp.skillChoice ? deepClone(sp.skillChoice) : null,
      toolProfsFixed: sp.toolProfsFixed.slice(),
      toolProfsChoice: sp.toolProfsChoice ? deepClone(sp.toolProfsChoice) : null
    };
  }

  /**
   * Retorna marcos de evolução da Espécie desbloqueados em um nível total
   * específico (ex.: Aasimar Nv. 3 Revelação Celestial, Draconato Nv. 5 Voo,
   * Golias Nv. 5 Forma Grande — suporte à Árvore de Decisões B4.3).
   */
  function getLevelUpDecisions(speciesId, targetTotalLevel, subraceId) {
    const sp = getById(speciesId);
    if (!sp) return [];
    const lvl = Math.max(1, parseInt(targetTotalLevel, 10) || 1);
    const decisions = [];

    (sp.levelMilestones || []).forEach((ms) => {
      if (ms && Number(ms.lvl) === lvl) {
        decisions.push(deepClone(ms));
      }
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
    const spd = getEffectiveSpeed(sp.id, subraceId);
    const dv = getEffectiveDarkvision(sp.id, subraceId);
    const parts = [
      `Porte: ${sp.size}`,
      `Desl.: ${spd} m`,
      dv > 0 ? `Visão no Escuro: ${dv} m` : "Visão Comum"
    ];
    if (sp.carryMultiplier > 1) parts.push(`Carga ×${sp.carryMultiplier}`);
    if (sp.hpPerLevelBonus > 0) parts.push(`+${sp.hpPerLevelBonus} PV/nv`);
    if (sub) parts.unshift(sub.name);
    return parts.join(" • ");
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ESPECIES v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ESPECIES = {
    LIST,
    BY_ID,
    BY_NORM_NAME,
    registerSpecies,
    getAll,
    getById,
    findByName,
    getSubrace,
    getEffectiveSpeed,
    getEffectiveDarkvision,
    getResistances,
    getEffectiveTraits,
    getInnateSpellsForLevel,
    getCreationChoices,
    getLevelUpDecisions,
    getResourcePools,
    buildSummary
  };
})(window);
