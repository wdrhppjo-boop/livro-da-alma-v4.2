/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 20: ESPÉCIE — AASIMAR (PHB 2024)
   Arquivo: data/especies/aasimar.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de aasimar.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "aasimar",
    name: "Aasimar",
    enName: "Aasimar",
    source: "PHB 2024",
    icon: "✨",
    flavor: "Tocados pelos Planos Superiores — combinam toque curativo, resistência celestial e uma transformação radiante ou sombria no 3º nível.",
    size: "Médio ou Pequeno",
    sizeOptions: ["Médio", "Pequeno"],
    speed: 9,
    darkvision: 18,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    resistances: ["Necrótico", "Radiante"],
    traits: [
      {
        name: "Resistência Celestial",
        desc: "Você tem Resistência a dano Necrótico e a dano Radiante."
      },
      {
        name: "Mãos Curativas",
        desc: "Ação (1×/Descanso Longo): toca 1 criatura para restaurar um número de d4 em Pontos de Vida igual ao seu Bônus de Proficiência."
      },
      {
        name: "Portador da Luz",
        desc: "Você conhece o truque Luz (atributo de conjuração: Carisma)."
      },
      {
        name: "Revelação Celestial (Nv. 3)",
        minLevel: 3,
        desc: "Ação Bônus (1×/Descanso Longo, 1 min): escolha Asas Celestiais (Voo igual ao deslocamento), Radiância Interna (Luz Plena 3 m + BP dano Radiante em inimigos adjacentes) ou Mortalha Necrótica (TR CAR ou Amedrontado em 3 m). Uma vez por turno causa +BP dano extra (Radiante ou Necrótico)."
      }
    ],
    innateSpells: [
      { minLevel: 1, circle: 0, name: "Luz", freePerLong: 0 }
    ],
    levelMilestones: [
      {
        id: "sp_aasimar_revelacao_3",
        lvl: 3,
        kind: "info",
        title: "Revelação Celestial Desbloqueada (Nv. 3)",
        desc: "Ação Bônus (1×/Descanso Longo, 1 min): alterna livremente a cada ativação entre Asas Celestiais, Radiância Interna ou Mortalha Necrótica.",
        category: "optional_reversible"
      }
    ],
    resources: [
      {
        id: "res_sp_maos_curativas",
        name: "Mãos Curativas (Aasimar)",
        max: 1,
        rest: "long",
        minLevel: 1,
        desc: "Ação: toca 1 criatura para curar BP×d4 PV."
      },
      {
        id: "res_sp_revelacao_celestial",
        name: "Revelação Celestial",
        max: 1,
        rest: "long",
        minLevel: 3,
        desc: "Ação Bônus (1 min): Asas Celestiais, Radiância Interna ou Mortalha Necrótica (+BP dano 1×/turno)."
      }
    ]
  });
})(window);
