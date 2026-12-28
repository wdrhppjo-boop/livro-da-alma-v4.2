/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 1, ENTREGA 1.2: MOTOR UNIFICADO DE MATERIAIS
   (TEXTURAS SEAMLESS REALISTAS + FALLBACK PROCEDURAL + COMPOSITOR CANVAS 2D)
   Arquivo: js/core/material-engine.js
   Exportação Global: window.LIVRO_ALMA_MATERIALS
   Materiais Gerenciados:
     - parchment : Pergaminho iluminado com fibras orgânicas
     - leather   : Couro escuro granulado de encadernação
     - wood      : Madeira neutra (carvalho) p/ tintagem em placas, cabos e salas
     - stone     : Pedra mineral neutra p/ masmorras, muros e rochas
     - metal     : Metal forjado martelado/escovado neutro p/ ouro, aço e armas
     - gouache   : Pincelada/guache em papel aquarela p/ criaturas e estandartes
   ============================================================================ */

(function (global) {
  "use strict";

  const VERSION = "8.1.0";
  const BASE_PATH = "assets/textures/";
    const EXTENSIONS = ["webp", "jpg", "png"];
  const FALLBACK_SIZE = 256;

  const MATERIAL_KEYS = ["parchment", "leather", "wood", "stone", "metal", "gouache"];

  const CSS_VAR_MAP = {
    parchment: "--la-tex-parchment",
    leather:   "--la-tex-leather",
    wood:      "--la-tex-wood",
    stone:     "--la-tex-stone",
    metal:     "--la-tex-metal",
    gouache:   "--la-tex-gouache"
  };

  const PRESETS = {
    parchment_page:   { material: "parchment", blend: "multiply",   alpha: 0.34, scale: 0.65, light: false },
    leather_cover:    { material: "leather",   blend: "soft-light", alpha: 0.42, scale: 0.55, light: true  },
    metal_forged:     { material: "metal",     blend: "overlay",    alpha: 0.46, scale: 0.42, light: true  },
    metal_gold:       { material: "metal",     blend: "soft-light", alpha: 0.48, scale: 0.38, light: true  },
    metal_dark:       { material: "metal",     blend: "multiply",   alpha: 0.36, scale: 0.45, light: true  },
    wood_carved:      { material: "wood",      blend: "multiply",   alpha: 0.44, scale: 0.50, light: true  },
    stone_dungeon:    { material: "stone",     blend: "multiply",   alpha: 0.48, scale: 0.60, light: false },
    stone_wall:       { material: "stone",     blend: "overlay",    alpha: 0.42, scale: 0.48, light: true  },
    gouache_bestiary: { material: "gouache",   blend: "multiply",   alpha: 0.32, scale: 0.55, light: true  },
    wax_seal:         { material: "stone",     blend: "soft-light", alpha: 0.28, scale: 0.35, light: true  }
  };

  const registry = {};
  const readyCallbacks = [];
  let scratchCanvas = null;
  let scratchCtx = null;
  let booted = false;
  let allProbesDone = false;

  /* --------------------------------------------------------------------------
     1. RUÍDO DETERMINÍSTICO & GERADORES PROCEDURAIS DE FALLBACK (ZERO FALHA)
     -------------------------------------------------------------------------- */
  function hash2D(ix, iy, seed) {
    let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function tileValueNoise(x, y, period, seed) {
    const px = ((x % period) + period) % period;
    const py = ((y % period) + period) % period;
    const x0 = Math.floor(px);
    const y0 = Math.floor(py);
    const x1 = (x0 + 1) % period;
    const y1 = (y0 + 1) % period;
    const fx = px - x0;
    const fy = py - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const n00 = hash2D(x0, y0, seed);
    const n10 = hash2D(x1, y0, seed);
    const n01 = hash2D(x0, y1, seed);
    const n11 = hash2D(x1, y1, seed);
    const nx0 = n00 + (n10 - n00) * sx;
    const nx1 = n01 + (n11 - n01) * sx;
    return nx0 + (nx1 - nx0) * sy;
  }

  function tileFbm(u, v, baseFreq, octaves, seed) {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let freq = baseFreq;
    for (let o = 0; o < octaves; o++) {
      sum += tileValueNoise(u * freq, v * freq, freq, seed + o * 31) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return norm > 0 ? sum / norm : 0.5;
  }

  function tileVoronoi(u, v, cells, seed) {
    const gx = u * cells;
    const gy = v * cells;
    const cx = Math.floor(gx);
    const cy = Math.floor(gy);
    let d1 = 9;
    let d2 = 9;
    for (let oy = -1; oy <= 1; oy++) {
      for (let ox = -1; ox <= 1; ox++) {
        const nx = ((cx + ox) % cells + cells) % cells;
        const ny = ((cy + oy) % cells + cells) % cells;
        const px = cx + ox + hash2D(nx, ny, seed + 7);
        const py = cy + oy + hash2D(nx, ny, seed + 19);
        const dx = px - gx;
        const dy = py - gy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < d1) {
          d2 = d1;
          d1 = dist;
        } else if (dist < d2) {
          d2 = dist;
        }
      }
    }
    return { d1, edge: d2 - d1 };
  }

  function buildProceduralFallback(name) {
    const cv = global.document.createElement("canvas");
    cv.width = FALLBACK_SIZE;
    cv.height = FALLBACK_SIZE;
    const ctx = cv.getContext("2d");
    if (!ctx) return cv;

    const imgData = ctx.createImageData(FALLBACK_SIZE, FALLBACK_SIZE);
    const data = imgData.data;

    for (let y = 0; y < FALLBACK_SIZE; y++) {
      const v = y / FALLBACK_SIZE;
      for (let x = 0; x < FALLBACK_SIZE; x++) {
        const u = x / FALLBACK_SIZE;
        const idx = (y * FALLBACK_SIZE + x) * 4;
        let r = 128, g = 128, b = 128;

        if (name === "parchment") {
          const macro = tileFbm(u, v, 4, 4, 11);
          const grain = tileFbm(u, v, 24, 2, 73);
          const fiber = tileFbm(u * 2, v * 0.5, 16, 2, 101);
          const tone = 0.87 + (macro - 0.5) * 0.14 + (grain - 0.5) * 0.08 + (fiber - 0.5) * 0.05;
          r = Math.round(Math.max(0, Math.min(255, 250 * tone)));
          g = Math.round(Math.max(0, Math.min(255, 238 * tone)));
          b = Math.round(Math.max(0, Math.min(255, 210 * tone)));
        } else if (name === "leather") {
          const vor = tileVoronoi(u, v, 22, 41);
          const macro = tileFbm(u, v, 5, 3, 59);
          const pebble = Math.min(1, vor.edge * 2.1);
          const shade = 0.72 + pebble * 0.34 + (macro - 0.5) * 0.24;
          r = Math.round(Math.max(0, Math.min(255, 68 * shade)));
          g = Math.round(Math.max(0, Math.min(255, 46 * shade)));
          b = Math.round(Math.max(0, Math.min(255, 31 * shade)));
        } else if (name === "wood") {
          const warp = tileFbm(u, v, 4, 3, 29) * 0.35;
          const rings = Math.sin((v * 14 + warp * 8) * Math.PI * 2) * 0.5 + 0.5;
          const fine = tileFbm(u * 0.5, v * 4, 12, 2, 83);
          const val = Math.round(Math.max(0, Math.min(255, 116 + rings * 38 + (fine - 0.5) * 32)));
          r = g = b = val;
        } else if (name === "stone") {
          const coarse = tileFbm(u, v, 6, 4, 131);
          const pores = tileFbm(u, v, 28, 2, 173);
          const vor = tileVoronoi(u, v, 6, 211);
          const crack = vor.edge < 0.03 ? -26 : 0;
          const val = Math.round(Math.max(0, Math.min(255, 118 + (coarse - 0.5) * 62 + (pores - 0.5) * 34 + crack)));
          r = g = b = val;
        } else if (name === "metal") {
          const hammer = tileVoronoi(u, v, 10, 307);
          const brush = tileFbm(u * 3, v * 0.5, 16, 2, 353);
          const dimple = (0.5 - Math.min(0.6, hammer.d1)) * 46;
          const val = Math.round(Math.max(0, Math.min(255, 138 + dimple + (brush - 0.5) * 26)));
          r = g = b = val;
        } else {
          // gouache
          const wash = tileFbm(u, v, 4, 4, 401);
          const tooth = tileFbm(u, v, 32, 2, 439);
          const val = Math.round(Math.max(0, Math.min(255, 224 + (wash - 0.5) * 34 + (tooth - 0.5) * 20)));
          r = g = b = val;
        }

        data[idx]     = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    return cv;
  }

  /* --------------------------------------------------------------------------
     2. INJEÇÃO DE VARIÁVEIS CSS & PROBE AUTOMÁTICO DE assets/textures/
     -------------------------------------------------------------------------- */
  function setCssMaterialVar(name, cssUrlValue) {
    const root = global.document && global.document.documentElement;
    const varName = CSS_VAR_MAP[name];
    if (!root || !varName) return;
    root.style.setProperty(varName, cssUrlValue);
  }

  function applyFallbackCss(name, canvas) {
    try {
      const dataUrl = canvas.toDataURL("image/png");
      setCssMaterialVar(name, `url("${dataUrl}")`);
    } catch (_) {}
  }

  function loadImageUrl(url) {
    return new Promise((resolve, reject) => {
      const img = new global.Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Missing ${url}`));
      img.src = url;
    });
  }

  async function probeRealTexture(name) {
    const entry = registry[name];
    if (!entry) return false;

    for (let i = 0; i < EXTENSIONS.length; i++) {
      const ext = EXTENSIONS[i];
      const url = `${BASE_PATH}${name}.${ext}`;
      try {
        const img = await loadImageUrl(url);
        if (img && img.naturalWidth > 0) {
          entry.source = img;
          entry.isReal = true;
          entry.url = url;
          entry.ext = ext;
          entry.width = img.naturalWidth;
          entry.height = img.naturalHeight;
          entry.patternCache = new WeakMap();
                    const absUrl = new URL(url, global.location.href).href;
          setCssMaterialVar(name, `url("${absUrl}")`);

          return true;
        }
      } catch (_) {}
    }
    return false;
  }

  function notifyMaterialsReady(realLoadedCount) {
    allProbesDone = true;
    const root = global.document && global.document.documentElement;
    if (root) {
      root.dataset.materialsReady = "true";
      root.dataset.materialsReal = String(realLoadedCount);
    }

    // Se carregou texturas reais WebP/JPG, limpa o cache de sprites para re-renderizar com textura real
    if (realLoadedCount > 0) {
      const suite = global.LIVRO_ALMA_ART_SUITE || null;
      if (suite && typeof suite.clearAllCaches === "function") {
        suite.clearAllCaches();
      } else {
        ["LIVRO_ALMA_ART", "LIVRO_ALMA_CREATURE_ART", "LIVRO_ALMA_EMBLEM_ART"].forEach((k) => {
          const api = global[k];
          if (api && typeof api.clearCache === "function") api.clearCache();
        });
      }
      const st = global.LIVRO_ALMA_STORE || null;
      if (st && typeof st.emit === "function") {
        st.emit("materials:loaded", { realCount: realLoadedCount, total: MATERIAL_KEYS.length });
      }
    }

    while (readyCallbacks.length) {
      const fn = readyCallbacks.shift();
      try { fn(getDiagnostics()); } catch (_) {}
    }
  }

  function init() {
    if (booted) return;
    booted = true;

    // 1) Garante fallback procedural instantâneo (zero tela plástica mesmo antes do fetch)
    MATERIAL_KEYS.forEach((name) => {
      const fb = buildProceduralFallback(name);
      registry[name] = {
        name,
        source: fb,
        fallback: fb,
        isReal: false,
        url: "",
        ext: "procedural",
        width: fb.width,
        height: fb.height,
        patternCache: new WeakMap()
      };
      applyFallbackCss(name, fb);
    });

    const root = global.document && global.document.documentElement;
    if (root) root.dataset.materialsReady = "fallback";

    // 2) Tenta carregar as 6 texturas reais de assets/textures/ em paralelo
    Promise.all(MATERIAL_KEYS.map((k) => probeRealTexture(k))).then((results) => {
      const realCount = results.filter(Boolean).length;
      notifyMaterialsReady(realCount);
    });
  }

  /* --------------------------------------------------------------------------
     3. API DE COMPOSIÇÃO PARA TODOS OS MOTORES CANVAS 2D DO APLICATIVO
     -------------------------------------------------------------------------- */
  function ensureScratch(w, h) {
    if (!scratchCanvas) {
      scratchCanvas = global.document.createElement("canvas");
      scratchCtx = scratchCanvas.getContext("2d");
    }
    if (scratchCanvas.width !== w || scratchCanvas.height !== h) {
      scratchCanvas.width = w;
      scratchCanvas.height = h;
    }
    return { canvas: scratchCanvas, ctx: scratchCtx };
  }

  function getImage(name) {
    if (!booted) init();
    const entry = registry[name];
    return entry ? entry.source : null;
  }

  function getPattern(ctx, name, scale, offsetX, offsetY) {
    if (!ctx) return null;
    if (!booted) init();
    const entry = registry[name];
    if (!entry || !entry.source) return null;

    const sc = Number(scale) > 0 ? Number(scale) : 1;
    const ox = Number(offsetX) || 0;
    const oy = Number(offsetY) || 0;
    const cacheKey = `${sc.toFixed(2)}_${Math.round(ox)}_${Math.round(oy)}`;

    let mapForCtx = entry.patternCache.get(ctx);
    if (!mapForCtx) {
      mapForCtx = new Map();
      entry.patternCache.set(ctx, mapForCtx);
    }
    if (mapForCtx.has(cacheKey)) return mapForCtx.get(cacheKey);

    let pat = null;
    try {
      pat = ctx.createPattern(entry.source, "repeat");
      if (pat && typeof pat.setTransform === "function" && typeof global.DOMMatrix === "function") {
        // Normaliza o tamanho de referência para 512px (independe se a textura é 256, 512 ou 1024)
        const baseNorm = 512 / Math.max(128, entry.width || 512);
        const effScale = sc * baseNorm;
        const m = new global.DOMMatrix();
        if (ox || oy) m.translateSelf(ox, oy);
        if (Math.abs(effScale - 1) > 0.005) m.scaleSelf(effScale, effScale);
        pat.setTransform(m);
      }
    } catch (_) {
      pat = null;
    }

    if (pat) {
      if (mapForCtx.size > 24) mapForCtx.clear();
      mapForCtx.set(cacheKey, pat);
    }
    return pat;
  }

  /**
   * Aplica textura sobre uma região retangular ou sobre o `clip()` já ativo no `ctx`.
   * Ideal para pisos/paredes de masmorra, placas de taverna, fundos de pergaminho e nós.
   */
  function applySurface(ctx, name, opts) {
    if (!ctx) return false;
    const o = opts || {};
    const x = Number(o.x) || 0;
    const y = Number(o.y) || 0;
    const w = Number(o.w != null ? o.w : (ctx.canvas && ctx.canvas.width)) || 256;
    const h = Number(o.h != null ? o.h : (ctx.canvas && ctx.canvas.height)) || 256;
    const pat = getPattern(ctx, name, o.scale || 0.5, o.offsetX || 0, o.offsetY || 0);
    if (!pat) return false;

    ctx.save();
    ctx.globalCompositeOperation = o.blend || "multiply";
    ctx.globalAlpha = o.alpha != null ? Math.max(0, Math.min(1, Number(o.alpha))) : 0.35;
    ctx.fillStyle = pat;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
    return true;
  }

  /**
   * Aplica textura + micro-iluminação direcional SOMENTE nos pixels opacos já
   * desenhados no canvas (preservando 100% da silhueta transparente ao redor).
   * Ideal para sprites de Itens (art-engine), Criaturas (creature-art-engine) e Emblemas.
   */
  function applyMaskedFinish(ctx, name, opts) {
    if (!ctx || !ctx.canvas) return false;
    const o = opts || {};
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    if (w <= 0 || h <= 0) return false;

    const sc = ensureScratch(w, h);
    if (!sc.ctx) return false;

    const pat = getPattern(sc.ctx, name, o.scale || 0.45, o.offsetX || 0, o.offsetY || 0);
    if (!pat) return false;

    const sctx = sc.ctx;
    sctx.save();
    sctx.globalCompositeOperation = "copy";
    sctx.globalAlpha = 1;
    sctx.drawImage(ctx.canvas, 0, 0);

    // 1) Textura tátil com blending realista
    sctx.globalCompositeOperation = o.blend || "multiply";
    sctx.globalAlpha = o.alpha != null ? Math.max(0, Math.min(1, Number(o.alpha))) : 0.36;
    sctx.fillStyle = pat;
    sctx.fillRect(0, 0, w, h);

    // 2) Iluminação direcional quente (topo-esquerda → sombra quente na base-direita)
    if (o.light) {
      const lg = sctx.createLinearGradient(0, 0, w, h);
      lg.addColorStop(0, "rgba(255, 246, 224, 0.22)");
      lg.addColorStop(0.48, "rgba(255, 246, 224, 0)");
      lg.addColorStop(1, "rgba(22, 12, 6, 0.26)");
      sctx.globalCompositeOperation = "soft-light";
      sctx.globalAlpha = o.lightAlpha != null ? Number(o.lightAlpha) : 0.72;
      sctx.fillStyle = lg;
      sctx.fillRect(0, 0, w, h);
    }

    // 3) Re-aplica a máscara alfa original para não vazar 1 pixel sequer fora da arte
    sctx.globalCompositeOperation = "destination-in";
    sctx.globalAlpha = 1;
    sctx.drawImage(ctx.canvas, 0, 0);
    sctx.restore();

    // 4) Grava o resultado finalizado no canvas de destino
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "copy";
    ctx.globalAlpha = 1;
    ctx.drawImage(sc.canvas, 0, 0);
    ctx.restore();
    return true;
  }

  function applyPreset(ctx, presetName, opts) {
    const base = PRESETS[presetName] || PRESETS.parchment_page;
    const merged = Object.assign({}, base, opts || {});
    if (merged.masked) {
      return applyMaskedFinish(ctx, merged.material, merged);
    }
    return applySurface(ctx, merged.material, merged);
  }

  function onReady(fn) {
    if (typeof fn !== "function") return;
    if (allProbesDone) {
      try { fn(getDiagnostics()); } catch (_) {}
      return;
    }
    readyCallbacks.push(fn);
  }

  function getDiagnostics() {
    const items = MATERIAL_KEYS.map((k) => {
      const e = registry[k];
      return {
        name: k,
        isReal: Boolean(e && e.isReal),
        ext: (e && e.ext) || "none",
        url: (e && e.url) || "",
        size: e ? `${e.width}×${e.height}` : "0×0"
      };
    });
    const realCount = items.filter((x) => x.isReal).length;
    return {
      version: VERSION,
      booted,
      allProbesDone,
      total: MATERIAL_KEYS.length,
      realCount,
      fallbackCount: MATERIAL_KEYS.length - realCount,
      mode: realCount === MATERIAL_KEYS.length ? "hybrid-full" : (realCount > 0 ? "hybrid-partial" : "procedural-fallback"),
      materials: items
    };
  }

  /* --------------------------------------------------------------------------
     4. EXPORTAÇÃO PÚBLICA & AUTO-BOOT
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_MATERIALS = {
    VERSION,
    MATERIAL_KEYS,
    PRESETS,
    init,
    getImage,
    getPattern,
    applySurface,
    applyMaskedFinish,
    applyPreset,
    onReady,
    getDiagnostics
  };

  if (global.document && global.document.readyState === "loading") {
    global.document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
