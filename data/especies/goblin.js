/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — GOBLIN (5e → 5.5e)
   Arquivo: data/especies/goblin.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de goblin.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "goblin",
    name: "Goblin",
    enName: "Goblin",
    source: "Multiverso (5.5e)",
    icon: "👺",
    creatureType: "Humanoide",
    creatureTags: ["Goblinoide"],
    lifespan: "~100 anos",
    flavor: "Herdeiros de uma antiga bênção feérica da corte da Rainha do Ar e das Trevas, célebres por explorar fraquezas de inimigos maiores e escapar do perigo.",
    summary: "Pequeno, Fuga Ligeira (Desengajar/Esconder-se Bônus), Fúria dos Pequenos (+BP dano) e Visão no Escuro 18 m.",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    saveAdvantages: ["Enfeitiçado"],
    traits: [
      {
        name: "Ancestralidade Feérica",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado em si mesmo."
      },
      {
        name: "Fuga Ligeira",
        desc: "Você pode usar a ação Desengajar ou Esconder-se como uma Ação Bônus em cada um dos seus turnos."
      },
      {
        name: "Fúria dos Pequenos",
        desc: "Quando você causa dano a uma criatura de categoria de tamanho maior que a sua com um ataque ou magia, pode causar dano extra igual ao seu Bônus de Proficiência (1× por turno; BP usos por Descanso Longo)."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "goblin_furia_pequenos",
        name: "Fúria dos Pequenos",
        max: "BP",
        rest: "long",
        desc: "1×/turno: soma +BP de dano extra contra uma criatura maior que você."
      }
    ]
  });
})(window);
