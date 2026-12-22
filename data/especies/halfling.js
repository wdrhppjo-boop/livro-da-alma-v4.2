/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 14: ESPÉCIE — HALFLING (PHB 2024)
   Arquivo: data/especies/halfling.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de halfling.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "halfling",
    name: "Halfling",
    enName: "Halfling",
    source: "PHB 2024",
    icon: "🍀",
    flavor: "Pequenos em estatura, gigantes em coragem e sorte — deslizam entre inimigos maiores sem perder a compostura.",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    saveAdvantages: ["Amedrontado"],
    traits: [
      {
        name: "Bravura",
        desc: "Você tem Vantagem em Testes de Resistência para evitar ou encerrar a condição Amedrontado."
      },
      {
        name: "Agilidade Halfling",
        desc: "Você pode se mover através do espaço de qualquer criatura de tamanho maior que o seu."
      },
      {
        name: "Sortudo",
        desc: "Ao tirar 1 natural em um Teste de d20, você pode rerrolar o dado e deve usar o novo resultado."
      },
      {
        name: "Furtividade Natural",
        desc: "Você pode executar a ação Esconder-se mesmo quando estiver obscurecido apenas por uma criatura de tamanho maior que o seu."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
