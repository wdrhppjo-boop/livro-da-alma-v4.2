/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.6: HUB UI DAS 9 BANCADAS DO JOGADOR
   Arquivo: js/ui/bancadas/hub-bancadas.js
   Exportação Global: window.LIVRO_ALMA_BANCADAS_UI
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Mudanças v7.2:
     - Removidas árvores SVG individuais das bancadas (unificadas na Árvore da Alma)
     - Removidos vínculos com Relógio complexo, Oficina do jogador e Dados digitais
     - Adicionado padrão unificado "Êxito / Fracasso" para dados físicos
     - Mantido stub seguro `registerSvgRenderer` para retrocompatibilidade
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;
  let storeListenersBound = false;
  let activeBenchId = "forja";
  const renderers = {};
  const logs = [];

  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getHubData()  { return global.LIVRO_ALMA_BANCADAS || null; }
  function getVenApi()   { return global.LIVRO_ALMA_VENENOS || null; }

  function ico(name, size) {
    if (global.LIVRO_ALMA_ICONS && typeof global.LIVRO_ALMA_ICONS.get === "function") {
      return global.LIVRO_ALMA_ICONS.get(name, { size: size || 14 });
    }
    return "";
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function trunc(str, maxLen) {
    const s = String(str || "").trim();
    return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
  }

  function fmtPo(val) {
    const econ = getEconomy();
    if (econ && typeof econ.formatPo === "function") return econ.formatPo(val);
    const cp = Math.round((Number(val) || 0) * 100);
    if (!Number.isFinite(cp) || cp === 0) return "0 po";
    const abs = Math.abs(cp);
    const po = Math.floor(abs / 100);
    const rem = abs % 100;
    const pp = Math.floor(rem / 10);
    const pc = rem % 10;
    const parts = [];
    if (po > 0) parts.push(`${po.toLocaleString("pt-BR")} po`);
    if (pp > 0) parts.push(`${pp} pp`);
    if (pc > 0) parts.push(`${pc} pc`);
    return (cp < 0 ? "−" : "") + (parts.length <= 2 ? parts.join(" e ") : `${parts[0]}, ${parts[1]} e ${parts[2]}`);
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function hasFeat(prof, featIdOrName) {
    if (!prof || !prof.character || !Array.isArray(prof.character.feats)) return false;
    const target = norm(featIdOrName);
    return prof.character.feats.some((f) => {
      if (!f) return false;
      if (typeof f === "string") return norm(f) === target;
      return norm(f.id) === target || norm(f.name) === target;
    });
  }

  function spendGold(amountPo, prof, reason, label) {
    const econ = getEconomy();
    if (econ && typeof econ.spendMoney === "function") {
      return econ.spendMoney(amountPo, "po", { profile: prof, reason: reason || "bancada:spend", label: label || "Compra na Bancada" });
    }
    const st = getStore();
    if (st && typeof st.spendMoney === "function") {
      return st.spendMoney(amountPo, "po", { profile: prof, reason: reason || "bancada:spend" });
    }
    return { ok: false, reason: "Motor econômico indisponível." };
  }

  function addItem(itemSpec, prof) {
    const inv = global.LIVRO_ALMA_INVENTARIO;
    if (inv && typeof inv.addItem === "function") return inv.addItem(itemSpec, prof);
    const st = getStore();
    if (st && typeof st.addItemToInventory === "function") {
      const r = st.addItemToInventory(itemSpec, prof);
      return r && r.ok !== false ? (r.item || r) : null;
    }
    return null;
  }

  function bindSearchKeepFocus(container, selector, setterFn, prof) {
    if (!container) return;
    const inp = container.querySelector(selector);
    if (!inp) return;
    inp.oninput = (e) => {
      const pos = e.target.selectionStart;
      setterFn(e.target.value);
      render(prof);
      const again = global.document.querySelector(selector);
      if (again) {
        again.focus();
        try { again.setSelectionRange(pos, pos); } catch (_) {}
      }
    };
  }

  function openQrScanner() {
    if (global.LIVRO_ALMA_CLOUD && typeof global.LIVRO_ALMA_CLOUD.openInboxModal === "function") {
      playSfx("click");
      global.LIVRO_ALMA_CLOUD.openInboxModal();
    } else {
      toast("Caixa de Entregas Online indisponível.");
    }
  }

  /**
   * Helper padrão editorial para testes presenciais nas 9 Bancadas:
   * Exibe a CD e os botões "Êxito" e "Fracasso" para o jogador clicar
   * após rolar o dado físico na mesa.
   */
  function renderOutcomeButtons(cfg) {
    const o = cfg || {};
    const dis = o.disabled ? "disabled" : "";
    const okLabel = o.successLabel || "Êxito";
    const failLabel = o.failLabel || "Fracasso";
    const okAttr = o.successAttr || "";
    const failAttr = o.failAttr || "";
    const dcBadge = o.dcText ? `<span class="badge badge-steel">${esc(o.dcText)}</span>` : "";

    return `
      <div class="la-card-footer-split" style="margin-top:0.45rem;">
        <div class="la-bar-left">
          ${dcBadge || `<span class="muted-note" style="font-size:0.75rem;">Resultado do teste</span>`}
        </div>
        <div class="la-bar-right">
          <button type="button" class="btn btn-emerald btn-sm" ${okAttr} ${dis}>${ico("check", 13)} ${esc(okLabel)}</button>
          <button type="button" class="btn btn-wax btn-sm" ${failAttr} ${dis}>${esc(failLabel)}</button>
        </div>
      </div>`;
  }

  function renderLogBox() {
    const el = global.document.getElementById("bancada-log");
    if (!el) return;
    el.classList.add("no-glossary");
    if (!logs.length) {
      el.innerHTML = `<div class="muted-note">Nenhuma operação registrada nesta sessão de bancada.</div>`;
      return;
    }
    el.innerHTML = logs
      .map((entry) => `<div class="log-entry ${entry.cls}"><small class="muted-note">[${entry.time}]</small> ${entry.html}</div>`)
      .join("");
  }

  function appendLog(html, cls) {
    logs.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html,
      cls: cls || ""
    });
    if (logs.length > 40) logs.length = 40;
    renderLogBox();
  }

  function clearLog() {
    logs.length = 0;
    renderLogBox();
  }

  function renderLockNotice(access) {
    if (!access || access.ok) return "";
    const msg = Array.isArray(access.reasons) && access.reasons.length
      ? access.reasons.join(" • ")
      : "Requer proficiência e posse física acessível da ferramenta no Inventário.";

    return `
      <div class="lock-notice" style="margin-bottom:0.55rem;">
        <div class="la-split-bar">
          <div class="la-bar-left" style="flex:1 1 240px;">
            <strong style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("lock", 14)} Trava Dupla Ativa:</strong>
            <span>${esc(msg)}</span>
          </div>
          <div class="la-bar-right">
            ${!access.hasPhys ? `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="inv">${ico("bag", 13)} Abrir Mochila</button>` : ""}
            ${!access.hasProf ? `<button type="button" class="btn btn-ink btn-sm" data-bench-nav="jornada">${ico("anvil", 13)} Ver Proficiências</button>` : ""}
          </div>
        </div>
      </div>`;
  }

  function bindShortcuts(container) {
    if (!container) return;
    container.querySelectorAll("[data-bench-nav]").forEach((btn) => {
      btn.onclick = () => {
        const dest = btn.dataset.benchNav;
        const sh = getShell();
        if (!sh) return;
        if (dest === "inv") {
          sh.switchView("view-ficha");
          sh.switchFichaSub("sub-ficha-inventario");
        } else if (dest === "jornada") {
          sh.switchView("view-ficha");
          sh.switchFichaSub("sub-ficha-jornada");
        } else if (dest === "qr") {
          openQrScanner();
        }
      };
    });
  }

  function registerRenderer(benchId, renderFn) {
    if (!benchId || typeof renderFn !== "function") return;
    renderers[String(benchId).trim().toLowerCase()] = renderFn;
  }

  // Stub de compatibilidade para módulos de bancada ainda em transição
  function registerSvgRenderer() {}

  function setActiveBench(benchId) {
    activeBenchId = String(benchId || "forja").trim().toLowerCase();
    render();
  }

  function refreshAll(prof) {
    const st = getStore();
    const sh = getShell();
    if (st && prof && typeof st.evaluateBloomUnlocks === "function") {
      st.evaluateBloomUnlocks(prof, { silent: false });
    }
    if (sh) sh.renderHeaderAndChrome();
    render(prof);
  }

  function render(profOverride) {
    const st = getStore();
    const hubData = getHubData();
    const venApi = getVenApi();
    const prof = profOverride || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);

    const leftEl = global.document.getElementById("bancada-left-panel");
    const rightEl = global.document.getElementById("bancada-right-panel");
    const rightTitleEl = global.document.getElementById("bancada-right-title");
    const profBadge = global.document.getElementById("bancada-prof-badge");
    const btnVen = global.document.getElementById("btn-ban-venenos");
    if (!leftEl || !rightEl) return;

    // Remove eventual resquício de palco SVG antigo
    const oldSvg = global.document.getElementById("bancada-svg-stage");
    if (oldSvg) oldSvg.remove();
    const oldSwitch = global.document.getElementById("bancada-mode-switch-wrap");
    if (oldSwitch) oldSwitch.remove();
    if (leftEl.parentElement) leftEl.parentElement.classList.remove("hidden");

    if (!prof || !prof.character) {
      leftEl.innerHTML = `<div class="muted-note">Selecione ou crie um personagem no Capítulo 0 para operar as Bancadas.</div>`;
      rightEl.innerHTML = "";
      if (profBadge) { profBadge.className = "badge badge-ink"; profBadge.textContent = "Sem personagem"; }
      renderLogBox();
      return;
    }

    const prereq = global.LIVRO_ALMA_PREREQ || null;
    const allBtns = Array.from(global.document.querySelectorAll("#bancada-tabs [data-bancada]"));
    const unlockedIds = [];

    allBtns.forEach((btn) => {
      const bid = btn.dataset.bancada;
      let isUnlocked = false;
      if (prereq && typeof prereq.checkWorkbenchAccess === "function") {
        const res = prereq.checkWorkbenchAccess(bid, prof, { ignoreGmBypass: true });
        isUnlocked = Boolean(res && res.ok);
      } else if (hubData && typeof hubData.checkBenchAccess === "function") {
        const res = hubData.checkBenchAccess(bid, prof, { respectGm: false });
        isUnlocked = Boolean(res && res.ok);
      }
      if (!isUnlocked && prereq && typeof prereq.hasGmOverride === "function" && prereq.hasGmOverride(prof, `bancada:${bid}`)) {
        isUnlocked = true;
      }
      btn.classList.toggle("hidden", !isUnlocked);
      if (isUnlocked) unlockedIds.push(bid);
    });

    if (!unlockedIds.length) {
      leftEl.innerHTML = `
        <div class="lock-notice">
          <strong>Nenhuma bancada desbloqueada ainda.</strong>
          <p class="muted-note" style="margin:0.35rem 0 0;">Para liberar uma bancada, adquira proficiência na ferramenta correspondente e mantenha o kit físico acessível na sua Mochila.</p>
          <div class="inline-controls wrap" style="margin-top:0.55rem;">
            <button type="button" class="btn btn-gold btn-sm" data-bench-nav="inv">${ico("bag", 13)} Abrir Mochila</button>
            <button type="button" class="btn btn-ink btn-sm" data-bench-nav="jornada">${ico("anvil", 13)} Ver Proficiências</button>
          </div>
        </div>`;
      rightEl.innerHTML = "";
      if (rightTitleEl) rightTitleEl.textContent = "Bancadas";
      if (profBadge) { profBadge.className = "badge badge-wax"; profBadge.textContent = "Bloqueado"; }
      bindShortcuts(leftEl);
      renderLogBox();
      return;
    }

    if (!unlockedIds.includes(activeBenchId)) {
      activeBenchId = unlockedIds[0];
    }

    allBtns.forEach((btn) => {
      const bid = btn.dataset.bancada;
      const unlocked = unlockedIds.includes(bid);
      btn.classList.toggle("active", unlocked && bid === activeBenchId);
      btn.title = unlocked ? "Bancada desbloqueada (Kit + Proficiência OK)" : "Bancada bloqueada";
    });

    const access = (hubData && typeof hubData.checkBenchAccess === "function")
      ? hubData.checkBenchAccess(activeBenchId, prof, { respectGm: false })
      : { ok: true, hasProf: true, hasPhys: true, reasons: [] };

    if (profBadge) {
      profBadge.className = `badge ${access.ok ? (access.bypassedByGm ? "badge-gold" : "badge-emerald") : "badge-wax"}`;
      profBadge.textContent = access.ok
        ? (access.bypassedByGm ? "Liberado pelo Mestre" : "Kit & Proficiência OK")
        : "Trava Dupla Pendente";
    }

    const fn = renderers[activeBenchId];
    if (typeof fn === "function") {
      fn({ prof, access, leftEl, rightEl, rightTitleEl, hub: API });
      bindShortcuts(leftEl);
      bindShortcuts(rightEl);
      enhanceScope(leftEl);
      enhanceScope(rightEl);
    } else {
      leftEl.innerHTML = `<div class="muted-note">Módulo de interface da bancada <strong>${esc(activeBenchId)}</strong> ainda não carregado.</div>`;
      rightEl.innerHTML = "";
    }

    renderLogBox();
  }

  function init(shell) {
    if (initialized) return;
    shellRef = shell || global.LIVRO_ALMA_SHELL || null;
    initialized = true;

    global.document.querySelectorAll("#bancada-tabs [data-bancada]").forEach((btn) => {
      btn.onclick = () => {
        activeBenchId = btn.dataset.bancada;
        playSfx("click");
        render();
      };
    });

    const btnClr = global.document.getElementById("btn-clear-bancada-log");
    if (btnClr) btnClr.onclick = () => { playSfx("click"); clearLog(); };

    const st = getStore();
    if (!storeListenersBound && st && typeof st.on === "function") {
      storeListenersBound = true;
      ["gm:changed", "inventory:changed", "economy:changed", "recipe:learned"].forEach((evName) => {
        st.on(evName, () => {
          const sh = getShell();
          if (sh && sh.getActiveView && sh.getActiveView() === "view-ficha" &&
              sh.getActiveFichaSub && sh.getActiveFichaSub() === "sub-arsenal-bancada") {
            render();
          }
        });
      });
    }
  }

  const API = {
    init,
    render,
    registerRenderer,
    registerSvgRenderer,
    setActiveBench,
    getActiveBench: () => activeBenchId,
    isSvgMode: () => false,
    switchGlobalLayout: () => {},
    renderOutcomeButtons,
    appendLog,
    clearLog,
    renderLockNotice,
    bindShortcuts,
    bindSearchKeepFocus,
    openQrScanner,
    advanceCraftHours: () => null,
    recordCraftRoll: () => {},
    enhanceScope,
    refreshAll,
    hasFeat,
    spendGold,
    addItem,
    ico,
    esc,
    norm,
    trunc,
    fmtPo,
    playSfx,
    toast,
    isGm
  };

  global.LIVRO_ALMA_BANCADAS_UI = API;
})(window);
