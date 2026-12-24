/* ============================================================================
   LIVRO DA ALMA v4.4 — MOTOR COMPARTILHADO DE ÁRVORE & CONSTELAÇÃO SVG
   Arquivo: js/core/svg-tree-engine.js
   Uso global compartilhado por:
     - js/ui/jornada.js (Árvore da Alma 1–20)
     - js/ui/personagem-grimorio.js (Grimórios em Constelação/Árvore SVG)
     - js/ui/bancadas/*.js (As 6 Bancadas de Ferramentas em Árvore SVG)
   Recursos Globais:
     - Janela Flutuante (Popover) padrão em todo o sistema ao clicar em
       qualquer nó: posicionamento inteligente com inversão/clamping nas
       bordas, acompanhamento ao pan/zoom, botão ⌖ centralizar nó e ✕ fechar
     - Toggles individuais de visibilidade por caminho (👁️ ativar/desativar)
       e botão 🎯 Isolar Caminho (exclusivo para visualização/exploração)
     - Curvas orgânicas Bezier com fluxo luminoso, anéis de pulso e nós
       perdidos/indisponíveis (⊘)
   ============================================================================ */

(function (global) {
  "use strict";

  const treeStates = {};
  let activePopoverCloseFn = null;
  let globalKeyBound = false;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getShell() {
    return global.LIVRO_ALMA_SHELL || null;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function getState(treeId) {
    const id = String(treeId || "default");
    if (!treeStates[id]) {
      treeStates[id] = {
        cam: { x: 0, y: 0, scale: 1 },
        selectedNodeId: null,
        popoverOpen: false,
        hiddenBoughs: {} // { [boughId]: true }
      };
    }
    return treeStates[id];
  }

  function resetCamera(treeId) {
    const st = getState(treeId);
    st.cam = { x: 0, y: 0, scale: 1 };
  }

  function showAllBoughs(treeId) {
    const st = getState(treeId);
    st.hiddenBoughs = {};
  }

  function soloBough(treeId, boughId, allBoughIds) {
    const st = getState(treeId);
    const next = {};
    (allBoughIds || []).forEach((bid) => {
      if (bid !== boughId) next[bid] = true;
    });
    st.hiddenBoughs = next;
  }

  function bindGlobalEscapeOnce() {
    if (globalKeyBound || !global.document) return;
    globalKeyBound = true;
    global.document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      const appModal = global.document.getElementById("app-modal-backdrop");
      if (appModal && !appModal.classList.contains("hidden")) return;
      if (typeof activePopoverCloseFn === "function") {
        activePopoverCloseFn();
      }
    });
  }

  /* --------------------------------------------------------------------------
     1. HELPERS GEOMÉTRICOS (CURVAS BEZIER & DISTRIBUIÇÃO ORGÂNICA)
     -------------------------------------------------------------------------- */
  function curveVertical(x1, y1, x2, y2) {
    const midY = Math.round((y1 + y2) / 2);
    return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
  }

  function curveOrganic(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const c1x = Math.round(x1 + dx * 0.18);
    const c1y = Math.round(y1 + dy * 0.72);
    const c2x = Math.round(x2 - dx * 0.42);
    const c2y = Math.round(y2 - dy * 0.1);
    return `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
  }

  function curveHorizontal(x1, y1, x2, y2) {
    const midX = Math.round((x1 + x2) / 2);
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  }

  function radialSpread(cx, cy, count, startDeg, endDeg, radiusX, radiusY) {
    const pts = [];
    const ry = radiusY != null ? radiusY : radiusX;
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0.5;
      const deg = startDeg + (endDeg - startDeg) * t;
      const rad = (deg * Math.PI) / 180;
      pts.push({
        x: Math.round(cx + Math.cos(rad) * radiusX),
        y: Math.round(cy + Math.sin(rad) * ry)
      });
    }
    return pts;
  }

  /* --------------------------------------------------------------------------
     2. CARTÃO PADRÃO DA JANELA FLUTUANTE (USADO QUANDO NÃO HÁ CUSTOM RENDERER)
     -------------------------------------------------------------------------- */
  function renderDefaultCard(node) {
    if (!node) return "";
    const statusMeta = {
      reached: { label: "✓ Ativo / Alcançado", cls: "badge-emerald", border: "var(--emerald)" },
      current: { label: "🌟 Atual",            cls: "badge-gold",    border: "var(--gold)" },
      pending: { label: "⚡ Disponível",       cls: "badge-wax",     border: "var(--wax)" },
      draft:   { label: "📝 Em Rascunho",      cls: "badge-gold",    border: "var(--gold)" },
      lost:    { label: "⊘ Ramo Perdido",      cls: "badge-ink",     border: "#64748b" },
      future:  { label: "🔒 Bloqueado",        cls: "badge-steel",   border: "var(--steel)" }
    }[node.status] || { label: "Nó", cls: "badge-ink", border: "var(--gold)" };

    const tags = Array.isArray(node.tags) ? node.tags : [];
    const details = Array.isArray(node.details) ? node.details : [];

    return `
      <div class="parchment-box st-inspector-card" style="border-color:${statusMeta.border};">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>${esc(node.icon || "•")} ${esc(node.title || node.shortLabel || "Nó")}</h3>
            ${node.subtitle ? `<div class="muted-note" style="font-size:0.78rem;">${esc(node.subtitle)}</div>` : ""}
          </div>
          <span class="badge ${statusMeta.cls}">${esc(node.statusLabel || statusMeta.label)}</span>
        </div>
        ${tags.length ? `
          <div class="tag-list" style="margin-bottom:0.35rem;">
            ${tags.map((t) => typeof t === "string"
              ? `<span class="tag-chip">${esc(t)}</span>`
              : `<span class="badge ${esc(t.cls || "badge-ink")}">${esc(t.label)}</span>`).join("")}
          </div>` : ""}
        ${node.desc ? `<p style="font-size:0.82rem; white-space:pre-line; margin:0.15rem 0 0.35rem;">${esc(node.desc)}</p>` : ""}
        ${details.length ? `
          <ul style="margin:0.2rem 0 0 1.05rem; font-size:0.78rem;">
            ${details.map((d) => `<li style="margin-bottom:0.14rem;">${esc(d)}</li>`).join("")}
          </ul>` : ""}
        ${node.actionsHtml ? `<div class="inline-controls wrap" style="margin-top:0.55rem; padding-top:0.42rem; border-top:1px dashed var(--border);">${node.actionsHtml}</div>` : ""}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     3. ESTILOS COMPARTILHADOS DO PALCO SVG + JANELA FLUTUANTE GLOBAL
     -------------------------------------------------------------------------- */
  function injectStyles() {
    if (!global.document || global.document.getElementById("la-svg-tree-engine-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-svg-tree-engine-style";
    style.textContent = `
      .st-stage-shell {
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        border: 2px solid var(--gold, #b58328);
        background:
          radial-gradient(ellipse at 50% 96%, rgba(250, 204, 21, 0.11), transparent 46%),
          radial-gradient(ellipse at 18% 58%, rgba(34, 211, 122, 0.1), transparent 42%),
          radial-gradient(ellipse at 82% 58%, rgba(244, 63, 94, 0.1), transparent 42%),
          radial-gradient(circle at 50% 45%, #131b2b 0%, #090d16 78%, #05070c 100%);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 0 60px rgba(0, 0, 0, 0.55);
        color: #f3f4f6;
      }
      .st-hud-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        padding: 0.52rem 0.72rem;
        background: rgba(8, 12, 22, 0.88);
        border-bottom: 1px solid rgba(223, 177, 79, 0.25);
        backdrop-filter: blur(6px);
      }
      .st-path-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.35rem;
        padding: 0.42rem 0.72rem;
        background: rgba(10, 15, 28, 0.82);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .st-path-label {
        font-size: 0.7rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #94a3b8;
        margin-right: 0.15rem;
      }
      .st-path-group {
        display: inline-flex;
        align-items: stretch;
        border-radius: 7px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.04);
      }
      .st-path-group.is-off {
        opacity: 0.48;
        border-style: dashed;
      }
      .st-path-toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        padding: 0.24rem 0.5rem;
        border: none;
        background: transparent;
        color: #e5e7eb;
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
      }
      .st-path-toggle:hover { background: rgba(255, 255, 255, 0.1); }
      .st-path-solo {
        padding: 0.24rem 0.38rem;
        border: none;
        border-left: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.04);
        color: #cbd5e1;
        font-size: 0.72rem;
        cursor: pointer;
      }
      .st-path-solo:hover { background: rgba(250, 204, 21, 0.22); color: #fef08a; }

      .st-hud-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        padding: 0.26rem 0.56rem;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.06);
        color: #e5e7eb;
        font-size: 0.75rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .st-hud-btn:hover {
        background: rgba(255, 255, 255, 0.14);
        border-color: rgba(250, 204, 21, 0.65);
      }
      .st-hud-btn.active {
        background: rgba(250, 204, 21, 0.22);
        border-color: #facc15;
        color: #fef08a;
      }

      .st-viewport {
        position: relative;
        width: 100%;
        height: 590px;
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .st-viewport.dragging { cursor: grabbing; }
      .st-svg { width: 100%; height: 100%; display: block; }

      .st-edge {
        fill: none;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: opacity 0.2s ease, stroke-width 0.2s ease;
      }
      .st-edge-flow {
        fill: none;
        stroke-linecap: round;
        stroke-dasharray: 10 22;
        animation: stEnergyFlow 2.6s linear infinite;
        pointer-events: none;
      }
      @keyframes stEnergyFlow {
        from { stroke-dashoffset: 32; }
        to   { stroke-dashoffset: 0; }
      }

      .st-node { cursor: pointer; transition: opacity 0.18s ease; }
      .st-node .st-node-core {
        transition: transform 0.16s ease, filter 0.16s ease;
        transform-box: fill-box;
        transform-origin: center;
      }
      .st-node:hover .st-node-core { transform: scale(1.1); }
      .st-node.is-lost { opacity: 0.66; }
      .st-node.is-lost:hover { opacity: 1; }
      .st-node.is-future { opacity: 0.58; }
      .st-node.is-future:hover { opacity: 0.96; }

      .st-pulse-ring {
        transform-box: fill-box;
        transform-origin: center;
        animation: stNodePulse 1.9s ease-in-out infinite;
        pointer-events: none;
      }
      @keyframes stNodePulse {
        0%, 100% { opacity: 0.85; transform: scale(1); }
        50%      { opacity: 0.2;  transform: scale(1.26); }
      }
      .st-sel-ring {
        transform-box: fill-box;
        transform-origin: center;
        animation: stSelSpin 8s linear infinite;
        pointer-events: none;
      }
      @keyframes stSelSpin {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }

      /* ===== JANELA FLUTUANTE PADRÃO GLOBAL DOS NÓS SVG ===== */
      .st-popover {
        position: absolute;
        z-index: 30;
        width: min(390px, calc(100% - 20px));
        max-height: calc(100% - 24px);
        display: flex;
        flex-direction: column;
        border-radius: 12px;
        border: 2px solid var(--gold-bright, #dfb14f);
        background: var(--parchment-light, #f9f1de);
        color: var(--ink, #24180e);
        box-shadow: 0 14px 38px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(255, 255, 255, 0.14);
        overflow: hidden;
        cursor: default;
        user-select: text;
        touch-action: auto;
        animation: stPopIn 0.16s cubic-bezier(0.2, 0.9, 0.3, 1.15);
      }
      .st-popover.hidden { display: none !important; }
      @keyframes stPopIn {
        from { opacity: 0; transform: scale(0.94) translateY(5px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }
      .st-popover-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem;
        padding: 0.36rem 0.6rem;
        background: linear-gradient(180deg, #1b2438, #0f1626);
        border-bottom: 1.5px solid var(--gold, #b58328);
        color: #fef08a;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.03em;
      }
      .st-popover-head-title {
        display: inline-flex;
        align-items: center;
        gap: 0.32rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .st-popover-head-actions {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        flex-shrink: 0;
      }
      .st-pop-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        height: 22px;
        padding: 0 0.32rem;
        border-radius: 5px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        font-size: 0.72rem;
        font-weight: 800;
        cursor: pointer;
      }
      .st-pop-btn:hover {
        background: rgba(250, 204, 21, 0.24);
        border-color: #facc15;
        color: #fef08a;
      }
      .st-popover-body {
        overflow-y: auto;
        overscroll-behavior: contain;
        max-height: 410px;
      }
      .st-popover-body .st-inspector-card,
      .st-popover-body .parchment-box {
        margin: 0 !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }

      .st-hud-bottom {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.45rem 0.75rem;
        background: rgba(8, 12, 22, 0.92);
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        font-size: 0.74rem;
        color: #cbd5e1;
      }
      .st-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 0.65rem; }
      .st-leg-item { display: inline-flex; align-items: center; gap: 0.3rem; }
      .st-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }

      @media (max-width: 760px) {
        .st-viewport { height: 470px !important; }
      }
      @media (max-width: 600px) {
        .st-popover {
          left: 10px !important;
          right: 10px !important;
          bottom: 10px !important;
          top: auto !important;
          width: auto !important;
          max-height: 66%;
        }
        .st-popover-body { max-height: 270px; }
      }
    `;
    global.document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     4. CONSTRUÇÃO DO SVG
     -------------------------------------------------------------------------- */
  function buildSvgMarkup(cfg, state, boughMap, visNodes, visEdges) {
    const W = cfg.width || 1600;
    const H = cfg.height || 1160;
    const cx = Math.round(W / 2);
    const cy = Math.round(H / 2);
    const safeFilterId = (bid) => `st-glow-${String(cfg.treeId || "t").replace(/[^a-z0-9_-]/gi, "_")}-${String(bid).replace(/[^a-z0-9_-]/gi, "_")}`;

    const filterIds = {};
    const defsFilters = (cfg.boughs || []).map((b) => {
      const fid = safeFilterId(b.id);
      filterIds[b.id] = fid;
      return `
        <filter id="${fid}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>`;
    }).join("");

    const rootFilterId = safeFilterId("root");
    const defs = `
      <defs>
        <filter id="${rootFilterId}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        ${defsFilters}
        <radialGradient id="st-mist-grad" cx="50%" cy="0%" r="75%">
          <stop offset="0%" stop-color="#0f172a" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>
      </defs>`;

    const bgDecor = `
      <g opacity="0.15" pointer-events="none">
        <circle cx="${cx}" cy="${cy}" r="230" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 8"/>
        <circle cx="${cx}" cy="${cy}" r="430" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 10"/>
        <circle cx="${cx}" cy="${cy}" r="640" fill="none" stroke="#b58328" stroke-width="1" stroke-dasharray="6 14"/>
      </g>`;

    const nodeById = {};
    (cfg.nodes || []).forEach((n) => { nodeById[n.id] = n; });

    const edgesMarkup = visEdges.map((e) => {
      const b = boughMap[e.bough] || { color: "#facc15", glow: "#fde047" };
      const fid = filterIds[e.bough] || rootFilterId;
      let d = e.d;
      if (!d) {
        const fn = nodeById[e.fromId];
        const tn = nodeById[e.toId];
        if (!fn || !tn) return "";
        if (e.curve === "vertical") d = curveVertical(fn.x, fn.y, tn.x, tn.y);
        else if (e.curve === "horizontal") d = curveHorizontal(fn.x, fn.y, tn.x, tn.y);
        else d = curveOrganic(fn.x, fn.y, tn.x, tn.y);
      }

      if (e.state === "active") {
        return `
          <path class="st-edge" d="${d}" stroke="${b.color}" stroke-width="6" opacity="0.92" filter="url(#${fid})"/>
          <path class="st-edge-flow" d="${d}" stroke="#ffffff" stroke-width="2" opacity="0.52"/>`;
      }
      if (e.state === "pending") {
        return `<path class="st-edge" d="${d}" stroke="${b.glow || b.color}" stroke-width="4" stroke-dasharray="7 5" opacity="0.9"/>`;
      }
      if (e.state === "lost") {
        return `<path class="st-edge" d="${d}" stroke="#64748b" stroke-width="2.1" stroke-dasharray="5 5" opacity="0.56"/>`;
      }
      return `<path class="st-edge" d="${d}" stroke="#334155" stroke-width="2.4" opacity="0.52"/>`;
    }).join("");

    const boughLabelsMarkup = (cfg.boughs || []).map((b) => {
      if (state.hiddenBoughs[b.id] || !b.labelPos) return "";
      const fid = filterIds[b.id] || rootFilterId;
      return `
        <g pointer-events="none">
          <text x="${b.labelPos.x}" y="${b.labelPos.y}" text-anchor="middle" font-size="13" font-weight="800" letter-spacing="1.8" fill="${b.glow || b.color}">${esc((b.label || b.shortLabel || "").toUpperCase())}</text>
          ${b.countText != null || b.count != null ? `
            <text x="${b.labelPos.x}" y="${b.labelPos.y + 32}" text-anchor="middle" font-size="25" font-weight="900" fill="${b.color}" filter="url(#${fid})">${esc(b.countText != null ? b.countText : b.count)}</text>` : ""}
        </g>`;
    }).join("");

    const nodesMarkup = visNodes.map((n) => {
      const b = boughMap[n.bough] || { color: "#facc15", glow: "#fde047", dark: "#2b2006", text: "#1c1304" };
      const fid = filterIds[n.bough] || rootFilterId;
      const isSelected = state.popoverOpen && state.selectedNodeId === n.id;
      const isLit = n.status === "reached" || n.status === "current";
      const isPending = n.status === "pending" || n.status === "draft";
      const isLost = n.status === "lost";
      const isFuture = n.status === "future";

      const fillCol = n.customFill || (isLit ? b.color : (isPending ? (b.dark || "#1e293b") : (isLost ? "#121826" : "#0f172a")));
      const strokeCol = isLit ? "#ffffff" : (isPending ? (b.glow || b.color) : (isLost ? "#64748b" : "#3b485e"));
      const strokeW = isLit ? 3 : (isPending ? 2.5 : 1.8);
      const iconCol = isLit ? (b.text || "#111827") : (isPending ? (b.glow || b.color) : (isLost ? "#94a3b8" : "#64748b"));
      const filterAttr = isLit ? `filter="url(#${fid})"` : "";
      const r = Number(n.r) || 18;

      const clsList = [
        "st-node",
        isLost ? "is-lost" : "",
        isFuture ? "is-future" : "",
        isSelected ? "is-selected" : ""
      ].filter(Boolean).join(" ");

      const labelY = n.y + r + 14;
      const labelColor = isLit ? "#f8fafc" : (isPending ? "#fef08a" : (isLost ? "#94a3b8" : "#64748b"));
      const badgeStr = n.badge ? String(n.badge) : "";
      const badgeW = badgeStr ? Math.max(24, badgeStr.length * 6.4 + 8) : 0;

      return `
        <g class="${clsList}" data-st-node="${esc(n.id)}" role="button" tabindex="0">
          ${isPending ? `<circle class="st-pulse-ring" cx="${n.x}" cy="${n.y}" r="${r + 7}" fill="none" stroke="${b.glow || b.color}" stroke-width="2.2"/>` : ""}
          ${isSelected ? `<circle class="st-sel-ring" cx="${n.x}" cy="${n.y}" r="${r + 9}" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="6 4"/>` : ""}
          <g class="st-node-core" ${filterAttr}>
            <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="${strokeW}" ${isLost ? `stroke-dasharray="4 3"` : ""}/>
            ${n.status === "current" ? `<circle cx="${n.x}" cy="${n.y}" r="${r + 4}" fill="none" stroke="${b.glow || b.color}" stroke-width="2" opacity="0.9"/>` : ""}
            <text x="${n.x}" y="${n.y + 1}" text-anchor="middle" dominant-baseline="central" font-size="${r >= 22 ? 15 : (r >= 17 ? 13 : 11)}" font-weight="800" fill="${iconCol}" style="pointer-events:none;">${esc(n.icon || "•")}</text>
          </g>
          ${badgeStr ? `
            <g pointer-events="none">
              <rect x="${n.x + r - 12}" y="${n.y - r - 7}" width="${badgeW}" height="15" rx="7" fill="#090d16" stroke="${isLit ? b.color : "#475569"}" stroke-width="1.2"/>
              <text x="${n.x + r - 12 + badgeW / 2}" y="${n.y - r + 1}" text-anchor="middle" dominant-baseline="central" font-size="9" font-weight="800" fill="${isLit ? (b.glow || b.color) : "#cbd5e1"}">${esc(badgeStr)}</text>
            </g>` : ""}
          ${n.shortLabel ? `<text x="${n.x}" y="${labelY}" text-anchor="middle" font-size="${r >= 20 ? 11.5 : 10}" font-weight="${isLit || isPending ? 700 : 500}" fill="${labelColor}" style="pointer-events:none; text-shadow:0 1px 4px #000;">${esc(n.shortLabel)}</text>` : ""}
        </g>`;
    }).join("");

    const allHidden = (cfg.boughs || []).length > 0 && (cfg.boughs || []).every((b) => state.hiddenBoughs[b.id]);
    const emptyHint = allHidden ? `
      <g pointer-events="none">
        <text x="${cx}" y="${cy - 10}" text-anchor="middle" font-size="18" font-weight="800" fill="#e2e8f0">Todos os caminhos estão ocultos</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="13" fill="#94a3b8">Clique em "👁️ Todos" ou ative qualquer caminho na barra superior para explorar.</text>
      </g>` : "";

    const fogBanner = cfg.fogBannerText ? `
      <g pointer-events="none">
        <rect x="0" y="0" width="${W}" height="145" fill="url(#st-mist-grad)"/>
        <text x="${cx}" y="38" text-anchor="middle" font-size="13.5" font-weight="700" fill="#cbd5e1">${esc(cfg.fogBannerText)}</text>
      </g>` : "";

    return `
      <svg class="st-svg" data-st-svg="1" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        ${defs}
        <g data-st-world="1" transform="translate(${Math.round(state.cam.x)} ${Math.round(state.cam.y)}) scale(${state.cam.scale.toFixed(3)})">
          ${bgDecor}
          ${edgesMarkup}
          ${boughLabelsMarkup}
          ${nodesMarkup}
          ${emptyHint}
          ${fogBanner}
        </g>
      </svg>`;
  }

  /* --------------------------------------------------------------------------
     5. MONTAGEM DO PALCO INTERATIVO COM JANELA FLUTUANTE GLOBAL
     -------------------------------------------------------------------------- */
  function mount(containerEl, cfg) {
    if (!containerEl || !cfg) return null;
    injectStyles();
    bindGlobalEscapeOnce();

    const treeId = cfg.treeId || "default";
    const state = getState(treeId);
    const boughs = Array.isArray(cfg.boughs) ? cfg.boughs : [];
    const boughMap = {};
    boughs.forEach((b) => { boughMap[b.id] = b; });

    const allNodes = Array.isArray(cfg.nodes) ? cfg.nodes : [];
    const allEdges = Array.isArray(cfg.edges) ? cfg.edges : [];

    const isNodeVisible = (n) => {
      if (!n) return false;
      if (n.alwaysVisible || n.bough === "root") return true;
      return !state.hiddenBoughs[n.bough];
    };

    const visNodes = allNodes.filter(isNodeVisible);
    const visNodeIds = new Set(visNodes.map((n) => n.id));
    const visEdges = allEdges.filter((e) => {
      if (!e) return false;
      if (e.bough && e.bough !== "root" && state.hiddenBoughs[e.bough]) return false;
      return visNodeIds.has(e.fromId) && visNodeIds.has(e.toId);
    });

    if (state.selectedNodeId && !visNodeIds.has(state.selectedNodeId)) {
      state.selectedNodeId = null;
      state.popoverOpen = false;
    }

    const activeNode = state.popoverOpen && state.selectedNodeId
      ? visNodes.find((n) => n.id === state.selectedNodeId) || null
      : null;

    const anyHidden = boughs.some((b) => Boolean(state.hiddenBoughs[b.id]));
    const W = cfg.width || 1600;
    const H = cfg.height || 1160;
    const heightPx = Number(cfg.heightPx) || 590;

    const pathTogglesHtml = boughs.length ? `
      <div class="st-path-bar">
        <span class="st-path-label">Caminhos (visualização):</span>
        ${boughs.map((b) => {
          const isOff = Boolean(state.hiddenBoughs[b.id]);
          return `
            <span class="st-path-group ${isOff ? "is-off" : ""}" style="border-color:${isOff ? "rgba(148,163,184,0.35)" : b.color};">
              <button type="button" class="st-path-toggle" data-st-toggle-bough="${esc(b.id)}" title="${isOff ? "Ativar caminho na visualização" : "Ocultar caminho na visualização"}">
                <span>${isOff ? "🚫" : "👁️"}</span>
                <span class="st-dot" style="background:${b.color};"></span>
                <span>${esc(b.icon ? `${b.icon} ` : "")}${esc(b.shortLabel || b.label)}</span>
              </button>
              <button type="button" class="st-path-solo" data-st-solo-bough="${esc(b.id)}" title="Isolar somente este caminho para explorar">🎯</button>
            </span>`;
        }).join("")}
        <button type="button" class="st-hud-btn ${!anyHidden ? "active" : ""}" data-st-show-all="1" title="Mostrar todos os caminhos e centralizar">👁️ Todos</button>
      </div>` : "";

    const legendHtml = `
      <div class="st-legend">
        ${boughs.map((b) => `<span class="st-leg-item"><span class="st-dot" style="background:${b.color};"></span> ${esc(b.shortLabel || b.label)}</span>`).join("")}
        ${cfg.legendExtraHtml || ""}
      </div>`;

    containerEl.innerHTML = `
      <div class="st-stage-shell no-glossary">
        <div class="st-hud-top">
          <div class="inline-controls wrap" data-st-extra-hud="1">
            ${cfg.extraTopControlsHtml || ""}
          </div>
          <div class="inline-controls wrap">
            <button type="button" class="st-hud-btn" data-st-reset-cam="1" title="Centralizar mapa (100%)">⌖ Centralizar</button>
            <button type="button" class="st-hud-btn" data-st-zoom-out="1" title="Afastar">−</button>
            <span data-st-zoom-lbl="1" style="font-size:0.74rem; min-width:38px; text-align:center;">${Math.round(state.cam.scale * 100)}%</span>
            <button type="button" class="st-hud-btn" data-st-zoom-in="1" title="Aproximar">+</button>
          </div>
        </div>

        ${pathTogglesHtml}
        ${cfg.subBarHtml || ""}

        <div class="st-viewport" data-st-viewport="1" style="height:${heightPx}px;">
          ${buildSvgMarkup(cfg, state, boughMap, visNodes, visEdges)}

          <!-- JANELA FLUTUANTE PADRÃO GLOBAL DO NÓ -->
          <div class="st-popover hidden" data-st-popover="1" role="dialog" aria-label="Detalhes do nó">
            <div class="st-popover-head">
              <span class="st-popover-head-title" data-st-pop-title="1">✨ Detalhes do Nó</span>
              <span class="st-popover-head-actions">
                <button type="button" class="st-pop-btn" data-st-pop-center="1" title="Centralizar câmera neste nó">⌖</button>
                <button type="button" class="st-pop-btn" data-st-pop-close="1" title="Fechar janela (Esc)">✕</button>
              </span>
            </div>
            <div class="st-popover-body" data-st-pop-body="1"></div>
          </div>
        </div>

        <div class="st-hud-bottom">
          ${legendHtml}
          <span style="opacity:0.82;">Clique em qualquer nó para abrir a janela flutuante • Arraste &amp; zoom</span>
        </div>
      </div>
    `;

    const shellEl = containerEl.querySelector(".st-stage-shell");
    const vp = containerEl.querySelector("[data-st-viewport]");
    const world = containerEl.querySelector("[data-st-world]");
    const zoomLbl = containerEl.querySelector("[data-st-zoom-lbl]");
    const popoverEl = containerEl.querySelector("[data-st-popover]");
    const popTitleEl = containerEl.querySelector("[data-st-pop-title]");
    const popBodyEl = containerEl.querySelector("[data-st-pop-body]");

    let currentNode = activeNode;

    const utils = {
      treeId,
      state,
      redraw: () => mount(containerEl, cfg),
      closePopover,
      openPopoverForNode,
      setCamera: (cam) => {
        state.cam = Object.assign({ x: 0, y: 0, scale: 1 }, cam || {});
        applyCam();
      }
    };

    function renderNodeHtml(node) {
      if (typeof cfg.renderInspector === "function") {
        const custom = cfg.renderInspector(node, utils);
        if (custom) return custom;
      }
      return renderDefaultCard(node);
    }

    function positionPopover(node) {
      if (!popoverEl || !vp || !node || popoverEl.classList.contains("hidden")) return;
      if (global.innerWidth <= 600) return; // Mobile usa bottom-sheet automático via CSS

      const vpRect = vp.getBoundingClientRect();
      const gEl = vp.querySelector(`[data-st-node="${CSS.escape(node.id)}"] .st-node-core`);
      const popW = popoverEl.offsetWidth || 360;
      const popH = popoverEl.offsetHeight || 220;
      const pad = 12;

      let anchorX = vpRect.width / 2;
      let anchorY = vpRect.height / 2;
      let nodeHalfW = 24;

      if (gEl) {
        const nRect = gEl.getBoundingClientRect();
        anchorX = (nRect.left + nRect.width / 2) - vpRect.left;
        anchorY = (nRect.top + nRect.height / 2) - vpRect.top;
        nodeHalfW = Math.max(16, nRect.width / 2);
      }

      // Prefere abrir à direita do nó; se não couber, vira para a esquerda
      let left = anchorX + nodeHalfW + 14;
      if (left + popW > vpRect.width - pad) {
        left = anchorX - nodeHalfW - popW - 14;
      }
      left = Math.max(pad, Math.min(vpRect.width - popW - pad, left));

      let top = anchorY - Math.min(72, popH * 0.3);
      top = Math.max(pad, Math.min(vpRect.height - popH - pad, top));

      popoverEl.style.left = `${Math.round(left)}px`;
      popoverEl.style.top = `${Math.round(top)}px`;
    }

    function updateSelectionRing(node) {
      containerEl.querySelectorAll(".st-sel-ring").forEach((r) => r.remove());
      containerEl.querySelectorAll("[data-st-node].is-selected").forEach((el) => el.classList.remove("is-selected"));
      if (!node) return;
      const gEl = containerEl.querySelector(`[data-st-node="${CSS.escape(node.id)}"]`);
      if (!gEl) return;
      gEl.classList.add("is-selected");
      const ring = global.document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ring.setAttribute("class", "st-sel-ring");
      ring.setAttribute("cx", node.x);
      ring.setAttribute("cy", node.y);
      ring.setAttribute("r", (Number(node.r) || 18) + 9);
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", "#ffffff");
      ring.setAttribute("stroke-width", "2.2");
      ring.setAttribute("stroke-dasharray", "6 4");
      gEl.insertBefore(ring, gEl.firstChild);
    }

    function closePopover(silent) {
      state.popoverOpen = false;
      currentNode = null;
      if (popoverEl) popoverEl.classList.add("hidden");
      updateSelectionRing(null);
      if (activePopoverCloseFn === closePopover) activePopoverCloseFn = null;
      if (!silent) playSfx("click");
    }

    function openPopoverForNode(node, opts) {
      if (!node || !popoverEl || !popBodyEl) return;
      state.selectedNodeId = node.id;
      state.popoverOpen = true;
      currentNode = node;

      const b = boughMap[node.bough] || { color: "#dfb14f" };
      popoverEl.style.borderColor = b.color || "#dfb14f";
      if (popTitleEl) {
        popTitleEl.innerHTML = `<span class="st-dot" style="background:${esc(b.color || "#facc15")};"></span><span>${esc(node.shortLabel || node.title || "Detalhes")}</span>`;
      }

      popBodyEl.innerHTML = renderNodeHtml(node);
      popoverEl.classList.remove("hidden");
      updateSelectionRing(node);

      if (typeof cfg.bindInspector === "function") {
        cfg.bindInspector(popBodyEl, node, utils);
      }
      if (typeof cfg.onNodeSelect === "function" && !(opts && opts.restore)) {
        cfg.onNodeSelect(node, utils);
      }

      activePopoverCloseFn = closePopover;
      global.requestAnimationFrame(() => positionPopover(node));
    }

    function applyCam() {
      if (world) {
        world.setAttribute("transform", `translate(${Math.round(state.cam.x)} ${Math.round(state.cam.y)}) scale(${state.cam.scale.toFixed(3)})`);
      }
      if (zoomLbl) zoomLbl.textContent = `${Math.round(state.cam.scale * 100)}%`;
      if (currentNode && state.popoverOpen) positionPopover(currentNode);
    }

    function centerCameraOnNode(node) {
      if (!node) return;
      const targetScale = Math.max(state.cam.scale, 1.38);
      state.cam.scale = targetScale;
      state.cam.x = (W / 2) - node.x * targetScale;
      state.cam.y = (H / 2) - node.y * targetScale;
      playSfx("click");
      applyCam();
    }

    function zoomBy(factor) {
      const next = Math.max(0.55, Math.min(2.5, state.cam.scale * factor));
      const ratio = next / state.cam.scale;
      const midX = W / 2;
      const midY = H / 2;
      state.cam.x = midX - (midX - state.cam.x) * ratio;
      state.cam.y = midY - (midY - state.cam.y) * ratio;
      state.cam.scale = next;
      applyCam();
    }

    // Impede que rolagem/cliques dentro da janela flutuante arrastem ou deem zoom no SVG
    if (popoverEl) {
      popoverEl.onpointerdown = (ev) => ev.stopPropagation();
      popoverEl.onwheel = (ev) => ev.stopPropagation();
      popoverEl.onclick = (ev) => ev.stopPropagation();
    }

    const btnPopClose = containerEl.querySelector("[data-st-pop-close]");
    if (btnPopClose) btnPopClose.onclick = () => closePopover(false);
    const btnPopCenter = containerEl.querySelector("[data-st-pop-center]");
    if (btnPopCenter) btnPopCenter.onclick = () => { if (currentNode) centerCameraOnNode(currentNode); };

    // Toggles de visibilidade de caminhos (exclusivo para visualização)
    containerEl.querySelectorAll("[data-st-toggle-bough]").forEach((btn) => {
      btn.onclick = () => {
        const bid = btn.dataset.stToggleBough;
        if (state.hiddenBoughs[bid]) delete state.hiddenBoughs[bid];
        else state.hiddenBoughs[bid] = true;
        playSfx("click");
        mount(containerEl, cfg);
      };
    });

    // Isolar um único caminho e enquadrar câmera nele
    containerEl.querySelectorAll("[data-st-solo-bough]").forEach((btn) => {
      btn.onclick = () => {
        const bid = btn.dataset.stSoloBough;
        soloBough(treeId, bid, boughs.map((b) => b.id));
        const bObj = boughMap[bid];
        if (bObj && bObj.focusCam) {
          state.cam = Object.assign({ x: 0, y: 0, scale: 1 }, bObj.focusCam);
        }
        playSfx("click");
        mount(containerEl, cfg);
      };
    });

    const btnAll = containerEl.querySelector("[data-st-show-all]");
    if (btnAll) {
      btnAll.onclick = () => {
        showAllBoughs(treeId);
        resetCamera(treeId);
        playSfx("click");
        mount(containerEl, cfg);
      };
    }

    const btnReset = containerEl.querySelector("[data-st-reset-cam]");
    if (btnReset) btnReset.onclick = () => { resetCamera(treeId); playSfx("click"); applyCam(); };
    const btnZIn = containerEl.querySelector("[data-st-zoom-in]");
    if (btnZIn) btnZIn.onclick = () => { playSfx("click"); zoomBy(1.22); };
    const btnZOut = containerEl.querySelector("[data-st-zoom-out]");
    if (btnZOut) btnZOut.onclick = () => { playSfx("click"); zoomBy(1 / 1.22); };

    // Pan & Zoom por mouse / toque + fechar janela ao clicar no fundo vazio
    let dragging = false;
    let movedDist = 0;
    let startClientX = 0;
    let startClientY = 0;
    let startCamX = 0;
    let startCamY = 0;

    if (vp) {
      vp.onpointerdown = (ev) => {
        if (ev.target && ev.target.closest && (ev.target.closest("[data-st-node]") || ev.target.closest("[data-st-popover]"))) return;
        dragging = true;
        movedDist = 0;
        startClientX = ev.clientX;
        startClientY = ev.clientY;
        startCamX = state.cam.x;
        startCamY = state.cam.y;
        vp.classList.add("dragging");
        try { vp.setPointerCapture(ev.pointerId); } catch (_) {}
      };
      vp.onpointermove = (ev) => {
        if (!dragging) return;
        const rect = vp.getBoundingClientRect();
        const scaleVbX = W / Math.max(1, rect.width);
        const scaleVbY = H / Math.max(1, rect.height);
        movedDist = Math.hypot(ev.clientX - startClientX, ev.clientY - startClientY);
        state.cam.x = startCamX + (ev.clientX - startClientX) * scaleVbX;
        state.cam.y = startCamY + (ev.clientY - startClientY) * scaleVbY;
        applyCam();
      };
      const endDrag = (ev) => {
        const wasClickOnEmpty = dragging && movedDist <= 6;
        dragging = false;
        vp.classList.remove("dragging");
        if (wasClickOnEmpty && state.popoverOpen && !(ev.target && ev.target.closest && ev.target.closest("[data-st-popover]"))) {
          closePopover(true);
        }
      };
      vp.onpointerup = endDrag;
      vp.onpointercancel = () => { dragging = false; vp.classList.remove("dragging"); };
      vp.onwheel = (ev) => {
        ev.preventDefault();
        zoomBy(ev.deltaY < 0 ? 1.12 : 1 / 1.12);
      };
    }

    // Clique / Enter nos nós SVG abre a janela flutuante ancorada no nó
    containerEl.querySelectorAll("[data-st-node]").forEach((gEl) => {
      const triggerOpen = (ev) => {
        ev.stopPropagation();
        if (movedDist > 8) return;
        const nid = gEl.dataset.stNode;
        const clicked = visNodes.find((n) => n.id === nid);
        if (!clicked) return;

        // Clicar novamente no mesmo nó já aberto fecha a janela
        if (state.popoverOpen && state.selectedNodeId === nid) {
          closePopover(false);
          return;
        }
        playSfx("click");
        openPopoverForNode(clicked, { restore: false });
      };

      gEl.onclick = triggerOpen;
      gEl.onkeydown = (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          triggerOpen(ev);
        }
      };
    });

    // Restaura a janela flutuante caso um botão interno tenha disparado re-render
    if (activeNode) {
      openPopoverForNode(activeNode, { restore: true });
    }

    if (shellEl && typeof cfg.onBindExtraHud === "function") {
      cfg.onBindExtraHud(shellEl, utils);
    }

    return utils;
  }

  global.LIVRO_ALMA_SVG_TREE = {
    mount,
    renderDefaultCard,
    getState,
    resetCamera,
    showAllBoughs,
    soloBough,
    curveVertical,
    curveOrganic,
    curveHorizontal,
    radialSpread
  };
})(window);
