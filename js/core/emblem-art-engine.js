/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 3, ENTREGA 3.1: MOTOR PROCEDURAL DE EMBLEMAS,
   BRASÕES HERÁLDICOS, SELOS DE CERA & PLACAS COM TEXTURAS REAIS (CAMINHO C)
   Arquivo: js/core/emblem-art-engine.js
   Exportação Global: window.LIVRO_ALMA_EMBLEM_ART
   Integração opcional automática:
     - window.LIVRO_ALMA_MATERIALS    (texturas reais: wood, metal, gouache, stone)
     - window.LIVRO_ALMA_CREATURE_ART (180 arquétipos para cargas animais/monstros)
     - window.LIVRO_ALMA_ART          (auxiliares/referências de itens)
   Tecnologia:
     - 100% Canvas 2D Procedural HiDPI (256×256 interno em coordenadas 128×128)
     - 8 molduras temáticas + 9 partições heráldicas + 24 cargas nativas
     - Cache LRU em memória (1.000 entradas)
   ============================================================================ */

(function (global) {
  "use strict";

  const BASE_SIZE = 128;
  const RENDER_SIZE = 256;
  const MAX_CACHE_ENTRIES = 1000;
  const emblemCache = new Map();

  function getMaterials() {
    return global.LIVRO_ALMA_MATERIALS || null;
  }

  /* --------------------------------------------------------------------------
     1. ESMALTES HERÁLDICOS, METAIS, MADEIRAS & PALETAS DE CERA
     -------------------------------------------------------------------------- */
  const TINCTURES = {
    gules:   { name: "Gules",   main: "#991b1b", hi: "#dc2626", lo: "#450a0a", isMetal: false },
    azure:   { name: "Azure",   main: "#1e3a8a", hi: "#2563eb", lo: "#0f172a", isMetal: false },
    vert:    { name: "Vert",    main: "#166534", hi: "#16a34a", lo: "#052e16", isMetal: false },
    sable:   { name: "Sable",   main: "#1f242d", hi: "#475569", lo: "#090b10", isMetal: false },
    purpure: { name: "Purpure", main: "#581c87", hi: "#9333ea", lo: "#2e1065", isMetal: false },
    tenne:   { name: "Tenne",   main: "#9a3412", hi: "#ea580c", lo: "#431407", isMetal: false },
    murrey:  { name: "Murrey",  main: "#881337", hi: "#be123c", lo: "#4c0519", isMetal: false },
    teal:    { name: "Teal",    main: "#115e59", hi: "#0d9488", lo: "#042f2e", isMetal: false },
    or:      { name: "Or",      main: "#d4a443", hi: "#fef08a", lo: "#785315", isMetal: true  },
    argent:  { name: "Argent",  main: "#e2e8f0", hi: "#ffffff", lo: "#94a3b8", isMetal: true  }
  };

  const TINCTURE_COLOR_HINTS = [
    { rx: /\b(vermelh|rubr|carmesim|sangue|escarlat|fogo|chama|brasa|rubi|red|crimson|blood|fire)\b/,  key: "gules"   },
    { rx: /\b(azul|safir|celest|marinh|oceano|agua|gelo|rio|porto|blue|azure|sapphire|sea)\b/,          key: "azure"   },
    { rx: /\b(verd|esmerald|florest|bosque|folha|musgo|druida|cacador|green|emerald|forest)\b/,         key: "vert"    },
    { rx: /\b(negr|pret|sombr|noite|corvo|obsidian|ferro|morte|ocult|black|shadow|night|dark)\b/,       key: "sable"   },
    { rx: /\b(purpur|rox|violet|arcan|mago|mistico|ametist|astral|purple|violet|arcane)\b/,             key: "purpure" },
    { rx: /\b(laranj|cobre|bronze|ferrug|forja|ambar|outono|orange|copper|bronze|forge)\b/,             key: "tenne"   },
    { rx: /\b(vinho|borgonha|carmim|taverna|barril|cerveja|rosa|wine|burgundy|rose)\b/,                 key: "murrey"  },
    { rx: /\b(turquesa|jade|maresia|sereia|coral|teal|jade|turquoise)\b/,                               key: "teal"    },
    { rx: /\b(ouro|dourad|sol|solar|coroa|rei|rainha|imperial|gold|golden|sun)\b/,                      key: "or"      },
    { rx: /\b(prata|pratead|branc|lua|lunar|neve|marfim|platina|silver|white|moon|ivory)\b/,            key: "argent"  }
  ];

  const WOOD_PALETTES = [
    { hi: "#9c6b3b", main: "#6b4423", lo: "#3b220e", trim: "#c6923a" },
    { hi: "#7c583c", main: "#4f3624", lo: "#291a10", trim: "#94a3b8" },
    { hi: "#b07b42", main: "#7c4f24", lo: "#45290f", trim: "#d4a443" },
    { hi: "#6e5a4f", main: "#473a33", lo: "#241d19", trim: "#b87333" }
  ];

  const WAX_PALETTES = [
    { hi: "#dc2626", main: "#991b1b", lo: "#450a0a", ink: "#fca5a5" },
    { hi: "#9333ea", main: "#581c87", lo: "#2e1065", ink: "#e9d5ff" },
    { hi: "#15803d", main: "#166534", lo: "#052e16", ink: "#bbf7d0" },
    { hi: "#ca8a04", main: "#854d0e", lo: "#422006", ink: "#fef08a" },
    { hi: "#334155", main: "#1e293b", lo: "#090d16", ink: "#cbd5e1" }
  ];

  const FRAME_TYPES = [
    "tavern_sign",
    "shop_sign",
    "shield_heater",
    "shield_kite",
    "shield_round",
    "guild_medallion",
    "wax_seal",
    "banner_pennant"
  ];

  const FIELD_DIVISIONS = [
    "solid",
    "per_pale",
    "per_fess",
    "quarterly",
    "per_bend",
    "chevron",
    "saltire",
    "cross",
    "gyronny"
  ];

  const CHARGE_LABELS = {
    crown:            "Coroa Real",
    crossed_swords:   "Espadas Cruzadas",
    mug_tankard:      "Caneca de Cerveja",
    anvil_hammer:     "Bigorna & Martelo",
    cauldron_potion:  "Caldeirão / Poção",
    arcane_eye:       "Olho Arcano",
    sun_burst:        "Sol Radiante",
    crescent_moon:    "Lua Crescente & Estrelas",
    oak_tree:         "Árvore Ancestral",
    anchor:           "Âncora Marinha",
    scales_justice:   "Balança da Justiça",
    skull_crossbones: "Crânio & Ossos",
    chalice:          "Cálice / Taça",
    compass_rose:     "Rosa dos Ventos",
    book_quill:       "Grimório & Pena",
    key_lock:         "Chave Mestra",
    coin_stack:       "Moedas & Tesouro",
    flame_torch:      "Chama / Tocha",
    tower_castle:     "Torre / Fortaleza",
    dagger_cloak:     "Adaga das Sombras",
    harp_lute:        "Harpa / Alaúde",
    shield_star:      "Estrela Guardiã",
    hourglass:        "Ampulheta",
    paw_claw:         "Garra / Pata Feral"
  };

  /* --------------------------------------------------------------------------
     2. NORMALIZAÇÃO, HASH DETERMINÍSTICO, PRNG & UTILITÁRIOS DE COR/DESENHO
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function hashFnv1a(str) {
    const s = String(str || "emblem_alma");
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

  function inkStroke(ctx, w, col) {
    ctx.strokeStyle = col || "#160d08";
    ctx.lineWidth = w || 2.0;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function rrPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 4, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y); ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawSparkle(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color || "#fef08a";
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.8);
    ctx.lineTo(x + r * 0.42, y - r * 0.42);
    ctx.lineTo(x + r * 1.8, y);
    ctx.lineTo(x + r * 0.42, y + r * 0.42);
    ctx.lineTo(x, y + r * 1.8);
    ctx.lineTo(x - r * 0.42, y + r * 0.42);
    ctx.lineTo(x - r * 1.8, y);
    ctx.lineTo(x - r * 0.42, y - r * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     3. LEITOR SEMÂNTICO: DETECTA MOLDURA, TINTURAS, PARTIÇÃO & CARGA CENTRAL
     -------------------------------------------------------------------------- */
  function detectFrameType(text, opts) {
    const o = opts || {};
    if (o.frame && FRAME_TYPES.includes(o.frame)) return o.frame;
    const kind = norm(o.kind || o.category || "");
    const t = `${kind} ${text}`;

    if (/\b(taverna|estalagem|pousada|taberna|cervejaria|pub|inn|tavern|alehouse)\b/.test(t)) return "tavern_sign";
    if (/\b(loja|emporio|ferreiro|forja|boticario|alquimista|mercado|alfaiate|joalheria|armaria|shop|smithy|apothecary|store)\b/.test(t)) return "shop_sign";
    if (/\b(selo|carta|lacre|contrato|sociedade secreta|culto|sindicato|ladroes|assassinos|seal|wax|syndicate|secret)\b/.test(t)) return "wax_seal";
    if (/\b(guilda|liga|companhia|consorcio|circulo|academia|colegio|guild|company|academy|circle)\b/.test(t)) return "guild_medallion";
    if (/\b(cla\b|tribo|horda|bando|corsario|pirata|norte|viking|clan|tribe|horde|band)\b/.test(t)) return "shield_round";
    if (/\b(legiao|exercito|guarda|companhia mercenaria|cruzada|estandarte|bandeira|banner|army|legion|order)\b/.test(t)) return "banner_pennant";
    if (/\b(ordem|templario|paladino|cavaleiros|inquisicao|vigilia|crusade|knight)\b/.test(t)) return "shield_kite";
    return "shield_heater";
  }

  function detectCreatureCharge(text) {
    const cArt = global.LIVRO_ALMA_CREATURE_ART;
    if (!cArt || typeof cArt.resolveArchetype !== "function") return null;

    const heraldicCreatureRx = /\b(dragao|dragon|grifo|griffon|hipogrifo|leao|lion|lobo|wolf|aguia|eagle|coruja|owl|corvo|raven|urso|bear|javali|boar|cervo|deer|alce|elk|unicornio|unicorn|pegaso|pegasus|fenix|phoenix|serpente|cobra|vibora|hidra|hydra|polvo|kraken|tubarao|shark|baleia|whale|escorpiao|scorpion|aranha|spider|rato|rat|suricato|raposa|fox|touro|bull|bisao|cabra|bode|carneiro|elefante|mamute|cavalo|corcel|pesadelo|morcego|bat|sapo|toad|tartaruga|turtle|crocodilo|pantera|tigre|tiger|lince|minotauro|esfinge|manticora|quimera|gargula|beholder|observador|abolete|mimico|tarrasque|goblin|orc|anjo|demonio|diabo|vampiro|lich|esqueleto|fantasma|fada|pixie|sereia|tritao|besouro|vespa|abelha|mariposa|caranguejo|tiranossauro|triceratops)\b/;
    const match = text.match(heraldicCreatureRx);
    if (!match) return null;

    const fakeMonster = { name: text, type: "monstruosidade", cr: 4 };
    const arch = cArt.resolveArchetype(fakeMonster);
    if (!arch || arch === "humanoid" || arch === "monstrosity") return null;
    return { archetype: arch, keyword: match[1], monster: fakeMonster };
  }

  function detectNativeCharge(text, rng) {
    if (/\b(coroa|rei|rainha|imperio|reino|nobre|monarca|trono|barao|duque|crown|king|queen|royal)\b/.test(text)) return "crown";
    if (/\b(espada|lamina|guerreiro|exercito|legiao|gladiador|duelo|lanca|machado|armaria|sword|blade|warrior)\b/.test(text)) return "crossed_swords";
    if (/\b(caneca|cerveja|hidromel|barril|taverna|bebado|estalagem|taberna|pousada|mug|ale|beer|tavern|inn)\b/.test(text)) return "mug_tankard";
    if (/\b(bigorna|martelo|forja|ferreiro|metal|aco|ferro|anao|armadura|anvil|hammer|smith|forge)\b/.test(text)) return "anvil_hammer";
    if (/\b(caldeirao|pocao|alquim|boticario|elixir|veneno|erva|frasco|potion|alchemy|cauldron|apothecary)\b/.test(text)) return "cauldron_potion";
    if (/\b(olho|visao|oraculo|vidente|vigia|observa|arcano|oculto|espirito|eye|oracle|watcher)\b/.test(text)) return "arcane_eye";
    if (/\b(sol|solar|aurora|alvorada|luz|radiante|dia|amanhecer|sun|dawn|radiant|light)\b/.test(text)) return "sun_burst";
    if (/\b(lua|lunar|noite|estrela|eclipse|meia-noite|prata|crepusculo|moon|star|night|lunar)\b/.test(text)) return "crescent_moon";
    if (/\b(arvore|carvalho|bosque|floresta|folha|raiz|druida|verde|selva|tree|oak|forest|grove)\b/.test(text)) return "oak_tree";
    if (/\b(ancora|mar|porto|navio|vela|corsario|pirata|marinheiro|costa|ilha|anchor|sea|ship|port|pirate)\b/.test(text)) return "anchor";
    if (/\b(balanca|justica|lei|tribunal|juiz|ordem|magistrado|mercador|comercio|scale|justice|law|merchant)\b/.test(text)) return "scales_justice";
    if (/\b(cranio|caveira|morte|osso|necrom|tumulo|cripta|cemiterio|ceifador|skull|death|bone|crypt)\b/.test(text)) return "skull_crossbones";
    if (/\b(calice|taca|vinho|sangue|banquete|graal|adega|chalice|cup|wine|goblet)\b/.test(text)) return "chalice";
    if (/\b(bussola|rosa dos ventos|naveg|explorador|viajante|cartograf|horizonte|estrada|compass|explorer|traveler)\b/.test(text)) return "compass_rose";
    if (/\b(livro|grimorio|biblioteca|academia|sabio|erudito|escrev|pena|pergaminho|mago|book|tome|library|mage)\b/.test(text)) return "book_quill";
    if (/\b(chave|cofre|porta|fechadura|segredo|banco|tesoureiro|key|vault|lock|bank)\b/.test(text)) return "key_lock";
    if (/\b(moeda|ouro|tesouro|fortuna|riqueza|bolsa|emporio|loja|mercado|coin|gold|treasure|shop)\b/.test(text)) return "coin_stack";
    if (/\b(chama|fogo|tocha|brasa|fogueira|lanterna|farol|cinza|flame|fire|torch|lantern)\b/.test(text)) return "flame_torch";
    if (/\b(torre|castelo|fortaleza|muralha|basti|cidadela|guarda|ponte|tower|castle|fort|keep|citadel)\b/.test(text)) return "tower_castle";
    if (/\b(adaga|punhal|sombra|ladino|assassino|ladrao|capuz|silencio|sindicato|dagger|rogue|assassin|thief)\b/.test(text)) return "dagger_cloak";
    if (/\b(harpa|alaude|lira|bardo|musica|canto|teatro|menestrel|harp|lute|bard|music)\b/.test(text)) return "harp_lute";
    if (/\b(escudo|protecao|guardiao|vigilia|paladino|sentinela|defensor|shield|guardian|watch)\b/.test(text)) return "shield_star";
    if (/\b(ampulheta|tempo|destino|relogio|areia|cronos|etern|hourglass|time|clock)\b/.test(text)) return "hourglass";
    if (/\b(garra|pata|fera|cacador|presa|selvagem|rastreador|claw|paw|beast|hunter)\b/.test(text)) return "paw_claw";

    const keys = Object.keys(CHARGE_LABELS);
    return keys[Math.floor(rng() * keys.length)];
  }

  function extractEmblemSpecs(entity, opts) {
    const o = opts || {};
    const ent = typeof entity === "string" ? { name: entity } : (entity || {});
    const rawName = ent.name || ent.title || o.name || "Brasão do Reino";
    const extraTxt = `${ent.type || ""} ${ent.kind || ""} ${ent.category || ""} ${ent.theme || ""} ${ent.subtitle || ""} ${ent.desc || ""}`.slice(0, 260);
    const fullNorm = norm(`${rawName} ${extraTxt}`);
    const nameNorm = norm(rawName);

    const seed = hashFnv1a(`${ent.id || ""}|${rawName}|${o.frame || ""}|${o.charge || ""}|${o.division || ""}`);
    const rng = makeRng(seed);

    const frame = detectFrameType(fullNorm, o);

    const colorKeys = Object.keys(TINCTURES).filter((k) => !TINCTURES[k].isMetal);
    const metalKeys = ["or", "argent"];
    const hit1 = TINCTURE_COLOR_HINTS.find((h) => h.rx.test(nameNorm)) ||
                 TINCTURE_COLOR_HINTS.find((h) => h.rx.test(fullNorm)) || null;

    let primaryKey = (o.primary && TINCTURES[o.primary]) ? o.primary : (hit1 ? hit1.key : colorKeys[Math.floor(rng() * colorKeys.length)]);
    let secondaryKey = (o.secondary && TINCTURES[o.secondary]) ? o.secondary : null;

    if (!secondaryKey) {
      if (TINCTURES[primaryKey].isMetal) {
        secondaryKey = colorKeys[Math.floor(rng() * colorKeys.length)];
      } else {
        secondaryKey = metalKeys[Math.floor(rng() * metalKeys.length)];
      }
    }
    if (secondaryKey === primaryKey) {
      secondaryKey = primaryKey === "or" ? "gules" : "or";
    }

    const metalKey = TINCTURES[primaryKey].isMetal ? primaryKey : (TINCTURES[secondaryKey].isMetal ? secondaryKey : "or");
    const colorKey = !TINCTURES[primaryKey].isMetal ? primaryKey : (!TINCTURES[secondaryKey].isMetal ? secondaryKey : "gules");

    const division = (o.division && FIELD_DIVISIONS.includes(o.division))
      ? o.division
      : FIELD_DIVISIONS[Math.floor(rng() * FIELD_DIVISIONS.length)];

    let chargeKind = "native";
    let chargeKey = null;
    let creatureRef = null;

    if (o.charge && CHARGE_LABELS[o.charge]) {
      chargeKey = o.charge;
    } else if (o.creatureArchetype && global.LIVRO_ALMA_CREATURE_ART && global.LIVRO_ALMA_CREATURE_ART.hasArchetype(o.creatureArchetype)) {
      chargeKind = "creature";
      chargeKey = o.creatureArchetype;
      creatureRef = { archetype: o.creatureArchetype, monster: { name: rawName, type: "monstruosidade", cr: 5 } };
    } else {
      const cHit = detectCreatureCharge(nameNorm);
      if (cHit && o.useCreatureArt !== false) {
        chargeKind = "creature";
        chargeKey = cHit.archetype;
        creatureRef = cHit;
      } else {
        chargeKey = detectNativeCharge(fullNorm, rng);
      }
    }

    const woodPal = WOOD_PALETTES[Math.floor(rng() * WOOD_PALETTES.length)];
    const waxPal = WAX_PALETTES[Math.floor(rng() * WAX_PALETTES.length)];
    const hasLaurel = o.laurel != null ? Boolean(o.laurel) : (frame === "guild_medallion" || /\b(imperial|real|academia|guilda|senado|conselho|ordem)\b/.test(fullNorm));
    const hasRibbon = o.ribbon != null ? Boolean(o.ribbon) : (frame === "shield_heater" || frame === "shield_kite" || frame === "guild_medallion");
    const motto = o.motto != null ? String(o.motto) : (ent.motto ? String(ent.motto) : "");

    return {
      seed,
      sig: `${seed.toString(36)}_${frame}_${division}_${chargeKind}_${chargeKey}`,
      rawName,
      frame,
      division,
      primary: TINCTURES[primaryKey],
      secondary: TINCTURES[secondaryKey],
      metal: TINCTURES[metalKey],
      color: TINCTURES[colorKey],
      woodPal,
      waxPal,
      chargeKind,
      chargeKey,
      creatureRef,
      hasLaurel,
      hasRibbon,
      motto
    };
  }

  /* --------------------------------------------------------------------------
     4. GEOMETRIA DAS 8 MOLDURAS, TEXTURA REAL DE MADEIRA & PARTIÇÕES
     -------------------------------------------------------------------------- */
  function traceShieldHeaterPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(22, 16);
    ctx.quadraticCurveTo(64, 11, 106, 16);
    ctx.lineTo(106, 56);
    ctx.bezierCurveTo(106, 88, 86, 106, 64, 116);
    ctx.bezierCurveTo(42, 106, 22, 88, 22, 56);
    ctx.closePath();
  }

  function traceShieldKitePath(ctx) {
    ctx.beginPath();
    ctx.moveTo(26, 22);
    ctx.quadraticCurveTo(64, 10, 102, 22);
    ctx.bezierCurveTo(104, 54, 86, 94, 64, 118);
    ctx.bezierCurveTo(42, 94, 24, 54, 26, 22);
    ctx.closePath();
  }

  function traceShieldRoundPath(ctx) {
    ctx.beginPath();
    ctx.arc(64, 64, 46, 0, Math.PI * 2);
  }

  function traceMedallionPath(ctx) {
    ctx.beginPath();
    ctx.arc(64, 62, 41, 0, Math.PI * 2);
  }

  function traceBannerPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(24, 22);
    ctx.lineTo(104, 22);
    ctx.lineTo(104, 96);
    ctx.lineTo(64, 116);
    ctx.lineTo(24, 96);
    ctx.closePath();
  }

  function traceTavernBoardPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(18, 36);
    ctx.quadraticCurveTo(64, 28, 110, 36);
    ctx.lineTo(114, 46);
    ctx.lineTo(114, 98);
    ctx.lineTo(106, 108);
    ctx.quadraticCurveTo(64, 114, 22, 108);
    ctx.lineTo(14, 98);
    ctx.lineTo(14, 46);
    ctx.closePath();
  }

  function traceShopBoardPath(ctx) {
    rrPath(ctx, 16, 34, 96, 74, 10);
  }

  function traceWaxSealPath(ctx, seed) {
    const rng = makeRng((seed ^ 0x55aa) >>> 0);
    const pts = 28;
    ctx.beginPath();
    for (let i = 0; i < pts; i++) {
      const a = (i * Math.PI * 2) / pts;
      const wobble = 46 + (rng() - 0.5) * 8 + Math.sin(a * 5) * 2.2;
      const px = 64 + Math.cos(a) * wobble;
      const py = 64 + Math.sin(a) * wobble;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawWoodPlanksClip(ctx, x, y, w, h, woodPal, seed) {
    const rng = makeRng((seed ^ 0x31a9) >>> 0);
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, woodPal.hi);
    g.addColorStop(0.5, woodPal.main);
    g.addColorStop(1, woodPal.lo);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Textura real de carvalho v8.1
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      matApi.applySurface(ctx, "wood", { x, y, w, h, blend: "multiply", alpha: 0.44, scale: 0.34 });
    }

    ctx.strokeStyle = "rgba(18, 10, 5, 0.52)";
    ctx.lineWidth = 1.6;
    for (let py = y + 22; py < y + h - 8; py += 22) {
      ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke();
    }

    ctx.strokeStyle = "rgba(255, 232, 195, 0.12)";
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 12; i++) {
      const gy = y + 4 + rng() * (h - 8);
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.bezierCurveTo(x + w * 0.33, gy + (rng() - 0.5) * 6, x + w * 0.66, gy + (rng() - 0.5) * 6, x + w, gy);
      ctx.stroke();
    }
  }

  function drawHeraldicField(ctx, sp) {
    const c1 = sp.primary;
    const c2 = sp.secondary;

    const bg = ctx.createLinearGradient(16, 14, 112, 116);
    bg.addColorStop(0, c1.hi);
    bg.addColorStop(0.55, c1.main);
    bg.addColorStop(1, c1.lo);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, BASE_SIZE, BASE_SIZE);

    const fg = ctx.createLinearGradient(16, 14, 112, 116);
    fg.addColorStop(0, c2.hi);
    fg.addColorStop(0.55, c2.main);
    fg.addColorStop(1, c2.lo);
    ctx.fillStyle = fg;

    switch (sp.division) {
      case "per_pale":
        ctx.fillRect(64, 0, 64, 128);
        break;
      case "per_fess":
        ctx.fillRect(0, 62, 128, 66);
        break;
      case "quarterly":
        ctx.fillRect(64, 0, 64, 62);
        ctx.fillRect(0, 62, 64, 66);
        break;
      case "per_bend":
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(128, 0); ctx.lineTo(128, 128); ctx.closePath(); ctx.fill();
        break;
      case "chevron":
        ctx.beginPath();
        ctx.moveTo(0, 86); ctx.lineTo(64, 38); ctx.lineTo(128, 86);
        ctx.lineTo(128, 108); ctx.lineTo(64, 60); ctx.lineTo(0, 108); ctx.closePath();
        ctx.fill();
        break;
      case "saltire":
        ctx.save();
        ctx.strokeStyle = fg; ctx.lineWidth = 18;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(128, 128); ctx.moveTo(128, 0); ctx.lineTo(0, 128); ctx.stroke();
        ctx.restore();
        break;
      case "cross":
        ctx.fillRect(55, 0, 18, 128);
        ctx.fillRect(0, 53, 128, 18);
        break;
      case "gyronny":
        for (let i = 0; i < 8; i += 2) {
          const a0 = (i * Math.PI) / 4;
          const a1 = ((i + 1) * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(64, 62);
          ctx.lineTo(64 + Math.cos(a0) * 90, 62 + Math.sin(a0) * 90);
          ctx.lineTo(64 + Math.cos(a1) * 90, 62 + Math.sin(a1) * 90);
          ctx.closePath();
          ctx.fill();
        }
        break;
      case "solid":
      default:
        break;
    }

    // Textura tátil no campo heráldico (metal martelado em escudos / guache em estandartes)
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      if (sp.frame === "banner_pennant") {
        matApi.applySurface(ctx, "gouache", { x: 0, y: 0, w: BASE_SIZE, h: BASE_SIZE, blend: "multiply", alpha: 0.34, scale: 0.38 });
      } else {
        matApi.applySurface(ctx, "metal", { x: 0, y: 0, w: BASE_SIZE, h: BASE_SIZE, blend: "overlay", alpha: 0.34, scale: 0.34 });
      }
    }

    const sheen = ctx.createLinearGradient(0, 12, 0, 72);
    sheen.addColorStop(0, "rgba(255,255,255,0.20)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, BASE_SIZE, 74);
  }

  function drawHangingSignHardware(ctx, isShop, trimCol) {
    ctx.save();
    rrPath(ctx, 8, 11, 112, 6, 3);
    ctx.fillStyle = "#27272a"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.beginPath(); ctx.arc(118, 14, 5, 0, Math.PI * 2);
    ctx.fillStyle = isShop ? trimCol : "#3f3f46"; ctx.fill(); inkStroke(ctx, 1.6);

    [34, 94].forEach((cx) => {
      ctx.strokeStyle = "#18181b"; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, 35); ctx.stroke();
      ctx.strokeStyle = "#71717a"; ctx.lineWidth = 2.2; ctx.setLineDash([4, 2]);
      ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, 35); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(cx, 35, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = isShop ? trimCol : "#52525b"; ctx.fill(); inkStroke(ctx, 1.3);
    });
    ctx.restore();
  }

  function drawBannerPole(ctx, metal) {
    ctx.save();
    rrPath(ctx, 12, 16, 104, 6, 3);
    ctx.fillStyle = metal.main; ctx.fill(); inkStroke(ctx, 1.8);
    [11, 117].forEach((px) => {
      ctx.beginPath(); ctx.arc(px, 19, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = metal.hi; ctx.fill(); inkStroke(ctx, 1.6);
    });
    ctx.strokeStyle = metal.main; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(26, 16); ctx.lineTo(64, 5); ctx.lineTo(102, 16); ctx.stroke();
    ctx.beginPath(); ctx.arc(64, 6, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = metal.hi; ctx.fill(); inkStroke(ctx, 1.2);
    ctx.restore();
  }

  function drawLaurelWreath(ctx, metal) {
    ctx.save();
    ctx.translate(64, 62);
    [-1, 1].forEach((dir) => {
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(0, 0, 50, dir === -1 ? Math.PI * 0.62 : -Math.PI * 0.18, dir === -1 ? Math.PI * 1.18 : Math.PI * 0.38); ctx.stroke();
      ctx.strokeStyle = metal.main; ctx.lineWidth = 2.0; ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const a = dir === -1
          ? Math.PI * (0.68 + i * 0.095)
          : Math.PI * (0.32 - i * 0.095);
        const lx = Math.cos(a) * 50;
        const ly = Math.sin(a) * 50;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(a + (dir === -1 ? -0.6 : 0.6));
        ctx.beginPath(); ctx.ellipse(0, -4, 3.2, 6.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? metal.hi : metal.main; ctx.fill(); inkStroke(ctx, 1.1);
        ctx.restore();
      }
    });
    ctx.restore();
  }

  function drawMottoRibbon(ctx, sp) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(14, 108); ctx.lineTo(24, 102); ctx.lineTo(24, 118); ctx.lineTo(14, 114); ctx.lineTo(18, 111); ctx.closePath();
    ctx.moveTo(114, 108); ctx.lineTo(104, 102); ctx.lineTo(104, 118); ctx.lineTo(114, 114); ctx.lineTo(110, 111); ctx.closePath();
    ctx.fillStyle = sp.color.lo; ctx.fill(); inkStroke(ctx, 1.5);

    ctx.beginPath();
    ctx.moveTo(22, 104); ctx.quadraticCurveTo(64, 111, 106, 104);
    ctx.lineTo(106, 119); ctx.quadraticCurveTo(64, 126, 22, 119); ctx.closePath();
    ctx.fillStyle = "#f4ebd7"; ctx.fill(); inkStroke(ctx, 1.8);

    const txt = (sp.motto || "").trim().slice(0, 14).toUpperCase();
    if (txt) {
      ctx.fillStyle = "#2b190d";
      ctx.font = "bold 7.5px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(txt, 64, 114);
    } else {
      ctx.strokeStyle = "#8c6239"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(36, 114); ctx.quadraticCurveTo(64, 118, 92, 114);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(64, 116, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = sp.metal.main; ctx.fill();
    }
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     5. AS 24 CARGAS HERÁLDICAS NATIVAS (COORDENADAS CENTRADAS EM 0, 0)
     -------------------------------------------------------------------------- */
  function chargePalette(sp) {
    if (sp.frame === "wax_seal") {
      return {
        hi: sp.waxPal.ink,
        main: sp.waxPal.hi,
        lo: sp.waxPal.lo,
        accent: sp.waxPal.ink,
        stroke: sp.waxPal.lo
      };
    }
    const isBoard = sp.frame === "tavern_sign" || sp.frame === "shop_sign";
    if (isBoard) {
      return {
        hi: "#fef3c7",
        main: sp.metal.main,
        lo: sp.metal.lo,
        accent: sp.color.hi,
        stroke: "#1c1008"
      };
    }
    return {
      hi: sp.metal.hi,
      main: sp.metal.main,
      lo: sp.metal.lo,
      accent: sp.color.hi,
      stroke: "#160d08"
    };
  }

  function gradV(ctx, y0, y1, p) {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, p.hi);
    g.addColorStop(0.55, p.main);
    g.addColorStop(1, p.lo);
    return g;
  }

  const CHARGES = {};

  CHARGES.crown = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-22, 12); ctx.lineTo(-26, -12); ctx.lineTo(-11, -1);
    ctx.lineTo(0, -19); ctx.lineTo(11, -1); ctx.lineTo(26, -12);
    ctx.lineTo(22, 12); ctx.closePath();
    ctx.fillStyle = gradV(ctx, -19, 12, p); ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    rrPath(ctx, -23, 10, 46, 8, 3);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.9, p.stroke);

    [[-12, 14], [0, 14], [12, 14]].forEach(([gx, gy], i) => {
      ctx.beginPath(); ctx.arc(gx, gy, i === 1 ? 3.2 : 2.4, 0, Math.PI * 2);
      ctx.fillStyle = sp.frame === "wax_seal" ? p.hi : (i === 1 ? "#dc2626" : "#38bdf8");
      ctx.fill(); inkStroke(ctx, 1.1, p.stroke);
    });
    [[-26, -14], [0, -21], [26, -14]].forEach(([px, py]) => {
      ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.2, p.stroke);
    });
  };

  CHARGES.crossed_swords = function (ctx, sp, p) {
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.rotate(dir * 0.72);
      ctx.beginPath();
      ctx.moveTo(0, -28); ctx.lineTo(4.5, -18); ctx.lineTo(3.8, 12);
      ctx.lineTo(-3.8, 12); ctx.lineTo(-4.5, -18); ctx.closePath();
      ctx.fillStyle = gradV(ctx, -28, 12, p); ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
      rrPath(ctx, -11, 10, 22, 4.5, 2);
      ctx.fillStyle = p.accent; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);
      rrPath(ctx, -2.5, 14.5, 5, 10, 1.5);
      ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
      ctx.beginPath(); ctx.arc(0, 26, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
      ctx.restore();
    });
  };

  CHARGES.mug_tankard = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(13, -8); ctx.quadraticCurveTo(28, -8, 28, 6);
    ctx.quadraticCurveTo(28, 18, 13, 18);
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 7.6; ctx.stroke();
    ctx.strokeStyle = p.main; ctx.lineWidth = 3.8; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-16, -12); ctx.lineTo(14, -12); ctx.lineTo(17, 22); ctx.lineTo(-19, 22); ctx.closePath();
    ctx.fillStyle = gradV(ctx, -12, 22, p); ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    ctx.fillStyle = p.lo;
    ctx.fillRect(-17, -4, 32, 4.5);
    ctx.fillRect(-18, 12, 34, 4.5);
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 1.2;
    ctx.strokeRect(-17, -4, 32, 4.5);
    ctx.strokeRect(-18, 12, 34, 4.5);

    const foam = sp.frame === "wax_seal" ? p.hi : "#fef9e7";
    ctx.fillStyle = foam;
    [[-12, -13, 7], [-3, -17, 8.5], [7, -15, 7.5], [14, -11, 5.5], [-16, -9, 5]].forEach(([fx, fy, fr]) => {
      ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
    });
    ctx.beginPath(); ctx.ellipse(-10, -2, 3.2, 6, 0, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.1, p.stroke);
  };

  CHARGES.anvil_hammer = function (ctx, sp, p) {
    ctx.save();
    ctx.translate(6, -12); ctx.rotate(0.58);
    rrPath(ctx, -2.5, -6, 5, 28, 2);
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.6, p.stroke);
    rrPath(ctx, -12, -14, 24, 11, 2.5);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(-28, -2);
    ctx.quadraticCurveTo(-22, -6, -12, -6);
    ctx.lineTo(22, -6); ctx.lineTo(22, 4);
    ctx.lineTo(12, 8); ctx.lineTo(16, 18); ctx.lineTo(22, 22);
    ctx.lineTo(-22, 22); ctx.lineTo(-14, 18); ctx.lineTo(-10, 8);
    ctx.quadraticCurveTo(-18, 6, -28, -2);
    ctx.closePath();
    ctx.fillStyle = gradV(ctx, -6, 22, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);
    drawSparkle(ctx, -14, -16, 3.4, p.hi);
  };

  CHARGES.cauldron_potion = function (ctx, sp, p) {
    const brewCol = sp.frame === "wax_seal" ? p.hi : "#22c55e";
    [[-8, -18, 4.5], [4, -24, 5.2], [11, -15, 3.4], [-1, -13, 3.8]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = brewCol; ctx.fill(); inkStroke(ctx, 1.3, p.stroke);
    });

    [-14, 14].forEach((fx) => {
      ctx.beginPath(); ctx.moveTo(fx - 3, 14); ctx.lineTo(fx + (fx < 0 ? -4 : 4), 24); ctx.lineTo(fx + 3, 16); ctx.closePath();
      ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.6, p.stroke);
    });

    ctx.beginPath(); ctx.arc(0, 6, 20, 0, Math.PI * 2);
    ctx.fillStyle = gradV(ctx, -14, 26, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);

    rrPath(ctx, -18, -11, 36, 7, 3);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    ctx.fillStyle = brewCol;
    ctx.beginPath(); ctx.ellipse(0, -10, 13, 3.2, 0, 0, Math.PI * 2); ctx.fill();
  };

  CHARGES.arcane_eye = function (ctx, sp, p) {
    ctx.strokeStyle = p.hi; ctx.lineWidth = 1.8;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 19, Math.sin(a) * 14);
      ctx.lineTo(Math.cos(a) * (i % 2 === 0 ? 29 : 24), Math.sin(a) * (i % 2 === 0 ? 24 : 19));
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -20, 26, 0);
    ctx.quadraticCurveTo(0, 20, -26, 0); ctx.closePath();
    ctx.fillStyle = sp.frame === "wax_seal" ? p.hi : "#f8fafc";
    ctx.fill(); inkStroke(ctx, 2.2, p.stroke);

    ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    ctx.fillStyle = sp.frame === "wax_seal" ? p.main : p.accent;
    ctx.fill(); inkStroke(ctx, 1.6, p.stroke);
    ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 7.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = p.stroke; ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-3.5, -3.5, 2.2, 0, Math.PI * 2); ctx.fill();
  };

  CHARGES.sun_burst = function (ctx, sp, p) {
    ctx.beginPath();
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16 - Math.PI / 2;
      const r = i % 2 === 0 ? (i % 4 === 0 ? 30 : 24) : 14;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = gradV(ctx, -30, 30, p); ctx.fill(); inkStroke(ctx, 1.8, p.stroke);

    ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.strokeStyle = p.lo; ctx.lineWidth = 1.4; ctx.stroke();
  };

  CHARGES.crescent_moon = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.arc(-2, 0, 23, Math.PI * 0.28, Math.PI * 1.72, false);
    ctx.quadraticCurveTo(-8, 0, -2 + Math.cos(Math.PI * 0.28) * 23, Math.sin(Math.PI * 0.28) * 23);
    ctx.closePath();
    ctx.fillStyle = gradV(ctx, -23, 23, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);

    drawSparkle(ctx, 12, -8, 5.2, p.hi);
    drawSparkle(ctx, 18, 7, 3.6, p.hi);
    drawSparkle(ctx, 6, 12, 2.8, p.hi);
  };

  CHARGES.oak_tree = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-14, 24); ctx.quadraticCurveTo(-6, 16, -6, 2);
    ctx.lineTo(6, 2); ctx.quadraticCurveTo(6, 16, 14, 24);
    ctx.quadraticCurveTo(0, 20, -14, 24); ctx.closePath();
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.9, p.stroke);

    const leafCol = sp.frame === "wax_seal" ? p.hi : p.main;
    [[-15, -4, 11], [15, -4, 11], [-10, -16, 12], [10, -16, 12], [0, -21, 13], [0, -8, 12]].forEach(([cx, cy, cr]) => {
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fillStyle = leafCol; ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(-15, -4, 11, Math.PI * 0.45, Math.PI * 1.35);
    ctx.arc(-10, -16, 12, Math.PI * 0.9, Math.PI * 1.65);
    ctx.arc(0, -21, 13, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(10, -16, 12, Math.PI * 1.35, Math.PI * 0.1);
    ctx.arc(15, -4, 11, -Math.PI * 0.35, Math.PI * 0.55);
    ctx.closePath();
    inkStroke(ctx, 2.0, p.stroke);
  };

  CHARGES.anchor = function (ctx, sp, p) {
    ctx.beginPath(); ctx.arc(0, -21, 5.5, 0, Math.PI * 2);
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 5.4; ctx.stroke();
    ctx.strokeStyle = p.hi; ctx.lineWidth = 2.6; ctx.stroke();

    rrPath(ctx, -3.5, -16, 7, 38, 2);
    ctx.fillStyle = gradV(ctx, -16, 22, p); ctx.fill(); inkStroke(ctx, 1.9, p.stroke);
    rrPath(ctx, -16, -12, 32, 5.5, 2.5);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);

    ctx.beginPath();
    ctx.arc(0, 2, 20, Math.PI * 0.12, Math.PI * 0.88);
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 8.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = p.main; ctx.lineWidth = 4.6; ctx.stroke();

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 18, 9); ctx.lineTo(dir * 25, 0); ctx.lineTo(dir * 14, 3); ctx.closePath();
      ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);
    });
  };

  CHARGES.scales_justice = function (ctx, sp, p) {
    ctx.beginPath(); ctx.moveTo(-14, 24); ctx.lineTo(14, 24); ctx.lineTo(8, 17); ctx.lineTo(-8, 17); ctx.closePath();
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    rrPath(ctx, -2.5, -20, 5, 38, 2);
    ctx.fillStyle = gradV(ctx, -20, 18, p); ctx.fill(); inkStroke(ctx, 1.8, p.stroke);

    rrPath(ctx, -25, -16, 50, 4.5, 2);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);
    ctx.beginPath(); ctx.arc(0, -18, 4.2, 0, Math.PI * 2); ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);

    [-20, 20].forEach((px) => {
      ctx.strokeStyle = p.stroke; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, -12); ctx.lineTo(px - 8, 5);
      ctx.moveTo(px, -12); ctx.lineTo(px + 8, 5);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, 5, 9.5, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    });
  };

  CHARGES.skull_crossbones = function (ctx, sp, p) {
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.rotate(dir * 0.62);
      rrPath(ctx, -26, -3, 52, 6, 3);
      ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);
      [[-26, -3], [-26, 3], [26, -3], [26, 3]].forEach(([bx, by]) => {
        ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2); ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.3, p.stroke);
      });
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(0, -5, 16, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(11, 10); ctx.lineTo(8, 19); ctx.lineTo(-8, 19); ctx.lineTo(-11, 10); ctx.closePath();
    ctx.fillStyle = gradV(ctx, -21, 19, p); ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    ctx.fillStyle = p.stroke;
    ctx.beginPath(); ctx.arc(-6, -3, 4.2, 0, Math.PI * 2); ctx.arc(6, -3, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(2.4, 8); ctx.lineTo(-2.4, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 1.5;
    [-4, 0, 4].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 12); ctx.lineTo(dx, 18); ctx.stroke(); });
  };

  CHARGES.chalice = function (ctx, sp, p) {
    ctx.beginPath(); ctx.moveTo(-14, 24); ctx.quadraticCurveTo(0, 17, 14, 24); ctx.closePath();
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.9, p.stroke);
    rrPath(ctx, -3, 4, 6, 17, 2);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    ctx.beginPath(); ctx.ellipse(0, 12, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);

    ctx.beginPath();
    ctx.moveTo(-18, -20); ctx.lineTo(18, -20);
    ctx.bezierCurveTo(18, 2, 8, 8, 0, 8);
    ctx.bezierCurveTo(-8, 8, -18, 2, -18, -20); ctx.closePath();
    ctx.fillStyle = gradV(ctx, -20, 8, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);

    ctx.beginPath(); ctx.arc(0, -7, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = sp.frame === "wax_seal" ? p.hi : "#dc2626";
    ctx.fill(); inkStroke(ctx, 1.2, p.stroke);
  };

  CHARGES.compass_rose = function (ctx, sp, p) {
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.strokeStyle = p.main; ctx.lineWidth = 2.6; ctx.stroke();

    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate(Math.PI / 4 + (i * Math.PI) / 2);
      ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(4.5, 0); ctx.lineTo(0, 21); ctx.lineTo(-4.5, 0); ctx.closePath();
      ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
      ctx.restore();
    }
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(6.5, 0); ctx.lineTo(0, 0); ctx.closePath();
      ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
      ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(-6.5, 0); ctx.lineTo(0, 0); ctx.closePath();
      ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
  };

  CHARGES.book_quill = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-25, 16); ctx.lineTo(-25, -12);
    ctx.quadraticCurveTo(-12, -18, 0, -10);
    ctx.quadraticCurveTo(12, -18, 25, -12);
    ctx.lineTo(25, 16);
    ctx.quadraticCurveTo(12, 11, 0, 18);
    ctx.quadraticCurveTo(-12, 11, -25, 16);
    ctx.closePath();
    ctx.fillStyle = sp.frame === "wax_seal" ? p.hi : "#f4ebd7";
    ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    ctx.strokeStyle = p.stroke; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 18); ctx.stroke();
    ctx.strokeStyle = p.lo; ctx.lineWidth = 1.2;
    [-4, 2, 8].forEach((ly) => {
      ctx.beginPath(); ctx.moveTo(-19, ly); ctx.lineTo(-5, ly); ctx.moveTo(5, ly); ctx.lineTo(19, ly); ctx.stroke();
    });

    ctx.save(); ctx.translate(6, -6); ctx.rotate(0.45);
    ctx.beginPath();
    ctx.moveTo(0, -22); ctx.quadraticCurveTo(9, -10, 4, 8); ctx.lineTo(0, 20);
    ctx.lineTo(-4, 8); ctx.quadraticCurveTo(-9, -10, 0, -22); ctx.closePath();
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.6, p.stroke);
    ctx.restore();
  };

  CHARGES.key_lock = function (ctx, sp, p) {
    ctx.save();
    ctx.rotate(-0.68);
    ctx.beginPath(); ctx.arc(0, -18, 10, 0, Math.PI * 2);
    ctx.fillStyle = gradV(ctx, -28, -8, p); ctx.fill(); inkStroke(ctx, 2.0, p.stroke);
    ctx.beginPath(); ctx.arc(0, -18, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = p.stroke; ctx.fill();

    rrPath(ctx, -3, -8, 6, 36, 2);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.9, p.stroke);
    ctx.beginPath();
    ctx.moveTo(3, 12); ctx.lineTo(14, 12); ctx.lineTo(14, 17); ctx.lineTo(9, 17);
    ctx.lineTo(9, 21); ctx.lineTo(14, 21); ctx.lineTo(14, 26); ctx.lineTo(3, 26); ctx.closePath();
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);
    ctx.restore();
  };

  CHARGES.coin_stack = function (ctx, sp, p) {
    [[-16, 12], [-16, 6], [16, 14], [16, 8], [16, 2]].forEach(([mx, my]) => {
      ctx.beginPath(); ctx.ellipse(mx, my, 10, 4.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);
      ctx.beginPath(); ctx.ellipse(mx, my - 2, 10, 4.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.3, p.stroke);
    });

    ctx.beginPath(); ctx.arc(0, -4, 17, 0, Math.PI * 2);
    ctx.fillStyle = gradV(ctx, -21, 13, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);
    ctx.beginPath(); ctx.arc(0, -4, 12.5, 0, Math.PI * 2);
    ctx.strokeStyle = p.lo; ctx.lineWidth = 1.4; ctx.stroke();
    drawSparkle(ctx, 0, -4, 5.2, p.hi);
  };

  CHARGES.flame_torch = function (ctx, sp, p) {
    ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(6, 4); ctx.lineTo(3, 27); ctx.lineTo(-3, 27); ctx.closePath();
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.9, p.stroke);
    rrPath(ctx, -10, 0, 20, 6, 2.5);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);

    ctx.beginPath();
    ctx.moveTo(0, -29);
    ctx.bezierCurveTo(16, -16, 18, -2, 8, 2);
    ctx.lineTo(-8, 2);
    ctx.bezierCurveTo(-18, -2, -16, -16, 0, -29);
    ctx.closePath();
    ctx.fillStyle = sp.frame === "wax_seal" ? p.hi : "#ea580c";
    ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.bezierCurveTo(8, -10, 8, -2, 0, 1); ctx.bezierCurveTo(-8, -2, -8, -10, 0, -18); ctx.closePath();
    ctx.fillStyle = sp.frame === "wax_seal" ? p.main : "#fef08a";
    ctx.fill();
  };

  CHARGES.tower_castle = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-18, 24); ctx.lineTo(-14, -12);
    ctx.lineTo(-18, -12); ctx.lineTo(-18, -24); ctx.lineTo(-10, -24); ctx.lineTo(-10, -17);
    ctx.lineTo(-4, -17); ctx.lineTo(-4, -24); ctx.lineTo(4, -24); ctx.lineTo(4, -17);
    ctx.lineTo(10, -17); ctx.lineTo(10, -24); ctx.lineTo(18, -24); ctx.lineTo(18, -12);
    ctx.lineTo(14, -12); ctx.lineTo(18, 24); ctx.closePath();
    ctx.fillStyle = gradV(ctx, -24, 24, p); ctx.fill(); inkStroke(ctx, 2.1, p.stroke);

    ctx.beginPath(); ctx.arc(0, 14, 7, Math.PI, 0); ctx.lineTo(7, 24); ctx.lineTo(-7, 24); ctx.closePath();
    ctx.fillStyle = p.stroke; ctx.fill();
    ctx.fillRect(-7, -7, 3.2, 8); ctx.fillRect(3.8, -7, 3.2, 8);
  };

  CHARGES.dagger_cloak = function (ctx, sp, p) {
    ctx.beginPath(); ctx.arc(0, -2, 22, Math.PI * 0.72, Math.PI * 2.28);
    ctx.strokeStyle = p.lo; ctx.lineWidth = 2.8; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 28);
    ctx.quadraticCurveTo(7, 14, 4, -6);
    ctx.lineTo(-4, -6);
    ctx.quadraticCurveTo(-7, 14, 0, 28);
    ctx.closePath();
    ctx.fillStyle = gradV(ctx, -6, 28, p); ctx.fill(); inkStroke(ctx, 1.9, p.stroke);

    ctx.beginPath();
    ctx.moveTo(-14, -4); ctx.quadraticCurveTo(0, -12, 14, -4);
    ctx.quadraticCurveTo(0, -5, -14, -4); ctx.closePath();
    ctx.fillStyle = p.accent; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);
    rrPath(ctx, -2.8, -21, 5.6, 13, 2);
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 1.6, p.stroke);
    ctx.beginPath(); ctx.arc(0, -23, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.4, p.stroke);
  };

  CHARGES.harp_lute = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-14, 22);
    ctx.lineTo(-14, -22);
    ctx.bezierCurveTo(-2, -26, 8, -14, 20, -18);
    ctx.bezierCurveTo(18, 2, 8, 18, -14, 22);
    ctx.closePath();
    ctx.strokeStyle = p.stroke; ctx.lineWidth = 7.4; ctx.lineJoin = "round"; ctx.stroke();
    ctx.strokeStyle = p.main; ctx.lineWidth = 4.2; ctx.stroke();

    ctx.strokeStyle = p.hi; ctx.lineWidth = 1.4;
    [-8, -3, 2, 7, 12].forEach((sx, i) => {
      ctx.beginPath(); ctx.moveTo(sx, -16 + i * 0.8); ctx.lineTo(sx, 18 - i * 3.8); ctx.stroke();
    });
  };

  CHARGES.shield_star = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(-18, -20); ctx.lineTo(18, -20); ctx.lineTo(18, 2);
    ctx.quadraticCurveTo(18, 18, 0, 26); ctx.quadraticCurveTo(-18, 18, -18, 2); ctx.closePath();
    ctx.fillStyle = p.lo; ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? 15 : 6.2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.5, p.stroke);
  };

  CHARGES.hourglass = function (ctx, sp, p) {
    rrPath(ctx, -18, -25, 36, 5.5, 2);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);
    rrPath(ctx, -18, 19.5, 36, 5.5, 2);
    ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.8, p.stroke);

    ctx.strokeStyle = p.stroke; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(-14, 20); ctx.moveTo(14, -20); ctx.lineTo(14, 20); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-12, -19); ctx.lineTo(12, -19);
    ctx.quadraticCurveTo(12, -4, 2, 0);
    ctx.quadraticCurveTo(12, 4, 12, 19);
    ctx.lineTo(-12, 19);
    ctx.quadraticCurveTo(-12, 4, -2, 0);
    ctx.quadraticCurveTo(-12, -4, -12, -19);
    ctx.closePath();
    ctx.fillStyle = sp.frame === "wax_seal" ? p.lo : "rgba(224, 242, 254, 0.72)";
    ctx.fill(); inkStroke(ctx, 1.8, p.stroke);

    ctx.fillStyle = p.hi;
    ctx.beginPath(); ctx.moveTo(-7, -11); ctx.lineTo(7, -11); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-9, 18); ctx.lineTo(9, 18); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = p.hi; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(0, 10); ctx.stroke();
  };

  CHARGES.paw_claw = function (ctx, sp, p) {
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(14, -2, 18, 14, 10, 21);
    ctx.quadraticCurveTo(0, 16, -10, 21);
    ctx.bezierCurveTo(-18, 14, -14, -2, 0, -2);
    ctx.closePath();
    ctx.fillStyle = gradV(ctx, -4, 22, p); ctx.fill(); inkStroke(ctx, 2.0, p.stroke);

    [[-18, -4, -0.32], [-7, -14, -0.12], [7, -14, 0.12], [18, -4, 0.32]].forEach(([dx, dy, rot]) => {
      ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot);
      ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.main; ctx.fill(); inkStroke(ctx, 1.7, p.stroke);
      ctx.beginPath(); ctx.moveTo(-2.5, -7); ctx.lineTo(0, -15); ctx.lineTo(2.5, -7); ctx.closePath();
      ctx.fillStyle = p.hi; ctx.fill(); inkStroke(ctx, 1.2, p.stroke);
      ctx.restore();
    });
  };

  /* --------------------------------------------------------------------------
     6. CARGA ANIMAL/MONSTRUOSA (PONTE COM OS 180 ARQUÉTIPOS)
     -------------------------------------------------------------------------- */
  function drawCreatureCharge(ctx, sp, cx, cy, scale) {
    const cArt = global.LIVRO_ALMA_CREATURE_ART;
    if (!cArt || typeof cArt.renderRawPortrait !== "function" || !sp.creatureRef) return false;

    const r = Math.round(31 * scale);
    ctx.save();
    ctx.translate(cx, cy);

    ctx.beginPath(); ctx.arc(0, 0, r + 2, 0, Math.PI * 2);
    if (sp.frame === "wax_seal") {
      ctx.fillStyle = sp.waxPal.lo;
      ctx.fill();
      ctx.strokeStyle = sp.waxPal.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else {
      ctx.fillStyle = sp.color.lo;
      ctx.fill();
      ctx.strokeStyle = sp.metal.main;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
    const fit = (r * 2) / 118;
    ctx.scale(fit, fit);
    ctx.translate(-64, -64);

    if (sp.frame === "wax_seal") {
      ctx.globalAlpha = 0.88;
    }
    const ok = cArt.renderRawPortrait(ctx, sp.creatureRef.archetype, sp.creatureRef.monster);
    ctx.restore();

    if (sp.frame === "wax_seal") {
      ctx.save();
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = sp.waxPal.main;
      ctx.globalAlpha = 0.45;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }

    ctx.restore();
    return ok;
  }

  function drawCenterCharge(ctx, sp, cx, cy, scale) {
    if (sp.chargeKind === "creature") {
      const drawn = drawCreatureCharge(ctx, sp, cx, cy, scale);
      if (drawn) return;
    }

    const p = chargePalette(sp);
    const fn = CHARGES[sp.chargeKey] || CHARGES.crown;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    if (sp.frame !== "wax_seal") {
      ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
    }
    fn(ctx, sp, p);
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     7. PIPELINE PRINCIPAL DE RENDERIZAÇÃO 256×256 + ACABAMENTO TÁTIL v8.1
     -------------------------------------------------------------------------- */
  function drawFrameBackdrop(ctx, sp) {
    const g = ctx.createRadialGradient(64, 60, 12, 64, 64, 72);
    if (sp.frame === "wax_seal") {
      g.addColorStop(0, "rgba(244, 235, 215, 0.14)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else {
      g.addColorStop(0, "rgba(255, 240, 200, 0.12)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, BASE_SIZE, BASE_SIZE);
  }

  function applyEmblemTactilePass(ctx, frame) {
    const matApi = getMaterials();
    if (!matApi || typeof matApi.applyMaskedFinish !== "function") return;
    if (frame === "tavern_sign" || frame === "shop_sign") {
      matApi.applyMaskedFinish(ctx, "wood", { blend: "soft-light", alpha: 0.20, scale: 0.48, light: true, lightAlpha: 0.58 });
    } else if (frame === "wax_seal") {
      matApi.applyMaskedFinish(ctx, "stone", { blend: "soft-light", alpha: 0.28, scale: 0.36, light: true, lightAlpha: 0.68 });
    } else if (frame === "banner_pennant") {
      matApi.applyMaskedFinish(ctx, "gouache", { blend: "multiply", alpha: 0.22, scale: 0.48, light: true, lightAlpha: 0.55 });
    } else {
      matApi.applyMaskedFinish(ctx, "metal", { blend: "soft-light", alpha: 0.28, scale: 0.42, light: true, lightAlpha: 0.64 });
    }
  }

  function renderToCanvas(canvas, entity, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sp = extractEmblemSpecs(entity, opts);
    const W = canvas.width || RENDER_SIZE;
    const H = canvas.height || RENDER_SIZE;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.scale(W / BASE_SIZE, H / BASE_SIZE);

    drawFrameBackdrop(ctx, sp);

    // 1) PLACA DE TAVERNA OU LOJA PENDURADA EM MADEIRA & FERRO
    if (sp.frame === "tavern_sign" || sp.frame === "shop_sign") {
      const isShop = sp.frame === "shop_sign";
      drawHangingSignHardware(ctx, isShop, sp.woodPal.trim);

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 4;
      if (isShop) traceShopBoardPath(ctx); else traceTavernBoardPath(ctx);
      ctx.fillStyle = sp.woodPal.main;
      ctx.fill();
      ctx.restore();

      ctx.save();
      if (isShop) traceShopBoardPath(ctx); else traceTavernBoardPath(ctx);
      ctx.clip();
      drawWoodPlanksClip(ctx, 12, 28, 104, 86, sp.woodPal, sp.seed);
      ctx.restore();

      if (isShop) traceShopBoardPath(ctx); else traceTavernBoardPath(ctx);
      inkStroke(ctx, 2.8, "#1c1008");

      ctx.strokeStyle = sp.woodPal.trim;
      ctx.lineWidth = 1.6;
      rrPath(ctx, 21, 40, 86, 62, 6);
      ctx.stroke();

      [[24, 44], [104, 44], [24, 98], [104, 98]].forEach(([rx, ry]) => {
        ctx.beginPath(); ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = sp.woodPal.trim; ctx.fill(); inkStroke(ctx, 1.0, "#1c1008");
      });

      drawCenterCharge(ctx, sp, 64, 71, 0.92);
      ctx.restore();
      applyEmblemTactilePass(ctx, sp.frame);
      return;
    }

    // 2) SELO DE CERA LACRADO
    if (sp.frame === "wax_seal") {
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.48)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;
      traceWaxSealPath(ctx, sp.seed);
      const wg = ctx.createRadialGradient(48, 46, 6, 64, 64, 52);
      wg.addColorStop(0, sp.waxPal.hi);
      wg.addColorStop(0.55, sp.waxPal.main);
      wg.addColorStop(1, sp.waxPal.lo);
      ctx.fillStyle = wg;
      ctx.fill();
      ctx.restore();

      traceWaxSealPath(ctx, sp.seed);
      inkStroke(ctx, 2.2, sp.waxPal.lo);

      ctx.beginPath(); ctx.arc(64, 64, 37, 0, Math.PI * 2);
      ctx.strokeStyle = sp.waxPal.hi; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(64, 64, 34, 0, Math.PI * 2);
      ctx.strokeStyle = sp.waxPal.lo; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 3.0; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(64, 64, 41, Math.PI * 1.12, Math.PI * 1.48); ctx.stroke();

      drawCenterCharge(ctx, sp, 64, 64, 0.88);
      ctx.restore();
      applyEmblemTactilePass(ctx, sp.frame);
      return;
    }

    // 3) ESTANDARTE DE FACÇÃO / LEGIÃO
    if (sp.frame === "banner_pennant") {
      drawBannerPole(ctx, sp.metal);

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
      traceBannerPath(ctx);
      ctx.fillStyle = sp.primary.main; ctx.fill();
      ctx.restore();

      ctx.save();
      traceBannerPath(ctx); ctx.clip();
      drawHeraldicField(ctx, sp);
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(36, 22, 6, 94);
      ctx.fillRect(86, 22, 6, 94);
      ctx.restore();

      traceBannerPath(ctx);
      ctx.strokeStyle = sp.metal.main; ctx.lineWidth = 3.2; ctx.stroke();
      inkStroke(ctx, 1.5, "#160d08");

      drawCenterCharge(ctx, sp, 64, 62, 0.94);
      ctx.restore();
      applyEmblemTactilePass(ctx, sp.frame);
      return;
    }

    // 4) ESCUDOS HERÁLDICOS (HEATER, KITE, ROUND) & MEDALHÃO DE GUILDA
    if (sp.hasLaurel) {
      drawLaurelWreath(ctx, sp.metal);
    }

    const traceMain = sp.frame === "shield_kite"
      ? traceShieldKitePath
      : (sp.frame === "shield_round"
        ? traceShieldRoundPath
        : (sp.frame === "guild_medallion" ? traceMedallionPath : traceShieldHeaterPath));

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.48)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    traceMain(ctx);
    ctx.fillStyle = sp.primary.main; ctx.fill();
    ctx.restore();

    ctx.save();
    traceMain(ctx); ctx.clip();
    drawHeraldicField(ctx, sp);
    ctx.restore();

    traceMain(ctx);
    ctx.strokeStyle = sp.metal.main; ctx.lineWidth = 4.6; ctx.stroke();
    inkStroke(ctx, 1.8, "#160d08");

    if (sp.frame === "shield_round") {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.arc(64 + Math.cos(a) * 42, 64 + Math.sin(a) * 42, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = sp.metal.hi; ctx.fill(); inkStroke(ctx, 0.9, "#160d08");
      }
    }

    const chargeY = sp.frame === "shield_kite" ? 56 : (sp.frame === "guild_medallion" ? 62 : 60);
    drawCenterCharge(ctx, sp, 64, chargeY, sp.frame === "guild_medallion" ? 0.9 : 0.96);

    if (sp.hasRibbon && sp.frame !== "shield_round") {
      drawMottoRibbon(ctx, sp);
    }

    ctx.restore();
    applyEmblemTactilePass(ctx, sp.frame);
  }

  /* --------------------------------------------------------------------------
     8. CACHE LRU, DATA URL, MINIATURAS HTML & ATALHOS SEMÂNTICOS
     -------------------------------------------------------------------------- */
  function buildCacheKey(entity, opts) {
    const sp = extractEmblemSpecs(entity, opts);
    const matApi = getMaterials();
    const mTag = matApi && typeof matApi.getDiagnostics === "function" ? matApi.getDiagnostics().realCount : 0;
    return `e81|${sp.sig}|${norm(sp.motto)}|${sp.hasLaurel ? 1 : 0}${sp.hasRibbon ? 1 : 0}|m${mTag}`;
  }

  function getEmblemDataUrl(entity, opts) {
    const key = buildCacheKey(entity, opts);
    if (emblemCache.has(key)) return emblemCache.get(key);

    const cv = global.document && typeof global.document.createElement === "function"
      ? global.document.createElement("canvas")
      : null;
    if (!cv) return "";

    cv.width = RENDER_SIZE;
    cv.height = RENDER_SIZE;
    renderToCanvas(cv, entity, opts);

    const url = cv.toDataURL("image/png");
    if (emblemCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = emblemCache.keys().next().value;
      if (oldestKey) emblemCache.delete(oldestKey);
    }
    emblemCache.set(key, url);
    return url;
  }

  function escAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderThumbHtml(entity, opts) {
    const o = opts || {};
    const size = Math.max(24, parseInt(o.size, 10) || 56);
    const src = getEmblemDataUrl(entity, o);
    if (!src) return "";
    const alt = escAttr((typeof entity === "string" ? entity : (entity && (entity.name || entity.title))) || "Emblema");
    const cls = escAttr(o.className || "emblem-art-thumb");
    return `<img src="${src}" alt="${alt}" width="${size}" height="${size}" class="${cls}" style="width:${size}px; height:${size}px; flex-shrink:0; object-fit:contain; display:block; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.35));">`;
  }

  const API = {
    VERSION: "8.1.0",
    BASE_SIZE,
    RENDER_SIZE,
    FRAME_TYPES,
    FIELD_DIVISIONS,
    TINCTURES,
    CHARGE_LABELS,
    CHARGE_KEYS: Object.keys(CHARGES),

    extractEmblemSpecs,
    renderToCanvas,
    getEmblemDataUrl,
    renderThumbHtml,

    getTavernSignUrl: (tavern, opts) => getEmblemDataUrl(tavern, Object.assign({ frame: "tavern_sign" }, opts)),
    getShopSignUrl: (shop, opts) => getEmblemDataUrl(shop, Object.assign({ frame: "shop_sign" }, opts)),
    getFactionCrestUrl: (faction, opts) => getEmblemDataUrl(faction, Object.assign({ frame: "shield_heater" }, opts)),
    getGuildMedallionUrl: (guild, opts) => getEmblemDataUrl(guild, Object.assign({ frame: "guild_medallion" }, opts)),
    getWaxSealUrl: (entity, opts) => getEmblemDataUrl(entity, Object.assign({ frame: "wax_seal" }, opts)),

    clearCache() {
      emblemCache.clear();
    },

    getStats() {
      return {
        version: API.VERSION,
        frameCount: FRAME_TYPES.length,
        divisionCount: FIELD_DIVISIONS.length,
        nativeChargeCount: Object.keys(CHARGES).length,
        creatureBridgeActive: Boolean(global.LIVRO_ALMA_CREATURE_ART && typeof global.LIVRO_ALMA_CREATURE_ART.renderRawPortrait === "function"),
        materialsActive: Boolean(getMaterials()),
        cacheSize: emblemCache.size
      };
    }
  };

  global.LIVRO_ALMA_EMBLEM_ART = API;
})(window);
