/* ============================================================================
   LIVRO DA ALMA v8.11.0 — MOTOR MOBILE, TABLET & PWA NATIVO
   Arquivo: js/core/touch-pwa-engine.js
   Exportação Global: window.LIVRO_ALMA_TOUCH

   Cobertura completa para Celular E Tablet (mesmo em aparência Desktop):
     1. Botão Voltar Inteligente (History API: fecha overlays -> volta abas -> confirma saída)
     2. Gestos Naturais: Swipe horizontal entre sub-abas + Pull-to-Dismiss em gavetas/modais
     3. Toque Longo Acelerado (Long-Press Repeat) em PV e contadores
     4. Screen Wake Lock API (manual + automático no Modo Combate + reaquisição ao voltar)
     5. Armazenamento Persistente (navigator.storage.persist)
     6. Feedback Háptico Tátil (navigator.vibrate) + Sacudir para Rolar Dados (DeviceMotion)
     7. PWA Completo: Install Prompt (Android/Desktop + Guia iOS), Atalhos (?shortcut=),
        theme-color camaleônico, indicador discreto de modo offline
     8. Memória de Rolagem por Aba, Botão Voltar ao Topo, Modo Canhoto/Destro,
        Teclado Numérico (inputmode) e proteção anti-zoom / anti-pull-to-refresh
   ============================================================================ */

(function (global) {
  "use strict";

  const PREFS_KEY = "LIVRO_ALMA_TOUCH_PREFS_V1";

  const DEFAULT_PREFS = {
    hapticsEnabled: true,
    swipeTabsEnabled: true,
    pullDismissEnabled: true,
    longPressEnabled: true,
    autoWakeInCombat: true,
    manualWakeLock: false,
    shakeToRoll: false,
    handedness: "right", // "right" | "left"
    scrollMemoryEnabled: true,
    thumbToolsEnabled: true
  };

  const state = {
    booted: false,
    shell: null,
    prefs: Object.assign({}, DEFAULT_PREFS),
    // Device detection
    isTouchDevice: false,
    deviceClass: "desktop", // "phone" | "tablet" | "desktop"
    isIOS: false,
    isStandalone: false,
    // History / Smart Back Button
    navStack: [],
    suppressHistoryPush: false,
    exitArmed: false,
    exitArmTimer: null,
    historyInitialized: false,
    // Scroll memory per route key
    scrollPositions: {},
    currentRouteKey: "view-home",
    // Wake Lock
    wakeLockSentinel: null,
    wakeLockActive: false,
    // Persistent storage
    storagePersisted: null,
    // PWA Install
    deferredInstallPrompt: null,
    // Offline
    isOnline: typeof global.navigator !== "undefined" ? global.navigator.onLine !== false : true,
    // Shake-to-roll
    shakeBound: false,
    lastShakeAt: 0,
    lastAccel: null,
    // Dice wrapper flag
    diceWrapped: false,
    // Floating thumb bar elements
    thumbBarEl: null,
    offlineBarEl: null
  };

  /* --------------------------------------------------------------------------
     1. PREFERÊNCIAS & DETECÇÃO DE DISPOSITIVO (CELULAR + TABLET + DESKTOP)
     -------------------------------------------------------------------------- */
  function loadPrefs() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.prefs = Object.assign({}, DEFAULT_PREFS, parsed);
        }
      }
    } catch (_) {
      state.prefs = Object.assign({}, DEFAULT_PREFS);
    }
    if (state.prefs.handedness !== "left" && state.prefs.handedness !== "right") {
      state.prefs.handedness = "right";
    }
  }

  function savePrefs() {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(PREFS_KEY, JSON.stringify(state.prefs));
      }
    } catch (_) {}
  }

  function detectDeviceCapabilities() {
    const nav = global.navigator || {};
    const ua = String(nav.userAgent || "").toLowerCase();
    const maxTouch = Number(nav.maxTouchPoints || 0);
    const coarse = Boolean(global.matchMedia && global.matchMedia("(pointer: coarse)").matches);
    const noHover = Boolean(global.matchMedia && global.matchMedia("(hover: none)").matches);

    state.isTouchDevice = Boolean(("ontouchstart" in global) || maxTouch > 0 || coarse || noHover);
    state.isIOS = /iphone|ipad|ipod/.test(ua) || (ua.includes("macintosh") && maxTouch > 1);
    state.isStandalone = Boolean(
      (global.matchMedia && global.matchMedia("(display-mode: standalone)").matches) ||
      (global.matchMedia && global.matchMedia("(display-mode: fullscreen)").matches) ||
      nav.standalone === true
    );

    const root = global.document && global.document.documentElement;
    const resolved = (root && root.dataset.layoutResolved) || ((global.innerWidth || 1024) <= 700 ? "mobile" : "desktop");
    if (resolved === "mobile") {
      state.deviceClass = "phone";
    } else if (state.isTouchDevice) {
      state.deviceClass = "tablet";
    } else {
      state.deviceClass = "desktop";
    }

    if (root) {
      root.dataset.touchDevice = state.isTouchDevice ? "true" : "false";
      root.dataset.deviceClass = state.deviceClass;
      root.dataset.handedness = state.prefs.handedness;
      root.dataset.standalone = state.isStandalone ? "true" : "false";
      root.dataset.offline = state.isOnline ? "false" : "true";
      root.dataset.wakeLock = state.wakeLockActive ? "on" : "off";
    }
  }

  /* --------------------------------------------------------------------------
     2. FEEDBACK HÁPTICO TÁTIL (navigator.vibrate)
     -------------------------------------------------------------------------- */
  const HAPTIC_PATTERNS = {
    tap: 10,
    hp: 14,
    cast: [14, 28, 22],
    roll: [12, 22, 12, 22, 18],
    crit: [22, 38, 28, 38, 46],
    fumble: [65, 35, 65],
    warn: [24, 30, 24],
    levelup: [18, 32, 24, 32, 42]
  };

  function isReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function haptic(patternName) {
    if (!state.prefs.hapticsEnabled) return false;
    if (isReducedMotion()) return false;
    const nav = global.navigator;
    if (!nav || typeof nav.vibrate !== "function") return false;
    const pat = HAPTIC_PATTERNS[patternName] || HAPTIC_PATTERNS.tap;
    try {
      return nav.vibrate(pat);
    } catch (_) {
      return false;
    }
  }

  /* --------------------------------------------------------------------------
     3. SCREEN WAKE LOCK API (TELA SEMPRE ACESA NA MESA)
     -------------------------------------------------------------------------- */
  function isWakeLockSupported() {
    return Boolean(global.navigator && global.navigator.wakeLock && typeof global.navigator.wakeLock.request === "function");
  }

  function shouldHoldWakeLock() {
    if (state.prefs.manualWakeLock) return true;
    if (!state.prefs.autoWakeInCombat) return false;
    const root = global.document && global.document.documentElement;
    if (!root) return false;
    const isCombat = root.dataset.combatCompact === "true";
    // Ativa automaticamente em Combate no celular e no tablet (e se o usuário quiser)
    return Boolean(isCombat && (state.isTouchDevice || root.dataset.layoutResolved === "mobile"));
  }

  async function acquireWakeLock() {
    if (!isWakeLockSupported()) return false;
    if (global.document && global.document.visibilityState === "hidden") return false;
    if (state.wakeLockSentinel && !state.wakeLockSentinel.released) {
      state.wakeLockActive = true;
      updateWakeLockUi();
      return true;
    }
    try {
      const sentinel = await global.navigator.wakeLock.request("screen");
      state.wakeLockSentinel = sentinel;
      state.wakeLockActive = true;
      sentinel.addEventListener("release", () => {
        state.wakeLockActive = false;
        state.wakeLockSentinel = null;
        updateWakeLockUi();
      });
      updateWakeLockUi();
      return true;
    } catch (_) {
      state.wakeLockActive = false;
      updateWakeLockUi();
      return false;
    }
  }

  async function releaseWakeLock() {
    if (state.wakeLockSentinel) {
      try {
        await state.wakeLockSentinel.release();
      } catch (_) {}
      state.wakeLockSentinel = null;
    }
    state.wakeLockActive = false;
    updateWakeLockUi();
  }

  function syncWakeLock() {
    if (shouldHoldWakeLock()) {
      acquireWakeLock();
    } else {
      releaseWakeLock();
    }
  }

  async function toggleManualWakeLock(notify) {
    if (!isWakeLockSupported()) {
      if (notify && state.shell) {
        state.shell.toast("Este navegador não suporta bloqueio automático de tela acesa.");
      }
      return false;
    }
    state.prefs.manualWakeLock = !state.prefs.manualWakeLock;
    savePrefs();
    if (state.prefs.manualWakeLock) {
      const ok = await acquireWakeLock();
      haptic("tap");
      if (notify && state.shell) {
        state.shell.toast(ok ? "<strong>Tela Acesa ativada</strong> — o visor não vai apagar durante a sessão." : "Não foi possível manter a tela acesa agora.");
      }
      return ok;
    } else {
      await releaseWakeLock();
      haptic("tap");
      if (notify && state.shell) {
        state.shell.toast("Modo Tela Acesa desativado.");
      }
      return false;
    }
  }

  function updateWakeLockUi() {
    const root = global.document && global.document.documentElement;
    if (root) root.dataset.wakeLock = state.wakeLockActive ? "on" : "off";
    const btnThumbWake = global.document && global.document.getElementById("la-thumb-wake");
    if (btnThumbWake) {
      btnThumbWake.classList.toggle("active", state.wakeLockActive);
      btnThumbWake.title = state.wakeLockActive ? "Tela Acesa: ATIVA (toque para desativar)" : "Manter Tela Acesa na Mesa";
      btnThumbWake.setAttribute("aria-pressed", state.wakeLockActive ? "true" : "false");
    }
  }

  /* --------------------------------------------------------------------------
     4. ARMAZENAMENTO PERSISTENTE (navigator.storage.persist)
     -------------------------------------------------------------------------- */
  async function checkAndRequestPersistentStorage(userTriggered) {
    const storage = global.navigator && global.navigator.storage;
    if (!storage || typeof storage.persisted !== "function") {
      state.storagePersisted = null;
      return null;
    }
    try {
      let persisted = await storage.persisted();
      if (!persisted && typeof storage.persist === "function") {
        persisted = await storage.persist();
      }
      state.storagePersisted = Boolean(persisted);
      if (userTriggered && state.shell) {
        state.shell.toast(
          state.storagePersisted
            ? "<strong>Armazenamento Protegido!</strong> O sistema não apagará suas fichas por falta de espaço."
            : "O navegador manteve o modo padrão. Instale o app na tela inicial para maior proteção."
        );
      }
      return state.storagePersisted;
    } catch (_) {
      return state.storagePersisted;
    }
  }

  /* --------------------------------------------------------------------------
     5. BARRA DE STATUS CAMALEÔNICA (<meta name="theme-color">)
     -------------------------------------------------------------------------- */
  function syncThemeColor() {
    const doc = global.document;
    if (!doc) return;
    let meta = doc.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = doc.createElement("meta");
      meta.name = "theme-color";
      doc.head.appendChild(meta);
    }
    const root = doc.documentElement;
    if (!root) return;

    if (root.dataset.highContrast === "true") {
      meta.setAttribute("content", "#000000");
      return;
    }

    const mode = root.dataset.themeMode || "parchment";
    const tone = root.dataset.themeTone || "light";
    const resolved = root.dataset.layoutResolved || "desktop";

    let color = tone === "dark" ? "#1c1612" : "#e8d7b7";
    try {
      const cs = global.getComputedStyle(root);
      const token = resolved === "mobile"
        ? (cs.getPropertyValue("--la-parch-base") || cs.getPropertyValue("--bg-parchment"))
        : (tone === "dark" ? (cs.getPropertyValue("--la-leather-dark") || "#18110c") : (cs.getPropertyValue("--la-leather-dark") || "#2a1b12"));
      const cleaned = String(token || "").trim();
      if (/^#[0-9a-f]{3,8}$/i.test(cleaned) || /^rgb/i.test(cleaned)) {
        color = cleaned;
      } else if (mode === "night-vellum") {
        color = "#1d1712";
      } else if (mode === "parchment" || mode === "vellum-light") {
        color = resolved === "mobile" ? "#efe2c6" : "#2f2015";
      }
    } catch (_) {}

    meta.setAttribute("content", color);
  }

  /* --------------------------------------------------------------------------
     6. PWA INSTALL PROMPT (ANDROID / DESKTOP + GUIA iOS SAFARI)
     -------------------------------------------------------------------------- */
  function setupInstallListeners() {
    global.addEventListener("beforeinstallprompt", (ev) => {
      ev.preventDefault();
      state.deferredInstallPrompt = ev;
      syncInstallButtons();
    });

    global.addEventListener("appinstalled", () => {
      state.deferredInstallPrompt = null;
      state.isStandalone = true;
      detectDeviceCapabilities();
      syncInstallButtons();
      haptic("levelup");
      if (state.shell) {
        state.shell.toast("<strong>Livro da Alma instalado!</strong> Agora você pode abri-lo direto da tela inicial.");
      }
    });
  }

  function canShowInstallAction() {
    if (state.isStandalone) return false;
    return Boolean(state.deferredInstallPrompt || state.isIOS);
  }

  function openIosInstallGuide() {
    if (!state.shell || typeof state.shell.openDialog !== "function") return;
    const ico = state.shell.ico || (() => "");
    state.shell.openDialog("Instalar no iPhone / iPad", `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.75rem;">
        <div class="parchment-box">
          <p style="margin:0 0 0.55rem; font-size:0.9rem;">
            Para usar o <strong>Livro da Alma</strong> em tela cheia, 100% offline e com ícone próprio no seu iPhone ou iPad:
          </p>
          <ol class="la-ios-steps">
            <li>Toque no botão <strong>Compartilhar</strong> (ícone de quadrado com seta para cima) na barra do Safari.</li>
            <li>Role as opções para baixo e toque em <strong>Adicionar à Tela de Início</strong>.</li>
            <li>Confirme tocando em <strong>Adicionar</strong> no canto superior direito.</li>
          </ol>
        </div>
        <div style="display:flex; justify-content:flex-end;">
          <button type="button" id="btn-ios-guide-ok" class="btn btn-gold btn-sm">${ico("check", 14)} Entendi</button>
        </div>
      </div>
    `, "modal-sm");
    const okBtn = global.document.getElementById("btn-ios-guide-ok");
    if (okBtn) okBtn.onclick = () => state.shell.closeDialog();
  }

  async function promptInstall() {
    haptic("tap");
    if (state.isStandalone) {
      if (state.shell) state.shell.toast("O Livro da Alma já está instalado e rodando como aplicativo.");
      return false;
    }
    if (state.deferredInstallPrompt) {
      try {
        await state.deferredInstallPrompt.prompt();
        const choice = await state.deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          state.deferredInstallPrompt = null;
          syncInstallButtons();
          return true;
        }
      } catch (_) {}
      return false;
    }
    if (state.isIOS) {
      openIosInstallGuide();
      return false;
    }
    if (state.shell) {
      state.shell.toast("Use o menu do navegador (⋮ → <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>).");
    }
    return false;
  }

  function syncInstallButtons() {
    const show = canShowInstallAction();
    const homeBtn = global.document && global.document.getElementById("btn-home-install-pwa");
    if (homeBtn) {
      homeBtn.classList.toggle("hidden", !show);
    }
  }

  /* --------------------------------------------------------------------------
     7. INDICADOR DE CONECTIVIDADE OFFLINE
     -------------------------------------------------------------------------- */
  function ensureOfflineIndicator() {
    const doc = global.document;
    if (!doc || state.offlineBarEl) return;
    const el = doc.createElement("div");
    el.id = "la-offline-chip";
    el.className = "la-offline-chip no-glossary hidden";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML = `<span class="la-offline-label">Modo Offline · Dados salvos localmente</span>`;
    doc.body.appendChild(el);
    state.offlineBarEl = el;
    syncOnlineStatus(false);
  }

  function syncOnlineStatus(notifyChange) {
    state.isOnline = typeof global.navigator !== "undefined" ? global.navigator.onLine !== false : true;
    const root = global.document && global.document.documentElement;
    if (root) root.dataset.offline = state.isOnline ? "false" : "true";
    if (state.offlineBarEl) {
      state.offlineBarEl.classList.toggle("hidden", state.isOnline);
    }
    if (notifyChange && state.shell) {
      if (!state.isOnline) {
        state.shell.toast("<strong>Modo Offline ativo</strong> — todas as suas fichas, magias e regras continuam funcionando normalmente.");
      } else {
        state.shell.toast("Conexão restabelecida.");
      }
    }
  }

  /* --------------------------------------------------------------------------
     8. BOTÃO VOLTAR INTELIGENTE (HISTORY API) + MEMÓRIA DE ROLAGEM
     -------------------------------------------------------------------------- */
  function getCurrentRoute() {
    const sh = state.shell;
    if (!sh) return { view: "view-home", fichaSub: "sub-ficha-status", arsenalSub: "sub-arsenal-reliquias", combatCompact: false };
    const isCombat = Boolean(
      global.LIVRO_ALMA_STATUS &&
      typeof global.LIVRO_ALMA_STATUS.isCombatCompactMode === "function" &&
      global.LIVRO_ALMA_STATUS.isCombatCompactMode()
    );
    return {
      view: sh.getActiveView ? sh.getActiveView() : "view-home",
      fichaSub: sh.getActiveFichaSub ? sh.getActiveFichaSub() : "sub-ficha-status",
      arsenalSub: sh.getActiveArsenalSub ? sh.getActiveArsenalSub() : "sub-arsenal-reliquias",
      combatCompact: Boolean(isCombat)
    };
  }

  function routeToKey(r) {
    if (!r) return "view-home";
    if (r.view === "view-ficha") {
      return `view-ficha:${r.fichaSub || "sub-ficha-status"}:${r.combatCompact ? "combat" : "full"}`;
    }
    if (r.view === "view-arsenal") {
      return `view-arsenal:${r.arsenalSub || "sub-arsenal-reliquias"}`;
    }
    return r.view || "view-home";
  }

  function routesEqual(a, b) {
    if (!a || !b) return false;
    return routeToKey(a) === routeToKey(b);
  }

  function saveCurrentScroll() {
    if (!state.prefs.scrollMemoryEnabled) return;
    if (!state.currentRouteKey) return;
    state.scrollPositions[state.currentRouteKey] = Math.max(0, Math.round(global.scrollY || global.pageYOffset || 0));
  }

  function restoreScrollForRoute(route, instant) {
    if (!state.prefs.scrollMemoryEnabled) return;
    const key = routeToKey(route);
    const saved = state.scrollPositions[key];
    if (typeof saved === "number" && saved > 0) {
      global.requestAnimationFrame(() => {
        global.setTimeout(() => {
          global.scrollTo({ top: saved, behavior: instant ? "auto" : "smooth" });
        }, 40);
      });
    }
  }

  function pushGuardState() {
    if (!global.history || typeof global.history.pushState !== "function") return;
    try {
      global.history.pushState({ laGuard: true, ts: Date.now() }, "", global.location.href);
    } catch (_) {}
  }

  function initHistoryStack() {
    if (state.historyInitialized) return;
    state.historyInitialized = true;
    const cur = getCurrentRoute();
    state.navStack = [cur];
    state.currentRouteKey = routeToKey(cur);

    if (global.history && typeof global.history.replaceState === "function") {
      try {
        global.history.replaceState({ laRoot: true }, "", global.location.href);
        pushGuardState();
      } catch (_) {}
    }

    global.addEventListener("popstate", handlePopState);
  }

  function recordNavigation(nextRoute) {
    const r = nextRoute || getCurrentRoute();
    const nextKey = routeToKey(r);

    // Salva rolagem da tela anterior antes de atualizar a chave
    saveCurrentScroll();
    state.currentRouteKey = nextKey;

    if (state.suppressHistoryPush) {
      syncWakeLock();
      return;
    }

    const top = state.navStack[state.navStack.length - 1];
    if (!routesEqual(top, r)) {
      state.navStack.push(r);
      if (state.navStack.length > 30) state.navStack.shift();
    }

    if (state.exitArmed) {
      state.exitArmed = false;
      if (state.exitArmTimer) global.clearTimeout(state.exitArmTimer);
    }
    syncWakeLock();
    // Se já havia rolagem salva nessa aba (ex: Grimório/Códex), restaura suavemente
    if (state.prefs.scrollMemoryEnabled && typeof state.scrollPositions[nextKey] === "number" && state.scrollPositions[nextKey] > 0) {
      restoreScrollForRoute(r, false);
    }
  }

  function closeTopOverlay() {
    const doc = global.document;
    const sh = state.shell;
    if (!doc) return false;

    // 1. Popover de descanso
    const restPop = doc.querySelector(".la-tb-popover.open");
    if (restPop) {
      restPop.classList.remove("open");
      return true;
    }

    // 2. Popover do glossário flutuante
    const gl = global.LIVRO_ALMA_GLOSSARY_INLINE;
    if (gl && typeof gl.closePopover === "function") {
      const pop = doc.querySelector(".la-gl-popover.open, #la-glossary-popover:not(.hidden), .gl-popover-card");
      if (pop) {
        gl.closePopover();
        return true;
      }
    }

    // 3. Busca Global (Omnibox)
    const sr = global.LIVRO_ALMA_SEARCH;
    if (sr && typeof sr.isOpen === "function" && sr.isOpen() && typeof sr.closeOmnibox === "function") {
      sr.closeOmnibox();
      return true;
    }
    const omniEl = doc.getElementById("la-omnibox-backdrop");
    if (omniEl) {
      omniEl.remove();
      return true;
    }

    // 4. Gaveta de Dados do Mestre
    const dice = global.LIVRO_ALMA_DICE;
    if (dice && typeof dice.isOpen === "function" && dice.isOpen() && typeof dice.closeDrawer === "function") {
      dice.closeDrawer();
      return true;
    }
    const diceEl = doc.getElementById("la-dice-drawer-backdrop");
    if (diceEl) {
      diceEl.remove();
      return true;
    }

    // 5. Modal Universal
    const modalBd = doc.getElementById("app-modal-backdrop");
    if (modalBd && !modalBd.classList.contains("hidden") && sh && typeof sh.closeDialog === "function") {
      sh.closeDialog();
      return true;
    }

    // 6. Gaveta de Detalhes / Menu Rápido / PV / Condições
    if (sh && typeof sh.isDrawerOpen === "function" && sh.isDrawerOpen() && typeof sh.closeDrawer === "function") {
      sh.closeDrawer();
      return true;
    }

    return false;
  }

  function restoreRoute(route) {
    const sh = state.shell;
    if (!sh || !route) return;
    state.suppressHistoryPush = true;
    try {
      if (route.view === "view-ficha") {
        if (route.fichaSub === "sub-ficha-status" && route.combatCompact && typeof sh.openFichaInMode === "function") {
          sh.openFichaInMode(true);
        } else {
          if (sh.getActiveView() !== "view-ficha") sh.switchView("view-ficha");
          if (route.fichaSub && typeof sh.switchFichaSub === "function") {
            sh.switchFichaSub(route.fichaSub);
          }
        }
      } else if (route.view === "view-arsenal") {
        if (sh.getActiveView() !== "view-arsenal") sh.switchView("view-arsenal");
        if (route.arsenalSub && typeof sh.switchArsenalSub === "function") {
          sh.switchArsenalSub(route.arsenalSub);
        }
      } else if (route.view) {
        sh.switchView(route.view);
      }
      state.currentRouteKey = routeToKey(route);
      restoreScrollForRoute(route, true);
    } finally {
      state.suppressHistoryPush = false;
      syncWakeLock();
    }
  }

  function handlePopState() {
    if (state.exitArmed) {
      // Usuário confirmou saída com segundo toque em Voltar
      state.exitArmed = false;
      if (state.exitArmTimer) global.clearTimeout(state.exitArmTimer);
      try { global.history.back(); } catch (_) {}
      return;
    }

    // 1. Primeiro fecha qualquer modal, busca, dados, glossário ou gaveta aberta
    if (closeTopOverlay()) {
      haptic("tap");
      pushGuardState();
      return;
    }

    // 2. Depois volta para a aba/visão anterior na pilha
    if (state.navStack.length > 1) {
      saveCurrentScroll();
      state.navStack.pop();
      const prev = state.navStack[state.navStack.length - 1];
      restoreRoute(prev);
      haptic("tap");
      pushGuardState();
      return;
    }

    // 3. Se não estiver na tela inicial, volta para Status ou Início
    const cur = getCurrentRoute();
    if (cur.view === "view-ficha" && (cur.fichaSub !== "sub-ficha-status" || cur.combatCompact)) {
      const target = { view: "view-ficha", fichaSub: "sub-ficha-status", arsenalSub: cur.arsenalSub, combatCompact: false };
      state.navStack = [target];
      restoreRoute(target);
      haptic("tap");
      pushGuardState();
      return;
    }
    if (cur.view !== "view-home") {
      const homeRoute = { view: "view-home", fichaSub: cur.fichaSub, arsenalSub: cur.arsenalSub, combatCompact: false };
      state.navStack = [homeRoute];
      restoreRoute(homeRoute);
      haptic("tap");
      pushGuardState();
      return;
    }

    // 4. Na tela inicial sem overlays: pede confirmação de duplo toque para sair
    state.exitArmed = true;
    haptic("warn");
    pushGuardState();
    if (state.shell) {
      state.shell.toast("Toque em <strong>Voltar</strong> novamente para sair do Livro da Alma.", 2300);
    }
    if (state.exitArmTimer) global.clearTimeout(state.exitArmTimer);
    state.exitArmTimer = global.setTimeout(() => {
      state.exitArmed = false;
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     9. SWIPE HORIZONTAL ENTRE SUB-ABAS (CELULAR + TABLET)
     -------------------------------------------------------------------------- */
  function isInsideHorizontalScrollOrCanvas(target) {
    let el = target;
    while (el && el !== global.document.body) {
      if (!el.tagName) { el = el.parentElement; continue; }
      const tag = el.tagName.toUpperCase();
      if (tag === "CANVAS" || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "SVG") {
        // Permite swipe em ícones SVG pequenos de botões, bloqueia em SVGs grandes/interativos (ex: mapa/árvore)
        if (tag === "SVG") {
          const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { width: 0 };
          if (rect.width > 64) return true;
        } else {
          return true;
        }
      }
      if (el.classList && (
        el.classList.contains("soul-tree-stage") ||
        el.classList.contains("st-canvas-wrap") ||
        el.classList.contains("la-tree-stage") ||
        el.classList.contains("la-no-swipe") ||
        el.classList.contains("modal-backdrop") ||
        el.classList.contains("la-drawer-backdrop") ||
        el.classList.contains("dice-drawer-backdrop") ||
        el.classList.contains("omni-backdrop")
      )) {
        return true;
      }
      try {
        const cs = global.getComputedStyle(el);
        if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 6) {
          return true;
        }
      } catch (_) {}
      el = el.parentElement;
    }
    return false;
  }

  function hasAnyOverlayOpen() {
    const doc = global.document;
    if (!doc) return false;
    if (doc.querySelector("#la-detail-drawer-backdrop.open")) return true;
    if (doc.querySelector("#app-modal-backdrop:not(.hidden)")) return true;
    if (doc.getElementById("la-dice-drawer-backdrop")) return true;
    if (doc.getElementById("la-omnibox-backdrop")) return true;
    return false;
  }

  function flashSwipeEdge(direction) {
    const doc = global.document;
    if (!doc || isReducedMotion()) return;
    let el = doc.getElementById("la-swipe-edge-hint");
    if (!el) {
      el = doc.createElement("div");
      el.id = "la-swipe-edge-hint";
      el.className = "la-swipe-edge-hint";
      doc.body.appendChild(el);
    }
    el.className = `la-swipe-edge-hint show ${direction === "left" ? "from-right" : "from-left"}`;
    global.setTimeout(() => {
      if (el) el.classList.remove("show");
    }, 240);
  }

  function setupSwipeTabNavigation() {
    const doc = global.document;
    if (!doc) return;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let tracking = false;

    doc.addEventListener("touchstart", (ev) => {
      if (!state.prefs.swipeTabsEnabled) return;
      if (!ev.touches || ev.touches.length !== 1) { tracking = false; return; }
      if (hasAnyOverlayOpen()) { tracking = false; return; }
      if (isInsideHorizontalScrollOrCanvas(ev.target)) { tracking = false; return; }

      const sh = state.shell;
      if (!sh) return;
      const view = sh.getActiveView ? sh.getActiveView() : "";
      if (view !== "view-ficha" && view !== "view-arsenal") { tracking = false; return; }

      // No modo combate compacto do celular não há barra de sub-abas ativa
      const root = doc.documentElement;
      if (view === "view-ficha" && root && root.dataset.combatCompact === "true" && root.dataset.layoutResolved === "mobile") {
        tracking = false;
        return;
      }

      startX = ev.touches[0].clientX;
      startY = ev.touches[0].clientY;
      startT = Date.now();
      tracking = true;
    }, { passive: true });

    doc.addEventListener("touchend", (ev) => {
      if (!tracking) return;
      tracking = false;
      if (!ev.changedTouches || !ev.changedTouches.length) return;
      const dx = ev.changedTouches[0].clientX - startX;
      const dy = ev.changedTouches[0].clientY - startY;
      const dt = Date.now() - startT;

      if (dt > 650) return;
      if (Math.abs(dx) < 64) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.55) return;

      const sh = state.shell;
      if (!sh) return;
      const view = sh.getActiveView ? sh.getActiveView() : "";
      const barSel = view === "view-ficha" ? "#ficha-subtabs .char-subtab" : "#arsenal-subtabs .char-subtab";
      const tabs = Array.from(doc.querySelectorAll(barSel)).filter((btn) => {
        if (btn.classList.contains("hidden") || btn.disabled) return false;
        const cs = global.getComputedStyle(btn);
        return cs.display !== "none" && cs.visibility !== "hidden";
      });
      if (tabs.length < 2) return;

      const activeIdx = tabs.findIndex((b) => b.classList.contains("active"));
      if (activeIdx < 0) return;

      // Swipe para a esquerda (dx < 0) vai para a próxima aba; para a direita vai para a anterior
      const nextIdx = dx < 0 ? activeIdx + 1 : activeIdx - 1;
      if (nextIdx < 0 || nextIdx >= tabs.length) return;

      const targetBtn = tabs[nextIdx];
      haptic("tap");
      flashSwipeEdge(dx < 0 ? "left" : "right");
      if (view === "view-ficha" && targetBtn.dataset.fichaSub && typeof sh.switchFichaSub === "function") {
        sh.switchFichaSub(targetBtn.dataset.fichaSub);
      } else if (view === "view-arsenal" && targetBtn.dataset.arsenalSub && typeof sh.switchArsenalSub === "function") {
        sh.switchArsenalSub(targetBtn.dataset.arsenalSub);
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     10. GAVETAS DESLIZÁVEIS (PULL-TO-DISMISS BOTTOM SHEETS)
     -------------------------------------------------------------------------- */
  function attachPullToDismiss(panelEl, scrollBodyEl, onClose, allowAllViewport) {
    if (!panelEl || panelEl.dataset.laPullBound === "1") return;
    panelEl.dataset.laPullBound = "1";

    let startY = 0;
    let startX = 0;
    let startT = 0;
    let currentDy = 0;
    let dragging = false;

    const canStartDrag = (target) => {
      if (!state.prefs.pullDismissEnabled) return false;
      if (!allowAllViewport && !state.isTouchDevice && global.document.documentElement.dataset.layoutResolved !== "mobile") {
        return false;
      }
      // Sempre permite puxar a partir da alça ou cabeçalho
      const onHandleOrHeader = Boolean(
        target && target.closest && target.closest(".la-drawer-handle, .la-sheet-grabber, .la-drawer-header, .modal-header, .dice-drawer-head, .omni-head")
      );
      if (onHandleOrHeader) return true;
      // Também permite puxar do corpo se já estiver no topo da rolagem (exceto em inputs/sliders)
      if (target && target.closest && target.closest("input, textarea, select, canvas")) return false;
      const sc = scrollBodyEl || panelEl;
      return (sc.scrollTop || 0) <= 2;
    };

    panelEl.addEventListener("touchstart", (ev) => {
      if (!ev.touches || ev.touches.length !== 1) return;
      if (!canStartDrag(ev.target)) return;
      startY = ev.touches[0].clientY;
      startX = ev.touches[0].clientX;
      startT = Date.now();
      currentDy = 0;
      dragging = true;
    }, { passive: true });

    panelEl.addEventListener("touchmove", (ev) => {
      if (!dragging || !ev.touches || !ev.touches.length) return;
      const dy = ev.touches[0].clientY - startY;
      const dx = ev.touches[0].clientX - startX;
      if (dy <= 0) {
        if (currentDy > 0) {
          currentDy = 0;
          panelEl.style.transform = "";
        }
        return;
      }
      if (currentDy === 0 && Math.abs(dx) > dy * 1.1) {
        dragging = false;
        return;
      }
      currentDy = dy;
      panelEl.style.transition = "none";
      panelEl.style.transform = `translateY(${Math.min(dy, 420)}px)`;
    }, { passive: true });

    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      const dt = Math.max(1, Date.now() - startT);
      const velocity = currentDy / dt;
      panelEl.style.transition = "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)";
      if (currentDy >= 92 || (currentDy >= 44 && velocity >= 0.55)) {
        panelEl.style.transform = "translateY(105%)";
        haptic("tap");
        global.setTimeout(() => {
          panelEl.style.transition = "";
          panelEl.style.transform = "";
          if (typeof onClose === "function") onClose();
        }, 160);
      } else {
        panelEl.style.transform = "";
        global.setTimeout(() => {
          panelEl.style.transition = "";
        }, 210);
      }
      currentDy = 0;
    };

    panelEl.addEventListener("touchend", finishDrag, { passive: true });
    panelEl.addEventListener("touchcancel", finishDrag, { passive: true });
  }

  function ensureSheetGrabber(panelEl) {
    if (!panelEl || panelEl.querySelector(".la-drawer-handle, .la-sheet-grabber")) return;
    const handle = global.document.createElement("div");
    handle.className = "la-sheet-grabber";
    handle.setAttribute("aria-hidden", "true");
    panelEl.insertBefore(handle, panelEl.firstChild);
  }

  function setupBottomSheetGestures() {
    const doc = global.document;
    if (!doc) return;

    const detailDrawer = doc.getElementById("la-detail-drawer");
    const detailBody = doc.getElementById("la-drawer-body");
    if (detailDrawer) {
      attachPullToDismiss(detailDrawer, detailBody, () => {
        if (state.shell && typeof state.shell.closeDrawer === "function") state.shell.closeDrawer();
      }, true);
    }

    const modalDialog = doc.getElementById("app-modal-dialog");
    const modalBody = doc.getElementById("app-modal-body");
    if (modalDialog) {
      ensureSheetGrabber(modalDialog);
      attachPullToDismiss(modalDialog, modalBody, () => {
        if (state.shell && typeof state.shell.closeDialog === "function") state.shell.closeDialog();
      }, false);
    }

    // Observa abertura dinâmica da Gaveta de Dados e da Busca Global (Omnibox)
    const mo = new global.MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (!n || n.nodeType !== 1) continue;
          if (n.id === "la-dice-drawer-backdrop") {
            const p = n.querySelector(".dice-drawer-panel");
            const b = n.querySelector(".dice-drawer-body");
            if (p) {
              ensureSheetGrabber(p);
              attachPullToDismiss(p, b, () => {
                if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.closeDrawer === "function") {
                  global.LIVRO_ALMA_DICE.closeDrawer();
                } else {
                  n.remove();
                }
              }, true);
              injectShakeToggleInDiceDrawer(n);
            }
          } else if (n.id === "la-omnibox-backdrop") {
            const p = n.querySelector(".omni-panel, .omni-dialog, .omni-box");
            const b = n.querySelector(".omni-results, #omni-results-list");
            if (p) {
              ensureSheetGrabber(p);
              attachPullToDismiss(p, b, () => {
                if (global.LIVRO_ALMA_SEARCH && typeof global.LIVRO_ALMA_SEARCH.closeOmnibox === "function") {
                  global.LIVRO_ALMA_SEARCH.closeOmnibox();
                } else {
                  n.remove();
                }
              }, false);
            }
          }
        }
      }
    });
    mo.observe(doc.body, { childList: true });
  }

  /* --------------------------------------------------------------------------
     11. TOQUE LONGO ACELERADO (LONG-PRESS REPEAT PARA PV & CONTADORES)
     -------------------------------------------------------------------------- */
  function setupLongPressRepeat() {
    const doc = global.document;
    if (!doc) return;

    let delayTimer = null;
    let repeatTimer = null;
    let activeSelector = null;
    let activeRootSel = null;
    let firedCount = 0;
    let suppressNextClickUntil = 0;

    const clearTimers = () => {
      if (delayTimer) { global.clearTimeout(delayTimer); delayTimer = null; }
      if (repeatTimer) { global.clearTimeout(repeatTimer); repeatTimer = null; }
      if (firedCount > 0) {
        suppressNextClickUntil = Date.now() + 320;
      }
      activeSelector = null;
      activeRootSel = null;
      firedCount = 0;
    };

    const resolveRepeatDescriptor = (el) => {
      if (!el || !el.closest) return null;
      const btn = el.closest("[data-hp-step], [data-dr-hp], [data-la-repeat]");
      if (!btn || btn.disabled) return null;
      if (btn.hasAttribute("data-hp-step")) {
        return { root: "#view-ficha", sel: `[data-hp-step="${btn.getAttribute("data-hp-step")}"]` };
      }
      if (btn.hasAttribute("data-dr-hp")) {
        return { root: "#la-drawer-body", sel: `[data-dr-hp="${btn.getAttribute("data-dr-hp")}"]` };
      }
      if (btn.hasAttribute("data-la-repeat")) {
        return { root: "body", sel: `[data-la-repeat="${btn.getAttribute("data-la-repeat")}"]` };
      }
      return null;
    };

    const fireRepeat = () => {
      if (!activeSelector) return;
      const scope = (activeRootSel && doc.querySelector(activeRootSel)) || doc;
      const liveBtn = scope.querySelector(activeSelector);
      if (!liveBtn || liveBtn.disabled) {
        clearTimers();
        return;
      }
      firedCount++;
      haptic("hp");
      liveBtn.click();
      // Acelera suavemente: 155ms -> 115ms -> 85ms
      const nextDelay = firedCount >= 8 ? 85 : (firedCount >= 4 ? 115 : 155);
      repeatTimer = global.setTimeout(fireRepeat, nextDelay);
    };

    doc.addEventListener("pointerdown", (ev) => {
      if (!state.prefs.longPressEnabled) return;
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      const desc = resolveRepeatDescriptor(ev.target);
      if (!desc) return;
      clearTimers();
      activeRootSel = desc.root;
      activeSelector = desc.sel;
      delayTimer = global.setTimeout(() => {
        fireRepeat();
      }, 380);
    });

    ["pointerup", "pointercancel", "pointerleave", "scroll"].forEach((evt) => {
      global.addEventListener(evt, clearTimers, { passive: true });
    });

    // Evita um clique extra logo após soltar o toque longo
    doc.addEventListener("click", (ev) => {
      if (Date.now() < suppressNextClickUntil) {
        const desc = resolveRepeatDescriptor(ev.target);
        if (desc) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }
    }, true);
  }

  /* --------------------------------------------------------------------------
     12. SACUDIR PARA ROLAR DADOS (DeviceMotion) + HÁPTICO NAS ROLAGENS
     -------------------------------------------------------------------------- */
  function wrapDiceEngineForHaptics() {
    if (state.diceWrapped) return;
    const dice = global.LIVRO_ALMA_DICE;
    if (!dice || typeof dice.rollFormula !== "function") return;
    state.diceWrapped = true;

    const origRoll = dice.rollFormula;
    dice.rollFormula = function () {
      const res = origRoll.apply(this, arguments);
      try {
        if (res && typeof res === "object") {
          const isNat20 = Boolean(res.isCrit || res.nat20 || res.natural === 20 || (Array.isArray(res.d20Rolls) && res.d20Rolls.includes(20)));
          const isNat1 = Boolean(res.isFumble || res.nat1 || res.natural === 1 || (Array.isArray(res.d20Rolls) && res.d20Rolls.includes(1)));
          if (isNat20) haptic("crit");
          else if (isNat1) haptic("fumble");
          else haptic("roll");
        } else {
          haptic("roll");
        }
      } catch (_) {}
      return res;
    };
  }

  function handleDeviceMotion(ev) {
    if (!state.prefs.shakeToRoll) return;
    const dice = global.LIVRO_ALMA_DICE;
    if (!dice || typeof dice.isOpen !== "function" || !dice.isOpen()) return;

    const acc = ev.accelerationIncludingGravity || ev.acceleration;
    if (!acc) return;
    const x = Number(acc.x) || 0;
    const y = Number(acc.y) || 0;
    const z = Number(acc.z) || 0;

    if (!state.lastAccel) {
      state.lastAccel = { x, y, z };
      return;
    }

    const delta = Math.abs(x - state.lastAccel.x) + Math.abs(y - state.lastAccel.y) + Math.abs(z - state.lastAccel.z);
    state.lastAccel = { x, y, z };

    const now = Date.now();
    if (delta > 21 && (now - state.lastShakeAt) > 950) {
      state.lastShakeAt = now;
      const runBtn = global.document && global.document.getElementById("btn-dice-run-formula");
      if (runBtn) {
        haptic("roll");
        runBtn.click();
      } else if (typeof dice.rollFormula === "function") {
        dice.rollFormula("1d20");
      }
    }
  }

  function syncShakeListener() {
    if (state.prefs.shakeToRoll && !state.shakeBound) {
      global.addEventListener("devicemotion", handleDeviceMotion);
      state.shakeBound = true;
    } else if (!state.prefs.shakeToRoll && state.shakeBound) {
      global.removeEventListener("devicemotion", handleDeviceMotion);
      state.shakeBound = false;
      state.lastAccel = null;
    }
  }

  async function toggleShakeToRoll(notify) {
    if (!("DeviceMotionEvent" in global)) {
      if (notify && state.shell) state.shell.toast("Este aparelho não disponibiliza sensor de movimento.");
      return false;
    }
    const next = !state.prefs.shakeToRoll;
    if (next && typeof global.DeviceMotionEvent.requestPermission === "function") {
      try {
        const perm = await global.DeviceMotionEvent.requestPermission();
        if (perm !== "granted") {
          if (notify && state.shell) state.shell.toast("Permissão do sensor de movimento negada.");
          return false;
        }
      } catch (_) {
        if (notify && state.shell) state.shell.toast("Não foi possível ativar o sensor de movimento.");
        return false;
      }
    }
    state.prefs.shakeToRoll = next;
    savePrefs();
    syncShakeListener();
    haptic("tap");
    if (notify && state.shell) {
      state.shell.toast(next
        ? "<strong>Sacudir para Rolar ativado!</strong> Chacoalhe o aparelho com a gaveta de dados aberta."
        : "Sacudir para Rolar desativado.");
    }
    return next;
  }

  function injectShakeToggleInDiceDrawer(backdrop) {
    if (!backdrop || !("DeviceMotionEvent" in global)) return;
    if (!state.isTouchDevice && global.document.documentElement.dataset.layoutResolved !== "mobile") return;
    const head = backdrop.querySelector(".dice-drawer-head");
    if (!head || head.querySelector("#btn-dice-shake-toggle")) return;
    const closeBtn = head.querySelector("#btn-dice-drawer-close");
    const wrap = global.document.createElement("div");
    wrap.style.cssText = "display:inline-flex; align-items:center; gap:0.35rem;";
    const btn = global.document.createElement("button");
    btn.type = "button";
    btn.id = "btn-dice-shake-toggle";
    btn.className = `btn btn-sm ${state.prefs.shakeToRoll ? "btn-gold" : "btn-ink"}`;
    btn.textContent = state.prefs.shakeToRoll ? "Sacudir: ON" : "Sacudir";
    btn.title = "Sacudir o celular ou tablet para rolar a fórmula atual";
    btn.onclick = async () => {
      const on = await toggleShakeToRoll(true);
      btn.className = `btn btn-sm ${on ? "btn-gold" : "btn-ink"}`;
      btn.textContent = on ? "Sacudir: ON" : "Sacudir";
    };
    if (closeBtn && closeBtn.parentNode === head) {
      head.insertBefore(wrap, closeBtn);
      wrap.appendChild(btn);
      wrap.appendChild(closeBtn);
    } else {
      head.appendChild(btn);
    }
  }

  /* --------------------------------------------------------------------------
     13. ERGONOMIA DE POLEGAR (VOLTAR AO TOPO, TELA ACESA, CANHOTO/DESTRO)
     -------------------------------------------------------------------------- */
  function ensureThumbBar() {
    const doc = global.document;
    if (!doc || state.thumbBarEl) return;
    const sh = state.shell;
    const ico = (sh && typeof sh.ico === "function") ? sh.ico : (() => "");

    const bar = doc.createElement("div");
    bar.id = "la-thumb-fab-bar";
    bar.className = "la-thumb-fab-bar no-glossary";
    bar.setAttribute("aria-label", "Atalhos rápidos de polegar");
    bar.innerHTML = `
      <button type="button" id="la-thumb-top" class="la-thumb-fab hidden" title="Voltar ao topo" aria-label="Voltar ao topo">
        ${ico("chevronUp", 18) || "↑"}
      </button>
      ${isWakeLockSupported() ? `
        <button type="button" id="la-thumb-wake" class="la-thumb-fab la-thumb-wake" title="Manter Tela Acesa na Mesa" aria-label="Manter Tela Acesa" aria-pressed="false">
          ${ico("sun", 17) || "☀"}
        </button>` : ""}
    `;
    doc.body.appendChild(bar);
    state.thumbBarEl = bar;

    const btnTop = bar.querySelector("#la-thumb-top");
    if (btnTop) {
      btnTop.onclick = () => {
        haptic("tap");
        global.scrollTo({ top: 0, behavior: isReducedMotion() ? "auto" : "smooth" });
      };
    }

    const btnWake = bar.querySelector("#la-thumb-wake");
    if (btnWake) {
      btnWake.onclick = () => toggleManualWakeLock(true);
    }

    let scrollTick = false;
    const onScroll = () => {
      if (scrollTick) return;
      scrollTick = true;
      global.requestAnimationFrame(() => {
        scrollTick = false;
        const y = global.scrollY || global.pageYOffset || 0;
        if (btnTop) btnTop.classList.toggle("hidden", y < 360);
      });
    };
    global.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    syncThumbBarVisibility();
    updateWakeLockUi();
  }

  function syncThumbBarVisibility() {
    if (!state.thumbBarEl) return;
    const root = global.document && global.document.documentElement;
    if (root) root.dataset.handedness = state.prefs.handedness;
    const show = Boolean(state.prefs.thumbToolsEnabled);
    state.thumbBarEl.classList.toggle("hidden", !show);
  }

  /* --------------------------------------------------------------------------
     14. TECLADO NUMÉRICO (inputmode) & MELHORIA DE INPUTS EM TOUCH
     -------------------------------------------------------------------------- */
  function enhanceTouchInputs(rootEl) {
    const scope = rootEl || global.document;
    if (!scope || typeof scope.querySelectorAll !== "function") return;

    scope.querySelectorAll('input[type="number"]').forEach((inp) => {
      if (!inp.hasAttribute("inputmode")) {
        const step = String(inp.getAttribute("step") || "");
        inp.setAttribute("inputmode", step.includes(".") || step === "any" ? "decimal" : "numeric");
      }
      if (!inp.hasAttribute("enterkeyhint")) {
        inp.setAttribute("enterkeyhint", "done");
      }
    });

    scope.querySelectorAll('input[type="search"], input[placeholder*="Buscar"], input[placeholder*="buscar"], input[placeholder*="Filtrar"]').forEach((inp) => {
      if (!inp.hasAttribute("enterkeyhint")) {
        inp.setAttribute("enterkeyhint", "search");
      }
    });
  }

  function setupInputObserver() {
    const doc = global.document;
    if (!doc || !doc.body) return;
    enhanceTouchInputs(doc);
    let timer = null;
    const mo = new global.MutationObserver(() => {
      if (timer) return;
      timer = global.setTimeout(() => {
        timer = null;
        enhanceTouchInputs(doc);
      }, 220);
    });
    mo.observe(doc.body, { childList: true, subtree: true });
  }

  /* --------------------------------------------------------------------------
     15. ATALHOS DE TELA INICIAL (?shortcut=combate|grimorio|dados|busca)
     -------------------------------------------------------------------------- */
  function handleLaunchShortcut() {
    const sh = state.shell;
    if (!sh) return;
    let sc = "";
    try {
      const params = new global.URLSearchParams(global.location.search || "");
      sc = String(params.get("shortcut") || "").trim().toLowerCase();
      if (sc && global.history && typeof global.history.replaceState === "function") {
        params.delete("shortcut");
        const cleanUrl = global.location.pathname + (params.toString() ? "?" + params.toString() : "") + (global.location.hash || "");
        global.history.replaceState(global.history.state, "", cleanUrl);
      }
    } catch (_) {}
    if (!sc) return;

    global.setTimeout(() => {
      if (sc === "combate" && typeof sh.openFichaInMode === "function") {
        sh.openFichaInMode(true);
      } else if (sc === "grimorio") {
        if (typeof sh.openFichaInMode === "function") {
          sh.switchView("view-ficha");
          if (typeof sh.switchFichaSub === "function") sh.switchFichaSub("sub-ficha-grimorio");
        }
      } else if (sc === "dados" && typeof sh.openDiceDrawer === "function") {
        sh.openDiceDrawer();
      } else if (sc === "busca" && typeof sh.openOmnibox === "function") {
        sh.openOmnibox();
      }
    }, 180);
  }

  /* --------------------------------------------------------------------------
     16. INTEGRAÇÃO COM EVENTOS DO STORE (HÁPTICOS AUTOMÁTICOS)
     -------------------------------------------------------------------------- */
  function bindStoreHaptics() {
    const st = global.LIVRO_ALMA_STORE;
    if (!st || typeof st.on !== "function") return;
    st.on("vitals:updated", () => haptic("hp"));
    st.on("spells:changed", () => haptic("cast"));
    st.on("ascension:ready", () => haptic("levelup"));
    st.on("rest:recorded", () => haptic("tap"));
  }

  /* --------------------------------------------------------------------------
     17. API DE CONFIGURAÇÃO & INICIALIZAÇÃO
     -------------------------------------------------------------------------- */
  function getPrefs() {
    return Object.assign({}, state.prefs);
  }

  function setPref(key, value) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_PREFS, key)) return state.prefs;
    state.prefs[key] = value;
    savePrefs();
    detectDeviceCapabilities();
    syncWakeLock();
    syncShakeListener();
    syncThumbBarVisibility();
    haptic("tap");
    return getPrefs();
  }

  function init(shellApi) {
    if (state.booted) return API;
    state.booted = true;
    state.shell = shellApi || global.LIVRO_ALMA_SHELL || null;

    loadPrefs();
    detectDeviceCapabilities();
    syncThemeColor();
    ensureOfflineIndicator();
    ensureThumbBar();
    setupSwipeTabNavigation();
    setupBottomSheetGestures();
    setupLongPressRepeat();
    setupInputObserver();
    wrapDiceEngineForHaptics();
    bindStoreHaptics();
    syncShakeListener();
    syncWakeLock();
    syncInstallButtons();
    checkAndRequestPersistentStorage(false);
    initHistoryStack();
    handleLaunchShortcut();

    global.addEventListener("online", () => syncOnlineStatus(true));
    global.addEventListener("offline", () => syncOnlineStatus(true));
    global.addEventListener("resize", () => {
      detectDeviceCapabilities();
      syncThemeColor();
    }, { passive: true });

    if (global.document) {
      global.document.addEventListener("visibilitychange", () => {
        if (global.document.visibilityState === "visible") {
          syncWakeLock();
        }
      });
    }

    return API;
  }

  // Captura beforeinstallprompt o quanto antes (mesmo antes do boot do shell)
  setupInstallListeners();

  const API = {
    VERSION: "1.0.0",
    init,
    getPrefs,
    setPref,
    haptic,
    detectDeviceCapabilities,
    getDeviceInfo: () => ({
      isTouchDevice: state.isTouchDevice,
      deviceClass: state.deviceClass,
      isIOS: state.isIOS,
      isStandalone: state.isStandalone,
      isOnline: state.isOnline,
      wakeLockSupported: isWakeLockSupported(),
      wakeLockActive: state.wakeLockActive,
      storagePersisted: state.storagePersisted,
      canInstall: canShowInstallAction(),
      shakeSupported: "DeviceMotionEvent" in global
    }),
    // Navigation & Scroll
    recordNavigation,
    saveCurrentScroll,
    restoreScrollForRoute,
    closeTopOverlay,
    // Wake Lock
    isWakeLockSupported,
    isWakeLockActive: () => state.wakeLockActive,
    toggleManualWakeLock,
    syncWakeLock,
    // Persistent storage
    requestPersistentStorage: () => checkAndRequestPersistentStorage(true),
    getStoragePersisted: () => state.storagePersisted,
    // PWA Install & Theme Color
    canShowInstallAction,
    promptInstall,
    openIosInstallGuide,
    syncInstallButtons,
    syncThemeColor,
    // Shake-to-Roll
    toggleShakeToRoll
  };

  global.LIVRO_ALMA_TOUCH = API;
})(window);
