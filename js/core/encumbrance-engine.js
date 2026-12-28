/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3, ENTREGA 3.1: MOTOR DE CARGA & TRAVA DE MOCHILA
   Arquivo: js/core/encumbrance-engine.js
   Exportação Global: window.LIVRO_ALMA_ENCUMBRANCE
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ — atributos efetivos)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_CODEX_PHB)
   Blindagens v7.2:
     - Trava estrita de "Largar Mochila em Combate": todos os itens dentro de
       recipientes largados ficam estritamente inacessíveis (bloqueando mover,
       alterar quantidade, equipar, sintonizar ou usar como ferramenta)
     - Ao largar a mochila, qualquer item guardado nela que estivesse equipado
       no loadout é desequipado automaticamente com relatório claro
     - APIs puras de acessibilidade: `isContainerDropped()`,
       `isItemInDroppedContainer()`, `isItemAccessible()` e `getAccessibleItems()`
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONSTANTES DE SOBRECARGA, PORTE & PRESETS DE CONTÊINERES
     -------------------------------------------------------------------------- */
  const SIZE_MULTIPLIERS = {
    "miudo":   0.5,
    "pequeno": 1,
    "medio":   1,
    "grande":  2,
    "enorme":  4,
    "imenso":  8
  };

  const POWERFUL_BUILD_SPECIES = [
    "golias", "orc", "firbolg", "bugbear", "bugurso", "centauro", "loxodon", "minotauro"
  ];

  // Recipientes que permanecem no corpo mesmo ao largar a mochila em combate
  const NON_DROPPABLE_CONTAINER_IDS = new Set(["cont_corpo", "cont_cinto"]);

  const OVERLOAD_LEVELS = [
    {
      level: 0,
      maxRatio: 1.0,
      label: "Confortável",
      badgeClass: "badge-emerald",
      speedPenaltyMeters: 0,
      hasDisadvantagePhysical: false,
      blocksDash: false,
      summary: "Dentro do limite confortável."
    },
    {
      level: 1,
      maxRatio: 1.25,
      label: "Sobrecarregado",
      badgeClass: "badge-gold",
      speedPenaltyMeters: 3,
      hasDisadvantagePhysical: false,
      blocksDash: false,
      summary: "Sobrecarregado: −3 m de deslocamento."
    },
    {
      level: 2,
      maxRatio: 1.5,
      label: "Sobrecarga Pesada",
      badgeClass: "badge-wax",
      speedPenaltyMeters: 6,
      hasDisadvantagePhysical: true,
      blocksDash: false,
      summary: "Sobrecarga Pesada: −6 m de deslocamento e Desvantagem em ataques, testes e TR de FOR/DES/CON."
    },
    {
      level: 3,
      maxRatio: Infinity,
      label: "Peso Excessivo",
      badgeClass: "badge-wax",
      speedPenaltyMeters: 9,
      hasDisadvantagePhysical: true,
      blocksDash: true,
      summary: "Peso Excessivo (>150%): deslocamento reduzido ao mínimo (1,5 m), sem Disparada e Desvantagem física."
    }
  ];

  const DEFAULT_CONTAINER_PRESETS = [
    { id: "preset_mochila",     name: "Mochila",                 icon: "🎒", capacityKg: 35,  ownWeightKg: 2.5,  weightless: false, carried: true,  costPo: 2 },
    { id: "preset_cinto",       name: "Cinto & Bolsos",          icon: "💼", capacityKg: 10,  ownWeightKg: 0.5,  weightless: false, carried: true,  costPo: 1 },
    { id: "preset_algibeira",   name: "Algibeira",               icon: "👝", capacityKg: 3,   ownWeightKg: 0.5,  weightless: false, carried: true,  costPo: 0.5 },
    { id: "preset_aljava",      name: "Aljava / Estojo",         icon: "🏹", capacityKg: 4,   ownWeightKg: 0.5,  weightless: false, carried: true,  costPo: 1 },
    { id: "preset_saco",        name: "Saco de Estopa",          icon: "🛍️", capacityKg: 15,  ownWeightKg: 0.25, weightless: false, carried: true,  costPo: 0.01 },
    { id: "preset_alforje",     name: "Alforje / Montaria",      icon: "🐎", capacityKg: 120, ownWeightKg: 4,    weightless: false, carried: false, costPo: 4 },
    { id: "preset_bau",         name: "Baú de Acampamento",      icon: "📦", capacityKg: 150, ownWeightKg: 12.5, weightless: false, carried: false, costPo: 5 },
    { id: "preset_bolsa_carga", name: "Mochila de Carga (Mág.)", icon: "✨", capacityKg: 250, ownWeightKg: 7.5,  weightless: true,  carried: true,  costPo: 500 },
    { id: "preset_aljava_ehl",  name: "Aljava Eficiente (Mág.)", icon: "🌟", capacityKg: 30,  ownWeightKg: 1,    weightless: true,  carried: true,  costPo: 500 }
  ];

  /* --------------------------------------------------------------------------
     2. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function roundKg(val) {
    return Math.round((Number(val) || 0) * 100) / 100;
  }

  function fmtKg(val) {
    return `${roundKg(val).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} kg`;
  }

  function resolveProfile(profile) {
    if (profile && profile.inventory && profile.character) return profile;
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  function ensureContainers(prof) {
    if (!prof || !prof.inventory) return [];
    if (!Array.isArray(prof.inventory.containers) || !prof.inventory.containers.length) {
      prof.inventory.containers = [
        { id: "cont_mochila",  name: "Mochila",        icon: "🎒", capacityKg: 35,  weightKg: 2.5, ownWeightKg: 2.5, weightless: false, extradimensional: false, carried: true },
        { id: "cont_cinto",    name: "Cinto & Bolsos", icon: "💼", capacityKg: 10,  weightKg: 0.5, ownWeightKg: 0.5, weightless: false, extradimensional: false, carried: true },
        { id: "cont_corpo",    name: "No Corpo",       icon: "🛡️", capacityKg: 999, weightKg: 0,   ownWeightKg: 0,   weightless: false, extradimensional: false, carried: true }
      ];
    }
    if (!Array.isArray(prof.inventory.droppedPackIds)) {
      prof.inventory.droppedPackIds = [];
    }
    return prof.inventory.containers;
  }

  function getContainerOwnWeightKg(c) {
    if (!c) return 0;
    const raw = c.ownWeightKg != null ? c.ownWeightKg : (c.weightKg != null ? c.weightKg : 0);
    return Math.max(0, roundKg(raw));
  }

  function isContainerWeightless(c) {
    return Boolean(c && (c.weightless || c.extradimensional));
  }

  function getDroppedSet(prof) {
    const containers = ensureContainers(prof);
    const validIds = new Set(containers.map((c) => c && c.id));
    const list = (prof && prof.inventory && Array.isArray(prof.inventory.droppedPackIds))
      ? prof.inventory.droppedPackIds.filter((id) => validIds.has(id))
      : [];
    return new Set(list);
  }

  function resolveItemContainerId(item, containers) {
    const fallbackId = containers.length ? containers[0].id : "cont_mochila";
    if (!item || !item.containerId) return fallbackId;
    return containers.some((c) => c && c.id === item.containerId) ? item.containerId : fallbackId;
  }

  function isContainerDropped(containerId, profile) {
    const prof = resolveProfile(profile);
    if (!prof || !containerId) return false;
    return getDroppedSet(prof).has(containerId);
  }

  function isItemInDroppedContainer(itemOrId, profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory || !itemOrId) return false;
    const containers = ensureContainers(prof);
    const item = typeof itemOrId === "string"
      ? (prof.inventory.items || []).find((it) => it && it.id === itemOrId)
      : itemOrId;
    if (!item) return false;
    const cid = resolveItemContainerId(item, containers);
    return getDroppedSet(prof).has(cid);
  }

  function isItemAccessible(itemOrId, profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory || !itemOrId) return false;
    const item = typeof itemOrId === "string"
      ? (prof.inventory.items || []).find((it) => it && it.id === itemOrId)
      : itemOrId;
    if (!item || (Number(item.qty) || 0) <= 0) return false;
    return !isItemInDroppedContainer(item, prof);
  }

  function getAccessibleItems(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory || !Array.isArray(prof.inventory.items)) return [];
    const containers = ensureContainers(prof);
    const droppedSet = getDroppedSet(prof);
    return prof.inventory.items.filter((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return false;
      const cid = resolveItemContainerId(it, containers);
      return !droppedSet.has(cid);
    });
  }

  function getEquippedItemIdsSet(prof) {
    const set = new Set();
    const droppedSet = getDroppedSet(prof);
    const containers = ensureContainers(prof);
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const byId = {};
    items.forEach((it) => { if (it && it.id) byId[it.id] = it; });

    const lo = prof && prof.inventory && prof.inventory.loadout;
    if (lo && typeof lo === "object") {
      Object.keys(lo).forEach((slot) => {
        const id = lo[slot];
        if (!id || !byId[id]) return;
        const cid = resolveItemContainerId(byId[id], containers);
        if (!droppedSet.has(cid)) set.add(id);
      });
    }
    items.forEach((it) => {
      if (!it || !it.equipped) return;
      const cid = resolveItemContainerId(it, containers);
      if (!droppedSet.has(cid)) set.add(it.id);
    });
    return set;
  }

  function getItemTotalWeightKg(item) {
    if (!item) return 0;
    const unitW = Math.max(0, Number(item.weightKg) || 0);
    const qty = Math.max(1, Number(item.qty) || 1);
    return roundKg(unitW * qty);
  }

  /* --------------------------------------------------------------------------
     3. ATRIBUTOS EFETIVOS & CAPACIDADE MÁXIMA: 10 × (FOR + CON) kg × PORTE
     -------------------------------------------------------------------------- */
  function readEffectiveForCon(prof) {
    if (!prof || !prof.character) return { FOR: 10, CON: 10 };

    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      const res = prereq.getEffectiveAttributes(prof);
      if (res && res.finals) {
        return {
          FOR: Math.max(1, Number(res.finals.FOR) || 10),
          CON: Math.max(1, Number(res.finals.CON) || 10)
        };
      }
    }

    const ch = prof.character;
    const base = ch.baseAttrs || {};
    const orig = ch.originBonuses || {};
    const asi = ch.asiBonuses || {};

    let forVal = (Number(base.FOR) || 10) + (Number(orig.FOR) || 0) + (Number(asi.FOR) || 0);
    let conVal = (Number(base.CON) || 10) + (Number(orig.CON) || 0) + (Number(asi.CON) || 0);

    const relicsMap = (prof.relics && prof.relics.byItemId) || {};
    const store = getStore();
    const highLoot = store ? store.isRuleEnabled("highLoot") : true;
    const validIds = new Set(((prof.inventory && prof.inventory.items) || []).map((i) => i && i.id));

    Object.keys(relicsMap).forEach((itemId) => {
      if (!validIds.has(itemId)) return;
      const rec = relicsMap[itemId];
      if (!rec || !rec.grau || !rec.evoAttrChoices) return;
      for (let g = 1; g <= Number(rec.grau); g++) {
        if (highLoot && (g === 2 || g === 4)) continue;
        const chosen = rec.evoAttrChoices[g];
        if (chosen === "FOR") forVal += 1;
        if (chosen === "CON") conVal += 1;
      }
    });

    return {
      FOR: Math.max(1, Math.min(30, forVal)),
      CON: Math.max(1, Math.min(30, conVal))
    };
  }

  function resolveCarryMultiplier(prof) {
    let mult = 1;
    const reasons = [];
    if (!prof || !prof.character) return { mult: 1, reasons };

    const ch = prof.character;
    const spId = norm(ch.speciesId || "");

    let spObj = null;
    if (global.LIVRO_ALMA_ESPECIES && typeof global.LIVRO_ALMA_ESPECIES.getById === "function") {
      spObj = global.LIVRO_ALMA_ESPECIES.getById(ch.speciesId);
    } else if (global.LIVRO_ALMA_CLASSES && typeof global.LIVRO_ALMA_CLASSES.getSpeciesById === "function") {
      spObj = global.LIVRO_ALMA_CLASSES.getSpeciesById(ch.speciesId);
    }

    if (spObj) {
      const sizeKey = norm(ch.size || spObj.size || "medio");
      if (SIZE_MULTIPLIERS[sizeKey] && SIZE_MULTIPLIERS[sizeKey] !== 1) {
        mult *= SIZE_MULTIPLIERS[sizeKey];
        reasons.push(`Porte ${ch.size || spObj.size} (×${SIZE_MULTIPLIERS[sizeKey]})`);
      }
      if (Number(spObj.carryMultiplier) > 1) {
        mult *= Number(spObj.carryMultiplier);
        reasons.push(`${spObj.name} (×${spObj.carryMultiplier})`);
      } else if (spObj.powerfulBuild || (spObj.mechanics && spObj.mechanics.powerfulBuild) || POWERFUL_BUILD_SPECIES.includes(spId)) {
        mult *= 2;
        reasons.push("Porte Poderoso (×2)");
      }
    } else if (POWERFUL_BUILD_SPECIES.includes(spId)) {
      mult *= 2;
      reasons.push("Porte Poderoso (×2)");
    }

    const armorId = prof.inventory && prof.inventory.loadout && (prof.inventory.loadout.armorId || prof.inventory.loadout.armorItemId);
    if (armorId && isItemAccessible(armorId, prof) && prof.relics && prof.relics.byItemId && prof.relics.byItemId[armorId]) {
      const rec = prof.relics.byItemId[armorId];
      if (Number(rec.grau) >= 3 && (rec.trilhaId === "malha_colosso" || rec.trilhaId === "gibao_urso")) {
        mult *= 2;
        reasons.push("Relíquia de Carga (×2)");
      }
    }

    if (ch.classState && Number(ch.classState.carryMultiplierOverride) > 0) {
      const ov = Number(ch.classState.carryMultiplierOverride);
      if (ov !== 1) {
        mult *= ov;
        reasons.push(`Efeito Ativo (×${ov})`);
      }
    }

    return { mult, reasons };
  }

  function getMaxCarryKg(profile) {
    const prof = resolveProfile(profile);
    if (!prof) return { maxCarryKg: 200, baseCarryKg: 200, sizeMultiplier: 1, reasons: [], FOR: 10, CON: 10 };

    const { FOR, CON } = readEffectiveForCon(prof);
    const baseCarryKg = 10 * (FOR + CON);
    const { mult, reasons } = resolveCarryMultiplier(prof);
    const maxCarryKg = roundKg(baseCarryKg * mult);

    return {
      maxCarryKg,
      baseCarryKg,
      sizeMultiplier: mult,
      reasons,
      FOR,
      CON
    };
  }

  /* --------------------------------------------------------------------------
     4. CONTROLE TÁTICO: "LARGAR MOCHILA EM COMBATE" (TRAVA REAL DE ACESSO)
     -------------------------------------------------------------------------- */
  function getDroppablePackContainers(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory) return [];
    return ensureContainers(prof).filter((c) => {
      if (!c) return false;
      if (c.carried === false) return false;
      if (NON_DROPPABLE_CONTAINER_IDS.has(c.id)) return false;
      return true;
    });
  }

  function arePacksDroppedInCombat(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory) return false;
    return getDroppedSet(prof).size > 0;
  }

  function setPacksDroppedInCombat(shouldDrop, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !prof.inventory || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const containers = ensureContainers(prof);

    if (!shouldDrop) {
      const prevIds = Array.from(getDroppedSet(prof));
      prof.inventory.droppedPackIds = [];
      store.save("encumbrance:packs-retrieved");
      store.emit("inventory:changed", { profileId: prof.id, packsDropped: false, count: prevIds.length });
      store.notifyVitalsRecalc(prof, "encumbrance:packs-retrieved");
      return { ok: true, dropped: false, count: prevIds.length, freedKg: 0, containerNames: [], lockedItemCount: 0, unequippedNames: [] };
    }

    const droppable = getDroppablePackContainers(prof);
    if (!droppable.length) {
      return { ok: false, reason: "Nenhuma mochila ou pacote carregado disponível para largar." };
    }

    const beforeStats = getAllContainersStats(prof);
    const dropIds = droppable.map((c) => c.id);
    const dropSet = new Set(dropIds);
    let freedKg = 0;
    const containerNames = [];

    beforeStats.forEach((s) => {
      if (dropSet.has(s.id)) {
        freedKg = roundKg(freedKg + s.personalWeightContributionKg);
        containerNames.push(s.name);
      }
    });

    // Trava real: qualquer item que esteja dentro dos recipientes largados fica inacessível e sai do loadout
    const lo = prof.inventory.loadout || {};
    const unequippedNames = [];
    let lockedItemCount = 0;

    (prof.inventory.items || []).forEach((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return;
      const cid = resolveItemContainerId(it, containers);
      if (!dropSet.has(cid)) return;
      lockedItemCount++;
      if (it.equipped) {
        it.equipped = false;
        unequippedNames.push(it.name);
      }
      Object.keys(lo).forEach((slot) => {
        if (lo[slot] === it.id) lo[slot] = null;
      });
    });

    prof.inventory.droppedPackIds = dropIds;
    store.save("encumbrance:packs-dropped");
    store.emit("inventory:changed", { profileId: prof.id, packsDropped: true, droppedPackIds: dropIds, freedKg, lockedItemCount });
    if (unequippedNames.length) store.emit("loadout:changed", { profileId: prof.id });
    store.notifyVitalsRecalc(prof, "encumbrance:packs-dropped");

    return {
      ok: true,
      dropped: true,
      count: dropIds.length,
      freedKg,
      containerNames,
      lockedItemCount,
      unequippedNames
    };
  }

  function toggleDropPacksInCombat(profile) {
    const prof = resolveProfile(profile);
    const currentlyDropped = arePacksDroppedInCombat(prof);
    return setPacksDroppedInCombat(!currentlyDropped, prof);
  }

  /* --------------------------------------------------------------------------
     5. ESTATÍSTICAS DE CONTÊINERES & VALIDAÇÃO RÍGIDA DE CAPACIDADE
     -------------------------------------------------------------------------- */
  function getAllContainersStats(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory) return [];

    const containers = ensureContainers(prof);
    const items = Array.isArray(prof.inventory.items) ? prof.inventory.items : [];
    const equippedSet = getEquippedItemIdsSet(prof);
    const droppedSet = getDroppedSet(prof);

    const map = {};
    containers.forEach((c) => {
      const ownW = getContainerOwnWeightKg(c);
      const wl = isContainerWeightless(c);
      const carriedFlag = c.carried !== false;
      const droppedInCombat = droppedSet.has(c.id);

      map[c.id] = {
        id: c.id,
        name: c.name || "Contêiner",
        icon: c.icon || "🎒",
        capacityKg: c.capacityKg != null && Number(c.capacityKg) > 0 ? roundKg(c.capacityKg) : null,
        ownWeightKg: ownW,
        weightKg: ownW,
        weightless: wl,
        extradimensional: wl,
        isPackContainer: Boolean(c.isPackContainer),
        carried: carriedFlag,
        droppedInCombat,
        effectiveCarried: carriedFlag && !droppedInCombat,
        usedKg: 0,
        equippedInsideKg: 0,
        itemCount: 0
      };
    });

    items.forEach((it) => {
      if (!it || (Number(it.qty) || 0) <= 0) return;
      const cid = resolveItemContainerId(it, containers);
      const bucket = map[cid];
      if (!bucket) return;

      const w = getItemTotalWeightKg(it);
      bucket.itemCount += 1;

      if (equippedSet.has(it.id)) {
        bucket.equippedInsideKg = roundKg(bucket.equippedInsideKg + w);
      } else {
        bucket.usedKg = roundKg(bucket.usedKg + w);
      }
    });

    return containers.map((c) => {
      const s = map[c.id];
      const cap = s.capacityKg;
      const pct = cap ? Math.min(999, Math.round((s.usedKg / cap) * 100)) : 0;
      const remainingKg = cap != null ? roundKg(cap - s.usedKg) : Infinity;
      const rawContribution = roundKg(s.ownWeightKg + (s.weightless ? 0 : s.usedKg));

      return Object.assign(s, {
        pct,
        remainingKg,
        isFull: cap != null && s.usedKg >= cap,
        isOver: cap != null && s.usedKg > cap,
        rawWeightContributionKg: rawContribution,
        personalWeightContributionKg: s.effectiveCarried ? rawContribution : 0
      });
    });
  }

  function getContainerStats(profile, containerId) {
    const all = getAllContainersStats(profile);
    return all.find((c) => c.id === containerId) || all[0] || null;
  }

  function canFitInContainer(profile, containerId, extraWeightKg, opts) {
    const prof = resolveProfile(profile);
    const o = opts || {};
    if (o.bypassLimit) return { ok: true };
    if (!prof || !prof.inventory) return { ok: true };

    if (!o.allowDropped && isContainerDropped(containerId, prof)) {
      return {
        ok: false,
        reason: "Esta mochila está largada no chão e inacessível no momento. Recolha a mochila antes de guardar itens nela."
      };
    }

    const addKg = Math.max(0, roundKg(extraWeightKg));
    if (addKg <= 0) return { ok: true };

    const stats = getContainerStats(prof, containerId);
    if (!stats || stats.capacityKg == null) return { ok: true };

    let effectiveUsed = stats.usedKg;
    if (o.excludeItemId) {
      const existing = (prof.inventory.items || []).find((i) => i && i.id === o.excludeItemId);
      if (existing && existing.containerId === stats.id && !getEquippedItemIdsSet(prof).has(existing.id)) {
        effectiveUsed = Math.max(0, roundKg(effectiveUsed - getItemTotalWeightKg(existing)));
      }
    }

    const projected = roundKg(effectiveUsed + addKg);
    if (projected > stats.capacityKg + 0.001) {
      const excess = roundKg(projected - stats.capacityKg);
      return {
        ok: false,
        reason: `Contêiner "${stats.name}" excedeu o limite rígido (${fmtKg(projected)} / ${fmtKg(stats.capacityKg)} — faltam ${fmtKg(excess)} livres). Mova itens ou escolha outro contêiner.`,
        projectedKg: projected,
        capacityKg: stats.capacityKg,
        excessKg: excess
      };
    }

    return {
      ok: true,
      projectedKg: projected,
      capacityKg: stats.capacityKg,
      remainingAfterKg: roundKg(stats.capacityKg - projected)
    };
  }

  function canChangeItemQty(profile, itemId, newQty) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory) return { ok: false, reason: "Perfil inválido." };
    const item = (prof.inventory.items || []).find((i) => i && i.id === itemId);
    if (!item) return { ok: false, reason: "Item não encontrado." };

    if (isItemInDroppedContainer(item, prof)) {
      return { ok: false, reason: "Este item está dentro de uma mochila largada e está inacessível. Recolha a mochila primeiro." };
    }

    const nextQ = Math.max(0, Number(newQty) || 0);
    const curQ = Math.max(1, Number(item.qty) || 1);
    if (nextQ <= curQ) return { ok: true };
    if (getEquippedItemIdsSet(prof).has(item.id)) return { ok: true };

    const deltaWeight = roundKg((nextQ - curQ) * (Math.max(0, Number(item.weightKg) || 0)));
    return canFitInContainer(prof, item.containerId, deltaWeight);
  }

  /* --------------------------------------------------------------------------
     6. OPERAÇÕES DE CONTÊINERES (CRIAR, MOVER ITEM, ALTERNAR CORPO)
     -------------------------------------------------------------------------- */
  function createContainer(spec, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const list = ensureContainers(prof);
    const s = spec || {};
    const name = String(s.name || "").trim();
    if (!name) return { ok: false, reason: "Informe o nome do contêiner." };

    const ownW = Math.max(0, roundKg(s.ownWeightKg != null ? s.ownWeightKg : (s.weightKg || 0)));
    const wl = Boolean(s.weightless || s.extradimensional);
    const cont = {
      id: store.genId("cont"),
      name,
      icon: s.icon || "🎒",
      capacityKg: Math.max(1, roundKg(s.capacityKg || 20)),
      ownWeightKg: ownW,
      weightKg: ownW,
      weightless: wl,
      extradimensional: wl,
      carried: s.carried !== false
    };

    list.push(cont);
    store.save("encumbrance:container-created");
    store.emit("inventory:changed", { profileId: prof.id, container: cont });
    store.notifyVitalsRecalc(prof, "encumbrance:container-created");
    return { ok: true, container: cont };
  }

  function toggleContainerCarried(containerId, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false };

    const cont = ensureContainers(prof).find((c) => c && c.id === containerId);
    if (!cont) return { ok: false, reason: "Contêiner não encontrado." };

    cont.carried = !(cont.carried !== false);
    if (!cont.carried && Array.isArray(prof.inventory.droppedPackIds)) {
      prof.inventory.droppedPackIds = prof.inventory.droppedPackIds.filter((id) => id !== containerId);
    }
    store.save("encumbrance:container-carried");
    store.emit("inventory:changed", { profileId: prof.id, containerId, carried: cont.carried });
    store.notifyVitalsRecalc(prof, "encumbrance:container-carried");
    return { ok: true, carried: cont.carried, container: cont };
  }

  function deleteContainer(containerId, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false };

    const list = ensureContainers(prof);
    if (list.length <= 1) {
      return { ok: false, reason: "Mantenha pelo menos 1 contêiner ativo no inventário." };
    }
    const target = list.find((c) => c && c.id === containerId);
    if (!target) return { ok: false, reason: "Contêiner não encontrado." };

    const inside = (prof.inventory.items || []).filter((it) => it && it.containerId === containerId);
    if (inside.length > 0) {
      return {
        ok: false,
        reason: `Esvazie "${target.name}" antes de remover (${inside.length} item[ns] ainda dentro).`
      };
    }

    prof.inventory.containers = list.filter((c) => c && c.id !== containerId);
    if (Array.isArray(prof.inventory.droppedPackIds)) {
      prof.inventory.droppedPackIds = prof.inventory.droppedPackIds.filter((id) => id !== containerId);
    }
    if (prof.inventory.activeContainerId === containerId) {
      prof.inventory.activeContainerId = prof.inventory.containers[0].id;
    }

    store.save("encumbrance:container-deleted");
    store.emit("inventory:changed", { profileId: prof.id, deletedContainerId: containerId });
    store.notifyVitalsRecalc(prof, "encumbrance:container-deleted");
    return { ok: true };
  }

  function moveItemToContainer(itemId, targetContainerId, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const item = (prof.inventory.items || []).find((i) => i && i.id === itemId);
    if (!item) return { ok: false, reason: "Item não encontrado." };
    if (item.containerId === targetContainerId) return { ok: true, unchanged: true };

    if (isItemInDroppedContainer(item, prof)) {
      return { ok: false, reason: "Este item está dentro de uma mochila largada e está inacessível. Recolha a mochila primeiro." };
    }
    if (isContainerDropped(targetContainerId, prof)) {
      return { ok: false, reason: "A mochila de destino está largada no chão e inacessível. Recolha-a primeiro." };
    }

    const isEquipped = getEquippedItemIdsSet(prof).has(item.id);
    if (!isEquipped) {
      const fit = canFitInContainer(prof, targetContainerId, getItemTotalWeightKg(item), { excludeItemId: item.id });
      if (!fit.ok) return fit;
    }

    item.containerId = targetContainerId;
    store.save("encumbrance:item-moved");
    store.emit("inventory:changed", { profileId: prof.id, itemId, targetContainerId });
    store.notifyVitalsRecalc(prof, "encumbrance:item-moved");
    return { ok: true, item };
  }

  /* --------------------------------------------------------------------------
     7. ESTADO COMPLETO DE CARGA & SOBRECARGA (ALIMENTA FICHA & INVENTÁRIO)
     -------------------------------------------------------------------------- */
  function computeCoinsWeightSafe(prof) {
    const store = getStore();
    const eco = getEconomy();
    const ruleOn = !store || typeof store.isRuleEnabled !== "function"
      ? true
      : (store.isRuleEnabled("optPesoMoedas") || store.isRuleEnabled("countCoinWeight"));

    if (!ruleOn) return 0;

    if (eco && typeof eco.getCoinsWeightKg === "function") {
      const w = roundKg(eco.getCoinsWeightKg(prof));
      if (w > 0) return w;
    }

    const cur = (prof && prof.inventory && prof.inventory.currencies) || {};
    const totalCoins = (Number(cur.pc) || 0) + (Number(cur.pp) || 0) + (Number(cur.pe) || 0) + (Number(cur.po) || 0) + (Number(cur.pl) || 0);
    return roundKg(totalCoins / 100);
  }

  function getEncumbranceState(profile) {
    const prof = resolveProfile(profile);
    const capInfo = getMaxCarryKg(prof);

    if (!prof || !prof.inventory) {
      const lv0 = OVERLOAD_LEVELS[0];
      return Object.assign({}, lv0, {
        carriedKg: 0,
        equippedKg: 0,
        storedCarriedKg: 0,
        containersOwnKg: 0,
        coinsKg: 0,
        droppedInCombat: false,
        droppedKg: 0,
        droppedNames: [],
        lockedItemCount: 0,
        maxCarryKg: capInfo.maxCarryKg,
        baseCarryKg: capInfo.baseCarryKg,
        sizeMultiplier: capInfo.sizeMultiplier,
        multiplierReasons: capInfo.reasons,
        forScore: capInfo.FOR,
        conScore: capInfo.CON,
        pct: 0,
        isOverloaded: false,
        isHeavyOverload: false,
        isImmobilized: false,
        containers: []
      });
    }

    const containerStats = getAllContainersStats(prof);
    const equippedSet = getEquippedItemIdsSet(prof);
    const items = Array.isArray(prof.inventory.items) ? prof.inventory.items : [];

    let equippedKg = 0;
    items.forEach((it) => {
      if (it && (Number(it.qty) || 0) > 0 && equippedSet.has(it.id)) {
        equippedKg = roundKg(equippedKg + getItemTotalWeightKg(it));
      }
    });

    let storedCarriedKg = 0;
    let containersOwnKg = 0;
    let droppedKg = 0;
    let lockedItemCount = 0;
    const droppedNames = [];

    containerStats.forEach((c) => {
      if (c.droppedInCombat) {
        droppedKg = roundKg(droppedKg + c.rawWeightContributionKg);
        lockedItemCount += c.itemCount;
        droppedNames.push(c.name);
        return;
      }
      if (!c.effectiveCarried) return;
      containersOwnKg = roundKg(containersOwnKg + c.ownWeightKg);
      if (!c.weightless) {
        storedCarriedKg = roundKg(storedCarriedKg + c.usedKg);
      }
    });

    const coinsKg = computeCoinsWeightSafe(prof);
    const carriedKg = roundKg(equippedKg + storedCarriedKg + containersOwnKg + coinsKg);
    const maxCarryKg = Math.max(1, capInfo.maxCarryKg);
    const ratio = carriedKg / maxCarryKg;
    const pct = Math.min(999, Math.round(ratio * 100));

    let tier = OVERLOAD_LEVELS[0];
    for (let i = 0; i < OVERLOAD_LEVELS.length; i++) {
      if (ratio <= OVERLOAD_LEVELS[i].maxRatio + 0.0001) {
        tier = OVERLOAD_LEVELS[i];
        break;
      }
    }

    return {
      carriedKg,
      equippedKg,
      storedCarriedKg,
      containersOwnKg,
      coinsKg,
      droppedInCombat: droppedNames.length > 0,
      droppedKg,
      droppedNames,
      lockedItemCount,
      maxCarryKg,
      baseCarryKg: capInfo.baseCarryKg,
      sizeMultiplier: capInfo.sizeMultiplier,
      multiplierReasons: capInfo.reasons,
      forScore: capInfo.FOR,
      conScore: capInfo.CON,
      pct,
      level: tier.level,
      label: tier.label,
      badgeClass: tier.badgeClass,
      isOverloaded: tier.level >= 1,
      isHeavyOverload: tier.level >= 2,
      isImmobilized: tier.level >= 3,
      speedPenaltyMeters: tier.speedPenaltyMeters,
      hasDisadvantagePhysical: tier.hasDisadvantagePhysical,
      blocksDash: tier.blocksDash,
      summary: tier.summary,
      containers: containerStats
    };
  }

  function computeProfileEncumbrance(profile) {
    const s = getEncumbranceState(profile);
    return {
      currentKg: s.carriedKg,
      itemsKg: roundKg(s.equippedKg + s.storedCarriedKg + s.containersOwnKg),
      coinsKg: s.coinsKg,
      maxKg: s.maxCarryKg,
      pct: s.pct,
      powerfulBuild: s.sizeMultiplier > 1,
      overloaded: s.isOverloaded,
      level: s.level,
      label: s.label,
      speedPenaltyMeters: s.speedPenaltyMeters,
      summary: s.summary,
      droppedInCombat: s.droppedInCombat,
      droppedKg: s.droppedKg,
      droppedNames: s.droppedNames,
      lockedItemCount: s.lockedItemCount
    };
  }

  function getContainerPresets() {
    const phb = global.LIVRO_ALMA_CODEX_PHB;
    if (phb && Array.isArray(phb.CONTAINERS_CATALOG) && phb.CONTAINERS_CATALOG.length) {
      return phb.CONTAINERS_CATALOG.map((c) => ({
        id: c.id,
        name: c.name,
        icon: c.icon || "🎒",
        capacityKg: c.capacityKg || 15,
        ownWeightKg: c.weightKg || 0,
        weightless: Boolean(c.weightless),
        carried: c.carriedDefault !== false,
        costPo: c.costPo || 0,
        desc: c.desc || ""
      }));
    }
    return DEFAULT_CONTAINER_PRESETS.slice();
  }

  /* --------------------------------------------------------------------------
     8. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_ENCUMBRANCE` v7.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ENCUMBRANCE = {
    SIZE_MULTIPLIERS,
    OVERLOAD_LEVELS,

    // Cálculos de capacidade & carga pessoal
    getMaxCarryKg,
    getEncumbranceState,
    computeProfileEncumbrance,
    getItemTotalWeightKg,
    fmtKg,

    // Acessibilidade estrita & Largar Mochila em Combate
    isContainerDropped,
    isItemInDroppedContainer,
    isItemAccessible,
    getAccessibleItems,
    getDroppablePackContainers,
    arePacksDroppedInCombat,
    setPacksDroppedInCombat,
    toggleDropPacksInCombat,

    // Contêineres rígidos
    getAllContainersStats,
    getContainerStats,
    canFitInContainer,
    canChangeItemQty,
    createContainer,
    toggleContainerCarried,
    deleteContainer,
    moveItemToContainer,
    getContainerPresets
  };
})(window);
