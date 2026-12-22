/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 106: UI BANCADA 5 — COZINHA MONSTRUOSA
   Arquivo: js/ui/bancadas/cozinha-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/cozinha.js (LIVRO_ALMA_COZINHA)
   Funcionalidades:
     - Construtor de Refeição Mágica ou Petiscos (rola dados por nível) com
       validade automática de 24h sincronizada com o ⏳ Relógio
     - Seleção das 21 Mutações Culinárias filtradas pelo nível de Cozinheiro
     - Gestão e aprendizado dos 11 Temperos Metamágicos + Rolador Menu do Caos
     - Tabelas rápidas: Porte → Refeições e Condensado Arcano (Mixologista)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de cozinha-ui.js.");
    return;
  }

  let creatureName = "Urso-Coruja";
  let asSnacks = false;
  let useBrownWildcard = false;
  let pickedMutations = [];
  let pickedSpices = [];
  let selectedLearnSpiceId = "";

  function renderCozinhaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cozApi = global.LIVRO_ALMA_COZINHA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;

    if (rightTitleEl) rightTitleEl.textContent = "🌶️ Temperos Metamágicos Conhecidos (11)";
    if (!hubData || !cozApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/cozinha.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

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
    if (unknownSpices.length && !unknownSpices.some((s) => s.id === selectedLearnSpiceId)) {
      selectedLearnSpiceId = unknownSpices[0].id;
    }

    pickedMutations = pickedMutations.filter((id) => eligibleMuts.some((m) => m.id === id));
    pickedSpices = pickedSpices.filter((id) => knownSpiceIds.has(id));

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
        <label for="coz-creature-inp">Ingrediente Principal (Criatura Abatida)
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
        ${canBrown ? `
          <label class="check-pill" for="coz-brown-wild">
            <input type="checkbox" id="coz-brown-wild" name="cozinhaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}>
            <span>🌟 Ramo Marrom</span>
          </label>` : ""}
      </div>

      <!-- SELEÇÃO DE MUTAÇÕES CULINÁRIAS ELEGÍVEIS -->
      <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🧬 Mutações no Prato (${pickedMutations.length} marcada[s])</strong>
          <span class="badge badge-ink">${eligibleMuts.length} elegíveis</span>
        </div>
        ${eligibleMuts.length ? `
          <div class="tactical-checks" style="max-height:175px; overflow-y:auto;">
            ${eligibleMuts.map((m) => {
              const on = pickedMutations.includes(m.id);
              return `
                <label class="check-pill" for="coz-mut-${hub.esc(m.id)}" title="${hub.esc(m.effect)}">
                  <input type="checkbox" id="coz-mut-${hub.esc(m.id)}" name="cozinhaMut_${hub.esc(m.id)}" data-coz-mut="${hub.esc(m.id)}" ${on ? "checked" : ""}>
                  <span>${m.kind === "Maléfica" ? "☠️" : "✨"} ${hub.esc(m.name)} <small class="muted-note">(${hub.esc(m.tier)})</small></span>
                </label>`;
            }).join("")}
          </div>` : `<div class="muted-note">Nenhuma mutação culinária liberada para este perfil (requer Cozinheiro ou Talento Iniciado em Cozinha Mágica).</div>`}
      </div>

      <button type="button" id="btn-coz-cook" class="btn btn-wax full-width" style="margin-bottom:0.55rem;" ${!access.ok ? "disabled" : ""}>
        🔥 Cozinhar ${asSnacks ? `Petiscos (${snackDice})` : "Refeição Mágica"} de ${hub.esc(creatureName || "Criatura")}
      </button>

      <details class="feature-card" style="border-left-color:var(--steel);">
        <summary style="cursor:pointer; font-weight:700; font-size:0.8rem;">📏 Tabela de Porte → Refeições &amp; Condensado Arcano</summary>
        <div style="margin-top:0.35rem; font-size:0.76rem;">
          ${cozApi.CREATURE_SIZE_MEALS.map((sz) => `<div><strong>${sz.size}:</strong> ${sz.meals >= 9999 ? "Incontável" : `${sz.meals} refeições`} <span class="muted-note">(${sz.examples})</span></div>`).join("")}
          <div class="mini-label" style="margin-top:0.35rem;">Condensado Arcano (Mixologista — Dias)</div>
          <div>Comum: ${cozApi.CONDENSADO_ARCANO_DAYS.comum}d • Incomum: ${cozApi.CONDENSADO_ARCANO_DAYS.incomum}d • Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.raro}d • Muito Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.muito_raro}d • Lendário: ${cozApi.CONDENSADO_ARCANO_DAYS.lendario}d</div>
        </div>
      </details>
    `;

    // Eventos Esquerda
    leftEl.querySelector("#coz-creature-inp").oninput = (e) => { creatureName = e.target.value; };
    leftEl.querySelector("#btn-coz-meal").onclick = () => { asSnacks = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-coz-snack").onclick = () => { asSnacks = true; hub.playSfx("click"); hub.render(prof); };
    const chkBr = leftEl.querySelector("#coz-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    leftEl.querySelector("#btn-coz-chaos").onclick = () => {
      const r = cozApi.rollChaosMenu();
      hub.playSfx("dice");
      const msg = `🎲 Menu do Caos (1d12): <strong>${hub.esc(r.label)}</strong>${r.spice ? ` — ${hub.esc(r.spice.effect)}` : ""}`;
      hub.appendLog(msg, "log-hit");
      hub.toast(msg, 4500);
    };

    leftEl.querySelectorAll("[data-coz-mut]").forEach((chk) => {
      chk.onchange = () => {
        const id = chk.dataset.cozMut;
        if (chk.checked) { if (!pickedMutations.includes(id)) pickedMutations.push(id); }
        else pickedMutations = pickedMutations.filter((x) => x !== id);
        hub.render(prof);
      };
    });

    leftEl.querySelector("#btn-coz-cook").onclick = () => {
      const res = cozApi.cookMonsterMeal({
        creatureName,
        asSnacks,
        mutationIds: pickedMutations,
        spiceIds: pickedSpices
      }, prof, { useBrownWildcard });
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("cook");
      hub.appendLog(hub.esc(res.summary), "log-hit");
      hub.toast(hub.esc(res.summary));
      hub.refreshAll(prof);
    };

    // Coluna Direita: Temperos Metamágicos Conhecidos + Aprender
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    rightEl.innerHTML = `
      ${unknownSpices.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender Tempero Metamágico</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Escolhas livres: ${allowance.remainingFreePicks}</span>
          </div>
          <label for="coz-learn-sel" class="mini-label" style="display:block;">Tempero desconhecido:
            <select id="coz-learn-sel" name="cozinhaLearnSpice" style="width:100%; margin-top:0.2rem;">
              ${unknownSpices.map((s) => `<option value="${hub.esc(s.id)}" ${s.id === selectedLearnSpiceId ? "selected" : ""}>[${s.d12}] ${hub.esc(s.name)} (CD ${s.craftDC} • ${hub.esc(fmtIng(s.ingredients))})</option>`).join("")}
            </select>
          </label>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm())
              ? `<button type="button" id="btn-coz-learn-free" class="btn btn-gold btn-sm">+ Registrar Tempero</button>` : ""}
            <button type="button" id="btn-coz-study" class="btn btn-ink btn-sm" ${!access.ok ? "disabled" : ""}>🎲 Estudar (1h • Teste CD)</button>
          </div>
        </div>` : ""}

      <p class="muted-note" style="margin-bottom:0.4rem;">Marque os temperos que deseja aplicar no próximo preparo (os Ramos serão consumidos ao cozinhar):</p>
      <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:380px; overflow-y:auto;">
        ${knownSpices.map((sp) => {
          const on = pickedSpices.includes(sp.id);
          const stock = hubData.checkHerbStockForRecipe(herbsBag, sp.ingredients, prof, { useBrownWildcard });
          return `
            <div class="feature-card" style="border-left-color:${on ? "var(--wax)" : (stock.ok ? "var(--gold)" : "var(--border-strong)")};">
              <div class="box-header" style="margin-bottom:0.15rem;">
                <label class="inline-field" for="coz-sp-${hub.esc(sp.id)}" style="cursor:pointer;">
                  <input type="checkbox" id="coz-sp-${hub.esc(sp.id)}" name="cozinhaSpice_${hub.esc(sp.id)}" data-coz-sp="${hub.esc(sp.id)}" ${on ? "checked" : ""} ${!stock.ok && !on ? "disabled" : ""}>
                  <strong>[${sp.d12}] ${hub.esc(sp.name)}</strong>
                </label>
                <span class="badge ${stock.ok ? "badge-emerald" : "badge-wax"}">${stock.ok ? "Ramos OK" : "Sem Ramos"}</span>
              </div>
              <div class="muted-note" style="font-size:0.75rem;">🌿 ${hub.esc(fmtIng(sp.ingredients))}</div>
              <p style="font-size:0.79rem; margin-top:0.12rem;">${hub.esc(sp.effect)}</p>
            </div>`;
        }).join("")}
      </div>
    `;

    const selL = rightEl.querySelector("#coz-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnSpiceId = e.target.value; };
    const btnLf = rightEl.querySelector("#btn-coz-learn-free");
    if (btnLf) {
      btnLf.onclick = () => {
        const res = hubData.learnRecipe("cozinha", selectedLearnSpiceId, "Escolha na Cozinha Monstruosa", prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.appendLog(`📖 Tempero aprendido: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit");
        hub.toast(`📖 Tempero <strong>${hub.esc(res.recipe.name)}</strong> aprendido!`);
        hub.refreshAll(prof);
      };
    }
    const btnSt = rightEl.querySelector("#btn-coz-study");
    if (btnSt) {
      btnSt.onclick = () => {
        const res = hubData.rollStudyRecipe("cozinha", selectedLearnSpiceId, prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.success ? "unlock" : "jam");
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    }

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
})(window);
