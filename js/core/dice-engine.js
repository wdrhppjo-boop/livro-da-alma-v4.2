/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 1, ENTREGA 1.2: CENTRAL DE ROLAGENS 5.5e
   Arquivo: js/core/dice-engine.js
   Exportação Global: window.LIVRO_ALMA_DICE
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   Recursos:
     - Motor CSPRNG com Vantagem / Normal / Desvantagem e opção Rerrolar 1s
     - Parser de fórmulas compostas (ex.: 2d6+1d4+5, 8d6, 1d20+7)
     - Gaveta rápida de rolagem acessível de qualquer tela (atalho Alt+D)
     - Histórico auditável (cada dado rolado, descartado e rerrolado) salvo no
       perfil ativo (prof.character.diceHistory) e compartilhado com módulos UI
     - Disparo integrado dos 5 Efeitos Críticos Neutros e 13 Tabelas d100
     - Evento reativo `dice:rolled` para futura integração com o Soundboard
   ============================================================================ */

(function (global) {
  "use strict";

  const MAX_HISTORY = 60;
  const QUICK_DICE = [4, 6, 8, 10, 12, 20, 100];

  const DEFAULT_DAMAGE_TYPES = [
    { id: "cortante",   name: "Cortante",        icon: "🗡️" },
    { id: "perfurante", name: "Perfurante",      icon: "🏹" },
    { id: "concussao",  name: "Concussão",       icon: "🔨" },
    { id: "fogo",       name: "Fogo",            icon: "🔥" },
    { id: "frio",       name: "Frio",            icon: "❄️" },
    { id: "eletrico",   name: "Elétrico",        icon: "⚡" },
    { id: "acido",      name: "Ácido",           icon: "🧪" },
    { id: "trovejante", name: "Trovejante",      icon: "💥" },
    { id: "veneno",     name: "Veneno",          icon: "☠️" },
    { id: "necrotico",  name: "Necrótico",       icon: "💀" },
    { id: "radiante",   name: "Radiante",        icon: "☀️" },
    { id: "psiquico",   name: "Psíquico",        icon: "🧠" },
    { id: "energia",    name: "Energia (Força)", icon: "🔮" }
  ];

  const ui = {
    isOpen: false,
    mode: "normal", // normal | adv | dis
    rerollOnes: false,
    autoBrutalCrit: true,
    bonus: 0,
    qty: 1,
    damageType: "cortante",
    formulaText: "1d20 + 5",
    lastResult: null
  };

  let sessionHistory = [];
  let drawerBackdropEl = null;
  let initialized = false;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS CSPRNG
     -------------------------------------------------------------------------- */
  function getStore() { return global.LIVRO_ALMA_STORE || null; }
  function getShell() { return global.LIVRO_ALMA_SHELL || null; }
  function getExtraRules() {
    return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtMod(n) {
    const v = Math.trunc(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function nowTimeBr() {
    try {
      return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch (_) {
      return "agora";
    }
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function getDamageTypesList() {
    const rules = getExtraRules();
    if (rules && Array.isArray(rules.BRUTAL_CRIT_DAMAGE_TYPES) && rules.BRUTAL_CRIT_DAMAGE_TYPES.length) {
      return rules.BRUTAL_CRIT_DAMAGE_TYPES;
    }
    return DEFAULT_DAMAGE_TYPES;
  }

  function isBrutalCritsEnabled() {
    const st = getStore();
    if (st && typeof st.isRuleEnabled === "function") {
      return Boolean(st.isRuleEnabled("optCriticosBrutais"));
    }
    return true;
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(s);
    }
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / s) * s;
      let val = 0;
      do { cryptoObj.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return (val % s) + 1;
    }
    return Math.floor(Math.random() * s) + 1;
  }

  function rollOneAudited(sides, rerollOnes) {
    const first = rollDie(sides);
    if (rerollOnes && first === 1) {
      const second = rollDie(sides);
      return { value: second, rawFirst: first, rerolled: true };
    }
    return { value: first, rawFirst: first, rerolled: false };
  }

  /* --------------------------------------------------------------------------
     2. HISTÓRICO AUDITÁVEL (PERFIL ATIVO + SESSÃO)
     -------------------------------------------------------------------------- */
  function getHistoryList() {
    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (prof && prof.character) {
      if (!Array.isArray(prof.character.diceHistory)) prof.character.diceHistory = [];
      return prof.character.diceHistory;
    }
    return sessionHistory;
  }

  function pushHistory(entry, opts) {
    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const item = Object.assign({
      id: (st && typeof st.genId === "function") ? st.genId("roll") : `roll_${Date.now().toString(36)}`,
      time: nowTimeBr(),
      label: "Rolagem",
      source: "Central de Rolagens",
      expression: "",
      total: 0,
      breakdown: "",
      mode: "normal",
      isCrit: false,
      isFumble: false,
      damageType: null
    }, entry || {});

    if (prof && prof.character) {
      if (!Array.isArray(prof.character.diceHistory)) prof.character.diceHistory = [];
      prof.character.diceHistory.unshift(item);
      if (prof.character.diceHistory.length > MAX_HISTORY) prof.character.diceHistory.length = MAX_HISTORY;
      if (!(opts && opts.skipSave) && typeof st.save === "function") st.save("dice:rolled");
    } else {
      sessionHistory.unshift(item);
      if (sessionHistory.length > MAX_HISTORY) sessionHistory.length = MAX_HISTORY;
    }

    ui.lastResult = item;

    if (st && typeof st.emit === "function") {
      st.emit("dice:rolled", item);
    }

    if (ui.isOpen && drawerBackdropEl) renderDrawerBody();
    return item;
  }

  function clearHistory() {
    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (prof && prof.character) {
      prof.character.diceHistory = [];
      if (typeof st.save === "function") st.save("dice:history-cleared");
    } else {
      sessionHistory = [];
    }
    ui.lastResult = null;
    if (ui.isOpen && drawerBackdropEl) renderDrawerBody();
  }

  function recordExternalRoll(raw) {
    if (!raw) return null;
    return pushHistory({
      label: raw.label || "Rolagem",
      source: raw.source || "Livro da Alma",
      expression: raw.expression || "",
      total: raw.total != null ? raw.total : "",
      breakdown: raw.breakdown || "",
      mode: raw.mode || "normal",
      isCrit: Boolean(raw.isCrit),
      isFumble: Boolean(raw.isFumble),
      damageType: raw.damageType || null
    });
  }

  /* --------------------------------------------------------------------------
     3. MOTORES DE ROLAGEM (d20 COM VANTAGEM/DESVANTAGEM & FÓRMULAS)
     -------------------------------------------------------------------------- */
  function formatSingleAudit(d) {
    return d.rerolled ? `1→${d.value}` : `${d.value}`;
  }

  function rollD20(opts) {
    const o = opts || {};
    const mode = ["adv", "dis"].includes(o.mode) ? o.mode : "normal";
    const bonus = Math.trunc(Number(o.bonus) || 0);
    const rerollOnes = Boolean(o.rerollOnes);
    const critMin = Math.max(2, Math.min(20, parseInt(o.critMin, 10) || 20));
    const dmgType = o.damageType || ui.damageType || "cortante";

    const r1 = rollOneAudited(20, rerollOnes);
    const rolls = [r1];
    let kept = r1;
    let dropped = null;

    if (mode === "adv" || mode === "dis") {
      const r2 = rollOneAudited(20, rerollOnes);
      rolls.push(r2);
      const pickFirst = mode === "adv" ? (r1.value >= r2.value) : (r1.value <= r2.value);
      kept = pickFirst ? r1 : r2;
      dropped = pickFirst ? r2 : r1;
    }

    const total = kept.value + bonus;
    const isCrit = kept.value >= critMin;
    const isFumble = kept.value === 1;

    const modeTag = mode === "adv" ? "Vantagem" : (mode === "dis" ? "Desvantagem" : "Normal");
    const expr = `${mode === "normal" ? "1d20" : `2d20(${mode === "adv" ? "↑" : "↓"})`}${bonus !== 0 ? ` ${fmtMod(bonus)}` : ""}`;
    const diceDesc = dropped
      ? `[${formatSingleAudit(kept)} ✔, ${formatSingleAudit(dropped)} ✕]`
      : `[${formatSingleAudit(kept)}]`;
    const breakdown = `${modeTag} ${diceDesc}${bonus !== 0 ? ` ${fmtMod(bonus)}` : ""}${rerollOnes ? " • Rerrolar 1s" : ""}`;

    const entry = pushHistory({
      label: o.label || "Teste d20",
      source: o.source || "Central de Rolagens",
      expression: expr,
      total,
      breakdown,
      mode,
      keptNatural: kept.value,
      rolls,
      isCrit,
      isFumble,
      damageType: dmgType
    }, { skipSave: o.skipSave });

    if (!o.silent) {
      playSfx(isCrit ? "crit" : (isFumble ? "jam" : "dice"));
    }

    if (!o.silentToast) {
      const badge = isCrit ? " 🌟 CRÍTICO!" : (isFumble ? " 💀 FALHA CRÍTICA!" : "");
      toast(`🎲 <strong>${esc(entry.label)}</strong>: <strong>${total}</strong> <small>(${esc(breakdown)}${badge})</small>`, 4200);
    }

    const shouldTriggerCrit = isCrit &&
      (o.triggerBrutalCrit !== false) &&
      ui.autoBrutalCrit &&
      isBrutalCritsEnabled();

    if (shouldTriggerCrit) {
      openBrutalCritModal(dmgType, entry.label);
    }

    return entry;
  }

  function rollFormula(expr, opts) {
    const o = opts || {};
    const raw = String(expr || "").trim();
    if (!raw) return null;

    const rerollOnes = Boolean(o.rerollOnes);
    const doubleDice = Boolean(o.doubleDice);
    const clean = raw.replace(/\s+/g, "").replace(/,/g, ".");
    const tokenRe = /([+-]?)(?:(\d*)d(\d+)|(\d+))/gi;

    let total = 0;
    const parts = [];
    let matchedAny = false;
    let firstD20Nat = null;
    let d20Count = 0;

    let m;
    while ((m = tokenRe.exec(clean)) !== null) {
      matchedAny = true;
      const sign = m[1] === "-" ? -1 : 1;
      const signStr = sign < 0 ? "−" : (parts.length ? "+" : "");

      if (m[3]) {
        const baseQty = Math.max(1, Math.min(100, parseInt(m[2] || "1", 10)));
        const qty = doubleDice ? Math.min(200, baseQty * 2) : baseQty;
        const sides = Math.max(2, Math.min(1000, parseInt(m[3], 10)));
        const rolled = [];
        let sub = 0;
        for (let i = 0; i < qty; i++) {
          const r = rollOneAudited(sides, rerollOnes);
          rolled.push(r);
          sub += r.value;
          if (sides === 20) {
            d20Count++;
            if (firstD20Nat === null) firstD20Nat = r.value;
          }
        }
        total += sign * sub;
        const listTxt = rolled.length <= 12
          ? `[${rolled.map(formatSingleAudit).join(", ")}]`
          : `[${rolled.slice(0, 10).map(formatSingleAudit).join(", ")}… (${rolled.length} dados)]`;
        parts.push(`${signStr}${qty}d${sides} ${listTxt}=${sub}`);
      } else if (m[4]) {
        const val = parseInt(m[4], 10) || 0;
        total += sign * val;
        parts.push(`${signStr}${val}`);
      }
    }

    if (!matchedAny) return null;

    const isSingleD20 = d20Count === 1 && firstD20Nat !== null;
    const isCrit = isSingleD20 && firstD20Nat === 20;
    const isFumble = isSingleD20 && firstD20Nat === 1;
    const breakdown = `${parts.join(" ")}${rerollOnes ? " • Rerrolar 1s" : ""}${doubleDice ? " • Dados Dobrados" : ""}`;

    const entry = pushHistory({
      label: o.label || `Fórmula ${raw}`,
      source: o.source || "Central de Rolagens",
      expression: raw,
      total,
      breakdown,
      mode: "normal",
      isCrit,
      isFumble,
      damageType: o.damageType || ui.damageType || "cortante"
    }, { skipSave: o.skipSave });

    if (!o.silent) {
      playSfx(isCrit ? "crit" : (isFumble ? "jam" : "dice"));
    }

    if (!o.silentToast) {
      const badge = isCrit ? " 🌟 20 NAT!" : (isFumble ? " 💀 1 NAT!" : "");
      toast(`🎲 <strong>${esc(entry.label)}</strong>: <strong>${total}</strong> <small>(${esc(breakdown)}${badge})</small>`, 4200);
    }

    if (isCrit && (o.triggerBrutalCrit !== false) && ui.autoBrutalCrit && isBrutalCritsEnabled()) {
      openBrutalCritModal(o.damageType || ui.damageType || "cortante", entry.label);
    }

    return entry;
  }

  function rollSingleDie(sides, opts) {
    const s = Math.max(2, parseInt(sides, 10) || 20);
    const o = opts || {};
    const qty = Math.max(1, Math.min(50, parseInt(o.qty != null ? o.qty : ui.qty, 10) || 1));
    const bonus = Math.trunc(Number(o.bonus != null ? o.bonus : ui.bonus) || 0);
    const rerollOnes = o.rerollOnes != null ? Boolean(o.rerollOnes) : ui.rerollOnes;

    if (s === 20 && qty === 1) {
      return rollD20({
        mode: o.mode || ui.mode,
        bonus,
        rerollOnes,
        label: o.label || "Rolagem 1d20",
        source: o.source || "Central de Rolagens",
        damageType: o.damageType || ui.damageType,
        triggerBrutalCrit: o.triggerBrutalCrit
      });
    }

    const expr = `${qty}d${s}${bonus !== 0 ? fmtMod(bonus) : ""}`;
    return rollFormula(expr, {
      rerollOnes,
      label: o.label || `Rolagem ${expr}`,
      source: o.source || "Central de Rolagens",
      damageType: o.damageType || ui.damageType,
      triggerBrutalCrit: o.triggerBrutalCrit
    });
  }

  /* --------------------------------------------------------------------------
     4. MODAL INTEGRADO DE CRÍTICOS BRUTAIS (5 NEUTROS + 13 TABELAS d100)
     -------------------------------------------------------------------------- */
  function openBrutalCritModal(initialDamageType, contextLabel) {
    const sh = getShell();
    const rules = getExtraRules();
    if (!sh || typeof sh.openDialog !== "function") return;

    if (!rules || typeof rules.rollBrutalCrit !== "function") {
      toast("⚠️ Módulo de Críticos Brutais (`regras-adicionais.js`) não carregado.");
      return;
    }

    let currentType = rules.resolveDamageTypeKey
      ? rules.resolveDamageTypeKey(initialDamageType || ui.damageType || "cortante")
      : (initialDamageType || "cortante");
    let rolledResult = null;
    let pickedNeutral = null;

    const renderBody = (body) => {
      if (!body) return;
      const types = getDamageTypesList();
      const neutrals = Array.isArray(rules.NEUTRAL_CRIT_EFFECTS) ? rules.NEUTRAL_CRIT_EFFECTS : [];
      const table = rules.getBrutalCritTable ? rules.getBrutalCritTable(currentType) : { rows: [], meta: { icon: "💥", name: currentType } };

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.65rem;">
          <div class="parchment-box" style="border-color:var(--wax);">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>💥 Crítico Brutal${contextLabel ? ` — ${esc(contextLabel)}` : ""}</strong>
              <span class="badge badge-wax">20 Natural • Dados de Dano Dobrados</span>
            </div>
            <p class="muted-note" style="font-size:0.78rem; margin:0 0 0.45rem;">
              Escolha <strong>1 Efeito Crítico Neutro</strong> garantido OU role <strong>1d100</strong> na tabela do tipo de dano causado.
            </p>
            <div class="inline-controls wrap">
              <label for="bc-dmg-type" class="inline-field" style="flex:1;">
                Tipo de Dano (13 Tabelas):
                <select id="bc-dmg-type" style="flex:1;">
                  ${types.map((t) => `<option value="${esc(t.id)}" ${t.id === currentType ? "selected" : ""}>${esc(t.icon)} ${esc(t.name)}</option>`).join("")}
                </select>
              </label>
              <button type="button" id="btn-bc-roll-d100" class="btn btn-wax">🎲 Rolar d100 (${esc(table.meta.name)})</button>
            </div>
          </div>

          ${rolledResult ? `
            <div class="parchment-box" style="border:2px solid var(--gold); background:rgba(181, 131, 40, 0.14);">
              <div class="box-header" style="margin-bottom:0.25rem;">
                <strong>${esc(rolledResult.damageTypeIcon)} ${esc(rolledResult.title)}</strong>
                <span class="badge badge-wax">d100 = ${rolledResult.roll} (Faixa ${esc(rolledResult.range)})</span>
              </div>
              <p style="font-size:0.86rem; margin:0.2rem 0;">${esc(rolledResult.effect)}</p>
              ${rolledResult.conditionObj ? `
                <div class="muted-note" style="font-size:0.77rem; margin-top:0.3rem;">
                  <strong>Condição Sugerida:</strong> ${esc(rolledResult.conditionObj.icon)} <strong>${esc(rolledResult.conditionObj.name)}</strong> — ${esc(rolledResult.conditionObj.summary)}
                </div>` : ""}
            </div>` : ""}

          ${pickedNeutral ? `
            <div class="parchment-box" style="border:2px solid var(--emerald);">
              <div class="box-header" style="margin-bottom:0.2rem;">
                <strong>⚔️ Efeito Neutro Escolhido: ${esc(pickedNeutral.name)}</strong>
                <span class="badge badge-emerald">Aplicado</span>
              </div>
              <p style="font-size:0.84rem; margin:0;">${esc(pickedNeutral.summary)}</p>
            </div>` : ""}

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>⚖️ 5 Efeitos Críticos Neutros (Escolha Garantida)</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.3rem;">
              ${neutrals.map((n) => `
                <div class="vault-item" style="margin-bottom:0;">
                  <div style="min-width:0; flex:1;">
                    <strong style="font-size:0.82rem;">${esc(n.name)}</strong>
                    <div class="muted-note" style="font-size:0.75rem;">${esc(n.summary)}</div>
                  </div>
                  <button type="button" class="btn btn-emerald btn-sm" data-bc-neutral="${esc(n.id)}">Escolher</button>
                </div>`).join("")}
            </div>
          </div>

          <details class="parchment-box">
            <summary style="cursor:pointer; font-weight:700; font-size:0.82rem;">📜 Ver tabela completa: ${esc(table.meta.icon)} ${esc(table.meta.name)} (01–100)</summary>
            <div style="display:flex; flex-direction:column; gap:0.25rem; margin-top:0.45rem; font-size:0.78rem;">
              ${(table.rows || []).map((row) => `
                <div style="padding:0.28rem 0.4rem; border-radius:5px; border:1px solid var(--border); ${rolledResult && rolledResult.roll >= row.min && rolledResult.roll <= row.max ? "background:rgba(181,131,40,0.2); border-color:var(--gold);" : ""}">
                  <strong>[${String(row.min).padStart(2, "0")}–${String(row.max).padStart(2, "0")}] ${esc(row.title)}:</strong> ${esc(row.effect)}
                </div>`).join("")}
            </div>
          </details>
        </div>
      `;

      body.querySelector("#bc-dmg-type").onchange = (e) => {
        currentType = e.target.value;
        ui.damageType = currentType;
        rolledResult = null;
        renderBody(body);
      };

      body.querySelector("#btn-bc-roll-d100").onclick = () => {
        pickedNeutral = null;
        rolledResult = rules.rollBrutalCrit(currentType);
        playSfx("crit");
        recordExternalRoll({
          label: `Crítico Brutal (${rolledResult.damageTypeName}): ${rolledResult.title}`,
          source: contextLabel || "Tabela d100",
          expression: "1d100",
          total: rolledResult.roll,
          breakdown: `[${rolledResult.range}] ${rolledResult.effect}`,
          isCrit: true,
          damageType: currentType
        });
        renderBody(body);
      };

      body.querySelectorAll("[data-bc-neutral]").forEach((btn) => {
        btn.onclick = () => {
          const found = neutrals.find((x) => x.id === btn.dataset.bcNeutral);
          if (!found) return;
          rolledResult = null;
          pickedNeutral = found;
          playSfx("unlock");
          recordExternalRoll({
            label: `Crítico Neutro: ${found.name}`,
            source: contextLabel || "Críticos Brutais",
            expression: "Escolha",
            total: "✓",
            breakdown: found.summary,
            isCrit: true
          });
          renderBody(body);
        };
      });
    };

    const body = sh.openDialog("💥 Críticos Brutais (5.5e)", "", "modal-md");
    renderBody(body);
  }

  /* --------------------------------------------------------------------------
     5. GAVETA FLUTUANTE DE ROLAGENS (ESTILOS & INTERFACE)
     -------------------------------------------------------------------------- */
  function injectDrawerStyles() {
    if (!global.document || global.document.getElementById("la-dice-drawer-v6-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-dice-drawer-v6-style";
    style.textContent = `
      .dice-drawer-backdrop {
        position: fixed;
        inset: 0;
        z-index: 250;
        background: rgba(12, 8, 6, 0.56);
        display: flex;
        justify-content: flex-end;
      }
      .dice-drawer-panel {
        width: min(410px, 100vw);
        height: 100%;
        display: flex;
        flex-direction: column;
        background: linear-gradient(180deg, var(--parchment-light), var(--parchment-base));
        border-left: 2px solid var(--gold);
        box-shadow: -10px 0 32px rgba(0, 0, 0, 0.5);
        animation: laDiceSlideIn 0.16s ease-out;
      }
      @keyframes laDiceSlideIn {
        from { transform: translateX(28px); opacity: 0.7; }
        to   { transform: translateX(0); opacity: 1; }
      }
      .dice-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: calc(0.68rem + env(safe-area-inset-top, 0px)) 0.85rem 0.65rem;
        background: var(--leather-dark);
        color: var(--gold-bright);
        border-bottom: 2px solid var(--gold);
      }
      .dice-drawer-head h3 { color: var(--gold-bright); font-size: 1rem; margin: 0; }
      .dice-drawer-body {
        flex: 1;
        overflow-y: auto;
        padding: 0.75rem 0.85rem calc(1rem + env(safe-area-inset-bottom, 0px));
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .dice-pad-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.38rem;
      }
      .dice-pad-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 0.35rem 0.25rem;
        border-radius: var(--radius-sm);
        border: 1.5px solid var(--border-strong);
        background: var(--parchment-card-strong);
        color: var(--ink);
        font-weight: 800;
        font-size: 0.88rem;
        cursor: pointer;
      }
      .dice-pad-btn:hover { border-color: var(--wax); background: var(--parchment-warm); }
      .dice-pad-btn.d20-accent {
        background: var(--wax);
        color: #ffffff;
        border-color: var(--gold-bright);
      }
      .dice-result-hero {
        text-align: center;
        padding: 0.65rem 0.75rem;
        border-radius: var(--radius-md);
        border: 2px solid var(--gold);
        background: var(--parchment-card-strong);
      }
      .dice-result-hero.crit {
        border-color: var(--gold-bright);
        box-shadow: 0 0 0 2px rgba(223, 177, 79, 0.35);
      }
      .dice-result-hero.fumble {
        border-color: var(--wax);
        background: rgba(143, 29, 36, 0.08);
      }
      .dice-result-number {
        font-family: var(--font-serif);
        font-size: 2.15rem;
        font-weight: 900;
        line-height: 1.05;
        color: var(--ink);
      }
      .dice-hist-item {
        padding: 0.42rem 0.52rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border);
        border-left: 3px solid var(--gold);
        background: var(--parchment-card-strong);
        font-size: 0.78rem;
      }
      .dice-hist-item.crit { border-left-color: var(--emerald); }
      .dice-hist-item.fumble { border-left-color: var(--wax); }
    `;
    global.document.head.appendChild(style);
  }

  function renderDrawerBody() {
    if (!drawerBackdropEl) return;
    const body = drawerBackdropEl.querySelector("#la-dice-drawer-body");
    if (!body) return;

    const history = getHistoryList();
    const last = ui.lastResult || history[0] || null;
    const dmgTypes = getDamageTypesList();
    const critRuleOn = isBrutalCritsEnabled();

    body.innerHTML = `
      <!-- RESULTADO EM DESTAQUE -->
      ${last ? `
        <div class="dice-result-hero ${last.isCrit ? "crit" : (last.isFumble ? "fumble" : "")}">
          <div class="mini-label">${esc(last.label)} • ${esc(last.source)}</div>
          <div class="dice-result-number">${esc(last.total)}</div>
          <div class="muted-note" style="font-size:0.77rem; margin-top:0.15rem;">
            ${esc(last.breakdown || last.expression)}
            ${last.isCrit ? ` <span class="badge badge-gold">🌟 CRÍTICO!</span>` : ""}
            ${last.isFumble ? ` <span class="badge badge-wax">💀 1 NATURAL</span>` : ""}
          </div>
          ${last.isCrit && critRuleOn ? `
            <div style="margin-top:0.45rem;">
              <button type="button" id="btn-dice-open-crit-last" class="btn btn-wax btn-sm">💥 Abrir Tabela Crítico Brutal</button>
            </div>` : ""}
        </div>` : `
        <div class="parchment-box" style="text-align:center; padding:0.6rem;">
          <span class="muted-note">Toque em um dado ou digite uma fórmula para rolar (CSPRNG).</span>
        </div>`}

      <!-- MODO 5.5e: VANTAGEM / NORMAL / DESVANTAGEM + OPÇÕES -->
      <div class="parchment-box" style="padding:0.6rem 0.7rem;">
        <div class="mini-label" style="margin-bottom:0.3rem;">Modo do d20 (5.5e)</div>
        <div class="segmented wrap full-width" style="justify-content:space-between; margin-bottom:0.45rem;">
          <button type="button" class="seg-btn ${ui.mode === "dis" ? "active" : ""}" data-dice-mode="dis" style="flex:1;">▼ Desvantagem</button>
          <button type="button" class="seg-btn ${ui.mode === "normal" ? "active" : ""}" data-dice-mode="normal" style="flex:1;">Normal</button>
          <button type="button" class="seg-btn ${ui.mode === "adv" ? "active" : ""}" data-dice-mode="adv" style="flex:1;">▲ Vantagem</button>
        </div>

        <div class="tactical-checks" style="margin-bottom:0.5rem;">
          <label class="check-pill" for="dice-chk-reroll1">
            <input type="checkbox" id="dice-chk-reroll1" ${ui.rerollOnes ? "checked" : ""}>
            <span>🍀 Rerrolar 1s</span>
          </label>
          <label class="check-pill" for="dice-chk-autocrit" style="${!critRuleOn ? "opacity:0.55;" : ""}">
            <input type="checkbox" id="dice-chk-autocrit" ${ui.autoBrutalCrit ? "checked" : ""} ${!critRuleOn ? "disabled" : ""}>
            <span>💥 Crítico Brutal (20)</span>
          </label>
        </div>

        <div class="inline-controls wrap" style="justify-content:space-between; margin-bottom:0.45rem;">
          <span class="mini-label">Qtd:</span>
          <div class="inline-controls">
            <button type="button" class="btn btn-ink btn-sm" id="btn-dice-qty-sub">−</button>
            <input type="number" id="inp-dice-qty" min="1" max="50" value="${ui.qty}" style="width:54px; text-align:center;">
            <button type="button" class="btn btn-ink btn-sm" id="btn-dice-qty-add">+</button>
          </div>
          <span class="mini-label">Bônus:</span>
          <div class="inline-controls">
            <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="-5">−5</button>
            <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="-1">−1</button>
            <input type="number" id="inp-dice-bonus" value="${ui.bonus}" style="width:58px; text-align:center;">
            <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="1">+1</button>
            <button type="button" class="btn btn-ink btn-sm" data-dice-bmod="5">+5</button>
          </div>
        </div>

        <div class="dice-pad-grid">
          ${QUICK_DICE.map((s) => `
            <button type="button" class="dice-pad-btn ${s === 20 ? "d20-accent" : ""}" data-dice-roll-sides="${s}">
              <span>${ui.qty > 1 && s !== 20 ? `${ui.qty}d${s}` : `d${s}`}</span>
              ${ui.bonus !== 0 ? `<small style="font-size:0.68rem; opacity:0.85;">${fmtMod(ui.bonus)}</small>` : ""}
            </button>`).join("")}
          <button type="button" class="dice-pad-btn" id="btn-dice-open-brutal" style="border-color:var(--wax); color:var(--wax-dark);" title="Abrir 13 Tabelas d100 de Críticos Brutais">
            <span>💥</span>
            <small style="font-size:0.65rem;">Crítico</small>
          </button>
        </div>
      </div>

      <!-- FÓRMULA LIVRE & TIPO DE DANO PARA CRÍTICO -->
      <div class="parchment-box" style="padding:0.6rem 0.7rem;">
        <div class="mini-label" style="margin-bottom:0.25rem;">Fórmula Livre &amp; Tipo de Dano</div>
        <div class="inline-controls" style="margin-bottom:0.4rem;">
          <input type="text" id="inp-dice-formula" value="${esc(ui.formulaText)}" placeholder="Ex.: 2d6+1d4+4" style="flex:1;">
          <button type="button" id="btn-dice-run-formula" class="btn btn-gold btn-sm">🎲 Rolar</button>
        </div>
        <label for="sel-dice-dmgtype" class="inline-field" style="width:100%; font-size:0.76rem;">
          Tabela de Crítico:
          <select id="sel-dice-dmgtype" style="flex:1;">
            ${dmgTypes.map((t) => `<option value="${esc(t.id)}" ${t.id === ui.damageType ? "selected" : ""}>${esc(t.icon)} ${esc(t.name)}</option>`).join("")}
          </select>
        </label>
      </div>

      <!-- HISTÓRICO AUDITÁVEL DA SESSÃO -->
      <div class="parchment-box" style="padding:0.6rem 0.7rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <strong>📜 Histórico Auditável (${history.length})</strong>
          <button type="button" id="btn-dice-clear-hist" class="btn btn-ink btn-sm" ${!history.length ? "disabled" : ""}>Limpar</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.32rem;">
          ${history.length ? history.map((h) => `
            <div class="dice-hist-item ${h.isCrit ? "crit" : (h.isFumble ? "fumble" : "")}">
              <div style="display:flex; justify-content:space-between; gap:0.4rem; align-items:center;">
                <strong>${esc(h.label)}</strong>
                <span class="badge ${h.isCrit ? "badge-gold" : (h.isFumble ? "badge-wax" : "badge-ink")}">${esc(h.total)}</span>
              </div>
              <div class="muted-note" style="font-size:0.72rem; margin-top:0.1rem;">
                [${esc(h.time)}] ${esc(h.source)} • ${esc(h.breakdown || h.expression)}
              </div>
            </div>`).join("") : `<div class="muted-note" style="text-align:center; padding:0.4rem;">Nenhuma rolagem registrada ainda.</div>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-dice-mode]").forEach((b) => {
      b.onclick = () => { ui.mode = b.dataset.diceMode; playSfx("click"); renderDrawerBody(); };
    });

    body.querySelector("#dice-chk-reroll1").onchange = (e) => { ui.rerollOnes = e.target.checked; playSfx("click"); };
    const chkCrit = body.querySelector("#dice-chk-autocrit");
    if (chkCrit) chkCrit.onchange = (e) => { ui.autoBrutalCrit = e.target.checked; playSfx("click"); };

    const qtyInp = body.querySelector("#inp-dice-qty");
    body.querySelector("#btn-dice-qty-sub").onclick = () => { ui.qty = Math.max(1, ui.qty - 1); renderDrawerBody(); };
    body.querySelector("#btn-dice-qty-add").onclick = () => { ui.qty = Math.min(50, ui.qty + 1); renderDrawerBody(); };
    qtyInp.onchange = () => { ui.qty = Math.max(1, Math.min(50, parseInt(qtyInp.value, 10) || 1)); renderDrawerBody(); };

    const bonInp = body.querySelector("#inp-dice-bonus");
    body.querySelectorAll("[data-dice-bmod]").forEach((b) => {
      b.onclick = () => { ui.bonus = Math.trunc(ui.bonus + (parseInt(b.dataset.diceBmod, 10) || 0)); renderDrawerBody(); };
    });
    bonInp.onchange = () => { ui.bonus = Math.trunc(parseInt(bonInp.value, 10) || 0); renderDrawerBody(); };

    body.querySelectorAll("[data-dice-roll-sides]").forEach((b) => {
      b.onclick = () => rollSingleDie(parseInt(b.dataset.diceRollSides, 10) || 20);
    });

    const fInp = body.querySelector("#inp-dice-formula");
    const runF = () => {
      ui.formulaText = fInp.value.trim();
      if (!ui.formulaText) return;
      const res = rollFormula(ui.formulaText, { rerollOnes: ui.rerollOnes, damageType: ui.damageType });
      if (!res) toast("⚠️ Fórmula inválida. Use formatos como <code>2d6+4</code> ou <code>1d20+1d4+5</code>.");
    };
    body.querySelector("#btn-dice-run-formula").onclick = runF;
    fInp.onkeydown = (e) => { if (e.key === "Enter") runF(); };
    fInp.oninput = (e) => { ui.formulaText = e.target.value; };

    body.querySelector("#sel-dice-dmgtype").onchange = (e) => { ui.damageType = e.target.value; };

    body.querySelector("#btn-dice-open-brutal").onclick = () => {
      closeDrawer();
      openBrutalCritModal(ui.damageType, "Rolagem Direta");
    };

    const btnCritLast = body.querySelector("#btn-dice-open-crit-last");
    if (btnCritLast && last) {
      btnCritLast.onclick = () => {
        closeDrawer();
        openBrutalCritModal(last.damageType || ui.damageType, last.label);
      };
    }

    const clrBtn = body.querySelector("#btn-dice-clear-hist");
    if (clrBtn) clrBtn.onclick = () => { clearHistory(); playSfx("click"); };
  }

  function openDrawer() {
    injectDrawerStyles();
    if (drawerBackdropEl) drawerBackdropEl.remove();

    ui.isOpen = true;
    drawerBackdropEl = global.document.createElement("div");
    drawerBackdropEl.id = "la-dice-drawer-backdrop";
    drawerBackdropEl.className = "dice-drawer-backdrop no-glossary";
    drawerBackdropEl.setAttribute("role", "dialog");
    drawerBackdropEl.setAttribute("aria-modal", "true");
    drawerBackdropEl.setAttribute("aria-label", "Central de Rolagens 5.5e");

    drawerBackdropEl.innerHTML = `
      <aside class="dice-drawer-panel">
        <div class="dice-drawer-head">
          <h3>🎲 Central de Rolagens 5.5e</h3>
          <button type="button" id="btn-dice-drawer-close" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div id="la-dice-drawer-body" class="dice-drawer-body"></div>
      </aside>
    `;

    global.document.body.appendChild(drawerBackdropEl);
    playSfx("click");

    drawerBackdropEl.onclick = (e) => { if (e.target === drawerBackdropEl) closeDrawer(); };
    drawerBackdropEl.querySelector("#btn-dice-drawer-close").onclick = closeDrawer;
    renderDrawerBody();
  }

  function closeDrawer() {
    ui.isOpen = false;
    if (drawerBackdropEl) {
      drawerBackdropEl.remove();
      drawerBackdropEl = null;
    }
  }

  function toggleDrawer() {
    if (ui.isOpen) closeDrawer();
    else openDrawer();
  }

  function init() {
    if (initialized) return;
    initialized = true;
    injectDrawerStyles();

    global.document.addEventListener("keydown", (e) => {
      if (e.altKey && String(e.key || "").toLowerCase() === "d") {
        e.preventDefault();
        toggleDrawer();
      } else if (e.key === "Escape" && ui.isOpen) {
        e.preventDefault();
        closeDrawer();
      }
    });
  }

  global.LIVRO_ALMA_DICE = {
    init,
    rollDie,
    rollD20,
    rollFormula,
    rollSingleDie,
    recordExternalRoll,
    getHistory: () => getHistoryList().slice(),
    clearHistory,
    openBrutalCritModal,
    openDrawer,
    closeDrawer,
    toggleDrawer,
    isOpen: () => ui.isOpen
  };
})(window);
