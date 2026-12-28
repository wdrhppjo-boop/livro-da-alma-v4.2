/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.9: BANCADA 4 — BOMBAS & MUNIÇÃO FOGO
   Arquivo: js/ui/bancadas/bombas-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/bombas.js (LIVRO_ALMA_BOMBAS)
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e todas as rolagens digitais
     - Especializada no novo kit "Suplementos de Detonação"
     - Nova aba de produção de Munição para Armas de Fogo & Cartuchos de Pólvora
     - Padrão presencial "✅ Êxito / ❌ Fracasso" (com 💥 1 Nat. para bombas e
       🌟 20 Nat. +50% rendimento para munições)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  const FIREARM_AMMO_RECIPES = [
    {
      id: "mun_bala_comum",
      name: "Balas de Pistola / Mosquete",
      icon: "🔫",
      qty: 10,
      critQty: 15,
      craftDC: 10,
      costPo: 1.5,
      valuePoUnit: 0.3,
      weightKgUnit: 0.025,
      timeLabel: "1h",
      usesPowder: false,
      desc: "Munição padrão de chumbo fundido para pistolas, mosquetes e armas de fogo leves."
    },
    {
      id: "mun_chumbo_bacamarte",
      name: "Cargas de Chumbo (Bacamarte / Escopeta)",
      icon: "💥",
      qty: 10,
      critQty: 15,
      craftDC: 11,
      costPo: 2,
      valuePoUnit: 0.4,
      weightKgUnit: 0.03,
      timeLabel: "1h",
      usesPowder: false,
      desc: "Cartuchos preenchidos com esferas de chumbo para dispersão em cone."
    },
    {
      id: "mun_bala_precisao",
      name: "Balas Raiadas de Precisão (Arcabuz / Rifle)",
      icon: "🎯",
      qty: 10,
      critQty: 15,
      craftDC: 13,
      costPo: 3,
      valuePoUnit: 0.6,
      weightKgUnit: 0.03,
      timeLabel: "2h",
      usesPowder: false,
      desc: "Projéteis calibrados com ranhuras aerodinâmicas para tiros de longa distância."
    },
    {
      id: "mun_bala_pesada",
      name: "Projéteis Pesados (Canhão Portátil / Colossal)",
      icon: "🪨",
      qty: 5,
      critQty: 8,
      craftDC: 14,
      costPo: 4,
      valuePoUnit: 1.6,
      weightKgUnit: 0.2,
      timeLabel: "2h",
      usesPowder: false,
      desc: "Esferas maciças de ferro/chumbo para armas de fogo pesadas e de cerco portátil."
    },
    {
      id: "mun_cartucho_polvora",
      name: "Cartuchos de Pólvora",
      icon: "🔥",
      qty: 10,
      critQty: 15,
      craftDC: 12,
      costPo: 5,
      valuePoUnit: 1,
      weightKgUnit: 0.04,
      timeLabel: "1h",
      usesPowder: true,
      isPowderPack: true,
      desc: "10 cargas medidas da pólvora selecionada à esquerda, seladas em papel impermeável."
    },
    {
      id: "mun_projetil_especial",
      name: "Munição Carregada (Projétil + Pólvora Especial)",
      icon: "⚡",
      qty: 5,
      critQty: 8,
      craftDC: 14,
      costPo: 6,
      valuePoUnit: 2.5,
      weightKgUnit: 0.05,
      timeLabel: "2h",
      usesPowder: true,
      isPowderPack: false,
      desc: "Cartucho completo pronto para disparo incorporando o efeito da pólvora selecionada."
    }
  ];

  let rightTab = "bombas"; // "bombas" | "municao"
  let isBombinha = false;
  let onlyCraftable = false;
  let selectedPowderId = "negra";
  let useBrownWildcard = false;
  let searchQuery = "";
  let selectedLearnId = "";

  function getOficData() {
    return global.LIVRO_ALMA_OFICINA_DATA || global.GRIMORIO_REGRAS || {};
  }

  function getPowderMeta(powderId, bombApi) {
    const list = (bombApi && Array.isArray(bombApi.BOMB_POWDERS)) ? bombApi.BOMB_POWDERS : [];
    const base = list.find((p) => p.id === powderId) || list[0] || { id: "negra", name: "Pólvora Negra", effect: "Pólvora padrão." };
    const ofic = getOficData();
    const gpDb = Array.isArray(ofic.GUNPOWDER_DB) ? ofic.GUNPOWDER_DB : [];
    const priced = gpDb.find((g) => g && (g.id === base.id || hubUi.norm(g.name) === hubUi.norm(base.name)));
    const table10Po = priced ? (Number(priced.costPo10) || 10) : (base.id === "negra" ? 10 : 30);
    return {
      id: base.id,
      name: base.name,
      effect: base.effect || (priced && priced.summary) || "",
      craft10Po: Math.max(2, Math.round(table10Po * 0.5 * 100) / 100),
      table10Po
    };
  }

  function consumeHerbsSafe(prof, ingredients, allowBrown) {
    if (!ingredients || !Object.keys(ingredients).length) return true;
    if (!prof || !prof.inventory || !prof.inventory.herbs) return false;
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

  function handleStudyBombOutcome(outcome, bombId, prof, hubData, bombApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const target = (bombApi.BOMBS_DB || []).find((b) => b && b.id === bombId);
    if (!target) return;

    if (outcome === "fail") {
      const msg = `❌ <strong>Estudo sem êxito:</strong> projeto de <strong>${hub.esc(target.name)}</strong> (CD ${target.craftDC}) não foi concluído.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("bombas", target.id, target.name, prof);
    } else if (typeof hubData.learnRecipe === "function") {
      hubData.learnRecipe("bombas", target.id, "Estudo (Êxito)", prof);
    }

    const msg = `✅ <strong>Projeto decifrado!</strong> <strong>${hub.esc(target.name)}</strong> adicionado à sua bancada.`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleCraftBombOutcome(outcome, bombId, prof, hubData, bombApi, effectiveThrowDC, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const b = (bombApi.BOMBS_DB || []).find((x) => x && x.id === bombId);
    if (!b) return;

    const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
    const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};

    if (hasHerbs) {
      const herbChk = hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard: allowBrown });
      if (!herbChk.ok) {
        hub.playSfx("jam");
        hub.toast(`⚠️ Faltam ramos: ${hub.esc(herbChk.missing.join(", "))}`);
        return;
      }
    }

    const paid = hub.spendGold(costPo, prof, "bancada:bombas", `Insumos ${isBombinha ? "Bombinha" : "Bomba"}: ${b.name}`);
    if (!paid || !paid.ok) {
      hub.playSfx("jam");
      hub.toast(`💰 ${hub.esc((paid && paid.reason) || "Saldo insuficiente.")}`);
      return;
    }

    if (hasHerbs) consumeHerbsSafe(prof, b.herbs, allowBrown);

    if (outcome === "fail") {
      if (st) st.save("bombas:craft-fail");
      const msg = `❌ <strong>Fracasso na montagem:</strong> insumos de <strong>${hub.esc(b.name)}</strong> (${hub.fmtPo(costPo)}) perdidos.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    if (outcome === "fumble") {
      if (st) st.save("bombas:craft-fumble");
      const msg = `💥 <strong>1 Natural — Detonação Acidental!</strong> A montagem de <strong>${hub.esc(b.name)}</strong> explodiu na bancada (insumos perdidos: ${hub.fmtPo(costPo)}; resolva o dano na mesa).`;
      hub.playSfx("bomb");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg, 4800);
      hub.refreshAll(prof);
      return;
    }

    const pow = getPowderMeta(selectedPowderId, bombApi);
    const itemName = `${isBombinha ? "Bombinha" : "Bomba"}: ${b.name}${pow.id !== "negra" ? ` (${pow.name})` : ""}`;
    const radiusTxt = isBombinha ? "1,5 m" : `${b.radiusM} m`;
    const effectTxt = isBombinha ? (b.bombinhaEffect || b.effect) : b.effect;

    hub.addItem({
      name: itemName,
      category: "bomb",
      subType: isBombinha ? "bombinha" : "bomba",
      isConsumable: true,
      qty: 1,
      weightKg: isBombinha ? 0.25 : 0.5,
      valuePo: Math.round(b.pricePo * (isBombinha ? 0.5 : 1) * 100) / 100,
      desc: `Raio ${radiusTxt} • TR ${b.save} CD ${effectiveThrowDC}${b.dmgDice ? ` • ${b.dmgDice} ${b.dmgType || ""}` : ""} • ${effectTxt}${pow.id !== "negra" ? ` | Pólvora (${pow.name}): ${pow.effect}` : ""}`
    }, prof);

    if (st) st.save("bombas:craft-ok");
    const msg = `✅ <strong>Montagem concluída:</strong> <strong>${hub.esc(itemName)}</strong> adicionado ao Inventário (${hub.fmtPo(costPo)})!`;
    hub.playSfx("craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleCraftFirearmAmmoOutcome(outcome, recipeId, prof, bombApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const rec = FIREARM_AMMO_RECIPES.find((r) => r.id === recipeId);
    if (!rec) return;

    const pow = getPowderMeta(selectedPowderId, bombApi);
    const finalCostPo = rec.isPowderPack
      ? pow.craft10Po
      : (rec.usesPowder ? Math.round((rec.costPo + pow.craft10Po * 0.5) * 100) / 100 : rec.costPo);

    const paid = hub.spendGold(finalCostPo, prof, "bancada:municao_fogo", `Suplementos de Detonação: ${rec.name}`);
    if (!paid || !paid.ok) {
      hub.playSfx("jam");
      hub.toast(`💰 ${hub.esc((paid && paid.reason) || "Saldo insuficiente para os insumos.")}`);
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("bombas:ammo-fail");
      const msg = `❌ <strong>Fracasso na munição:</strong> insumos de <strong>${hub.esc(rec.name)}</strong> (${hub.fmtPo(finalCostPo)}) perdidos.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const isCrit = outcome === "crit";
    const qtyProduced = isCrit ? rec.critQty : rec.qty;
    const itemName = rec.usesPowder ? `${rec.name} (${pow.name})` : rec.name;
    const unitVal = rec.isPowderPack
      ? Math.round((pow.table10Po / 10) * 100) / 100
      : rec.valuePoUnit;

    hub.addItem({
      name: itemName,
      category: "ammo",
      subType: rec.isPowderPack ? "powder" : "ammo_firearm",
      powderId: rec.isPowderPack ? pow.id : undefined,
      isConsumable: true,
      qty: qtyProduced,
      weightKg: rec.weightKgUnit,
      valuePo: unitVal,
      desc: rec.usesPowder ? `${rec.desc} Efeito (${pow.name}): ${pow.effect}` : rec.desc
    }, prof);

    if (st) st.save("bombas:ammo-ok");
    const msg = isCrit
      ? `🌟 <strong>20 Natural (+50% rendimento)!</strong> Produziu <strong>${qtyProduced}× ${hub.esc(itemName)}</strong> (${hub.fmtPo(finalCostPo)}).`
      : `✅ <strong>Munição pronta:</strong> <strong>${qtyProduced}× ${hub.esc(itemName)}</strong> adicionado ao Inventário (${hub.fmtPo(finalCostPo)}).`;
    hub.playSfx(isCrit ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderBombasUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const bombApi = global.LIVRO_ALMA_BOMBAS;
    const invApi = global.LIVRO_ALMA_INVENTARIO;

    if (rightTitleEl) {
      rightTitleEl.textContent = rightTab === "municao"
        ? "🔫 Produção de Munição de Armas de Fogo & Cartuchos"
        : "💣 Projetos de Bombas & Bombinhas Conhecidos";
    }
    if (!hubData || !bombApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Bombas não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("bombas", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const hasManuseio = hub.hasFeat(prof, "manuseio_de_polvora");
    const hasMestreBombas = hub.hasFeat(prof, "mestre_em_bombas");
    const hasEspPolvora = hub.hasFeat(prof, "especialista_em_polvora");

    const knownIds = new Set(hubData.getKnownRecipes("bombas", prof));
    const allowance = hubData.getRecipeAllowance("bombas", prof);
    const effectiveThrowDC = bombApi.getBombThrowDC(prof) + (hasManuseio ? 1 : 0);
    const extraRangeM = (hasManuseio ? 3 : 0) + (hasMestreBombas ? 6 : 0);
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;

    const knownList = bombApi.BOMBS_DB.filter((b) => knownIds.has(b.id));
    const unknownList = bombApi.BOMBS_DB.filter((b) => !knownIds.has(b.id));
    if (unknownList.length && !unknownList.some((b) => b.id === selectedLearnId)) selectedLearnId = unknownList[0].id;
    const selUnknown = unknownList.find((b) => b.id === selectedLearnId) || null;
    const activePowder = getPowderMeta(selectedPowderId, bombApi);

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">💣 Bancada de Detonação &amp; Munição</span>
        <div class="tag-list">
          <span class="badge badge-gold">${knownList.length} / ${bombApi.BOMBS_DB.length} Bombas</span>
          <span class="badge badge-wax">🎯 CD Arremesso: ${effectiveThrowDC}</span>
          ${extraRangeM > 0 ? `<span class="badge badge-steel">📏 +${extraRangeM} m</span>` : ""}
          ${curGold != null ? `<span class="badge badge-ink">💰 ${hub.fmtPo(curGold)}</span>` : ""}
        </div>
      </div>

      <div class="muted-note" style="font-size:0.75rem; margin-bottom:0.45rem;">
        🧰 Ferramenta especializada: <strong>Suplementos de Detonação</strong> (bombas, bombinhas, pólvoras e munição para armas de fogo).
      </div>

      ${(hasManuseio || hasMestreBombas || hasEspPolvora) ? `
        <div class="tag-list" style="margin-bottom:0.45rem;">
          ${hasManuseio ? `<span class="badge badge-emerald">💣 Manuseio de Pólvora</span>` : ""}
          ${hasMestreBombas ? `<span class="badge badge-gold">💥 Mestre em Bombas</span>` : ""}
          ${hasEspPolvora ? `<span class="badge badge-arcane">🔥 Especialista em Pólvora</span>` : ""}
        </div>` : ""}

      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${!isBombinha ? "active" : ""}" id="btn-bmb-std">💣 Bomba Padrão (50%)</button>
        <button type="button" class="seg-btn ${isBombinha ? "active" : ""}" id="btn-bmb-mini">💥 Bombinha (25%)</button>
      </div>

      <div class="feature-card" style="border-left-color:var(--amber-warn); margin-bottom:0.55rem;">
        <label for="bmb-powder-sel" class="mini-label" style="display:block;">Pólvora Selecionada (11 — usada em Bombas e Cartuchos):
          <select id="bmb-powder-sel" name="bombaPowderSelect" style="width:100%; margin-top:0.2rem;">
            ${bombApi.BOMB_POWDERS.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedPowderId ? "selected" : ""}>${hub.esc(p.name)}</option>`).join("")}
          </select>
        </label>
        <p style="font-size:0.79rem; margin-top:0.25rem; margin-bottom:0;"><strong>Efeito:</strong> ${hub.esc(activePowder.effect)}</p>
      </div>

      ${canBrown ? `<label class="check-pill" for="bmb-brown-wild" style="margin-bottom:0.5rem;"><input type="checkbox" id="bmb-brown-wild" name="bombaUseBrownWildcard" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom Coringa</span></label>` : ""}

      ${unknownList.length ? `
        <div class="feature-card" style="border-left-color:var(--gold);">
          <div class="box-header" style="margin-bottom:0.2rem;"><strong>📖 Aprender / Estudar Projeto de Bomba</strong><span class="badge badge-emerald">Livres: ${allowance.remainingFreePicks}</span></div>
          <select id="bmb-learn-sel" name="bombaLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownList.map((b) => `<option value="${hub.esc(b.id)}" ${b.id === selectedLearnId ? "selected" : ""}>${hub.esc(b.name)} (CD ${b.craftDC})</option>`).join("")}
          </select>
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${(allowance.remainingFreePicks > 0 || hub.isGm()) ? `<button type="button" id="btn-bmb-learn-free" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${selUnknown ? hub.renderOutcomeButtons({
              dcText: `Estudo INT CD ${selUnknown.craftDC}`,
              successAttr: `id="btn-bmb-study-ok"`,
              failAttr: `id="btn-bmb-study-fail"`,
              disabled: !access.ok
            }) : ""}
          </div>
        </div>` : ""}`;

    leftEl.querySelector("#btn-bmb-std").onclick = () => { isBombinha = false; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#btn-bmb-mini").onclick = () => { isBombinha = true; hub.playSfx("click"); hub.render(prof); };
    leftEl.querySelector("#bmb-powder-sel").onchange = (e) => { selectedPowderId = e.target.value; hub.render(prof); };
    const chkBr = leftEl.querySelector("#bmb-brown-wild");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };
    const selL = leftEl.querySelector("#bmb-learn-sel");
    if (selL) selL.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const btnFree = leftEl.querySelector("#btn-bmb-learn-free");
    if (btnFree) btnFree.onclick = () => {
      const res = hubData.learnRecipe("bombas", selectedLearnId, "Escolha na Bancada de Bombas", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`⚠️ ${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`📖 Projeto aprendido: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    const btnStOk = leftEl.querySelector("#btn-bmb-study-ok");
    if (btnStOk) btnStOk.onclick = () => handleStudyBombOutcome("success", selectedLearnId, prof, hubData, bombApi, hub);
    const btnStFail = leftEl.querySelector("#btn-bmb-study-fail");
    if (btnStFail) btnStFail.onclick = () => handleStudyBombOutcome("fail", selectedLearnId, prof, hubData, bombApi, hub);

    const switcherHtml = `
      <div class="segmented" style="margin-bottom:0.5rem;">
        <button type="button" class="seg-btn ${rightTab === "bombas" ? "active" : ""}" data-bmb-rtab="bombas">💣 Bombas &amp; Bombinhas (${knownList.length})</button>
        <button type="button" class="seg-btn ${rightTab === "municao" ? "active" : ""}" data-bmb-rtab="municao">🔫 Munição de Fogo &amp; Pólvora (${FIREARM_AMMO_RECIPES.length})</button>
      </div>`;

    if (rightTab === "municao") {
      rightEl.innerHTML = `
        ${switcherHtml}
        <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.5rem;">
          Role o teste de <strong>Suplementos de Detonação</strong> na mesa contra a CD indicada e registre o resultado abaixo.
        </p>
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${FIREARM_AMMO_RECIPES.map((rec) => {
            const finalCostPo = rec.isPowderPack
              ? activePowder.craft10Po
              : (rec.usesPowder ? Math.round((rec.costPo + activePowder.craft10Po * 0.5) * 100) / 100 : rec.costPo);
            const canAfford = curGold == null || curGold + 0.0001 >= finalCostPo;
            const canMake = access.ok && canAfford;
            return `
              <div class="feature-card" style="border-left-color:${canMake ? "var(--gold)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${rec.icon} ${hub.esc(rec.name)}${rec.usesPowder ? ` <small class="muted-note">(${hub.esc(activePowder.name)})</small>` : ""}</strong>
                  <span class="badge badge-steel">🎯 CD ${rec.craftDC}</span>
                </div>
                <div class="tag-list">
                  <span class="badge badge-emerald">Lote: ${rec.qty} unid. (20 Nat: ${rec.critQty})</span>
                  <span class="badge badge-gold">💰 Insumos: ${hub.fmtPo(finalCostPo)}</span>
                  <span class="badge badge-ink">⏱️ ${hub.esc(rec.timeLabel)}</span>
                </div>
                <p style="font-size:0.79rem; margin:0.2rem 0;">${hub.esc(rec.desc)}</p>
                ${!canAfford ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.2rem;">Saldo insuficiente (precisa de ${hub.fmtPo(finalCostPo)}).</div>` : ""}
                <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.2rem;">
                  <button type="button" class="btn btn-emerald btn-sm" data-ammo-ok="${hub.esc(rec.id)}" ${!canMake ? "disabled" : ""}>✅ Êxito (+${rec.qty})</button>
                  <button type="button" class="btn btn-gold btn-sm" data-ammo-crit="${hub.esc(rec.id)}" ${!canMake ? "disabled" : ""}>🌟 20 Nat. (+${rec.critQty})</button>
                  <button type="button" class="btn btn-wax btn-sm" data-ammo-fail="${hub.esc(rec.id)}" ${!canMake ? "disabled" : ""}>❌ Fracasso</button>
                </div>
              </div>`;
          }).join("")}
        </div>`;

      rightEl.querySelectorAll("[data-bmb-rtab]").forEach((b) => {
        b.onclick = () => { rightTab = b.dataset.bmbRtab; hub.playSfx("click"); hub.render(prof); };
      });
      rightEl.querySelectorAll("[data-ammo-ok]").forEach((btn) => { btn.onclick = () => handleCraftFirearmAmmoOutcome("success", btn.dataset.ammoOk, prof, bombApi, hub); });
      rightEl.querySelectorAll("[data-ammo-crit]").forEach((btn) => { btn.onclick = () => handleCraftFirearmAmmoOutcome("crit", btn.dataset.ammoCrit, prof, bombApi, hub); });
      rightEl.querySelectorAll("[data-ammo-fail]").forEach((btn) => { btn.onclick = () => handleCraftFirearmAmmoOutcome("fail", btn.dataset.ammoFail, prof, bombApi, hub); });
      return;
    }

    const q = hubData.norm(searchQuery);
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const filtered = knownList.filter((b) => {
      if (q && !hubData.norm(`${b.name} ${b.effect} ${b.bombinhaEffect} ${b.recipe}`).includes(q)) return false;
      if (onlyCraftable) {
        const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
        const herbChk = hasHerbs ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard }) : { ok: true };
        const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
        if (!herbChk.ok || (curGold != null && curGold + 0.0001 < costPo)) return false;
      }
      return true;
    });

    rightEl.innerHTML = `
      ${switcherHtml}
      <div class="shelf-controls-row">
        <input type="text" id="bmb-search-inp" name="bombaSearch" placeholder="🔍 Filtrar bombas conhecidas..." value="${hub.esc(searchQuery)}">
        <label class="check-pill" for="bmb-only-craft"><input type="checkbox" id="bmb-only-craft" name="bombaOnlyCraftable" ${onlyCraftable ? "checked" : ""}><span>Montáveis</span></label>
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((b) => {
            const costPo = Math.max(1, Math.round((b.pricePo * (isBombinha ? 0.25 : 0.5)) * 100) / 100);
            const hasHerbs = b.herbs && Object.keys(b.herbs).length > 0;
            const herbChk = hasHerbs ? hubData.checkHerbStockForRecipe(herbsBag, b.herbs, prof, { useBrownWildcard }) : { ok: true, missing: [] };
            const canAfford = curGold == null || curGold + 0.0001 >= costPo;
            const canBuild = access.ok && herbChk.ok && canAfford;
            return `
              <div class="feature-card" style="border-left-color:${canBuild ? "var(--amber-warn)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${isBombinha ? "💥 Bombinha: " : "💣 "}${hub.esc(b.name)}</strong>
                  <span class="badge badge-steel">🎯 CD ${b.craftDC}</span>
                </div>
                <div class="tag-list">
                  <span class="badge badge-gold">💰 ${hub.fmtPo(costPo)}</span>
                  <span class="badge badge-ink">Raio: ${isBombinha ? "1,5 m" : `${b.radiusM} m`}</span>
                  <span class="badge badge-steel">TR: ${hub.esc(b.save)} (CD ${effectiveThrowDC})</span>
                  ${b.dmgDice ? `<span class="badge badge-wax">${hub.esc(b.dmgDice)} ${hub.esc(b.dmgType || "")}</span>` : ""}
                </div>
                <p style="font-size:0.79rem; margin:0.2rem 0;">${hub.esc(isBombinha ? b.bombinhaEffect : b.effect)}</p>
                <div class="muted-note" style="font-size:0.74rem; margin-bottom:0.25rem;">Componentes: ${hub.esc(b.recipe)}</div>
                ${!herbChk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Faltam ramos: ${hub.esc(herbChk.missing.join(", "))}</div>` : ""}
                ${!canAfford ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax);">Saldo insuficiente (${hub.fmtPo(costPo)}).</div>` : ""}
                <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.2rem;">
                  <button type="button" class="btn btn-emerald btn-sm" data-bmb-ok="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""}>✅ Êxito</button>
                  <button type="button" class="btn btn-wax btn-sm" data-bmb-fail="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""}>❌ Fracasso</button>
                  <button type="button" class="btn btn-ink btn-sm" data-bmb-fumble="${hub.esc(b.id)}" ${!canBuild ? "disabled" : ""} title="1 Natural no dado físico: detonação acidental">💥 1 Nat.</button>
                </div>
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhum projeto encontrado neste filtro.</div>`}`;

    rightEl.querySelectorAll("[data-bmb-rtab]").forEach((b) => {
      b.onclick = () => { rightTab = b.dataset.bmbRtab; hub.playSfx("click"); hub.render(prof); };
    });
    hub.bindSearchKeepFocus(rightEl, "#bmb-search-inp", (v) => { searchQuery = v; }, prof);
    const chkCraft = rightEl.querySelector("#bmb-only-craft");
    if (chkCraft) chkCraft.onchange = (e) => { onlyCraftable = e.target.checked; hub.render(prof); };

    rightEl.querySelectorAll("[data-bmb-ok]").forEach((btn) => { btn.onclick = () => handleCraftBombOutcome("success", btn.dataset.bmbOk, prof, hubData, bombApi, effectiveThrowDC, hub); });
    rightEl.querySelectorAll("[data-bmb-fail]").forEach((btn) => { btn.onclick = () => handleCraftBombOutcome("fail", btn.dataset.bmbFail, prof, hubData, bombApi, effectiveThrowDC, hub); });
    rightEl.querySelectorAll("[data-bmb-fumble]").forEach((btn) => { btn.onclick = () => handleCraftBombOutcome("fumble", btn.dataset.bmbFumble, prof, hubData, bombApi, effectiveThrowDC, hub); });
  }

  hubUi.registerRenderer("bombas", renderBombasUI);
})(window);
