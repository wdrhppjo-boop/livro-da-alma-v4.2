/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 62: REGISTRADOR MODULAR DO BESTIÁRIO
   Arquivo: data/monstros/registro-monstros.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
   Responsabilidades (Fix B5.4 & B9):
     - Registrar e normalizar todos os lotes de criaturas (`companheiros.js` e
       os 4 lotes por faixa de ND: `nd-0-a-4.js` .. `nd-17-a-30.js`)
     - Aplicar filtro Zero-Spoiler para jogadores via `LIVRO_ALMA_PREREQ`
       enquanto libera 100% da ficha completa dos próprios companheiros (B5.4)
     - Fornecer tabela oficial ND → XP (5.5e, ND 0 a 30), parser de ND,
       fábrica `createCompanionInstance()` e dados de preparo para Cozinha
       Monstruosa (porções e faixa de mutação por tamanho/ND)
     - Exportar `LIVRO_ALMA_MONSTROS` (e alias `GRIMORIO_BESTIARIO` para a Arena)
   ============================================================================ */

(function (global) {
  "use strict";

  const CREATURE_TYPES = [
    "Aberração",
    "Besta",
    "Celestial",
    "Constructo",
    "Corruptor",
    "Dragão",
    "Elemental",
    "Feérico",
    "Gigante",
    "Humanoide",
    "Limo",
    "Monstruosidade",
    "Morto-Vivo",
    "Planta"
  ];

  const SIZES = ["Miúdo", "Pequeno", "Médio", "Grande", "Enorme", "Imenso"];

  // Tabela oficial de XP por Nível de Desafio (5.5e / MM 2025)
  const CR_XP_TABLE = {
    "0": 10, "1/8": 25, "1/4": 50, "1/2": 100,
    "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800,
    "6": 2300, "7": 2900, "8": 3900, "9": 5000, "10": 5900,
    "11": 7200, "12": 8400, "13": 10000, "14": 11500, "15": 13000,
    "16": 15000, "17": 18000, "18": 20000, "19": 22000, "20": 25000,
    "21": 33000, "22": 41000, "23": 50000, "24": 62000, "25": 75000,
    "26": 90000, "27": 105000, "28": 120000, "29": 135000, "30": 155000
  };

  const LIST = [];
  const BY_ID = {};
  const BY_NORM_NAME = {};
  const LOADED_PACKS = [];

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function slugify(str) {
    return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }

  function getStore()  { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq() { return global.LIVRO_ALMA_PREREQ || null; }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function parseCR(cr) {
    if (typeof cr === "number" && !Number.isNaN(cr)) return cr;
    const s = String(cr == null ? "0" : cr).trim();
    if (s === "1/8") return 0.125;
    if (s === "1/4") return 0.25;
    if (s === "1/2") return 0.5;
    const n = parseFloat(s.replace(",", "."));
    return Number.isNaN(n) ? 0 : n;
  }

  function formatCR(cr) {
    const n = parseCR(cr);
    if (n === 0.125) return "1/8";
    if (n === 0.25) return "1/4";
    if (n === 0.5) return "1/2";
    return String(Math.round(n));
  }

  function getXpForCR(cr) {
    const key = formatCR(cr);
    return CR_XP_TABLE[key] != null ? CR_XP_TABLE[key] : 0;
  }

  function inferSpriteKey(type, name) {
    const n = norm(name);
    const t = norm(type);
    if (n.includes("dragao") || t === "dragao") return "dragon";
    if (n.includes("golem") || n.includes("defensor") || t === "constructo") return "construct";
    if (n.includes("vampiro") || n.includes("lich") || n.includes("esqueleto") || n.includes("zumbi") || t === "morto-vivo") return "vampire";
    if (n.includes("observador") || n.includes("beholder")) return "beholder";
    if (n.includes("devorador") || n.includes("aberracao") || t === "aberracao") return "mindflayer";
    if (n.includes("diabo") || n.includes("demonio") || n.includes("diabrete") || t === "corruptor") return "devil";
    if (n.includes("cavaleiro da morte") || n.includes("guerreiro")) return "deathknight";
    if (n.includes("goblin") || n.includes("orc") || n.includes("kobold")) return "goblin";
    return "owlbear";
  }

  /* --------------------------------------------------------------------------
     1. NORMALIZAÇÃO & REGISTRO DE LOTES DE CRIATURAS
     -------------------------------------------------------------------------- */
  function normalizeCreature(raw, packName) {
    const name = raw.name || raw.n || "Criatura";
    const id = raw.id || slugify(name);
    const crStr = formatCR(raw.cr != null ? raw.cr : raw.nd);
    const crNum = parseCR(crStr);
    const speedTxt = String(raw.speed || "9 m");
    const speedNorm = norm(speedTxt);
    const hasFly = raw.hasFly != null ? Boolean(raw.hasFly) : speedNorm.includes("voo");
    const hasSwim = raw.hasSwim != null ? Boolean(raw.hasSwim) : speedNorm.includes("natac");

    const attrs = Object.assign(
      { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 },
      raw.attrs || {}
    );

    const actions = Array.isArray(raw.actions) ? raw.actions.map((a) => {
      if (typeof a === "string") return { name: "Ataque", desc: a };
      return Object.assign({ name: "Ação", atkBonus: null, dmg: null, dmgType: null, desc: "" }, a);
    }) : [];

    const traits = Array.isArray(raw.traits) ? raw.traits.map((tr) => {
      if (typeof tr === "string") return { name: "Traço", desc: tr };
      return { name: tr.name || "Traço", desc: tr.desc || "" };
    }) : [];

    const firstAtk = actions.find((a) => a && (a.atkBonus != null || a.dmg));

    return {
      id,
      name,
      enName: raw.enName || raw.en || "",
      size: raw.size || "Médio",
      type: raw.type || "Besta",
      alignment: raw.alignment || "Imparcial",
      cr: crStr,
      crNum,
      xp: raw.xp != null ? Number(raw.xp) : getXpForCR(crStr),
      ac: Math.max(1, parseInt(raw.ac, 10) || 10),
      acNote: raw.acNote || "",
      hp: Math.max(1, parseInt(raw.hp, 10) || 10),
      hpFormula: raw.hpFormula || "",
      speed: speedTxt,
      hasFly,
      hasSwim,
      attrs,
      saves: raw.saves || "",
      skills: raw.skills || "",
      resistances: raw.resistances || "",
      immunities: raw.immunities || "",
      vulnerabilities: raw.vulnerabilities || "",
      senses: raw.senses || "Percepção passiva 10",
      languages: raw.languages || "—",
      traits,
      actions,
      bonusActions: Array.isArray(raw.bonusActions) ? raw.bonusActions.slice() : [],
      reactions: Array.isArray(raw.reactions) ? raw.reactions.slice() : [],
      legendaryActions: Array.isArray(raw.legendaryActions) ? raw.legendaryActions.slice() : [],
      playerTags: Array.isArray(raw.playerTags) ? raw.playerTags.slice() : [],
      scalesWithOwner: Boolean(raw.scalesWithOwner),
      scalingNote: raw.scalingNote || "",
      sprite: raw.sprite || inferSpriteKey(raw.type, name),
      // Campos de acesso rápido para a Arena 2D (Fix B9)
      atkBonus: raw.atkBonus != null ? Number(raw.atkBonus) : (firstAtk && firstAtk.atkBonus != null ? Number(firstAtk.atkBonus) : Math.max(2, Math.floor(crNum / 2) + 2)),
      dmg: raw.dmg || (firstAtk && firstAtk.dmg) || "1d6+1",
      dmgType: raw.dmgType || (firstAtk && firstAtk.dmgType) || "Concussão",
      source: raw.source || packName || "MM 2025",
      isCustom: Boolean(raw.isCustom)
    };
  }

  function registerMonsterPack(packName, entries) {
    let added = 0;
    (entries || []).forEach((raw) => {
      if (!raw) return;
      const mon = normalizeCreature(raw, packName);
      const idx = LIST.findIndex((x) => x.id === mon.id);
      if (idx >= 0) LIST[idx] = mon;
      else {
        LIST.push(mon);
        added++;
      }
      BY_ID[mon.id] = mon;
      BY_NORM_NAME[norm(mon.name)] = mon;
      if (mon.enName) BY_NORM_NAME[norm(mon.enName)] = mon;
    });

    if (packName && !LOADED_PACKS.some((p) => p.name === packName)) {
      LOADED_PACKS.push({ name: packName, count: (entries || []).length });
    }
    return added;
  }

  /* --------------------------------------------------------------------------
     2. BUSCA, FILTRO ZERO-SPOILER & FICHA COMPLETA DE COMPANHEIROS (FIX B5.4)
     -------------------------------------------------------------------------- */
  function getAll(customCreatures) {
    const customs = Array.isArray(customCreatures)
      ? customCreatures.map((c) => normalizeCreature(Object.assign({}, c, { isCustom: true, source: "Mestre (Custom)" })))
      : [];
    return LIST.concat(customs);
  }

  function getById(id, customCreatures) {
    if (!id) return null;
    if (BY_ID[id]) return BY_ID[id];
    const k = norm(id);
    if (BY_ID[k]) return BY_ID[k];
    if (Array.isArray(customCreatures)) {
      const found = customCreatures.find((c) => c && (c.id === id || slugify(c.name || c.n) === k));
      if (found) return normalizeCreature(Object.assign({}, found, { isCustom: true }));
    }
    return null;
  }

  function findByName(name, customCreatures) {
    if (!name) return null;
    const k = norm(name);
    if (BY_NORM_NAME[k]) return BY_NORM_NAME[k];
    if (Array.isArray(customCreatures)) {
      const found = customCreatures.find((c) => c && norm(c.name || c.n) === k);
      if (found) return normalizeCreature(Object.assign({}, found, { isCustom: true }));
    }
    return null;
  }

  function isVisibleForProfile(creature, profile) {
    if (!creature) return false;
    if (isGm()) return true;
    const prereq = getPrereq();
    if (prereq && typeof prereq.isCreatureVisibleToPlayer === "function") {
      return prereq.isCreatureVisibleToPlayer(creature, profile);
    }
    return Array.isArray(creature.playerTags) && creature.playerTags.includes("mount_common");
  }

  /**
   * B5.4: Devolve a ficha completa de qualquer criatura quando:
   *  - Modo Mestre está ativo, OU
   *  - A criatura é um companheiro pertencente ao jogador, OU
   *  - A criatura é elegível ao jogador no catálogo Zero-Spoiler.
   */
  function getFullStatBlock(creatureOrId, profile, customCreatures) {
    const mon = typeof creatureOrId === "string"
      ? getById(creatureOrId, customCreatures)
      : creatureOrId;
    if (!mon) return null;
    if (isGm()) return mon;

    const prereq = getPrereq();
    if (prereq && typeof prereq.canViewFullCompanionStats === "function" && prereq.canViewFullCompanionStats(mon.id, profile)) {
      return mon;
    }
    if (isVisibleForProfile(mon, profile)) return mon;
    return null;
  }

  function filterCreatures(filters, profile, customCreatures) {
    const f = filters || {};
    const q = norm(f.query || "");
    const gmMode = Boolean(f.ignoreZeroSpoiler || isGm());

    return getAll(customCreatures)
      .filter((m) => {
        if (!gmMode && !isVisibleForProfile(m, profile)) return false;
        if (f.type && f.type !== "all" && m.type !== f.type) return false;
        if (f.tag && f.tag !== "all" && !(m.playerTags || []).includes(f.tag)) return false;
        if (f.minCr != null && m.crNum < Number(f.minCr)) return false;
        if (f.maxCr != null && m.crNum > Number(f.maxCr)) return false;
        if (q) {
          const hay = norm(`${m.name} ${m.enName} ${m.type} ${m.size} nd ${m.cr}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.crNum - b.crNum) || a.name.localeCompare(b.name, "pt-BR"));
  }

  /* --------------------------------------------------------------------------
     3. FÁBRICA DE COMPANHEIRO ATIVO (FICHA COMPLETA SALVA NO PERFIL — B5.4)
     -------------------------------------------------------------------------- */
  function createCompanionInstance(creatureOrId, opts) {
    const o = opts || {};
    const mon = typeof creatureOrId === "string" ? getById(creatureOrId) : creatureOrId;
    if (!mon) return null;

    const uid = `comp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    return {
      id: uid,
      creatureId: mon.id,
      name: o.customName || mon.name,
      speciesName: mon.name,
      role: o.role || (mon.playerTags[0] || "companion"),
      size: mon.size,
      type: mon.type,
      cr: mon.cr,
      crNum: mon.crNum,
      ac: mon.ac,
      acNote: mon.acNote,
      hpMax: mon.hp,
      hpCurrent: mon.hp,
      hpTemp: 0,
      speed: mon.speed,
      attrs: Object.assign({}, mon.attrs),
      saves: mon.saves,
      skills: mon.skills,
      resistances: mon.resistances,
      immunities: mon.immunities,
      senses: mon.senses,
      languages: mon.languages,
      traits: (mon.traits || []).map((t) => Object.assign({}, t)),
      actions: (mon.actions || []).map((a) => Object.assign({}, a)),
      bonusActions: (mon.bonusActions || []).slice(),
      reactions: (mon.reactions || []).slice(),
      scalingNote: mon.scalingNote || "",
      sprite: mon.sprite,
      notes: o.notes || ""
    };
  }

  /* --------------------------------------------------------------------------
     4. INTEGRAÇÃO COZINHA MONSTRUOSA (PORÇÕES & TIER DE MUTAÇÃO POR ND/PORTE)
     -------------------------------------------------------------------------- */
  function getCookableInfo(creature) {
    if (!creature) return null;
    const inedibleTypes = ["Constructo", "Elemental", "Morto-Vivo"];
    const portionsBySize = { "Miúdo": 1, "Pequeno": 2, "Médio": 4, "Grande": 8, "Enorme": 16, "Imenso": 32 };
    const mutationTier = creature.crNum >= 11 ? "Forte" : creature.crNum >= 5 ? "Média" : "Fraca";
    return {
      edibleDefault: !inedibleTypes.includes(creature.type),
      requiresExoticChef: inedibleTypes.includes(creature.type),
      portions: portionsBySize[creature.size] || 4,
      mutationTier
    };
  }

  /* --------------------------------------------------------------------------
     5. EXPORTAÇÃO DUPLA (LIVRO_ALMA_MONSTROS & GRIMORIO_BESTIARIO)
     -------------------------------------------------------------------------- */
  const API = {
    CREATURE_TYPES,
    SIZES,
    CR_XP_TABLE,
    LIST,
    BY_ID,
    LOADED_PACKS,

    registerMonsterPack,
    normalizeCreature,
    parseCR,
    formatCR,
    getXpForCR,
    getAll,
    getById,
    findByName,
    isVisibleForProfile,
    getFullStatBlock,
    filterCreatures,
    createCompanionInstance,
    getCookableInfo
  };

  global.LIVRO_ALMA_MONSTROS = API;
  global.GRIMORIO_BESTIARIO = API;
})(window);
