/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 8, ENTREGA 101: HUB UI DAS 6 BANCADAS
   Arquivo: js/ui/bancadas/hub-bancadas.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Responsabilidades (Fix B7.4):
     - Coordenar a sub-aba `#sub-arsenal-bancada` e despachar a renderização
       para os 6 módulos UI dedicados (`forja`, `herbalismo`, `venenos`,
       `bombas`, `cozinha`, `artifice`)
     - Centralizar o Diário da Bancada (`#bancada-log`), avisos de Trava Dupla,
       atalhos para Inventário/Jornada/Oficina e helpers compartilhados
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;
  let activeBenchId = "forja";
  const renderers = {};
  const logs = [];

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getHubData() { return global.LIVRO_ALMA_BANCADAS || null; }
  function getVenApi()  { return global.LIVRO_ALMA_VENENOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtPo(val) {
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function renderLogBox() {
    const el = global.document.getElementById("bancada-log");
    if (!el) return;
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
    if (logs.length > 35) logs.length = 35;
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
      : "Requer proficiência e posse física da ferramenta no Inventário.";

    return `
      <div class="lock-notice" style="margin-bottom:0.55rem;">
        <strong>🔒 Trava Dupla Ativa:</strong> ${esc(msg)}
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          ${!access.hasPhys ? `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="inv">🎒 Adicionar Kit no Inventário</button>` : ""}
          ${!access.hasProf ? `<button type="button" class="btn btn-ink btn-sm" data-bench-nav="jornada">🛠️ Ver Proficiências</button>` : ""}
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
        if (dest === "oficina") {
          sh.switchView("view-oficina");
        } else if (dest === "inv") {
          sh.switchView("view-ficha");
          sh.switchFichaSub("sub-ficha-inventario");
        } else if (dest === "jornada") {
          sh.switchView("view-ficha");
          sh.switchFichaSub("sub-ficha-jornada");
        }
      };
    });
  }

  function registerRenderer(benchId, renderFn) {
    if (!benchId || typeof renderFn !== "function") return;
    renderers[String(benchId).trim().toLowerCase()] = renderFn;
  }

  function setActiveBench(benchId) {
    activeBenchId = String(benchId || "forja").trim().toLowerCase();
    render();
  }

  function refreshAll(prof) {
    const sh = getShell();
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

    if (!prof || !prof.character) {
      leftEl.innerHTML = `<div class="muted-note">Selecione ou crie um personagem no Capítulo 0 para operar as 6 Bancadas.</div>`;
      rightEl.innerHTML = "";
      if (profBadge) {
        profBadge.className = "badge badge-ink";
        profBadge.textContent = "Sem personagem";
      }
      renderLogBox();
      return;
    }

    const gm = isGm();
    const showVen = gm || Boolean(venApi && typeof venApi.hasPoisonerProficiency === "function" && venApi.hasPoisonerProficiency(prof));
    if (btnVen) btnVen.classList.toggle("hidden", !showVen);
    if (activeBenchId === "venenos" && !showVen) activeBenchId = "forja";

    global.document.querySelectorAll("#bancada-tabs [data-bancada]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bancada === activeBenchId);
    });

    const access = (hubData && typeof hubData.checkBenchAccess === "function")
      ? hubData.checkBenchAccess(activeBenchId, prof)
      : { ok: false, hasProf: false, hasPhys: false, reasons: ["Registrador de bancadas não carregado."] };

    if (profBadge) {
      profBadge.className = `badge ${access.ok ? (access.bypassedByGm ? "badge-gold" : "badge-emerald") : "badge-wax"}`;
      profBadge.textContent = access.ok
        ? (access.bypassedByGm ? "👑 Liberado (Mestre)" : "✓ Kit & Proficiência OK")
        : "🔒 Trava Dupla Pendente";
    }

    const fn = renderers[activeBenchId];
    if (typeof fn === "function") {
      fn({
        prof,
        access,
        leftEl,
        rightEl,
        rightTitleEl,
        hub: API
      });
      bindShortcuts(leftEl);
      bindShortcuts(rightEl);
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
  }

  const API = {
    init,
    render,
    registerRenderer,
    setActiveBench,
    getActiveBench: () => activeBenchId,
    appendLog,
    clearLog,
    renderLockNotice,
    bindShortcuts,
    refreshAll,
    esc,
    fmtPo,
    playSfx,
    toast,
    isGm
  };

  global.LIVRO_ALMA_BANCADAS_UI = API;
})(window);
