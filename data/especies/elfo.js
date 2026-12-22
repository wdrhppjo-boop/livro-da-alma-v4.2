/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 12: ESPÉCIE — ELFO (PHB 2024)
   Arquivo: data/especies/elfo.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de elfo.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "elfo",
    name: "Elfo",
    enName: "Elf",
    source: "PHB 2024",
    icon: "🧝",
    flavor: "Ligados à Feywild e agraciados por sentidos aguçados, transe meditativo de 4 horas e magia inata de linhagem.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 4,
    subraceLabel: "Linhagem Élfica",
    skillChoice: {
      count: 1,
      options: ["intuicao", "percepcao", "sobrevivencia"],
      label: "Sentidos Aguçados (Elfo): escolha 1 Perícia"
    },
    saveAdvantages: ["Enfeitiçado"],
    traits: [
      {
        name: "Ancestralidade Feérica",
        desc: "Você tem Vantagem em Testes de Resistência para evitar ou encerrar a condição Enfeitiçado."
      },
      {
        name: "Transe",
        desc: "Magia não pode colocá-lo para dormir. Você conclui um Descanso Longo em 4 horas de meditação consciente (ou 2 horas com Sempre Ligado)."
      },
      {
        name: "Sentidos Aguçados",
        desc: "Você recebe proficiência em Intuição, Percepção ou Sobrevivência."
      }
    ],
    subraces: [
      {
        id: "alto_elfo",
        name: "Alto Elfo",
        desc: "Conhece Prestidigitação (trocável por outro truque de Mago após Descanso Longo), Detectar Magia (Nv. 3) e Passo Nebuloso (Nv. 5).",
        speed: 9,
        darkvision: 18,
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Prestidigitação", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Detectar Magia", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Passo Nebuloso", freePerLong: 1 }
        ]
      },
      {
        id: "elfo_floresta",
        name: "Elfo da Floresta",
        desc: "Deslocamento base aumenta para 10,5 m. Conhece Druidismo (Nv. 1), Passos Longos (Nv. 3) e Passos sem Pegadas (Nv. 5).",
        speed: 10.5,
        darkvision: 18,
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Druidismo", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Passos Longos", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Passos sem Pegadas", freePerLong: 1 }
        ]
      },
      {
        id: "drow",
        name: "Drow",
        desc: "Visão no Escuro ampliada para 36 m. Conhece Luzes Dançantes (Nv. 1), Fogo das Fadas (Nv. 3) e Escuridão (Nv. 5).",
        speed: 9,
        darkvision: 36,
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Luzes Dançantes", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Fogo das Fadas", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Escuridão", freePerLong: 1 }
        ]
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
