/* ============================================================================
   LIVRO DA ALMA — MOTOR DE ÍCONES AUTORAIS SVG
   (ESTILO GRAVURA / BRONZE ENVELHECIDO — SUBSTITUI TODOS OS EMOJIS DO SISTEMA)
   Arquivo: js/core/icon-engine.js
   Exportação Global: window.LIVRO_ALMA_ICONS
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "8.10.0";

  const TONE_COLORS = {
    current: "currentColor",
    gold:    "var(--la-ico-gold, var(--la-gold-dark, #8c6729))",
    goldHi:  "var(--la-gold-bright, #dfc074)",
    wax:     "var(--la-ico-wax, var(--la-wax, #85181d))",
    emerald: "var(--la-ico-emerald, var(--la-emerald, #2a5d40))",
    arcane:  "var(--la-ico-arcane, var(--la-arcane, #5b3275))",
    steel:   "var(--la-ico-steel, var(--la-steel, #4a5560))",
    ink:     "var(--la-ico-ink, var(--la-ink, #26170d))"
  };

  /* Biblioteca completa de ícones SVG autorais em viewBox 24×24 (traço de gravura) */
  const ICONS = {
    /* Navegação, livros & interface */
    book: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M9 7h7M9 11h5"/>`,
    scroll: `<path d="M8 3h10a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1V5a2 2 0 0 1 1-2Z"/><path d="M7 15h8M9 7h5M9 11h4"/>`,
    codex: `<path d="M3 5.5C5.5 4.2 8.5 4.2 12 6c3.5-1.8 6.5-1.8 9-0.5V19c-2.5-1.3-5.5-1.3-9 0.5-3.5-1.8-6.5-1.8-9-0.5V5.5Z"/><path d="M12 6v13.5"/>`,
    quill: `<path d="M20 4c-6 1-11 5-13 11l-2 5 5-2c6-2 10-7 10-14Z"/><path d="M14 10 5 19"/>`,
    crown: `<path d="M3 17 5 7l4.5 4L12 5l2.5 6L19 7l2 10H3Z"/><path d="M4 20h16"/>`,
    search: `<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>`,
    qr: `<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z"/>`,
    palette: `<path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3a5 5 0 0 0 0-10h-4Z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15" cy="8" r="1" fill="currentColor"/>`,
    settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1Z"/>`,
    audioOn: `<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>`,
    audioOff: `<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>`,
    dice: `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><path d="M12 2v20M3 7l9 5 9-5"/>`,
    lock: `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>`,
    unlock: `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>`,
    menu: `<path d="M4 6h16M4 12h16M4 18h16"/>`,
    chevronLeft: `<path d="m15 18-6-6 6-6"/>`,
    chevronRight: `<path d="m9 18 6-6-6-6"/>`,
    chevronUp: `<path d="m18 15-6-6-6 6"/>`,
    download: `<path d="M12 3v12m0 0-4.2-4.2M12 15l4.2-4.2M4 17.5v1.2A1.8 1.8 0 0 0 5.8 20.5h12.4a1.8 1.8 0 0 0 1.8-1.8v-1.2"/>`,
    copy: `<rect x="9" y="9" width="11" height="11" rx="1.8"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>`,
    bookmark: `<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1Z"/>`,
    refresh: `<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>`,
    check: `<path d="m5 12.5 4.5 4.5L19 7.5"/>`,
    close: `<path d="m6 6 12 12M18 6 6 18"/>`,
    trash: `<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/>`,
    folder: `<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-11Z"/>`,
    poster: `<path d="M6 3h12v18l-3-1.8-3 1.8-3-1.8L6 21V3Z"/><path d="M9 8h6M9 12h6M9 15h4"/>`,
    print: `<path d="M6 9V4h12v5"/><rect x="4" y="9" width="16" height="8" rx="1.5"/><path d="M7 14h10v6H7z"/>`,
    send: `<path d="M4 12h15M13 6l6 6-6 6"/>`,
    warning: `<path d="M12 3.5 21 19.5H3L12 3.5Z" fill="currentColor" fill-opacity="0.14"/><path d="M12 9.5v4.5M12 16.8h.01"/>`,
    info: `<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>`,
    camera: `<path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="13.5" r="3.2"/>`,
    image: `<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.4"/><path d="m20.5 15.5-4.5-4.5-6 6-2.5-2.5-4 4"/>`,
    save: `<path d="M5 4h11l3 3v13H5V4Z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>`,
    calendar: `<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`,
    chart: `<path d="M4 20h16"/><path d="M7 16v-5M12 16V7M17 16v-8"/>`,
    expand: `<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,
    speech: `<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z"/>`,
    pin: `<path d="M12 21s-6-5.2-6-10.2a6 6 0 1 1 12 0C18 15.8 12 21 12 21Z"/><circle cx="12" cy="10.8" r="2.2"/>`,
    clue: `<circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.8 14.8 5.2 5.2"/><path d="M10.5 8v2.5M10.5 13h.01"/>`,
    eye: `<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/>`,
    eyeOff: `<path d="M3 12s3.5-6 9-6c2 0 3.7.7 5.2 1.7M21 12s-3.5 6-9 6c-2 0-3.7-.7-5.2-1.7"/><path d="m3 3 18 18"/>`,
    bell: `<path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5L6 16Z"/><path d="M10 19a2 2 0 0 0 4 0"/>`,
    key: `<circle cx="7.5" cy="12" r="3.5"/><path d="M11 12h10M17 12v3M20 12v2.5"/>`,
    hourglass: `<path d="M6 3h12M6 21h12M7 3v4l5 5 5-5V3M7 21v-4l5-5 5 5v4"/>`,
    scales: `<path d="M12 4v16M5 7h14M8 20h8"/><path d="M5 7 2.5 13h5L5 7ZM19 7l-2.5 6h5L19 7Z"/>`,
    wrench: `<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.8 1.8 0 0 0 2.6 2.6l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.6-2.6 2.2-2.2Z"/>`,
    gear: `<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>`,
    ban: `<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>`,

    /* Combate, armas, armaduras & dano */
    swords: `<path d="M5 19 19 5M15 5h4v4M5 5l14 14M9 5H5v4"/><path d="M7 15l2 2M15 17l2-2"/>`,
    sword: `<path d="M19 5 9 15M15 5h4v4M7 13l4 4M5 19l3-3"/>`,
    dagger: `<path d="M18.5 5.5 10 14l-1.5-1.5L17 4l1.5 1.5Z"/><path d="M8.5 12.5 11.5 15.5M6 18l3-3"/>`,
    axe: `<path d="M14 4c3 1.5 5 4.2 5 7.2 0 1.4-.5 2.5-1.3 3.3l-3.7-3.7V4Z" fill="currentColor" fill-opacity="0.16"/><path d="M14 4 5 20"/>`,
    hammer: `<path d="M14 4h6v5h-6z" fill="currentColor" fill-opacity="0.16"/><path d="M14 6.5H9.5l-1.5 2"/><path d="M15 9 6 20"/>`,
    bow: `<path d="M6 19C4.5 14 6 8 11 5"/><path d="M6 19 11 5"/><path d="M7 14 19 5M15 5h4v4"/>`,
    fist: `<path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V10M10 9.5V6.5a1.5 1.5 0 0 1 3 0V10M13 9.5V7a1.5 1.5 0 0 1 3 0v3.5M16 9.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-3.5a1.5 1.5 0 0 1 3 0"/>`,
    shield: `<path d="M12 3 4.5 6v6c0 4.8 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.7 7.5-9.5V6L12 3Z" fill="currentColor" fill-opacity="0.16"/><path d="M12 6v12"/>`,
    armor: `<path d="M7 4h10l2.5 4-3 2v10h-9V10l-3-2L7 4Z" fill="currentColor" fill-opacity="0.14"/><path d="M12 4v16"/>`,
    target: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>`,
    explosion: `<polygon points="12,2.5 14.2,8 20,5.5 16.8,10.8 21.5,14 15.8,15.2 17,21 12,17.2 7,21 8.2,15.2 2.5,14 7.2,10.8 4,5.5 9.8,8" fill="currentColor" fill-opacity="0.16"/>`,
    heart: `<path d="M12 20.5s-7.5-4.7-9.2-9.1C1.7 8.4 3.5 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.4-1.7 4.4-9.2 9.1-9.2 9.1Z" fill="currentColor" fill-opacity="0.22"/>`,
    heartBreak: `<path d="M12 20.5s-7.5-4.7-9.2-9.1C1.7 8.4 3.5 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.4-1.7 4.4-9.2 9.1-9.2 9.1Z"/><path d="m12 8-2 3.5 3 2-1.5 3.5"/>`,
    blood: `<path d="M12 3.5C12 3.5 6.5 10 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 10 12 3.5 12 3.5Z" fill="currentColor" fill-opacity="0.22"/>`,
    flame: `<path d="M12.5 2.5c1.5 3.5 5.5 5.8 5.5 10.5a6 6 0 1 1-12 0c0-2.5 1.2-4.6 2.8-6.2.3 1.7 1.4 2.5 2.2 2.7-.4-2.5.4-5 1.5-7Z" fill="currentColor" fill-opacity="0.18"/>`,
    frost: `<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="m10 5 2 2 2-2M10 19l2-2 2 2"/>`,
    bolt: `<polygon points="13,2 5,13 11,13 10,22 19,10 13,10" fill="currentColor" fill-opacity="0.22"/>`,
    water: `<path d="M12 3.5 6.8 11a6.2 6.2 0 1 0 10.4 0L12 3.5Z" fill="currentColor" fill-opacity="0.16"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.2"/>`,
    wind: `<path d="M3 9h12a2.5 2.5 0 1 0-2.5-2.5M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h8a2 2 0 1 1-2 2"/>`,
    sun: `<circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.18"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>`,
    moon: `<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/>`,
    skull: `<path d="M6 12a6 6 0 1 1 12 0c0 2.1-1 3.6-2 4.5V19H8v-2.5C7 15.6 6 14.1 6 12Z"/><circle cx="9.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="11.5" r="1.2" fill="currentColor"/><path d="M10 19v2M14 19v2"/>`,
    brain: `<path d="M12 5a3.5 3.5 0 0 0-6.2 1.8A3.5 3.5 0 0 0 5 13a3.5 3.5 0 0 0 3 5.5c1.6 0 3-.8 4-2 1 1.2 2.4 2 4 2a3.5 3.5 0 0 0 3-5.5 3.5 3.5 0 0 0-.8-6.2A3.5 3.5 0 0 0 12 5Z"/><path d="M12 5v11.5"/>`,
    magic: `<polygon points="12,2 17,9 12,22 7,9" fill="currentColor" fill-opacity="0.18"/><path d="M7 9h10M12 2v20"/>`,
    sparkle: `<path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2L12 2.5Z"/>`,
    star: `<polygon points="12,2.5 14.9,8.4 21.4,9.3 16.7,13.9 17.8,20.4 12,17.3 6.2,20.4 7.3,13.9 2.6,9.3 9.1,8.4" fill="currentColor"/>`,
    starOutline: `<polygon points="12,2.5 14.9,8.4 21.4,9.3 16.7,13.9 17.8,20.4 12,17.3 6.2,20.4 7.3,13.9 2.6,9.3 9.1,8.4"/>`,
    bone: `<path d="M17.5 6.5a2 2 0 1 0-1.4-3.4 2 2 0 0 0-3.4 1.4c0 .5.2 1 .5 1.4l-7.3 7.3a2 2 0 1 0-2.8 2.8 2 2 0 1 0 2.8 2.8c.5 0 1-.2 1.4-.5l7.3-7.3a2 2 0 0 0 2.9-4.5Z"/>`,
    chain: `<path d="M10 13a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 11a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/>`,
    curse: `<path d="M12 3c4 3.5 6 6.8 6 10a6 6 0 1 1-12 0c0-3.2 2-6.5 6-10Z" fill="currentColor" fill-opacity="0.16"/><path d="m9.5 13 5-3M9.5 10l5 3"/>`,

    /* Oficinas, alquimia, tesouros & itens */
    anvil: `<path d="M4 9h16l-2 4H8L4 9Z"/><path d="M8 13l-1 5h10l-1-5"/><path d="M5 18h14v2H5z"/><path d="M14 5l3 2-2 2"/>`,
    flask: `<path d="M9 3h6M10 3v5.5L5.2 17a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 8.5V3"/><path d="M7.5 15h9"/>`,
    leaf: `<path d="M19 5C12 5 6 9 5 18c8.5-.5 14-5 14-13Z" fill="currentColor" fill-opacity="0.16"/><path d="M5 18c3-3 6-6 10-8"/>`,
    bomb: `<circle cx="10.5" cy="14" r="6" fill="currentColor" fill-opacity="0.16"/><path d="M14.5 9.5 17 7c1-1 2.5-1 3.5 0"/><path d="M19 4v2M21 6h-2"/>`,
    cauldron: `<path d="M5 10h14a7 7 0 0 1-14 0Z" fill="currentColor" fill-opacity="0.14"/><path d="M4 10h16M8 17l-1.5 3M16 17l1.5 3M9.5 6.5c0-1.2 1-1.5 1-2.5M14 6.5c0-1.2 1-1.5 1-2.5"/>`,
    mug: `<path d="M5 6h10v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6Z"/><path d="M15 8h2.5a2.5 2.5 0 0 1 0 5H15"/><path d="M8 3.5v2M11 3v2.5"/>`,
    coins: `<ellipse cx="10" cy="7" rx="6" ry="2.5"/><path d="M4 7v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/><path d="M4 11v4c0 1.4 2.7 2.5 6 2.5 1.3 0 2.5-.2 3.5-.5"/><ellipse cx="16" cy="15" rx="4.5" ry="2"/><path d="M11.5 15v3c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-3"/>`,
    gem: `<polygon points="6,4 18,4 21,9.5 12,20 3,9.5" fill="currentColor" fill-opacity="0.16"/><path d="M3 9.5h18M9 4l-1.5 5.5L12 20l4.5-10.5L15 4"/>`,
    ring: `<circle cx="12" cy="13.5" r="5.8"/><polygon points="10,4.5 14,4.5 15.2,7.5 8.8,7.5"/>`,
    trinket: `<circle cx="12" cy="13.5" r="5.5" fill="currentColor" fill-opacity="0.14"/><path d="M9 8.5 12 3l3 5.5"/><circle cx="12" cy="13.5" r="2"/>`,
    bag: `<path d="M6 9h12l1.5 10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2L6 9Z"/><path d="M9 9V6.5a3 3 0 0 1 6 0V9"/><path d="M9 13h6"/>`,
    chest: `<rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="M3.5 11.5h17M10 11.5v3h4v-3"/>`,
    trophy: `<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="currentColor" fill-opacity="0.16"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v5M8 19h8"/>`,
    medal: `<circle cx="12" cy="14" r="5.5" fill="currentColor" fill-opacity="0.16"/><path d="M8.5 3h7l-2 6h-3l-2-6Z"/>`,
    music: `<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,
    mask: `<path d="M4 6c2.5-1 5.5-1 8 0 2.5-1 5.5-1 8 0v5c0 4.5-3.5 8-8 9.5C7.5 19 4 15.5 4 11V6Z"/><path d="M8.5 10.5h2M13.5 10.5h2M9.5 14.5c1.5 1 3.5 1 5 0"/>`,
    candle: `<rect x="9" y="10" width="6" height="10" rx="1"/><path d="M12 3.5c1.5 1.8 1.8 3.5 0 5-1.8-1.5-1.5-3.2 0-5Z"/><path d="M7 20h10"/>`,

    /* Mundo, criaturas & exploração */
    camp: `<path d="M3 19h18"/><path d="M5 19 12 6l7 13"/><path d="M10 19l2-5 2 5"/><path d="M10.5 3.5 12 6l1.5-2.5"/>`,
    compass: `<circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.3,13.3 8.5,15.5 10.7,10.7" fill="currentColor" fill-opacity="0.28"/>`,
    tree: `<path d="M12 21v-8"/><path d="M12 13 8 9M12 11l4-4"/><circle cx="12" cy="6" r="3"/><circle cx="7" cy="9" r="2.2"/><circle cx="17" cy="9" r="2.2"/>`,
    forest: `<path d="M12 3 6.5 12h11L12 3Z"/><path d="M12 9 5.5 18h13L12 9Z"/><path d="M12 18v3"/>`,
    mountain: `<path d="M3 19 9.5 7l4.5 7 2.5-3.5L21 19H3Z"/>`,
    castle: `<path d="M4 20V9h3v2h2V6h6v5h2V9h3v11H4Z"/><path d="M10 20v-4a2 2 0 0 1 4 0v4"/>`,
    anchor: `<circle cx="12" cy="5.5" r="2"/><path d="M12 7.5V20M7 11h10M5 14a7 7 0 0 0 14 0"/>`,
    map: `<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z"/><path d="M9 4v13.5M15 6.5V20"/>`,
    store: `<path d="M4 9 5.5 4h13L20 9"/><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0"/><path d="M5.5 11.5V20h13v-8.5"/><path d="M10 20v-5h4v5"/>`,
    door: `<rect x="6" y="3.5" width="12" height="17" rx="1.5"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/>`,
    trap: `<path d="M4 17c2-5 5-7 8-7s6 2 8 7"/><path d="M5 17h14M8 10l1.5 3.5M16 10l-1.5 3.5M12 10v4"/>`,
    puzzle: `<path d="M9 4h3a2 2 0 1 1 3 1.7V9h3a2 2 0 1 1 0 4h-3v4a2 2 0 0 1-2 2H9v-3a2 2 0 1 0-4 0v3H4v-5a2 2 0 1 1 0-4V5a1 1 0 0 1 1-1h4Z"/>`,
    paw: `<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M8.5 16.5c0-2.2 1.6-4 3.5-4s3.5 1.8 3.5 4c0 1.4-1.2 2.5-3.5 2.5s-3.5-1.1-3.5-2.5Z"/>`,
    dragon: `<path d="M4 17c2-4 5-6 9-6 2.5 0 4.5-1.5 6-4-1.5 0-3-.5-4-1.5 1.5-1 3.5-1 5-.5-1 4-2.5 7-6 9l2 4-4-1.5-2.5 2.5V16c-2 0-4 .5-5.5 1Z"/>`,
    feather: `<path d="M20 4c-5 0-10 3.5-13 9l-2 7 7-2c5.5-3 9-8 8-14Z"/><path d="M5 20 15 10"/>`,
    npc: `<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/><path d="M8 15.5c1.2.9 2.6 1.3 4 1.3s2.8-.4 4-1.3"/>`,
    banner: `<path d="M6 3v18M6 4h12l-2.5 4L18 12H6"/>`,
    stone: `<polygon points="6,19 4,12 9,5 16,6 20,12 18,19" fill="currentColor" fill-opacity="0.14"/>`,
    bandage: `<rect x="4" y="9" width="16" height="6" rx="2.5" transform="rotate(-35 12 12)"/><circle cx="11" cy="11" r=".7" fill="currentColor"/><circle cx="13" cy="13" r=".7" fill="currentColor"/>`,
    footsteps: `<ellipse cx="9" cy="9" rx="2.3" ry="3.5"/><circle cx="9" cy="14" r="1.2"/><ellipse cx="15" cy="14" rx="2.3" ry="3.5"/><circle cx="15" cy="19" r="1.2"/>`,
    mute: `<path d="M12 5a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V8a3 3 0 0 1 3-3Z"/><path d="m4 4 16 16"/>`,
    dot: `<circle cx="12" cy="12" r="4.5" fill="currentColor"/>`
  };

  /* Mapeamento completo de emojis legados -> ícones SVG autorais */
  const EMOJI_TO_ICON = {
    "📖": "book", "📕": "book", "📘": "book", "📙": "book", "📓": "book", "📚": "codex",
    "📜": "scroll", "📝": "quill", "🖋": "quill", "✎": "quill", "📋": "scroll", "📄": "poster",
    "⚔": "swords", "🗡": "dagger", "🔪": "dagger", "🪓": "axe", "🔨": "hammer", "⚒": "anvil", "⛏": "anvil",
    "🏹": "bow", "🔫": "target", "🪃": "bow", "🔱": "swords", "🥊": "fist", "🤼": "fist",
    "🛡": "shield", "🧥": "armor", "👘": "armor", "🥋": "armor", "🦾": "armor", "🦿": "footsteps", "🦵": "footsteps", "🥾": "footsteps",
    "👑": "crown", "🏆": "trophy", "🏅": "medal", "🎖": "medal",
    "💰": "coins", "🪙": "coins", "💎": "gem", "💍": "ring", "🎁": "chest", "📦": "chest",
    "🎒": "bag", "💼": "bag", "👝": "bag", "🛍": "bag", "🧰": "chest",
    "🔍": "search", "🔎": "search", "🔭": "eye", "👁": "eye", "🙈": "eyeOff", "🙉": "audioOff",
    "🎲": "dice", "🎮": "dice", "🧩": "puzzle", "🪤": "trap",
    "🔒": "lock", "🔐": "lock", "🔓": "unlock", "🗝": "key", "⛓": "chain", "🪢": "chain",
    "❤": "heart", "💘": "heart", "💔": "heartBreak", "🫀": "heart", "🩸": "blood", "🩺": "bandage", "🦴": "bone",
    "🔥": "flame", "🌋": "flame", "🕯": "candle", "🪔": "candle", "🔦": "sun", "💡": "sparkle",
    "❄": "frost", "⚡": "bolt", "🌩": "bolt", "💥": "explosion", "💣": "bomb", "✴": "sparkle",
    "💧": "water", "🌊": "water", "🛢": "flask", "🧪": "flask", "⚗": "flask", "🔬": "flask", "🧂": "flask",
    "💨": "wind", "🌪": "wind", "🌫": "wind", "☀": "sun", "🌙": "moon", "🌑": "moon", "☄": "flame", "🌌": "sparkle", "🌀": "sparkle",
    "✨": "sparkle", "🌟": "sparkle", "⭐": "star", "★": "star", "☆": "starOutline", "✦": "sparkle", "🔮": "magic", "☯": "magic", "✝": "shield",
    "💀": "skull", "☠": "skull", "👻": "curse", "😈": "curse", "👺": "curse", "⚰": "skull",
    "🌿": "leaf", "🍃": "leaf", "🌱": "leaf", "🍂": "leaf", "🍀": "leaf", "🌲": "forest", "🌾": "leaf", "🌸": "leaf", "🍇": "leaf", "🍎": "leaf", "🫐": "leaf",
    "🍲": "cauldron", "🍞": "cauldron", "🍺": "mug", "🍻": "mug", "🍷": "mug", "🥃": "mug", "🍸": "mug", "🥂": "mug",
    "⛺": "camp", "🛏": "camp", "🧭": "compass", "🗺": "map", "📌": "pin", "📍": "pin", "🚩": "banner", "🏴": "banner",
    "🏰": "castle", "🏛": "castle", "🏘": "store", "🏙": "castle", "🏡": "store", "🏚": "store", "🏪": "store", "🌉": "map", "🛤": "map", "🛣": "map",
    "⛰": "mountain", "🏔": "mountain", "🏜": "sun", "🕳": "trap", "🪨": "stone", "🧱": "stone", "🗿": "stone", "⚓": "anchor", "⛵": "anchor",
    "🐾": "paw", "🐺": "paw", "🐎": "paw", "🏇": "paw", "🦅": "feather", "🦉": "feather", "🪶": "feather", "🪽": "feather",
    "🐉": "dragon", "🐍": "dragon", "🐊": "dragon", "🦎": "dragon", "🐢": "shield", "🐆": "paw", "🐂": "paw", "🐗": "paw", "🐇": "paw", "🐀": "paw", "🦁": "paw", "🦋": "feather",
    "🧙": "npc", "🧝": "npc", "🧑": "npc", "🥷": "npc", "🧞": "magic", "🤖": "gear", "🎭": "mask", "🕶": "mask",
    "🎵": "music", "🎶": "music", "📯": "music", "🔔": "bell", "🔊": "audioOn", "🔇": "mute", "🤐": "mute",
    "⚙": "gear", "🔧": "wrench", "🛠": "wrench", "🔩": "gear", "🪝": "anchor", "🧲": "magic", "🧹": "magic", "🪞": "shield", "🏺": "flask",
    "⚠": "warning", "ℹ": "info", "🚫": "ban", "❌": "close", "✕": "close", "✅": "check", "✔": "check", "✓": "check",
    "📷": "camera", "🖼": "image", "🎨": "palette", "💾": "save", "📁": "folder", "🖨": "print", "📡": "sparkle",
    "📅": "calendar", "⏳": "hourglass", "⏱": "hourglass", "📊": "chart", "📈": "chart", "⚖": "scales", "📏": "scales", "📐": "scales",
    "💬": "speech", "🗣": "speech", "🤝": "npc", "🏃": "footsteps", "🚪": "door",
    "🧠": "brain", "😱": "warning", "💫": "sparkle", "🤢": "flask", "🥵": "flame", "🕸": "trap", "💤": "moon", "😮": "warning", "🙂": "npc", "🥴": "mug", "😵": "skull",
    "🔄": "refresh", "🔀": "refresh", "➡": "send", "⛶": "expand", "🔣": "puzzle", "🧤": "armor", "🎋": "leaf",
    "🟢": "dot", "🟡": "dot", "🔴": "dot", "⚪": "dot", "🟤": "dot", "⚫": "dot"
  };

  const EMOJI_CHAR_REGEX = /([\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2702}-\u{27B0}\u{23E9}-\u{23FA}\u{2B50}\u{2B55}\u{203C}\u{2049}\u{2139}\u{231A}\u{231B}\u{2605}\u{2606}\u{2713}\u{2714}\u{2715}\u{2716}\u{2726}\u{270E}\u{26F6}])(\uFE0F|\u200D[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}])*/gu;
  const COLOR_EMOJI_REGEX = /([\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2702}-\u{27B0}\u{23E9}-\u{23FA}\u{2B50}\u{2B55}\u{203C}\u{2049}\u{2139}\u{231A}\u{231B}\u{270E}\u{26F6}])(\uFE0F|\u200D[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}])*/gu;

  function cleanEmojiBase(str) {
    return String(str || "").replace(/\uFE0F/g, "").trim();
  }

  function mapEmoji(raw, fallback) {
    if (!raw) return fallback || "sparkle";
    const s = String(raw).trim();
    if (ICONS[s]) return s;
    const base = cleanEmojiBase(s);
    if (EMOJI_TO_ICON[base]) return EMOJI_TO_ICON[base];
    const first = Array.from(base)[0] || "";
    if (EMOJI_TO_ICON[first]) return EMOJI_TO_ICON[first];
    return fallback || "sparkle";
  }

  function get(name, opts) {
    const o = opts || {};
    const key = ICONS[name] ? name : mapEmoji(name, "sparkle");
    const path = ICONS[key] || ICONS.sparkle;
    const size = Math.max(11, parseInt(o.size, 10) || 18);
    const color = TONE_COLORS[o.tone] || o.color || TONE_COLORS.current;
    const cls = o.className ? ` ${o.className}` : "";
    const strokeW = o.strokeWidth || 1.75;
    return `<svg class="la-ico-svg${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function fromEmoji(raw, opts) {
    const o = Object.assign({ size: 15 }, opts || {});
    const iconName = mapEmoji(raw, o.fallback || "sparkle");
    return get(iconName, o);
  }

  function stripEmojis(str) {
    return String(str == null ? "" : str)
      .replace(COLOR_EMOJI_REGEX, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "OPTGROUP", "SVG", "CANVAS", "CODE", "PRE", "TITLE"]);

  function upgradeElementTextAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    const tag = el.tagName;
    if (tag === "OPTION" || tag === "OPTGROUP") {
      if (tag === "OPTION" && el.textContent && COLOR_EMOJI_REGEX.test(el.textContent)) {
        COLOR_EMOJI_REGEX.lastIndex = 0;
        el.textContent = stripEmojis(el.textContent);
      }
      if (tag === "OPTGROUP" && el.label && COLOR_EMOJI_REGEX.test(el.label)) {
        COLOR_EMOJI_REGEX.lastIndex = 0;
        el.label = stripEmojis(el.label);
      }
      return;
    }
    if (el.hasAttribute && el.hasAttribute("placeholder")) {
      const ph = el.getAttribute("placeholder") || "";
      if (COLOR_EMOJI_REGEX.test(ph)) {
        COLOR_EMOJI_REGEX.lastIndex = 0;
        el.setAttribute("placeholder", stripEmojis(ph));
      }
    }
    if (el.hasAttribute && el.hasAttribute("title")) {
      const tt = el.getAttribute("title") || "";
      if (COLOR_EMOJI_REGEX.test(tt)) {
        COLOR_EMOJI_REGEX.lastIndex = 0;
        el.setAttribute("title", stripEmojis(tt));
      }
    }
  }

  function replaceEmojisInTextNode(textNode) {
    if (!textNode || textNode.nodeType !== 3) return 0;
    const val = textNode.nodeValue;
    if (!val || !COLOR_EMOJI_REGEX.test(val)) return 0;
    COLOR_EMOJI_REGEX.lastIndex = 0;
    const parent = textNode.parentNode;
    if (!parent || (parent.tagName && SKIP_TAGS.has(parent.tagName))) return 0;
    if (parent.closest && parent.closest(".la-ico-inline, svg, canvas, code, pre")) return 0;

    const frag = global.document.createDocumentFragment();
    let lastIdx = 0;
    let count = 0;
    let m;
    while ((m = COLOR_EMOJI_REGEX.exec(val)) !== null) {
      if (m.index > lastIdx) {
        frag.appendChild(global.document.createTextNode(val.slice(lastIdx, m.index)));
      }
      const rawEm = m[0];
      const iconName = mapEmoji(rawEm, "sparkle");
      let tone = "current";
      const base = cleanEmojiBase(rawEm);
      if (base === "🟢") tone = "emerald";
      else if (base === "🟡") tone = "gold";
      else if (base === "🔴") tone = "wax";
      const span = global.document.createElement("span");
      span.className = "la-ico-inline";
      span.setAttribute("aria-hidden", "true");
      span.innerHTML = get(iconName, { size: 15, tone });
      frag.appendChild(span);
      lastIdx = m.index + rawEm.length;
      count++;
    }
    if (lastIdx < val.length) {
      frag.appendChild(global.document.createTextNode(val.slice(lastIdx)));
    }
    if (count > 0 && parent) {
      parent.replaceChild(frag, textNode);
    }
    return count;
  }

  function replaceEmojisInDom(rootEl) {
    if (!global.document) return 0;
    const scope = rootEl || global.document.body;
    if (!scope) return 0;

    let replaced = 0;
    if (scope.nodeType === 3) {
      return replaceEmojisInTextNode(scope);
    }
    if (scope.nodeType !== 1 && scope.nodeType !== 9) return 0;

    const rootNode = scope.nodeType === 9 ? scope.body : scope;
    if (!rootNode) return 0;

    if (rootNode.nodeType === 1) upgradeElementTextAttrs(rootNode);

    if (typeof rootNode.querySelectorAll === "function") {
      rootNode.querySelectorAll("option, optgroup, input[placeholder], textarea[placeholder], [title]").forEach(upgradeElementTextAttrs);
    }

    if (typeof global.document.createTreeWalker === "function") {
      const walker = global.document.createTreeWalker(rootNode, 4 /* NodeFilter.SHOW_TEXT */);
      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) {
        const p = n.parentNode;
        if (!p || (p.tagName && SKIP_TAGS.has(p.tagName))) continue;
        if (n.nodeValue && COLOR_EMOJI_REGEX.test(n.nodeValue)) {
          COLOR_EMOJI_REGEX.lastIndex = 0;
          textNodes.push(n);
        }
      }
      for (let i = 0; i < textNodes.length; i++) {
        replaced += replaceEmojisInTextNode(textNodes[i]);
      }
    }
    return replaced;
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
    replaceEmojisInDom(scope);
    return count;
  }

  let observerInstalled = false;
  function installAutoEmojiUpgrader() {
    if (observerInstalled || !global.document || !global.document.body || typeof global.MutationObserver !== "function") return;
    observerInstalled = true;
    let pendingNodes = new Set();
    let scheduled = false;

    const flush = () => {
      scheduled = false;
      const batch = Array.from(pendingNodes);
      pendingNodes.clear();
      batch.forEach((node) => {
        if (!node || !node.isConnected) return;
        if (node.nodeType === 1 && node.classList && node.classList.contains("la-ico-inline")) return;
        replaceEmojisInDom(node);
        if (node.nodeType === 1 && typeof node.querySelectorAll === "function") {
          node.querySelectorAll("[data-la-icon]").forEach((el) => {
            if (el.querySelector("svg")) return;
            const name = el.getAttribute("data-la-icon");
            if (!name) return;
            const size = parseInt(el.getAttribute("data-la-size"), 10) || 18;
            const tone = el.getAttribute("data-la-tone") || "current";
            el.innerHTML = get(name, { size, tone });
          });
        }
      });
    };

    const obs = new global.MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const mut = mutations[i];
        if (mut.type === "childList" && mut.addedNodes) {
          for (let j = 0; j < mut.addedNodes.length; j++) {
            const nd = mut.addedNodes[j];
            if (nd.nodeType === 1 && nd.classList && nd.classList.contains("la-ico-inline")) continue;
            if (nd.nodeType === 1 || nd.nodeType === 3) pendingNodes.add(nd);
          }
        }
      }
      if (pendingNodes.size && !scheduled) {
        scheduled = true;
        if (typeof global.queueMicrotask === "function") global.queueMicrotask(flush);
        else global.setTimeout(flush, 0);
      }
    });

    obs.observe(global.document.body, { childList: true, subtree: true });
  }

  global.LIVRO_ALMA_ICONS = {
    VERSION,
    NAMES: Object.keys(ICONS),
    get,
    html: get,
    render: (name, size, tone) => get(name, { size: size || 15, tone: tone || "current" }),
    fromEmoji,
    mapEmoji,
    stripEmojis,
    replaceEmojisInDom,
    hydrate
  };

  function boot() {
    hydrate(global.document);
    installAutoEmojiUpgrader();
  }

  if (global.document && global.document.readyState !== "loading") {
    boot();
  } else if (global.document) {
    global.document.addEventListener("DOMContentLoaded", boot);
  }
})(window);
