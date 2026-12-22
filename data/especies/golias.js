/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 17: ESPÉCIE — GOLIAS (PHB 2024)
   Arquivo: data/especies/golias.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de golias.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "golias",
    name: "Golias",
    enName: "Goliath",
    source: "PHB 2024",
    icon: "🏔️",
    flavor: "Descendentes dos gigantes ancestrais — rápidos (10,5 m), com capacidade de carga dobrada e dons sobrenaturais de linhagem.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 10.5,
    darkvision: 0,
    carryMultiplier: 2,
    powerfulBuild: true,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    subraceLabel: "Ancestralidade Gigante",
    subraces: [
      { id: "colina",     name: "Gigante da Colina",     desc: "Queda da Colina: ao acertar criatura Grande ou menor, pode derrubá-la Caída automaticamente (BP/Desc. Longo)." },
      { id: "nuvem",      name: "Gigante da Nuvem",      desc: "Salto das Nuvens: Ação Bônus teleporta até 9 m para espaço visível (BP/Desc. Longo)." },
      { id: "pedra",      name: "Gigante da Pedra",      desc: "Resistência da Pedra: Reação ao sofrer dano reduz o dano em 1d12 + CON (BP/Desc. Longo)." },
      { id: "tempestade", name: "Gigante da Tempestade", desc: "Trovão da Tempestade: Reação ao sofrer dano de inimigo a até 18 m causa 1d8 Elétrico nele (BP/Desc. Longo)." },
      { id: "fogo",       name: "Gigante do Fogo",       desc: "Queimadura de Fogo: ao acertar um ataque, adiciona +1d10 de dano de Fogo extra (BP/Desc. Longo)." },
      { id: "gelo",       name: "Gigante do Gelo",       desc: "Calafrio Gélido: ao acertar um ataque, adiciona +1d6 Frio e reduz o deslocamento do alvo em 3 m (BP/Desc. Longo)." }
    ],
    traits: [
      {
        name: "Ancestralidade Gigante",
        desc: "Você canaliza o poder sobrenatural da sua linhagem gigante BP vezes por Descanso Longo."
      },
      {
        name: "Porte Poderoso",
        desc: "Você tem Vantagem em testes para encerrar a condição Agarrado e conta como uma categoria de tamanho maior (×2) para capacidade de carga."
      },
      {
        name: "Forma Grande (Nv. 5)",
        minLevel: 5,
        desc: "Ação Bônus (1×/Descanso Longo, 10 min): cresce para o tamanho Grande, ganha Vantagem em testes de Força e +3 metros de deslocamento."
      }
    ],
    levelMilestones: [
      {
        id: "sp_golias_forma_grande_5",
        lvl: 5,
        kind: "info",
        title: "Forma Grande Desbloqueada (Nv. 5)",
        desc: "Ação Bônus (1×/Descanso Longo, 10 min): tamanho Grande, Vantagem em Força e +3 m de deslocamento.",
        category: "optional_reversible"
      }
    ],
    resources: [
      {
        id: "res_sp_ancestralidade_gigante",
        name: "Ancestralidade Gigante",
        max: "BP",
        rest: "long",
        minLevel: 1,
        desc: "Ativa o benefício da sua linhagem gigante."
      },
      {
        id: "res_sp_forma_grande",
        name: "Forma Grande",
        max: 1,
        rest: "long",
        minLevel: 5,
        desc: "Ação Bônus: tamanho Grande por 10 min (+3 m desl. e Vantagem em FOR)."
      }
    ]
  });
})(window);
