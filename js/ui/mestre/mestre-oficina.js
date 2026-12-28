/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 2, ENTREGA 2.3: CALCULADORA DE ENCOMENDAS (MESTRE)
   Arquivo: js/ui/mestre/mestre-oficina.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_OFICINA
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — CSPRNG Zero Viés)
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/itens-magicos/registro-itens-magicos.js (LIVRO_ALMA_REGISTRO_ITENS_MAGICOS)
     - data/armas/registro.js (GRIMORIO_ARMAS / GRIMORIO_DEFESAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/oficina/focos-municoes.js (GRIMORIO_FOCOS_MUNICOES)
   ============================================================================ */

(function (global) {
  "use strict";

  const ARMOR_COMPATIBLE_MOD_IDS = [
    "estrutura_leve", "estrutura_ocultavel", "amalgama",
    "desacoplamento", "usuario_preferido", "compartimento_secreto"
  ];

  const SHIELD_COMPATIBLE_MOD_IDS = [
    "estrutura_leve", "estrutura_ocultavel", "protese", "amalgama",
    "desacoplamento", "usuario_preferido", "compartimento_secreto",
    "dano_extra", "maestria_adicional", "maestria_reconfigurada",
    "remocao_maestria", "retorno", "arremesso", "ferramenta_integrada"
  ];

  const FALLBACK_MASTERIES = [
    "Ágil", "Afligir", "Crítico", "Defletir", "Derrubar", "Empurrar",
    "Garra", "Lentidão", "Raspar", "Sangramento", "Trespassar"
  ];

  const ENCHANT_TIER_TO_RARITY = {
    comum: "Comum",
    incomum: "Incomum",
    raro: "Raro",
    muito_raro: "Muito Raro",
    lendario: "Lendário"
  };

  const CUSTOM_KIND_OPTIONS = [
    { id: "weapon",   label: "⚔️ Arma",                defaultMat: "ferro" },
    { id: "armor",    label: "🛡️ Armadura Média",      defaultMat: "ferro", armorCategory: "Média" },
    { id: "armor_l",  label: "🥋 Armadura Leve",       defaultMat: "couro", armorCategory: "Leve" },
    { id: "armor_h",  label: "🏰 Armadura Pesada",     defaultMat: "ferro", armorCategory: "Pesada" },
    { id: "shield",   label: "🛡️ Escudo",              defaultMat: "ferro" },
    { id: "focus",    label: "🔮 Foco de Conjuração",  defaultMat: "carvalho" },
    { id: "clothing", label: "🧥 Veste / Capa / Bota", defaultMat: "tecido" },
    { id: "wonder",   label: "✨ Item Permanente",     defaultMat: "tecido" }
  ];

  const ui = {
    // Fonte da peça alvo: "custom" (avulso/catálogo) | "hero" (item do herói ativo)
    targetSource: "custom",
    heroItemId: null,
    catalogPickId: "",
    customName: "Espada Longa",
    customKind: "weapon",
    customBasePde: 15,
    customBaseMatId: "ferro",
    customWeightKg: 1.5,
    customWearPenalty: -2,

    // Taxa & Modificadores Táticos da Encomenda
    serviceFeePct: 10,
    supplied: false,
    hasHelper: false,
    hasCourier: false,
    isHaste: false,
    chargeActiveHero: false,

    // Aba de serviço ativa
    activeService: "srv-forjar", // srv-forjar | srv-modificar | srv-encantar | srv-municao | srv-ferramentas

    // 1. Materiais
    matMode: "replace", // replace | join
    matFamilyFilter: "ALL",
    matTierFilter: "ALL",
    matSearch: "",
    selectedMaterialId: "aco",
    selectedElementiumType: "Fogo",
    duploHalfPde: false,

    // 2. Modificações (25 PDE)
    modSearch: "",
    selectedModId: "estrutura_leve",
    modExtraDmgType: "Perfurante",
    modSelectedMastery: "Crítico",
    modRemovalChoice: "dice",
    modToolName: "Pé de cabra",
    modBayonetId: "adaga",

    // 3. Encantar (65 Orbes 12+1 + 800+ Catálogo)
    selectedEnchantId: "incomum",
    enchantCatalogSearch: "",
    selectedEnchantRecipeId: "",
    enchantName: "",
    enchantDesc: "",

    // 4. Munições, Pólvoras & Reparo
    shopCategory: "repair", // repair | craft_ammo | ammo | ammomod | powder | oil
    selectedShopItemId: "flecha",
    shopQty: 1,
    craftAmmoTypeId: "flecha",
    craftAmmoMatId: "ferro",
    craftAmmoModId: "comum",
    craftAmmoColossal: false,
    craftAmmoBatches: 1,

    // 5. Ferramentas & Instrumentos
    gearSubTab: "tools", // tools | instruments
    selectedToolId: "ferramentas_ferreiro",
    selectedInstrumentId: "inst_alaude",
    selectedGearMatId: "ferro",

    // Último teste de Obra-Prima do Mestre
    lastMasterworkRoll: null
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getHub()      { return global.LIVRO_ALMA_MESTRE_HUB || null; }
  function getMagicReg() { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getDefesas()  { return global.GRIMORIO_DEFESAS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getModsApi()  { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getFocAmmo()  { return global.GRIMORIO_FOCOS_MUNICOES || null; }
  function getOficData() { return global.LIVRO_ALMA_OFICINA_DATA || global.GRIMORIO_REGRAS || {}; }
  function getOrigApi()  { return global.LIVRO_ALMA_ORIGENS || global.LIVRO_ALMA_CLASSES || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const num = Math.round((Number(val) || 0) * 100) / 100;
    return `${num.toLocaleString("pt-BR")} po`;
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const hub = getHub();
    if (hub && typeof hub.playSfx === "function") { hub.playSfx(name); return; }
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const hub = getHub();
    if (hub && typeof hub.toast === "function") { hub.toast(html, ms); return; }
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function rollDie(sides) {
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(sides);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(sides);
    return Math.floor(Math.random() * (Number(sides) || 20)) + 1;
  }

  function getOrbCatMeta(catId) {
    const econ = getEconomy();
    if (catId && econ && econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[catId]) return econ.ORB_CATEGORIES[catId];
    const reg = getMagicReg();
    if (catId && reg && reg.ESSENCE_ORB_CATEGORIES && reg.ESSENCE_ORB_CATEGORIES[catId]) return reg.ESSENCE_ORB_CATEGORIES[catId];
    return {
      id: catId || "universal",
      label: catId ? String(catId) : "Inelegível",
      short: catId ? String(catId) : "Inelegível",
      icon: "🔮",
      requiresMetalTier: false,
      desc: ""
    };
  }

  function checkTargetEnchantable(invItem, def) {
    const econ = getEconomy();
    if (econ && typeof econ.checkItemEnchantable === "function") {
      return econ.checkItemEnchantable(invItem, def);
    }
    const reg = getMagicReg();
    if (reg && typeof reg.resolveEssenceOrbCategory === "function") {
      const res = reg.resolveEssenceOrbCategory(Object.assign({}, def || {}, invItem || {}));
      return {
        ok: Boolean(res && res.eligible),
        eligible: Boolean(res && res.eligible),
        reason: res ? res.reason : "invalid",
        categoryId: res && res.eligible ? res.categoryId : null,
        category: res && res.eligible ? res.category : null,
        message: (res && res.message) || ""
      };
    }
    return { ok: true, eligible: true, reason: "ok", categoryId: "orb_artifice", category: getOrbCatMeta("orb_artifice"), message: "" };
  }

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO DA PEÇA-ALVO (HERÓI ATIVO OU ORÇAMENTO AVULSO/CATÁLOGO)
     -------------------------------------------------------------------------- */
  function getBaseCatalogList() {
    const list = [];
    const seen = new Set();
    const pushItem = (it, fallbackKind) => {
      if (!it || !it.id || seen.has(it.id)) return;
      seen.add(it.id);
      list.push(Object.assign({ itemKind: it.itemKind || fallbackKind }, it));
    };

    const armApi = getArmas();
    if (armApi) {
      const allA = typeof armApi.getAll === "function" ? armApi.getAll() : (Array.isArray(armApi.LIST) ? armApi.LIST : []);
      allA.forEach((it) => pushItem(it, "weapon"));
    }
    const defApi = getDefesas();
    if (defApi) {
      const allD = typeof defApi.getAll === "function" ? defApi.getAll() : (Array.isArray(defApi.LIST) ? defApi.LIST : []);
      allD.forEach((it) => pushItem(it, it.group === "Escudos" ? "shield" : (it.group === "Focos" ? "focus" : "armor")));
    }

    return list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
  }

  function getWorkableHeroItems(prof) {
    if (!prof || !prof.inventory || !Array.isArray(prof.inventory.items)) return [];
    const econ = getEconomy();
    return prof.inventory.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (econ && typeof econ.isConsumableItem === "function" && econ.isConsumableItem(it)) return false;
      if (["material", "consumable", "ammo", "bomb"].includes(it.category)) return false;
      if (it.subType && ["raw_material", "essence_orb", "herb", "poison_ingredient", "poison_dose", "oil", "powder", "alcoholic_drink"].includes(it.subType)) {
        return false;
      }
      return true;
    });
  }

  function resolveCatalogDefFromHeroItem(invItem) {
    if (!invItem) return null;
    const armApi = getArmas();
    const econ = getEconomy();
    const refId = invItem.weaponId || invItem.armorId || invItem.shieldId || invItem.focusId;
    let def = null;
    if (armApi && refId) {
      if (typeof armApi.resolveItem === "function") def = armApi.resolveItem(refId);
      else if (typeof armApi.getById === "function") def = armApi.getById(refId);
    }
    if (def) return def;

    const isCloth = invItem.category === "clothing" || (econ && typeof econ.isClothingItem === "function" && econ.isClothingItem(invItem));
    const kind = isCloth ? "clothing"
      : (invItem.armorId || invItem.category === "armor" ? "armor"
        : (invItem.shieldId || invItem.category === "shield" ? "shield"
          : (invItem.focusId || invItem.category === "focus" ? "focus"
            : (invItem.weaponId || invItem.category === "weapon" ? "weapon" : "wonder"))));

    return {
      id: refId || invItem.id,
      name: invItem.name,
      itemKind: kind,
      itemType: invItem.itemType || (kind === "wonder" ? "Item Maravilhoso" : ""),
      group: kind === "clothing" ? "Roupas"
        : (kind === "armor" ? "Armaduras"
          : (kind === "shield" ? "Escudos"
            : (kind === "focus" ? "Focos"
              : (kind === "weapon" ? "Outras" : "Itens Permanentes")))),
      costPo: Number(invItem.valuePo) || 10,
      weightKg: Number(invItem.weightKg) || 1,
      defaultMaterial: (Array.isArray(invItem.materials) && invItem.materials[0]) || invItem.materialId || (kind === "clothing" || kind === "wonder" ? "tecido" : "ferro"),
      armorCategory: invItem.armorCategory || "",
      properties: [],
      baseMastery: ""
    };
  }

  function getItemKind(item) {
    if (!item) return "weapon";
    if (item.itemKind === "armor_l" || item.itemKind === "armor_h") return "armor";
    if (item.itemKind) return item.itemKind;
    if (item.group === "Roupas") return "clothing";
    if (item.group === "Escudos") return "shield";
    if (item.group === "Armaduras") return "armor";
    if (item.group === "Focos") return "focus";
    if (item.group === "Itens Permanentes") return "wonder";
    return "weapon";
  }

  function getItemKindLabel(item) {
    const k = getItemKind(item);
    if (k === "clothing") return "Roupas & Vestes";
    if (k === "shield") return "Escudo";
    if (k === "armor") return item && item.armorCategory ? `Armadura (${item.armorCategory})` : "Armadura";
    if (k === "focus") return "Foco de Conjuração";
    if (k === "wonder") return "Item Permanente";
    return "Arma";
  }

  function isLightCraftItem(item) {
    if (!item) return false;
    if (item.isLight || item.armorCategory === "Leve") return true;
    return Array.isArray(item.properties) && item.properties.some((p) => /leve/i.test(String(p)));
  }

  function isHeavyCraftItem(item) {
    if (!item) return false;
    if (item.isHeavy || item.armorCategory === "Pesada") return true;
    return Array.isArray(item.properties) && item.properties.some((p) => /pesada/i.test(String(p)));
  }

  function isDuploItem(item) {
    if (!item) return false;
    if (item.isDuplo) return true;
    return Array.isArray(item.properties) && item.properties.some((p) => /dupl/i.test(String(p)));
  }

  function resolveTargetContext(prof) {
    const heroItems = getWorkableHeroItems(prof);

    if (ui.targetSource === "hero" && prof && heroItems.length) {
      if (!ui.heroItemId || !heroItems.some((x) => x.id === ui.heroItemId)) {
        ui.heroItemId = heroItems[0].id;
      }
      const invItem = heroItems.find((x) => x.id === ui.heroItemId) || heroItems[0];
      const def = resolveCatalogDefFromHeroItem(invItem);
      const relicRec = (prof.relics && prof.relics.byItemId && prof.relics.byItemId[invItem.id]) || null;
      const materials = (relicRec && Array.isArray(relicRec.materials) && relicRec.materials.length)
        ? relicRec.materials.slice()
        : (Array.isArray(invItem.materials) && invItem.materials.length
          ? invItem.materials.slice()
          : [invItem.materialId || (def && def.defaultMaterial) || "ferro"]);

      return {
        isHeroItem: true,
        heroItems,
        invItem,
        def,
        state: {
          customName: (relicRec && relicRec.customName) || invItem.name,
          materials,
          modifications: (relicRec && Array.isArray(relicRec.modifications)) ? relicRec.modifications.slice() : (Array.isArray(invItem.modifications) ? invItem.modifications.slice() : []),
          enchantments: (relicRec && Array.isArray(relicRec.enchantments)) ? relicRec.enchantments.slice() : (Array.isArray(invItem.enchantments) ? invItem.enchantments.slice() : []),
          isMasterwork: Boolean((relicRec && relicRec.isMasterwork) || invItem.isMasterwork),
          isHaste: Boolean((relicRec && relicRec.isHaste) || invItem.isHaste),
          durabilityPenalty: Number((relicRec && relicRec.durabilityPenalty) != null ? relicRec.durabilityPenalty : invItem.durabilityPenalty) || 0
        }
      };
    }

    // Modo Avulso / Catálogo (funciona mesmo sem personagem ativo!)
    const kindMeta = CUSTOM_KIND_OPTIONS.find((k) => k.id === ui.customKind) || CUSTOM_KIND_OPTIONS[0];
    const resolvedKind = (ui.customKind === "armor_l" || ui.customKind === "armor_h") ? "armor" : ui.customKind;
    const catList = ui.catalogPickId ? getBaseCatalogList() : [];
    const pickedDef = ui.catalogPickId ? catList.find((x) => x.id === ui.catalogPickId) : null;

    const def = pickedDef
      ? Object.assign({}, pickedDef, {
          name: (ui.customName || "").trim() || pickedDef.name,
          costPo: Math.max(1, Number(ui.customBasePde) || Number(pickedDef.costPo) || 10),
          weightKg: Math.max(0.1, Number(ui.customWeightKg) || Number(pickedDef.weightKg) || 1)
        })
      : {
          id: `custom_${resolvedKind}`,
          name: (ui.customName || "").trim() || "Peça Encomendada",
          itemKind: resolvedKind,
          itemType: resolvedKind === "wonder" ? "Item Maravilhoso" : "",
          group: resolvedKind === "clothing" ? "Roupas"
            : (resolvedKind === "armor" ? "Armaduras"
              : (resolvedKind === "shield" ? "Escudos"
                : (resolvedKind === "focus" ? "Focos"
                  : (resolvedKind === "weapon" ? "Espadas" : "Itens Permanentes")))),
          costPo: Math.max(1, Number(ui.customBasePde) || 15),
          weightKg: Math.max(0.1, Number(ui.customWeightKg) || 1.5),
          defaultMaterial: ui.customBaseMatId || kindMeta.defaultMat || "ferro",
          armorCategory: kindMeta.armorCategory || "",
          isLight: ui.customKind === "armor_l",
          isHeavy: ui.customKind === "armor_h",
          properties: ui.customKind === "armor_l" ? ["Leve"] : (ui.customKind === "armor_h" ? ["Pesada"] : []),
          baseMastery: ""
        };

    const virtualInvItem = {
      id: def.id,
      name: def.name,
      category: resolvedKind === "clothing" ? "clothing"
        : (resolvedKind === "armor" ? "armor"
          : (resolvedKind === "shield" ? "shield"
            : (resolvedKind === "focus" ? "focus"
              : (resolvedKind === "weapon" ? "weapon" : "quest")))),
      itemType: def.itemType || "",
      valuePo: def.costPo,
      weightKg: def.weightKg,
      materials: [ui.customBaseMatId || def.defaultMaterial || "ferro"]
    };

    return {
      isHeroItem: false,
      heroItems,
      invItem: virtualInvItem,
      def,
      state: {
        customName: def.name,
        materials: [ui.customBaseMatId || def.defaultMaterial || "ferro"],
        modifications: [],
        enchantments: [],
        isMasterwork: false,
        isHaste: false,
        durabilityPenalty: Math.min(0, Math.max(-5, parseInt(ui.customWearPenalty, 10) || 0))
      }
    };
  }

  /* --------------------------------------------------------------------------
     3. VALIDADORES DE MATERIAIS, MODIFICAÇÕES & CÁLCULO DE EXTRAS
     -------------------------------------------------------------------------- */
  function getAllModsList() {
    const api = getModsApi();
    return (api && Array.isArray(api.LIST)) ? api.LIST : [];
  }

  function getModById(id) {
    return getAllModsList().find((m) => m.id === id) || null;
  }

  function checkMaterialAllowedOnItem(item, mat) {
    if (!item || !mat) return { ok: false, reason: "Equipamento ou material inválido." };
    const k = getItemKind(item);
    if (k === "clothing" || k === "wonder") {
      return {
        ok: false,
        reason: `${getItemKindLabel(item)} não é reforjado em liga metálica/pedra — use a aba ✨ Encantar com o Orbe da Essência correspondente.`
      };
    }
    const focApi = getFocAmmo();
    if (focApi && typeof focApi.checkMaterialAllowedForItem === "function") {
      return focApi.checkMaterialAllowedForItem(item, mat);
    }
    return { ok: true, reason: "" };
  }

  function getMaterialSummaryForItem(mat, item) {
    if (!mat) return "";
    const kind = getItemKind(item);
    const scopeWanted = kind === "armor" ? "Armaduras" : kind === "shield" ? "Escudos" : kind === "focus" ? "Focos" : "Armas";
    const match = (mat.effects || []).find((e) => e.scope === scopeWanted);
    return match ? `${scopeWanted}: ${match.text}` : (mat.shortDesc || "");
  }

  function getBasePdeWithMods(item, rec) {
    let pde = Number(item && (item.costPo != null ? item.costPo : item.pricePo)) || 1;
    const applied = Array.isArray(rec && rec.modifications) ? rec.modifications : [];
    applied.forEach((entry) => {
      const m = getModById(entry.id || entry);
      if (!m) return;
      if ((entry.id || entry) === "remocao_maestria" && entry.choice === "cost") pde = Math.max(1, pde - 30);
      else pde += Number(m.costPo) || 0;
    });
    return Math.max(1, pde);
  }

  function getItemCurrentValuePo(item, rec, heroLvl) {
    const matApi = getMats();
    const matIds = Array.isArray(rec && rec.materials) && rec.materials.length ? rec.materials : [(item && item.defaultMaterial) || "ferro"];
    const kind = getItemKind(item);
    const joined = (matApi && kind !== "clothing" && kind !== "wonder")
      ? matApi.resolveJoinedMaterials(matIds, {
          heroLevel: heroLvl || 1,
          isMasterwork: Boolean(rec && rec.isMasterwork),
          isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item),
          hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1 };
    return Math.max(1, Math.round(getBasePdeWithMods(item, rec) * (joined.totalCostMult || 1)));
  }

  function checkModCompat(mod, item, rec) {
    if (!mod || !item) return { ok: false, reason: "Selecione uma peça e uma modificação." };
    const applied = Array.isArray(rec && rec.modifications) ? rec.modifications : [];
    const alreadyHas = applied.some((x) => (x.id || x) === mod.id);
    if (alreadyHas && mod.id !== "compartimento_secreto") return { ok: false, reason: "Modificação já aplicada nesta peça." };

    const kind = getItemKind(item);
    if (kind === "clothing" || kind === "wonder") {
      if (["compartimento_secreto", "estrutura_ocultavel", "estrutura_leve"].includes(mod.id)) return { ok: true, reason: "" };
      return { ok: false, reason: `${getItemKindLabel(item)} aceita apenas Estrutura Leve, Ocultável ou Compartimento Secreto.` };
    }
    if (kind === "focus") {
      const focApi = getFocAmmo();
      return (focApi && typeof focApi.checkModAllowedForFocus === "function")
        ? focApi.checkModAllowedForFocus(mod.id, applied)
        : { ok: false, reason: "Incompatível com Focos." };
    }
    if (kind === "armor") {
      if (!ARMOR_COMPATIBLE_MOD_IDS.includes(mod.id)) return { ok: false, reason: "Incompatível com Armaduras." };
      if (mod.id === "estrutura_ocultavel" && item.armorCategory === "Pesada") return { ok: false, reason: "Incompatível com Armaduras Pesadas." };
      if (mod.id === "desacoplamento" && !applied.some((x) => (x.id || x) === "amalgama")) return { ok: false, reason: "Exige Amálgama." };
      return { ok: true, reason: "" };
    }
    if (kind === "shield") {
      if (!SHIELD_COMPATIBLE_MOD_IDS.includes(mod.id)) return { ok: false, reason: "Incompatível com Escudos." };
      if (mod.id === "estrutura_ocultavel" && (isHeavyCraftItem(item) || item.isTwoHanded)) return { ok: false, reason: "Incompatível com escudos Pesados/Duas Mãos." };
      if (mod.id === "protese" && item.isTwoHanded) return { ok: false, reason: "Incompatível com Escudo de Duas Mãos." };
      if (mod.id === "desacoplamento" && !applied.some((x) => (x.id || x) === "amalgama")) return { ok: false, reason: "Exige Amálgama." };
      if (mod.id === "retorno" && !item.hasThrown && !applied.some((x) => (x.id || x) === "arremesso")) return { ok: false, reason: "Exige Arremesso." };
      return { ok: true, reason: "" };
    }

    const modApi = getModsApi();
    if (modApi && typeof modApi.checkCompatibility === "function") {
      const res = modApi.checkCompatibility(mod.id, item, applied);
      if (res && typeof res.ok === "boolean") return res;
    }
    return { ok: true, reason: "" };
  }

  function buildQuoteWithExtras(spec) {
    const econ = getEconomy();
    if (econ && typeof econ.calcWorkshopQuote === "function") return econ.calcWorkshopQuote(spec);

    const baseCostPo = Math.max(0, Math.round((Number(spec.baseCostPo) || 0) * 100) / 100);
    const serviceFeePct = Math.max(0, Number(spec.serviceFeePct) || 0);
    const artisanFeePo = Math.round(baseCostPo * (serviceFeePct / 100) * 100) / 100;
    const helperFeePo = spec.hasHelper ? Math.round(artisanFeePo * 0.5 * 100) / 100 : 0;
    const sub = Math.round((baseCostPo + artisanFeePo + helperFeePo) * 100) / 100;
    const courierFeePo = spec.hasCourier ? Math.round(sub * 0.15 * 100) / 100 : 0;
    const totalCostPo = Math.round((sub + courierFeePo) * 100) / 100;

    let hours = Math.max(0, Number(spec.baseHours) || 0);
    const minH = Number(spec.minHours != null ? spec.minHours : 4);
    if (hours > 0) {
      if (spec.hasHelper) hours = Math.max(minH, Math.ceil(hours / 2));
      if (spec.isHaste) hours = Math.max(minH, Math.ceil(hours / 2));
    }

    const extraLines = [];
    if (artisanFeePo > 0) extraLines.push({ label: `Taxa da Oficina (+${serviceFeePct}%)`, val: fmtPo(artisanFeePo) });
    if (spec.hasHelper) extraLines.push({ label: "🤝 Ajudante (+50% da taxa • −50% prazo)", val: artisanFeePo > 0 ? `+${fmtPo(helperFeePo)}` : "0 po" });
    if (spec.hasCourier) extraLines.push({ label: "🏇 Entregador (+15% envio e entrega)", val: `+${fmtPo(courierFeePo)}` });

    return {
      baseCostPo,
      artisanFeePo,
      helperFeePo,
      courierFeePo,
      totalCostPo,
      hours,
      days: Number((hours / 8).toFixed(1)),
      extraLines
    };
  }

  /* --------------------------------------------------------------------------
     4. MOTOR PURO DE ORÇAMENTO DE ENCOMENDA (`computeCommissionQuote`)
     -------------------------------------------------------------------------- */
  function computeCommissionQuote(prof) {
    const ctx = resolveTargetContext(prof);
    const item = ctx.def;
    const rec = ctx.state;
    const matApi = getMats();
    const rulesApi = getOficData();
    const focApi = getFocAmmo();
    const origApi = getOrigApi();
    const reg = getMagicReg();
    const st = getStore();

    const heroLvl = prof && st && typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 5;
    const craftTable = rulesApi.CRAFT_TIME_TABLE || { D: 24, C: 24, B: 48, A: 96, S: 192 };
    const feePct = Math.max(0, Math.min(200, Number(ui.serviceFeePct) || 0));

    const baseResult = {
      valid: false,
      reason: "Selecione um serviço válido.",
      prof,
      ctx,
      title: "Nenhum serviço selecionado",
      targetLabel: (rec && rec.customName) || (item && item.name) || "Encomenda",
      formulaLines: [],
      baseCostPo: 0,
      feePo: 0,
      helperFeePo: 0,
      courierFeePo: 0,
      totalCostPo: 0,
      hours: 0,
      days: 0,
      payload: null
    };

    const kind = getItemKind(item);
    const currentMatIds = rec && Array.isArray(rec.materials) && rec.materials.length
      ? rec.materials
      : [(item && item.defaultMaterial) || "ferro"];
    const joinedNow = (matApi && item && kind !== "clothing" && kind !== "wonder")
      ? matApi.resolveJoinedMaterials(currentMatIds, {
          heroLevel: heroLvl,
          isMasterwork: Boolean(rec && rec.isMasterwork),
          isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item),
          hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1, highestTier: "C", isLiving: false };

    const pdeWithMods = item ? getBasePdeWithMods(item, rec) : 10;
    const duploFactor = (item && isDuploItem(item) && ui.duploHalfPde) ? 0.5 : 1;
    const effPde = Math.max(1, Math.round(pdeWithMods * duploFactor));

    // ---------- SERVIÇO 1: 68 MATERIAIS (D–S & FUNDIR SS/SA) ----------
    if (ui.activeService === "srv-forjar") {
      const mat = matApi && matApi.getById ? matApi.getById(ui.selectedMaterialId) : null;
      if (!mat) { baseResult.reason = "Selecione um material na lista."; return baseResult; }

      const itemRuleCheck = checkMaterialAllowedOnItem(item, mat);
      if (!itemRuleCheck.ok) { baseResult.reason = itemRuleCheck.reason; return baseResult; }

      let joinWarning = null;
      if (ui.matMode === "join") {
        const joinCheck = matApi.validateMaterialJoin(currentMatIds, mat.id);
        if (!joinCheck.ok) { baseResult.reason = joinCheck.reason; return baseResult; }
        joinWarning = joinCheck.warning;
      } else if (currentMatIds.length === 1 && currentMatIds[0] === mat.id) {
        baseResult.reason = `${rec.customName || item.name} já é feito unicamente de ${mat.name}.`;
        return baseResult;
      }

      let rawMatCost = effPde * mat.costMult;
      if (ui.supplied) rawMatCost = Math.ceil(rawMatCost * 0.5);
      let baseHours = craftTable[mat.tier] || 24;
      if (isLightCraftItem(item)) baseHours = Math.max(8, baseHours - 8);
      if (isHeavyCraftItem(item)) baseHours += 8;

      const q = buildQuoteWithExtras({
        baseCostPo: rawMatCost,
        serviceFeePct: feePct,
        npcName: "Oficina",
        baseHours,
        minHours: 4,
        hasHelper: ui.hasHelper,
        hasCourier: ui.hasCourier,
        isHaste: ui.isHaste
      });

      const lines = [
        { label: "PDE da Peça", val: fmtPo(effPde) },
        { label: `Multiplicador (${mat.name} • T${mat.tier} ${fmtMod(mat.bonus)})`, val: `${mat.costMult}× PDE` }
      ];
      if (ui.supplied) lines.push({ label: `🎒 Cliente fornece matéria-prima (${mat.name})`, val: "−50% custo base" });
      if (ui.isHaste) lines.push({ label: "⚡ Pressa (penalidade)", val: "−50% prazo • −1 bônus" });
      q.extraLines.forEach((l) => lines.push(l));
      if (joinWarning) lines.push({ label: "Aviso de Junção", val: joinWarning });

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: ui.matMode === "join"
          ? `Fundir ${mat.name} em ${rec.customName}`
          : `Forjar ${rec.customName} em ${mat.name} (Tier ${mat.tier})`,
        formulaLines: lines,
        baseCostPo: q.baseCostPo,
        feePo: q.artisanFeePo,
        helperFeePo: q.helperFeePo,
        courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo,
        hours: q.hours,
        days: q.days,
        payload: {
          type: "material",
          mode: ui.matMode,
          mat,
          elementiumType: mat.id === "elementium" ? ui.selectedElementiumType : null
        }
      });
    }

    // ---------- SERVIÇO 2: 25 MODIFICAÇÕES ESTRUTURAIS (PDE) ----------
    if (ui.activeService === "srv-modificar") {
      const mod = getModById(ui.selectedModId);
      if (!mod) { baseResult.reason = "Selecione uma modificação estrutural."; return baseResult; }
      const compat = checkModCompat(mod, item, rec);
      if (!compat.ok) { baseResult.reason = compat.reason; return baseResult; }

      const mult = Math.max(1, joinedNow.totalCostMult || 1);
      let modRaw = Math.round((Number(mod.costPo) || 0) * mult * duploFactor);
      if (ui.supplied && modRaw > 0) modRaw = Math.ceil(modRaw * 0.5);
      const baseHours = mod.costPo === 0 ? 4 : Math.max(8, Math.round((craftTable[joinedNow.highestTier] || 24) * 0.35));

      const q = buildQuoteWithExtras({
        baseCostPo: modRaw,
        serviceFeePct: feePct,
        npcName: "Oficina",
        baseHours,
        minHours: 2,
        hasHelper: ui.hasHelper,
        hasCourier: ui.hasCourier,
        isHaste: ui.isHaste
      });

      const lines = [
        { label: `Custo Base (${mod.name})`, val: fmtPo(mod.costPo) },
        { label: "Multiplicador dos Materiais", val: `${mult}×` }
      ];
      if (ui.supplied && modRaw > 0) lines.push({ label: "🎒 Cliente fornece matéria-prima", val: "−50% custo base" });
      q.extraLines.forEach((l) => lines.push(l));

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: `Modificação: ${mod.name} em ${rec.customName}`,
        formulaLines: lines,
        baseCostPo: q.baseCostPo,
        feePo: q.artisanFeePo,
        helperFeePo: q.helperFeePo,
        courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo,
        hours: q.hours,
        days: q.days,
        payload: { type: "modification", mod }
      });
    }

    // ---------- SERVIÇO 3: ENCANTAR (65 ORBES 12+1 + CATÁLOGO 800+) ----------
    if (ui.activeService === "srv-encantar") {
      const enchCheck = checkTargetEnchantable(ctx.invItem, item);
      if (!enchCheck.ok || !enchCheck.categoryId) {
        baseResult.reason = enchCheck.message || "Este item não pode ser encantado com Orbes de Essência (Consumíveis e Artefatos bloqueados).";
        return baseResult;
      }

      const encList = rulesApi.ENCHANTMENT_RULES || [];
      const enc = encList.find((e) => e.id === ui.selectedEnchantId) || encList[0];
      if (!enc) { baseResult.reason = "Selecione uma raridade de encantamento."; return baseResult; }

      const reqOrbCat = enchCheck.categoryId;
      const catMeta = getOrbCatMeta(reqOrbCat);
      const needsMetalTier = Boolean(catMeta.requiresMetalTier);

      let alloyNote = "Dispensa liga metálica (não é arma/armadura)";
      if (needsMetalTier && Array.isArray(enc.reqMaterial) && enc.reqMaterial.length > 0) {
        const hasAlloy = currentMatIds.some((mid) => enc.reqMaterial.includes(mid));
        alloyNote = hasAlloy ? `✔ Liga compatível (${enc.reqLabel})` : `⚠️ Exige liga: ${enc.reqLabel}`;
      }

      const selectedRecipe = ui.selectedEnchantRecipeId && reg && typeof reg.getById === "function"
        ? reg.getById(ui.selectedEnchantRecipeId)
        : null;
      if (selectedRecipe && (selectedRecipe.isConsumable || selectedRecipe.rarity === "Artefato")) {
        baseResult.reason = "Receitas consumíveis ou Artefatos não podem ser encantados com Orbes.";
        return baseResult;
      }

      const multGold = rulesApi.ENCHANT_GOLD_ONLY_MULTIPLIER || 3;
      const rawCost = ui.supplied ? enc.costPo : (enc.costPo * multGold);
      const q = buildQuoteWithExtras({
        baseCostPo: rawCost,
        serviceFeePct: feePct,
        npcName: "Oficina",
        baseHours: enc.hours,
        minHours: 8,
        hasHelper: ui.hasHelper,
        hasCourier: ui.hasCourier,
        isHaste: ui.isHaste
      });

      const lines = [
        { label: `Custo Base (${enc.name})`, val: fmtPo(enc.costPo) },
        { label: "Essência Exigida", val: `${catMeta.icon} ${catMeta.label} (ou 🌟 Universal)` },
        { label: "Requisito de Liga", val: alloyNote },
        ui.supplied
          ? { label: `🔮 Cliente fornece 1× Orbe ${enc.name}`, val: "1× (sem multiplicador)" }
          : { label: "💰 Somente em Moedas (sem Orbe)", val: `×${multGold} (${fmtPo(rawCost)})` }
      ];
      q.extraLines.forEach((l) => lines.push(l));

      const finalName = (ui.enchantName || "").trim() || (selectedRecipe && selectedRecipe.name) || `Encantamento ${enc.name}`;
      const finalDesc = (ui.enchantDesc || "").trim() || (selectedRecipe && selectedRecipe.effect) || `Propriedade mágica (${enc.name} • ${catMeta.label}).`;

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: `Encantar: ${finalName} (${enc.name} • ${catMeta.short})`,
        formulaLines: lines,
        baseCostPo: q.baseCostPo,
        feePo: q.artisanFeePo,
        helperFeePo: q.helperFeePo,
        courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo,
        hours: q.hours,
        days: q.days,
        payload: {
          type: "enchantment",
          enc,
          orbCategoryId: reqOrbCat,
          recipe: selectedRecipe || null,
          name: finalName,
          desc: finalDesc
        }
      });
    }

    // ---------- SERVIÇO 4: REPARO, MUNIÇÕES & 11 PÓLVORAS ----------
    if (ui.activeService === "srv-municao") {
      const qty = Math.max(1, Math.min(50, parseInt(ui.shopQty, 10) || 1));

      if (ui.shopCategory === "repair") {
        const pen = Math.min(0, Math.max(-5, Number(rec.durabilityPenalty) || 0));
        if (pen >= 0) {
          baseResult.reason = "Informe um nível de desgaste (−1 a −5 Quebrado) para calcular o reparo.";
          return baseResult;
        }
        const fullValue = getItemCurrentValuePo(item, rec, heroLvl);
        const ratio = pen <= -5 ? 0.5 : Math.min(0.5, Math.abs(pen) * 0.1);
        let rawCost = Math.max(1, Math.round(fullValue * ratio));
        if (ui.supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));
        const baseHours = pen <= -5 ? 16 : Math.abs(pen) * 2;
        const q = buildQuoteWithExtras({
          baseCostPo: rawCost, serviceFeePct: feePct, npcName: "Oficina",
          baseHours, minHours: 1, hasHelper: ui.hasHelper, hasCourier: ui.hasCourier, isHaste: ui.isHaste
        });
        const lines = [
          { label: "Valor Estimado da Peça", val: fmtPo(fullValue) },
          { label: pen <= -5 ? "Reconstrução Completa (50%)" : `Reparo de Desgaste ${pen} (${Math.round(ratio * 100)}%)`, val: fmtPo(rawCost) }
        ];
        if (ui.supplied) lines.push({ label: "🎒 Cliente fornece matéria-prima", val: "−50%" });
        q.extraLines.forEach((l) => lines.push(l));

        return Object.assign({}, baseResult, {
          valid: true, reason: "",
          title: pen <= -5 ? `Reconstruir ${rec.customName}` : `Reparar ${rec.customName} (${pen} → 0)`,
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo,
          helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
          totalCostPo: q.totalCostPo, hours: q.hours, days: q.days,
          payload: { type: "repair" }
        });
      }

      if (ui.shopCategory === "craft_ammo") {
        if (!focApi || typeof focApi.calcAmmoMaterialOrder !== "function") {
          baseResult.reason = "Módulo focos-municoes.js não carregado.";
          return baseResult;
        }
        const calcBase = focApi.calcAmmoMaterialOrder({
          ammoTypeId: ui.craftAmmoTypeId,
          materialId: ui.craftAmmoMatId,
          ammoModId: ui.craftAmmoModId,
          batches: ui.craftAmmoBatches,
          isColossal: ui.craftAmmoColossal,
          supplied: ui.supplied,
          hasHelper: false,
          isHaste: false,
          serviceFeePct: 0
        });
        const q = buildQuoteWithExtras({
          baseCostPo: (calcBase.materialCostTotal || 0) + (calcBase.modCostTotal || 0),
          serviceFeePct: feePct,
          npcName: "Oficina",
          baseHours: calcBase.hours || 8,
          minHours: 2,
          hasHelper: ui.hasHelper,
          hasCourier: ui.hasCourier,
          isHaste: ui.isHaste
        });
        const lines = [
          { label: `Rendimento (${calcBase.batches} lote[s])`, val: `${calcBase.diceExpr} unid.` },
          { label: `Material (${calcBase.mat.name})`, val: `${fmtPo(calcBase.materialCostTotal)} (${fmtMod(calcBase.effectiveDmgBonus)} dano)` }
        ];
        if (calcBase.modCostTotal > 0) lines.push({ label: `Modificação (${calcBase.ammoMod.name})`, val: fmtPo(calcBase.modCostTotal) });
        q.extraLines.forEach((l) => lines.push(l));

        return Object.assign({}, baseResult, {
          valid: true, reason: "",
          title: `Forjar ${calcBase.diceExpr} ${calcBase.ammoType.name}${calcBase.isColossal ? " Colossal" : ""} de ${calcBase.mat.name}`,
          targetLabel: "Lote de Munição",
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo,
          helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
          totalCostPo: q.totalCostPo, hours: q.hours, days: q.days,
          payload: { type: "craft_ammo", calc: Object.assign({}, calcBase, { totalCostPo: q.totalCostPo, hours: q.hours, days: q.days }) }
        });
      }

      if (ui.shopCategory === "ammo") {
        const db = rulesApi.AMMO_BASE_DB || [];
        const shopItem = db.find((a) => a.id === ui.selectedShopItemId) || db[0];
        if (!shopItem) { baseResult.reason = "Tabela de munições indisponível."; return baseResult; }
        const q = buildQuoteWithExtras({ baseCostPo: Math.round(shopItem.costPo * qty * 100) / 100, serviceFeePct: 0, baseHours: 0, hasHelper: false, hasCourier: ui.hasCourier, isHaste: false });
        const lines = [{ label: "Item", val: shopItem.name }, { label: "Unitário", val: fmtPo(shopItem.costPo) }, { label: "Lotes", val: `${qty}×` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `${qty}× ${shopItem.name}`, targetLabel: "Munição Comum",
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          payload: { type: "ammo", item: shopItem, qty }
        });
      }

      if (ui.shopCategory === "ammomod") {
        const list = (rulesApi.AMMO_MODS_DB || []).filter((a) => a.id !== "comum");
        const shopItem = list.find((a) => a.id === ui.selectedShopItemId) || list[0];
        if (!shopItem) { baseResult.reason = "Tabela de modificações de munição indisponível."; return baseResult; }
        const totalUnits = (shopItem.qtyPerCost || 1) * qty;
        const q = buildQuoteWithExtras({ baseCostPo: shopItem.costPo * qty, serviceFeePct: feePct, baseHours: Math.max(1, qty), minHours: 1, hasHelper: ui.hasHelper, hasCourier: ui.hasCourier, isHaste: ui.isHaste });
        const lines = [{ label: `Lote (${shopItem.qtyPerCost} unid.)`, val: fmtPo(shopItem.costPo) }, { label: "Total", val: `${totalUnits} unid.` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `${totalUnits}× ${shopItem.name}`, targetLabel: "Munição Modificada",
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo,
          courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo, hours: q.hours, days: q.days,
          payload: { type: "ammomod", item: shopItem, qty, totalUnits }
        });
      }

      if (ui.shopCategory === "powder") {
        const db = rulesApi.GUNPOWDER_DB || [];
        const shopItem = db.find((g) => g.id === ui.selectedShopItemId) || db[0];
        if (!shopItem) { baseResult.reason = "Tabela de pólvoras indisponível."; return baseResult; }
        const totalCharges = qty * 10;
        const q = buildQuoteWithExtras({ baseCostPo: shopItem.costPo10 * qty, serviceFeePct: 0, baseHours: 0, hasHelper: false, hasCourier: ui.hasCourier, isHaste: false });
        const lines = [{ label: "Lote (10 cargas)", val: fmtPo(shopItem.costPo10) }, { label: "Total", val: `${totalCharges} cargas` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `${totalCharges} cargas — ${shopItem.name}`, targetLabel: "Pólvora",
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          payload: { type: "powder", item: shopItem, qty, totalCharges }
        });
      }

      if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, usesPerBottle: 5 };
        const q = buildQuoteWithExtras({ baseCostPo: oil.costPo * qty, serviceFeePct: 0, baseHours: 0, hasHelper: false, hasCourier: ui.hasCourier, isHaste: false });
        const lines = [{ label: "Frasco (5 usos)", val: fmtPo(oil.costPo) }, { label: "Quantidade", val: `${qty} frasco(s)` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `${qty}× ${oil.name}`, targetLabel: "Manutenção",
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          payload: { type: "oil", qty, usesAdded: qty * oil.usesPerBottle }
        });
      }
    }

    // ---------- SERVIÇO 5: FERRAMENTAS (METAIS) & INSTRUMENTOS ----------
    if (ui.activeService === "srv-ferramentas") {
      const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
      const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
      const isTool = ui.gearSubTab === "tools";
      const gear = isTool
        ? (toolsList.find((t) => t.id === ui.selectedToolId) || toolsList[0])
        : (instsList.find((i) => i.id === ui.selectedInstrumentId) || instsList[0]);
      const mat = matApi && matApi.getById ? matApi.getById(ui.selectedGearMatId) : null;

      if (!gear || !mat) { baseResult.reason = "Selecione um item e um material."; return baseResult; }
      if (isTool && mat.family !== "Metal") {
        baseResult.reason = `Ferramentas aceitam SOMENTE Metais (${mat.name} é ${mat.family}).`;
        return baseResult;
      }

      const gearBasePde = isTool ? (Number(gear.costPo) || 15) : 75;
      let rawCost = Math.max(1, Math.round(gearBasePde * mat.costMult));
      if (ui.supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));
      const q = buildQuoteWithExtras({
        baseCostPo: rawCost, serviceFeePct: feePct, npcName: "Oficina",
        baseHours: craftTable[mat.tier] || 24, minHours: 4,
        hasHelper: ui.hasHelper, hasCourier: ui.hasCourier, isHaste: ui.isHaste
      });

      const lines = [
        { label: `PDE Base (${gear.name})`, val: fmtPo(gearBasePde) },
        { label: `Material (${mat.name} • T${mat.tier} ${fmtMod(mat.bonus)})`, val: `${mat.costMult}× PDE` }
      ];
      if (ui.supplied) lines.push({ label: `🎒 Cliente fornece matéria-prima (${mat.name})`, val: "−50%" });
      q.extraLines.forEach((l) => lines.push(l));

      return Object.assign({}, baseResult, {
        valid: true, reason: "",
        title: `Forjar ${gear.name} em ${mat.name} (Tier ${mat.tier})`,
        targetLabel: gear.name,
        formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo,
        helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo, hours: q.hours, days: q.days,
        payload: { type: "gear", isTool, gear, mat }
      });
    }

    return baseResult;
  }

  /* --------------------------------------------------------------------------
     5. AÇÕES DO MESTRE (COPIAR ORÇAMENTO, ENTREGAR AO HERÓI & EMITIR QR)
     -------------------------------------------------------------------------- */
  function buildQuotePlainText(order) {
    if (!order || !order.valid) return "";
    const lines = [
      `🔨 ORÇAMENTO DE ENCOMENDA — LIVRO DA ALMA`,
      `Serviço: ${order.title}`,
      `Peça: ${order.targetLabel}`
    ];
    order.formulaLines.forEach((l) => lines.push(`• ${l.label}: ${l.val}`));
    lines.push(`⏱️ Prazo Estimado: ${order.hours > 0 ? `${order.hours}h (${order.days} dia[s] úteis)` : "Imediato"}`);
    lines.push(`💰 TOTAL: ${fmtPo(order.totalCostPo)}`);
    return lines.join("\n");
  }

  function copyQuoteToClipboard(order) {
    const txt = buildQuotePlainText(order);
    if (!txt) return;
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
      global.navigator.clipboard.writeText(txt).then(() => {
        playSfx("coin");
        toast("📋 Orçamento copiado para a área de transferência!");
      }).catch(() => {
        toast("⚠️ Não foi possível acessar a área de transferência.");
      });
    } else {
      try {
        const ta = global.document.createElement("textarea");
        ta.value = txt;
        global.document.body.appendChild(ta);
        ta.select();
        global.document.execCommand("copy");
        ta.remove();
        playSfx("coin");
        toast("📋 Orçamento copiado!");
      } catch (_) {
        toast("⚠️ Falha ao copiar o orçamento.");
      }
    }
  }

  function buildDispatchItemSpec(order) {
    const p = order.payload;
    const itemDef = order.ctx.def;
    const isMw = Boolean(ui.lastMasterworkRoll && ui.lastMasterworkRoll.isCrit && !ui.isHaste);

    if (p.type === "gear") {
      const effBonus = Math.max(-5, Math.min(3, (p.mat.bonus || 0) + (isMw ? 1 : 0) - (ui.isHaste ? 1 : 0)));
      const weightKg = Math.round((Number(p.gear.weightKg) || 1) * (p.mat.weightMult || 1) * 100) / 100;
      return {
        name: `${p.gear.name} de ${p.mat.name}${isMw ? " ★" : ""}`,
        category: "tool",
        subType: p.isTool ? "tool" : "instrument",
        toolId: p.isTool ? p.gear.id : null,
        instrumentId: p.isTool ? null : p.gear.id,
        materialId: p.mat.id,
        materials: [p.mat.id],
        isMasterwork: isMw,
        qty: 1,
        weightKg,
        valuePo: order.totalCostPo,
        nonStackable: true,
        desc: `${p.isTool ? "Ferramenta" : "Instrumento"} (T${p.mat.tier}${isMw ? " ★" : ""}) — ${fmtMod(effBonus)} nos testes • Dureza ${p.mat.hardness}.`
      };
    }

    if (p.type === "craft_ammo") {
      const calc = p.calc;
      const focApi = getFocAmmo();
      const rolled = focApi && typeof focApi.rollAmmoBatchYield === "function"
        ? focApi.rollAmmoBatchYield(calc.batches)
        : { total: calc.batches * 5 };
      return {
        name: `${calc.ammoType.name}${calc.isColossal ? " Colossal" : ""} de ${calc.mat.name}${calc.ammoMod.id !== "comum" ? ` (${calc.ammoMod.name})` : ""}`,
        category: "ammo",
        subType: "ammo_crafted",
        ammoTypeId: calc.ammoType.id,
        ammoModId: calc.ammoMod.id,
        materialId: calc.mat.id,
        isColossal: calc.isColossal,
        dmgBonus: calc.effectiveDmgBonus,
        qty: rolled.total,
        weightKg: calc.isColossal ? 1.05 : 0.05,
        valuePo: Math.max(0.1, Math.round((calc.totalCostPo / Math.max(1, rolled.total)) * 100) / 100),
        desc: `Forjada em ${calc.mat.name} (${fmtMod(calc.effectiveDmgBonus)} no dano) • ${calc.diceExpr} = ${rolled.total} unid.`
      };
    }

    if (p.type === "ammo") {
      return {
        name: p.item.name.replace(/\s*\(.*?\)/, ""),
        category: "ammo",
        subType: "ammo_base",
        qty: p.qty * (p.item.qty || 1),
        weightKg: 0.05,
        valuePo: p.item.costPo / Math.max(1, p.item.qty || 1),
        desc: p.item.note || ""
      };
    }

    if (p.type === "ammomod") {
      return {
        name: p.item.name,
        category: "ammo",
        subType: "ammo_mod",
        qty: p.totalUnits,
        weightKg: 0.05,
        valuePo: p.item.costPo / Math.max(1, p.item.qtyPerCost || 1),
        desc: p.item.summary || ""
      };
    }

    if (p.type === "powder") {
      return {
        name: p.item.name,
        category: "ammo",
        subType: "powder",
        qty: p.totalCharges,
        weightKg: 0.05,
        valuePo: p.item.costPo10 / 10,
        desc: p.item.summary || ""
      };
    }

    if (p.type === "oil") {
      return {
        name: "Óleo de Linhaça Fervido",
        category: "consumable",
        subType: "oil",
        qty: p.usesAdded,
        weightKg: 0.05,
        valuePo: 0.2,
        desc: "Protege armas/armaduras contra umidade e corrosão."
      };
    }

    // Item forjado/modificado/encantado a partir de peça avulsa
    const kind = getItemKind(itemDef);
    const cat = kind === "clothing" ? "clothing"
      : (kind === "armor" ? "armor"
        : (kind === "shield" ? "shield"
          : (kind === "focus" ? "focus"
            : (kind === "weapon" ? "weapon" : "quest"))));
    const baseName = order.ctx.state.customName || itemDef.name;
    let outName = baseName;
    let outDesc = order.title;
    const outMats = p.type === "material" ? [p.mat.id] : order.ctx.state.materials.slice();

    if (p.type === "material") {
      outName = `${baseName} de ${p.mat.name}${isMw ? " ★" : ""}`;
      outDesc = `Forjado em ${p.mat.name} (Tier ${p.mat.tier} • ${fmtMod(p.mat.bonus)}).${ui.isHaste ? " Forjado com Pressa (−1)." : ""}`;
    } else if (p.type === "modification") {
      outName = `${baseName} (${p.mod.name})`;
      outDesc = `Modificação estrutural: ${p.mod.name} — ${p.mod.effect}`;
    } else if (p.type === "enchantment") {
      outName = p.name;
      outDesc = `[${p.enc.name}] ${p.desc}`;
    }

    return {
      name: outName,
      category: cat,
      weaponId: kind === "weapon" && itemDef.id && !String(itemDef.id).startsWith("custom_") ? itemDef.id : undefined,
      armorId: kind === "armor" && itemDef.id && !String(itemDef.id).startsWith("custom_") ? itemDef.id : undefined,
      shieldId: kind === "shield" && itemDef.id && !String(itemDef.id).startsWith("custom_") ? itemDef.id : undefined,
      focusId: kind === "focus" && itemDef.id && !String(itemDef.id).startsWith("custom_") ? itemDef.id : undefined,
      materials: outMats,
      materialId: outMats[0] || "ferro",
      isMasterwork: isMw,
      isHaste: Boolean(ui.isHaste),
      isMagic: p.type === "enchantment",
      rarity: p.type === "enchantment" ? (ENCHANT_TIER_TO_RARITY[p.enc.id] || p.enc.name) : undefined,
      requiresAttunement: Boolean(p.type === "enchantment" && p.recipe && p.recipe.attunement),
      qty: 1,
      weightKg: Number(itemDef.weightKg) || 1,
      valuePo: order.totalCostPo,
      nonStackable: true,
      desc: outDesc
    };
  }

  function applyCommissionToHero(order, prof, hub) {
    if (!order || !order.valid || !prof) {
      toast("⚠️ Selecione um personagem ativo no Capítulo 0 para entregar/aplicar.");
      return;
    }

    const st = getStore();
    const econ = getEconomy();
    const sh = getShell();
    const p = order.payload;

    if (ui.chargeActiveHero && order.totalCostPo > 0) {
      const paid = econ && typeof econ.spendMoney === "function"
        ? econ.spendMoney(order.totalCostPo, "po", { profile: prof, reason: "mestre:oficina", label: order.title })
        : (st && typeof st.spendMoney === "function" ? st.spendMoney(order.totalCostPo, "po", { profile: prof }) : { ok: false, reason: "Motor econômico indisponível." });
      if (!paid || !paid.ok) {
        playSfx("jam");
        toast(`💰 Saldo insuficiente na bolsa de ${esc(prof.character.name)}: ${esc((paid && paid.reason) || "faltam moedas")}.`);
        return;
      }
    }

    // Se for alteração direta em um item real do inventário do herói ativo
    if (order.ctx.isHeroItem && ["material", "modification", "enchantment", "repair"].includes(p.type)) {
      const invItem = order.ctx.invItem;
      const rec = st && typeof st.ensureRelicRecord === "function"
        ? st.ensureRelicRecord(invItem.id, prof, order.ctx.def.defaultMaterial)
        : null;
      const isMw = Boolean(ui.lastMasterworkRoll && ui.lastMasterworkRoll.isCrit && !ui.isHaste);

      if (p.type === "material") {
        const nextMats = p.mode === "join"
          ? Array.from(new Set([...(order.ctx.state.materials || []), p.mat.id]))
          : [p.mat.id];
        invItem.materials = nextMats.slice();
        invItem.materialId = nextMats[0];
        if (isMw) invItem.isMasterwork = true;
        if (ui.isHaste) invItem.isHaste = true;
        if (p.mode === "replace") invItem.durabilityPenalty = 0;
        if (rec) {
          rec.materials = nextMats.slice();
          if (isMw) rec.isMasterwork = true;
          if (ui.isHaste) rec.isHaste = true;
          if (p.mode === "replace") rec.durabilityPenalty = 0;
          if (p.elementiumType) rec.elementiumType = p.elementiumType;
        }
      } else if (p.type === "modification") {
        const entry = { id: p.mod.id, name: p.mod.name };
        if (p.mod.id === "dano_extra") entry.dmgType = ui.modExtraDmgType;
        if (["maestria_adicional", "maestria_reconfigurada", "arma_gemea"].includes(p.mod.id)) entry.mastery = ui.modSelectedMastery;
        if (p.mod.id === "remocao_maestria") entry.choice = ui.modRemovalChoice;
        if (p.mod.id === "ferramenta_integrada") entry.tool = (ui.modToolName || "Ferramenta").trim();
        if (p.mod.id === "suporte_baioneta") entry.bayonetId = ui.modBayonetId;
        if (!Array.isArray(invItem.modifications)) invItem.modifications = [];
        invItem.modifications.push(entry);
        if (rec) {
          if (!Array.isArray(rec.modifications)) rec.modifications = [];
          rec.modifications.push(entry);
        }
      } else if (p.type === "enchantment") {
        const encEntry = {
          id: "enc_" + Date.now(),
          rarityId: p.enc.id,
          rarityName: p.enc.name,
          magicItemId: p.recipe ? p.recipe.id : null,
          name: p.name,
          desc: p.desc
        };
        if (!Array.isArray(invItem.enchantments)) invItem.enchantments = [];
        invItem.enchantments.push(encEntry);
        invItem.isMagic = true;
        invItem.rarity = ENCHANT_TIER_TO_RARITY[p.enc.id] || p.enc.name;
        if (p.recipe && p.recipe.attunement) invItem.requiresAttunement = true;
        if (p.recipe && Number(p.recipe.magicBonus) > (Number(invItem.magicBonus) || 0)) {
          invItem.magicBonus = Number(p.recipe.magicBonus);
        }
        invItem.desc = `${invItem.desc ? `${invItem.desc} | ` : ""}✨ ${p.name}: ${p.desc}`;
        if (rec) {
          if (!Array.isArray(rec.enchantments)) rec.enchantments = [];
          rec.enchantments.push(encEntry);
        }
      } else if (p.type === "repair") {
        invItem.durabilityPenalty = 0;
        if (rec) rec.durabilityPenalty = 0;
      }

      if (st) {
        st.save("mestre:oficina-applied");
        st.notifyVitalsRecalc(prof, "mestre:oficina-applied");
      }
      if (sh) sh.renderHeaderAndChrome();
      playSfx("anvil");
      toast(`🔨 <strong>${esc(order.title)}</strong> aplicado em <strong>${esc(prof.character.name)}</strong>${ui.chargeActiveHero ? ` (${fmtPo(order.totalCostPo)} cobrados)` : " (sem cobrança)"}!`);
      return;
    }

    // Caso contrário, entrega como novo item no inventário do herói ativo
    const spec = buildDispatchItemSpec(order);
    if (hub && typeof hub.deliverItemToActiveHero === "function") {
      hub.deliverItemToActiveHero(spec, prof);
    } else if (st && typeof st.addItemToInventory === "function") {
      st.addItemToInventory(spec, prof);
      playSfx("unlock");
      toast(`🎁 <strong>${esc(spec.name)}</strong> entregue a ${esc(prof.character.name)}!`);
    }
  }

  function emitCommissionAsQr(order, hub) {
    if (!order || !order.valid) return;
    const spec = buildDispatchItemSpec(order);
    if (hub && typeof hub.emitItemQr === "function") {
      hub.emitItemQr(spec, `Encomenda da Oficina (${fmtPo(order.totalCostPo)})`);
    } else {
      toast("⚠️ Emissor QR indisponível.");
    }
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     6. RESUMO AO VIVO DO ORÇAMENTO & AÇÕES RÁPIDAS DO MESTRE
     -------------------------------------------------------------------------- */
  function buildSummaryHtml(order, prof) {
    if (!order || !order.valid) {
      return `
        <div class="parchment-box" style="border-color:var(--wax);">
          <div style="color:var(--wax-dark); font-weight:700; font-size:0.84rem;">
            ⚠️ ${esc((order && order.reason) || "Selecione um serviço válido ao lado.")}
          </div>
        </div>`;
    }

    const linesHtml = order.formulaLines
      .map((l) => `<div class="order-summary-row"><span>${esc(l.label)}</span><strong>${esc(l.val)}</strong></div>`)
      .join("");
    const timeStr = order.hours > 0 ? `${order.hours}h (${order.days} dia[s] úteis)` : "Imediato";
    const mw = ui.lastMasterworkRoll;
    const supportsMw = order.payload && (order.payload.type === "material" || order.payload.type === "gear");

    return `
      <div class="gm-stat-panel" style="border-top-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <strong>🧾 Orçamento da Encomenda</strong>
          <span class="badge badge-gold">⏱️ ${esc(timeStr)}</span>
        </div>

        <div class="order-summary" style="margin-bottom:0.55rem;">
          <div class="order-summary-row"><span><strong>Serviço</strong></span><strong>${esc(order.title)}</strong></div>
          <div class="order-summary-row"><span>Peça-Alvo</span><strong>${esc(order.targetLabel)}</strong></div>
          ${linesHtml}
          <div class="order-summary-row order-total">
            <span>TOTAL DA ENCOMENDA</span>
            <span style="color:var(--emerald-dark); font-size:1.05rem;">${fmtPo(order.totalCostPo)}</span>
          </div>
        </div>

        ${supportsMw ? `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.55rem; padding:0.38rem 0.5rem; border-radius:6px; border:1px dashed var(--gold); background:rgba(181,131,40,0.08);">
            <span style="font-size:0.76rem;">
              ${mw
                ? (mw.isCrit && !ui.isHaste
                  ? `★ <strong>20 NATURAL! Obra-Prima</strong> (d20 = 20)`
                  : `🎲 Obra-Prima: <strong>${mw.roll}/20</strong>${ui.isHaste ? " (Pressa impede ★)" : " (normal)"}`)
                : "Teste opcional de Obra-Prima (20 nat = ★):"}
            </span>
            <button type="button" id="btn-gmof-roll-mw" class="btn btn-gold btn-sm">🎲 Rolar 1d20</button>
          </div>` : ""}

        ${prof ? `
          <label class="check-pill" for="chk-gmof-charge-hero" style="justify-content:flex-start; margin-bottom:0.5rem;">
            <input type="checkbox" id="chk-gmof-charge-hero" ${ui.chargeActiveHero ? "checked" : ""}>
            <span>💰 Cobrar <strong>${fmtPo(order.totalCostPo)}</strong> da bolsa de ${esc(prof.character.name)} ao entregar</span>
          </label>` : ""}

        <div class="inline-controls wrap" style="gap:0.38rem;">
          <button type="button" id="btn-gmof-copy-quote" class="btn btn-ink btn-sm" style="flex:1;">📋 Copiar Orçamento</button>
          <button type="button" id="btn-gmof-emit-qr" class="btn btn-arcane btn-sm" style="flex:1;">📲 Emitir QR</button>
          ${prof ? `
            <button type="button" id="btn-gmof-deliver-hero" class="btn btn-emerald btn-sm full-width">
              ${order.ctx.isHeroItem && ["material", "modification", "enchantment", "repair"].includes(order.payload.type)
                ? `🔨 Aplicar na Peça de ${esc(prof.character.name)}`
                : `🎁 Entregar Pronto a ${esc(prof.character.name)}`}
            </button>` : ""}
        </div>
      </div>`;
  }

  function bindSummaryActions(summaryRoot, order, prof, hub, rerender) {
    if (!summaryRoot || !order || !order.valid) return;

    const btnMw = summaryRoot.querySelector("#btn-gmof-roll-mw");
    if (btnMw) {
      btnMw.onclick = () => {
        const roll = rollDie(20);
        const isCrit = roll === 20;
        ui.lastMasterworkRoll = { roll, isCrit };
        const dice = getDice();
        if (dice && typeof dice.recordExternalRoll === "function") {
          dice.recordExternalRoll({
            label: `Oficina (Mestre) — Obra-Prima (${order.targetLabel})`,
            source: "Calculadora de Encomendas",
            expression: "1d20",
            total: roll,
            breakdown: isCrit && !ui.isHaste ? "20 Natural! Obra-Prima (★)!" : `Forja normal (${roll}/20)`,
            isCrit: isCrit && !ui.isHaste
          });
        }
        playSfx(isCrit && !ui.isHaste ? "crit" : "dice");
        summaryRoot.innerHTML = buildSummaryHtml(order, prof);
        bindSummaryActions(summaryRoot, order, prof, hub, rerender);
      };
    }

    const chkCharge = summaryRoot.querySelector("#chk-gmof-charge-hero");
    if (chkCharge) {
      chkCharge.onchange = (e) => { ui.chargeActiveHero = e.target.checked; };
    }

    const btnCopy = summaryRoot.querySelector("#btn-gmof-copy-quote");
    if (btnCopy) btnCopy.onclick = () => copyQuoteToClipboard(order);

    const btnQr = summaryRoot.querySelector("#btn-gmof-emit-qr");
    if (btnQr) btnQr.onclick = () => emitCommissionAsQr(order, hub);

    const btnDeliver = summaryRoot.querySelector("#btn-gmof-deliver-hero");
    if (btnDeliver && prof) {
      btnDeliver.onclick = () => {
        applyCommissionToHero(order, prof, hub);
        ui.lastMasterworkRoll = null;
        rerender();
      };
    }
  }

  /* --------------------------------------------------------------------------
     7. RENDERIZAÇÃO DOS 5 SERVIÇOS (MATERIAIS, MODIF., ENCANTAR, MUNIÇÃO, GEAR)
     -------------------------------------------------------------------------- */
  function renderServiceBody(panel, prof, ctx, rerender, refreshQuoteOnly) {
    if (!panel) return;
    const item = ctx.def;
    const rec = ctx.state;
    const kind = getItemKind(item);
    const matApi = getMats();
    const rulesApi = getOficData();
    const focApi = getFocAmmo();
    const origApi = getOrigApi();
    const reg = getMagicReg();

    // ---------- ABA 1: 68 MATERIAIS ----------
    if (ui.activeService === "srv-forjar") {
      if (kind === "clothing" || kind === "wonder") {
        const chk = checkTargetEnchantable(ctx.invItem, item);
        const orbCat = getOrbCatMeta(chk.categoryId);
        panel.innerHTML = `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <strong>${orbCat.icon} ${esc(getItemKindLabel(item))} (${esc(rec.customName)})</strong>
            <p style="font-size:0.8rem; margin:0.25rem 0 0.45rem;">
              Este tipo de peça não utiliza forja de liga metálica/pedra — calcule o encantamento na aba <strong>✨ Encantar</strong> com <strong>${orbCat.icon} ${esc(orbCat.label)}</strong> (ou 🌟 Universal).
            </p>
            <button type="button" id="btn-gmof-jump-enc" class="btn btn-arcane btn-sm">✨ Ir para Encantar</button>
          </div>`;
        const jBtn = panel.querySelector("#btn-gmof-jump-enc");
        if (jBtn) jBtn.onclick = () => { ui.activeService = "srv-encantar"; playSfx("click"); rerender(); };
        return;
      }

      const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
      const curIds = rec.materials && rec.materials.length ? rec.materials : [item.defaultMaterial || "ferro"];
      const q = norm(ui.matSearch);
      const filtered = allMats.filter((m) => {
        if (ui.matFamilyFilter !== "ALL" && m.family !== ui.matFamilyFilter) return false;
        if (ui.matTierFilter !== "ALL" && m.tier !== ui.matTierFilter) return false;
        if (q && !norm(`${m.name} ${m.shortDesc || ""} ${m.family || ""}`).includes(q)) return false;
        return true;
      });
      if (filtered.length && !allMats.some((m) => m.id === ui.selectedMaterialId)) ui.selectedMaterialId = filtered[0].id;
      const selectedMat = matApi && matApi.getById ? matApi.getById(ui.selectedMaterialId) : null;

      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.4rem;">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.matMode === "replace" ? "active" : ""}" id="btn-gmof-mat-rep">🔄 Forjar Novo Material</button>
            <button type="button" class="seg-btn ${ui.matMode === "join" ? "active" : ""}" id="btn-gmof-mat-join">🔗 Fundir +1 (SS/SA)</button>
          </div>
          ${isDuploItem(item) ? `
            <label class="check-pill" for="chk-gmof-duplo">
              <input type="checkbox" id="chk-gmof-duplo" ${ui.duploHalfPde ? "checked" : ""}>
              <span>Duplo (½ PDE)</span>
            </label>` : ""}
        </div>

        <div class="shelf-controls-row">
          <input type="text" id="gm-of-mat-search" placeholder="🔍 Filtrar os ${allMats.length} materiais..." value="${esc(ui.matSearch)}">
          <select id="gm-of-mat-fam">
            <option value="ALL">Todas Famílias</option>
            ${["Metal", "Vegetal", "Geológico", "Orgânico"].map((f) => `<option value="${f}" ${ui.matFamilyFilter === f ? "selected" : ""}>${f}</option>`).join("")}
          </select>
          <select id="gm-of-mat-tier">
            <option value="ALL">Todos Tiers</option>
            ${["D", "C", "B", "A", "S"].map((t) => `<option value="${t}" ${ui.matTierFilter === t ? "selected" : ""}>Tier ${t}</option>`).join("")}
          </select>
          <span class="badge badge-ink">${filtered.length}</span>
        </div>

        ${selectedMat && selectedMat.id === "elementium" ? `
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            <span class="mini-label">Afinidade Elementium:</span>
            ${["Fogo", "Frio", "Elétrico", "Ácido"].map((el) => `<button type="button" class="btn btn-sm ${ui.selectedElementiumType === el ? "btn-wax" : "btn-ink"}" data-gmof-el="${el}">${el}</button>`).join("")}
          </div>` : ""}

        <div class="service-item-list" style="margin-top:0.45rem; max-height:430px; overflow-y:auto;">
          ${filtered.map((m) => {
            const itemOk = checkMaterialAllowedOnItem(item, m);
            const joinOk = ui.matMode === "join" && matApi && typeof matApi.validateMaterialJoin === "function"
              ? matApi.validateMaterialJoin(curIds, m.id)
              : { ok: true };
            const locked = !itemOk.ok || !joinOk.ok;
            return `
              <button type="button" class="service-card ${ui.selectedMaterialId === m.id ? "selected" : ""} ${locked ? "locked" : ""}" data-gmof-mat="${esc(m.id)}">
                <div class="service-card-head">
                  <strong><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${(m.palette && m.palette.base) || "#9ca3af"};border:1px solid #24180e;margin-right:4px;"></span>${esc(m.name)}</strong>
                  <span class="tier-ribbon tier-${esc(m.tier)}">T${esc(m.tier)} ${fmtMod(m.bonus)}</span>
                </div>
                <p style="font-size:0.76rem; margin:0.15rem 0;">${esc(getMaterialSummaryForItem(m, item))}</p>
                <div class="inline-controls wrap" style="font-size:0.72rem; justify-content:space-between;">
                  <span>${m.costMult}× PDE • ${esc(m.family)}</span>
                  ${locked ? `<span style="color:var(--wax);">🔒 Incompatível</span>` : ""}
                </div>
              </button>`;
          }).join("") || `<div class="muted-note">Nenhum material encontrado.</div>`}
        </div>`;

      panel.querySelector("#btn-gmof-mat-rep").onclick = () => { ui.matMode = "replace"; playSfx("click"); rerender(); };
      panel.querySelector("#btn-gmof-mat-join").onclick = () => { ui.matMode = "join"; playSfx("click"); rerender(); };
      const dupChk = panel.querySelector("#chk-gmof-duplo");
      if (dupChk) dupChk.onchange = (e) => { ui.duploHalfPde = e.target.checked; refreshQuoteOnly(); };

      const msInp = panel.querySelector("#gm-of-mat-search");
      if (msInp) {
        msInp.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.matSearch = e.target.value;
          renderServiceBody(panel, prof, ctx, rerender, refreshQuoteOnly);
          const re = panel.querySelector("#gm-of-mat-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }
      panel.querySelector("#gm-of-mat-fam").onchange = (e) => { ui.matFamilyFilter = e.target.value; rerender(); };
      panel.querySelector("#gm-of-mat-tier").onchange = (e) => { ui.matTierFilter = e.target.value; rerender(); };
      panel.querySelectorAll("[data-gmof-el]").forEach((b) => {
        b.onclick = () => { ui.selectedElementiumType = b.dataset.gmofEl; playSfx("click"); rerender(); };
      });
      panel.querySelectorAll("[data-gmof-mat]").forEach((card) => {
        card.onclick = () => {
          ui.selectedMaterialId = card.dataset.gmofMat;
          ui.lastMasterworkRoll = null;
          playSfx("click");
          rerender();
        };
      });
      return;
    }

    // ---------- ABA 2: 25 MODIFICAÇÕES ESTRUTURAIS (PDE) ----------
    if (ui.activeService === "srv-modificar") {
      const mods = getAllModsList();
      const q = norm(ui.modSearch);
      const filtered = mods.filter((m) => !q || norm(`${m.name} ${m.effect || ""} ${m.compatLabel || ""}`).includes(q));
      const appliedIds = (rec.modifications || []).map((x) => x.id || x);
      const selMod = getModById(ui.selectedModId);
      const allMasteries = (global.GRIMORIO_REGRAS && global.GRIMORIO_REGRAS.MASTERIES_DB)
        ? Object.keys(global.GRIMORIO_REGRAS.MASTERIES_DB)
        : FALLBACK_MASTERIES;
      const armApi = getArmas();
      const subtleWeapons = (armApi && typeof armApi.getAll === "function" ? armApi.getAll() : []).filter((w) => w.group === "Sutis");

      let extraConfigHtml = "";
      if (selMod) {
        if (selMod.id === "dano_extra") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><span class="mini-label">Tipo de Dano:</span>${["Cortante", "Perfurante", "Concussão"].map((t) => `<button type="button" class="btn btn-sm ${ui.modExtraDmgType === t ? "btn-wax" : "btn-ink"}" data-gmof-mod-dmg="${t}">${t}</button>`).join("")}</div>`;
        } else if (["maestria_adicional", "maestria_reconfigurada", "arma_gemea"].includes(selMod.id)) {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-gmof-mastery" class="inline-field">Maestria:<select id="sel-gmof-mastery">${allMasteries.map((m) => `<option value="${esc(m)}" ${ui.modSelectedMastery === m ? "selected" : ""}>${esc(m)}</option>`).join("")}</select></label></div>`;
        } else if (selMod.id === "remocao_maestria") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "dice" ? "btn-wax" : "btn-ink"}" data-gmof-rem="dice">🎲 +1 Passo Dado</button><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "cost" ? "btn-wax" : "btn-ink"}" data-gmof-rem="cost">💰 −30 po PDE</button></div>`;
        } else if (selMod.id === "ferramenta_integrada") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="inp-gmof-tool" class="inline-field">Ferramenta:<input type="text" id="inp-gmof-tool" value="${esc(ui.modToolName)}"></label></div>`;
        } else if (selMod.id === "suporte_baioneta" && subtleWeapons.length) {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-gmof-bayonet" class="inline-field">Arma Sutil:<select id="sel-gmof-bayonet">${subtleWeapons.map((sw) => `<option value="${esc(sw.id)}" ${ui.modBayonetId === sw.id ? "selected" : ""}>${esc(sw.name)}</option>`).join("")}</select></label></div>`;
        }
      }

      panel.innerHTML = `
        <input type="text" id="gm-of-mod-search" placeholder="🔍 Filtrar as ${mods.length} modificações estruturais..." value="${esc(ui.modSearch)}" style="width:100%;">
        ${extraConfigHtml}
        <div class="service-item-list" style="margin-top:0.45rem; max-height:430px; overflow-y:auto;">
          ${filtered.map((m) => {
            const compat = checkModCompat(m, item, rec);
            return `
              <button type="button" class="service-card ${ui.selectedModId === m.id ? "selected" : ""} ${!compat.ok ? "locked" : ""}" data-gmof-mod="${esc(m.id)}">
                <div class="service-card-head">
                  <strong>${esc(m.name)}</strong>
                  <span class="badge badge-gold">${m.costPo > 0 ? `+${m.costPo} po` : "Grátis"}</span>
                </div>
                <p style="font-size:0.76rem; margin:0.15rem 0;">${esc(m.effect)}</p>
                <div class="inline-controls wrap" style="font-size:0.71rem; justify-content:space-between;">
                  <span>${esc(m.compatLabel || "")}</span>
                  ${appliedIds.includes(m.id) ? `<span style="color:var(--emerald);">✔ Aplicada</span>` : (!compat.ok ? `<span style="color:var(--wax);">🔒</span>` : "")}
                </div>
              </button>`;
          }).join("")}
        </div>`;

      const modsInp = panel.querySelector("#gm-of-mod-search");
      if (modsInp) {
        modsInp.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.modSearch = e.target.value;
          renderServiceBody(panel, prof, ctx, rerender, refreshQuoteOnly);
          const re = panel.querySelector("#gm-of-mod-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }
      panel.querySelectorAll("[data-gmof-mod-dmg]").forEach((b) => { b.onclick = () => { ui.modExtraDmgType = b.dataset.gmofModDmg; rerender(); }; });
      panel.querySelectorAll("[data-gmof-rem]").forEach((b) => { b.onclick = () => { ui.modRemovalChoice = b.dataset.gmofRem; rerender(); }; });
      const mSel = panel.querySelector("#sel-gmof-mastery"); if (mSel) mSel.onchange = (e) => { ui.modSelectedMastery = e.target.value; };
      const tInp = panel.querySelector("#inp-gmof-tool"); if (tInp) tInp.oninput = (e) => { ui.modToolName = e.target.value; };
      const bSel = panel.querySelector("#sel-gmof-bayonet"); if (bSel) bSel.onchange = (e) => { ui.modBayonetId = e.target.value; };
      panel.querySelectorAll("[data-gmof-mod]").forEach((card) => {
        card.onclick = () => { ui.selectedModId = card.dataset.gmofMod; playSfx("click"); rerender(); };
      });
      return;
    }

    // ---------- ABA 3: ENCANTAR (65 ORBES 12+1 + CATÁLOGO 800+) ----------
    if (ui.activeService === "srv-encantar") {
      const enchCheck = checkTargetEnchantable(ctx.invItem, item);
      if (!enchCheck.ok || !enchCheck.categoryId) {
        panel.innerHTML = `<div class="lock-notice">🚫 <strong>Encantamento bloqueado:</strong> ${esc(enchCheck.message || "Consumíveis e Artefatos não podem ser encantados com Orbes de Essência.")}</div>`;
        return;
      }

      const rules = rulesApi.ENCHANTMENT_RULES || [];
      const reqCat = enchCheck.categoryId;
      const catMeta = getOrbCatMeta(reqCat);
      const needsMetalTier = Boolean(catMeta.requiresMetalTier);
      const wantedRarityName = ENCHANT_TIER_TO_RARITY[ui.selectedEnchantId] || "Comum";
      const matchingCatalog = (reg && typeof reg.getEnchantableItemsByOrb === "function")
        ? reg.getEnchantableItemsByOrb(reqCat, wantedRarityName, { query: ui.enchantCatalogSearch })
        : [];
      if (ui.selectedEnchantRecipeId && !matchingCatalog.some((r) => r.id === ui.selectedEnchantRecipeId)) {
        ui.selectedEnchantRecipeId = "";
      }

      panel.innerHTML = `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.45rem;">
          <strong>${catMeta.icon} Essência Requerida: ${esc(catMeta.label)} (ou 🌟 Universal)</strong>
          <div class="muted-note" style="font-size:0.75rem; margin-top:0.12rem;">
            ${needsMetalTier
              ? "Raro exige StarWood+, Muito Raro exige StarStone+, Lendário exige StarMetal. Com 1 Orbe compatível o custo fica em 1× (contra 3× somente em moedas)."
              : `${esc(catMeta.desc)} Dispensa liga metálica — basta 1 Orbe da Essência (1×) ou 3× em moedas.`}
          </div>
        </div>

        <div class="service-item-list">
          ${rules.map((e) => {
            const countForRarity = (reg && typeof reg.getEnchantableItemsByOrb === "function")
              ? reg.getEnchantableItemsByOrb(reqCat, ENCHANT_TIER_TO_RARITY[e.id] || e.name).length
              : 0;
            return `
              <button type="button" class="service-card ${ui.selectedEnchantId === e.id ? "selected" : ""}" data-gmof-enc="${esc(e.id)}">
                <div class="service-card-head">
                  <strong>✨ ${esc(e.name)}</strong>
                  <span class="badge badge-arcane">${fmtPo(e.costPo)} (1×)</span>
                </div>
                <p style="font-size:0.75rem; margin:0.15rem 0 0;">
                  ${needsMetalTier ? `Liga: ${esc(e.reqLabel)}` : "Sem requisito de liga"} • ⏱️ ${e.hours}h${countForRarity > 0 ? ` • 📖 ${countForRarity} receitas` : ""}
                </p>
              </button>`;
          }).join("")}
        </div>

        <div class="parchment-box" style="margin-top:0.5rem; padding:0.55rem;">
          <div class="mini-label" style="margin-bottom:0.3rem;">📖 Catálogo de Receitas (${catMeta.icon} ${esc(catMeta.short)} • ${esc(wantedRarityName)} — ${matchingCatalog.length} itens)</div>
          <div class="shelf-controls-row" style="margin-bottom:0.4rem;">
            <input type="text" id="gm-of-enc-search" placeholder="🔍 Filtrar catálogo..." value="${esc(ui.enchantCatalogSearch)}">
            <select id="gm-of-enc-recipe" style="flex:1.4;">
              <option value="">— Encantamento livre / personalizado —</option>
              ${matchingCatalog.slice(0, 140).map((r) => `<option value="${esc(r.id)}" ${ui.selectedEnchantRecipeId === r.id ? "selected" : ""}>${esc(r.name)} (${esc(r.source || "DMG 2024")})</option>`).join("")}
            </select>
          </div>
          <div class="field-pair">
            <label for="gm-of-enc-name">Nome do Encantamento
              <input type="text" id="gm-of-enc-name" value="${esc(ui.enchantName)}" placeholder="Ex.: Lâmina Flamejante, Tapete Voador">
            </label>
            <label for="gm-of-enc-desc">Descrição / Efeito
              <input type="text" id="gm-of-enc-desc" value="${esc(ui.enchantDesc)}" placeholder="Efeito mágico selado na peça...">
            </label>
          </div>
        </div>`;

      panel.querySelectorAll("[data-gmof-enc]").forEach((card) => {
        card.onclick = () => {
          ui.selectedEnchantId = card.dataset.gmofEnc;
          ui.selectedEnchantRecipeId = "";
          playSfx("click");
          rerender();
        };
      });

      const encSearch = panel.querySelector("#gm-of-enc-search");
      if (encSearch) {
        encSearch.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.enchantCatalogSearch = e.target.value;
          renderServiceBody(panel, prof, ctx, rerender, refreshQuoteOnly);
          const re = panel.querySelector("#gm-of-enc-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }

      const selRec = panel.querySelector("#gm-of-enc-recipe");
      if (selRec) {
        selRec.onchange = (e) => {
          ui.selectedEnchantRecipeId = e.target.value;
          const chosen = matchingCatalog.find((r) => r.id === ui.selectedEnchantRecipeId);
          if (chosen) {
            ui.enchantName = chosen.name;
            ui.enchantDesc = chosen.effect || chosen.desc || "";
            const nEl = panel.querySelector("#gm-of-enc-name");
            const dEl = panel.querySelector("#gm-of-enc-desc");
            if (nEl) nEl.value = ui.enchantName;
            if (dEl) dEl.value = ui.enchantDesc;
          }
          playSfx("click");
          refreshQuoteOnly();
        };
      }

      panel.querySelector("#gm-of-enc-name").oninput = (e) => { ui.enchantName = e.target.value; refreshQuoteOnly(); };
      panel.querySelector("#gm-of-enc-desc").oninput = (e) => { ui.enchantDesc = e.target.value; };
      return;
    }

    // ---------- ABA 4: REPARO, MUNIÇÕES & 11 PÓLVORAS ----------
    if (ui.activeService === "srv-municao") {
      const catTabs = [
        { id: "repair", label: "🔧 Reparo" },
        { id: "craft_ammo", label: "⚒️ Forjar Munição" },
        { id: "ammo", label: "🏹 Munição" },
        { id: "ammomod", label: "🎯 Mod. Munição" },
        { id: "powder", label: "💥 11 Pólvoras" },
        { id: "oil", label: "🧴 Óleo" }
      ];

      let innerHtml = "";
      if (ui.shopCategory === "repair") {
        const pen = Math.min(0, Math.max(-5, Number(rec.durabilityPenalty) || 0));
        innerHtml = `
          <div class="feature-card" style="border-left-color:${pen < 0 ? "var(--wax)" : "var(--emerald)"};">
            <strong>🔧 Reparo de Desgaste (${esc(rec.customName)})</strong>
            ${!ctx.isHeroItem ? `
              <div class="inline-controls wrap" style="margin-top:0.4rem;">
                <span class="mini-label">Nível de Desgaste:</span>
                ${[-1, -2, -3, -4, -5].map((n) => `
                  <button type="button" class="btn btn-sm ${ui.customWearPenalty === n ? "btn-wax" : "btn-ink"}" data-gmof-wear="${n}">
                    ${n === -5 ? "−5 (Quebrado)" : String(n)}
                  </button>`).join("")}
              </div>` : `<div class="muted-note" style="margin-top:0.25rem;">Desgaste atual na ficha: <strong>${pen === 0 ? "Intacto (0)" : pen}</strong></div>`}
          </div>`;
      } else if (ui.shopCategory === "craft_ammo") {
        const ammoTypes = (focApi && focApi.AMMO_CRAFT_TYPES) || [];
        const ammoMods = rulesApi.AMMO_MODS_DB || [];
        const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
        innerHtml = `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <div class="field-pair">
              <label for="sel-gmof-ca-type">Tipo<select id="sel-gmof-ca-type">${ammoTypes.map((a) => `<option value="${esc(a.id)}" ${ui.craftAmmoTypeId === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>
              <label for="sel-gmof-ca-mat">Material<select id="sel-gmof-ca-mat">${allMats.map((m) => `<option value="${esc(m.id)}" ${ui.craftAmmoMatId === m.id ? "selected" : ""}>${esc(m.name)} (T${m.tier})</option>`).join("")}</select></label>
              <label for="sel-gmof-ca-mod">Modificação<select id="sel-gmof-ca-mod">${ammoMods.map((am) => `<option value="${esc(am.id)}" ${ui.craftAmmoModId === am.id ? "selected" : ""}>${esc(am.name)}</option>`).join("")}</select></label>
              <label for="inp-gmof-ca-bat">Lotes (2d4)<input type="number" id="inp-gmof-ca-bat" min="1" max="20" value="${ui.craftAmmoBatches}"></label>
            </div>
            <label class="check-pill" for="chk-gmof-ca-col" style="margin-top:0.4rem;">
              <input type="checkbox" id="chk-gmof-ca-col" ${ui.craftAmmoColossal ? "checked" : ""}>
              <span>🗿 Colossal (+1 kg, ×2 PDE)</span>
            </label>
          </div>`;
      } else if (ui.shopCategory === "ammo") {
        innerHtml = `<div class="service-item-list">${(rulesApi.AMMO_BASE_DB || []).map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-gmof-shop="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "ammomod") {
        const list = (rulesApi.AMMO_MODS_DB || []).filter((x) => x.id !== "comum");
        innerHtml = `<div class="service-item-list">${list.map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-gmof-shop="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div><p style="font-size:0.75rem; margin:0.15rem 0 0;">${esc(a.summary)}</p></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "powder") {
        innerHtml = `<div class="service-item-list">${(rulesApi.GUNPOWDER_DB || []).map((g) => `<button type="button" class="service-card ${ui.selectedShopItemId === g.id ? "selected" : ""}" data-gmof-shop="${esc(g.id)}"><div class="service-card-head"><strong>${esc(g.name)}</strong><span class="badge badge-gold">${fmtPo(g.costPo10)} / 10</span></div><p style="font-size:0.75rem; margin:0.15rem 0 0;">${esc(g.summary)}</p></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, description: "5 usos por frasco." };
        innerHtml = `<div class="feature-card" style="border-left-color:var(--gold);"><strong>🧴 ${esc(oil.name)} (${fmtPo(oil.costPo)} / 5 usos)</strong><p style="font-size:0.79rem; margin:0.2rem 0 0;">${esc(oil.description || "")}</p></div>`;
      }

      const showQty = ui.shopCategory !== "repair" && ui.shopCategory !== "craft_ammo";
      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.45rem;">
          <div class="inline-controls wrap">${catTabs.map((c) => `<button type="button" class="btn btn-sm ${ui.shopCategory === c.id ? "btn-wax" : "btn-ink"}" data-gmof-scat="${c.id}">${c.label}</button>`).join("")}</div>
          ${showQty ? `<label for="inp-gmof-qty" class="inline-field">Lotes:<input type="number" id="inp-gmof-qty" min="1" max="50" value="${ui.shopQty}" style="width:66px;"></label>` : ""}
        </div>
        ${innerHtml}`;

      panel.querySelectorAll("[data-gmof-scat]").forEach((b) => {
        b.onclick = () => {
          ui.shopCategory = b.dataset.gmofScat;
          if (ui.shopCategory === "ammo") ui.selectedShopItemId = "flecha";
          if (ui.shopCategory === "ammomod") ui.selectedShopItemId = "franco_atirador";
          if (ui.shopCategory === "powder") ui.selectedShopItemId = "negra";
          playSfx("click");
          rerender();
        };
      });
      panel.querySelectorAll("[data-gmof-wear]").forEach((b) => {
        b.onclick = () => { ui.customWearPenalty = parseInt(b.dataset.gmofWear, 10) || -1; playSfx("click"); rerender(); };
      });
      panel.querySelectorAll("[data-gmof-shop]").forEach((c) => {
        c.onclick = () => { ui.selectedShopItemId = c.dataset.gmofShop; playSfx("click"); rerender(); };
      });
      const qInp = panel.querySelector("#inp-gmof-qty");
      if (qInp) qInp.oninput = (e) => { ui.shopQty = Math.max(1, parseInt(e.target.value, 10) || 1); refreshQuoteOnly(); };
      const caType = panel.querySelector("#sel-gmof-ca-type"); if (caType) caType.onchange = (e) => { ui.craftAmmoTypeId = e.target.value; refreshQuoteOnly(); };
      const caMat = panel.querySelector("#sel-gmof-ca-mat"); if (caMat) caMat.onchange = (e) => { ui.craftAmmoMatId = e.target.value; refreshQuoteOnly(); };
      const caMod = panel.querySelector("#sel-gmof-ca-mod"); if (caMod) caMod.onchange = (e) => { ui.craftAmmoModId = e.target.value; refreshQuoteOnly(); };
      const caBat = panel.querySelector("#inp-gmof-ca-bat"); if (caBat) caBat.oninput = (e) => { ui.craftAmmoBatches = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); refreshQuoteOnly(); };
      const caCol = panel.querySelector("#chk-gmof-ca-col"); if (caCol) caCol.onchange = (e) => { ui.craftAmmoColossal = e.target.checked; refreshQuoteOnly(); };
      return;
    }

    // ---------- ABA 5: FERRAMENTAS & INSTRUMENTOS ----------
    if (ui.activeService === "srv-ferramentas") {
      const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
      const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
      const isTool = ui.gearSubTab === "tools";
      const list = isTool ? toolsList : instsList;
      const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
      const eligibleMats = isTool ? allMats.filter((m) => m.family === "Metal") : allMats;
      if (eligibleMats.length && !eligibleMats.some((m) => m.id === ui.selectedGearMatId)) ui.selectedGearMatId = eligibleMats[0].id;

      panel.innerHTML = `
        <div class="segmented" style="margin-bottom:0.5rem;">
          <button type="button" class="seg-btn ${isTool ? "active" : ""}" id="btn-gmof-gear-tools">🛠️ Ferramentas (Metais)</button>
          <button type="button" class="seg-btn ${!isTool ? "active" : ""}" id="btn-gmof-gear-insts">🎵 Instrumentos (Qualquer Mat.)</button>
        </div>
        <div class="field-pair">
          <label for="sel-gmof-gear-item">${isTool ? "Ferramenta de Ofício" : "Instrumento Musical"}
            <select id="sel-gmof-gear-item">
              ${list.map((g) => `<option value="${esc(g.id)}" ${(isTool ? ui.selectedToolId : ui.selectedInstrumentId) === g.id ? "selected" : ""}>${esc(g.name)} (${isTool ? (g.costPo || 15) : 75} po base)</option>`).join("")}
            </select>
          </label>
          <label for="sel-gmof-gear-mat">Material (${eligibleMats.length})
            <select id="sel-gmof-gear-mat">
              ${eligibleMats.map((m) => `<option value="${esc(m.id)}" ${ui.selectedGearMatId === m.id ? "selected" : ""}>${esc(m.name)} (T${m.tier} • ${fmtMod(m.bonus)} • ${m.costMult}×)</option>`).join("")}
            </select>
          </label>
        </div>`;

      panel.querySelector("#btn-gmof-gear-tools").onclick = () => { ui.gearSubTab = "tools"; playSfx("click"); rerender(); };
      panel.querySelector("#btn-gmof-gear-insts").onclick = () => { ui.gearSubTab = "instruments"; playSfx("click"); rerender(); };
      panel.querySelector("#sel-gmof-gear-item").onchange = (e) => {
        if (isTool) ui.selectedToolId = e.target.value;
        else ui.selectedInstrumentId = e.target.value;
        refreshQuoteOnly();
      };
      panel.querySelector("#sel-gmof-gear-mat").onchange = (e) => {
        ui.selectedGearMatId = e.target.value;
        ui.lastMasterworkRoll = null;
        refreshQuoteOnly();
      };
    }
  }

  /* --------------------------------------------------------------------------
     8. RENDER PRINCIPAL (SPLIT-SCREEN NO HUB DO MESTRE)
     -------------------------------------------------------------------------- */
  function render(params) {
    const p = params || {};
    const prof = p.prof || (getStore() && getStore().getActiveProfile ? getStore().getActiveProfile() : null);
    const bodyEl = p.bodyEl;
    const hub = p.hub || getHub();
    if (!bodyEl) return;

    const rerender = () => render({ prof, bodyEl, rootRender: p.rootRender, hub });
    const ctx = resolveTargetContext(prof);
    const order = computeCommissionQuote(prof);
    const baseCatalog = getBaseCatalogList();
    const matApi = getMats();
    const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    const enchChk = checkTargetEnchantable(ctx.invItem, ctx.def);
    const orbMeta = enchChk.ok && enchChk.categoryId ? getOrbCatMeta(enchChk.categoryId) : null;

    const serviceTabs = [
      { id: "srv-forjar",      label: "⛏️ 68 Materiais" },
      { id: "srv-modificar",   label: "⚙️ 25 Modif." },
      { id: "srv-encantar",    label: "✨ Encantar (65 Orbes)" },
      { id: "srv-municao",     label: "🏹 Munição & Reparo" },
      { id: "srv-ferramentas", label: "🛠️ Ferram. & Inst." }
    ];

    bodyEl.innerHTML = `
      <div class="gm-split-layout no-glossary">
        <!-- COLUNA ESQUERDA: PEÇA-ALVO, TAXA/EXTRAS & ORÇAMENTO AO VIVO -->
        <div class="gm-list-col" style="gap:0.6rem;">
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>🔨 Peça da Encomenda</strong>
              ${orbMeta ? `<span class="badge badge-arcane">${orbMeta.icon} ${esc(orbMeta.short)}</span>` : `<span class="badge badge-ink">🚫 Sem Orbe</span>`}
            </div>

            <div class="segmented full-width" style="margin-bottom:0.45rem;">
              <button type="button" class="seg-btn ${ui.targetSource === "custom" ? "active" : ""}" id="btn-gmof-src-custom" style="flex:1;">📐 Avulso / Catálogo</button>
              <button type="button" class="seg-btn ${ui.targetSource === "hero" ? "active" : ""}" id="btn-gmof-src-hero" style="flex:1;" ${!ctx.heroItems.length ? "disabled" : ""}>
                🎒 Herói (${ctx.heroItems.length})
              </button>
            </div>

            ${ui.targetSource === "hero" && ctx.heroItems.length ? `
              <label for="sel-gmof-hero-item" class="mini-label" style="display:block;">Equipamento de ${esc(prof ? prof.character.name : "Herói")}:
                <select id="sel-gmof-hero-item" style="width:100%; margin-top:0.2rem;">
                  ${ctx.heroItems.map((it) => `<option value="${esc(it.id)}" ${ctx.invItem && it.id === ctx.invItem.id ? "selected" : ""}>${esc(it.name)}${it.equipped ? " [Eq.]" : ""}</option>`).join("")}
                </select>
              </label>
              <div class="muted-note" style="font-size:0.74rem; margin-top:0.3rem;">
                PDE base: <strong>${fmtPo(getBasePdeWithMods(ctx.def, ctx.state))}</strong> • Materiais: <strong>${esc((ctx.state.materials || []).join(", "))}</strong>
              </div>` : `
              <label for="sel-gmof-catalog" class="mini-label" style="display:block; margin-bottom:0.35rem;">Puxar Peça do Catálogo (opcional)
                <select id="sel-gmof-catalog" style="width:100%; margin-top:0.18rem;">
                  <option value="">— Personalizado livre —</option>
                  ${baseCatalog.map((c) => `<option value="${esc(c.id)}" ${ui.catalogPickId === c.id ? "selected" : ""}>${esc(c.name)} (${fmtPo(c.costPo || c.pricePo || 10)})</option>`).join("")}
                </select>
              </label>
              <div class="field-pair" style="margin-bottom:0.35rem;">
                <label for="inp-gmof-cname">Nome da Peça
                  <input type="text" id="inp-gmof-cname" value="${esc(ui.customName)}">
                </label>
                <label for="sel-gmof-ckind">Tipo
                  <select id="sel-gmof-ckind">
                    ${CUSTOM_KIND_OPTIONS.map((k) => `<option value="${k.id}" ${ui.customKind === k.id ? "selected" : ""}>${k.label}</option>`).join("")}
                  </select>
                </label>
              </div>
              <div class="field-pair">
                <label for="inp-gmof-pde">PDE Base (po)
                  <input type="number" id="inp-gmof-pde" min="1" value="${ui.customBasePde}">
                </label>
                <label for="sel-gmof-cmat">Material Atual
                  <select id="sel-gmof-cmat">
                    ${allMats.map((m) => `<option value="${esc(m.id)}" ${ui.customBaseMatId === m.id ? "selected" : ""}>${esc(m.name)} (T${m.tier})</option>`).join("")}
                  </select>
                </label>
              </div>`}
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>⚙️ Taxa &amp; Modificadores</strong>
              <span class="badge badge-ink">+${ui.serviceFeePct}% Taxa</span>
            </div>
            <label for="inp-gmof-fee" class="mini-label" style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.45rem;">
              <span>Taxa da Oficina (%):</span>
              <input type="number" id="inp-gmof-fee" min="0" max="200" step="5" value="${ui.serviceFeePct}" style="width:76px; text-align:center;">
            </label>
            <div class="tactical-checks" style="flex-direction:column; align-items:stretch; gap:0.28rem;">
              <label class="check-pill" for="chk-gmof-supplied" style="justify-content:flex-start;">
                <input type="checkbox" id="chk-gmof-supplied" ${ui.supplied ? "checked" : ""}>
                <span>${ui.activeService === "srv-encantar" ? "🔮 Cliente fornece o Orbe compatível (1× base)" : "🎒 Cliente fornece matéria-prima (−50%)"}</span>
              </label>
              <label class="check-pill" for="chk-gmof-helper" style="justify-content:flex-start;">
                <input type="checkbox" id="chk-gmof-helper" ${ui.hasHelper ? "checked" : ""}>
                <span>🤝 Ajudante (+50% da taxa • −50% prazo)</span>
              </label>
              <label class="check-pill" for="chk-gmof-courier" style="justify-content:flex-start;">
                <input type="checkbox" id="chk-gmof-courier" ${ui.hasCourier ? "checked" : ""}>
                <span>🏇 Entregador (+15% envio à distância)</span>
              </label>
              <label class="check-pill" for="chk-gmof-haste" style="justify-content:flex-start;">
                <input type="checkbox" id="chk-gmof-haste" ${ui.isHaste ? "checked" : ""}>
                <span>⚡ Pressa (−50% prazo • −1 bônus)</span>
              </label>
            </div>
          </div>

          <div id="gmof-summary-root">${buildSummaryHtml(order, prof)}</div>
        </div>

        <!-- COLUNA DIREITA: 5 SERVIÇOS DA CALCULADORA -->
        <div class="gm-detail-col">
          <div class="parchment-box">
            <div class="segmented wrap" style="margin-bottom:0.55rem;">
              ${serviceTabs.map((tb) => `<button type="button" class="seg-btn ${ui.activeService === tb.id ? "active" : ""}" data-gmof-srv="${tb.id}">${tb.label}</button>`).join("")}
            </div>
            <div id="gmof-service-body"></div>
          </div>
        </div>
      </div>`;

    const summaryRoot = bodyEl.querySelector("#gmof-summary-root");
    const serviceRoot = bodyEl.querySelector("#gmof-service-body");

    const refreshQuoteOnly = () => {
      const freshOrder = computeCommissionQuote(prof);
      if (summaryRoot) {
        summaryRoot.innerHTML = buildSummaryHtml(freshOrder, prof);
        bindSummaryActions(summaryRoot, freshOrder, prof, hub, rerender);
      }
    };

    bindSummaryActions(summaryRoot, order, prof, hub, rerender);
    renderServiceBody(serviceRoot, prof, ctx, rerender, refreshQuoteOnly);

    // Eventos da Coluna Esquerda
    bodyEl.querySelector("#btn-gmof-src-custom").onclick = () => { ui.targetSource = "custom"; playSfx("click"); rerender(); };
    const bHeroSrc = bodyEl.querySelector("#btn-gmof-src-hero");
    if (bHeroSrc) bHeroSrc.onclick = () => { ui.targetSource = "hero"; playSfx("click"); rerender(); };

    const selHero = bodyEl.querySelector("#sel-gmof-hero-item");
    if (selHero) selHero.onchange = (e) => { ui.heroItemId = e.target.value; ui.selectedEnchantRecipeId = ""; playSfx("click"); rerender(); };

    const selCat = bodyEl.querySelector("#sel-gmof-catalog");
    if (selCat) {
      selCat.onchange = (e) => {
        ui.catalogPickId = e.target.value;
        const picked = baseCatalog.find((c) => c.id === ui.catalogPickId);
        if (picked) {
          ui.customName = picked.name;
          ui.customBasePde = Math.max(1, Number(picked.costPo != null ? picked.costPo : picked.pricePo) || 10);
          ui.customWeightKg = Math.max(0.1, Number(picked.weightKg) || 1);
          ui.customBaseMatId = picked.defaultMaterial || "ferro";
          const k = getItemKind(picked);
          ui.customKind = k === "armor"
            ? (picked.armorCategory === "Leve" ? "armor_l" : (picked.armorCategory === "Pesada" ? "armor_h" : "armor"))
            : k;
        }
        playSfx("click");
        rerender();
      };
    }

    const inpCName = bodyEl.querySelector("#inp-gmof-cname");
    if (inpCName) inpCName.oninput = (e) => { ui.customName = e.target.value; refreshQuoteOnly(); };
    const selCKind = bodyEl.querySelector("#sel-gmof-ckind");
    if (selCKind) selCKind.onchange = (e) => {
      ui.customKind = e.target.value;
      ui.catalogPickId = "";
      ui.selectedEnchantRecipeId = "";
      playSfx("click");
      rerender();
    };
    const inpPde = bodyEl.querySelector("#inp-gmof-pde");
    if (inpPde) inpPde.oninput = (e) => { ui.customBasePde = Math.max(1, Number(e.target.value) || 1); refreshQuoteOnly(); };
    const selCMat = bodyEl.querySelector("#sel-gmof-cmat");
    if (selCMat) selCMat.onchange = (e) => { ui.customBaseMatId = e.target.value; rerender(); };

    const inpFee = bodyEl.querySelector("#inp-gmof-fee");
    if (inpFee) inpFee.oninput = (e) => { ui.serviceFeePct = Math.max(0, Math.min(200, Number(e.target.value) || 0)); refreshQuoteOnly(); };
    bodyEl.querySelector("#chk-gmof-supplied").onchange = (e) => { ui.supplied = e.target.checked; refreshQuoteOnly(); };
    bodyEl.querySelector("#chk-gmof-helper").onchange = (e) => { ui.hasHelper = e.target.checked; refreshQuoteOnly(); };
    bodyEl.querySelector("#chk-gmof-courier").onchange = (e) => { ui.hasCourier = e.target.checked; refreshQuoteOnly(); };
    bodyEl.querySelector("#chk-gmof-haste").onchange = (e) => { ui.isHaste = e.target.checked; refreshQuoteOnly(); };

    bodyEl.querySelectorAll("[data-gmof-srv]").forEach((btn) => {
      btn.onclick = () => {
        ui.activeService = btn.dataset.gmofSrv;
        playSfx("click");
        rerender();
      };
    });
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO & AUTO-REGISTRO NO HUB DO MESTRE
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "7.2.0",
    render,
    computeCommissionQuote,
    buildQuotePlainText
  };

  global.LIVRO_ALMA_MESTRE_OFICINA = API;
  if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.registerTabModule === "function") {
    global.LIVRO_ALMA_MESTRE_HUB.registerTabModule("oficina", API);
  }
})(window);
