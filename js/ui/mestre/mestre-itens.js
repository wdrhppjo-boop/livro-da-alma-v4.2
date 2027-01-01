/* ============================================================================
   LIVRO DA ALMA v7.3 — LOTE 8, ENTREGA 8.3: COMPÊNDIO UNIVERSAL DE ITENS (#40)
   (ARTE SEMÂNTICA 256×256 + EDITOR HOMEBREW COM PREVIEW EM TEMPO REAL)
   Arquivo: js/ui/mestre/mestre-itens.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_ITENS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/mestre/mestre-geradores.js (LIVRO_ALMA_MESTRE_GERADORES — Ponte Cruzada)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART v7.3 — Arte Semântica 256×256)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/qr-engine.js (LIVRO_ALMA_QR — Fórmulas & Itens LA4)
     - data/itens-magicos/registro-itens-magicos.js (LIVRO_ALMA_REGISTRO_ITENS_MAGICOS)
   Novidades v7.3 (Lote 8):
     - Envio completo de `desc`, `enName`, `surfaceDesc` e `cursed` ao motor
       semântico `LIVRO_ALMA_ART` para artes únicas fiéis ao texto de cada item
     - Editor Homebrew com pré-visualização em tempo real e controles opcionais
       de Silhueta (`artSprite`), Motivo (`artMotif`), Efeito (`artEffect`) e Cor (`artColor`)
     - Preservação dos overrides visuais em Backup JSON, Inventário, Loot e QR
   ============================================================================ */

(function (global) {
  "use strict";

  const PROGRESSIVE_BATCH = 60;
  const FAVORITES_STORAGE_KEY = "livro_alma_v6_master_items_favs";
  const HOMEBREW_STORAGE_KEY = "livro_alma_v7_homebrew_magic_items";

  const CATEGORIES = {
    all:         { id: "all",         label: "Todas Categorias",          icon: "📦" },
    magico:      { id: "magico",      label: "Itens Mágicos & Poções",    icon: "✨" },
    orbe:        { id: "orbe",        label: "Orbes de Essência",         icon: "🔮" },
    arma:        { id: "arma",        label: "Armas & Fogo",              icon: "⚔️" },
    defesa:      { id: "defesa",      label: "Armaduras, Esc. & Focos",   icon: "🛡️" },
    roupa:       { id: "roupa",       label: "Roupas & Vestes",           icon: "🧥" },
    ferramenta:  { id: "ferramenta",  label: "Ferram. & Instrumentos",    icon: "🛠️" },
    material:    { id: "material",    label: "Materiais",                 icon: "💎" },
    modificacao: { id: "modificacao", label: "Modificações",              icon: "⚙️" },
    veneno:      { id: "veneno",      label: "Venenos & Ingredientes",    icon: "☠️" },
    herbalismo:  { id: "herbalismo",  label: "Herbalismo & Ramos",        icon: "🌿" },
    cervejeiro:  { id: "cervejeiro",  label: "Cervejeiro & Bebidas",      icon: "🍺" },
    bomba:       { id: "bomba",       label: "Bombas, Pólvoras & Mun.",   icon: "💣" },
    aventura:    { id: "aventura",    label: "Aventura, Pacotes & Serv.", icon: "🎒" },
    tesouro:     { id: "tesouro",     label: "Gemas, Arte & Mercad.",     icon: "👑" }
  };

  const CATEGORY_ORDER = [
    "magico", "orbe", "tesouro",
    "arma", "defesa", "ferramenta", "material", "modificacao",
    "roupa", "herbalismo", "veneno", "cervejeiro", "bomba", "aventura"
  ];

  const HB_ITEM_TYPES = [
    "Item Maravilhoso", "Arma", "Armadura", "Escudo", "Anel",
    "Bastão", "Cajado", "Varinha", "Foco", "Vestimenta",
    "Poção", "Elixir", "Bálsamo", "Óleo", "Pergaminho", "Munição"
  ];

  const HB_RARITIES = ["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"];

  const HB_THEMES = [
    { id: "arcana",     label: "🔮 Arcana" },
    { id: "armaments",  label: "⚔️ Armamentos" },
    { id: "implements", label: "🧪 Implementos" },
    { id: "relics",     label: "👑 Relíquias" }
  ];

  const HB_SHOPS = [
    { id: "arcano",    label: "Empório Arcano" },
    { id: "negro",     label: "Mercado Negro" },
    { id: "boticario", label: "Boticário" },
    { id: "ferreiro",  label: "Ferreiro" },
    { id: "armeiro",   label: "Armeiro" },
    { id: "geral",     label: "Mercado Geral" }
  ];

  const ui = {
    query: "",
    category: "all",
    rarity: "all",
    source: "all",
    orbCategory: "all", // "all" | "enchantable" | "ineligible" | "universal" | "orb_*"
    favoritesOnly: false,
    attunementOnly: false,
    craftableOnly: false,
    homebrewOnly: false,
    selectedId: null,
    limit: 120
  };

  let activeListRenderer = null;
  let favoritesCache = null;
  let homebrewCache = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, ARTE SEMÂNTICA 256×256, FAVORITOS & GLOSSÁRIO VIVO
     -------------------------------------------------------------------------- */
  function getSearch()     { return global.LIVRO_ALMA_SEARCH || null; }
  function getArt()        { return global.LIVRO_ALMA_ART || null; }
  function getGlossary()   { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getEconomy()    { return global.LIVRO_ALMA_ECONOMY || null; }
  function getGeradores()  { return global.LIVRO_ALMA_MESTRE_GERADORES || null; }
  function getMagicReg()   { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || global.GRIMORIO_DMG_ITENS || null; }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function buildArtDescriptor(it) {
    if (!it) return null;
    const raw = it.raw || {};
    if (it.raw && (it.weaponId || it.armorId || it.shieldId || it.focusId)) {
      return Object.assign({}, it.raw, {
        desc: it.desc || it.raw.desc || "",
        enName: it.enName || it.raw.enName || ""
      });
    }
    return {
      id: it.id || it.uid || "",
      magicItemId: it.isMagicItem ? it.id : undefined,
      name: it.name,
      enName: it.enName || "",
      desc: it.desc || raw.effect || raw.desc || "",
      surfaceDesc: it.surfaceDesc || raw.surfaceDesc || "",
      category: it.invCategory || it.category || "quest",
      subType: it.orbTier ? "essence_orb" : (it.isMaterial ? "raw_material" : (it.isPoison ? "poison_dose" : (it.isAlcoholicDrink ? "alcoholic_drink" : (it.subTypeInv || it.subType || "")))),
      rarity: it.rarity || "Comum",
      isMagic: Boolean(it.isMagicItem),
      cursed: Boolean(it.cursed || raw.cursed),
      materialId: it.materialId || null,
      toolId: it.toolId || null,
      instrumentId: it.instrumentId || null,
      drinkId: it.drinkId || null,
      poisonId: it.poisonId || null,
      orbTier: it.orbTier || null,
      orbCategory: it.orbCategory || null,
      artSprite: it.artSprite || raw.artSprite || "auto",
      artMotif: it.artMotif || raw.artMotif || "auto",
      artEffect: it.artEffect || raw.artEffect || "auto",
      artColor: it.artColor || raw.artColor || ""
    };
  }

  function renderItemThumb(it, sizePx) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !it) return "";
    const desc = buildArtDescriptor(it);
    return art.renderThumbHtml(desc, { size: sizePx || 36, def: it.raw || null });
  }

  function getOrbCatMeta(catId) {
    const econ = getEconomy();
    if (catId && econ && econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[catId]) return econ.ORB_CATEGORIES[catId];
    const reg = getMagicReg();
    if (catId && reg && reg.ESSENCE_ORB_CATEGORIES && reg.ESSENCE_ORB_CATEGORIES[catId]) return reg.ESSENCE_ORB_CATEGORIES[catId];
    return null;
  }

  function loadFavoritesSet() {
    if (favoritesCache instanceof Set) return favoritesCache;
    try {
      const raw = global.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          favoritesCache = new Set(arr.filter((x) => typeof x === "string" && x));
          return favoritesCache;
        }
      }
    } catch (_) {}
    favoritesCache = new Set();
    return favoritesCache;
  }

  function saveFavoritesSet() {
    try {
      global.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(loadFavoritesSet())));
    } catch (_) {}
  }

  function isFavoriteItem(uid) {
    return Boolean(uid && loadFavoritesSet().has(uid));
  }

  function toggleFavoriteItem(uid) {
    if (!uid) return false;
    const set = loadFavoritesSet();
    let added = false;
    if (set.has(uid)) {
      set.delete(uid);
    } else {
      set.add(uid);
      added = true;
    }
    saveFavoritesSet();
    return added;
  }

  /* --------------------------------------------------------------------------
     2. ARMAZENAMENTO & SINCRONIZAÇÃO DE ITENS MÁGICOS HOMEBREW (COM ARTE v7.3)
     -------------------------------------------------------------------------- */
  function normalizeHomebrewItem(raw) {
    if (!raw || !raw.name) return null;
    const id = String(raw.id || `hb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`)
      .replace(/[^a-zA-Z0-9_-]/g, "_");
    const itemType = HB_ITEM_TYPES.includes(raw.itemType) ? raw.itemType : (String(raw.itemType || "Item Maravilhoso"));
    const rarity = HB_RARITIES.includes(raw.rarity) ? raw.rarity : "Incomum";
    const valuePo = Math.max(0, Number(raw.valuePo) || 0);
    const isConsumable = Boolean(raw.isConsumable || ["Poção", "Elixir", "Bálsamo", "Óleo", "Pergaminho", "Munição"].includes(itemType));
    const themes = Array.isArray(raw.themes) && raw.themes.length ? raw.themes.slice() : ["implements"];
    const shopTypes = Array.isArray(raw.shopTypes) && raw.shopTypes.length ? raw.shopTypes.slice() : ["arcano", "negro"];
    const explicitOrb = raw.orbCategory && raw.orbCategory !== "auto" ? String(raw.orbCategory).trim() : "";

    const artSprite = String(raw.artSprite || "auto").trim() || "auto";
    const artMotif = String(raw.artMotif || "auto").trim() || "auto";
    const artEffect = String(raw.artEffect || "auto").trim() || "auto";
    const rawCol = String(raw.artColor || "").trim();
    const artColor = /^#[0-9a-f]{3,6}$/i.test(rawCol) ? rawCol : "";

    return {
      id,
      name: String(raw.name).trim(),
      enName: String(raw.enName || "").trim(),
      itemType,
      rarity,
      source: "Homebrew (Mestre)",
      packId: "homebrew_mestre",
      priority: 3,
      isHomebrew: true,
      attunement: Boolean(raw.attunement),
      attunementNote: raw.attunement ? String(raw.attunementNote || "Requer Sintonização").trim() : "",
      cursed: Boolean(raw.cursed),
      isConsumable,
      orbCategory: (!isConsumable && rarity !== "Artefato" && explicitOrb) ? explicitOrb : undefined,
      valuePo,
      priceFixed: valuePo > 0,
      weightKg: Math.max(0, Number(raw.weightKg) || 0.5),
      unidentifiedName: String(raw.unidentifiedName || `${itemType} Misterioso`).trim(),
      surfaceDesc: String(raw.surfaceDesc || "Objeto de manufatura incomum que emana uma sutil aura mágica.").trim(),
      effect: String(raw.effect || raw.desc || "").trim(),
      themes,
      shopTypes,
      artSprite,
      artMotif,
      artEffect,
      artColor,
      updatedAt: raw.updatedAt || new Date().toISOString()
    };
  }

  function loadHomebrewItems() {
    if (Array.isArray(homebrewCache)) return homebrewCache;
    try {
      const raw = global.localStorage.getItem(HOMEBREW_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          homebrewCache = arr.map(normalizeHomebrewItem).filter(Boolean);
          return homebrewCache;
        }
      }
    } catch (_) {}
    homebrewCache = [];
    return homebrewCache;
  }

  function saveHomebrewStorage() {
    try {
      global.localStorage.setItem(HOMEBREW_STORAGE_KEY, JSON.stringify(loadHomebrewItems()));
    } catch (_) {}
  }

  function syncHomebrewWithRegistry() {
    const reg = getMagicReg();
    if (!reg) return;
    const list = loadHomebrewItems();

    if (Array.isArray(reg.LIST)) {
      for (let i = reg.LIST.length - 1; i >= 0; i--) {
        const it = reg.LIST[i];
        if (it && (it.isHomebrew || it.packId === "homebrew_mestre")) {
          if (reg.BY_ID && it.id) delete reg.BY_ID[it.id];
          reg.LIST.splice(i, 1);
        }
      }
    }

    if (list.length && typeof reg.registerMagicItems === "function") {
      reg.registerMagicItems(list, {
        packId: "homebrew_mestre",
        label: "Itens Mágicos Homebrew do Mestre",
        source: "Homebrew (Mestre)",
        priority: 3
      });
    } else if (list.length && Array.isArray(reg.LIST)) {
      list.forEach((it) => {
        reg.LIST.push(it);
        if (reg.BY_ID) reg.BY_ID[it.id] = it;
      });
    }
  }

  function upsertHomebrewItem(rawData) {
    const item = normalizeHomebrewItem(rawData);
    if (!item || !item.name || !item.effect) {
      return { ok: false, reason: "Informe ao menos o Nome e o Efeito Mecânico do item." };
    }
    const list = loadHomebrewItems();
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx >= 0) list[idx] = item;
    else list.unshift(item);

    saveHomebrewStorage();
    syncHomebrewWithRegistry();

    const art = getArt();
    if (art && typeof art.clearCache === "function") art.clearCache();

    const st = global.LIVRO_ALMA_STORE;
    if (st && typeof st.emit === "function") st.emit("mestre:homebrew-items-changed", { item, action: idx >= 0 ? "edit" : "create" });
    return { ok: true, item, isEdit: idx >= 0 };
  }

  function deleteHomebrewItem(itemId) {
    const list = loadHomebrewItems();
    const before = list.length;
    homebrewCache = list.filter((x) => x.id !== itemId);
    if (homebrewCache.length === before) return false;
    saveHomebrewStorage();
    syncHomebrewWithRegistry();
    const st = global.LIVRO_ALMA_STORE;
    if (st && typeof st.emit === "function") st.emit("mestre:homebrew-items-changed", { itemId, action: "delete" });
    return true;
  }

  function exportHomebrewJson() {
    const payload = {
      schema: "livro-da-alma-homebrew-magic-items-v7",
      exportedAt: new Date().toISOString(),
      count: loadHomebrewItems().length,
      items: loadHomebrewItems()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = global.document.createElement("a");
    a.href = url;
    a.download = `livro-da-alma-itens-homebrew-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importHomebrewJsonText(jsonStr) {
    const parsed = JSON.parse(String(jsonStr || ""));
    const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed && parsed.items) ? parsed.items : []);
    if (!incoming.length) return { ok: false, reason: "Nenhum item encontrado no arquivo JSON." };

    let imported = 0;
    const list = loadHomebrewItems();
    incoming.forEach((raw) => {
      const normIt = normalizeHomebrewItem(raw);
      if (!normIt || !normIt.effect) return;
      const idx = list.findIndex((x) => x.id === normIt.id);
      if (idx >= 0) list[idx] = normIt;
      else list.unshift(normIt);
      imported++;
    });

    if (!imported) return { ok: false, reason: "Os registros do arquivo não continham nome e efeito válidos." };
    saveHomebrewStorage();
    syncHomebrewWithRegistry();
    return { ok: true, imported };
  }

  syncHomebrewWithRegistry();

  function tierToRarity(tier) {
    const t = String(tier || "C").toUpperCase();
    if (t === "D" || t === "C") return "Comum";
    if (t === "B") return "Incomum";
    if (t === "A") return "Raro";
    if (t === "S") return "Muito Raro";
    return "Lendário";
  }

  function applyFocus(opts) {
    if (!opts) return;
    ui.query = opts.query || "";
    ui.rarity = "all";
    ui.source = "all";
    ui.orbCategory = "all";
    ui.favoritesOnly = false;
    ui.attunementOnly = false;
    ui.craftableOnly = false;
    ui.homebrewOnly = false;
    if (opts.category && CATEGORIES[opts.category]) {
      ui.category = opts.category;
    } else {
      ui.category = "all";
    }
    if (opts.itemUid) {
      ui.selectedId = opts.itemUid;
    } else if (opts.itemId) {
      const all = getUniversalCatalog();
      const hit = all.find((x) => x.uid === opts.itemId || x.id === opts.itemId);
      if (hit) ui.selectedId = hit.uid;
    }
  }

  /* --------------------------------------------------------------------------
     3. INDEXADOR UNIVERSAL DINÂMICO (800+ MÁGICOS & 65 ORBES CANÔNICOS 12+1)
     -------------------------------------------------------------------------- */
  function getUniversalCatalog() {
    const out = [];
    const seen = new Set();
    const push = (entry) => {
      if (!entry || !entry.uid || !entry.name || seen.has(entry.uid)) return;
      seen.add(entry.uid);
      out.push(entry);
    };

    const hub = global.LIVRO_ALMA_MESTRE_HUB || null;
    const econ = getEconomy();
    const regApi = getMagicReg();

    // 1. Itens Mágicos Unificados (DMG 2024 + 90 Poções/Bálsamos + 16 Lotes Trevas/Arkanum + Homebrew)
    const regList = regApi
      ? (typeof regApi.getAll === "function" ? regApi.getAll() : (Array.isArray(regApi.LIST) ? regApi.LIST : (Array.isArray(regApi.ITEMS) ? regApi.ITEMS : [])))
      : [];
    const hbList = loadHomebrewItems();
    const combinedMagic = hbList.concat(regList);

    combinedMagic.forEach((it) => {
      if (!it || !(it.name || it.nome)) return;
      const rar = it.rarity || it.raridade || "Incomum";
      const isCons = Boolean(it.isConsumable || ["Poção", "Elixir", "Bálsamo", "Óleo", "Pergaminho", "Munição"].includes(it.itemType));
      const rangeText = hub ? hub.getRarityPriceRange(rar, isCons) : rar;
      const hasFixedPrice = Boolean(it.priceFixed) || (Number(it.valuePo) > 0 && (it.packId === "pocoes_expandidas_v7" || it.isHomebrew));
      const isHb = Boolean(it.isHomebrew || it.packId === "homebrew_mestre");
      const uidPrefix = isHb ? "hb" : "dmg";

      let orbCatId = it.orbCategory || null;
      let enchantableWithOrb = it.enchantableWithOrb != null ? Boolean(it.enchantableWithOrb) : (!isCons && rar !== "Artefato");
      if (regApi && typeof regApi.resolveEssenceOrbCategory === "function") {
        const resOrb = regApi.resolveEssenceOrbCategory(it);
        enchantableWithOrb = Boolean(resOrb && resOrb.eligible);
        orbCatId = enchantableWithOrb ? resOrb.categoryId : null;
      }
      const orbMeta = orbCatId ? getOrbCatMeta(orbCatId) : null;

      const details = [];
      if (enchantableWithOrb && orbMeta) {
        details.push(`🔮 Orbe de Essência compatível: ${orbMeta.icon} ${orbMeta.label} (${rar}) ou 🌟 Universal`);
      } else if (isCons) {
        details.push("🚫 Consumível: não pode ser encantado com Orbes de Essência (use Bancadas, Lojas ou Loot).");
      } else if (rar === "Artefato") {
        details.push("👑 Artefato Único: não pode ser criado via Orbes de Essência.");
      }

      if (it.craftable) {
        const bName = it.benchId === "alquimia" ? "Alquimia" : (it.benchId === "herbalismo" ? "Herbalismo" : it.benchId);
        const econ = global.LIVRO_ALMA_ECONOMY;
        const costLbl = it.craftCostPo ? (econ && typeof econ.formatPo === "function" ? econ.formatPo(it.craftCostPo) : `${it.craftCostPo} po`) : "";
        details.push(`🛠️ Produzível na Bancada de ${bName} (CD ${it.craftDC || 12} • ${it.craftTime || "1 hora"}${costLbl ? ` • Reagentes: ${costLbl}` : ""})`);
        if (it.requiresFormulaScroll) details.push("📜 Fórmula Rara Zero-Spoiler: exige Amostra Física ou Pergaminho QR do Mestre.");
      }
      if (Array.isArray(it.treatsConditions) && it.treatsConditions.length) {
        details.push(`🩺 Condições tratadas: ${it.treatsConditions.join(", ")}`);
      }

      push({
        uid: `${uidPrefix}:${it.id || norm(it.name || it.nome)}`,
        id: it.id,
        name: it.name || it.nome,
        enName: it.enName || "",
        category: "magico",
        subType: it.itemType || "Item Mágico",
        rarity: rar,
        source: (it.source && !/DMG|PHB|2024|5\.5e/i.test(it.source)) ? it.source : (isHb ? "Criação do Mestre" : "Tesouros"),
        priceMode: hasFixedPrice ? "fixed" : "range",
        priceLabel: rangeText,
        valuePo: Number(it.valuePo) || 0,
        weightKg: Number(it.weightKg) || 0.5,
        attunement: Boolean(it.attunement),
        attunementNote: it.attunementNote || (it.attunement ? "Requer Sintonização" : ""),
        cursed: Boolean(it.cursed),
        desc: it.effect || it.desc || "",
        details,
        unidentifiedName: it.unidentifiedName || "",
        surfaceDesc: it.surfaceDesc || "",
        themes: it.themes || ["implements"],
        shopTypes: Array.isArray(it.shopTypes) && it.shopTypes.length ? it.shopTypes : ["arcano", "negro"],
        isMagicItem: true,
        isHomebrew: isHb,
        isConsumable: isCons,
        enchantableWithOrb,
        orbCategory: orbCatId,
        artSprite: it.artSprite || "auto",
        artMotif: it.artMotif || "auto",
        artEffect: it.artEffect || "auto",
        artColor: it.artColor || "",
        craftable: Boolean(it.craftable),
        benchId: it.benchId || null,
        formulaDomain: it.craftable ? "pocoes" : null,
        formulaId: it.craftable ? it.id : null,
        invCategory: isCons ? "consumable" : "quest",
        raw: it
      });
    });

    // 1.5. 65 Orbes de Essência Canônicos (5 Raridades × 12 Categorias + 🌟 Universal)
    if (econ && Array.isArray(econ.ORB_ORDER) && Array.isArray(econ.ORB_CATEGORY_ORDER)) {
      econ.ORB_ORDER.forEach((tierId) => {
        const tMeta = econ.ORB_META[tierId];
        if (!tMeta) return;
        econ.ORB_CATEGORY_ORDER.forEach((catId) => {
          const cMeta = econ.ORB_CATEGORIES[catId];
          if (!cMeta) return;
          const d12Txt = cMeta.d12 ? `Tabela 1d12 = ${cMeta.d12}` : "Coringa (substitui qualquer das 12 Essências)";
          push({
            uid: `orb:${tierId}:${catId}`,
            id: `orb_${tierId}_${catId}`,
            name: `${tMeta.name} — ${cMeta.icon} ${cMeta.label}`,
            enName: "",
            category: "orbe",
            subType: `Orbe de Essência • ${cMeta.short}`,
            rarity: tMeta.rarity || "Comum",
            source: "Campanha (65 Orbes)",
            priceMode: "fixed",
            valuePo: Number(tMeta.refPo) || 50,
            weightKg: 0.1,
            desc: `Orbe de Essência ${tMeta.rarity} (${cMeta.label}). ${cMeta.desc} Ao usar 1 Orbe na Oficina do Mestre, o ritual de encantamento custa 1× (em vez de 3× em moedas). Consumíveis e Artefatos não podem ser encantados.`,
            details: [
              `🎲 ${d12Txt}`,
              cMeta.requiresMetalTier
                ? "⚒️ Exige liga metálica/especial base para graus altos (Raro: StarWood+, Muito Raro: StarStone+, Lendário: StarMetal)."
                : "✨ Dispensa liga metálica (encanta itens permanentes não-marciais diretamente)."
            ],
            shopTypes: Array.isArray(cMeta.shopTypes) ? cMeta.shopTypes.slice() : ["arcano", "negro"],
            orbTier: tierId,
            orbCategory: catId,
            enchantableWithOrb: false,
            invCategory: "material",
            raw: { tierId, catId, tMeta, cMeta }
          });
        });
      });
    }

    // 2. Mundanos, Pacotes, Montarias, Bens, Serviços, Gemas & Obras de Arte
    const mundApi = global.LIVRO_ALMA_ITENS_MUNDANOS || null;
    const mundList = (mundApi && Array.isArray(mundApi.LIST)) ? mundApi.LIST : [];
    mundList.forEach((it) => {
      if (!it || it.group === "Orbe de Essência" || it.orbTier) return;
      let cat = "aventura";
      if (it.group === "Gema" || it.group === "Obra de Arte" || it.group === "Mercadoria") cat = "tesouro";
      else if (it.group === "Vestimenta" || it.invCategory === "clothing") cat = "roupa";
      else if (it.group === "Material de Extração" || it.invCategory === "material") cat = "material";

      const isPack = it.group === "Pacote";
      const orbChk = (!isPack && econ && typeof econ.checkItemEnchantable === "function") ? econ.checkItemEnchantable(it) : null;
      push({
        uid: `mund:${it.id}`,
        id: it.id,
        name: it.name,
        enName: it.enName || "",
        category: cat,
        subType: it.group || "Mundano",
        rarity: it.rarity || "Comum",
        source: it.source || (it.group === "Gema" || it.group === "Obra de Arte" ? "Tesouros" : "Equipamentos"),
        priceMode: "fixed",
        valuePo: Number(it.valuePo) || 0,
        weightKg: Number(it.weightKg) || 0,
        desc: it.desc || "",
        shopTypes: it.shopTypes || ["geral"],
        orbCategory: orbChk && orbChk.ok ? orbChk.categoryId : null,
        enchantableWithOrb: Boolean(orbChk && orbChk.ok),
        packId: isPack ? it.id : null,
        invCategory: it.invCategory || (cat === "roupa" ? "clothing" : (cat === "material" ? "material" : "quest")),
        raw: it
      });
    });

    // 3. Armas, Armas de Fogo, Armaduras, Escudos & Focos
    const armApi = global.GRIMORIO_ARMAS || null;
    const defApi = global.GRIMORIO_DEFESAS || null;
    const armAll = [].concat(
      armApi ? (typeof armApi.getAll === "function" ? armApi.getAll() : (Array.isArray(armApi.LIST) ? armApi.LIST : [])) : [],
      defApi && Array.isArray(defApi.LIST) ? defApi.LIST : []
    );
    armAll.forEach((w) => {
      if (!w || !w.id || !w.name) return;
      const kind = w.itemKind || (w.group === "Armaduras" ? "armor" : (w.group === "Escudos" ? "shield" : (w.group === "Focos" ? "focus" : "weapon")));
      const isDef = kind !== "weapon";
      const orbCatId = econ && typeof econ.resolveOrbCategoryForItem === "function" ? econ.resolveOrbCategoryForItem(w, w) : null;
      const orbMeta = orbCatId ? getOrbCatMeta(orbCatId) : null;
      const details = [];
      if (w.damageDie) details.push(`Dano: ${w.damageDie} ${w.damageType || ""}`);
      if (w.baseMastery) details.push(`Maestria: ${w.baseMastery}`);
      if (w.baseAC || w.acBase) details.push(`CA Base: ${w.baseAC || w.acBase} (${w.armorCategory || "Armadura"})`);
      if (w.acBonus) details.push(`Bônus de CA: +${w.acBonus}`);
      if (Array.isArray(w.properties) && w.properties.length) details.push(`Propriedades: ${w.properties.join(", ")}`);
      if (orbMeta) details.push(`🔮 Essência de Orbe: ${orbMeta.icon} ${orbMeta.label}`);

      push({
        uid: `arm:${kind}:${w.id}`,
        id: w.id,
        name: w.name,
        enName: w.enName || "",
        category: isDef ? "defesa" : "arma",
        subType: w.group || (isDef ? "Defesa" : "Arma"),
        rarity: w.rarity || "Comum",
        source: w.source || "Arsenal",
        priceMode: "fixed",
        valuePo: Number(w.costPo != null ? w.costPo : w.pricePo) || 0,
        weightKg: Number(w.weightKg) || 1,
        desc: w.desc || details.join(" • "),
        details,
        shopTypes: kind === "focus" ? ["arcano", "boticario"] : ["ferreiro", "armeiro"],
        orbCategory: orbCatId,
        enchantableWithOrb: Boolean(orbCatId),
        invCategory: kind,
        weaponId: kind === "weapon" ? w.id : null,
        armorId: kind === "armor" ? w.id : null,
        shieldId: kind === "shield" ? w.id : null,
        focusId: kind === "focus" ? w.id : null,
        armorCategory: w.armorCategory || "",
        raw: w
      });
    });

    // 4. Ferramentas (21 — incl. Suplementos de Detonação) & Instrumentos Musicais (10)
    const origApi = global.LIVRO_ALMA_ORIGENS || null;
    const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
    const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
    toolsList.forEach((t) => {
      push({
        uid: `tool:${t.id}`, id: t.id, name: t.name, enName: t.enName || "",
        category: "ferramenta", subType: t.category || "Ferramenta", rarity: "Comum", source: "Ofícios",
        priceMode: "fixed", valuePo: Number(t.costPo) || 10, weightKg: Number(t.weightKg) || 1,
        desc: t.desc || `Atributo: ${t.attr || "DES"} • CD Utilizar: ${t.utilizeCD || 10}`,
        orbCategory: "orb_artifice", enchantableWithOrb: true,
        shopTypes: t.id === "suplementos_detonacao" ? ["armeiro", "negro", "ferreiro"] : ["ferreiro", "geral", "boticario"],
        invCategory: "tool", toolId: t.id, raw: t
      });
    });
    instsList.forEach((i) => {
      push({
        uid: `inst:${i.id}`, id: i.id, name: i.name, enName: i.enName || "",
        category: "ferramenta", subType: "Instrumento Musical", rarity: "Comum", source: "Ofícios",
        priceMode: "fixed", valuePo: Number(i.costPo) || 30, weightKg: Number(i.weightKg) || 1,
        desc: i.desc || "Instrumento musical (Atuação / Foco de Bardo).",
        orbCategory: "orb_sonora", enchantableWithOrb: true,
        shopTypes: ["geral", "joalheiro"], invCategory: "tool", instrumentId: i.id, raw: i
      });
    });

    // 5. 68 Materiais de Forja (Tiers D a SA)
    const matApi = global.GRIMORIO_MATERIAIS || null;
    const matsList = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    matsList.forEach((m) => {
      const rar = tierToRarity(m.tier);
      const effLines = Array.isArray(m.effects) ? m.effects.map((e) => `${e.scope}: ${e.text}`) : [];
      push({
        uid: `mat:${m.id}`, id: m.id, name: `${m.name} (Tier ${m.tier})`, enName: "",
        category: "material", subType: `Material • ${m.family || "Metal"}`, rarity: rar,
        source: m.source || "Campanha (Materiais)", priceMode: "fixed", valuePo: Math.max(5, Math.round((Number(m.costMult) || 1) * 25)),
        weightKg: 2,
        desc: m.description || m.shortDesc || "",
        details: [`Tier ${m.tier} • Bônus: ${m.bonus >= 0 ? "+" : ""}${m.bonus || 0} • Multiplicador PDE: ${m.costMult}× • Dureza: ${m.hardness || "d6"}`, ...effLines],
        shopTypes: ["ferreiro", "negro", "arcano"],
        isMaterial: true, materialId: m.id, matTier: m.tier, invCategory: "material", raw: m
      });
    });

    // 6. 25 Modificações Estruturais (Oficina do Mestre)
    const modApi = global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null;
    const modsList = (modApi && Array.isArray(modApi.LIST)) ? modApi.LIST : [];
    modsList.forEach((m) => {
      push({
        uid: `mod:${m.id}`, id: m.id, name: m.name, enName: "",
        category: "modificacao", subType: m.compatLabel || "Modificação", rarity: (Number(m.costPo) || 0) >= 100 ? "Raro" : "Incomum",
        source: "Campanha (Oficina)", priceMode: "fixed", valuePo: Number(m.costPo) || 0, weightKg: 0,
        desc: m.effect || m.description || "",
        details: [m.description && m.description !== m.effect ? m.description : "", `Compatibilidade: ${m.compatLabel || "Armas"}`].filter(Boolean),
        shopTypes: ["ferreiro", "armeiro"], isReferenceOnly: true, raw: m
      });
    });

    // 7. 60 Venenos + 60 Ingredientes Especiais
    const venApi = global.LIVRO_ALMA_VENENOS || null;
    if (venApi) {
      (venApi.LIST || []).forEach((v) => {
        const rar = v.pricePo >= 1500 ? "Muito Raro" : (v.pricePo >= 500 ? "Raro" : (v.pricePo >= 150 ? "Incomum" : "Comum"));
        push({
          uid: `ven:${v.id}`, id: v.id, name: `${v.isIllegal ? "⚠️ " : ""}${v.name}`, enName: v.enName || "",
          category: "veneno", subType: v.isIllegal ? `Veneno Ilegal (G${v.illegalDegree})` : `Veneno Legal • ${v.type || "Ferimento"}`,
          rarity: rar, source: "Campanha (Venenos)", priceMode: "fixed", valuePo: Number(v.pricePo) || 50, weightKg: 0.1,
          desc: v.effect || "",
          details: [
            `Patamar ${v.tier || 1} • CD Destilação: ${v.craftDC} • Tempo: ${v.craftTimeLabel || "1h"}`,
            `Ingrediente Especial: ${v.specialIngredientName || "—"}`,
            ...(v.isIllegal ? [`⚠️ ILEGAL Grau ${v.illegalDegree}: Multa 10× = ${(v.finePo || 0).toLocaleString("pt-BR")} po!`] : [])
          ],
          shopTypes: v.isIllegal ? ["negro"] : ["boticario", "negro"],
          isPoison: true, isConsumable: true, poisonId: v.id, isIllegal: Boolean(v.isIllegal),
          craftable: true, benchId: "venenos", formulaDomain: "venenos", formulaId: v.id,
          invCategory: "consumable", raw: v
        });
      });
      (venApi.SPECIAL_INGREDIENTS || []).forEach((ing) => {
        push({
          uid: `ving:${ing.id}`, id: ing.id, name: ing.name, enName: "",
          category: "veneno", subType: "Ingrediente Toxicológico", rarity: (Number(ing.costPo) || 0) >= 150 ? "Raro" : "Incomum",
          source: "Campanha (Venenos)", priceMode: "fixed", valuePo: Number(ing.costPo) || 25, weightKg: 0.15,
          desc: ing.desc || "Ingrediente especial de criatura para destilação de venenos.",
          details: Array.isArray(ing.creatures) && ing.creatures.length ? [`🐉 Criaturas: ${ing.creatures.join(", ")} (ND ref. ${ing.crHint || 0})`] : [],
          shopTypes: ["boticario", "negro"], invCategory: "material", subTypeInv: "poison_ingredient", ingredientId: ing.id, raw: ing
        });
      });
    }

    // 8. 44 Receitas de Herbalismo
    const herbApi = global.LIVRO_ALMA_HERBALISMO || null;
    const herbRecipes = herbApi ? (herbApi.HERB_RECIPES || herbApi.LIST || herbApi.RECIPES || herbApi.RECIPES_DB || []) : [];
    herbRecipes.forEach((r) => {
      const rar = (Number(r.pricePo) || 0) >= 1000 ? "Muito Raro" : ((Number(r.pricePo) || 0) >= 300 ? "Raro" : ((Number(r.pricePo) || 0) >= 100 ? "Incomum" : "Comum"));
      push({
        uid: `herb:${r.id}`, id: r.id, name: r.name, enName: "",
        category: "herbalismo", subType: r.scope || "Herbalismo", rarity: r.rarity || rar,
        source: r.source || "Campanha (Herbalismo)", priceMode: "fixed", valuePo: Number(r.pricePo) || 25, weightKg: 0.25,
        desc: r.effect || "",
        details: [
          herbApi && typeof herbApi.formatIngredientsText === "function" ? `Ramos: ${herbApi.formatIngredientsText(r.ingredients)}` : "",
          r.craftDC ? `CD Estudo: ${r.craftDC}` : ""
        ].filter(Boolean),
        shopTypes: ["boticario", "geral"],
        isConsumable: !r.nonConsumable,
        craftable: true, benchId: "herbalismo", formulaDomain: "herbalismo", formulaId: r.id,
        invCategory: r.nonConsumable ? "quest" : "consumable", raw: r
      });
    });

    // 9. 50 Bebidas de Cervejeiro + 24 Frutas & Insumos Comuns
    const cervApi = global.LIVRO_ALMA_CERVEJEIRO || null;
    if (cervApi) {
      (cervApi.LIST || []).forEach((d) => {
        const catMeta = (cervApi.CATEGORIES && cervApi.CATEGORIES[d.category]) || { label: "Bebida Alcoólica" };
        const rar = d.grade >= 5 ? "Raro" : (d.grade >= 3 ? "Incomum" : "Comum");
        push({
          uid: `cerv:${d.id}`, id: d.id, name: d.name, enName: "",
          category: "cervejeiro", subType: `${catMeta.label} • Grau ${d.gradeRoman}`,
          rarity: rar, source: "Campanha (Cervejeiro)", priceMode: "fixed",
          valuePo: Number(d.pricePo) || 1, weightKg: Number(d.weightKg) || 0.4,
          desc: `✨ EFEITO (${d.duration}): ${d.effect}`,
          details: [
            `⚠️ CONSEQUÊNCIA: ${d.consequence}`,
            `🍺 Grau Etílico ${d.gradeRoman} (TR CON CD ${d.saveDC}) • Lote: ${d.batchDoses} doses • CD Fermentação: ${d.craftDC}`,
            d.isStarterDefault ? "📖 Receita Inicial de Cervejeiro" : "🔒 Receita Zero-Spoiler (Aprender / Estudar / QR)"
          ],
          unidentifiedName: d.unidentifiedName || "",
          surfaceDesc: d.surfaceDesc || "",
          shopTypes: ["geral", "boticario"],
          isAlcoholicDrink: true, isConsumable: true, drinkId: d.id,
          craftable: true, benchId: "cervejeiro", formulaDomain: "cervejeiro", formulaId: d.id,
          invCategory: "consumable", raw: d
        });
      });
      (cervApi.PANTRY_LIST || []).forEach((ing) => {
        push({
          uid: `cpant:${ing.id}`, id: ing.id, name: `${ing.icon} ${ing.name}`, enName: "",
          category: "cervejeiro", subType: ing.kind === "fruit" ? "Fruta (Despensa)" : "Insumo Comum (Despensa)",
          rarity: "Comum", source: "Campanha (Cervejeiro)", priceMode: "fixed",
          valuePo: Number(ing.costPo) || 0.2, weightKg: 0.1,
          desc: ing.desc || "",
          shopTypes: ["geral"], invCategory: "material", subTypeInv: "brewer_ingredient", ingredientId: ing.id, raw: ing
        });
      });
    }

    // 10. Bombas (18), Pólvoras (11) & Munições
    const bombApi = global.LIVRO_ALMA_BOMBAS || null;
    if (bombApi) {
      (bombApi.BOMBS_DB || []).forEach((b) => {
        push({
          uid: `bomb:${b.id}`, id: b.id, name: b.name, enName: "",
          category: "bomba", subType: b.subType || "Bomba Alquímica", rarity: b.rarity || ((Number(b.pricePo) || 0) >= 200 ? "Raro" : "Incomum"),
          source: b.source || "Campanha (Bombas)", priceMode: "fixed", valuePo: Number(b.pricePo) || 50, weightKg: Number(b.weightKg) || 0.5,
          desc: b.effect || "",
          details: [`Raio: ${b.radiusM} m • TR ${b.save} • CD Montagem: ${b.craftDC}`, `Componentes: ${b.recipe || ""}`],
          shopTypes: ["armeiro", "negro", "boticario"], isConsumable: true,
          craftable: true, benchId: "bombas", formulaDomain: "bombas", formulaId: b.id,
          invCategory: "consumable", raw: b
        });
      });
      (bombApi.BOMB_POWDERS || []).forEach((p) => {
        push({
          uid: `pow:${p.id}`, id: p.id, name: p.name, enName: "",
          category: "bomba", subType: "Pólvora Especial", rarity: p.rarity || (p.id === "negra" ? "Comum" : "Incomum"),
          source: p.source || "Campanha (Pólvoras)", priceMode: "fixed", valuePo: Number(p.costPo10) || 20, weightKg: 0.5,
          desc: p.effect || p.summary || "", isConsumable: true,
          shopTypes: ["armeiro", "negro"], invCategory: "ammo", powderId: p.id, raw: p
        });
      });
    }

    const oficData = global.LIVRO_ALMA_OFICINA_DATA || null;
    if (oficData) {
      (oficData.AMMO_BASE_DB || []).forEach((a) => {
        push({
          uid: `ammo:${a.id}`, id: a.id, name: a.name, enName: "",
          category: "bomba", subType: "Munição Base", rarity: "Comum", source: "Arsenal",
          priceMode: "fixed", valuePo: Number(a.costPo) || 1, weightKg: Number(a.weightKg) || 0.5,
          desc: a.note || "", isConsumable: true, shopTypes: ["armeiro", "ferreiro", "geral"], invCategory: "ammo", ammoTypeId: a.id, raw: a
        });
      });
      (oficData.AMMO_MODS_DB || []).filter((m) => m.id !== "comum").forEach((m) => {
        push({
          uid: `ammod:${m.id}`, id: m.id, name: m.name, enName: "",
          category: "bomba", subType: "Modificação de Munição", rarity: "Incomum", source: "Campanha (Oficina)",
          priceMode: "fixed", valuePo: Number(m.costPo) || 5, weightKg: 0.25,
          desc: m.summary || "", isConsumable: true, shopTypes: ["armeiro", "negro"], invCategory: "ammo", raw: m
        });
      });
      if (oficData.OIL_ITEM) {
        push({
          uid: `oil:${oficData.OIL_ITEM.id}`, id: oficData.OIL_ITEM.id, name: oficData.OIL_ITEM.name, enName: "",
          category: "aventura", subType: "Manutenção", rarity: "Comum", source: "Campanha (Oficina)",
          priceMode: "fixed", valuePo: Number(oficData.OIL_ITEM.costPo) || 1, weightKg: Number(oficData.OIL_ITEM.weightKg) || 0.25,
          desc: oficData.OIL_ITEM.description || "", isConsumable: true, shopTypes: ["ferreiro", "geral"], invCategory: "consumable", raw: oficData.OIL_ITEM
        });
      }
    }

    return out;
  }

  function filterCatalog(filters, prebuiltList) {
    const f = filters || {};
    const list = prebuiltList || getUniversalCatalog();
    const q = norm(f.query || "");
    const favSet = loadFavoritesSet();
    return list.filter((it) => {
      if (f.favoritesOnly && !favSet.has(it.uid)) return false;
      if (f.category && f.category !== "all" && it.category !== f.category) return false;
      if (f.rarity && f.rarity !== "all" && norm(it.rarity) !== norm(f.rarity)) return false;
      if (f.source && f.source !== "all" && it.source !== f.source) return false;
      if (f.orbCategory && f.orbCategory !== "all") {
        if (f.orbCategory === "enchantable") {
          if (!it.enchantableWithOrb) return false;
        } else if (f.orbCategory === "ineligible") {
          if (!it.isMagicItem || it.enchantableWithOrb) return false;
        } else if (it.orbCategory !== f.orbCategory) {
          return false;
        }
      }
      if (f.attunementOnly && !it.attunement) return false;
      if (f.craftableOnly && !it.craftable) return false;
      if (f.homebrewOnly && !it.isHomebrew) return false;
      if (f.shopType && f.shopType !== "all" && !(Array.isArray(it.shopTypes) && it.shopTypes.includes(f.shopType))) return false;
      if (q) {
        const orbMeta = it.orbCategory ? getOrbCatMeta(it.orbCategory) : null;
        const orbStr = orbMeta ? `${orbMeta.label} ${orbMeta.short}` : "";
        const hay = norm(`${it.name} ${it.enName} ${it.subType} ${it.rarity} ${it.source} ${orbStr} ${it.desc} ${(it.details || []).join(" ")}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     4. PAYLOADS DE ENTREGA, QR DE FÓRMULA, ENSINO DIRETO & PONTES CRUZADAS
     -------------------------------------------------------------------------- */
  function attachArtOverrides(target, it) {
    if (!target || !it) return target;
    const raw = it.raw || {};
    const sp = it.artSprite || raw.artSprite;
    const mt = it.artMotif || raw.artMotif;
    const ef = it.artEffect || raw.artEffect;
    const cl = it.artColor || raw.artColor;
    if (sp && sp !== "auto") target.artSprite = sp;
    if (mt && mt !== "auto") target.artMotif = mt;
    if (ef && ef !== "auto") target.artEffect = ef;
    if (cl && /^#[0-9a-f]{3,6}$/i.test(cl)) target.artColor = cl;
    if (it.cursed || raw.cursed) target.cursed = true;
    return target;
  }

  function buildInventoryPayload(it, unidentifiedMode) {
    const reg = getMagicReg();

    if (it.orbTier && it.orbCategory) {
      return {
        name: it.name,
        category: "material",
        subType: "essence_orb",
        orbTier: it.orbTier,
        orbCategory: it.orbCategory,
        qty: 1,
        weightKg: Number(it.weightKg) || 0.1,
        valuePo: Number(it.valuePo) || 50,
        desc: it.desc || ""
      };
    }

    if (it.isMagicItem && unidentifiedMode) {
      if (reg && typeof reg.toUnidentifiedLootEntry === "function") {
        const unid = reg.toUnidentifiedLootEntry(it.raw);
        if (unid) return attachArtOverrides(unid, it);
      }
      return attachArtOverrides({
        name: it.unidentifiedName || `${it.subType} Misterioso`,
        magicItemId: it.id,
        unidentified: true,
        rarity: it.rarity,
        isConsumable: Boolean(it.isConsumable),
        orbCategory: it.orbCategory || null,
        category: it.invCategory || "quest",
        qty: 1,
        weightKg: Number(it.weightKg) || 0.25,
        valuePo: 0,
        desc: `[Item Não Identificado • ${it.subType}] ${it.surfaceDesc || "Objeto de aparência singular que requer Identificação."}`
      }, it);
    }

    const base = {
      name: it.name,
      category: it.invCategory || "quest",
      qty: 1,
      weightKg: Number(it.weightKg) || 0.25,
      valuePo: it.priceMode === "range" ? 0 : (Number(it.valuePo) || 0),
      isConsumable: Boolean(it.isConsumable),
      desc: `[${it.rarity} • ${it.subType}] ${it.desc || ""}`
    };
    if (it.orbCategory) base.orbCategory = it.orbCategory;
    if (it.isMagicItem) {
      base.magicItemId = it.id;
      base.itemType = it.subType || "Item Maravilhoso";
      base.rarity = it.rarity;
      base.isMagic = true;
      base.requiresAttunement = Boolean(it.attunement);
    }
    if (it.packId) base.packId = it.packId;
    if (it.weaponId) { base.weaponId = it.weaponId; base.nonStackable = true; }
    if (it.armorId)  { base.armorId = it.armorId; base.armorCategory = it.armorCategory || ""; base.nonStackable = true; }
    if (it.shieldId) { base.shieldId = it.shieldId; base.nonStackable = true; }
    if (it.focusId)  { base.focusId = it.focusId; base.nonStackable = true; }
    if (it.toolId)   { base.toolId = it.toolId; base.subType = "tool"; }
    if (it.instrumentId) { base.instrumentId = it.instrumentId; base.subType = "instrument"; }
    if (it.isMaterial) { base.subType = "raw_material"; base.materialId = it.materialId; base.category = "material"; }
    if (it.isPoison) { base.subType = "poison_dose"; base.poisonId = it.poisonId; base.isIllegal = it.isIllegal; }
    if (it.isAlcoholicDrink && it.raw) {
      base.subType = "alcoholic_drink";
      base.drinkId = it.drinkId;
      base.alcoholGrade = it.raw.grade;
      base.saveDC = it.raw.saveDC;
      base.maturation = "jovem";
      base.desc = `[Grau ${it.raw.gradeRoman} • CD Embriaguez ${it.raw.saveDC}] EFEITO (${it.raw.duration}): ${it.raw.effect} | CONSEQUÊNCIA: ${it.raw.consequence}`;
    }
    if (it.subTypeInv) {
      base.subType = it.subTypeInv;
      if (it.ingredientId) base.ingredientId = it.ingredientId;
    }
    if (it.powderId) { base.subType = "powder"; base.powderId = it.powderId; base.qty = 10; }
    if (it.ammoTypeId) { base.ammoTypeId = it.ammoTypeId; }
    return attachArtOverrides(base, it);
  }

  function deliverCatalogItem(it, prof, hub, unidentifiedMode) {
    const econ = getEconomy();
    const sh = global.LIVRO_ALMA_SHELL || null;
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }

    if (it.orbTier && it.orbCategory && econ && typeof econ.adjustOrbs === "function") {
      econ.adjustOrbs(it.orbTier, 1, prof, "mestre:deliver-orb", it.orbCategory);
      hub.playSfx("unlock");
      if (sh) sh.renderHeaderAndChrome();
      hub.toast(`🔮 <strong>${hub.esc(it.name)}</strong> adicionado à bolsa de Orbes de <strong>${hub.esc(prof.character.name)}</strong>!`);
      return;
    }

    hub.deliverItemToActiveHero(buildInventoryPayload(it, unidentifiedMode), prof);
  }

  function emitFormulaQr(it, hub) {
    const qr = global.LIVRO_ALMA_QR;
    if (!qr || typeof qr.buildFormulaPacket !== "function" || typeof qr.showQrModal !== "function") {
      hub.toast("⚠️ Motor QR indisponível.");
      return;
    }
    const rawCode = qr.buildFormulaPacket(it.formulaDomain, it.formulaId, it.name);
    qr.showQrModal({
      type: "UNLK",
      rawCode,
      title: `📜 Fórmula QR: ${it.name}`,
      subtitle: `Ao escanear no celular do jogador, desbloqueia esta receita imediatamente na bancada (${it.benchId || it.formulaDomain})!`
    });
  }

  function teachFormulaToActiveHero(it, prof, hub) {
    if (!prof) { hub.toast("⚠️ Selecione um personagem ativo no Capítulo 0."); return; }
    const qr = global.LIVRO_ALMA_QR;
    const st = global.LIVRO_ALMA_STORE;
    if (qr && typeof qr.forceLearnRecipeViaQr === "function") {
      const res = qr.forceLearnRecipeViaQr(it.formulaDomain, it.formulaId, it.name, prof, "Ensinada diretamente pelo Mestre");
      if (st) st.save("mestre:teach-formula");
      hub.playSfx("unlock");
      hub.toast(res.alreadyKnown
        ? `ℹ️ <strong>${hub.esc(prof.character.name)}</strong> já conhece a fórmula <strong>${hub.esc(res.label)}</strong>.`
        : `📖 Fórmula <strong>${hub.esc(res.label)}</strong> ensinada a <strong>${hub.esc(prof.character.name)}</strong>!`);
    } else {
      hub.toast("⚠️ Motor QR indisponível.");
    }
  }

  function sendItemToLootGenerator(it, hub) {
    if (!it || it.isReferenceOnly) return;
    const ger = getGeradores();
    const payload = buildInventoryPayload(it, false);
    const lootEntry = attachArtOverrides({
      uid: `lt_ext_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      included: true,
      kind: it.orbTier ? "orb" : (it.isMagicItem ? "magic" : (it.isMaterial ? "material" : (it.isPoison ? "poison_dose" : (it.isAlcoholicDrink ? "drink" : "custom")))),
      isMagic: Boolean(it.isMagicItem),
      orbTier: it.orbTier || null,
      orbCategory: it.orbCategory || null,
      materialId: it.materialId || null,
      name: it.name,
      unidentifiedName: it.unidentifiedName || `${it.subType} Misterioso`,
      subtitle: `${it.subType} • ${it.source}${it.valuePo > 0 ? ` • ${hub.fmtPo(it.valuePo)}` : ""}`,
      desc: it.desc || "",
      surfaceDesc: it.surfaceDesc || "",
      qty: 1,
      badge: it.rarity || "Item",
      badgeCls: hub.getRarityBadgeClass(it.rarity),
      rawItem: it.isMagicItem ? (it.raw || it) : null,
      payload
    }, it);

    if (ger && typeof ger.sendToLoot === "function") {
      ger.sendToLoot({ entries: [lootEntry], note: `Adicionado do Compêndio: ${it.name}`, openTab: true }, hub);
      return;
    }

    const genLoot = global.LIVRO_ALMA_GEN_LOOT || null;
    if (genLoot && typeof genLoot.appendEntriesToCurrent === "function") {
      genLoot.appendEntriesToCurrent([lootEntry], { sourceLabel: "Compêndio de Itens" });
      hub.playSfx("coin");
      hub.toast(`💰 <strong>${hub.esc(it.name)}</strong> adicionado ao espólio no Gerador de Loot!`);
      if (hub && typeof hub.switchTab === "function") hub.switchTab("geradores", { generator: "loot" });
      return;
    }

    hub.toast("⚠️ Gerador de Loot indisponível para receber este item.");
  }

  function sendItemToShopGenerator(it, hub) {
    if (!it || it.isReferenceOnly) return;
    const ger = getGeradores();
    const shopItem = attachArtOverrides({
      uid: it.uid,
      id: it.id,
      name: it.name,
      subType: it.subType,
      rarity: it.rarity,
      valuePo: Number(it.valuePo) || 0,
      priceMode: it.priceMode,
      priceLabel: it.priceLabel,
      desc: it.desc || "",
      qty: 1,
      payload: buildInventoryPayload(it, false),
      catalogItem: it
    }, it);

    if (ger && typeof ger.sendToShop === "function") {
      ger.sendToShop({ item: shopItem, openTab: true }, hub);
      return;
    }

    const genLojas = global.LIVRO_ALMA_GEN_LOJAS || null;
    if (genLojas && typeof genLojas.addExternalItemToStore === "function") {
      genLojas.addExternalItemToStore(shopItem);
      hub.playSfx("coin");
      hub.toast(`🏪 <strong>${hub.esc(it.name)}</strong> adicionado ao estoque da Loja ativa!`);
      if (hub && typeof hub.switchTab === "function") hub.switchTab("geradores", { generator: "lojas" });
      return;
    }

    hub.toast("ℹ️ Gere ou abra uma Loja em Geradores → Lojas & Estoque para receber itens do Compêndio.");
  }

  /* --------------------------------------------------------------------------
     5. MODAL DO EDITOR DE ITENS MÁGICOS HOMEBREW (COM PREVIEW VISUAL AO VIVO)
     -------------------------------------------------------------------------- */
  function ensureHomebrewModal() {
    let modal = global.document && global.document.getElementById("mi-hb-modal");
    if (modal) return modal;
    modal = global.document.createElement("div");
    modal.id = "mi-hb-modal";
    modal.className = "modal-backdrop hidden no-glossary";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-dialog modal-md">
        <div class="modal-header">
          <h3 id="mi-hb-title">✨ Novo Item Mágico Homebrew</h3>
          <button type="button" id="btn-mi-hb-close" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div id="mi-hb-body" class="modal-body"></div>
      </div>`;
    global.document.body.appendChild(modal);
    const close = () => modal.classList.add("hidden");
    modal.querySelector("#btn-mi-hb-close").onclick = close;
    modal.onclick = (e) => { if (e.target.id === "mi-hb-modal") close(); };
    return modal;
  }

  function openHomebrewEditorModal(seedItem, isEdit, onSaved, hub) {
    const modal = ensureHomebrewModal();
    const titleEl = modal.querySelector("#mi-hb-title");
    const bodyEl = modal.querySelector("#mi-hb-body");
    const src = seedItem || {};
    const editId = isEdit && src.id ? src.id : "";
    const econ = getEconomy();
    const art = getArt();
    const specificOrbCats = (econ && Array.isArray(econ.ORB_CATEGORY_ORDER))
      ? econ.ORB_CATEGORY_ORDER.filter((c) => c !== "universal")
      : [];

    const spriteLabels = (art && art.SPRITE_LABELS) || {};
    const spriteKeys = Object.keys(spriteLabels);
    const motifsList = (art && Array.isArray(art.MOTIFS)) ? art.MOTIFS : [{ id: "auto", label: "🤖 Automático" }];
    const effectsList = (art && Array.isArray(art.EFFECTS)) ? art.EFFECTS : [{ id: "auto", label: "🤖 Automático" }];

    titleEl.textContent = isEdit
      ? `✏️ Editar Item Homebrew — ${src.name || ""}`
      : (src.name ? `🧬 Clonar p/ Homebrew — ${src.name}` : "✨ Criar Novo Item Mágico Homebrew");

    const initThemes = Array.isArray(src.themes) && src.themes.length ? src.themes : ["implements"];
    const initShops = Array.isArray(src.shopTypes) && src.shopTypes.length ? src.shopTypes : ["arcano", "negro"];
    const initOrbCat = src.orbCategory || "auto";
    const initArtSprite = src.artSprite || "auto";
    const initArtMotif = src.artMotif || "auto";
    const initArtEffect = src.artEffect || "auto";
    const initArtColor = /^#[0-9a-f]{3,6}$/i.test(String(src.artColor || "")) ? String(src.artColor) : "";

    bodyEl.innerHTML = `
      <form id="mi-hb-form" style="display:flex; flex-direction:column; gap:0.5rem;">
        <!-- PREVIEW DE ARTE PROCEDURAL AO VIVO (v7.3) -->
        <div class="feature-card" style="border-left-color:var(--arcane); display:flex; gap:0.75rem; align-items:flex-start; flex-wrap:wrap;">
          <div style="display:flex; flex-direction:column; align-items:center; gap:0.25rem;">
            <canvas id="hb-art-preview" width="192" height="192" style="width:96px; height:96px; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.28); background:var(--la-parch-warm);"></canvas>
            <span id="hb-art-detect-info" class="muted-note" style="font-size:0.68rem; text-align:center; max-width:110px;">Arte automática</span>
          </div>

          <div style="flex:1; min-width:210px; display:flex; flex-direction:column; gap:0.35rem;">
            <div class="mini-label">🎨 Aparência &amp; Arte Procedural (Preview ao Vivo)</div>
            <div class="field-pair">
              <label for="hb-art-sprite">Silhueta
                <select id="hb-art-sprite">
                  <option value="auto" ${initArtSprite === "auto" ? "selected" : ""}>🤖 Automática (pelo nome)</option>
                  ${spriteKeys.map((k) => `<option value="${esc(k)}" ${initArtSprite === k ? "selected" : ""}>${esc(spriteLabels[k])}</option>`).join("")}
                </select>
              </label>
              <label for="hb-art-motif">Motivo Iconográfico
                <select id="hb-art-motif">
                  ${motifsList.map((m) => `<option value="${esc(m.id)}" ${initArtMotif === m.id ? "selected" : ""}>${esc(m.label)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="field-pair">
              <label for="hb-art-effect">Efeito Mágico / Elemental
                <select id="hb-art-effect">
                  ${effectsList.map((ef) => `<option value="${esc(ef.id)}" ${initArtEffect === ef.id ? "selected" : ""}>${esc(ef.label)}</option>`).join("")}
                </select>
              </label>
              <div style="display:flex; flex-direction:column; justify-content:flex-end; gap:0.18rem;">
                <label class="check-pill" for="hb-art-color-on" style="margin:0;">
                  <input type="checkbox" id="hb-art-color-on" ${initArtColor ? "checked" : ""}>
                  <span>🎨 Cor Fixa</span>
                </label>
                <input type="color" id="hb-art-color" value="${esc(initArtColor || "#d97706")}" ${initArtColor ? "" : "disabled"} style="width:100%; height:30px; padding:2px; cursor:pointer;">
              </div>
            </div>
          </div>
        </div>

        <div class="field-pair">
          <label for="hb-name">Nome do Item *
            <input type="text" id="hb-name" required placeholder="Ex.: Anel das Cinzas Carmesins" value="${esc(isEdit ? src.name : (src.name ? `${src.name} (Homebrew)` : ""))}">
          </label>
          <label for="hb-en">Subtítulo / Nome Original (opcional)
            <input type="text" id="hb-en" placeholder="Ex.: Ring of Crimson Ash" value="${esc(src.enName || "")}">
          </label>
        </div>

        <div class="field-pair">
          <label for="hb-type">Tipo de Item
            <select id="hb-type">
              ${HB_ITEM_TYPES.map((t) => `<option value="${esc(t)}" ${(src.itemType || "Item Maravilhoso") === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
            </select>
          </label>
          <label for="hb-rarity">Raridade
            <select id="hb-rarity">
              ${HB_RARITIES.map((r) => `<option value="${esc(r)}" ${(src.rarity || "Incomum") === r ? "selected" : ""}>${esc(r)}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="field-pair">
          <label for="hb-orb-cat">Essência de Orbe (apenas itens permanentes)
            <select id="hb-orb-cat">
              <option value="auto" ${initOrbCat === "auto" ? "selected" : ""}>🤖 Automática (pelo nome e tipo)</option>
              ${specificOrbCats.map((cid) => {
                const cm = econ.ORB_CATEGORIES[cid];
                return `<option value="${esc(cid)}" ${initOrbCat === cid ? "selected" : ""}>${cm.icon} ${cm.d12}. ${esc(cm.label)}</option>`;
              }).join("")}
            </select>
          </label>
          <label for="hb-val">Preço Fixo em PO (0 = automático por raridade)
            <input type="number" id="hb-val" min="0" step="0.5" value="${Number(src.valuePo) || 0}">
          </label>
        </div>

        <div class="field-pair">
          <label for="hb-wt">Peso (kg)
            <input type="number" id="hb-wt" min="0" step="0.05" value="${Number(src.weightKg) || 0.5}">
          </label>
          <label for="hb-att-note">Nota de Sintonização (opcional)
            <input type="text" id="hb-att-note" placeholder="Ex.: Requer Sintonização por Conjurador" value="${esc(src.attunementNote || "")}">
          </label>
        </div>

        <div class="tactical-checks">
          <label class="check-pill" for="hb-att"><input type="checkbox" id="hb-att" ${src.attunement ? "checked" : ""}><span>Requer Sintonização</span></label>
          <label class="check-pill" for="hb-cons"><input type="checkbox" id="hb-cons" ${src.isConsumable ? "checked" : ""}><span>Consumível (bloqueia Orbe)</span></label>
          <label class="check-pill" for="hb-curs"><input type="checkbox" id="hb-curs" ${src.cursed ? "checked" : ""}><span>Amaldiçoado</span></label>
        </div>

        <div class="feature-card" style="border-left-color:var(--steel);">
          <div class="mini-label" style="margin-bottom:0.25rem;">Aparência Inicial (exibida antes de Identificar)</div>
          <div class="field-pair">
            <label for="hb-unid-name">Nome Não Identificado
              <input type="text" id="hb-unid-name" placeholder="Ex.: Anel de Bronze com Pedra Fumegante" value="${esc(src.unidentifiedName || "")}">
            </label>
            <label for="hb-surf">Descrição Superficial
              <input type="text" id="hb-surf" placeholder="Ex.: Quente ao toque, gravado com runas antigas." value="${esc(src.surfaceDesc || "")}">
            </label>
          </div>
        </div>

        <label for="hb-effect" style="font-size:0.82rem; font-weight:700;">Efeito Mecânico Completo *
          <textarea id="hb-effect" rows="4" required placeholder="Descreva bônus, cargas, CDs, ações e efeitos do item..." style="width:100%; margin-top:0.2rem;">${esc(src.effect || src.desc || "")}</textarea>
        </label>

        <div class="feature-card" style="border-left-color:var(--gold);">
          <div class="mini-label" style="margin-bottom:0.2rem;">Integração com Geradores (Loot &amp; Lojas)</div>
          <div class="tactical-checks" style="margin-bottom:0.3rem;">
            ${HB_THEMES.map((th) => `
              <label class="check-pill" for="hb-th-${th.id}">
                <input type="checkbox" id="hb-th-${th.id}" data-hb-theme="${th.id}" ${initThemes.includes(th.id) ? "checked" : ""}>
                <span>${th.label}</span>
              </label>`).join("")}
          </div>
          <div class="tactical-checks">
            ${HB_SHOPS.map((sh) => `
              <label class="check-pill" for="hb-sh-${sh.id}">
                <input type="checkbox" id="hb-sh-${sh.id}" data-hb-shop="${sh.id}" ${initShops.includes(sh.id) ? "checked" : ""}>
                <span>🏪 ${sh.label}</span>
              </label>`).join("")}
          </div>
        </div>

        <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.25rem;">
          <button type="button" id="btn-hb-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="submit" class="btn btn-emerald btn-sm">💾 ${isEdit ? "Salvar Alterações" : "Criar Item Homebrew"}</button>
        </div>
      </form>`;

    // Preview ao vivo conectado a todos os campos relevantes
    const previewCanvas = bodyEl.querySelector("#hb-art-preview");
    const detectInfoEl = bodyEl.querySelector("#hb-art-detect-info");
    const colorOnChk = bodyEl.querySelector("#hb-art-color-on");
    const colorInp = bodyEl.querySelector("#hb-art-color");

    const buildLiveDraft = () => {
      const iType = bodyEl.querySelector("#hb-type").value;
      const isCons = bodyEl.querySelector("#hb-cons").checked || ["Poção", "Elixir", "Bálsamo", "Óleo", "Pergaminho", "Munição"].includes(iType);
      return {
        id: editId || "hb_preview_draft",
        name: bodyEl.querySelector("#hb-name").value.trim() || iType,
        enName: bodyEl.querySelector("#hb-en").value.trim(),
        subType: iType,
        category: isCons ? "consumable" : "quest",
        rarity: bodyEl.querySelector("#hb-rarity").value,
        isMagic: true,
        cursed: bodyEl.querySelector("#hb-curs").checked,
        surfaceDesc: bodyEl.querySelector("#hb-surf").value.trim(),
        desc: bodyEl.querySelector("#hb-effect").value.trim(),
        artSprite: bodyEl.querySelector("#hb-art-sprite").value,
        artMotif: bodyEl.querySelector("#hb-art-motif").value,
        artEffect: bodyEl.querySelector("#hb-art-effect").value,
        artColor: colorOnChk.checked ? colorInp.value : ""
      };
    };

    const refreshPreview = () => {
      if (!art || typeof art.renderToCanvas !== "function" || !previewCanvas) return;
      const draft = buildLiveDraft();
      art.renderToCanvas(previewCanvas, draft);
      if (detectInfoEl && typeof art.resolveSpriteType === "function") {
        const sp = art.resolveSpriteType(draft);
        const sem = typeof art.extractSemanticTraits === "function" ? art.extractSemanticTraits(draft) : {};
        const spLbl = (spriteLabels[sp] || sp).replace(/^[^\w\s]+\s*/, "");
        const parts = [spLbl];
        if (sem.motif) parts.push(sem.motif);
        if (sem.effect) parts.push(sem.effect);
        detectInfoEl.textContent = parts.join(" • ");
      }
    };

    colorOnChk.onchange = () => {
      colorInp.disabled = !colorOnChk.checked;
      refreshPreview();
    };

    ["#hb-name", "#hb-en", "#hb-surf", "#hb-effect"].forEach((sel) => {
      const el = bodyEl.querySelector(sel);
      if (el) el.addEventListener("input", refreshPreview);
    });
    ["#hb-type", "#hb-rarity", "#hb-cons", "#hb-curs", "#hb-art-sprite", "#hb-art-motif", "#hb-art-effect", "#hb-art-color"].forEach((sel) => {
      const el = bodyEl.querySelector(sel);
      if (el) el.addEventListener("change", refreshPreview);
      if (el && sel === "#hb-art-color") el.addEventListener("input", refreshPreview);
    });

    bodyEl.querySelector("#btn-hb-cancel").onclick = () => modal.classList.add("hidden");
    bodyEl.querySelector("#mi-hb-form").onsubmit = (ev) => {
      ev.preventDefault();
      const chosenThemes = Array.from(bodyEl.querySelectorAll("[data-hb-theme]:checked")).map((el) => el.dataset.hbTheme);
      const chosenShops = Array.from(bodyEl.querySelectorAll("[data-hb-shop]:checked")).map((el) => el.dataset.hbShop);

      const res = upsertHomebrewItem({
        id: editId || undefined,
        name: bodyEl.querySelector("#hb-name").value,
        enName: bodyEl.querySelector("#hb-en").value,
        itemType: bodyEl.querySelector("#hb-type").value,
        rarity: bodyEl.querySelector("#hb-rarity").value,
        orbCategory: bodyEl.querySelector("#hb-orb-cat").value,
        valuePo: Number(bodyEl.querySelector("#hb-val").value) || 0,
        weightKg: Number(bodyEl.querySelector("#hb-wt").value) || 0.5,
        attunement: bodyEl.querySelector("#hb-att").checked,
        attunementNote: bodyEl.querySelector("#hb-att-note").value,
        isConsumable: bodyEl.querySelector("#hb-cons").checked,
        cursed: bodyEl.querySelector("#hb-curs").checked,
        unidentifiedName: bodyEl.querySelector("#hb-unid-name").value,
        surfaceDesc: bodyEl.querySelector("#hb-surf").value,
        effect: bodyEl.querySelector("#hb-effect").value,
        themes: chosenThemes.length ? chosenThemes : ["implements"],
        shopTypes: chosenShops.length ? chosenShops : ["arcano", "negro"],
        artSprite: bodyEl.querySelector("#hb-art-sprite").value,
        artMotif: bodyEl.querySelector("#hb-art-motif").value,
        artEffect: bodyEl.querySelector("#hb-art-effect").value,
        artColor: colorOnChk.checked ? colorInp.value : ""
      });

      if (!res.ok) {
        if (hub) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); }
        return;
      }

      modal.classList.add("hidden");
      ui.selectedId = `hb:${res.item.id}`;
      if (hub) {
        hub.playSfx("unlock");
        hub.toast(res.isEdit
          ? `💾 Item Homebrew <strong>${hub.esc(res.item.name)}</strong> atualizado!`
          : `✨ Item Homebrew <strong>${hub.esc(res.item.name)}</strong> criado e integrado ao Compêndio!`);
      }
      if (typeof onSaved === "function") onSaved(res.item);
    };

    modal.classList.remove("hidden");
    refreshPreview();
  }

  /* --------------------------------------------------------------------------
     6. PAINEL DE DETALHES (ARTE SEMÂNTICA 256×256, FAVORITO, ORBES & PONTES)
     -------------------------------------------------------------------------- */
  function buildItemDetailHtml(it, prof, hub, hideExpand) {
    const rarCls = hub.getRarityBadgeClass(it.rarity);
    const priceText = it.priceMode === "range"
      ? `Faixa: ${it.priceLabel}`
      : (it.valuePo > 0 ? hub.fmtPo(it.valuePo) : "Sem valor fixo");
    const isFav = isFavoriteItem(it.uid);
    const orbMeta = it.orbCategory ? getOrbCatMeta(it.orbCategory) : null;
    const thumbHtml = renderItemThumb(it, 64);

    return `
      <div class="gm-stat-panel">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div class="inline-controls" style="gap:0.5rem; align-items:flex-start;">
            ${thumbHtml}
            <button type="button" class="btn btn-ink btn-sm no-glossary" style="padding:0.12rem 0.38rem; min-height:30px;" data-mi-fav="${hub.esc(it.uid)}" title="${isFav ? "Remover dos Favoritos do Mestre" : "Favoritar item"}">${isFav ? "⭐" : "☆"}</button>
            <div>
              <h3>${(CATEGORIES[it.category] && CATEGORIES[it.category].icon) || "📦"} ${hub.esc(it.name)}</h3>
              ${it.enName ? `<div class="muted-note" style="font-size:0.77rem;"><em>${hub.esc(it.enName)}</em></div>` : ""}
            </div>
          </div>
          <div class="inline-controls wrap no-glossary">
            ${it.isHomebrew ? `<span class="badge badge-arcane">✨ Homebrew</span>` : ""}
            <span class="badge ${rarCls}">${hub.esc(it.rarity)}</span>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mi-expand="1">⛶ Expandir</button>` : ""}
          </div>
        </div>

        <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
          <span class="badge badge-ink">${hub.esc(it.subType)}</span>
          <span class="badge badge-gold">💰 ${hub.esc(priceText)}</span>
          ${it.weightKg > 0 ? `<span class="tag-chip">⚖️ ${it.weightKg} kg</span>` : ""}
          <span class="tag-chip">📚 ${hub.esc(it.source)}</span>
          ${orbMeta && it.category !== "orbe" ? `<span class="badge badge-arcane" title="${hub.esc(orbMeta.desc || "")}">${orbMeta.icon} ${hub.esc(orbMeta.label)}</span>` : ""}
          ${it.isMagicItem && !it.enchantableWithOrb ? `<span class="badge badge-wax">🚫 Sem Orbe (${it.rarity === "Artefato" ? "Artefato" : "Consumível"})</span>` : ""}
          ${it.craftable ? `<span class="badge badge-emerald">🛠️ Produzível (${hub.esc(it.benchId || "Bancada")})</span>` : ""}
          ${it.attunement ? `<span class="badge badge-arcane">🔮 ${hub.esc(it.attunementNote || "Requer Sintonização")}</span>` : ""}
          ${it.cursed ? `<span class="badge badge-wax">☠️ Amaldiçoado</span>` : ""}
        </div>

        ${it.desc ? `<p style="font-size:0.86rem; line-height:1.5; margin:0 0 0.45rem;">${hub.esc(it.desc)}</p>` : ""}

        ${(it.details && it.details.length) ? `
          <ul style="margin:0 0 0.5rem 1.15rem; font-size:0.8rem;">
            ${it.details.map((d) => `<li style="margin-bottom:0.15rem;">${hub.esc(d)}</li>`).join("")}
          </ul>` : ""}

        ${it.surfaceDesc ? `
          <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.5rem;">
            <strong>👁️ Descrição Zero-Spoiler (antes de Identificar):</strong>
            <div style="font-size:0.8rem; margin-top:0.15rem;"><em>${hub.esc(it.unidentifiedName || it.subType)}</em> — ${hub.esc(it.surfaceDesc)}</div>
          </div>` : ""}

        ${!it.isReferenceOnly ? `
          <div class="inline-controls wrap no-glossary" style="margin-bottom:0.45rem; padding-top:0.35rem; border-top:1px dashed var(--border);">
            <span class="mini-label">🔗 Integrar com Geradores:</span>
            <button type="button" class="btn btn-gold btn-sm" data-mi-send-loot="1" title="Adiciona este item diretamente ao espólio no Gerador de Loot">💰 + Enviar p/ Loot</button>
            <button type="button" class="btn btn-steel btn-sm" data-mi-send-shop="1" title="Adiciona este item ao estoque da Loja ativa">🏪 + Enviar p/ Loja</button>
          </div>` : ""}

        <div class="inline-controls wrap no-glossary" style="justify-content:space-between; padding-top:0.4rem; border-top:1px dashed var(--border);">
          <div class="inline-controls wrap">
            ${it.isMagicItem ? `<button type="button" class="btn btn-ink btn-sm" data-mi-clone-hb="1">🧬 Clonar p/ Homebrew</button>` : ""}
            ${it.isHomebrew ? `
              <button type="button" class="btn btn-gold btn-sm" data-mi-edit-hb="1">✏️ Editar</button>
              <button type="button" class="btn btn-wax btn-sm" data-mi-del-hb="1">🗑️ Excluir</button>
            ` : ""}
            ${it.formulaDomain && it.formulaId ? `
              <button type="button" class="btn btn-arcane btn-sm" data-mi-qr-formula="1">📜 QR Fórmula</button>
              ${prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mi-teach-formula="1">📖 Ensinar a ${hub.esc(prof.character.name)}</button>` : ""}
            ` : ""}
          </div>

          ${!it.isReferenceOnly ? `
            <div class="inline-controls wrap">
              ${it.isMagicItem ? `
                <button type="button" class="btn btn-ink btn-sm" data-mi-qr-unid="1">📷 QR Zero-Spoiler</button>
                <button type="button" class="btn btn-arcane btn-sm" data-mi-qr="1">📷 QR Identificado</button>
                ${prof ? `<button type="button" class="btn btn-emerald btn-sm" data-mi-give-unid="1">🎁 Entregar S/ Identif.</button>` : ""}
                ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-mi-give="1">🎁 Entregar a ${hub.esc(prof.character.name)}</button>` : ""}
              ` : `
                ${it.isMaterial ? `<button type="button" class="btn btn-arcane btn-sm" data-mi-qr-unlk="1">🔓 QR Desbloquear Material</button>` : ""}
                <button type="button" class="btn btn-ink btn-sm" data-mi-qr="1">📷 Emitir QR</button>
                ${prof ? `<button type="button" class="btn btn-gold btn-sm" data-mi-give="1">🎁 Entregar a ${hub.esc(prof.character.name)}</button>` : ""}
              `}
            </div>` : `<div class="muted-note" style="font-size:0.76rem;">ℹ️ Item de referência da Oficina do Mestre.</div>`}
        </div>
      </div>`;
  }

  function bindDetailButtons(scope, it, prof, hub, onFavToggle, rootRender) {
    if (!scope || !it) return;
    const bFav = scope.querySelector("[data-mi-fav]");
    if (bFav) {
      bFav.onclick = () => {
        const added = toggleFavoriteItem(it.uid);
        bFav.textContent = added ? "⭐" : "☆";
        bFav.title = added ? "Remover dos Favoritos do Mestre" : "Favoritar item";
        hub.playSfx("click");
        hub.toast(added ? `⭐ <strong>${hub.esc(it.name)}</strong> adicionado aos Favoritos!` : `Removido dos Favoritos.`);
        if (typeof onFavToggle === "function") onFavToggle(added);
      };
    }

    const bSendLoot = scope.querySelector("[data-mi-send-loot]");
    if (bSendLoot) bSendLoot.onclick = () => sendItemToLootGenerator(it, hub);
    const bSendShop = scope.querySelector("[data-mi-send-shop]");
    if (bSendShop) bSendShop.onclick = () => sendItemToShopGenerator(it, hub);

    const bClone = scope.querySelector("[data-mi-clone-hb]");
    if (bClone) bClone.onclick = () => openHomebrewEditorModal(it.raw || it, false, rootRender, hub);
    const bEdit = scope.querySelector("[data-mi-edit-hb]");
    if (bEdit) bEdit.onclick = () => openHomebrewEditorModal(it.raw || it, true, rootRender, hub);
    const bDel = scope.querySelector("[data-mi-del-hb]");
    if (bDel) {
      bDel.onclick = () => {
        if (!global.confirm(`Excluir permanentemente o item Homebrew "${it.name}"?`)) return;
        deleteHomebrewItem(it.id);
        ui.selectedId = null;
        hub.playSfx("click");
        hub.toast(`🗑️ Item Homebrew <strong>${hub.esc(it.name)}</strong> removido.`);
        if (typeof rootRender === "function") rootRender();
      };
    }

    const bQrForm = scope.querySelector("[data-mi-qr-formula]");
    if (bQrForm) bQrForm.onclick = () => emitFormulaQr(it, hub);
    const bTeach = scope.querySelector("[data-mi-teach-formula]");
    if (bTeach) bTeach.onclick = () => teachFormulaToActiveHero(it, prof, hub);

    const bGive = scope.querySelector("[data-mi-give]");
    if (bGive) bGive.onclick = () => deliverCatalogItem(it, prof, hub, false);
    const bGiveUn = scope.querySelector("[data-mi-give-unid]");
    if (bGiveUn) bGiveUn.onclick = () => deliverCatalogItem(it, prof, hub, true);
    const bQr = scope.querySelector("[data-mi-qr]");
    if (bQr) bQr.onclick = () => hub.emitItemQr(buildInventoryPayload(it, false), `${it.subType} (${it.rarity})`);
    const bQrUn = scope.querySelector("[data-mi-qr-unid]");
    if (bQrUn) bQrUn.onclick = () => hub.emitItemQr(buildInventoryPayload(it, true), `Item Misterioso (${it.rarity})`);
    const bUnlk = scope.querySelector("[data-mi-qr-unlk]");
    if (bUnlk && it.isMaterial) bUnlk.onclick = () => hub.emitUnlockQr("material", it.materialId, it.name);
    const bExp = scope.querySelector("[data-mi-expand]");
    if (bExp) bExp.onclick = () => hub.openExpandedModal(`📦 ${it.name}`, buildItemDetailHtml(it, prof, hub, true), (mBody) => {
      bindDetailButtons(mBody, it, prof, hub, onFavToggle, rootRender);
      enhanceScope(mBody);
    });
  }

  /* --------------------------------------------------------------------------
     7. RENDER PRINCIPAL DA ABA COMPÊNDIO UNIVERSAL DE ITENS (SPLIT-SCREEN v7.3)
     -------------------------------------------------------------------------- */
  function renderItemRowHtml(it, hub) {
    const isAct = ui.selectedId === it.uid;
    const fav = isFavoriteItem(it.uid);
    const orbMeta = (it.category !== "orbe" && it.orbCategory) ? getOrbCatMeta(it.orbCategory) : null;
    const thumb = renderItemThumb(it, 36);
    return `
      <button type="button" class="gm-list-item ${isAct ? "active" : ""}" data-mi-pick="${hub.esc(it.uid)}">
        <span style="display:flex; align-items:center; gap:0.42rem; min-width:0; flex:1;">
          ${thumb}
          <span style="min-width:0;">
            <strong>${fav ? "⭐ " : ""}${it.isHomebrew ? "✨ " : ""}${(CATEGORIES[it.category] && CATEGORIES[it.category].icon) || "📦"} ${hub.esc(it.name)}</strong><br>
            <small class="muted-note">${hub.esc(it.subType)}${orbMeta ? ` • ${orbMeta.icon} ${hub.esc(orbMeta.short)}` : ""} • ${it.priceMode === "range" ? hub.esc(it.priceLabel) : (it.valuePo > 0 ? hub.fmtPo(it.valuePo) : "—")}</small>
          </span>
        </span>
        <span class="badge ${hub.getRarityBadgeClass(it.rarity)}">${hub.esc(it.rarity)}</span>
      </button>`;
  }

  function render(ctx) {
    const { prof, bodyEl, rootRender, hub } = ctx;

    if (activeListRenderer && typeof activeListRenderer.destroy === "function") {
      activeListRenderer.destroy();
      activeListRenderer = null;
    }

    const allItems = getUniversalCatalog();
    const favSet = loadFavoritesSet();
    const hbCount = loadHomebrewItems().length;
    const craftableCount = allItems.filter((x) => x.craftable).length;
    const sources = Array.from(new Set(allItems.map((x) => x.source).filter(Boolean))).sort();
    const econ = getEconomy();
    const orbCats = (econ && Array.isArray(econ.ORB_CATEGORY_ORDER)) ? econ.ORB_CATEGORY_ORDER : [];
    const orbCatMeta = (econ && econ.ORB_CATEGORIES) || {};

    let filtered = filterCatalog({
      query: ui.query,
      category: ui.category,
      rarity: ui.rarity,
      source: ui.source,
      orbCategory: ui.orbCategory,
      favoritesOnly: ui.favoritesOnly,
      attunementOnly: ui.attunementOnly,
      craftableOnly: ui.craftableOnly,
      homebrewOnly: ui.homebrewOnly
    }, allItems);

    if (!ui.favoritesOnly && favSet.size > 0) {
      const favs = [];
      const rest = [];
      filtered.forEach((it) => (favSet.has(it.uid) ? favs : rest).push(it));
      filtered = favs.concat(rest);
    }

    if (filtered.length && (!ui.selectedId || !filtered.some((x) => x.uid === ui.selectedId))) {
      ui.selectedId = filtered[0].uid;
    }

    const byUidMap = new Map(filtered.map((it) => [it.uid, it]));
    const sr = getSearch();
    const hasProgressive = Boolean(sr && typeof sr.createProgressiveRenderer === "function");

    bodyEl.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.4rem;">
          <div>
            <strong>Compêndio Universal de Itens</strong>
            <div class="muted-note" style="font-size:0.76rem;">${filtered.length.toLocaleString("pt-BR")} de ${allItems.length.toLocaleString("pt-BR")} itens exibidos • Mágicos, orbes, armas, materiais, venenos, bebidas e criações do Mestre.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-mi-new-hb" class="btn btn-emerald btn-sm">+ Novo Item</button>
            <button type="button" id="btn-mi-exp-hb" class="btn btn-ink btn-sm" title="Exportar itens criados (.json)" ${!hbCount ? "disabled" : ""}>Exportar</button>
            <button type="button" id="btn-mi-imp-hb" class="btn btn-ink btn-sm" title="Importar itens criados (.json)">Importar</button>
            <input type="file" id="inp-mi-imp-hb" accept=".json,application/json" class="hidden">
            <button type="button" id="btn-mi-reset" class="btn btn-ink btn-sm" title="Limpar filtros">↺ Filtros</button>
          </div>
        </div>

        <div class="la-gm-filter-stack">
          <div class="la-gm-filter-search">
            <input type="text" id="gm-ui-q" placeholder="Buscar por nome, efeito, essência ou subtipo..." value="${hub.esc(ui.query)}">
          </div>

          <div class="la-gm-filter-selects">
            <select id="gm-ui-cat" title="Categoria">
              <option value="all">Todas Categorias</option>
              ${CATEGORY_ORDER.map((cid) => `<option value="${cid}" ${ui.category === cid ? "selected" : ""}>${CATEGORIES[cid].label}</option>`).join("")}
            </select>
            <select id="gm-ui-orb" title="Essência de Orbe">
              <option value="all">Todas Essências</option>
              <option value="enchantable" ${ui.orbCategory === "enchantable" ? "selected" : ""}>Encantáveis c/ Orbe</option>
              <option value="ineligible" ${ui.orbCategory === "ineligible" ? "selected" : ""}>Sem Orbe</option>
              ${orbCats.map((cid) => {
                const cm = orbCatMeta[cid];
                if (!cm) return "";
                const tag = cm.d12 ? `${cm.d12}. ` : "";
                return `<option value="${cid}" ${ui.orbCategory === cid ? "selected" : ""}>${tag}${hub.esc(cm.short)}</option>`;
              }).join("")}
            </select>
            <select id="gm-ui-rar" title="Raridade">
              <option value="all">Todas Raridades</option>
              ${HB_RARITIES.map((r) => `<option value="${r}" ${ui.rarity === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
            <select id="gm-ui-src" title="Fonte / Campanha">
              <option value="all">Todas Fontes</option>
              ${sources.map((s) => `<option value="${hub.esc(s)}" ${ui.source === s ? "selected" : ""}>${hub.esc(s)}</option>`).join("")}
            </select>
          </div>

          <div class="la-gm-filter-toggles">
            <label class="check-pill" for="gm-ui-fav">
              <input type="checkbox" id="gm-ui-fav" ${ui.favoritesOnly ? "checked" : ""}>
              <span id="gm-ui-fav-lbl">Favoritos</span>
            </label>
            <label class="check-pill" for="gm-ui-hb">
              <input type="checkbox" id="gm-ui-hb" ${ui.homebrewOnly ? "checked" : ""}>
              <span>Homebrew</span>
            </label>
            <label class="check-pill" for="gm-ui-craft">
              <input type="checkbox" id="gm-ui-craft" ${ui.craftableOnly ? "checked" : ""}>
              <span>Produzíveis</span>
            </label>
            <label class="check-pill" for="gm-ui-att">
              <input type="checkbox" id="gm-ui-att" ${ui.attunementOnly ? "checked" : ""}>
              <span>Sintonização</span>
            </label>
          </div>
        </div>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col">
          <div id="mi-list-scroll" class="gm-list-scroll"></div>
        </div>

        <div id="mi-detail-col" class="gm-detail-col"></div>
      </div>`;

    const listEl = bodyEl.querySelector("#mi-list-scroll");
    const detailEl = bodyEl.querySelector("#mi-detail-col");

    const renderDetailCol = () => {
      const sel = byUidMap.get(ui.selectedId) || null;
      detailEl.innerHTML = sel
        ? buildItemDetailHtml(sel, prof, hub, false)
        : `<div class="muted-note">Selecione um item à esquerda para ver todos os detalhes.</div>`;

      if (sel) {
        bindDetailButtons(detailEl, sel, prof, hub, () => {
          const favLbl = bodyEl.querySelector("#gm-ui-fav-lbl");
          if (favLbl) favLbl.textContent = "Favoritos";
          if (ui.favoritesOnly) {
            rootRender();
            return;
          }
          const activeRow = listEl.querySelector(".gm-list-item.active");
          if (activeRow && activeRow.dataset.miPick === sel.uid) {
            const strong = activeRow.querySelector("strong");
            if (strong) {
              const icon = (CATEGORIES[sel.category] && CATEGORIES[sel.category].icon) || "📦";
              strong.textContent = `${isFavoriteItem(sel.uid) ? "⭐ " : ""}${sel.isHomebrew ? "✨ " : ""}${icon} ${sel.name}`;
            }
          }
        }, rootRender);
        enhanceScope(detailEl);
      }
    };

    if (hasProgressive) {
      activeListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: null,
        batchSize: PROGRESSIVE_BATCH,
        emptyHtml: `<div class="muted-note">${ui.homebrewOnly ? "Nenhum item Homebrew criado ainda. Clique em ✨ + Novo Homebrew no topo!" : (ui.favoritesOnly ? "Nenhum item favoritado neste filtro. Toque em ☆ no topo de qualquer item para favoritar!" : "Nenhum item encontrado para os filtros aplicados.")}</div>`,
        renderItemHtml: (it) => renderItemRowHtml(it, hub)
      });
    } else {
      const shown = filtered.slice(0, ui.limit);
      listEl.innerHTML = (shown.map((it) => renderItemRowHtml(it, hub)).join("") || `<div class="muted-note">Nenhum item encontrado para os filtros aplicados.</div>`) +
        (filtered.length > shown.length ? `<button type="button" id="btn-mi-more" class="btn btn-ink btn-sm full-width">Carregar mais (+120 • restam ${filtered.length - shown.length})</button>` : "");
      const bMore = listEl.querySelector("#btn-mi-more");
      if (bMore) bMore.onclick = () => { ui.limit += 120; rootRender(); };
    }

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-mi-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.miPick;
      listEl.querySelectorAll("[data-mi-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    bodyEl.querySelector("#btn-mi-new-hb").onclick = () => openHomebrewEditorModal(null, false, rootRender, hub);
    bodyEl.querySelector("#btn-mi-exp-hb").onclick = () => { exportHomebrewJson(); hub.playSfx("click"); hub.toast("📤 Itens Homebrew exportados em .json!"); };
    const inpImpHb = bodyEl.querySelector("#inp-mi-imp-hb");
    bodyEl.querySelector("#btn-mi-imp-hb").onclick = () => inpImpHb.click();
    inpImpHb.onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      inpImpHb.value = "";
      if (!file) return;
      try {
        const text = await file.text();
        const res = importHomebrewJsonText(text);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.toast(`📥 Importou ${res.imported} item(ns) Homebrew com sucesso!`);
        rootRender();
      } catch (err) {
        hub.playSfx("jam");
        hub.toast(`⚠️ Erro ao importar JSON: ${hub.esc(err.message)}`);
      }
    };

    hub.bindSearchKeepFocus("#gm-ui-q", (v) => { ui.query = v; ui.limit = 120; }, rootRender);
    bodyEl.querySelector("#gm-ui-cat").onchange = (e) => { ui.category = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-orb").onchange = (e) => { ui.orbCategory = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-rar").onchange = (e) => { ui.rarity = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-src").onchange = (e) => { ui.source = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-fav").onchange = (e) => { ui.favoritesOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-hb").onchange = (e) => { ui.homebrewOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-craft").onchange = (e) => { ui.craftableOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-att").onchange = (e) => { ui.attunementOnly = e.target.checked; ui.limit = 120; rootRender(); };

    bodyEl.querySelector("#btn-mi-reset").onclick = () => {
      ui.query = ""; ui.category = "all"; ui.orbCategory = "all"; ui.rarity = "all"; ui.source = "all";
      ui.favoritesOnly = false; ui.attunementOnly = false; ui.craftableOnly = false; ui.homebrewOnly = false; ui.limit = 120;
      hub.playSfx("click");
      rootRender();
    };

    renderDetailCol();
  }

  const API = {
    VERSION: "7.3.0",
    CATEGORIES,
    CATEGORY_ORDER,
    getUniversalCatalog,
    filterCatalog,
    buildInventoryPayload,
    toggleFavoriteItem,
    isFavoriteItem,
    getHomebrewItems: loadHomebrewItems,
    upsertHomebrewItem,
    deleteHomebrewItem,
    openHomebrewEditorModal,
    applyFocus,
    render
  };

  global.LIVRO_ALMA_MESTRE_ITENS = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("itens", API);
  }
})(window);
