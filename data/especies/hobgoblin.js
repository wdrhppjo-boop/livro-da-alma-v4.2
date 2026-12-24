/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.4: ESPÉCIE — HOBGOBLIN (5e → 5.5e)
   Arquivo: data/especies/hobgoblin.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de hobgoblin.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "hobgoblin",
    name: "Hobgoblin",
    enName: "Hobgoblin",
    source: "Multiverso (5.5e)",
    icon: "🚩",
    creatureType: "Humanoide",
    creatureTags: ["Goblinoide"],
    lifespan: "~100 anos",
    flavor: "Originários de Faéria e moldados pela disciplina coletiva, os hobgoblins canalizam a lei feérica da reciprocidade para fortalecer aliados em batalha.",
    summary: "Presente Feérico (Ajudar Bônus + efeitos Nv. 3), Sorte dos Muitos (+até +3), Ancestralidade Feérica e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio"],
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
        name: "Presente Feérico",
        desc: "Você pode executar a ação Ajudar como uma Ação Bônus (BP usos por Descanso Longo). A partir do 3º nível, ao usar este traço, escolha 1 benefício extra: Despeito (o próximo alvo atingido pelo aliado ajudado sofre Desvantagem no próximo ataque em 1 min), Hospitalidade (você e o aliado ganham 1d6 + BP PV Temporários) ou Passagem (+3 m de deslocamento para ambos até o início do seu próximo turno)."
      },
      {
        name: "Sorte dos Muitos",
        desc: "Se você errar uma jogada de ataque ou falhar em um teste de atributo ou salvaguarda, pode ganhar um bônus na jogada igual ao número de aliados visíveis a até 9 metros de você (máximo +3). Usos iguais ao seu Bônus de Proficiência por Descanso Longo."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [],
    resources: [
      {
        id: "hobgoblin_presente_feerico",
        name: "Presente Feérico (Ajudar Bônus)",
        max: "BP",
        rest: "long",
        desc: "Ação Bônus: Ajudar (+ Despeito, Hospitalidade ou Passagem a partir do Nv. 3)."
      },
      {
        id: "hobgoblin_sorte_muitos",
        name: "Sorte dos Muitos",
        max: "BP",
        rest: "long",
        desc: "Soma +1 por aliado visível a até 9 m (máx. +3) em um ataque, teste ou salvaguarda falho."
      }
    ]
  });
})(window);
