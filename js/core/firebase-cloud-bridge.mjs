/* ============================================================================
   LIVRO DA ALMA v8.19 — PONTE ESM FIREBASE AUTH & FIRESTORE EM TEMPO REAL
   Arquivo: js/core/firebase-cloud-bridge.mjs
   Recursos:
     - Firebase Auth (Login Google via signInWithPopup)
     - Cloud Firestore (databaseId explícito de firebase-applet-config.json)
     - Validação inicial de conexão (getDocFromServer)
     - Tratamento estruturado de erros (OperationType + handleFirestoreError)
     - Sincronização de perfis (limite de 5 slots para jogadores; ilimitado p/ Mestre)
     - Mesa ao Vivo (/table_characters) sem PII e Transferências (/transfers)
   ============================================================================ */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  query,
  where,
  limit,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const TABLE_ID = "onde-dorme-o-criador";
const BOOTSTRAPPED_GM_EMAIL = "wdr.hppjo@gmail.com";
const MAX_PLAYER_SLOTS = 5;

const OperationType = Object.freeze({
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
});

let appInstance = null;
let authInstance = null;
let dbInstance = null;
let initPromise = null;
let currentUser = null;
let authReady = false;
let cloudGmFlag = false;
let loadedProjectId = "";
let loadedDatabaseId = "";
let connectionTested = false;

function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: authInstance && authInstance.currentUser ? authInstance.currentUser.uid : null,
      email: authInstance && authInstance.currentUser ? authInstance.currentUser.email : null,
      emailVerified: authInstance && authInstance.currentUser ? authInstance.currentUser.emailVerified : null,
      isAnonymous: authInstance && authInstance.currentUser ? authInstance.currentUser.isAnonymous : null,
      tenantId: authInstance && authInstance.currentUser ? authInstance.currentUser.tenantId : null,
      providerInfo:
        authInstance && authInstance.currentUser && Array.isArray(authInstance.currentUser.providerData)
          ? authInstance.currentUser.providerData.map((p) => ({
              providerId: p.providerId,
              email: p.email
            }))
          : []
    },
    operationType,
    path: path || null
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function resolveConfigCandidates(moduleUrl, pageUrl) {
  const urls = [];
  const pushUnique = (u) => {
    if (u && !urls.includes(u)) urls.push(u);
  };
  try {
    if (moduleUrl) pushUnique(new URL("../../firebase-applet-config.json", moduleUrl).href);
  } catch (_) {}
  try {
    if (pageUrl) pushUnique(new URL("firebase-applet-config.json", pageUrl).href);
  } catch (_) {}
  pushUnique("./firebase-applet-config.json");
  pushUnique("/firebase-applet-config.json");
  return urls;
}

async function loadFirebaseConfig() {
  const moduleUrl = typeof import.meta !== "undefined" && import.meta.url ? import.meta.url : "";
  const pageUrl = typeof window !== "undefined" && window.location ? window.location.href : "";
  const candidates = resolveConfigCandidates(moduleUrl, pageUrl);

  for (const url of candidates) {
    try {
      const resp = await fetch(url, { cache: "no-store" });
      if (!resp.ok) continue;
      const cfg = await resp.json();
      if (cfg && typeof cfg === "object" && cfg.apiKey && cfg.authDomain) {
        loadedProjectId = String(cfg.projectId || "");
        loadedDatabaseId = String(cfg.firestoreDatabaseId || "");
        return cfg;
      }
    } catch (_) {}
  }

  throw new Error("CONFIG_NOT_FOUND");
}

function isBootstrappedGmUser(user) {
  if (!user || !user.email) return false;
  return Boolean(user.emailVerified) && String(user.email).toLowerCase() === BOOTSTRAPPED_GM_EMAIL;
}

async function refreshCloudGmStatus(user) {
  if (!user) {
    cloudGmFlag = false;
    return false;
  }
  if (isBootstrappedGmUser(user)) {
    cloudGmFlag = true;
    return true;
  }
  try {
    const snap = await getDoc(doc(dbInstance, "admins", user.uid));
    cloudGmFlag = snap.exists();
  } catch (_) {
    cloudGmFlag = false;
  }
  return cloudGmFlag;
}

function getUserSummary() {
  if (!currentUser) return null;
  return {
    uid: currentUser.uid,
    displayName: currentUser.displayName || "",
    email: currentUser.email || "",
    emailVerified: Boolean(currentUser.emailVerified),
    photoURL: currentUser.photoURL || "",
    isCloudGm: Boolean(cloudGmFlag)
  };
}

function notifyAuthListeners() {
  try {
    const detail = {
      authReady,
      user: getUserSummary(),
      isCloudGm: Boolean(cloudGmFlag)
    };
    window.dispatchEvent(new CustomEvent("livro-alma:cloud-auth-changed", { detail }));
    window.dispatchEvent(new CustomEvent("livro-alma:drive-auth-changed", { detail: { user: detail.user, hasToken: Boolean(detail.user) } }));
  } catch (_) {}
}

async function testConnection() {
  if (connectionTested || !dbInstance) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(dbInstance, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

async function ensureReady() {
  if (authInstance && dbInstance) return { auth: authInstance, db: dbInstance };
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const cfg = await loadFirebaseConfig();
      appInstance = getApps().length ? getApps()[0] : initializeApp(cfg);
      authInstance = getAuth(appInstance);
      dbInstance = cfg.firestoreDatabaseId
        ? getFirestore(appInstance, cfg.firestoreDatabaseId)
        : getFirestore(appInstance);

      testConnection();

      onAuthStateChanged(authInstance, async (user) => {
        currentUser = user || null;
        authReady = true;
        await refreshCloudGmStatus(currentUser);
        notifyAuthListeners();
      });

      return { auth: authInstance, db: dbInstance };
    } catch (err) {
      initPromise = null;
      throw err;
    }
  })();

  return initPromise;
}

/* ----------------------------------------------------------------------------
   SANITIZAÇÃO DEFENSIVA DE PAYLOADS (ALINHADA AO firebase-blueprint.json)
   ---------------------------------------------------------------------------- */
function clampStr(val, maxLen, fallback = "") {
  const s = String(val == null ? fallback : val).trim();
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

function sanitizeId(val, maxLen = 128) {
  const raw = String(val == null ? "" : val).replace(/[^a-zA-Z0-9_\-]/g, "_");
  return raw.slice(0, maxLen);
}

function stripForFirestore(val, depth = 0) {
  if (depth > 14) return null;
  if (val === undefined) return null;
  if (val === null || typeof val === "boolean") return val;
  if (typeof val === "number") return Number.isFinite(val) ? val : 0;
  if (typeof val === "string") {
    // Imagens base64 grandes ficam somente no dispositivo para manter docs leves
    if (val.startsWith("data:image/") && val.length > 60000) return "";
    return val.length > 60000 ? val.slice(0, 60000) : val;
  }
  if (Array.isArray(val)) {
    return val.slice(0, 500).map((item) => stripForFirestore(item, depth + 1));
  }
  if (typeof val === "object") {
    const out = {};
    const keys = Object.keys(val);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!k || k === "__proto__" || k === "constructor" || k === "prototype") continue;
      if (val[k] === undefined || typeof val[k] === "function") continue;
      out[k] = stripForFirestore(val[k], depth + 1);
    }
    return out;
  }
  return null;
}

function sanitizeCurrencies(c) {
  const src = c && typeof c === "object" ? c : {};
  const clean = (n) => Math.max(0, Math.min(10000000, Math.floor(Number(n) || 0)));
  return {
    pl: clean(src.pl),
    po: clean(src.po),
    pe: clean(src.pe),
    pp: clean(src.pp),
    pc: clean(src.pc)
  };
}

/* ----------------------------------------------------------------------------
   AUTH ACTIONS (GOOGLE POPUP)
   ---------------------------------------------------------------------------- */
async function signInGoogle() {
  const { auth } = await ensureReady();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const result = await signInWithPopup(auth, provider);
  currentUser = result.user || auth.currentUser || null;
  authReady = true;
  await refreshCloudGmStatus(currentUser);
  notifyAuthListeners();
  return getUserSummary();
}

async function signOutGoogle() {
  const { auth } = await ensureReady();
  await signOut(auth);
  currentUser = null;
  cloudGmFlag = false;
  notifyAuthListeners();
}

/* ----------------------------------------------------------------------------
   FIRESTORE CRUD — USERS, PROFILES, TABLE_CHARACTERS, TRANSFERS
   ---------------------------------------------------------------------------- */
async function ensureUserDoc(activeProfileId = "") {
  const { db } = await ensureReady();
  if (!currentUser) return null;
  const uid = currentUser.uid;
  const path = `users/${uid}`;
  const ref = doc(db, "users", uid);
  const cleanActive = sanitizeId(activeProfileId || "", 128);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid,
        displayName: clampStr(currentUser.displayName || "Aventureiro", 120, "Aventureiro"),
        email: clampStr(currentUser.email || "", 200),
        activeProfileId: cleanActive,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      const data = snap.data() || {};
      const nextName = clampStr(currentUser.displayName || data.displayName || "Aventureiro", 120, "Aventureiro");
      const nextEmail = clampStr(currentUser.email || data.email || "", 200);
      if (data.displayName !== nextName || data.email !== nextEmail || (cleanActive && data.activeProfileId !== cleanActive)) {
        await updateDoc(ref, {
          displayName: nextName,
          email: nextEmail,
          activeProfileId: cleanActive || sanitizeId(data.activeProfileId || "", 128),
          updatedAt: serverTimestamp()
        });
      }
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

async function loadMyProfiles() {
  const { db } = await ensureReady();
  if (!currentUser) return [];
  const uid = currentUser.uid;
  const path = `users/${uid}/profiles`;
  try {
    const q = query(
      collection(db, "users", uid, "profiles"),
      where("ownerUid", "==", uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      docId: d.id,
      ...d.data()
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

async function saveProfileAndTableDoc(profileDocId, slotIndex, profile, tableSummary) {
  const { db } = await ensureReady();
  if (!currentUser) return null;
  const uid = currentUser.uid;
  const cleanDocId = sanitizeId(profileDocId, 128);
  const safeSlot = Math.max(0, Math.min(cloudGmFlag ? 999 : (MAX_PLAYER_SLOTS - 1), Math.floor(Number(slotIndex) || 0)));
  const localId = sanitizeId((profile && profile.id) || cleanDocId, 128) || cleanDocId;
  const profPath = `users/${uid}/profiles/${cleanDocId}`;
  const profRef = doc(db, "users", uid, "profiles", cleanDocId);
  const sanitizedProfileData = stripForFirestore(profile);
  const safeName = clampStr(tableSummary && tableSummary.charName ? tableSummary.charName : (profile && profile.character && profile.character.name), 120, "Sem Nome");
  const safeLevel = Math.max(1, Math.min(30, Math.floor(Number(tableSummary && tableSummary.level) || 1)));

  try {
    const existingSnap = await getDoc(profRef);
    if (!existingSnap.exists()) {
      await setDoc(profRef, {
        ownerUid: uid,
        localProfileId: localId,
        slotIndex: safeSlot,
        name: safeName,
        level: safeLevel,
        profileData: sanitizedProfileData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(profRef, {
        localProfileId: localId,
        name: safeName,
        level: safeLevel,
        profileData: sanitizedProfileData,
        updatedAt: serverTimestamp()
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, profPath);
  }

  // Sincroniza resumo compacto em /table_characters/{uid}__{profileDocId} (zero PII)
  const charId = `${uid}__${cleanDocId}`;
  const tablePath = `table_characters/${charId}`;
  const tableRef = doc(db, "table_characters", charId);
  const cleanConds = (Array.isArray(tableSummary && tableSummary.conditions) ? tableSummary.conditions : [])
    .slice(0, 20)
    .map((c) => clampStr(c, 60))
    .filter(Boolean);
  const cleanPreview = (Array.isArray(tableSummary && tableSummary.inventoryPreview) ? tableSummary.inventoryPreview : [])
    .slice(0, 40)
    .map((it) => ({
      name: clampStr(it && it.name, 80, "Item"),
      qty: Math.max(1, Math.floor(Number(it && it.qty) || 1)),
      category: clampStr(it && it.category, 32, "gear")
    }));

  const tableFields = {
    ownerName: clampStr((tableSummary && tableSummary.ownerName) || currentUser.displayName || "Jogador", 80, "Jogador"),
    localProfileId: localId,
    charName: safeName,
    race: clampStr(tableSummary && tableSummary.race, 80, ""),
    classSummary: clampStr(tableSummary && tableSummary.classSummary, 120, ""),
    level: safeLevel,
    hp: Math.max(0, Math.min(10000, Math.floor(Number(tableSummary && tableSummary.hp) || 0))),
    hpMax: Math.max(1, Math.min(10000, Math.floor(Number(tableSummary && tableSummary.hpMax) || 1))),
    hpTemp: Math.max(0, Math.min(10000, Math.floor(Number(tableSummary && tableSummary.hpTemp) || 0))),
    ac: Math.max(0, Math.min(100, Math.floor(Number(tableSummary && tableSummary.ac) || 10))),
    xp: Math.max(0, Math.min(10000000, Math.floor(Number(tableSummary && tableSummary.xp) || 0))),
    inspired: Boolean(tableSummary && tableSummary.inspired),
    activeTitle: clampStr(tableSummary && tableSummary.activeTitle, 120, ""),
    conditions: cleanConds,
    currencies: sanitizeCurrencies(tableSummary && tableSummary.currencies),
    inventoryCount: Math.max(0, Math.min(5000, Math.floor(Number(tableSummary && tableSummary.inventoryCount) || 0))),
    inventoryPreview: cleanPreview,
    updatedAt: serverTimestamp()
  };

  try {
    const existingTable = await getDoc(tableRef);
    if (!existingTable.exists()) {
      await setDoc(tableRef, {
        tableId: TABLE_ID,
        ownerUid: uid,
        profileDocId: cleanDocId,
        slotIndex: safeSlot,
        ...tableFields,
        createdAt: serverTimestamp()
      });
    } else {
      await updateDoc(tableRef, tableFields);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, tablePath);
  }

  return { profileDocId: cleanDocId, charId };
}

async function deleteProfileAndTableDoc(profileDocId) {
  const { db } = await ensureReady();
  if (!currentUser) return false;
  const uid = currentUser.uid;
  const cleanDocId = sanitizeId(profileDocId, 128);
  const profPath = `users/${uid}/profiles/${cleanDocId}`;
  const charId = `${uid}__${cleanDocId}`;
  const tablePath = `table_characters/${charId}`;

  try {
    await deleteDoc(doc(db, "users", uid, "profiles", cleanDocId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, profPath);
  }
  try {
    await deleteDoc(doc(db, "table_characters", charId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, tablePath);
  }
  return true;
}

async function fetchTableCharacters() {
  const { db } = await ensureReady();
  if (!currentUser) return [];
  const path = "table_characters";
  try {
    const q = query(
      collection(db, "table_characters"),
      where("tableId", "==", TABLE_ID),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

function subscribeTableCharacters(onUpdate) {
  if (!dbInstance || !currentUser) return () => {};
  const path = "table_characters";
  const q = query(
    collection(dbInstance, "table_characters"),
    where("tableId", "==", TABLE_ID),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (typeof onUpdate === "function") onUpdate(list);
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  );
}

function subscribeIncomingTransfers(onUpdate) {
  if (!dbInstance || !currentUser) return () => {};
  const uid = currentUser.uid;
  const path = "transfers";
  const q = query(
    collection(dbInstance, "transfers"),
    where("toUid", "==", uid),
    where("status", "==", "pending"),
    limit(30)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (typeof onUpdate === "function") onUpdate(list);
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  );
}

async function fetchMyTransfers() {
  const { db } = await ensureReady();
  if (!currentUser) return { received: [], sent: [] };
  const uid = currentUser.uid;
  const path = "transfers";
  try {
    const qIn = query(collection(db, "transfers"), where("toUid", "==", uid), limit(40));
    const qOut = query(collection(db, "transfers"), where("fromUid", "==", uid), limit(40));
    const [inSnap, outSnap] = await Promise.all([getDocs(qIn), getDocs(qOut)]);
    const sortDesc = (a, b) => {
      const ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    };
    return {
      received: inSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc),
      sent: outSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortDesc)
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

async function createTransfer(input) {
  const { db } = await ensureReady();
  if (!currentUser) throw new Error("AUTH_REQUIRED");
  const uid = currentUser.uid;
  const path = "transfers";

  const payload = {
    tableId: TABLE_ID,
    kind: input.kind === "gm_delivery" ? "gm_delivery" : "player_trade",
    status: "pending",
    fromUid: uid,
    fromName: clampStr(input.fromName || currentUser.displayName || "Jogador", 120, "Jogador"),
    fromCharId: sanitizeId(input.fromCharId || "", 128),
    fromCharName: clampStr(input.fromCharName || "", 120, ""),
    toUid: sanitizeId(input.toUid, 128),
    toCharId: sanitizeId(input.toCharId, 128),
    toCharName: clampStr(input.toCharName || "Personagem", 120, "Personagem"),
    payloadType: clampStr(input.payloadType || "item", 32, "item"),
    title: clampStr(input.title || "Entrega", 160, "Entrega"),
    message: clampStr(input.message || "", 2000, ""),
    payload: stripForFirestore(input.payload && typeof input.payload === "object" ? input.payload : {}),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  try {
    const docRef = await addDoc(collection(db, "transfers"), payload);
    return { id: docRef.id, ...payload };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

async function updateTransferStatus(transferId, nextStatus) {
  const { db } = await ensureReady();
  if (!currentUser) throw new Error("AUTH_REQUIRED");
  const cleanId = sanitizeId(transferId, 128);
  const path = `transfers/${cleanId}`;
  try {
    await updateDoc(doc(db, "transfers", cleanId), {
      status: clampStr(nextStatus, 32),
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

const bridgeApi = {
  TABLE_ID,
  MAX_PLAYER_SLOTS,
  OperationType,
  ensureReady,
  signInGoogle,
  signOutGoogle,
  getUser: getUserSummary,
  getUserSummary,
  isAuthReady: () => authReady,
  isCloudGm: () => cloudGmFlag,
  getProjectId: () => loadedProjectId,
  getDatabaseId: () => loadedDatabaseId,
  resolveConfigCandidates,
  ensureUserDoc,
  loadMyProfiles,
  saveProfileAndTableDoc,
  deleteProfileAndTableDoc,
  fetchTableCharacters,
  subscribeTableCharacters,
  subscribeIncomingTransfers,
  fetchMyTransfers,
  createTransfer,
  updateTransferStatus
};

window.LIVRO_ALMA_CLOUD_BRIDGE = bridgeApi;
// Alias de compatibilidade com referências legadas
window.LIVRO_ALMA_FIREBASE_BRIDGE = Object.assign(window.LIVRO_ALMA_FIREBASE_BRIDGE || {}, {
  getUserSummary,
  getProjectId: () => loadedProjectId,
  resolveConfigCandidates
});

ensureReady().catch(() => {});
