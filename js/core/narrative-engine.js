/* ============================================================================
   LIVRO DA ALMA v8.3.0 — LOTE 1: MOTOR NARRATIVO PROCEDURAL 100% OFFLINE
   Arquivo: js/core/narrative-engine.js
   Exportação Global: window.LIVRO_ALMA_NARRATIVE
   Pilares:
     1. Sementes Reprodutíveis (PRNG Mulberry32 + hash xmur3)
     2. Coerência por Tags (pickWeighted / pickWeightedN / collectTags)
     3. Gramática Generativa PT-BR estilo Tracery (expand)
     4. Sistema Lock & Reroll por bloco (getLocker)
     5. Léxico Compartilhado PT-BR & Escalas D&D 5.5e (LEXICON)
     6. Utilitários editoriais compartilhados (barra de semente, favoritos
        compatíveis com SCHEMA_VERSION 9, cópia limpa e integração com Ficha)
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "8.3.0";
  const SEED_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

  /* --------------------------------------------------------------------------
     1. PRNG DETERMINÍSTICO (MULBERRY32 + XMUR3) & SEMENTES REPRODUTÍVEIS
     -------------------------------------------------------------------------- */
  function hashSeed(seedInput) {
    const str = String(seedInput == null ? "LIVRO-ALMA" : seedInput).trim() || "LIVRO-ALMA";
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }

  function mulberry32(initialState) {
    let a = initialState >>> 0;
    return function nextFloat() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createRng(seed) {
    const seedStr = String(seed == null ? makeSeed("GEN") : seed).trim().toUpperCase();
    const nextFn = mulberry32(hashSeed(seedStr));

    const rng = {
      seed: seedStr,
      next() {
        return nextFn();
      },
      int(min, max) {
        const lo = Math.ceil(Number(min) || 0);
        const hi = Math.floor(Number(max) || 0);
        if (hi <= lo) return lo;
        return lo + Math.floor(nextFn() * (hi - lo + 1));
      },
      float(min, max) {
        const lo = Number(min) || 0;
        const hi = Number(max) || 1;
        return lo + nextFn() * (hi - lo);
      },
      chance(percent) {
        const p = Number(percent) || 0;
        if (p <= 0) return false;
        if (p >= 100) return true;
        return nextFn() * 100 < p;
      },
      pick(arr) {
        if (!Array.isArray(arr) || !arr.length) return null;
        return arr[Math.floor(nextFn() * arr.length)];
      },
      shuffle(arr) {
        const copy = Array.isArray(arr) ? arr.slice() : [];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(nextFn() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      },
      fork(salt) {
        return createRng(`${seedStr}::${String(salt == null ? "0" : salt)}`);
      }
    };

    return rng;
  }

  function randomUint32() {
    if (global.crypto && typeof global.crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      global.crypto.getRandomValues(buf);
      return buf[0] >>> 0;
    }
    return Math.floor(Math.random() * 0xFFFFFFFF) >>> 0;
  }

  function makeSeed(prefix) {
    const cleanPrefix = String(prefix || "GEN")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 5) || "GEN";

    let code = "";
    for (let i = 0; i < 4; i++) {
      const idx = randomUint32() % SEED_ALPHABET.length;
      code += SEED_ALPHABET[idx];
    }
    return `${cleanPrefix}-${code}`;
  }

  function normalizeSeed(raw, fallbackPrefix) {
    const cleaned = String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, "")
      .slice(0, 24);
    return cleaned || makeSeed(fallbackPrefix || "GEN");
  }

  /* --------------------------------------------------------------------------
     2. COERÊNCIA POR TAGS (pickWeighted / pickWeightedN / collectTags)
     -------------------------------------------------------------------------- */
  function normalizeTag(tag) {
    return String(tag || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function collectTags() {
    const set = new Set();
    for (let i = 0; i < arguments.length; i++) {
      const src = arguments[i];
      if (!src) continue;
      if (typeof src === "string") {
        const t = normalizeTag(src);
        if (t && t !== "all" && t !== "aleatorio") set.add(t);
      } else if (Array.isArray(src)) {
        src.forEach((entry) => {
          if (typeof entry === "string") {
            const t = normalizeTag(entry);
            if (t && t !== "all" && t !== "aleatorio") set.add(t);
          } else if (entry && Array.isArray(entry.tags)) {
            entry.tags.forEach((sub) => {
              const t = normalizeTag(sub);
              if (t) set.add(t);
            });
          }
        });
      } else if (typeof src === "object" && Array.isArray(src.tags)) {
        src.tags.forEach((sub) => {
          const t = normalizeTag(sub);
          if (t) set.add(t);
        });
      }
    }
    return Array.from(set);
  }

  function scoreByTags(item, activeTags, opts) {
    const o = opts || {};
    const baseWeight = (item && typeof item === "object" && typeof item.weight === "number")
      ? Math.max(0.05, item.weight)
      : 1;
    const tagBoost = typeof o.tagBoost === "number" ? o.tagBoost : 2.4;
    const maxMult = typeof o.maxBoost === "number" ? o.maxBoost : 24;
    const minWeight = typeof o.minWeight === "number" ? o.minWeight : 0.05;

    const itemTags = (item && typeof item === "object" && Array.isArray(item.tags))
      ? item.tags.map(normalizeTag).filter(Boolean)
      : [];

    const activeSet = new Set(collectTags(activeTags));
    const penalizeSet = new Set(collectTags(o.penalizeTags));

    let matches = 0;
    let penalties = 0;
    itemTags.forEach((t) => {
      if (activeSet.has(t)) matches++;
      if (penalizeSet.has(t)) penalties++;
    });

    let mult = matches > 0 ? Math.min(maxMult, Math.pow(tagBoost, matches)) : 1;
    if (penalties > 0) {
      mult = mult / Math.pow(2.5, penalties);
    }

    return Math.max(minWeight, baseWeight * mult);
  }

  function pickWeighted(list, rng, activeTags, opts) {
    if (!Array.isArray(list) || !list.length) return null;
    const o = opts || {};
    const excludeSet = new Set(Array.isArray(o.exclude) ? o.exclude : []);
    const excludeIds = new Set(Array.isArray(o.excludeIds) ? o.excludeIds : []);
    const filterFn = typeof o.filter === "function" ? o.filter : null;

    let candidates = list.filter((item) => {
      if (item == null) return false;
      if (excludeSet.has(item)) return false;
      if (typeof item === "object" && item.id != null && excludeIds.has(item.id)) return false;
      if (filterFn && !filterFn(item)) return false;
      return true;
    });

    if (!candidates.length) candidates = list.slice();

    const weights = candidates.map((item) => scoreByTags(item, activeTags, o));
    const total = weights.reduce((acc, w) => acc + w, 0);
    if (total <= 0) return candidates[0];

    const r = (rng && typeof rng.next === "function" ? rng.next() : Math.random()) * total;
    let acc = 0;
    for (let i = 0; i < candidates.length; i++) {
      acc += weights[i];
      if (r <= acc) return candidates[i];
    }
    return candidates[candidates.length - 1];
  }

  function pickWeightedN(list, count, rng, activeTags, opts) {
    const n = Math.max(0, parseInt(count, 10) || 0);
    if (!Array.isArray(list) || !list.length || n === 0) return [];
    const out = [];
    const used = [];
    const usedIds = [];
    const baseOpts = Object.assign({}, opts || {});

    for (let i = 0; i < n && i < list.length; i++) {
      const chosen = pickWeighted(list, rng, activeTags, Object.assign({}, baseOpts, {
        exclude: (baseOpts.exclude || []).concat(used),
        excludeIds: (baseOpts.excludeIds || []).concat(usedIds)
      }));
      if (!chosen) break;
      out.push(chosen);
      used.push(chosen);
      if (chosen && typeof chosen === "object" && chosen.id != null) {
        usedIds.push(chosen.id);
      }
    }
    return out;
  }

  /* --------------------------------------------------------------------------
     3. GRAMÁTICA GENERATIVA PT-BR (ESTILO TRACERY: #chave.mod#)
     -------------------------------------------------------------------------- */
  function applyTextModifier(text, mod) {
    const s = String(text == null ? "" : text);
    if (!mod) return s;
    const m = String(mod).toLowerCase();
    if (m === "cap" || m === "capitalize") {
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
    }
    if (m === "lower" || m === "lowercase") {
      return s.toLowerCase();
    }
    if (m === "upper" || m === "uppercase") {
      return s.toUpperCase();
    }
    if (m === "title") {
      const minor = new Set(["de", "da", "do", "das", "dos", "e", "em", "na", "no", "com", "sem", "por", "para", "a", "o"]);
      return s
        .split(/\s+/)
        .map((w, idx) => {
          const low = w.toLowerCase();
          if (idx > 0 && minor.has(low)) return low;
          return low ? low.charAt(0).toUpperCase() + low.slice(1) : low;
        })
        .join(" ");
    }
    return s;
  }

  function extractEntryText(entry) {
    if (entry == null) return "";
    if (typeof entry === "string" || typeof entry === "number") return String(entry);
    if (typeof entry === "object") {
      return String(entry.text || entry.label || entry.name || entry.title || "");
    }
    return "";
  }

  function resolveGrammarSymbol(key, grammar, rng, activeTags) {
    const g = grammar || {};
    let source = g[key];

    if (source === undefined && LEXICON_GRAMMAR_MAP[key]) {
      source = LEXICON_GRAMMAR_MAP[key]();
    }

    if (typeof source === "function") {
      source = source(rng, activeTags);
    }

    if (Array.isArray(source)) {
      if (!source.length) return "";
      const hasTaggedObj = source.some((x) => x && typeof x === "object" && (Array.isArray(x.tags) || typeof x.weight === "number"));
      const picked = hasTaggedObj
        ? pickWeighted(source, rng, activeTags)
        : (rng && typeof rng.pick === "function" ? rng.pick(source) : source[0]);
      return extractEntryText(picked);
    }

    return extractEntryText(source);
  }

  function expand(template, grammar, rng, activeTags, depth) {
    const level = depth || 0;
    if (level > 16) return String(template || "");
    const text = String(template == null ? "" : template);
    if (text.indexOf("#") === -1) return text;

    const r = rng || createRng(makeSeed("EXP"));
    return text.replace(/#([a-zA-Z0-9_]+)((?:\.[a-zA-Z0-9_]+)*)#/g, function (_match, key, modsStr) {
      const rawValue = resolveGrammarSymbol(key, grammar, r, activeTags);
      if (!rawValue) return "";
      let expanded = expand(rawValue, grammar, r, activeTags, level + 1);
      if (modsStr) {
        const mods = modsStr.split(".").filter(Boolean);
        mods.forEach((m) => {
          expanded = applyTextModifier(expanded, m);
        });
      }
      return expanded;
    });
  }

  /* --------------------------------------------------------------------------
     4. SISTEMA LOCK & REROLL POR GERADOR (getLocker)
     -------------------------------------------------------------------------- */
  const lockersRegistry = Object.create(null);

  function getLocker(genId) {
    const id = String(genId || "default").trim().toLowerCase();
    if (lockersRegistry[id]) return lockersRegistry[id];

    const lockedSet = new Set();

    const locker = {
      genId: id,
      isLocked(blockKey) {
        return lockedSet.has(String(blockKey));
      },
      lock(blockKey) {
        lockedSet.add(String(blockKey));
        return true;
      },
      unlock(blockKey) {
        lockedSet.delete(String(blockKey));
        return false;
      },
      toggle(blockKey) {
        const k = String(blockKey);
        if (lockedSet.has(k)) {
          lockedSet.delete(k);
          return false;
        }
        lockedSet.add(k);
        return true;
      },
      clear() {
        lockedSet.clear();
      },
      getLockedKeys() {
        return Array.from(lockedSet);
      },
      hasLocks() {
        return lockedSet.size > 0;
      },
      count() {
        return lockedSet.size;
      },
      resolveBlock(blockKey, prevState, computeFn) {
        const k = String(blockKey);
        if (lockedSet.has(k) && prevState && prevState[k] !== undefined) {
          return prevState[k];
        }
        return typeof computeFn === "function" ? computeFn() : null;
      },
      extractLockedTags(prevState, blockKeys) {
        if (!prevState || !lockedSet.size) return [];
        const keys = Array.isArray(blockKeys) ? blockKeys : Array.from(lockedSet);
        const sources = [];
        keys.forEach((k) => {
          if (lockedSet.has(k) && prevState[k] != null) {
            sources.push(prevState[k]);
          }
        });
        return collectTags(sources);
      }
    };

    lockersRegistry[id] = locker;
    return locker;
  }

  /* --------------------------------------------------------------------------
     5. LÉXICO COMPARTILHADO PT-BR & ESCALAS D&D 5.5e (LEXICON)
     -------------------------------------------------------------------------- */
  const THEMES = [
    { id: "aleatorio", label: "Qualquer Tema",      tags: [] },
    { id: "urbano",    label: "Urbano & Guildas",   tags: ["urbano"] },
    { id: "submundo",  label: "Submundo & Crime",   tags: ["submundo", "urbano"] },
    { id: "sombrio",   label: "Sombrio & Oculto",   tags: ["sombrio"] },
    { id: "arcano",    label: "Arcano & Erudito",   tags: ["arcano"] },
    { id: "nobre",     label: "Nobreza & Corte",    tags: ["nobre", "urbano"] },
    { id: "selvagem",  label: "Selvagem & Ermos",   tags: ["selvagem", "fronteira"] },
    { id: "maritimo",  label: "Marítimo & Portos",  tags: ["maritimo"] },
    { id: "religioso", label: "Sagrado & Ordens",   tags: ["religioso"] }
  ];

  const TIER_SCALES = {
    1: {
      tier: 1,
      roman: "I",
      label: "Patamar I (Nv. 1–4)",
      shortLabel: "Patamar I",
      bountyPo: [35, 150],
      trinketPo: [5, 35],
      bookPo: [15, 75],
      maxSpellCircle: 2,
      dcEasy: 10,
      dcMed: 13,
      dcHard: 15,
      dcVeryHard: 18
    },
    2: {
      tier: 2,
      roman: "II",
      label: "Patamar II (Nv. 5–10)",
      shortLabel: "Patamar II",
      bountyPo: [200, 750],
      trinketPo: [25, 150],
      bookPo: [60, 280],
      maxSpellCircle: 5,
      dcEasy: 12,
      dcMed: 15,
      dcHard: 17,
      dcVeryHard: 20
    },
    3: {
      tier: 3,
      roman: "III",
      label: "Patamar III (Nv. 11–16)",
      shortLabel: "Patamar III",
      bountyPo: [1000, 3500],
      trinketPo: [120, 600],
      bookPo: [250, 950],
      maxSpellCircle: 7,
      dcEasy: 14,
      dcMed: 17,
      dcHard: 20,
      dcVeryHard: 23
    },
    4: {
      tier: 4,
      roman: "IV",
      label: "Patamar IV (Nv. 17–20)",
      shortLabel: "Patamar IV",
      bountyPo: [4500, 15000],
      trinketPo: [500, 2500],
      bookPo: [800, 3500],
      maxSpellCircle: 9,
      dcEasy: 16,
      dcMed: 19,
      dcHard: 22,
      dcVeryHard: 26
    }
  };

  const NAMES_FIRST = [
    { name: "Aldous",   g: "m", tags: ["nobre", "arcano"] },
    { name: "Beatriz",  g: "f", tags: ["nobre", "urbano"] },
    { name: "Bram",     g: "m", tags: ["urbano", "fronteira"] },
    { name: "Caio",     g: "m", tags: ["urbano", "nobre"] },
    { name: "Catarina", g: "f", tags: ["religioso", "nobre"] },
    { name: "Cedric",   g: "m", tags: ["nobre", "religioso"] },
    { name: "Clarice",  g: "f", tags: ["arcano", "urbano"] },
    { name: "Corvus",   g: "m", tags: ["sombrio", "submundo"] },
    { name: "Dahlia",   g: "f", tags: ["sombrio", "nobre"] },
    { name: "Dante",    g: "m", tags: ["sombrio", "urbano"] },
    { name: "Doran",    g: "m", tags: ["fronteira", "selvagem"] },
    { name: "Elena",    g: "f", tags: ["religioso", "urbano"] },
    { name: "Elias",    g: "m", tags: ["religioso", "arcano"] },
    { name: "Estela",   g: "f", tags: ["arcano", "maritimo"] },
    { name: "Fenwick",  g: "m", tags: ["submundo", "arcano"] },
    { name: "Freya",    g: "f", tags: ["selvagem", "fronteira"] },
    { name: "Garrick",  g: "m", tags: ["fronteira", "maritimo"] },
    { name: "Giselle",  g: "f", tags: ["nobre", "submundo"] },
    { name: "Heitor",   g: "m", tags: ["nobre", "fronteira"] },
    { name: "Helga",    g: "f", tags: ["fronteira", "urbano"] },
    { name: "Ines",     g: "f", tags: ["urbano", "submundo"] },
    { name: "Ivor",     g: "m", tags: ["selvagem", "sombrio"] },
    { name: "Joaquim",  g: "m", tags: ["maritimo", "urbano"] },
    { name: "Kaelen",   g: "n", tags: ["arcano", "selvagem"] },
    { name: "Lavinia",  g: "f", tags: ["nobre", "arcano"] },
    { name: "Lina",     g: "f", tags: ["urbano", "maritimo"] },
    { name: "Lourenco", g: "m", tags: ["religioso", "urbano"] },
    { name: "Lucian",   g: "m", tags: ["sombrio", "nobre"] },
    { name: "Marga",    g: "f", tags: ["urbano", "submundo"] },
    { name: "Mateus",   g: "m", tags: ["urbano", "fronteira"] },
    { name: "Mirela",   g: "f", tags: ["maritimo", "submundo"] },
    { name: "Nora",     g: "f", tags: ["fronteira", "selvagem"] },
    { name: "Otavio",   g: "m", tags: ["nobre", "arcano"] },
    { name: "Oswin",    g: "m", tags: ["religioso", "urbano"] },
    { name: "Renata",   g: "f", tags: ["submundo", "urbano"] },
    { name: "Roderick", g: "m", tags: ["nobre", "sombrio"] },
    { name: "Sabina",   g: "f", tags: ["arcano", "sombrio"] },
    { name: "Silas",    g: "m", tags: ["submundo", "sombrio"] },
    { name: "Soraya",   g: "f", tags: ["maritimo", "arcano"] },
    { name: "Sybilla",  g: "f", tags: ["arcano", "religioso"] },
    { name: "Tadeo",    g: "m", tags: ["maritimo", "submundo"] },
    { name: "Talia",    g: "f", tags: ["selvagem", "urbano"] },
    { name: "Torin",    g: "m", tags: ["fronteira", "selvagem"] },
    { name: "Valeria",  g: "f", tags: ["nobre", "religioso"] },
    { name: "Vasco",    g: "m", tags: ["maritimo", "fronteira"] },
    { name: "Vexa",     g: "f", tags: ["submundo", "sombrio"] },
    { name: "Yara",     g: "f", tags: ["selvagem", "maritimo"] },
    { name: "Zefiro",   g: "m", tags: ["arcano", "maritimo"] }
  ];

  const NAMES_LAST = [
    { name: "Alvorada",      tags: ["religioso", "nobre"] },
    { name: "Barricada",     tags: ["urbano", "fronteira"] },
    { name: "Blackwater",    tags: ["maritimo", "submundo"] },
    { name: "Brasaviva",     tags: ["fronteira", "urbano"] },
    { name: "Brumafria",     tags: ["sombrio", "maritimo"] },
    { name: "Caldeira",      tags: ["urbano", "arcano"] },
    { name: "Campanario",    tags: ["religioso", "urbano"] },
    { name: "Cavalcanti",    tags: ["nobre", "urbano"] },
    { name: "Cinzaalta",     tags: ["sombrio", "fronteira"] },
    { name: "Corvinal",      tags: ["sombrio", "nobre"] },
    { name: "Costanegra",    tags: ["maritimo", "sombrio"] },
    { name: "da Encruzilhada", tags: ["submundo", "fronteira"] },
    { name: "da Maré",       tags: ["maritimo"] },
    { name: "das Cinzas",    tags: ["sombrio", "religioso"] },
    { name: "de Montalvo",   tags: ["nobre"] },
    { name: "de Valenca",    tags: ["nobre", "maritimo"] },
    { name: "do Penhasco",   tags: ["fronteira", "selvagem"] },
    { name: "Escamaferro",   tags: ["fronteira", "selvagem"] },
    { name: "Espumaalta",    tags: ["maritimo", "urbano"] },
    { name: "Estrelario",    tags: ["arcano", "nobre"] },
    { name: "Fagulha",       tags: ["arcano", "urbano"] },
    { name: "Ferrovelho",    tags: ["submundo", "urbano"] },
    { name: "Folhaseca",     tags: ["selvagem"] },
    { name: "Gavião",        tags: ["fronteira", "nobre"] },
    { name: "Lacrenegro",    tags: ["submundo", "sombrio"] },
    { name: "Lagoazul",      tags: ["selvagem", "maritimo"] },
    { name: "Lanterna",      tags: ["urbano", "religioso"] },
    { name: "Luar",          tags: ["arcano", "selvagem"] },
    { name: "Mão-Leve",      tags: ["submundo"] },
    { name: "Marmore",       tags: ["nobre", "religioso"] },
    { name: "Matafunda",     tags: ["selvagem", "fronteira"] },
    { name: "Meia-Noite",    tags: ["sombrio", "submundo"] },
    { name: "Montenegro",    tags: ["nobre", "sombrio"] },
    { name: "Navio-Quebrado", tags: ["maritimo", "submundo"] },
    { name: "Ourofino",      tags: ["nobre", "urbano"] },
    { name: "Pedraboa",      tags: ["urbano", "fronteira"] },
    { name: "Pinheiro",      tags: ["selvagem", "fronteira"] },
    { name: "Pratavelha",    tags: ["arcano", "nobre"] },
    { name: "Quilha",        tags: ["maritimo"] },
    { name: "Raizforte",     tags: ["selvagem"] },
    { name: "Sinoantigo",    tags: ["religioso", "urbano"] },
    { name: "Sombraverde",   tags: ["selvagem", "sombrio"] },
    { name: "Tintaescura",   tags: ["arcano", "submundo"] },
    { name: "Torrefria",     tags: ["arcano", "sombrio"] },
    { name: "Trigoouro",     tags: ["urbano", "fronteira"] },
    { name: "Valverde",      tags: ["nobre", "selvagem"] },
    { name: "Velanoite",     tags: ["sombrio", "religioso"] },
    { name: "Ventosul",      tags: ["maritimo", "selvagem"] }
  ];

  const MATERIALS = [
    { text: "couro curtido escuro",       tags: ["urbano", "fronteira", "submundo"] },
    { text: "pergaminho de vitela fino",  tags: ["nobre", "arcano", "religioso"] },
    { text: "latão oxidado",              tags: ["urbano", "maritimo", "arcano"] },
    { text: "prata escurecida",           tags: ["nobre", "sombrio", "religioso"] },
    { text: "ferro frio martelado",       tags: ["fronteira", "sombrio", "selvagem"] },
    { text: "madeira de carvalho enegrecida", tags: ["selvagem", "maritimo", "fronteira"] },
    { text: "veludo carmesim gasto",      tags: ["nobre", "sombrio"] },
    { text: "osso entalhado",             tags: ["sombrio", "selvagem", "submundo"] },
    { text: "bronze verdeteado",          tags: ["maritimo", "religioso", "arcano"] },
    { text: "ébano polido",               tags: ["nobre", "arcano", "sombrio"] },
    { text: "cobre batido",               tags: ["urbano", "maritimo"] },
    { text: "âmbar turvo",                tags: ["arcano", "selvagem"] },
    { text: "lona encerada impermeável",  tags: ["maritimo", "fronteira"] },
    { text: "marfim rachado",             tags: ["nobre", "religioso", "sombrio"] },
    { text: "pedra-sabão esculpida",      tags: ["religioso", "selvagem"] },
    { text: "vidro soprado esverdeado",   tags: ["arcano", "maritimo", "urbano"] },
    { text: "chumbo selado",              tags: ["submundo", "sombrio", "arcano"] },
    { text: "linho grosso costurado à mão", tags: ["urbano", "religioso", "fronteira"] },
    { text: "couro de arraia áspero",     tags: ["maritimo", "submundo"] },
    { text: "aço azulado",                tags: ["nobre", "fronteira"] },
    { text: "casca de bétula prensada",   tags: ["selvagem"] },
    { text: "obsidiana lascada",          tags: ["sombrio", "arcano"] },
    { text: "ouro velho fosco",           tags: ["nobre", "religioso"] },
    { text: "cera de lacre quebradiça",   tags: ["nobre", "submundo", "urbano"] }
  ];

  const SMELLS = [
    { text: "papel mofado e cera de abelha",           tags: ["arcano", "religioso", "nobre"] },
    { text: "maresia salgada e alcatrão quente",       tags: ["maritimo"] },
    { text: "fumaça de lenha úmida e resina de pinho", tags: ["selvagem", "fronteira"] },
    { text: "ozônio sutil e tinta metálica",           tags: ["arcano"] },
    { text: "incenso antigo e mirra seca",             tags: ["religioso", "nobre"] },
    { text: "terra revirada e musgo frio",             tags: ["sombrio", "selvagem"] },
    { text: "ferrugem, óleo de lamparina e fuligem",   tags: ["urbano", "submundo"] },
    { text: "lavanda seca e pó de mármore",            tags: ["nobre"] },
    { text: "vinagre de ervas e especiarias amargas",  tags: ["submundo", "arcano"] },
    { text: "couro molhado e ferro quente",            tags: ["fronteira", "urbano"] },
    { text: "água estagnada e pedra úmida",            tags: ["sombrio", "submundo", "maritimo"] },
    { text: "cravo, canela e tabaco adocicado",        tags: ["urbano", "maritimo", "nobre"] },
    { text: "cinza fria e enxofre quase imperceptível", tags: ["sombrio", "arcano"] },
    { text: "seiva cortada e folhas esmagadas",        tags: ["selvagem"] },
    { text: "cera queimada e pergaminho tostado",      tags: ["arcano", "sombrio"] },
    { text: "pão assado, malte e gordura de espeto",   tags: ["urbano", "fronteira"] },
    { text: "salmoura, corda molhada e peixe defumado", tags: ["maritimo"] },
    { text: "sangue seco mal disfarçado por perfume",  tags: ["submundo", "sombrio", "nobre"] },
    { text: "alecrim prensado e óleo sagrado",         tags: ["religioso"] },
    { text: "poeira mineral e calcário triturado",     tags: ["fronteira", "sombrio"] }
  ];

  const SOUNDS = [
    { text: "rangido seco de dobradiças sem óleo",        tags: ["sombrio", "urbano"] },
    { text: "gotejar ritmado em pedra oca",               tags: ["sombrio", "fronteira"] },
    { text: "murmúrio abafado de vozes por trás de paredes", tags: ["submundo", "urbano", "nobre"] },
    { text: "estalo metálico de correntes e amarras",     tags: ["maritimo", "submundo"] },
    { text: "zumbido grave quase inaudível nos ouvidos",  tags: ["arcano", "sombrio"] },
    { text: "farfalhar de folhas secas e galhos tensos",  tags: ["selvagem", "fronteira"] },
    { text: "badalar distante de um sino rachado",        tags: ["religioso", "urbano", "sombrio"] },
    { text: "tilintar suave de vidro e moedas",           tags: ["urbano", "nobre", "arcano"] },
    { text: "vento assobiando por frestas estreitas",     tags: ["fronteira", "sombrio", "selvagem"] },
    { text: "passos apressados que cessam de súbito",     tags: ["submundo", "urbano"] },
    { text: "crepitio baixo de brasas morrendo",          tags: ["fronteira", "urbano"] },
    { text: "cantoria abafada de marinheiros à distância", tags: ["maritimo"] },
    { text: "cântico monótono ecoando por abóbadas",      tags: ["religioso"] },
    { text: "arranhar curto como garras sobre madeira",   tags: ["sombrio", "selvagem"] },
    { text: "tique-taque irregular de engrenagem travada", tags: ["arcano", "urbano"] },
    { text: "bater constante de ondas contra estacas",    tags: ["maritimo"] }
  ];

  const TEXTURES = [
    { text: "áspero e marcado por cicatrizes de uso",     tags: ["fronteira", "submundo", "selvagem"] },
    { text: "gelado ao toque mesmo em ambiente quente",   tags: ["sombrio", "arcano"] },
    { text: "levemente oleoso e escorregadio",            tags: ["submundo", "maritimo"] },
    { text: "macio e polido por décadas de manuseio",     tags: ["nobre", "religioso", "urbano"] },
    { text: "quebradiço nas bordas, soltando pó fino",    tags: ["sombrio", "arcano"] },
    { text: "morno e vibrante sob as pontas dos dedos",   tags: ["arcano", "religioso"] },
    { text: "úmido e coberto por fina camada de salitre", tags: ["maritimo", "sombrio"] },
    { text: "pesado demais para o tamanho aparente",      tags: ["arcano", "nobre", "fronteira"] },
    { text: "recoberto por ranhuras geométricas precisas", tags: ["arcano", "nobre"] },
    { text: "manchado por fuligem e respingos antigos",   tags: ["urbano", "fronteira", "submundo"] },
    { text: "seco e fibroso como casca de árvore",        tags: ["selvagem"] },
    { text: "liso como vidro, sem nenhuma emenda visível", tags: ["arcano", "nobre"] }
  ];

  const LIGHTS = [
    { text: "luz âmbar trêmula de velas derretidas",      tags: ["urbano", "religioso", "nobre"] },
    { text: "penumbra azulada cortada por frestas altas", tags: ["sombrio", "arcano"] },
    { text: "clarão alaranjado de braseiros de ferro",    tags: ["fronteira", "urbano"] },
    { text: "névoa prateada refletindo lanternas de óleo", tags: ["maritimo", "submundo"] },
    { text: "feixes de sol poeirentos atravessando copas", tags: ["selvagem"] },
    { text: "brilho frio de runas desbotadas nas bordas", tags: ["arcano", "sombrio"] },
    { text: "sombra densa onde apenas um lampião oscila", tags: ["submundo", "sombrio"] },
    { text: "claridade difusa filtrada por vitrais gastos", tags: ["religioso", "nobre"] }
  ];

  const MARKS = [
    { text: "um brasão nobre raspado a faca",              tags: ["nobre", "submundo"] },
    { text: "três riscos paralelos gravados no verso",    tags: ["submundo", "fronteira"] },
    { text: "um selo de cera rachado pela metade",        tags: ["nobre", "urbano"] },
    { text: "iniciais caligrafadas em tinta prateada",    tags: ["arcano", "nobre"] },
    { text: "uma mancha circular de queimadura antiga",   tags: ["arcano", "sombrio"] },
    { text: "um nó marinheiro entalhado no punho",        tags: ["maritimo"] },
    { text: "o símbolo gasto de uma ordem esquecida",     tags: ["religioso", "sombrio"] },
    { text: "pequenas marcas de dentes ou garras",        tags: ["selvagem", "fronteira"] },
    { text: "um número de inventário de guilda carimbado", tags: ["urbano", "submundo"] },
    { text: "gotas petrificadas de resina avermelhada",   tags: ["selvagem", "sombrio"] }
  ];

  const FACTIONS = [
    { name: "Guilda dos Balanças de Bronze",    tags: ["urbano", "nobre"] },
    { name: "Conselho das Docas Livres",        tags: ["maritimo", "urbano"] },
    { name: "Irmandade do Lacre Cinzento",      tags: ["submundo", "urbano"] },
    { name: "Colegiado dos Astrônomos de Torre", tags: ["arcano", "nobre"] },
    { name: "Ordem da Vigília do Sino",         tags: ["religioso", "sombrio"] },
    { name: "Patrulha da Fronteira Alta",       tags: ["fronteira", "selvagem"] },
    { name: "Círculo das Raízes Antigas",       tags: ["selvagem"] },
    { name: "Casa Mercantil Montalvo",          tags: ["nobre", "maritimo"] },
    { name: "Sindicato dos Lanternas Baixas",   tags: ["submundo", "maritimo"] },
    { name: "Arquivistas da Biblioteca Velada", tags: ["arcano", "religioso"] },
    { name: "Companhia dos Batedores do Vale",  tags: ["fronteira", "urbano"] },
    { name: "Câmara dos Magistrados Cívicos",   tags: ["urbano", "nobre"] },
    { name: "Culto Silencioso da Lua Minguante", tags: ["sombrio", "arcano"] },
    { name: "Fraternidade dos Mineiros do Sul", tags: ["fronteira"] }
  ];

  const DISTRICTS = [
    { name: "Bairro das Forjas Baixas",       tags: ["urbano", "fronteira"] },
    { name: "Cais da Maré Turva",             tags: ["maritimo", "submundo"] },
    { name: "Terraço dos Jardins Altos",      tags: ["nobre"] },
    { name: "Beco das Lanternas Apagadas",    tags: ["submundo", "sombrio"] },
    { name: "Alameda dos Escribas e Vidreiros", tags: ["arcano", "urbano"] },
    { name: "Praça do Campanário Antigo",     tags: ["religioso", "urbano"] },
    { name: "Estrada Velha do Pinhal",        tags: ["selvagem", "fronteira"] },
    { name: "Muralha Quebrada do Norte",      tags: ["fronteira", "sombrio"] },
    { name: "Mercado Flutuante das Balsas",   tags: ["maritimo", "urbano"] },
    { name: "Criptas Sob a Cidade Velha",     tags: ["sombrio", "submundo"] },
    { name: "Bosque Sussurrante da Divisa",   tags: ["selvagem", "sombrio"] },
    { name: "Pátio da Academia Arcana",       tags: ["arcano", "nobre"] }
  ];

  const LANGUAGES = [
    { name: "Comum",            tags: ["urbano", "nobre", "submundo", "maritimo", "fronteira"] },
    { name: "Élfico",           tags: ["arcano", "selvagem", "nobre"] },
    { name: "Anão",             tags: ["fronteira", "urbano"] },
    { name: "Dracônico",        tags: ["arcano", "nobre"] },
    { name: "Subcomum",         tags: ["submundo", "sombrio"] },
    { name: "Silvestre",        tags: ["selvagem"] },
    { name: "Celestial",        tags: ["religioso", "nobre"] },
    { name: "Infernal",         tags: ["sombrio", "submundo", "arcano"] },
    { name: "Abissal",          tags: ["sombrio"] },
    { name: "Primordial",       tags: ["maritimo", "selvagem", "arcano"] },
    { name: "Dialeto de Ladrões (Cifrado)", tags: ["submundo"] },
    { name: "Gigante",          tags: ["fronteira", "selvagem"] }
  ];

  const SKILLS_55E = [
    { name: "Investigação",  attr: "INT" },
    { name: "Percepção",     attr: "SAB" },
    { name: "Intuição",      attr: "SAB" },
    { name: "Arcanismo",     attr: "INT" },
    { name: "História",      attr: "INT" },
    { name: "Religião",      attr: "INT" },
    { name: "Natureza",      attr: "INT" },
    { name: "Medicina",      attr: "SAB" },
    { name: "Sobrevivência", attr: "SAB" },
    { name: "Persuasão",     attr: "CAR" },
    { name: "Enganação",     attr: "CAR" },
    { name: "Intimidação",   attr: "CAR" },
    { name: "Furtividade",   attr: "DES" },
    { name: "Prestidigitação", attr: "DES" },
    { name: "Atletismo",     attr: "FOR" },
    { name: "Acrobacia",     attr: "DES" },
    { name: "Adestrar Animais", attr: "SAB" },
    { name: "Atuação",       attr: "CAR" }
  ];

  function getTierScale(tierNum) {
    const t = Math.max(1, Math.min(4, parseInt(tierNum, 10) || 1));
    return TIER_SCALES[t] || TIER_SCALES[1];
  }

  function rollGoldForTier(tierNum, kind, rng) {
    const scale = getTierScale(tierNum);
    const range = scale[kind || "bountyPo"] || scale.bountyPo;
    const r = rng || createRng(makeSeed("PO"));
    const raw = r.int(range[0], range[1]);
    if (raw >= 1000) return Math.round(raw / 50) * 50;
    if (raw >= 100) return Math.round(raw / 10) * 10;
    if (raw >= 20) return Math.round(raw / 5) * 5;
    return raw;
  }

  function buildName(rng, activeTags) {
    const r = rng || createRng(makeSeed("NOM"));
    const first = pickWeighted(NAMES_FIRST, r, activeTags);
    const last = pickWeighted(NAMES_LAST, r, collectTags(activeTags, first));
    return {
      full: `${first ? first.name : "Aldous"} ${last ? last.name : "da Estrada"}`,
      first: first ? first.name : "Aldous",
      last: last ? last.name : "da Estrada",
      gender: first ? first.g : "n",
      tags: collectTags(first, last)
    };
  }

  const LEXICON = {
    THEMES,
    TIER_SCALES,
    NAMES_FIRST,
    NAMES_LAST,
    MATERIALS,
    SMELLS,
    SOUNDS,
    TEXTURES,
    LIGHTS,
    MARKS,
    FACTIONS,
    DISTRICTS,
    LANGUAGES,
    SKILLS_55E,
    getTierScale,
    rollGoldForTier,
    buildName
  };

  const LEXICON_GRAMMAR_MAP = {
    material:  () => MATERIALS,
    cheiro:    () => SMELLS,
    som:       () => SOUNDS,
    textura:   () => TEXTURES,
    luz:       () => LIGHTS,
    marca:     () => MARKS,
    faccao:    () => FACTIONS,
    bairro:    () => DISTRICTS,
    local:     () => DISTRICTS,
    idioma:    () => LANGUAGES,
    pericia:   () => SKILLS_55E,
    nome:      () => NAMES_FIRST,
    sobrenome: () => NAMES_LAST
  };

  /* --------------------------------------------------------------------------
     6. UTILITÁRIOS COMPARTILHADOS DE UI EDITORIAL, FAVORITOS & INTEGRAÇÃO
     -------------------------------------------------------------------------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(name, size, tone) {
    if (global.LIVRO_ALMA_ICONS && typeof global.LIVRO_ALMA_ICONS.get === "function") {
      return global.LIVRO_ALMA_ICONS.get(name, {
        size: size || 15,
        tone: tone || "current"
      });
    }
    return "";
  }

  function formatPo(val) {
    if (global.LIVRO_ALMA_ECONOMY && typeof global.LIVRO_ALMA_ECONOMY.formatPo === "function") {
      return global.LIVRO_ALMA_ECONOMY.formatPo(val);
    }
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
  }

  function copyText(text, hub) {
    const str = String(text || "").trim();
    const targetHub = hub || global.LIVRO_ALMA_MESTRE_HUB || null;
    if (!str) return Promise.resolve(false);

    const notifyOk = () => {
      if (targetHub && typeof targetHub.playSfx === "function") targetHub.playSfx("click");
      if (targetHub && typeof targetHub.toast === "function") {
        targetHub.toast("Texto copiado para a área de transferência.");
      }
      return true;
    };

    const fallbackCopy = () => {
      try {
        const ta = global.document.createElement("textarea");
        ta.value = str;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        global.document.body.appendChild(ta);
        ta.select();
        const ok = global.document.execCommand("copy");
        global.document.body.removeChild(ta);
        if (ok) return notifyOk();
      } catch (_) {}
      if (targetHub && typeof targetHub.toast === "function") {
        targetHub.toast("Não foi possível copiar automaticamente neste navegador.");
      }
      return false;
    };

    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      return global.navigator.clipboard.writeText(str).then(notifyOk).catch(fallbackCopy);
    }
    return Promise.resolve(fallbackCopy());
  }

  function favorites(collectionKey) {
    const key = String(collectionKey || "savedNarrative").trim();
    const getStore = () => global.LIVRO_ALMA_STORE || null;

    return {
      list() {
        const st = getStore();
        if (!st || typeof st.getCampaignList !== "function") return [];
        return st.getCampaignList(key);
      },
      count() {
        return this.list().length;
      },
      getById(id) {
        return this.list().find((x) => x && x.id === id) || null;
      },
      save(entryObj, idPrefix) {
        const st = getStore();
        if (!st || typeof st.upsertCampaignListItem !== "function" || !entryObj) return null;
        return st.upsertCampaignListItem(key, entryObj, idPrefix || "fav");
      },
      remove(id) {
        const st = getStore();
        if (!st || typeof st.deleteCampaignListItem !== "function" || !id) return false;
        return st.deleteCampaignListItem(key, id);
      }
    };
  }

  function sendItemToActiveHero(itemSpec, hub) {
    const st = global.LIVRO_ALMA_STORE || null;
    const targetHub = hub || global.LIVRO_ALMA_MESTRE_HUB || null;
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;

    if (!prof) {
      if (targetHub && typeof targetHub.toast === "function") {
        targetHub.toast("Nenhum personagem ativo no Capítulo 0 para receber este item.");
      }
      return { ok: false, reason: "no_active_profile" };
    }

    if (st && typeof st.addItemToInventory === "function") {
      const res = st.addItemToInventory(Object.assign({
        category: "quest",
        qty: 1,
        weightKg: 0.5,
        valuePo: 10
      }, itemSpec), prof);

      if (res && res.ok) {
        if (targetHub && typeof targetHub.playSfx === "function") targetHub.playSfx("coin");
        if (targetHub && typeof targetHub.toast === "function") {
          targetHub.toast(`<strong>${esc(itemSpec.name || "Item")}</strong> adicionado à mochila de <strong>${esc(prof.name || "Herói")}</strong>.`);
        }
        return res;
      }
    }

    return { ok: false, reason: "store_unavailable" };
  }

  function sendChronicleEntryToActiveHero(entrySpec, hub) {
    const st = global.LIVRO_ALMA_STORE || null;
    const targetHub = hub || global.LIVRO_ALMA_MESTRE_HUB || null;
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;

    if (!prof) {
      if (targetHub && typeof targetHub.toast === "function") {
        targetHub.toast("Nenhum personagem ativo no Capítulo 0 para receber este registro.");
      }
      return { ok: false, reason: "no_active_profile" };
    }

    if (!prof.chronicle || typeof prof.chronicle !== "object") {
      prof.chronicle = { bio: "", appearance: "", allies: "", notes: "", quests: [], documents: [], timeline: [] };
    }
    if (!Array.isArray(prof.chronicle.quests)) prof.chronicle.quests = [];
    if (!Array.isArray(prof.chronicle.documents)) prof.chronicle.documents = [];
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];

    const kind = (entrySpec && entrySpec.kind) || "timeline";
    const stamp = st && typeof st.nowShortBr === "function" ? st.nowShortBr() : "";
    const recId = st && typeof st.genId === "function" ? st.genId("nar") : `nar_${Date.now().toString(36)}`;

    if (kind === "quest") {
      prof.chronicle.quests.unshift({
        id: recId,
        title: String(entrySpec.title || "Contrato"),
        status: "ativa",
        giver: String(entrySpec.giver || ""),
        reward: String(entrySpec.reward || ""),
        notes: String(entrySpec.notes || ""),
        createdAt: stamp
      });
    } else if (kind === "document") {
      prof.chronicle.documents.unshift({
        id: recId,
        title: String(entrySpec.title || "Documento"),
        author: String(entrySpec.author || ""),
        body: String(entrySpec.body || entrySpec.notes || ""),
        createdAt: stamp
      });
    } else if (kind === "curse_or_scar") {
      const title = String(entrySpec.title || "Maldição / Cicatriz");
      const summary = String(entrySpec.summary || "");
      prof.chronicle.timeline.unshift({
        id: recId,
        title,
        desc: summary,
        meta: String(entrySpec.meta || stamp)
      });
      if (prof.character) {
        if (!Array.isArray(prof.character.customFeatures)) prof.character.customFeatures = [];
        prof.character.customFeatures.unshift({
          id: recId,
          name: title,
          source: String(entrySpec.source || "Hub do Mestre"),
          desc: summary
        });
      }
    } else {
      prof.chronicle.timeline.unshift({
        id: recId,
        title: String(entrySpec.title || "Registro"),
        desc: String(entrySpec.summary || entrySpec.notes || ""),
        meta: String(entrySpec.meta || stamp)
      });
    }

    if (st && typeof st.save === "function") st.save(`chronicle:narrative:${kind}`);
    if (st && typeof st.emit === "function") st.emit("profile:updated", { profileId: prof.id, reason: `narrative:${kind}` });
    if (targetHub && typeof targetHub.playSfx === "function") targetHub.playSfx("page");
    if (targetHub && typeof targetHub.toast === "function") {
      targetHub.toast(`<strong>${esc(entrySpec.title || "Registro")}</strong> enviado para a ficha de <strong>${esc(prof.name || "Herói")}</strong>.`);
    }

    return { ok: true, id: recId, profileName: prof.name };
  }

  function renderControlBar(opts) {
    const o = opts || {};
    const seed = esc(o.seed || "");
    const tier = parseInt(o.tier, 10) || 1;
    const theme = o.theme || "aleatorio";
    const lockCount = Number(o.lockCount) || 0;
    const favCount = Number(o.favCount) || 0;
    const themesList = Array.isArray(o.themes) ? o.themes : THEMES;
    const showTier = o.showTier !== false;
    const showTheme = o.showTheme !== false;
    const extraControlsHtml = o.extraControlsHtml || "";
    const extraActionsHtml = o.extraActionsHtml || "";

    return `
      <div class="la-nar-toolbar no-glossary" data-nar-bar="${esc(o.genId || "gen")}">
        <div class="la-nar-toolbar-row">
          ${showTier ? `
            <label class="la-nar-field">
              <span class="la-nar-field-lbl">Patamar</span>
              <select class="la-nar-select" data-nar-tier>
                ${[1, 2, 3, 4].map((t) => `
                  <option value="${t}" ${tier === t ? "selected" : ""}>${esc(TIER_SCALES[t].label)}</option>
                `).join("")}
              </select>
            </label>` : ""}
          ${showTheme ? `
            <label class="la-nar-field">
              <span class="la-nar-field-lbl">${esc(o.themeLabel || "Tema / Tom")}</span>
              <select class="la-nar-select" data-nar-theme>
                ${themesList.map((th) => `
                  <option value="${esc(th.id)}" ${theme === th.id ? "selected" : ""}>${esc(th.label)}</option>
                `).join("")}
              </select>
            </label>` : ""}
          ${extraControlsHtml}
          <label class="la-nar-field la-nar-seed-field">
            <span class="la-nar-field-lbl">Semente</span>
            <div class="la-nar-seed-wrap">
              <input type="text" class="la-nar-seed-input tabular-nums" data-nar-seed-input value="${seed}" maxlength="24" placeholder="EX: BNTY-7K4M" aria-label="Código de semente">
              <button type="button" class="btn btn-ink btn-sm" data-nar-apply-seed title="Carregar esta semente">${icon("check", 14)}</button>
            </div>
          </label>
        </div>

        <div class="la-nar-toolbar-actions">
          <button type="button" class="btn btn-wax btn-sm" data-nar-generate>
            ${icon("sparkle", 14)} <span>${esc(o.generateLabel || "Gerar Novo")}</span>
          </button>
          <button type="button" class="btn btn-gold btn-sm" data-nar-reroll title="Mantém os blocos travados e rerrola os demais">
            ${icon("refresh", 14)} <span>Rerrolar Destravados${lockCount > 0 ? ` (${lockCount} trav.)` : ""}</span>
          </button>
          ${lockCount > 0 ? `
            <button type="button" class="btn btn-ink btn-sm" data-nar-clear-locks title="Destravar todos os blocos">
              ${icon("unlock", 14)} <span>Destravar</span>
            </button>` : ""}
          <button type="button" class="btn btn-ink btn-sm" data-nar-copy title="Copiar texto formatado limpo">
            ${icon("copy", 14)} <span>Copiar Texto</span>
          </button>
          ${o.allowFavorites !== false ? `
            <button type="button" class="btn btn-emerald btn-sm" data-nar-save-fav title="Salvar nos favoritos da campanha">
              ${icon("bookmark", 14)} <span>Favoritar</span>
            </button>
            <button type="button" class="btn btn-ink btn-sm" data-nar-toggle-favs title="Ver gerações salvas">
              ${icon("folder", 14)} <span>Salvos (${favCount})</span>
            </button>` : ""}
          ${extraActionsHtml}
        </div>
      </div>`;
  }

  function bindControlBar(container, handlers) {
    if (!container || !handlers) return;
    const h = handlers;

    const tierEl = container.querySelector("[data-nar-tier]");
    if (tierEl && typeof h.onTierChange === "function") {
      tierEl.onchange = () => h.onTierChange(parseInt(tierEl.value, 10) || 1);
    }

    const themeEl = container.querySelector("[data-nar-theme]");
    if (themeEl && typeof h.onThemeChange === "function") {
      themeEl.onchange = () => h.onThemeChange(themeEl.value);
    }

    const seedInput = container.querySelector("[data-nar-seed-input]");
    const applySeedBtn = container.querySelector("[data-nar-apply-seed]");
    const triggerSeed = () => {
      if (seedInput && typeof h.onApplySeed === "function") {
        h.onApplySeed(seedInput.value);
      }
    };
    if (applySeedBtn) applySeedBtn.onclick = triggerSeed;
    if (seedInput) {
      seedInput.onkeydown = (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          triggerSeed();
        }
      };
    }

    const genBtn = container.querySelector("[data-nar-generate]");
    if (genBtn && typeof h.onGenerate === "function") genBtn.onclick = () => h.onGenerate();

    const rerollBtn = container.querySelector("[data-nar-reroll]");
    if (rerollBtn && typeof h.onReroll === "function") rerollBtn.onclick = () => h.onReroll();

    const clearLocksBtn = container.querySelector("[data-nar-clear-locks]");
    if (clearLocksBtn && typeof h.onClearLocks === "function") clearLocksBtn.onclick = () => h.onClearLocks();

    const copyBtn = container.querySelector("[data-nar-copy]");
    if (copyBtn && typeof h.onCopy === "function") copyBtn.onclick = () => h.onCopy();

    const saveFavBtn = container.querySelector("[data-nar-save-fav]");
    if (saveFavBtn && typeof h.onSaveFavorite === "function") saveFavBtn.onclick = () => h.onSaveFavorite();

    const toggleFavsBtn = container.querySelector("[data-nar-toggle-favs]");
    if (toggleFavsBtn && typeof h.onToggleFavorites === "function") toggleFavsBtn.onclick = () => h.onToggleFavorites();
  }

  function renderBlockCard(opts) {
    const o = opts || {};
    const locked = Boolean(o.locked);
    const audience = o.audience || "player"; // "player" | "gm" | "neutral"
    const audienceCls = audience === "gm"
      ? "la-nar-block-gm"
      : (audience === "player" ? "la-nar-block-player" : "la-nar-block-neutral");
    const audienceBadge = audience === "gm"
      ? `<span class="badge badge-wax">Segredo do Mestre</span>`
      : (o.showPlayerBadge ? `<span class="badge badge-gold">Texto p/ Jogadores</span>` : "");

    return `
      <div class="la-nar-block ${audienceCls} ${locked ? "is-locked" : ""}" data-nar-block="${esc(o.blockKey || "")}">
        <div class="la-nar-block-head">
          <div class="la-nar-block-title">
            ${o.iconName ? icon(o.iconName, 15, audience === "gm" ? "wax" : "gold") : ""}
            <strong>${esc(o.title || "")}</strong>
            ${audienceBadge}
          </div>
          ${o.blockKey ? `
            <button type="button" class="la-nar-lock-btn ${locked ? "locked" : ""}" data-nar-lock="${esc(o.blockKey)}" title="${locked ? "Destravar bloco para rerrolar" : "Travar bloco durante rerrolagens"}">
              ${icon(locked ? "lock" : "unlock", 14)}
              <span>${locked ? "Travado" : "Travar"}</span>
            </button>` : ""}
        </div>
        <div class="la-nar-block-body">${o.bodyHtml || ""}</div>
      </div>`;
  }

  function bindLockButtons(container, locker, onChange) {
    if (!container || !locker) return;
    container.querySelectorAll("[data-nar-lock]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-nar-lock");
        if (!key) return;
        locker.toggle(key);
        if (typeof onChange === "function") onChange(key, locker.isLocked(key));
      };
    });
  }

  function renderFavoritesDrawer(opts) {
    const o = opts || {};
    if (!o.open) return "";
    const items = Array.isArray(o.items) ? o.items : [];
    return `
      <div class="la-nar-fav-drawer no-glossary">
        <div class="la-nar-fav-head">
          <strong>${icon("bookmark", 15, "gold")} ${esc(o.title || "Gerações Favoritas Salvas")} (${items.length})</strong>
          <button type="button" class="btn btn-ink btn-sm" data-nar-close-favs>Fechar</button>
        </div>
        ${items.length ? `
          <div class="la-nar-fav-list">
            ${items.map((it) => `
              <div class="la-nar-fav-item">
                <div class="la-nar-fav-meta">
                  <strong>${esc(it.title || "Sem título")}</strong>
                  <div class="muted-note" style="font-size:0.75rem;">
                    ${it.seed ? `<span class="tabular-nums">${esc(it.seed)}</span> • ` : ""}${esc(it.summary || it.savedAt || "")}
                  </div>
                </div>
                <div class="inline-controls">
                  <button type="button" class="btn btn-gold btn-sm" data-nar-load-fav="${esc(it.id)}">Abrir</button>
                  <button type="button" class="btn btn-ink btn-sm" data-nar-del-fav="${esc(it.id)}" title="Remover favorito">${icon("trash", 14)}</button>
                </div>
              </div>`).join("")}
          </div>` : `<p class="muted-note" style="margin:0.25rem 0 0;">Nenhuma geração salva ainda. Use o botão <strong>Favoritar</strong> para guardar criações marcantes na campanha.</p>`}
      </div>`;
  }

  function bindFavoritesDrawer(container, handlers) {
    if (!container || !handlers) return;
    const closeBtn = container.querySelector("[data-nar-close-favs]");
    if (closeBtn && typeof handlers.onClose === "function") closeBtn.onclick = () => handlers.onClose();

    container.querySelectorAll("[data-nar-load-fav]").forEach((btn) => {
      btn.onclick = () => {
        if (typeof handlers.onLoad === "function") handlers.onLoad(btn.getAttribute("data-nar-load-fav"));
      };
    });

    container.querySelectorAll("[data-nar-del-fav]").forEach((btn) => {
      btn.onclick = () => {
        if (typeof handlers.onDelete === "function") handlers.onDelete(btn.getAttribute("data-nar-del-fav"));
      };
    });
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO GLOBAL
     -------------------------------------------------------------------------- */
  const API = {
    VERSION,
    hashSeed,
    createRng,
    makeSeed,
    normalizeSeed,
    collectTags,
    scoreByTags,
    pickWeighted,
    pickWeightedN,
    expand,
    getLocker,
    LEXICON,
    // Helpers editoriais & integração
    esc,
    icon,
    formatPo,
    copyText,
    favorites,
    sendItemToActiveHero,
    sendChronicleEntryToActiveHero,
    renderControlBar,
    bindControlBar,
    renderBlockCard,
    bindLockButtons,
    renderFavoritesDrawer,
    bindFavoritesDrawer
  };

  global.LIVRO_ALMA_NARRATIVE = API;
})(window);
