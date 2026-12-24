/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.3: ESPÉCIE — GENASI DA ÁGUA (5e → 5.5e)
   Arquivo: data/especies/genasi-agua.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de genasi-agua.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "genasi_agua",
    name: "Genasi da Água",
    enName: "Water Genasi",
    source: "Multiverso (5.5e)",
    icon: "💧",
    creatureType: "Humanoide",
    lifespan: "~120 anos",
    flavor: "Descendentes dos marids do Plano Elemental da Água, adaptados à vida subaquática e portadores da força das marés.",
    summary: "Médio/Pequeno, Natação 9 m, Anfíbio, Resistência a Ácido, Chamado da Onda e Visão no Escuro 18 m.",
    size: "Médio",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    castingAttrChoice: true,
    resistances: ["Ácido"],
    mechanics: {
      swim: true,
      castingAttrChoice: true
    },
    traits: [
      {
        name: "Anfíbio",
        desc: "Você pode respirar ar e água, e possui deslocamento de natação igual ao seu deslocamento de caminhada."
      },
      {
        name: "Chamado da Onda",
        desc: "Você conhece o truque Bolha Ácida. A partir do 3º nível, conjura Criar ou Destruir Água (1×/Descanso Longo). A partir do 5º nível, conjura Caminhar sobre as Águas sem componentes materiais (1×/Descanso Longo). Também pode conjurá-las com espaços apropriados (atributo INT, SAB ou CAR)."
      },
      {
        name: "Resistência a Ácido",
        desc: "Você tem Resistência a dano Ácido."
      },
      {
        name: "Visão no Escuro",
        desc: "Enxerga até 18 metros na meia-luz como luz plena e na escuridão como meia-luz (em tons de cinza)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Bolha Ácida", freePerLong: 0 },
      { minLevel: 3, circle: 1, name: "Criar ou Destruir Água", freePerLong: 1 },
      { minLevel: 5, circle: 3, name: "Caminhar sobre as Águas", freePerLong: 1 }
    ],
    resources: []
  });
})(window);
