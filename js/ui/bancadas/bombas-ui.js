/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 4: BOMBAS & PÓLVORAS (SVG COMPLETA & BLOCOS)
   Arquivo: js/ui/bancadas/bombas-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/bombas.js (LIVRO_ALMA_BOMBAS)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let isBombinha = false;
  let onlyCraftable = false;
  let selectedPowderId = "negra";
  let useBrownWildcard = false;
  let svgShowLocked = true;
  let searchQuery = "";
  let selectedLearnId = "";

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (18 BOMBAS + 11 PÓLVORAS + BLOQUEADAS 🔒)
     -------------------------------------------------------------------------- */
  function renderBombasSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const bombApi = global.LIVRO_ALMA_BOMBAS;
    const invApi = global.LIVRO_ALMA_INVENTARIO;
    if (!hubData || !bombApi) { stageEl.innerHTML = `<div class="muted-note">Motor de Bombas não carregado.</div>`; return; }

    hubData.ensureKnownRecipes("bombas", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const hasManuseio = hub.hasFeat(prof, "manuseio_de_polvora");
    const hasMestreBombas = hub.hasFeat(prof, "mestre_em_bombas");
    const hasEspPolvora = hub.hasFeat(prof, "especialista_em_polvora");

    const knownIds = new Set(hubData.getKnownRecipes("bombas", prof));
    const allowance = hubData.getRecipeAllowance("bombas", prof);
    const effectiveThrowDC = bombApi.getBombThrowDC(prof) + (hasManuseio ? 1 : 0);
    const extraRangeM = (hasManuseio ? 3 : 0) + (hasMestreBombas ? 6 : 0);
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};

    const powders = Array.isArray(bombApi.BOMB_POWDERS) ? bombApi.BOMB_POWDERS : [];
    const activePowder = powders.find((p) => p.id === selectedPowderId) || powders[0] || { id: "negra", name: "Pólvora Negra", effect: "" };

    const allBombs = Array.isArray(bombApi.BOMBS_DB) ? bombApi.BOMBS_DB : [];
    const knownBombs = allBombs.filter((b) => knownIds.has(b.id));
    const unknownBombs = allBombs.filter((b) => !knownIds.has(b.id));

    const centerBombs = knownBombs.slice().sort((a, b) => a.craftDC - b.craftDC);
    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(centerBombs.length / colsPerRow));
    const sideRows = Math.max(Math.ceil(powders.length / 2), Math.ceil((svgShowLocked ? unknownBombs.length : 0) / 2));

    const W = 1680;
    const H = Math.max(1180, 470 + centerRows * 105, 430 + sideRows * 96);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ EXPLOSIVA
    addNode({
      id: "bomb_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: isBombinha ? "💥" : "💣", badge: `CD ${effectiveThrowDC}`,
      shortLabel: isBombinha ? "Bombinhas" : "Bancada Bombas",
      title: `Bancada Explosiva (${knownBombs.length}/${allBombs.length} Projetos)`,
      subtitle: `Modo: ${isBombinha ? "Bombinha (25% preço)" : "Bomba Padrão (50% preço)"} • Pólvora: ${activePowder.name}`,
      desc: `CD de Arremesso: ${effectiveThrowDC}${extraRangeM > 0 ? ` • Alcance Extra: +${extraRangeM} m` : ""}${curGold != null ? ` • Saldo: ${hub.fmtPo(curGold)}` : ""}.`,
      details: [
        `Pólvora Ativa (${activePowder.name}): ${activePowder.effect}`,
        ...(hasManuseio ? ["💣 Manuseio de Pólvora: +1 CD, +3 m alcance e Pavio Seguro."] : []),
        ...(hasMestreBombas ? ["💥 Mestre em Bombas: +BP CD, +6 m alcance e Demolição Controlada."] : []),
        ...(hasEspPolvora ? ["🔥 Especialista em Pólvora: combina as 11 pólvoras com segurança."] : [])
      ],
      actionsHtml: `
        <button type="button" class="btn btn-sm ${!isBombinha ? "btn-gold" : "btn-ink"}" data-svg-bmode="0">💣 Bomba Padrão</button>
        <button type="button" class="btn btn-sm ${isBombinha ? "btn-wax" : "btn-ink"}" data-svg-bmode="1">💥 Bombinha (25%)</button>`
    });

    // ---- RAMO ESQUERDO: AS 11 PÓLVORAS ESPECIAIS ----
    const powHub = addNode({
      id: "bomb_pow_hub",
      x: 405, y: hubY, r: 24, bough: "powders", status: "reached",
      icon: "🔥", badge: `${powders.length}`,
      shortLabel: "11 Pólvoras",
      title: `Pólvoras Especiais (${powders.length})`,
      subtitle: `Ativa: ${activePowder.name}`,
      desc: "Clique em qualquer pólvora conectada para equipá-la nas próximas bombas montadas."
    });
    edges.push({
      fromId: "bomb_root",
      toId: powHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${powHub.x} ${powHub.y}`,
      bough: "powders",
      state: "active"
    });

    powders.forEach((p, idx) => {
      const isSel = p.id === selectedPowderId;
      const px = Math.max(92, 340 - (idx % 2) * 158);
      const py = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 94);
      const pn = addNode({
        id: `bpow_${p.id}`,
        x: px, y: py, r: isSel ? 19 : 15, bough: "powders",
        status: isSel ? "current" : "reached",
        statusLabel: isSel ? "✓ Pólvora Ativa" : "Disponível",
        icon: isSel ? "★" : "🔥", badge: isSel ? "Ativa" : "",
        shortLabel: hub.trunc(p.name.replace(/^Pólvora\s+/i, ""), 14),
        title: p.name,
        subtitle: "Pólvora Especial do Guia",
        desc: p.effect || "",
        actionsHtml: isSel
          ? `<span class="badge badge-emerald">✓ Pólvora Selecionada</span>`
          : `<button type="button" class="btn btn-emerald btn-sm" data-svg-pick-pow="${hub.esc(p.id)}">✓ Usar ${hub.esc(p.name)}</button>`
      });
      addEdge(powHub, pn, "powders", isSel ? "active" : "pending", "organic");
    });

    // ---- TRONCO CENTRAL: TODOS OS PROJETOS CONHECIDOS ----
    const projHub = addNode({
      id: "bomb_proj_hub",
      x: 840, y: hubY, r: 25, bough: "bombs", status: knownBombs.length ? "reached" : "pending",
      icon: "💣", badge: `${knownBombs.length}/${allBombs.length}`,
      shortLabel: "Projetos Conhecidos",
      title: `Projetos de Bombas Conhecidos (${knownBombs.length})`,
      subtitle: `Pólvora: ${activePowder.name} • ${isBombinha ? "Bombinha" : "Padrão"}`,
      desc: "Clique em qualquer projeto conhecido na copa acima para montar (teste CSPRNG)."
    });
    edges.push({
      fromId: "bomb_root",
      toId: projHub.id,
      d: `M 840 ${H - 18} L 840 ${projHub.y}`,
      bough: "bombs",
      state: "active"
    });

    const colXs = [590, 755, 925, 1090];
    let prevAnchor = projHub;

    for (let rIdx = 0; rIdx < centerRows; rIdx++) {
      const rowItems = centerBombs.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 105);

      const spineNode = addNode({
        id: `bspine_${rIdx}`,
        x: 840, y: rowY + 34, r: 7, bough: "bombs", status: "reached",
        icon: "", shortLabel: "",
        title: `Ramo de Bombas ${rIdx + 1}`,
        desc: "Projetos conhecidos conectados neste galho."
      });
      addEdge(prevAnchor, spineNode, "bombs", "active", "vertical");

      rowItems.forEach((b, cIdx) => {
        const bx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const by = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
        const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
        const herbChk = hasHerbs
          ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard })
          : { ok: true, missing: [] };
        const canAfford = curGold == null || curGold + 0.0001 >= costPo;
        const canBuild = access.ok && herbChk.ok && canAfford;

        const bn = addNode({
          id: `bknown_${b.id}`,
          x: bx, y: by, r: canBuild ? 17 : 14, bough: "bombs",
          status: canBuild ? "reached" : "future",
          statusLabel: canBuild ? "⚡ Pronta p/ Montar" : (!access.ok ? "🔒 Trava Dupla" : (!herbChk.ok ? "🔒 Faltam Ramos" : "🔒 Saldo Insuficiente")),
          icon: canBuild ? (isBombinha ? "💥" : "💣") : "🔒",
          badge: `${Math.round(costPo)}po`,
          shortLabel: hub.trunc(b.name, 14),
          title: `${isBombinha ? "Bombinha: " : "Bomba: "}${b.name}`,
          subtitle: `CD Montagem ${b.craftDC} • TR ${b.save} (CD ${effectiveThrowDC}) • Raio ${isBombinha ? "1,5 m" : `${b.radiusM} m`}`,
          tags: [
            { cls: "badge-gold", label: `Custo: ${hub.fmtPo(costPo)}` },
            ...(b.dmgDice ? [{ cls: "badge-wax", label: `💥 ${b.dmgDice} ${b.dmgType || ""}` }] : []),
            { cls: "badge-ink", label: `Pólvora: ${activePowder.name}` }
          ],
          desc: isBombinha ? (b.bombinhaEffect || b.effect) : b.effect,
          details: [
            `Componentes: ${b.recipe}`,
            ...(!herbChk.ok ? [`Faltam Ramos: ${herbChk.missing.join(", ")}`] : []),
            ...(!canAfford ? [`Saldo insuficiente (precisa de ${hub.fmtPo(costPo)}).`] : [])
          ],
          actionsHtml: `<button type="button" class="btn btn-sm ${canBuild ? "btn-wax" : "btn-ink"}" data-svg-bcraft="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""}>🎲 Montar (${hub.fmtPo(costPo)})</button>`
        });
        addEdge(spineNode, bn, "bombs", canBuild ? "active" : "future", "organic");
      });

      prevAnchor = spineNode;
    }

    // ---- RAMO DIREITO: PROJETOS DESCONHECIDOS / BLOQUEADOS (🔒) ----
    const lockHub = addNode({
      id: "bomb_lock_hub",
      x: 1275, y: hubY, r: 24, bough: "locked",
      status: unknownBombs.length ? "pending" : "reached",
      icon: "📖", badge: `${unknownBombs.length}`,
      shortLabel: "Projetos Bloqueados",
      title: `Projetos Não Aprendidos (${unknownBombs.length})`,
      subtitle: `Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: unknownBombs.length
        ? "Todos os projetos ainda desconhecidos aparecem bloqueados (🔒). Clique em qualquer um para registrar com escolha livre ou estudar (1h • Teste INT)."
        : "Você já domina todos os projetos de bombas!"
    });
    edges.push({
      fromId: "bomb_root",
      toId: lockHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${lockHub.x} ${lockHub.y}`,
      bough: "locked",
      state: unknownBombs.length ? "pending" : "active"
    });

    if (svgShowLocked) {
      unknownBombs.forEach((b, idx) => {
        const lx = Math.min(W - 95, 1340 + (idx % 2) * 155);
        const ly = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 94);
        const ln = addNode({
          id: `bunk_${b.id}`,
          x: lx, y: ly, r: 15, bough: "locked",
          status: allowance.remainingFreePicks > 0 ? "pending" : "future",
          statusLabel: "🔒 Projeto Não Aprendido",
          icon: "🔒", badge: `CD${b.craftDC}`,
          shortLabel: hub.trunc(b.name, 14),
          title: `🔒 Projeto: ${b.name}`,
          subtitle: `CD Estudo/Montagem ${b.craftDC} • Ref. ${hub.fmtPo(b.pricePo)}`,
          tags: [
            { cls: "badge-ink", label: `Raio: ${b.radiusM} m` },
            ...(b.dmgDice ? [{ cls: "badge-wax", label: `${b.dmgDice} ${b.dmgType || ""}` }] : [])
          ],
          desc: b.effect || "",
          details: [`Componentes: ${b.recipe}`],
          actionsHtml: `
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" class="btn btn-gold btn-sm" data-svg-blearn="${hub.esc(b.id)}">+ Registrar Livre</button>` : ""}
            <button type="button" class="btn btn-ink btn-sm" data-svg-bstudy="${hub.esc(b.id)}" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • INT)</button>`
        });
        addEdge(lockHub, ln, "locked", allowance.remainingFreePicks > 0 ? "pending" : "future", "organic");
      });
    }

    svgEngine.mount(stageEl, {
      treeId: `bancada_bombas_${prof.id || "hero"}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "powders", label: "11 Pólvoras",    shortLabel: "Pólvoras",  icon: "🔥", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: powders.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "bombs",   label: "Projetos",       shortLabel: "Bombas",    icon: "💣", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: knownBombs.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "locked",  label: "Estudo (🔒)",    shortLabel: "Estudar",   icon: "📖", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: unknownBombs.length, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado / Estudo</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn ${!isBombinha ? "active" : ""}" data-svg-bmode="0">💣 Padrão (50%)</button>
        <button type="button" class="st-hud-btn ${isBombinha ? "active" : ""}" data-svg-bmode="1">💥 Bombinha (25%)</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-blocked="1">🔒 Bloqueados (${unknownBombs.length})</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-svg-bmode]").forEach((b) => {
          b.onclick = () => { isBombinha = b.dataset.svgBmode === "1"; hub.playSfx("click"); hub.render(prof); };
        });
        const bl = shellEl.querySelector("[data-svg-blocked]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        inspEl.querySelectorAll("[data-svg-bmode]").forEach((b) => {
          b.onclick = () => { isBombinha = b.dataset.svgBmode === "1"; hub.playSfx("click"); hub.render(prof); };
        });
        inspEl.querySelectorAll("[data-svg-pick-pow]").forEach((b) => {
          b.onclick = () => { selectedPowderId = b.dataset.svgPickPow; hub.playSfx("click"); hub.render(prof); };
        });
        inspEl.querySelectorAll("[data-svg-bcraft]").forEach((b) => {
          b.onclick = () => {
            const res = bombApi.executeCraftBomb(b.dataset.svgBcraft, prof, { isBombinha, powderId: selectedPowderId, useBrownWildcard });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.exploded ? "bomb" : (res.success ? "anvil" : "jam"));
            hub.appendLog(hub.esc(res.reason), res.success ? "log-hit" : "log-warn");
            hub.toast(hub.esc(res.reason));
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-blearn]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.learnRecipe("bombas", b.dataset.svgBlearn, "Escolha na Bancada de Bombas", prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("unlock"); hub.appendLog(`📖 Projeto aprendido: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-bstudy]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.rollStudyRecipe("bombas", b.dataset.svgBstudy, prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
          };
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ORIGINAL PRESERVADO)
     -------------------------------------------------------------------------- */
  function renderBombasUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const bombApi = global.LIVRO_ALMA_BOMBAS;
    const invApi = global.LIVRO_ALMA_INVENTARIO;

    if (rightTitleEl) rightTitleEl.textContent = "💣 Projetos de Bombas & Bombinhas Conhecidos";
    if (!hubData || !bombApi) { leftEl.innerHTML = `<div class="muted-note">Motor de Bombas não carregado.</div>`; rightEl.innerHTML = ""; return; }

    hubData.ensureKnownRecipes("bombas", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const hasManuseio = hub.hasFeat(prof, "manuseio_de_polvora");
    const hasMestreBombas = hub.hasFeat(prof, "mestre_em_bombas");
    const hasEspPolvora = hub.hasFeat(prof, "especialista_em_polvora");

    const knownIds = new Set(hubData.getKnownRecipes("bombas", prof));
    const allowance = hubData.getRecipeAllowance("bombas", prof);
    const effectiveThrowDC = bombApi.getBombThrowDC(prof) + (hasManuseio ? 1 : 0);
    const extraRangeM = (hasManuseio ? 3 : 0) + (hasMestreBombas ? 6 : 0);
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;

    const knownList = bombApi.BOMBS_DB.filter((b) => knownIds.has(b.id));
    const unknownList = bombApi.BOMBS_DB.filter((b) => !knownIds.has(b.id));
    if (unknownList.length && !unknownList.some((b) => b.id === selectedLearnId)) selectedLearnId = unknownList[0].id;
    const activePowder = bombApi.BOMB_POWDERS.find((p) => p.id === selectedPowderId) || bombApi.BOMB_POWDERS[0];

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">💣 Bancada Explosiva</span>
        <div class="tag-list">
          <span class="badge badge-gold">${knownList.length} / ${bombApi.BOMBS_DB.length} Projetos</span>
          <span class="badge badge-wax">🎯 CD Arremesso: ${effectiveThrowDC}</span>
          ${extraRangeM > 0 ? `<span class="badge badge-steel">📏 +${extraRangeM} m</span>` : ""}
          ${curGold != null ? `<span class="badge badge-ink">💰 ${hub.fmtPo(curGold)}</span>` : ""}
        </div>
      </div>

      ${(hasManuseio || hasMestreBombas || hasEspPolvora) ? `
        <div class="tag-list" style="margin-bottom:0.45rem;">
          ${hasManuseio ? `<span class="badge badge-emerald">💣 Manuseio de Pólvora</span>` : ""}
          ${hasMestreBombas ? `<span class="badge badge-gold">💥 Mestre em Bombas</span>` : ""}
          ${hasEspPolvora ? `<span class="badge badge-arcane">🔥 Especialista em Pólvora</span>` : ""}
        </div>` : ""}

      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${!isBombinha ? "active" : ""}" id="btn-bmb-std">💣 Bomba Padrão (50%)</button>
        <button type="button" class="seg-btn ${isBombinha ? "active" : ""}" id="btn-bmb-mini">💥 Bombinha (25%)</button>
      </div>

      <div class="feature-card" style="border-left-color:var(--amber-warn); margin-bottom:0.55rem;">
        <label for="bmb-powder-sel" class="mini-label" style="display:block;">Pólvora Utilizada (11):
          <select id="bmb-powder-sel" name="bombaPowderSelect" style="width:100%; margin-top:0.2rem;">
            ${bombApi.BOMB_POWDERS.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedPowderId ? "selected" : ""}>${hub.esc(p.name)}</option>`).join("")}
          </select>
        </label>
        <p style="font-size:0.79rem; margin-top:0.25rem;"><strong>Efeito:</strong> ${hub.esc(activePowder.effect)}</p>
      </div>

      ${canBrown ? `<label class="check-pill" for="bmb-brown-wild" style="margin-bottom:0.5rem;"><input type="checkbox" id="bmb-brown-wild" name="bombaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom Coringa</span></label>` : ""}

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold);">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>📖 Aprender Novo Projeto</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="bmb-learn-sel" name="bombaLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((b) => `<option value="${hub.esc(b.id)}" ${b.id === selectedLearnId ? "selected" : ""}>${hub.esc(b.name)} (CD ${b.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-bmb-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-bmb-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • INT)</button>
          </div>
        </div>` : ""}`;

    leftEl.querySelector("#btn-bmb-std").onclick = () => { isBombinha = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-bmb-mini").onclick = () => { isBombinha = true; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#bmb-powder-sel").onchange = (e) => { selectedPowderId = e.target.value; hub.render(prof); };
    const chkBr = leftEl.querySelector("#bmb-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    const selL = leftEl.querySelector("#bmb-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };
    const btnFree = leftEl.querySelector("#btn-bmb-learn-free");
    if (btnFree) btnFree.onclick = () => {
      const res = hubData.learnRecipe("bombas", selectedLearnId, "Escolha na Bancada de Bombas", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`📖 Projeto aprendido: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnStudy = leftEl.querySelector("#btn-bmb-study");
    if (btnStudy) btnStudy.onclick = () => {
      const res = hubData.rollStudyRecipe("bombas", selectedLearnId, prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
    };

    const q = hubData.norm(searchQuery);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const filtered = knownList.filter((b) => {
      if (q && !hubData.norm(`${b.name} ${b.effect} ${b.bombinhaEffect} ${b.recipe}`).includes(q)) return false;
      if (onlyCraftable) {
        const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
        const herbChk = hasHerbs ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard }) : { ok: true };
        const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
        if (!herbChk.ok || (curGold != null && curGold + 0.0001 < costPo)) return false;
      }
      return true;
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="bmb-search-inp" name="bombaSearch" placeholder="🔍 Filtrar bombas conhecidas..." value="${hub.esc(searchQuery)}">
        <label class="check-pill" for="bmb-only-craft"><input type="checkbox" id="bmb-only-craft" name="bombaOnlyCraftable" ${onlyCraftable ? "checked" : ""}><span>Montáveis</span></label>
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((b) => {
            const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
            const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
            const herbChk = hasHerbs ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard }) : { ok: true, missing: [] };
            const canBuild = access.ok && herbChk.ok;
            return `
              <div class="feature-card" style="border-left-color:var(--amber-warn);">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${isBombinha ? "💥 Bombinha: " : "💣 "}${hub.esc(b.name)} <small class="muted-note">(CD ${b.craftDC})</small></strong>
                  <button type="button" class="btn btn-sm ${canBuild ? "btn-wax" : "btn-ink"}" data-bmb-craft="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""}>🎲 Montar (${hub.fmtPo(costPo)})</button>
                </div>
                <div class="tag-list">
                  <span class="badge badge-ink">Raio: ${isBombinha ? "1,5 m" : `${b.radiusM} m`}</span>
                  <span class="badge badge-steel">TR: ${hub.esc(b.save)} (CD ${effectiveThrowDC})</span>
                  ${b.dmgDice ? `<span class="badge badge-wax">${hub.esc(b.dmgDice)} ${hub.esc(b.dmgType || "")}</span>` : ""}
                </div>
                <p style="font-size:0.79rem; margin-top:0.15rem;">${hub.esc(isBombinha ? b.bombinhaEffect : b.effect)}</p>
                <div class="muted-note" style="font-size:0.74rem;">Componentes: ${hub.esc(b.recipe)}</div>
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhum projeto encontrado neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#bmb-search-inp", (v) => { searchQuery = v; }, prof);
    const chkCraft = rightEl.querySelector("#bmb-only-craft");
    if (chkCraft) chkCraft.onchange = (e) => { onlyCraftable = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-bmb-craft]").forEach((btn) => {
      btn.onclick = () => {
        const res = bombApi.executeCraftBomb(btn.dataset.bmbCraft, prof, { isBombinha, powderId: selectedPowderId, useBrownWildcard });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.exploded ? "bomb" : (res.success ? "anvil" : "jam"));
        hub.appendLog(hub.esc(res.reason), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.reason));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("bombas", renderBombasUI);
  hubUi.registerSvgRenderer("bombas", renderBombasSVG);
})(window);
