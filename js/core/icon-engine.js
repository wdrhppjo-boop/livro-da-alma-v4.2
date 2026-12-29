/* ============================================================================
   LIVRO DA ALMA v8.2.0 — LOTE 1, ENTREGA 1.2: MOTOR DE ÍCONES AUTORAIS SVG
   (ESTILO GRAVURA / BRONZE ENVELHECIDO — SUBSTITUI EMOJIS DO SISTEMA)
   Arquivo: js/core/icon-engine.js
   Exportação Global: window.LIVRO_ALMA_ICONS
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "8.2.0";

  const TONE_COLORS = {
    current: "currentColor",
    gold:    "var(--la-gold-dark, #8c6729)",
    goldHi:  "var(--la-gold-bright, #dfc074)",
    wax:     "var(--la-wax, #85181d)",
    emerald: "var(--la-emerald, #2a5d40)",
    arcane:  "#5b3275",
    steel:   "var(--la-steel, #4a5560)",
    ink:     "var(--la-ink, #26170d)"
  };

  /* 34 Ícones SVG autorais em viewBox 24×24 (traço de gravura medieval) */
  const ICONS = {
    book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M9 7h7M9 11h5"/>`,
    scroll: `<path d="M8 3h10a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1V5a2 2 0 0 1 1-2Z"/><path d="M7 15h8M9 7h5M9 11h4"/>`,
    swords: `<path d="M5 19 19 5M15 5h4v4M5 5l14 14M9 5H5v4"/><path d="M7 15l2 2M15 17l2-2"/>`,
    sword: `<path d="M19 5 9 15M15 5h4v4M7 13l4 4M5 19l3-3"/>`,
    anvil: `<path d="M4 9h16l-2 4H8L4 9Z"/><path d="M8 13l-1 5h10l-1-5"/><path d="M5 18h14v2H5z"/><path d="M14 5l3 2-2 2"/>`,
    codex: `<path d="M3 5.5C5.5 4.2 8.5 4.2 12 6c3.5-1.8 6.5-1.8 9-0.5V19c-2.5-1.3-5.5-1.3-9 0.5-3.5-1.8-6.5-1.8-9-0.5V5.5Z"/><path d="M12 6v13.5"/>`,
    crown: `<path d="M3 17 5 7l4.5 4L12 5l2.5 6L19 7l2 10H3Z"/><path d="M4 20h16"/>`,
    coins: `<ellipse cx="10" cy="7" rx="6" ry="2.5"/><path d="M4 7v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/><path d="M4 11v4c0 1.4 2.7 2.5 6 2.5 1.3 0 2.5-.2 3.5-.5"/><ellipse cx="16" cy="15" rx="4.5" ry="2"/><path d="M11.5 15v3c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-3"/>`,
    camp: `<path d="M3 19h18"/><path d="M5 19 12 6l7 13"/><path d="M10 19l2-5 2 5"/><path d="M10.5 3.5 12 6l1.5-2.5"/>`,
    moon: `<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/>`,
    sparkle: `<path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2L12 2.5Z"/>`,
    search: `<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>`,
    qr: `<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z"/>`,
    palette: `<path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3a5 5 0 0 0 0-10h-4Z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15" cy="8" r="1" fill="currentColor"/>`,
    settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1Z"/>`,
    audioOn: `<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>`,
    audioOff: `<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>`,
    dice: `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><path d="M12 2v20M3 7l9 5 9-5"/>`,
    lock: `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>`,
    unlock: `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>`,
    heart: `<path d="M12 20.5s-7.5-4.7-9.2-9.1C1.7 8.4 3.5 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.4-1.7 4.4-9.2 9.1-9.2 9.1Z" fill="currentColor" fill-opacity="0.22"/>`,
    shield: `<path d="M12 3 4.5 6v6c0 4.8 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.7 7.5-9.5V6L12 3Z" fill="currentColor" fill-opacity="0.16"/><path d="M12 6v12"/>`,
    compass: `<circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.3,13.3 8.5,15.5 10.7,10.7" fill="currentColor" fill-opacity="0.28"/>`,
    bolt: `<polygon points="13,2 5,13 11,13 10,22 19,10 13,10" fill="currentColor" fill-opacity="0.22"/>`,
    magic: `<polygon points="12,2 17,9 12,22 7,9" fill="currentColor" fill-opacity="0.18"/><path d="M7 9h10M12 2v20"/>`,
    bag: `<path d="M6 9h12l1.5 10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2L6 9Z"/><path d="M9 9V6.5a3 3 0 0 1 6 0V9"/><path d="M9 13h6"/>`,
    tree: `<path d="M12 21v-8"/><path d="M12 13 8 9M12 11l4-4"/><circle cx="12" cy="6" r="3"/><circle cx="7" cy="9" r="2.2"/><circle cx="17" cy="9" r="2.2"/>`,
    quill: `<path d="M20 4c-6 1-11 5-13 11l-2 5 5-2c6-2 10-7 10-14Z"/><path d="M14 10 5 19"/>`,
    paw: `<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M8.5 16.5c0-2.2 1.6-4 3.5-4s3.5 1.8 3.5 4c0 1.4-1.2 2.5-3.5 2.5s-3.5-1.1-3.5-2.5Z"/>`,
    star: `<polygon points="12,2.5 14.9,8.4 21.4,9.3 16.7,13.9 17.8,20.4 12,17.3 6.2,20.4 7.3,13.9 2.6,9.3 9.1,8.4" fill="currentColor"/>`,
    menu: `<path d="M4 6h16M4 12h16M4 18h16"/>`,
    eye: `<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/>`,
    skull: `<path d="M6 12a6 6 0 1 1 12 0c0 2.1-1 3.6-2 4.5V19H8v-2.5C7 15.6 6 14.1 6 12Z"/><circle cx="9.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="11.5" r="1.2" fill="currentColor"/><path d="M10 19v2M14 19v2"/>`,
    chevronLeft: `<path d="m15 18-6-6 6-6"/>`,
    chevronRight: `<path d="m9 18 6-6-6-6"/>`
  };

  function get(name, opts) {
    const o = opts || {};
    const path = ICONS[name] || ICONS.sparkle;
    const size = Math.max(12, parseInt(o.size, 10) || 18);
    const color = TONE_COLORS[o.tone] || o.color || TONE_COLORS.current;
    const cls = o.className ? ` ${o.className}` : "";
    const strokeW = o.strokeWidth || 1.75;
    return `<svg class="la-ico-svg${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function hydrate(rootEl) {
    const scope = rootEl || global.document;
    if (!scope || typeof scope.querySelectorAll !== "function") return 0;
    let count = 0;
    scope.querySelectorAll("[data-la-icon]").forEach((el) => {
      const name = el.getAttribute("data-la-icon");
      if (!name) return;
      const size = parseInt(el.getAttribute("data-la-size"), 10) || 18;
      const tone = el.getAttribute("data-la-tone") || "current";
      el.innerHTML = get(name, { size, tone });
      count++;
    });
    return count;
  }

  global.LIVRO_ALMA_ICONS = {
    VERSION,
    NAMES: Object.keys(ICONS),
    get,
    html: get,
    hydrate
  };

  if (global.document && global.document.readyState !== "loading") {
    hydrate(global.document);
  } else if (global.document) {
    global.document.addEventListener("DOMContentLoaded", () => hydrate(global.document));
  }
})(window);
