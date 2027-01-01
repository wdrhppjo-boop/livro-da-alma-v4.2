/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.9: BANCADA 3 — VENENOS (60 FÓRMULAS)
   Arquivo: js/ui/bancadas/venenos-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS — 60 Venenos / 60 Ingred.)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e o vínculo com o Relógio complexo
     - Destilação, Engenharia Reversa e Extração pós-combate convertidas para o
       padrão presencial "Êxito / Fracasso" (+ "20 Nat." na destilação)
     - Respeito estrito à trava de mochila largada para ingredientes e doses
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  const COND_LABELS = {
    hemorragia:     "Hemorragia",
    queimando:      "Queimando",
    ensopado:       "Ensopado",
    inflamavel:     "Inflamável",
    membro_inut:    "Membro Inut.",
    ferimento_int:  "Ferim. Interno",
    manco:          "Manco",
    mudo:           "Mudo",
    visao_prej:     "Visão Prej.",
    vulneravel:     "Vulnerável",
    atordoado_leve: "Abalado",
    envenenado:     "Envenenado",
    paralisado:     "Paralisado",
    inconsciente:   "Inconsciente",
    cego:           "Cego",
    impedido:       "Impedido",
    petrificado:    "Petrificado",
    exaustao:       "Exaustão"
  };

  const TIER_LABELS = {
    "1": "Patamar I",
    "2": "Patamar II",
    "3": "Patamar III",
    "4": "Patamar IV"
  };

  let useBrownWildcard = false;
  let onlyCraftable = false;
  let critMode = "doses"; // "doses" | "dc"
  let searchQuery = "";
  let groupFilter = "all";
  let appFilter = "all";
  let tierFilter = "all";
  let legalityFilter = "all";
  let selectedLearnId = "";
  let selectedExtractIngId = "ing_vesicula_peconha";
  let extractCr = 1;
  let extractQty = 1;
  let ingFilterQuery = "";
  let selectedToxItemId = "";
  let toxNewAppType = "ferimento";
  let toxCreatureName = "";

  function getConditionBadges(conds) {
    if (!Array.isArray(conds) || !conds.length) return [];
    return conds.map((c) => COND_LABELS[c] || c);
  }

  function formatCreatureHint(ing) {
    if (!ing || !Array.isArray(ing.creatures) || !ing.creatures.length) {
      return ing && ing.source === "mercado_negro" ? "Mercado Negro" : "Boticário / Alquimia";
    }
    return ing.creatures.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(", ");
  }

  function getLearnedName(res, poisonId, venApi) {
    const obj = (res && (res.poison || res.recipe)) || (venApi && venApi.getById(poisonId));
    return (obj && obj.name) || poisonId;
  }

  function isDroppedItem(prof, it) {
    const inv = global.LIVRO_ALMA_INVENTARIO;
    return Boolean(inv && typeof inv.isItemInDroppedPack === "function" && inv.isItemInDroppedPack(prof, it));
  }

  function consumeHerbsSafe(prof, herbsReq, allowBrown) {
    if (!herbsReq || !Object.keys(herbsReq).length) return true;
    if (!prof || !prof.inventory || !prof.inventory.herbs) return false;
    const bag = prof.inventory.herbs;
    let brownAvail = allowBrown ? Math.max(0, parseInt(bag.marrom, 10) || 0) : 0;
    const plan = {};

    const keys = Object.keys(herbsReq);
    for (let i = 0; i < keys.length; i++) {
      const color = keys[i];
      const need = Math.max(0, parseInt(herbsReq[color], 10) || 0);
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

  function consumeSpecialIngredientSafe(prof, ingId, qty, venApi) {
    if (!ingId) return true;
    if (venApi && typeof venApi.consumeSpecialIngredient === "function") {
      return Boolean(venApi.consumeSpecialIngredient(prof, ingId, qty));
    }
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    let rem = Math.max(1, parseInt(qty, 10) || 1);
    const matching = items.filter((it) =>
      it && (Number(it.qty) || 0) > 0 && !isDroppedItem(prof, it) &&
      (it.ingredientId === ingId || it.specialIngredientId === ingId || (it.subType === "poison_ingredient" && it.materialId === ingId))
    );
    const totalAvail = matching.reduce((s, it) => s + (Number(it.qty) || 0), 0);
    if (totalAvail < rem) return false;

    for (let i = 0; i < matching.length && rem > 0; i++) {
      const take = Math.min(Number(matching[i].qty) || 0, rem);
      matching[i].qty = (Number(matching[i].qty) || 0) - take;
      rem -= take;
    }
    prof.inventory.items = items.filter((x) => x && (Number(x.qty) || 0) > 0);
    return true;
  }

  function handleAnalyzeOutcome(outcome, poisonId, prof, venApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const ps = venApi.getById(poisonId);
    if (!ps) return;

    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const sampleItem = items.find((it) =>
      it && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0 && !isDroppedItem(prof, it) &&
      (it.poisonId === ps.id || hub.norm(it.name).includes(hub.norm(ps.name)))
    );

    if (!sampleItem && !hub.isGm()) {
      hub.playSfx("jam");
      hub.toast(`Engenharia Reversa exige 1 dose física acessível de <strong>${hub.esc(ps.name)}</strong> na mochila.`);
      return;
    }

    if (sampleItem && !hub.isGm()) {
      sampleItem.qty = (Number(sampleItem.qty) || 1) - 1;
      if (sampleItem.qty <= 0) prof.inventory.items = items.filter((x) => x && x.id !== sampleItem.id);
    }

    if (outcome === "fail") {
      if (st) st.save("venenos:analyze-fail");
      const msg = `<strong>Engenharia Reversa falhou:</strong> a amostra de <strong>${hub.esc(ps.name)}</strong> (CD ${ps.craftDC}) foi consumida sem revelar a fórmula.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("venenos", ps.id, ps.name, prof);
    } else if (typeof venApi.learnRecipe === "function") {
      venApi.learnRecipe(ps.id, "Engenharia Reversa (Êxito)", prof);
    }

    const msg = `<strong>Engenharia Reversa concluída!</strong> Aprendeu a fórmula de <strong>${hub.esc(ps.name)}</strong>!`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleExtractOutcome(outcome, ingId, prof, venApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const ing = venApi.getIngredientById(ingId);
    if (!ing) return;

    const extDc = Math.max(12, 10 + Math.floor(extractCr / 2));
    if (outcome === "fail") {
      const msg = `<strong>Falha na Extração (CD ${extDc}):</strong> não conseguiu extrair <strong>${hub.esc(ing.name)}</strong> da criatura.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    const qty = Math.max(1, Math.min(10, parseInt(extractQty, 10) || 1));
    if (typeof venApi.addSpecialIngredientToInventory === "function") {
      venApi.addSpecialIngredientToInventory(prof, ing.id, qty);
    } else {
      hub.addItem({
        name: ing.name,
        category: "material",
        subType: "poison_ingredient",
        ingredientId: ing.id,
        qty,
        weightKg: 0.1,
        valuePo: Number(ing.costPo) || 5,
        desc: ing.desc || "Ingrediente especial de veneno."
      }, prof);
    }

    if (st) st.save("venenos:extract-ok");
    const msg = `<strong>Extração bem-sucedida (CD ${extDc}):</strong> colheu <strong>+${qty}× ${hub.esc(ing.name)}</strong>!`;
    hub.playSfx("craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleDistillOutcome(outcome, poisonId, prof, venApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const ps = venApi.getById(poisonId);
    if (!ps) return;

    const canBrown = venApi.canUseBrownWildcard(prof);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const chk = venApi.canCraftPoison(ps.id, prof, { useBrownWildcard: allowBrown });
    if (!chk.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc((chk.reasons || ["Insumos ou requisitos insuficientes."]).join(" • "))}`);
      return;
    }

    if (!consumeSpecialIngredientSafe(prof, ps.specialIngredientId, 1, venApi)) {
      hub.playSfx("jam");
      hub.toast(`Ingrediente especial inacessível ou ausente: <strong>${hub.esc(ps.specialIngredientName)}</strong>.`);
      return;
    }

    if (!consumeHerbsSafe(prof, ps.herbs, allowBrown)) {
      if (typeof venApi.addSpecialIngredientToInventory === "function") {
        venApi.addSpecialIngredientToInventory(prof, ps.specialIngredientId, 1);
      }
      hub.playSfx("jam");
      hub.toast("Ramos insuficientes na bolsa.");
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("venenos:distill-fail");
      const msg = `<strong>Fracasso na Destilação:</strong> os insumos de <strong>${hub.esc(ps.name)}</strong> foram perdidos.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const isCrit = outcome === "crit";
    const qtyProduced = (isCrit && critMode === "doses") ? 2 : 1;
    const bonusDc = (isCrit && critMode === "dc") ? 1 : 0;
    const appMeta = (venApi.APPLICATION_TYPES && venApi.APPLICATION_TYPES[ps.appType]) || { label: ps.appType || "Ferimento" };

    hub.addItem({
      name: `${ps.name}${bonusDc > 0 ? " (+1 CD)" : ""}`,
      category: "consumable",
      subType: "poison_dose",
      poisonId: ps.id,
      appType: ps.appType,
      isIllegal: Boolean(ps.isIllegal),
      isConsumable: true,
      qty: qtyProduced,
      weightKg: 0.1,
      valuePo: Number(ps.pricePo) || 50,
      desc: `[${appMeta.label}${bonusDc > 0 ? " • +1 CD (20 Nat.)" : ""}] ${ps.effect || ""}`
    }, prof);

    if (st) st.save("venenos:distill-ok");
    const msg = isCrit
      ? `<strong>20 Natural na Destilação!</strong> Produziu <strong>${qtyProduced}× ${hub.esc(ps.name)}${bonusDc > 0 ? " (+1 CD)" : ""}</strong>!`
      : `<strong>Destilação concluída:</strong> <strong>1× ${hub.esc(ps.name)}</strong> adicionado ao Inventário!`;
    hub.playSfx(isCrit ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderVenenosUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const venApi = global.LIVRO_ALMA_VENENOS;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "Fórmulas de Venenos Conhecidas";
    if (!hubData || !venApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Venenos não carregado.</div>`;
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
    if (unknownList.length && !unknownList.some((v) => v.id === selectedLearnId)) selectedLearnId = unknownList[0].id;
    const selUnknown = unknownList.find((v) => v.id === selectedLearnId) || null;

    const iq = hubData.norm(ingFilterQuery);
    const visibleIngredients = venApi.SPECIAL_INGREDIENTS.filter((ing) =>
      !iq || hubData.norm(`${ing.name} ${ing.desc} ${(ing.creatures || []).join(" ")}`).includes(iq)
    );
    if (visibleIngredients.length && !visibleIngredients.some((i) => i.id === selectedExtractIngId)) {
      selectedExtractIngId = visibleIngredients[0].id;
      extractCr = visibleIngredients[0].crHint != null ? visibleIngredients[0].crHint : 1;
    }
    const selIngObj = venApi.getIngredientById(selectedExtractIngId) || venApi.SPECIAL_INGREDIENTS[0];
    const extDc = Math.max(12, 10 + Math.floor(extractCr / 2));

    const invApi = global.LIVRO_ALMA_INVENTARIO;
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;
    const doseItems = ((prof.inventory && prof.inventory.items) || []).filter((it) =>
      it && it.subType === "poison_dose" && (Number(it.qty) || 0) > 0 && !isDroppedItem(prof, it)
    );
    if (doseItems.length && !doseItems.some((it) => it.id === selectedToxItemId)) selectedToxItemId = doseItems[0].id;
    const hasAnalyzeSample = Boolean(
      selUnknown && doseItems.some((it) => it.poisonId === selUnknown.id || hub.norm(it.name).includes(hub.norm(selUnknown.name)))
    );
    const canAnalyzeSel = Boolean(access.ok && selUnknown && (hasAnalyzeSample || hub.isGm()));
    const canAffordIng = Boolean(selIngObj && (curGold == null || curGold + 0.0001 >= (Number(selIngObj.costPo) || 0)));

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      ${audit.hasIllegal ? `<div class="lock-notice" style="margin-bottom:0.55rem;"><strong>${hub.esc(audit.verdict)}</strong><div style="font-size:0.75rem;">${hub.esc(audit.cautionHint)}</div></div>` : ""}

      <div class="box-header">
        <span class="mini-label">Laboratório Toxicológico</span>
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
        ${canBrown ? `<label class="check-pill" for="ven-brown-wild"><input type="checkbox" id="ven-brown-wild" name="venenoUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">Ler Fórmula QR</button>
      </div>

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>Aprender / Engenharia Reversa</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="ven-learn-sel" name="venenoLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((v) => `<option value="${hub.esc(v.id)}" ${v.id === selectedLearnId ? "selected" : ""}>[P${v.tier || 1}] ${v.isIllegal ? "[ILEGAL] " : ""}${hub.esc(v.name)} (CD ${v.craftDC})</option>`).join("")}
          </select>
          ${selUnknown && !hasAnalyzeSample && !hub.isGm() ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-top:0.25rem;">Engenharia Reversa exige 1 dose física de ${hub.esc(selUnknown.name)} no inventário.</div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-ven-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${canAnalyzeSel ? hub.renderOutcomeButtons({
              dcText: `Amostra CD ${selUnknown.craftDC}`,
              successAttr: `id="btn-ven-an-ok"`,
              failAttr: `id="btn-ven-an-fail"`,
              disabled: false
            }) : ""}
          </div>
        </div>` : ""}

      <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>Extração Pós-Combate &amp; Boticário</strong>
          <span class="badge badge-ink">×${venApi.getSpecialIngredientStockCount(selectedExtractIngId, prof)}</span>
        </div>
        <input type="text" id="ven-ing-filter" name="venenoIngFilter" placeholder="Filtrar ingrediente ou criatura (ex.: wyvern, lich, troll)..." value="${hub.esc(ingFilterQuery)}" style="width:100%; margin-bottom:0.35rem;">
        <div class="three-col-layout" style="gap:0.35rem;">
          <label for="ven-ing-sel" style="grid-column:span 2;">Ingrediente
            <select id="ven-ing-sel" name="venenoIngredientSelect">
              ${visibleIngredients.map((ing) => `<option value="${hub.esc(ing.id)}" ${ing.id === selectedExtractIngId ? "selected" : ""}>${hub.esc(ing.name)} (${hub.fmtPo(ing.costPo)})</option>`).join("") || `<option value="">Nenhum encontrado</option>`}
            </select>
          </label>
          <label for="ven-ing-cr">ND
            <input type="number" id="ven-ing-cr" name="venenoExtractCr" min="0" max="30" value="${extractCr}">
          </label>
        </div>
        ${selIngObj ? `<div class="muted-note" style="font-size:0.73rem; margin-top:0.25rem;"><strong>Origem:</strong> ${hub.esc(formatCreatureHint(selIngObj))} — ${hub.esc(selIngObj.desc)}</div>` : ""}
        <div class="inline-controls wrap" style="margin-top:0.4rem; align-items:center;">
          <span class="badge badge-steel">Extração CD ${extDc}</span>
          <label for="ven-ext-qty" class="inline-field" style="font-size:0.76rem;">1d4 obtido:
            <input type="number" id="ven-ext-qty" min="1" max="10" value="${extractQty}" style="width:52px; text-align:center;">
          </label>
          ${access.ok && visibleIngredients.length ? `
            <button type="button" id="btn-ven-ext-ok" class="btn btn-emerald btn-sm">Êxito</button>
            <button type="button" id="btn-ven-ext-fail" class="btn btn-wax btn-sm">Fracasso</button>
          ` : ""}
          ${visibleIngredients.length && selIngObj && canAffordIng
            ? `<button type="button" id="btn-ven-buy-ing" class="btn btn-gold btn-sm">Comprar (${hub.fmtPo(selIngObj.costPo)})</button>`
            : (visibleIngredients.length && selIngObj ? `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Saldo insuficiente (${hub.fmtPo(selIngObj.costPo)}).</span>` : "")}
        </div>
      </div>

      ${(curLvl >= 1 || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--arcane);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">Toxicologia do Curandeiro</summary>
          <div style="margin-top:0.4rem;">
            ${doseItems.length ? `
              <select id="ven-tox-item" name="venenoToxDose" style="width:100%;">${doseItems.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedToxItemId ? "selected" : ""}>${hub.esc(it.name)} (×${it.qty})</option>`).join("")}</select>
              <div class="inline-controls wrap" style="margin-top:0.35rem;">
                <select id="ven-tox-type" name="venenoToxNewType">${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${toxNewAppType === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}</select>
                <button type="button" id="btn-ven-tox-retype" class="btn btn-ink btn-sm">Alterar Tipo</button>
                <button type="button" id="btn-ven-tox-dilute" class="btn btn-emerald btn-sm">Diluir ×2</button>
              </div>
              ${(curLvl >= 8 || hub.isGm()) ? `<div class="inline-controls wrap" style="margin-top:0.35rem;"><input type="text" id="ven-tox-creature" value="${hub.esc(toxCreatureName)}" placeholder="Criatura (Nv.8)..." style="flex:1;"><button type="button" id="btn-ven-tox-synth" class="btn btn-arcane btn-sm">Síntese</button></div>` : ""}
              ${(curLvl >= 15 || hub.isGm()) ? `<div style="margin-top:0.35rem;"><button type="button" id="btn-ven-tox-sat" class="btn btn-wax btn-sm">Reagente Saturado (Nv.15)</button></div>` : ""}
            ` : `<div class="muted-note">Destile uma dose acessível para aplicar técnicas de Toxicologia.</div>`}
          </div>
        </details>` : ""}`;

    leftEl.querySelector("#ven-crit-mode").onchange = (e) => { critMode = e.target.value; };
    const brChk = leftEl.querySelector("#ven-brown-wild");
    if (brChk) brChk.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#ven-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const btnLf = leftEl.querySelector("#btn-ven-learn-free");
    if (btnLf) btnLf.onclick = () => {
      const res = venApi.learnRecipe(selectedLearnId, "Escolha no Kit", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; }
      const nm = getLearnedName(res, selectedLearnId, venApi);
      hub.playSfx("unlock"); hub.appendLog(`Fórmula: <strong>${hub.esc(nm)}</strong>.`, "log-hit"); hub.toast(`Fórmula <strong>${hub.esc(nm)}</strong> aprendida!`); hub.refreshAll(prof);
    };
    const btnAnOk = leftEl.querySelector("#btn-ven-an-ok");
    if (btnAnOk) btnAnOk.onclick = () => handleAnalyzeOutcome("success", selectedLearnId, prof, venApi, hub);
    const btnAnFail = leftEl.querySelector("#btn-ven-an-fail");
    if (btnAnFail) btnAnFail.onclick = () => handleAnalyzeOutcome("fail", selectedLearnId, prof, venApi, hub);

    hub.bindSearchKeepFocus(leftEl, "#ven-ing-filter", (v) => { ingFilterQuery = v; }, prof);
    leftEl.querySelector("#ven-ing-sel").onchange = (e) => {
      selectedExtractIngId = e.target.value;
      const picked = venApi.getIngredientById(selectedExtractIngId);
      if (picked && picked.crHint != null) extractCr = picked.crHint;
      hub.render(prof);
    };
    leftEl.querySelector("#ven-ing-cr").onchange = (e) => { extractCr = Math.max(0, Math.min(30, parseInt(e.target.value, 10) || 0)); hub.render(prof); };
    leftEl.querySelector("#ven-ext-qty").onchange = (e) => { extractQty = Math.max(1, Math.min(10, parseInt(e.target.value, 10) || 1)); };
    const btnExtOk = leftEl.querySelector("#btn-ven-ext-ok");
    if (btnExtOk) btnExtOk.onclick = () => handleExtractOutcome("success", selectedExtractIngId, prof, venApi, hub);
    const btnExtFail = leftEl.querySelector("#btn-ven-ext-fail");
    if (btnExtFail) btnExtFail.onclick = () => handleExtractOutcome("fail", selectedExtractIngId, prof, venApi, hub);

    const btnBuyIng = leftEl.querySelector("#btn-ven-buy-ing");
    if (btnBuyIng) btnBuyIng.onclick = () => {
      const ing = venApi.getIngredientById(selectedExtractIngId);
      if (!ing || !st) return;
      const pay = hub.spendGold(ing.costPo, prof, "venenos:buy-ingredient", `Ingrediente: ${ing.name}`);
      if (!pay.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(pay.reason)}`); return; }
      venApi.addSpecialIngredientToInventory(prof, ing.id, 1);
      st.save("venenos:buy-ing");
      hub.playSfx("coin"); hub.appendLog(`Comprou 1× <strong>${hub.esc(ing.name)}</strong> por ${hub.fmtPo(ing.costPo)}.`, "log-hit"); hub.refreshAll(prof);
    };

    const toxItemSel = leftEl.querySelector("#ven-tox-item");
    if (toxItemSel) toxItemSel.onchange = (e) => { selectedToxItemId = e.target.value; };
    const toxTypeSel = leftEl.querySelector("#ven-tox-type");
    if (toxTypeSel) toxTypeSel.onchange = (e) => { toxNewAppType = e.target.value; };
    const toxCrInp = leftEl.querySelector("#ven-tox-creature");
    if (toxCrInp) toxCrInp.oninput = (e) => { toxCreatureName = e.target.value; };
    const handleTox = (res) => { if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; } hub.playSfx("craft_success"); hub.appendLog(hub.esc(res.summary), "log-hit"); hub.toast(hub.esc(res.summary)); hub.refreshAll(prof); };
    const bR = leftEl.querySelector("#btn-ven-tox-retype"); if (bR) bR.onclick = () => handleTox(venApi.applyToxicologyRetype(selectedToxItemId, toxNewAppType, prof, { useBrownWildcard }));
    const bD = leftEl.querySelector("#btn-ven-tox-dilute"); if (bD) bD.onclick = () => handleTox(venApi.applyToxicologyDilute(selectedToxItemId, prof, { useBrownWildcard }));
    const bS = leftEl.querySelector("#btn-ven-tox-synth");  if (bS) bS.onclick = () => handleTox(venApi.applyVenomSynthesis(selectedToxItemId, toxCreatureName, prof));
    const bT = leftEl.querySelector("#btn-ven-tox-sat");    if (bT) bT.onclick = () => handleTox(venApi.applySaturatedVenom(selectedToxItemId, prof, { useBrownWildcard }));

    const filteredKnown = venApi.filterPoisons({
      query: searchQuery,
      group: groupFilter,
      appType: appFilter,
      tier: tierFilter,
      legality: legalityFilter,
      knownOnly: true
    }, prof).filter((ps) => !onlyCraftable || venApi.canCraftPoison(ps.id, prof, { useBrownWildcard }).ok);

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="ven-search-inp" name="venenoSearch" placeholder="Filtrar fórmulas conhecidas ou condições..." value="${hub.esc(searchQuery)}">
        <select id="ven-group-sel" name="venenoGroupFilter"><option value="all">Todos Grupos</option>${Object.keys(venApi.POISON_GROUPS).map((k) => `<option value="${k}" ${groupFilter === k ? "selected" : ""}>${venApi.POISON_GROUPS[k].label}</option>`).join("")}</select>
        <select id="ven-app-sel" name="venenoAppFilter"><option value="all">Aplicações</option>${Object.keys(venApi.APPLICATION_TYPES).map((k) => `<option value="${k}" ${appFilter === k ? "selected" : ""}>${venApi.APPLICATION_TYPES[k].label}</option>`).join("")}</select>
        <select id="ven-tier-sel" name="venenoTierFilter">
          <option value="all">Patamares</option>
          ${["1", "2", "3", "4"].map((t) => `<option value="${t}" ${tierFilter === t ? "selected" : ""}>${TIER_LABELS[t]}</option>`).join("")}
        </select>
        <select id="ven-leg-sel" name="venenoLegalityFilter">
          <option value="all">Legalidade</option>
          <option value="legal" ${legalityFilter === "legal" ? "selected" : ""}>Legais</option>
          <option value="illegal" ${legalityFilter === "illegal" ? "selected" : ""}>Ilegais</option>
        </select>
        <label class="check-pill" for="ven-only-craft"><input type="checkbox" id="ven-only-craft" name="venenoOnlyCraftable" ${onlyCraftable ? "checked" : ""}><span>Destiláveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          ${filteredKnown.map((ps) => {
            const appMeta = venApi.APPLICATION_TYPES[ps.appType] || venApi.APPLICATION_TYPES.ferimento;
            const craftChk = venApi.canCraftPoison(ps.id, prof, { useBrownWildcard });
            const canDistill = access.ok && craftChk.ok;
            const condBadges = getConditionBadges(ps.conditions);
            return `
              <div class="feature-card" style="border-left-color:${ps.isIllegal ? "var(--wax)" : "var(--arcane)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${hub.esc(ps.name)} <small class="muted-note">(${hub.esc(ps.craftTimeLabel)})</small></strong>
                  <span class="badge badge-steel">CD ${ps.craftDC}</span>
                </div>
                <div class="tag-list">
                  <span class="badge badge-ink">P${ps.tier || 1}</span>
                  ${ps.isIllegal ? `<span class="badge badge-wax">Ilegal G${ps.illegalDegree} (Multa ${hub.fmtPo(ps.finePo)})</span>` : ""}
                  <span class="tag-chip">${hub.esc(venApi.formatHerbsText(ps.herbs))}</span>
                  <span class="tag-chip">${hub.esc(ps.specialIngredientName)} (×${venApi.getSpecialIngredientStockCount(ps.specialIngredientId, prof)})</span>
                  <span class="badge badge-gold">${hub.fmtPo(ps.pricePo)}</span>
                  ${condBadges.map((c) => `<span class="badge badge-steel">${hub.esc(c)}</span>`).join("")}
                </div>
                <p style="font-size:0.79rem; margin:0.2rem 0;">${hub.esc(ps.effect)}</p>
                ${!craftChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.2rem;">${hub.esc(craftChk.reasons.join(" • "))}</div>` : ""}
                ${canDistill ? `
                  <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.2rem;">
                    <button type="button" class="btn btn-emerald btn-sm" data-ven-ok="${hub.esc(ps.id)}">Êxito</button>
                    <button type="button" class="btn btn-gold btn-sm" data-ven-crit="${hub.esc(ps.id)}">20 Nat.</button>
                    <button type="button" class="btn btn-wax btn-sm" data-ven-fail="${hub.esc(ps.id)}">Fracasso</button>
                  </div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma fórmula conhecida corresponde aos filtros atuais.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#ven-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#ven-group-sel").onchange = (e) => { groupFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-app-sel").onchange = (e) => { appFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-tier-sel").onchange = (e) => { tierFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#ven-leg-sel").onchange = (e) => { legalityFilter = e.target.value; hub.render(prof); };
    const chkCraft = rightEl.querySelector("#ven-only-craft");
    if (chkCraft) chkCraft.onchange = (e) => { onlyCraftable = e.target.checked; hub.render(prof); };

    rightEl.querySelectorAll("[data-ven-ok]").forEach((btn) => { btn.onclick = () => handleDistillOutcome("success", btn.dataset.venOk, prof, venApi, hub); });
    rightEl.querySelectorAll("[data-ven-crit]").forEach((btn) => { btn.onclick = () => handleDistillOutcome("crit", btn.dataset.venCrit, prof, venApi, hub); });
    rightEl.querySelectorAll("[data-ven-fail]").forEach((btn) => { btn.onclick = () => handleDistillOutcome("fail", btn.dataset.venFail, prof, venApi, hub); });
  }

  hubUi.registerRenderer("venenos", renderVenenosUI);
})(window);
