/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 12
   Arquivo: data/monstros/nd-12.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_12_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_arcanaloth",
      "source": "MM2024",
      "priority": 1,
      "name": "Arcanaloth",
      "en": "Arcanaloth",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 175,
      "hpFormula": "27d8 + 54",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 14,
        "INT": 20,
        "SAB": 16,
        "CAR": 17
      },
      "saves": {
        "DES": 5,
        "CON": 6,
        "INT": 9,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 7,
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Todos; telepatia 36 m",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer fora de Gehenna, seu corpo se dissolve em icor e ele ganha um novo corpo instantaneamente em Gehenna com todos os seus PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Tomo das Almas",
          "desc": "Enquanto segura ou carrega o tomo, o arcanaloth pode usar Garra Banidora. O tomo tem CA 17, 35 PV, Imunidade a Necrótico, Veneno e Psíquico, regenera todos os PV ao fim de cada turno e vira pó a 0 PV ou quando o arcanaloth morre (pode criar outro em um Descanso Curto ou Longo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O arcanaloth faz três ataques de Rajada Infernal. Pode substituir um deles por Garra Banidora."
        },
        {
          "name": "Rajada Infernal",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d12+5",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 1,5 m ou distância 36 m. Acerto: 31 (4d12 + 5) Necrótico."
        },
        {
          "name": "Garra Banidora (Requer Tomo das Almas)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "extraDmg": "3d12 Psíquico",
          "save": "CAR CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (2d4 + 5) Cortante mais 19 (3d12) Psíquico, e TR CAR CD 17. Falha: preso em um semiplano dentro do Tomo das Almas (Incapacitado); repete o TR ao fim de cada turno para escapar. Se falhar 3 vezes lá dentro, fica vinculado ao tomo e só escapa se o tomo chegar a 0 PV."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 17), sem componentes materiais. À vontade: Alterar-se, Detectar Magia, Identificar, Mãos Mágicas, Prestidigitação. 1/dia cada: Contato Extraplanar, Detectar Pensamentos, Porta Dimensional, Limpar a Mente."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte",
          "desc": "Teleporta-se até 9 m para um espaço desocupado que possa ver."
        }
      ],
      "reactions": [
        {
          "name": "Contramágica",
          "desc": "Lança Contramágica em resposta ao gatilho da magia, usando Inteligência."
        }
      ],
      "lore": "Yugoloths manipuladores e eruditos que acumulam segredos arcanos e aprisionam inimigos nas páginas de seus tomos."
    },
    {
      "id": "mm24_erinyes",
      "source": "MM2024",
      "priority": 1,
      "name": "Erínia",
      "en": "Erinyes",
      "size": "Médio",
      "type": "Ínfero",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 18,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 7,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 18,
        "INT": 14,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 8,
        "CAR": 8
      },
      "skills": {
        "Percepção": 6,
        "Persuasão": 8
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 16",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Diabólica",
          "desc": "Se morrer fora dos Nove Infernos, desaparece em fumaça sulfurosa e ganha novo corpo instantaneamente nos Nove Infernos com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Corda Mágica",
          "desc": "Enquanto carrega a corda (CA 20, 90 PV, Imune a Veneno/Psíquico), pode usar Corda Enredante. Restaura em Descanso Curto ou Longo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Murchadora e pode usar Corda Enredante."
        },
        {
          "name": "Espada Murchadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante mais 11 (2d10) Necrótico."
        },
        {
          "name": "Corda Enredante (Requer Corda Mágica)",
          "save": "FOR CD 16",
          "dmg": "4d6",
          "dmgType": "Energia",
          "desc": "TR FOR CD 16, criatura visível a até 36 m. Falha: 14 (4d6) Energia e fica Contida até a corda ser destruída, a erínia soltar com ação bônus ou usar novamente."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingida por ataque corpo a corpo enquanto empunha uma arma. Adiciona +4 à CA contra aquele ataque."
        }
      ],
      "lore": "Anjos caídos blindados que perseguem implacavelmente perjuros e almas condenadas pelos planos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_pirate_admiral",
      "source": "MM 2024",
      "priority": 1,
      "name": "Almirante Pirata",
      "en": "Pirate Admiral",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 20,
      "hp": 182,
      "hpFormula": "28d8 + 56",
      "initBonus": 10,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 22,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "FOR": 6,
        "DES": 10,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 10,
        "Atletismo": 6,
        "Percepção": 6
      },
      "gear": [
        "Pistola",
        "Cimitarra"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Implementos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cimitarra ou Pistola em qualquer combinação."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 16 (3d6 + 6) Cortante mais 7 (2d6) Veneno, e o alvo sofre Enfeitiçado ou Envenenado (escolha do pirata) até o início do próximo turno do pirata."
        },
        {
          "name": "Pistola",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "9/27 m",
          "dmg": "4d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +10, alcance 9/27 m. Acerto: 28 (4d10 + 6) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Reagrupar (1/Dia)",
          "desc": "Escolhe até três outras criaturas visíveis a até 9 m; até o início do próximo turno do pirata, elas têm Vantagem em jogadas de ataque e testes de resistência."
        }
      ],
      "reactions": [
        {
          "name": "Postura Defensiva",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +4 à CA contra ataques corpo a corpo (incluindo o gatilho) até o início do próximo turno."
        }
      ],
      "lore": "Senhores de armadas piratas capazes de desafiar marinhas nacionais e fundar reinos corsários."
    },
    {
      "id": "mm24_archmage",
      "source": "MM 2024",
      "priority": 1,
      "name": "Arquimago",
      "en": "Archmage",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Mago",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 17,
      "acNote": "Armadura Arcana",
      "hp": 170,
      "hpFormula": "31d8 + 31",
      "initBonus": 7,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 20,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "INT": 9,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 13,
        "História": 9,
        "Percepção": 6
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado (com Limpar a Mente)"
      ],
      "gear": [
        "Varinha"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Comum mais cinco outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana, Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Rajada Arcana."
        },
        {
          "name": "Rajada Arcana",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "45 m",
          "dmg": "4d10+5",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 1,5 m ou distância 45 m. Acerto: 27 (4d10 + 5) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 17). À vontade: Detectar Magia, Detectar Pensamentos, Disfarçar-se, Invisibilidade, Luz, Armadura Arcana (incluída na CA), Mãos Mágicas, Prestidigitação. 2/dia cada: Voo, Relâmpago (7º círculo). 1/dia cada: Cone de Frio (9º círculo), Limpar a Mente (lançada antes do combate), Vidência, Teleporte."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso (3/Dia)",
          "desc": "Lança Passo Nebuloso usando Inteligência."
        }
      ],
      "reactions": [
        {
          "name": "Magia Protetora (3/Dia)",
          "desc": "Lança Contramágica ou Escudo Arcano em resposta ao gatilho usando Inteligência."
        }
      ],
      "lore": "Mestres supremos da magia arcana cercados por relíquias, segredos ocultos e servos mágicos."
    },
    {
      "id": "mm24_archpriest",
      "source": "MM 2024",
      "priority": 1,
      "name": "Arquissacerdote",
      "en": "Archpriest",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Clérigo",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 16,
      "acNote": "Cota de Malha",
      "hp": 240,
      "hpFormula": "32d8 + 96",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 17,
        "INT": 14,
        "SAB": 21,
        "CAR": 14
      },
      "saves": {
        "FOR": 7,
        "CON": 7,
        "INT": 6,
        "SAB": 9
      },
      "skills": {
        "Intuição": 9,
        "Medicina": 9,
        "Percepção": 9,
        "Religião": 10
      },
      "gear": [
        "Cota de Malha",
        "Símbolo Sagrado"
      ],
      "senses": "Percepção passiva 19",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada Radiante."
        },
        {
          "name": "Rajada Radiante",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "4d10+5",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9, alcance 1,5 m ou distância 18 m. Acerto: 27 (4d10 + 5) Radiante."
        },
        {
          "name": "Palavra Sagrada (Recarga 4–6)",
          "save": "SAB CD 17",
          "dmg": "6d6",
          "dmgType": "Radiante",
          "desc": "TR SAB CD 17, cada inimigo em emanação de 6 m. Falha: 21 (6d6) Radiante e fica Atordoado até o fim do próximo turno do arquissacerdote. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 17), sem componentes materiais. À vontade: Luz, Taumaturgia. 1/dia cada: Coluna de Chamas (6º círculo), Restauração Maior, Reviver os Mortos, Zona da Verdade."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (3/Dia)",
          "desc": "Lança Bênção, Dissipar Magia, Palavra Curativa ou Restauração Menor usando Sabedoria."
        }
      ],
      "lore": "Líderes religiosos supremos e canais diretos de poder divino capazes de realizar grandes milagres."
    },
    {
      "id": "mm24_questing_knight",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavaleiro em Busca",
      "en": "Questing Knight",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 18,
      "acNote": "Armadura de Placas",
      "hp": 202,
      "hpFormula": "27d8 + 81",
      "initBonus": 7,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "FOR": 9,
        "CON": 7,
        "SAB": 5,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 5,
        "Persuasão": 8
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "gear": [
        "Espada Grande",
        "Arco Longo",
        "Armadura de Placas"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Aura de Bravura",
          "desc": "Criaturas à escolha do cavaleiro em uma emanação de 9 m têm Imunidade a Enfeitiçado e Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Grande ou Arco Longo em qualquer combinação."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "5d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 22 (5d8) Radiante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "5d8 Radiante",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 12 (2d8 + 3) Perfurante mais 22 (5d8) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16). 1/dia cada: Luz do Dia, Dissipar o Bem e o Mal, Restauração Maior, Montaria Fantasmagórica."
        }
      ],
      "lore": "Campeões andantes movidos por votos solenes de abater monstros, recuperar artefatos ou restaurar sua honra."
    },
    {
      "id": "mm24_githzerai_psion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Psiônico Githzerai",
      "en": "Githzerai Psion",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Neutro",
      "cr": "12",
      "ac": 18,
      "hp": 169,
      "hpFormula": "26d8 + 52",
      "initBonus": 8,
      "speed": {
        "walk": 12,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 15,
        "INT": 19,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "FOR": 5,
        "DES": 8,
        "INT": 8,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 8,
        "Intuição": 8,
        "Percepção": 8
      },
      "senses": "Percepção passiva 18",
      "languages": "Comum, Gith",
      "habitats": [
        "Planos (Limbo)"
      ],
      "treasure": "Arcana, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Distorção Psíquica."
        },
        {
          "name": "Distorção Psíquica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d10+4",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou distância 36 m. Acerto: 26 (4d10 + 4) Psíquico, e o alvo fica Enfeitiçado até o início do próximo turno do githzerai OU Caído (se Grande ou menor), à escolha do githzerai."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 16), sem componentes. À vontade: Mãos Mágicas (invisível). 1/dia cada: Viagem Planar, Ver o Invisível."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Psiônica",
          "desc": "Lança Queda Suave ou Escudo Arcano em resposta ao gatilho, sem componentes, usando Inteligência."
        }
      ],
      "lore": "Líderes psiônicos de santuários githzerai que conduzem incursões rrakkma contra colônias de devoradores de mentes."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_archdruid",
      "source": "MPMM",
      "priority": 2,
      "name": "Arquidruida",
      "en": "Archdruid",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Druida",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 14,
      "hp": 154,
      "hpFormula": "28d8 + 28",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 12,
        "INT": 12,
        "SAB": 20,
        "CAR": 11
      },
      "saves": {
        "INT": 5,
        "SAB": 9
      },
      "skills": {
        "Medicina": 9,
        "Natureza": 5,
        "Percepção": 9
      },
      "senses": "Percepção passiva 19",
      "languages": "Druídico mais quaisquer dois idiomas",
      "habitats": [
        "Floresta",
        "Montanha",
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Implementos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado ou Incendiar; pode substituir um por Conjuração."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "6d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão mais 21 (6d6) Veneno."
        },
        {
          "name": "Incendiar",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "6d6+5",
          "dmgType": "Fogo",
          "desc": "Ataque Mágico à Distância: +9, alcance 36 m. Acerto: 26 (6d6 + 5) Fogo e o alvo fica Cego até o início do próximo turno do arquidruida."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17. À vontade: Emaranhar, Falar com Animais, Sentido Feral. 3/dia cada: Dominar Fera, Fogo das Fadas, Mensageiro Animal, Passo Arbóreo. 1/dia cada: Comunhão com a Natureza (ação), Curar Ferimentos em Massa."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma (2/Dia)",
          "desc": "Transforma-se por até 9 h em Besta ou Elemental de ND 6 ou menor, mantendo PV atuais/máximos, idiomas, Conjuração e esta Ação Bônus (ataques contam como mágicos)."
        }
      ],
      "lore": "Guardião supremo de bosques e santuários naturais capaz de assumir forma de grandes feras e elementais."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_gray_render",
      "source": "MPMM",
      "priority": 2,
      "name": "Dilacerador Cinzento",
      "en": "Gray Render",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "12",
      "ac": 19,
      "hp": 189,
      "hpFormula": "18d10 + 90",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 20,
        "INT": 3,
        "SAB": 6,
        "CAR": 8
      },
      "saves": {
        "FOR": 8,
        "CON": 9
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 17 (2d12 + 4) Perfurante; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 13 (2d8 + 4) Cortante, mais 10 (3d6) Concussão se o alvo estiver Caído."
        }
      ],
      "reactions": [
        {
          "name": "Frenesi Sangrento",
          "desc": "Ao sofrer dano, faz um ataque de Garra contra uma criatura aleatória ao alcance (exceto seu mestre)."
        }
      ],
      "lore": "Monstro colossal, feroz e pouco inteligente que busca se vincular a uma criatura sapiente para protegê-la até a morte."
    },
    {
      "id": "mpmm_duergar_despot",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Déspota",
      "en": "Duergar Despot",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 21,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": -3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 5,
        "CON": 19,
        "INT": 15,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "CON": 8,
        "SAB": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Motor Psíquico",
          "desc": "Ao sofrer crítico ou cair a 0 PV, explode causando 14 (4d6) Psíquico em cada criatura a 1,5 m."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho de Ferro e dois de Pisada Esmagadora (após um ataque, pode mover seu deslocamento sem provocar ataques de oportunidade); pode substituir um por Jato Flamejante."
        },
        {
          "name": "Punho de Ferro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 23 (4d8 + 5) Concussão; se Grande ou menor, TR FOR CD 17 ou empurrado até 9 m e Caído."
        },
        {
          "name": "Pisada Esmagadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (1d10 + 5) Concussão, ou 21 (3d10 + 5) contra alvo Caído."
        },
        {
          "name": "Jato Flamejante",
          "save": "DES CD 16",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "desc": "Linha de 30 m × 1,5 m: TR DES CD 16 ou 18 (4d8) Fogo (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 12, sem componentes. À vontade: Ilusão Arcana, Mãos Mágicas. 1/dia: Nuvem Fétida."
        }
      ],
      "lore": "Tirano duergar que substituiu membros por próteses mecânicas colossais movidas a poder psiônico."
    },
    {
      "id": "mpmm_eidolon",
      "source": "MPMM",
      "priority": 2,
      "name": "Eidolon",
      "en": "Eidolon",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 9,
      "hp": 63,
      "hpFormula": "18d8 - 18",
      "initBonus": -1,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 8,
        "CON": 9,
        "INT": 14,
        "SAB": 19,
        "CAR": 16
      },
      "saves": {
        "SAB": 8
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Planície",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de objeto comum."
        },
        {
          "name": "Animação Sagrada (Recarga 5–6)",
          "desc": "Entrando no espaço de uma Estátua Sagrada, desaparece dentro dela e a anima (CA 19, 95 PV, FOR 19, CON 19, Aparência Falsa CD 18; sai com Ação Bônus ou ao cair a 0 PV)."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra efeitos que expulsem mortos-vivos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Pavor Divino",
          "save": "SAB CD 15",
          "desc": "Não-mortos-vivos a até 18 m que o vejam: TR SAB CD 15 ou Amedrontados por 1 min (devem usar Disparada para fugir, ou ficam Atordoados se encurralados; repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Estátua Sagrada — Ataques Múltiplos",
          "desc": "Enquanto habita uma Estátua Sagrada (Constructo Grande, CA 19, 95 PV [10d10+40], Desl. 7,5 m, FOR 19/DES 8/CON 19), faz dois ataques de Pancada (+8, 3 m, 43 [6d12+4] Concussão) ou Rocha (+8, 18/72 m, 37 [6d10+4] Concussão)."
        }
      ],
      "lore": "Espírito guardião sagrado forjado da alma de um devoto para proteger templos e animar Estátuas Sagradas contra profanadores."
    },
    {
      "id": "mpmm_boneclaw",
      "source": "MPMM",
      "priority": 2,
      "name": "Garrad'osso",
      "en": "Boneclaw",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 15,
        "INT": 13,
        "SAB": 15,
        "CAR": 9
      },
      "saves": {
        "DES": 7,
        "CON": 6,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 6
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum mais um idioma do seu mestre",
      "habitats": [
        "Ártico",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Rejuvenescimento",
          "desc": "Enquanto seu mestre maligno viver, reforma-se com PV máximos em 1d10 horas a até 1,5 km dele."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Perfuradora."
        },
        {
          "name": "Garra Perfuradora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "3d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 4,5 m. Acerto: 20 (3d10 + 4) Perfurante mais 11 (2d10) Necrótico; pode puxar até 3 m e Agarrar (CD 14; 2 garras)."
        },
        {
          "name": "Pulo das Sombras (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "5d12+2",
          "dmgType": "Necrótico",
          "desc": "Em meia-luz/escuridão, criaturas à escolha a até 4,5 m fazem TR CON CD 14 ou sofrem 34 (5d12 + 2) Necrótico; depois teleporta-se até 18 m para meia-luz/escuridão levando 1 criatura agarrada."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Alcance Mortal",
          "desc": "Quando uma criatura entra a até 4,5 m dele, faz um ataque de Garra Perfuradora contra ela."
        }
      ],
      "lore": "Mago que falhou em se tornar lich, vinculado eternamente ao coração cheio de ódio de um mestre maligno."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_frost_giant_everlasting_one",
      "source": "MPMM",
      "priority": 2,
      "name": "Gigante do Gelo Eviterno",
      "en": "Frost Giant Everlasting One",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 15,
      "hp": 189,
      "hpFormula": "14d12 + 98",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 25,
        "DES": 9,
        "CON": 24,
        "INT": 9,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "FOR": 11,
        "CON": 11,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Gigante",
      "habitats": [
        "Costa",
        "Ártico"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Cabeças Adicionais",
          "desc": "25% de chance de ter mais de uma cabeça (Vantagem em Percepção e em TR contra Amedrontado, Atordoado, Cego, Enfeitiçado, Surdo ou Inconsciente)."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado se sofrer Ácido ou Fogo; só morre iniciando turno a 0 PV sem regenerar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado Grande ou Rocha."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d12+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 26 (3d12 + 7) Cortante, ou 30 (3d12 + 11) em fúria."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 11,
          "range": "18/72 m",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +11, alcance 18/72 m. Acerto: 29 (4d10 + 7) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Fúria de Vaprak (Recarga DC/DL)",
          "desc": "Por 1 min: Vantagem em testes/TR de Força, +4 de dano em ataques corpo a corpo e Resistência a Concussão, Perfurante e Cortante."
        }
      ],
      "lore": "Gigante do gelo que devorou um troll em ritual a Vaprak, ganhando regeneração monstruosa, fúria e mutações."
    },
    {
      "id": "mpmm_githyanki_kithrak",
      "source": "MPMM",
      "priority": 2,
      "name": "Githyanki Kith'rak",
      "en": "Githyanki Kith'rak",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gith",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 18,
      "hp": 180,
      "hpFormula": "24d8 + 72",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 17,
        "INT": 16,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "CON": 7,
        "INT": 7,
        "SAB": 6
      },
      "skills": {
        "Intimidação": 7,
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Gith",
      "habitats": [
        "Deserto",
        "Montanha",
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Grande."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "5d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante mais 17 (5d6) Psíquico."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 15, sem componentes. À vontade: Mãos Mágicas (invisível). 3/dia cada: Indetectável (pessoal), Turvar. 1/dia cada: Telecinese, Transição Planar."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Astral (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        },
        {
          "name": "Incitar as Tropas",
          "desc": "Encerra magicamente Enfeitiçado e Amedrontado de si e de aliados visíveis a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Ganha +4 na CA contra um ataque corpo a corpo visível enquanto empunha arma corpo a corpo."
        }
      ],
      "lore": "Campeão e comandante tático githyanki que lidera cem guerreiros em incursões pelo multiverso."
    },
    {
      "id": "mpmm_ki_rin",
      "source": "MPMM",
      "priority": 2,
      "name": "Ki-rin",
      "en": "Ki-rin",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "12",
      "ac": 20,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 3,
      "speed": {
        "walk": 18,
        "fly": 36
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 16,
        "INT": 19,
        "SAB": 20,
        "CAR": 20
      },
      "skills": {
        "Intuição": 9,
        "Percepção": 9,
        "Religião": 8
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Deserto",
        "Planície",
        "Montanha",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Casco e um de Chifre, ou dois ataques de Fogo Sagrado."
        },
        {
          "name": "Casco",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d4+5",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 10 (2d4 + 5) Energia."
        },
        {
          "name": "Chifre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 14 (2d8 + 5) Radiante."
        },
        {
          "name": "Fogo Sagrado",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "3d8+5",
          "dmgType": "Radiante",
          "desc": "Ataque Mágico à Distância: +9, alcance 36 m. Acerto: 18 (3d8 + 5) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17, sem componentes materiais. À vontade: Imagem Maior (6º círculo), Luz, Taumaturgia. 3/dia cada: Curar Ferimentos, Dissipar Magia, Restauração Menor, Remeter. 1/dia cada: Acalmar Emoções, Banimento, Caminhar no Vento, Criar Comida e Água, Proteção contra o Bem e o Mal, Revivificar, Restauração Maior, Transição Planar."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até metade de seu deslocamento sem provocar ataques de oportunidade."
        },
        {
          "name": "Pulverizar",
          "cost": 1,
          "desc": "Faz um ataque de Casco, Chifre ou Fogo Sagrado."
        }
      ],
      "lairActions": [
        "Criar Conforto / Madeira / Pedra e Metal (Iniciativa 20, 1/descanso longo): materializa mobiliário, madeira (cubo 3 m) ou pedra/metal (cubo 0,6 m por 1 h) no covil."
      ],
      "lore": "Nobre guardião celestial dourado celebrado como arauto de boa sorte, justiça e equilíbrio contra o mal."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_oinoloth",
      "source": "MPMM",
      "priority": 2,
      "name": "Oinoloth",
      "en": "Oinoloth",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Yugoloth",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 18,
        "INT": 17,
        "SAB": 16,
        "CAR": 19
      },
      "saves": {
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Enganação": 8,
        "Intimidação": 8,
        "Percepção": 7
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Abissal, Infernal, Telepatia 18 m",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Planar (Gehenna)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e usa Conjuração ou Teleporte."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "extraDmg": "4d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante mais 22 (4d10) Necrótico."
        },
        {
          "name": "Cura Corrompida (Recarga 6)",
          "desc": "Toca criatura voluntária a 1,5 m: recupera todos os PV e remove 1 doença ou condição (Cego/Surdo/Paralisado/Envenenado), mas impõe 1 nível de exaustão e reduz PV máx. em 7 (2d6)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Detectar Magia, Dissipar Magia, Escuridão, Imobilizar Monstro, Invisibilidade (pessoal). 1/dia cada: Enfraquecer Intelecto, Globo de Invulnerabilidade."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 18 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Emissário das Pragas (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "4d6",
          "dmgType": "Veneno",
          "desc": "Contamina esfera de 9 m por 24 h (plantas murcham): entrar ou iniciar turno exige TR CON CD 16 ou 14 (4d6) Veneno e Envenenado (não recupera PV; a cada 24 h repete TR ou perde 5 [1d10] PV máx.; 3 sucessos curam)."
        }
      ],
      "lore": "Arauto da pestilência yugoloth contratado como último recurso para dizimar cercos e exércitos inteiros com pragas."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_warlord",
      "source": "MPMM",
      "priority": 2,
      "name": "Senhor da Guerra",
      "en": "Warlord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 18,
      "hp": 229,
      "hpFormula": "27d8 + 108",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 18,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "FOR": 9,
        "DES": 7,
        "CON": 8
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 8,
        "Percepção": 5,
        "Persuasão": 8
      },
      "senses": "Percepção passiva 15",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Indomável (3/Dia)",
          "desc": "Pode refazer uma salvaguarda em que falhou."
        },
        {
          "name": "Sobrevivente",
          "desc": "Recupera 10 PV no início do turno se estiver com menos da metade dos PV (e pelo menos 1 PV)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou Arco Curto."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +7, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "legendaryActions": [
        {
          "name": "Comandar Aliado",
          "cost": 1,
          "desc": "Aliado visível a até 9 m faz ataque corpo a corpo com Vantagem usando sua Reação."
        },
        {
          "name": "Ataque com Arma",
          "cost": 1,
          "desc": "Faz um ataque de Espada Grande ou Arco Curto."
        },
        {
          "name": "Amedrontar Inimigo (2 Ações)",
          "cost": 2,
          "desc": "Criatura visível a até 9 m faz TR SAB CD 16 ou fica Amedrontada até o fim de seu próximo turno."
        }
      ],
      "lore": "Comandante marcial lendário de carisma avassalador capaz de liderar exércitos e virar o rumo de guerras inteiras."
    },
    {
      "id": "mpmm_yuan_ti_anathema",
      "source": "MPMM",
      "priority": 2,
      "name": "Yuan-ti Anátema",
      "en": "Yuan-ti Anathema",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 13,
        "CON": 19,
        "INT": 19,
        "SAB": 17,
        "CAR": 20
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 11
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 21",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura Ofidiofóbica",
          "desc": "Não-serpente/yuan-ti escolhido que inicie turno a até 9 m faz TR SAB CD 17 ou fica Amedrontado por serpentes e yuan-ti (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Seis Cabeças",
          "desc": "Vantagem em TR contra Amedrontado, Atordoado, Cego, Enfeitiçado, Surdo ou Inconsciente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Forma de Anátema)",
          "desc": "Faz dois ataques de Garra e um de Enxurrada de Mordidas."
        },
        {
          "name": "Garra (Forma de Anátema)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Enxurrada de Mordidas (Forma de Anátema)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "6d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 27 (6d6 + 6) Perfurante mais 14 (4d6) Veneno."
        },
        {
          "name": "Constrição (Forma de Cobra)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +10, alcance 4,5 m (alvo Grande ou menor). Acerto: 16 (3d6 + 6) Concussão mais 7 (2d6) Ácido, Agarrado (CD 16), Contido e sofre o dano novamente no início de cada turno (máx. 1)."
        },
        {
          "name": "Conjuração (Forma de Anátema)",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Amizade Animal (serpentes). 3/dia cada: Emaranhar, Escuridão, Medo, Polimorfar, Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em cobra constritora Enorme ou volta à forma original."
        }
      ],
      "lore": "Semideus serpentino imortal de seis cabeças nascido de rituais sangrentos que governa impérios yuan-ti."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_herald_of_blood",
      "source": "ToB",
      "priority": 4,
      "name": "Arauto do Sangue",
      "en": "Herald of Blood",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 15,
      "hp": 115,
      "hpFormula": "10d12 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 20,
        "INT": 14,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "FOR": 10,
        "CON": 9,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 6,
        "Percepção": 7
      },
      "resistances": [
        "Elétrico",
        "Perfurante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 17",
      "languages": "Comum, Dialeto do Vazio, Dracônico, Infernal",
      "habitats": [
        "Subterrâneo",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Armadura Sanguínea",
          "desc": "Anula completamente o dano e os efeitos do primeiro ataque recebido a cada rodada."
        },
        {
          "name": "Derretimento pelo Toque",
          "desc": "Em crítico ou iniciando turno com alvo agarrado, dissolve item de metal/madeira (mágico: TR DES CD 17)."
        }
      ],
      "actions": [
        {
          "name": "Protoplasma Engolfador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d12+6",
          "dmgType": "Cortante",
          "save": "DES CD 17",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 19 (2d12 + 6) Cortante; TR DES CD 17 ou Agarrado (CD 16) sofrendo 39 (6d12) Ácido no início de cada turno do arauto (sem limite de alvos)."
        },
        {
          "name": "Dom do Sangue",
          "desc": "Transforma feérico, humano ou goblin voluntário em megera escarlate."
        }
      ],
      "bonusActions": [
        {
          "name": "Concessão de Fúria Sanguínea",
          "desc": "Concede Vantagem em ataques por 3 rodadas a uma criatura viva; ao fim, ela sofre +1 exaustão e 13 (2d12) Necrótico."
        },
        {
          "name": "Forma Humanoide",
          "desc": "Alterna à vontade entre forma humanoide e vórtice de sangue."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover-se",
          "cost": 1,
          "desc": "Move até metade de seu deslocamento."
        },
        {
          "name": "Chamado de Sangue (2 Ações)",
          "cost": 2,
          "desc": "Todas as criaturas a 1,5 m: +10, 39 (6d12) Necrótico e TR CON CD 17 ou +1 nível de exaustão."
        },
        {
          "name": "Majestoso Ragnarok (3 Ações)",
          "cost": 3,
          "desc": "Criaturas visíveis a até 30 m sofrem 32 (5d12) Necrótico e fazem TR CAR CD 15: falha fica permanentemente Cega e +2 exaustão; sucesso +1 exaustão sem cegueira."
        }
      ],
      "lore": "Profeta profano de 6 metros formado por um vórtice vivo de sangue e ossos que exige sacrifícios sangrentos."
    },
    {
      "id": "tob_nihilith",
      "source": "ToB",
      "priority": 4,
      "name": "Nihilete",
      "en": "Nihilith",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "swim": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 9,
        "CON": 15,
        "INT": 18,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "CON": 6,
        "INT": 8,
        "SAB": 6
      },
      "skills": {
        "História": 12,
        "Percepção": 10
      },
      "resistances": [
        "Ácido/Elétrico/Fogo/Trovão (forma etérea)",
        "Concussão/Perfurante/Cortante não mágicos (material)"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (forma etérea)"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Dialeto do Vazio, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Subaquático",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Fortitude de Morto-Vivo",
          "desc": "Ao cair a 0 PV (exceto Radiante/crítico), TR CON CD 5 + dano ou fica com 1 PV."
        },
        {
          "name": "Estado Dual",
          "desc": "Alterna entre forma material (res. dano não mágico) e etérea (voo 12 m, imune dano não mágico)."
        },
        {
          "name": "Aura do Vazio",
          "desc": "Criatura viva que inicie turno a 1,5 m faz TR CON CD 14 ou sofre lentidão até próx. turno (alvos infectados sofrem 7 [2d6] Frio)."
        },
        {
          "name": "Telepatia Infectante",
          "desc": "Quem se comunica telepaticamente ou usa ataque psíquico contra ele faz TR SAB CD 14 ou contrai a doença do Tentáculo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo (material) ou três de Toque Decadente (etérea)."
        },
        {
          "name": "Tentáculo (Forma Material)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 12 (2d6 + 5) Concussão; TR CON CD 14 ou contrai doença (pele viscosa após 1 min, só cura imerso em água, 1d12 Ácido/10 min fora d'água; morto ergue-se em 1d6 rodadas como Zumbi Nihilético)."
        },
        {
          "name": "Toque Decadente (Forma Etérea)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (3d6 + 4) Necrótico."
        },
        {
          "name": "Cauda (Forma Material)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Escravizar (3/Dia)",
          "save": "SAB CD 14",
          "desc": "Criatura visível a até 9 m: TR SAB CD 14 ou Enfeitiçada sob controle do nihilete (repete TR ao sofrer dano ou a 1,6 km)."
        }
      ],
      "bonusActions": [
        {
          "name": "Troca de Forma",
          "desc": "Alterna à vontade entre forma material e forma etérea."
        }
      ],
      "reactions": [
        {
          "name": "Corpo do Vazio",
          "desc": "Reduz a 0 o dano de uma única fonte (dano Radiante é reduzido apenas à metade)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar",
          "cost": 1,
          "desc": "Faz teste de Sabedoria (Percepção)."
        },
        {
          "name": "Golpe de Cauda",
          "cost": 1,
          "desc": "Faz um ataque de Cauda."
        },
        {
          "name": "Esgotamento Psíquico (2 Ações)",
          "cost": 2,
          "desc": "Criatura Enfeitiçada sofre 10 (3d6) Psíquico e o nihilete cura o mesmo valor."
        }
      ],
      "lairActions": [
        "Absorção de Vazio (Iniciativa 20): drena 18 (6d6) PV divididos entre Zumbis Nihiléticos a até 9 m para se curar (ou usa ações de covil de abolete)."
      ],
      "lore": "Abolete morto-vivo corrompido pelo Vazio entre planos que alterna entre forma material e etérea e comanda zumbis nihiléticos."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_fleshbearer",
      "source": "ToB",
      "priority": 4,
      "name": "Carnelífero",
      "en": "Fleshbearer",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 187,
      "hpFormula": "22d10 + 66",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 17,
        "INT": 12,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 4,
        "DES": 8
      },
      "skills": {
        "Enganação": 4,
        "Furtividade": 8,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Atordoado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 15",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        },
        {
          "name": "Morte Sorrateira",
          "desc": "Criatura que inicie turno a até 9 m faz TR CON CD 15 ou sofre 14 (4d6) Necrótico."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início do turno (bloqueado se sofrer Fogo ou Radiante)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Esporão Ósseo ou dois de Olhar Torturante."
        },
        {
          "name": "Esporão Ósseo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 17 (2d12 + 4) Cortante (pode mudar para Concussão/Perfurante com Ação Bônus) mais 11 (2d10) Necrótico; se ambos acertarem, Agarrado (CD 10)."
        },
        {
          "name": "Olhar Torturante",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 36 m (máx. 1/turno no mesmo alvo): TR SAB CD 15 ou 18 (4d8) Psíquico e Paralisada 1d4 rodadas (metade sem paralisar em sucesso)."
        },
        {
          "name": "Corte",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante; em crítico, +27 (5d10) Cortante, TR CON CD 12 ou decepa e absorve um membro e cura igual ao dano cortante."
        }
      ],
      "lore": "Massa voadora de cadáveres fundidos em forma de borboleta macabra que obriga presas a escolher entre a morte ou perder um membro."
    },
    {
      "id": "tob_bonepowder_ghoul",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal Pulveriosso",
      "en": "Bonepowder Ghoul",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 18,
      "hp": 195,
      "hpFormula": "26d6 + 104",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 18,
        "INT": 19,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 9,
        "CON": 8,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 6
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Darakhul, Dracônico, Anão",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Atravessa espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Coalescência",
          "desc": "Ao drenar vida com Pó de Túmulo, pode assumir forma sólida por 1 min por ponto de dano necrótico causado."
        },
        {
          "name": "Proteção contra Expulsão",
          "desc": "Ele e qualquer outro carniçal a até 9 m têm Vantagem em TR contra expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Energia",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 18 (3d8 + 5) Perfurante mais 2 (1d4) Energia; TR CON CD 17 ou Paralisado 1d4+1 rodadas; Humanoide faz 2º TR CON CD 19 ou contrai Febre Darakhul."
        },
        {
          "name": "Pó de Túmulo",
          "save": "DES CD 19",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Cone de 12 m: TR DES CD 19 ou 18 (4d8) Necrótico, além de TR CON CD 17 ou Febre Darakhul."
        },
        {
          "name": "Redemoinho (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "12d10",
          "dmgType": "Cortante",
          "desc": "Cubo de 6 m: TR DES CD 17 ou 66 (12d10) Cortante e perde 1d6 FOR (metade sem perda de FOR em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18 (+10 ataque), sem componentes materiais. À vontade: Dissipar Magia, Escuridão, Raio do Enfraquecimento, Toque Necrótico. 3/dia cada: Cegueira/Surdez, Círculo da Morte (10d6). 1/dia: Dedo da Morte."
        }
      ],
      "lore": "Carniçal ancestral reduzido a um redemoinho inteligente de pó de ossos e dentes após décadas de inanição extrema."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_chort_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Ínfer",
      "en": "Chort Devil",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 18,
      "hp": 187,
      "hpFormula": "15d8 + 120",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 20,
        "CON": 26,
        "INT": 18,
        "SAB": 20,
        "CAR": 20
      },
      "saves": {
        "FOR": 11,
        "DES": 9,
        "CON": 12,
        "INT": 8,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 11,
        "Enganação": 9,
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Celestial, Comum, Dracônico, Infernal, Primordial, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Diabólicas",
          "desc": "Qualquer arma empunhada causa +10 (3d6) Fogo (incluído no Ranseur)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Ranseur Flamejante ou três de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d4+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 12 (2d4 + 7) Cortante e reduz CAR do alvo em 2 (1d4)."
        },
        {
          "name": "Ranseur Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "1d10+7",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 12 (1d10 + 7) Perfurante mais 10 (3d6) Fogo."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17 (+9 ataque), sem componentes materiais. À vontade: Círculo Mágico, Teleporte, Turvar. 3/dia: Raio Ardente (5 raios). 1/dia cada: Celeridade, Coluna de Chamas, Dissipar Magia, Dominar Pessoa."
        }
      ],
      "lore": "Diabo negociador de focinho suíno e pernas de bode que recita publicamente contratos infernais para arruinar reputações."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_dragon_eel",
      "source": "ToB",
      "priority": 4,
      "name": "Enguia-Dragão",
      "en": "Dragon Eel",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 18,
      "hp": 230,
      "hpFormula": "20d12 + 100",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 26,
        "DES": 12,
        "CON": 20,
        "INT": 14,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "FOR": 12,
        "DES": 5,
        "INT": 6,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 12,
        "Intuição": 5,
        "Percepção": 6
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Caído",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Primordial",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Condição Anfíbia Limitada",
          "desc": "Respira ar e água, mas precisa submergir a cada 6 h."
        },
        {
          "name": "Toque Eletrizante",
          "desc": "Tocar ou acertá-la corpo a corpo causa 5 (1d10) Elétrico."
        },
        {
          "name": "Flutuação na Tempestade",
          "desc": "Durante tempestades, voa com deslocamento de 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Golpe da Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "4d8+8",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Elétrico",
          "save": "CON CD 18",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 26 (4d8 + 8) Perfurante mais 5 (1d10) Elétrico; TR CON CD 18 ou Paralisado por 1d4 rodadas."
        },
        {
          "name": "Golpe da Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "5d8+8",
          "dmgType": "Concussão",
          "extraDmg": "1d10 Elétrico",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 30 (5d8 + 8) Concussão mais 5 (1d10) Elétrico e empurra 3 m."
        },
        {
          "name": "Sopro Elétrico (Recarga 6)",
          "save": "DES CD 18",
          "dmg": "10d10",
          "dmgType": "Elétrico",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 18 ou 55 (10d10) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Serpente dracônica elétrica e magnética que comanda piratas costeiros e nada pelo ar durante tempestades."
    },
    {
      "id": "tob_son_of_fenris",
      "source": "ToB",
      "priority": 4,
      "name": "Filho de Fenris",
      "en": "Son of Fenris",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 175,
      "hpFormula": "14d12 + 84",
      "initBonus": 3,
      "speed": {
        "walk": 18,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 26,
        "DES": 16,
        "CON": 23,
        "INT": 16,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "CON": 10,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 7,
        "Intimidação": 6,
        "Religião": 7
      },
      "resistances": [
        "Psíquico",
        "Radiante"
      ],
      "immunities": [
        "Elétrico",
        "Frio",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Sentido Sísmico 30 m, Visão Verdadeira 18 m; Percepção passiva 14",
      "languages": "Anão, Celestial, Comum, Dracônico, Élfico, Gigante, Infernal, Telepatia 18 m",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em Percepção por audição ou olfato."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Atropelar em Investida",
          "desc": "Movendo até 6 m em linha reta e acertando Pancada, alvo faz TR FOR CD 18 ou Caído (permite outra Pancada como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "1,5 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Veneno",
          "desc": "Ataque Corpo a Corpo: +12, alcance 1,5 m. Acerto: 19 (2d10 + 8) Perfurante mais 5 (1d10) Veneno e Agarrado (Grande ou menor, CD 18; se já agarrado, Engole: Cego, Contido, 28 [8d6] Ácido/turno; 45+ dano interno exige TR CON CD 17 para expelir)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "2d10+8",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +12, alcance 4,5 m. Acerto: 19 (2d10 + 8) Concussão."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 18",
          "dmg": "10d8",
          "dmgType": "Ácido",
          "desc": "Linha de 18 m × 3 m: TR DES CD 18 ou 45 (10d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Conjuração (Clérigo 15º nível)",
          "desc": "Sabedoria, CD 16 (+8 ataque), sem componentes materiais. Truques: Acudir os Moribundos, Chama Sagrada, Luz, Orientação, Taumaturgia. 1º (4): Comando, Perdição, Raio Guia, Santuário. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Silêncio. 3º (3): Animar Mortos, Dissipar Magia, Rogar Maldição. 4º (3): Banimento, Localizar Criatura, Proteção contra Morte. 5º (2): Contágio, Vidência. 6º (1): Moléstia. 7º (1): Transição Planar. 8º (1): Terremoto."
        }
      ],
      "lore": "Lobo demoníaco colossal de língua bífida e poder divino venerado por cultos desesperados no inverno profundo."
    },
    {
      "id": "tob_hoard_golem",
      "source": "ToB",
      "priority": 4,
      "name": "Golem de Tesouro",
      "en": "Hoard Golem",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 18,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 15,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "saves": {
        "CON": 9
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 4
      },
      "immunities": [
        "Psíquico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Ataque de Maravilhamento",
          "desc": "Enquanto imóvel, criaturas a até 36 m têm Desvantagem em Percepção distraídas pelo tesouro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "6d10+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 39 (6d10 + 6) Concussão."
        },
        {
          "name": "Redemoinho Assaltante (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "6d10+7",
          "dmgType": "Concussão",
          "desc": "Vira redemoinho de 6 m por até 3 rodadas (imune a Cortante/Perfurante): criaturas no espaço fazem TR DES CD 17 ou 40 (6d10 + 7) Concussão e perdem seus itens visíveis mais valiosos (metade sem roubo em sucesso)."
        }
      ],
      "lore": "Pilha viva de 9 toneladas de ouro, joias e armas (mín. 5.000 PO) animada por dragões paranoicos para vigiar a si mesma."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_akyishigal",
      "source": "ToB",
      "priority": 4,
      "name": "Akyishigal, Lorde Demônio das Baratas",
      "en": "Akyishigal, Demon Lord of Cockroaches",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 18,
      "hp": 138,
      "hpFormula": "12d10 + 72",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12,
        "burrow": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 22,
        "INT": 19,
        "SAB": 14,
        "CAR": 24
      },
      "saves": {
        "FOR": 9,
        "DES": 7,
        "CON": 10,
        "SAB": 6,
        "CAR": 11
      },
      "skills": {
        "Acrobacia": 11,
        "Atletismo": 9,
        "Furtividade": 11,
        "Percepção": 6
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 18 m; Percepção passiva 16",
      "languages": "Abissal, Comum, Dracônico, Élfico, Infernal, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Manto de Fúria (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "2d10",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Por 5 rodadas: ataques contra ele têm Desvantagem; criatura viva que inicie turno a 1,5 m sofre 11 (2d10) Perfurante + 10 (3d6) Veneno e Envenenado 1 h (TR CON CD 17 metade do veneno sem envenenar; dissipa com 30+ dano não resistido)."
        },
        {
          "name": "Invocar Demônio (1/Dia)",
          "desc": "Invoca um Demônio Chasme a até 18 m por 1 minuto."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 19 (+11 ataque), sem componentes materiais. À vontade: Círculo Mágico, Detectar o Bem e o Mal, Teleporte. 3/dia: Dissipar Magia, Metamorfose (vermes), Praga de Insetos (6º). 1/dia: Contágio (febre imunda)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Teleporte / Deslizar (2 ações máx./rodada)",
          "cost": 1,
          "desc": "Teleporta para ponto visível ou ataca e move 6 m sem provocar oportunidades."
        },
        {
          "name": "Conjuração (2 Ações)",
          "cost": 2,
          "desc": "Conjura Praga de Insetos (6º círculo)."
        }
      ],
      "lore": "Lorde demônio imundo das baratas que corrompe cidades por dentro através de cultos subterrâneos persistentes."
    },
    {
      "id": "tob_gug",
      "source": "ToB",
      "priority": 4,
      "name": "Gugue",
      "en": "Gug",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 270,
      "hpFormula": "20d12 + 140",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 25,
        "INT": 10,
        "SAB": 8,
        "CAR": 14
      },
      "saves": {
        "FOR": 12,
        "DES": 4,
        "CON": 11,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 11,
        "Furtividade": 4,
        "Percepção": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Confusão",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 72 m; Percepção passiva 13",
      "languages": "Dialeto Obscuro, Gigante, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada, dois de Pisão ou um de cada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d8+7",
          "dmgType": "Concussão",
          "save": "CON CD 19",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 16 (2d8 + 7) Concussão; atingido 2x no mesmo turno faz TR CON CD 19 ou +1 nível de exaustão."
        },
        {
          "name": "Pisão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d12+7",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +11, alcance 3 m. Acerto: 20 (2d12 + 7) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Força Imponente",
          "desc": "Ergue até 1,8 tonelada."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover-se / Atacar",
          "cost": 1,
          "desc": "Move metade do deslocamento ou faz Pancada/Pisão."
        },
        {
          "name": "Agarrão",
          "cost": 1,
          "desc": "Ataque Corpo a Corpo +11 (3 m): alvo fica Agarrado (CD 17)."
        },
        {
          "name": "Engolir",
          "cost": 1,
          "desc": "Engole alvo agarrado: 26 (3d12 + 7) Concussão + 13 (2d12) Ácido/turno, Cego e Contido (75+ dano em 1 turno expele)."
        },
        {
          "name": "Arremesso",
          "cost": 1,
          "desc": "Arremessa alvo Grande ou menor agarrado por 2d4×3 m (dobro se Pequeno) causando 20 (2d12 + 7) Concussão."
        }
      ],
      "lore": "Gigante subterrâneo banido pelos deuses que caça carniçais e darakhuls nas profundezas e ergue cidades de monolitos."
    },
    {
      "id": "tob_bear_king",
      "source": "ToB",
      "priority": 4,
      "name": "Rei Urso",
      "en": "Bear King",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Leal e Neutro",
      "cr": "12",
      "ac": 18,
      "hp": 133,
      "hpFormula": "14d8 + 70",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 20,
        "INT": 12,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "FOR": 9,
        "DES": 4,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 9,
        "Intimidação": 7,
        "Percepção": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Élfico, Gigante, Silvestre",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em Percepção que dependa do olfato."
        },
        {
          "name": "Regeneração (Híbrida/Urso)",
          "desc": "Recupera 10 PV no início do turno se tiver ao menos 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou à distância (em forma híbrida/urso, faz mais uma Mordida)."
        },
        {
          "name": "Mordida (Híbrida/Urso)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (1d10 + 5) Perfurante + criatura viva faz TR CON CD 17 no início do turno ou sofre 10 (3d6) hemorragia cumulativa (Medicina CD 12 ou cura mágica estanca)."
        },
        {
          "name": "Garras (Híbrida/Urso)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Malho (Híbrida/Urso)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "save": "FOR CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Concussão (2 acertos no mesmo turno: TR FOR CD 17 ou Caído)."
        },
        {
          "name": "Azagaia (Humanoide)",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/18 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +9, alcance 9/18 m. Acerto: 8 (1d6 + 5) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Forma Alternativa",
          "desc": "Assume forma Grande de Urso-Pardo ou Híbrido (ou volta a Humanoide Médio)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque Corpo a Corpo",
          "cost": 1,
          "desc": "Faz um ataque de Garras ou Malho."
        },
        {
          "name": "Arremesso de Mel",
          "cost": 1,
          "desc": "Ataque à distância +9 (9 m): alvo fica Contido (CD 17)."
        },
        {
          "name": "Rugido Amedrontador (2 Ações)",
          "cost": 2,
          "desc": "Inimigos a até 27 m que ouçam fazem TR SAB CD 15 ou ficam Amedrontados 1 min (imune 24h após passar)."
        }
      ],
      "lairActions": [
        "Abelhas Gigantes (Iniciativa 20): invoca até 8 Abelhas Gigantes (estatísticas de Vespa Gigante).",
        "Polimorfia Ursina: alvo visível faz TR CON CD 15 ou vira Urso-Pardo atacando inimigos do Rei (repete TR no início do turno).",
        "Tremor: raio 6 m — TR FOR CD 15 ou 7 (2d6) Concussão e Caído (terreno difícil até próxima iniciativa 20)."
      ],
      "lore": "Mesikammen, o Velho Patas de Mel — soberano feérico metamorfo de Bjeornheim, mestre das abelhas gigantes e dos ursos licantropos."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_mavka",
      "source": "ToB",
      "priority": 4,
      "name": "Mavka",
      "en": "Mavka",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 170,
      "hpFormula": "20d8 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 18,
        "INT": 13,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "FOR": 9,
        "DES": 6,
        "CON": 8,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 9,
        "Natureza": 5,
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Frio"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 15",
      "languages": "Comum, Infernal, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Montaria de Pesadelo",
          "desc": "Vinculada a um Pesadelo (acompanhada 95% do tempo)."
        },
        {
          "name": "Hipersensibilidade à Luz Solar",
          "desc": "Sofre 20 Radiante ao iniciar turno sob sol e tem Desvantagem em ataques e testes."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 23 (4d8 + 5) Concussão mais 11 (2d10) Necrótico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. Constante: Proteção contra o Bem e o Mal. À vontade: Criar ou Destruir Água, Luzes Dançantes, Raio de Bruxa, Raio de Gelo, Resistência. 3/dia cada: Escuridão, Imobilizar Pessoa, Infligir Ferimentos, Invisibilidade, Silêncio. 1/dia cada: Animar Mortos, Cegueira/Surdez, Contágio, Dissipar Magia, Rogar Maldição, Toque Vampírico."
        }
      ],
      "lore": "Dríade carbonizada reanimada como vampira morta-viva vinculada a um Pesadelo flamejante."
    },
    {
      "id": "tob_skein_witch",
      "source": "ToB",
      "priority": 4,
      "name": "Moira da Meada",
      "en": "Skein Witch",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 20,
      "hp": 162,
      "hpFormula": "25d8 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 12,
        "CON": 14,
        "INT": 16,
        "SAB": 20,
        "CAR": 20
      },
      "saves": {
        "INT": 8,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "História": 8,
        "Intuição": 15,
        "Percepção": 15
      },
      "resistances": [
        "Radiante"
      ],
      "immunities": [
        "Elétrico",
        "Fogo",
        "Psíquico"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 25",
      "languages": "Celestial, Telepatia 30 m",
      "habitats": [
        "Planar (Planos Exteriores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Modificar o Destino (3/Dia)",
          "desc": "Ao falhar em uma salvaguarda, escolhe ter sucesso e reflete o efeito com Desvantagem em um inimigo a até 9 m."
        },
        {
          "name": "Destino Selado (1/Dia)",
          "desc": "Sintoniza-se com o destino mortal de um grupo (desintegra-se a até 9 m de um Baralho das Surpresas)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Fios Inexoráveis."
        },
        {
          "name": "Fios Inexoráveis",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "9 m",
          "dmg": "5d8+5",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 9 m. Acerto: 27 (5d8 + 5) Radiante e impõe +1 falha acumulada contra morte se cair a 0 PV antes de descanso longo (3 acertos = morte imediata a 0 PV)."
        },
        {
          "name": "Destinos Atados (1/Dia)",
          "save": "SAB CD 18",
          "desc": "Criatura a 18 m faz TR SAB CD 18 ou tem seu destino atado a um aliado aleatório (dano e condições sofridos por um recaem sobre o outro até subir de nível, Cura Completa ou Banquete de Heróis)."
        },
        {
          "name": "Onda de Distorção do Destino (Recarga 5–6)",
          "save": "SAB CD 18",
          "dmg": "10d10",
          "dmgType": "Energia",
          "desc": "Cone de 18 m: TR SAB CD 18 ou 55 (10d10) Energia e redistribui condições entre os que falharam (metade sem redistribuir em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nebuloso",
          "desc": "Teleporta-se até 9 m."
        }
      ],
      "lore": "Tecelã celestial translúcida cheia de ampulhetas no lugar dos órgãos que tece e corta os fios do destino mortal."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_titanoboa",
      "source": "ToB",
      "priority": 4,
      "name": "Titanoboa",
      "en": "Titanoboa",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 14,
      "hp": 232,
      "hpFormula": "15d20 + 75",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "climb": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 3
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escorregadia",
          "desc": "Passa por espaços de 3 m sem se espremer (1,5 m espremendo) se não engoliu algo Enorme nas últimas 24 h."
        },
        {
          "name": "Escamas Brilhantes",
          "desc": "Sob luz plena, quem olhar a até 9 m faz TR SAB CD 17 ou fica Atordoado até próx. turno (pode desviar o olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "3d8+8",
          "dmgType": "Perfurante",
          "save": "DES CD 18",
          "desc": "Acerto: 21 (3d8 + 8) Perfurante; Enorme ou menor faz TR DES CD 18 ou Engolido (Cego, Contido, Cobertura Total, 21 [6d6] Ácido/turno; 30+ dano interno exige TR CON CD 15 para não regurgitar)."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "3d12+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 27 (3d12 + 8) Concussão, Agarrado (CD 18) e Contido (máx. 1)."
        }
      ],
      "lore": "Serpente colossal de 24 metros e 2,7 toneladas cujas escamas iridescentes hipnotizam e atordoam exploradores nas selvas."
    },
    {
      "id": "tob_ancient_titan",
      "source": "ToB",
      "priority": 4,
      "name": "Titã Ancestral",
      "en": "Ancient Titan",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "Titã",
      "alignment": "Neutro e Bom",
      "cr": "12",
      "ac": 15,
      "hp": 198,
      "hpFormula": "12d20 + 72",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 27,
        "DES": 13,
        "CON": 22,
        "INT": 16,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "CON": 10,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 12,
        "Intimidação": 9,
        "Percepção": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Comum, Gigante, Primordial, Titânico, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Montanha",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Grande ou dois de Arco Longo."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "8d6+8",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +12, alcance 3 m. Acerto: 36 (8d6 + 8) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/192 m",
          "dmg": "4d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 45/192 m. Acerto: 19 (4d8 + 1) Perfurante."
        },
        {
          "name": "Singularidade Sobrenatural (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "8d6",
          "dmgType": "Energia",
          "desc": "Raio 18 m a até 30 m: TR CON CD 17 ou 28 (8d6) Energia, Caído e puxado 1d6×3 m (+1d6 Concussão/3 m); cria Campo Antimagia de 18 m (que não afeta o titã) até fim do próx. turno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. 3/dia: Palavra de Poder: Atordoar. 1/dia: Palavra de Poder: Matar."
        }
      ],
      "lore": "Prole imortal de 18 metros de um deus primordial capaz de proferir palavras de poder e criar singularidades antimagia."
    },
    {
      "id": "tob_tosculi_hive_queen",
      "source": "ToB",
      "priority": 4,
      "name": "Tôsculi Rainha de Colmeia",
      "en": "Tosculi Hive-Queen",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 7,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 24,
        "CON": 20,
        "INT": 16,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 11,
        "CON": 9,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Dialeto Obscuro, Gnoll, Infernal, Tôsculi",
      "habitats": [
        "Deserto",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Consciência Coletiva",
          "desc": "Telepatia com tôsculis a até 32 km e percepção sensorial compartilhada a até 1,6 km."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "1d6+7",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Acerto: 10 (1d6 + 7) Perfurante; TR CON CD 17 ou Paralisado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Pó Brilhante",
          "save": "CON CD 17",
          "desc": "Raio 9 m: não-tôsculis fazem TR CON CD 17 ou ficam Cegos 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Implante de Ovo",
          "desc": "Implanta ovo em criatura viva Incapacitada a 1,5 m: fica Envenenada e Paralisada até remoção (Medicina CD 20 ou cura de doença) ou morte em 1d6 semanas."
        }
      ],
      "legendaryActions": [
        {
          "name": "Voo / Ferroada",
          "cost": 1,
          "desc": "Voa metade do deslocamento ou faz um ataque de Ferrão."
        },
        {
          "name": "Pó Brilhante (2 Ações)",
          "cost": 2,
          "desc": "Usa Pó Brilhante."
        }
      ],
      "lairActions": [
        "Feromônios (Iniciativa 20): todos os tôsculis a 18 m (inclusive a rainha) curam 7 (2d6) PV.",
        "Larvas do Ninho: fúria de larvas causa 10 (4d4) Perfurante automático em um alvo a até 36 m.",
        "Resina Grudenta: alvo visível a 36 m faz TR DES CD 15 ou fica Contido (ação FOR CD 15 escapa; endurece na próxima iniciativa 20 prendendo-o em resina de CA 10, 20 PV)."
      ],
      "lore": "Nexo psíquico soberano de uma cidade-colmeia tôsculi armada com quatro cimitarras e ovos parasitários (ND 13 no covil)."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_boneshard_wraith",
      "source": "ToB2",
      "priority": 5,
      "name": "Aparição Estilhaço-Ósseo",
      "en": "Boneshard Wraith",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 18,
        "INT": 13,
        "SAB": 14,
        "CAR": 13
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Idiomas que conhecia em vida, Dialeto do Vazio",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Espectral (acertar ambos no mesmo alvo exige TR CON CD 16 ou Paralisado 1 min)."
        },
        {
          "name": "Garra Espectral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "4d8+3",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Acerto: 21 (4d8 + 3) Cortante; TR CON CD 16 ou +1 nível de exaustão (máx. 2 níveis)."
        },
        {
          "name": "Ciclone de Estilhaços Ósseos (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "3d12",
          "dmgType": "Cortante",
          "extraDmg": "6d8 Necrótico",
          "desc": "Alvo a 18 m: TR FOR CD 16 ou 20 (3d12) Cortante + 27 (6d8) Necrótico e envolvido em ciclone 1 min (Cego, Surdo, 18 [4d8] Necrótico/turno; morrer envolvido gera nova Aparição na lua nova)."
        }
      ],
      "lore": "Horror fantasmagórico dos ermos mágicos montado com estilhaços de ossos que dilacera e exaure viajantes em redemoinhos cortantes."
    },
    {
      "id": "tob2_angelic_enforcer",
      "source": "ToB2",
      "priority": 5,
      "name": "Executor Angelical",
      "en": "Angelic Enforcer",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "12",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 22,
        "DES": 18,
        "CON": 18,
        "INT": 18,
        "SAB": 20,
        "CAR": 20
      },
      "saves": {
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Intuição": 9,
        "Intimidação": 9,
        "Percepção": 9,
        "Sobrevivência": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Consciência Divina",
          "desc": "Sabe quando ouve uma mentira."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo (no máximo uma Mordida)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante; TR CON CD 17 ou amaldiçoado 1 min sem poder recuperar PV (Remover Maldição encerra)."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Fogo",
          "desc": "Acerto: 20 (4d6 + 6) Cortante mais 18 (4d8) Fogo (mágica)."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Polimorfa-se em humanoide ou leão de ND ≤12 (ou volta à forma real)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, só componentes verbais. À vontade: Detectar o Bem e o Mal. 3/dia cada: Contramagia, Dissipar o Bem e o Mal, Dissipar Magia, Proteção contra o Bem e o Mal."
        }
      ],
      "lore": "Celestial com cabeça de leão dourado encarregado de caçar e julgar anjos caídos ou desertores sem piedade."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_derendian_moth_abomination",
      "source": "ToB2",
      "priority": 5,
      "name": "Abominação Mariposa Derendiana",
      "en": "Derendian Moth Abomination",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 14,
      "hp": 210,
      "hpFormula": "20d12 + 80",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 18,
        "INT": 16,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 9
      },
      "skills": {
        "Furtividade": 9
      },
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Assimilação / Livre",
          "desc": "6 tentáculos (30+ dano em 1 turno decepa 1; Reação brota +1 quando ser vivo cai a 0 PV a até 60 m, máx. 10); imune a terreno difícil, redução de desl., Paralisado e Contido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Tentáculo para cada tentáculo atual (começa com 6) e um ataque de Bico."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "6 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d8 + 2) Concussão."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d10",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (3d10) Perfurante."
        },
        {
          "name": "Asas do Guardião Primal (1/Dia)",
          "save": "SAB CD 16",
          "desc": "Teleporta até 30 m explodindo poeira arco-íris de 18 m na origem: TR SAB CD 16 ou reduzido a 0 PV (vítimas regeneram 10 PV no início dos próx. 3 turnos)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Perseguir",
          "cost": 1,
          "desc": "Faz teste de Percepção ou move seu deslocamento de voo."
        },
        {
          "name": "Botar Ovos (2 Ações)",
          "cost": 2,
          "desc": "Solta ovos a 1,5 m que eclodem no início do seu próx. turno como um Enxame de Insetos aliado."
        }
      ],
      "lore": "Avatar sombrio de uma árvore maldita com asas multicoloridas de mariposa que brota novos tentáculos sempre que algo morre por perto."
    },
    {
      "id": "tob2_chronomatic_enhancer",
      "source": "ToB2",
      "priority": 5,
      "name": "Aprimorador Cronomático",
      "en": "Chronomatic Enhancer",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 16,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 11,
        "CON": 19,
        "INT": 9,
        "SAB": 15,
        "CAR": 5
      },
      "saves": {
        "DES": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto adamante)"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 3 m; Percepção passiva 16",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Planos Exteriores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Atraso Temporal",
          "desc": "Todo dano sofrido pelo aprimorador só é aplicado no turno seguinte dele (efeitos secundários são imediatos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Engrenagens Temporais e faz três ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Engrenagens Temporais",
          "save": "CON CD 16",
          "desc": "Escolhe 1 efeito (não afeta a si): Eletricidade Energizante (3 aliados a 9 m: dobro desl., +2 CA, Vant. TR DES e +1 Ação Bônus/Reação); Gás Retardante (3 alvos a 6 m: TR CON CD 16 ou Lentidão 1 turno); ou Estase (Recarga 6; 3 alvos a 9 m: TR CON CD 16 ou congelado no tempo como Petrificado até fim do próx. turno)."
        }
      ],
      "reactions": [
        {
          "name": "Alterar Linha Temporal",
          "desc": "Quando aliado a até 4,5 m sofre dano, altera todos os dados de dano rolados para resultado 1."
        }
      ],
      "lore": "Relógio gigante de quatro pernas de besouro que atrasa o dano que recebe e manipula linhas temporais para proteger cronomantes."
    },
    {
      "id": "tob2_culicoid",
      "source": "ToB2",
      "priority": 5,
      "name": "Culicoide",
      "en": "Culicoid",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 18,
      "hp": 190,
      "hpFormula": "20d10 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 18,
        "INT": 11,
        "SAB": 14,
        "CAR": 9
      },
      "saves": {
        "DES": 6,
        "CON": 8
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Abissal, Telepatia 18 m",
      "habitats": [
        "Pântano",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Faro de Sangue / Nuvem de Mosquitos / Falar com Mosquitos",
          "desc": "Detecta sangue a 18 m; ao cair a 0 PV vira Enxame de Insetos e reforma-se no crepúsculo seguinte se restar 1 mosquito vivo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Probóscide e dois de Garras-Agulha."
        },
        {
          "name": "Garras-Agulha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante, Agarrado (CD 16) e Contido (2 garras; acertos automáticos no alvo agarrado)."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 1 min (TR SAB CD 16/turno ou perde turno inteiro se coçando)."
        }
      ],
      "lore": "Demônio mosquito envolto em trapos imundos que comanda nuvens de insetos e se reforma ao crepúsculo se um único mosquito seu sobreviver."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_glacier_behemoth",
      "source": "ToB2",
      "priority": 5,
      "name": "Beemote Glacial",
      "en": "Glacier Behemoth",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 18,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": -4,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 24,
        "DES": 3,
        "CON": 21,
        "INT": 4,
        "SAB": 14,
        "CAR": 7
      },
      "saves": {
        "CON": 9,
        "SAB": 6
      },
      "skills": {
        "Atletismo": 11,
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Perturbador de Solo / Imparável",
          "desc": "Transforma trajeto em terreno difícil; ignora terreno difícil natural e seu deslocamento nunca pode ser reduzido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d12+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 33 (4d12 + 7) Perfurante."
        },
        {
          "name": "Investida Inexorável",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Concussão",
          "desc": "Após mover 3 m+, avança linha de 12 m × 4,5 m sem oportunidades virando terreno difícil: TR DES CD 17 ou 35 (10d6) Concussão e Caído (metade sem cair)."
        }
      ],
      "lore": "Parente ártico pré-histórico de seis patas do bulette coberto por gelo duro como granito que arrasa aldeias por baixo."
    },
    {
      "id": "tob2_galidroo",
      "source": "ToB2",
      "priority": 5,
      "name": "Galidroo",
      "en": "Galidroo",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 6
      },
      "attrs": {
        "FOR": 22,
        "DES": 13,
        "CON": 20,
        "INT": 11,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "CON": 9,
        "SAB": 8
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 18",
      "languages": "Dialeto Obscuro, Telepatia 18 m",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Lassidão / Duas Cabeças",
          "desc": "Iniciar turno a 9 m exige TR CON CD 17 ou lentidão 1 turno (imune 24h após passar); Vantagem em Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas e duas Garras (ou uma Cauda no lugar das duas Garras)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (3d6 + 6) Concussão; Grande ou menor fica Agarrado (CD 17) e Contido."
        },
        {
          "name": "Guincho Profético (Recarga 5–6)",
          "save": "INT CD 17",
          "dmg": "10d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 18 m: TR INT CD 17 ou 35 (10d6) Psíquico e Incapacitado 1 min por visões do passado/futuro (metade sem incapacitar)."
        },
        {
          "name": "Precognição Seletiva (1/Dia cada)",
          "desc": "Conjura Adivinhação e Lendas e Histórias (Sabedoria, nunca sobre si mesmo)."
        }
      ],
      "lore": "Fera verrugosa de duas cabeças de rato que enxerga o destino de tudo menos o próprio, atacando com fúria fatalista."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_infernal_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame Infernal",
      "en": "Infernal Swarm",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Enxame de Corruptores Pequenos (Diabo)",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d12 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 13,
        "INT": 8,
        "SAB": 12,
        "CAR": 19
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Concussão",
        "Frio",
        "Perfurante",
        "Psíquico",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Entende Infernal, Telepatia 18 m",
      "habitats": [
        "Planar (Nove Infernos)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Forma Diabo: 2 Cimitarras + 1 Pancada (ou 3 Cimitarras). Forma Enxame: 3 Mordidas."
        },
        {
          "name": "Mordidas (Forma Enxame)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "0 m",
          "dmg": "8d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no espaço do enxame: 28 (8d6) Perfurante (ou 14 [4d6] com ≤metade dos PV)."
        },
        {
          "name": "Farpa Venenosa",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "save": "CON CD 17",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante + 18 (4d8) Veneno (TR CON CD 17 metade)."
        },
        {
          "name": "Cimitarra (Forma Diabo)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Pancada (Forma Diabo)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (4d6 + 4) Concussão, Agarrado (CD 17), Contido e 14 (4d6) Perfurante/turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Enxame Moldado",
          "desc": "Alterna entre forma de diabo Enorme (Investigação CD 25 a >3 m; dano Trovão força volta a enxame) e enxame sem forma (ocupa espaços, não recupera PV)."
        }
      ],
      "lore": "Colmeia de insetos diabólicos de asas de morcego que se agrupam simulando um diabo alado colossal até serem dispersos por trovão."
    },
    {
      "id": "tob2_kembingur",
      "source": "ToB2",
      "priority": 5,
      "name": "Kembingur",
      "en": "Illhveli, Kembingur",
      "size": "Imenso",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 210,
      "hpFormula": "12d20 + 84",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "swim": 18
      },
      "attrs": {
        "FOR": 27,
        "DES": 12,
        "CON": 24,
        "INT": 7,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "FOR": 12,
        "CON": 11
      },
      "skills": {
        "Atletismo": 12,
        "Percepção": 10
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Subaquático",
        "Ártico",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi e Faro de Sangue / Monstro de Cerco / Prender Respiração",
          "desc": "Vantagem contra feridos; fareja sangue a 8 km; dobro de dano a estruturas; prende fôlego 1 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "6d6+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 29 (6d6 + 8) Perfurante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "6 m",
          "dmg": "4d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 26 (4d8 + 8) Concussão."
        },
        {
          "name": "Agitar Águas (Recarga 4–6)",
          "save": "DES CD 17",
          "dmg": "8d8",
          "dmgType": "Concussão",
          "desc": "Raio 6 m: TR DES CD 17 ou 36 (8d8) Concussão (metade em sucesso); água em 18 m vira terreno difícil 1 min e quem inicia turno em convés faz TR DES CD 17 ou cai no mar."
        }
      ],
      "lore": "Baleia monstruosa de crista rubra que fareja sangue a 8 km de distância e adora emborcar navios para torturar náufragos."
    },
    {
      "id": "tob2_virtuoso_lich",
      "source": "ToB2",
      "priority": 5,
      "name": "Lich Virtuoso",
      "en": "Virtuoso Lich",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Mau",
      "cr": "12",
      "ac": 17,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 15,
        "INT": 15,
        "SAB": 12,
        "CAR": 20
      },
      "saves": {
        "DES": 7,
        "SAB": 6,
        "CAR": 9
      },
      "skills": {
        "Enganação": 9,
        "Percepção": 5,
        "Persuasão": 9
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Tipo da arte escolhida"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 15",
      "languages": "Comum e mais dois idiomas",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Rejuvenescimento / Resistência à Expulsão / Artista Versátil",
          "desc": "Reforma-se em 1d10 dias perto do filactério artístico; Vantagem contra expulsão; após descanso longo escolhe 1 tipo de dano (exceto Energia/Psíquico/Radiante) para imunidade e ataques."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Arte Corrompida e faz dois ataques de Floreio Artístico."
        },
        {
          "name": "Floreio Artístico",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Variável",
          "desc": "Acerto: 12 (2d6 + 5) do tipo de dano associado à arte escolhida em Artista Versátil."
        },
        {
          "name": "Arte Corrompida",
          "save": "CON CD 16",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Alvo a 18 m: ser vivo faz TR CON CD 16 ou 18 (4d8) Necrótico (metade em sucesso); morto-vivo cura 18 (4d8) PV (excedente vira PV temp.)."
        },
        {
          "name": "Chamar Musa",
          "save": "SAB CD 17",
          "desc": "Humanoide ou besta a 9 m: TR SAB CD 17 ou Enfeitiçado, Incapacitado e desl. 0 por 1 min (máx. 1; dá Vantagem no 1º Floreio/rodada contra outros; imune 24h após passar)."
        },
        {
          "name": "Conjuração (Bardo 12º nível)",
          "desc": "Carisma, CD 17 (+9 ataque). Truques: Mãos Mágicas, Mensagem, Ataque Certeiro, Zombaria Perversa. 1º (4): Perdição, Riso Histérico, Onda Trovejante. 2º (3): Cativar, Imobilizar Pessoa, Invisibilidade, Despedaçar. 3º (3): Dissipar Magia, Medo, Falar com os Mortos. 4º (3): Compulsão, Confusão, Porta Dimensional. 5º (2): Dominar Pessoa, Despistar. 6º (1): Dança Irresistível, Ilusão Programada."
        }
      ],
      "legendaryActions": [
        {
          "name": "Floreio Artístico / Mover",
          "cost": 1,
          "desc": "Faz um ataque de Floreio Artístico ou move seu deslocamento sem oportunidades."
        },
        {
          "name": "Conjurar Magia / Arte Irrestrita (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia preparada, ou raio 3 m faz TR DES CD 16 ou 18 (4d8) dano da arte escolhida e Caído (metade sem cair)."
        }
      ],
      "lairActions": [
        "Canalizar Arte (Iniciativa 20): alvo a 9 m de expressão artística faz TR DES CD 15 ou 18 (4d8) dano da arte (metade em sucesso).",
        "Realçar Artifício: raio 1,5 m a 18 m, TR CAR CD 15 ou Desv. contra magias e Arte Corrompida até próx. iniciativa 20.",
        "Inspiração Arcana: rola 1d4 e recupera um espaço de magia desse círculo ou inferior."
      ],
      "lore": "Artista imortal ligado a uma obra de arte como filactério que muda diariamente sua expressão artística e sua imunidade elemental."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_stellar_rorqual",
      "source": "ToB2",
      "priority": 5,
      "name": "Rorqual Estelar",
      "en": "Stellar Rorqual",
      "size": "Imenso",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 14,
      "hp": 165,
      "hpFormula": "10d20 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 0,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 8,
        "CON": 22,
        "INT": 7,
        "SAB": 18,
        "CAR": 8
      },
      "saves": {
        "DES": 2,
        "SAB": 6
      },
      "skills": {
        "Percepção": 8
      },
      "resistances": [
        "Energia"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Radiante"
      ],
      "senses": "Percepção às Cegas 108 m; Percepção passiva 18",
      "languages": "Entende Dialeto do Vazio (não fala), Telepatia 108 m",
      "habitats": [
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Compartimento Bucal / Explosão Estelar / Voo do Vazio",
          "desc": "Boca de 18×12×9 m com ar/gravidade/Cobertura Total e cristais que compartilham seus sentidos; ao morrer explode em 36 m (TR DES CD 18 ou 21 [6d6] Fogo + 21 [6d6] Radiante); desliza em ventos solares."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Golpe de Cabeça e uma Caudada, ou usa Rajada de Energia duas vezes."
        },
        {
          "name": "Golpe de Cabeça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 30 (4d10 + 8) Concussão."
        },
        {
          "name": "Caudada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "4d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 26 (4d8 + 8) Concussão."
        },
        {
          "name": "Rajada de Energia",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "7d6",
          "dmgType": "Energia",
          "desc": "Acerto: 24 (7d6) Energia."
        },
        {
          "name": "Mergulho Planar",
          "desc": "Transporta a si e qualquer nº de passageiros voluntários em sua boca entre Astral, Etéreo, Material e Vazio."
        }
      ],
      "lore": "Baleia estelar pacífica que se alimenta de luz solar e serve de nave viva pressurizada (boca de 18×12×9 m) entre planos."
    },
    {
      "id": "tob2_thrummren",
      "source": "ToB2",
      "priority": 5,
      "name": "Thrummren",
      "en": "Thrummren",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "12",
      "ac": 17,
      "hp": 198,
      "hpFormula": "12d20 + 72",
      "initBonus": 4,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 19,
        "CON": 22,
        "INT": 10,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "DES": 8,
        "SAB": 6,
        "CAR": 4
      },
      "resistances": [
        "Frio",
        "Trovão"
      ],
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Comum, Gigante, Telepatia 18 m",
      "habitats": [
        "Montanha",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Absorção Elétrica / Couro de Tempestade",
          "desc": "Dano Elétrico o cura igualmente; tocar/acertar a 1,5 m causa 7 (2d6) Elétrico (pode poupar o cavaleiro)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e um Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d12+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Elétrico",
          "desc": "Acerto: 24 (3d12 + 5) Perfurante mais 10 (3d6) Elétrico."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Trovão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão mais 10 (3d6) Trovão."
        },
        {
          "name": "Pisotear Trovejante (Recarga 5–6)",
          "save": "FOR CD 17",
          "dmg": "10d6",
          "dmgType": "Trovão",
          "desc": "Raio 6 m: TR FOR CD 17 ou 35 (10d6) Trovão, empurrado 3 m e Surdo até fim do próx. turno (metade sem empurrar/ensurdecer)."
        }
      ],
      "reactions": [
        {
          "name": "Proteger Cavaleiro",
          "desc": "Torna-se o alvo de um ataque visível direcionado ao seu cavaleiro."
        }
      ],
      "lore": "Alce celestial colossal de face canina montado por cavaleiros gigantes da tempestade cujo couro absorve relâmpagos."
    },
    {
      "id": "tob2_yskarakta_lord_of_the_satarre",
      "source": "ToB2",
      "priority": 5,
      "name": "Yskarakta, Senhor dos Satarres",
      "en": "Yskarakta, Lord of the Satarre",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 20,
      "hp": 169,
      "hpFormula": "26d8 + 52",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 14,
        "INT": 20,
        "SAB": 20,
        "CAR": 13
      },
      "saves": {
        "FOR": 8,
        "DES": 5,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 9,
        "Atletismo": 8,
        "História": 9,
        "Percepção": 9,
        "Religião": 9
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Abissal, Comum, Infernal, Dialeto do Vazio",
      "habitats": [
        "Planar (Planos Exteriores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Eternamente Renascido / Força e Armas do Vazio",
          "desc": "Ao cair a 0 PV transfere alma ao Místico Satarre mais próximo em 90 m (renasce com PV cheios na próx. iniciativa 20) ou ao cajado (quem tocar faz TR CON CD 19 ou morre virando Yskarakta); Vantagem em Percepção e contra controle mental; armas mágicas +2d8 Necrótico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Cajado Ressonante e duas Garras Necróticas."
        },
        {
          "name": "Garra Necrótica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 8 (1d8 + 4) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Cajado Ressonante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "save": "CON CD 17",
          "desc": "Acerto: 9 (1d10 + 4) Concussão + 9 (2d8) Necrótico; TR CON CD 17 ou Cego ou Surdo."
        },
        {
          "name": "Desfiar o Mundo (1/Dia)",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Energia",
          "desc": "Raio 9 m: TR DES CD 17 ou 35 (10d6) Energia (metade em sucesso; 0 PV desintegra corpo e itens mundanos — só Ressurreição Verdadeira/Desejo restaura)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Mover",
          "cost": 1,
          "desc": "Faz teste de Percepção ou move seu deslocamento sem oportunidades."
        },
        {
          "name": "Ruína Sussurrante (2 Ações)",
          "cost": 2,
          "desc": "Não-satarres a 9 m que o ouçam fazem TR CAR CD 17 ou 9 (2d8) Necrótico."
        },
        {
          "name": "Palavra de Destruição (3 Ações)",
          "cost": 3,
          "desc": "Alvo a 18 m faz TR SAB CD 17 ou fica Atordoado até fim do próx. turno."
        }
      ],
      "lore": "Confidente de Nidhogg e soberano dos satarres que renasce no corpo do místico satarre mais próximo ou possui quem tocar em seu cajado."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_death_barque",
      "source": "ToB2",
      "priority": 5,
      "name": "Barcaça da Morte",
      "en": "Death Barque",
      "size": "Imenso",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 198,
      "hpFormula": "12d20 + 72",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "swim": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 23,
        "INT": 6,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 8,
        "CON": 10,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7
      },
      "resistances": [
        "Psíquico"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Darakhul, Dialeto Obscuro",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Monstro de Cerco / Resistência à Expulsão",
          "desc": "Dobro de dano a estruturas; Vantagem contra expulsar mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e dois Golpes de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante."
        },
        {
          "name": "Golpe de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "save": "FOR CD 17",
          "desc": "Acerto: 15 (3d6 + 5) Concussão; TR FOR CD 17 ou Caído."
        },
        {
          "name": "Explosão de Estilhaços",
          "save": "DES CD 17",
          "dmg": "8d6",
          "dmgType": "Perfurante",
          "desc": "Ponto a 36 m, raio 3 m: TR DES CD 17 ou 28 (8d6) Perfurante e Cego 1 min (metade sem cegar)."
        },
        {
          "name": "Sopro Necrótico (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "12d8",
          "dmgType": "Necrótico",
          "desc": "Cone de 18 m: TR CON CD 17 ou 54 (12d8) Necrótico (metade em sucesso)."
        }
      ],
      "lore": "Navio de guerra necrotecnológico montado com pele de verme púrpura, costelas de tubarão subterrâneo, proa de esfinge e cauda de dragão das cavernas."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_akkorokamui",
      "source": "ToB3",
      "priority": 6,
      "name": "Akkorokamui",
      "en": "Akkorokamui",
      "size": "Imenso",
      "type": "Celestial",
      "tag": "Titã",
      "alignment": "Caótico e Bom",
      "cr": "12",
      "ac": 17,
      "hp": 189,
      "hpFormula": "14d20 + 42",
      "initBonus": 3,
      "speed": {
        "walk": 4.5,
        "swim": 18
      },
      "attrs": {
        "FOR": 21,
        "DES": 16,
        "CON": 16,
        "INT": 19,
        "SAB": 20,
        "CAR": 15
      },
      "skills": {
        "Percepção": 9,
        "Furtividade": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Entende todos (não fala), Telepatia 36 m",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Oferenda de Carne / Regeneração / Monstro de Cerco",
          "desc": "Pode destacar tentáculo curativo voluntário (+50 PV + cura doenças/cegueira/membros); regenera 15 PV/turno; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Tentáculos (pode trocar um por Conjuração ou Toque Curativo)."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "9 m",
          "dmg": "4d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 19 (4d6 + 5) Concussão, Agarrado (CD 17) e Contido (8 tentáculos)."
        },
        {
          "name": "Onda Radiante (Recarga 6)",
          "save": "CON CD 17",
          "dmg": "8d8",
          "dmgType": "Radiante",
          "desc": "Inimigos a 9 m: TR CON CD 17 (Desv. Mortos-Vivos) ou 36 (8d8) Radiante (metade em sucesso)."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Toca alvo curando 20 (3d8 + 2) PV e removendo maldição, doença, veneno, cegueira e surdez."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17, sem componentes materiais. À vontade: Detectar o Bem e o Mal, Detectar Veneno e Doença. 3/dia cada: Controlar Água, Conhecimento Lendário (ação). 1/dia: Missão (ação)."
        }
      ],
      "reactions": [
        {
          "name": "Aperto Guardião",
          "desc": "Puxa aliado voluntário a 9 m até 3 m para perto e assume o ataque contra ele."
        }
      ],
      "legendaryActions": [
        {
          "name": "Discernir / Jato",
          "cost": 1,
          "desc": "Faz teste de Percepção/Intuição ou nada 9 m sem oportunidades."
        },
        {
          "name": "Conjurar Magia / Varredura Tentacular (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração, ou gira em 6 m (não agarrados: TR DES CD 17 ou 19 [4d6 + 5] Concussão e Caído; agarrados: TR FOR CD 17 ou 12 [2d6 + 5] Concussão)."
        }
      ],
      "lairActions": [
        {
          "name": "Algas Enredantes",
          "desc": "Até 3 alvos a 27 m: TR FOR CD 15 ou Contidos."
        },
        {
          "name": "Suprimir Cura",
          "desc": "Raio 18 m a 36 m: dados de cura mágica resultam no mínimo (1)."
        },
        {
          "name": "Ressaca",
          "desc": "Raio 18 m: TR FOR CD 15 ou empurrado 18 m (3 m em sucesso)."
        }
      ],
      "lore": "Polvo titânico celestial vermelho que guarda baías e rios contra mortos-vivos e oferece pedaços curativos de seus tentáculos a suplicantes dignos."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_devouring_angel",
      "source": "ToB3",
      "priority": 6,
      "name": "Anjo Devorador",
      "en": "Devouring Angel",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 15,
      "hp": 220,
      "hpFormula": "21d10 + 105",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 21,
        "INT": 7,
        "SAB": 17,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 7
      },
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Entende Comum e Celestial (não fala), Telepatia limitada 30 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Salto Assistido / Forma Flexível",
          "desc": "Voa 9 m/turno pousando no fim; passa por aberturas Pequenas (espreme por Miúdas)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e quatro Garras (pode trocar uma Garra por Língua Espinhosa)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Ácido",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante mais 10 (3d6) Ácido."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Língua Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "6 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão, Agarrado (CD 17), Contido e 9 (2d8) Perf./turno (Ação Bônus puxa 4,5 m)."
        },
        {
          "name": "Soltar Espinhos (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "4d8+7d6",
          "dmgType": "Ácido",
          "desc": "Raio 3 m: TR DES CD 17 ou 18 (4d8) Perfurante + 24 (7d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Bolor limoso evoluído nos Planos Superiores com vaga silhueta angelical que busca provar todo sabor exótico existente (aplacável com iguarias raras)."
    },
    {
      "id": "tob3_maelstrom_devil",
      "source": "ToB3",
      "priority": 6,
      "name": "Diabo do Turbilhão",
      "en": "Maelstrom Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 195,
      "hpFormula": "26d10 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12,
        "swim": 36
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 19,
        "SAB": 12,
        "CAR": 21
      },
      "saves": {
        "FOR": 7,
        "CON": 6,
        "SAB": 5
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Infernal, Telepatia 36 m",
      "habitats": [
        "Costa",
        "Subaquático",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica / Influenciar Clima",
          "desc": "Vê em escuridão mágica; altera precipitação e vento em 1,5 km em 1 estágio por minuto sem ação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras e um Tridente Tempestuoso, ou três Raios Elétricos."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Tridente Tempestuoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "save": "FOR CD 16",
          "desc": "Acerto: 16 (2d12 + 3) Perfurante + 7 (2d6) Frio; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Raio Elétrico",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "45 m",
          "dmg": "4d8",
          "dmgType": "Elétrico",
          "desc": "Acerto: 18 (4d8) Elétrico."
        },
        {
          "name": "Coroa de Água (1/Dia)",
          "save": "CON CD 16",
          "dmg": "10d6",
          "dmgType": "Frio",
          "desc": "Raio 3 m: TR CON CD 16 ou 35 (10d6) Frio (metade em sucesso); por 1 min entrar/iniciar turno a 3 m exige TR CON CD 16 ou 10 (3d6) Frio."
        }
      ],
      "lore": "Diabo coralino de coroa líquida que manipula tempestades em rotas marítimas para extorquir capitães mercantes."
    },
    {
      "id": "tob3_maha",
      "source": "ToB3",
      "priority": 6,
      "name": "Maha",
      "en": "Maha",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 15,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 21,
        "CON": 18,
        "INT": 7,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "FOR": 8,
        "DES": 9,
        "CON": 8,
        "SAB": 7
      },
      "resistances": [
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 13",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Ártico",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura Congelada / Camuflagem na Neve",
          "desc": "Entrar/iniciar turno em 9 m exige TR CON CD 17 ou -3 m deslocamento; Vantagem em Furtividade na neve/gelo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras (2 acertos no mesmo alvo: TR SAB CD 17 ou ri 1 turno sem conjurar verbal e com Desv. em ataques FOR/DES)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 14 (3d6 + 4) Perfurante mais 9 (2d8) Frio."
        },
        {
          "name": "Riso Mortal (Recarga 5–6)",
          "save": "SAB CD 17",
          "dmg": "12d6",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR SAB CD 17 ou 42 (12d6) Psíquico, larga tudo e ri 1 min (Incapacitado, mudo, 7 [2d6] Psíquico/turno; metade sem rir)."
        }
      ],
      "lore": "Demônio ártico esquálido de sorriso monstruoso e unhas longas que mata vítimas fazendo cócegas rasgantes, mas se distrai facilmente com pistas falsas."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_lantern_giant",
      "source": "ToB3",
      "priority": 6,
      "name": "Gigante Lanterna",
      "en": "Lantern Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 16,
      "hp": 225,
      "hpFormula": "18d12 + 108",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "swim": 18
      },
      "attrs": {
        "FOR": 26,
        "DES": 12,
        "CON": 22,
        "INT": 15,
        "SAB": 16,
        "CAR": 17
      },
      "saves": {
        "CON": 10,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Investigação": 6,
        "Natureza": 6,
        "Percepção": 7,
        "Sobrevivência": 7
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Comum, Gigante, Primordial",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio Limitado / Luminescência Hipnótica / Falar com Criaturas Aquáticas",
          "desc": "Submerge a cada 4 h; luz 18 m (+18 m meia-luz, ativável) exige TR CAR CD 18 ou Enfeitiçado 24 h como amigo; fala com bestas/monstros nadadores."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Tridentes (pode trocar um por Conjuração)."
        },
        {
          "name": "Tridente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (3d6 + 8) ou 21 (3d8 + 8) Perfurante."
        },
        {
          "name": "Esmagamento das Profundezas (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "8d10",
          "dmgType": "Concussão",
          "desc": "Cubo 12 m de água a 36 m: TR CON CD 17 ou 44 (8d10) Concussão (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, sem materiais. À vontade: Detectar Magia, Identificação (ação). 3/dia cada: Controlar Água, Movimentação Livre, Respirar na Água."
        }
      ],
      "lore": "Eremita gigante vermelho-ferrugem das fossas abissais com antena luminescente hipnótica que vasculha naufrágios."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_scintillating_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Cintilante",
      "en": "Scintillating Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "12",
      "ac": 15,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 16,
        "INT": 3,
        "SAB": 7,
        "CAR": 3
      },
      "immunities": [
        "Ácido",
        "Frio",
        "Elétrico",
        "Cortante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído",
        "Agarrado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Forma Corrosiva",
          "desc": "Passa por 2,5 cm; tocar/acertar a 1,5 m causa 10 (3d6) Ácido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Pseudópode e três Golpes de Arma."
        },
        {
          "name": "Golpe de Arma",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d4 + 5) Concussão, Perfurante ou Cortante."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Ácido",
          "desc": "Acerto: 10 (2d4 + 5) Concussão mais 18 (4d8) Ácido."
        }
      ],
      "reactions": [
        {
          "name": "Soltar Limozinho",
          "desc": "Ao sofrer Ácido/Frio/Elétrico/Cortante com >10 PV, perde 10 PV criando 1 Limozinho Miúdo (10 PV, só Pseudópode)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Pseudópode Agarrador",
          "cost": 1,
          "desc": "Move desl. sem oportunidades; ou alvo a 9 m faz TR FOR CD 17 ou puxado 9 m."
        },
        {
          "name": "Ataque de Bote (2 Ações)",
          "cost": 2,
          "desc": "Faz 1 Golpe de Arma em alvo a 3 m."
        }
      ],
      "lore": "Predador de topo entre os limos que empunha armas deixadas por vítimas em seus tentáculos e solta minilimos fugitivos ao sofrer dano elemental."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_first_servant",
      "source": "ToB3",
      "priority": 6,
      "name": "Primeiro Servo",
      "en": "First Servant",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento",
      "cr": "12",
      "ac": 17,
      "hp": 162,
      "hpFormula": "25d8 + 50",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 15,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "CON": 6,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "História": 6,
        "Intuição": 9,
        "Percepção": 9,
        "Religião": 6
      },
      "senses": "Percepção passiva 19",
      "languages": "Quaisquer três idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Armadura da Previsão",
          "desc": "Sem armadura/escudo soma DES e SAB na CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Inspiradora e faz três Explosões Divinas (ou 1 Bastão Ofuscante e 2 Explosões Divinas; pode trocar 1 ataque por Conjuração)."
        },
        {
          "name": "Bastão Ofuscante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+1",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Radiante",
          "save": "CON CD 17",
          "desc": "Acerto: 8 (2d6 + 1) Concussão + 13 (3d8) Radiante ou Necrótico (mágico); TR CON CD 17 ou Cego e Surdo 1 turno."
        },
        {
          "name": "Explosão Divina",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d8+5",
          "dmgType": "Radiante",
          "desc": "Acerto: 23 (4d8 + 5) Radiante ou Necrótico."
        },
        {
          "name": "Presença Inspiradora",
          "save": "SAB CD 17",
          "desc": "Alvos escolhidos em 9 m: TR SAB CD 17 ou impedidos de usar Ações Bônus ou Reações até próx. turno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 17. À vontade: Perdição, Proteção contra o Bem e Mal, Estabilizar, Taumaturgia. 3/dia cada: Curar Ferimentos (5º), Dissipar o Bem e Mal, Adivinhação, Falar com os Mortos. 1/dia cada: Comunhão (ação), Aura Sagrada, Ressurreição."
        }
      ],
      "bonusActions": [
        {
          "name": "Mãos Curativas (Recarga 5–6)",
          "desc": "Cura 14 (4d6) PV de criatura tocada a 1,5 m."
        }
      ],
      "lore": "Sumo profeta ou oráculo máximo de uma divindade no Plano Material, capaz de suprimir reações inimigas e ressuscitar os mortos."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_queen_of_serpents",
      "source": "CC",
      "priority": 7,
      "name": "Rainha das Serpentes",
      "en": "Queen of Serpents",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Leal e Neutro",
      "cr": "12",
      "ac": 17,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 20,
        "CON": 18,
        "INT": 18,
        "SAB": 21,
        "CAR": 22
      },
      "saves": {
        "CON": 8,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 8,
        "Atletismo": 10,
        "Enganação": 10,
        "Natureza": 8,
        "Percepção": 9,
        "Persuasão": 10,
        "Furtividade": 9
      },
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Incapacitado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Montanha",
        "Floresta"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Dádiva de Confiança / Pacifismo Ofídico / Rejuvenescimento / Metamorfo",
          "desc": "Concede +1 SAB a 1 aliado até ferir réptil; serpentes não a atacam; renasce em 1d6 dias; alterna entre jibóia Grande, humana e híbrida."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Humana/Real)",
          "desc": "Faz três Espadas Curtas (humana) ou uma Mordida e uma Espada Curta (forma real)."
        },
        {
          "name": "Mordida (Serpente/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "6d6+6",
          "dmgType": "Perfurante",
          "extraDmg": "10d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 27 (6d6 + 6) Perfurante + TR CON CD 16 ou 35 (10d6) Veneno (metade em sucesso)."
        },
        {
          "name": "Espada Curta (Humana/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+6",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d6 + 6) Perfurante."
        },
        {
          "name": "Constrição (Serpente/Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "6d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 27 (6d6 + 6) Concussão, Agarrado (CD 17) e Contido (máx. 1)."
        },
        {
          "name": "Olhar Hipnótico (Recarga 5–6)",
          "save": "CAR CD 18",
          "desc": "Até 6 alvos a 18 m: TR CAR CD 18 ou Atordoado 10 min (dano/chacoalhar encerra; imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 18, sem materiais. À vontade: Passos sem Pegadas, Purificar Alimentos, Proteção contra Veneno. 3/dia cada: Escuridão, Vidência. 2/dia cada: Forma Etérea, Movimentação Livre. 1/dia cada: Projeção Astral, Teleporte."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Mover",
          "cost": 1,
          "desc": "Faz teste de Percepção ou move 9 m sem oportunidades."
        },
        {
          "name": "Precognição (2 Ações)",
          "cost": 2,
          "desc": "Vantagem em jogadas de ataque e TR DES até fim do próx. turno."
        }
      ],
      "lore": "Shahmaran, a Sábia, oráculo solitária de um labirinto montanhoso e protetora imortal de todas as serpentes."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_reynard",
      "source": "CC",
      "priority": 7,
      "name": "Lorde Feérico, Reynard",
      "en": "Reynard",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "12",
      "ac": 17,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 14,
        "INT": 18,
        "SAB": 17,
        "CAR": 19
      },
      "saves": {
        "DES": 8,
        "SAB": 7
      },
      "skills": {
        "Acrobacia": 8,
        "Atletismo": 6,
        "Enganação": 8,
        "Furtividade": 8
      },
      "conditionImmunities": [
        "Agarrado",
        "Contido"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre raposa Pequena (15 m), humano Médio (9 m) e híbrido (12 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Humano/Híbrido)",
          "desc": "Faz dois Floretes (humano), ou uma Mordida e um Florete (híbrido)."
        },
        {
          "name": "Mordida (Raposa/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Psíquico",
          "save": "FOR CD 16",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante + 7 (2d6) Psíquico; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Florete (Humano/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante; TR CON CD 16 ou desl. metade até cura mágica ou Medicina CD 14."
        },
        {
          "name": "Invisibilidade",
          "desc": "Fica Invisível (concentração) até atacar."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Ágil",
          "desc": "Reduz à metade o dano de um ataque visível contra si."
        }
      ],
      "legendaryActions": [
        {
          "name": "Florete / Dispersar",
          "cost": 1,
          "desc": "Faz 1 Florete; ou move metade do desl. sem oportunidades e Esconde-se."
        },
        {
          "name": "Mordida (2 Ações)",
          "cost": 2,
          "desc": "Faz 1 Mordida (Raposa/Híbrido)."
        }
      ],
      "lairActions": [
        {
          "name": "Portas Trocadas",
          "desc": "Transforma até 3 portas em paredes e cria 3 portas novas."
        },
        {
          "name": "Névoa Enganosa",
          "desc": "Esfera 15 m a 36 m: Sobrevivência CD 15 ou anda na direção oposta."
        },
        {
          "name": "Duplo Ilusório",
          "desc": "Cria cópia ilusória no espaço (11+ no d20 redireciona ataque e destrói duplo; Investigação CD 15 descobre)."
        }
      ],
      "lore": "O Senhor Raposa e Trapaceiro Risonho, mestre das trilhas secretas e rival da Caçada Selvagem que humilha governantes pomposos."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_herald_of_fire",
      "source": "CC",
      "priority": 7,
      "name": "Arauto do Fogo",
      "en": "Herald of Fire",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "12",
      "ac": 16,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 17,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "FOR": 7,
        "DES": 4,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Elétrico"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Exaustão",
        "Envenenado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Comum, Dracônico, Infernal",
      "habitats": [
        "Deserto",
        "Urbano",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Frenesi de Sangue / Balança da Justiça / Sentido de Tesouro",
          "desc": "Vantagem contra feridos; criaturas em 9 m fazem TR CAR CD 16 ou só falam a verdade 1 turno; fareja ouro e gemas a 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras de Fogo (acertar ambas incendeia alvo em +7 [2d6] Fogo/turno até ação apagar)."
        },
        {
          "name": "Garra de Fogo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 12 (2d8 + 3) Cortante mais 7 (2d6) Fogo."
        },
        {
          "name": "Lança Ígnea (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "12d6",
          "dmgType": "Fogo",
          "desc": "Linha 18×1,5 m: TR FOR CD 16 ou 42 (12d6) Fogo e empurrado 4,5 m (Enorme/menor; metade sem empurrar)."
        },
        {
          "name": "Arauto Oculto",
          "desc": "Polimorfa em draconato, humano ou kobold (mantém olhos flamejantes e espada prateada)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Garra de Fogo / Detectar",
          "cost": 1,
          "desc": "Faz 1 Garra de Fogo ou teste de Percepção."
        },
        {
          "name": "Imolar Inimigo (2 Ações)",
          "cost": 2,
          "desc": "Cilindro 3×12 m a 36 m: entrar/iniciar turno faz TR DES CD 16 ou 14 (4d6) Fogo (persiste até próximo uso/morte)."
        }
      ],
      "lore": "Emissário impaciente e juiz cobrador de tributos dos deuses dracônicos do fogo (Baal-Hotep) cuja presença obriga a dizer a verdade."
    },
    {
      "id": "cc_horned_serpent",
      "source": "CC",
      "priority": 7,
      "name": "Serpente com Chifres",
      "en": "Horned Serpent",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 18,
      "hp": 210,
      "hpFormula": "20d10 + 100",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 20,
        "INT": 4,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta",
        "Costa"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aura Venenosa / Mente Protegida",
          "desc": "Início do turno: raio 6 m faz TR CON CD 17 ou 18 (4d8) Veneno (metade em sucesso); imune a vidência/telepatia/detecção."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e uma Mordida."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (4d6 + 5) Perfurante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+5",
          "dmgType": "Perfurante",
          "save": "CON CD 17",
          "desc": "Acerto: 21 (3d10 + 5) Perfurante; TR CON CD 17 ou Tosse Cadavérica (sem descanso, 18 [4d8] Necr./dia reduzindo PV máx., contagioso a parentes; só Restauração Maior)."
        },
        {
          "name": "Olhar da Gema (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "10d6",
          "dmgType": "Radiante",
          "desc": "Cone 9 m (não-constructos/mortos-vivos): TR CON CD 17 ou 35 (10d6) Radiante e Tosse Cadavérica (metade sem doença)."
        }
      ],
      "lore": "Serpente lacustre de chifres taurinos e gema rubra na testa cercada por aura tóxica e portadora da mortal praga Tosse Cadavérica."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_droth",
      "source": "CC",
      "priority": 7,
      "name": "Droth",
      "en": "Droth",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "Shoth",
      "alignment": "Leal e Neutro",
      "cr": "12",
      "ac": 16,
      "hp": 230,
      "hpFormula": "20d12 + 100",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 18,
        "DES": 9,
        "CON": 20,
        "INT": 14,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "CON": 9,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 30 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer (incl. equipamento)."
        },
        {
          "name": "Aura Calmante",
          "desc": "Inimigos em 6 m fazem TR SAB CD 17 ou Desv. ataques até fim próx. turno (INT ≤3 falha auto)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Esmagamento Viscoso."
        },
        {
          "name": "Esmagamento Viscoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "4d12+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 30 (4d12 + 4) Concussão mais 7 (2d6) Ácido."
        },
        {
          "name": "Fusão",
          "desc": "Shoth com menos da metade dos PV a 3 m pode fundir-se somando PV restantes (aceita 1 fusão/24 h)."
        },
        {
          "name": "Onda Ácida (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d8",
          "dmgType": "Ácido",
          "desc": "Raio 6 m: TR DES CD 17 ou 45 (10d8) Ácido e Caído (metade sem cair)."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorvente (3/Dia)",
          "desc": "Recria qualquer ação ou magia de criatura que feriu no último minuto."
        }
      ],
      "lore": "Shoth ancião com mais de 500 anos cujo próprio corpo gera as piscinas dissolventes zolvs para integrar novas espécies ao coletivo."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_undead_phoenix",
      "source": "CC",
      "priority": 7,
      "name": "Fênix Morta-Viva",
      "en": "Undead Phoenix",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "12",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d12 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 17,
        "INT": 8,
        "SAB": 17,
        "CAR": 9
      },
      "saves": {
        "FOR": 10,
        "CON": 7,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Necrótico",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Aura Biliosa / Não-Vida Eterna",
          "desc": "Vivos iniciando turno em 3 m não curam PV e têm Desv. TR CON 1 turno; ao morrer vira gosma e renasce em 24 h com PV cheios (apenas matar com Radiante impede)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Mordida Putrefata."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "4d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 20 (4d6 + 6) Cortante."
        },
        {
          "name": "Mordida Putrefata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 15 (2d8 + 6) Perf. + 14 (4d6) Necrótico; TR CON CD 15 ou amaldiçoado sem poder recuperar PV até Remover Maldição."
        }
      ],
      "lore": "Antítese corrompida da fênix envolta em névoa púrpura usada como montaria por liches que renasce em 24 h salvo se morta por dano Radiante."
    },
    {
      "id": "cc_venom_maw_hydra",
      "source": "CC",
      "priority": 7,
      "name": "Hidra Boca-de-Veneno",
      "en": "Venom Maw Hydra",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "12",
      "ac": 15,
      "hp": 231,
      "hpFormula": "22d12 + 88",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 18,
        "INT": 5,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 7
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Ácido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Montanha",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Múltiplas Cabeças (5) / Vigília",
          "desc": "Vant. contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; ≥25 dano/turno mata 1 cabeça; fim do turno crescem 2 por cabeça morta (+10 PV cada) salvo dano de Frio."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz tantos ataques de Mordida ou Cuspe quantas cabeças tiver (inicia com 5)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Ácido",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 5 (2d4) Ácido."
        },
        {
          "name": "Cuspe",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "dmg": "3d6",
          "dmgType": "Ácido",
          "save": "DES CD 16",
          "desc": "Acerto: 10 (3d6) Ácido; TR DES CD 16 ou Envenenado 1 turno."
        },
        {
          "name": "Jato de Veneno (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "5d8",
          "dmgType": "Ácido",
          "desc": "Cone 9 m: TR DES CD 16 ou 22 (5d8) Ácido (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Chicotada de Cauda",
          "save": "FOR CD 16",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Ao sofrer ataque corpo a corpo em 3 m, atacante faz TR FOR CD 16 ou 7 (2d6) Concussão e Caído (metade sem cair)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mordida",
          "cost": 1,
          "desc": "Faz um ataque de Mordida."
        },
        {
          "name": "Cuspe (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Cuspe."
        },
        {
          "name": "Frenesi na Água (3 Ações)",
          "cost": 3,
          "desc": "Na água, raio 6 m: TR DES CD 16 ou 14 (4d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Hidra de fontes termais sulfurosas cujas cabeças regeneram em dobro (apenas dano de Frio impede) e cospem ácido a distância."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_12_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
