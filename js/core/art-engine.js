/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 3, ENTREGA 3.3: MOTOR DE ARTE PROCEDURAL
   SEMÂNTICA HiDPI 256×256 + TEXTURAS REAIS DE MATERIAIS (CAMINHO C)
   Arquivo: js/core/art-engine.js
   Exportação Global: window.LIVRO_ALMA_ART
   Dependências (lidas dinamicamente):
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — parchment/metal/wood/leather/stone/gouache)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/art-packs/items-pack1.js .. pack3.js (plugados via registerDrawers)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART — ponte opcional)
   Novidades v8.1.0:
     - Fundo dos cartões de item com textura real de pergaminho (claro) ou
       guache (escuro) via `LIVRO_ALMA_MATERIALS`
     - Acabamento tátil automático por família de item (metal, madeira, couro,
       pedra e guache) aplicado no pipeline 256×256 (Parte 2/2)
     - Cache LRU com revalidação automática quando as texturas reais carregam
   ============================================================================ */

(function (global) {
  "use strict";

  const BASE_SIZE = 128;
  const RENDER_SIZE = 256;
  const MAX_CACHE_ENTRIES = 1800;
  const dataUrlCache = new Map();

  function getMaterials() {
    return global.LIVRO_ALMA_MATERIALS || null;
  }

  /* --------------------------------------------------------------------------
     1. PALETAS, CATÁLOGOS SEMÂNTICOS (12 MOTIVOS, 9 EFEITOS) & RÓTULOS HOMEBREW
     -------------------------------------------------------------------------- */
  const RARITY_STYLES = {
    comum:      { border: "#8c7355", glow: "rgba(181,131,40,0.12)", bg0: "#f6ecd6", bg1: "#e3cfa6", accent: "#9a7b4f" },
    incomum:    { border: "#2f855a", glow: "rgba(47,133,90,0.24)",  bg0: "#eff7f0", bg1: "#d5e8d9", accent: "#2f855a" },
    raro:       { border: "#2b6cb0", glow: "rgba(43,108,176,0.26)", bg0: "#eef4fb", bg1: "#d3e1f3", accent: "#2b6cb0" },
    muito_raro: { border: "#7c3aed", glow: "rgba(124,58,237,0.28)", bg0: "#f4eefc", bg1: "#e0d2f5", accent: "#7c3aed" },
    lendario:   { border: "#d97706", glow: "rgba(217,119,6,0.34)",  bg0: "#fcf4df", bg1: "#f0d49a", accent: "#d97706" },
    artefato:   { border: "#b91c1c", glow: "rgba(185,28,28,0.36)",  bg0: "#fbece9", bg1: "#ecc6bf", accent: "#b91c1c" }
  };

  const ELEMENT_STYLES = {
    fogo:       { main: "#ea580c", light: "#fde047", dark: "#7c2d12", glow: "rgba(234,88,12,0.55)" },
    frio:       { main: "#0284c7", light: "#bae6fd", dark: "#0c4a6e", glow: "rgba(56,189,248,0.55)" },
    eletrico:   { main: "#eab308", light: "#fef9c3", dark: "#713f12", glow: "rgba(250,204,21,0.58)" },
    acido:      { main: "#65a30d", light: "#d9f99d", dark: "#365314", glow: "rgba(132,204,22,0.52)" },
    trovejante: { main: "#4f46e5", light: "#c7d2fe", dark: "#312e81", glow: "rgba(99,102,241,0.55)" },
    radiante:   { main: "#f59e0b", light: "#fef3c7", dark: "#78350f", glow: "rgba(251,191,36,0.62)" },
    necrotico:  { main: "#7e22ce", light: "#e9d5ff", dark: "#3b0764", glow: "rgba(147,51,234,0.55)" },
    energia:    { main: "#ec4899", light: "#fbcfe8", dark: "#831843", glow: "rgba(236,72,153,0.55)" },
    psiquico:   { main: "#9333ea", light: "#f3e8ff", dark: "#581c87", glow: "rgba(168,85,247,0.55)" },
    veneno:     { main: "#16a34a", light: "#bbf7d0", dark: "#14532d", glow: "rgba(22,163,74,0.52)" }
  };

  const HERB_COLORS = {
    amarelo: "#e6c229", verde: "#3aa655", laranja: "#e67e22",
    roxo: "#8e44ad", vermelho: "#c0392b", azul: "#2980b9",
    branco: "#edf2f7", preto: "#2d313a", marrom: "#8b5a2b"
  };

  const ORB_ESSENCE_PALETTES = {
    universal:       { main: "#f59e0b", hi: "#fef9c3", sym: "star" },
    orb_marcial:     { main: "#dc2626", hi: "#fecaca", sym: "blade" },
    orb_bastiao:     { main: "#2563eb", hi: "#bfdbfe", sym: "shield" },
    orb_tecelagem:   { main: "#0d9488", hi: "#99f6e4", sym: "weave" },
    orb_face:        { main: "#db2777", hi: "#fbcfe8", sym: "crown" },
    orb_joalheria:   { main: "#eab308", hi: "#fef08a", sym: "diamond" },
    orb_arcana:      { main: "#7c3aed", hi: "#ddd6fe", sym: "hex" },
    orb_travessia:   { main: "#0284c7", hi: "#bae6fd", sym: "wing" },
    orb_recipientes: { main: "#b45309", hi: "#fde68a", sym: "knot" },
    orb_sonora:      { main: "#9333ea", hi: "#f3e8ff", sym: "wave" },
    orb_artifice:    { main: "#d97706", hi: "#fed7aa", sym: "gear" },
    orb_saber:       { main: "#059669", hi: "#a7f3d0", sym: "eye" },
    orb_dominio:     { main: "#4f46e5", hi: "#c7d2fe", sym: "orb_rings" }
  };

  const MOTIFS = [
    { id: "auto",      label: "🤖 Automático (pelo texto)" },
    { id: "none",      label: "— Nenhum motivo extra" },
    { id: "dragon",    label: "🐉 Dracônico (Asas & Escamas)" },
    { id: "undead",    label: "💀 Necromântico (Crânio & Ossos)" },
    { id: "elven",     label: "🌿 Élfico / Silvestre (Vinhas & Folhas)" },
    { id: "dwarven",   label: "⚒️ Anão / Rúnico (Runas Gravadas)" },
    { id: "celestial", label: "☀️ Celestial / Sagrado (Auréola & Raios)" },
    { id: "lunar",     label: "🌙 Lunar / Astral (Crescente & Estrelas)" },
    { id: "serpent",   label: "🐍 Serpente / Aranha (Teia & Peçonha)" },
    { id: "infernal",  label: "😈 Infernal / Abissal (Chifres & Brasas)" },
    { id: "artifice",  label: "⚙️ Artífice / Mecânico (Engrenagens)" },
    { id: "aquatic",   label: "🌊 Marinho / Tempestade (Ondas)" },
    { id: "beast",     label: "🐺 Fera / Caçador (Garras & Presas)" },
    { id: "shadow",    label: "🌑 Sombrio / Furtivo (Névoa & Vazio)" }
  ];

  const EFFECTS = [
    { id: "auto",      label: "🤖 Automático (pelo texto)" },
    { id: "none",      label: "— Sem efeito mágico" },
    { id: "fire",      label: "🔥 Chamas & Brasas" },
    { id: "frost",     label: "❄️ Cristais de Gelo" },
    { id: "lightning", label: "⚡ Arcos Elétricos" },
    { id: "poison",    label: "☠️ Gotas Tóxicas / Ácido" },
    { id: "necrotic",  label: "💀 Névoa Necrótica" },
    { id: "radiant",   label: "✨ Fulgor Radiante" },
    { id: "arcane",    label: "🔮 Runas & Centelhas Arcanas" },
    { id: "spectral",  label: "👻 Espectral / Etéreo" },
    { id: "cursed",    label: "⛓️ Amaldiçoado (Correntes & Espinhos)" }
  ];

  const SPRITE_LABELS = {
    sword: "⚔️ Espada Reta",
    sword_curved: "🗡️ Cimitarra / Sabre",
    sword_great: "⚔️ Montante / Espada Colossal",
    rapier: "🤺 Rapieira / Florete",
    dagger: "🔪 Adaga / Punhal",
    axe: "🪓 Machado de Batalha",
    halberd: "🔱 Alabarda / Glaive",
    hammer: "🔨 Martelo de Guerra",
    mace: "🏏 Maça / Clava",
    spear: "🔱 Lança / Pique",
    scythe: "🌙 Foice / Gadanha",
    flail: "⛓️ Mangual",
    whip: "〰️ Chicote",
    fist: "🥊 Soqueira / Garra",
    bow: "🏹 Arco",
    crossbow: "🎯 Besta",
    sling: "🪨 Funda",
    pistol: "🔫 Pistola",
    musket: "🔫 Mosquete / Rifle",
    blunderbuss: "💥 Bacamarte",
    shield_kite: "🛡️ Escudo Heráldico",
    shield_round: "🛡️ Escudo Redondo / Broquel",
    shield_tower: "🛡️ Escudo Torre",
    armor_heavy: "🦾 Armadura Pesada",
    armor_medium: "🛡️ Armadura Média / Malha",
    armor_light: "🧥 Armadura Leve / Couro",
    armor_piece: "🛡️ Peça de Armadura",
    helmet: "⛑️ Elmo / Capacete",
    crown: "👑 Coroa / Diadema",
    cloak: "🧣 Capa / Manto",
    boots: "👢 Botas",
    gloves: "🧤 Luvas / Manoplas",
    belt: "🥋 Cinto / Cinturão",
    clothing: "👘 Veste / Traje",
    ring: "💍 Anel / Sinete",
    focus_amulet: "📿 Amuleto / Colar",
    gemstone: "💎 Gema Lapidada",
    chalice: "🏆 Cálice / Taça",
    focus_orb: "🔮 Orbe / Cristal",
    focus_staff: "🪄 Cajado Arcano",
    focus_wand: "✨ Varinha / Bastão",
    book: "📖 Grimório / Livro",
    scroll: "📜 Pergaminho / Fórmula",
    potion: "🧪 Poção / Elixir / Bálsamo",
    poison_vial: "☠️ Frasco de Veneno",
    drink_mug: "🍺 Bebida / Garrafa / Caneca",
    food_meal: "🍲 Alimento / Ração",
    bomb: "💣 Bomba / Explosivo",
    powder_horn: "🧨 Polvorinho",
    ammo_firearm: "🔫 Munição de Fogo",
    ammo_arrow: "🏹 Flechas / Virotes",
    orb_essence: "🔮 Orbe de Essência",
    herb_branch: "🌿 Ramo Herbal",
    raw_material: "🪨 Minério / Material",
    chest: "🧰 Baú / Cofre",
    key: "🗝️ Chave",
    rope: "🪢 Corda / Rede",
    torch: "🔥 Tocha",
    container_pack: "🎒 Mochila / Bolsa",
    lantern_gear: "🏮 Lanterna"
  };

  const SEMANTIC_COLORS = [
    { rx: /\b(carmesim|escarlate|rubi|sangue|rubr[oa]|vermelh[oa]|sanguin)/, hex: "#dc2626", metal: "#a64348", cloth: "#7f1d1d" },
    { rx: /\b(esmerald|jade|verd[ea]|musgo|florest|silvestr)/,              hex: "#16a34a", metal: "#4f8368", cloth: "#14532d" },
    { rx: /\b(safir|azul|celest|marinh|ocean|gelo|gelid|glaci|turquesa|ciano)/, hex: "#0284c7", metal: "#5d82ad", cloth: "#1e3a8a" },
    { rx: /\b(ametist|rox[oa]|violet|purpur|astral|etere)/,                  hex: "#7c3aed", metal: "#6c5b8c", cloth: "#4c1d95" },
    { rx: /\b(ouro|dourad|aure[oa]|ambar|solar|amarel[oa]|mel|topazi)/,      hex: "#d97706", metal: "#d8aa3e", cloth: "#92400e" },
    { rx: /\b(prata|pratead|platina|mithral|lunar|branc[oa]|marfim|perol|neve)/, hex: "#cbd5e1", metal: "#cfd8e3", cloth: "#475569" },
    { rx: /\b(obsidian|ebano|negr[oa]|pret[oa]|carvao|sombr|abissal|trevas)/,hex: "#334155", metal: "#454c57", cloth: "#1e1b24" },
    { rx: /\b(bronze|cobre|latao|laranj|brasa|fogo|chama|ferrug)/,           hex: "#ea580c", metal: "#b87333", cloth: "#9a3412" },
    { rx: /\b(rosa|magent|coral|fada|feeric)/,                               hex: "#db2777", metal: "#a85a7d", cloth: "#831843" }
  ];

  const DNA_WRAP_COLORS = [
    "#5b341e", "#7c2d12", "#3f2e21", "#1e3a5f", "#14532d",
    "#581c87", "#7f1d1d", "#334155", "#6b4226", "#4c1d45"
  ];
  const DNA_TRIM_COLORS = [
    "#d4a443", "#c0c8d4", "#b87333", "#9c7238",
    "#7c8ea6", "#4b5563", "#e2b857", "#a66332"
  ];
  const DNA_GEM_COLORS = [
    "#dc2626", "#2563eb", "#16a34a", "#9333ea", "#ea580c", "#0891b2",
    "#eab308", "#db2777", "#4f46e5", "#0d9488", "#e11d48", "#65a30d"
  ];
  const DNA_CLOTH_COLORS = [
    "#7c2d12", "#1e3a8a", "#14532d", "#581c87", "#881337",
    "#78350f", "#1e293b", "#115e59", "#4c1d95", "#6b21a8",
    "#9a3412", "#365314"
  ];
  const DNA_WOOD_PALETTES = [
    ["#a47148", "#784928", "#4a2c16"],
    ["#c49a6c", "#986c43", "#5c3d22"],
    ["#7b4b3a", "#562f23", "#2e160f"],
    ["#6c584c", "#493b32", "#28201b"],
    ["#9c7a4c", "#6f532c", "#423018"]
  ];

  /* --------------------------------------------------------------------------
     2. MOTOR DE DNA DETERMINÍSTICO + LEITOR SEMÂNTICO (NOME + DESCRIÇÃO)
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function hashFnv1a(str) {
    const s = String(str || "item_alma");
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makeRng(seedU32) {
    let a = (seedU32 >>> 0) || 0x9e3779b9;
    return function next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rInt(rng, min, max) { return min + Math.floor(rng() * (max - min + 1)); }
  function rPick(rng, arr) { return arr[Math.floor(rng() * arr.length)] || arr[0]; }

  function hexToRgb(hex) {
    const clean = String(hex || "#8b9bb4").replace("#", "").trim();
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "8").slice(0, 6);
    const n = parseInt(full, 16);
    if (!Number.isFinite(n)) return { r: 139, g: 155, b: 180 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function shadeHex(hex, factor) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const adj = (v) => factor >= 0 ? clamp(v + (255 - v) * factor) : clamp(v * (1 + factor));
    return `rgb(${adj(r)}, ${adj(g)}, ${adj(b)})`;
  }

  function tintHex(hexA, hexB, ratio) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const t = Math.max(0, Math.min(1, Number(ratio) || 0));
    const mix = (x, y) => Math.round(x + (y - x) * t);
    return `rgb(${mix(a.r, b.r)}, ${mix(a.g, b.g)}, ${mix(a.b, b.b)})`;
  }

  function extractSemanticTraits(item, opts) {
    const it = item || {};
    const o = opts || {};
    const def = o.def || {};
    const nameTxt = norm(`${it.name || def.name || ""} ${it.enName || ""}`);
    const descTxt = norm(`${it.desc || it.effect || def.desc || ""} ${it.surfaceDesc || ""} ${it.subType || ""} ${it.itemType || ""}`);
    const fullTxt = `${nameTxt} ${descTxt}`.trim();

    const manualColor = (o.artColor || it.artColor || "").trim();
    let colorHit = null;
    if (/^#[0-9a-f]{3,6}$/i.test(manualColor)) {
      colorHit = { hex: manualColor, metal: tintHex("#9aa8b8", manualColor, 0.45), cloth: shadeHex(manualColor, -0.25) };
    } else {
      colorHit = SEMANTIC_COLORS.find((c) => c.rx.test(nameTxt)) ||
                 SEMANTIC_COLORS.find((c) => c.rx.test(descTxt)) || null;
    }

    const detectMotif = (txt) => {
      if (!txt) return "";
      if (/\b(dragao|dracon|wyrm|serpe|escama|baforada)/.test(txt)) return "dragon";
      if (/\b(morto|morte|lich|vampir|caveir|crani|necrot|osso|tumba|cripta|ceifador|esquelet)/.test(txt)) return "undead";
      if (/\b(demoni|diab|infernal|abissal|chifre|enxofre|caos|satani|inferno)/.test(txt)) return "infernal";
      if (/\b(sol|solar|celest|anjo|sagrad|divin|paladino|radiant|aurora|alba|seraf)/.test(txt)) return "celestial";
      if (/\b(lua|lunar|estrel|astral|cosmic|eclipse|constelac|cometa)/.test(txt)) return "lunar";
      if (/\b(elfo|elfic|druida|feeric|silvestr|florest|vinha|bosque|fada|naturez)/.test(txt)) return "elven";
      if (/\b(anao|ana|runa|runic|forja|bigorna|montanha|martelo de|ferreiro)/.test(txt)) return "dwarven";
      if (/\b(serpent|cobra|vibor|aranha|teia|escorpiao|venen|peconh|assassino)/.test(txt)) return "serpent";
      if (/\b(artific|mecan|engrenag|relogi|vapor|automato|tecn|clockwork|gnom)/.test(txt)) return "artifice";
      if (/\b(mar|marinh|ocean|onda|tritao|kraken|pirat|sereia|naufragi|coral)/.test(txt)) return "aquatic";
      if (/\b(lobo|urso|leao|tigre|aguia|corvo|fera|garra|presa|cacador|barbaro|javali)/.test(txt)) return "beast";
      if (/\b(sombr|ocult|furtiv|ladino|vazio|abism|ilusao|noturn|penumbra)/.test(txt)) return "shadow";
      return "";
    };

    const manualMotif = norm(o.artMotif || it.artMotif || "");
    const motif = (manualMotif && manualMotif !== "auto")
      ? (manualMotif === "none" ? "" : manualMotif)
      : (detectMotif(nameTxt) || detectMotif(descTxt));

    const detectEffect = (txt) => {
      if (!txt) return "";
      if (/\b(fogo|chama|flamej|incendi|brasa|ardent|vulcan|queima|explos)/.test(txt)) return "fire";
      if (/\b(gelo|frio|gelid|glaci|inverno|neve|congel|geada)/.test(txt)) return "frost";
      if (/\b(raio|eletric|relamp|tempest|trovao|trovej|fulgor)/.test(txt)) return "lightning";
      if (/\b(venen|toxin|peconh|acido|corrosiv|vitriol)/.test(txt)) return "poison";
      if (/\b(necrot|morte|drena vida|vampir|espectr|ceif|cadaver)/.test(txt)) return "necrotic";
      if (/\b(radiant|luz solar|sagrad|divin|celest|brilho dourad|purific)/.test(txt)) return "radiant";
      if (/\b(espectral|fantasm|etere|translucid|invisiv|intangi)/.test(txt)) return "spectral";
      if (/\b(amaldicoad|maldic|corrent|aprision)/.test(txt)) return "cursed";
      if (/\b(arcano|magia|runic|energia|psiquic|telepat|portal|encantad)/.test(txt)) return "arcane";
      return "";
    };

    const manualEffect = norm(o.artEffect || it.artEffect || "");
    let effect = (manualEffect && manualEffect !== "auto")
      ? (manualEffect === "none" ? "" : manualEffect)
      : (detectEffect(nameTxt) || detectEffect(descTxt));

    if (!effect && it.cursed) effect = "cursed";
    if (!effect && (it.isMagic || it.magicItemId)) {
      const r = norm(it.rarity || "");
      if (r.includes("raro") || r.includes("lendar") || r.includes("artef")) effect = "arcane";
    }

    const serrated = /\b(serrilhad|dentad|farpad|espinh|lacerant|brutal|cruel)/.test(fullTxt);
    const aged = /\b(enferrujad|antig|quebrad|gast|velh|corroid|ruina|esquecid)/.test(fullTxt);
    const spectral = effect === "spectral" || /\b(espectral|fantasm|etere|invisiv)/.test(fullTxt);
    const cursed = Boolean(it.cursed) || effect === "cursed";
    const twin = /\b(gemea|gemeo|dupla|duplo|par de|pares)\b/.test(nameTxt);
    const isDamascus = /\b(damasco|real|imperial|nobre|obra-prima|excepcional|lendar|artefat|elfic|mithral)/.test(fullTxt);

    return {
      colorHit,
      motif,
      effect,
      serrated,
      aged,
      spectral,
      cursed,
      twin,
      isDamascus,
      sig: `${colorHit ? colorHit.hex : ""}_${motif}_${effect}_${serrated ? 1 : 0}${aged ? 1 : 0}${spectral ? 1 : 0}${cursed ? 1 : 0}${twin ? 1 : 0}`
    };
  }

  function computeItemDna(item, opts) {
    const it = item || {};
    const o = opts || {};
    const def = o.def || {};
    const sem = extractSemanticTraits(it, o);

    const identity = [
      it.magicItemId || it.weaponId || it.armorId || it.shieldId || it.focusId || it.drinkId || it.poisonId || it.toolId || it.instrumentId || it.materialId || it.id || def.id || "",
      norm(it.name || def.name || ""),
      norm(it.orbTier || ""),
      norm(it.orbCategory || ""),
      norm(it.subType || ""),
      norm((it.desc || it.effect || "").slice(0, 60))
    ].filter(Boolean).join("|") || "generic_item";

    const seed = hashFnv1a(identity);
    const rng = makeRng(seed);

    const bubbles = [];
    const bubbleCount = rInt(rng, 2, 5);
    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: (rng() - 0.5) * 22,
        y: 4 + rng() * 18,
        r: 1.4 + rng() * 2.6
      });
    }

    const baseGem = (sem.colorHit && sem.colorHit.hex) || rPick(rng, DNA_GEM_COLORS);
    const baseCloth = (sem.colorHit && sem.colorHit.cloth) || rPick(rng, DNA_CLOTH_COLORS);

    return {
      seed,
      sig: `${seed.toString(36)}_${sem.sig}`,
      sem,
      variant: rInt(rng, 0, 5),
      bladeStyle: sem.serrated ? 5 : rInt(rng, 0, 5),
      guardStyle: sem.motif === "dragon" || sem.motif === "celestial" ? 3 : (sem.motif === "elven" ? 1 : rInt(rng, 0, 5)),
      pommelStyle: rInt(rng, 0, 4),
      emblemType: rInt(rng, 0, 7),
      bottleShape: rInt(rng, 0, 5),
      stopperStyle: rInt(rng, 0, 3),
      liquidLevel: 0.50 + rng() * 0.34,
      gemShape: sem.motif === "dragon" ? 2 : (sem.motif === "lunar" ? 0 : rInt(rng, 0, 4)),
      runeCount: rInt(rng, 2, 5),
      hasFuller: rng() > 0.35,
      hasWrapBands: rng() > 0.38,
      hasLabel: rng() > 0.3,
      hasCornerFlourish: rng() > 0.4,
      bgMotif: rInt(rng, 0, 5),
      tilt: (rng() - 0.5) * 0.13,
      metalTintFactor: (rng() - 0.5) * 0.14,
      wrapColor: rPick(rng, DNA_WRAP_COLORS),
      trimColor: sem.motif === "celestial" ? "#eab308" : (sem.motif === "infernal" || sem.motif === "undead" ? "#6b7280" : rPick(rng, DNA_TRIM_COLORS)),
      gemColor: baseGem,
      clothColor: baseCloth,
      clothAccent: rPick(rng, DNA_TRIM_COLORS),
      woodPal: rPick(rng, DNA_WOOD_PALETTES),
      bubbles
    };
  }

  function resolveMaterialColors(item, relicRec, dna) {
    const matApi = global.GRIMORIO_MATERIAIS || null;
    const matId = (relicRec && Array.isArray(relicRec.materials) && relicRec.materials[0]) ||
      (item && Array.isArray(item.materials) && item.materials[0]) ||
      (item && item.materialId) ||
      null;

    if (matId && matApi) {
      const m = typeof matApi.getById === "function"
        ? matApi.getById(matId)
        : ((matApi.LIST || []).find((x) => x && x.id === matId) || null);
      if (m && m.palette && m.palette.base) {
        return {
          base: m.palette.base,
          light: m.palette.hi || m.palette.light || shadeHex(m.palette.base, 0.36),
          dark: m.palette.lo || m.palette.dark || shadeHex(m.palette.base, -0.40),
          accent: m.palette.accent || "#c6923a",
          tier: m.tier || "C",
          family: m.family || "Metal"
        };
      }
    }

    const sem = dna && dna.sem;
    let baseHex = "#a5b2c2";
    let accentHex = (dna && dna.trimColor) || "#b58328";
    let family = "Metal";

    if (sem && sem.colorHit && sem.colorHit.metal) {
      baseHex = sem.colorHit.metal;
      accentHex = sem.colorHit.hex;
    } else if (sem && sem.aged) {
      baseHex = "#8b6d5c";
    } else if (dna) {
      const steelTones = ["#9aa8b8", "#b0bac6", "#8c99ab", "#a8a49c", "#96a6b8", "#8e96a0"];
      baseHex = steelTones[dna.seed % steelTones.length];
    }

    const shift = dna ? dna.metalTintFactor : 0;
    return {
      base: shift !== 0 ? shadeHex(baseHex, shift * 0.6) : baseHex,
      light: shadeHex(baseHex, 0.40),
      dark: shadeHex(baseHex, -0.42),
      accent: accentHex,
      tier: "C",
      family
    };
  }

  function resolveRarityStyle(item, relicRec) {
    const grau = Number((relicRec && relicRec.grau) || 0);
    if (grau >= 5) return RARITY_STYLES.lendario;
    if (grau >= 4) return RARITY_STYLES.muito_raro;
    if (grau >= 3) return RARITY_STYLES.raro;
    if (grau >= 1) return RARITY_STYLES.incomum;

    const r = norm((item && item.rarity) || "");
    if (r.includes("artef")) return RARITY_STYLES.artefato;
    if (r.includes("lendar")) return RARITY_STYLES.lendario;
    if (r.includes("muito")) return RARITY_STYLES.muito_raro;
    if (r.includes("raro")) return RARITY_STYLES.raro;
    if (r.includes("incomum")) return RARITY_STYLES.incomum;
    if (item && (item.isMagic || item.magicItemId)) return RARITY_STYLES.incomum;
    return RARITY_STYLES.comum;
  }

  function resolveElementStyle(elementName, item, dna) {
    const key = norm(elementName || (item && item.element) || "");
    if (key && ELEMENT_STYLES[key]) return ELEMENT_STYLES[key];
    const eff = dna && dna.sem && dna.sem.effect;
    if (eff === "fire") return ELEMENT_STYLES.fogo;
    if (eff === "frost") return ELEMENT_STYLES.frio;
    if (eff === "lightning") return ELEMENT_STYLES.eletrico;
    if (eff === "poison") return ELEMENT_STYLES.veneno;
    if (eff === "necrotic") return ELEMENT_STYLES.necrotico;
    if (eff === "radiant") return ELEMENT_STYLES.radiante;
    if (eff === "arcane") return ELEMENT_STYLES.psiquico;
    return null;
  }

  function resolvePotionColor(item, dna) {
    if (dna && dna.sem && dna.sem.colorHit) return dna.sem.colorHit.hex;
    const txt = norm(`${(item && item.name) || ""} ${(item && item.desc) || ""}`);
    if (/\b(cura|vida|vital|sangue|hemorrag)\b/.test(txt)) return "#dc2626";
    if (/\b(acido|veneno|antitox|antidoto)\b/.test(txt)) return "#16a34a";
    if (/\b(fogo|alquimic|queim|chama)\b/.test(txt)) return "#ea580c";
    if (/\b(frio|gelo|agua|invisib)\b/.test(txt)) return "#0284c7";
    if (/\b(oleo|linhaca|dourad|ouro|mel)\b/.test(txt)) return "#d97706";
    if (/\b(sombra|necrot|psiquic|arcano)\b/.test(txt)) return "#7c3aed";
    if (/\b(forca|gigante|heroism|coragem)\b/.test(txt)) return "#f97316";
    return (dna && dna.gemColor) || "#3b82f6";
  }

  /* --------------------------------------------------------------------------
     3. RESOLUTOR SEMÂNTICO PROFUNDO (120+ SILHUETAS)
     -------------------------------------------------------------------------- */
  const DRAWERS = {};

  function preferDrawer(key, fallback) {
    return DRAWERS[key] ? key : (DRAWERS[fallback] ? fallback : "lantern_gear");
  }

  function pickDeterministicFromAvailable(keys, seed) {
    const avail = keys.filter((k) => Boolean(DRAWERS[k]));
    if (!avail.length) return "sword";
    return avail[Math.abs(seed) % avail.length];
  }

  function resolveSpriteType(item, defOverride) {
    const it = item || {};
    if (it.artSprite && it.artSprite !== "auto" && DRAWERS[it.artSprite]) return it.artSprite;

    const armApi = global.GRIMORIO_ARMAS || null;
    let def = defOverride || null;
    if (!def && armApi) {
      const refId = it.weaponId || it.armorId || it.shieldId || it.focusId;
      if (refId) {
        def = typeof armApi.resolveItem === "function"
          ? armApi.resolveItem(refId)
          : ((armApi.BY_ID && armApi.BY_ID[refId]) || null);
      }
    }

    const nm = norm(`${it.name || (def && def.name) || ""} ${it.enName || ""}`);
    const descN = norm(`${it.desc || it.effect || (def && def.desc) || ""}`);
    const grp = norm((def && def.group) || it.shopGroup || "");
    const cat = norm(it.category || (def && def.itemKind) || "");
    const sub = norm(`${it.subType || ""} ${it.itemType || ""}`);
    const st = norm(it.spriteType || (def && def.spriteType) || "");
    const tid = norm(it.toolId || it.instrumentId || "");
    const seed = hashFnv1a(`${it.id || ""}|${nm}|${sub}`);

    if (tid === "suplementos_detonacao" || nm.includes("detonac")) return "kit_detonacao";
    if (tid === "kit_herbalismo" || nm.includes("herbalism")) return "kit_herbalismo";
    if (tid === "kit_venenos" || nm.includes("kit de veneno") || nm.includes("envenenamento")) return "kit_venenos";
    if (tid === "suprimentos_alquimista" || nm.includes("kit de alquim") || nm.includes("suprimentos de alquim")) return "kit_alquimia";
    if (tid === "ferramentas_ferreiro" || nm.includes("ferramentas de ferreiro")) return "kit_forja";
    if (tid === "utensilios_cozinheiro" || nm.includes("utensilios de cozin")) return "kit_cozinha";
    if (tid === "suprimentos_cervejeiro" || nm.includes("cervejeiro")) return "kit_cervejeiro";
    if (tid === "ferramentas_funileiro" || nm.includes("funileiro")) return "kit_funileiro";
    if (tid === "ferramentas_ladrao" || nm.includes("ferramentas de ladrao")) return "kit_ladrao";
    if (/\b(harpa|lira|harp|lyre)\b/.test(nm)) return preferDrawer("harp_lyre", "inst_string");
    if (/\b(chifre|corneta|trombeta|trompa|horn|trumpet)\b/.test(nm)) return preferDrawer("horn_trumpet", "inst_wind");
    if (tid.startsWith("inst_") || sub.includes("instrument") || /\b(alaude|viola|dulcimer|bandolim|lute)\b/.test(nm)) return "inst_string";
    if (/\b(flauta|gaita|charamela|apito|flute|pipes)\b/.test(nm)) return "inst_wind";
    if (/\b(tambor|pandeiro|gong|drum)\b/.test(nm)) return "inst_drum";
    if (cat === "tool" || tid || nm.includes("ferramentas de ") || nm.includes("suprimentos de ") || nm.includes("kit de ")) return "tool_generic";

    if (sub.includes("essence_orb") || sub === "orb" || it.orbTier || nm.includes("orbe de essencia")) return "orb_essence";
    if (sub.includes("herb") || nm.startsWith("ramo ")) return "herb_branch";
    if (sub.includes("raw_material") || sub.includes("poison_ingredient") || sub.includes("creature_extract") || cat === "material") return "raw_material";

    if (/\b(pena de escrita|pena e tinteiro|tinteiro|caneta|caligraf|quill|ink)\b/.test(nm)) return preferDrawer("quill_ink", "scroll");
    if (/\b(pena|pluma|asa|feather|wing)\b/.test(nm) && !/\b(armadura|capa|manto|botas|elmo)\b/.test(nm)) return preferDrawer("feather_plume", "scroll");
    if (/\b(luneta|telescop|spyglass)\b/.test(nm)) return preferDrawer("spyglass", "lantern_gear");
    if (/\b(lupa|lente de aumento|magnifying)\b/.test(nm)) return preferDrawer("magnifying_glass", "helmet");
    if (/\b(bussola|astrolabio|sextante|compass)\b/.test(nm)) return preferDrawer("compass", "chalice");
    if (/\b(ampulheta|relogio de areia|hourglass)\b/.test(nm)) return preferDrawer("hourglass", "chalice");
    if (/\b(balanca|abaco|pesos|scale|abacus)\b/.test(nm)) return preferDrawer("scales_balance", "chalice");
    if (/\b(espelho|mirror)\b/.test(nm)) return preferDrawer("mirror_hand", "chalice");
    if (/\b(sino|sineta|carrilhao|bell|chime)\b/.test(nm)) return preferDrawer("bell_chime", "chalice");
    if (/\b(barraca|tenda|pavilhao|tent)\b/.test(nm)) return preferDrawer("tent_camp", "container_pack");
    if (/\b(saco de dormir|cobertor|manta|colchonete|bedroll|blanket)\b/.test(nm)) return preferDrawer("bedroll_blanket", "container_pack");
    if (/\b(pederneira|caixa de fogo|isqueiro|fogueira|tinderbox|flint)\b/.test(nm)) return preferDrawer("tinderbox_flint", "torch");
    if (/\b(pe-de-cabra|pe de cabra|alavanca|crowbar)\b/.test(nm)) return preferDrawer("crowbar", "tool_generic");
    if (/\b(pa\b|picareta|enxada|shovel|miner)\b/.test(nm)) return preferDrawer("shovel_pick", "hammer");
    if (/\b(arpeu|gancho de escalada|grappling)\b/.test(nm)) return preferDrawer("grappling_hook", "rope");
    if (/\b(algema|grilhao|corrente|manacles|chain|shackle)\b/.test(nm) && !/\b(cota|malha|mangual)\b/.test(nm)) return preferDrawer("manacles_chain", "rope");
    if (/\b(vela|velas|candelabro|castical|candle)\b/.test(nm)) return preferDrawer("candle_candelabra", "torch");
    if (/\b(cantil|odre|waterskin|canteen)\b/.test(nm)) return preferDrawer("waterskin_canteen", "container_pack");
    if (/\b(jarro|jarra|anfora|pote|frasco de barro|vaso|urna|jug|pitcher|amphora|bottle)\b/.test(nm) && !/\b(pocao|veneno)\b/.test(nm)) return preferDrawer("jug_amphora", "potion");
    if (/\b(cadeado|fechadura|lock|padlock)\b/.test(nm)) return preferDrawer("lock_padlock", "key");
    if (/\b(piton|estrepe|prego|cravo|espinho de ferro|caltrop|piton|spike)\b/.test(nm)) return preferDrawer("piton_caltrops", "ammo_firearm");

    if (/\b(cranio|caveira|skull)\b/.test(nm)) return preferDrawer("skull_relic", "chalice");
    if (/\b(estatueta|idolo|totem|efigie|boneco|statuette|idol)\b/.test(nm)) return preferDrawer("idol_statuette", "chalice");
    if (/\b(figurinha|estatueta maravilhosa|figurine)\b/.test(nm)) return preferDrawer("figurine_wondrous", "chalice");
    if (/\b(baralho|cartas|taro|dados|jogo de|deck|cards|dice)\b/.test(nm)) return preferDrawer("dice_cards", "scroll");
    if (/\b(algibeira|bolsa de moedas|saco de ouro|pouch|coin)\b/.test(nm)) return preferDrawer("coin_pouch", "container_pack");
    if (/\b(bolsa de carga|mochila de|saco sem fundo|alforje|bag of holding|haversack|handy)\b/.test(nm)) return preferDrawer("bag_holding", "container_pack");
    if (/\b(olho|visao|orbe ocular|eye)\b/.test(nm) && !/\b(pocao|anel|espada|cajado)\b/.test(nm)) return preferDrawer("mystic_eye", "focus_orb");
    if (/\b(coracao|filacteria|heart|phylactery)\b/.test(nm)) return preferDrawer("dark_heart", "gemstone");
    if (/\b(tapete|carpete|carpet|rug)\b/.test(nm)) return preferDrawer("carpet_rug", "clothing");
    if (/\b(vassoura|broom)\b/.test(nm)) return preferDrawer("broom_flying", "focus_staff");
    if (/\b(ferradura|sela|estribos|horseshoe|saddle)\b/.test(nm)) return preferDrawer("horseshoe_saddle", "belt");
    if (/\b(barco|bote|navio|vela de barco|boat|ship)\b/.test(nm)) return preferDrawer("boat_folding", "chest");
    if (/\b(lanterna furta-fogo|lanterna focal|lanterna de|bullseye|lantern)\b/.test(nm)) return preferDrawer("lantern_bullseye", "lantern_gear");
    if (/\b(incensario|turibulo|braseiro|tigela de|censer|brazier|bowl)\b/.test(nm)) return preferDrawer("censer_incense", "chalice");
    if (/\b(aglomerado|cristais|drusa|pedra ioun|ioun|prisma|crystal)\b/.test(nm) && !/\b(bola de cristal)\b/.test(nm)) return preferDrawer("crystal_cluster", "gemstone");
    if (/\b(simbolo sagrado|reliquia sagrada|cruz|relicario|holy symbol|reliquary)\b/.test(nm)) return preferDrawer("holy_symbol", "focus_amulet");
    if (/\b(decanter|garrafa interminavel|frasco eterno|eversmoking|decanter)\b/.test(nm)) return preferDrawer("elixir_decanter", "potion");

    if (cat === "bomb" || sub.includes("bomba") || /\b(bomba|bombinha|granada|mina|dinamite)\b/.test(nm)) return "bomb";
    if (sub.includes("powder") || it.powderId || /\b(polvora|polvorinho)\b/.test(nm)) return "powder_horn";
    if (/\b(aljava|estojo de virotes|quiver)\b/.test(nm)) return preferDrawer("quiver_case", "ammo_arrow");
    if (sub.includes("ammo_firearm") || /\b(bala|chumbo|cartucho|projetil|projeteis)\b/.test(nm)) return "ammo_firearm";
    if (cat === "ammo" || it.ammoTypeId || /\b(flecha|virote|dardo|pedra de funda|municao|arrow|bolt)\b/.test(nm)) return "ammo_arrow";

    if (sub.includes("poison_dose") || it.poisonId || /\b(veneno|toxina|peconha|poison)\b/.test(nm)) return "poison_vial";
    if (sub.includes("alcoholic_drink") || it.drinkId || /\b(cerveja|vinho|hidromel|rum|aguardente|licor|cidra|whisky|saque|conhaque|champanhe|absinto|gim|vodca|tequila|destilado|grogu)\b/.test(nm)) return "drink_mug";
    if (sub.includes("meal") || sub.includes("snack") || /\b(refeicao|petisco|racao|racoes|banquete|pao|queijo|carne|torta|sopa|ensopado|bolo|rations)\b/.test(nm)) return "food_meal";
    if (cat === "consumable" || sub.includes("pocao") || sub.includes("elixir") || sub.includes("oleo") || sub.includes("balsamo") || /\b(pocao|elixir|balsamo|antitoxina|antidoto|acido|agua benta|oleo|fogo alquimico|perfume|unguento|pomada|tonico|soro|frasco|potion|oil|philter)\b/.test(nm)) return "potion";

    if (/\b(canhao de mao|canhao portatil|canhao|hand cannon|cannon)\b/.test(nm)) return preferDrawer("hand_cannon", "blunderbuss");
    if (/\b(revolver|pimenteira|pepperbox|tambor)\b/.test(nm)) return preferDrawer("revolver_pepbox", "pistol");
    if (grp === "fogo" || /\b(pistola|garrucha|derringer|pistol)\b/.test(nm) || st.includes("pistol")) return "pistol";
    if (/\b(bacamarte|escopeta|espingarda|trabuco|blunderbuss|shotgun)\b/.test(nm) || st.includes("blunderbuss")) return "blunderbuss";
    if (/\b(mosquete|arcabuz|rifle|carabina|fuzil|musket)\b/.test(nm) || st.includes("musket") || st.includes("rifle")) return "musket";

    if (it.shieldId || cat === "shield" || grp === "escudos" || sub.includes("escudo") || /\b(escudo|broquel|egide|paves|shield|buckler)\b/.test(nm)) {
      if (/\b(paves|muralha|barreira|pavise)\b/.test(nm)) return preferDrawer("tower_pavise", "shield_tower");
      if (/\b(torre|tower)\b/.test(nm)) return "shield_tower";
      if (/\b(broquel|espinh|crav|buckler|spiked)\b/.test(nm)) return preferDrawer("buckler_spiked", "shield_round");
      if (/\b(redondo|targe|round)\b/.test(nm)) return "shield_round";
      if (/^escudo(\s|\+|$)/.test(nm) && !/\b(heraldic|gota)\b/.test(nm)) {
        return pickDeterministicFromAvailable(["shield_kite", "shield_round", "shield_tower", "buckler_spiked", "tower_pavise"], seed);
      }
      return "shield_kite";
    }
    if (/\b(ombreira|bracadeira|bracadeiras|bracelete|pauldron|bracer)\b/.test(nm)) return preferDrawer("pauldron_bracer", "gloves");
    if (/\b(greva|grevas|perneira|sabatona|greaves)\b/.test(nm)) return preferDrawer("greaves_sabaton", "boots");
    if (it.armorId || cat === "armor" || grp === "armaduras" || sub.includes("armadura") || /\b(armadura|cota|peitoral|gibao|loriga|brunea|couraca|placas|tala|arnes|armor|mail|plate)\b/.test(nm)) {
      if (nm.includes("peca de armadura")) return "armor_piece";
      const aCat = norm((def && def.armorCategory) || it.armorCategory || "");
      if (aCat.includes("pesad") || /\b(placa|tala|arnes|plate|splint)\b/.test(nm)) return "armor_heavy";
      if (aCat.includes("medi") || /\b(malha|escama|gibao|peitoral|chain|scale|breastplate)\b/.test(nm)) return "armor_medium";
      if (aCat.includes("lev") || /\b(couro|acolchoad|batid|leather|padded)\b/.test(nm)) return "armor_light";
      return pickDeterministicFromAvailable(["armor_heavy", "armor_medium", "armor_light"], seed);
    }

    if (/\b(coroa|diadema|tiara|circulo|grinalda|crown|circlet|diadem)\b/.test(nm)) return "crown";
    if (/\b(mascara|viseira|venda|mask|visor)\b/.test(nm)) return preferDrawer("mask_visor", "helmet");
    if (/\b(capuz|cowl|hood)\b/.test(nm)) return preferDrawer("hood_cowl", "helmet");
    if (/\b(elmo|capacete|chapeu|oculos|lente|monoculo|helm|hat|goggles)\b/.test(nm)) return "helmet";
    if (/\b(robe de arquimago|robe|manto arcano|tunica|vestimenta|veste|traje)\b/.test(nm) && !/\b(capa)\b/.test(nm)) return preferDrawer("robe_archmage", "clothing");
    if (/\b(capa|manto|xale|pala|sobretudo|cloak|mantle|cape)\b/.test(nm)) return "cloak";
    if (/\b(bota|botas|sandalia|sapato|chinelo|boots|slippers)\b/.test(nm)) return "boots";
    if (/\b(luva|luvas|manopla|manoplas|pulseira|gloves|gauntlets)\b/.test(nm)) return "gloves";
    if (/\b(cinto|cinturao|faixa|fivela|belt|girdle|sash)\b/.test(nm)) return "belt";
    if (/\b(anel|alianca|sinete|ring)\b/.test(nm) || sub.includes("anel")) return "ring";
    if (/\b(amuleto|colar|medalhao|talisma|pingente|broche|camafeu|escapulario|periapt|amulet|necklace|medallion|brooch)\b/.test(nm) || st.includes("amulet")) return "focus_amulet";
    if (sub.includes("gema") || /\b(gema|diamante|rubi|esmeralda|safira|ametista|opala|topazio|jade|perola|onix|quartzo|pedra|gem|diamond|ruby|emerald|sapphire|pearl)\b/.test(nm)) return "gemstone";
    if (sub.includes("obra de arte") || /\b(calice|taca|copa|chalice|goblet|cup)\b/.test(nm)) return "chalice";
    if (/\b(grimorio|livro|tomo|diario|caderno|manual|tratado|codice|enciclopedia|book|tome|manual|libram)\b/.test(nm)) return "book";
    if (/\b(pergaminho|mapa|carta|bilhete|contrato|escritura|formula|planta|receita|scroll|map)\b/.test(nm) || sub.includes("pergaminho")) return "scroll";
    if (it.focusId || cat === "focus" || grp === "focos" || sub.includes("foco") || sub.includes("varinha") || sub.includes("cajado") || sub.includes("bastao")) {
      if (/\b(varinha|bastao|cetro|wand|rod|scepter)\b/.test(nm) || sub.includes("varinha") || sub.includes("bastao") || st.includes("wand")) return "focus_wand";
      if (/\b(orbe|esfera|globo|bola de cristal|orb|sphere)\b/.test(nm) || st.includes("orb")) return "focus_orb";
      if (/\b(cajado|staff)\b/.test(nm) || sub.includes("cajado")) return "focus_staff";
      return pickDeterministicFromAvailable(["focus_staff", "focus_wand", "focus_orb", "focus_amulet", "crystal_cluster"], seed);
    }
    if (cat === "clothing" || /\b(avental|roupa|camisa|mortalha|vestes|clothes)\b/.test(nm)) return "clothing";

    if (/\b(katana|odachi|nodachi|wakizashi|tachi)\b/.test(nm)) return preferDrawer("katana_odachi", "sword_curved");
    if (/\b(machado grande|machado duplo|machado de batalha duplo|labrys|greataxe)\b/.test(nm)) return preferDrawer("greataxe_double", "axe");
    if (/\b(picareta de guerra|war pick|bico de corvo)\b/.test(nm)) return preferDrawer("war_pick", "hammer");
    if (/\b(estrela-d'alva|estrela d'alva|morningstar|estrela da manha)\b/.test(nm)) return preferDrawer("morningstar", "mace");
    if (/\b(tridente|trident)\b/.test(nm)) return preferDrawer("trident", "spear");
    if (/\b(rede|boleadeira|bolas|net)\b/.test(nm)) return preferDrawer("net_bolas", "rope");
    if (/\b(chakram|shuriken|estrela ninja|disco cortante)\b/.test(nm)) return preferDrawer("chakram_shuriken", "dagger");
    if (/\b(kunai|sai|tanto|adaga de arremesso)\b/.test(nm)) return preferDrawer("kunai_sai", "dagger");
    if (/\b(zarabatana|blowgun)\b/.test(nm)) return preferDrawer("blowgun", "sling");
    if (/\b(bumerangue|boomerang)\b/.test(nm)) return preferDrawer("boomerang_dart", "dagger");

    if (/\b(besta|crossbow)\b/.test(nm) || st.includes("crossbow")) return "crossbow";
    if (/\b(arco|bow)\b/.test(nm) || st.includes("bow")) return "bow";
    if (/\b(funda|estilingue|sling)\b/.test(nm)) return "sling";
    if (/\b(rapieira|florete|estoque|agulha|rapier)\b/.test(nm) || st.includes("rapier") || st.includes("needle")) return "rapier";
    if (/\b(adaga|punhal|faca|stiletto|kukri|canivete|kris|dagger|knife)\b/.test(nm) || st.includes("dagger")) return "dagger";
    if (/\b(alabarda|glaive|naginata|bisarma|partazana|guisarme|halberd)\b/.test(nm)) return "halberd";
    if (/\b(machad|machadinha|tomahawk|francisca|axe)\b/.test(nm) || st.includes("axe")) return "axe";
    if (/\b(maca|clava|porrete|tacape|cacetete|mace|club)\b/.test(nm) || st.includes("mace")) return "mace";
    if (/\b(martelo|malho|marreta|hammer|maul)\b/.test(nm) || st.includes("hammer")) return "hammer";
    if (/\b(foice|gadanha|kama|scythe|sickle)\b/.test(nm) || st.includes("scythe")) return "scythe";
    if (/\b(chicote|latego|kusarigama|whip)\b/.test(nm) || st.includes("whip")) return "whip";
    if (/\b(mangual|bola com corrente|flail)\b/.test(nm) || st.includes("flail")) return "flail";
    if (/\b(soqueira|garra|cestus|katar|manopla de combate|claw)\b/.test(nm) || st.includes("fist")) return "fist";
    if (/\b(lanca|pique|azagaia|arpao|bordao|spear|pike|lance|javelin|quarterstaff)\b/.test(nm) || grp === "haste" || st.includes("spear")) return "spear";
    if (/\b(cimitarra|sabre|falchion|khopesh|alfanje|cutelo|machete|scimitar|saber)\b/.test(nm)) return "sword_curved";
    if (/\b(montante|claymore|zweihander|espada grande|espada colossal|espadona|greatsword)\b/.test(nm) || grp === "colossais") return "sword_great";
    if (/\b(espada|lamina|gladio|sword|blade)\b/.test(nm) || st.includes("sword")) return "sword";

    if (it.weaponId || cat === "weapon" || grp === "espadas" || grp === "sutis" || sub.includes("arma") || /\b(arma|weapon)\b/.test(nm)) {
      if (/\b(distancia|arco|flecha|dispar|tiro)\b/.test(descN)) {
        return pickDeterministicFromAvailable(["bow", "crossbow", "pistol", "musket"], seed);
      }
      if (/\b(concuss|esmaga|contund)\b/.test(descN)) {
        return pickDeterministicFromAvailable(["hammer", "mace", "morningstar", "flail"], seed);
      }
      if (/\b(perfurant|estocad|arremess)\b/.test(descN)) {
        return pickDeterministicFromAvailable(["rapier", "spear", "trident", "dagger", "war_pick"], seed);
      }
      return pickDeterministicFromAvailable([
        "sword", "sword_curved", "sword_great", "axe", "greataxe_double",
        "hammer", "mace", "morningstar", "spear", "halberd", "dagger", "rapier", "katana_odachi"
      ], seed);
    }

    if (/\b(bau|cofre|caixa|arca|chest|box)\b/.test(nm)) return "chest";
    if (/\b(chave|key)\b/.test(nm)) return "key";
    if (/\b(corda|rope)\b/.test(nm)) return "rope";
    if (/\b(tocha|lamparina|torch)\b/.test(nm)) return "torch";
    if (/\b(mochila|bolsa|saco|pacote|pack|bag|sack)\b/.test(nm)) return "container_pack";
    if (/\b(lanterna|lampada|lampiao|lamp)\b/.test(nm)) return "lantern_gear";
    if (/\b(varinha|cetro|bastao)\b/.test(nm)) return "focus_wand";
    if (/\b(cajado)\b/.test(nm)) return "focus_staff";

    if (it.isMagic || it.magicItemId || sub.includes("maravilhoso") || sub.includes("magico") || sub.includes("reliquia")) {
      return pickDeterministicFromAvailable([
        "focus_amulet", "ring", "gemstone", "chalice", "focus_orb",
        "skull_relic", "idol_statuette", "mystic_eye", "censer_incense",
        "crystal_cluster", "figurine_wondrous", "hourglass", "compass", "holy_symbol"
      ], seed);
    }

    return pickDeterministicFromAvailable([
      "container_pack", "lantern_gear", "chest", "scroll", "jug_amphora", "compass", "bell_chime"
    ], seed);
  }

  /* --------------------------------------------------------------------------
     4. AUXILIARES DE PINTURA, TEXTURAS REAIS, MOTIVOS & EFEITOS VISUAIS
     -------------------------------------------------------------------------- */
  function rrPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 4, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function inkStroke(ctx, lineW) {
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = lineW || 2.1;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function makeMetalGrad(ctx, x0, y0, x1, y1, mat) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, mat.light);
    g.addColorStop(0.38, mat.base);
    g.addColorStop(0.72, shadeHex(mat.base, -0.18));
    g.addColorStop(1, mat.dark);
    return g;
  }

  function makeWoodGrad(ctx, x0, y0, x1, y1, dna) {
    const pal = (dna && dna.woodPal) || DNA_WOOD_PALETTES[0];
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, pal[0]);
    g.addColorStop(0.5, pal[1]);
    g.addColorStop(1, pal[2]);
    return g;
  }

  function drawDamascusOverlay(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 0.85;
    for (let yy = y; yy < y + h; yy += 6) {
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.bezierCurveTo(x + w * 0.33, yy - 2.5, x + w * 0.66, yy + 2.5, x + w, yy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAgedCracks(ctx, cx, cy, seed) {
    const rng = makeRng((seed ^ 0x51a7) >>> 0);
    ctx.save();
    ctx.strokeStyle = "rgba(58, 32, 16, 0.55)";
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 3; i++) {
      const sx = cx + (rng() - 0.5) * 14;
      const sy = cy + (rng() - 0.5) * 28;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (rng() - 0.5) * 9, sy + (rng() - 0.5) * 9);
      ctx.lineTo(sx + (rng() - 0.5) * 12, sy + (rng() - 0.5) * 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGem(ctx, x, y, r, shape, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    if (shape === 0) {
      ctx.arc(0, 0, r, 0, Math.PI * 2);
    } else if (shape === 1) {
      ctx.moveTo(0, -r * 1.25); ctx.lineTo(r * 0.95, 0); ctx.lineTo(0, r * 1.25); ctx.lineTo(-r * 0.95, 0); ctx.closePath();
    } else if (shape === 2) {
      ctx.moveTo(0, -r * 1.3); ctx.quadraticCurveTo(r * 1.05, r * 0.2, 0, r * 1.05); ctx.quadraticCurveTo(-r * 1.05, r * 0.2, 0, -r * 1.3); ctx.closePath();
    } else if (shape === 3) {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
    } else {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? r * 1.2 : r * 0.55;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
    }
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.2);
    g.addColorStop(0, shadeHex(color, 0.58));
    g.addColorStop(0.55, color);
    g.addColorStop(1, shadeHex(color, -0.44));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 1.4);
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.28, Math.max(1.1, r * 0.22), 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.fill();
    ctx.restore();
  }

  function drawEmblem(ctx, x, y, size, emblemType, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.5, size * 0.16);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (emblemType === 0) {
      ctx.beginPath(); ctx.moveTo(0, -size); ctx.lineTo(0, size); ctx.moveTo(-size * 0.78, -size * 0.18); ctx.lineTo(size * 0.78, -size * 0.18); ctx.stroke();
    } else if (emblemType === 1) {
      ctx.beginPath();
      ctx.moveTo(-size * 0.8, size * 0.1); ctx.lineTo(0, -size * 0.75); ctx.lineTo(size * 0.8, size * 0.1);
      ctx.moveTo(-size * 0.65, size * 0.7); ctx.lineTo(0, 0); ctx.lineTo(size * 0.65, size * 0.7);
      ctx.stroke();
    } else if (emblemType === 2) {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? size : size * 0.34;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
    } else if (emblemType === 3) {
      ctx.beginPath(); ctx.arc(0, 0, size * 0.85, 0.35 * Math.PI, 1.65 * Math.PI);
      ctx.quadraticCurveTo(-size * 0.2, 0, Math.cos(0.35 * Math.PI) * size * 0.85, Math.sin(0.35 * Math.PI) * size * 0.85);
      ctx.closePath(); ctx.fill();
    } else if (emblemType === 4) {
      ctx.beginPath(); ctx.arc(0, 0, size * 0.45, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * size * 0.6, Math.sin(a) * size * 0.6); ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size); ctx.stroke();
      }
    } else if (emblemType === 5) {
      ctx.beginPath();
      ctx.moveTo(0, -size); ctx.lineTo(0, size);
      ctx.moveTo(0, -size * 0.55); ctx.lineTo(size * 0.65, -size * 0.1); ctx.lineTo(0, size * 0.35);
      ctx.moveTo(0, -size * 0.15); ctx.lineTo(-size * 0.55, size * 0.35);
      ctx.stroke();
    } else if (emblemType === 6) {
      ctx.beginPath(); ctx.moveTo(0, -size); ctx.lineTo(size * 0.72, 0); ctx.lineTo(0, size); ctx.lineTo(-size * 0.72, 0); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, size); ctx.lineTo(0, -size);
      ctx.moveTo(-size * 0.65, -size * 0.3); ctx.quadraticCurveTo(-size * 0.4, size * 0.3, 0, size * 0.2);
      ctx.moveTo(size * 0.65, -size * 0.3); ctx.quadraticCurveTo(size * 0.4, size * 0.3, 0, size * 0.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSemanticBackMotif(ctx, motif, dna, elem, darkBg) {
    if (!motif) return;
    const accent = (elem && elem.main) || dna.gemColor || "#b58328";
    const hi = (elem && elem.light) || shadeHex(accent, 0.45);
    ctx.save();
    ctx.translate(64, 64);

    if (motif === "celestial") {
      ctx.strokeStyle = "#f59e0b";
      ctx.globalAlpha = darkBg ? 0.52 : 0.36;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const r2 = i % 2 === 0 ? 52 : 44;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 32, Math.sin(a) * 32); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
      }
    } else if (motif === "dragon") {
      ctx.fillStyle = accent;
      ctx.globalAlpha = darkBg ? 0.26 : 0.16;
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(0, 6);
        ctx.quadraticCurveTo(dir * 24, -26, dir * 48, -32);
        ctx.quadraticCurveTo(dir * 42, -8, dir * 46, 8);
        ctx.quadraticCurveTo(dir * 26, 2, dir * 32, 20);
        ctx.quadraticCurveTo(dir * 16, 12, 0, 18);
        ctx.closePath();
        ctx.fill();
      });
    } else if (motif === "lunar") {
      ctx.fillStyle = darkBg ? "#e0e7ff" : "#4338ca";
      ctx.globalAlpha = darkBg ? 0.34 : 0.22;
      ctx.beginPath(); ctx.arc(-28, -28, 13, 0.25 * Math.PI, 1.75 * Math.PI);
      ctx.quadraticCurveTo(-34, -28, -28 + Math.cos(0.25 * Math.PI) * 13, -28 + Math.sin(0.25 * Math.PI) * 13);
      ctx.closePath(); ctx.fill();
      const stars = [[26, -34], [38, -18], [28, -4], [40, 16]];
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1;
      ctx.beginPath();
      stars.forEach(([sx, sy], i) => { if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
      ctx.stroke();
      stars.forEach(([sx, sy]) => { ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill(); });
    } else if (motif === "elven") {
      ctx.strokeStyle = "#2f855a";
      ctx.fillStyle = "#22c55e";
      ctx.globalAlpha = darkBg ? 0.48 : 0.34;
      ctx.lineWidth = 1.8;
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * -46, 44);
        ctx.bezierCurveTo(dir * -42, 10, dir * -22, -26, dir * 12, -46);
        ctx.stroke();
        [[-36, 18], [-28, -8], [-12, -32]].forEach(([lx, ly]) => {
          ctx.beginPath(); ctx.ellipse(dir * lx, ly, 3.5, 6.5, dir * 0.6, 0, Math.PI * 2); ctx.fill();
        });
      });
    } else if (motif === "undead") {
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 48);
      g.addColorStop(0, "rgba(126,34,206,0.28)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = darkBg ? "#e2e8f0" : "#475569";
      ctx.beginPath(); ctx.arc(34, -34, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(30, -28, 8, 4);
      ctx.fillStyle = "#120b09";
      ctx.fillRect(31, -36, 2.2, 2.2); ctx.fillRect(35, -36, 2.2, 2.2);
    } else if (motif === "infernal") {
      ctx.fillStyle = "#991b1b";
      ctx.globalAlpha = darkBg ? 0.42 : 0.25;
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -24);
        ctx.quadraticCurveTo(dir * 42, -28, dir * 44, -48);
        ctx.quadraticCurveTo(dir * 32, -36, dir * 14, -32);
        ctx.closePath(); ctx.fill();
      });
    } else if (motif === "dwarven") {
      ctx.strokeStyle = "#b58328";
      ctx.globalAlpha = darkBg ? 0.45 : 0.30;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        if (i === 0) ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44);
        else ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44);
      }
      ctx.closePath(); ctx.stroke();
    } else if (motif === "serpent") {
      ctx.strokeStyle = darkBg ? "rgba(226,232,240,0.28)" : "rgba(55,65,81,0.24)";
      ctx.lineWidth = 1.1;
      for (let i = 0; i <= 4; i++) {
        const a = Math.PI / 2 + (i * Math.PI) / 8;
        ctx.beginPath(); ctx.moveTo(52, -52); ctx.lineTo(52 + Math.cos(a) * 44, -52 + Math.sin(a) * 44); ctx.stroke();
      }
      [14, 26, 38].forEach((rad) => {
        ctx.beginPath(); ctx.arc(52, -52, rad, Math.PI * 0.5, Math.PI); ctx.stroke();
      });
    } else if (motif === "artifice") {
      ctx.strokeStyle = "#b45309";
      ctx.globalAlpha = darkBg ? 0.35 : 0.22;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 20; i++) {
        const a = (i * Math.PI) / 10;
        const r = i % 2 === 0 ? 44 : 38;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.stroke();
    } else if (motif === "aquatic") {
      ctx.strokeStyle = "#0284c7";
      ctx.globalAlpha = darkBg ? 0.45 : 0.30;
      ctx.lineWidth = 2;
      [34, 42].forEach((wy) => {
        ctx.beginPath();
        for (let wx = -46; wx <= 46; wx += 18) {
          ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 9, wy - 6, wx + 18, wy);
        }
        ctx.stroke();
      });
    } else if (motif === "beast") {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = darkBg ? 0.32 : 0.22;
      ctx.lineWidth = 3; ctx.lineCap = "round";
      [-14, 0, 14].forEach((off) => {
        ctx.beginPath();
        ctx.moveTo(-34 + off, -38 + off * 0.4);
        ctx.quadraticCurveTo(off, 0, 34 + off * 0.7, 38 + off * 0.4);
        ctx.stroke();
      });
    } else if (motif === "shadow") {
      ctx.strokeStyle = hi;
      ctx.globalAlpha = darkBg ? 0.28 : 0.18;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let t = 0; t < 36; t++) {
        const a = t * 0.35;
        const r = 10 + t * 1.1;
        if (t === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawSemanticFrontEffect(ctx, effect, dna) {
    if (!effect) return;
    const rng = makeRng((dna.seed ^ 0x9e37) >>> 0);
    ctx.save();

    if (effect === "fire") {
      for (let i = 0; i < 6; i++) {
        const fx = 28 + rng() * 72;
        const fy = 28 + rng() * 68;
        const fr = 4 + rng() * 5;
        ctx.beginPath();
        ctx.moveTo(fx, fy - fr * 1.8);
        ctx.quadraticCurveTo(fx + fr, fy, fx, fy + fr);
        ctx.quadraticCurveTo(fx - fr, fy, fx, fy - fr * 1.8);
        ctx.fillStyle = i % 2 === 0 ? "rgba(234,88,12,0.72)" : "rgba(253,224,71,0.82)";
        ctx.fill();
      }
    } else if (effect === "frost") {
      for (let i = 0; i < 5; i++) {
        const gx = 24 + rng() * 80;
        const gy = 24 + rng() * 80;
        const r = 4 + rng() * 4;
        ctx.strokeStyle = "rgba(186,230,253,0.9)";
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(gx - Math.cos(a) * r, gy - Math.sin(a) * r);
          ctx.lineTo(gx + Math.cos(a) * r, gy + Math.sin(a) * r);
          ctx.stroke();
        }
      }
    } else if (effect === "lightning") {
      ctx.strokeStyle = "#fef08a";
      ctx.shadowColor = "#eab308";
      ctx.shadowBlur = 6;
      ctx.lineWidth = 1.8;
      for (let b = 0; b < 2; b++) {
        let lx = 26 + b * 24;
        let ly = 24 + b * 14;
        ctx.beginPath(); ctx.moveTo(lx, ly);
        for (let s = 0; s < 5; s++) {
          lx += 8 + rng() * 10;
          ly += (rng() - 0.35) * 18;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
      }
    } else if (effect === "poison") {
      for (let i = 0; i < 5; i++) {
        const px = 28 + rng() * 72;
        const py = 36 + rng() * 68;
        const pr = 2.6 + rng() * 2.4;
        ctx.beginPath();
        ctx.moveTo(px, py - pr * 1.9);
        ctx.quadraticCurveTo(px + pr, py + pr * 0.4, px, py + pr);
        ctx.quadraticCurveTo(px - pr, py + pr * 0.4, px, py - pr * 1.9);
        ctx.fillStyle = "rgba(34,197,94,0.85)";
        ctx.fill();
        ctx.strokeStyle = "#14532d"; ctx.lineWidth = 0.9; ctx.stroke();
      }
    } else if (effect === "necrotic") {
      for (let i = 0; i < 4; i++) {
        const nx = 30 + rng() * 68;
        const ny = 30 + rng() * 68;
        ctx.strokeStyle = "rgba(168,85,247,0.75)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(nx, ny, 6 + rng() * 6, rng() * 3, rng() * 3 + 2.4);
        ctx.stroke();
      }
    } else if (effect === "radiant" || effect === "arcane") {
      const col = effect === "radiant" ? "#fef08a" : "#e9d5ff";
      const glow = effect === "radiant" ? "#f59e0b" : "#9333ea";
      ctx.shadowColor = glow;
      ctx.shadowBlur = 5;
      ctx.fillStyle = col;
      for (let i = 0; i < 5; i++) {
        const sx = 22 + rng() * 84;
        const sy = 22 + rng() * 84;
        const r = 3 + rng() * 3.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy - r * 1.8); ctx.lineTo(sx + r * 0.5, sy - r * 0.5);
        ctx.lineTo(sx + r * 1.8, sy); ctx.lineTo(sx + r * 0.5, sy + r * 0.5);
        ctx.lineTo(sx, sy + r * 1.8); ctx.lineTo(sx - r * 0.5, sy + r * 0.5);
        ctx.lineTo(sx - r * 1.8, sy); ctx.lineTo(sx - r * 0.5, sy - r * 0.5);
        ctx.closePath(); ctx.fill();
      }
    } else if (effect === "cursed") {
      ctx.strokeStyle = "#991b1b";
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(22 + i * 7, 102 - i * 5, 5.5, 3, -0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(185,28,28,0.65)";
      ctx.beginPath(); ctx.moveTo(106, 22); ctx.lineTo(94, 34); ctx.moveTo(102, 18); ctx.lineTo(106, 30); ctx.stroke();
    }

    ctx.restore();
  }

  function drawFrameBackground(ctx, W, H, style, elemStyle, grau, darkBg, dna) {
    ctx.save();
    const sem = dna && dna.sem;
    const forceDark = Boolean(darkBg || grau >= 2 || (sem && (sem.spectral || sem.motif === "undead" || sem.motif === "infernal" || sem.motif === "shadow" || sem.motif === "lunar")));

    if (forceDark) {
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.48, W * 0.08, W * 0.5, H * 0.5, W * 0.68);
      if (elemStyle) {
        grad.addColorStop(0, elemStyle.glow);
        grad.addColorStop(0.55, "#22181a");
        grad.addColorStop(1, "#110b0e");
      } else if (sem && sem.spectral) {
        grad.addColorStop(0, "rgba(56,189,248,0.34)");
        grad.addColorStop(0.6, "#102230");
        grad.addColorStop(1, "#08121a");
      } else {
        grad.addColorStop(0, "#352622");
        grad.addColorStop(1, "#150f0d");
      }
      ctx.fillStyle = grad;
    } else {
      const grad = ctx.createRadialGradient(W * 0.45, H * 0.4, W * 0.08, W * 0.5, H * 0.5, W * 0.74);
      const tintedBg0 = dna ? tintHex(style.bg0, dna.gemColor, 0.06) : style.bg0;
      const tintedBg1 = dna ? tintHex(style.bg1, dna.clothColor, 0.07) : style.bg1;
      grad.addColorStop(0, tintedBg0);
      grad.addColorStop(1, tintedBg1);
      ctx.fillStyle = grad;
    }
    ctx.fillRect(0, 0, W, H);

    // Textura real de pergaminho (fundo claro) ou guache (fundo escuro) v8.1
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      if (forceDark) {
        matApi.applySurface(ctx, "gouache", { x: 0, y: 0, w: W, h: H, blend: "soft-light", alpha: 0.22, scale: 0.42 });
      } else {
        matApi.applySurface(ctx, "parchment", { x: 0, y: 0, w: W, h: H, blend: "multiply", alpha: 0.34, scale: 0.46 });
      }
    }

    if (sem && sem.motif) {
      drawSemanticBackMotif(ctx, sem.motif, dna, elemStyle, forceDark);
    } else if (dna) {
      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      ctx.strokeStyle = forceDark ? "rgba(255,236,185,0.08)" : "rgba(74,47,22,0.075)";
      ctx.lineWidth = 1.2;
      if (dna.bgMotif === 0) { ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.stroke(); }
      else if (dna.bgMotif === 1) { ctx.rotate(Math.PI / 4); ctx.strokeRect(-30, -30, 60, 60); }
      else if (dna.bgMotif === 2) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          if (i === 0) ctx.moveTo(Math.cos(a) * 42, Math.sin(a) * 42);
          else ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
        }
        ctx.closePath(); ctx.stroke();
      } else if (dna.bgMotif === 3) { ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.setLineDash([4, 4]); ctx.stroke(); }
      else if (dna.bgMotif === 4) {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 28); ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); ctx.stroke();
        }
      } else { ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.moveTo(0, -42); ctx.lineTo(0, 42); ctx.stroke(); }
      ctx.restore();
    }

    const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.34, W * 0.5, H * 0.5, W * 0.72);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, forceDark ? "rgba(0,0,0,0.46)" : "rgba(74,47,22,0.18)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = grau >= 1 ? "#d4a443" : (sem && sem.cursed ? "#991b1b" : style.border);
    ctx.lineWidth = Math.max(2, W * 0.024);
    ctx.strokeRect(W * 0.03, H * 0.03, W * 0.94, H * 0.94);

    ctx.strokeStyle = forceDark ? "rgba(255,232,175,0.28)" : "rgba(92,58,33,0.26)";
    ctx.lineWidth = Math.max(1, W * 0.01);
    ctx.strokeRect(W * 0.07, H * 0.07, W * 0.86, H * 0.86);

    if (dna && dna.hasCornerFlourish && grau < 3) {
      ctx.fillStyle = style.border;
      [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]].forEach(([cx, cy]) => {
        ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     5. DESENHADORES MODULARES — GRUPO A: ARMAS BRANCAS, HASTE, ARCOS & FOGO
     -------------------------------------------------------------------------- */
  function drawModularGuard(ctx, guardStyle, trimCol, widthScale) {
    const ws = widthScale || 1;
    ctx.fillStyle = trimCol;
    ctx.beginPath();
    if (guardStyle === 0) {
      ctx.moveTo(-20 * ws, 16); ctx.lineTo(20 * ws, 16); ctx.lineTo(17 * ws, 23); ctx.lineTo(-17 * ws, 23); ctx.closePath();
    } else if (guardStyle === 1) {
      ctx.moveTo(-23 * ws, 12); ctx.quadraticCurveTo(0, 23, 23 * ws, 12); ctx.lineTo(20 * ws, 20); ctx.quadraticCurveTo(0, 28, -20 * ws, 20); ctx.closePath();
    } else if (guardStyle === 2) {
      ctx.moveTo(-22 * ws, 11); ctx.quadraticCurveTo(-8 * ws, 19, 0, 18); ctx.quadraticCurveTo(10 * ws, 18, 22 * ws, 25);
      ctx.lineTo(19 * ws, 29); ctx.quadraticCurveTo(6 * ws, 23, 0, 24); ctx.quadraticCurveTo(-10 * ws, 24, -22 * ws, 17); ctx.closePath();
    } else if (guardStyle === 3) {
      ctx.moveTo(-24 * ws, 19); ctx.lineTo(-11 * ws, 13); ctx.lineTo(11 * ws, 13); ctx.lineTo(24 * ws, 19);
      ctx.lineTo(12 * ws, 23); ctx.lineTo(0, 27); ctx.lineTo(-12 * ws, 23); ctx.closePath();
    } else if (guardStyle === 4) {
      ctx.ellipse(0, 19, 15 * ws, 5, 0, 0, Math.PI * 2);
    } else {
      ctx.moveTo(-22 * ws, 14); ctx.lineTo(-16 * ws, 22); ctx.lineTo(16 * ws, 22); ctx.lineTo(22 * ws, 14);
      ctx.lineTo(17 * ws, 17); ctx.lineTo(-17 * ws, 17); ctx.closePath();
    }
    ctx.fill();
    inkStroke(ctx, 2.0);
  }

  function drawModularHiltAndPommel(ctx, p, yTop, hiltLen) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    const gemCol = p.elem ? p.elem.main : dna.gemColor;
    const yBot = yTop + hiltLen;

    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-4, yTop, 8, hiltLen);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9; ctx.strokeRect(-4, yTop, 8, hiltLen);

    if (dna.hasWrapBands) {
      ctx.strokeStyle = shadeHex(dna.wrapColor, 0.35);
      ctx.lineWidth = 1.25;
      for (let y = yTop + 3; y <= yBot - 2; y += 4) {
        ctx.beginPath(); ctx.moveTo(-3.5, y); ctx.lineTo(3.5, y + 1.8); ctx.stroke();
      }
    }

    if (dna.pommelStyle === 0) {
      ctx.beginPath(); ctx.arc(0, yBot + 4.5, 5.8, 0, Math.PI * 2);
      ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);
    } else if (dna.pommelStyle === 1) {
      drawGem(ctx, 0, yBot + 5, 5.2, dna.gemShape, gemCol);
    } else if (dna.pommelStyle === 2) {
      ctx.beginPath(); ctx.moveTo(0, yBot + 11); ctx.lineTo(7, yBot + 4); ctx.lineTo(0, yBot - 1); ctx.lineTo(-7, yBot + 4); ctx.closePath();
      ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);
    } else if (dna.pommelStyle === 3) {
      ctx.beginPath(); ctx.arc(0, yBot + 5, 6.2, 0, Math.PI * 2);
      ctx.strokeStyle = trim; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.3; ctx.stroke();
    } else {
      rrPath(ctx, -6.5, yBot, 13, 8, 3);
      ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);
    }
  }

  DRAWERS.sword = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    const drawBladePath = () => {
      ctx.beginPath();
      if (dna.bladeStyle === 0) {
        ctx.moveTo(-6, 18); ctx.lineTo(-5.5, -36); ctx.lineTo(0, -49); ctx.lineTo(5.5, -36); ctx.lineTo(6, 18);
      } else if (dna.bladeStyle === 1) {
        ctx.moveTo(-5, 18); ctx.quadraticCurveTo(-8.5, -18, -5.5, -36); ctx.lineTo(0, -49); ctx.lineTo(5.5, -36); ctx.quadraticCurveTo(8.5, -18, 5, 18);
      } else if (dna.bladeStyle === 2) {
        ctx.moveTo(-5.5, 18);
        for (let y = 12; y >= -36; y -= 12) ctx.quadraticCurveTo(-8.5, y - 3, -5, y - 6);
        ctx.lineTo(0, -49);
        for (let y = -36; y <= 12; y += 12) ctx.quadraticCurveTo(8.5, y + 3, 5.5, y + 6);
      } else if (dna.bladeStyle === 3) {
        ctx.moveTo(-7.5, 18); ctx.lineTo(-7.5, -38); ctx.lineTo(0, -47); ctx.lineTo(7.5, -38); ctx.lineTo(7.5, 18);
      } else if (dna.bladeStyle === 4) {
        ctx.moveTo(-4, 18); ctx.lineTo(-4, 6); ctx.lineTo(-7, 2); ctx.lineTo(-5, -36); ctx.lineTo(0, -50); ctx.lineTo(5, -36); ctx.lineTo(7, 2); ctx.lineTo(4, 6); ctx.lineTo(4, 18);
      } else {
        ctx.moveTo(-6, 18); ctx.lineTo(-6, -34); ctx.lineTo(1, -49); ctx.lineTo(6.5, -32); ctx.lineTo(4.2, -24); ctx.lineTo(7.4, -16); ctx.lineTo(4.5, -8); ctx.lineTo(7.2, 0); ctx.lineTo(5.5, 8); ctx.lineTo(6, 18);
      }
      ctx.closePath();
    };

    drawBladePath();
    ctx.fillStyle = makeMetalGrad(ctx, -8, 0, 8, 0, p.mat);
    ctx.fill();

    if (sem.isDamascus) {
      ctx.save(); drawBladePath(); ctx.clip(); drawDamascusOverlay(ctx, -9, -48, 18, 66); ctx.restore();
    }
    if (sem.aged) drawAgedCracks(ctx, 0, -16, dna.seed);
    drawBladePath();
    inkStroke(ctx, 2.1);

    if (sem.motif === "dwarven" || !dna.hasFuller) {
      ctx.fillStyle = p.elem ? p.elem.light : dna.gemColor;
      for (let i = 0; i < Math.min(4, dna.runeCount); i++) {
        ctx.beginPath(); ctx.arc(0, -32 + i * 11, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 13);
      ctx.strokeStyle = p.elem ? p.elem.light : p.mat.light;
      ctx.lineWidth = 1.5; ctx.stroke();
    }

    drawModularGuard(ctx, dna.guardStyle, trim, 1);
    if (sem.motif === "dragon" || sem.motif === "celestial" || p.grau >= 1) {
      drawGem(ctx, 0, 19, 3.8, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    }
    drawModularHiltAndPommel(ctx, p, 23, 17);
    ctx.restore();
  };

  DRAWERS.sword_curved = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    const wide = dna.bladeStyle % 2 === 0;
    ctx.beginPath();
    ctx.moveTo(-4, 18); ctx.quadraticCurveTo(-12, -16, 4, -48);
    ctx.quadraticCurveTo(wide ? 12 : 4, -22, 4.5, 18); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -10, -20, 10, 0, p.mat); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath(); ctx.moveTo(-2, 14); ctx.quadraticCurveTo(-7, -14, 3, -42);
    ctx.strokeStyle = p.elem ? p.elem.light : p.mat.light; ctx.lineWidth = 1.4; ctx.stroke();

    drawModularGuard(ctx, dna.guardStyle % 2 === 0 ? 4 : 2, trim, 0.9);
    drawModularHiltAndPommel(ctx, p, 22, 18);
    ctx.restore();
  };

  DRAWERS.sword_great = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-9, 14); ctx.lineTo(-8.5, -40); ctx.lineTo(0, -53); ctx.lineTo(8.5, -40); ctx.lineTo(9, 14); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -9, 0, 9, 0, p.mat); ctx.fill(); inkStroke(ctx, 2.3);

    if (dna.bladeStyle % 2 === 1 || (dna.sem && dna.sem.serrated)) {
      ctx.beginPath();
      ctx.moveTo(-8.5, 0); ctx.lineTo(-14, -5); ctx.lineTo(-8.5, -7);
      ctx.moveTo(8.5, 0); ctx.lineTo(14, -5); ctx.lineTo(8.5, -7);
      ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.7);
    }

    ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, 10);
    ctx.strokeStyle = p.elem ? p.elem.light : p.mat.light; ctx.lineWidth = 1.9; ctx.stroke();

    drawModularGuard(ctx, dna.guardStyle, trim, 1.2);
    drawGem(ctx, 0, 18, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    drawModularHiltAndPommel(ctx, p, 21, 22);
    ctx.restore();
  };

  DRAWERS.rapier = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#dfb14f" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-3, 18); ctx.lineTo(-1.6, -42); ctx.lineTo(0, -52); ctx.lineTo(1.6, -42); ctx.lineTo(3, 18); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -3, 0, 3, 0, p.mat); ctx.fill(); inkStroke(ctx, 1.9);

    ctx.strokeStyle = trim; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 20, 14, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke();
    if (dna.guardStyle % 2 === 0) { ctx.beginPath(); ctx.arc(0, 20, 9, Math.PI, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-17, 19); ctx.lineTo(17, 19); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, 30, 10, -Math.PI * 0.55, Math.PI * 0.55); ctx.stroke();

    drawModularHiltAndPommel(ctx, p, 20, 18);
    ctx.restore();
  };

  DRAWERS.dagger = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    if (dna.bladeStyle % 3 === 0) {
      ctx.moveTo(-8, 8); ctx.quadraticCurveTo(-8.5, -14, 0, -35); ctx.quadraticCurveTo(8.5, -14, 8, 8);
    } else if (dna.bladeStyle % 3 === 1) {
      ctx.moveTo(-6, 8); ctx.quadraticCurveTo(-12, -14, 6, -34); ctx.quadraticCurveTo(8, -10, 5, 8);
    } else {
      ctx.moveTo(-6, 8); ctx.lineTo(-7, -6); ctx.lineTo(-4, -18); ctx.lineTo(0, -36); ctx.lineTo(4, -18); ctx.lineTo(7, -6); ctx.lineTo(6, 8);
    }
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -8, 0, 8, 0, p.mat); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 6);
    ctx.strokeStyle = p.mat.light; ctx.lineWidth = 1.4; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(-16, 7); ctx.lineTo(16, 7); ctx.lineTo(12, 13); ctx.lineTo(-12, 13); ctx.closePath();
    ctx.fillStyle = trim; ctx.fill(); inkStroke(ctx, 1.9);

    drawModularHiltAndPommel(ctx, p, 13, 16);
    ctx.restore();
  };

  DRAWERS.axe = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    const isDouble = dna.bladeStyle % 2 === 1;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-4, -36, 8, 80);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-4, -36, 8, 80);

    ctx.beginPath();
    ctx.moveTo(4, -26); ctx.quadraticCurveTo(22, -32, 30, -39);
    ctx.quadraticCurveTo(36, -15, 29, 8); ctx.quadraticCurveTo(20, 0, 4, -4); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, 4, -20, 34, -10, p.mat); ctx.fill(); inkStroke(ctx, 2.2);

    if (isDouble) {
      ctx.beginPath();
      ctx.moveTo(-4, -26); ctx.quadraticCurveTo(-22, -32, -30, -39);
      ctx.quadraticCurveTo(-36, -15, -29, 8); ctx.quadraticCurveTo(-20, 0, -4, -4); ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -34, -20, -4, -10, p.mat); ctx.fill(); inkStroke(ctx, 2.2);
    } else {
      ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(-18, -15); ctx.lineTo(-4, -8); ctx.closePath();
      ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.9);
    }

    ctx.fillStyle = trim; ctx.fillRect(-5.5, -28, 11, 25); ctx.strokeRect(-5.5, -28, 11, 25);
    drawEmblem(ctx, 0, -15.5, 4.5, dna.emblemType, p.elem ? p.elem.light : "#22140b");
    ctx.restore();
  };

  DRAWERS.halberd = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -3.5, 0, 3.5, 0, dna);
    ctx.fillRect(-3.5, -26, 7, 74);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2; ctx.strokeRect(-3.5, -26, 7, 74);

    ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(5, -26); ctx.lineTo(-5, -26); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -5, -40, 5, -40, p.mat); ctx.fill(); inkStroke(ctx, 2);

    ctx.beginPath();
    ctx.moveTo(3.5, -28); ctx.quadraticCurveTo(22, -32, 26, -12); ctx.quadraticCurveTo(18, -6, 3.5, -8); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, 3, -30, 26, -8, p.mat); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath(); ctx.moveTo(-3.5, -22); ctx.lineTo(-17, -25); ctx.lineTo(-11, -13); ctx.lineTo(-3.5, -14); ctx.closePath();
    ctx.fillStyle = p.mat.dark; ctx.fill(); inkStroke(ctx, 1.8);

    ctx.fillStyle = trim; ctx.fillRect(-4.5, -11, 9, 6); ctx.strokeRect(-4.5, -11, 9, 6);
    ctx.restore();
  };

  DRAWERS.hammer = function (ctx, p) {
    const dna = p.dna;
    const trim = p.elem ? p.elem.main : (p.grau >= 1 ? "#e8b948" : dna.trimColor);
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-4.2, -32, 8.4, 78);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-4.2, -32, 8.4, 78);

    ctx.beginPath();
    if (dna.bladeStyle % 2 === 0) {
      ctx.moveTo(-24, -34); ctx.lineTo(24, -34); ctx.lineTo(28, -26); ctx.lineTo(28, -10);
      ctx.lineTo(24, -2); ctx.lineTo(-24, -2); ctx.lineTo(-28, -10); ctx.lineTo(-28, -26);
    } else {
      ctx.moveTo(-24, -32); ctx.lineTo(14, -32); ctx.lineTo(30, -18); ctx.lineTo(14, -4);
      ctx.lineTo(-24, -4); ctx.lineTo(-27, -11); ctx.lineTo(-27, -25);
    }
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -28, -34, 28, -2, p.mat); ctx.fill(); inkStroke(ctx, 2.2);

    ctx.fillStyle = trim; ctx.fillRect(-6, -34, 12, 32); ctx.strokeRect(-6, -34, 12, 32);
    drawEmblem(ctx, 0, -18, 4.5, dna.emblemType, "#22140b");
    ctx.restore();
  };

  DRAWERS.mace = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e8b948" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-4, -14, 8, 60);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-4, -14, 8, 60);

    if (dna.bladeStyle % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(0, -44); ctx.lineTo(14, -34); ctx.lineTo(18, -20); ctx.lineTo(10, -8);
      ctx.lineTo(-10, -8); ctx.lineTo(-18, -20); ctx.lineTo(-14, -34); ctx.closePath();
      ctx.fillStyle = makeMetalGrad(ctx, -18, -44, 18, -8, p.mat); ctx.fill(); inkStroke(ctx, 2.2);
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, -8); ctx.strokeStyle = trim; ctx.lineWidth = 2.3; ctx.stroke();
    } else {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 11, -24 + Math.sin(a) * 11);
        ctx.lineTo(Math.cos(a) * 22, -24 + Math.sin(a) * 22);
        ctx.strokeStyle = "#22140b"; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, -24, 14, 0, Math.PI * 2);
      ctx.fillStyle = makeMetalGrad(ctx, -14, -38, 14, -10, p.mat); ctx.fill(); inkStroke(ctx, 2.2);
    }

    ctx.fillStyle = trim; ctx.fillRect(-5.5, -10, 11, 7); ctx.strokeRect(-5.5, -10, 11, 7);
    ctx.restore();
  };

  DRAWERS.spear = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -3, 0, 3, 0, dna);
    ctx.fillRect(-3.2, -16, 6.4, 64);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2; ctx.strokeRect(-3.2, -16, 6.4, 64);

    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.quadraticCurveTo(dna.bladeStyle % 2 === 0 ? 13 : 9, -30, 5, -14);
    ctx.lineTo(-5, -14);
    ctx.quadraticCurveTo(dna.bladeStyle % 2 === 0 ? -13 : -9, -30, 0, -52);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -10, -30, 10, -30, p.mat); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.fillStyle = p.elem ? p.elem.main : dna.clothColor;
    ctx.fillRect(-4.8, -16, 9.6, 6);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.8; ctx.strokeRect(-4.8, -16, 9.6, 6);
    ctx.restore();
  };

  DRAWERS.scythe = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 5 + dna.tilt);
    ctx.fillStyle = makeWoodGrad(ctx, -3.5, 0, 3.5, 0, dna);
    ctx.fillRect(-3.5, -34, 7, 80);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-3.5, -34, 7, 80);

    ctx.beginPath();
    ctx.moveTo(3, -32); ctx.quadraticCurveTo(35, -36, 40, -6); ctx.quadraticCurveTo(26, -20, 3, -18); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, 3, -34, 40, -6, p.mat); ctx.fill(); inkStroke(ctx, 2.2);
    ctx.restore();
  };

  DRAWERS.flail = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);
    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-4, 0, 8, 42);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-4, 0, 8, 42);

    ctx.strokeStyle = "#4b5563"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -14, 16, -24); ctx.stroke();

    const bx = 20, by = -30;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(a) * 10, by + Math.sin(a) * 10);
      ctx.lineTo(bx + Math.cos(a) * 18, by + Math.sin(a) * 18);
      ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.8; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fillStyle = makeMetalGrad(ctx, bx - 12, by - 12, bx + 12, by + 12, p.mat); ctx.fill(); inkStroke(ctx, 2.1);
    ctx.restore();
  };

  DRAWERS.whip = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 66);
    ctx.save(); ctx.rotate(-0.6);
    rrPath(ctx, -28, 12, 24, 9, 4);
    ctx.fillStyle = dna.wrapColor; ctx.fill(); inkStroke(ctx, 2);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(-12, 16);
    ctx.bezierCurveTo(28, 22, 34, -18, 2, -24);
    ctx.bezierCurveTo(-28, -28, -24, 6, 8, 4);
    ctx.bezierCurveTo(22, 2, 18, -12, 4, -10);
    ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 5.5; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  };

  DRAWERS.fist = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 66);
    rrPath(ctx, -24, -18, 48, 30, 10);
    ctx.fillStyle = makeMetalGrad(ctx, -24, -18, 24, 12, p.mat); ctx.fill(); inkStroke(ctx, 2.2);
    for (let x = -15; x <= 15; x += 10) {
      ctx.beginPath(); ctx.moveTo(x - 3, -18); ctx.lineTo(x, -30); ctx.lineTo(x + 3, -18); ctx.closePath();
      ctx.fillStyle = p.mat.light; ctx.fill(); inkStroke(ctx, 1.7);
    }
    ctx.fillStyle = dna.wrapColor; ctx.fillRect(-18, 12, 36, 14);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9; ctx.strokeRect(-18, 12, 36, 14);
    ctx.restore();
  };

  DRAWERS.bow = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath(); ctx.moveTo(-12, -40); ctx.lineTo(-12, 40);
    ctx.strokeStyle = "#e5dcc5"; ctx.lineWidth = 1.9; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-12, -40);
    if (dna.bladeStyle % 2 === 0) {
      ctx.bezierCurveTo(22, -28, 24, -8, 14, 0); ctx.bezierCurveTo(24, 8, 22, 28, -12, 40);
    } else {
      ctx.quadraticCurveTo(28, 0, -12, 40);
    }
    ctx.strokeStyle = p.mat.family === "Vegetal" ? p.mat.base : dna.woodPal[1];
    ctx.lineWidth = 7.2; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9; ctx.stroke();

    ctx.fillStyle = dna.wrapColor; ctx.fillRect(9, -8, 9, 16); ctx.strokeRect(9, -8, 9, 16);
    ctx.restore();
  };

  DRAWERS.crossbow = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    rrPath(ctx, -5, -24, 10, 64, 4);
    ctx.fillStyle = makeWoodGrad(ctx, -6, 0, 6, 0, dna); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath(); ctx.moveTo(-34, -10); ctx.quadraticCurveTo(0, -34, 34, -10);
    ctx.strokeStyle = p.mat.base; ctx.lineWidth = 6.2; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.7; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(-33, -10); ctx.lineTo(0, 6); ctx.lineTo(33, -10);
    ctx.strokeStyle = "#e5dcc5"; ctx.lineWidth = 1.7; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(4, -26); ctx.lineTo(-4, -26); ctx.closePath();
    ctx.fillStyle = p.mat.light; ctx.fill(); inkStroke(ctx, 1.5);
    ctx.restore();
  };

  DRAWERS.sling = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 66);
    ctx.beginPath();
    ctx.moveTo(-22, -26); ctx.quadraticCurveTo(-26, 22, 0, 26); ctx.quadraticCurveTo(26, 22, 22, -26);
    ctx.strokeStyle = dna.wrapColor; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 22, 16, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = dna.woodPal[1]; ctx.fill(); inkStroke(ctx, 2);
    ctx.beginPath(); ctx.arc(0, 18, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = p.mat.base; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.restore();
  };

  DRAWERS.pistol = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 5 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-16, 4); ctx.quadraticCurveTo(-30, 8, -32, 24); ctx.quadraticCurveTo(-24, 32, -16, 26);
    ctx.quadraticCurveTo(-12, 16, -4, 12); ctx.lineTo(14, 12); ctx.lineTo(14, 2); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -32, 0, 14, 28, dna); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.fillStyle = makeMetalGrad(ctx, -10, -8, 38, 4, p.mat);
    ctx.fillRect(-10, -7, 48, 11);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.1; ctx.strokeRect(-10, -7, 48, 11);

    ctx.fillStyle = trim; ctx.fillRect(32, -8, 6, 13); ctx.strokeRect(32, -8, 6, 13);
    ctx.beginPath(); ctx.arc(-10, -8, 6, Math.PI, Math.PI * 1.9);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 2.8; ctx.stroke();

    ctx.beginPath(); ctx.arc(-6, 14, 6.5, 0, Math.PI);
    ctx.strokeStyle = trim; ctx.lineWidth = 2.1; ctx.stroke();
    ctx.restore();
  };

  DRAWERS.musket = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-46, 8); ctx.lineTo(-46, -4); ctx.lineTo(-16, -2); ctx.lineTo(28, -2);
    ctx.lineTo(28, 6); ctx.lineTo(-20, 7); ctx.lineTo(-40, 14); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -46, -4, 28, 14, dna); ctx.fill(); inkStroke(ctx, 2);

    ctx.fillStyle = makeMetalGrad(ctx, -18, -8, 48, -1, p.mat);
    ctx.fillRect(-18, -8, 66, 7);
    ctx.strokeStyle = "#22140b"; ctx.lineWidth = 1.9; ctx.strokeRect(-18, -8, 66, 7);

    ctx.fillStyle = trim;
    [0, 18, 34].forEach((x) => { ctx.fillRect(x, -8.5, 4, 15); ctx.strokeRect(x, -8.5, 4, 15); });
    ctx.restore();
  };

  DRAWERS.blunderbuss = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-42, 10); ctx.lineTo(-42, -5); ctx.lineTo(-12, -2); ctx.lineTo(16, -2);
    ctx.lineTo(16, 8); ctx.lineTo(-18, 9); ctx.lineTo(-36, 16); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -42, -5, 16, 16, dna); ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(-14, -9); ctx.lineTo(24, -10); ctx.lineTo(42, -17);
    ctx.lineTo(42, 7); ctx.lineTo(24, 0); ctx.lineTo(-14, -1); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -14, -14, 42, 6, p.mat); ctx.fill(); inkStroke(ctx, 2.2);

    ctx.fillStyle = trim; ctx.fillRect(4, -10, 5, 19); ctx.strokeRect(4, -10, 5, 19);
    ctx.restore();
  };

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     6. DESENHADORES MODULARES — GRUPO B: DEFESAS, ARMADURAS, ELMOS & VESTES
        + HELPERS DE TEXTURA COMPARTILHADOS COM OS PACKS (v8.1.0)
     -------------------------------------------------------------------------- */
  function drawDragonScalesClip(ctx, x, y, w, h) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    for (let yy = y; yy < y + h; yy += 7) {
      const off = ((Math.round(yy / 7)) % 2) * 4.5;
      for (let xx = x; xx < x + w; xx += 9) {
        ctx.beginPath();
        ctx.arc(xx + off, yy, 4.5, 0, Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawLeatherStitching(ctx, x0, y0, x1, y1) {
    ctx.save();
    ctx.strokeStyle = "rgba(245, 228, 195, 0.48)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    ctx.restore();
  }

  function drawWoodGrainClip(ctx, x, y, w, h, seed) {
    const rng = makeRng((seed || 1337) >>> 0);
    ctx.save();
    ctx.strokeStyle = "rgba(38, 22, 10, 0.24)";
    ctx.lineWidth = 0.9;
    for (let yy = y + 3; yy < y + h; yy += 5.5) {
      const wob = (rng() - 0.5) * 3.5;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.bezierCurveTo(x + w * 0.35, yy + wob, x + w * 0.65, yy - wob, x + w, yy + (rng() - 0.5) * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFabricFoldsClip(ctx, x, y, w, h, count) {
    const n = Math.max(2, count || 4);
    ctx.save();
    for (let i = 1; i < n; i++) {
      const fx = x + (w * i) / n;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.14)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx, y);
      ctx.quadraticCurveTo(fx + (i % 2 === 0 ? 3 : -3), y + h * 0.5, fx, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCrossHatchClip(ctx, x, y, w, h, step, alpha) {
    const st = Math.max(4, step || 7);
    ctx.save();
    ctx.strokeStyle = `rgba(34, 20, 11, ${alpha || 0.2})`;
    ctx.lineWidth = 0.85;
    for (let d = -h; d < w + h; d += st) {
      ctx.beginPath();
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d - h, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSparkle(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color || "#fef08a";
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.9);
    ctx.lineTo(x + r * 0.45, y - r * 0.45);
    ctx.lineTo(x + r * 1.9, y);
    ctx.lineTo(x + r * 0.45, y + r * 0.45);
    ctx.lineTo(x, y + r * 1.9);
    ctx.lineTo(x - r * 0.45, y + r * 0.45);
    ctx.lineTo(x - r * 1.9, y);
    ctx.lineTo(x - r * 0.45, y - r * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  DRAWERS.shield_kite = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    const kitePath = (inset) => {
      const k = inset || 0;
      ctx.beginPath();
      ctx.moveTo(0, -40 + k);
      ctx.lineTo(31 - k, -28 + k * 0.7);
      ctx.quadraticCurveTo(32 - k, 6, 0, 42 - k);
      ctx.quadraticCurveTo(-32 + k, 6, -31 + k, -28 + k * 0.7);
      ctx.closePath();
    };

    kitePath(0);
    ctx.fillStyle = makeMetalGrad(ctx, -31, -40, 31, 42, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.4);

    ctx.save();
    kitePath(6);
    ctx.clip();
    ctx.fillStyle = dna.clothColor;
    if (dna.variant % 3 === 0) {
      ctx.fillRect(-30, -40, 30, 80);
    } else if (dna.variant % 3 === 1) {
      ctx.fillRect(-30, -40, 60, 38);
    } else {
      ctx.fillRect(-30, -40, 30, 40);
      ctx.fillRect(0, 0, 30, 44);
    }
    if (sem.motif === "dragon") drawDragonScalesClip(ctx, -32, -36, 64, 78);
    if (sem.aged) drawAgedCracks(ctx, 0, 0, dna.seed);
    ctx.restore();

    kitePath(6);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    drawEmblem(ctx, 0, -2, 13, dna.emblemType, p.elem ? p.elem.light : (dna.variant % 2 === 0 ? "#fef3c7" : trim));
    if (dna.hasCornerFlourish || p.grau >= 1) drawGem(ctx, 0, -26, 3.6, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.shield_round = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.fillStyle = dna.variant % 2 === 0
      ? makeWoodGrad(ctx, -36, -36, 36, 36, dna)
      : makeMetalGrad(ctx, -36, -36, 36, 36, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.4);

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.clip();
    if (dna.variant % 2 === 0) drawWoodGrainClip(ctx, -32, -32, 64, 64, dna.seed);
    ctx.fillStyle = dna.clothColor;
    ctx.globalAlpha = 0.68;
    const slices = 4 + (dna.variant % 3) * 2;
    for (let i = 0; i < slices; i += 2) {
      const a0 = (i * Math.PI * 2) / slices;
      const a1 = ((i + 1) * Math.PI * 2) / slices;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 33, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (sem.motif === "dragon") drawDragonScalesClip(ctx, -32, -32, 64, 64);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3.3;
    ctx.stroke();

    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 26, Math.sin(a) * 26, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#22140b";
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = makeMetalGrad(ctx, -11, -11, 11, 11, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.1);
    drawEmblem(ctx, 0, 0, 6.2, dna.emblemType, p.elem ? p.elem.light : trim);
    ctx.restore();
  };

  DRAWERS.shield_tower = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    rrPath(ctx, -26, -42, 52, 84, 7);
    ctx.fillStyle = makeMetalGrad(ctx, -26, -42, 26, 42, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.4);

    rrPath(ctx, -20, -36, 40, 72, 4);
    ctx.fillStyle = dna.clothColor;
    ctx.fill();
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#22140b";
    ctx.fillRect(-10, -28, 20, 5);

    drawEmblem(ctx, 0, 4, 15, dna.emblemType, p.elem ? p.elem.light : trim);
    ctx.restore();
  };

  DRAWERS.armor_heavy = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const trim = p.elem ? p.elem.main : (p.grau >= 1 ? "#eab308" : dna.trimColor);
    ctx.save();
    ctx.translate(64, 66);

    [-26, 26].forEach((ox) => {
      ctx.beginPath();
      ctx.ellipse(ox, -16, 13, 18, ox < 0 ? 0.35 : -0.35, 0, Math.PI * 2);
      ctx.fillStyle = makeMetalGrad(ctx, ox - 12, -32, ox + 12, 0, p.mat);
      ctx.fill();
      inkStroke(ctx, 2.1);
    });

    const torsoPath = () => {
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.quadraticCurveTo(0, -24, 18, -32);
      ctx.lineTo(23, -6);
      ctx.lineTo(17, 22);
      ctx.lineTo(0, 32);
      ctx.lineTo(-17, 22);
      ctx.lineTo(-23, -6);
      ctx.closePath();
    };

    torsoPath();
    ctx.fillStyle = makeMetalGrad(ctx, -23, -32, 23, 32, p.mat);
    ctx.fill();
    if (sem.motif === "dragon") {
      ctx.save(); torsoPath(); ctx.clip(); drawDragonScalesClip(ctx, -24, -32, 48, 64); ctx.restore();
    } else if (sem.isDamascus) {
      ctx.save(); torsoPath(); ctx.clip(); drawDamascusOverlay(ctx, -24, -32, 48, 64); ctx.restore();
    }
    torsoPath();
    inkStroke(ctx, 2.3);

    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    [5, 14, 22].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(-16, y);
      ctx.quadraticCurveTo(0, y + 5, 16, y);
      ctx.stroke();
    });

    drawEmblem(ctx, 0, -10, 9.5, dna.emblemType, trim);
    ctx.restore();
  };

  DRAWERS.armor_medium = function (ctx, p) {
    const dna = p.dna;
    const trim = p.elem ? p.elem.main : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    ctx.beginPath();
    ctx.moveTo(-16, -32); ctx.quadraticCurveTo(0, -24, 16, -32);
    ctx.lineTo(34, -14); ctx.lineTo(26, 2); ctx.lineTo(18, -2);
    ctx.lineTo(20, 32); ctx.lineTo(-20, 32); ctx.lineTo(-18, -2);
    ctx.lineTo(-26, 2); ctx.lineTo(-34, -14); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -26, -32, 26, 32, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.strokeStyle = "rgba(34,20,11,0.34)";
    ctx.lineWidth = 1.15;
    for (let y = -18; y <= 22; y += 8) {
      for (let x = -14; x <= 14; x += 9) {
        ctx.beginPath();
        ctx.arc(x + ((Math.round(y / 8)) % 2 ? 4 : 0), y, 4.2, 0, Math.PI);
        ctx.stroke();
      }
    }

    if (dna.variant % 2 === 0) {
      ctx.fillStyle = dna.clothColor;
      ctx.fillRect(-7, -20, 14, 51);
      ctx.strokeStyle = trim;
      ctx.lineWidth = 1.35;
      ctx.strokeRect(-7, -20, 14, 51);
    }

    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-19, 8, 38, 7);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.strokeRect(-19, 8, 38, 7);
    ctx.fillStyle = trim;
    ctx.fillRect(-5, 7, 10, 9);
    ctx.strokeRect(-5, 7, 10, 9);
    ctx.restore();
  };

  DRAWERS.armor_light = function (ctx, p) {
    const dna = p.dna;
    const baseCol = dna.wrapColor;
    ctx.save();
    ctx.translate(64, 66);

    ctx.beginPath();
    ctx.moveTo(-17, -32); ctx.quadraticCurveTo(0, -22, 17, -32);
    ctx.lineTo(26, -12); ctx.lineTo(19, 28); ctx.lineTo(0, 34);
    ctx.lineTo(-19, 28); ctx.lineTo(-26, -12); ctx.closePath();
    const g = ctx.createLinearGradient(-24, -32, 24, 34);
    g.addColorStop(0, shadeHex(baseCol, 0.28));
    g.addColorStop(0.55, baseCol);
    g.addColorStop(1, shadeHex(baseCol, -0.38));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.3);

    drawLeatherStitching(ctx, -15, 24, 15, 24);
    ctx.strokeStyle = shadeHex(baseCol, -0.45);
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-15, -24); ctx.lineTo(16, 20);
    ctx.moveTo(15, -24); ctx.lineTo(-16, 20);
    ctx.stroke();

    drawGem(ctx, 0, -2, 5, dna.gemShape, p.elem ? p.elem.main : dna.trimColor);
    ctx.restore();
  };

  DRAWERS.armor_piece = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.beginPath();
    ctx.moveTo(-22, -26); ctx.quadraticCurveTo(0, -34, 22, -26);
    ctx.quadraticCurveTo(30, 0, 18, 28); ctx.quadraticCurveTo(0, 36, -18, 28);
    ctx.quadraticCurveTo(-30, 0, -22, -26); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -26, -30, 26, 30, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.fillStyle = dna.wrapColor;
    ctx.fillRect(-30, -8, 10, 6);
    ctx.fillRect(20, -8, 10, 6);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.strokeRect(-30, -8, 10, 6);
    ctx.strokeRect(20, -8, 10, 6);
    drawEmblem(ctx, 0, 2, 10, dna.emblemType, dna.trimColor);
    ctx.restore();
  };

  DRAWERS.crown = function (ctx, p) {
    const dna = p.dna;
    const metal = p.grau >= 1 ? "#eab308" : (dna.variant % 2 === 0 ? "#d4a443" : p.mat.base);
    const gem = p.elem ? p.elem.main : dna.gemColor;
    ctx.save();
    ctx.translate(64, 70);

    const peaks = dna.variant % 2 === 0 ? 5 : 3;
    ctx.beginPath();
    ctx.moveTo(-32, 14);
    ctx.lineTo(-34, -12);
    for (let i = 0; i < peaks; i++) {
      const px = -26 + (i * 52) / Math.max(1, peaks - 1);
      const h = i === Math.floor(peaks / 2) ? -32 : -22;
      ctx.lineTo(px, h);
      if (i < peaks - 1) ctx.lineTo(px + 26 / (peaks - 1), -8);
    }
    ctx.lineTo(34, -12);
    ctx.lineTo(32, 14);
    ctx.quadraticCurveTo(0, 22, -32, 14);
    ctx.closePath();
    const g = ctx.createLinearGradient(-32, -30, 32, 18);
    g.addColorStop(0, shadeHex(metal, 0.35));
    g.addColorStop(0.5, metal);
    g.addColorStop(1, shadeHex(metal, -0.35));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.2);

    drawGem(ctx, 0, 2, 6, dna.gemShape, gem);
    drawGem(ctx, -18, 3, 3.8, 0, shadeHex(gem, 0.25));
    drawGem(ctx, 18, 3, 3.8, 0, shadeHex(gem, 0.25));
    ctx.restore();
  };

  DRAWERS.helmet = function (ctx, p) {
    const dna = p.dna;
    const sem = dna.sem || {};
    const nm = norm((p.item && p.item.name) || "");
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 68);

    if (/\b(chapeu|hat)\b/.test(nm)) {
      ctx.beginPath();
      ctx.moveTo(-36, 18); ctx.quadraticCurveTo(0, 28, 36, 18);
      ctx.quadraticCurveTo(22, 8, 16, 4); ctx.lineTo(4, -38);
      ctx.lineTo(-18, 4); ctx.quadraticCurveTo(-24, 8, -36, 18); ctx.closePath();
      ctx.fillStyle = dna.clothColor;
      ctx.fill();
      inkStroke(ctx, 2.2);
      ctx.strokeStyle = trim;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-17, 6);
      ctx.quadraticCurveTo(0, 12, 17, 6);
      ctx.stroke();
      drawGem(ctx, 0, 8, 4.2, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
      ctx.restore();
      return;
    }

    if (/\b(oculos|lente|monoculo|goggles)\b/.test(nm)) {
      ctx.strokeStyle = trim;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-30, -2);
      ctx.lineTo(30, -2);
      ctx.stroke();
      [-16, 16].forEach((ox) => {
        ctx.beginPath();
        ctx.arc(ox, 0, 13, 0, Math.PI * 2);
        ctx.fillStyle = p.elem ? p.elem.light : shadeHex(dna.gemColor, 0.35);
        ctx.fill();
        inkStroke(ctx, 2.3);
        ctx.beginPath();
        ctx.arc(ox - 4, -4, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.72)";
        ctx.fill();
      });
      ctx.restore();
      return;
    }

    if (sem.motif === "infernal" || sem.motif === "dragon" || dna.variant % 3 === 2) {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 22, -10);
        ctx.quadraticCurveTo(dir * 38, -22, dir * 32, -36);
        ctx.quadraticCurveTo(dir * 28, -20, dir * 18, -18);
        ctx.closePath();
        ctx.fillStyle = trim;
        ctx.fill();
        inkStroke(ctx, 1.9);
      });
    } else if (dna.variant % 3 === 1) {
      ctx.beginPath();
      ctx.moveTo(-6, -26);
      ctx.quadraticCurveTo(0, -48, 22, -30);
      ctx.quadraticCurveTo(10, -20, 6, -24);
      ctx.closePath();
      ctx.fillStyle = dna.clothColor;
      ctx.fill();
      inkStroke(ctx, 1.9);
    }

    ctx.beginPath();
    ctx.arc(0, -4, 24, Math.PI, 0);
    ctx.lineTo(24, 20);
    ctx.lineTo(10, 28);
    ctx.lineTo(-10, 28);
    ctx.lineTo(-24, 20);
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -24, -28, 24, 28, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.fillStyle = "#18100c";
    ctx.fillRect(-15, -4, 30, 6);
    ctx.fillRect(-3.5, -4, 7, 24);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(0, -6);
    ctx.stroke();
    ctx.restore();
  };

  DRAWERS.cloak = function (ctx, p) {
    const dna = p.dna;
    const colMain = p.elem ? p.elem.main : dna.clothColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.clothAccent;
    ctx.save();
    ctx.translate(64, 66);

    const cloakPath = () => {
      ctx.beginPath();
      ctx.moveTo(-14, -36);
      ctx.quadraticCurveTo(0, -44, 14, -36);
      ctx.lineTo(34, 28);
      ctx.quadraticCurveTo(16, 36, 0, 30);
      ctx.quadraticCurveTo(-16, 36, -34, 28);
      ctx.closePath();
    };

    cloakPath();
    const g = ctx.createLinearGradient(-32, -38, 32, 34);
    g.addColorStop(0, shadeHex(colMain, 0.25));
    g.addColorStop(0.55, colMain);
    g.addColorStop(1, shadeHex(colMain, -0.45));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save(); cloakPath(); ctx.clip(); drawFabricFoldsClip(ctx, -32, -34, 64, 66, 5); ctx.restore();
    cloakPath();
    inkStroke(ctx, 2.3);

    ctx.beginPath();
    ctx.moveTo(-10, -24); ctx.lineTo(0, 28); ctx.lineTo(10, -24); ctx.closePath();
    ctx.fillStyle = shadeHex(colMain, -0.5);
    ctx.fill();

    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-29, 22);
    ctx.quadraticCurveTo(0, 30, 29, 22);
    ctx.stroke();

    drawGem(ctx, 0, -24, 5.2, dna.gemShape, p.elem ? p.elem.light : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.boots = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.dark : dna.wrapColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    [[-14, -4, 0.88], [8, 2, 1]].forEach(([ox, oy, sc]) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(sc, sc);
      ctx.beginPath();
      ctx.moveTo(-10, -28); ctx.lineTo(10, -28); ctx.lineTo(10, 12);
      ctx.quadraticCurveTo(22, 14, 26, 22); ctx.lineTo(26, 28);
      ctx.lineTo(-12, 28); ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      inkStroke(ctx, 2.2);
      drawLeatherStitching(ctx, -9, 22, 22, 22);
      ctx.fillStyle = trim;
      ctx.fillRect(-11, -28, 22, 8);
      ctx.strokeStyle = "#22140b";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-11, -28, 22, 8);
      ctx.fillRect(-10, 6, 20, 4);
      ctx.restore();
    });
    ctx.restore();
  };

  DRAWERS.gloves = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.dark : dna.wrapColor;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    rrPath(ctx, -18, -8, 36, 38, 8);
    ctx.fillStyle = dna.variant % 2 === 0 ? col : makeMetalGrad(ctx, -18, -8, 18, 30, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.2);

    [-13, -5, 3, 11].forEach((fx, i) => {
      const h = i === 1 || i === 2 ? 22 : 18;
      rrPath(ctx, fx - 3.5, -8 - h + 4, 7, h, 3.5);
      ctx.fillStyle = dna.variant % 2 === 0 ? shadeHex(col, 0.12) : p.mat.base;
      ctx.fill();
      inkStroke(ctx, 1.8);
    });
    ctx.save();
    ctx.translate(-18, 6);
    ctx.rotate(-0.55);
    rrPath(ctx, -5, -14, 8, 18, 4);
    ctx.fillStyle = col;
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.restore();

    ctx.fillStyle = trim;
    ctx.fillRect(-19, 20, 38, 8);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(-19, 20, 38, 8);
    drawGem(ctx, 0, 6, 4.8, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.belt = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    ctx.beginPath();
    ctx.ellipse(0, 0, 36, 20, 0, 0, Math.PI * 2);
    ctx.strokeStyle = dna.wrapColor;
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 0, 43, 27, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 29, 13, 0, 0, Math.PI * 2); ctx.stroke();

    rrPath(ctx, -14, 8, 28, 22, 4);
    ctx.fillStyle = trim;
    ctx.fill();
    inkStroke(ctx, 2.2);
    drawGem(ctx, 0, 19, 5.5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.clothing = function (ctx, p) {
    const dna = p.dna;
    const colMain = p.elem ? p.elem.main : dna.clothColor;
    const trim = dna.clothAccent;
    ctx.save();
    ctx.translate(64, 66);

    const tunicPath = () => {
      ctx.beginPath();
      ctx.moveTo(-14, -34);
      ctx.quadraticCurveTo(0, -28, 14, -34);
      ctx.lineTo(30, 28);
      ctx.quadraticCurveTo(0, 38, -30, 28);
      ctx.closePath();
    };

    tunicPath();
    const g = ctx.createLinearGradient(-28, -34, 28, 34);
    g.addColorStop(0, shadeHex(colMain, 0.25));
    g.addColorStop(0.55, colMain);
    g.addColorStop(1, shadeHex(colMain, -0.4));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save(); tunicPath(); ctx.clip(); drawFabricFoldsClip(ctx, -28, -30, 56, 64, 5); ctx.restore();
    tunicPath();
    inkStroke(ctx, 2.3);

    ctx.beginPath();
    ctx.moveTo(-14, -34);
    ctx.lineTo(0, -18);
    ctx.lineTo(14, -34);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3;
    ctx.stroke();
    drawGem(ctx, 0, -20, 4.5, dna.gemShape, p.elem ? p.elem.light : dna.gemColor);
    drawEmblem(ctx, 0, 6, 10, dna.emblemType, trim);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. DESENHADORES MODULARES — GRUPO C: FOCOS, JOIAS, GEMAS, CÁLICES & TOMOS
     -------------------------------------------------------------------------- */
  DRAWERS.focus_orb = function (ctx, p) {
    const dna = p.dna;
    const orbMain = p.elem ? p.elem.main : dna.gemColor;
    const orbHi = p.elem ? p.elem.light : shadeHex(orbMain, 0.55);
    const orbDark = p.elem ? p.elem.dark : shadeHex(orbMain, -0.45);
    ctx.save();
    ctx.translate(64, 64);

    ctx.beginPath();
    ctx.moveTo(-18, 36); ctx.lineTo(18, 36); ctx.lineTo(12, 24); ctx.lineTo(-12, 24); ctx.closePath();
    ctx.fillStyle = dna.trimColor;
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.arc(0, -2, 29, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-10, -12, 4, 0, -2, 30);
    g.addColorStop(0, orbHi);
    g.addColorStop(0.5, orbMain);
    g.addColorStop(1, orbDark);
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.3);

    drawEmblem(ctx, 0, -2, 12, dna.emblemType, "rgba(255,255,255,0.52)");
    ctx.beginPath();
    ctx.arc(-9, -12, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.fill();
    ctx.restore();
  };

  DRAWERS.focus_staff = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    const gemCol = p.elem ? p.elem.main : dna.gemColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fillRect(-3.8, -22, 7.6, 68);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2.1;
    ctx.strokeRect(-3.8, -22, 7.6, 68);

    ctx.strokeStyle = trim;
    ctx.lineWidth = 3.6;
    if (dna.variant % 3 === 0) {
      ctx.beginPath();
      ctx.arc(0, -32, 14, 0.25 * Math.PI, 0.75 * Math.PI, true);
      ctx.stroke();
    } else if (dna.variant % 3 === 1) {
      ctx.beginPath();
      ctx.arc(0, -33, 14, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-14, -40);
      ctx.lineTo(0, -22);
      ctx.lineTo(14, -40);
      ctx.stroke();
    }

    drawGem(ctx, 0, -33, 9, dna.gemShape, gemCol);
    ctx.restore();
  };

  DRAWERS.focus_wand = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#dfb14f" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-4.5, 36);
    ctx.lineTo(-2, -32);
    ctx.lineTo(2, -32);
    ctx.lineTo(4.5, 36);
    ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -4, 0, 4, 0, dna);
    ctx.fill();
    inkStroke(ctx, 2);

    ctx.fillStyle = trim;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.6;
    [-12, 12, 26].forEach((y) => {
      ctx.fillRect(-4.5, y, 9, 4);
      ctx.strokeRect(-4.5, y, 9, 4);
    });
    drawGem(ctx, 0, -38, 8, dna.gemShape, p.elem ? p.elem.light : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.focus_amulet = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    ctx.beginPath();
    ctx.ellipse(0, -14, 22, 24, 0, Math.PI * 0.9, Math.PI * 2.1);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    if (dna.variant % 3 === 0) {
      ctx.moveTo(0, -8); ctx.lineTo(19, 12); ctx.lineTo(0, 36); ctx.lineTo(-19, 12); ctx.closePath();
    } else if (dna.variant % 3 === 1) {
      ctx.arc(0, 14, 20, 0, Math.PI * 2);
    } else {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        if (i === 0) ctx.moveTo(Math.cos(a) * 20, 14 + Math.sin(a) * 20);
        else ctx.lineTo(Math.cos(a) * 20, 14 + Math.sin(a) * 20);
      }
      ctx.closePath();
    }
    ctx.fillStyle = trim;
    ctx.fill();
    inkStroke(ctx, 2.2);

    drawGem(ctx, 0, 14, 10, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.ring = function (ctx, p) {
    const dna = p.dna;
    const bandCol = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 68);

    ctx.beginPath();
    ctx.arc(0, 4, 24, 0, Math.PI * 2);
    ctx.strokeStyle = bandCol;
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.arc(0, 4, 28.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 4, 19.5, 0, Math.PI * 2); ctx.stroke();

    drawGem(ctx, 0, -21, 10.5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.gemstone = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.main : dna.gemColor;
    ctx.save();
    ctx.translate(64, 64);
    drawGem(ctx, 0, 0, 30, dna.gemShape, col);
    ctx.strokeStyle = "rgba(255,255,255,0.48)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -22); ctx.lineTo(14, -4); ctx.lineTo(0, 22); ctx.lineTo(-14, -4); ctx.closePath();
    ctx.stroke();
    ctx.restore();
  };

  DRAWERS.chalice = function (ctx, p) {
    const dna = p.dna;
    const metal = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 66);

    ctx.beginPath();
    ctx.moveTo(-20, 34); ctx.lineTo(20, 34); ctx.lineTo(14, 24); ctx.lineTo(4, 20);
    ctx.lineTo(4, 4); ctx.lineTo(-4, 4); ctx.lineTo(-4, 20); ctx.lineTo(-14, 24); ctx.closePath();
    ctx.fillStyle = metal;
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(-24, -32); ctx.lineTo(24, -32);
    ctx.quadraticCurveTo(22, 6, 0, 8); ctx.quadraticCurveTo(-22, 6, -24, -32); ctx.closePath();
    const g = ctx.createLinearGradient(-24, -32, 24, 8);
    g.addColorStop(0, shadeHex(metal, 0.35));
    g.addColorStop(0.5, metal);
    g.addColorStop(1, shadeHex(metal, -0.35));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.2);

    drawGem(ctx, 0, -14, 6, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.book = function (ctx, p) {
    const dna = p.dna;
    const coverCol = p.elem ? p.elem.dark : dna.clothColor;
    const trim = p.grau >= 1 ? "#e0b34c" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);

    rrPath(ctx, -28, -34, 56, 68, 5);
    ctx.fillStyle = coverCol;
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.fillStyle = shadeHex(coverCol, -0.35);
    ctx.fillRect(-28, -34, 11, 68);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2;
    ctx.strokeRect(-28, -34, 11, 68);

    ctx.fillStyle = "#f5e9cf";
    ctx.fillRect(22, -30, 5, 60);

    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.1;
    ctx.strokeRect(-11, -24, 28, 48);
    drawEmblem(ctx, 3, 0, 10, dna.emblemType, p.elem ? p.elem.light : trim);
    ctx.restore();
  };

  DRAWERS.scroll = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.18 + dna.tilt * 0.6);

    ctx.fillStyle = "#f4e4c1";
    ctx.fillRect(-24, -28, 48, 56);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2.1;
    ctx.strokeRect(-24, -28, 48, 56);

    rrPath(ctx, -30, -35, 60, 12, 6);
    ctx.fillStyle = dna.woodPal[0];
    ctx.fill();
    inkStroke(ctx, 2);
    rrPath(ctx, -30, 23, 60, 12, 6);
    ctx.fillStyle = dna.woodPal[0];
    ctx.fill();
    inkStroke(ctx, 2);

    ctx.strokeStyle = "#7c5c38";
    ctx.lineWidth = 1.4;
    [-14, -6, 2, 10].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(-16, y);
      ctx.lineTo(14, y);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.arc(12, 14, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = p.elem ? p.elem.main : dna.gemColor;
    ctx.fill();
    inkStroke(ctx, 1.7);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     8. DESENHADORES MODULARES — GRUPO D: KITS DAS 9 BANCADAS & INSTRUMENTOS
     -------------------------------------------------------------------------- */
  DRAWERS.kit_detonacao = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 68);
    rrPath(ctx, -32, -8, 64, 34, 5);
    ctx.fillStyle = makeWoodGrad(ctx, -32, -8, 32, 26, p.dna);
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.beginPath();
    ctx.arc(-8, -14, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#374151";
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.beginPath();
    ctx.moveTo(-8, -29);
    ctx.quadraticCurveTo(-2, -40, 8, -36);
    ctx.strokeStyle = "#a16207";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath(); ctx.arc(10, -36, 5.5, 0, Math.PI * 2); ctx.fillStyle = "#f97316"; ctx.fill();
    ctx.beginPath(); ctx.arc(10, -36, 2.5, 0, Math.PI * 2); ctx.fillStyle = "#fef08a"; ctx.fill();
    rrPath(ctx, 12, -24, 11, 22, 3);
    ctx.fillStyle = "#d4a443";
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.fillStyle = "#d4a443";
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-8, 4, 16, 10);
    ctx.strokeRect(-8, 4, 16, 10);
    ctx.restore();
  };

  DRAWERS.kit_herbalismo = function (ctx) {
    ctx.save();
    ctx.translate(64, 70);
    ctx.save();
    ctx.rotate(0.45);
    rrPath(ctx, -5, -42, 10, 34, 5);
    ctx.fillStyle = "#9c7b5c";
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.restore();
    [[-16, -16, -0.5], [0, -22, 0], [16, -15, 0.5]].forEach(([x, y, rot]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#2f855a";
      ctx.fill();
      inkStroke(ctx, 1.7);
      ctx.restore();
    });
    ctx.beginPath();
    ctx.moveTo(-30, -6); ctx.lineTo(30, -6);
    ctx.quadraticCurveTo(28, 26, 0, 26); ctx.quadraticCurveTo(-28, 26, -30, -6); ctx.closePath();
    ctx.fillStyle = "#a89882";
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.restore();
  };

  DRAWERS.kit_venenos = function (ctx) {
    ctx.save();
    ctx.translate(64, 68);
    ctx.beginPath();
    ctx.arc(4, 6, 20, 0, Math.PI * 2);
    ctx.fillStyle = "#16a34a";
    ctx.fill();
    inkStroke(ctx, 2.2);
    ctx.fillStyle = "#92400e";
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.fillRect(-2, -22, 12, 10);
    ctx.strokeRect(-2, -22, 12, 10);
    rrPath(ctx, -28, -4, 16, 28, 6);
    ctx.fillStyle = "#7e22ce";
    ctx.fill();
    inkStroke(ctx, 2);
    ctx.beginPath();
    ctx.arc(4, 5, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3";
    ctx.fill();
    ctx.fillStyle = "#22140b";
    ctx.fillRect(1, 3, 2, 2);
    ctx.fillRect(5, 3, 2, 2);
    ctx.restore();
  };

  DRAWERS.kit_alquimia = function (ctx) {
    ctx.save();
    ctx.translate(64, 68);
    ctx.beginPath();
    ctx.moveTo(-8, -32); ctx.lineTo(8, -32); ctx.lineTo(8, -14);
    ctx.lineTo(24, 18); ctx.quadraticCurveTo(26, 26, 16, 26);
    ctx.lineTo(-16, 26); ctx.quadraticCurveTo(-26, 26, -24, 18);
    ctx.lineTo(-8, -14); ctx.closePath();
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    inkStroke(ctx, 2.2);
    rrPath(ctx, 18, -16, 12, 36, 6);
    ctx.fillStyle = "#f59e0b";
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.beginPath(); ctx.arc(-4, 12, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(5, 4, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  DRAWERS.kit_forja = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 70);
    ctx.beginPath();
    ctx.moveTo(-34, -8); ctx.lineTo(28, -8); ctx.lineTo(24, 4);
    ctx.lineTo(16, 6); ctx.lineTo(22, 24); ctx.lineTo(-24, 24);
    ctx.lineTo(-16, 6); ctx.lineTo(-22, 2); ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -34, -8, 28, 24, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.save();
    ctx.translate(4, -22);
    ctx.rotate(-0.4);
    ctx.fillStyle = "#784928";
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.fillRect(-3, -6, 6, 30);
    ctx.strokeRect(-3, -6, 6, 30);
    ctx.fillStyle = p.mat.base;
    ctx.fillRect(-14, -14, 28, 12);
    ctx.strokeRect(-14, -14, 28, 12);
    ctx.restore();
    ctx.restore();
  };

  DRAWERS.kit_cozinha = function (ctx) {
    ctx.save();
    ctx.translate(64, 70);
    ctx.beginPath();
    ctx.arc(0, 4, 24, 0, Math.PI * 2);
    ctx.fillStyle = "#3f3f46";
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.ellipse(0, -14, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.save();
    ctx.translate(10, -24);
    ctx.rotate(0.45);
    ctx.fillStyle = "#a47148";
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-2.5, -14, 5, 28);
    ctx.strokeRect(-2.5, -14, 5, 28);
    ctx.restore();
    ctx.restore();
  };

  DRAWERS.kit_cervejeiro = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 66);
    const barrelPath = () => {
      ctx.beginPath();
      ctx.moveTo(-20, -30);
      ctx.quadraticCurveTo(-32, 0, -20, 30);
      ctx.lineTo(20, 30);
      ctx.quadraticCurveTo(32, 0, 20, -30);
      ctx.closePath();
    };
    barrelPath();
    ctx.fillStyle = makeWoodGrad(ctx, -28, 0, 28, 0, p.dna);
    ctx.fill();
    ctx.save(); barrelPath(); ctx.clip(); drawWoodGrainClip(ctx, -28, -30, 56, 60, p.dna.seed); ctx.restore();
    barrelPath();
    inkStroke(ctx, 2.3);
    ctx.fillStyle = "#52525b";
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-25, -18, 50, 6);
    ctx.strokeRect(-25, -18, 50, 6);
    ctx.fillRect(-25, 12, 50, 6);
    ctx.strokeRect(-25, 12, 50, 6);
    ctx.fillStyle = "#d4a443";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.restore();
  };

  DRAWERS.kit_funileiro = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 64);
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const r = i % 2 === 0 ? 30 : 22;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = "#c6923a";
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#22140b";
    ctx.fill();
    ctx.rotate(-0.6);
    ctx.fillStyle = p.mat.base;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-4, -34, 8, 68);
    ctx.strokeRect(-4, -34, 8, 68);
    ctx.restore();
  };

  DRAWERS.kit_ladrao = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 64);
    rrPath(ctx, -26, -12, 52, 42, 6);
    ctx.fillStyle = p.dna.wrapColor;
    ctx.fill();
    inkStroke(ctx, 2.2);
    [-14, -4, 6, 16].forEach((x, idx) => {
      ctx.beginPath();
      ctx.moveTo(x, -12);
      ctx.lineTo(x, -34 + (idx % 2) * 5);
      ctx.lineTo(x + 5, -34 + (idx % 2) * 5);
      ctx.strokeStyle = p.mat.light;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = "#22140b";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });
    ctx.restore();
  };

  DRAWERS.tool_generic = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.beginPath();
    ctx.arc(0, -16, 14, Math.PI, 0);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 3.8;
    ctx.stroke();
    rrPath(ctx, -30, -14, 60, 42, 5);
    ctx.fillStyle = makeWoodGrad(ctx, -30, -14, 30, 28, dna);
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.fillStyle = p.mat.base;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-30, 0, 60, 6);
    ctx.strokeRect(-30, 0, 60, 6);
    ctx.fillStyle = dna.trimColor;
    ctx.fillRect(-6, -3, 12, 12);
    ctx.strokeRect(-6, -3, 12, 12);
    ctx.restore();
  };

  DRAWERS.inst_string = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.55 + p.dna.tilt);
    ctx.fillStyle = p.dna.woodPal[2];
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.fillRect(-4, -44, 8, 42);
    ctx.strokeRect(-4, -44, 8, 42);
    ctx.beginPath();
    ctx.ellipse(0, 14, 21, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = makeWoodGrad(ctx, -21, -12, 21, 40, p.dna);
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.beginPath();
    ctx.arc(0, 10, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = "#22140b";
    ctx.fill();
    ctx.strokeStyle = "#f4e4c1";
    ctx.lineWidth = 1;
    [-2, 0, 2].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, -40);
      ctx.lineTo(x, 28);
      ctx.stroke();
    });
    ctx.restore();
  };

  DRAWERS.inst_wind = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.65 + p.dna.tilt);
    rrPath(ctx, -6, -42, 12, 84, 5);
    ctx.fillStyle = p.dna.variant % 2 === 0 ? "#d4a443" : p.dna.woodPal[1];
    ctx.fill();
    inkStroke(ctx, 2.1);
    for (let y = -22; y <= 24; y += 10) {
      ctx.beginPath();
      ctx.arc(0, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#22140b";
      ctx.fill();
    }
    ctx.restore();
  };

  DRAWERS.inst_drum = function (ctx, p) {
    ctx.save();
    ctx.translate(64, 66);
    ctx.fillStyle = p.dna.clothColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2;
    ctx.fillRect(-26, -16, 52, 34);
    ctx.strokeRect(-26, -16, 52, 34);
    ctx.beginPath();
    ctx.ellipse(0, -16, 26, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f4e4c1";
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.beginPath();
    ctx.ellipse(0, 18, 26, 10, 0, 0, Math.PI);
    ctx.fillStyle = p.dna.clothColor;
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.strokeStyle = "#e5dcc5";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-22, -12);
    ctx.lineTo(-10, 18);
    ctx.lineTo(2, -12);
    ctx.lineTo(14, 18);
    ctx.lineTo(22, -12);
    ctx.stroke();
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     9. DESENHADORES MODULARES — GRUPO E: POÇÕES, BEBIDAS, ORBES, BOMBAS & MAIS
     -------------------------------------------------------------------------- */
  function buildFlaskBodyPath(ctx, shape) {
    ctx.beginPath();
    if (shape === 0) {
      ctx.arc(0, 8, 23, 0, Math.PI * 2);
    } else if (shape === 1) {
      ctx.moveTo(-7, -14); ctx.lineTo(7, -14);
      ctx.lineTo(26, 22); ctx.quadraticCurveTo(26, 30, 16, 30);
      ctx.lineTo(-16, 30); ctx.quadraticCurveTo(-26, 30, -26, 22);
      ctx.closePath();
    } else if (shape === 2) {
      rrPath(ctx, -20, -10, 40, 40, 6);
    } else if (shape === 3) {
      ctx.moveTo(0, -16); ctx.lineTo(24, 8); ctx.lineTo(0, 32); ctx.lineTo(-24, 8); ctx.closePath();
    } else if (shape === 4) {
      rrPath(ctx, -13, -16, 26, 46, 11);
    } else {
      ctx.moveTo(-8, -14); ctx.bezierCurveTo(-28, -4, -26, 28, 0, 30);
      ctx.bezierCurveTo(26, 28, 28, -4, 8, -14); ctx.closePath();
    }
  }

  DRAWERS.potion = function (ctx, p) {
    const dna = p.dna;
    const liq = resolvePotionColor(p.item, dna);
    ctx.save();
    ctx.translate(64, 66);

    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    if (dna.stopperStyle === 0) {
      ctx.fillStyle = "#92400e";
      ctx.fillRect(-6, -38, 12, 11);
      ctx.strokeRect(-6, -38, 12, 11);
    } else if (dna.stopperStyle === 1) {
      ctx.fillStyle = dna.gemColor;
      rrPath(ctx, -9, -37, 18, 13, 4);
      ctx.fill();
      inkStroke(ctx, 1.7);
    } else if (dna.stopperStyle === 2) {
      drawGem(ctx, 0, -34, 6.5, dna.gemShape, shadeHex(liq, 0.25));
    } else {
      ctx.fillStyle = dna.trimColor;
      ctx.fillRect(-8, -36, 16, 9);
      ctx.strokeRect(-8, -36, 16, 9);
      ctx.beginPath();
      ctx.arc(0, -40, 4, 0, Math.PI * 2);
      ctx.strokeStyle = dna.trimColor;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(226,232,240,0.85)";
    ctx.fillRect(-8, -28, 16, 15);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.strokeRect(-8, -28, 16, 15);

    buildFlaskBodyPath(ctx, dna.bottleShape);
    ctx.fillStyle = "rgba(226,232,240,0.62)";
    ctx.fill();
    inkStroke(ctx, 2.2);

    ctx.save();
    buildFlaskBodyPath(ctx, dna.bottleShape);
    ctx.clip();
    const topY = 30 - dna.liquidLevel * 42;
    const lg = ctx.createLinearGradient(0, topY, 0, 32);
    lg.addColorStop(0, shadeHex(liq, 0.36));
    lg.addColorStop(0.55, liq);
    lg.addColorStop(1, shadeHex(liq, -0.36));
    ctx.fillStyle = lg;
    ctx.fillRect(-30, topY, 60, 50);

    ctx.fillStyle = "rgba(255,255,255,0.48)";
    ctx.fillRect(-26, topY, 52, 2.2);

    ctx.fillStyle = "rgba(255,255,255,0.58)";
    dna.bubbles.forEach((b) => {
      if (b.y > topY + 2) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();

    if (dna.hasLabel) {
      rrPath(ctx, -11, 2, 22, 14, 2);
      ctx.fillStyle = "rgba(250, 240, 218, 0.9)";
      ctx.fill();
      ctx.strokeStyle = "#5c3d22";
      ctx.lineWidth = 1.15;
      ctx.stroke();
      drawEmblem(ctx, 0, 9, 4.5, dna.emblemType, "#3d2514");
    }

    ctx.strokeStyle = "rgba(255,255,255,0.68)";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 8, 17, Math.PI * 1.12, Math.PI * 1.38);
    ctx.stroke();
    ctx.restore();
  };

  DRAWERS.poison_vial = function (ctx, p) {
    const dna = p.dna;
    const col = p.elem ? p.elem.main : (dna.variant % 3 === 0 ? "#16a34a" : (dna.variant % 3 === 1 ? "#7e22ce" : "#65a30d"));
    ctx.save();
    ctx.translate(64, 66);

    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.9;
    ctx.fillStyle = "#374151";
    ctx.fillRect(-6, -38, 12, 10);
    ctx.strokeRect(-6, -38, 12, 10);
    ctx.fillStyle = "rgba(226,232,240,0.75)";
    ctx.fillRect(-7, -28, 14, 14);
    ctx.strokeRect(-7, -28, 14, 14);

    buildFlaskBodyPath(ctx, (dna.bottleShape % 4) + 1);
    const g = ctx.createLinearGradient(0, -10, 0, 30);
    g.addColorStop(0, shadeHex(col, 0.35));
    g.addColorStop(0.55, col);
    g.addColorStop(1, shadeHex(col, -0.45));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.2);

    ctx.beginPath();
    ctx.arc(0, 10, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3";
    ctx.fill();
    inkStroke(ctx, 1.35);
    ctx.fillStyle = "#18100c";
    ctx.fillRect(-3.5, 8, 2.5, 2.5);
    ctx.fillRect(1, 8, 2.5, 2.5);
    ctx.fillRect(-2, 13, 4, 1.6);
    ctx.restore();
  };

  DRAWERS.drink_mug = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const isWine = /\b(vinho|champanhe|licor|elixir|cidra|saque)\b/.test(nm) || dna.variant === 2;
    const isSpirit = /\b(rum|whisky|aguardente|conhaque|absinto|gim|vodca|tequila|destilado)\b/.test(nm) || dna.variant === 4;
    ctx.save();

    if (isWine || isSpirit) {
      ctx.translate(64, 66);
      const glassCol = (dna.sem && dna.sem.colorHit && dna.sem.colorHit.hex) ||
        (isSpirit ? "#92400e" : (nm.includes("branco") ? "#a3e635" : (nm.includes("rose") ? "#f472b6" : "#7f1d1d")));
      ctx.fillStyle = dna.gemColor;
      ctx.strokeStyle = "#22140b";
      ctx.lineWidth = 1.9;
      ctx.fillRect(-6, -40, 12, 11);
      ctx.strokeRect(-6, -40, 12, 11);
      ctx.beginPath();
      ctx.moveTo(-6, -30); ctx.lineTo(6, -30); ctx.lineTo(7, -14);
      ctx.quadraticCurveTo(21, -8, 20, 10); ctx.lineTo(19, 30);
      ctx.quadraticCurveTo(0, 34, -19, 30); ctx.lineTo(-20, 10);
      ctx.quadraticCurveTo(-21, -8, -7, -14); ctx.closePath();
      const g = ctx.createLinearGradient(-20, 0, 20, 0);
      g.addColorStop(0, shadeHex(glassCol, 0.25));
      g.addColorStop(0.55, glassCol);
      g.addColorStop(1, shadeHex(glassCol, -0.4));
      ctx.fillStyle = g;
      ctx.fill();
      inkStroke(ctx, 2.2);

      rrPath(ctx, -14, -2, 28, 20, 3);
      ctx.fillStyle = "#f5ebd4";
      ctx.fill();
      ctx.strokeStyle = dna.trimColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      drawEmblem(ctx, 0, 8, 6, dna.emblemType, glassCol);
      ctx.restore();
      return;
    }

    ctx.translate(60, 68);
    ctx.beginPath();
    ctx.arc(20, 4, 13, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 8.4;
    ctx.stroke();
    ctx.strokeStyle = dna.woodPal[1];
    ctx.lineWidth = 4.8;
    ctx.stroke();

    rrPath(ctx, -22, -16, 42, 46, 5);
    ctx.fillStyle = makeWoodGrad(ctx, -22, 0, 20, 0, dna);
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.fillRect(-22, -6, 42, 6); ctx.strokeRect(-22, -6, 42, 6);
    ctx.fillRect(-22, 16, 42, 6); ctx.strokeRect(-22, 16, 42, 6);
    drawEmblem(ctx, -1, 5, 5, dna.emblemType, "#22140b");

    ctx.fillStyle = "#fef3c7";
    [[-12, -18, 10], [0, -22, 12], [12, -18, 10]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      inkStroke(ctx, 1.7);
    });
    ctx.restore();
  };

  DRAWERS.food_meal = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 70);
    ctx.beginPath();
    ctx.ellipse(0, 14, 34, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = dna.trimColor;
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = dna.variant % 2 === 0 ? "#b45309" : "#d97706";
    ctx.fill();
    inkStroke(ctx, 2.1);
    if (dna.variant % 2 === 0) {
      ctx.fillStyle = "#f5f5f4";
      ctx.strokeStyle = "#22140b";
      ctx.lineWidth = 1.7;
      ctx.fillRect(18, -2, 16, 7);
      ctx.strokeRect(18, -2, 16, 7);
    } else {
      ctx.fillStyle = "#16a34a";
      ctx.beginPath(); ctx.arc(-6, -2, 4, 0, Math.PI * 2); ctx.arc(5, 1, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  DRAWERS.bomb = function (ctx, p) {
    const dna = p.dna;
    const sparkCol = p.elem ? p.elem.main : "#f97316";
    ctx.save();
    ctx.translate(64, 70);
    ctx.beginPath();
    ctx.arc(-2, 6, 25, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-10, -4, 4, -2, 6, 27);
    g.addColorStop(0, "#6b7280");
    g.addColorStop(0.55, "#27272a");
    g.addColorStop(1, "#09090b");
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.4);

    ctx.strokeStyle = sparkCol;
    ctx.lineWidth = 3.1;
    ctx.beginPath();
    ctx.arc(-2, 6, 17, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-9, -24, 14, 8);
    ctx.strokeRect(-9, -24, 14, 8);
    ctx.beginPath();
    ctx.moveTo(-2, -24);
    ctx.quadraticCurveTo(8, -38, 22, -32);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2.9;
    ctx.stroke();

    ctx.beginPath(); ctx.arc(24, -31, 8, 0, Math.PI * 2); ctx.fillStyle = sparkCol; ctx.fill();
    ctx.beginPath(); ctx.arc(24, -31, 4, 0, Math.PI * 2); ctx.fillStyle = "#fef08a"; ctx.fill();
    ctx.restore();
  };

  DRAWERS.powder_horn = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 66);
    ctx.beginPath();
    ctx.moveTo(-24, 16);
    ctx.quadraticCurveTo(0, 30, 26, -24);
    ctx.lineTo(18, -28);
    ctx.quadraticCurveTo(-2, 8, -28, 2);
    ctx.closePath();
    const g = ctx.createLinearGradient(-28, 16, 26, -26);
    g.addColorStop(0, dna.wrapColor);
    g.addColorStop(0.55, "#b59264");
    g.addColorStop(1, "#e7d7bc");
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.3);
    ctx.beginPath();
    ctx.ellipse(-26, 9, 5, 9, 0.25, 0, Math.PI * 2);
    ctx.fillStyle = dna.trimColor;
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.restore();
  };

  DRAWERS.ammo_firearm = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    [-18, 0, 18].forEach((x, idx) => {
      const yOff = idx === 1 ? -4 : 4;
      rrPath(ctx, x - 6, yOff - 8, 12, 30, 2);
      ctx.fillStyle = dna.trimColor;
      ctx.fill();
      inkStroke(ctx, 1.9);
      ctx.beginPath();
      ctx.arc(x, yOff - 10, 6, Math.PI, 0);
      ctx.fillStyle = p.mat.base;
      ctx.fill();
      inkStroke(ctx, 1.9);
    });
    ctx.restore();
  };

  DRAWERS.ammo_arrow = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);
    [-10, 0, 10].forEach((x) => {
      ctx.fillStyle = dna.woodPal[1];
      ctx.fillRect(x - 1.5, -34, 3, 68);
      ctx.beginPath();
      ctx.moveTo(x, -44); ctx.lineTo(x + 4.5, -32); ctx.lineTo(x - 4.5, -32); ctx.closePath();
      ctx.fillStyle = p.mat.light;
      ctx.fill();
      inkStroke(ctx, 1.4);
      ctx.beginPath();
      ctx.moveTo(x, 26); ctx.lineTo(x + 5, 36); ctx.lineTo(x, 34); ctx.lineTo(x - 5, 36); ctx.closePath();
      ctx.fillStyle = p.elem ? p.elem.main : dna.clothColor;
      ctx.fill();
    });
    ctx.restore();
  };

  function drawOrbEssenceSymbol(ctx, sym, col) {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 2.3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (sym === "star") {
      drawEmblem(ctx, 0, 0, 15, 2, col);
    } else if (sym === "blade") {
      ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(0, 14); ctx.moveTo(-7, 5); ctx.lineTo(7, 5); ctx.stroke();
    } else if (sym === "shield") {
      ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(11, -8); ctx.quadraticCurveTo(10, 6, 0, 14); ctx.quadraticCurveTo(-10, 6, -11, -8); ctx.closePath(); ctx.stroke();
    } else if (sym === "weave") {
      ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(12, 10); ctx.moveTo(12, -10); ctx.lineTo(-12, 10); ctx.strokeRect(-8, -8, 16, 16); ctx.stroke();
    } else if (sym === "crown") {
      ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(-12, -6); ctx.lineTo(-5, 1); ctx.lineTo(0, -10); ctx.lineTo(5, 1); ctx.lineTo(12, -6); ctx.lineTo(12, 8); ctx.closePath(); ctx.stroke();
    } else if (sym === "diamond") {
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(12, 0); ctx.lineTo(0, 14); ctx.lineTo(-12, 0); ctx.closePath(); ctx.stroke();
    } else if (sym === "hex") {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        if (i === 0) ctx.moveTo(Math.cos(a) * 13, Math.sin(a) * 13);
        else ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (sym === "wing") {
      ctx.beginPath(); ctx.moveTo(-12, 8); ctx.quadraticCurveTo(-8, -12, 14, -10); ctx.quadraticCurveTo(2, -2, 8, 8); ctx.stroke();
    } else if (sym === "knot") {
      ctx.beginPath(); ctx.arc(-5, 0, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(5, 0, 7, 0, Math.PI * 2); ctx.stroke();
    } else if (sym === "wave") {
      ctx.beginPath(); ctx.moveTo(-13, 0); ctx.bezierCurveTo(-6, -14, 6, 14, 13, 0); ctx.stroke();
    } else if (sym === "gear") {
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 9);
        ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.stroke();
      }
    } else if (sym === "eye") {
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(0, -12, 14, 0); ctx.quadraticCurveTo(0, 12, -14, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, -0.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, 0.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  DRAWERS.orb_essence = function (ctx, p) {
    const it = p.item || {};
    const catKey = (it.orbCategory && ORB_ESSENCE_PALETTES[it.orbCategory]) ? it.orbCategory : "universal";
    const ess = ORB_ESSENCE_PALETTES[catKey] || ORB_ESSENCE_PALETTES.universal;
    const rarCol = (p.rarity && p.rarity.accent) || ess.main;
    ctx.save();
    ctx.translate(64, 64);

    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.strokeStyle = rarCol;
    ctx.lineWidth = 3.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-9, -9, 3, 0, 0, 31);
    g.addColorStop(0, ess.hi);
    g.addColorStop(0.42, ess.main);
    g.addColorStop(1, shadeHex(ess.main, -0.52));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.3);

    drawOrbEssenceSymbol(ctx, ess.sym, "rgba(255,255,255,0.9)");
    ctx.restore();
  };

  DRAWERS.herb_branch = function (ctx, p) {
    const dna = p.dna;
    const nm = norm((p.item && p.item.name) || "");
    const foundColKey = Object.keys(HERB_COLORS).find((k) => nm.includes(k)) || "verde";
    const leafCol = HERB_COLORS[foundColKey];
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(dna.tilt * 0.7);

    ctx.beginPath();
    ctx.moveTo(-4, 34);
    ctx.quadraticCurveTo(2, 0, 4, -34);
    ctx.strokeStyle = "#4d7c0f";
    ctx.lineWidth = 4;
    ctx.stroke();

    [[-14, 14, -0.7], [14, 10, 0.7], [-16, -4, -0.6], [16, -8, 0.6], [-10, -22, -0.4], [10, -24, 0.4]].forEach(([x, y, rot]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.5, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = leafCol;
      ctx.fill();
      inkStroke(ctx, 1.7);
      ctx.restore();
    });
    ctx.restore();
  };

  DRAWERS.raw_material = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 68);
    ctx.rotate(dna.tilt);

    ctx.beginPath();
    if (dna.variant % 2 === 0) {
      ctx.moveTo(-26, 18); ctx.lineTo(-16, -24); ctx.lineTo(14, -28);
      ctx.lineTo(30, -2); ctx.lineTo(20, 22);
    } else {
      ctx.moveTo(-28, 12); ctx.lineTo(-18, -16); ctx.lineTo(18, -16);
      ctx.lineTo(28, 12); ctx.lineTo(22, 22); ctx.lineTo(-22, 22);
    }
    ctx.closePath();
    ctx.fillStyle = makeMetalGrad(ctx, -28, -28, 30, 22, p.mat);
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-16, -20); ctx.lineTo(2, 0); ctx.lineTo(20, 18);
    ctx.moveTo(14, -20); ctx.lineTo(2, 0); ctx.lineTo(-24, 16);
    ctx.stroke();
    ctx.restore();
  };

  DRAWERS.chest = function (ctx, p) {
    const dna = p.dna;
    const trim = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 68);

    rrPath(ctx, -32, -8, 64, 34, 4);
    ctx.fillStyle = makeWoodGrad(ctx, -32, -8, 32, 26, dna);
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.beginPath();
    ctx.moveTo(-32, -8);
    ctx.quadraticCurveTo(-30, -30, 0, -30);
    ctx.quadraticCurveTo(30, -30, 32, -8);
    ctx.closePath();
    ctx.fillStyle = dna.woodPal[0];
    ctx.fill();
    inkStroke(ctx, 2.3);

    ctx.fillStyle = trim;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    [-22, 16].forEach((x) => {
      ctx.fillRect(x, -26, 6, 52);
      ctx.strokeRect(x, -26, 6, 52);
    });
    rrPath(ctx, -7, -12, 14, 15, 3);
    ctx.fillStyle = trim;
    ctx.fill();
    inkStroke(ctx, 1.9);
    ctx.fillStyle = "#22140b";
    ctx.beginPath();
    ctx.arc(0, -5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  DRAWERS.key = function (ctx, p) {
    const dna = p.dna;
    const metal = p.grau >= 1 ? "#eab308" : dna.trimColor;
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-Math.PI / 4 + dna.tilt);

    ctx.beginPath();
    ctx.arc(0, -24, 14, 0, Math.PI * 2);
    ctx.strokeStyle = metal;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(0, -24, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -24, 11, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = metal;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.fillRect(-3.5, -10, 7, 50); ctx.strokeRect(-3.5, -10, 7, 50);
    ctx.fillRect(3.5, 20, 12, 5); ctx.strokeRect(3.5, 20, 12, 5);
    ctx.fillRect(3.5, 30, 9, 5); ctx.strokeRect(3.5, 30, 9, 5);
    drawGem(ctx, 0, -24, 4.5, dna.gemShape, p.elem ? p.elem.main : dna.gemColor);
    ctx.restore();
  };

  DRAWERS.rope = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 64);
    [-10, 0, 10].forEach((ox) => {
      ctx.beginPath();
      ctx.ellipse(ox * 0.55, 0, 21, 31, 0.14, 0, Math.PI * 2);
      ctx.strokeStyle = "#22140b";
      ctx.lineWidth = 9.4;
      ctx.stroke();
      ctx.strokeStyle = dna.woodPal[0];
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = shadeHex(dna.woodPal[0], -0.3);
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2.5, 3.5]);
      ctx.stroke();
      ctx.setLineDash([]);
    });
    rrPath(ctx, -26, -6, 52, 12, 4);
    ctx.fillStyle = dna.wrapColor;
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.restore();
  };

  DRAWERS.torch = function (ctx, p) {
    const dna = p.dna;
    const fMain = p.elem ? p.elem.main : "#f97316";
    const fHi = p.elem ? p.elem.light : "#fef08a";
    ctx.save();
    ctx.translate(64, 66);
    ctx.rotate(-0.35 + dna.tilt);

    ctx.beginPath();
    ctx.moveTo(-4, 38); ctx.lineTo(-7, -8); ctx.lineTo(7, -8); ctx.lineTo(4, 38); ctx.closePath();
    ctx.fillStyle = makeWoodGrad(ctx, -7, 0, 7, 0, dna);
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.fillRect(-9, -12, 18, 7);
    ctx.strokeRect(-9, -12, 18, 7);

    ctx.beginPath();
    ctx.moveTo(0, -44); ctx.quadraticCurveTo(18, -24, 9, -11);
    ctx.lineTo(-9, -11); ctx.quadraticCurveTo(-18, -24, 0, -44); ctx.closePath();
    ctx.fillStyle = fMain;
    ctx.fill();
    inkStroke(ctx, 1.9);

    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.quadraticCurveTo(8, -20, 4, -12);
    ctx.lineTo(-4, -12); ctx.quadraticCurveTo(-8, -20, 0, -34); ctx.closePath();
    ctx.fillStyle = fHi;
    ctx.fill();
    ctx.restore();
  };

  DRAWERS.container_pack = function (ctx, p) {
    const dna = p.dna;
    ctx.save();
    ctx.translate(64, 66);
    rrPath(ctx, -26, -22, 52, 52, 10);
    ctx.fillStyle = makeWoodGrad(ctx, -26, -22, 26, 30, dna);
    ctx.fill();
    inkStroke(ctx, 2.4);
    rrPath(ctx, -28, -26, 56, 22, 9);
    ctx.fillStyle = dna.wrapColor;
    ctx.fill();
    inkStroke(ctx, 2.2);
    ctx.fillStyle = dna.trimColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.7;
    ctx.fillRect(-16, -8, 8, 12); ctx.strokeRect(-16, -8, 8, 12);
    ctx.fillRect(8, -8, 8, 12); ctx.strokeRect(8, -8, 8, 12);
    drawEmblem(ctx, 0, 12, 7.5, dna.emblemType, dna.trimColor);
    ctx.restore();
  };

  DRAWERS.lantern_gear = function (ctx, p) {
    const dna = p.dna;
    const glow = p.elem ? p.elem.main : "#f59e0b";
    ctx.save();
    ctx.translate(64, 66);
    ctx.beginPath();
    ctx.arc(0, -34, 7, 0, Math.PI * 2);
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-22, -16); ctx.lineTo(0, -30); ctx.lineTo(22, -16); ctx.closePath();
    ctx.fillStyle = dna.trimColor;
    ctx.fill();
    inkStroke(ctx, 2.1);
    rrPath(ctx, -16, -16, 32, 38, 4);
    const g = ctx.createRadialGradient(0, 2, 3, 0, 2, 24);
    g.addColorStop(0, "#fef9c3");
    g.addColorStop(0.55, glow);
    g.addColorStop(1, shadeHex(glow, -0.35));
    ctx.fillStyle = g;
    ctx.fill();
    inkStroke(ctx, 2.1);
    ctx.fillStyle = dna.wrapColor;
    ctx.strokeStyle = "#22140b";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-20, 22, 40, 8);
    ctx.strokeRect(-20, 22, 40, 8);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     10. CAMADAS EVOLUTIVAS DE RELÍQUIAS (GRAUS I–V) + PASSE TÁTIL v8.1.0
     -------------------------------------------------------------------------- */
  function drawRelicBackAura(ctx, grau, elem) {
    if (grau <= 0) return;
    const col = elem ? elem.main : "#eab308";
    const hi = elem ? elem.light : "#fef08a";

    ctx.save();
    ctx.translate(64, 64);

    if (grau >= 4) {
      ctx.strokeStyle = col;
      ctx.globalAlpha = grau >= 5 ? 0.65 : 0.45;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * 42, Math.sin(a) * 42);
        else ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
      }
      ctx.closePath();
      ctx.stroke();

      if (grau >= 5) {
        ctx.strokeStyle = hi;
        ctx.lineWidth = 1.6;
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 34, Math.sin(a) * 34);
          ctx.lineTo(Math.cos(a) * 52, Math.sin(a) * 52);
          ctx.stroke();
        }
      }
    } else if (grau >= 2) {
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 46);
      g.addColorStop(0, hi);
      g.addColorStop(0.55, col);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = grau >= 3 ? 0.42 : 0.28;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 46, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRelicFrontEvolution(ctx, grau, elem) {
    if (grau <= 0) return;
    const col = elem ? elem.main : "#eab308";
    const hi = elem ? elem.light : "#fef08a";

    ctx.save();
    if (grau >= 2) {
      const sparks = [
        [24, 28, 3.2], [102, 30, 3.0], [26, 96, 2.8], [100, 94, 3.4],
        [64, 18, 3.6], [18, 64, 2.6], [110, 64, 2.6]
      ].slice(0, grau >= 5 ? 7 : (grau >= 4 ? 5 : (grau >= 3 ? 4 : 2)));

      sparks.forEach(([x, y, r]) => drawSparkle(ctx, x, y, r, hi));
    }

    if (grau >= 3) {
      ctx.strokeStyle = grau >= 5 ? "#facc15" : col;
      ctx.lineWidth = 2.4;
      [[10, 10, 1, 1], [118, 10, -1, 1], [10, 118, 1, -1], [118, 118, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * 14);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx * 14, y);
        ctx.stroke();
      });
    }

    ctx.fillStyle = "rgba(18,11,9,0.74)";
    rrPath(ctx, 26, 106, 76, 14, 7);
    ctx.fill();
    ctx.strokeStyle = "#d4a443";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = grau >= 5 ? "#fef08a" : "#facc15";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★".repeat(Math.min(5, grau)), 64, 113.5);
    ctx.restore();
  }

  function applyItemTactilePass(ctx, sprite, mat) {
    const matApi = getMaterials();
    if (!matApi || typeof matApi.applySurface !== "function") return;

    const fam = norm((mat && mat.family) || "");
    let texName = "metal";
    let blend = "overlay";
    let alpha = 0.22;

    if (fam.includes("veget") || /^(bow|crossbow|focus_staff|focus_wand|chest|kit_cervejeiro|inst_string|torch|broom_flying|boat_folding)$/.test(sprite)) {
      texName = "wood";
      blend = "multiply";
      alpha = 0.24;
    } else if (/^(armor_light|boots|gloves|belt|container_pack|bag_holding|coin_pouch|waterskin_canteen|whip|sling|book)$/.test(sprite)) {
      texName = "leather";
      blend = "soft-light";
      alpha = 0.26;
    } else if (fam.includes("geol") || /^(raw_material|gemstone|crystal_cluster|skull_relic|idol_statuette)$/.test(sprite)) {
      texName = "stone";
      blend = "soft-light";
      alpha = 0.24;
    } else if (/^(cloak|clothing|robe_archmage|carpet_rug|scroll|potion|poison_vial|drink_mug|food_meal|herb_branch)$/.test(sprite)) {
      texName = "gouache";
      blend = "multiply";
      alpha = 0.22;
    }

    matApi.applySurface(ctx, texName, {
      x: 9,
      y: 9,
      w: 110,
      h: 110,
      blend,
      alpha,
      scale: 0.42
    });
  }

  /* --------------------------------------------------------------------------
     11. PIPELINE SUPERSAMPLED 256×256, CACHE LRU, API PLUGÁVEL & PONTE CRIATURAS
     -------------------------------------------------------------------------- */
  const loadedPacks = [];

  function buildCacheKey(item, opts, precomputedDna) {
    const o = opts || {};
    const rec = o.relic || null;
    const dna = precomputedDna || computeItemDna(item, o);
    const sprite = (o.spriteType && o.spriteType !== "auto") ? o.spriteType : resolveSpriteType(item, o.def);
    const mat = resolveMaterialColors(item, rec, dna);
    const rar = norm((item && item.rarity) || (item && item.isMagic ? "incomum" : "comum"));
    const grau = Number((rec && rec.grau) || o.grau || 0);
    const elem = norm((rec && rec.element) || o.element || (item && item.element) || "");
    const dark = o.darkBg ? "1" : "0";
    const matApi = getMaterials();
    const mTag = matApi && typeof matApi.getDiagnostics === "function" ? matApi.getDiagnostics().realCount : 0;
    return `v81|${dna.sig}|${sprite}|${mat.base}|${rar}|g${grau}|${elem}|d${dark}|m${mTag}`;
  }

  function renderToCanvas(canvas, item, opts) {
    if (!canvas) return;
    const o = opts || {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rec = o.relic || null;
    const dna = computeItemDna(item, o);
    const sem = dna.sem || {};
    const sprite = (o.spriteType && o.spriteType !== "auto") ? o.spriteType : resolveSpriteType(item, o.def);
    const mat = resolveMaterialColors(item, rec, dna);
    const rarity = resolveRarityStyle(item, rec);
    const grau = Math.max(0, Math.min(5, Number((rec && rec.grau) || o.grau || 0)));
    const elem = resolveElementStyle((rec && rec.element) || o.element, item, dna);

    const W = canvas.width || RENDER_SIZE;
    const H = canvas.height || RENDER_SIZE;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.scale(W / BASE_SIZE, H / BASE_SIZE);

    drawFrameBackground(ctx, BASE_SIZE, BASE_SIZE, rarity, elem, grau, Boolean(o.darkBg), dna);
    if (grau > 0) drawRelicBackAura(ctx, grau, elem);

    const drawer = DRAWERS[sprite] || DRAWERS.lantern_gear;
    const payload = { item: item || {}, mat, rarity, elem, grau, dna };

    ctx.save();
    if (sem.spectral) {
      ctx.globalAlpha = 0.72;
      ctx.shadowColor = "rgba(56, 189, 248, 0.85)";
      ctx.shadowBlur = 10;
    } else if (elem) {
      ctx.shadowColor = elem.glow;
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 2;
    } else {
      ctx.shadowColor = "rgba(28, 16, 8, 0.34)";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 1.5;
      ctx.shadowOffsetY = 3;
    }

    if (sem.twin) {
      ctx.save();
      ctx.translate(64, 64);
      ctx.scale(-0.82, 0.82);
      ctx.translate(-56, -64);
      drawer(ctx, payload);
      ctx.restore();

      ctx.save();
      ctx.translate(64, 64);
      ctx.scale(0.84, 0.84);
      ctx.translate(-70, -64);
      drawer(ctx, payload);
      ctx.restore();
    } else {
      drawer(ctx, payload);
    }
    ctx.restore();

    applyItemTactilePass(ctx, sprite, mat);

    ctx.save();
    const sheen = ctx.createLinearGradient(12, 12, 92, 92);
    sheen.addColorStop(0, "rgba(255,255,255,0.16)");
    sheen.addColorStop(0.42, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(0,0,0,0.08)");
    ctx.fillStyle = sheen;
    ctx.fillRect(9, 9, 110, 110);
    ctx.restore();

    if (sem.effect) drawSemanticFrontEffect(ctx, sem.effect, dna);
    if (grau > 0) drawRelicFrontEvolution(ctx, grau, elem);
    ctx.restore();
  }

  function renderRawSilhouette(ctx, spriteKey, item, opts) {
    if (!ctx) return false;
    const o = opts || {};
    const dna = computeItemDna(item || { name: spriteKey }, o);
    const mat = resolveMaterialColors(item || {}, null, dna);
    const rarity = resolveRarityStyle(item || {}, null);
    const elem = resolveElementStyle(o.element, item, dna);
    const key = DRAWERS[spriteKey] ? spriteKey : resolveSpriteType(item || {}, o.def);
    const drawer = DRAWERS[key];
    if (!drawer) return false;
    drawer(ctx, { item: item || {}, mat, rarity, elem, grau: 0, dna });
    return true;
  }

  function getItemDataUrl(item, opts) {
    const o = opts || {};
    const dna = computeItemDna(item, o);
    const key = buildCacheKey(item, o, dna);
    if (dataUrlCache.has(key)) return dataUrlCache.get(key);

    const cv = global.document && typeof global.document.createElement === "function"
      ? global.document.createElement("canvas")
      : null;
    if (!cv) return "";

    cv.width = RENDER_SIZE;
    cv.height = RENDER_SIZE;
    renderToCanvas(cv, item, o);

    const url = cv.toDataURL("image/png");
    if (dataUrlCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = dataUrlCache.keys().next().value;
      if (oldestKey) dataUrlCache.delete(oldestKey);
    }
    dataUrlCache.set(key, url);
    return url;
  }

  function escAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderThumbHtml(item, opts) {
    const o = opts || {};
    const size = Math.max(24, parseInt(o.size, 10) || 40);
    const src = getItemDataUrl(item, o);
    if (!src) return "";
    const alt = escAttr((item && item.name) || "Item");
    const cls = escAttr(o.className || "item-art-thumb");
    return `<img src="${src}" alt="${alt}" width="${size}" height="${size}" class="${cls}" style="width:${size}px; height:${size}px; border-radius:6px; flex-shrink:0; object-fit:contain; display:block; box-shadow:0 1px 3px rgba(0,0,0,0.22);">`;
  }

  function getCreatureDataUrl(monster, opts) {
    const cApi = global.LIVRO_ALMA_CREATURE_ART || null;
    if (cApi && typeof cApi.getCreatureDataUrl === "function") return cApi.getCreatureDataUrl(monster, opts);
    return "";
  }

  function renderCreatureThumbHtml(monster, opts) {
    const cApi = global.LIVRO_ALMA_CREATURE_ART || null;
    if (cApi && typeof cApi.renderThumbHtml === "function") return cApi.renderThumbHtml(monster, opts);
    return "";
  }

  function renderCreatureToCanvas(canvas, monster, opts) {
    const cApi = global.LIVRO_ALMA_CREATURE_ART || null;
    if (cApi && typeof cApi.renderToCanvas === "function") cApi.renderToCanvas(canvas, monster, opts);
  }

  function clearCache() {
    dataUrlCache.clear();
    if (global.LIVRO_ALMA_CREATURE_ART && typeof global.LIVRO_ALMA_CREATURE_ART.clearCache === "function") {
      global.LIVRO_ALMA_CREATURE_ART.clearCache();
    }
  }

  const HELPERS = {
    rrPath,
    inkStroke,
    makeMetalGrad,
    makeWoodGrad,
    drawDamascusOverlay,
    drawDragonScalesClip,
    drawLeatherStitching,
    drawWoodGrainClip,
    drawFabricFoldsClip,
    drawCrossHatchClip,
    drawAgedCracks,
    drawGem,
    drawEmblem,
    drawSparkle,
    shadeHex,
    tintHex,
    hexToRgb,
    norm,
    hashFnv1a,
    makeRng,
    resolvePotionColor
  };

  /* --------------------------------------------------------------------------
     12. EXPORTAÇÃO PÚBLICA & REGISTRO DE PACKS (`LIVRO_ALMA_ART` v8.1.0)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "8.1.0",
    BASE_SIZE,
    RENDER_SIZE,
    RARITY_STYLES,
    ELEMENT_STYLES,
    HERB_COLORS,
    ORB_ESSENCE_PALETTES,
    MOTIFS,
    EFFECTS,
    SPRITE_LABELS,
    HELPERS,
    DRAWER_KEYS: Object.keys(DRAWERS),
    LOADED_PACKS: loadedPacks,

    registerDrawers(newDrawers, newLabels, packMeta) {
      if (!newDrawers || typeof newDrawers !== "object") return 0;
      let count = 0;
      Object.keys(newDrawers).forEach((key) => {
        if (typeof newDrawers[key] === "function") {
          DRAWERS[key] = newDrawers[key];
          count++;
        }
      });
      if (newLabels && typeof newLabels === "object") {
        Object.keys(newLabels).forEach((key) => {
          if (newLabels[key]) SPRITE_LABELS[key] = String(newLabels[key]);
        });
      }
      if (packMeta && packMeta.id && !loadedPacks.some((p) => p.id === packMeta.id)) {
        loadedPacks.push({
          id: String(packMeta.id),
          label: String(packMeta.label || packMeta.id),
          count,
          version: String(packMeta.version || "8.1.0")
        });
      }
      API.DRAWER_KEYS = Object.keys(DRAWERS);
      dataUrlCache.clear();
      return count;
    },

    hasDrawer: (key) => Boolean(key && DRAWERS[key]),
    getStats: () => ({
      version: API.VERSION,
      drawerCount: Object.keys(DRAWERS).length,
      labelCount: Object.keys(SPRITE_LABELS).length,
      materialsActive: Boolean(getMaterials()),
      cacheSize: dataUrlCache.size,
      packs: loadedPacks.slice()
    }),

    extractSemanticTraits,
    computeItemDna,
    resolveSpriteType,
    resolveMaterialColors,
    resolveRarityStyle,
    resolveElementStyle,
    renderToCanvas,
    renderRawSilhouette,
    getItemDataUrl,
    renderThumbHtml,
    getCreatureDataUrl,
    renderCreatureThumbHtml,
    renderCreatureToCanvas,
    clearCache
  };

  global.LIVRO_ALMA_ART = API;
})(window);
