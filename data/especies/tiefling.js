/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 19: ESPÉCIE — TIEFLING (PHB 2024)
   Arquivo: data/especies/tiefling.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de tiefling.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "tiefling",
    name: "Tiefling",
    enName: "Tiefling",
    source: "PHB 2024",
    icon: "😈",
    flavor: "Marcados por planos inferiores — carregam resistência elemental e magias sombrias herdadas do seu Legado Fiendish.",
    size: "Médio ou Pequeno",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    subraceLabel: "Legado Fiendish",
    traits: [
      {
        name: "Presença Sobrenatural",
        desc: "Você conhece o truque Taumaturgia."
      },
      {
        name: "Legado Fiendish",
        desc: "Você escolhe um Legado (Abissal, Ctônico ou Infernal) e seu atributo de conjuração inata (INT, SAB ou CAR), ganhando Resistência e magias nos Níveis 1, 3 e 5."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Taumaturgia", freePerLong: 0 }
    ],
    subraces: [
      {
        id: "abissal",
        name: "Abissal (Veneno)",
        damageType: "Veneno",
        resistances: ["Veneno"],
        desc: "Resistência a Veneno. Magias inatas: Rajada de Veneno (Nv. 1), Raio Adoecente (Nv. 3) e Imobilizar Pessoa (Nv. 5).",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Rajada de Veneno", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Raio Adoecente", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Imobilizar Pessoa", freePerLong: 1 }
        ]
      },
      {
        id: "ctonico",
        name: "Ctônico (Necrótico)",
        damageType: "Necrótico",
        resistances: ["Necrótico"],
        desc: "Resistência a Necrótico. Magias inatas: Toque Arrepiante (Nv. 1), Vitalidade Falsa (Nv. 3) e Raio do Enfraquecimento (Nv. 5).",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Toque Arrepiante", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Vitalidade Falsa", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Raio do Enfraquecimento", freePerLong: 1 }
        ]
      },
      {
        id: "infernal",
        name: "Infernal (Fogo)",
        damageType: "Fogo",
        resistances: ["Fogo"],
        desc: "Resistência a Fogo. Magias inatas: Raio de Fogo (Nv. 1), Repreensão Infernal (Nv. 3) e Escuridão (Nv. 5).",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Raio de Fogo", freePerLong: 0 },
          { minLevel: 3, circle: 1, name: "Repreensão Infernal", freePerLong: 1 },
          { minLevel: 5, circle: 2, name: "Escuridão", freePerLong: 1 }
        ]
      }
    ],
    resources: []
  });
})(window);
