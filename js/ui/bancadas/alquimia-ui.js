/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.10: BANCADA 6 — ALQUIMIA
   Arquivo: js/ui/bancadas/alquimia-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/alquimia.js (LIVRO_ALMA_ALQUIMIA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e o vínculo com o Relógio complexo
     - Estudo, Engenharia Reversa e Preparo convertidos para "Êxito /
       20 Nat. (×2) / Fracasso" (sem dados digitais)
     - Mistura de Poções (DMG 2024) convertida em consulta rápida por d100 físico
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  const MISCIBILITY_FALLBACK = [
    { min: 1,  max: 1,  title: "Explosão Interna",     effect: "A mistura detona dentro do corpo: 6d10 de dano de Energia no bebedor e 1d10 em criaturas a até 1,5 m." },
    { min: 2,  max: 8,  title: "Veneno Ingerido",      effect: "A mistura vira um veneno ingerido com efeito determinado pelo Mestre." },
    { min: 9,  max: 15, title: "Anulação Total",       effect: "Ambas as poções perdem completamente o efeito." },
    { min: 16, max: 25, title: "Anulação Parcial",     effect: "Uma das poções (à escolha aleatória/Mestre) não surte efeito." },
    { min: 26, max: 35, title: "Efeito Reduzido (½)",  effect: "Ambas funcionam, mas seus efeitos numéricos e duração caem pela metade." },
    { min: 36, max: 90, title: "Compatíveis",          effect: "Ambas as poções funcionam normalmente sem interferência." },
    { min: 91, max: 99, title: "Sinergia Potente (×2)",effect: "Os efeitos numéricos e a duração de uma das poções são dobrados!" },
    { min: 100,max: 100,title: "Efeito Permanente!",   effect: "Apenas uma das poções funciona, mas seu efeito se torna permanente (a critério do Mestre)." }
  ];

  let useBrownWildcard = false;
  let searchQuery = "";
  let groupFilter = "all";
  let rarityFilter = "all";
  let onlyBrewable = false;
  let selectedLearnId = "";
  let miscLookupD100 = "";

  function getAlqApi()  { return global.LIVRO_ALMA_ALQUIMIA || null; }
  function getPocApi()  { return global.LIVRO_ALMA_POCOES || null; }
  function getHerbApi() { return global.LIVRO_ALMA_HERBALISMO || null; }

  function getRarityBadgeClass(rarity) {
    const r = String(rarity || "").toLowerCase();
    if (r === "comum") return "badge-ink";
    if (r === "incomum") return "badge-emerald";
    if (r === "raro") return "badge-steel";
    if (r === "muito raro") return "badge-arcane";
    return "badge-gold";
  }

  function formatHerbs(ing) {
    const herbApi = getHerbApi();
    if (herbApi && typeof herbApi.formatIngredientsText === "function") {
      return herbApi.formatIngredientsText(ing);
    }
    return Object.keys(ing || {}).map((k) => `${ing[k]}× ${k}`).join(" + ") || "Livre";
  }

  function isDroppedItem(prof, it) {
    const inv = global.LIVRO_ALMA_INVENTARIO;
    return Boolean(inv && typeof inv.isItemInDroppedPack === "function" && inv.isItemInDroppedPack(prof, it));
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

  function handleLearnFree(potionId, prof, alqApi, hub) {
    const res = alqApi.learnPotion(potionId, "Escolha na Bancada de Alquimia", prof);
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc(res.reason)}`);
      return;
    }
    const nm = (res.recipe && res.recipe.name) || potionId;
    hub.playSfx("unlock");
    hub.appendLog(`Aprendeu fórmula alquímica: <strong>${hub.esc(nm)}</strong>.`, "log-hit");
    hub.toast(`Fórmula <strong>${hub.esc(nm)}</strong> aprendida!`);
    hub.refreshAll(prof);
  }

  function handleStudyOutcome(outcome, potionId, prof, alqApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const it = alqApi.getAlquimiaPotions().find((x) => x && x.id === potionId);
    if (!it) return;

    let sampleItem = null;
    if (it.requiresFormulaScroll && !hub.isGm()) {
      const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
      sampleItem = items.find((x) =>
        x && (Number(x.qty) || 0) > 0 && !isDroppedItem(prof, x) &&
        hub.norm(x.name).includes(hub.norm(it.name))
      );
      if (!sampleItem) {
        hub.playSfx("jam");
        hub.toast(`Fórmula Rara: exige 1 amostra física acessível de <strong>${hub.esc(it.name)}</strong> na mochila (ou Pergaminho QR do Mestre).`);
        return;
      }
      sampleItem.qty = (Number(sampleItem.qty) || 1) - 1;
      if (sampleItem.qty <= 0) prof.inventory.items = items.filter((x) => x && x.id !== sampleItem.id);
    }

    if (outcome === "fail") {
      if (st) st.save("alquimia:study-fail");
      const msg = `<strong>Estudo sem êxito:</strong> fórmula de <strong>${hub.esc(it.name)}</strong> (CD ${it.craftDC}) não foi decifrada${sampleItem ? " (amostra consumida)" : ""}.`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    if (st && typeof st.learnRecipe === "function") {
      st.learnRecipe("pocoes", it.id, it.name, prof);
    } else if (typeof alqApi.learnPotion === "function") {
      alqApi.learnPotion(it.id, "Estudo (Êxito)", prof);
    }

    const msg = `<strong>Fórmula alquímica decifrada!</strong> <strong>${hub.esc(it.name)}</strong> agora está pronta para preparo.`;
    hub.playSfx("unlock");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function handleBrewOutcome(outcome, potionId, prof, hubData, alqApi, hub) {
    const st = global.LIVRO_ALMA_STORE;
    const it = alqApi.getAlquimiaPotions().find((x) => x && x.id === potionId);
    if (!it) return;

    const canBrown = hubData.canUseBrownBranch(prof, false);
    const allowBrown = Boolean(useBrownWildcard && canBrown);
    const chk = alqApi.canCraftPotion(it.id, prof, { useBrownWildcard: allowBrown });
    if (!chk.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc((chk.reasons || ["Insumos insuficientes."]).join(" • "))}`);
      return;
    }

    const costPo = Math.max(0, Number(it.craftCostPo) || 0);
    if (costPo > 0) {
      const paid = hub.spendGold(costPo, prof, "bancada:alquimia", `Reagentes Alquimia: ${it.name}`);
      if (!paid || !paid.ok) {
        hub.playSfx("jam");
        hub.toast(`${hub.esc((paid && paid.reason) || "Saldo insuficiente.")}`);
        return;
      }
    }

    if (it.ingredients && !consumeHerbsSafe(prof, it.ingredients, allowBrown)) {
      if (costPo > 0 && st && typeof st.addMoney === "function") {
        st.addMoney(costPo, "po", { profile: prof, reason: "bancada:alquimia-refund" });
      }
      hub.playSfx("jam");
      hub.toast("Ramos insuficientes na bolsa.");
      return;
    }

    if (outcome === "fail") {
      if (st) st.save("alquimia:brew-fail");
      const msg = `<strong>Fracasso na Destilação:</strong> os reagentes e ramos de <strong>${hub.esc(it.name)}</strong> se perderam.`;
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
      subType: it.group === "oleos" ? "oil" : "potion",
      isConsumable: true,
      rarity: it.rarity || "Incomum",
      qty,
      weightKg: Number(it.weightKg) || 0.25,
      valuePo: Number(it.valuePo) || 50,
      desc: it.effect || ""
    }, prof);

    if (st) st.save("alquimia:brew-ok");
    const msg = isCrit
      ? `<strong>20 Natural (Rendimento ×2)!</strong> Preparou <strong>2× ${hub.esc(it.name)}</strong>!`
      : `<strong>Alquimia concluída:</strong> <strong>1× ${hub.esc(it.name)}</strong> adicionado ao Inventário!`;
    hub.playSfx(isCrit ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderAlquimiaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const alqApi = getAlqApi();
    const pocApi = getPocApi();
    if (rightTitleEl) rightTitleEl.textContent = "Fórmulas Alquímicas Conhecidas";
    if (!hubData || !alqApi || !pocApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor de Alquimia não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("pocoes", prof);
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allAlqPotions = alqApi.getAlquimiaPotions();
    const knownSet = new Set(pocApi.getKnownPotionRecipes(prof));
    const allowance = alqApi.getAllowance(prof);
    const bonusInfo = alqApi.getCraftBonus(prof);

    const knownPotions = allAlqPotions.filter((it) => knownSet.has(it.id));
    const unknownPotions = allAlqPotions.filter((it) => !knownSet.has(it.id));
    if (unknownPotions.length && !unknownPotions.some((it) => it.id === selectedLearnId)) {
      selectedLearnId = unknownPotions[0].id;
    }
    const selUnknown = unknownPotions.find((it) => it.id === selectedLearnId) || null;
    const groupsPresent = Array.from(new Set(allAlqPotions.map((x) => x.group)));

    const miscTable = Array.isArray(alqApi.POTION_MISCIBILITY_TABLE) && alqApi.POTION_MISCIBILITY_TABLE.length
      ? alqApi.POTION_MISCIBILITY_TABLE
      : MISCIBILITY_FALLBACK;
    const d100Val = miscLookupD100 !== "" ? Math.max(1, Math.min(100, parseInt(miscLookupD100, 10) || 0)) : 0;
    const miscHit = d100Val > 0 ? miscTable.find((r) => d100Val >= r.min && d100Val <= r.max) || null : null;

    const hasAlqSample = Boolean(
      selUnknown && selUnknown.requiresFormulaScroll &&
      ((prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : []).some((x) =>
        x && (Number(x.qty) || 0) > 0 && !isDroppedItem(prof, x) && hub.norm(x.name).includes(hub.norm(selUnknown.name))
      )
    );
    const canStudySel = Boolean(
      access.ok && selUnknown && (!selUnknown.requiresFormulaScroll || hasAlqSample || hub.isGm())
    );

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">Alambique Alquímico</span>
        <div class="tag-list">
          <span class="badge badge-arcane">${knownPotions.length}/${allAlqPotions.length} Fórmulas</span>
          <span class="badge badge-steel">Teste: ${bonusInfo.attr} +${bonusInfo.bonus}</span>
        </div>
      </div>

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        ${canBrown ? `<label class="check-pill" for="alq-brown"><input type="checkbox" id="alq-brown" ${useBrownWildcard ? "checked" : ""}><span>Ramo Marrom</span></label>` : ""}
        <button type="button" class="btn btn-gold btn-sm" data-bench-nav="qr">Ler Fórmula QR</button>
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">Bolsa</button>
      </div>

      ${unknownPotions.length ? `
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>Aprender / Estudar Fórmula</strong>
            <span class="badge ${allowance.remainingFreePicks > 0 ? "badge-emerald" : "badge-ink"}">Livres: ${allowance.remainingFreePicks}</span>
          </div>
          <select id="alq-learn-sel" name="alquimiaLearnSelect" style="width:100%; margin-top:0.2rem;">
            ${unknownPotions.map((it) => `<option value="${hub.esc(it.id)}" ${it.id === selectedLearnId ? "selected" : ""}>${it.requiresFormulaScroll ? "[Rara] " : ""}${hub.esc(it.name)} (${hub.esc(it.rarity)} • CD ${it.craftDC})</option>`).join("")}
          </select>
          ${selUnknown ? `
            <div class="muted-note" style="font-size:0.74rem; margin-top:0.25rem;">
              <em>${hub.esc(selUnknown.surfaceDesc)}</em>${selUnknown.requiresFormulaScroll ? " <strong>(Rara: exige amostra física ou QR do Mestre)</strong>" : ""}
            </div>` : ""}
          ${selUnknown && selUnknown.requiresFormulaScroll && !hasAlqSample && !hub.isGm() ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-top:0.2rem;">Falta 1 amostra física de ${hub.esc(selUnknown.name)} no inventário.</div>` : ""}
          <div class="inline-controls wrap" style="margin-top:0.4rem;">
            ${selUnknown && ((!selUnknown.requiresFormulaScroll && allowance.remainingFreePicks > 0) || hub.isGm())
              ? `<button type="button" id="btn-alq-learn" class="btn btn-gold btn-sm">+ Registrar Livre</button>` : ""}
            ${canStudySel ? hub.renderOutcomeButtons({
              dcText: selUnknown.requiresFormulaScroll ? `Amostra CD ${selUnknown.craftDC}` : `Estudo CD ${selUnknown.craftDC}`,
              successAttr: `id="btn-alq-study-ok"`,
              failAttr: `id="btn-alq-study-fail"`,
              disabled: false
            }) : ""}
          </div>
        </div>` : `<div class="muted-note" style="margin-bottom:0.5rem;">Você já domina todas as fórmulas alquímicas desta bancada!</div>`}

      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <strong>Mistura de Poções (d100)</strong>
          <input type="number" id="alq-misc-d100" min="1" max="100" value="${hub.esc(miscLookupD100)}" placeholder="1–100" style="width:70px; text-align:center;">
        </div>
        ${miscHit ? `
          <div style="font-size:0.79rem; padding:0.3rem 0.45rem; border-radius:6px; background:rgba(181,131,40,0.14); margin-bottom:0.3rem;">
            <strong>[${String(miscHit.min).padStart(2, "0")}–${String(miscHit.max).padStart(2, "0")}] ${hub.esc(miscHit.title)}:</strong> ${hub.esc(miscHit.effect)}
          </div>` : `<div class="muted-note" style="font-size:0.74rem; margin-bottom:0.25rem;">Role 1d100 na mesa ao beber duas poções juntas e consulte abaixo.</div>`}
        <details>
          <summary style="cursor:pointer; font-size:0.75rem; font-weight:700;">Ver tabela completa (01–100)</summary>
          <div style="margin-top:0.3rem; font-size:0.74rem; display:flex; flex-direction:column; gap:0.2rem;">
            ${miscTable.map((row) => `<div><strong>[${String(row.min).padStart(2, "0")}–${String(row.max).padStart(2, "0")}] ${hub.esc(row.title)}:</strong> ${hub.esc(row.effect)}</div>`).join("")}
          </div>
        </details>
      </div>`;

    const chkBr = leftEl.querySelector("#alq-brown");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const selUnk = leftEl.querySelector("#alq-learn-sel");
    if (selUnk) selUnk.onchange = (e) => { selectedLearnId = e.target.value; hub.render(prof); };
    const bLearn = leftEl.querySelector("#btn-alq-learn");
    if (bLearn) bLearn.onclick = () => handleLearnFree(selectedLearnId, prof, alqApi, hub);
    const bStOk = leftEl.querySelector("#btn-alq-study-ok");
    if (bStOk) bStOk.onclick = () => handleStudyOutcome("success", selectedLearnId, prof, alqApi, hub);
    const bStFail = leftEl.querySelector("#btn-alq-study-fail");
    if (bStFail) bStFail.onclick = () => handleStudyOutcome("fail", selectedLearnId, prof, alqApi, hub);

    const miscInp = leftEl.querySelector("#alq-misc-d100");
    if (miscInp) {
      miscInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        miscLookupD100 = e.target.value;
        hub.render(prof);
        const re = global.document.querySelector("#alq-misc-d100");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const q = hubData.norm(searchQuery);
    const filteredKnown = knownPotions.filter((it) => {
      if (groupFilter !== "all" && it.group !== groupFilter) return false;
      if (rarityFilter !== "all" && it.rarity !== rarityFilter) return false;
      if (q && !hubData.norm(`${it.name} ${it.itemType} ${it.effect} ${it.rarity}`).includes(q)) return false;
      if (onlyBrewable && !alqApi.canCraftPotion(it.id, prof, { useBrownWildcard }).ok) return false;
      return true;
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="alq-search-inp" name="alquimiaSearch" placeholder="Filtrar elixires, resistências e óleos..." value="${hub.esc(searchQuery)}">
        <select id="alq-group-sel" name="alquimiaGroup">
          <option value="all">Todos Grupos</option>
          ${groupsPresent.map((gk) => {
            const gm = (pocApi.GROUPS && pocApi.GROUPS[gk]) || { icon: "", label: gk };
            return `<option value="${hub.esc(gk)}" ${groupFilter === gk ? "selected" : ""}>${hub.esc(gm.label)}</option>`;
          }).join("")}
        </select>
        <select id="alq-rar-sel" name="alquimiaRarity">
          <option value="all">Raridades</option>
          ${["Comum", "Incomum", "Raro"].map((r) => `<option value="${r}" ${rarityFilter === r ? "selected" : ""}>${r}</option>`).join("")}
        </select>
        <label class="check-pill" for="alq-only-brew"><input type="checkbox" id="alq-only-brew" ${onlyBrewable ? "checked" : ""}><span>Preparáveis</span></label>
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.45rem;">
          ${filteredKnown.map((it) => {
            const chk = alqApi.canCraftPotion(it.id, prof, { useBrownWildcard });
            const canBrew = access.ok && chk.ok;
            const gm = (pocApi.GROUPS && pocApi.GROUPS[it.group]) || { icon: "" };
            const ingTxt = formatHerbs(it.ingredients);
            return `
              <div class="feature-card" style="border-left-color:${canBrew ? "var(--emerald)" : "var(--border-strong)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${hub.esc(it.name)} <small class="muted-note">(${hub.esc(it.craftTime)})</small></strong>
                  <span class="badge badge-steel">CD ${it.craftDC}</span>
                </div>
                <div class="tag-list">
                  <span class="badge ${getRarityBadgeClass(it.rarity)}">${hub.esc(it.rarity)}</span>
                  <span class="tag-chip">${hub.esc(ingTxt)}</span>
                  ${Number(it.craftCostPo) > 0 ? `<span class="badge badge-gold">Reagentes: ${hub.fmtPo(it.craftCostPo)}</span>` : ""}
                  <span class="badge badge-ink">Ref. ${hub.fmtPo(it.valuePo)}</span>
                </div>
                <p style="font-size:0.8rem; margin:0.2rem 0;">${hub.esc(it.effect)}</p>
                ${!chk.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-bottom:0.2rem;">${hub.esc(chk.reasons.join(" • "))}</div>` : ""}
                ${canBrew ? `
                  <div class="inline-controls wrap" style="justify-content:flex-end; margin-top:0.2rem;">
                    <button type="button" class="btn btn-emerald btn-sm" data-alq-ok="${hub.esc(it.id)}">Êxito</button>
                    <button type="button" class="btn btn-gold btn-sm" data-alq-crit="${hub.esc(it.id)}" title="20 Natural no dado físico: produz 2 doses">20 Nat. (×2)</button>
                    <button type="button" class="btn btn-wax btn-sm" data-alq-fail="${hub.esc(it.id)}">Fracasso</button>
                  </div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `
        <div class="feature-card" style="border-left-color:var(--arcane);">
          <p class="muted-note" style="margin:0;">Nenhuma fórmula alquímica conhecida neste filtro (<strong>Modo Zero-Spoiler</strong>). Registre suas escolhas livres à esquerda, estude novas fórmulas ou escaneie um Pergaminho QR do Mestre.</p>
        </div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#alq-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#alq-group-sel").onchange = (e) => { groupFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#alq-rar-sel").onchange = (e) => { rarityFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#alq-only-brew").onchange = (e) => { onlyBrewable = e.target.checked; hub.render(prof); };

    rightEl.querySelectorAll("[data-alq-ok]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("success", btn.dataset.alqOk, prof, hubData, alqApi, hub); });
    rightEl.querySelectorAll("[data-alq-crit]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("crit", btn.dataset.alqCrit, prof, hubData, alqApi, hub); });
    rightEl.querySelectorAll("[data-alq-fail]").forEach((btn) => { btn.onclick = () => handleBrewOutcome("fail", btn.dataset.alqFail, prof, hubData, alqApi, hub); });
  }

  hubUi.registerRenderer("alquimia", renderAlquimiaUI);
})(window);
