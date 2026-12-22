/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 96: FICHA — COMPANHEIROS & FORMAS
   Arquivo: js/ui/personagem-companheiros.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Correções consolidadas:
     - B0.1: Todos os campos possuem `id` e `name` exclusivos
     - B0.2: Apenas ícones compatíveis com Windows 10
     - B5.4: Jogador visualiza 100% da ficha completa dos próprios companheiros
       (CA, PV interativo, Deslocamento, 6 Atributos, Salvaguardas, Perícias,
       Resistências, Imunidades, Sentidos, Traços, Ações com rolador CSPRNG,
       Ações Bônus e Reações) mantendo o catálogo geral em Zero-Spoiler
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  const ROLE_LABELS = {
    mount_common:        "🐎 Montaria",
    familiar:            "🦉 Familiar",
    pact_chain_familiar: "😈 Pacto da Corrente",
    wild_shape:          "🐺 Forma Selvagem",
    ranger_companion:    "🐾 Besta Primal",
    steed_spell:         "✨ Corcel Sobrenatural",
    artificer_construct: "⚙️ Constructo Artífice",
    summon_spell:        "🔮 Invocação",
    title_gold_dragon:   "🐉 Aliado de Título",
    title_warrior:       "⚔️ Aliado de Título",
    title_giant:         "🗿 Aliado de Título"
  };

  const ui = {
    selectedCompId: null,
    catalogQuery: "",
    catalogTag: "all",
    showCatalog: false
  };

  const compLogs = [];

  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getShell()    { return global.LIVRO_ALMA_SHELL || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function rollDmgExpr(expr, isCrit) {
    const raw = String(expr || "1d4").trim();
    const parts = raw.split("+").map((p) => p.trim()).filter(Boolean);
    let total = 0;
    const chunks = [];
    parts.forEach((p) => {
      const m = p.match(/^(\d+)d(\d+)$/i);
      if (m) {
        const cnt = parseInt(m[1], 10) * (isCrit ? 2 : 1);
        const sides = parseInt(m[2], 10);
        let sub = 0;
        for (let i = 0; i < cnt; i++) sub += rollDie(sides);
        total += sub;
        chunks.push(`${cnt}d${sides}=${sub}`);
      } else {
        const n = parseInt(p, 10);
        if (Number.isFinite(n)) {
          total += n;
          chunks.push(String(n));
        }
      }
    });
    return { total: Math.max(1, total), text: chunks.join(" + ") };
  }

  function ensureCompanions(prof) {
    if (!Array.isArray(prof.companions)) prof.companions = [];
    return prof.companions;
  }

  function render(prof, container) {
    const st = getStore();
    const monApi = getMonsters();
    if (!prof || !container || !st) return;

    const list = ensureCompanions(prof);
    if (list.length && (!ui.selectedCompId || !list.some((c) => c.id === ui.selectedCompId))) {
      ui.selectedCompId = list[0].id;
    }
    const active = list.find((c) => c.id === ui.selectedCompId) || null;

    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const customCreatures = (camp && Array.isArray(camp.customCreatures)) ? camp.customCreatures : [];
    const eligibleCatalog = monApi && typeof monApi.filterCreatures === "function"
      ? monApi.filterCreatures({ query: ui.catalogQuery, tag: ui.catalogTag }, prof, customCreatures)
      : [];

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>🐾 Companheiros, Montarias &amp; Formas Selvagens</h2>
            <p class="muted-note">Fix B5.4: você visualiza 100% da ficha tática de todos os seus próprios companheiros e formas liberadas (catálogo geral protegido por Zero-Spoiler).</p>
          </div>
          <button type="button" id="btn-comp-toggle-cat" class="btn ${ui.showCatalog ? "btn-ink" : "btn-gold"} btn-sm">
            ${ui.showCatalog ? "✕ Fechar Catálogo" : "+ Adicionar Companheiro / Forma"}
          </button>
        </div>

        ${ui.showCatalog ? `
          <div class="parchment-box" style="margin-bottom:0.65rem; border-color:var(--gold);">
            <div class="shelf-controls-row">
              <input type="text" id="comp-cat-search" name="companionCatalogSearch" placeholder="🔍 Filtrar criaturas elegíveis..." value="${esc(ui.catalogQuery)}">
              <select id="comp-cat-tag" name="companionCatalogTag" aria-label="Filtrar categoria">
                <option value="all">Todas Elegíveis (${eligibleCatalog.length})</option>
                ${Object.keys(ROLE_LABELS).map((k) => `<option value="${k}" ${ui.catalogTag === k ? "selected" : ""}>${ROLE_LABELS[k]}</option>`).join("")}
              </select>
            </div>
            <div class="service-item-list">
              ${eligibleCatalog.length ? eligibleCatalog.map((m) => `
                <div class="service-card" style="cursor:default;">
                  <div class="service-card-head">
                    <strong>${esc(m.name)}</strong>
                    <span class="badge badge-ink">ND ${esc(m.cr)}</span>
                  </div>
                  <div class="muted-note" style="font-size:0.75rem;">${esc(m.size)} • ${esc(m.type)} • CA ${m.ac} • PV ${m.hp} • ${esc(m.speed)}</div>
                  <button type="button" class="btn btn-emerald btn-sm" style="margin-top:0.25rem;" data-add-comp="${esc(m.id)}">+ Vincular à Ficha</button>
                </div>`).join("") : `<div class="muted-note">Nenhuma criatura elegível para este filtro.</div>`}
            </div>
          </div>` : ""}

        <div class="two-col-layout">
          <!-- LISTA DOS COMPANHEIROS DO JOGADOR -->
          <div>
            <div class="mini-label" style="margin-bottom:0.35rem;">Seus Companheiros Ativos (${list.length})</div>
            ${list.length ? list.map((c) => `
              <div class="vault-item" style="cursor:pointer; border-color:${active && active.id === c.id ? "var(--wax)" : "var(--border)"}; background:${active && active.id === c.id ? "var(--parchment-warm)" : "var(--parchment-card-strong)"};" data-sel-comp="${esc(c.id)}">
                <div>
                  <strong>${esc(c.name)}</strong> <span class="badge badge-ink">ND ${esc(c.cr)}</span>
                  <div class="muted-note">${esc(ROLE_LABELS[c.role] || c.type)} • ❤️ ${c.hpCurrent}/${c.hpMax} • 🛡️ CA ${c.ac}</div>
                </div>
                <button type="button" class="btn btn-ink btn-sm" data-del-comp="${esc(c.id)}" title="Remover companheiro">✕</button>
              </div>`).join("") : `
              <div class="muted-note">Você ainda não vinculou nenhuma montaria, familiar, forma selvagem ou aliado. Clique em <strong>+ Adicionar Companheiro / Forma</strong> acima!</div>`}
          </div>

          <!-- FICHA COMPLETA DO COMPANHEIRO SELECIONADO (FIX B5.4) -->
          <div>
            ${active ? renderCompanionStatBlock(active) : `
              <div class="parchment-box" style="text-align:center;">
                <p class="muted-note">Selecione um companheiro à esquerda para visualizar sua ficha completa e rolar ataques.</p>
              </div>`}
          </div>
        </div>
      </div>

      ${compLogs.length ? `
        <div class="parchment-box">
          <div class="box-header">
            <h4>🎲 Rolagens dos Companheiros</h4>
            <button type="button" id="btn-comp-clear-log" class="btn btn-ink btn-sm">Limpar</button>
          </div>
          <div class="combat-log">
            ${compLogs.map((l) => `<div class="log-entry ${l.cls}"><small class="muted-note">[${l.time}]</small> ${l.html}</div>`).join("")}
          </div>
        </div>` : ""}
    `;

    /* ==================== EVENTOS ==================== */
    const saveAndRedraw = () => {
      st.save("companions:updated");
      render(prof, container);
    };

    container.querySelector("#btn-comp-toggle-cat").onclick = () => {
      ui.showCatalog = !ui.showCatalog;
      playSfx("click");
      render(prof, container);
    };

    const qInp = container.querySelector("#comp-cat-search");
    if (qInp) qInp.oninput = (e) => { ui.catalogQuery = e.target.value; render(prof, container); };
    const tSel = container.querySelector("#comp-cat-tag");
    if (tSel) tSel.onchange = (e) => { ui.catalogTag = e.target.value; render(prof, container); };

    container.querySelectorAll("[data-add-comp]").forEach((btn) => {
      btn.onclick = () => {
        if (!monApi || typeof monApi.createCompanionInstance !== "function") return;
        const mon = monApi.getById(btn.dataset.addComp, customCreatures);
        if (!mon) return;
        const inst = monApi.createCompanionInstance(mon);
        if (!inst) return;
        list.unshift(inst);
        ui.selectedCompId = inst.id;
        ui.showCatalog = false;
        playSfx("unlock");
        toast(`🐾 <strong>${esc(inst.name)}</strong> vinculado à sua ficha!`);
        saveAndRedraw();
      };
    });

    container.querySelectorAll("[data-sel-comp]").forEach((row) => {
      row.onclick = (e) => {
        if (e.target && e.target.closest("[data-del-comp]")) return;
        ui.selectedCompId = row.dataset.selComp;
        playSfx("click");
        render(prof, container);
      };
    });

    container.querySelectorAll("[data-del-comp]").forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.dataset.delComp;
        prof.companions = list.filter((c) => c.id !== cid);
        if (ui.selectedCompId === cid) ui.selectedCompId = prof.companions[0] ? prof.companions[0].id : null;
        playSfx("click");
        saveAndRedraw();
      };
    });

    if (active) {
      const nameInp = container.querySelector("#comp-edit-name");
      if (nameInp) nameInp.onchange = (e) => { active.name = e.target.value.trim() || active.speciesName; saveAndRedraw(); };

      const hpMaxInp = container.querySelector("#comp-edit-hpmax");
      if (hpMaxInp) hpMaxInp.onchange = (e) => {
        active.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
        if (active.hpCurrent > active.hpMax) active.hpCurrent = active.hpMax;
        saveAndRedraw();
      };

      const acInp = container.querySelector("#comp-edit-ac");
      if (acInp) acInp.onchange = (e) => { active.ac = Math.max(1, parseInt(e.target.value, 10) || 10); saveAndRedraw(); };

      const notesInp = container.querySelector("#comp-edit-notes");
      if (notesInp) notesInp.onchange = (e) => { active.notes = e.target.value; st.save("companions:notes"); };

      const deltaVal = () => Math.max(1, parseInt(container.querySelector("#comp-hp-delta").value, 10) || 1);
      const bDmg = container.querySelector("#btn-comp-dmg");
      const bHeal = container.querySelector("#btn-comp-heal");
      const bFull = container.querySelector("#btn-comp-full");
      if (bDmg) bDmg.onclick = () => { active.hpCurrent = Math.max(0, active.hpCurrent - deltaVal()); playSfx("hit"); saveAndRedraw(); };
      if (bHeal) bHeal.onclick = () => { active.hpCurrent = Math.min(active.hpMax, active.hpCurrent + deltaVal()); playSfx("heal"); saveAndRedraw(); };
      if (bFull) bFull.onclick = () => { active.hpCurrent = active.hpMax; playSfx("heal"); saveAndRedraw(); };

      // Rolador CSPRNG das Ações do Companheiro
      container.querySelectorAll("[data-comp-act-idx]").forEach((btn) => {
        btn.onclick = () => {
          const idx = parseInt(btn.dataset.compActIdx, 10);
          const act = active.actions && active.actions[idx];
          if (!act) return;
          const parts = [];
          let isCrit = false;
          if (act.atkBonus != null) {
            const d20 = rollDie(20);
            isCrit = d20 === 20;
            parts.push(`Acerto <strong>${d20 + Number(act.atkBonus)}</strong> (d20=${d20}${isCrit ? " 🌟CRÍTICO!" : ""})`);
          }
          if (act.dmg) {
            const dr = rollDmgExpr(act.dmg, isCrit);
            parts.push(`Dano <strong>${dr.total} ${esc(act.dmgType || "")}</strong> [${dr.text}]`);
          }
          playSfx(isCrit ? "crit" : "hit");
          const msg = `🐾 <strong>${esc(active.name)} — ${esc(act.name)}:</strong> ${parts.join(" • ") || esc(act.desc)}`;
          compLogs.unshift({
            time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
            html: msg,
            cls: isCrit ? "log-hit" : ""
          });
          if (compLogs.length > 20) compLogs.length = 20;
          toast(msg);
          render(prof, container);
        };
      });
    }

    const clr = container.querySelector("#btn-comp-clear-log");
    if (clr) clr.onclick = () => { compLogs.length = 0; render(prof, container); };
  }

  function renderCompanionStatBlock(c) {
    const attrs = c.attrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    return `
      <div class="parchment-box" style="border-color:var(--gold);">
        <div class="field-pair" style="margin-bottom:0.45rem;">
          <label for="comp-edit-name">Nome do Companheiro
            <input type="text" id="comp-edit-name" name="companionName" value="${esc(c.name)}">
          </label>
          <div class="inline-controls wrap" style="align-items:flex-end;">
            <label for="comp-edit-ac" class="inline-field">CA:<input type="number" id="comp-edit-ac" name="companionAc" min="1" value="${c.ac}" style="width:62px;"></label>
            <label for="comp-edit-hpmax" class="inline-field">PV Máx:<input type="number" id="comp-edit-hpmax" name="companionHpMax" min="1" value="${c.hpMax}" style="width:68px;"></label>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:0.45rem;">
          <span class="badge badge-gold">${esc(c.size)} • ${esc(c.type)} • ND ${esc(c.cr)}</span>
          <span class="badge badge-steel">🧭 ${esc(c.speed)}</span>
          <span class="badge ${c.hpCurrent === 0 ? "badge-wax" : "badge-emerald"}">❤️ PV ${c.hpCurrent} / ${c.hpMax}</span>
        </div>

        <div class="inline-controls wrap" style="margin-bottom:0.55rem;">
          <label for="comp-hp-delta" class="inline-field">Valor:<input type="number" id="comp-hp-delta" name="companionHpDelta" min="1" value="5" style="width:62px;"></label>
          <button type="button" id="btn-comp-dmg" class="btn btn-wax btn-sm">− Dano</button>
          <button type="button" id="btn-comp-heal" class="btn btn-emerald btn-sm">+ Cura</button>
          <button type="button" id="btn-comp-full" class="btn btn-ink btn-sm">↺ PV Cheios</button>
        </div>

        ${c.scalingNote ? `<div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.5rem; font-size:0.78rem;"><strong>📈 Escalonamento com o Dono:</strong> ${esc(c.scalingNote)}</div>` : ""}

        <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:0.25rem; text-align:center; margin-bottom:0.55rem;">
          ${ATTR_KEYS.map((k) => `
            <div style="padding:0.25rem; border:1px solid var(--border); border-radius:5px; background:var(--parchment-card-strong);">
              <div class="mini-label" style="font-size:0.68rem;">${k}</div>
              <strong>${attrs[k]}</strong>
              <div class="muted-note" style="font-size:0.7rem;">${fmtMod(getMod(attrs[k]))}</div>
            </div>`).join("")}
        </div>

        <div class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">
          ${c.saves ? `<div><strong>Salvaguardas:</strong> ${esc(c.saves)}</div>` : ""}
          ${c.skills ? `<div><strong>Perícias:</strong> ${esc(c.skills)}</div>` : ""}
          ${c.resistances ? `<div><strong>Resistências:</strong> ${esc(c.resistances)}</div>` : ""}
          ${c.immunities ? `<div><strong>Imunidades:</strong> ${esc(c.immunities)}</div>` : ""}
          <div><strong>Sentidos:</strong> ${esc(c.senses || "—")} • <strong>Idiomas:</strong> ${esc(c.languages || "—")}</div>
        </div>

        ${(c.traits || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">✨ Traços</div>
            ${c.traits.map((tr) => `<div style="font-size:0.8rem; margin-top:0.15rem;"><strong>${esc(tr.name)}:</strong> ${esc(tr.desc)}</div>`).join("")}
          </div>` : ""}

        ${(c.actions || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">⚔️ Ações</div>
            ${c.actions.map((act, idx) => `
              <div class="feature-card" style="margin-top:0.28rem; border-left-color:var(--wax);">
                <div class="box-header" style="margin-bottom:0.1rem;">
                  <strong>${esc(act.name)}</strong>
                  ${(act.atkBonus != null || act.dmg)
                    ? `<button type="button" class="btn btn-wax btn-sm" data-comp-act-idx="${idx}">🎲 Rolar${act.atkBonus != null ? ` (${fmtMod(act.atkBonus)})` : ""}</button>`
                    : ""}
                </div>
                <div style="font-size:0.79rem;">${esc(act.desc)}</div>
              </div>`).join("")}
          </div>` : ""}

        ${(c.bonusActions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.3rem;"><strong>⚡ Ações Bônus:</strong> ${esc(c.bonusActions.join(" • "))}</div>` : ""}
        ${(c.reactions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.35rem;"><strong>🛡️ Reações:</strong> ${esc(c.reactions.join(" • "))}</div>` : ""}

        <label for="comp-edit-notes" class="mini-label" style="display:block; margin-top:0.4rem;">Notas do Companheiro
          <textarea id="comp-edit-notes" name="companionNotes" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="Sela, alforje, comandos especiais...">${esc(c.notes || "")}</textarea>
        </label>
      </div>`;
  }

  global.LIVRO_ALMA_COMPANHEIROS = {
    render
  };
})(window);
