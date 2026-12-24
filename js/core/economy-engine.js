/* ============================================================================
   LIVRO DA ALMA v5.0 — MOTOR ECONÔMICO UNIFICADO & ORBES TIPADOS (65 ORBES)
   Arquivo: js/core/economy-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/armas/titulos-escudos.js (GRIMORIO_DEFESAS)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
   Novidades v5.0:
     - Reestruturação dos Orbes de Essência em 5 Raridades × 13 Subtipos:
       Universal (Coringa), 6 grupos de Armas, 3 pesos de Armadura (Leve,
       Média, Pesada), Escudos, Focos e Roupas & Vestes (Robes/Capas/Mantos)
     - Migração automática de orbes legados da v4.x (`{ incomum: 2 }`) para
       o subtipo `universal`, preservando 100% do estoque existente
     - Consumo inteligente (`consumeOrb`): consome primeiro o subtipo exato
       do equipamento e usa `universal` apenas como complemento/coringa
     - Preserva integralmente 5 moedas, troco automático, Calculadora Oficina
       NPC (Ajudante +50% taxa artesão / Entregador +15%) e Mercado de Viagem
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. TABELAS OFICIAIS DE MOEDAS, ORBES TIPADOS, MERCADO & EQUIPAMENTOS
     -------------------------------------------------------------------------- */
  const COIN_RATES = {
    pc: 1,
    pp: 10,
    pe: 50,
    po: 100,
    pl: 1000
  };

  const COIN_ORDER = ["pl", "po", "pe", "pp", "pc"];
  const CHANGE_ORDER = ["po", "pp", "pc"];
  const COIN_WEIGHT_KG_EACH = 0.01;

  const COIN_META = {
    pl: { id: "pl", short: "PL", name: "Platina", rate: 1000, badgeClass: "badge-steel" },
    po: { id: "po", short: "PO", name: "Ouro",    rate: 100,  badgeClass: "badge-gold" },
    pe: { id: "pe", short: "PE", name: "Electro", rate: 50,   badgeClass: "badge-arcane" },
    pp: { id: "pp", short: "PP", name: "Prata",   rate: 10,   badgeClass: "badge-ink" },
    pc: { id: "pc", short: "PC", name: "Cobre",   rate: 1,    badgeClass: "badge-wax" }
  };

  const ORB_ORDER = ["comum", "incomum", "raro", "muito_raro", "lendario"];

  const ORB_META = {
    comum:      { id: "comum",      name: "Orbe Comum",      tier: "C",  rarity: "Comum",      icon: "🔮", badgeClass: "badge-ink",     refPo: 50 },
    incomum:    { id: "incomum",    name: "Orbe Incomum",    tier: "B",  rarity: "Incomum",    icon: "🔮", badgeClass: "badge-emerald", refPo: 250 },
    raro:       { id: "raro",       name: "Orbe Raro",       tier: "A",  rarity: "Raro",       icon: "💎", badgeClass: "badge-steel",   refPo: 1500 },
    muito_raro: { id: "muito_raro", name: "Orbe Muito Raro", tier: "S",  rarity: "Muito Raro", icon: "✨", badgeClass: "badge-arcane",  refPo: 10000 },
    lendario:   { id: "lendario",   name: "Orbe Lendário",   tier: "SS", rarity: "Lendário",   icon: "👑", badgeClass: "badge-gold",    refPo: 50000 }
  };

  const ORB_CATEGORY_ORDER = [
    "universal",
    "espadas",
    "sutis",
    "haste",
    "corporais",
    "colossais",
    "distancia",
    "armaduras_leves",
    "armaduras_medias",
    "armaduras_pesadas",
    "escudos",
    "focos",
    "roupas"
  ];

  const ORB_CATEGORIES = {
    universal:         { id: "universal",         label: "Universal (Essência Pura)", short: "Universal",   icon: "🌟", shopTypes: ["arcano", "negro"],            desc: "Coringa raro — pode ser usado para encantar qualquer categoria de equipamento." },
    espadas:           { id: "espadas",           label: "Espadas",                   short: "Espadas",     icon: "⚔️", shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Espadas." },
    sutis:             { id: "sutis",             label: "Armas Sutis",               short: "Sutis",       icon: "🗡️", shopTypes: ["armeiro", "negro", "arcano"],    desc: "Exclusivo para Armas Sutis (adagas, rapieiras, cimitarras, etc.)." },
    haste:             { id: "haste",             label: "Armas de Haste",            short: "Haste",       icon: "🔱", shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Armas de Haste (lanças, alabardas, glaives, etc.)." },
    corporais:         { id: "corporais",         label: "Armas Corporais",           short: "Corporais",   icon: "🥊", shopTypes: ["armeiro", "negro", "arcano"],    desc: "Exclusivo para Armas Corporais (manoplas, soqueiras, garras, etc.)." },
    colossais:         { id: "colossais",         label: "Armas Colossais",           short: "Colossais",   icon: "🪓", shopTypes: ["ferreiro", "armeiro", "arcano"], desc: "Exclusivo para Armas Colossais (montantes, malhos, machados grandes, etc.)." },
    distancia:         { id: "distancia",         label: "Armas à Distância",         short: "Distância",   icon: "🏹", shopTypes: ["armeiro", "geral", "arcano"],    desc: "Exclusivo para Arcos, Bestas, Fundas e Armas de Fogo." },
    armaduras_leves:   { id: "armaduras_leves",   label: "Armaduras Leves",           short: "Arm. Leve",   icon: "🥋", shopTypes: ["armeiro", "geral", "arcano"],    desc: "Exclusivo para Armaduras Leves (acolchoada, couro, couro batido)." },
    armaduras_medias:  { id: "armaduras_medias",  label: "Armaduras Médias",          short: "Arm. Média",  icon: "🦺", shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Armaduras Médias (gibão, camisão, brunea, peitoral, meia-armadura)." },
    armaduras_pesadas: { id: "armaduras_pesadas", label: "Armaduras Pesadas",         short: "Arm. Pesada", icon: "🛡️", shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Armaduras Pesadas (cota de anéis, malha, talas, placas)." },
    escudos:           { id: "escudos",           label: "Escudos",                   short: "Escudos",     icon: "🔰", shopTypes: ["armeiro", "ferreiro", "arcano"], desc: "Exclusivo para Escudos." },
    focos:             { id: "focos",             label: "Focos de Conjuração",       short: "Focos",       icon: "🔮", shopTypes: ["arcano", "boticario"],           desc: "Exclusivo para Focos Arcanos, Druídicos e Símbolos Sagrados." },
    roupas:            { id: "roupas",            label: "Roupas & Vestes",           short: "Roupas",      icon: "🧥", shopTypes: ["arcano", "geral", "joalheiro"],  desc: "Exclusivo para Robes de Mago, Capas Élficas, Mantos, Botas e Trajes." }
  };

  const TRAVEL_MARKET_BUY_MULT = 1.5;
  const TRAVEL_MARKET_SELL_MULT = 0.5;

  const MARKET_PROFILES = {
    wizard_initial: {
      id: "wizard_initial",
      name: "Loja Inicial da Forja de Personagem",
      buyMult: 1.0,
      sellMult: 1.0,
      note: "Exclusivo da criação de personagem: compra e venda a 100% do valor de tabela."
    },
    travel_market: {
      id: "travel_market",
      name: "Mercado de Viagem (Praticidade)",
      buyMult: TRAVEL_MARKET_BUY_MULT,
      sellMult: TRAVEL_MARKET_SELL_MULT,
      note: "Compra por +50% do valor de tabela e venda por −50%. Lojas de grandes centros são interpretadas presencialmente na mesa."
    }
  };

  const WORKSHOP_RATES = {
    helperArtisanFeePct: 0.50,
    helperTimeMult: 0.50,
    hasteTimeMult: 0.50,
    courierFeePct: 0.15
  };

  const ADVENTURING_GEAR_DB = [
    { id: "gear_mochila",        name: "Mochila",                      category: "gear",       costPo: 2,    weightKg: 2.5,  desc: "Comporta até 35 kg de equipamento." },
    { id: "gear_saco_dormir",    name: "Saco de Dormir",               category: "gear",       costPo: 1,    weightKg: 3.5,  desc: "Descanso confortável ao relento." },
    { id: "gear_barraca",        name: "Barraca (2 pessoas)",          category: "gear",       costPo: 2,    weightKg: 10,   desc: "Abrigo portátil de lona resistente." },
    { id: "gear_corda_15m",      name: "Corda de Cânhamo (15 m)",      category: "gear",       costPo: 1,    weightKg: 2.5,  desc: "Corda resistente para escalada e amarração." },
    { id: "gear_corda_seda",     name: "Corda de Seda (15 m)",         category: "gear",       costPo: 10,   weightKg: 1.5,  desc: "Mais leve e resistente que a de cânhamo." },
    { id: "gear_arpeu",          name: "Arpéu (Gancho de Escalada)",   category: "gear",       costPo: 2,    weightKg: 2,    desc: "Gancho metálico para ancorar cordas." },
    { id: "gear_pe_cabra",       name: "Pé de Cabra",                  category: "gear",       costPo: 2,    weightKg: 2.5,  desc: "Concede Vantagem em testes de Força usando alavanca." },
    { id: "gear_tocha",          name: "Tocha",                        category: "consumable", costPo: 0.01, weightKg: 0.5,  desc: "Queima por 1 hora (Luz Plena 6 m + Penumbra 6 m)." },
    { id: "gear_lanterna_foco",  name: "Lanterna Furta-Fogo",          category: "gear",       costPo: 10,   weightKg: 1,    desc: "Cone de 18 m de Luz Plena (+18 m Penumbra) por 6h com óleo." },
    { id: "gear_lanterna_capuz", name: "Lanterna com Capuz",           category: "gear",       costPo: 5,    weightKg: 1,    desc: "Raio de 9 m de Luz Plena (+9 m Penumbra) por 6h com óleo." },
    { id: "gear_lampada",        name: "Lâmpada",                      category: "gear",       costPo: 0.5,  weightKg: 0.5,  desc: "Raio de 4,5 m de Luz Plena (+9 m Penumbra) por 6h." },
    { id: "gear_oleo_frasco",    name: "Óleo (Frasco)",                category: "consumable", costPo: 0.1,  weightKg: 0.5,  desc: "Combustível de lanterna ou arremesso inflamável." },
    { id: "gear_caixa_fogo",     name: "Caixa de Fogo (Pederneira)",   category: "gear",       costPo: 0.5,  weightKg: 0.5,  desc: "Acende tochas e fogueiras com 1 Ação." },
    { id: "gear_racoes_1d",      name: "Rações de Viagem (1 dia)",     category: "consumable", costPo: 0.5,  weightKg: 1,    desc: "Alimento seco suficiente para 1 dia de marcha." },
    { id: "gear_cantil",         name: "Cantil (2 litros)",            category: "gear",       costPo: 0.2,  weightKg: 2.5,  desc: "Armazena água potável para viagem." },
    { id: "gear_kit_socorros",   name: "Kit de Primeiros Socorros",    category: "consumable", costPo: 5,    weightKg: 1.5,  desc: "10 usos: estabiliza criatura a 0 PV sem teste de Medicina." },
    { id: "gear_algemas",        name: "Algemas",                      category: "gear",       costPo: 2,    weightKg: 3,    desc: "Prende criaturas Pequenas ou Médias (CD 20 p/ escapar)." },
    { id: "gear_corrente_3m",    name: "Corrente (3 m)",               category: "gear",       costPo: 5,    weightKg: 5,    desc: "Corrente de ferro de alta resistência." },
    { id: "gear_cadeado",        name: "Cadeado com Chave",            category: "gear",       costPo: 10,   weightKg: 0.5,  desc: "CD 15 com Ferramentas de Ladrão para abrir." },
    { id: "gear_esferas",        name: "Esferas de Metal (1.000)",     category: "consumable", costPo: 1,    weightKg: 1,    desc: "Cobre área de 3 m; TR DES CD 10 ou fica Caído." },
    { id: "gear_estrepes",       name: "Estrepes (Bolsa com 20)",      category: "consumable", costPo: 1,    weightKg: 1,    desc: "Cobre 1,5 m; TR DES CD 15 ou 1 dano perfurante e para." },
    { id: "gear_luneta",         name: "Luneta",                       category: "gear",       costPo: 1000, weightKg: 0.5,  desc: "Amplia objetos distantes em 2×." },
    { id: "gear_lupa",           name: "Lupa",                         category: "gear",       costPo: 100,  weightKg: 0.1,  desc: "Vantagem para avaliar itens pequenos ou detalhes minuciosos." },
    { id: "gear_espelho",        name: "Espelho de Aço",               category: "gear",       costPo: 5,    weightKg: 0.25, desc: "Permite espiar esquinas e refletir luz." },
    { id: "gear_bolsa_comp",     name: "Bolsa de Componentes",         category: "gear",       costPo: 25,   weightKg: 1,    desc: "Substitui componentes materiais sem custo listado." },
    { id: "gear_grimorio_vazio", name: "Grimório em Branco",           category: "gear",       costPo: 50,   weightKg: 1.5,  desc: "100 páginas de pergaminho encadernado para magias." },
    { id: "gear_kit_escalada",   name: "Kit de Escalada",              category: "gear",       costPo: 25,   weightKg: 6,    desc: "Pítons, luvas e arreio: impede queda acima de 7,5 m do ponto fixo." },
    { id: "gear_traje_viajante", name: "Traje de Viajante",            category: "clothing",   costPo: 2,    weightKg: 2,    desc: "Roupas resistentes para estrada e clima variado (encantável com Orbe de Roupas)." },
    { id: "gear_traje_fino",     name: "Traje Fino",                   category: "clothing",   costPo: 15,   weightKg: 3,    desc: "Vestimenta elegante para cortes (base p/ Robes e Mantos encantados)." },
    { id: "gear_robe_simples",   name: "Robe de Conjurador (Base)",    category: "clothing",   costPo: 10,   weightKg: 2,    desc: "Robe amplo de tecido preparado para encantamentos de Roupas & Vestes." },
    { id: "gear_capa_viagem",    name: "Capa com Capuz (Base)",        category: "clothing",   costPo: 5,    weightKg: 1,    desc: "Capa longa tecida para clima severo (base p/ Capa Élfica ou Manto de Proteção)." },
    { id: "gear_pocao_cura",     name: "Poção de Cura (2d4+2 PV)",     category: "consumable", costPo: 50,   weightKg: 0.25, desc: "Bebe com Ação Bônus (5.5e) e recupera 2d4 + 2 PV." },
    { id: "gear_antitoxina",     name: "Antitoxina (Frasco)",          category: "consumable", costPo: 50,   weightKg: 0.1,  desc: "Vantagem em TR contra veneno por 1 hora." },
    { id: "gear_acido",          name: "Ácido (Frasco)",               category: "consumable", costPo: 25,   weightKg: 0.5,  desc: "Arremesso 6 m: TR DES ou 2d6 de dano ácido." },
    { id: "gear_fogo_alquimico", name: "Fogo Alquímico (Frasco)",      category: "consumable", costPo: 25,   weightKg: 0.5,  desc: "Arremesso 6 m: incendeia o alvo (1d4 Fogo/turno)." },
    { id: "gear_agua_benta",     name: "Água Benta (Frasco)",          category: "consumable", costPo: 25,   weightKg: 0.5,  desc: "Arremesso 6 m: 2d8 Radiante contra Ínferos e Mortos-Vivos." },
    { id: "gear_aljava",         name: "Aljava (comporta 20 flechas)", category: "gear",       costPo: 1,    weightKg: 0.5,  desc: "Suporte de costas ou cinto para flechas." },
    { id: "gear_porta_virotes",  name: "Estojo de Virotes (20 unid.)", category: "gear",       costPo: 1,    weightKg: 0.5,  desc: "Suporte rígido para virotes de besta." },
    { id: "gear_alforje",        name: "Alforje de Montaria",          category: "gear",       costPo: 4,    weightKg: 4,    desc: "Bolsas laterais para sela de cavalo ou mula." },
    { id: "gear_pergaminho",     name: "Pergaminho (Folha)",           category: "gear",       costPo: 0.1,  weightKg: 0.02, desc: "Folha tratada para escrita ou mapas." },
    { id: "gear_tinta_caneta",   name: "Frasco de Tinta & Pena",       category: "gear",       costPo: 10,   weightKg: 0.1,  desc: "Tinta preta resistente para registros e contratos." }
  ];

  /* --------------------------------------------------------------------------
     2. ACESSORES & NORMALIZADORES INTERNOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getArmas()   { return global.GRIMORIO_ARMAS || null; }
  function getDefesas() { return global.GRIMORIO_DEFESAS || null; }
  function getOrigens() { return global.LIVRO_ALMA_ORIGENS || null; }
  function getOfic()    { return global.LIVRO_ALMA_OFICINA_DATA || global.GRIMORIO_REGRAS || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function resolveProfile(profileOrOpts) {
    if (profileOrOpts && profileOrOpts.inventory) return profileOrOpts;
    if (profileOrOpts && profileOrOpts.profile && profileOrOpts.profile.inventory) {
      return profileOrOpts.profile;
    }
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function normalizeUnit(unit) {
    const u = String(unit || "po").trim().toLowerCase();
    return COIN_RATES[u] ? u : "po";
  }

  function normalizeOrbTier(tier) {
    const t = norm(tier).replace(/\s+/g, "_");
    return ORB_META[t] ? t : null;
  }

  function normalizeOrbCategory(cat) {
    const c = norm(cat).replace(/\s+/g, "_");
    if (ORB_CATEGORIES[c]) return c;
    if (c === "armadura_leve" || c === "leve") return "armaduras_leves";
    if (c === "armadura_media" || c === "media") return "armaduras_medias";
    if (c === "armadura_pesada" || c === "pesada") return "armaduras_pesadas";
    if (c === "escudo") return "escudos";
    if (c === "foco") return "focos";
    if (c === "roupa" || c === "veste" || c === "vestes" || c === "clothing") return "roupas";
    if (c === "coringa" || c === "pura" || c === "qualquer") return "universal";
    return "universal";
  }

  function isClothingItem(invItem, catalogDef) {
    const it = invItem || {};
    const def = catalogDef || {};
    if (it.category === "clothing" || it.clothingId || def.itemKind === "clothing" || def.group === "Roupas") return true;
    if (it.weaponId || it.armorId || it.shieldId || it.focusId || def.weaponId || def.armorId || def.shieldId || def.focusId) return false;
    const nm = norm(it.name || def.name || "");
    return /\b(robe|capa|manto|traje|roupa|roupas|veste|vestes|tunica|capuz|bota|botas|luva|luvas|chapeu|cinturao|casaco)\b/.test(nm);
  }

  /**
   * Resolve a categoria canônica de Orbe exigida por um equipamento.
   * Ex.: Escudo -> "escudos", Armadura de Placas -> "armaduras_pesadas",
   *      Traje Fino / Robe / Capa -> "roupas", Rapieira -> "sutis".
   */
  function resolveOrbCategoryForItem(invItem, catalogDef) {
    const it = invItem || {};
    const def = catalogDef || it;

    if (it.orbCategory && ORB_CATEGORIES[it.orbCategory]) return it.orbCategory;
    if (def.orbCategory && ORB_CATEGORIES[def.orbCategory]) return def.orbCategory;

    if (isClothingItem(it, def)) return "roupas";

    const kind = def.itemKind || it.itemKind || it.category || "";
    const grp = norm(def.group || it.group || it.subGroup || "");
    const nm = norm(def.name || it.name || "");

    if (it.shieldId || kind === "shield" || grp === "escudos" || nm.includes("escudo")) {
      return "escudos";
    }
    if (it.focusId || kind === "focus" || grp === "focos") {
      return "focos";
    }
    if (it.armorId || kind === "armor" || grp === "armaduras") {
      const aCat = norm(def.armorCategory || it.armorCategory || def.subGroup || "");
      if (aCat.includes("pesada") || /placa|tala|cota de malha|cota de aneis|armadura completa/.test(nm)) {
        return "armaduras_pesadas";
      }
      if (aCat.includes("media") || /peitoral|brunea|camisao|gibao|meia-armadura|meia armadura/.test(nm)) {
        return "armaduras_medias";
      }
      return "armaduras_leves";
    }

    if (grp.includes("espada"))    return "espadas";
    if (grp.includes("sutil") || grp.includes("sutis")) return "sutis";
    if (grp.includes("haste"))     return "haste";
    if (grp.includes("corporal") || grp.includes("corporais")) return "corporais";
    if (grp.includes("colossal") || grp.includes("colossais")) return "colossais";
    if (grp.includes("distancia") || grp.includes("fogo") || grp.includes("arco") || grp.includes("besta")) return "distancia";

    // Fallback por propriedades da arma
    const props = Array.isArray(def.properties) ? def.properties.map(norm) : [];
    if (props.some((p) => p.includes("municao")) || /arco|besta|funda|pistola|mosquete|zarabatana/.test(nm)) return "distancia";
    if (props.some((p) => p.includes("alcance")) || /lanca|alabarda|glaive|pique|tridente/.test(nm)) return "haste";
    if (props.some((p) => p.includes("pesada")) || /montante|malho|machado grande|espada grande/.test(nm)) return "colossais";
    if (props.some((p) => p.includes("acuidade")) || /adaga|rapieira|cimitarra|chicote/.test(nm)) return "sutis";
    if (/soqueira|manopla|garra|cesto|faixa/.test(nm)) return "corporais";
    if (it.weaponId || kind === "weapon") return "espadas";

    return "universal";
  }

  function formatOrbLabel(tierId, categoryId) {
    const tMeta = ORB_META[normalizeOrbTier(tierId) || "comum"];
    const cMeta = ORB_CATEGORIES[normalizeOrbCategory(categoryId)];
    return `${tMeta.name} (${cMeta.short})`;
  }

  function roundPo2(val) {
    return Math.round((Number(val) || 0) * 100) / 100;
  }

  function ensureCurrencies(prof) {
    if (!prof || !prof.inventory) return null;
    if (!prof.inventory.currencies || typeof prof.inventory.currencies !== "object") {
      prof.inventory.currencies = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };
    }
    const c = prof.inventory.currencies;
    COIN_ORDER.forEach((k) => {
      c[k] = Math.max(0, Math.floor(Number(c[k]) || 0));
    });
    return c;
  }

  function createEmptyOrbTierBucket() {
    const bucket = {};
    ORB_CATEGORY_ORDER.forEach((cat) => { bucket[cat] = 0; });
    return bucket;
  }

  /**
   * Garante estrutura de Orbes v5.0 (`orbs[tier][category]`) com migração
   * automática e sem perda dos orbes legados v4.x (`orbs[tier] = N` -> `universal: N`).
   */
  function ensureOrbs(prof) {
    if (!prof || !prof.inventory) return null;
    if (!prof.inventory.orbs || typeof prof.inventory.orbs !== "object") {
      prof.inventory.orbs = {};
    }
    const o = prof.inventory.orbs;
    ORB_ORDER.forEach((tier) => {
      const cur = o[tier];
      if (typeof cur === "number") {
        const bucket = createEmptyOrbTierBucket();
        bucket.universal = Math.max(0, Math.floor(cur) || 0);
        o[tier] = bucket;
      } else if (!cur || typeof cur !== "object") {
        o[tier] = createEmptyOrbTierBucket();
      } else {
        ORB_CATEGORY_ORDER.forEach((cat) => {
          cur[cat] = Math.max(0, Math.floor(Number(cur[cat]) || 0));
        });
      }
    });
    return o;
  }

  function logTransaction(prof, entry) {
    if (!prof || !prof.inventory) return;
    if (!Array.isArray(prof.inventory.economyLog)) prof.inventory.economyLog = [];
    const store = getStore();
    prof.inventory.economyLog.unshift(Object.assign({
      id: store ? store.genId("tx") : `tx_${Date.now()}`,
      at: store ? store.nowShortBr() : "agora",
      kind: "misc",
      label: "",
      copperDelta: 0
    }, entry || {}));
    if (prof.inventory.economyLog.length > 60) prof.inventory.economyLog.length = 60;
  }

  function getTransactionLog(profile) {
    const prof = resolveProfile(profile);
    return (prof && prof.inventory && Array.isArray(prof.inventory.economyLog))
      ? prof.inventory.economyLog
      : [];
  }

  function commitEconomyChange(prof, reason, meta) {
    const store = getStore();
    if (!store || !prof) return;
    store.save(reason || "economy:changed");
    store.emit("economy:changed", Object.assign({
      profileId: prof.id,
      currencies: Object.assign({}, prof.inventory.currencies),
      orbs: ensureOrbs(prof),
      totalCopper: getTotalCopper(prof.inventory.currencies),
      totalGoldPo: getTotalGoldPo(prof)
    }, meta || {}));

    if (typeof store.isRuleEnabled === "function" && store.isRuleEnabled("countCoinWeight")) {
      store.notifyVitalsRecalc(prof, reason || "economy:coin-weight");
    }
  }

  /* --------------------------------------------------------------------------
     3. CONVERSÃO PARA COBRE, SALDOS & PESO DAS MOEDAS
     -------------------------------------------------------------------------- */
  function toCopper(amount, unit) {
    const rate = COIN_RATES[normalizeUnit(unit)];
    const val = Number(amount);
    if (!Number.isFinite(val) || val <= 0) return 0;
    return Math.round(val * rate);
  }

  function getTotalCopper(currenciesOrProfile) {
    const cur = currenciesOrProfile && currenciesOrProfile.inventory
      ? currenciesOrProfile.inventory.currencies
      : currenciesOrProfile;
    if (!cur || typeof cur !== "object") return 0;
    return (
      Math.max(0, Math.floor(Number(cur.pc) || 0)) * COIN_RATES.pc +
      Math.max(0, Math.floor(Number(cur.pp) || 0)) * COIN_RATES.pp +
      Math.max(0, Math.floor(Number(cur.pe) || 0)) * COIN_RATES.pe +
      Math.max(0, Math.floor(Number(cur.po) || 0)) * COIN_RATES.po +
      Math.max(0, Math.floor(Number(cur.pl) || 0)) * COIN_RATES.pl
    );
  }

  function getTotalGoldPo(profileOrCurrencies) {
    const target = profileOrCurrencies || resolveProfile();
    const totalCp = getTotalCopper(target);
    return Math.round(totalCp) / 100;
  }

  function getCoinsCount(profileOrCurrencies) {
    const cur = profileOrCurrencies && profileOrCurrencies.inventory
      ? profileOrCurrencies.inventory.currencies
      : (profileOrCurrencies || (resolveProfile() && resolveProfile().inventory.currencies));
    if (!cur) return 0;
    return COIN_ORDER.reduce((sum, k) => sum + Math.max(0, Math.floor(Number(cur[k]) || 0)), 0);
  }

  function getCoinsWeightKg(profile, forceInclude) {
    const prof = resolveProfile(profile);
    if (!prof) return 0;
    const store = getStore();
    const enabled = Boolean(forceInclude || (store && store.isRuleEnabled("countCoinWeight")));
    if (!enabled) return 0;
    return Math.round(getCoinsCount(prof) * COIN_WEIGHT_KG_EACH * 100) / 100;
  }

  function canAfford(amount, unit, profile) {
    const prof = resolveProfile(profile);
    if (!prof) return false;
    const needed = toCopper(amount, unit);
    if (needed <= 0) return true;
    return getTotalCopper(prof) >= needed;
  }

  function canAffordPo(amountPo, profile) {
    return canAfford(amountPo, "po", profile);
  }

  /* --------------------------------------------------------------------------
     4. ENTRADAS E SAÍDAS NAS 5 MOEDAS (TROCO AUTOMÁTICO REAL)
     -------------------------------------------------------------------------- */
  function distributeCopperIntoPouch(pouch, copperAmount, preferredUnit) {
    let rem = Math.max(0, Math.round(Number(copperAmount) || 0));
    if (rem <= 0) return;

    const u = normalizeUnit(preferredUnit);
    const rate = COIN_RATES[u];
    const whole = Math.floor(rem / rate);
    if (whole > 0) {
      pouch[u] += whole;
      rem -= whole * rate;
    }

    CHANGE_ORDER.forEach((k) => {
      if (rem <= 0) return;
      const r = COIN_RATES[k];
      const q = Math.floor(rem / r);
      if (q > 0) {
        pouch[k] += q;
        rem -= q * r;
      }
    });
  }

  function addMoney(amount, unit, opts) {
    const prof = resolveProfile(opts);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = normalizeUnit(unit);
    const copperToAdd = toCopper(amount, u);
    if (copperToAdd <= 0) return { ok: false, reason: "Informe um valor maior que zero." };

    distributeCopperIntoPouch(cur, copperToAdd, u);
    if (opts && opts.label) logTransaction(prof, { kind: "in", label: opts.label, copperDelta: copperToAdd });

    commitEconomyChange(prof, (opts && opts.reason) || `economy:add:${u}`, {
      action: "add",
      unit: u,
      copperDelta: copperToAdd
    });

    return { ok: true, copperAdded: copperToAdd, currencies: Object.assign({}, cur), totalGoldPo: getTotalGoldPo(prof) };
  }

  function addCurrencies(coinMap, profile, reason) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur || !coinMap || typeof coinMap !== "object") return { ok: false, reason: "Dados de moedas inválidos." };

    let totalAddedCp = 0;
    COIN_ORDER.forEach((k) => {
      const val = Number(coinMap[k]) || 0;
      if (val > 0) {
        const cp = toCopper(val, k);
        distributeCopperIntoPouch(cur, cp, k);
        totalAddedCp += cp;
      }
    });

    if (totalAddedCp <= 0) return { ok: false, reason: "Nenhuma moeda positiva informada." };

    commitEconomyChange(prof, reason || "economy:add-batch", { action: "add_batch", copperDelta: totalAddedCp });
    return { ok: true, copperAdded: totalAddedCp, currencies: Object.assign({}, cur), totalGoldPo: getTotalGoldPo(prof) };
  }

  function setCurrency(unit, exactCount, profile, reason) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = normalizeUnit(unit);
    cur[u] = Math.max(0, Math.floor(Number(exactCount) || 0));
    commitEconomyChange(prof, reason || `economy:set:${u}`, { action: "set", unit: u, value: cur[u] });
    return { ok: true, currencies: Object.assign({}, cur), totalGoldPo: getTotalGoldPo(prof) };
  }

  function simulateSpend(currencies, costCopper, preferredUnit, autoChange) {
    const pouch = {
      pl: Math.max(0, Math.floor(Number(currencies.pl) || 0)),
      po: Math.max(0, Math.floor(Number(currencies.po) || 0)),
      pe: Math.max(0, Math.floor(Number(currencies.pe) || 0)),
      pp: Math.max(0, Math.floor(Number(currencies.pp) || 0)),
      pc: Math.max(0, Math.floor(Number(currencies.pc) || 0))
    };

    const totalHave = getTotalCopper(pouch);
    if (costCopper <= 0) return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
    if (totalHave < costCopper) {
      return { ok: false, reason: `Saldo insuficiente. Faltam ${formatCopperSmart(costCopper - totalHave)}.`, missingCopper: costCopper - totalHave };
    }

    const pref = preferredUnit ? normalizeUnit(preferredUnit) : null;

    if (pref) {
      const pRate = COIN_RATES[pref];
      if (costCopper % pRate === 0) {
        const qtyNeeded = costCopper / pRate;
        if (pouch[pref] >= qtyNeeded) {
          pouch[pref] -= qtyNeeded;
          return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
        }
      }
      if (!autoChange) {
        return { ok: false, reason: `Moedas insuficientes em ${COIN_META[pref].short} (ative "Troco automático").` };
      }
    } else if (!autoChange) {
      let remExact = costCopper;
      COIN_ORDER.forEach((k) => {
        const r = COIN_RATES[k];
        const take = Math.min(pouch[k], Math.floor(remExact / r));
        if (take > 0) { pouch[k] -= take; remExact -= take * r; }
      });
      if (remExact === 0) return { ok: true, next: pouch, brokeCoins: [], changeCopper: 0 };
      return { ok: false, reason: "Não há moedas exatas para pagar sem troco. Ative \"Troco automático\"." };
    }

    let rem = costCopper;
    const brokeCoins = [];
    let changeCopper = 0;

    COIN_ORDER.forEach((k) => {
      const r = COIN_RATES[k];
      if (r <= rem && pouch[k] > 0) {
        const take = Math.min(pouch[k], Math.floor(rem / r));
        if (take > 0) { pouch[k] -= take; rem -= take * r; }
      }
    });

    if (rem > 0) {
      const ascOrder = ["pc", "pp", "pe", "po", "pl"];
      let brokenKey = null;
      for (let i = 0; i < ascOrder.length; i++) {
        const k = ascOrder[i];
        if (COIN_RATES[k] > rem && pouch[k] > 0) { brokenKey = k; break; }
      }
      if (brokenKey) {
        pouch[brokenKey] -= 1;
        brokeCoins.push(brokenKey);
        changeCopper = COIN_RATES[brokenKey] - rem;
        rem = 0;

        let ch = changeCopper;
        CHANGE_ORDER.forEach((k) => {
          const r = COIN_RATES[k];
          const qty = Math.floor(ch / r);
          if (qty > 0) { pouch[k] += qty; ch -= qty * r; }
        });
      }
    }

    if (rem > 0 || getTotalCopper(pouch) !== totalHave - costCopper) {
      const targetRem = totalHave - costCopper;
      const safe = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
      let r = targetRem;
      ["pl", "po", "pp", "pc"].forEach((k) => {
        const rate = COIN_RATES[k];
        safe[k] = Math.floor(r / rate);
        r -= safe[k] * rate;
      });
      return { ok: true, next: safe, brokeCoins, changeCopper };
    }

    return { ok: true, next: pouch, brokeCoins, changeCopper };
  }

  function spendMoney(amount, unit, opts) {
    const prof = resolveProfile(opts);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const u = unit ? normalizeUnit(unit) : "po";
    const costCopper = toCopper(amount, u);
    if (costCopper <= 0) return { ok: true, spentCopper: 0, currencies: Object.assign({}, cur) };

    const autoChange = opts && typeof opts.autoChange === "boolean"
      ? opts.autoChange
      : (prof.inventory.autoChange !== false);

    const sim = simulateSpend(cur, costCopper, u, autoChange);
    if (!sim.ok) return sim;

    prof.inventory.currencies = sim.next;
    if (opts && opts.label) logTransaction(prof, { kind: "out", label: opts.label, copperDelta: -costCopper });

    commitEconomyChange(prof, (opts && opts.reason) || `economy:spend:${u}`, {
      action: "spend", unit: u, copperDelta: -costCopper, changeCopper: sim.changeCopper, brokeCoins: sim.brokeCoins
    });

    return {
      ok: true, spentCopper: costCopper, changeCopper: sim.changeCopper, brokeCoins: sim.brokeCoins,
      currencies: Object.assign({}, prof.inventory.currencies), totalGoldPo: getTotalGoldPo(prof)
    };
  }

  function spendPo(amountPo, profile, reason) {
    return spendMoney(amountPo, "po", { profile, reason: reason || "economy:spend-po" });
  }

  function compactCurrencies(profile) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const before = Object.assign({}, cur);
    const pePreserved = cur.pe;

    cur.pp += Math.floor(cur.pc / 10); cur.pc %= 10;
    cur.po += Math.floor(cur.pp / 10); cur.pp %= 10;
    cur.pl += Math.floor(cur.po / 10); cur.po %= 10;
    cur.pe = pePreserved;

    const changed = COIN_ORDER.some((k) => before[k] !== cur[k]);
    if (!changed) return { ok: true, changed: false, message: "Suas moedas já estão compactadas (PE preservado)." };

    commitEconomyChange(prof, "economy:compact", { action: "compact" });
    return { ok: true, changed: true, currencies: Object.assign({}, cur), message: `Moedas compactadas (${formatPouchSummary(cur)}).` };
  }

  function convertCurrency(fromUnit, toUnit, fromAmount, profile) {
    const prof = resolveProfile(profile);
    const cur = ensureCurrencies(prof);
    if (!cur) return { ok: false, reason: "Nenhum perfil ativo." };

    const from = normalizeUnit(fromUnit);
    const to = normalizeUnit(toUnit);
    if (from === to) return { ok: false, reason: "Escolha duas moedas diferentes para converter." };

    const qtyReq = Math.floor(Number(fromAmount) || 0);
    if (qtyReq <= 0) return { ok: false, reason: "Informe uma quantidade inteira positiva." };
    if (cur[from] < qtyReq) return { ok: false, reason: `Você possui apenas ${cur[from]} ${COIN_META[from].short}.` };

    const fromRate = COIN_RATES[from];
    const toRate = COIN_RATES[to];
    const gainedTo = Math.floor((qtyReq * fromRate) / toRate);
    if (gainedTo <= 0) {
      const minNeeded = Math.ceil(toRate / fromRate);
      return { ok: false, reason: `São necessários pelo menos ${minNeeded} ${COIN_META[from].short} para gerar 1 ${COIN_META[to].short}.` };
    }

    const spentFrom = (gainedTo * toRate) / fromRate;
    cur[from] -= spentFrom;
    cur[to] += gainedTo;

    commitEconomyChange(prof, `economy:convert:${from}->${to}`, { action: "convert", from, to, spentFrom, gainedTo });
    return {
      ok: true, from, to, spentFrom, gainedTo,
      currencies: Object.assign({}, cur),
      message: `Convertido: ${spentFrom} ${COIN_META[from].short} → ${gainedTo} ${COIN_META[to].short}.`
    };
  }

  /* --------------------------------------------------------------------------
     5. CALCULADORA OFICIAL DA OFICINA NPC (AJUDANTE +50% ARTESÃO & ENTREGADOR +15%)
     -------------------------------------------------------------------------- */
  function calcWorkshopQuote(spec) {
    const s = spec || {};
    const baseCostPo = Math.max(0, roundPo2(s.baseCostPo));
    const serviceFeePct = Math.max(0, Number(s.serviceFeePct) || 0);
    const artisanFlatFeePo = Math.max(0, roundPo2(s.artisanFlatFeePo));
    const hasHelper = Boolean(s.hasHelper);
    const hasCourier = Boolean(s.hasCourier);
    const isHaste = Boolean(s.isHaste);
    const minHours = Math.max(0, parseInt(s.minHours != null ? s.minHours : 4, 10) || 0);

    const artisanFeePo = roundPo2((baseCostPo * (serviceFeePct / 100)) + artisanFlatFeePo);
    const helperFeePo = hasHelper ? roundPo2(artisanFeePo * WORKSHOP_RATES.helperArtisanFeePct) : 0;
    const subtotalBeforeCourierPo = roundPo2(baseCostPo + artisanFeePo + helperFeePo);
    const courierFeePo = hasCourier ? roundPo2(subtotalBeforeCourierPo * WORKSHOP_RATES.courierFeePct) : 0;
    const totalCostPo = roundPo2(subtotalBeforeCourierPo + courierFeePo);

    let hours = Math.max(0, Number(s.baseHours) || 0);
    if (hours > 0) {
      if (hasHelper) hours = Math.max(minHours, Math.ceil(hours * WORKSHOP_RATES.helperTimeMult));
      if (isHaste) hours = Math.max(minHours, Math.ceil(hours * WORKSHOP_RATES.hasteTimeMult));
    }

    const extraLines = [];
    if (artisanFeePo > 0) {
      extraLines.push({
        label: `Taxa de ${s.npcName || "Artesão"}${serviceFeePct > 0 ? ` (+${serviceFeePct}%)` : ""}`,
        val: formatPo(artisanFeePo)
      });
    }
    if (hasHelper) {
      extraLines.push({
        label: "🤝 Ajudante (+50% da taxa do artesão • −50% tempo)",
        val: artisanFeePo > 0 ? `+${formatPo(helperFeePo)}` : "0 po (artesão sem taxa)"
      });
    }
    if (hasCourier) {
      extraLines.push({
        label: "🏇 Entregador (+15% • envia pedido/materiais e entrega)",
        val: `+${formatPo(courierFeePo)}`
      });
    }

    return {
      baseCostPo, serviceFeePct, artisanFeePo, helperFeePo,
      subtotalBeforeCourierPo, courierFeePo, totalCostPo,
      hours, days: Number((hours / 8).toFixed(1)),
      hasHelper, hasCourier, isHaste, extraLines
    };
  }

  /* --------------------------------------------------------------------------
     6. MERCADO DE VIAGEM (±50% FIXO) & LOJA INICIAL DO WIZARD (100%)
     -------------------------------------------------------------------------- */
  function quoteMarketPrice(basePo, mode, action, qty) {
    const profile = MARKET_PROFILES[mode] || MARKET_PROFILES.travel_market;
    const n = Math.max(1, parseInt(qty, 10) || 1);
    const mult = action === "sell" ? profile.sellMult : profile.buyMult;
    const baseCopper = toCopper(basePo, "po");
    const unitCopper = Math.max(baseCopper > 0 ? 1 : 0, Math.round(baseCopper * mult));
    const totalCopper = unitCopper * n;
    return {
      mode: profile.id, action, qty: n, mult, unitCopper, totalCopper,
      unitPo: unitCopper / 100, totalPo: totalCopper / 100,
      unitLabel: formatCopperSmart(unitCopper), totalLabel: formatCopperSmart(totalCopper)
    };
  }

  function quoteTravelBuy(basePo, qty)  { return quoteMarketPrice(basePo, "travel_market", "buy", qty); }
  function quoteTravelSell(basePo, qty) { return quoteMarketPrice(basePo, "travel_market", "sell", qty); }
  function quoteWizardBuy(basePo, qty)  { return quoteMarketPrice(basePo, "wizard_initial", "buy", qty); }
  function quoteWizardSell(basePo, qty) { return quoteMarketPrice(basePo, "wizard_initial", "sell", qty); }

  function buyFromTravelMarket(catalogItem, qty, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store || !catalogItem) return { ok: false, reason: "Item ou personagem inválido." };

    const count = Math.max(1, parseInt(qty, 10) || 1);
    const basePo = Number(catalogItem.costPo != null ? catalogItem.costPo : catalogItem.valuePo) || 0;
    const q = quoteTravelBuy(basePo, count);

    if (!canAfford(q.totalCopper, "pc", prof)) {
      return { ok: false, reason: `Saldo insuficiente. Custa ${q.totalLabel} (+50% Mercado de Viagem).` };
    }

    const paid = spendMoney(q.totalCopper, "pc", {
      profile: prof, reason: "market:travel-buy", label: `Mercado de Viagem: comprou ${count}× ${catalogItem.name}`
    });
    if (!paid.ok) return paid;

    const itemPayload = buildInventoryItemFromCatalog(catalogItem, count);
    const added = store.addItemToInventory(itemPayload, prof);
    if (!added.ok) {
      addMoney(q.totalCopper, "pc", { profile: prof, reason: "market:refund-overweight" });
      return added;
    }

    return { ok: true, quote: q, item: added.item };
  }

  function sellToTravelMarket(itemId, qty, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store || !itemId) return { ok: false, reason: "Item inválido." };

    const item = (prof.inventory && prof.inventory.items || []).find((it) => it && it.id === itemId);
    if (!item) return { ok: false, reason: "Item não encontrado no Inventário." };

    const relicRec = store.getRelicRecord(item.id, prof);
    if (relicRec && Number(relicRec.grau) > 0 && !store.isGmUnlocked()) {
      return { ok: false, reason: "Relíquias despertas não podem ser vendidas no Mercado de Viagem." };
    }

    const maxQty = Math.max(1, parseInt(item.qty, 10) || 1);
    const sellQty = Math.max(1, Math.min(maxQty, parseInt(qty, 10) || 1));
    const basePo = Number(item.valuePo) || 0;
    if (basePo <= 0) return { ok: false, reason: `"${item.name}" não possui valor comercial cadastrado (0 po).` };

    const q = quoteTravelSell(basePo, sellQty);
    if (sellQty >= maxQty) {
      store.removeItemFromInventory(item.id, prof);
    } else {
      item.qty = maxQty - sellQty;
      store.save("market:travel-sell-qty");
      store.emit("inventory:changed", { profileId: prof.id, item });
      store.notifyVitalsRecalc(prof, "market:travel-sell-qty");
    }

    addMoney(q.totalCopper, "pc", {
      profile: prof, reason: "market:travel-sell", label: `Mercado de Viagem: vendeu ${sellQty}× ${item.name}`
    });

    return { ok: true, quote: q, soldQty: sellQty, itemName: item.name };
  }

  /* --------------------------------------------------------------------------
     7. CATÁLOGO UNIFICADO DE ITENS MUNDANOS BÁSICOS
     -------------------------------------------------------------------------- */
  function buildInventoryItemFromCatalog(catItem, qty) {
    const n = Math.max(1, parseInt(qty, 10) || 1);
    const basePo = Number(catItem.costPo != null ? catItem.costPo : catItem.valuePo) || 0;
    const orig = getOrigens();

    if ((catItem.toolId || catItem.instrumentId) && orig && typeof orig.createPhysicalToolItem === "function") {
      const built = orig.createPhysicalToolItem(catItem.toolId || catItem.instrumentId, { qty: n });
      if (built) return built;
    }

    const entry = {
      name: catItem.name,
      category: catItem.invCategory || catItem.category || "gear",
      qty: n * (Number(catItem.packQty) || 1),
      weightKg: Number(catItem.weightKg) || 0,
      valuePo: roundPo2(basePo / Math.max(1, Number(catItem.packQty) || 1)),
      desc: catItem.desc || ""
    };

    if (catItem.weaponId)     { entry.weaponId = catItem.weaponId; entry.category = "weapon"; entry.nonStackable = true; }
    if (catItem.armorId)      { entry.armorId = catItem.armorId; entry.category = "armor"; entry.armorCategory = catItem.armorCategory || ""; entry.acBase = catItem.acBase; entry.nonStackable = true; }
    if (catItem.shieldId)     { entry.shieldId = catItem.shieldId; entry.category = "shield"; entry.acBonus = catItem.acBonus || 2; entry.nonStackable = true; }
    if (catItem.focusId)      { entry.focusId = catItem.focusId; entry.category = "focus"; entry.nonStackable = true; }
    if (catItem.category === "clothing" || catItem.invCategory === "clothing") { entry.category = "clothing"; entry.nonStackable = true; }
    if (catItem.toolId)       { entry.toolId = catItem.toolId; entry.category = "tool"; entry.subType = "tool"; entry.nonStackable = true; }
    if (catItem.instrumentId) { entry.instrumentId = catItem.instrumentId; entry.category = "tool"; entry.subType = "instrument"; entry.nonStackable = true; }
    if (catItem.ammoTypeId)   { entry.ammoTypeId = catItem.ammoTypeId; entry.category = "ammo"; }

    return entry;
  }

  function getMundaneShopCatalog() {
    const out = [];
    const seen = new Set();

    const pushItem = (rec) => {
      if (!rec || !rec.id || !rec.name || seen.has(rec.id)) return;
      seen.add(rec.id);
      out.push(rec);
    };

    const armApi = getArmas();
    const allArmas = armApi
      ? (typeof armApi.getAll === "function" ? armApi.getAll() : (Array.isArray(armApi.LIST) ? armApi.LIST : []))
      : [];

    allArmas.forEach((w) => {
      if (!w || !w.id || !w.name) return;
      const costPo = Number(w.costPo != null ? w.costPo : w.pricePo);
      if (!Number.isFinite(costPo) || costPo <= 0) return;

      const kind = w.itemKind || (w.group === "Armaduras" ? "armor" : w.group === "Escudos" ? "shield" : w.group === "Focos" ? "focus" : "weapon");
      if (kind === "weapon") {
        pushItem({
          id: `wp_${w.id}`, shopGroup: "Armas", subGroup: w.group || "Armas", name: w.name, costPo,
          weightKg: Number(w.weightKg) || 1, weaponId: w.id, invCategory: "weapon",
          desc: `${w.damageDie || "1d6"} ${w.damageType || ""}${w.baseMastery ? ` • Maestria: ${w.baseMastery}` : ""}`.trim()
        });
      } else if (kind === "armor") {
        pushItem({
          id: `ar_${w.id}`, shopGroup: "Armaduras", subGroup: w.armorCategory || "Armadura", name: w.name, costPo,
          weightKg: Number(w.weightKg) || 5, armorId: w.id, armorCategory: w.armorCategory || "Leve",
          acBase: w.acBase, invCategory: "armor",
          desc: `CA ${w.acBase || 11}${w.armorCategory ? ` (${w.armorCategory})` : ""}${w.strReq ? ` • FOR ${w.strReq}+` : ""}`
        });
      } else if (kind === "shield") {
        pushItem({
          id: `sh_${w.id}`, shopGroup: "Escudos", subGroup: "Escudo", name: w.name, costPo,
          weightKg: Number(w.weightKg) || 3, shieldId: w.id, acBonus: w.acBonus || 2, invCategory: "shield",
          desc: `+${w.acBonus || 2} CA${w.strReq ? ` • FOR ${w.strReq}+` : ""}`
        });
      } else if (kind === "focus") {
        pushItem({
          id: `fc_${w.id}`, shopGroup: "Focos", subGroup: "Foco de Conjuração", name: w.name, costPo,
          weightKg: Number(w.weightKg) || 0.5, focusId: w.id, invCategory: "focus",
          desc: w.desc || "Foco de Conjuração básico."
        });
      }
    });

    const defApi = getDefesas();
    if (defApi && Array.isArray(defApi.LIST)) {
      defApi.LIST.forEach((d) => {
        if (!d || !d.id || !d.name) return;
        const costPo = Number(d.costPo != null ? d.costPo : d.pricePo);
        if (!Number.isFinite(costPo) || costPo <= 0) return;
        const isSh = d.itemKind === "shield" || d.group === "Escudos";
        pushItem({
          id: `${isSh ? "sh" : "ar"}_${d.id}`, shopGroup: isSh ? "Escudos" : "Armaduras",
          subGroup: isSh ? "Escudo" : (d.armorCategory || "Armadura"), name: d.name, costPo,
          weightKg: Number(d.weightKg) || (isSh ? 3 : 5), armorId: isSh ? null : d.id, shieldId: isSh ? d.id : null,
          armorCategory: d.armorCategory || "", acBase: d.acBase, acBonus: d.acBonus,
          invCategory: isSh ? "shield" : "armor",
          desc: isSh ? `+${d.acBonus || 2} CA` : `CA ${d.acBase || 11} (${d.armorCategory || "Leve"})`
        });
      });
    }

    const orig = getOrigens();
    if (orig && Array.isArray(orig.TOOLS_DB)) {
      orig.TOOLS_DB.forEach((t) => {
        pushItem({
          id: `tl_${t.id}`, shopGroup: "Ferramentas & Bancadas", subGroup: t.category || "Ferramenta",
          name: t.name, costPo: Number(t.costPo) || 10, weightKg: Number(t.weightKg) || 1,
          toolId: t.id, invCategory: "tool", desc: t.desc || `Ferramenta (${t.attr || "DES"} • CD ${t.utilizeCD || 10})`
        });
      });
    }
    if (orig && Array.isArray(orig.INSTRUMENTS_DB)) {
      orig.INSTRUMENTS_DB.forEach((inst) => {
        pushItem({
          id: `in_${inst.id}`, shopGroup: "Instrumentos", subGroup: "Instrumento Musical",
          name: inst.name, costPo: Number(inst.costPo) || 30, weightKg: Number(inst.weightKg) || 1,
          instrumentId: inst.id, invCategory: "tool", desc: inst.desc || "Instrumento Musical (Atuação / Foco de Bardo)."
        });
      });
    }

    const ofic = getOfic();
    if (ofic && Array.isArray(ofic.AMMO_BASE_DB)) {
      ofic.AMMO_BASE_DB.forEach((am) => {
        pushItem({
          id: `am_${am.id}`, shopGroup: "Munições", subGroup: "Munição", name: am.name,
          costPo: Number(am.costPo) || 1, weightKg: Number(am.weightKg) || 0.5,
          ammoTypeId: am.id, packQty: Number(am.qty) || 20, invCategory: "ammo", desc: am.note || "Munição básica."
        });
      });
    }
    if (ofic && ofic.OIL_ITEM) {
      pushItem({
        id: "am_oleo_linhaca", shopGroup: "Equipamento", subGroup: "Manutenção",
        name: `${ofic.OIL_ITEM.name} (5 usos)`, costPo: Number(ofic.OIL_ITEM.costPo) || 1,
        weightKg: Number(ofic.OIL_ITEM.weightKg) || 0.25, packQty: Number(ofic.OIL_ITEM.usesPerBottle) || 5,
        invCategory: "consumable", desc: ofic.OIL_ITEM.description
      });
    }

    ADVENTURING_GEAR_DB.forEach((g) => {
      pushItem({
        id: g.id,
        shopGroup: g.category === "clothing" ? "Roupas & Vestes" : "Equipamento",
        subGroup: g.category === "consumable" ? "Consumível" : (g.category === "clothing" ? "Vestimenta" : "Aventura"),
        name: g.name, costPo: g.costPo, weightKg: g.weightKg, invCategory: g.category, desc: g.desc
      });
    });

    return out;
  }

  /* --------------------------------------------------------------------------
     8. ORBES DE ESSÊNCIA TIPADOS (5 RARIDADES × 13 SUBTIPOS) & PILHAGEM
     -------------------------------------------------------------------------- */
  function getOrbCount(tier, categoryOrProfile, profile, opts) {
    const tKey = normalizeOrbTier(tier);
    if (!tKey) return 0;

    // Retrocompatibilidade: getOrbCount("raro", prof) retorna o total da raridade
    if (categoryOrProfile && typeof categoryOrProfile === "object" && (categoryOrProfile.inventory || categoryOrProfile.character)) {
      const orbs = ensureOrbs(resolveProfile(categoryOrProfile));
      if (!orbs) return 0;
      return ORB_CATEGORY_ORDER.reduce((sum, cat) => sum + (orbs[tKey][cat] || 0), 0);
    }

    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!orbs) return 0;

    if (!categoryOrProfile || categoryOrProfile === "all") {
      return ORB_CATEGORY_ORDER.reduce((sum, cat) => sum + (orbs[tKey][cat] || 0), 0);
    }

    const cKey = normalizeOrbCategory(categoryOrProfile);
    const exact = orbs[tKey][cKey] || 0;
    if (opts && opts.includeUniversal && cKey !== "universal") {
      return exact + (orbs[tKey].universal || 0);
    }
    return exact;
  }

  /**
   * Retorna detalhamento exato de orbes utilizáveis para uma categoria:
   * - `exact`: quantidade do subtipo exato (ex.: Escudos)
   * - `universal`: quantidade do coringa Universal naquela raridade
   * - `totalUsable`: soma de ambos
   */
  function getUsableOrbInfo(tier, category, profile) {
    const tKey = normalizeOrbTier(tier);
    const cKey = normalizeOrbCategory(category);
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!tKey || !orbs) {
      return { tier: tKey || "comum", category: cKey, exact: 0, universal: 0, totalUsable: 0, canUse: false };
    }
    const exact = orbs[tKey][cKey] || 0;
    const universal = cKey === "universal" ? 0 : (orbs[tKey].universal || 0);
    const totalUsable = exact + universal;
    return { tier: tKey, category: cKey, exact, universal, totalUsable, canUse: totalUsable > 0 };
  }

  function hasOrbForCategory(tier, category, qty, profile) {
    const need = Math.max(1, parseInt(qty, 10) || 1);
    return getUsableOrbInfo(tier, category, profile).totalUsable >= need;
  }

  function hasOrb(tier, qty, profile, category) {
    const need = Math.max(1, parseInt(qty, 10) || 1);
    if (category) return hasOrbForCategory(tier, category, need, profile);
    return getOrbCount(tier, "all", profile) >= need;
  }

  function getTotalOrbsCount(profile) {
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!orbs) return 0;
    return ORB_ORDER.reduce((sum, t) => sum + ORB_CATEGORY_ORDER.reduce((s2, c) => s2 + (orbs[t][c] || 0), 0), 0);
  }

  function getOwnedOrbsList(profile) {
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!orbs) return [];
    const list = [];
    ORB_ORDER.forEach((tier) => {
      ORB_CATEGORY_ORDER.forEach((cat) => {
        const qty = orbs[tier][cat] || 0;
        if (qty > 0) {
          list.push({
            tier,
            tierMeta: ORB_META[tier],
            category: cat,
            categoryMeta: ORB_CATEGORIES[cat],
            qty
          });
        }
      });
    });
    return list;
  }

  function adjustOrbs(tier, delta, profileOrOpts, reason, category) {
    let prof = null;
    let catRaw = category;
    let rsn = reason;

    if (profileOrOpts && typeof profileOrOpts === "object" && !profileOrOpts.inventory && !profileOrOpts.character) {
      prof = resolveProfile(profileOrOpts.profile);
      if (profileOrOpts.category) catRaw = profileOrOpts.category;
      if (profileOrOpts.reason) rsn = profileOrOpts.reason;
    } else {
      prof = resolveProfile(profileOrOpts);
    }

    const orbs = ensureOrbs(prof);
    if (!orbs) return { ok: false, reason: "Nenhum perfil ativo." };

    const tKey = normalizeOrbTier(tier);
    if (!tKey) return { ok: false, reason: `Patamar de Orbe inválido: ${tier}` };

    const cKey = normalizeOrbCategory(catRaw || "universal");
    const d = parseInt(delta, 10) || 0;
    const next = (orbs[tKey][cKey] || 0) + d;
    if (next < 0) {
      return { ok: false, reason: `Estoque insuficiente de ${formatOrbLabel(tKey, cKey)}.` };
    }

    orbs[tKey][cKey] = next;
    commitEconomyChange(prof, rsn || `economy:orb:${tKey}:${cKey}`, {
      action: "orb", tier: tKey, category: cKey, delta: d, count: next
    });
    return { ok: true, tier: tKey, category: cKey, count: next, orbs };
  }

  /**
   * Consome Orbe respeitando rigorosamente o subtipo do item:
   * 1) Usa o subtipo exato (`category`) primeiro;
   * 2) Se faltar, recorre ao coringa `universal` da mesma raridade;
   * 3) Nunca consome orbe de outro equipamento incompatível!
   */
  function consumeOrb(tier, qty, profile, category) {
    const tKey = normalizeOrbTier(tier);
    const prof = resolveProfile(profile);
    const orbs = ensureOrbs(prof);
    if (!tKey || !orbs) return { ok: false, reason: "Nenhum perfil ou raridade de Orbe válida." };

    const need = Math.max(1, parseInt(qty, 10) || 1);

    if (category) {
      const cKey = normalizeOrbCategory(category);
      const info = getUsableOrbInfo(tKey, cKey, prof);
      if (info.totalUsable < need) {
        return {
          ok: false,
          reason: `Requer ${need}× ${formatOrbLabel(tKey, cKey)} (ou Universal). Disponível: ${info.exact} exato(s) + ${info.universal} Universal.`
        };
      }
      const takeExact = Math.min(info.exact, need);
      const takeUniv = need - takeExact;
      if (takeExact > 0) orbs[tKey][cKey] -= takeExact;
      if (takeUniv > 0) orbs[tKey].universal -= takeUniv;

      commitEconomyChange(prof, `economy:orb-consume:${tKey}:${cKey}`, {
        action: "orb_consume", tier: tKey, category: cKey, usedExact: takeExact, usedUniversal: takeUniv
      });
      return {
        ok: true,
        tier: tKey,
        category: cKey,
        usedExact: takeExact,
        usedUniversal: takeUniv,
        consumedLabel: takeUniv > 0 && takeExact === 0 ? formatOrbLabel(tKey, "universal") : formatOrbLabel(tKey, cKey)
      };
    }

    // Fallback legado sem categoria especificada: consome universal primeiro, depois qualquer categoria daquela raridade
    if (getOrbCount(tKey, "all", prof) < need) {
      return { ok: false, reason: `Estoque insuficiente de ${ORB_META[tKey].name}.` };
    }
    let rem = need;
    for (let i = 0; i < ORB_CATEGORY_ORDER.length && rem > 0; i++) {
      const ck = ORB_CATEGORY_ORDER[i];
      const avail = orbs[tKey][ck] || 0;
      if (avail > 0) {
        const take = Math.min(avail, rem);
        orbs[tKey][ck] -= take;
        rem -= take;
      }
    }
    commitEconomyChange(prof, `economy:orb-consume:${tKey}`, { action: "orb_consume", tier: tKey, delta: -need });
    return { ok: true, tier: tKey, category: "universal", usedExact: need, usedUniversal: 0 };
  }

  function splitLootEqual(coinMap, partySize) {
    const n = Math.max(1, parseInt(partySize, 10) || 1);
    const totalCp = getTotalCopper(coinMap);
    const eachCp = Math.floor(totalCp / n);
    const remCp = totalCp % n;
    const toCoins = (cp) => {
      let r = cp;
      const out = { pl: 0, po: 0, pe: 0, pp: 0, pc: 0 };
      ["pl", "po", "pp", "pc"].forEach((k) => {
        out[k] = Math.floor(r / COIN_RATES[k]);
        r -= out[k] * COIN_RATES[k];
      });
      return out;
    };
    return {
      partySize: n, totalCopper: totalCp, perPlayerCopper: eachCp, remainderCopper: remCp,
      perPlayerCoins: toCoins(eachCp), remainderCoins: toCoins(remCp)
    };
  }

  /* --------------------------------------------------------------------------
     9. FORMATADORES DE EXIBIÇÃO
     -------------------------------------------------------------------------- */
  function formatPo(val) {
    const num = Math.round((Number(val) || 0) * 100) / 100;
    return `${num.toLocaleString("pt-BR")} po`;
  }

  function formatCopperSmart(copper) {
    const cp = Math.max(0, Math.round(Number(copper) || 0));
    if (cp === 0) return "0 po";
    if (cp >= 100) return formatPo(cp / 100);
    if (cp % 10 === 0) return `${cp / 10} pp`;
    return `${cp} pc`;
  }

  function formatPouchSummary(currenciesOrProfile) {
    const cur = currenciesOrProfile && currenciesOrProfile.inventory
      ? currenciesOrProfile.inventory.currencies
      : currenciesOrProfile;
    if (!cur) return "0 PO";
    const parts = COIN_ORDER
      .filter((k) => (Number(cur[k]) || 0) > 0)
      .map((k) => `${Math.floor(Number(cur[k]))} ${COIN_META[k].short}`);
    return parts.length ? parts.join(" • ") : "0 PO";
  }

  /* --------------------------------------------------------------------------
     10. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ECONOMY v5.0)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ECONOMY = {
    COIN_RATES,
    COIN_ORDER,
    COIN_META,
    COIN_WEIGHT_KG_EACH,
    ORB_ORDER,
    ORB_META,
    ORB_CATEGORY_ORDER,
    ORB_CATEGORIES,
    TRAVEL_MARKET_BUY_MULT,
    TRAVEL_MARKET_SELL_MULT,
    MARKET_PROFILES,
    WORKSHOP_RATES,
    ADVENTURING_GEAR_DB,

    toCopper,
    getTotalCopper,
    getTotalGoldPo,
    getCoinsCount,
    getCoinsWeightKg,
    canAfford,
    canAffordPo,
    getTransactionLog,

    addMoney,
    addCurrencies,
    setCurrency,
    simulateSpend,
    spendMoney,
    spendPo,
    compactCurrencies,
    convertCurrency,

    calcWorkshopQuote,

    quoteMarketPrice,
    quoteTravelBuy,
    quoteTravelSell,
    quoteWizardBuy,
    quoteWizardSell,
    buyFromTravelMarket,
    sellToTravelMarket,
    getMundaneShopCatalog,
    buildInventoryItemFromCatalog,

    // Orbes Tipados (5 Raridades × 13 Subtipos)
    ensureOrbs,
    normalizeOrbTier,
    normalizeOrbCategory,
    isClothingItem,
    resolveOrbCategoryForItem,
    formatOrbLabel,
    getOrbCount,
    getUsableOrbInfo,
    hasOrb,
    hasOrbForCategory,
    getTotalOrbsCount,
    getOwnedOrbsList,
    adjustOrbs,
    consumeOrb,
    splitLootEqual,

    formatPo,
    formatCopperSmart,
    formatPouchSummary
  };
})(window);
