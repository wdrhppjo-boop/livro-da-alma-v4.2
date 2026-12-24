/* ============================================================================
   LIVRO DA ALMA v4.4 — BANCADA 3: VENENOS (30 FÓRMULAS EM SVG & BLOCOS)
   Arquivo: js/ui/bancadas/venenos-ui.js
   Destaques v4.4:
     - Exibe 100% dos 30 Venenos (22 Legais no ramo Esmeralda + 8 Ilegais no
       ramo Carmesim): conhecidas acesas e não aprendidas bloqueadas com 🔒
     - Tronco central dedicado a Extração (1d4), Boticário (compra direta) e
       Toxicologia do Curandeiro (mostrando Síntese Nv.8 e Saturado Nv.15
       bloqueados com 🔒 até atingir o nível necessário)
     - Modo Blocos & Listas preservado integralmente
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let useBrownWildcard = false;
  let onlyCraftable = false;
  let critMode = "doses";
  let advanceTime = true;
  let searchQuery = "";
  let groupFilter = "all";
  let appFilter = "all";
  let svgAppFilter = "all";
  let svgShowLocked = true;
  let selectedLearnId = "";
  let selectedExtractIngId = "ing_vesicula_peconha";
  let extractCr = 1;
  let selectedToxItemId = "";
  let toxNewAppType = "ferimento";
  let toxCreatureName = "";

  /* --------------------------------------------------------------------------
     1. MODO ÁRVORE SVG COMPLETA (TODOS OS 30 VENENOS + BLOQUEADOS 🔒)
     -------------------------------------------------------------------------- */
  function renderVenenosSVG(ctx) {
    const { prof, access, stageEl, svgEngine, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const venApi = global.LIVRO_ALMA_VENENOS;
    const st = global.LIVRO_ALMA_STORE;
    if (!hubData || !venApi) { stageEl.innerHTML = `<div class="muted-note">Motor de Venenos não carregado.</div>`; return; }

    venApi.ensureKnownRecipes(prof);
    const canBrown = venApi.canUseBrownWildcard(prof);
    if (!canBrown) useBrownWildcard = false;

    const knownIds = new Set(venApi.getKnownRecipes(prof));
    const allowance = venApi.getRecipeAllowanceSummary(prof);
    const checkBonus = venApi.getDistillCheckBonus(prof);
    const audit = venApi.auditIllegalPossession(prof);
    const curLvl = hubData.getClassLevel(prof, "curandeiro");
    const hasAprendizTox = hub.hasFeat(prof, "aprendiz_toxicologo");

    const allFiltered = venApi.LIST.filter((v) => svgAppFilter === "all" || v.appType === svgAppFilter);

    const legalList = allFiltered
      .filter((v) => !v.isIllegal && (knownIds.has(v.id) || svgShowLocked))
      .sort((a, b) => (knownIds.has(b.id) ? 1 : 0) - (knownIds.has(a.id) ? 1 : 0) || a.craftDC - b.craftDC);

    const illegalList = allFiltered
      .filter((v) => v.isIllegal && (knownIds.has(v.id) || svgShowLocked))
      .sort((a, b) => (knownIds.has(b.id) ? 1 : 0) - (knownIds.has(a.id) ? 1 : 0) || a.illegalDegree - b.illegalDegree);

    const doseItems = ((prof.inventory && prof.inventory.items) || []).filter((it) => it && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0);
    if (doseItems.length && !doseItems.some((it) => it.id === selectedToxItemId)) selectedToxItemId = doseItems[0].id;

    // Ingredientes especiais relevantes (todos os 30 se svgShowLocked, ou só os de fórmulas conhecidas)
    const knownIngIds = new Set(venApi.LIST.filter((v) => knownIds.has(v.id)).map((v) => v.specialIngredientId));
    const ingNodesList = (venApi.SPECIAL_INGREDIENTS || []).filter((ing) => knownIngIds.has(ing.id) || venApi.getSpecialIngredientStockCount(ing.id, prof) > 0 || svgShowLocked);

    const leftRows = Math.max(2, Math.ceil(legalList.length / 2));
    const rightRows = Math.max(2, Math.ceil(illegalList.length / 2));
    const centerIngRows = Math.max(2, Math.ceil(Math.min(16, ingNodesList.length) / 2));
    const maxRows = Math.max(leftRows, rightRows, centerIngRows + 3);

    const W = 1680;
    const H = Math.max(1220, 440 + maxRows * 92);
    const rootY = H - 105;
    const hubY = H - 245;

    const nodes = [];
    const edges = [];
    const addNode = (n) => { nodes.push(n); return n; };
    const addEdge = (a, b, bough, state, curve) => edges.push({ fromId: a.id, toId: b.id, bough, state, curve: curve || "organic" });

    // RAIZ DO LABORATÓRIO
    addNode({
      id: "ven_root",
      x: 840, y: rootY, r: 30,
      bough: "root", alwaysVisible: true, status: access.ok ? "reached" : "pending",
      icon: "☠️", badge: `${knownIds.size}/${venApi.LIST.length}`,
      shortLabel: "Laboratório",
      title: "Laboratório Toxicológico (30 Venenos)",
      subtitle: `Teste: ${checkBonus.attr} +${checkBonus.bonus}${checkBonus.reliableFloor ? " (Mão Firme)" : ""} • Escolhas livres: ${allowance.remainingFreePicks}`,
      desc: audit.hasIllegal
        ? `${audit.verdict} — ${audit.cautionHint}`
        : "Fórmulas conhecidas brilham nos ramos Esmeralda (Legais) e Carmesim (Ilegais); fórmulas não aprendidas aparecem bloqueadas (🔒) para registro ou engenharia reversa.",
      details: [
        hasAprendizTox ? "☠️ Talento Aprendiz Toxicólogo ativo." : "20 Natural na destilação: " + (critMode === "doses" ? "produz 2 doses." : "produz 1 dose com +1 na CD."),
        `${doseItems.length} dose(s) destilada(s) atualmente na mochila.`
      ],
      actionsHtml: `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>`
    });

    const buildPoisonNode = (ps, boughId, x, y) => {
      const isKnown = knownIds.has(ps.id);
      const chk = isKnown ? venApi.canCraftPoison(ps.id, prof, { useBrownWildcard }) : { ok: false, reasons: ["Fórmula ainda não aprendida."] };
      const ingStock = venApi.getSpecialIngredientStockCount(ps.specialIngredientId, prof);
      const ingObj = venApi.getIngredientById(ps.specialIngredientId);
      const appMeta = venApi.APPLICATION_TYPES[ps.appType] || { icon: "🧪", label: ps.appType };

      const status = isKnown ? (chk.ok ? "reached" : "pending") : "future";
      const statusLabel = isKnown
        ? (chk.ok ? "✓ Pronta p/ Destilar" : "⏳ Faltam Materiais")
        : "🔒 Fórmula Desconhecida";

      return addNode({
        id: `vps_${ps.id}`,
        x, y,
        r: isKnown ? (chk.ok ? 17 : 15) : 13,
        bough: boughId,
        status,
        statusLabel,
        icon: isKnown ? (ps.isIllegal ? "⚠️" : appMeta.icon) : "🔒",
        badge: ps.isIllegal ? `G${ps.illegalDegree}` : `CD${ps.craftDC}`,
        shortLabel: hub.trunc(ps.name, 14),
        title: `${ps.isIllegal ? "⚠️ [ILEGAL] " : ""}${ps.name}`,
        subtitle: `${appMeta.label} • CD ${ps.craftDC} • ${ps.craftTimeLabel} • ${hub.fmtPo(ps.pricePo)}`,
        tags: [
          ps.isIllegal
            ? { cls: "badge-wax", label: `Ilegal G${ps.illegalDegree} (Multa ${ps.finePo.toLocaleString("pt-BR")} po)` }
            : { cls: "badge-emerald", label: "Legal" },
          { cls: "badge-ink", label: `🌿 ${venApi.formatHerbsText(ps.herbs)}` },
          { cls: ingStock > 0 ? "badge-emerald" : "badge-ink", label: `🩸 ${ps.specialIngredientName} (×${ingStock})` }
        ],
        desc: ps.effect || "",
        details: !isKnown
          ? ["Aprenda esta fórmula usando uma Escolha Livre, fazendo Engenharia Reversa de 1 amostra ou lendo um Pergaminho QR do Mestre."]
          : (!chk.ok ? chk.reasons : []),
        actionsHtml: isKnown ? `
          <button type="button" class="btn btn-sm ${chk.ok ? "btn-wax" : "btn-ink"}" data-svg-distill="${hub.esc(ps.id)}" ${!chk.ok ? "disabled" : ""}>🧪 Destilar</button>
          ${ingObj ? `<button type="button" class="btn btn-gold btn-sm" data-svg-vbuy="${hub.esc(ingObj.id)}">💰 Comprar Ing. (${hub.fmtPo(ingObj.costPo)})</button>` : ""}` : `
          ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" class="btn btn-gold btn-sm" data-svg-vlearn="${hub.esc(ps.id)}">+ Registrar Livre</button>` : ""}
          <button type="button" class="btn btn-arcane btn-sm" data-svg-vanalyze="${hub.esc(ps.id)}" ${!access.ok ? "disabled" : ""}>🔬 Analisar Amostra</button>
          ${ingObj ? `<button type="button" class="btn btn-ink btn-sm" data-svg-vbuy="${hub.esc(ingObj.id)}">💰 Comprar Ing.</button>` : ""}`
      });
    };

    // ---- RAMO ESQUERDO: TODOS OS VENENOS LEGAIS (CONHECIDOS + BLOQUEADOS 🔒) ----
    const legKnownCount = legalList.filter((v) => knownIds.has(v.id)).length;
    const legHub = addNode({
      id: "ven_leg_hub",
      x: 420, y: hubY, r: 24, bough: "legal", status: legKnownCount ? "reached" : "future",
      icon: "🧪", badge: `${legKnownCount}/${legalList.length}`,
      shortLabel: "Legais",
      title: `Venenos Legais (${legKnownCount} conhecidos / ${legalList.length} exibidos)`,
      subtitle: "Permitidos sem risco de multa nas cidades",
      desc: "Clique em qualquer veneno para destilar, comprar seu ingrediente especial ou aprender a fórmula."
    });
    edges.push({
      fromId: "ven_root",
      toId: legHub.id,
      d: `M 822 ${H - 18} L 822 ${rootY} C 822 ${rootY - 75}, 590 ${hubY + 65}, ${legHub.x} ${legHub.y}`,
      bough: "legal",
      state: legKnownCount ? "active" : "future"
    });

    legalList.forEach((ps, idx) => {
      const lx = Math.max(95, 455 - (idx % 2) * 185 - (Math.floor(idx / 2) % 2) * 24);
      const ly = Math.max(95, hubY - 115 - Math.floor(idx / 2) * 86);
      const ln = buildPoisonNode(ps, "legal", lx, ly);
      addEdge(legHub, ln, "legal", ln.status === "reached" ? "active" : (ln.status === "pending" ? "pending" : "future"), "organic");
    });

    // ---- TRONCO CENTRAL: BOTICÁRIO, EXTRAÇÃO & TOXICOLOGIA DO CURANDEIRO ----
    const midHub = addNode({
      id: "ven_mid_hub",
      x: 840, y: hubY, r: 24, bough: "extract", status: "reached",
      icon: "🩸", badge: `${ingNodesList.length}`,
      shortLabel: "Extração & Tox.",
      title: "Extração Pós-Combate, Boticário & Toxicologia",
      subtitle: "Ingredientes Especiais + Técnicas do Curandeiro",
      desc: "Extraia ingredientes de criaturas abatidas (1d4), compre no boticário ou aplique Toxicologia nas doses da mochila."
    });
    edges.push({
      fromId: "ven_root",
      toId: midHub.id,
      d: `M 840 ${H - 18} L 840 ${midHub.y}`,
      bough: "extract",
      state: "active"
    });

    // Nós de Toxicologia no topo do tronco central (com bloqueios 🔒 por nível de Curandeiro)
    const toxSpecs = [
      { id: "tox_retype", minLvl: 1,  icon: "🔄", name: "Alterar Aplicação",    desc: "Gasta 1 Ramo para mudar o modo de aplicação de uma dose (Ferimento/Ingestão/Contato/Inalação)." },
      { id: "tox_dilute", minLvl: 1,  icon: "💧", name: "Diluir ×2 Doses",      desc: "Gasta 1 Ramo para dividir 1 dose em 2 doses prontas." },
      { id: "tox_synth",  minLvl: 8,  icon: "🩸", name: "Síntese Criatura",     desc: "Adapta uma dose para vencer resistências de um tipo específico de criatura (Curandeiro Nv. 8+)." },
      { id: "tox_sat",    minLvl: 15, icon: "⚗️", name: "Reagente Saturado 2×", desc: "Dobra os dados de dano da dose usando 5 Ramos Pretos + 5 Ramos Azuis (Curandeiro Nv. 15+)." }
    ];

    toxSpecs.forEach((tx, idx) => {
      const unlocked = curLvl >= tx.minLvl || hub.isGm();
      if (!unlocked && !svgShowLocked) return;
      const tX = 755 + (idx % 2) * 170;
      const tY = hubY - 125 - Math.floor(idx / 2) * 95;
      const tn = addNode({
        id: `v_${tx.id}`,
        x: tX, y: tY, r: unlocked ? 17 : 14, bough: "extract",
        status: unlocked ? (doseItems.length ? "reached" : "pending") : "future",
        statusLabel: unlocked ? (doseItems.length ? "✓ Disponível" : "Sem doses na mochila") : `🔒 Curandeiro Nv.${tx.minLvl}+`,
        icon: unlocked ? tx.icon : "🔒",
        badge: `Nv.${tx.minLvl}`,
        shortLabel: hub.trunc(tx.name, 14),
        title: `Toxicologia: ${tx.name}`,
        subtitle: unlocked ? `${doseItems.length} dose(s) na mochila` : `Bloqueado — Exige Curandeiro Nível ${tx.minLvl}+`,
        desc: tx.desc,
        actionsHtml: unlocked && doseItems.length
          ? `<button type="button" class="btn btn-arcane btn-sm" data-svg-tox-exec="${tx.id}">🧪 Aplicar em ${hub.esc(doseItems[0].name)}</button>`
          : (unlocked ? `<span class="muted-note">Destile uma dose primeiro para aplicar.</span>` : "")
      });
      addEdge(midHub, tn, "extract", unlocked ? "active" : "future", "organic");
    });

    // Ingredientes especiais subindo pelo tronco central
    const ingBaseY = hubY - 320;
    ingNodesList.slice(0, 16).forEach((ing, idx) => {
      const stock = venApi.getSpecialIngredientStockCount(ing.id, prof);
      const crHint = ing.crHint != null ? ing.crHint : 2;
      const extDc = Math.max(12, 10 + Math.floor(crHint / 2));
      const ix = 748 + (idx % 2) * 184;
      const iy = Math.max(95, ingBaseY - Math.floor(idx / 2) * 90);
      const n = addNode({
        id: `ving_${ing.id}`,
        x: ix, y: iy, r: stock > 0 ? 16 : 13, bough: "extract",
        status: stock > 0 ? "reached" : "future",
        statusLabel: stock > 0 ? `×${stock} na bolsa` : "Sem estoque",
        icon: stock > 0 ? "🩸" : "○",
        badge: stock > 0 ? `×${stock}` : `${ing.costPo}po`,
        shortLabel: hub.trunc(ing.name, 14),
        title: ing.name,
        subtitle: `Em estoque: ×${stock} • Boticário: ${hub.fmtPo(ing.costPo)} • Extração CD ${extDc}`,
        desc: ing.source || "Ingrediente especial obtido por extração pós-combate ou compra no boticário.",
        actionsHtml: `
          <button type="button" class="btn btn-wax btn-sm" data-svg-vextract="${hub.esc(ing.id)}" data-svg-vcr="${crHint}" ${!access.ok ? "disabled" : ""}>🩸 Extrair (CD ${extDc})</button>
          <button type="button" class="btn btn-gold btn-sm" data-svg-vbuy="${hub.esc(ing.id)}">💰 Comprar (${hub.fmtPo(ing.costPo)})</button>`
      });
      addEdge(midHub, n, "extract", stock > 0 ? "active" : "future", "organic");
    });

    // ---- RAMO DIREITO: TODOS OS 8 VENENOS ILEGAIS (CONHECIDOS + BLOQUEADOS 🔒) ----
    const illKnownCount = illegalList.filter((v) => knownIds.has(v.id)).length;
    const illHub = addNode({
      id: "ven_ill_hub",
      x: 1260, y: hubY, r: 24, bough: "illegal", status: illKnownCount ? "reached" : "future",
      icon: "⚠️", badge: `${illKnownCount}/${illegalList.length}`,
      shortLabel: "Ilegais (8)",
      title: `Venenos Ilegais (${illKnownCount} conhecidos / ${illegalList.length} exibidos)`,
      subtitle: "Posse em cidades sujeita a multa 10× o valor",
      desc: "Os 8 venenos proibidos da campanha (Graus I a IV). Clique em qualquer nó para destilar ou aprender."
    });
    edges.push({
      fromId: "ven_root",
      toId: illHub.id,
      d: `M 858 ${H - 18} L 858 ${rootY} C 858 ${rootY - 75}, 1090 ${hubY + 65}, ${illHub.x} ${illHub.y}`,
      bough: "illegal",
      state: illKnownCount ? "active" : "future"
    });

    illegalList.forEach((ps, idx) => {
      const ix = Math.min(W - 95, 1245 + (idx % 2) * 185 + (Math.floor(idx / 2) % 2) * 20);
      const iy = Math.max(95, hubY - 120 - Math.floor(idx / 2) * 110);
      const n = buildPoisonNode(ps, "illegal", ix, iy);
      addEdge(illHub, n, "illegal", n.status === "reached" ? "active" : (n.status === "pending" ? "pending" : "future"), "organic");
    });

    const subBarHtml = `
      <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.38rem 0.72rem; background:rgba(8,12,22,0.75); border-bottom:1px solid rgba(255,255,255,0.08);">
        <span style="font-size:0.71rem; color:#94a3b8; align-self:center; font-weight:700;">APLICAÇÃO:</span>
        <button type="button" class="st-hud-btn ${svgAppFilter === "all" ? "active" : ""}" data-svg-vapp="all">Todos (${venApi.LIST.length})</button>
        ${Object.keys(venApi.APPLICATION_TYPES).map((k) => {
          const meta = venApi.APPLICATION_TYPES[k];
          return `<button type="button" class="st-hud-btn ${svgAppFilter === k ? "active" : ""}" data-svg-vapp="${hub.esc(k)}">${meta.icon} ${hub.esc(meta.label)}</button>`;
        }).join("")}
      </div>`;

    svgEngine.mount(stageEl, {
      treeId: `bancada_ven_${prof.id || "hero"}_${svgAppFilter}`,
      width: W, height: H, heightPx: 570,
      boughs: [
        { id: "legal",   label: "Venenos Legais",       shortLabel: "Legais",       icon: "🧪", color: "#22d37a", glow: "#4ade80", dark: "#0a2a1a", text: "#042111", count: legKnownCount, labelPos: { x: 350, y: H - 150 }, focusCam: { x: 260, y: -120, scale: 1.42 } },
        { id: "extract", label: "Extração & Tox.",      shortLabel: "Extração",     icon: "🩸", color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304", count: ingNodesList.length, labelPos: { x: 840, y: H - 172 }, focusCam: { x: -330, y: -120, scale: 1.32 } },
        { id: "illegal", label: "Venenos Ilegais",      shortLabel: "Ilegais",      icon: "⚠️", color: "#f43f5e", glow: "#fb7185", dark: "#2d0b14", text: "#fff1f2", count: illKnownCount, labelPos: { x: 1330, y: H - 150 }, focusCam: { x: -950, y: -120, scale: 1.42 } }
      ],
      nodes, edges,
      subBarHtml,
      legendExtraHtml: `<span class="st-leg-item"><span class="st-dot" style="background:#334155; border:1px solid #94a3b8;"></span> 🔒 Não Aprendida / Bloqueada</span>`,
      extraTopControlsHtml: `
        <button type="button" class="st-hud-btn" data-bench-nav="qr">📷 Ler Fórmula QR</button>
        <button type="button" class="st-hud-btn ${svgShowLocked ? "active" : ""}" data-svg-vlocked="1">🔒 Bloqueados</button>
        <button type="button" class="st-hud-btn ${critMode === "doses" ? "active" : ""}" data-svg-vcrit="1">20 Nat: ${critMode === "doses" ? "2 Doses" : "+1 CD"}</button>`,
      onBindExtraHud: (shellEl) => {
        hub.bindShortcuts(shellEl);
        const bc = shellEl.querySelector("[data-svg-vcrit]");
        if (bc) bc.onclick = () => { critMode = critMode === "doses" ? "dc" : "doses"; hub.playSfx("click"); hub.render(prof); };
        const bl = shellEl.querySelector("[data-svg-vlocked]");
        if (bl) bl.onclick = () => { svgShowLocked = !svgShowLocked; hub.playSfx("click"); hub.render(prof); };
        shellEl.querySelectorAll("[data-svg-vapp]").forEach((b) => {
          b.onclick = () => { svgAppFilter = b.dataset.svgVapp; hub.playSfx("click"); hub.render(prof); };
        });
      },
      bindInspector: (inspEl) => {
        hub.bindShortcuts(inspEl);
        inspEl.querySelectorAll("[data-svg-distill]").forEach((b) => {
          b.onclick = () => {
            const res = venApi.rollDistillPoison(b.dataset.svgDistill, prof, { useBrownWildcard, critMode, advanceTime });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.isCrit ? "crit" : (res.success ? "herb" : "jam"));
            hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
            hub.toast(hub.esc(res.summary));
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-vlearn]").forEach((b) => {
          b.onclick = () => {
            const res = venApi.learnRecipe(b.dataset.svgVlearn, "Escolha no Kit de Venenos", prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx("unlock"); hub.appendLog(`📖 Fórmula: <strong>${hub.esc(res.poison.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-vanalyze]").forEach((b) => {
          b.onclick = () => {
            const res = venApi.rollReverseEngineer(b.dataset.svgVanalyze, prof, { ignoreSample: hub.isGm() });
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-vextract]").forEach((b) => {
          b.onclick = () => {
            const crVal = parseInt(b.dataset.svgVcr, 10) || 2;
            const res = venApi.rollExtractIngredient(b.dataset.svgVextract, crVal, prof);
            if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
            hub.playSfx(res.success ? "herb" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-vbuy]").forEach((b) => {
          b.onclick = () => {
            const ing = venApi.getIngredientById(b.dataset.svgVbuy);
            if (!ing || !st) return;
            const pay = hub.spendGold(ing.costPo, prof, "venenos:buy-ingredient", `Ingrediente: ${ing.name}`);
            if (!pay.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(pay.reason)}`); return; }
            venApi.addSpecialIngredientToInventory(prof, ing.id, 1);
            st.save("venenos:buy-ing");
            hub.playSfx("coin");
            hub.appendLog(`💰 Comprou 1× <strong>${hub.esc(ing.name)}</strong> por ${hub.fmtPo(ing.costPo)}.`, "log-hit");
            hub.toast(`💰 1× <strong>${hub.esc(ing.name)}</strong> adicionado!`);
            hub.refreshAll(prof);
          };
        });
        inspEl.querySelectorAll("[data-svg-tox-exec]").forEach((b) => {
          b.onclick = () => {
            if (!doseItems.length) return;
            const targetId = doseItems[0].id;
            const mode = b.dataset.svgToxExec;
            let res = { ok: false, reason: "Ação indisponível." };
            if (mode === "tox_retype") res = venApi.applyToxicologyRetype(targetId, toxNewAppType, prof, { useBrownWildcard });
            else if (mode === "tox_dilute") res = venApi.applyToxicologyDilute(targetId, prof, { useBrownWildcard });
            else if (mode === "tox_synth") res = venApi.applyVenomSynthesis(targetId, toxCreatureName || "Monstruosidade", prof);
            else if (mode === "tox_sat") res = venApi.applySaturatedVenom(targetId, prof, { useBrownWildcard });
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
  function renderVenenosUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const venApi = global.LIVRO_ALMA_VENENOS;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "☠️ Fórmulas de Venenos Conhecidas (Destilação)";
    if (!hubData || !venApi) { leftEl.innerHTML = `<div class="muted-note">Motor de Venenos não carregado.</div>`; rightEl.innerHTML = ""; return; }

    venApi.ensureKnownRecipes(prof);
    const canBrown = venApi.canUseBrownWildcard(prof);
    if (!canBrown) useBrownWildcard = false;

    const knownIds = new Set(venApi.getKnownRecipes(prof));
    const allowance = venApi.getRecipeAllowanceSummary(prof);
    const checkBonus = venApi.getDistillCheckBonus(prof);
    const audit = venApi.auditIllegalPossession(prof);
    const curLvl = hubData.getClassLevel(prof, "curandeiro");

    const knownList = venApi.LIST.filter((v) => knownIds.has(v.id));
    const unknownList = venApi.LIST.filter((v) => !knownIds.has(v.id));
    if (unknownList.length && !unknownList.some((v) => v.id === selectedLearnId)) selectedLearnId = unknownList[0].id;

    const doseItems = ((prof.inventory && prof.inventory.items) || []).filter((it) => it && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0);
    if (doseItems.length && !doseItems.some((it) => it.id === selectedToxItemId)) selectedToxItemId = doseItems[0].id;

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      ${audit.hasIllegal ? `<div class="lock-notice" style="margin-bottom:0.55rem;"><strong>${hub.esc(audit.verdict)}</strong><div style="font-size:0.75rem;">${hub.esc(audit.cautionHint)}</div></div>` : ""}

      <div class="box-header">
        <span class="mini-label">☠️ Laboratório Toxicológico</span>
        <div class="tag-list">
          <span class="badge badge-wax">${knownList.length} / ${venApi.LIST.length} Fórmulas</span>
          <span class="badge badge-steel">Teste: ${checkBonus.attr} +${checkBonus.bonus}</span>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <label for="ven-crit-mode" class="inline-field">20 Natural:
          <select id="ven-crit-mode" name="venenoCritMode">
            <option value="doses" ${critMode === "doses" ? "selected" : ""}>2 Doses</option>
            <option value="dc" ${critMode === "dc" ? "selected" : ""}>1 Dose (+1 CD)</option>
          </select>
        </label>
        <label class="check-pill" for="ven-adv-time"><input type="checkbox" id="ven-adv-time" name="venenoAdvanceTime" ${advanceTime ? "checked" : ""}><span>⏳ Relógio</span></label>
        ${canBrown ? `<label class="check-pill" for="ven-brown-wild"><input type="checkbox" id="ven-brown-wild" name="venenoUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">📷 Ler Fórmula QR</button>
      </div>

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>📖 Aprender / Engenharia Reversa</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="ven-learn-sel" name="venenoLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((v) => `<option value="${hub.esc(v.id)}" ${v.id === selectedLearnId ? "selected" : ""}>${v.isIllegal ? "⚠️ " : ""}${hub.esc(v.name)} (CD ${v.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-ven-learn-free" class="btn btn-gold btn-sm">+ Registrar</button>` : ""}
            <button type="button" id="btn-ven-analyze" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""}>🔬 Analisar Amostra</button>
          </div>
        </div>` : ""}

      <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>🩸 Extração &amp; Boticário</strong><span class="badge badge-ink">×${venApi.getSpecialIngredientStockCount(selectedExtractIngId, prof)}</span></div>
        <div class="field-pair">
          <label for="ven-ing-sel">Ingrediente<select id="ven-ing-sel" name="venenoIngredientSelect">${venApi.SPECIAL_INGREDIENTS.map((ing) => `<option value="${hub.esc(ing.id)}" ${ing.id === selectedExtractIngId ? "selected" : ""}>${hub.esc(ing.name)} (${hub.fmtPo(ing.costPo)})</option>`).join("")}</select></label>
          <label for="ven-ing-cr">ND<input type="number" id="ven-ing-cr" name="venenoExtractCr" min="0" max="30" value="${extractCr}"></label>
        </div>
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          <button type="button" id="btn-ven-extract" class="btn btn-wax btn-sm" ${!access.ok ? "disabled" : ""}>🩸 Extrair (CD ${Math.max(12, 10 + Math.floor(extractCr / 2))})</button>
          <button type="button" id="btn-ven-buy-ing" class="btn btn-gold btn-sm">💰 Comprar 1×</button>
        </div>
      </div>

      ${(curLvl >= 1 || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--arcane);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">🧪 Toxicologia do Curandeiro (${doseItems.length} dose[s])</summary>
          <div style="margin-top:0.4rem;">
            ${doseItems.length ? `
              <select id="ven-tox-item" name="venenoToxDose" style="width:100%;">${doseItems.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedToxItemId ? "selected" : ""}>${hub.esc(it.name)} (×${it.qty})</option>`).join("")}</select>
              <div class="inline-controls wrap" style="margin-top:0.35rem;">
                <select id="ven-tox-type" name="venenoToxNewType">${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${toxNewAppType === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}</select>
                <button type="button" id="btn-ven-tox-retype" class="btn btn-ink btn-sm">Alterar Tipo</button>
                <button type="button" id="btn-ven-tox-dilute" class="btn btn-emerald btn-sm">Diluir ×2</button>
              </div>
              ${(curLvl >= 8 || hub.isGm()) ? `<div class="inline-controls wrap" style="margin-top:0.35rem;"><input type="text" id="ven-tox-creature" value="${hub.esc(toxCreatureName)}" placeholder="Criatura (Nv.8)..." style="flex:1;"><button type="button" id="btn-ven-tox-synth" class="btn btn-arcane btn-sm">🩸 Síntese</button></div>` : ""}
              ${(curLvl >= 15 || hub.isGm()) ? `<div style="margin-top:0.35rem;"><button type="button" id="btn-ven-tox-sat" class="btn btn-wax btn-sm">⚗️ Reagente Saturado (Nv.15)</button></div>` : ""}
            ` : `<div class="muted-note">Destile uma dose para aplicar técnicas de Toxicologia.</div>`}
          </div>
        </details>` : ""}`;

    leftEl.querySelector("#ven-crit-mode").onchange = (e) => { critMode = e.target.value; };
    leftEl.querySelector("#ven-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    const brChk = leftEl.querySelector("#ven-brown-wild");
    if (brChk) brChk.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    const selL = leftEl.querySelector("#ven-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };
    const btnLf = leftEl.querySelector("#btn-ven-learn-free");
    if (btnLf) btnLf.onclick = () => {
      const res = venApi.learnRecipe(selectedLearnId, "Escolha no Kit", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`📖 Fórmula: <strong>${hub.esc(res.poison.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnAn = leftEl.querySelector("#btn-ven-analyze");
    if (btnAn) btnAn.onclick = () => {
      const res = venApi.rollReverseEngineer(selectedLearnId, prof, { ignoreSample: hub.isGm() });
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "unlock" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
    };
    leftEl.querySelector("#ven-ing-sel").onchange = (e) => { selectedExtractIngId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#ven-ing-cr").onchange = (e) => { extractCr = Math.max(0, Math.min(30, parseInt(e.target.value, 10) || 0)); hub.render(prof); };
    leftEl.querySelector("#btn-ven-extract").onclick = () => {
      const res = venApi.rollExtractIngredient(selectedExtractIngId, extractCr, prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "herb" : "jam"); hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof);
    };
    leftEl.querySelector("#btn-ven-buy-ing").onclick = () => {
      const ing = venApi.getIngredientById(selectedExtractIngId);
      if (!ing || !st) return;
      const pay = hub.spendGold(ing.costPo, prof, "venenos:buy-ingredient", `Ingrediente: ${ing.name}`);
      if (!pay.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(pay.reason)}`); return; }
      venApi.addSpecialIngredientToInventory(prof, ing.id, 1);
      st.save("venenos:buy-ing");
      hub.playSfx("coin"); hub.appendLog(`💰 Comprou 1× <strong>${hub.esc(ing.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };

    const toxItemSel = leftEl.querySelector("#ven-tox-item");
    if (toxItemSel) toxItemSel.onchange = (e) => { selectedToxItemId = e.target.value; };
    const toxTypeSel = leftEl.querySelector("#ven-tox-type");
    if (toxTypeSel) toxTypeSel.onchange = (e) => { toxNewAppType = e.target.value; };
    const toxCrInp = leftEl.querySelector("#ven-tox-creature");
    if (toxCrInp) toxCrInp.oninput = (e) => { toxCreatureName = e.target.value; };
    const handleTox = (res) => { if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; } hub.playSfx("herb"); hub.appendLog(hub.esc(res.summary), "log-hit"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof); };
    const bR = leftEl.querySelector("#btn-ven-tox-retype"); if (bR) bR.onclick = () => handleTox(venApi.applyToxicologyRetype(selectedToxItemId, toxNewAppType, prof, { useBrownWildcard }));
    const bD = leftEl.querySelector("#btn-ven-tox-dilute"); if (bD) bD.onclick = () => handleTox(venApi.applyToxicologyDilute(selectedToxItemId, prof, { useBrownWildcard }));
    const bS = leftEl.querySelector("#btn-ven-tox-synth");  if (bS) bS.onclick = () => handleTox(venApi.applyVenomSynthesis(selectedToxItemId, toxCreatureName, prof));
    const bT = leftEl.querySelector("#btn-ven-tox-sat");    if (bT) bT.onclick = () => handleTox(venApi.applySaturatedVenom(selectedToxItemId, prof, { useBrownWildcard }));

    const filteredKnown = venApi.filterPoisons({ query: searchQuery, group: groupFilter, appType: appFilter, knownOnly: true }, prof)
      .filter((ps) => !onlyCraftable || venApi.canCraftPoison(ps.id, prof, { useBrownWildcard }).ok);

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="ven-search-inp" name="venenoSearch" placeholder="🔍 Filtrar fórmulas conhecidas..." value="${hub.esc(searchQuery)}">
        <select id="ven-group-sel" name="venenoGroupFilter"><option value="all">Todos Grupos</option>${Object.keys(venApi.POISON_GROUPS).map((k) => `<option value="${k}" ${groupFilter === k ? "selected" : ""}>${venApi.POISON_GROUPS[k].label}</option>`).join("")}</select>
        <select id="ven-app-sel" name="venenoAppFilter"><option value="all">Todas Aplicações</option>${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${appFilter === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}</select>
        <label class="check-pill" for="ven-only-craft"><input type="checkbox" id="ven-only-craft" name="venenoOnlyCraftable" ${onlyCraftable ? "checked" : ""}><span>Destiláveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filteredKnown.map((ps) => {
            const appMeta = venApi.APPLICATION_TYPES[ps.appType] || venApi.APPLICATION_TYPES.ferimento;
            const craftChk = venApi.canCraftPoison(ps.id, prof, { useBrownWildcard });
            return `
              <div class="feature-card" style="border-left-color:${ps.isIllegal ? "var(--wax)" : "var(--arcane)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${appMeta.icon} ${hub.esc(ps.name)} <small class="muted-note">(CD ${ps.craftDC})</small></strong>
                  <button type="button" class="btn btn-sm ${craftChk.ok ? "btn-wax" : "btn-ink"}" data-ven-distill="${hub.esc(ps.id)}" ${!craftChk.ok ? "disabled" : ""}>🧪 Destilar</button>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">🌿 ${hub.esc(venApi.formatHerbsText(ps.herbs))}</span>
                  <span class="tag-chip">🩸 ${hub.esc(ps.specialIngredientName)} (×${venApi.getSpecialIngredientStockCount(ps.specialIngredientId, prof)})</span>
                  <span class="badge badge-ink">${hub.fmtPo(ps.pricePo)}</span>
                </div>
                <p style="font-size:0.79rem; margin-top:0.15rem;">${hub.esc(ps.effect)}</p>
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma fórmula conhecida corresponde aos filtros atuais.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#ven-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#ven-group-sel").onchange = (e) => { groupFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-app-sel").onchange = (e) => { appFilter = e.target.value; hub.render(prof); };
    const chkCraft = rightEl.querySelector("#ven-only-craft");
    if (chkCraft) chkCraft.onchange = (e) => { onlyCraftable = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-ven-distill]").forEach((btn) => {
      btn.onclick = () => {
        const res = venApi.rollDistillPoison(btn.dataset.venDistill, prof, { useBrownWildcard, critMode, advanceTime });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.isCrit ? "crit" : (res.success ? "herb" : "jam"));
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("venenos", renderVenenosUI);
  hubUi.registerSvgRenderer("venenos", renderVenenosSVG);
})(window);
