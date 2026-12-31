/* ============================================================================
   LIVRO DA ALMA v7.1 — MOTOR CENTRAL DE ITENS MÁGICOS & 65 ORBES DE ESSÊNCIA
   Arquivo: data/itens-magicos/registro-itens-magicos.js
   Exportações Globais:
     - window.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS (API completa v7.1)
     - window.LIVRO_ALMA_ITENS_MAGICOS (mantida sincronizada p/ retrocompat.)
   Novidades v7.1 (Reformulação de Orbes para 800+ Itens Mágicos):
     - 12 Categorias Específicas (rolagem 1d12) + 1 Universal = 13 × 5 = 65 Orbes
     - Classificador automático `resolveEssenceOrbCategory()` cobrindo 100% dos
       itens permanentes (DMG 2024 + Campanha + 16 Lotes Trevas/Arkanum + Homebrew)
     - Bloqueio rigoroso contra encantamento de Consumíveis e Artefatos
     - Mapa `LEGACY_ORB_CATEGORY_MAP` p/ migração sem perdas de saves antigos
     - Auditoria `getOrbCoverageAudit()` para validação no Console (F12)
   ============================================================================ */

(function (global) {
  "use strict";

  const SOURCE_PRIORITY = {
    "DMG 2024": 1,
    "Campanha": 2,
    "Campanha: Onde dorme o Criador": 2,
    "Campanha (Poções)": 2,
    "Campanha (Bálsamos)": 2,
    "Trevas/Arkanum": 3,
    "Homebrew": 4
  };

  const DEFAULT_THEMES = {
    arcana:     { id: "arcana",     name: "Arcana",      icon: "🔮", desc: "Cajados, varinhas, grimórios, robes, pergaminhos e maravilhas arcanas." },
    armaments:  { id: "armaments",  name: "Armamentos",  icon: "⚔️", desc: "Armas mágicas, armaduras, escudos, munições e faixas de combate." },
    implements: { id: "implements", name: "Implementos", icon: "🎒", desc: "Mochilas, botas, mantos, anéis utilitários, poções e ferramentas." },
    relics:     { id: "relics",     name: "Relíquias",   icon: "☀️", desc: "Símbolos sagrados, amuletos, talismãs divinos, cura e proteção." }
  };

  const DEFAULT_RARITIES = {
    "Comum":      { id: "Comum",      order: 1, orbTier: "comum",      pricePo: 100,    consumablePo: 50,     craftDays: 5,   craftCostPo: 50,     badgeClass: "badge-ink" },
    "Incomum":    { id: "Incomum",    order: 2, orbTier: "incomum",    pricePo: 400,    consumablePo: 200,    craftDays: 10,  craftCostPo: 200,    badgeClass: "badge-emerald" },
    "Raro":       { id: "Raro",       order: 3, orbTier: "raro",       pricePo: 4000,   consumablePo: 2000,   craftDays: 50,  craftCostPo: 2000,   badgeClass: "badge-steel" },
    "Muito Raro": { id: "Muito Raro", order: 4, orbTier: "muito_raro", pricePo: 40000,  consumablePo: 20000,  craftDays: 125, craftCostPo: 20000,  badgeClass: "badge-arcane" },
    "Lendário":   { id: "Lendário",   order: 5, orbTier: "lendario",   pricePo: 200000, consumablePo: 100000, craftDays: 250, craftCostPo: 100000, badgeClass: "badge-gold" },
    "Artefato":   { id: "Artefato",   order: 6, orbTier: null,         pricePo: 0,      consumablePo: 0,      craftDays: 0,   craftCostPo: 0,      badgeClass: "badge-wax" }
  };

  const RARITY_ORDER = ["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"];

  const ITEM_TYPES = [
    "Arma",
    "Armadura",
    "Escudo",
    "Anel",
    "Bastão",
    "Cajado",
    "Varinha",
    "Foco",
    "Poção",
    "Elixir",
    "Óleo",
    "Bálsamo",
    "Pergaminho",
    "Munição",
    "Vestimenta",
    "Item Maravilhoso"
  ];

  const CONSUMABLE_TYPES = new Set(["Poção", "Elixir", "Óleo", "Bálsamo", "Pergaminho", "Munição"]);

  /* --------------------------------------------------------------------------
     0. SISTEMA UNIFICADO DOS 65 ORBES DE ESSÊNCIA (12 CATEGORIAS + UNIVERSAL)
     -------------------------------------------------------------------------- */
  const ESSENCE_ORB_CATEGORIES = {
    universal: {
      id: "universal", d12: 0, icon: "🌟",
      label: "Essência Universal", short: "Universal",
      requiresMetalTier: false,
      artisanHint: "Qualquer Encantador",
      desc: "Orbe Coringa raro: substitui qualquer uma das 12 categorias para encantar itens permanentes (nunca consumíveis nem artefatos)."
    },
    orb_marcial: {
      id: "orb_marcial", d12: 1, icon: "⚔️",
      label: "Essência Marcial", short: "Marcial",
      requiresMetalTier: true,
      artisanHint: "Ferreiro / Armeiro",
      desc: "Todas as armas permanentes: lâminas, hastes, contundentes, arcos, bestas, redes, discos, armas de fogo e manoplas de combate."
    },
    orb_bastiao: {
      id: "orb_bastiao", d12: 2, icon: "🛡️",
      label: "Essência de Bastião", short: "Bastião",
      requiresMetalTier: true,
      artisanHint: "Ferreiro / Armoreiro",
      desc: "Armaduras leves, médias e pesadas, peles blindadas, simbiontes vivos e escudos de todos os tipos."
    },
    orb_tecelagem: {
      id: "orb_tecelagem", d12: 3, icon: "🧥",
      label: "Essência de Tecelagem", short: "Tecelagem",
      requiresMetalTier: false,
      artisanHint: "Alfaiate / Coureiro",
      desc: "Capas, mantos, robes, batinas, túnicas, botas, sapatilhas, cintos, cinturões, luvas, manoplas utilitárias, braceletes, faixas e asas."
    },
    orb_face: {
      id: "orb_face", d12: 4, icon: "🎭",
      label: "Essência de Face & Visão", short: "Face & Visão",
      requiresMetalTier: false,
      artisanHint: "Artífice / Joalheiro",
      desc: "Máscaras, óculos, lentes oculares, chapéus, capuzes, elmos, tiaras e coroas."
    },
    orb_joalheria: {
      id: "orb_joalheria", d12: 5, icon: "💍",
      label: "Essência de Joalheria", short: "Joalheria",
      requiresMetalTier: false,
      artisanHint: "Joalheiro / Lapidário",
      desc: "Anéis, alianças, amuletos, colares, medalhões, pingentes, broches, brincos, insígnias e gemas/cristais permanentes."
    },
    orb_arcana: {
      id: "orb_arcana", d12: 6, icon: "🔮",
      label: "Essência Arcana", short: "Arcana",
      requiresMetalTier: false,
      artisanHint: "Encantador / Arcanista",
      desc: "Cajados, varinhas, bastões, cetros, focos de conjuração, bolas de cristal, orbes permanentes, símbolos sagrados e pentagramas."
    },
    orb_travessia: {
      id: "orb_travessia", d12: 7, icon: "🦅",
      label: "Essência de Travessia", short: "Travessia",
      requiresMetalTier: false,
      artisanHint: "Carpinteiro / Navegador",
      desc: "Tapetes, vassouras e pilões voadores, balões, carruagens, navios, barcos, âncoras, ferraduras, bússolas, astrolábios, relógios e ampulhetas permanentes."
    },
    orb_recipientes: {
      id: "orb_recipientes", d12: 8, icon: "🎒",
      label: "Essência de Recipientes", short: "Recipientes",
      requiresMetalTier: false,
      artisanHint: "Coureiro / Alquimista",
      desc: "Mochilas, bolsas, sacos, baús, buracos portáteis, caixas, barris, jarros, cantis, caldeirões, bacias, bules, taças, xícaras, urnas e frascos permanentes."
    },
    orb_sonora: {
      id: "orb_sonora", d12: 9, icon: "🎵",
      label: "Essência Sonora", short: "Sonora",
      requiresMetalTier: false,
      artisanHint: "Lutier / Bardo",
      desc: "Flautas, harpas, liras, tambores, gaitas, sinos, gongos, chifres, trombetas, apitos, diapasões e pianos."
    },
    orb_artifice: {
      id: "orb_artifice", d12: 10, icon: "🛠️",
      label: "Essência de Artífice", short: "Artífice",
      requiresMetalTier: false,
      artisanHint: "Funileiro / Artífice",
      desc: "Ferramentas mágicas, chaves, cadeados, tesouras, cordas, correntes, laços, grilhões, escadas, ganchos, armadilhas, cubos, balanças, lâmpadas e braseiros."
    },
    orb_saber: {
      id: "orb_saber", d12: 11, icon: "📜",
      label: "Essência de Saber & Reflexo", short: "Saber & Reflexo",
      requiresMetalTier: false,
      artisanHint: "Escriba / Ilusionista",
      desc: "Livros, tomos, diários, horóscopos, mapas, baralhos, dados, papéis permanentes, penas, paletas de pintura, quadros mágicos e espelhos."
    },
    orb_dominio: {
      id: "orb_dominio", d12: 12, icon: "🏛️",
      label: "Essência de Domínio", short: "Domínio",
      requiresMetalTier: false,
      artisanHint: "Mestre Pedreiro / Golemante",
      desc: "Estatuetas invocadoras, autômatos, companheiros mecânicos, estandartes/bandeiras de guerra e estruturas ou mobiliário mágico."
    }
  };

  const ESSENCE_ORB_CATEGORY_ORDER = [
    "universal",
    "orb_marcial",
    "orb_bastiao",
    "orb_tecelagem",
    "orb_face",
    "orb_joalheria",
    "orb_arcana",
    "orb_travessia",
    "orb_recipientes",
    "orb_sonora",
    "orb_artifice",
    "orb_saber",
    "orb_dominio"
  ];

  const ESSENCE_ORB_SPECIFIC_LIST = ESSENCE_ORB_CATEGORY_ORDER
    .filter((id) => id !== "universal")
    .map((id) => ESSENCE_ORB_CATEGORIES[id]);

  // Mapeamento determinístico de IDs antigos de Orbes (v4–v7.0) para o novo sistema 12+1
  const LEGACY_ORB_CATEGORY_MAP = {
    universal: "universal",
    // Antigas categorias de armas
    espadas: "orb_marcial",
    sutis: "orb_marcial",
    haste: "orb_marcial",
    hastes: "orb_marcial",
    corporais: "orb_marcial",
    colossais: "orb_marcial",
    distancia: "orb_marcial",
    fogo: "orb_marcial",
    armas: "orb_marcial",
    outras: "orb_marcial",
    marcial: "orb_marcial",
    // Antigas categorias de defesas
    armaduras: "orb_bastiao",
    armadura: "orb_bastiao",
    escudos: "orb_bastiao",
    escudo: "orb_bastiao",
    bastiao: "orb_bastiao",
    // Antigas categorias de vestes / roupas
    roupas: "orb_tecelagem",
    vestimentas: "orb_tecelagem",
    vestes: "orb_tecelagem",
    tecelagem: "orb_tecelagem",
    // Antigas categorias de focos / joias / ferramentas / instrumentos
    focos: "orb_arcana",
    foco: "orb_arcana",
    arcana: "orb_arcana",
    aneis: "orb_joalheria",
    anel: "orb_joalheria",
    amuletos: "orb_joalheria",
    joias: "orb_joalheria",
    joalheria: "orb_joalheria",
    ferramentas: "orb_artifice",
    artifice: "orb_artifice",
    instrumentos: "orb_sonora",
    sonora: "orb_sonora",
    face: "orb_face",
    travessia: "orb_travessia",
    recipientes: "orb_recipientes",
    saber: "orb_saber",
    dominio: "orb_dominio"
  };

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS INTERNOS, CSPRNG & NORMALIZAÇÃO
     -------------------------------------------------------------------------- */
  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.rollDie === "function") return global.LIVRO_ALMA_DICE.rollDie(s);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[rollDie(arr.length) - 1] || arr[0];
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s+]/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function isGmUnlocked() {
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.isGmUnlocked === "function") {
      return global.LIVRO_ALMA_STORE.isGmUnlocked();
    }
    return false;
  }

  function resolveRarity(raw) {
    const k = norm(raw);
    if (k === "comum" || k === "common") return "Comum";
    if (k === "incomum" || k === "uncommon") return "Incomum";
    if (k === "raro" || k === "rare") return "Raro";
    if (k === "muito raro" || k === "muito_raro" || k === "very rare") return "Muito Raro";
    if (k === "lendario" || k === "legendary") return "Lendário";
    if (k === "artefato" || k === "artifact") return "Artefato";
    return "Incomum";
  }

  function normalizeOrbCategoryId(rawId) {
    if (!rawId) return "universal";
    const key = String(rawId).trim().toLowerCase();
    if (ESSENCE_ORB_CATEGORIES[key]) return key;
    const clean = norm(key).replace(/\s+/g, "_");
    if (ESSENCE_ORB_CATEGORIES[clean]) return clean;
    if (LEGACY_ORB_CATEGORY_MAP[clean]) return LEGACY_ORB_CATEGORY_MAP[clean];
    if (LEGACY_ORB_CATEGORY_MAP[key]) return LEGACY_ORB_CATEGORY_MAP[key];
    return "universal";
  }

  function resolvePriority(source, explicitPriority) {
    if (Number.isFinite(Number(explicitPriority)) && Number(explicitPriority) > 0) {
      return Number(explicitPriority);
    }
    if (source && SOURCE_PRIORITY[source] != null) return SOURCE_PRIORITY[source];
    const s = norm(source);
    if (s.includes("dmg")) return 1;
    if (s.includes("campanha")) return 2;
    if (s.includes("trevas") || s.includes("arkanum")) return 3;
    return 4;
  }

  function detectMagicBonus(raw) {
    if (raw.magicBonus != null && Number.isFinite(Number(raw.magicBonus))) {
      return Math.max(0, Math.min(3, parseInt(raw.magicBonus, 10) || 0));
    }
    const nameMatch = String(raw.name || "").match(/\+\s*([1-3])\b/);
    if (nameMatch) return parseInt(nameMatch[1], 10);
    return 0;
  }

  function detectImplicitConsumable(raw, itemType) {
    if (CONSUMABLE_TYPES.has(itemType)) return true;
    const invCat = norm(raw.category || raw.invCategory || "");
    if (invCat === "consumable" || invCat === "ammo") return true;
    const sub = norm(raw.subType || "");
    if (["oil", "poison_dose", "alcoholic_drink", "ammo_base", "ammo_mod", "ammo_crafted", "powder", "herb", "raw_material", "essence_orb"].includes(sub)) {
      return true;
    }
    // Heurística focada em consumíveis maravilhosos do DMG 2024 sem flag explícita
    const n = norm(`${raw.name || raw.nome || ""} ${raw.enName || raw.en || ""}`);
    if (/\b(po do desaparecimento|po da seca|po de espirrar|po magico|cola soberana|solvente universal|pena de quaal|pena simbolica|contas de forca|unguento de keoghtom|pigmentos maravilhosos|vela de invocacao|bolsa de feijoes|saco de feijoes|colar de bolas de fogo|pedra elemental|gema elemental|tinta maravilhosa)\b/.test(n)) {
      return true;
    }
    return false;
  }

  /**
   * Classificador determinístico de Orbe de Essência para QUALQUER item
   * (tanto os 800+ itens mágicos quanto equipamentos mundanos do Inventário).
   * Regra inegociável: Consumíveis e Artefatos retornam `eligible: false`.
   */
  function resolveEssenceOrbCategory(itemOrSpec, opts) {
    if (!itemOrSpec || typeof itemOrSpec !== "object") {
      return { eligible: false, reason: "invalid", message: "Item inválido." };
    }
    const o = opts || {};
    const itemType = String(itemOrSpec.itemType || itemOrSpec.type || "").trim();
    const rarity = itemOrSpec.rarity ? resolveRarity(itemOrSpec.rarity) : null;
    const isConsumable = itemOrSpec.isConsumable != null
      ? Boolean(itemOrSpec.isConsumable)
      : detectImplicitConsumable(itemOrSpec, itemType);

    if (isConsumable || CONSUMABLE_TYPES.has(itemType)) {
      return {
        eligible: false,
        reason: "consumable",
        categoryId: null,
        category: null,
        message: "Itens consumíveis (poções, elixires, óleos, bálsamos, pergaminhos, munições e itens de uso único) não podem ser encantados com Orbes de Essência."
      };
    }

    if (!o.allowArtifacts && rarity === "Artefato") {
      return {
        eligible: false,
        reason: "artifact",
        categoryId: null,
        category: null,
        message: "Artefatos são relíquias únicas de campanha e não podem ser criados via Orbes de Essência."
      };
    }

    // Sobrescrita explícita (ex.: item homebrew ou regra especial)
    if (itemOrSpec.orbCategory) {
      const explicitId = normalizeOrbCategoryId(itemOrSpec.orbCategory);
      if (explicitId && explicitId !== "universal" && ESSENCE_ORB_CATEGORIES[explicitId]) {
        return {
          eligible: true,
          reason: "ok",
          categoryId: explicitId,
          category: ESSENCE_ORB_CATEGORIES[explicitId]
        };
      }
    }

    const t = norm(itemType);
    const kind = norm(itemOrSpec.itemKind || itemOrSpec.invCategory || itemOrSpec.category || "");
    const sub = norm(itemOrSpec.subType || "");
    const n = norm(`${itemOrSpec.name || itemOrSpec.nome || ""} ${itemOrSpec.enName || itemOrSpec.en || ""}`);

    let catId = null;

    // 1. Tipos estruturais diretos sem ambiguidade
    if (t === "arma" || kind === "weapon" || itemOrSpec.weaponId) {
      catId = "orb_marcial";
    } else if (t === "armadura" || t === "escudo" || kind === "armor" || kind === "shield" || itemOrSpec.armorId || itemOrSpec.shieldId) {
      catId = "orb_bastiao";
    } else if (t === "anel") {
      catId = "orb_joalheria";
    } else if (sub === "instrument" || itemOrSpec.instrumentId) {
      catId = "orb_sonora";
    } else if (sub === "tool" || itemOrSpec.toolId) {
      catId = "orb_artifice";
    }

    // 2. Classificação semântica de Vestimentas, Focos, Itens Maravilhosos e Mundanos
    if (!catId) {
      if (/\b(tapete|vassoura voadora|vassoura de voo|pilao voador|balao de voar|carruagem|abobora|navio|barco|juggernaut|arca de|gag noz|ancora|ferradura|bussola|astrolabio|relogio|ampulheta|jaspe solar|sela|carroca)\b/.test(n)) {
        catId = "orb_travessia";
      } else if (/\b(mascara|oculos|lentes|olhos de|olhos do|chapeu|capuz|elmo|capacete|tiara|diadema|coroa|chifre do rinoceronte)\b/.test(n)) {
        catId = "orb_face";
      } else if (/\b(flauta|harpa|lira|yan ti|tambor|quodbas|gaita|sino|gongo|chifre de|chifre do|trombeta|trompa|apito|diapasao|piano|alaude|violino|citara|corneta|instrumento musical)\b/.test(n)) {
        catId = "orb_sonora";
      } else if (/\b(espelho|quadro|pintura|livro|grimorio|tomo|manual|diario|horoscopo|tabua|papel|papiro|pena de ditado|mapa|baralho|cartas de adivinhacao|dados|paleta|xadrez)\b/.test(n)) {
        catId = "orb_saber";
      } else if (/\b(estatueta|estatua|aranhas de metal|cucko|papagaio de cristal|pedra de estimacao|bandeira|estandarte|fortaleza|cabana|hem |banheira|poco de|forja|bigorna|menir|forca da justica|arca da alianca|balanca de anubis|cabeca da medusa|trono|altar)\b/.test(n)) {
        catId = "orb_dominio";
      } else if (/\b(mochila|bolsa|saco|bau|buraco portatil|caixa|cofre|pyxis|barril|cesta|jarra|jarro|cantil|odre|caldeirao|bacia|bule|taca|calice|caneca|xicara|urna|frasco|garrafa|decantador|cornucopia|rython|vaso|aljava|trabalhador.*joias|triturador.*joias)\b/.test(n)) {
        catId = "orb_recipientes";
      } else if (t === "cajado" || t === "varinha" || t === "bastao" || t === "foco" || kind === "focus" || itemOrSpec.focusId || /\b(bola de cristal|orbe|esfera negra|cetro|pentagrama|roda de zoroastro|cranio|simbolo sagrado|mao de st|santo sudario|santo graal|quarto prego)\b/.test(n)) {
        catId = "orb_arcana";
      } else if (t === "vestimenta" || kind === "clothing" || /\b(capa|manto|robe|batina|tunica|capote|tarnish|vestuario|veste|roupa|traje|lynx|bota|sapato|sapatilha|sandalia|cinto|cinturao|luva|manopla|faixa|bracadeira|bracelete|asas|velocino|cachecol|lencol)\b/.test(n)) {
        catId = "orb_tecelagem";
      } else if (/\b(anel|alianca|amuleto|colar|medalhao|pingente|broche|brinco|insignia|escaravelho|ankh|talisma|agata|ametista|rubi|safira|diamante|esmeralda|perola|turmalina|turquesa|cristal|pedra de rurig|pedra do poco|pedra filosofal|pedra ioun|olho de agamotto|olho mau|olho do perito|dedos d|dente de sabre|fivela)\b/.test(n)) {
        catId = "orb_joalheria";
      } else {
        // Ferramentas, chaves, cadeados, tesouras, cordas, correntes, laços, grilhões, escadas,
        // ganchos, armadilhas, cubos, balanças, ábacos, lamparinas, lâmpadas, braseiros, candelabros, incensários, vassouras utilitárias
        catId = "orb_artifice";
      }
    }

    const category = ESSENCE_ORB_CATEGORIES[catId] || ESSENCE_ORB_CATEGORIES.orb_artifice;
    return {
      eligible: true,
      reason: "ok",
      categoryId: category.id,
      category
    };
  }

  function resolveLoadoutMeta(raw, itemType) {
    const typeNorm = norm(itemType);
    const nameNorm = norm(raw.name || "");
    const explicitCat = raw.invCategory || "";

    if (typeNorm === "arma" || raw.weaponId) {
      return { invCategory: explicitCat || "weapon", equipSlot: raw.equipSlot || "mainHandId", nonStackable: true };
    }
    if (typeNorm === "armadura" || raw.armorId) {
      return { invCategory: explicitCat || "armor", equipSlot: raw.equipSlot || "armorId", nonStackable: true };
    }
    if (typeNorm === "escudo" || raw.shieldId) {
      return { invCategory: explicitCat || "shield", equipSlot: raw.equipSlot || "shieldId", nonStackable: true };
    }
    if (typeNorm === "cajado" || typeNorm === "varinha" || typeNorm === "bastao" || typeNorm === "foco" || raw.focusId) {
      return { invCategory: explicitCat || "focus", equipSlot: raw.equipSlot || "focusId", nonStackable: true };
    }
    if (typeNorm === "vestimenta" || /\b(manto|capa|robe|tunica|veste|traje)\b/.test(nameNorm)) {
      return { invCategory: explicitCat || "clothing", equipSlot: raw.equipSlot || null, nonStackable: true };
    }
    if (CONSUMABLE_TYPES.has(itemType)) {
      return { invCategory: explicitCat || (typeNorm === "municao" ? "ammo" : "consumable"), equipSlot: null, nonStackable: false };
    }
    return { invCategory: explicitCat || "quest", equipSlot: raw.equipSlot || null, nonStackable: Boolean(raw.nonStackable) };
  }

  function buildDefaultSurfaceDesc(itemType) {
    const map = {
      "Arma": "Arma de equilíbrio incomum cujo metal parece preservar um brilho sutil mesmo sob pouca luz.",
      "Armadura": "Peça de proteção com juntas ajustadas com precisão rara e gravações discretas.",
      "Escudo": "Escudo surpreendentemente firme cuja superfície aparenta resistir a arranhões comuns.",
      "Anel": "Aro metálico trabalhado com esmero, levemente morno ao contato prolongado com a pele.",
      "Poção": "Frasco selado contendo líquido denso de cor marcante que cintila ao ser agitado.",
      "Elixir": "Ampola de vidro fino com fluido aromático e pequenas partículas luminosas em suspensão.",
      "Óleo": "Frasco bojudo contendo óleo viscoso e perfumado que reflete faíscas sob a luz.",
      "Bálsamo": "Pote compacto com pomada herbal espessa de odor pungente e textura sedosa.",
      "Pergaminho": "Rolo de pergaminho tratado coberto por caligrafia meticulosa em tinta metálica.",
      "Cajado": "Cajado de madeira nobre com veios simétricos e ponteira metálica trabalhada.",
      "Varinha": "Haste esguia de acabamento refinado que produz leve formigamento nos dedos.",
      "Bastão": "Bastão maciço de metal gravado com linhas geométricas regulares.",
      "Foco": "Objeto ritualístico polido que parece vibrar quase imperceptivelmente em ambientes silenciosos.",
      "Vestimenta": "Tecido de trama fina e corte impecável que jamais amassa ou acumula poeira facilmente.",
      "Munição": "Munição de balanceamento impecável com ponteira tratada em liga incomum."
    };
    return map[itemType] || "Objeto de acabamento incomum que emana uma presença sutil sob exame atento.";
  }

  function normalizeItem(raw, packMeta) {
    if (!raw || (!raw.name && !raw.nome)) return null;
    const meta = packMeta || {};
    const name = String(raw.name || raw.nome).trim();
    const rarity = resolveRarity(raw.rarity || raw.raridade || "Incomum");
    const rarObj = RARITIES[rarity] || RARITIES["Incomum"];
    const itemType = String(raw.itemType || raw.type || "Item Maravilhoso").trim();
    const isConsumable = raw.isConsumable != null
      ? Boolean(raw.isConsumable)
      : detectImplicitConsumable(raw, itemType);
    const source = String(raw.source || meta.source || "DMG 2024").trim();
    const priority = resolvePriority(source, raw.priority != null ? raw.priority : meta.priority);
    const loadout = resolveLoadoutMeta(raw, itemType);
    const magicBonus = detectMagicBonus(raw);

    const defaultValue = isConsumable ? rarObj.consumablePo : rarObj.pricePo;
    const valuePo = raw.valuePo != null && Number.isFinite(Number(raw.valuePo)) && Number(raw.valuePo) >= 0
      ? Number(raw.valuePo)
      : defaultValue;

    const id = String(raw.id || `mi_${norm(name).replace(/\s+/g, "_").slice(0, 42)}`).trim();
    const attunement = Boolean(raw.attunement);
    const attunementNote = typeof raw.attunement === "string"
      ? raw.attunement
      : (raw.attunementNote || (attunement ? "Requer Sintonização" : ""));

    const themes = Array.isArray(raw.themes) && raw.themes.length
      ? raw.themes.slice()
      : (loadout.invCategory === "weapon" || loadout.invCategory === "armor" || loadout.invCategory === "shield"
          ? ["armaments"]
          : (loadout.invCategory === "focus" ? ["arcana"] : ["implements"]));

    const baseObj = Object.assign({}, raw, {
      id,
      name,
      enName: String(raw.enName || raw.en || "").trim(),
      rarity,
      itemType,
      themes,
      source,
      priority,
      packId: String(raw.packId || meta.packId || "core").trim(),
      attunement,
      attunementNote,
      valuePo,
      priceFixed: raw.priceFixed != null ? Boolean(raw.priceFixed) : (source !== "DMG 2024" || isConsumable),
      weightKg: raw.weightKg != null && Number.isFinite(Number(raw.weightKg)) ? Math.max(0, Number(raw.weightKg)) : (isConsumable ? 0.25 : 0.5),
      unidentifiedName: String(raw.unidentifiedName || `${itemType} Misterioso(a)`).trim(),
      surfaceDesc: String(raw.surfaceDesc || buildDefaultSurfaceDesc(itemType)).trim(),
      effect: String(raw.effect || raw.desc || "").trim(),
      effectKey: raw.effectKey ? norm(raw.effectKey) : "",
      cursed: Boolean(raw.cursed),
      isConsumable,
      isHomebrew: Boolean(raw.isHomebrew || source === "Homebrew"),
      magicBonus,
      invCategory: loadout.invCategory,
      equipSlot: loadout.equipSlot,
      nonStackable: loadout.nonStackable,
      // Metadados opcionais de produção em Bancadas (Poções, Elixires, Óleos & Bálsamos)
      craftable: Boolean(raw.craftable),
      benchId: raw.benchId || null,
      craftDC: raw.craftDC != null ? Number(raw.craftDC) : null,
      craftTime: raw.craftTime || "",
      craftCostPo: raw.craftCostPo != null ? Number(raw.craftCostPo) : null,
      ingredients: raw.ingredients || null,
      specialIngredient: raw.specialIngredient || "",
      treatsConditions: Array.isArray(raw.treatsConditions) ? raw.treatsConditions.slice() : []
    });

    // Classificação automática para o sistema de 65 Orbes de Essência
    const orbRes = resolveEssenceOrbCategory(baseObj);
    baseObj.enchantableWithOrb = Boolean(orbRes.eligible);
    baseObj.orbCategory = orbRes.eligible ? orbRes.categoryId : null;
    baseObj.orbTier = orbRes.eligible ? (rarObj.orbTier || null) : null;
    baseObj.orbIneligibleReason = orbRes.eligible ? "" : (orbRes.reason || "");

    return baseObj;
  }

  /* --------------------------------------------------------------------------
     2. ARMAZENAMENTO CENTRAL, HIERARQUIA & DEDUPLICAÇÃO RIGOROSA
     -------------------------------------------------------------------------- */
  const legacyDmg = global.LIVRO_ALMA_ITENS_MAGICOS || null;
  const THEMES = (legacyDmg && legacyDmg.THEMES) || DEFAULT_THEMES;
  const RARITIES = Object.assign({}, DEFAULT_RARITIES, (legacyDmg && legacyDmg.RARITIES) || {});
  RARITY_ORDER.forEach((r) => {
    if (RARITIES[r] && DEFAULT_RARITIES[r] && !("orbTier" in RARITIES[r])) {
      RARITIES[r].orbTier = DEFAULT_RARITIES[r].orbTier;
    }
  });
  const CRAFTING_TABLE_2024 = (legacyDmg && legacyDmg.CRAFTING_TABLE_2024) || RARITY_ORDER.filter((r) => r !== "Artefato").map((r) => ({
    rarity: r,
    marketPo: RARITIES[r].pricePo,
    consumableMarketPo: RARITIES[r].consumablePo,
    craftCostPo: RARITIES[r].craftCostPo,
    craftDays: RARITIES[r].craftDays,
    note: "Consumíveis (Poções/Pergaminhos) levam metade do tempo e metade do custo."
  }));
  const POTION_MISCIBILITY = (legacyDmg && legacyDmg.POTION_MISCIBILITY) || [];
  const QUIRKS_DB = (legacyDmg && legacyDmg.QUIRKS_DB) || { creators: [], minorProperties: [], quirks: [] };

  const ALL_ITEMS = [];
  const BY_ID = {};
  const BY_NORM_NAME = {};
  const BY_EFFECT_KEY = {};
  const REGISTERED_PACKS = [];
  const DEDUP_LOG = { skippedCount: 0, replacedCount: 0, byPack: {} };
  const COUNTS = { total: 0, byRarity: {}, bySource: {}, byType: {}, byOrbCategory: {}, craftable: 0, enchantable: 0, consumables: 0, artifacts: 0 };

  function rebuildCounts() {
    COUNTS.total = ALL_ITEMS.length;
    COUNTS.byRarity = {};
    COUNTS.bySource = {};
    COUNTS.byType = {};
    COUNTS.byOrbCategory = {};
    COUNTS.craftable = 0;
    COUNTS.enchantable = 0;
    COUNTS.consumables = 0;
    COUNTS.artifacts = 0;

    RARITY_ORDER.forEach((r) => { COUNTS.byRarity[r] = 0; });
    ESSENCE_ORB_SPECIFIC_LIST.forEach((c) => { COUNTS.byOrbCategory[c.id] = 0; });

    ALL_ITEMS.forEach((it) => {
      COUNTS.byRarity[it.rarity] = (COUNTS.byRarity[it.rarity] || 0) + 1;
      COUNTS.bySource[it.source] = (COUNTS.bySource[it.source] || 0) + 1;
      COUNTS.byType[it.itemType] = (COUNTS.byType[it.itemType] || 0) + 1;
      if (it.craftable) COUNTS.craftable += 1;
      if (it.isConsumable) COUNTS.consumables += 1;
      if (it.rarity === "Artefato") COUNTS.artifacts += 1;
      if (it.enchantableWithOrb && it.orbCategory) {
        COUNTS.enchantable += 1;
        COUNTS.byOrbCategory[it.orbCategory] = (COUNTS.byOrbCategory[it.orbCategory] || 0) + 1;
      }
    });
  }

  function findCollision(item) {
    if (BY_ID[item.id]) return BY_ID[item.id];
    const nName = norm(item.name);
    if (nName && BY_NORM_NAME[nName]) return BY_NORM_NAME[nName];
    const nEn = norm(item.enName);
    if (nEn && BY_NORM_NAME[nEn]) return BY_NORM_NAME[nEn];
    if (item.effectKey && BY_EFFECT_KEY[item.effectKey]) return BY_EFFECT_KEY[item.effectKey];
    return null;
  }

  function indexItem(item) {
    BY_ID[item.id] = item;
    const nName = norm(item.name);
    if (nName) BY_NORM_NAME[nName] = item;
    const nEn = norm(item.enName);
    if (nEn) BY_NORM_NAME[nEn] = item;
    if (item.effectKey) BY_EFFECT_KEY[item.effectKey] = item;
  }

  function registerMagicItems(itemsArray, packMeta) {
    const arr = Array.isArray(itemsArray) ? itemsArray : [];
    const meta = packMeta || {};
    const packId = String(meta.packId || `pack_${REGISTERED_PACKS.length + 1}`);
    let added = 0;
    let skipped = 0;
    let replaced = 0;

    arr.forEach((raw) => {
      const item = normalizeItem(raw, meta);
      if (!item) return;

      const existing = findCollision(item);
      if (existing) {
        if (item.priority < existing.priority) {
          const idx = ALL_ITEMS.indexOf(existing);
          if (idx >= 0) ALL_ITEMS[idx] = item;
          indexItem(item);
          replaced += 1;
          DEDUP_LOG.replacedCount += 1;
        } else {
          skipped += 1;
          DEDUP_LOG.skippedCount += 1;
        }
        return;
      }

      ALL_ITEMS.push(item);
      indexItem(item);
      added += 1;
    });

    REGISTERED_PACKS.push({
      packId,
      label: meta.label || packId,
      source: meta.source || "Desconhecida",
      priority: resolvePriority(meta.source, meta.priority),
      received: arr.length,
      added,
      skipped,
      replaced
    });
    DEDUP_LOG.byPack[packId] = { received: arr.length, added, skipped, replaced };
    rebuildCounts();

    if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.invalidateIndex === "function") {
      global.LIVRO_ALMA_SEARCH.invalidateIndex();
    }

    return { packId, added, skipped, replaced, total: ALL_ITEMS.length };
  }

  /* --------------------------------------------------------------------------
     3. LEITURA DINÂMICA DE ITENS HOMEBREW, CONSULTAS DE ORBES & AUDITORIA
     -------------------------------------------------------------------------- */
  function getCampaignHomebrewItems() {
    const st = global.LIVRO_ALMA_STORE || null;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const rawList = (camp && camp.homebrew && Array.isArray(camp.homebrew.items)) ? camp.homebrew.items : [];
    return rawList.map((r) => normalizeItem(Object.assign({ isHomebrew: true, source: "Homebrew", priority: 4 }, r), {
      packId: "homebrew_campaign",
      source: "Homebrew",
      priority: 4
    })).filter(Boolean);
  }

  function getAll(opts) {
    const o = opts || {};
    const hb = o.excludeHomebrew ? [] : getCampaignHomebrewItems();
    return hb.length ? ALL_ITEMS.concat(hb) : ALL_ITEMS.slice();
  }

  function getById(id) {
    if (!id) return null;
    if (BY_ID[id]) return BY_ID[id];
    return getCampaignHomebrewItems().find((x) => x.id === id) || null;
  }

  function findByName(name) {
    const n = norm(name);
    if (!n) return null;
    if (BY_NORM_NAME[n]) return BY_NORM_NAME[n];
    return getCampaignHomebrewItems().find((x) => norm(x.name) === n || norm(x.enName) === n) || null;
  }

  function getCraftableByBench(benchId) {
    const bNorm = norm(benchId);
    return getAll().filter((it) => it.craftable && (!bNorm || norm(it.benchId) === bNorm));
  }

  /**
   * Lista itens permanentes encantáveis filtrados por Categoria de Orbe e/ou Raridade.
   * Nunca retorna consumíveis nem artefatos.
   */
  function getEnchantableItemsByOrb(orbCategoryId, rarityOrTier, opts) {
    const o = opts || {};
    const catId = orbCategoryId && orbCategoryId !== "all" ? normalizeOrbCategoryId(orbCategoryId) : "all";
    const wantedRarity = rarityOrTier && rarityOrTier !== "all" ? resolveRarity(rarityOrTier) : null;
    const q = norm(o.query || "");

    return getAll({ excludeHomebrew: Boolean(o.excludeHomebrew) }).filter((it) => {
      if (!it.enchantableWithOrb || it.isConsumable || it.rarity === "Artefato") return false;
      if (catId !== "all" && catId !== "universal" && it.orbCategory !== catId) return false;
      if (wantedRarity && it.rarity !== wantedRarity) return false;
      if (q) {
        const hay = norm(`${it.name} ${it.enName} ${it.itemType} ${it.effect}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const oa = (RARITIES[a.rarity] && RARITIES[a.rarity].order) || 9;
      const ob = (RARITIES[b.rarity] && RARITIES[b.rarity].order) || 9;
      return (oa - ob) || a.name.localeCompare(b.name, "pt-BR");
    });
  }

  function getOrbCoverageAudit() {
    const all = getAll();
    const byCategory = {};
    ESSENCE_ORB_SPECIFIC_LIST.forEach((c) => { byCategory[c.id] = { label: `${c.icon} ${c.label}`, count: 0, sample: [] }; });
    const uncategorized = [];
    let blockedConsumables = 0;
    let blockedArtifacts = 0;

    all.forEach((it) => {
      if (it.isConsumable) { blockedConsumables += 1; return; }
      if (it.rarity === "Artefato") { blockedArtifacts += 1; return; }
      if (!it.enchantableWithOrb || !it.orbCategory || !byCategory[it.orbCategory]) {
        uncategorized.push(it.name);
        return;
      }
      byCategory[it.orbCategory].count += 1;
      if (byCategory[it.orbCategory].sample.length < 4) {
        byCategory[it.orbCategory].sample.push(it.name);
      }
    });

    return {
      totalCatalog: all.length,
      enchantablePermanent: all.length - blockedConsumables - blockedArtifacts - uncategorized.length,
      blockedConsumables,
      blockedArtifacts,
      uncategorizedCount: uncategorized.length,
      uncategorized,
      byCategory
    };
  }

  function getSources() {
    const set = new Set(ALL_ITEMS.map((x) => x.source).filter(Boolean));
    if (getCampaignHomebrewItems().length) set.add("Homebrew");
    return Array.from(set).sort();
  }

  function getStats() {
    const hbCount = getCampaignHomebrewItems().length;
    return {
      totalStatic: ALL_ITEMS.length,
      totalHomebrew: hbCount,
      total: ALL_ITEMS.length + hbCount,
      counts: Object.assign({}, COUNTS),
      packs: REGISTERED_PACKS.slice(),
      dedup: Object.assign({}, DEDUP_LOG)
    };
  }

  /* --------------------------------------------------------------------------
     4. FILTROS, SORTEADOR POR TEMA/RARIDADE & CONVERSORES DE INVENTÁRIO
     -------------------------------------------------------------------------- */
  function filterMagicItems(filters, bypassGmLock) {
    if (!bypassGmLock && !isGmUnlocked()) return [];
    const f = filters || {};
    const q = norm(f.query || "");
    const list = getAll({ excludeHomebrew: Boolean(f.excludeHomebrew) });

    return list.filter((item) => {
      if (f.rarity && f.rarity !== "all" && item.rarity !== f.rarity) return false;
      if (f.theme && f.theme !== "all" && !item.themes.includes(f.theme)) return false;
      if (f.itemType && f.itemType !== "all" && item.itemType !== f.itemType) return false;
      if (f.source && f.source !== "all" && item.source !== f.source) return false;
      if (f.orbCategory && f.orbCategory !== "all") {
        const wantedOrb = normalizeOrbCategoryId(f.orbCategory);
        if (wantedOrb === "universal") {
          if (!item.enchantableWithOrb) return false;
        } else if (item.orbCategory !== wantedOrb) {
          return false;
        }
      }
      if (f.enchantableOnly && !item.enchantableWithOrb) return false;
      if (f.benchId && f.benchId !== "all" && norm(item.benchId) !== norm(f.benchId)) return false;
      if (f.craftableOnly && !item.craftable) return false;
      if (f.attunementOnly && !item.attunement) return false;
      if (f.cursedOnly && !item.cursed) return false;
      if (f.homebrewOnly && !item.isHomebrew) return false;
      if (q) {
        const orbLbl = item.orbCategory && ESSENCE_ORB_CATEGORIES[item.orbCategory] ? ESSENCE_ORB_CATEGORIES[item.orbCategory].label : "";
        const hay = norm(`${item.name} ${item.enName} ${item.itemType} ${item.rarity} ${item.source} ${orbLbl} ${item.unidentifiedName} ${item.surfaceDesc} ${item.effect}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const oa = (RARITIES[a.rarity] && RARITIES[a.rarity].order) || 9;
      const ob = (RARITIES[b.rarity] && RARITIES[b.rarity].order) || 9;
      return (oa - ob) || a.name.localeCompare(b.name, "pt-BR");
    });
  }

  function rollRandomMagicItem(options) {
    const opts = options || {};
    const wantedRarity = opts.rarity && opts.rarity !== "all" ? resolveRarity(opts.rarity) : null;
    const wantedTheme = opts.theme && opts.theme !== "all" ? opts.theme : null;
    const wantedType = opts.itemType && opts.itemType !== "all" ? opts.itemType : null;
    const wantedOrbCat = opts.orbCategory && opts.orbCategory !== "all" ? normalizeOrbCategoryId(opts.orbCategory) : null;
    const includeArtifacts = Boolean(opts.includeArtifacts);
    const all = getAll({ excludeHomebrew: Boolean(opts.excludeHomebrew) });

    let pool = all.filter((item) => {
      if (!includeArtifacts && item.rarity === "Artefato") return false;
      if (opts.excludeCursed && item.cursed) return false;
      if (opts.excludeConsumables && item.isConsumable) return false;
      if (wantedRarity && item.rarity !== wantedRarity) return false;
      if (wantedTheme && !item.themes.includes(wantedTheme)) return false;
      if (wantedType && item.itemType !== wantedType) return false;
      if (wantedOrbCat && wantedOrbCat !== "universal" && item.orbCategory !== wantedOrbCat) return false;
      return true;
    });

    if (!pool.length && wantedRarity) {
      pool = all.filter((item) => item.rarity === wantedRarity && (includeArtifacts || item.rarity !== "Artefato") && (!opts.excludeConsumables || !item.isConsumable));
    }
    if (!pool.length) {
      pool = all.filter((item) => item.rarity !== "Artefato" && (!opts.excludeConsumables || !item.isConsumable));
    }
    return pickRandom(pool);
  }

  function toUnidentifiedLootEntry(itemOrId) {
    const item = typeof itemOrId === "string" ? getById(itemOrId) : itemOrId;
    if (!item) return null;
    return {
      name: item.unidentifiedName || `${item.itemType} Misterioso(a)`,
      realName: item.name,
      magicItemId: item.id,
      rarity: item.rarity,
      orbCategory: item.orbCategory || null,
      isConsumable: Boolean(item.isConsumable),
      category: item.isConsumable ? "consumable" : "quest",
      qty: 1,
      weightKg: item.weightKg,
      valuePo: item.valuePo,
      requiresAttunement: item.attunement,
      identified: false,
      desc: `${item.surfaceDesc} (Aura mágica sutil — use Identificação ou 1 Descanso Curto para revelar suas propriedades.)`
    };
  }

  function toInventoryPayload(itemOrId, opts) {
    const item = typeof itemOrId === "string" ? getById(itemOrId) : itemOrId;
    if (!item) return null;
    if (opts && opts.unidentified) return toUnidentifiedLootEntry(item);

    const payload = {
      name: item.name,
      magicItemId: item.id,
      rarity: item.rarity,
      itemType: item.itemType,
      orbCategory: item.orbCategory || null,
      isConsumable: Boolean(item.isConsumable),
      category: item.invCategory || (item.isConsumable ? "consumable" : "quest"),
      qty: Math.max(1, Number(opts && opts.qty) || 1),
      weightKg: item.weightKg,
      valuePo: item.priceFixed ? item.valuePo : 0,
      requiresAttunement: item.attunement,
      nonStackable: item.nonStackable,
      identified: true,
      desc: `[${item.rarity} • ${item.itemType}${item.attunement ? " • Sintonização" : ""}] ${item.effect}`
    };

    if (item.magicBonus > 0) payload.magicBonus = item.magicBonus;
    if (item.weaponId) payload.weaponId = item.weaponId;
    if (item.armorId)  payload.armorId = item.armorId;
    if (item.shieldId) payload.shieldId = item.shieldId;
    if (item.focusId)  payload.focusId = item.focusId;
    if (item.armorCategory) payload.armorCategory = item.armorCategory;
    if (item.treatsConditions && item.treatsConditions.length) payload.treatsConditions = item.treatsConditions.slice();
    return payload;
  }

  function rollPotionMiscibility() {
    if (legacyDmg && typeof legacyDmg.rollPotionMiscibility === "function") {
      return legacyDmg.rollPotionMiscibility();
    }
    const r = rollDie(100);
    const row = POTION_MISCIBILITY.find((p) => r >= p.min && r <= p.max) || POTION_MISCIBILITY[0] || { title: "Normal", effect: "Ambas funcionam normalmente." };
    return { roll: r, title: row.title, effect: row.effect };
  }

  function rollMagicItemQuirk() {
    if (legacyDmg && typeof legacyDmg.rollMagicItemQuirk === "function") {
      return legacyDmg.rollMagicItemQuirk();
    }
    return {
      creator: pickRandom(QUIRKS_DB.creators) || "",
      minorProperty: pickRandom(QUIRKS_DB.minorProperties) || "",
      quirk: pickRandom(QUIRKS_DB.quirks) || ""
    };
  }

  /* --------------------------------------------------------------------------
     5. INGESTÃO AUTOMÁTICA DO DMG 2024 & EXPORTAÇÃO RETROCOMPATÍVEL
     -------------------------------------------------------------------------- */
  if (legacyDmg && Array.isArray(legacyDmg.LIST) && legacyDmg.LIST.length) {
    registerMagicItems(legacyDmg.LIST, {
      packId: "dmg_2024_core",
      label: "DMG 2024 (Base Oficial)",
      source: "DMG 2024",
      priority: 1
    });
  }

  const API = {
    VERSION: "7.1.0",
    SOURCE_PRIORITY,
    THEMES,
    RARITIES,
    RARITY_ORDER,
    ITEM_TYPES,
    CONSUMABLE_TYPES,
    ESSENCE_ORB_CATEGORIES,
    ESSENCE_ORB_CATEGORY_ORDER,
    ESSENCE_ORB_SPECIFIC_LIST,
    LEGACY_ORB_CATEGORY_MAP,
    CRAFTING_TABLE_2024,
    POTION_MISCIBILITY,
    QUIRKS_DB,

    LIST: ALL_ITEMS,
    BY_ID,
    COUNTS,

    registerMagicItems,
    getAll,
    getCampaignHomebrewItems,
    getById,
    findByName,
    getCraftableByBench,
    normalizeOrbCategoryId,
    resolveEssenceOrbCategory,
    getEnchantableItemsByOrb,
    getOrbCoverageAudit,
    getSources,
    getStats,
    isGmUnlocked,
    filterMagicItems,
    rollRandomMagicItem,
    toUnidentifiedLootEntry,
    toInventoryPayload,
    rollPotionMiscibility,
    rollMagicItemQuirk
  };

  global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS = API;
  global.LIVRO_ALMA_ITENS_MAGICOS = API;
})(window);
