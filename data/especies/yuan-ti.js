/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.6: ESPÉCIE — YUAN-TI (5e → 5.5e)
   Arquivo: data/especies/yuan-ti.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de yuan-ti.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "yuan_ti",
    name: "Yuan-ti",
    enName: "Yuan-ti",
    source: "Multiverso (5.5e)",
    icon: "🐍",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Humanoides de sangue ofídico forjados por rituais ancestrais, dotados de resistência sobrenatural a venenos e feitiços e de domínio sobre serpentes.",
    summary: "Médio/Pequeno, Resistência à Magia, Resiliência Venenosa, Conjuração Serpentina (Rajada de Veneno, Amizade Animal, Sugestão) e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Veneno"],
    saveAdvantages: ["Magias", "Envenenado"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Conjuração Serpentina",
        desc: "Você conhece o truque Rajada de Veneno. Pode conjurar Amizade Animal quantas vezes quiser sem gastar espaços, mas apenas direcionada a serpentes. A partir do 3º nível, pode conjurar Sugestão (1×/Descanso Longo, ou usando espaços de 2º círculo+). Atributo de conjuração: INT, SAB ou CAR."
      },
      {
        name: "Resiliência Venenosa",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar a condição Envenenado em si mesmo e possui Resistência a dano Venenoso."
      },
      {
        name: "Resistência à Magia",
        desc: "Você tem Vantagem em todas as salvaguardas (Testes de Resistência) contra magias."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Rajada de Veneno", freePerLong: 0 },
      { minLevel: 1, circle: 1, name: "Amizade Animal (Serpentes)", freePerLong: 0 },
      { minLevel: 3, circle: 2, name: "Sugestão", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
