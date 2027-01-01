/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.11: BANCADA 7 — CERVEJEIRO
   Arquivo: js/ui/bancadas/cervejeiro-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/cervejeiro.js (LIVRO_ALMA_CERVEJEIRO)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e o vínculo com o Relógio complexo
     - Fermentação, Estudo e Degustação (TR CON) convertidos para o padrão
       presencial "Êxito / Fracasso" (+ "20 Nat." na fermentação)
     - Respeito estrito à trava de mochila largada para bebidas na Adega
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

  let batchMode = "lote";     // "lote" (4 doses) | "barrilete" (8 doses)
  let maturation = "jovem";   // "jovem" | "maturado" | "reserva"
  let useBrownWildcard = false;

  let searchQuery = "";
  let catFilter = "all";
  let gradeFilter = "all";
  let onlyBrewable = false;
  let selectedLearnId = "";

  let pantrySearch = "";
  let selectedPantryId = "com_malte";
  let pantryBuyQty = 2;
  let selectedDrinkItemId = "";

  function getCervApi() {
    return global.LIVRO_ALMA_CERVEJEIRO || null;
  }

  function getCurrentDay() {
    const timeApi = global.LIVRO_ALMA_TIME;
    if (timeApi && typeof timeApi.getCurrentDay === "function") return timeApi.getCurrentDay();
    const st = global.LIVRO_ALMA_STORE;
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    return (camp && camp.time && Number(camp.time.day)) || 1;
  }

  function getBatchMult() {
    return batchMode === "barrilete" ? 2 : 1;
  }

  function getConditionBadges(conds) {
    if (!Array.isArray(conds) || !conds.length) return [];
    return conds.map((c) => COND_LABELS[c] || c);
  }

  function isDroppedItem(prof, it) {
    const inv = global.LIVRO_ALMA_INVENTARIO;
    return Boolean(inv && typeof inv.isItemInDroppedPack === "function" && inv.isItemInDroppedPack(prof, it));
  }

  function getAlcoholInventoryItems(prof) {
    return ((prof && prof.inventory && prof.inventory.items) || [])
      .filter((it) => it && it.subType === "alcoholic_drink" && (Number(it.qty) || 0) > 0 && !isDroppedItem(prof, it));
  }

  function consumeHerbsSafe(prof, herbsReq, mult, allowBrown) {
    if (!herbsReq || !Object.keys(herbsReq).length) return true;
    if (!prof || !prof.inventory || !prof.inventory.herbs) return false;
    const bag = prof.inventory.herbs;
    let brownAvail = allowBrown ? Math.max(0, parseInt(bag.marrom, 10) || 0) : 0;
    const plan = {};

    const keys = Object.keys(herbsReq);
    for (let i = 0; i < keys.length; i++) {
      const color = keys[i];
      const need = Math.max(0, (parseInt(herbsReq[color], 10) || 0) * mult);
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

  function consumePantryMapSafe(prof, pantryMap, mult, cervApi) {
    if (!pantryMap || !Object.keys(pantryMap).length) return true;
    const keys = Object.keys(pantryMap);

    for (let i = 0; i < keys.length; i++) {
      const ingId = keys[i];
      const need = Math.max(0, (parseInt(pantryMap[ingId], 10) || 0) * mult);
      if (need <= 0) continue;

      if (cervApi && typeof cervApi.consumePantryItem === "function") {
        if (!cervApi.consumePantryItem(ingId, need, prof)) return false;
        continue;
      }

      let rem = need;
      if (prof.inventory && prof.inventory.brewerPantry && Number(prof.inventory.brewerPantry[ingId]) > 0) {
        const take = Math.min(Number(prof.inventory.brewerPantry[ingId]), rem);
        prof.inventory.brewerPantry[ingId] -= take;
        rem -= take;
      }

      if (rem > 0 && prof.inventory && Array.isArray(prof.inventory.items)) {
        const ingMeta = cervApi && typeof cervApi.getPantryById === "function" ? cervApi.getPantryById(ingId) : null;
        const targetNorm = ingMeta ? hubUi.norm(ingMeta.name) : hubUi.norm(ingId);
        for (let j = 0; j < prof.inventory.items.length && rem > 0; j++) {
          const it = prof.inventory.items[j];
          if (!it || (Number(it.qty) || 0) <= 0 || isDroppedItem(prof, it)) continue;
          const match = it.pantryId === ingId || it.brewerIngId === ingId || it.ingredientId === ingId || hubUi.norm(it.name) === targetNorm;
          if (!match) continue;
          const take = Math.min(Number(it.qty), rem);
          it.qty -= take;
          rem -= take;
        }
        prof.inventory.items = prof.inventory.items.filter((x) => x && (Number(x.qty) || 0) > 0);
      }

      if (rem > 0) return false;
    }

    return true;
  }

  /* --------------------------------------------------------------------------
     AÇÕES PRESENCIAIS (FERMENTAR, ESTUDAR, COMPRAR & ADEGA)
     -------------------------------------------------------------------------- */
  function handleBrewOutcome(outcome, drinkId, prof, hubData, cervApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const d = cervApi.getById(drinkId);
    if (!d) return;

    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const chk = cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard: allowBrown });
    if (!chk.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc((chk.reasons || ["Insumos insuficientes."]).join(" • "))}`);
      return;
    }

    const mult = getBatchMult();
    if (!consumePantryMapSafe(prof, d.fruits, mult, cervApi) ||
        !consumePantryMapSafe(prof, d.commons, mult, cervApi)) {
      hub.playSfx("jam");
      hub.toast("Frutas ou insumos comuns insuficientes ou inacessíveis.");
      return;
    }

    if (d.herbs && !consumeHerbsSafe(prof, d.herbs, mult, allowBrown)) {
      hub.playSfx("jam");
      hub.toast("Ramos insuficientes na bolsa.");
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("cervejeiro:brew-fail");
      const msg = `<strong>Fermentação perdida:</strong> o lote de <strong>${hub.esc(d.name)}</strong> azedou e os insumos foram consumidos.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const isCrit = outcome === "crit";
    const effMatKey = (isCrit && maturation === "jovem") ? "maturado" : maturation;
    const matObj = cervApi.MATURATION_TIERS[effMatKey] || cervApi.MATURATION_TIERS.jovem;
    const baseDoses = (Number(d.batchDoses) || 4) * mult;
    const dosesOut = baseDoses + (isCrit ? 2 : 0);
    const unitVal = Math.round(d.pricePo * (Number(matObj.priceMult) || 1) * 100) / 100;
    const effDC = Math.max(8, (Number(d.saveDC) || 12) + (Number(matObj.dcMod) || 0));
    const curDay = getCurrentDay();
    const readyAtDay = (Number(matObj.days) > 0 && !isCrit) ? curDay + Number(matObj.days) : curDay;
    const matSuffix = effMatKey !== "jovem" ? ` (${matObj.label.split(" ")[0]})` : "";
    const itemName = `${d.name}${matSuffix}`;

    hub.addItem({
      name: itemName,
      category: "consumable",
      subType: "alcoholic_drink",
      drinkId: d.id,
      maturation: effMatKey,
      saveDC: effDC,
      grade: d.grade,
      readyAtDay,
      isConsumable: true,
      qty: dosesOut,
      weightKg: 0.35,
      valuePo: unitVal,
      desc: `[Grau ${d.gradeRoman} • TR CON CD ${effDC} • ${d.duration}] ${d.effect} | ${d.consequence}`
    }, prof);

    if (st) st.save("cervejeiro:brew-ok");
    const msg = isCrit
      ? `<strong>20 Natural (Safra Prima)!</strong> Fermentou <strong>${dosesOut} doses</strong> de <strong>${hub.esc(itemName)}</strong> (TR CON CD ${effDC})!`
      : `<strong>Fermentação concluída:</strong> <strong>${dosesOut} doses</strong> de <strong>${hub.esc(itemName)}</strong> (TR CON CD ${effDC}) adicionadas ao Inventário!`;
    hub.playSfx(isCrit ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function doBuyMissing(drinkId, prof, cervApi, hub) {
    const res = cervApi.buyMissingPantryForDrink(drinkId, prof, getBatchMult());
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("coin");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function doBuyPantry(ingId, qty, prof, cervApi, hub) {
    const res = cervApi.buyPantryItem(ingId, qty, prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("coin");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function doLearnFree(drinkId, prof, cervApi, hub) {
    const res = cervApi.learnDrink(drinkId, "Escolha na Bancada de Cervejeiro", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || (cervApi.getById(drinkId) && cervApi.getById(drinkId).name) || drinkId;
    hub.playSfx("unlock");
    hub.appendLog(`Receita registrada: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`Receita <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function handleStudyOutcome(outcome, drinkId, prof, cervApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const d = cervApi.getById(drinkId);
    if (!d) return;

    if (outcome === "fail") {
      const msg = `<strong>Estudo sem êxito:</strong> receita de <strong>${hub.esc(d.name)}</strong> (CD ${d.craftDC}) não foi dominada.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("cervejeiro", d.id, d.name, prof);
    } else if (typeof cervApi.learnDrink === "function") {
      cervApi.learnDrink(d.id, "Estudo (Êxito)", prof);
    }

    const msg = `<strong>Receita aprendida!</strong> <strong>${hub.esc(d.name)}</strong> liberada para fermentação.`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleConsumeDoseOutcome(passedSave, itemId, prof, cervApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const it = items.find((x) => x && x.id === itemId && (Number(x.qty) || 0) > 0);
    if (!it) {
      hub.playSfx("jam");
      hub.toast("Dose não encontrada na mochila.");
      return;
    }
    if (isDroppedItem(prof, it)) {
      hub.playSfx("jam");
      hub.toast("Esta bebida está numa mochila largada no chão. Recolha a mochila para beber.");
      return;
    }

    it.qty = (Number(it.qty) || 1) - 1;
    if (it.qty <= 0) {
      prof.inventory.items = items.filter((x) => x && x.id !== it.id);
    }

    const drinkDef = it.drinkId ? cervApi.getById(it.drinkId) : null;
    const curIntox = cervApi.getIntoxicationState(prof);
    let nextLevel = curIntox.level;
    if (!passedSave) {
      nextLevel = Math.min(4, curIntox.level + 1);
      cervApi.setIntoxicationLevel(nextLevel, prof);
    }

    if (st) st.save("cervejeiro:consume-dose");
    const stageAfter = cervApi.getIntoxicationState(prof);
    const effectTxt = drinkDef ? drinkDef.effect : (it.desc || "");
    const consTxt = drinkDef ? drinkDef.consequence : "";

    const msg = passedSave
      ? `<strong>Bebeu ${hub.esc(it.name)} (Passou no TR CON):</strong> embriaguez mantida em ${hub.esc(stageAfter.stage.name)} (${stageAfter.level}/4).`
      : `<strong>Bebeu ${hub.esc(it.name)} (Falhou no TR CON):</strong> embriaguez subiu para <strong>${hub.esc(stageAfter.stage.name)} (${stageAfter.level}/4)</strong>!`;

    hub.playSfx(passedSave ? "craft_success" : "craft_fail");
    hub.appendLog(
      `${msg}${effectTxt ? `<div style="font-size:0.75rem; margin-top:0.12rem;"><strong>Efeito:</strong> ${hub.esc(effectTxt)}${consTxt ? ` • <strong>Consequência:</strong> ${hub.esc(consTxt)}` : ""}</div>` : ""}`,
      passedSave ? "log-hit" : "log-warn"
    );
    hub.toast(msg, 4800);
    hub.refreshAll(prof);
  }

  function doResetSobriety(prof, cervApi, hub) {
    cervApi.setIntoxicationLevel(0, prof);
    hub.playSfx("heal");
    hub.appendLog("Embriaguez e ressaca encerradas — personagem <strong>Sóbrio</strong>.", "log-hit");
    hub.toast("Personagem sóbrio novamente!");
    hub.refreshAll(prof);
  }

  /* --------------------------------------------------------------------------
     RENDER PRINCIPAL (MODO BLOCOS & LISTAS)
     -------------------------------------------------------------------------- */
  function renderCervejeiroUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const cervApi = getCervApi();

    if (rightTitleEl) rightTitleEl.textContent = "Receitas de Cervejeiro Conhecidas";
    if (!hubData || !cervApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Suprimentos de Cervejeiro não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    cervApi.ensureKnownDrinks(prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const knownSet = new Set(cervApi.getKnownDrinks(prof));
    const allowance = cervApi.getRecipeAllowanceSummary(prof);
    const checkBonus = cervApi.getBrewCheckBonus(prof);
    const intox = cervApi.getIntoxicationState(prof);
    const mult = getBatchMult();
    const matObj = cervApi.MATURATION_TIERS[maturation] || cervApi.MATURATION_TIERS.jovem;
    const curDay = getCurrentDay();

    const knownList = cervApi.LIST.filter((d) => knownSet.has(d.id));
    const unknownList = cervApi.LIST.filter((d) => !knownSet.has(d.id));
    if (unknownList.length && !unknownList.some((d) => d.id === selectedLearnId)) selectedLearnId = unknownList[0].id;
    const selUnknown = unknownList.find((d) => d.id === selectedLearnId) || null;

    const drinkItems = getAlcoholInventoryItems(prof);
    if (drinkItems.length && !drinkItems.some((it) => it.id === selectedDrinkItemId)) selectedDrinkItemId = drinkItems[0].id;
    const selDrinkItem = drinkItems.find((it) => it.id === selectedDrinkItemId) || null;
    const selDrinkDef = selDrinkItem && selDrinkItem.drinkId ? cervApi.getById(selDrinkItem.drinkId) : null;
    const selDrinkDC = selDrinkItem ? (Number(selDrinkItem.saveDC) || (selDrinkDef && selDrinkDef.saveDC) || 12) : 12;

    const pq = hubData.norm(pantrySearch);
    const visiblePantry = cervApi.PANTRY_LIST.filter((ing) =>
      !pq || hubData.norm(`${ing.name} ${ing.desc} ${ing.kind === "fruit" ? "fruta" : "comum"}`).includes(pq)
    );
    if (visiblePantry.length && !visiblePantry.some((i) => i.id === selectedPantryId)) selectedPantryId = visiblePantry[0].id;
    const invApi = global.LIVRO_ALMA_INVENTARIO;
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;
    const selPantryObj = cervApi.getPantryById(selectedPantryId) || cervApi.PANTRY_LIST[0];
    const pantryTotalCost = selPantryObj ? Math.round((Number(selPantryObj.costPo) || 0) * pantryBuyQty * 100) / 100 : 0;
    const canAffordPantry = Boolean(selPantryObj && (curGold == null || curGold + 0.0001 >= pantryTotalCost));

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">Cervejaria &amp; Fermentação</span>
        <div class="tag-list">
          <span class="badge badge-gold">${knownList.length}/${cervApi.LIST.length} Receitas</span>
          <span class="badge badge-steel">${checkBonus.attr} +${checkBonus.bonus}${checkBonus.isDwarf ? " (Anão Vant.)" : ""}</span>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <label for="cerv-batch-sel" class="inline-field">Volume:
          <select id="cerv-batch-sel" name="cervBatchMode">
            <option value="lote" ${batchMode === "lote" ? "selected" : ""}>Lote (4 doses)</option>
            <option value="barrilete" ${batchMode === "barrilete" ? "selected" : ""}>Barrilete (8 doses • 2×)</option>
          </select>
        </label>
        <label for="cerv-mat-sel" class="inline-field">Maturação:
          <select id="cerv-mat-sel" name="cervMaturation">
            <option value="jovem" ${maturation === "jovem" ? "selected" : ""}>Jovem (0d)</option>
            <option value="maturado" ${maturation === "maturado" ? "selected" : ""}>Maturado (+7d • 1,5× po)</option>
            <option value="reserva" ${maturation === "reserva" ? "selected" : ""}>Reserva (+30d • −2 CD • 2× po)</option>
          </select>
        </label>
        ${canBrown ? `<label class="check-pill" for="cerv-brown"><input type="checkbox" id="cerv-brown" ${useBrownWildcard ? "checked" : ""}><span>Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">Ler Fórmula QR</button>
      </div>

      <div class="feature-card" style="border-left-color:${intox.level >= 3 ? "var(--wax)" : (intox.level > 0 ? "var(--gold)" : "var(--emerald)")}; margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>Adega &amp; Escala de Embriaguez</strong>
          <div class="inline-controls">
            <button type="button" id="btn-cerv-intox-dec" class="btn btn-ink btn-sm" ${intox.level <= 0 ? "disabled" : ""} title="Reduzir embriaguez">−</button>
            <span class="badge ${intox.stage.badgeClass}">${hub.esc(intox.stage.name)} (${intox.level}/4)</span>
            <button type="button" id="btn-cerv-intox-inc" class="btn btn-wax btn-sm" ${intox.level >= 4 ? "disabled" : ""} title="Aumentar embriaguez">+</button>
          </div>
        </div>
        <div class="muted-note" style="font-size:0.75rem; margin-bottom:0.35rem;">
          ${hub.esc(intox.stage.effect)}
          ${intox.hangover ? `<div style="color:var(--wax); font-weight:700; margin-top:0.15rem;">Ressaca Ativa: +1 Exaustão temporária até beber água e descansar 1h.</div>` : ""}
          ${cervApi.isDwarfOrAlcoholResistant(prof) ? `<div style="color:var(--emerald); margin-top:0.1rem;">Vantagem automática em TR de CON contra Embriaguez.</div>` : ""}
        </div>
        ${drinkItems.length ? `
          <select id="cerv-adega-sel" name="cervAdegaSelect" style="width:100%; margin-bottom:0.35rem;">
            ${drinkItems.map((it) => {
              const readyTag = it.readyAtDay && Number(it.readyAtDay) > curDay ? ` [Matura Dia ${it.readyAtDay}]` : "";
              return `<option value="${hub.esc(it.id)}" ${it.id === selectedDrinkItemId ? "selected" : ""}>${hub.esc(it.name)} (×${it.qty})${readyTag}</option>`;
            }).join("")}
          </select>
          <div class="inline-controls wrap" style="gap:0.32rem; align-items:center;">
            <span class="badge badge-steel">TR CON CD ${selDrinkDC}</span>
            <button type="button" id="btn-cerv-drink-ok" class="btn btn-emerald btn-sm">Passou</button>
            <button type="button" id="btn-cerv-drink-fail" class="btn btn-wax btn-sm">Falhou</button>
            ${(intox.level > 0 || intox.hangover) ? `<button type="button" id="btn-cerv-sober" class="btn btn-ink btn-sm">Sóbrio</button>` : ""}
          </div>` : `
          <div class="inline-controls wrap">
            <span class="muted-note" style="font-size:0.74rem;">Nenhuma bebida fermentada acessível na mochila.</span>
            ${(intox.level > 0 || intox.hangover) ? `<button type="button" id="btn-cerv-sober" class="btn btn-emerald btn-sm">Ficar Sóbrio</button>` : ""}
          </div>`}
      </div>

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>Aprender / Estudar Receita (Zero-Spoiler)</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="cerv-learn-sel" name="cervLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((d) => {
              const cm = cervApi.CATEGORIES[d.category] || { icon: "" };
              return `<option value="${hub.esc(d.id)}" ${d.id === selectedLearnId ? "selected" : ""}>${hub.esc(d.name)} (Grau ${d.gradeRoman} • CD ${d.craftDC})</option>`;
            }).join("")}
          </select>
          ${selUnknown ? `<div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;"><em>${hub.esc(selUnknown.surfaceDesc)}</em></div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-cerv-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${selUnknown && access.ok ? hub.renderOutcomeButtons({
              dcText: `Estudo CD ${selUnknown.craftDC}`,
              successAttr: `id="btn-cerv-study-ok"`,
              failAttr: `id="btn-cerv-study-fail"`,
              disabled: false
            }) : ""}
          </div>
        </div>` : `<div class="muted-note" style="margin-bottom:0.5rem;">Você já domina todas as receitas de Cervejeiro!</div>`}

      <div class="feature-card" style="border-left-color:var(--emerald);">
        <div class="box-header" style="margin-bottom:0.2rem;">
          <strong>Despensa: Frutas &amp; Insumos</strong>
          <span class="badge badge-ink">×${selPantryObj ? cervApi.getPantryStockCount(selPantryObj.id, prof) : 0}</span>
        </div>
        <input type="text" id="cerv-pantry-filter" name="cervPantryFilter" placeholder="Filtrar fruta ou insumo (uva, malte, mel, pimenta)..." value="${hub.esc(pantrySearch)}" style="width:100%; margin-bottom:0.35rem;">
        <div class="field-pair">
          <label for="cerv-pantry-sel">Insumo
            <select id="cerv-pantry-sel" name="cervPantrySelect">
              ${visiblePantry.map((ing) => `<option value="${hub.esc(ing.id)}" ${ing.id === selectedPantryId ? "selected" : ""}>${hub.esc(ing.name)} (${hub.fmtPo(ing.costPo)} • ×${cervApi.getPantryStockCount(ing.id, prof)})</option>`).join("") || `<option value="">Nenhum encontrado</option>`}
            </select>
          </label>
          <label for="cerv-pantry-qty">Qtd.
            <input type="number" id="cerv-pantry-qty" name="cervPantryQty" min="1" max="50" value="${pantryBuyQty}">
          </label>
        </div>
        ${selPantryObj ? `<div class="muted-note" style="font-size:0.73rem; margin-top:0.2rem;">${hub.esc(selPantryObj.desc)}</div>` : ""}
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          ${visiblePantry.length && selPantryObj && canAffordPantry
            ? `<button type="button" id="btn-cerv-buy-pantry" class="btn btn-gold btn-sm">Comprar ${pantryBuyQty}× (${hub.fmtPo(pantryTotalCost)})</button>`
            : (visiblePantry.length && selPantryObj ? `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Saldo insuficiente (${hub.fmtPo(pantryTotalCost)}).</span>` : "")}
          <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">Bolsa</button>
        </div>
      </div>`;

    leftEl.querySelector("#cerv-batch-sel").onchange = (e) => { batchMode = e.target.value; hub.render(prof); };
    leftEl.querySelector("#cerv-mat-sel").onchange = (e) => { maturation = e.target.value; hub.render(prof); };
    const chkBr = leftEl.querySelector("#cerv-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    leftEl.querySelector("#btn-cerv-intox-dec").onclick = () => { cervApi.setIntoxicationLevel(Math.max(0, intox.level - 1), prof); hub.playSfx("click"); hub.refreshAll(prof); };
    leftEl.querySelector("#btn-cerv-intox-inc").onclick = () => { cervApi.setIntoxicationLevel(Math.min(4, intox.level + 1), prof); hub.playSfx("jam"); hub.refreshAll(prof); };

    const selAd = leftEl.querySelector("#cerv-adega-sel");
    if (selAd) selAd.onchange = (e) => { selectedDrinkItemId = e.target.value; hub.render(prof); };
    const btnDrkOk = leftEl.querySelector("#btn-cerv-drink-ok");
    if (btnDrkOk) btnDrkOk.onclick = () => handleConsumeDoseOutcome(true, selectedDrinkItemId, prof, cervApi, hub);
    const btnDrkFail = leftEl.querySelector("#btn-cerv-drink-fail");
    if (btnDrkFail) btnDrkFail.onclick = () => handleConsumeDoseOutcome(false, selectedDrinkItemId, prof, cervApi, hub);
    const btnSob = leftEl.querySelector("#btn-cerv-sober");
    if (btnSob) btnSob.onclick = () => doResetSobriety(prof, cervApi, hub);

    const selL = leftEl.querySelector("#cerv-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const btnLf = leftEl.querySelector("#btn-cerv-learn-free");
    if (btnLf) btnLf.onclick = () => doLearnFree(selectedLearnId, prof, cervApi, hub);
    const btnStOk = leftEl.querySelector("#btn-cerv-study-ok");
    if (btnStOk) btnStOk.onclick = () => handleStudyOutcome("success", selectedLearnId, prof, cervApi, hub);
    const btnStFail = leftEl.querySelector("#btn-cerv-study-fail");
    if (btnStFail) btnStFail.onclick = () => handleStudyOutcome("fail", selectedLearnId, prof, cervApi, hub);

    hub.bindSearchKeepFocus(leftEl, "#cerv-pantry-filter", (v) => { pantrySearch = v; }, prof);
    leftEl.querySelector("#cerv-pantry-sel").onchange = (e) => { selectedPantryId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#cerv-pantry-qty").onchange = (e) => { pantryBuyQty = Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1)); hub.render(prof); };
    const btnBuyPantry = leftEl.querySelector("#btn-cerv-buy-pantry");
    if (btnBuyPantry) btnBuyPantry.onclick = () => doBuyPantry(selectedPantryId, pantryBuyQty, prof, cervApi, hub);

    const filteredKnown = cervApi.filterDrinks({
      query: searchQuery,
      category: catFilter,
      grade: gradeFilter,
      knownOnly: true
    }, prof).filter((d) => !onlyBrewable || cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard }).ok);

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="cerv-search-inp" name="cervSearch" placeholder="Filtrar bebidas, efeitos ou consequências..." value="${hub.esc(searchQuery)}">
        <select id="cerv-cat-sel" name="cervCategoryFilter">
          <option value="all">Todas Categorias</option>
          ${Object.keys(cervApi.CATEGORIES).map((k) => `<option value="${k}" ${catFilter === k ? "selected" : ""}>${cervApi.CATEGORIES[k].label}</option>`).join("")}
        </select>
        <select id="cerv-grade-sel" name="cervGradeFilter">
          <option value="all">Graus I–V</option>
          ${["1", "2", "3", "4", "5"].map((g) => `<option value="${g}" ${gradeFilter === g ? "selected" : ""}>${cervApi.ALCOHOL_GRADES[g].label}</option>`).join("")}
        </select>
        <label class="check-pill" for="cerv-only-brew"><input type="checkbox" id="cerv-only-brew" ${onlyBrewable ? "checked" : ""}><span>Fermentáveis</span></label>
      </div>

      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.48rem;">
          ${filteredKnown.map((d) => {
            const catMeta = cervApi.CATEGORIES[d.category] || { icon: "", label: d.category };
            const gradeMeta = cervApi.ALCOHOL_GRADES[d.grade] || cervApi.ALCOHOL_GRADES[1];
            const chk = cervApi.canBrewDrink(d.id, prof, { batchMode, useBrownWildcard });
            const canBrew = access.ok && chk.ok;
            const fruitsTxt = cervApi.formatPantryMapText(d.fruits, mult);
            const commonsTxt = cervApi.formatPantryMapText(d.commons, mult);
            const herbsTxt = cervApi.formatHerbsText(d.herbs, mult);
            const dosesOut = (Number(d.batchDoses) || 4) * mult;
            const unitVal = Math.round(d.pricePo * matObj.priceMult * 100) / 100;
            const effDC = Math.max(8, d.saveDC + matObj.dcMod);
            const condBadges = getConditionBadges(d.conditionsRisk);

            const canAffordBundle = !chk.pantryChk.ok && (curGold == null || curGold + 0.0001 >= (Number(chk.pantryChk.missingCostPo) || 0));

            return `
              <div class="feature-card" style="border-left-color:${canBrew ? "var(--emerald)" : "var(--gold)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${hub.esc(d.name)} <small class="muted-note">(${hub.esc(d.craftTimeLabel)})</small></strong>
                  <div class="inline-controls">
                    <span class="badge badge-steel">CD ${d.craftDC}</span>
                    ${canAffordBundle ? `<button type="button" class="btn btn-gold btn-sm" data-cerv-bundle="${hub.esc(d.id)}" title="Comprar frutas e insumos comuns faltantes">${hub.fmtPo(chk.pantryChk.missingCostPo)}</button>` : ""}
                  </div>
                </div>
                <div class="tag-list">
                  <span class="badge ${gradeMeta.badgeClass}">Grau ${d.gradeRoman} • TR CON CD ${effDC}</span>
                  <span class="badge badge-ink">${hub.fmtPo(unitVal)}/dose</span>
                  ${fruitsTxt ? `<span class="tag-chip">${hub.esc(fruitsTxt)}</span>` : ""}
                  ${commonsTxt ? `<span class="tag-chip">${hub.esc(commonsTxt)}</span>` : ""}
                  ${herbsTxt && herbsTxt !== "Nenhum" ? `<span class="tag-chip">${hub.esc(herbsTxt)}</span>` : ""}
                  ${condBadges.map((c) => `<span class="badge badge-wax">${hub.esc(c)}</span>`).join("")}
                </div>
                <div style="font-size:0.79rem; margin-top:0.22rem;">
                  <div><strong style="color:var(--emerald);">Efeito (${hub.esc(d.duration)}):</strong> ${hub.esc(d.effect)}</div>
                  <div style="margin-top:0.12rem;"><strong style="color:var(--wax);">Consequência:</strong> ${hub.esc(d.consequence)}</div>
                </div>
                ${!chk.ok ? `<div class="muted-note" style="font-size:0.73rem; color:var(--wax); margin-top:0.15rem;">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
                ${canBrew ? `
                  <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.25rem;">
                    <button type="button" class="btn btn-emerald btn-sm" data-cerv-ok="${hub.esc(d.id)}">Êxito (+${dosesOut})</button>
                    <button type="button" class="btn btn-gold btn-sm" data-cerv-crit="${hub.esc(d.id)}" title="20 Natural (Safra Prima): +2 doses extras e promove Jovem → Maturado">20 Nat. (+${dosesOut + 2})</button>
                    <button type="button" class="btn btn-wax btn-sm" data-cerv-fail="${hub.esc(d.id)}">Fracasso</button>
                  </div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma receita de bebida conhecida corresponde aos filtros atuais.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#cerv-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#cerv-cat-sel").onchange = (e) => { catFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#cerv-grade-sel").onchange = (e) => { gradeFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#cerv-only-brew").onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };

    rightEl.querySelectorAll("[data-cerv-ok]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("success", btn.dataset.cervOk, prof, hubData, cervApi, hub); });
    rightEl.querySelectorAll("[data-cerv-crit]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("crit", btn.dataset.cervCrit, prof, hubData, cervApi, hub); });
    rightEl.querySelectorAll("[data-cerv-fail]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("fail", btn.dataset.cervFail, prof, hubData, cervApi, hub); });
    rightEl.querySelectorAll("[data-cerv-bundle]").forEach((btn) => { btn.onclick = () => doBuyMissing(btn.dataset.cervBundle, prof, cervApi, hub); });
  }

  hubUi.registerRenderer("cervejeiro", renderCervejeiroUI);
})(window);
