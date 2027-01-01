/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.11: BANCADA 8 — ARTÍFICE
   Arquivo: js/ui/bancadas/artifice-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/artifice.js (LIVRO_ALMA_ARTIFICE)
     - js/core/store.js (LIVRO_ALMA_STORE)
   Mudanças v7.2:
     - Removida a árvore SVG individual e a rolagem digital de 1d6
     - Elixir Experimental convertido para seleção presencial (1–6) do
       resultado tirado no d6 físico ou escolhido por Espaço de Magia
     - Mantidos os 55 Planos de Replicação (c/ Mochila de Carga 450 kg) e
       todos os 31 Itens de Funileiro Mágico
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let selectedLearnPlanId = "";
  let selectedTinkerItem = "Tocha";
  let selectedElixirD6 = 1;
  let planSearch = "";

  function getArtApi() {
    return global.LIVRO_ALMA_ARTIFICE || global.LIVRO_ALMA_ARTIFICE_XAMA || null;
  }

  function syncBagOfHoldingContainer(prof, planObj, activated) {
    if (!prof || !planObj || !planObj.capacityKg || Number(planObj.capacityKg) < 200) return;
    if (!prof.inventory) prof.inventory = { containers: [], items: [] };
    if (!Array.isArray(prof.inventory.containers)) prof.inventory.containers = [];

    const contId = "cont_artifice_boh";
    const exists = prof.inventory.containers.some((c) => c && (c.id === contId || c.extradimensional));
    if (activated && !exists) {
      prof.inventory.containers.push({
        id: contId,
        name: `${planObj.name} (${planObj.capacityKg} kg)`,
        icon: "",
        capacityKg: Number(planObj.capacityKg) || 450,
        weightKg: 7.5,
        ownWeightKg: 7.5,
        weightless: true,
        extradimensional: true,
        carried: true
      });
    } else if (!activated) {
      const idx = prof.inventory.containers.findIndex((c) => c && c.id === contId);
      if (idx >= 0) {
        prof.inventory.containers.splice(idx, 1);
        const inv = global.LIVRO_ALMA_INVENTARIO;
        const fallbackCid = (inv && typeof inv.resolveDefaultAccessibleContainerId === "function")
          ? inv.resolveDefaultAccessibleContainerId(prof)
          : "cont_mochila";
        (prof.inventory.items || []).forEach((it) => { if (it && it.containerId === contId) it.containerId = fallbackCid; });
      }
    }
  }

  function createTinkerItem(itemName, prof, st, hub) {
    if (!itemName) return;
    const added = hub.addItem({
      name: `${itemName} (Funileiro)`,
      category: "quest",
      qty: 1,
      weightKg: 0.25,
      valuePo: 0,
      desc: "Funileiro Mágico (dura até o próximo Descanso Longo)."
    }, prof);
    if (!added) return;
    if (st) st.save("bancada:artifice-tinker");
    hub.playSfx("anvil");
    hub.appendLog(`Funileiro criou <strong>${hub.esc(itemName)}</strong>.`, "log-hit");
    hub.toast(`<strong>${hub.esc(itemName)}</strong> criado!`);
    hub.refreshAll(prof);
  }

  function createSelectedElixir(d6Val, prof, artApi, st, hub) {
    const list = (artApi && Array.isArray(artApi.ALCHEMIST_ELIXIRS)) ? artApi.ALCHEMIST_ELIXIRS : [];
    const elx = list.find((e) => Number(e.d6) === Number(d6Val)) || list[0];
    if (!elx) return;

    const added = hub.addItem({
      name: `Elixir Experimental: ${elx.name}`,
      category: "consumable",
      subType: "potion",
      isConsumable: true,
      qty: 1,
      weightKg: 0.1,
      valuePo: 0,
      containerId: "cont_cinto",
      desc: `[d6=${elx.d6}] ${elx.effect}`
    }, prof);
    if (!added) return;

    if (st) st.save("bancada:artifice-elixir");
    hub.playSfx("craft_success");
    const msg = `Elixir Experimental (#${elx.d6}): <strong>${hub.esc(elx.name)}</strong> adicionado ao Cinto — ${hub.esc(elx.effect)}`;
    hub.appendLog(msg, "log-hit");
    hub.toast(msg, 4500);
    hub.refreshAll(prof);
  }

  function renderArtificeUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const artApi = getArtApi();
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "Planos de Replicação Conhecidos";
    if (!hubData || !artApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor do Artífice não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    hubData.ensureKnownRecipes("artifice", prof);
    const lim = artApi.getArtificerPlansLimit(prof);
    const knownIds = new Set(hubData.getKnownRecipes("artifice", prof));
    const eligible = artApi.getEligibleArtificerPlans(prof);
    const knownPlans = artApi.ARTIFICER_PLANS.filter((p) => knownIds.has(p.id));
    const unknownPlans = eligible.filter((p) => !knownIds.has(p.id));
    const elixirs = Array.isArray(artApi.ALCHEMIST_ELIXIRS) ? artApi.ALCHEMIST_ELIXIRS : [];

    if (!Array.isArray(prof.character.replicatedPlanIds)) prof.character.replicatedPlanIds = [];
    const activeIds = prof.character.replicatedPlanIds;
    if (unknownPlans.length && !unknownPlans.some((p) => p.id === selectedLearnPlanId)) selectedLearnPlanId = unknownPlans[0].id;

    const hasAlqKit = Boolean(hubData && typeof hubData.hasPhysicalToolInInventory === "function" && hubData.hasPhysicalToolInInventory(prof, "suprimentos_alquimista"));
    const canLearnMorePlans = Boolean(hub.isGm() || knownPlans.length < lim.knownMax);
    const canCreateElixir = Boolean(access.ok && (hasAlqKit || hub.isGm()));

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">Replicar Item Mágico</span>
        <div class="tag-list">
          <span class="badge badge-steel">Conhecidos: ${knownPlans.length}/${lim.knownMax}</span>
          <span class="badge badge-emerald">Ativos: ${activeIds.length}/${lim.activeMax}</span>
        </div>
      </div>

      ${unknownPlans.length ? `
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.55rem;">
          <div class="mini-label" style="margin-bottom:0.2rem;">Aprender Novo Plano</div>
          <select id="art-plan-learn" name="artificePlanLearn" style="width:100%;">
            ${unknownPlans.map((p) => `<option value="${hub.esc(p.id)}" ${p.id === selectedLearnPlanId ? "selected" : ""}>[Nv.${p.minLvl}] ${hub.esc(p.name)}</option>`).join("")}
          </select>
          <div style="margin-top:0.35rem;">
            ${canLearnMorePlans
              ? `<button type="button" id="btn-art-learn-plan" class="btn btn-gold btn-sm">+ Aprender Plano</button>`
              : `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Limite de ${lim.knownMax} plano(s) conhecido(s) atingido.</span>`}
          </div>
        </div>` : ""}

      <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.2rem;"><strong>Funileiro Mágico</strong><span class="badge badge-ink">Desc. Longo</span></div>
        <div class="inline-controls wrap">
          <select id="art-tinker-sel" name="artificeTinkerItem" style="flex:1;">
            ${artApi.ARTIFICER_TINKER_ITEMS.map((it) => `<option value="${hub.esc(it)}" ${it === selectedTinkerItem ? "selected" : ""}>${hub.esc(it)}</option>`).join("")}
          </select>
          ${access.ok
            ? `<button type="button" id="btn-art-tinker" class="btn btn-emerald btn-sm">Criar</button>`
            : `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Requer Ferramentas de Funileiro acessíveis no inventário.</span>`}
        </div>
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane);">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <strong>Elixir Experimental (Alquimista • d6 físico)</strong>
        </div>
        <p class="muted-note" style="font-size:0.74rem; margin:0 0 0.35rem;">
          Role 1d6 na mesa (ou escolha livremente ao gastar 1 Espaço de Magia) e crie o frasco no Cinto:
        </p>
        <div class="inline-controls wrap" style="margin-bottom:0.4rem;">
          <select id="art-elixir-sel" name="artificeElixirPick" style="flex:1;">
            ${elixirs.map((e) => `<option value="${e.d6}" ${Number(e.d6) === Number(selectedElixirD6) ? "selected" : ""}>${e.d6}. ${hub.esc(e.name)}</option>`).join("")}
          </select>
          ${canCreateElixir
            ? `<button type="button" id="btn-art-elixir-create" class="btn btn-arcane btn-sm">+ Criar Elixir</button>`
            : `<span class="muted-note" style="font-size:0.74rem; color:var(--wax);">Requer Suprimentos de Alquimista acessíveis no inventário.</span>`}
        </div>
        <div style="font-size:0.75rem;">
          ${elixirs.map((e) => `<div><strong>${e.d6}. ${hub.esc(e.name)}:</strong> ${hub.esc(e.effect)}</div>`).join("")}
        </div>
      </div>`;

    const selP = leftEl.querySelector("#art-plan-learn");
    if (selP) selP.onchange = (e) => { selectedLearnPlanId = e.target.value; };
    const btnLp = leftEl.querySelector("#btn-art-learn-plan");
    if (btnLp) btnLp.onclick = () => {
      const res = hubData.learnRecipe("artifice", selectedLearnPlanId, "Plano do Artífice", prof);
      if (!res.ok) { hub.playSfx("jam"); hub.toast(`${hub.esc(res.reason)}`); return; }
      hub.playSfx("unlock"); hub.appendLog(`Aprendeu Plano: <strong>${hub.esc(res.recipe.name)}</strong>.`, "log-hit"); hub.refreshAll(prof);
    };
    leftEl.querySelector("#art-tinker-sel").onchange = (e) => { selectedTinkerItem = e.target.value; };
    const btnTinker = leftEl.querySelector("#btn-art-tinker");
    if (btnTinker) btnTinker.onclick = () => createTinkerItem(selectedTinkerItem, prof, st, hub);
    leftEl.querySelector("#art-elixir-sel").onchange = (e) => { selectedElixirD6 = parseInt(e.target.value, 10) || 1; };
    const btnElixir = leftEl.querySelector("#btn-art-elixir-create");
    if (btnElixir) btnElixir.onclick = () => createSelectedElixir(selectedElixirD6, prof, artApi, st, hub);

    const q = hubData.norm(planSearch);
    const filteredKnown = knownPlans.filter((p) => !q || hubData.norm(p.name).includes(q));

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="art-plan-search" name="artificePlanSearch" placeholder="Filtrar planos conhecidos..." value="${hub.esc(planSearch)}">
      </div>
      ${filteredKnown.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem;">
          ${filteredKnown.map((p) => {
            const isOn = activeIds.includes(p.id);
            const canTogglePlan = Boolean(access.ok && (isOn || hub.isGm() || activeIds.length < lim.activeMax));
            return `
              <div class="feature-card" style="border-left-color:${isOn ? "var(--emerald)" : "var(--steel)"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${hub.esc(p.name)} <small class="muted-note">(Nv.${p.minLvl}+${p.attune ? " • Sinton." : ""})</small></strong>
                  <div class="inline-controls">
                    ${canTogglePlan
                      ? `<button type="button" class="btn btn-sm ${isOn ? "btn-emerald" : "btn-gold"}" data-art-toggle="${hub.esc(p.id)}">${isOn ? "✓ Ativo" : "Replicar"}</button>`
                      : (!isOn && access.ok ? `<span class="badge badge-ink">Limite ativo</span>` : "")}
                    <button type="button" class="btn btn-ink btn-sm" data-art-forget="${hub.esc(p.id)}">✕</button>
                  </div>
                </div>
                ${p.capacityKg ? `<div class="muted-note" style="font-size:0.74rem;">Sincroniza recipiente extradimensional de ${p.capacityKg} kg no Inventário.</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhum Plano conhecido encontrado neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#art-plan-search", (v) => { planSearch = v; }, prof);
    rightEl.querySelectorAll("[data-art-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.artToggle;
        const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
        if (activeIds.includes(pid)) {
          prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
          syncBagOfHoldingContainer(prof, pl, false);
          hub.playSfx("click");
        } else {
          if (!hub.isGm() && activeIds.length >= lim.activeMax) { hub.playSfx("jam"); hub.toast(`Limite de ${lim.activeMax} Plano(s) ativo(s).`); return; }
          prof.character.replicatedPlanIds.push(pid);
          syncBagOfHoldingContainer(prof, pl, true);
          hub.playSfx("unlock");
          hub.appendLog(`Replicou <strong>${hub.esc(pl ? pl.name : pid)}</strong>.`, "log-hit");
        }
        if (st) { st.save("bancada:artifice-plan-toggle"); if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "bancada:artifice-plan-toggle"); }
        hub.refreshAll(prof);
      };
    });
    rightEl.querySelectorAll("[data-art-forget]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.artForget;
        const pl = artApi.PLANS_BY_ID && artApi.PLANS_BY_ID[pid];
        hubData.forgetRecipe("artifice", pid, prof);
        prof.character.replicatedPlanIds = activeIds.filter((x) => x !== pid);
        syncBagOfHoldingContainer(prof, pl, false);
        if (st) st.save("bancada:artifice-plan-forget");
        hub.playSfx("click"); hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("artifice", renderArtificeUI);
})(window);
