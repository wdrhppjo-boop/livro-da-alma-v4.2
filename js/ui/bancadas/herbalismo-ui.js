/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 1, ENTREGA 1.3A: BANCADA 2 — HERBALISMO
   Arquivo: js/ui/bancadas/herbalismo-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES — v7.0)
   Novidades v7.0 (Lote 1):
     - Produção Zero-Spoiler de Poções, Bálsamos Médicos (11 Condições) e
       Elixires de Herbalismo nos modos Árvore SVG e Blocos & Listas
     - Registro livre, Estudo (1h / Engenharia Reversa p/ Raras) e atalho QR
     - Correção de leitura do catálogo (`HERB_RECIPES`) e rótulos de bloqueio
       por classe/nível/doutorado
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  const COND_LABELS = {
    hemorragia:     "🩸 Hemorragia",
    queimando:      "🔥 Queimando",
    ensopado:       "💧 Ensopado",
    inflamavel:     "🛢️ Inflamável",
    membro_inut:    "🦴 Membro Inut.",
    ferimento_int:  "💔 Ferim. Interno",
    manco:          "🦿 Manco",
    mudo:           "🤐 Mudo",
    visao_prej:     "👁️ Visão Prej.",
    vulneravel:     "🎯 Vulnerável",
    atordoado_leve: "💫 Abalado"
  };

  let useBrownWildcard = false;
  let advanceTime = true;
  let onlyBrewable = false;
  let searchQuery = "";
  let selectedLearnId = "";

  // Estado da seção v7.0 de Poções & Bálsamos
  let blockRightTab = "herbalismo"; // "herbalismo" | "pocoes"
  let potionSearch = "";
  let potionGroupFilter = "all";
  let potionOnlyBrewable = false;
  let selectedPotionLearnId = "";

  // Estado do Modo Árvore SVG
  let svgCatalogMode = "all"; // "all" | "herbal" | "pocoes" | "condicoes"
  let svgScopeFilter = "all";
  let svgShowLocked = true;

  function getPotionsApi() {
    return global.LIVRO_ALMA_POCOES || null;
  }

  function formatConditionTags(condIds) {
    const arr = Array.isArray(condIds) ? condIds : [];
    if (!arr.length) return [];
    if (arr.length > 4) return ["🩺 Trata até 3 das 11 Condições"];
    return arr.map((id) => COND_LABELS[id] || id);
  }

  function formatPotionCostTags(item, herbApi, hub) {
    const tags = [];
    const ingTxt = herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(item.ingredients)
      : Object.keys(item.ingredients || {}).map((k) => `${item.ingredients[k]}× ${k}`).join(" + ");
    if (ingTxt && ingTxt !== "Livre") tags.push({ cls: "badge-emerald", label: `🌿 ${ingTxt}` });
    if (Number(item.craftCostPo) > 0) tags.push({ cls: "badge-gold", label: `💰 Reagentes: ${hub.fmtPo(item.craftCostPo)}` });
    if (item.specialIngredient) tags.push({ cls: "badge-wax", label: `🩸 ${item.specialIngredient}` });
    return tags;
  }

  function getRarityBadgeClass(rarity) {
    const r = String(rarity || "").toLowerCase();
    if (r === "comum") return "badge-ink";
    if (r === "incomum") return "badge-emerald";
    if (r === "raro") return "badge-steel";
    if (r === "muito raro") return "badge-arcane";
    return "badge-gold";
  }

  function doForage(prof, herbApi, hasColhedor, st, hub) {
    const res = herbApi.rollForageHerb(false, 0, prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc((res.reasons || ["Falha no forrageio."]).join(" • "))}`);
      return;
    }
    let extraTxt = "";
    if (hasColhedor && res.branch && res.branch.id && prof.inventory && prof.inventory.herbs) {
      prof.inventory.herbs[res.branch.id] = (parseInt(prof.inventory.herbs[res.branch.id], 10) || 0) + 1;
      if (st) st.save("herbalismo:colhedor-bonus");
      extraTxt = ` + <strong>1× ${hub.esc(res.branch.name)} (Colhedor)</strong>`;
    }
    const msg = `🌿 Forrageio (d20=${res.d20}): colheu <strong>+${res.qty}× ${hub.esc(res.branch.name)}</strong>${extraTxt}${res.bonusBrown ? " + <strong>1× Ramo Marrom!</strong>" : "!"}`;
    hub.playSfx("herb");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleBrewPotion(potionId, prof, pocApi, hub) {
    if (!pocApi) return;
    const res = pocApi.brewPotionRecipe(potionId, prof, { useBrownWildcard, advanceTime });
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx(res.isCrit ? "crit" : (res.success ? "herb" : "jam"));
    hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function handleLearnPotionFree(potionId, prof, pocApi, hub) {
    if (!pocApi) return;
    const res = pocApi.learnPotionRecipe(potionId, "Escolha na Bancada de Herbalismo", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || potionId;
    hub.playSfx("unlock");
    hub.appendLog(`📖 Aprendeu fórmula de poção: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`📖 Fórmula <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function handleStudyPotion(potionId, prof, pocApi, hub) {
    if (!pocApi) return;
    const res = pocApi.rollStudyPotion(potionId, prof, { ignoreSample: hub.isGm() });
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx(res.success ? "unlock" : "jam");
    hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (44 HERBAIS + POÇÕES & BÁLSAMOS ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function renderHerbalismoSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const pocApi = getPotionsApi();
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !herbApi) { stageEl.innerHTML = `<div class="muted-note">Motor de Herbalismo não carregado.</div>`; return; }

    hubData.ensureKnownRecipes("herbalismo", prof);
    if (pocApi) hubData.ensureKnownRecipes("pocoes", prof);

    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;
    const isCur = hubData.isCurandeiro(prof);
    const hasColhedor = hub.hasFeat(prof, "colhedor_de_ramos");

    const visibleBranches = herbApi.getVisibleHerbBranches(prof) || [];
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const eligibleRecipes = herbApi.getEligibleHerbRecipes(prof) || [];
    const eligibleIds = new Set(eligibleRecipes.map((r) => r.id));

    const allCatalogRecipes = Array.isArray(herbApi.HERB_RECIPES)
      ? herbApi.HERB_RECIPES
      : (Array.isArray(herbApi.LIST) ? herbApi.LIST : eligibleRecipes);

    const knownIds = new Set(hubData.getKnownRecipes("herbalismo", prof));
    const allowance = hubData.getRecipeAllowance("herbalismo", prof);

    const knownRecipes = eligibleRecipes.filter((r) => knownIds.has(r.id));
    const unknownEligible = eligibleRecipes.filter((r) => !knownIds.has(r.id));
    const ineligibleRecipes = allCatalogRecipes.filter((r) => r && !eligibleIds.has(r.id));

    // Poções & Bálsamos da Bancada de Herbalismo (Zero-Spoiler — Q10-B)
    const benchPotions = pocApi ? pocApi.getByBench("herbalismo") : [];
    const knownPotionIds = new Set(pocApi ? pocApi.getKnownPotionRecipes(prof) : []);
    const potionAllowance = pocApi ? pocApi.getPotionAllowance(prof) : { eligible: false, remainingFreePicks: 0 };

    const knownPotions = benchPotions.filter((it) => knownPotionIds.has(it.id));
    const unknownPotions = benchPotions.filter((it) => !knownPotionIds.has(it.id));
    const conditionPotionsCount = benchPotions.filter((it) => it.group === "condicoes").length;

    const totalHerbs = visibleBranches.reduce((s, b) => s + Math.max(0, parseInt(herbsBag[b.id], 10) || 0), 0);

    // Escopos clássicos
    const allScopes = Array.from(new Set(allCatalogRecipes.map((r) => r && r.scope).filter(Boolean)));
    if (svgScopeFilter !== "all" && !allScopes.includes(svgScopeFilter)) svgScopeFilter = "all";

    const includeHerbal = svgCatalogMode === "all" || svgCatalogMode === "herbal";
    const includePotions = svgCatalogMode === "all" || svgCatalogMode === "pocoes" || svgCatalogMode === "condicoes";

    const filteredKnownHerbal = includeHerbal
      ? knownRecipes
          .filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter)
          .sort((a, b) => {
            const sa = hubData.checkHerbStockForRecipe(herbsBag, a.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
            const sb = hubData.checkHerbStockForRecipe(herbsBag, b.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
            return (sb - sa) || String(a.name || "").localeCompare(String(b.name || ""), "pt-BR");
          })
      : [];

    const filteredIneligibleHerbal = (includeHerbal && svgShowLocked)
      ? ineligibleRecipes.filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter)
      : [];

    const filteredUnknownHerbal = includeHerbal
      ? unknownEligible.filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter)
      : [];

    const filteredKnownPotions = includePotions
      ? knownPotions
          .filter((it) => svgCatalogMode !== "condicoes" || it.group === "condicoes")
          .sort((a, b) => {
            const ca = pocApi.canCraftPotion(a.id, prof, { useBrownWildcard }).ok ? 1 : 0;
            const cb = pocApi.canCraftPotion(b.id, prof, { useBrownWildcard }).ok ? 1 : 0;
            return (cb - ca) || a.name.localeCompare(b.name, "pt-BR");
          })
      : [];

    const filteredUnknownPotions = (includePotions && svgShowLocked)
      ? unknownPotions.filter((it) => svgCatalogMode !== "condicoes" || it.group === "condicoes")
      : [];

    const centerItems = []
      .concat(filteredKnownPotions.map((it) => ({ kind: "potion_known", item: it })))
      .concat(filteredKnownHerbal.map((r) => ({ kind: "known", recipe: r })))
      .concat(filteredIneligibleHerbal.map((r) => ({ kind: "ineligible", recipe: r })));

    const rightEntries = []
      .concat(filteredUnknownPotions.map((it) => ({ kind: "potion_unknown", item: it })))
      .concat(filteredUnknownHerbal.map((r) => ({ kind: "unknown", recipe: r })));
    if (isCur || hub.isGm() || svgShowLocked) {
      rightEntries.push({ kind: "table_blood", unlocked: isCur || hub.isGm() });
      rightEntries.push({ kind: "table_drmorte", unlocked: isCur || hub.isGm() });
    }

    const hasBrownInVisible = visibleBranches.some((b) => b.id === "marrom");
    const leftCountNodes = visibleBranches.length + (!hasBrownInVisible && svgShowLocked ? 1 : 0);

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(centerItems.length / colsPerRow));
    const sideRows = Math.max(Math.ceil(leftCountNodes / 2), Math.ceil(rightEntries.length / 2));

    const W = 1680;
    const H = Math.max(1180, 470 + centerRows * 102, 430 + sideRows * 96);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DO HERBALISMO
    addNode({
      id: "herb_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "🌿", badge: `${totalHerbs}`,
      shortLabel: "Herbalismo",
      title: "Bancada de Herbalismo, Bálsamos & Poções",
      subtitle: `${knownRecipes.length}/${eligibleRecipes.length} Herbais • ${knownPotions.length}/${benchPotions.length} Poções/Bálsamos • ${totalHerbs} Ramo(s)`,
      desc: "Colha ramos (1d20), prepare receitas conhecidas e bálsamos para as 11 Condições Humanoides ou estude fórmulas novas (Zero-Spoiler).",
      details: [
        hasColhedor ? "🌱 Talento Colhedor de Ramos ativo: +1 Ramo extra por forrageio." : "Dica: o talento Colhedor de Ramos concede +1 Ramo extra ao forragear.",
        canBrown ? "🌟 Ramo Marrom Coringa desbloqueado (substitui qualquer cor)." : "🔒 Ramo Marrom Coringa desbloqueia em Curandeiro Nv. 10+.",
        `🧪 Fórmulas de Poções/Bálsamos aprendidas: ${knownPotions.length}/${benchPotions.length} (Livres: ${potionAllowance.remainingFreePicks}).`
      ],
      actionsHtml: `
        <button type="button" class="btn btn-emerald btn-sm" data-svg-forage="1" ${!access.ok ? "disabled" : ""}>🎲 Forragear Ramos (1d20)</button>
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa de Ramos</button>`
    });

    // ---- RAMO ESQUERDO: BOLSA DE RAMOS + RAMO MARROM BLOQUEADO ----
    const bagHub = addNode({
      id: "herb_bag_hub",
      x: 405, y: hubY, r: 24, bough: "herbs", status: totalHerbs > 0 ? "reached" : "pending",
      icon: "🌱", badge: `${totalHerbs}`,
      shortLabel: "Ramos Colhidos",
      title: `Bolsa de Ramos (${totalHerbs} total)`,
      subtitle: hasColhedor ? "Colhedor de Ramos (+1 Ramo extra)" : "Forrageio CSPRNG (1d20)",
      desc: "Todos os ramos na sua bolsa aparecem conectados acima.",
      actionsHtml: `<button type="button" class="btn btn-emerald btn-sm" data-svg-forage="1" ${!access.ok ? "disabled" : ""}>🎲 Forragear (1d20)</button>`
    });
    edges.push({
      fromId: "herb_root",
      toId: bagHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${bagHub.x} ${bagHub.y}`,
      bough: "herbs",
      state: totalHerbs > 0 ? "active" : "pending"
    });

    const leftBranchItems = visibleBranches.map((b) => ({ kind: "branch", branch: b }));
    if (!hasBrownInVisible && svgShowLocked) leftBranchItems.push({ kind: "locked_brown" });

    leftBranchItems.forEach((entry, idx) => {
      const bx = Math.max(92, 340 - (idx % 2) * 158);
      const by = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 96);

      if (entry.kind === "branch") {
        const b = entry.branch;
        const qty = Math.max(0, parseInt(herbsBag[b.id], 10) || 0);
        const bn = addNode({
          id: `hbr_${b.id}`,
          x: bx, y: by, r: qty > 0 ? 18 : 14, bough: "herbs",
          status: qty > 0 ? "reached" : "future",
          statusLabel: qty > 0 ? `✓ ${qty} na bolsa` : "Sem estoque",
          customFill: qty > 0 ? b.color : null,
          icon: String(qty), badge: b.id === "marrom" ? "★" : "",
          shortLabel: hub.trunc(b.name.replace("Ramo ", ""), 14),
          title: b.name,
          subtitle: `Em estoque: ${qty} unidade(s)`,
          desc: b.id === "marrom"
            ? "Ramo Marrom Coringa (Curandeiro Nv.10+): substitui qualquer cor em receitas!"
            : "Ingrediente base para Herbalismo, Bálsamos, Poções, Venenos, Cozinha e Xamã.",
          actionsHtml: `<button type="button" class="btn btn-emerald btn-sm" data-svg-forage="1" ${!access.ok ? "disabled" : ""}>🎲 Forragear</button>`
        });
        addEdge(bagHub, bn, "herbs", qty > 0 ? "active" : "future", "organic");
      } else {
        const lb = addNode({
          id: "hbr_locked_marrom",
          x: bx, y: by, r: 15, bough: "herbs",
          status: "future",
          statusLabel: "🔒 Bloqueado",
          icon: "🔒", badge: "Nv.10",
          shortLabel: "Ramo Marrom ★",
          title: "Ramo Marrom Coringa — Bloqueado",
          subtitle: "Exclusivo de Curandeiro Nível 10+",
          desc: "Ao atingir o Nível 10 de Curandeiro (característica Raiz), todo forrageio coleta +1 Ramo Marrom capaz de substituir qualquer cor nas bancadas."
        });
        addEdge(bagHub, lb, "herbs", "future", "organic");
      }
    });

    // ---- TRONCO CENTRAL: RECEITAS HERBAIS + POÇÕES/BÁLSAMOS CONHECIDOS ----
    const brewableHerbal = filteredKnownHerbal.filter((r) => hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard }).ok).length;
    const brewablePotions = pocApi
      ? filteredKnownPotions.filter((it) => pocApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok).length
      : 0;
    const totalKnownCenter = filteredKnownHerbal.length + filteredKnownPotions.length;
    const totalBrewableCenter = brewableHerbal + brewablePotions;

    const recHub = addNode({
      id: "herb_rec_hub",
      x: 840, y: hubY, r: 25, bough: "recipes", status: totalBrewableCenter > 0 ? "reached" : "pending",
      icon: "🧪", badge: `${totalBrewableCenter}/${totalKnownCenter}`,
      shortLabel: `Preparos (${totalKnownCenter})`,
      title: `Receitas & Poções Conhecidas (${totalKnownCenter} conhecidas • ${filteredIneligibleHerbal.length} bloqueadas)`,
      subtitle: `${totalBrewableCenter} pronta(s) para preparar agora`,
      desc: "Poções, Bálsamos Médicos (11 Condições) e Receitas Herbais conhecidas aparecem no tronco central."
    });
    edges.push({
      fromId: "herb_root",
      toId: recHub.id,
      d: `M 840 ${H - 18} L 840 ${recHub.y}`,
      bough: "recipes",
      state: "active"
    });

    const colXs = [590, 755, 925, 1090];
    let prevAnchor = recHub;

    for (let rIdx = 0; rIdx < centerRows; rIdx++) {
      const rowItems = centerItems.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 102);

      const spineNode = addNode({
        id: `hspine_${rIdx}`,
        x: 840, y: rowY + 34, r: 7, bough: "recipes",
        status: "reached",
        icon: "", shortLabel: "",
        title: `Ramo de Preparos ${rIdx + 1}`,
        subtitle: `${rowItems.length} item(ns) neste galho`,
        desc: "Clique em qualquer receita ou poção ligada a este galho."
      });
      addEdge(prevAnchor, spineNode, "recipes", "active", "vertical");

      rowItems.forEach((entry, cIdx) => {
        const rx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const ry = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);

        if (entry.kind === "potion_known") {
          const it = entry.item;
          const chk = pocApi.canCraftPotion(it.id, prof, { useBrownWildcard });
          const condTags = formatConditionTags(it.treatsConditions).map((lbl) => ({ cls: "badge-wax", label: lbl }));
          const pn = addNode({
            id: `hpoc_${it.id}`,
            x: rx, y: ry, r: chk.ok ? 18 : 15, bough: "recipes",
            status: chk.ok ? "reached" : "pending",
            statusLabel: chk.ok ? "✓ Pronta p/ Preparar" : "⏳ Faltam Insumos",
            icon: it.group === "condicoes" ? "🩺" : "🧪",
            badge: `CD${it.craftDC}`,
            shortLabel: hub.trunc(it.name, 14),
            title: `${it.name} [${it.rarity}]`,
            subtitle: `${it.itemType} • CD ${it.craftDC} • ${it.craftTime} • Ref. ${hub.fmtPo(it.valuePo)}`,
            tags: [{ cls: getRarityBadgeClass(it.rarity), label: it.rarity }]
              .concat(formatPotionCostTags(it, herbApi, hub))
              .concat(condTags),
            desc: it.effect || "",
            details: !chk.ok ? chk.reasons : ["20 Natural no teste de preparo dobra o rendimento (2 doses)!"],
            actionsHtml: `<button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-svg-brew-poc="${hub.esc(it.id)}" ${!chk.ok ? "disabled" : ""}>🧪 Preparar (CD ${it.craftDC})</button>`
          });
          addEdge(spineNode, pn, "recipes", chk.ok ? "active" : "pending", "organic");
        } else if (entry.kind === "known") {
          const r = entry.recipe;
          const sc = hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard });
          const canBrew = access.ok && sc.ok;
          const rn = addNode({
            id: `hrec_${r.id}`,
            x: rx, y: ry, r: canBrew ? 17 : 14, bough: "recipes",
            status: canBrew ? "reached" : (sc.ok ? "pending" : "future"),
            statusLabel: canBrew ? "✓ Pronta p/ Preparar" : (sc.ok ? "🔒 Trava Dupla" : "🔒 Faltam Ramos"),
            icon: canBrew ? "🌿" : "🔒",
            badge: canBrew ? "OK" : "",
            shortLabel: hub.trunc(r.name, 14),
            title: r.name,
            subtitle: `${r.scope || "Herbalismo"} • Ref. ${hub.fmtPo(r.pricePo)}`,
            tags: [
              { cls: "badge-emerald", label: `🌿 ${herbApi.formatIngredientsText(r.ingredients)}` },
              ...(r.extraItem ? [{ cls: "badge-gold", label: `+ ${r.extraItem}` }] : [])
            ],
            desc: r.effect || "",
            details: [
              ...(!sc.ok ? [`Faltam: ${sc.missing.join(", ")}`] : []),
              ...(!access.ok ? (access.reasons || ["Requer Kit de Herbalismo + Proficiência."]) : [])
            ],
            actionsHtml: `<button type="button" class="btn btn-sm ${canBrew ? "btn-emerald" : "btn-ink"}" data-svg-brew="${hub.esc(r.id)}" ${!canBrew ? "disabled" : ""}>🌿 Preparar Agora</button>`
          });
          addEdge(spineNode, rn, "recipes", canBrew ? "active" : "future", "organic");
        } else {
          const r = entry.recipe;
          const reqTxt = r.reqSubclass
            ? `Exclusiva de ${r.reqSubclass} (Nv. ${r.reqLevel || 1}+)`
            : (r.reqClass
              ? `Restrita a ${r.scope || r.reqClass} (Nv. ${r.reqLevel || 1}+)`
              : "Requisito de classe/nível não atingido");
          const ln = addNode({
            id: `hlock_${r.id}`,
            x: rx, y: ry, r: 13, bough: "recipes",
            status: "future",
            statusLabel: "🔒 Bloqueada (Classe/Nível)",
            icon: "🔒", badge: r.reqLevel ? `Nv.${r.reqLevel}` : "🔒",
            shortLabel: hub.trunc(r.name, 14),
            title: `🔒 ${r.name}`,
            subtitle: reqTxt,
            tags: [{ cls: "badge-ink", label: `🌿 ${herbApi.formatIngredientsText(r.ingredients)}` }],
            desc: r.effect || "Receita avançada desbloqueada conforme sua evolução."
          });
          addEdge(spineNode, ln, "recipes", "future", "organic");
        }
      });

      prevAnchor = spineNode;
    }

    // ---- RAMO DIREITO: ESTUDO (HERBAIS + POÇÕES ZERO-SPOILER) & TABELAS ----
    const totalStudyUnknown = filteredUnknownHerbal.length + filteredUnknownPotions.length;
    const studyHub = addNode({
      id: "herb_study_hub",
      x: 1275, y: hubY, r: 24, bough: "study",
      status: totalStudyUnknown ? "pending" : "reached",
      icon: "📖", badge: `${totalStudyUnknown}`,
      shortLabel: "Estudo & Fórmulas",
      title: `Estudo & Fórmulas Desconhecidas (${totalStudyUnknown})`,
      subtitle: `Livres Herbais: ${allowance.remainingFreePicks} • Livres Poções: ${potionAllowance.remainingFreePicks}`,
      desc: "Fórmulas não aprendidas seguem o Modo Zero-Spoiler: estude (1h), use uma escolha livre ou escaneie um Pergaminho QR do Mestre para revelar seu efeito completo."
    });
    edges.push({
      fromId: "herb_root",
      toId: studyHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${studyHub.x} ${studyHub.y}`,
      bough: "study",
      state: totalStudyUnknown ? "pending" : "active"
    });

    rightEntries.forEach((entry, idx) => {
      const sx = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const sy = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 96);

      if (entry.kind === "potion_unknown") {
        const it = entry.item;
        const canFreePick = (!it.requiresFormulaScroll && potionAllowance.remainingFreePicks > 0) || hub.isGm();
        const isGmView = hub.isGm();
        const pn = addNode({
          id: `hpoc_unk_${it.id}`,
          x: sx, y: sy, r: 15, bough: "study",
          status: canFreePick ? "pending" : "future",
          statusLabel: it.requiresFormulaScroll ? "🔒 Fórmula Rara (Amostra/QR)" : "🔒 Fórmula Não Aprendida",
          icon: it.requiresFormulaScroll ? "📜" : "🔒",
          badge: `CD${it.craftDC}`,
          shortLabel: hub.trunc(it.name, 14),
          title: `🔒 ${it.name} [${it.rarity}]`,
          subtitle: `${it.itemType} • CD ${it.craftDC} • ${it.craftTime}${it.requiresFormulaScroll ? " • Exige Amostra ou QR" : ""}`,
          tags: [{ cls: getRarityBadgeClass(it.rarity), label: it.rarity }]
            .concat(formatPotionCostTags(it, herbApi, hub)),
          desc: isGmView
            ? `[Visão Mestre] ${it.effect}`
            : `👁️ Zero-Spoiler: ${it.surfaceDesc} (Aprenda ou estude esta fórmula para revelar o efeito mecânico completo.)`,
          actionsHtml: `
            ${canFreePick ? `<button type="button" class="btn btn-gold btn-sm" data-svg-learn-poc="${hub.esc(it.id)}">+ Registrar Livre</button>` : ""}
            <button type="button" class="btn btn-arcane btn-sm" data-svg-study-poc="${hub.esc(it.id)}" ${!access.ok ? "disabled" : ""}>${it.requiresFormulaScroll ? `🔬 Analisar Amostra (CD ${it.craftDC})` : `🎲 Estudar (1h • CD ${it.craftDC})`}</button>
            <button type="button" class="btn btn-ink btn-sm" data-bench-nav="qr">📷 Ler QR</button>`
        });
        addEdge(studyHub, pn, "study", canFreePick ? "pending" : "future", "organic");
      } else if (entry.kind === "unknown") {
        const r = entry.recipe;
        const sn = addNode({
          id: `hunk_${r.id}`,
          x: sx, y: sy, r: 15, bough: "study",
          status: allowance.remainingFreePicks > 0 ? "pending" : "future",
          statusLabel: "🔒 Receita Não Aprendida",
          icon: allowance.remainingFreePicks > 0 ? "?" : "🔒",
          badge: `CD${r.craftDC}`,
          shortLabel: hub.trunc(r.name, 14),
          title: `Estudar: ${r.name}`,
          subtitle: `CD ${r.craftDC} • 🌿 ${herbApi.formatIngredientsText(r.ingredients)}`,
          desc: hub.isGm() ? r.effect : "Aprenda ou estude esta receita herbal para desbloquear o preparo.",
          actionsHtml: `
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" class="btn btn-gold btn-sm" data-svg-learn-free="${hub.esc(r.id)}">+ Registrar Livre</button>` : ""}
            <button type="button" class="btn btn-ink btn-sm" data-svg-study="${hub.esc(r.id)}" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • CD ${r.craftDC})</button>`
        });
        addEdge(studyHub, sn, "study", allowance.remainingFreePicks > 0 ? "pending" : "future", "organic");
      } else if (entry.kind === "table_blood") {
        const tn = addNode({
          id: "herb_tbl_blood",
          x: sx, y: sy, r: 16, bough: "study",
          status: entry.unlocked ? "reached" : "future",
          statusLabel: entry.unlocked ? "🩺 Curandeiro" : "🔒 Exclusivo Curandeiro",
          icon: entry.unlocked ? "🩸" : "🔒", badge: "1d8",
          shortLabel: "Sangue (d8)",
          title: "Tabela de Compatibilidade Sanguínea (1d8)",
          subtitle: entry.unlocked ? "Conhecimento médico do Curandeiro" : "Bloqueado — Exclusivo da classe Curandeiro",
          desc: "Referência rápida para transfusões de Hematologista.",
          details: (herbApi.BLOOD_COMPATIBILITY || []).map((b) => `${b.d8}. ${b.type} — Doa: ${b.donatesTo.join(", ")} | Recebe: ${b.receivesFrom.join(", ")}`)
        });
        addEdge(studyHub, tn, "study", entry.unlocked ? "active" : "future", "organic");
      } else {
        const dm = addNode({
          id: "herb_tbl_drmorte",
          x: sx, y: sy, r: 16, bough: "study",
          status: entry.unlocked ? "reached" : "future",
          statusLabel: entry.unlocked ? "🩺 Dr. Morte" : "🔒 Exclusivo Dr. Morte",
          icon: entry.unlocked ? "☠️" : "🔒", badge: "PV→Ven",
          shortLabel: "Venenos Sangue",
          title: "Venenos de Sangue (Dr. Morte)",
          subtitle: entry.unlocked ? "Conversão de PV em toxinas letais" : "Bloqueado — Exclusivo do Doutorado Dr. Morte",
          desc: "Tabela de custo em Pontos de Vida para sintetizar venenos sanguíneos.",
          details: (herbApi.DR_MORTE_BLOOD_POISONS || []).map((d) => `−${d.hpCost} PV → CD ${d.dc} • ${d.dmg} Veneno (${d.prepTime})`)
        });
        addEdge(studyHub, dm, "study", entry.unlocked ? "active" : "future", "organic");
      }
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">CATÁLOGO:</span>
        <button type="button" class="st-hud-btn ${svgCatalogMode === "all" ? "active" : ""}" data-svg-hcat="all">📚 Tudo (${allCatalogRecipes.length + benchPotions.length})</button>
        <button type="button" class="st-hud-btn ${svgCatalogMode === "herbal" ? "active" : ""}" data-svg-hcat="herbal">🌿 Clássicas (${allCatalogRecipes.length})</button>
        ${pocApi ? `
          <button type="button" class="st-hud-btn ${svgCatalogMode === "pocoes" ? "active" : ""}" data-svg-hcat="pocoes">🧪 Poções &amp; Bálsamos (${knownPotions.length}/${benchPotions.length})</button>
          <button type="button" class="st-hud-btn ${svgCatalogMode === "condicoes" ? "active" : ""}" data-svg-hcat="condicoes">🩺 11 Condições (${conditionPotionsCount})</button>
        ` : ""}
        ${includeHerbal && allScopes.length > 1 ? `
          <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700; margin-left:0.45rem;">ESCOPO:</span>
          <button type="button" class="st-hud-btn ${svgScopeFilter === "all" ? "active" : ""}" data-svg-hscope="all">Todos</button>
          ${allScopes.map((sc) => `<button type="button" class="st-hud-btn ${svgScopeFilter === sc ? "active" : ""}" data-svg-hscope="${hub.esc(sc)}">${hub.esc(sc)}</button>`).join("")}
        ` : ""}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_herb_${prof.id || "hero"}_${svgCatalogMode}_${svgScopeFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "herbs",   label: "Bolsa de Ramos",    shortLabel: "Ramos",    icon: "🌱", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: totalHerbs, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "recipes", label: "Preparos & Poções", shortLabel: "Preparos", icon: "🧪", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: totalKnownCenter, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "study",   label: "Estudo & Fórmulas", shortLabel: "Estudar",  icon: "📖", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: totalStudyUnknown, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueada / Zero-Spoiler</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn active" data-svg-forage="1" ${!access.ok ? "disabled" : ""}>🎲 Forragear (1d20)</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-hlocked="1">🔒 Bloqueados</button>
        ${canBrown ? `<button type="button" class="st-hud-btn ${useBrownWildcard ? "active" : ""}" data-svg-brown="1">🌟 Marrom: ${useBrownWildcard ? "ON" : "OFF"}</button>` : ""}`,
      onBindExtraHud: (shellEl) => {
        const bf = shellEl.querySelector("[data-svg-forage]");
        if (bf) bf.onclick = () => doForage(prof, herbApi, hasColhedor, st, hub);
        const bb = shellEl.querySelector("[data-svg-brown]");
        if (bb) bb.onclick = () => { useBrownWildcard = !useBrownWildcard; hub.playSfx("click"); hub.render(prof); };
        const bl = shellEl.querySelector("[data-svg-hlocked]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        shellEl.querySelectorAll("[data-svg-hcat]").forEach((b) => {
          b.onclick = () => { svgCatalogMode = b.dataset.svgHcat; hub.playSfx("click"); hub.render(prof); };
        });
        shellEl.querySelectorAll("[data-svg-hscope]").forEach((b) => {
          b.onclick = () => { svgScopeFilter = b.dataset.svgHscope; hub.playSfx("click"); hub.render(prof); };
        });
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        const bf = inspEl.querySelector("[data-svg-forage]");
        if (bf) bf.onclick = () => doForage(prof, herbApi, hasColhedor, st, hub);

        inspEl.querySelectorAll("[data-svg-brew]").forEach((b) => {
          b.onclick = () => {
            const res = herbApi.brewHerbRecipe(b.dataset.svgBrew, prof, { useBrownWildcard });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("herb");
            hub.appendLog(hub.esc(res.summary), "log-hit");
            hub.toast(hub.esc(res.summary));
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-learn-free]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.learnRecipe("herbalismo", b.dataset.svgLearnFree, "Escolha da Bancada", prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("unlock");
            hub.appendLog(`📖 Aprendeu: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit");
            hub.toast(`📖 Receita <strong>${hub.esc(res.recipe.name)}</strong> aprendida!`);
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-study]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.rollStudyRecipe("herbalismo", b.dataset.svgStudy, prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.success ? "unlock" : "jam");
            hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
            hub.toast(hub.esc(res.summary));
            hub.refreshAll(prof);
          };
        });

        // Ações v7.0 de Poções & Bálsamos
        inspEl.querySelectorAll("[data-svg-brew-poc]").forEach((b) => {
          b.onclick = () => handleBrewPotion(b.dataset.svgBrewPoc, prof, pocApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-learn-poc]").forEach((b) => {
          b.onclick = () => handleLearnPotionFree(b.dataset.svgLearnPoc, prof, pocApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-study-poc]").forEach((b) => {
          b.onclick = () => handleStudyPotion(b.dataset.svgStudyPoc, prof, pocApi, hub);
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (HERBALISMO CLÁSSICO + POÇÕES & BÁLSAMOS v7.0)
     -------------------------------------------------------------------------- */
  function renderHerbalismoUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const pocApi = getPotionsApi();
    const st = global.LIVRO_ALMA_STORE;

    if (!hubData || !herbApi) { leftEl.innerHTML = `<div class="muted-note">Motor de Herbalismo não carregado.</div>`; rightEl.innerHTML = ""; return; }

    hubData.ensureKnownRecipes("herbalismo", prof);
    if (pocApi) hubData.ensureKnownRecipes("pocoes", prof);

    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;
    const isCur = hubData.isCurandeiro(prof);
    const hasColhedor = hub.hasFeat(prof, "colhedor_de_ramos");

    const visibleBranches = herbApi.getVisibleHerbBranches(prof);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const eligibleRecipes = herbApi.getEligibleHerbRecipes(prof);
    const knownIds = new Set(hubData.getKnownRecipes("herbalismo", prof));
    const allowance = hubData.getRecipeAllowance("herbalismo", prof);

    const knownRecipes = eligibleRecipes.filter((r) => knownIds.has(r.id));
    const unknownRecipes = eligibleRecipes.filter((r) => !knownIds.has(r.id));
    if (unknownRecipes.length && !unknownRecipes.some((r) => r.id === selectedLearnId)) selectedLearnId = unknownRecipes[0].id;

    // Poções & Bálsamos da Bancada de Herbalismo
    const benchPotions = pocApi ? pocApi.getByBench("herbalismo") : [];
    const knownPotionIds = new Set(pocApi ? pocApi.getKnownPotionRecipes(prof) : []);
    const potionAllowance = pocApi ? pocApi.getPotionAllowance(prof) : { eligible: false, remainingFreePicks: 0 };
    const knownPotions = benchPotions.filter((it) => knownPotionIds.has(it.id));
    const unknownPotions = benchPotions.filter((it) => !knownPotionIds.has(it.id));
    if (unknownPotions.length && !unknownPotions.some((it) => it.id === selectedPotionLearnId)) {
      selectedPotionLearnId = unknownPotions[0].id;
    }
    const selUnknownPotion = unknownPotions.find((it) => it.id === selectedPotionLearnId) || null;
    if (!pocApi && blockRightTab === "pocoes") blockRightTab = "herbalismo";

    if (rightTitleEl) {
      rightTitleEl.textContent = blockRightTab === "pocoes"
        ? "🧪 Poções & Bálsamos Médicos Conhecidos (v7.0)"
        : "🌿 Receitas de Herbalismo Conhecidas";
    }

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🌿 Bolsa de Ramos &amp; Forrageio</span>
        <div class="tag-list">
          <span class="badge badge-emerald">${knownRecipes.length}/${eligibleRecipes.length} Herbais</span>
          ${pocApi ? `<span class="badge badge-arcane">${knownPotions.length}/${benchPotions.length} Poções</span>` : ""}
          ${hasColhedor ? `<span class="badge badge-gold">🌱 Colhedor (+1 Ramo)</span>` : ""}
        </div>
      </div>

      <div class="tag-list" style="margin-bottom:0.5rem;">
        ${visibleBranches.map((b) => `
          <span class="tag-chip" style="${b.id === "marrom" ? "border-color:var(--gold);" : ""}">
            <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${b.color};border:1px solid #222;"></span>
            ${hub.esc(b.name.replace("Ramo ", ""))}: <strong>${Math.max(0, parseInt(herbsBag[b.id], 10) || 0)}</strong>
          </span>`).join("")}
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
        <button type="button" id="btn-herb-forage" class="btn btn-emerald btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Forragear Ramos (1d20)</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Gerenciar Bolsa</button>
        <label class="check-pill" for="chk-herb-adv-time"><input type="checkbox" id="chk-herb-adv-time" name="herbalAdvanceTime" ${advanceTime ? "checked" : ""}><span>⏳ Relógio</span></label>
        ${canBrown ? `<label class="check-pill" for="chk-herb-brown"><input type="checkbox" id="chk-herb-brown" name="herbalUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
      </div>

      ${!allowance.allKnownByClass && unknownRecipes.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Estudar Receita Herbal</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="sel-herb-learn" name="herbalLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownRecipes.map((r) => `<option value="${hub.esc(r.id)}" ${r.id === selectedLearnId ? "selected" : ""}>${hub.esc(r.name)} (CD ${r.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-herb-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-herb-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h)</button>
          </div>
        </div>` : (isCur ? `<div class="muted-note" style="margin-bottom:0.5rem;">🩺 Como <strong>Curandeiro</strong>, você conhece todas as receitas herbais elegíveis!</div>` : "")}

      ${pocApi && unknownPotions.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>🧪 Fórmulas de Poções &amp; Bálsamos (Zero-Spoiler)</strong>
            <span class="badge ${potionAllowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${potionAllowance.remainingFreePicks}</span>
          </div>
          <select id="sel-herb-poc-learn" name="herbalPotionLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownPotions.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedPotionLearnId ? "selected" : ""}>${it.requiresFormulaScroll ? "📜 [Rara] " : ""}${hub.esc(it.name)} (${hub.esc(it.rarity)} • CD ${it.craftDC})</option>`).join("")}
          </select>
          ${selUnknownPotion ? `
            <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
              👁️ <em>${hub.esc(selUnknownPotion.surfaceDesc)}</em>${selUnknownPotion.requiresFormulaScroll ? " <strong>(Rara: exige amostra física ou QR do Mestre)</strong>" : ""}
            </div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${selUnknownPotion && ((!selUnknownPotion.requiresFormulaScroll && potionAllowance.remainingFreePicks > 0) || hub.isGm())
              ? `<button type="button" id="btn-herb-poc-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-herb-poc-study" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""}>${selUnknownPotion && selUnknownPotion.requiresFormulaScroll ? "🔬 Analisar Amostra" : "🎲 Estudar (1h)"}</button>
            <button type="button" class="btn btn-ink btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
          </div>
        </div>` : ""}

      ${(isCur || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--steel);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">🩺 Tabelas de Curandeiro (Sangue d8 &amp; Dr. Morte)</summary>
          <div style="margin-top:0.4rem; font-size:0.76rem;">
            <div class="mini-label">Compatibilidade Sanguínea (1d8)</div>
            ${herbApi.BLOOD_COMPATIBILITY.map((b) => `<div><strong>${b.d8}. ${b.type}</strong> — Doa: ${b.donatesTo.join(", ")} • Recebe: ${b.receivesFrom.join(", ")}</div>`).join("")}
            <div class="mini-label" style="margin-top:0.4rem;">Venenos de Sangue (Dr. Morte)</div>
            ${herbApi.DR_MORTE_BLOOD_POISONS.map((d) => `<div>−${d.hpCost} PV → CD ${d.dc} • ${d.dmg} Veneno (${d.prepTime})</div>`).join("")}
          </div>
        </details>` : ""}`;

    leftEl.querySelector("#btn-herb-forage").onclick = () => doForage(prof, herbApi, hasColhedor, st, hub);
    leftEl.querySelector("#chk-herb-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    const chkBr = leftEl.querySelector("#chk-herb-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#sel-herb-learn");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };
    const btnFree = leftEl.querySelector("#btn-herb-learn-free");
    if (btnFree) btnFree.onclick = () => {
      const res = hubData.learnRecipe("herbalismo", selectedLearnId, "Escolha da Bancada", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`📖 Aprendeu: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnStudy = leftEl.querySelector("#btn-herb-study");
    if (btnStudy) btnStudy.onclick = () => {
      const res = hubData.rollStudyRecipe("herbalismo", selectedLearnId, prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
    };

    const selPoc = leftEl.querySelector("#sel-herb-poc-learn");
    if (selPoc) selPoc.onchange = (e) => { selectedPotionLearnId = e.target.value; hub.render(prof); };
    const btnPocFree = leftEl.querySelector("#btn-herb-poc-learn-free");
    if (btnPocFree) btnPocFree.onclick = () => handleLearnPotionFree(selectedPotionLearnId, prof, pocApi, hub);
    const btnPocStudy = leftEl.querySelector("#btn-herb-poc-study");
    if (btnPocStudy) btnPocStudy.onclick = () => handleStudyPotion(selectedPotionLearnId, prof, pocApi, hub);

    // ---- PAINEL DIREITO: ALTERNADOR HERBALISMO CLÁSSICO | POÇÕES & BÁLSAMOS ----
    const switcherHtml = pocApi ? `
      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${blockRightTab === "herbalismo" ? "active" : ""}" data-herb-rtab="herbalismo">🌿 Herbalismo Clássico (${knownRecipes.length})</button>
        <button type="button" class="seg-btn ${blockRightTab === "pocoes" ? "active" : ""}" data-herb-rtab="pocoes">🧪 Poções &amp; Bálsamos (${knownPotions.length}/${benchPotions.length})</button>
      </div>` : "";

    if (blockRightTab === "pocoes" && pocApi) {
      const pq = hubData.norm(potionSearch);
      const groupsPresent = Array.from(new Set(benchPotions.map((x) => x.group)));
      const filteredKnownPotions = knownPotions.filter((it) => {
        if (potionGroupFilter !== "all" && it.group !== potionGroupFilter) return false;
        if (pq && !hubData.norm(`${it.name} ${it.effect} ${it.rarity} ${(it.treatsConditions || []).join(" ")}`).includes(pq)) return false;
        if (potionOnlyBrewable && !pocApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok) return false;
        return true;
      });

      rightEl.innerHTML = `
        ${switcherHtml}
        <div class="shelf-controls-row">
          <input type="text" id="herb-poc-search" name="herbalPotionSearch" placeholder="🔍 Filtrar poções e bálsamos conhecidos..." value="${hub.esc(potionSearch)}">
          <select id="herb-poc-group" name="herbalPotionGroup">
            <option value="all">Todos Grupos</option>
            ${groupsPresent.map((gk) => {
              const gm = pocApi.GROUPS[gk] || { icon: "🧪", label: gk };
              return `<option value="${hub.esc(gk)}" ${potionGroupFilter === gk ? "selected" : ""}>${gm.icon} ${hub.esc(gm.label)}</option>`;
            }).join("")}
          </select>
          <label class="check-pill" for="herb-poc-only-brew"><input type="checkbox" id="herb-poc-only-brew" ${potionOnlyBrewable ? "checked" : ""}><span>Preparáveis</span></label>
        </div>
        ${filteredKnownPotions.length ? `
          <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
            ${filteredKnownPotions.map((it) => {
              const chk = pocApi.canCraftPotion(it.id, prof, { useBrownWildcard });
              const condLabels = formatConditionTags(it.treatsConditions);
              const ingTxt = herbApi.formatIngredientsText(it.ingredients);
              return `
                <div class="feature-card" style="border-left-color:${chk.ok ? "var(--emerald)" : "var(--border-strong)"};">
                  <div class="box-header" style="margin-bottom:0.15rem;">
                    <strong>${it.group === "condicoes" ? "🩺" : "🧪"} ${hub.esc(it.name)} <small class="muted-note">(CD ${it.craftDC} • ${hub.esc(it.craftTime)})</small></strong>
                    <button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-herb-brew-poc="${hub.esc(it.id)}" ${!chk.ok ? "disabled" : ""}>🧪 Preparar</button>
                  </div>
                  <div class="tag-list">
                    <span class="badge ${getRarityBadgeClass(it.rarity)}">${hub.esc(it.rarity)}</span>
                    <span class="tag-chip">🌿 ${hub.esc(ingTxt)}</span>
                    ${Number(it.craftCostPo) > 0 ? `<span class="badge badge-gold">💰 ${hub.fmtPo(it.craftCostPo)}</span>` : ""}
                    ${condLabels.map((c) => `<span class="badge badge-wax">${hub.esc(c)}</span>`).join("")}
                  </div>
                  <p style="font-size:0.8rem; margin-top:0.15rem;">${hub.esc(it.effect)}</p>
                  ${!chk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
                </div>`;
            }).join("")}
          </div>` : `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <p class="muted-note" style="margin:0;">Nenhuma fórmula de Poção ou Bálsamo conhecida neste filtro (<strong>Modo Zero-Spoiler</strong>). Use o painel à esquerda para registrar suas escolhas livres, estudar novas fórmulas ou escanear um Pergaminho QR do Mestre.</p>
          </div>`}`;

      rightEl.querySelectorAll("[data-herb-rtab]").forEach((b) => {
        b.onclick = () => { blockRightTab = b.dataset.herbRtab; hub.playSfx("click"); hub.render(prof); };
      });
      hub.bindSearchKeepFocus(rightEl, "#herb-poc-search", (v) => { potionSearch = v; }, prof);
      rightEl.querySelector("#herb-poc-group").onchange = (e) => { potionGroupFilter = e.target.value; hub.render(prof); };
      rightEl.querySelector("#herb-poc-only-brew").onchange = (e) => { potionOnlyBrewable = e.target.checked; hub.render(prof); };
      rightEl.querySelectorAll("[data-herb-brew-poc]").forEach((btn) => {
        btn.onclick = () => handleBrewPotion(btn.dataset.herbBrewPoc, prof, pocApi, hub);
      });
      return;
    }

    const q = hubData.norm(searchQuery);
    const filteredKnown = knownRecipes.filter((r) => {
      if (q && !hubData.norm(`${r.name} ${r.effect} ${r.scope}`).includes(q)) return false;
      if (onlyBrewable && !hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard }).ok) return false;
      return true;
    });

    rightEl.innerHTML = `
      ${switcherHtml}
      <div class="shelf-controls-row">
        <input type="text" id="herb-search-inp" name="herbalSearch" placeholder="🔍 Filtrar receitas conhecidas..." value="${hub.esc(searchQuery)}">
        <label class="check-pill" for="herb-only-brew"><input type="checkbox" id="herb-only-brew" name="herbalOnlyBrewable" ${onlyBrewable ? "checked" : ""}><span>Só preparáveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filteredKnown.map((r) => {
            const stockChk = hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard });
            const canBrew = access.ok && stockChk.ok;
            return `
              <div class="feature-card" style="border-left-color:${stockChk.ok ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>🧪 ${hub.esc(r.name)} <small class="muted-note">(${hub.esc(r.scope)})</small></strong>
                  <button type="button" class="btn btn-sm ${canBrew ? "btn-emerald" : "btn-ink"}" data-herb-brew="${hub.esc(r.id)}" ${!canBrew ? "disabled" : ""}>🌿 Preparar</button>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">🌿 ${hub.esc(herbApi.formatIngredientsText(r.ingredients))}</span>
                  <span class="badge badge-ink">Ref. ${hub.fmtPo(r.pricePo)}</span>
                </div>
                <p style="font-size:0.8rem; margin-top:0.15rem;">${hub.esc(r.effect)}</p>
                ${!stockChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Faltam: ${hub.esc(stockChk.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma receita encontrada neste filtro.</div>`}`;

    rightEl.querySelectorAll("[data-herb-rtab]").forEach((b) => {
      b.onclick = () => { blockRightTab = b.dataset.herbRtab; hub.playSfx("click"); hub.render(prof); };
    });
    hub.bindSearchKeepFocus(rightEl, "#herb-search-inp", (v) => { searchQuery = v; }, prof);
    const chkBrew = rightEl.querySelector("#herb-only-brew");
    if (chkBrew) chkBrew.onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-herb-brew]").forEach((btn) => {
      btn.onclick = () => {
        const res = herbApi.brewHerbRecipe(btn.dataset.herbBrew, prof, { useBrownWildcard });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("herb"); hub.appendLog(hub.esc(res.summary), "log-hit"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("herbalismo", renderHerbalismoUI);
  hubUi.registerSvgRenderer("herbalismo", renderHerbalismoSVG);
})(window);
