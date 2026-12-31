/* ============================================================================
   LIVRO DA ALMA v8.12 — SINCRONIZAÇÃO EM PASTA DO GOOGLE DRIVE
   Arquivo: js/core/drive-sync-engine.js
   Exportação Global: window.LIVRO_ALMA_DRIVE
   Recursos:
     - Usa pasta dedicada "Livro da Alma" no Google Drive da conta conectada
       (escopo mínimo `drive.file` — acessa apenas arquivos criados pelo app)
     - Botão oficial "Entrar com o Google" (gsi-material-button)
     - Zero dados falsos quando desconectado
     - Diálogo de confirmação explícita ANTES de toda gravação, sobrescrita,
       restauração ou exclusão no Google Drive
   ============================================================================ */

(function (global) {
  "use strict";

  const FOLDER_NAME = "Livro da Alma";
  const DEFAULT_SYNC_FILENAME = "livro-da-alma-backup.json";
  const DRIVE_API = "https://www.googleapis.com/drive/v3/files";
  const DRIVE_UPLOAD_API = "https://www.googleapis.com/upload/drive/v3/files";

  const state = {
    folderId: null,
    files: [],
    loading: false,
    error: null,
    lastSyncLabel: ""
  };

  function getBridge() { return global.LIVRO_ALMA_FIREBASE_BRIDGE || null; }
  function getStore()  { return global.LIVRO_ALMA_STORE || null; }
  function getShell()  { return global.LIVRO_ALMA_SHELL || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function formatDateBr(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("pt-BR", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
    } catch (_) {
      return String(iso);
    }
  }

  function formatBytes(b) {
    const n = Number(b) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  /* --------------------------------------------------------------------------
     1. CLIENTE GOOGLE DRIVE REST v3 (TOKEN EM MEMÓRIA SOMENTE)
     -------------------------------------------------------------------------- */
  async function driveFetch(url, options) {
    const bridge = getBridge();
    const token = bridge && typeof bridge.getAccessToken === "function" ? bridge.getAccessToken() : null;
    if (!token) {
      throw new Error("AUTH_REQUIRED");
    }
    const opts = Object.assign({}, options || {});
    opts.headers = Object.assign({ Authorization: `Bearer ${token}` }, opts.headers || {});

    const res = await fetch(url, opts);
    if (res.status === 401) {
      if (bridge && typeof bridge.clearAccessToken === "function") bridge.clearAccessToken();
      state.folderId = null;
      throw new Error("TOKEN_EXPIRED");
    }
    if (!res.ok) {
      let detail = `Erro HTTP ${res.status}`;
      let rawReason = "";
      try {
        const errJson = await res.json();
        if (errJson && errJson.error) {
          if (errJson.error.message) detail = errJson.error.message;
          if (Array.isArray(errJson.error.errors) && errJson.error.errors[0] && errJson.error.errors[0].reason) {
            rawReason = String(errJson.error.errors[0].reason);
          }
          if (Array.isArray(errJson.error.details)) {
            const detStr = JSON.stringify(errJson.error.details);
            if (detStr.includes("ACCESS_TOKEN_SCOPE_INSUFFICIENT")) rawReason = "ACCESS_TOKEN_SCOPE_INSUFFICIENT";
          }
        }
      } catch (_) {}
      const lowDetail = String(detail || "").toLowerCase();
      if (
        res.status === 403 &&
        (lowDetail.includes("insufficient authentication scopes") ||
         lowDetail.includes("insufficient permission") ||
         rawReason === "ACCESS_TOKEN_SCOPE_INSUFFICIENT" ||
         rawReason === "insufficientPermissions")
      ) {
        if (bridge && typeof bridge.clearAccessToken === "function") bridge.clearAccessToken();
        state.folderId = null;
        throw new Error("SCOPE_MISSING");
      }
      throw new Error(detail);
    }
    return res;
  }

  async function ensureAppFolder() {
    if (state.folderId) return state.folderId;
    const q = encodeURIComponent(`name='${FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
    const res = await driveFetch(`${DRIVE_API}?q=${q}&fields=files(id,name)&spaces=drive`);
    const data = await res.json();
    if (data && Array.isArray(data.files) && data.files.length > 0) {
      state.folderId = data.files[0].id;
      return state.folderId;
    }

    // Cria a pasta dedicada "Livro da Alma"
    const createRes = await driveFetch(`${DRIVE_API}?fields=id,name`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: FOLDER_NAME,
        mimeType: "application/vnd.google-apps.folder"
      })
    });
    const created = await createRes.json();
    state.folderId = created.id;
    return state.folderId;
  }

  async function listBackups() {
    const folderId = await ensureAppFolder();
    const q = encodeURIComponent(`'${folderId}' in parents and trashed=false and mimeType='application/json'`);
    const res = await driveFetch(`${DRIVE_API}?q=${q}&fields=files(id,name,modifiedTime,size)&orderBy=modifiedTime desc&pageSize=20`);
    const data = await res.json();
    state.files = Array.isArray(data.files) ? data.files : [];
    return state.files;
  }

  async function uploadBackup(fileName, jsonString, existingFileId) {
    const folderId = await ensureAppFolder();
    const boundary = `la_drive_${Date.now().toString(36)}`;
    const metadata = existingFileId
      ? { name: fileName, mimeType: "application/json" }
      : { name: fileName, mimeType: "application/json", parents: [folderId] };

    const multipartBody = [
      `--${boundary}`,
      "Content-Type: application/json; charset=UTF-8",
      "",
      JSON.stringify(metadata),
      `--${boundary}`,
      "Content-Type: application/json; charset=UTF-8",
      "",
      jsonString,
      `--${boundary}--`
    ].join("\r\n");

    const url = existingFileId
      ? `${DRIVE_UPLOAD_API}/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=id,name,modifiedTime,size`
      : `${DRIVE_UPLOAD_API}?uploadType=multipart&fields=id,name,modifiedTime,size`;

    const res = await driveFetch(url, {
      method: existingFileId ? "PATCH" : "POST",
      headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
      body: multipartBody
    });
    const savedFile = await res.json();
    state.lastSyncLabel = formatDateBr(savedFile.modifiedTime || new Date().toISOString());
    await listBackups();
    return savedFile;
  }

  async function downloadBackup(fileId) {
    const res = await driveFetch(`${DRIVE_API}/${encodeURIComponent(fileId)}?alt=media`);
    return await res.text();
  }

  async function deleteBackup(fileId) {
    await driveFetch(`${DRIVE_API}/${encodeURIComponent(fileId)}`, { method: "DELETE" });
    await listBackups();
  }

  /* --------------------------------------------------------------------------
     2. CONFIRMAÇÃO EXPLÍCITA ANTES DE QUALQUER AÇÃO DE ESCRITA/RESTAURAÇÃO
     -------------------------------------------------------------------------- */
  function openConfirmActionModal(cfg, onConfirm) {
    const sh = getShell();
    if (!sh) return;
    const body = sh.openDialog(cfg.title || "Confirmar Ação no Google Drive", `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.6rem;">
        <div class="parchment-box" style="border-color:${cfg.danger ? "var(--la-wax)" : "var(--la-gold)"};">
          <p style="margin:0; font-size:0.86rem; line-height:1.48;">${cfg.messageHtml}</p>
        </div>
        <div class="inline-controls" style="justify-content:space-between;">
          <button type="button" id="btn-drv-conf-cancel" class="btn btn-ink btn-sm">Cancelar</button>
          <button type="button" id="btn-drv-conf-ok" class="btn ${cfg.danger ? "btn-wax" : "btn-gold"}">${esc(cfg.confirmLabel || "Confirmar")}</button>
        </div>
      </div>`, "modal-sm");

    if (!body) return;
    body.querySelector("#btn-drv-conf-cancel").onclick = () => {
      openDriveSyncModal();
    };
    body.querySelector("#btn-drv-conf-ok").onclick = async () => {
      const btn = body.querySelector("#btn-drv-conf-ok");
      if (btn) { btn.disabled = true; btn.textContent = "Processando..."; }
      try {
        await onConfirm();
      } catch (err) {
        handleDriveError(err);
      }
    };
  }

  function handleDriveError(err) {
    const code = err && err.code ? String(err.code) : "";
    const msg = err && err.message ? err.message : String(err || "Erro desconhecido");
    const low = `${code} ${msg}`.toLowerCase();
    const bridge = getBridge();
    if (msg === "CONFIG_NOT_FOUND" || low.includes("configuração do google drive não encontrada")) {
      state.error = "Arquivo firebase-applet-config.json não encontrado na raiz desta hospedagem. Verifique se o arquivo foi enviado junto com o index.html no repositório e recarregue a página.";
    } else if (low.includes("unauthorized-domain")) {
      const host = (typeof window !== "undefined" && window.location && window.location.hostname) ? window.location.hostname : "este domínio";
      const proj = bridge && typeof bridge.getProjectId === "function" && bridge.getProjectId() ? ` (projeto ${bridge.getProjectId()})` : "";
      state.error = `O domínio "${host}" ainda não está autorizado no Firebase Authentication${proj}. Adicione "${host}" em Firebase Console → Authentication → Configurações → Domínios autorizados.`;
    } else if (low.includes("popup-blocked")) {
      state.error = "O navegador bloqueou a janela de login do Google. Permita pop-ups para este site e tente novamente.";
    } else if (msg === "SCOPE_MISSING" || low.includes("insufficient authentication scopes")) {
      if (bridge && typeof bridge.clearAccessToken === "function") bridge.clearAccessToken();
      state.folderId = null;
      state.error = "Permissão do Google Drive não foi marcada na janela do Google. Clique novamente em 'Entrar com o Google' e marque a caixinha de acesso aos arquivos do Google Drive na tela de consentimento.";
    } else if (msg === "TOKEN_EXPIRED" || msg === "AUTH_REQUIRED") {
      state.error = "Sessão do Google Drive expirada ou desconectada. Clique em 'Entrar com o Google' para reconectar.";
    } else if (low.includes("popup-closed-by-user") || low.includes("cancelled-popup-request")) {
      state.error = "Janela de login fechada antes da conclusão.";
    } else {
      state.error = msg;
    }
    toast(`Google Drive: ${esc(state.error)}`, 6000);
    openDriveSyncModal();
  }

  /* --------------------------------------------------------------------------
     3. BOTÃO OFICIAL "ENTRAR COM O GOOGLE" (GSI BRANDING) & MODAL DE SYNC
     -------------------------------------------------------------------------- */
  function renderOfficialGoogleButtonHtml(id, labelText) {
    return `
      <button type="button" id="${esc(id)}" class="gsi-material-button">
        <div class="gsi-material-button-state"></div>
        <div class="gsi-material-button-content-wrapper">
          <div class="gsi-material-button-icon" aria-hidden="true">
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="display:block;">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              <path fill="none" d="M0 0h48v48H0z"></path>
            </svg>
          </div>
          <span class="gsi-material-button-contents">${esc(labelText || "Entrar com o Google")}</span>
        </div>
      </button>`;
  }

  function openDriveSyncModal() {
    const sh = getShell();
    const st = getStore();
    const bridge = getBridge();
    if (!sh || !st) return;

    const user = bridge && typeof bridge.getUserSummary === "function" ? bridge.getUserSummary() : null;
    const hasToken = Boolean(bridge && typeof bridge.getAccessToken === "function" && bridge.getAccessToken());
    const profileCount = (st.getAllProfiles() || []).length;

    const renderBody = (body) => {
      if (!body) return;

      if (!user || !hasToken) {
        body.innerHTML = `
          <div class="no-glossary la-drive-root">
            <div class="parchment-box" style="text-align:center; padding:1.15rem 1rem;">
              <div class="mini-label" style="margin-bottom:0.25rem;">Sincronização na Nuvem</div>
              <h3 style="margin:0 0 0.45rem;">Pasta "${esc(FOLDER_NAME)}" no Google Drive</h3>
              <p class="muted-note" style="font-size:0.84rem; max-width:460px; margin:0 auto 0.85rem;">
                Conecte sua conta Google para salvar e restaurar backups completos dos seus personagens, crônicas, cartas seladas e criações homebrew dentro de uma pasta própria chamada <strong>"${esc(FOLDER_NAME)}"</strong> no seu Google Drive.
              </p>
              ${user && !hasToken ? `
                <div class="la-smart-cond-box" style="text-align:left; margin-bottom:0.75rem;">
                  <strong>Conta detectada:</strong> ${esc(user.email || user.displayName)} — por segurança, o acesso ao Google Drive expira ao recarregar a página. Clique abaixo para autorizar esta sessão.
                </div>` : ""}
              ${state.error ? `<div class="la-smart-cond-box is-danger" style="text-align:left; margin-bottom:0.75rem;">${esc(state.error)}</div>` : ""}
              <div style="display:flex; justify-content:center;">
                ${renderOfficialGoogleButtonHtml("btn-drv-signin", user ? "Reconectar Google Drive" : "Entrar com o Google")}
              </div>
              <p class="muted-note" style="font-size:0.74rem; margin:0.75rem 0 0;">
                Permissão mínima (<code>drive.file</code>): o aplicativo enxerga e gerencia apenas os arquivos que ele próprio cria.
              </p>
            </div>
          </div>`;

        const signInBtn = body.querySelector("#btn-drv-signin");
        if (signInBtn) {
          signInBtn.onclick = async () => {
            if (!bridge) {
              toast("Módulo do Google Drive ainda carregando. Tente novamente em um instante.");
              return;
            }
            signInBtn.disabled = true;
            state.error = null;
            try {
              await bridge.signInWithDrive();
              state.loading = true;
              openDriveSyncModal();
              await listBackups();
              state.loading = false;
              playSfx("bloom");
              toast(`Conectado ao Google Drive! Pasta "${FOLDER_NAME}" pronta.`);
              openDriveSyncModal();
            } catch (err) {
              state.loading = false;
              handleDriveError(err);
            }
          };
        }
        return;
      }

      const existingMain = state.files.find((f) => f && f.name === DEFAULT_SYNC_FILENAME);

      body.innerHTML = `
        <div class="no-glossary la-drive-root" style="display:flex; flex-direction:column; gap:0.65rem;">
          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.25rem;">
              <div>
                <strong>${esc(user.displayName || "Conta Google Conectada")}</strong>
                <div class="muted-note" style="font-size:0.77rem;">${esc(user.email || "")} • Pasta: <strong>${esc(FOLDER_NAME)}</strong></div>
              </div>
              <div class="inline-controls" style="gap:0.3rem;">
                <button type="button" id="btn-drv-refresh" class="btn btn-ink btn-sm" ${state.loading ? "disabled" : ""}>Atualizar</button>
                <button type="button" id="btn-drv-signout" class="btn btn-ink btn-sm">Desconectar</button>
              </div>
            </div>
            ${state.lastSyncLabel ? `<div class="muted-note" style="font-size:0.75rem;">Último envio nesta sessão: ${esc(state.lastSyncLabel)}</div>` : ""}
          </div>

          ${state.error ? `<div class="la-smart-cond-box is-danger">${esc(state.error)}</div>` : ""}

          <div class="parchment-box">
            <div class="mini-label" style="margin-bottom:0.35rem;">Enviar Dados Atuais (${profileCount} personagem[ns])</div>
            <div class="inline-controls wrap" style="gap:0.45rem;">
              <button type="button" id="btn-drv-save-main" class="btn btn-gold btn-sm">
                ${existingMain ? "Atualizar Backup Principal na Pasta" : "Salvar Backup Principal na Pasta"}
              </button>
              <button type="button" id="btn-drv-save-snapshot" class="btn btn-ink btn-sm">
                Criar Novo Snapshot Datado
              </button>
            </div>
          </div>

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Backups na Pasta "${esc(FOLDER_NAME)}"</strong>
              <span class="badge badge-ink">${state.files.length} arquivo(s)</span>
            </div>
            ${state.loading ? `<p class="muted-note">Consultando pasta no Google Drive...</p>` : (
              state.files.length ? `
                <div class="la-drive-files-list">
                  ${state.files.map((f) => `
                    <div class="la-clk-row">
                      <div style="min-width:0; flex:1;">
                        <strong>${esc(f.name)}</strong>
                        <div class="muted-note" style="font-size:0.74rem;">${esc(formatDateBr(f.modifiedTime))} • ${esc(formatBytes(f.size))}</div>
                      </div>
                      <div class="inline-controls" style="gap:0.25rem;">
                        <button type="button" class="btn btn-emerald btn-sm" data-drv-restore="${esc(f.id)}" data-drv-name="${esc(f.name)}">Restaurar</button>
                        <button type="button" class="btn btn-ink btn-sm" data-drv-delete="${esc(f.id)}" data-drv-name="${esc(f.name)}" aria-label="Excluir ${esc(f.name)}">✕</button>
                      </div>
                    </div>`).join("")}
                </div>` : `
                <p class="muted-note" style="margin:0;">A pasta "${esc(FOLDER_NAME)}" ainda não possui backups. Clique em "Salvar Backup Principal" acima para enviar o primeiro.</p>`
            )}
          </div>
        </div>`;

      body.querySelector("#btn-drv-refresh").onclick = async () => {
        state.loading = true;
        state.error = null;
        renderBody(body);
        try {
          await listBackups();
        } catch (err) {
          handleDriveError(err);
          return;
        } finally {
          state.loading = false;
        }
        openDriveSyncModal();
      };

      body.querySelector("#btn-drv-signout").onclick = async () => {
        await bridge.signOutDrive();
        state.folderId = null;
        state.files = [];
        state.error = null;
        toast("Desconectado do Google Drive.");
        openDriveSyncModal();
      };

      body.querySelector("#btn-drv-save-main").onclick = () => {
        openConfirmActionModal({
          title: "Confirmar Envio ao Google Drive",
          confirmLabel: existingMain ? "Sobrescrever no Drive" : "Enviar para o Drive",
          messageHtml: existingMain
            ? `Deseja <strong>atualizar (sobrescrever)</strong> o arquivo <code>${esc(DEFAULT_SYNC_FILENAME)}</code> dentro da pasta <strong>"${esc(FOLDER_NAME)}"</strong> com seus ${profileCount} personagem(ns) e configurações atuais?`
            : `Deseja criar o arquivo <code>${esc(DEFAULT_SYNC_FILENAME)}</code> dentro da pasta <strong>"${esc(FOLDER_NAME)}"</strong> no seu Google Drive com seus ${profileCount} personagem(ns) atuais?`
        }, async () => {
          const payload = st.exportBackupJson();
          await uploadBackup(DEFAULT_SYNC_FILENAME, payload, existingMain ? existingMain.id : null);
          playSfx("bloom");
          toast("Backup sincronizado na pasta 'Livro da Alma' do Google Drive!");
          openDriveSyncModal();
        });
      };

      body.querySelector("#btn-drv-save-snapshot").onclick = () => {
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 16);
        const snapName = `livro-da-alma-${stamp}.json`;
        openConfirmActionModal({
          title: "Confirmar Novo Snapshot no Drive",
          confirmLabel: "Salvar Snapshot",
          messageHtml: `Deseja gravar um novo arquivo separado <code>${esc(snapName)}</code> na pasta <strong>"${esc(FOLDER_NAME)}"</strong> do seu Google Drive?`
        }, async () => {
          const payload = st.exportBackupJson();
          await uploadBackup(snapName, payload, null);
          playSfx("bloom");
          toast(`Snapshot "${esc(snapName)}" salvo no Google Drive!`);
          openDriveSyncModal();
        });
      };

      body.querySelectorAll("[data-drv-restore]").forEach((btn) => {
        btn.onclick = () => {
          const fid = btn.dataset.drvRestore;
          const fname = btn.dataset.drvName || "backup.json";
          openConfirmActionModal({
            title: "Confirmar Restauração do Google Drive",
            confirmLabel: "Restaurar Agora",
            danger: true,
            messageHtml: `Restaurar <code>${esc(fname)}</code> substituirá os personagens e dados locais deste aparelho pelo conteúdo salvo na nuvem. Deseja continuar?`
          }, async () => {
            const rawText = await downloadBackup(fid);
            const res = st.importBackupJson(rawText);
            if (!res || !res.ok) {
              throw new Error((res && res.reason) || "Arquivo de backup inválido.");
            }
            playSfx("ascension");
            sh.closeDialog();
            if (typeof sh.renderAll === "function") sh.renderAll();
            toast(`Backup <strong>${esc(fname)}</strong> restaurado com sucesso (${res.count || 0} perfil[is])!`, 4800);
          });
        };
      });

      body.querySelectorAll("[data-drv-delete]").forEach((btn) => {
        btn.onclick = () => {
          const fid = btn.dataset.drvDelete;
          const fname = btn.dataset.drvName || "backup.json";
          openConfirmActionModal({
            title: "Confirmar Exclusão no Google Drive",
            confirmLabel: "Excluir Arquivo",
            danger: true,
            messageHtml: `Deseja excluir permanentemente o arquivo <code>${esc(fname)}</code> da sua pasta <strong>"${esc(FOLDER_NAME)}"</strong> no Google Drive?`
          }, async () => {
            await deleteBackup(fid);
            toast(`Arquivo "${esc(fname)}" removido do Google Drive.`);
            openDriveSyncModal();
          });
        };
      });
    };

    const body = sh.openDialog("Sincronização — Google Drive", "", "modal-md");
    renderBody(body);
  }

  function getStatusSummary() {
    const bridge = getBridge();
    const user = bridge && typeof bridge.getUserSummary === "function" ? bridge.getUserSummary() : null;
    const hasToken = Boolean(bridge && typeof bridge.getAccessToken === "function" && bridge.getAccessToken());
    return {
      connected: Boolean(user && hasToken),
      signedInNeedsToken: Boolean(user && !hasToken),
      email: user ? user.email : "",
      folderName: FOLDER_NAME,
      fileCount: state.files.length
    };
  }

  global.LIVRO_ALMA_DRIVE = {
    FOLDER_NAME,
    openDriveSyncModal,
    getStatusSummary,
    listBackups
  };
})(typeof window !== "undefined" ? window : globalThis);
