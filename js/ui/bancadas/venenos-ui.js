/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 104: UI BANCADA 3 — VENENOS (30)
   Arquivo: js/ui/bancadas/venenos-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Funcionalidades:
     - Alerta preventivo dos 8 Venenos Ilegais (multa 10× — mesa presencial)
     - Destilação CSPRNG com escolha de crítico (2 doses ou +1 CD), Mão Firme
       (Curandeiro Nv.7+) e Ramo Marrom Coringa (Curandeiro Nv.10+)
     - Aprendizado de fórmulas (escolhas gratuitas + Análise Toxicológica)
     - Extração pós-combate e compra dos 30 Ingredientes Especiais
     - Painel de Toxicologia do Curandeiro (Alterar tipo, Diluir, Síntese Nv.8
       e Reagente Saturado Nv.15)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de venenos-ui.js.");
    return;
  }

  let useBrownWildcard = false;
  let critMode = "doses"; // "doses" | "dc"
  let advanceTime = true;
  let searchQuery = "";
  let groupFilter = "all";
  let appFilter = "all";
  let selectedLearnId = "";
  let selectedExtractIngId = "ing_vesicula_peconha";
  let extractCr = 1;
  let selectedToxItemId = "";
  let toxNewAppType = "ferimento";
  let toxCreatureName = "";

  function renderVenenosUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const venApi = global.LIVRO_ALMA_VENENOS;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "☠️ Fórmulas de Venenos Conhecidas (Destilação)";
    if (!hubData || !venApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/venenos.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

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
    if (unknownList.length && !unknownList.some((v) => v.id === selectedLearnId)) {
      selectedLearnId = unknownList[0].id;
    }

    const doseItems = ((prof.inventory && prof.inventory.items) || [])
      .filter((it) => it && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0);
    if (doseItems.length && !doseItems.some((it) => it.id === selectedToxItemId)) {
      selectedToxItemId = doseItems[0].id;
    }

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}

      ${audit.hasIllegal ? `
        <div class="lock-notice" style="margin-bottom:0.55rem;">
          <strong>${hub.esc(audit.verdict)}</strong>
          <div style="font-size:0.75rem; margin-top:0.15rem;">${hub.esc(audit.cautionHint)}</div>
        </div>` : ""}

      <div class="box-header">
        <span class="mini-label">☠️ Laboratório Toxicológico</span>
        <div class="tag-list">
          <span class="badge badge-wax">${knownList.length} / ${venApi.LIST.length} Fórmulas</span>
          <span class="badge badge-steel">Teste: ${checkBonus.attr} +${checkBonus.bonus}${checkBonus.reliableFloor ? " (Mão Firme)" : ""}</span>
          ${allowance.specialist ? `<span class="badge badge-gold">⚡ Especialista (½ tempo)</span>` : ""}
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <label for="ven-crit-mode" class="inline-field">20 Natural:
          <select id="ven-crit-mode" name="venenoCritMode">
            <option value="doses" ${critMode === "doses" ? "selected" : ""}>2 Doses</option>
            <option value="dc" ${critMode === "dc" ? "selected" : ""}>1 Dose (+1 CD)</option>
          </select>
        </label>
        <label class="check-pill" for="ven-adv-time">
          <input type="checkbox" id="ven-adv-time" name="venenoAdvanceTime" ${advanceTime ? "checked" : ""}>
          <span>⏳ Avançar Relógio</span>
        </label>
        ${canBrown ? `
          <label class="check-pill" for="ven-brown-wild">
            <input type="checkbox" id="ven-brown-wild" name="venenoUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}>
            <span>🌟 Ramo Marrom</span>
          </label>` : ""}
      </div>

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>📖 Aprender / Engenharia Reversa</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Escolhas livres: ${allowance.remainingFreePicks}</span>
          </div>
          <label for="ven-learn-sel" class="mini-label" style="display:block;">Fórmula desconhecida:
            <select id="ven-learn-sel" name="venenoLearnSelect" style="width:100%; margin-top:0.2rem;">
              ${unknownList.map((v) => `<option value="${hub.esc(v.id)}" ${v.id === selectedLearnId ? "selected" : ""}>${v.isIllegal ? "⚠️ [ILEGAL] " : ""}${hub.esc(v.name)} (CD ${v.craftDC} • ${hub.fmtPo(v.pricePo)})</option>`).join("")}
            </select>
          </label>
          <div class="inline-controls wrap" style="margin-top:0.35rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm())
              ? `<button type="button" id="btn-ven-learn-free" class="btn btn-gold btn-sm">+ Registrar Fórmula</button>` : ""}
            <button type="button" id="btn-ven-analyze" class="btn btn-arcane btn-sm" ${!access.ok ? "disabled" : ""} title="Consome 1 dose intacta na mochila e rola teste vs CD">🔬 Analisar Amostra</button>
          </div>
        </div>` : ""}

      <!-- EXTRAÇÃO PÓS-COMBATE & COMPRA DE INGREDIENTES ESPECIAIS -->
      <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>🩸 Extração &amp; Boticário (30 Ingredientes)</strong>
          <span class="badge badge-ink">Na bolsa: ×${venApi.getSpecialIngredientStockCount(selectedExtractIngId, prof)}</span>
        </div>
        <div class="field-pair">
          <label for="ven-ing-sel">Ingrediente Especial
            <select id="ven-ing-sel" name="venenoIngredientSelect">
              ${venApi.SPECIAL_INGREDIENTS.map((ing) => `<option value="${hub.esc(ing.id)}" ${ing.id === selectedExtractIngId ? "selected" : ""}>${hub.esc(ing.name)} (${hub.fmtPo(ing.costPo)} • ×${venApi.getSpecialIngredientStockCount(ing.id, prof)})</option>`).join("")}
            </select>
          </label>
          <label for="ven-ing-cr">ND da Criatura Abatida
            <input type="number" id="ven-ing-cr" name="venenoExtractCr" min="0" max="30" value="${extractCr}">
          </label>
        </div>
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          <button type="button" id="btn-ven-extract" class="btn btn-wax btn-sm" ${!access.ok ? "disabled" : ""}>🩸 Extrair (1d4 • CD ${Math.max(12, 10 + Math.floor(extractCr / 2))})</button>
          <button type="button" id="btn-ven-buy-ing" class="btn btn-gold btn-sm">💰 Comprar 1× (${hub.fmtPo((venApi.getIngredientById(selectedExtractIngId) || {}).costPo || 10)})</button>
        </div>
      </div>

      <!-- TOXICOLOGIA AVANÇADA DO CURANDEIRO -->
      ${(curLvl >= 1 || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--arcane);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">🧪 Toxicologia do Curandeiro (${doseItems.length} dose[s] na mochila)</summary>
          <div style="margin-top:0.4rem;">
            ${doseItems.length ? `
              <label for="ven-tox-item" class="mini-label" style="display:block;">Dose alvo na mochila:
                <select id="ven-tox-item" name="venenoToxDose" style="width:100%; margin-top:0.18rem;">
                  ${doseItems.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedToxItemId ? "selected" : ""}>${hub.esc(it.name)} (×${it.qty})</option>`).join("")}
                </select>
              </label>
              <div class="inline-controls wrap" style="margin-top:0.35rem;">
                <select id="ven-tox-type" name="venenoToxNewType" aria-label="Novo modo de aplicação">
                  ${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${toxNewAppType === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].icon} ${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}
                </select>
                <button type="button" id="btn-ven-tox-retype" class="btn btn-ink btn-sm">Alterar Tipo (1 Ramo)</button>
                <button type="button" id="btn-ven-tox-dilute" class="btn btn-emerald btn-sm">Diluir ×2 (1 Ramo)</button>
              </div>
              ${(curLvl >= 8 || hub.isGm()) ? `
                <div class="inline-controls wrap" style="margin-top:0.35rem;">
                  <input type="text" id="ven-tox-creature" name="venenoToxCreature" value="${hub.esc(toxCreatureName)}" placeholder="Criatura (Nv.8 Síntese)..." style="flex:1;">
                  <button type="button" id="btn-ven-tox-synth" class="btn btn-arcane btn-sm">🩸 Síntese (Nv.8)</button>
                </div>` : ""}
              ${(curLvl >= 15 || hub.isGm()) ? `
                <div style="margin-top:0.35rem;">
                  <button type="button" id="btn-ven-tox-sat" class="btn btn-wax btn-sm">⚗️ Reagente Saturado 2× Dados (Nv.15 • 5 Preto + 5 Azul)</button>
                </div>` : ""}
            ` : `<div class="muted-note">Destile ou obtenha uma dose de veneno no Inventário para aplicar técnicas de Toxicologia.</div>`}
          </div>
        </details>` : ""}
    `;

    // Bindings Esquerda
    leftEl.querySelector("#ven-crit-mode").onchange = (e) => { critMode = e.target.value; };
    leftEl.querySelector("#ven-adv-time").onchange = (e) => { advanceTime = e.target.checked; };
    const brChk = leftEl.querySelector("#ven-brown-wild");
    if (brChk) brChk.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#ven-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; };
    const btnLf = leftEl.querySelector("#btn-ven-learn-free");
    if (btnLf) {
      btnLf.onclick = () => {
        const res = venApi.learnRecipe(selectedLearnId, "Escolha no Kit de Venenos", prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx("unlock");
        hub.appendLog(`📖 Fórmula aprendida: <strong>${hub.esc(res.poison.name)}</strong>.`, "log-hit");
        hub.toast(`📖 Fórmula <strong>${hub.esc(res.poison.name)}</strong> registrada!`);
        hub.refreshAll(prof);
      };
    }
    const btnAn = leftEl.querySelector("#btn-ven-analyze");
    if (btnAn) {
      btnAn.onclick = () => {
        const res = venApi.rollReverseEngineer(selectedLearnId, prof, { ignoreSample: hub.isGm() });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.success ? "unlock" : "jam");
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    }

    leftEl.querySelector("#ven-ing-sel").onchange = (e) => {
      selectedExtractIngId = e.target.value;
      const ing = venApi.getIngredientById(selectedExtractIngId);
      if (ing && ing.crHint != null) extractCr = ing.crHint;
      hub.render(prof);
    };
    leftEl.querySelector("#ven-ing-cr").onchange = (e) => {
      extractCr = Math.max(0, Math.min(30, parseInt(e.target.value, 10) || 0));
      hub.render(prof);
    };
    leftEl.querySelector("#btn-ven-extract").onclick = () => {
      const res = venApi.rollExtractIngredient(selectedExtractIngId, extractCr, prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx(res.success ? "herb" : "jam");
      hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
      hub.toast(hub.esc(res.summary));
      hub.refreshAll(prof);
    };
    leftEl.querySelector("#btn-ven-buy-ing").onclick = () => {
      const ing = venApi.getIngredientById(selectedExtractIngId);
      if (!ing || !st) return;
      const pay = st.spendMoney(ing.costPo, "po", { profile: prof, reason: "venenos:buy-ingredient" });
      if (!pay.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(pay.reason)}`); return; }
      venApi.addSpecialIngredientToInventory(prof, ing.id, 1);
      st.save("venenos:buy-ing");
      hub.playSfx("coin");
      hub.appendLog(`💰 Comprou 1× <strong>${hub.esc(ing.name)}</strong> por ${hub.fmtPo(ing.costPo)}.`, "log-hit");
      hub.toast(`💰 1× <strong>${hub.esc(ing.name)}</strong> adicionado à mochila!`);
      hub.refreshAll(prof);
    };

    // Bindings Toxicologia do Curandeiro
    const toxItemSel = leftEl.querySelector("#ven-tox-item");
    if (toxItemSel) toxItemSel.onchange = (e) => { selectedToxItemId = e.target.value; };
    const toxTypeSel = leftEl.querySelector("#ven-tox-type");
    if (toxTypeSel) toxTypeSel.onchange = (e) => { toxNewAppType = e.target.value; };
    const toxCrInp = leftEl.querySelector("#ven-tox-creature");
    if (toxCrInp) toxCrInp.oninput = (e) => { toxCreatureName = e.target.value; };

    const handleToxRes = (res) => {
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("herb");
      hub.appendLog(hub.esc(res.summary), "log-hit");
      hub.toast(hub.esc(res.summary));
      hub.refreshAll(prof);
    };
    const bRetype = leftEl.querySelector("#btn-ven-tox-retype");
    if (bRetype) bRetype.onclick = () => handleToxRes(venApi.applyToxicologyRetype(selectedToxItemId, toxNewAppType, prof, { useBrownWildcard }));
    const bDilute = leftEl.querySelector("#btn-ven-tox-dilute");
    if (bDilute) bDilute.onclick = () => handleToxRes(venApi.applyToxicologyDilute(selectedToxItemId, prof, { useBrownWildcard }));
    const bSynth = leftEl.querySelector("#btn-ven-tox-synth");
    if (bSynth) bSynth.onclick = () => handleToxRes(venApi.applyVenomSynthesis(selectedToxItemId, toxCreatureName, prof));
    const bSat = leftEl.querySelector("#btn-ven-tox-sat");
    if (bSat) bSat.onclick = () => handleToxRes(venApi.applySaturatedVenom(selectedToxItemId, prof, { useBrownWildcard }));

    // Coluna Direita: Fórmulas Conhecidas & Destilação
    const filteredKnown = venApi.filterPoisons({
      query: searchQuery,
      group: groupFilter,
      appType: appFilter,
      knownOnly: true
    }, prof);

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="ven-search-inp" name="venenoSearch" placeholder="🔍 Filtrar fórmulas conhecidas..." value="${hub.esc(searchQuery)}">
        <select id="ven-group-sel" name="venenoGroupFilter" aria-label="Filtrar grupo">
          <option value="all">Todos Grupos</option>
          ${Object.keys(venApi.POISON_GROUPS).map((k) => `<option value="${k}" ${groupFilter === k ? "selected" : ""}>${venApi.POISON_GROUPS[k].icon} ${venApi.POISON_GROUPS[k].label}</option>`).join("")}
        </select>
        <select id="ven-app-sel" name="venenoAppFilter" aria-label="Filtrar aplicação">
          <option value="all">Todas Aplicações</option>
          ${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${appFilter === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].icon} ${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}
        </select>
      </div>

      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filteredKnown.map((ps) => {
            const appMeta = venApi.APPLICATION_TYPES[ps.appType] || venApi.APPLICATION_TYPES.ferimento;
            const craftChk = venApi.canCraftPoison(ps.id, prof, { useBrownWildcard });
            const ingCount = venApi.getSpecialIngredientStockCount(ps.specialIngredientId, prof);
            return `
              <div class="feature-card" style="border-left-color:${ps.isIllegal ? "var(--wax)" : "var(--arcane)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${appMeta.icon} ${hub.esc(ps.name)} <small class="muted-note">(CD ${ps.craftDC} • ${hub.esc(ps.craftTimeLabel)})</small></strong>
                  <div class="inline-controls">
                    ${ps.isIllegal ? `<span class="badge badge-wax">⚠️ Ilegal G${ps.illegalDegree} (${ps.finePo.toLocaleString("pt-BR")} po)</span>` : `<span class="badge badge-emerald">Legal</span>`}
                    <button type="button" class="btn btn-sm ${craftChk.ok ? "btn-wax" : "btn-ink"}" data-ven-distill="${hub.esc(ps.id)}" ${!craftChk.ok ? "disabled" : ""}>🧪 Destilar</button>
                  </div>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">🌿 ${hub.esc(venApi.formatHerbsText(ps.herbs))}</span>
                  <span class="tag-chip" style="${ingCount > 0 ? "border-color:var(--emerald);" : ""}">🩸 ${hub.esc(ps.specialIngredientName)} (×${ingCount})</span>
                  <span class="badge badge-ink">${hub.fmtPo(ps.pricePo)}</span>
                </div>
                <p style="font-size:0.79rem; margin-top:0.15rem;">${hub.esc(ps.effect)}</p>
                ${!craftChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">${hub.esc(craftChk.reasons.join(" • "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma fórmula conhecida corresponde aos filtros atuais.</div>`}
    `;

    rightEl.querySelector("#ven-search-inp").oninput = (e) => { searchQuery = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-group-sel").onchange = (e) => { groupFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-app-sel").onchange = (e) => { appFilter = e.target.value; hub.render(prof); };

    rightEl.querySelectorAll("[data-ven-distill]").forEach((btn) => {
      btn.onclick = () => {
        const res = venApi.rollDistillPoison(btn.dataset.venDistill, prof, {
          useBrownWildcard,
          critMode,
          advanceTime
        });
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
        hub.playSfx(res.isCrit ? "crit" : (res.success ? "herb" : "jam"));
        hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("venenos", renderVenenosUI);
})(window);
