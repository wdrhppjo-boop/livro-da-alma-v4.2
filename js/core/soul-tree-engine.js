/* ============================================================================
   LIVRO DA ALMA v8.2.0 — LOTE 3: ÁRVORE DA ALMA ZERO-LAG + TRILHA MOBILE
   (<canvas> 2D SOB DEMANDA SEM LOOP DE 85ms + MODO TRILHA VERTICAL POR RAMO)
   Arquivo: js/core/soul-tree-engine.js
   Exportação Global: window.LIVRO_ALMA_SOUL_TREE
   Dependências (lidas dinamicamente):
     - js/core/canvas-viewport.js (LIVRO_ALMA_CANVAS_VIEWPORT)
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — gouache & metal)
     - js/core/icon-engine.js     (LIVRO_ALMA_ICONS v8.2.0)
     - js/core/art-engine.js      (LIVRO_ALMA_ART — opcional p/ miniaturas)
   ============================================================================ */

(function (global) {
  "use strict";

  const MIN_SCALE = 0.18;
  const MAX_SCALE = 5.5;
  const NODE_FOCUS_SCALE_MOBILE = 2.65;
  const NODE_FOCUS_SCALE_DESKTOP = 2.15;

  const sessionStateByTree = new Map();
  const activeCleanupByHost = new WeakMap();
  let stylesInjected = false;

  function getMaterials() {
    return global.LIVRO_ALMA_MATERIALS || null;
  }

  function ico(name, size, tone) {
    const api = global.LIVRO_ALMA_ICONS;
    if (api && typeof api.get === "function") {
      return api.get(name, { size: size || 15, tone: tone || "current" });
    }
    return "";
  }

  /* --------------------------------------------------------------------------
     1. PALETA DOS 19 TEMAS DE CLASSE (12 PHB 2024 + 7 CAMPANHA + PADRÃO)
     -------------------------------------------------------------------------- */
  const CLASS_THEMES = {
    default: {
      id: "default", name: "Livro da Alma", emblem: "✦",
      bgTop: "#090d18", bgMid: "#121a2b", bgBot: "#1c140e",
      ambientGlow: "rgba(212, 164, 67, 0.22)", accent: "#eab308", accentGlow: "#fde047",
      trunkColor: "#c89b44", rootColor: "#8c6239", rootHighlight: "#facc15",
      particleColor: "#fde68a", pattern: "stars"
    },
    barbaro: {
      id: "barbaro", name: "Bárbaro", emblem: "✦",
      bgTop: "#140908", bgMid: "#26100d", bgBot: "#1c0e0a",
      ambientGlow: "rgba(220, 38, 38, 0.28)", accent: "#ef4444", accentGlow: "#fca5a5",
      trunkColor: "#b91c1c", rootColor: "#7f1d1d", rootHighlight: "#fb923c",
      particleColor: "#fb923c", pattern: "embers"
    },
    bardo: {
      id: "bardo", name: "Bardo", emblem: "✦",
      bgTop: "#160a1c", bgMid: "#281233", bgBot: "#1c131d",
      ambientGlow: "rgba(236, 72, 153, 0.25)", accent: "#ec4899", accentGlow: "#fbcfe8",
      trunkColor: "#d946ef", rootColor: "#701a75", rootHighlight: "#f9a8d4",
      particleColor: "#fde047", pattern: "notes"
    },
    bruxo: {
      id: "bruxo", name: "Bruxo", emblem: "✦",
      bgTop: "#0b0614", bgMid: "#190c2b", bgBot: "#12091c",
      ambientGlow: "rgba(147, 51, 234, 0.30)", accent: "#a855f7", accentGlow: "#e9d5ff",
      trunkColor: "#7e22ce", rootColor: "#4c1d95", rootHighlight: "#c084fc",
      particleColor: "#d8b4fe", pattern: "runes"
    },
    clerigo: {
      id: "clerigo", name: "Clérigo", emblem: "✦",
      bgTop: "#0e121f", bgMid: "#1c2236", bgBot: "#241d11",
      ambientGlow: "rgba(251, 191, 36, 0.28)", accent: "#f59e0b", accentGlow: "#fef3c7",
      trunkColor: "#d97706", rootColor: "#92400e", rootHighlight: "#fde68a",
      particleColor: "#fef08a", pattern: "holy"
    },
    druida: {
      id: "druida", name: "Druida", emblem: "✦",
      bgTop: "#07130d", bgMid: "#0e261a", bgBot: "#1a170e",
      ambientGlow: "rgba(34, 197, 94, 0.26)", accent: "#22c55e", accentGlow: "#bbf7d0",
      trunkColor: "#15803d", rootColor: "#5c4028", rootHighlight: "#4ade80",
      particleColor: "#86efac", pattern: "leaves"
    },
    feiticeiro: {
      id: "feiticeiro", name: "Feiticeiro", emblem: "✦",
      bgTop: "#170910", bgMid: "#2c111b", bgBot: "#1e100d",
      ambientGlow: "rgba(249, 115, 22, 0.28)", accent: "#f97316", accentGlow: "#fed7aa",
      trunkColor: "#ea580c", rootColor: "#7c2d12", rootHighlight: "#fb7185",
      particleColor: "#fdba74", pattern: "sparks"
    },
    guerreiro: {
      id: "guerreiro", name: "Guerreiro", emblem: "✦",
      bgTop: "#0c111a", bgMid: "#192231", bgBot: "#1c1612",
      ambientGlow: "rgba(180, 83, 9, 0.24)", accent: "#d97706", accentGlow: "#fde68a",
      trunkColor: "#94a3b8", rootColor: "#64748b", rootHighlight: "#f59e0b",
      particleColor: "#cbd5e1", pattern: "sparks"
    },
    ladino: {
      id: "ladino", name: "Ladino", emblem: "✦",
      bgTop: "#080b10", bgMid: "#131922", bgBot: "#111317",
      ambientGlow: "rgba(100, 116, 139, 0.26)", accent: "#94a3b8", accentGlow: "#e2e8f0",
      trunkColor: "#475569", rootColor: "#334155", rootHighlight: "#38bdf8",
      particleColor: "#94a3b8", pattern: "smoke"
    },
    mago: {
      id: "mago", name: "Mago", emblem: "✦",
      bgTop: "#070c1a", bgMid: "#0f1c38", bgBot: "#121629",
      ambientGlow: "rgba(56, 189, 248, 0.26)", accent: "#38bdf8", accentGlow: "#bae6fd",
      trunkColor: "#2563eb", rootColor: "#1e3a8a", rootHighlight: "#7dd3fc",
      particleColor: "#93c5fd", pattern: "runes"
    },
    monge: {
      id: "monge", name: "Monge", emblem: "✦",
      bgTop: "#081417", bgMid: "#10282e", bgBot: "#181d18",
      ambientGlow: "rgba(20, 184, 166, 0.26)", accent: "#14b8a6", accentGlow: "#99f6e4",
      trunkColor: "#0d9488", rootColor: "#115e59", rootHighlight: "#5eead4",
      particleColor: "#ccfbf1", pattern: "mist"
    },
    paladino: {
      id: "paladino", name: "Paladino", emblem: "✦",
      bgTop: "#11121e", bgMid: "#1f2035", bgBot: "#261e10",
      ambientGlow: "rgba(250, 204, 21, 0.30)", accent: "#facc15", accentGlow: "#fef9c3",
      trunkColor: "#eab308", rootColor: "#854d0e", rootHighlight: "#fef08a",
      particleColor: "#fef08a", pattern: "holy"
    },
    patrulheiro: {
      id: "patrulheiro", name: "Patrulheiro", emblem: "✦",
      bgTop: "#09130c", bgMid: "#142619", bgBot: "#1c1710",
      ambientGlow: "rgba(101, 163, 13, 0.24)", accent: "#84cc16", accentGlow: "#d9f99d",
      trunkColor: "#4d7c0f", rootColor: "#574028", rootHighlight: "#a3e635",
      particleColor: "#bef264", pattern: "leaves"
    },
    artifice: {
      id: "artifice", name: "Artífice", emblem: "✦",
      bgTop: "#0c1118", bgMid: "#1a222e", bgBot: "#211810",
      ambientGlow: "rgba(245, 158, 11, 0.26)", accent: "#38bdf8", accentGlow: "#bae6fd",
      trunkColor: "#d97706", rootColor: "#78350f", rootHighlight: "#38bdf8",
      particleColor: "#fcd34d", pattern: "gears"
    },
    martir: {
      id: "martir", name: "Mártir", emblem: "✦",
      bgTop: "#14070a", bgMid: "#270d14", bgBot: "#1a0a0e",
      ambientGlow: "rgba(225, 29, 72, 0.30)", accent: "#f43f5e", accentGlow: "#fecdd3",
      trunkColor: "#be123c", rootColor: "#881337", rootHighlight: "#fda4af",
      particleColor: "#fb7185", pattern: "blood"
    },
    xama: {
      id: "xama", name: "Xamã", emblem: "✦",
      bgTop: "#091214", bgMid: "#132629", bgBot: "#1a1710",
      ambientGlow: "rgba(16, 185, 129, 0.28)", accent: "#10b981", accentGlow: "#a7f3d0",
      trunkColor: "#059669", rootColor: "#5c4028", rootHighlight: "#34d399",
      particleColor: "#6ee7b7", pattern: "mist"
    },
    shinobi: {
      id: "shinobi", name: "Shinobi", emblem: "✦",
      bgTop: "#080814", bgMid: "#13132b", bgBot: "#110d1b",
      ambientGlow: "rgba(99, 102, 241, 0.28)", accent: "#818cf8", accentGlow: "#e0e7ff",
      trunkColor: "#4f46e5", rootColor: "#312e81", rootHighlight: "#a5b4fc",
      particleColor: "#c7d2fe", pattern: "petals"
    },
    curandeiro: {
      id: "curandeiro", name: "Curandeiro", emblem: "✦",
      bgTop: "#081411", bgMid: "#112922", bgBot: "#1b1a12",
      ambientGlow: "rgba(52, 211, 153, 0.28)", accent: "#34d399", accentGlow: "#d1fae5",
      trunkColor: "#10b981", rootColor: "#065f46", rootHighlight: "#a7f3d0",
      particleColor: "#a7f3d0", pattern: "bubbles"
    },
    cozinheiro: {
      id: "cozinheiro", name: "Cozinheiro", emblem: "✦",
      bgTop: "#140d08", bgMid: "#26180f", bgBot: "#1e140c",
      ambientGlow: "rgba(234, 88, 12, 0.26)", accent: "#fb923c", accentGlow: "#ffedd5",
      trunkColor: "#c2410c", rootColor: "#7c2d12", rootHighlight: "#fdba74",
      particleColor: "#fed7aa", pattern: "embers"
    },
    lutador: {
      id: "lutador", name: "Lutador", emblem: "✦",
      bgTop: "#130b0a", bgMid: "#241513", bgBot: "#1c120e",
      ambientGlow: "rgba(245, 158, 11, 0.26)", accent: "#f59e0b", accentGlow: "#fef3c7",
      trunkColor: "#b45309", rootColor: "#78350f", rootHighlight: "#fbbf24",
      particleColor: "#fde68a", pattern: "sparks"
    }
  };

  /* --------------------------------------------------------------------------
     2. UTILITÁRIOS, DETECÇÃO MOBILE & ESTILOS (CANVAS + TRILHA VERTICAL)
     -------------------------------------------------------------------------- */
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

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function isMobileLayout() {
    const root = global.document && global.document.documentElement;
    if (root && root.dataset && root.dataset.layoutResolved === "mobile") return true;
    return Boolean(global.innerWidth && global.innerWidth <= 768);
  }

  function resolveClassTheme(classId) {
    const k = norm(classId);
    return CLASS_THEMES[k] || CLASS_THEMES.default;
  }

  function seededRandom(seedNum) {
    let s = (Number(seedNum) || 1337) >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    const s = String(str || "soul");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function buildBackdropParticles(treeId, count) {
    const rng = seededRandom(hashString(treeId));
    const list = [];
    const total = Math.max(20, count || 48);
    for (let i = 0; i < total; i++) {
      list.push({
        rx: rng(),
        ry: rng(),
        size: 1.0 + rng() * 2.2,
        alpha: 0.16 + rng() * 0.48,
        rot: rng() * Math.PI * 2
      });
    }
    return list;
  }

  function injectStylesOnce() {
    if (stylesInjected || !global.document || !global.document.head) return;
    if (global.document.getElementById("soul-tree-canvas-styles-v82")) {
      stylesInjected = true;
      return;
    }
    stylesInjected = true;

    const style = global.document.createElement("style");
    style.id = "soul-tree-canvas-styles-v82";
    style.textContent = `
      .st-shell {
        position: relative;
        display: flex;
        flex-direction: column;
        border: 1.5px solid var(--la-gold-hairline, #a8874b);
        border-radius: 10px;
        overflow: hidden;
        background: #101624;
        color: #f1f5f9;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24);
      }
      html[data-theme-tone="light"] .st-shell {
        background: #efe3c6;
        color: #2a1c11;
        box-shadow: 0 6px 18px rgba(42, 26, 14, 0.14);
      }
      .st-shell.st-fullscreen {
        position: fixed;
        inset: 0;
        z-index: 9500;
        border-radius: 0;
        border: none;
        width: 100vw;
        height: 100dvh;
        height: 100vh;
      }
      .st-hud-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem 0.75rem;
        padding: 0.5rem 0.72rem;
        background: linear-gradient(180deg, #271b13 0%, #19110c 100%);
        border-bottom: 1px solid rgba(196, 155, 79, 0.35);
      }
      html[data-theme-tone="light"] .st-hud-top {
        background: linear-gradient(180deg, #f6edd8 0%, #eadbbf 100%);
        border-bottom: 1px solid rgba(154, 114, 46, 0.42);
      }
      .st-hud-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.35rem;
      }
      .st-hud-group:last-child {
        margin-left: auto;
        justify-content: flex-end;
      }
      .st-hud-btn {
        appearance: none;
        border: 1px solid rgba(196, 155, 79, 0.34);
        background: rgba(44, 30, 20, 0.85);
        color: #eadbc0;
        border-radius: 6px;
        padding: 0.28rem 0.58rem;
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
        min-height: 32px;
        line-height: 1.15;
        display: inline-flex;
        align-items: center;
        gap: 0.26rem;
      }
      html[data-theme-tone="light"] .st-hud-btn {
        background: linear-gradient(180deg, #faf3e2 0%, #ecdcb9 100%);
        border-color: rgba(140, 103, 41, 0.48);
        color: #2f2014;
      }
      .st-hud-btn:hover {
        background: rgba(74, 52, 32, 0.92);
        border-color: #dfc074;
      }
      html[data-theme-tone="light"] .st-hud-btn:hover {
        background: #fff9eb;
        border-color: #8c6729;
      }
      .st-hud-btn.active {
        background: linear-gradient(180deg, #b88e3d, #8a6420);
        border-color: #f3d78e;
        color: #1c1005;
      }
      html[data-theme-tone="light"] .st-hud-btn.active {
        background: linear-gradient(180deg, #9c252b, #74171c);
        border-color: #b88e3d;
        color: #fff8eb;
      }
      .st-theme-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.22rem 0.58rem;
        border-radius: 6px;
        font-family: var(--la-font-display, Georgia, serif);
        font-size: 0.72rem;
        font-weight: 700;
        border: 1px solid rgba(196, 155, 79, 0.42);
        background: rgba(20, 14, 9, 0.72);
        color: #f3e2be;
      }
      html[data-theme-tone="light"] .st-theme-pill {
        background: rgba(255, 250, 238, 0.85);
        color: #3a2614;
        border-color: rgba(140, 103, 41, 0.52);
      }
      .st-bough-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.34rem;
        padding: 0.45rem 0.72rem;
        background: rgba(24, 17, 12, 0.92);
        border-bottom: 1px solid rgba(196, 155, 79, 0.22);
      }
      html[data-theme-tone="light"] .st-bough-bar {
        background: rgba(236, 222, 192, 0.92);
        border-bottom: 1px solid rgba(140, 103, 41, 0.3);
        color: #3a2614;
      }
      .st-bough-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.16rem;
        border-radius: 6px;
        padding: 0.16rem 0.26rem 0.16rem 0.52rem;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(38, 28, 20, 0.85);
        font-size: 0.73rem;
        color: #eadbc0;
      }
      .st-bough-label {
        font-size: 0.7rem;
        color: #e6d2aa;
        font-weight: 700;
      }
      html[data-theme-tone="light"] .st-bough-label {
        color: #5c4018;
      }
      html[data-theme-tone="light"] .st-bough-chip {
        background: rgba(252, 246, 232, 0.92);
        color: #2f2014;
        border-color: rgba(140, 103, 41, 0.45);
      }
      .st-bough-chip.dimmed { opacity: 0.44; }
      .st-bough-chip.is-active {
        background: rgba(184, 142, 61, 0.26);
        box-shadow: inset 0 0 0 1px rgba(243, 215, 142, 0.45);
      }
      .st-bough-focus {
        border: none;
        background: transparent;
        color: inherit;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        padding: 0.12rem 0.22rem;
        display: inline-flex;
        align-items: center;
        gap: 0.24rem;
      }
      .st-bough-mini-btn {
        border: none;
        background: rgba(255, 255, 255, 0.1);
        color: #eadbc0;
        border-radius: 5px;
        width: 24px;
        height: 24px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 0.72rem;
      }
      html[data-theme-tone="light"] .st-bough-mini-btn {
        background: rgba(140, 103, 41, 0.14);
        color: #3a2614;
      }
      .st-bough-mini-btn.active {
        background: #b88e3d;
        color: #1c1005;
      }
      .st-canvas-host {
        position: relative;
        width: 100%;
        min-height: 360px;
        background: #0d121d;
      }
      html[data-theme-tone="light"] .st-canvas-host {
        background: #ede0c2;
      }
      .st-shell.st-fullscreen .st-canvas-host {
        flex: 1;
        height: auto !important;
      }
      .st-fog-banner {
        position: absolute;
        top: 10px;
        left: 12px;
        z-index: 6;
        padding: 0.24rem 0.62rem;
        border-radius: 6px;
        background: rgba(15, 20, 32, 0.86);
        border: 1px solid rgba(206, 172, 102, 0.42);
        color: #f3e2be;
        font-size: 0.72rem;
        font-weight: 700;
        pointer-events: none;
      }
      html[data-theme-tone="light"] .st-fog-banner {
        background: rgba(252, 246, 232, 0.92);
        border-color: rgba(140, 103, 41, 0.5);
        color: #3a2614;
      }
      .st-legend-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem 0.75rem;
        padding: 0.42rem 0.72rem;
        font-size: 0.73rem;
        background: rgba(20, 14, 10, 0.92);
        border-top: 1px solid rgba(196, 155, 79, 0.26);
        color: #d6c3a1;
      }
      html[data-theme-tone="light"] .st-legend-bar {
        background: #eadbbf;
        border-top: 1px solid rgba(140, 103, 41, 0.35);
        color: #3a2614;
      }
      .st-leg-list { display: flex; flex-wrap: wrap; gap: 0.55rem; align-items: center; }
      .st-leg-item { display: inline-flex; align-items: center; gap: 0.28rem; }
      .st-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }

      /* ==================== MODO TRILHA VERTICAL (ZERO-LAG MOBILE) ==================== */
      .st-trail-wrap {
        background-color: var(--la-parch-base, #eadcc0);
        background-image: var(--la-card-tint, none), var(--la-tex-parchment, none);
        background-size: 100% 100%, 380px 380px;
        color: var(--la-ink, #26170d);
        padding: 0.7rem 0.65rem;
      }
      html[data-theme-tone="dark"] .st-trail-wrap {
        background-color: var(--la-card-surface, #1a1512);
        background-image: var(--la-card-tint, none);
        color: var(--la-ink, #efe4d1);
      }
      .st-trail-list {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        padding-left: 1.15rem;
      }
      .st-trail-list::before {
        content: "";
        position: absolute;
        left: 0.42rem;
        top: 0.9rem;
        bottom: 0.9rem;
        width: 2px;
        background: linear-gradient(180deg, var(--la-gold-dark, #7a581c), rgba(168, 135, 75, 0.35));
      }
      .st-trail-item {
        position: relative;
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.52rem 0.65rem;
        border-radius: 8px;
        border: 1.3px solid var(--la-gold-hairline, #a8874b);
        background: var(--la-vital-bg, rgba(255, 250, 238, 0.72));
        color: var(--la-ink, #26170d);
        text-align: left;
        cursor: pointer;
        transition: border-color 0.12s ease, background 0.12s ease;
      }
      html[data-theme-tone="dark"] .st-trail-item {
        background: rgba(34, 28, 22, 0.92);
        color: var(--la-ink, #efe4d1);
        border-color: var(--la-gold-hairline, #96773e);
      }
      .st-trail-item::before {
        content: "";
        position: absolute;
        left: -0.96rem;
        top: 50%;
        transform: translateY(-50%);
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--st-node-col, #8c6729);
        border: 2px solid var(--la-parch-light, #f6eedb);
      }
      .st-trail-item.is-selected {
        border-color: var(--la-wax, #85181d);
        background: rgba(255, 246, 224, 0.96);
        box-shadow: 0 2px 8px rgba(42, 24, 12, 0.18), inset 3px 0 0 var(--la-wax, #85181d);
      }
      html[data-theme-tone="dark"] .st-trail-item.is-selected {
        border-color: var(--la-gold-bright, #e0bd6d);
        background: rgba(54, 42, 30, 0.96);
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45), inset 3px 0 0 var(--la-gold-bright, #e0bd6d);
      }
      .st-trail-item.status-future,
      .st-trail-item.status-lost {
        opacity: 0.78;
      }
      .st-trail-medal {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 2px solid var(--st-node-col, #8c6729);
        background: #231912;
        color: #f8eed9;
        font-weight: 800;
        font-size: 0.92rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .st-trail-item.status-current .st-trail-medal {
        background: linear-gradient(145deg, #e3bd64, #9c6e1b);
        color: #1c1005;
      }
      .st-trail-item.status-pending .st-trail-medal {
        background: linear-gradient(145deg, #9a3412, #5c1908);
        border-color: #f59e0b;
      }
      .st-trail-meta {
        flex: 1;
        min-width: 0;
      }
      .st-trail-title {
        font-family: var(--la-font-display, Georgia, serif);
        font-size: 0.86rem;
        font-weight: 700;
        color: var(--la-ink, #26170d);
        overflow-wrap: anywhere;
      }
      .st-trail-sub {
        font-size: 0.74rem;
        color: var(--la-ink-muted, #6e563d);
        overflow-wrap: anywhere;
      }
      .st-inspector-wrap {
        padding: 0.65rem;
        background-color: var(--la-parch-base, #eadcc0);
        background-image: var(--la-card-tint, none), var(--la-tex-parchment, none);
        background-size: 100% 100%, 380px 380px;
        color: var(--la-ink, #26170d);
        border-top: 1.5px solid var(--la-gold-hairline, #a8874b);
      }
      html[data-theme-tone="dark"] .st-inspector-wrap {
        background-color: var(--la-card-surface, #1a1512);
        background-image: var(--la-card-tint, none);
        color: var(--la-ink, #efe4d1);
        border-top-color: var(--la-gold-hairline, #96773e);
      }
      .st-inspector-tools {
        display: flex;
        flex-wrap: wrap;
        gap: 0.35rem;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.4rem;
      }
    `;
    global.document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     3. PRIMITIVAS CANVAS 2D OTIMIZADAS (ZERO shadowBlur, Path2D PRÉ-COMPILADO)
     -------------------------------------------------------------------------- */
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 6, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function getBoughColors(boughMap, boughId, theme) {
    const b = boughMap.get(boughId);
    if (b) return b;
    return {
      color: (theme && theme.accent) || "#eab308",
      glow: (theme && theme.accentGlow) || "#fde047",
      dark: "#241a08",
      text: "#fffbeb"
    };
  }

  function isLightDocumentTheme() {
    const docEl = global.document && global.document.documentElement;
    if (!docEl) return false;
    const tone = docEl.dataset && docEl.dataset.themeTone;
    if (tone === "light") return true;
    if (tone === "dark") return false;
    const mode = docEl.dataset && docEl.dataset.themeMode;
    return mode === "parchment" || mode === "ivory-royal" || mode === "class-light";
  }

  const TREE_ART_URLS = {
    light: "assets/ui/soul-tree-light.jpg",
    dark: "assets/ui/soul-tree-dark.jpg"
  };
  const treeArtCache = new Map();

  function getEpicTreeImage(isLight, onLoadCallback) {
    const key = isLight ? "light" : "dark";
    const url = TREE_ART_URLS[key];
    let rec = treeArtCache.get(key);
    if (!rec) {
      const img = new global.Image();
      rec = { img, loaded: false, failed: false, callbacks: [] };
      treeArtCache.set(key, rec);
      img.onload = () => {
        rec.loaded = true;
        const cbs = rec.callbacks.splice(0, rec.callbacks.length);
        cbs.forEach((fn) => { try { fn(); } catch (_) {} });
      };
      img.onerror = () => {
        rec.failed = true;
      };
      img.src = url;
    }
    if (rec.loaded && rec.img && rec.img.naturalWidth > 0) return rec.img;
    if (!rec.failed && typeof onLoadCallback === "function") {
      rec.callbacks.push(onLoadCallback);
    }
    return null;
  }

  function getBotanicalPalette(theme) {
    const light = isLightDocumentTheme();
    if (light) {
      return {
        isLight: true,
        skyTop: "#ede0c2",
        skyMid: "#e8d8b5",
        skyBot: "#e0cca4",
        edgeBlend: "#e8d8b5",
        ambientGlow: "rgba(210, 166, 78, 0.22)",
        soilTop: "#c4a772",
        soilBot: "#9a7b49",
        soilLine: "rgba(104, 72, 34, 0.45)",
        barkDark: "#3e2613",
        barkMid: "#623e21",
        barkLight: "#875933",
        sapGlow: "#c89228",
        veinShadow: "rgba(38, 22, 10, 0.62)",
        veinHighlight: "#fff6d6",
        canopyBack: "rgba(62, 96, 56, 0.14)",
        canopyMid: "rgba(88, 124, 68, 0.16)",
        canopyHi: "rgba(212, 170, 74, 0.24)",
        leafFill: "rgba(74, 112, 58, 0.68)",
        leafAccent: "rgba(186, 140, 48, 0.78)",
        particleColor: "rgba(166, 120, 38, 0.62)",
        labelBg: "rgba(252, 246, 232, 0.95)",
        labelBgSel: "rgba(116, 24, 29, 0.96)",
        labelText: "#28190e",
        labelTextSel: "#fff8e8",
        labelBorder: "rgba(140, 103, 41, 0.75)",
        futureTwig: "rgba(78, 56, 32, 0.34)",
        lostTwig: "rgba(106, 92, 78, 0.32)"
      };
    }
    return {
      isLight: false,
      skyTop: "#120d08",
      skyMid: "#150f09",
      skyBot: "#120c07",
      edgeBlend: "#140e08",
      ambientGlow: (theme && theme.ambientGlow) || "rgba(234, 179, 8, 0.16)",
      soilTop: "#241910",
      soilBot: "#120c07",
      soilLine: "rgba(206, 172, 102, 0.32)",
      barkDark: "#1d1109",
      barkMid: "#432815",
      barkLight: "#6a4224",
      sapGlow: (theme && theme.accentGlow) || "#fde047",
      veinShadow: "rgba(8, 5, 2, 0.76)",
      veinHighlight: "#fef3c7",
      canopyBack: "rgba(20, 74, 54, 0.22)",
      canopyMid: "rgba(32, 106, 74, 0.18)",
      canopyHi: "rgba(234, 190, 96, 0.22)",
      leafFill: "rgba(46, 148, 98, 0.58)",
      leafAccent: "rgba(234, 190, 96, 0.76)",
      particleColor: (theme && theme.particleColor) || "#fde68a",
      labelBg: "rgba(16, 12, 8, 0.92)",
      labelBgSel: "rgba(46, 28, 10, 0.97)",
      labelText: "#f6ecd6",
      labelTextSel: "#fef08a",
      labelBorder: "rgba(212, 174, 98, 0.58)",
      futureTwig: "rgba(196, 168, 118, 0.26)",
      lostTwig: "rgba(128, 120, 110, 0.28)"
    };
  }

  function computeBezierCoords(edge, nodeById) {
    const from = nodeById.get(edge.fromId);
    const to = nodeById.get(edge.toId);
    if (!from || !to) return null;
    const x1 = from.x, y1 = from.y;
    const x2 = to.x, y2 = to.y;
    const dx = x2 - x1;
    const dy = y2 - y1;

    if (edge.curve === "vertical") {
      return { x1, y1, cx1: x1 + dx * 0.22, cy1: y1 + dy * 0.45, cx2: x2 - dx * 0.22, cy2: y1 + dy * 0.58, x2, y2 };
    }
    // Curvatura orgânica ascendente: sai subindo do tronco/galho e abre suavemente para o lado e para cima
    return {
      x1, y1,
      cx1: x1 + dx * 0.14,
      cy1: y1 + dy * 0.64,
      cx2: x2 - dx * 0.26,
      cy2: y2 - dy * 0.16,
      x2, y2
    };
  }

  function sampleCubicBezier(b, t) {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    const x = mt2 * mt * b.x1 + 3 * mt2 * t * b.cx1 + 3 * mt * t2 * b.cx2 + t2 * t * b.x2;
    const y = mt2 * mt * b.y1 + 3 * mt2 * t * b.cy1 + 3 * mt * t2 * b.cy2 + t2 * t * b.y2;
    const tx = 3 * mt2 * (b.cx1 - b.x1) + 6 * mt * t * (b.cx2 - b.cx1) + 3 * t2 * (b.x2 - b.cx2);
    const ty = 3 * mt2 * (b.cy1 - b.y1) + 6 * mt * t * (b.cy2 - b.cy1) + 3 * t2 * (b.y2 - b.cy2);
    const len = Math.hypot(tx, ty) || 1;
    return { x, y, nx: -ty / len, ny: tx / len, tx: tx / len, ty: ty / len };
  }

  function drawTaperedBranch(ctx, b, wStart, wEnd, fillStyle, strokeStyle) {
    const steps = 10;
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pt = sampleCubicBezier(b, t);
      const halfW = (wStart * (1 - t) + wEnd * t) * 0.5;
      leftPts.push({ x: pt.x + pt.nx * halfW, y: pt.y + pt.ny * halfW });
      rightPts.push({ x: pt.x - pt.nx * halfW, y: pt.y - pt.ny * halfW });
    }
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i <= steps; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    for (let i = steps; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
  }

  function drawLeafIcon(ctx, x, y, angle, size, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * 0.55, -size * 0.42, size, 0);
    ctx.quadraticCurveTo(size * 0.55, size * 0.42, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function compileEdgesOnce(edges, nodeById) {
    const hasPath2D = typeof global.Path2D === "function";
    return edges.map((edge) => {
      let pathObj = null;
      const bez = computeBezierCoords(edge, nodeById);
      if (edge.d && hasPath2D && !edge.tapered) {
        try { pathObj = new global.Path2D(edge.d); } catch (_) { pathObj = null; }
      }
      return { edge, pathObj, bez };
    });
  }

  function drawThemedBackdrop(ctx, vpApi, theme, particles, boughs, isBoughVisible, pal) {
    const W = vpApi.width;
    const H = vpApi.height;

    vpApi.resetScreenTransform(ctx);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, pal.skyTop);
    bg.addColorStop(0.58, pal.skyMid);
    bg.addColorStop(1, pal.skyBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Textura guache leve apenas quando não está em tela estreita ou durante exportação
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function" && (!isMobileLayout() || vpApi.isExport)) {
      matApi.applySurface(ctx, "gouache", {
        x: 0, y: 0, w: W, h: H,
        blend: pal.isLight ? "multiply" : "soft-light",
        alpha: pal.isLight ? 0.08 : 0.14,
        scale: 0.85
      });
    }

    const amb = ctx.createRadialGradient(W * 0.5, H * 0.46, W * 0.05, W * 0.5, H * 0.52, Math.max(W, H) * 0.65);
    amb.addColorStop(0, pal.ambientGlow);
    amb.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = amb;
    ctx.fillRect(0, 0, W, H);

    // Partículas de pólen / folhas sutis em paralaxe
    const parX = (vpApi.cam.x * 0.05) % W;
    const parY = (vpApi.cam.y * 0.05) % H;
    ctx.save();
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      let px = (pt.rx * W + parX) % W;
      let py = (pt.ry * H + parY) % H;
      if (px < 0) px += W;
      if (py < 0) py += H;
      ctx.globalAlpha = pal.isLight ? pt.alpha * 0.72 : pt.alpha;
      if (i % 4 === 0) {
        drawLeafIcon(ctx, px, py, (i * 0.9) % (Math.PI * 2), pt.size * 3.4, pal.leafAccent);
      } else {
        ctx.fillStyle = pal.particleColor;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    vpApi.applyWorldTransform(ctx);
  }

  function computeArtWorldRect(worldW, rootNode, img) {
    const rx = rootNode ? rootNode.x : (worldW || 3000) / 2;
    const ry = rootNode ? rootNode.y : 1455;
    const aspect = (img && img.naturalWidth > 0 && img.naturalHeight > 0)
      ? (img.naturalHeight / img.naturalWidth)
      : (768 / 1376);
    const imgW = worldW || 3000;
    const imgH = Math.round(imgW * aspect);
    const imgX = Math.round(rx - imgW / 2);
    // Alinha o coração das raízes da ilustração (87.5% da altura) exatamente em ROOT_Y
    const imgY = Math.round(ry - imgH * 0.875);
    return {
      x: imgX,
      y: imgY,
      w: imgW,
      h: imgH,
      minX: imgX,
      minY: imgY,
      maxX: imgX + imgW,
      maxY: imgY + imgH
    };
  }

  function drawEpicTreeArtwork(ctx, worldW, worldH, rootNode, nodes, boughs, isBoughVisible, pal, heroLevel, onArtReady) {
    if (!rootNode) return false;
    const img = getEpicTreeImage(pal.isLight, onArtReady);
    if (!img) return false;

    const rx = rootNode.x;
    const ry = rootNode.y;
    const rect = computeArtWorldRect(worldW, rootNode, img);
    const imgX = rect.x;
    const imgY = rect.y;
    const imgW = rect.w;
    const imgH = rect.h;

    ctx.save();
    ctx.drawImage(img, imgX, imgY, imgW, imgH);

    // Véu de despertar suave: heróis de níveis iniciais veem a copa ligeiramente velada e as regiões alcançadas brilham em folha de ouro
    const lvl = clamp(Number(heroLevel) || 1, 1, 20);
    const veilAlpha = pal.isLight
      ? clamp(0.16 - (lvl / 20) * 0.12, 0.03, 0.16)
      : clamp(0.22 - (lvl / 20) * 0.15, 0.04, 0.22);
    if (veilAlpha > 0.02) {
      ctx.fillStyle = pal.isLight ? `rgba(232, 214, 176, ${veilAlpha.toFixed(3)})` : `rgba(12, 8, 5, ${veilAlpha.toFixed(3)})`;
      ctx.fillRect(imgX, imgY, imgW, imgH);
    }

    // Aura dourada viva de folha de ouro atrás da Raiz e dos nós conquistados/ativos
    ctx.globalCompositeOperation = pal.isLight ? "soft-light" : "screen";

    const rootAura = ctx.createRadialGradient(rx, ry - 40, 28, rx, ry - 60, 320);
    rootAura.addColorStop(0, pal.isLight ? "rgba(255, 224, 130, 0.62)" : "rgba(248, 200, 86, 0.34)");
    rootAura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rootAura;
    ctx.beginPath();
    ctx.arc(rx, ry - 50, 320, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!n || (!n.alwaysVisible && !isBoughVisible(n.bough))) continue;
      if (n.status !== "reached" && n.status !== "current" && n.status !== "pending") continue;
      const haloR = n.bough === "root" ? 185 : (n.status === "current" ? 145 : 96);
      const g = ctx.createRadialGradient(n.x, n.y, 10, n.x, n.y, haloR);
      if (n.status === "pending") {
        g.addColorStop(0, pal.isLight ? "rgba(245, 168, 52, 0.55)" : "rgba(245, 158, 11, 0.32)");
      } else {
        g.addColorStop(0, pal.isLight ? "rgba(255, 226, 138, 0.58)" : "rgba(242, 198, 92, 0.26)");
      }
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return true;
  }

  function drawBotanicalCanopy(ctx, nodes, boughs, rootNode, isBoughVisible, pal, heroLevel) {
    // Fallback leve caso a imagem ainda esteja carregando no primeiro milissegundo
    if (!rootNode) return;
    const rx = rootNode.x;
    const ry = rootNode.y;
    const lvl = clamp(Number(heroLevel) || 1, 1, 20);
    const lush = 0.86 + (lvl / 20) * 0.24;

    ctx.save();
    const g = ctx.createRadialGradient(rx, ry - 640, 80, rx, ry - 640, 960 * lush);
    g.addColorStop(0, pal.canopyHi);
    g.addColorStop(0.6, pal.canopyMid);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(rx, ry - 640, 960 * lush, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEvolutionRoots(ctx, rootNode, worldH, theme, heroLevel, pal) {
    // Usado apenas enquanto a ilustração épica carrega
    if (!rootNode) return;
    const rx = rootNode.x;
    const ry = rootNode.y;
    ctx.save();
    ctx.strokeStyle = pal.barkMid;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(rx, ry + 30);
    ctx.lineTo(rx, ry - 520);
    ctx.stroke();
    ctx.restore();
  }

  function drawCompiledEdges(ctx, compiledEdges, boughMap, theme, isBoughVisible, focusNodeId, pal) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let i = 0; i < compiledEdges.length; i++) {
      const rec = compiledEdges[i];
      const edge = rec.edge;
      if (!isBoughVisible(edge.bough)) continue;
      if (!rec.bez && !rec.pathObj) continue;

      const bMeta = getBoughColors(boughMap, edge.bough, theme);
      const isLost = edge.state === "lost";
      const isFuture = edge.state === "future";
      const isPending = edge.state === "pending";
      const isRootBranch = edge.fromId === "soul_root" || edge.isPrimaryBough;
      const isFocusLinked = Boolean(focusNodeId && (edge.fromId === focusNodeId || edge.toId === focusNodeId));
      const b = rec.bez;

      const traceCurve = () => {
        ctx.beginPath();
        if (b) {
          ctx.moveTo(b.x1, b.y1);
          ctx.bezierCurveTo(b.cx1, b.cy1, b.cx2, b.cy2, b.x2, b.y2);
        }
      };

      // Caminhos conquistados / ativos / pendentes: veios luminosos de ouro e tinta sobre a árvore ilustrada
      if (!isLost && !isFuture) {
        const veinColor = isFocusLinked ? "#fef08a" : (isPending ? "#f59e0b" : bMeta.color);

        // 1. Halo luminoso suave
        traceCurve();
        ctx.setLineDash([]);
        ctx.strokeStyle = isFocusLinked ? "#fef08a" : (bMeta.glow || pal.sapGlow);
        ctx.lineWidth = isRootBranch ? 12 : (isFocusLinked ? 10 : 7.5);
        ctx.globalAlpha = pal.isLight ? 0.2 : 0.24;
        if (rec.pathObj && !b) ctx.stroke(rec.pathObj);
        else ctx.stroke();

        // 2. Sombra de gravura fina para contraste nítido sobre folhas e casca
        traceCurve();
        ctx.strokeStyle = pal.veinShadow;
        ctx.lineWidth = isRootBranch ? 5.4 : (isFocusLinked ? 4.8 : 3.8);
        ctx.globalAlpha = pal.isLight ? 0.56 : 0.72;
        if (rec.pathObj && !b) ctx.stroke(rec.pathObj);
        else ctx.stroke();

        // 3. Veio principal de seiva / ouro
        traceCurve();
        ctx.strokeStyle = veinColor;
        ctx.lineWidth = isRootBranch ? 3.2 : (isFocusLinked ? 2.8 : 2.1);
        ctx.globalAlpha = 0.94;
        if (isPending) ctx.setLineDash([8, 4]);
        if (rec.pathObj && !b) ctx.stroke(rec.pathObj);
        else ctx.stroke();

        // 4. Fio especular dourado no centro dos ramos primários e ativos
        if (!isPending) {
          traceCurve();
          ctx.setLineDash([]);
          ctx.strokeStyle = pal.veinHighlight;
          ctx.lineWidth = isRootBranch ? 1.15 : 0.85;
          ctx.globalAlpha = pal.isLight ? 0.62 : 0.55;
          if (rec.pathObj && !b) ctx.stroke(rec.pathObj);
          else ctx.stroke();
        }
        continue;
      }

      // Ramos futuros ou perdidos: fios finos e sutis para não poluir a obra de arte
      traceCurve();
      ctx.strokeStyle = isLost ? pal.lostTwig : pal.futureTwig;
      ctx.lineWidth = isRootBranch ? 2.2 : 1.45;
      ctx.globalAlpha = isLost ? 0.42 : 0.48;
      ctx.setLineDash(isLost ? [6, 6] : [4, 5]);
      if (rec.pathObj && !b) ctx.stroke(rec.pathObj);
      else ctx.stroke();
    }

    ctx.setLineDash([]);
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     4. DESENHO DE TÍTULOS DE RAMOS & MEDALHÕES RÁPIDOS (SEM shadowBlur)
     -------------------------------------------------------------------------- */
  const thumbImageCache = new Map();

  function getCachedThumbImage(itemObj, onLoadCallback) {
    const art = global.LIVRO_ALMA_ART;
    if (!art || typeof art.getItemDataUrl !== "function" || !itemObj) return null;
    const url = art.getItemDataUrl(itemObj, { darkBg: true });
    if (!url) return null;

    const existing = thumbImageCache.get(url);
    if (existing) return existing.loaded ? existing.img : null;

    const img = new global.Image();
    const rec = { img, loaded: false };
    thumbImageCache.set(url, rec);
    img.onload = () => {
      rec.loaded = true;
      if (typeof onLoadCallback === "function") onLoadCallback();
    };
    img.src = url;
    return null;
  }

  function getNodeVisualPalette(node, boughMeta, theme, pal) {
    const st = node.status || "reached";
    const isLight = Boolean(pal && pal.isLight);
    if (st === "lost") {
      return isLight
        ? { fillTop: "#dfd4be", fillBot: "#c7b99e", stroke: "#8a7b66", innerStroke: "rgba(90,74,56,0.28)", iconColor: "#5c4e3e", dash: [4, 3], opacity: 0.68, glow: false }
        : { fillTop: "#273345", fillBot: "#151c28", stroke: "#64748b", innerStroke: "rgba(148,163,184,0.28)", iconColor: "#94a3b8", dash: [4, 3], opacity: 0.62, glow: false };
    }
    if (st === "future") {
      return isLight
        ? { fillTop: "#efe4cc", fillBot: "#d9c8a7", stroke: "#8c724c", innerStroke: "rgba(110,85,48,0.24)", iconColor: "#5a4630", dash: [3, 3], opacity: 0.82, glow: false }
        : { fillTop: "#1a2335", fillBot: "#0d1320", stroke: "#475569", innerStroke: "rgba(148,163,184,0.22)", iconColor: "#94a3b8", dash: [3, 3], opacity: 0.74, glow: false };
    }
    if (st === "pending") {
      return { fillTop: "#9a4712", fillBot: "#572406", stroke: "#f59e0b", innerStroke: "#fde68a", iconColor: "#fef3c7", dash: [], opacity: 1, glow: true };
    }
    if (st === "draft") {
      return { fillTop: "#1e4d7b", fillBot: "#0f2942", stroke: "#38bdf8", innerStroke: "#bae6fd", iconColor: "#e0f2fe", dash: [5, 2.5], opacity: 1, glow: true };
    }
    if (st === "current") {
      return { fillTop: "#facc15", fillBot: "#a16207", stroke: isLight ? "#7a4e10" : "#fef08a", innerStroke: "#ffffff", iconColor: "#1c1304", dash: [], opacity: 1, glow: true };
    }
    if (node.bough === "root") {
      return {
        fillTop: isLight ? "#784920" : ((theme && theme.trunkColor) || "#b45309"),
        fillBot: isLight ? "#3d220d" : ((theme && theme.bgBot) || "#1c140e"),
        stroke: isLight ? "#c49b4b" : ((theme && theme.accentGlow) || "#fde047"),
        innerStroke: (theme && theme.accent) || "#eab308",
        iconColor: "#fffbeb", dash: [], opacity: 1, glow: true
      };
    }
    return isLight
      ? {
          fillTop: "#fcf6e8",
          fillBot: "#e5d3ae",
          stroke: boughMeta.color || "#8a6420",
          innerStroke: boughMeta.glow || "#c49b4b",
          iconColor: "#2a1c11", dash: [], opacity: 1, glow: true
        }
      : {
          fillTop: node.customFill || boughMeta.dark || "#1f2937",
          fillBot: "#0b101b",
          stroke: boughMeta.color || "#eab308",
          innerStroke: boughMeta.glow || "rgba(255,255,255,0.45)",
          iconColor: "#f8fafc", dash: [], opacity: 1, glow: true
        };
  }

  function drawBoughLabels(ctx, boughs, isBoughVisible, scale, pal) {
    ctx.save();
    ctx.font = "800 13px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < boughs.length; i++) {
      const b = boughs[i];
      if (!isBoughVisible(b.id) || !b.labelPos) continue;
      const text = String(b.label || "").trim();
      const pillW = Math.max(126, ctx.measureText(text).width + 32);
      const pillH = 28;
      const x = b.labelPos.x;
      const y = b.labelPos.y;

      roundRectPath(ctx, x - pillW / 2, y - pillH / 2, pillW, pillH, 7);
      ctx.fillStyle = pal.labelBg;
      ctx.fill();
      ctx.strokeStyle = b.color || pal.labelBorder;
      ctx.lineWidth = scale < 0.4 ? 2.6 : 1.8;
      ctx.stroke();

      ctx.fillStyle = pal.isLight ? pal.labelText : (b.glow || "#f8fafc");
      ctx.fillText(text, x, y + 0.5);
    }
    ctx.restore();
  }

  function drawNodes(ctx, nodes, boughMap, theme, isBoughVisible, selectedId, hoveredId, scale, onAsyncThumb, pal) {
    const showAllLabels = scale >= 0.44;
    const matApi = getMaterials();
    const metalPat = (matApi && typeof matApi.getPattern === "function" && !isMobileLayout())
      ? matApi.getPattern(ctx, "metal", 0.25, 0, 0)
      : null;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (!node.alwaysVisible && !isBoughVisible(node.bough)) continue;

      const bMeta = getBoughColors(boughMap, node.bough, theme);
      const npal = getNodeVisualPalette(node, bMeta, theme, pal);
      const r = Number(node.r) || 18;
      const isSelected = selectedId === node.id;
      const isHovered = hoveredId === node.id;

      ctx.save();
      ctx.translate(node.x, node.y);
      ctx.globalAlpha = npal.opacity;

      // Sombra projetada nítida sem shadowBlur para destacar o medalhão sobre a copa ilustrada
      ctx.beginPath();
      ctx.arc(0, 3.5, r + 2, 0, Math.PI * 2);
      ctx.fillStyle = pal.isLight ? "rgba(28, 16, 6, 0.36)" : "rgba(4, 2, 0, 0.62)";
      ctx.fill();

      // Halo leve via anéis concêntricos (sem shadowBlur)
      if (npal.glow) {
        ctx.beginPath();
        ctx.arc(0, 0, r + (isSelected ? 12 : 7.5), 0, Math.PI * 2);
        ctx.fillStyle = npal.stroke;
        ctx.globalAlpha = isSelected ? 0.28 : 0.14;
        ctx.fill();
        ctx.globalAlpha = npal.opacity;
      }

      if (isSelected) {
        ctx.strokeStyle = pal.isLight ? "#85181d" : "#fef08a";
        ctx.lineWidth = 3.0;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (isHovered) {
        ctx.strokeStyle = pal.isLight ? "rgba(133, 24, 29, 0.72)" : "rgba(254, 240, 138, 0.72)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, r + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.15, 0, 0, r);
      grad.addColorStop(0, npal.fillTop);
      grad.addColorStop(1, npal.fillBot);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      if (metalPat && node.status !== "lost" && node.status !== "future") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalCompositeOperation = "soft-light";
        ctx.globalAlpha = pal.isLight ? 0.2 : 0.32;
        ctx.fillStyle = metalPat;
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.restore();
      }

      ctx.strokeStyle = npal.stroke;
      ctx.lineWidth = node.bough === "root" ? 4.2 : (isSelected || isHovered ? 3.2 : 2.6);
      if (npal.dash.length) ctx.setLineDash(npal.dash);
      ctx.stroke();
      ctx.setLineDash([]);

      // Filigrana interna dourada nos nós conquistados e raiz
      if (node.status === "reached" || node.status === "current" || node.bough === "root") {
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(4, r - 3.6), 0, Math.PI * 2);
        ctx.strokeStyle = npal.innerStroke;
        ctx.lineWidth = 1.05;
        ctx.globalAlpha = 0.65;
        ctx.stroke();
        ctx.globalAlpha = npal.opacity;
      }

      let drewThumb = false;
      if (node.artItem && r >= 18) {
        const img = getCachedThumbImage(node.artItem, onAsyncThumb);
        if (img) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, r - 3.5, 0, Math.PI * 2);
          ctx.clip();
          const d = (r - 3.5) * 2;
          ctx.drawImage(img, -(r - 3.5), -(r - 3.5), d, d);
          ctx.restore();
          drewThumb = true;
        }
      }

      if (!drewThumb) {
        const fontSize = r >= 30 ? 20 : (r >= 24 ? 17 : (r >= 19 ? 14 : 11.5));
        ctx.fillStyle = npal.iconColor;
        ctx.font = `800 ${fontSize}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(node.icon || "•"), 0, 0.8);
      }

      if (node.badge && (scale >= 0.34 || isSelected || r >= 22)) {
        const bTxt = String(node.badge);
        ctx.font = "800 9.5px system-ui, -apple-system, sans-serif";
        const bw = Math.max(24, ctx.measureText(bTxt).width + 10);
        const bh = 15;
        const bx = r - 9;
        const by = -r - 8;

        roundRectPath(ctx, bx, by, bw, bh, 7.5);
        ctx.fillStyle = pal.isLight ? "#2f2014" : "#0b1120";
        ctx.fill();
        ctx.strokeStyle = npal.stroke;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = "#fde047";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(bTxt, bx + bw / 2, by + bh / 2 + 0.4);
      }

      if (node.shortLabel && (showAllLabels || isSelected || isHovered || r >= 22)) {
        const lbl = String(node.shortLabel);
        ctx.font = "700 10.8px system-ui, -apple-system, sans-serif";
        const lw = Math.max(54, ctx.measureText(lbl).width + 14);
        const lh = 18;
        const ly = r + 5;

        roundRectPath(ctx, -lw / 2, ly, lw, lh, 5);
        ctx.fillStyle = isSelected ? pal.labelBgSel : pal.labelBg;
        ctx.fill();
        ctx.strokeStyle = isSelected ? (pal.isLight ? "#c49b4b" : "#fde047") : (isHovered ? pal.sapGlow : pal.labelBorder);
        ctx.lineWidth = isSelected ? 1.5 : 1.0;
        ctx.stroke();

        ctx.fillStyle = node.status === "lost" ? (pal.isLight ? "#7a6a58" : "#94a3b8") : (isSelected ? pal.labelTextSel : pal.labelText);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(lbl, 0, ly + lh / 2 + 0.4);
      }

      ctx.restore();
    }
  }

  /* --------------------------------------------------------------------------
     5. HIT-TEST, LIMITES, TRILHA VERTICAL MOBILE & INSPETOR
     -------------------------------------------------------------------------- */
  function hitTestNode(nodes, isBoughVisible, wx, wy, currentScale) {
    const touchPadWorld = clamp(12 / Math.max(0.2, currentScale), 6, 26);
    let best = null;
    let bestDist = Infinity;

    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (!n.alwaysVisible && !isBoughVisible(n.bough)) continue;
      const r = (Number(n.r) || 18) + touchPadWorld;
      const d = Math.hypot(wx - n.x, wy - n.y);
      if (d <= r && d < bestDist) {
        best = n;
        bestDist = d;
      }
    }
    return best;
  }

  function computeBoundsForNodes(nodes, filterFn, fallbackW, fallbackH) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let count = 0;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (filterFn && !filterFn(n)) continue;
      const pad = (Number(n.r) || 18) + 64;
      if (n.x - pad < minX) minX = n.x - pad;
      if (n.x + pad > maxX) maxX = n.x + pad;
      if (n.y - pad < minY) minY = n.y - pad;
      if (n.y + pad > maxY) maxY = n.y + pad;
      count++;
    }

    if (!count) {
      return { minX: 0, minY: 0, maxX: fallbackW || 2400, maxY: fallbackH || 1360 };
    }
    return { minX, minY, maxX, maxY: maxY + 115 };
  }

  function statusLabelPt(st) {
    if (st === "current") return "Atual";
    if (st === "pending") return "Pendente";
    if (st === "future")  return "Futuro";
    if (st === "lost")    return "Perdido";
    if (st === "draft")   return "Rascunho";
    return "Alcançado";
  }

  function renderTrailHtml(nodes, boughMap, theme, activeTrailBough, selectedId) {
    const filtered = nodes
      .filter((n) => {
        if (!activeTrailBough || activeTrailBough === "__all__") return true;
        return n.bough === activeTrailBough || n.bough === "root";
      })
      .slice()
      // A árvore cresce de baixo (y maior = nível 1 / raiz) para cima (y menor = nível 20)
      .sort((a, b) => (Number(b.y) || 0) - (Number(a.y) || 0) || (Number(a.x) || 0) - (Number(b.x) || 0));

    if (!filtered.length) {
      return `<div class="muted-note" style="text-align:center; padding:1rem;">Nenhum nó neste ramo.</div>`;
    }

    return `
      <div class="st-trail-list">
        ${filtered.map((n) => {
          const bMeta = getBoughColors(boughMap, n.bough, theme);
          const st = n.status || "reached";
          const isSel = n.id === selectedId;
          const col = st === "current" ? "#c2922a" : (st === "pending" ? "#d97706" : (st === "future" || st === "lost" ? "#64748b" : bMeta.color));
          return `
            <button type="button" class="st-trail-item status-${esc(st)}${isSel ? " is-selected" : ""}" data-st-trail-node="${esc(n.id)}" style="--st-node-col:${esc(col)};">
              <span class="st-trail-medal">${esc(n.icon || "•")}</span>
              <div class="st-trail-meta">
                <div class="st-trail-title">${esc(n.title || n.shortLabel || "Nó")}</div>
                <div class="st-trail-sub">${esc(n.subtitle || statusLabelPt(st))}</div>
              </div>
              <div style="display:flex; flex-direction:column; align-items:flex-end; gap:2px; flex-shrink:0;">
                ${n.badge ? `<span class="badge badge-gold" style="font-size:0.65rem;">${esc(n.badge)}</span>` : ""}
                <span class="muted-note" style="font-size:0.67rem; font-weight:700;">${esc(statusLabelPt(st))}</span>
              </div>
            </button>`;
        }).join("")}
      </div>`;
  }

  function renderDefaultCard(node) {
    if (!node) {
      return `<div class="muted-note" style="text-align:center;">Toque em qualquer nó da Árvore da Alma para inspecionar.</div>`;
    }
    return `
      <div class="parchment-box st-inspector-card">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <div>
            <h3>${esc(node.title || node.shortLabel || "Nó")}</h3>
            ${node.subtitle ? `<div class="muted-note" style="font-size:0.79rem;">${esc(node.subtitle)}</div>` : ""}
          </div>
          ${node.badge ? `<span class="badge badge-gold">${esc(node.badge)}</span>` : ""}
        </div>
        ${node.desc ? `<p style="font-size:0.83rem; margin:0.2rem 0 0.35rem; white-space:pre-line;">${esc(node.desc)}</p>` : ""}
        ${Array.isArray(node.details) && node.details.length ? `
          <ul style="margin:0.2rem 0 0 1.1rem; font-size:0.79rem;">
            ${node.details.map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>` : ""}
        ${node.actionsHtml ? `<div class="inline-controls wrap" style="margin-top:0.5rem;">${node.actionsHtml}</div>` : ""}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     6. MONTAGEM PRINCIPAL (TRILHA VERTICAL NO MOBILE | CANVAS ZERO-LAG NO PC)
     -------------------------------------------------------------------------- */
  function mount(hostEl, cfg) {
    if (!hostEl || !cfg) return null;
    injectStylesOnce();

    const prevCleanup = activeCleanupByHost.get(hostEl);
    if (typeof prevCleanup === "function") {
      try { prevCleanup(); } catch (_) {}
      activeCleanupByHost.delete(hostEl);
    }

    const treeId = String(cfg.treeId || "soul_tree_default");
    const theme = resolveClassTheme(cfg.classId);
    const heroLevel = Number(cfg.heroLevel) || 1;
    const worldW = Number(cfg.width) || 2400;
    const worldH = Number(cfg.height) || 1380;
    const mobile = isMobileLayout();
    const baseHeightPx = Number(cfg.heightPx) || (mobile ? 460 : 600);

    const boughs = Array.isArray(cfg.boughs) ? cfg.boughs : [];
    const nodes = Array.isArray(cfg.nodes) ? cfg.nodes : [];
    const edges = Array.isArray(cfg.edges) ? cfg.edges : [];

    const boughMap = new Map();
    boughs.forEach((b) => { if (b && b.id) boughMap.set(b.id, b); });
    const nodeById = new Map();
    nodes.forEach((n) => { if (n && n.id) nodeById.set(n.id, n); });
    const rootNode = nodeById.get("soul_root") || nodes[0] || null;

    let stState = sessionStateByTree.get(treeId);
    if (!stState) {
      stState = {
        cam: null,
        selectedNodeId: (nodes[0] && nodes[0].id) || null,
        hiddenBoughs: new Set(),
        isolatedBough: null,
        fullscreen: false,
        viewMode: mobile ? "trail" : "canvas",
        activeTrailBough: (boughs[0] && boughs[0].id) || "__all__"
      };
      sessionStateByTree.set(treeId, stState);
    }
    if (stState.selectedNodeId && !nodeById.has(stState.selectedNodeId)) {
      stState.selectedNodeId = (nodes[0] && nodes[0].id) || null;
    }
    if (stState.activeTrailBough !== "__all__" && boughs.length && !boughMap.has(stState.activeTrailBough)) {
      stState.activeTrailBough = boughs[0].id;
    }

    const isTrailMode = stState.viewMode === "trail";
    const isBoughVisible = (bId) => {
      if (!bId || bId === "root") return true;
      if (stState.isolatedBough) return stState.isolatedBough === bId;
      return !stState.hiddenBoughs.has(bId);
    };

    hostEl.innerHTML = `
      <div class="st-shell ${stState.fullscreen ? "st-fullscreen" : ""}">
        <div class="st-hud-top no-glossary">
          <div class="st-hud-group" id="st-extra-hud">
            ${cfg.extraTopControlsHtml || ""}
            <span class="st-theme-pill" style="border-color:${theme.accent};">
              ${ico("tree", 13, "goldHi")} <span>${esc(theme.name)}</span>
            </span>
          </div>
          <div class="st-hud-group">
            <button type="button" class="st-hud-btn ${isTrailMode ? "active" : ""}" data-st-mode="trail" title="Visualização em Trilha Vertical (leve e ideal para celular)">Trilha</button>
            <button type="button" class="st-hud-btn ${!isTrailMode ? "active" : ""}" data-st-mode="canvas" title="Mapa Completo em Canvas 2D">Mapa</button>
            ${!isTrailMode ? `
              <button type="button" class="st-hud-btn" data-st-fit="1" title="Enquadrar toda a árvore">Enquadrar</button>
              <button type="button" class="st-hud-btn" data-st-preset="1.0">100%</button>
              <button type="button" class="st-hud-btn" data-st-preset="2.5">250%</button>
              <button type="button" class="st-hud-btn" data-st-png="1" title="Exportar imagem PNG">PNG</button>
              <button type="button" class="st-hud-btn ${stState.fullscreen ? "active" : ""}" data-st-fs="1">${stState.fullscreen ? "✕ Sair" : "Tela Cheia"}</button>
            ` : ""}
          </div>
        </div>

        ${cfg.subBarHtml || ""}

        ${boughs.length ? `
          <div class="st-bough-bar no-glossary">
            ${isTrailMode ? `
              <span class="st-bough-chip ${stState.activeTrailBough === "__all__" ? "is-active" : ""}" style="border-color:var(--la-gold);">
                <button type="button" class="st-bough-focus" data-st-trail-bough="__all__">Todos (${nodes.length})</button>
              </span>
              ${boughs.map((b) => {
                const isAct = stState.activeTrailBough === b.id;
                const cnt = b.countText != null ? b.countText : (b.count != null ? b.count : "");
                return `
                  <span class="st-bough-chip ${isAct ? "is-active" : ""}" style="border-color:${b.color};">
                    <button type="button" class="st-bough-focus" data-st-trail-bough="${esc(b.id)}">
                      <span>${esc(b.shortLabel || b.label)}</span>
                      ${cnt !== "" ? `<small style="opacity:0.8;">(${esc(cnt)})</small>` : ""}
                    </button>
                  </span>`;
              }).join("")}
            ` : `
              <span class="st-bough-label">RAMOS:</span>
              ${boughs.map((b) => {
                const hidden = stState.hiddenBoughs.has(b.id);
                const iso = stState.isolatedBough === b.id;
                const cnt = b.countText != null ? b.countText : (b.count != null ? b.count : "");
                return `
                  <span class="st-bough-chip ${hidden ? "dimmed" : ""}" style="border-color:${b.color};">
                    <button type="button" class="st-bough-focus" data-st-focus-bough="${esc(b.id)}" title="Centralizar em ${esc(b.label)}">
                      <span>${esc(b.shortLabel || b.label)}</span>
                      ${cnt !== "" ? `<small style="opacity:0.8;">(${esc(cnt)})</small>` : ""}
                    </button>
                    <button type="button" class="st-bough-mini-btn ${hidden ? "active" : ""}" data-st-vis-bough="${esc(b.id)}" title="${hidden ? "Mostrar ramo" : "Ocultar ramo"}">${hidden ? "✕" : ico("eye", 12)}</button>
                    <button type="button" class="st-bough-mini-btn ${iso ? "active" : ""}" data-st-iso-bough="${esc(b.id)}" title="${iso ? "Mostrar todos" : "Isolar este ramo"}">◎</button>
                  </span>`;
              }).join("")}
            `}
          </div>` : ""}

        ${isTrailMode ? `
          <div id="st-trail-host" class="st-trail-wrap no-glossary">
            ${renderTrailHtml(nodes, boughMap, theme, stState.activeTrailBough, stState.selectedNodeId)}
          </div>
        ` : `
          <div class="st-canvas-host" style="${stState.fullscreen ? "" : `height:${baseHeightPx}px;`}">
            ${cfg.fogBannerText ? `<div class="st-fog-banner">${esc(cfg.fogBannerText)}</div>` : ""}
            <div class="st-vp-mount" style="width:100%; height:100%;"></div>
          </div>
        `}

        <div class="st-legend-bar no-glossary">
          <div class="st-leg-list">
            <span class="st-leg-item"><span class="st-dot" style="background:#22d37a;"></span> Alcançado</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#facc15;"></span> Atual</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#f59e0b;"></span> Pendente</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#475569;"></span> Futuro</span>
            ${cfg.legendExtraHtml || ""}
          </div>
          <span style="opacity:0.78;">${isTrailMode ? "Toque em um nó para inspecionar" : "Pinça ou roda do mouse para zoom"}</span>
        </div>

        <div class="st-inspector-wrap">
          <div class="st-inspector-tools no-glossary">
            <span class="mini-label">Detalhes do Nó Selecionado</span>
            ${!isTrailMode ? `
              <div class="inline-controls">
                <button type="button" class="btn btn-gold btn-sm" id="btn-st-zoom-selected">Aproximar Nó</button>
              </div>` : ""}
          </div>
          <div id="st-inspector-body"></div>
        </div>
      </div>
    `;

    const shellEl = hostEl.querySelector(".st-shell");
    const canvasHost = hostEl.querySelector(".st-canvas-host");
    const vpMount = hostEl.querySelector(".st-vp-mount");
    const trailHost = hostEl.querySelector("#st-trail-host");
    const inspBody = hostEl.querySelector("#st-inspector-body");

    let vp = null;
    let hoveredNodeId = null;
    let destroyed = false;

    const artBounds = computeArtWorldRect(worldW, rootNode, null);

    function getFullTreeBounds() {
      if (stState.isolatedBough) {
        return computeBoundsForNodes(nodes, (n) => n.alwaysVisible || isBoughVisible(n.bough), worldW, worldH);
      }
      return {
        minX: artBounds.minX,
        maxX: artBounds.maxX,
        minY: artBounds.minY,
        maxY: artBounds.maxY
      };
    }

    function fitAll(animate) {
      if (!vp) return;
      const isIsolated = Boolean(stState.isolatedBough);
      vp.fitBounds(getFullTreeBounds(), {
        animate: animate !== false,
        maxScale: 1.75,
        cover: !isIsolated,
        padX: isIsolated ? 28 : 0,
        padY: isIsolated ? 36 : 0
      });
    }

    function focusOnNode(node, desiredScale) {
      if (!node) return;
      stState.selectedNodeId = node.id;
      if (isTrailMode) {
        if (node.bough && node.bough !== "root" && boughMap.has(node.bough)) {
          stState.activeTrailBough = node.bough;
        }
        rerenderTrail();
        updateInspector();
        const el = trailHost && trailHost.querySelector(`[data-st-trail-node="${node.id}"]`);
        if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if (!vp) return;
      const sc = clamp(
        desiredScale || (mobile ? NODE_FOCUS_SCALE_MOBILE : NODE_FOCUS_SCALE_DESKTOP),
        MIN_SCALE,
        MAX_SCALE
      );
      vp.focusPoint(node.x, node.y, sc, true);
    }

    function focusOnBough(boughId) {
      if (isTrailMode) {
        stState.activeTrailBough = boughId || "__all__";
        mount(hostEl, cfg);
        return;
      }
      if (!vp) return;
      const b = computeBoundsForNodes(nodes, (n) => n.bough === boughId, worldW, worldH);
      vp.fitBounds(b, { animate: true, maxScale: 3.1, padX: 34, padY: 42 });
    }

    function rerenderTrail() {
      if (!trailHost) return;
      trailHost.innerHTML = renderTrailHtml(nodes, boughMap, theme, stState.activeTrailBough, stState.selectedNodeId);
      trailHost.querySelectorAll("[data-st-trail-node]").forEach((btn) => {
        btn.onclick = () => {
          stState.selectedNodeId = btn.dataset.stTrailNode;
          trailHost.querySelectorAll(".st-trail-item").forEach((x) => x.classList.toggle("is-selected", x === btn));
          updateInspector();
        };
      });
    }

    function updateInspector() {
      const selNode = nodeById.get(stState.selectedNodeId) || null;
      const html = typeof cfg.renderInspector === "function"
        ? cfg.renderInspector(selNode)
        : renderDefaultCard(selNode);

      if (inspBody) {
        inspBody.innerHTML = html;
        if (typeof cfg.bindInspector === "function") {
          cfg.bindInspector(inspBody, selNode, { focusOnNode, fitAll, focusOnBough });
        }
      }
      const btnZSel = hostEl.querySelector("#btn-st-zoom-selected");
      if (btnZSel) {
        btnZSel.disabled = !selNode;
        btnZSel.onclick = () => { if (selNode) focusOnNode(selNode, 2.65); };
      }
    }

    // Troca de Modo (Trilha vs Mapa)
    hostEl.querySelectorAll("[data-st-mode]").forEach((btn) => {
      btn.onclick = () => {
        const nextMode = btn.dataset.stMode;
        if (nextMode === stState.viewMode) return;
        stState.viewMode = nextMode;
        mount(hostEl, cfg);
      };
    });

    if (isTrailMode) {
      rerenderTrail();
      hostEl.querySelectorAll("[data-st-trail-bough]").forEach((btn) => {
        btn.onclick = () => {
          stState.activeTrailBough = btn.dataset.stTrailBough;
          mount(hostEl, cfg);
        };
      });
    } else {
      const vpFactory = global.LIVRO_ALMA_CANVAS_VIEWPORT;
      if (!vpFactory || typeof vpFactory.create !== "function") {
        if (vpMount) vpMount.innerHTML = `<div class="lock-notice">Motor <code>canvas-viewport.js</code> não carregado.</div>`;
      } else {
        const particles = buildBackdropParticles(`${treeId}_${theme.id}`, mobile ? 26 : 52);
        const compiledEdges = compileEdgesOnce(edges, nodeById);
        const visibleBounds = getFullTreeBounds();

        vp = vpFactory.create(vpMount, {
          minScale: MIN_SCALE,
          maxScale: MAX_SCALE,
          heightPx: stState.fullscreen ? null : baseHeightPx,
          initialCam: stState.cam || null,
          worldBounds: visibleBounds,
          clampBounds: {
            minX: artBounds.minX,
            minY: artBounds.minY,
            maxX: artBounds.maxX,
            maxY: artBounds.maxY
          },
          autoFit: !stState.cam,
          autoFitCover: !stState.isolatedBough,
          showDock: true,
          inertia: true,
          onCameraChange: (nextCam) => {
            stState.cam = nextCam;
          },
          onRender: (ctx, vpApi) => {
            const pal = getBotanicalPalette(theme);
            const onArtReady = () => {
              if (destroyed || !vp) return;
              const loadedImg = getEpicTreeImage(isLightDocumentTheme());
              if (loadedImg && typeof vp.setClampBounds === "function") {
                const liveRect = computeArtWorldRect(worldW, rootNode, loadedImg);
                vp.setClampBounds({
                  minX: liveRect.minX,
                  minY: liveRect.minY,
                  maxX: liveRect.maxX,
                  maxY: liveRect.maxY
                });
              } else {
                vp.requestRender();
              }
            };
            drawThemedBackdrop(ctx, vpApi, theme, particles, boughs, isBoughVisible, pal);
            const drewArt = drawEpicTreeArtwork(ctx, worldW, worldH, rootNode, nodes, boughs, isBoughVisible, pal, heroLevel, onArtReady);
            if (!drewArt) {
              drawBotanicalCanopy(ctx, nodes, boughs, rootNode, isBoughVisible, pal, heroLevel);
              drawEvolutionRoots(ctx, rootNode, worldH, theme, heroLevel, pal);
            }
            drawCompiledEdges(ctx, compiledEdges, boughMap, theme, isBoughVisible, stState.selectedNodeId, pal);
            drawBoughLabels(ctx, boughs, isBoughVisible, vpApi.cam.scale, pal);
            drawNodes(
              ctx,
              nodes,
              boughMap,
              theme,
              isBoughVisible,
              stState.selectedNodeId,
              vpApi.isExport ? null : hoveredNodeId,
              vpApi.cam.scale,
              onArtReady,
              pal
            );
          },
          onHover: ({ wx, wy }) => {
            const hit = hitTestNode(nodes, isBoughVisible, wx, wy, vp.cam.scale);
            const nextHover = hit ? hit.id : null;
            if (nextHover !== hoveredNodeId) {
              hoveredNodeId = nextHover;
              vp.setCursorPointer(Boolean(hit));
              vp.requestRender();
            }
          },
          onTap: ({ wx, wy }) => {
            const hit = hitTestNode(nodes, isBoughVisible, wx, wy, vp.cam.scale);
            if (!hit) return;
            stState.selectedNodeId = hit.id;
            updateInspector();
            vp.requestRender();
            if (mobile && vp.cam.scale < 1.2) {
              focusOnNode(hit, 2.25);
            }
          },
          onDoubleTap: ({ wx, wy, sx, sy }) => {
            const hit = hitTestNode(nodes, isBoughVisible, wx, wy, vp.cam.scale);
            if (hit) {
              stState.selectedNodeId = hit.id;
              updateInspector();
              focusOnNode(hit, vp.cam.scale >= 3.2 ? 1.35 : 3.2);
            } else {
              if (vp.cam.scale >= 3.2) fitAll(true);
              else vp.zoomAt(sx, sy, vp.cam.scale * 1.9, true);
            }
          }
        });

        const matApi = getMaterials();
        if (matApi && typeof matApi.onReady === "function") {
          matApi.onReady(() => {
            if (!destroyed && vp && typeof vp.requestRender === "function") vp.requestRender();
          });
        }

        hostEl.querySelectorAll("[data-st-fit]").forEach((b) => { b.onclick = () => fitAll(true); });
        hostEl.querySelectorAll("[data-st-preset]").forEach((b) => {
          b.onclick = () => vp.zoomAt(vp.width / 2, vp.height / 2, parseFloat(b.dataset.stPreset) || 1.0, true);
        });

        const btnPng = hostEl.querySelector("[data-st-png]");
        if (btnPng) {
          btnPng.onclick = () => {
            const b = computeBoundsForNodes(nodes, (n) => n.alwaysVisible || isBoughVisible(n.bough), worldW, worldH);
            vp.exportPng({
              bounds: b,
              scale: 1.35,
              padding: 48,
              downloadFilename: cfg.exportFilename || `arvore-da-alma-${theme.id}.png`
            });
          };
        }

        const btnFs = hostEl.querySelector("[data-st-fs]");
        if (btnFs) {
          btnFs.onclick = () => {
            stState.fullscreen = !stState.fullscreen;
            shellEl.classList.toggle("st-fullscreen", stState.fullscreen);
            if (canvasHost) canvasHost.style.height = stState.fullscreen ? "" : `${baseHeightPx}px`;
            if (vp && vp.stageEl) vp.stageEl.style.height = stState.fullscreen ? "100%" : `${baseHeightPx}px`;
            btnFs.classList.toggle("active", stState.fullscreen);
            btnFs.textContent = stState.fullscreen ? "✕ Sair" : "Tela Cheia";
            global.setTimeout(() => {
              if (vp) { vp.resize(); fitAll(true); }
            }, 60);
          };
        }

        hostEl.querySelectorAll("[data-st-focus-bough]").forEach((b) => {
          b.onclick = () => {
            const bid = b.dataset.stFocusBough;
            stState.hiddenBoughs.delete(bid);
            if (stState.isolatedBough && stState.isolatedBough !== bid) stState.isolatedBough = null;
            focusOnBough(bid);
          };
        });

        hostEl.querySelectorAll("[data-st-vis-bough]").forEach((b) => {
          b.onclick = () => {
            const bid = b.dataset.stVisBough;
            stState.isolatedBough = null;
            if (stState.hiddenBoughs.has(bid)) stState.hiddenBoughs.delete(bid);
            else stState.hiddenBoughs.add(bid);
            mount(hostEl, cfg);
          };
        });

        hostEl.querySelectorAll("[data-st-iso-bough]").forEach((b) => {
          b.onclick = () => {
            const bid = b.dataset.stIsoBough;
            stState.hiddenBoughs.clear();
            stState.isolatedBough = stState.isolatedBough === bid ? null : bid;
            stState.cam = null;
            mount(hostEl, cfg);
          };
        });
      }
    }

    updateInspector();

    let themeObs = null;
    if (!isTrailMode && typeof global.MutationObserver === "function" && global.document && global.document.documentElement) {
      themeObs = new global.MutationObserver(() => {
        if (!destroyed && vp && typeof vp.requestRender === "function") {
          vp.requestRender();
        }
      });
      themeObs.observe(global.document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme-tone", "data-theme-mode", "data-theme-class"]
      });
    }

    const cleanup = () => {
      destroyed = true;
      if (themeObs) {
        try { themeObs.disconnect(); } catch (_) {}
        themeObs = null;
      }
      if (vp && typeof vp.destroy === "function") vp.destroy();
    };
    activeCleanupByHost.set(hostEl, cleanup);

    if (typeof cfg.onBindExtraHud === "function") {
      cfg.onBindExtraHud(shellEl, { fitAll, focusOnNode, focusOnBough, viewport: vp });
    }

    return { fitAll, focusOnNode, focusOnBough, updateInspector, destroy: cleanup, viewport: vp };
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SOUL_TREE` v8.2.0)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_SOUL_TREE = {
    VERSION: "8.2.0",
    MIN_SCALE,
    MAX_SCALE,
    CLASS_THEMES,
    resolveClassTheme,
    mount,
    renderDefaultCard,
    clearSessionCameras: () => sessionStateByTree.clear()
  };
})(window);
