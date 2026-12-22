/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 77: FOCOS DE CONJURAÇÃO & MUNIÇÕES
   Arquivo: data/oficina/focos-municoes.js
   Dependências (lidas dinamicamente):
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS, GRIMORIO_RNG)
   Conteúdo (100% fiel à Oficina NPC v3.0 — Fix B8):
     - Regras estritas de Material por tipo de Foco de Conjuração:
         * Orbe / Cristal Arcano → somente Geológico
         * Focos Druídicos (Ramo de Visco, Cajado de Madeira, Varinha de Teixo)
           → somente Vegetal ou Orgânico
         * Totem → Vegetal, Orgânico ou Geológico
         * Símbolos Sagrados (Amuleto, Emblema, Relicário) / Bastão / Cajado /
           Varinha Arcana → livres conforme material da estrutura
     - Regras de Modificações compatíveis com Focos de Conjuração
     - Forja de Munições com Material (lotes de 2d4 unidades via CSPRNG,
       Colossal ×2 PDE / +1 kg, máximo 1 Modificação, bônus somente no dano)
   ============================================================================ */

(function (global) {
  "use strict";

  const AMMO_CRAFT_TYPES = [
    { id: "flecha",  name: "Flechas",        unitPdePo: 0.05, weightKg: 0.05, defaultMod: "comum" },
    { id: "virote",  name: "Virotes",        unitPdePo: 0.05, weightKg: 0.05, defaultMod: "comum" },
    { id: "bala",    name: "Balas de Fogo",  unitPdePo: 0.3,  weightKg: 0.05, defaultMod: "comum" },
    { id: "funda",   name: "Balas de Funda", unitPdePo: 0.02, weightKg: 0.05, defaultMod: "comum" },
    { id: "agulha",  name: "Agulhas",        unitPdePo: 0.02, weightKg: 0.01, defaultMod: "comum" }
  ];

  // Restrições canônicas de famílias de material para Focos de Conjuração
  const FOCUS_MATERIAL_RULES = {
    foco_orbe:           { families: ["Geológico"], label: "Somente materiais Geológicos (cristais, gemas e rochas)" },
    foco_cristal:        { families: ["Geológico"], label: "Somente materiais Geológicos (cristais e gemas)" },
    foco_ramo_visco:     { families: ["Vegetal", "Orgânico"], label: "Somente materiais Vegetais ou Orgânicos" },
    foco_cajado_madeira: { families: ["Vegetal", "Orgânico"], label: "Somente materiais Vegetais ou Orgânicos" },
    foco_varinha_teixo:  { families: ["Vegetal", "Orgânico"], label: "Somente materiais Vegetais ou Orgânicos" },
    foco_totem:          { families: ["Vegetal", "Orgânico", "Geológico"], label: "Somente materiais Vegetais, Orgânicos ou Geológicos" }
  };

  // Modificações aceitas em Focos de Conjuração (PDF + Oficina v3.0)
  const FOCUS_COMPATIBLE_MOD_IDS = [
    "estrutura_leve",
    "estrutura_ocultavel",
    "suporte_baioneta",
    "protese",
    "amalgama",
    "desacoplamento",
    "usuario_preferido",
    "compartimento_secreto"
  ];

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 4);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    if (global.LIVRO_ALMA_OFICINA_DATA && typeof global.LIVRO_ALMA_OFICINA_DATA.rollDie === "function") {
      return global.LIVRO_ALMA_OFICINA_DATA.rollDie(s);
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function checkMaterialAllowedForItem(item, mat) {
    if (!item || !mat) return { ok: false, reason: "Item ou material inválido." };

    // 1. Regra explícita no próprio objeto do item
    if (Array.isArray(item.allowedMaterialFamilies) && item.allowedMaterialFamilies.length > 0) {
      if (!item.allowedMaterialFamilies.includes(mat.family)) {
        return {
          ok: false,
          reason: `${item.name} aceita somente materiais: ${item.allowedMaterialFamilies.join(", ")} (${mat.name} é ${mat.family}).`
        };
      }
      return { ok: true, reason: "" };
    }

    // 2. Regras específicas de Focos por ID ou nome
    const id = norm(item.id || item.focusId);
    const name = norm(item.name);
    let rule = FOCUS_MATERIAL_RULES[id] || null;
    if (!rule && (item.itemKind === "focus" || item.group === "Focos")) {
      if (name.includes("orbe") || name.includes("cristal")) rule = FOCUS_MATERIAL_RULES.foco_orbe;
      else if (name.includes("totem")) rule = FOCUS_MATERIAL_RULES.foco_totem;
      else if (name.includes("visco") || name.includes("druid") || name.includes("teixo")) rule = FOCUS_MATERIAL_RULES.foco_ramo_visco;
    }

    if (rule && !rule.families.includes(mat.family)) {
      return { ok: false, reason: `${item.name}: ${rule.label} (${mat.name} é ${mat.family}).` };
    }

    return { ok: true, reason: "" };
  }

  function checkModAllowedForFocus(modId, appliedMods) {
    if (!modId) return { ok: false, reason: "Modificação inválida." };
    if (!FOCUS_COMPATIBLE_MOD_IDS.includes(modId)) {
      return { ok: false, reason: "Esta modificação não é compatível com Focos de Conjuração." };
    }
    const applied = Array.isArray(appliedMods) ? appliedMods : [];
    if (modId === "desacoplamento" && !applied.some((x) => (x.id || x) === "amalgama")) {
      return { ok: false, reason: "Desacoplamento em Foco exige a modificação Amálgama." };
    }
    return { ok: true, reason: "" };
  }

  /**
   * Calcula custo, tempo e bônus de dano para forja de munições com Material
   * (lotes de 2d4 unidades; cobra por 5 unidades médias por lote, arredondado).
   */
  function calcAmmoMaterialOrder(opts) {
    const o = opts || {};
    const matApi = global.GRIMORIO_MATERIAIS;
    const rules = global.GRIMORIO_REGRAS || global.LIVRO_ALMA_OFICINA_DATA || {};
    const ammoType = AMMO_CRAFT_TYPES.find((a) => a.id === o.ammoTypeId) || AMMO_CRAFT_TYPES[0];
    const mat = (matApi && typeof matApi.getById === "function" ? matApi.getById(o.materialId) : null) || { id: "ferro", name: "Ferro", tier: "C", bonus: 0, costMult: 1 };
    const ammoMods = Array.isArray(rules.AMMO_MODS_DB) ? rules.AMMO_MODS_DB : [];
    const ammoMod = ammoMods.find((m) => m.id === o.ammoModId) || { id: "comum", name: "Comum", costPo: 0, qtyPerCost: 1 };

    const batches = Math.max(1, Math.min(20, parseInt(o.batches, 10) || 1));
    const isColossal = Boolean(o.isColossal);
    const paidUnits = batches * 5; // Referência média de 2d4 por lote
    const diceExpr = `${batches * 2}d4`;

    const unitBasePo = Math.max(0.05, (ammoType.unitPdePo || 0.05) * (isColossal ? 2 : 1));
    let materialCostTotal = Math.max(1, Math.round(unitBasePo * paidUnits * Math.max(1, Number(mat.costMult) || 1) * 100) / 100);
    if (o.supplied) materialCostTotal = Math.max(1, Math.ceil(materialCostTotal * 0.5));

    const modCostTotal = ammoMod.id !== "comum" && Number(ammoMod.costPo) > 0
      ? Math.ceil((paidUnits / Math.max(1, Number(ammoMod.qtyPerCost) || 5)) * Number(ammoMod.costPo))
      : 0;

    const subTotal = materialCostTotal + modCostTotal;
    const feePo = Math.round(subTotal * ((Number(o.serviceFeePct) || 0) / 100));
    const totalCostPo = Math.round((subTotal + feePo) * 100) / 100;

    const craftTable = rules.CRAFT_TIME_TABLE || { D: 24, C: 24, B: 48, A: 96, S: 192 };
    let hours = Math.max(4, Math.round(((craftTable[mat.tier] || 24) / 6) * batches));
    if (o.hasHelper) hours = Math.max(2, Math.ceil(hours / 2));
    if (o.isHaste) hours = Math.max(2, Math.ceil(hours / 2));

    const effectiveDmgBonus = Math.max(-5, Math.min(3, (Number(mat.bonus) || 0) - (o.isHaste ? 1 : 0)));

    return {
      ammoType,
      mat,
      ammoMod,
      batches,
      diceExpr,
      paidUnits,
      isColossal,
      effectiveDmgBonus,
      materialCostTotal,
      modCostTotal,
      feePo,
      totalCostPo,
      hours,
      days: Number((hours / 8).toFixed(1))
    };
  }

  function rollAmmoBatchYield(batches) {
    const count = Math.max(1, Math.min(20, parseInt(batches, 10) || 1));
    const rolls = [];
    let total = 0;
    for (let i = 0; i < count * 2; i++) {
      const r = rollDie(4);
      rolls.push(r);
      total += r;
    }
    return { total, rolls, diceExpr: `${count * 2}d4` };
  }

  global.GRIMORIO_FOCOS_MUNICOES = {
    AMMO_CRAFT_TYPES,
    FOCUS_MATERIAL_RULES,
    FOCUS_COMPATIBLE_MOD_IDS,
    checkMaterialAllowedForItem,
    checkModAllowedForFocus,
    calcAmmoMaterialOrder,
    rollAmmoBatchYield
  };
})(window);
