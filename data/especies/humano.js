/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 11: ESPÉCIE — HUMANO (PHB 2024)
   Arquivo: data/especies/humano.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de humano.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "humano",
    name: "Humano",
    enName: "Human",
    source: "PHB 2024",
    icon: "🧑",
    flavor: "Adaptáveis, ambiciosos e inventivos — capazes de trilhar qualquer vocação com um talento de origem extra.",
    size: "Médio ou Pequeno",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    extraOriginFeat: true,
    skillChoice: {
      count: 1,
      options: "any",
      label: "Habilidoso (Humano): escolha 1 Perícia qualquer"
    },
    traits: [
      {
        name: "Engenhoso",
        desc: "Você ganha Inspiração Heroica sempre que terminar um Descanso Longo."
      },
      {
        name: "Habilidoso",
        desc: "Você recebe proficiência em 1 perícia à sua escolha."
      },
      {
        name: "Versátil",
        desc: "Você recebe 1 Talento de Origem adicional à sua escolha na criação do personagem."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
