/* ============================================================================
   LIVRO DA ALMA v6.0 — LOTE 3, ENTREGA 3.7B: HUB UI DAS 6 BANCADAS
   Arquivo: js/ui/bancadas/hub-bancadas.js
   Exportação Global: window.LIVRO_ALMA_BANCADAS_UI
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/core/svg-tree-engine.js (LIVRO_ALMA_SVG_TREE)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
   Novidades v6.0 (Lote 3 — Item 33):
     - Atalho direto "⏳ Relógio" e integração de tempo (`advanceCraftHours`)
       para sincronizar preparos com validade 24h e Oficina NPC
     - Glossário Vivo clicável automático nos painéis das 6 Bancadas
     - Ponte `recordCraftRoll()` para auditar testes de ofício na Central 5.5e
     - Atualização reativa ao receber kits/ramos/QR ou alterar Modo Mestre
   ============================================================================ */

(function (global) {
  "use strict";

  let shellRef = null;
  let initialized = false;
  let storeListenersBound = false;
  let activeBenchId = "forja";
  const renderers = {};
  const svgRenderers = {};
  const logs = [];

  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getSvgTree()  { return global.LIVRO_ALMA_SVG_TREE || null; }
  function getShell()    { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getHubData()  { return global.LIVRO_ALMA_BANCADAS || null; }
  function getVenApi()   { return global.LIVRO_ALMA_VENENOS || null; }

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
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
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

  function isSvgMode() {
    const sh = getShell();
    if (sh && typeof sh.getTreeLayout === "function") return sh.getTreeLayout() === "arvore";
    return true;
  }

  function switchGlobalLayout(mode) {
    const sh = getShell();
    if (sh && typeof sh.setTreeLayout === "function") {
      sh.setTreeLayout(mode, { silent: false });
      return;
    }
    playSfx("click");
    render();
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

  function advanceCraftHours(hours, reason) {
    const timeApi = getTime();
    const h = Math.max(0, Number(hours) || 0);
    if (!timeApi || typeof timeApi.advanceHours !== "function" || h <= 0) return null;
    const res = timeApi.advanceHours(h, { reason: reason || `bancada:${activeBenchId}`, isTravel: false });
    const sh = getShell();
    if (sh) sh.renderHeaderAndChrome();
    return res;
  }

  function recordCraftRoll(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function" && payload) {
      dice.recordExternalRoll(Object.assign({ source: `Bancada (${activeBenchId})` }, payload));
    }
  }

  function openTimeModal() {
    const sh = getShell();
    if (sh && typeof sh.openTimeModal === "function") {
      playSfx("click");
      sh.openTimeModal();
      return;
    }
    const timeApi = getTime();
    if (timeApi && typeof timeApi.openModal === "function") {
      playSfx("click");
      timeApi.openModal();
    }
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
    const qr = getQr();
    if (qr && typeof qr.openScannerModal === "function") {
      playSfx("click");
      qr.openScannerModal();
    } else {
      toast("⚠️ Motor QR indisponível.");
    }
  }

  function ensureSvgStageEl() {
    let stage = global.document.getElementById("bancada-svg-stage");
    if (stage) return stage;
    const leftEl = global.document.getElementById("bancada-left-panel");
    const gridWrap = leftEl && leftEl.parentElement;
    if (!gridWrap || !gridWrap.parentElement) return null;
    stage = global.document.createElement("div");
    stage.id = "bancada-svg-stage";
    stage.style.marginTop = "0.55rem";
    gridWrap.parentElement.insertBefore(stage, gridWrap);
    return stage;
  }

  function ensureModeToggleInHeader() {
    const badge = global.document.getElementById("bancada-prof-badge");
    if (!badge || !badge.parentElement) return;
    let wrap = global.document.getElementById("bancada-mode-switch-wrap");
    if (!wrap) {
      wrap = global.document.createElement("div");
      wrap.id = "bancada-mode-switch-wrap";
      wrap.className = "inline-controls wrap";
      wrap.style.marginLeft = "auto";
      badge.parentElement.insertBefore(wrap, badge);
    }
    const svgOn = isSvgMode();
    wrap.innerHTML = `
      <div class="segmented">
        <button type="button" class="seg-btn ${svgOn ? "active" : ""}" data-ban-layout="arvore">🌳 Árvore SVG</button>
        <button type="button" class="seg-btn ${!svgOn ? "active" : ""}" data-ban-layout="lista">📋 Blocos</button>
      </div>
      <button type="button" id="btn-ban-quick-time" class="btn btn-ink btn-sm" title="Abrir Relógio, Descansos & Fila da Oficina NPC">⏳ Relógio</button>`;
    wrap.querySelectorAll("[data-ban-layout]").forEach((b) => {
      b.onclick = () => switchGlobalLayout(b.dataset.banLayout);
    });
    const bTime = wrap.querySelector("#btn-ban-quick-time");
    if (bTime) bTime.onclick = () => openTimeModal();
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
      : "Requer proficiência e posse física da ferramenta no Inventário.";

    return `
      <div class="lock-notice" style="margin-bottom:0.55rem;">
        <strong>🔒 Trava Dupla Ativa:</strong> ${esc(msg)}
        <div class="inline-controls wrap" style="margin-top:0.35rem;">
          ${!access.hasPhys ? `<button type="button" class="btn btn-gold btn-sm" data-bench-nav="inv">🎒 Abrir Inventário / Mercado</button>` : ""}
          ${!access.hasProf ? `<button type="button" class="btn btn-ink btn-sm" data-bench-nav="jornada">🛠️ Ver Proficiências</button>` : ""}
          <button type="button" class="btn btn-ink btn-sm" data-bench-nav="oficina">🔨 Oficina NPC</button>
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
        } else if (dest === "qr") {
          openQrScanner();
        } else if (dest === "time") {
          openTimeModal();
        }
      };
    });
  }

  function registerRenderer(benchId, renderFn) {
    if (!benchId || typeof renderFn !== "function") return;
    renderers[String(benchId).trim().toLowerCase()] = renderFn;
  }

  function registerSvgRenderer(benchId, svgRenderFn) {
    if (!benchId || typeof svgRenderFn !== "function") return;
    svgRenderers[String(benchId).trim().toLowerCase()] = svgRenderFn;
  }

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

    const twoColWrap = leftEl.parentElement;
    const svgStage = ensureSvgStageEl();
    ensureModeToggleInHeader();

    if (!prof || !prof.character) {
      if (svgStage) { svgStage.innerHTML = ""; svgStage.classList.add("hidden"); }
      if (twoColWrap) twoColWrap.classList.remove("hidden");
      leftEl.innerHTML = `<div class="muted-note">Selecione ou crie um personagem no Capítulo 0 para operar as 6 Bancadas.</div>`;
      rightEl.innerHTML = "";
      if (profBadge) { profBadge.className = "badge badge-ink"; profBadge.textContent = "Sem personagem"; }
      renderLogBox();
      return;
    }

    const gm = isGm();
    const showVen = gm || Boolean(venApi && typeof venApi.hasPoisonerProficiency === "function" && venApi.hasPoisonerProficiency(prof));
    if (btnVen) btnVen.classList.toggle("hidden", !showVen);
    if (activeBenchId === "venenos" && !showVen) activeBenchId = "forja";

    global.document.querySelectorAll("#bancada-tabs [data-bancada]").forEach((btn) => {
      const bid = btn.dataset.bancada;
      btn.classList.toggle("active", bid === activeBenchId);
      if (hubData && typeof hubData.checkBenchAccess === "function") {
        const chk = hubData.checkBenchAccess(bid, prof);
        btn.title = chk.ok ? "Bancada liberada (Kit + Proficiência OK)" : (chk.reasons || []).join(" • ");
      }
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

    const svgFn = svgRenderers[activeBenchId];
    const useSvg = isSvgMode() && Boolean(getSvgTree()) && typeof svgFn === "function" && Boolean(svgStage);

    if (useSvg) {
      if (twoColWrap) twoColWrap.classList.add("hidden");
      svgStage.classList.remove("hidden");
      svgFn({
        prof,
        access,
        stageEl: svgStage,
        svgEngine: getSvgTree(),
        hub: API
      });
      bindShortcuts(svgStage);
      enhanceScope(svgStage);
    } else {
      if (svgStage) { svgStage.innerHTML = ""; svgStage.classList.add("hidden"); }
      if (twoColWrap) twoColWrap.classList.remove("hidden");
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
      ["gm:changed", "inventory:changed", "economy:changed", "time:changed"].forEach((evName) => {
        st.on(evName, () => {
          const sh = getShell();
          if (sh && sh.getActiveView && sh.getActiveView() === "view-arsenal" &&
              sh.getActiveArsenalSub && sh.getActiveArsenalSub() === "sub-arsenal-bancada") {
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
    isSvgMode,
    switchGlobalLayout,
    appendLog,
    clearLog,
    renderLockNotice,
    bindShortcuts,
    bindSearchKeepFocus,
    openQrScanner,
    openTimeModal,
    advanceCraftHours,
    recordCraftRoll,
    enhanceScope,
    refreshAll,
    hasFeat,
    spendGold,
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
