/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 5, ENTREGA 5.4A: COMPÊNDIO UNIVERSAL DE ITENS
   Arquivo: js/ui/mestre/mestre-itens.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_ITENS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/search-engine.js (LIVRO_ALMA_SEARCH — Listas Progressivas)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/svg-tree-engine.js (LIVRO_ALMA_SVG_TREE)
     - Todos os bancos de itens carregados (DMG, Mundanos, Armas, Defesas,
       Ferramentas, Materiais, Modificações, Venenos, Herbalismo, Bombas,
       Munições e 65 Orbes Tipados)
   Novidades v6.0 (Lote 5):
     - Renderização progressiva em lotes de 60 com preservação de scroll
     - ⭐ Favoritos do Mestre (persistidos em localStorage) com filtro dedicado
     - Glossário Vivo clicável nos detalhes do item e no modal expandido
     - Método `applyFocus()` para salto direto a partir da Omnibox ou Geradores
   ============================================================================ */

(function (global) {
  "use strict";

  const PROGRESSIVE_BATCH = 60;
  const FAVORITES_STORAGE_KEY = "livro_alma_v6_master_items_favs";

  const CATEGORIES = {
    all:          { id: "all",          label: "Todas Categorias",       icon: "📦", bough: "center" },
    magico:       { id: "magico",       label: "Itens Mágicos DMG",      icon: "✨", bough: "center" },
    orbe:         { id: "orbe",         label: "Orbes de Essência (65)", icon: "🔮", bough: "center" },
    arma:         { id: "arma",         label: "Armas",                  icon: "⚔️", bough: "left" },
    defesa:       { id: "defesa",       label: "Armaduras, Esc. & Focos",icon: "🛡️", bough: "left" },
    roupa:        { id: "roupa",        label: "Roupas & Vestes",        icon: "🧥", bough: "right" },
    ferramenta:   { id: "ferramenta",   label: "Ferram. & Instrumentos", icon: "🛠️", bough: "left" },
    material:     { id: "material",     label: "Materiais (68)",         icon: "💎", bough: "left" },
    modificacao:  { id: "modificacao",  label: "Modificações (25)",      icon: "⚙️", bough: "left" },
    veneno:       { id: "veneno",       label: "Venenos & Ingredientes", icon: "☠️", bough: "right" },
    herbalismo:   { id: "herbalismo",   label: "Poções & Herbalismo",    icon: "🌿", bough: "right" },
    bomba:        { id: "bomba",        label: "Bombas, Pólvoras & Mun.",icon: "💣", bough: "right" },
    aventura:     { id: "aventura",     label: "Aventura, Pacotes & Serv.", icon: "🎒", bough: "right" },
    tesouro:      { id: "tesouro",      label: "Gemas, Arte & Mercad.",  icon: "👑", bough: "center" }
  };

  const CATEGORY_ORDER = [
    "magico", "orbe", "tesouro",
    "arma", "defesa", "ferramenta", "material", "modificacao",
    "roupa", "herbalismo", "veneno", "bomba", "aventura"
  ];

  const ui = {
    viewMode: "split", // "split" | "svg"
    query: "",
    category: "all",
    rarity: "all",
    source: "all",
    favoritesOnly: false,
    attunementOnly: false,
    selectedId: null,
    limit: 120
  };

  let activeListRenderer = null;
  let favoritesCache = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, FAVORITOS & GLOSSÁRIO VIVO
     -------------------------------------------------------------------------- */
  function getSearch()   { return global.LIVRO_ALMA_SEARCH || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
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
    ui.viewMode = "split";
    ui.query = "";
    ui.rarity = "all";
    ui.source = "all";
    ui.favoritesOnly = false;
    ui.attunementOnly = false;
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
     2. INDEXADOR UNIVERSAL DINÂMICO (LÊ TODOS OS BANCOS CARREGADOS NO APP)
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
    const econ = global.LIVRO_ALMA_ECONOMY || null;

    // 1. Itens Mágicos DMG 2024
    const dmgApi = global.LIVRO_ALMA_ITENS_MAGICOS || global.GRIMORIO_DMG_ITENS || null;
    const dmgList = (dmgApi && (Array.isArray(dmgApi.LIST) ? dmgApi.LIST : dmgApi.ITEMS)) || [];
    dmgList.forEach((it) => {
      const rar = it.rarity || it.raridade || "Incomum";
      const isCons = Boolean(it.isConsumable || it.itemType === "Poção" || it.itemType === "Pergaminho");
      const rangeText = hub ? hub.getRarityPriceRange(rar, isCons) : rar;
      push({
        uid: `dmg:${it.id || norm(it.name)}`,
        id: it.id,
        name: it.name || it.nome,
        enName: it.enName || "",
        category: "magico",
        subType: it.itemType || "Item Mágico",
        rarity: rar,
        source: "DMG 2024",
        priceMode: "range",
        priceLabel: rangeText,
        valuePo: Number(it.valuePo) || 0,
        weightKg: Number(it.weightKg) || 0.5,
        attunement: Boolean(it.attunement),
        attunementNote: it.attunementNote || (it.attunement ? "Requer Sintonização" : ""),
        cursed: Boolean(it.cursed),
        desc: it.effect || it.desc || "",
        unidentifiedName: it.unidentifiedName || "",
        surfaceDesc: it.surfaceDesc || "",
        themes: it.themes || ["implements"],
        shopTypes: ["arcano", "negro"],
        isMagicItem: true,
        isConsumable: isCons,
        invCategory: isCons ? "consumable" : "quest",
        raw: it
      });
    });

    // 2. Mundanos, Pacotes, Montarias, Bens, Serviços, Gemas, Obras de Arte & 65 Orbes
    const mundApi = global.LIVRO_ALMA_ITENS_MUNDANOS || null;
    const mundList = (mundApi && Array.isArray(mundApi.LIST)) ? mundApi.LIST : [];
    mundList.forEach((it) => {
      let cat = "aventura";
      if (it.group === "Orbe de Essência" || it.orbTier) cat = "orbe";
      else if (it.group === "Gema" || it.group === "Obra de Arte" || it.group === "Mercadoria") cat = "tesouro";
      else if (it.group === "Vestimenta" || it.invCategory === "clothing") cat = "roupa";

      const isPack = it.group === "Pacote";
      push({
        uid: `mund:${it.id}`,
        id: it.id,
        name: it.name,
        enName: it.enName || "",
        category: cat,
        subType: it.group || "Mundano",
        rarity: it.rarity || "Comum",
        source: it.orbTier ? "Campanha (Orbes)" : (it.group === "Gema" || it.group === "Obra de Arte" ? "DMG 2024" : "PHB 2024"),
        priceMode: "fixed",
        valuePo: Number(it.valuePo) || 0,
        weightKg: Number(it.weightKg) || 0,
        desc: it.desc || "",
        shopTypes: it.shopTypes || ["geral"],
        orbTier: it.orbTier || null,
        orbCategory: it.orbCategory || null,
        packId: isPack ? it.id : null,
        invCategory: it.invCategory || (cat === "roupa" ? "clothing" : "quest"),
        raw: it
      });
    });

    // 3. Armas, Armaduras, Escudos & Focos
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
      const orbCat = econ && typeof econ.resolveOrbCategoryForItem === "function" ? econ.resolveOrbCategoryForItem(w, w) : "";
      const details = [];
      if (w.damageDie) details.push(`Dano: ${w.damageDie} ${w.damageType || ""}`);
      if (w.baseMastery) details.push(`Maestria: ${w.baseMastery}`);
      if (w.baseAC || w.acBase) details.push(`CA Base: ${w.baseAC || w.acBase} (${w.armorCategory || "Armadura"})`);
      if (w.acBonus) details.push(`Bônus de CA: +${w.acBonus}`);
      if (Array.isArray(w.properties) && w.properties.length) details.push(`Propriedades: ${w.properties.join(", ")}`);
      if (orbCat) details.push(`Subtipo de Orbe: ${orbCat}`);

      push({
        uid: `arm:${kind}:${w.id}`,
        id: w.id,
        name: w.name,
        enName: w.enName || "",
        category: isDef ? "defesa" : "arma",
        subType: w.group || (isDef ? "Defesa" : "Arma"),
        rarity: "Comum",
        source: "PHB 2024 / Guia",
        priceMode: "fixed",
        valuePo: Number(w.costPo != null ? w.costPo : w.pricePo) || 0,
        weightKg: Number(w.weightKg) || 1,
        desc: w.desc || details.join(" • "),
        details,
        shopTypes: kind === "focus" ? ["arcano", "boticario"] : ["ferreiro", "armeiro"],
        invCategory: kind,
        weaponId: kind === "weapon" ? w.id : null,
        armorId: kind === "armor" ? w.id : null,
        shieldId: kind === "shield" ? w.id : null,
        focusId: kind === "focus" ? w.id : null,
        armorCategory: w.armorCategory || "",
        raw: w
      });
    });

    // 4. Ferramentas (18) & Instrumentos Musicais (10)
    const origApi = global.LIVRO_ALMA_ORIGENS || null;
    const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
    const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
    toolsList.forEach((t) => {
      push({
        uid: `tool:${t.id}`, id: t.id, name: t.name, enName: t.enName || "",
        category: "ferramenta", subType: t.category || "Ferramenta", rarity: "Comum", source: "PHB 2024",
        priceMode: "fixed", valuePo: Number(t.costPo) || 10, weightKg: Number(t.weightKg) || 1,
        desc: t.desc || `Atributo: ${t.attr || "DES"} • CD Utilizar: ${t.utilizeCD || 10}`,
        shopTypes: ["ferreiro", "geral", "boticario"], invCategory: "tool", toolId: t.id, raw: t
      });
    });
    instsList.forEach((i) => {
      push({
        uid: `inst:${i.id}`, id: i.id, name: i.name, enName: i.enName || "",
        category: "ferramenta", subType: "Instrumento Musical", rarity: "Comum", source: "PHB 2024",
        priceMode: "fixed", valuePo: Number(i.costPo) || 30, weightKg: Number(i.weightKg) || 1,
        desc: i.desc || "Instrumento musical (Atuação / Foco de Bardo).",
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
        source: "Campanha (Materiais)", priceMode: "fixed", valuePo: Math.max(5, Math.round((Number(m.costMult) || 1) * 25)),
        weightKg: 2,
        desc: m.description || m.shortDesc || "",
        details: [`Tier ${m.tier} • Bônus: ${m.bonus >= 0 ? "+" : ""}${m.bonus || 0} • Multiplicador PDE: ${m.costMult}× • Dureza: ${m.hardness || "d6"}`, ...effLines],
        shopTypes: ["ferreiro", "negro", "arcano"],
        isMaterial: true, materialId: m.id, matTier: m.tier, invCategory: "material", raw: m
      });
    });

    // 6. 25 Modificações Estruturais (Oficina NPC)
    const modApi = global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null;
    const modsList = (modApi && Array.isArray(modApi.LIST)) ? modApi.LIST : [];
    modsList.forEach((m) => {
      push({
        uid: `mod:${m.id}`, id: m.id, name: m.name, enName: "",
        category: "modificacao", subType: m.compatLabel || "Modificação NPC", rarity: (Number(m.costPo) || 0) >= 100 ? "Raro" : "Incomum",
        source: "Campanha (Oficina NPC)", priceMode: "fixed", valuePo: Number(m.costPo) || 0, weightKg: 0,
        desc: m.effect || m.description || "",
        details: [m.description && m.description !== m.effect ? m.description : "", `Compatibilidade: ${m.compatLabel || "Armas"}`].filter(Boolean),
        shopTypes: ["ferreiro", "armeiro"], isReferenceOnly: true, raw: m
      });
    });

    // 7. 30 Venenos + 30 Ingredientes Especiais
    const venApi = global.LIVRO_ALMA_VENENOS || null;
    if (venApi) {
      (venApi.LIST || []).forEach((v) => {
        const rar = v.pricePo >= 1500 ? "Muito Raro" : (v.pricePo >= 500 ? "Raro" : (v.pricePo >= 150 ? "Incomum" : "Comum"));
        push({
          uid: `ven:${v.id}`, id: v.id, name: `${v.isIllegal ? "⚠️ " : ""}${v.name}`, enName: "",
          category: "veneno", subType: v.isIllegal ? `Veneno Ilegal (G${v.illegalDegree})` : "Veneno Legal",
          rarity: rar, source: "Campanha (Venenos)", priceMode: "fixed", valuePo: Number(v.pricePo) || 50, weightKg: 0.1,
          desc: v.effect || "",
          details: [
            `CD Destilação: ${v.craftDC} • Tempo: ${v.craftTimeLabel || "1h"}`,
            `Ingrediente Especial: ${v.specialIngredientName || "—"}`,
            ...(v.isIllegal ? [`⚠️ ILEGAL Grau ${v.illegalDegree}: Multa 10× = ${(v.finePo || 0).toLocaleString("pt-BR")} po!`] : [])
          ],
          shopTypes: v.isIllegal ? ["negro"] : ["boticario", "negro"],
          isPoison: true, poisonId: v.id, isIllegal: Boolean(v.isIllegal), invCategory: "consumable", raw: v
        });
      });
      (venApi.SPECIAL_INGREDIENTS || []).forEach((ing) => {
        push({
          uid: `ving:${ing.id}`, id: ing.id, name: ing.name, enName: "",
          category: "veneno", subType: "Ingrediente Toxicológico", rarity: (Number(ing.costPo) || 0) >= 150 ? "Raro" : "Incomum",
          source: "Campanha (Venenos)", priceMode: "fixed", valuePo: Number(ing.costPo) || 25, weightKg: 0.1,
          desc: ing.source || "Ingrediente especial de criatura para destilação de venenos.",
          shopTypes: ["boticario", "negro"], invCategory: "material", subTypeInv: "poison_ingredient", raw: ing
        });
      });
    }

    // 8. Receitas de Herbalismo & Ramos
    const herbApi = global.LIVRO_ALMA_HERBALISMO || null;
    const herbRecipes = herbApi ? (herbApi.LIST || herbApi.RECIPES || herbApi.RECIPES_DB || []) : [];
    herbRecipes.forEach((r) => {
      const rar = (Number(r.pricePo) || 0) >= 1000 ? "Muito Raro" : ((Number(r.pricePo) || 0) >= 300 ? "Raro" : ((Number(r.pricePo) || 0) >= 100 ? "Incomum" : "Comum"));
      push({
        uid: `herb:${r.id}`, id: r.id, name: r.name, enName: "",
        category: "herbalismo", subType: r.scope || "Herbalismo", rarity: rar,
        source: "Campanha (Herbalismo)", priceMode: "fixed", valuePo: Number(r.pricePo) || 25, weightKg: 0.25,
        desc: r.effect || "",
        details: [
          herbApi && typeof herbApi.formatIngredientsText === "function" ? `Ramos: ${herbApi.formatIngredientsText(r.ingredients)}` : "",
          r.craftDC ? `CD Estudo: ${r.craftDC}` : ""
        ].filter(Boolean),
        shopTypes: ["boticario", "geral"], invCategory: "consumable", raw: r
      });
    });

    // 9. Bombas (18), Pólvoras (11) & Munições
    const bombApi = global.LIVRO_ALMA_BOMBAS || null;
    if (bombApi) {
      (bombApi.BOMBS_DB || []).forEach((b) => {
        push({
          uid: `bomb:${b.id}`, id: b.id, name: b.name, enName: "",
          category: "bomba", subType: "Bomba Alquímica", rarity: (Number(b.pricePo) || 0) >= 200 ? "Raro" : "Incomum",
          source: "Campanha (Bombas)", priceMode: "fixed", valuePo: Number(b.pricePo) || 50, weightKg: 0.5,
          desc: b.effect || "",
          details: [`Raio: ${b.radiusM} m • TR ${b.save} • CD Montagem: ${b.craftDC}`, `Componentes: ${b.recipe || ""}`],
          shopTypes: ["armeiro", "negro", "boticario"], invCategory: "consumable", raw: b
        });
      });
      (bombApi.BOMB_POWDERS || []).forEach((p) => {
        push({
          uid: `pow:${p.id}`, id: p.id, name: p.name, enName: "",
          category: "bomba", subType: "Pólvora Especial", rarity: p.id === "negra" ? "Comum" : "Incomum",
          source: "Campanha (Pólvoras)", priceMode: "fixed", valuePo: Number(p.costPo10) || 20, weightKg: 0.5,
          desc: p.effect || p.summary || "",
          shopTypes: ["armeiro", "negro"], invCategory: "ammo", powderId: p.id, raw: p
        });
      });
    }

    const oficData = global.LIVRO_ALMA_OFICINA_DATA || null;
    if (oficData) {
      (oficData.AMMO_BASE_DB || []).forEach((a) => {
        push({
          uid: `ammo:${a.id}`, id: a.id, name: a.name, enName: "",
          category: "bomba", subType: "Munição Base", rarity: "Comum", source: "PHB 2024",
          priceMode: "fixed", valuePo: Number(a.costPo) || 1, weightKg: Number(a.weightKg) || 0.5,
          desc: a.note || "", shopTypes: ["armeiro", "ferreiro", "geral"], invCategory: "ammo", ammoTypeId: a.id, raw: a
        });
      });
      (oficData.AMMO_MODS_DB || []).filter((m) => m.id !== "comum").forEach((m) => {
        push({
          uid: `ammod:${m.id}`, id: m.id, name: m.name, enName: "",
          category: "bomba", subType: "Modificação de Munição", rarity: "Incomum", source: "Campanha (Oficina)",
          priceMode: "fixed", valuePo: Number(m.costPo) || 5, weightKg: 0.25,
          desc: m.summary || "", shopTypes: ["armeiro", "negro"], invCategory: "ammo", raw: m
        });
      });
      if (oficData.OIL_ITEM) {
        push({
          uid: `oil:${oficData.OIL_ITEM.id}`, id: oficData.OIL_ITEM.id, name: oficData.OIL_ITEM.name, enName: "",
          category: "aventura", subType: "Manutenção", rarity: "Comum", source: "Campanha (Oficina)",
          priceMode: "fixed", valuePo: Number(oficData.OIL_ITEM.costPo) || 1, weightKg: Number(oficData.OIL_ITEM.weightKg) || 0.25,
          desc: oficData.OIL_ITEM.description || "", shopTypes: ["ferreiro", "geral"], invCategory: "consumable", raw: oficData.OIL_ITEM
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
      if (f.attunementOnly && !it.attunement) return false;
      if (f.shopType && f.shopType !== "all" && !(Array.isArray(it.shopTypes) && it.shopTypes.includes(f.shopType))) return false;
      if (q) {
        const hay = norm(`${it.name} ${it.enName} ${it.subType} ${it.rarity} ${it.source} ${it.desc} ${(it.details || []).join(" ")}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* --------------------------------------------------------------------------
     3. CONSTRUÇÃO DE PAYLOAD PARA ENTREGA DIRETA OU QR
     -------------------------------------------------------------------------- */
  function buildInventoryPayload(it, unidentifiedMode) {
    if (it.isMagicItem && unidentifiedMode && global.LIVRO_ALMA_ITENS_MAGICOS && typeof global.LIVRO_ALMA_ITENS_MAGICOS.toUnidentifiedLootEntry === "function") {
      const unid = global.LIVRO_ALMA_ITENS_MAGICOS.toUnidentifiedLootEntry(it.raw);
      if (unid) return unid;
    }
    const base = {
      name: it.name,
      category: it.invCategory || "quest",
      qty: 1,
      weightKg: Number(it.weightKg) || 0.25,
      valuePo: it.priceMode === "range" ? 0 : (Number(it.valuePo) || 0),
      desc: `[${it.rarity} • ${it.subType}] ${it.desc || ""}`
    };
    if (it.packId) base.packId = it.packId;
    if (it.weaponId) { base.weaponId = it.weaponId; base.nonStackable = true; }
    if (it.armorId)  { base.armorId = it.armorId; base.armorCategory = it.armorCategory || ""; base.nonStackable = true; }
    if (it.shieldId) { base.shieldId = it.shieldId; base.nonStackable = true; }
    if (it.focusId)  { base.focusId = it.focusId; base.nonStackable = true; }
    if (it.toolId)   { base.toolId = it.toolId; base.subType = "tool"; }
    if (it.instrumentId) { base.instrumentId = it.instrumentId; base.subType = "instrument"; }
    if (it.isMaterial) { base.subType = "raw_material"; base.materialId = it.materialId; base.category = "material"; }
    if (it.isPoison) { base.subType = "poison_dose"; base.poisonId = it.poisonId; base.isIllegal = it.isIllegal; }
    if (it.subTypeInv) base.subType = it.subTypeInv;
    if (it.powderId) { base.subType = "powder"; base.powderId = it.powderId; base.qty = 10; }
    if (it.ammoTypeId) { base.ammoTypeId = it.ammoTypeId; }
    return base;
  }

  function deliverCatalogItem(it, prof, hub, unidentifiedMode) {
    const econ = global.LIVRO_ALMA_ECONOMY || null;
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

  /* --------------------------------------------------------------------------
     4. PAINEL DE DETALHES (COM FAVORITO & GLOSSÁRIO VIVO) + CONSTELAÇÃO SVG
     -------------------------------------------------------------------------- */
  function buildItemDetailHtml(it, prof, hub, hideExpand) {
    const rarCls = hub.getRarityBadgeClass(it.rarity);
    const priceText = it.priceMode === "range"
      ? `Faixa: ${it.priceLabel}`
      : (it.valuePo > 0 ? hub.fmtPo(it.valuePo) : "Sem valor fixo");
    const isFav = isFavoriteItem(it.uid);

    return `
      <div class="gm-stat-panel">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div class="inline-controls" style="gap:0.35rem; align-items:flex-start;">
            <button type="button" class="btn btn-ink btn-sm no-glossary" style="padding:0.12rem 0.38rem; min-height:30px;" data-mi-fav="${hub.esc(it.uid)}" title="${isFav ? "Remover dos Favoritos do Mestre" : "Favoritar item"}">${isFav ? "⭐" : "☆"}</button>
            <div>
              <h3>${(CATEGORIES[it.category] && CATEGORIES[it.category].icon) || "📦"} ${hub.esc(it.name)}</h3>
              ${it.enName ? `<div class="muted-note" style="font-size:0.77rem;"><em>${hub.esc(it.enName)}</em></div>` : ""}
            </div>
          </div>
          <div class="inline-controls wrap no-glossary">
            <span class="badge ${rarCls}">${hub.esc(it.rarity)}</span>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-mi-expand="1">⛶ Expandir</button>` : ""}
          </div>
        </div>

        <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
          <span class="badge badge-ink">${hub.esc(it.subType)}</span>
          <span class="badge badge-gold">💰 ${hub.esc(priceText)}</span>
          ${it.weightKg > 0 ? `<span class="tag-chip">⚖️ ${it.weightKg} kg</span>` : ""}
          <span class="tag-chip">📚 ${hub.esc(it.source)}</span>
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
          <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; padding-top:0.4rem; border-top:1px dashed var(--border);">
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
          </div>` : `<div class="muted-note" style="font-size:0.76rem;">ℹ️ Item de referência da Oficina NPC (aplicado em equipamentos no balcão de serviços).</div>`}
      </div>`;
  }

  function bindDetailButtons(scope, it, prof, hub, onFavToggle) {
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
      bindDetailButtons(mBody, it, prof, hub, onFavToggle);
      enhanceScope(mBody);
    });
  }

  function renderSvgConstellation(allItems, prof, bodyEl, rootRender, hub) {
    const svgEngine = global.LIVRO_ALMA_SVG_TREE;
    if (!svgEngine) { ui.viewMode = "split"; rootRender(); return; }

    const counts = {};
    CATEGORY_ORDER.forEach((cid) => { counts[cid] = 0; });
    allItems.forEach((it) => { if (counts[it.category] != null) counts[it.category] += 1; });

    const W = 1600;
    const H = 1040;
    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };

    const root = addNode({
      id: "mi_root", x: 800, y: 920, r: 30, bough: "root", alwaysVisible: true, status: "reached",
      icon: "📦", badge: `${allItems.length}`, shortLabel: "Compêndio",
      title: `Compêndio Universal (${allItems.length} Itens)`,
      subtitle: "13 Categorias unificadas de todo o Livro da Alma",
      desc: "Clique em qualquer categoria para inspecionar seu resumo e abrir filtrada no Split-Screen."
    });

    const leftCats = CATEGORY_ORDER.filter((c) => CATEGORIES[c].bough === "left");
    const centerCats = CATEGORY_ORDER.filter((c) => CATEGORIES[c].bough === "center");
    const rightCats = CATEGORY_ORDER.filter((c) => CATEGORIES[c].bough === "right");

    const buildCatNode = (cid, x, y, bough) => {
      const cm = CATEGORIES[cid];
      const cnt = counts[cid] || 0;
      const sample = allItems.filter((it) => it.category === cid).slice(0, 6);
      return addNode({
        id: `micat_${cid}`, x, y, r: 22, bough, status: cnt > 0 ? "reached" : "future",
        icon: cm.icon, badge: `${cnt}`, shortLabel: cm.label.slice(0, 15),
        title: `${cm.icon} ${cm.label} (${cnt} itens)`,
        subtitle: "Clique abaixo para abrir esta categoria no Split-Screen",
        desc: sample.length ? `Exemplos: ${sample.map((s) => s.name).join(" • ")}` : "Nenhum item carregado nesta categoria.",
        actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-svg-open-cat="${cid}">🔍 Abrir ${hub.esc(cm.label)} no Split-Screen</button>`
      });
    };

    leftCats.forEach((cid, i) => {
      const nx = 340 - (i % 2) * 155;
      const ny = 735 - Math.floor(i / 2) * 195;
      const n = buildCatNode(cid, nx, ny, "left");
      edges.push({ fromId: root.id, toId: n.id, bough: "left", state: "active", curve: "organic" });
    });

    centerCats.forEach((cid, i) => {
      const nx = 800 + (i === 0 ? 0 : (i % 2 === 1 ? -140 : 140));
      const ny = 720 - i * 165;
      const n = buildCatNode(cid, nx, ny, "center");
      edges.push({ fromId: root.id, toId: n.id, bough: "center", state: "active", curve: "vertical" });
    });

    rightCats.forEach((cid, i) => {
      const nx = 1260 + (i % 2) * 155;
      const ny = 735 - Math.floor(i / 2) * 195;
      const n = buildCatNode(cid, nx, ny, "right");
      edges.push({ fromId: root.id, toId: n.id, bough: "right", state: "active", curve: "organic" });
    });

    bodyEl.innerHTML = `<div id="gm-itens-svg-host"></div>`;
    svgEngine.mount(bodyEl.querySelector("#gm-itens-svg-host"), {
      treeId: "mestre_compendio_itens",
      width: W, height: H, heightPx: 540,
      boughs: [
        { id: "left",   label: "Armamentos & Ofício",   shortLabel: "Armamentos", icon: "⚔️", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: leftCats.reduce((s, c) => s + counts[c], 0), labelPos: { x: 350, y: 885 }, focusCam: { x: 250, y: -60, scale: 1.4 } },
        { id: "center", label: "Mágicos, Orbes & Arte", shortLabel: "Mágicos",    icon: "✨", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: centerCats.reduce((s, c) => s + counts[c], 0), labelPos: { x: 800, y: 855 }, focusCam: { x: -320, y: -60, scale: 1.35 } },
        { id: "right",  label: "Consumíveis & Aventura",shortLabel: "Aventura",   icon: "🧪", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: rightCats.reduce((s, c) => s + counts[c], 0), labelPos: { x: 1250, y: 885 }, focusCam: { x: -910, y: -60, scale: 1.4 } }
      ],
      nodes, edges,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-mi-vm="split">📋 Split-Screen</button>
        <button type="button" class="st-hud-btn active" data-mi-vm="svg">🌳 Constelação SVG</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-mi-vm]").forEach((b) => { b.onclick = () => { ui.viewMode = b.dataset.miVm; hub.playSfx("click"); rootRender(); }; });
      },
      bindInspector: (inspEl) => {
        inspEl.querySelectorAll("[data-svg-open-cat]").forEach((b) => {
          b.onclick = () => { ui.category = b.dataset.svgOpenCat; ui.viewMode = "split"; ui.limit = 120; hub.playSfx("click"); rootRender(); };
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DA ABA COMPÊNDIO UNIVERSAL DE ITENS (v6.0)
     -------------------------------------------------------------------------- */
  function renderItemRowHtml(it, hub) {
    const isAct = ui.selectedId === it.uid;
    const fav = isFavoriteItem(it.uid);
    return `
      <button type="button" class="gm-list-item ${isAct ? "active" : ""}" data-mi-pick="${hub.esc(it.uid)}">
        <span style="min-width:0;">
          <strong>${fav ? "⭐ " : ""}${(CATEGORIES[it.category] && CATEGORIES[it.category].icon) || "📦"} ${hub.esc(it.name)}</strong><br>
          <small class="muted-note">${hub.esc(it.subType)} • ${it.priceMode === "range" ? hub.esc(it.priceLabel) : (it.valuePo > 0 ? hub.fmtPo(it.valuePo) : "—")}</small>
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

    if (ui.viewMode === "svg" && global.LIVRO_ALMA_SVG_TREE) {
      renderSvgConstellation(allItems, prof, bodyEl, rootRender, hub);
      return;
    }

    const favSet = loadFavoritesSet();
    const sources = Array.from(new Set(allItems.map((x) => x.source).filter(Boolean))).sort();
    let filtered = filterCatalog({
      query: ui.query,
      category: ui.category,
      rarity: ui.rarity,
      source: ui.source,
      favoritesOnly: ui.favoritesOnly,
      attunementOnly: ui.attunementOnly
    }, allItems);

    // Ordenação prioritária: favoritos do Mestre sempre no topo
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
        <div class="box-header" style="margin-bottom:0.2rem;">
          <div>
            <strong>📦 Compêndio Universal de Itens (${allItems.length} indexados • ${filtered.length} no filtro)</strong>
            <div class="muted-note" style="font-size:0.76rem;">Unifica DMG Mágicos, 65 Orbes Tipados, Armas, Defesas, Roupas, Materiais, Modificações, Venenos, Herbalismo, Bombas, Mundanos, Gemas e Obras de Arte.</div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-mi-reset" class="btn btn-ink btn-sm" title="Limpar filtros">↺ Filtros</button>
            <div class="segmented">
              <button type="button" class="seg-btn active" data-mi-vm="split">📋 Split-Screen</button>
              <button type="button" class="seg-btn" data-mi-vm="svg">🌳 Mapa SVG</button>
            </div>
          </div>
        </div>

        <div class="shelf-controls-row" style="margin-top:0.35rem;">
          <input type="text" id="gm-ui-q" placeholder="🔍 Buscar em todos os itens (PT/EN, efeito, subtipo)..." value="${hub.esc(ui.query)}">
          <select id="gm-ui-cat">
            <option value="all">Todas Categorias (${allItems.length})</option>
            ${CATEGORY_ORDER.map((cid) => {
              const cnt = allItems.filter((x) => x.category === cid).length;
              return `<option value="${cid}" ${ui.category === cid ? "selected" : ""}>${CATEGORIES[cid].icon} ${CATEGORIES[cid].label} (${cnt})</option>`;
            }).join("")}
          </select>
          <select id="gm-ui-rar">
            <option value="all">Todas Raridades</option>
            ${["Comum", "Incomum", "Raro", "Muito Raro", "Lendário", "Artefato"].map((r) => `<option value="${r}" ${ui.rarity === r ? "selected" : ""}>${r}</option>`).join("")}
          </select>
          <select id="gm-ui-src">
            <option value="all">Todas Fontes</option>
            ${sources.map((s) => `<option value="${hub.esc(s)}" ${ui.source === s ? "selected" : ""}>${hub.esc(s)}</option>`).join("")}
          </select>
        </div>

        <div class="tactical-checks" style="margin-top:0.35rem;">
          <label class="check-pill" for="gm-ui-fav">
            <input type="checkbox" id="gm-ui-fav" ${ui.favoritesOnly ? "checked" : ""}>
            <span id="gm-ui-fav-lbl">⭐ Favoritos (${favSet.size})</span>
          </label>
          <label class="check-pill" for="gm-ui-att">
            <input type="checkbox" id="gm-ui-att" ${ui.attunementOnly ? "checked" : ""}>
            <span>🔮 Requer Sintonização</span>
          </label>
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
          if (favLbl) favLbl.textContent = `⭐ Favoritos (${loadFavoritesSet().size})`;
          if (ui.favoritesOnly) {
            rootRender();
            return;
          }
          // Atualiza o destaque visual na linha correspondente sem perder o scroll da lista
          const activeRow = listEl.querySelector(".gm-list-item.active");
          if (activeRow && activeRow.dataset.miPick === sel.uid) {
            const strong = activeRow.querySelector("strong");
            if (strong) {
              const icon = (CATEGORIES[sel.category] && CATEGORIES[sel.category].icon) || "📦";
              strong.textContent = `${isFavoriteItem(sel.uid) ? "⭐ " : ""}${icon} ${sel.name}`;
            }
          }
        });
        enhanceScope(detailEl);
      }
    };

    if (hasProgressive) {
      activeListRenderer = sr.createProgressiveRenderer({
        items: filtered,
        container: listEl,
        scrollRoot: listEl,
        batchSize: PROGRESSIVE_BATCH,
        emptyHtml: `<div class="muted-note">${ui.favoritesOnly ? "Nenhum item favoritado neste filtro. Toque em ☆ no topo de qualquer item para favoritar!" : "Nenhum item encontrado para os filtros aplicados."}</div>`,
        renderItemHtml: (it) => renderItemRowHtml(it, hub)
      });
    } else {
      const shown = filtered.slice(0, ui.limit);
      listEl.innerHTML = (shown.map((it) => renderItemRowHtml(it, hub)).join("") || `<div class="muted-note">Nenhum item encontrado para os filtros aplicados.</div>`) +
        (filtered.length > shown.length ? `<button type="button" id="btn-mi-more" class="btn btn-ink btn-sm full-width">Carregar mais (+120 • restam ${filtered.length - shown.length})</button>` : "");
      const bMore = listEl.querySelector("#btn-mi-more");
      if (bMore) bMore.onclick = () => { ui.limit += 120; rootRender(); };
    }

    // Delegação única preserva o scroll da lista ao navegar pelos lotes progressivos
    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-mi-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.miPick;
      listEl.querySelectorAll("[data-mi-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    bodyEl.querySelectorAll("[data-mi-vm]").forEach((b) => { b.onclick = () => { ui.viewMode = b.dataset.miVm; hub.playSfx("click"); rootRender(); }; });
    hub.bindSearchKeepFocus("#gm-ui-q", (v) => { ui.query = v; ui.limit = 120; }, rootRender);
    bodyEl.querySelector("#gm-ui-cat").onchange = (e) => { ui.category = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-rar").onchange = (e) => { ui.rarity = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-src").onchange = (e) => { ui.source = e.target.value; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-fav").onchange = (e) => { ui.favoritesOnly = e.target.checked; ui.limit = 120; rootRender(); };
    bodyEl.querySelector("#gm-ui-att").onchange = (e) => { ui.attunementOnly = e.target.checked; ui.limit = 120; rootRender(); };

    bodyEl.querySelector("#btn-mi-reset").onclick = () => {
      ui.query = ""; ui.category = "all"; ui.rarity = "all"; ui.source = "all";
      ui.favoritesOnly = false; ui.attunementOnly = false; ui.limit = 120;
      hub.playSfx("click");
      rootRender();
    };

    renderDetailCol();
  }

  const API = {
    CATEGORIES,
    CATEGORY_ORDER,
    getUniversalCatalog,
    filterCatalog,
    buildInventoryPayload,
    toggleFavoriteItem,
    isFavoriteItem,
    applyFocus,
    render
  };

  global.LIVRO_ALMA_MESTRE_ITENS = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("itens", API);
  }
})(window);
