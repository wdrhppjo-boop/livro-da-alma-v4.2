/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 29
   Arquivo: data/monstros/nd-29.js
   Reservado (nenhuma criatura ND 29 nos 7 compêndios oficiais; pronto para expansão)
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_29_MONSTROS = [];

  monApi.registerMonsters(ND_29_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);