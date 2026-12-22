/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 03: MOTOR DE CARGA & CONTÊINERES RÍGIDOS
   Arquivo: js/core/encumbrance-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ — atributos efetivos)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/codex/phb-regras-economia.js (LIVRO_ALMA_CODEX_PHB)
   Responsabilidades:
     - Fórmula oficial da campanha: Capacidade Confortável = 10 × (FOR + CON) kg
       × multiplicador de porte/traço (ex.: Porte Poderoso ×2, Grande ×2)
     - Validação rígida de limite de peso por contêiner (ao adicionar, aumentar
       quantidade `+` ou mover item entre contêineres) — B6.3
     - Separação limpa entre itens equipados no Loadout (sempre na carga pessoal),
       contêineres carregados, contêineres fora do corpo (`carried: false`) e
       contêineres extradimensionais (`weightless: true`, como Mochila de Carga)
     - Integração com peso opcional de moedas (50 moedas = 0,5 kg)
     - Níveis graduais de Sobrecarga (0 a 3) com penalidade exata de deslocamento
       (−3 m / −6 m / imóvel) e Desvantagem em testes físicos — alimenta B3.2 e Tempo
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONSTANTES DE SOBRECARGA, PORTE & PRESETS DE CONTÊINERES
     -------------------------------------------------------------------------- */
  const SIZE_MULTIPLIERS = {
    "miudo":  0.5,
    "pequeno": 1,
    "medio":  1,
    "grande": 2,
    "enorme": 4,
    "imenso": 8
  };

  // Espécies da 5.5e que possuem Porte Poderoso (Powerful Build / Little Giant)
  const POWERFUL_BUILD_SPECIES = ["golias", "orc", "firbolg", "bugbear", "centauro", "loxodon", "minotauro"];

  const OVERLOAD_LEVELS = [
    {
      level: 0,
      maxRatio: 1.0,
      label: "Confortável",
      badgeClass: "badge-emerald",
      speedPenaltyMeters: 0,
      hasDisadvantagePhysical: false,
      blocksDash: false,
      travelSaveDC: 0,
      summary: "Dentro do limite confortável.",
      travelPenaltyNote: ""
    },
    {
      level: 1,
      maxRatio: 1.25,
      label: "Sobrecarregado",
      badgeClass: "badge-gold",
      speedPenaltyMeters: 3,
      hasDisadvantagePhysical: false,
      blocksDash: false,
      travelSaveDC: 10,
      summary: "Sobrecarregado: −3 m de deslocamento.",
      travelPenaltyNote: "Viajar assim exige TR de CON CD 10 ao avançar horas de estrada ou sofre +1 Exaustão."
    },
    {
      level: 2,
      maxRatio: 1.5,
      label: "Sobrecarga Pesada",
      badgeClass: "badge-wax",
      speedPenaltyMeters: 6,
      hasDisadvantagePhysical: true,
      blocksDash: false,
      travelSaveDC: 13,
      summary: "Sobrecarga Pesada: −6 m de deslocamento e Desvantagem em ataques, testes e TR de FOR/DES/CON.",
      travelPenaltyNote: "Viagem forçada: TR de CON CD 13 ao avançar horas de estrada ou sofre +1 Exaustão."
    },
    {
      level: 3,
      maxRatio: Infinity,
      label: "Peso Excessivo",
      badgeClass: "badge-wax",
      speedPenaltyMeters: 9,
      hasDisadvantagePhysical: true,
      blocksDash: true,
      travelSaveDC: 16,
      summary: "Peso Excessivo (>150%): deslocamento reduzido ao mínimo (1,5 m), sem Disparada e Desvantagem física.",
      travelPenaltyNote: "Carga extrema: TR de CON CD 16 com Desvantagem ao viajar ou sofre +1 Exaustão."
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
        { id: "cont_mochila",  name: "Mochila",            icon: "🎒", capacityKg: 35,  ownWeightKg: 0, weightless: false, carried: true },
        { id: "cont_cinto",    name: "Cinto & Bolsos",     icon: "💼", capacityKg: 10,  ownWeightKg: 0, weightless: false, carried: true },
        { id: "cont_montaria", name: "Alforje / Montaria", icon: "🐎", capacityKg: 120, ownWeightKg: 0, weightless: false, carried: false }
      ];
    }
    return prof.inventory.containers;
  }

  function getEquippedItemIdsSet(prof) {
    const set = new Set();
    const lo = prof && prof.inventory && prof.inventory.loadout;
    if (!lo || typeof lo !== "object") return set;
    Object.keys(lo).forEach((slot) => {
      if (lo[slot]) set.add(lo[slot]);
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

    // Soma eventuais bônus de atributo das Relíquias despertadas ativas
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

    // 1. Consulta arquivo modular de Espécies (Onda 2) ou fallback legado
    let spObj = null;
    if (global.LIVRO_ALMA_ESPECIES && typeof global.LIVRO_ALMA_ESPECIES.getById === "function") {
      spObj = global.LIVRO_ALMA_ESPECIES.getById(ch.speciesId);
    } else if (global.LIVRO_ALMA_CLASSES && typeof global.LIVRO_ALMA_CLASSES.getSpeciesById === "function") {
      spObj = global.LIVRO_ALMA_CLASSES.getSpeciesById(ch.speciesId);
    }

    if (spObj) {
      const sizeKey = norm(spObj.size || "medio");
      if (SIZE_MULTIPLIERS[sizeKey] && SIZE_MULTIPLIERS[sizeKey] !== 1) {
        mult *= SIZE_MULTIPLIERS[sizeKey];
        reasons.push(`Porte ${spObj.size} (×${SIZE_MULTIPLIERS[sizeKey]})`);
      }
      if (Number(spObj.carryMultiplier) > 1) {
        mult *= Number(spObj.carryMultiplier);
        reasons.push(`${spObj.name} (×${spObj.carryMultiplier})`);
      } else if (spObj.powerfulBuild || POWERFUL_BUILD_SPECIES.includes(spId)) {
        mult *= 2;
        reasons.push("Porte Poderoso (×2)");
      }
    } else if (POWERFUL_BUILD_SPECIES.includes(spId)) {
      mult *= 2;
      reasons.push("Porte Poderoso (×2)");
    }

    // 2. Relíquias com efeito de dobrar carga (ex.: Cota de Malha Colosso Nv.3, Gibão Urso Nv.3)
    const armorId = prof.inventory && prof.inventory.loadout && prof.inventory.loadout.armorId;
    if (armorId && prof.relics && prof.relics.byItemId && prof.relics.byItemId[armorId]) {
      const rec = prof.relics.byItemId[armorId];
      if (Number(rec.grau) >= 3 && (rec.trilhaId === "malha_colosso" || rec.trilhaId === "gibao_urso")) {
        mult *= 2;
        reasons.push("Relíquia de Carga (×2)");
      }
    }

    // 3. Estado manual / magia (ex.: Aumentar/Reduzir ou Aspecto do Urso)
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
     4. ESTATÍSTICAS DE CONTÊINERES & VALIDAÇÃO RÍGIDA DE CAPACIDADE (B6.3)
     -------------------------------------------------------------------------- */
  function resolveItemContainerId(item, containers) {
    const fallbackId = containers.length ? containers[0].id : "cont_mochila";
    if (!item || !item.containerId) return fallbackId;
    return containers.some((c) => c && c.id === item.containerId) ? item.containerId : fallbackId;
  }

  function getAllContainersStats(profile) {
    const prof = resolveProfile(profile);
    if (!prof || !prof.inventory) return [];

    const containers = ensureContainers(prof);
    const items = Array.isArray(prof.inventory.items) ? prof.inventory.items : [];
    const equippedSet = getEquippedItemIdsSet(prof);

    const map = {};
    containers.forEach((c) => {
      map[c.id] = {
        id: c.id,
        name: c.name || "Contêiner",
        icon: c.icon || "🎒",
        capacityKg: c.capacityKg != null && Number(c.capacityKg) > 0 ? roundKg(c.capacityKg) : null,
        ownWeightKg: Math.max(0, roundKg(c.ownWeightKg || 0)),
        weightless: Boolean(c.weightless),
        carried: c.carried !== false,
        usedKg: 0,
        equippedInsideKg: 0,
        itemCount: 0
      };
    });

    items.forEach((it) => {
      if (!it) return;
      const cid = resolveItemContainerId(it, containers);
      const bucket = map[cid];
      if (!bucket) return;

      const w = getItemTotalWeightKg(it);
      bucket.itemCount += 1;

      // Itens vestidos/empunhados no Loadout não ocupam o limite interno da mochila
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

      return Object.assign(s, {
        pct,
        remainingKg,
        isFull: cap != null && s.usedKg >= cap,
        isOver: cap != null && s.usedKg > cap,
        personalWeightContributionKg: !s.carried
          ? 0
          : roundKg(s.ownWeightKg + (s.weightless ? 0 : s.usedKg))
      });
    });
  }

  function getContainerStats(profile, containerId) {
    const all = getAllContainersStats(profile);
    return all.find((c) => c.id === containerId) || all[0] || null;
  }

  /**
   * Validação rígida de contêiner chamada por store.addItemToInventory,
   * aumento de quantidade (+) e movimentação entre contêineres (B6.3).
   */
  function canFitInContainer(profile, containerId, extraWeightKg, opts) {
    const prof = resolveProfile(profile);
    const o = opts || {};
    if (o.bypassLimit) return { ok: true };
    if (!prof || !prof.inventory) return { ok: true };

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

    const nextQ = Math.max(0, Number(newQty) || 0);
    const curQ = Math.max(1, Number(item.qty) || 1);
    if (nextQ <= curQ) return { ok: true };

    // Se o item está equipado no corpo, não bloqueia pelo contêiner
    if (getEquippedItemIdsSet(prof).has(item.id)) return { ok: true };

    const deltaWeight = roundKg((nextQ - curQ) * (Math.max(0, Number(item.weightKg) || 0)));
    return canFitInContainer(prof, item.containerId, deltaWeight);
  }

  /* --------------------------------------------------------------------------
     5. OPERAÇÕES DE CONTÊINERES (CRIAR, EDITAR, MOVER ITEM, ALTERNAR CORPO)
     -------------------------------------------------------------------------- */
  function createContainer(spec, profile) {
    const prof = resolveProfile(profile);
    const store = getStore();
    if (!prof || !store) return { ok: false, reason: "Nenhum perfil ativo." };

    const list = ensureContainers(prof);
    const s = spec || {};
    const name = String(s.name || "").trim();
    if (!name) return { ok: false, reason: "Informe o nome do contêiner." };

    const cont = {
      id: store.genId("cont"),
      name,
      icon: s.icon || "🎒",
      capacityKg: Math.max(1, roundKg(s.capacityKg || 20)),
      ownWeightKg: Math.max(0, roundKg(s.ownWeightKg || 0)),
      weightless: Boolean(s.weightless),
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
     6. ESTADO COMPLETO DE CARGA & SOBRECARGA (ALIMENTA FICHA, TEMPO & MESTRE)
     -------------------------------------------------------------------------- */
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

    // 1. Itens equipados no corpo (Loadout) sempre entram na carga pessoal
    let equippedKg = 0;
    items.forEach((it) => {
      if (it && equippedSet.has(it.id)) {
        equippedKg = roundKg(equippedKg + getItemTotalWeightKg(it));
      }
    });

    // 2. Contêineres carregados no corpo (conteúdo não-weightless + peso próprio do contêiner)
    let storedCarriedKg = 0;
    let containersOwnKg = 0;
    containerStats.forEach((c) => {
      if (!c.carried) return;
      containersOwnKg = roundKg(containersOwnKg + c.ownWeightKg);
      if (!c.weightless) {
        storedCarriedKg = roundKg(storedCarriedKg + c.usedKg);
      }
    });

    // 3. Moedas (somente quando a chave opcional `countCoinWeight` estiver ativa)
    const eco = getEconomy();
    const coinsKg = eco && typeof eco.getCoinsWeightKg === "function"
      ? roundKg(eco.getCoinsWeightKg(prof))
      : 0;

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
      travelSaveDC: tier.travelSaveDC,
      summary: tier.summary,
      travelPenaltyNote: tier.travelPenaltyNote,
      containers: containerStats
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
     7. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_ENCUMBRANCE v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_ENCUMBRANCE = {
    SIZE_MULTIPLIERS,
    OVERLOAD_LEVELS,

    // Cálculos de capacidade & carga pessoal
    getMaxCarryKg,
    getEncumbranceState,
    getItemTotalWeightKg,
    fmtKg,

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
