/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5C: BANCADA 6 — ALQUIMIA (SVG & BLOCOS)
   Arquivo: js/ui/bancadas/alquimia-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/alquimia.js (LIVRO_ALMA_ALQUIMIA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES)
   Recursos:
     - Modo Árvore SVG completa + Modo Blocos & Listas
     - Produção Zero-Spoiler de Elixires de Resistência (13 tipos), Óleos de
       Arma/Têmpera e Poções Arcanas com consumo real de Ramos + Reagentes (PO)
     - Rolador integrado de Mistura de Poções (1d100 — DMG 2024)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let useBrownWildcard = false;
  let advanceTime = true;
  let svgGroupFilter = "all";
  let svgShowLocked = true;

  let searchQuery = "";
  let groupFilter = "all";
  let rarityFilter = "all";
  let onlyBrewable = false;
  let selectedLearnId = "";

  function getAlqApi()  { return global.LIVRO_ALMA_ALQUIMIA || null; }
  function getPocApi()  { return global.LIVRO_ALMA_POCOES || null; }
  function getHerbApi() { return global.LIVRO_ALMA_HERBALISMO || null; }

  function getRarityBadgeClass(rarity) {
    const r = String(rarity || "").toLowerCase();
    if (r === "comum") return "badge-ink";
    if (r === "incomum") return "badge-emerald";
    if (r === "raro") return "badge-steel";
    if (r === "muito raro") return "badge-arcane";
    return "badge-gold";
  }

  function formatHerbs(ing) {
    const herbApi = getHerbApi();
    if (herbApi && typeof herbApi.formatIngredientsText === "function") {
      return herbApi.formatIngredientsText(ing);
    }
    return Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ") || "Livre";
  }

  function handleBrew(potionId, prof, alqApi, hub) {
    const res = alqApi.brewPotion(potionId, prof, { useBrownWildcard, advanceTime });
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

  function handleLearnFree(potionId, prof, alqApi, hub) {
    const res = alqApi.learnPotion(potionId, "Escolha na Bancada de Alquimia", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || potionId;
    hub.playSfx("unlock");
    hub.appendLog(`📖 Aprendeu fórmula alquímica: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`📖 Fórmula <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function handleStudy(potionId, prof, alqApi, hub) {
    const res = alqApi.rollStudyPotion(potionId, prof, { ignoreSample: hub.isGm() });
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

  function handleMiscibility(alqApi, hub) {
    const res = alqApi.rollPotionMiscibility();
    hub.playSfx(res.roll <= 8 ? "jam" : (res.roll >= 91 ? "crit" : "dice"));
    const msg = `⚗️ Mistura de Poções (1d100=${res.roll}): <strong>${hub.esc(res.title)}</strong> — ${hub.esc(res.effect)}`;
    hub.appendLog(msg, res.roll <= 8 ? "log-warn" : "log-hit");
    hub.toast(msg, 5500);
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (ALAMBIQUE ALQUÍMICO — ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function renderAlquimiaSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const alqApi = getAlqApi();
    const pocApi = getPocApi();
    const herbApi = getHerbApi();
    if (!hubData || !alqApi || !pocApi) {
      stageEl.innerHTML = `<div class="muted-note">Motor de Alquimia ou Poções Expandidas não carregado.</div>`;
      return;
    }

    hubData.ensureKnownRecipes("pocoes", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allAlqPotions = alqApi.getAlquimiaPotions();
    const knownSet = new Set(pocApi.getKnownPotionRecipes(prof));
    const allowance = alqApi.getAllowance(prof);
    const bonusInfo = alqApi.getCraftBonus(prof);

    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const visibleBranches = (herbApi && typeof herbApi.getVisibleHerbBranches === "function" ? herbApi.getVisibleHerbBranches(prof) : []) || [];
    const totalHerbs = visibleBranches.reduce((s, b) => s + Math.max(0, parseInt(herbsBag[b.id], 10) || 0), 0);

    const groupsPresent = Array.from(new Set(allAlqPotions.map((x) => x.group)));
    if (svgGroupFilter !== "all" && !groupsPresent.includes(svgGroupFilter)) svgGroupFilter = "all";

    const scopedList = allAlqPotions.filter((it) => svgGroupFilter === "all" || it.group === svgGroupFilter);
    const knownList = scopedList
      .filter((it) => knownSet.has(it.id))
      .sort((a, b) => {
        const ca = alqApi.canCraftPotion(a.id, prof, { useBrownWildcard }).ok ? 1 : 0;
        const cb = alqApi.canCraftPotion(b.id, prof, { useBrownWildcard }).ok ? 1 : 0;
        return (cb - ca) || a.craftDC - b.craftDC || a.name.localeCompare(b.name, "pt-BR");
      });
    const unknownList = svgShowLocked
      ? scopedList.filter((it) => !knownSet.has(it.id)).sort((a, b) => a.craftDC - b.craftDC)
      : [];

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(knownList.length / colsPerRow));
    const rightRows = Math.max(2, Math.ceil(unknownList.length / 2));
    const leftRows = Math.max(2, Math.ceil((visibleBranches.length + 1) / 2));

    const W = 1680;
    const H = Math.max(1180, 470 + centerRows * 102, 430 + Math.max(leftRows, rightRows) * 96);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DA BANCADA DE ALQUIMIA
    addNode({
      id: "alq_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "🧪", badge: `${knownList.length}/${scopedList.length}`,
      shortLabel: "Alquimia",
      title: "Bancada de Alquimia (Elixires, Resistências & Óleos)",
      subtitle: `Teste: ${bonusInfo.attr} +${bonusInfo.bonus} • Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: "Destile os 13 Elixires de Resistência, Óleos de Arma/Têmpera e Poções Arcanas. Fórmulas desconhecidas seguem o Modo Zero-Spoiler até aprendizado, estudo ou Pergaminho QR.",
      details: [
        "20 Natural no preparo dobra o rendimento (2 doses)!",
        "Fórmulas Raras exigem engenharia reversa com 1 amostra física ou Pergaminho QR do Mestre.",
        "Trava Dupla: proficiência + posse física do Kit de Alquimista (Suprimentos de Alquimista)."
      ],
      actionsHtml: `
        <button type="button" class="btn btn-arcane btn-sm" data-svg-alq-misc="1">🎲 Mistura de Poções (1d100)</button>
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa &amp; Moedas</button>`
    });

    // RAMO ESQUERDO: INSUMOS HERBAIS & MISTURA DE POÇÕES (1d100)
    const stockHub = addNode({
      id: "alq_stock_hub",
      x: 405, y: hubY, r: 24, bough: "reagents", status: totalHerbs > 0 ? "reached" : "pending",
      icon: "⚗️", badge: `${totalHerbs}`,
      shortLabel: "Insumos & 1d100",
      title: `Insumos Alquímicos (${totalHerbs} Ramo[s]) & Mistura`,
      subtitle: "Ramos da bolsa + Tabela de Mistura de Poções (DMG 2024)",
      desc: "Acompanhe seus ramos disponíveis para destilação ou role a reação de Mistura de Poções quando um personagem beber duas poções juntas.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-alq-misc="1">🎲 Rolar Mistura (1d100)</button>`
    });
    edges.push({
      fromId: "alq_root", toId: stockHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${stockHub.x} ${stockHub.y}`,
      bough: "reagents", state: totalHerbs > 0 ? "active" : "pending"
    });

    const leftItems = [{ kind: "miscibility" }].concat(visibleBranches.map((b) => ({ kind: "branch", branch: b })));
    leftItems.forEach((entry, idx) => {
      const bx = Math.max(92, 340 - (idx % 2) * 158);
      const by = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 96);

      if (entry.kind === "miscibility") {
        const mn = addNode({
          id: "alq_misc_node",
          x: bx, y: by, r: 17, bough: "reagents", status: "reached",
          icon: "🎲", badge: "1d100",
          shortLabel: "Mistura 1d100",
          title: "Mistura de Poções (DMG 2024)",
          subtitle: "Teste de compatibilidade alquímica",
          desc: "Sempre que alguém beber uma segunda poção enquanto o efeito da primeira ainda está ativo, role 1d100 nesta tabela (1 = Explosão Interna; 91–99 = Sinergia; 100 = Efeito Permanente!).",
          actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-alq-misc="1">🎲 Rolar Mistura (1d100)</button>`
        });
        addEdge(stockHub, mn, "reagents", "active", "organic");
      } else {
        const b = entry.branch;
        const qty = Math.max(0, parseInt(herbsBag[b.id], 10) || 0);
        const bn = addNode({
          id: `alq_br_${b.id}`,
          x: bx, y: by, r: qty > 0 ? 17 : 13, bough: "reagents",
          status: qty > 0 ? "reached" : "future",
          customFill: qty > 0 ? b.color : null,
          icon: String(qty), badge: b.id === "marrom" ? "★" : "",
          shortLabel: hub.trunc(b.name.replace("Ramo ", ""), 14),
          title: b.name,
          subtitle: `Em estoque: ${qty} unidade(s)`,
          desc: "Catalisador vegetal consumido junto aos reagentes alquímicos em PO."
        });
        addEdge(stockHub, bn, "reagents", qty > 0 ? "active" : "future", "organic");
      }
    });

    // TRONCO CENTRAL: FÓRMULAS ALQUÍMICAS CONHECIDAS
    const readyCount = knownList.filter((it) => alqApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok).length;
    const knownHub = addNode({
      id: "alq_known_hub",
      x: 840, y: hubY, r: 25, bough: "known", status: readyCount > 0 ? "reached" : "pending",
      icon: "🧪", badge: `${readyCount}/${knownList.length}`,
      shortLabel: `Conhecidas (${knownList.length})`,
      title: `Fórmulas Alquímicas Conhecidas (${knownList.length})`,
      subtitle: `${readyCount} pronta(s) para preparo agora`,
      desc: knownList.length
        ? "Clique em qualquer fórmula para preparar (consome ramos + reagentes em PO e adiciona a dose à mochila)."
        : "Nenhuma fórmula alquímica aprendida neste filtro ainda — explore o ramo direito (Estudo & Fórmulas 🔒)!"
    });
    edges.push({
      fromId: "alq_root", toId: knownHub.id,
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
        id: `alq_spine_${rIdx}`, x: 840, y: rowY + 34, r: 7, bough: "known",
        status: "reached", icon: "", shortLabel: "", title: `Ramo Alquímico ${rIdx + 1}`, desc: "Fórmulas conhecidas ligadas."
      });
      addEdge(prevAnchor, spine, "known", "active", "vertical");

      rowItems.forEach((it, cIdx) => {
        const px = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const py = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const chk = alqApi.canCraftPotion(it.id, prof, { useBrownWildcard });
        const gm = pocApi.GROUPS[it.group] || { icon: "🧪", label: it.group };
        const ingTxt = formatHerbs(it.ingredients);

        const pn = addNode({
          id: `alq_kn_${it.id}`,
          x: px, y: py, r: chk.ok ? 18 : 15, bough: "known",
          status: chk.ok ? "reached" : "pending",
          statusLabel: chk.ok ? "✓ Pronta p/ Preparar" : "⏳ Faltam Insumos",
          icon: gm.icon,
          badge: `CD${it.craftDC}`,
          shortLabel: hub.trunc(it.name, 14),
          title: `${it.name} [${it.rarity}]`,
          subtitle: `${it.itemType} • CD ${it.craftDC} • ${it.craftTime} • Ref. ${hub.fmtPo(it.valuePo)}`,
          tags: [
            { cls: getRarityBadgeClass(it.rarity), label: it.rarity },
            { cls: "badge-emerald", label: `🌿 ${ingTxt}` },
            ...(Number(it.craftCostPo) > 0 ? [{ cls: "badge-gold", label: `💰 Reagentes: ${hub.fmtPo(it.craftCostPo)}` }] : [])
          ],
          desc: it.effect || "",
          details: !chk.ok ? chk.reasons : ["20 Natural no preparo dobra o rendimento (2 doses)!"],
          actionsHtml: `<button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-svg-alq-brew="${hub.esc(it.id)}" ${!chk.ok ? "disabled" : ""}>🧪 Preparar (CD ${it.craftDC})</button>`
        });
        addEdge(spine, pn, "known", chk.ok ? "active" : "pending", "organic");
      });

      prevAnchor = spine;
    }

    // RAMO DIREITO: FÓRMULAS DESCONHECIDAS (ZERO-SPOILER)
    const unkHub = addNode({
      id: "alq_unk_hub",
      x: 1275, y: hubY, r: 24, bough: "study",
      status: unknownList.length ? "pending" : "reached",
      icon: "📖", badge: `${unknownList.length}`,
      shortLabel: "Fórmulas 🔒",
      title: `Fórmulas Desconhecidas — Zero-Spoiler (${unknownList.length})`,
      subtitle: `Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: "Registre suas escolhas livres (Comuns/Incomuns), estude por 1h ou escaneie um Pergaminho QR do Mestre para revelar o efeito mecânico."
    });
    edges.push({
      fromId: "alq_root", toId: unkHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${unkHub.x} ${unkHub.y}`,
      bough: "study", state: unknownList.length ? "pending" : "active"
    });

    unknownList.forEach((it, idx) => {
      const ux = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const uy = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 96);
      const canFreePick = (!it.requiresFormulaScroll && allowance.remainingFreePicks > 0) || hub.isGm();
      const ingTxt = formatHerbs(it.ingredients);

      const un = addNode({
        id: `alq_un_${it.id}`,
        x: ux, y: uy, r: 15, bough: "study",
        status: canFreePick ? "pending" : "future",
        statusLabel: it.requiresFormulaScroll ? "🔒 Rara (Amostra/QR)" : "🔒 Não Aprendida",
        icon: it.requiresFormulaScroll ? "📜" : "🔒",
        badge: `CD${it.craftDC}`,
        shortLabel: hub.trunc(it.name, 14),
        title: `🔒 ${it.name} [${it.rarity}]`,
        subtitle: `${it.itemType} • CD ${it.craftDC} • ${it.craftTime}`,
        tags: [
          { cls: getRarityBadgeClass(it.rarity), label: it.rarity },
          { cls: "badge-emerald", label: `🌿 ${ingTxt}` },
          ...(Number(it.craftCostPo) > 0 ? [{ cls: "badge-gold", label: `💰 ${hub.fmtPo(it.craftCostPo)}` }] : [])
        ],
        desc: hub.isGm()
          ? `[Visão Mestre] ${it.effect}`
          : `👁️ Zero-Spoiler: ${it.surfaceDesc} (Aprenda ou estude para revelar o efeito completo.)`,
        actionsHtml: `
          ${canFreePick ? `<button type="button" class="btn btn-gold btn-sm" data-svg-alq-learn="${hub.esc(it.id)}">+ Registrar Livre</button>` : ""}
          <button type="button" class="btn btn-arcane btn-sm" data-svg-alq-study="${hub.esc(it.id)}" ${!access.ok ? "disabled" : ""}>${it.requiresFormulaScroll ? `🔬 Analisar Amostra (CD ${it.craftDC})` : `🎲 Estudar (1h • CD ${it.craftDC})`}</button>
          <button type="button" class="btn btn-ink btn-sm" data-bench-nav="qr">📷 Ler QR</button>`
      });
      addEdge(unkHub, un, "study", canFreePick ? "pending" : "future", "organic");
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">GRUPO ALQUÍMICO:</span>
        <button type="button" class="st-hud-btn ${svgGroupFilter === "all" ? "active" : ""}" data-svg-alqgrp="all">Todos (${allAlqPotions.length})</button>
        ${groupsPresent.map((gk) => {
          const gm = pocApi.GROUPS[gk] || { icon: "🧪", label: gk };
          const cnt = allAlqPotions.filter((x) => x.group === gk).length;
          return `<button type="button" class="st-hud-btn ${svgGroupFilter === gk ? "active" : ""}" data-svg-alqgrp="${hub.esc(gk)}">${gm.icon} ${hub.esc(gm.label)} (${cnt})</button>`;
        }).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_alquimia_${prof.id || "hero"}_${svgGroupFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "reagents", label: "Insumos & Mistura", shortLabel: "Insumos",   icon: "⚗️", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: totalHerbs, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "known",    label: "Elixires & Óleos",  shortLabel: "Conhecidas",icon: "🧪", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: knownList.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "study",    label: "Fórmulas 🔒",       shortLabel: "Estudar",   icon: "📖", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: unknownList.length, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Fórmula Zero-Spoiler</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-svg-alq-misc="1">🎲 Mistura 1d100</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-alqlock="1">🔒 Bloqueados</button>
        ${canBrown ? `<button type="button" class="st-hud-btn ${useBrownWildcard ? "active" : ""}" data-svg-alq-brown="1">🌟 Marrom: ${useBrownWildcard ? "ON" : "OFF"}</button>` : ""}`,
      onBindExtraHud: (shellEl) => {
        hub.bindShortcuts(shellEl);
        const bm = shellEl.querySelector("[data-svg-alq-misc]");
        if (bm) bm.onclick = () => handleMiscibility(alqApi, hub);
        shellEl.querySelectorAll("[data-svg-alqgrp]").forEach((b) => {
          b.onclick = () => { svgGroupFilter = b.dataset.svgAlqgrp; hub.playSfx("click"); hub.render(prof); };
        });
        const bl = shellEl.querySelector("[data-svg-alqlock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        const bb = shellEl.querySelector("[data-svg-alq-brown]");
        if (bb) bb.onclick = () => { useBrownWildcard = !useBrownWildcard; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        inspEl.querySelectorAll("[data-svg-alq-misc]").forEach((b) => {
          b.onclick = () => handleMiscibility(alqApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-alq-brew]").forEach((b) => {
          b.onclick = () => handleBrew(b.dataset.svgAlqBrew, prof, alqApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-alq-learn]").forEach((b) => {
          b.onclick = () => handleLearnFree(b.dataset.svgAlqLearn, prof, alqApi, hub);
        });
        inspEl.querySelectorAll("[data-svg-alq-study]").forEach((b) => {
          b.onclick = () => handleStudy(b.dataset.svgAlqStudy, prof, alqApi, hub);
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ALQUIMIA — ELIXIRES, RESISTÊNCIAS & ÓLEOS)
     -------------------------------------------------------------------------- */
  function renderAlquimiaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const alqApi = getAlqApi();
    const pocApi = getPocApi();
    if (rightTitleEl) rightTitleEl.textContent = "🧪 Fórmulas Alquímicas Conhecidas (Elixires, Resistências & Óleos)";
    if (!hubData || !alqApi || !pocApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Alquimia não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("pocoes", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allAlqPotions = alqApi.getAlquimiaPotions();
    const knownSet = new Set(pocApi.getKnownPotionRecipes(prof));
    const allowance = alqApi.getAllowance(prof);
    const bonusInfo = alqApi.getCraftBonus(prof);

    const knownPotions = allAlqPotions.filter((it) => knownSet.has(it.id));
    const unknownPotions = allAlqPotions.filter((it) => !knownSet.has(it.id));
    if (unknownPotions.length && !unknownPotions.some((it) => it.id === selectedLearnId)) {
      selectedLearnId = unknownPotions[0].id;
    }
    const selUnknown = unknownPotions.find((it) => it.id === selectedLearnId) || null;
    const groupsPresent = Array.from(new Set(allAlqPotions.map((x) => x.group)));

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🧪 Alambique Alquímico</span>
        <div class="tag-list">
          <span class="badge badge-arcane">${knownPotions.length}/${allAlqPotions.length} Fórmulas</span>
          <span class="badge badge-steel">Teste: ${bonusInfo.attr} +${bonusInfo.bonus}</span>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <label class="check-pill" for="alq-adv-time"><input type="checkbox" id="alq-adv-time" ${advanceTime ? "checked" : ""}><span>⏳ Relógio</span></label>
        ${canBrown ? `<label class="check-pill" for="alq-brown"><input type="checkbox" id="alq-brown" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa</button>
      </div>

      ${unknownPotions.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Estudar Fórmula (Zero-Spoiler)</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="alq-learn-sel" name="alquimiaLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownPotions.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedLearnId ? "selected" : ""}>${it.requiresFormulaScroll ? "📜 [Rara] " : ""}${hub.esc(it.name)} (${hub.esc(it.rarity)} • CD ${it.craftDC})</option>`).join("")}
          </select>
          ${selUnknown ? `
            <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
              👁️ <em>${hub.esc(selUnknown.surfaceDesc)}</em>${selUnknown.requiresFormulaScroll ? " <strong>(Rara: exige amostra física ou QR do Mestre)</strong>" : ""}
            </div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${selUnknown && ((!selUnknown.requiresFormulaScroll && allowance.remainingFreePicks > 0) || hub.isGm())
              ? `<button type="button" id="btn-alq-learn" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-alq-study" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""}>${selUnknown && selUnknown.requiresFormulaScroll ? "🔬 Analisar Amostra" : "🎲 Estudar (1h)"}</button>
          </div>
        </div>` : `<div class="muted-note" style="margin-bottom:0.5rem;">✨ Você já domina todas as fórmulas alquímicas desta bancada!</div>`}

      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.15rem;">
          <strong>⚗️ Mistura de Poções (DMG 2024)</strong>
          <button type="button" id="btn-alq-misc" class="btn btn-arcane btn-sm">🎲 Rolar 1d100</button>
        </div>
        <div class="muted-note" style="font-size:0.74rem;">Role quando um personagem beber uma segunda poção enquanto outro efeito alquímico ainda estiver ativo.</div>
      </div>`;

    leftEl.querySelector("#alq-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    const chkBr = leftEl.querySelector("#alq-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selUnk = leftEl.querySelector("#alq-learn-sel");
    if (selUnk) selUnk.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const bLearn = leftEl.querySelector("#btn-alq-learn");
    if (bLearn) bLearn.onclick = () => handleLearnFree(selectedLearnId, prof, alqApi, hub);
    const bStudy = leftEl.querySelector("#btn-alq-study");
    if (bStudy) bStudy.onclick = () => handleStudy(selectedLearnId, prof, alqApi, hub);
    const bMisc = leftEl.querySelector("#btn-alq-misc");
    if (bMisc) bMisc.onclick = () => handleMiscibility(alqApi, hub);

    const q = hubData.norm(searchQuery);
    const filteredKnown = knownPotions.filter((it) => {
      if (groupFilter !== "all" && it.group !== groupFilter) return false;
      if (rarityFilter !== "all" && it.rarity !== rarityFilter) return false;
      if (q && !hubData.norm(`${it.name} ${it.itemType} ${it.effect} ${it.rarity}`).includes(q)) return false;
      if (onlyBrewable && !alqApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok) return false;
      return true;
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="alq-search-inp" name="alquimiaSearch" placeholder="🔍 Filtrar elixires, resistências e óleos..." value="${hub.esc(searchQuery)}">
        <select id="alq-group-sel" name="alquimiaGroup">
          <option value="all">Todos Grupos</option>
          ${groupsPresent.map((gk) => {
            const gm = pocApi.GROUPS[gk] || { icon: "🧪", label: gk };
            return `<option value="${hub.esc(gk)}" ${groupFilter === gk ? "selected" : ""}>${gm.icon} ${hub.esc(gm.label)}</option>`;
          }).join("")}
        </select>
        <select id="alq-rar-sel" name="alquimiaRarity">
          <option value="all">Raridades</option>
          ${["Comum", "Incomum", "Raro"].map((r) => `<option value="${r}" ${rarityFilter === r ? "selected" : ""}>${r}</option>`).join("")}
        </select>
        <label class="check-pill" for="alq-only-brew"><input type="checkbox" id="alq-only-brew" ${onlyBrewable ? "checked" : ""}><span>Preparáveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filteredKnown.map((it) => {
            const chk = alqApi.canCraftPotion(it.id, prof, { useBrownWildcard });
            const gm = pocApi.GROUPS[it.group] || { icon: "🧪" };
            const ingTxt = formatHerbs(it.ingredients);
            return `
              <div class="feature-card" style="border-left-color:${chk.ok ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${gm.icon} ${hub.esc(it.name)} <small class="muted-note">(CD ${it.craftDC} • ${hub.esc(it.craftTime)})</small></strong>
                  <button type="button" class="btn btn-sm ${chk.ok ? "btn-emerald" : "btn-ink"}" data-alq-brew="${hub.esc(it.id)}" ${!chk.ok ? "disabled" : ""}>🧪 Preparar</button>
                </div>
                <div class="tag-list">
                  <span class="badge ${getRarityBadgeClass(it.rarity)}">${hub.esc(it.rarity)}</span>
                  <span class="tag-chip">🌿 ${hub.esc(ingTxt)}</span>
                  ${Number(it.craftCostPo) > 0 ? `<span class="badge badge-gold">💰 Reagentes: ${hub.fmtPo(it.craftCostPo)}</span>` : ""}
                  <span class="badge badge-ink">Ref. ${hub.fmtPo(it.valuePo)}</span>
                </div>
                <p style="font-size:0.8rem; margin-top:0.15rem;">${hub.esc(it.effect)}</p>
                ${!chk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `
        <div class="feature-card" style="border-left-color:var(--arcane);">
          <p class="muted-note" style="margin:0;">Nenhuma fórmula alquímica conhecida neste filtro (<strong>Modo Zero-Spoiler</strong>). Registre suas escolhas livres à esquerda, estude novas fórmulas ou escaneie um Pergaminho QR do Mestre.</p>
        </div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#alq-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#alq-group-sel").onchange = (e) => { groupFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#alq-rar-sel").onchange = (e) => { rarityFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#alq-only-brew").onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-alq-brew]").forEach((btn) => {
      btn.onclick = () => handleBrew(btn.dataset.alqBrew, prof, alqApi, hub);
    });
  }

  hubUi.registerRenderer("alquimia", renderAlquimiaUI);
  hubUi.registerSvgRenderer("alquimia", renderAlquimiaSVG);
})(window);
