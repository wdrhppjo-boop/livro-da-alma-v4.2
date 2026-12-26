/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5D: BANCADA 7 — SUPRIMENTOS DE CERVEJEIRO
   Arquivo: js/ui/bancadas/cervejeiro-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/cervejeiro.js (LIVRO_ALMA_CERVEJEIRO)
   Recursos (Árvore SVG + Blocos & Listas):
     - 50 Bebidas em 5 categorias (10 iniciais + 40 Zero-Spoiler)
     - Fermentação em Lote (4 doses) ou Barrilete (8 doses) + Maturação
       (Jovem / Maturado +7d / Reserva +30d) sincronizada com o Relógio
     - Despensa de 12 Frutas + 12 Insumos Comuns com compra direta e atalho
       "Comprar Faltantes" por receita
     - Adega & Simulador de Embriaguez (Graus I–V, TR CON c/ Vantagem p/ Anões)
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

  const MAT_ORDER = ["jovem", "maturado", "reserva"];

  let batchMode = "lote";          // "lote" (4 doses) | "barrilete" (8 doses)
  let maturation = "jovem";        // "jovem" | "maturado" | "reserva"
  let useBrownWildcard = false;
  let advanceTime = true;

  let svgCatFilter = "all";
  let svgShowLocked = true;

  let searchQuery = "";
  let catFilter = "all";
  let gradeFilter = "all";
  let onlyBrewable = false;
  let selectedLearnId = "";

  let pantrySearch = "";
  let selectedPantryId = "com_malte";
  let pantryBuyQty = 2;
  let selectedDrinkItemId = "";

  function getCervApi() {
    return global.LIVRO_ALMA_CERVEJEIRO || null;
  }

  function getCurrentDay() {
    const st = global.LIVRO_ALMA_STORE;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    return (camp && camp.time && Number(camp.time.day)) || 1;
  }

  function getBatchMult() {
    return batchMode === "barrilete" ? 2 : 1;
  }

  function getConditionBadges(conds) {
    if (!Array.isArray(conds) || !conds.length) return [];
    return conds.map((c) => COND_LABELS[c] || c);
  }

  function getAlcoholInventoryItems(prof) {
    return ((prof && prof.inventory && prof.inventory.items) || [])
      .filter((it) => it && it.subType === "alcoholic_drink" && (Number(it.qty) || 0) > 0);
  }

  function cycleMaturation() {
    const idx = MAT_ORDER.indexOf(maturation);
    maturation = MAT_ORDER[(idx + 1) % MAT_ORDER.length];
  }

  /* --------------------------------------------------------------------------
     HELPERS DE AÇÃO (FERMENTAR, COMPRAR INSUMOS, APRENDER, ESTUDAR & BEBER)
     -------------------------------------------------------------------------- */
  function doBrew(drinkId, prof, cervApi, hub) {
    const res = cervApi.rollBrewDrink(drinkId, prof, {
      batchMode,
      maturation,
      useBrownWildcard,
      advanceTime
    });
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

  function doBuyMissing(drinkId, prof, cervApi, hub) {
    const res = cervApi.buyMissingPantryForDrink(drinkId, prof, getBatchMult());
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("coin");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function doBuyPantry(ingId, qty, prof, cervApi, hub) {
    const res = cervApi.buyPantryItem(ingId, qty, prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("coin");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function doLearnFree(drinkId, prof, cervApi, hub) {
    const res = cervApi.learnDrink(drinkId, "Escolha na Bancada de Cervejeiro", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || (cervApi.getById(drinkId) && cervApi.getById(drinkId).name) || drinkId;
    hub.playSfx("unlock");
    hub.appendLog(`📖 Receita registrada: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`📖 Receita <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function doStudy(drinkId, prof, cervApi, hub) {
    const res = cervApi.rollStudyDrink(drinkId, prof);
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

  function doConsumeDose(itemId, prof, cervApi, hub) {
    const res = cervApi.rollDrinkConsumption(itemId, prof, { consumeDose: true });
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx(res.passed ? "herb" : "jam");
    hub.appendLog(
      `${hub.esc(res.summary)}<div style="font-size:0.75rem; margin-top:0.12rem;">✨ <strong>Efeito (${hub.esc(res.drink.duration)}):</strong> ${hub.esc(res.drink.effect)} • ⚠️ <strong>Consequência:</strong> ${hub.esc(res.drink.consequence)}</div>`,
      res.passed ? "log-hit" : "log-warn"
    );
    hub.toast(hub.esc(res.summary), 5200);
    hub.refreshAll(prof);
  }

  function doResetSobriety(prof, cervApi, hub) {
    cervApi.setIntoxicationLevel(0, prof);
    hub.playSfx("herb");
    hub.appendLog("💧 Embriaguez e ressaca encerradas — personagem <strong>Sóbrio</strong>.", "log-hit");
    hub.toast("💧 Personagem sóbrio novamente!");
    hub.refreshAll(prof);
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (DESPENSA + CONHECIDAS + ZERO-SPOILER/ADEGA)
     -------------------------------------------------------------------------- */
  function renderCervejeiroSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cervApi = getCervApi();
    if (!hubData || !cervApi) {
      stageEl.innerHTML = `<div class="muted-note">Motor de Suprimentos de Cervejeiro não carregado.</div>`;
      return;
    }

    cervApi.ensureKnownDrinks(prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const knownSet = new Set(cervApi.getKnownDrinks(prof));
    const allowance = cervApi.getRecipeAllowanceSummary(prof);
    const checkBonus = cervApi.getBrewCheckBonus(prof);
    const intox = cervApi.getIntoxicationState(prof);
    const drinkItems = getAlcoholInventoryItems(prof);
    const mult = getBatchMult();
    const matObj = cervApi.MATURATION_TIERS[maturation] || cervApi.MATURATION_TIERS.jovem;
    const curDay = getCurrentDay();

    const scopedList = cervApi.LIST.filter((d) => svgCatFilter === "all" || d.category === svgCatFilter);
    const knownList = scopedList
      .filter((d) => knownSet.has(d.id))
      .sort((a, b) => {
        const ca = cervApi.canBrewDrink(a.id, prof, { batchMode, useBrownWildcard }).ok ? 1 : 0;
        const cb = cervApi.canBrewDrink(b.id, prof, { batchMode, useBrownWildcard }).ok ? 1 : 0;
        return (cb - ca) || a.grade - b.grade || a.num - b.num;
      });
    const unknownList = svgShowLocked
      ? scopedList.filter((d) => !knownSet.has(d.id)).sort((a, b) => a.grade - b.grade || a.craftDC - b.craftDC)
      : [];

    const pantryItems = cervApi.PANTRY_LIST || [];
    const totalPantryUnits = pantryItems.reduce((sum, it) => sum + cervApi.getPantryStockCount(it.id, prof), 0);

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(knownList.length / colsPerRow));
    const leftRows = Math.max(2, Math.ceil(pantryItems.length / 2));
    const rightRows = Math.max(2, Math.ceil((unknownList.length + 1) / 2));

    const W = 1680;
    const H = Math.max(1220, 470 + centerRows * 102, 440 + Math.max(leftRows, rightRows) * 84);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DA CERVEJARIA
    addNode({
      id: "cerv_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "🍺", badge: `${knownSet.size}/${cervApi.LIST.length}`,
      shortLabel: "Cervejeiro",
      title: `Bancada de Cervejeiro (${knownSet.size}/${cervApi.LIST.length} Receitas)`,
      subtitle: `Teste: ${checkBonus.attr} +${checkBonus.bonus}${checkBonus.isDwarf ? " (Anão: Vantagem!)" : ""} • ${intox.stage.icon} ${intox.stage.name} (${intox.level}/4)`,
      desc: "Fermente lotes de 4 ou 8 doses combinando Frutas, Insumos Comuns e Ramos Herbais. Cada bebida equilibra um benefício real com uma consequência específica além da embriaguez.",
      details: [
        `Produção atual: ${batchMode === "barrilete" ? "🛢️ Barrilete (8 doses • 2× insumos)" : "🍾 Lote Padrão (4 doses)"} • Maturação: ${matObj.label} (${matObj.durationNote}).`,
        `10 receitas iniciais (2/categoria) + 40 receitas em Modo Zero-Spoiler (Escolhas livres: ${allowance.remainingFreePicks}).`,
        intox.hangover ? "🤕 RESSACA ATIVA: +1 Exaustão temporária até beber água e descansar 1 hora." : `Estado etílico: ${intox.stage.effect}`
      ],
      actionsHtml: `
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="time">⏳ Relógio (Dia ${curDay})</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Adega &amp; Bolsa</button>`
    });

    // ---- RAMO ESQUERDO: DESPENSA (12 FRUTAS + 12 INSUMOS COMUNS) ----
    const pantryHub = addNode({
      id: "cerv_pantry_hub",
      x: 405, y: hubY, r: 24, bough: "pantry", status: totalPantryUnits > 0 ? "reached" : "pending",
      icon: "🍇", badge: `${totalPantryUnits}`,
      shortLabel: `Despensa (${pantryItems.length})`,
      title: `Despensa de Frutas & Insumos Comuns (${totalPantryUnits} unid.)`,
      subtitle: "12 Frutas + 12 Ingredientes Comuns — compra direta na bancada",
      desc: "Clique em qualquer fruta ou insumo comum acima para comprar unidades avulsas ou em pacote de 5×."
    });
    edges.push({
      fromId: "cerv_root", toId: pantryHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${pantryHub.x} ${pantryHub.y}`,
      bough: "pantry", state: totalPantryUnits > 0 ? "active" : "pending"
    });

    pantryItems.forEach((ing, idx) => {
      const stock = cervApi.getPantryStockCount(ing.id, prof);
      const px = Math.max(92, 345 - (idx % 2) * 165);
      const py = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 82);
      const pn = addNode({
        id: `cpant_${ing.id}`,
        x: px, y: py, r: stock > 0 ? 16 : 13, bough: "pantry",
        status: stock > 0 ? "reached" : "future",
        statusLabel: stock > 0 ? `×${stock} na despensa` : "Sem estoque",
        icon: ing.icon,
        badge: stock > 0 ? `×${stock}` : `${hub.fmtPo(ing.costPo)}`,
        shortLabel: hub.trunc(ing.name, 14),
        title: `${ing.icon} ${ing.name}`,
        subtitle: `${ing.kind === "fruit" ? "Fruta" : "Insumo Comum"} • Em estoque: ×${stock} • Preço: ${hub.fmtPo(ing.costPo)}`,
        desc: ing.desc || "",
        actionsHtml: `
          <button type="button" class="btn btn-gold btn-sm" data-svg-cbuy="${hub.esc(ing.id)}" data-svg-cqty="1">💰 Comprar 1× (${hub.fmtPo(ing.costPo)})</button>
          <button type="button" class="btn btn-emerald btn-sm" data-svg-cbuy="${hub.esc(ing.id)}" data-svg-cqty="5">🛒 5× (${hub.fmtPo(Math.round(ing.costPo * 5 * 100) / 100)})</button>`
      });
      addEdge(pantryHub, pn, "pantry", stock > 0 ? "active" : "future", "organic");
    });

    // ---- TRONCO CENTRAL: RECEITAS CONHECIDAS ----
    const readyCount = knownList.filter((d) => cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard }).ok).length;
    const knownHub = addNode({
      id: "cerv_known_hub",
      x: 840, y: hubY, r: 25, bough: "known", status: readyCount > 0 ? "reached" : "pending",
      icon: "🍻", badge: `${readyCount}/${knownList.length}`,
      shortLabel: `Conhecidas (${knownList.length})`,
      title: `Receitas de Cervejeiro Conhecidas (${knownList.length})`,
      subtitle: `${readyCount} pronta(s) para fermentar agora • ${matObj.label}`,
      desc: "Clique em qualquer bebida conhecida para ver o equilíbrio Efeito × Consequência, comprar insumos faltantes ou fermentar o lote."
    });
    edges.push({
      fromId: "cerv_root", toId: knownHub.id,
      d: `M 840 ${H - 18} L 840 ${knownHub.y}`,
      bough: "known", state: knownList.length ? "active" : "pending"
    });

    const colXs = [590, 755, 925, 1090];
    let prevAnchor = knownHub;

    for (let rIdx = 0; rIdx < centerRows; rIdx++) {
      const rowItems = knownList.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 102);

      const spine = addNode({
        id: `cspine_${rIdx}`, x: 840, y: rowY + 34, r: 7, bough: "known",
        status: "reached", icon: "", shortLabel: "", title: `Ramo de Bebidas ${rIdx + 1}`, desc: "Bebidas conhecidas conectadas."
      });
      addEdge(prevAnchor, spine, "known", "active", "vertical");

      rowItems.forEach((d, cIdx) => {
        const dx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const dy = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const chk = cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard });
        const catMeta = cervApi.CATEGORIES[d.category] || { icon: "🍺", label: d.category };
        const gradeMeta = cervApi.ALCOHOL_GRADES[d.grade] || cervApi.ALCOHOL_GRADES[1];
        const fruitsTxt = cervApi.formatPantryMapText(d.fruits, mult);
        const commonsTxt = cervApi.formatPantryMapText(d.commons, mult);
        const herbsTxt = cervApi.formatHerbsText(d.herbs, mult);
        const dosesOut = (Number(d.batchDoses) || 4) * mult;
        const unitVal = Math.round(d.pricePo * matObj.priceMult * 100) / 100;
        const condTags = getConditionBadges(d.conditionsRisk).map((lbl) => ({ cls: "badge-wax", label: lbl }));

        const tags = [
          { cls: gradeMeta.badgeClass, label: `Grau ${d.gradeRoman} (TR CON CD ${Math.max(8, d.saveDC + matObj.dcMod)})` },
          { cls: "badge-ink", label: `${dosesOut} doses • ${hub.fmtPo(unitVal)}/dose` }
        ];
        if (fruitsTxt) tags.push({ cls: "badge-emerald", label: fruitsTxt });
        if (commonsTxt) tags.push({ cls: "badge-gold", label: commonsTxt });
        if (herbsTxt && herbsTxt !== "Nenhum") tags.push({ cls: "badge-steel", label: `🌿 ${herbsTxt}` });

        const dn = addNode({
          id: `cdrk_${d.id}`,
          x: dx, y: dy, r: chk.ok ? 18 : 15, bough: "known",
          status: chk.ok ? "reached" : "pending",
          statusLabel: chk.ok ? "✓ Pronta p/ Fermentar" : "⏳ Faltam Insumos",
          icon: catMeta.icon,
          badge: `G${d.gradeRoman}`,
          shortLabel: hub.trunc(d.name, 14),
          title: `${catMeta.icon} ${d.name}`,
          subtitle: `${catMeta.label} • CD ${d.craftDC} • ${d.craftTimeLabel} • Duração: ${d.duration}`,
          tags: tags.concat(condTags),
          desc: `✨ EFEITO: ${d.effect} — ⚠️ CONSEQUÊNCIA: ${d.consequence}`,
          details: !chk.ok
            ? chk.reasons
            : [`20 Natural (Safra Prima) gera ${dosesOut + 2} doses e promove Jovem → Maturado instantaneamente!`],
          actionsHtml: `
            <button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-svg-cbrew="${hub.esc(d.id)}" ${!chk.ok ? "disabled" : ""}>🍺 Fermentar (${dosesOut} doses)</button>
            ${!chk.pantryChk.ok ? `<button type="button" class="btn btn-gold btn-sm" data-svg-cbundle="${hub.esc(d.id)}">🛒 Comprar Faltantes (${hub.fmtPo(chk.pantryChk.missingCostPo)})</button>` : ""}`
        });
        addEdge(spine, dn, "known", chk.ok ? "active" : "pending", "organic");
      });

      prevAnchor = spine;
    }

    // ---- RAMO DIREITO: ADEGA/EMBRIAGUEZ & 40 RECEITAS ZERO-SPOILER (🔒) ----
    const studyHub = addNode({
      id: "cerv_study_hub",
      x: 1275, y: hubY, r: 24, bough: "study",
      status: unknownList.length ? "pending" : "reached",
      icon: "📖", badge: `${unknownList.length}`,
      shortLabel: "Adega & 🔒",
      title: `Adega & Receitas Zero-Spoiler (${unknownList.length} desconhecida[s])`,
      subtitle: `Escolhas livres: ${allowance.remainingFreePicks} • ${drinkItems.length} lote(s) na mochila`,
      desc: "Deguste bebidas prontas no nó da Adega ou desbloqueie as 40 receitas secretas usando Escolhas Livres, Estudo (1h) ou Pergaminho QR do Mestre."
    });
    edges.push({
      fromId: "cerv_root", toId: studyHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${studyHub.x} ${studyHub.y}`,
      bough: "study", state: unknownList.length ? "pending" : "active"
    });

    const rightEntries = [{ kind: "adega" }].concat(unknownList.map((d) => ({ kind: "unknown", drink: d })));
    rightEntries.forEach((entry, idx) => {
      const rx = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const ry = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 82);

      if (entry.kind === "adega") {
        const firstDrink = drinkItems[0] || null;
        const an = addNode({
          id: "cerv_adega_node",
          x: rx, y: ry, r: 17, bough: "study",
          status: intox.level >= 3 ? "pending" : "reached",
          statusLabel: `${intox.stage.icon} ${intox.stage.name} (${intox.level}/4)`,
          icon: intox.stage.icon,
          badge: `${intox.level}/4`,
          shortLabel: "Adega & Gole",
          title: `Adega & Embriaguez — ${intox.stage.name} (${intox.level}/4)`,
          subtitle: `${drinkItems.length} lote(s) de bebidas na mochila${cervApi.isDwarfOrAlcoholResistant(prof) ? " • Vantagem em TR CON!" : ""}`,
          desc: intox.hangover
            ? `🤕 Ressaca Ativa (+1 Exaustão temporária). ${intox.stage.effect}`
            : intox.stage.effect,
          details: cervApi.INTOXICATION_STAGES.map((st) => `${st.level}. ${st.icon} ${st.name}: ${st.effect}`),
          actionsHtml: `
            ${firstDrink ? `<button type="button" class="btn btn-gold btn-sm" data-svg-cdrink="${hub.esc(firstDrink.id)}">🍻 Beber ${hub.esc(hub.trunc(firstDrink.name, 22))}</button>` : `<span class="muted-note">Fermente um lote primeiro.</span>`}
            ${(intox.level > 0 || intox.hangover) ? `<button type="button" class="btn btn-emerald btn-sm" data-svg-csober="1">💧 Ficar Sóbrio</button>` : ""}`
        });
        addEdge(studyHub, an, "study", "active", "organic");
      } else {
        const d = entry.drink;
        const catMeta = cervApi.CATEGORIES[d.category] || { icon: "🍺", label: d.category };
        const gradeMeta = cervApi.ALCOHOL_GRADES[d.grade] || cervApi.ALCOHOL_GRADES[1];
        const canFree = allowance.remainingFreePicks > 0 || hub.isGm();
        const isGmView = hub.isGm();

        const un = addNode({
          id: `cunk_${d.id}`,
          x: rx, y: ry, r: 14, bough: "study",
          status: canFree ? "pending" : "future",
          statusLabel: "🔒 Receita Zero-Spoiler",
          icon: "🔒",
          badge: `CD${d.craftDC}`,
          shortLabel: hub.trunc(d.name, 14),
          title: `🔒 ${d.name}`,
          subtitle: `${catMeta.label} • ${gradeMeta.label} • CD ${d.craftDC} • ${d.craftTimeLabel}`,
          tags: [
            { cls: gradeMeta.badgeClass, label: `Grau ${d.gradeRoman}` },
            { cls: "badge-ink", label: isGmView ? `Ref. ${hub.fmtPo(d.pricePo)}/dose` : "👁️ Zero-Spoiler" }
          ],
          desc: isGmView
            ? `[Visão Mestre] ✨ ${d.effect} — ⚠️ ${d.consequence}`
            : `👁️ Zero-Spoiler: ${d.surfaceDesc} (Aprenda, estude por 1h ou leia um Pergaminho QR para revelar o efeito e a consequência completos.)`,
          actionsHtml: `
            ${canFree ? `<button type="button" class="btn btn-gold btn-sm" data-svg-clearn="${hub.esc(d.id)}">+ Registrar Livre</button>` : ""}
            <button type="button" class="btn btn-arcane btn-sm" data-svg-cstudy="${hub.esc(d.id)}" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • CD ${d.craftDC})</button>
            <button type="button" class="btn btn-ink btn-sm" data-bench-nav="qr">📷 Ler QR</button>`
        });
        addEdge(studyHub, un, "study", canFree ? "pending" : "future", "organic");
      }
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">CATEGORIA:</span>
        <button type="button" class="st-hud-btn ${svgCatFilter === "all" ? "active" : ""}" data-svg-ccat="all">Todas (${cervApi.LIST.length})</button>
        ${Object.keys(cervApi.CATEGORIES).map((k) => {
          const cm = cervApi.CATEGORIES[k];
          return `<button type="button" class="st-hud-btn ${svgCatFilter === k ? "active" : ""}" data-svg-ccat="${hub.esc(k)}">${cm.icon} ${hub.esc(cm.label.split(",")[0])}</button>`;
        }).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_cerv_${prof.id || "hero"}_${svgCatFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "pantry", label: "Despensa (24)",    shortLabel: "Despensa",   icon: "🍇", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: totalPantryUnits, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "known",  label: "Bebidas & Lotes",  shortLabel: "Conhecidas", icon: "🍺", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: knownList.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "study",  label: "Adega & 🔒 (40)",  shortLabel: "Adega / 🔒", icon: "📖", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: unknownList.length, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Receita Zero-Spoiler</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn ${batchMode === "barrilete" ? "active" : ""}" data-svg-cbatch="1">${batchMode === "barrilete" ? "🛢️ Barrilete (8)" : "🍾 Lote (4)"}</button>
        <button type="button" class="st-hud-btn ${maturation !== "jovem" ? "active" : ""}" data-svg-cmat="1">⏳ ${maturation === "jovem" ? "Jovem" : (maturation === "maturado" ? "Maturado +7d" : "Reserva +30d")}</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-clock="1">🔒 Bloqueadas</button>
        ${canBrown ? `<button type="button" class="st-hud-btn ${useBrownWildcard ? "active" : ""}" data-svg-cbrown="1">🌟 Marrom: ${useBrownWildcard ? "ON" : "OFF"}</button>` : ""}`,
      onBindExtraHud: (shellEl) => {
        hub.bindShortcuts(shellEl);
        const bb = shellEl.querySelector("[data-svg-cbatch]");
        if (bb) bb.onclick = () => { batchMode = batchMode === "lote" ? "barrilete" : "lote"; hub.playSfx("click"); hub.render(prof); };
        const bm = shellEl.querySelector("[data-svg-cmat]");
        if (bm) bm.onclick = () => { cycleMaturation(); hub.playSfx("click"); hub.render(prof); };
        const bl = shellEl.querySelector("[data-svg-clock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        const bbr = shellEl.querySelector("[data-svg-cbrown]");
        if (bbr) bbr.onclick = () => { useBrownWildcard = !useBrownWildcard; hub.playSfx("click"); hub.render(prof); };
        shellEl.querySelectorAll("[data-svg-ccat]").forEach((b) => {
          b.onclick = () => { svgCatFilter = b.dataset.svgCcat; hub.playSfx("click"); hub.render(prof); };
        });
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        inspEl.querySelectorAll("[data-svg-cbrew]").forEach((b) => {
          b.onclick = () => doBrew(b.dataset.svgCbrew, prof, cervApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-cbundle]").forEach((b) => {
          b.onclick = () => doBuyMissing(b.dataset.svgCbundle, prof, cervApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-cbuy]").forEach((b) => {
          b.onclick = () => doBuyPantry(b.dataset.svgCbuy, parseInt(b.dataset.svgCqty, 10) || 1, prof, cervApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-clearn]").forEach((b) => {
          b.onclick = () => doLearnFree(b.dataset.svgClearn, prof, cervApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-cstudy]").forEach((b) => {
          b.onclick = () => doStudy(b.dataset.svgCstudy, prof, cervApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-cdrink]").forEach((b) => {
          b.onclick = () => doConsumeDose(b.dataset.svgCdrink, prof, cervApi, hub);
        });
        const bSob = inspEl.querySelector("[data-svg-csober]");
        if (bSob) bSob.onclick = () => doResetSobriety(prof, cervApi, hub);
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (CERVEJARIA, DESPENSA, ADEGA & 50 BEBIDAS)
     -------------------------------------------------------------------------- */
  function renderCervejeiroUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cervApi = getCervApi();

    if (rightTitleEl) rightTitleEl.textContent = "🍺 Receitas de Cervejeiro Conhecidas (Fermentação em Lote)";
    if (!hubData || !cervApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Suprimentos de Cervejeiro não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    cervApi.ensureKnownDrinks(prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const knownSet = new Set(cervApi.getKnownDrinks(prof));
    const allowance = cervApi.getRecipeAllowanceSummary(prof);
    const checkBonus = cervApi.getBrewCheckBonus(prof);
    const intox = cervApi.getIntoxicationState(prof);
    const mult = getBatchMult();
    const matObj = cervApi.MATURATION_TIERS[maturation] || cervApi.MATURATION_TIERS.jovem;
    const curDay = getCurrentDay();

    const knownList = cervApi.LIST.filter((d) => knownSet.has(d.id));
    const unknownList = cervApi.LIST.filter((d) => !knownSet.has(d.id));
    if (unknownList.length && !unknownList.some((d) => d.id === selectedLearnId)) selectedLearnId = unknownList[0].id;
    const selUnknown = unknownList.find((d) => d.id === selectedLearnId) || null;

    const drinkItems = getAlcoholInventoryItems(prof);
    if (drinkItems.length && !drinkItems.some((it) => it.id === selectedDrinkItemId)) selectedDrinkItemId = drinkItems[0].id;

    // Filtro da despensa (24 itens: 12 frutas + 12 insumos comuns)
    const pq = hubData.norm(pantrySearch);
    const visiblePantry = cervApi.PANTRY_LIST.filter((ing) =>
      !pq || hubData.norm(`${ing.name} ${ing.desc} ${ing.kind === "fruit" ? "fruta" : "comum"}`).includes(pq)
    );
    if (visiblePantry.length && !visiblePantry.some((i) => i.id === selectedPantryId)) selectedPantryId = visiblePantry[0].id;
    const selPantryObj = cervApi.getPantryById(selectedPantryId) || cervApi.PANTRY_LIST[0];

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🍺 Cervejaria &amp; Fermentação</span>
        <div class="tag-list">
          <span class="badge badge-gold">${knownList.length}/${cervApi.LIST.length} Receitas</span>
          <span class="badge badge-steel">${checkBonus.attr} +${checkBonus.bonus}${checkBonus.isDwarf ? " (Anão Vant.)" : ""}</span>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <label for="cerv-batch-sel" class="inline-field">Volume:
          <select id="cerv-batch-sel" name="cervBatchMode">
            <option value="lote" ${batchMode === "lote" ? "selected" : ""}>🍾 Lote (4 doses)</option>
            <option value="barrilete" ${batchMode === "barrilete" ? "selected" : ""}>🛢️ Barrilete (8 doses • 2×)</option>
          </select>
        </label>
        <label for="cerv-mat-sel" class="inline-field">Maturação:
          <select id="cerv-mat-sel" name="cervMaturation">
            <option value="jovem" ${maturation === "jovem" ? "selected" : ""}>Jovem (0d)</option>
            <option value="maturado" ${maturation === "maturado" ? "selected" : ""}>Maturado (+7d • 1,5× po)</option>
            <option value="reserva" ${maturation === "reserva" ? "selected" : ""}>Reserva (+30d • −2 CD • 2× po)</option>
          </select>
        </label>
        <label class="check-pill" for="cerv-adv-time"><input type="checkbox" id="cerv-adv-time" ${advanceTime ? "checked" : ""}><span>⏳ Relógio</span></label>
        ${canBrown ? `<label class="check-pill" for="cerv-brown"><input type="checkbox" id="cerv-brown" ${useBrownWildcard ? "checked" : ""}><span>🌟 Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
      </div>

      <div class="feature-card" style="border-left-color:${intox.level >= 3 ? "var(--wax)" : (intox.level > 0 ? "var(--gold)" : "var(--emerald)")}; margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🍻 Adega &amp; Escala de Embriaguez</strong>
          <span class="badge ${intox.stage.badgeClass}">${intox.stage.icon} ${hub.esc(intox.stage.name)} (${intox.level}/4)</span>
        </div>
        <div class="muted-note" style="font-size:0.75rem; margin-bottom:0.35rem;">
          ${hub.esc(intox.stage.effect)}
          ${intox.hangover ? `<div style="color:var(--wax); font-weight:700; margin-top:0.15rem;">🤕 Ressaca Ativa: +1 Exaustão temporária até beber água e descansar 1h.</div>` : ""}
          ${cervApi.isDwarfOrAlcoholResistant(prof) ? `<div style="color:var(--emerald); margin-top:0.1rem;">🛡️ Vantagem automática em TR de CON contra Embriaguez.</div>` : ""}
        </div>
        ${drinkItems.length ? `
          <select id="cerv-adega-sel" name="cervAdegaSelect" style="width:100%; margin-bottom:0.35rem;">
            ${drinkItems.map((it) => {
              const readyTag = it.readyAtDay && Number(it.readyAtDay) > curDay ? ` [Matura Dia ${it.readyAtDay}]` : "";
              return `<option value="${hub.esc(it.id)}" ${it.id === selectedDrinkItemId ? "selected" : ""}>${hub.esc(it.name)} (×${it.qty})${readyTag}</option>`;
            }).join("")}
          </select>
          <div class="inline-controls wrap">
            <button type="button" id="btn-cerv-drink" class="btn btn-gold btn-sm">🍻 Beber 1 Dose (TR CON)</button>
            ${(intox.level > 0 || intox.hangover) ? `<button type="button" id="btn-cerv-sober" class="btn btn-emerald btn-sm">💧 Ficar Sóbrio</button>` : ""}
          </div>` : `
          <div class="inline-controls wrap">
            <span class="muted-note" style="font-size:0.74rem;">Nenhuma bebida fermentada na mochila ainda.</span>
            ${(intox.level > 0 || intox.hangover) ? `<button type="button" id="btn-cerv-sober" class="btn btn-emerald btn-sm">💧 Ficar Sóbrio</button>` : ""}
          </div>`}
      </div>

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Estudar Receita (Zero-Spoiler)</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="cerv-learn-sel" name="cervLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((d) => {
              const cm = cervApi.CATEGORIES[d.category] || { icon: "🍺" };
              return `<option value="${hub.esc(d.id)}" ${d.id === selectedLearnId ? "selected" : ""}>${cm.icon} ${hub.esc(d.name)} (Grau ${d.gradeRoman} • CD ${d.craftDC})</option>`;
            }).join("")}
          </select>
          ${selUnknown ? `
            <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
              👁️ <em>${hub.esc(selUnknown.surfaceDesc)}</em>
            </div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-cerv-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-cerv-study" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h)</button>
          </div>
        </div>` : `<div class="muted-note" style="margin-bottom:0.5rem;">✨ Você já domina todas as 50 receitas de Cervejeiro!</div>`}

      <div class="feature-card" style="border-left-color:var(--emerald);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🍇 Despensa: Frutas &amp; Insumos (${cervApi.PANTRY_LIST.length})</strong>
          <span class="badge badge-ink">×${selPantryObj ? cervApi.getPantryStockCount(selPantryObj.id, prof) : 0}</span>
        </div>
        <input type="text" id="cerv-pantry-filter" name="cervPantryFilter" placeholder="🔍 Filtrar fruta ou insumo (uva, malte, mel, pimenta)..." value="${hub.esc(pantrySearch)}" style="width:100%; margin-bottom:0.35rem;">
        <div class="field-pair">
          <label for="cerv-pantry-sel">Insumo (${visiblePantry.length})
            <select id="cerv-pantry-sel" name="cervPantrySelect">
              ${visiblePantry.map((ing) => `<option value="${hub.esc(ing.id)}" ${ing.id === selectedPantryId ? "selected" : ""}>${ing.icon} ${hub.esc(ing.name)} (${hub.fmtPo(ing.costPo)} • ×${cervApi.getPantryStockCount(ing.id, prof)})</option>`).join("") || `<option value="">Nenhum encontrado</option>`}
            </select>
          </label>
          <label for="cerv-pantry-qty">Qtd.
            <input type="number" id="cerv-pantry-qty" name="cervPantryQty" min="1" max="50" value="${pantryBuyQty}">
          </label>
        </div>
        ${selPantryObj ? `<div class="muted-note" style="font-size:0.73rem; margin-top:0.2rem;">${hub.esc(selPantryObj.desc)}</div>` : ""}
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          <button type="button" id="btn-cerv-buy-pantry" class="btn btn-gold btn-sm" ${!visiblePantry.length ? "disabled" : ""}>💰 Comprar ${pantryBuyQty}× (${selPantryObj ? hub.fmtPo(Math.round(selPantryObj.costPo * pantryBuyQty * 100) / 100) : "—"})</button>
          <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa</button>
        </div>
      </div>`;

    leftEl.querySelector("#cerv-batch-sel").onchange = (e) => { batchMode = e.target.value; hub.render(prof); };
    leftEl.querySelector("#cerv-mat-sel").onchange = (e) => { maturation = e.target.value; hub.render(prof); };
    leftEl.querySelector("#cerv-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    const chkBr = leftEl.querySelector("#cerv-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selAd = leftEl.querySelector("#cerv-adega-sel");
    if (selAd) selAd.onchange = (e) => { selectedDrinkItemId = e.target.value; };
    const btnDrk = leftEl.querySelector("#btn-cerv-drink");
    if (btnDrk) btnDrk.onclick = () => doConsumeDose(selectedDrinkItemId, prof, cervApi, hub);
    const btnSob = leftEl.querySelector("#btn-cerv-sober");
    if (btnSob) btnSob.onclick = () => doResetSobriety(prof, cervApi, hub);

    const selL = leftEl.querySelector("#cerv-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const btnLf = leftEl.querySelector("#btn-cerv-learn-free");
    if (btnLf) btnLf.onclick = () => doLearnFree(selectedLearnId, prof, cervApi, hub);
    const btnSt = leftEl.querySelector("#btn-cerv-study");
    if (btnSt) btnSt.onclick = () => doStudy(selectedLearnId, prof, cervApi, hub);

    hub.bindSearchKeepFocus(leftEl, "#cerv-pantry-filter", (v) => { pantrySearch = v; }, prof);
    leftEl.querySelector("#cerv-pantry-sel").onchange = (e) => { selectedPantryId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#cerv-pantry-qty").onchange = (e) => { pantryBuyQty = Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1)); hub.render(prof); };
    leftEl.querySelector("#btn-cerv-buy-pantry").onclick = () => doBuyPantry(selectedPantryId, pantryBuyQty, prof, cervApi, hub);

    // ---- PAINEL DIREITO: LISTA DE RECEITAS CONHECIDAS ----
    const filteredKnown = cervApi.filterDrinks({
      query: searchQuery,
      category: catFilter,
      grade: gradeFilter,
      knownOnly: true
    }, prof).filter((d) => !onlyBrewable || cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard }).ok);

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="cerv-search-inp" name="cervSearch" placeholder="🔍 Filtrar bebidas, efeitos ou consequências..." value="${hub.esc(searchQuery)}">
        <select id="cerv-cat-sel" name="cervCategoryFilter">
          <option value="all">Todas Categorias</option>
          ${Object.keys(cervApi.CATEGORIES).map((k) => `<option value="${k}" ${catFilter === k ? "selected" : ""}>${cervApi.CATEGORIES[k].icon} ${cervApi.CATEGORIES[k].label}</option>`).join("")}
        </select>
        <select id="cerv-grade-sel" name="cervGradeFilter">
          <option value="all">Graus I–V</option>
          ${["1", "2", "3", "4", "5"].map((g) => `<option value="${g}" ${gradeFilter === g ? "selected" : ""}>${cervApi.ALCOHOL_GRADES[g].label}</option>`).join("")}
        </select>
        <label class="check-pill" for="cerv-only-brew"><input type="checkbox" id="cerv-only-brew" ${onlyBrewable ? "checked" : ""}><span>Fermentáveis</span></label>
      </div>

      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.48rem; max-height:470px; overflow-y:auto;">
          ${filteredKnown.map((d) => {
            const catMeta = cervApi.CATEGORIES[d.category] || { icon: "🍺", label: d.category };
            const gradeMeta = cervApi.ALCOHOL_GRADES[d.grade] || cervApi.ALCOHOL_GRADES[1];
            const chk = cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard });
            const fruitsTxt = cervApi.formatPantryMapText(d.fruits, mult);
            const commonsTxt = cervApi.formatPantryMapText(d.commons, mult);
            const herbsTxt = cervApi.formatHerbsText(d.herbs, mult);
            const dosesOut = (Number(d.batchDoses) || 4) * mult;
            const unitVal = Math.round(d.pricePo * matObj.priceMult * 100) / 100;
            const effDC = Math.max(8, d.saveDC + matObj.dcMod);
            const condBadges = getConditionBadges(d.conditionsRisk);

            return `
              <div class="feature-card" style="border-left-color:${chk.ok ? "var(--emerald)" : "var(--gold)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${catMeta.icon} ${hub.esc(d.name)} <small class="muted-note">(CD ${d.craftDC} • ${hub.esc(d.craftTimeLabel)})</small></strong>
                  <div class="inline-controls">
                    ${!chk.pantryChk.ok ? `<button type="button" class="btn btn-gold btn-sm" data-cerv-bundle="${hub.esc(d.id)}" title="Comprar frutas e insumos comuns faltantes">🛒 ${hub.fmtPo(chk.pantryChk.missingCostPo)}</button>` : ""}
                    <button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-cerv-brew="${hub.esc(d.id)}" ${!chk.ok ? "disabled" : ""}>🍺 Fermentar (${dosesOut})</button>
                  </div>
                </div>
                <div class="tag-list">
                  <span class="badge ${gradeMeta.badgeClass}">Grau ${d.gradeRoman} • TR CON CD ${effDC}</span>
                  <span class="badge badge-ink">${hub.fmtPo(unitVal)}/dose</span>
                  ${fruitsTxt ? `<span class="tag-chip">${hub.esc(fruitsTxt)}</span>` : ""}
                  ${commonsTxt ? `<span class="tag-chip">${hub.esc(commonsTxt)}</span>` : ""}
                  ${herbsTxt && herbsTxt !== "Nenhum" ? `<span class="tag-chip">🌿 ${hub.esc(herbsTxt)}</span>` : ""}
                  ${condBadges.map((c) => `<span class="badge badge-wax">${hub.esc(c)}</span>`).join("")}
                </div>
                <div style="font-size:0.79rem; margin-top:0.22rem;">
                  <div><strong style="color:var(--emerald);">✨ Efeito (${hub.esc(d.duration)}):</strong> ${hub.esc(d.effect)}</div>
                  <div style="margin-top:0.12rem;"><strong style="color:var(--wax);">⚠️ Consequência:</strong> ${hub.esc(d.consequence)}</div>
                </div>
                ${!chk.ok ? `<div class="muted-note" style="font-size:0.73rem; color:var(--wax); margin-top:0.15rem;">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma receita de bebida conhecida corresponde aos filtros atuais.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#cerv-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#cerv-cat-sel").onchange = (e) => { catFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#cerv-grade-sel").onchange = (e) => { gradeFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#cerv-only-brew").onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-cerv-brew]").forEach((btn) => {
      btn.onclick = () => doBrew(btn.dataset.cervBrew, prof, cervApi, hub);
    });
    rightEl.querySelectorAll("[data-cerv-bundle]").forEach((btn) => {
      btn.onclick = () => doBuyMissing(btn.dataset.cervBundle, prof, cervApi, hub);
    });
  }

  hubUi.registerRenderer("cervejeiro", renderCervejeiroUI);
  hubUi.registerSvgRenderer("cervejeiro", renderCervejeiroSVG);
})(window);
