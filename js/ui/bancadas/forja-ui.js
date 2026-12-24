/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 1: FORJA DO JOGADOR (SVG COMPLETA & BLOCOS)
   Arquivo: js/ui/bancadas/forja-ui.js
   Destaques v4.4:
     - Exibe 100% dos equipamentos da categoria selecionada em copa expansível
       (sem corte de 4 itens) com seletor rápido de categoria na barra do mapa
     - Mostra de forma bloqueada (🔒) os Materiais Tier B–SA, 25 Modificações
       Estruturais, Encantamentos e itens indisponíveis, como na Jornada
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let selectedWeaponId = "adaga";
  let selectedMatId = "ferro";
  let selectedSvgGroup = "";
  let svgShowLocked = true;
  let weaponSearch = "";
  let advanceTime = true;

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG REDESENHADO (100% DOS ITENS + BLOQUEADOS 🔒)
     -------------------------------------------------------------------------- */
  function renderForjaSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const forjaApi = global.LIVRO_ALMA_FORJA_JOGADOR;
    const armApi = global.GRIMORIO_ARMAS;
    const matApi = global.GRIMORIO_MATERIAIS;
    const st = global.LIVRO_ALMA_STORE;
    if (!forjaApi) { stageEl.innerHTML = `<div class="muted-note">Motor da Forja não carregado.</div>`; return; }

    const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const allGroups = Array.from(new Set(allWeapons.map((w) => w.group).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    if (!selectedSvgGroup || !allGroups.includes(selectedSvgGroup)) {
      selectedSvgGroup = allGroups[0] || "Espadas";
    }
    const weaponsInGroup = allWeapons
      .filter((w) => w.group === selectedSvgGroup)
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));

    const allMats = (matApi && Array.isArray(matApi.LIST)) ? matApi.LIST : [];
    const availMats = forjaApi.getAvailableMaterialsForPlayer(prof);
    const fallbackDC = allMats.filter((m) => m && (m.tier === "D" || m.tier === "C"));
    const matsDC = availMats.length ? availMats : (fallbackDC.length ? fallbackDC : [{ id: "ferro", name: "Ferro", tier: "C", family: "Metal" }]);
    if (!matsDC.some((m) => m.id === selectedMatId) && matsDC[0]) selectedMatId = matsDC[0].id;
    const activeMat = matsDC.find((m) => m.id === selectedMatId) || matsDC[0];

    const lockedTiers = ["B", "A", "S", "SS", "SA"]
      .map((t) => ({ tier: t, mats: allMats.filter((m) => m && m.tier === t) }))
      .filter((x) => x.mats.length > 0);

    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const damaged = items.filter((it) => {
      if (!it) return false;
      const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
      return Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0) < 0;
    });

    // Altura dinâmica para comportar 100% dos itens da categoria sem sobreposição
    const colsPerRow = 4;
    const canopyRows = Math.max(2, Math.ceil(weaponsInGroup.length / colsPerRow));
    const matRows = Math.ceil((matsDC.length + (svgShowLocked ? lockedTiers.length : 0)) / 2);
    const W = 1660;
    const H = Math.max(1160, 470 + canopyRows * 102, 420 + matRows * 98);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DA BIGORNA
    addNode({
      id: "forja_root",
      x: 830, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "⚒️", badge: `T.${activeMat.tier}`,
      shortLabel: "Bigorna D–C",
      title: "Forja Pessoal do Jogador (Tiers D e C)",
      subtitle: `Material ativo: ${activeMat.name} (Tier ${activeMat.tier}) • Categoria: ${selectedSvgGroup} (${weaponsInGroup.length} itens)`,
      desc: "Troque de categoria na barra acima para ver TODOS os equipamentos de cada família. Itens e ligas superiores aparecem bloqueados (🔒) com atalho para a Oficina NPC.",
      actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="oficina">🔨 Oficina NPC (Tiers B–SA &amp; 25 Modif.)</button>`
    });

    // ---- RAMO ESQUERDO: MATERIAIS TIER D–C + TIERS B–SA BLOQUEADOS ----
    const matHub = addNode({
      id: "forja_mat_hub",
      x: 410, y: hubY, r: 24, bough: "mats", status: "reached",
      icon: "💎", badge: `${matsDC.length}`,
      shortLabel: "Materiais D–C",
      title: `Materiais da Forja (${matsDC.length} liberados • ${lockedTiers.reduce((s, x) => s + x.mats.length, 0)} NPC)`,
      subtitle: `Selecionado: ${activeMat.name} (Tier ${activeMat.tier})`,
      desc: "Materiais Tier D e C podem ser forjados aqui. Ligas Tier B–SA aparecem bloqueadas (🔒) e exigem um Artesão NPC."
    });
    edges.push({
      fromId: "forja_root",
      toId: matHub.id,
      d: `M 812 ${H - 18} L 812 ${rootY} C 812 ${rootY - 75}, 590 ${hubY + 65}, ${matHub.x} ${matHub.y}`,
      bough: "mats",
      state: "active"
    });

    const matEntries = matsDC.map((m) => ({ kind: "open", mat: m }))
      .concat(svgShowLocked ? lockedTiers.map((lt) => ({ kind: "locked_tier", tier: lt.tier, mats: lt.mats })) : []);

    matEntries.forEach((entry, idx) => {
      const mx = Math.max(92, 345 - (idx % 2) * 160);
      const my = Math.max(105, hubY - 115 - Math.floor(idx / 2) * 92);

      if (entry.kind === "open") {
        const m = entry.mat;
        const isSel = m.id === selectedMatId;
        const mn = addNode({
          id: `mat_${m.id}`,
          x: mx, y: my, r: isSel ? 20 : 15, bough: "mats",
          status: isSel ? "current" : "reached",
          icon: `T${m.tier}`, badge: isSel ? "Ativo" : "",
          shortLabel: hub.trunc(m.name, 14),
          title: `${m.name} (Tier ${m.tier})`,
          subtitle: `Família: ${m.family || "Metal"} • Dureza: ${m.hardness || "d6"}`,
          desc: m.description || m.shortDesc || "Material básico compatível com a Forja do Jogador.",
          actionsHtml: isSel
            ? `<span class="badge badge-emerald">✓ Material Selecionado</span>`
            : `<button type="button" class="btn btn-emerald btn-sm" data-svg-pick-mat="${hub.esc(m.id)}">✓ Usar ${hub.esc(m.name)}</button>`
        });
        addEdge(matHub, mn, "mats", isSel ? "active" : "pending", "organic");
      } else {
        const ln = addNode({
          id: `mat_locked_tier_${entry.tier}`,
          x: mx, y: my, r: 15, bough: "mats",
          status: "future",
          statusLabel: "🔒 Exclusivo Oficina NPC",
          icon: "🔒", badge: `T.${entry.tier}`,
          shortLabel: `Tier ${entry.tier} (${entry.mats.length})`,
          title: `Materiais Tier ${entry.tier} — Bloqueados na Forja Pessoal`,
          subtitle: `${entry.mats.length} material(is) exótico(s) • Requer Artesão NPC`,
          desc: "A Forja do Jogador trabalha apenas com Tiers D e C. Ligas raras, exóticas e míticas exigem a estrutura de um Artesão NPC.",
          details: entry.mats.slice(0, 8).map((m) => `💎 ${m.name} (${m.family || "Exótico"} • Dureza ${m.hardness || "—"})`),
          actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="oficina">🔨 Abrir Oficina NPC</button>`
        });
        addEdge(matHub, ln, "mats", "future", "organic");
      }
    });

    // ---- TRONCO CENTRAL: COPA COMPLETA DE 100% DOS EQUIPAMENTOS DA CATEGORIA ----
    const catHub = addNode({
      id: `fcat_active`,
      x: 830, y: hubY, r: 25, bough: "craft",
      status: access.ok ? "reached" : "future",
      icon: "⚔️", badge: `${weaponsInGroup.length}`,
      shortLabel: hub.trunc(selectedSvgGroup, 15),
      title: `Categoria Ativa: ${selectedSvgGroup} (${weaponsInGroup.length} equipamentos)`,
      subtitle: `Forjando em ${activeMat.name} (Tier ${activeMat.tier})`,
      desc: "Todos os equipamentos desta categoria aparecem distribuídos na copa acima. Clique em qualquer equipamento para inspecionar dano/CA, custo e forjar."
    });
    edges.push({
      fromId: "forja_root",
      toId: catHub.id,
      d: `M 830 ${H - 18} L 830 ${catHub.y}`,
      bough: "craft",
      state: access.ok ? "active" : "future"
    });

    const colXs = [585, 745, 915, 1075];
    let prevAnchor = catHub;

    for (let rIdx = 0; rIdx < canopyRows; rIdx++) {
      const rowItems = weaponsInGroup.slice(rIdx * colsPerRow, (rIdx + 1) * colsPerRow);
      if (!rowItems.length) break;
      const rowY = Math.max(105, hubY - 120 - rIdx * 102);

      // Nó de junção sutil no tronco central por fileira (mantém formato de árvore ramificada)
      const spineNode = addNode({
        id: `fspine_${rIdx}`,
        x: 830, y: rowY + 34, r: 7, bough: "craft",
        status: access.ok ? "reached" : "future",
        icon: "", shortLabel: "",
        title: `${selectedSvgGroup} — Ramo ${rIdx + 1}`,
        subtitle: `${rowItems.length} equipamento(s) neste galho`,
        desc: "Clique nos equipamentos ligados a este galho para forjar."
      });
      addEdge(prevAnchor, spineNode, "craft", access.ok ? "active" : "future", "vertical");

      rowItems.forEach((w, cIdx) => {
        const wx = colXs[cIdx] + (rIdx % 2 === 0 ? 0 : (cIdx < 2 ? -14 : 14));
        const wy = rowY + (cIdx === 0 || cIdx === 3 ? -12 : 8);
        const prev = forjaApi.canPlayerForgeItem(w.id, selectedMatId, prof);
        const dcInfo = prev.dcInfo || forjaApi.getForgeDC(selectedMatId, prof);

        const tags = [
          { cls: "badge-gold", label: `Matéria-Prima: ${hub.fmtPo(prev.rawMaterialCostPo || 0)}` },
          { cls: "badge-steel", label: dcInfo.summary },
          { cls: "badge-ink", label: `⏳ ${prev.craftHours || 8}h` }
        ];
        if (w.damageDie) tags.push({ cls: "badge-wax", label: `⚔️ ${w.damageDie} ${w.damageType || ""}` });
        if (w.baseAC) tags.push({ cls: "badge-steel", label: `🛡️ CA ${w.baseAC}` });
        if (w.acBonus) tags.push({ cls: "badge-steel", label: `🛡️ +${w.acBonus} CA` });

        const wn = addNode({
          id: `fw_${w.id}`,
          x: wx, y: wy, r: prev.ok ? 17 : 14, bough: "craft",
          status: prev.ok ? "pending" : "future",
          statusLabel: prev.ok ? "⚡ Pronto p/ Forjar" : "🔒 Bloqueado",
          icon: prev.ok ? "🔨" : "🔒",
          badge: `${Math.round(prev.rawMaterialCostPo || 0)}po`,
          shortLabel: hub.trunc(w.name, 14),
          title: `${w.name} (${activeMat.name})`,
          subtitle: `${selectedSvgGroup} • Peso: ${w.weightKg || 1} kg${w.baseMastery ? ` • Maestria: ${w.baseMastery}` : ""}`,
          tags,
          desc: prev.ok
            ? `Pronto para rolar o teste de êxito CSPRNG e forjar em ${activeMat.name}.`
            : `Bloqueado: ${(prev.reasons || ["Requer kit, proficiência ou saldo."]).join(" • ")}`,
          details: (w.properties && w.properties.length) ? [`Propriedades: ${w.properties.join(", ")}`] : [],
          actionsHtml: `
            <button type="button" class="btn btn-wax btn-sm" data-svg-forge-w="${hub.esc(w.id)}" ${!prev.ok ? "disabled" : ""}>
              ⚒️ Forjar Agora (${hub.fmtPo(prev.rawMaterialCostPo || 0)})
            </button>`
        });
        addEdge(spineNode, wn, "craft", prev.ok ? "pending" : "future", "organic");
      });

      prevAnchor = spineNode;
    }

    // ---- RAMO DIREITO: REPARO DE CAMPANHA + SISTEMAS BLOQUEADOS (OFICINA NPC) ----
    const repHub = addNode({
      id: "forja_rep_hub",
      x: 1250, y: hubY, r: 24, bough: "repair",
      status: damaged.length ? "pending" : "reached",
      icon: "🔧", badge: `${damaged.length}`,
      shortLabel: "Reparos & NPC",
      title: `Reparo de Campanha (${damaged.length} danificado[s])`,
      subtitle: "Remove −1 de Desgaste por 2 po",
      desc: damaged.length
        ? "Clique nos equipamentos danificados ligados a este ramo para reparar em campo."
        : "Todos os seus equipamentos estão intactos (desgaste 0). Modificações e Encantamentos ficam bloqueados aqui e exigem a Oficina NPC."
    });
    edges.push({
      fromId: "forja_root",
      toId: repHub.id,
      d: `M 848 ${H - 18} L 848 ${rootY} C 848 ${rootY - 75}, 1070 ${hubY + 65}, ${repHub.x} ${repHub.y}`,
      bough: "repair",
      state: damaged.length ? "pending" : "active"
    });

    const rightItems = damaged.map((it) => ({ kind: "repair", item: it }));
    if (svgShowLocked) {
      rightItems.push({
        kind: "npc_locked",
        id: "forja_locked_mods",
        shortLabel: "25 Modificações",
        title: "25 Modificações Estruturais — Bloqueadas",
        subtitle: "Exclusivo da Oficina de Artesãos NPC",
        desc: "Reforços estruturais, fios serrilhados, contrapesos, encaixes de gemas e outras 25 modificações exigem ferramentas industriais e um Artesão NPC."
      });
      rightItems.push({
        kind: "npc_locked",
        id: "forja_locked_ench",
        shortLabel: "Encantamentos",
        title: "Encantamentos & Orbes — Bloqueados",
        subtitle: "Exclusivo da Oficina de Artesãos NPC",
        desc: "A infusão de Orbes de Essência Mágica e encantamentos permanentes é realizada apenas por Mestres Encantadores na Oficina NPC."
      });
    }

    rightItems.forEach((entry, idx) => {
      const rx = Math.min(W - 95, 1315 + (idx % 2) * 155);
      const ry = Math.max(120, hubY - 120 - Math.floor(idx / 2) * 105);

      if (entry.kind === "repair") {
        const it = entry.item;
        const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
        const pen = Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0);
        const rn = addNode({
          id: `frep_${it.id}`,
          x: rx, y: ry, r: 17, bough: "repair", status: "pending",
          icon: "🔧", badge: `${pen}`,
          shortLabel: hub.trunc(it.name, 14),
          title: `Reparar: ${it.name}`,
          subtitle: `Desgaste atual: ${pen}${pen <= -5 ? " (QUEBRADO)" : ""}`,
          desc: "Restaura +1 ponto de durabilidade por 2 po.",
          actionsHtml: `<button type="button" class="btn btn-emerald btn-sm" data-svg-repair="${hub.esc(it.id)}" ${!access.ok ? "disabled" : ""}>🔧 Reparar +1 (2 po)</button>`
        });
        addEdge(repHub, rn, "repair", "pending", "organic");
      } else {
        const ln = addNode({
          id: entry.id,
          x: rx, y: ry, r: 16, bough: "repair",
          status: "future",
          statusLabel: "🔒 Exclusivo Oficina NPC",
          icon: "🔒", badge: "NPC",
          shortLabel: entry.shortLabel,
          title: entry.title,
          subtitle: entry.subtitle,
          desc: entry.desc,
          actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="oficina">🔨 Ir para Oficina NPC</button>`
        });
        addEdge(repHub, ln, "repair", "future", "organic");
      }
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">CATEGORIA (${allWeapons.length}):</span>
        ${allGroups.map((g) => {
          const cnt = allWeapons.filter((w) => w.group === g).length;
          return `<button type="button" class="st-hud-btn ${g === selectedSvgGroup ? "active" : ""}" data-svg-fgrp="${hub.esc(g)}">${hub.esc(g)} (${cnt})</button>`;
        }).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_forja_${prof.id || "hero"}_${selectedSvgGroup}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "mats",   label: "Materiais",       shortLabel: "Materiais", icon: "💎", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: matsDC.length, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "craft",  label: selectedSvgGroup,  shortLabel: "Projetos",  icon: "⚔️", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: weaponsInGroup.length, labelPos: { x: 830, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "repair", label: "Reparos & NPC",   shortLabel: "Reparos",   icon: "🔧", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: damaged.length, labelPos: { x: 1310, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Bloqueado / Oficina NPC</span>`,
      extraTopControlsHtml: `
        <span style="font-size:0.75rem; color:#fde047; font-weight:700;">⚒️ Material: ${hub.esc(activeMat.name)} (T.${activeMat.tier})</span>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-flocked="1">🔒 Bloqueados (B–SA / NPC)</button>
        <button type="button" class="st-hud-btn" data-bench-nav="oficina">🔨 Oficina NPC</button>`,
      onBindExtraHud: (shellEl) => {
        hub.bindShortcuts(shellEl);
        shellEl.querySelectorAll("[data-svg-fgrp]").forEach((b) => {
          b.onclick = () => { selectedSvgGroup = b.dataset.svgFgrp; hub.playSfx("click"); hub.render(prof); };
        });
        const btnLk = shellEl.querySelector("[data-svg-flocked]");
        if (btnLk) btnLk.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        inspEl.querySelectorAll("[data-svg-pick-mat]").forEach((b) => {
          b.onclick = () => { selectedMatId = b.dataset.svgPickMat; hub.playSfx("click"); hub.render(prof); };
        });
        inspEl.querySelectorAll("[data-svg-forge-w]").forEach((b) => {
          b.onclick = () => {
            const res = forjaApi.executePlayerForge(b.dataset.svgForgeW, selectedMatId, prof, { advanceTime });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.isCrit ? "crit" : (res.success ? "anvil" : "jam"));
            hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
            hub.toast(hub.esc(res.summary));
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-repair]").forEach((b) => {
          b.onclick = () => {
            const res = forjaApi.executeFieldRepair(b.dataset.svgRepair, prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            if (st && typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "forja:repair");
            hub.playSfx("anvil");
            hub.appendLog(hub.esc(res.summary), "log-hit");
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
  function renderForjaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const forjaApi = global.LIVRO_ALMA_FORJA_JOGADOR;
    const armApi = global.GRIMORIO_ARMAS;
    const matApi = global.GRIMORIO_MATERIAIS;
    const invApi = global.LIVRO_ALMA_INVENTARIO;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "🔧 Reparo de Campanha & Integridade";
    if (!forjaApi) { leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/forja-jogador.js</code> não carregado.</div>`; rightEl.innerHTML = ""; return; }

    const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const qW = hub.norm(weaponSearch);
    const filteredWeapons = allWeapons.filter((w) => !qW || hub.norm(`${w.name} ${w.group || ""}`).includes(qW));
    const weaponsToShow = filteredWeapons.length ? filteredWeapons : allWeapons;

    const availMats = forjaApi.getAvailableMaterialsForPlayer(prof);
    const fallbackDC = (matApi && Array.isArray(matApi.LIST))
      ? matApi.LIST.filter((m) => m && (m.tier === "D" || m.tier === "C"))
      : [{ id: "ferro", name: "Ferro", tier: "C", family: "Metal" }];
    const matsToShow = availMats.length ? availMats : fallbackDC;

    if (!weaponsToShow.some((w) => w.id === selectedWeaponId) && weaponsToShow[0]) selectedWeaponId = weaponsToShow[0].id;
    if (!matsToShow.some((m) => m.id === selectedMatId) && matsToShow[0]) selectedMatId = matsToShow[0].id;

    const preview = forjaApi.canPlayerForgeItem(selectedWeaponId, selectedMatId, prof);
    const canExecute = preview.ok;
    const dcInfo = preview.dcInfo || forjaApi.getForgeDC(selectedMatId, prof);
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <strong>🚫 Modificações Estruturais são Exclusivas da Oficina NPC</strong>
        <p style="font-size:0.8rem;">Na Bancada do Jogador você forja equipamentos em materiais <strong>Tier D e C</strong> e faz reparos de campanha.</p>
        <div class="inline-controls wrap" style="margin-top:0.3rem;">
          <button type="button" class="btn btn-gold btn-sm" data-bench-nav="oficina">🔨 Ir para Oficina NPC</button>
          ${curGold != null ? `<span class="badge badge-ink">💰 Saldo: ${hub.fmtPo(curGold)}</span>` : ""}
        </div>
      </div>

      <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
        <input type="text" id="bf-weapon-search" name="bancadaForjaWeaponSearch" placeholder="🔍 Filtrar equipamento base (${allWeapons.length})..." value="${hub.esc(weaponSearch)}">
      </div>

      <div class="field-pair">
        <label for="bf-weapon-sel">Equipamento Base (${weaponsToShow.length})
          <select id="bf-weapon-sel" name="bancadaForjaWeapon">
            ${weaponsToShow.map((w) => `<option value="${hub.esc(w.id)}" ${w.id === selectedWeaponId ? "selected" : ""}>[${hub.esc(w.group)}] ${hub.esc(w.name)} (${hub.fmtPo(w.costPo || w.pricePo || 5)})</option>`).join("")}
          </select>
        </label>
        <label for="bf-mat-sel">Material (Tiers D e C)
          <select id="bf-mat-sel" name="bancadaForjaMaterial">
            ${matsToShow.map((m) => `<option value="${hub.esc(m.id)}" ${m.id === selectedMatId ? "selected" : ""}>[Tier ${m.tier}] ${hub.esc(m.name)} (${hub.esc(m.family)})</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="tag-list" style="margin:0.5rem 0;">
        <span class="badge badge-gold">💰 Matéria-Prima (50%): ${hub.fmtPo(preview.rawMaterialCostPo || 0)}</span>
        <span class="badge badge-steel">🎯 ${hub.esc(dcInfo.summary)}</span>
        <span class="badge badge-ink">⏳ ${preview.craftHours || 8}h</span>
      </div>

      ${!canExecute && preview.reasons && preview.reasons.length ? `<div class="lock-notice" style="margin-bottom:0.45rem;">${hub.esc(preview.reasons.join(" • "))}</div>` : ""}

      <label class="check-pill" for="bf-adv-time" style="margin-bottom:0.5rem;">
        <input type="checkbox" id="bf-adv-time" name="bancadaForjaAdvanceTime" ${advanceTime ? "checked" : ""}>
        <span>⏳ Avançar automaticamente ${preview.craftHours || 8}h no Relógio</span>
      </label>

      <button type="button" id="btn-bf-forge-exec" class="btn btn-wax full-width" ${!canExecute ? "disabled" : ""}>
        ⚒️ Rolar Teste de Êxito &amp; Forjar (${hub.fmtPo(preview.rawMaterialCostPo || 0)})
      </button>`;

    hub.bindSearchKeepFocus(leftEl, "#bf-weapon-search", (v) => { weaponSearch = v; }, prof);
    leftEl.querySelector("#bf-weapon-sel").onchange = (e) => { selectedWeaponId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#bf-mat-sel").onchange = (e) => { selectedMatId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#bf-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    leftEl.querySelector("#btn-bf-forge-exec").onclick = () => {
      const res = forjaApi.executePlayerForge(selectedWeaponId, selectedMatId, prof, { advanceTime });
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.isCrit ? "crit" : (res.success ? "anvil" : "jam"));
      hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
      hub.toast(hub.esc(res.summary));
      hub.refreshAll(prof);
    };

    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const damaged = items.filter((it) => {
      if (!it) return false;
      const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
      return Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0) < 0;
    });

    rightEl.innerHTML = `
      <p class="muted-note" style="margin-bottom:0.5rem;">Remove <strong>−1 de Desgaste</strong> por <strong>2 po</strong>.</p>
      ${damaged.length ? damaged.map((it) => {
        const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
        const pen = Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0);
        return `
          <div class="vault-item">
            <div><strong>${hub.esc(it.name)}</strong><div class="muted-note">Desgaste: <strong style="color:var(--wax);">${pen}</strong></div></div>
            <button type="button" class="btn btn-emerald btn-sm" data-bf-repair="${hub.esc(it.id)}" ${!access.ok ? "disabled" : ""}>🔧 +1 (2 po)</button>
          </div>`;
      }).join("") : `<div class="feature-card" style="border-left-color:var(--emerald);"><strong>✅ Todos os equipamentos intactos</strong></div>`}`;

    rightEl.querySelectorAll("[data-bf-repair]").forEach((btn) => {
      btn.onclick = () => {
        const res = forjaApi.executeFieldRepair(btn.dataset.bfRepair, prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        if (st && typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "forja:repair");
        hub.playSfx("anvil");
        hub.appendLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("forja", renderForjaUI);
  hubUi.registerSvgRenderer("forja", renderForjaSVG);
})(window);
