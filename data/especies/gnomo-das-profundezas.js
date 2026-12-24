/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — GNOMO DAS PROFUNDEZAS
   Arquivo: data/especies/gnomo-das-profundezas.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de gnomo-das-profundezas.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "gnomo_das_profundezas",
    name: "Gnomo das Profundezas",
    enName: "Deep Gnome (Svirfneblin)",
    source: "Multiverso (5.5e)",
    icon: "💎",
    creatureType: "Humanoide",
    creatureTags: ["Gnomo"],
    lifespan: "até 500 anos",
    flavor: "Svirfneblin naturais do Subterrâneo, impregnados pela magia oculta das cavernas profundas e mestres em camuflagem sobrenatural.",
    summary: "Pequeno, Visão no Escuro 36 m, Camuflagem (Vantagem Furtividade BP/Longo), Resistência a Magia Mental e Disfarçar-se/Indetectável.",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 36,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    saveAdvantages: ["INT vs Magias", "SAB vs Magias", "CAR vs Magias"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Camuflagem Svirfneblin",
        desc: "Quando fizer um teste de Destreza (Furtividade), você pode realizá-lo com Vantagem. Você pode usar este traço um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo."
      },
      {
        name: "Dádiva dos Svirfneblin",
        minLevel: 3,
        desc: "A partir do 3º nível, conjura Disfarçar-se (1×/Descanso Longo). A partir do 5º nível, conjura Indetectável sem componentes materiais (1×/Descanso Longo). Também pode conjurá-las usando espaços do círculo apropriado (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resistência dos Gnomos a Magia",
        desc: "Você tem Vantagem em todas as salvaguardas de Inteligência, Sabedoria e Carisma contra magias."
      },
      {
        name: "Visão no Escuro Superior",
        desc: "Enxerga até 36 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 3, circle: 1, name: "Disfarçar-se", freePerLong: 1 },
      { minLevel: 5, circle: 3, name: "Indetectável", freePerLong: 1 }
    ],
    resources: [
      {
        id: "svirfneblin_camuflagem",
        name: "Camuflagem Svirfneblin",
        max: "BP",
        rest: "long",
        desc: "Concede Vantagem em um teste de Destreza (Furtividade)."
      }
    ]
  });
})(window);
