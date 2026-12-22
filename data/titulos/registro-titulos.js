/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 80 (ATUALIZADA): REGISTRADOR DE 150 TÍTULOS
   Arquivo: data/titulos/registro-titulos.js
   Idealização Original: Mestre Wellington (@WELLINGTON_WDR)
   Regras Oficiais da Campanha (v4.2):
     - Os 6 Patamares (Harpia → Marut) indicam exclusivamente a ESCALA DE PODER
       E IMPACTO do Título — sem limite numérico ou trava de quantidade.
     - O termo "Título" é 100% exclusivo deste sistema (armas/armaduras evoluídas
       nos Graus I–V usam "Patente de Maestria").
     - Concedidos ou revogados exclusivamente pelo Mestre (ou via QR LA4:TITL),
       com remoção automática de Títulos opostos e zero-spoiler para jogadores.
     - Motor `computeTitleMechanicalBonuses(profile)` completo + 4 roladores
       CSPRNG (Proprietário, Amaldiçoado, Sorte/Apostador/Vendedor/Ricardão/
       Procurado e Intervenção Divina).
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. 6 PATAMARES, 3 NATUREZAS, 9 ESTILOS & 4 TIPOS DE EFEITO (ÍCONES SEGUROS)
     -------------------------------------------------------------------------- */
  const TIERS = {
    harpia:        { id: "harpia",        order: 1, name: "Harpia",        subtitle: "Um Bom Início!",                        icon: "🦅", color: "#58636d", badgeClass: "badge-ink" },
    balgura:       { id: "balgura",       order: 2, name: "Balgura",       subtitle: "Aventureiros Famosos!",                 icon: "🦍", color: "#266b47", badgeClass: "badge-emerald" },
    abolete:       { id: "abolete",       order: 3, name: "Abolete",       subtitle: "Grandes Aventureiros!",                 icon: "🐙", color: "#2e5273", badgeClass: "badge-steel" },
    verme_purpura: { id: "verme_purpura", order: 4, name: "Verme Púrpura", subtitle: "Heróis!",                               icon: "🐉", color: "#5a247a", badgeClass: "badge-arcane" },
    leviata:       { id: "leviata",       order: 5, name: "Leviatã",       subtitle: "Heróis Lendários ou Vilões Terríveis!", icon: "🐋", color: "#b58328", badgeClass: "badge-gold" },
    marut:         { id: "marut",         order: 6, name: "Marut",         subtitle: "Arauto dos Deuses! A Grande Tormenta!", icon: "⚙️", color: "#8f1d24", badgeClass: "badge-wax" }
  };

  const TIER_ORDER = ["harpia", "balgura", "abolete", "verme_purpura", "leviata", "marut"];

  const NATURES = {
    recompensa: { id: "recompensa", label: "Recompensa",        icon: "🟢", badgeClass: "badge-emerald", unlockTheme: "gold" },
    misto:      { id: "misto",      label: "Misto / Risco",     icon: "🟡", badgeClass: "badge-gold",    unlockTheme: "amber" },
    punicao:    { id: "punicao",    label: "Punição / Infâmia", icon: "🔴", badgeClass: "badge-wax",     unlockTheme: "crimson" }
  };

  const STYLES = {
    combate:     { id: "combate",     label: "Combate & Armas",            icon: "⚔️" },
    magia:       { id: "magia",       label: "Magia & Arcano",             icon: "🔮" },
    furtividade: { id: "furtividade", label: "Furtividade & Crime",        icon: "🗡️" },
    social:      { id: "social",      label: "Social & Política",          icon: "🎭" },
    exploracao:  { id: "exploracao",  label: "Exploração & Sobrevivência", icon: "🧭" },
    defesa:      { id: "defesa",      label: "Defesa & Vigor",             icon: "🛡️" },
    divino:      { id: "divino",      label: "Divino & Alma",              icon: "☀️" },
    economia:    { id: "economia",    label: "Economia & Ofício",          icon: "💰" },
    morte:       { id: "morte",       label: "Morte & Maldição",           icon: "💀" }
  };

  const EFFECT_TYPES = {
    passivo:     { id: "passivo",     label: "Bônus Automático / Passivo",  icon: "⚙️" },
    ativo:       { id: "ativo",       label: "Magia / Carga Ativa",         icon: "✨" },
    companheiro: { id: "companheiro", label: "Companheiro / Transformação", icon: "🐾" },
    evento:      { id: "evento",      label: "Evento / Rolador / Narrativo",icon: "🎲" }
  };

  /* --------------------------------------------------------------------------
     2. ARMAZENAMENTO MODULAR, CSPRNG & CONTADORES DINÂMICOS
     -------------------------------------------------------------------------- */
  const TITLES_LIST = [];
  const BY_ID = {};
  const BY_NUM = {};
  const BY_NORM_NAME = {};
  const LOADED_PACKS = [];
  const COUNTS = {
    total: 0,
    byTier: { harpia: 0, balgura: 0, abolete: 0, verme_purpura: 0, leviata: 0, marut: 0 }
  };

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") {
      return global.LIVRO_ALMA_STORE.rollDie(s);
    }
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / s) * s;
      let val = 0;
      do {
        cryptoObj.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return (val % s) + 1;
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function getStore() { return global.LIVRO_ALMA_STORE || null; }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function getProfile(profileOverride) {
    if (profileOverride && profileOverride.character) return profileOverride;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function makeTitle(num, id, name, tier, nature, style, effectType, summary, effect, mech, extra) {
    return Object.assign({
      num,
      id,
      name,
      tier,
      nature,
      style,
      effectType,
      summary,
      effect,
      mechanical: mech || null,
      opposites: [],
      choicePrompt: null
    }, extra || {});
  }

  function recount() {
    COUNTS.total = TITLES_LIST.length;
    TIER_ORDER.forEach((k) => { COUNTS.byTier[k] = 0; });
    TITLES_LIST.forEach((item) => {
      if (COUNTS.byTier[item.tier] !== undefined) COUNTS.byTier[item.tier] += 1;
    });
  }

  function registerTitlePack(packName, entries) {
    let added = 0;
    (entries || []).forEach((item) => {
      if (!item || !item.id) return;
      const idx = TITLES_LIST.findIndex((x) => x.id === item.id);
      if (idx >= 0) TITLES_LIST[idx] = item;
      else {
        TITLES_LIST.push(item);
        added++;
      }
      BY_ID[item.id] = item;
      if (item.num != null) BY_NUM[item.num] = item;
      BY_NORM_NAME[norm(item.name)] = item;
    });

    TITLES_LIST.sort((a, b) => (Number(a.num) || 999) - (Number(b.num) || 999));
    recount();

    if (packName && !LOADED_PACKS.some((p) => p.name === packName)) {
      LOADED_PACKS.push({ name: packName, count: (entries || []).length });
    }
    return added;
  }

  function getById(id) {
    if (!id) return null;
    return BY_ID[id] || BY_NORM_NAME[norm(id)] || null;
  }

  function findByName(name) {
    return BY_NORM_NAME[norm(name)] || null;
  }

  /* --------------------------------------------------------------------------
     3. CONCESSÃO, REVOGAÇÃO & FILTRO ZERO-SPOILER (SEM LIMITE DE QUANTIDADE)
     -------------------------------------------------------------------------- */
  function ensureProfileTitles(profile) {
    const p = getProfile(profile);
    if (!p) return [];
    if (!Array.isArray(p.titles)) p.titles = [];
    return p.titles;
  }

  function hasActiveTitle(profile, titleOrId) {
    const list = ensureProfileTitles(profile);
    const def = typeof titleOrId === "string" ? getById(titleOrId) : titleOrId;
    const tid = def ? def.id : norm(titleOrId);
    return list.some((e) => e && !e.revoked && (e.id === tid || norm(e.name) === norm(def ? def.name : titleOrId)));
  }

  function getActiveTitles(profile) {
    const list = ensureProfileTitles(profile);
    return list
      .filter((e) => e && !e.revoked)
      .map((e) => Object.assign({}, getById(e.id) || {}, e));
  }

  function grantTitle(titleId, options, profileOverride) {
    const opts = options || {};
    const p = getProfile(profileOverride);
    const st = getStore();
    const def = getById(titleId);
    if (!p || !def) return { ok: false, reason: "Personagem ou Título inválido." };

    const list = ensureProfileTitles(p);
    const existing = list.find((e) => e && e.id === def.id);
    if (existing && !existing.revoked) {
      if (opts.choiceValue !== undefined) existing.choiceValue = opts.choiceValue;
      if (st) st.save("titles:update");
      return { ok: true, alreadyOwned: true, title: def, removedOpposites: [] };
    }

    // Remove Títulos opostos automaticamente (ex.: Bom Moço remove Trombadinha)
    const removedOpposites = [];
    if (Array.isArray(def.opposites) && def.opposites.length) {
      list.forEach((e) => {
        if (e && !e.revoked && def.opposites.includes(e.id)) {
          e.revoked = true;
          e.revokedReason = `Substituído pelo título oposto: ${def.name}`;
          removedOpposites.push(e.id);
        }
      });
    }

    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const entry = {
      id: def.id,
      num: def.num,
      name: def.name,
      tier: def.tier,
      nature: def.nature,
      choiceValue: opts.choiceValue || null,
      note: opts.note || "",
      grantedDay: (camp && camp.time && camp.time.day) || 1,
      grantedAt: (st && typeof st.nowShortBr === "function") ? st.nowShortBr() : "",
      revoked: false
    };

    if (existing) Object.assign(existing, entry);
    else list.unshift(entry);

    if (st) {
      if (p.chronicle && Array.isArray(p.chronicle.timeline)) {
        p.chronicle.timeline.unshift({
          id: typeof st.genId === "function" ? st.genId("ev") : `ev_${Date.now()}`,
          day: entry.grantedDay,
          dateBr: entry.grantedAt,
          kind: "title_granted",
          title: `Título Concedido (${TIERS[def.tier].name}): ${def.name}`,
          text: `${def.summary}${entry.choiceValue ? ` • Escolha: ${entry.choiceValue}` : ""}${entry.note ? ` — ${entry.note}` : ""}`
        });
      }
      st.save("titles:granted");
      st.notifyVitalsRecalc(p, "titles:granted");
      st.emit("titles:changed", { profileId: p.id, title: def, action: "grant" });
    }

    return { ok: true, alreadyOwned: false, title: def, entry, removedOpposites };
  }

  function revokeTitle(titleId, reason, profileOverride) {
    const p = getProfile(profileOverride);
    const st = getStore();
    const def = getById(titleId);
    if (!p || !def) return { ok: false, reason: "Personagem ou Título inválido." };
    if (!isGmUnlocked()) {
      return { ok: false, reason: "Apenas o Mestre pode revogar Títulos concedidos." };
    }

    const list = ensureProfileTitles(p);
    const found = list.find((e) => e && e.id === def.id && !e.revoked);
    if (!found) return { ok: false, reason: "O personagem não possui este Título ativo." };

    found.revoked = true;
    found.revokedReason = reason || "Revogado pelo Mestre";

    if (st) {
      st.save("titles:revoked");
      st.notifyVitalsRecalc(p, "titles:revoked");
      st.emit("titles:changed", { profileId: p.id, title: def, action: "revoke" });
    }
    return { ok: true, title: def };
  }

  /**
   * Filtro combinado para a Biblioteca de Títulos (Mestre vê todos os 150;
   * Jogador vê apenas os Títulos que já conquistou, mantendo Zero-Spoiler).
   */
  function filterTitles(filters, profileOverride) {
    const f = filters || {};
    const q = norm(f.query || "");
    const p = getProfile(profileOverride);
    const gmView = Boolean(f.ignoreZeroSpoiler || isGmUnlocked());

    return TITLES_LIST.filter((item) => {
      if (!gmView && f.ownedOnly !== false && p && !hasActiveTitle(p, item.id)) return false;
      if (f.tier && f.tier !== "all" && item.tier !== f.tier) return false;
      if (f.nature && f.nature !== "all" && item.nature !== f.nature) return false;
      if (f.style && f.style !== "all" && item.style !== f.style) return false;
      if (f.effectType && f.effectType !== "all" && item.effectType !== f.effectType) return false;
      if (q) {
        const hay = norm(`#${item.num} ${item.name} ${item.summary} ${item.effect} ${item.tier} ${item.nature} ${item.style}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* --------------------------------------------------------------------------
     4. MOTOR DE EFEITOS MECÂNICOS AUTOMÁTICOS NA FICHA
     -------------------------------------------------------------------------- */
  function computeTitleMechanicalBonuses(profile) {
    const out = {
      acFlatBonus: 0,
      shieldAcBonus: 0,
      unarmoredBaseAcOverride: null,
      meleeAtkBonus: 0,
      unarmedDmgBonus: 0,
      slashingAtkBonus: 0,
      slashingThunderBonus: 0,
      weaponCritRange: 20,
      spellCritRange: 20,
      passivePercepBonus: 0,
      devilsSightM: 0,
      doubleBaseSpeciesSpeed: false,
      climbSpeedEqualWalk: false,
      flySpeedAddWalk: false,
      halfLongRest: false,
      immuneSurprised: false,
      ignoreHeavyTwoHanded: false,
      swordDoubleAttrMod: false,
      knowsAllCantrips: false,
      grantsSpellcasting: false,
      extraSlotPerUnlockedCircle: 0,
      creatureTypeOverride: null,
      attrBonus: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
      attrCapAdd: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
      setAttr30Keys: [],
      skillBonus: {},
      expertiseSkills: [],
      innateSpells: [],
      resourcePools: [],
      grantTools: [],
      grantLanguages: [],
      grantProfArmor: [],
      companionTags: []
    };

    const p = getProfile(profile);
    if (!p || !Array.isArray(p.titles)) return out;

    const active = p.titles.filter((entry) => entry && !entry.revoked);
    active.forEach((entry) => {
      const def = getById(entry.id);
      if (!def) return;

      // Companheiros liberados por Títulos (integração com data/monstros/companheiros.js)
      if (def.id === "fidalgo_eterno") out.companionTags.push("title_gold_dragon");
      if (def.id === "exercito_de_um_so") out.companionTags.push("title_warrior");
      if (def.id === "matador_de_dragoes") out.companionTags.push("title_giant");
      if (def.id === "cavaleiro") out.companionTags.push("steed_spell");

      const m = def.mechanical;
      if (!m) return;

      if (m.acFlatBonus) out.acFlatBonus += m.acFlatBonus;
      if (m.shieldAcBonus) out.shieldAcBonus += m.shieldAcBonus;
      if (m.unarmoredBaseAcOverride) {
        out.unarmoredBaseAcOverride = Math.max(out.unarmoredBaseAcOverride || 10, m.unarmoredBaseAcOverride);
      }
      if (m.meleeAtkBonus) out.meleeAtkBonus += m.meleeAtkBonus;
      if (m.unarmedDmgBonus) out.unarmedDmgBonus += m.unarmedDmgBonus;
      if (m.slashingAtkBonus) out.slashingAtkBonus += m.slashingAtkBonus;
      if (m.slashingThunderBonus) out.slashingThunderBonus += m.slashingThunderBonus;
      if (m.weaponCritRange) out.weaponCritRange = Math.min(out.weaponCritRange, m.weaponCritRange);
      if (m.spellCritRange) out.spellCritRange = Math.min(out.spellCritRange, m.spellCritRange);
      if (m.passivePercepBonus) out.passivePercepBonus += m.passivePercepBonus;
      if (m.devilsSightM) out.devilsSightM = Math.max(out.devilsSightM, m.devilsSightM);
      if (m.doubleBaseSpeciesSpeed) out.doubleBaseSpeciesSpeed = true;
      if (m.climbSpeedEqualWalk) out.climbSpeedEqualWalk = true;
      if (m.flySpeedAddWalk) out.flySpeedAddWalk = true;
      if (m.halfLongRest) out.halfLongRest = true;
      if (m.immuneSurprised) out.immuneSurprised = true;
      if (m.ignoreHeavyTwoHanded) out.ignoreHeavyTwoHanded = true;
      if (m.swordDoubleAttrMod) out.swordDoubleAttrMod = true;
      if (m.knowsAllCantrips) out.knowsAllCantrips = true;
      if (m.grantsSpellcasting) out.grantsSpellcasting = true;
      if (m.extraSlotPerUnlockedCircle) out.extraSlotPerUnlockedCircle += m.extraSlotPerUnlockedCircle;
      if (m.creatureTypeOverride) out.creatureTypeOverride = m.creatureTypeOverride;

      if (m.attrBonus) {
        Object.keys(m.attrBonus).forEach((k) => {
          if (out.attrBonus[k] !== undefined) out.attrBonus[k] += Number(m.attrBonus[k]) || 0;
        });
      }
      if (m.attrCapAdd) {
        Object.keys(m.attrCapAdd).forEach((k) => {
          if (out.attrCapAdd[k] !== undefined) out.attrCapAdd[k] += Number(m.attrCapAdd[k]) || 0;
        });
      }
      if (m.setAttr30 && entry.choiceValue) {
        const key = String(entry.choiceValue).trim().toUpperCase();
        if (out.attrBonus[key] !== undefined && !out.setAttr30Keys.includes(key)) {
          out.setAttr30Keys.push(key);
        }
      }

      if (m.skillBonus) {
        Object.keys(m.skillBonus).forEach((sk) => {
          out.skillBonus[sk] = (out.skillBonus[sk] || 0) + Number(m.skillBonus[sk]);
        });
      }
      if (Array.isArray(m.expertiseSkills)) {
        m.expertiseSkills.forEach((sk) => { if (!out.expertiseSkills.includes(sk)) out.expertiseSkills.push(sk); });
      }
      if (m.innateSpell) out.innateSpells.push(Object.assign({ titleName: def.name }, m.innateSpell));
      if (m.resourcePool) out.resourcePools.push(m.resourcePool);
      if (Array.isArray(m.grantTools)) m.grantTools.forEach((tl) => { if (!out.grantTools.includes(tl)) out.grantTools.push(tl); });
      if (Array.isArray(m.grantLanguages)) m.grantLanguages.forEach((lg) => { if (!out.grantLanguages.includes(lg)) out.grantLanguages.push(lg); });
      if (Array.isArray(m.grantProfArmor)) m.grantProfArmor.forEach((ar) => { if (!out.grantProfArmor.includes(ar)) out.grantProfArmor.push(ar); });
    });

    out.companionTags = Array.from(new Set(out.companionTags));
    return out;
  }

  /* --------------------------------------------------------------------------
     5. 4 ROLADORES CSPRNG ESPECÍFICOS DE TÍTULOS & PROTOCOLO QR (`LA4:TITL`)
     -------------------------------------------------------------------------- */
  function rollProprietarioMonthly() {
    const d6 = rollDie(6);
    const table = {
      6: { label: "Excelente (+60%)", pct: 60, isBad: false },
      5: { label: "Ótimo (+40%)",     pct: 40, isBad: false },
      4: { label: "Bom (+20%)",       pct: 20, isBad: false },
      3: { label: "Estável (+5%)",    pct: 5,  isBad: false },
      2: { label: "Estagnado (0%)",   pct: 0,  isBad: false },
      1: { label: "Péssimo (−10%)",   pct: -10, isBad: true }
    };
    return Object.assign({ roll: d6 }, table[d6]);
  }

  function rollAmaldicoadoCondition() {
    const d100 = rollDie(100);
    if (d100 > 20) return { triggered: false, d100, condition: null, text: `Sorte (${d100}/100 > 20): a maldição não disparou.` };
    const conds = ["Atordoado", "Caído", "Cego", "Envenenado", "Impedido", "Incapacitado", "Inconsciente", "Invisível", "Paralisado", "Surdo"];
    const d10 = rollDie(10);
    const condition = conds[d10 - 1];
    return { triggered: true, d100, d10, condition, text: `Amaldiçoado disparou (${d100}/100 • 1d10=${d10}): sofreu ${condition} por 1 minuto!` };
  }

  function rollTitleLuckCheck(kind) {
    const d100 = rollDie(100);
    if (kind === "apostador") {
      return { roll: d100, success: d100 >= 46, text: d100 >= 46 ? `Vitória na aposta! (${d100}/100 ≥ 46)` : `Perdeu a aposta (${d100}/100 < 46).` };
    }
    if (kind === "vendedor") {
      return { roll: d100, success: d100 >= 41, text: d100 >= 41 ? `Venda excelente! (${d100}/100 ≥ 41 — 100% + bônus do Mestre)` : `Venda comum (${d100}/100 < 41).` };
    }
    if (kind === "ricardao" || kind === "procurado") {
      return { roll: d100, triggered: d100 <= 5, text: d100 <= 5 ? `⚠️ ENCONTRO DISPARADO! (${d100}/100 ≤ 5)` : `Caminho livre (${d100}/100 > 5).` };
    }
    if (kind === "sessao_d20") {
      const d20 = rollDie(20);
      return { roll: d20, text: `Dado da Sessão (Sortudo / Azarado): ${d20} no d20.` };
    }
    return { roll: d100, text: `Rolou ${d100}/100.` };
  }

  function rollDivinoIntervention(heroLevel, isCleric) {
    if (isCleric) {
      return { roll: 1, success: true, text: "Intervenção Divina AUTOMÁTICA (Clérigo com Título Divino — poder colossal decidido pelo Mestre)!" };
    }
    const d100 = rollDie(100);
    const lvl = Math.max(1, Math.min(20, Number(heroLevel) || 1));
    const ok = d100 <= lvl;
    return {
      roll: d100,
      success: ok,
      text: ok
        ? `✨ INTERVENÇÃO DIVINA ATENDIDA! (${d100} ≤ Nv.${lvl} • recarga 7 dias)`
        : `Sem resposta divina desta vez (${d100} > Nv.${lvl} • recarga no Descanso Longo).`
    };
  }

  function buildTitleQrPayload(titleId, opts) {
    const def = getById(titleId);
    const o = opts || {};
    if (!def) return null;
    return {
      proto: "LA4:TITL",
      kind: "titulo",
      titleId: def.id,
      num: def.num,
      tier: def.tier,
      choiceValue: o.choiceValue || null,
      note: o.note || "",
      title: `Título (${TIERS[def.tier].name}): ${def.name}`,
      body: def.summary
    };
  }

  function applyTitleQrPayload(payload, profileOverride) {
    if (!payload || !payload.titleId) return { ok: false, reason: "Pacote QR de Título inválido." };
    return grantTitle(payload.titleId, { choiceValue: payload.choiceValue, note: payload.note }, profileOverride);
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_TITULOS` + ALIAS `GRIMORIO_TITULOS`)
     -------------------------------------------------------------------------- */
  const API = {
    TIERS,
    TIER_ORDER,
    NATURES,
    STYLES,
    EFFECT_TYPES,
    LIST: TITLES_LIST,
    BY_ID,
    BY_NUM,
    COUNTS,
    LOADED_PACKS,

    makeTitle,
    t: makeTitle,
    registerTitlePack,
    getById,
    findByName,
    hasActiveTitle,
    getActiveTitles,
    grantTitle,
    revokeTitle,
    filterTitles,
    computeTitleMechanicalBonuses,
    rollProprietarioMonthly,
    rollAmaldicoadoCondition,
    rollTitleLuckCheck,
    rollDivinoIntervention,
    buildTitleQrPayload,
    applyTitleQrPayload
  };

  global.LIVRO_ALMA_TITULOS = API;
  global.GRIMORIO_TITULOS = API;
})(window);
