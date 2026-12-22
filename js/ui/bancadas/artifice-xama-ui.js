/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 107: UI BANCADA 6 — ARTÍFICE & XAMÃ
   Arquivo: js/ui/bancadas/artifice-xama-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/artifice-xama.js (LIVRO_ALMA_ARTIFICE_XAMA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO — opcional p/ texto)
   Funcionalidades:
     - Modo Artífice 5.5e: 55 Planos de Replicação (respeitando limites oficiais
       de Conhecidos/Ativos e Mochila de Carga 450 kg), Funileiro (31 itens) e
       rolador de Elixir Experimental (1d6)
     - Modo Xamã: 30 Conjurações Herbáceas (consumindo Ramos reais), Tarô dos
       22 Arcanos (CSPRNG) e Possessão dos 6 Orixás (1d6 • 1d4h)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de artifice-xama-ui.js.");
    return;
  }

  let subMode = "auto"; // "auto" | "artifice" | "xama"
  let selectedLearnPlanId = "";
  let selectedTinkerItem = "Tocha";
  let useBrownWildcard = false;
  let shamanSearch = "";

  function renderArtificeXamaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const axApi = global.LIVRO_ALMA_ARTIFICE_XAMA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const st = global.LIVRO_ALMA_STORE;

    if (!hubData || !axApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/artifice-xama.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    const artLvl = hubData.getClassLevel(prof, "artifice");
    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const effectiveMode = subMode === "auto"
      ? (xamaLvl >= 1 && artLvl === 0 ? "xama" : "artifice")
      : subMode;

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

    if (unknownPlans.length && !unknownPlans.some((p) => p.id === selectedLearnPlanId)) {
      selectedLearnPlanId = unknownPlans[0].id;
    }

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
          <label for="ax-plan-learn" class="mini-label" style="display:block;">Aprender Novo Plano (Nv. ${artLvl}+):
            <select id="ax-plan-learn" name="artificePlanLearn" style="width:100%; margin-top:0.2rem;">
              ${unknownPlans.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedLearnPlanId ? "selected" : ""}>[Nv.${p.minLvl}] ${hub.esc(p.name)}${p.attune ? " (Sint.)" : ""}</option>`).join("")}
            </select>
          </label>
          <div style="margin-top:0.35rem;">
            <button type="button" id="btn-ax-learn-plan" class="btn btn-gold btn-sm" ${(!hub.isGm() && knownPlans.length >= lim.knownMax) ? "disabled" : ""}>+ Aprender Plano</button>
          </div>
        </div>` : ""}

      <!-- FUNILEIRO (31 ITENS) & ELIXIR EXPERIMENTAL (1d6) -->
      <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🔧 Funileiro Mágico (31 Itens Mundanos)</strong>
          <span class="badge badge-ink">Dura até Descanso Longo</span>
        </div>
        <div class="inline-controls wrap">
          <select id="ax-tinker-sel" name="artificeTinkerItem" style="flex:1;">
            ${axApi.ARTIFICER_TINKER_ITEMS.map((it) => `<option value="${hub.esc(it)}" ${it === selectedTinkerItem ? "selected" : ""}>${hub.esc(it)}</option>`).join("")}
          </select>
          <button type="button" id="btn-ax-tinker" class="btn btn-emerald btn-sm" ${!artAccess.ok ? "disabled" : ""}>🔧 Criar</button>
        </div>
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🧪 Elixir Experimental (Alquimista)</strong>
          <button type="button" id="btn-ax-elixir" class="btn btn-arcane btn-sm" ${!artAccess.ok ? "disabled" : ""}>🎲 Rolar Elixir (1d6)</button>
        </div>
        <p class="muted-note" style="font-size:0.76rem;">Rola 1d6 na tabela oficial do Artífice Alquimista 5.5e e guarda o frasco no Inventário.</p>
      </div>
    `;

    bindModeSwitch(leftEl, hub, prof);

    const selP = leftEl.querySelector("#ax-plan-learn");
    if (selP) selP.onchange = (e) => { selectedLearnPlanId = e.target.value; };
    const btnLp = leftEl.querySelector("#btn-ax-learn-plan");
    if (btnLp) {
      btnLp.onclick = () => {
        const res = hubData.learnRecipe("artifice", selectedLearnPlanId, "Plano do Artífice", prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.appendLog(`⚙️ Aprendeu Plano: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit");
        hub.toast(`⚙️ Plano <strong>${hub.esc(res.recipe.name)}</strong> aprendido!`);
        hub.refreshAll(prof);
      };
    }

    leftEl.querySelector("#ax-tinker-sel").onchange = (e) => { selectedTinkerItem = e.target.value; };
    leftEl.querySelector("#btn-ax-tinker").onclick = () => {
      if (!st) return;
      st.addItemToInventory({
        name: `${selectedTinkerItem} (Funileiro)`,
        category: "quest",
        qty: 1,
        weightKg: 0.25,
        valuePo: 0,
        containerId: "cont_mochila",
        desc: "Criado via Funileiro Mágico (Artífice 5.5e — desaparece ao fim do próximo Descanso Longo)."
      }, prof);
      st.save("bancada:artifice-tinker");
      hub.playSfx("anvil");
      hub.appendLog(`🔧 Funileiro criou <strong>${hub.esc(selectedTinkerItem)}</strong>.`, "log-hit");
      hub.toast(`🔧 <strong>${hub.esc(selectedTinkerItem)}</strong> criado no Inventário!`);
      hub.refreshAll(prof);
    };

    leftEl.querySelector("#btn-ax-elixir").onclick = () => {
      const elx = axApi.rollExperimentalElixir();
      if (st) {
        st.addItemToInventory({
          name: `Elixir Experimental: ${elx.name}`,
          category: "consumable",
          qty: 1,
          weightKg: 0.1,
          valuePo: 0,
          containerId: "cont_cinto",
          desc: `[1d6=${elx.d6} • Artífice Alquimista] ${elx.effect}`
        }, prof);
        st.save("bancada:artifice-elixir");
      }
      hub.playSfx("herb");
      const msg = `🧪 Elixir Experimental (1d6=${elx.d6}): <strong>${hub.esc(elx.name)}</strong> — ${hub.esc(elx.effect)}`;
      hub.appendLog(msg, "log-hit");
      hub.toast(msg, 4500);
      hub.refreshAll(prof);
    };

    // Coluna Direita: Planos Conhecidos
    rightEl.innerHTML = knownPlans.length ? `
      <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
        ${knownPlans.map((p) => {
          const isOn = activeIds.includes(p.id);
          return `
            <div class="feature-card" style="border-left-color:${isOn ? "var(--emerald)" : "var(--steel)"};">
              <div class="box-header" style="margin-bottom:0.15rem;">
                <strong>⚙️ ${hub.esc(p.name)} <small class="muted-note">(Nv.${p.minLvl}+${p.attune ? " • Sint." : ""})</small></strong>
                <div class="inline-controls">
                  <button type="button" class="btn btn-sm ${isOn ? "btn-emerald" : "btn-gold"}" data-ax-toggle="${hub.esc(p.id)}" ${!artAccess.ok ? "disabled" : ""}>${isOn ? "✓ Ativo" : "Replicar"}</button>
                  <button type="button" class="btn btn-ink btn-sm" data-ax-forget="${hub.esc(p.id)}" title="Esquecer plano">✕</button>
                </div>
              </div>
              ${p.capacityKg ? `<div class="muted-note" style="font-size:0.76rem;">✨ Capacidade dobrada da mesa: <strong>${p.capacityKg} kg</strong>!</div>` : ""}
            </div>`;
        }).join("")}
      </div>` : `<div class="muted-note">Nenhum Plano conhecido ainda. Aprenda seus Planos de Artífice no painel ao lado (Nv. 2+).</div>`;

    rightEl.querySelectorAll("[data-ax-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.axToggle;
        if (activeIds.includes(pid)) {
          prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
          hub.playSfx("click");
        } else {
          if (!hub.isGm() && activeIds.length >= lim.activeMax) {
            hub.playSfx("jam");
            hub.toast(`⚠️ Limite de ${lim.activeMax} Plano(s) replicado(s) atingido — desative um antes.`);
            return;
          }
          prof.character.replicatedPlanIds.push(pid);
          hub.playSfx("unlock");
          const pl = axApi.PLANS_BY_ID[pid];
          hub.appendLog(`⚙️ Replicou <strong>${hub.esc(pl ? pl.name : pid)}</strong>.`, "log-hit");
        }
        if (st) st.save("bancada:artifice-plan-toggle");
        hub.refreshAll(prof);
      };
    });

    rightEl.querySelectorAll("[data-ax-forget]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.axForget;
        hubData.forgetRecipe("artifice", pid, prof);
        prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
        if (st) st.save("bancada:artifice-plan-forget");
        hub.playSfx("click");
        hub.refreshAll(prof);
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

      <div class="box-header">
        <span class="mini-label">🍃 Oráculos &amp; Ritos do Xamã</span>
        <span class="badge badge-emerald">${casts.length} / ${axApi.SHAMAN_HERB_CASTS.length} Conjurações</span>
      </div>

      ${canBrown ? `
        <label class="check-pill" for="ax-xama-brown" style="margin-bottom:0.5rem;">
          <input type="checkbox" id="ax-xama-brown" name="xamaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}>
          <span>🌟 Usar Ramo Marrom Coringa (Curandeiro Nv.10+)</span>
        </label>` : ""}

      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🃏 Tarô dos 22 Arcanos (Apostador Sombrio)</strong>
          <button type="button" id="btn-ax-tarot" class="btn btn-arcane btn-sm">🎲 Puxar Carta</button>
        </div>
        <p class="muted-note" style="font-size:0.76rem;">Sorteia 1 dos 22 Arcanos Maiores via CSPRNG com seu presságio.</p>
      </div>

      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>✨ Possessão dos Orixás (1d6 • 1d4 horas)</strong>
          <button type="button" id="btn-ax-orixa" class="btn btn-gold btn-sm">🎲 Rolar Orixá</button>
        </div>
        <div style="font-size:0.75rem; margin-top:0.25rem;">
          ${axApi.ORIXA_POSSESSIONS.map((o) => `<div><strong>${o.d6}. ${hub.esc(o.name)}:</strong> ${hub.esc(o.effect)}</div>`).join("")}
        </div>
      </div>
    `;

    bindModeSwitch(leftEl, hub, prof);
    const chkBr = leftEl.querySelector("#ax-xama-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    leftEl.querySelector("#btn-ax-tarot").onclick = () => {
      const card = axApi.rollTarotCard();
      hub.playSfx("dice");
      const msg = `🃏 Tarô (#${card.n}): <strong>${hub.esc(card.name)}</strong> — ${hub.esc(card.meaning)}`;
      hub.appendLog(msg, "log-hit");
      hub.toast(msg, 5000);
    };
    leftEl.querySelector("#btn-ax-orixa").onclick = () => {
      const r = axApi.rollOrixaPossession();
      hub.playSfx("unlock");
      const msg = `✨ Possessão (1d6=${r.d6} • ${r.hours}h): <strong>${hub.esc(r.name)}</strong> — ${hub.esc(r.effect)}`;
      hub.appendLog(msg, "log-hit");
      hub.toast(msg, 5000);
    };

    // Coluna Direita: Conjurações Herbáceas
    const q = hubData.norm(shamanSearch);
    const filtered = casts.filter((c) => !q || hubData.norm(c.name).includes(q));

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="ax-xama-search" name="xamaHerbSearch" placeholder="🔍 Filtrar conjurações herbáceas..." value="${hub.esc(shamanSearch)}">
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((c) => {
            const stock = hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard });
            const canPrep = xamaAccess.ok && stock.ok;
            return `
              <div class="feature-card" style="border-left-color:${stock.ok ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>🍃 ${hub.esc(c.name)} <small class="muted-note">(Xamã Nv.${c.minLvl}+)</small></strong>
                  <button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-xama-prep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>🍃 Preparar</button>
                </div>
                <div class="muted-note" style="font-size:0.75rem;">🌿 ${hub.esc(fmtIng(c.ingredients))}</div>
                ${!stock.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Faltam: ${hub.esc(stock.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma Conjuração Herbácea disponível (requer Xamã Nv. 2+).</div>`}
    `;

    rightEl.querySelector("#ax-xama-search").oninput = (e) => { shamanSearch = e.target.value; hub.render(prof); };
    rightEl.querySelectorAll("[data-xama-prep]").forEach((btn) => {
      btn.onclick = () => {
        const res = axApi.prepareShamanHerbCast(btn.dataset.xamaPrep, prof, { useBrownWildcard });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("herb");
        hub.appendLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("artifice", renderArtificeXamaUI);
})(window);
