/* ============================================================================
   LIVRO DA ALMA v7.1 — OFICINA NPC UNIFICADA AOS 65 ORBES DE ESSÊNCIA (12+1)
   Arquivo: js/ui/oficina-npc-ui.js
   Exportação Global: window.LIVRO_ALMA_OFICINA_UI (+ alias GRIMORIO_OFICINA)
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO / GRIMORIO_VISUAL_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - data/itens-magicos/registro-itens-magicos.js (LIVRO_ALMA_REGISTRO_ITENS_MAGICOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/oficina/artesaos-npc.js (GRIMORIO_NPCS_MONSTROS)
     - data/oficina/focos-municoes.js (GRIMORIO_FOCOS_MUNICOES)
   Novidades v7.1:
     - Suporte completo às 12 Categorias de Orbes + 🌟 Universal (65 Orbes)
     - Seletor de alvo aceita qualquer item permanente (Tapetes, Vassouras,
       Joias, Máscaras, Instrumentos, Espelhos, Recipientes, Estatuetas, etc.)
     - Bloqueio rigoroso contra encantamento de Consumíveis e Artefatos
     - Seletor de receitas do catálogo (800+ itens permanentes) na aba ✨ Encantar
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;
  let storeListenersBound = false;

  const ui = {
    selectedNpcId: "adrik",
    selectedItemId: null,
    activeService: "srv-forjar",

    matMode: "replace",
    matFamilyFilter: "ALL",
    matTierFilter: "ALL",
    matSearch: "",
    selectedMaterialId: "aco",
    selectedElementiumType: "Fogo",
    duploHalfPde: false,

    modSearch: "",
    selectedModId: null,
    modExtraDmgType: "Perfurante",
    modSelectedMastery: "Crítico",
    modReplaceOldMastery: "",
    modRemovalChoice: "dice",
    modToolName: "Pé de cabra",
    modBayonetId: "adaga",

    selectedEnchantId: "comum",
    enchantCatalogSearch: "",
    selectedEnchantRecipeId: "",
    enchantName: "",
    enchantDesc: "",

    shopCategory: "repair",
    selectedShopItemId: "reparo_total",
    shopQty: 1,

    craftAmmoTypeId: "flecha",
    craftAmmoMatId: "ferro",
    craftAmmoModId: "comum",
    craftAmmoColossal: false,
    craftAmmoBatches: 1,

    gearSubTab: "tools",
    selectedToolId: "ferramentas_ferreiro",
    selectedInstrumentId: "inst_alaude",
    selectedGearMatId: "ferro"
  };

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

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS INTERNOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getMagicReg() { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getInvApi()   { return global.LIVRO_ALMA_INVENTARIO || null; }
  function getTimeApi()  { return global.LIVRO_ALMA_TIME || null; }
  function getQrApi()    { return global.LIVRO_ALMA_QR || null; }
  function getAudio()    { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }
  function getArmas()    { return global.GRIMORIO_ARMAS || null; }
  function getMats()     { return global.GRIMORIO_MATERIAIS || null; }
  function getModsApi()  { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getNpcApi()   { return global.GRIMORIO_NPCS_MONSTROS || null; }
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

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const num = Math.round((Number(val) || 0) * 100) / 100;
    return num.toLocaleString("pt-BR") + " po";
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") { sh.playSfx(name); return; }
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function enhanceScope(el) {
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

  function rollD20() {
    const dice = getDice();
    if (dice && typeof dice.rollDie === "function") return dice.rollDie(20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(20);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(20);
    return Math.floor(Math.random() * 20) + 1;
  }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function getActiveProfile(override) {
    if (override && override.character) return override;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function getCampaign() {
    const st = getStore();
    if (!st) return { artisans: [], workshopLog: [], workshopOrders: [], craftingOrders: [] };
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : (st.state && st.state.campaign);
    if (!camp) return { artisans: [], workshopLog: [], workshopOrders: [], craftingOrders: [] };
    if (!Array.isArray(camp.artisans) || !camp.artisans.length) {
      const npcApi = getNpcApi();
      camp.artisans = npcApi && typeof npcApi.getDefaultArtisansCopy === "function" ? npcApi.getDefaultArtisansCopy() : [];
    }
    if (!Array.isArray(camp.workshopLog)) camp.workshopLog = [];
    if (!Array.isArray(camp.workshopOrders)) camp.workshopOrders = [];
    if (!Array.isArray(camp.craftingOrders)) camp.craftingOrders = [];
    return camp;
  }

  function getPlayerTotalGoldPo(prof) {
    const econ = getEconomy();
    if (econ && typeof econ.getTotalGoldPo === "function") return econ.getTotalGoldPo(prof);
    const inv = getInvApi();
    if (inv && typeof inv.getTotalGoldPo === "function") return inv.getTotalGoldPo(prof);
    return 0;
  }

  function canPlayerAfford(costPo, prof) {
    const econ = getEconomy();
    if (econ && typeof econ.canAffordPo === "function") return econ.canAffordPo(costPo, prof);
    return getPlayerTotalGoldPo(prof) >= costPo;
  }

  function chargePlayer(costPo, prof, label) {
    const econ = getEconomy();
    if (econ && typeof econ.spendMoney === "function") {
      return econ.spendMoney(costPo, "po", { profile: prof, reason: "oficina:order", label: label || "Encomenda na Oficina NPC" });
    }
    const inv = getInvApi();
    if (inv && typeof inv.spendPo === "function") return inv.spendPo(costPo, prof);
    return { ok: false, reason: "Sistema econômico indisponível." };
  }

  function addItemSafe(itemSpec, prof) {
    const inv = getInvApi();
    if (inv && typeof inv.addItem === "function") return inv.addItem(itemSpec, prof);
    const st = getStore();
    if (st && typeof st.addItemToInventory === "function") return st.addItemToInventory(itemSpec, prof);
    return { ok: false };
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

  function resolveOrbCat(invItem, def) {
    const chk = checkTargetEnchantable(invItem, def);
    return chk && chk.ok ? chk.categoryId : null;
  }

  function getOrbCatMeta(catId) {
    const econ = getEconomy();
    if (catId && econ && econ.ORB_CATEGORIES && econ.ORB_CATEGORIES[catId]) return econ.ORB_CATEGORIES[catId];
    const reg = getMagicReg();
    if (catId && reg && reg.ESSENCE_ORB_CATEGORIES && reg.ESSENCE_ORB_CATEGORIES[catId]) return reg.ESSENCE_ORB_CATEGORIES[catId];
    return { id: catId || "universal", label: catId ? String(catId) : "Inelegível", short: catId ? String(catId) : "Inelegível", icon: "🔮", requiresMetalTier: false, desc: "" };
  }

  /* --------------------------------------------------------------------------
     2. GARANTIA DOS CONTROLES DE AJUDANTE (+50% ARTESÃO) & ENTREGADOR (+15%)
     -------------------------------------------------------------------------- */
  function ensureTacticalCheckboxes() {
    if (!global.document) return;
    const helperChk = global.document.getElementById("chk-helper");
    if (helperChk) {
      const span = helperChk.parentElement && helperChk.parentElement.querySelector("span");
      if (span) span.textContent = "🤝 Ajudante (+50% taxa do artesão • −50% tempo)";
    }

    if (!global.document.getElementById("chk-courier") && helperChk && helperChk.closest(".tactical-checks")) {
      const wrap = helperChk.closest(".tactical-checks");
      const lbl = global.document.createElement("label");
      lbl.className = "check-pill";
      lbl.setAttribute("for", "chk-courier");
      lbl.innerHTML = `<input type="checkbox" id="chk-courier" name="oficinaCourier"><span>🏇 Entregador (+15% • envio e entrega)</span>`;
      wrap.appendChild(lbl);
      const courierChk = lbl.querySelector("#chk-courier");
      if (courierChk) courierChk.onchange = () => renderOrderSummary(getActiveProfile());
    }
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
    if (artisanFeePo > 0) extraLines.push({ label: `Taxa de ${spec.npcName || "Artesão"} (+${serviceFeePct}%)`, val: fmtPo(artisanFeePo) });
    if (spec.hasHelper) extraLines.push({ label: "🤝 Ajudante (+50% da taxa do artesão • −50% tempo)", val: artisanFeePo > 0 ? `+${fmtPo(helperFeePo)}` : "0 po" });
    if (spec.hasCourier) extraLines.push({ label: "🏇 Entregador (+15% • envio e entrega)", val: `+${fmtPo(courierFeePo)}` });
    return { baseCostPo, artisanFeePo, helperFeePo, courierFeePo, totalCostPo, hours, days: Number((hours / 8).toFixed(1)), extraLines };
  }

  /* --------------------------------------------------------------------------
     3. DESCOBERTA PROGRESSIVA & RESOLUÇÃO DE TODOS OS ITENS PERMANENTES
     -------------------------------------------------------------------------- */
  function getDiscoveryState(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getWorkshopDiscoveryState === "function") return prereq.getWorkshopDiscoveryState(prof);
    return { discoveryActive: false, allowedTiers: ["D", "C", "B", "A", "S"], discoveredArtisanIds: null, canSeeEnchanting: true, canSeeAdvancedMods: true };
  }

  function isMaterialVisibleByDiscovery(mat, prof, currentMatIds) {
    if (!mat) return false;
    if (isGmUnlocked()) return true;
    const disc = getDiscoveryState(prof);
    if (!disc.discoveryActive) return true;
    if (Array.isArray(currentMatIds) && currentMatIds.includes(mat.id)) return true;
    const unlocked = (prof && prof.character && Array.isArray(prof.character.unlockedMaterialIds)) ? prof.character.unlockedMaterialIds : [];
    if (unlocked.includes(mat.id)) return true;
    return Array.isArray(disc.allowedTiers) && disc.allowedTiers.includes(String(mat.tier || "C").toUpperCase());
  }

  function getVisibleArtisans(prof) {
    const list = getNpcList();
    if (isGmUnlocked()) return list;
    const disc = getDiscoveryState(prof);
    const enabledOnly = list.filter((n) => n && n.enabled);
    if (!disc.discoveryActive || !Array.isArray(disc.discoveredArtisanIds)) return enabledOnly;
    const discovered = enabledOnly.filter((n) => disc.discoveredArtisanIds.includes(n.id));
    return discovered.length ? discovered : enabledOnly.slice(0, 2);
  }

  /**
   * Lista TODOS os itens permanentes do Inventário elegíveis para trabalho ou
   * encantamento na Oficina NPC (Armas, Armaduras, Escudos, Focos, Roupas,
   * Ferramentas, Instrumentos, Tapetes, Vassouras, Joias, Espelhos, Recipientes, etc.).
   * Exclui automaticamente consumíveis, munições, pólvoras, ramos e matérias brutas.
   */
  function getWorkableInventoryItems(prof) {
    if (!prof || !prof.inventory || !Array.isArray(prof.inventory.items)) return [];
    const econ = getEconomy();
    return prof.inventory.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (econ && typeof econ.isConsumableItem === "function" && econ.isConsumableItem(it)) return false;
      if (it.category === "material" || it.category === "consumable" || it.category === "ammo" || it.category === "bomb") return false;
      if (it.subType && ["raw_material", "essence_orb", "herb", "poison_ingredient", "poison_dose", "oil", "powder", "alcoholic_drink"].includes(it.subType)) {
        return false;
      }
      return true;
    });
  }

  function resolveCatalogDef(invItem) {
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
    if (k === "armor") return "Armadura";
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

  function getTargetContext(prof) {
    const items = getWorkableInventoryItems(prof);
    if (!items.length) return { invItem: null, def: null, state: null, items: [] };

    if (!ui.selectedItemId || !items.some((x) => x.id === ui.selectedItemId)) {
      const activeRelicId = prof && prof.relics && prof.relics.activeItemId;
      ui.selectedItemId = (activeRelicId && items.some((x) => x.id === activeRelicId)) ? activeRelicId : items[0].id;
    }

    const invItem = items.find((x) => x.id === ui.selectedItemId) || items[0];
    const def = resolveCatalogDef(invItem);

    if (!prof.relics || typeof prof.relics !== "object") prof.relics = { activeItemId: invItem.id, byItemId: {}, vault: [] };
    if (!prof.relics.byItemId || typeof prof.relics.byItemId !== "object") prof.relics.byItemId = {};
    if (!prof.relics.byItemId[invItem.id]) {
      prof.relics.byItemId[invItem.id] = {
        itemId: invItem.id, itemInstanceId: invItem.id, customName: invItem.name,
        grau: Number(invItem.relicGrau) || 0, sealedGrau: Number(invItem.relicGrau) || 0,
        materials: Array.isArray(invItem.materials) && invItem.materials.length ? invItem.materials.slice() : [invItem.materialId || (def && def.defaultMaterial) || "ferro"],
        modifications: Array.isArray(invItem.modifications) ? invItem.modifications.slice() : [],
        enchantments: Array.isArray(invItem.enchantments) ? invItem.enchantments.slice() : [],
        isMasterwork: Boolean(invItem.isMasterwork), isHaste: Boolean(invItem.isHaste),
        durabilityPenalty: Number(invItem.durabilityPenalty) || 0
      };
    }

    const rec = prof.relics.byItemId[invItem.id];
    if (!Array.isArray(rec.materials) || !rec.materials.length) rec.materials = [invItem.materialId || (def && def.defaultMaterial) || "ferro"];
    if (!Array.isArray(rec.modifications)) rec.modifications = [];
    if (!Array.isArray(rec.enchantments)) rec.enchantments = [];

    return { invItem, def, state: rec, items };
  }

  function syncItemFromRelicState(invItem, rec) {
    if (!invItem || !rec) return;
    invItem.materials = rec.materials.slice();
    invItem.materialId = rec.materials[0] || "ferro";
    invItem.modifications = rec.modifications.slice();
    invItem.enchantments = rec.enchantments.slice();
    invItem.isMasterwork = Boolean(rec.isMasterwork);
    invItem.isHaste = Boolean(rec.isHaste);
    invItem.durabilityPenalty = Number(rec.durabilityPenalty) || 0;
    if (rec.elementiumType) invItem.elementiumType = rec.elementiumType;
  }

  function getNpcList() { return getCampaign().artisans; }

  function getSelectedNpc(profOverride) {
    const prof = getActiveProfile(profOverride);
    const visible = getVisibleArtisans(prof);
    let npc = visible.find((n) => n.id === ui.selectedNpcId);
    if (!npc) {
      npc = visible[0] || getNpcList()[0] || null;
      if (npc) ui.selectedNpcId = npc.id;
    }
    return npc;
  }

  function getAllModsList() {
    const api = getModsApi();
    return (api && Array.isArray(api.LIST)) ? api.LIST : [];
  }

  function getModById(id) { return getAllModsList().find((m) => m.id === id) || null; }

  function getHeroLevel(prof) {
    const st = getStore();
    return st && typeof st.getProfileTotalLevel === "function" ? st.getProfileTotalLevel(prof) : 1;
  }

  function checkMaterialAllowedOnActiveItem(item, mat) {
    if (!item || !mat) return { ok: false, reason: "Equipamento ou material inválido." };
    const k = getItemKind(item);
    if (k === "clothing" || k === "wonder") {
      return {
        ok: false,
        reason: `${getItemKindLabel(item)} não é reforjado em liga de metal/pedra nesta aba — use a aba ✨ Encantar com o Orbe da Essência correspondente (ou 🛠️ Ferramentas/Inst. para forjar kits e instrumentos).`
      };
    }
    const focApi = getFocAmmo();
    if (focApi && typeof focApi.checkMaterialAllowedForItem === "function") return focApi.checkMaterialAllowedForItem(item, mat);
    return { ok: true, reason: "" };
  }

  function getMaterialSummaryForItem(mat, item) {
    if (!mat) return "";
    const kind = getItemKind(item);
    const scopeWanted = kind === "armor" ? "Armaduras" : kind === "shield" ? "Escudos" : kind === "focus" ? "Focos" : "Armas";
    const match = (mat.effects || []).find((e) => e.scope === scopeWanted);
    return match ? `${scopeWanted}: ${match.text}` : (mat.shortDesc || "");
  }

  function getWeaponBasePdeWithMods(item, rec) {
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

  function getCurrentWeaponValuePo(item, rec, heroLvl) {
    const matApi = getMats();
    const matIds = Array.isArray(rec && rec.materials) && rec.materials.length ? rec.materials : [(item && item.defaultMaterial) || "ferro"];
    const kind = getItemKind(item);
    const joined = (matApi && kind !== "clothing" && kind !== "wonder")
      ? matApi.resolveJoinedMaterials(matIds, {
          heroLevel: heroLvl || 1, isMasterwork: Boolean(rec && rec.isMasterwork), isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item), hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1 };
    return Math.max(1, Math.round(getWeaponBasePdeWithMods(item, rec) * (joined.totalCostMult || 1)));
  }

  function checkModCompat(mod, item, rec) {
    if (!mod || !item) return { ok: false, reason: "Selecione um equipamento e uma modificação." };
    const applied = Array.isArray(rec && rec.modifications) ? rec.modifications : [];
    const alreadyHas = applied.some((x) => (x.id || x) === mod.id);
    if (alreadyHas && mod.id !== "compartimento_secreto") return { ok: false, reason: "Modificação já aplicada." };

    const kind = getItemKind(item);
    if (kind === "clothing" || kind === "wonder") {
      if (mod.id === "compartimento_secreto" || mod.id === "estrutura_ocultavel" || mod.id === "estrutura_leve") {
        return { ok: true, reason: "" };
      }
      return { ok: false, reason: `${getItemKindLabel(item)} aceita apenas Estrutura Leve, Ocultável ou Compartimento Secreto (ou Encantamento na aba ✨ Encantar).` };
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
      if ((mod.id === "remocao_maestria" || mod.id === "maestria_reconfigurada") && !item.baseMastery && !applied.some((x) => (x.id || x) === "maestria_adicional")) {
        return { ok: false, reason: "O escudo precisa possuir uma Maestria." };
      }
      return { ok: true, reason: "" };
    }

    const modApi = getModsApi();
    if (modApi && typeof modApi.checkCompatibility === "function") {
      const res = modApi.checkCompatibility(mod.id, item, applied);
      if (res && typeof res.ok === "boolean") return res;
    }
    return { ok: true, reason: "" };
  }

  function syncOrderCheckboxLabels(prof) {
    ensureTacticalCheckboxes();
    const lbl = global.document.getElementById("lbl-player-supplied");
    if (!lbl) return;
    const inv = getInvApi();
    const econ = getEconomy();
    if (ui.activeService === "srv-encantar") {
      const ctx = prof ? getTargetContext(prof) : { invItem: null, def: null };
      const chk = checkTargetEnchantable(ctx.invItem, ctx.def);
      if (!chk.ok || !chk.categoryId) {
        lbl.textContent = "🚫 Item inelegível para Orbe de Essência (consumíveis e artefatos bloqueados)";
        return;
      }
      const catMeta = getOrbCatMeta(chk.categoryId);
      const info = econ && typeof econ.getUsableOrbInfo === "function"
        ? econ.getUsableOrbInfo(ui.selectedEnchantId, chk.categoryId, prof)
        : { exact: 0, universal: 0, totalUsable: 0 };
      lbl.textContent = `🔮 Consumir Orbe ${catMeta.icon} ${catMeta.short} (1× base • disp.: ${info.exact} exato + ${info.universal} Univ.)`;
    } else if (ui.activeService === "srv-forjar") {
      const cnt = inv ? inv.getMaterialStockCount(ui.selectedMaterialId, prof) : 0;
      lbl.textContent = `🎒 Consumir matéria-prima do Inventário (−50% custo • disp.: ${cnt})`;
    } else if (ui.activeService === "srv-ferramentas") {
      const cnt = inv ? inv.getMaterialStockCount(ui.selectedGearMatId, prof) : 0;
      lbl.textContent = `🎒 Consumir matéria-prima do Inventário (−50% custo • disp.: ${cnt})`;
    } else if (ui.activeService === "srv-municao" && ui.shopCategory === "craft_ammo") {
      const cnt = inv ? inv.getMaterialStockCount(ui.craftAmmoMatId, prof) : 0;
      lbl.textContent = `🎒 Consumir matéria-prima do Inventário (−50% custo • disp.: ${cnt})`;
    } else {
      lbl.textContent = "🎒 Consumir matéria-prima do Inventário (−50% custo)";
    }
  }

  /* --------------------------------------------------------------------------
     4. ORÇAMENTO EXATO (COM TRAVA DE 12+1 ORBES E ANTI-CONSUMÍVEIS/ARTEFATOS)
     -------------------------------------------------------------------------- */
  function computeCurrentOrder(profOverride) {
    const prof = getActiveProfile(profOverride);
    const npc = getSelectedNpc(prof);
    const ctx = prof ? getTargetContext(prof) : { invItem: null, def: null, state: null, items: [] };
    const item = ctx.def;
    const rec = ctx.state;
    const matApi = getMats();
    const rulesApi = getOficData();
    const npcApi = getNpcApi();
    const focApi = getFocAmmo();
    const origApi = getOrigApi();
    const inv = getInvApi();
    const econ = getEconomy();
    const reg = getMagicReg();
    const disc = getDiscoveryState(prof);

    const supplied = Boolean(global.document.getElementById("chk-player-supplied")?.checked);
    const hasHelper = Boolean(global.document.getElementById("chk-helper")?.checked);
    const hasCourier = Boolean(global.document.getElementById("chk-courier")?.checked);
    const isHaste = Boolean(global.document.getElementById("chk-haste")?.checked);

    const baseResult = {
      valid: false, reason: "Selecione um serviço válido.", npc, prof, ctx,
      title: "Nenhum serviço selecionado", formulaLines: [], baseCostPo: 0, feePo: 0,
      helperFeePo: 0, courierFeePo: 0, totalCostPo: 0, hours: 0, days: 0,
      canAfford: true, supplied, hasHelper, hasCourier, isHaste, payload: null
    };

    if (!prof) { baseResult.reason = "Crie ou selecione um personagem no Capítulo 0."; return baseResult; }
    if (!npc || (!npc.enabled && !isGmUnlocked())) { baseResult.reason = "Nenhum Artesão NPC ativo disponível."; return baseResult; }

    const heroLvl = getHeroLevel(prof);
    const craftTable = rulesApi.CRAFT_TIME_TABLE || { D: 24, C: 24, B: 48, A: 96, S: 192 };
    const needsTarget = ui.activeService === "srv-forjar" || ui.activeService === "srv-modificar" || ui.activeService === "srv-encantar" || (ui.activeService === "srv-municao" && ui.shopCategory === "repair");
    if (needsTarget && (!item || !rec)) {
      baseResult.reason = "Adicione pelo menos 1 equipamento ou item permanente (Arma, Armadura, Escudo, Foco, Veste, Tapete, Joia, etc.) no Inventário.";
      return baseResult;
    }

    const kind = getItemKind(item);
    const currentMatIds = rec && Array.isArray(rec.materials) && rec.materials.length ? rec.materials : [(item && item.defaultMaterial) || "ferro"];
    const joinedNow = (matApi && item && kind !== "clothing" && kind !== "wonder")
      ? matApi.resolveJoinedMaterials(currentMatIds, {
          heroLevel: heroLvl, isMasterwork: Boolean(rec && rec.isMasterwork), isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item), hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1, highestTier: "C", isLiving: false };

    const pdeWithMods = item ? getWeaponBasePdeWithMods(item, rec) : 10;
    const duploFactor = (item && isDuploItem(item) && ui.duploHalfPde) ? 0.5 : 1;
    const effPde = Math.max(1, Math.round(pdeWithMods * duploFactor));

    if (ui.activeService === "srv-forjar") {
      const mat = matApi && matApi.getById ? matApi.getById(ui.selectedMaterialId) : null;
      if (!mat) { baseResult.reason = "Selecione um material na lista acima."; return baseResult; }
      const itemRuleCheck = checkMaterialAllowedOnActiveItem(item, mat);
      if (!itemRuleCheck.ok) { baseResult.reason = itemRuleCheck.reason; return baseResult; }
      if (!isMaterialVisibleByDiscovery(mat, prof, currentMatIds)) { baseResult.reason = `Material ${mat.name} (Tier ${mat.tier}) ainda não foi descoberto.`; return baseResult; }
      const npcCheck = npcApi.canNpcWorkMaterial(npc, mat);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }
      if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) {
        baseResult.reason = `Falta 1× Matéria-Prima de ${mat.name} no Inventário!`;
        return baseResult;
      }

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
      if (supplied) rawMatCost = Math.ceil(rawMatCost * 0.5);
      let baseHours = craftTable[mat.tier] || 24;
      if (isLightCraftItem(item)) baseHours = Math.max(8, baseHours - 8);
      if (isHeavyCraftItem(item)) baseHours += 8;

      const q = buildQuoteWithExtras({ baseCostPo: rawMatCost, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours, minHours: 4, hasHelper, hasCourier, isHaste });
      const lines = [{ label: "PDE considerado", val: fmtPo(effPde) }, { label: `Multiplicador (${mat.name})`, val: `${mat.costMult}× PDE` }];
      if (supplied) lines.push({ label: `🎒 Consome 1× ${mat.name}`, val: "−50%" });
      q.extraLines.forEach((l) => lines.push(l));
      if (joinWarning) lines.push({ label: "Aviso de Junção", val: joinWarning });

      return Object.assign({}, baseResult, {
        valid: true, reason: "", title: ui.matMode === "join" ? `Fundir ${mat.name}` : `Forjar ${getItemKindLabel(item)} em ${mat.name} (Tier ${mat.tier})`,
        formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
        payload: { type: "material", mode: ui.matMode, mat, consumeMatId: supplied ? mat.id : null, elementiumType: mat.id === "elementium" ? ui.selectedElementiumType : null }
      });
    }

    if (ui.activeService === "srv-modificar") {
      if (!disc.canSeeAdvancedMods && !isGmUnlocked()) { baseResult.reason = "Modificações estruturais desabrocham no Nível 3+."; return baseResult; }
      const mod = getModById(ui.selectedModId);
      if (!mod) { baseResult.reason = "Selecione uma modificação compatível."; return baseResult; }
      const npcCheck = npcApi.canNpcApplyMod(npc, mod.id);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }
      const compat = checkModCompat(mod, item, rec);
      if (!compat.ok) { baseResult.reason = compat.reason; return baseResult; }

      const primaryMatId = currentMatIds[0] || "ferro";
      if (supplied && mod.costPo > 0 && inv && !inv.hasMaterialStock(primaryMatId, 1, prof)) {
        baseResult.reason = "Falta 1× Matéria-Prima do item no Inventário para o desconto de −50%.";
        return baseResult;
      }

      const mult = Math.max(1, joinedNow.totalCostMult || 1);
      let modRaw = Math.round((Number(mod.costPo) || 0) * mult * duploFactor);
      if (supplied && modRaw > 0) modRaw = Math.ceil(modRaw * 0.5);
      const baseHours = mod.costPo === 0 ? 4 : Math.max(8, Math.round((craftTable[joinedNow.highestTier] || 24) * 0.35));
      const q = buildQuoteWithExtras({ baseCostPo: modRaw, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours, minHours: 2, hasHelper, hasCourier, isHaste });

      const lines = [{ label: `Custo base (${mod.name})`, val: fmtPo(mod.costPo) }, { label: "Multiplicador Materiais", val: `${mult}×` }];
      if (supplied && modRaw > 0) lines.push({ label: "🎒 Consome 1× matéria-prima", val: "−50%" });
      q.extraLines.forEach((l) => lines.push(l));

      return Object.assign({}, baseResult, {
        valid: true, reason: "", title: `Aplicar Modificação: ${mod.name}`,
        formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
        payload: { type: "modification", mod, consumeMatId: (supplied && modRaw > 0) ? primaryMatId : null }
      });
    }

    if (ui.activeService === "srv-encantar") {
      if (!disc.canSeeEnchanting && !isGmUnlocked()) {
        baseResult.reason = "Rituais de Encantamento desabrocham no Nível 3+, ao obter um Orbe ou via Mestre.";
        return baseResult;
      }

      const enchCheck = checkTargetEnchantable(ctx.invItem, item);
      if (!enchCheck.ok || !enchCheck.categoryId) {
        baseResult.reason = enchCheck.message || "Este item não pode ser encantado com Orbes de Essência.";
        return baseResult;
      }

      const encList = rulesApi.ENCHANTMENT_RULES || [];
      const enc = encList.find((e) => e.id === ui.selectedEnchantId);
      if (!enc) { baseResult.reason = "Selecione uma raridade de encantamento."; return baseResult; }

      const npcCheck = npcApi.canNpcEnchant(npc, enc.id);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }

      const reqOrbCat = enchCheck.categoryId;
      const catMeta = getOrbCatMeta(reqOrbCat);
      const needsMetalTier = Boolean(catMeta.requiresMetalTier);

      if (needsMetalTier && Array.isArray(enc.reqMaterial) && enc.reqMaterial.length > 0) {
        if (!currentMatIds.some((mid) => enc.reqMaterial.includes(mid))) {
          baseResult.reason = `Encantamento ${enc.name} em ${catMeta.label} exige que o equipamento contenha: ${enc.reqLabel}.`;
          return baseResult;
        }
      }

      const selectedRecipe = ui.selectedEnchantRecipeId && reg && typeof reg.getById === "function"
        ? reg.getById(ui.selectedEnchantRecipeId)
        : null;
      if (selectedRecipe && (selectedRecipe.isConsumable || selectedRecipe.rarity === "Artefato")) {
        baseResult.reason = "Receitas consumíveis ou Artefatos não podem ser encantados com Orbes de Essência.";
        return baseResult;
      }

      const orbInfo = econ && typeof econ.getUsableOrbInfo === "function"
        ? econ.getUsableOrbInfo(enc.id, reqOrbCat, prof)
        : { exact: 0, universal: 0, totalUsable: 0, canUse: false };

      if (supplied && !orbInfo.canUse) {
        baseResult.reason = `Orbe incompatível ou ausente: "${rec.customName || item.name}" exige 1× Orbe ${enc.name} de ${catMeta.icon} ${catMeta.label} (ou 🌟 Universal).`;
        return baseResult;
      }

      const multGold = rulesApi.ENCHANT_GOLD_ONLY_MULTIPLIER || 3;
      const rawCost = supplied ? enc.costPo : (enc.costPo * multGold);
      const q = buildQuoteWithExtras({ baseCostPo: rawCost, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours: enc.hours, minHours: 8, hasHelper, hasCourier, isHaste });

      const orbSourceLabel = orbInfo.exact > 0
        ? `🔮 Consome 1× Orbe ${enc.name} (${catMeta.icon} ${catMeta.short})`
        : `🌟 Consome 1× Orbe ${enc.name} (Universal — Coringa)`;

      const lines = [
        { label: `Custo Base (${enc.name})`, val: fmtPo(enc.costPo) },
        { label: "Essência Exigida", val: `${catMeta.icon} ${catMeta.label} (ou 🌟 Universal)` },
        { label: "Requisito de Liga", val: needsMetalTier ? enc.reqLabel : "Dispensa liga metálica (não é arma/armadura)" },
        supplied ? { label: orbSourceLabel, val: "1× (sem multiplicador)" } : { label: "💰 Somente Moedas", val: `×${multGold}` }
      ];
      q.extraLines.forEach((l) => lines.push(l));

      const finalEncName = (ui.enchantName || "").trim() || (selectedRecipe && selectedRecipe.name) || `Encantamento ${enc.name}`;
      const finalEncDesc = (ui.enchantDesc || "").trim() || (selectedRecipe && selectedRecipe.effect) || `Propriedade mágica (${enc.name} • ${catMeta.label}) selada por ${npc.name}.`;

      return Object.assign({}, baseResult, {
        valid: true, reason: "", title: `Encantar: ${finalEncName} (${enc.name} • ${catMeta.short})`,
        formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
        payload: {
          type: "enchantment",
          enc,
          consumeOrbId: supplied ? enc.id : null,
          consumeOrbCategory: supplied ? reqOrbCat : null,
          recipe: selectedRecipe || null,
          name: finalEncName,
          desc: finalEncDesc
        }
      });
    }

    if (ui.activeService === "srv-municao") {
      const qty = Math.max(1, Math.min(50, parseInt(ui.shopQty, 10) || 1));

      if (ui.shopCategory === "repair") {
        if (!npc.canRepair) { baseResult.reason = `${npc.name} não realiza reparos estruturais.`; return baseResult; }
        const pen = Number(rec.durabilityPenalty) || 0;
        if (pen >= 0) { baseResult.reason = `${rec.customName || item.name} já está intacto (0 de desgaste).`; return baseResult; }
        if (joinedNow.isLiving && pen <= -5) { baseResult.reason = "Material Vivo quebrado precisa de magia de ressurreição (0 po)."; return baseResult; }
        const primaryMatId = currentMatIds[0] || "ferro";
        if (supplied && inv && !inv.hasMaterialStock(primaryMatId, 1, prof)) { baseResult.reason = "Falta 1× Matéria-Prima no Inventário."; return baseResult; }
        const fullValue = getCurrentWeaponValuePo(item, rec, heroLvl);
        const ratio = pen <= -5 ? 0.5 : Math.min(0.5, Math.abs(pen) * 0.1);
        let rawCost = Math.max(1, Math.round(fullValue * ratio));
        if (supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));
        const baseHours = pen <= -5 ? 16 : Math.abs(pen) * 2;
        const q = buildQuoteWithExtras({ baseCostPo: rawCost, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours, minHours: 1, hasHelper, hasCourier, isHaste });
        const lines = [{ label: "Valor do item", val: fmtPo(fullValue) }, { label: pen <= -5 ? "Reconstrução (50%)" : `Reparo (${Math.round(ratio * 100)}%)`, val: fmtPo(rawCost) }];
        q.extraLines.forEach((l) => lines.push(l));

        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: pen <= -5 ? `Reconstruir ${getItemKindLabel(item)}` : `Reparar Desgaste (${pen} → 0)`,
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
          totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
          payload: { type: "repair", consumeMatId: supplied ? primaryMatId : null }
        });
      }

      if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, usesPerBottle: 5 };
        const q = buildQuoteWithExtras({ baseCostPo: oil.costPo * qty, serviceFeePct: 0, npcName: npc.name, baseHours: 0, hasHelper: false, hasCourier, isHaste: false });
        const lines = [{ label: "Preço unitário (5 usos)", val: fmtPo(oil.costPo) }, { label: "Quantidade", val: `${qty} frasco(s)` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `Comprar ${qty}× ${oil.name}`,
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          canAfford: canPlayerAfford(q.totalCostPo, prof), payload: { type: "oil", qty, usesAdded: qty * oil.usesPerBottle }
        });
      }

      if (ui.shopCategory === "craft_ammo") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não fabrica munições.`; return baseResult; }
        if (!focApi || typeof focApi.calcAmmoMaterialOrder !== "function") { baseResult.reason = "Módulo focos-municoes.js não carregado."; return baseResult; }
        const mat = matApi.getById(ui.craftAmmoMatId);
        if (!isMaterialVisibleByDiscovery(mat, prof, [])) { baseResult.reason = "Material ainda não descoberto."; return baseResult; }
        const npcMatCheck = npcApi.canNpcWorkMaterial(npc, mat);
        if (!npcMatCheck.ok) { baseResult.reason = npcMatCheck.reason; return baseResult; }
        if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) { baseResult.reason = `Falta 1× ${mat.name} no Inventário.`; return baseResult; }

        const calcBase = focApi.calcAmmoMaterialOrder({
          ammoTypeId: ui.craftAmmoTypeId, materialId: ui.craftAmmoMatId, ammoModId: ui.craftAmmoModId,
          batches: ui.craftAmmoBatches, isColossal: ui.craftAmmoColossal, supplied, hasHelper: false, isHaste: false, serviceFeePct: 0
        });
        const q = buildQuoteWithExtras({ baseCostPo: (calcBase.materialCostTotal || 0) + (calcBase.modCostTotal || 0), serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours: calcBase.hours || 8, minHours: 2, hasHelper, hasCourier, isHaste });
        const lines = [
          { label: `Produção (${calcBase.batches} lote[s])`, val: `${calcBase.diceExpr} unid.` },
          { label: `Material (${calcBase.mat.name})`, val: `${fmtPo(calcBase.materialCostTotal)} (${fmtMod(calcBase.effectiveDmgBonus)} dano)` }
        ];
        if (calcBase.modCostTotal > 0) lines.push({ label: `Modificação (${calcBase.ammoMod.name})`, val: fmtPo(calcBase.modCostTotal) });
        q.extraLines.forEach((l) => lines.push(l));

        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `Forjar ${calcBase.diceExpr} ${calcBase.ammoType.name} de ${calcBase.mat.name}`,
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
          totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
          payload: { type: "craft_ammo", calc: Object.assign({}, calcBase, { totalCostPo: q.totalCostPo, feePo: q.artisanFeePo, hours: q.hours, days: q.days }), consumeMatId: supplied ? mat.id : null }
        });
      }

      if (ui.shopCategory === "ammo") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não vende munições.`; return baseResult; }
        const db = rulesApi.AMMO_BASE_DB || [];
        const shopItem = db.find((a) => a.id === ui.selectedShopItemId) || db[0];
        const q = buildQuoteWithExtras({ baseCostPo: Math.round(shopItem.costPo * qty * 100) / 100, serviceFeePct: 0, npcName: npc.name, baseHours: 0, hasHelper: false, hasCourier, isHaste: false });
        const lines = [{ label: "Item", val: shopItem.name }, { label: "Unitário", val: fmtPo(shopItem.costPo) }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `Comprar ${qty}× ${shopItem.name}`,
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          canAfford: canPlayerAfford(q.totalCostPo, prof), payload: { type: "ammo", item: shopItem, qty }
        });
      }

      if (ui.shopCategory === "ammomod") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não modifica munições.`; return baseResult; }
        const list = (rulesApi.AMMO_MODS_DB || []).filter((a) => a.id !== "comum");
        const shopItem = list.find((a) => a.id === ui.selectedShopItemId) || list[0];
        const totalUnits = (shopItem.qtyPerCost || 1) * qty;
        const q = buildQuoteWithExtras({ baseCostPo: shopItem.costPo * qty, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours: Math.max(1, qty), minHours: 1, hasHelper, hasCourier, isHaste });
        const lines = [{ label: `Lote (${shopItem.qtyPerCost} unid.)`, val: fmtPo(shopItem.costPo) }, { label: "Total", val: `${totalUnits} unid.` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `Encomendar ${totalUnits}× ${shopItem.name}`,
          formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
          totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
          payload: { type: "ammomod", item: shopItem, qty, totalUnits }
        });
      }

      if (ui.shopCategory === "powder") {
        if (!npc.canSellPowder) { baseResult.reason = `${npc.name} não trabalha com pólvoras.`; return baseResult; }
        const db = rulesApi.GUNPOWDER_DB || [];
        const shopItem = db.find((g) => g.id === ui.selectedShopItemId) || db[0];
        const totalCharges = qty * 10;
        const q = buildQuoteWithExtras({ baseCostPo: shopItem.costPo10 * qty, serviceFeePct: 0, npcName: npc.name, baseHours: 0, hasHelper: false, hasCourier, isHaste: false });
        const lines = [{ label: "Lote (10 cargas)", val: fmtPo(shopItem.costPo10) }, { label: "Total", val: `${totalCharges} cargas` }];
        q.extraLines.forEach((l) => lines.push(l));
        return Object.assign({}, baseResult, {
          valid: true, reason: "", title: `Comprar ${totalCharges} cargas de ${shopItem.name}`,
          formulaLines: lines, baseCostPo: q.baseCostPo, courierFeePo: q.courierFeePo, totalCostPo: q.totalCostPo,
          canAfford: canPlayerAfford(q.totalCostPo, prof), payload: { type: "powder", item: shopItem, qty, totalCharges }
        });
      }
    }

    if (ui.activeService === "srv-ferramentas") {
      const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
      const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
      const isTool = ui.gearSubTab === "tools";
      const gear = isTool ? (toolsList.find((t) => t.id === ui.selectedToolId) || toolsList[0]) : (instsList.find((i) => i.id === ui.selectedInstrumentId) || instsList[0]);
      const mat = matApi && matApi.getById ? matApi.getById(ui.selectedGearMatId) : null;

      if (!gear || !mat) { baseResult.reason = "Selecione um item e um material."; return baseResult; }
      if (!isMaterialVisibleByDiscovery(mat, prof, [])) { baseResult.reason = "Material ainda não descoberto."; return baseResult; }
      if (isTool && mat.family !== "Metal") { baseResult.reason = `Ferramentas aceitam SOMENTE Metais (${mat.name} é ${mat.family}).`; return baseResult; }
      const npcCheck = npcApi.canNpcWorkMaterial(npc, mat);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }
      if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) { baseResult.reason = `Falta 1× ${mat.name} no Inventário.`; return baseResult; }

      const gearBasePde = isTool ? (Number(gear.costPo) || 15) : 75;
      let rawCost = Math.max(1, Math.round(gearBasePde * mat.costMult));
      if (supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));
      const q = buildQuoteWithExtras({ baseCostPo: rawCost, serviceFeePct: npc.serviceFeePct, npcName: npc.name, baseHours: craftTable[mat.tier] || 24, minHours: 4, hasHelper, hasCourier, isHaste });

      const lines = [{ label: `PDE Base (${gear.name})`, val: fmtPo(gearBasePde) }, { label: `Material (${mat.name} • ${fmtMod(mat.bonus)})`, val: `${mat.costMult}× PDE` }];
      if (supplied) lines.push({ label: `🎒 Consome 1× ${mat.name}`, val: "−50%" });
      q.extraLines.forEach((l) => lines.push(l));

      return Object.assign({}, baseResult, {
        valid: true, reason: "", title: `Forjar ${gear.name} em ${mat.name} (Tier ${mat.tier})`,
        formulaLines: lines, baseCostPo: q.baseCostPo, feePo: q.artisanFeePo, helperFeePo: q.helperFeePo, courierFeePo: q.courierFeePo,
        totalCostPo: q.totalCostPo, hours: q.hours, days: q.days, canAfford: canPlayerAfford(q.totalCostPo, prof),
        payload: { type: "gear", isTool, gear, mat, consumeMatId: supplied ? mat.id : null }
      });
    }

    return baseResult;
  }

  /* --------------------------------------------------------------------------
     5. EXECUÇÃO DA ENCOMENDA (ORBE 12+1, RECEITA DO CATÁLOGO & FILA UNIFICADA)
     -------------------------------------------------------------------------- */
  function executeOrder() {
    const order = computeCurrentOrder();
    if (!order.valid) { playSfx("jam"); toast(`⚠️ ${esc(order.reason)}`); return; }

    const prof = order.prof;
    if (!order.canAfford) {
      playSfx("jam");
      toast(`💰 Saldo insuficiente! Faltam <strong>${fmtPo(Math.max(0, order.totalCostPo - getPlayerTotalGoldPo(prof)))}</strong>.`);
      return;
    }

    const st = getStore();
    const econ = getEconomy();
    const sh = getShell();
    const inv = getInvApi();
    const matApi = getMats();
    const timeApi = getTimeApi();
    const camp = getCampaign();
    const p = order.payload;
    const npc = order.npc;
    const rec = order.ctx.state;
    const invItem = order.ctx.invItem;
    const itemDef = order.ctx.def;

    // Consome Orbe Tipado ANTES de cobrar ouro, garantindo validação estrita
    let orbUsedTxt = "";
    if (p.consumeOrbId) {
      const orbRes = econ && typeof econ.consumeOrb === "function"
        ? econ.consumeOrb(p.consumeOrbId, 1, prof, p.consumeOrbCategory)
        : { ok: false, reason: "Motor de Orbes indisponível." };
      if (!orbRes.ok) { playSfx("jam"); toast(`⚠️ ${esc(orbRes.reason)}`); return; }
      orbUsedTxt = ` • 🔮 Consumiu ${orbRes.consumedLabel || p.consumeOrbId}`;
    }

    const paid = chargePlayer(order.totalCostPo, prof, `Oficina (${order.npc.name}): ${order.title}`);
    if (!paid.ok) {
      if (p.consumeOrbId && econ) econ.adjustOrbs(p.consumeOrbId, 1, prof, "oficina:refund-orb", p.consumeOrbCategory);
      playSfx("jam");
      toast(`⚠️ ${esc(paid.reason)}`);
      return;
    }

    if (p.consumeMatId && inv) inv.consumeMaterialStock(p.consumeMatId, 1, prof);

    let receiptExtra = orbUsedTxt;
    let sfxToPlay = order.hasCourier ? "courier" : "anvil";

    if (p.type === "material") {
      const d20 = rollD20();
      let chosenMatId = p.mat.id;
      const isCritMw = d20 === 20 && !order.isHaste;
      if (d20 === 20 && p.mat.id === "samambaia_metamorfica") {
        chosenMatId = "samambaia_primordial";
        receiptExtra += " 🌟 <strong>20 NATURAL! DESPERTAR:</strong> Samambaia Primordial (+3)!";
        sfxToPlay = "crit";
      } else if (isCritMw) {
        rec.isMasterwork = true;
        receiptExtra += " ★ <strong>20 NATURAL! OBRA-PRIMA!</strong>";
        sfxToPlay = "crit";
      } else {
        receiptExtra += ` (Obra-Prima: ${d20}/20)`;
      }
      recordInDice({
        label: `Oficina NPC — Obra-Prima (${p.mat.name})`,
        source: npc.name,
        expression: "1d20",
        total: d20,
        breakdown: isCritMw ? "20 Natural! Obra-Prima (★)!" : `Forja em ${p.mat.name}${order.isHaste ? " (com Pressa)" : ""}`,
        isCrit: d20 === 20
      });

      if (p.mode === "join") {
        if (!Array.isArray(rec.materials) || !rec.materials.length) rec.materials = [itemDef.defaultMaterial || "ferro"];
        rec.materials.push(chosenMatId);
      } else {
        rec.materials = [chosenMatId];
        if (d20 !== 20) rec.isMasterwork = false;
      }
      if (p.elementiumType) rec.elementiumType = p.elementiumType;
      rec.isHaste = Boolean(order.isHaste);
      if (p.mode === "replace") rec.durabilityPenalty = 0;
      syncItemFromRelicState(invItem, rec);
      if (st && typeof st.unlockMaterial === "function") st.unlockMaterial(chosenMatId, prof);
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") matApi.unlockMaterialForProfile(chosenMatId, prof);
    } else if (p.type === "modification") {
      if (!Array.isArray(rec.modifications)) rec.modifications = [];
      const entry = { id: p.mod.id, name: p.mod.name };
      if (p.mod.id === "dano_extra") entry.dmgType = ui.modExtraDmgType;
      if (p.mod.id === "maestria_adicional") entry.mastery = ui.modSelectedMastery;
      if (p.mod.id === "maestria_reconfigurada") { entry.oldMastery = ui.modReplaceOldMastery || itemDef.baseMastery; entry.newMastery = ui.modSelectedMastery; }
      if (p.mod.id === "arma_gemea") entry.mastery = ui.modSelectedMastery;
      if (p.mod.id === "remocao_maestria") entry.choice = ui.modRemovalChoice;
      if (p.mod.id === "ferramenta_integrada") entry.tool = (ui.modToolName || "Ferramenta").trim();
      if (p.mod.id === "suporte_baioneta") entry.bayonetId = ui.modBayonetId;
      rec.modifications.push(entry);
      if (order.isHaste) rec.isHaste = true;
      syncItemFromRelicState(invItem, rec);
    } else if (p.type === "enchantment") {
      if (!Array.isArray(rec.enchantments)) rec.enchantments = [];
      rec.enchantments.push({
        id: "enc_" + Date.now(),
        rarityId: p.enc.id,
        rarityName: p.enc.name,
        magicItemId: p.recipe ? p.recipe.id : null,
        name: p.name,
        desc: p.desc,
        artisan: npc.name
      });
      invItem.isMagic = true;
      invItem.rarity = ENCHANT_TIER_TO_RARITY[p.enc.id] || p.enc.name;
      if (p.recipe) {
        invItem.magicItemId = p.recipe.id;
        if (p.recipe.attunement) invItem.requiresAttunement = true;
        if (Number(p.recipe.magicBonus) > (Number(invItem.magicBonus) || 0)) {
          invItem.magicBonus = Number(p.recipe.magicBonus);
        }
        if (Number(p.recipe.valuePo) > (Number(invItem.valuePo) || 0)) {
          invItem.valuePo = Number(p.recipe.valuePo);
        }
        if (!rec.customName || rec.customName === invItem.name) {
          rec.customName = p.name;
          invItem.name = p.name;
        }
      }
      const kItem = getItemKind(itemDef);
      if (kItem === "clothing" || kItem === "wonder" || p.recipe) {
        invItem.desc = `${invItem.desc ? `${invItem.desc} | ` : ""}✨ ${p.name}: ${p.desc}`;
      }
      syncItemFromRelicState(invItem, rec);
      ui.selectedEnchantRecipeId = "";
      ui.enchantName = "";
      ui.enchantDesc = "";
      sfxToPlay = "unlock";
    } else if (p.type === "repair") {
      rec.durabilityPenalty = 0;
      syncItemFromRelicState(invItem, rec);
    } else if (p.type === "oil") {
      addItemSafe({ name: "Óleo de Linhaça Fervido", category: "consumable", subType: "oil", qty: p.usesAdded, weightKg: 0.05, valuePo: 0.2, desc: "Protege item por 7 dias contra umidade/oxidação." }, prof);
      if (!order.hasCourier) sfxToPlay = "coin";
    } else if (p.type === "craft_ammo") {
      const calc = p.calc;
      const rolled = getFocAmmo().rollAmmoBatchYield(calc.batches);
      addItemSafe({
        name: `${calc.ammoType.name}${calc.isColossal ? " Colossal" : ""} de ${calc.mat.name}${calc.ammoMod.id !== "comum" ? ` (${calc.ammoMod.name})` : ""}`,
        category: "ammo", subType: "ammo_crafted", ammoTypeId: calc.ammoType.id, ammoModId: calc.ammoMod.id, materialId: calc.mat.id,
        isColossal: calc.isColossal, dmgBonus: calc.effectiveDmgBonus, qty: rolled.total, weightKg: calc.isColossal ? 1.05 : 0.05,
        valuePo: Math.max(0.1, Math.round((calc.totalCostPo / Math.max(1, rolled.total)) * 100) / 100),
        desc: `Forjada por ${npc.name} em ${calc.mat.name} (${fmtMod(calc.effectiveDmgBonus)} no dano).`
      }, prof);
      recordInDice({
        label: `Oficina NPC — Munição (${calc.ammoType.name} de ${calc.mat.name})`,
        source: npc.name,
        expression: calc.diceExpr,
        total: `${rolled.total} unid.`,
        breakdown: `${calc.batches} lote(s) forjado(s)`
      });
      receiptExtra += ` 🎲 Rolou <strong>${calc.diceExpr} = ${rolled.total} unid.</strong>!`;
    } else if (p.type === "ammo") {
      const units = p.qty * (p.item.qty || 1);
      addItemSafe({ name: p.item.name.replace(/\s*\(.*?\)/, ""), category: "ammo", subType: "ammo_base", ammoTypeId: p.item.id, qty: units, weightKg: 0.05, valuePo: p.item.costPo / Math.max(1, p.item.qty || 1), desc: p.item.note }, prof);
      if (!order.hasCourier) sfxToPlay = "coin";
    } else if (p.type === "ammomod") {
      addItemSafe({ name: p.item.name, category: "ammo", subType: "ammo_mod", ammoModId: p.item.id, qty: p.totalUnits, weightKg: 0.05, valuePo: p.item.costPo / Math.max(1, p.item.qtyPerCost || 1), desc: p.item.summary }, prof);
      if (!order.hasCourier) sfxToPlay = "coin";
    } else if (p.type === "powder") {
      addItemSafe({ name: p.item.name, category: "ammo", subType: "powder", powderId: p.item.id, qty: p.totalCharges, weightKg: 0.05, valuePo: p.item.costPo10 / 10, desc: p.item.summary }, prof);
      if (!order.hasCourier) sfxToPlay = "coin";
    } else if (p.type === "gear") {
      const d20 = rollD20();
      const isMw = d20 === 20 && !order.isHaste;
      const effBonus = Math.max(-5, Math.min(3, (p.mat.bonus || 0) + (isMw ? 1 : 0) - (order.isHaste ? 1 : 0)));
      const weightKg = Math.round((Number(p.gear.weightKg) || 1) * (p.mat.weightMult || 1) * 100) / 100;
      addItemSafe({
        name: `${p.gear.name} de ${p.mat.name}${isMw ? " ★" : ""}`, category: "tool", subType: p.isTool ? "tool" : "instrument",
        toolId: p.isTool ? p.gear.id : null, instrumentId: p.isTool ? null : p.gear.id, materialId: p.mat.id, materials: [p.mat.id],
        isMasterwork: isMw, qty: 1, weightKg, valuePo: order.totalCostPo, nonStackable: true,
        desc: `${p.isTool ? "Ferramenta" : "Instrumento"} (T${p.mat.tier}${isMw ? " ★" : ""}) — ${fmtMod(effBonus)} nos testes • Dureza ${p.mat.hardness}.`
      }, prof);
      recordInDice({
        label: `Oficina NPC — Obra-Prima (${p.gear.name})`,
        source: npc.name,
        expression: "1d20",
        total: d20,
        breakdown: isMw ? `20 Natural! Obra-Prima (${fmtMod(effBonus)})` : `Forja em ${p.mat.name} (${fmtMod(effBonus)})`,
        isCrit: d20 === 20
      });
      receiptExtra += isMw ? ` ★ <strong>OBRA-PRIMA!</strong> (${fmtMod(effBonus)})` : ` (${fmtMod(effBonus)})`;
      sfxToPlay = isMw ? "crit" : sfxToPlay;
    }

    const targetName = (p.type === "gear") ? p.gear.name : (["craft_ammo", "ammo", "ammomod", "powder", "oil"].includes(p.type) ? "Inventário" : ((rec && rec.customName) || (itemDef && itemDef.name) || "Equipamento"));
    if (order.hours > 0) {
      const orderTitle = order.hasCourier ? `${order.title} (🏇 Entregador)` : order.title;
      const orderPayload = {
        profileId: prof.id,
        title: orderTitle,
        npcName: npc.name,
        targetName,
        hours: order.hours,
        hoursRemaining: order.hours,
        viaCourier: order.hasCourier
      };
      if (timeApi && typeof timeApi.addCraftingOrder === "function") {
        timeApi.addCraftingOrder(orderPayload);
      } else if (st && typeof st.addWorkshopOrder === "function") {
        st.addWorkshopOrder(orderPayload);
      } else {
        camp.workshopOrders.unshift(Object.assign({ id: "ord_" + Date.now(), completed: false }, orderPayload));
      }
    }

    camp.workshopLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      text: `<strong>${esc(npc.name)}</strong> executou <strong>${esc(order.title)}</strong> (${esc(targetName)}) por <strong>${fmtPo(order.totalCostPo)}</strong>.${receiptExtra}`
    });
    if (camp.workshopLog.length > 40) camp.workshopLog.pop();

    playSfx(sfxToPlay);
    if (st) { st.save("oficina:order"); if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "oficina:order"); }
    if (sh) sh.renderHeaderAndChrome();
    render(prof);
    toast(`🔨 Encomenda registrada com <strong>${esc(npc.name)}</strong>${order.hours > 0 ? ` (⏱️ ${order.hours}h no Relógio)` : ""}!`);
  }

  /* --------------------------------------------------------------------------
     6. RENDERIZAÇÃO: COLUNA ESQUERDA (NPCS, EDITOR GM & FILA UNIFICADA)
     -------------------------------------------------------------------------- */
  function renderNpcSection(prof) {
    const gmUnlocked = isGmUnlocked();
    const allList = getNpcList();
    const visibleList = getVisibleArtisans(prof);
    const npc = getSelectedNpc(prof);
    const disc = getDiscoveryState(prof);
    const audio = getAudio();

    const badge = global.document.getElementById("oficina-gm-badge");
    const btnUnlock = global.document.getElementById("btn-gm-unlock");
    const btnLock = global.document.getElementById("btn-gm-lock");
    const gmPanel = global.document.getElementById("gm-workshop-panel");

    if (badge) {
      if (gmUnlocked) { badge.textContent = "👑 Modo Mestre (Tudo Visível)"; badge.className = "badge badge-gold"; }
      else if (disc.discoveryActive) { badge.textContent = `🔍 Tiers ${disc.allowedTiers.join("–")} • ${visibleList.length}/${allList.length} NPCs`; badge.className = "badge badge-ink"; }
      else { badge.textContent = "🔨 Modo Jogador"; badge.className = "badge badge-ink"; }
    }
    if (btnUnlock) btnUnlock.classList.toggle("hidden", gmUnlocked);
    if (btnLock) btnLock.classList.toggle("hidden", !gmUnlocked);
    if (gmPanel) gmPanel.classList.toggle("hidden", !gmUnlocked);

    const npcGrid = global.document.getElementById("npc-list");
    if (npcGrid) {
      npcGrid.innerHTML = visibleList.length ? visibleList.map((nItem) => `
        <button type="button" class="npc-tile ${npc && nItem.id === npc.id ? "active" : ""}" data-npc-id="${esc(nItem.id)}" style="${!nItem.enabled ? "opacity:0.65;" : ""}">
          <canvas class="pixel-canvas" id="npc-mini-${esc(nItem.id)}" width="64" height="64" style="width:46px;height:46px;border-radius:6px;"></canvas>
          <div class="shelf-name">${esc(nItem.name)}</div>
          <div class="shelf-sub">${esc((nItem.families || []).join("/"))}</div>
          ${!nItem.enabled ? `<span class="badge badge-wax">Oculto</span>` : ""}
        </button>`).join("") : `<div class="muted-note" style="grid-column:1/-1;">Nenhum artesão conhecido.</div>`;

      visibleList.forEach((nItem) => {
        const cv = global.document.getElementById(`npc-mini-${nItem.id}`);
        if (cv && audio && typeof audio.drawArtisan64 === "function") audio.drawArtisan64(cv, nItem.spriteKey || nItem.sprite);
      });
      npcGrid.querySelectorAll("[data-npc-id]").forEach((btn) => { btn.onclick = () => { ui.selectedNpcId = btn.dataset.npcId; playSfx("click"); render(prof); }; });
    }

    if (npc) {
      const cv = global.document.getElementById("npc-canvas");
      if (cv && audio && typeof audio.drawArtisan64 === "function") audio.drawArtisan64(cv, npc.spriteKey || npc.sprite);
      const nName = global.document.getElementById("npc-name");
      const nRole = global.document.getElementById("npc-role");
      const nQuote = global.document.getElementById("npc-quote");
      if (nName) nName.textContent = npc.name;
      if (nRole) nRole.textContent = `${npc.title} (${npc.race})${npc.serviceFeePct ? ` • Taxa +${npc.serviceFeePct}%` : " • Sem taxa"}`;
      if (nQuote) nQuote.textContent = npc.quote || "";

      const tiersEl = global.document.getElementById("npc-tiers");
      if (tiersEl) {
        const shownTiers = gmUnlocked || !disc.discoveryActive ? (npc.maxTiers || []) : (npc.maxTiers || []).filter((t) => disc.allowedTiers.includes(t));
        tiersEl.innerHTML = (shownTiers.length ? shownTiers : ["D", "C"]).map((t) => `<span class="tier-ribbon tier-${esc(t)}">Tier ${esc(t)}</span>`).join("");
      }

      const capEl = global.document.getElementById("npc-capabilities");
      if (capEl) {
        const caps = [];
        (npc.families || []).forEach((f) => caps.push(`<span class="tag-chip">⛏️ ${esc(f)}</span>`));
        if (npc.canModify && (gmUnlocked || disc.canSeeAdvancedMods)) caps.push(`<span class="tag-chip">⚙️ 25 Modif.</span>`);
        if (npc.canEnchant && (gmUnlocked || disc.canSeeEnchanting)) caps.push(`<span class="tag-chip">✨ Encantar (até ${esc((npc.maxEnchantRarity || "").replace("_", " "))})</span>`);
        if (npc.canRepair) caps.push(`<span class="tag-chip">🔧 Reparos</span>`);
        if (npc.canSellAmmo) caps.push(`<span class="tag-chip">🏹 Munições</span>`);
        if (npc.canSellPowder) caps.push(`<span class="tag-chip">💥 Pólvoras</span>`);
        capEl.innerHTML = caps.join("");
      }
    }

    if (gmUnlocked) {
      const goldInput = global.document.getElementById("gm-gold-input");
      if (goldInput) goldInput.value = Math.floor(getPlayerTotalGoldPo(prof));
      renderGmNpcEditor(npc, prof);
    }
    renderOrdersQueue(prof);
  }

  function renderGmNpcEditor(npc, prof) {
    const box = global.document.getElementById("gm-npc-editor");
    if (!box) return;
    if (!npc) { box.innerHTML = `<p class="muted-note">Selecione ou crie um NPC acima.</p>`; return; }

    const families = ["Metal", "Vegetal", "Geológico", "Orgânico"];
    const tiers = ["D", "C", "B", "A", "S"];
    const sprites = [
      { id: "adrik", label: "Anão Ferreiro" }, { id: "brenna", label: "Elfa Carpinteira" },
      { id: "alton", label: "Halfling Geólogo" }, { id: "aella", label: "Humana Orgânica" }, { id: "taurog", label: "Minotauro Mestre" }
    ];

    box.innerHTML = `
      <div class="field-pair">
        <label for="ed-npc-name">Nome<input type="text" id="ed-npc-name" value="${esc(npc.name)}"></label>
        <label for="ed-npc-title">Título<input type="text" id="ed-npc-title" value="${esc(npc.title)}"></label>
      </div>
      <div class="field-pair" style="margin-top:0.35rem;">
        <label for="ed-npc-sprite">Retrato<select id="ed-npc-sprite">${sprites.map((s) => `<option value="${s.id}" ${(npc.spriteKey || npc.sprite) === s.id ? "selected" : ""}>${s.label}</option>`).join("")}</select></label>
        <label for="ed-npc-fee">Taxa (%)<input type="number" id="ed-npc-fee" min="0" max="100" step="5" value="${Number(npc.serviceFeePct) || 0}"></label>
      </div>
      <div class="tactical-checks" style="margin-top:0.4rem;">
        <label class="check-pill" for="ed-npc-enabled"><input type="checkbox" id="ed-npc-enabled" ${npc.enabled ? "checked" : ""}><span>Visível</span></label>
        <label class="check-pill" for="ed-npc-mod"><input type="checkbox" id="ed-npc-mod" ${npc.canModify ? "checked" : ""}><span>Modif.</span></label>
        <label class="check-pill" for="ed-npc-rep"><input type="checkbox" id="ed-npc-rep" ${npc.canRepair ? "checked" : ""}><span>Reparos</span></label>
        <label class="check-pill" for="ed-npc-ammo"><input type="checkbox" id="ed-npc-ammo" ${npc.canSellAmmo ? "checked" : ""}><span>Munições</span></label>
        <label class="check-pill" for="ed-npc-powder"><input type="checkbox" id="ed-npc-powder" ${npc.canSellPowder ? "checked" : ""}><span>Pólvoras</span></label>
      </div>
      <div class="tactical-checks" style="margin-top:0.35rem;">
        ${families.map((f) => `<label class="check-pill" for="ed-fam-${f}"><input type="checkbox" id="ed-fam-${f}" class="ed-npc-fam" value="${f}" ${(npc.families || []).includes(f) ? "checked" : ""}><span>${f}</span></label>`).join("")}
      </div>
      <div class="tactical-checks" style="margin-top:0.3rem;">
        ${tiers.map((t) => `<label class="check-pill" for="ed-tier-${t}"><input type="checkbox" id="ed-tier-${t}" class="ed-npc-tier" value="${t}" ${(npc.maxTiers || []).includes(t) ? "checked" : ""}><span>T${t}</span></label>`).join("")}
      </div>
      <div class="field-pair" style="margin-top:0.45rem;">
        <label for="ed-npc-enchant">Encantar até
          <select id="ed-npc-enchant">
            <option value="none" ${!npc.canEnchant ? "selected" : ""}>Não encanta</option>
            ${["comum", "incomum", "raro", "muito_raro", "lendario"].map((r) => `<option value="${r}" ${npc.canEnchant && npc.maxEnchantRarity === r ? "selected" : ""}>Até ${r.replace("_", " ")}</option>`).join("")}
          </select>
        </label>
        <div class="inline-controls wrap" style="align-items:flex-end;">
          <button type="button" id="btn-ed-save-npc" class="btn btn-emerald btn-sm">💾 Salvar</button>
          <button type="button" id="btn-ed-qr-npc" class="btn btn-gold btn-sm">📷 QR</button>
          <button type="button" id="btn-ed-del-npc" class="btn btn-wax btn-sm">🗑️</button>
        </div>
      </div>`;

    box.querySelector("#btn-ed-save-npc").onclick = () => {
      npc.name = box.querySelector("#ed-npc-name").value.trim() || npc.name;
      npc.title = box.querySelector("#ed-npc-title").value.trim() || npc.title;
      npc.spriteKey = box.querySelector("#ed-npc-sprite").value; npc.sprite = npc.spriteKey;
      npc.serviceFeePct = Math.max(0, Number(box.querySelector("#ed-npc-fee").value) || 0);
      npc.enabled = box.querySelector("#ed-npc-enabled").checked;
      npc.canModify = box.querySelector("#ed-npc-mod").checked;
      npc.canRepair = box.querySelector("#ed-npc-rep").checked;
      npc.canSellAmmo = box.querySelector("#ed-npc-ammo").checked;
      npc.canSellPowder = box.querySelector("#ed-npc-powder").checked;
      const fams = Array.from(box.querySelectorAll(".ed-npc-fam:checked")).map((c) => c.value);
      npc.families = fams.length ? fams : ["Metal"];
      const trs = Array.from(box.querySelectorAll(".ed-npc-tier:checked")).map((c) => c.value);
      npc.maxTiers = trs.length ? trs : ["C"];
      const encVal = box.querySelector("#ed-npc-enchant").value;
      npc.canEnchant = encVal !== "none"; npc.maxEnchantRarity = encVal === "none" ? null : encVal;
      playSfx("click"); if (getStore()) getStore().save("oficina:gm-npc-save"); render(prof);
      toast(`👑 Artesão <strong>${esc(npc.name)}</strong> atualizado!`);
    };

    box.querySelector("#btn-ed-qr-npc").onclick = () => {
      const qr = getQrApi();
      if (!qr || typeof qr.buildUnlockPacket !== "function") { toast("⚠️ Motor QR indisponível."); return; }
      const rawCode = qr.buildUnlockPacket({ artisans: [{ id: npc.id, name: npc.name }], note: `Apresentação: ${npc.name}` });
      qr.showQrModal({ type: "UNLK", rawCode, title: `🔨 Apresentar Artesão: ${npc.name}`, subtitle: "Jogadores podem escanear para liberar este artesão." });
    };

    box.querySelector("#btn-ed-del-npc").onclick = () => {
      const camp = getCampaign();
      if (camp.artisans.length <= 1) { toast("⚠️ Mantenha pelo menos 1 artesão."); return; }
      camp.artisans = camp.artisans.filter((x) => x.id !== npc.id);
      ui.selectedNpcId = camp.artisans[0].id;
      if (getStore()) getStore().save("oficina:gm-npc-del");
      render(prof);
    };
  }

  function renderOrdersQueue(profOverride) {
    const el = global.document.getElementById("oficina-orders-list");
    if (!el) return;
    const st = getStore();
    const sh = getShell();
    const timeApi = getTimeApi();
    const camp = getCampaign();
    const prof = getActiveProfile(profOverride);

    if (Array.isArray(camp.craftingOrders) && camp.craftingOrders.length) {
      camp.craftingOrders.forEach((old) => {
        if (!old) return;
        const hrs = Math.max(0, Number(old.hoursRemaining != null ? old.hoursRemaining : (old.remainingHours != null ? old.remainingHours : old.hours)) || 0);
        camp.workshopOrders.push({
          id: old.id || `ord_${Date.now().toString(36)}`,
          profileId: old.profileId || (prof ? prof.id : null),
          title: old.title || "Encomenda",
          npcName: old.npcName || "Artesão",
          targetName: old.targetName || "",
          hoursRemaining: hrs,
          completed: Boolean(old.completed || old.done || hrs <= 0)
        });
      });
      camp.craftingOrders = [];
      if (st) st.save("oficina:migrate-orders");
    }

    const orders = (st && typeof st.getWorkshopOrders === "function")
      ? st.getWorkshopOrders(prof ? prof.id : null)
      : (camp.workshopOrders || []);

    if (!orders.length) {
      el.innerHTML = `<div class="muted-note">Nenhuma encomenda pendente na Oficina NPC.</div>`;
      return;
    }

    const pendingCount = orders.filter((o) => o && !o.completed).length;

    el.innerHTML = `
      ${pendingCount > 0 ? `
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.4rem;">
          <span class="muted-note" style="font-size:0.74rem;">Avançar expediente do artesão:</span>
          <div class="inline-controls">
            <button type="button" id="btn-of-adv-8h" class="btn btn-ink btn-sm">⏳ +8h (1 Dia útil)</button>
            <button type="button" id="btn-of-adv-24h" class="btn btn-gold btn-sm">⏳ +24h</button>
          </div>
        </div>` : ""}
      ${orders.slice(0, 10).map((o) => {
        const rem = Math.max(0, Math.round((Number(o.hoursRemaining) || 0) * 10) / 10);
        const ready = Boolean(o.completed || rem <= 0);
        return `
          <div class="vault-item" style="${ready ? "border-color:var(--emerald); background:rgba(36,107,71,0.09);" : ""}">
            <div style="min-width:0; flex:1;">
              <strong>${ready ? "✅" : "⏳"} ${esc(o.title)}</strong>
              <div class="muted-note">${esc(o.npcName || "Artesão")}${o.targetName ? ` • ${esc(o.targetName)}` : ""}</div>
            </div>
            <div class="inline-controls">
              ${ready
                ? `<button type="button" class="btn btn-emerald btn-sm" data-of-claim="${esc(o.id)}">✓ Retirar</button>`
                : `<span class="badge badge-gold">${rem}h</span>`}
            </div>
          </div>`;
      }).join("")}
    `;

    const advWork = (hrs) => {
      if (timeApi && typeof timeApi.advanceHours === "function") {
        const r = timeApi.advanceHours(hrs, { reason: "oficina:work-advance", isTravel: false });
        playSfx(r.completedOrders && r.completedOrders.length ? "unlock" : "click");
        toast(`⏳ +${hrs}h avançadas na Oficina!${r.completedOrders && r.completedOrders.length ? ` <strong>${r.completedOrders.length} encomenda(s) pronta(s)!</strong>` : ""}`);
        if (sh) sh.renderHeaderAndChrome();
        renderOrdersQueue(prof);
      }
    };

    const b8 = el.querySelector("#btn-of-adv-8h");
    if (b8) b8.onclick = () => advWork(8);
    const b24 = el.querySelector("#btn-of-adv-24h");
    if (b24) b24.onclick = () => advWork(24);

    el.querySelectorAll("[data-of-claim]").forEach((btn) => {
      btn.onclick = () => {
        const oid = btn.dataset.ofClaim;
        if (timeApi && typeof timeApi.claimCompletedOrder === "function") {
          timeApi.claimCompletedOrder(oid);
        } else {
          camp.workshopOrders = (camp.workshopOrders || []).filter((x) => x && x.id !== oid);
          if (st) st.save("oficina:order-claimed");
        }
        playSfx("coin");
        if (sh) sh.renderHeaderAndChrome();
        toast("✅ Encomenda retirada da Oficina!");
        renderOrdersQueue(prof);
      };
    });
  }

  /* --------------------------------------------------------------------------
     7. RENDERIZAÇÃO: COLUNA DIREITA (ALVO, 5 SERVIÇOS & CATÁLOGO DE ENCANTAR)
     -------------------------------------------------------------------------- */
  function renderTargetSelector(prof, ctx) {
    const sel = global.document.getElementById("oficina-target-item-sel");
    const badge = global.document.getElementById("oficina-active-weapon");

    if (sel) {
      if (!ctx.items.length) {
        sel.innerHTML = `<option value="">— Nenhum item permanente no Inventário —</option>`;
        sel.disabled = true;
      } else {
        sel.disabled = false;
        sel.innerHTML = ctx.items.map((it) => {
          const def = resolveCatalogDef(it);
          const catId = resolveOrbCat(it, def);
          const meta = catId ? getOrbCatMeta(catId) : { icon: "🚫" };
          const eqTag = it.equipped ? " [Eq.]" : "";
          return `<option value="${esc(it.id)}" ${ctx.invItem && it.id === ctx.invItem.id ? "selected" : ""}>${meta.icon} ${esc(it.name)}${eqTag}</option>`;
        }).join("");
        sel.onchange = () => {
          ui.selectedItemId = sel.value;
          ui.selectedEnchantRecipeId = "";
          playSfx("click");
          render(prof);
        };
      }
    }

    if (badge) {
      if (ctx.def && ctx.state) {
        const chk = checkTargetEnchantable(ctx.invItem, ctx.def);
        if (chk.ok && chk.categoryId) {
          const orbCat = getOrbCatMeta(chk.categoryId);
          badge.textContent = `${ctx.state.customName || ctx.def.name} • ${orbCat.icon} ${orbCat.short}`;
        } else {
          badge.textContent = `${ctx.state.customName || ctx.def.name} • 🚫 Sem Orbe`;
        }
      } else {
        badge.textContent = "Sem equipamento selecionado";
      }
    }
  }

  function renderServicePanel(prof) {
    const panel = global.document.getElementById("service-panel");
    if (!panel) return;

    const npc = getSelectedNpc(prof);
    const ctx = prof ? getTargetContext(prof) : { invItem: null, def: null, state: null, items: [] };
    renderTargetSelector(prof, ctx);

    const item = ctx.def;
    const rec = ctx.state;
    const kind = getItemKind(item);
    const matApi = getMats();
    const rulesApi = getOficData();
    const npcApi = getNpcApi();
    const focApi = getFocAmmo();
    const origApi = getOrigApi();
    const inv = getInvApi();
    const econ = getEconomy();
    const reg = getMagicReg();
    const disc = getDiscoveryState(prof);
    const gm = isGmUnlocked();

    global.document.querySelectorAll("#service-tabs [data-service]").forEach((btn) => {
      const srv = btn.dataset.service;
      btn.classList.toggle("active", srv === ui.activeService);
      if (srv === "srv-modificar") btn.classList.toggle("hidden", !gm && !disc.canSeeAdvancedMods);
      if (srv === "srv-encantar") btn.classList.toggle("hidden", !gm && !disc.canSeeEnchanting);
    });

    if (!gm && ((ui.activeService === "srv-modificar" && !disc.canSeeAdvancedMods) || (ui.activeService === "srv-encantar" && !disc.canSeeEnchanting))) {
      ui.activeService = "srv-forjar";
    }

    syncOrderCheckboxLabels(prof);

    if (ui.activeService === "srv-forjar") {
      if (!item || !rec) { panel.innerHTML = `<div class="lock-notice">Adicione um equipamento no Inventário para forjar materiais.</div>`; return; }
      if (kind === "clothing" || kind === "wonder") {
        const orbCat = getOrbCatMeta(resolveOrbCat(ctx.invItem, item));
        panel.innerHTML = `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <strong>${orbCat.icon} ${esc(getItemKindLabel(item))} (${esc(item.name)})</strong>
            <p style="font-size:0.8rem; margin:0.25rem 0 0.45rem;">
              Este item não é reforjado em liga metálica/pedra — ele é encantado na aba <strong>✨ Encantar</strong> usando <strong>${orbCat.icon} ${esc(orbCat.label)}</strong> (ou 🌟 Universal).
            </p>
            <button type="button" id="btn-of-jump-encantar" class="btn btn-arcane btn-sm">✨ Ir para Encantar este Item</button>
          </div>`;
        const jBtn = panel.querySelector("#btn-of-jump-encantar");
        if (jBtn) jBtn.onclick = () => { ui.activeService = "srv-encantar"; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
        enhanceScope(panel);
        return;
      }

      const curIds = rec.materials && rec.materials.length ? rec.materials : [item.defaultMaterial || "ferro"];
      const q = ui.matSearch.trim().toLowerCase();
      const visibleAll = matApi.LIST.filter((m) => isMaterialVisibleByDiscovery(m, prof, curIds));
      const filtered = visibleAll.filter((m) => {
        if (ui.matFamilyFilter !== "ALL" && m.family !== ui.matFamilyFilter) return false;
        if (ui.matTierFilter !== "ALL" && m.tier !== ui.matTierFilter) return false;
        if (q && !`${m.name} ${m.shortDesc} ${m.family}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (filtered.length && !visibleAll.some((m) => m.id === ui.selectedMaterialId)) ui.selectedMaterialId = filtered[0].id;
      const selectedMat = matApi.getById(ui.selectedMaterialId);
      const tierOptions = gm || !disc.discoveryActive ? ["D", "C", "B", "A", "S"] : disc.allowedTiers;

      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.matMode === "replace" ? "active" : ""}" id="btn-mat-mode-replace">🔄 Forjar Novo Material</button>
            <button type="button" class="seg-btn ${ui.matMode === "join" ? "active" : ""}" id="btn-mat-mode-join">🔗 Fundir +1 Material (SS/SA)</button>
          </div>
          ${isDuploItem(item) ? `<label class="check-pill" for="chk-duplo-half"><input type="checkbox" id="chk-duplo-half" ${ui.duploHalfPde ? "checked" : ""}><span>Duplo (½ PDE)</span></label>` : ""}
        </div>

        <div class="shelf-controls-row" style="margin-top:0.4rem;">
          <input type="text" id="mat-search-inp" placeholder="🔍 Filtrar materiais..." value="${esc(ui.matSearch)}">
          <select id="mat-fam-sel"><option value="ALL">Todas Famílias</option>${["Metal", "Vegetal", "Geológico", "Orgânico"].map((f) => `<option value="${f}" ${ui.matFamilyFilter === f ? "selected" : ""}>${f}</option>`).join("")}</select>
          <select id="mat-tier-sel"><option value="ALL">Todos Tiers</option>${tierOptions.map((t) => `<option value="${t}" ${ui.matTierFilter === t ? "selected" : ""}>Tier ${t}</option>`).join("")}</select>
          <span class="badge badge-ink">${filtered.length}</span>
        </div>

        ${selectedMat && selectedMat.id === "elementium" ? `
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            <span class="mini-label">Elementium:</span>
            ${["Fogo", "Frio", "Elétrico", "Ácido"].map((el) => `<button type="button" class="btn btn-sm ${ui.selectedElementiumType === el ? "btn-wax" : "btn-ink"}" data-el-choice="${el}">${el}</button>`).join("")}
          </div>` : ""}

        <div class="service-item-list" style="margin-top:0.45rem;">
          ${filtered.map((m) => {
            const itemOk = checkMaterialAllowedOnActiveItem(item, m);
            const npcOk = npc ? npcApi.canNpcWorkMaterial(npc, m) : { ok: false, reason: "Sem NPC" };
            const joinOk = ui.matMode === "join" ? matApi.validateMaterialJoin(curIds, m.id) : { ok: true };
            const locked = !itemOk.ok || !npcOk.ok || !joinOk.ok;
            const stock = inv ? inv.getMaterialStockCount(m.id, prof) : 0;
            return `
              <button type="button" class="service-card ${ui.selectedMaterialId === m.id ? "selected" : ""} ${locked ? "locked" : ""}" data-mat-id="${esc(m.id)}">
                <div class="service-card-head">
                  <strong><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${m.palette.base};border:1px solid #24180e;margin-right:4px;"></span>${esc(m.name)}</strong>
                  <span class="tier-ribbon tier-${m.tier}">T${m.tier} ${fmtMod(m.bonus)}</span>
                </div>
                <p style="font-size:0.76rem;">${esc(getMaterialSummaryForItem(m, item))}</p>
                <div class="inline-controls wrap" style="font-size:0.72rem;">
                  <span>${m.costMult}× PDE</span>
                  ${stock > 0 ? `<span style="color:var(--emerald-dark);">🎒 ${stock}×</span>` : ""}
                  ${locked ? `<span style="color:var(--wax);">🔒</span>` : ""}
                </div>
              </button>`;
          }).join("")}
        </div>`;

      panel.querySelector("#btn-mat-mode-replace").onclick = () => { ui.matMode = "replace"; renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#btn-mat-mode-join").onclick = () => { ui.matMode = "join"; renderServicePanel(prof); renderOrderSummary(prof); };
      const dupChk = panel.querySelector("#chk-duplo-half"); if (dupChk) dupChk.onchange = (e) => { ui.duploHalfPde = e.target.checked; renderOrderSummary(prof); };
      const msInp = panel.querySelector("#mat-search-inp");
      if (msInp) {
        msInp.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.matSearch = e.target.value;
          renderServicePanel(prof);
          const re = panel.querySelector("#mat-search-inp");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }
      panel.querySelector("#mat-fam-sel").onchange = (e) => { ui.matFamilyFilter = e.target.value; renderServicePanel(prof); };
      panel.querySelector("#mat-tier-sel").onchange = (e) => { ui.matTierFilter = e.target.value; renderServicePanel(prof); };
      panel.querySelectorAll("[data-el-choice]").forEach((b) => { b.onclick = () => { ui.selectedElementiumType = b.dataset.elChoice; renderServicePanel(prof); }; });
      panel.querySelectorAll("[data-mat-id]").forEach((card) => { card.onclick = () => { ui.selectedMaterialId = card.dataset.matId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); }; });
      enhanceScope(panel);
      return;
    }

    if (ui.activeService === "srv-modificar") {
      if (!item || !rec) { panel.innerHTML = `<div class="lock-notice">Selecione um equipamento para modificar.</div>`; return; }
      const mods = getAllModsList();
      const q = ui.modSearch.trim().toLowerCase();
      const filtered = mods.filter((m) => !q || `${m.name} ${m.effect} ${m.compatLabel}`.toLowerCase().includes(q));
      const appliedIds = (rec.modifications || []).map((x) => x.id || x);
      const selMod = getModById(ui.selectedModId);
      const allMasteries = (global.GRIMORIO_REGRAS && global.GRIMORIO_REGRAS.MASTERIES_DB) ? Object.keys(global.GRIMORIO_REGRAS.MASTERIES_DB) : FALLBACK_MASTERIES;
      const armApi = getArmas();
      const subtleWeapons = (armApi && typeof armApi.getAll === "function" ? armApi.getAll() : []).filter((w) => w.group === "Sutis");

      let extraConfigHtml = "";
      if (selMod) {
        if (selMod.id === "dano_extra") extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><span class="mini-label">Dano:</span>${["Cortante", "Perfurante", "Concussão"].map((t) => `<button type="button" class="btn btn-sm ${ui.modExtraDmgType === t ? "btn-wax" : "btn-ink"}" data-mod-dmg="${t}">${t}</button>`).join("")}</div>`;
        else if (["maestria_adicional", "maestria_reconfigurada", "arma_gemea"].includes(selMod.id)) extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-mod-mastery" class="inline-field">Maestria:<select id="sel-mod-mastery">${allMasteries.map((m) => `<option value="${esc(m)}" ${ui.modSelectedMastery === m ? "selected" : ""}>${esc(m)}</option>`).join("")}</select></label></div>`;
        else if (selMod.id === "remocao_maestria") extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "dice" ? "btn-wax" : "btn-ink"}" data-rem-choice="dice">🎲 +1 Passo Dado</button><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "cost" ? "btn-wax" : "btn-ink"}" data-rem-choice="cost">💰 −30 po PDE</button></div>`;
        else if (selMod.id === "ferramenta_integrada") extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="inp-mod-tool" class="inline-field">Ferramenta:<input type="text" id="inp-mod-tool" value="${esc(ui.modToolName)}"></label></div>`;
        else if (selMod.id === "suporte_baioneta") extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-mod-bayonet" class="inline-field">Arma Sutil:<select id="sel-mod-bayonet">${subtleWeapons.map((sw) => `<option value="${esc(sw.id)}" ${ui.modBayonetId === sw.id ? "selected" : ""}>${esc(sw.name)}</option>`).join("")}</select></label></div>`;
      }

      panel.innerHTML = `
        <input type="text" id="mod-search-inp" placeholder="🔍 Filtrar as 25 modificações..." value="${esc(ui.modSearch)}" style="width:100%;">
        ${extraConfigHtml}
        <div class="service-item-list" style="margin-top:0.45rem;">
          ${filtered.map((m) => {
            const npcOk = npc ? npcApi.canNpcApplyMod(npc, m.id) : { ok: false };
            const compat = checkModCompat(m, item, rec);
            const locked = !npcOk.ok || !compat.ok;
            return `
              <button type="button" class="service-card ${ui.selectedModId === m.id ? "selected" : ""} ${locked ? "locked" : ""}" data-mod-id="${esc(m.id)}">
                <div class="service-card-head"><strong>${esc(m.name)}</strong><span class="badge badge-gold">${m.costPo > 0 ? `+${m.costPo} po` : "Grátis"}</span></div>
                <p style="font-size:0.76rem;">${esc(m.effect)}</p>
                <div class="inline-controls wrap" style="font-size:0.71rem;">
                  <span>${esc(m.compatLabel || "")}</span>
                  ${appliedIds.includes(m.id) ? `<span style="color:var(--emerald);">✔ Aplicada</span>` : (locked ? `<span style="color:var(--wax);">🔒</span>` : "")}
                </div>
              </button>`;
          }).join("")}
        </div>`;

      const modsInp = panel.querySelector("#mod-search-inp");
      if (modsInp) {
        modsInp.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.modSearch = e.target.value;
          renderServicePanel(prof);
          const re = panel.querySelector("#mod-search-inp");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }
      panel.querySelectorAll("[data-mod-dmg]").forEach((b) => { b.onclick = () => { ui.modExtraDmgType = b.dataset.modDmg; renderServicePanel(prof); }; });
      panel.querySelectorAll("[data-rem-choice]").forEach((b) => { b.onclick = () => { ui.modRemovalChoice = b.dataset.remChoice; renderServicePanel(prof); renderOrderSummary(prof); }; });
      const mSel = panel.querySelector("#sel-mod-mastery"); if (mSel) mSel.onchange = (e) => { ui.modSelectedMastery = e.target.value; };
      const tInp = panel.querySelector("#inp-mod-tool"); if (tInp) tInp.oninput = (e) => { ui.modToolName = e.target.value; };
      const bSel = panel.querySelector("#sel-mod-bayonet"); if (bSel) bSel.onchange = (e) => { ui.modBayonetId = e.target.value; };
      panel.querySelectorAll("[data-mod-id]").forEach((card) => { card.onclick = () => { ui.selectedModId = card.dataset.modId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); }; });
      enhanceScope(panel);
      return;
    }

    if (ui.activeService === "srv-encantar") {
      if (!item || !rec) { panel.innerHTML = `<div class="lock-notice">Selecione um item permanente no Inventário para encantar.</div>`; return; }

      const enchCheck = checkTargetEnchantable(ctx.invItem, item);
      if (!enchCheck.ok || !enchCheck.categoryId) {
        panel.innerHTML = `<div class="lock-notice">🚫 <strong>Encantamento bloqueado:</strong> ${esc(enchCheck.message || "Consumíveis e Artefatos não podem ser encantados com Orbes de Essência.")}</div>`;
        return;
      }

      const curIds = rec.materials && rec.materials.length ? rec.materials : [item.defaultMaterial || "ferro"];
      const rules = rulesApi.ENCHANTMENT_RULES || [];
      const currentEnchs = Array.isArray(rec.enchantments) ? rec.enchantments : [];
      const reqCat = enchCheck.categoryId;
      const catMeta = getOrbCatMeta(reqCat);
      const needsMetalTier = Boolean(catMeta.requiresMetalTier);
      const wantedRarityName = ENCHANT_TIER_TO_RARITY[ui.selectedEnchantId] || "Comum";

      // Catálogo de receitas permanentes compatíveis com esta categoria + raridade (zero consumíveis/artefatos!)
      const matchingCatalog = (reg && typeof reg.getEnchantableItemsByOrb === "function")
        ? reg.getEnchantableItemsByOrb(reqCat, wantedRarityName, { query: ui.enchantCatalogSearch })
        : [];
      if (ui.selectedEnchantRecipeId && !matchingCatalog.some((r) => r.id === ui.selectedEnchantRecipeId)) {
        ui.selectedEnchantRecipeId = "";
      }

      panel.innerHTML = `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.45rem;">
          <strong>${catMeta.icon} Orbe Exigido para "${esc(rec.customName || item.name)}": ${esc(catMeta.label)} (ou 🌟 Universal)</strong>
          <div class="muted-note" style="font-size:0.76rem; margin-top:0.15rem;">
            ${needsMetalTier
              ? "Armas, Armaduras e Escudos exigem liga base para graus altos (Raro: StarWood+, Muito Raro: StarStone+, Lendário: StarMetal). Orbe compatível reduz o custo de 3× para 1×."
              : `${esc(catMeta.desc)} Dispensa liga metálica (StarWood/StarMetal) — basta 1 Orbe da Essência (ou 3× moedas). Consumíveis e Artefatos nunca podem ser encantados.`}
          </div>
        </div>

        <div class="service-item-list">
          ${rules.map((e) => {
            const npcOk = npc ? npcApi.canNpcEnchant(npc, e.id) : { ok: false };
            const matOk = !needsMetalTier || !e.reqMaterial || curIds.some((mid) => e.reqMaterial.includes(mid));
            const locked = !npcOk.ok || !matOk;
            const info = econ && typeof econ.getUsableOrbInfo === "function"
              ? econ.getUsableOrbInfo(e.id, reqCat, prof)
              : { exact: 0, universal: 0, totalUsable: 0 };
            const countForRarity = (reg && typeof reg.getEnchantableItemsByOrb === "function")
              ? reg.getEnchantableItemsByOrb(reqCat, ENCHANT_TIER_TO_RARITY[e.id] || e.name).length
              : 0;
            return `
              <button type="button" class="service-card ${ui.selectedEnchantId === e.id ? "selected" : ""} ${locked ? "locked" : ""}" data-enc-id="${esc(e.id)}">
                <div class="service-card-head"><strong>✨ ${esc(e.name)}</strong><span class="badge badge-arcane">${fmtPo(e.costPo)} (1×)</span></div>
                <p style="font-size:0.76rem;">${needsMetalTier ? `Exige: ${esc(e.reqLabel)}` : "Sem requisito de liga"} • ⏱️ ${e.hours}h${countForRarity > 0 ? ` • 📖 ${countForRarity} opções` : ""}</p>
                <div class="inline-controls wrap" style="font-size:0.72rem;">
                  <span style="color:${info.totalUsable > 0 ? "var(--emerald-dark)" : "var(--ink-muted)"};">
                    ${catMeta.icon} ${info.exact} + 🌟 ${info.universal} Univ.
                  </span>
                  ${!matOk ? `<span style="color:var(--wax);">🔒 Liga</span>` : (!npcOk.ok ? `<span style="color:var(--wax);">🔒 NPC</span>` : "")}
                </div>
              </button>`;
          }).join("")}
        </div>

        <div class="parchment-box" style="margin-top:0.5rem; padding:0.5rem;">
          <div class="box-header" style="margin-bottom:0.3rem;">
            <span class="mini-label">📖 Escolher Encantamento do Catálogo (${catMeta.icon} ${esc(catMeta.short)} • ${esc(wantedRarityName)} — ${matchingCatalog.length} permanentes)</span>
          </div>
          <div class="shelf-controls-row" style="margin-bottom:0.35rem;">
            <input type="text" id="inp-enc-cat-search" placeholder="🔍 Filtrar por nome ou efeito..." value="${esc(ui.enchantCatalogSearch)}">
            <select id="sel-enc-recipe" style="flex:1.4;">
              <option value="">— Encantamento personalizado / livre —</option>
              ${matchingCatalog.slice(0, 120).map((r) => `<option value="${esc(r.id)}" ${ui.selectedEnchantRecipeId === r.id ? "selected" : ""}>${esc(r.name)} (${esc(r.source || "DMG 2024")})</option>`).join("")}
            </select>
          </div>
          <div class="field-pair">
            <label for="inp-enc-name">Nome do Encantamento<input type="text" id="inp-enc-name" value="${esc(ui.enchantName)}" placeholder="Ex.: Tapete Voador, Lâmina Flamejante, Anel de Proteção"></label>
            <label for="inp-enc-desc">Descrição do Efeito<input type="text" id="inp-enc-desc" value="${esc(ui.enchantDesc)}" placeholder="Efeito mágico selado no item..."></label>
          </div>
        </div>

        ${currentEnchs.length ? `<div style="margin-top:0.4rem;"><div class="mini-label">Encantamentos selados:</div><div class="tag-list">${currentEnchs.map((en) => `<span class="badge badge-arcane" title="${esc(en.desc)}">✨ ${esc(en.name)}</span>`).join("")}</div></div>` : ""}`;

      panel.querySelectorAll("[data-enc-id]").forEach((card) => {
        card.onclick = () => {
          ui.selectedEnchantId = card.dataset.encId;
          ui.selectedEnchantRecipeId = "";
          playSfx("click");
          renderServicePanel(prof);
          renderOrderSummary(prof);
        };
      });

      const encSearchInp = panel.querySelector("#inp-enc-cat-search");
      if (encSearchInp) {
        encSearchInp.oninput = (e) => {
          const pos = e.target.selectionStart;
          ui.enchantCatalogSearch = e.target.value;
          renderServicePanel(prof);
          const re = panel.querySelector("#inp-enc-cat-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }

      const selRec = panel.querySelector("#sel-enc-recipe");
      if (selRec) {
        selRec.onchange = (e) => {
          ui.selectedEnchantRecipeId = e.target.value;
          const chosen = matchingCatalog.find((r) => r.id === ui.selectedEnchantRecipeId);
          if (chosen) {
            ui.enchantName = chosen.name;
            ui.enchantDesc = chosen.effect || chosen.desc || "";
            const nEl = panel.querySelector("#inp-enc-name");
            const dEl = panel.querySelector("#inp-enc-desc");
            if (nEl) nEl.value = ui.enchantName;
            if (dEl) dEl.value = ui.enchantDesc;
          }
          playSfx("click");
          renderOrderSummary(prof);
        };
      }

      panel.querySelector("#inp-enc-name").oninput = (e) => { ui.enchantName = e.target.value; renderOrderSummary(prof); };
      panel.querySelector("#inp-enc-desc").oninput = (e) => { ui.enchantDesc = e.target.value; };
      enhanceScope(panel);
      return;
    }

    if (ui.activeService === "srv-municao") {
      const pen = rec ? (Number(rec.durabilityPenalty) || 0) : 0;
      const catTabs = [
        { id: "repair", label: "🔧 Reparo" }, { id: "oil", label: "🧴 Óleo" },
        { id: "craft_ammo", label: "⚒️ Forjar Munição" }, { id: "ammo", label: "🏹 Munição" },
        { id: "ammomod", label: "🎯 Mod. Munição" }, { id: "powder", label: "💥 11 Pólvoras" }
      ];

      let bodyHtml = "";
      if (ui.shopCategory === "repair") {
        bodyHtml = item && rec
          ? `<div class="feature-card" style="border-left-color:${pen < 0 ? "var(--wax)" : "var(--emerald)"};"><strong>Reparo (${esc(getItemKindLabel(item))})</strong> — ${pen === 0 ? "Intacto (0)" : `Desgaste (${pen})`}</div>`
          : `<div class="lock-notice">Selecione um equipamento para reparar.</div>`;
      } else if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, description: "" };
        bodyHtml = `<div class="feature-card" style="border-left-color:var(--gold);"><strong>🧴 ${esc(oil.name)} (${fmtPo(oil.costPo)} / 5 usos)</strong><p style="font-size:0.8rem;">${esc(oil.description)}</p></div>`;
      } else if (ui.shopCategory === "craft_ammo") {
        const ammoTypes = (focApi && focApi.AMMO_CRAFT_TYPES) || [];
        const ammoMods = rulesApi.AMMO_MODS_DB || [];
        const visibleMats = matApi.LIST.filter((m) => isMaterialVisibleByDiscovery(m, prof, []));
        if (visibleMats.length && !visibleMats.some((m) => m.id === ui.craftAmmoMatId)) ui.craftAmmoMatId = visibleMats[0].id;
        bodyHtml = `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <div class="field-pair">
              <label for="sel-ca-type">Tipo<select id="sel-ca-type">${ammoTypes.map((a) => `<option value="${esc(a.id)}" ${ui.craftAmmoTypeId === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>
              <label for="sel-ca-mat">Material<select id="sel-ca-mat">${visibleMats.map((m) => `<option value="${esc(m.id)}" ${ui.craftAmmoMatId === m.id ? "selected" : ""}>${esc(m.name)} (T${m.tier})</option>`).join("")}</select></label>
              <label for="sel-ca-mod">Modificação<select id="sel-ca-mod">${ammoMods.map((am) => `<option value="${esc(am.id)}" ${ui.craftAmmoModId === am.id ? "selected" : ""}>${esc(am.name)}</option>`).join("")}</select></label>
              <label for="inp-ca-batches">Lotes (2d4)<input type="number" id="inp-ca-batches" min="1" max="20" value="${ui.craftAmmoBatches}"></label>
            </div>
            <label class="check-pill" for="chk-ca-colossal" style="margin-top:0.35rem;"><input type="checkbox" id="chk-ca-colossal" ${ui.craftAmmoColossal ? "checked" : ""}><span>🗿 Colossal (+1 kg, ×2 PDE)</span></label>
          </div>`;
      } else if (ui.shopCategory === "ammo") {
        bodyHtml = `<div class="service-item-list">${(rulesApi.AMMO_BASE_DB || []).map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-shop-id="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "ammomod") {
        const list = (rulesApi.AMMO_MODS_DB || []).filter((x) => x.id !== "comum");
        bodyHtml = `<div class="service-item-list">${list.map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-shop-id="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div><p style="font-size:0.75rem;">${esc(a.summary)}</p></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "powder") {
        bodyHtml = `<div class="service-item-list">${(rulesApi.GUNPOWDER_DB || []).map((g) => `<button type="button" class="service-card ${ui.selectedShopItemId === g.id ? "selected" : ""}" data-shop-id="${esc(g.id)}"><div class="service-card-head"><strong>${esc(g.name)}</strong><span class="badge badge-gold">${fmtPo(g.costPo10)} / 10</span></div><p style="font-size:0.75rem;">${esc(g.summary)}</p></button>`).join("")}</div>`;
      }

      const showQty = ui.shopCategory !== "repair" && ui.shopCategory !== "craft_ammo";
      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.45rem;">
          <div class="inline-controls wrap">${catTabs.map((c) => `<button type="button" class="btn btn-sm ${ui.shopCategory === c.id ? "btn-wax" : "btn-ink"}" data-shop-cat="${c.id}">${c.label}</button>`).join("")}</div>
          ${showQty ? `<label for="inp-shop-qty" class="inline-field">Lotes:<input type="number" id="inp-shop-qty" min="1" max="50" value="${ui.shopQty}" style="width:68px;"></label>` : ""}
        </div>${bodyHtml}`;

      panel.querySelectorAll("[data-shop-cat]").forEach((b) => {
        b.onclick = () => {
          ui.shopCategory = b.dataset.shopCat;
          if (ui.shopCategory === "ammo") ui.selectedShopItemId = "flecha";
          if (ui.shopCategory === "ammomod") ui.selectedShopItemId = "franco_atirador";
          if (ui.shopCategory === "powder") ui.selectedShopItemId = "negra";
          playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof);
        };
      });
      panel.querySelectorAll("[data-shop-id]").forEach((c) => { c.onclick = () => { ui.selectedShopItemId = c.dataset.shopId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); }; });
      const qInp = panel.querySelector("#inp-shop-qty"); if (qInp) qInp.oninput = (e) => { ui.shopQty = Math.max(1, parseInt(e.target.value, 10) || 1); renderOrderSummary(prof); };
      const caType = panel.querySelector("#sel-ca-type"); if (caType) caType.onchange = (e) => { ui.craftAmmoTypeId = e.target.value; renderOrderSummary(prof); };
      const caMat = panel.querySelector("#sel-ca-mat"); if (caMat) caMat.onchange = (e) => { ui.craftAmmoMatId = e.target.value; renderServicePanel(prof); renderOrderSummary(prof); };
      const caMod = panel.querySelector("#sel-ca-mod"); if (caMod) caMod.onchange = (e) => { ui.craftAmmoModId = e.target.value; renderOrderSummary(prof); };
      const caBat = panel.querySelector("#inp-ca-batches"); if (caBat) caBat.oninput = (e) => { ui.craftAmmoBatches = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); renderOrderSummary(prof); };
      const caCol = panel.querySelector("#chk-ca-colossal"); if (caCol) caCol.onchange = (e) => { ui.craftAmmoColossal = e.target.checked; renderOrderSummary(prof); };
      enhanceScope(panel);
      return;
    }

    if (ui.activeService === "srv-ferramentas") {
      const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
      const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
      const isTool = ui.gearSubTab === "tools";
      const list = isTool ? toolsList : instsList;
      const eligibleMats = (isTool ? matApi.getByFamily("Metal") : matApi.LIST).filter((m) => isMaterialVisibleByDiscovery(m, prof, []));
      if (!eligibleMats.some((m) => m.id === ui.selectedGearMatId) && eligibleMats.length) ui.selectedGearMatId = eligibleMats[0].id;

      panel.innerHTML = `
        <div class="segmented" style="margin-bottom:0.45rem;">
          <button type="button" class="seg-btn ${isTool ? "active" : ""}" id="btn-gear-tools">🛠️ Ferramentas (Metais)</button>
          <button type="button" class="seg-btn ${!isTool ? "active" : ""}" id="btn-gear-insts">🎵 Instrumentos (Qualquer Mat.)</button>
        </div>
        <div class="field-pair">
          <label for="sel-gear-item">${isTool ? "Ferramenta" : "Instrumento"}
            <select id="sel-gear-item">${list.map((g) => `<option value="${esc(g.id)}" ${(isTool ? ui.selectedToolId : ui.selectedInstrumentId) === g.id ? "selected" : ""}>${esc(g.name)} (${isTool ? (g.costPo || 15) : 75} po)</option>`).join("")}</select>
          </label>
          <label for="sel-gear-mat">Material
            <select id="sel-gear-mat">${eligibleMats.map((m) => `<option value="${esc(m.id)}" ${ui.selectedGearMatId === m.id ? "selected" : ""}>${esc(m.name)} (T${m.tier} ${fmtMod(m.bonus)})</option>`).join("")}</select>
          </label>
        </div>`;

      panel.querySelector("#btn-gear-tools").onclick = () => { ui.gearSubTab = "tools"; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#btn-gear-insts").onclick = () => { ui.gearSubTab = "instruments"; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#sel-gear-item").onchange = (e) => { if (isTool) ui.selectedToolId = e.target.value; else ui.selectedInstrumentId = e.target.value; renderOrderSummary(prof); };
      panel.querySelector("#sel-gear-mat").onchange = (e) => { ui.selectedGearMatId = e.target.value; renderOrderSummary(prof); };
    }
  }

  function renderOrderSummary(profOverride) {
    const box = global.document.getElementById("order-summary");
    const btn = global.document.getElementById("btn-execute-order");
    if (!box || !btn) return;

    const prof = getActiveProfile(profOverride);
    syncOrderCheckboxLabels(prof);
    const order = computeCurrentOrder(prof);
    const totalGold = getPlayerTotalGoldPo(prof);

    if (!order.valid) {
      box.innerHTML = `<div style="color:var(--wax-dark); font-weight:700;">⚠️ ${esc(order.reason)}</div>`;
      btn.disabled = true;
      btn.textContent = "🔒 Serviço Indisponível";
      return;
    }

    const linesHtml = order.formulaLines.map((l) => `<div class="order-summary-row"><span>${esc(l.label)}</span><strong>${esc(l.val)}</strong></div>`).join("");
    const timeStr = order.hours > 0 ? `${order.hours}h (${order.days}d)` : "Imediato";
    const goldColor = order.canAfford ? "var(--emerald-dark)" : "var(--wax-dark)";

    box.innerHTML = `
      <div class="order-summary-row"><span><strong>Serviço:</strong></span><strong>${esc(order.title)}</strong></div>
      <div class="order-summary-row"><span>Artesão</span><strong>${esc(order.npc.name)}</strong></div>
      ${linesHtml}
      <div class="order-summary-row"><span>Tempo</span><strong>⏱️ ${timeStr}</strong></div>
      <div class="order-summary-row order-total">
        <span>Total (Bolsa: ${fmtPo(totalGold)})</span>
        <span style="color:${goldColor};">${fmtPo(order.totalCostPo)}</span>
      </div>`;

    btn.disabled = !order.canAfford;
    btn.textContent = order.canAfford
      ? `${order.hasCourier ? "🏇 Enviar por Entregador para" : "🔨 Contratar"} ${order.npc.name} (${fmtPo(order.totalCostPo)})`
      : `💰 Faltam ${fmtPo(order.totalCostPo - totalGold)} na bolsa`;
  }

  function renderWorkshopLog() {
    const logEl = global.document.getElementById("workshop-log");
    if (!logEl) return;
    const entries = getCampaign().workshopLog || [];
    logEl.innerHTML = entries.length
      ? entries.map((e) => `<div class="log-entry log-hit"><small class="muted-note">[${esc(e.time)}]</small> ${e.text}</div>`).join("")
      : `<div class="muted-note">Nenhuma encomenda registrada ainda.</div>`;
  }

  function render(profOverride) {
    ensureTacticalCheckboxes();
    const prof = getActiveProfile(profOverride);
    renderNpcSection(prof);
    renderServicePanel(prof);
    renderOrderSummary(prof);
    renderWorkshopLog();
  }

  function bindStaticEvents() {
    const byId = (id) => global.document.getElementById(id);
    ensureTacticalCheckboxes();

    global.document.querySelectorAll("#service-tabs [data-service]").forEach((btn) => {
      btn.onclick = () => { ui.activeService = btn.dataset.service; playSfx("click"); renderServicePanel(getActiveProfile()); renderOrderSummary(getActiveProfile()); };
    });
    ["chk-player-supplied", "chk-helper", "chk-courier", "chk-haste"].forEach((id) => {
      const el = byId(id); if (el) el.onchange = () => renderOrderSummary(getActiveProfile());
    });

    if (byId("btn-execute-order")) byId("btn-execute-order").onclick = executeOrder;
    if (byId("btn-oficina-open-time")) byId("btn-oficina-open-time").onclick = () => { if (getShell()) getShell().openTimeModal(); };
    if (byId("btn-clear-workshop-log")) byId("btn-clear-workshop-log").onclick = () => { getCampaign().workshopLog = []; if (getStore()) getStore().save("oficina:clear-log"); renderWorkshopLog(); };
    if (byId("btn-gm-unlock")) byId("btn-gm-unlock").onclick = () => { if (getShell()) getShell().openGmPinModal(); };
    if (byId("btn-gm-lock")) byId("btn-gm-lock").onclick = () => { if (getShell()) getShell().openGmPinModal(); };

    if (byId("btn-gm-set-gold")) byId("btn-gm-set-gold").onclick = () => {
      const val = Math.max(0, parseInt(byId("gm-gold-input").value, 10) || 0);
      const prof = getActiveProfile();
      if (getEconomy()) getEconomy().setCurrency("po", val, prof);
      playSfx("coin"); if (getShell()) getShell().renderHeaderAndChrome(); render(prof);
    };
    if (byId("btn-gm-add-gold-1k")) byId("btn-gm-add-gold-1k").onclick = () => {
      const prof = getActiveProfile();
      if (getEconomy()) getEconomy().addMoney(1000, "po", { profile: prof, reason: "gm:add-1k" });
      playSfx("coin"); if (getShell()) getShell().renderHeaderAndChrome(); render(prof);
    };
    if (byId("btn-gm-toggle-mw")) byId("btn-gm-toggle-mw").onclick = () => {
      const prof = getActiveProfile(); const ctx = prof ? getTargetContext(prof) : null;
      if (!ctx || !ctx.state) return;
      ctx.state.isMasterwork = !ctx.state.isMasterwork; syncItemFromRelicState(ctx.invItem, ctx.state);
      if (getStore()) getStore().save("oficina:gm-mw"); render(prof);
    };
    if (byId("btn-gm-full-repair")) byId("btn-gm-full-repair").onclick = () => {
      const prof = getActiveProfile(); const ctx = prof ? getTargetContext(prof) : null;
      if (!ctx || !ctx.state) return;
      ctx.state.durabilityPenalty = 0; ctx.state.isHaste = false; syncItemFromRelicState(ctx.invItem, ctx.state);
      if (getStore()) getStore().save("oficina:gm-repair"); render(prof);
    };
    if (byId("btn-gm-new-npc")) byId("btn-gm-new-npc").onclick = () => {
      const camp = getCampaign(); const npcApi = getNpcApi(); if (!npcApi) return;
      const novo = npcApi.createCustomArtisan({ name: `Artesão #${camp.artisans.length + 1}`, title: "Forjador da Campanha" });
      camp.artisans.push(novo); ui.selectedNpcId = novo.id;
      if (getStore()) getStore().save("oficina:gm-new-npc"); render(getActiveProfile());
    };
    if (byId("btn-gm-export-npcs")) byId("btn-gm-export-npcs").onclick = () => {
      const blob = new Blob([JSON.stringify(getCampaign().artisans, null, 2)], { type: "application/json" });
      const url = global.URL.createObjectURL(blob); const a = global.document.createElement("a");
      a.href = url; a.download = "livro-alma-v71-npcs-artesaos.json"; a.click(); global.URL.revokeObjectURL(url);
    };
    if (byId("btn-gm-import-npcs") && byId("input-gm-import-npcs")) {
      byId("btn-gm-import-npcs").onclick = () => byId("input-gm-import-npcs").click();
      byId("input-gm-import-npcs").onchange = (e) => {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (!Array.isArray(parsed) || !parsed.length) throw new Error("Inválido.");
            getCampaign().artisans = parsed; ui.selectedNpcId = parsed[0].id;
            if (getStore()) getStore().save("oficina:gm-import-npcs"); render(getActiveProfile());
          } catch (err) { toast(`⚠️ Erro: ${esc(err.message)}`); }
        };
        reader.readAsText(file); e.target.value = "";
      };
    }

    const st = getStore();
    if (!storeListenersBound && st && typeof st.on === "function") {
      storeListenersBound = true;
      [
        "gm:changed", "economy:changed", "level:ascended", "material:unlocked",
        "qr:unlock-received", "time:changed", "workshop:orders-changed", "workshop:order-completed"
      ].forEach((evName) => {
        st.on(evName, () => {
          const sh = getShell();
          if (sh && sh.getActiveView && sh.getActiveView() === "view-oficina") render(getActiveProfile());
        });
      });
    }
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
    bindStaticEvents();
  }

  const API = { VERSION: "7.1.0", init, render, getWeaponBasePdeWithMods, getCurrentWeaponValuePo, checkModCompat, computeCurrentOrder };
  global.LIVRO_ALMA_OFICINA_UI = API;
  global.GRIMORIO_OFICINA = API;
})(window);
