/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.8: BANCADA 1 — FORJA DO JOGADOR
   Arquivo: js/ui/bancadas/forja-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/forja-jogador.js (LIVRO_ALMA_FORJA_JOGADOR)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
     - js/ui/inventario.js (LIVRO_ALMA_INVENTARIO)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e o vínculo com o antigo Relógio
     - Substituída a rolagem digital pelo padrão presencial "Êxito /
       ★ 20 Nat. (Obra-Prima) / Fracasso" após rolar o dado físico na mesa
     - Bloqueio de reparo de campanha para itens em mochila largada no chão
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let selectedWeaponId = "adaga";
  let selectedMatId = "ferro";
  let weaponSearch = "";

  function resolveItemKind(w) {
    if (!w) return "weapon";
    if (w.itemKind) return w.itemKind;
    if (w.group === "Armaduras") return "armor";
    if (w.group === "Escudos") return "shield";
    if (w.group === "Focos") return "focus";
    return "weapon";
  }

  function executeManualForgeOutcome(outcome, weaponId, matId, prof, forjaApi, hub) {
    const armApi = global.GRIMORIO_ARMAS;
    const matApi = global.GRIMORIO_MATERIAIS;
    const st = global.LIVRO_ALMA_STORE;

    const preview = forjaApi.canPlayerForgeItem(weaponId, matId, prof);
    if (!preview || !preview.ok) {
      hub.playSfx("jam");
      hub.toast(`${hub.esc((preview && preview.reasons && preview.reasons.join(" • ")) || "Requisitos não atendidos para forjar.")}`);
      return;
    }

    const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const w = preview.weapon || allWeapons.find((x) => x && x.id === weaponId);
    const m = preview.mat || (matApi && typeof matApi.getById === "function" ? matApi.getById(matId) : null) || { id: matId, name: matId, tier: "C", costMult: 1, weightMult: 1 };
    if (!w) {
      hub.playSfx("jam");
      hub.toast("Equipamento base não encontrado.");
      return;
    }

    const costPo = Math.max(0, Number(preview.rawMaterialCostPo) || 0);
    if (costPo > 0) {
      const paid = hub.spendGold(costPo, prof, "bancada:forja", `Matéria-Prima Forja: ${w.name} (${m.name})`);
      if (!paid || !paid.ok) {
        hub.playSfx("jam");
        hub.toast(`${hub.esc((paid && paid.reason) || "Moedas insuficientes para a matéria-prima.")}`);
        return;
      }
    }

    if (outcome === "fail") {
      const msg = `<strong>Fracasso na Forja:</strong> ${hub.esc(w.name)} (${hub.esc(m.name)}) não pôde ser concluído; matéria-prima perdida (${hub.fmtPo(costPo)}).`;
      hub.playSfx("craft_fail");
      hub.appendLog(msg, "log-warn");
      hub.toast(msg);
      hub.refreshAll(prof);
      return;
    }

    const isMasterwork = outcome === "crit";
    const kind = resolveItemKind(w);
    const weightKg = Math.max(0.1, Math.round((Number(w.weightKg) || 1) * (Number(m.weightMult) || 1) * 100) / 100);
    const fullVal = Math.max(1, Math.round((Number(w.costPo || w.pricePo) || 5) * (Number(m.costMult) || 1)));
    const forgedName = `${w.name} de ${m.name}${isMasterwork ? " ★" : ""}`;

    const added = hub.addItem({
      name: forgedName,
      category: kind,
      weaponId: kind === "weapon" ? w.id : null,
      armorId: kind === "armor" ? w.id : null,
      shieldId: kind === "shield" ? w.id : null,
      focusId: kind === "focus" ? w.id : null,
      armorCategory: w.armorCategory || "",
      baseAC: w.baseAC || null,
      acBonus: w.acBonus || null,
      materials: [m.id],
      materialId: m.id,
      isMasterwork,
      qty: 1,
      weightKg,
      valuePo: fullVal,
      nonStackable: true,
      desc: `Forjado pelo personagem em ${m.name} (Tier ${m.tier})${isMasterwork ? " — ★ Obra-Prima (+1 bônus)!" : "."}`
    }, prof);

    if (!added) {
      // Estorna caso o recipiente esteja cheio
      if (costPo > 0 && st && typeof st.addMoney === "function") {
        st.addMoney(costPo, "po", { profile: prof, reason: "bancada:forja-refund" });
      }
      return;
    }

    const msg = isMasterwork
      ? `★ <strong>20 Natural — Obra-Prima!</strong> Forjou <strong>${hub.esc(forgedName)}</strong> (${hub.fmtPo(costPo)}).`
      : `<strong>Forja concluída:</strong> <strong>${hub.esc(forgedName)}</strong> adicionado ao Inventário (${hub.fmtPo(costPo)}).`;
    hub.playSfx(isMasterwork ? "crit" : "craft_success");
    hub.appendLog(msg, "log-hit");
    hub.toast(msg);
    hub.refreshAll(prof);
  }

  function renderForjaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const forjaApi = global.LIVRO_ALMA_FORJA_JOGADOR;
    const armApi = global.GRIMORIO_ARMAS;
    const matApi = global.GRIMORIO_MATERIAIS;
    const invApi = global.LIVRO_ALMA_INVENTARIO;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "Reparo de Campanha & Integridade";
    if (!forjaApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/forja-jogador.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const qW = hub.norm(weaponSearch);
    const filteredWeapons = allWeapons.filter((w) => !qW || hub.norm(`${w.name} ${w.group || ""}`).includes(qW));
    const weaponsToShow = filteredWeapons.length ? filteredWeapons : allWeapons;

    const availMats = forjaApi.getAvailableMaterialsForPlayer(prof);
    const fallbackDC = (matApi && Array.isArray(matApi.LIST))
      ? matApi.LIST.filter((m) => m && (m.tier === "D" || m.tier === "C"))
      : [{ id: "ferro", name: "Ferro", tier: "C", family: "Metal" }];
    const matsToShow = availMats.length ? availMats : fallbackDC;

    if (!weaponsToShow.some((w) => w.id === selectedWeaponId) && weaponsToShow[0]) selectedWeaponId = weaponsToShow[0].id;
    if (!matsToShow.some((m) => m.id === selectedMatId) && matsToShow[0]) selectedMatId = matsToShow[0].id;

    const preview = forjaApi.canPlayerForgeItem(selectedWeaponId, selectedMatId, prof);
    const dcInfo = (preview && preview.dcInfo) || forjaApi.getForgeDC(selectedMatId, prof);
    const curGold = invApi && typeof invApi.getTotalGoldPo === "function" ? invApi.getTotalGoldPo(prof) : null;
    const rawCostPo = Math.max(0, Number(preview && preview.rawMaterialCostPo) || 0);
    const canAffordForge = curGold == null || curGold + 0.0001 >= rawCostPo;
    const canExecute = Boolean(preview && preview.ok && canAffordForge);
    const missingReasons = [
      ...((preview && Array.isArray(preview.reasons)) ? preview.reasons : []),
      ...(!canAffordForge ? [`Saldo insuficiente para matéria-prima (precisa de ${hub.fmtPo(rawCostPo)}).`] : [])
    ];

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.15rem;">
          <strong>Forja Pessoal (Materiais Tier D e C)</strong>
          ${curGold != null ? `<span class="badge badge-gold">Saldo: ${hub.fmtPo(curGold)}</span>` : ""}
        </div>
        <p style="font-size:0.79rem; margin:0;">
          Forje equipamentos em materiais básicos (Tiers D–C) e faça reparos de campanha. Ligas avançadas (Tiers B–SA), modificações estruturais e encantamentos exigem encomenda com artesãos na mesa (orçados pelo Mestre).
        </p>
      </div>

      <div class="shelf-controls-row" style="margin-bottom:0.45rem;">
        <input type="text" id="bf-weapon-search" name="bancadaForjaWeaponSearch" placeholder="Filtrar equipamento base..." value="${hub.esc(weaponSearch)}">
      </div>

      <div class="field-pair">
        <label for="bf-weapon-sel">Equipamento Base
          <select id="bf-weapon-sel" name="bancadaForjaWeapon">
            ${weaponsToShow.map((w) => `<option value="${hub.esc(w.id)}" ${w.id === selectedWeaponId ? "selected" : ""}>[${hub.esc(w.group)}] ${hub.esc(w.name)} (${hub.fmtPo(w.costPo || w.pricePo || 5)})</option>`).join("")}
          </select>
        </label>
        <label for="bf-mat-sel">Material (Tiers D e C)
          <select id="bf-mat-sel" name="bancadaForjaMaterial">
            ${matsToShow.map((m) => `<option value="${hub.esc(m.id)}" ${m.id === selectedMatId ? "selected" : ""}>[Tier ${m.tier}] ${hub.esc(m.name)} (${hub.esc(m.family)})</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="tag-list" style="margin:0.5rem 0;">
        <span class="badge badge-gold">Matéria-Prima: ${hub.fmtPo(rawCostPo)}</span>
        <span class="badge badge-steel">${hub.esc(dcInfo.summary)}</span>
        <span class="badge badge-ink">${(preview && preview.craftHours) || 8}h de trabalho</span>
      </div>

      ${canExecute ? `
      <div class="parchment-box" style="padding:0.5rem 0.6rem; border-color:var(--steel);">
        <div class="muted-note" style="font-size:0.76rem; margin-bottom:0.4rem;">
          Role o teste de ferramenta fisicamente na mesa contra a <strong>${hub.esc(dcInfo.summary)}</strong> e registre o resultado:
        </div>
        <div class="inline-controls wrap" style="gap:0.38rem;">
          <button type="button" id="btn-bf-forge-ok" class="btn btn-emerald btn-sm" style="flex:1;">Êxito (${hub.fmtPo(rawCostPo)})</button>
          <button type="button" id="btn-bf-forge-crit" class="btn btn-gold btn-sm" title="20 Natural no dado físico: forja como Obra-Prima (★)">★ 20 Nat.</button>
          <button type="button" id="btn-bf-forge-fail" class="btn btn-wax btn-sm" style="flex:1;">Fracasso</button>
        </div>
      </div>` : `<div class="lock-notice" style="margin-bottom:0.45rem;">${hub.esc(missingReasons.join(" • ") || "Requisitos ou materiais insuficientes no inventário.")}</div>`}`;

    hub.bindSearchKeepFocus(leftEl, "#bf-weapon-search", (v) => { weaponSearch = v; }, prof);
    leftEl.querySelector("#bf-weapon-sel").onchange = (e) => { selectedWeaponId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#bf-mat-sel").onchange = (e) => { selectedMatId = e.target.value; hub.render(prof); };

    const btnOk = leftEl.querySelector("#btn-bf-forge-ok");
    if (btnOk) btnOk.onclick = () => executeManualForgeOutcome("success", selectedWeaponId, selectedMatId, prof, forjaApi, hub);
    const btnCrit = leftEl.querySelector("#btn-bf-forge-crit");
    if (btnCrit) btnCrit.onclick = () => executeManualForgeOutcome("crit", selectedWeaponId, selectedMatId, prof, forjaApi, hub);
    const btnFail = leftEl.querySelector("#btn-bf-forge-fail");
    if (btnFail) btnFail.onclick = () => executeManualForgeOutcome("fail", selectedWeaponId, selectedMatId, prof, forjaApi, hub);

    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const damaged = items.filter((it) => {
      if (!it) return false;
      const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
      return Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0) < 0;
    });
    const canAffordRepair = curGold == null || curGold + 0.0001 >= 2;

    rightEl.innerHTML = `
      <p class="muted-note" style="margin-bottom:0.5rem;">Remove <strong>−1 de Desgaste</strong> de um equipamento acessível por <strong>${hub.fmtPo(2)}</strong>.</p>
      ${damaged.length ? damaged.map((it) => {
        const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
        const pen = Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0);
        const isDropped = Boolean(invApi && typeof invApi.isItemInDroppedPack === "function" && invApi.isItemInDroppedPack(prof, it));
        const canRepair = Boolean(access.ok && !isDropped && canAffordRepair);
        return `
          <div class="vault-item" style="${isDropped ? "opacity:0.65;" : ""}">
            <div>
              <strong>${hub.esc(it.name)}</strong>
              <div class="muted-note">Desgaste: <strong style="color:var(--wax);">${pen}</strong>${isDropped ? " • Inacessível (mochila largada)" : (!canAffordRepair ? ` • Requer ${hub.fmtPo(2)}` : "")}</div>
            </div>
            ${canRepair ? `<button type="button" class="btn btn-emerald btn-sm" data-bf-repair="${hub.esc(it.id)}">+1 (${hub.fmtPo(2)})</button>` : ""}
          </div>`;
      }).join("") : `<div class="feature-card" style="border-left-color:var(--emerald);"><strong>Todos os equipamentos intactos</strong></div>`}`;

    rightEl.querySelectorAll("[data-bf-repair]").forEach((btn) => {
      btn.onclick = () => {
        const itemId = btn.dataset.bfRepair;
        if (invApi && typeof invApi.isItemInDroppedPack === "function" && invApi.isItemInDroppedPack(prof, itemId)) {
          hub.playSfx("jam");
          hub.toast("Este equipamento está numa mochila largada no chão. Recolha a mochila antes de reparar.");
          return;
        }
        const res = forjaApi.executeFieldRepair(itemId, prof);
        if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; }
        if (st && typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "forja:repair");
        hub.playSfx("anvil");
        hub.appendLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("forja", renderForjaUI);
})(window);
