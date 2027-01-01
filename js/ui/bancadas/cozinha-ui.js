/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.10: BANCADA 5 — COZINHA MONSTRUOSA
   Arquivo: js/ui/bancadas/cozinha-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/cozinha.js (LIVRO_ALMA_COZINHA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual, validade 24h e rolagens digitais
     - Preparo de Refeições/Petiscos e Estudo de Temperos convertidos para o
       padrão presencial "Êxito / Fracasso" (com campo para resultado
       físico dos dados de Petiscos)
     - Menu do Caos (1d12) convertido em consulta rápida para dado físico
     - Tabelas de Porte → Refeições e Condensado Arcano preservadas na bancada
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let creatureName = "Urso-Coruja";
  let asSnacks = false;
  let snackRollQty = 2;
  let mealPortions = 1;
  let useBrownWildcard = false;
  let pickedMutations = [];
  let pickedSpices = [];
  let selectedLearnSpiceId = "";
  let chaosLookupD12 = "";

  function mergeSpiceIngredients(spiceIds, cozApi) {
    const req = {};
    const list = (cozApi && Array.isArray(cozApi.METAMAGIC_SPICES)) ? cozApi.METAMAGIC_SPICES : [];
    (spiceIds || []).forEach((sid) => {
      const sp = list.find((s) => s && s.id === sid);
      if (!sp || !sp.ingredients) return;
      Object.keys(sp.ingredients).forEach((color) => {
        const n = Math.max(0, parseInt(sp.ingredients[color], 10) || 0);
        if (n > 0) req[color] = (req[color] || 0) + n;
      });
    });
    return req;
  }

  function consumeHerbsSafe(prof, reqMap, allowBrown) {
    if (!reqMap || !Object.keys(reqMap).length) return true;
    if (!prof || !prof.inventory || !prof.inventory.herbs) return false;
    const bag = prof.inventory.herbs;
    let brownAvail = allowBrown ? Math.max(0, parseInt(bag.marrom, 10) || 0) : 0;
    const plan = {};

    const keys = Object.keys(reqMap);
    for (let i = 0; i < keys.length; i++) {
      const color = keys[i];
      const need = Math.max(0, parseInt(reqMap[color], 10) || 0);
      if (need <= 0) continue;
      const have = Math.max(0, parseInt(bag[color], 10) || 0);
      const useExact = Math.min(have, need);
      const missing = need - useExact;
      if (missing > 0) {
        if (!allowBrown || brownAvail < missing) return false;
        brownAvail -= missing;
        plan.marrom = (plan.marrom || 0) + missing;
      }
      if (useExact > 0) plan[color] = (plan[color] || 0) + useExact;
    }

    Object.keys(plan).forEach((k) => {
      bag[k] = Math.max(0, (parseInt(bag[k], 10) || 0) - plan[k]);
    });
    return true;
  }

  function handleStudySpiceOutcome(outcome, spiceId, prof, hubData, cozApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const sp = (cozApi.METAMAGIC_SPICES || []).find((s) => s && s.id === spiceId);
    if (!sp) return;

    if (outcome === "fail") {
      const msg = `<strong>Estudo sem êxito:</strong> o tempero <strong>${hub.esc(sp.name)}</strong> (CD ${sp.craftDC}) não foi dominado nesta tentativa.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("cozinha", sp.id, sp.name, prof);
    } else if (typeof hubData.learnRecipe === "function") {
      hubData.learnRecipe("cozinha", sp.id, "Estudo (Êxito)", prof);
    }

    const msg = `<strong>Tempero dominado!</strong> <strong>${hub.esc(sp.name)}</strong> agora disponível para seus pratos.`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleCookOutcome(outcome, prof, hubData, cozApi, tastingDC, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const cleanCreature = (creatureName || "").trim() || "Criatura";
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const spiceReqs = mergeSpiceIngredients(pickedSpices, cozApi);

    if (Object.keys(spiceReqs).length) {
      const chk = hubData.checkHerbStockForRecipe(herbsBag, spiceReqs, prof, { useBrownWildcard: allowBrown });
      if (!chk.ok) {
        hub.playSfx("jam");
        hub.toast(`Faltam ramos para os temperos selecionados: ${hub.esc(chk.missing.join(", "))}`);
        return;
      }
      if (!consumeHerbsSafe(prof, spiceReqs, allowBrown)) {
        hub.playSfx("jam");
        hub.toast("Ramos insuficientes na bolsa.");
        return;
      }
    }

    if (outcome === "fail") {
      if (st) st.save("cozinha:cook-fail");
      const msg = `<strong>Fracasso no preparo:</strong> o prato de <strong>${hub.esc(cleanCreature)}</strong> queimou/desandou${Object.keys(spiceReqs).length ? " e os ramos dos temperos foram perdidos" : ""}.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const eligibleMuts = cozApi.getEligibleCulinaryMutations(prof) || [];
    const chosenMuts = pickedMutations
      .map((id) => eligibleMuts.find((m) => m && m.id === id))
      .filter(Boolean);
    const chosenSpices = pickedSpices
      .map((id) => (cozApi.METAMAGIC_SPICES || []).find((s) => s && s.id === id))
      .filter(Boolean);

    const qtyOut = asSnacks
      ? Math.max(1, Math.min(30, parseInt(snackRollQty, 10) || 1))
      : Math.max(1, Math.min(20, parseInt(mealPortions, 10) || 1));

    const itemName = asSnacks
      ? `Petiscos de ${cleanCreature}`
      : `Refeição Mágica de ${cleanCreature}`;

    const descParts = [`CD Degustação ${tastingDC}`];
    if (chosenMuts.length) descParts.push(`Mutações: ${chosenMuts.map((m) => `${m.name} (${m.effect})`).join("; ")}`);
    if (chosenSpices.length) descParts.push(`Temperos: ${chosenSpices.map((s) => `${s.name} (${s.effect})`).join("; ")}`);

    hub.addItem({
      name: itemName,
      category: "consumable",
      subType: asSnacks ? "snack" : "meal",
      isConsumable: true,
      qty: qtyOut,
      weightKg: asSnacks ? 0.1 : 0.5,
      valuePo: asSnacks ? 2 : 5,
      desc: descParts.join(" | ")
    }, prof);

    if (st) st.save("cozinha:cook-ok");
    const msg = `<strong>Preparo pronto!</strong> <strong>${qtyOut}× ${hub.esc(itemName)}</strong> adicionado ao Inventário!`;
    hub.playSfx("cook");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderCozinhaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cozApi = global.LIVRO_ALMA_COZINHA;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;

    if (rightTitleEl) rightTitleEl.textContent = "Temperos Metamágicos Conhecidos";
    if (!hubData || !cozApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor da Cozinha não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("cozinha", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const cookLvl = hubData.getClassLevel(prof, "cozinheiro");
    const tastingDC = cozApi.getTastingDC(prof);
    const snackDice = cozApi.getCookSnackDice(Math.max(1, cookLvl));
    const eligibleMuts = cozApi.getEligibleCulinaryMutations(prof) || [];
    const knownSpiceIds = new Set(hubData.getKnownRecipes("cozinha", prof));
    const allowance = hubData.getRecipeAllowance("cozinha", prof);

    const allSpices = Array.isArray(cozApi.METAMAGIC_SPICES) ? cozApi.METAMAGIC_SPICES : [];
    const knownSpices = allSpices.filter((s) => knownSpiceIds.has(s.id));
    const unknownSpices = allSpices.filter((s) => !knownSpiceIds.has(s.id));
    if (unknownSpices.length && !unknownSpices.some((s) => s.id === selectedLearnSpiceId)) selectedLearnSpiceId = unknownSpices[0].id;
    const selUnknownSpice = unknownSpices.find((s) => s.id === selectedLearnSpiceId) || null;

    pickedMutations = pickedMutations.filter((id) => eligibleMuts.some((m) => m.id === id));
    pickedSpices = pickedSpices.filter((id) => knownSpiceIds.has(id));

    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const totalSpiceReq = mergeSpiceIngredients(pickedSpices, cozApi);
    const totalStockChk = Object.keys(totalSpiceReq).length
      ? hubData.checkHerbStockForRecipe(herbsBag, totalSpiceReq, prof, { useBrownWildcard: canBrown && useBrownWildcard })
      : { ok: true, missing: [] };
    const canCookNow = Boolean(access.ok && totalStockChk.ok && String(creatureName || "").trim().length > 0);

    const chaosVal = chaosLookupD12 !== "" ? Math.max(1, Math.min(12, parseInt(chaosLookupD12, 10) || 0)) : 0;
    const chaosHit = chaosVal >= 1 && chaosVal <= 11
      ? allSpices.find((s) => Number(s.d12) === chaosVal) || null
      : null;

    const fmtIng = (ing) => herbApi && typeof herbApi.formatIngredientsText === "function"
      ? herbApi.formatIngredientsText(ing)
      : Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ");

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">Fogão de Campanha</span>
        <div class="tag-list">
          <span class="badge badge-gold">CD Degustação: ${tastingDC}</span>
          <span class="badge badge-emerald">Petiscos: ${hub.esc(snackDice)}</span>
        </div>
      </div>

      <div class="field-pair" style="margin-bottom:0.45rem;">
        <label for="coz-creature-inp">Ingrediente Principal
          <input type="text" id="coz-creature-inp" name="cozinhaCreatureName" value="${hub.esc(creatureName)}" placeholder="Ex.: Cocatriz, Hidra...">
        </label>
        <div style="display:flex; flex-direction:column; gap:0.2rem;">
          <span class="mini-label">Formato do Preparo</span>
          <div class="segmented">
            <button type="button" class="seg-btn ${!asSnacks ? "active" : ""}" id="btn-coz-meal">Refeição</button>
            <button type="button" class="seg-btn ${asSnacks ? "active" : ""}" id="btn-coz-snack">Petiscos (${hub.esc(snackDice)})</button>
          </div>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.45rem;">
        ${asSnacks
          ? `<label for="coz-qty-inp" class="inline-field">Qtd. obtida (${hub.esc(snackDice)} físico):
               <input type="number" id="coz-qty-inp" min="1" max="30" value="${snackRollQty}" style="width:62px; text-align:center;">
             </label>`
          : `<label for="coz-portions-inp" class="inline-field">Porções:
               <input type="number" id="coz-portions-inp" min="1" max="20" value="${mealPortions}" style="width:62px; text-align:center;">
             </label>`}
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">Bolsa de Ramos</button>
        ${(pickedMutations.length || pickedSpices.length) ? `<button type="button" id="btn-coz-clear-picks" class="btn btn-ink btn-sm">↺ Limpar</button>` : ""}
        ${canBrown ? `<label class="check-pill" for="coz-brown-wild"><input type="checkbox" id="coz-brown-wild" name="cozinhaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>Ramo Marrom</span></label>` : ""}
      </div>

      <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>Mutações no Prato (${pickedMutations.length})</strong><span class="badge badge-ink">${eligibleMuts.length} elegíveis</span></div>
        ${eligibleMuts.length ? `
          <div class="tactical-checks">
            ${eligibleMuts.map((m) => `
              <label class="check-pill" for="coz-mut-${hub.esc(m.id)}" title="${hub.esc(m.effect)}">
                <input type="checkbox" id="coz-mut-${hub.esc(m.id)}" data-coz-mut="${hub.esc(m.id)}" ${pickedMutations.includes(m.id) ? "checked" : ""}>
                <span>${m.kind === "Maléfica" ? "[Maléfica] " : ""}${hub.esc(m.name)}</span>
              </label>`).join("")}
          </div>` : `<div class="muted-note">Nenhuma mutação culinária liberada para este perfil.</div>`}
      </div>

      <div class="parchment-box" style="padding:0.5rem 0.6rem; border-color:var(--wax); margin-bottom:0.55rem;">
        <div class="muted-note" style="font-size:0.76rem; margin-bottom:0.35rem;">
          <strong>${asSnacks ? `Petiscos (${snackRollQty}×)` : `Refeição (${mealPortions}×)`} de ${hub.esc(creatureName.trim() || "Criatura")}</strong>
          ${pickedSpices.length ? ` • ${pickedSpices.length} tempero(s) (${hub.esc(fmtIng(totalSpiceReq))})` : ""}
        </div>
        ${!totalStockChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.3rem;">Faltam ramos p/ os temperos: ${hub.esc(totalStockChk.missing.join(", "))}</div>` : ""}
        ${!String(creatureName || "").trim() ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.3rem;">Informe o ingrediente principal antes de cozinhar.</div>` : ""}
        ${canCookNow ? `
          <div class="inline-controls wrap" style="gap:0.38rem;">
            <button type="button" id="btn-coz-ok" class="btn btn-emerald btn-sm" style="flex:1;">Êxito (Cozinhar)</button>
            <button type="button" id="btn-coz-fail" class="btn btn-wax btn-sm" style="flex:1;">Fracasso</button>
          </div>` : (!access.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Utensílios de Cozinheiro necessários no inventário.</div>` : "")}
      </div>

      <!-- MENU DO CAOS (CONSULTA FÍSICA 1d12) & TABELAS DE REFERÊNCIA -->
      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.5rem;">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <strong>Menu do Caos (Consulta 1d12 físico)</strong>
          <input type="number" id="coz-chaos-d12" min="1" max="12" value="${hub.esc(chaosLookupD12)}" placeholder="1–12" style="width:66px; text-align:center;">
        </div>
        ${chaosVal === 12
          ? `<div style="font-size:0.78rem;"><strong>[12] Caos Culinário Supremo:</strong> o Mestre escolhe um efeito surpresa ou combina dois temperos metamágicos no mesmo prato!</div>`
          : (chaosHit
            ? `<div style="font-size:0.78rem;"><strong>[${chaosHit.d12}] ${hub.esc(chaosHit.name)}:</strong> ${hub.esc(chaosHit.effect)}</div>`
            : `<div class="muted-note" style="font-size:0.74rem;">Role 1d12 na mesa e informe o número para consultar o efeito correspondente.</div>`)}
      </div>

      <details class="feature-card" style="border-left-color:var(--steel);">
        <summary style="cursor:pointer; font-weight:700; font-size:0.8rem;">Tabelas: Porte → Refeições &amp; Condensado Arcano</summary>
        <div style="margin-top:0.38rem; font-size:0.75rem;">
          <div class="mini-label">Porte da Criatura → Rendimento</div>
          ${(cozApi.CREATURE_SIZE_MEALS || []).map((sz) => `<div><strong>${hub.esc(sz.size)}:</strong> ${sz.meals >= 9999 ? "Incontável" : `${sz.meals} refeição(ões)`} <span class="muted-note">(${hub.esc(sz.examples || "")})</span></div>`).join("")}
          ${cozApi.CONDENSADO_ARCANO_DAYS ? `
            <div class="mini-label" style="margin-top:0.4rem;">Condensado Arcano (Mixologista)</div>
            <div>Comum: ${cozApi.CONDENSADO_ARCANO_DAYS.comum}d • Incomum: ${cozApi.CONDENSADO_ARCANO_DAYS.incomum}d • Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.raro}d • Muito Raro: ${cozApi.CONDENSADO_ARCANO_DAYS.muito_raro}d • Lendário: ${cozApi.CONDENSADO_ARCANO_DAYS.lendario}d</div>` : ""}
        </div>
      </details>`;

    leftEl.querySelector("#coz-creature-inp").oninput = (e) => { creatureName = e.target.value; };
    leftEl.querySelector("#btn-coz-meal").onclick = () => { asSnacks = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-coz-snack").onclick = () => { asSnacks = true; hub.playSfx("click"); hub.render(prof); };

    const qSnk = leftEl.querySelector("#coz-qty-inp");
    if (qSnk) qSnk.onchange = (e) => { snackRollQty = Math.max(1, Math.min(30, parseInt(e.target.value, 10) || 1)); hub.render(prof); };
    const qPrt = leftEl.querySelector("#coz-portions-inp");
    if (qPrt) qPrt.onchange = (e) => { mealPortions = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); hub.render(prof); };

    const chkBr = leftEl.querySelector("#coz-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    const btnClr = leftEl.querySelector("#btn-coz-clear-picks");
    if (btnClr) btnClr.onclick = () => { pickedMutations = []; pickedSpices = []; hub.playSfx("click"); hub.render(prof); };

    leftEl.querySelectorAll("[data-coz-mut]").forEach((chk) => {
      chk.onchange = () => {
        const id = chk.dataset.cozMut;
        if (chk.checked) { if (!pickedMutations.includes(id)) pickedMutations.push(id); }
        else pickedMutations = pickedMutations.filter((x) => x !== id);
        hub.render(prof);
      };
    });

    const btnCozOk = leftEl.querySelector("#btn-coz-ok");
    if (btnCozOk) btnCozOk.onclick = () => handleCookOutcome("success", prof, hubData, cozApi, tastingDC, hub);
    const btnCozFail = leftEl.querySelector("#btn-coz-fail");
    if (btnCozFail) btnCozFail.onclick = () => handleCookOutcome("fail", prof, hubData, cozApi, tastingDC, hub);

    const chInp = leftEl.querySelector("#coz-chaos-d12");
    if (chInp) {
      chInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        chaosLookupD12 = e.target.value;
        hub.render(prof);
        const re = global.document.querySelector("#coz-chaos-d12");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    rightEl.innerHTML = `
      ${unknownSpices.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>Aprender / Estudar Tempero</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="coz-learn-sel" name="cozinhaLearnSpice" style="width:100%; margin-top:0.2rem;">
            ${unknownSpices.map((s) => `<option value="${hub.esc(s.id)}" ${s.id === selectedLearnSpiceId ? "selected" : ""}>[${s.d12}] ${hub.esc(s.name)} (CD ${s.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-coz-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${selUnknownSpice && access.ok ? hub.renderOutcomeButtons({
              dcText: `Estudo CD ${selUnknownSpice.craftDC}`,
              successAttr: `id="btn-coz-study-ok"`,
              failAttr: `id="btn-coz-study-fail"`,
              disabled: false
            }) : ""}
          </div>
        </div>` : ""}

      <div style="display:flex; flex-direction:column; gap:0.42rem;">
        ${knownSpices.map((sp) => {
          const on = pickedSpices.includes(sp.id);
          const stock = hubData.checkHerbStockForRecipe(herbsBag, sp.ingredients, prof, { useBrownWildcard: canBrown && useBrownWildcard });
          const canToggle = stock.ok || on;
          return `
            <div class="feature-card" style="border-left-color:${on ? "var(--wax)" : (stock.ok ? "var(--gold)" : "var(--border-strong)")};">
              <div class="box-header" style="margin-bottom:0.15rem;">
                ${canToggle ? `
                  <label class="inline-field" for="coz-sp-${hub.esc(sp.id)}" style="cursor:pointer;">
                    <input type="checkbox" id="coz-sp-${hub.esc(sp.id)}" data-coz-sp="${hub.esc(sp.id)}" ${on ? "checked" : ""}>
                    <strong>[${sp.d12}] ${hub.esc(sp.name)}</strong>
                  </label>` : `<strong>[${sp.d12}] ${hub.esc(sp.name)}</strong>`}
                <span class="badge ${stock.ok ? "badge-emerald" : "badge-wax"}">${stock.ok ? "Ramos OK" : "Sem Ramos"}</span>
              </div>
              <div class="muted-note" style="font-size:0.75rem;">${hub.esc(fmtIng(sp.ingredients))}</div>
              ${!stock.ok && stock.missing && stock.missing.length ? `<div class="muted-note" style="font-size:0.73rem; color:var(--wax);">Faltam: ${hub.esc(stock.missing.join(", "))}</div>` : ""}
              <p style="font-size:0.79rem; margin-top:0.12rem; margin-bottom:0;">${hub.esc(sp.effect)}</p>
            </div>`;
        }).join("")}
      </div>`;

    const selL = rightEl.querySelector("#coz-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnSpiceId = e.target.value; hub.render(prof); };
    const btnLf = rightEl.querySelector("#btn-coz-learn-free");
    if (btnLf) btnLf.onclick = () => {
      const res = hubData.learnRecipe("cozinha", selectedLearnSpiceId, "Escolha na Cozinha", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`Tempero: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnStOk = rightEl.querySelector("#btn-coz-study-ok");
    if (btnStOk) btnStOk.onclick = () => handleStudySpiceOutcome("success", selectedLearnSpiceId, prof, hubData, cozApi, hub);
    const btnStFail = rightEl.querySelector("#btn-coz-study-fail");
    if (btnStFail) btnStFail.onclick = () => handleStudySpiceOutcome("fail", selectedLearnSpiceId, prof, hubData, cozApi, hub);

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
