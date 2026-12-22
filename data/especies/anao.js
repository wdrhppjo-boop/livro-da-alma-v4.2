/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 13: ESPÉCIE — ANÃO (PHB 2024)
   Arquivo: data/especies/anao.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de anao.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "anao",
    name: "Anão",
    enName: "Dwarf",
    source: "PHB 2024",
    icon: "⛏️",
    flavor: "Forjados pela tenacidade da montanha — resistentes a venenos, com vitalidade superior e sentido sísmico em pedra.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 36,
    carryMultiplier: 1,
    hpPerLevelBonus: 1,
    longRestHours: 8,
    resistances: ["Veneno"],
    saveAdvantages: ["Envenenado"],
    traits: [
      {
        name: "Resiliência Anã",
        desc: "Você possui Resistência a dano de Veneno e Vantagem em Testes de Resistência para evitar ou encerrar a condição Envenenado."
      },
      {
        name: "Tenacidade Anã",
        desc: "Seus Pontos de Vida Máximos aumentam em +1 e voltam a subir em +1 adicional a cada novo nível ganho."
      },
      {
        name: "Sentido Sísmico (Pedra)",
        desc: "Ação Bônus (BP vezes por Descanso Longo): ganha Sismoconsciência de 18 m por 10 minutos enquanto tocar superfície de pedra."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "res_sp_sentido_sismico",
        name: "Sentido Sísmico (Pedra)",
        max: "BP",
        rest: "long",
        minLevel: 1,
        desc: "Ação Bônus: Sismoconsciência de 18 m por 10 min em contato com pedra."
      }
    ]
  });
})(window);
