/* ============================================================================
   LIVRO DA ALMA v5.0 — MOTOR DO BESTIÁRIO COMPLETO POR ND (LOTE 7 FINAL)
   Arquivo: data/monstros/registro-monstros.js
   Exportação Global: window.LIVRO_ALMA_MONSTROS & window.GRIMORIO_BESTIARIO
   Arquitetura v5.0:
     - 34 arquivos individuais por ND (`nd-0.js` até `nd-30.js`)
       + `nd-campanha.js` (exclusivas da campanha) + `companheiros.js`
       + Criaturas Homebrew criadas no Hub do Mestre (salvas no Backup .json)
     - Normalização completa de Statblock 5.5e (inclui suporte unificado a
       `legendary` / `legendaryActions`, `lair` / `lairActions`, tipo `Feérico`
       / `Fada`, habitats `Planar (...)`, filtro por fonte dos 7 livros e
       retrocompatibilidade total com `registerMonsterPack` de `companheiros.js`)
   ============================================================================ */

(function (global) {
  "use strict";

  const CR_ORDER = [
    "0", "1/8", "1/4", "1/2",
    "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",
    "11", "12", "13", "14", "15", "16", "17", "18", "19", "20",
    "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"
  ];

  const CR_XP_TABLE = {
    "0": 10, "1/8": 25, "1/4": 50, "1/2": 100,
    "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800,
    "6": 2300, "7": 2900, "8": 3900, "9": 5000, "10": 5900,
    "11": 7200, "12": 8400, "13": 10000, "14": 11500, "15": 13000,
    "16": 15000, "17": 18000, "18": 20000, "19": 22000, "20": 25000,
    "21": 33000, "22": 41000, "23": 50000, "24": 62000, "25": 75000,
    "26": 90000, "27": 105000, "28": 120000, "29": 135000, "30": 155000
  };

  const CREATURE_TYPES = [
    "Aberração", "Besta", "Celestial", "Constructo", "Corruptor",
    "Dragão", "Elemental", "Feérico", "Gigante", "Humanoide",
    "Limo", "Monstruosidade", "Morto-Vivo", "Planta"
  ];

  const CREATURE_SIZES = ["Miúdo", "Pequeno", "Médio", "Grande", "Enorme", "Imenso"];

  const HABITATS = [
    "Ártico", "Colina", "Costa", "Deserto", "Floresta", "Montanha",
    "Pântano", "Planície", "Planos", "Subaquático", "Subterrâneo", "Urbano"
  ];

  const SOURCES = [
    "MM 2024", "MPMM", "MToF", "ToB", "ToB2", "ToB3", "CC",
    "PHB 2024", "Campanha", "Campanha: Onde dorme o Criador", "Homebrew"
  ];

  const ATTRS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  // Armazenamento interno
  const registryMap = new Map();     // id -> criatura normalizada
  const companionMap = new Map();    // id -> criatura de companheiros.js
  const loadedPacks = {};            // packId -> count

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS DE ND, MODIFICADORES & NORMALIZAÇÃO
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function slug(str) {
    return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function normalizeCrString(rawCr) {
    if (rawCr == null || rawCr === "") return "0";
    const s = String(rawCr).trim().replace(",", ".");
    if (s === "0.125" || s === "1/8") return "1/8";
    if (s === "0.25"  || s === "1/4") return "1/4";
    if (s === "0.5"   || s === "1/2") return "1/2";
    const n = parseInt(s, 10);
    if (Number.isFinite(n)) return String(Math.max(0, Math.min(30, n)));
    return "0";
  }

  function parseCr(cr) {
    const c = normalizeCrString(cr);
    if (c === "1/8") return 0.125;
    if (c === "1/4") return 0.25;
    if (c === "1/2") return 0.5;
    return parseFloat(c) || 0;
  }

  function getXpForCr(cr) {
    const key = normalizeCrString(cr);
    return CR_XP_TABLE[key] != null ? CR_XP_TABLE[key] : 10;
  }

  function getBpForCr(cr) {
    const n = parseCr(cr);
    if (n < 5) return 2;
    return Math.min(9, Math.floor((n - 1) / 4) + 2);
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function toStringArray(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val.map((x) => String(x || "").trim()).filter(Boolean);
    return String(val).split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
  }

  function parseBonusMap(rawVal, upperKey) {
    if (!rawVal) return {};
    if (typeof rawVal === "object" && !Array.isArray(rawVal)) return Object.assign({}, rawVal);
    const out = {};
    String(rawVal).split(/[,;]+/).forEach((part) => {
      const m = part.trim().match(/^(.+?)\s+([+-]?\d+)$/);
      if (m) {
        const k = upperKey ? m[1].trim().toUpperCase() : m[1].trim();
        out[k] = parseInt(m[2], 10);
      }
    });
    return out;
  }

  function formatSpeedObject(sp) {
    if (!sp) return "9 m";
    if (typeof sp === "string") return sp;
    const parts = [];
    if (sp.walk) parts.push(`${sp.walk} m`);
    if (sp.burrow) parts.push(`Escavação ${sp.burrow} m`);
    if (sp.climb) parts.push(`Escalada ${sp.climb} m`);
    if (sp.fly) parts.push(`Voo ${sp.fly} m${sp.hover ? " (pairar)" : ""}`);
    if (sp.swim) parts.push(`Natação ${sp.swim} m`);
    return parts.length ? parts.join(", ") : "9 m";
  }

  function normalizeActionEntry(a) {
    if (!a) return null;
    if (typeof a === "string") {
      const idx = a.indexOf(":");
      if (idx > 0 && idx < 45) {
        return { name: a.slice(0, idx).trim(), desc: a.slice(idx + 1).trim() };
      }
      return { name: "Ação", desc: a };
    }
    const out = Object.assign({ name: "Ação", desc: "" }, a);
    if (out.atkBonus == null && out.desc) {
      const mAtk = out.desc.match(/([+-]\d+)\s*(?:para acertar|no ataque|acerto)/i);
      if (mAtk) out.atkBonus = parseInt(mAtk[1], 10);
    }
    if (!out.dmg && out.desc) {
      const mDmg = out.desc.match(/\((\d+d\d+(?:\s*[+-]\s*\d+)?)\)/);
      if (mDmg) out.dmg = mDmg[1].replace(/\s+/g, "");
    }
    if (!out.save && out.desc) {
      const mSave = out.desc.match(/TR\s+(?:de\s+)?(FOR|DES|CON|INT|SAB|CAR)[^0-9]{0,12}CD\s*(\d+)/i);
      if (mSave) out.save = `${mSave[1].toUpperCase()} CD ${mSave[2]}`;
    }
    if (!out.recharge && out.name) {
      const mRec = out.name.match(/Recarga\s*(\d)(?:\s*[–-]\s*(\d))?/i);
      if (mRec) out.recharge = mRec[2] ? `${mRec[1]}-${mRec[2]}` : mRec[1];
    }
    return out;
  }

  function normalizeCreatureType(rawType) {
    const t = String(rawType || "Monstruosidade").trim();
    if (norm(t) === "fada") return "Feérico";
    return t;
  }

  function normalizeMonster(raw, meta) {
    if (!raw || typeof raw !== "object") return null;
    const m = meta || {};
    const name = String(raw.name || raw.nome || "").trim();
    if (!name) return null;

    const id = String(raw.id || slug(name)).trim();
    const cr = normalizeCrString(raw.cr != null ? raw.cr : (raw.nd != null ? raw.nd : m.cr));
    const crNum = parseCr(cr);
    const bp = Number(raw.bp) || getBpForCr(cr);
    const xp = Number(raw.xp) > 0 ? Number(raw.xp) : getXpForCr(cr);

    const rawAttrs = raw.attrs || raw.attributes || {};
    const attrs = {
      FOR: Number(rawAttrs.FOR != null ? rawAttrs.FOR : (raw.str || 10)) || 10,
      DES: Number(rawAttrs.DES != null ? rawAttrs.DES : (raw.dex || 10)) || 10,
      CON: Number(rawAttrs.CON != null ? rawAttrs.CON : (raw.con || 10)) || 10,
      INT: Number(rawAttrs.INT != null ? rawAttrs.INT : (raw.int || 10)) || 10,
      SAB: Number(rawAttrs.SAB != null ? rawAttrs.SAB : (raw.wis || 10)) || 10,
      CAR: Number(rawAttrs.CAR != null ? rawAttrs.CAR : (raw.cha || 10)) || 10
    };

    const dexMod = getMod(attrs.DES);
    const sabMod = getMod(attrs.SAB);
    const initBonus = raw.initBonus != null ? Number(raw.initBonus) : (raw.init != null ? Number(raw.init) : dexMod);

    const skills = parseBonusMap(raw.skills, false);
    const saves = parseBonusMap(raw.saves, true);
    const percBonus = skills["Percepção"] != null ? Number(skills["Percepção"]) : (skills["percepcao"] != null ? Number(skills["percepcao"]) : sabMod);
    const passivePerception = Number(raw.passivePerception) || (10 + percBonus);

    const speedObj = (raw.speed && typeof raw.speed === "object") ? Object.assign({}, raw.speed) : null;
    const speedText = typeof raw.speed === "string" ? raw.speed : formatSpeedObject(speedObj);
    const hasFly = Boolean(raw.hasFly || (speedObj && speedObj.fly) || /voo/i.test(speedText));
    const hasSwim = Boolean(raw.hasSwim || (speedObj && speedObj.swim) || /nata[cç][aã]o/i.test(speedText));

    const traits = Array.isArray(raw.traits) ? raw.traits.map((t) => (typeof t === "string" ? { name: "Traço", desc: t } : t)).filter(Boolean) : [];
    const actions = Array.isArray(raw.actions) ? raw.actions.map(normalizeActionEntry).filter(Boolean) : [];
    const bonusActions = Array.isArray(raw.bonusActions) ? raw.bonusActions.map(normalizeActionEntry).filter(Boolean) : [];
    const reactions = Array.isArray(raw.reactions) ? raw.reactions.map(normalizeActionEntry).filter(Boolean) : [];

    // Suporte unificado a `legendary` (objeto) e `legendaryActions` (array do Lote 7)
    let legendary = null;
    if (raw.legendary && typeof raw.legendary === "object") {
      legendary = {
        uses: Number(raw.legendary.uses) || 3,
        desc: raw.legendary.desc || "",
        actions: Array.isArray(raw.legendary.actions) ? raw.legendary.actions.map(normalizeActionEntry).filter(Boolean) : []
      };
    } else if (Array.isArray(raw.legendaryActions) && raw.legendaryActions.length) {
      legendary = {
        uses: Number(raw.legendaryUses) || 3,
        desc: "",
        actions: raw.legendaryActions.map(normalizeActionEntry).filter(Boolean)
      };
    }

    // Suporte unificado a `lair` (objeto) e `lairActions` (array do Lote 7)
    let lair = null;
    if (raw.lair && typeof raw.lair === "object") {
      lair = {
        desc: raw.lair.desc || "",
        actions: Array.isArray(raw.lair.actions) ? raw.lair.actions : [],
        regionEffects: Array.isArray(raw.lair.regionEffects) ? raw.lair.regionEffects : []
      };
    } else if (Array.isArray(raw.lairActions) && raw.lairActions.length) {
      lair = {
        desc: "",
        actions: raw.lairActions.map((a) => (typeof a === "string" ? a : `${a.name ? a.name + ". " : ""}${a.desc || ""}`.trim())).filter(Boolean),
        regionEffects: []
      };
    }

    const spellcasting = raw.spellcasting && typeof raw.spellcasting === "object" ? Object.assign({}, raw.spellcasting) : null;
    const hasSpells = Boolean(
      spellcasting ||
      traits.some((t) => /conjura|magia/i.test(t.name || "")) ||
      actions.some((a) => /conjura/i.test(a.name || ""))
    );

    const isLegendary = Boolean(
      (legendary && ((legendary.actions && legendary.actions.length) || legendary.uses > 0)) ||
      traits.some((t) => /lend[áa]ri/i.test(t.name || ""))
    );

    const playerTags = Array.isArray(raw.playerTags) ? raw.playerTags.slice() : [];
    const tags = Array.isArray(raw.tags) ? raw.tags.slice() : [];
    const typeStr = normalizeCreatureType(raw.type);
    const isCompanion = Boolean(
      raw.companionEligible || m.isCompanion || playerTags.length > 0 ||
      tags.some((tg) => /familiar|montaria|companheiro|forma_selvagem|servo/i.test(String(tg))) ||
      (norm(typeStr) === "besta" && crNum <= 1)
    );

    return {
      id,
      name,
      en: String(raw.en || raw.enName || "").trim(),
      size: String(raw.size || "Médio").trim(),
      type: typeStr,
      tag: String(raw.tag || raw.subtype || "").trim(),
      alignment: String(raw.alignment || "Sem Alinhamento").trim(),
      cr,
      crNum,
      xp,
      bp,
      ac: Math.max(1, Number(raw.ac) || 10),
      acNote: String(raw.acNote || "").trim(),
      hp: Math.max(1, Number(raw.hp) || 10),
      hpFormula: String(raw.hpFormula || raw.hitDice || "").trim(),
      initBonus,
      speed: speedText,
      speedObj,
      hasFly,
      hasSwim,
      attrs,
      saves,
      skills,
      vulnerabilities: toStringArray(raw.vulnerabilities),
      resistances: toStringArray(raw.resistances),
      immunities: toStringArray(raw.immunities),
      conditionImmunities: toStringArray(raw.conditionImmunities),
      gear: toStringArray(raw.gear),
      senses: String(raw.senses || `Percepção Passiva ${passivePerception}`).trim(),
      passivePerception,
      languages: String(raw.languages || "—").trim(),
      habitats: toStringArray(raw.habitats),
      treasure: String(raw.treasure || "—").trim(),
      tags,
      playerTags,
      sprite: raw.sprite ? String(raw.sprite).trim() : "",
      scalesWithOwner: Boolean(raw.scalesWithOwner),
      scalingNote: String(raw.scalingNote || "").trim(),
      companionEligible: isCompanion,
      isLegendary,
      isSpellcaster: hasSpells,
      traits,
      actions,
      bonusActions,
      reactions,
      spellcasting,
      legendary,
      legendaryActions: legendary ? legendary.actions : [],
      lair,
      lairActions: lair ? lair.actions : [],
      lore: String(raw.lore || raw.desc || "").trim(),
      chapter: String(raw.chapter || m.chapter || "").trim(),
      isBoss: Boolean(raw.isBoss),
      extraction: raw.extraction && typeof raw.extraction === "object" ? Object.assign({}, raw.extraction) : null,
      source: String(raw.source || m.source || "MM 2024").trim(),
      priority: raw.priority != null ? Number(raw.priority) : (m.priority != null ? Number(m.priority) : 99),
      isCampaign: Boolean(raw.isCampaign || m.isCampaign),
      isCustom: Boolean(raw.isCustom || m.isCustom),
      packId: String(m.packId || raw.packId || "core")
    };
  }

  /* --------------------------------------------------------------------------
     2. REGISTRO MODULAR (34 NDs + COMPANHEIROS + CAMPANHA + LEGADO v4.x)
     -------------------------------------------------------------------------- */
  function registerMonsters(list, meta) {
    if (!Array.isArray(list)) return 0;
    const m = meta || {};
    let count = 0;
    list.forEach((raw) => {
      const normalized = normalizeMonster(raw, m);
      if (!normalized) return;
      const prev = registryMap.get(normalized.id);
      if (!prev || m.override !== false) {
        registryMap.set(normalized.id, normalized);
        count++;
      }
      if (m.isCompanion || (normalized.playerTags && normalized.playerTags.length > 0)) {
        companionMap.set(normalized.id, normalized);
      }
    });
    if (m.packId) loadedPacks[m.packId] = (loadedPacks[m.packId] || 0) + count;
    return count;
  }

  function registerByCr(crKey, list, sourceLabel) {
    const cr = normalizeCrString(crKey);
    return registerMonsters(list, {
      packId: `nd_${cr.replace("/", "_")}`,
      cr,
      source: sourceLabel || "MM 2024",
      override: true
    });
  }

  function registerCampaignMonsters(list) {
    return registerMonsters(list, {
      packId: "nd_campanha",
      source: "Campanha",
      isCampaign: true,
      override: true
    });
  }

  function registerCompanions(list) {
    if (!Array.isArray(list)) return 0;
    let count = 0;
    list.forEach((raw) => {
      const n = normalizeMonster(raw, {
        packId: "companheiros",
        isCompanion: true,
        source: raw && raw.source ? raw.source : "PHB 2024"
      });
      if (!n) return;
      companionMap.set(n.id, n);
      if (!registryMap.has(n.id)) registryMap.set(n.id, n);
      count++;
    });
    loadedPacks["companheiros"] = (loadedPacks["companheiros"] || 0) + count;
    return count;
  }

  function registerPack(packIdOrList, maybeList) {
    if (Array.isArray(packIdOrList)) return registerMonsters(packIdOrList, { packId: "legacy", override: false });
    if (Array.isArray(maybeList)) {
      const label = String(packIdOrList || "legacy");
      if (/companheir|montaria|forma|familiar/i.test(label)) {
        return registerCompanions(maybeList);
      }
      return registerMonsters(maybeList, { packId: label, override: true });
    }
    return 0;
  }

  function registerBatch(list, packId) {
    return registerMonsters(list, { packId: packId || "batch", override: true });
  }

  /* --------------------------------------------------------------------------
     3. CONSULTAS, FILTROS COMPLETOS & ADAPTERS (ARENA / COMPANHEIROS)
     -------------------------------------------------------------------------- */
  function getStoredCustomList(explicitCustom) {
    if (Array.isArray(explicitCustom)) return explicitCustom;
    if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.getCustomCreatures === "function") {
      return global.LIVRO_ALMA_MESTRE_HUB.getCustomCreatures();
    }
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.getCampaign === "function") {
      const camp = global.LIVRO_ALMA_STORE.getCampaign();
      if (camp && Array.isArray(camp.customCreatures)) return camp.customCreatures;
    }
    return [];
  }

  function getAll(customList) {
    const customs = getStoredCustomList(customList).map((c) => normalizeMonster(c, { isCustom: true, source: c.source || "Homebrew" })).filter(Boolean);
    const merged = new Map();
    registryMap.forEach((v, k) => merged.set(k, v));
    customs.forEach((c) => merged.set(c.id, c));
    return Array.from(merged.values()).sort((a, b) => (a.crNum - b.crNum) || a.name.localeCompare(b.name, "pt-BR"));
  }

  function getById(id, customList) {
    if (!id) return null;
    const customs = getStoredCustomList(customList);
    const hitCustom = customs.find((c) => c && c.id === id);
    if (hitCustom) return normalizeMonster(hitCustom, { isCustom: true, source: hitCustom.source || "Homebrew" });
    return registryMap.get(id) || companionMap.get(id) || null;
  }

  function findByName(name, customList) {
    const q = norm(name);
    if (!q) return null;
    return getAll(customList).find((m) => norm(m.name) === q || norm(m.en) === q) || null;
  }

  function getCompanions(customList) {
    const out = new Map();
    companionMap.forEach((v, k) => out.set(k, v));
    getAll(customList).forEach((m) => { if (m.companionEligible) out.set(m.id, m); });
    return Array.from(out.values()).sort((a, b) => (a.crNum - b.crNum) || a.name.localeCompare(b.name, "pt-BR"));
  }

  function getByPlayerTag(tagKey, customList) {
    const t = norm(tagKey);
    if (!t) return getCompanions(customList);
    return getCompanions(customList).filter((m) => Array.isArray(m.playerTags) && m.playerTags.some((pt) => norm(pt) === t));
  }

  function getByCr(crKey, customList) {
    const target = normalizeCrString(crKey);
    return getAll(customList).filter((m) => m.cr === target);
  }

  function getCrCounts(customList) {
    const counts = {};
    CR_ORDER.forEach((k) => { counts[k] = 0; });
    getAll(customList).forEach((m) => {
      counts[m.cr] = (counts[m.cr] || 0) + 1;
    });
    return counts;
  }

  function matchesHabitat(monsterHabitats, targetHabitat) {
    const hq = norm(targetHabitat);
    if (hq === "planos" || hq === "planar") {
      return monsterHabitats.some((h) => {
        const nh = norm(h);
        return nh.includes("planar") || nh.includes("plano");
      });
    }
    return monsterHabitats.some((h) => {
      const nh = norm(h);
      return nh.includes(hq) || hq.includes(nh);
    });
  }

  function filter(opts, customList) {
    const f = opts || {};
    const q = norm(f.query || "");
    const minCr = f.minCr != null && f.minCr !== "" && f.minCr !== "all" ? parseCr(f.minCr) : null;
    const maxCr = f.maxCr != null && f.maxCr !== "" && f.maxCr !== "all" ? parseCr(f.maxCr) : null;

    return getAll(customList).filter((m) => {
      if (minCr != null && m.crNum < minCr) return false;
      if (maxCr != null && m.crNum > maxCr) return false;
      if (f.type && f.type !== "all") {
        const tq = norm(f.type);
        const mt = norm(m.type);
        const sameFey = (tq === "fada" || tq === "feerico") && (mt === "fada" || mt === "feerico");
        if (!sameFey && mt !== tq) return false;
      }
      if (f.size && f.size !== "all" && norm(m.size) !== norm(f.size)) return false;
      if (f.source && f.source !== "all" && norm(m.source) !== norm(f.source)) return false;
      if (f.habitat && f.habitat !== "all" && !matchesHabitat(m.habitats, f.habitat)) return false;
      if (f.legendaryOnly && !m.isLegendary) return false;
      if (f.spellcasterOnly && !m.isSpellcaster) return false;
      if (f.companionOnly && !m.companionEligible) return false;
      if (f.campaignOrCustomOnly && !m.isCampaign && !m.isCustom) return false;
      if (q) {
        const traitTxt = (m.traits || []).map((t) => `${t.name} ${t.desc}`).join(" ");
        const actTxt = (m.actions || []).map((a) => `${a.name} ${a.desc}`).join(" ");
        const hay = norm(`${m.name} ${m.en} ${m.type} ${m.tag} ${m.cr} ${m.size} ${m.source} ${m.habitats.join(" ")} ${traitTxt} ${actTxt}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO GLOBAL (`LIVRO_ALMA_MONSTROS` & `GRIMORIO_BESTIARIO` v5.0)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "5.0.2",
    CR_ORDER,
    CR_XP_TABLE,
    CREATURE_TYPES,
    CREATURE_SIZES,
    HABITATS,
    SOURCES,
    ATTRS,
    loadedPacks,

    // Registro modular (v5.0 + aliases de retrocompatibilidade v4.x)
    registerMonsters,
    registerMonsterPack: registerPack,
    registerByCr,
    registerCampaignMonsters,
    registerCompanions,
    registerPack,
    registerBatch,
    registerTier: registerPack,
    registerList: registerMonsters,
    register: registerPack,
    normalizeMonster,

    // Consulta & Filtros
    getAll,
    getById,
    findByName,
    getCompanions,
    getByPlayerTag,
    getByCr,
    getCrCounts,
    filter,

    // Helpers
    normalizeCrString,
    parseCr,
    getXpForCr,
    getBpForCr,
    getMod,
    fmtMod,
    formatSpeedObject,

    // Getters dinâmicos para consumidores que acessam `.LIST` diretamente
    get LIST() { return getAll(); },
    get COMPANIONS() { return getCompanions(); }
  };

  global.LIVRO_ALMA_MONSTROS = API;
  global.GRIMORIO_BESTIARIO = API;
})(window);