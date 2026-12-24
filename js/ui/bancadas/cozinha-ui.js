/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 5: COZINHA MONSTRUOSA (SVG COMPLETA & BLOCOS)
   Arquivo: js/ui/bancadas/cozinha-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/cozinha.js (LIVRO_ALMA_COZINHA)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let creatureName = "Urso-Coruja";
  let asSnacks = false;
  let useBrownWildcard = false;
  let svgShowLocked = true;
  let pickedMutations = [];
  let pickedSpices = [];
  let selectedLearnSpiceId = "";

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (21 MUTAÇÕES + 11 TEMPEROS + BLOQUEADOS 🔒)
     -------------------------------------------------------------------------- */
  function renderCozinhaSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cozApi = global.LIVRO_ALMA_COZINHA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    if (!hubData || !cozApi) { stageEl.innerHTML = `<div class="muted-note">Motor da Cozinha não carregado.</div>`; return; }

    hubData.ensureKnownRecipes("cozinha", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const cookLvl = hubData.getClassLevel(prof, "cozinheiro");
    const tastingDC = cozApi.getTastingDC(prof);
    const snackDice = cozApi.getCookSnackDice(Math.max(1, cookLvl));
    const eligibleMuts = cozApi.getEligibleCulinaryMutations(prof) || [];
    const eligibleMutIds = new Set(eligibleMuts.map((m) => m.id));
    const allMuts = Array.isArray(cozApi.CULINARY_MUTATIONS)
      ? cozApi.CULINARY_MUTATIONS
      : (Array.isArray(cozApi.MUTATIONS_DB) ? cozApi.MUTATIONS_DB : eligibleMuts);

    const knownSpiceIds = new Set(hubData.getKnownRecipes("cozinha", prof));
    const allowance = hubData.getRecipeAllowance("cozinha", prof);
    const allSpices = Array.isArray(cozApi.METAMAGIC_SPICES) ? cozApi.METAMAGIC_SPICES : [];
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    pickedMutations = pickedMutations.filter((id) => eligibleMutIds.has(id));
    pickedSpices = pickedSpices.filter((id) => knownSpiceIds.has(id));

    const mutsToShow = allMuts.filter((m) => eligibleMutIds.has(m.id) || svgShowLocked);
    const spicesToShow = allSpices.filter((s) => knownSpiceIds.has(s.id) || svgShowLocked);

    const leftRows = Math.max(2, Math.ceil(mutsToShow.length / 2));
    const rightRows = Math.max(2, Math.ceil(spicesToShow.length / 2));
    const W = 1680;
    const H = Math.max(1180, 440 + Math.max(leftRows, rightRows) * 92);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DO FOGÃO
    addNode({
      id: "coz_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: asSnacks ? "🍪" : "🍲", badge: `CD ${tastingDC}`,
      shortLabel: "Caldeirão 24h",
      title: `Fogão de Campanha — ${creatureName || "Criatura"}`,
      subtitle: `${asSnacks ? `Petiscos (${snackDice})` : "Refeição Mágica"} • ${pickedMutations.length} mutação(ões) • ${pickedSpices.length} tempero(s)`,
      desc: "Marque as Mutações Culinárias (ramo Esmeralda) e os Temperos Metamágicos (ramo Dourado) desejados e clique em Cozinhar abaixo.",
      actionsHtml: `
        <button type="button" class="btn btn-wax btn-sm" data-svg-cook="1" ${!access.ok ? "disabled" : ""}>🔥 Cozinhar ${asSnacks ? `Petiscos (${snackDice})` : "Refeição"}</button>
        <button type="button" class="btn btn-arcane btn-sm" data-svg-chaos="1">🎲 Menu do Caos (1d12)</button>`
    });

    // ---- RAMO ESQUERDO: 21 MUTAÇÕES CULINÁRIAS (ELEGÍVEIS + BLOQUEADAS 🔒) ----
    const mutHub = addNode({
      id: "coz_mut_hub",
      x: 410, y: hubY, r: 24, bough: "mutations",
      status: eligibleMuts.length ? "reached" : "future",
      icon: "🧬", badge: `${pickedMutations.length}/${eligibleMuts.length}`,
      shortLabel: "Mutações (21)",
      title: `Mutações Culinárias (${eligibleMuts.length} elegíveis • ${pickedMutations.length} no prato)`,
      subtitle: "Clique em qualquer mutação para incluir ou remover do próximo preparo",
      desc: "Mutações acima do seu nível de Cozinheiro aparecem bloqueadas (🔒)."
    });
    edges.push({
      fromId: "coz_root",
      toId: mutHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${mutHub.x} ${mutHub.y}`,
      bough: "mutations",
      state: eligibleMuts.length ? "active" : "future"
    });

    mutsToShow.forEach((m, idx) => {
      const isElig = eligibleMutIds.has(m.id);
      const isOn = pickedMutations.includes(m.id);
      const mx = Math.max(92, 455 - (idx % 2) * 185 - (Math.floor(idx / 2) % 2) * 20);
      const my = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 86);
      const mn = addNode({
        id: `cmut_${m.id}`,
        x: mx, y: my, r: isOn ? 18 : (isElig ? 15 : 13), bough: "mutations",
        status: isOn ? "current" : (isElig ? "reached" : "future"),
        statusLabel: isOn ? "✓ No Prato" : (isElig ? "Disponível" : `🔒 Bloqueada (${m.tier || "Cozinheiro"})`),
        icon: !isElig ? "🔒" : (isOn ? "✓" : (m.kind === "Maléfica" ? "☠️" : "✨")),
        badge: isOn ? "Prato" : (m.minLvl ? `Nv.${m.minLvl}` : ""),
        shortLabel: hub.trunc(m.name, 14),
        title: m.name,
        subtitle: `${m.kind || "Mutação"} • ${m.tier || ""}`,
        desc: m.effect || "",
        actionsHtml: isElig
          ? `<button type="button" class="btn btn-sm ${isOn ? "btn-ink" : "btn-emerald"}" data-svg-tmut="${hub.esc(m.id)}">${isOn ? "✕ Retirar do Prato" : "+ Adicionar ao Prato"}</button>`
          : `<span class="muted-note">Requer nível de Cozinheiro maior ou Talento Iniciado em Cozinha Mágica.</span>`
      });
      addEdge(mutHub, mn, "mutations", isOn ? "active" : (isElig ? "pending" : "future"), "organic");
    });

    // ---- TRONCO CENTRAL: FOGÃO, PORTE → REFEIÇÕES, CONDENSADO & MENU DO CAOS ----
    const cookHub = addNode({
      id: "coz_cook_hub",
      x: 840, y: hubY, r: 25, bough: "cook",
      status: access.ok ? "reached" : "pending",
      icon: "🔥", badge: asSnacks ? snackDice : "24h",
      shortLabel: "Preparo Atual",
      title: `Preparar ${asSnacks ? `Petiscos (${snackDice})` : "Refeição Mágica"}`,
      subtitle: `Criatura: ${creatureName || "Criatura"} • Validade: 24h sincronizada com o Relógio`,
      desc: "Altere o nome da criatura na barra superior, adicione mutações/temperos e clique abaixo para cozinhar.",
      actionsHtml: `
        <button type="button" class="btn btn-wax btn-sm" data-svg-cook="1" ${!access.ok ? "disabled" : ""}>🔥 Cozinhar Agora</button>
        ${(pickedMutations.length || pickedSpices.length) ? `<button type="button" class="btn btn-ink btn-sm" data-svg-cclear="1">↺ Limpar Seleção</button>` : ""}`
    });
    edges.push({
      fromId: "coz_root",
      toId: cookHub.id,
      d: `M 840 ${H - 18} L 840 ${cookHub.y}`,
      bough: "cook",
      state: "active"
    });

    const chaosNode = addNode({
      id: "coz_chaos",
      x: 840, y: hubY - 170, r: 20, bough: "cook", status: "reached",
      icon: "🎲", badge: "1d12",
      shortLabel: "Menu do Caos",
      title: "Menu do Caos (1d12)",
      subtitle: "Sorteia um tempero metamágico ou efeito surpresa",
      desc: "Role 1d12 na tabela do Menu do Caos do Guia da Campanha.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-chaos="1">🎲 Rolar Menu do Caos (1d12)</button>`
    });
    addEdge(cookHub, chaosNode, "cook", "active", "vertical");

    const sizesNode = addNode({
      id: "coz_sizes",
      x: 840, y: hubY - 335, r: 18, bough: "cook", status: "reached",
      icon: "📏", badge: "Portes",
      shortLabel: "Porte → Pratos",
      title: "Tabela de Porte → Refeições",
      subtitle: "Quantas refeições cada carcaça rende",
      desc: "Referência oficial de rendimento de ingredientes monstruosos.",
      details: (cozApi.CREATURE_SIZE_MEALS || []).map((sz) => `${sz.size}: ${sz.meals >= 9999 ? "Incontável" : `${sz.meals} refeições`} (${sz.examples})`)
    });
    addEdge(chaosNode, sizesNode, "cook", "active", "vertical");

    const condNode = addNode({
      id: "coz_condensado",
      x: 840, y: hubY - 495, r: 18, bough: "cook",
      status: cookLvl >= 3 || hub.isGm() ? "reached" : "future",
      statusLabel: cookLvl >= 3 || hub.isGm() ? "Mixologista" : "🔒 Cozinheiro Nv.3+",
      icon: cookLvl >= 3 || hub.isGm() ? "🍸" : "🔒", badge: "Mixol.",
      shortLabel: "Condensado",
      title: "Condensado Arcano (Mixologista)",
      subtitle: "Tempo de destilação por raridade de poção",
      desc: "Tabela de dias necessários para concentrar essências mágicas.",
      details: cozApi.CONDENSADO_ARCANO_DAYS
        ? [`Comum: ${cozApi.CONDENSADO_ARCANO_DAYS.comum}d`, `Incomum: ${cozApi.CONDENSADO_ARCANO_DAYS.incomum}d`, `Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.raro}d`, `Muito Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.muito_raro}d`, `Lendário: ${cozApi.CONDENSADO_ARCANO_DAYS.lendario}d`]
        : []
    });
    addEdge(sizesNode, condNode, "cook", cookLvl >= 3 || hub.isGm() ? "active" : "future", "vertical");

    // ---- RAMO DIREITO: 11 TEMPEROS METAMÁGICOS (CONHECIDOS + BLOQUEADOS 🔒) ----
    const knownSpicesCount = allSpices.filter((s) => knownSpiceIds.has(s.id)).length;
    const spHub = addNode({
      id: "coz_sp_hub",
      x: 1270, y: hubY, r: 24, bough: "spices", status: knownSpicesCount ? "reached" : "pending",
      icon: "🌶️", badge: `${knownSpicesCount}/${allSpices.length}`,
      shortLabel: "11 Temperos",
      title: `Temperos Metamágicos (${knownSpicesCount}/${allSpices.length} conhecidos)`,
      subtitle: `${pickedSpices.length} marcado(s) • Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: "Temperos conhecidos podem ser aplicados ao preparo; temperos ainda não aprendidos aparecem bloqueados (🔒) para registro ou estudo."
    });
    edges.push({
      fromId: "coz_root",
      toId: spHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${spHub.x} ${spHub.y}`,
      bough: "spices",
      state: knownSpicesCount ? "active" : "pending"
    });

    spicesToShow.forEach((sp, idx) => {
      const isKnown = knownSpiceIds.has(sp.id);
      const isOn = pickedSpices.includes(sp.id);
      const stock = hubData.checkHerbStockForRecipe(herbsBag, sp.ingredients, prof, { useBrownWildcard });
      const sx = Math.min(W - 95, 1245 + (idx % 2) * 185 + (Math.floor(idx / 2) % 2) * 20);
      const sy = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 96);

      const sn = addNode({
        id: `csp_${sp.id}`,
        x: sx, y: sy, r: isOn ? 18 : (isKnown ? 15 : 13), bough: "spices",
        status: !isKnown ? "future" : (isOn ? "current" : (stock.ok ? "reached" : "pending")),
        statusLabel: !isKnown ? "🔒 Tempero Não Aprendido" : (isOn ? "✓ No Prato" : (stock.ok ? "Ramos OK" : "Sem Ramos")),
        icon: !isKnown ? "🔒" : (isOn ? "✓" : "🌶️"),
        badge: `d12:${sp.d12}`,
        shortLabel: hub.trunc(sp.name, 14),
        title: `[${sp.d12}] ${sp.name}`,
        subtitle: `🌿 ${fmtIng(sp.ingredients)} • CD ${sp.craftDC}`,
        desc: sp.effect || "",
        details: isKnown && !stock.ok ? [`Faltam Ramos: ${stock.missing.join(", ")}`] : [],
        actionsHtml: isKnown
          ? `<button type="button" class="btn btn-sm ${isOn ? "btn-ink" : "btn-gold"}" data-svg-tspice="${hub.esc(sp.id)}" ${!stock.ok && !isOn ? "disabled" : ""}>${isOn ? "✕ Retirar Tempero" : "+ Aplicar no Prato"}</button>`
          : `
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" class="btn btn-gold btn-sm" data-svg-clearn="${hub.esc(sp.id)}">+ Registrar Livre</button>` : ""}
            <button type="button" class="btn btn-ink btn-sm" data-svg-cstudy="${hub.esc(sp.id)}" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • CD ${sp.craftDC})</button>`
      });
      addEdge(spHub, sn, "spices", isOn ? "active" : (isKnown && stock.ok ? "pending" : "future"), "organic");
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; font-weight:700;">CRIATURA:</span>
        <input type="text" id="svg-coz-creature" name="svgCozinhaCreature" value="${hub.esc(creatureName)}" placeholder="Ex.: Hidra, Urso-Coruja..." style="width:170px; padding:0.2rem 0.45rem; font-size:0.76rem;">
        <button type="button" class="st-hud-btn active" data-svg-cook="1" ${!access.ok ? "disabled" : ""}>🔥 Cozinhar (${pickedMutations.length}M • ${pickedSpices.length}T)</button>
        <button type="button" class="st-hud-btn" data-svg-chaos="1">🎲 Menu do Caos</button>
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_cozinha_${prof.id || "hero"}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "mutations", label: "21 Mutações",  shortLabel: "Mutações",  icon: "🧬", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: pickedMutations.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "cook",      label: "Caldeirão",    shortLabel: "Fogão",     icon: "🍲", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: asSnacks ? snackDice : "24h", labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "spices",    label: "11 Temperos",  shortLabel: "Temperos",  icon: "🌶️", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: knownSpicesCount, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado / Estudo</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn ${!asSnacks ? "active" : ""}" data-svg-cmode="0">🍲 Refeição</button>
        <button type="button" class="st-hud-btn ${asSnacks ? "active" : ""}" data-svg-cmode="1">🍪 Petiscos (${snackDice})</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-clocked="1">🔒 Bloqueados</button>`,
      onBindExtraHud: (shellEl) => {
        const crInp = shellEl.querySelector("#svg-coz-creature");
        if (crInp) crInp.oninput = (e) => { creatureName = e.target.value; };
        shellEl.querySelectorAll("[data-svg-cmode]").forEach((b) => {
          b.onclick = () => { asSnacks = b.dataset.svgCmode === "1"; hub.playSfx("click"); hub.render(prof); };
        });
        const bl = shellEl.querySelector("[data-svg-clocked]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        const bCook = shellEl.querySelector("[data-svg-cook]");
        if (bCook) bCook.onclick = () => execCook(cozApi, prof, hub);
        const bCh = shellEl.querySelector("[data-svg-chaos]");
        if (bCh) bCh.onclick = () => execChaos(cozApi, hub);
      },
      bindInspector: (inspEl) => {
        const bCook = inspEl.querySelector("[data-svg-cook]");
        if (bCook) bCook.onclick = () => execCook(cozApi, prof, hub);
        const bCh = inspEl.querySelector("[data-svg-chaos]");
        if (bCh) bCh.onclick = () => execChaos(cozApi, hub);
        const bClr = inspEl.querySelector("[data-svg-cclear]");
        if (bClr) bClr.onclick = () => { pickedMutations = []; pickedSpices = []; hub.playSfx("click"); hub.render(prof); };

        inspEl.querySelectorAll("[data-svg-tmut]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.svgTmut;
            if (pickedMutations.includes(id)) pickedMutations = pickedMutations.filter((x) => x !== id);
            else pickedMutations.push(id);
            hub.playSfx("click");
            hub.render(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-tspice]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.svgTspice;
            if (pickedSpices.includes(id)) pickedSpices = pickedSpices.filter((x) => x !== id);
            else pickedSpices.push(id);
            hub.playSfx("click");
            hub.render(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-clearn]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.learnRecipe("cozinha", b.dataset.svgClearn, "Escolha na Cozinha Monstruosa", prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("unlock"); hub.appendLog(`📖 Tempero: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-cstudy]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.rollStudyRecipe("cozinha", b.dataset.svgCstudy, prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
          };
        });
      }
    });
  }

  function execCook(cozApi, prof, hub) {
    const res = cozApi.cookMonsterMeal({ creatureName, asSnacks, mutationIds: pickedMutations, spiceIds: pickedSpices }, prof, { useBrownWildcard });
    if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
    hub.playSfx("cook");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function execChaos(cozApi, hub) {
    const r = cozApi.rollChaosMenu();
    hub.playSfx("dice");
    const msg = `🎲 Menu do Caos (1d12): <strong>${hub.esc(r.label)}</strong>${r.spice ? ` — ${hub.esc(r.spice.effect)}` : ""}`;
    hub.appendLog(msg, "log-hit");
    hub.toast(msg, 4500);
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ORIGINAL PRESERVADO)
     -------------------------------------------------------------------------- */
  function renderCozinhaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cozApi = global.LIVRO_ALMA_COZINHA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;

    if (rightTitleEl) rightTitleEl.textContent = "🌶️ Temperos Metamágicos Conhecidos (11)";
    if (!hubData || !cozApi) { leftEl.innerHTML = `<div class="muted-note">Motor da Cozinha não carregado.</div>`; rightEl.innerHTML = ""; return; }

    hubData.ensureKnownRecipes("cozinha", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const cookLvl = hubData.getClassLevel(prof, "cozinheiro");
    const tastingDC = cozApi.getTastingDC(prof);
    const snackDice = cozApi.getCookSnackDice(Math.max(1, cookLvl));
    const eligibleMuts = cozApi.getEligibleCulinaryMutations(prof);
    const knownSpiceIds = new Set(hubData.getKnownRecipes("cozinha", prof));
    const allowance = hubData.getRecipeAllowance("cozinha", prof);

    const knownSpices = cozApi.METAMAGIC_SPICES.filter((s) => knownSpiceIds.has(s.id));
    const unknownSpices = cozApi.METAMAGIC_SPICES.filter((s) => !knownSpiceIds.has(s.id));
    if (unknownSpices.length && !unknownSpices.some((s) => s.id === selectedLearnSpiceId)) selectedLearnSpiceId = unknownSpices[0].id;

    pickedMutations = pickedMutations.filter((id) => eligibleMuts.some((m) => m.id === id));
    pickedSpices = pickedSpices.filter((id) => knownSpiceIds.has(id));

    const buildCookButtonText = () =>
      `🔥 Cozinhar ${asSnacks ? `Petiscos (${snackDice})` : "Refeição Mágica"} de ${creatureName.trim() || "Criatura"}${pickedSpices.length ? ` (${pickedSpices.length} tempero[s])` : ""}`;

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🍲 Fogão de Campanha (Validade 24h)</span>
        <div class="tag-list">
          <span class="badge badge-gold">🎯 CD Degustação: ${tastingDC}</span>
          <span class="badge badge-emerald">🍪 Petiscos: ${snackDice}</span>
        </div>
      </div>

      <div class="field-pair" style="margin-bottom:0.45rem;">
        <label for="coz-creature-inp">Ingrediente Principal
          <input type="text" id="coz-creature-inp" name="cozinhaCreatureName" value="${hub.esc(creatureName)}" placeholder="Ex.: Cocatriz, Hidra...">
        </label>
        <div style="display:flex; flex-direction:column; gap:0.2rem;">
          <span class="mini-label">Formato do Preparo</span>
          <div class="segmented">
            <button type="button" class="seg-btn ${!asSnacks ? "active" : ""}" id="btn-coz-meal">🍲 Refeição</button>
            <button type="button" class="seg-btn ${asSnacks ? "active" : ""}" id="btn-coz-snack">🍪 Petiscos (${snackDice})</button>
          </div>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.45rem;">
        <button type="button" id="btn-coz-chaos" class="btn btn-arcane btn-sm">🎲 Menu do Caos (1d12)</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🌿 Bolsa de Ramos</button>
        ${(pickedMutations.length || pickedSpices.length) ? `<button type="button" id="btn-coz-clear-picks" class="btn btn-ink btn-sm">↺ Limpar</button>` : ""}
        ${canBrown ? `<label class="check-pill" for="coz-brown-wild"><input type="checkbox" id="coz-brown-wild" name="cozinhaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
      </div>

      <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🧬 Mutações no Prato (${pickedMutations.length})</strong><span class="badge badge-ink">${eligibleMuts.length} elegíveis</span></div>
        ${eligibleMuts.length ? `
          <div class="tactical-checks" style="max-height:175px; overflow-y:auto;">
            ${eligibleMuts.map((m) => `
              <label class="check-pill" for="coz-mut-${hub.esc(m.id)}" title="${hub.esc(m.effect)}">
                <input type="checkbox" id="coz-mut-${hub.esc(m.id)}" data-coz-mut="${hub.esc(m.id)}" ${pickedMutations.includes(m.id) ? "checked" : ""}>
                <span>${m.kind === "Maléfica" ? "☠️" : "✨"} ${hub.esc(m.name)}</span>
              </label>`).join("")}
          </div>` : `<div class="muted-note">Nenhuma mutação culinária liberada para este perfil.</div>`}
      </div>

      <button type="button" id="btn-coz-cook" class="btn btn-wax full-width" style="margin-bottom:0.55rem;" ${!access.ok ? "disabled" : ""}>${hub.esc(buildCookButtonText())}</button>`;

    leftEl.querySelector("#coz-creature-inp").oninput = (e) => {
      creatureName = e.target.value;
      const bc = leftEl.querySelector("#btn-coz-cook");
      if (bc) bc.textContent = buildCookButtonText();
    };
    leftEl.querySelector("#btn-coz-meal").onclick = () => { asSnacks = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-coz-snack").onclick = () => { asSnacks = true; hub.playSfx("click"); hub.render(prof); };
    const chkBr = leftEl.querySelector("#coz-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    const btnClr = leftEl.querySelector("#btn-coz-clear-picks");
    if (btnClr) btnClr.onclick = () => { pickedMutations = []; pickedSpices = []; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-coz-chaos").onclick = () => execChaos(cozApi, hub);
    leftEl.querySelectorAll("[data-coz-mut]").forEach((chk) => {
      chk.onchange = () => {
        const id = chk.dataset.cozMut;
        if (chk.checked) { if (!pickedMutations.includes(id)) pickedMutations.push(id); }
        else pickedMutations = pickedMutations.filter((x) => x !== id);
        hub.render(prof);
      };
    });
    leftEl.querySelector("#btn-coz-cook").onclick = () => execCook(cozApi, prof, hub);

    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    rightEl.innerHTML = `
      ${unknownSpices.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>📖 Aprender Tempero</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="coz-learn-sel" name="cozinhaLearnSpice" style="width:100%; margin-top:0.2rem;">
            ${unknownSpices.map((s) => `<option value="${hub.esc(s.id)}" ${s.id === selectedLearnSpiceId ? "selected" : ""}>[${s.d12}] ${hub.esc(s.name)} (CD ${s.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-coz-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-coz-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h)</button>
          </div>
        </div>` : ""}

      <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:380px; overflow-y:auto;">
        ${knownSpices.map((sp) => {
          const on = pickedSpices.includes(sp.id);
          const stock = hubData.checkHerbStockForRecipe(herbsBag, sp.ingredients, prof, { useBrownWildcard });
          return `
            <div class="feature-card" style="border-left-color:${on ? "var(--wax)" : (stock.ok ? "var(--gold)" : "var(--border-strong)")};">
              <div class="box-header" style="margin-bottom:0.15rem;">
                <label class="inline-field" for="coz-sp-${hub.esc(sp.id)}" style="cursor:pointer;">
                  <input type="checkbox" id="coz-sp-${hub.esc(sp.id)}" data-coz-sp="${hub.esc(sp.id)}" ${on ? "checked" : ""} ${!stock.ok && !on ? "disabled" : ""}>
                  <strong>[${sp.d12}] ${hub.esc(sp.name)}</strong>
                </label>
                <span class="badge ${stock.ok ? "badge-emerald" : "badge-wax"}">${stock.ok ? "Ramos OK" : "Sem Ramos"}</span>
              </div>
              <div class="muted-note" style="font-size:0.75rem;">🌿 ${hub.esc(fmtIng(sp.ingredients))}</div>
              <p style="font-size:0.79rem; margin-top:0.12rem;">${hub.esc(sp.effect)}</p>
            </div>`;
        }).join("")}
      </div>`;

    const selL = rightEl.querySelector("#coz-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnSpiceId = e.target.value; };
    const btnLf = rightEl.querySelector("#btn-coz-learn-free");
    if (btnLf) btnLf.onclick = () => {
      const res = hubData.learnRecipe("cozinha", selectedLearnSpiceId, "Escolha na Cozinha", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`📖 Tempero: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnSt = rightEl.querySelector("#btn-coz-study");
    if (btnSt) btnSt.onclick = () => {
      const res = hubData.rollStudyRecipe("cozinha", selectedLearnSpiceId, prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
    };
    rightEl.querySelectorAll("[data-coz-sp]").forEach((chk) => {
      chk.onchange = () => {
        const id = chk.dataset.cozSp;
        if (chk.checked) { if (!pickedSpices.includes(id)) pickedSpices.push(id); }
        else pickedSpices = pickedSpices.filter((x) => x !== id);
        hub.render(prof);
      };
    });
  }

  hubUi.registerRenderer("cozinha", renderCozinhaUI);
  hubUi.registerSvgRenderer("cozinha", renderCozinhaSVG);
})(window);
