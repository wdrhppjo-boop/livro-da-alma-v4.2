/* ============================================================================
   LIVRO DA ALMA v8.2.2 — MOTOR DE BRASÃO HERÁLDICO ÚNICO DO PERSONAGEM
   (ESPÉCIE + ORIGEM + CLASSE + ATRIBUTOS + PATAMAR • GUACHE & METAL REAL)
   Arquivo: js/core/heraldry-crest-engine.js
   Exportação Global: window.LIVRO_ALMA_HERALDRY
   Dependências (lidas dinamicamente):
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — metal & gouache)
     - js/core/sheet-engine.js    (LIVRO_ALMA_SHEET — atributos efetivos)
     - js/ui/shell.js             (LIVRO_ALMA_SHELL — modal & nomes)
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "8.2.2";
  const BASE = 256;
  const cacheMap = new Map();
  const MAX_CACHE = 90;

  function getMaterials() { return global.LIVRO_ALMA_MATERIALS || null; }
  function getSheet()     { return global.LIVRO_ALMA_SHEET || null; }
  function getShell()     { return global.LIVRO_ALMA_SHELL || null; }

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

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "alma");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  /* --------------------------------------------------------------------------
     1. TABELAS HERÁLDICAS (ESPÉCIE, ORIGEM, CLASSE, ATRIBUTOS & PATAMAR)
     -------------------------------------------------------------------------- */
  const SPECIES_SHIELD_MAP = {
    // Escudo Élfico / Feérico (Ogival em folha)
    elfo: "elfic", eladrin: "elfic", "elfo-marinho": "elfic", "elfo_marinho": "elfic",
    "shadar-kai": "elfic", shadar_kai: "elfic", fada: "elfic", satiro: "elfic", firbolg: "elfic",
    // Escudo Anão / Telúrico (Pavês facetado com rebites)
    anao: "dwarven", duergar: "dwarven", golias: "dwarven", gnomo: "dwarven",
    "gnomo-das-profundezas": "dwarven", gnomo_das_profundezas: "dwarven", tortuga: "dwarven",
    // Escudo Dracônico / Planar (Imperial alado)
    draconato: "draconic", tiefling: "draconic", aasimar: "draconic", aarakocra: "draconic",
    githyanki: "draconic", githzerai: "draconic",
    "genasi-fogo": "draconic", "genasi-agua": "draconic", "genasi-ar": "draconic", "genasi-terra": "draconic",
    // Escudo Selvagem / Tribal (Entalhado)
    orc: "wild", bugurso: "wild", minotauro: "wild", centauro: "wild", tabaxi: "wild",
    morfos: "wild", reptante: "wild", "yuan-ti": "wild", yuan_ti: "wild",
    kobold: "wild", goblin: "wild", hobgoblin: "wild", kenku: "wild", laparlonj: "wild",
    // Escudo Marítimo / Viajante (Arredondado ibérico)
    tritao: "maritime", halfling: "maritime",
    // Clássico / Imperial (Heater shield)
    humano: "imperial", duplicantes: "imperial"
  };

  const SHIELD_LABELS = {
    elfic:    "Escudo Ogival Élfico",
    dwarven:  "Pavês Facetado com Rebites",
    draconic: "Escudo Imperial Alado",
    wild:     "Escudo Entalhado das Fronteiras",
    maritime: "Escudo Ibérico dos Mares",
    imperial: "Escudo Clássico de Cavalaria"
  };

  // Pigmentos históricos de iluminura (foscos e profundos, zero neon)
  const ORIGIN_PALETTES = [
    { id: "crimson_ivory", name: "Goles & Marfim",     c1: "#7a1f24", c2: "#e8dac0", div: "quarterly" },
    { id: "azure_gold",    name: "Blau & Ouro",        c1: "#213a5c", c2: "#c49a45", div: "per_pale" },
    { id: "forest_ochre",  name: "Sinople & Ocre",     c1: "#264a36", c2: "#d8c499", div: "chevron" },
    { id: "purple_silver", name: "Púrpura & Prata",    c1: "#4b2c59", c2: "#dcd4c4", div: "bend" },
    { id: "sable_crimson", name: "Sable & Carmesim",   c1: "#282320", c2: "#852226", div: "saltire" },
    { id: "cobalt_cream",  name: "Índigo & Pergaminho",c1: "#2a4559", c2: "#e6d8bc", div: "chief" },
    { id: "umber_moss",    name: "Terra & Musgo",      c1: "#5e3b24", c2: "#2e4d3a", div: "per_fess" },
    { id: "burgundy_gold", name: "Borgonha & Latão",   c1: "#631e2b", c2: "#cfa95c", div: "solid" }
  ];

  const ORIGIN_KEYWORDS = [
    { re: /nobre|cortes|aristocr|cavaleir|herdeir/, idx: 0 },
    { re: /sabi|erudit|escrib|mago|arcan|academ/,   idx: 1 },
    { re: /eremit|forasteir|guia|caçad|caca|drui|campo|fazend/, idx: 2 },
    { re: /acolit|cleri|templ|sacerd|devot|relig/,  idx: 3 },
    { re: /crimin|charlat|orfa|bandid|assass|contrab/, idx: 4 },
    { re: /maruj|pirat|pescad|naveg|viajant/,       idx: 5 },
    { re: /artesa|ferreir|mercador|guilda|miner/,   idx: 6 },
    { re: /soldad|guarda|mercen|gladiad|militar/,   idx: 7 }
  ];

  const DIV_LABELS = {
    solid: "Campo Pleno",
    per_pale: "Partido em Pala",
    per_fess: "Cortado em Faixa",
    quarterly: "Esquartelado",
    bend: "Em Banda Diagonal",
    chevron: "Em Asna (Chevron)",
    saltire: "Em Sautor",
    chief: "Com Chefe Heráldico"
  };

  const CLASS_CHARGE_LABELS = {
    barbaro: "Machados Cruzados",
    bardo: "Lira Dourada",
    bruxo: "Olho do Pacto",
    clerigo: "Sol Radiante",
    druida: "Árvore Ancestral",
    feiticeiro: "Chama Cristalina",
    guerreiro: "Espada em Pala",
    ladino: "Adagas & Crescente",
    mago: "Estrela Octogonal Arcana",
    monge: "Círculo do Equilíbrio",
    paladino: "Espada Alada",
    patrulheiro: "Arco & Flecha",
    artifice: "Engrenagem Rúnica",
    martir: "Cálice Carmesim",
    xama: "Totem Espiritual",
    shinobi: "Lâmina da Lua",
    curandeiro: "Cruz Botânica",
    cozinheiro: "Caldeirão Coroado",
    lutador: "Punho de Ferro"
  };

  const ATTR_CREST_META = {
    FOR: { kind: "helm",  label: "Elmo de Guerra (FOR)",      gemCol: "#9e2329", gemName: "Rubi" },
    DES: { kind: "wings", label: "Asas de Falcão (DES)",      gemCol: "#2b6b46", gemName: "Esmeralda" },
    CON: { kind: "tower", label: "Torre de Muralha (CON)",    gemCol: "#b87a24", gemName: "Âmbar" },
    INT: { kind: "star",  label: "Astro Arcano (INT)",        gemCol: "#25528a", gemName: "Safira" },
    SAB: { kind: "halo",  label: "Auréola Mística (SAB)",     gemCol: "#3a7a6e", gemName: "Jade" },
    CAR: { kind: "crown", label: "Coroa Soberana (CAR)",      gemCol: "#6d3b85", gemName: "Ametista" }
  };

  const TIER_METALS = {
    1: { name: "Bronze Forjado (Patamar I)",     hi: "#d9b07a", mid: "#9e713e", dark: "#4e3418", accent: "#b88a52" },
    2: { name: "Prata & Aço (Patamar II)",       hi: "#eceae4", mid: "#a6a39a", dark: "#4c4a45", accent: "#cfc9be" },
    3: { name: "Ouro Antigo (Patamar III)",      hi: "#f5dc93", mid: "#bd9139", dark: "#634612", accent: "#dfb85c" },
    4: { name: "Ouro Imperial (Patamar IV)",     hi: "#fff0b8", mid: "#d4a43b", dark: "#6b470c", accent: "#f2cc68" }
  };

  /* --------------------------------------------------------------------------
     2. EXTRATOR DE DNA HERÁLDICO A PARTIR DO PERFIL DO PERSONAGEM
     -------------------------------------------------------------------------- */
  function extractHeraldryDNA(prof) {
    const ch = (prof && prof.character) || null;
    if (!ch) {
      return {
        sig: "default_livro_alma",
        name: "Livro da Alma",
        shieldShape: "imperial",
        shieldLabel: SHIELD_LABELS.imperial,
        palette: ORIGIN_PALETTES[0],
        division: "quarterly",
        divLabel: DIV_LABELS.quarterly,
        primaryClass: "mago",
        primaryClassLabel: "Selo do Grimório",
        secondaryClass: null,
        topAttr: "INT",
        secondAttr: "SAB",
        topAttrMeta: ATTR_CREST_META.INT,
        secondAttrMeta: ATTR_CREST_META.SAB,
        level: 5,
        tier: 3,
        metal: TIER_METALS[3],
        speciesRaw: "Grimório",
        originRaw: "Ordem dos Escribas"
      };
    }

    const spKey = norm(ch.speciesId || "humano");
    const shieldShape = SPECIES_SHIELD_MAP[spKey] || "imperial";

    // Origem / Antecedente
    const bgRaw = String(ch.backgroundId || ch.originId || ch.background || "viajante");
    const bgNorm = norm(bgRaw);
    let palIdx = -1;
    for (let i = 0; i < ORIGIN_KEYWORDS.length; i++) {
      if (ORIGIN_KEYWORDS[i].re.test(bgNorm)) { palIdx = ORIGIN_KEYWORDS[i].idx; break; }
    }
    if (palIdx < 0) palIdx = hashStr(bgNorm) % ORIGIN_PALETTES.length;
    const palette = ORIGIN_PALETTES[palIdx];
    const division = palette.div;

    // Classes (principal e secundária para multiclasse)
    const classes = Array.isArray(ch.classes) ? ch.classes.slice() : [];
    classes.sort((a, b) => (Number(b && b.level) || 0) - (Number(a && a.level) || 0));
    const primaryClass = norm((classes[0] && classes[0].classId) || "guerreiro");
    const secondaryClass = classes.length > 1 && (Number(classes[1].level) || 0) > 0
      ? norm(classes[1].classId)
      : null;
    const totalLvl = Math.max(1, Math.min(20, classes.reduce((s, c) => s + (parseInt(c && c.level, 10) || 0), 0) || 1));
    const tier = totalLvl >= 17 ? 4 : (totalLvl >= 11 ? 3 : (totalLvl >= 5 ? 2 : 1));

    // Atributos efetivos (via sheet-engine se disponível, senão baseAttrs)
    let finals = ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const sheet = getSheet();
    if (sheet && typeof sheet.buildSheetSnapshot === "function") {
      try {
        const snap = sheet.buildSheetSnapshot(prof);
        if (snap && snap.finals) finals = snap.finals;
      } catch (_) {}
    }

    const attrKeys = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
    const ranked = attrKeys
      .map((k, idx) => ({ k, val: Number(finals[k]) || 10, idx }))
      .sort((a, b) => b.val - a.val || a.idx - b.idx);

    const topAttr = ranked[0].k;
    const secondAttr = ranked[1].k;

    const matApi = getMaterials();
    const matCount = matApi && typeof matApi.getDiagnostics === "function" ? matApi.getDiagnostics().realCount : 0;

    return {
      sig: `${prof.id || ch.name}|${spKey}|${bgNorm}|${primaryClass}|${secondaryClass || ""}|${topAttr}|${secondAttr}|t${tier}|m${matCount}`,
      name: ch.name || "Herói",
      shieldShape,
      shieldLabel: SHIELD_LABELS[shieldShape] || SHIELD_LABELS.imperial,
      palette,
      division,
      divLabel: DIV_LABELS[division] || "Campo Pleno",
      primaryClass,
      primaryClassLabel: CLASS_CHARGE_LABELS[primaryClass] || "Emblema da Classe",
      secondaryClass,
      topAttr,
      secondAttr,
      topAttrMeta: ATTR_CREST_META[topAttr] || ATTR_CREST_META.FOR,
      secondAttrMeta: ATTR_CREST_META[secondAttr] || ATTR_CREST_META.CON,
      level: totalLvl,
      tier,
      metal: TIER_METALS[tier] || TIER_METALS[1],
      speciesRaw: ch.speciesId || "Humano",
      originRaw: bgRaw
    };
  }

  /* --------------------------------------------------------------------------
     3. SILHUETAS DE ESCUDO (6 FORMAS POR ESPÉCIE) & MANTELING BARROCO
     -------------------------------------------------------------------------- */
  function buildShieldPath(ctx, shape, inset) {
    const k = inset || 0;
    const topY = 66 + k;
    const botY = 224 - k * 1.1;
    const midX = 128;
    const hw = 68 - k;

    ctx.beginPath();
    if (shape === "elfic") {
      // Ogival elegante em formato de folha/gota afiada
      ctx.moveTo(midX, topY - 8);
      ctx.quadraticCurveTo(midX + hw * 0.95, topY + 6, midX + hw * 0.92, topY + 52);
      ctx.bezierCurveTo(midX + hw * 0.88, topY + 115, midX + hw * 0.38, botY - 18, midX, botY + 4);
      ctx.bezierCurveTo(midX - hw * 0.38, botY - 18, midX - hw * 0.88, topY + 115, midX - hw * 0.92, topY + 52);
      ctx.quadraticCurveTo(midX - hw * 0.95, topY + 6, midX, topY - 8);
    } else if (shape === "dwarven") {
      // Pavês facetado octogonal robusto
      ctx.moveTo(midX - hw * 0.78, topY);
      ctx.lineTo(midX + hw * 0.78, topY);
      ctx.lineTo(midX + hw, topY + 20);
      ctx.lineTo(midX + hw * 0.92, topY + 106);
      ctx.lineTo(midX + hw * 0.44, botY - 14);
      ctx.lineTo(midX, botY);
      ctx.lineTo(midX - hw * 0.44, botY - 14);
      ctx.lineTo(midX - hw * 0.92, topY + 106);
      ctx.lineTo(midX - hw, topY + 20);
    } else if (shape === "draconic") {
      // Escudo imperial com ombros pontiagudos
      ctx.moveTo(midX, topY + 6);
      ctx.quadraticCurveTo(midX + hw * 0.55, topY - 6, midX + hw * 1.04, topY + 8);
      ctx.lineTo(midX + hw * 0.86, topY + 46);
      ctx.quadraticCurveTo(midX + hw * 0.84, topY + 114, midX, botY + 5);
      ctx.quadraticCurveTo(midX - hw * 0.84, topY + 114, midX - hw * 0.86, topY + 46);
      ctx.lineTo(midX - hw * 1.04, topY + 8);
      ctx.quadraticCurveTo(midX - hw * 0.55, topY - 6, midX, topY + 6);
    } else if (shape === "wild") {
      // Escudo entalhado com recortes laterais
      ctx.moveTo(midX - hw * 0.94, topY + 4);
      ctx.quadraticCurveTo(midX, topY + 16, midX + hw * 0.94, topY + 4);
      ctx.lineTo(midX + hw * 0.96, topY + 52);
      ctx.lineTo(midX + hw * 0.82, topY + 66);
      ctx.lineTo(midX + hw * 0.90, topY + 94);
      ctx.quadraticCurveTo(midX + hw * 0.62, botY - 18, midX, botY + 2);
      ctx.quadraticCurveTo(midX - hw * 0.62, botY - 18, midX - hw * 0.90, topY + 94);
      ctx.lineTo(midX - hw * 0.82, topY + 66);
      ctx.lineTo(midX - hw * 0.96, topY + 52);
    } else if (shape === "maritime") {
      // Ibérico arredondado na base
      ctx.moveTo(midX - hw * 0.92, topY + 2);
      ctx.lineTo(midX + hw * 0.92, topY + 2);
      ctx.lineTo(midX + hw * 0.92, topY + 86);
      ctx.arc(midX, topY + 86, hw * 0.92, 0, Math.PI);
    } else {
      // Clássico Heater Shield (como na referência)
      ctx.moveTo(midX - hw * 0.94, topY + 2);
      ctx.quadraticCurveTo(midX, topY - 4, midX + hw * 0.94, topY + 2);
      ctx.lineTo(midX + hw * 0.94, topY + 66);
      ctx.bezierCurveTo(midX + hw * 0.92, topY + 124, midX + hw * 0.36, botY - 16, midX, botY);
      ctx.bezierCurveTo(midX - hw * 0.36, botY - 16, midX - hw * 0.92, topY + 124, midX - hw * 0.94, topY + 66);
    }
    ctx.closePath();
  }

  function makeMetalGradient(ctx, x0, y0, x1, y1, metal) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, metal.hi);
    g.addColorStop(0.45, metal.mid);
    g.addColorStop(0.82, metal.dark);
    g.addColorStop(1, metal.mid);
    return g;
  }

  function drawMantelingAndFlourish(ctx, dna) {
    const m = dna.metal;
    ctx.save();

    // Esplendor radiante discreto atrás do timbre no Patamar IV
    if (dna.tier >= 4) {
      ctx.save();
      ctx.translate(128, 46);
      ctx.strokeStyle = m.hi;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 2.2;
      for (let i = -5; i <= 5; i++) {
        const ang = -Math.PI / 2 + i * 0.22;
        const len = i % 2 === 0 ? 44 : 32;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 14, Math.sin(ang) * 14);
        ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Folhagens barrocas (acanto / louro) nas laterais do escudo
    const flourishScale = dna.tier >= 3 ? 1.0 : (dna.tier === 2 ? 0.85 : 0.72);
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.translate(128 + dir * 70, 128);
      ctx.scale(dir * flourishScale, flourishScale);

      // Ramo superior curvo
      ctx.beginPath();
      ctx.moveTo(-4, -56);
      ctx.bezierCurveTo(26, -68, 42, -36, 26, -14);
      ctx.bezierCurveTo(44, -2, 38, 36, 14, 52);
      ctx.bezierCurveTo(22, 68, 4, 86, -18, 92);
      ctx.bezierCurveTo(-4, 72, 6, 52, 0, 32);
      ctx.bezierCurveTo(14, 16, 12, -10, -2, -26);
      ctx.closePath();

      const g = ctx.createLinearGradient(0, -64, 34, 84);
      g.addColorStop(0, m.hi);
      g.addColorStop(0.55, m.mid);
      g.addColorStop(1, m.dark);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#23150b";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Nervura interna dourada
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.quadraticCurveTo(22, -28, 12, 8);
      ctx.quadraticCurveTo(18, 44, -4, 74);
      ctx.strokeStyle = "rgba(255, 245, 210, 0.42)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     4. DIVISÕES HERÁLDICAS (ORIGEM) + ACABAMENTO EM GUACHE REAL
     -------------------------------------------------------------------------- */
  function drawFieldDivision(ctx, dna) {
    const { c1, c2 } = dna.palette;
    const div = dna.division;

    ctx.fillStyle = c1;
    ctx.fillRect(46, 54, 164, 180);

    ctx.fillStyle = c2;
    if (div === "per_pale") {
      ctx.fillRect(128, 54, 84, 180);
    } else if (div === "per_fess") {
      ctx.fillRect(46, 140, 164, 96);
    } else if (div === "quarterly") {
      ctx.fillRect(128, 54, 84, 86);
      ctx.fillRect(46, 140, 82, 96);
    } else if (div === "bend") {
      ctx.beginPath();
      ctx.moveTo(46, 78); ctx.lineTo(74, 54);
      ctx.lineTo(210, 198); ctx.lineTo(182, 226);
      ctx.closePath();
      ctx.fill();
    } else if (div === "chevron") {
      ctx.beginPath();
      ctx.moveTo(46, 174); ctx.lineTo(128, 114); ctx.lineTo(210, 174);
      ctx.lineTo(210, 202); ctx.lineTo(128, 142); ctx.lineTo(46, 202);
      ctx.closePath();
      ctx.fill();
    } else if (div === "saltire") {
      ctx.strokeStyle = c2;
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(54, 66); ctx.lineTo(202, 218);
      ctx.moveTo(202, 66); ctx.lineTo(54, 218);
      ctx.stroke();
    } else if (div === "chief") {
      ctx.fillRect(46, 54, 164, 48);
    }

    // Textura real de guache sobre os pigmentos (elimina aparência plástica)
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      matApi.applySurface(ctx, "gouache", {
        x: 46, y: 54, w: 164, h: 180,
        blend: "multiply", alpha: 0.34, scale: 0.45
      });
    }

    // Vinheta interna suave para volume pintado à mão
    const vig = ctx.createRadialGradient(118, 122, 18, 128, 140, 96);
    vig.addColorStop(0, "rgba(255, 248, 226, 0.14)");
    vig.addColorStop(0.65, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(18, 10, 5, 0.38)");
    ctx.fillStyle = vig;
    ctx.fillRect(46, 54, 164, 180);
  }

  /* --------------------------------------------------------------------------
     5. FIGURA HERÁLDICA CENTRAL POR CLASSE (19 CLASSES)
     -------------------------------------------------------------------------- */
  function drawClassCharge(ctx, dna) {
    const cls = dna.primaryClass;
    const m = dna.metal;

    ctx.save();
    ctx.translate(128, 140);

    // Medalhão escuro sutil por trás da figura para garantir leitura sobre qualquer divisão
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(22, 14, 9, 0.42)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 220, 147, 0.36)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const fillGrad = makeMetalGradient(ctx, -32, -32, 32, 32, m);
    ctx.fillStyle = fillGrad;
    ctx.strokeStyle = "#1f1209";
    ctx.lineWidth = 2.6;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    if (cls === "mago") {
      // Estrela octogonal arcana + núcleo
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8 - Math.PI / 2;
        const r = i % 2 === 0 ? 32 : 13;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fillStyle = dna.topAttrMeta.gemCol; ctx.fill(); ctx.stroke();
    } else if (cls === "guerreiro" || cls === "paladino") {
      // Espada em pala (+ asas para Paladino)
      if (cls === "paladino") {
        [-1, 1].forEach((d) => {
          ctx.beginPath();
          ctx.moveTo(d * 6, -4);
          ctx.quadraticCurveTo(d * 28, -26, d * 34, -8);
          ctx.quadraticCurveTo(d * 26, 6, d * 6, 8);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        });
      }
      ctx.beginPath();
      ctx.moveTo(0, -34); ctx.lineTo(6, -20); ctx.lineTo(5, 14);
      ctx.lineTo(18, 14); ctx.lineTo(18, 20); ctx.lineTo(4, 20);
      ctx.lineTo(4, 32); ctx.lineTo(-4, 32); ctx.lineTo(-4, 20);
      ctx.lineTo(-18, 20); ctx.lineTo(-18, 14); ctx.lineTo(-5, 14);
      ctx.lineTo(-6, -20); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (cls === "barbaro") {
      // Machado duplo
      ctx.fillRect(-3.5, -32, 7, 64); ctx.strokeRect(-3.5, -32, 7, 64);
      [-1, 1].forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(d * 3, -18);
        ctx.quadraticCurveTo(d * 32, -30, d * 30, -4);
        ctx.quadraticCurveTo(d * 28, 16, d * 3, 6);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      });
    } else if (cls === "patrulheiro") {
      // Arco retesado com flecha
      ctx.beginPath();
      ctx.arc(-6, 0, 26, -Math.PI * 0.44, Math.PI * 0.44);
      ctx.lineWidth = 5; ctx.strokeStyle = fillGrad; ctx.stroke();
      ctx.lineWidth = 2.2; ctx.strokeStyle = "#1f1209";
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(28, 0); ctx.stroke();
      ctx.strokeStyle = fillGrad; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(18, -7); ctx.lineTo(21, 0); ctx.lineTo(18, 7); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = "#1f1209"; ctx.lineWidth = 1.8; ctx.stroke();
    } else if (cls === "ladino" || cls === "shinobi") {
      // Duas lâminas cruzadas
      [-0.65, 0.65].forEach((ang) => {
        ctx.save();
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(0, -32); ctx.lineTo(5, -10); ctx.lineTo(3, 14);
        ctx.lineTo(11, 14); ctx.lineTo(11, 19); ctx.lineTo(3, 19);
        ctx.lineTo(3, 30); ctx.lineTo(-3, 30); ctx.lineTo(-3, 19);
        ctx.lineTo(-11, 19); ctx.lineTo(-11, 14); ctx.lineTo(-3, 14);
        ctx.lineTo(-5, -10); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    } else if (cls === "clerigo") {
      // Sol radiante com cruz central
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.lineTo(Math.cos(a) * (i % 2 === 0 ? 32 : 24), Math.sin(a) * (i % 2 === 0 ? 32 : 24));
        ctx.strokeStyle = fillGrad; ctx.lineWidth = 3.6; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fillStyle = fillGrad; ctx.fill();
      ctx.strokeStyle = "#1f1209"; ctx.lineWidth = 2.4; ctx.stroke();
    } else if (cls === "druida" || cls === "xama") {
      // Árvore/Folha ancestral
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.bezierCurveTo(26, -16, 26, 14, 0, 24);
      ctx.bezierCurveTo(-26, 14, -26, -16, 0, -32);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 32);
      ctx.moveTo(0, -6); ctx.lineTo(12, -14);
      ctx.moveTo(0, 6); ctx.lineTo(-12, -2);
      ctx.stroke();
    } else if (cls === "bardo") {
      // Lira estilizada
      ctx.beginPath();
      ctx.moveTo(-18, -22); ctx.quadraticCurveTo(-24, 16, 0, 24);
      ctx.quadraticCurveTo(24, 16, 18, -22);
      ctx.lineWidth = 5; ctx.strokeStyle = fillGrad; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-20, -22); ctx.lineTo(20, -22); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.strokeStyle = "#f8eed6";
      [-7, 0, 7].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -20); ctx.lineTo(x, 20); ctx.stroke(); });
    } else if (cls === "bruxo") {
      // Olho arcano místico
      ctx.beginPath();
      ctx.moveTo(-32, 0); ctx.quadraticCurveTo(0, -26, 32, 0); ctx.quadraticCurveTo(0, 26, -32, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fillStyle = dna.topAttrMeta.gemCol; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#1a0f0a"; ctx.fill();
    } else if (cls === "feiticeiro") {
      // Chama ascendente
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.bezierCurveTo(22, -12, 26, 18, 0, 30);
      ctx.bezierCurveTo(-26, 18, -22, -12, 0, -34);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -12); ctx.bezierCurveTo(10, 2, 10, 16, 0, 22); ctx.bezierCurveTo(-10, 16, -10, 2, 0, -12);
      ctx.fillStyle = "#9e2329"; ctx.fill();
    } else if (cls === "artifice") {
      // Engrenagem rúnica
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const r = i % 2 === 0 ? 30 : 22;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fillStyle = "#22150d"; ctx.fill(); ctx.stroke();
    } else if (cls === "curandeiro" || cls === "martir") {
      // Cruz heráldica pátea (+ gota carmesim p/ Mártir)
      ctx.beginPath();
      ctx.moveTo(-7, -28); ctx.lineTo(7, -28); ctx.lineTo(5, -5);
      ctx.lineTo(28, -7); ctx.lineTo(28, 7); ctx.lineTo(5, 5);
      ctx.lineTo(7, 28); ctx.lineTo(-7, 28); ctx.lineTo(-5, 5);
      ctx.lineTo(-28, 7); ctx.lineTo(-28, -7); ctx.lineTo(-5, -5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (cls === "martir") {
        ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fillStyle = "#8a181e"; ctx.fill(); ctx.stroke();
      }
    } else {
      // Monge / Cozinheiro / Lutador / Genérico — Emblema geométrico nobre
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.lineTo(26, 0); ctx.lineTo(0, 30); ctx.lineTo(-26, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fillStyle = dna.topAttrMeta.gemCol; ctx.fill(); ctx.stroke();
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     6. TIMBRE SUPERIOR (MAIOR ATRIBUTO) & GEMAS NOS OMBROS (2º ATRIBUTO)
     -------------------------------------------------------------------------- */
  function drawTopCrestByAttr(ctx, dna) {
    const kind = dna.topAttrMeta.kind;
    const m = dna.metal;

    ctx.save();
    ctx.translate(128, 44);
    ctx.fillStyle = makeMetalGradient(ctx, -34, -22, 34, 18, m);
    ctx.strokeStyle = "#1f1209";
    ctx.lineWidth = 2.4;
    ctx.lineJoin = "round";

    if (kind === "crown") {
      ctx.beginPath();
      ctx.moveTo(-28, 16); ctx.lineTo(-32, -8); ctx.lineTo(-16, 4);
      ctx.lineTo(0, -18); ctx.lineTo(16, 4); ctx.lineTo(32, -8);
      ctx.lineTo(28, 16); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (kind === "helm") {
      ctx.beginPath();
      ctx.arc(0, 2, 18, Math.PI, 0);
      ctx.lineTo(18, 16); ctx.lineTo(-18, 16); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#23140b";
      ctx.fillRect(-11, 2, 22, 4);
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(18, -22, 16, -6); ctx.lineTo(0, -14); ctx.closePath();
      ctx.fillStyle = dna.palette.c1; ctx.fill(); ctx.stroke();
    } else if (kind === "wings") {
      [-1, 1].forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(d * 4, 14);
        ctx.quadraticCurveTo(d * 34, -18, d * 42, -4);
        ctx.quadraticCurveTo(d * 30, 12, d * 4, 18);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      });
      ctx.beginPath(); ctx.arc(0, 12, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (kind === "tower") {
      ctx.beginPath();
      ctx.moveTo(-22, 16); ctx.lineTo(-22, -10); ctx.lineTo(-13, -10); ctx.lineTo(-13, -2);
      ctx.lineTo(-5, -2); ctx.lineTo(-5, -10); ctx.lineTo(5, -10); ctx.lineTo(5, -2);
      ctx.lineTo(13, -2); ctx.lineTo(13, -10); ctx.lineTo(22, -10); ctx.lineTo(22, 16);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (kind === "star") {
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6 - Math.PI / 2;
        const r = i % 2 === 0 ? 20 : 8;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, 2 + Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, 2 + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else {
      // Auréola / Sabedoria
      ctx.beginPath(); ctx.arc(0, 2, 17, 0, Math.PI * 2);
      ctx.strokeStyle = makeMetalGradient(ctx, -18, -18, 18, 18, m);
      ctx.lineWidth = 5; ctx.stroke();
      ctx.strokeStyle = "#1f1209"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 2, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Gema central no timbre (cor do maior atributo)
    ctx.beginPath();
    ctx.arc(0, 9, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = dna.topAttrMeta.gemCol;
    ctx.fill();
    ctx.strokeStyle = "#1f1209";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore();
  }

  function drawShoulderGems(ctx, dna) {
    const col = dna.secondAttrMeta.gemCol;
    const m = dna.metal;
    [[78, 86], [178, 86]].forEach(([x, y]) => {
      ctx.save();
      ctx.translate(x, y);
      // Engaste metálico
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = m.mid;
      ctx.fill();
      ctx.strokeStyle = "#1f1209";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Gema
      ctx.beginPath();
      ctx.arc(0, 0, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.fill();
      ctx.restore();
    });
  }

  /* --------------------------------------------------------------------------
     7. PIPELINE PRINCIPAL DE RENDERIZAÇÃO HiDPI & CACHE LRU
     -------------------------------------------------------------------------- */
  function renderToCanvas(canvas, prof) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const dna = extractHeraldryDNA(prof);
    const W = canvas.width || BASE;
    const H = canvas.height || BASE;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.scale(W / BASE, H / BASE);

    // 1. Manteling barroco e esplendor por patamar
    drawMantelingAndFlourish(ctx, dna);

    // 2. Sombra suave projetada do escudo
    ctx.save();
    ctx.shadowColor = "rgba(24, 14, 6, 0.42)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    buildShieldPath(ctx, dna.shieldShape, 0);
    ctx.fillStyle = dna.metal.dark;
    ctx.fill();
    ctx.restore();

    // 3. Moldura metálica externa chanfrada (com textura de metal real)
    buildShieldPath(ctx, dna.shieldShape, 0);
    ctx.fillStyle = makeMetalGradient(ctx, 56, 62, 200, 226, dna.metal);
    ctx.fill();
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      ctx.save();
      buildShieldPath(ctx, dna.shieldShape, 0);
      ctx.clip();
      matApi.applySurface(ctx, "metal", { x: 46, y: 54, w: 164, h: 180, blend: "overlay", alpha: 0.35, scale: 0.42 });
      ctx.restore();
    }
    buildShieldPath(ctx, dna.shieldShape, 0);
    ctx.strokeStyle = "#1f1209";
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // 4. Campo interno recortado (Origem: divisão + pigmento + guache)
    ctx.save();
    buildShieldPath(ctx, dna.shieldShape, 9);
    ctx.clip();
    drawFieldDivision(ctx, dna);
    ctx.restore();

    // 5. Filete interno metálico (duplo se multiclasse)
    buildShieldPath(ctx, dna.shieldShape, 9);
    ctx.strokeStyle = dna.secondaryClass ? "#f5dc93" : "#26170d";
    ctx.lineWidth = dna.secondaryClass ? 2.6 : 1.8;
    ctx.stroke();

    // Rebites no aro para Pavês Anão ou Patamar II+
    if (dna.shieldShape === "dwarven" || dna.tier >= 2) {
      ctx.fillStyle = "#2b1a0c";
      [[72, 74], [184, 74], [64, 134], [192, 134], [128, 217]].forEach(([rx, ry]) => {
        ctx.beginPath(); ctx.arc(rx, ry, 2.2, 0, Math.PI * 2); ctx.fill();
      });
    }

    // 6. Figura central da Classe
    drawClassCharge(ctx, dna);

    // 7. Timbre do Maior Atributo & Gemas do 2º Maior Atributo
    drawTopCrestByAttr(ctx, dna);
    drawShoulderGems(ctx, dna);

    ctx.restore();
    return dna;
  }

  function getCrestDataUrl(prof, sizePx) {
    const dna = extractHeraldryDNA(prof);
    const sz = Math.max(128, Math.min(512, parseInt(sizePx, 10) || BASE));
    const key = `${dna.sig}|s${sz}`;
    if (cacheMap.has(key)) return cacheMap.get(key);

    if (!global.document || typeof global.document.createElement !== "function") return "";
    const cv = global.document.createElement("canvas");
    cv.width = sz;
    cv.height = sz;
    renderToCanvas(cv, prof);

    const url = cv.toDataURL("image/png");
    if (cacheMap.size >= MAX_CACHE) {
      const first = cacheMap.keys().next().value;
      if (first) cacheMap.delete(first);
    }
    cacheMap.set(key, url);
    return url;
  }

  function renderThumbHtml(prof, opts) {
    const o = opts || {};
    const size = Math.max(36, parseInt(o.size, 10) || 64);
    const src = getCrestDataUrl(prof, 256);
    if (!src) return "";
    const alt = esc(`Brasão Heráldico de ${(prof && prof.character && prof.character.name) || "Livro da Alma"}`);
    return `<img src="${src}" alt="${alt}" width="${size}" height="${size}" class="la-heraldry-thumb" style="width:${size}px; height:${size}px; object-fit:contain; display:block;">`;
  }

  /* --------------------------------------------------------------------------
     8. MODAL DE INSPEÇÃO & LEITURA HERÁLDICA DO PERSONAGEM
     -------------------------------------------------------------------------- */
  function openCrestInspectorModal(prof) {
    const sh = getShell();
    if (!sh || typeof sh.openDialog !== "function") return;

    const dna = extractHeraldryDNA(prof);
    const body = sh.openDialog(`Brasão Heráldico — ${dna.name}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem; align-items:center;">
        <canvas id="la-heraldry-hd-cv" width="512" height="512" style="width:220px; height:220px; filter:drop-shadow(0 6px 14px rgba(30,16,8,0.34));"></canvas>

        <div class="parchment-box" style="width:100%; font-size:0.83rem; display:flex; flex-direction:column; gap:0.32rem;">
          <div class="mini-label" style="margin-bottom:0.15rem;">Composição Única deste Personagem</div>
          <div>• <strong>Espécie (${esc(dna.speciesRaw)}):</strong> ${esc(dna.shieldLabel)}</div>
          <div>• <strong>Origem (${esc(dna.originRaw)}):</strong> ${esc(dna.palette.name)} — ${esc(dna.divLabel)}</div>
          <div>• <strong>Classe Principal:</strong> ${esc(dna.primaryClassLabel)}${dna.secondaryClass ? ` (com bordadura de multiclasse)` : ""}</div>
          <div>• <strong>Maior Atributo (${esc(dna.topAttr)}):</strong> Timbre — ${esc(dna.topAttrMeta.label)}</div>
          <div>• <strong>2º Atributo (${esc(dna.secondAttr)}):</strong> Gemas laterais de ${esc(dna.secondAttrMeta.gemName)}</div>
          <div>• <strong>Patamar (Nível ${dna.level}):</strong> ${esc(dna.metal.name)}</div>
        </div>

        <div class="inline-controls wrap" style="justify-content:center; width:100%;">
          <button type="button" id="btn-heraldry-download" class="btn btn-gold btn-sm">Baixar Brasão PNG (512×512)</button>
          ${prof ? `<button type="button" id="btn-heraldry-photo" class="btn btn-ink btn-sm">Alterar Foto do Personagem</button>` : ""}
        </div>
      </div>
    `, "modal-md");

    if (!body) return;
    const cv = body.querySelector("#la-heraldry-hd-cv");
    if (cv) renderToCanvas(cv, prof);

    const bDl = body.querySelector("#btn-heraldry-download");
    if (bDl && cv) {
      bDl.onclick = () => {
        const a = global.document.createElement("a");
        a.href = cv.toDataURL("image/png");
        a.download = `brasao-${norm(dna.name).replace(/[^a-z0-9]+/g, "-") || "heroi"}.png`;
        a.click();
        if (sh.toast) sh.toast("Brasão Heráldico exportado em PNG 512×512.");
      };
    }

    const bPhoto = body.querySelector("#btn-heraldry-photo");
    if (bPhoto && typeof sh.openHeroPhotoModal === "function") {
      bPhoto.onclick = () => {
        sh.closeDialog();
        sh.openHeroPhotoModal(prof);
      };
    }
  }

  // Limpa cache quando as texturas reais terminarem de carregar
  const matApi = getMaterials();
  if (matApi && typeof matApi.onReady === "function") {
    matApi.onReady(() => cacheMap.clear());
  }

  global.LIVRO_ALMA_HERALDRY = {
    VERSION,
    extractHeraldryDNA,
    renderToCanvas,
    getCrestDataUrl,
    renderThumbHtml,
    openCrestInspectorModal,
    clearCache: () => cacheMap.clear()
  };
})(window);
