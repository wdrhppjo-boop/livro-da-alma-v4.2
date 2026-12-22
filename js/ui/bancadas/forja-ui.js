/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 102: UI BANCADA 1 — FORJA DO JOGADOR
   Arquivo: js/ui/bancadas/forja-ui.js
   Dependências:
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/forja-jogador.js (LIVRO_ALMA_FORJA_JOGADOR)
     - data/armas/registro.js (GRIMORIO_ARMAS)
     - data/oficina/materiais.js (GRIMORIO_MATERIAIS)
   Regras aplicadas:
     - Forja própria do jogador restrita exclusivamente a Tiers D e C
     - Proibição absoluta de Modificações Estruturais (atalho p/ Oficina NPC)
     - Teste de Êxito CSPRNG obrigatório (Artífice reduz a CD pelo próprio BP)
     - Reparo de Campanha (+1 durabilidade por 2 po)
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") {
    console.error("LIVRO_ALMA_BANCADAS_UI não encontrado. Carregue hub-bancadas.js antes de forja-ui.js.");
    return;
  }

  let selectedWeaponId = "adaga";
  let selectedMatId = "ferro";
  let advanceTime = true;

  function renderForjaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const forjaApi = global.LIVRO_ALMA_FORJA_JOGADOR;
    const armApi = global.GRIMORIO_ARMAS;
    const matApi = global.GRIMORIO_MATERIAIS;
    const st = global.LIVRO_ALMA_STORE;

    if (rightTitleEl) rightTitleEl.textContent = "🔧 Reparo de Campanha & Integridade";
    if (!forjaApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor <code>data/bancadas/forja-jogador.js</code> não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    const allWeapons = (armApi && typeof armApi.getAll === "function") ? armApi.getAll() : [];
    const availMats = forjaApi.getAvailableMaterialsForPlayer(prof);
    const fallbackDC = (matApi && Array.isArray(matApi.LIST))
      ? matApi.LIST.filter((m) => m && (m.tier === "D" || m.tier === "C"))
      : [{ id: "ferro", name: "Ferro", tier: "C", family: "Metal" }];
    const matsToShow = availMats.length ? availMats : fallbackDC;

    if (!allWeapons.some((w) => w.id === selectedWeaponId) && allWeapons[0]) selectedWeaponId = allWeapons[0].id;
    if (!matsToShow.some((m) => m.id === selectedMatId) && matsToShow[0]) selectedMatId = matsToShow[0].id;

    const preview = forjaApi.canPlayerForgeItem(selectedWeaponId, selectedMatId, prof);
    const canExecute = preview.ok;
    const dcInfo = preview.dcInfo || forjaApi.getForgeDC(selectedMatId, prof);

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}

      <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.55rem;">
        <strong>🚫 Modificações Estruturais são Exclusivas da Oficina NPC</strong>
        <p style="font-size:0.8rem;">
          Na Bancada do Jogador você forja equipamentos em materiais <strong>Tier D e C</strong> (teste obrigatório de êxito; Artífice reduz a CD pelo BP) e faz reparos de campanha.
          Ligas <strong>Tier B–SS</strong>, as <strong>25 Modificações</strong> e <strong>Encantamentos</strong> exigem um Artesão NPC.
        </p>
        <div style="margin-top:0.3rem;">
          <button type="button" class="btn btn-gold btn-sm" data-bench-nav="oficina">🔨 Ir para Oficina de Artesãos NPC</button>
        </div>
      </div>

      <div class="field-pair">
        <label for="bf-weapon-sel">Equipamento Base (${allWeapons.length} opções)
          <select id="bf-weapon-sel" name="bancadaForjaWeapon">
            ${allWeapons.map((w) => `<option value="${hub.esc(w.id)}" ${w.id === selectedWeaponId ? "selected" : ""}>[${hub.esc(w.group)}] ${hub.esc(w.name)} (${hub.fmtPo(w.costPo || w.pricePo || 5)})</option>`).join("")}
          </select>
        </label>
        <label for="bf-mat-sel">Material (Tiers D e C)
          <select id="bf-mat-sel" name="bancadaForjaMaterial">
            ${matsToShow.map((m) => `<option value="${hub.esc(m.id)}" ${m.id === selectedMatId ? "selected" : ""}>[Tier ${m.tier}] ${hub.esc(m.name)} (${hub.esc(m.family)})</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="tag-list" style="margin:0.5rem 0;">
        <span class="badge badge-gold">💰 Matéria-Prima (50%): ${hub.fmtPo(preview.rawMaterialCostPo || 0)}</span>
        <span class="badge badge-steel">🎯 ${hub.esc(dcInfo.summary)}</span>
        <span class="badge badge-ink">⏳ ${preview.craftHours || 8}h</span>
        ${preview.requiredTool ? `<span class="badge badge-ink">🛠️ ${hub.esc(preview.requiredTool.label)}</span>` : ""}
      </div>

      ${!canExecute && preview.reasons && preview.reasons.length ? `
        <div class="lock-notice" style="margin-bottom:0.45rem;">${hub.esc(preview.reasons.join(" • "))}</div>` : ""}

      <label class="check-pill" for="bf-adv-time" style="margin-bottom:0.5rem;">
        <input type="checkbox" id="bf-adv-time" name="bancadaForjaAdvanceTime" ${advanceTime ? "checked" : ""}>
        <span>⏳ Avançar automaticamente ${preview.craftHours || 8}h no Relógio ao forjar</span>
      </label>

      <button type="button" id="btn-bf-forge-exec" class="btn btn-wax full-width" ${!canExecute ? "disabled" : ""}>
        ⚒️ Rolar Teste de Êxito &amp; Forjar (${hub.fmtPo(preview.rawMaterialCostPo || 0)})
      </button>
    `;

    leftEl.querySelector("#bf-weapon-sel").onchange = (e) => { selectedWeaponId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#bf-mat-sel").onchange = (e) => { selectedMatId = e.target.value; hub.render(prof); };
    leftEl.querySelector("#bf-adv-time").onchange = (e) => { advanceTime = e.target.checked; };

    leftEl.querySelector("#btn-bf-forge-exec").onclick = () => {
      const res = forjaApi.executePlayerForge(selectedWeaponId, selectedMatId, prof, { advanceTime });
      if (!res.ok) {
        hub.playSfx("jam");
        hub.toast(`⚠️ ${hub.esc(res.reason)}`);
        return;
      }
      hub.playSfx(res.isCrit ? "crit" : (res.success ? "anvil" : "jam"));
      hub.appendLog(hub.esc(res.summary), res.success ? "log-hit" : "log-warn");
      hub.toast(hub.esc(res.summary));
      hub.refreshAll(prof);
    };

    // Painel Direito: Reparo de Campanha (itens com durabilidade < 0)
    const items = (prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const damaged = items.filter((it) => {
      if (!it) return false;
      const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
      const pen = Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0);
      return pen < 0;
    });

    rightEl.innerHTML = `
      <p class="muted-note" style="margin-bottom:0.5rem;">Remove <strong>−1 de Desgaste</strong> de equipamentos danificados em campo por <strong>2 po</strong> (requer ferramenta artesanal).</p>
      ${damaged.length ? damaged.map((it) => {
        const rec = st && typeof st.getRelicRecord === "function" ? st.getRelicRecord(it.id, prof) : null;
        const pen = Number((rec && rec.durabilityPenalty) || it.durabilityPenalty || 0);
        return `
          <div class="vault-item">
            <div>
              <strong>${hub.esc(it.name)}</strong>
              <div class="muted-note">Desgaste atual: <strong style="color:var(--wax);">${pen}</strong> ${pen <= -5 ? "(QUEBRADO)" : ""}</div>
            </div>
            <button type="button" class="btn btn-emerald btn-sm" data-bf-repair="${hub.esc(it.id)}" ${!access.ok ? "disabled" : ""}>🔧 +1 Durab. (2 po)</button>
          </div>`;
      }).join("") : `
        <div class="feature-card" style="border-left-color:var(--emerald);">
          <strong>✅ Todos os equipamentos intactos</strong>
          <p class="muted-note">Nenhuma arma, armadura, escudo ou foco no Inventário apresenta desgaste de durabilidade (0).</p>
        </div>`}
    `;

    rightEl.querySelectorAll("[data-bf-repair]").forEach((btn) => {
      btn.onclick = () => {
        const res = forjaApi.executeFieldRepair(btn.dataset.bfRepair, prof);
        if (!res.ok) {
          hub.playSfx("jam");
          hub.toast(`⚠️ ${hub.esc(res.reason)}`);
          return;
        }
        hub.playSfx("anvil");
        hub.appendLog(hub.esc(res.summary), "log-hit");
        hub.toast(hub.esc(res.summary));
        hub.refreshAll(prof);
      };
    });
  }

  hubUi.registerRenderer("forja", renderForjaUI);
})(window);
