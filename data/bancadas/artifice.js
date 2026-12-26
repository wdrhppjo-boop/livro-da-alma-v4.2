/* ============================================================================
   LIVRO DA ALMA v7.0 — ADENDO 1.5A: BANCADA DO ARTÍFICE (MÓDULO DEDICADO)
   Arquivo: data/bancadas/artifice.js
   Exportação Global: window.LIVRO_ALMA_ARTIFICE
   Retrocompatibilidade: mescla métodos em window.LIVRO_ALMA_ARTIFICE_XAMA
   Dependência: data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
   Conteúdo Integral (Artífice 5.5e):
     - 31 Itens de Funileiro Mágico
     - 55 Planos de Replicação (Nv. 2+, 6+, 10+, 14+, incl. Mochila 450 kg)
     - 6 Elixires Experimentais (Alquimista 1d6) com log na Central 5.5e
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_BANCADAS;
  if (!hub || typeof hub.registerBench !== "function") {
    console.error("LIVRO_ALMA_BANCADAS não encontrado. Carregue registro-bancadas.js antes de artifice.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     1. FUNILEIRO MÁGICO (31), PLANOS DE REPLICAÇÃO (55) & ELIXIRES (1d6)
     -------------------------------------------------------------------------- */
  const ARTIFICER_TINKER_ITEMS = [
    "Esferas de Metal", "Cesta", "Saco de Dormir", "Sino", "Cobertor", "Roldana e Moitão",
    "Garrafa de Vidro", "Balde", "Estrepes", "Vela", "Pé de Cabra", "Frasco",
    "Gancho de Escalada", "Armadilha de Caça", "Jarra", "Lâmpada", "Algemas", "Rede",
    "Óleo", "Papel", "Pergaminho", "Vara", "Bolsa", "Corda", "Saco", "Pá",
    "Pinos de Ferro", "Barbante", "Caixa de Fogo", "Tocha", "Ampola"
  ];

  const ARTIFICER_PLANS = [
    // Nv. 2+
    { id: "plan_jarra_alquimia",     minLvl: 2,  minLevel: 2,  name: "Jarra de Alquimia", attune: false },
    { id: "plan_mochila_carga",      minLvl: 2,  minLevel: 2,  name: "Mochila de Carga (450 kg — Dobro da Mesa)", baseName: "Mochila de Carga", capacityKg: 450, attune: false },
    { id: "plan_chapeu_resp",        minLvl: 2,  minLevel: 2,  name: "Chapéu de Respiração Aquática", attune: false },
    { id: "plan_item_comum",         minLvl: 2,  minLevel: 2,  name: "Item Mágico Comum (não Poção/Pergaminho)", attune: false },
    { id: "plan_oculos_noite",       minLvl: 2,  minLevel: 2,  name: "Óculos da Noite", attune: false },
    { id: "plan_ferramenta_mult",    minLvl: 2,  minLevel: 2,  name: "Ferramenta Múltipla", attune: true },
    { id: "plan_tiro_repetidor",     minLvl: 2,  minLevel: 2,  name: "Tiro Repetidor (+1, munição infinita)", attune: true },
    { id: "plan_arma_retornavel",    minLvl: 2,  minLevel: 2,  name: "Arma Retornável (+1)", attune: false },
    { id: "plan_corda_escalada",     minLvl: 2,  minLevel: 2,  name: "Corda de Escalada", attune: false },
    { id: "plan_pedras_envio",       minLvl: 2,  minLevel: 2,  name: "Pedras de Envio", attune: false },
    { id: "plan_escudo_1",           minLvl: 2,  minLevel: 2,  name: "Escudo, +1", attune: false },
    { id: "plan_varinha_detect",     minLvl: 2,  minLevel: 2,  name: "Varinha de Detecção de Magia", attune: false },
    { id: "plan_varinha_segredos",   minLvl: 2,  minLevel: 2,  name: "Varinha de Segredos", attune: false },
    { id: "plan_varinha_guerra_1",   minLvl: 2,  minLevel: 2,  name: "Varinha do Mago de Guerra, +1", attune: true },
    { id: "plan_arma_1",             minLvl: 2,  minLevel: 2,  name: "Arma, +1", attune: false },
    { id: "plan_faixas_1",           minLvl: 2,  minLevel: 2,  name: "Faixas de Poder Desarmado, +1", attune: false },
    // Nv. 6+
    { id: "plan_armadura_1",         minLvl: 6,  minLevel: 6,  name: "Armadura, +1", attune: false },
    { id: "plan_botas_elficas",      minLvl: 6,  minLevel: 6,  name: "Botas Élficas", attune: false },
    { id: "plan_botas_sinuoso",      minLvl: 6,  minLevel: 6,  name: "Botas do Caminho Sinuoso", attune: true },
    { id: "plan_manto_elfico",       minLvl: 6,  minLevel: 6,  name: "Manto Élfico", attune: true },
    { id: "plan_manto_manta",        minLvl: 6,  minLevel: 6,  name: "Manto da Raia Manta", attune: true },
    { id: "plan_arma_ofuscante",     minLvl: 6,  minLevel: 6,  name: "Arma Ofuscante (+1, 4 cargas Cegar)", attune: true },
    { id: "plan_olhos_encant",       minLvl: 6,  minLevel: 6,  name: "Olhos do Encantamento", attune: true },
    { id: "plan_olhos_visao",        minLvl: 6,  minLevel: 6,  name: "Olhos da Visão Minuciosa", attune: false },
    { id: "plan_luvas_ladinagem",    minLvl: 6,  minLevel: 6,  name: "Luvas de Ladinagem", attune: false },
    { id: "plan_elmo_vigilancia",    minLvl: 6,  minLevel: 6,  name: "Elmo da Vigilância (Vant. Iniciativa)", attune: false },
    { id: "plan_lanterna_rev",       minLvl: 6,  minLevel: 6,  name: "Lanterna da Revelação", attune: false },
    { id: "plan_afiador_mental",     minLvl: 6,  minLevel: 6,  name: "Afiador Mental (4 cargas Concentração)", attune: true },
    { id: "plan_colar_adaptacao",    minLvl: 6,  minLevel: 6,  name: "Colar de Adaptação", attune: true },
    { id: "plan_flautas_assomb",     minLvl: 6,  minLevel: 6,  name: "Flautas da Assombração", attune: false },
    { id: "plan_escudo_repulsao",    minLvl: 6,  minLevel: 6,  name: "Escudo de Repulsão (+1, 4 cargas empurrar)", attune: false },
    { id: "plan_anel_natacao",       minLvl: 6,  minLevel: 6,  name: "Anel de Natação", attune: false },
    { id: "plan_anel_agua",          minLvl: 6,  minLevel: 6,  name: "Anel de Caminhar sobre a Água", attune: false },
    { id: "plan_escudo_sentinela",   minLvl: 6,  minLevel: 6,  name: "Escudo Sentinela", attune: false },
    { id: "plan_anel_recarregador",  minLvl: 6,  minLevel: 6,  name: "Anel Recarregador de Magia (até 3º)", attune: true },
    { id: "plan_varinha_misseis",    minLvl: 6,  minLevel: 6,  name: "Varinha de Mísseis Mágicos", attune: false },
    { id: "plan_varinha_teia",       minLvl: 6,  minLevel: 6,  name: "Varinha de Teia", attune: true },
    { id: "plan_arma_alerta",        minLvl: 6,  minLevel: 6,  name: "Arma de Alerta", attune: true },
    // Nv. 10+
    { id: "plan_armadura_res",       minLvl: 10, minLevel: 10, name: "Armadura de Resistência", attune: true },
    { id: "plan_adaga_veneno",       minLvl: 10, minLevel: 10, name: "Adaga de Veneno", attune: false },
    { id: "plan_cota_elfica",        minLvl: 10, minLevel: 10, name: "Cota de Malha Élfica", attune: false },
    { id: "plan_anel_queda",         minLvl: 10, minLevel: 10, name: "Anel de Queda Suave", attune: true },
    { id: "plan_anel_salto",         minLvl: 10, minLevel: 10, name: "Anel de Salto", attune: true },
    { id: "plan_anel_mental",        minLvl: 10, minLevel: 10, name: "Anel de Proteção Mental", attune: true },
    { id: "plan_escudo_2",           minLvl: 10, minLevel: 10, name: "Escudo, +2", attune: false },
    { id: "plan_maravilhoso_inc",    minLvl: 10, minLevel: 10, name: "Item Maravilhoso Incomum", attune: true },
    { id: "plan_varinha_guerra_2",   minLvl: 10, minLevel: 10, name: "Varinha do Mago de Guerra, +2", attune: true },
    { id: "plan_arma_2",             minLvl: 10, minLevel: 10, name: "Arma, +2", attune: false },
    { id: "plan_faixas_2",           minLvl: 10, minLevel: 10, name: "Faixas de Poder Desarmado, +2", attune: false },
    // Nv. 14+
    { id: "plan_armadura_2",         minLvl: 14, minLevel: 14, name: "Armadura, +2", attune: false },
    { id: "plan_escudo_flechas",     minLvl: 14, minLevel: 14, name: "Escudo Apanhador de Flechas", attune: true },
    { id: "plan_lingua_flamejante",  minLvl: 14, minLevel: 14, name: "Língua Flamejante", attune: true },
    { id: "plan_maravilhoso_raro",   minLvl: 14, minLevel: 14, name: "Item Maravilhoso Raro", attune: true },
    { id: "plan_anel_acao_livre",    minLvl: 14, minLevel: 14, name: "Anel de Ação Livre", attune: true },
    { id: "plan_anel_protecao",      minLvl: 14, minLevel: 14, name: "Anel de Proteção", attune: true },
    { id: "plan_anel_ariete",        minLvl: 14, minLevel: 14, name: "Anel do Aríete", attune: true }
  ];

  const PLANS_BY_ID = {};
  ARTIFICER_PLANS.forEach((p) => { PLANS_BY_ID[p.id] = p; });

  const ALCHEMIST_ELIXIRS = [
    { d6: 1, name: "Cura",        effect: "Recupera 2d8 + INT PV (3d8 Nv.9, 4d8 Nv.15)." },
    { d6: 2, name: "Agilidade",   effect: "+3 m deslocamento por 1h (+4,5 m Nv.9, +6 m Nv.15)." },
    { d6: 3, name: "Resiliência", effect: "+1 na CA por 10 min (1h Nv.9, 8h Nv.15)." },
    { d6: 4, name: "Ousadia",     effect: "+1d4 em jogadas de ataque e TR por 1 min (10 min Nv.9, 1h Nv.15)." },
    { d6: 5, name: "Voo",         effect: "Deslocamento de Voo 3 m por 10 min (6 m Nv.9, 9 m Nv.15)." },
    { d6: 6, name: "Escolha",     effect: "Você escolhe qualquer um dos 5 efeitos acima!" }
  ];

  /* --------------------------------------------------------------------------
     2. VALIDADORES DE ACESSO, LIMITES & ROLADOR DE ELIXIR EXPERIMENTAL
     -------------------------------------------------------------------------- */
  function checkArtificerAccess(profile, options) {
    const opts = options || {};
    const p = hub.getProfile(profile);
    const reasons = [];
    if (!p || !p.character) return { ok: false, hasProf: false, hasPhys: false, artLvl: 0, reasons: ["Selecione um personagem."] };
    const artLvl = hub.getClassLevel(p, "artifice");
    const hasPhys = hub.hasPhysicalToolInInventory(p, "ferramentas_funileiro");
    if (artLvl < 1) reasons.push("Exclusivo da classe Artífice.");
    if (opts.checkInventory !== false && !hasPhys) reasons.push("Você precisa portar Ferramentas de Funileiro no Inventário.");
    return { ok: reasons.length === 0, hasProf: artLvl >= 1, hasPhys, artLvl, requiredToolId: "ferramentas_funileiro", reasons };
  }

  function getArtificerPlansLimit(profile) {
    const artLvl = hub.getClassLevel(profile, "artifice");
    if (artLvl < 2) return { knownMax: 0, activeMax: 0 };
    if (artLvl >= 18) return { knownMax: 8, activeMax: 6 };
    if (artLvl >= 14) return { knownMax: 7, activeMax: 5 };
    if (artLvl >= 10) return { knownMax: 6, activeMax: 4 };
    if (artLvl >= 6)  return { knownMax: 5, activeMax: 3 };
    return { knownMax: 4, activeMax: 2 };
  }

  function getEligibleArtificerPlans(profile, options) {
    const opts = options || {};
    const artLvl = hub.getClassLevel(profile, "artifice");
    if (opts.includeLocked || hub.isGmUnlocked()) return ARTIFICER_PLANS.slice();
    if (artLvl < 2) return [];
    return ARTIFICER_PLANS.filter((pl) => artLvl >= (Number(pl.minLvl) || 2));
  }

  function rollExperimentalElixir() {
    const d6 = hub.rollDie(6);
    const elx = ALCHEMIST_ELIXIRS.find((e) => e.d6 === d6) || ALCHEMIST_ELIXIRS[0];
    if (global.LIVRO_ALMA_DICE && typeof global.LIVRO_ALMA_DICE.recordExternalRoll === "function") {
      global.LIVRO_ALMA_DICE.recordExternalRoll({
        label: `Elixir Experimental: ${elx.name}`,
        source: "Bancada Artífice",
        expression: "1d6",
        total: d6,
        breakdown: `${elx.name} — ${elx.effect}`
      });
    }
    return elx;
  }

  /* --------------------------------------------------------------------------
     3. REGISTRO NA CENTRAL DE BANCADAS & EXPORTAÇÕES RETROCOMPATÍVEIS
     -------------------------------------------------------------------------- */
  hub.registerRecipeDomain("artifice", {
    label: "Planos do Artífice",
    catalog: ARTIFICER_PLANS,
    byId: PLANS_BY_ID,
    starterDefaults: [],
    benchKey: "artifice",
    computeAllowance(prof) {
      const lim = getArtificerPlansLimit(prof);
      const known = hub.getKnownRecipes("artifice", prof);
      return {
        eligible: lim.knownMax > 0,
        totalFreePicks: lim.knownMax,
        activeMax: lim.activeMax,
        nonDefaultKnown: known.length,
        remainingFreePicks: Math.max(0, lim.knownMax - known.length),
        allKnownByClass: false
      };
    },
    validateLearn(recipe, prof) {
      const artLvl = hub.getClassLevel(prof, "artifice");
      if (artLvl < (Number(recipe.minLvl) || 2)) {
        return { ok: false, reason: `Este Plano exige Artífice Nv. ${recipe.minLvl}+.` };
      }
      const lim = getArtificerPlansLimit(prof);
      const cur = hub.getKnownRecipes("artifice", prof);
      if (!cur.includes(recipe.id) && cur.length >= lim.knownMax) {
        return { ok: false, reason: `Limite de Planos Conhecidos atingido (${lim.knownMax}).` };
      }
      return { ok: true };
    }
  });

  const ARTIFICE_API = {
    VERSION: "7.0.0",
    name: "Bancada do Artífice",
    icon: "⚙️",
    order: 8,
    requiredToolIds: ["ferramentas_funileiro"],
    ARTIFICER_TINKER_ITEMS,
    ARTIFICER_PLANS,
    PLANS_BY_ID,
    ALCHEMIST_ELIXIRS,
    checkAccess: checkArtificerAccess,
    checkArtificerAccess,
    getArtificerPlansLimit,
    getEligibleArtificerPlans,
    rollExperimentalElixir
  };

  hub.registerBench("artifice", ARTIFICE_API);

  Object.assign(hub, {
    ARTIFICER_TINKER_ITEMS,
    ARTIFICER_PLANS,
    PLANS_BY_ID,
    ALCHEMIST_ELIXIRS,
    canAccessArtificerBench: checkArtificerAccess,
    getArtificerPlansLimit,
    getEligibleArtificerPlans,
    rollExperimentalElixir
  });

  global.LIVRO_ALMA_ARTIFICE = ARTIFICE_API;
  global.LIVRO_ALMA_ARTIFICE_XAMA = Object.assign(global.LIVRO_ALMA_ARTIFICE_XAMA || {}, ARTIFICE_API);
})(window);
