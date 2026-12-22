/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 76: 5 ARTESÃOS NPC CANÔNICOS (v3.0)
   Arquivo: data/oficina/artesaos-npc.js
   Dependências (lidas dinamicamente):
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Conteúdo (100% fiel à Oficina NPC v3.0 — Fix B8):
     - 5 Artesãos NPC canônicos com 1 nível de Forjador cada (Adrik Pedraferro,
       Brenna Folhaluz, Alton Faiscafina, Aella Courofirme e Taurog Forjassangue)
     - Validadores `canNpcWorkMaterial`, `canNpcApplyMod` e `canNpcEnchant`
     - Fábrica `createCustomArtisan` e cópia segura `getDefaultArtisansCopy`
       para o editor do Modo Mestre
   ============================================================================ */

(function (global) {
  "use strict";

  const ENCHANT_RANK = {
    comum: 1,
    incomum: 2,
    raro: 3,
    muito_raro: 4,
    lendario: 5
  };

  const DEFAULT_ARTISANS = [
    {
      id: "adrik",
      name: "Adrik Pedraferro",
      title: "Mestre Ferreiro da Bigorna Rubra",
      race: "Anão da Montanha",
      spriteKey: "adrik",
      sprite: "adrik",
      enabled: true,
      forgerLevel: 1,
      pde: 6,
      specialty: "Metal",
      families: ["Metal"],
      maxTiers: ["D", "C", "B", "A"],
      maxTier: "A",
      serviceFeePct: 0,
      canModify: true,
      canEnchant: true,
      maxEnchantRarity: "incomum",
      canRepair: true,
      canSellAmmo: true,
      canSellPowder: true,
      stockMaterialIds: null,
      quote: "“Aço bem temperado nunca trai a mão que o segura. Traga o minério ou pague pelo meu suor.”",
      desc: "Especialista em ligas metálicas (Tiers D–A), armas pesadas, armaduras, escudos, ferramentas e modificações estruturais."
    },
    {
      id: "brenna",
      name: "Brenna Folhaluz",
      title: "Entalhadora do Bosque Prateado",
      race: "Elfa da Floresta",
      spriteKey: "brenna",
      sprite: "brenna",
      enabled: true,
      forgerLevel: 1,
      pde: 5,
      specialty: "Vegetal",
      families: ["Vegetal"],
      maxTiers: ["D", "C", "B", "A"],
      maxTier: "A",
      serviceFeePct: 5,
      canModify: true,
      canEnchant: true,
      maxEnchantRarity: "raro",
      canRepair: true,
      canSellAmmo: true,
      canSellPowder: false,
      stockMaterialIds: null,
      quote: "“A madeira guarda a memória da floresta. Com StarWood, até a flecha canta sob o luar.”",
      desc: "Mestra em madeiras nobres, plantas vivas, arcos, bordões, instrumentos musicais, focos druídicos e encantamentos até Raro."
    },
    {
      id: "alton",
      name: "Alton Faiscafina",
      title: "Lapidador & Engenheiro de Precisão",
      race: "Halfling",
      spriteKey: "alton",
      sprite: "alton",
      enabled: true,
      forgerLevel: 1,
      pde: 7,
      specialty: "Geológico",
      families: ["Geológico", "Metal"],
      maxTiers: ["D", "C", "B", "A"],
      maxTier: "A",
      serviceFeePct: 10,
      canModify: true,
      canEnchant: true,
      maxEnchantRarity: "muito_raro",
      canRepair: true,
      canSellAmmo: true,
      canSellPowder: true,
      stockMaterialIds: null,
      quote: "“Cristal, pólvora e engrenagem: se não explodiu na bancada, vai funcionar perfeitamente no campo!”",
      desc: "Especialista em gemas, cristais arcanos, armas de fogo, 11 pólvoras, carregadores de besta e encantamentos até Muito Raro."
    },
    {
      id: "aella",
      name: "Aella Courofirme",
      title: "Mestra Coureira & Caçadora de Escamas",
      race: "Humana",
      spriteKey: "aella",
      sprite: "aella",
      enabled: true,
      forgerLevel: 1,
      pde: 5,
      specialty: "Orgânico",
      families: ["Orgânico"],
      maxTiers: ["D", "C", "B", "A"],
      maxTier: "A",
      serviceFeePct: 0,
      canModify: true,
      canEnchant: false,
      maxEnchantRarity: null,
      canRepair: true,
      canSellAmmo: true,
      canSellPowder: false,
      stockMaterialIds: null,
      quote: "“Se você conseguiu abater a fera, eu transformo a carapaça dela em armadura que salva sua pele.”",
      desc: "Especialista em quitina, ossos, corais, peles e escamas de monstros (ND 0–17) para armaduras leves/médias e armas orgânicas."
    },
    {
      id: "taurog",
      name: "Taurog Forjassangue",
      title: "Grão-Forjador da Fornalha Estelar",
      race: "Minotauro",
      spriteKey: "taurog",
      sprite: "taurog",
      enabled: false, // Oculto até o Mestre liberar na campanha (Zero-Spoiler de Tier S/SS)
      forgerLevel: 1,
      pde: 10,
      specialty: "Todos",
      families: ["Metal", "Vegetal", "Geológico", "Orgânico"],
      maxTiers: ["D", "C", "B", "A", "S"],
      maxTier: "SS",
      serviceFeePct: 20,
      canModify: true,
      canEnchant: true,
      maxEnchantRarity: "lendario",
      canRepair: true,
      canSellAmmo: true,
      canSellPowder: true,
      stockMaterialIds: null,
      quote: "“Traga-me Adamante, StarMetal ou os ossos de um titã — e forjarei um nome que sobreviverá aos reinos.”",
      desc: "Grão-Forjador lendário capaz de fundir ligas Tier S/SS/SA, trabalhar todas as 4 famílias e selar encantamentos até Lendário."
    }
  ];

  function deepClone(obj) {
    try { return JSON.parse(JSON.stringify(obj)); } catch (_) { return obj; }
  }

  function getDefaultArtisansCopy() {
    return deepClone(DEFAULT_ARTISANS);
  }

  function createCustomArtisan(overrides) {
    const o = overrides || {};
    const id = o.id || `npc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
    const maxTiers = Array.isArray(o.maxTiers) && o.maxTiers.length ? o.maxTiers.slice() : ["D", "C", "B"];
    const families = Array.isArray(o.families) && o.families.length ? o.families.slice() : ["Metal"];

    return {
      id,
      name: o.name || "Novo Artesão NPC",
      title: o.title || "Forjador da Guilda",
      race: o.race || "Humano",
      spriteKey: o.spriteKey || o.sprite || "adrik",
      sprite: o.sprite || o.spriteKey || "adrik",
      enabled: o.enabled !== false,
      forgerLevel: 1,
      pde: Math.max(1, Number(o.pde) || 5),
      specialty: o.specialty || families[0],
      families,
      maxTiers,
      maxTier: o.maxTier || maxTiers[maxTiers.length - 1] || "B",
      serviceFeePct: Math.max(0, Number(o.serviceFeePct) || 0),
      canModify: o.canModify !== false,
      canEnchant: Boolean(o.canEnchant),
      maxEnchantRarity: o.canEnchant ? (o.maxEnchantRarity || "incomum") : null,
      canRepair: o.canRepair !== false,
      canSellAmmo: o.canSellAmmo !== false,
      canSellPowder: Boolean(o.canSellPowder),
      stockMaterialIds: Array.isArray(o.stockMaterialIds) ? o.stockMaterialIds.slice() : null,
      quote: o.quote || "“Diga o que precisa e vejamos o que cabe na bigorna.”",
      desc: o.desc || "Artesão personalizado cadastrado pelo Mestre."
    };
  }

  /* --------------------------------------------------------------------------
     VALIDADORES CANÔNICOS DA OFICINA NPC v3.0
     -------------------------------------------------------------------------- */
  function canNpcWorkMaterial(npc, mat) {
    if (!npc || !mat) return { ok: false, reason: "Artesão ou material inválido." };
    if (!npc.enabled && !(global.LIVRO_ALMA_STORE && global.LIVRO_ALMA_STORE.isGmUnlocked())) {
      return { ok: false, reason: `${npc.name} não está disponível nesta região.` };
    }

    const families = Array.isArray(npc.families) ? npc.families : ["Metal"];
    if (!families.includes(mat.family)) {
      return { ok: false, reason: `${npc.name} trabalha apenas com: ${families.join(", ")} (${mat.name} é ${mat.family}).` };
    }

    const tiers = Array.isArray(npc.maxTiers) ? npc.maxTiers : ["D", "C"];
    if (!tiers.includes(mat.tier)) {
      return { ok: false, reason: `${npc.name} domina até ${tiers.join("/")}; não trabalha materiais Tier ${mat.tier}.` };
    }

    if (Array.isArray(npc.stockMaterialIds) && npc.stockMaterialIds.length > 0 && !npc.stockMaterialIds.includes(mat.id)) {
      return { ok: false, reason: `${npc.name} não possui estoque nem ferramental liberado para ${mat.name}.` };
    }

    return { ok: true, reason: "" };
  }

  function canNpcApplyMod(npc, modId) {
    if (!npc) return { ok: false, reason: "Selecione um Artesão NPC." };
    if (!npc.canModify) return { ok: false, reason: `${npc.name} não realiza modificações estruturais.` };
    if (!modId) return { ok: false, reason: "Selecione uma modificação." };
    return { ok: true, reason: "" };
  }

  function canNpcEnchant(npc, rarityId) {
    if (!npc) return { ok: false, reason: "Selecione um Artesão NPC." };
    if (!npc.canEnchant || !npc.maxEnchantRarity) {
      return { ok: false, reason: `${npc.name} não realiza rituais de encantamento.` };
    }
    const maxR = ENCHANT_RANK[npc.maxEnchantRarity] || 0;
    const reqR = ENCHANT_RANK[rarityId] || 99;
    if (reqR > maxR) {
      return { ok: false, reason: `${npc.name} encanta somente até a raridade ${npc.maxEnchantRarity.replace("_", " ")}.` };
    }
    return { ok: true, reason: "" };
  }

  global.GRIMORIO_NPCS_MONSTROS = {
    ARTISANS: DEFAULT_ARTISANS,
    ARTESAOS: DEFAULT_ARTISANS,
    NPCS: DEFAULT_ARTISANS,
    ENCHANT_RANK,
    getDefaultArtisansCopy,
    createCustomArtisan,
    canNpcWorkMaterial,
    canNpcApplyMod,
    canNpcEnchant
  };
})(window);
