/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 51: METAMAGIA & INVOCAÇÕES MÍSTICAS
   Arquivo: data/magias/metamagia-invocacoes.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo:
     - 10 Opções Oficiais de Metamagia (Feiticeiro 5.5e / PHB 2024)
     - 18 Invocações Místicas Oficiais (Bruxo 5.5e / PHB 2024) com nível mínimo
       e pré-requisitos estruturados para validação no Grimório
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerMetamagicPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue data/magias/motor-magias.js antes de metamagia-invocacoes.js.");
    return;
  }

  const METAMAGIC_55E = [
    {
      id: "mm_cuidadosa", name: "Magia Cuidadosa", enName: "Careful Spell", cost: "1 PF", costPoints: 1,
      desc: "Escolhe até CAR criaturas (mín. 1) que passam automaticamente no TR e sofrem 0 dano se a magia desse metade em sucesso."
    },
    {
      id: "mm_distante", name: "Magia Distante", enName: "Distant Spell", cost: "1 PF", costPoints: 1,
      desc: "Dobra o alcance da magia (ou muda alcance Toque para 9 metros)."
    },
    {
      id: "mm_estendida", name: "Magia Estendida", enName: "Extended Spell", cost: "1 PF", costPoints: 1,
      desc: "Dobra a duração (máx. 24h) e concede Vantagem em TR de Constituição para manter Concentração nesta magia."
    },
    {
      id: "mm_potencializ", name: "Magia Potencializada", enName: "Empowered Spell", cost: "1 PF", costPoints: 1,
      stackable: true,
      desc: "Rerrola até CAR dados de dano (mín. 1) e fica com os novos resultados (combinável com outra Metamagia)."
    },
    {
      id: "mm_acelerada", name: "Magia Acelerada", enName: "Quickened Spell", cost: "2 PF", costPoints: 2,
      desc: "Muda o tempo de conjuração de 1 Ação para 1 Ação Bônus (não pode conjurar outra magia de 1º+ círculo no mesmo turno)."
    },
    {
      id: "mm_teleguiada", name: "Magia Teleguiada", enName: "Seeking Spell", cost: "1 PF", costPoints: 1,
      stackable: true,
      desc: "Se errar uma jogada de ataque mágico, rerrola o d20 (combinável com outra Metamagia)."
    },
    {
      id: "mm_sutil", name: "Magia Sutil", enName: "Subtle Spell", cost: "1 PF", costPoints: 1,
      desc: "Conjura sem componentes Verbais, Somáticos ou Materiais sem custo (imune a Contramagia se não percebida)."
    },
    {
      id: "mm_transmutada", name: "Magia Transmutada", enName: "Transmuted Spell", cost: "1 PF", costPoints: 1,
      desc: "Troca o tipo de dano da magia entre Ácido, Elétrico, Fogo, Frio, Trovejante ou Veneno."
    },
    {
      id: "mm_duplicada", name: "Magia Duplicada", enName: "Twinned Spell", cost: "1 PF", costPoints: 1,
      desc: "Na 5.5e: aumenta em +1 o círculo efetivo de uma magia que adicione alvos extras em upcast (ex.: Enfeitiçar Pessoa, Imobilizar Pessoa)."
    },
    {
      id: "mm_elevada", name: "Magia Elevada", enName: "Heightened Spell", cost: "2 PF", costPoints: 2,
      desc: "Impõe Desvantagem a 1 alvo em TODOS os Testes de Resistência contra esta magia."
    }
  ];

  const ELDRITCH_INVOCATIONS_55E = [
    {
      id: "inv_pacto_lamina", name: "Pacto da Lâmina", enName: "Pact of the Blade", minLvl: 1, prereq: null,
      desc: "Ação Bônus: conjura ou vincula uma arma corpo a corpo usando CAR no ataque/dano (pode causar Necrótico, Psíquico ou Radiante)."
    },
    {
      id: "inv_pacto_tomo", name: "Pacto do Tomo", enName: "Pact of the Tome", minLvl: 1, prereq: null,
      desc: "Recebe Livro das Sombras com 3 truques e 2 rituais de 1º círculo de qualquer lista de classe."
    },
    {
      id: "inv_pacto_corrente", name: "Pacto da Corrente", enName: "Pact of the Chain", minLvl: 1, prereq: null,
      desc: "Aprende Convocar Familiar com formas especiais (Diabrete, Pseudodragão, Quasit, Sprite, Esfinge da Maravilha, Girino Slaad, Esqueleto)."
    },
    {
      id: "inv_armadura_somb", name: "Armadura das Sombras", enName: "Armor of Shadows", minLvl: 1, prereq: null,
      desc: "Conjura Armadura Arcana em si mesmo à vontade sem gastar espaço de magia."
    },
    {
      id: "inv_rajada_agoniz", name: "Rajada Agonizante", enName: "Agonizing Blast", minLvl: 2, prereq: "Truque de Bruxo de dano", repeatable: true,
      desc: "Soma seu modificador de CAR nas rolagens de dano de um truque de Bruxo escolhido (repetível para outro truque)."
    },
    {
      id: "inv_rajada_repuls", name: "Rajada Repulsiva", enName: "Repelling Blast", minLvl: 2, prereq: "Truque de Bruxo de ataque", repeatable: true,
      desc: "Ao acertar um alvo Grande ou menor com o truque escolhido, empurra-o até 3 metros diretamente para longe."
    },
    {
      id: "inv_lanca_mistica", name: "Lança Mística", enName: "Eldritch Spear", minLvl: 2, prereq: "Truque de Bruxo de alcance ≥ 3 m", repeatable: true,
      desc: "Aumenta o alcance de um truque de Bruxo escolhido em +9 m × nível de Bruxo (até 90 m+)."
    },
    {
      id: "inv_visao_diabo", name: "Visão do Diabo", enName: "Devil's Sight", minLvl: 2, prereq: null,
      desc: "Enxerga normalmente em escuridão comum e escuridão mágica até 36 metros."
    },
    {
      id: "inv_mascara_faces", name: "Máscara das Muitas Faces", enName: "Mask of Many Faces", minLvl: 2, prereq: null,
      desc: "Conjura Disfarçar-se à vontade sem gastar espaço de magia."
    },
    {
      id: "inv_mente_mistica", name: "Mente Mística", enName: "Eldritch Mind", minLvl: 2, prereq: null,
      desc: "Concede Vantagem em Testes de Resistência de Constituição para manter Concentração."
    },
    {
      id: "inv_vigor_demon", name: "Vigor Demoníaco", enName: "Fiendish Vigor", minLvl: 2, prereq: null,
      desc: "Conjura Vitalidade Falsa em si mesmo à vontade (sempre recebe o valor máximo de 12 PV Temporários!)."
    },
    {
      id: "inv_licoes_antig", name: "Lições dos Antigos", enName: "Lessons of the First Ones", minLvl: 2, prereq: null, repeatable: true,
      desc: "Recebe um Talento de Origem à escolha (repetível para talentos diferentes)."
    },
    {
      id: "inv_lamina_sedenta", name: "Lâmina Sedenta", enName: "Thirsting Blade", minLvl: 5, prereq: "inv_pacto_lamina",
      desc: "Requer Pacto da Lâmina: realiza 2 ataques com sua arma de pacto ao usar a ação Atacar."
    },
    {
      id: "inv_destruicao_el", name: "Destruição Mística", enName: "Eldritch Smite", minLvl: 5, prereq: "inv_pacto_lamina",
      desc: "Requer Pacto da Lâmina: 1×/turno ao acertar, gasta espaço de Pacto para +1d8 Energia (+1d8/círculo) e derruba alvo Enorme− Caído."
    },
    {
      id: "inv_um_com_sombras", name: "Um com as Sombras", enName: "One with Shadows", minLvl: 5, prereq: null,
      desc: "Enquanto estiver em penumbra ou escuridão, conjura Invisibilidade em si mesmo à vontade."
    },
    {
      id: "inv_sugador_vida", name: "Sugador de Vida", enName: "Lifedrinker", minLvl: 9, prereq: "inv_pacto_lamina",
      desc: "Requer Pacto da Lâmina: 1×/turno ao acertar causa +1d6 Necrótico/Psíquico/Radiante e pode gastar 1 Dado de Vida para se curar."
    },
    {
      id: "inv_lamina_devorad", name: "Lâmina Devoradora", enName: "Devouring Blade", minLvl: 12, prereq: "inv_lamina_sedenta",
      desc: "Requer Lâmina Sedenta: realiza 3 ataques com sua arma de pacto ao usar a ação Atacar!"
    },
    {
      id: "inv_olhos_bruxa", name: "Visão da Bruxa", enName: "Witch Sight", minLvl: 15, prereq: null,
      desc: "Adquire Visão Verdadeira permanente com alcance de 9 metros."
    }
  ];

  global.LIVRO_ALMA_MAGIAS.registerMetamagicPack(METAMAGIC_55E);
  global.LIVRO_ALMA_MAGIAS.registerInvocationsPack(ELDRITCH_INVOCATIONS_55E);
})(window);
