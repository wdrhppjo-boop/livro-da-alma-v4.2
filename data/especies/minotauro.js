/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.5: ESPÉCIE — MINOTAURO (5e → 5.5e)
   Arquivo: data/especies/minotauro.js
   Dependência: data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
   Adaptação 5.5e: Sem bônus de atributo na espécie (valem os da Origem).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_ESPECIES || typeof global.LIVRO_ALMA_ESPECIES.registerSpecies !== "function") {
    console.error("LIVRO_ALMA_ESPECIES não encontrado. Carregue registro-especies.js antes de minotauro.js.");
    return;
  }

  global.LIVRO_ALMA_ESPECIES.registerSpecies({
    id: "minotauro",
    name: "Minotauro",
    enName: "Minotaur",
    source: "Multiverso (5.5e)",
    icon: "🐂",
    creatureType: "Humanoide",
    lifespan: "~100 anos",
    flavor: "Guerreiros bovinos de força imponente e senso de direção sobrenatural, temidos por romper linhas inimigas com investidas devastadoras.",
    summary: "Chifres 1d6 Perfurante, Investida Chifruda (Disparada + Bônus), Chifres Marteladores (empurra 3 m) e Memória Labiríntica.",
    size: "Médio",
    sizeOptions: ["Médio"],
    speed: 9,
    darkvision: 0,
    carryMultiplier: 1,
    hpPerLevelBonus: 0,
    longRestHours: 8,
    mechanics: {
      unarmedAttack: { name: "Chifres", die: "1d6", damageType: "Perfurante" }
    },
    traits: [
      {
        name: "Chifres",
        desc: "Você possui chifres que podem ser usados em golpes desarmados. Em um acerto, causam dano Perfurante igual a 1d6 + seu modificador de Força."
      },
      {
        name: "Chifres Marteladores",
        desc: "Imediatamente após atingir uma criatura com um ataque corpo a corpo como parte da ação Atacar em seu turno, você pode usar uma Ação Bônus para tentar empurrá-la com seus chifres. O alvo (no máximo uma categoria de tamanho maior que você e a até 1,5 m) deve passar em um TR de Força (CD 8 + seu BP + seu mod. de Força) ou será empurrado até 3 metros para longe de você."
      },
      {
        name: "Investida Chifruda",
        desc: "Imediatamente após usar a ação Disparada no seu turno e se mover ao menos 6 metros, você pode realizar um ataque corpo a corpo com seus Chifres como uma Ação Bônus."
      },
      {
        name: "Memória Labiríntica",
        desc: "Você sempre sabe em qual direção fica o norte e tem Vantagem em qualquer teste de Sabedoria (Sobrevivência) que fizer para navegar ou rastrear."
      }
    ],
    innateSpells: [],
    resources: []
  });
})(window);
