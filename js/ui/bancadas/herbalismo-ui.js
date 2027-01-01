/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.8: BANCADA 2 — HERBALISMO & POÇÕES
   Arquivo: js/ui/bancadas/herbalismo-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e o vínculo com o Relógio complexo
     - Forrageio convertido para registro manual do resultado obtido na mesa
     - Todos os testes (Estudo Herbal, Estudo de Poções, Preparo Herbal e
       Preparo de Poções/Bálsamos) convertidos para "Êxito / Fracasso"
       (com opção "20 Nat. ×2" nas poções) sem rolagens digitais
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
    atordoado_leve: "Abalado"
  };

  let useBrownWildcard = false;
  let onlyBrewable = false;
  let searchQuery = "";
  let selectedLearnId = "";

  let forageBranchId = "verde";
  let forageQty = 1;

  let blockRightTab = "herbalismo"; // "herbalismo" | "pocoes"
  let potionSearch = "";
  let potionGroupFilter = "all";
  let potionOnlyBrewable = false;
  let selectedPotionLearnId = "";

  function getPotionsApi() {
    return global.LIVRO_ALMA_POCOES || null;
  }

  function formatConditionTags(condIds) {
    const arr = Array.isArray(condIds) ? condIds : [];
    if (!arr.length) return [];
    if (arr.length > 4) return ["Trata até 3 condições de combate"];
    return arr.map((id) => COND_LABELS[id] || id);
  }

  function getRarityBadgeClass(rarity) {
    const r = String(rarity || "").toLowerCase();
    if (r === "comum") return "badge-ink";
    if (r === "incomum") return "badge-emerald";
    if (r === "raro") return "badge-steel";
    if (r === "muito raro") return "badge-arcane";
    return "badge-gold";
  }

  function consumeHerbsFromBag(prof, ingredients, allowBrown) {
    if (!prof || !prof.inventory || !prof.inventory.herbs || !ingredients) return true;
    const bag = prof.inventory.herbs;
    let brownAvail = allowBrown ? Math.max(0, parseInt(bag.marrom, 10) || 0) : 0;
    const plan = {};

    const keys = Object.keys(ingredients);
    for (let i = 0; i < keys.length; i++) {
      const color = keys[i];
      const need = Math.max(0, parseInt(ingredients[color], 10) || 0);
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

  function registerForagedHerbs(prof, visibleBranches, hasColhedor, canBrown, hub) {
    const st = global.LIVRO_ALMA_STORE;
    if (!prof || !prof.inventory) return;
    if (!prof.inventory.herbs) prof.inventory.herbs = {};

    const branch = visibleBranches.find((b) => b.id === forageBranchId) || visibleBranches[0];
    if (!branch) return;

    const baseQty = Math.max(1, Math.min(20, parseInt(forageQty, 10) || 1));
    const totalAdded = baseQty + (hasColhedor ? 1 : 0);
    prof.inventory.herbs[branch.id] = (parseInt(prof.inventory.herbs[branch.id], 10) || 0) + totalAdded;

    let brownNote = "";
    if (canBrown && branch.id !== "marrom") {
      prof.inventory.herbs.marrom = (parseInt(prof.inventory.herbs.marrom, 10) || 0) + 1;
      brownNote = " + <strong>1× Ramo Marrom (Raiz)</strong>";
    }

    if (st) st.save("herbalismo:forage-manual");
    const msg = `Coleta registrada: <strong>+${totalAdded}× ${hub.esc(branch.name)}</strong>${hasColhedor ? " (incl. +1 Colhedor)" : ""}${brownNote}.`;
    hub.playSfx("craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleStudyHerbalOutcome(outcome, recipeId, prof, hubData, herbApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const eligible = herbApi.getEligibleHerbRecipes(prof) || [];
    const rec = eligible.find((r) => r && r.id === recipeId);
    if (!rec) return;

    if (outcome === "fail") {
      const msg = `<strong>Estudo sem êxito:</strong> não conseguiu decifrar <strong>${hub.esc(rec.name)}</strong> (CD ${rec.craftDC}) nesta tentativa.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    let learnedOk = false;
    if (st && typeof st.learnRecipe === "function") {
      learnedOk = st.learnRecipe("herbalismo", rec.id, rec.name, prof) || hubData.getKnownRecipes("herbalismo", prof).includes(rec.id);
    } else if (typeof hubData.learnRecipe === "function") {
      const r = hubData.learnRecipe("herbalismo", rec.id, "Estudo (Êxito)", prof);
      learnedOk = Boolean(r && r.ok);
    }

    if (learnedOk) {
      const msg = `<strong>Estudo bem-sucedido!</strong> Aprendeu a receita herbal <strong>${hub.esc(rec.name)}</strong>.`;
      hub.playSfx("unlock");
      hub.appendLog(msg, "log-hit");
      hub.toast(msg);
      hub.refreshAll(prof);
    }
  }

  function handleBrewHerbalOutcome(outcome, recipeId, prof, hubData, herbApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const eligible = herbApi.getEligibleHerbRecipes(prof) || [];
    const r = eligible.find((x) => x && x.id === recipeId);
    if (!r) return;

    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const stockChk = hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard: allowBrown });
    if (!stockChk.ok) {
      hub.playSfx("jam");
      hub.toast(`Faltam ramos: ${hub.esc(stockChk.missing.join(", "))}`);
      return;
    }

    if (!consumeHerbsFromBag(prof, r.ingredients, allowBrown)) {
      hub.playSfx("jam");
      hub.toast("Ramos insuficientes na bolsa.");
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("herbalismo:brew-fail");
      const msg = `<strong>Fracasso no preparo:</strong> os ramos de <strong>${hub.esc(r.name)}</strong> foram perdidos.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    hub.addItem({
      name: r.name,
      category: "consumable",
      subType: "herbal",
      isConsumable: true,
      qty: Math.max(1, Number(r.yieldQty) || 1),
      weightKg: Number(r.weightKg) || 0.25,
      valuePo: Number(r.pricePo) || 10,
      desc: r.effect || ""
    }, prof);

    if (st) st.save("herbalismo:brew-ok");
    const msg = `<strong>Preparo concluído:</strong> <strong>${hub.esc(r.name)}</strong> adicionado ao Inventário!`;
    hub.playSfx("craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleLearnPotionFree(potionId, prof, pocApi, hub) {
    if (!pocApi) return;
    const res = pocApi.learnPotionRecipe(potionId, "Escolha na Bancada de Herbalismo", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || potionId;
    hub.playSfx("unlock");
    hub.appendLog(`Aprendeu fórmula de poção: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`Fórmula <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function handleStudyPotionOutcome(outcome, potionId, prof, pocApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    if (!pocApi) return;
    const it = pocApi.getByBench("herbalismo").find((x) => x && x.id === potionId);
    if (!it) return;

    if (outcome === "fail") {
      const msg = `<strong>Estudo sem êxito:</strong> fórmula de <strong>${hub.esc(it.name)}</strong> (CD ${it.craftDC}) não foi decifrada.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("pocoes", it.id, it.name, prof);
    } else if (typeof pocApi.learnPotionRecipe === "function") {
      pocApi.learnPotionRecipe(it.id, "Estudo (Êxito)", prof);
    }

    const msg = `<strong>Fórmula decifrada!</strong> <strong>${hub.esc(it.name)}</strong> agora está disponível para preparo.`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleBrewPotionOutcome(outcome, potionId, prof, hubData, pocApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    if (!pocApi) return;
    const it = pocApi.getByBench("herbalismo").find((x) => x && x.id === potionId);
    if (!it) return;

    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const chk = pocApi.canCraftPotion(it.id, prof, { useBrownWildcard: allowBrown });
    if (!chk.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc((chk.reasons || ["Requisitos não atendidos."]).join(" • "))}`);
      return;
    }

    const costPo = Math.max(0, Number(it.craftCostPo) || 0);
    if (costPo > 0) {
      const paid = hub.spendGold(costPo, prof, "bancada:pocao", `Reagentes: ${it.name}`);
      if (!paid || !paid.ok) {
        hub.playSfx("jam");
        hub.toast(`${hub.esc((paid && paid.reason) || "Saldo insuficiente para reagentes.")}`);
        return;
      }
    }

    if (it.ingredients && !consumeHerbsFromBag(prof, it.ingredients, allowBrown)) {
      if (costPo > 0 && st && typeof st.addMoney === "function") {
        st.addMoney(costPo, "po", { profile: prof, reason: "bancada:pocao-refund" });
      }
      hub.playSfx("jam");
      hub.toast("Ramos insuficientes na bolsa.");
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("herbalismo:potion-fail");
      const msg = `<strong>Fracasso no preparo:</strong> os ingredientes de <strong>${hub.esc(it.name)}</strong> se perderam.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const isCrit = outcome === "crit";
    const qty = isCrit ? 2 : 1;
    hub.addItem({
      name: it.name,
      category: "consumable",
      subType: "potion",
      isConsumable: true,
      rarity: it.rarity || "Comum",
      qty,
      weightKg: Number(it.weightKg) || 0.25,
      valuePo: Number(it.valuePo) || 50,
      desc: it.effect || ""
    }, prof);

    if (st) st.save("herbalismo:potion-ok");
    const msg = isCrit
      ? `<strong>20 Natural (Rendimento ×2)!</strong> Preparou <strong>2× ${hub.esc(it.name)}</strong>!`
      : `<strong>Preparo concluído:</strong> <strong>1× ${hub.esc(it.name)}</strong> adicionado ao Inventário!`;
    hub.playSfx(isCrit ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderHerbalismoUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const herbApi = global.LIVRO_ALMA_HERBALISMO;
    const pocApi = getPotionsApi();

    if (!hubData || !herbApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Herbalismo não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("herbalismo", prof);
    if (pocApi) hubData.ensureKnownRecipes("pocoes", prof);

    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;
    const isCur = hubData.isCurandeiro(prof);
    const hasColhedor = hub.hasFeat(prof, "colhedor_de_ramos");

    const visibleBranches = herbApi.getVisibleHerbBranches(prof) || [];
    if (visibleBranches.length && !visibleBranches.some((b) => b.id === forageBranchId)) {
      forageBranchId = visibleBranches[0].id;
    }

    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const eligibleRecipes = herbApi.getEligibleHerbRecipes(prof) || [];
    const knownIds = new Set(hubData.getKnownRecipes("herbalismo", prof));
    const allowance = hubData.getRecipeAllowance("herbalismo", prof);

    const knownRecipes = eligibleRecipes.filter((r) => knownIds.has(r.id));
    const unknownRecipes = eligibleRecipes.filter((r) => !knownIds.has(r.id));
    if (unknownRecipes.length && !unknownRecipes.some((r) => r.id === selectedLearnId)) selectedLearnId = unknownRecipes[0].id;
    const selUnknownHerbal = unknownRecipes.find((r) => r.id === selectedLearnId) || null;

    const benchPotions = pocApi ? pocApi.getByBench("herbalismo") : [];
    const knownPotionIds = new Set(pocApi ? pocApi.getKnownPotionRecipes(prof) : []);
    const potionAllowance = pocApi ? pocApi.getPotionAllowance(prof) : { eligible: false, remainingFreePicks: 0 };
    const knownPotions = benchPotions.filter((it) => knownPotionIds.has(it.id));
    const unknownPotions = benchPotions.filter((it) => !knownPotionIds.has(it.id));
    if (unknownPotions.length && !unknownPotions.some((it) => it.id === selectedPotionLearnId)) {
      selectedPotionLearnId = unknownPotions[0].id;
    }
    const selUnknownPotion = unknownPotions.find((it) => it.id === selectedPotionLearnId) || null;
    if (!pocApi && blockRightTab === "pocoes") blockRightTab = "herbalismo";

    if (rightTitleEl) {
      rightTitleEl.textContent = blockRightTab === "pocoes"
        ? "Poções & Bálsamos Médicos Conhecidos"
        : "Receitas de Herbalismo Conhecidas";
    }

    const invApi = global.LIVRO_ALMA_INVENTARIO;
    const isDroppedItem = (it) => Boolean(invApi && typeof invApi.isItemInDroppedPack === "function" && invApi.isItemInDroppedPack(prof, it));
    const hasPotionSample = Boolean(
      selUnknownPotion && selUnknownPotion.requiresFormulaScroll &&
      ((prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : []).some((x) =>
        x && (Number(x.qty) || 0) > 0 && !isDroppedItem(x) && hub.norm(x.name).includes(hub.norm(selUnknownPotion.name))
      )
    );
    const canStudySelPotion = Boolean(
      access.ok && selUnknownPotion && (!selUnknownPotion.requiresFormulaScroll || hasPotionSample || hub.isGm())
    );

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">Bolsa de Ramos &amp; Coleta</span>
        <div class="tag-list">
          <span class="badge badge-emerald">${knownRecipes.length}/${eligibleRecipes.length} Herbais</span>
          ${pocApi ? `<span class="badge badge-arcane">${knownPotions.length}/${benchPotions.length} Poções</span>` : ""}
          ${hasColhedor ? `<span class="badge badge-gold">Colhedor (+1 Ramo)</span>` : ""}
        </div>
      </div>

      <div class="tag-list" style="margin-bottom:0.5rem;">
        ${visibleBranches.map((b) => `
          <span class="tag-chip" style="${b.id === "marrom" ? "border-color:var(--gold);" : ""}">
            <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${b.color};border:1px solid #222;"></span>
            ${hub.esc(b.name.replace("Ramo ", ""))}: <strong>${Math.max(0, parseInt(herbsBag[b.id], 10) || 0)}</strong>
          </span>`).join("")}
      </div>

      <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.55rem;">
        <div class="mini-label" style="margin-bottom:0.25rem;">Registrar Forrageio (Dado Físico na Mesa)</div>
        <div class="inline-controls wrap" style="gap:0.35rem;">
          <select id="sel-herb-forage-branch" style="flex:1.4; min-width:130px;">
            ${visibleBranches.map((b) => `<option value="${hub.esc(b.id)}" ${b.id === forageBranchId ? "selected" : ""}>${hub.esc(b.name)}</option>`).join("")}
          </select>
          <input type="number" id="inp-herb-forage-qty" min="1" max="20" value="${forageQty}" style="width:58px; text-align:center;" title="Quantidade colhida">
          ${access.ok ? `<button type="button" id="btn-herb-forage-add" class="btn btn-emerald btn-sm">+ Coletar</button>` : `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Requer Kit de Herbalismo acessível.</span>`}
        </div>
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">Bolsa no Inventário</button>
          ${canBrown ? `<label class="check-pill" for="chk-herb-brown"><input type="checkbox" id="chk-herb-brown" name="herbalUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>Ramo Marrom Coringa</span></label>` : ""}
        </div>
      </div>

      ${!allowance.allKnownByClass && unknownRecipes.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>Aprender / Estudar Receita Herbal</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="sel-herb-learn" name="herbalLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownRecipes.map((r) => `<option value="${hub.esc(r.id)}" ${r.id === selectedLearnId ? "selected" : ""}>${hub.esc(r.name)} (CD ${r.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-herb-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${selUnknownHerbal && access.ok ? hub.renderOutcomeButtons({
              dcText: `Estudo CD ${selUnknownHerbal.craftDC}`,
              successLabel: "Êxito",
              failLabel: "Fracasso",
              successAttr: `id="btn-herb-study-ok"`,
              failAttr: `id="btn-herb-study-fail"`,
              disabled: false
            }) : ""}
          </div>
        </div>` : (isCur ? `<div class="muted-note" style="margin-bottom:0.5rem;">Como <strong>Curandeiro</strong>, você conhece todas as receitas herbais elegíveis!</div>` : "")}

      ${pocApi && unknownPotions.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>Fórmulas de Poções &amp; Bálsamos</strong>
            <span class="badge ${potionAllowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${potionAllowance.remainingFreePicks}</span>
          </div>
          <select id="sel-herb-poc-learn" name="herbalPotionLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownPotions.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedPotionLearnId ? "selected" : ""}>${it.requiresFormulaScroll ? "[Rara] " : ""}${hub.esc(it.name)} (${hub.esc(it.rarity)} • CD ${it.craftDC})</option>`).join("")}
          </select>
          ${selUnknownPotion ? `
            <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
              <em>${hub.esc(selUnknownPotion.surfaceDesc)}</em>${selUnknownPotion.requiresFormulaScroll ? " <strong>(Rara: exige amostra física ou QR do Mestre)</strong>" : ""}
            </div>` : ""}
          ${selUnknownPotion && selUnknownPotion.requiresFormulaScroll && !hasPotionSample && !hub.isGm() ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-top:0.2rem;">Falta 1 amostra física de ${hub.esc(selUnknownPotion.name)} no inventário.</div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${selUnknownPotion && ((!selUnknownPotion.requiresFormulaScroll && potionAllowance.remainingFreePicks > 0) || hub.isGm())
              ? `<button type="button" id="btn-herb-poc-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${canStudySelPotion ? hub.renderOutcomeButtons({
              dcText: selUnknownPotion.requiresFormulaScroll ? `Amostra CD ${selUnknownPotion.craftDC}` : `Estudo CD ${selUnknownPotion.craftDC}`,
              successLabel: "Êxito",
              failLabel: "Fracasso",
              successAttr: `id="btn-herb-poc-study-ok"`,
              failAttr: `id="btn-herb-poc-study-fail"`,
              disabled: false
            }) : ""}
            <button type="button" class="btn btn-ink btn-sm" data-bench-nav="qr">Ler Fórmula QR</button>
          </div>
        </div>` : ""}

      ${(isCur || hub.isGm()) ? `
        <details class="feature-card" style="border-left-color:var(--steel);">
          <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">Tabelas de Curandeiro (Sangue d8 &amp; Dr. Morte)</summary>
          <div style="margin-top:0.4rem; font-size:0.76rem;">
            <div class="mini-label">Compatibilidade Sanguínea (1d8)</div>
            ${(herbApi.BLOOD_COMPATIBILITY || []).map((b) => `<div><strong>${b.d8}. ${b.type}</strong> — Doa: ${b.donatesTo.join(", ")} • Recebe: ${b.receivesFrom.join(", ")}</div>`).join("")}
            <div class="mini-label" style="margin-top:0.4rem;">Venenos de Sangue (Dr. Morte)</div>
            ${(herbApi.DR_MORTE_BLOOD_POISONS || []).map((d) => `<div>−${d.hpCost} PV → CD ${d.dc} • ${d.dmg} Veneno (${d.prepTime})</div>`).join("")}
          </div>
        </details>` : ""}`;

    leftEl.querySelector("#sel-herb-forage-branch").onchange = (e) => { forageBranchId = e.target.value; };
    leftEl.querySelector("#inp-herb-forage-qty").onchange = (e) => { forageQty = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); };
    const btnForage = leftEl.querySelector("#btn-herb-forage-add");
    if (btnForage) btnForage.onclick = () => registerForagedHerbs(prof, visibleBranches, hasColhedor, canBrown, hub);

    const chkBr = leftEl.querySelector("#chk-herb-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selL = leftEl.querySelector("#sel-herb-learn");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const btnFree = leftEl.querySelector("#btn-herb-learn-free");
    if (btnFree) btnFree.onclick = () => {
      const res = hubData.learnRecipe("herbalismo", selectedLearnId, "Escolha da Bancada", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`Aprendeu: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnStOk = leftEl.querySelector("#btn-herb-study-ok");
    if (btnStOk) btnStOk.onclick = () => handleStudyHerbalOutcome("success", selectedLearnId, prof, hubData, herbApi, hub);
    const btnStFail = leftEl.querySelector("#btn-herb-study-fail");
    if (btnStFail) btnStFail.onclick = () => handleStudyHerbalOutcome("fail", selectedLearnId, prof, hubData, herbApi, hub);

    const selPoc = leftEl.querySelector("#sel-herb-poc-learn");
    if (selPoc) selPoc.onchange = (e) => { selectedPotionLearnId = e.target.value; hub.render(prof); };
    const btnPocFree = leftEl.querySelector("#btn-herb-poc-learn-free");
    if (btnPocFree) btnPocFree.onclick = () => handleLearnPotionFree(selectedPotionLearnId, prof, pocApi, hub);
    const btnPocOk = leftEl.querySelector("#btn-herb-poc-study-ok");
    if (btnPocOk) btnPocOk.onclick = () => handleStudyPotionOutcome("success", selectedPotionLearnId, prof, pocApi, hub);
    const btnPocFail = leftEl.querySelector("#btn-herb-poc-study-fail");
    if (btnPocFail) btnPocFail.onclick = () => handleStudyPotionOutcome("fail", selectedPotionLearnId, prof, pocApi, hub);

    const switcherHtml = pocApi ? `
      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${blockRightTab === "herbalismo" ? "active" : ""}" data-herb-rtab="herbalismo">Herbalismo</button>
        <button type="button" class="seg-btn ${blockRightTab === "pocoes" ? "active" : ""}" data-herb-rtab="pocoes">Poções &amp; Bálsamos</button>
      </div>` : "";

    if (blockRightTab === "pocoes" && pocApi) {
      const pq = hubData.norm(potionSearch);
      const groupsPresent = Array.from(new Set(benchPotions.map((x) => x.group)));
      const filteredKnownPotions = knownPotions.filter((it) => {
        if (potionGroupFilter !== "all" && it.group !== potionGroupFilter) return false;
        if (pq && !hubData.norm(`${it.name} ${it.effect} ${it.rarity} ${(it.treatsConditions || []).join(" ")}`).includes(pq)) return false;
        if (potionOnlyBrewable && !pocApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok) return false;
        return true;
      });

      rightEl.innerHTML = `
        ${switcherHtml}
        <div class="shelf-controls-row">
          <input type="text" id="herb-poc-search" name="herbalPotionSearch" placeholder="Filtrar poções e bálsamos conhecidos..." value="${hub.esc(potionSearch)}">
          <select id="herb-poc-group" name="herbalPotionGroup">
            <option value="all">Todos Grupos</option>
            ${groupsPresent.map((gk) => {
              const gm = (pocApi.GROUPS && pocApi.GROUPS[gk]) || { icon: "", label: gk };
              return `<option value="${hub.esc(gk)}" ${potionGroupFilter === gk ? "selected" : ""}>${hub.esc(gm.label)}</option>`;
            }).join("")}
          </select>
          <label class="check-pill" for="herb-poc-only-brew"><input type="checkbox" id="herb-poc-only-brew" ${potionOnlyBrewable ? "checked" : ""}><span>Preparáveis</span></label>
        </div>
        ${filteredKnownPotions.length ? `
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${filteredKnownPotions.map((it) => {
              const chk = pocApi.canCraftPotion(it.id, prof, { useBrownWildcard });
              const canBrew = access.ok && chk.ok;
              const condLabels = formatConditionTags(it.treatsConditions);
              const ingTxt = herbApi.formatIngredientsText(it.ingredients);
              return `
                <div class="feature-card" style="border-left-color:${canBrew ? "var(--emerald)" : "var(--border-strong)"};">
                  <div class="box-header" style="margin-bottom:0.15rem;">
                    <strong>${hub.esc(it.name)} <small class="muted-note">(${hub.esc(it.craftTime)})</small></strong>
                    <span class="badge badge-steel">CD ${it.craftDC}</span>
                  </div>
                  <div class="tag-list">
                    <span class="badge ${getRarityBadgeClass(it.rarity)}">${hub.esc(it.rarity)}</span>
                    <span class="tag-chip">${hub.esc(ingTxt)}</span>
                    ${Number(it.craftCostPo) > 0 ? `<span class="badge badge-gold">${hub.fmtPo(it.craftCostPo)}</span>` : ""}
                    ${condLabels.map((c) => `<span class="badge badge-wax">${hub.esc(c)}</span>`).join("")}
                  </div>
                  <p style="font-size:0.8rem; margin:0.2rem 0;">${hub.esc(it.effect)}</p>
                  ${!chk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.2rem;">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
                  ${canBrew ? `
                    <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.25rem;">
                      <button type="button" class="btn btn-emerald btn-sm" data-herb-poc-ok="${hub.esc(it.id)}">Êxito</button>
                      <button type="button" class="btn btn-gold btn-sm" data-herb-poc-crit="${hub.esc(it.id)}" title="20 Natural no dado físico: produz 2 doses">20 Nat. (×2)</button>
                      <button type="button" class="btn btn-wax btn-sm" data-herb-poc-fail="${hub.esc(it.id)}">Fracasso</button>
                    </div>` : ""}
                </div>`;
            }).join("")}
          </div>` : `
          <div class="feature-card" style="border-left-color:var(--arcane);">
            <p class="muted-note" style="margin:0;">Nenhuma fórmula de Poção ou Bálsamo conhecida neste filtro. Use o painel à esquerda para registrar suas escolhas livres, estudar novas fórmulas ou escanear um Pergaminho QR do Mestre.</p>
          </div>`}`;

      rightEl.querySelectorAll("[data-herb-rtab]").forEach((b) => {
        b.onclick = () => { blockRightTab = b.dataset.herbRtab; hub.playSfx("click"); hub.render(prof); };
      });
      hub.bindSearchKeepFocus(rightEl, "#herb-poc-search", (v) => { potionSearch = v; }, prof);
      rightEl.querySelector("#herb-poc-group").onchange = (e) => { potionGroupFilter = e.target.value; hub.render(prof); };
      rightEl.querySelector("#herb-poc-only-brew").onchange = (e) => { potionOnlyBrewable = e.target.checked; hub.render(prof); };
      rightEl.querySelectorAll("[data-herb-poc-ok]").forEach((btn) => { btn.onclick = () => handleBrewPotionOutcome("success", btn.dataset.herbPocOk, prof, hubData, pocApi, hub); });
      rightEl.querySelectorAll("[data-herb-poc-crit]").forEach((btn) => { btn.onclick = () => handleBrewPotionOutcome("crit", btn.dataset.herbPocCrit, prof, hubData, pocApi, hub); });
      rightEl.querySelectorAll("[data-herb-poc-fail]").forEach((btn) => { btn.onclick = () => handleBrewPotionOutcome("fail", btn.dataset.herbPocFail, prof, hubData, pocApi, hub); });
      return;
    }

    const q = hubData.norm(searchQuery);
    const filteredKnown = knownRecipes.filter((r) => {
      if (q && !hubData.norm(`${r.name} ${r.effect} ${r.scope}`).includes(q)) return false;
      if (onlyBrewable && !hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard }).ok) return false;
      return true;
    });

    rightEl.innerHTML = `
      ${switcherHtml}
      <div class="shelf-controls-row">
        <input type="text" id="herb-search-inp" name="herbalSearch" placeholder="Filtrar receitas conhecidas..." value="${hub.esc(searchQuery)}">
        <label class="check-pill" for="herb-only-brew"><input type="checkbox" id="herb-only-brew" name="herbalOnlyBrewable" ${onlyBrewable ? "checked" : ""}><span>Só preparáveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          ${filteredKnown.map((r) => {
            const stockChk = hubData.checkHerbStockForRecipe(herbsBag, r.ingredients, prof, { useBrownWildcard });
            const canBrew = access.ok && stockChk.ok;
            return `
              <div class="feature-card" style="border-left-color:${canBrew ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${hub.esc(r.name)} <small class="muted-note">(${hub.esc(r.scope)})</small></strong>
                  <span class="badge badge-steel">CD ${r.craftDC || 12}</span>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">${hub.esc(herbApi.formatIngredientsText(r.ingredients))}</span>
                  <span class="badge badge-ink">Ref. ${hub.fmtPo(r.pricePo)}</span>
                </div>
                <p style="font-size:0.8rem; margin:0.2rem 0;">${hub.esc(r.effect)}</p>
                ${!stockChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.2rem;">Faltam: ${hub.esc(stockChk.missing.join(", "))}</div>` : ""}
                ${canBrew ? `
                  <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.2rem;">
                    <button type="button" class="btn btn-emerald btn-sm" data-herb-ok="${hub.esc(r.id)}">Êxito</button>
                    <button type="button" class="btn btn-wax btn-sm" data-herb-fail="${hub.esc(r.id)}">Fracasso</button>
                  </div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma receita encontrada neste filtro.</div>`}`;

    rightEl.querySelectorAll("[data-herb-rtab]").forEach((b) => {
      b.onclick = () => { blockRightTab = b.dataset.herbRtab; hub.playSfx("click"); hub.render(prof); };
    });
    hub.bindSearchKeepFocus(rightEl, "#herb-search-inp", (v) => { searchQuery = v; }, prof);
    const chkBrew = rightEl.querySelector("#herb-only-brew");
    if (chkBrew) chkBrew.onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };

    rightEl.querySelectorAll("[data-herb-ok]").forEach((btn) => {
      btn.onclick = () => handleBrewHerbalOutcome("success", btn.dataset.herbOk, prof, hubData, herbApi, hub);
    });
    rightEl.querySelectorAll("[data-herb-fail]").forEach((btn) => {
      btn.onclick = () => handleBrewHerbalOutcome("fail", btn.dataset.herbFail, prof, hubData, herbApi, hub);
    });
  }

  hubUi.registerRenderer("herbalismo", renderHerbalismoUI);
})(window);
