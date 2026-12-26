/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5C: BANCADA 8 — ARTÍFICE (SVG & BLOCOS)
   Arquivo: js/ui/bancadas/artifice-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/artifice.js (LIVRO_ALMA_ARTIFICE)
   Recursos:
     - 55 Planos de Replicação (incl. Mochila de Carga 450 kg sincronizada)
     - Todos os 31 Itens de Funileiro Mágico disponíveis em SVG e Blocos
     - 6 Elixires Experimentais do Alquimista (1d6) com nós e log na Central
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let svgPlanTier = "all"; // "all" | "2" | "6" | "10" | "14"
  let svgShowLocked = true;
  let selectedLearnPlanId = "";
  let selectedTinkerItem = "Tocha";
  let planSearch = "";

  function getArtApi() {
    return global.LIVRO_ALMA_ARTIFICE || global.LIVRO_ALMA_ARTIFICE_XAMA || null;
  }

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
        icon: "🎒",
        capacityKg: Number(planObj.capacityKg) || 450,
        weightKg: 7.5,
        weightless: false,
        extradimensional: true,
        carried: true
      });
    } else if (!activated) {
      const idx = prof.inventory.containers.findIndex((c) => c && c.id === contId);
      if (idx >= 0) {
        prof.inventory.containers.splice(idx, 1);
        (prof.inventory.items || []).forEach((it) => { if (it && it.containerId === contId) it.containerId = "cont_mochila"; });
      }
    }
  }

  function createTinkerItem(itemName, prof, st, hub) {
    if (!st || !itemName) return;
    st.addItemToInventory({
      name: `${itemName} (Funileiro)`,
      category: "quest",
      qty: 1,
      weightKg: 0.25,
      valuePo: 0,
      containerId: "cont_mochila",
      desc: "Funileiro Mágico (Artífice 5.5e — dura até o próximo Descanso Longo)."
    }, prof);
    st.save("bancada:artifice-tinker");
    hub.playSfx("anvil");
    hub.appendLog(`🔧 Funileiro criou <strong>${hub.esc(itemName)}</strong>.`, "log-hit");
    hub.toast(`🔧 <strong>${hub.esc(itemName)}</strong> criado na mochila!`);
    hub.refreshAll(prof);
  }

  function rollElixirAction(prof, artApi, st, hub) {
    const elx = artApi.rollExperimentalElixir();
    if (st) {
      st.addItemToInventory({
        name: `Elixir Experimental: ${elx.name}`,
        category: "consumable",
        qty: 1,
        weightKg: 0.1,
        valuePo: 0,
        containerId: "cont_cinto",
        desc: `[1d6=${elx.d6}] ${elx.effect}`
      }, prof);
      st.save("bancada:artifice-elixir");
    }
    hub.playSfx("herb");
    const msg = `🧪 Elixir Experimental (1d6=${elx.d6}): <strong>${hub.esc(elx.name)}</strong> — ${hub.esc(elx.effect)}`;
    hub.appendLog(msg, "log-hit");
    hub.toast(msg, 4500);
    hub.refreshAll(prof);
  }

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (55 PLANOS + 31 FUNILEIRO + 6 ELIXIRES)
     -------------------------------------------------------------------------- */
  function renderArtificeSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const artApi = getArtApi();
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !artApi) {
      stageEl.innerHTML = `<div class="muted-note">Motor do Artífice não carregado.</div>`;
      return;
    }

    hubData.ensureKnownRecipes("artifice", prof);
    const artLvl = hubData.getClassLevel(prof, "artifice");
    const lim = artApi.getArtificerPlansLimit(prof);
    const knownIds = new Set(hubData.getKnownRecipes("artifice", prof));
    if (!Array.isArray(prof.character.replicatedPlanIds)) prof.character.replicatedPlanIds = [];
    const activeIds = prof.character.replicatedPlanIds;

    const allPlans = Array.isArray(artApi.ARTIFICER_PLANS) ? artApi.ARTIFICER_PLANS : [];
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

    const tinkers = Array.isArray(artApi.ARTIFICER_TINKER_ITEMS) ? artApi.ARTIFICER_TINKER_ITEMS : [];
    const elixirs = Array.isArray(artApi.ALCHEMIST_ELIXIRS) ? artApi.ALCHEMIST_ELIXIRS : [];

    const colsPerRow = 4;
    const centerRows = Math.max(2, Math.ceil(filteredPlans.length / colsPerRow));
    const leftRows = Math.max(2, Math.ceil(tinkers.length / 2));
    const rightRows = Math.max(2, Math.ceil(elixirs.length / 2));

    const W = 1680;
    const H = Math.max(1200, 470 + centerRows * 102, 430 + Math.max(leftRows, rightRows) * 86);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DA OFICINA DO ARTÍFICE
    addNode({
      id: "art_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "⚙️", badge: `Nv.${artLvl}`,
      shortLabel: "Artífice 5.5e",
      title: `Bancada do Artífice (Nível ${artLvl})`,
      subtitle: `Planos Conhecidos: ${knownIds.size}/${lim.knownMax} • Replicados Ativos: ${activeIds.length}/${lim.activeMax}`,
      desc: "Gerencie todos os 55 Planos de Replicação no tronco central (planos futuros aparecem bloqueados 🔒), crie qualquer um dos 31 itens de Funileiro à esquerda ou role Elixires Experimentais (1d6) à direita."
    });

    // RAMO ESQUERDO: TODOS OS 31 ITENS DE FUNILEIRO MÁGICO
    const tinkHub = addNode({
      id: "art_tink_hub",
      x: 405, y: hubY, r: 24, bough: "tinker", status: access.ok ? "reached" : "future",
      icon: "🔧", badge: `${tinkers.length}`,
      shortLabel: `Funileiro (${tinkers.length})`,
      title: `Funileiro Mágico (${tinkers.length} itens mundanos)`,
      subtitle: "Criados instantaneamente • Duram até o próximo Descanso Longo",
      desc: "Todos os 31 itens oficiais de Funileiro Mágico estão disponíveis acima — clique em qualquer nó para materializar direto na mochila."
    });
    edges.push({
      fromId: "art_root",
      toId: tinkHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${tinkHub.x} ${tinkHub.y}`,
      bough: "tinker",
      state: access.ok ? "active" : "future"
    });

    tinkers.forEach((itName, idx) => {
      const tx = Math.max(92, 345 - (idx % 2) * 165);
      const ty = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 84);
      const tn = addNode({
        id: `atink_${idx}`,
        x: tx, y: ty, r: 14, bough: "tinker",
        status: access.ok ? "reached" : "future",
        icon: access.ok ? "🔧" : "🔒",
        shortLabel: hub.trunc(itName, 14),
        title: `Funileiro: ${itName}`,
        subtitle: "Item mundano temporário (Artífice 5.5e)",
        desc: "Materializa este item no Inventário sem custo de ouro (desaparece ao fim do próximo Descanso Longo).",
        actionsHtml: `<button type="button" class="btn btn-emerald btn-sm" data-svg-tinker="${hub.esc(itName)}" ${!access.ok ? "disabled" : ""}>🔧 Criar na Mochila</button>`
      });
      addEdge(tinkHub, tn, "tinker", access.ok ? "active" : "future", "organic");
    });

    // TRONCO CENTRAL: TODOS OS 55 PLANOS DE REPLICAÇÃO
    const planHub = addNode({
      id: "art_plan_hub",
      x: 840, y: hubY, r: 25, bough: "plans", status: artLvl >= 2 || hub.isGm() ? "reached" : "future",
      icon: "✨", badge: `${activeIds.length}/${lim.activeMax}`,
      shortLabel: `Planos (${filteredPlans.length})`,
      title: `Planos de Replicação (${knownIds.size}/${lim.knownMax} conhecidos • ${activeIds.length}/${lim.activeMax} ativos)`,
      subtitle: "Filtre por nível mínimo na barra superior",
      desc: "Planos replicados ativos brilham em destaque; planos acima do seu nível aparecem bloqueados com 🔒."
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
            <button type="button" class="btn btn-sm ${isActive ? "btn-emerald" : "btn-gold"}" data-svg-ptoggle="${hub.esc(p.id)}" ${!access.ok ? "disabled" : ""}>${isActive ? "✓ Desativar" : "⚡ Replicar"}</button>
            <button type="button" class="btn btn-ink btn-sm" data-svg-pforget="${hub.esc(p.id)}">✕ Esquecer</button>` : `
            <button type="button" class="btn btn-gold btn-sm" data-svg-plearn="${hub.esc(p.id)}" ${(!hub.isGm() && knownIds.size >= lim.knownMax) ? "disabled" : ""}>+ Aprender Plano</button>`)
        });
        addEdge(spine, pn, "plans", isActive ? "active" : (isKnown ? "pending" : "future"), "organic");
      });

      prevAnchor = spine;
    }

    // RAMO DIREITO: ELIXIR EXPERIMENTAL (ALQUIMISTA 1d6 + OS 6 RESULTADOS)
    const elxUnlocked = artLvl >= 3 || hub.isGm();
    const elxHub = addNode({
      id: "art_elx_hub",
      x: 1275, y: hubY, r: 24, bough: "elixir",
      status: elxUnlocked ? "reached" : "future",
      statusLabel: elxUnlocked ? "Alquimista" : "🔒 Artífice Nv.3+",
      icon: elxUnlocked ? "🧪" : "🔒", badge: "1d6",
      shortLabel: "Elixir 1d6",
      title: "Elixir Experimental (Artífice Alquimista)",
      subtitle: "Rola 1d6 na tabela oficial e adiciona o frasco ao Cinto",
      desc: "Cria elixires de Cura, Agilidade, Resiliência, Ousadia, Voo ou Escolha livre.",
      actionsHtml: `<button type="button" class="btn btn-arcane btn-sm" data-svg-elixir="1" ${!access.ok ? "disabled" : ""}>🎲 Rolar Elixir (1d6)</button>`
    });
    edges.push({
      fromId: "art_root",
      toId: elxHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${elxHub.x} ${elxHub.y}`,
      bough: "elixir",
      state: elxUnlocked ? "active" : "future"
    });

    elixirs.forEach((elx, idx) => {
      const ex = Math.min(W - 95, 1340 + (idx % 2) * 155);
      const ey = Math.max(130, hubY - 125 - Math.floor(idx / 2) * 115);
      const en = addNode({
        id: `aelx_${elx.d6}`,
        x: ex, y: ey, r: 16, bough: "elixir",
        status: elxUnlocked ? "reached" : "future",
        icon: elxUnlocked ? String(elx.d6) : "🔒",
        badge: `d6:${elx.d6}`,
        shortLabel: hub.trunc(elx.name, 14),
        title: `${elx.d6}. Elixir: ${elx.name}`,
        subtitle: elxUnlocked ? "Elixir Experimental (Artífice Alquimista)" : "Bloqueado — Artífice Nv. 3+",
        desc: elx.effect || "",
        actionsHtml: elxUnlocked ? `<button type="button" class="btn btn-arcane btn-sm" data-svg-elixir="1" ${!access.ok ? "disabled" : ""}>🎲 Rolar Elixir (1d6)</button>` : ""
      });
      addEdge(elxHub, en, "elixir", elxUnlocked ? "active" : "future", "organic");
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
        { id: "tinker", label: "31 Funileiro", shortLabel: "Funileiro", icon: "🔧", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: tinkers.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "plans",  label: "55 Planos",    shortLabel: "Planos",    icon: "⚙️", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: activeIds.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "elixir", label: "Elixir 1d6",   shortLabel: "Elixir",    icon: "🧪", color: "#a855f7", glow: "#c084fc", dark: "#26103c", text: "#faf5ff", count: "1d6", labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado por Nível</span>`,
      extraTopControlsHtml: `<button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-artlock="1">🔒 Bloqueados</button>`,
      onBindExtraHud: (shellEl) => {
        shellEl.querySelectorAll("[data-svg-ptier]").forEach((b) => { b.onclick = () => { svgPlanTier = b.dataset.svgPtier; hub.playSfx("click"); hub.render(prof); }; });
        const bl = shellEl.querySelector("[data-svg-artlock]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        inspEl.querySelectorAll("[data-svg-tinker]").forEach((b) => {
          b.onclick = () => createTinkerItem(b.dataset.svgTinker, prof, st, hub);
        });
        inspEl.querySelectorAll("[data-svg-elixir]").forEach((b) => {
          b.onclick = () => rollElixirAction(prof, artApi, st, hub);
        });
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
            const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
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
            const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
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

  /* --------------------------------------------------------------------------
     2. MODO BLOCOS & LISTAS (ARTÍFICE 5.5e)
     -------------------------------------------------------------------------- */
  function renderArtificeUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const artApi = getArtApi();
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "⚙️ Planos de Replicação Conhecidos (Artífice 5.5e)";
    if (!hubData || !artApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor do Artífice não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("artifice", prof);
    const lim = artApi.getArtificerPlansLimit(prof);
    const knownIds = new Set(hubData.getKnownRecipes("artifice", prof));
    const eligible = artApi.getEligibleArtificerPlans(prof);
    const knownPlans = artApi.ARTIFICER_PLANS.filter((p) => knownIds.has(p.id));
    const unknownPlans = eligible.filter((p) => !knownIds.has(p.id));

    if (!Array.isArray(prof.character.replicatedPlanIds)) prof.character.replicatedPlanIds = [];
    const activeIds = prof.character.replicatedPlanIds;
    if (unknownPlans.length && !unknownPlans.some((p) => p.id === selectedLearnPlanId)) selectedLearnPlanId = unknownPlans[0].id;

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">⚙️ Replicar Item Mágico</span>
        <div class="tag-list">
          <span class="badge badge-steel">Conhecidos: ${knownPlans.length}/${lim.knownMax}</span>
          <span class="badge badge-emerald">Ativos: ${activeIds.length}/${lim.activeMax}</span>
        </div>
      </div>

      ${unknownPlans.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="mini-label" style="margin-bottom:0.2rem;">📖 Aprender Novo Plano</div>
          <select id="art-plan-learn" name="artificePlanLearn" style="width:100%;">
            ${unknownPlans.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedLearnPlanId ? "selected" : ""}>[Nv.${p.minLvl}] ${hub.esc(p.name)}</option>`).join("")}
          </select>
          <div style="margin-top:0.35rem;">
            <button type="button" id="btn-art-learn-plan" class="btn btn-gold btn-sm" ${(!hub.isGm() && knownPlans.length >= lim.knownMax) ? "disabled" : ""}>+ Aprender Plano</button>
          </div>
        </div>` : ""}

      <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🔧 Funileiro Mágico (31)</strong><span class="badge badge-ink">Desc. Longo</span></div>
        <div class="inline-controls wrap">
          <select id="art-tinker-sel" name="artificeTinkerItem" style="flex:1;">
            ${artApi.ARTIFICER_TINKER_ITEMS.map((it) => `<option value="${hub.esc(it)}" ${it === selectedTinkerItem ? "selected" : ""}>${hub.esc(it)}</option>`).join("")}
          </select>
          <button type="button" id="btn-art-tinker" class="btn btn-emerald btn-sm" ${!access.ok ? "disabled" : ""}>🔧 Criar</button>
        </div>
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🧪 Elixir Experimental (Alquimista)</strong>
          <button type="button" id="btn-art-elixir" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""}>🎲 1d6</button>
        </div>
        <div style="font-size:0.75rem;">
          ${artApi.ALCHEMIST_ELIXIRS.map((e) => `<div><strong>${e.d6}. ${hub.esc(e.name)}:</strong> ${hub.esc(e.effect)}</div>`).join("")}
        </div>
      </div>`;

    const selP = leftEl.querySelector("#art-plan-learn");
    if (selP) selP.onchange = (e) => { selectedLearnPlanId = e.target.value; };
    const btnLp = leftEl.querySelector("#btn-art-learn-plan");
    if (btnLp) btnLp.onclick = () => {
      const res = hubData.learnRecipe("artifice", selectedLearnPlanId, "Plano do Artífice", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`⚙️ Aprendeu Plano: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    leftEl.querySelector("#art-tinker-sel").onchange = (e) => { selectedTinkerItem = e.target.value; };
    leftEl.querySelector("#btn-art-tinker").onclick = () => createTinkerItem(selectedTinkerItem, prof, st, hub);
    leftEl.querySelector("#btn-art-elixir").onclick = () => rollElixirAction(prof, artApi, st, hub);

    const q = hubData.norm(planSearch);
    const filteredKnown = knownPlans.filter((p) => !q || hubData.norm(p.name).includes(q));

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="art-plan-search" name="artificePlanSearch" placeholder="🔍 Filtrar planos conhecidos..." value="${hub.esc(planSearch)}">
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
          ${filteredKnown.map((p) => {
            const isOn = activeIds.includes(p.id);
            return `
              <div class="feature-card" style="border-left-color:${isOn ? "var(--emerald)" : "var(--steel)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>⚙️ ${hub.esc(p.name)} <small class="muted-note">(Nv.${p.minLvl}+${p.attune ? " • Sinton." : ""})</small></strong>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-sm ${isOn ? "btn-emerald" : "btn-gold"}" data-art-toggle="${hub.esc(p.id)}" ${!access.ok ? "disabled" : ""}>${isOn ? "✓ Ativo" : "⚡ Replicar"}</button>
                    <button type="button" class="btn btn-ink btn-sm" data-art-forget="${hub.esc(p.id)}">✕</button>
                  </div>
                </div>
                ${p.capacityKg ? `<div class="muted-note" style="font-size:0.74rem;">🎒 Sincroniza recipiente extradimensional de ${p.capacityKg} kg no Inventário.</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhum Plano conhecido encontrado neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#art-plan-search", (v) => { planSearch = v; }, prof);
    rightEl.querySelectorAll("[data-art-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.artToggle;
        const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
        if (activeIds.includes(pid)) {
          prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
          syncBagOfHoldingContainer(prof, pl, false);
          hub.playSfx("click");
        } else {
          if (!hub.isGm() && activeIds.length >= lim.activeMax) { hub.playSfx("jam"); hub.toast(`⚠️ Limite de ${lim.activeMax} Plano(s) ativo(s).`); return; }
          prof.character.replicatedPlanIds.push(pid);
          syncBagOfHoldingContainer(prof, pl, true);
          hub.playSfx("unlock");
        }
        if (st) { st.save("bancada:artifice-plan-toggle"); if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "bancada:artifice-plan-toggle"); }
        hub.refreshAll(prof);
      };
    });
    rightEl.querySelectorAll("[data-art-forget]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.artForget;
        const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
        hubData.forgetRecipe("artifice", pid, prof);
        prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
        syncBagOfHoldingContainer(prof, pl, false);
        if (st) st.save("bancada:artifice-plan-forget");
        hub.playSfx("click"); hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("artifice", renderArtificeUI);
  hubUi.registerSvgRenderer("artifice", renderArtificeSVG);
})(window);
