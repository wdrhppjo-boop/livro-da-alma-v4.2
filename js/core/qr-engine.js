/* ============================================================================
   LIVRO DA ALMA v7.1 — CENTRAL QR UNIFICADA (LA4 OFFLINE • 65 ORBES 12+1)
   Arquivo: js/core/qr-engine.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/economy-engine.js (LIVRO_ALMA_ECONOMY — 65 Orbes 12+1)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/itens-magicos/pocoes-expandidas.js (LIVRO_ALMA_POCOES)
     - data/bancadas/venenos.js (LIVRO_ALMA_VENENOS)
     - data/bancadas/cervejeiro.js (LIVRO_ALMA_CERVEJEIRO)
   Novidades v7.1:
     - Despacho completo de Orbes Tipados (12 Essências + 🌟 Universal) em
       pacotes LOOT/XFER (suporta array, mapa aninhado, mapa legado e itens
       com `subType: "essence_orb"`, creditando direto na bolsa de Orbes)
     - Normalização automática de categorias legadas de Orbes (v4–v7.0 → v7.1)
     - Direcionamento automático de Ramos (`subType: "herb"`) e desbloqueio
       Zero-Spoiler de Matérias-Primas recebidas via QR
   ============================================================================ */

(function (global) {
  "use strict";

  const PROTOCOL_PREFIX = "LA4:";
  const LEGACY_V3_PREFIX = "LIVRO_ALMA:v3:";

  /* --------------------------------------------------------------------------
     1. METADADOS DOS 11 TIPOS OFICIAIS DE PACOTES QR (v7.1)
     -------------------------------------------------------------------------- */
  const PACKET_TYPES = {
    CHAR: { code: "CHAR", icon: "🧙", label: "Ficha de Personagem",            badge: "Sincronização" },
    XFER: { code: "XFER", icon: "🤝", label: "Transferência de Itens/Moedas",  badge: "Entre Jogadores" },
    ALLY: { code: "ALLY", icon: "🛡️", label: "Cartão de Aliado",               badge: "Espiar Companheiro" },
    SHOP: { code: "SHOP", icon: "🏪", label: "Loja / Mercado",                 badge: "Mestre → Jogador" },
    LOOT: { code: "LOOT", icon: "💰", label: "Baú de Espólio / Tesouro",       badge: "Tesouro" },
    TAVN: { code: "TAVN", icon: "🍺", label: "Taverna & Serviços",             badge: "Estalagem" },
    NOTE: { code: "NOTE", icon: "📜", label: "Carta / Pista Manuscrita",       badge: "Documento" },
    CONT: { code: "CONT", icon: "📌", label: "Contrato / Boato / Receita",     badge: "Missão" },
    TITL: { code: "TITL", icon: "🏆", label: "Concessão / Revogação de Título",badge: "Sistema de Títulos" },
    XPML: { code: "XPML", icon: "✨", label: "XP ou Marco de Nível",           badge: "Ritual de Ascensão" },
    UNLK: { code: "UNLK", icon: "🔓", label: "Desbloqueio do Mestre",          badge: "Desabrochar / Fórmulas" },
    SEAL: { code: "SEAL", icon: "✉️", label: "Carta Selada & Tesouro",         badge: "Lacre de Cera" }
  };

  /* --------------------------------------------------------------------------
     2. MOTOR QR CODE NATIVO ISO/IEC 18004 (100% OFFLINE — VERSÕES 1 A 26)
     -------------------------------------------------------------------------- */
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGaloisField() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(dataBytes, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < dataBytes.length; i++) {
      const factor = dataBytes[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) {
        rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      rem[ecLen - 1] = gfMul(gen[ecLen], factor);
    }
    return rem;
  }

  const ALIGN_POS = [
    [],
    [],
    [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62],
    [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
    [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114]
  ];

  const EC_TABLE_L = [
    null,
    [7, 1],  [10, 1], [15, 1], [20, 1], [26, 1], [18, 2], [20, 2], [24, 2], [30, 2], [18, 4],
    [20, 4], [24, 4], [26, 4], [30, 4], [22, 6], [24, 6], [28, 6], [30, 6], [28, 7], [28, 8],
    [28, 8], [28, 9], [30, 9], [30, 10], [26, 12], [28, 12]
  ];

  const EC_TABLE_M = [
    null,
    [10, 1], [16, 1], [26, 1], [18, 2], [24, 2], [16, 4], [18, 4], [22, 4], [22, 5], [26, 5],
    [30, 5], [22, 8], [22, 9], [24, 9], [24, 10], [28, 10], [28, 11], [26, 13], [26, 14], [26, 16],
    [26, 17], [28, 17], [28, 18], [28, 20], [28, 21], [28, 23]
  ];

  function getTotalRawCodewords(version) {
    const size = 17 + 4 * version;
    const align = ALIGN_POS[version];
    const n = align.length;
    const alignNet = n > 0 ? ((n * n - 3) * 25 - (n > 2 ? 2 * (n - 2) * 5 : 0)) : 0;
    const fnModules = 192 + 2 * (size - 16) + 31 + (version >= 7 ? 36 : 0) + alignNet;
    return Math.floor((size * size - fnModules) / 8);
  }

  function getDataCapacityBytes(version, level) {
    const table = level === "M" ? EC_TABLE_M : EC_TABLE_L;
    const [ecPerBlock, numBlocks] = table[version];
    const totalCw = getTotalRawCodewords(version);
    const dataCw = totalCw - ecPerBlock * numBlocks;
    const headerBits = 4 + (version <= 9 ? 8 : 16);
    return Math.floor((dataCw * 8 - headerBits) / 8);
  }

  function stringToUtf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(String(str || "")));
    }
    const enc = unescape(encodeURIComponent(String(str || "")));
    const out = [];
    for (let i = 0; i < enc.length; i++) out.push(enc.charCodeAt(i));
    return out;
  }

  function createFunctionMatrix(version) {
    const size = 17 + 4 * version;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFn = (r, c, dark) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setFn(r, c, dist !== 2 && dist !== 4);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFn(6, i, i % 2 === 0);
      setFn(i, 6, i % 2 === 0);
    }

    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
        const cr = pos[i];
        const cc = pos[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFn(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    for (let i = 0; i <= 8; i++) {
      if (i !== 6) { setFn(8, i, false); setFn(i, 8, false); }
    }
    for (let i = 0; i < 8; i++) setFn(8, size - 1 - i, false);
    for (let i = 0; i < 7; i++) setFn(size - 1 - i, 8, false);
    setFn(size - 8, 8, true);

    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const bits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const dark = ((bits >>> i) & 1) !== 0;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFn(a, b, dark);
        setFn(b, a, dark);
      }
    }

    return { size, modules, isFunc };
  }

  function drawFormatInfo(modules, size, level, mask) {
    const ecBits = level === "M" ? 0 : 1;
    const data = (ecBits << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const bits = ((data << 10) | rem) ^ 0x5412;

    for (let i = 0; i <= 5; i++) modules[i][8] = (bits >>> i) & 1;
    modules[7][8] = (bits >>> 6) & 1;
    modules[8][8] = (bits >>> 7) & 1;
    modules[8][7] = (bits >>> 8) & 1;
    for (let i = 9; i < 15; i++) modules[8][14 - i] = (bits >>> i) & 1;

    for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = (bits >>> i) & 1;
    for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = (bits >>> i) & 1;
    modules[size - 8][8] = 1;
  }

  function applyMaskCond(mask, r, c) {
    switch (mask) {
      case 0: return ((r + c) & 1) === 0;
      case 1: return (r & 1) === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (((r >> 1) + Math.floor(c / 3)) & 1) === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return ((((r * c) % 2) + ((r * c) % 3)) & 1) === 0;
      case 7: return ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0;
      default: return false;
    }
  }

  function scoreMaskPenalty(modules, size) {
    let penalty = 0;
    let darkCount = 0;

    for (let r = 0; r < size; r++) {
      let runH = 1, runV = 1;
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) darkCount++;
        if (c > 0) {
          if (modules[r][c] === modules[r][c - 1]) runH++;
          else { if (runH >= 5) penalty += 3 + (runH - 5); runH = 1; }
          if (modules[c][r] === modules[c - 1][r]) runV++;
          else { if (runV >= 5) penalty += 3 + (runV - 5); runV = 1; }
        }
      }
      if (runH >= 5) penalty += 3 + (runH - 5);
      if (runV >= 5) penalty += 3 + (runV - 5);
    }

    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) penalty += 3;
      }
    }

    const ratio = Math.abs((darkCount * 100) / (size * size) - 50);
    penalty += Math.floor(ratio / 5) * 10;
    return penalty;
  }

  function encodeQrMatrix(text, preferredLevel) {
    const utf8 = stringToUtf8Bytes(text);
    let chosenVersion = -1;
    let chosenLevel = preferredLevel || "M";

    const levelsToTry = chosenLevel === "L" ? ["L"] : ["M", "L"];
    for (let li = 0; li < levelsToTry.length && chosenVersion < 0; li++) {
      const lvl = levelsToTry[li];
      for (let v = 1; v <= 26; v++) {
        if (utf8.length <= getDataCapacityBytes(v, lvl)) {
          chosenVersion = v;
          chosenLevel = lvl;
          break;
        }
      }
    }

    if (chosenVersion < 0) {
      return {
        ok: false,
        reason: `Conteúdo muito extenso para QR Code (${utf8.length} bytes; máx. 1.368 bytes). Use o botão "Copiar Código Curto"!`
      };
    }

    const table = chosenLevel === "M" ? EC_TABLE_M : EC_TABLE_L;
    const [ecPerBlock, numBlocks] = table[chosenVersion];
    const totalCw = getTotalRawCodewords(chosenVersion);
    const dataCw = totalCw - ecPerBlock * numBlocks;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4);
    pushBits(utf8.length, chosenVersion <= 9 ? 8 : 16);
    for (let i = 0; i < utf8.length; i++) pushBits(utf8[i], 8);

    const maxBits = dataCw * 8;
    pushBits(0, Math.min(4, maxBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }

    let padIdx = 0;
    while (dataBytes.length < dataCw) {
      dataBytes.push(padIdx % 2 === 0 ? 0xec : 0x11);
      padIdx++;
    }

    const numLongBlocks = totalCw % numBlocks;
    const numShortBlocks = numBlocks - numLongBlocks;
    const shortDataLen = Math.floor(totalCw / numBlocks) - ecPerBlock;

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let b = 0; b < numBlocks; b++) {
      const len = shortDataLen + (b >= numShortBlocks ? 1 : 0);
      const slice = dataBytes.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, ecPerBlock));
    }

    const finalCodewords = [];
    const maxDataLen = shortDataLen + (numLongBlocks > 0 ? 1 : 0);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < numBlocks; b++) {
        if (i < dataBlocks[b].length) finalCodewords.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) {
        finalCodewords.push(ecBlocks[b][i]);
      }
    }

    const { size, modules: baseMods, isFunc } = createFunctionMatrix(chosenVersion);
    let bitIdx = 0;
    const totalBits = finalCodewords.length * 8;
    let upward = true;

    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? (size - 1 - step) : step;
        for (let k = 0; k < 2; k++) {
          const c = right - k;
          if (isFunc[r][c]) continue;
          let dark = 0;
          if (bitIdx < totalBits) {
            dark = (finalCodewords[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          baseMods[r][c] = dark;
        }
      }
      upward = !upward;
    }

    let bestMask = 0;
    let bestPenalty = Infinity;
    let bestModules = null;

    for (let m = 0; m < 8; m++) {
      const cand = baseMods.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && applyMaskCond(m, r, c)) cand[r][c] ^= 1;
        }
      }
      drawFormatInfo(cand, size, chosenLevel, m);
      const pen = scoreMaskPenalty(cand, size);
      if (pen < bestPenalty) {
        bestPenalty = pen;
        bestMask = m;
        bestModules = cand;
      }
    }

    return { ok: true, version: chosenVersion, level: chosenLevel, mask: bestMask, size, modules: bestModules };
  }

  function renderQrToCanvas(canvas, text, options) {
    if (!canvas) return { ok: false, reason: "Canvas inválido." };
    const opts = options || {};
    const encoded = encodeQrMatrix(text, opts.level || "M");
    if (!encoded.ok) return encoded;

    const quiet = opts.quietZone != null ? opts.quietZone : 4;
    const totalMods = encoded.size + quiet * 2;
    const targetPx = Math.max(180, Number(opts.pixelSize) || 300);
    const scale = Math.max(2, Math.floor(targetPx / totalMods));
    const dim = totalMods * scale;

    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = opts.lightColor || "#ffffff";
    ctx.fillRect(0, 0, dim, dim);

    ctx.fillStyle = opts.darkColor || "#18100a";
    for (let r = 0; r < encoded.size; r++) {
      const row = encoded.modules[r];
      for (let c = 0; c < encoded.size; c++) {
        if (row[c]) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }

    return encoded;
  }

  /* --------------------------------------------------------------------------
     3. PROTOCOLO UNIFICADO LA4 (`LA4:<TIPO>:<payload_b64url>`)
     -------------------------------------------------------------------------- */
  function utf8ToB64Url(str) {
    const bytes = stringToUtf8Bytes(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64UrlToUtf8(b64u) {
    let b64 = String(b64u || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    const bin = atob(b64);
    if (typeof TextDecoder !== "undefined") {
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    return decodeURIComponent(escape(bin));
  }

  function encodePacket(type, payload) {
    const cleanType = String(type || "").toUpperCase();
    if (!PACKET_TYPES[cleanType]) {
      throw new Error(`Tipo de pacote QR desconhecido: ${cleanType}`);
    }
    const envelope = { v: 71, t: cleanType, d: payload || {} };
    return `${PROTOCOL_PREFIX}${cleanType}:${utf8ToB64Url(JSON.stringify(envelope))}`;
  }

  function decodePacket(rawString) {
    const text = String(rawString || "").trim();
    if (!text) throw new Error("Nenhum código informado.");

    if (text.startsWith(PROTOCOL_PREFIX)) {
      const rest = text.slice(PROTOCOL_PREFIX.length);
      const colonIdx = rest.indexOf(":");
      if (colonIdx <= 0) throw new Error("Cabeçalho LA4 inválido.");
      const type = rest.slice(0, colonIdx).toUpperCase();
      const b64 = rest.slice(colonIdx + 1).trim();
      const parsed = JSON.parse(b64UrlToUtf8(b64));
      return {
        protocol: "LA4",
        type: (parsed && parsed.t) || type,
        meta: PACKET_TYPES[type] || { code: type, icon: "📡", label: type, badge: "Pacote" },
        data: parsed && parsed.d !== undefined ? parsed.d : parsed
      };
    }

    if (text.startsWith(LEGACY_V3_PREFIX) || text.startsWith("LIVRO_ALMA:")) {
      const parts = text.split(":");
      const b64 = parts.slice(2).join(":").trim();
      const parsed = JSON.parse(b64UrlToUtf8(b64));
      return { protocol: "LEGACY_V3", type: "CHAR", meta: PACKET_TYPES.CHAR, data: parsed };
    }

    throw new Error("Código não reconhecido. Esperado formato LA4:... ou LIVRO_ALMA:v3:...");
  }

  /* --------------------------------------------------------------------------
     4. ACESSORES, DESBLOQUEIO DE FÓRMULAS & CONSTRUTORES RÁPIDOS
     -------------------------------------------------------------------------- */
  const customHandlers = {};

  function registerPacketHandler(type, handlerFn) {
    const clean = String(type || "").toUpperCase();
    if (clean && typeof handlerFn === "function") customHandlers[clean] = handlerFn;
  }

  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getEconomy() { return global.LIVRO_ALMA_ECONOMY || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }
  function getAudio()   { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

  function playSfx(name) {
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveFormulaName(domain, recipeId, fallbackLabel) {
    const d = String(domain || "").toLowerCase();
    if (d === "pocoes" && global.LIVRO_ALMA_POCOES && global.LIVRO_ALMA_POCOES.BY_ID[recipeId]) {
      return global.LIVRO_ALMA_POCOES.BY_ID[recipeId].name;
    }
    if (d === "venenos" && global.LIVRO_ALMA_VENENOS && global.LIVRO_ALMA_VENENOS.BY_ID[recipeId]) {
      return global.LIVRO_ALMA_VENENOS.BY_ID[recipeId].name;
    }
    if (d === "cervejeiro" && global.LIVRO_ALMA_CERVEJEIRO && global.LIVRO_ALMA_CERVEJEIRO.BY_ID[recipeId]) {
      return global.LIVRO_ALMA_CERVEJEIRO.BY_ID[recipeId].name;
    }
    if (d === "herbalismo" && global.LIVRO_ALMA_HERBALISMO && global.LIVRO_ALMA_HERBALISMO.HERB_RECIPES_BY_ID[recipeId]) {
      return global.LIVRO_ALMA_HERBALISMO.HERB_RECIPES_BY_ID[recipeId].name;
    }
    return fallbackLabel || recipeId;
  }

  function forceLearnRecipeViaQr(domain, recipeId, label, prof, sourceNote) {
    const store = getStore();
    if (!prof || !prof.character || !domain || !recipeId) {
      return { ok: false, alreadyKnown: false, label: label || recipeId };
    }
    const cleanDomain = String(domain).trim().toLowerCase();
    const resolvedName = resolveFormulaName(cleanDomain, recipeId, label);

    if (!prof.character.knownRecipes || typeof prof.character.knownRecipes !== "object") {
      prof.character.knownRecipes = {};
    }
    if (!Array.isArray(prof.character.knownRecipes[cleanDomain])) {
      prof.character.knownRecipes[cleanDomain] = [];
    }

    const alreadyInChar = prof.character.knownRecipes[cleanDomain].includes(recipeId);
    if (!alreadyInChar) {
      prof.character.knownRecipes[cleanDomain].push(recipeId);
    }

    if (cleanDomain === "venenos") {
      if (!Array.isArray(prof.character.knownPoisonRecipes)) prof.character.knownPoisonRecipes = [];
      if (!prof.character.knownPoisonRecipes.includes(recipeId)) {
        prof.character.knownPoisonRecipes.push(recipeId);
      }
    }

    if (prof.crafting && prof.crafting.knownRecipes) {
      if (!Array.isArray(prof.crafting.knownRecipes[cleanDomain])) {
        prof.crafting.knownRecipes[cleanDomain] = [];
      }
      if (!prof.crafting.knownRecipes[cleanDomain].includes(recipeId)) {
        prof.crafting.knownRecipes[cleanDomain].push(recipeId);
      }
    }

    if (store && typeof store.learnRecipe === "function") {
      try { store.learnRecipe(cleanDomain, recipeId, resolvedName, prof); } catch (_) {}
    }

    if (!alreadyInChar && store && prof.chronicle && Array.isArray(prof.chronicle.timeline)) {
      const camp = typeof store.getCampaign === "function" ? store.getCampaign() : null;
      prof.chronicle.timeline.unshift({
        id: typeof store.genId === "function" ? store.genId("ev") : `ev_${Date.now()}`,
        day: (camp && camp.time && camp.time.day) || 1,
        dateBr: typeof store.nowShortBr === "function" ? store.nowShortBr() : "",
        kind: "recipe_learned",
        title: `Fórmula QR Aprendida (${cleanDomain}): ${resolvedName}`,
        text: sourceNote || "Recebida via Pergaminho QR do Mestre."
      });
    }

    if (store) {
      store.emit("recipe:learned", { domain: cleanDomain, recipe: { id: recipeId, name: resolvedName }, profileId: prof.id, viaQr: true });
    }

    return { ok: true, alreadyKnown: alreadyInChar, label: resolvedName };
  }

  function creditTypedOrbViaQr(tier, category, qty, prof, econ, store, summaryArr) {
    const q = Math.max(1, parseInt(qty, 10) || 1);
    const tKey = (econ && typeof econ.normalizeOrbTier === "function" ? econ.normalizeOrbTier(tier) : String(tier || "comum").toLowerCase()) || "comum";
    const cKey = (econ && typeof econ.normalizeOrbCategory === "function")
      ? econ.normalizeOrbCategory(category || "universal")
      : ((store && typeof store.normalizeOrbCategoryId === "function") ? store.normalizeOrbCategoryId(category || "universal") : (category || "universal"));

    if (econ && typeof econ.adjustOrbs === "function") {
      econ.adjustOrbs(tKey, q, prof, `qr:orb:${tKey}:${cKey}`, cKey);
    } else if (store && typeof store.adjustOrbs === "function") {
      store.adjustOrbs(tKey, q, prof, cKey);
    }

    const lbl = econ && typeof econ.formatOrbLabel === "function"
      ? econ.formatOrbLabel(tKey, cKey)
      : `Orbe ${tKey} (${cKey})`;
    if (Array.isArray(summaryArr)) summaryArr.push(`+${q}× ${lbl}`);
  }

  function buildAllyCardPacket(profile) {
    const store = getStore();
    const p = profile || (store && store.getActiveProfile());
    if (!p) return null;
    const ch = p.character;
    const lvl = store ? store.getProfileTotalLevel(p) : 1;
    const classesStr = (ch.classes || []).map((c) => `${c.classId} ${c.level}`).join("/") || "Aventureiro";
    return encodePacket("ALLY", {
      name: ch.name,
      lvl,
      cls: classesStr,
      sp: ch.speciesId,
      ac: ch.cachedAC || 10,
      hp: ch.hpCurrent,
      hpMax: ch.hpMax,
      cond: (ch.conditions || []).slice(0, 6),
      motto: (p.appearance && p.appearance.motto) || "",
      titles: (p.titles || []).filter((t) => !t.revoked).slice(0, 6).map((t) => t.name)
    });
  }

  function buildTitlePacket(cfg) {
    const o = cfg || {};
    return encodePacket("TITL", {
      act: o.revoke ? "revoke" : "grant",
      id: o.id,
      name: o.name,
      tier: o.tier || "harpia",
      nature: o.nature || "recompensa",
      reason: String(o.reason || "").trim(),
      opt: o.chosenOption || null
    });
  }

  function buildTransferPacket(cfg) {
    const o = cfg || {};
    return encodePacket("XFER", {
      from: o.from || "Aliado",
      coins: o.coins || null,
      items: Array.isArray(o.items) ? o.items : [],
      note: String(o.note || "").trim()
    });
  }

  function buildLootPacket(cfg) {
    const o = cfg || {};
    return encodePacket("LOOT", {
      title: String(o.title || "Baú de Tesouro").trim(),
      coins: o.coins || null,
      orbs: o.orbs || null,
      herbs: o.herbs || null,
      items: Array.isArray(o.items) ? o.items : [],
      note: String(o.note || "").trim()
    });
  }

  function buildXpMilestonePacket(cfg) {
    const o = cfg || {};
    return encodePacket("XPML", {
      xp: Math.max(0, parseInt(o.xp, 10) || 0),
      ml: Math.max(0, parseInt(o.milestoneLevels != null ? o.milestoneLevels : o.ml, 10) || 0),
      reason: String(o.reason || "Recompensa da Sessão").trim()
    });
  }

  function buildUnlockPacket(cfg) {
    const o = cfg || {};
    const payload = { note: String(o.note || "").trim() };
    if (Array.isArray(o.materials) && o.materials.length) payload.materials = o.materials;
    if (Array.isArray(o.recipes) && o.recipes.length)     payload.recipes = o.recipes;
    if (Array.isArray(o.artisans) && o.artisans.length)   payload.artisans = o.artisans;
    if (Array.isArray(o.codex) && o.codex.length)         payload.codex = o.codex;
    if (Array.isArray(o.overrides) && o.overrides.length) payload.overrides = o.overrides;
    if (Array.isArray(o.companions) && o.companions.length) payload.companions = o.companions;
    if (o.title && o.title.id) payload.title = o.title;
    return encodePacket("UNLK", payload);
  }

  function buildFormulaPacket(domain, recipeId, label, note) {
    const cleanDomain = String(domain || "pocoes").trim().toLowerCase();
    const resolved = resolveFormulaName(cleanDomain, recipeId, label);
    return buildUnlockPacket({
      recipes: [{ domain: cleanDomain, id: recipeId, label: resolved }],
      note: note || `Pergaminho de Fórmula (${cleanDomain}): ${resolved}`
    });
  }

  /* --------------------------------------------------------------------------
     5. DESPACHANTE UNIFICADO DE PACOTES QR v7.1
     -------------------------------------------------------------------------- */
  function dispatchPacket(packet) {
    if (!packet || !packet.type) return { ok: false, message: "Pacote inválido." };
    const store = getStore();
    const econ = getEconomy();
    const prereq = getPrereq();
    const prof = store ? store.getActiveProfile() : null;

    if (typeof customHandlers[packet.type] === "function") {
      return customHandlers[packet.type](packet, prof);
    }

    const d = packet.data || {};

    /* ---------- 1. XP OU MARCO DE NÍVEL (`XPML`) ---------- */
    if (packet.type === "XPML") {
      if (!prof || !store) return { ok: false, message: "Selecione um personagem antes de receber XP ou Marco." };
      const xpGain = Math.max(0, parseInt(d.xp, 10) || 0);
      const mlGain = Math.max(0, parseInt(d.ml || d.milestoneLevels, 10) || 0);
      const reason = String(d.reason || "Concedido pelo Mestre via QR");
      const parts = [];
      let canAscend = false;

      if (xpGain > 0) {
        const r = store.addXp(xpGain, reason, prof);
        parts.push(`+${xpGain.toLocaleString("pt-BR")} XP`);
        if (r && r.progress && r.progress.canLevelUp) canAscend = true;
      }
      if (mlGain > 0) {
        const r = store.grantMilestoneLevel(mlGain, reason, prof);
        parts.push(`+${mlGain} Marco(s) de Nível`);
        if (r && r.progress && r.progress.canLevelUp) canAscend = true;
      }

      if (!parts.length) return { ok: false, message: "Pacote XPML sem XP nem Marco configurado." };
      playSfx(canAscend ? "ascension" : "xp_gain");
      store.emit("qr:xpml-received", { profileId: prof.id, xpGain, mlGain, reason, canAscend });
      return {
        ok: true,
        message: `✨ Recebido: ${parts.join(" e ")}${canAscend ? " — Ritual de Ascensão pronto!" : "!"}`
      };
    }

    /* ---------- 2. DESBLOQUEIOS DO MESTRE (`UNLK` — INCL. FÓRMULAS) ---------- */
    if (packet.type === "UNLK") {
      if (!prof || !store) return { ok: false, message: "Selecione um personagem antes de aplicar um Desbloqueio." };
      const unlocked = [];

      (Array.isArray(d.materials) ? d.materials : []).forEach((m) => {
        const mid = typeof m === "string" ? m : (m && m.id);
        const mName = typeof m === "string" ? m : (m && (m.name || m.id));
        if (mid && store.unlockMaterial(mid, prof)) unlocked.push(`💎 Material: ${mName}`);
      });

      (Array.isArray(d.recipes) ? d.recipes : []).forEach((r) => {
        if (!r || !r.domain || !r.id) return;
        const resRec = forceLearnRecipeViaQr(r.domain, r.id, r.label || r.id, prof, d.note || "");
        if (resRec.ok) {
          unlocked.push(`📜 Fórmula (${r.domain}): ${resRec.label}${resRec.alreadyKnown ? " [já conhecida]" : ""}`);
        }
      });

      (Array.isArray(d.artisans) ? d.artisans : []).forEach((a) => {
        const aid = typeof a === "string" ? a : (a && a.id);
        const aName = typeof a === "string" ? a : (a && (a.name || a.id));
        if (aid && store.discoverArtisan(aid, aName, prof)) unlocked.push(`🔨 Artesão: ${aName}`);
      });

      (Array.isArray(d.codex) ? d.codex : []).forEach((c) => {
        const cid = typeof c === "string" ? c : (c && c.id);
        const cTitle = typeof c === "string" ? c : (c && (c.title || c.id));
        if (cid && store.unlockCodexChapter(cid, cTitle, prof)) unlocked.push(`📚 Códex: ${cTitle}`);
      });

      (Array.isArray(d.overrides) ? d.overrides : []).forEach((ov) => {
        const rid = typeof ov === "string" ? ov : (ov && (ov.ruleId || ov.id));
        if (!rid) return;
        const title = (typeof ov === "object" && ov.title) ? ov.title : rid;
        const reason = (typeof ov === "object" && ov.reason) ? ov.reason : (d.note || "Liberado pelo Mestre via QR.");
        if (!prof.character.gmOverrides) prof.character.gmOverrides = {};
        prof.character.gmOverrides[rid] = {
          ruleId: rid,
          title,
          reason,
          grantedByQr: true,
          grantedAt: store.nowShortBr()
        };
        unlocked.push(`🔓 ${title}`);
      });

      (Array.isArray(d.companions) ? d.companions : []).forEach((comp) => {
        if (!comp || !comp.name) return;
        if (!Array.isArray(prof.companions)) prof.companions = [];
        prof.companions.unshift(Object.assign({
          id: store.genId("cmp"),
          creatureId: comp.creatureId || comp.id || "",
          name: String(comp.name),
          hpMax: Number(comp.hpMax) || 10,
          hpCurrent: Number(comp.hpMax) || 10,
          ac: Number(comp.ac) || 12,
          notes: String(comp.notes || "Companheiro recebido via QR do Mestre.")
        }, comp));
        unlocked.push(`🐾 Companheiro: ${comp.name}`);
      });

      if (d.title && d.title.id) {
        const tRes = store.grantTitle(d.title.id, d.title, prof);
        if (tRes && tRes.ok) unlocked.push(`🏆 Título: ${d.title.name || d.title.id}`);
      }

      store.evaluateBloomUnlocks(prof, { silent: false });
      store.save("qr:unlock-received");
      store.emit("qr:unlock-received", { profileId: prof.id, unlocked, note: d.note || "" });
      playSfx("bloom");

      return {
        ok: true,
        message: unlocked.length
          ? `🔓 Desbloqueado: ${unlocked.join(" • ")}`
          : "🔓 Pacote de desbloqueio já estava ativo no seu Livro da Alma."
      };
    }

    /* ---------- 3. TÍTULOS (`TITL`) ---------- */
    if (packet.type === "TITL") {
      if (!prof || !store) return { ok: false, message: "Crie ou selecione um personagem antes de receber um Título." };
      if (d.act === "revoke") {
        const ok = store.revokeTitle(d.id, d.reason, prof);
        playSfx("title_punish");
        return { ok, message: ok ? `Título "${d.name || d.id}" revogado da sua Crônica.` : "Você não possuía este Título ativo." };
      }
      const res = store.grantTitle(d.id, {
        name: d.name, tier: d.tier, nature: d.nature, reason: d.reason, chosenOption: d.opt
      }, prof);
      if (res && res.ok) {
        playSfx(d.nature === "punicao" ? "title_punish" : "title_reward");
        if (prereq && typeof prereq.showUnlockMoment === "function") {
          prereq.showUnlockMoment({
            icon: "🏆",
            kicker: `Título Conquistado • Patamar ${(d.tier || "harpia").toUpperCase()}`,
            title: d.name || d.id,
            desc: "Gravado permanentemente na sua Crônica.",
            reason: d.reason || ""
          });
        }
      }
      return {
        ok: Boolean(res && res.ok),
        message: res && res.ok ? `🏆 Título "${d.name || d.id}" recebido e registrado!` : (res && res.reason) || "Falha ao registrar Título."
      };
    }

    /* ---------- 4. CARTAS / PISTAS / CONTRATOS & PERGAMINHOS DE FÓRMULA (`NOTE` / `CONT`) ---------- */
    if (packet.type === "NOTE" || packet.type === "CONT") {
      if (!prof || !store) return { ok: false, message: "Crie ou selecione um personagem para arquivar este documento." };

      let formulaUnlockedMsg = "";
      if (d.kind === "receita_veneno" && d.poisonId) {
        const r = forceLearnRecipeViaQr("venenos", d.poisonId, d.title, prof, d.author ? `Pergaminho QR (${d.author})` : "Pergaminho QR");
        if (r.ok) formulaUnlockedMsg = ` • ☠️ Fórmula de Veneno "${r.label}" desbloqueada!`;
      } else if (d.kind === "receita_pocao" && d.potionId) {
        const r = forceLearnRecipeViaQr("pocoes", d.potionId, d.title, prof, d.author ? `Pergaminho QR (${d.author})` : "Pergaminho QR");
        if (r.ok) formulaUnlockedMsg = ` • 🧪 Fórmula de Poção "${r.label}" desbloqueada!`;
      } else if (d.kind === "receita_bebida" && d.drinkId) {
        const r = forceLearnRecipeViaQr("cervejeiro", d.drinkId, d.title, prof, d.author ? `Pergaminho QR (${d.author})` : "Pergaminho QR");
        if (r.ok) formulaUnlockedMsg = ` • 🍺 Receita de Cervejeiro "${r.label}" desbloqueada!`;
      } else if (d.kind === "receita_herbalismo" && d.recipeId) {
        const r = forceLearnRecipeViaQr("herbalismo", d.recipeId, d.title, prof, d.author ? `Pergaminho QR (${d.author})` : "Pergaminho QR");
        if (r.ok) formulaUnlockedMsg = ` • 🌿 Receita de Herbalismo "${r.label}" desbloqueada!`;
      }

      const docEntry = {
        id: store.genId("doc"),
        kind: packet.type === "CONT" ? (d.kind || "contrato") : (d.kind || "carta"),
        title: d.title || (packet.type === "CONT" ? "Contrato da Guilda" : "Pergaminho Misterioso"),
        author: d.author || "Desconhecido",
        body: d.body || d.text || "",
        reward: d.reward || "",
        receivedAt: store.nowShortBr(),
        day: (store.getCampaign().time && store.getCampaign().time.day) || 1
      };
      prof.chronicle.documents.unshift(docEntry);
      if (packet.type === "CONT" && d.addQuest !== false && !formulaUnlockedMsg) {
        prof.chronicle.quests.unshift({
          id: store.genId("qst"),
          title: docEntry.title,
          status: "ativa",
          notes: `${docEntry.body}${docEntry.reward ? ` | Recompensa: ${docEntry.reward}` : ""}`,
          day: docEntry.day
        });
      }
      playSfx(formulaUnlockedMsg ? "bloom" : "page");
      store.save("qr:document-received");
      store.emit("qr:document-received", { doc: docEntry, formulaUnlocked: Boolean(formulaUnlockedMsg) });
      return { ok: true, message: `📜 "${docEntry.title}" arquivado na Crônica${formulaUnlockedMsg}!` };
    }

    /* ---------- 4B. CARTA SELADA COM LACRE DE CERA & TESOURO (`SEAL`) ---------- */
    if (packet.type === "SEAL") {
      if (!prof || !store) return { ok: false, message: "Crie ou selecione um personagem para receber esta Carta Selada." };
      const sealedApi = global.LIVRO_ALMA_SEALED;
      if (sealedApi && typeof sealedApi.deliverLetterToProfile === "function") {
        const res = sealedApi.deliverLetterToProfile(d, prof, store);
        if (res && res.ok) {
          playSfx("page");
          if (typeof sealedApi.openLetterModal === "function") {
            setTimeout(() => sealedApi.openLetterModal(res.letter.id, prof), 180);
          }
          return { ok: true, message: `✉️ Carta Selada "${res.letter.title}" recebida! Toque no lacre para abrir.` };
        }
      }
      return { ok: false, message: "Motor de Cartas Seladas indisponível." };
    }

    /* ---------- 5. TRANSFERÊNCIA & BAÚ DE TESOURO (`XFER` / `LOOT`) ---------- */
    if (packet.type === "XFER" || packet.type === "LOOT") {
      if (!prof || !store) return { ok: false, message: "Crie ou selecione um personagem para receber os itens/moedas." };
      const summary = [];

      // Moedas (5 denominações via economy-engine)
      if (d.coins && typeof d.coins === "object") {
        if (econ && typeof econ.addCurrencies === "function") {
          const addedCoins = econ.addCurrencies(d.coins, prof, `qr:${packet.type.toLowerCase()}`);
          if (addedCoins && addedCoins.ok) {
            ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
              const v = Math.floor(Number(d.coins[k]) || 0);
              if (v > 0) summary.push(`+${v} ${k.toUpperCase()}`);
            });
          }
        } else {
          const cur = prof.inventory.currencies;
          ["pl", "po", "pe", "pp", "pc"].forEach((k) => {
            const val = Math.max(0, Math.floor(Number(d.coins[k]) || 0));
            if (val > 0) { cur[k] = (Number(cur[k]) || 0) + val; summary.push(`+${val} ${k.toUpperCase()}`); }
          });
        }
      }

      // Orbes de Essência Tipados (Array, Mapa Aninhado ou Mapa Legado)
      if (Array.isArray(d.orbs)) {
        d.orbs.forEach((o) => {
          if (!o || !o.tier) return;
          creditTypedOrbViaQr(o.tier, o.category || o.orbCategory || "universal", o.qty || 1, prof, econ, store, summary);
        });
      } else if (d.orbs && typeof d.orbs === "object") {
        Object.keys(d.orbs).forEach((tier) => {
          const val = d.orbs[tier];
          if (typeof val === "number") {
            const qty = Math.max(0, parseInt(val, 10) || 0);
            if (qty > 0) creditTypedOrbViaQr(tier, "universal", qty, prof, econ, store, summary);
          } else if (val && typeof val === "object") {
            Object.keys(val).forEach((cat) => {
              const qty = Math.max(0, parseInt(val[cat], 10) || 0);
              if (qty > 0) creditTypedOrbViaQr(tier, cat, qty, prof, econ, store, summary);
            });
          }
        });
      }

      // Ramos (Herbalismo/Venenos)
      if (d.herbs && typeof d.herbs === "object" && prof.inventory.herbs) {
        Object.keys(d.herbs).forEach((color) => {
          const qty = Math.max(0, parseInt(d.herbs[color], 10) || 0);
          if (qty > 0) {
            prof.inventory.herbs[color] = (Number(prof.inventory.herbs[color]) || 0) + qty;
            summary.push(`+${qty} Ramo ${color}`);
          }
        });
      }

      // Itens físicos (redireciona Orbes e Ramos embutidos direto às bolsas especializadas!)
      if (Array.isArray(d.items) && d.items.length) {
        d.items.forEach((it) => {
          if (!it || !it.name) return;
          const q = Math.max(1, parseInt(it.qty, 10) || 1);

          if (it.subType === "essence_orb" || (it.orbTier && it.orbCategory)) {
            creditTypedOrbViaQr(it.orbTier || "comum", it.orbCategory || "universal", q, prof, econ, store, summary);
            return;
          }

          if (it.subType === "herb" && it.herbId && prof.inventory.herbs) {
            prof.inventory.herbs[it.herbId] = (Number(prof.inventory.herbs[it.herbId]) || 0) + q;
            summary.push(`+${q}× ${it.name}`);
            return;
          }

          if (it.subType === "raw_material" && it.materialId && typeof store.unlockMaterial === "function") {
            store.unlockMaterial(it.materialId, prof);
          }

          const spec = Object.assign({
            category: "quest",
            qty: q,
            weightKg: 0,
            valuePo: 0,
            containerId: "cont_mochila",
            desc: d.from ? `Recebido de ${d.from}` : (d.title ? `Tesouro: ${d.title}` : "Espólio recebido via QR.")
          }, it);
          const resAdd = store.addItemToInventory(spec, prof);
          if (resAdd && resAdd.ok) summary.push(`${spec.qty || 1}× ${spec.name}`);
        });
      }

      store.evaluateBloomUnlocks(prof, { silent: false });
      playSfx("coin");
      store.save(`qr:${packet.type.toLowerCase()}-received`);
      store.emit("qr:loot-received", { type: packet.type, data: d, summary });
      return {
        ok: true,
        message: summary.length
          ? `${packet.type === "LOOT" ? "💰 Tesouro coletado" : "🤝 Transferência recebida"}: ${summary.join(", ")}!`
          : "Pacote recebido sem itens ou moedas."
      };
    }

    /* ---------- 6. CARTÃO DE ALIADO (`ALLY`) ---------- */
    if (packet.type === "ALLY" && store) {
      const camp = store.getCampaign();
      if (!Array.isArray(camp.partyRoster)) camp.partyRoster = [];
      const idx = camp.partyRoster.findIndex((a) => a && a.name === d.name);
      const entry = Object.assign({ updatedAt: store.nowShortBr() }, d);
      if (idx >= 0) camp.partyRoster[idx] = entry;
      else camp.partyRoster.unshift(entry);
      store.save("qr:ally-saved");
      playSfx("qr_scan");
      store.emit("qr:packet-received", { packet });
      return { ok: true, message: `🛡️ Cartão de Aliado "${d.name || "Companheiro"}" atualizado no Grupo!` };
    }

    /* ---------- 7. DEMAIS PACOTES (SHOP, TAVN, CHAR) ---------- */
    playSfx("qr_scan");
    if (store) store.emit("qr:packet-received", { packet });
    return { ok: true, message: `${packet.meta.icon} Pacote "${packet.meta.label}" decodificado com sucesso!` };
  }

  /* --------------------------------------------------------------------------
     6. MODAIS REUTILIZÁVEIS (EXIBIR QR + COMPARTILHAR ANDROID & LEITOR CÂMERA)
     -------------------------------------------------------------------------- */
  let activeVideoStream = null;
  let scanLoopRaf = null;

  function stopCameraStream() {
    if (scanLoopRaf) { cancelAnimationFrame(scanLoopRaf); scanLoopRaf = null; }
    if (activeVideoStream) {
      try { activeVideoStream.getTracks().forEach((tr) => tr.stop()); } catch (_) {}
      activeVideoStream = null;
    }
  }

  function ensureQrDisplayModal() {
    let modal = global.document && global.document.getElementById("qr-display-modal");
    if (modal) return modal;

    modal = global.document.createElement("div");
    modal.id = "qr-display-modal";
    modal.className = "modal-backdrop hidden no-glossary";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-dialog modal-sm">
        <div class="modal-header">
          <h3 id="qr-disp-title">📷 Código QR</h3>
          <button type="button" id="btn-close-qr-disp" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div class="modal-body" style="text-align:center;">
          <div id="qr-disp-sub" class="muted-note" style="margin-bottom:0.55rem;"></div>
          <div id="qr-disp-canvas-wrap" style="display:inline-block; padding:10px; background:#fff; border-radius:10px; border:2px solid var(--gold); box-shadow:0 4px 16px rgba(0,0,0,0.22);">
            <canvas id="qr-disp-canvas" style="display:block; max-width:100%; height:auto;"></canvas>
          </div>
          <div id="qr-disp-fallback-warn" class="lock-notice hidden" style="margin-top:0.5rem; text-align:left;"></div>
          <div id="qr-disp-meta" class="muted-note" style="margin-top:0.45rem; font-size:0.78rem;"></div>
          <textarea id="qr-disp-code-text" name="qrDisplayCode" rows="2" readonly style="width:100%; margin-top:0.55rem; font-size:0.75rem; font-family:monospace;"></textarea>
          <div class="inline-controls wrap" style="margin-top:0.55rem; justify-content:center;">
            <button type="button" id="btn-qr-copy-code" class="btn btn-gold btn-sm">📋 Copiar Código</button>
            <button type="button" id="btn-qr-share-native" class="btn btn-emerald btn-sm hidden">📤 Compartilhar</button>
            <button type="button" id="btn-qr-download-png" class="btn btn-ink btn-sm">⬇️ PNG</button>
          </div>
        </div>
      </div>
    `;
    global.document.body.appendChild(modal);

    const close = () => modal.classList.add("hidden");
    modal.querySelector("#btn-close-qr-disp").onclick = close;
    modal.onclick = (e) => { if (e.target.id === "qr-display-modal") close(); };
    return modal;
  }

  function showQrModal(cfg) {
    const o = cfg || {};
    const modal = ensureQrDisplayModal();
    const codeStr = o.rawCode || encodePacket(o.type, o.payload);
    const metaInfo = PACKET_TYPES[o.type] || { icon: "📡", label: "Compartilhar" };

    modal.querySelector("#qr-disp-title").textContent = o.title || `${metaInfo.icon} ${metaInfo.label}`;
    modal.querySelector("#qr-disp-sub").textContent = o.subtitle || "Aponte a câmera pelo botão 📷 QR no celular do jogador ou compartilhe o código abaixo.";
    modal.querySelector("#qr-disp-code-text").value = codeStr;

    const canvasWrap = modal.querySelector("#qr-disp-canvas-wrap");
    const canvas = modal.querySelector("#qr-disp-canvas");
    const warnEl = modal.querySelector("#qr-disp-fallback-warn");
    const metaEl = modal.querySelector("#qr-disp-meta");

    const res = renderQrToCanvas(canvas, codeStr, { pixelSize: 280, level: o.level || "M" });
    if (res.ok) {
      canvasWrap.classList.remove("hidden");
      warnEl.classList.add("hidden");
      metaEl.textContent = `QR Versão ${res.version} • Nível ${res.level} • ${codeStr.length} caracteres`;
    } else {
      canvasWrap.classList.add("hidden");
      warnEl.textContent = res.reason;
      warnEl.classList.remove("hidden");
      metaEl.textContent = `Pacote texto (${codeStr.length} caracteres) — pronto para copiar/compartilhar!`;
    }

    modal.querySelector("#btn-qr-copy-code").onclick = async () => {
      const ta = modal.querySelector("#qr-disp-code-text");
      ta.select();
      try { if (navigator.clipboard) await navigator.clipboard.writeText(codeStr); } catch (_) {}
      playSfx("click");
      const sh = global.LIVRO_ALMA_SHELL;
      if (sh && typeof sh.toast === "function") sh.toast("📋 <strong>Código QR copiado!</strong>");
    };

    const shareBtn = modal.querySelector("#btn-qr-share-native");
    if (shareBtn) {
      const canShare = Boolean(global.navigator && typeof global.navigator.share === "function");
      shareBtn.classList.toggle("hidden", !canShare);
      shareBtn.onclick = async () => {
        try {
          await global.navigator.share({
            title: o.title || `Livro da Alma — ${metaInfo.label}`,
            text: codeStr
          });
        } catch (_) {}
      };
    }

    const dlBtn = modal.querySelector("#btn-qr-download-png");
    dlBtn.disabled = !res.ok;
    dlBtn.onclick = () => {
      if (!res.ok) return;
      const a = global.document.createElement("a");
      a.download = `livro-alma-qr-${(o.type || "pacote").toLowerCase()}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };

    modal.classList.remove("hidden");
    return { code: codeStr, qr: res };
  }

  function ensureQrScannerModal() {
    let modal = global.document && global.document.getElementById("qr-scanner-modal");
    if (modal) return modal;

    modal = global.document.createElement("div");
    modal.id = "qr-scanner-modal";
    modal.className = "modal-backdrop hidden no-glossary";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-dialog modal-md">
        <div class="modal-header">
          <h3 id="qr-scan-title">Ler QR Code ou Colar Código</h3>
          <button type="button" id="btn-close-qr-scan" class="btn btn-ink btn-sm" aria-label="Fechar">✕</button>
        </div>
        <div class="modal-body">
          <div id="qr-cam-section" class="parchment-box" style="text-align:center;">
            <video id="qr-cam-video" playsinline muted style="width:100%; max-height:240px; border-radius:8px; background:#120c08; display:none;"></video>
            <div id="qr-cam-status" class="muted-note">Aponte a câmera para qualquer QR do Mestre ou aliado (Tesouro, Orbes, Fórmulas, XP/Marco, Desbloqueio, Título, Carta ou Transferência).</div>
            <div class="inline-controls wrap" style="justify-content:center; margin-top:0.45rem;">
              <button type="button" id="btn-qr-start-cam" class="btn btn-wax btn-sm">Ativar Câmera</button>
              <button type="button" id="btn-qr-stop-cam" class="btn btn-ink btn-sm hidden">Parar</button>
              <button type="button" id="btn-qr-from-file" class="btn btn-gold btn-sm">Ler Imagem</button>
              <input type="file" id="inp-qr-from-file" name="qrScanImageFile" accept="image/*" class="hidden">
            </div>
          </div>

          <div class="parchment-box" style="margin-top:0.6rem;">
            <label for="qr-scan-paste" class="mini-label">Colar Código em Texto</label>
            <textarea id="qr-scan-paste" name="qrScanPasteCode" rows="3" placeholder="Cole aqui o código compartilhado..." style="width:100%; margin-top:0.25rem; font-family:monospace; font-size:0.8rem;"></textarea>
            <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.45rem;">
              <span id="qr-scan-feedback" class="muted-note"></span>
              <button type="button" id="btn-qr-apply-paste" class="btn btn-emerald btn-sm">Ler &amp; Aplicar</button>
            </div>
          </div>
        </div>
      </div>
    `;
    global.document.body.appendChild(modal);

    const close = () => { stopCameraStream(); modal.classList.add("hidden"); };
    modal.querySelector("#btn-close-qr-scan").onclick = close;
    modal.onclick = (e) => { if (e.target.id === "qr-scanner-modal") close(); };
    return modal;
  }

  function openScannerModal(options) {
    const opts = options || {};
    const modal = ensureQrScannerModal();
    const videoEl = modal.querySelector("#qr-cam-video");
    const statusEl = modal.querySelector("#qr-cam-status");
    const pasteEl = modal.querySelector("#qr-scan-paste");
    const feedbackEl = modal.querySelector("#qr-scan-feedback");
    const btnStart = modal.querySelector("#btn-qr-start-cam");
    const btnStop = modal.querySelector("#btn-qr-stop-cam");
    const btnFile = modal.querySelector("#btn-qr-from-file");
    const inpFile = modal.querySelector("#inp-qr-from-file");

    pasteEl.value = "";
    feedbackEl.textContent = "";
    videoEl.style.display = "none";
    btnStart.classList.remove("hidden");
    btnStop.classList.add("hidden");

    const hasNativeDetector = typeof global.BarcodeDetector !== "undefined";
    statusEl.textContent = hasNativeDetector
      ? "Câmera pronta! Toque em Ativar Câmera ou cole um código abaixo."
      : "Leitor de câmera indisponível neste navegador. Use o campo Colar Código abaixo.";

    const handleDetectedRaw = (rawText) => {
      try {
        const packet = decodePacket(rawText);
        stopCameraStream();
        modal.classList.add("hidden");

        const outcome = typeof opts.onPacket === "function"
          ? opts.onPacket(packet)
          : dispatchPacket(packet);

        const sh = global.LIVRO_ALMA_SHELL;
        if (sh && outcome && outcome.message) {
          if (typeof sh.toast === "function") sh.toast(esc(outcome.message));
          if (typeof sh.renderAll === "function") sh.renderAll();
        }
        return true;
      } catch (err) {
        playSfx("jam");
        feedbackEl.textContent = `⚠️ ${err.message}`;
        return false;
      }
    };

    btnStart.onclick = async () => {
      if (!hasNativeDetector || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = "Câmera indisponível neste contexto (requer HTTPS ou Android APK). Cole o código abaixo!";
        return;
      }
      try {
        statusEl.textContent = "Abrindo câmera traseira...";
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false
        });
        activeVideoStream = stream;
        videoEl.srcObject = stream;
        videoEl.style.display = "block";
        await videoEl.play();

        btnStart.classList.add("hidden");
        btnStop.classList.remove("hidden");
        statusEl.textContent = "Aponte para o QR Code...";

        const detector = new global.BarcodeDetector({ formats: ["qr_code"] });
        const tick = async () => {
          if (!activeVideoStream) return;
          try {
            if (videoEl.readyState >= 2) {
              const codes = await detector.detect(videoEl);
              if (codes && codes.length && codes[0].rawValue) {
                if (handleDetectedRaw(codes[0].rawValue)) return;
              }
            }
          } catch (_) {}
          scanLoopRaf = requestAnimationFrame(tick);
        };
        scanLoopRaf = requestAnimationFrame(tick);
      } catch (err) {
        stopCameraStream();
        statusEl.textContent = `Não foi possível abrir a câmera (${err.message || "permissão negada"}). Use o campo Colar Código abaixo!`;
      }
    };

    btnStop.onclick = () => {
      stopCameraStream();
      videoEl.style.display = "none";
      btnStart.classList.remove("hidden");
      btnStop.classList.add("hidden");
      statusEl.textContent = "Câmera pausada.";
    };

    btnFile.onclick = () => inpFile.click();
    inpFile.onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      inpFile.value = "";
      if (!file) return;
      if (!hasNativeDetector) {
        feedbackEl.textContent = "⚠️ Leitura de imagem requer BarcodeDetector; cole o código texto.";
        return;
      }
      try {
        const bitmap = await createImageBitmap(file);
        const detector = new global.BarcodeDetector({ formats: ["qr_code"] });
        const codes = await detector.detect(bitmap);
        if (codes && codes.length && codes[0].rawValue) handleDetectedRaw(codes[0].rawValue);
        else feedbackEl.textContent = "⚠️ Nenhum QR Code reconhecido nessa imagem.";
      } catch (err) {
        feedbackEl.textContent = `⚠️ Falha ao ler imagem: ${err.message}`;
      }
    };

    modal.querySelector("#btn-qr-apply-paste").onclick = () => handleDetectedRaw(pasteEl.value);
    modal.classList.remove("hidden");
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA DO MOTOR QR (LIVRO_ALMA_QR v7.1)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_QR = {
    VERSION: "7.1.0",
    PROTOCOL_PREFIX,
    PACKET_TYPES,

    encodeQrMatrix,
    renderQrToCanvas,

    encodePacket,
    decodePacket,
    registerPacketHandler,
    dispatchPacket,
    forceLearnRecipeViaQr,

    buildAllyCardPacket,
    buildTitlePacket,
    buildTransferPacket,
    buildLootPacket,
    buildXpMilestonePacket,
    buildUnlockPacket,
    buildFormulaPacket,

    showQrModal,
    openScannerModal,
    stopCameraStream
  };
})(window);
