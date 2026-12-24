/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — LAPARLONJ (5e → 5.5e)
   Arquivo: data/especies/laparlonj.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de laparlonj.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "laparlonj",
    name: "Laparlonj",
    enName: "Harengon",
    source: "Multiverso (5.5e)",
    icon: "🐇",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Povo leporino nascido em Faéria, abençoado com reflexos fulminantes, saltos prodigiosos e uma sorte feérica que escapa do perigo no último instante.",
    summary: "Médio/Pequeno, +BP na Iniciativa, Percepção, Pés Sortudos (+1d4 em TR DES) e Salto de Coelho (Ação Bônus sem AdO).",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    fixedSkills: ["percepcao"],
    mechanics: {
      initAddBP: true
    },
    traits: [
      {
        name: "Disparo da Lebre",
        desc: "Você soma o seu Bônus de Proficiência às suas jogadas de Iniciativa."
      },
      {
        name: "Pés Sortudos",
        desc: "Quando falhar em uma salvaguarda de Destreza, você pode usar sua Reação para rolar 1d4 e somá-lo ao resultado, podendo transformar a falha em sucesso. Não pode ser usado se você estiver Caído ou com deslocamento 0."
      },
      {
        name: "Salto de Coelho",
        desc: "Como uma Ação Bônus (se seu deslocamento for maior que 0), você salta uma distância em metros igual a 1,5 × seu Bônus de Proficiência sem provocar Ataques de Oportunidade (BP usos por Descanso Longo)."
      },
      {
        name: "Sentidos Leporinos",
        desc: "Você tem proficiência na perícia Percepção."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "laparlonj_salto_coelho",
        name: "Salto de Coelho",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: salta (1,5 × BP) metros sem provocar Ataques de Oportunidade."
      }
    ]
  });
})(window);
