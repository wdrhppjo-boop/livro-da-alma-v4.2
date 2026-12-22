/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 21: REGISTRADOR DE ORIGENS & OFÍCIOS
   Arquivo: data/origens/registro-origens.js
   Dependências: Nenhuma (carregado antes de antecedentes.js e
                 ferramentas-instrumentos.js)
   Responsabilidades:
     - Centralizar e normalizar Antecedentes (Origens 5.5e), Ferramentas e
       Instrumentos Musicais sob `LIVRO_ALMA_ORIGENS`
     - Expor regras oficiais de Ferramenta × Família de Material e CD base de
       Forja do jogador (Tiers D e C)
     - Fornecer fábrica `createPhysicalToolItem()` para instanciar ferramentas
       e instrumentos físicos diretamente no Inventário (Fix B2.5)
     - Resolver equipamentos e escolhas de criação de qualquer Origem
   ============================================================================ */

(function (global) {
  "use strict";

  const BACKGROUNDS_LIST = [];
  const BACKGROUNDS_BY_ID = {};
  const BACKGROUNDS_BY_NORM_NAME = {};

  const TOOLS_LIST = [];
  const INSTRUMENTS_LIST = [];
  const ALL_GEAR_LIST = [];
  const GEAR_BY_ID = {};
  const GEAR_BY_NORM_NAME = {};

  const ALL_MATERIAL_FAMILIES = ["Metal", "Vegetal", "Geológico", "Orgânico"];

  // Restrição oficial Ferramenta × Família de Material (Forja do Jogador)
  const MATERIAL_FORGE_TOOL_REQUIREMENTS = {
    "Metal":     { toolIds: ["ferramentas_ferreiro"], label: "Ferramentas de Ferreiro" },
    "Vegetal":   { toolIds: ["ferramentas_carpinteiro", "ferramentas_entalhador"], label: "Ferramentas de Carpinteiro ou Entalhador" },
    "Geológico": { toolIds: ["ferramentas_joalheiro"], label: "Ferramentas de Joalheiro" },
    "Orgânico":  { toolIds: ["ferramentas_coureiro"], label: "Ferramentas de Coureiro" }
  };

  // Tabela base de CD para forja de materiais pelo jogador (Artífice reduz pelo BP)
  const FORGE_MATERIAL_BASE_DC = {
    D: 12,
    C: 15,
    B: 18,
    A: 22,
    S: 26
  };

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return obj;
    }
  }

  /* --------------------------------------------------------------------------
     1. REGISTRO DE ANTECEDENTES / ORIGENS 5.5e
     -------------------------------------------------------------------------- */
  function normalizeBackground(raw) {
    const id = norm(raw.id || raw.name || "origem").replace(/[^a-z0-9_]+/g, "_");
    const fixedTools = Array.isArray(raw.toolProfsFixed)
      ? raw.toolProfsFixed.slice()
      : (raw.tool ? [raw.tool] : []);

    return {
      id,
      name: raw.name || "Origem",
      enName: raw.enName || "",
      source: raw.source || "PHB 2024",
      icon: raw.icon || "📜",
      flavor: raw.flavor || "",
      attrs: Array.isArray(raw.attrs) && raw.attrs.length ? raw.attrs.slice() : ["FOR", "DES", "CON"],
      originFeat: raw.originFeat || "",
      originFeatId: raw.originFeatId || null,
      skills: Array.isArray(raw.skills) ? raw.skills.slice() : [],
      skillChoice: raw.skillChoice ? deepClone(raw.skillChoice) : null,
      tool: raw.tool || fixedTools[0] || null,
      toolProfsFixed: fixedTools,
      toolProfsChoice: raw.toolProfsChoice ? deepClone(raw.toolProfsChoice) : null,
      gold: Number(raw.gold) || 50,
      equipmentPack: raw.equipmentPack
        ? {
            goldPo: Number(raw.equipmentPack.goldPo) || 0,
            items: Array.isArray(raw.equipmentPack.items) ? deepClone(raw.equipmentPack.items) : []
          }
        : { goldPo: Number(raw.gold) || 50, items: [] }
    };
  }

  function registerBackgrounds(entries) {
    let count = 0;
    (entries || []).forEach((raw) => {
      if (!raw || !(raw.id || raw.name)) return;
      const bg = normalizeBackground(raw);
      const idx = BACKGROUNDS_LIST.findIndex((x) => x.id === bg.id);
      if (idx >= 0) BACKGROUNDS_LIST[idx] = bg;
      else BACKGROUNDS_LIST.push(bg);
      BACKGROUNDS_BY_ID[bg.id] = bg;
      BACKGROUNDS_BY_NORM_NAME[norm(bg.name)] = bg;
      if (bg.enName) BACKGROUNDS_BY_NORM_NAME[norm(bg.enName)] = bg;
      count++;
    });
    return count;
  }

  /* --------------------------------------------------------------------------
     2. REGISTRO DE FERRAMENTAS & INSTRUMENTOS MUSICAIS
     -------------------------------------------------------------------------- */
  function normalizeToolOrInstrument(raw, isInstrument) {
    const id = norm(raw.id || raw.name || "ferramenta").replace(/[^a-z0-9_]+/g, "_");
    const kind = isInstrument ? "instrument" : "tool";
    return {
      id,
      name: raw.name || "Ferramenta",
      enName: raw.enName || "",
      kind,
      category: raw.category || (isInstrument ? "Instrumento" : "Artesão"),
      costPo: Number(raw.costPo) || (isInstrument ? 75 : 5),
      weightKg: Number(raw.weightKg) || 1,
      allowedMaterialFamilies: Array.isArray(raw.allowedMaterialFamilies) && raw.allowedMaterialFamilies.length
        ? raw.allowedMaterialFamilies.slice()
        : (isInstrument ? ALL_MATERIAL_FAMILIES.slice() : ["Metal"]),
      forgesFamily: raw.forgesFamily || null,
      utilizeCD: Number(raw.utilizeCD) || 10,
      attr: raw.attr || (isInstrument ? "CAR" : "DES"),
      spriteType: raw.spriteType || (isInstrument ? "focus_wand" : "hammer"),
      desc: raw.desc || ""
    };
  }

  function registerTools(entries) {
    let count = 0;
    (entries || []).forEach((raw) => {
      if (!raw || !(raw.id || raw.name)) return;
      const item = normalizeToolOrInstrument(raw, false);
      const idx = TOOLS_LIST.findIndex((x) => x.id === item.id);
      if (idx >= 0) TOOLS_LIST[idx] = item;
      else TOOLS_LIST.push(item);

      const allIdx = ALL_GEAR_LIST.findIndex((x) => x.id === item.id);
      if (allIdx >= 0) ALL_GEAR_LIST[allIdx] = item;
      else ALL_GEAR_LIST.push(item);

      GEAR_BY_ID[item.id] = item;
      GEAR_BY_NORM_NAME[norm(item.name)] = item;
      count++;
    });
    return count;
  }

  function registerInstruments(entries) {
    let count = 0;
    (entries || []).forEach((raw) => {
      if (!raw || !(raw.id || raw.name)) return;
      const item = normalizeToolOrInstrument(raw, true);
      const idx = INSTRUMENTS_LIST.findIndex((x) => x.id === item.id);
      if (idx >= 0) INSTRUMENTS_LIST[idx] = item;
      else INSTRUMENTS_LIST.push(item);

      const allIdx = ALL_GEAR_LIST.findIndex((x) => x.id === item.id);
      if (allIdx >= 0) ALL_GEAR_LIST[allIdx] = item;
      else ALL_GEAR_LIST.push(item);

      GEAR_BY_ID[item.id] = item;
      GEAR_BY_NORM_NAME[norm(item.name)] = item;
      count++;
    });
    return count;
  }

  /* --------------------------------------------------------------------------
     3. CONSULTAS, FILTROS & FÁBRICA DE ITENS FÍSICOS (FIX B2.5)
     -------------------------------------------------------------------------- */
  function getBackgroundById(id) {
    if (!id) return null;
    return BACKGROUNDS_BY_ID[id] || BACKGROUNDS_BY_ID[norm(id)] || BACKGROUNDS_BY_NORM_NAME[norm(id)] || null;
  }

  function getToolById(id) {
    if (!id) return null;
    return GEAR_BY_ID[id] || GEAR_BY_ID[norm(id)] || GEAR_BY_NORM_NAME[norm(id)] || null;
  }

  function getToolsByCategory(cat) {
    if (!cat || cat === "all") return ALL_GEAR_LIST.slice();
    if (cat === "Artesão") return TOOLS_LIST.filter((t) => t.category === "Artesão");
    if (cat === "Especial") return TOOLS_LIST.filter((t) => t.category === "Especial");
    if (cat === "Ferramenta") return TOOLS_LIST.slice();
    if (cat === "Instrumento") return INSTRUMENTS_LIST.slice();
    if (cat === "ArtesãoOuInstrumento") {
      return TOOLS_LIST.filter((t) => t.category === "Artesão").concat(INSTRUMENTS_LIST);
    }
    return ALL_GEAR_LIST.slice();
  }

  function isInstrumentId(id) {
    const obj = getToolById(id);
    return Boolean(obj && obj.kind === "instrument");
  }

  /**
   * Cria um objeto de item pronto para `store.addItemToInventory()` representando
   * uma Ferramenta ou Instrumento Musical físico real (Fix B2.5).
   */
  function createPhysicalToolItem(toolOrInstId, opts) {
    const def = getToolById(toolOrInstId);
    if (!def) return null;
    const o = opts || {};
    const isInst = def.kind === "instrument";
    const materialId = o.materialId || (isInst ? "carvalho" : "ferro");

    return {
      name: o.customName || def.name,
      category: "tool",
      subType: isInst ? "instrument" : "tool",
      toolId: isInst ? null : def.id,
      instrumentId: isInst ? def.id : null,
      materialId,
      qty: Math.max(1, parseInt(o.qty, 10) || 1),
      weightKg: Number(o.weightKg != null ? o.weightKg : def.weightKg) || 1,
      valuePo: Number(o.valuePo != null ? o.valuePo : def.costPo) || 5,
      nonStackable: true,
      containerId: o.containerId || "cont_mochila",
      desc: o.desc || def.desc || (
        isInst
          ? `Instrumento Musical (Atuação/Foco de Bardo • PDE base ${def.costPo} po).`
          : `Ferramenta de ${def.category} (${def.attr} • CD Utilizar ${def.utilizeCD}).`
      )
    };
  }

  /**
   * Resolve a lista concreta de itens físicos e moedas do pacote de uma Origem,
   * substituindo marcadores `fromChoice: "bg_tool"` pela ferramenta/instrumento
   * realmente selecionado pelo jogador na criação (Fix B2.5).
   */
  function resolveBackgroundEquipment(bgId, chosenToolId, useWealthOnly) {
    const bg = getBackgroundById(bgId);
    if (!bg) return { goldPo: 50, items: [] };
    if (useWealthOnly) {
      return { goldPo: Number(bg.gold) || 50, items: [] };
    }

    const pack = bg.equipmentPack || { goldPo: bg.gold || 50, items: [] };
    const resolvedItems = [];

    (pack.items || []).forEach((it) => {
      if (!it) return;
      if (it.fromChoice === "bg_tool") {
        const picked = createPhysicalToolItem(chosenToolId || bg.tool);
        if (picked) resolvedItems.push(picked);
        return;
      }
      if (it.toolId || it.instrumentId) {
        const physical = createPhysicalToolItem(it.toolId || it.instrumentId, {
          customName: it.name,
          qty: it.qty,
          weightKg: it.weightKg
        });
        if (physical) {
          resolvedItems.push(physical);
          return;
        }
      }
      resolvedItems.push(deepClone(it));
    });

    return {
      goldPo: Number(pack.goldPo) || 0,
      items: resolvedItems
    };
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ORIGENS v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ORIGENS = {
    ALL_MATERIAL_FAMILIES,
    MATERIAL_FORGE_TOOL_REQUIREMENTS,
    FORGE_MATERIAL_BASE_DC,
    BACKGROUNDS_55E: BACKGROUNDS_LIST,
    BACKGROUNDS_BY_ID,
    TOOLS_DB: TOOLS_LIST,
    INSTRUMENTS_DB: INSTRUMENTS_LIST,
    ALL_TOOLS_AND_INSTRUMENTS: ALL_GEAR_LIST,
    GEAR_BY_ID,

    registerBackgrounds,
    registerTools,
    registerInstruments,
    getAllBackgrounds: () => BACKGROUNDS_LIST.slice(),
    getBackgroundById,
    getToolById,
    getToolsByCategory,
    isInstrumentId,
    createPhysicalToolItem,
    resolveBackgroundEquipment
  };
})(window);
