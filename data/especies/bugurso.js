/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — BUGURSO (5e → 5.5e)
   Arquivo: data/especies/bugurso.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de bugurso.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "bugurso",
    name: "Bugurso",
    enName: "Bugbear",
    source: "Multiverso (5.5e)",
    icon: "🐾",
    creatureType: "Humanoide",
    creatureTags: ["Goblinoide"],
    lifespan: "~100 anos",
    flavor: "Primos parrudos dos goblins e hobgoblins com raízes na Agrestia das Fadas, capazes de golpear de longe e se esgueirar por frestas apertadas.",
    summary: "Alcance +1,5 m, Ataque Surpresa (+2d6), Porte Poderoso, Furtividade e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 2,
    powerfulBuild: true,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    fixedSkills: ["furtividade"],
    saveAdvantages: ["Enfeitiçado"],
    mechanics: {
      powerfulBuild: true,
      reachBonusM: 1.5
    },
    traits: [
      {
        name: "Ancestralidade Feérica",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado em si mesmo."
      },
      {
        name: "Ataque Surpresa",
        desc: "Ao acertar uma criatura com uma jogada de ataque, ela sofre 2d6 pontos de dano extra se ainda não tiver agido em um turno no combate atual."
      },
      {
        name: "Membros Longos",
        desc: "Ao efetuar um ataque corpo a corpo em seu turno, seu alcance é 1,5 metro maior que o normal."
      },
      {
        name: "Porte Poderoso",
        desc: "Você conta como uma categoria de tamanho acima ao determinar sua capacidade de carga e o peso que pode empurrar, arrastar ou levantar."
      },
      {
        name: "Sorrateiro",
        desc: "Você é proficiente na perícia Furtividade e pode se mover e parar em espaços para criaturas Pequenas sem se espremer."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
