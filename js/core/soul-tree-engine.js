/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 4, ENTREGA 4.1: ÁRVORE DA ALMA (<canvas> 2D)
   COM ACABAMENTO TÁTIL (GUACHE + METAL MARTELADO VIA LIVRO_ALMA_MATERIALS)
   Arquivo: js/core/soul-tree-engine.js
   Exportação Global: window.LIVRO_ALMA_SOUL_TREE
   Dependências (lidas dinamicamente):
     - js/core/canvas-viewport.js (LIVRO_ALMA_CANVAS_VIEWPORT)
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — gouache & metal)
     - js/core/art-engine.js (LIVRO_ALMA_ART — opcional p/ miniaturas em nós)
   Recursos:
     - Renderização 100% em <canvas> 2D HiDPI (zoom 18% até 550% sem serrilhar)
     - 19 Temas Visuais de Classe (12 PHB 2024 + 7 Classes Extras da Campanha)
     - Raízes de Evolução orgânicas que crescem conforme o nível e patamar
     - Hit-test preciso com tolerância adaptada ao toque em telas pequenas
     - Controle de Ramos (Focar, Ocultar, Isolar), Tela Cheia e Exportação PNG
   ============================================================================ */

(function (global) {
  "use strict";

  const MIN_SCALE = 0.18;
  const MAX_SCALE = 5.5;
  const NODE_FOCUS_SCALE_MOBILE = 2.85;
  const NODE_FOCUS_SCALE_DESKTOP = 2.15;

  const sessionStateByTree = new Map();
  const activeCleanupByHost = new WeakMap();
  let stylesInjected = false;

  function getMaterials() {
    return global.LIVRO_ALMA_MATERIALS || null;
  }

  /* --------------------------------------------------------------------------
     1. PALETA DOS 19 TEMAS DE CLASSE (12 PHB 2024 + 7 CAMPANHA + PADRÃO)
     -------------------------------------------------------------------------- */
  const CLASS_THEMES = {
    default: {
      id: "default", name: "Livro da Alma", emblem: "📖",
      bgTop: "#090d18", bgMid: "#121a2b", bgBot: "#1c140e",
      ambientGlow: "rgba(212, 164, 67, 0.22)", accent: "#eab308", accentGlow: "#fde047",
      trunkColor: "#c89b44", rootColor: "#8c6239", rootHighlight: "#facc15",
      particleColor: "#fde68a", pattern: "stars"
    },
    barbaro: {
      id: "barbaro", name: "Bárbaro", emblem: "🪓",
      bgTop: "#140908", bgMid: "#26100d", bgBot: "#1c0e0a",
      ambientGlow: "rgba(220, 38, 38, 0.28)", accent: "#ef4444", accentGlow: "#fca5a5",
      trunkColor: "#b91c1c", rootColor: "#7f1d1d", rootHighlight: "#fb923c",
      particleColor: "#fb923c", pattern: "embers"
    },
    bardo: {
      id: "bardo", name: "Bardo", emblem: "🎻",
      bgTop: "#160a1c", bgMid: "#281233", bgBot: "#1c131d",
      ambientGlow: "rgba(236, 72, 153, 0.25)", accent: "#ec4899", accentGlow: "#fbcfe8",
      trunkColor: "#d946ef", rootColor: "#701a75", rootHighlight: "#f9a8d4",
      particleColor: "#fde047", pattern: "notes"
    },
    bruxo: {
      id: "bruxo", name: "Bruxo", emblem: "👁️",
      bgTop: "#0b0614", bgMid: "#190c2b", bgBot: "#12091c",
      ambientGlow: "rgba(147, 51, 234, 0.30)", accent: "#a855f7", accentGlow: "#e9d5ff",
      trunkColor: "#7e22ce", rootColor: "#4c1d95", rootHighlight: "#c084fc",
      particleColor: "#d8b4fe", pattern: "runes"
    },
    clerigo: {
      id: "clerigo", name: "Clérigo", emblem: "☀️",
      bgTop: "#0e121f", bgMid: "#1c2236", bgBot: "#241d11",
      ambientGlow: "rgba(251, 191, 36, 0.28)", accent: "#f59e0b", accentGlow: "#fef3c7",
      trunkColor: "#d97706", rootColor: "#92400e", rootHighlight: "#fde68a",
      particleColor: "#fef08a", pattern: "holy"
    },
    druida: {
      id: "druida", name: "Druida", emblem: "🌿",
      bgTop: "#07130d", bgMid: "#0e261a", bgBot: "#1a170e",
      ambientGlow: "rgba(34, 197, 94, 0.26)", accent: "#22c55e", accentGlow: "#bbf7d0",
      trunkColor: "#15803d", rootColor: "#5c4028", rootHighlight: "#4ade80",
      particleColor: "#86efac", pattern: "leaves"
    },
    feiticeiro: {
      id: "feiticeiro", name: "Feiticeiro", emblem: "🔥",
      bgTop: "#170910", bgMid: "#2c111b", bgBot: "#1e100d",
      ambientGlow: "rgba(249, 115, 22, 0.28)", accent: "#f97316", accentGlow: "#fed7aa",
      trunkColor: "#ea580c", rootColor: "#7c2d12", rootHighlight: "#fb7185",
      particleColor: "#fdba74", pattern: "sparks"
    },
    guerreiro: {
      id: "guerreiro", name: "Guerreiro", emblem: "⚔️",
      bgTop: "#0c111a", bgMid: "#192231", bgBot: "#1c1612",
      ambientGlow: "rgba(180, 83, 9, 0.24)", accent: "#d97706", accentGlow: "#fde68a",
      trunkColor: "#94a3b8", rootColor: "#64748b", rootHighlight: "#f59e0b",
      particleColor: "#cbd5e1", pattern: "sparks"
    },
    ladino: {
      id: "ladino", name: "Ladino", emblem: "🗡️",
      bgTop: "#080b10", bgMid: "#131922", bgBot: "#111317",
      ambientGlow: "rgba(100, 116, 139, 0.26)", accent: "#94a3b8", accentGlow: "#e2e8f0",
      trunkColor: "#475569", rootColor: "#334155", rootHighlight: "#38bdf8",
      particleColor: "#94a3b8", pattern: "smoke"
    },
    mago: {
      id: "mago", name: "Mago", emblem: "🔮",
      bgTop: "#070c1a", bgMid: "#0f1c38", bgBot: "#121629",
      ambientGlow: "rgba(56, 189, 248, 0.26)", accent: "#38bdf8", accentGlow: "#bae6fd",
      trunkColor: "#2563eb", rootColor: "#1e3a8a", rootHighlight: "#7dd3fc",
      particleColor: "#93c5fd", pattern: "runes"
    },
    monge: {
      id: "monge", name: "Monge", emblem: "🌀",
      bgTop: "#081417", bgMid: "#10282e", bgBot: "#181d18",
      ambientGlow: "rgba(20, 184, 166, 0.26)", accent: "#14b8a6", accentGlow: "#99f6e4",
      trunkColor: "#0d9488", rootColor: "#115e59", rootHighlight: "#5eead4",
      particleColor: "#ccfbf1", pattern: "mist"
    },
    paladino: {
      id: "paladino", name: "Paladino", emblem: "🛡️",
      bgTop: "#11121e", bgMid: "#1f2035", bgBot: "#261e10",
      ambientGlow: "rgba(250, 204, 21, 0.30)", accent: "#facc15", accentGlow: "#fef9c3",
      trunkColor: "#eab308", rootColor: "#854d0e", rootHighlight: "#fef08a",
      particleColor: "#fef08a", pattern: "holy"
    },
    patrulheiro: {
      id: "patrulheiro", name: "Patrulheiro", emblem: "🏹",
      bgTop: "#09130c", bgMid: "#142619", bgBot: "#1c1710",
      ambientGlow: "rgba(101, 163, 13, 0.24)", accent: "#84cc16", accentGlow: "#d9f99d",
      trunkColor: "#4d7c0f", rootColor: "#574028", rootHighlight: "#a3e635",
      particleColor: "#bef264", pattern: "leaves"
    },
    artifice: {
      id: "artifice", name: "Artífice", emblem: "⚙️",
      bgTop: "#0c1118", bgMid: "#1a222e", bgBot: "#211810",
      ambientGlow: "rgba(245, 158, 11, 0.26)", accent: "#38bdf8", accentGlow: "#bae6fd",
      trunkColor: "#d97706", rootColor: "#78350f", rootHighlight: "#38bdf8",
      particleColor: "#fcd34d", pattern: "gears"
    },
    martir: {
      id: "martir", name: "Mártir", emblem: "🩸",
      bgTop: "#14070a", bgMid: "#270d14", bgBot: "#1a0a0e",
      ambientGlow: "rgba(225, 29, 72, 0.30)", accent: "#f43f5e", accentGlow: "#fecdd3",
      trunkColor: "#be123c", rootColor: "#881337", rootHighlight: "#fda4af",
      particleColor: "#fb7185", pattern: "blood"
    },
    xama: {
      id: "xama", name: "Xamã", emblem: "🍃",
      bgTop: "#091214", bgMid: "#132629", bgBot: "#1a1710",
      ambientGlow: "rgba(16, 185, 129, 0.28)", accent: "#10b981", accentGlow: "#a7f3d0",
      trunkColor: "#059669", rootColor: "#5c4028", rootHighlight: "#34d399",
      particleColor: "#6ee7b7", pattern: "mist"
    },
    shinobi: {
      id: "shinobi", name: "Shinobi", emblem: "🌙",
      bgTop: "#080814", bgMid: "#13132b", bgBot: "#110d1b",
      ambientGlow: "rgba(99, 102, 241, 0.28)", accent: "#818cf8", accentGlow: "#e0e7ff",
      trunkColor: "#4f46e5", rootColor: "#312e81", rootHighlight: "#a5b4fc",
      particleColor: "#c7d2fe", pattern: "petals"
    },
    curandeiro: {
      id: "curandeiro", name: "Curandeiro", emblem: "💚",
      bgTop: "#081411", bgMid: "#112922", bgBot: "#1b1a12",
      ambientGlow: "rgba(52, 211, 153, 0.28)", accent: "#34d399", accentGlow: "#d1fae5",
      trunkColor: "#10b981", rootColor: "#065f46", rootHighlight: "#a7f3d0",
      particleColor: "#a7f3d0", pattern: "bubbles"
    },
    cozinheiro: {
      id: "cozinheiro", name: "Cozinheiro", emblem: "🍲",
      bgTop: "#140d08", bgMid: "#26180f", bgBot: "#1e140c",
      ambientGlow: "rgba(234, 88, 12, 0.26)", accent: "#fb923c", accentGlow: "#ffedd5",
      trunkColor: "#c2410c", rootColor: "#7c2d12", rootHighlight: "#fdba74",
      particleColor: "#fed7aa", pattern: "embers"
    },
    lutador: {
      id: "lutador", name: "Lutador", emblem: "🥊",
      bgTop: "#130b0a", bgMid: "#241513", bgBot: "#1c120e",
      ambientGlow: "rgba(245, 158, 11, 0.26)", accent: "#f59e0b", accentGlow: "#fef3c7",
      trunkColor: "#b45309", rootColor: "#78350f", rootHighlight: "#fbbf24",
      particleColor: "#fde68a", pattern: "sparks"
    }
  };

  /* --------------------------------------------------------------------------
     2. UTILITÁRIOS, RESOLUÇÃO DE TEMA & ESTILOS DA CASCA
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

  function isNarrowScreen() {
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
    const total = Math.max(24, count || 68);
    for (let i = 0; i < total; i++) {
      list.push({
        rx: rng(),
        ry: rng(),
        size: 1.0 + rng() * 2.6,
        alpha: 0.16 + rng() * 0.52,
        rot: rng() * Math.PI * 2
      });
    }
    return list;
  }

  function injectStylesOnce() {
    if (stylesInjected || !global.document || !global.document.head) return;
    if (global.document.getElementById("soul-tree-canvas-styles")) {
      stylesInjected = true;
      return;
    }
    stylesInjected = true;

    const style = global.document.createElement("style");
    style.id = "soul-tree-canvas-styles";
    style.textContent = `
      .st-shell {
        position: relative;
        display: flex;
        flex-direction: column;
        border: 1.5px solid var(--border-strong, #8c6d46);
        border-radius: 12px;
        overflow: hidden;
        background: #0d1320;
        color: #f1f5f9;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.3);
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
        gap: 0.4rem;
        padding: 0.48rem 0.68rem;
        background: linear-gradient(180deg, #161f33 0%, #0f172a 100%);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      .st-hud-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.32rem;
      }
      .st-hud-btn {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(30, 41, 59, 0.88);
        color: #e2e8f0;
        border-radius: 7px;
        padding: 0.28rem 0.54rem;
        font-size: 0.74rem;
        font-weight: 700;
        cursor: pointer;
        min-height: 30px;
        line-height: 1.15;
        transition: background 0.15s, border-color 0.15s, transform 0.1s;
      }
      .st-hud-btn:hover {
        background: rgba(51, 65, 85, 0.96);
        border-color: rgba(250, 204, 21, 0.58);
      }
      .st-hud-btn.active {
        background: linear-gradient(180deg, #ca8a04, #a16207);
        border-color: #fde047;
        color: #fffbeb;
      }
      .st-theme-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.2rem 0.52rem;
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 800;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(15, 23, 42, 0.8);
      }
      .st-bough-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.3rem;
        padding: 0.38rem 0.68rem;
        background: rgba(15, 23, 42, 0.88);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .st-bough-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.18rem;
        border-radius: 999px;
        padding: 0.12rem 0.2rem 0.12rem 0.44rem;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(30, 41, 59, 0.8);
        font-size: 0.72rem;
        color: #e2e8f0;
      }
      .st-bough-chip.dimmed {
        opacity: 0.45;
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
        color: #e2e8f0;
        border-radius: 999px;
        width: 24px;
        height: 24px;
        font-size: 0.71rem;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .st-bough-mini-btn.active {
        background: #eab308;
        color: #1c1304;
      }
      .st-canvas-host {
        position: relative;
        width: 100%;
        flex: 1 1 auto;
        min-height: 440px;
      }
      .st-fog-banner {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 10;
        padding: 0.3rem 0.72rem;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.36);
        color: #cbd5e1;
        font-size: 0.73rem;
        font-weight: 700;
        pointer-events: none;
        max-width: calc(100% - 24px);
        text-align: center;
      }
      .st-legend-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem;
        padding: 0.35rem 0.68rem;
        background: rgba(15, 23, 42, 0.94);
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 0.72rem;
        color: #cbd5e1;
      }
      .st-leg-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.55rem;
        align-items: center;
      }
      .st-leg-item {
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
      }
      .st-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        display: inline-block;
      }
      .st-inspector-wrap {
        padding: 0.65rem;
        background: var(--parchment-bg, #f4ead5);
        color: var(--ink, #24180e);
        border-top: 1.5px solid var(--border-strong, #8c6d46);
      }
      .st-shell.st-fullscreen .st-inspector-wrap {
        max-height: 36dvh;
        overflow-y: auto;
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
     3. PRIMITIVAS DE DESENHO CANVAS 2D (FUNDO TEMÁTICO, RAÍZES & ARESTAS)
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

  function drawThemedBackdrop(ctx, vpApi, theme, particles, boughs, isBoughVisible) {
    const W = vpApi.width;
    const H = vpApi.height;

    vpApi.resetScreenTransform(ctx);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, theme.bgTop);
    bg.addColorStop(0.58, theme.bgMid);
    bg.addColorStop(1, theme.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Textura sutil de guache/papel noturno v8.1 sobre o céu da Árvore da Alma
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      matApi.applySurface(ctx, "gouache", {
        x: 0,
        y: 0,
        w: W,
        h: H,
        blend: "soft-light",
        alpha: 0.16,
        scale: 0.85,
        offsetX: (vpApi.cam.x * 0.05) % 512,
        offsetY: (vpApi.cam.y * 0.05) % 512
      });
    }

    const amb = ctx.createRadialGradient(W * 0.5, H * 0.78, W * 0.04, W * 0.5, H * 0.62, Math.max(W, H) * 0.72);
    amb.addColorStop(0, theme.ambientGlow);
    amb.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = amb;
    ctx.fillRect(0, 0, W, H);

    const parX = (vpApi.cam.x * 0.08) % W;
    const parY = (vpApi.cam.y * 0.08) % H;
    ctx.save();
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      let px = (pt.rx * W + parX) % W;
      let py = (pt.ry * H + parY) % H;
      if (px < 0) px += W;
      if (py < 0) py += H;

      ctx.globalAlpha = pt.alpha;
      ctx.fillStyle = theme.particleColor;
      ctx.strokeStyle = theme.particleColor;

      if (theme.pattern === "runes" || theme.pattern === "holy") {
        ctx.beginPath();
        ctx.moveTo(px, py - pt.size * 1.4);
        ctx.lineTo(px + pt.size * 0.9, py);
        ctx.lineTo(px, py + pt.size * 1.4);
        ctx.lineTo(px - pt.size * 0.9, py);
        ctx.closePath();
        ctx.fill();
      } else if (theme.pattern === "leaves" || theme.pattern === "petals") {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(pt.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size * 1.4, pt.size * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (theme.pattern === "gears") {
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, pt.size * 1.25, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    vpApi.applyWorldTransform(ctx);

    boughs.forEach((b) => {
      if (!isBoughVisible(b.id) || !b.labelPos) return;
      ctx.save();
      const g = ctx.createRadialGradient(b.labelPos.x, b.labelPos.y - 280, 20, b.labelPos.x, b.labelPos.y - 280, 420);
      g.addColorStop(0, b.color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.06;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.labelPos.x, b.labelPos.y - 280, 420, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawEvolutionRoots(ctx, rootNode, worldH, theme, heroLevel) {
    if (!rootNode) return;
    const rx = rootNode.x;
    const ry = rootNode.y;
    const lvl = clamp(Number(heroLevel) || 1, 1, 20);
    const tier = lvl >= 17 ? 4 : (lvl >= 11 ? 3 : (lvl >= 5 ? 2 : 1));
    const depth = 115 + lvl * 5.2;

    ctx.save();

    const soilGrad = ctx.createLinearGradient(rx - 950, ry + 26, rx + 950, ry + 26);
    soilGrad.addColorStop(0, "rgba(0,0,0,0)");
    soilGrad.addColorStop(0.22, "rgba(212, 164, 67, 0.20)");
    soilGrad.addColorStop(0.5, theme.accent);
    soilGrad.addColorStop(0.78, "rgba(212, 164, 67, 0.20)");
    soilGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = soilGrad;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx - 950, ry + 26);
    ctx.quadraticCurveTo(rx, ry + 42, rx + 950, ry + 26);
    ctx.stroke();

    ctx.globalAlpha = 0.2 + tier * 0.06;
    ctx.strokeStyle = theme.rootHighlight;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(rx, ry, 54 + tier * 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(rx, ry, 74 + tier * 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const mainRoots = [
      { dx: -440, dy: depth * 0.82, c1x: -110, c1y: 45, c2x: -290, c2y: 25, w: 6.5 },
      { dx: -265, dy: depth * 1.05, c1x: -60,  c1y: 62, c2x: -180, c2y: 85, w: 7.5 },
      { dx: -115, dy: depth * 1.18, c1x: -25,  c1y: 78, c2x: -85,  c2y: 120, w: 8.2 },
      { dx: 0,    dy: depth * 1.24, c1x: -14,  c1y: 64, c2x: 16,   c2y: 118, w: 9.0 },
      { dx: 115,  dy: depth * 1.18, c1x: 25,   c1y: 78, c2x: 85,   c2y: 120, w: 8.2 },
      { dx: 265,  dy: depth * 1.05, c1x: 60,   c1y: 62, c2x: 180,  c2y: 85, w: 7.5 },
      { dx: 440,  dy: depth * 0.82, c1x: 110,  c1y: 45, c2x: 290,  c2y: 25, w: 6.5 }
    ];

    mainRoots.forEach((rt, idx) => {
      const ex = rx + rt.dx;
      const ey = Math.min(worldH - 18, ry + rt.dy);
      const cx1 = rx + rt.c1x;
      const cy1 = ry + rt.c1y;
      const cx2 = rx + rt.c2x;
      const cy2 = ry + rt.c2y;

      ctx.globalAlpha = 0.82;
      ctx.strokeStyle = theme.rootColor;
      ctx.lineWidth = rt.w;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rx, ry + 14);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);
      ctx.stroke();

      ctx.globalAlpha = 0.28 + (tier * 0.14);
      ctx.strokeStyle = theme.rootHighlight;
      ctx.lineWidth = Math.max(1.4, rt.w * 0.3);
      ctx.beginPath();
      ctx.moveTo(rx, ry + 14);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);
      ctx.stroke();

      if (tier >= 2) {
        const midX = (rx + ex) * 0.52;
        const midY = (ry + ey) * 0.56;
        const dir = idx < 3 ? -1 : (idx > 3 ? 1 : (tier % 2 ? 1 : -1));
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = theme.rootColor;
        ctx.lineWidth = Math.max(2, rt.w * 0.45);
        ctx.beginPath();
        ctx.moveTo(midX, midY);
        ctx.quadraticCurveTo(midX + dir * 42, midY + 26, midX + dir * 78, Math.min(worldH - 12, midY + 52));
        ctx.stroke();
      }

      if (tier >= 3 && idx >= 1 && idx <= 5) {
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = theme.rootHighlight;
        ctx.beginPath();
        ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.restore();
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
      return { x1, y1, cx1: x1, cy1: y1 + dy * 0.45, cx2: x2, cy2: y1 + dy * 0.55, x2, y2 };
    }
    return {
      x1, y1,
      cx1: x1 + dx * 0.18,
      cy1: y1 + dy * 0.62,
      cx2: x2 - dx * 0.18,
      cy2: y2 - dy * 0.32,
      x2, y2
    };
  }

  function evalCubicBezier(b, t) {
    const mt = 1 - t;
    const x = mt * mt * mt * b.x1 + 3 * mt * mt * t * b.cx1 + 3 * mt * t * t * b.cx2 + t * t * t * b.x2;
    const y = mt * mt * mt * b.y1 + 3 * mt * mt * t * b.cy1 + 3 * mt * t * t * b.cy2 + t * t * t * b.y2;
    return { x, y };
  }

  function drawEdges(ctx, edges, nodeById, boughMap, theme, isBoughVisible, focusNodeId, pulsePhase) {
    for (let i = 0; i < edges.length; i++) {
      const edge = edges[i];
      if (!isBoughVisible(edge.bough)) continue;

      const bMeta = getBoughColors(boughMap, edge.bough, theme);
      const isLost = edge.state === "lost";
      const isFuture = edge.state === "future";
      const isPending = edge.state === "pending";
      const isRootBranch = edge.fromId === "soul_root";
      const isFocusLinked = Boolean(focusNodeId && (edge.fromId === focusNodeId || edge.toId === focusNodeId));

      const strokeCol = isLost
        ? "#64748b"
        : (isFuture ? "#334155" : (isPending ? "#f59e0b" : bMeta.color));
      const baseW = isRootBranch ? 6.0 : (isLost || isFuture ? 2.2 : 3.5);
      const lineW = isFocusLinked ? baseW + 1.6 : baseW;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      let pathObj = null;
      let bez = null;
      if (edge.d && typeof global.Path2D === "function") {
        pathObj = new global.Path2D(edge.d);
      } else {
        bez = computeBezierCoords(edge, nodeById);
        if (!bez) {
          ctx.restore();
          continue;
        }
      }

      const strokePath = () => {
        if (pathObj) {
          ctx.stroke(pathObj);
        } else {
          ctx.beginPath();
          ctx.moveTo(bez.x1, bez.y1);
          ctx.bezierCurveTo(bez.cx1, bez.cy1, bez.cx2, bez.cy2, bez.x2, bez.y2);
          ctx.stroke();
        }
      };

      if (!isLost && !isFuture) {
        ctx.strokeStyle = isPending ? "#fbbf24" : (bMeta.glow || bMeta.color);
        ctx.lineWidth = lineW + 6.5;
        ctx.globalAlpha = isFocusLinked ? 0.38 : 0.16;
        strokePath();
      }

      ctx.strokeStyle = isFocusLinked && !isLost ? "#fef08a" : strokeCol;
      ctx.lineWidth = lineW;
      ctx.globalAlpha = isLost ? 0.44 : (isFuture ? 0.52 : 0.92);
      if (isLost) ctx.setLineDash([7, 6]);
      else if (isFuture) ctx.setLineDash([4, 6]);
      strokePath();
      ctx.setLineDash([]);

      if ((isRootBranch || isFocusLinked) && !isLost && !isFuture) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = Math.max(1.1, lineW * 0.28);
        ctx.globalAlpha = isFocusLinked ? 0.65 : 0.35;
        strokePath();
      }

      if (isPending && bez) {
        const pt = evalCubicBezier(bez, 0.5 + Math.sin(pulsePhase) * 0.18);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /* --------------------------------------------------------------------------
     4. DESENHO DE TÍTULOS DE RAMOS & MEDALHÕES METÁLICOS HiDPI (<canvas> 2D)
     -------------------------------------------------------------------------- */
  const thumbImageCache = new Map();

  function getCachedThumbImage(itemObj, onLoadCallback) {
    const art = global.LIVRO_ALMA_ART;
    if (!art || typeof art.getItemDataUrl !== "function" || !itemObj) return null;
    const url = art.getItemDataUrl(itemObj, { darkBg: true });
    if (!url) return null;

    const existing = thumbImageCache.get(url);
    if (existing) {
      return existing.loaded ? existing.img : null;
    }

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

  function getNodeVisualPalette(node, boughMeta, theme) {
    const st = node.status || "reached";
    if (st === "lost") {
      return {
        fillTop: "#273345",
        fillBot: "#151c28",
        stroke: "#64748b",
        innerStroke: "rgba(148, 163, 184, 0.28)",
        iconColor: "#94a3b8",
        dash: [4, 3],
        opacity: 0.62,
        glow: false,
        pulse: false
      };
    }
    if (st === "future") {
      return {
        fillTop: "#1a2335",
        fillBot: "#0d1320",
        stroke: "#475569",
        innerStroke: "rgba(148, 163, 184, 0.22)",
        iconColor: "#94a3b8",
        dash: [3, 3],
        opacity: 0.74,
        glow: false,
        pulse: false
      };
    }
    if (st === "pending") {
      return {
        fillTop: "#78350f",
        fillBot: "#3b1704",
        stroke: "#f59e0b",
        innerStroke: "#fde68a",
        iconColor: "#fef3c7",
        dash: [],
        opacity: 1,
        glow: true,
        pulse: true
      };
    }
    if (st === "draft") {
      return {
        fillTop: "#1e4d7b",
        fillBot: "#0f2942",
        stroke: "#38bdf8",
        innerStroke: "#bae6fd",
        iconColor: "#e0f2fe",
        dash: [5, 2.5],
        opacity: 1,
        glow: true,
        pulse: false
      };
    }
    if (st === "current") {
      return {
        fillTop: "#facc15",
        fillBot: "#a16207",
        stroke: "#fef08a",
        innerStroke: "#ffffff",
        iconColor: "#1c1304",
        dash: [],
        opacity: 1,
        glow: true,
        pulse: true
      };
    }
    if (node.bough === "root") {
      return {
        fillTop: (theme && theme.trunkColor) || "#b45309",
        fillBot: (theme && theme.bgBot) || "#1c140e",
        stroke: (theme && theme.accentGlow) || "#fde047",
        innerStroke: (theme && theme.accent) || "#eab308",
        iconColor: "#fffbeb",
        dash: [],
        opacity: 1,
        glow: true,
        pulse: false
      };
    }
    return {
      fillTop: node.customFill || boughMeta.dark || "#1f2937",
      fillBot: "#0b101b",
      stroke: boughMeta.color || "#eab308",
      innerStroke: boughMeta.glow || "rgba(255,255,255,0.45)",
      iconColor: "#f8fafc",
      dash: [],
      opacity: 1,
      glow: true,
      pulse: false
    };
  }

  function drawBoughLabels(ctx, boughs, isBoughVisible, scale) {
    ctx.save();
    ctx.font = "800 13px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < boughs.length; i++) {
      const b = boughs[i];
      if (!isBoughVisible(b.id) || !b.labelPos) continue;
      const text = `${b.icon || ""} ${b.label || ""}`.trim();
      const metrics = ctx.measureText(text);
      const pillW = Math.max(122, metrics.width + 28);
      const pillH = 28;
      const x = b.labelPos.x;
      const y = b.labelPos.y;

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 8;
      roundRectPath(ctx, x - pillW / 2, y - pillH / 2, pillW, pillH, 14);
      ctx.fillStyle = "rgba(9, 13, 24, 0.92)";
      ctx.fill();
      ctx.restore();

      roundRectPath(ctx, x - pillW / 2, y - pillH / 2, pillW, pillH, 14);
      ctx.strokeStyle = b.color || "#eab308";
      ctx.lineWidth = scale < 0.4 ? 2.4 : 1.7;
      ctx.stroke();

      ctx.fillStyle = b.glow || "#f8fafc";
      ctx.fillText(text, x, y + 0.5);
    }

    ctx.restore();
  }

  function drawNodes(ctx, nodes, boughMap, theme, isBoughVisible, selectedId, hoveredId, pulsePhase, scale, onAsyncThumb) {
    const showAllLabels = scale >= 0.44;
    const matApi = getMaterials();
    const metalPat = (matApi && typeof matApi.getPattern === "function")
      ? matApi.getPattern(ctx, "metal", 0.25, 0, 0)
      : null;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (!node.alwaysVisible && !isBoughVisible(node.bough)) continue;

      const bMeta = getBoughColors(boughMap, node.bough, theme);
      const pal = getNodeVisualPalette(node, bMeta, theme);
      const r = Number(node.r) || 18;
      const isSelected = selectedId === node.id;
      const isHovered = hoveredId === node.id;

      ctx.save();
      ctx.translate(node.x, node.y);
      ctx.globalAlpha = pal.opacity;

      if (isSelected) {
        ctx.save();
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 3.2;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -(pulsePhase * 6);
        ctx.shadowColor = "#facc15";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(0, 0, r + 9.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (isHovered) {
        ctx.save();
        ctx.strokeStyle = "rgba(254, 240, 138, 0.72)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, r + 6.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (pal.pulse) {
        const wave = 0.5 + 0.5 * Math.sin(pulsePhase * 2.2);
        ctx.save();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = 0.25 + wave * 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, r + 4 + wave * 4.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (pal.glow) {
        ctx.save();
        const glowGrad = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r + 12);
        glowGrad.addColorStop(0, pal.stroke);
        glowGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = isSelected ? 0.42 : 0.22;
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(0, 0, r + 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.15, 0, 0, r);
      grad.addColorStop(0, pal.fillTop);
      grad.addColorStop(1, pal.fillBot);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Relevo metálico sutil dentro do medalhão (v8.1)
      if (metalPat && node.status !== "lost" && node.status !== "future") {
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.globalCompositeOperation = "soft-light";
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = metalPat;
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.restore();
      }

      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = node.bough === "root" ? 4.0 : (isSelected || isHovered ? 3.4 : 2.6);
      if (pal.dash.length) ctx.setLineDash(pal.dash);
      ctx.stroke();
      ctx.setLineDash([]);

      if (r >= 17) {
        ctx.beginPath();
        ctx.arc(0, 0, r - 3.2, 0, Math.PI * 2);
        ctx.strokeStyle = pal.innerStroke;
        ctx.lineWidth = 0.9;
        ctx.globalAlpha = pal.opacity * 0.45;
        ctx.stroke();
        ctx.globalAlpha = pal.opacity;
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
        ctx.fillStyle = pal.iconColor;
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
        ctx.fillStyle = "#0b1120";
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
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
        ctx.fillStyle = isSelected ? "rgba(28, 19, 4, 0.94)" : "rgba(9, 13, 24, 0.88)";
        ctx.fill();
        ctx.strokeStyle = isSelected ? "#fde047" : (isHovered ? "rgba(254,240,138,0.55)" : "rgba(255,255,255,0.16)");
        ctx.lineWidth = isSelected ? 1.4 : 0.9;
        ctx.stroke();

        ctx.fillStyle = node.status === "lost" ? "#94a3b8" : (isSelected ? "#fef08a" : "#f8fafc");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(lbl, 0, ly + lh / 2 + 0.4);
      }

      ctx.restore();
    }
  }

  /* --------------------------------------------------------------------------
     5. HIT-TEST TÁTIL, LIMITES & INSPETOR PADRÃO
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

  function renderDefaultCard(node) {
    if (!node) {
      return `<div class="muted-note" style="text-align:center;">Toque em qualquer nó da Árvore da Alma para inspecionar.</div>`;
    }
    return `
      <div class="parchment-box st-inspector-card">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <div>
            <h3>${esc(node.icon || "✨")} ${esc(node.title || node.shortLabel || "Nó")}</h3>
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
     6. MONTAGEM PRINCIPAL DA ÁRVORE DA ALMA (<canvas> 2D HiDPI)
     -------------------------------------------------------------------------- */
  function mount(hostEl, cfg) {
    if (!hostEl || !cfg) return null;
    injectStylesOnce();

    const prevCleanup = activeCleanupByHost.get(hostEl);
    if (typeof prevCleanup === "function") {
      try { prevCleanup(); } catch (_) {}
      activeCleanupByHost.delete(hostEl);
    }

    const vpFactory = global.LIVRO_ALMA_CANVAS_VIEWPORT;
    if (!vpFactory || typeof vpFactory.create !== "function") {
      hostEl.innerHTML = `<div class="lock-notice">Motor <code>js/core/canvas-viewport.js</code> não carregado. Verifique a ordem dos scripts no <code>index.html</code>.</div>`;
      return null;
    }

    const treeId = String(cfg.treeId || "soul_tree_default");
    const theme = resolveClassTheme(cfg.classId);
    const heroLevel = Number(cfg.heroLevel) || 1;
    const worldW = Number(cfg.width) || 2400;
    const worldH = Number(cfg.height) || 1380;
    const baseHeightPx = Number(cfg.heightPx) || (isNarrowScreen() ? 520 : 620);

    const boughs = Array.isArray(cfg.boughs) ? cfg.boughs : [];
    const nodes = Array.isArray(cfg.nodes) ? cfg.nodes : [];
    const edges = Array.isArray(cfg.edges) ? cfg.edges : [];

    const boughMap = new Map();
    boughs.forEach((b) => { if (b && b.id) boughMap.set(b.id, b); });
    const nodeById = new Map();
    nodes.forEach((n) => { if (n && n.id) nodeById.set(n.id, n); });
    const rootNode = nodeById.get("soul_root") || nodes[0] || null;
    const particles = buildBackdropParticles(`${treeId}_${theme.id}`, 72);

    let stState = sessionStateByTree.get(treeId);
    if (!stState) {
      stState = {
        cam: null,
        selectedNodeId: (nodes[0] && nodes[0].id) || null,
        hiddenBoughs: new Set(),
        isolatedBough: null,
        fullscreen: false
      };
      sessionStateByTree.set(treeId, stState);
    }
    if (stState.selectedNodeId && !nodeById.has(stState.selectedNodeId)) {
      stState.selectedNodeId = (nodes[0] && nodes[0].id) || null;
    }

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
            <span class="st-theme-pill" style="border-color:${theme.accent}; color:${theme.accentGlow};" title="Tema visual ativo da classe">
              ${esc(theme.emblem)} ${esc(theme.name)}
            </span>
          </div>
          <div class="st-hud-group">
            <button type="button" class="st-hud-btn" data-st-fit="1" title="Enquadrar toda a árvore">⤢ Enquadrar</button>
            <button type="button" class="st-hud-btn" data-st-preset="1.0" title="Zoom 100%">100%</button>
            <button type="button" class="st-hud-btn" data-st-preset="2.5" title="Zoom 250% (Ideal p/ Celular)">250%</button>
            <button type="button" class="st-hud-btn" data-st-preset="4.0" title="Zoom Macro 400%">400%</button>
            <button type="button" class="st-hud-btn" data-st-png="1" title="Exportar imagem PNG da Árvore da Alma">🖼️ PNG</button>
            <button type="button" class="st-hud-btn ${stState.fullscreen ? "active" : ""}" data-st-fs="1" title="Expandir em Tela Cheia">${stState.fullscreen ? "✕ Sair Tela Cheia" : "⛶ Tela Cheia"}</button>
          </div>
        </div>

        ${cfg.subBarHtml || ""}

        ${boughs.length ? `
          <div class="st-bough-bar no-glossary">
            <span style="font-size:0.7rem; color:#94a3b8; font-weight:700;">RAMOS:</span>
            ${boughs.map((b) => {
              const hidden = stState.hiddenBoughs.has(b.id);
              const iso = stState.isolatedBough === b.id;
              const cnt = b.countText != null ? b.countText : (b.count != null ? b.count : "");
              return `
                <span class="st-bough-chip ${hidden ? "dimmed" : ""}" style="border-color:${b.color};">
                  <button type="button" class="st-bough-focus" data-st-focus-bough="${esc(b.id)}" title="Centralizar e aproximar em ${esc(b.label)}">
                    <span>${esc(b.icon || "•")}</span>
                    <span>${esc(b.shortLabel || b.label)}</span>
                    ${cnt !== "" ? `<small style="opacity:0.8;">(${esc(cnt)})</small>` : ""}
                  </button>
                  <button type="button" class="st-bough-mini-btn ${hidden ? "active" : ""}" data-st-vis-bough="${esc(b.id)}" title="${hidden ? "Mostrar ramo" : "Ocultar ramo"}">${hidden ? "🚫" : "👁️"}</button>
                  <button type="button" class="st-bough-mini-btn ${iso ? "active" : ""}" data-st-iso-bough="${esc(b.id)}" title="${iso ? "Mostrar todos os ramos" : "Isolar apenas este ramo"}">🎯</button>
                </span>`;
            }).join("")}
          </div>` : ""}

        <div class="st-canvas-host" style="${stState.fullscreen ? "" : `height:${baseHeightPx}px;`}">
          ${cfg.fogBannerText ? `<div class="st-fog-banner">${esc(cfg.fogBannerText)}</div>` : ""}
          <div class="st-vp-mount" style="width:100%; height:100%;"></div>
        </div>

        <div class="st-legend-bar no-glossary">
          <div class="st-leg-list">
            <span class="st-leg-item"><span class="st-dot" style="background:#22d37a;"></span> Alcançado</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#facc15;"></span> Atual</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#f59e0b;"></span> Pendente</span>
            <span class="st-leg-item"><span class="st-dot" style="background:#475569;"></span> Futuro</span>
            ${cfg.legendExtraHtml || ""}
          </div>
          <span style="opacity:0.78;">Pinça / Roda p/ Zoom (18%–550%) • Arraste c/ inércia • Duplo toque p/ aproximar</span>
        </div>

        <div class="st-inspector-wrap">
          <div class="st-inspector-tools no-glossary">
            <span class="mini-label">Detalhes do Nó Selecionado</span>
            <div class="inline-controls">
              <button type="button" class="btn btn-gold btn-sm" id="btn-st-zoom-selected">🎯 Aproximar Nó (285%)</button>
            </div>
          </div>
          <div id="st-inspector-body"></div>
        </div>
      </div>
    `;

    const shellEl = hostEl.querySelector(".st-shell");
    const canvasHost = hostEl.querySelector(".st-canvas-host");
    const vpMount = hostEl.querySelector(".st-vp-mount");
    const inspBody = hostEl.querySelector("#st-inspector-body");

    let hoveredNodeId = null;
    let pulsePhase = 0;
    let pulseTimer = null;
    let destroyed = false;

    const visibleBounds = computeBoundsForNodes(
      nodes,
      (n) => n.alwaysVisible || isBoughVisible(n.bough),
      worldW,
      worldH
    );

    const vp = vpFactory.create(vpMount, {
      minScale: MIN_SCALE,
      maxScale: MAX_SCALE,
      heightPx: stState.fullscreen ? null : baseHeightPx,
      initialCam: stState.cam || null,
      worldBounds: visibleBounds,
      autoFit: !stState.cam,
      showDock: true,
      inertia: true,
      onCameraChange: (nextCam) => {
        stState.cam = nextCam;
      },
      onRender: (ctx, vpApi) => {
        drawThemedBackdrop(ctx, vpApi, theme, particles, boughs, isBoughVisible);
        drawEvolutionRoots(ctx, rootNode, worldH, theme, heroLevel);
        drawEdges(ctx, edges, nodeById, boughMap, theme, isBoughVisible, stState.selectedNodeId, pulsePhase);
        drawBoughLabels(ctx, boughs, isBoughVisible, vpApi.cam.scale);
        drawNodes(
          ctx,
          nodes,
          boughMap,
          theme,
          isBoughVisible,
          stState.selectedNodeId,
          vpApi.isExport ? null : hoveredNodeId,
          pulsePhase,
          vpApi.cam.scale,
          () => { if (!destroyed) vp.requestRender(); }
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
        if (isNarrowScreen() && vp.cam.scale < 1.2) {
          focusOnNode(hit, 2.35);
        }
      },
      onDoubleTap: ({ wx, wy, sx, sy }) => {
        const hit = hitTestNode(nodes, isBoughVisible, wx, wy, vp.cam.scale);
        if (hit) {
          stState.selectedNodeId = hit.id;
          updateInspector();
          const nextSc = vp.cam.scale >= 3.2 ? 1.35 : 3.4;
          focusOnNode(hit, nextSc);
        } else {
          if (vp.cam.scale >= 3.2) fitAll(true);
          else vp.zoomAt(sx, sy, vp.cam.scale * 1.9, true);
        }
      }
    });

    // Redesenha assim que as texturas reais de assets/textures/ terminarem de carregar
    const matApi = getMaterials();
    if (matApi && typeof matApi.onReady === "function") {
      matApi.onReady(() => {
        if (!destroyed && vp && typeof vp.requestRender === "function") {
          vp.requestRender();
        }
      });
    }

    function fitAll(animate) {
      const b = computeBoundsForNodes(nodes, (n) => n.alwaysVisible || isBoughVisible(n.bough), worldW, worldH);
      vp.fitBounds(b, { animate: animate !== false, maxScale: 1.75 });
    }

    function focusOnNode(node, desiredScale) {
      if (!node) return;
      const sc = clamp(
        desiredScale || (isNarrowScreen() ? NODE_FOCUS_SCALE_MOBILE : NODE_FOCUS_SCALE_DESKTOP),
        MIN_SCALE,
        MAX_SCALE
      );
      vp.focusPoint(node.x, node.y, sc, true);
    }

    function focusOnBough(boughId) {
      const b = computeBoundsForNodes(nodes, (n) => n.bough === boughId, worldW, worldH);
      vp.fitBounds(b, { animate: true, maxScale: 3.1, padX: 34, padY: 42 });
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
        btnZSel.onclick = () => { if (selNode) focusOnNode(selNode, 2.85); };
      }
    }

    const hasPulseNodes = nodes.some((n) => (n.status === "pending" || n.status === "current") && isBoughVisible(n.bough));
    if (hasPulseNodes || stState.selectedNodeId) {
      pulseTimer = global.setInterval(() => {
        if (destroyed || (global.document && global.document.hidden)) return;
        pulsePhase = (pulsePhase + 0.22) % (Math.PI * 200);
        vp.requestRender();
      }, 85);
    }

    hostEl.querySelectorAll("[data-st-fit]").forEach((b) => {
      b.onclick = () => fitAll(true);
    });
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
        canvasHost.style.height = stState.fullscreen ? "" : `${baseHeightPx}px`;
        vp.stageEl.style.height = stState.fullscreen ? "100%" : `${baseHeightPx}px`;
        btnFs.classList.toggle("active", stState.fullscreen);
        btnFs.textContent = stState.fullscreen ? "✕ Sair Tela Cheia" : "⛶ Tela Cheia";
        global.setTimeout(() => {
          vp.resize();
          fitAll(true);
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

    updateInspector();

    const cleanup = () => {
      destroyed = true;
      if (pulseTimer) {
        global.clearInterval(pulseTimer);
        pulseTimer = null;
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
     7. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_SOUL_TREE` v8.1.0 — <canvas> 2D HiDPI)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_SOUL_TREE = {
    VERSION: "8.1.0",
    MIN_SCALE,
    MAX_SCALE,
    CLASS_THEMES,
    resolveClassTheme,
    mount,
    renderDefaultCard,
    clearSessionCameras: () => sessionStateByTree.clear()
  };
})(window);
