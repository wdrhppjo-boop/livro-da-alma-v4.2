/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 84: TÍTULOS — PATAMAR VERME PÚRPURA (24)
   Arquivo: data/titulos/verme-purpura.js
   Dependência: data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Conteúdo: Títulos #85 a #108 — "Heróis!" (Mestre Wellington — 5.5e)
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_TITULOS;
  if (!hub || typeof hub.registerTitlePack !== "function") {
    console.error("LIVRO_ALMA_TITULOS não encontrado. Carregue registro-titulos.js antes de verme-purpura.js.");
    return;
  }

  const t = hub.makeTitle;

  hub.registerTitlePack("Patamar Verme Púrpura (24)", [
    t(85, "aquele_que_tudo_ve", "Aquele que Tudo Vê", "verme_purpura", "recompensa", "exploracao", "passivo",
      "Visão Diabólica de 36 m (enxerga na escuridão mágica) e +5 na Percepção Passiva.",
      "Seus olhos brilham em vermelho vivo: você ganha Visão Diabólica de 36 m (enxerga normalmente em escuridão comum e mágica) e +5 na Percepção Passiva.",
      { passivePercepBonus: 5, devilsSightM: 36 }),
    t(86, "senhor_das_armas", "Senhor das Armas", "verme_purpura", "recompensa", "combate", "passivo",
      "Ignora Pesada/Duas Mãos; Versáteis usam maior dado; arma 2M em 1 mão ganha +1,5 m Alcance!",
      "Ignora as propriedades Pesada e Duas Mãos; armas Versáteis sempre usam o maior dado de dano; empunhar uma arma de Duas Mãos em 1 mão (com a outra livre) concede Alcance (+1,5 m) aos ataques CaC com ela.",
      { ignoreHeavyTwoHanded: true }),
    t(87, "mestre_da_magia", "Mestre da Magia", "verme_purpura", "recompensa", "magia", "ativo",
      "Escolhe 1 magia de 2º círculo da sua classe para conjurar à vontade como Truque!",
      "Escolha 1 magia de 2º círculo da lista de sua(s) classe(s): ela fica sempre preparada (sem contar no limite) e pode ser conjurada à vontade como um Truque.",
      null, { choicePrompt: "Magia de 2º círculo conjurável como Truque" }),
    t(88, "pensador", "Pensador", "verme_purpura", "recompensa", "magia", "passivo",
      "Inteligência +2 e teto máximo de INT sobe em +2.",
      "Inteligência +2 e seu valor máximo de INT aumenta em +2.",
      { attrBonus: { INT: 2 }, attrCapAdd: { INT: 2 } }),
    t(89, "alma_calma", "Alma Calma", "verme_purpura", "recompensa", "defesa", "ativo",
      "Usa sua Ação para encerrar 1 efeito de Enfeitiçado ou Amedrontado em si mesmo.",
      "Você pode usar sua Ação para encerrar 1 efeito que esteja causando Enfeitiçado ou Amedrontado em si mesmo."),
    t(90, "mente_maior", "Mente Maior", "verme_purpura", "recompensa", "divino", "passivo",
      "Sabedoria +2 e teto máximo de SAB sobe em +2.",
      "Sabedoria +2 e seu valor máximo de SAB aumenta em +2.",
      { attrBonus: { SAB: 2 }, attrCapAdd: { SAB: 2 } }),
    t(91, "balanca_justa", "Balança Justa", "verme_purpura", "recompensa", "defesa", "ativo",
      "1×/Longo divide à metade um ataque que o mataria e devolve a outra metade em acerto automático!",
      "1× / Descanso Longo, se for alvo de um ataque que o mataria instantaneamente, sofre apenas metade do dano e a outra metade é devolvida em acerto automático ao atacante.",
      { resourcePool: { id: "tit_balanca_justa", name: "Balança Justa", max: 1, rest: "long" } }),
    t(92, "translucido", "Translúcido", "verme_purpura", "recompensa", "furtividade", "passivo",
      "Invisível em Penumbra (vs sem Visão no Escuro) e Invisível na Escuridão até contra sentidos especiais!",
      "Em Penumbra, você conta como Invisível para criaturas sem Visão no Escuro (ou sentido equivalente). Em Escuridão completa, conta como Invisível até contra criaturas com esses sentidos especiais!"),
    t(93, "toxico", "Tóxico", "verme_purpura", "recompensa", "combate", "passivo",
      "Ataques Desarmados e armas CaC Leves causam +1d4 Veneno (só curável em Descanso Longo).",
      "Seus Ataques Desarmados e armas CaC com a propriedade Leve causam +1d4 de dano de Veneno adicional; PV perdidos dessa forma só podem ser recuperados após um Descanso Longo."),
    t(94, "servo_de_deus", "Servo de Deus", "verme_purpura", "recompensa", "divino", "ativo",
      "Escolhe 1 opção de Canalizar Divindade de qualquer subclasse de Clérigo 5.5e.",
      "Escolha 1 opção de Canalizar Divindade de qualquer subclasse de Clérigo (5.5e): você pode utilizá-la como um Clérigo inicial (2 usos/Descanso Longo, +1 no Curto).",
      { resourcePool: { id: "tit_servo_deus", name: "Canalizar Divindade (Título)", max: 2, rest: "long_plus1_short" } },
      { choicePrompt: "Opção de Canalizar Divindade de Clérigo escolhida" }),
    t(95, "matador_de_batalhoes", "Matador de Batalhões", "verme_purpura", "recompensa", "combate", "passivo",
      "Armas com Alcance ganham +1,5 m extra e provocam Ataque de Oportunidade ao ENTRAR no alcance!",
      "Armas com propriedade Alcance ganham +1,5 m de alcance extra, e criaturas provocam Ataque de Oportunidade também ao entrar no seu alcance."),
    t(96, "ferreiro_arcano", "Ferreiro Arcano", "verme_purpura", "recompensa", "economia", "ativo",
      "Recebe Replicar Item Mágico como um Artífice 5.5e Nv. 2 (4 Planos, 2 Itens Ativos).",
      "Obtém a característica Replicar Item Mágico como um Artífice 5.5e Nv. 2 (4 Planos de Itens Mágicos conhecidos, até 2 Itens Mágicos ativos simultâneos)."),
    t(97, "inimigo_do_estado", "Inimigo do Estado", "verme_purpura", "punicao", "furtividade", "evento",
      "Caçado por todos os guardas humanos (sem fiança); respeitado por criminosos em áreas perigosas.",
      "Evolução de Foragido: caçado por todos os guardas de assentamentos humanos; não pode mais pagar recompensa (só se entregando a julgamento). Em áreas perigosas, malfeitores o tratam com respeito e fazem favores. Continuar evolui para Procurado Vivo ou Morto."),
    t(98, "quebrador_montanhas", "Quebrador de Montanhas", "verme_purpura", "recompensa", "combate", "passivo",
      "Força +2 e teto máximo de FOR sobe em +2 (+20 kg de carga!).",
      "Força +2 e seu valor máximo de FOR aumenta em +2 (aumenta sua Capacidade de Carga em +20 kg!).",
      { attrBonus: { FOR: 2 }, attrCapAdd: { FOR: 2 } }),
    t(99, "mente_limpa", "Mente Limpa", "verme_purpura", "recompensa", "defesa", "passivo",
      "Imune a leitura de pensamentos, detecção de mentiras/tendência/tipo e telepatia indesejada.",
      "Imune a magias que leiam seus pensamentos, determinem se está mentindo, revelem sua tendência ou conheçam seu tipo de criatura; telepatia só funciona com você se você permitir."),
    t(100, "poliglota", "Poliglota", "verme_purpura", "recompensa", "social", "passivo",
      "Aprende todos os Idiomas Padrão 5.5e (+1 Idioma Raro por cada padrão que já conhecia).",
      "Aprende todos os Idiomas Padrão da 5.5e; para cada idioma padrão que já conhecia, escolhe 1 Idioma Raro em compensação."),
    t(101, "contorcionista", "Contorcionista", "verme_purpura", "recompensa", "furtividade", "passivo",
      "Destreza +2 e teto máximo de DES sobe em +2.",
      "Destreza +2 e seu valor máximo de DES aumenta em +2.",
      { attrBonus: { DES: 2 }, attrCapAdd: { DES: 2 } }),
    t(102, "combatente_especializado", "Combatente Especializado", "verme_purpura", "recompensa", "combate", "passivo",
      "Escolhe 1 tipo de arma para somar 2× o Bônus de Proficiência nas jogadas de ataque!",
      "Escolha 1 tipo específico de arma: suas jogadas de ataque com ela somam o dobro do Bônus de Proficiência (2× BP).",
      null, { choicePrompt: "Tipo específico de arma escolhida (ex.: Espada Longa, Arco Longo)" }),
    t(103, "lider_nato", "Líder Nato", "verme_purpura", "recompensa", "social", "passivo",
      "Carisma +2 e teto máximo de CAR sobe em +2.",
      "Carisma +2 e seu valor máximo de CAR aumenta em +2.",
      { attrBonus: { CAR: 2 }, attrCapAdd: { CAR: 2 } }),
    t(104, "odioso", "Odioso", "verme_purpura", "punicao", "social", "passivo",
      "Desvantagem em todas as perícias de Carisma (insistir torna o NPC Hostil; só perde com Bem-Aventurado).",
      "Você tem Desvantagem em todos os testes de perícia de Carisma; insistir após falhar torna a criatura Hostil (Atitude 5.5e). Só perde ao conquistar Bem-Aventurado."),
    t(105, "resiliente", "Resiliente", "verme_purpura", "recompensa", "defesa", "passivo",
      "Constituição +2 e teto máximo de CON sobe em +2 (recalcula PV Máximos!).",
      "Constituição +2 e seu valor máximo de CON aumenta em +2 (recalcula PV Máximos automaticamente!).",
      { attrBonus: { CON: 2 }, attrCapAdd: { CON: 2 } }),
    t(106, "decifrador", "Decifrador", "verme_purpura", "recompensa", "magia", "passivo",
      "Lê qualquer escrita não mágica (incl. Druídico/Gíria) e decifra escritas mágicas com Investigação CD 16.",
      "Lê qualquer escrita não mágica (incl. Druídico e Gíria de Ladrão). Para escritas mágicas, pode rolar Inteligência (Investigação) CD 16 para decifrar mesmo quando normalmente impossível."),
    t(107, "arcanista_maior", "Arcanista Maior", "verme_purpura", "recompensa", "magia", "passivo",
      "+1 Espaço de Magia permanente em cada círculo que já seja capaz de conjurar ao receber o Título.",
      "Ao receber este título (somente nesse momento), ganha +1 Espaço de Magia permanente em cada círculo que já seja capaz de conjurar.",
      { grantsSpellcasting: true, extraSlotPerUnlockedCircle: 1 }),
    t(108, "cancao_sublime", "Canção Sublime", "verme_purpura", "recompensa", "divino", "ativo",
      "+1d6 cura em Descanso Curto ouvindo você (Bardo: gasta 1 Inspiração p/ conjurar Oração Curativa!).",
      "Ganha Proficiência em 1 Instrumento Musical; aliados que gastarem Dados de Vida em Descanso Curto ouvindo sua música/oração curam +1d6 PV extras. Se for Bardo: em vez disso, pode gastar 1 uso de Inspiração Bárdica para conjurar Oração Curativa (5.5e) sem espaço/materiais.")
  ]);
})(window);
