/* ============================================================================
   LIVRO DA ALMA v4.0 — ENTREGA 03: MOTOR QR OFFLINE & PROTOCOLO UNIFICADO LA4
   Arquivo: js/core/qr-engine.js
   Dependência: js/core/store.js (LIVRO_ALMA_STORE)
   Responsabilidades:
     1. Codificador QR Code ISO/IEC 18004 100% Offline (Zero CDN):
        - Modo Byte UTF-8 com Reed-Solomon sobre GF(256) (polinômio 0x11d)
        - Versões 1 a 26 (Nível M preferencial, fallback automático Nível L
          até ~1.368 bytes) com seleção automática da melhor Máscara (0–7)
        - Renderização nítida em <canvas> com margem silenciosa (4 módulos)
     2. Protocolo Unificado de 9 Pacotes (`LA4:<TIPO>:<payload_b64url>`):
        - CHAR: Sincronização de Ficha (Painel do Grupo #16 / Self)
        - XFER: Transferência Direta de Itens & Moedas entre jogadores (#17)
        - ALLY: Cartão de Aliado — "Espiar Companheiro" (#28)
        - SHOP: Loja / Mercado gerado pelo Mestre (#13)
        - LOOT: Baú de Espólio / Tesouro Detalhado (#26)
        - TAVN: Taverna, Estalagem & Serviços Urbanos (#38)
        - NOTE: Carta, Pergaminho ou Pista Manuscrita (#27)
        - CONT: Contrato, Boato ou Receita Rara (#29)
        - TITL: Concessão / Revogação de Título (#42 — com Unlock Moment!)
        + Compatibilidade automática com códigos v3.0 (`LIVRO_ALMA:v3:...`)
     3. Leitor Unificado Híbrido (Câmera + Imagem + Colar Código):
        - Câmera traseira via `getUserMedia` + `BarcodeDetector` nativo
        - Leitura de imagem/print de QR Code pelo seletor de arquivos
        - Fallback permanente de colar código texto para PC/iPhone
     4. Modais Reutilizáveis (Exibir QR + Escanear/Colar) & Despachante de
        Pacotes extensível (`registerPacketHandler`) com handlers nativos
        já prontos para Títulos, Cartas, Contratos, Transferências e Espólios.
   ============================================================================ */

(function (global) {
  "use strict";

  const PROTOCOL_PREFIX = "LA4:";
  const LEGACY_V3_PREFIX = "LIVRO_ALMA:v3:";

  /* --------------------------------------------------------------------------
     1. METADADOS DOS 9 TIPOS OFICIAIS DE PACOTES QR (v4.0)
     -------------------------------------------------------------------------- */
  const PACKET_TYPES = {
    CHAR: { code: "CHAR", icon: "🧙", label: "Ficha de Personagem",        badge: "Sincronização" },
    XFER: { code: "XFER", icon: "🤝", label: "Transferência de Itens/Ouro", badge: "Entre Jogadores" },
    ALLY: { code: "ALLY", icon: "🛡️", label: "Cartão de Aliado",           badge: "Espiar Companheiro" },
    SHOP: { code: "SHOP", icon: "🏪", label: "Loja / Mercado",             badge: "Mestre → Jogador" },
    LOOT: { code: "LOOT", icon: "💰", label: "Baú de Espólio",             badge: "Tesouro" },
    TAVN: { code: "TAVN", icon: "🍺", label: "Taverna & Serviços",         badge: "Estalagem" },
    NOTE: { code: "NOTE", icon: "📜", label: "Carta / Pista Manuscrita",   badge: "Documento" },
    CONT: { code: "CONT", icon: "📌", label: "Contrato / Boato / Receita", badge: "Missão" },
    TITL: { code: "TITL", icon: "🏆", label: "Concessão / Revogação de Título", badge: "Sistema de Títulos" }
  };

  /* --------------------------------------------------------------------------
     2. MOTOR QR CODE NATIVO ISO/IEC 18004 (100% OFFLINE — VERSÕES 1 A 26)
     -------------------------------------------------------------------------- */
  // GF(256) com polinômio primitivo x^8 + x^4 + x^3 + x^2 + 1 (0x11d)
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

  // Coordenadas dos Padrões de Alinhamento (ISO 18004 Anexo E — Versões 1..26)
  const ALIGN_POS = [
    [], // v0 (não usado)
    [],
    [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62],
    [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
    [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114]
  ];

  // Tabela ISO 18004: [ecCodewordsPerBlock, numBlocks] para Nível L e Nível M (v1..v26)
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
    // Cabeçalho modo Byte: 4 bits modo + 8 (v1-9) ou 16 (v10+) bits contagem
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

    // 3 Padrões de Detecção (Finders) + Separadores brancos
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          const dark = dist !== 2 && dist !== 4;
          setFn(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Padrões de Temporização (Timing)
    for (let i = 8; i < size - 8; i++) {
      setFn(6, i, i % 2 === 0);
      setFn(i, 6, i % 2 === 0);
    }

    // Padrões de Alinhamento (Versões >= 2)
    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) {
          continue;
        }
        const cr = pos[i];
        const cc = pos[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFn(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // Reserva área de Formato (preenchida depois com a máscara vencedora)
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) { setFn(8, i, false); setFn(i, 8, false); }
    }
    for (let i = 0; i < 8; i++) setFn(8, size - 1 - i, false);
    for (let i = 0; i < 7; i++) setFn(size - 1 - i, 8, false);
    setFn(size - 8, 8, true); // Módulo Escuro fixo

    // Informação de Versão BCH(18,6) para v >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) {
        rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      }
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
    const ecBits = level === "M" ? 0 : 1; // M=00 (0), L=01 (1)
    const data = (ecBits << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    const bits = ((data << 10) | rem) ^ 0x5412;

    // Cópia 1 (ao redor do finder superior esquerdo)
    for (let i = 0; i <= 5; i++) modules[i][8] = (bits >>> i) & 1;
    modules[7][8] = (bits >>> 6) & 1;
    modules[8][8] = (bits >>> 7) & 1;
    modules[8][7] = (bits >>> 8) & 1;
    for (let i = 9; i < 15; i++) modules[8][14 - i] = (bits >>> i) & 1;

    // Cópia 2 (superior direito + inferior esquerdo)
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

    // Regra 1: sequências horizontais e verticais >= 5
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

    // Regra 2: blocos 2x2 da mesma cor
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // Regra 4: equilíbrio de módulos escuros vs claros
    const ratio = Math.abs((darkCount * 100) / (size * size) - 50);
    penalty += Math.floor(ratio / 5) * 10;

    return penalty;
  }

  /**
   * Gera a matriz binária QR Code (ISO/IEC 18004) para uma string qualquer.
   * Tenta Nível M primeiro (leitura super robusta em celulares); se ultrapassar
   * a capacidade da v26-M, cai automaticamente para Nível L (até ~1.368 bytes).
   */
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

    // 1. Constrói fluxo de bits no Modo Byte (0100)
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4);
    pushBits(utf8.length, chosenVersion <= 9 ? 8 : 16);
    for (let i = 0; i < utf8.length; i++) pushBits(utf8[i], 8);

    const maxBits = dataCw * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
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

    // 2. Divide em blocos + calcula Reed-Solomon + intercala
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

    // 3. Posiciona codewords em zigue-zague na matriz base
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

    // 4. Avalia as 8 Máscaras oficiais e escolhe a de menor penalidade
    let bestMask = 0;
    let bestPenalty = Infinity;
    let bestModules = null;

    for (let m = 0; m < 8; m++) {
      const cand = baseMods.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && applyMaskCond(m, r, c)) {
            cand[r][c] ^= 1;
          }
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

    return {
      ok: true,
      version: chosenVersion,
      level: chosenLevel,
      mask: bestMask,
      size,
      modules: bestModules
    };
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
        if (row[c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }

    return encoded;
  }

  /* --------------------------------------------------------------------------
     3. PROTOCOLO UNIFICADO DE PACOTES (`LA4:<TIPO>:<payload_b64url>`)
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
    const envelope = {
      v: 4,
      t: cleanType,
      d: payload || {}
    };
    return `${PROTOCOL_PREFIX}${cleanType}:${utf8ToB64Url(JSON.stringify(envelope))}`;
  }

  function decodePacket(rawString) {
    const text = String(rawString || "").trim();
    if (!text) throw new Error("Nenhum código informado.");

    // 1. Formato oficial v4.0 (`LA4:<TIPO>:<b64url>`)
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

    // 2. Retrocompatibilidade com códigos v3.0 (`LIVRO_ALMA:v3:<b64>`)
    if (text.startsWith(LEGACY_V3_PREFIX) || text.startsWith("LIVRO_ALMA:")) {
      const parts = text.split(":");
      const b64 = parts.slice(2).join(":").trim();
      const parsed = JSON.parse(b64UrlToUtf8(b64));
      return {
        protocol: "LEGACY_V3",
        type: "CHAR",
        meta: PACKET_TYPES.CHAR,
        data: parsed
      };
    }

    throw new Error("Código não reconhecido. Esperado formato LA4:... ou LIVRO_ALMA:v3:...");
  }

  /* --------------------------------------------------------------------------
     4. CONSTRUTORES DE PACOTES & DESPACHANTE EXTENSÍVEL
     -------------------------------------------------------------------------- */
  const customHandlers = {};

  function registerPacketHandler(type, handlerFn) {
    const clean = String(type || "").toUpperCase();
    if (clean && typeof handlerFn === "function") {
      customHandlers[clean] = handlerFn;
    }
  }

  function getStore() {
    return global.LIVRO_ALMA_STORE || null;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Monta um pacote enxuto de Cartão de Aliado (#28) ou Sincronização de Ficha (#16).
   */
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
    return encodePacket("TITL", {
      act: cfg.revoke ? "revoke" : "grant",
      id: cfg.id,
      name: cfg.name,
      tier: cfg.tier || "harpia",
      nature: cfg.nature || "recompensa",
      reason: String(cfg.reason || "").trim(),
      opt: cfg.chosenOption || null
    });
  }

  function buildTransferPacket(cfg) {
    return encodePacket("XFER", {
      from: cfg.from || "Aliado",
      coins: cfg.coins || null, // { pc, pp, pe, po, pl }
      items: Array.isArray(cfg.items) ? cfg.items : [],
      note: String(cfg.note || "").trim()
    });
  }

  /**
   * Processa automaticamente um pacote decodificado:
   * - Se um módulo de UI registrou um handler customizado (ex.: Loja interativa),
   *   chama o handler customizado;
   * - Caso contrário, aplica os handlers nativos embutidos no núcleo (Títulos,
   *   Cartas/Pistas, Contratos, Transferências, Baú de Espólio e Cartão de Aliado).
   */
  function dispatchPacket(packet) {
    if (!packet || !packet.type) return { ok: false, message: "Pacote inválido." };
    const store = getStore();
    const prof = store ? store.getActiveProfile() : null;

    if (typeof customHandlers[packet.type] === "function") {
      return customHandlers[packet.type](packet, prof);
    }

    const d = packet.data || {};

    // 1. Concessão ou Revogação de Título (#42) — dispara automaticamente Unlock Moment!
    if (packet.type === "TITL") {
      if (!prof) return { ok: false, message: "Crie ou selecione um personagem antes de receber um Título." };
      if (d.act === "revoke") {
        const ok = store.revokeTitle(d.id, d.reason);
        return {
          ok,
          message: ok ? `Título "${d.name || d.id}" revogado da sua Crônica.` : "Você não possuía este Título ativo."
        };
      }
      const res = store.grantTitle(d.id, {
        name: d.name,
        tier: d.tier,
        nature: d.nature,
        reason: d.reason,
        chosenOption: d.opt
      });
      return {
        ok: res.ok,
        message: res.ok ? `Título "${d.name || d.id}" recebido e registrado na sua Crônica!` : res.reason
      };
    }

    // 2. Carta / Pergaminho / Pista Manuscrita (#27) ou Contrato / Receita (#29)
    if (packet.type === "NOTE" || packet.type === "CONT") {
      if (!prof) return { ok: false, message: "Crie ou selecione um personagem para arquivar este documento." };
      const docEntry = {
        id: store.genId("doc"),
        kind: packet.type === "CONT" ? (d.kind || "contrato") : "carta",
        title: d.title || (packet.type === "CONT" ? "Contrato da Guilda" : "Pergaminho Misterioso"),
        author: d.author || "Desconhecido",
        body: d.body || d.text || "",
        reward: d.reward || "",
        receivedAt: store.nowShortBr(),
        day: store.getCampaign().time.day || 1
      };
      prof.chronicle.documents.unshift(docEntry);
      if (packet.type === "CONT" && d.addQuest !== false) {
        prof.chronicle.quests.unshift({
          id: store.genId("qst"),
          title: docEntry.title,
          status: "ativa",
          notes: `${docEntry.body}${docEntry.reward ? ` | Recompensa: ${docEntry.reward}` : ""}`,
          day: docEntry.day
        });
      }
      store.save("qr:document-received");
      store.emit("qr:document-received", { doc: docEntry });
      return { ok: true, message: `📜 "${docEntry.title}" arquivado no seu Diário & Crônica!` };
    }

    // 3. Transferência de Itens & Moedas entre Jogadores (#17) ou Baú de Espólio (#26)
    if (packet.type === "XFER" || packet.type === "LOOT") {
      if (!prof) return { ok: false, message: "Crie ou selecione um personagem para receber os itens/moedas." };
      const cur = prof.inventory.currencies;
      const summary = [];

      if (d.coins && typeof d.coins === "object") {
        ["pc", "pp", "pe", "po", "pl"].forEach((k) => {
          const val = Math.max(0, Math.floor(Number(d.coins[k]) || 0));
          if (val > 0) {
            cur[k] = (Number(cur[k]) || 0) + val;
            summary.push(`+${val} ${k.toUpperCase()}`);
          }
        });
      }

      if (Array.isArray(d.items) && d.items.length) {
        d.items.forEach((it) => {
          if (!it || !it.name) return;
          prof.inventory.items.unshift({
            id: store.genId("itm"),
            name: String(it.name),
            category: it.category || "quest",
            qty: Math.max(1, parseInt(it.qty, 10) || 1),
            weightKg: Number(it.weightKg) || 0,
            valuePo: Number(it.valuePo) || 0,
            containerId: "cont_mochila",
            desc: String(it.desc || (d.from ? `Recebido de ${d.from}` : "Espólio recebido via QR."))
          });
          summary.push(`${it.qty || 1}× ${it.name}`);
        });
      }

      store.save(`qr:${packet.type.toLowerCase()}-received`);
      store.emit("qr:loot-received", { type: packet.type, data: d, summary });
      return {
        ok: true,
        message: summary.length
          ? `${packet.type === "LOOT" ? "💰 Espólio coletado" : "🤝 Transferência recebida"}: ${summary.join(", ")}!`
          : "Pacote recebido sem itens ou moedas."
      };
    }

    // 4. Outros pacotes (ALLY, SHOP, TAVN, CHAR): emite evento para a UI abrir a visualização
    if (store) store.emit("qr:packet-received", { packet });
    return {
      ok: true,
      message: `${packet.meta.icon} Pacote "${packet.meta.label}" decodificado com sucesso!`
    };
  }

  /* --------------------------------------------------------------------------
     5. MODAIS REUTILIZÁVEIS (EXIBIR QR CODE & LEITOR DE CÂMERA + COLAR CÓDIGO)
     -------------------------------------------------------------------------- */
  let activeVideoStream = null;
  let scanLoopRaf = null;

  function stopCameraStream() {
    if (scanLoopRaf) {
      cancelAnimationFrame(scanLoopRaf);
      scanLoopRaf = null;
    }
    if (activeVideoStream) {
      try {
        activeVideoStream.getTracks().forEach((tr) => tr.stop());
      } catch (_) {}
      activeVideoStream = null;
    }
  }

  function ensureQrDisplayModal() {
    let modal = global.document && global.document.getElementById("qr-display-modal");
    if (modal) return modal;

    modal = global.document.createElement("div");
    modal.id = "qr-display-modal";
    modal.className = "modal-backdrop hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-card modal-sm">
        <div class="modal-header">
          <h3 id="qr-disp-title">📷 Código QR</h3>
          <button type="button" id="btn-close-qr-disp" class="btn btn-ink btn-sm">✕</button>
        </div>
        <div class="modal-body" style="text-align:center;">
          <div id="qr-disp-sub" class="muted-note" style="margin-bottom:0.55rem;"></div>
          <div id="qr-disp-canvas-wrap" style="display:inline-block; padding:10px; background:#fff; border-radius:10px; border:2px solid var(--gold); box-shadow:0 4px 16px rgba(0,0,0,0.22);">
            <canvas id="qr-disp-canvas" style="display:block; max-width:100%; height:auto;"></canvas>
          </div>
          <div id="qr-disp-fallback-warn" class="lock-notice hidden" style="margin-top:0.5rem; text-align:left;"></div>
          <div id="qr-disp-meta" class="muted-note" style="margin-top:0.45rem; font-size:0.78rem;"></div>
          <textarea id="qr-disp-code-text" rows="2" readonly style="margin-top:0.55rem; font-size:0.76rem; font-family:monospace;"></textarea>
          <div class="inline-controls wrap" style="margin-top:0.55rem; justify-content:center;">
            <button type="button" id="btn-qr-copy-code" class="btn btn-gold btn-sm">📋 Copiar Código</button>
            <button type="button" id="btn-qr-download-png" class="btn btn-ink btn-sm">⬇️ Salvar PNG</button>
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
    const modal = ensureQrDisplayModal();
    const codeStr = cfg.rawCode || encodePacket(cfg.type, cfg.payload);
    const metaInfo = PACKET_TYPES[cfg.type] || { icon: "📡", label: "Compartilhar" };

    modal.querySelector("#qr-disp-title").textContent = cfg.title || `${metaInfo.icon} ${metaInfo.label}`;
    modal.querySelector("#qr-disp-sub").textContent = cfg.subtitle || "Peça ao jogador para apontar a câmera pelo botão 📷 QR ou colar o código abaixo.";
    modal.querySelector("#qr-disp-code-text").value = codeStr;

    const canvasWrap = modal.querySelector("#qr-disp-canvas-wrap");
    const canvas = modal.querySelector("#qr-disp-canvas");
    const warnEl = modal.querySelector("#qr-disp-fallback-warn");
    const metaEl = modal.querySelector("#qr-disp-meta");

    const res = renderQrToCanvas(canvas, codeStr, { pixelSize: 280, level: cfg.level || "M" });
    if (res.ok) {
      canvasWrap.classList.remove("hidden");
      warnEl.classList.add("hidden");
      metaEl.textContent = `QR Versão ${res.version} • Nível ${res.level} • ${codeStr.length} caracteres`;
    } else {
      canvasWrap.classList.add("hidden");
      warnEl.textContent = res.reason;
      warnEl.classList.remove("hidden");
      metaEl.textContent = `Pacote texto (${codeStr.length} caracteres) — pronto para copiar/colar!`;
    }

    modal.querySelector("#btn-qr-copy-code").onclick = async () => {
      const ta = modal.querySelector("#qr-disp-code-text");
      ta.select();
      try { if (navigator.clipboard) await navigator.clipboard.writeText(codeStr); } catch (_) {}
      const store = getStore();
      if (store) store.emit("ui:toast", { html: "📋 <strong>Código copiado!</strong>" });
    };

    const dlBtn = modal.querySelector("#btn-qr-download-png");
    dlBtn.disabled = !res.ok;
    dlBtn.onclick = () => {
      if (!res.ok) return;
      const a = global.document.createElement("a");
      a.download = `livro-alma-qr-${(cfg.type || "pacote").toLowerCase()}.png`;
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
    modal.className = "modal-backdrop hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h3 id="qr-scan-title">📷 Ler QR Code ou Colar Código (LA4)</h3>
          <button type="button" id="btn-close-qr-scan" class="btn btn-ink btn-sm">✕</button>
        </div>
        <div class="modal-body">
          <div id="qr-cam-section" class="parchment-box" style="text-align:center;">
            <video id="qr-cam-video" playsinline muted style="width:100%; max-height:240px; border-radius:8px; background:#120c08; display:none;"></video>
            <div id="qr-cam-status" class="muted-note">Aponte a câmera para qualquer QR Code do Livro da Alma (Título, Loja, Baú, Carta, Transferência ou Ficha).</div>
            <div class="inline-controls wrap" style="justify-content:center; margin-top:0.4rem;">
              <button type="button" id="btn-qr-start-cam" class="btn btn-wax btn-sm">📷 Ativar Câmera</button>
              <button type="button" id="btn-qr-stop-cam" class="btn btn-ink btn-sm hidden">⏹️ Parar Câmera</button>
              <button type="button" id="btn-qr-from-file" class="btn btn-gold btn-sm">🖼️ Ler de Imagem/Print</button>
              <input type="file" id="inp-qr-from-file" accept="image/*" class="hidden">
            </div>
          </div>

          <div class="parchment-box" style="margin-top:0.6rem;">
            <div class="mini-label">📋 Plano B — Colar Código Texto (LA4:... ou LIVRO_ALMA:v3:...)</div>
            <textarea id="qr-scan-paste" rows="3" placeholder="Cole aqui o código enviado no WhatsApp/Discord..." style="margin-top:0.25rem; font-family:monospace; font-size:0.8rem;"></textarea>
            <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.4rem;">
              <span id="qr-scan-feedback" class="muted-note"></span>
              <button type="button" id="btn-qr-apply-paste" class="btn btn-emerald btn-sm">✅ Ler &amp; Aplicar</button>
            </div>
          </div>
        </div>
      </div>
    `;
    global.document.body.appendChild(modal);

    const close = () => {
      stopCameraStream();
      modal.classList.add("hidden");
    };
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
      ? "Câmera compatível! Clique em Ativar Câmera ou cole um código abaixo."
      : "Seu navegador não possui leitor de câmera nativo (comum em PC/iOS antigo). Use o campo Colar Código abaixo!";

    const handleDetectedRaw = (rawText) => {
      try {
        const packet = decodePacket(rawText);
        stopCameraStream();
        modal.classList.add("hidden");

        let outcome;
        if (typeof opts.onPacket === "function") {
          outcome = opts.onPacket(packet);
        } else {
          outcome = dispatchPacket(packet);
        }

        const store = getStore();
        if (store && outcome && outcome.message) {
          store.emit("ui:toast", { html: esc(outcome.message) });
        }
        return true;
      } catch (err) {
        feedbackEl.textContent = `⚠️ ${err.message}`;
        return false;
      }
    };

    btnStart.onclick = async () => {
      if (!hasNativeDetector || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = "Câmera indisponível neste navegador/contexto (requer HTTPS ou localhost). Cole o código abaixo!";
        return;
      }
      try {
        statusEl.textContent = "Solicitando acesso à câmera traseira...";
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
      const file = e.target.files[0];
      inpFile.value = "";
      if (!file) return;
      if (!hasNativeDetector) {
        feedbackEl.textContent = "⚠️ Leitura de imagem requer suporte a BarcodeDetector; cole o código texto.";
        return;
      }
      try {
        const bitmap = await createImageBitmap(file);
        const detector = new global.BarcodeDetector({ formats: ["qr_code"] });
        const codes = await detector.detect(bitmap);
        if (codes && codes.length && codes[0].rawValue) {
          handleDetectedRaw(codes[0].rawValue);
        } else {
          feedbackEl.textContent = "⚠️ Nenhum QR Code reconhecido nessa imagem.";
        }
      } catch (err) {
        feedbackEl.textContent = `⚠️ Falha ao ler imagem: ${err.message}`;
      }
    };

    modal.querySelector("#btn-qr-apply-paste").onclick = () => {
      handleDetectedRaw(pasteEl.value);
    };

    modal.classList.remove("hidden");
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA DO MOTOR QR (LIVRO_ALMA_QR)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_QR = {
    PROTOCOL_PREFIX,
    PACKET_TYPES,

    // Codificador ISO/IEC 18004 Offline
    encodeQrMatrix,
    renderQrToCanvas,

    // Protocolo LA4
    encodePacket,
    decodePacket,
    registerPacketHandler,
    dispatchPacket,

    // Construtores Rápidos
    buildAllyCardPacket,
    buildTitlePacket,
    buildTransferPacket,

    // Modais Prontos
    showQrModal,
    openScannerModal,
    stopCameraStream
  };
})(window);