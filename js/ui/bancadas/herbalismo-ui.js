/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 103: UI BANCADA 2 — HERBALISMO
   Arquivo: js/ui/bancadas/herbalismo-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
   Funcionalidades:
     - Forrageio CSPRNG (1d20 → 8 cores; +1 Ramo Marrom somente Curandeiro Nv.10+)
     - Bolsa de Ramos visível com controle do Ramo Marrom Coringa
     - Sistema de Receitas Conhecidas (escolhas gratuitas, Estudo CD e Preparo)
     - Tabelas rápidas do Curandeiro (Compatibilidade Sanguínea d8 e Dr. Morte)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de herbalismo-ui.js.");
    return;
  }

  let useBrownWildcard = false;
  let searchQuery = "";
  let selectedLearnId = "";

  function renderHerbalismoUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;

    if (rightTitleEl) rightTitleEl.textContent = "🌿 Receitas de Herbalismo Conhecidas";
    if (!hubData || !herbApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/herbalismo.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("herbalismo", prof);

    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;
    const isCur = hubData.isCurandeiro(prof);

    const visibleBranches = herbApi.getVisibleHerbBranches(prof);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const eligibleRecipes = herbApi.getEligibleHerbRecipes(prof);
    const knownIds = new Set(hubData.getKnownRecipes("herbalismo", prof));
    const allowance = hubData.getRecipeAllowance("herbalismo", prof);

    const knownRecipes = eligibleRecipes.filter((r) => knownIds.has(r.id));
    const unknownRecipes = eligibleRecipes.filter((r) => !knownIds.has(r.id));
    if (unknownRecipes.length && !unknownRecipes.some((r) => r.id === selectedLearnId)) {
      selectedLearnId = unknownRecipes[0].id;
    }

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}

      <div class="box-header">
        <span class="mini-label">🌿 Bolsa de Ramos &amp; Forrageio</span>
        <span class="badge badge-emerald">${knownRecipes.length}/${eligibleRecipes.length} Receitas</span>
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
        ${canBrown ? `
          <label class="check-pill" for="chk-herb-brown">
            <input type="checkbox" id="chk-herb-brown" name="herbalUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}>
            <span>🌟 Usar Ramo Marrom Coringa</span>
          </label>` : ""}
      </div>

      ${!allowance.allKnownByClass && unknownRecipes.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Estudar Nova Receita</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Escolhas livres: ${allowance.remainingFreePicks}</span>
          </div>
          <label for="sel-herb-learn" class="mini-label" style="display:block;">Receita desconhecida:
            <select id="sel-herb-learn" name="herbalLearnSelect" style="width:100%; margin-top:0.2rem;">
              ${unknownRecipes.map((r) => `<option value="${hub.esc(r.id)}" ${r.id === selectedLearnId ? "selected" : ""}>${hub.esc(r.name)} (CD ${r.craftDC} • ${hub.esc(herbApi.formatIngredientsText(r.ingredients))})</option>`).join("")}
            </select>
          </label>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm())
              ? `<button type="button" id="btn-herb-learn-free" class="btn btn-gold btn-sm">+ Registrar Escolha</button>` : ""}
            <button type="button" id="btn-herb-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • Teste CD)</button>
          </div>
        </div>` : (isCur ? `<div class="muted-note" style="margin-bottom:0.5rem;">🩺 Como <strong>Curandeiro</strong>, você conhece automaticamente todas as receitas elegíveis do seu nível e doutorado!</div>` : "")}

      ${(isCur || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--steel);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">🩺 Tabelas de Curandeiro (Sangue d8 &amp; Dr. Morte)</summary>
          <div style="margin-top:0.4rem; font-size:0.76rem;">
            <div class="mini-label">Compatibilidade Sanguínea (1d8)</div>
            ${herbApi.BLOOD_COMPATIBILITY.map((b) => `<div><strong>${b.d8}. ${b.type}</strong> — Doa: ${b.donatesTo.join(", ")} • Recebe: ${b.receivesFrom.join(", ")}</div>`).join("")}
            <div class="mini-label" style="margin-top:0.4rem;">Venenos de Sangue (Dr. Morte)</div>
            ${herbApi.DR_MORTE_BLOOD_POISONS.map((d) => `<div>−${d.hpCost} PV → CD ${d.dc} • ${d.dmg} Veneno (${d.prepTime})</div>`).join("")}
          </div>
        </details>` : ""}
    `;

    // Eventos da Coluna Esquerda
    leftEl.querySelector("#btn-herb-forage").onclick = () => {
      const res = herbApi.rollForageHerb(false, 0, prof);
      if (!res.ok) {
        hub.playSfx("jam");
        hub.toast(`⚠️ ${hub.esc((res.reasons || ["Falha no forrageio."]).join(" • "))}`);
        return;
      }
      const msg = `🌿 Forrageio (d20=${res.d20}): colheu <strong>+${res.qty}× ${hub.esc(res.branch.name)}</strong>${res.bonusBrown ? " + <strong>1× Ramo Marrom (Coringa)</strong>!" : "!"}`;
      hub.playSfx("herb");
      hub.appendLog(msg, "log-hit");
      hub.toast(msg);
      hub.refreshAll(prof);
    };

    const chkBr = leftEl.querySelector("#chk-herb-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#sel-herb-learn");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };

    const btnFree = leftEl.querySelector("#btn-herb-learn-free");
    if (btnFree) {
      btnFree.onclick = () => {
        const res = hubData.learnRecipe("herbalismo", selectedLearnId, "Escolha da Bancada de Herbalismo", prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.appendLog(`📖 Aprendeu receita de Herbalismo: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit");
        hub.toast(`📖 Receita <strong>${hub.esc(res.recipe.name)}</strong> aprendida!`);
        hub.refreshAll(prof);
      };
    }

    const btnStudy = leftEl.querySelector("#btn-herb-study");
    if (btnStudy) {
      btnStudy.onclick = () => {
        const res = hubData.rollStudyRecipe("herbalismo", selectedLearnId, prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.success ? "unlock" : "jam");
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    }

    // Coluna Direita: Lista de Receitas Conhecidas & Preparo
    const q = hubData.norm(searchQuery);
    const filteredKnown = knownRecipes.filter((r) => {
      if (!q) return true;
      return hubData.norm(`${r.name} ${r.effect} ${r.scope}`).includes(q);
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="herb-search-inp" name="herbalSearch" placeholder="🔍 Filtrar receitas conhecidas..." value="${hub.esc(searchQuery)}">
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
                  ${r.extraItem ? `<span class="badge badge-gold">+ ${hub.esc(r.extraItem)}</span>` : ""}
                  <span class="badge badge-ink">Ref. ${hub.fmtPo(r.pricePo)}</span>
                </div>
                <p style="font-size:0.8rem; margin-top:0.15rem;">${hub.esc(r.effect)}</p>
                ${!stockChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Faltam: ${hub.esc(stockChk.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma receita encontrada neste filtro.</div>`}
    `;

    rightEl.querySelector("#herb-search-inp").oninput = (e) => { searchQuery = e.target.value; hub.render(prof); };

    rightEl.querySelectorAll("[data-herb-brew]").forEach((btn) => {
      btn.onclick = () => {
        const res = herbApi.brewHerbRecipe(btn.dataset.herbBrew, prof, { useBrownWildcard });
        if (!res.ok) {
          hub.playSfx("jam");
          hub.toast(`⚠️ ${hub.esc(res.reason)}`);
          return;
        }
        hub.playSfx("herb");
        hub.appendLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("herbalismo", renderHerbalismoUI);
})(window);
