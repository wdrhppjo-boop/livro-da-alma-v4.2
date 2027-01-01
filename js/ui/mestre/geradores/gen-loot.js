/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: GERADOR DE LOOT EDITÁVEL
   (800+ MÁGICOS, 65 ORBES 12+1, BRASÃO/SELO DE TESOURO & ARTE HiDPI 256×256)
   Arquivo: js/ui/mestre/geradores/gen-loot.js
   Exportação Global: window.LIVRO_ALMA_GEN_LOOT
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART v7.4.0 + 3 Packs de Itens)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART — Brasão & Selo)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1 & po/pp/pc)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Exclusivo do Mestre)
     - js/core/qr-engine.js (LIVRO_ALMA_QR — LA4:LOOT & LA4:UNLK Fórmula)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/itens-magicos/registro-itens-magicos.js (LIVRO_ALMA_REGISTRO_ITENS_MAGICOS)
     - data/codex/itens-mundanos-tesouros.js (LIVRO_ALMA_ITENS_MUNDANOS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/bancadas/bombas.js (LIVRO_ALMA_BOMBAS)
     - data/bancadas/cervejeiro.js (LIVRO_ALMA_CERVEJEIRO)
   Novidades v7.4.0:
     - Brasão de tesouro (`shield_heater`) em Covis/Baús e Selo de Cera
       (`wax_seal`) em Saques Individuais no cabeçalho do espólio
     - Descritores completos de `itemType`, `subType`, `drinkId` e `poisonId`
       para acionar as 133+ silhuetas HiDPI dos Packs 1–3 de itens
   ============================================================================ */

(function (global) {
  "use strict";

  const ND_TIERS = [
    { id: "0_4",   num: 1, label: "ND 0–4 (Patamar I)",     gemTier: 50,   artTier: 25,   orbTiers: ["comum", "incomum"],       matTiers: ["C", "B"], magicRarities: ["Comum", "Incomum"],      maxDrinkGrade: 3 },
    { id: "5_10",  num: 2, label: "ND 5–10 (Patamar II)",   gemTier: 100,  artTier: 250,  orbTiers: ["incomum", "raro"],        matTiers: ["B", "A"], magicRarities: ["Incomum", "Raro"],       maxDrinkGrade: 4 },
    { id: "11_16", num: 3, label: "ND 11–16 (Patamar III)", gemTier: 500,  artTier: 750,  orbTiers: ["raro", "muito_raro"],     matTiers: ["A", "S"], magicRarities: ["Raro", "Muito Raro"],    maxDrinkGrade: 5 },
    { id: "17_30", num: 4, label: "ND 17–30 (Patamar IV)",  gemTier: 1000, artTier: 2500, orbTiers: ["muito_raro", "lendario"], matTiers: ["S"],      magicRarities: ["Muito Raro", "Lendário"],maxDrinkGrade: 5 }
  ];

  const THEMES = [
    { id: "all",        label: "🎲 Qualquer Tema" },
    { id: "arcana",     label: "🔮 Arcana" },
    { id: "armaments",  label: "⚔️ Armamentos" },
    { id: "implements", label: "🎒 Implementos" },
    { id: "relics",     label: "☀️ Relíquias" }
  ];

  const FALLBACK_ORB_CATS = [
    "universal",
    "orb_marcial", "orb_bastiao", "orb_tecelagem", "orb_face",
    "orb_joalheria", "orb_arcana", "orb_travessia", "orb_recipientes",
    "orb_sonora", "orb_artifice", "orb_saber", "orb_dominio"
  ];

  const HERB_COLORS = [
    { id: "amarelo",  name: "Ramo Amarelo" },
    { id: "verde",    name: "Ramo Verde" },
    { id: "laranja",  name: "Ramo Laranja" },
    { id: "roxo",     name: "Ramo Roxo" },
    { id: "vermelho", name: "Ramo Vermelho" },
    { id: "azul",     name: "Ramo Azul" },
    { id: "branco",   name: "Ramo Branco" },
    { id: "preto",    name: "Ramo Preto" }
  ];

  const GEN_ID = "loot";
  let activeRng = null;

  const ui = {
    scale: "hoard",       // "individual" | "hoard"
    tierId: "0_4",
    theme: "all",
    rarityFilter: "auto", // "auto" | "Comum" | "Incomum" | "Raro" | "Muito Raro" | "Lendário"
    orbCatFilter: "auto", // "auto" (1d12 + 12% Univ.) | qualquer categoria de Orbe
    zeroSpoilerMagic: true,
    incCoins: true,
    incGemsArt: true,
    incMagic: true,
    incOrbs: true,
    incHerbs: true,
    incMaterials: true,
    incPoisons: false,
    incDrinks: false,
    incRecipes: false,
    incTrinkets: true,
    incBooks: true,
    seed: "",
    currentLoot: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES, SUÍTE DE ARTE PROCEDURAL v7.4, MOTOR NARRATIVO v8.3 & PRNG
     -------------------------------------------------------------------------- */
  function getDice()      { return global.LIVRO_ALMA_DICE || null; }
  function getArt()       { return global.LIVRO_ALMA_ART || null; }
  function getEmblemArt() { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getGlossary()  { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getQr()        { return global.LIVRO_ALMA_QR || null; }
  function getGeradores() { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }
  function getNar()       { return global.LIVRO_ALMA_NARRATIVE || null; }
  function getTrinketGen(){ return global.LIVRO_ALMA_GEN_TRINKETS || null; }
  function getBookGen()   { return global.LIVRO_ALMA_GEN_LIVROS || null; }
  function getMagicReg()  { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || global.GRIMORIO_DMG_ITENS || null; }

  function mapLootThemeToNar(themeId) {
    if (themeId === "arcana") return "arcano";
    if (themeId === "armaments") return "militar";
    if (themeId === "relics") return "sagrado";
    if (themeId === "implements") return "urbano";
    return "aleatorio";
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function fmtPoVal(val, hub) {
    const econ = global.LIVRO_ALMA_ECONOMY || null;
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    if (hub && typeof hub.fmtPo === "function") return hub.fmtPo(val);
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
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
    const s = Math.max(1, parseInt(sides, 10) || 1);
    if (activeRng && typeof activeRng.int === "function") return activeRng.int(1, s);
    if (hub && typeof hub.rollDie === "function") return hub.rollDie(s);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollDiceSum(count, sides, hub) {
    let sum = 0;
    for (let i = 0; i < count; i++) sum += d(sides, hub);
    return sum;
  }

  function pick(arr, hub) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[d(arr.length, hub) - 1] || arr[0];
  }

  function getTierMeta(tierId) {
    return ND_TIERS.find((t) => t.id === tierId) || ND_TIERS[0];
  }

  function renderLootEmblem(pkg) {
    const emb = getEmblemArt();
    if (!emb || typeof emb.renderThumbHtml !== "function" || !pkg) return "";
    const isHoard = pkg.scale === "hoard";
    return emb.renderThumbHtml({
      id: `loot_${pkg.tierId || "0_4"}_${pkg.title || "tesouro"}`,
      name: pkg.title || (isHoard ? "Tesouro de Covil" : "Saque Individual"),
      kind: isHoard ? "tesouro" : "selo",
      theme: ui.theme || ""
    }, {
      frame: isHoard ? "shield_heater" : "wax_seal",
      ribbon: false,
      size: 56
    });
  }

  function renderEntryThumb(entry) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !entry) return "";
    const p = entry.payload || {};
    const raw = entry.rawItem || {};

    let inferredSub = p.subType || "";
    if (!inferredSub) {
      if (entry.kind === "orb") inferredSub = "essence_orb";
      else if (entry.kind === "herb") inferredSub = "herb";
      else if (entry.kind === "material") inferredSub = "raw_material";
      else if (entry.kind === "poison_dose") inferredSub = "poison_dose";
      else if (entry.kind === "poison_ing") inferredSub = "poison_ingredient";
      else if (entry.kind === "drink") inferredSub = "alcoholic_drink";
      else if (entry.kind === "recipe") inferredSub = "scroll";
      else if (entry.kind === "book") inferredSub = "scroll";
      else if (entry.kind === "trinket") inferredSub = "amulet";
      else if (entry.kind === "potion") inferredSub = "potion";
      else if (entry.kind === "gem_art") inferredSub = norm(entry.badge) === "gema" ? "gem" : "art_object";
    }

    const descriptor = {
      name: entry.name || p.name || "Tesouro",
      category: p.category || (entry.isMagic ? "quest" : (entry.kind === "orb" || entry.kind === "material" || entry.kind === "herb" || entry.kind === "poison_ing" ? "material" : "consumable")),
      subType: inferredSub,
      itemType: raw.itemType || p.itemType || "",
      rarity: raw.rarity || p.rarity || entry.badge || "Comum",
      isMagic: Boolean(entry.isMagic || p.isMagic),
      desc: entry.desc || p.desc || "",
      materialId: entry.materialId || p.materialId || null,
      orbTier: entry.orbTier || p.orbTier || null,
      orbCategory: entry.orbCategory || p.orbCategory || null,
      herbId: entry.herbId || p.herbId || null,
      drinkId: p.drinkId || null,
      poisonId: p.poisonId || null,
      weaponId: p.weaponId || null,
      armorId: p.armorId || null,
      shieldId: p.shieldId || null,
      focusId: p.focusId || null,
      toolId: p.toolId || null,
      instrumentId: p.instrumentId || null
    };
    return art.renderThumbHtml(descriptor, { size: 40, def: raw });
  }

  function formatCoinsSummary(coins) {
    if (!coins) return "";
    return ["pl", "po", "pe", "pp", "pc"]
      .filter((u) => Number(coins[u]) > 0)
      .map((u) => `${Number(coins[u]).toLocaleString("pt-BR")} ${u.toUpperCase()}`)
      .join(", ");
  }

  function rollCoinsForTier(scale, tierId, hub) {
    const coins = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
    if (scale === "individual") {
      if (tierId === "0_4")   { coins.pc = rollDiceSum(4, 6, hub); coins.pp = rollDiceSum(2, 6, hub); coins.po = rollDiceSum(1, 6, hub); }
      if (tierId === "5_10")  { coins.pp = rollDiceSum(4, 6, hub) * 5; coins.po = rollDiceSum(3, 6, hub) * 5; }
      if (tierId === "11_16") { coins.po = rollDiceSum(4, 6, hub) * 20; coins.pl = rollDiceSum(2, 6, hub) * 5; }
      if (tierId === "17_30") { coins.po = rollDiceSum(4, 6, hub) * 100; coins.pl = rollDiceSum(4, 6, hub) * 20; }
    } else {
      if (tierId === "0_4")   { coins.pc = rollDiceSum(6, 6, hub) * 100; coins.pp = rollDiceSum(3, 6, hub) * 100; coins.po = rollDiceSum(2, 6, hub) * 10; }
      if (tierId === "5_10")  { coins.pp = rollDiceSum(2, 6, hub) * 100; coins.po = rollDiceSum(6, 6, hub) * 100; coins.pl = rollDiceSum(3, 6, hub) * 10; }
      if (tierId === "11_16") { coins.po = rollDiceSum(4, 6, hub) * 1000; coins.pl = rollDiceSum(5, 6, hub) * 100; }
      if (tierId === "17_30") { coins.po = rollDiceSum(12, 6, hub) * 1000; coins.pl = rollDiceSum(8, 6, hub) * 1000; }
    }
    return coins;
  }

  /* --------------------------------------------------------------------------
     2. SORTEIO DE ITENS MÁGICOS UNIFICADOS & POÇÕES EXPANDIDAS
     -------------------------------------------------------------------------- */
  function getAllMagicItems() {
    const reg = getMagicReg();
    if (!reg) return [];
    const list = typeof reg.getAll === "function" ? reg.getAll() : (Array.isArray(reg.LIST) ? reg.LIST : (Array.isArray(reg.ITEMS) ? reg.ITEMS : []));
    return list.filter((it) => it && (it.name || it.nome) && norm(it.rarity) !== "artefato");
  }

  function rollMagicFromRegistry(wantedRarity, theme, onlyPotions, hub) {
    const all = getAllMagicItems();
    if (!all.length) return null;

    const isPotionLike = (it) => Boolean(
      it.isConsumable ||
      ["pocao", "elixir", "balsamo", "oleo"].includes(norm(it.itemType)) ||
      it.packId === "pocoes_expandidas_v7"
    );

    let pool = onlyPotions ? all.filter(isPotionLike) : all;
    if (!pool.length) pool = all;

    if (wantedRarity) {
      const byRar = pool.filter((it) => norm(it.rarity) === norm(wantedRarity));
      if (byRar.length) pool = byRar;
    }

    if (!onlyPotions && theme && theme !== "all") {
      const byTheme = pool.filter((it) => Array.isArray(it.themes) && it.themes.includes(theme));
      if (byTheme.length) pool = byTheme;
    }

    return pick(pool, hub);
  }

  /* --------------------------------------------------------------------------
     3. GERADORES INDIVIDUAIS POR CATEGORIA (SORTEIO, ADIÇÃO E RERROLAGEM)
     -------------------------------------------------------------------------- */
  function genSingleEntry(kind, tierMeta, hub) {
    const uid = activeRng
      ? `lt_${tierMeta.id}_${kind}_${d(999999, hub).toString(36)}`
      : `lt_${Date.now().toString(36)}_${d(99999, hub).toString(36)}`;
    const mundApi = global.LIVRO_ALMA_ITENS_MUNDANOS || null;
    const econ = global.LIVRO_ALMA_ECONOMY || null;
    const matApi = global.GRIMORIO_MATERIAIS || null;
    const venApi = global.LIVRO_ALMA_VENENOS || null;
    const cervApi = global.LIVRO_ALMA_CERVEJEIRO || null;

    if (kind === "gem_art") {
      const isArt = d(2, hub) === 2;
      if (isArt && mundApi) {
        let art = null;
        if (activeRng && Array.isArray(mundApi.ART_LIST) && mundApi.ART_LIST.length) {
          const pool = mundApi.ART_LIST.filter((a) => a.artTierPo === Number(tierMeta.artTier));
          art = pick(pool.length ? pool : mundApi.ART_LIST, hub);
        } else if (typeof mundApi.rollArtObject === "function") {
          art = mundApi.rollArtObject(tierMeta.artTier);
        }
        if (art) {
          return {
            uid, included: true, kind: "gem_art", name: art.name,
            subtitle: `Obra de Arte • ${fmtPoVal(art.valuePo, hub)}`,
            qty: 1, badge: "Obra de Arte", badgeCls: "badge-gold",
            payload: { name: art.name, category: "quest", subType: "art_object", qty: 1, weightKg: art.weightKg || 0.5, valuePo: art.valuePo, desc: art.desc }
          };
        }
      }
      if (mundApi) {
        let gem = null;
        if (activeRng && Array.isArray(mundApi.GEMS_LIST) && mundApi.GEMS_LIST.length) {
          const pool = mundApi.GEMS_LIST.filter((g) => g.gemTierPo === Number(tierMeta.gemTier));
          gem = pick(pool.length ? pool : mundApi.GEMS_LIST, hub);
        } else if (typeof mundApi.rollGem === "function") {
          gem = mundApi.rollGem(tierMeta.gemTier);
        }
        if (gem) {
          const qty = d(4, hub);
          return {
            uid, included: true, kind: "gem_art", name: gem.name,
            subtitle: `Gema • ${fmtPoVal(gem.valuePo, hub)} cada`,
            qty, badge: "Gema", badgeCls: "badge-gold",
            payload: { name: gem.name, category: "quest", subType: "gem", qty, weightKg: 0.02, valuePo: gem.valuePo, desc: gem.desc }
          };
        }
      }
      return {
        uid, included: true, kind: "gem_art", name: `Gema Lapidada (${fmtPoVal(tierMeta.gemTier, hub)})`,
        subtitle: "Tesouro comercial", qty: d(3, hub), badge: "Gema", badgeCls: "badge-gold",
        payload: { name: `Gema Lapidada (${fmtPoVal(tierMeta.gemTier, hub)})`, category: "quest", subType: "gem", qty: 1, weightKg: 0.02, valuePo: tierMeta.gemTier, desc: "Pedra preciosa negociável pelo valor integral." }
      };
    }

    if (kind === "magic" || kind === "potion") {
      const wantedRarity = ui.rarityFilter !== "auto" ? ui.rarityFilter : pick(tierMeta.magicRarities, hub);
      const item = rollMagicFromRegistry(wantedRarity, ui.theme, kind === "potion", hub);
      if (!item) return null;
      const rangeLbl = item.valuePo > 0 && (item.priceFixed || item.packId === "pocoes_expandidas_v7" || item.isHomebrew)
        ? fmtPoVal(item.valuePo, hub)
        : (hub ? hub.getRarityPriceRange(item.rarity, item.isConsumable) : item.rarity);
      return {
        uid, included: true, kind, isMagic: true, name: item.name,
        unidentifiedName: item.unidentifiedName || `${item.itemType || "Item"} Misterioso`,
        subtitle: `${item.itemType || "Item Mágico"} • ${rangeLbl}${item.attunement ? " • Sintonização" : ""}`,
        desc: item.effect || item.desc || "",
        surfaceDesc: item.surfaceDesc || "",
        qty: 1,
        badge: item.isHomebrew ? "Personalizado" : item.rarity,
        badgeCls: hub ? hub.getRarityBadgeClass(item.rarity) : "badge-arcane",
        rawItem: item
      };
    }

    if (kind === "orb") {
      const forcedTierMap = { "Comum": "comum", "Incomum": "incomum", "Raro": "raro", "Muito Raro": "muito_raro", "Lendário": "lendario" };
      const orbTier = (ui.rarityFilter !== "auto" && forcedTierMap[ui.rarityFilter])
        ? forcedTierMap[ui.rarityFilter]
        : (pick(tierMeta.orbTiers, hub) || "comum");
      const cats = (econ && Array.isArray(econ.ORB_CATEGORY_ORDER)) ? econ.ORB_CATEGORY_ORDER : FALLBACK_ORB_CATS;
      const specificCats = cats.filter((c) => c !== "universal");
      const orbCat = ui.orbCatFilter !== "auto" && cats.includes(ui.orbCatFilter)
        ? ui.orbCatFilter
        : ((d(100, hub) <= 12 || !specificCats.length) ? "universal" : pick(specificCats, hub));

      const tMeta = (econ && econ.ORB_META && econ.ORB_META[orbTier]) || { name: `Orbe ${orbTier}`, rarity: orbTier, badgeClass: "badge-arcane", refPo: 250 };
      const cMeta = (econ && econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[orbCat]) || { icon: "🔮", label: orbCat, short: orbCat, d12: 0, desc: "" };
      const d12Tag = cMeta.d12 ? ` • 1d12=${cMeta.d12}` : " • Coringa";
      return {
        uid, included: true, kind: "orb", orbTier, orbCategory: orbCat,
        name: `${tMeta.name} — ${cMeta.icon} ${cMeta.label}`,
        subtitle: `Orbe de Essência (${fmtPoVal(tMeta.refPo || 250, hub)})${d12Tag} • Apenas itens permanentes`,
        desc: cMeta.desc || "",
        qty: 1, badge: tMeta.rarity || orbTier, badgeCls: tMeta.badgeClass || "badge-arcane",
        payload: {
          name: `${tMeta.name} (${cMeta.label})`, category: "material", subType: "essence_orb",
          orbTier, orbCategory: orbCat, qty: 1, weightKg: 0.1, valuePo: tMeta.refPo || 250,
          desc: `Orbe de Essência ${tMeta.rarity || orbTier} para ${cMeta.label}. ${cMeta.desc || ""}`
        }
      };
    }

    if (kind === "herb") {
      const pool = tierMeta.num >= 3 ? HERB_COLORS : HERB_COLORS.slice(0, tierMeta.num >= 2 ? 6 : 4);
      const h = pick(pool, hub) || HERB_COLORS[0];
      const qty = d(4, hub);
      return {
        uid, included: true, kind: "herb", herbId: h.id,
        name: h.name, subtitle: "Ingrediente Herbal (vai direto para a Bolsa de Ramos)",
        qty, badge: "Herbalismo", badgeCls: "badge-emerald",
        payload: { name: h.name, category: "material", subType: "herb", herbId: h.id, qty, weightKg: 0.05, valuePo: 5, desc: "Ramo herbáceo colhido." }
      };
    }

    if (kind === "poison_ing") {
      const ings = (venApi && Array.isArray(venApi.SPECIAL_INGREDIENTS)) ? venApi.SPECIAL_INGREDIENTS : [];
      const ing = pick(ings, hub);
      if (!ing) return null;
      const qty = d(2, hub);
      return {
        uid, included: true, kind: "poison_ing",
        name: ing.name, subtitle: `Ingrediente Toxicológico • ${fmtPoVal(ing.costPo, hub)}`,
        desc: ing.desc || ing.source || "Ingrediente especial para destilação de venenos.",
        qty, badge: "Toxicologia", badgeCls: "badge-wax",
        payload: { name: ing.name, category: "material", subType: "poison_ingredient", ingredientId: ing.id, qty, weightKg: 0.15, valuePo: ing.costPo || 25, desc: ing.desc || ing.source || "Ingrediente especial de venenos." }
      };
    }

    if (kind === "poison_dose") {
      const list = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST : [];
      const v = pick(list, hub);
      if (!v) return null;
      return {
        uid, included: true, kind: "poison_dose",
        name: `${v.isIllegal ? "⚠️ " : ""}${v.name}`,
        subtitle: `Dose de Veneno (${v.type || "Ferimento"}) • ${fmtPoVal(v.pricePo, hub)}${v.isIllegal ? ` • ILEGAL G${v.illegalDegree}` : ""}`,
        desc: v.effect || "",
        qty: 1, badge: v.isIllegal ? `Ilegal G${v.illegalDegree}` : "Veneno", badgeCls: "badge-wax",
        payload: { name: v.name, category: "consumable", subType: "poison_dose", poisonId: v.id, isIllegal: Boolean(v.isIllegal), qty: 1, weightKg: 0.1, valuePo: v.pricePo || 50, desc: v.effect || "" }
      };
    }

    if (kind === "drink") {
      const list = (cervApi && Array.isArray(cervApi.LIST)) ? cervApi.LIST : [];
      const elig = list.filter((dr) => dr.grade <= (tierMeta.maxDrinkGrade || 5));
      const dr = pick(elig.length ? elig : list, hub);
      if (!dr) return null;

      let matKey = "jovem";
      const mRoll = d(100, hub);
      if (tierMeta.num >= 3 && mRoll <= 35) matKey = "reserva";
      else if (tierMeta.num >= 2 && mRoll <= 45) matKey = "maturado";

      const matMeta = (cervApi && cervApi.MATURATION_TIERS && cervApi.MATURATION_TIERS[matKey]) || { priceMult: 1, dcMod: 0 };
      const finalPo = Math.round(((Number(dr.pricePo) || 1) * (matMeta.priceMult || 1)) * 100) / 100;
      const effDC = Math.max(8, (Number(dr.saveDC) || 10) + (Number(matMeta.dcMod) || 0));
      const fullName = matKey === "jovem" ? dr.name : `${dr.name} (${matKey === "reserva" ? "Reserva" : "Maturado"})`;

      return {
        uid, included: true, kind: "drink",
        name: fullName,
        subtitle: `Cervejeiro • Grau ${dr.gradeRoman} (TR CON CD ${effDC}) • ${fmtPoVal(finalPo, hub)}`,
        desc: `EFEITO (${dr.duration}): ${dr.effect} | CONSEQUÊNCIA: ${dr.consequence}`,
        qty: d(2, hub), badge: `Grau ${dr.gradeRoman}`, badgeCls: "badge-gold",
        payload: {
          name: fullName, category: "consumable", subType: "alcoholic_drink",
          drinkId: dr.id, alcoholGrade: dr.grade, saveDC: effDC, maturation: matKey,
          qty: 1, weightKg: dr.weightKg || 0.4, valuePo: finalPo,
          desc: `[Grau ${dr.gradeRoman} • CD Embriaguez ${effDC}] EFEITO (${dr.duration}): ${dr.effect} | CONSEQUÊNCIA: ${dr.consequence}`
        }
      };
    }

    if (kind === "material") {
      const mats = (matApi && Array.isArray(matApi.LIST))
        ? matApi.LIST.filter((m) => m && tierMeta.matTiers.includes(String(m.tier).toUpperCase()))
        : [];
      const m = pick(mats.length ? mats : (matApi ? matApi.LIST : []), hub);
      if (!m) return null;
      const valPo = Math.max(10, Math.round((m.costMult || 1) * 25));
      return {
        uid, included: true, kind: "material", materialId: m.id,
        name: `Lote de ${m.name} (Tier ${m.tier})`,
        subtitle: `Matéria-Prima (${m.family}) • ~${fmtPoVal(valPo, hub)} • −50% custo na Oficina + Desbloqueia Zero-Spoiler`,
        desc: m.shortDesc || m.description || "",
        qty: 1, badge: `Tier ${m.tier}`, badgeCls: "badge-steel",
        payload: { name: `Matéria-Prima: ${m.name} (Tier ${m.tier})`, category: "material", subType: "raw_material", materialId: m.id, qty: 1, weightKg: 2, valuePo: valPo, desc: m.shortDesc || m.description || "" }
      };
    }

    if (kind === "recipe") {
      const poisons = (venApi && Array.isArray(venApi.LIST)) ? venApi.LIST : [];
      const herbApi = global.LIVRO_ALMA_HERBALISMO || null;
      const herbs = herbApi ? (herbApi.HERB_RECIPES || herbApi.LIST || herbApi.RECIPES || []) : [];
      const bombApi = global.LIVRO_ALMA_BOMBAS || null;
      const bombs = (bombApi && Array.isArray(bombApi.BOMBS_DB)) ? bombApi.BOMBS_DB : [];
      const drinks = (cervApi && Array.isArray(cervApi.LIST)) ? cervApi.LIST.filter((x) => !x.isStarterDefault) : [];
      const craftPotions = getAllMagicItems().filter((x) => x.craftable);

      const pool = [].concat(
        poisons.map((p) => ({ domain: "venenos", id: p.id, name: `Fórmula de Veneno: ${p.name}`, tag: "Veneno", desc: `Desbloqueia estudo/preparo de ${p.name} (CD ${p.craftDC}).` })),
        herbs.map((h) => ({ domain: "herbalismo", id: h.id, name: `Anotação Herbal: ${h.name}`, tag: "Herbalismo", desc: `Receita de ${h.name} (CD ${h.craftDC || 12}).` })),
        bombs.map((b) => ({ domain: "bombas", id: b.id, name: `Planta Explosiva: ${b.name}`, tag: "Bombas", desc: `Projeto de engenharia para montar ${b.name} (CD ${b.craftDC}).` })),
        drinks.map((dr) => ({ domain: "cervejeiro", id: dr.id, name: `Receita de Cervejeiro: ${dr.name}`, tag: "Cervejeiro", desc: `Receita fermentada Grau ${dr.gradeRoman} (CD ${dr.craftDC}).` })),
        craftPotions.map((pt) => ({ domain: "pocoes", id: pt.id, name: `Pergaminho Alquímico: ${pt.name}`, tag: "Poção/Alquimia", desc: `Fórmula rara (${pt.rarity}) para bancada de Alquimia/Herbalismo.` }))
      );

      const chosen = pick(pool, hub) || { domain: null, id: null, name: "Pergaminho de Receita Antiga", tag: "Bancada", desc: "Fórmula rara de bancada." };
      return {
        uid, included: true, kind: "recipe",
        formulaDomain: chosen.domain, formulaId: chosen.id,
        name: chosen.name,
        subtitle: `Pergaminho de ${chosen.tag} • Desbloqueia receita na bancada (QR Fórmula disponível)`,
        desc: chosen.desc,
        qty: 1, badge: "📜 Fórmula", badgeCls: "badge-gold",
        payload: { name: chosen.name, category: "quest", subType: "scroll", qty: 1, weightKg: 0.05, valuePo: 50 * tierMeta.num, desc: chosen.desc }
      };
    }

    if (kind === "trinket") {
      const trnkApi = getTrinketGen();
      if (!trnkApi || typeof trnkApi.rollQuickTrinket !== "function") return null;
      const subSeed = `TRNK-${d(9999, hub).toString(36).toUpperCase().padStart(4, "0")}`;
      const res = trnkApi.rollQuickTrinket({
        seed: subSeed,
        tier: tierMeta.num,
        theme: mapLootThemeToNar(ui.theme)
      });
      if (!res || !res.objectBlock) return null;
      const valPo = Number(res.valueBlock && res.valueBlock.valuePo) || 10;
      const wKg = Number(res.objectBlock.weightKg) || 0.15;
      const pubDesc = `${res.objectBlock.desc}. Material: ${res.objectBlock.material}. ${res.originBlock ? res.originBlock.text : ""} [Ref: ${res.seed}]`;
      const gmNote = res.hookBlock
        ? `Gancho de Missão (${res.originBlock ? res.originBlock.formerOwnerHint : "Antigo dono"}): ${res.hookBlock.text}`
        : "";
      return {
        uid, included: true, kind: "trinket", isNarrativeExtra: true,
        name: res.objectBlock.name,
        subtitle: `Bugiganga com História • ${fmtPoVal(valPo, hub)} • ${wKg} kg`,
        desc: pubDesc,
        gmNote,
        qty: 1, badge: "Bugiganga", badgeCls: "badge-gold",
        payload: {
          name: res.objectBlock.name,
          category: "quest",
          subType: "trinket",
          qty: 1,
          weightKg: wKg,
          valuePo: valPo,
          desc: pubDesc
        }
      };
    }

    if (kind === "book") {
      const bookApi = getBookGen();
      if (!bookApi || typeof bookApi.rollQuickBook !== "function") return null;
      const subSeed = `LIVR-${d(9999, hub).toString(36).toUpperCase().padStart(4, "0")}`;
      const res = bookApi.rollQuickBook({
        seed: subSeed,
        tier: tierMeta.num,
        theme: mapLootThemeToNar(ui.theme)
      });
      if (!res || !res.titleBlock) return null;
      const valPo = Number(res.bindingBlock && res.bindingBlock.valuePo) || 25;
      const wKg = Number(res.bindingBlock && res.bindingBlock.weightKg) || 0.8;
      const fullName = `${res.titleBlock.title} (${res.titleBlock.typeLabel})`;
      const lang = res.languageBlock ? res.languageBlock.language : "Comum";
      const pubDesc = `Idioma: ${lang}. Encadernação em ${res.bindingBlock.material}, ${res.bindingBlock.condition}. ${res.summaryBlock ? res.summaryBlock.text : ""} [Ref: ${res.seed}]`;
      const gmNote = res.specialBlock
        ? `Achado Especial (${res.specialBlock.kindLabel} • CD ${res.specialBlock.dcFind}): ${res.specialBlock.text}`
        : "";
      return {
        uid, included: true, kind: "book", isNarrativeExtra: true,
        name: fullName,
        subtitle: `${res.titleBlock.typeLabel} • ${lang} • ${fmtPoVal(valPo, hub)} • ${wKg} kg`,
        desc: pubDesc,
        gmNote,
        qty: 1, badge: res.titleBlock.typeLabel, badgeCls: "badge-arcane",
        payload: {
          name: fullName,
          category: "quest",
          subType: "book_document",
          qty: 1,
          weightKg: wKg,
          valuePo: valPo,
          desc: pubDesc
        }
      };
    }

    return null;
  }

  function generateLootPackage(hub, customOpts) {
    const o = customOpts || {};
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const keepLocked = Boolean(o.keepLocked);
    if (locker && !keepLocked) locker.clear();

    const scale = o.scale || ui.scale;
    const tierMeta = getTierMeta(o.tierId || ui.tierId);
    const seed = nar
      ? (o.seed ? nar.normalizeSeed(o.seed, "LOOT") : nar.makeSeed("LOOT"))
      : "";
    if (seed) ui.seed = seed;

    const rootRng = (nar && seed) ? nar.createRng(seed) : null;
    const prevPkg = keepLocked ? ui.currentLoot : null;

    const withRng = (subKey, fn) => {
      const prevRng = activeRng;
      activeRng = rootRng ? rootRng.fork(subKey) : null;
      try {
        return fn();
      } finally {
        activeRng = prevRng;
      }
    };

    const isHoard = scale === "hoard";

    const coins = (locker && prevPkg && locker.isLocked("coins"))
      ? Object.assign({ pl: 0, po: 0, pe: 0, pp: 0, pc: 0 }, prevPkg.coins)
      : withRng("coins", () => {
          return (o.incCoins != null ? o.incCoins : ui.incCoins)
            ? rollCoinsForTier(scale, tierMeta.id, hub)
            : { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
        });

    const coreEntries = (locker && prevPkg && locker.isLocked("items"))
      ? (prevPkg.entries || []).filter((e) => !e.isNarrativeExtra && e.kind !== "trinket" && e.kind !== "book").map((e) => Object.assign({}, e))
      : withRng("items", () => {
          const list = [];
          const pushIf = (e) => { if (e) list.push(e); };
          if (o.incGemsArt != null ? o.incGemsArt : ui.incGemsArt) {
            const cnt = isHoard ? (1 + d(2, hub)) : (d(100, hub) <= 45 ? 1 : 0);
            for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("gem_art", tierMeta, hub));
          }
          if (o.incMagic != null ? o.incMagic : ui.incMagic) {
            const cnt = isHoard ? d(2, hub) : (d(100, hub) <= 28 ? 1 : 0);
            for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("magic", tierMeta, hub));
          }
          if (o.incOrbs != null ? o.incOrbs : ui.incOrbs) {
            const cnt = isHoard ? (d(100, hub) <= 75 ? d(2, hub) : 0) : (d(100, hub) <= 20 ? 1 : 0);
            for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("orb", tierMeta, hub));
          }
          if (o.incHerbs != null ? o.incHerbs : ui.incHerbs) {
            const cnt = isHoard ? d(2, hub) : (d(100, hub) <= 40 ? 1 : 0);
            for (let i = 0; i < cnt; i++) pushIf(genSingleEntry("herb", tierMeta, hub));
          }
          if (o.incMaterials != null ? o.incMaterials : ui.incMaterials) {
            if (isHoard || d(100, hub) <= 30) pushIf(genSingleEntry("material", tierMeta, hub));
          }
          if (o.incPoisons != null ? o.incPoisons : ui.incPoisons) {
            if (isHoard || d(100, hub) <= 35) pushIf(genSingleEntry(d(2, hub) === 1 ? "poison_ing" : "poison_dose", tierMeta, hub));
          }
          if (o.incDrinks != null ? o.incDrinks : ui.incDrinks) {
            if (isHoard || d(100, hub) <= 40) pushIf(genSingleEntry("drink", tierMeta, hub));
          }
          if (o.incRecipes != null ? o.incRecipes : ui.incRecipes) {
            if (isHoard || d(100, hub) <= 25) pushIf(genSingleEntry("recipe", tierMeta, hub));
          }
          return list;
        });

    const extraEntries = (locker && prevPkg && locker.isLocked("extras"))
      ? (prevPkg.entries || []).filter((e) => e.isNarrativeExtra || e.kind === "trinket" || e.kind === "book").map((e) => Object.assign({}, e))
      : withRng("extras", () => {
          const list = [];
          const pushIf = (e) => { if (e) list.push(e); };
          const wantTrinket = o.incTrinkets != null ? o.incTrinkets : ui.incTrinkets;
          const wantBook = o.incBooks != null ? o.incBooks : ui.incBooks;
          if (wantTrinket && (isHoard || d(100, hub) <= 45)) {
            pushIf(genSingleEntry("trinket", tierMeta, hub));
          }
          if (wantBook && (isHoard || d(100, hub) <= 35)) {
            pushIf(genSingleEntry("book", tierMeta, hub));
          }
          return list;
        });

    return {
      title: o.title || `${isHoard ? "Tesouro de Covil" : "Saque Individual"} — ${tierMeta.label}`,
      seed,
      scale,
      tierId: tierMeta.id,
      coins,
      entries: coreEntries.concat(extraEntries),
      createdAt: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    };
  }

  /* --------------------------------------------------------------------------
     4. PONTES DE INTEGRAÇÃO CRUZADA (ENCONTROS, EXTRAÇÃO, COMPÊNDIO & LOJAS)
     -------------------------------------------------------------------------- */
  function ensureCurrentLootPackage(opts) {
    if (ui.currentLoot) return ui.currentLoot;
    const o = opts || {};
    const tierMeta = getTierMeta(o.tierId || ui.tierId);
    ui.currentLoot = {
      title: o.title || o.sourceLabel || `Espólio Personalizado — ${tierMeta.label}`,
      scale: o.scale || ui.scale,
      tierId: tierMeta.id,
      coins: { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 },
      entries: [],
      createdAt: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    };
    return ui.currentLoot;
  }

  function appendEntriesToCurrent(entries, opts) {
    const list = Array.isArray(entries) ? entries.filter(Boolean) : [];
    const o = opts || {};
    const pkg = ensureCurrentLootPackage(o);

    if (o.coins && typeof o.coins === "object") {
      ["pl", "po", "pe", "pp", "pc"].forEach((u) => {
        const add = Math.max(0, parseInt(o.coins[u], 10) || 0);
        if (add > 0) pkg.coins[u] = (Number(pkg.coins[u]) || 0) + add;
      });
    }

    list.forEach((raw) => {
      const normalized = Object.assign({
        uid: `lt_ext_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        included: true,
        kind: raw.kind || "custom",
        name: raw.name || "Item de Espólio",
        subtitle: raw.subtitle || (o.sourceLabel || "Adicionado manualmente"),
        desc: raw.desc || "",
        qty: Math.max(1, parseInt(raw.qty, 10) || 1),
        badge: raw.badge || "Integrado",
        badgeCls: raw.badgeCls || "badge-gold"
      }, raw);
      pkg.entries.push(normalized);
    });

    pkg.createdAt = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    return pkg;
  }

  function generateForContext(ctxOpts, hubOverride) {
    const hub = hubOverride || global.LIVRO_ALMA_MESTRE_HUB || null;
    const o = ctxOpts || {};
    if (o.scale === "individual" || o.scale === "hoard") ui.scale = o.scale;
    if (o.tierId && ND_TIERS.some((t) => t.id === o.tierId)) ui.tierId = o.tierId;

    const pkg = generateLootPackage(hub, {
      scale: ui.scale,
      tierId: ui.tierId,
      title: o.title || undefined
    });

    if (Array.isArray(o.extraEntries) && o.extraEntries.length) {
      o.extraEntries.forEach((ex) => { if (ex) pkg.entries.push(ex); });
    }

    ui.currentLoot = pkg;
    const coinTxt = formatCoinsSummary(pkg.coins);
    recordInDice({
      label: pkg.title,
      source: "Gerador de Loot",
      expression: ui.scale === "hoard" ? "Covil" : "Individual",
      total: `${pkg.entries.length} item(ns)`,
      breakdown: [coinTxt, pkg.entries.map((e) => `${e.qty > 1 ? `${e.qty}× ` : ""}${e.name}`).join(", ")].filter(Boolean).join(" • ") || "Sem itens"
    });
    return pkg;
  }

  function sendLootEntryToShop(entry, hub) {
    const ger = getGeradores();
    if (!entry) return;
    const raw = entry.rawItem || {};
    const p = entry.payload || {};
    const shopItem = {
      uid: entry.uid,
      id: raw.id || p.magicItemId || entry.uid,
      name: entry.name,
      subType: raw.itemType || entry.badge || "Tesouro",
      rarity: raw.rarity || p.rarity || "Incomum",
      valuePo: Number(p.valuePo || raw.valuePo) || 0,
      desc: entry.desc || p.desc || "",
      qty: Math.max(1, parseInt(entry.qty, 10) || 1),
      payload: entry.isMagic && entry.rawItem
        ? {
            name: raw.name,
            magicItemId: raw.id,
            rarity: raw.rarity,
            itemType: raw.itemType || "Item Maravilhoso",
            isMagic: true,
            isConsumable: Boolean(raw.isConsumable),
            requiresAttunement: Boolean(raw.attunement),
            category: raw.isConsumable ? "consumable" : "quest",
            qty: 1,
            weightKg: raw.weightKg || 0.5,
            valuePo: Number(raw.valuePo) || 0,
            desc: `[${raw.rarity}] ${raw.effect || raw.desc || ""}`
          }
        : Object.assign({ name: entry.name, category: "quest", qty: 1, weightKg: 0.5, valuePo: 10, desc: entry.desc || "" }, p)
    };

    if (ger && typeof ger.sendToShop === "function") {
      ger.sendToShop({ item: shopItem, openTab: false }, hub);
    } else if (hub) {
      hub.toast("ℹ️ Abra uma Loja em Geradores → Lojas & Estoque para receber este item.");
    }
  }

  function rollQuickLootForDungeon(tierNum) {
    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const tObj = ND_TIERS.find((t) => t.num === Number(tierNum)) || ND_TIERS[0];
    const pkg = generateLootPackage(hub, {
      scale: "hoard", tierId: tObj.id,
      incCoins: true, incGemsArt: true, incMagic: true, incOrbs: true,
      incHerbs: false, incMaterials: true, incPoisons: false, incDrinks: false, incRecipes: false,
      incTrinkets: true, incBooks: false
    });
    const coinTxt = formatCoinsSummary(pkg.coins);
    const itemNames = pkg.entries.map((e) => `${e.qty > 1 ? `${e.qty}× ` : ""}${e.name}`);
    return {
      pkg,
      summary: [coinTxt, itemNames.join(", ")].filter(Boolean).join(" • ")
    };
  }

  /* --------------------------------------------------------------------------
     5. ENTREGA UNIFICADA (ORBES 12+1 + DESBLOQUEIO ZERO-SPOILER) & QR
     -------------------------------------------------------------------------- */
  function buildFinalBundleFromCurrent(pkg, zeroSpoiler) {
    const reg = getMagicReg();
    const activeEntries = (pkg.entries || []).filter((e) => e.included && (Number(e.qty) || 0) > 0);
    const itemsForQr = [];
    const typedOrbs = [];
    const herbsMap = {};
    const rawMatIds = [];

    activeEntries.forEach((e) => {
      const q = Math.max(1, parseInt(e.qty, 10) || 1);
      if (e.isMagic && e.rawItem) {
        if (zeroSpoiler) {
          if (reg && typeof reg.toUnidentifiedLootEntry === "function") {
            const u = reg.toUnidentifiedLootEntry(e.rawItem);
            if (u) { u.qty = q; itemsForQr.push(u); return; }
          }
          itemsForQr.push({
            name: e.unidentifiedName || `${e.rawItem.itemType || "Item"} Misterioso`,
            magicItemId: e.rawItem.id,
            unidentified: true,
            rarity: e.rawItem.rarity,
            isConsumable: Boolean(e.rawItem.isConsumable),
            category: e.rawItem.isConsumable ? "consumable" : "quest",
            qty: q, weightKg: e.rawItem.weightKg || 0.5, valuePo: 0,
            desc: `[Item Não Identificado • ${e.rawItem.itemType || "Mágico"}] ${e.surfaceDesc || "Objeto de aparência incomum que requer Identificação."}`
          });
          return;
        }
        itemsForQr.push({
          name: e.rawItem.name,
          magicItemId: e.rawItem.id,
          rarity: e.rawItem.rarity,
          itemType: e.rawItem.itemType || "Item Maravilhoso",
          orbCategory: e.rawItem.orbCategory || null,
          isConsumable: Boolean(e.rawItem.isConsumable),
          isMagic: true,
          requiresAttunement: Boolean(e.rawItem.attunement),
          category: e.rawItem.isConsumable ? "consumable" : "quest",
          qty: q, weightKg: e.rawItem.weightKg || 0.5, valuePo: Number(e.rawItem.valuePo) || 0,
          desc: `[${e.rawItem.rarity}] ${e.rawItem.effect || e.rawItem.desc || ""}`
        });
      } else if (e.kind === "orb") {
        typedOrbs.push({ tier: e.orbTier, category: e.orbCategory, qty: q, name: e.name });
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.kind === "herb" && e.herbId) {
        herbsMap[e.herbId] = (herbsMap[e.herbId] || 0) + q;
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.kind === "material" && e.materialId) {
        rawMatIds.push(e.materialId);
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      } else if (e.payload) {
        itemsForQr.push(Object.assign({}, e.payload, { qty: q }));
      }
    });

    const hasCoins = Object.values(pkg.coins || {}).some((v) => Number(v) > 0);
    return { coins: hasCoins ? Object.assign({}, pkg.coins) : null, itemsForQr, typedOrbs, herbsMap, rawMatIds, activeEntries };
  }

  function deliverEditedLootToHero(pkg, prof, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    const st = global.LIVRO_ALMA_STORE || null;
    const sh = global.LIVRO_ALMA_SHELL || null;
    const matApi = global.GRIMORIO_MATERIAIS || null;

    const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
    if (!built.coins && !built.activeEntries.length) {
      hub.playSfx("jam"); hub.toast("⚠️ Nenhum item marcado nem moedas para entregar."); return;
    }

    const directItems = built.itemsForQr.filter((it) => it.subType !== "essence_orb" && it.subType !== "herb");

    hub.deliverLootBundleToActiveHero({
      coins: built.coins,
      items: directItems,
      herbs: Object.keys(built.herbsMap).length ? built.herbsMap : null,
      orbs: built.typedOrbs.length ? built.typedOrbs : null
    }, prof);

    built.rawMatIds.forEach((mid) => {
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") {
        matApi.unlockMaterialForProfile(mid, prof);
      } else if (st && typeof st.unlockMaterial === "function") {
        st.unlockMaterial(mid, prof);
      }
    });

    if (st && typeof st.evaluateBloomUnlocks === "function") st.evaluateBloomUnlocks(prof, { silent: false });
    if (sh) sh.renderHeaderAndChrome();
  }

  function copyLootSummary(pkg, hub) {
    if (!pkg) return;
    const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
    const lines = [`💰 *${pkg.title}*`];
    const coinTxt = formatCoinsSummary(built.coins);
    if (coinTxt) lines.push(`🪙 *Moedas:* ${coinTxt}`);
    if (built.activeEntries.length) {
      lines.push("🎁 *Itens:*");
      built.activeEntries.forEach((e) => {
        const displayName = (e.isMagic && ui.zeroSpoilerMagic) ? (e.unidentifiedName || "Item Mágico Misterioso") : e.name;
        lines.push(`• ${e.qty > 1 ? `${e.qty}× ` : ""}${displayName}`);
      });
    }
    const text = lines.join("\n");
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(text).then(() => {
        hub.playSfx("coin");
        hub.toast("📋 Resumo do espólio copiado!");
      }).catch(() => hub.toast("⚠️ Não foi possível copiar automaticamente."));
    } else {
      hub.openExpandedModal("📋 Resumo do Espólio", `<textarea rows="8" style="width:100%;">${hub.esc(text)}</textarea>`);
    }
  }

  /* --------------------------------------------------------------------------
     6. RENDER PRINCIPAL DO GERADOR DE LOOT (v7.4.0 — BRASÃO, SELO & 133+ ITENS)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const pkg = ui.currentLoot;
    const totalMagicCount = getAllMagicItems().length;
    const econ = global.LIVRO_ALMA_ECONOMY || null;
    const nar = getNar();
    const locker = nar ? nar.getLocker(GEN_ID) : null;
    const lockCount = locker ? locker.count() : 0;
    const coinsLocked = locker ? locker.isLocked("coins") : false;
    const itemsLocked = locker ? locker.isLocked("items") : false;
    const extrasLocked = locker ? locker.isLocked("extras") : false;
    const orbCats = (econ && Array.isArray(econ.ORB_CATEGORY_ORDER)) ? econ.ORB_CATEGORY_ORDER : FALLBACK_ORB_CATS;
    const orbCatMeta = (econ && econ.ORB_CATEGORIES) || {};

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${nar ? nar.icon("treasure", 18, "gold") : ""} Gerador de Loot &amp; Tesouros (${totalMagicCount} Mágicos &amp; Poções)</h3>
            <div class="muted-note" style="font-size:0.77rem;">Integrado a Encontros, Extração, Lojas, <strong>Bugigangas com História</strong> e <strong>Livros/Grimórios</strong> • Sementes reproduzíveis e travamento por bloco.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-lt-generate" class="btn btn-gold">${nar ? nar.icon("dice", 14) : ""} Gerar Novo Loot</button>
            ${nar && pkg ? `<button type="button" id="btn-lt-reroll-unlocked" class="btn btn-ink btn-sm" title="Rerrolar blocos destravados mantendo os travados">${nar.icon("refresh", 14)} Rerrolar${lockCount ? ` (${lockCount} trav.)` : ""}</button>` : ""}
            ${lockCount ? `<button type="button" id="btn-lt-unlock-all" class="btn btn-ink btn-sm">${nar.icon("unlock", 14)} Destravar</button>` : ""}
          </div>
        </div>

        ${nar ? `
          <div class="la-nar-seed-row" style="margin-bottom:0.45rem;">
            <span class="la-nar-seed-label">${nar.icon("key", 13, "gold")} Semente:</span>
            <input type="text" id="lt-seed-input" class="la-nar-seed-input tabular-nums" value="${hub.esc((pkg && pkg.seed) || ui.seed || "")}" placeholder="LOOT-XXXX" maxlength="20">
            <button type="button" id="btn-lt-seed-apply" class="btn btn-ink btn-sm">Aplicar</button>
          </div>` : ""}

        <div class="la-gm-filter-stack">
          <div class="la-gm-filter-selects">
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.scale === "hoard" ? "active" : ""}" data-lt-scale="hoard">Covil / Baú</button>
              <button type="button" class="seg-btn ${ui.scale === "individual" ? "active" : ""}" data-lt-scale="individual">Individual</button>
            </div>
            <select id="lt-tier" title="Patamar de ND">
              ${ND_TIERS.map((t) => `<option value="${t.id}" ${ui.tierId === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
            </select>
            <select id="lt-theme" title="Tema">
              ${THEMES.map((t) => `<option value="${t.id}" ${ui.theme === t.id ? "selected" : ""}>${hub.esc(t.label)}</option>`).join("")}
            </select>
            <select id="lt-rar" title="Raridade">
              <option value="auto" ${ui.rarityFilter === "auto" ? "selected" : ""}>Raridade: Automática</option>
              ${["Comum", "Incomum", "Raro", "Muito Raro", "Lendário"].map((r) => `<option value="${r}" ${ui.rarityFilter === r ? "selected" : ""}>Forçar: ${r}</option>`).join("")}
            </select>
            <select id="lt-orb-cat" title="Define o sorteio de Orbes">
              <option value="auto" ${ui.orbCatFilter === "auto" ? "selected" : ""}>Orbe: Automático</option>
              ${orbCats.map((cid) => {
                const cm = orbCatMeta[cid] || { icon: "", label: cid, d12: 0 };
                const tag = cm.d12 ? `${cm.d12}. ` : "";
                return `<option value="${cid}" ${ui.orbCatFilter === cid ? "selected" : ""}>${tag}${hub.esc(cm.short || cm.label)}</option>`;
              }).join("")}
            </select>
          </div>

          <div class="la-gm-filter-toggles is-grid">
            <label class="check-pill" for="lt-c-coins"><input type="checkbox" id="lt-c-coins" ${ui.incCoins ? "checked" : ""}><span>Moedas</span></label>
            <label class="check-pill" for="lt-c-gems"><input type="checkbox" id="lt-c-gems" ${ui.incGemsArt ? "checked" : ""}><span>Gemas &amp; Arte</span></label>
            <label class="check-pill" for="lt-c-mag"><input type="checkbox" id="lt-c-mag" ${ui.incMagic ? "checked" : ""}><span>Mágicos &amp; Poções</span></label>
            <label class="check-pill" for="lt-c-orb"><input type="checkbox" id="lt-c-orb" ${ui.incOrbs ? "checked" : ""}><span>Orbes</span></label>
            <label class="check-pill" for="lt-c-herb"><input type="checkbox" id="lt-c-herb" ${ui.incHerbs ? "checked" : ""}><span>Ramos</span></label>
            <label class="check-pill" for="lt-c-mat"><input type="checkbox" id="lt-c-mat" ${ui.incMaterials ? "checked" : ""}><span>Materiais</span></label>
            <label class="check-pill" for="lt-c-ven"><input type="checkbox" id="lt-c-ven" ${ui.incPoisons ? "checked" : ""}><span>Venenos</span></label>
            <label class="check-pill" for="lt-c-drk"><input type="checkbox" id="lt-c-drk" ${ui.incDrinks ? "checked" : ""}><span>Bebidas</span></label>
            <label class="check-pill" for="lt-c-rec"><input type="checkbox" id="lt-c-rec" ${ui.incRecipes ? "checked" : ""}><span>Fórmulas</span></label>
            <label class="check-pill" for="lt-c-trinket"><input type="checkbox" id="lt-c-trinket" ${ui.incTrinkets ? "checked" : ""}><span>Bugigangas</span></label>
            <label class="check-pill" for="lt-c-book"><input type="checkbox" id="lt-c-book" ${ui.incBooks ? "checked" : ""}><span>Livros</span></label>
          </div>
        </div>
      </div>

      ${pkg ? `
        <div id="lt-result-panel" class="gm-stat-panel">
          <div class="box-header no-glossary" style="margin-bottom:0.45rem; align-items:center;">
            <div style="display:flex; align-items:center; gap:0.55rem; min-width:0; flex:1;">
              ${renderLootEmblem(pkg)}
              <div style="min-width:0; flex:1;">
                <h3>${hub.esc(pkg.title)}</h3>
                <div class="muted-note" style="font-size:0.76rem;">Edite moedas, desmarque, adicione, envie à Loja ou rerrole qualquer item antes de entregar • ${pkg.seed ? `Semente ${hub.esc(pkg.seed)} • ` : ""}Atualizado às ${pkg.createdAt}</div>
              </div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-lt-copy" class="btn btn-ink btn-sm" title="Copiar texto pronto para o chat do grupo">Copiar</button>
              <label class="check-pill" for="lt-zero-sp">
                <input type="checkbox" id="lt-zero-sp" ${ui.zeroSpoilerMagic ? "checked" : ""}>
                <span>Mágicos Zero-Spoiler</span>
              </label>
            </div>
          </div>

          <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
            <div class="box-header" style="margin-bottom:0.3rem;">
              <span class="mini-label">Moedas no Espólio (editáveis)</span>
              ${nar ? `<button type="button" class="la-nar-lock-btn ${coinsLocked ? "is-locked" : ""}" data-la-lock="coins">${nar.icon(coinsLocked ? "lock" : "unlock", 12)} <span>${coinsLocked ? "Moedas Travadas" : "Travar Moedas"}</span></button>` : ""}
            </div>
            <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));">
              ${["pl", "po", "pe", "pp", "pc"].map((u) => `
                <label for="lt-coin-${u}">${u.toUpperCase()}
                  <input type="number" id="lt-coin-${u}" data-lt-coin="${u}" min="0" value="${Number(pkg.coins[u]) || 0}">
                </label>`).join("")}
            </div>
          </div>

          <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
            <div class="inline-controls wrap">
              <span class="mini-label">Itens no Espólio (${pkg.entries.filter((e) => e.included).length}/${pkg.entries.length} marcados)</span>
              ${nar ? `
                <button type="button" class="la-nar-lock-btn ${itemsLocked ? "is-locked" : ""}" data-la-lock="items">${nar.icon(itemsLocked ? "lock" : "unlock", 12)} <span>${itemsLocked ? "Tesouros Travados" : "Travar Tesouros"}</span></button>
                <button type="button" class="la-nar-lock-btn ${extrasLocked ? "is-locked" : ""}" data-la-lock="extras">${nar.icon(extrasLocked ? "lock" : "unlock", 12)} <span>${extrasLocked ? "Extras Travados" : "Travar Bugigangas/Livros"}</span></button>` : ""}
            </div>
            <div class="inline-controls wrap">
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="magic">+ Mágico</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="potion">+ Poção</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="orb">+ Orbe</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="gem_art">+ Gema/Arte</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="material">+ Material</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="poison_dose">+ Veneno</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="drink">+ Bebida</button>
              <button type="button" class="btn btn-ink btn-sm" data-lt-add="recipe">+ Fórmula</button>
              <button type="button" class="btn btn-gold btn-sm" data-lt-add="trinket">+ Bugiganga</button>
              <button type="button" class="btn btn-steel btn-sm" data-lt-add="book">+ Livro/Grimório</button>
            </div>
          </div>

          ${pkg.entries.length ? `
            <div id="lt-entries-list" style="display:flex; flex-direction:column; gap:0.35rem; margin-bottom:0.6rem;">
              ${pkg.entries.map((e, idx) => `
                <div class="vault-item" style="margin:0; opacity:${e.included ? "1" : "0.52"}; border-color:${e.included ? "var(--border-strong)" : "var(--border)"};">
                  <label style="display:flex; align-items:flex-start; gap:0.45rem; flex:1; cursor:pointer; min-width:0;">
                    <input type="checkbox" data-lt-inc="${idx}" ${e.included ? "checked" : ""} style="margin-top:0.25rem;">
                    ${renderEntryThumb(e)}
                    <div style="min-width:0; flex:1;">
                      <strong>${hub.esc(e.name)}</strong>
                      <span class="badge ${e.badgeCls} no-glossary" style="margin-left:0.25rem;">${hub.esc(e.badge)}</span>
                      <div class="muted-note" style="font-size:0.75rem;">${hub.esc(e.subtitle)}</div>
                      ${e.desc ? `<div style="font-size:0.75rem; margin-top:0.12rem; opacity:0.88;">${hub.esc(e.desc.slice(0, 175))}${e.desc.length > 175 ? "…" : ""}</div>` : ""}
                      ${e.gmNote ? `<div class="muted-note no-glossary" style="font-size:0.73rem; color:var(--wax-dark); margin-top:0.14rem;"><strong>Nota do Mestre:</strong> ${hub.esc(e.gmNote)}</div>` : ""}
                      ${e.isMagic && ui.zeroSpoilerMagic ? `<div class="muted-note no-glossary" style="font-size:0.73rem; color:var(--arcane);">Jogador verá: <em>${hub.esc(e.unidentifiedName)}</em></div>` : ""}
                    </div>
                  </label>
                  <div class="inline-controls no-glossary">
                    ${e.formulaDomain && e.formulaId ? `<button type="button" class="btn btn-arcane btn-sm" data-lt-qr-formula="${idx}" title="Emitir QR de Desbloqueio desta Fórmula">QR</button>` : ""}
                    <button type="button" class="btn btn-steel btn-sm" data-lt-to-shop="${idx}" title="Enviar este item ao estoque da Loja ativa">Loja</button>
                    <input type="number" data-lt-qty="${idx}" min="1" max="99" value="${e.qty}" style="width:56px;" title="Quantidade">
                    <button type="button" class="btn btn-ink btn-sm" data-lt-reroll="${idx}" title="Rerrolar este item">Rerrolar</button>
                    <button type="button" class="btn btn-wax btn-sm" data-lt-del="${idx}" title="Remover item">✕</button>
                  </div>
                </div>`).join("")}
            </div>` : `<div class="muted-note no-glossary" style="margin-bottom:0.55rem;">Nenhum item sorteado além das moedas. Use os botões <strong>+</strong> acima para acrescentar itens.</div>`}

          <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; padding-top:0.45rem; border-top:1px dashed var(--border);">
            <button type="button" id="btn-lt-qr" class="btn btn-arcane btn-sm">Emitir QR de Loot</button>
            ${prof ? `<button type="button" id="btn-lt-deliver" class="btn btn-gold btn-sm">Entregar a ${hub.esc(prof.character.name)}</button>` : ""}
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--gold); text-align:center; padding:1rem;">
          <p class="muted-note" style="margin:0;">Configure o patamar de ND e os tipos de recompensa acima e clique em <strong>Gerar Novo Loot</strong> — ou envie itens direto de <strong>Encontros</strong>, <strong>Bugigangas</strong>, <strong>Livros</strong>, <strong>Extração</strong> ou <strong>Compêndio</strong>.</p>
        </div>`}
    `;

    container.querySelectorAll("[data-lt-scale]").forEach((b) => { b.onclick = () => { ui.scale = b.dataset.ltScale; hub.playSfx("click"); rootRender(); }; });
    container.querySelector("#lt-tier").onchange = (e) => { ui.tierId = e.target.value; rootRender(); };
    container.querySelector("#lt-theme").onchange = (e) => { ui.theme = e.target.value; rootRender(); };
    container.querySelector("#lt-rar").onchange = (e) => { ui.rarityFilter = e.target.value; rootRender(); };
    container.querySelector("#lt-orb-cat").onchange = (e) => { ui.orbCatFilter = e.target.value; rootRender(); };

    const bindChk = (id, key) => { const el = container.querySelector(id); if (el) el.onchange = (e) => { ui[key] = e.target.checked; }; };
    bindChk("#lt-c-coins",   "incCoins");
    bindChk("#lt-c-gems",    "incGemsArt");
    bindChk("#lt-c-mag",     "incMagic");
    bindChk("#lt-c-orb",     "incOrbs");
    bindChk("#lt-c-herb",    "incHerbs");
    bindChk("#lt-c-mat",     "incMaterials");
    bindChk("#lt-c-ven",     "incPoisons");
    bindChk("#lt-c-drk",     "incDrinks");
    bindChk("#lt-c-rec",     "incRecipes");
    bindChk("#lt-c-trinket", "incTrinkets");
    bindChk("#lt-c-book",    "incBooks");

    const runLootGeneration = (opts) => {
      ui.currentLoot = generateLootPackage(hub, opts || {});
      const coinTxt = formatCoinsSummary(ui.currentLoot.coins);
      recordInDice({
        label: ui.currentLoot.title,
        source: "Gerador de Loot",
        expression: `${ui.scale === "hoard" ? "Covil" : "Individual"}${ui.currentLoot.seed ? ` (${ui.currentLoot.seed})` : ""}`,
        total: `${ui.currentLoot.entries.length} item(ns)`,
        breakdown: [coinTxt, ui.currentLoot.entries.map((e) => `${e.qty > 1 ? `${e.qty}× ` : ""}${e.name}`).join(", ")].filter(Boolean).join(" • ") || "Sem itens"
      });
      hub.playSfx("coin");
      rootRender();
    };

    container.querySelector("#btn-lt-generate").onclick = () => runLootGeneration({ keepLocked: false });

    const bRerollUnl = container.querySelector("#btn-lt-reroll-unlocked");
    if (bRerollUnl) bRerollUnl.onclick = () => runLootGeneration({ keepLocked: true });

    const bUnlockAll = container.querySelector("#btn-lt-unlock-all");
    if (bUnlockAll && locker) {
      bUnlockAll.onclick = () => { locker.clear(); hub.playSfx("click"); rootRender(); };
    }

    const bSeedApply = container.querySelector("#btn-lt-seed-apply");
    const inpSeed = container.querySelector("#lt-seed-input");
    if (bSeedApply && inpSeed) {
      bSeedApply.onclick = () => {
        const raw = inpSeed.value.trim();
        if (!raw) return;
        runLootGeneration({ seed: raw, keepLocked: false });
      };
    }

    if (nar && locker) {
      nar.bindLockButtons(container, locker, () => {
        hub.playSfx("click");
        rootRender();
      });
    }

    if (pkg) {
      const bCopy = container.querySelector("#btn-lt-copy");
      if (bCopy) bCopy.onclick = () => copyLootSummary(pkg, hub);

      const zChk = container.querySelector("#lt-zero-sp");
      if (zChk) zChk.onchange = (e) => { ui.zeroSpoilerMagic = e.target.checked; rootRender(); };

      container.querySelectorAll("[data-lt-coin]").forEach((inp) => {
        inp.onchange = () => { pkg.coins[inp.dataset.ltCoin] = Math.max(0, parseInt(inp.value, 10) || 0); };
      });
      container.querySelectorAll("[data-lt-inc]").forEach((chk) => {
        chk.onchange = () => { pkg.entries[parseInt(chk.dataset.ltInc, 10)].included = chk.checked; rootRender(); };
      });
      container.querySelectorAll("[data-lt-qty]").forEach((inp) => {
        inp.onchange = () => { pkg.entries[parseInt(inp.dataset.ltQty, 10)].qty = Math.max(1, parseInt(inp.value, 10) || 1); };
      });
      container.querySelectorAll("[data-lt-to-shop]").forEach((b) => {
        b.onclick = () => {
          const entry = pkg.entries[parseInt(b.dataset.ltToShop, 10)];
          if (entry) sendLootEntryToShop(entry, hub);
        };
      });
      container.querySelectorAll("[data-lt-qr-formula]").forEach((b) => {
        b.onclick = () => {
          const entry = pkg.entries[parseInt(b.dataset.ltQrFormula, 10)];
          const qr = getQr();
          if (!entry || !qr || typeof qr.buildFormulaPacket !== "function") {
            hub.toast("⚠️ Motor QR de fórmulas indisponível.");
            return;
          }
          const rawCode = qr.buildFormulaPacket(entry.formulaDomain, entry.formulaId, entry.name);
          qr.showQrModal({
            type: "UNLK",
            rawCode,
            title: `📜 QR Fórmula: ${entry.name}`,
            subtitle: "Ao escanear, o jogador desbloqueia imediatamente esta receita na bancada correspondente."
          });
        };
      });
      container.querySelectorAll("[data-lt-reroll]").forEach((b) => {
        b.onclick = () => {
          const i = parseInt(b.dataset.ltReroll, 10);
          const cur = pkg.entries[i];
          if (!cur) return;
          const next = genSingleEntry(cur.kind === "custom" ? "magic" : cur.kind, getTierMeta(pkg.tierId), hub);
          if (next) {
            pkg.entries[i] = next;
            recordInDice({
              label: `Rerrolagem de Loot (${cur.kind})`,
              source: "Gerador de Loot",
              expression: "Tabela",
              total: next.name,
              breakdown: next.subtitle || ""
            });
          }
          hub.playSfx("dice");
          rootRender();
        };
      });
      container.querySelectorAll("[data-lt-del]").forEach((b) => {
        b.onclick = () => { pkg.entries.splice(parseInt(b.dataset.ltDel, 10), 1); hub.playSfx("click"); rootRender(); };
      });
      container.querySelectorAll("[data-lt-add]").forEach((b) => {
        b.onclick = () => {
          const added = genSingleEntry(b.dataset.ltAdd, getTierMeta(pkg.tierId), hub);
          if (added) { pkg.entries.push(added); hub.playSfx("unlock"); rootRender(); }
        };
      });

      const bQr = container.querySelector("#btn-lt-qr");
      if (bQr) {
        bQr.onclick = () => {
          const built = buildFinalBundleFromCurrent(pkg, ui.zeroSpoilerMagic);
          if (!built.coins && !built.itemsForQr.length) { hub.playSfx("jam"); hub.toast("⚠️ Nada marcado para emitir QR."); return; }
          hub.emitLootQr({ coins: built.coins, items: built.itemsForQr, note: pkg.title });
        };
      }
      const bDeliv = container.querySelector("#btn-lt-deliver");
      if (bDeliv) bDeliv.onclick = () => deliverEditedLootToHero(pkg, prof, hub);

      const entriesListEl = container.querySelector("#lt-entries-list");
      if (entriesListEl) enhanceScope(entriesListEl, hub);
    }
  }

  const API = {
    VERSION: "8.3.0",
    ND_TIERS,
    generateLootPackage,
    generateForContext,
    appendEntriesToCurrent,
    rollQuickLootForDungeon,
    render
  };

  global.LIVRO_ALMA_GEN_LOOT = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("loot", API);
  }
})(window);
