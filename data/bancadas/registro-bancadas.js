/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3C, ENTREGA 3.12: REGISTRADOR DAS 9 BANCADAS
   Arquivo: data/bancadas/registro-bancadas.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/codex/regras-maestrias.js (GRIMORIO_RNG)
   Mudanças v7.2 (Lote 3C):
     - Bancada de Bombas & Munição de Fogo passa a exigir EXCLUSIVAMENTE
       proficiência e posse física acessível de "Suplementos de Detonação"
       (`suplementos_detonacao`), sem bypass por Alquimista ou Funileiro
     - Posse física de ferramentas respeita a trava de Mochila Largada
   ============================================================================ */

(function (global) {
  "use strict";

  const STANDARD_HERB_COLORS = [
    "amarelo", "verde", "laranja", "roxo",
    "vermelho", "azul", "branco", "preto"
  ];

  const BENCHES = {};
  const BENCHES_ORDER = [];
  const RECIPE_DOMAINS = {};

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
    const st = global.LIVRO_ALMA_STORE;
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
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

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }
  function getEncumb()  { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getOrigins() { return global.LIVRO_ALMA_ORIGENS || null; }

  function isGmUnlocked() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function getProfile(profileOverride) {
    if (profileOverride && profileOverride.character) return profileOverride;
    const st = getStore();
    return st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function isItemAccessible(profile, item) {
    const p = getProfile(profile);
    if (!p || !item) return false;
    const enc = getEncumb();
    if (enc && typeof enc.isItemAccessible === "function") return enc.isItemAccessible(item, p);
    const st = getStore();
    if (st && typeof st.isItemInDroppedContainer === "function") return !st.isItemInDroppedContainer(item, p);
    return true;
  }

  function getClassLevel(profile, classId) {
    const p = getProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 0;
    const target = norm(classId);
    return p.character.classes
      .filter((c) => c && norm(c.classId || c.id) === target)
      .reduce((acc, c) => acc + Math.max(0, parseInt(c.level, 10) || 0), 0);
  }

  function getClassSubclass(profile, classId) {
    const p = getProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.classes)) return "";
    const target = norm(classId);
    const found = p.character.classes.find((c) => c && norm(c.classId || c.id) === target);
    return found ? String(found.subclass || "").trim() : "";
  }

  function getTotalLevel(profile) {
    const p = getProfile(profile);
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function" && p) {
      return st.getProfileTotalLevel(p);
    }
    if (!p || !p.character || !Array.isArray(p.character.classes)) return 1;
    const sum = p.character.classes.reduce((acc, c) => acc + Math.max(0, parseInt(c && c.level, 10) || 0), 0);
    return Math.max(1, Math.min(20, sum || 1));
  }

  function getBP(profile) {
    return Math.ceil(getTotalLevel(profile) / 4) + 1;
  }

  function getEffectiveAttrs(profile) {
    const p = getProfile(profile);
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function" && p) {
      return prereq.getEffectiveAttributes(p).finals || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    }
    return (p && p.character && p.character.baseAttrs) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
  }

  function hasFeatId(profile, featId) {
    const p = getProfile(profile);
    if (!p || !p.character || !Array.isArray(p.character.feats)) return false;
    const target = norm(featId);
    return p.character.feats.some((f) => {
      if (!f) return false;
      if (typeof f === "string") return norm(f) === target;
      return norm(f.id) === target || norm(f.name) === target;
    });
  }

  /* --------------------------------------------------------------------------
     1. TRAVA DUPLA: PROFICIÊNCIA + POSSE FÍSICA ACESSÍVEL DA FERRAMENTA
     -------------------------------------------------------------------------- */
  function collectToolProfTokens(profile) {
    const p = getProfile(profile);
    if (!p || !p.character) return [];
    const ch = p.character;
    const raw = []
      .concat(ch.toolProfs || [])
      .concat(ch.proficientTools || [])
      .concat(ch.instrumentProfs || []);
    return raw.map((t) => norm(typeof t === "string" ? t : (t && (t.id || t.name)))).filter(Boolean);
  }

  function hasToolProficiency(profile, toolId) {
    const p = getProfile(profile);
    if (!p || !p.character) return false;
    const target = norm(toolId);
    const tokens = collectToolProfTokens(p);

    if (tokens.some((tk) => tk === target || tk.includes(target) || target.includes(tk))) {
      return true;
    }

    const orig = getOrigins();
    const def = orig && typeof orig.getToolById === "function" ? orig.getToolById(toolId) : null;
    if (def && tokens.some((tk) => tk.includes(norm(def.name)))) return true;

    if (target === "suplementos_detonacao") {
      return tokens.some((tk) => tk.includes("detonac"));
    }

    // Proficiências automáticas por classe / subclasse / talento
    if (target === "kit_herbalismo") {
      if (getClassLevel(p, "curandeiro") >= 1 || getClassLevel(p, "druida") >= 1 ||
          getClassLevel(p, "xama") >= 1 || getClassLevel(p, "cozinheiro") >= 1) {
        return true;
      }
    }
    if (target === "kit_venenos") {
      if (getClassLevel(p, "curandeiro") >= 1 || getClassLevel(p, "cozinheiro") >= 1) return true;
      if (getClassLevel(p, "ladino") >= 3 && norm(getClassSubclass(p, "ladino")).includes("assass")) return true;
      if (hasFeatId(p, "envenenador") || hasFeatId(p, "poisoner")) return true;
    }
    if (target === "suprimentos_alquimista") {
      if (getClassLevel(p, "artifice") >= 3 && norm(getClassSubclass(p, "artifice")).includes("alquim")) return true;
    }
    if (target === "utensilios_cozinheiro") {
      if (getClassLevel(p, "cozinheiro") >= 1 || hasFeatId(p, "iniciado_cozinha_magica") ||
          hasFeatId(p, "iniciado_em_cozinha_magica") || hasFeatId(p, "chef")) {
        return true;
      }
    }
    if (target === "ferramentas_funileiro" && getClassLevel(p, "artifice") >= 1) return true;

    return false;
  }

  function hasPhysicalToolInInventory(profile, toolId, opts) {
    const p = getProfile(profile);
    if (!p || !p.inventory || !Array.isArray(p.inventory.items)) return false;
    const target = norm(toolId);
    const ignoreDropped = Boolean(opts && opts.ignoreDropped);
    const orig = getOrigins();
    const def = orig && typeof orig.getToolById === "function" ? orig.getToolById(toolId) : null;
    const defName = def ? norm(def.name) : "";

    return p.inventory.items.some((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      if (!ignoreDropped && !isItemAccessible(p, it)) return false;
      if (it.toolId && norm(it.toolId) === target) return true;
      if (it.instrumentId && norm(it.instrumentId) === target) return true;
      const n = norm(it.name);
      if (defName && n.includes(defName)) return true;
      if (target === "suplementos_detonacao" && n.includes("detonac")) return true;
      if (target === "kit_herbalismo" && n.includes("herbal")) return true;
      if (target === "kit_venenos" && (n.includes("veneno") || n.includes("envenen"))) return true;
      if (target === "suprimentos_alquimista" && n.includes("alquim")) return true;
      if (target === "suprimentos_cervejeiro" && (n.includes("cervejeir") || n.includes("brewer"))) return true;
      if (target === "utensilios_cozinheiro" && (n.includes("cozinheir") || n.includes("utensil"))) return true;
      if (target === "ferramentas_funileiro" && n.includes("funileir")) return true;
      if (target === "ferramentas_ferreiro" && n.includes("ferreir")) return true;
      if (target === "ferramentas_carpinteiro" && n.includes("carpinteir")) return true;
      if (target === "ferramentas_entalhador" && n.includes("entalh")) return true;
      if (target === "ferramentas_joalheiro" && n.includes("joalheir")) return true;
      if (target === "ferramentas_coureiro" && n.includes("coureir")) return true;
      return false;
    });
  }

  function isCurandeiro(profile) {
    return getClassLevel(profile, "curandeiro") >= 1;
  }

  function canUseBrownBranch(profile, allowGm) {
    if (allowGm && isGmUnlocked()) return true;
    return getClassLevel(profile, "curandeiro") >= 10;
  }

  function checkBombBenchExclusiveAccess(p, opts) {
    if (!p) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Nenhum perfil ativo."] };
    const hasProf = hasToolProficiency(p, "suplementos_detonacao");
    const needInv = opts.checkInventory !== false;
    const hasPhys = needInv ? hasPhysicalToolInInventory(p, "suplementos_detonacao") : true;
    const inDropped = needInv && !hasPhys && hasPhysicalToolInInventory(p, "suplementos_detonacao", { ignoreDropped: true });

    const reasons = [];
    if (!hasProf) {
      reasons.push("Exige proficiência em Suplementos de Detonação.");
    }
    if (needInv && !hasPhys) {
      reasons.push(inDropped
        ? "Seus Suplementos de Detonação estão dentro de uma mochila largada no chão. Recolha a mochila para operar a bancada."
        : "Exige possuir Suplementos de Detonação fisicamente no Inventário.");
    }

    return { ok: reasons.length === 0, hasProf, hasPhys, blockedByDroppedPack: inDropped, reasons };
  }

  function checkBenchAccess(benchKey, profile, options) {
    const opts = options || {};
    const p = getProfile(profile);
    const key = norm(benchKey);
    const bench = BENCHES[key];
    const prereq = getPrereq();

    if (isGmUnlocked() && opts.respectGm !== false) {
      return { ok: true, hasProf: true, hasPhys: true, bypassedByGm: true, reasons: [] };
    }
    if (p && prereq && typeof prereq.hasGmOverride === "function" && prereq.hasGmOverride(p, `bancada:${key}`)) {
      return { ok: true, hasProf: true, hasPhys: true, bypassedByGm: true, reasons: [] };
    }

    // Regra exclusiva v7.2: Bancada de Bombas exige unicamente Suplementos de Detonação
    if (key === "bombas") {
      return checkBombBenchExclusiveAccess(p, opts);
    }

    if (bench && typeof bench.checkAccess === "function") {
      return bench.checkAccess(p, opts);
    }
    if (prereq && typeof prereq.checkWorkbenchAccess === "function") {
      const r = prereq.checkWorkbenchAccess(key, p);
      return {
        ok: Boolean(r.ok),
        hasProf: Boolean(r.hasProf),
        hasPhys: Boolean(r.hasPhysical),
        reasons: r.reason ? [r.reason] : []
      };
    }
    return { ok: false, hasProf: false, hasPhys: false, reasons: ["Bancada não registrada."] };
  }

  /* --------------------------------------------------------------------------
     2. REGISTRO DE BANCADAS & DOMÍNIOS DE RECEITAS CONHECIDAS
     -------------------------------------------------------------------------- */
  function registerBench(benchId, moduleDef) {
    if (!benchId || !moduleDef) return null;
    const id = norm(benchId);
    const entry = Object.assign({
      id,
      name: moduleDef.name || id,
      icon: moduleDef.icon || "🔧",
      order: Number(moduleDef.order) || (BENCHES_ORDER.length + 1),
      requiredToolIds: Array.isArray(moduleDef.requiredToolIds) ? moduleDef.requiredToolIds : []
    }, moduleDef, { id });

    if (id === "bombas") {
      entry.requiredToolIds = ["suplementos_detonacao"];
    }

    BENCHES[id] = entry;
    if (!BENCHES_ORDER.includes(id)) BENCHES_ORDER.push(id);
    BENCHES_ORDER.sort((a, b) => (BENCHES[a].order || 9) - (BENCHES[b].order || 9));
    return entry;
  }

  function registerRecipeDomain(domainId, domainMeta) {
    if (!domainId || !domainMeta) return null;
    const id = norm(domainId);
    RECIPE_DOMAINS[id] = Object.assign({
      id,
      label: domainMeta.label || id,
      catalog: [],
      byId: {},
      starterDefaults: [],
      benchKey: id
    }, domainMeta, { id });
    return RECIPE_DOMAINS[id];
  }

  function ensureKnownRecipesContainer(profile) {
    const p = getProfile(profile);
    if (!p || !p.character) return null;
    if (!p.character.knownRecipes || typeof p.character.knownRecipes !== "object") {
      p.character.knownRecipes = { herbalismo: [], pocoes: [], venenos: [], bombas: [], cozinha: [], cervejeiro: [], artifice: [] };
    }
    Object.keys(RECIPE_DOMAINS).forEach((k) => {
      if (!Array.isArray(p.character.knownRecipes[k])) p.character.knownRecipes[k] = [];
    });
    return p.character.knownRecipes;
  }

  function getKnownRecipes(domain, profile) {
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p || !p.character) return [];

    if (typeof meta.getAutoKnownIds === "function") {
      const auto = meta.getAutoKnownIds(p);
      if (auto && auto.replaceAll) return auto.ids.slice();
    }

    const stored = (p.character.knownRecipes && Array.isArray(p.character.knownRecipes[domain]))
      ? p.character.knownRecipes[domain].slice()
      : [];

    const access = checkBenchAccess(meta.benchKey, p, { checkInventory: false, respectGm: false });
    if (access.ok) {
      (meta.starterDefaults || []).forEach((id) => {
        if (!stored.includes(id)) stored.push(id);
      });
      if (typeof meta.getAutoKnownIds === "function") {
        const auto = meta.getAutoKnownIds(p);
        (auto && Array.isArray(auto.ids) ? auto.ids : []).forEach((id) => {
          if (!stored.includes(id)) stored.push(id);
        });
      }
    }
    return stored;
  }

  function ensureKnownRecipes(domain, profile) {
    const p = getProfile(profile);
    const bag = ensureKnownRecipesContainer(p);
    if (!bag || !RECIPE_DOMAINS[domain]) return [];
    const merged = getKnownRecipes(domain, p);
    bag[domain] = merged;
    return bag[domain];
  }

  function knowsRecipe(domain, recipeId, profile) {
    return getKnownRecipes(domain, profile).includes(recipeId);
  }

  function getRecipeAllowance(domain, profile) {
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p || !p.character) {
      return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0, allKnownByClass: false };
    }
    if (typeof meta.computeAllowance === "function") {
      return meta.computeAllowance(p);
    }

    const access = checkBenchAccess(meta.benchKey, p, { checkInventory: false, respectGm: false });
    if (!access.ok) {
      return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0, allKnownByClass: false };
    }

    const attrs = getEffectiveAttrs(p);
    const totalLvl = getTotalLevel(p);
    const milestones = [5, 9, 13, 17].filter((m) => totalLvl >= m).length;
    const basePicks = Math.max(1, 1 + Math.max(getMod(attrs.INT), getMod(attrs.SAB)));
    const known = getKnownRecipes(domain, p);
    const nonDefaultKnown = known.filter((id) => !(meta.starterDefaults || []).includes(id)).length;
    const totalFreePicks = basePicks + milestones;

    return {
      eligible: true,
      totalFreePicks,
      nonDefaultKnown,
      remainingFreePicks: Math.max(0, totalFreePicks - nonDefaultKnown),
      allKnownByClass: false
    };
  }

  function learnRecipe(domain, recipeId, sourceLabel, profile) {
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p || !p.character) return { ok: false, reason: "Domínio ou personagem inválido." };

    const recipe = meta.byId[recipeId];
    if (!recipe) return { ok: false, reason: "Receita ou Plano não encontrado." };

    if (!isGmUnlocked()) {
      const access = checkBenchAccess(meta.benchKey, p, { checkInventory: false, respectGm: false });
      if (!access.ok) return { ok: false, reason: (access.reasons || []).join(" • ") || "Sem proficiência necessária." };
      if (typeof meta.validateLearn === "function") {
        const v = meta.validateLearn(recipe, p);
        if (v && !v.ok) return v;
      }
    }

    const list = ensureKnownRecipes(domain, p);
    if (list.includes(recipe.id)) return { ok: true, alreadyKnown: true, recipe };
    list.push(recipe.id);

    const store = getStore();
    if (store) {
      if (p.chronicle && Array.isArray(p.chronicle.timeline)) {
        const camp = typeof store.getCampaign === "function" ? store.getCampaign() : null;
        p.chronicle.timeline.unshift({
          id: typeof store.genId === "function" ? store.genId("ev") : `ev_${Date.now()}`,
          day: (camp && camp.time && camp.time.day) || 1,
          dateBr: typeof store.nowShortBr === "function" ? store.nowShortBr() : "",
          kind: "recipe_learned",
          title: `Receita Aprendida (${meta.label}): ${recipe.name}`,
          text: sourceLabel || `Registrada na bancada de ${meta.label}.`
        });
      }
      store.save(`recipe:learned:${domain}`);
      store.emit("recipe:learned", { domain, recipe, profileId: p.id });
    }
    return { ok: true, alreadyKnown: false, recipe };
  }

  function forgetRecipe(domain, recipeId, profile) {
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p || !p.character || !p.character.knownRecipes) return false;
    const arr = p.character.knownRecipes[domain];
    if (!Array.isArray(arr)) return false;
    const before = arr.length;
    p.character.knownRecipes[domain] = arr.filter((id) => id !== recipeId);
    if (p.character.knownRecipes[domain].length !== before) {
      const st = getStore();
      if (st) st.save(`recipe:removed:${domain}`);
      return true;
    }
    return false;
  }

  function rollStudyRecipe(domain, recipeId, profile, options) {
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p) return { ok: false, reason: "Domínio ou personagem inválido." };
    const recipe = meta.byId[recipeId];
    if (!recipe) return { ok: false, reason: "Receita não encontrada." };
    if (knowsRecipe(domain, recipe.id, p)) return { ok: false, reason: `Você já conhece "${recipe.name}".` };

    const access = checkBenchAccess(meta.benchKey, p, options);
    if (!access.ok) return { ok: false, reason: (access.reasons || []).join(" • ") };

    const attrs = getEffectiveAttrs(p);
    const bp = getBP(p);
    const mod = domain === "bombas" ? getMod(attrs.INT) : Math.max(getMod(attrs.INT), getMod(attrs.SAB));
    const dc = Number(recipe.craftDC) || 13;
    const d20 = rollDie(20);
    const total = d20 + mod + bp;
    const success = d20 === 20 || (d20 !== 1 && total >= dc);

    if (success) {
      learnRecipe(domain, recipe.id, `Aprendida por Estudo/Análise (${total} vs CD ${dc})`, p);
    }

    return {
      ok: true,
      success,
      d20,
      total,
      dc,
      recipe,
      summary: success
        ? `📖 Estudo bem-sucedido (${total} vs CD ${dc})! Você aprendeu "${recipe.name}"!`
        : `📖 Estudo inconclusivo (${total} vs CD ${dc}) — tente novamente após descansar.`
    };
  }

  /* --------------------------------------------------------------------------
     3. ESTOQUE DE RAMOS (8 CORES + RAMO MARROM EXCLUSIVO CURANDEIRO Nv.10+)
     -------------------------------------------------------------------------- */
  function checkHerbStockForRecipe(herbsBag, ingredientsMap, profile, options) {
    const opts = options || {};
    const bag = {};
    STANDARD_HERB_COLORS.forEach((c) => {
      bag[c] = Math.max(0, parseInt((herbsBag && herbsBag[c]) || 0, 10) || 0);
    });
    const allowBrown = (opts.useBrownWildcard !== false) && canUseBrownBranch(profile, false);
    let brownWild = allowBrown ? Math.max(0, parseInt((herbsBag && herbsBag.marrom) || 0, 10) || 0) : 0;

    const missing = [];
    const plan = {};
    const addPlan = (color, q) => { if (q > 0) plan[color] = (plan[color] || 0) + q; };

    Object.keys(ingredientsMap || {}).forEach((rawKey) => {
      const k = norm(rawKey);
      const need = Math.max(0, parseInt(ingredientsMap[rawKey], 10) || 0);
      if (need <= 0) return;

      if (STANDARD_HERB_COLORS.includes(k)) {
        const have = bag[k] || 0;
        if (have >= need) {
          bag[k] -= need;
          addPlan(k, need);
        } else {
          if (have > 0) { addPlan(k, have); bag[k] = 0; }
          const def = need - have;
          if (brownWild >= def) {
            brownWild -= def;
            addPlan("marrom", def);
          } else {
            missing.push(`${def - brownWild}× Ramo ${k}`);
            if (brownWild > 0) { addPlan("marrom", brownWild); brownWild = 0; }
          }
        }
      } else if (k === "any" || k === "qualquer") {
        let rem = need;
        for (let i = 0; i < STANDARD_HERB_COLORS.length && rem > 0; i++) {
          const c = STANDARD_HERB_COLORS[i];
          const take = Math.min(bag[c], rem);
          if (take > 0) { bag[c] -= take; addPlan(c, take); rem -= take; }
        }
        if (rem > 0 && brownWild > 0) {
          const take = Math.min(brownWild, rem);
          brownWild -= take;
          addPlan("marrom", take);
          rem -= take;
        }
        if (rem > 0) missing.push(`${rem}× Ramo de qualquer cor`);
      } else if (k === "same2") {
        const found = STANDARD_HERB_COLORS.find((c) => bag[c] >= 2);
        if (found) { bag[found] -= 2; addPlan(found, 2); }
        else if (brownWild >= 2) { brownWild -= 2; addPlan("marrom", 2); }
        else missing.push("2× Ramos da mesma cor");
      } else if (k === "diff3" || k === "diff4") {
        const want = k === "diff4" ? 4 : 3;
        let picked = 0;
        for (let i = 0; i < STANDARD_HERB_COLORS.length && picked < want; i++) {
          const c = STANDARD_HERB_COLORS[i];
          if (bag[c] >= 1) { bag[c] -= 1; addPlan(c, 1); picked += 1; }
        }
        while (picked < want && brownWild > 0) {
          brownWild -= 1; addPlan("marrom", 1); picked += 1;
        }
        if (picked < want) missing.push(`${want - picked}× Ramo(s) de cores diferentes`);
      }
    });

    return { ok: missing.length === 0, missing, plan, usedBrownWildcard: Boolean(plan.marrom) };
  }

  function consumeHerbStock(profile, ingredientsMap, options) {
    const p = getProfile(profile);
    if (!p || !p.inventory || !p.inventory.herbs) return { ok: false, reason: "Bolsa de Ramos vazia." };
    const chk = checkHerbStockForRecipe(p.inventory.herbs, ingredientsMap, p, options);
    if (!chk.ok) return { ok: false, reason: `Faltam Ramos: ${chk.missing.join(", ")}` };

    Object.keys(chk.plan).forEach((color) => {
      const spend = chk.plan[color];
      p.inventory.herbs[color] = Math.max(0, (parseInt(p.inventory.herbs[color], 10) || 0) - spend);
    });
    return { ok: true, spent: chk.plan, usedBrownWildcard: chk.usedBrownWildcard };
  }

  function canCraftRecipe(domain, recipeId, profile, options) {
    const opts = options || {};
    const meta = RECIPE_DOMAINS[domain];
    const p = getProfile(profile);
    if (!meta || !p) return { ok: false, reasons: ["Domínio ou personagem inválido."], herbPlan: {} };
    const recipe = meta.byId[recipeId];
    if (!recipe) return { ok: false, reasons: ["Receita não encontrada."], herbPlan: {} };

    const reasons = [];
    const access = checkBenchAccess(meta.benchKey, p, opts);
    if (!access.ok) reasons.push(...(access.reasons || []));

    if (domain === "herbalismo" && recipe.tool === "kit_venenos") {
      if (!hasToolProficiency(p, "kit_venenos")) {
        reasons.push("Esta receita exige proficiência em Kit de Venenos.");
      }
    }
    if (!opts.ignoreKnownCheck && !isGmUnlocked() && !knowsRecipe(domain, recipe.id, p)) {
      reasons.push(`Receita desconhecida: aprenda "${recipe.name}" antes de preparar.`);
    }

    let herbCheck = { ok: true, missing: [], plan: {} };
    const ingMap = recipe.ingredients || recipe.herbs || null;
    if (opts.checkStock !== false && ingMap && Object.keys(ingMap).length > 0) {
      herbCheck = checkHerbStockForRecipe(p.inventory && p.inventory.herbs, ingMap, p, opts);
      if (!herbCheck.ok) reasons.push(`Faltam Ramos: ${herbCheck.missing.join(", ")}`);
    }

    return { ok: reasons.length === 0, reasons, recipe, herbPlan: herbCheck.plan };
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO CENTRAL (`LIVRO_ALMA_BANCADAS` + PONTE `LIVRO_ALMA_SISTEMAS`)
     -------------------------------------------------------------------------- */
  const API = {
    STANDARD_HERB_COLORS,
    BENCHES,
    BENCHES_ORDER,
    RECIPE_DOMAINS,

    // Registro modular
    registerBench,
    registerRecipeDomain,
    getBench: (id) => BENCHES[norm(id)] || null,
    getAllBenches: () => BENCHES_ORDER.map((id) => BENCHES[id]).filter(Boolean),

    // Helpers compartilhados
    norm,
    rollDie,
    getMod,
    getProfile,
    getClassLevel,
    getClassSubclass,
    getTotalLevel,
    getBP,
    getEffectiveAttrs,
    hasFeatId,
    isGmUnlocked,

    // Travas de Acesso & Ramos Marrons
    hasToolProficiency,
    hasPhysicalToolInInventory,
    isCurandeiro,
    canUseBrownBranch,
    checkBenchAccess,

    // Receitas Conhecidas & Estoque de Ramos
    ensureKnownRecipes,
    getKnownRecipes,
    knowsRecipe,
    getRecipeAllowance,
    learnRecipe,
    forgetRecipe,
    rollStudyRecipe,
    checkHerbStockForRecipe,
    consumeHerbStock,
    canCraftRecipe
  };

  global.LIVRO_ALMA_BANCADAS = API;
  global.LIVRO_ALMA_SISTEMAS = API;
})(window);
