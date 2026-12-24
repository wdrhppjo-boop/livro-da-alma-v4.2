/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — GENASI DO AR (5e → 5.5e)
   Arquivo: data/especies/genasi-ar.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de genasi-ar.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "genasi_ar",
    name: "Genasi do Ar",
    enName: "Air Genasi",
    source: "Multiverso (5.5e)",
    icon: "🌪️",
    creatureType: "Humanoide",
    lifespan: "~120 anos",
    flavor: "Descendentes dos djinn do Plano Elemental do Ar, velozes como a brisa e capazes de canalizar relâmpagos e correntes eólicas.",
    summary: "Médio/Pequeno, Deslocamento 10,5 m, Fôlego Infinito, Resistência a Elétrico, Unir-se ao Vento e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 10.5,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Elétrico"],
    mechanics: {
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Fôlego Infinito",
        desc: "Você pode prender a respiração indefinidamente enquanto não estiver Incapacitado."
      },
      {
        name: "Resistência a Eletricidade",
        desc: "Você tem Resistência a dano Elétrico."
      },
      {
        name: "Unir-se ao Vento",
        desc: "Você conhece o truque Toque Chocante. A partir do 3º nível, conjura Queda Suave sem componentes materiais (1×/Descanso Longo). A partir do 5º nível, conjura Levitação sem componentes materiais (1×/Descanso Longo). Também pode conjurá-las com espaços apropriados (atributo INT, SAB ou CAR)."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Toque Chocante", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Queda Suave", freePerLong: 1 },
      { minLevel: 5, circle: 2, name: "Levitação", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
