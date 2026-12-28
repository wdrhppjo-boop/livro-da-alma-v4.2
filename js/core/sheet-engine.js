/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.14b: MOTOR DERIVADO DA FICHA
   Arquivo: js/core/sheet-engine.js
   Exportação Global: window.LIVRO_ALMA_SHEET
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   Mudanças Lote 3C:
     - Verificação real de proficiência em armas e Armas de Fogo nos ataques:
       sem proficiência não soma BP ao acerto, desabilita Maestrias e exibe
       aviso claro na Ficha Completa e no Modo Combate
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const ATTR_LABELS = {
    FOR: "Força",
    DES: "Destreza",
    CON: "Constituição",
    INT: "Inteligência",
    SAB: "Sabedoria",
    CAR: "Carisma"
  };

  const DEFAULT_SKILLS = [
    { id: "acrobacia",        name: "Acrobacia",        attr: "DES" },
    { id: "adestrar_animais", name: "Adestrar Animais", attr: "SAB" },
    { id: "arcanismo",        name: "Arcanismo",        attr: "INT" },
    { id: "atletismo",        name: "Atletismo",        attr: "FOR" },
    { id: "atuacao",          name: "Atuação",          attr: "CAR" },
    { id: "enganacao",        name: "Enganação",        attr: "CAR" },
    { id: "furtividade",      name: "Furtividade",      attr: "DES" },
    { id: "historia",         name: "História",         attr: "INT" },
    { id: "intimidacao",      name: "Intimidação",      attr: "CAR" },
    { id: "intuicao",         name: "Intuição",         attr: "SAB" },
    { id: "investigacao",     name: "Investigação",     attr: "INT" },
    { id: "medicina",         name: "Medicina",         attr: "SAB" },
    { id: "natureza",         name: "Natureza",         attr: "INT" },
    { id: "percepcao",        name: "Percepção",        attr: "SAB" },
    { id: "persuasao",        name: "Persuasão",        attr: "CAR" },
    { id: "prestidigitacao",  name: "Prestidigitação",  attr: "DES" },
    { id: "religiao",         name: "Religião",         attr: "INT" },
    { id: "sobrevivencia",    name: "Sobrevivência",    attr: "SAB" }
  ];

  const DAMAGE_TYPES = [
    { id: "cortante",   name: "Cortante",        icon: "🗡️", group: "Físico" },
    { id: "perfurante", name: "Perfurante",      icon: "🏹", group: "Físico" },
    { id: "concussao",  name: "Concussão",       icon: "🔨", group: "Físico" },
    { id: "fogo",       name: "Fogo",            icon: "🔥", group: "Elemental" },
    { id: "frio",       name: "Frio",            icon: "❄️", group: "Elemental" },
    { id: "eletrico",   name: "Elétrico",        icon: "⚡", group: "Elemental" },
    { id: "acido",      name: "Ácido",           icon: "🧪", group: "Elemental" },
    { id: "trovejante", name: "Trovejante",      icon: "💥", group: "Elemental" },
    { id: "veneno",     name: "Veneno",          icon: "☠️", group: "Orgânico" },
    { id: "necrotico",  name: "Necrótico",       icon: "💀", group: "Planar" },
    { id: "radiante",   name: "Radiante",        icon: "☀️", group: "Planar" },
    { id: "psiquico",   name: "Psíquico",        icon: "🧠", group: "Mental" },
    { id: "energia",    name: "Energia (Força)", icon: "🔮", group: "Arcano" }
  ];

  const PHYSICAL_IDS = ["cortante", "perfurante", "concussao"];

  const CONDITIONS_55E = [
    { id: "agarrado",     name: "Agarrado",     hint: "Deslocamento 0; Desvantagem contra outros alvos." },
    { id: "amedrontado",  name: "Amedrontado",  hint: "Desvantagem em testes e ataques enquanto vê a fonte; não se aproxima." },
    { id: "atordoado",    name: "Atordoado",    hint: "Incapacitado; falha automática em TR FOR/DES; ataques contra têm Vantagem." },
    { id: "caido",        name: "Caído",        hint: "Levantar custa metade do desl.; ataques a 1,5 m têm Vantagem, à distância Desvantagem." },
    { id: "cego",         name: "Cego",         hint: "Falha em testes visuais; seus ataques têm Desvantagem; inimigos têm Vantagem." },
    { id: "enfeiticado",  name: "Enfeitiçado",  hint: "Não pode atacar o encantador; encantador tem Vantagem social." },
    { id: "envenenado",   name: "Envenenado",   hint: "Desvantagem em jogadas de ataque e testes de habilidade." },
    { id: "impedido",     name: "Impedido",     hint: "Deslocamento 0; ataques contra têm Vantagem; seus ataques e TR DES têm Desvantagem." },
    { id: "incapacitado", name: "Incapacitado", hint: "Sem Ações, Ações Bônus ou Reações; quebra Concentração; Desvantagem na Iniciativa." },
    { id: "inconsciente", name: "Inconsciente", hint: "Incapacitado e Caído; falha automática TR FOR/DES; acertos a 1,5 m são Críticos." },
    { id: "invisivel",    name: "Invisível",    hint: "Vantagem na Iniciativa e ataques; ataques contra você têm Desvantagem." },
    { id: "paralisado",   name: "Paralisado",   hint: "Incapacitado; falha automática TR FOR/DES; acertos a 1,5 m são Críticos." },
    { id: "petrificado",  name: "Petrificado",  hint: "Incapacitado; falha automática TR FOR/DES; Resistência a todo dano; Imune a Veneno." },
    { id: "surdo",        name: "Surdo",        hint: "Falha automaticamente em testes que dependam de audição." }
  ];

  const FULL_SLOTS_TABLE = [
    [],
    [2,0,0,0,0,0,0,0,0], [3,0,0,0,0,0,0,0,0], [4,2,0,0,0,0,0,0,0], [4,3,0,0,0,0,0,0,0],
    [4,3,2,0,0,0,0,0,0], [4,3,3,0,0,0,0,0,0], [4,3,3,1,0,0,0,0,0], [4,3,3,2,0,0,0,0,0],
    [4,3,3,3,1,0,0,0,0], [4,3,3,3,2,0,0,0,0], [4,3,3,3,2,1,0,0,0], [4,3,3,3,2,1,0,0,0],
    [4,3,3,3,2,1,1,0,0], [4,3,3,3,2,1,1,0,0], [4,3,3,3,2,1,1,1,0], [4,3,3,3,2,1,1,1,0],
    [4,3,3,3,2,1,1,1,1], [4,3,3,3,3,1,1,1,1], [4,3,3,3,3,2,1,1,1], [4,3,3,3,3,2,2,1,1]
  ];

  const PACT_SLOTS_TABLE = [
    { slots: 0, circle: 1 },
    { slots: 1, circle: 1 }, { slots: 2, circle: 1 }, { slots: 2, circle: 2 }, { slots: 2, circle: 2 },
    { slots: 2, circle: 3 }, { slots: 2, circle: 3 }, { slots: 2, circle: 4 }, { slots: 2, circle: 4 },
    { slots: 2, circle: 5 }, { slots: 2, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 },
    { slots: 3, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 }, { slots: 3, circle: 5 },
    { slots: 4, circle: 5 }, { slots: 4, circle: 5 }, { slots: 4, circle: 5 }, { slots: 4, circle: 5 }
  ];

  const DEFAULT_CAST_ATTR_BY_CLASS = {
    bardo: "CAR",
    bruxo: "CAR",
    clerigo: "SAB",
    druida: "SAB",
    feiticeiro: "CAR",
    mago: "INT",
    paladino: "CAR",
    patrulheiro: "SAB",
    artifice: "INT",
    xama: "SAB",
    martir: "CAR",
    curandeiro: "SAB",
    shinobi: "SAB",
    guerreiro: "INT",
    ladino: "INT"
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS PUROS
     -------------------------------------------------------------------------- */
  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()     { return global.LIVRO_ALMA_PREREQ || null; }
  function getEncumb()     { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getTime()       { return global.LIVRO_ALMA_TIME || null; }
  function getClasses()    { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()    { return global.LIVRO_ALMA_ESPECIES || null; }
  function getFeats()      { return global.LIVRO_ALMA_TALENTOS || null; }
  function getArmas()      { return global.GRIMORIO_ARMAS || null; }
  function getMats()       { return global.GRIMORIO_MATERIAIS || null; }
  function getMods()       { return global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES || null; }
  function getTitles()     { return global.LIVRO_ALMA_TITULOS || null; }
  function getExtraRules() { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function resolveProfile(profile) {
    if (profile && profile.character) return profile;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function normalizeSkillId(sid) {
    const k = norm(sid);
    if (k === "adestrar" || k === "lidar_com_animais") return "adestrar_animais";
    return k;
  }

  function getClassLevel(prof, classId) {
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    const target = norm(classId);
    return list
      .filter((c) => c && norm(c.classId) === target)
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getTotalLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function isItemAccessible(prof, itemOrId) {
    const enc = getEncumb();
    if (enc && typeof enc.isItemAccessible === "function") return enc.isItemAccessible(itemOrId, prof);
    const st = getStore();
    if (st && typeof st.isItemInDroppedContainer === "function") return !st.isItemInDroppedContainer(itemOrId, prof);
    return true;
  }

  /* --------------------------------------------------------------------------
     2. DEFESAS (RESISTÊNCIAS, IMUNIDADES & VULNERABILIDADES)
     -------------------------------------------------------------------------- */
  function ensureManualDamageProfile(prof) {
    const p = resolveProfile(prof);
    if (!p || !p.character) return { resistances: [], immunities: [], vulnerabilities: [] };
    if (!p.character.damageProfile || typeof p.character.damageProfile !== "object") {
      p.character.damageProfile = { resistances: [], immunities: [], vulnerabilities: [] };
    }
    const dp = p.character.damageProfile;
    ["resistances", "immunities", "vulnerabilities"].forEach((k) => {
      if (!Array.isArray(dp[k])) dp[k] = [];
    });
    return dp;
  }

  function parseDefenseEntries(list) {
    const out = new Set();
    let allFlag = false;
    (Array.isArray(list) ? list : []).forEach((item) => {
      const k = norm(item);
      if (!k) return;
      if (k === "todos" || k === "all" || k.includes("todo dano") || k.includes("todos os danos")) {
        allFlag = true;
        return;
      }
      if (k.includes("fisic") || (k.includes("concuss") && k.includes("cort") && k.includes("perfur"))) {
        PHYSICAL_IDS.forEach((pid) => out.add(pid));
      }
      k.split(/[,;]+/).forEach((part) => {
        const clean = part.trim();
        if (!clean) return;
        const matched = DAMAGE_TYPES.find((t) =>
          clean.includes(t.id) || clean.includes(norm(t.name)) ||
          (t.id === "concussao" && clean.includes("contund")) ||
          (t.id === "eletrico" && clean.includes("relamp")) ||
          (t.id === "energia" && clean.includes("forc"))
        );
        if (matched) out.add(matched.id);
      });
    });
    return { set: out, all: allFlag };
  }

  function getDamageTypeLabel(id) {
    const found = DAMAGE_TYPES.find((t) => t.id === id);
    return found ? found.name.replace(" (Força)", "") : String(id || "");
  }

  function getDefenseSummary(profile) {
    const p = resolveProfile(profile);
    const resSet = new Set();
    const immSet = new Set();
    const vulSet = new Set();
    const sources = [];

    if (!p || !p.character) {
      return {
        resistances: [],
        immunities: [],
        vulnerabilities: [],
        resistanceLabels: [],
        immunityLabels: [],
        vulnerabilityLabels: [],
        manual: { resistances: [], immunities: [], vulnerabilities: [] },
        flags: { petrified: false, vulnerableAll: false, soaked: false, flammable: false },
        sources
      };
    }

    const ch = p.character;
    const spApi = getSpecies();
    const manual = ensureManualDamageProfile(p);
    const st = getStore();
    const optHumConds = !st || typeof st.isRuleEnabled !== "function" || st.isRuleEnabled("optCondicoesHumanoides");

    if (spApi && typeof spApi.getResistances === "function") {
      const spRes = spApi.getResistances(ch.speciesId, ch.subraceId) || [];
      const parsedSp = parseDefenseEntries(spRes);
      parsedSp.set.forEach((id) => resSet.add(id));
      if (spRes.length) sources.push(`Espécie: ${spRes.join(", ")}`);
    }

    parseDefenseEntries(manual.resistances).set.forEach((id) => resSet.add(id));
    parseDefenseEntries(manual.immunities).set.forEach((id) => immSet.add(id));
    parseDefenseEntries(manual.vulnerabilities).set.forEach((id) => vulSet.add(id));

    const conds = (ch.conditions || []).map(norm);
    const petrified = conds.includes("petrificado");
    if (petrified) {
      DAMAGE_TYPES.forEach((t) => resSet.add(t.id));
      immSet.add("veneno");
      sources.push("Petrificado: Resistência a todo dano + Imune a Veneno");
    }

    const humConds = optHumConds ? (ch.humanoidConditions || []).map(norm) : [];
    const vulnerableAll = humConds.includes("vulneravel");
    const soaked = humConds.includes("ensopado");
    const flammable = humConds.includes("inflamavel");

    if (vulnerableAll) {
      DAMAGE_TYPES.forEach((t) => vulSet.add(t.id));
      sources.push("Vulnerável: dano dobrado (Resistência anula a dobra)");
    }
    if (soaked) {
      vulSet.add("frio");
      vulSet.add("eletrico");
      resSet.add("fogo");
      sources.push("Ensopado: ×2 Frio/Elétrico • ½ Fogo");
    }
    if (flammable) {
      sources.push("Inflamável: Fogo/Elétrico/Radiante adiciona +1d6 Fogo e Queimando");
    }

    const resistances = Array.from(resSet);
    const immunities = Array.from(immSet);
    const vulnerabilities = Array.from(vulSet);

    return {
      resistances,
      immunities,
      vulnerabilities,
      resistanceLabels: resistances.length === DAMAGE_TYPES.length ? ["Todos os tipos"] : resistances.map(getDamageTypeLabel),
      immunityLabels: immunities.length === DAMAGE_TYPES.length ? ["Todos os tipos"] : immunities.map(getDamageTypeLabel),
      vulnerabilityLabels: vulnerabilities.length === DAMAGE_TYPES.length ? ["Todos os tipos"] : vulnerabilities.map(getDamageTypeLabel),
      manual: {
        resistances: manual.resistances.slice(),
        immunities: manual.immunities.slice(),
        vulnerabilities: manual.vulnerabilities.slice()
      },
      flags: { petrified, vulnerableAll, soaked, flammable },
      sources
    };
  }

  function toggleManualDefense(profile, bucket, damageTypeId) {
    const p = resolveProfile(profile);
    const st = getStore();
    if (!p || !st || !["resistances", "immunities", "vulnerabilities"].includes(bucket)) return false;
    const manual = ensureManualDamageProfile(p);
    if (manual[bucket].includes(damageTypeId)) {
      manual[bucket] = manual[bucket].filter((x) => x !== damageTypeId);
    } else {
      manual[bucket].push(damageTypeId);
    }
    st.save("sheet:defense-updated");
    st.notifyVitalsRecalc(p, "sheet:defense-updated");
    return true;
  }

  function toggleRagePhysicalResistance(profile) {
    const p = resolveProfile(profile);
    const st = getStore();
    if (!p || !st) return false;
    const manual = ensureManualDamageProfile(p);
    const hasAll = PHYSICAL_IDS.every((id) => manual.resistances.includes(id));
    if (hasAll) {
      manual.resistances = manual.resistances.filter((id) => !PHYSICAL_IDS.includes(id));
    } else {
      PHYSICAL_IDS.forEach((id) => {
        if (!manual.resistances.includes(id)) manual.resistances.push(id);
      });
    }
    st.save("sheet:rage-resistance");
    st.notifyVitalsRecalc(p, "sheet:rage-resistance");
    return !hasAll;
  }

  function clearManualDefenses(profile) {
    const p = resolveProfile(profile);
    const st = getStore();
    if (!p || !st) return false;
    const manual = ensureManualDamageProfile(p);
    manual.resistances = [];
    manual.immunities = [];
    manual.vulnerabilities = [];
    st.save("sheet:defenses-cleared");
    st.notifyVitalsRecalc(p, "sheet:defenses-cleared");
    return true;
  }

  /* --------------------------------------------------------------------------
     3. IMPACTO REATIVO DE CONDIÇÕES 5.5e, 11 HUMANOIDES, EXAUSTÃO & CARGA
     -------------------------------------------------------------------------- */
  function getConditionImpacts(profile, encState) {
    const p = resolveProfile(profile);
    const st = getStore();
    const extraRules = getExtraRules();
    const optHumConds = !st || typeof st.isRuleEnabled !== "function" || st.isRuleEnabled("optCondicoesHumanoides");
    const humDb = (extraRules && Array.isArray(extraRules.HUMANOID_CONDITIONS)) ? extraRules.HUMANOID_CONDITIONS : [];

    const empty = {
      exhaustion: 0,
      d20Penalty: 0,
      speedPenaltyExhaustion: 0,
      active55e: [],
      activeHumanoid: [],
      totalActiveCount: 0,
      incapacitated: false,
      autoFailStrDexSaves: false,
      disadvantageOnDexSaves: false,
      disadvantageOnAttacks: false,
      disadvantageOnChecks: false,
      disadvantageOnPhysical: false,
      disadvantageOnInitiative: false,
      advantageOnInitiative: false,
      advantageOnAttacks: false,
      attacksAgainstAdvantage: false,
      attacksAgainstDisadvantage: false,
      critOnMeleeHit: false,
      warnings: []
    };
    if (!p || !p.character) return empty;

    const ch = p.character;
    const exh = Math.max(0, Math.min(6, parseInt(ch.exhaustion, 10) || 0));
    const d20Penalty = exh * -2;
    const speedPenaltyExhaustion = exh * 1.5;

    const active55eIds = Array.isArray(ch.conditions) ? ch.conditions.map(norm) : [];
    const active55e = CONDITIONS_55E.filter((c) => active55eIds.includes(c.id));
    const has55e = (id) => active55eIds.includes(id);

    const activeHumRaw = optHumConds && Array.isArray(ch.humanoidConditions) ? ch.humanoidConditions : [];
    const activeHumanoid = activeHumRaw
      .map((name) => humDb.find((x) => norm(x.name) === norm(name) || norm(x.id) === norm(name)) || { id: norm(name), name, icon: "🩸", summary: "" })
      .filter(Boolean);
    const hasHum = (q) => activeHumanoid.some((h) => norm(h.id) === norm(q) || norm(h.name) === norm(q));

    const incapacitated = has55e("incapacitado") || has55e("atordoado") || has55e("inconsciente") || has55e("paralisado") || has55e("petrificado");
    const autoFailStrDexSaves = has55e("atordoado") || has55e("inconsciente") || has55e("paralisado") || has55e("petrificado");
    const disadvantageOnDexSaves = !autoFailStrDexSaves && (has55e("impedido") || Boolean(encState && encState.hasDisadvantagePhysical));
    const disadvantageOnAttacks = has55e("amedrontado") || has55e("caido") || has55e("cego") || has55e("envenenado") || has55e("impedido") || Boolean(encState && encState.hasDisadvantagePhysical);
    const disadvantageOnChecks = has55e("amedrontado") || has55e("envenenado");
    const disadvantageOnPhysical = Boolean(encState && encState.hasDisadvantagePhysical);
    const disadvantageOnInitiative = incapacitated;
    const advantageOnInitiative = has55e("invisivel") && !disadvantageOnInitiative;
    const advantageOnAttacks = has55e("invisivel") && !disadvantageOnAttacks;
    const attacksAgainstAdvantage = has55e("atordoado") || has55e("cego") || has55e("impedido") || has55e("inconsciente") || has55e("paralisado") || has55e("petrificado");
    const attacksAgainstDisadvantage = has55e("invisivel");
    const critOnMeleeHit = has55e("inconsciente") || has55e("paralisado");

    const warnings = [];
    if (exh >= 6) warnings.push("💀 Exaustão Nv. 6: Morte (regra 5.5e).");
    else if (exh > 0) warnings.push(`😮‍💨 Exaustão Nv. ${exh}: ${d20Penalty} em todos os testes d20 e −${speedPenaltyExhaustion} m de deslocamento.`);
    if (incapacitated) warnings.push("⛔ Incapacitado: sem Ações, Ações Bônus ou Reações; quebra Concentração.");
    if (autoFailStrDexSaves) warnings.push("💥 Falha automática em Salvaguardas de FOR e DES.");
    if (critOnMeleeHit) warnings.push("☠️ Ataques corpo a corpo a 1,5 m que acertem são Críticos automáticos.");
    if (disadvantageOnAttacks) warnings.push("▼ Desvantagem nas suas jogadas de ataque.");
    if (disadvantageOnChecks) warnings.push("▼ Desvantagem em testes de atributo/perícia.");
    if (disadvantageOnPhysical) warnings.push("⚖️ Sobrecarga Pesada: Desvantagem em ataques, testes e TR de FOR/DES/CON.");
    if (has55e("invisivel")) warnings.push("▲ Invisível: Vantagem na Iniciativa e ataques; ataques contra você têm Desvantagem.");
    if (hasHum("mudo")) warnings.push("🔇 Mudo: impedido de conjurar magias com componente Verbal (V).");
    if (hasHum("visao prejudicada") || hasHum("visao_prejudicada")) warnings.push("👁️ Visão Prejudicada: Desvantagem em Percepção visual e ataques à distância.");
    if (hasHum("hemorragia")) warnings.push("🩸 Hemorragia ativa: atenção ao dano contínuo no início do turno.");
    if (hasHum("queimando")) warnings.push("🔥 Queimando: dano de Fogo contínuo até apagar as chamas.");

    return {
      exhaustion: exh,
      d20Penalty,
      speedPenaltyExhaustion,
      active55e,
      activeHumanoid,
      totalActiveCount: active55e.length + activeHumanoid.length,
      incapacitated,
      autoFailStrDexSaves,
      disadvantageOnDexSaves,
      disadvantageOnAttacks,
      disadvantageOnChecks,
      disadvantageOnPhysical,
      disadvantageOnInitiative,
      advantageOnInitiative,
      advantageOnAttacks,
      attacksAgainstAdvantage,
      attacksAgainstDisadvantage,
      critOnMeleeHit,
      warnings
    };
  }

  /* --------------------------------------------------------------------------
     4. ATAQUES (C/ PROFICIÊNCIA EM ARMAS DE FOGO), MAESTRIAS & RECURSOS
     -------------------------------------------------------------------------- */
  function getTitleBonuses(prof) {
    const titApi = getTitles();
    if (titApi && typeof titApi.computeTitleMechanicalBonuses === "function") {
      return titApi.computeTitleMechanicalBonuses(prof);
    }
    return {
      acFlatBonus: 0, shieldAcBonus: 0, unarmoredBaseAcOverride: null,
      meleeAtkBonus: 0, unarmedDmgBonus: 0, slashingAtkBonus: 0, slashingThunderBonus: 0,
      weaponCritRange: 20, passivePercepBonus: 0, doubleBaseSpeciesSpeed: false,
      climbSpeedEqualWalk: false, flySpeedAddWalk: false, skillBonus: {}, expertiseSkills: [],
      resourcePools: [], extraSlotPerUnlockedCircle: 0
    };
  }

  function getRelicForInvItem(prof, itemId) {
    const st = getStore();
    if (st && typeof st.getRelicRecord === "function") return st.getRelicRecord(itemId, prof);
    return (prof && prof.relics && prof.relics.byItemId && prof.relics.byItemId[itemId]) || null;
  }

  function buildAttacks(prof, finals, bp, titleBon, exhPen) {
    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const prereq = getPrereq();
    const armApi = getArmas();
    const matApi = getMats();
    const modApi = getMods();
    const spApi = getSpecies();
    const featApi = getFeats();
    const ch = prof.character;
    const totalLvl = getTotalLevel(prof);

    const featMech = featApi && typeof featApi.getFeatMechanicalBonuses === "function"
      ? featApi.getFeatMechanicalBonuses(prof)
      : {};

    const accessible = [];
    const dropped = [];
    const weaponItems = items.filter((it) => it && (Number(it.qty) || 0) > 0 && (it.weaponId || it.category === "weapon"));
    weaponItems.sort((a, b) => (b.equipped ? 1 : 0) - (a.equipped ? 1 : 0));

    weaponItems.forEach((it) => {
      const inDroppedPack = !isItemAccessible(prof, it);
      const def = (armApi && it.weaponId && typeof armApi.resolveItem === "function")
        ? armApi.resolveItem(it.weaponId)
        : (armApi && it.weaponId && typeof armApi.getById === "function" ? armApi.getById(it.weaponId) : null);

      const rel = getRelicForInvItem(prof, it.id);
      const appliedMods = (rel && Array.isArray(rel.modifications) && rel.modifications.length)
        ? rel.modifications
        : (Array.isArray(it.modifications) ? it.modifications : []);
      const matIds = (rel && Array.isArray(rel.materials) && rel.materials.length)
        ? rel.materials
        : (Array.isArray(it.materials) && it.materials.length ? it.materials : (it.materialId ? [it.materialId] : ["ferro"]));

      const props = (modApi && def && typeof modApi.getEffectiveProperties === "function")
        ? modApi.getEffectiveProperties(def, appliedMods)
        : ((def && def.properties) || []);

      const propsNorm = props.map(norm);
      const isFirearm = prereq && typeof prereq.isFirearmItem === "function"
        ? prereq.isFirearmItem(it, def)
        : Boolean(def && (norm(def.group) === "fogo" || norm(def.proficiency).includes("fogo")));

      const proficient = prereq && typeof prereq.isProficientWithItem === "function"
        ? prereq.isProficientWithItem(prof, it)
        : !isFirearm;

      const isFinesse = propsNorm.some((p) => p.includes("acuidade"));
      const isRanged = isFirearm || (def && def.category === "Distância") || propsNorm.some((p) => p.includes("municao"));
      const isTension = propsNorm.some((p) => p.includes("tensao"));
      const isHeavy = propsNorm.some((p) => p.includes("pesada"));

      let attrKey = "FOR";
      if (isRanged && !isTension) attrKey = "DES";
      else if (isFinesse || isTension) attrKey = getMod(finals.DES) >= getMod(finals.FOR) ? "DES" : "FOR";

      const attrMod = getMod(finals[attrKey]);
      const profBonusApplied = proficient ? bp : 0;
      const grau = Number((rel && rel.grau) || 0);
      const magicBonus = Math.max(Number(it.magicBonus) || 0, grau >= 5 ? 3 : (grau >= 3 ? 2 : (grau >= 1 ? 1 : 0)));
      const durPen = Number((rel && rel.durabilityPenalty) || it.durabilityPenalty || 0);

      const matCombat = (matApi && typeof matApi.getCombatModifiersForItem === "function")
        ? matApi.getCombatModifiersForItem(matIds, {
            heroLevel: totalLvl,
            isMasterwork: Boolean(it.isMasterwork || (rel && rel.isMasterwork)),
            isHaste: Boolean(rel && rel.isHaste),
            isRangedAmmo: isRanged,
            weaponDmgTypes: [def ? (def.damageType || def.dmgType || "Cortante") : "Cortante"]
          })
        : null;

      const matAtk = matCombat ? Number(matCombat.weapon.attackBonus) || 0 : 0;
      const matDmg = matCombat ? Number(matCombat.weapon.damageBonus) || 0 : 0;
      const dmgType = (matCombat && matCombat.weapon.dmgTypeOverride) || (def && (def.damageType || def.dmgType)) || "Cortante";
      const isSlashing = norm(dmgType).includes("cortant");
      const isSword = def && norm(def.group) === "espadas";

      const extraAttr = (!isRanged && isSword && titleBon.swordDoubleAttrMod) ? attrMod : 0;
      const meleeTitleAtk = !isRanged ? (titleBon.meleeAtkBonus || 0) : 0;
      const slashTitleAtk = isSlashing ? (titleBon.slashingAtkBonus || 0) : 0;
      const rangedFeatAtk = isRanged ? (featMech.rangedAttackBonus || 0) : 0;
      const heavyFeatDmg = (isHeavy && featMech.heavyWeaponDamageAddBP) ? bp : 0;

      const atkBonusBase = attrMod + extraAttr + profBonusApplied + magicBonus + matAtk + durPen + meleeTitleAtk + slashTitleAtk + rangedFeatAtk;
      const atkBonus = atkBonusBase + exhPen;
      const dmgBonus = attrMod + extraAttr + magicBonus + matDmg + durPen + heavyFeatDmg;

      const baseDie = (modApi && def && typeof modApi.getEffectiveDamageDie === "function")
        ? modApi.getEffectiveDamageDie(def, appliedMods, false)
        : ((def && (def.damageDie || def.dmg)) || it.dmg || "1d6");

      const rawMasteries = (modApi && def && typeof modApi.getEffectiveMasteries === "function")
        ? modApi.getEffectiveMasteries(def, appliedMods, matCombat ? matCombat.weapon.extraMasteries : [])
        : ((def && def.baseMastery) ? [def.baseMastery] : []);
      const masteries = proficient ? rawMasteries : [];

      const extraDice = [];
      if (grau >= 2 && rel && rel.element) extraDice.push({ dice: grau >= 4 ? "1d8" : "1d6", type: rel.element });
      if (matCombat && matCombat.weapon.extraDamageDice) extraDice.push(...matCombat.weapon.extraDamageDice);

      const flatElemental = [];
      if (matCombat && matCombat.weapon.flatElemental) flatElemental.push(...matCombat.weapon.flatElemental);
      if (isSlashing && titleBon.slashingThunderBonus) flatElemental.push({ amount: titleBon.slashingThunderBonus, type: "Trovejante" });

      const critMin = Math.max(16, Math.min(titleBon.weaponCritRange || 20, 20 - ((matCombat && matCombat.weapon.critRangeBonus) || 0)));

      const notes = ((matCombat && matCombat.weapon.notes) || []).slice();
      if (!proficient) {
        notes.unshift(
          isFirearm
            ? `⚠️ Sem proficiência em Armas de Fogo: não soma BP (+${bp}) no acerto e não aplica Maestrias.`
            : `⚠️ Sem proficiência com esta arma: não soma BP (+${bp}) no acerto e não aplica Maestrias.`
        );
      }

      const displayName = `${(rel && rel.customName) || it.name}${!proficient ? " ⚠️ (Sem Prof.)" : ""}`;

      const entry = {
        id: it.id,
        name: displayName,
        equipped: Boolean(it.equipped) && !inDroppedPack,
        inDroppedPack,
        isFirearm,
        proficient,
        grau,
        attrKey,
        atkBonus,
        atkBonusBase,
        dmgDie: baseDie,
        dmgBonus,
        dmgType,
        extraDice,
        flatElemental,
        critMin,
        props,
        masteries,
        notes
      };

      if (inDroppedPack) dropped.push(entry);
      else accessible.push(entry);
    });

    const monkLvl = getClassLevel(prof, "monge");
    const lutLvl = getClassLevel(prof, "lutador");
    const martialLvl = Math.max(monkLvl, lutLvl);
    const dieRank = { "1": 1, "1d4": 4, "1d6": 6, "1d8": 8, "1d10": 10, "1d12": 12 };

    let unarmedDie = martialLvl >= 17 ? "1d12" : (martialLvl >= 11 ? "1d10" : (martialLvl >= 5 ? "1d8" : (martialLvl >= 1 ? "1d6" : "1")));
    if (featMech.unarmedMinDie && (dieRank[featMech.unarmedMinDie] || 0) > (dieRank[unarmedDie] || 0)) {
      unarmedDie = featMech.unarmedMinDie;
    }

    const racialNatural = (spApi && typeof spApi.getEffectiveUnarmedAttack === "function")
      ? spApi.getEffectiveUnarmedAttack(ch.speciesId, ch.subraceId)
      : null;

    let unarmedName = "Ataque Desarmado (5.5e)";
    let unarmedDmgType = "Concussão";
    if (racialNatural) {
      unarmedName = `Ataque Natural: ${racialNatural.name}`;
      unarmedDmgType = racialNatural.damageType || "Cortante";
      if ((dieRank[racialNatural.die] || 0) > (dieRank[unarmedDie] || 0)) {
        unarmedDie = racialNatural.die;
      }
    }

    const unarmedAttr = (monkLvl >= 1 && getMod(finals.DES) > getMod(finals.FOR)) ? "DES" : "FOR";
    const uMod = getMod(finals[unarmedAttr]);
    const unarmedAtkBase = uMod + bp + (titleBon.meleeAtkBonus || 0);

    accessible.push({
      id: "unarmed_strike",
      name: unarmedName,
      equipped: true,
      inDroppedPack: false,
      isFirearm: false,
      proficient: true,
      grau: 0,
      attrKey: unarmedAttr,
      atkBonus: unarmedAtkBase + exhPen,
      atkBonusBase: unarmedAtkBase,
      dmgDie: unarmedDie,
      dmgBonus: uMod + (titleBon.unarmedDmgBonus || 0),
      dmgType: unarmedDmgType,
      extraDice: [],
      flatElemental: [],
      critMin: titleBon.weaponCritRange || 20,
      props: [`Agarrar / Empurrar CD ${8 + getMod(finals.FOR) + bp}`],
      masteries: [],
      notes: norm(ch.speciesId) === "bugurso" ? ["Membros Longos: +1,5 m de alcance no seu turno."] : []
    });

    return { accessible, dropped, all: accessible.concat(dropped) };
  }

  function ensureSpellsSync(prof) {
    if (!prof.spells || typeof prof.spells !== "object") prof.spells = {};
    const sp = prof.spells;
    if (!sp.slotsSpent || typeof sp.slotsSpent !== "object") sp.slotsSpent = {};
    if (!Array.isArray(sp.slotsUsed) || sp.slotsUsed.length !== 9) sp.slotsUsed = [0,0,0,0,0,0,0,0,0];
    for (let c = 1; c <= 9; c++) {
      if (sp.slotsSpent[c] == null && Number(sp.slotsUsed[c - 1]) > 0) {
        sp.slotsSpent[c] = Number(sp.slotsUsed[c - 1]) || 0;
      }
    }
    if (sp.pactSpent == null && Number(sp.pactSlotsUsed) > 0) sp.pactSpent = Number(sp.pactSlotsUsed) || 0;
    return sp;
  }

  function syncSpellSlotsBack(prof) {
    const sp = ensureSpellsSync(prof);
    for (let c = 1; c <= 9; c++) {
      sp.slotsUsed[c - 1] = Math.max(0, Number(sp.slotsSpent[c]) || 0);
    }
    sp.pactSlotsUsed = Math.max(0, Number(sp.pactSpent) || 0);
  }

  function computeSpellcastingSummary(prof, finals, bp, titleBon, exhPen) {
    const clsApi = getClasses();
    const spState = ensureSpellsSync(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    let effFullLvl = 0;
    let pactLvl = 0;
    const castingClasses = [];

    list.forEach((entry) => {
      if (!entry || (Number(entry.level) || 0) <= 0) return;
      const cid = norm(entry.classId);
      const def = clsApi && clsApi.getClassById ? clsApi.getClassById(cid) : null;
      const cType = (def && def.casterType) || "none";
      const subNorm = norm(entry.subclass);
      const isThirdSub = cType === "none" && Number(entry.level) >= 3 && (
        subNorm.includes("cavaleiro arcano") || subNorm.includes("cavaleiro mistico") || subNorm.includes("trapaceiro arcano")
      );
      const resolved = isThirdSub ? "third" : cType;
      if (resolved === "none") return;

      if (resolved === "full") effFullLvl += Number(entry.level) || 0;
      else if (resolved === "half") effFullLvl += Math.ceil((Number(entry.level) || 0) / 2);
      else if (resolved === "third") effFullLvl += Math.floor((Number(entry.level) || 0) / 3);
      else if (resolved === "pact") pactLvl += Number(entry.level) || 0;

      const overrideAttr = spState.castingAttrOverride && spState.castingAttrOverride !== "AUTO" && ATTR_KEYS.includes(spState.castingAttrOverride)
        ? spState.castingAttrOverride
        : null;
      const attrKey = overrideAttr || (def && def.spellcastingAttr) || DEFAULT_CAST_ATTR_BY_CLASS[cid] || "INT";
      const mod = getMod(finals[attrKey]);

      castingClasses.push({
        classId: cid,
        className: (def && def.name) || entry.classId,
        attrKey,
        saveDC: 8 + bp + mod,
        attackBonus: bp + mod + exhPen,
        attackBonusBase: bp + mod
      });
    });

    const cappedFull = Math.min(20, effFullLvl);
    const standard = cappedFull > 0 ? FULL_SLOTS_TABLE[cappedFull].slice() : [0,0,0,0,0,0,0,0,0];
    const extraPerCircle = (titleBon && titleBon.extraSlotPerUnlockedCircle) || 0;
    if (extraPerCircle > 0) {
      for (let i = 0; i < standard.length; i++) {
        if (standard[i] > 0) standard[i] += extraPerCircle;
      }
    }
    const pact = pactLvl > 0 ? PACT_SLOTS_TABLE[Math.min(20, pactLvl)] : { slots: 0, circle: 1 };
    const hasAnySlots = standard.some((n) => n > 0) || pact.slots > 0;

    return {
      hasAnySlots,
      hasCasting: hasAnySlots || castingClasses.length > 0,
      castingClasses,
      standard,
      pact,
      concentration: spState.concentration || null,
      state: spState
    };
  }

  function collectResourcePools(prof, bp, finals, titleBon) {
    const pools = [];
    const ch = prof.character || {};
    const totalLvl = getTotalLevel(prof);
    const spApi = getSpecies();
    const featApi = getFeats();
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const seenIds = new Set();
    if (!ch.resourceSpent || typeof ch.resourceSpent !== "object") ch.resourceSpent = {};

    const addPool = (id, name, max, rest, desc) => {
      const m = Math.max(1, Number(max) || 1);
      if (!id || seenIds.has(id)) return;
      seenIds.add(id);
      const spent = Math.max(0, Math.min(m, Number(ch.resourceSpent[id]) || 0));
      pools.push({ id, name, max: m, spent, available: m - spent, rest: rest || "Longo", desc: desc || "" });
    };

    classes.forEach((c) => {
      if (!c) return;
      const lvl = Math.max(1, Number(c.level) || 1);
      const id = norm(c.classId);
      if (id === "barbaro")    addPool("res_furia", "🔥 Fúria", lvl >= 17 ? 6 : (lvl >= 12 ? 5 : (lvl >= 6 ? 4 : (lvl >= 3 ? 3 : 2))), "Longo (+1 Curto)");
      if (id === "bardo")      addPool("res_insp_bardo", "🎵 Inspiração Bárdica", Math.max(1, getMod(finals.CAR)), lvl >= 5 ? "Curto" : "Longo");
      if (id === "clerigo")    addPool("res_canal_div", "☀️ Canalizar Divindade", lvl >= 18 ? 4 : (lvl >= 6 ? 3 : 2), "Longo (+1 Curto)");
      if (id === "druida")     addPool("res_forma_selv", "🐾 Forma Selvagem", lvl >= 17 ? 4 : (lvl >= 6 ? 3 : 2), "Longo (+1 Curto)");
      if (id === "feiticeiro" && lvl >= 2) addPool("res_pts_feit", "✨ Pontos de Feitiçaria", lvl, "Longo");
      if (id === "guerreiro") {
        addPool("res_retomar", "🛡️ Retomar Fôlego", lvl >= 10 ? 4 : (lvl >= 4 ? 3 : 2), "Longo (+1 Curto)");
        if (lvl >= 2) addPool("res_surto", "⚡ Surto de Ação", lvl >= 17 ? 2 : 1, "Curto");
      }
      if (id === "monge" && lvl >= 2) addPool("res_foco_monge", "🌀 Pontos de Foco (Ki)", lvl, "Curto");
      if (id === "paladino")   addPool("res_imposicao", "✨ Reserva Imposição (×5 PV)", lvl, "Longo");
      if (id === "patrulheiro") addPool("res_marca_cac", "🏹 Marca do Caçador (Grátis)", lvl >= 17 ? 6 : (lvl >= 13 ? 5 : (lvl >= 9 ? 4 : (lvl >= 5 ? 3 : 2))), "Longo");
      if (id === "shinobi")    addPool("res_chakra", "🌀 Pontos de Chakra", Math.max(2, lvl + getMod(finals.SAB)), "Curto");
      if (id === "lutador")    addPool("res_vigor_lut", "🥊 Fôlego de Combate", Math.max(2, bp), "Curto");
      if (id === "martir")     addPool("res_sangue_martir", "🩸 Dados de Sacrifício", Math.max(2, lvl), "Longo");
    });

    if (spApi && typeof spApi.getResourcePools === "function") {
      spApi.getResourcePools(ch.speciesId, ch.subraceId, totalLvl, bp).forEach((rp) => {
        addPool(`sp_${rp.id}`, `🧬 ${rp.name}`, rp.max, rp.rest === "short" ? "Curto" : "Longo", rp.desc);
      });
    }

    if (featApi && typeof featApi.getFeatMechanicalBonuses === "function") {
      const fm = featApi.getFeatMechanicalBonuses(prof);
      (fm.extraPools || []).forEach((rp) => {
        const m = rp.max === "BP" ? bp : Number(rp.max) || 1;
        addPool(`ft_${rp.id}`, `🏆 ${rp.name}`, m, rp.rest === "short" ? "Curto" : "Longo");
      });
    }

    (titleBon.resourcePools || []).forEach((rp) => {
      const m = rp.max === "BP" ? bp : (rp.max === "HALF_BP" ? Math.max(1, Math.floor(bp / 2)) : Number(rp.max) || 1);
      addPool(rp.id, `👑 ${rp.name}`, m, rp.rest === "short" ? "Curto" : "Longo");
    });

    return pools;
  }

  /* --------------------------------------------------------------------------
     5. SNAPSHOT CONSOLIDADO DA FICHA (`buildSheetSnapshot`)
     -------------------------------------------------------------------------- */
  function buildSheetSnapshot(profile) {
    const p = resolveProfile(profile);
    const st = getStore();
    const prereq = getPrereq();
    const enc = getEncumb();
    const timeApi = getTime();
    const clsApi = getClasses();
    const spApi = getSpecies();
    if (!p || !p.character) return null;

    if (st && typeof st.syncCharacterCompatibility === "function") {
      st.syncCharacterCompatibility(p);
    }

    const ch = p.character;
    if (!Array.isArray(ch.conditions)) ch.conditions = [];
    if (!Array.isArray(ch.humanoidConditions)) ch.humanoidConditions = [];
    if (!ch.resourceSpent || typeof ch.resourceSpent !== "object") ch.resourceSpent = {};
    if (!ch.classState || typeof ch.classState !== "object") ch.classState = {};
    if (!ch.vitals) ch.vitals = {};
    if (!ch.vitals.deathSaves) ch.vitals.deathSaves = { ok: 0, fail: 0 };

    const totalLvl = getTotalLevel(p);
    const bp = st && typeof st.getBP === "function" ? st.getBP(totalLvl) : (Math.ceil(totalLvl / 4) + 1);
    const attrData = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(p)
      : { finals: ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 }, mods: {} };
    const finals = attrData.finals;
    const mods = {};
    ATTR_KEYS.forEach((k) => { mods[k] = getMod(finals[k]); });

    const titleBon = getTitleBonuses(p);
    const encState = enc && typeof enc.getEncumbranceState === "function" ? enc.getEncumbranceState(p) : null;
    const condImpacts = getConditionImpacts(p, encState);
    const exhPen = condImpacts.d20Penalty;

    const acRaw = prereq && typeof prereq.computeAC === "function"
      ? prereq.computeAC(p)
      : { total: 10 + mods.DES, ac: 10 + mods.DES, breakdown: `Base 10 + DES ${fmtMod(mods.DES)}` };
    const extraTitAc = Number(titleBon.acFlatBonus) || 0;
    const ac = {
      total: Number(acRaw.ac != null ? acRaw.ac : acRaw.total) + extraTitAc,
      breakdown: extraTitAc ? `${acRaw.breakdown} • Títulos (+${extraTitAc})` : acRaw.breakdown
    };

    const spdRaw = prereq && typeof prereq.computeSpeed === "function"
      ? prereq.computeSpeed(p)
      : { total: 9, speed: 9, flySpeed: 0, swimSpeed: 0, climbSpeed: 0, flyBlocked: false, breakdown: "Base 9 m" };
    const speed = {
      total: Number(spdRaw.speed != null ? spdRaw.speed : spdRaw.total),
      fly: spdRaw.flySpeed || (titleBon.flySpeedAddWalk ? Number(spdRaw.speed || spdRaw.total) : 0),
      swim: spdRaw.swimSpeed || 0,
      climb: spdRaw.climbSpeed || (titleBon.climbSpeedEqualWalk ? Number(spdRaw.speed || spdRaw.total) : 0),
      flyBlocked: Boolean(spdRaw.flyBlocked),
      breakdown: spdRaw.breakdown || ""
    };

    const initRaw = prereq && typeof prereq.computeInitiative === "function"
      ? prereq.computeInitiative(p)
      : { total: mods.DES, breakdown: `DES ${fmtMod(mods.DES)}` };
    const initiative = {
      base: initRaw.total,
      total: initRaw.total + exhPen,
      breakdown: exhPen !== 0 ? `${initRaw.breakdown} • Exaustão (${exhPen})` : initRaw.breakdown,
      advantage: condImpacts.advantageOnInitiative,
      disadvantage: condImpacts.disadvantageOnInitiative
    };

    const hpMax = Math.max(1, Number(ch.hpMax) || 10);
    const hpCurrent = Math.max(0, Math.min(hpMax, Number(ch.hpCurrent) || 0));
    const hpTemp = Math.max(0, Number(ch.hpTemp) || 0);
    const hpPct = Math.max(0, Math.min(100, Math.round((hpCurrent / hpMax) * 100)));
    const isBloodied = hpCurrent > 0 && hpCurrent <= Math.floor(hpMax / 2);
    const rule50On = Boolean(st && typeof st.isRuleEnabled === "function" && st.isRuleEnabled("optRegra50"));

    const firstClassDef = (clsApi && ch.classes && ch.classes[0]) ? clsApi.getClassById(ch.classes[0].classId) : null;
    const saveProfs = (Array.isArray(ch.saveProfs) && ch.saveProfs.length)
      ? ch.saveProfs
      : ((firstClassDef && Array.isArray(firstClassDef.saves)) ? firstClassDef.saves : []);

    const saves = {};
    ATTR_KEYS.forEach((k) => {
      const proficient = saveProfs.includes(k);
      const bonus = mods[k] + (proficient ? bp : 0) + exhPen;
      const autoFail = condImpacts.autoFailStrDexSaves && (k === "FOR" || k === "DES");
      const disadvantage = !autoFail && (
        (k === "DES" && condImpacts.disadvantageOnDexSaves) ||
        (["FOR", "DES", "CON"].includes(k) && condImpacts.disadvantageOnPhysical)
      );
      saves[k] = { key: k, label: ATTR_LABELS[k], proficient, bonus, autoFail, disadvantage };
    });

    const skillProfs = new Set((ch.skillProfs || []).map(normalizeSkillId));
    const expSet = new Set([].concat(ch.expertiseSkills || [], titleBon.expertiseSkills || []).map(normalizeSkillId));
    const hasJackOfAllTrades = getClassLevel(p, "bardo") >= 2;

    const skills = DEFAULT_SKILLS.map((sk) => {
      const isExpertise = expSet.has(sk.id);
      const isProficient = isExpertise || skillProfs.has(sk.id);
      const profAdd = isExpertise ? bp * 2 : (isProficient ? bp : (hasJackOfAllTrades ? Math.floor(bp / 2) : 0));
      const titAdd = (titleBon.skillBonus && titleBon.skillBonus[sk.id]) || 0;
      const total = mods[sk.attr] + profAdd + titAdd + exhPen;
      const disadvantage = condImpacts.disadvantageOnChecks || (["FOR", "DES", "CON"].includes(sk.attr) && condImpacts.disadvantageOnPhysical);
      return {
        id: sk.id,
        name: sk.name,
        attr: sk.attr,
        isProficient,
        isExpertise,
        total,
        disadvantage
      };
    });

    const findSkillTotal = (id) => {
      const s = skills.find((x) => x.id === id);
      return s ? s.total : 0;
    };

    const passives = {
      perception: 10 + findSkillTotal("percepcao") + (titleBon.passivePercepBonus || 0),
      investigation: 10 + findSkillTotal("investigacao"),
      insight: 10 + findSkillTotal("intuicao")
    };

    const spObj = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
    const creatureType = titleBon.creatureTypeOverride || (spObj && spObj.creatureType) || "Humanoide";
    const darkvision = spApi && typeof spApi.getEffectiveDarkvision === "function"
      ? spApi.getEffectiveDarkvision(ch.speciesId, ch.subraceId)
      : 0;

    const hitDice = timeApi && typeof timeApi.getHitDiceSummary === "function"
      ? timeApi.getHitDiceSummary(p)
      : [];
    const hitDiceAvailable = hitDice.reduce((s, h) => s + h.available, 0);
    const hitDiceMax = hitDice.reduce((s, h) => s + h.max, 0) || totalLvl;

    const maxAttune = st && typeof st.getMaxAttunementSlots === "function" ? st.getMaxAttunementSlots(p) : 3;
    const attunedCount = (p.inventory && Array.isArray(p.inventory.attunedIds)) ? p.inventory.attunedIds.length : 0;
    const hasFirearmProf = Boolean(prereq && typeof prereq.hasFirearmProficiency === "function" && prereq.hasFirearmProficiency(p));

    return {
      profile: p,
      totalLevel: totalLvl,
      bp,
      finals,
      mods,
      hp: {
        current: hpCurrent,
        max: hpMax,
        temp: hpTemp,
        pct: hpPct,
        isBloodied,
        isVulnerable50: isBloodied && rule50On,
        deathSaves: ch.vitals.deathSaves
      },
      hitDice: { list: hitDice, available: hitDiceAvailable, max: hitDiceMax },
      ac,
      speed,
      initiative,
      saves,
      skills,
      passives,
      creatureType,
      darkvision,
      hasFirearmProficiency: hasFirearmProf,
      defenses: getDefenseSummary(p),
      conditions: condImpacts,
      attacks: buildAttacks(p, finals, bp, titleBon, exhPen),
      spellcasting: computeSpellcastingSummary(p, finals, bp, titleBon, exhPen),
      resources: collectResourcePools(p, bp, finals, titleBon),
      encumbrance: encState,
      attunement: { used: attunedCount, max: maxAttune },
      rules: {
        optCriticosBrutais: Boolean(!st || st.isRuleEnabled("optCriticosBrutais")),
        optCondicoesHumanoides: Boolean(!st || st.isRuleEnabled("optCondicoesHumanoides")),
        optRegra50: rule50On
      }
    };
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SHEET` v7.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_SHEET = {
    VERSION: "7.2.0",
    ATTR_KEYS,
    ATTR_LABELS,
    DEFAULT_SKILLS,
    DAMAGE_TYPES,
    PHYSICAL_IDS,
    CONDITIONS_55E,
    FULL_SLOTS_TABLE,
    PACT_SLOTS_TABLE,

    buildSheetSnapshot,
    getDefenseSummary,
    getConditionImpacts,
    ensureManualDamageProfile,
    toggleManualDefense,
    toggleRagePhysicalResistance,
    clearManualDefenses,
    ensureSpellsSync,
    syncSpellSlotsBack,
    getMod,
    fmtMod
  };
})(window);
