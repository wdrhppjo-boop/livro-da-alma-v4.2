/* ============================================================================
   LIVRO DA ALMA v8.13 — PONTE ESM FIREBASE AUTH PARA GOOGLE DRIVE (drive.file)
   Arquivo: js/core/firebase-drive-bridge.mjs
   Segurança:
     - Escopo estritamente limitado a `https://www.googleapis.com/auth/drive.file`
     - Token OAuth mantido APENAS em memória JS (nunca em localStorage/sessionStorage)
     - Força tela de consentimento (`prompt: "consent select_account"`) + validação
       do escopo via tokeninfo para evitar erro "insufficient authentication scopes"
     - Limpo automaticamente no sign-out e em erros HTTP 401/403 de escopo
   ============================================================================ */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";

let authInstance = null;
let initPromise = null;
let currentUser = null;
let memoryAccessToken = null; // Somente em memória RAM — nunca persistido em Storage
let isSigningIn = false;

function notifyListeners() {
  try {
    window.dispatchEvent(new CustomEvent("livro-alma:drive-auth-changed", {
      detail: {
        user: currentUser ? {
          uid: currentUser.uid,
          displayName: currentUser.displayName || "",
          email: currentUser.email || "",
          photoURL: currentUser.photoURL || ""
        } : null,
        hasToken: Boolean(memoryAccessToken)
      }
    }));
  } catch (_) {}
}

async function ensureAuth() {
  if (authInstance) return authInstance;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const resp = await fetch("/firebase-applet-config.json", { cache: "no-store" });
    if (!resp.ok) {
      throw new Error("Configuração do Google Drive não encontrada neste ambiente.");
    }
    const cfg = await resp.json();
    const app = getApps().length ? getApps()[0] : initializeApp(cfg);
    authInstance = getAuth(app);

    onAuthStateChanged(authInstance, (user) => {
      if (isSigningIn) return;
      currentUser = user || null;
      if (!user) {
        memoryAccessToken = null;
      }
      notifyListeners();
    });

    return authInstance;
  })();

  return initPromise;
}

async function verifyDriveScope(accessToken) {
  if (!accessToken) return false;
  try {
    const resp = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`,
      { cache: "no-store" }
    );
    if (!resp.ok) return true; // Se tokeninfo estiver indisponível, deixa a chamada real do Drive validar
    const info = await resp.json();
    const scopeStr = String((info && info.scope) || "");
    if (!scopeStr) return false;
    return scopeStr.split(/\s+/).some((s) =>
      s === DRIVE_SCOPE || s === "https://www.googleapis.com/auth/drive"
    );
  } catch (_) {
    return true;
  }
}

async function signInWithDrive() {
  const auth = await ensureAuth();
  const provider = new GoogleAuthProvider();
  provider.addScope(DRIVE_SCOPE);
  provider.setCustomParameters({
    prompt: "consent select_account",
    include_granted_scopes: "true"
  });

  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = (credential && credential.accessToken) || null;
    currentUser = result.user || auth.currentUser || null;

    if (!token) {
      memoryAccessToken = null;
      notifyListeners();
      throw new Error("Não foi possível obter a permissão temporária do Google Drive. Tente novamente.");
    }

    const hasDriveScope = await verifyDriveScope(token);
    if (!hasDriveScope) {
      memoryAccessToken = null;
      notifyListeners();
      throw new Error("SCOPE_MISSING");
    }

    memoryAccessToken = token;
    notifyListeners();

    return {
      user: currentUser ? {
        uid: currentUser.uid,
        displayName: currentUser.displayName || "",
        email: currentUser.email || "",
        photoURL: currentUser.photoURL || ""
      } : null,
      accessToken: memoryAccessToken
    };
  } finally {
    isSigningIn = false;
  }
}

async function signOutDrive() {
  memoryAccessToken = null;
  currentUser = null;
  if (authInstance) {
    await signOut(authInstance);
  }
  notifyListeners();
}

function getAccessToken() {
  return memoryAccessToken;
}

function clearAccessToken() {
  memoryAccessToken = null;
  notifyListeners();
}

function getUserSummary() {
  if (!currentUser) return null;
  return {
    uid: currentUser.uid,
    displayName: currentUser.displayName || "",
    email: currentUser.email || "",
    photoURL: currentUser.photoURL || ""
  };
}

window.LIVRO_ALMA_FIREBASE_BRIDGE = {
  DRIVE_SCOPE,
  ensureAuth,
  signInWithDrive,
  signOutDrive,
  getAccessToken,
  clearAccessToken,
  getUserSummary
};

// Inicializa em segundo plano silenciosamente para detectar estado de login sem exigir ação
ensureAuth().catch(() => {});
