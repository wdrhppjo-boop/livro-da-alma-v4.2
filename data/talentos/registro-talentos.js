/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.9: REGISTRADOR MODULAR DE TALENTOS
   Arquivo: data/talentos/registro-talentos.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Novidades v4.3:
     - Adiciona `getByCategory(cat)` e `getAll()` (consumidos pelo Wizard e UI)
     - Suporte a pré-requisitos `reqClass` (classe + nível mínimo), `forbidClasses`
       e `species` em `evaluateFeatForProfile()`
     - Contagem detalhada por categoria e fonte (PHB 2024, Guia e Livro v4.3)
     - Extrator mecânico ampliado (`unarmedMinDie`, `bombDcAddBP`, `grantTools`,
       `grantArmorProfs`, `grantWeaponProfs`, `resourcePool`, `speedBonusM`)
   ============================================================================ */

(function (global) {
  "use strict";

  const CATEGORIES = {
    origem: { id: "origem", label: "Talento de Origem", icon: "🌱", badgeClass: "badge-emerald", order: 1 },
    estilo: { id: "estilo", label: "Estilo de Luta",    icon: "⚔️", badgeClass: "badge-steel",   order: 2 },
    geral:  { id: "geral",  label: "Talento Geral",     icon: "🏅", badgeClass: "badge-gold",    order: 3 },
    epica:  { id: "epica",  label: "Dádiva Épica",      icon: "👑", badgeClass: "badge-arcane",  order: 4 }
  };

  const FEATS_LIST = [];
  const FEATS_BY_ID = {};
  const FEATS_BY_ALIAS = {};
  const FEATS_BY_NORM_NAME = {};
  const LOADED_PACKS = [];

  const COUNTS = { total: 0, origem: 0, estilo: 0, geral: 0, epica: 0, phb: 0, guia: 0, v43: 0 };

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function getStore()      { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()     { return global.LIVRO_ALMA_PREREQ || null; }
  function getClassesApi() { return global.LIVRO_ALMA_CLASSES || null; }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  /* --------------------------------------------------------------------------
     1. NORMALIZAÇÃO & REGISTRO DE LOTES MODULARES
     -------------------------------------------------------------------------- */
  function normalizeFeat(raw, packName) {
    const id = String(raw.id || norm(raw.name || "talento").replace(/[^a-z0-9_]+/g, "_"));
    const cat = CATEGORIES[raw.category] ? raw.category : "geral";
    const prereq = Object.assign({ ruleId: `feat_${id}` }, raw.prereq || {});
    if (!prereq.ruleId) prereq.ruleId = `feat_${id}`;

    const minLevel = prereq.minLevel != null
      ? Number(prereq.minLevel)
      : (cat === "epica" ? 19 : cat === "geral" ? 4 : 1);

    return {
      id,
      name: raw.name || "Talento",
      enName: raw.enName || "",
      aliases: Array.isArray(raw.aliases) ? raw.aliases.slice() : [],
      category: cat,
      source: raw.source || "PHB 2024",
      packName: packName || "",
      prereqText: raw.prereqText || (minLevel > 1 ? `Nível ${minLevel}+` : "Nenhum"),
      prereq,
      minLevel,
      isEpic: cat === "epica",
      asiChoices: Array.isArray(raw.asiChoices) ? raw.asiChoices.slice() : null,
      asiCap: Number(raw.asiCap) || (cat === "epica" ? 30 : 20),
      repeatable: Boolean(raw.repeatable),
      summary: raw.summary || "",
      benefits: Array.isArray(raw.benefits) ? raw.benefits.slice() : [],
      mechanical: raw.mechanical || null
    };
  }

  function recomputeOrderAndCounts() {
    FEATS_LIST.sort((a, b) => {
      const oa = (CATEGORIES[a.category] && CATEGORIES[a.category].order) || 9;
      const ob = (CATEGORIES[b.category] && CATEGORIES[b.category].order) || 9;
      return (oa - ob) || a.name.localeCompare(b.name, "pt-BR");
    });

    COUNTS.total = FEATS_LIST.length;
    COUNTS.origem = 0;
    COUNTS.estilo = 0;
    COUNTS.geral = 0;
    COUNTS.epica = 0;
    COUNTS.phb = 0;
    COUNTS.guia = 0;
    COUNTS.v43 = 0;

    FEATS_LIST.forEach((f) => {
      if (f.category in COUNTS) COUNTS[f.category] += 1;
      const src = norm(f.source);
      if (src.includes("guia") || src.includes("regras adicionais")) COUNTS.guia += 1;
      else if (src.includes("v4.3") || src.includes("livro da alma")) COUNTS.v43 += 1;
      else COUNTS.phb += 1;
    });
  }

  function registerFeatPack(packName, entries) {
    let added = 0;
    (entries || []).forEach((raw) => {
      if (!raw || !(raw.id || raw.name)) return;
      const feat = normalizeFeat(raw, packName);
      const existingIdx = FEATS_LIST.findIndex((x) => x.id === feat.id);
      if (existingIdx >= 0) FEATS_LIST[existingIdx] = feat;
      else {
        FEATS_LIST.push(feat);
        added++;
      }

      FEATS_BY_ID[feat.id] = feat;
      FEATS_BY_NORM_NAME[norm(feat.name)] = feat;
      if (feat.enName) FEATS_BY_NORM_NAME[norm(feat.enName)] = feat;
      (feat.aliases || []).forEach((al) => {
        FEATS_BY_ALIAS[norm(al)] = feat;
      });
    });

    recomputeOrderAndCounts();
    if (packName && !LOADED_PACKS.some((p) => p.name === packName)) {
      LOADED_PACKS.push({ name: packName, count: (entries || []).length });
    }
    return added;
  }

  /* --------------------------------------------------------------------------
     2. BUSCA, LISTAGEM POR CATEGORIA & POSSE NO PERFIL
     -------------------------------------------------------------------------- */
  function getHomebrewFeatsNormalized() {
    const hb = global.LIVRO_ALMA_HOMEBREW;
    if (!hb || typeof hb.getFeats !== "function") return [];
    const list = hb.getFeats();
    if (!Array.isArray(list) || !list.length) return [];
    return list.map((raw) => normalizeFeat({
      id: raw.id,
      name: raw.name,
      category: raw.category || "geral",
      source: "Homebrew",
      prereqText: raw.prereq || "Nenhum",
      prereq: { ruleId: `feat_${raw.id}` },
      summary: raw.summary || "",
      benefits: Array.isArray(raw.benefits) ? raw.benefits : []
    }, "homebrew"));
  }

  function getAll() {
    return FEATS_LIST.concat(getHomebrewFeatsNormalized());
  }

  function getByCategory(category) {
    const all = getAll();
    if (!category || category === "all") return all;
    const key = norm(category);
    return all.filter((f) => f && norm(f.category) === key);
  }

  function getById(id) {
    if (!id) return null;
    if (FEATS_BY_ID[id]) return FEATS_BY_ID[id];
    const n = norm(id);
    const hit = FEATS_BY_ID[n] || FEATS_BY_ALIAS[n] || FEATS_BY_NORM_NAME[n];
    if (hit) return hit;
    return getHomebrewFeatsNormalized().find((f) => f.id === id || norm(f.id) === n || norm(f.name) === n) || null;
  }

  function findByName(name) {
    const n = norm(name);
    if (!n) return null;
    const hit = FEATS_BY_NORM_NAME[n] || FEATS_BY_ID[n] || FEATS_BY_ALIAS[n];
    if (hit) return hit;
    return getHomebrewFeatsNormalized().find((f) => norm(f.name) === n || norm(f.id) === n) || null;
  }

  function profileHasFeat(profile, featIdOrName) {
    if (!profile || !profile.character || !Array.isArray(profile.character.feats)) return false;
    const def = getById(featIdOrName) || findByName(featIdOrName);
    const targetId = def ? def.id : norm(featIdOrName);
    const targetName = def ? norm(def.name) : norm(featIdOrName);

    return profile.character.feats.some((entry) => {
      if (!entry) return false;
      if (typeof entry === "string") {
        const eDef = getById(entry) || findByName(entry);
        return (eDef && def && eDef.id === def.id) || norm(entry) === targetId || norm(entry) === targetName;
      }
      const entryDef = getById(entry.id) || findByName(entry.name);
      if (entryDef && def && entryDef.id === def.id) return true;
      return norm(entry.id) === targetId || norm(entry.name) === targetName;
    });
  }

  /* --------------------------------------------------------------------------
     3. AVALIADOR RIGOROSO DE PRÉ-REQUISITOS (INTEGRADO AO PREREQ-ENGINE v4.3)
     -------------------------------------------------------------------------- */
  function collectProfileProfText(profile) {
    const ch = (profile && profile.character) || {};
    const clsApi = getClassesApi();
    const parts = [ch.armorWeaponProfs || ""];

    (ch.classes || []).forEach((ce) => {
      if (!ce || !ce.classId) return;
      const co = clsApi && typeof clsApi.getClassById === "function" ? clsApi.getClassById(ce.classId) : null;
      if (co) parts.push(co.armorProf || "", co.weaponProf || "");
    });

    const mech = getFeatMechanicalBonuses(profile);
    if (mech.grantArmorProfs.length) parts.push(mech.grantArmorProfs.join(" "));
    if (mech.grantWeaponProfs.length) parts.push(mech.grantWeaponProfs.join(" "));

    return norm(parts.join(" "));
  }

  function evaluateFeatForProfile(featOrId, profile, options) {
    const opts = options || {};
    const feat = typeof featOrId === "string" ? getById(featOrId) : featOrId;
    if (!feat) {
      return {
        status: "locked", ok: false, unlocked: false, alreadyOwned: false,
        overridden: false, overrideNote: "", reasons: ["Talento inválido."], met: [], ruleId: null
      };
    }

    const rule = feat.prereq || {};
    const ruleId = rule.ruleId || `feat_${feat.id}`;
    const owned = Boolean(profile && profileHasFeat(profile, feat.id));

    if (owned && !feat.repeatable && !opts.ignoreAlreadyOwned) {
      return {
        status: "owned", ok: false, unlocked: false, alreadyOwned: true,
        overridden: false, overrideNote: "",
        reasons: ["Você já possui este talento (não repetível)."],
        met: ["Já adquirido"], ruleId
      };
    }

    const prereqApi = getPrereq();
    const overridden = Boolean(
      profile && prereqApi && typeof prereqApi.hasGmOverride === "function" &&
      (prereqApi.hasGmOverride(profile, ruleId) || prereqApi.hasGmOverride(profile, `feat:${feat.id}`))
    );
    if (overridden || (isGmUnlocked() && opts.respectGmBypass)) {
      return {
        status: "overridden", ok: true, unlocked: true, alreadyOwned: owned,
        overridden: true, overrideNote: overridden ? "Autorizado por Decisão do Mestre." : "Modo Mestre ativo.",
        reasons: [], met: ["Liberado pelo Mestre"], ruleId
      };
    }

    const reasons = [];
    const met = [];

    if (!profile || !profile.character) {
      const hasReq = Boolean(
        rule.minLevel > 1 || rule.attrs || rule.attrsAny || rule.spellcasting ||
        rule.fightingStyleFeature || rule.requiresSubclass || rule.proficiencies ||
        rule.feats || rule.reqClass || rule.forbidClasses || rule.species
      );
      if (hasReq) reasons.push("Selecione um personagem primeiro.");
      const ok = reasons.length === 0;
      return {
        status: ok ? "unlocked" : "locked", ok, unlocked: ok, alreadyOwned: false,
        overridden: false, overrideNote: "", reasons, met, ruleId
      };
    }

    const ch = profile.character;
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const eff = prereqApi && typeof prereqApi.getEffectiveAttributes === "function"
      ? prereqApi.getEffectiveAttributes(profile)
      : {
          finals: ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 },
          totalLevel: Math.max(1, classes.reduce((s, c) => s + (parseInt(c && c.level, 10) || 0), 0))
        };

    const attrs = eff.finals || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const totalLvl = Number(opts.overrideLevel || eff.totalLevel || 1);

    // 1. Nível mínimo
    if (rule.minLevel != null && Number(rule.minLevel) > 1) {
      if (totalLvl >= Number(rule.minLevel)) met.push(`Nível ${rule.minLevel}+`);
      else reasons.push(`Requer Nível ${rule.minLevel}+ (atual: Nv. ${totalLvl})`);
    }

    // 2. Exigência de Classe específica (reqClass) e Proibição de Classe (forbidClasses)
    if (rule.reqClass) {
      const targetCid = norm(typeof rule.reqClass === "string" ? rule.reqClass : rule.reqClass.classId);
      const minClsLvl = (typeof rule.reqClass === "object" && rule.reqClass.minLevel) ? Number(rule.reqClass.minLevel) : 1;
      const found = classes.find((c) => c && norm(c.classId) === targetCid && (parseInt(c.level, 10) || 0) >= minClsLvl);
      if (found) met.push(`Classe ${targetCid} Nv.${minClsLvl}+`);
      else reasons.push(`Requer classe ${targetCid} (Nv. ${minClsLvl}+)`);
    }

    if (Array.isArray(rule.forbidClasses) && rule.forbidClasses.length) {
      const blocked = rule.forbidClasses.find((fc) => classes.some((c) => c && norm(c.classId) === norm(fc) && (parseInt(c.level, 10) || 0) > 0));
      if (blocked) reasons.push(`Indisponível para personagens com níveis na classe ${blocked}`);
    }

    // 3. Exigência de Espécie específica
    if (Array.isArray(rule.species) && rule.species.length) {
      const spId = norm(ch.speciesId);
      if (rule.species.some((s) => norm(s) === spId)) met.push("Espécie elegível");
      else reasons.push(`Requer Espécie: ${rule.species.join(" ou ")}`);
    }

    // 4. Exigência de Subclasse
    if (rule.requiresSubclass) {
      const hasSub = classes.some((c) => c && String(c.subclass || "").trim().length > 0);
      if (hasSub) met.push("Possui Subclasse");
      else reasons.push("Requer possuir uma Subclasse escolhida");
    }

    // 5. Atributos mínimos (AND)
    if (rule.attrs && typeof rule.attrs === "object") {
      Object.keys(rule.attrs).forEach((k) => {
        const minV = Number(rule.attrs[k]) || 13;
        const curV = Number(attrs[k]) || 10;
        if (curV >= minV) met.push(`${k} ${minV}+`);
        else reasons.push(`Requer ${k} ${minV}+ (atual: ${curV})`);
      });
    }

    // 6. Atributos mínimos (OR)
    if (rule.attrsAny && typeof rule.attrsAny === "object") {
      const keys = Object.keys(rule.attrsAny);
      const passed = keys.find((k) => (Number(attrs[k]) || 10) >= (Number(rule.attrsAny[k]) || 13));
      if (passed) met.push(`${passed} ${rule.attrsAny[passed]}+`);
      else if (keys.length) reasons.push(`Requer ${keys.map((k) => `${k} ${rule.attrsAny[k]}+`).join(" ou ")}`);
    }

    // 7. Característica Estilo de Luta
    if (rule.fightingStyleFeature) {
      const hasStyle = classes.some((c) => {
        if (!c) return false;
        const l = parseInt(c.level, 10) || 0;
        const cid = norm(c.classId);
        return (cid === "guerreiro" && l >= 1) ||
               (["paladino", "patrulheiro", "martir"].includes(cid) && l >= 2) ||
               (cid === "lutador" && l >= 1);
      });
      if (hasStyle) met.push("Estilo de Luta");
      else reasons.push("Requer característica Estilo de Luta");
    }

    // 8. Conjuração ou Magia de Pacto
    if (rule.spellcasting) {
      let canCast = Boolean(prereqApi && typeof prereqApi.hasSpellcastingAccess === "function" && prereqApi.hasSpellcastingAccess(profile));
      if (!canCast) {
        const mech = getFeatMechanicalBonuses(profile);
        if (mech.grantsSpellcasting) canCast = true;
      }
      if (canCast) met.push("Conjuração");
      else reasons.push("Requer Conjuração ou Magia de Pacto");
    }

    // 9. Proficiências de Armadura/Escudo/Arma
    if (rule.proficiencies && typeof rule.proficiencies === "object") {
      const profTxt = collectProfileProfText(profile);
      if (Array.isArray(rule.proficiencies.armor) && rule.proficiencies.armor.length) {
        const terms = rule.proficiencies.armor.map(norm);
        const hasAllArmor = profTxt.includes("todas");
        const matched = (hasAllArmor && !terms.includes("escudo")) || terms.some((t) => profTxt.includes(t));
        if (matched) met.push("Proficiência em Armadura/Escudo");
        else reasons.push(`Requer proficiência em ${rule.proficiencies.armor[0]}`);
      }
      if (Array.isArray(rule.proficiencies.weapons) && rule.proficiencies.weapons.length) {
        const terms = rule.proficiencies.weapons.map(norm);
        const matched = profTxt.includes("todas") || terms.some((t) => profTxt.includes(t));
        if (matched) met.push("Proficiência com Arma exigida");
        else reasons.push(`Requer proficiência com ${rule.proficiencies.weapons.slice(0, 2).join(" ou ")}`);
      }
    }

    // 10. Talentos anteriores exigidos
    if (Array.isArray(rule.feats) && rule.feats.length) {
      rule.feats.forEach((fid) => {
        const fDef = getById(fid);
        if (profileHasFeat(profile, fid)) met.push(`Talento: ${fDef ? fDef.name : fid}`);
        else reasons.push(`Requer o Talento: ${fDef ? fDef.name : fid}`);
      });
    }

    const ok = reasons.length === 0;
    return {
      status: ok ? "unlocked" : "locked",
      ok,
      unlocked: ok,
      alreadyOwned: owned,
      overridden: false,
      overrideNote: "",
      reasons,
      met,
      ruleId
    };
  }

  function filterFeats(filters, profileOverride, showLocked) {
    const f = filters || {};
    const q = norm(f.query || "");
    const subset = getAll().filter((ft) => {
      if (f.category && f.category !== "all" && ft.category !== f.category) return false;
      if (f.source && f.source !== "all" && ft.source !== f.source) return false;
      if (q) {
        const hay = norm(`${ft.name} ${ft.enName || ""} ${ft.summary} ${ft.prereqText} ${(ft.benefits || []).join(" ")}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const unlocked = [];
    const locked = [];
    const owned = [];
    const allEvaluated = [];

    subset.forEach((item) => {
      const ev = evaluateFeatForProfile(item, profileOverride, {
        ignoreAlreadyOwned: Boolean(f.ignoreAlreadyOwned),
        overrideLevel: f.overrideLevel,
        respectGmBypass: Boolean(f.respectGmBypass)
      });
      const wrapped = { item, eval: ev };
      allEvaluated.push(wrapped);
      if (ev.alreadyOwned && !item.repeatable) {
        owned.push(wrapped);
        if (!f.ignoreAlreadyOwned) locked.push(wrapped);
        else if (ev.ok) unlocked.push(wrapped);
        else locked.push(wrapped);
      } else if (ev.ok) {
        unlocked.push(wrapped);
      } else {
        locked.push(wrapped);
      }
    });

    return {
      visible: showLocked ? unlocked.concat(locked) : unlocked,
      unlocked,
      locked,
      owned,
      allEvaluated,
      hiddenCount: locked.length
    };
  }

  /* --------------------------------------------------------------------------
     4. EXTRATOR DE BÔNUS MECÂNICOS PASSIVOS DOS TALENTOS DO PERFIL
     -------------------------------------------------------------------------- */
  function getFeatMechanicalBonuses(profile) {
    const out = {
      hpPerLevel: 0,
      hpFlatBonus: 0,
      initAddBP: false,
      speedBonusM: 0,
      acIfArmored: 0,
      mediumArmorDexCap: 2,
      heavyArmorPhysicalDR: false,
      rangedAttackBonus: 0,
      duelingDamageBonus: 0,
      thrownDamageBonus: 0,
      heavyWeaponDamageAddBP: false,
      unarmedMinDie: null,
      bombDcAddBP: false,
      nonMagicDiscountPct: 0,
      grantsSpellcasting: false,
      grantTools: [],
      grantArmorProfs: [],
      grantWeaponProfs: [],
      extraPools: []
    };
    if (!profile || !profile.character || !Array.isArray(profile.character.feats)) return out;

    const dieRank = { "1d4": 4, "1d6": 6, "1d8": 8, "1d10": 10, "1d12": 12 };
    const seenNonRepeatable = new Set();

    profile.character.feats.forEach((entry) => {
      if (!entry) return;
      const def = typeof entry === "string"
        ? (getById(entry) || findByName(entry))
        : (getById(entry.id) || findByName(entry.name));
      if (!def || !def.mechanical) return;
      if (!def.repeatable && seenNonRepeatable.has(def.id)) return;
      if (!def.repeatable) seenNonRepeatable.add(def.id);

      const m = def.mechanical;
      if (m.hpPerLevel) out.hpPerLevel += Number(m.hpPerLevel);
      if (m.hpFlatBonus) out.hpFlatBonus += Number(m.hpFlatBonus);
      if (m.initAddBP) out.initAddBP = true;
      if (m.speedBonusM) out.speedBonusM += Number(m.speedBonusM);
      if (m.acIfArmored) out.acIfArmored += Number(m.acIfArmored);
      if (m.mediumArmorDexCap) out.mediumArmorDexCap = Math.max(out.mediumArmorDexCap, Number(m.mediumArmorDexCap));
      if (m.heavyArmorPhysicalDR) out.heavyArmorPhysicalDR = m.heavyArmorPhysicalDR;
      if (m.rangedAttackBonus) out.rangedAttackBonus += Number(m.rangedAttackBonus);
      if (m.duelingDamageBonus) out.duelingDamageBonus += Number(m.duelingDamageBonus);
      if (m.thrownDamageBonus) out.thrownDamageBonus += Number(m.thrownDamageBonus);
      if (m.heavyWeaponDamageAddBP) out.heavyWeaponDamageAddBP = true;
      if (m.unarmedMinDie && ((dieRank[m.unarmedMinDie] || 0) > (dieRank[out.unarmedMinDie] || 0))) {
        out.unarmedMinDie = m.unarmedMinDie;
      }
      if (m.bombDcAddBP) out.bombDcAddBP = true;
      if (m.nonMagicDiscountPct) out.nonMagicDiscountPct = Math.max(out.nonMagicDiscountPct, Number(m.nonMagicDiscountPct));
      if (m.grantsSpellcasting) out.grantsSpellcasting = true;
      if (Array.isArray(m.grantTools)) {
        m.grantTools.forEach((t) => { if (!out.grantTools.includes(t)) out.grantTools.push(t); });
      }
      if (Array.isArray(m.grantArmorProfs)) {
        m.grantArmorProfs.forEach((a) => { if (!out.grantArmorProfs.includes(a)) out.grantArmorProfs.push(a); });
      }
      if (Array.isArray(m.grantWeaponProfs)) {
        m.grantWeaponProfs.forEach((w) => { if (!out.grantWeaponProfs.includes(w)) out.grantWeaponProfs.push(w); });
      }
      if (m.resourcePool) out.extraPools.push(m.resourcePool);
    });

    return out;
  }

  /* --------------------------------------------------------------------------
     5. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_TALENTOS v4.3)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_TALENTOS = {
    CATEGORIES,
    LIST: FEATS_LIST,
    BY_ID: FEATS_BY_ID,
    COUNTS,
    LOADED_PACKS,
    registerFeatPack,
    getAll,
    getByCategory,
    getById,
    findByName,
    profileHasFeat,
    evaluateFeatForProfile,
    filterFeats,
    getFeatMechanicalBonuses
  };
})(window);
