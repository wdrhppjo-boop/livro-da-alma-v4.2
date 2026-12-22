/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 108: OFICINA DE ARTESÃOS NPC (v3.0)
   Arquivo: js/ui/oficina-npc-ui.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO / GRIMORIO_VISUAL_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/oficina/artesaos-npc.js (GRIMORIO_NPCS_MONSTROS)
     - data/oficina/focos-municoes.js (GRIMORIO_FOCOS_MUNICOES)
   Funcionalidades preservadas da Oficina NPC v3.0 (Fix B8):
     - 5 Moedas Oficiais (PC/PP/PE/PO/PL) + Troco Automático via Inventário
     - Consumo Estrito de Estoque (Matéria-Prima −50% / Orbe de Essência 1×)
     - 5 Serviços de Balcão:
         1. Materiais (Forjar / Fundir 2º–4º Material SS/SA / Elementium /
            restrições rígidas de Focos + desbloqueio Zero-Spoiler)
         2. 25 Modificações (PDE exato e compatibilidade por tipo)
         3. Encantamento (StarWood/StarStone/StarMetal + Orbe 1× vs Ouro 3×)
         4. Reparo, Óleo, Forja de Munição 2d4 (CSPRNG), Munições Comuns,
            Modificações de Munição e 11 Pólvoras
         5. 18 Ferramentas (somente Metais) & 10 Instrumentos Musicais (75 po,
            qualquer material) — sem Graus nem Títulos
     - Fila de Encomendas integrada ao Relógio + Editor de NPCs do Mestre
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;

  const ui = {
    selectedNpcId: "adrik",
    selectedItemId: null,
    activeService: "srv-forjar", // srv-forjar | srv-modificar | srv-encantar | srv-municao | srv-ferramentas

    // Serviço 1: Materiais
    matMode: "replace",          // replace | join
    matFamilyFilter: "ALL",
    matTierFilter: "ALL",
    matSearch: "",
    selectedMaterialId: "aco",
    selectedElementiumType: "Fogo",
    duploHalfPde: false,

    // Serviço 2: 25 Modificações
    modSearch: "",
    selectedModId: null,
    modExtraDmgType: "Perfurante",
    modSelectedMastery: "Crítico",
    modReplaceOldMastery: "",
    modRemovalChoice: "dice",    // dice | cost
    modToolName: "Pé de cabra",
    modBayonetId: "adaga",

    // Serviço 3: Encantamento
    selectedEnchantId: "comum",
    enchantName: "",
    enchantDesc: "",

    // Serviço 4: Reparo, Óleo, Forja de Munição, Munição Comum, Mod Munição & Pólvoras
    shopCategory: "repair",      // repair | oil | craft_ammo | ammo | ammomod | powder
    selectedShopItemId: "reparo_total",
    shopQty: 1,

    craftAmmoTypeId: "flecha",
    craftAmmoMatId: "ferro",
    craftAmmoModId: "comum",
    craftAmmoColossal: false,
    craftAmmoBatches: 1,

    // Serviço 5: Ferramentas (Metais) & Instrumentos Musicais (Qualquer Material)
    gearSubTab: "tools",         // tools | instruments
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

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS INTERNOS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getInvApi()   { return global.LIVRO_ALMA_INVENTARIO || null; }
  function getTimeApi()  { return global.LIVRO_ALMA_TIME || null; }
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

  function rollD20() {
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(20);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(20);
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / 20) * 20;
      let val = 0;
      do { cryptoObj.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return (val % 20) + 1;
    }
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
    if (!st) return { artisans: [], workshopLog: [], craftingOrders: [] };
    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : (st.state && st.state.campaign);
    if (!camp) return { artisans: [], workshopLog: [], craftingOrders: [] };
    if (!Array.isArray(camp.artisans) || !camp.artisans.length) {
      const npcApi = getNpcApi();
      camp.artisans = npcApi && typeof npcApi.getDefaultArtisansCopy === "function"
        ? npcApi.getDefaultArtisansCopy()
        : [];
    }
    if (!Array.isArray(camp.workshopLog)) camp.workshopLog = [];
    if (!Array.isArray(camp.craftingOrders)) camp.craftingOrders = [];
    return camp;
  }

  function getPlayerTotalGoldPo(prof) {
    const inv = getInvApi();
    if (inv && typeof inv.getTotalGoldPo === "function") return inv.getTotalGoldPo(prof);
    return 0;
  }

  function canPlayerAfford(costPo, prof) {
    const inv = getInvApi();
    if (inv && typeof inv.canAffordPo === "function") return inv.canAffordPo(costPo, prof);
    return getPlayerTotalGoldPo(prof) >= costPo;
  }

  function chargePlayer(costPo, prof) {
    const inv = getInvApi();
    if (inv && typeof inv.spendPo === "function") return inv.spendPo(costPo, prof);
    return { ok: false, reason: "Sistema econômico do Inventário indisponível." };
  }

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO DO EQUIPAMENTO ALVO NO INVENTÁRIO & SINCRONIA COM RELÍQUIAS
     -------------------------------------------------------------------------- */
  function getWorkableInventoryItems(prof) {
    if (!prof || !prof.inventory || !Array.isArray(prof.inventory.items)) return [];
    return prof.inventory.items.filter((it) => it && (Number(it.qty) || 0) > 0 && (
      it.weaponId || it.armorId || it.shieldId || it.focusId ||
      ["weapon", "armor", "shield", "focus"].includes(it.category)
    ));
  }

  function resolveCatalogDef(invItem) {
    if (!invItem) return null;
    const armApi = getArmas();
    const refId = invItem.weaponId || invItem.armorId || invItem.shieldId || invItem.focusId;
    let def = null;
    if (armApi && refId) {
      if (typeof armApi.resolveItem === "function") def = armApi.resolveItem(refId);
      else if (typeof armApi.getById === "function") def = armApi.getById(refId);
    }
    if (def) return def;

    const kind = invItem.armorId || invItem.category === "armor" ? "armor"
      : (invItem.shieldId || invItem.category === "shield" ? "shield"
        : (invItem.focusId || invItem.category === "focus" ? "focus" : "weapon"));
    return {
      id: refId || invItem.id,
      name: invItem.name,
      itemKind: kind,
      group: kind === "armor" ? "Armaduras" : (kind === "shield" ? "Escudos" : (kind === "focus" ? "Focos" : "Outras")),
      costPo: Number(invItem.valuePo) || 10,
      weightKg: Number(invItem.weightKg) || 1,
      defaultMaterial: (Array.isArray(invItem.materials) && invItem.materials[0]) || invItem.materialId || "ferro",
      armorCategory: invItem.armorCategory || "",
      properties: [],
      baseMastery: ""
    };
  }

  function getItemKind(item) {
    if (!item) return "weapon";
    if (item.itemKind) return item.itemKind;
    if (item.group === "Escudos") return "shield";
    if (item.group === "Armaduras") return "armor";
    if (item.group === "Focos") return "focus";
    return "weapon";
  }

  function getItemKindLabel(item) {
    const k = getItemKind(item);
    if (k === "shield") return "Escudo";
    if (k === "armor") return "Armadura";
    if (k === "focus") return "Foco de Conjuração";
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
      ui.selectedItemId = (activeRelicId && items.some((x) => x.id === activeRelicId))
        ? activeRelicId
        : items[0].id;
    }

    const invItem = items.find((x) => x.id === ui.selectedItemId) || items[0];
    const def = resolveCatalogDef(invItem);

    if (!prof.relics || typeof prof.relics !== "object") prof.relics = { activeItemId: invItem.id, byItemId: {}, vault: [] };
    if (!prof.relics.byItemId || typeof prof.relics.byItemId !== "object") prof.relics.byItemId = {};
    if (!prof.relics.byItemId[invItem.id]) {
      prof.relics.byItemId[invItem.id] = {
        itemInstanceId: invItem.id,
        customName: invItem.name,
        grau: Number(invItem.relicGrau) || 0,
        materials: Array.isArray(invItem.materials) && invItem.materials.length
          ? invItem.materials.slice()
          : [invItem.materialId || (def && def.defaultMaterial) || "ferro"],
        modifications: Array.isArray(invItem.modifications) ? invItem.modifications.slice() : [],
        enchantments: Array.isArray(invItem.enchantments) ? invItem.enchantments.slice() : [],
        isMasterwork: Boolean(invItem.isMasterwork),
        isHaste: Boolean(invItem.isHaste),
        durabilityPenalty: Number(invItem.durabilityPenalty) || 0
      };
    }

    const rec = prof.relics.byItemId[invItem.id];
    if (!Array.isArray(rec.materials) || !rec.materials.length) {
      rec.materials = [invItem.materialId || (def && def.defaultMaterial) || "ferro"];
    }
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

  function getNpcList() {
    return getCampaign().artisans;
  }

  function getSelectedNpc() {
    const list = getNpcList();
    const gm = isGmUnlocked();
    let npc = list.find((n) => n.id === ui.selectedNpcId);
    if (!npc || (!gm && !npc.enabled)) {
      npc = list.find((n) => n.enabled) || list[0] || null;
      if (npc) ui.selectedNpcId = npc.id;
    }
    return npc;
  }

  function getAllModsList() {
    const api = getModsApi();
    return (api && Array.isArray(api.LIST)) ? api.LIST : [];
  }

  function getModById(id) {
    return getAllModsList().find((m) => m.id === id) || null;
  }

  function getHeroLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    return 4;
  }

  function checkMaterialAllowedOnActiveItem(item, mat) {
    if (!item || !mat) return { ok: false, reason: "Equipamento ou material inválido." };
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

  /* --------------------------------------------------------------------------
     3. PDE, VALOR DE MERCADO & COMPATIBILIDADE DE MODIFICAÇÕES
     -------------------------------------------------------------------------- */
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
    const matIds = Array.isArray(rec && rec.materials) && rec.materials.length
      ? rec.materials
      : [(item && item.defaultMaterial) || "ferro"];
    const joined = matApi
      ? matApi.resolveJoinedMaterials(matIds, {
          heroLevel: heroLvl || 4,
          isMasterwork: Boolean(rec && rec.isMasterwork),
          isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item),
          hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1 };
    return Math.max(1, Math.round(getWeaponBasePdeWithMods(item, rec) * (joined.totalCostMult || 1)));
  }

  function checkModCompat(mod, item, rec) {
    if (!mod || !item) return { ok: false, reason: "Selecione um equipamento e uma modificação." };
    const applied = Array.isArray(rec && rec.modifications) ? rec.modifications : [];
    const alreadyHas = applied.some((x) => (x.id || x) === mod.id);
    if (alreadyHas && mod.id !== "compartimento_secreto") {
      return { ok: false, reason: "Esta modificação já está aplicada neste equipamento." };
    }

    const kind = getItemKind(item);
    if (kind === "focus") {
      const focApi = getFocAmmo();
      if (focApi && typeof focApi.checkModAllowedForFocus === "function") {
        return focApi.checkModAllowedForFocus(mod.id, applied);
      }
      return { ok: false, reason: "Modificação incompatível com Focos de Conjuração." };
    }
    if (kind === "armor") {
      if (!ARMOR_COMPATIBLE_MOD_IDS.includes(mod.id)) return { ok: false, reason: "Incompatível com Armaduras." };
      if (mod.id === "estrutura_ocultavel" && item.armorCategory === "Pesada") return { ok: false, reason: "Estrutura Ocultável não é compatível com Armaduras Pesadas." };
      if (mod.id === "desacoplamento" && !applied.some((x) => (x.id || x) === "amalgama")) return { ok: false, reason: "Exige Amálgama." };
      return { ok: true, reason: "" };
    }
    if (kind === "shield") {
      if (!SHIELD_COMPATIBLE_MOD_IDS.includes(mod.id)) return { ok: false, reason: "Modificação incompatível com Escudos." };
      if (mod.id === "estrutura_ocultavel" && (isHeavyCraftItem(item) || item.isTwoHanded)) return { ok: false, reason: "Incompatível com escudos Pesados ou de Duas Mãos." };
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
    const lbl = global.document.getElementById("lbl-player-supplied");
    if (!lbl) return;
    const inv = getInvApi();
    if (ui.activeService === "srv-encantar") {
      const cnt = inv ? inv.getOrbStockCount(ui.selectedEnchantId, prof) : 0;
      lbl.textContent = `🔮 Consumir Orbe de Essência do Inventário (1× base, sem ×3 • disp.: ${cnt})`;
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
     4. ORÇAMENTO EXATO DO SERVIÇO ATUAL (5 SERVIÇOS v3.0 + ESTOQUE ESTRITO)
     -------------------------------------------------------------------------- */
  function computeCurrentOrder(profOverride) {
    const prof = getActiveProfile(profOverride);
    const npc = getSelectedNpc();
    const ctx = prof ? getTargetContext(prof) : { invItem: null, def: null, state: null, items: [] };
    const item = ctx.def;
    const rec = ctx.state;
    const matApi = getMats();
    const rulesApi = getOficData();
    const npcApi = getNpcApi();
    const focApi = getFocAmmo();
    const origApi = getOrigApi();
    const inv = getInvApi();

    const supplied = Boolean(global.document.getElementById("chk-player-supplied")?.checked);
    const hasHelper = Boolean(global.document.getElementById("chk-helper")?.checked);
    const isHaste = Boolean(global.document.getElementById("chk-haste")?.checked);

    const baseResult = {
      valid: false,
      reason: "Selecione um serviço válido.",
      npc,
      prof,
      ctx,
      title: "Nenhum serviço selecionado",
      formulaLines: [],
      baseCostPo: 0,
      feePo: 0,
      totalCostPo: 0,
      hours: 0,
      days: 0,
      canAfford: true,
      supplied,
      hasHelper,
      isHaste,
      payload: null
    };

    if (!prof) { baseResult.reason = "Crie ou selecione um personagem no Capítulo 0."; return baseResult; }
    if (!npc || (!npc.enabled && !isGmUnlocked())) {
      baseResult.reason = "Nenhum Artesão NPC ativo disponível. Peça ao Mestre para liberar um artesão.";
      return baseResult;
    }

    const heroLvl = getHeroLevel(prof);
    const craftTable = rulesApi.CRAFT_TIME_TABLE || { D: 24, C: 24, B: 48, A: 96, S: 192 };

    const needsTarget = ui.activeService === "srv-forjar" ||
      ui.activeService === "srv-modificar" ||
      ui.activeService === "srv-encantar" ||
      (ui.activeService === "srv-municao" && ui.shopCategory === "repair");

    if (needsTarget && (!item || !rec)) {
      baseResult.reason = "Adicione pelo menos 1 Arma, Armadura, Escudo ou Foco no Inventário para usar este serviço.";
      return baseResult;
    }

    const currentMatIds = rec && Array.isArray(rec.materials) && rec.materials.length
      ? rec.materials
      : [(item && item.defaultMaterial) || "ferro"];
    const joinedNow = (matApi && item)
      ? matApi.resolveJoinedMaterials(currentMatIds, {
          heroLevel: heroLvl,
          isMasterwork: Boolean(rec && rec.isMasterwork),
          isHaste: Boolean(rec && rec.isHaste),
          hasLightProp: isLightCraftItem(item),
          hasHeavyProp: isHeavyCraftItem(item)
        })
      : { totalCostMult: 1, highestTier: "C", isLiving: false };

    const pdeWithMods = item ? getWeaponBasePdeWithMods(item, rec) : 10;
    const duploFactor = (item && isDuploItem(item) && ui.duploHalfPde) ? 0.5 : 1;
    const effPde = Math.max(1, Math.round(pdeWithMods * duploFactor));

    /* ---------- SERVIÇO 1: MATERIAIS ---------- */
    if (ui.activeService === "srv-forjar") {
      const mat = matApi && matApi.getById ? matApi.getById(ui.selectedMaterialId) : null;
      if (!mat) { baseResult.reason = "Selecione um material na lista acima."; return baseResult; }

      const itemRuleCheck = checkMaterialAllowedOnActiveItem(item, mat);
      if (!itemRuleCheck.ok) { baseResult.reason = itemRuleCheck.reason; return baseResult; }

      const npcCheck = npcApi.canNpcWorkMaterial(npc, mat);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }

      if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) {
        baseResult.reason = `Estoque estrito: você não possui 1× Matéria-Prima de ${mat.name} no Inventário! Desmarque a caixa ou cadastre o lote na aba 🎒 Inventário.`;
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

      let hours = craftTable[mat.tier] || 24;
      if (isLightCraftItem(item)) hours = Math.max(8, hours - 8);
      if (isHeavyCraftItem(item)) hours += 8;
      if (hasHelper) hours = Math.max(4, Math.ceil(hours / 2));
      if (isHaste) hours = Math.max(4, Math.ceil(hours / 2));

      const feePo = Math.round(rawMatCost * ((Number(npc.serviceFeePct) || 0) / 100));
      const totalCostPo = rawMatCost + feePo;

      const lines = [
        { label: "PDE considerado" + (duploFactor < 1 ? " (Duplo — ½)" : ""), val: fmtPo(effPde) },
        { label: `Multiplicador (${mat.name})`, val: `${mat.costMult}× PDE` }
      ];
      if (supplied) lines.push({ label: `🎒 Consome 1× ${mat.name} do Inventário`, val: "−50%" });
      if (feePo > 0) lines.push({ label: `Taxa de ${npc.name} (+${npc.serviceFeePct}%)`, val: fmtPo(feePo) });
      if (joinWarning) lines.push({ label: "Aviso de Junção", val: joinWarning });

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: ui.matMode === "join"
          ? `Fundir ${mat.name} (Material #${currentMatIds.length + 1})`
          : `Forjar ${getItemKindLabel(item)} em ${mat.name} (Tier ${mat.tier})`,
        formulaLines: lines,
        baseCostPo: rawMatCost,
        feePo,
        totalCostPo,
        hours,
        days: Number((hours / 8).toFixed(1)),
        canAfford: canPlayerAfford(totalCostPo, prof),
        payload: {
          type: "material",
          mode: ui.matMode,
          mat,
          consumeMatId: supplied ? mat.id : null,
          elementiumType: mat.id === "elementium" ? ui.selectedElementiumType : null
        }
      });
    }

    /* ---------- SERVIÇO 2: 25 MODIFICAÇÕES ---------- */
    if (ui.activeService === "srv-modificar") {
      const mod = getModById(ui.selectedModId);
      if (!mod) { baseResult.reason = "Selecione uma modificação compatível na lista acima."; return baseResult; }

      const npcCheck = npcApi.canNpcApplyMod(npc, mod.id);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }

      const compat = checkModCompat(mod, item, rec);
      if (!compat.ok) { baseResult.reason = compat.reason; return baseResult; }

      const primaryMatId = currentMatIds[0] || "ferro";
      if (supplied && mod.costPo > 0 && inv && !inv.hasMaterialStock(primaryMatId, 1, prof)) {
        const pm = matApi && matApi.getById ? matApi.getById(primaryMatId) : null;
        baseResult.reason = `Estoque estrito: falta 1× Matéria-Prima de ${pm ? pm.name : primaryMatId} no Inventário para o desconto de −50%.`;
        return baseResult;
      }

      const mult = Math.max(1, joinedNow.totalCostMult || 1);
      let modRaw = Math.round((Number(mod.costPo) || 0) * mult * duploFactor);
      if (supplied && modRaw > 0) modRaw = Math.ceil(modRaw * 0.5);

      let hours = mod.costPo === 0 ? 4 : Math.max(8, Math.round((craftTable[joinedNow.highestTier] || 24) * 0.35));
      if (hasHelper) hours = Math.max(2, Math.ceil(hours / 2));
      if (isHaste) hours = Math.max(2, Math.ceil(hours / 2));

      const feePo = Math.round(modRaw * ((Number(npc.serviceFeePct) || 0) / 100));
      const totalCostPo = modRaw + feePo;

      const lines = [
        { label: `Custo base (${mod.name})`, val: fmtPo(mod.costPo) },
        { label: "Multiplicador dos Materiais atuais", val: `${mult}×` }
      ];
      if (duploFactor < 1) lines.push({ label: "Propriedade Duplo (1 extremidade)", val: "×0,5" });
      if (supplied && modRaw > 0) lines.push({ label: "🎒 Consome 1× matéria-prima do Inventário", val: "−50%" });
      if (feePo > 0) lines.push({ label: `Taxa de ${npc.name} (+${npc.serviceFeePct}%)`, val: fmtPo(feePo) });

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: `Aplicar Modificação: ${mod.name}`,
        formulaLines: lines,
        baseCostPo: modRaw,
        feePo,
        totalCostPo,
        hours,
        days: Number((hours / 8).toFixed(1)),
        canAfford: canPlayerAfford(totalCostPo, prof),
        payload: { type: "modification", mod, consumeMatId: (supplied && modRaw > 0) ? primaryMatId : null }
      });
    }

    /* ---------- SERVIÇO 3: ENCANTAMENTO (ORBE ESTRITO 1× | OURO 3×) ---------- */
    if (ui.activeService === "srv-encantar") {
      const encList = rulesApi.ENCHANTMENT_RULES || [];
      const enc = encList.find((e) => e.id === ui.selectedEnchantId);
      if (!enc) { baseResult.reason = "Selecione uma raridade de encantamento."; return baseResult; }

      const npcCheck = npcApi.canNpcEnchant(npc, enc.id);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }

      if (Array.isArray(enc.reqMaterial) && enc.reqMaterial.length > 0) {
        if (!currentMatIds.some((mid) => enc.reqMaterial.includes(mid))) {
          baseResult.reason = `Encantamento ${enc.name} exige que o equipamento contenha: ${enc.reqLabel}.`;
          return baseResult;
        }
      }

      if (supplied && inv && !inv.hasOrbStock(enc.id, prof)) {
        baseResult.reason = `Estoque estrito: você não possui 1× Orbe de Essência (${enc.name}) no Inventário! Desmarque a caixa para pagar 3× só em moedas ou cadastre o Orbe na aba 🎒 Inventário.`;
        return baseResult;
      }

      const multGold = rulesApi.ENCHANT_GOLD_ONLY_MULTIPLIER || 3;
      const rawCost = supplied ? enc.costPo : (enc.costPo * multGold);
      let hours = enc.hours;
      if (hasHelper) hours = Math.max(8, Math.ceil(hours / 2));
      if (isHaste) hours = Math.max(8, Math.ceil(hours / 2));

      const feePo = Math.round(rawCost * ((Number(npc.serviceFeePct) || 0) / 100));
      const totalCostPo = rawCost + feePo;

      const lines = [
        { label: `Custo Base (${enc.name})`, val: fmtPo(enc.costPo) },
        { label: "Material exigido", val: enc.reqLabel },
        supplied
          ? { label: `🔮 Consome 1× Orbe de Essência (${enc.name})`, val: "1× (sem multiplicador)" }
          : { label: "💰 Somente Moedas (magias extras do NPC)", val: `×${multGold}` }
      ];
      if (feePo > 0) lines.push({ label: `Taxa de ${npc.name} (+${npc.serviceFeePct}%)`, val: fmtPo(feePo) });

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: `Ritual de Encantamento (${enc.name})`,
        formulaLines: lines,
        baseCostPo: rawCost,
        feePo,
        totalCostPo,
        hours,
        days: Number((hours / 8).toFixed(1)),
        canAfford: canPlayerAfford(totalCostPo, prof),
        payload: {
          type: "enchantment",
          enc,
          consumeOrbId: supplied ? enc.id : null,
          name: (ui.enchantName || "").trim() || `Encantamento ${enc.name}`,
          desc: (ui.enchantDesc || "").trim() || `Propriedade mágica de raridade ${enc.name} selada por ${npc.name}.`
        }
      });
    }

    /* ---------- SERVIÇO 4: REPARO, ÓLEO, MUNIÇÃO C/ MATERIAL, MUNIÇÃO & PÓLVORA ---------- */
    if (ui.activeService === "srv-municao") {
      const qty = Math.max(1, Math.min(50, parseInt(ui.shopQty, 10) || 1));

      if (ui.shopCategory === "repair") {
        if (!npc.canRepair) { baseResult.reason = `${npc.name} não realiza reparos estruturais.`; return baseResult; }
        const pen = Number(rec.durabilityPenalty) || 0;
        if (pen >= 0) { baseResult.reason = `${rec.customName || item.name} já está intacto (0 de desgaste).`; return baseResult; }
        if (joinedNow.isLiving && pen <= -5) {
          baseResult.reason = "Equipamento de Material Vivo quebrado! Precisa ser revivido com magia de ressurreição (0 po).";
          return baseResult;
        }
        const primaryMatId = currentMatIds[0] || "ferro";
        if (supplied && inv && !inv.hasMaterialStock(primaryMatId, 1, prof)) {
          baseResult.reason = "Estoque estrito: falta 1× Matéria-Prima do material do item no Inventário para o desconto de −50%.";
          return baseResult;
        }
        const fullValue = getCurrentWeaponValuePo(item, rec, heroLvl);
        const ratio = pen <= -5 ? 0.5 : Math.min(0.5, Math.abs(pen) * 0.1);
        let rawCost = Math.max(1, Math.round(fullValue * ratio));
        if (supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));
        const feePo = Math.round(rawCost * ((Number(npc.serviceFeePct) || 0) / 100));
        const totalCostPo = rawCost + feePo;
        const hours = pen <= -5 ? 16 : Math.abs(pen) * 2;

        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: pen <= -5 ? `Reconstruir ${getItemKindLabel(item)} Quebrado` : `Reparar Desgaste (${pen} → 0)`,
          formulaLines: [
            { label: "Valor de mercado do item", val: fmtPo(fullValue) },
            { label: pen <= -5 ? "Reconstrução (50%)" : `Reparo parcial (${Math.round(ratio * 100)}%)`, val: fmtPo(rawCost) }
          ],
          baseCostPo: rawCost,
          feePo,
          totalCostPo,
          hours,
          days: Number((hours / 8).toFixed(1)),
          canAfford: canPlayerAfford(totalCostPo, prof),
          payload: { type: "repair", consumeMatId: supplied ? primaryMatId : null }
        });
      }

      if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, usesPerBottle: 5 };
        const totalCostPo = oil.costPo * qty;
        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: `Comprar ${qty}× ${oil.name} (${qty * oil.usesPerBottle} usos)`,
          formulaLines: [
            { label: "Preço unitário (5 usos/frasco)", val: fmtPo(oil.costPo) },
            { label: "Quantidade", val: `${qty} frasco(s)` }
          ],
          baseCostPo: totalCostPo,
          feePo: 0,
          totalCostPo,
          hours: 0,
          days: 0,
          canAfford: canPlayerAfford(totalCostPo, prof),
          payload: { type: "oil", qty, usesAdded: qty * oil.usesPerBottle }
        });
      }

      if (ui.shopCategory === "craft_ammo") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não fabrica nem modifica munições.`; return baseResult; }
        if (!focApi || typeof focApi.calcAmmoMaterialOrder !== "function") {
          baseResult.reason = "Módulo data/oficina/focos-municoes.js não carregado.";
          return baseResult;
        }
        const mat = matApi.getById(ui.craftAmmoMatId);
        const npcMatCheck = npcApi.canNpcWorkMaterial(npc, mat);
        if (!npcMatCheck.ok) { baseResult.reason = npcMatCheck.reason; return baseResult; }
        if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) {
          baseResult.reason = `Estoque estrito: falta 1× Matéria-Prima de ${mat.name} no Inventário.`;
          return baseResult;
        }

        const calc = focApi.calcAmmoMaterialOrder({
          ammoTypeId: ui.craftAmmoTypeId,
          materialId: ui.craftAmmoMatId,
          ammoModId: ui.craftAmmoModId,
          batches: ui.craftAmmoBatches,
          isColossal: ui.craftAmmoColossal,
          supplied,
          hasHelper,
          isHaste,
          serviceFeePct: npc.serviceFeePct
        });

        const modTxt = calc.ammoMod && calc.ammoMod.id !== "comum" ? ` + ${calc.ammoMod.name}` : "";
        const colTxt = calc.isColossal ? " Colossal" : "";
        const lines = [
          { label: `Produção (${calc.batches} lote[s])`, val: `${calc.diceExpr} unidades (paga ${calc.paidUnits})` },
          { label: `Material (${calc.mat.name} • T${calc.mat.tier})`, val: `${fmtPo(calc.materialCostTotal)} (${fmtMod(calc.effectiveDmgBonus)} dano)` }
        ];
        if (calc.modCostTotal > 0) lines.push({ label: `Modificação Única (${calc.ammoMod.name})`, val: fmtPo(calc.modCostTotal) });
        if (calc.isColossal) lines.push({ label: "Colossal (+1 kg)", val: "×2 PDE base" });
        if (supplied) lines.push({ label: `🎒 Consome 1× ${mat.name}`, val: "−50% no material" });
        if (calc.feePo > 0) lines.push({ label: `Taxa de ${npc.name} (+${npc.serviceFeePct}%)`, val: fmtPo(calc.feePo) });

        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: `Forjar ${calc.diceExpr} ${calc.ammoType.name}${colTxt} de ${calc.mat.name}${modTxt}`,
          formulaLines: lines,
          baseCostPo: calc.materialCostTotal + calc.modCostTotal,
          feePo: calc.feePo,
          totalCostPo: calc.totalCostPo,
          hours: calc.hours,
          days: calc.days,
          canAfford: canPlayerAfford(calc.totalCostPo, prof),
          payload: { type: "craft_ammo", calc, consumeMatId: supplied ? mat.id : null }
        });
      }

      if (ui.shopCategory === "ammo") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não fabrica nem vende munições.`; return baseResult; }
        const db = rulesApi.AMMO_BASE_DB || [];
        const shopItem = db.find((a) => a.id === ui.selectedShopItemId) || db[0];
        const totalCostPo = Math.round(shopItem.costPo * qty * 100) / 100;
        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: `Comprar ${qty}× ${shopItem.name}`,
          formulaLines: [{ label: "Item", val: shopItem.name }, { label: "Preço unitário", val: fmtPo(shopItem.costPo) }],
          baseCostPo: totalCostPo,
          feePo: 0,
          totalCostPo,
          hours: 0,
          days: 0,
          canAfford: canPlayerAfford(totalCostPo, prof),
          payload: { type: "ammo", item: shopItem, qty }
        });
      }

      if (ui.shopCategory === "ammomod") {
        if (!npc.canSellAmmo) { baseResult.reason = `${npc.name} não realiza modificações em munições.`; return baseResult; }
        const list = (rulesApi.AMMO_MODS_DB || []).filter((a) => a.id !== "comum");
        const shopItem = list.find((a) => a.id === ui.selectedShopItemId) || list[0];
        const totalCostPo = shopItem.costPo * qty;
        const totalUnits = (shopItem.qtyPerCost || 1) * qty;
        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: `Encomendar ${totalUnits}× ${shopItem.name}`,
          formulaLines: [{ label: `Lote (${shopItem.qtyPerCost} unid.)`, val: fmtPo(shopItem.costPo) }, { label: "Total", val: `${totalUnits} unid.` }],
          baseCostPo: totalCostPo,
          feePo: 0,
          totalCostPo,
          hours: Math.max(1, qty),
          days: Number((Math.max(1, qty) / 8).toFixed(1)),
          canAfford: canPlayerAfford(totalCostPo, prof),
          payload: { type: "ammomod", item: shopItem, qty, totalUnits }
        });
      }

      if (ui.shopCategory === "powder") {
        if (!npc.canSellPowder) { baseResult.reason = `${npc.name} não trabalha com pólvoras.`; return baseResult; }
        const db = rulesApi.GUNPOWDER_DB || [];
        const shopItem = db.find((g) => g.id === ui.selectedShopItemId) || db[0];
        const totalCostPo = shopItem.costPo10 * qty;
        const totalCharges = qty * 10;
        return Object.assign({}, baseResult, {
          valid: true,
          reason: "",
          title: `Comprar ${totalCharges} cargas de ${shopItem.name}`,
          formulaLines: [{ label: "Lote (10 cargas)", val: fmtPo(shopItem.costPo10) }, { label: "Total", val: `${totalCharges} cargas` }],
          baseCostPo: totalCostPo,
          feePo: 0,
          totalCostPo,
          hours: 0,
          days: 0,
          canAfford: canPlayerAfford(totalCostPo, prof),
          payload: { type: "powder", item: shopItem, qty, totalCharges }
        });
      }
    }

    /* ---------- SERVIÇO 5: 18 FERRAMENTAS (METAIS) & 10 INSTRUMENTOS (QUALQUER) ---------- */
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
        baseResult.reason = `Ferramentas (${gear.name}) aceitam SOMENTE materiais da família Metal (${mat.name} é ${mat.family}).`;
        return baseResult;
      }

      const npcCheck = npcApi.canNpcWorkMaterial(npc, mat);
      if (!npcCheck.ok) { baseResult.reason = npcCheck.reason; return baseResult; }

      if (supplied && inv && !inv.hasMaterialStock(mat.id, 1, prof)) {
        baseResult.reason = `Estoque estrito: você não possui 1× Matéria-Prima de ${mat.name} no Inventário!`;
        return baseResult;
      }

      const gearBasePde = isTool ? (Number(gear.costPo) || 15) : 75;
      let rawCost = Math.max(1, Math.round(gearBasePde * mat.costMult));
      if (supplied) rawCost = Math.max(1, Math.ceil(rawCost * 0.5));

      let hours = craftTable[mat.tier] || 24;
      if (hasHelper) hours = Math.max(4, Math.ceil(hours / 2));
      if (isHaste) hours = Math.max(4, Math.ceil(hours / 2));

      const feePo = Math.round(rawCost * ((Number(npc.serviceFeePct) || 0) / 100));
      const totalCostPo = rawCost + feePo;

      const lines = [
        { label: `PDE Base (${gear.name})`, val: fmtPo(gearBasePde) },
        { label: `Material (${mat.name} • T${mat.tier} • ${fmtMod(mat.bonus)} em testes)`, val: `${mat.costMult}× PDE` }
      ];
      if (supplied) lines.push({ label: `🎒 Consome 1× ${mat.name} do Inventário`, val: "−50%" });
      if (feePo > 0) lines.push({ label: `Taxa de ${npc.name} (+${npc.serviceFeePct}%)`, val: fmtPo(feePo) });

      return Object.assign({}, baseResult, {
        valid: true,
        reason: "",
        title: `Forjar ${gear.name} em ${mat.name} (Tier ${mat.tier})`,
        formulaLines: lines,
        baseCostPo: rawCost,
        feePo,
        totalCostPo,
        hours,
        days: Number((hours / 8).toFixed(1)),
        canAfford: canPlayerAfford(totalCostPo, prof),
        payload: { type: "gear", isTool, gear, mat, consumeMatId: supplied ? mat.id : null }
      });
    }

    return baseResult;
  }

  /* --------------------------------------------------------------------------
     5. EXECUÇÃO DA ENCOMENDA (5 MOEDAS, ESTOQUE ESTRITO, RELÓGIO & INVENTÁRIO)
     -------------------------------------------------------------------------- */
  function executeOrder() {
    const order = computeCurrentOrder();
    if (!order.valid) { playSfx("jam"); toast(`⚠️ ${esc(order.reason)}`); return; }

    const prof = order.prof;
    if (!order.canAfford) {
      const diff = Math.max(0, order.totalCostPo - getPlayerTotalGoldPo(prof));
      playSfx("jam");
      toast(`💰 Saldo insuficiente! Faltam <strong>${fmtPo(diff)}</strong>. Clique em <strong>💰</strong> no topo para gerenciar suas 5 moedas.`);
      return;
    }

    const paid = chargePlayer(order.totalCostPo, prof);
    if (!paid.ok) { playSfx("jam"); toast(`⚠️ ${esc(paid.reason)}`); return; }

    const st = getStore();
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

    // Consumo estrito de estoque
    if (p.consumeMatId && inv) inv.consumeMaterialStock(p.consumeMatId, 1, prof);
    if (p.consumeOrbId && inv) inv.consumeOrbStock(p.consumeOrbId, prof);

    let receiptExtra = "";
    let sfxToPlay = "anvil";

    if (p.type === "material") {
      const d20 = rollD20();
      let chosenMatId = p.mat.id;
      if (d20 === 20 && p.mat.id === "samambaia_metamorfica") {
        chosenMatId = "samambaia_primordial";
        receiptExtra = " 🌟 <strong>20 NATURAL! DESPERTAR:</strong> Samambaia Primordial (+3)!";
        sfxToPlay = "crit";
      } else if (d20 === 20 && !order.isHaste) {
        rec.isMasterwork = true;
        receiptExtra = " ★ <strong>20 NATURAL! OBRA-PRIMA!</strong> (+1 no bônus, teto +3)";
        sfxToPlay = "crit";
      } else {
        receiptExtra = ` (Rolagem Obra-Prima: ${d20}/20)`;
      }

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
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") {
        matApi.unlockMaterialForProfile(chosenMatId, prof);
      }
      if (sfxToPlay === "anvil") sfxToPlay = getItemKind(itemDef) === "focus" ? "focus" : "anvil";
    } else if (p.type === "modification") {
      if (!Array.isArray(rec.modifications)) rec.modifications = [];
      const entry = { id: p.mod.id, name: p.mod.name };
      if (p.mod.id === "dano_extra") entry.dmgType = ui.modExtraDmgType;
      if (p.mod.id === "maestria_adicional") entry.mastery = ui.modSelectedMastery;
      if (p.mod.id === "maestria_reconfigurada") {
        entry.oldMastery = ui.modReplaceOldMastery || itemDef.baseMastery;
        entry.newMastery = ui.modSelectedMastery;
      }
      if (p.mod.id === "arma_gemea") entry.mastery = ui.modSelectedMastery;
      if (p.mod.id === "remocao_maestria") entry.choice = ui.modRemovalChoice;
      if (p.mod.id === "ferramenta_integrada") entry.tool = (ui.modToolName || "Ferramenta").trim();
      if (p.mod.id === "suporte_baioneta") entry.bayonetId = ui.modBayonetId;

      rec.modifications.push(entry);
      if (order.isHaste) rec.isHaste = true;
      syncItemFromRelicState(invItem, rec);
      sfxToPlay = "anvil";
    } else if (p.type === "enchantment") {
      if (!Array.isArray(rec.enchantments)) rec.enchantments = [];
      rec.enchantments.push({
        id: "enc_" + Date.now(),
        rarityId: p.enc.id,
        rarityName: p.enc.name,
        name: p.name,
        desc: p.desc,
        artisan: npc.name
      });
      syncItemFromRelicState(invItem, rec);
      sfxToPlay = "unlock";
    } else if (p.type === "repair") {
      rec.durabilityPenalty = 0;
      syncItemFromRelicState(invItem, rec);
      sfxToPlay = "anvil";
    } else if (p.type === "oil") {
      if (inv) {
        inv.addItem({
          name: "Óleo de Linhaça Fervido",
          category: "consumable",
          subType: "oil",
          qty: p.usesAdded,
          weightKg: 0.05,
          valuePo: 0.2,
          desc: "Protege item por 7 dias contra umidade/oxidação e anula o 1º teste de desgaste por crítico na semana."
        }, prof);
      }
      sfxToPlay = "coin";
    } else if (p.type === "craft_ammo") {
      const calc = p.calc;
      const rolled = getFocAmmo().rollAmmoBatchYield(calc.batches);
      if (inv) {
        inv.addItem({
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
          desc: `Forjada por ${npc.name} em ${calc.mat.name} (${fmtMod(calc.effectiveDmgBonus)} no dano).`
        }, prof);
      }
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") {
        matApi.unlockMaterialForProfile(calc.mat.id, prof);
      }
      receiptExtra = ` 🎲 Rolou <strong>${calc.diceExpr} = ${rolled.total} unidades</strong> [${rolled.rolls.join(", ")}] enviadas ao Inventário!`;
      sfxToPlay = "anvil";
    } else if (p.type === "ammo") {
      const units = p.qty * (p.item.qty || 1);
      if (inv) {
        inv.addItem({
          name: p.item.name.replace(/\s*\(.*?\)/, ""),
          category: "ammo",
          subType: "ammo_base",
          ammoTypeId: p.item.id,
          ammoModId: "comum",
          materialId: "ferro",
          qty: units,
          weightKg: 0.05,
          valuePo: p.item.costPo / Math.max(1, p.item.qty || 1),
          desc: p.item.note
        }, prof);
      }
      sfxToPlay = "coin";
    } else if (p.type === "ammomod") {
      if (inv) {
        inv.addItem({
          name: p.item.name,
          category: "ammo",
          subType: "ammo_mod",
          ammoTypeId: "flecha",
          ammoModId: p.item.id,
          materialId: "ferro",
          qty: p.totalUnits,
          weightKg: 0.05,
          valuePo: p.item.costPo / Math.max(1, p.item.qtyPerCost || 1),
          desc: p.item.summary
        }, prof);
      }
      sfxToPlay = "coin";
    } else if (p.type === "powder") {
      if (inv) {
        inv.addItem({
          name: p.item.name,
          category: "ammo",
          subType: "powder",
          powderId: p.item.id,
          qty: p.totalCharges,
          weightKg: 0.05,
          valuePo: p.item.costPo10 / 10,
          desc: p.item.summary
        }, prof);
      }
      sfxToPlay = "coin";
    } else if (p.type === "gear") {
      const d20 = rollD20();
      const isMw = d20 === 20 && !order.isHaste;
      const effBonus = Math.max(-5, Math.min(3, (p.mat.bonus || 0) + (isMw ? 1 : 0) - (order.isHaste ? 1 : 0)));
      const weightKg = Math.round((Number(p.gear.weightKg) || 1) * (p.mat.weightMult || 1) * 100) / 100;
      const finalName = `${p.gear.name} de ${p.mat.name}${isMw ? " ★" : ""}`;
      if (inv) {
        inv.addItem({
          name: finalName,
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
          desc: `${p.isTool ? "Ferramenta" : "Instrumento Musical"} (Tier ${p.mat.tier}${isMw ? " ★ Obra-Prima" : ""}) — Concede ${fmtMod(effBonus)} nos testes de ${p.isTool ? "ferramenta" : "Atuação/conjuração"} • Dureza ${p.mat.hardness}.`
        }, prof);
      }
      if (matApi && typeof matApi.unlockMaterialForProfile === "function") {
        matApi.unlockMaterialForProfile(p.mat.id, prof);
      }
      receiptExtra = isMw
        ? ` ★ <strong>20 NATURAL! OBRA-PRIMA!</strong> (${fmtMod(effBonus)} em testes) salva no Inventário!`
        : ` (${fmtMod(effBonus)} em testes • Obra-Prima: ${d20}/20) salva no Inventário!`;
      sfxToPlay = isMw ? "crit" : "anvil";
    }

    // Fila de Encomendas integrada ao Relógio ⏳ Tempo
    const targetName = (p.type === "gear")
      ? p.gear.name
      : (p.type === "craft_ammo" || p.type === "ammo" || p.type === "ammomod" || p.type === "powder" || p.type === "oil")
        ? "Inventário"
        : ((rec && rec.customName) || (itemDef && itemDef.name) || "Equipamento");

    if (order.hours > 0) {
      if (timeApi && typeof timeApi.addCraftingOrder === "function") {
        timeApi.addCraftingOrder({ title: order.title, npcName: npc.name, targetName, hours: order.hours });
      } else {
        const nowH = (timeApi && typeof timeApi.getTotalHours === "function") ? timeApi.getTotalHours() : 0;
        camp.craftingOrders.unshift({
          id: "ord_" + Date.now(),
          title: order.title,
          npcName: npc.name,
          targetName,
          hours: order.hours,
          readyAtTotalHours: nowH + order.hours,
          done: false
        });
      }
    }

    const timeTxt = order.hours > 0 ? ` • ⏱️ ${order.hours}h (${order.days}d)` : "";
    camp.workshopLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      text: `<strong>${esc(npc.name)}</strong> executou <strong>${esc(order.title)}</strong> (${esc(targetName)}) por <strong>${fmtPo(order.totalCostPo)}</strong>${timeTxt}.${receiptExtra}`
    });
    if (camp.workshopLog.length > 40) camp.workshopLog.pop();

    playSfx(sfxToPlay);
    if (st) {
      st.save("oficina:order");
      if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "oficina:order");
    }
    if (sh) sh.renderHeaderAndChrome();
    render(prof);
    toast(`🔨 Encomenda concluída por <strong>${esc(npc.name)}</strong>!`);
  }

  /* --------------------------------------------------------------------------
     6. RENDERIZAÇÃO: COLUNA ESQUERDA (NPCS, EDITOR DO MESTRE & FILA DE ENCOMENDAS)
     -------------------------------------------------------------------------- */
  function renderNpcSection(prof) {
    const gmUnlocked = isGmUnlocked();
    const list = getNpcList();
    const npc = getSelectedNpc();
    const audio = getAudio();

    const badge = global.document.getElementById("oficina-gm-badge");
    const btnUnlock = global.document.getElementById("btn-gm-unlock");
    const btnLock = global.document.getElementById("btn-gm-lock");
    const gmPanel = global.document.getElementById("gm-workshop-panel");

    if (badge) {
      badge.textContent = gmUnlocked ? "👑 Modo Mestre Ativo" : "🔒 Modo Jogador";
      badge.className = gmUnlocked ? "badge badge-gold" : "badge badge-ink";
    }
    if (btnUnlock) btnUnlock.classList.toggle("hidden", gmUnlocked);
    if (btnLock) btnLock.classList.toggle("hidden", !gmUnlocked);
    if (gmPanel) gmPanel.classList.toggle("hidden", !gmUnlocked);

    const npcGrid = global.document.getElementById("npc-list");
    if (npcGrid) {
      const visibleList = gmUnlocked ? list : list.filter((n) => n.enabled);
      if (!visibleList.length) {
        npcGrid.innerHTML = `<div class="muted-note" style="grid-column:1/-1;">Nenhum artesão liberado pelo Mestre no momento.</div>`;
      } else {
        npcGrid.innerHTML = visibleList.map((nItem) => `
          <button type="button" class="npc-tile ${npc && nItem.id === npc.id ? "active" : ""}" data-npc-id="${esc(nItem.id)}" style="${!nItem.enabled ? "opacity:0.65;" : ""}">
            <canvas class="pixel-canvas" id="npc-mini-${esc(nItem.id)}" width="64" height="64" style="width:46px;height:46px;border-radius:6px;"></canvas>
            <div class="shelf-name">${esc(nItem.name)}</div>
            <div class="shelf-sub">${esc((nItem.families || []).join("/"))}</div>
            ${!nItem.enabled ? `<span class="badge badge-wax">Oculto</span>` : ""}
          </button>`).join("");

        visibleList.forEach((nItem) => {
          const cv = global.document.getElementById(`npc-mini-${nItem.id}`);
          if (cv && audio && typeof audio.drawArtisan64 === "function") audio.drawArtisan64(cv, nItem.spriteKey || nItem.sprite);
        });

        npcGrid.querySelectorAll("[data-npc-id]").forEach((btn) => {
          btn.onclick = () => { ui.selectedNpcId = btn.dataset.npcId; playSfx("click"); render(prof); };
        });
      }
    }

    if (npc) {
      const cv = global.document.getElementById("npc-canvas");
      if (cv && audio && typeof audio.drawArtisan64 === "function") audio.drawArtisan64(cv, npc.spriteKey || npc.sprite);
      const nName = global.document.getElementById("npc-name");
      const nRole = global.document.getElementById("npc-role");
      const nQuote = global.document.getElementById("npc-quote");
      if (nName) nName.textContent = npc.name;
      if (nRole) nRole.textContent = `${npc.title} (${npc.race})${npc.serviceFeePct ? ` • Taxa +${npc.serviceFeePct}%` : " • Sem taxa extra"}`;
      if (nQuote) nQuote.textContent = npc.quote || "";

      const tiersEl = global.document.getElementById("npc-tiers");
      if (tiersEl) tiersEl.innerHTML = (npc.maxTiers || []).map((t) => `<span class="tier-ribbon tier-${esc(t)}">Tier ${esc(t)}</span>`).join("");

      const capEl = global.document.getElementById("npc-capabilities");
      if (capEl) {
        const caps = [];
        (npc.families || []).forEach((f) => caps.push(`<span class="tag-chip">⛏️ ${esc(f)}</span>`));
        if (npc.canModify) caps.push(`<span class="tag-chip">⚙️ 25 Modificações</span>`);
        if (npc.canEnchant) caps.push(`<span class="tag-chip">✨ Encantar (até ${esc((npc.maxEnchantRarity || "").replace("_", " "))})</span>`);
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

    renderOrdersQueue();
  }

  function renderGmNpcEditor(npc, prof) {
    const box = global.document.getElementById("gm-npc-editor");
    if (!box) return;
    if (!npc) { box.innerHTML = `<p class="muted-note">Selecione ou crie um NPC acima.</p>`; return; }

    const families = ["Metal", "Vegetal", "Geológico", "Orgânico"];
    const tiers = ["D", "C", "B", "A", "S"];
    const sprites = [
      { id: "adrik",  label: "Anão Ferreiro (Adrik)" },
      { id: "brenna", label: "Elfa Carpinteira (Brenna)" },
      { id: "alton",  label: "Halfling Geólogo (Alton)" },
      { id: "aella",  label: "Humana Orgânica (Aella)" },
      { id: "taurog", label: "Minotauro Mestre (Taurog)" }
    ];

    box.innerHTML = `
      <div class="field-pair">
        <label for="ed-npc-name">Nome do NPC<input type="text" id="ed-npc-name" name="gmNpcName" value="${esc(npc.name)}"></label>
        <label for="ed-npc-title">Título / Especialidade<input type="text" id="ed-npc-title" name="gmNpcTitle" value="${esc(npc.title)}"></label>
      </div>
      <div class="field-pair" style="margin-top:0.35rem;">
        <label for="ed-npc-sprite">Retrato 64×64
          <select id="ed-npc-sprite" name="gmNpcSprite">${sprites.map((s) => `<option value="${s.id}" ${(npc.spriteKey || npc.sprite) === s.id ? "selected" : ""}>${s.label}</option>`).join("")}</select>
        </label>
        <label for="ed-npc-fee">Taxa de Serviço (%)<input type="number" id="ed-npc-fee" name="gmNpcFee" min="0" max="100" step="5" value="${Number(npc.serviceFeePct) || 0}"></label>
      </div>
      <div class="tactical-checks" style="margin-top:0.4rem;">
        <label class="check-pill" for="ed-npc-enabled"><input type="checkbox" id="ed-npc-enabled" name="gmNpcEnabled" ${npc.enabled ? "checked" : ""}><span>Visível aos Jogadores</span></label>
        <label class="check-pill" for="ed-npc-mod"><input type="checkbox" id="ed-npc-mod" name="gmNpcMod" ${npc.canModify ? "checked" : ""}><span>Modificações</span></label>
        <label class="check-pill" for="ed-npc-rep"><input type="checkbox" id="ed-npc-rep" name="gmNpcRep" ${npc.canRepair ? "checked" : ""}><span>Reparos</span></label>
        <label class="check-pill" for="ed-npc-ammo"><input type="checkbox" id="ed-npc-ammo" name="gmNpcAmmo" ${npc.canSellAmmo ? "checked" : ""}><span>Munições</span></label>
        <label class="check-pill" for="ed-npc-powder"><input type="checkbox" id="ed-npc-powder" name="gmNpcPowder" ${npc.canSellPowder ? "checked" : ""}><span>Pólvoras</span></label>
      </div>
      <div style="margin-top:0.4rem;">
        <div class="mini-label">Famílias de Materiais Dominadas</div>
        <div class="tactical-checks" style="margin-top:0.2rem;">
          ${families.map((f) => `<label class="check-pill" for="ed-fam-${f}"><input type="checkbox" id="ed-fam-${f}" name="gmNpcFam_${f}" class="ed-npc-fam" value="${f}" ${(npc.families || []).includes(f) ? "checked" : ""}><span>${f}</span></label>`).join("")}
        </div>
      </div>
      <div style="margin-top:0.4rem;">
        <div class="mini-label">Tiers Dominados</div>
        <div class="tactical-checks" style="margin-top:0.2rem;">
          ${tiers.map((t) => `<label class="check-pill" for="ed-tier-${t}"><input type="checkbox" id="ed-tier-${t}" name="gmNpcTier_${t}" class="ed-npc-tier" value="${t}" ${(npc.maxTiers || []).includes(t) ? "checked" : ""}><span>Tier ${t}</span></label>`).join("")}
        </div>
      </div>
      <div class="field-pair" style="margin-top:0.45rem;">
        <label for="ed-npc-enchant">Encantamento Máximo
          <select id="ed-npc-enchant" name="gmNpcEnchant">
            <option value="none" ${!npc.canEnchant ? "selected" : ""}>Não encanta</option>
            <option value="comum" ${npc.canEnchant && npc.maxEnchantRarity === "comum" ? "selected" : ""}>Até Comum</option>
            <option value="incomum" ${npc.canEnchant && npc.maxEnchantRarity === "incomum" ? "selected" : ""}>Até Incomum</option>
            <option value="raro" ${npc.canEnchant && npc.maxEnchantRarity === "raro" ? "selected" : ""}>Até Raro</option>
            <option value="muito_raro" ${npc.canEnchant && npc.maxEnchantRarity === "muito_raro" ? "selected" : ""}>Até Muito Raro</option>
            <option value="lendario" ${npc.canEnchant && npc.maxEnchantRarity === "lendario" ? "selected" : ""}>Até Lendário</option>
          </select>
        </label>
        <div class="inline-controls" style="align-items:flex-end;">
          <button type="button" id="btn-ed-save-npc" class="btn btn-emerald btn-sm">💾 Salvar NPC</button>
          <button type="button" id="btn-ed-del-npc" class="btn btn-wax btn-sm" title="Remover este NPC">🗑️</button>
        </div>
      </div>`;

    box.querySelector("#btn-ed-save-npc").onclick = () => {
      npc.name = box.querySelector("#ed-npc-name").value.trim() || npc.name;
      npc.title = box.querySelector("#ed-npc-title").value.trim() || npc.title;
      npc.spriteKey = box.querySelector("#ed-npc-sprite").value;
      npc.sprite = npc.spriteKey;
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
      npc.canEnchant = encVal !== "none";
      npc.maxEnchantRarity = encVal === "none" ? null : encVal;

      playSfx("click");
      if (getStore()) getStore().save("oficina:gm-npc-save");
      render(prof);
      toast(`👑 Artesão <strong>${esc(npc.name)}</strong> atualizado!`);
    };

    box.querySelector("#btn-ed-del-npc").onclick = () => {
      const camp = getCampaign();
      if (camp.artisans.length <= 1) { toast("⚠️ Mantenha pelo menos 1 artesão na guilda."); return; }
      camp.artisans = camp.artisans.filter((x) => x.id !== npc.id);
      ui.selectedNpcId = camp.artisans[0].id;
      if (getStore()) getStore().save("oficina:gm-npc-del");
      render(prof);
      toast("🗑️ Artesão removido.");
    };
  }

  function renderOrdersQueue() {
    const el = global.document.getElementById("oficina-orders-list");
    if (!el) return;
    const timeApi = getTimeApi();
    const camp = getCampaign();
    const nowH = (timeApi && typeof timeApi.getTotalHours === "function") ? timeApi.getTotalHours() : 0;
    const orders = (timeApi && typeof timeApi.getCraftingOrders === "function")
      ? timeApi.getCraftingOrders()
      : (camp.craftingOrders || []);

    if (!orders.length) {
      el.innerHTML = `<div class="muted-note">Nenhuma encomenda pendente no momento.</div>`;
      return;
    }

    el.innerHTML = orders.slice(0, 8).map((o) => {
      const rem = o.readyAtTotalHours != null ? Math.max(0, Math.round(o.readyAtTotalHours - nowH)) : (Number(o.remainingHours) || 0);
      const ready = o.done || rem <= 0;
      return `
        <div class="vault-item">
          <div>
            <strong>${ready ? "✅" : "⏳"} ${esc(o.title)}</strong>
            <div class="muted-note">${esc(o.npcName || "Artesão")} • ${esc(o.targetName || "")}</div>
          </div>
          <span class="badge ${ready ? "badge-emerald" : "badge-gold"}">${ready ? "Pronto!" : `${rem}h`}</span>
        </div>`;
    }).join("");
  }

  /* --------------------------------------------------------------------------
     7. RENDERIZAÇÃO: COLUNA DIREITA (SELETOR DE ALVO, 5 SERVIÇOS & ORÇAMENTO)
     -------------------------------------------------------------------------- */
  function renderTargetSelector(prof, ctx) {
    const sel = global.document.getElementById("oficina-target-item-sel");
    const badge = global.document.getElementById("oficina-active-weapon");

    if (sel) {
      if (!ctx.items.length) {
        sel.innerHTML = `<option value="">— Nenhum equipamento no Inventário —</option>`;
        sel.disabled = true;
      } else {
        sel.disabled = false;
        sel.innerHTML = ctx.items.map((it) => `
          <option value="${esc(it.id)}" ${ctx.invItem && it.id === ctx.invItem.id ? "selected" : ""}>
            ${it.equipped ? "⚔️ " : ""}${esc(it.name)}
          </option>`).join("");
        sel.onchange = () => {
          ui.selectedItemId = sel.value;
          playSfx("click");
          render(prof);
        };
      }
    }

    if (badge) {
      if (ctx.def && ctx.state) {
        badge.textContent = `${ctx.state.customName || ctx.def.name} (${getItemKindLabel(ctx.def)} • PDE ${getWeaponBasePdeWithMods(ctx.def, ctx.state)} po)`;
      } else {
        badge.textContent = "Sem equipamento selecionado";
      }
    }
  }

  function renderServicePanel(prof) {
    const panel = global.document.getElementById("service-panel");
    if (!panel) return;

    const npc = getSelectedNpc();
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
    const audio = getAudio();

    global.document.querySelectorAll("#service-tabs [data-service]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.service === ui.activeService);
    });
    syncOrderCheckboxLabels(prof);

    /* ================= SERVIÇO 1: MATERIAIS ================= */
    if (ui.activeService === "srv-forjar") {
      if (!item || !rec) {
        panel.innerHTML = `<div class="lock-notice">Adicione uma Arma, Armadura, Escudo ou Foco no Inventário para forjar materiais.</div>`;
        return;
      }
      const curIds = rec.materials && rec.materials.length ? rec.materials : [item.defaultMaterial || "ferro"];
      const q = ui.matSearch.trim().toLowerCase();
      const filtered = matApi.LIST.filter((m) => {
        if (ui.matFamilyFilter !== "ALL" && m.family !== ui.matFamilyFilter) return false;
        if (ui.matTierFilter !== "ALL" && m.tier !== ui.matTierFilter) return false;
        if (q && !`${m.name} ${m.shortDesc} ${m.family}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const selectedMat = matApi.getById(ui.selectedMaterialId);
      const hasRestriction = Array.isArray(item.allowedMaterialFamilies) && item.allowedMaterialFamilies.length < 4;

      panel.innerHTML = `
        ${hasRestriction ? `<div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.4rem;">🔮 <strong>Restrição de ${esc(item.name)}:</strong> ${esc(item.materialRuleLabel || item.allowedMaterialFamilies.join(", "))}.</div>` : ""}
        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="segmented">
            <button type="button" class="seg-btn ${ui.matMode === "replace" ? "active" : ""}" id="btn-mat-mode-replace">🔄 Forjar Novo Material</button>
            <button type="button" class="seg-btn ${ui.matMode === "join" ? "active" : ""}" id="btn-mat-mode-join">🔗 Fundir +1 Material (SS/SA)</button>
          </div>
          ${isDuploItem(item) ? `<label class="check-pill" for="chk-duplo-half"><input type="checkbox" id="chk-duplo-half" name="oficinaDuploHalf" ${ui.duploHalfPde ? "checked" : ""}><span>Duplo (½ PDE)</span></label>` : ""}
        </div>

        <div class="shelf-controls-row" style="margin-top:0.4rem;">
          <input type="text" id="mat-search-inp" name="oficinaMatSearch" placeholder="🔍 Filtrar 68 materiais..." value="${esc(ui.matSearch)}">
          <select id="mat-fam-sel" name="oficinaMatFamily" aria-label="Filtrar família">
            <option value="ALL" ${ui.matFamilyFilter === "ALL" ? "selected" : ""}>Todas Famílias (68)</option>
            <option value="Metal" ${ui.matFamilyFilter === "Metal" ? "selected" : ""}>⛏️ Metais (18)</option>
            <option value="Vegetal" ${ui.matFamilyFilter === "Vegetal" ? "selected" : ""}>🌿 Vegetais (15)</option>
            <option value="Geológico" ${ui.matFamilyFilter === "Geológico" ? "selected" : ""}>🪨 Geológicos (22)</option>
            <option value="Orgânico" ${ui.matFamilyFilter === "Orgânico" ? "selected" : ""}>🦴 Orgânicos (13)</option>
          </select>
          <select id="mat-tier-sel" name="oficinaMatTier" aria-label="Filtrar tier">
            <option value="ALL" ${ui.matTierFilter === "ALL" ? "selected" : ""}>Todos Tiers</option>
            ${["D", "C", "B", "A", "S"].map((t) => `<option value="${t}" ${ui.matTierFilter === t ? "selected" : ""}>Tier ${t}</option>`).join("")}
          </select>
          <span class="badge badge-ink">${filtered.length}</span>
        </div>

        ${selectedMat && selectedMat.id === "elementium" ? `
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            <span class="mini-label">Espírito Elemental (Elementium):</span>
            ${["Fogo", "Frio", "Elétrico", "Ácido"].map((el) => `<button type="button" class="btn btn-sm ${ui.selectedElementiumType === el ? "btn-wax" : "btn-ink"}" data-el-choice="${el}">${el}</button>`).join("")}
          </div>` : ""}

        <div class="service-item-list" style="margin-top:0.45rem;">
          ${filtered.map((m) => {
            const itemOk = checkMaterialAllowedOnActiveItem(item, m);
            const npcOk = npc ? npcApi.canNpcWorkMaterial(npc, m) : { ok: false, reason: "Sem NPC" };
            const joinOk = ui.matMode === "join" ? matApi.validateMaterialJoin(curIds, m.id) : { ok: true };
            const locked = !itemOk.ok || !npcOk.ok || !joinOk.ok;
            const lockTitle = !itemOk.ok ? itemOk.reason : (!npcOk.ok ? npcOk.reason : (!joinOk.ok ? joinOk.reason : m.description));
            const lockTag = !itemOk.ok ? "🔒 Restrito" : (!npcOk.ok ? "🔒 NPC" : (!joinOk.ok ? "🔒 SS/SA" : ""));
            const stock = inv ? inv.getMaterialStockCount(m.id, prof) : 0;
            return `
              <button type="button" class="service-card ${ui.selectedMaterialId === m.id ? "selected" : ""} ${locked ? "locked" : ""}" data-mat-id="${esc(m.id)}" title="${esc(lockTitle)}">
                <div class="service-card-head">
                  <strong><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${m.palette.base};border:1px solid #24180e;margin-right:4px;"></span>${esc(m.name)}</strong>
                  <span class="tier-ribbon tier-${m.tier}">T${m.tier} ${fmtMod(m.bonus)}</span>
                </div>
                <p style="font-size:0.76rem;">${esc(getMaterialSummaryForItem(m, item))}</p>
                <div class="inline-controls wrap" style="font-size:0.72rem;">
                  <span>${m.costMult}× PDE</span>
                  ${stock > 0 ? `<span style="color:var(--emerald-dark);">🎒 ${stock}×</span>` : ""}
                  ${curIds.includes(m.id) ? `<span style="color:var(--emerald);">✔ No item</span>` : ""}
                  ${locked ? `<span style="color:var(--wax);">${lockTag}</span>` : ""}
                </div>
              </button>`;
          }).join("")}
        </div>`;

      panel.querySelector("#btn-mat-mode-replace").onclick = () => { ui.matMode = "replace"; renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#btn-mat-mode-join").onclick = () => { ui.matMode = "join"; renderServicePanel(prof); renderOrderSummary(prof); };
      const dupChk = panel.querySelector("#chk-duplo-half");
      if (dupChk) dupChk.onchange = (e) => { ui.duploHalfPde = e.target.checked; renderOrderSummary(prof); };
      panel.querySelector("#mat-search-inp").oninput = (e) => { ui.matSearch = e.target.value; renderServicePanel(prof); };
      panel.querySelector("#mat-fam-sel").onchange = (e) => { ui.matFamilyFilter = e.target.value; renderServicePanel(prof); };
      panel.querySelector("#mat-tier-sel").onchange = (e) => { ui.matTierFilter = e.target.value; renderServicePanel(prof); };
      panel.querySelectorAll("[data-el-choice]").forEach((b) => { b.onclick = () => { ui.selectedElementiumType = b.dataset.elChoice; renderServicePanel(prof); }; });
      panel.querySelectorAll("[data-mat-id]").forEach((card) => {
        card.onclick = () => { ui.selectedMaterialId = card.dataset.matId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      });
      return;
    }

    /* ================= SERVIÇO 2: 25 MODIFICAÇÕES ================= */
    if (ui.activeService === "srv-modificar") {
      if (!item || !rec) {
        panel.innerHTML = `<div class="lock-notice">Adicione um equipamento no Inventário para aplicar modificações estruturais.</div>`;
        return;
      }
      const mods = getAllModsList();
      const q = ui.modSearch.trim().toLowerCase();
      const filtered = mods.filter((m) => !q || `${m.name} ${m.effect} ${m.compatLabel}`.toLowerCase().includes(q));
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
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><span class="mini-label">Tipo de Dano:</span>${["Cortante", "Perfurante", "Concussão"].map((t) => `<button type="button" class="btn btn-sm ${ui.modExtraDmgType === t ? "btn-wax" : "btn-ink"}" data-mod-dmg="${t}">${t}</button>`).join("")}</div>`;
        } else if (selMod.id === "maestria_adicional" || selMod.id === "maestria_reconfigurada" || selMod.id === "arma_gemea") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-mod-mastery" class="inline-field">Nova Maestria:<select id="sel-mod-mastery" name="oficinaModMastery">${allMasteries.map((m) => `<option value="${esc(m)}" ${ui.modSelectedMastery === m ? "selected" : ""}>${esc(m)}</option>`).join("")}</select></label></div>`;
        } else if (selMod.id === "remocao_maestria") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><span class="mini-label">Benefício:</span><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "dice" ? "btn-wax" : "btn-ink"}" data-rem-choice="dice">🎲 +1 Passo Dado</button><button type="button" class="btn btn-sm ${ui.modRemovalChoice === "cost" ? "btn-wax" : "btn-ink"}" data-rem-choice="cost">💰 −30 po PDE</button></div>`;
        } else if (selMod.id === "ferramenta_integrada") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="inp-mod-tool" class="inline-field">Ferramenta:<input type="text" id="inp-mod-tool" name="oficinaModTool" value="${esc(ui.modToolName)}"></label></div>`;
        } else if (selMod.id === "suporte_baioneta") {
          extraConfigHtml = `<div class="inline-controls wrap" style="margin-top:0.35rem;"><label for="sel-mod-bayonet" class="inline-field">Arma Sutil:<select id="sel-mod-bayonet" name="oficinaModBayonet">${subtleWeapons.map((sw) => `<option value="${esc(sw.id)}" ${ui.modBayonetId === sw.id ? "selected" : ""}>${esc(sw.name)} (${sw.damageDie || "1d4"})</option>`).join("")}</select></label></div>`;
        }
      }

      const kindNote = kind === "focus" ? "Compatibilidade ativa para <strong>Focos de Conjuração</strong>."
        : kind === "armor" ? "Compatibilidade ativa para <strong>Armaduras</strong>."
        : kind === "shield" ? "Compatibilidade ativa para <strong>Escudos</strong>." : "";

      panel.innerHTML = `
        ${kindNote ? `<div class="muted-note" style="margin-bottom:0.25rem;">ℹ️ ${kindNote}</div>` : ""}
        <input type="text" id="mod-search-inp" name="oficinaModSearch" placeholder="🔍 Filtrar as 25 modificações..." value="${esc(ui.modSearch)}" style="width:100%;">
        ${extraConfigHtml}
        <div class="service-item-list" style="margin-top:0.45rem;">
          ${filtered.map((m) => {
            const npcOk = npc ? npcApi.canNpcApplyMod(npc, m.id) : { ok: false, reason: "Sem NPC" };
            const compat = checkModCompat(m, item, rec);
            const locked = !npcOk.ok || !compat.ok;
            return `
              <button type="button" class="service-card ${ui.selectedModId === m.id ? "selected" : ""} ${locked ? "locked" : ""}" data-mod-id="${esc(m.id)}" title="${esc(!npcOk.ok ? npcOk.reason : (!compat.ok ? compat.reason : m.description))}">
                <div class="service-card-head"><strong>${esc(m.name)}</strong><span class="badge badge-gold">${m.costPo > 0 ? `+${m.costPo} po` : "Grátis"}</span></div>
                <p style="font-size:0.76rem;">${esc(m.effect)}</p>
                <div class="inline-controls wrap" style="font-size:0.71rem;">
                  <span>${esc(m.compatLabel || "")}</span>
                  ${appliedIds.includes(m.id) ? `<span style="color:var(--emerald);">✔ Aplicada</span>` : ""}
                  ${locked && !appliedIds.includes(m.id) ? `<span style="color:var(--wax);">🔒 ${!npcOk.ok ? "NPC" : "Incompat."}</span>` : ""}
                </div>
              </button>`;
          }).join("")}
        </div>`;

      panel.querySelector("#mod-search-inp").oninput = (e) => { ui.modSearch = e.target.value; renderServicePanel(prof); };
      panel.querySelectorAll("[data-mod-dmg]").forEach((b) => { b.onclick = () => { ui.modExtraDmgType = b.dataset.modDmg; renderServicePanel(prof); }; });
      panel.querySelectorAll("[data-rem-choice]").forEach((b) => { b.onclick = () => { ui.modRemovalChoice = b.dataset.remChoice; renderServicePanel(prof); renderOrderSummary(prof); }; });
      const mSel = panel.querySelector("#sel-mod-mastery"); if (mSel) mSel.onchange = (e) => { ui.modSelectedMastery = e.target.value; };
      const tInp = panel.querySelector("#inp-mod-tool"); if (tInp) tInp.oninput = (e) => { ui.modToolName = e.target.value; };
      const bSel = panel.querySelector("#sel-mod-bayonet"); if (bSel) bSel.onchange = (e) => { ui.modBayonetId = e.target.value; };
      panel.querySelectorAll("[data-mod-id]").forEach((card) => {
        card.onclick = () => { ui.selectedModId = card.dataset.modId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      });
      return;
    }

    /* ================= SERVIÇO 3: ENCANTAMENTO ================= */
    if (ui.activeService === "srv-encantar") {
      if (!item || !rec) {
        panel.innerHTML = `<div class="lock-notice">Adicione um equipamento no Inventário para realizar rituais de encantamento.</div>`;
        return;
      }
      const curIds = rec.materials && rec.materials.length ? rec.materials : [item.defaultMaterial || "ferro"];
      const rules = rulesApi.ENCHANTMENT_RULES || [];
      const currentEnchs = Array.isArray(rec.enchantments) ? rec.enchantments : [];

      panel.innerHTML = `
        <p class="muted-note" style="margin-bottom:0.4rem;">Raro exige <strong>StarWood</strong>, Muito Raro exige <strong>StarStone</strong> e Lendário exige <strong>StarMetal</strong>. <strong>Somente Moedas</strong> custa <strong>3×</strong>; marcar <strong>Consumir Orbe de Essência</strong> consome 1 Orbe do Inventário e cobra apenas <strong>1×</strong>.</p>
        <div class="service-item-list">
          ${rules.map((e) => {
            const npcOk = npc ? npcApi.canNpcEnchant(npc, e.id) : { ok: false };
            const matOk = !e.reqMaterial || curIds.some((mid) => e.reqMaterial.includes(mid));
            const locked = !npcOk.ok || !matOk;
            const orbCnt = inv ? inv.getOrbStockCount(e.id, prof) : 0;
            return `
              <button type="button" class="service-card ${ui.selectedEnchantId === e.id ? "selected" : ""} ${locked ? "locked" : ""}" data-enc-id="${esc(e.id)}">
                <div class="service-card-head"><strong>✨ ${esc(e.name)}</strong><span class="badge badge-arcane">${fmtPo(e.costPo)} (1×)</span></div>
                <p style="font-size:0.76rem;">Exige: <strong>${esc(e.reqLabel)}</strong> • ⏱️ ${e.hours}h</p>
                <div class="inline-controls wrap" style="font-size:0.72rem;">
                  <span style="color:${orbCnt > 0 ? "var(--emerald-dark)" : "var(--ink-muted)"};">🔮 Orbes: <strong>${orbCnt}</strong></span>
                  ${!matOk ? `<span style="color:var(--wax);">🔒 Material</span>` : (!npcOk.ok ? `<span style="color:var(--wax);">🔒 NPC</span>` : "")}
                </div>
              </button>`;
          }).join("")}
        </div>
        <div class="field-pair" style="margin-top:0.5rem;">
          <label for="inp-enc-name">Nome do Encantamento<input type="text" id="inp-enc-name" name="oficinaEnchantName" value="${esc(ui.enchantName)}" placeholder="Ex.: Lâmina Flamejante"></label>
          <label for="inp-enc-desc">Descrição do Efeito<input type="text" id="inp-enc-desc" name="oficinaEnchantDesc" value="${esc(ui.enchantDesc)}" placeholder="Ex.: +1d6 Fogo ao comando"></label>
        </div>
        ${currentEnchs.length ? `<div style="margin-top:0.4rem;"><div class="mini-label">Encantamentos selados:</div><div class="tag-list">${currentEnchs.map((en) => `<span class="badge badge-arcane" title="${esc(en.desc)}">✨ ${esc(en.name)}</span>`).join("")}</div></div>` : ""}`;

      panel.querySelectorAll("[data-enc-id]").forEach((card) => {
        card.onclick = () => { ui.selectedEnchantId = card.dataset.encId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      });
      panel.querySelector("#inp-enc-name").oninput = (e) => { ui.enchantName = e.target.value; };
      panel.querySelector("#inp-enc-desc").oninput = (e) => { ui.enchantDesc = e.target.value; };
      return;
    }

    /* ================= SERVIÇO 4: REPARO, ÓLEO, MUNIÇÃO & 11 PÓLVORAS ================= */
    if (ui.activeService === "srv-municao") {
      const pen = rec ? (Number(rec.durabilityPenalty) || 0) : 0;
      const catTabs = [
        { id: "repair",     label: "🔧 Reparo" },
        { id: "oil",        label: "🧴 Óleo" },
        { id: "craft_ammo", label: "⚒️ Forjar Munição (Material)" },
        { id: "ammo",       label: "🏹 Munição Comum" },
        { id: "ammomod",    label: "🎯 Mod. Munição" },
        { id: "powder",     label: "💥 11 Pólvoras" }
      ];

      let bodyHtml = "";
      if (ui.shopCategory === "repair") {
        bodyHtml = item && rec
          ? `<div class="feature-card" style="border-left-color:${pen < 0 ? "var(--wax)" : "var(--emerald)"};"><div class="box-header" style="margin-bottom:0.15rem;"><strong>Reparo Estrutural (${esc(getItemKindLabel(item))})</strong><span class="badge ${pen < 0 ? "badge-wax" : "badge-emerald"}">${pen === 0 ? "Intacto (0)" : pen <= -5 ? "QUEBRADO (−5)" : `Desgaste (${pen})`}</span></div><p style="font-size:0.8rem;">Quebrados (−5) custam 50% do valor de mercado; desgaste parcial cobra 10% por ponto.</p></div>`
          : `<div class="lock-notice">Selecione um equipamento no Inventário para reparar.</div>`;
      } else if (ui.shopCategory === "oil") {
        const oil = rulesApi.OIL_ITEM || { name: "Óleo de Linhaça Fervido", costPo: 1, description: "" };
        bodyHtml = `<div class="feature-card" style="border-left-color:var(--gold);"><div class="box-header" style="margin-bottom:0.15rem;"><strong>🧴 ${esc(oil.name)}</strong><span class="badge badge-gold">${fmtPo(oil.costPo)} / frasco (5 usos)</span></div><p style="font-size:0.8rem;">${esc(oil.description)}</p></div>`;
      } else if (ui.shopCategory === "craft_ammo") {
        const ammoTypes = (focApi && focApi.AMMO_CRAFT_TYPES) || [];
        const ammoMods = rulesApi.AMMO_MODS_DB || [];
        const selectedMat = matApi.getById(ui.craftAmmoMatId);
        const stockCnt = inv && selectedMat ? inv.getMaterialStockCount(selectedMat.id, prof) : 0;

        bodyHtml = `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <div class="box-header" style="margin-bottom:0.25rem;"><strong>⚒️ Forja de Munição com Material (2d4/lote)</strong><span class="badge badge-gold">Bônus só no Dano • Máx. 1 Mod.</span></div>
            <div class="field-pair">
              <label for="sel-ca-type">Tipo<select id="sel-ca-type" name="oficinaCraftAmmoType">${ammoTypes.map((a) => `<option value="${esc(a.id)}" ${ui.craftAmmoTypeId === a.id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>
              <label for="sel-ca-mat">Material (estoque: ${stockCnt})<select id="sel-ca-mat" name="oficinaCraftAmmoMat">${matApi.LIST.map((m) => `<option value="${esc(m.id)}" ${ui.craftAmmoMatId === m.id ? "selected" : ""}>${npc && npcApi.canNpcWorkMaterial(npc, m).ok ? "" : "🔒 "}${esc(m.name)} (T${m.tier} ${fmtMod(m.bonus)})</option>`).join("")}</select></label>
              <label for="sel-ca-mod">Modificação (Máx. 1)<select id="sel-ca-mod" name="oficinaCraftAmmoMod">${ammoMods.map((am) => `<option value="${esc(am.id)}" ${ui.craftAmmoModId === am.id ? "selected" : ""}>${esc(am.name)}</option>`).join("")}</select></label>
              <label for="inp-ca-batches">Lotes (2d4 unid./lote)<input type="number" id="inp-ca-batches" name="oficinaCraftAmmoBatches" min="1" max="20" value="${ui.craftAmmoBatches}"></label>
            </div>
            <div class="inline-controls wrap" style="margin-top:0.4rem;">
              <label class="check-pill" for="chk-ca-colossal"><input type="checkbox" id="chk-ca-colossal" name="oficinaCraftAmmoColossal" ${ui.craftAmmoColossal ? "checked" : ""}><span>🗿 Colossal (+1 kg, ×2 PDE)</span></label>
            </div>
          </div>`;
      } else if (ui.shopCategory === "ammo") {
        bodyHtml = `<div class="service-item-list">${(rulesApi.AMMO_BASE_DB || []).map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-shop-id="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div><p style="font-size:0.76rem;">${esc(a.note)}</p></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "ammomod") {
        const list = (rulesApi.AMMO_MODS_DB || []).filter((x) => x.id !== "comum");
        bodyHtml = `<div class="service-item-list">${list.map((a) => `<button type="button" class="service-card ${ui.selectedShopItemId === a.id ? "selected" : ""}" data-shop-id="${esc(a.id)}"><div class="service-card-head"><strong>${esc(a.name)}</strong><span class="badge badge-gold">${fmtPo(a.costPo)}</span></div><p style="font-size:0.76rem;">${esc(a.summary)}</p></button>`).join("")}</div>`;
      } else if (ui.shopCategory === "powder") {
        bodyHtml = `<div class="service-item-list">${(rulesApi.GUNPOWDER_DB || []).map((g) => `<button type="button" class="service-card ${ui.selectedShopItemId === g.id ? "selected" : ""}" data-shop-id="${esc(g.id)}"><div class="service-card-head"><strong>${esc(g.name)}</strong><span class="badge badge-gold">${fmtPo(g.costPo10)} / 10</span></div><p style="font-size:0.76rem;">${esc(g.summary)}</p><div class="muted-note" style="font-size:0.72rem;">Na mochila: ${inv ? inv.getPowderCount(g.id, prof) : 0} cargas</div></button>`).join("")}</div>`;
      }

      const showQty = ui.shopCategory !== "repair" && ui.shopCategory !== "craft_ammo";
      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.45rem;">
          <div class="inline-controls wrap">${catTabs.map((c) => `<button type="button" class="btn btn-sm ${ui.shopCategory === c.id ? "btn-wax" : "btn-ink"}" data-shop-cat="${c.id}">${c.label}</button>`).join("")}</div>
          ${showQty ? `<label for="inp-shop-qty" class="inline-field">Qtd. Lotes:<input type="number" id="inp-shop-qty" name="oficinaShopQty" min="1" max="50" value="${ui.shopQty}" style="width:68px;"></label>` : ""}
        </div>
        ${bodyHtml}`;

      panel.querySelectorAll("[data-shop-cat]").forEach((b) => {
        b.onclick = () => {
          ui.shopCategory = b.dataset.shopCat;
          if (ui.shopCategory === "ammo") ui.selectedShopItemId = "flecha";
          if (ui.shopCategory === "ammomod") ui.selectedShopItemId = "franco_atirador";
          if (ui.shopCategory === "powder") ui.selectedShopItemId = "negra";
          playSfx("click");
          renderServicePanel(prof);
          renderOrderSummary(prof);
        };
      });
      panel.querySelectorAll("[data-shop-id]").forEach((c) => {
        c.onclick = () => { ui.selectedShopItemId = c.dataset.shopId; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      });
      const qInp = panel.querySelector("#inp-shop-qty");
      if (qInp) qInp.oninput = (e) => { ui.shopQty = Math.max(1, parseInt(e.target.value, 10) || 1); renderOrderSummary(prof); };
      const caType = panel.querySelector("#sel-ca-type"); if (caType) caType.onchange = (e) => { ui.craftAmmoTypeId = e.target.value; renderOrderSummary(prof); };
      const caMat = panel.querySelector("#sel-ca-mat"); if (caMat) caMat.onchange = (e) => { ui.craftAmmoMatId = e.target.value; renderServicePanel(prof); renderOrderSummary(prof); };
      const caMod = panel.querySelector("#sel-ca-mod"); if (caMod) caMod.onchange = (e) => { ui.craftAmmoModId = e.target.value; renderOrderSummary(prof); };
      const caBat = panel.querySelector("#inp-ca-batches"); if (caBat) caBat.oninput = (e) => { ui.craftAmmoBatches = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); renderOrderSummary(prof); };
      const caCol = panel.querySelector("#chk-ca-colossal"); if (caCol) caCol.onchange = (e) => { ui.craftAmmoColossal = e.target.checked; renderOrderSummary(prof); };
      return;
    }

    /* ================= SERVIÇO 5: 18 FERRAMENTAS (METAIS) & 10 INSTRUMENTOS ================= */
    if (ui.activeService === "srv-ferramentas") {
      const toolsList = (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [];
      const instsList = (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : [];
      const isTool = ui.gearSubTab === "tools";
      const list = isTool ? toolsList : instsList;
      const eligibleMats = isTool ? matApi.getByFamily("Metal") : matApi.LIST;
      if (!eligibleMats.some((m) => m.id === ui.selectedGearMatId) && eligibleMats.length) {
        ui.selectedGearMatId = eligibleMats[0].id;
      }

      panel.innerHTML = `
        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="segmented">
            <button type="button" class="seg-btn ${isTool ? "active" : ""}" id="btn-gear-tools">🛠️ ${toolsList.length} Ferramentas (Só Metais)</button>
            <button type="button" class="seg-btn ${!isTool ? "active" : ""}" id="btn-gear-insts">🎵 ${instsList.length} Instrumentos (Qualquer Mat.)</button>
          </div>
          <span class="badge badge-arcane">Sem Graus • Sem Títulos</span>
        </div>

        <div class="feature-card" style="border-left-color:var(--gold); margin-top:0.4rem;">
          ${isTool
            ? "⛏️ <strong>Regra da Campanha:</strong> Ferramentas aceitam <strong>somente Metais</strong> e somam o bônus do Material (−2 a +3) nos testes de ferramenta."
            : "🎵 <strong>Regra da Campanha (Pág. 162):</strong> Todos os 10 Instrumentos Musicais têm PDE base de <strong>75 po</strong>, aceitam <strong>qualquer família de material</strong> e somam o bônus do Material nos testes!"}
        </div>

        <div class="field-pair" style="margin-top:0.45rem;">
          <label for="sel-gear-item">${isTool ? "Ferramenta" : "Instrumento Musical"}
            <select id="sel-gear-item" name="oficinaGearItem">
              ${list.map((g) => `<option value="${esc(g.id)}" ${(isTool ? ui.selectedToolId : ui.selectedInstrumentId) === g.id ? "selected" : ""}>${esc(g.name)} (${isTool ? (g.costPo || 15) : 75} po • ${g.weightKg || 1} kg)</option>`).join("")}
            </select>
          </label>
          <label for="sel-gear-mat">Material do Item
            <select id="sel-gear-mat" name="oficinaGearMat">
              ${eligibleMats.map((m) => {
                const ok = npc ? npcApi.canNpcWorkMaterial(npc, m).ok : false;
                const stk = inv ? inv.getMaterialStockCount(m.id, prof) : 0;
                return `<option value="${esc(m.id)}" ${ui.selectedGearMatId === m.id ? "selected" : ""}>${ok ? "" : "🔒 "}${esc(m.name)} (T${m.tier} ${fmtMod(m.bonus)} • ${m.costMult}×${stk > 0 ? ` • 🎒${stk}` : ""})</option>`;
              }).join("")}
            </select>
          </label>
        </div>

        <div style="display:flex; align-items:center; gap:0.75rem; margin-top:0.45rem; padding:0.45rem; background:var(--parchment-card-strong); border:1px solid var(--border); border-radius:7px;">
          <canvas id="oficina-gear-preview" class="pixel-canvas" width="64" height="64" style="width:56px;height:56px;background:#201610;border-radius:7px;border:1.5px solid var(--gold-dark);"></canvas>
          <div style="font-size:0.82rem;">
            <strong>Prévia 64×64 (Reativa ao Material)</strong>
            <div class="muted-note">O item forjado será enviado diretamente para a aba <strong>🎒 Inventário</strong> (Ferram./Inst.)!</div>
          </div>
        </div>`;

      const gearObj = list.find((g) => g.id === (isTool ? ui.selectedToolId : ui.selectedInstrumentId)) || list[0];
      const cvPrev = panel.querySelector("#oficina-gear-preview");
      if (cvPrev && audio && typeof audio.drawWeapon64 === "function" && gearObj) {
        audio.drawWeapon64(cvPrev, { weapon: gearObj, materialIds: [ui.selectedGearMatId], grau: 0, frame: 0 });
      }

      panel.querySelector("#btn-gear-tools").onclick = () => { ui.gearSubTab = "tools"; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#btn-gear-insts").onclick = () => { ui.gearSubTab = "instruments"; playSfx("click"); renderServicePanel(prof); renderOrderSummary(prof); };
      panel.querySelector("#sel-gear-item").onchange = (e) => {
        if (isTool) ui.selectedToolId = e.target.value;
        else ui.selectedInstrumentId = e.target.value;
        renderServicePanel(prof);
        renderOrderSummary(prof);
      };
      panel.querySelector("#sel-gear-mat").onchange = (e) => {
        ui.selectedGearMatId = e.target.value;
        renderServicePanel(prof);
        renderOrderSummary(prof);
      };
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

    const linesHtml = order.formulaLines
      .map((l) => `<div class="order-summary-row"><span>${esc(l.label)}</span><strong>${esc(l.val)}</strong></div>`)
      .join("");
    const timeStr = order.hours > 0 ? `${order.hours} horas (${order.days} dia[s] de 8h • vai p/ ⏳ Tempo)` : "Imediato";
    const goldColor = order.canAfford ? "var(--emerald-dark)" : "var(--wax-dark)";

    box.innerHTML = `
      <div class="order-summary-row"><span><strong>Serviço:</strong></span><strong>${esc(order.title)}</strong></div>
      <div class="order-summary-row"><span>Artesão Contratado</span><strong>${esc(order.npc.name)}</strong></div>
      ${linesHtml}
      <div class="order-summary-row"><span>Tempo Estimado</span><strong>⏱️ ${timeStr}</strong></div>
      ${order.isHaste ? `<div class="order-summary-row" style="color:var(--wax-dark);"><span>Penalidade de Pressa</span><strong>−1 no bônus do item</strong></div>` : ""}
      <div class="order-summary-row order-total">
        <span>Total (5 Moedas: ${fmtPo(totalGold)} <button type="button" id="btn-oficina-edit-gold" class="btn btn-ink btn-sm" style="padding:0.08rem 0.36rem; margin-left:4px; font-size:0.7rem;">💰 Moedas</button>)</span>
        <span style="color:${goldColor};">${fmtPo(order.totalCostPo)}</span>
      </div>`;

    const editGoldBtn = box.querySelector("#btn-oficina-edit-gold");
    if (editGoldBtn && getShell()) editGoldBtn.onclick = () => getShell().openGoldModal();

    btn.disabled = !order.canAfford;
    btn.textContent = order.canAfford
      ? `🔨 Contratar ${order.npc.name} (${fmtPo(order.totalCostPo)})`
      : `💰 Faltam ${fmtPo(order.totalCostPo - totalGold)} na bolsa`;
  }

  function renderWorkshopLog() {
    const logEl = global.document.getElementById("workshop-log");
    if (!logEl) return;
    const entries = getCampaign().workshopLog || [];
    if (!entries.length) {
      logEl.innerHTML = `<div class="muted-note">Nenhuma encomenda registrada ainda. Escolha um Artesão NPC ao lado para forjar, modificar, encantar ou encomendar ferramentas e instrumentos.</div>`;
      return;
    }
    logEl.innerHTML = entries
      .map((e) => `<div class="log-entry log-hit"><small class="muted-note">[${esc(e.time)}]</small> ${e.text}</div>`)
      .join("");
  }

  function render(profOverride) {
    const prof = getActiveProfile(profOverride);
    renderNpcSection(prof);
    renderServicePanel(prof);
    renderOrderSummary(prof);
    renderWorkshopLog();
  }

  /* --------------------------------------------------------------------------
     8. BINDING DE EVENTOS ESTÁTICOS & EXPORTAÇÃO GLOBAL
     -------------------------------------------------------------------------- */
  function bindStaticEvents() {
    const byId = (id) => global.document.getElementById(id);

    global.document.querySelectorAll("#service-tabs [data-service]").forEach((btn) => {
      btn.onclick = () => {
        ui.activeService = btn.dataset.service;
        playSfx("click");
        renderServicePanel(getActiveProfile());
        renderOrderSummary(getActiveProfile());
      };
    });

    ["chk-player-supplied", "chk-helper", "chk-haste"].forEach((id) => {
      const el = byId(id);
      if (el) el.onchange = () => renderOrderSummary(getActiveProfile());
    });

    if (byId("btn-execute-order")) byId("btn-execute-order").onclick = executeOrder;
    if (byId("btn-oficina-open-time")) byId("btn-oficina-open-time").onclick = () => { if (getShell()) getShell().openTimeModal(); };

    if (byId("btn-clear-workshop-log")) {
      byId("btn-clear-workshop-log").onclick = () => {
        getCampaign().workshopLog = [];
        if (getStore()) getStore().save("oficina:clear-log");
        renderWorkshopLog();
      };
    }

    if (byId("btn-gm-unlock")) byId("btn-gm-unlock").onclick = () => { if (getShell()) getShell().openGmPinModal(); };
    if (byId("btn-gm-lock")) byId("btn-gm-lock").onclick = () => { if (getShell()) getShell().openGmPinModal(); };

    if (byId("btn-gm-set-gold")) {
      byId("btn-gm-set-gold").onclick = () => {
        const val = Math.max(0, parseInt(byId("gm-gold-input").value, 10) || 0);
        const prof = getActiveProfile();
        if (getInvApi()) getInvApi().setCurrency("po", val, prof);
        playSfx("coin");
        if (getShell()) getShell().renderHeaderAndChrome();
        render(prof);
        toast(`💰 Ouro (PO) definido para <strong>${fmtPo(val)}</strong>.`);
      };
    }

    if (byId("btn-gm-add-gold-1k")) {
      byId("btn-gm-add-gold-1k").onclick = () => {
        const prof = getActiveProfile();
        if (getInvApi()) getInvApi().addCurrency({ po: 1000 }, prof);
        playSfx("coin");
        if (getShell()) getShell().renderHeaderAndChrome();
        render(prof);
        toast("💰 +1.000 PO adicionados à bolsa!");
      };
    }

    if (byId("btn-gm-toggle-mw")) {
      byId("btn-gm-toggle-mw").onclick = () => {
        const prof = getActiveProfile();
        const ctx = prof ? getTargetContext(prof) : null;
        if (!ctx || !ctx.state) { toast("⚠️ Selecione um equipamento primeiro."); return; }
        ctx.state.isMasterwork = !ctx.state.isMasterwork;
        syncItemFromRelicState(ctx.invItem, ctx.state);
        if (getStore()) {
          getStore().save("oficina:gm-mw");
          if (typeof getStore().notifyVitalsRecalc === "function") getStore().notifyVitalsRecalc(prof, "oficina:gm-mw");
        }
        playSfx(ctx.state.isMasterwork ? "crit" : "click");
        if (getShell()) getShell().renderHeaderAndChrome();
        render(prof);
        toast(ctx.state.isMasterwork ? "★ Item marcado como <strong>Obra-Prima</strong>!" : "Status Obra-Prima removido.");
      };
    }

    if (byId("btn-gm-full-repair")) {
      byId("btn-gm-full-repair").onclick = () => {
        const prof = getActiveProfile();
        const ctx = prof ? getTargetContext(prof) : null;
        if (!ctx || !ctx.state) { toast("⚠️ Selecione um equipamento primeiro."); return; }
        ctx.state.durabilityPenalty = 0;
        ctx.state.isHaste = false;
        syncItemFromRelicState(ctx.invItem, ctx.state);
        if (getStore()) getStore().save("oficina:gm-repair");
        playSfx("heal");
        render(prof);
        toast("✨ Durabilidade restaurada pelo Mestre!");
      };
    }

    if (byId("btn-gm-new-npc")) {
      byId("btn-gm-new-npc").onclick = () => {
        const camp = getCampaign();
        const npcApi = getNpcApi();
        if (!npcApi) return;
        const novo = npcApi.createCustomArtisan({
          name: `Artesão #${camp.artisans.length + 1}`,
          title: "Forjador da Campanha"
        });
        camp.artisans.push(novo);
        ui.selectedNpcId = novo.id;
        playSfx("unlock");
        if (getStore()) getStore().save("oficina:gm-new-npc");
        render(getActiveProfile());
        toast(`👑 Novo NPC <strong>${esc(novo.name)}</strong> criado!`);
      };
    }

    if (byId("btn-gm-export-npcs")) {
      byId("btn-gm-export-npcs").onclick = () => {
        const blob = new Blob([JSON.stringify(getCampaign().artisans, null, 2)], { type: "application/json" });
        const url = global.URL.createObjectURL(blob);
        const a = global.document.createElement("a");
        a.href = url;
        a.download = "livro-alma-v42-npcs-artesaos.json";
        a.click();
        global.URL.revokeObjectURL(url);
        toast("📤 Lista de Artesãos NPC exportada!");
      };
    }

    if (byId("btn-gm-import-npcs") && byId("input-gm-import-npcs")) {
      byId("btn-gm-import-npcs").onclick = () => byId("input-gm-import-npcs").click();
      byId("input-gm-import-npcs").onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (!Array.isArray(parsed) || !parsed.length) throw new Error("Arquivo inválido.");
            getCampaign().artisans = parsed;
            ui.selectedNpcId = parsed[0].id;
            if (getStore()) getStore().save("oficina:gm-import-npcs");
            render(getActiveProfile());
            toast(`📥 ${parsed.length} Artesãos NPC importados!`);
          } catch (err) {
            toast(`⚠️ Erro ao importar NPCs: ${esc(err.message)}`);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      };
    }
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;
    bindStaticEvents();
  }

  const API = {
    init,
    render,
    getWeaponBasePdeWithMods,
    getCurrentWeaponValuePo,
    checkModCompat,
    computeCurrentOrder
  };

  global.LIVRO_ALMA_OFICINA_UI = API;
  global.GRIMORIO_OFICINA = API;
})(window);
