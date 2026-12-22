/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 92: CASCA COORDENADORA (SHELL)
   Arquivo: js/ui/shell.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/time-engine.js (LIVRO_ALMA_TIME)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Responsabilidades:
     - Boot da aplicação, Service Worker PWA e barramento reativo de eventos
     - Navegação entre as 8 visões e sub-abas de Ficha e Arsenal
     - Capítulo 0: grade de perfis, duplicação, exclusão e Backup/Restore JSON
     - Cabeçalho reativo (PV, CA, Deslocamento real, 5 Moedas e Relógio)
     - Temas dinâmicos (Pergaminho / Claro / Escuro), Alto Contraste (B0.4),
       Glossário Vivo inline (B0.4), Modal Universal, Toast e PIN do Mestre
   ============================================================================ */

(function (global) {
  "use strict";

  const PREFS_KEY = "livro_alma_v42_ui_prefs";

  const uiState = {
    activeView: "view-home",
    activeFichaSub: "sub-ficha-status",
    activeArsenalSub: "sub-arsenal-forja",
    themeMode: "parchment", // parchment | class-light | class-dark
    highContrast: false,
    audioMuted: false,
    booted: false
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES & UTILITÁRIOS SEGUROS
     -------------------------------------------------------------------------- */
  function getStore()    { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy()  { return global.LIVRO_ALMA_ECONOMY || null; }
  function getPrereq()   { return global.LIVRO_ALMA_PREREQ || null; }
  function getTime()     { return global.LIVRO_ALMA_TIME || null; }
  function getAudio()    { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }
  function getClasses()  { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies()  { return global.LIVRO_ALMA_ESPECIES || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function playSfx(name) {
    if (uiState.audioMuted) return;
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function loadPrefs() {
    try {
      const raw = global.localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (["parchment", "class-light", "class-dark"].includes(parsed.themeMode)) {
          uiState.themeMode = parsed.themeMode;
        }
        uiState.highContrast = Boolean(parsed.highContrast);
        uiState.audioMuted = Boolean(parsed.audioMuted);
      }
    } catch (_) { /* ignore storage errors */ }
  }

  function savePrefs() {
    try {
      global.localStorage.setItem(PREFS_KEY, JSON.stringify({
        themeMode: uiState.themeMode,
        highContrast: uiState.highContrast,
        audioMuted: uiState.audioMuted
      }));
    } catch (_) { /* ignore storage errors */ }
  }

  function getProfileClassSummary(prof) {
    if (!prof || !prof.character) return "Sem Classe";
    const clsApi = getClasses();
    const list = Array.isArray(prof.character.classes) ? prof.character.classes : [];
    if (!list.length) return "Aventureiro Nv. 1";
    return list
      .filter((e) => e && (Number(e.level) || 0) > 0)
      .map((e) => {
        const def = clsApi && clsApi.getClassById ? clsApi.getClassById(e.classId) : null;
        const label = def ? def.name : (e.classId || "Classe");
        return `${label} ${e.level}${e.subclass ? ` (${e.subclass})` : ""}`;
      })
      .join(" / ");
  }

  function getProfileSpeciesName(prof) {
    if (!prof || !prof.character || !prof.character.speciesId) return "Espécie";
    const spApi = getSpecies();
    const sp = spApi && spApi.getById ? spApi.getById(prof.character.speciesId) : null;
    return sp ? sp.name : prof.character.speciesId;
  }

  function getProfileTotalGoldPo(prof) {
    if (!prof || !prof.inventory) return 0;
    const econ = getEconomy();
    if (econ && typeof econ.getTotalGoldPo === "function") {
      return econ.getTotalGoldPo(prof.inventory.currencies);
    }
    const st = getStore();
    if (st && typeof st.getTotalCopper === "function") {
      return Math.round((st.getTotalCopper(prof.inventory.currencies) / 100) * 100) / 100;
    }
    const c = prof.inventory.currencies || {};
    return Math.round((((Number(c.pc) || 0) + (Number(c.pp) || 0) * 10 + (Number(c.pe) || 0) * 50 + (Number(c.po) || 0) * 100 + (Number(c.pl) || 0) * 1000) / 100) * 100) / 100;
  }

  function fmtPo(val) {
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return `${n.toLocaleString("pt-BR")} po`;
  }

  /* --------------------------------------------------------------------------
     2. TOASTS, MODAL UNIVERSAL & GLOSSÁRIO VIVO INLINE (FIX B0.4)
     -------------------------------------------------------------------------- */
  function toast(html, durationMs) {
    const container = global.document.getElementById("toast-container");
    if (!container) return;
    const node = global.document.createElement("div");
    node.className = "toast-msg";
    node.innerHTML = html;
    container.appendChild(node);
    const ms = Math.max(1800, Number(durationMs) || 3400);
    global.setTimeout(() => {
      node.style.opacity = "0";
      node.style.transition = "opacity 0.25s ease";
      global.setTimeout(() => node.remove(), 260);
    }, ms);
  }

  function openDialog(titleText, bodyHtml, sizeClass) {
    const backdrop = global.document.getElementById("app-modal-backdrop");
    const dialog = global.document.getElementById("app-modal-dialog");
    const titleEl = global.document.getElementById("app-modal-title");
    const bodyEl = global.document.getElementById("app-modal-body");
    if (!backdrop || !dialog || !titleEl || !bodyEl) return null;

    dialog.className = `modal-dialog ${sizeClass || "modal-md"}`;
    titleEl.textContent = titleText || "Livro da Alma";
    bodyEl.innerHTML = bodyHtml || "";
    backdrop.classList.remove("hidden");
    enhanceGlossary(bodyEl);
    return bodyEl;
  }

  function closeDialog() {
    const backdrop = global.document.getElementById("app-modal-backdrop");
    if (backdrop) backdrop.classList.add("hidden");
  }

  function enhanceGlossary(rootEl) {
    const gl = getGlossary();
    if (!gl || !rootEl) return;
    if (typeof gl.enhanceContainer === "function") gl.enhanceContainer(rootEl);
    else if (typeof gl.enhance === "function") gl.enhance(rootEl);
  }

  /* --------------------------------------------------------------------------
     3. TEMA DINÂMICO (19 CLASSES), ALTO CONTRASTE (B0.4) & ÁUDIO
     -------------------------------------------------------------------------- */
  function applyVisualPreferences() {
    const root = global.document.documentElement;
    if (!root) return;

    root.dataset.highContrast = uiState.highContrast ? "true" : "false";
    const btnContrast = global.document.getElementById("btn-hdr-contrast");
    if (btnContrast) {
      btnContrast.classList.toggle("btn-gold", uiState.highContrast);
      btnContrast.classList.toggle("btn-ink", !uiState.highContrast);
      btnContrast.title = uiState.highContrast ? "Alto Contraste: ATIVO" : "Ativar Alto Contraste";
    }

    const st = getStore();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const clsApi = getClasses();
    const entries = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    const prefClass = (prof && prof.character && prof.character.preferredThemeClass) || null;

    if (clsApi && typeof clsApi.applyThemeToDocument === "function") {
      const resolved = clsApi.applyThemeToDocument(
        entries,
        uiState.themeMode,
        prefClass,
        uiState.themeMode === "parchment"
      );
      const emb = global.document.getElementById("header-emblem");
      if (emb && resolved && resolved.theme && resolved.theme.emblem) {
        emb.textContent = resolved.theme.emblem;
      }
    }

    const btnTheme = global.document.getElementById("btn-hdr-theme");
    if (btnTheme) {
      const labels = { parchment: "📜", "class-light": "☀️", "class-dark": "🌙" };
      btnTheme.textContent = labels[uiState.themeMode] || "🎨";
      btnTheme.title = `Tema atual: ${uiState.themeMode === "parchment" ? "Pergaminho" : uiState.themeMode === "class-light" ? "Classe (Claro)" : "Classe (Escuro)"}`;
    }

    const btnAudio = global.document.getElementById("btn-hdr-audio");
    if (btnAudio) {
      btnAudio.textContent = uiState.audioMuted ? "🔇" : "🔊";
      btnAudio.title = uiState.audioMuted ? "Áudio silenciado (clique para ativar)" : "Áudio ativo (clique para silenciar)";
    }
    const audio = getAudio();
    if (audio && typeof audio.setMuted === "function") {
      audio.setMuted(uiState.audioMuted);
    }
  }

  function cycleThemeMode() {
    const order = ["parchment", "class-light", "class-dark"];
    const idx = order.indexOf(uiState.themeMode);
    uiState.themeMode = order[(idx + 1) % order.length];
    savePrefs();
    applyVisualPreferences();
    playSfx("click");
    const names = { parchment: "Pergaminho Clássico", "class-light": "Tema da Classe (Claro)", "class-dark": "Tema da Classe (Escuro)" };
    toast(`🎨 Tema alterado para <strong>${names[uiState.themeMode]}</strong>.`);
  }

  function toggleHighContrast() {
    uiState.highContrast = !uiState.highContrast;
    savePrefs();
    applyVisualPreferences();
    playSfx("click");
    toast(uiState.highContrast ? "👁️ <strong>Alto Contraste ativado</strong>." : "👁️ Alto Contraste desativado.");
  }

  /* --------------------------------------------------------------------------
     4. CABEÇALHO REATIVO (PV, CA, DESLOCAMENTO REAL, 5 MOEDAS, TEMPO & GM)
     -------------------------------------------------------------------------- */
  function computeQuickVitals(prof) {
    if (!prof || !prof.character) return { hpCur: "—", hpMax: "—", ac: "—", speedM: "—" };
    const ch = prof.character;
    const vit = ch.vitals || {};
    const prereq = getPrereq();

    let ac = Number(vit.acOverride);
    if (!Number.isFinite(ac) || ac <= 0) {
      if (prereq && typeof prereq.computeArmorClass === "function") {
        const res = prereq.computeArmorClass(prof);
        ac = (res && Number(res.total)) || 10;
      } else {
        const dex = Number((ch.baseAttrs && ch.baseAttrs.DES) || 10);
        ac = 10 + Math.floor((dex - 10) / 2);
      }
    }

    let speedM = 9;
    if (prereq && typeof prereq.computeSpeedMeters === "function") {
      const sRes = prereq.computeSpeedMeters(prof);
      speedM = (sRes && Number(sRes.total)) || 9;
    } else {
      const spApi = getSpecies();
      const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;
      if (sp && sp.speedMeters) speedM = Number(sp.speedMeters);
    }

    const hpMax = Math.max(1, Number(vit.hpMax) || 10);
    const hpCur = Math.max(0, Math.min(hpMax, vit.hpCurrent != null ? Number(vit.hpCurrent) : hpMax));
    const hpTemp = Math.max(0, Number(vit.hpTemp) || 0);

    return { hpCur, hpMax, hpTemp, ac, speedM };
  }

  function renderHeaderAndChrome() {
    const st = getStore();
    const timeApi = getTime();
    const prof = st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    const isGm = Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());

    const nameEl = global.document.getElementById("hdr-hero-name");
    const subEl  = global.document.getElementById("hdr-hero-sub");
    const hpEl   = global.document.getElementById("hdr-hp-chip");
    const acEl   = global.document.getElementById("hdr-ac-chip");
    const spdEl  = global.document.getElementById("hdr-spd-chip");
    const goldEl = global.document.getElementById("btn-hdr-gold");

    if (prof && prof.character) {
      const v = computeQuickVitals(prof);
      if (nameEl) nameEl.textContent = prof.character.name || "Sem Nome";
      if (subEl)  subEl.textContent  = `${getProfileSpeciesName(prof)} • ${getProfileClassSummary(prof)}`;
      if (hpEl)   hpEl.textContent   = `❤️ ${v.hpCur}/${v.hpMax}${v.hpTemp > 0 ? ` (+${v.hpTemp})` : ""}`;
      if (acEl)   acEl.textContent   = `🛡️ CA ${v.ac}`;
      if (spdEl)  spdEl.textContent  = `🧭 ${v.speedM} m`;
      if (goldEl) goldEl.textContent = `💰 ${fmtPo(getProfileTotalGoldPo(prof))}`;
    } else {
      if (nameEl) nameEl.textContent = "Nenhum Personagem";
      if (subEl)  subEl.textContent  = "Crie ou selecione no Capítulo 0";
      if (hpEl)   hpEl.textContent   = "❤️ —/—";
      if (acEl)   acEl.textContent   = "🛡️ —";
      if (spdEl)  spdEl.textContent  = "🧭 — m";
      if (goldEl) goldEl.textContent = "💰 0 po";
    }

    const timeBtn = global.document.getElementById("btn-hdr-time");
    if (timeBtn) {
      if (timeApi && typeof timeApi.getFormattedClock === "function") {
        timeBtn.textContent = `⏳ ${timeApi.getFormattedClock()}`;
      } else {
        const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
        const d = (camp && camp.time && camp.time.day) || 1;
        const h = String((camp && camp.time && camp.time.hour) || 8).padStart(2, "0");
        timeBtn.textContent = `⏳ Dia ${d} • ${h}:00`;
      }
    }

    const gmBtn = global.document.getElementById("btn-hdr-gm");
    const gmTab = global.document.getElementById("nav-tab-mestre");
    if (gmBtn) {
      gmBtn.textContent = isGm ? "👑" : "🔒";
      gmBtn.classList.toggle("btn-gold", isGm);
      gmBtn.classList.toggle("btn-wax", !isGm);
      gmBtn.title = isGm ? "Modo Mestre ATIVO (clique para travar)" : "Desbloquear Modo Mestre (PIN)";
    }
    if (gmTab) {
      gmTab.classList.toggle("hidden", !isGm);
    }

    applyVisualPreferences();
  }

  /* --------------------------------------------------------------------------
     5. MODAIS RÁPIDOS DO CABEÇALHO (5 MOEDAS, TEMPO & MODO MESTRE)
     -------------------------------------------------------------------------- */
  function openGoldModal() {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    if (!prof) { toast("⚠️ Selecione ou crie um personagem primeiro."); return; }

    const cur = Object.assign({ pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, (prof.inventory && prof.inventory.currencies) || {});
    const totalPo = getProfileTotalGoldPo(prof);

    const body = openDialog("💰 Bolsa das 5 Moedas (PC / PP / PE / PO / PL)", `
      <div class="box-header">
        <span>Saldo consolidado: <strong>${fmtPo(totalPo)}</strong></span>
        <span class="badge badge-ink">100 moedas = 1 kg</span>
      </div>
      <div class="field-pair" style="grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));">
        <label for="gold-inp-pc">Cobre (PC)<input type="number" id="gold-inp-pc" name="currencyPc" min="0" value="${cur.pc}"></label>
        <label for="gold-inp-pp">Prata (PP)<input type="number" id="gold-inp-pp" name="currencyPp" min="0" value="${cur.pp}"></label>
        <label for="gold-inp-pe">Electro (PE)<input type="number" id="gold-inp-pe" name="currencyPe" min="0" value="${cur.pe}"></label>
        <label for="gold-inp-po">Ouro (PO)<input type="number" id="gold-inp-po" name="currencyPo" min="0" value="${cur.po}"></label>
        <label for="gold-inp-pl">Platina (PL)<input type="number" id="gold-inp-pl" name="currencyPl" min="0" value="${cur.pl}"></label>
      </div>
      <div class="inline-controls wrap" style="margin-top:0.75rem; justify-content:space-between;">
        <div class="inline-controls wrap">
          <button type="button" id="btn-gold-add-10" class="btn btn-emerald btn-sm">+10 po</button>
          <button type="button" id="btn-gold-add-100" class="btn btn-emerald btn-sm">+100 po</button>
          <button type="button" id="btn-gold-sub-10" class="btn btn-ink btn-sm">−10 po</button>
        </div>
        <button type="button" id="btn-gold-save" class="btn btn-gold">💾 Salvar Moedas</button>
      </div>
    `, "modal-md");
    if (!body) return;

    const readInputs = () => ({
      pc: Math.max(0, parseInt(body.querySelector("#gold-inp-pc").value, 10) || 0),
      pp: Math.max(0, parseInt(body.querySelector("#gold-inp-pp").value, 10) || 0),
      pe: Math.max(0, parseInt(body.querySelector("#gold-inp-pe").value, 10) || 0),
      po: Math.max(0, parseInt(body.querySelector("#gold-inp-po").value, 10) || 0),
      pl: Math.max(0, parseInt(body.querySelector("#gold-inp-pl").value, 10) || 0)
    });

    body.querySelector("#btn-gold-add-10").onclick = () => {
      const el = body.querySelector("#gold-inp-po");
      el.value = (parseInt(el.value, 10) || 0) + 10;
    };
    body.querySelector("#btn-gold-add-100").onclick = () => {
      const el = body.querySelector("#gold-inp-po");
      el.value = (parseInt(el.value, 10) || 0) + 100;
    };
    body.querySelector("#btn-gold-sub-10").onclick = () => {
      const el = body.querySelector("#gold-inp-po");
      el.value = Math.max(0, (parseInt(el.value, 10) || 0) - 10);
    };
    body.querySelector("#btn-gold-save").onclick = () => {
      if (!prof.inventory) prof.inventory = { currencies: {}, items: [], containers: [], herbs: {}, orbs: {} };
      prof.inventory.currencies = readInputs();
      st.save("economy:manual-edit");
      playSfx("coin");
      closeDialog();
      renderAll();
      toast(`💰 Bolsa atualizada: <strong>${fmtPo(getProfileTotalGoldPo(prof))}</strong>.`);
    };
  }

  function openTimeModal() {
    const timeApi = getTime();
    if (timeApi && typeof timeApi.openTempoModal === "function") {
      timeApi.openTempoModal();
      return;
    }

    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    const clock = (timeApi && typeof timeApi.getFormattedClock === "function") ? timeApi.getFormattedClock() : "Dia 1 • 08:00";

    const body = openDialog("⏳ Relógio da Campanha & Descansos", `
      <div class="box-header">
        <strong>🕒 Agora: ${esc(clock)}</strong>
        <span class="badge badge-gold">Integrado a Encomendas &amp; Validade 24h</span>
      </div>
      <div class="inline-controls wrap" style="margin-bottom:0.65rem;">
        <button type="button" id="btn-tm-1h" class="btn btn-ink btn-sm">+1 Hora</button>
        <button type="button" id="btn-tm-4h" class="btn btn-ink btn-sm">+4 Horas</button>
        <button type="button" id="btn-tm-8h" class="btn btn-ink btn-sm">+8 Horas</button>
        <button type="button" id="btn-tm-24h" class="btn btn-ink btn-sm">+1 Dia (24h)</button>
      </div>
      <div class="field-pair">
        <button type="button" id="btn-tm-short" class="btn btn-emerald" ${!prof ? "disabled" : ""}>⛺ Descanso Curto (1h)</button>
        <button type="button" id="btn-tm-long" class="btn btn-gold" ${!prof ? "disabled" : ""}>🌙 Descanso Longo (8h)</button>
      </div>
    `, "modal-sm");
    if (!body) return;

    const adv = (hrs) => {
      if (timeApi && typeof timeApi.advanceHours === "function") timeApi.advanceHours(hrs, { reason: "shell:clock" });
      playSfx("click");
      closeDialog();
      renderAll();
      toast(`⏳ Tempo avançado em <strong>+${hrs}h</strong>.`);
    };
    body.querySelector("#btn-tm-1h").onclick = () => adv(1);
    body.querySelector("#btn-tm-4h").onclick = () => adv(4);
    body.querySelector("#btn-tm-8h").onclick = () => adv(8);
    body.querySelector("#btn-tm-24h").onclick = () => adv(24);

    body.querySelector("#btn-tm-short").onclick = () => {
      if (timeApi && typeof timeApi.performShortRest === "function") timeApi.performShortRest(prof);
      else adv(1);
      playSfx("heal");
      closeDialog();
      renderAll();
      toast("⛺ <strong>Descanso Curto (1h)</strong> concluído!");
    };
    body.querySelector("#btn-tm-long").onclick = () => {
      if (timeApi && typeof timeApi.performLongRest === "function") timeApi.performLongRest(prof);
      else adv(8);
      playSfx("heal");
      closeDialog();
      renderAll();
      toast("🌙 <strong>Descanso Longo (8h)</strong> concluído! PV, Dados de Vida e Magias restaurados.");
    };
  }

  function openGmPinModal() {
    const st = getStore();
    if (!st) return;

    if (typeof st.isGmUnlocked === "function" && st.isGmUnlocked()) {
      if (typeof st.lockGm === "function") st.lockGm();
      playSfx("click");
      if (uiState.activeView === "view-mestre") switchView("view-home");
      else renderAll();
      toast("🔒 Modo Mestre travado (Modo Jogador ativo).");
      return;
    }

    const body = openDialog("👑 Acesso ao Modo Mestre", `
      <p class="muted-note">Informe o PIN do Mestre para destravar o Hub do Mestre, os 150 Títulos, o Bestiário completo e os controles de campanha (padrão inicial: <strong>1234</strong>).</p>
      <div class="inline-controls" style="margin-top:0.55rem;">
        <label for="gm-pin-input" class="inline-field" style="flex:1;">
          PIN:
          <input type="password" id="gm-pin-input" name="gmPinCode" placeholder="Digite o PIN..." autocomplete="off" style="flex:1;">
        </label>
        <button type="button" id="btn-gm-pin-submit" class="btn btn-gold">🔓 Desbloquear</button>
      </div>
    `, "modal-sm");
    if (!body) return;

    const inp = body.querySelector("#gm-pin-input");
    const submit = () => {
      const code = (inp.value || "").trim();
      const ok = typeof st.unlockGm === "function" ? st.unlockGm(code) : (code === "1234");
      if (!ok) {
        playSfx("jam");
        toast("⚠️ PIN incorreto.");
        return;
      }
      playSfx("unlock");
      closeDialog();
      renderAll();
      toast("👑 <strong>Modo Mestre desbloqueado!</strong>");
    };
    body.querySelector("#btn-gm-pin-submit").onclick = submit;
    inp.onkeydown = (e) => { if (e.key === "Enter") submit(); };
    global.setTimeout(() => inp.focus(), 40);
  }

  /* --------------------------------------------------------------------------
     6. CAPÍTULO 0 — PERFIS & BACKUP / RESTORE JSON
     -------------------------------------------------------------------------- */
  function renderHomeView() {
    const st = getStore();
    const grid = global.document.getElementById("home-profiles-grid");
    const countBadge = global.document.getElementById("home-profile-count");
    if (!grid || !st) return;

    const list = typeof st.getAllProfiles === "function" ? st.getAllProfiles() : [];
    const active = typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null;
    if (countBadge) countBadge.textContent = `${list.length} ${list.length === 1 ? "perfil" : "perfis"}`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="parchment-box" style="grid-column:1/-1; text-align:center;">
          <h3>Nenhum personagem salvo ainda</h3>
          <p class="muted-note">Clique em <strong>✨ Criar Novo Personagem</strong> acima ou importe um backup <code>.json</code> para começar sua jornada.</p>
        </div>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const isAct = active && active.id === p.id;
      const v = computeQuickVitals(p);
      return `
        <article class="profile-card ${isAct ? "active-profile" : ""}">
          <div class="box-header" style="margin-bottom:0.2rem;">
            <strong>🧙 ${esc((p.character && p.character.name) || "Sem Nome")}</strong>
            ${isAct ? `<span class="badge badge-wax">Ativo</span>` : `<span class="badge badge-ink">Salvo</span>`}
          </div>
          <div class="muted-note">${esc(getProfileSpeciesName(p))} • ${esc(getProfileClassSummary(p))}</div>
          <div class="tag-list">
            <span class="tag-chip">❤️ ${v.hpCur}/${v.hpMax}</span>
            <span class="tag-chip">🛡️ CA ${v.ac}</span>
            <span class="tag-chip">🧭 ${v.speedM} m</span>
            <span class="tag-chip">💰 ${fmtPo(getProfileTotalGoldPo(p))}</span>
          </div>
          <div class="inline-controls wrap" style="margin-top:0.35rem; justify-content:space-between;">
            <button type="button" class="btn btn-wax btn-sm" data-open-profile="${esc(p.id)}">📜 Abrir Ficha</button>
            <div class="inline-controls">
              <button type="button" class="btn btn-ink btn-sm" data-dup-profile="${esc(p.id)}" title="Duplicar perfil">📄</button>
              <button type="button" class="btn btn-ink btn-sm" data-del-profile="${esc(p.id)}" title="Excluir perfil">🗑️</button>
            </div>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-profile]").forEach((btn) => {
      btn.onclick = () => {
        if (typeof st.setActiveProfile === "function") st.setActiveProfile(btn.dataset.openProfile);
        playSfx("page");
        switchView("view-ficha");
      };
    });

    grid.querySelectorAll("[data-dup-profile]").forEach((btn) => {
      btn.onclick = () => {
        if (typeof st.duplicateProfile === "function") {
          st.duplicateProfile(btn.dataset.dupProfile);
          playSfx("click");
          renderHomeView();
          toast("📄 Perfil duplicado com sucesso!");
        }
      };
    });

    grid.querySelectorAll("[data-del-profile]").forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.dataset.delProfile;
        const target = list.find((x) => x.id === pid);
        const body = openDialog("🗑️ Excluir Personagem", `
          <p>Deseja remover permanentemente <strong>${esc((target && target.character && target.character.name) || "este perfil")}</strong> deste navegador?</p>
          <p class="muted-note">Dica: faça um Exportar Backup (.json) antes se quiser guardar uma cópia.</p>
          <div class="inline-controls" style="justify-content:flex-end; margin-top:0.75rem;">
            <button type="button" id="btn-del-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-del-confirm" class="btn btn-wax btn-sm">🗑️ Confirmar Exclusão</button>
          </div>
        `, "modal-sm");
        if (!body) return;
        body.querySelector("#btn-del-cancel").onclick = closeDialog;
        body.querySelector("#btn-del-confirm").onclick = () => {
          if (typeof st.deleteProfile === "function") st.deleteProfile(pid);
          playSfx("click");
          closeDialog();
          renderAll();
          toast("🗑️ Personagem removido.");
        };
      };
    });
  }

  function exportBackupJson() {
    const st = getStore();
    if (!st) return;
    const payload = typeof st.exportAllData === "function" ? st.exportAllData() : { version: "4.2", profiles: st.getAllProfiles ? st.getAllProfiles() : [] };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = global.URL.createObjectURL(blob);
    const a = global.document.createElement("a");
    a.href = url;
    a.download = `livro-da-alma-v42-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    global.URL.revokeObjectURL(url);
    playSfx("coin");
    toast("📤 Backup completo (.json) baixado!");
  }

  function handleImportBackupFile(file) {
    const st = getStore();
    if (!file || !st) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        const res = typeof st.importAllData === "function" ? st.importAllData(data) : { ok: false, reason: "Importador indisponível." };
        if (res && res.ok === false) throw new Error(res.reason || "Formato inválido.");
        playSfx("unlock");
        renderAll();
        toast("📥 Backup importado e sincronizado com sucesso!");
      } catch (err) {
        playSfx("jam");
        toast(`⚠️ Erro ao importar JSON: ${esc(err.message)}`);
      }
    };
    reader.readAsText(file);
  }

  /* --------------------------------------------------------------------------
     7. NAVEGAÇÃO ENTRE VISÕES & SUB-ABAS (DESPACHO MODULAR PARA ONDAS 7–9)
     -------------------------------------------------------------------------- */
  function renderActiveView() {
    const st = getStore();
    const prof = st && st.getActiveProfile ? st.getActiveProfile() : null;
    const viewEl = global.document.getElementById(uiState.activeView);

    if (uiState.activeView === "view-home") {
      renderHomeView();
    } else if (uiState.activeView === "view-wizard") {
      if (global.LIVRO_ALMA_WIZARD && typeof global.LIVRO_ALMA_WIZARD.render === "function") {
        global.LIVRO_ALMA_WIZARD.render();
      }
    } else if (uiState.activeView === "view-ficha") {
      renderFichaSubpanel(prof);
    } else if (uiState.activeView === "view-arsenal") {
      renderArsenalSubpanel(prof);
    } else if (uiState.activeView === "view-oficina") {
      if (global.LIVRO_ALMA_OFICINA_UI && typeof global.LIVRO_ALMA_OFICINA_UI.render === "function") {
        global.LIVRO_ALMA_OFICINA_UI.render(prof);
      }
    } else if (uiState.activeView === "view-arena") {
      if (global.LIVRO_ALMA_ARENA && typeof global.LIVRO_ALMA_ARENA.render === "function") {
        global.LIVRO_ALMA_ARENA.render(prof);
      }
    } else if (uiState.activeView === "view-codex") {
      if (global.LIVRO_ALMA_CODEX_UI && typeof global.LIVRO_ALMA_CODEX_UI.render === "function") {
        global.LIVRO_ALMA_CODEX_UI.render(prof);
      }
    } else if (uiState.activeView === "view-mestre") {
      if (global.LIVRO_ALMA_MESTRE_HUB && typeof global.LIVRO_ALMA_MESTRE_HUB.render === "function") {
        global.LIVRO_ALMA_MESTRE_HUB.render(prof);
      }
    }

    if (viewEl) enhanceGlossary(viewEl);
  }

  function renderFichaSubpanel(prof) {
    const sub = uiState.activeFichaSub;
    const container = global.document.getElementById(sub);
    if (!container) return;

    if (!prof) {
      container.innerHTML = `
        <div class="parchment-box" style="text-align:center;">
          <h3>Nenhum Personagem Selecionado</h3>
          <p class="muted-note">Crie ou abra um personagem no <strong>📖 Capítulo 0</strong> para acessar sua ficha completa.</p>
          <button type="button" id="btn-empty-goto-home" class="btn btn-wax btn-sm" style="margin-top:0.5rem;">📖 Ir para o Capítulo 0</button>
        </div>`;
      const b = container.querySelector("#btn-empty-goto-home");
      if (b) b.onclick = () => switchView("view-home");
      return;
    }

    if (sub === "sub-ficha-status" && global.LIVRO_ALMA_STATUS) global.LIVRO_ALMA_STATUS.render(prof, container);
    else if (sub === "sub-ficha-grimorio" && global.LIVRO_ALMA_GRIMORIO) global.LIVRO_ALMA_GRIMORIO.render(prof, container);
    else if (sub === "sub-ficha-companheiros" && global.LIVRO_ALMA_COMPANHEIROS) global.LIVRO_ALMA_COMPANHEIROS.render(prof, container);
    else if (sub === "sub-ficha-inventario" && global.LIVRO_ALMA_INVENTARIO) global.LIVRO_ALMA_INVENTARIO.render(prof, container);
    else if (sub === "sub-ficha-jornada" && global.LIVRO_ALMA_JORNADA) global.LIVRO_ALMA_JORNADA.render(prof, container);
    else if (sub === "sub-ficha-cronica" && global.LIVRO_ALMA_CRONICA) global.LIVRO_ALMA_CRONICA.render(prof, container);
  }

  function renderArsenalSubpanel(prof) {
    if (uiState.activeArsenalSub === "sub-arsenal-forja") {
      if (global.LIVRO_ALMA_RELIQUIAS_UI && typeof global.LIVRO_ALMA_RELIQUIAS_UI.render === "function") {
        global.LIVRO_ALMA_RELIQUIAS_UI.render(prof);
      }
    } else if (global.LIVRO_ALMA_BANCADAS_UI && typeof global.LIVRO_ALMA_BANCADAS_UI.render === "function") {
      global.LIVRO_ALMA_BANCADAS_UI.render(prof);
    }
  }

  function switchView(viewId) {
    const st = getStore();
    if (viewId === "view-mestre" && !(st && st.isGmUnlocked && st.isGmUnlocked())) {
      openGmPinModal();
      return;
    }
    uiState.activeView = viewId;

    global.document.querySelectorAll(".app-view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === viewId);
    });
    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === viewId);
    });

    renderHeaderAndChrome();
    renderActiveView();
    global.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchFichaSub(subId) {
    uiState.activeFichaSub = subId;
    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fichaSub === subId);
    });
    global.document.querySelectorAll("#view-ficha .char-subpanel").forEach((pan) => {
      pan.classList.toggle("active", pan.id === subId);
    });
    playSfx("page");
    renderActiveView();
  }

  function switchArsenalSub(subId) {
    uiState.activeArsenalSub = subId;
    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.arsenalSub === subId);
    });
    global.document.querySelectorAll("#view-arsenal .char-subpanel").forEach((pan) => {
      pan.classList.toggle("active", pan.id === subId);
    });
    playSfx("page");
    renderActiveView();
  }

  function renderAll() {
    renderHeaderAndChrome();
    renderActiveView();
  }

  /* --------------------------------------------------------------------------
     8. BINDING DE EVENTOS ESTÁTICOS & BOOTSTRAP
     -------------------------------------------------------------------------- */
  function bindEvents() {
    const byId = (id) => global.document.getElementById(id);

    if (byId("btn-brand-home")) byId("btn-brand-home").onclick = () => switchView("view-home");
    if (byId("btn-hdr-gold")) byId("btn-hdr-gold").onclick = openGoldModal;
    if (byId("btn-hdr-time")) byId("btn-hdr-time").onclick = openTimeModal;
    if (byId("btn-hdr-theme")) byId("btn-hdr-theme").onclick = cycleThemeMode;
    if (byId("btn-hdr-contrast")) byId("btn-hdr-contrast").onclick = toggleHighContrast;
    if (byId("btn-hdr-gm")) byId("btn-hdr-gm").onclick = openGmPinModal;
    if (byId("btn-hdr-audio")) {
      byId("btn-hdr-audio").onclick = () => {
        uiState.audioMuted = !uiState.audioMuted;
        savePrefs();
        applyVisualPreferences();
      };
    }

    global.document.querySelectorAll("#main-nav .nav-tab").forEach((tab) => {
      tab.onclick = () => { playSfx("click"); switchView(tab.dataset.view); };
    });

    global.document.querySelectorAll("#ficha-subtabs .char-subtab").forEach((btn) => {
      btn.onclick = () => switchFichaSub(btn.dataset.fichaSub);
    });

    global.document.querySelectorAll("#arsenal-subtabs .char-subtab").forEach((btn) => {
      btn.onclick = () => switchArsenalSub(btn.dataset.arsenalSub);
    });

    // Capítulo 0
    if (byId("btn-home-new-hero")) {
      byId("btn-home-new-hero").onclick = () => {
        if (global.LIVRO_ALMA_WIZARD && typeof global.LIVRO_ALMA_WIZARD.startNew === "function") {
          global.LIVRO_ALMA_WIZARD.startNew();
        }
        switchView("view-wizard");
      };
    }
    if (byId("btn-wizard-cancel")) {
      byId("btn-wizard-cancel").onclick = () => switchView("view-home");
    }
    if (byId("btn-home-export-json")) byId("btn-home-export-json").onclick = exportBackupJson;
    if (byId("btn-home-import-json") && byId("input-home-import-json")) {
      byId("btn-home-import-json").onclick = () => byId("input-home-import-json").click();
      byId("input-home-import-json").onchange = (e) => {
        if (e.target.files && e.target.files[0]) handleImportBackupFile(e.target.files[0]);
        e.target.value = "";
      };
    }

    // Modal universal
    if (byId("btn-app-modal-close")) byId("btn-app-modal-close").onclick = closeDialog;
    if (byId("app-modal-backdrop")) {
      byId("app-modal-backdrop").onclick = (e) => {
        if (e.target === byId("app-modal-backdrop")) closeDialog();
      };
    }
    global.document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDialog();
    });
  }

  function registerSubmodules() {
    const modules = [
      global.LIVRO_ALMA_WIZARD,
      global.LIVRO_ALMA_RELIQUIAS_UI,
      global.LIVRO_ALMA_BANCADAS_UI,
      global.LIVRO_ALMA_OFICINA_UI,
      global.LIVRO_ALMA_ARENA,
      global.LIVRO_ALMA_CODEX_UI,
      global.LIVRO_ALMA_MESTRE_HUB
    ];
    modules.forEach((mod) => {
      if (mod && typeof mod.init === "function") {
        try { mod.init(API); } catch (err) { console.error("Erro ao inicializar módulo UI:", err); }
      }
    });
  }

  function registerServiceWorker() {
    if ("serviceWorker" in global.navigator && /^https?:$/i.test(global.location.protocol)) {
      global.navigator.serviceWorker.register("sw.js").catch(() => { /* offline dev fallback */ });
    }
  }

  function boot() {
    if (uiState.booted) return;
    uiState.booted = true;
    loadPrefs();

    const st = getStore();
    if (st && typeof st.init === "function") st.init();
    if (st && typeof st.on === "function") {
      ["vitals:recalc", "time:changed", "gm:changed", "titles:changed", "spells:changed", "inventory:changed"].forEach((ev) => {
        st.on(ev, () => renderHeaderAndChrome());
      });
    }

    const gl = getGlossary();
    if (gl && typeof gl.init === "function") gl.init(API);

    bindEvents();
    registerSubmodules();
    renderAll();
    registerServiceWorker();
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SHELL`)
     -------------------------------------------------------------------------- */
  const API = {
    getActiveView: () => uiState.activeView,
    getActiveFichaSub: () => uiState.activeFichaSub,
    getActiveArsenalSub: () => uiState.activeArsenalSub,
    switchView,
    switchFichaSub,
    switchArsenalSub,
    renderAll,
    renderHeaderAndChrome,
    renderHomeView,
    openDialog,
    closeDialog,
    openGoldModal,
    openTimeModal,
    openGmPinModal,
    toast,
    enhanceGlossary,
    getProfileClassSummary,
    getProfileSpeciesName,
    getProfileTotalGoldPo,
    fmtPo,
    esc,
    playSfx
  };

  global.LIVRO_ALMA_SHELL = API;

  if (global.document.readyState === "loading") {
    global.document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
