/* ============================================================================
   LIVRO DA ALMA v5.0 — ESPAÇO RESERVADO: CRIATURAS EXCLUSIVAS DA CAMPANHA
   Arquivo: data/monstros/nd-campanha.js
   Como adicionar novas criaturas exclusivas da sua campanha:
     - Basta inserir novos objetos dentro do array `CAMPANHA_MONSTROS` abaixo
       seguindo o modelo completo (com selo ⭐ Campanha no Bestiário).
     - Você também pode criar/clonar criaturas pela interface do Bestiário
       (salvas automaticamente no dispositivo e no Backup .json).
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi || typeof monApi.registerCampaignMonsters !== "function") return;

  const CAMPANHA_MONSTROS = [
    /* Exemplo pronto (pode editar ou remover quando adicionar suas criaturas oficiais): */
    {
      id: "camp_sentinela_alma_selada",
      name: "Sentinela da Alma Selada",
      en: "Sealed Soul Sentinel",
      size: "Grande",
      type: "Constructo",
      tag: "Guardião da Campanha",
      alignment: "Leal e Neutro",
      cr: "5",
      ac: 17,
      acNote: "Placas de Ferro Estelar",
      hp: 95,
      hpFormula: "10d10 + 40",
      initBonus: 3,
      speed: { walk: 9 },
      attrs: { FOR: 20, DES: 10, CON: 18, INT: 8, SAB: 12, CAR: 6 },
      saves: { FOR: 8, CON: 7 },
      skills: { Percepção: 4 },
      resistances: ["Cortante", "Perfurante", "Concussão (não mágicos)"],
      immunities: ["Veneno", "Psíquico"],
      conditionImmunities: ["Amedrontado", "Enfeitiçado", "Envenenado", "Exaustão", "Paralisado", "Petrificado"],
      senses: "Visão no Escuro 18 m",
      languages: "Entende Comum e Celestial, mas não fala",
      habitats: ["Subterrâneo", "Urbano", "Planos"],
      treasure: "Armamentos, 1 Orbe Incomum (Espadas ou Armaduras Pesadas)",
      traits: [
        { name: "Forma Imutável", desc: "A Sentinela é imune a qualquer magia ou efeito que altere sua forma." },
        { name: "Núcleo de Relíquia", desc: "Ao ser reduzida a 0 PV, seu núcleo explode em raio de 3 m (TR DES CD 14 ou 3d6 de dano de Energia, metade em sucesso)." }
      ],
      actions: [
        { name: "Ataques Múltiplos", desc: "A Sentinela realiza dois ataques de Alabarda Rúnica." },
        { name: "Alabarda Rúnica", atkType: "Corpo a Corpo", atkBonus: 8, reach: "3 m", dmg: "1d10+5", dmgType: "Cortante", extraDmg: "1d6 Energia", desc: "Ataque com Arma Corpo a Corpo: +8 para acertar, alcance 3 m, um alvo. Acerto: 10 (1d10 + 5) Cortante + 3 (1d6) Energia." },
        { name: "Pulso Repulsor (Recarga 5–6)", save: "FOR CD 15", dmg: "3d8", dmgType: "Energia", desc: "Onda em cone de 4,5 m: criaturas falham em TR FOR CD 15 sofrendo 13 (3d8) de dano de Energia e sendo empurradas 3 m e derrubadas Caídas." }
      ],
      reactions: [
        { name: "Interceptar Golpe", desc: "Quando um aliado a 1,5 m é alvo de ataque, a Sentinela impõe Desvantagem à jogada de ataque." }
      ],
      lore: "Criatura-modelo do espaço exclusivo da campanha. Edite ou adicione suas próprias criaturas aqui em data/monstros/nd-campanha.js."
    }
  ];

  monApi.registerCampaignMonsters(CAMPANHA_MONSTROS);
})(window);
