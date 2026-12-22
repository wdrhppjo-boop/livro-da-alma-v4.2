/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 105: UI BANCADA 4 — BOMBAS & PÓLVORAS
   Arquivo: js/ui/bancadas/bombas-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/bombas.js (LIVRO_ALMA_BOMBAS)
   Funcionalidades:
     - 18 Bombas + variantes Bombinhas (metade do custo / efeito compacto)
     - Seletor das 11 Pólvoras Especiais com descrição ao vivo do efeito
     - Trava dupla (Kit de Alquimista proficiente + posse física)
     - Receitas conhecidas, Estudo (CD) e fabricação CSPRNG com envio ao Cinto
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de bombas-ui.js.");
    return;
  }

  let isBombinha = false;
  let selectedPowderId = "negra";
  let useBrownWildcard = false;
  let searchQuery = "";
  let selectedLearnId = "";

  function renderBombasUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const bombApi = global.LIVRO_ALMA_BOMBAS;

    if (rightTitleEl) rightTitleEl.textContent = "💣 Projetos de Bombas & Bombinhas Conhecidos";
    if (!hubData || !bombApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/bombas.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("bombas", prof);

    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const knownIds = new Set(hubData.getKnownRecipes("bombas", prof));
    const allowance = hubData.getRecipeAllowance("bombas", prof);
    const throwDC = bombApi.getBombThrowDC(prof);
    const knownList = bombApi.BOMBS_DB.filter((b) => knownIds.has(b.id));
    const unknownList = bombApi.BOMBS_DB.filter((b) => !knownIds.has(b.id));
    if (unknownList.length && !unknownList.some((b) => b.id === selectedLearnId)) {
      selectedLearnId = unknownList[0].id;
    }

    const activePowder = bombApi.BOMB_POWDERS.find((p) => p.id === selectedPowderId) || bombApi.BOMB_POWDERS[0];

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}

      <div class="box-header">
        <span class="mini-label">💣 Bancada Explosiva</span>
        <div class="tag-list">
          <span class="badge badge-gold">${knownList.length} / ${bombApi.BOMBS_DB.length} Projetos</span>
          <span class="badge badge-wax">🎯 CD Arremesso: ${throwDC}</span>
        </div>
      </div>

      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${!isBombinha ? "active" : ""}" id="btn-bmb-std">💣 Bomba Padrão (50% preço)</button>
        <button type="button" class="seg-btn ${isBombinha ? "active" : ""}" id="btn-bmb-mini">💥 Bombinha (25% preço)</button>
      </div>

      <div class="feature-card" style="border-left-color:var(--amber-warn); margin-bottom:0.55rem;">
        <label for="bmb-powder-sel" class="mini-label" style="display:block;">Pólvora Utilizada (11 Pólvoras do Guia):
          <select id="bmb-powder-sel" name="bombaPowderSelect" style="width:100%; margin-top:0.2rem;">
            ${bombApi.BOMB_POWDERS.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedPowderId ? "selected" : ""}>${hub.esc(p.name)}</option>`).join("")}
          </select>
        </label>
        <p style="font-size:0.79rem; margin-top:0.25rem;"><strong>Efeito da Pólvora:</strong> ${hub.esc(activePowder.effect)}</p>
      </div>

      ${canBrown ? `
        <label class="check-pill" for="bmb-brown-wild" style="margin-bottom:0.5rem;">
          <input type="checkbox" id="bmb-brown-wild" name="bombaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}>
          <span>🌟 Usar Ramo Marrom Coringa (Curandeiro Nv.10+)</span>
        </label>` : ""}

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold);">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender Novo Projeto de Bomba</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Escolhas livres: ${allowance.remainingFreePicks}</span>
          </div>
          <label for="bmb-learn-sel" class="mini-label" style="display:block;">Projeto desconhecido:
            <select id="bmb-learn-sel" name="bombaLearnSelect" style="width:100%; margin-top:0.2rem;">
              ${unknownList.map((b) => `<option value="${hub.esc(b.id)}" ${b.id === selectedLearnId ? "selected" : ""}>${hub.esc(b.name)} (CD ${b.craftDC} • ${hub.fmtPo(b.pricePo)})</option>`).join("")}
            </select>
          </label>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm())
              ? `<button type="button" id="btn-bmb-learn-free" class="btn btn-gold btn-sm">+ Registrar Projeto</button>` : ""}
            <button type="button" id="btn-bmb-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • Teste INT)</button>
          </div>
        </div>` : ""}
    `;

    leftEl.querySelector("#btn-bmb-std").onclick = () => { isBombinha = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-bmb-mini").onclick = () => { isBombinha = true; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#bmb-powder-sel").onchange = (e) => { selectedPowderId = e.target.value; hub.render(prof); };
    const chkBr = leftEl.querySelector("#bmb-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#bmb-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };
    const btnFree = leftEl.querySelector("#btn-bmb-learn-free");
    if (btnFree) {
      btnFree.onclick = () => {
        const res = hubData.learnRecipe("bombas", selectedLearnId, "Escolha na Bancada de Bombas", prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.appendLog(`📖 Projeto aprendido: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit");
        hub.toast(`📖 Projeto <strong>${hub.esc(res.recipe.name)}</strong> aprendido!`);
        hub.refreshAll(prof);
      };
    }
    const btnStudy = leftEl.querySelector("#btn-bmb-study");
    if (btnStudy) {
      btnStudy.onclick = () => {
        const res = hubData.rollStudyRecipe("bombas", selectedLearnId, prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.success ? "unlock" : "jam");
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    }

    // Coluna Direita: Lista de Bombas Conhecidas
    const q = hubData.norm(searchQuery);
    const filtered = knownList.filter((b) => !q || hubData.norm(`${b.name} ${b.effect} ${b.bombinhaEffect} ${b.recipe}`).includes(q));
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="bmb-search-inp" name="bombaSearch" placeholder="🔍 Filtrar bombas conhecidas..." value="${hub.esc(searchQuery)}">
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((b) => {
            const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
            const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
            const herbChk = hasHerbs
              ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard })
              : { ok: true, missing: [] };
            const canBuild = access.ok && herbChk.ok;
            return `
              <div class="feature-card" style="border-left-color:var(--amber-warn);">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${isBombinha ? "💥 Bombinha: " : "💣 "}${hub.esc(b.name)} <small class="muted-note">(CD ${b.craftDC})</small></strong>
                  <button type="button" class="btn btn-sm ${canBuild ? "btn-wax" : "btn-ink"}" data-bmb-craft="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""}>🎲 Montar (${hub.fmtPo(costPo)})</button>
                </div>
                <div class="tag-list">
                  <span class="badge badge-ink">Raio: ${isBombinha ? "1,5 m / Alvo" : `${b.radiusM} m`}</span>
                  <span class="badge badge-steel">TR: ${hub.esc(b.save)}</span>
                  ${b.dmgDice ? `<span class="badge badge-wax">${hub.esc(b.dmgDice)} ${hub.esc(b.dmgType || "")}</span>` : ""}
                </div>
                <p style="font-size:0.79rem; margin-top:0.15rem;">${hub.esc(isBombinha ? b.bombinhaEffect : b.effect)}</p>
                <div class="muted-note" style="font-size:0.74rem;">Componentes: ${hub.esc(b.recipe)}</div>
                ${!herbChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Faltam Ramos: ${hub.esc(herbChk.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhum projeto encontrado neste filtro.</div>`}
    `;

    rightEl.querySelector("#bmb-search-inp").oninput = (e) => { searchQuery = e.target.value; hub.render(prof); };

    rightEl.querySelectorAll("[data-bmb-craft]").forEach((btn) => {
      btn.onclick = () => {
        const res = bombApi.executeCraftBomb(btn.dataset.bmbCraft, prof, {
          isBombinha,
          powderId: selectedPowderId,
          useBrownWildcard
        });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.exploded ? "bomb" : (res.success ? "anvil" : "jam"));
        hub.appendLog(hub.esc(res.reason), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.reason));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("bombas", renderBombasUI);
})(window);
