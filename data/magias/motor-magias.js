/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 50: MOTOR DO GRIMÓRIO DE MAGIAS 5.5e
   Arquivo: data/magias/motor-magias.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/codex/regras-maestrias.js (GRIMORIO_RNG)
   Correções consolidadas (v4.2 — Fix B5.1 & B5.2):
     - Define `rollDie(sides)` conectado ao Web Crypto CSPRNG (`GRIMORIO_RNG`)
     - Trava real de limites por classe (`canAddSpellToClass`, `addSpellToClass`,
       `removeSpellFromClass`) operando sobre `profile.spells.byClass[classId]`
     - Separação real de espaços padrão (multiclasse) e Magia de Pacto por
       classe (Bruxo / Xamã), respeitando círculos individuais de preparação
     - Aliases completos (`METAMAGIC_LIST`, `INVOCATIONS_LIST`, `computeSpellSlots`)
       e registradores para `metamagia-invocacoes.js` e `circulo-0.js..circulo-9.js`
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONSTANTES DE ESCOLAS, ALIASES DE LISTAS & TABELAS BASE 5.5e
     -------------------------------------------------------------------------- */
  const SPELL_SCHOOLS = [
    "Abjuração",
    "Adivinhação",
    "Conjuração",
    "Encantamento",
    "Evocação",
    "Ilusão",
    "Necromancia",
    "Transmutação"
  ];

  const CLASS_SPELL_LIST_ALIAS = {
    bardo: "bardo",
    bruxo: "bruxo",
    clerigo: "clerigo",
    druida: "druida",
    feiticeiro: "feiticeiro",
    mago: "mago",
    paladino: "paladino",
    patrulheiro: "patrulheiro",
    artifice: "artifice",
    martir: "paladino",      // PDF Mártir: lista de Paladino
    xama: "druida",          // PDF Xamã: lista de Druida
    guerreiro: "mago",       // Cavaleiro Arcano: lista de Mago
    ladino: "mago",          // Trapaceiro Arcano: lista de Mago
    cozinheiro: "todas",     // PDF Cozinheiro: Iniciado em Magia (qualquer lista)
    curandeiro: "curandeiro" // Hematologista: Moldar Sangue
  };

  const CANTRIPS_BY_CLASS = {
    bardo:       [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    bruxo:       [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    clerigo:     [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
    druida:      [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    feiticeiro:  [4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6],
    mago:        [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
    artifice:    [2,2,2,2,2,2,2,2,2,3,3,3,3,4,4,4,4,4,4,4],
    xama:        [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    cozinheiro:  [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
    guerreiro:   [0,0,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3],
    ladino:      [0,0,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4]
  };

  const PREPARED_BY_CLASS = {
    bardo:       [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,22,22,22],
    bruxo:       [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
    clerigo:     [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
    druida:      [4,5,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
    feiticeiro:  [2,4,6,7,9,10,11,12,14,15,16,16,17,17,18,18,19,20,21,22],
    mago:        [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,21,22,23,24,25],
    paladino:    [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
    patrulheiro: [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
    artifice:    [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
    martir:      [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
    xama:        [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
    cozinheiro:  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    guerreiro:   [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],
    ladino:      [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13]
  };

  /* --------------------------------------------------------------------------
     2. ARRAYS MODULARES (MAGIAS, METAMAGIA & INVOCAÇÕES MÍSTICAS)
     -------------------------------------------------------------------------- */
  const SPELLS_LIST = [];
  const SPELLS_BY_ID = {};
  const SPELLS_BY_NORM_NAME = {};
  const LOADED_SPELL_PACKS = [];

  const METAMAGIC_55E = [];
  const ELDRITCH_INVOCATIONS_55E = [];

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function slugify(str) {
    return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }

  function rollDie(sides) {
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(sides);
    }
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") {
      return global.LIVRO_ALMA_STORE.rollDie(sides);
    }
    return Math.floor(Math.random() * Math.max(2, Number(sides) || 20)) + 1;
  }

  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getClassesApi() { return global.LIVRO_ALMA_CLASSES || null; }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  /* --------------------------------------------------------------------------
     3. REGISTRADORES MODULARES (MAGIAS, METAMAGIA & INVOCAÇÕES)
     -------------------------------------------------------------------------- */
  function normalizeSpell(raw, packName) {
    const name = raw.name || raw.n || "Magia Sem Nome";
    const level = Math.max(0, Math.min(9, parseInt(raw.level != null ? raw.level : raw.l, 10) || 0));
    const id = raw.id || slugify(name);
    const classes = Array.isArray(raw.classes || raw.cls)
      ? (raw.classes || raw.cls).map((x) => String(x).toLowerCase())
      : [];

    return {
      id,
      name,
      enName: raw.enName || raw.en || "",
      level,
      school: raw.school || raw.s || "Evocação",
      castingTime: raw.castingTime || raw.t || "1 Ação",
      range: raw.range || raw.r || "9 m",
      duration: raw.duration || raw.d || "Instantânea",
      components: raw.components || raw.c || "V, S",
      materialDesc: raw.materialDesc || raw.mat || "",
      concentration: Boolean(raw.concentration != null ? raw.concentration : raw.conc),
      ritual: Boolean(raw.ritual != null ? raw.ritual : raw.rit),
      classes,
      attackType: raw.attackType || raw.atk || null,
      saveAttr: raw.saveAttr || raw.save || null,
      damageDice: raw.damageDice || raw.dmg || null,
      damageType: raw.damageType || raw.dmgType || null,
      healDice: raw.healDice || raw.heal || null,
      desc: raw.desc || "",
      higherLevel: raw.higherLevel || raw.up || "",
      source: raw.source || packName || "5.5e",
      isCustom: Boolean(raw.isCustom)
    };
  }

  function registerSpellPack(packName, entries) {
    let added = 0;
    (entries || []).forEach((raw) => {
      if (!raw) return;
      const sp = normalizeSpell(raw, packName);
      if (SPELLS_BY_ID[sp.id]) {
        const idx = SPELLS_LIST.findIndex((x) => x.id === sp.id);
        if (idx >= 0) SPELLS_LIST[idx] = sp;
      } else {
        SPELLS_LIST.push(sp);
        added++;
      }
      SPELLS_BY_ID[sp.id] = sp;
      if (!SPELLS_BY_NORM_NAME[norm(sp.name)]) {
        SPELLS_BY_NORM_NAME[norm(sp.name)] = sp;
      }
      if (sp.enName) SPELLS_BY_NORM_NAME[norm(sp.enName)] = sp;
    });

    if (packName && !LOADED_SPELL_PACKS.some((p) => p.name === packName)) {
      LOADED_SPELL_PACKS.push({ name: packName, count: (entries || []).length });
    }
    return added;
  }

  function registerMetamagicPack(entries) {
    (entries || []).forEach((m) => {
      if (!m || !m.id) return;
      const idx = METAMAGIC_55E.findIndex((x) => x.id === m.id);
      if (idx >= 0) METAMAGIC_55E[idx] = m;
      else METAMAGIC_55E.push(m);
    });
    return METAMAGIC_55E.length;
  }

  function registerInvocationsPack(entries) {
    (entries || []).forEach((inv) => {
      if (!inv || !inv.id) return;
      const idx = ELDRITCH_INVOCATIONS_55E.findIndex((x) => x.id === inv.id);
      if (idx >= 0) ELDRITCH_INVOCATIONS_55E[idx] = inv;
      else ELDRITCH_INVOCATIONS_55E.push(inv);
    });
    return ELDRITCH_INVOCATIONS_55E.length;
  }

  // Registra as 2 magias exclusivas dos PDFs da campanha
  registerSpellPack("PDFs da Campanha (Exclusivas)", [
    {
      id: "moldar_sangue",
      n: "Moldar Sangue",
      en: "Shape Blood",
      l: 0,
      s: "Transmutação",
      t: "1 Ação",
      r: "9 m",
      d: "Especial",
      c: "S",
      cls: ["curandeiro"],
      source: "PDF Curandeiro (Hematologista)",
      desc: "Truque exclusivo do Curandeiro Hematologista (Nv.3). Escolha: (1) Controla e suspende até 2 L de sangue fora do corpo enquanto usar sua Ação; (2) Coagula até 2 L de sangue fora do corpo e encerra qualquer pilha da condição Hemorragia em uma criatura; (3) Estabiliza uma criatura dentro de 9 m; (4) Identifica o tipo sanguíneo com 1 gota. Nv.11 libera Hemostasia (resistência física + estabilização automática); Nv.18 libera Hemorragia progressiva (1d6→5d6)."
    },
    {
      id: "servo_homunculo",
      n: "Servo Homúnculo",
      en: "Homunculus Servant",
      l: 2,
      s: "Conjuração",
      t: "1 Hora (Ritual)",
      r: "3 m",
      d: "Instantânea",
      c: "V, S, M",
      mat: "Uma gema ou cristal no valor de 100+ po",
      rit: true,
      cls: ["artifice"],
      source: "PDF Artífice 5.5e",
      desc: "Invoca um Constructo Miúdo aliado (CA 13, PV 5 + 5/círculo, Desl. 6 m / Voo 9 m, Telepatia 1,5 km, Evasão). Age logo após seu turno obedecendo sem exigir ação sua. Golpe de Energia (1,5 m ou 9 m): 1d6 + círculo Energia. Reação Canalizar Magia: entrega suas magias de toque a até 36 m.",
      up: "Os PV (5 + 5×círculo), Dados de Vida (d4), Vínculo Mágico e dano do Golpe de Energia escalam com o círculo do espaço gasto."
    }
  ]);

  /* --------------------------------------------------------------------------
     4. BUSCA & FILTROS NO ACERVO COMPLETO
     -------------------------------------------------------------------------- */
  function getAllSpells(customSpells) {
    const customs = Array.isArray(customSpells)
      ? customSpells.map((s) => normalizeSpell(Object.assign({}, s, { isCustom: true, source: "Personalizada" })))
      : [];
    return SPELLS_LIST.concat(customs);
  }

  function findSpellById(id, customSpells) {
    if (!id) return null;
    if (SPELLS_BY_ID[id]) return SPELLS_BY_ID[id];
    if (Array.isArray(customSpells)) {
      const found = customSpells.find((s) => s && (s.id === id || slugify(s.name || s.n) === id));
      if (found) return normalizeSpell(Object.assign({}, found, { isCustom: true }));
    }
    return null;
  }

  function findSpellByName(name, customSpells) {
    if (!name) return null;
    const key = norm(name);
    if (SPELLS_BY_NORM_NAME[key]) return SPELLS_BY_NORM_NAME[key];
    if (Array.isArray(customSpells)) {
      const found = customSpells.find((s) => s && norm(s.name || s.n) === key);
      if (found) return normalizeSpell(Object.assign({}, found, { isCustom: true }));
    }
    return null;
  }

  function spellBelongsToClass(spell, classId, magicalSecretsUnlocked) {
    if (!spell || !classId || classId === "all") return true;
    const mapped = CLASS_SPELL_LIST_ALIAS[norm(classId)] || norm(classId);
    if (mapped === "todas") return true;
    const clsArr = Array.isArray(spell.classes) ? spell.classes : [];
    if (clsArr.includes(mapped)) return true;
    if (magicalSecretsUnlocked && norm(classId) === "bardo") {
      return clsArr.some((c) => ["clerigo", "druida", "mago"].includes(c));
    }
    return false;
  }

  function filterSpells(filters, customSpells) {
    const f = filters || {};
    const list = getAllSpells(customSpells);
    const q = norm(f.query || "");

    return list
      .filter((sp) => {
        if (f.circle !== undefined && f.circle !== "all" && Number(f.circle) !== sp.level) return false;
        if (f.maxCircle != null && sp.level > Number(f.maxCircle)) return false;
        if (f.school && f.school !== "all" && sp.school !== f.school) return false;
        if (f.concentrationOnly && !sp.concentration) return false;
        if (f.ritualOnly && !sp.ritual) return false;
        if (f.castingTime && f.castingTime !== "all") {
          const ct = norm(sp.castingTime);
          if (f.castingTime === "acao" && !ct.includes("1 acao")) return false;
          if (f.castingTime === "bonus" && !ct.includes("bonus")) return false;
          if (f.castingTime === "reacao" && !ct.includes("reacao")) return false;
          if (f.castingTime === "longo" && (ct.includes("1 acao") || ct.includes("bonus") || ct.includes("reacao"))) return false;
        }
        if (f.classId && f.classId !== "all") {
          if (Array.isArray(f.classId)) {
            if (!f.classId.some((cid) => spellBelongsToClass(sp, cid, f.magicalSecretsUnlocked))) return false;
          } else if (!spellBelongsToClass(sp, f.classId, f.magicalSecretsUnlocked)) {
            return false;
          }
        }
        if (q) {
          const hay = norm(`${sp.name} ${sp.enName} ${sp.school} ${sp.desc} ${sp.damageType || ""}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.level - b.level) || a.name.localeCompare(b.name, "pt-BR"));
  }

  /* --------------------------------------------------------------------------
     5. PERFIL DE CONJURAÇÃO & GESTÃO COM TRAVA REAL POR CLASSE (FIX B5.1/B5.2)
     -------------------------------------------------------------------------- */
  function createDefaultSpellState() {
    return {
      manualCaster: false,
      castingAttrOverride: "AUTO",
      activeClassTab: null,
      byClass: {},
      slotsUsed: [0,0,0,0,0,0,0,0,0],
      pactSlotsUsed: 0,
      arcanumUsed: {},
      innateUsesSpent: {},
      cantripIds: [],
      preparedIds: [],
      spellbookIds: [],
      extraAlwaysPrepared: [],
      metamagicIds: [],
      invocationIds: [],
      concentration: null,
      customSpells: []
    };
  }

  function computeSpellSlots(classEntries) {
    const clsApi = getClassesApi();
    if (clsApi && typeof clsApi.computeMulticlassSlots === "function") {
      return clsApi.computeMulticlassSlots(classEntries);
    }
    return {
      effectiveCasterLevel: 0,
      standardSlots: [0,0,0,0,0,0,0,0,0],
      pactSlots: 0,
      pactCircle: 0,
      pactSources: [],
      mysticArcanumMax: 0
    };
  }

  function computeSpellcastingProfile(profileOrChar, focusMaterialBonus) {
    const clsApi = getClassesApi();
    const isFullProfile = Boolean(profileOrChar && profileOrChar.character);
    const ch = isFullProfile ? profileOrChar.character : (profileOrChar || {});
    const spState = (isFullProfile ? profileOrChar.spells : ch.spells) || createDefaultSpellState();
    const entries = Array.isArray(ch.classes) ? ch.classes : [];
    const totalLevel = clsApi ? clsApi.getTotalLevel(entries) : 1;
    const bp = clsApi ? clsApi.getBP(totalLevel) : 2;

    let attrs = ch.finalAttrs || ch.baseAttrs || { INT: 10, SAB: 10, CAR: 10 };
    if (isFullProfile && global.LIVRO_ALMA_PREREQ && typeof global.LIVRO_ALMA_PREREQ.getEffectiveAttributes === "function") {
      attrs = global.LIVRO_ALMA_PREREQ.getEffectiveAttributes(profileOrChar).finals;
    }

    const focusBonus = Number(focusMaterialBonus) || 0;
    const classChoices = ch.sealedDecisions || {};
    const limitsBundle = clsApi && typeof clsApi.computeClassSpellcastingLimits === "function"
      ? clsApi.computeClassSpellcastingLimits(entries, attrs, classChoices)
      : { isMulticlassCaster: false, perClass: [], slots: computeSpellSlots(entries) };

    // Aplica bônus do Foco de Conjuração em todas as classes conjuradoras
    const perClass = limitsBundle.perClass.map((c) => Object.assign({}, c, {
      spellAttackBonus: c.spellAttackBonus + focusBonus,
      focusMaterialBonus: focusBonus
    }));

    const cantripsLimit = perClass.reduce((s, c) => s + (c.maxCantrips || 0), 0);
    const preparedLimit = perClass.reduce((s, c) => s + (c.maxSpells || 0), 0);

    // Determina atributo principal automático (maior modificador entre as classes conjuradoras)
    let autoAttr = "INT";
    let bestMod = -99;
    perClass.forEach((c) => {
      const m = clsApi ? clsApi.getMod(attrs[c.attr]) : Math.floor(((attrs[c.attr] || 10) - 10) / 2);
      if (m > bestMod) {
        bestMod = m;
        autoAttr = c.attr;
      }
    });

    const castAttr = (spState.castingAttrOverride && spState.castingAttrOverride !== "AUTO")
      ? spState.castingAttrOverride
      : autoAttr;
    const castMod = clsApi ? clsApi.getMod(attrs[castAttr]) : Math.floor(((attrs[castAttr] || 10) - 10) / 2);

    // Sempre Preparadas (Classes + Subclasses + Espécie)
    const alwaysPreparedAuto = [];
    perClass.forEach((c) => {
      (c.alwaysPrepared || []).forEach((spName) => {
        alwaysPreparedAuto.push({
          name: spName,
          classId: c.classId,
          origin: c.subclass ? `${c.className} (${c.subclass})` : c.className
        });
      });
    });

    if (global.LIVRO_ALMA_ESPECIES && typeof global.LIVRO_ALMA_ESPECIES.getInnateSpellsForLevel === "function" && ch.speciesId) {
      global.LIVRO_ALMA_ESPECIES.getInnateSpellsForLevel(ch.speciesId, ch.subraceId, totalLevel).forEach((inn) => {
        alwaysPreparedAuto.push({
          name: inn.name,
          classId: "species",
          origin: inn.origin || "Espécie",
          freePerLong: inn.freePerLong || 0
        });
      });
    }

    const isCaster = (clsApi && typeof clsApi.isSpellcastingCharacter === "function")
      ? clsApi.isSpellcastingCharacter(entries, spState.manualCaster)
      : (perClass.length > 0 || Boolean(spState.manualCaster));

    return {
      isSpellcaster: isCaster,
      isMulticlassCaster: perClass.length > 1,
      perClass,
      castingAttr: castAttr,
      castingMod: castMod,
      spellSaveDC: 8 + bp + castMod,
      spellAttackBonus: bp + castMod + focusBonus,
      focusMaterialBonus: focusBonus,
      cantripsLimit,
      preparedLimit,
      casterClasses: perClass,
      alwaysPreparedAuto,
      slots: limitsBundle.slots
    };
  }

  function ensureClassBook(profile, classId) {
    const store = getStore();
    if (store && typeof store.ensureClassSpellbook === "function") {
      return store.ensureClassSpellbook(classId, profile);
    }
    if (!profile.spells) profile.spells = createDefaultSpellState();
    if (!profile.spells.byClass) profile.spells.byClass = {};
    if (!profile.spells.byClass[classId]) {
      profile.spells.byClass[classId] = {
        cantripIds: [],
        preparedIds: [],
        spellbookIds: [],
        alwaysPreparedIds: [],
        slotsUsed: [0,0,0,0,0,0,0,0,0],
        pactSlotsUsed: 0
      };
    }
    return profile.spells.byClass[classId];
  }

  function syncLegacySpellArrays(profile) {
    if (!profile || !profile.spells || !profile.spells.byClass) return;
    const cSet = new Set();
    const pSet = new Set();
    const bSet = new Set();
    Object.keys(profile.spells.byClass).forEach((cid) => {
      const bk = profile.spells.byClass[cid];
      if (!bk) return;
      (bk.cantripIds || []).forEach((id) => cSet.add(id));
      (bk.preparedIds || []).forEach((id) => pSet.add(id));
      (bk.spellbookIds || []).forEach((id) => bSet.add(id));
    });
    profile.spells.cantripIds = Array.from(cSet);
    profile.spells.preparedIds = Array.from(pSet);
    profile.spells.spellbookIds = Array.from(bSet);
  }

  /**
   * B5.1: Valida se o jogador pode adicionar uma magia/truque ao grimório da
   * classe selecionada, bloqueando excessos acima do teto real da classe/nível.
   */
  function canAddSpellToClass(profile, classId, spellOrId, targetBucket) {
    if (!profile) return { ok: false, reason: "Nenhum perfil ativo." };
    const sp = typeof spellOrId === "string"
      ? findSpellById(spellOrId, profile.spells && profile.spells.customSpells)
      : spellOrId;
    if (!sp) return { ok: false, reason: "Magia não encontrada no acervo." };

    const castProfile = computeSpellcastingProfile(profile, 0);
    const clsLimit = castProfile.perClass.find((c) => c.classId === classId) || castProfile.perClass[0] || null;
    const book = ensureClassBook(profile, clsLimit ? clsLimit.classId : (classId || "geral"));
    const clsApi = getClassesApi();

    if (clsApi && typeof clsApi.checkSpellAdditionLimit === "function") {
      return clsApi.checkSpellAdditionLimit(clsLimit, book, sp, targetBucket || "prepared", isGmUnlocked());
    }
    return { ok: true, reason: "" };
  }

  function addSpellToClass(profile, classId, spellOrId, targetBucket) {
    const sp = typeof spellOrId === "string"
      ? findSpellById(spellOrId, profile && profile.spells && profile.spells.customSpells)
      : spellOrId;
    const check = canAddSpellToClass(profile, classId, sp, targetBucket);
    if (!check.ok) return check;

    const book = ensureClassBook(profile, classId);
    const circle = Number(sp.level) || 0;

    if (circle === 0) {
      if (!book.cantripIds.includes(sp.id)) book.cantripIds.push(sp.id);
    } else if (targetBucket === "spellbook") {
      if (!book.spellbookIds.includes(sp.id)) book.spellbookIds.push(sp.id);
    } else {
      if (!book.preparedIds.includes(sp.id)) book.preparedIds.push(sp.id);
      if (!book.spellbookIds.includes(sp.id)) book.spellbookIds.push(sp.id);
    }

    syncLegacySpellArrays(profile);
    const st = getStore();
    if (st) {
      st.save(`spells:add:${classId}`);
      st.emit("spells:changed", { profileId: profile.id, classId, spellId: sp.id, action: "add" });
    }
    return { ok: true, spell: sp, classId };
  }

  function removeSpellFromClass(profile, classId, spellId, targetBucket) {
    if (!profile || !classId || !spellId) return { ok: false, reason: "Dados inválidos." };
    const book = ensureClassBook(profile, classId);

    book.cantripIds = (book.cantripIds || []).filter((id) => id !== spellId);
    if (targetBucket === "spellbook") {
      book.spellbookIds = (book.spellbookIds || []).filter((id) => id !== spellId);
      book.preparedIds = (book.preparedIds || []).filter((id) => id !== spellId);
    } else {
      book.preparedIds = (book.preparedIds || []).filter((id) => id !== spellId);
    }

    syncLegacySpellArrays(profile);
    const st = getStore();
    if (st) {
      st.save(`spells:remove:${classId}`);
      st.emit("spells:changed", { profileId: profile.id, classId, spellId, action: "remove" });
    }
    return { ok: true };
  }

  function getClassSpellbookSummary(profile, classId) {
    const castProfile = computeSpellcastingProfile(profile, 0);
    const clsLimit = castProfile.perClass.find((c) => c.classId === classId) || castProfile.perClass[0] || null;
    if (!clsLimit) return null;
    const book = ensureClassBook(profile, clsLimit.classId);

    return {
      classId: clsLimit.classId,
      className: clsLimit.className,
      mode: clsLimit.mode,
      casterType: clsLimit.casterType,
      cantripsUsed: (book.cantripIds || []).length,
      cantripsMax: clsLimit.maxCantrips,
      preparedUsed: (book.preparedIds || []).length,
      preparedMax: clsLimit.maxSpells,
      spellbookCount: (book.spellbookIds || []).length,
      maxCircle: clsLimit.maxCircle,
      pactSlots: clsLimit.pactSlots,
      pactCircle: clsLimit.pactCircle,
      pactSlotsUsed: Number(book.pactSlotsUsed) || 0,
      spellSaveDC: clsLimit.spellSaveDC,
      spellAttackBonus: clsLimit.spellAttackBonus
    };
  }

  /* --------------------------------------------------------------------------
     6. CONJURAÇÃO, UPCAST, CONCENTRAÇÃO, DADOS (CSPRNG) & DESCANSOS
     -------------------------------------------------------------------------- */
  function rollDiceExpression(expr, isCrit) {
    if (!expr) return { total: 0, rolls: [] };
    const parts = String(expr).split("+");
    let total = 0;
    const rolls = [];
    parts.forEach((p) => {
      const m = p.trim().match(/^(\d*)d(\d+)$/i);
      if (m) {
        const qty = (parseInt(m[1], 10) || 1) * (isCrit ? 2 : 1);
        const sides = parseInt(m[2], 10) || 6;
        for (let i = 0; i < qty; i++) {
          const r = rollDie(sides);
          total += r;
          rolls.push(r);
        }
      } else {
        const flat = parseInt(p.trim(), 10);
        if (!Number.isNaN(flat)) {
          total += flat;
          rolls.push(flat);
        }
      }
    });
    return { total, rolls };
  }

  function calcConcentrationSaveDC(damageTaken) {
    const dmg = Math.max(0, Math.floor(Number(damageTaken) || 0));
    return Math.max(10, Math.floor(dmg / 2));
  }

  function castSpell(spell, spState, profile, options) {
    const opts = options || {};
    const castCircle = Math.max(spell.level, parseInt(opts.castCircle, 10) || spell.level);
    const asRitual = Boolean(opts.asRitual && spell.ritual);
    const usePact = Boolean(opts.usePact);
    const useFree = Boolean(opts.useFree);
    const classId = opts.classId || null;

    const maxSlots = profile.slots.standardSlots;
    let slotConsumedLabel = "Truque (sem custo)";

    if (spell.level > 0) {
      if (asRitual) {
        slotConsumedLabel = "Ritual (+10 min, sem gastar espaço)";
      } else if (useFree) {
        slotConsumedLabel = "Uso Gratuito (Espécie / Habilidade)";
      } else if (usePact) {
        if (profile.slots.pactSlots <= 0 || (spState.pactSlotsUsed || 0) >= profile.slots.pactSlots) {
          return { ok: false, reason: "Sem Espaços de Magia de Pacto disponíveis! Faça um Descanso Curto." };
        }
        if (profile.slots.pactCircle < spell.level) {
          return { ok: false, reason: `Seus espaços de Pacto são de ${profile.slots.pactCircle}º círculo (insuficiente para ${spell.level}º).` };
        }
        spState.pactSlotsUsed = (spState.pactSlotsUsed || 0) + 1;
        if (classId && spState.byClass && spState.byClass[classId]) {
          spState.byClass[classId].pactSlotsUsed = (spState.byClass[classId].pactSlotsUsed || 0) + 1;
        }
        slotConsumedLabel = `Magia de Pacto (${profile.slots.pactCircle}º círculo)`;
      } else if (castCircle >= 6 && profile.slots.mysticArcanumMax >= castCircle && (maxSlots[castCircle - 1] || 0) === 0) {
        if (spState.arcanumUsed && spState.arcanumUsed[castCircle]) {
          return { ok: false, reason: `Arcana Mística / Conhecimento Ancestral de ${castCircle}º círculo já usado hoje!` };
        }
        if (!spState.arcanumUsed) spState.arcanumUsed = {};
        spState.arcanumUsed[castCircle] = true;
        slotConsumedLabel = `Arcana Mística / Ancestral (${castCircle}º círculo)`;
      } else {
        const idx = castCircle - 1;
        const cap = maxSlots[idx] || 0;
        const used = (spState.slotsUsed && spState.slotsUsed[idx]) || 0;
        if (used >= cap) {
          return { ok: false, reason: `Sem Espaços de Magia de ${castCircle}º círculo disponíveis!` };
        }
        if (!Array.isArray(spState.slotsUsed)) spState.slotsUsed = [0,0,0,0,0,0,0,0,0];
        spState.slotsUsed[idx] = used + 1;
        slotConsumedLabel = castCircle > spell.level
          ? `Upcast (${castCircle}º círculo • base ${spell.level}º)`
          : `Espaço de ${castCircle}º círculo`;
      }
    }

    // Concentração
    let droppedConcentration = null;
    if (spell.concentration) {
      if (spState.concentration && spState.concentration.spellName) {
        droppedConcentration = spState.concentration.spellName;
      }
      spState.concentration = {
        spellId: spell.id,
        spellName: spell.name,
        circle: castCircle
      };
    }

    // Usa estatísticas específicas da classe escolhida se disponível (Fix B5.2)
    const clsStats = classId && Array.isArray(profile.perClass)
      ? profile.perClass.find((c) => c.classId === classId)
      : null;
    const effAtkBonus = clsStats ? clsStats.spellAttackBonus : profile.spellAttackBonus;
    const effSaveDC = clsStats ? clsStats.spellSaveDC : profile.spellSaveDC;
    const effMod = profile.castingMod || 0;

    let attackRoll = null;
    let isCrit = false;
    if (spell.attackType) {
      const d20 = rollDie(20);
      isCrit = d20 === 20;
      attackRoll = {
        d20,
        bonus: effAtkBonus,
        total: d20 + effAtkBonus,
        isCrit,
        isFumble: d20 === 1
      };
    }

    let effectRoll = null;
    if (spell.damageDice) {
      const r = rollDiceExpression(spell.damageDice, isCrit);
      effectRoll = { kind: "damage", total: r.total, rolls: r.rolls, type: spell.damageType || "Energia", expr: spell.damageDice };
    } else if (spell.healDice) {
      const r = rollDiceExpression(spell.healDice, false);
      effectRoll = { kind: "heal", total: r.total + Math.max(0, effMod), rolls: r.rolls, modAdded: Math.max(0, effMod), expr: spell.healDice };
    }

    return {
      ok: true,
      spell,
      castCircle,
      slotConsumedLabel,
      droppedConcentration,
      saveDC: spell.saveAttr ? effSaveDC : null,
      attackRoll,
      effectRoll
    };
  }

  function applyRestToSpells(spState, restType) {
    if (!spState) return;
    if (restType === "short") {
      spState.pactSlotsUsed = 0;
      if (spState.byClass && typeof spState.byClass === "object") {
        Object.keys(spState.byClass).forEach((cid) => {
          if (spState.byClass[cid]) spState.byClass[cid].pactSlotsUsed = 0;
        });
      }
    } else if (restType === "long") {
      spState.slotsUsed = [0,0,0,0,0,0,0,0,0];
      spState.pactSlotsUsed = 0;
      spState.arcanumUsed = {};
      spState.innateUsesSpent = {};
      spState.concentration = null;
      if (spState.byClass && typeof spState.byClass === "object") {
        Object.keys(spState.byClass).forEach((cid) => {
          if (!spState.byClass[cid]) return;
          spState.byClass[cid].slotsUsed = [0,0,0,0,0,0,0,0,0];
          spState.byClass[cid].pactSlotsUsed = 0;
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_MAGIAS v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_MAGIAS = {
    SPELL_SCHOOLS,
    CLASS_SPELL_LIST_ALIAS,
    CANTRIPS_BY_CLASS,
    PREPARED_BY_CLASS,
    METAMAGIC_55E,
    METAMAGIC_LIST: METAMAGIC_55E,
    ELDRITCH_INVOCATIONS_55E,
    INVOCATIONS_LIST: ELDRITCH_INVOCATIONS_55E,
    LIST: SPELLS_LIST,
    BY_ID: SPELLS_BY_ID,
    LOADED_SPELL_PACKS,

    registerSpellPack,
    registerMetamagicPack,
    registerInvocationsPack,
    normalizeSpell,
    getAllSpells,
    findSpellById,
    findSpellByName,
    spellBelongsToClass,
    filterSpells,

    createDefaultSpellState,
    computeSpellSlots,
    computeSpellcastingProfile,
    canAddSpellToClass,
    addSpellToClass,
    removeSpellFromClass,
    getClassSpellbookSummary,
    calcConcentrationSaveDC,
    rollDiceExpression,
    castSpell,
    applyRestToSpells
  };
})(window);
