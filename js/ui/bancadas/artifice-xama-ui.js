/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 6: ARTÍFICE & XAMÃ (SVG COMPLETA & BLOCOS)
   Arquivo: js/ui/bancadas/artifice-xama-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/artifice-xama.js (LIVRO_ALMA_ARTIFICE_XAMA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let subMode = "auto"; // "auto" | "artifice" | "xama"
  let svgPlanTier = "all"; // "all" | "2" | "6" | "10" | "14"
  let svgShowLocked = true;
  let selectedLearnPlanId = "";
  let selectedTinkerItem = "Tocha";
  let useBrownWildcard = false;
  let shamanSearch = "";
  let shamanOnlyPrep = false;

  function syncBagOfHoldingContainer(prof, planObj, activated) {
    if (!prof || !planObj || !planObj.capacityKg || Number(planObj.capacityKg) < 200) return;
    if (!prof.inventory) prof.inventory = { containers: [], items: [] };
    if (!Array.isArray(prof.inventory.containers)) prof.inventory.containers = [];

    const contId = "cont_artifice_boh";
    const exists = prof.inventory.containers.some((c) => c && (c.id === contId || c.extradimensional));
    if (activated && !exists) {
      prof.inventory.containers.push({
        id: contId,
        name: `${planObj.name} (${planObj.capacityKg} kg)`,
        capacityKg: Number(planObj.capacityKg) || 450,
        weightKg: 7.5,
        extradimensional: true
      });
    } else if (!activated) {
      const idx = prof.inventory.containers.findIndex((c) => c && c.id === contId);
      if (idx >= 0) {
        prof.inventory.containers.splice(idx, 1);
        (prof.inventory.items || []).forEach((it) => { if (it && it.containerId === contId) it.containerId = "cont_mochila"; });
      }
    }
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (ARTÍFICE 55 PLANOS / XAMÃ 30 CONJURAÇÕES)
     -------------------------------------------------------------------------- */
  function renderArtificeXamaSVG(ctx) {
    const { prof, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const axApi = global.LIVRO_ALMA_ARTIFICE_XAMA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !axApi) { stageEl.innerHTML = `<div class="muted-note">Motor Artífice &amp; Xamã não carregado.</div>`; return; }

    const artLvl = hubData.getClassLevel(prof, "artifice");
    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const mode = subMode === "auto" ? (xamaLvl >= 1 && artLvl === 0 ? "xama" : "artifice") : subMode;

    if (mode === "artifice") {
      renderArtificeSVG(prof, stageEl, svgEngine, hub, hubData, axApi, st, artLvl, xamaLvl);
    } else {
      renderXamaSVG(prof, stageEl, svgEngine, hub, hubData, axApi, herbApi, artLvl, xamaLvl);
    }
  }

  function renderArtificeSVG(prof, stageEl, svgEngine, hub, hubData, axApi, st, artLvl, xamaLvl) {
    hubData.ensureKnownRecipes("artifice", prof);
    const artAccess = hub.isGm() ? { ok: true, hasProf: true, hasPhys: true, reasons: [] } : axApi.checkArtificerAccess(prof);
    const lim = axApi.getArtificerPlansLimit(prof);
    const knownIds = new Set(hubData.getKnownRecipes("artifice", prof));
    if (!Array.isArray(prof.character.replicatedPlanIds)) prof.character.replicatedPlanIds = [];
    const activeIds = prof.character.replicatedPlanIds;

    const allPlans = Array.isArray(axApi.ARTIFICER_PLANS) ? axApi.ARTIFICER_PLANS : [];
    const filteredPlans = allPlans.filter((p) => {
      if (svgPlanTier !== "all" && String(p.minLvl) !== String(svgPlanTier)) return false;
      const isElig = artLvl >= p.minLvl || hub.isGm();
      if (!isElig && !svgShowLocked) return false;
      return true;
    }).sort((a, b) => {
      const sa = activeIds.includes(a.id) ? 3 : (knownIds.has(a.id) ? 2 : (artLvl >= a.minLvl ? 1 : 0));
      const sb = activeIds.includes(b.id) ? 3 : (knownIds.has(b.id) ? 2 : (artLvl >= b.minLvl ? 1 : 0));
      return (sb - sa) || (a.minLvl - b.minLvl);
    });

    const tinkers = Array.isArray(axApi.ARTIFICER_TINKER_ITEMS) ? axApi.ARTIFICER_TINKER_ITEMS : [];
    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(filteredPlans.length / colsPerRow));
    const sideRows = Math.ceil(Math.min(16, tinkers.length) / 2);

    const W = 1680;
    const H = Math.max(1180, 470 + centerRows * 102, 430 + sideRows * 90);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    addNode({
      id: "art_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: artAccess.ok ? "reached" : "pending",
      icon: "⚙️", badge: `Nv.${artLvl}`,
      shortLabel: "Artífice 5.5e",
      title: `Oficina de Artífice (Nível ${artLvl})`,
      subtitle: `Planos Conhecidos: ${knownIds.size}/${lim.knownMax} • Replicados Ativos: ${activeIds.length}/${lim.activeMax}`,
      desc: "Explore os 55 Planos de Replicação no tronco central (planos acima do seu nível aparecem bloqueados 🔒), crie itens de Funileiro à esquerda ou role Elixires à direita."
    });

    // RAMO ESQUERDO: FUNILEIRO MÁGICO (31 ITENS)
    const tinkHub = addNode({
      id: "art_tink_hub",
      x: 405, y: hubY, r: 24, bough: "tinker", status: artAccess.ok ? "reached" : "future",
      icon: "🔧", badge: `${tinkers.length}`,
      shortLabel: "Funileiro (31)",
      title: `Funileiro Mágico (${tinkers.length} itens mundanos)`,
      subtitle: "Criados instantaneamente • Duram até o próximo Descanso Longo",
      desc: "Clique em qualquer ferramenta/item ligado para materializá-lo na mochila."
    });
    edges.push({
      fromId: "art_root",
      toId: tinkHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${tinkHub.x} ${tinkHub.y}`,
      bough: "tinker",
      state: artAccess.ok ? "active" : "future"
    });

    tinkers.slice(0, 16).forEach((itName, idx) => {
      const tx = Math.max(92, 340 - (idx % 2) * 158);
      const ty = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 90);
      const tn = addNode({
        id: `atink_${idx}`,
        x: tx, y: ty, r: 14, bough: "tinker",
        status: artAccess.ok ? "reached" : "future",
        icon: artAccess.ok ? "🔧" : "🔒",
        shortLabel: hub.trunc(itName, 14),
        title: `Funileiro: ${itName}`,
        subtitle: "Item mundano temporário (Artífice 5.5e)",
        desc: "Materializa este item no Inventário sem custo de ouro (desaparece ao fim do próximo Descanso Longo).",
        actionsHtml: `<button type="button" class="btn btn-emerald btn-sm" data-svg-tinker="${hub.esc(itName)}" ${!artAccess.ok ? "disabled" : ""}>🔧 Criar na Mochila</button>`
      });
      addEdge(tinkHub, tn, "tinker", artAccess.ok ? "active" : "future", "organic");
    });

    // TRONCO CENTRAL: TODOS OS 55 PLANOS DE REPLICAÇÃO (COM BLOQUEADOS 🔒)
    const planHub = addNode({
      id: "art_plan_hub",
      x: 840, y: hubY, r: 25, bough: "plans", status: artLvl >= 2 || hub.isGm() ? "reached" : "future",
      icon: "✨", badge: `${activeIds.length}/${lim.activeMax}`,
      shortLabel: `Planos (${filteredPlans.length})`,
      title: `Planos de Replicação (${knownIds.size}/${lim.knownMax} conhecidos • ${activeIds.length}/${lim.activeMax} ativos)`,
      subtitle: "Filtre por nível mínimo na barra superior",
      desc: "Planos ativos brilham em destaque; planos de níveis futuros aparecem bloqueados com 🔒."
    });
    edges.push({
      fromId: "art_root",
      toId: planHub.id,
      d: `M 840 ${H - 18} L 840 ${planHub.y}`,
      bough: "plans",
      state: artLvl >= 2 || hub.isGm() ? "active" : "future"
    });

    const colXs = [590, 755, 925, 1090];
    let prevAnchor = planHub;

    for (let rIdx = 0; rIdx < centerRows; rIdx++) {
      const rowItems = filteredPlans.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 102);

      const spine = addNode({
        id: `aspine_${rIdx}`, x: 840, y: rowY + 34, r: 7, bough: "plans",
        status: artLvl >= 2 || hub.isGm() ? "reached" : "future",
        icon: "", shortLabel: "", title: `Ramo de Planos ${rIdx + 1}`, desc: "Planos de Replicação conectados."
      });
      addEdge(prevAnchor, spine, "plans", artLvl >= 2 || hub.isGm() ? "active" : "future", "vertical");

      rowItems.forEach((p, cIdx) => {
        const px = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const py = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const isKnown = knownIds.has(p.id);
        const isActive = activeIds.includes(p.id);
        const isElig = artLvl >= p.minLvl || hub.isGm();

        const status = isActive ? "current" : (isKnown ? "reached" : (isElig ? "pending" : "future"));
        const statusLabel = isActive ? "✓ Replicado Ativo" : (isKnown ? "Conhecido" : (isElig ? "Elegível p/ Aprender" : `🔒 Artífice Nv.${p.minLvl}+`));

        const pn = addNode({
          id: `aplan_${p.id}`,
          x: px, y: py, r: isActive ? 18 : (isKnown ? 15 : 13), bough: "plans",
          status, statusLabel,
          icon: !isElig ? "🔒" : (isActive ? "★" : (isKnown ? "⚙️" : "+")),
          badge: `Nv.${p.minLvl}`,
          shortLabel: hub.trunc(p.name, 14),
          title: p.name,
          subtitle: `Requisito: Artífice Nv. ${p.minLvl}+${p.attune ? " • Exige Sintonização" : ""}`,
          desc: p.capacityKg
            ? `Capacidade dobrada da mesa: ${p.capacityKg} kg! Ativar este plano cria automaticamente o recipiente extradimensional no seu Inventário.`
            : "Plano de Replicação de Item Mágico oficial do Artífice 5.5e.",
          actionsHtml: !isElig ? "" : (isKnown ? `
            <button type="button" class="btn btn-sm ${isActive ? "btn-emerald" : "btn-gold"}" data-svg-ptoggle="${hub.esc(p.id)}" ${!artAccess.ok ? "disabled" : ""}>${isActive ? "✓ Desativar" : "⚡ Replicar"}</button>
            <button type="button" class="btn btn-ink btn-sm" data-svg-pforget="${hub.esc(p.id)}">✕ Esquecer</button>` : `
            <button type="button" class="btn btn-gold btn-sm" data-svg-plearn="${hub.esc(p.id)}" ${(!hub.isGm() && knownIds.size >= lim.knownMax) ? "disabled" : ""}>+ Aprender Plano</button>`)
        });
        addEdge(spine, pn, "plans", isActive ? "active" : (isKnown ? "pending" : "future"), "organic");
      });

      prevAnchor = spine;
    }

    // RAMO DIREITO: ELIXIR EXPERIMENTAL (ALQUIMISTA 1d6)
    const elxHub = addNode({
      id: "art_elx_hub",
      x: 1275, y: hubY, r: 24, bough: "elixir",
      status: artLvl >= 3 || hub.isGm() ? "reached" : "future",
      statusLabel: artLvl >= 3 || hub.isGm() ? "Alquimista" : "🔒 Artífice Nv.3+",
      icon: artLvl >= 3 || hub.isGm() ? "🧪" : "🔒", badge: "1d6",
      shortLabel: "Elixir 1d6",
      title: "Elixir Experimental (Artífice Alquimista)",
      subtitle: "Rola 1d6 na tabela oficial e adiciona o frasco ao Cinto",
      desc: "Cria elixires de Cura, Velocidade, Resiliência, Ousadia, Voo ou Transformação.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-elixir="1" ${!artAccess.ok ? "disabled" : ""}>🎲 Rolar Elixir (1d6)</button>`
    });
    edges.push({
      fromId: "art_root",
      toId: elxHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${elxHub.x} ${elxHub.y}`,
      bough: "elixir",
      state: artLvl >= 3 || hub.isGm() ? "active" : "future"
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">PLANOS (${allPlans.length}):</span>
        ${["all", "2", "6", "10", "14"].map((t) => `
          <button type="button" class="st-hud-btn ${svgPlanTier === t ? "active" : ""}" data-svg-ptier="${t}">${t === "all" ? `Todos (${allPlans.length})` : `Nv. ${t}+`}</button>`).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_artifice_${prof.id || "hero"}_${svgPlanTier}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "tinker", label: "Funileiro",    shortLabel: "Funileiro", icon: "🔧", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: tinkers.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "plans",  label: "55 Planos",    shortLabel: "Planos",    icon: "⚙️", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: activeIds.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "elixir", label: "Alquimista",   shortLabel: "Elixir",    icon: "🧪", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: "1d6", labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado por Nível</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn active" data-svg-axmode="artifice">⚙️ Artífice (Nv.${artLvl})</button>
        <button type="button" class="st-hud-btn" data-svg-axmode="xama">🍃 Xamã (Nv.${xamaLvl})</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-axlock="1">🔒 Bloqueados</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-svg-axmode]").forEach((b) => { b.onclick = () => { subMode = b.dataset.svgAxmode; hub.playSfx("click"); hub.render(prof); }; });
        shellEl.querySelectorAll("[data-svg-ptier]").forEach((b) => { b.onclick = () => { svgPlanTier = b.dataset.svgPtier; hub.playSfx("click"); hub.render(prof); }; });
        const bl = shellEl.querySelector("[data-svg-axlock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        inspEl.querySelectorAll("[data-svg-tinker]").forEach((b) => {
          b.onclick = () => {
            if (!st) return;
            const nm = b.dataset.svgTinker;
            st.addItemToInventory({ name: `${nm} (Funileiro)`, category: "quest", qty: 1, weightKg: 0.25, valuePo: 0, containerId: "cont_mochila", desc: "Funileiro Mágico (Artífice 5.5e — dura até Descanso Longo)." }, prof);
            st.save("bancada:artifice-tinker");
            hub.playSfx("anvil"); hub.appendLog(`🔧 Funileiro criou <strong>${hub.esc(nm)}</strong>.`, "log-hit"); hub.toast(`🔧 <strong>${hub.esc(nm)}</strong> criado!`); hub.refreshAll(prof);
          };
        });
        const bElx = inspEl.querySelector("[data-svg-elixir]");
        if (bElx) bElx.onclick = () => {
          const elx = axApi.rollExperimentalElixir();
          if (st) {
            st.addItemToInventory({ name: `Elixir Experimental: ${elx.name}`, category: "consumable", qty: 1, weightKg: 0.1, valuePo: 0, containerId: "cont_cinto", desc: `[1d6=${elx.d6}] ${elx.effect}` }, prof);
            st.save("bancada:artifice-elixir");
          }
          hub.playSfx("herb"); const msg = `🧪 Elixir (1d6=${elx.d6}): <strong>${hub.esc(elx.name)}</strong> — ${hub.esc(elx.effect)}`;
          hub.appendLog(msg, "log-hit"); hub.toast(msg, 4500); hub.refreshAll(prof);
        };
        inspEl.querySelectorAll("[data-svg-plearn]").forEach((b) => {
          b.onclick = () => {
            const res = hubData.learnRecipe("artifice", b.dataset.svgPlearn, "Plano do Artífice", prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("unlock"); hub.appendLog(`⚙️ Aprendeu: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-ptoggle]").forEach((b) => {
          b.onclick = () => {
            const pid = b.dataset.svgPtoggle;
            const pl = axApi.PLANS_BY_ID && axApi.PLANS_BY_ID[pid];
            if (activeIds.includes(pid)) {
              prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
              syncBagOfHoldingContainer(prof, pl, false);
              hub.playSfx("click");
            } else {
              if (!hub.isGm() && activeIds.length >= lim.activeMax) { hub.playSfx("jam"); hub.toast(`⚠️ Limite de ${lim.activeMax} Plano(s) ativo(s).`); return; }
              prof.character.replicatedPlanIds.push(pid);
              syncBagOfHoldingContainer(prof, pl, true);
              hub.playSfx("unlock"); hub.appendLog(`⚙️ Replicou <strong>${hub.esc(pl ? pl.name : pid)}</strong>.`, "log-hit");
            }
            if (st) { st.save("bancada:artifice-plan-toggle"); if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "bancada:artifice-plan-toggle"); }
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-pforget]").forEach((b) => {
          b.onclick = () => {
            const pid = b.dataset.svgPforget;
            const pl = axApi.PLANS_BY_ID && axApi.PLANS_BY_ID[pid];
            hubData.forgetRecipe("artifice", pid, prof);
            prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
            syncBagOfHoldingContainer(prof, pl, false);
            if (st) st.save("bancada:artifice-plan-forget");
            hub.playSfx("click"); hub.refreshAll(prof);
          };
        });
      }
    });
  }

  function renderXamaSVG(prof, stageEl, svgEngine, hub, hubData, axApi, herbApi, artLvl, xamaLvl) {
    const xamaAccess = hub.isGm() ? { ok: true, hasProf: true, hasPhys: true, reasons: [] } : axApi.checkShamanHerbsAccess(prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allCasts = Array.isArray(axApi.SHAMAN_HERB_CASTS) ? axApi.SHAMAN_HERB_CASTS : [];
    const eligibleIds = new Set((axApi.getEligibleShamanCasts(prof) || []).map((c) => c.id));
    const castsToShow = allCasts.filter((c) => eligibleIds.has(c.id) || svgShowLocked);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(castsToShow.length / colsPerRow));
    const W = 1680;
    const H = Math.max(1180, 470 + centerRows * 102);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    addNode({
      id: "xama_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: xamaAccess.ok ? "reached" : "pending",
      icon: "🍃", badge: `Nv.${xamaLvl}`,
      shortLabel: "Totem Xamã",
      title: `Ritos & Conjurações do Xamã (Nível ${xamaLvl})`,
      subtitle: `${eligibleIds.size}/${allCasts.length} Conjurações Herbáceas liberadas`,
      desc: "Prepare conjurações herbáceas no tronco central (níveis futuros aparecem bloqueados 🔒), puxe cartas do Tarô à esquerda ou invoque os 6 Orixás à direita."
    });

    // RAMO ESQUERDO: TARÔ DOS 22 ARCANOS
    const tarHub = addNode({
      id: "xama_tarot_hub",
      x: 410, y: hubY, r: 24, bough: "tarot", status: "reached",
      icon: "🃏", badge: "22",
      shortLabel: "Tarô (22)",
      title: "Tarô dos 22 Arcanos Maiores (Apostador Sombrio)",
      subtitle: "Sorteio CSPRNG com presságio",
      desc: "Puxe uma carta dos 22 Arcanos Maiores para orientar o destino em mesa.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-tarot="1">🎲 Puxar Carta do Tarô</button>`
    });
    edges.push({
      fromId: "xama_root", toId: tarHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${tarHub.x} ${tarHub.y}`,
      bough: "tarot", state: "active"
    });

    // TRONCO CENTRAL: TODAS AS 30 CONJURAÇÕES HERBÁCEAS (LIBERADAS + BLOQUEADAS 🔒)
    const castHub = addNode({
      id: "xama_cast_hub",
      x: 840, y: hubY, r: 25, bough: "casts", status: eligibleIds.size ? "reached" : "future",
      icon: "🍃", badge: `${eligibleIds.size}/${allCasts.length}`,
      shortLabel: "30 Conjurações",
      title: `Conjurações Herbáceas (${eligibleIds.size}/${allCasts.length})`,
      subtitle: "Consome Ramos reais da bolsa",
      desc: "Conjurações acima do seu nível de Xamã aparecem bloqueadas (🔒)."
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
        const canPrep = isElig && xamaAccess.ok && stock.ok;

        const cn = addNode({
          id: `xcast_${c.id}`,
          x: cx, y: cy, r: canPrep ? 17 : 14, bough: "casts",
          status: !isElig ? "future" : (canPrep ? "reached" : "pending"),
          statusLabel: !isElig ? `🔒 Xamã Nv.${c.minLvl}+` : (canPrep ? "✓ Pronta" : "Faltam Ramos"),
          icon: !isElig ? "🔒" : (canPrep ? "🍃" : "○"),
          badge: `Nv.${c.minLvl}`,
          shortLabel: hub.trunc(c.name, 14),
          title: c.name,
          subtitle: `Xamã Nv. ${c.minLvl}+ • 🌿 ${fmtIng(c.ingredients)}`,
          desc: isElig
            ? (stock.ok ? "Pronta para preparar consumindo os ramos indicados." : `Faltam Ramos: ${stock.missing.join(", ")}`)
            : `Bloqueada — Desbloqueia ao atingir Xamã Nível ${c.minLvl}.`,
          actionsHtml: isElig
            ? `<button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-svg-xprep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>🍃 Preparar Conjuração</button>`
            : ""
        });
        addEdge(spine, cn, "casts", canPrep ? "active" : (isElig ? "pending" : "future"), "organic");
      });

      prevAnchor = spine;
    }

    // RAMO DIREITO: POSSESSÃO DOS 6 ORIXÁS (1d6)
    const oriHub = addNode({
      id: "xama_ori_hub",
      x: 1270, y: hubY, r: 24, bough: "orixas", status: "reached",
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

    (axApi.ORIXA_POSSESSIONS || []).forEach((o, idx) => {
      const ox = Math.min(W - 95, 1335 + (idx % 2) * 155);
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

    svgEngine.mount(stageEl, {
      treeId: `bancada_xama_${prof.id || "hero"}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "tarot",  label: "Tarô (22)",      shortLabel: "Tarô",       icon: "🃏", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: 22, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "casts",  label: "30 Conjurações", shortLabel: "Herbáceas",  icon: "🍃", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: eligibleIds.size, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "orixas", label: "6 Orixás",       shortLabel: "Orixás",     icon: "✨", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: 6, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado por Nível</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-svg-axmode="artifice">⚙️ Artífice (Nv.${artLvl})</button>
        <button type="button" class="st-hud-btn active" data-svg-axmode="xama">🍃 Xamã (Nv.${xamaLvl})</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-axlock="1">🔒 Bloqueados</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-svg-axmode]").forEach((b) => { b.onclick = () => { subMode = b.dataset.svgAxmode; hub.playSfx("click"); hub.render(prof); }; });
        const bl = shellEl.querySelector("[data-svg-axlock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        const bT = inspEl.querySelector("[data-svg-tarot]");
        if (bT) bT.onclick = () => {
          const card = axApi.rollTarotCard();
          hub.playSfx("dice"); const msg = `🃏 Tarô (#${card.n}): <strong>${hub.esc(card.name)}</strong> — ${hub.esc(card.meaning)}`;
          hub.appendLog(msg, "log-hit"); hub.toast(msg, 5000);
        };
        const bO = inspEl.querySelector("[data-svg-orixa]");
        if (bO) bO.onclick = () => {
          const r = axApi.rollOrixaPossession();
          hub.playSfx("unlock"); const msg = `✨ Possessão (1d6=${r.d6} • ${r.hours}h): <strong>${hub.esc(r.name)}</strong> — ${hub.esc(r.effect)}`;
          hub.appendLog(msg, "log-hit"); hub.toast(msg, 5000);
        };
        inspEl.querySelectorAll("[data-svg-xprep]").forEach((b) => {
          b.onclick = () => {
            const res = axApi.prepareShamanHerbCast(b.dataset.svgXprep, prof, { useBrownWildcard });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("herb"); hub.appendLog(hub.esc(res.summary), "log-hit"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
          };
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ORIGINAL PRESERVADO)
     -------------------------------------------------------------------------- */
  function renderArtificeXamaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const axApi = global.LIVRO_ALMA_ARTIFICE_XAMA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !axApi) { leftEl.innerHTML = `<div class="muted-note">Motor Artífice &amp; Xamã não carregado.</div>`; rightEl.innerHTML = ""; return; }

    const artLvl = hubData.getClassLevel(prof, "artifice");
    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const effectiveMode = subMode === "auto" ? (xamaLvl >= 1 && artLvl === 0 ? "xama" : "artifice") : subMode;

    if (effectiveMode === "artifice") {
      if (rightTitleEl) rightTitleEl.textContent = "⚙️ Planos de Replicação Conhecidos (Artífice 5.5e)";
      renderArtificeMode(prof, access, leftEl, rightEl, hub, hubData, axApi, st, artLvl, xamaLvl);
    } else {
      if (rightTitleEl) rightTitleEl.textContent = "🍃 Conjurações Herbáceas do Xamã (30)";
      renderXamaMode(prof, access, leftEl, rightEl, hub, hubData, axApi, herbApi, artLvl, xamaLvl);
    }
  }

  function renderModeSwitchHtml(mode, artLvl, xamaLvl) {
    return `
      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${mode === "artifice" ? "active" : ""}" id="btn-ax-mode-art">⚙️ Artífice (${artLvl > 0 ? `Nv.${artLvl}` : "—"})</button>
        <button type="button" class="seg-btn ${mode === "xama" ? "active" : ""}" id="btn-ax-mode-xama">🍃 Xamã (${xamaLvl > 0 ? `Nv.${xamaLvl}` : "—"})</button>
      </div>`;
  }

  function bindModeSwitch(leftEl, hub, prof) {
    const bA = leftEl.querySelector("#btn-ax-mode-art");
    const bX = leftEl.querySelector("#btn-ax-mode-xama");
    if (bA) bA.onclick = () => { subMode = "artifice"; hub.playSfx("click"); hub.render(prof); };
    if (bX) bX.onclick = () => { subMode = "xama"; hub.playSfx("click"); hub.render(prof); };
  }

  function renderArtificeMode(prof, access, leftEl, rightEl, hub, hubData, axApi, st, artLvl, xamaLvl) {
    hubData.ensureKnownRecipes("artifice", prof);
    const artAccess = hub.isGm() ? { ok: true, hasProf: true, hasPhys: true, reasons: [] } : axApi.checkArtificerAccess(prof);
    const lim = axApi.getArtificerPlansLimit(prof);
    const knownIds = new Set(hubData.getKnownRecipes("artifice", prof));
    const eligible = axApi.getEligibleArtificerPlans(prof);
    const knownPlans = axApi.ARTIFICER_PLANS.filter((p) => knownIds.has(p.id));
    const unknownPlans = eligible.filter((p) => !knownIds.has(p.id));

    if (!Array.isArray(prof.character.replicatedPlanIds)) prof.character.replicatedPlanIds = [];
    const activeIds = prof.character.replicatedPlanIds;
    if (unknownPlans.length && !unknownPlans.some((p) => p.id === selectedLearnPlanId)) selectedLearnPlanId = unknownPlans[0].id;

    leftEl.innerHTML = `
      ${renderModeSwitchHtml("artifice", artLvl, xamaLvl)}
      ${hub.renderLockNotice(artAccess)}
      <div class="box-header">
        <span class="mini-label">⚙️ Replicar Item Mágico</span>
        <div class="tag-list">
          <span class="badge badge-steel">Conhecidos: ${knownPlans.length}/${lim.knownMax}</span>
          <span class="badge badge-emerald">Ativos: ${activeIds.length}/${lim.activeMax}</span>
        </div>
      </div>

      ${unknownPlans.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <select id="ax-plan-learn" name="artificePlanLearn" style="width:100%;">
            ${unknownPlans.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedLearnPlanId ? "selected" : ""}>[Nv.${p.minLvl}] ${hub.esc(p.name)}</option>`).join("")}
          </select>
          <div style="margin-top:0.35rem;"><button type="button" id="btn-ax-learn-plan" class="btn btn-gold btn-sm" ${(!hub.isGm() && knownPlans.length >= lim.knownMax) ? "disabled" : ""}>+ Aprender Plano</button></div>
        </div>` : ""}

      <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🔧 Funileiro Mágico (31)</strong><span class="badge badge-ink">Desc. Longo</span></div>
        <div class="inline-controls wrap">
          <select id="ax-tinker-sel" name="artificeTinkerItem" style="flex:1;">${axApi.ARTIFICER_TINKER_ITEMS.map((it) => `<option value="${hub.esc(it)}" ${it === selectedTinkerItem ? "selected" : ""}>${hub.esc(it)}</option>`).join("")}</select>
          <button type="button" id="btn-ax-tinker" class="btn btn-emerald btn-sm" ${!artAccess.ok ? "disabled" : ""}>🔧 Criar</button>
        </div>
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane);">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🧪 Elixir Experimental</strong><button type="button" id="btn-ax-elixir" class="btn btn-arcane btn-sm" ${!artAccess.ok ? "disabled" : ""}>🎲 1d6</button></div>
      </div>`;

    bindModeSwitch(leftEl, hub, prof);
    const selP = leftEl.querySelector("#ax-plan-learn");
    if (selP) selP.onchange = (e) => { selectedLearnPlanId = e.target.value; };
    const btnLp = leftEl.querySelector("#btn-ax-learn-plan");
    if (btnLp) btnLp.onclick = () => {
      const res = hubData.learnRecipe("artifice", selectedLearnPlanId, "Plano do Artífice", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`⚙️ Aprendeu Plano: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    leftEl.querySelector("#ax-tinker-sel").onchange = (e) => { selectedTinkerItem = e.target.value; };
    leftEl.querySelector("#btn-ax-tinker").onclick = () => {
      if (!st) return;
      st.addItemToInventory({ name: `${selectedTinkerItem} (Funileiro)`, category: "quest", qty: 1, weightKg: 0.25, valuePo: 0, containerId: "cont_mochila", desc: "Funileiro Mágico (Artífice 5.5e)." }, prof);
      st.save("bancada:artifice-tinker");
      hub.playSfx("anvil"); hub.appendLog(`🔧 Funileiro criou <strong>${hub.esc(selectedTinkerItem)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    leftEl.querySelector("#btn-ax-elixir").onclick = () => {
      const elx = axApi.rollExperimentalElixir();
      if (st) { st.addItemToInventory({ name: `Elixir Experimental: ${elx.name}`, category: "consumable", qty: 1, weightKg: 0.1, valuePo: 0, containerId: "cont_cinto", desc: `[1d6=${elx.d6}] ${elx.effect}` }, prof); st.save("bancada:artifice-elixir"); }
      hub.playSfx("herb"); const msg = `🧪 Elixir (1d6=${elx.d6}): <strong>${hub.esc(elx.name)}</strong> — ${hub.esc(elx.effect)}`; hub.appendLog(msg, "log-hit"); hub.toast(msg, 4500); hub.refreshAll(prof);
    };

    rightEl.innerHTML = knownPlans.length ? `
      <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
        ${knownPlans.map((p) => {
          const isOn = activeIds.includes(p.id);
          return `
            <div class="feature-card" style="border-left-color:${isOn ? "var(--emerald)" : "var(--steel)"};">
              <div class="box-header" style="margin-bottom:0.15rem;">
                <strong>⚙️ ${hub.esc(p.name)} <small class="muted-note">(Nv.${p.minLvl}+)</small></strong>
                <div class="inline-controls">
                  <button type="button" class="btn btn-sm ${isOn ? "btn-emerald" : "btn-gold"}" data-ax-toggle="${hub.esc(p.id)}" ${!artAccess.ok ? "disabled" : ""}>${isOn ? "✓ Ativo" : "Replicar"}</button>
                  <button type="button" class="btn btn-ink btn-sm" data-ax-forget="${hub.esc(p.id)}">✕</button>
                </div>
              </div>
            </div>`;
        }).join("")}
      </div>` : `<div class="muted-note">Nenhum Plano conhecido ainda.</div>`;

    rightEl.querySelectorAll("[data-ax-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.axToggle;
        const pl = axApi.PLANS_BY_ID && axApi.PLANS_BY_ID[pid];
        if (activeIds.includes(pid)) { prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid); syncBagOfHoldingContainer(prof, pl, false); hub.playSfx("click"); }
        else {
          if (!hub.isGm() && activeIds.length >= lim.activeMax) { hub.playSfx("jam"); hub.toast(`⚠️ Limite de ${lim.activeMax} Plano(s) ativo(s).`); return; }
          prof.character.replicatedPlanIds.push(pid); syncBagOfHoldingContainer(prof, pl, true); hub.playSfx("unlock");
        }
        if (st) { st.save("bancada:artifice-plan-toggle"); if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "bancada:artifice-plan-toggle"); }
        hub.refreshAll(prof);
      };
    });
    rightEl.querySelectorAll("[data-ax-forget]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.axForget;
        const pl = axApi.PLANS_BY_ID && axApi.PLANS_BY_ID[pid];
        hubData.forgetRecipe("artifice", pid, prof);
        prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
        syncBagOfHoldingContainer(prof, pl, false);
        if (st) st.save("bancada:artifice-plan-forget");
        hub.playSfx("click"); hub.refreshAll(prof);
      };
    });
  }

  function renderXamaMode(prof, access, leftEl, rightEl, hub, hubData, axApi, herbApi, artLvl, xamaLvl) {
    const xamaAccess = hub.isGm() ? { ok: true, hasProf: true, hasPhys: true, reasons: [] } : axApi.checkShamanHerbsAccess(prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const casts = axApi.getEligibleShamanCasts(prof);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    leftEl.innerHTML = `
      ${renderModeSwitchHtml("xama", artLvl, xamaLvl)}
      ${hub.renderLockNotice(xamaAccess)}
      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🃏 Tarô dos 22 Arcanos</strong><button type="button" id="btn-ax-tarot" class="btn btn-arcane btn-sm">🎲 Puxar</button></div>
      </div>
      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>✨ Possessão dos Orixás (1d6)</strong><button type="button" id="btn-ax-orixa" class="btn btn-gold btn-sm">🎲 Rolar</button></div>
        <div style="font-size:0.75rem;">${axApi.ORIXA_POSSESSIONS.map((o) => `<div><strong>${o.d6}. ${hub.esc(o.name)}:</strong> ${hub.esc(o.effect)}</div>`).join("")}</div>
      </div>`;

    bindModeSwitch(leftEl, hub, prof);
    leftEl.querySelector("#btn-ax-tarot").onclick = () => { const c = axApi.rollTarotCard(); hub.playSfx("dice"); const msg = `🃏 Tarô (#${c.n}): <strong>${hub.esc(c.name)}</strong> — ${hub.esc(c.meaning)}`; hub.appendLog(msg, "log-hit"); hub.toast(msg, 5000); };
    leftEl.querySelector("#btn-ax-orixa").onclick = () => { const r = axApi.rollOrixaPossession(); hub.playSfx("unlock"); const msg = `✨ Possessão (1d6=${r.d6} • ${r.hours}h): <strong>${hub.esc(r.name)}</strong> — ${hub.esc(r.effect)}`; hub.appendLog(msg, "log-hit"); hub.toast(msg, 5000); };

    const q = hubData.norm(shamanSearch);
    const filtered = casts.filter((c) => (!q || hubData.norm(c.name).includes(q)) && (!shamanOnlyPrep || hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard }).ok));

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="ax-xama-search" name="xamaHerbSearch" placeholder="🔍 Filtrar conjurações..." value="${hub.esc(shamanSearch)}">
        <label class="check-pill" for="ax-xama-only-prep"><input type="checkbox" id="ax-xama-only-prep" ${shamanOnlyPrep ? "checked" : ""}><span>Ramos OK</span></label>
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((c) => {
            const stock = hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard });
            const canPrep = xamaAccess.ok && stock.ok;
            return `
              <div class="feature-card" style="border-left-color:${stock.ok ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>🍃 ${hub.esc(c.name)} <small class="muted-note">(Nv.${c.minLvl}+)</small></strong>
                  <button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-xama-prep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>🍃 Preparar</button>
                </div>
                <div class="muted-note" style="font-size:0.75rem;">🌿 ${hub.esc(fmtIng(c.ingredients))}</div>
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma Conjuração disponível neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#ax-xama-search", (v) => { shamanSearch = v; }, prof);
    const chkPrep = rightEl.querySelector("#ax-xama-only-prep");
    if (chkPrep) chkPrep.onchange = (e) => { shamanOnlyPrep = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-xama-prep]").forEach((btn) => {
      btn.onclick = () => {
        const res = axApi.prepareShamanHerbCast(btn.dataset.xamaPrep, prof, { useBrownWildcard });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("herb"); hub.appendLog(hub.esc(res.summary), "log-hit"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("artifice", renderArtificeXamaUI);
  hubUi.registerSvgRenderer("artifice", renderArtificeXamaSVG);
})(window);
