/* ============================================================================
   LIVRO DA ALMA v5.0 — REGISTRADOR DA OFICINA NPC & ORBES TIPADOS
   Arquivo: data/oficina/registro-oficina.js
   Dependências (lidas dinamicamente):
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS, GRIMORIO_RNG)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/oficina/artesaos-npc.js (GRIMORIO_NPCS_MONSTROS)
     - data/oficina/focos-municoes.js (GRIMORIO_FOCOS_MUNICOES)
   Novidades v5.0:
     - Exposição dos 13 subtipos de Orbes (`ORB_CATEGORIES`) e helper
       `resolveItemOrbCategory()` integrado a `LIVRO_ALMA_ECONOMY`
     - `calcEnchantmentQuote()` inclui validação de subtipo de Orbe (categoria
       exata do item ou Universal) e suporte a Roupas & Vestes
   ============================================================================ */

(function (global) {
  "use strict";

  const ENCHANT_GOLD_ONLY_MULTIPLIER = 3;

  const CRAFT_TIME_TABLE = {
    D: 24,
    C: 24,
    B: 48,
    A: 96,
    S: 192
  };

  const ENCHANTMENT_RULES = [
    { id: "comum",      name: "Comum",      costPo: 50,    hours: 8,   reqMaterial: null,          reqLabel: "Qualquer Material / Tecido" },
    { id: "incomum",    name: "Incomum",    costPo: 200,   hours: 24,  reqMaterial: null,          reqLabel: "Qualquer Material / Tecido" },
    { id: "raro",       name: "Raro",       costPo: 2000,  hours: 80,  reqMaterial: ["starwood", "starstone", "starmetal"], reqLabel: "StarWood, StarStone ou StarMetal (ou Tecido Raro)" },
    { id: "muito_raro", name: "Muito Raro", costPo: 20000, hours: 200, reqMaterial: ["starstone", "starmetal"],             reqLabel: "StarStone ou StarMetal (ou Tecido Arcano)" },
    { id: "lendario",   name: "Lendário",   costPo: 50000, hours: 400, reqMaterial: ["starmetal"],                          reqLabel: "StarMetal (ou Fio Estelar p/ Vestes)" }
  ];

  const OIL_ITEM = {
    id: "oleo_linhaca_fervido",
    name: "Óleo de Linhaça Fervido",
    costPo: 1,
    usesPerBottle: 5,
    weightKg: 0.25,
    description: "Frasco com 5 usos. Protege armas, armaduras, escudos e ferramentas contra umidade/oxidação por 7 dias e anula o primeiro teste de desgaste causado por acerto crítico na semana."
  };

  const AMMO_BASE_DB = [
    { id: "flecha",  name: "Flechas (20 unid.)",        qty: 20, costPo: 1,    weightKg: 0.5,  note: "Munição padrão para Arcos." },
    { id: "virote",  name: "Virotes (20 unid.)",        qty: 20, costPo: 1,    weightKg: 0.75, note: "Munição padrão para Bestas." },
    { id: "bala",    name: "Balas de Fogo (10 unid.)",  qty: 10, costPo: 3,    weightKg: 0.5,  note: "Munição de chumbo para Armas de Fogo." },
    { id: "funda",   name: "Balas de Funda (20 unid.)", qty: 20, costPo: 0.04, weightKg: 0.75, note: "Pedras polidas para Funda e Estilingue." },
    { id: "agulha",  name: "Agulhas (50 unid.)",        qty: 50, costPo: 1,    weightKg: 0.5,  note: "Agulhas finas para Zarabatana." }
  ];

  const AMMO_MODS_DB = [
    { id: "comum",           name: "Comum (Sem Modificação)", qtyPerCost: 1,  costPo: 0,  summary: "Munição padrão sem alterações." },
    { id: "franco_atirador", name: "Munição Franco-Atirador", qtyPerCost: 5,  costPo: 5,  summary: "Dobra o alcance normal e longo do disparo (não aumenta dano)." },
    { id: "perfurante",      name: "Ponta Perfurante",        qtyPerCost: 5,  costPo: 10, summary: "+1 na jogada de ataque contra alvos usando Armadura Média ou Pesada." },
    { id: "larga",           name: "Ponta Larga (Corte)",     qtyPerCost: 5,  costPo: 10, summary: "Muda dano para Cortante e aplica +1 de dano contra alvos sem armadura." },
    { id: "cega",            name: "Ponta Cega (Concussão)",  qtyPerCost: 5,  costPo: 5,  summary: "Muda dano para Concussão e permite causar dano não letal à distância." },
    { id: "assobiadora",     name: "Munição Assobiadora",     qtyPerCost: 10, costPo: 5,  summary: "Emite assobio audível a até 90 m para sinais táticos ou distração." },
    { id: "luminosa",        name: "Munição Luminosa",        qtyPerCost: 5,  costPo: 15, summary: "Emite Luz Plena em 6 m (+6 m Penumbra) por 1 minuto onde cravar." },
    { id: "corda",           name: "Munição com Corda",       qtyPerCost: 1,  costPo: 5,  summary: "Permite prender corda fina (até 15 m) para travessias ou puxões leves." },
    { id: "frasco",          name: "Munição Porta-Frasco",    qtyPerCost: 2,  costPo: 15, summary: "Carrega 1 dose de veneno, ácido, água benta ou óleo que estoura no impacto." }
  ];

  const GUNPOWDER_DB = [
    { id: "negra",     name: "Pólvora Negra",     costPo10: 5,  summary: "Pólvora padrão de armas de fogo e bombas. Não funciona submersa." },
    { id: "poderosa",  name: "Pólvora Poderosa",  costPo10: 25, summary: "+1d4 de dano no tiro (empurra atirador 1,5 m se sem Coronha Reforçada) ou dobra área da bomba." },
    { id: "refinada",  name: "Pólvora Refinada",  costPo10: 30, summary: "Reduz em −1 a chance de Emperrado no disparo ou soma nível no dano da bomba." },
    { id: "elukiana",  name: "Pólvora Elukiana",  costPo10: 20, summary: "Dispara e explode normalmente debaixo d'água e sob chuva torrencial." },
    { id: "silente",   name: "Pólvora Silente",   costPo10: 25, summary: "Elimina o estrondo do disparo/pavio (audível apenas a 9 m)." },
    { id: "fumegante", name: "Pólvora Fumegante", costPo10: 15, summary: "Cria nuvem de fumaça opaca de 1,5 m ao redor do atirador ou no impacto." },
    { id: "luz",       name: "Pólvora de Luz",    costPo10: 20, summary: "Clarão intenso no impacto (ilumina 12 m e pode ofuscar alvos)." },
    { id: "vermelha",  name: "Pólvora Vermelha",  costPo10: 20, summary: "Converte dano para Fogo (+BP se já for Fogo)." },
    { id: "azul",      name: "Pólvora Azul",      costPo10: 20, summary: "Converte dano para Frio (+BP se já for Frio)." },
    { id: "amarela",   name: "Pólvora Amarela",   costPo10: 20, summary: "Converte dano para Elétrico (+BP se já for Elétrico)." },
    { id: "verde",     name: "Pólvora Verde",     costPo10: 20, summary: "Converte dano para Ácido (+BP se já for Ácido)." }
  ];

  const ORB_RARITY_LABELS = {
    comum:      "Orbe Comum",
    incomum:    "Orbe Incomum",
    raro:       "Orbe Raro",
    muito_raro: "Orbe Muito Raro",
    lendario:   "Orbe Lendário"
  };

  function getEconomy() {
    return global.LIVRO_ALMA_ECONOMY || null;
  }

  function resolveItemOrbCategory(invItem, catalogDef) {
    const econ = getEconomy();
    if (econ && typeof econ.resolveOrbCategoryForItem === "function") {
      return econ.resolveOrbCategoryForItem(invItem, catalogDef);
    }
    return "universal";
  }

  function formatOrbLabel(rarityId, categoryId) {
    const econ = getEconomy();
    if (econ && typeof econ.formatOrbLabel === "function") {
      return econ.formatOrbLabel(rarityId, categoryId);
    }
    return `${ORB_RARITY_LABELS[rarityId] || "Orbe"} (${categoryId || "universal"})`;
  }

  function syncRulesDefaults() {
    if (!global.GRIMORIO_REGRAS) global.GRIMORIO_REGRAS = {};
    const r = global.GRIMORIO_REGRAS;
    if (!r.CRAFT_TIME_TABLE) r.CRAFT_TIME_TABLE = CRAFT_TIME_TABLE;
    if (!Array.isArray(r.ENCHANTMENT_RULES) || !r.ENCHANTMENT_RULES.length) r.ENCHANTMENT_RULES = ENCHANTMENT_RULES;
    if (!r.OIL_ITEM) r.OIL_ITEM = OIL_ITEM;
    if (!Array.isArray(r.AMMO_BASE_DB) || !r.AMMO_BASE_DB.length) r.AMMO_BASE_DB = AMMO_BASE_DB;
    if (!Array.isArray(r.AMMO_MODS_DB) || !r.AMMO_MODS_DB.length) r.AMMO_MODS_DB = AMMO_MODS_DB;
    if (!Array.isArray(r.GUNPOWDER_DB) || !r.GUNPOWDER_DB.length) r.GUNPOWDER_DB = GUNPOWDER_DB;
  }

  syncRulesDefaults();

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") {
      return global.LIVRO_ALMA_STORE.rollDie(s);
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function getEnchantmentRule(rarityId) {
    const list = (global.GRIMORIO_REGRAS && global.GRIMORIO_REGRAS.ENCHANTMENT_RULES) || ENCHANTMENT_RULES;
    return list.find((e) => e.id === rarityId) || list[0];
  }

  function calcEnchantmentQuote(rarityId, opts) {
    const o = opts || {};
    const rule = getEnchantmentRule(rarityId);
    const hasOrb = Boolean(o.useEssenceOrb);
    const orbCategory = o.orbCategory || resolveItemOrbCategory(o.invItem, o.catalogDef);
    const feePct = Math.max(0, Number(o.serviceFeePct) || 0);
    const baseCost = hasOrb ? rule.costPo : (rule.costPo * ENCHANT_GOLD_ONLY_MULTIPLIER);
    const feePo = Math.round(baseCost * (feePct / 100));
    let hours = rule.hours;
    if (o.hasHelper) hours = Math.max(8, Math.ceil(hours / 2));
    if (o.isHaste) hours = Math.max(8, Math.ceil(hours / 2));

    return {
      rule,
      hasOrb,
      orbCategory,
      orbLabel: formatOrbLabel(rule.id, orbCategory),
      baseCost,
      feePo,
      totalCostPo: baseCost + feePo,
      hours,
      days: Number((hours / 8).toFixed(1))
    };
  }

  global.LIVRO_ALMA_OFICINA_DATA = {
    ENCHANT_GOLD_ONLY_MULTIPLIER,
    CRAFT_TIME_TABLE,
    ENCHANTMENT_RULES,
    OIL_ITEM,
    AMMO_BASE_DB,
    AMMO_MODS_DB,
    GUNPOWDER_DB,
    ORB_RARITY_LABELS,
    rollDie,
    syncRulesDefaults,
    getEnchantmentRule,
    resolveItemOrbCategory,
    formatOrbLabel,
    calcEnchantmentQuote,
    getOrbCategories: () => (getEconomy() ? getEconomy().ORB_CATEGORIES : {}),
    getOrbCategoryOrder: () => (getEconomy() ? getEconomy().ORB_CATEGORY_ORDER : []),
    getMaterialsApi: () => global.GRIMORIO_MATERIAIS || null,
    getModsApi: () => global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null,
    getArtisansApi: () => global.GRIMORIO_NPCS_MONSTROS || null,
    getFocosMunicoesApi: () => global.GRIMORIO_FOCOS_MUNICOES || null
  };
})(window);
