/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 6, ENTREGA 6.4A: GERADOR DAS 100 ARMADILHAS
   Arquivo: js/ui/mestre/geradores/gen-armadilhas.js
   Exportação Global: window.LIVRO_ALMA_GEN_ARMADILHAS
   Dependências (lidas dinamicamente):
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — Histórico & Críticos Brutais)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - data/mestre/armadilhas-100.js (LIVRO_ALMA_ARMADILHAS_100)
   Novidades v6.0 (Lote 6):
     - Registro de ataques, danos, metades e sorteios na Central de Rolagens 5.5e
     - Disparo automático do modal de Críticos Brutais no 20 natural (ativo por padrão)
     - Glossário Vivo clicável nos detalhes e preservação do scroll na lista esquerda
   ============================================================================ */

(function (global) {
  "use strict";

  const ui = {
    query: "",
    severity: "all",
    location: "all",
    type: "all",
    tierNum: 1,
    selectedId: "trap_001",
    rollLog: []
  };

  function getDb()       { return global.LIVRO_ALMA_ARMADILHAS_100 || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") {
      hub.enhanceScope(el);
      return;
    }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") {
      dice.recordExternalRoll(payload);
    }
  }

  function triggerBrutalCrit(dmgType, contextLabel) {
    const st = global.LIVRO_ALMA_STORE || null;
    if (st && typeof st.isRuleEnabled === "function" && !st.isRuleEnabled("optCriticosBrutais")) return;
    const dice = getDice();
    if (dice && typeof dice.openBrutalCritModal === "function") {
      dice.openBrutalCritModal(dmgType || "perfurante", contextLabel);
      return;
    }
    if (global.LIVRO_ALMA_STATUS && typeof global.LIVRO_ALMA_STATUS.openBrutalCritModal === "function") {
      global.LIVRO_ALMA_STATUS.openBrutalCritModal(dmgType || "perfurante", contextLabel);
    }
  }

  function pushLog(html) {
    ui.rollLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html
    });
    if (ui.rollLog.length > 15) ui.rollLog.length = 15;
  }

  function buildTrapCardHtml(tr, scaled, db, hub, hideExpand) {
    const sevM = db.SEVERITIES[tr.severity] || { label: tr.severity, icon: "⚠️", badge: "badge-gold" };
    const locM = db.LOCATIONS[tr.location] || { label: tr.location, icon: "🚪" };
    const typM = db.TYPES[tr.type] || { label: tr.type, icon: "⚙️" };

    return `
      <div class="gm-stat-panel">
        <div class="box-header no-glossary" style="margin-bottom:0.35rem;">
          <div>
            <h3>#${String(tr.num).padStart(3, "0")} ${typM.icon} ${hub.esc(tr.name)}</h3>
            <div class="muted-note" style="font-size:0.78rem;">${locM.icon} ${hub.esc(locM.label)} • ${hub.esc(typM.label)} • ${hub.esc(scaled.tierLabel)}</div>
          </div>
          <div class="inline-controls wrap">
            <span class="badge ${sevM.badge}">${sevM.icon} ${hub.esc(sevM.label)}</span>
            ${!hideExpand ? `<button type="button" class="btn btn-ink btn-sm" data-tr-exp="1">⛶ Expandir</button>` : ""}
          </div>
        </div>

        <div class="tag-list no-glossary" style="margin-bottom:0.5rem;">
          <span class="badge badge-steel">👁️ Detectar: CD ${scaled.detectDC} (${hub.esc(tr.detectSkill)})</span>
          <span class="badge badge-emerald">🛠️ Desarmar: CD ${scaled.disarmDC}</span>
          ${scaled.isAttack
            ? `<span class="badge badge-wax">🎯 Ataque: +${scaled.atkBonus}</span>`
            : `<span class="badge badge-wax">🎯 ${hub.esc(tr.mode)} CD ${scaled.saveDC}</span>`}
          <span class="badge badge-gold">💥 Dano: ${hub.esc(scaled.dmgExpr)} (méd. ${scaled.avgDmg}) ${hub.esc(tr.dmgType)}</span>
        </div>

        <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.45rem; font-size:0.83rem;">
          <div><strong>⚡ Gatilho:</strong> ${hub.esc(tr.trigger)}</div>
          <div style="margin-top:0.25rem;"><strong>💥 Efeito:</strong> ${hub.esc(tr.effect)}</div>
        </div>

        <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.5rem; font-size:0.81rem;">
          <div><strong>🛠️ Como Desarmar:</strong> ${hub.esc(tr.disarm)}</div>
          <div style="margin-top:0.2rem;"><strong>🛡️ Contramedida / Dica:</strong> ${hub.esc(tr.counter)}</div>
        </div>

        <div class="inline-controls wrap no-glossary" style="justify-content:flex-end; padding-top:0.4rem; border-top:1px dashed var(--border);">
          ${scaled.isAttack ? `<button type="button" class="btn btn-wax btn-sm" data-tr-roll-atk="1">🎲 Rolar Ataque (+${scaled.atkBonus})</button>` : ""}
          <button type="button" class="btn btn-gold btn-sm" data-tr-roll-dmg="1">💥 Rolar Dano (${hub.esc(scaled.dmgExpr)})</button>
          <button type="button" class="btn btn-ink btn-sm" data-tr-roll-half="1">½ Metade</button>
        </div>
      </div>`;
  }

  function bindTrapCardActions(scope, tr, scaled, db, hub, refreshDetail) {
    if (!scope || !tr) return;

    const bAtk = scope.querySelector("[data-tr-roll-atk]");
    if (bAtk) {
      bAtk.onclick = () => {
        const d20 = hub.rollDie(20);
        const total = d20 + scaled.atkBonus;
        const isCrit = d20 === 20;
        const isFumble = d20 === 1;
        const dmg = hub.rollFormula(scaled.dmgExpr, isCrit);
        const msg = `🪤 <strong>${hub.esc(tr.name)}</strong> — Ataque: <strong>${total}</strong> (d20=${d20}${isCrit ? " 🌟CRÍTICO!" : ""}) • Dano: <strong>${dmg.total} ${hub.esc(tr.dmgType)}</strong> [${dmg.text}]`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (Ataque)`,
          source: "100 Armadilhas",
          expression: `1d20+${scaled.atkBonus}`,
          total,
          breakdown: `[${d20}] +${scaled.atkBonus} • Dano ${dmg.total} ${tr.dmgType} [${dmg.text}]`,
          isCrit,
          isFumble,
          damageType: tr.dmgType
        });
        hub.playSfx(isCrit ? "crit" : "dice");
        hub.toast(msg, 4500);
        if (isCrit) triggerBrutalCrit(tr.dmgType, `Armadilha: ${tr.name}`);
        refreshDetail();
      };
    }

    const bDmg = scope.querySelector("[data-tr-roll-dmg]");
    if (bDmg) {
      bDmg.onclick = () => {
        const dmg = hub.rollFormula(scaled.dmgExpr, false);
        const msg = `💥 <strong>${hub.esc(tr.name)}</strong> (${hub.esc(tr.mode)} CD ${scaled.saveDC}) — Dano: <strong>${dmg.total} ${hub.esc(tr.dmgType)}</strong> [${dmg.text}]`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (${tr.mode} CD ${scaled.saveDC})`,
          source: "100 Armadilhas",
          expression: scaled.dmgExpr,
          total: dmg.total,
          breakdown: `${dmg.text} ${tr.dmgType}`,
          damageType: tr.dmgType
        });
        hub.playSfx("bomb");
        hub.toast(msg, 4500);
        refreshDetail();
      };
    }

    const bHalf = scope.querySelector("[data-tr-roll-half]");
    if (bHalf) {
      bHalf.onclick = () => {
        const dmg = hub.rollFormula(scaled.dmgExpr, false);
        const half = Math.max(1, Math.floor(dmg.total / 2));
        const msg = `🛡️ <strong>${hub.esc(tr.name)}</strong> (Passou no TR) — ½ Dano: <strong>${half} ${hub.esc(tr.dmgType)}</strong> (total ${dmg.total})`;
        pushLog(msg);
        recordInDice({
          label: `Armadilha: ${tr.name} (½ Dano)`,
          source: "100 Armadilhas",
          expression: `(${scaled.dmgExpr}) / 2`,
          total: half,
          breakdown: `Metade de ${dmg.total} [${dmg.text}] ${tr.dmgType}`,
          damageType: tr.dmgType
        });
        hub.playSfx("dice");
        hub.toast(msg, 4000);
        refreshDetail();
      };
    }

    const bExp = scope.querySelector("[data-tr-exp]");
    if (bExp) {
      bExp.onclick = () => {
        hub.openExpandedModal(`🪤 #${String(tr.num).padStart(3, "0")} ${tr.name}`, buildTrapCardHtml(tr, scaled, db, hub, true), (mBody) => {
          bindTrapCardActions(mBody, tr, scaled, db, hub, refreshDetail);
          enhanceScope(mBody, hub);
        });
      };
    }
  }

  function render(ctx) {
    const { container, rootRender, hub } = ctx;
    const db = getDb();
    if (!db) {
      container.innerHTML = `<div class="muted-note">Catálogo <code>data/mestre/armadilhas-100.js</code> não carregado.</div>`;
      return;
    }

    const filtered = db.filterTraps({
      query: ui.query,
      severity: ui.severity,
      location: ui.location,
      type: ui.type
    });

    if (filtered.length && (!ui.selectedId || !filtered.some((x) => x.id === ui.selectedId))) {
      ui.selectedId = filtered[0].id;
    }

    const byId = new Map(filtered.map((t) => [t.id, t]));

    container.innerHTML = `
      <div class="feature-card no-glossary" style="border-left-color:var(--wax); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>🪤 Gerador &amp; Compêndio de 100 Armadilhas</h3>
            <div class="muted-note" style="font-size:0.77rem;">${db.LIST.length} armadilhas únicas (#001–#100) com escalonamento automático de CDs e dados de dano por Patamar (I–IV).</div>
          </div>
          <button type="button" id="btn-tr-random" class="btn btn-wax">🎲 Sortear Armadilha (${filtered.length})</button>
        </div>

        <div class="shelf-controls-row">
          <input type="text" id="tr-search" placeholder="🔍 Buscar #número, nome, dano ou gatilho..." value="${hub.esc(ui.query)}">
          <select id="tr-sev">
            <option value="all">Todos Teores de Dano</option>
            ${Object.values(db.SEVERITIES).map((s) => `<option value="${s.id}" ${ui.severity === s.id ? "selected" : ""}>${s.icon} ${hub.esc(s.label)}</option>`).join("")}
          </select>
          <select id="tr-loc">
            <option value="all">Todas Localizações (7)</option>
            ${Object.values(db.LOCATIONS).map((l) => `<option value="${l.id}" ${ui.location === l.id ? "selected" : ""}>${l.icon} ${hub.esc(l.label)}</option>`).join("")}
          </select>
          <select id="tr-type">
            <option value="all">Todos Tipos (4)</option>
            ${Object.values(db.TYPES).map((t) => `<option value="${t.id}" ${ui.type === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="tr-tier">
            ${db.TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>${hub.esc(ti.label)}</option>`).join("")}
          </select>
          <span class="badge badge-ink">${filtered.length}</span>
        </div>
      </div>

      <div class="gm-split-layout">
        <div class="gm-list-col no-glossary">
          <div id="tr-list-scroll" class="gm-list-scroll">
            ${filtered.map((tr) => {
              const sevM = db.SEVERITIES[tr.severity];
              const typM = db.TYPES[tr.type];
              return `
                <button type="button" class="gm-list-item ${ui.selectedId === tr.id ? "active" : ""}" data-tr-pick="${tr.id}">
                  <span style="min-width:0;">
                    <strong>#${String(tr.num).padStart(3, "0")} ${typM.icon} ${hub.esc(tr.name)}</strong><br>
                    <small class="muted-note">${hub.esc(db.LOCATIONS[tr.location].label)} • ${hub.esc(tr.dmgType)}</small>
                  </span>
                  <span class="badge ${sevM.badge}">${sevM.icon} ${hub.esc(sevM.label)}</span>
                </button>`;
            }).join("") || `<div class="muted-note">Nenhuma armadilha encontrada para este filtro.</div>`}
          </div>
        </div>

        <div id="tr-detail-col" class="gm-detail-col"></div>
      </div>`;

    const listEl = container.querySelector("#tr-list-scroll");
    const detailEl = container.querySelector("#tr-detail-col");

    const renderDetailCol = () => {
      const sel = byId.get(ui.selectedId) || null;
      const scaled = sel ? db.scaleTrapForTier(sel, ui.tierNum) : null;

      detailEl.innerHTML = `
        ${sel && scaled ? buildTrapCardHtml(sel, scaled, db, hub, false) : `<div class="muted-note">Selecione ou sorteie uma armadilha.</div>`}

        ${ui.rollLog.length ? `
          <div class="parchment-box no-glossary">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <h4>📋 Registro de Disparos</h4>
              <button type="button" id="btn-tr-clr-log" class="btn btn-ink btn-sm">Limpar</button>
            </div>
            <div class="combat-log">
              ${ui.rollLog.map((e) => `<div class="log-entry log-warn"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
            </div>
          </div>` : ""}`;

      const bClr = detailEl.querySelector("#btn-tr-clr-log");
      if (bClr) bClr.onclick = () => { ui.rollLog = []; renderDetailCol(); };

      if (sel && scaled) {
        bindTrapCardActions(detailEl, sel, scaled, db, hub, renderDetailCol);
        enhanceScope(detailEl, hub);
      }
    };

    listEl.onclick = (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest("[data-tr-pick]") : null;
      if (!btn) return;
      ui.selectedId = btn.dataset.trPick;
      listEl.querySelectorAll("[data-tr-pick].active").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      hub.playSfx("click");
      renderDetailCol();
    };

    hub.bindSearchKeepFocus("#tr-search", (v) => { ui.query = v; }, rootRender);
    container.querySelector("#tr-sev").onchange = (e) => { ui.severity = e.target.value; rootRender(); };
    container.querySelector("#tr-loc").onchange = (e) => { ui.location = e.target.value; rootRender(); };
    container.querySelector("#tr-type").onchange = (e) => { ui.type = e.target.value; rootRender(); };
    container.querySelector("#tr-tier").onchange = (e) => { ui.tierNum = parseInt(e.target.value, 10) || 1; renderDetailCol(); };

    container.querySelector("#btn-tr-random").onclick = () => {
      const pool = filtered.length ? filtered : db.LIST;
      const rollIdx = hub.rollDie(pool.length);
      const hit = pool[rollIdx - 1] || pool[0];
      ui.selectedId = hit.id;
      recordInDice({
        label: "Sorteio de Armadilha",
        source: "100 Armadilhas",
        expression: `1d${pool.length}`,
        total: `#${String(hit.num).padStart(3, "0")}`,
        breakdown: `${hit.name} (${db.SEVERITIES[hit.severity].label} • ${hit.dmgType})`
      });
      hub.playSfx("dice");
      hub.toast(`🪤 Sorteada: <strong>#${String(hit.num).padStart(3, "0")} ${hub.esc(hit.name)}</strong>!`);
      rootRender();
    };

    renderDetailCol();
  }

  const API = { render };
  global.LIVRO_ALMA_GEN_ARMADILHAS = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("armadilhas", API);
  }
})(window);
