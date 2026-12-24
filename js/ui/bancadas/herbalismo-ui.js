/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 2: HERBALISMO (ÁRVORE SVG COMPLETA & BLOCOS)
   Arquivo: js/ui/bancadas/herbalismo-ui.js
   Destaques v4.4:
     - Exibe 100% das receitas de Herbalismo em copa expansível de 4 colunas
       (sem cortes) com barra de filtro por escopo/categoria
     - Mostra itens bloqueados (🔒) como na Jornada: Ramo Marrom (Curandeiro
       Nv.10+), receitas sem ramos, receitas desconhecidas para estudo e
       receitas exclusivas de classe/nível ainda não desbloqueadas
     - Modo Blocos & Listas preservado integralmente
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let useBrownWildcard = false;
  let onlyBrewable = false;
  let searchQuery = "";
  let selectedLearnId = "";
  let svgScopeFilter = "all";
  let svgShowLocked = true;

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

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (100% DAS RECEITAS + BLOQUEADOS 🔒)
     -------------------------------------------------------------------------- */
  function renderHerbalismoSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !herbApi) { stageEl.innerHTML = `<div class="muted-note">Motor de Herbalismo não carregado.</div>`; return; }

    hubData.ensureKnownRecipes("herbalismo", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;
    const isCur = hubData.isCurandeiro(prof);
    const hasColhedor = hub.hasFeat(prof, "colhedor_de_ramos");

    const visibleBranches = herbApi.getVisibleHerbBranches(prof) || [];
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const eligibleRecipes = herbApi.getEligibleHerbRecipes(prof) || [];
    const eligibleIds = new Set(eligibleRecipes.map((r) => r.id));

    const allCatalogRecipes = Array.isArray(herbApi.LIST)
      ? herbApi.LIST
      : (Array.isArray(herbApi.RECIPES)
        ? herbApi.RECIPES
        : (Array.isArray(herbApi.RECIPES_DB) ? herbApi.RECIPES_DB : eligibleRecipes));

    const knownIds = new Set(hubData.getKnownRecipes("herbalismo", prof));
    const allowance = hubData.getRecipeAllowance("herbalismo", prof);

    const knownRecipes = eligibleRecipes.filter((r) => knownIds.has(r.id));
    const unknownEligible = eligibleRecipes.filter((r) => !knownIds.has(r.id));
    const ineligibleRecipes = allCatalogRecipes.filter((r) => r && !eligibleIds.has(r.id));

    const totalHerbs = visibleBranches.reduce((s, b) => s + Math.max(0, parseInt(herbsBag[b.id], 10) || 0), 0);

    // Escopos disponíveis para filtro rápido
    const allScopes = Array.from(new Set(allCatalogRecipes.map((r) => r && r.scope).filter(Boolean)));
    if (svgScopeFilter !== "all" && !allScopes.includes(svgScopeFilter)) svgScopeFilter = "all";

    const filteredKnown = knownRecipes
      .filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter)
      .sort((a, b) => {
        const sa = hubData.checkHerbStockForRecipe(herbsBag, a.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
        const sb = hubData.checkHerbStockForRecipe(herbsBag, b.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
        return (sb - sa) || String(a.name || "").localeCompare(String(b.name || ""), "pt-BR");
      });

    const filteredIneligible = svgShowLocked
      ? ineligibleRecipes.filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter)
      : [];
    const filteredUnknown = unknownEligible.filter((r) => svgScopeFilter === "all" || r.scope === svgScopeFilter);

    const centerItems = filteredKnown.map((r) => ({ kind: "known", recipe: r }))
      .concat(filteredIneligible.map((r) => ({ kind: "ineligible", recipe: r })));

    const hasBrownInVisible = visibleBranches.some((b) => b.id === "marrom");
    const leftCountNodes = visibleBranches.length + (!hasBrownInVisible && svgShowLocked ? 1 : 0);
    const rightCountNodes = filteredUnknown.length + ((isCur || hub.isGm() || svgShowLocked) ? 2 : 0);

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(centerItems.length / colsPerRow));
    const sideRows = Math.max(Math.ceil(leftCountNodes / 2), Math.ceil(rightCountNodes / 2));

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
      title: "Bancada de Herbalismo & Forrageio",
      subtitle: `${knownRecipes.length}/${eligibleRecipes.length} Receitas Conhecidas • ${totalHerbs} Ramo(s) na bolsa`,
      desc: "Explore os ramos para colher ervas (1d20), preparar receitas conhecidas, estudar fórmulas novas ou inspecionar receitas bloqueadas (🔒).",
      details: [
        hasColhedor ? "🌱 Talento Colhedor de Ramos ativo: +1 Ramo extra por forrageio." : "Dica: o talento Colhedor de Ramos concede +1 Ramo extra ao forragear.",
        canBrown ? "🌟 Ramo Marrom Coringa desbloqueado (substitui qualquer cor)." : "🔒 Ramo Marrom Coringa desbloqueia em Curandeiro Nv. 10+."
      ],
      actionsHtml: `
        <button type="button" class="btn btn-emerald btn-sm" data-svg-forage="1" ${!access.ok ? "disabled" : ""}>🎲 Forragear Ramos (1d20)</button>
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
    if (!hasBrownInVisible && svgShowLocked) {
      leftBranchItems.push({ kind: "locked_brown" });
    }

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
            : "Ingrediente base para receitas de Herbalismo, Venenos, Cozinha Monstruosa e Xamã.",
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

    // ---- TRONCO CENTRAL: 100% DAS RECEITAS CONHECIDAS + RECEITAS BLOQUEADAS DE CLASSE/NÍVEL ----
    const brewableCount = filteredKnown.filter((r) => hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard }).ok).length;

    const recHub = addNode({
      id: "herb_rec_hub",
      x: 840, y: hubY, r: 25, bough: "recipes", status: brewableCount > 0 ? "reached" : "pending",
      icon: "🧪", badge: `${brewableCount}/${filteredKnown.length}`,
      shortLabel: `Receitas (${filteredKnown.length})`,
      title: `Receitas de Herbalismo (${filteredKnown.length} conhecidas • ${filteredIneligible.length} bloqueadas)`,
      subtitle: `${brewableCount} pronta(s) para preparar agora`,
      desc: "Nós iluminados estão prontos para preparo imediato; nós com cadeado (🔒) indicam falta de ramos, trava dupla ou requisito de classe/nível."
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
        title: `Ramo de Receitas ${rIdx + 1}`,
        subtitle: `${rowItems.length} receita(s) neste galho`,
        desc: "Clique em qualquer receita ligada a este galho."
      });
      addEdge(prevAnchor, spineNode, "recipes", "active", "vertical");

      rowItems.forEach((entry, cIdx) => {
        const r = entry.recipe;
        const rx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const ry = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);

        if (entry.kind === "known") {
          const sc = hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard });
          const canBrew = access.ok && sc.ok;
          const rn = addNode({
            id: `hrec_${r.id}`,
            x: rx, y: ry, r: canBrew ? 17 : 14, bough: "recipes",
            status: canBrew ? "reached" : (sc.ok ? "pending" : "future"),
            statusLabel: canBrew ? "✓ Pronta p/ Preparar" : (sc.ok ? "🔒 Trava Dupla" : "🔒 Faltam Ramos"),
            icon: canBrew ? "🧪" : "🔒",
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
          const reqTxt = r.minCurandeiroLvl
            ? `Exige Curandeiro Nível ${r.minCurandeiroLvl}+`
            : (r.doctorate ? `Exclusiva do Doutorado: ${r.doctorate}` : (r.scope ? `Restrita a: ${r.scope}` : "Requisito de classe/nível não atingido"));
          const ln = addNode({
            id: `hlock_${r.id}`,
            x: rx, y: ry, r: 13, bough: "recipes",
            status: "future",
            statusLabel: "🔒 Bloqueada (Classe/Nível)",
            icon: "🔒", badge: r.minCurandeiroLvl ? `Nv.${r.minCurandeiroLvl}` : "🔒",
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

    // ---- RAMO DIREITO: ESTUDO (DESCONHECIDAS) & TABELAS DO CURANDEIRO ----
    const studyHub = addNode({
      id: "herb_study_hub",
      x: 1275, y: hubY, r: 24, bough: "study",
      status: filteredUnknown.length ? "pending" : "reached",
      icon: "📖", badge: `${filteredUnknown.length}`,
      shortLabel: "Estudo & Medicina",
      title: `Estudo & Medicina (${filteredUnknown.length} receita[s] p/ aprender)`,
      subtitle: `Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: filteredUnknown.length
        ? "Clique em qualquer receita desconhecida acima para registrar (escolha livre) ou estudar (1h • Teste CD)."
        : "Todas as receitas elegíveis já são conhecidas! Consulte as tabelas médicas conectadas."
    });
    edges.push({
      fromId: "herb_root",
      toId: studyHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${studyHub.x} ${studyHub.y}`,
      bough: "study",
      state: filteredUnknown.length ? "pending" : "active"
    });

    const rightEntries = filteredUnknown.map((r) => ({ kind: "unknown", recipe: r }));
    if (isCur || hub.isGm() || svgShowLocked) {
      rightEntries.push({ kind: "table_blood", unlocked: isCur || hub.isGm() });
      rightEntries.push({ kind: "table_drmorte", unlocked: isCur || hub.isGm() });
    }

    rightEntries.forEach((entry, idx) => {
      const sx = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const sy = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 96);

      if (entry.kind === "unknown") {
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
          desc: r.effect || "",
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

    const subBarHtml = allScopes.length > 1 ? `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">ESCOPO:</span>
        <button type="button" class="st-hud-btn ${svgScopeFilter === "all" ? "active" : ""}" data-svg-hscope="all">Todas (${allCatalogRecipes.length})</button>
        ${allScopes.map((sc) => {
          const cnt = allCatalogRecipes.filter((r) => r && r.scope === sc).length;
          return `<button type="button" class="st-hud-btn ${svgScopeFilter === sc ? "active" : ""}" data-svg-hscope="${hub.esc(sc)}">${hub.esc(sc)} (${cnt})</button>`;
        }).join("")}
      </div>` : "";

    svgEngine.mount(stageEl, {
      treeId: `bancada_herb_${prof.id || "hero"}_${svgScopeFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "herbs",   label: "Bolsa de Ramos",    shortLabel: "Ramos",    icon: "🌱", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: totalHerbs, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "recipes", label: "Receitas Herbais",  shortLabel: "Receitas", icon: "🧪", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: filteredKnown.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "study",   label: "Estudo & Medicina", shortLabel: "Estudar",  icon: "📖", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: filteredUnknown.length, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueada / Sem Ramos</span>`,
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
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ORIGINAL PRESERVADO)
     -------------------------------------------------------------------------- */
  function renderHerbalismoUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "🌿 Receitas de Herbalismo Conhecidas";
    if (!hubData || !herbApi) { leftEl.innerHTML = `<div class="muted-note">Motor de Herbalismo não carregado.</div>`; rightEl.innerHTML = ""; return; }

    hubData.ensureKnownRecipes("herbalismo", prof);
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

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🌿 Bolsa de Ramos &amp; Forrageio</span>
        <div class="tag-list">
          <span class="badge badge-emerald">${knownRecipes.length}/${eligibleRecipes.length} Receitas</span>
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
        ${canBrown ? `<label class="check-pill" for="chk-herb-brown"><input type="checkbox" id="chk-herb-brown" name="herbalUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
      </div>

      ${!allowance.allKnownByClass && unknownRecipes.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Estudar Nova Receita</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="sel-herb-learn" name="herbalLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownRecipes.map((r) => `<option value="${hub.esc(r.id)}" ${r.id === selectedLearnId ? "selected" : ""}>${hub.esc(r.name)} (CD ${r.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-herb-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-herb-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h)</button>
          </div>
        </div>` : (isCur ? `<div class="muted-note" style="margin-bottom:0.5rem;">🩺 Como <strong>Curandeiro</strong>, você conhece todas as receitas elegíveis!</div>` : "")}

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

    const q = hubData.norm(searchQuery);
    const filteredKnown = knownRecipes.filter((r) => {
      if (q && !hubData.norm(`${r.name} ${r.effect} ${r.scope}`).includes(q)) return false;
      if (onlyBrewable && !hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard }).ok) return false;
      return true;
    });

    rightEl.innerHTML = `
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
