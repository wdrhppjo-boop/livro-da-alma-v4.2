/* ============================================================================
   GRIMÓRIO DAS RELÍQUIAS v2.1 — FOCOS DE CONJURAÇÃO & MUNIÇÕES COM MATERIAIS
   Arquivo: data/focos-conjuracao.js
   Dependências: data/regras-maestrias.js, data/materiais.js, data/armas/registro.js
   Conteúdo:
     1. 12 Focos de Conjuração fiéis à Página 162 do Guia de Xyleff Sualky:
        - Focos Arcanos (5): Bastão, Cajado, Cristal, Orbe, Varinha (todos 75 po)
        - Focos Druídicos (4): Cajado de madeira, Ramo de visco, Totem, Varinha de teixo (todos 75 po)
        - Símbolos Sagrados (3): Amuleto, Emblema, Relicário (todos 75 po)
        - Regras: SEM evolução de Graus I–V, SEM Títulos e NÃO ocupam a vaga
          da Grande Ordem Anti-Combo.
     2. Restrições Rígidas de Famílias de Materiais:
        - Orbe e Cristal: SOMENTE materiais Geológicos.
        - Focos Druídicos (Cajado de madeira, Ramo de visco, Varinha de teixo):
          SOMENTE materiais Vegetais e Orgânicos (animais).
        - Totem (Foco Druídico): materiais Vegetais, Orgânicos (animais) OU Geológicos.
     3. Motor de Forja de Munições com Materiais & Modificação Única (Págs. 159–160, 169, 171):
        - 4 Munições base (Flecha, Virote, Bala, Agulha de Zarabatana) + Colossal (+1 kg)
        - Lotes de 2d4 unidades (custo = 4 munições × Material + 1 modificação máx.)
        - Tempo por Tier (C/D: 1h, B: 6h, A: 12h, S: 24h)
        - Extrator de efeitos exclusivos de Materiais em Focos e em Munições
   ============================================================================ */

(function (global) {
  "use strict";

  const ALL_FAMILIES = ["Metal", "Vegetal", "Geológico", "Orgânico"];

  /* --------------------------------------------------------------------------
     1. CATÁLOGO DOS 12 FOCOS DE CONJURAÇÃO (PDF PÁGINA 162 — TODOS 75 PO)
     -------------------------------------------------------------------------- */
  const FOCUS_SPECS = [
    /* === FOCOS ARCANOS (5) === */
    {
      id: "foco_bastao",
      name: "Bastão (Foco Arcano)",
      focusSubtype: "Foco Arcano",
      spriteType: "focus_rod",
      weightKg: 1,
      costPo: 75,
      defaultMaterial: "ferro",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Foco Arcano", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Cilindro rúnico balanceado de uma mão — canaliza feitiços arcanos com o bônus do material nas jogadas de ataque com magia e suporta modificações como Baioneta e Compartimento Secreto."
    },
    {
      id: "foco_cajado",
      name: "Cajado (Foco Arcano)",
      focusSubtype: "Foco Arcano",
      spriteType: "focus_staff",
      weightKg: 2,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Foco Arcano", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Cajado alto talhado para conduzir energias arcanas — recebe o modificador do material nos ataques mágicos e efeitos exclusivos de materiais como Yggdrasil, Deep Crystal e Piroclasto."
    },
    {
      id: "foco_cristal",
      name: "Cristal (Foco Arcano)",
      focusSubtype: "Foco Arcano",
      spriteType: "focus_crystal",
      weightKg: 0.5,
      costPo: 75,
      defaultMaterial: "pedra",
      allowedMaterialFamilies: ["Geológico"],
      materialRuleLabel: "Somente Materiais Geológicos",
      properties: ["Foco Arcano", "Somente Geológicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Prisma mineral lapidado para refratar magia arcana — aceita exclusivamente materiais Geológicos (como Cristal Estígio, Deep Crystal, StarStone, Quartzo de Inércia e Pedra Lunar)."
    },
    {
      id: "foco_orbe",
      name: "Orbe (Foco Arcano)",
      focusSubtype: "Foco Arcano",
      spriteType: "focus_orb",
      weightKg: 1.5,
      costPo: 75,
      defaultMaterial: "pedra",
      allowedMaterialFamilies: ["Geológico"],
      materialRuleLabel: "Somente Materiais Geológicos",
      properties: ["Foco Arcano", "Somente Geológicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Esfera maciça de pedra ou cristal perfeitamente polida — aceita exclusivamente materiais Geológicos e potencializa ataques mágicos conforme o Tier do mineral."
    },
    {
      id: "foco_varinha",
      name: "Varinha (Foco Arcano)",
      focusSubtype: "Foco Arcano",
      spriteType: "focus_wand",
      weightKg: 0.5,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Foco Arcano", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Haste fina e leve projetada para conjuração rápida — aplica o bônus do material em jogadas de ataque com magia e pode receber Estrutura Ocultável ou Prótese."
    },

    /* === FOCOS DRUÍDICOS (4) === */
    {
      id: "foco_cajado_madeira",
      name: "Cajado de Madeira (Druídico)",
      focusSubtype: "Foco Druídico",
      spriteType: "focus_druid_staff",
      weightKg: 2,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ["Vegetal", "Orgânico"],
      materialRuleLabel: "Somente Vegetais e Orgânicos (Animais)",
      properties: ["Foco Druídico", "Vegetais & Orgânicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Cajado druídico vinculado à vida selvagem — aceita exclusivamente materiais Vegetais (Carvalho, StarWood, Yggdrasil, Hera Lunar) e Orgânicos/Animais (Ossos, Couros/Escamas, Coral, Quitina, Ossos de Tarrasque)."
    },
    {
      id: "foco_ramo_visco",
      name: "Ramo de Visco (Druídico)",
      focusSubtype: "Foco Druídico",
      spriteType: "focus_mistletoe",
      weightKg: 0,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ["Vegetal", "Orgânico"],
      materialRuleLabel: "Somente Vegetais e Orgânicos (Animais)",
      properties: ["Foco Druídico", "Vegetais & Orgânicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Foco druídico cerimonial de peso desprezível — aceita exclusivamente materiais Vegetais e Orgânicos (animais), canalizando o bônus do material nos ataques mágicos naturais."
    },
    {
      id: "foco_totem",
      name: "Totem (Druídico)",
      focusSubtype: "Foco Druídico",
      spriteType: "focus_totem",
      weightKg: 0,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ["Vegetal", "Orgânico", "Geológico"],
      materialRuleLabel: "Vegetais, Orgânicos (Animais) ou Geológicos",
      properties: ["Foco Druídico", "Vegetais, Orgânicos ou Geológicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Ídolo ancestral esculpido em madeira sagrada, osso, chifre, coral ou pedra — exceção entre os focos druídicos, aceitando materiais Vegetais, Orgânicos (animais) e também Geológicos."
    },
    {
      id: "foco_varinha_teixo",
      name: "Varinha de Teixo (Druídico)",
      focusSubtype: "Foco Druídico",
      spriteType: "focus_druid_wand",
      weightKg: 0.5,
      costPo: 75,
      defaultMaterial: "carvalho",
      allowedMaterialFamilies: ["Vegetal", "Orgânico"],
      materialRuleLabel: "Somente Vegetais e Orgânicos (Animais)",
      properties: ["Foco Druídico", "Vegetais & Orgânicos", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Varinha druídica ritual de empunhadura leve — aceita exclusivamente materiais Vegetais e Orgânicos (animais) para conduzir ataques mágicos ligados à natureza."
    },

    /* === SÍMBOLOS SAGRADOS (3) === */
    {
      id: "foco_amuleto",
      name: "Amuleto (Símbolo Sagrado)",
      focusSubtype: "Símbolo Sagrado",
      spriteType: "focus_amulet",
      weightKg: 0.5,
      costPo: 75,
      defaultMaterial: "ferro",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Símbolo Sagrado", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Medalhão consagrado levado ao pescoço ou empunhado em prece — soma o bônus do material às jogadas de ataque com magia e suporta encantamentos até Lendário."
    },
    {
      id: "foco_emblema",
      name: "Emblema (Símbolo Sagrado)",
      focusSubtype: "Símbolo Sagrado",
      spriteType: "focus_emblem",
      weightKg: 0,
      costPo: 75,
      defaultMaterial: "ferro",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Símbolo Sagrado", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Insígnia divina gravada em escudo, manto ou broche (peso desprezível) — canaliza o bônus do material nos ataques mágicos de clérigos e paladinos."
    },
    {
      id: "foco_relicario",
      name: "Relicário (Símbolo Sagrado)",
      focusSubtype: "Símbolo Sagrado",
      spriteType: "focus_reliquary",
      weightKg: 1,
      costPo: 75,
      defaultMaterial: "ferro",
      allowedMaterialFamilies: ALL_FAMILIES,
      materialRuleLabel: "Qualquer família de material",
      properties: ["Símbolo Sagrado", "Bônus no Ataque Mágico", "Sem Graus I–V"],
      flavor:
        "Pequeno cofre sagrado contendo uma relíquia venerada — recebe o bônus do material em ataques mágicos e combina perfeitamente com Compartimento Secreto ou StarMetal."
    }
  ];

  const FOCUS_LIST = [];
  const FOCUS_BY_ID = {};

  function registerAllFocuses() {
    if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.defWeapon !== "function") {
      console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes de data/focos-conjuracao.js.");
      return 0;
    }

    const registeredIds = [];

    FOCUS_SPECS.forEach((raw) => {
      const item = global.GRIMORIO_ARMAS.defWeapon({
        id: raw.id,
        name: raw.name,
        group: "Focos",
        proficiency: raw.focusSubtype,
        combatMode: "Distância",
        spriteType: raw.spriteType,
        damageDie: "Especial",
        damageTypes: ["Energia"],
        properties: raw.properties,
        baseMastery: null,
        weightKg: raw.weightKg,
        costPo: raw.costPo,
        defaultMaterial: raw.defaultMaterial,
        attackAttrs: ["INT", "SAB", "CAR"],
        dcAttrs: ["INT", "SAB", "CAR"],
        evoAttrs: ["INT", "SAB", "CAR"],
        flavor: raw.flavor
      });

      // Metadados exclusivos de Foco de Conjuração (sem Graus, sem Títulos, sem Anti-Combo)
      item.itemKind = "focus";
      item.focusSubtype = raw.focusSubtype;
      item.allowedMaterialFamilies = raw.allowedMaterialFamilies.slice();
      item.materialRuleLabel = raw.materialRuleLabel;
      item.noEvolution = true;
      item.hasEvolution = false;
      item.grantsTitle = false;
      item.countsForAntiCombo = false;
      item.lotName = "Focos de Conjuração do Guia (12)";
      item.graus = null;

      const idx = global.GRIMORIO_ARMAS.LIST.findIndex((x) => x.id === item.id);
      if (idx >= 0) global.GRIMORIO_ARMAS.LIST[idx] = item;
      else global.GRIMORIO_ARMAS.LIST.push(item);
      global.GRIMORIO_ARMAS.BY_ID[item.id] = item;

      FOCUS_LIST.push(item);
      FOCUS_BY_ID[item.id] = item;
      registeredIds.push(item.id);
    });

    if (Array.isArray(global.GRIMORIO_ARMAS.LOADED_LOTS)) {
      const lotTitle = "Focos de Conjuração do Guia (12)";
      if (!global.GRIMORIO_ARMAS.LOADED_LOTS.some((l) => l.name === lotTitle)) {
        global.GRIMORIO_ARMAS.LOADED_LOTS.push({
          name: lotTitle,
          weaponIds: registeredIds,
          count: registeredIds.length
        });
      }
    }

    return registeredIds.length;
  }

  /* --------------------------------------------------------------------------
     2. VALIDADOR DE RESTRIÇÕES DE MATERIAL POR ITEM (ORBE, CRISTAL, DRUÍDICOS)
     -------------------------------------------------------------------------- */
  function isFocus(item) {
    return Boolean(item && (item.itemKind === "focus" || item.group === "Focos"));
  }

  /**
   * Verifica se um determinado material pode ser forjado/fundido em um item.
   * Aplica rigorosamente:
   *  - Orbe e Cristal -> SOMENTE Geológico
   *  - Focos Druídicos (exceto Totem) -> SOMENTE Vegetal ou Orgânico (animal)
   *  - Totem -> Vegetal, Orgânico (animal) ou Geológico
   */
  function checkMaterialAllowedForItem(item, mat) {
    if (!item || !mat) return { ok: false, reason: "Item ou material inválido." };
    if (Array.isArray(item.allowedMaterialFamilies) && item.allowedMaterialFamilies.length > 0) {
      if (!item.allowedMaterialFamilies.includes(mat.family)) {
        const allowedTxt = item.allowedMaterialFamilies.join(", ");
        return {
          ok: false,
          reason: `${item.name} aceita somente materiais das famílias: ${allowedTxt} (${mat.name} é ${mat.family}).`
        };
      }
    }
    return { ok: true, reason: "" };
  }

  /**
   * Lista as modificações compatíveis com Focos de Conjuração (PDF Págs. 164–166).
   */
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

  function checkModAllowedForFocus(modId, appliedMods) {
    if (!FOCUS_COMPATIBLE_MOD_IDS.includes(modId)) {
      return {
        ok: false,
        reason: "Modificação incompatível com Focos de Conjuração (consulte Págs. 164–166 do Guia)."
      };
    }
    if (modId === "desacoplamento") {
      const hasAmalgama = Array.isArray(appliedMods) && appliedMods.some((x) => x.id === "amalgama");
      if (!hasAmalgama) {
        return { ok: false, reason: "Desacoplamento exige que o Foco possua a modificação Amálgama." };
      }
    }
    return { ok: true, reason: "" };
  }

  /**
   * Extrai todos os efeitos relevantes de 1 a 4 materiais para um Foco de Conjuração
   * (escopos "Focos", "Geral" e "Material Vivo").
   */
  function getFocusMaterialEffects(materialIds) {
    const matApi = global.GRIMORIO_MATERIAIS;
    if (!matApi) return [];
    const ids = Array.isArray(materialIds) && materialIds.length ? materialIds : ["pedra"];
    const out = [];
    ids.forEach((id) => {
      const mat = matApi.getById(id);
      if (!mat) return;
      (mat.effects || []).forEach((ef) => {
        if (ef.scope === "Focos" || ef.scope === "Geral" || ef.scope === "Material Vivo") {
          out.push({
            materialId: mat.id,
            materialName: mat.name,
            tier: mat.tier,
            scope: ef.scope,
            text: ef.text,
            isFocusSpecific: ef.scope === "Focos"
          });
        }
      });
    });
    return out;
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DE MUNIÇÕES COM MATERIAIS & MODIFICAÇÃO ÚNICA (Págs. 159–160, 169, 171)
     -------------------------------------------------------------------------- */
  const AMMO_CRAFT_TYPES = [
    {
      id: "flecha",
      name: "Flechas",
      singular: "Flecha",
      packQty: 20,
      packCostPo: 1,
      unitPdePo: 0.05,     // 1 po / 20 unidades (Pág. 159)
      baseWeightKg: 0.1,
      damageType: "Perfurante",
      compatibleWeapons: "Arcos (Curto, Longo, Composto, Colossal)"
    },
    {
      id: "virote",
      name: "Virotes",
      singular: "Virote",
      packQty: 20,
      packCostPo: 1,
      unitPdePo: 0.05,
      baseWeightKg: 0.1,
      damageType: "Perfurante",
      compatibleWeapons: "Bestas (Leve, de Mão, Dupla, Repetição, Automática, Pesada, Colossal)"
    },
    {
      id: "bala",
      name: "Balas (Metal/Pedra)",
      singular: "Bala",
      packQty: 20,
      packCostPo: 1,
      unitPdePo: 0.05,
      baseWeightKg: 0.75,
      damageType: "Perfurante/Concussão",
      compatibleWeapons: "Funda, Estilingue e Armas de Fogo"
    },
    {
      id: "agulha",
      name: "Agulhas de Zarabatana",
      singular: "Agulha",
      packQty: 50,
      packCostPo: 1,
      unitPdePo: 0.02,     // 1 po / 50 unidades (Pág. 159)
      baseWeightKg: 0.05,
      damageType: "Perfurante",
      compatibleWeapons: "Zarabatana"
    }
  ];

  // Tabela oficial da Página 171: Tempo por lote de 2d4 unidades
  const AMMO_CRAFT_HOURS_BY_TIER = {
    D: 1,
    C: 1,
    B: 6,
    A: 12,
    S: 24
  };

  function getAmmoCraftType(id) {
    return AMMO_CRAFT_TYPES.find((a) => a.id === id) || AMMO_CRAFT_TYPES[0];
  }

  /**
   * Calcula custo e tempo para forjar lotes de Munição em Material Especial (+ até 1 Modificação).
   * Regra da Pág. 171:
   *   - Cada lote produz 2d4 unidades (média 5; paga-se o equivalente a 4 munições)
   *   - Pág. 159: Nenhuma munição pode ter duas modificações ao mesmo tempo (máx. 1).
   *   - Pág. 169: Munições de material especial aplicam o bônus/penalidade do material
   *     APENAS NO DANO (enquanto a arma de munição aplica o bônus apenas no ataque).
   */
  function calcAmmoMaterialOrder(cfg) {
    const o = cfg || {};
    const ammoType = getAmmoCraftType(o.ammoTypeId);
    const matApi = global.GRIMORIO_MATERIAIS;
    const rulesApi = global.GRIMORIO_REGRAS;
    const mat = matApi ? matApi.getById(o.materialId || "ferro") : { id: "ferro", name: "Ferro", tier: "C", costMult: 1, bonus: 0, hardness: "d6" };
    const ammoMod = (rulesApi && rulesApi.AMMO_MODS_DB)
      ? (rulesApi.AMMO_MODS_DB.find((m) => m.id === o.ammoModId) || rulesApi.AMMO_MODS_DB[0])
      : { id: "comum", name: "Munição Comum", costPo: 0, qtyPerCost: 1 };

    const batches = Math.max(1, Math.min(20, parseInt(o.batches, 10) || 1));
    const isColossal = Boolean(o.isColossal);
    const supplied = Boolean(o.supplied);
    const hasHelper = Boolean(o.hasHelper);
    const isHaste = Boolean(o.isHaste);
    const feePct = Math.max(0, Number(o.serviceFeePct) || 0);

    // Paga equivalente a 4 unidades por lote (2d4 produzidas)
    const paidUnits = batches * 4;
    const rawMaterialCostPerBatch = Math.max(1, Math.ceil(4 * ammoType.unitPdePo * mat.costMult * (isColossal ? 2 : 1)));
    let materialCostTotal = rawMaterialCostPerBatch * batches;
    if (supplied) materialCostTotal = Math.max(1, Math.ceil(materialCostTotal * 0.5));

    // Custo da modificação única opcional (sobre as 4 unidades pagas por lote)
    let modCostTotal = 0;
    if (ammoMod && ammoMod.id !== "comum" && ammoMod.costPo > 0) {
      const unitModCost = ammoMod.costPo / Math.max(1, ammoMod.qtyPerCost || 1);
      modCostTotal = Math.ceil(paidUnits * unitModCost);
    }

    const subtotal = materialCostTotal + modCostTotal;
    const feePo = Math.round(subtotal * (feePct / 100));
    const totalCostPo = subtotal + feePo;

    let hours = (AMMO_CRAFT_HOURS_BY_TIER[mat.tier] || 1) * batches;
    if (hasHelper) hours = Math.max(1, Math.ceil(hours / 2));
    if (isHaste) hours = Math.max(1, Math.ceil(hours / 2));

    const effectiveDmgBonus = Math.max(-5, Math.min(3, (mat.bonus || 0) - (isHaste ? 1 : 0)));

    return {
      ammoType,
      mat,
      ammoMod,
      batches,
      paidUnits,
      isColossal,
      materialCostTotal,
      modCostTotal,
      feePo,
      totalCostPo,
      hours,
      days: Number((hours / 8).toFixed(1)),
      effectiveDmgBonus,
      diceExpr: `${batches * 2}d4`
    };
  }

  /**
   * Rola a quantidade produzida em N lotes (2d4 por lote) usando o GRIMORIO_RNG (CSPRNG).
   */
  function rollAmmoBatchYield(batches) {
    const count = Math.max(1, parseInt(batches, 10) || 1) * 2;
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDice === "function") {
      return global.GRIMORIO_RNG.rollDice(count, 4);
    }
    let total = 0;
    const rolls = [];
    for (let i = 0; i < count; i++) {
      const r = Math.floor(Math.random() * 4) + 1;
      rolls.push(r);
      total += r;
    }
    return { total, rolls };
  }

  /**
   * Retorna os efeitos mecânicos e descritivos de um Material aplicado em Munições
   * (usado na Oficina NPC e na Arena Bestiária).
   */
  function getAmmoMaterialEffects(materialId) {
    const matApi = global.GRIMORIO_MATERIAIS;
    if (!matApi) return null;
    const mat = matApi.getById(materialId || "ferro");
    if (!mat) return null;

    const relevantEffects = (mat.effects || []).filter(
      (ef) => ef.scope === "Munições" || ef.scope === "Armas" || ef.scope === "Geral"
    );

    return {
      mat,
      dmgBonus: mat.bonus || 0,
      flags: mat.flags || {},
      ignoresNonMagic: mat.tier === "S" || Boolean(mat.flags && mat.flags.ignoreNonMagic),
      effects: relevantEffects
    };
  }

  // Registra imediatamente os 12 Focos no catálogo global
  registerAllFocuses();

  /* --------------------------------------------------------------------------
     EXPORTAÇÃO NO ESCOPO GLOBAL DO GRIMÓRIO
     -------------------------------------------------------------------------- */
  global.GRIMORIO_FOCOS_MUNICOES = {
    FOCUS_LIST,
    FOCUS_BY_ID,
    FOCUS_COMPATIBLE_MOD_IDS,
    AMMO_CRAFT_TYPES,
    AMMO_CRAFT_HOURS_BY_TIER,
    isFocus,
    checkMaterialAllowedForItem,
    checkModAllowedForFocus,
    getFocusMaterialEffects,
    getAmmoCraftType,
    calcAmmoMaterialOrder,
    rollAmmoBatchYield,
    getAmmoMaterialEffects
  };
})(window);