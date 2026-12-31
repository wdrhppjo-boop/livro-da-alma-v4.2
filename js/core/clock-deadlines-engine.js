/* ============================================================================
   LIVRO DA ALMA v8.13 — RELÓGIO VIVO ANTIGO DO GRIMÓRIO
   Arquivo: js/core/clock-deadlines-engine.js
   Exportação Global: window.LIVRO_ALMA_CLOCK (+ module.exports p/ node:test)
   Recursos:
     - Grande relógio antigo de ponteiro em SVG barroco (adaptável ao tema ativo)
       com janela astronômica Sol/Lua e ponteiros que giram de forma animada
       pela quantidade de tempo avançada
     - Controles diretos de Descanso Curto (+1h), Descanso Longo (+8h / Transe)
       e Timeskip (quantidade + unidade: minutos, horas, dias, semanas, meses)
   ============================================================================ */

(function (global) {
  "use strict";

  const MINUTES_PER_DAY = 1440;

  const TIME_UNITS = {
    min:   { id: "min",   label: "Minuto(s)",      minutes: 1 },
    hour:  { id: "hour",  label: "Hora(s)",        minutes: 60 },
    day:   { id: "day",   label: "Dia(s)",         minutes: 1440 },
    week:  { id: "week",  label: "Semana(s)",      minutes: 10080 },
    month: { id: "month", label: "Mês(es) (30d)",  minutes: 43200 }
  };

  // Estado visual acumulado dos ponteiros para transições contínuas no modal
  const animState = {
    minuteDeg: 0,
    hourDeg: 240,
    skyDeg: 120,
    initialized: false
  };

  function getStore()  { return global.LIVRO_ALMA_STORE || null; }
  function getShell()  { return global.LIVRO_ALMA_SHELL || null; }
  function getTime()   { return global.LIVRO_ALMA_TIME || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  /* --------------------------------------------------------------------------
     1. LÓGICA PURA DE TEMPO & PONTEIROS (TESTÁVEL EM node:test)
     -------------------------------------------------------------------------- */
  function convertToMinutes(qty, unit) {
    const n = Number(qty);
    if (!Number.isFinite(n) || n <= 0) return 0;
    const u = TIME_UNITS[String(unit || "hour").toLowerCase()] || TIME_UNITS.hour;
    return Math.max(1, Math.round(n * u.minutes));
  }

  function ensureCampaignTime(camp) {
    if (!camp || typeof camp !== "object") return { day: 1, totalMinutes: 480 };
    if (!camp.time || typeof camp.time !== "object") camp.time = { day: 1, totalMinutes: 480 };
    const day = Math.max(1, parseInt(camp.time.day, 10) || 1);
    if (!Number.isFinite(Number(camp.time.totalMinutes))) {
      camp.time.totalMinutes = (day - 1) * MINUTES_PER_DAY + 480; // 08:00
    } else {
      camp.time.totalMinutes = Math.max(0, Math.floor(Number(camp.time.totalMinutes)));
    }
    camp.time.day = Math.floor(camp.time.totalMinutes / MINUTES_PER_DAY) + 1;
    return camp.time;
  }

  function decomposeMinutes(totalMinutes) {
    const safe = Math.max(0, Math.floor(Number(totalMinutes) || 0));
    const day = Math.floor(safe / MINUTES_PER_DAY) + 1;
    const minOfDay = safe % MINUTES_PER_DAY;
    const hour = Math.floor(minOfDay / 60);
    const minute = minOfDay % 60;
    const pad = (v) => String(v).padStart(2, "0");
    const timeStr = `${pad(hour)}:${pad(minute)}`;

    let dayPart = "Noite";
    let skyPhase = "night";
    if (hour >= 5 && hour < 7)        { dayPart = "Aurora";     skyPhase = "dawn"; }
    else if (hour >= 7 && hour < 12)  { dayPart = "Manhã";      skyPhase = "day"; }
    else if (hour >= 12 && hour < 14) { dayPart = "Meio-dia";   skyPhase = "day"; }
    else if (hour >= 14 && hour < 18) { dayPart = "Tarde";      skyPhase = "day"; }
    else if (hour >= 18 && hour < 20) { dayPart = "Crepúsculo"; skyPhase = "dusk"; }
    else if (hour >= 20 || hour < 2)  { dayPart = "Noite";      skyPhase = "night"; }
    else                              { dayPart = "Madrugada";  skyPhase = "night"; }

    return {
      totalMinutes: safe,
      day,
      hour,
      minute,
      minOfDay,
      timeStr,
      timeLabel: timeStr,
      dayPart,
      periodLabel: dayPart,
      skyPhase,
      fullLabel: `Dia ${day} · ${timeStr} (${dayPart})`
    };
  }

  function formatDurationLabel(minutes) {
    const m = Math.max(0, Math.floor(Number(minutes) || 0));
    if (m < 60) return `${m} min`;
    if (m < MINUTES_PER_DAY) {
      const h = Math.floor(m / 60);
      const rm = m % 60;
      return rm > 0 ? `${h}h ${rm}min` : `${h}h`;
    }
    const d = Math.floor(m / MINUTES_PER_DAY);
    const rh = Math.floor((m % MINUTES_PER_DAY) / 60);
    return rh > 0 ? `${d} dia(s) e ${rh}h` : `${d} dia(s)`;
  }

  /* --------------------------------------------------------------------------
     2. MOTOR DE AVANÇO DO TEMPO (PURO — SOMENTE RELÓGIO)
     -------------------------------------------------------------------------- */
  function getNowInfo() {
    const st = getStore();
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const t = ensureCampaignTime(camp);
    return decomposeMinutes(t.totalMinutes);
  }

  function advanceTimeMinutes(deltaMinutes, opts) {
    const st = getStore();
    if (!st) return { ok: false };
    const o = opts || {};
    const delta = Math.max(0, Math.floor(Number(deltaMinutes) || 0));
    const camp = st.getCampaign();
    const t = ensureCampaignTime(camp);
    const prevTotal = t.totalMinutes;
    const nextTotal = prevTotal + delta;

    t.totalMinutes = nextTotal;
    t.day = Math.floor(nextTotal / MINUTES_PER_DAY) + 1;

    const info = decomposeMinutes(nextTotal);
    st.save(o.reason || "clock:advance");
    st.emit("clock:changed", {
      prevTotal,
      nextTotal,
      deltaMinutes: delta,
      info
    });

    return {
      ok: true,
      prevTotal,
      nextTotal,
      deltaMinutes: delta,
      info,
      after: info
    };
  }

  /* --------------------------------------------------------------------------
     3. GRANDE RELÓGIO ANTIGO DE PONTEIRO (SVG BARROCO ANIMADO + TIMESKIP)
     -------------------------------------------------------------------------- */
  function buildAntiqueClockSvg() {
    const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    const tickMarks = [];
    for (let i = 0; i < 60; i++) {
      const ang = i * 6;
      const isMajor = i % 5 === 0;
      tickMarks.push(
        `<line x1="160" y1="${isMajor ? 25 : 28}" x2="160" y2="${isMajor ? 36 : 33}" transform="rotate(${ang} 160 160)" class="${isMajor ? "la-clk-tick-major" : "la-clk-tick-minor"}" />`
      );
    }

    const romanNodes = romans.map((txt, idx) => {
      const rad = ((idx * 30) - 90) * (Math.PI / 180);
      const x = (160 + Math.cos(rad) * 104).toFixed(1);
      const y = (160 + Math.sin(rad) * 104 + 5).toFixed(1);
      return `<text x="${x}" y="${y}" text-anchor="middle" class="la-clk-roman">${txt}</text>`;
    }).join("");

    return `
      <svg class="la-antique-clock-svg" viewBox="0 0 320 320" role="img" aria-label="Relógio Antigo do Grimório">
        <defs>
          <radialGradient id="laClkFaceGrad" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="var(--la-clk-face-inner)" />
            <stop offset="78%" stop-color="var(--la-clk-face-mid)" />
            <stop offset="100%" stop-color="var(--la-clk-face-edge)" />
          </radialGradient>
          <linearGradient id="laClkRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--la-clk-rim-hi)" />
            <stop offset="50%" stop-color="var(--la-clk-rim-mid)" />
            <stop offset="100%" stop-color="var(--la-clk-rim-lo)" />
          </linearGradient>
          <clipPath id="laClkSkyClip">
            <path d="M 118 118 A 46 46 0 0 1 202 118 Z" />
          </clipPath>
        </defs>

        <!-- Moldura Externa em Bronze/Ouro Envelhecido -->
        <circle cx="160" cy="160" r="154" fill="url(#laClkRimGrad)" class="la-clk-outer-rim" />
        <circle cx="160" cy="160" r="144" fill="none" class="la-clk-bezel-ring" />
        <circle cx="160" cy="160" r="139" fill="url(#laClkFaceGrad)" class="la-clk-face" />

        <!-- Ornamentos Cardeais na Borda -->
        <circle cx="160" cy="11" r="4" class="la-clk-rivet" />
        <circle cx="309" cy="160" r="4" class="la-clk-rivet" />
        <circle cx="160" cy="309" r="4" class="la-clk-rivet" />
        <circle cx="11" cy="160" r="4" class="la-clk-rivet" />

        <!-- Anel Guilloché Interno -->
        <circle cx="160" cy="160" r="82" fill="none" class="la-clk-inner-ring" />
        <circle cx="160" cy="160" r="76" fill="none" class="la-clk-inner-ring-dash" />

        <!-- Janela Astronômica Sol / Lua (gira 360° em 24h) -->
        <g clip-path="url(#laClkSkyClip)">
          <rect x="112" y="70" width="96" height="52" class="la-clk-sky-bg" />
          <g id="la-clk-sky-wheel" class="la-clk-sky-wheel">
            <!-- Sol (Topo ao Meio-dia) -->
            <circle cx="160" cy="88" r="10" class="la-clk-sun" />
            <g class="la-clk-sun-rays">
              <line x1="160" y1="73" x2="160" y2="76" />
              <line x1="160" y1="100" x2="160" y2="103" />
              <line x1="145" y1="88" x2="148" y2="88" />
              <line x1="172" y1="88" x2="175" y2="88" />
              <line x1="149" y1="77" x2="152" y2="80" />
              <line x1="168" y1="96" x2="171" y2="99" />
              <line x1="171" y1="77" x2="168" y2="80" />
              <line x1="152" y1="96" x2="149" y2="99" />
            </g>
            <!-- Lua (Topo à Meia-noite) -->
            <path d="M 164 146 A 9 9 0 1 1 155 137 A 7 7 0 1 0 164 146 Z" class="la-clk-moon" />
            <circle cx="144" cy="144" r="1.4" class="la-clk-star" />
            <circle cx="176" cy="141" r="1.2" class="la-clk-star" />
            <circle cx="168" cy="154" r="1.1" class="la-clk-star" />
          </g>
        </g>
        <path d="M 118 118 A 46 46 0 0 1 202 118 Z" fill="none" class="la-clk-sky-frame" />

        <!-- Inscrição Barroca -->
        <text x="160" y="218" text-anchor="middle" class="la-clk-motto">TEMPUS FUGIT</text>

        <!-- Marcações de Minutos/Horas e Algarismos Romanos -->
        <g>${tickMarks.join("")}</g>
        <g>${romanNodes}</g>

        <!-- Ponteiro das Horas (Espada Barroca) -->
        <g id="la-clk-hand-hour" class="la-clk-hand la-clk-hand-hour">
          <path d="M 160 176 L 155.5 160 L 157 104 L 153 96 L 160 80 L 167 96 L 163 104 L 164.5 160 Z" />
        </g>

        <!-- Ponteiro dos Minutos (Lança Filigranada) -->
        <g id="la-clk-hand-minute" class="la-clk-hand la-clk-hand-minute">
          <path d="M 160 182 L 157 160 L 158.2 58 L 155.5 52 L 160 36 L 164.5 52 L 161.8 58 L 163 160 Z" />
        </g>

        <!-- Pino Central em Latão -->
        <circle cx="160" cy="160" r="8.5" class="la-clk-pin-outer" />
        <circle cx="160" cy="160" r="3.6" class="la-clk-pin-inner" />
      </svg>`;
  }

  function syncHandAnglesFromMinutes(totalMinutes, animateDeltaMinutes) {
    const info = decomposeMinutes(totalMinutes);
    const targetMinMod = (info.minute * 6);
    const targetHourMod = ((info.hour % 12) * 30) + (info.minute * 0.5);
    // Sol no topo (0deg) ao meio-dia (12:00); Lua no topo (180deg) à meia-noite (00:00)
    const targetSkyMod = ((info.minOfDay - 720) / 1440) * 360;

    if (!animState.initialized || !animateDeltaMinutes || animateDeltaMinutes <= 0) {
      animState.minuteDeg = targetMinMod;
      animState.hourDeg = targetHourMod;
      animState.skyDeg = targetSkyMod;
      animState.initialized = true;
      return;
    }

    // Gira proporcionalmente ao tempo avançado (com limite suave para timeskips longos)
    const exactMinDelta = animateDeltaMinutes * 6;
    const exactHourDelta = animateDeltaMinutes * 0.5;
    const exactSkyDelta = (animateDeltaMinutes / 1440) * 360;

    if (animateDeltaMinutes <= 720) {
      animState.minuteDeg += exactMinDelta;
      animState.hourDeg += exactHourDelta;
      animState.skyDeg += exactSkyDelta;
    } else {
      const curMinMod = ((animState.minuteDeg % 360) + 360) % 360;
      const diffMin = ((targetMinMod - curMinMod) + 360) % 360;
      animState.minuteDeg += (4 * 360) + diffMin;

      const curHourMod = ((animState.hourDeg % 360) + 360) % 360;
      const diffHour = ((targetHourMod - curHourMod) + 360) % 360;
      animState.hourDeg += (2 * 360) + diffHour;

      const curSkyMod = ((animState.skyDeg % 360) + 360) % 360;
      const diffSky = ((targetSkyMod - curSkyMod) + 360) % 360;
      animState.skyDeg += 360 + diffSky;
    }
  }

  function applyHandsTransform(rootEl, animate) {
    if (!rootEl) return;
    const hHand = rootEl.querySelector("#la-clk-hand-hour");
    const mHand = rootEl.querySelector("#la-clk-hand-minute");
    const sky = rootEl.querySelector("#la-clk-sky-wheel");
    const dur = animate ? "1.35s" : "0s";
    [hHand, mHand, sky].forEach((el) => {
      if (el) el.style.transition = animate ? `transform ${dur} cubic-bezier(0.22, 0.88, 0.28, 1)` : "none";
    });
    if (hHand) hHand.style.transform = `rotate(${animState.hourDeg}deg)`;
    if (mHand) mHand.style.transform = `rotate(${animState.minuteDeg}deg)`;
    if (sky) sky.style.transform = `rotate(${animState.skyDeg}deg)`;
  }

  function openClockModal() {
    const sh = getShell();
    const st = getStore();
    const tm = getTime();
    if (!sh || !st) return;

    const startInfo = getNowInfo();
    syncHandAnglesFromMinutes(startInfo.totalMinutes, 0);

    let lastSkipQty = 2;
    let lastSkipUnit = "hour";
    let statusMessage = "";

    const renderBody = (body, animateClock) => {
      if (!body) return;
      const curProf = st.getActiveProfile();
      const info = getNowInfo();
      const longHrs = tm && typeof tm.getLongRestDurationHours === "function"
        ? tm.getLongRestDurationHours(curProf)
        : 8;

      body.innerHTML = `
        <div class="no-glossary la-clock-modal-root">
          <div class="la-clock-hero-grid">
            <div class="la-clock-dial-col">
              <div class="la-clock-frame">
                ${buildAntiqueClockSvg()}
              </div>
              <div class="la-clock-readout" data-testid="clock-readout">
                <div class="la-clock-day">Dia ${info.day}</div>
                <div class="la-clock-time tabular-nums">${esc(info.timeStr)}</div>
                <div class="la-clock-part">${esc(info.dayPart)}</div>
              </div>
              <div id="la-clk-status-note" class="la-clock-status-note">${statusMessage ? esc(statusMessage) : ""}</div>
            </div>

            <div class="la-clock-controls-col">
              <div class="parchment-box">
                <div class="mini-label" style="margin-bottom:0.35rem;">Descansos de Mesa (5.5e)</div>
                <div class="la-clock-rest-btns">
                  <button type="button" id="btn-clk-short-rest" class="btn btn-emerald">
                    Descanso Curto (+1h)
                  </button>
                  <button type="button" id="btn-clk-long-rest" class="btn btn-gold">
                    Descanso Longo (+${longHrs}h)
                  </button>
                </div>
                <div class="muted-note" style="font-size:0.76rem; margin-top:0.4rem;">
                  Os descansos abrem o painel de recuperação de PV, Dados de Vida e recursos, e giram o relógio automaticamente ao concluir.
                </div>
              </div>

              <div class="parchment-box">
                <div class="mini-label" style="margin-bottom:0.35rem;">Timeskip — Passagem Livre do Tempo</div>
                <div class="la-clock-timeskip-row">
                  <label for="clk-skip-qty" class="sr-only">Quantidade de tempo</label>
                  <input type="number" id="clk-skip-qty" name="timeskipQty" min="1" max="999" value="${lastSkipQty}" aria-label="Quantidade de tempo">
                  <label for="clk-skip-unit" class="sr-only">Medida de tempo</label>
                  <select id="clk-skip-unit" name="timeskipUnit" aria-label="Medida de tempo">
                    <option value="min" ${lastSkipUnit === "min" ? "selected" : ""}>Minuto(s)</option>
                    <option value="hour" ${lastSkipUnit === "hour" ? "selected" : ""}>Hora(s)</option>
                    <option value="day" ${lastSkipUnit === "day" ? "selected" : ""}>Dia(s)</option>
                    <option value="week" ${lastSkipUnit === "week" ? "selected" : ""}>Semana(s)</option>
                    <option value="month" ${lastSkipUnit === "month" ? "selected" : ""}>Mês(es)</option>
                  </select>
                  <button type="button" id="btn-clk-apply-skip" class="btn btn-wax">Avançar Relógio</button>
                </div>
                <div class="inline-controls wrap" style="margin-top:0.45rem; gap:0.3rem;">
                  <button type="button" class="btn btn-ink btn-sm" data-clk-quick="10:min">+10 min</button>
                  <button type="button" class="btn btn-ink btn-sm" data-clk-quick="1:hour">+1 hora</button>
                  <button type="button" class="btn btn-ink btn-sm" data-clk-quick="4:hour">+4 horas</button>
                  <button type="button" class="btn btn-ink btn-sm" data-clk-quick="1:day">+1 dia</button>
                </div>
              </div>
            </div>
          </div>
        </div>`;

      applyHandsTransform(body, false);
      if (animateClock && animateClock.deltaMinutes > 0) {
        syncHandAnglesFromMinutes(info.totalMinutes, animateClock.deltaMinutes);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            applyHandsTransform(body, true);
          });
        });
      }

      const qtyInp = body.querySelector("#clk-skip-qty");
      const unitSel = body.querySelector("#clk-skip-unit");
      if (qtyInp) qtyInp.oninput = (e) => { lastSkipQty = Math.max(1, parseInt(e.target.value, 10) || 1); };
      if (unitSel) unitSel.onchange = (e) => { lastSkipUnit = e.target.value || "hour"; };

      const runTimeskip = (qty, unit) => {
        const delta = convertToMinutes(qty, unit);
        if (delta <= 0) return;
        const res = advanceTimeMinutes(delta, { source: "timeskip", reason: "clock:timeskip" });
        if (!res.ok) return;
        playSfx("page");
        statusMessage = `Tempo avançado em +${formatDurationLabel(delta)} → ${res.info.fullLabel}`;
        if (typeof sh.renderAll === "function") sh.renderAll();

        // Atualiza o relógio mantendo o SVG vivo para girar suavemente sem recriar o DOM
        const readout = body.querySelector(".la-clock-readout");
        if (readout) {
          readout.innerHTML = `
            <div class="la-clock-day">Dia ${res.info.day}</div>
            <div class="la-clock-time tabular-nums">${esc(res.info.timeStr)}</div>
            <div class="la-clock-part">${esc(res.info.dayPart)}</div>`;
        }
        const statusEl = body.querySelector("#la-clk-status-note");
        if (statusEl) statusEl.textContent = statusMessage;

        syncHandAnglesFromMinutes(res.nextTotal, delta);
        applyHandsTransform(body, true);
      };

      const btnSkip = body.querySelector("#btn-clk-apply-skip");
      if (btnSkip) {
        btnSkip.onclick = () => {
          const q = qtyInp ? Math.max(1, parseInt(qtyInp.value, 10) || 1) : lastSkipQty;
          const u = unitSel ? unitSel.value : lastSkipUnit;
          lastSkipQty = q;
          lastSkipUnit = u;
          runTimeskip(q, u);
        };
      }

      body.querySelectorAll("[data-clk-quick]").forEach((btn) => {
        btn.onclick = () => {
          const [qStr, u] = String(btn.dataset.clkQuick || "1:hour").split(":");
          runTimeskip(parseInt(qStr, 10) || 1, u || "hour");
        };
      });

      const btnShort = body.querySelector("#btn-clk-short-rest");
      if (btnShort) {
        btnShort.onclick = () => {
          if (tm && typeof tm.openShortRestModal === "function") tm.openShortRestModal(curProf);
        };
      }

      const btnLong = body.querySelector("#btn-clk-long-rest");
      if (btnLong) {
        btnLong.onclick = () => {
          if (tm && typeof tm.openLongRestModal === "function") tm.openLongRestModal(curProf);
        };
      }
    };

    const body = sh.openDialog("Relógio Vivo do Grimório", "", "modal-lg");
    renderBody(body, null);
  }

  const api = {
    TIME_UNITS,
    convertToMinutes,
    ensureCampaignTime,
    decomposeMinutes,
    formatDurationLabel,
    getNowInfo,
    advanceTimeMinutes,
    openClockModal
  };

  if (typeof global !== "undefined") global.LIVRO_ALMA_CLOCK = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
