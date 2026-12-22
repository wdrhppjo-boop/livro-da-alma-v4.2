/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 16: ESPÉCIE — GNOMO (PHB 2024)
   Arquivo: data/especies/gnomo.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de gnomo.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "gnomo",
    name: "Gnomo",
    enName: "Gnome",
    source: "PHB 2024",
    icon: "⚙️",
    flavor: "Mentes curiosas e astutas — naturalmente protegidos contra magias mentais e versados em ilusões ou engenhocas.",
    size: "Pequeno",
    sizeOptions: ["Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    subraceLabel: "Linhagem Gnômica",
    saveAdvantages: ["INT", "SAB", "CAR"],
    traits: [
      {
        name: "Astúcia Gnômica",
        desc: "Você tem Vantagem em todos os Testes de Resistência de Inteligência, Sabedoria e Carisma."
      }
    ],
    subraces: [
      {
        id: "gnomo_floresta",
        name: "Gnomo da Floresta",
        desc: "Conhece o truque Ilusão Menor e tem Falar com Animais sempre preparada (BP usos gratuitos/Descanso Longo + lançável com slots).",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Ilusão Menor", freePerLong: 0 },
          { minLevel: 1, circle: 1, name: "Falar com Animais", freePerLong: 2 }
        ]
      },
      {
        id: "gnomo_rochas",
        name: "Gnomo das Rochas",
        desc: "Conhece Consertar e Prestidigitação; pode gastar 10 min para criar até 3 engenhocas Miúdas mecânicas que reproduzem efeitos de Prestidigitação.",
        innateSpells: [
          { minLevel: 1, circle: 0, name: "Consertar", freePerLong: 0 },
          { minLevel: 1, circle: 0, name: "Prestidigitação", freePerLong: 0 }
        ]
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
