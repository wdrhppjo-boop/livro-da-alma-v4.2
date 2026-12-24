/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.2: ESPÉCIE — DUERGAR (5e → 5.5e)
   Arquivo: data/especies/duergar.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de duergar.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "duergar",
    name: "Duergar",
    enName: "Duergar",
    source: "Multiverso (5.5e)",
    icon: "⛏️",
    creatureType: "Humanoide",
    creatureTags: ["Anão"],
    lifespan: "~350 anos",
    flavor: "Anões das profundezas do Subterrâneo forjados por eras de magia ctônica e despertares psiônicos após se libertarem de devoradores de mentes.",
    summary: "Visão no Escuro 36 m, Fortitude Psiônica, Resistência a Veneno e Aumentar/Invisibilidade.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 36,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Veneno"],
    saveAdvantages: ["Enfeitiçado", "Atordoado", "Envenenado"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Fortitude Psiônica",
        desc: "Você tem Vantagem em salvaguardas para evitar ou encerrar as condições Enfeitiçado ou Atordoado em si mesmo."
      },
      {
        name: "Magia dos Duergar",
        minLevel: 3,
        desc: "A partir do 3º nível, conjura Aumentar/Reduzir sem componentes materiais (1×/Descanso Longo). A partir do 5º nível, conjura Invisibilidade da mesma forma. Também pode conjurá-las com espaços apropriados (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resistência a Toxinas",
        desc: "Você tem Vantagem em salvaguardas contra a condição Envenenado e Resistência a dano Venenoso."
      },
      {
        name: "Visão no Escuro Superior",
        desc: "Enxerga até 36 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 3, circle: 2, name: "Aumentar/Reduzir", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Invisibilidade", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
