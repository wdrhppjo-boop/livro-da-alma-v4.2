/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 0, ENTREGA 0.1B: MOTOR CENTRAL DE ARMADILHAS
   Arquivo: data/mestre/armadilhas/registro-armadilhas.js
   Exportações Globais:
     - window.LIVRO_ALMA_ARMADILHAS (API completa v7.0)
     - window.LIVRO_ALMA_ARMADILHAS_100 (alias sincronizado p/ retrocompat.)
   Dependências (lidas dinamicamente):
     - data/mestre/armadilhas-100.js (Base #001–#100)
     - js/core/store.js (LIVRO_ALMA_STORE — campaign.savedTraps & RNG)
   Recursos v7.0:
     - 13 Localizações/Biomas (7 originais + 6 novos de campanha/exploração)
     - Suporte completo a Armadilhas Simples e Complexas (Iniciativa + rodadas)
     - Integração com as 11 Condições Humanoides (`conditionId`)
     - Registro modular `registerTraps(list, meta)` para os lotes 01–04 (400 únicas)
     - Motor Combinador Modular (`generateCombinedTrap`) para 1.600+ variações
   ============================================================================ */

(function (global) {
  "use strict";

  const SEVERITIES = {
    incomodo: { id: "incomodo", label: "Incômodo", icon: "⚠️", badge: "badge-gold",   dcBase: [11, 13, 15, 17], atkBase: [4, 6, 8, 10], diceCount: [1, 2, 4, 8] },
    perigoso: { id: "perigoso", label: "Perigoso", icon: "🔥", badge: "badge-wax",    dcBase: [13, 15, 17, 19], atkBase: [6, 8, 10, 12], diceCount: [2, 4, 10, 16] },
    mortal:   { id: "mortal",   label: "Mortal",   icon: "💀", badge: "badge-arcane", dcBase: [15, 17, 19, 21], atkBase: [8, 10, 12, 14], diceCount: [4, 10, 18, 24] }
  };

  const LOCATIONS = {
    // 7 Localizações originais (IDs preservados p/ 100% retrocompatibilidade)
    corredor:          { id: "corredor",          label: "Corredor / Passagem",    icon: "🚪", dungeonTypes: ["cripta", "fortaleza", "ruina_arcana", "esgoto", "mina"] },
    porta:             { id: "porta",             label: "Porta / Fechadura",      icon: "🔐", dungeonTypes: ["cripta", "fortaleza", "ruina_arcana", "esgoto"] },
    bau:               { id: "bau",               label: "Baú / Cofre",            icon: "🧰", dungeonTypes: ["cripta", "fortaleza", "ruina_arcana"] },
    sala:              { id: "sala",              label: "Sala / Câmara",          icon: "🏛️", dungeonTypes: ["cripta", "fortaleza", "ruina_arcana", "caverna"] },
    ponte_fosso:       { id: "ponte_fosso",       label: "Ponte / Fosso / Escada", icon: "🌉", dungeonTypes: ["cripta", "caverna", "fortaleza", "mina", "esgoto"] },
    altar:             { id: "altar",             label: "Altar / Pedestal",       icon: "🗿", dungeonTypes: ["cripta", "ruina_arcana"] },
    externo:           { id: "externo",           label: "Estrada / Externo",      icon: "🛤️", dungeonTypes: [] },
    // 6 Novos Biomas / Locais v7.0 (Q17-A)
    floresta_selva:    { id: "floresta_selva",    label: "Floresta / Selva",       icon: "🌿", dungeonTypes: [] },
    caverna_mina:      { id: "caverna_mina",      label: "Caverna / Mina",         icon: "⛏️", dungeonTypes: ["caverna", "mina"] },
    subaquatica_costa: { id: "subaquatica_costa", label: "Subaquática / Costa",    icon: "🌊", dungeonTypes: ["caverna"] },
    torre_arcana:      { id: "torre_arcana",      label: "Torre Arcana",           icon: "🔮", dungeonTypes: ["ruina_arcana"] },
    cidade_esgoto:     { id: "cidade_esgoto",     label: "Cidade / Esgoto",        icon: "🐀", dungeonTypes: ["esgoto", "fortaleza"] },
    planar_covil:      { id: "planar_covil",      label: "Planar / Covil",         icon: "🌋", dungeonTypes: ["ruina_arcana", "cripta", "caverna"] }
  };

  const TYPES = {
    mecanica:  { id: "mecanica",  label: "Mecânica",            icon: "⚙️" },
    magica:    { id: "magica",    label: "Mágica",              icon: "🔮" },
    alquimica: { id: "alquimica", label: "Alquímica / Veneno",  icon: "🧪" },
    ambiental: { id: "ambiental", label: "Ambiental / Natural", icon: "🪨" }
  };

  const TIERS = [
    { num: 1, label: "Patamar I (Nv. 1–4)" },
    { num: 2, label: "Patamar II (Nv. 5–10)" },
    { num: 3, label: "Patamar III (Nv. 11–16)" },
    { num: 4, label: "Patamar IV (Nv. 17–20)" }
  ];

  // Tabelas-base do Combinador Modular (expandidas ainda mais no Lote 3)
  const COMBINER_PARTS = {
    triggers: [
      { id: "laje",       label: "Laje de Pressão Oculta",         detectSkill: "Percepção / Investigação", text: "Pisar na placa camuflada de 1,5 m (acima de 20 kg)." },
      { id: "fio",        label: "Fio de Tensão Quase Invisível",  detectSkill: "Percepção",                text: "Romper o fio fino esticado a 15 cm do solo." },
      { id: "fechadura",  label: "Pino Falso na Fechadura",        detectSkill: "Investigação",             text: "Forçar a tranca ou girar a chave sem acionar o pino oculto." },
      { id: "feixe",      label: "Feixe Rúnico de Proximidade",    detectSkill: "Arcanismo / Investigação", text: "Cruzar o limite de 3 m sem portar o emblema ou senha." },
      { id: "peso",       label: "Contrapeso de Remoção",          detectSkill: "Investigação",             text: "Retirar o objeto alvo sem substituir imediatamente o seu peso." },
      { id: "som",        label: "Sensor de Vibração / Eco",       detectSkill: "Percepção / Natureza",     text: "Emitir ruído alto, magia Trovejante ou corrida pesada na área." }
    ],
    mechanisms: [
      { id: "dardos",     label: "Salva de Dardos / Virotes",      type: "mecanica",  mode: "Ataque", dieSides: 8,  area: "linha de 9 m" },
      { id: "laminas",    label: "Lâminas Pendulares",             type: "mecanica",  mode: "TR DES", dieSides: 10, area: "faixa de 3×3 m" },
      { id: "fosso",      label: "Alçapão Basculante",             type: "mecanica",  mode: "TR DES", dieSides: 10, area: "fosso de 3×3 m (6 m)" },
      { id: "glifo",      label: "Glifo de Detonação",             type: "magica",    mode: "TR DES", dieSides: 10, area: "esfera de 4,5 m" },
      { id: "bocal",      label: "Bocal Pressurizado de Névoa",    type: "alquimica", mode: "TR CON", dieSides: 8,  area: "nuvem de 4,5 m" },
      { id: "estilhaços", label: "Colapso / Estilhaços Naturais",  type: "ambiental", mode: "TR DES", dieSides: 10, area: "área de 3×3 m" }
    ],
    elements: [
      { id: "cortante",   dmgType: "Cortante",   conditionId: "hemorragia",      tag: "Serrilhada",  extra: "Aplica Hemorragia contínua em caso de falha." },
      { id: "perfurante", dmgType: "Perfurante", conditionId: "manco",           tag: "Farpada",     extra: "Aplica condição Manco (deslocamento reduzido pela metade) em falha." },
      { id: "fogo",       dmgType: "Fogo",       conditionId: "queimando",       tag: "Incendiária", extra: "Aplica Queimando e acende materiais inflamáveis próximos." },
      { id: "acido",      dmgType: "Ácido",      conditionId: "visao_prej",      tag: "Vitriólica",  extra: "Respingos aplicam Visão Prejudicada e exigem Teste de Dureza em armaduras." },
      { id: "frio",       dmgType: "Frio",       conditionId: "ensopado",        tag: "Criogênica",  extra: "Cobre o piso de gelo escorregadio (terreno difícil) e aplica Ensopado/geada." },
      { id: "veneno",     dmgType: "Veneno",     conditionId: "ferimento_int",   tag: "Tóxica",      extra: "Aplica Envenenado por 1 minuto e risco de Ferimento Interno." },
      { id: "eletrico",   dmgType: "Elétrico",   conditionId: "atordoado_leve",  tag: "Voltaica",    extra: "Desvantagem no TR para armaduras de metal; aplica Abalado (perde Reação)." },
      { id: "necrotico",  dmgType: "Necrótico",  conditionId: "vulneravel",      tag: "Profana",     extra: "Aplica Vulnerável até o fim do próximo turno da vítima." }
    ],
    countermeasures: [
      { id: "ladrao",   disarm: "Ferramentas de Ladrão no compartimento lateral.", counter: "Travar o mecanismo com cunha de ferro ou acionar à distância com vara de 3 m." },
      { id: "dissipar", disarm: "Dissipar Magia ou raspar o selo condutor sem tocar o núcleo.", counter: "Cobrir o selo com tecido espesso ou atravessar usando teleporte/voo." },
      { id: "valvula",  disarm: "Fechar a válvula de pressão ou vedar os bocais com cera.", counter: "Prender a respiração e dispersar com Lufada de Vento ou água abundante." },
      { id: "escora",   disarm: "Reforçar o ponto de apoio com pítons ou cordas.", counter: "Mover-se a metade do deslocamento contornando a área marcada." }
    ]
  };

  /* --------------------------------------------------------------------------
     1. UTILITÁRIOS INTERNOS & INFERÊNCIA DE CONDIÇÕES HUMANOIDES
     -------------------------------------------------------------------------- */
  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.rollDie === "function") return global.LIVRO_ALMA_DICE.rollDie(s);
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") return global.LIVRO_ALMA_STORE.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function pickRandom(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr[rollDie(arr.length) - 1] || arr[0];
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function inferConditionId(raw) {
    if (raw.conditionId) return String(raw.conditionId);
    const hay = norm(`${raw.effect || ""} ${raw.name || ""}`);
    if (hay.includes("hemorragia")) return "hemorragia";
    if (hay.includes("queimando")) return "queimando";
    if (hay.includes("ensopado")) return "ensopado";
    if (hay.includes("inflamavel")) return "inflamavel";
    if (hay.includes("ferimento interno")) return "ferimento_int";
    if (hay.includes("membro inutilizado")) return "membro_inut";
    if (hay.includes("manco")) return "manco";
    if (hay.includes("mudo")) return "mudo";
    if (hay.includes("visao prejudicada")) return "visao_prej";
    if (hay.includes("vulneravel")) return "vulneravel";
    return null;
  }

  function normalizeTrap(raw, packMeta) {
    if (!raw || !raw.name) return null;
    const meta = packMeta || {};
    const num = Number.isFinite(Number(raw.num)) ? Number(raw.num) : (ALL_TRAPS.length + 1);
    const id = String(raw.id || `trap_${String(num).padStart(3, "0")}`).trim();
    const severity = SEVERITIES[raw.severity] ? raw.severity : "perigoso";
    const location = LOCATIONS[raw.location] ? raw.location : "sala";
    const type = TYPES[raw.type] ? raw.type : "mecanica";
    const isComplex = Boolean(raw.isComplex || (Array.isArray(raw.activeElements) && raw.activeElements.length));

    return Object.assign({}, raw, {
      num,
      id,
      name: String(raw.name).trim(),
      severity,
      location,
      type,
      dmgType: String(raw.dmgType || "Perfurante").trim(),
      dieSides: Number(raw.dieSides) || 10,
      mode: String(raw.mode || "TR DES").trim(),
      trigger: String(raw.trigger || "").trim(),
      detectSkill: String(raw.detectSkill || "Percepção / Investigação").trim(),
      disarm: String(raw.disarm || "Ferramentas de Ladrão").trim(),
      effect: String(raw.effect || "").trim(),
      counter: String(raw.counter || "").trim(),
      conditionId: inferConditionId(raw),
      isComplex,
      initiative: isComplex ? (Number(raw.initiative) || 10) : null,
      activeElements: Array.isArray(raw.activeElements) ? raw.activeElements.slice() : [],
      dynamicElements: Array.isArray(raw.dynamicElements) ? raw.dynamicElements.slice() : [],
      constantElements: Array.isArray(raw.constantElements) ? raw.constantElements.slice() : [],
      countermeasures: Array.isArray(raw.countermeasures) ? raw.countermeasures.slice() : [],
      source: String(raw.source || meta.source || "Livro da Alma").trim(),
      packId: String(raw.packId || meta.packId || "core").trim(),
      isCustom: Boolean(raw.isCustom)
    });
  }

  /* --------------------------------------------------------------------------
     2. ARMAZENAMENTO CENTRAL & REGISTRO MODULAR DOS LOTES (400 ÚNICAS)
     -------------------------------------------------------------------------- */
  const legacyTraps = global.LIVRO_ALMA_ARMADILHAS_100 || null;
  const ALL_TRAPS = [];
  const BY_ID = {};
  const REGISTERED_PACKS = [];
  const COUNTS = { total: 0, simple: 0, complex: 0, bySeverity: {}, byLocation: {}, byType: {} };

  function rebuildCounts() {
    COUNTS.total = ALL_TRAPS.length;
    COUNTS.simple = 0;
    COUNTS.complex = 0;
    COUNTS.bySeverity = {};
    COUNTS.byLocation = {};
    COUNTS.byType = {};
    ALL_TRAPS.forEach((tr) => {
      if (tr.isComplex) COUNTS.complex += 1;
      else COUNTS.simple += 1;
      COUNTS.bySeverity[tr.severity] = (COUNTS.bySeverity[tr.severity] || 0) + 1;
      COUNTS.byLocation[tr.location] = (COUNTS.byLocation[tr.location] || 0) + 1;
      COUNTS.byType[tr.type] = (COUNTS.byType[tr.type] || 0) + 1;
    });
  }

  function registerTraps(trapsArray, packMeta) {
    const arr = Array.isArray(trapsArray) ? trapsArray : [];
    const meta = packMeta || {};
    const packId = String(meta.packId || `traps_pack_${REGISTERED_PACKS.length + 1}`);
    let added = 0;
    let skipped = 0;

    arr.forEach((raw) => {
      const tr = normalizeTrap(raw, meta);
      if (!tr) return;
      if (BY_ID[tr.id]) {
        skipped += 1;
        return;
      }
      ALL_TRAPS.push(tr);
      BY_ID[tr.id] = tr;
      added += 1;
    });

    REGISTERED_PACKS.push({ packId, label: meta.label || packId, received: arr.length, added, skipped });
    rebuildCounts();

    if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.invalidateIndex === "function") {
      global.LIVRO_ALMA_SEARCH.invalidateIndex();
    }
    return { packId, added, skipped, total: ALL_TRAPS.length };
  }

  function getSavedCampaignTraps() {
    const st = global.LIVRO_ALMA_STORE || null;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const rawList = (camp && Array.isArray(camp.savedTraps)) ? camp.savedTraps : [];
    return rawList.map((r) => normalizeTrap(Object.assign({ isCustom: true, source: "Campanha (Combinador)" }, r), {
      packId: "saved_campaign",
      source: "Campanha (Combinador)"
    })).filter(Boolean);
  }

  function getAll(opts) {
    const o = opts || {};
    const saved = o.excludeSaved ? [] : getSavedCampaignTraps();
    return saved.length ? saved.concat(ALL_TRAPS) : ALL_TRAPS.slice();
  }

  function getById(id) {
    if (!id) return null;
    if (BY_ID[id]) return BY_ID[id];
    return getSavedCampaignTraps().find((x) => x.id === id) || null;
  }

  /* --------------------------------------------------------------------------
     3. ESCALONAMENTO, FILTROS & COMBINADOR MODULAR (1.600+ VARIAÇÕES)
     -------------------------------------------------------------------------- */
  function scaleTrapForTier(trap, tierNum) {
    const tIdx = Math.max(0, Math.min(3, (parseInt(tierNum, 10) || 1) - 1));
    const sev = SEVERITIES[trap && trap.severity] || SEVERITIES.perigoso;
    const dc = sev.dcBase[tIdx];
    const atkBonus = sev.atkBase[tIdx];
    const diceCount = sev.diceCount[tIdx];
    const dieSides = Number(trap && trap.dieSides) || 10;
    const dmgExpr = `${diceCount}d${dieSides}`;
    const avgDmg = Math.round(diceCount * ((dieSides + 1) / 2));

    return {
      tierNum: tIdx + 1,
      tierLabel: TIERS[tIdx].label,
      detectDC: dc,
      disarmDC: dc,
      saveDC: dc,
      atkBonus,
      dmgExpr,
      avgDmg,
      isAttack: Boolean(trap && trap.mode === "Ataque")
    };
  }

  function filterTraps(filters) {
    const f = filters || {};
    const q = norm(f.query || "");
    const list = getAll({ excludeSaved: Boolean(f.excludeSaved) });

    return list.filter((tr) => {
      if (f.severity && f.severity !== "all" && tr.severity !== f.severity) return false;
      if (f.location && f.location !== "all" && tr.location !== f.location) return false;
      if (f.type && f.type !== "all" && tr.type !== f.type) return false;
      if (f.conditionId && f.conditionId !== "all" && tr.conditionId !== f.conditionId) return false;
      if (f.complexity === "complex" && !tr.isComplex) return false;
      if (f.complexity === "simple" && tr.isComplex) return false;
      if (f.dungeonType && LOCATIONS[tr.location] && Array.isArray(LOCATIONS[tr.location].dungeonTypes) && LOCATIONS[tr.location].dungeonTypes.length) {
        if (!LOCATIONS[tr.location].dungeonTypes.includes(f.dungeonType)) return false;
      }
      if (q && !norm(`#${tr.num} ${tr.name} ${tr.dmgType} ${tr.trigger} ${tr.effect} ${tr.counter} ${tr.conditionId || ""}`).includes(q)) return false;
      return true;
    });
  }

  function rollRandomTrap(filters, tierNum) {
    const pool = filterTraps(filters);
    const list = pool.length ? pool : getAll();
    const trap = pickRandom(list);
    return {
      trap,
      scaled: scaleTrapForTier(trap, tierNum || 1)
    };
  }

  function generateCombinedTrap(opts) {
    const o = opts || {};
    const trig = (o.triggerId && COMBINER_PARTS.triggers.find((x) => x.id === o.triggerId)) || pickRandom(COMBINER_PARTS.triggers);
    const mech = (o.mechanismId && COMBINER_PARTS.mechanisms.find((x) => x.id === o.mechanismId)) || pickRandom(COMBINER_PARTS.mechanisms);
    const elem = (o.elementId && COMBINER_PARTS.elements.find((x) => x.id === o.elementId)) || pickRandom(COMBINER_PARTS.elements);
    const cm = (o.counterId && COMBINER_PARTS.countermeasures.find((x) => x.id === o.counterId)) || pickRandom(COMBINER_PARTS.countermeasures);
    const severity = SEVERITIES[o.severity] ? o.severity : pickRandom(["incomodo", "perigoso", "mortal"]);
    const location = LOCATIONS[o.location] ? o.location : pickRandom(Object.keys(LOCATIONS));
    const isComplex = Boolean(o.isComplex);
    const tierNum = Math.max(1, Math.min(4, parseInt(o.tierNum, 10) || 1));

    const combined = normalizeTrap({
      id: `ctrap_${Date.now().toString(36)}_${rollDie(9999).toString(36)}`,
      num: 900 + rollDie(99),
      name: `${mech.label} ${elem.tag} (${trig.label.split(" ")[0]})`,
      severity,
      location,
      type: mech.type,
      dmgType: elem.dmgType,
      dieSides: mech.dieSides,
      mode: mech.mode,
      trigger: trig.text,
      detectSkill: trig.detectSkill,
      disarm: cm.disarm,
      effect: `Dispara em ${mech.area} causando dano de ${elem.dmgType}. ${elem.extra}`,
      counter: cm.counter,
      conditionId: elem.conditionId,
      isComplex,
      initiative: isComplex ? (severity === "mortal" ? 20 : 10) : null,
      activeElements: isComplex ? [`Na Iniciativa ${severity === "mortal" ? 20 : 10}, ${mech.label.toLowerCase()} dispara em ${mech.area} (${elem.dmgType}).`] : [],
      dynamicElements: isComplex ? ["A cada rodada sem desarme, a CD aumenta em +1 (máx. +3) ou o raio amplia em +1,5 m."] : [],
      constantElements: isComplex ? [elem.extra] : [],
      countermeasures: isComplex ? [`2 sucessos em ${cm.disarm} desativam permanentemente o mecanismo.`] : [],
      source: "Combinador Modular",
      packId: "combiner",
      isCustom: true
    });

    return {
      trap: combined,
      scaled: scaleTrapForTier(combined, tierNum),
      parts: { trigger: trig, mechanism: mech, element: elem, countermeasure: cm }
    };
  }

  /* --------------------------------------------------------------------------
     4. INGESTÃO AUTOMÁTICA DAS 100 ARMADILHAS EXISTENTES & EXPORTAÇÃO
     -------------------------------------------------------------------------- */
  if (legacyTraps && Array.isArray(legacyTraps.LIST) && legacyTraps.LIST.length) {
    registerTraps(legacyTraps.LIST, {
      packId: "armadilhas_lote_01_base",
      label: "Lote 01 — 100 Armadilhas Base",
      source: "Livro da Alma (Lote 01)"
    });
  }

  const API = {
    VERSION: "7.0.0",
    SEVERITIES,
    LOCATIONS,
    TYPES,
    TIERS,
    COMBINER_PARTS,
    LIST: ALL_TRAPS,
    BY_ID,
    COUNTS,

    registerTraps,
    getAll,
    getSavedCampaignTraps,
    getById,
    scaleTrapForTier,
    filterTraps,
    rollRandomTrap,
    generateCombinedTrap,
    getPacks: () => REGISTERED_PACKS.slice()
  };

  global.LIVRO_ALMA_ARMADILHAS = API;
  global.LIVRO_ALMA_ARMADILHAS_100 = API;
})(window);
