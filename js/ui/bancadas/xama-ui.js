/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5C: BANCADA 9 — XAMÃ (SVG & BLOCOS)
   Arquivo: js/ui/bancadas/xama-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/xama.js (LIVRO_ALMA_XAMA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
   Recursos:
     - 30 Conjurações Herbáceas (Nv. 1–11) com filtro por nível e consumo real
       de Ramos Herbais (+ suporte ao Ramo Marrom Coringa se elegível)
     - Todos os 22 Arcanos Maiores do Tarô (Apostador Sombrio) em SVG e Blocos
     - 6 Possessões dos Orixás (1d6 • 1d4 horas) com registro na Central 5.5e
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let svgLevelFilter = "all"; // "all" | "1" | "3" | "5" | "7" | "9+"
  let svgShowLocked = true;
  let useBrownWildcard = false;

  let searchQuery = "";
  let blockLevelFilter = "all";
  let onlyReady = false;
  let showLockedBlock = true;

  function getXamaApi() {
    return global.LIVRO_ALMA_XAMA || global.LIVRO_ALMA_ARTIFICE_XAMA || null;
  }

  function getHerbApi() {
    return global.LIVRO_ALMA_HERBALISMO || null;
  }

  function formatHerbs(ing) {
    const herbApi = getHerbApi();
    if (herbApi && typeof herbApi.formatIngredientsText === "function") {
      return herbApi.formatIngredientsText(ing);
    }
    return Object.keys(ing || {}).map((k) => {
      if (k === "diff3") return "3× Cores diferentes";
      if (k === "diff4") return "4× Cores diferentes";
      return `${ing[k]}× ${k[0].toUpperCase()}${k.slice(1)}`;
    }).join(" + ") || "Livre";
  }

  function matchesLevelFilter(minLvl, filterVal) {
    if (!filterVal || filterVal === "all") return true;
    const lvl = Number(minLvl) || 1;
    if (filterVal === "9+") return lvl >= 9;
    return String(lvl) === String(filterVal);
  }

  function doDrawTarot(xamaApi, hub) {
    const card = xamaApi.rollTarotCard();
    hub.playSfx("dice");
    const msg = `🃏 Tarô (#${card.n}): <strong>${hub.esc(card.name)}</strong> — ${hub.esc(card.meaning)}`;
    hub.appendLog(msg, "log-hit");
    hub.toast(msg, 5500);
  }

  function doRollOrixa(xamaApi, hub) {
    const r = xamaApi.rollOrixaPossession();
    hub.playSfx("unlock");
    const msg = `✨ Possessão dos Orixás (1d6=${r.d6} • ${r.hours}h): <strong>${hub.esc(r.name)}</strong> — ${hub.esc(r.effect)}`;
    hub.appendLog(msg, "log-hit");
    hub.toast(msg, 5500);
  }

  function doPrepareCast(castId, prof, xamaApi, hub) {
    const res = xamaApi.prepareShamanHerbCast(castId, prof, { useBrownWildcard });
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("herb");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (22 ARCANOS + 30 CONJURAÇÕES + 6 ORIXÁS)
     -------------------------------------------------------------------------- */
  function renderXamaSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const xamaApi = getXamaApi();
    const herbApi = getHerbApi();
    if (!hubData || !xamaApi) {
      stageEl.innerHTML = `<div class="muted-note">Motor do Xamã não carregado.</div>`;
      return;
    }

    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allCasts = Array.isArray(xamaApi.SHAMAN_HERB_CASTS) ? xamaApi.SHAMAN_HERB_CASTS : [];
    const eligibleIds = new Set((xamaApi.getEligibleShamanCasts(prof) || []).map((c) => c.id));
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const visibleBranches = (herbApi && typeof herbApi.getVisibleHerbBranches === "function" ? herbApi.getVisibleHerbBranches(prof) : []) || [];
    const totalHerbs = visibleBranches.reduce((s, b) => s + Math.max(0, parseInt(herbsBag[b.id], 10) || 0), 0);

    const castsToShow = allCasts.filter((c) => {
      if (!matchesLevelFilter(c.minLvl, svgLevelFilter)) return false;
      if (!eligibleIds.has(c.id) && !svgShowLocked) return false;
      return true;
    }).sort((a, b) => {
      const ea = eligibleIds.has(a.id) ? 1 : 0;
      const eb = eligibleIds.has(b.id) ? 1 : 0;
      if (eb !== ea) return eb - ea;
      const sa = hubData.checkHerbStockForRecipe(herbsBag, a.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
      const sb = hubData.checkHerbStockForRecipe(herbsBag, b.ingredients, prof, { useBrownWildcard }).ok ? 1 : 0;
      return (sb - sa) || (a.minLvl - b.minLvl) || a.name.localeCompare(b.name, "pt-BR");
    });

    const tarotCards = Array.isArray(xamaApi.TAROT_CARDS) ? xamaApi.TAROT_CARDS : [];
    const orixas = Array.isArray(xamaApi.ORIXA_POSSESSIONS) ? xamaApi.ORIXA_POSSESSIONS : [];

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(castsToShow.length / colsPerRow));
    const leftRows = Math.max(2, Math.ceil(tarotCards.length / 2));
    const rightRows = Math.max(2, Math.ceil(orixas.length / 2));

    const W = 1680;
    const H = Math.max(1220, 470 + centerRows * 102, 440 + Math.max(leftRows, rightRows) * 84);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DO TOTEM XAMÃ
    addNode({
      id: "xama_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "🍃", badge: `Nv.${xamaLvl}`,
      shortLabel: "Totem Xamã",
      title: `Bancada do Xamã (Nível ${xamaLvl})`,
      subtitle: `${eligibleIds.size}/${allCasts.length} Conjurações Herbáceas liberadas • ${totalHerbs} Ramo(s) na bolsa`,
      desc: "Prepare Conjurações Herbáceas no tronco central (níveis futuros aparecem bloqueados 🔒), consulte e puxe os 22 Arcanos do Tarô à esquerda ou invoque os 6 Orixás à direita.",
      details: [
        "Trava Dupla: classe Xamã Nv. 2+ e posse física do Kit de Herbalismo no Inventário.",
        "Cada Conjuração Herbácea preparada vira 1 item consumível no Cinto (1× sem gastar espaço de magia)."
      ],
      actionsHtml: `
        <button type="button" class="btn btn-arcane btn-sm" data-svg-tarot="1">🃏 Puxar Tarô (1d22)</button>
        <button type="button" class="btn btn-gold btn-sm" data-svg-orixa="1">✨ Rolar Orixá (1d6)</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa de Ramos</button>`
    });

    // ---- RAMO ESQUERDO: TODOS OS 22 ARCANOS MAIORES DO TARÔ ----
    const tarHub = addNode({
      id: "xama_tarot_hub",
      x: 405, y: hubY, r: 24, bough: "tarot", status: "reached",
      icon: "🃏", badge: `${tarotCards.length}`,
      shortLabel: `Tarô (${tarotCards.length})`,
      title: "Tarô dos 22 Arcanos Maiores (Apostador Sombrio)",
      subtitle: "Sorteio CSPRNG com presságio gravado na Central de Rolagens",
      desc: "Clique em qualquer Arcano Maior para consultar seu significado ou puxe uma carta aleatória para orientar a cena em mesa.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-tarot="1">🎲 Puxar Carta do Tarô</button>`
    });
    edges.push({
      fromId: "xama_root", toId: tarHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${tarHub.x} ${tarHub.y}`,
      bough: "tarot", state: "active"
    });

    tarotCards.forEach((card, idx) => {
      const tx = Math.max(92, 345 - (idx % 2) * 165);
      const ty = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 82);
      const tn = addNode({
        id: `xtar_${card.n}`,
        x: tx, y: ty, r: 14, bough: "tarot", status: "reached",
        icon: String(card.n), badge: `#${card.n}`,
        shortLabel: hub.trunc(card.name, 14),
        title: `Arcano #${card.n} — ${card.name}`,
        subtitle: "Tarô dos 22 Arcanos Maiores (Xamã)",
        desc: card.meaning || "",
        actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-tarot="1">🎲 Puxar Carta Aleatória</button>`
      });
      addEdge(tarHub, tn, "tarot", "active", "organic");
    });

    // ---- TRONCO CENTRAL: 30 CONJURAÇÕES HERBÁCEAS ----
    const readyCount = castsToShow.filter((c) => eligibleIds.has(c.id) && access.ok && hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard }).ok).length;
    const castHub = addNode({
      id: "xama_cast_hub",
      x: 840, y: hubY, r: 25, bough: "casts", status: eligibleIds.size ? "reached" : "future",
      icon: "🍃", badge: `${readyCount}/${eligibleIds.size}`,
      shortLabel: `Conjurações (${castsToShow.length})`,
      title: `Conjurações Herbáceas (${eligibleIds.size}/${allCasts.length} liberadas • ${readyCount} pronta[s])`,
      subtitle: "Consome Ramos reais da bolsa",
      desc: "Conjurações prontas brilham em verde; conjurações acima do seu nível de Xamã aparecem bloqueadas (🔒)."
    });
    edges.push({
      fromId: "xama_root", toId: castHub.id,
      d: `M 840 ${H - 18} L 840 ${castHub.y}`,
      bough: "casts", state: eligibleIds.size ? "active" : "future"
    });

    const colXs = [590, 755, 925, 1090];
    let prevAnchor = castHub;

    for (let rIdx = 0; rIdx < centerRows; rIdx++) {
      const rowItems = castsToShow.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 102);

      const spine = addNode({
        id: `xspine_${rIdx}`, x: 840, y: rowY + 34, r: 7, bough: "casts",
        status: eligibleIds.size ? "reached" : "future",
        icon: "", shortLabel: "", title: `Ramo Herbáceo ${rIdx + 1}`, desc: "Conjurações ligadas neste galho."
      });
      addEdge(prevAnchor, spine, "casts", eligibleIds.size ? "active" : "future", "vertical");

      rowItems.forEach((c, cIdx) => {
        const cx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const cy = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const isElig = eligibleIds.has(c.id);
        const stock = hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard });
        const canPrep = isElig && access.ok && stock.ok;

        const cn = addNode({
          id: `xcast_${c.id}`,
          x: cx, y: cy, r: canPrep ? 17 : 14, bough: "casts",
          status: !isElig ? "future" : (canPrep ? "reached" : "pending"),
          statusLabel: !isElig ? `🔒 Xamã Nv.${c.minLvl}+` : (canPrep ? "✓ Pronta p/ Preparar" : (stock.ok ? "🔒 Trava Dupla" : "⏳ Faltam Ramos")),
          icon: !isElig ? "🔒" : (canPrep ? "🍃" : "○"),
          badge: `Nv.${c.minLvl}`,
          shortLabel: hub.trunc(c.name, 14),
          title: c.name,
          subtitle: `Xamã Nv. ${c.minLvl}+ • 🌿 ${formatHerbs(c.ingredients)}`,
          tags: [
            { cls: isElig ? "badge-emerald" : "badge-ink", label: `Xamã Nv.${c.minLvl}+` },
            { cls: stock.ok ? "badge-emerald" : "badge-wax", label: `🌿 ${formatHerbs(c.ingredients)}` }
          ],
          desc: isElig
            ? (stock.ok ? "Pronta para preparar consumindo os ramos indicados — gera 1 uso no Cinto sem gastar Espaço de Magia." : `Faltam Ramos: ${stock.missing.join(", ")}`)
            : `Bloqueada — Desbloqueia ao atingir Xamã Nível ${c.minLvl}.`,
          actionsHtml: isElig
            ? `<button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-svg-xprep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>🍃 Preparar Conjuração</button>`
            : ""
        });
        addEdge(spine, cn, "casts", canPrep ? "active" : (isElig ? "pending" : "future"), "organic");
      });

      prevAnchor = spine;
    }

    // ---- RAMO DIREITO: POSSESSÃO DOS 6 ORIXÁS (1d6) ----
    const oriHub = addNode({
      id: "xama_ori_hub",
      x: 1275, y: hubY, r: 24, bough: "orixas", status: "reached",
      icon: "✨", badge: "1d6",
      shortLabel: "6 Orixás",
      title: "Possessão dos Orixás (1d6 • 1d4 horas)",
      subtitle: "Rito espiritual do Xamã",
      desc: "Role 1d6 para determinar qual Orixá se manifesta por 1d4 horas.",
      actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-svg-orixa="1">🎲 Rolar Orixá (1d6)</button>`
    });
    edges.push({
      fromId: "xama_root", toId: oriHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${oriHub.x} ${oriHub.y}`,
      bough: "orixas", state: "active"
    });

    orixas.forEach((o, idx) => {
      const ox = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const oy = Math.max(130, hubY - 125 - Math.floor(idx / 2) * 115);
      const on = addNode({
        id: `xori_${o.d6}`,
        x: ox, y: oy, r: 16, bough: "orixas", status: "reached",
        icon: String(o.d6), badge: `d6:${o.d6}`,
        shortLabel: hub.trunc(o.name, 14),
        title: `${o.d6}. ${o.name}`,
        subtitle: "Possessão dos Orixás (1d4 horas)",
        desc: o.effect || "",
        actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-svg-orixa="1">🎲 Rolar Orixá (1d6)</button>`
      });
      addEdge(oriHub, on, "orixas", "active", "organic");
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">CONJURAÇÕES (${allCasts.length}):</span>
        ${["all", "1", "3", "5", "7", "9+"].map((lv) => `
          <button type="button" class="st-hud-btn ${svgLevelFilter === lv ? "active" : ""}" data-svg-xlvl="${lv}">${lv === "all" ? `Todas (${allCasts.length})` : `Nv. ${lv}`}</button>`).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_xama_${prof.id || "hero"}_${svgLevelFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "tarot",  label: "Tarô (22)",      shortLabel: "Tarô",      icon: "🃏", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: tarotCards.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "casts",  label: "30 Conjurações", shortLabel: "Herbáceas", icon: "🍃", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: eligibleIds.size, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "orixas", label: "6 Orixás",       shortLabel: "Orixás",    icon: "✨", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: orixas.length, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado por Nível</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-svg-tarot="1">🃏 Tarô (1d22)</button>
        <button type="button" class="st-hud-btn" data-svg-orixa="1">✨ Orixá (1d6)</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-xlock="1">🔒 Bloqueados</button>
        ${canBrown ? `<button type="button" class="st-hud-btn ${useBrownWildcard ? "active" : ""}" data-svg-xbrown="1">🌟 Marrom: ${useBrownWildcard ? "ON" : "OFF"}</button>` : ""}`,
      onBindExtraHud: (shellEl) => {
        hub.bindShortcuts(shellEl);
        const bt = shellEl.querySelector("[data-svg-tarot]");
        if (bt) bt.onclick = () => doDrawTarot(xamaApi, hub);
        const bo = shellEl.querySelector("[data-svg-orixa]");
        if (bo) bo.onclick = () => doRollOrixa(xamaApi, hub);
        const bl = shellEl.querySelector("[data-svg-xlock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        const bb = shellEl.querySelector("[data-svg-xbrown]");
        if (bb) bb.onclick = () => { useBrownWildcard = !useBrownWildcard; hub.playSfx("click"); hub.render(prof); };
        shellEl.querySelectorAll("[data-svg-xlvl]").forEach((b) => {
          b.onclick = () => { svgLevelFilter = b.dataset.svgXlvl; hub.playSfx("click"); hub.render(prof); };
        });
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        inspEl.querySelectorAll("[data-svg-tarot]").forEach((b) => { b.onclick = () => doDrawTarot(xamaApi, hub); });
        inspEl.querySelectorAll("[data-svg-orixa]").forEach((b) => { b.onclick = () => doRollOrixa(xamaApi, hub); });
        inspEl.querySelectorAll("[data-svg-xprep]").forEach((b) => { b.onclick = () => doPrepareCast(b.dataset.svgXprep, prof, xamaApi, hub); });
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (XAMÃ — RITOS, TARÔ, ORIXÁS & 30 CONJURAÇÕES)
     -------------------------------------------------------------------------- */
  function renderXamaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const xamaApi = getXamaApi();
    const herbApi = getHerbApi();

    if (rightTitleEl) rightTitleEl.textContent = "🍃 Conjurações Herbáceas do Xamã (30)";
    if (!hubData || !xamaApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor do Xamã não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allCasts = Array.isArray(xamaApi.SHAMAN_HERB_CASTS) ? xamaApi.SHAMAN_HERB_CASTS : [];
    const eligibleIds = new Set((xamaApi.getEligibleShamanCasts(prof) || []).map((c) => c.id));
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const visibleBranches = (herbApi && typeof herbApi.getVisibleHerbBranches === "function" ? herbApi.getVisibleHerbBranches(prof) : []) || [];

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🍃 Totem &amp; Ritos do Xamã</span>
        <div class="tag-list">
          <span class="badge badge-emerald">Xamã Nv.${xamaLvl}</span>
          <span class="badge badge-ink">${eligibleIds.size}/${allCasts.length} Liberadas</span>
        </div>
      </div>

      ${visibleBranches.length ? `
        <div class="tag-list" style="margin-bottom:0.45rem;">
          ${visibleBranches.map((b) => `
            <span class="tag-chip">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${b.color};border:1px solid #222;"></span>
              ${hub.esc(b.name.replace("Ramo ", ""))}: <strong>${Math.max(0, parseInt(herbsBag[b.id], 10) || 0)}</strong>
            </span>`).join("")}
        </div>` : ""}

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa de Ramos</button>
        ${canBrown ? `<label class="check-pill" for="xama-brown-chk"><input type="checkbox" id="xama-brown-chk" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🃏 Tarô dos 22 Arcanos Maiores</strong>
          <button type="button" id="btn-xama-tarot" class="btn btn-arcane btn-sm">🎲 Puxar (1d22)</button>
        </div>
        <details style="margin-top:0.25rem;">
          <summary style="cursor:pointer; font-size:0.76rem; font-weight:600;">Consultar os 22 Arcanos</summary>
          <div style="margin-top:0.35rem; font-size:0.74rem; max-height:190px; overflow-y:auto;">
            ${(xamaApi.TAROT_CARDS || []).map((c) => `<div><strong>${c.n}. ${hub.esc(c.name)}:</strong> ${hub.esc(c.meaning)}</div>`).join("")}
          </div>
        </details>
      </div>

      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>✨ Possessão dos Orixás (1d6 • 1d4h)</strong>
          <button type="button" id="btn-xama-orixa" class="btn btn-gold btn-sm">🎲 Rolar</button>
        </div>
        <div style="font-size:0.75rem;">
          ${(xamaApi.ORIXA_POSSESSIONS || []).map((o) => `<div><strong>${o.d6}. ${hub.esc(o.name)}:</strong> ${hub.esc(o.effect)}</div>`).join("")}
        </div>
      </div>`;

    const chkBr = leftEl.querySelector("#xama-brown-chk");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    leftEl.querySelector("#btn-xama-tarot").onclick = () => doDrawTarot(xamaApi, hub);
    leftEl.querySelector("#btn-xama-orixa").onclick = () => doRollOrixa(xamaApi, hub);

    const q = hubData.norm(searchQuery);
    const listSource = showLockedBlock ? allCasts : allCasts.filter((c) => eligibleIds.has(c.id));
    const filtered = listSource.filter((c) => {
      if (!matchesLevelFilter(c.minLvl, blockLevelFilter)) return false;
      if (q && !hubData.norm(c.name).includes(q)) return false;
      if (onlyReady) {
        if (!eligibleIds.has(c.id)) return false;
        if (!hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard }).ok) return false;
      }
      return true;
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="xama-search-inp" name="xamaHerbSearch" placeholder="🔍 Filtrar conjurações..." value="${hub.esc(searchQuery)}">
        <select id="xama-lvl-sel" name="xamaLevelFilter">
          <option value="all">Todos Níveis</option>
          ${["1", "3", "5", "7", "9+"].map((lv) => `<option value="${lv}" ${blockLevelFilter === lv ? "selected" : ""}>Xamã Nv. ${lv}</option>`).join("")}
        </select>
        <label class="check-pill" for="xama-only-prep"><input type="checkbox" id="xama-only-prep" ${onlyReady ? "checked" : ""}><span>Ramos OK</span></label>
        <label class="check-pill" for="xama-show-locked"><input type="checkbox" id="xama-show-locked" ${showLockedBlock ? "checked" : ""}><span>🔒 Futuras</span></label>
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((c) => {
            const isElig = eligibleIds.has(c.id);
            const stock = hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard });
            const canPrep = isElig && access.ok && stock.ok;
            return `
              <div class="feature-card" style="border-left-color:${!isElig ? "var(--border-strong)" : (stock.ok ? "var(--emerald)" : "var(--gold)")}; opacity:${isElig ? "1" : "0.75"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${isElig ? "🍃" : "🔒"} ${hub.esc(c.name)} <small class="muted-note">(Xamã Nv.${c.minLvl}+)</small></strong>
                  <button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-xama-prep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>${isElig ? "🍃 Preparar" : `🔒 Nv.${c.minLvl}`}</button>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">🌿 ${hub.esc(formatHerbs(c.ingredients))}</span>
                </div>
                ${isElig && !stock.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-top:0.15rem;">Faltam: ${hub.esc(stock.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma Conjuração disponível neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#xama-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#xama-lvl-sel").onchange = (e) => { blockLevelFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#xama-only-prep").onchange = (e) => { onlyReady = e.target.checked; hub.render(prof); };
    rightEl.querySelector("#xama-show-locked").onchange = (e) => { showLockedBlock = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-xama-prep]").forEach((btn) => {
      btn.onclick = () => doPrepareCast(btn.dataset.xamaPrep, prof, xamaApi, hub);
    });
  }

  hubUi.registerRenderer("xama", renderXamaUI);
  hubUi.registerSvgRenderer("xama", renderXamaSVG);
})(window);
