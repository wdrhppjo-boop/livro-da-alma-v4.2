/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: GERADOR DE LOJAS PERSISTENTE
   (800+ ITENS, 65 ORBES 12+1, PLACA PROCEDURAL, RETRATO DO LOJISTA & ARTE HiDPI)
   Arquivo: js/ui/mestre/geradores/gen-lojas.js
   Exportação Global: window.LIVRO_ALMA_GEN_LOJAS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/ui/mestre/mestre-itens.js (LIVRO_ALMA_MESTRE_ITENS — Compêndio)
     - js/core/art-engine.js (LIVRO_ALMA_ART — Miniaturas HiDPI de Itens)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART — Retrato do Lojista)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART — Placa de Loja / Selo)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — Moedas & 65 Orbes 12+1)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Exclusivo do Mestre)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Novidades v7.4.0:
     - Placa procedural HiDPI no cabeçalho da loja (madeira/latão, taverna ou
       selo de cera no Mercado Negro), atualizada ao vivo ao editar o nome
     - Retrato procedural HiDPI do lojista adaptado à espécie e ao ramo da loja
     - Preservação integral das pontes com Compêndio, Loot, Tavernas e 65 Orbes
   ============================================================================ */

(function (global) {
  "use strict";

  const SHOP_TYPES = [
    { id: "ferreiro",  icon: "⚒️", name: "Ferreiro & Forja",         tags: ["fronteira", "urbano"],  defaultCats: ["arma", "material", "ferramenta", "defesa", "orbe"], namesA: ["A Bigorna", "O Malho", "A Forja", "O Aço"],       namesB: ["Rubro", "do Anão", "Temperado", "da Montanha", "de Cinzas"] },
    { id: "armeiro",   icon: "🛡️", name: "Armeiro & Arsenal",        tags: ["fronteira", "nobre"],   defaultCats: ["arma", "defesa", "bomba", "orbe"],          namesA: ["O Baluarte", "O Escudo", "A Lâmina", "O Quartel"], namesB: ["de Ferro", "da Guarda", "Real", "do Campeão", "Imbatível"] },
    { id: "boticario", icon: "🌿", name: "Boticário & Alquimista",   tags: ["selvagem", "arcano"],   defaultCats: ["herbalismo", "veneno", "aventura", "orbe"], namesA: ["O Caldeirão", "O Frasco", "A Essência", "O Ramo"], namesB: ["Esmeralda", "da Coruja", "Dourada", "Fumegante", "de Prata"] },
    { id: "arcano",    icon: "🔮", name: "Empório Arcano",           tags: ["arcano", "nobre"],      defaultCats: ["magico", "orbe", "roupa", "defesa"],        namesA: ["O Grimório", "A Torre", "O Orbe", "O Véu"],       namesB: ["Estelar", "do Arquimago", "Cintilante", "de Safira", "das Runas"] },
    { id: "geral",     icon: "🎒", name: "Comerciante Geral",        tags: ["urbano", "fronteira"],  defaultCats: ["aventura", "roupa", "ferramenta", "herbalismo", "cervejeiro"], namesA: ["Empório", "Bazar", "Armazém", "Cantina"],   namesB: ["do Viajante", "da Encruzilhada", "do Norte", "dos Mercadores", "do Trevo"] },
    { id: "joalheiro", icon: "💎", name: "Joalheiro & Antiguidades", tags: ["nobre", "urbano"],      defaultCats: ["tesouro", "roupa", "magico", "orbe"],       namesA: ["A Coroa", "O Rubi", "A Filigrana", "O Cofre"],    namesB: ["Imperial", "Lapidado", "de Platina", "da Aurora", "Antigo"] },
    { id: "negro",     icon: "🕶️", name: "Mercado Negro",            tags: ["submundo", "sombrio"],  defaultCats: ["veneno", "bomba", "magico", "orbe", "tesouro"], namesA: ["O Beco", "A Sombra", "O Corvo", "A Fenda"], namesB: ["Silencioso", "Sem Lei", "do Contrabandista", "da Meia-Noite", "Oculto"] },
    { id: "taverna",   icon: "🍺", name: "Taverna & Estalagem",      tags: ["urbano", "maritimo"],   defaultCats: ["cervejeiro", "aventura", "herbalismo"],     namesA: ["O Javali", "A Caneca", "O Grifo", "A Estrela"],   namesB: ["Bêbado", "Dourada", "Cansado", "da Estrada", "do Alvorecer"] }
  ];

  const SHOP_KEEPER_ROLES = {
    ferreiro:  "ferreiro artifice",
    armeiro:   "guarda soldado",
    boticario: "alquimista artifice",
    arcano:    "mago arquimago",
    geral:     "mercador taverneiro",
    joalheiro: "nobre mercador",
    negro:     "assassino ladino",
    taverna:   "taverneiro mercador"
  };

  const SHOP_SIZES = [
    { id: "vila",      icon: "🏘️", name: "Vila Pequena",       tags: ["fronteira", "selvagem"], minItems: 8,  maxItems: 12, maxRarityOrder: 2, cashMin: 150,  cashMax: 450 },
    { id: "cidade",    icon: "🏙️", name: "Cidade Comercial",   tags: ["urbano"],                minItems: 14, maxItems: 20, maxRarityOrder: 3, cashMin: 800,  cashMax: 2500 },
    { id: "metropole", icon: "🏰", name: "Metrópole / Capital",tags: ["nobre", "urbano"],       minItems: 22, maxItems: 30, maxRarityOrder: 5, cashMin: 4000, cashMax: 15000 }
  ];

  const INFLUENCE_CATS = [
    { id: "arma",       icon: "⚔️", label: "Armas & Fogo" },
    { id: "defesa",     icon: "🛡️", label: "Armaduras/Esc./Focos" },
    { id: "roupa",      icon: "🧥", label: "Roupas & Vestes" },
    { id: "magico",     icon: "✨", label: "Mágicos (800+)" },
    { id: "orbe",       icon: "🔮", label: "65 Orbes (12+1)" },
    { id: "ferramenta", icon: "🛠️", label: "Ferram. & Inst." },
    { id: "material",   icon: "💎", label: "Materiais" },
    { id: "herbalismo", icon: "🌿", label: "Herbalismo" },
    { id: "cervejeiro", icon: "🍺", label: "Bebidas (50) & Desp." },
    { id: "veneno",     icon: "☠️", label: "Venenos" },
    { id: "bomba",      icon: "💣", label: "Bombas/Pólv./Mun." },
    { id: "aventura",   icon: "🎒", label: "Aventura/Pacotes" },
    { id: "tesouro",    icon: "👑", label: "Gemas & Arte" }
  ];

  const RARITY_ORDER = { "comum": 1, "incomum": 2, "raro": 3, "muito raro": 4, "lendario": 5, "artefato": 6 };
  const RARITY_EST_PO = { "comum": 80, "incomum": 350, "raro": 2800, "muito raro": 25000, "lendario": 120000 };

  const NPC_FIRST = ["Borin", "Lyra", "Thalen", "Mira", "Garrick", "Sera", "Dorn", "Nyx", "Vesper", "Orin", "Kael", "Talia", "Bram", "Isolde", "Zara", "Fenris", "Milo", "Hilda"];
  const NPC_LAST  = ["Pedraferro", "Folhaverde", "Ourofino", "Sombravale", "Cobrevelho", "Lumeclaro", "Fioforte", "Bravamar", "Gemaalta", "Cinzaquente", "Ventoáureo", "Ferrovia"];
  const NPC_TRAITS = [
    { text: "Fala rápido e mede o peso da bolsa dos clientes com o olhar.", tags: ["urbano", "submundo"] },
    { text: "Trata cada item como obra de arte e detesta pechinchas agressivas.", tags: ["nobre", "arcano"] },
    { text: "Adora fofocas de aventureiros e dá descontos em troca de histórias reais.", tags: ["fronteira", "urbano"] },
    { text: "Sempre acompanhado por um gato ou corvo que observa os bolsos alheios.", tags: ["submundo", "sombrio", "arcano"] },
    { text: "Ex-aventureiro aposentado que reconhece cicatrizes e armas raras de longe.", tags: ["fronteira", "selvagem"] },
    { text: "Metódico, anota todas as vendas em um livro-caixa trancado a cadeado.", tags: ["urbano", "nobre"] },
    { text: "Cheira mercadorias raras antes de dar preço e reconhece falsificações em segundos.", tags: ["arcano", "nobre", "submundo"] },
    { text: "Mantém uma balança de latão impecável e recusa moedas gastas sem hesitar.", tags: ["urbano", "maritimo"] }
  ];
  const NPC_ATTITUDES = [
    { text: "Amigável (Vantagem p/ barganhar)", tags: ["urbano", "fronteira"] },
    { text: "Pragmático (Justo)", tags: ["urbano", "fronteira", "nobre"] },
    { text: "Ganancioso (CD 16 p/ desconto)", tags: ["nobre", "submundo"] },
    { text: "Desconfiado (Observa furtos)", tags: ["submundo", "sombrio"] },
    { text: "Excêntrico (Aceita trocas curiosas)", tags: ["arcano", "selvagem"] }
  ];

  const SHOP_BACKROOM_RUMORS = [
    { text: "Nos fundos há uma encomenda atrasada da #faccao# — o lojista paga 15% a mais por entregas discretas.", tags: ["urbano", "nobre", "fronteira"] },
    { text: "Um fornecedor do #bairro# sumiu com uma remessa de #material#; quem trouxer notícias ganha desconto permanente.", tags: ["fronteira", "urbano", "maritimo"] },
    { text: "Sob o balcão existe uma peça marcada com #marca# que o lojista só mostra a compradores confiáveis.", tags: ["submundo", "sombrio", "nobre"] },
    { text: "Um rival local espalhou boatos sobre mercadoria adulterada — o lojista suspeita de sabotagem da #faccao#.", tags: ["urbano", "submundo"] },
    { text: "Uma caixa recém-chegada exala #cheiro# e precisa ser identificada antes que o cliente venha buscá-la.", tags: ["arcano", "selvagem", "sombrio"] },
    { text: "O lojista compra informações frescas sobre ruínas e rotas seguras fora do #bairro#.", tags: ["fronteira", "selvagem"] }
  ];

  const SHOP_SENSORY_TEMPLATES = [
    "Prateleiras sob #luz#, cheiro característico de #cheiro# e, vindo dos fundos, #som#.",
    "O balcão de #material# brilha sob #luz# enquanto o ambiente exala #cheiro# e ecoa #som#.",
    "A loja combina #luz#, aroma persistente de #cheiro# e o ruído constante de #som#."
  ];

  const ui = {
    shopType: "geral",
    shopSize: "cidade",
    seed: "",
    pricePreset: "normal",
    pricePct: 100,
    influenceCats: ["aventura", "roupa", "ferramenta", "herbalismo", "cervejeiro"],
    allowMagic: true,
    activeShop: null,
    stockSearch: ""
  };

  let activeRng = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES, MOTOR NARRATIVO v8.3.0, SUÍTE DE ARTE, MIGRAÇÃO & GERAÇÃO
     -------------------------------------------------------------------------- */
  function getNar()         { return global.LIVRO_ALMA_NARRATIVE || null; }
  function getLocker()      { const n = getNar(); return n ? n.getLocker("lojas") : null; }
  function getDice()        { return global.LIVRO_ALMA_DICE || null; }
  function getArt()         { return global.LIVRO_ALMA_ART || null; }
  function getCreatureArt() { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getEmblemArt()   { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getGlossary()    { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getEconomy()     { return global.LIVRO_ALMA_ECONOMY || null; }
  function getGeradores()   { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }

  function ico(name, size, tone) {
    const n = getNar();
    return n ? n.icon(name, size || 14, tone) : "";
  }

  function withSeededRng(rng, fn) {
    const prev = activeRng;
    activeRng = rng;
    try {
      return fn();
    } finally {
      activeRng = prev;
    }
  }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function d(sides, hub) {
    if (activeRng && typeof activeRng.int === "function") return activeRng.int(1, Math.max(1, sides));
    return hub && typeof hub.rollDie === "function" ? hub.rollDie(sides) : Math.floor(Math.random() * sides) + 1;
  }
  function pick(arr, hub) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[d(arr.length, hub) - 1] || arr[0];
  }

  function buildShopTags(typeMeta, sizeMeta) {
    const nar = getNar();
    const raw = (typeMeta && typeMeta.tags ? typeMeta.tags : []).concat(sizeMeta && sizeMeta.tags ? sizeMeta.tags : []);
    return nar ? nar.collectTags(raw) : raw;
  }

  function pickTaggedText(list, rng, tags, hub) {
    const nar = getNar();
    if (nar && rng) {
      const hit = nar.pickWeighted(list, rng, tags);
      return hit ? hit.text : (list[0] ? list[0].text : "");
    }
    const raw = pick(list, hub);
    return raw ? (raw.text || raw) : "";
  }

  function buildShopAmbient(rng, tags) {
    const nar = getNar();
    if (!nar || !rng) {
      return {
        atmosphere: "Prateleiras organizadas sob luz de velas, cheiro de madeira encerada e tilintar de moedas.",
        backroomRumor: "O lojista procura aventureiros confiáveis para uma entrega discreta."
      };
    }
    const tpl = rng.pick(SHOP_SENSORY_TEMPLATES) || SHOP_SENSORY_TEMPLATES[0];
    const atmosphere = nar.expand(tpl, null, rng.fork("atm"), tags);
    const rum = nar.pickWeighted(SHOP_BACKROOM_RUMORS, rng.fork("rum"), tags);
    const backroomRumor = rum ? nar.expand(rum.text, null, rng.fork("rum_exp"), tags) : "";
    return { atmosphere, backroomRumor };
  }
  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }
  function roundPrice(val) {
    if (val >= 10) return Math.round(val);
    return Math.round(val * 100) / 100;
  }

  function renderShopSign(shop, size) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !shop) return "";
    const frame = shop.typeId === "taverna"
      ? "tavern_sign"
      : (shop.typeId === "negro" ? "wax_seal" : "shop_sign");
    return emb.renderThumbHtml({
      id: shop.id,
      name: shop.name || "Loja",
      kind: shop.typeId || "loja",
      category: shop.typeLabel || ""
    }, { frame, size: size || 68 });
  }

  function renderKeeperPortrait(shop) {
    const cArt = getCreatureArt();
    if (!cArt || typeof cArt.renderThumbHtml !== "function" || !shop || !shop.keeper) return "";
    const sp = String(shop.keeper.species || "Humano").trim();
    const spNorm = norm(sp);
    const isHuman = !spNorm || spNorm === "humano" || spNorm === "humana";
    const roleHint = SHOP_KEEPER_ROLES[shop.typeId] || "mercador";
    return cArt.renderThumbHtml({
      id: `sh_keeper_${shop.keeper.name || "anon"}_${spNorm}`,
      name: isHuman ? roleHint : sp,
      type: "humanoide",
      cr: 1
    }, { size: 50, round: true });
  }

  function renderStockThumb(it) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !it) return "";
    const p = it.payload || {};
    const desc = {
      name: it.name || p.name || "Mercadoria",
      category: p.category || it.category || "quest",
      subType: p.subType || (it.orbTier ? "essence_orb" : it.subType || ""),
      rarity: it.rarity || p.rarity || "Comum",
      isMagic: Boolean(it.isMagicItem || p.isMagic),
      orbTier: it.orbTier || p.orbTier || null,
      orbCategory: it.orbCategory || p.orbCategory || null,
      materialId: p.materialId || null,
      toolId: p.toolId || null,
      instrumentId: p.instrumentId || null,
      weaponId: p.weaponId || null,
      armorId: p.armorId || null,
      shieldId: p.shieldId || null,
      focusId: p.focusId || null
    };
    return art.renderThumbHtml(desc, { size: 38 });
  }

  function migrateShopStockOrbs(shop) {
    const econ = getEconomy();
    if (!shop || !Array.isArray(shop.stock) || !econ || typeof econ.normalizeOrbCategory !== "function") return shop;
    shop.stock.forEach((it) => {
      if (!it || !it.orbTier) return;
      const normalized = econ.normalizeOrbCategory(it.orbCategory || "universal");
      it.orbCategory = normalized;
      const tMeta = econ.ORB_META && econ.ORB_META[it.orbTier];
      const cMeta = econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[normalized];
      if (tMeta && cMeta) {
        it.name = `${tMeta.name} — ${cMeta.icon} ${cMeta.label}`;
        it.subType = `Orbe de Essência • ${cMeta.short}`;
      }
      if (it.payload && typeof it.payload === "object") {
        it.payload.subType = "essence_orb";
        it.payload.orbTier = it.orbTier;
        it.payload.orbCategory = normalized;
        if (tMeta && cMeta) it.payload.name = `${tMeta.name} (${cMeta.label})`;
      }
    });
    return shop;
  }

  function getCatalogPool() {
    const itApi = global.LIVRO_ALMA_MESTRE_ITENS || null;
    if (itApi && typeof itApi.getUniversalCatalog === "function") {
      return itApi.getUniversalCatalog().filter((x) => x && !x.isReferenceOnly);
    }
    return [];
  }

  function pickSpeciesName(hub) {
    const spApi = global.LIVRO_ALMA_ESPECIES || null;
    const list = spApi ? (typeof spApi.getAll === "function" ? spApi.getAll() : (spApi.LIST || [])) : [];
    if (list.length) {
      const sp = pick(list, hub);
      if (sp && sp.name) return sp.name;
    }
    return pick(["Humano", "Anão", "Elfo", "Halfling", "Gnomo", "Tiefling", "Draconato", "Tabaxi", "Orc"], hub);
  }

  function estimateBasePricePo(catItem, hub) {
    if (catItem.priceMode !== "range" && Number(catItem.valuePo) > 0) return Number(catItem.valuePo);
    const rKey = norm(catItem.rarity || "incomum");
    const base = RARITY_EST_PO[rKey] || 300;
    const jitter = 0.8 + (d(40, hub) / 100);
    return Math.round((catItem.isConsumable ? base * 0.5 : base) * jitter);
  }

  function buildStockEntryFromCatalogItem(catItem, hub) {
    const econ = getEconomy();
    const basePo = estimateBasePricePo(catItem, hub);
    const rarOrd = RARITY_ORDER[norm(catItem.rarity)] || 1;
    const qty = rarOrd >= 3 ? 1 : (rarOrd === 2 ? d(2, hub) : d(4, hub) + 1);
    const orbCat = catItem.orbTier && catItem.orbCategory
      ? (econ && typeof econ.normalizeOrbCategory === "function" ? econ.normalizeOrbCategory(catItem.orbCategory) : catItem.orbCategory)
      : (catItem.orbCategory || null);

    const payload = global.LIVRO_ALMA_MESTRE_ITENS && typeof global.LIVRO_ALMA_MESTRE_ITENS.buildInventoryPayload === "function"
      ? global.LIVRO_ALMA_MESTRE_ITENS.buildInventoryPayload(catItem, false)
      : {
          name: catItem.name,
          category: catItem.invCategory || "quest",
          subType: catItem.orbTier ? "essence_orb" : undefined,
          orbTier: catItem.orbTier || undefined,
          orbCategory: orbCat || undefined,
          qty: 1,
          weightKg: catItem.weightKg || 0.5,
          valuePo: basePo,
          desc: catItem.desc || ""
        };

    return {
      uid: `sk_${Date.now().toString(36)}_${d(99999, hub).toString(36)}`,
      catalogUid: catItem.uid,
      name: catItem.name,
      category: catItem.category,
      subType: catItem.subType || "",
      rarity: catItem.rarity || "Comum",
      isEstimatedRange: catItem.priceMode === "range",
      basePo,
      qty,
      weightKg: Number(catItem.weightKg) || 0.5,
      desc: catItem.desc || "",
      orbTier: catItem.orbTier || null,
      orbCategory: orbCat,
      packId: catItem.packId || null,
      isMagicItem: Boolean(catItem.isMagicItem),
      payload
    };
  }

  function getFilteredCandidatePool(shopTypeId, sizeObj, influenceCats, allowMagic) {
    const all = getCatalogPool();
    const cats = Array.isArray(influenceCats) && influenceCats.length ? influenceCats : ["aventura"];
    const maxOrd = sizeObj ? sizeObj.maxRarityOrder : 3;

    const byCat = all.filter((it) => {
      if (!cats.includes(it.category)) return false;
      if (!allowMagic && it.isMagicItem) return false;
      const ord = RARITY_ORDER[norm(it.rarity)] || 1;
      if (ord > maxOrd) return false;
      if (norm(it.rarity) === "artefato") return false;
      return true;
    });

    const weighted = [];
    byCat.forEach((it) => {
      weighted.push(it);
      if (Array.isArray(it.shopTypes) && it.shopTypes.includes(shopTypeId)) {
        weighted.push(it, it);
      }
    });
    return weighted.length ? weighted : all.slice(0, 60);
  }

  function generateNewShop(hub, overrides) {
    const o = overrides || {};
    const nar = getNar();
    const locker = getLocker();
    const prev = o.keepLocked ? (o.prev || ui.activeShop) : null;

    if (o.shopType && SHOP_TYPES.some((t) => t.id === o.shopType)) {
      ui.shopType = o.shopType;
      const m = SHOP_TYPES.find((t) => t.id === o.shopType);
      if (m && !o.influenceCats) ui.influenceCats = m.defaultCats.slice();
    }
    if (o.shopSize && SHOP_SIZES.some((s) => s.id === o.shopSize)) ui.shopSize = o.shopSize;

    const typeMeta = SHOP_TYPES.find((t) => t.id === ui.shopType) || SHOP_TYPES[4];
    const sizeMeta = SHOP_SIZES.find((s) => s.id === ui.shopSize) || SHOP_SIZES[1];
    const seed = nar
      ? nar.normalizeSeed(o.seed || nar.makeSeed("LOJA"), "LOJA")
      : `LOJA-${Date.now().toString(36).slice(-4).toUpperCase()}`;
    const rng = nar ? nar.createRng(seed) : null;
    const tags = buildShopTags(typeMeta, sizeMeta);

    const resolveBlock = (key, fn) => {
      if (o.keepLocked && locker && prev) {
        return locker.resolveBlock(key, prev, fn);
      }
      return fn();
    };

    const shopName = resolveBlock("name", () =>
      o.name || withSeededRng(rng ? rng.fork("name") : null, () => `${pick(typeMeta.namesA, hub)} ${pick(typeMeta.namesB, hub)}`)
    );

    const keeper = resolveBlock("keeper", () =>
      withSeededRng(rng ? rng.fork("keeper") : null, () => {
        const kRng = rng ? rng.fork("k_name") : null;
        const built = nar && kRng ? nar.LEXICON.buildName(kRng, tags) : null;
        return {
          name: built ? built.full : `${pick(NPC_FIRST, hub)} ${pick(NPC_LAST, hub)}`,
          species: pickSpeciesName(hub),
          trait: pickTaggedText(NPC_TRAITS, rng ? rng.fork("k_trait") : null, tags, hub),
          attitude: pickTaggedText(NPC_ATTITUDES, rng ? rng.fork("k_att") : null, tags, hub)
        };
      })
    );

    const ambient = resolveBlock("ambient", () => buildShopAmbient(rng ? rng.fork("amb") : null, tags));

    const stockPack = resolveBlock("stockPack", () =>
      withSeededRng(rng ? rng.fork("stock") : null, () => {
        const pool = getFilteredCandidatePool(typeMeta.id, sizeMeta, ui.influenceCats, ui.allowMagic);
        const targetCount = sizeMeta.minItems + d(Math.max(1, sizeMeta.maxItems - sizeMeta.minItems + 1), hub) - 1;
        const pickedUids = new Set();
        const stock = [];

        ui.influenceCats.forEach((cid) => {
          const subPool = pool.filter((x) => x.category === cid && !pickedUids.has(x.uid));
          const one = pick(subPool, hub);
          if (one) {
            pickedUids.add(one.uid);
            stock.push(buildStockEntryFromCatalogItem(one, hub));
          }
        });

        let guard = 0;
        while (stock.length < targetCount && guard < 250) {
          guard++;
          const cand = pick(pool, hub);
          if (!cand || pickedUids.has(cand.uid)) continue;
          pickedUids.add(cand.uid);
          stock.push(buildStockEntryFromCatalogItem(cand, hub));
        }

        stock.sort((a, b) => (RARITY_ORDER[norm(a.rarity)] || 1) - (RARITY_ORDER[norm(b.rarity)] || 1) || a.name.localeCompare(b.name, "pt-BR"));
        const cashPo = sizeMeta.cashMin + Math.floor((d(100, hub) / 100) * (sizeMeta.cashMax - sizeMeta.cashMin));
        return { stock, cashPo };
      })
    );

    ui.seed = seed;

    return {
      id: `shop_${seed.toLowerCase().replace(/[^a-z0-9]/g, "")}_${Date.now().toString(36).slice(-3)}`,
      seed,
      tags,
      name: shopName,
      typeId: typeMeta.id,
      typeLabel: `${typeMeta.icon} ${typeMeta.name}`,
      sizeId: sizeMeta.id,
      sizeLabel: `${sizeMeta.icon} ${sizeMeta.name}`,
      pricePct: ui.pricePct,
      influenceCats: ui.influenceCats.slice(),
      cashPo: stockPack.cashPo,
      keeper,
      ambient,
      atmosphere: ambient.atmosphere,
      backroomRumor: ambient.backroomRumor,
      notes: "",
      stockPack,
      stock: stockPack.stock
    };
  }

  /* --------------------------------------------------------------------------
     2. INTEGRAÇÃO CRUZADA: RECEBER DO COMPÊNDIO / LOOT / TAVERNAS & ENVIAR P/ LOOT
     -------------------------------------------------------------------------- */
  function ensureActiveShopForExternal() {
    if (ui.activeShop) return ui.activeShop;
    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const ambient = buildShopAmbient(null, ["urbano"]);
    ui.activeShop = {
      id: `shop_custom_${Date.now().toString(36)}`,
      seed: "",
      tags: ["urbano"],
      name: "Empório Personalizado do Mestre",
      typeId: "geral",
      typeLabel: "🎒 Comerciante Geral",
      sizeId: "cidade",
      sizeLabel: "🏙️ Cidade Comercial",
      pricePct: ui.pricePct || 100,
      influenceCats: ui.influenceCats.slice(),
      cashPo: 1500,
      keeper: {
        name: `${pick(NPC_FIRST, hub)} ${pick(NPC_LAST, hub)}`,
        species: pickSpeciesName(hub),
        trait: pickTaggedText(NPC_TRAITS, null, ["urbano"], hub),
        attitude: "Pragmático (Justo)"
      },
      ambient,
      atmosphere: ambient.atmosphere,
      backroomRumor: ambient.backroomRumor,
      notes: "",
      stockPack: { stock: [], cashPo: 1500 },
      stock: []
    };
    return ui.activeShop;
  }

  function addExternalItemToStore(rawItem) {
    if (!rawItem || !rawItem.name) return false;
    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const shop = ensureActiveShopForExternal();
    if (!Array.isArray(shop.stock)) shop.stock = [];

    let entry = null;
    if (rawItem.catalogItem) {
      entry = buildStockEntryFromCatalogItem(rawItem.catalogItem, hub);
      entry.qty = Math.max(1, parseInt(rawItem.qty, 10) || 1);
    } else {
      const p = rawItem.payload || {};
      const rKey = norm(rawItem.rarity || p.rarity || "comum");
      const rawVal = Number(rawItem.valuePo != null ? rawItem.valuePo : p.valuePo) || 0;
      const basePo = rawVal > 0 ? rawVal : (RARITY_EST_PO[rKey] || 50);
      entry = {
        uid: `sk_ext_${Date.now().toString(36)}_${d(99999, hub).toString(36)}`,
        catalogUid: rawItem.uid || rawItem.id || null,
        name: rawItem.name,
        category: rawItem.category || p.category || "aventura",
        subType: rawItem.subType || p.subType || "Integrado",
        rarity: rawItem.rarity || p.rarity || "Comum",
        isEstimatedRange: rawVal <= 0,
        basePo,
        qty: Math.max(1, parseInt(rawItem.qty, 10) || 1),
        weightKg: Number(p.weightKg != null ? p.weightKg : rawItem.weightKg) || 0.5,
        desc: rawItem.desc || p.desc || "",
        orbTier: p.orbTier || rawItem.orbTier || null,
        orbCategory: p.orbCategory || rawItem.orbCategory || null,
        isMagicItem: Boolean(p.isMagic || rawItem.isMagicItem),
        payload: Object.keys(p).length
          ? Object.assign({}, p)
          : { name: rawItem.name, category: "quest", qty: 1, weightKg: 0.5, valuePo: basePo, desc: rawItem.desc || "" }
      };
    }

    const existing = shop.stock.find((s) => s && norm(s.name) === norm(entry.name) && norm(s.rarity) === norm(entry.rarity));
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + (Number(entry.qty) || 1);
    } else {
      shop.stock.unshift(entry);
    }

    if (hub && typeof hub.getSavedStores === "function" && hub.getSavedStores().some((s) => s.id === shop.id)) {
      hub.saveStore(shop);
    }
    return true;
  }

  function sendStockItemToLoot(it, shop, hub) {
    const ger = getGeradores();
    if (!it || !ger || typeof ger.sendToLoot !== "function") return;
    const lootEntry = {
      uid: `lt_sh_${Date.now().toString(36)}_${d(9999, hub).toString(36)}`,
      included: true,
      kind: it.orbTier ? "orb" : (it.isMagicItem ? "magic" : "custom"),
      isMagic: Boolean(it.isMagicItem),
      orbTier: it.orbTier || null,
      orbCategory: it.orbCategory || null,
      name: it.name,
      subtitle: `Da Loja ${shop.name} • ${it.subType || "Mercadoria"} • ${hub.fmtPo(it.basePo)}`,
      desc: it.desc || "",
      qty: 1,
      badge: it.rarity || "Loja",
      badgeCls: hub.getRarityBadgeClass(it.rarity),
      payload: Object.assign({}, it.payload, { qty: 1, valuePo: it.basePo })
    };
    ger.sendToLoot({
      entries: [lootEntry],
      note: `${it.name} enviado da loja ${shop.name} para o Loot`,
      openTab: false
    }, hub);
  }

  /* --------------------------------------------------------------------------
     3. VENDA, ENTREGA DIRETA (INCL. 65 ORBES 12+1) & CÓPIA DE VITRINE
     -------------------------------------------------------------------------- */
  function grantStockItemToHero(shop, itemIdx, prof, hub, rootRender, chargeGold) {
    const it = shop && shop.stock[itemIdx];
    if (!it || it.qty <= 0) return;
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }

    const econ = getEconomy();
    const sh = global.LIVRO_ALMA_SHELL || null;
    const finalPo = roundPrice(it.basePo * ((Number(shop.pricePct) || 100) / 100));

    if (chargeGold && econ && typeof econ.spendMoney === "function") {
      const paid = econ.spendMoney(finalPo, "po", { profile: prof, reason: "mestre:shop-buy", label: `Loja ${shop.name}: ${it.name}` });
      if (!paid.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(paid.reason)}`); return; }
    }

    if (it.orbTier && econ && typeof econ.adjustOrbs === "function") {
      const cleanCat = econ.normalizeOrbCategory(it.orbCategory || "universal");
      econ.adjustOrbs(it.orbTier, 1, prof, chargeGold ? "mestre:shop-orb" : "mestre:shop-gift-orb", cleanCat);
    } else {
      const payload = Object.assign({}, it.payload, { qty: 1, valuePo: it.basePo });
      hub.deliverItemToActiveHero(payload, prof);
    }

    it.qty -= 1;
    if (chargeGold) shop.cashPo = Math.round((Number(shop.cashPo) || 0) + finalPo);
    if (it.qty <= 0) shop.stock.splice(itemIdx, 1);

    if (hub.getSavedStores().some((s) => s.id === shop.id)) {
      hub.saveStore(shop);
    }
    hub.playSfx(chargeGold ? "coin" : "unlock");
    if (sh) sh.renderHeaderAndChrome();
    hub.toast(
      chargeGold
        ? `🛍️ <strong>${hub.esc(prof.character.name)}</strong> comprou <strong>${hub.esc(it.name)}</strong> por <strong>${hub.fmtPo(finalPo)}</strong>!`
        : `🎁 <strong>${hub.esc(it.name)}</strong> entregue diretamente a <strong>${hub.esc(prof.character.name)}</strong> (sem cobrança)!`
    );
    rootRender();
  }

  function copyShopShowcase(shop, hub) {
    if (!shop) return;
    const lines = [
      `🏪 *${shop.name}* (${shop.typeLabel})`,
      `🧙 Lojista: ${shop.keeper.name} (${shop.keeper.species}) — ${shop.keeper.attitude}`,
      `📦 *Vitrine (${shop.stock.length} itens • Preços ${shop.pricePct}%):*`
    ];
    (shop.stock || []).forEach((it) => {
      const finalPo = roundPrice(it.basePo * ((Number(shop.pricePct) || 100) / 100));
      lines.push(`• ${it.qty}× ${it.name} [${it.rarity}] — ${hub.fmtPo(finalPo)}`);
    });
    const text = lines.join("\n");
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(text).then(() => {
        hub.playSfx("coin");
        hub.toast("📋 Vitrine da loja copiada!");
      }).catch(() => hub.toast("⚠️ Não foi possível copiar automaticamente."));
    } else {
      hub.openExpandedModal(`📋 Vitrine — ${shop.name}`, `<textarea rows="10" style="width:100%;">${hub.esc(text)}</textarea>`);
    }
  }

  function renderLockBtn(key) {
    const locker = getLocker();
    const locked = locker ? locker.isLocked(key) : false;
    return `
      <button type="button" class="la-nar-lock-btn ${locked ? "locked" : ""}" data-nar-lock="${key}" title="${locked ? "Destravar bloco para rerrolar" : "Travar bloco durante rerrolagens"}">
        ${ico(locked ? "lock" : "unlock", 13)}
        <span>${locked ? "Travado" : "Travar"}</span>
      </button>`;
  }

  /* --------------------------------------------------------------------------
     4. RENDER PRINCIPAL DO GERADOR DE LOJAS (v8.3.0 — SEMENTES, TAGS & LOCK)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const nar = getNar();
    const locker = getLocker();
    const lockCount = locker ? locker.count() : 0;
    const savedStores = hub.getSavedStores();
    const shop = ui.activeShop;
    const q = norm(ui.stockSearch);
    const currentSeed = (shop && shop.seed) || ui.seed || "";

    const visibleStock = shop
      ? (shop.stock || []).filter((it) => !q || norm(`${it.name} ${it.subType} ${it.rarity} ${it.desc}`).includes(q))
      : [];

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${ico("store", 18, "gold")} Gerador de Lojas &amp; Inventário Dinâmico</h3>
            <div class="muted-note" style="font-size:0.77rem;">Integrado ao Compêndio (800+ Mágicos &amp; <strong>65 Orbes 12+1</strong>), Loot e Tavernas — com sementes reproduzíveis, coerência narrativa e travamento por bloco.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-sh-open-tavern" class="btn btn-ink btn-sm" title="Abrir Gerador de Tavernas no padrão deste assentamento">${ico("mug", 14)} Taverna Local</button>
            <button type="button" id="btn-sh-gen" class="btn btn-wax btn-sm">${ico("sparkle", 14)} Gerar Nova Loja</button>
          </div>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
          <select id="sh-type">
            ${SHOP_TYPES.map((t) => `<option value="${t.id}" ${ui.shopType === t.id ? "selected" : ""}>${hub.esc(t.name)}</option>`).join("")}
          </select>
          <select id="sh-size">
            ${SHOP_SIZES.map((s) => `<option value="${s.id}" ${ui.shopSize === s.id ? "selected" : ""}>${hub.esc(s.name)} (${s.minItems}–${s.maxItems} itens)</option>`).join("")}
          </select>
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.pricePct === 80 ? "active" : ""}" data-sh-pr="80">Desconto (−20%)</button>
            <button type="button" class="seg-btn ${ui.pricePct === 100 ? "active" : ""}" data-sh-pr="100">Normal (100%)</button>
            <button type="button" class="seg-btn ${ui.pricePct === 130 ? "active" : ""}" data-sh-pr="130">Caro (+30%)</button>
          </div>
          <label for="sh-pct" class="inline-field">Ajuste (%):
            <input type="number" id="sh-pct" min="25" max="300" step="5" value="${ui.pricePct}" style="width:70px;">
          </label>
          <label class="check-pill" for="sh-allow-mag"><input type="checkbox" id="sh-allow-mag" ${ui.allowMagic ? "checked" : ""}><span>Incluir Mágicos</span></label>
        </div>

        <div class="la-nar-toolbar" style="margin-bottom:0.45rem; padding:0.45rem 0.6rem;">
          <div class="la-nar-toolbar-row" style="align-items:center;">
            <label class="la-nar-field la-nar-seed-field" style="flex:0 1 220px;">
              <span class="la-nar-field-lbl">Semente Reprodutível</span>
              <div class="la-nar-seed-wrap">
                <input type="text" id="sh-seed-input" class="la-nar-seed-input tabular-nums" value="${hub.esc(currentSeed)}" maxlength="24" placeholder="EX: LOJA-4B9P" aria-label="Código de semente da loja">
                <button type="button" id="btn-sh-apply-seed" class="btn btn-ink btn-sm" title="Carregar esta semente">${ico("check", 14)}</button>
              </div>
            </label>
            <div class="inline-controls wrap" style="margin-top:0.85rem;">
              <button type="button" id="btn-sh-reroll-unlocked" class="btn btn-gold btn-sm" title="Mantém os blocos travados e rerrola apenas os destravados">
                ${ico("refresh", 14)} Rerrolar Destravados${lockCount > 0 ? ` (${lockCount} trav.)` : ""}
              </button>
              ${lockCount > 0 ? `
                <button type="button" id="btn-sh-clear-locks" class="btn btn-ink btn-sm" title="Destravar todos os blocos">
                  ${ico("unlock", 14)} Destravar
                </button>` : ""}
            </div>
          </div>
        </div>

        <div class="mini-label" style="margin-bottom:0.25rem;">Influenciar Estoque por Categorias (marque o que deseja ver nesta loja):</div>
        <div class="tactical-checks">
          ${INFLUENCE_CATS.map((c) => `
            <label class="check-pill" for="sh-cat-${c.id}">
              <input type="checkbox" id="sh-cat-${c.id}" data-sh-cat="${c.id}" ${ui.influenceCats.includes(c.id) ? "checked" : ""}>
              <span>${hub.esc(c.label)}</span>
            </label>`).join("")}
        </div>

        ${savedStores.length ? `
          <div class="inline-controls wrap" style="margin-top:0.5rem; padding-top:0.45rem; border-top:1px dashed var(--border);">
            <span class="mini-label">${ico("bookmark", 13, "gold")} Lojas Salvas (${savedStores.length}):</span>
            ${savedStores.map((s) => `
              <span class="inline-controls" style="gap:0.15rem;">
                <button type="button" class="btn btn-sm ${shop && shop.id === s.id ? "btn-gold" : "btn-ink"}" data-sh-load="${hub.esc(s.id)}">${hub.esc(s.name)}</button>
                <button type="button" class="btn btn-wax btn-sm" data-sh-del-saved="${hub.esc(s.id)}" title="Apagar loja salva">${ico("trash", 13)}</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${shop ? `
        <div class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.45rem; align-items:center;">
            <div style="display:flex; align-items:center; gap:0.65rem; flex:1; min-width:220px;">
              <div id="sh-sign-slot" style="flex-shrink:0;">${renderShopSign(shop, 68)}</div>
              <div style="flex:1; min-width:160px;">
                <div class="inline-controls wrap" style="gap:0.35rem; align-items:center;">
                  <input type="text" id="sh-edit-name" value="${hub.esc(shop.name)}" style="font-size:1.05rem; font-weight:800; width:100%; max-width:320px;">
                  ${renderLockBtn("name")}
                </div>
                <div class="tag-list" style="margin-top:0.25rem;">
                  ${shop.seed ? `<span class="badge badge-steel tabular-nums">${hub.esc(shop.seed)}</span>` : ""}
                  <span class="badge badge-gold">${hub.esc(shop.typeLabel)}</span>
                  <span class="badge badge-ink">${hub.esc(shop.sizeLabel)}</span>
                  <span class="badge ${shop.pricePct < 100 ? "badge-emerald" : (shop.pricePct > 100 ? "badge-wax" : "badge-steel")}">Preços: ${shop.pricePct}%</span>
                  <span class="badge badge-gold">Caixa p/ Compra: ${hub.fmtPo(shop.cashPo)}</span>
                </div>
              </div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-sh-copy" class="btn btn-ink btn-sm" title="Copiar vitrine para colar no chat do grupo">${ico("copy", 14)} Vitrine</button>
              <button type="button" id="btn-sh-save" class="btn btn-emerald btn-sm">${ico("bookmark", 14)} Salvar Loja</button>
              <button type="button" id="btn-sh-reroll-npc" class="btn btn-ink btn-sm">${ico("refresh", 14)} Outro Lojista</button>
            </div>
          </div>

          <div class="feature-card no-glossary" style="border-left-color:var(--steel); margin-bottom:0.55rem; font-size:0.81rem;">
            <div style="display:flex; align-items:flex-start; gap:0.6rem;">
              ${renderKeeperPortrait(shop)}
              <div style="min-width:0; flex:1;">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <span><strong>${ico("npc", 14, "gold")} Lojista: ${hub.esc(shop.keeper.name)}</strong> (${hub.esc(shop.keeper.species)}) • <em>${hub.esc(shop.keeper.attitude)}</em></span>
                  <div class="inline-controls wrap">
                    ${renderLockBtn("keeper")}
                    ${renderLockBtn("ambient")}
                  </div>
                </div>
                <div class="muted-note" style="margin-top:0.15rem;">${hub.esc(shop.keeper.trait)}</div>
                ${shop.atmosphere ? `<div class="la-nar-player-banner" style="margin-top:0.35rem; padding:0.4rem 0.55rem;"><strong>Ambiente da Loja (Jogadores):</strong> ${hub.esc(shop.atmosphere)}</div>` : ""}
                ${shop.backroomRumor ? `<div class="la-nar-gm-banner" style="margin-top:0.3rem; padding:0.4rem 0.55rem;"><strong>Bastidor &amp; Gancho (Mestre):</strong> ${hub.esc(shop.backroomRumor)}</div>` : ""}
              </div>
            </div>
          </div>

          <div class="shelf-controls-row no-glossary" style="margin-bottom:0.45rem;">
            <input type="text" id="sh-stock-q" placeholder="Filtrar estoque da loja (${shop.stock.length} itens)..." value="${hub.esc(ui.stockSearch)}">
            <span class="badge badge-ink">${visibleStock.length} exibido(s)</span>
            ${renderLockBtn("stockPack")}
          </div>

          <div id="sh-stock-list" style="max-height:430px; overflow-y:auto; display:flex; flex-direction:column; gap:0.35rem;">
            ${visibleStock.map((it) => {
              const realIdx = shop.stock.indexOf(it);
              const finalPo = roundPrice(it.basePo * ((Number(shop.pricePct) || 100) / 100));
              return `
                <div class="vault-item" style="margin:0; gap:0.5rem;">
                  <div style="display:flex; align-items:flex-start; gap:0.45rem; min-width:0; flex:1;">
                    ${renderStockThumb(it)}
                    <div style="min-width:0; flex:1;">
                      <strong>${it.qty}× ${hub.esc(it.name)}</strong>
                      <span class="badge ${hub.getRarityBadgeClass(it.rarity)} no-glossary" style="margin-left:0.25rem;">${hub.esc(it.rarity)}</span>
                      <div class="muted-note no-glossary" style="font-size:0.75rem;">
                        ${hub.esc(it.subType)} • Base: ${hub.fmtPo(it.basePo)}${it.isEstimatedRange ? " (estimado)" : ""} → <strong>${hub.fmtPo(finalPo)}</strong>
                      </div>
                      ${it.desc ? `<div style="font-size:0.75rem; opacity:0.88;">${hub.esc(it.desc.slice(0, 150))}${it.desc.length > 150 ? "…" : ""}</div>` : ""}
                    </div>
                  </div>
                  <div class="inline-controls wrap no-glossary">
                    ${prof ? `
                      <button type="button" class="btn btn-emerald btn-sm" data-sh-buy="${realIdx}" title="Cobra ${hub.fmtPo(finalPo)} de ${hub.esc(prof.character.name)} e entrega">💰 ${hub.fmtPo(finalPo)}</button>
                      <button type="button" class="btn btn-gold btn-sm" data-sh-gift="${realIdx}" title="Entregar diretamente a ${hub.esc(prof.character.name)} sem cobrar moedas">🎁</button>
                    ` : `<span class="badge badge-gold">${hub.fmtPo(finalPo)}</span>`}
                    <button type="button" class="btn btn-ink btn-sm" data-sh-to-loot="${realIdx}" title="Enviar este item ao Gerador de Loot">📦</button>
                    <button type="button" class="btn btn-ink btn-sm" data-sh-qr="${realIdx}" title="Emitir QR deste item">📷</button>
                    <button type="button" class="btn btn-ink btn-sm" data-sh-swap="${realIdx}" title="Trocar por outro item">🎲</button>
                    <button type="button" class="btn btn-wax btn-sm" data-sh-rm="${realIdx}" title="Remover do estoque">✕</button>
                  </div>
                </div>`;
            }).join("") || `<div class="muted-note no-glossary">Nenhum item encontrado neste filtro.</div>`}
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1rem;">
          <p class="muted-note" style="margin:0;">Escolha o <strong>Tipo</strong>, <strong>Tamanho</strong>, <strong>Faixa de Preço</strong> e as <strong>Categorias de Influência</strong> acima e clique em <strong>🎲 Gerar Nova Loja</strong> — ou envie itens direto do <strong>Compêndio</strong> ou do <strong>Loot</strong>.</p>
        </div>`}
    `;

    container.querySelector("#sh-type").onchange = (e) => {
      ui.shopType = e.target.value;
      const meta = SHOP_TYPES.find((t) => t.id === ui.shopType);
      if (meta) ui.influenceCats = meta.defaultCats.slice();
      rootRender();
    };
    container.querySelector("#sh-size").onchange = (e) => { ui.shopSize = e.target.value; rootRender(); };
    container.querySelectorAll("[data-sh-pr]").forEach((b) => {
      b.onclick = () => {
        ui.pricePct = parseInt(b.dataset.shPr, 10) || 100;
        if (ui.activeShop) ui.activeShop.pricePct = ui.pricePct;
        hub.playSfx("click");
        rootRender();
      };
    });
    container.querySelector("#sh-pct").onchange = (e) => {
      ui.pricePct = Math.max(25, Math.min(300, parseInt(e.target.value, 10) || 100));
      if (ui.activeShop) ui.activeShop.pricePct = ui.pricePct;
      rootRender();
    };
    container.querySelector("#sh-allow-mag").onchange = (e) => { ui.allowMagic = e.target.checked; };

    container.querySelectorAll("[data-sh-cat]").forEach((chk) => {
      chk.onchange = () => {
        const cid = chk.dataset.shCat;
        if (chk.checked) { if (!ui.influenceCats.includes(cid)) ui.influenceCats.push(cid); }
        else ui.influenceCats = ui.influenceCats.filter((x) => x !== cid);
      };
    });

    container.querySelector("#btn-sh-open-tavern").onclick = () => {
      const ger = getGeradores();
      const tavApi = global.LIVRO_ALMA_GEN_TAVERNAS || null;
      const tierBySize = ui.shopSize === "vila" ? "modesta" : (ui.shopSize === "metropole" ? "abastada" : "confortavel");
      const locByType = ui.shopType === "arcano" ? "arcana" : (ui.shopSize === "vila" ? "estrada" : "urbana");
      if (tavApi && typeof tavApi.preparePreset === "function") {
        tavApi.preparePreset({ tierId: tierBySize, locId: locByType });
      }
      if (ger && typeof ger.switchGenerator === "function") ger.switchGenerator("tavernas");
      hub.playSfx("page");
      rootRender();
    };

    const triggerGen = (genOpts) => {
      ui.activeShop = generateNewShop(hub, genOpts);
      ui.stockSearch = "";
      recordInDice({
        label: `Loja Gerada: ${ui.activeShop.name}`,
        source: "Gerador de Lojas",
        expression: `${ui.activeShop.seed || ""} • ${ui.activeShop.sizeLabel}`,
        total: `${ui.activeShop.stock.length} itens`,
        breakdown: `${ui.activeShop.typeLabel} • Lojista: ${ui.activeShop.keeper.name} (${ui.activeShop.keeper.species}) • Caixa ${hub.fmtPo(ui.activeShop.cashPo)}`
      });
      hub.playSfx("coin");
      rootRender();
    };

    container.querySelector("#btn-sh-gen").onclick = () => {
      if (locker) locker.clear();
      triggerGen({ keepLocked: false });
    };

    const seedInput = container.querySelector("#sh-seed-input");
    const applySeedBtn = container.querySelector("#btn-sh-apply-seed");
    const runSeedLoad = () => {
      if (!seedInput) return;
      if (locker) locker.clear();
      triggerGen({ seed: seedInput.value, keepLocked: false });
    };
    if (applySeedBtn) applySeedBtn.onclick = runSeedLoad;
    if (seedInput) {
      seedInput.onkeydown = (ev) => {
        if (ev.key === "Enter") { ev.preventDefault(); runSeedLoad(); }
      };
    }

    const rerollUnlockedBtn = container.querySelector("#btn-sh-reroll-unlocked");
    if (rerollUnlockedBtn) {
      rerollUnlockedBtn.onclick = () => triggerGen({ keepLocked: true, prev: ui.activeShop });
    }

    const clearLocksBtn = container.querySelector("#btn-sh-clear-locks");
    if (clearLocksBtn && locker) {
      clearLocksBtn.onclick = () => {
        locker.clear();
        hub.playSfx("click");
        rootRender();
      };
    }

    if (nar && locker) {
      nar.bindLockButtons(container, locker, () => {
        hub.playSfx("click");
        rootRender();
      });
    }

    container.querySelectorAll("[data-sh-load]").forEach((b) => {
      b.onclick = () => {
        const found = savedStores.find((s) => s.id === b.dataset.shLoad);
        if (found) {
          ui.activeShop = migrateShopStockOrbs(JSON.parse(JSON.stringify(found)));
          ui.pricePct = ui.activeShop.pricePct || 100;
          if (ui.activeShop.seed) ui.seed = ui.activeShop.seed;
          hub.playSfx("page");
          rootRender();
        }
      };
    });
    container.querySelectorAll("[data-sh-del-saved]").forEach((b) => {
      b.onclick = () => {
        const sid = b.dataset.shDelSaved;
        hub.deleteStore(sid);
        if (ui.activeShop && ui.activeShop.id === sid) ui.activeShop = null;
        hub.playSfx("click");
        hub.toast("Loja removida do acervo salvo.");
        rootRender();
      };
    });

    if (shop) {
      const nameInp = container.querySelector("#sh-edit-name");
      if (nameInp) {
        nameInp.oninput = (e) => {
          shop.name = e.target.value;
          const signSlot = container.querySelector("#sh-sign-slot");
          if (signSlot) signSlot.innerHTML = renderShopSign(shop, 68);
        };
      }
      hub.bindSearchKeepFocus("#sh-stock-q", (v) => { ui.stockSearch = v; }, rootRender);

      container.querySelector("#btn-sh-copy").onclick = () => copyShopShowcase(shop, hub);

      container.querySelector("#btn-sh-save").onclick = () => {
        const saved = hub.saveStore(shop);
        if (saved) {
          ui.activeShop.id = saved.id;
          hub.playSfx("unlock");
          hub.toast(`Loja <strong>${hub.esc(shop.name)}</strong> salva na campanha (incluída no Backup .json)!`);
          rootRender();
        }
      };

      container.querySelector("#btn-sh-reroll-npc").onclick = () => {
        const r = nar ? nar.createRng(nar.makeSeed("NPC")) : null;
        const tags = shop.tags || ["urbano"];
        const built = nar && r ? nar.LEXICON.buildName(r, tags) : null;
        shop.keeper = {
          name: built ? built.full : `${pick(NPC_FIRST, hub)} ${pick(NPC_LAST, hub)}`,
          species: pickSpeciesName(hub),
          trait: pickTaggedText(NPC_TRAITS, r ? r.fork("tr") : null, tags, hub),
          attitude: pickTaggedText(NPC_ATTITUDES, r ? r.fork("at") : null, tags, hub)
        };
        hub.playSfx("dice");
        rootRender();
      };

      container.querySelectorAll("[data-sh-buy]").forEach((b) => {
        b.onclick = () => grantStockItemToHero(shop, parseInt(b.dataset.shBuy, 10), prof, hub, rootRender, true);
      });
      container.querySelectorAll("[data-sh-gift]").forEach((b) => {
        b.onclick = () => grantStockItemToHero(shop, parseInt(b.dataset.shGift, 10), prof, hub, rootRender, false);
      });
      container.querySelectorAll("[data-sh-to-loot]").forEach((b) => {
        b.onclick = () => {
          const it = shop.stock[parseInt(b.dataset.shToLoot, 10)];
          if (it) sendStockItemToLoot(it, shop, hub);
        };
      });
      container.querySelectorAll("[data-sh-qr]").forEach((b) => {
        b.onclick = () => {
          const it = shop.stock[parseInt(b.dataset.shQr, 10)];
          if (it) hub.emitItemQr(it.payload, `Loja: ${shop.name}`);
        };
      });
      container.querySelectorAll("[data-sh-swap]").forEach((b) => {
        b.onclick = () => {
          const i = parseInt(b.dataset.shSwap, 10);
          const sizeMeta = SHOP_SIZES.find((s) => s.id === shop.sizeId) || SHOP_SIZES[1];
          const pool = getFilteredCandidatePool(shop.typeId, sizeMeta, shop.influenceCats || ui.influenceCats, ui.allowMagic);
          const cand = pick(pool, hub);
          if (cand) {
            const nextEntry = buildStockEntryFromCatalogItem(cand, hub);
            shop.stock[i] = nextEntry;
            recordInDice({
              label: `Troca de Estoque (${shop.name})`,
              source: "Gerador de Lojas",
              expression: "Estoque",
              total: nextEntry.name,
              breakdown: `${nextEntry.qty}× • ${nextEntry.rarity} • ${hub.fmtPo(nextEntry.basePo)}`
            });
          }
          hub.playSfx("dice");
          rootRender();
        };
      });
      container.querySelectorAll("[data-sh-rm]").forEach((b) => {
        b.onclick = () => { shop.stock.splice(parseInt(b.dataset.shRm, 10), 1); hub.playSfx("click"); rootRender(); };
      });

      const stockListEl = container.querySelector("#sh-stock-list");
      if (stockListEl) enhanceScope(stockListEl, hub);
    }
  }

  const API = {
    VERSION: "8.3.0",
    SHOP_TYPES,
    SHOP_SIZES,
    generateNewShop,
    addExternalItemToStore,
    getSavedCount: () => {
      const h = global.LIVRO_ALMA_MESTRE_HUB;
      return h && typeof h.getSavedStores === "function" ? h.getSavedStores().length : 0;
    },
    render
  };

  global.LIVRO_ALMA_GEN_LOJAS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("lojas", API);
  }
})(window);
