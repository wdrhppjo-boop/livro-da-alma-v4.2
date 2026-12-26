/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5A: BANCADA DE ALQUIMIA (MÓDULO DEDICADO)
   Arquivo: data/bancadas/alquimia.js
   Exportação Global: window.LIVRO_ALMA_ALQUIMIA
   Dependências (lidas dinamicamente):
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES)
     - data/itens-magicos/registro-itens-magicos.js (Mistura de Poções 1d100)
   Conteúdo:
     - Bancada independente para produção Zero-Spoiler dos Elixires de
       Resistência (13 tipos), Óleos de Arma/Têmpera e Poções Arcanas
     - Trava dupla: proficiência + posse física de Suprimentos de Alquimista
       (Artífice Alquimista também conta com proficiência automática)
     - Tabela interativa de Mistura de Poções (1d100 — DMG 2024)
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de alquimia.js.");
    return;
  }

  function getPotionsApi() { return global.LIVRO_ALMA_POCOES || null; }
  function getItemsApi()   { return global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS || null; }

  /* --------------------------------------------------------------------------
     1. TRAVA DUPLA DA BANCADA DE ALQUIMIA
     -------------------------------------------------------------------------- */
  function checkAlquimiaAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, reasons: ["Selecione um personagem."] };

    const isArtAlq = hub.getClassLevel(p, "artifice") >= 3 && hub.norm(hub.getClassSubclass(p, "artifice")).includes("alquim");
    const hasAlqProf = isArtAlq || hub.hasToolProficiency(p, "suprimentos_alquimista");
    const hasAlqPhys = hub.hasPhysicalToolInInventory(p, "suprimentos_alquimista");

    if (!hasAlqProf) reasons.push("Exige proficiência em Kit de Alquimista (Suprimentos de Alquimista).");
    if (opts.checkInventory !== false && !hasAlqPhys) {
      reasons.push("Você precisa portar um Kit de Alquimista (Suprimentos de Alquimista) no Inventário.");
    }

    return {
      ok: reasons.length === 0,
      hasProf: hasAlqProf,
      hasPhys: hasAlqPhys,
      requiredToolId: "suprimentos_alquimista",
      reasons
    };
  }

  /* --------------------------------------------------------------------------
     2. ACESSORES DO CATÁLOGO DE ELIXIRES, RESISTÊNCIAS & ÓLEOS (ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function getAlquimiaPotions() {
    const pocApi = getPotionsApi();
    if (!pocApi || !Array.isArray(pocApi.CRAFTABLE_LIST)) return [];
    return pocApi.CRAFTABLE_LIST.filter((it) => it && (it.benchId === "alquimia" || it.benchId === "artifice"));
  }

  function getKnownAlquimiaPotions(profile) {
    const pocApi = getPotionsApi();
    if (!pocApi) return [];
    const knownSet = new Set(pocApi.getKnownPotionRecipes(profile));
    return getAlquimiaPotions().filter((it) => knownSet.has(it.id));
  }

  function knowsAlquimiaPotion(potionId, profile) {
    const pocApi = getPotionsApi();
    return Boolean(pocApi && pocApi.knowsPotionRecipe(potionId, profile));
  }

  function getAllowance(profile) {
    const pocApi = getPotionsApi();
    if (!pocApi) return { eligible: false, totalFreePicks: 0, nonDefaultKnown: 0, remainingFreePicks: 0 };
    return pocApi.getPotionAllowance(profile);
  }

  function getCraftBonus(profile) {
    const p = hub.getProfile(profile);
    if (!p) return { attr: "INT", bonus: 0 };
    const attrs = hub.getEffectiveAttrs(p);
    const bp = hub.getBP(p);
    const hasProf = checkAlquimiaAccess(p, { checkInventory: false }).hasProf;
    return { attr: "INT", bonus: hub.getMod(attrs.INT) + (hasProf ? bp : 0) };
  }

  function canCraftPotion(potionId, profile, options) {
    const pocApi = getPotionsApi();
    const p = hub.getProfile(profile);
    if (!pocApi || !p) return { ok: false, reasons: ["Motor de poções indisponível."], item: null };

    const item = getAlquimiaPotions().find((it) => it.id === potionId) || null;
    if (!item) return { ok: false, reasons: ["Fórmula não pertence à Bancada de Alquimia."], item: null };

    const opts = options || {};
    const reasons = [];
    const gm = hub.isGmUnlocked();

    if (!gm) {
      const access = checkAlquimiaAccess(p, opts);
      if (!access.ok) reasons.push(...access.reasons);
      if (!opts.ignoreKnownCheck && !pocApi.knowsPotionRecipe(item.id, p)) {
        reasons.push(item.requiresFormulaScroll
          ? "Fórmula Rara desconhecida (estude com amostra física ou leia Pergaminho QR do Mestre)."
          : "Você ainda não conhece esta fórmula.");
      }
    }

    if (opts.consumeStock !== false && item.ingredients && Object.keys(item.ingredients).length) {
      const hChk = hub.checkHerbStockForRecipe(p.inventory && p.inventory.herbs, item.ingredients, p, opts);
      if (!hChk.ok) reasons.push(`Faltam Ramos: ${hChk.missing.join(", ")}`);
    }

    const goldCost = Number(item.craftCostPo) || 0;
    if (opts.consumeGold !== false && goldCost > 0 && !gm) {
      const econ = global.LIVRO_ALMA_ECONOMY;
      const st = global.LIVRO_ALMA_STORE;
      const copperHave = econ && typeof econ.getTotalCopper === "function"
        ? econ.getTotalCopper(p.inventory && p.inventory.currencies)
        : (st ? st.getTotalCopper(p.inventory && p.inventory.currencies) : 0);
      if (copperHave < Math.round(goldCost * 100)) {
        reasons.push(`Faltam reagentes (${goldCost} po)`);
      }
    }

    return { ok: reasons.length === 0, reasons, item };
  }

  function brewPotion(potionId, profile, options) {
    const pocApi = getPotionsApi();
    const p = hub.getProfile(profile);
    const chk = canCraftPotion(potionId, p, options);
    if (!chk.ok || !pocApi) {
      return { ok: false, success: false, reason: (chk.reasons || ["Preparo indisponível."]).join(" • ") };
    }
    return pocApi.brewPotionRecipe(potionId, p, Object.assign({ ignoreKnownCheck: hub.isGmUnlocked() }, options || {}));
  }

  function rollStudyPotion(potionId, profile, options) {
    const pocApi = getPotionsApi();
    const p = hub.getProfile(profile);
    if (!pocApi || !p) return { ok: false, reason: "Motor de poções indisponível." };
    const access = checkAlquimiaAccess(p, options);
    if (!access.ok && !hub.isGmUnlocked()) return { ok: false, reason: access.reasons.join(" • ") };
    return pocApi.rollStudyPotion(potionId, p, options);
  }

  function learnPotion(potionId, sourceLabel, profile) {
    const pocApi = getPotionsApi();
    if (!pocApi) return { ok: false, reason: "Motor de poções indisponível." };
    return pocApi.learnPotionRecipe(potionId, sourceLabel || "Bancada de Alquimia", profile);
  }

  function rollPotionMiscibility() {
    const itemsApi = getItemsApi();
    const res = itemsApi && typeof itemsApi.rollPotionMiscibility === "function"
      ? itemsApi.rollPotionMiscibility()
      : { roll: hub.rollDie(100), title: "Funcionamento Normal", effect: "Ambas as poções funcionam normalmente." };

    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Mistura de Poções: ${res.title}`,
        source: "Bancada de Alquimia",
        expression: "1d100",
        total: res.roll,
        breakdown: res.effect
      });
    }
    return res;
  }

  // Normaliza o benchId dos elixires/óleos de pocoes-expandidas.js para "alquimia"
  const pocApiNow = getPotionsApi();
  if (pocApiNow && Array.isArray(pocApiNow.CRAFTABLE_LIST)) {
    pocApiNow.CRAFTABLE_LIST.forEach((it) => {
      if (it && it.benchId === "artifice") it.benchId = "alquimia";
    });
    if (pocApiNow.COUNTS) {
      pocApiNow.COUNTS.alquimia = pocApiNow.CRAFTABLE_LIST.filter((x) => x.benchId === "alquimia").length;
    }
  }

  /* --------------------------------------------------------------------------
     3. REGISTRO NA CENTRAL DE BANCADAS & EXPORTAÇÃO `LIVRO_ALMA_ALQUIMIA`
     -------------------------------------------------------------------------- */
  const ALQUIMIA_API = {
    VERSION: "7.0.0",
    name: "Bancada de Alquimia",
    icon: "🧪",
    order: 6,
    requiredToolIds: ["suprimentos_alquimista"],
    checkAccess: checkAlquimiaAccess,
    checkAlquimiaAccess,
    getAlquimiaPotions,
    getKnownAlquimiaPotions,
    knowsAlquimiaPotion,
    getAllowance,
    getCraftBonus,
    canCraftPotion,
    brewPotion,
    rollStudyPotion,
    learnPotion,
    rollPotionMiscibility
  };

  hub.registerBench("alquimia", ALQUIMIA_API);
  global.LIVRO_ALMA_ALQUIMIA = ALQUIMIA_API;
})(window);
