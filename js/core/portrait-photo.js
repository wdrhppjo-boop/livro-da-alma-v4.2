/* ============================================================================
   LIVRO DA ALMA v8.0.0 — LOTE 1, ENTREGA 1.1: IMPORTADOR, RECORTE CIRCULAR &
   ARMAZENAMENTO HÍBRIDO DE FOTO DO PERSONAGEM (PORTRAIT PHOTO ENGINE)
   Arquivo: js/core/portrait-photo.js
   Exportação Global: window.LIVRO_ALMA_PORTRAIT_PHOTO
   Persistência:
     - Cópia portátil 256×256 (WebP/JPEG leve ~12–28 KB) em
       `prof.appearance.customPortraitDataUrl` (viaja no Backup .json)
     - Cópia nítida 512×512 em IndexedDB (`livro_alma_portraits_v8`)
     - Leitura compatível com campos legados de backups antigos
   ============================================================================ */

(function (global) {
  "use strict";

  const IDB_NAME = "livro_alma_portraits_v8";
  const IDB_VERSION = 1;
  const IDB_STORE = "portraits";

  const PORTABLE_SIZE = 256;
  const HD_SIZE = 512;
  const MAX_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB limite bruto de leitura local
  const DATA_URL_RX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i;

  const hdMemCache = new Map();
  let idbPromise = null;

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore() { return global.LIVRO_ALMA_STORE || null; }
  function getShell() { return global.LIVRO_ALMA_SHELL || null; }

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

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function isValidImageDataUrl(val) {
    return typeof val === "string" && DATA_URL_RX.test(val.trim());
  }

  function ensureAppearance(prof) {
    if (!prof || typeof prof !== "object") return null;
    if (!prof.appearance || typeof prof.appearance !== "object") prof.appearance = {};
    return prof.appearance;
  }

  function encodeCanvasBest(canvas, quality) {
    const q = typeof quality === "number" ? quality : 0.84;
    try {
      const webp = canvas.toDataURL("image/webp", q);
      if (webp && webp.startsWith("data:image/webp")) return webp;
    } catch (_) {}
    try {
      // Fundo sépia escuro evita borda preta em PNGs transparentes convertidos p/ JPEG
      const tmp = global.document.createElement("canvas");
      tmp.width = canvas.width;
      tmp.height = canvas.height;
      const tctx = tmp.getContext("2d");
      tctx.fillStyle = "#2c1e14";
      tctx.fillRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(canvas, 0, 0);
      return tmp.toDataURL("image/jpeg", q);
    } catch (_) {
      return canvas.toDataURL("image/png");
    }
  }

  /* --------------------------------------------------------------------------
     2. ARMAZENAMENTO INDEXEDDB (CÓPIA HD 512×512 COM FALLBACK SILENCIOSO)
     -------------------------------------------------------------------------- */
  function openIdb() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      try {
        if (!global.indexedDB || typeof global.indexedDB.open !== "function") {
          resolve(null);
          return;
        }
        const req = global.indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: "profileId" });
          }
        };
        req.onsuccess = (ev) => resolve(ev.target.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return idbPromise;
  }

  async function idbPutPortrait(profileId, hdDataUrl) {
    if (!profileId || !isValidImageDataUrl(hdDataUrl)) return false;
    hdMemCache.set(profileId, hdDataUrl);
    const db = await openIdb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put({
          profileId: String(profileId),
          dataUrl: hdDataUrl,
          updatedAt: Date.now()
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function idbGetPortrait(profileId) {
    if (!profileId) return "";
    const key = String(profileId);
    if (hdMemCache.has(key)) return hdMemCache.get(key) || "";
    const db = await openIdb();
    if (!db) return "";
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => {
          const val = req.result && isValidImageDataUrl(req.result.dataUrl) ? req.result.dataUrl : "";
          if (val) hdMemCache.set(key, val);
          resolve(val);
        };
        req.onerror = () => resolve("");
      } catch (_) {
        resolve("");
      }
    });
  }

  async function idbDeletePortrait(profileId) {
    if (!profileId) return false;
    const key = String(profileId);
    hdMemCache.delete(key);
    const db = await openIdb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. LEITURA COMPATÍVEL (NOVO PADRÃO v8.0 + CAMPOS LEGADOS)
     -------------------------------------------------------------------------- */
  function getPhotoUrl(prof) {
    if (!prof || typeof prof !== "object") return "";
    const ap = prof.appearance || {};
    const ch = prof.character || {};
    const candidates = [
      ap.customPortraitDataUrl,
      ap.photoDataUrl,
      ap.portraitDataUrl,
      ap.avatarDataUrl,
      ap.portrait,
      ap.photo,
      ap.avatar,
      ch.customPortraitDataUrl,
      ch.photoDataUrl,
      ch.portraitDataUrl,
      ch.avatarDataUrl,
      ch.portrait,
      ch.photo,
      ch.avatar,
      prof.portraitDataUrl,
      prof.photoDataUrl,
      prof.avatar
    ];
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (isValidImageDataUrl(c)) return c.trim();
    }
    return "";
  }

  function hasCustomPhoto(prof) {
    return Boolean(getPhotoUrl(prof));
  }

  async function getHdPhotoUrl(prof) {
    if (!prof) return "";
    const idbVal = prof.id ? await idbGetPortrait(prof.id) : "";
    if (isValidImageDataUrl(idbVal)) return idbVal;
    return getPhotoUrl(prof);
  }

  function setPhotoData(prof, portableDataUrl, hdDataUrl, opts) {
    const st = getStore();
    const ap = ensureAppearance(prof);
    if (!ap || !isValidImageDataUrl(portableDataUrl)) return false;

    ap.customPortraitDataUrl = portableDataUrl;
    ap.portraitSource = "photo";
    ap.portraitUpdatedAt = new Date().toISOString();

    if (prof.id && isValidImageDataUrl(hdDataUrl || portableDataUrl)) {
      idbPutPortrait(prof.id, hdDataUrl || portableDataUrl);
    }

    if (st) {
      if (typeof st.save === "function") st.save("portrait:photo-set");
      if (typeof st.emit === "function") st.emit("profile:portrait-changed", { profileId: prof.id || null, source: "photo" });
    }

    if (!(opts && opts.silent)) {
      playSfx("unlock");
      toast(`🖼️ Foto de <strong>${esc((prof.character && prof.character.name) || "personagem")}</strong> aplicada ao Grimório!`);
    }
    return true;
  }

  function clearPhoto(prof, opts) {
    const st = getStore();
    const ap = ensureAppearance(prof);
    if (!ap) return false;

    delete ap.customPortraitDataUrl;
    delete ap.photoDataUrl;
    delete ap.portraitDataUrl;
    delete ap.avatarDataUrl;
    delete ap.photo;
    delete ap.portrait;
    delete ap.avatar;
    ap.portraitSource = "procedural";
    ap.portraitUpdatedAt = new Date().toISOString();

    // Limpa também possíveis chaves legadas em character para o fallback voltar limpo
    if (prof.character && typeof prof.character === "object") {
      delete prof.character.customPortraitDataUrl;
      delete prof.character.photoDataUrl;
      delete prof.character.portraitDataUrl;
      delete prof.character.avatarDataUrl;
      delete prof.character.photo;
      delete prof.character.portrait;
      delete prof.character.avatar;
    }

    if (prof.id) idbDeletePortrait(prof.id);

    if (st) {
      if (typeof st.save === "function") st.save("portrait:photo-removed");
      if (typeof st.emit === "function") st.emit("profile:portrait-changed", { profileId: prof.id || null, source: "procedural" });
    }

    if (!(opts && opts.silent)) {
      playSfx("click");
      toast("🎨 Foto removida — usando retrato procedural HiDPI.");
    }
    return true;
  }

  function duplicatePhotoForProfile(sourceProf, targetProfileId) {
    if (!sourceProf || !targetProfileId) return;
    const key = sourceProf.id ? String(sourceProf.id) : "";
    if (key && hdMemCache.has(key)) {
      idbPutPortrait(targetProfileId, hdMemCache.get(key));
    } else {
      idbGetPortrait(key).then((val) => {
        if (val) idbPutPortrait(targetProfileId, val);
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. COMPONENTES HTML PRONTOS (ARO DUPLO DOURADO + BOTÃO DE LÁPIS)
     -------------------------------------------------------------------------- */
  function renderHeroAvatarHtml(prof, opts) {
    const o = opts || {};
    const size = Math.max(28, parseInt(o.size, 10) || 88);
    const photoUrl = getPhotoUrl(prof);
    const heroName = esc((prof && prof.character && prof.character.name) || "Herói");
    const extraCls = o.className ? ` ${esc(o.className)}` : "";
    const showEdit = Boolean(o.showEditBadge);
    const editTitle = esc(o.editTitle || "Importar ou alterar foto do personagem");
    const actionAttr = o.actionAttr || 'data-la-open-photo="1"';

    const innerHtml = photoUrl
      ? `<img src="${photoUrl}" alt="Retrato de ${heroName}" class="la-avatar-img" draggable="false">`
      : (o.fallbackHtml || `<span class="la-avatar-placeholder">🧙</span>`);

    const badgeSize = Math.max(20, Math.min(30, Math.round(size * 0.28)));
    const editHtml = showEdit
      ? `<button type="button" class="la-avatar-edit-btn no-glossary" ${actionAttr} title="${editTitle}" aria-label="${editTitle}" style="width:${badgeSize}px; height:${badgeSize}px; font-size:${Math.max(10, Math.round(badgeSize * 0.48))}px;">✎</button>`
      : "";

    return `
      <div class="la-avatar-wrap${extraCls}" style="width:${size}px; height:${size}px;">
        <div class="la-avatar-ring"${o.clickableFrame ? ` ${actionAttr} role="button" tabindex="0" title="${editTitle}"` : ""}>
          <div class="la-avatar-inner">
            ${innerHtml}
          </div>
        </div>
        ${editHtml}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     5. MODAL INTERATIVO DE IMPORTAÇÃO & RECORTE CIRCULAR (ARRASTAR / ZOOM / 90°)
     -------------------------------------------------------------------------- */
  function loadImageFromSrc(src) {
    return new Promise((resolve, reject) => {
      const img = new global.Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Não foi possível ler a imagem selecionada."));
      img.src = src;
    });
  }

  function renderCroppedCanvas(img, state, outSize, clipCircle) {
    const cv = global.document.createElement("canvas");
    cv.width = outSize;
    cv.height = outSize;
    const ctx = cv.getContext("2d");
    if (!ctx) return cv;

    ctx.clearRect(0, 0, outSize, outSize);
    ctx.imageSmoothingEnabled = true;
    try { ctx.imageSmoothingQuality = "high"; } catch (_) {}

    if (clipCircle) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(outSize / 2, outSize / 2, outSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
    }

    // Fundo quente sutil para fotos com transparência
    ctx.fillStyle = "#e8dcc3";
    ctx.fillRect(0, 0, outSize, outSize);

    const rot = ((state.rotation % 360) + 360) % 360;
    const isQuarterTurn = rot === 90 || rot === 270;
    const srcW = isQuarterTurn ? img.naturalHeight : img.naturalWidth;
    const srcH = isQuarterTurn ? img.naturalWidth : img.naturalHeight;

    const baseScale = Math.max(outSize / Math.max(1, srcW), outSize / Math.max(1, srcH));
    const scale = baseScale * state.zoom;

    ctx.translate(outSize / 2 + state.offsetX * outSize, outSize / 2 + state.offsetY * outSize);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

    if (clipCircle) ctx.restore();
    return cv;
  }

  function clampOffsets(img, state) {
    const rot = ((state.rotation % 360) + 360) % 360;
    const isQuarterTurn = rot === 90 || rot === 270;
    const srcW = isQuarterTurn ? img.naturalHeight : img.naturalWidth;
    const srcH = isQuarterTurn ? img.naturalWidth : img.naturalHeight;
    const baseScale = Math.max(1 / Math.max(1, srcW), 1 / Math.max(1, srcH));
    const drawW = srcW * baseScale * state.zoom;
    const drawH = srcH * baseScale * state.zoom;
    const maxX = Math.max(0, (drawW - 1) / 2);
    const maxY = Math.max(0, (drawH - 1) / 2);
    state.offsetX = Math.max(-maxX, Math.min(maxX, state.offsetX));
    state.offsetY = Math.max(-maxY, Math.min(maxY, state.offsetY));
  }

  function openPhotoImportModal(prof, opts) {
    const sh = getShell();
    const st = getStore();
    const targetProf = prof || (st && typeof st.getActiveProfile === "function" ? st.getActiveProfile() : null);
    if (!sh || !targetProf) {
      toast("⚠️ Selecione ou crie um personagem primeiro.");
      return;
    }

    const o = opts || {};
    const heroName = (targetProf.character && targetProf.character.name) || "Herói";
    const existingUrl = getPhotoUrl(targetProf);

    const cropState = {
      img: null,
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      rotation: 0,
      dragging: false,
      dragStartX: 0,
      dragStartY: 0,
      startOffX: 0,
      startOffY: 0
    };

    const html = `
      <div class="la-photo-modal no-glossary">
        <p class="la-photo-hint">
          Importe uma ilustração ou foto do seu personagem (PNG, JPG ou WebP). Arraste para enquadrar dentro do aro dourado, ajuste o zoom e salve — a imagem é reduzida localmente e acompanha o <strong>Backup (.json)</strong>.
        </p>

        <div class="la-photo-stage-wrap">
          <div id="la-photo-dropzone" class="la-photo-dropzone" title="Clique ou arraste uma imagem aqui">
            <canvas id="la-photo-crop-cv" width="320" height="320" class="la-photo-crop-cv"></canvas>
            <div class="la-photo-ring-overlay" aria-hidden="true"></div>
            <div id="la-photo-empty" class="la-photo-empty${existingUrl ? " hidden" : ""}">
              <span style="font-size:2rem;">🖼️</span>
              <strong>Solte uma foto aqui</strong>
              <small>ou toque em “Escolher Arquivo”</small>
            </div>
          </div>
        </div>

        <div class="la-photo-controls">
          <input type="file" id="la-photo-file-inp" accept="image/png,image/jpeg,image/webp,image/gif" class="hidden">
          <div class="inline-controls wrap" style="justify-content:center; gap:0.4rem;">
            <button type="button" id="btn-la-photo-pick" class="btn btn-gold btn-sm">📁 Escolher Arquivo</button>
            <button type="button" id="btn-la-photo-rot" class="btn btn-ink btn-sm" disabled>↻ Girar 90°</button>
            <button type="button" id="btn-la-photo-center" class="btn btn-ink btn-sm" disabled>◎ Centralizar</button>
          </div>

          <label class="la-photo-zoom-row" for="la-photo-zoom-rng">
            <span>🔍 Zoom</span>
            <input type="range" id="la-photo-zoom-rng" min="1" max="3.5" step="0.02" value="1" disabled>
            <strong id="la-photo-zoom-lbl">1,00×</strong>
          </label>
          <div class="muted-note" style="font-size:0.73rem; text-align:center;">Dica: você também pode colar uma imagem com <strong>Ctrl+V</strong>.</div>
        </div>

        <div class="la-photo-footer">
          ${existingUrl ? `<button type="button" id="btn-la-photo-remove" class="btn btn-wax btn-sm">🗑️ Remover Foto</button>` : `<span></span>`}
          <div class="inline-controls wrap">
            <button type="button" id="btn-la-photo-cancel" class="btn btn-ink btn-sm">Cancelar</button>
            <button type="button" id="btn-la-photo-save" class="btn btn-emerald" disabled>💾 Aplicar Retrato</button>
          </div>
        </div>
      </div>
    `;

    const body = sh.openDialog(`🖼️ Retrato de ${heroName}`, html, "modal-md");
    if (!body) return;

    const dropzone = body.querySelector("#la-photo-dropzone");
    const cv = body.querySelector("#la-photo-crop-cv");
    const ctx = cv.getContext("2d");
    const emptyHint = body.querySelector("#la-photo-empty");
    const fileInp = body.querySelector("#la-photo-file-inp");
    const btnPick = body.querySelector("#btn-la-photo-pick");
    const btnRot = body.querySelector("#btn-la-photo-rot");
    const btnCenter = body.querySelector("#btn-la-photo-center");
    const zoomRng = body.querySelector("#la-photo-zoom-rng");
    const zoomLbl = body.querySelector("#la-photo-zoom-lbl");
    const btnRemove = body.querySelector("#btn-la-photo-remove");
    const btnCancel = body.querySelector("#btn-la-photo-cancel");
    const btnSave = body.querySelector("#btn-la-photo-save");

    function setControlsEnabled(on) {
      btnRot.disabled = !on;
      btnCenter.disabled = !on;
      zoomRng.disabled = !on;
      btnSave.disabled = !on;
    }

    function drawPreview() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (!cropState.img) {
        ctx.fillStyle = "#efe5cf";
        ctx.fillRect(0, 0, cv.width, cv.height);
        return;
      }
      clampOffsets(cropState.img, cropState);
      const rendered = renderCroppedCanvas(cropState.img, cropState, cv.width, false);
      ctx.drawImage(rendered, 0, 0);
      if (zoomLbl) zoomLbl.textContent = `${cropState.zoom.toFixed(2).replace(".", ",")}×`;
    }

    async function acceptSourceUrl(src, isInitialLoad) {
      try {
        const img = await loadImageFromSrc(src);
        cropState.img = img;
        cropState.zoom = 1;
        cropState.offsetX = 0;
        cropState.offsetY = 0;
        cropState.rotation = 0;
        zoomRng.value = "1";
        emptyHint.classList.add("hidden");
        setControlsEnabled(true);
        drawPreview();
        if (!isInitialLoad) playSfx("page");
      } catch (err) {
        if (!isInitialLoad) {
          playSfx("jam");
          toast(`⚠️ ${esc(err.message || "Falha ao carregar imagem.")}`);
        }
      }
    }

    function handleFile(file) {
      if (!file) return;
      if (!/^image\//i.test(file.type || "")) {
        playSfx("jam");
        toast("⚠️ Selecione um arquivo de imagem válido (PNG, JPG, WebP ou GIF).");
        return;
      }
      if (file.size > MAX_INPUT_BYTES) {
        playSfx("jam");
        toast("⚠️ Imagem grande demais (máx. 15 MB).");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => acceptSourceUrl(ev.target.result, false);
      reader.onerror = () => {
        playSfx("jam");
        toast("⚠️ Erro ao ler o arquivo selecionado.");
      };
      reader.readAsDataURL(file);
    }

    if (existingUrl) {
      getHdPhotoUrl(targetProf).then((url) => {
        if (url) acceptSourceUrl(url, true);
      });
    } else {
      drawPreview();
    }

    btnPick.onclick = () => fileInp.click();
    fileInp.onchange = (e) => {
      if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
      e.target.value = "";
    };

    emptyHint.onclick = () => fileInp.click();

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    // Colar imagem da área de transferência (Ctrl+V) enquanto o modal está aberto
    const onPaste = (e) => {
      if (!body.isConnected || !body.closest("#app-modal-backdrop:not(.hidden)")) {
        global.document.removeEventListener("paste", onPaste);
        return;
      }
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) {
            e.preventDefault();
            handleFile(f);
            break;
          }
        }
      }
    };
    global.document.addEventListener("paste", onPaste);

    // Arrastar (Mouse & Toque) dentro do recorte
    cv.addEventListener("pointerdown", (e) => {
      if (!cropState.img) return;
      cropState.dragging = true;
      cropState.dragStartX = e.clientX;
      cropState.dragStartY = e.clientY;
      cropState.startOffX = cropState.offsetX;
      cropState.startOffY = cropState.offsetY;
      try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    });

    cv.addEventListener("pointermove", (e) => {
      if (!cropState.dragging || !cropState.img) return;
      const rect = cv.getBoundingClientRect();
      const span = Math.max(120, rect.width || 240);
      cropState.offsetX = cropState.startOffX + (e.clientX - cropState.dragStartX) / span;
      cropState.offsetY = cropState.startOffY + (e.clientY - cropState.dragStartY) / span;
      drawPreview();
    });

    const endDrag = () => { cropState.dragging = false; };
    cv.addEventListener("pointerup", endDrag);
    cv.addEventListener("pointercancel", endDrag);

    cv.addEventListener("wheel", (e) => {
      if (!cropState.img) return;
      e.preventDefault();
      const next = Math.max(1, Math.min(3.5, cropState.zoom + (e.deltaY < 0 ? 0.1 : -0.1)));
      cropState.zoom = next;
      zoomRng.value = String(next);
      drawPreview();
    }, { passive: false });

    zoomRng.oninput = (e) => {
      cropState.zoom = Math.max(1, Math.min(3.5, parseFloat(e.target.value) || 1));
      drawPreview();
    };

    btnRot.onclick = () => {
      if (!cropState.img) return;
      cropState.rotation = (cropState.rotation + 90) % 360;
      cropState.offsetX = 0;
      cropState.offsetY = 0;
      playSfx("click");
      drawPreview();
    };

    btnCenter.onclick = () => {
      if (!cropState.img) return;
      cropState.zoom = 1;
      cropState.offsetX = 0;
      cropState.offsetY = 0;
      zoomRng.value = "1";
      playSfx("click");
      drawPreview();
    };

    if (btnRemove) {
      btnRemove.onclick = () => {
        global.document.removeEventListener("paste", onPaste);
        clearPhoto(targetProf);
        sh.closeDialog();
        if (typeof o.onChanged === "function") o.onChanged({ source: "procedural" });
        else if (typeof sh.renderAll === "function") sh.renderAll();
      };
    }

    btnCancel.onclick = () => {
      global.document.removeEventListener("paste", onPaste);
      sh.closeDialog();
    };

    btnSave.onclick = () => {
      if (!cropState.img) return;
      const portableCv = renderCroppedCanvas(cropState.img, cropState, PORTABLE_SIZE, true);
      const hdCv = renderCroppedCanvas(cropState.img, cropState, HD_SIZE, true);

      const portableUrl = encodeCanvasBest(portableCv, 0.80);
      const hdUrl = encodeCanvasBest(hdCv, 0.88);

      global.document.removeEventListener("paste", onPaste);
      setPhotoData(targetProf, portableUrl, hdUrl);
      sh.closeDialog();
      if (typeof o.onChanged === "function") o.onChanged({ source: "photo", url: portableUrl });
      else if (typeof sh.renderAll === "function") sh.renderAll();
    };
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_PORTRAIT_PHOTO = {
    VERSION: "8.0.0",
    PORTABLE_SIZE,
    HD_SIZE,
    getPhotoUrl,
    getHdPhotoUrl,
    hasCustomPhoto,
    setPhotoData,
    clearPhoto,
    duplicatePhotoForProfile,
    renderHeroAvatarHtml,
    openPhotoImportModal
  };
})(window);
