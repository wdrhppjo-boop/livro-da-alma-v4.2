/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 4, ENTREGA 4.1: CÂMERA MULTI-TOQUE HiDPI (<canvas>)
   Arquivo: js/core/canvas-viewport.js
   Exportação Global: window.LIVRO_ALMA_CANVAS_VIEWPORT
   Uso:
     - Base compartilhada para a Nova Árvore da Alma (Lote 4) e para o
       Renderizador Cartográfico de Masmorras HiDPI (Lote 6)
   Recursos:
     - Backing store HiDPI automático (devicePixelRatio até 2.5×) via
       ResizeObserver com renderização sob demanda (zero custo em repouso)
     - Zoom potente de 18% (0.18×) até 550% (5.5×) sem perda de nitidez
     - Gestos nativos mobile: Pinch-to-Zoom ancorado no ponto médio dos 2
       dedos, Pan com 1 dedo + inércia suave, Duplo Toque e Roda do Mouse
     - Dock de Zoom para 1 polegar (+/−, slider contínuo, %, Enquadrar)
     - Conversão precisa screenToWorld / worldToScreen, animações suaves de
       câmera (fitBounds / focusPoint) e exportação PNG offscreen em HiDPI
   ============================================================================ */

(function (global) {
  "use strict";

  const DEFAULT_MIN_SCALE = 0.18;
  const DEFAULT_MAX_SCALE = 5.5;
  const MAX_DPR = 2.5;

  let stylesInjected = false;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function nowMs() {
    return (global.performance && typeof global.performance.now === "function")
      ? global.performance.now()
      : Date.now();
  }

  function injectStylesOnce() {
    if (stylesInjected || !global.document || !global.document.head) return;
    if (global.document.getElementById("canvas-viewport-styles")) {
      stylesInjected = true;
      return;
    }
    stylesInjected = true;

    const style = global.document.createElement("style");
    style.id = "canvas-viewport-styles";
    style.textContent = `
      .cvp-stage {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 360px;
        overflow: hidden;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        cursor: grab;
        background: #0b101b;
      }
      .cvp-stage.cvp-dragging {
        cursor: grabbing;
      }
      .cvp-stage.cvp-pointer {
        cursor: pointer;
      }
      .cvp-canvas {
        display: block;
        width: 100%;
        height: 100%;
        touch-action: none;
      }
      .cvp-zoom-dock {
        position: absolute;
        right: 10px;
        bottom: 10px;
        z-index: 12;
        display: flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.32rem 0.44rem;
        border-radius: 12px;
        background: rgba(12, 18, 32, 0.9);
        border: 1px solid rgba(250, 204, 21, 0.38);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.48);
        backdrop-filter: blur(6px);
      }
      .cvp-zoom-btn {
        width: 34px;
        height: 34px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(30, 41, 59, 0.95);
        color: #f8fafc;
        font-size: 1rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
      .cvp-zoom-btn:hover {
        border-color: rgba(250, 204, 21, 0.65);
        background: rgba(51, 65, 85, 0.98);
      }
      .cvp-zoom-btn:active {
        transform: scale(0.94);
      }
      .cvp-zoom-slider {
        width: 92px;
        accent-color: #eab308;
        cursor: pointer;
        margin: 0 2px;
      }
      .cvp-zoom-pct {
        min-width: 46px;
        text-align: center;
        font-size: 0.75rem;
        font-weight: 800;
        color: #fde047;
        background: transparent;
        border: none;
        cursor: pointer;
        padding: 0.15rem 0.2rem;
      }
      @media (max-width: 640px) {
        .cvp-zoom-dock {
          right: 8px;
          bottom: 8px;
          padding: 0.26rem 0.36rem;
        }
        .cvp-zoom-slider {
          width: 66px;
        }
        .cvp-zoom-btn {
          width: 32px;
          height: 32px;
        }
      }
    `;
    global.document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     FÁBRICA DE VIEWPORT HiDPI MULTI-TOQUE (`create`)
     -------------------------------------------------------------------------- */
  function create(containerEl, options) {
    if (!containerEl) return null;
    injectStylesOnce();

    const opts = options || {};
    const minScale = Math.max(0.05, Number(opts.minScale) || DEFAULT_MIN_SCALE);
    const maxScale = Math.max(minScale + 0.5, Number(opts.maxScale) || DEFAULT_MAX_SCALE);
    const showDock = opts.showDock !== false;
    const enableInertia = opts.inertia !== false;

    const cam = {
      x: Number(opts.initialCam && opts.initialCam.x) || 0,
      y: Number(opts.initialCam && opts.initialCam.y) || 0,
      scale: clamp(Number(opts.initialCam && opts.initialCam.scale) || 1, minScale, maxScale)
    };

    const stageEl = global.document.createElement("div");
    stageEl.className = "cvp-stage";
    if (opts.heightPx) stageEl.style.height = `${opts.heightPx}px`;

    const canvas = global.document.createElement("canvas");
    canvas.className = "cvp-canvas";
    stageEl.appendChild(canvas);

    let sliderEl = null;
    let pctEl = null;

    if (showDock) {
      const dock = global.document.createElement("div");
      dock.className = "cvp-zoom-dock no-glossary";
      dock.innerHTML = `
        <button type="button" class="cvp-zoom-btn" data-cvp-act="zout" title="Afastar (−)">−</button>
        <input type="range" class="cvp-zoom-slider" min="${Math.round(minScale * 100)}" max="${Math.round(maxScale * 100)}" step="5" value="${Math.round(cam.scale * 100)}" aria-label="Zoom do mapa">
        <button type="button" class="cvp-zoom-btn" data-cvp-act="zin" title="Aproximar (+)">+</button>
        <button type="button" class="cvp-zoom-pct" data-cvp-act="fit" title="Enquadrar tudo">${Math.round(cam.scale * 100)}%</button>
      `;
      stageEl.appendChild(dock);
      sliderEl = dock.querySelector(".cvp-zoom-slider");
      pctEl = dock.querySelector(".cvp-zoom-pct");
    }

    containerEl.innerHTML = "";
    containerEl.appendChild(stageEl);

    const ctx = canvas.getContext("2d", { alpha: true });

    let width = 600;
    let height = Number(opts.heightPx) || 520;
    let dpr = Math.min(global.devicePixelRatio || 1, MAX_DPR);
    let destroyed = false;
    let renderScheduled = false;
    let animRaf = null;
    let inertiaRaf = null;
    let lastBounds = opts.worldBounds || null;
    let clampBounds = opts.clampBounds || null;

    function getEffectiveMinScale() {
      if (!clampBounds) return minScale;
      const bw = Math.max(1, clampBounds.maxX - clampBounds.minX);
      const bh = Math.max(1, clampBounds.maxY - clampBounds.minY);
      const coverScale = Math.max(width / bw, height / bh);
      return Math.min(maxScale, Math.max(minScale, coverScale));
    }

    function clampCameraState(x, y, scale) {
      const effMin = getEffectiveMinScale();
      const s = clamp(Number(scale) || 1, effMin, maxScale);
      let cx = Number(x) || 0;
      let cy = Number(y) || 0;
      if (clampBounds) {
        const minCamX = width - clampBounds.maxX * s;
        const maxCamX = -clampBounds.minX * s;
        const minCamY = height - clampBounds.maxY * s;
        const maxCamY = -clampBounds.minY * s;
        cx = minCamX <= maxCamX ? clamp(cx, minCamX, maxCamX) : (minCamX + maxCamX) / 2;
        cy = minCamY <= maxCamY ? clamp(cy, minCamY, maxCamY) : (minCamY + maxCamY) / 2;
      }
      return { x: cx, y: cy, scale: s };
    }

    function syncSliderMin() {
      if (!sliderEl) return;
      const minPct = Math.ceil(getEffectiveMinScale() * 100);
      sliderEl.min = String(Math.min(Math.round(maxScale * 100), Math.max(1, minPct)));
    }

    function updateDockReadout() {
      syncSliderMin();
      const pct = Math.round(cam.scale * 100);
      if (sliderEl) sliderEl.value = String(pct);
      if (pctEl) pctEl.textContent = `${pct}%`;
    }

    function notifyCameraChange() {
      updateDockReadout();
      if (typeof opts.onCameraChange === "function") {
        opts.onCameraChange({ x: cam.x, y: cam.y, scale: cam.scale });
      }
    }

    function screenToWorld(sx, sy) {
      return {
        x: (sx - cam.x) / cam.scale,
        y: (sy - cam.y) / cam.scale
      };
    }

    function worldToScreen(wx, wy) {
      return {
        x: wx * cam.scale + cam.x,
        y: wy * cam.scale + cam.y
      };
    }

    function resetScreenTransform(targetCtx) {
      const c = targetCtx || ctx;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function applyWorldTransform(targetCtx) {
      const c = targetCtx || ctx;
      if (!c) return;
      c.setTransform(dpr * cam.scale, 0, 0, dpr * cam.scale, dpr * cam.x, dpr * cam.y);
    }

    function resize() {
      if (destroyed) return;
      const rect = stageEl.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width || width));
      const nextH = Math.max(1, Math.round(rect.height || height));
      const nextDpr = Math.min(global.devicePixelRatio || 1, MAX_DPR);

      const changed = nextW !== width || nextH !== height || nextDpr !== dpr ||
        canvas.width !== Math.round(nextW * nextDpr) ||
        canvas.height !== Math.round(nextH * nextDpr);

      width = nextW;
      height = nextH;
      dpr = nextDpr;

      if (clampBounds) {
        const clamped = clampCameraState(cam.x, cam.y, cam.scale);
        cam.x = clamped.x;
        cam.y = clamped.y;
        cam.scale = clamped.scale;
        updateDockReadout();
      } else {
        syncSliderMin();
      }

      if (changed) {
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        requestRender();
      }
    }

    function drawNow() {
      renderScheduled = false;
      if (destroyed || !ctx) return;

      resetScreenTransform(ctx);
      ctx.clearRect(0, 0, width, height);

      if (typeof opts.onRender === "function") {
        opts.onRender(ctx, api);
      }
    }

    function requestRender() {
      if (destroyed || renderScheduled) return;
      renderScheduled = true;
      global.requestAnimationFrame(drawNow);
    }

    function cancelMotion() {
      if (animRaf) {
        global.cancelAnimationFrame(animRaf);
        animRaf = null;
      }
      if (inertiaRaf) {
        global.cancelAnimationFrame(inertiaRaf);
        inertiaRaf = null;
      }
    }

    function setCamera(x, y, scale) {
      cancelMotion();
      const clamped = clampCameraState(x, y, scale);
      cam.x = clamped.x;
      cam.y = clamped.y;
      cam.scale = clamped.scale;
      notifyCameraChange();
      requestRender();
    }

    function animateTo(tx, ty, tScale, durationMs) {
      cancelMotion();
      const target = clampCameraState(tx, ty, tScale);
      const sx = cam.x;
      const sy = cam.y;
      const ss = cam.scale;
      const start = nowMs();
      const dur = Math.max(60, Number(durationMs) || 240);

      const tick = () => {
        if (destroyed) return;
        const t = clamp((nowMs() - start) / dur, 0, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const step = clampCameraState(
          sx + (target.x - sx) * ease,
          sy + (target.y - sy) * ease,
          ss + (target.scale - ss) * ease
        );
        cam.x = step.x;
        cam.y = step.y;
        cam.scale = step.scale;
        notifyCameraChange();
        requestRender();
        if (t < 1) animRaf = global.requestAnimationFrame(tick);
        else animRaf = null;
      };
      animRaf = global.requestAnimationFrame(tick);
    }

    function zoomAt(sx, sy, targetScale, animate) {
      const effMin = getEffectiveMinScale();
      const nextS = clamp(Number(targetScale) || cam.scale, effMin, maxScale);
      const wPt = screenToWorld(sx, sy);
      const nx = sx - wPt.x * nextS;
      const ny = sy - wPt.y * nextS;
      if (animate) animateTo(nx, ny, nextS, 190);
      else setCamera(nx, ny, nextS);
    }

    function zoomBy(factor, animate) {
      zoomAt(width / 2, height / 2, cam.scale * (Number(factor) || 1), animate !== false);
    }

    function focusPoint(wx, wy, targetScale, animate) {
      const effMin = getEffectiveMinScale();
      const sc = clamp(Number(targetScale) || cam.scale, effMin, maxScale);
      const tx = width / 2 - wx * sc;
      const ty = height / 2 - wy * sc;
      if (animate === false) setCamera(tx, ty, sc);
      else animateTo(tx, ty, sc, 250);
    }

    function fitBounds(bounds, fitOpts) {
      const b = bounds || lastBounds;
      if (!b) return;
      lastBounds = b;
      const fo = fitOpts || {};
      const effMin = getEffectiveMinScale();
      const padX = Number(fo.padX != null ? fo.padX : (fo.cover ? 0 : 28));
      const padY = Number(fo.padY != null ? fo.padY : (fo.cover ? 0 : 36));
      const maxFitScale = Math.max(effMin, Number(fo.maxScale || 1.85));
      const bw = Math.max(80, (b.maxX - b.minX));
      const bh = Math.max(80, (b.maxY - b.minY));
      const rawScale = fo.cover
        ? Math.max((width - padX * 2) / bw, (height - padY * 2) / bh)
        : Math.min((width - padX * 2) / bw, (height - padY * 2) / bh);
      const sc = clamp(rawScale, effMin, maxFitScale);
      const cx = (b.minX + b.maxX) / 2;
      const cy = (b.minY + b.maxY) / 2;
      const tx = width / 2 - cx * sc;
      const ty = height / 2 - cy * sc;
      if (fo.animate === false) setCamera(tx, ty, sc);
      else animateTo(tx, ty, sc, 240);
    }

    function setClampBounds(nextBounds) {
      clampBounds = nextBounds || null;
      const clamped = clampCameraState(cam.x, cam.y, cam.scale);
      cam.x = clamped.x;
      cam.y = clamped.y;
      cam.scale = clamped.scale;
      notifyCameraChange();
      requestRender();
    }

    function setCursorPointer(isPointer) {
      stageEl.classList.toggle("cvp-pointer", Boolean(isPointer));
    }

    /**
     * Exporta qualquer área do mundo em PNG HiDPI (usado na Árvore e no Lote 6 de Masmorras).
     */
    function exportPng(exportOpts) {
      const eo = exportOpts || {};
      const b = eo.bounds || lastBounds || { minX: 0, minY: 0, maxX: 1600, maxY: 1200 };
      const pad = Number(eo.padding != null ? eo.padding : 40);
      const scale = clamp(Number(eo.scale) || 1.5, 0.5, 4);
      const outW = Math.max(256, Math.min(4096, Math.round((b.maxX - b.minX + pad * 2) * scale)));
      const outH = Math.max(256, Math.min(4096, Math.round((b.maxY - b.minY + pad * 2) * scale)));

      const off = global.document.createElement("canvas");
      off.width = outW;
      off.height = outH;
      const oCtx = off.getContext("2d");
      if (!oCtx) return "";

      const effScale = Math.min(
        outW / Math.max(1, b.maxX - b.minX + pad * 2),
        outH / Math.max(1, b.maxY - b.minY + pad * 2)
      );
      const ox = (outW - (b.maxX - b.minX) * effScale) / 2 - b.minX * effScale;
      const oy = (outH - (b.maxY - b.minY) * effScale) / 2 - b.minY * effScale;

      const exportApi = {
        dpr: 1,
        width: outW,
        height: outH,
        cam: { x: ox, y: oy, scale: effScale },
        isExport: true,
        exportOptions: eo,
        screenToWorld: (sx, sy) => ({ x: (sx - ox) / effScale, y: (sy - oy) / effScale }),
        worldToScreen: (wx, wy) => ({ x: wx * effScale + ox, y: wy * effScale + oy }),
        resetScreenTransform: (c) => (c || oCtx).setTransform(1, 0, 0, 1, 0, 0),
        applyWorldTransform: (c) => (c || oCtx).setTransform(effScale, 0, 0, effScale, ox, oy)
      };

      if (typeof opts.onRender === "function") {
        opts.onRender(oCtx, exportApi);
      }

      const dataUrl = off.toDataURL("image/png");
      if (eo.downloadFilename) {
        const a = global.document.createElement("a");
        a.href = dataUrl;
        a.download = String(eo.downloadFilename);
        a.click();
      }
      return dataUrl;
    }

    /* ------------------------------------------------------------------------
       GESTOS MULTI-TOQUE (POINTER EVENTS: PAN + INÉRCIA + PINCH + DUPLO TOQUE)
       ------------------------------------------------------------------------ */
    const pointers = new Map();
    let dragStart = null;
    let pinchPrev = null;
    let didDrag = false;
    let velX = 0;
    let velY = 0;
    let lastMoveTs = 0;
    let lastTapTs = 0;
    let lastTapPt = null;

    function getLocalPoint(ev) {
      const rect = stageEl.getBoundingClientRect();
      return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
    }

    function startInertia() {
      if (!enableInertia) return;
      if (Math.hypot(velX, velY) < 0.8) return;
      cancelMotion();
      const friction = 0.91;

      const step = () => {
        if (destroyed) return;
        velX *= friction;
        velY *= friction;
        const nextX = cam.x + velX;
        const nextY = cam.y + velY;
        const clamped = clampCameraState(nextX, nextY, cam.scale);
        if (Math.abs(clamped.x - nextX) > 0.01) velX = 0;
        if (Math.abs(clamped.y - nextY) > 0.01) velY = 0;
        cam.x = clamped.x;
        cam.y = clamped.y;
        notifyCameraChange();
        requestRender();
        if (Math.hypot(velX, velY) > 0.35) {
          inertiaRaf = global.requestAnimationFrame(step);
        } else {
          inertiaRaf = null;
        }
      };
      inertiaRaf = global.requestAnimationFrame(step);
    }

    function onPointerDown(ev) {
      if (ev.target && ev.target.closest(".cvp-zoom-dock")) return;
      cancelMotion();
      try { stageEl.setPointerCapture(ev.pointerId); } catch (_) {}

      const pt = getLocalPoint(ev);
      pointers.set(ev.pointerId, pt);

      if (pointers.size === 1) {
        didDrag = false;
        velX = 0;
        velY = 0;
        lastMoveTs = nowMs();
        dragStart = { x: pt.x, y: pt.y, camX: cam.x, camY: cam.y, prevX: pt.x, prevY: pt.y };
        pinchPrev = null;
      } else if (pointers.size === 2) {
        didDrag = true;
        velX = 0;
        velY = 0;
        const pts = Array.from(pointers.values());
        pinchPrev = {
          dist: Math.max(8, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          mx: (pts[0].x + pts[1].x) / 2,
          my: (pts[0].y + pts[1].y) / 2
        };
      }
    }

    function onPointerMove(ev) {
      const pt = getLocalPoint(ev);

      if (!pointers.has(ev.pointerId)) {
        if (ev.pointerType === "mouse" && typeof opts.onHover === "function") {
          const w = screenToWorld(pt.x, pt.y);
          opts.onHover({ wx: w.x, wy: w.y, sx: pt.x, sy: pt.y, originalEvent: ev });
        }
        return;
      }

      pointers.set(ev.pointerId, pt);

      if (pointers.size === 2 && pinchPrev) {
        const pts = Array.from(pointers.values());
        const dist = Math.max(8, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const mx = (pts[0].x + pts[1].x) / 2;
        const my = (pts[0].y + pts[1].y) / 2;

        cam.x += (mx - pinchPrev.mx);
        cam.y += (my - pinchPrev.my);

        const factor = dist / pinchPrev.dist;
        const nextS = clamp(cam.scale * factor, getEffectiveMinScale(), maxScale);
        const wPt = screenToWorld(mx, my);
        const clamped = clampCameraState(mx - wPt.x * nextS, my - wPt.y * nextS, nextS);
        cam.scale = clamped.scale;
        cam.x = clamped.x;
        cam.y = clamped.y;

        pinchPrev = { dist, mx, my };
        notifyCameraChange();
        requestRender();
        return;
      }

      if (pointers.size === 1 && dragStart) {
        const dx = pt.x - dragStart.x;
        const dy = pt.y - dragStart.y;
        if (!didDrag && Math.hypot(dx, dy) > 7) {
          didDrag = true;
          stageEl.classList.add("cvp-dragging");
        }
        if (didDrag) {
          const ts = nowMs();
          const dt = Math.max(1, ts - lastMoveTs);
          const stepX = pt.x - dragStart.prevX;
          const stepY = pt.y - dragStart.prevY;
          velX = (stepX / dt) * 16;
          velY = (stepY / dt) * 16;
          dragStart.prevX = pt.x;
          dragStart.prevY = pt.y;
          lastMoveTs = ts;

          const clamped = clampCameraState(cam.x + stepX, cam.y + stepY, cam.scale);
          cam.x = clamped.x;
          cam.y = clamped.y;
          notifyCameraChange();
          requestRender();
        }
      }
    }

    function onPointerUp(ev) {
      if (!pointers.has(ev.pointerId)) return;
      const wasTap = pointers.size === 1 && !didDrag;
      const wasSingleDrag = pointers.size === 1 && didDrag;
      const pt = getLocalPoint(ev);
      pointers.delete(ev.pointerId);
      stageEl.classList.remove("cvp-dragging");

      if (pointers.size === 1) {
        const rem = Array.from(pointers.values())[0];
        dragStart = { x: rem.x, y: rem.y, camX: cam.x, camY: cam.y, prevX: rem.x, prevY: rem.y };
        pinchPrev = null;
      } else if (pointers.size === 0) {
        dragStart = null;
        pinchPrev = null;
      }

      if (wasSingleDrag && (nowMs() - lastMoveTs) < 85) {
        startInertia();
        return;
      }

      if (wasTap) {
        const w = screenToWorld(pt.x, pt.y);
        const ts = nowMs();
        const isDbl = Boolean(lastTapPt && (ts - lastTapTs) < 320 && Math.hypot(pt.x - lastTapPt.x, pt.y - lastTapPt.y) < 32);

        if (isDbl) {
          lastTapTs = 0;
          lastTapPt = null;
          if (typeof opts.onDoubleTap === "function") {
            opts.onDoubleTap({ wx: w.x, wy: w.y, sx: pt.x, sy: pt.y, originalEvent: ev });
          } else {
            if (cam.scale >= maxScale * 0.72) fitBounds(lastBounds, { animate: true, cover: Boolean(clampBounds) });
            else zoomAt(pt.x, pt.y, cam.scale * 1.9, true);
          }
        } else {
          lastTapTs = ts;
          lastTapPt = pt;
          if (typeof opts.onTap === "function") {
            opts.onTap({ wx: w.x, wy: w.y, sx: pt.x, sy: pt.y, originalEvent: ev });
          }
        }
      }
    }

    function onWheel(ev) {
      ev.preventDefault();
      cancelMotion();
      const pt = getLocalPoint(ev);
      const factor = ev.deltaY < 0 ? 1.18 : 0.84;
      zoomAt(pt.x, pt.y, cam.scale * factor, false);
    }

    stageEl.addEventListener("pointerdown", onPointerDown);
    stageEl.addEventListener("pointermove", onPointerMove);
    stageEl.addEventListener("pointerup", onPointerUp);
    stageEl.addEventListener("pointercancel", onPointerUp);
    stageEl.addEventListener("wheel", onWheel, { passive: false });

    // Eventos do Dock de Zoom
    if (showDock) {
      stageEl.querySelectorAll("[data-cvp-act]").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const act = btn.getAttribute("data-cvp-act");
          if (act === "zin") zoomBy(1.38, true);
          else if (act === "zout") zoomBy(1 / 1.38, true);
          else if (act === "fit") fitBounds(lastBounds, { animate: true, cover: Boolean(clampBounds) });
        });
      });
      if (sliderEl) {
        sliderEl.addEventListener("input", (ev) => {
          ev.stopPropagation();
          const val = (parseFloat(sliderEl.value) || 100) / 100;
          zoomAt(width / 2, height / 2, val, false);
        });
      }
    }

    // Observador de tamanho responsivo
    let ro = null;
    if (typeof global.ResizeObserver === "function") {
      ro = new global.ResizeObserver(() => resize());
      ro.observe(stageEl);
    }
    const onWinResize = () => resize();
    global.addEventListener("resize", onWinResize);

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelMotion();
      if (ro) {
        try { ro.disconnect(); } catch (_) {}
      }
      global.removeEventListener("resize", onWinResize);
      stageEl.removeEventListener("pointerdown", onPointerDown);
      stageEl.removeEventListener("pointermove", onPointerMove);
      stageEl.removeEventListener("pointerup", onPointerUp);
      stageEl.removeEventListener("pointercancel", onPointerUp);
      stageEl.removeEventListener("wheel", onWheel);
    }

    const api = {
      get stageEl() { return stageEl; },
      get canvas() { return canvas; },
      get ctx() { return ctx; },
      get width() { return width; },
      get height() { return height; },
      get dpr() { return dpr; },
      get cam() { return cam; },
      minScale,
      maxScale,

      resize,
      requestRender,
      setCamera,
      animateTo,
      zoomAt,
      zoomBy,
      focusPoint,
      fitBounds,
      setClampBounds,
      getEffectiveMinScale,
      setCursorPointer,
      screenToWorld,
      worldToScreen,
      resetScreenTransform,
      applyWorldTransform,
      exportPng,
      destroy
    };

    // Inicializa dimensões e enquadramento inicial se fornecido
    resize();
    if (opts.autoFit && lastBounds) {
      fitBounds(lastBounds, { animate: false, cover: Boolean(opts.autoFitCover || clampBounds) });
    } else {
      updateDockReadout();
      requestRender();
    }

    return api;
  }

  global.LIVRO_ALMA_CANVAS_VIEWPORT = {
    VERSION: "7.3.0",
    DEFAULT_MIN_SCALE,
    DEFAULT_MAX_SCALE,
    create
  };
})(window);
