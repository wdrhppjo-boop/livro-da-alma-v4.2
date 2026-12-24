/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 10
   Arquivo: data/monstros/nd-10.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_10_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_aboleth",
      "source": "MM2024",
      "priority": 1,
      "name": "Abolete",
      "en": "Aboleth",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "crLair": "11",
      "ac": 17,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 7,
      "speed": {
        "walk": 3,
        "swim": 12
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
        "DES": 3,
        "CON": 6,
        "INT": 8,
        "SAB": 6
      },
      "skills": {
        "História": 12,
        "Percepção": 10
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 20",
      "languages": "Dialeto Obscuro; telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "O abolete pode respirar ar e água."
        },
        {
          "name": "Restauração Sobrenatural",
          "desc": "Se destruído, o abolete ganha um novo corpo em 5d10 dias, revivendo com todos os seus PV no Reino Distante ou em outro local escolhido pelo Mestre."
        },
        {
          "name": "Resistência Lendária (3/Dia, ou 4/Dia no Covil)",
          "desc": "Se o abolete falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Nuvem de Muco",
          "desc": "Enquanto submerso, o abolete é cercado por muco. TR CON CD 14 para cada criatura em uma emanação de 1,5 m ao final do turno do abolete. Falha: o alvo fica amaldiçoado; sua pele fica viscosa, ele pode respirar ar e água e não pode recuperar PV a menos que esteja submerso. Fora d'água, sofre 6 (1d12) Ácido a cada 10 minutos, salvo se umedecer a pele antes disso."
        },
        {
          "name": "Telepatia Sondadora",
          "desc": "Se uma criatura que o abolete possa ver se comunicar telepaticamente com ele, o abolete descobre os maiores desejos dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O abolete faz dois ataques de Tentáculo e usa Consumir Memórias ou Dominar Mente, se disponível."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 12 (2d6 + 5) Concussão. Se o alvo for Grande ou menor, fica Agarrado (CD 14 para escapar) por um de quatro tentáculos."
        },
        {
          "name": "Consumir Memórias",
          "save": "INT CD 16",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 16, uma criatura a até 9 m que esteja Enfeitiçada ou Agarrada pelo abolete. Falha: 10 (3d6) Psíquico (metade em sucesso). Se um Humanoide for reduzido a 0 PV por esta ação, o abolete absorve suas memórias."
        },
        {
          "name": "Dominar Mente (2/Dia)",
          "save": "SAB CD 16",
          "desc": "TR SAB CD 16, uma criatura visível a até 9 m. Falha: o alvo fica Enfeitiçado até o abolete morrer ou estar em outro plano. Age como aliado sob controle do abolete a até 18 m e se comunica telepaticamente a qualquer distância. Repete o TR ao sofrer dano e a cada 24 horas a pelo menos 1,5 km do abolete."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Chicotada",
          "desc": "O abolete realiza um ataque de Tentáculo."
        },
        {
          "name": "Dreno Psíquico",
          "desc": "Se tiver pelo menos uma criatura Enfeitiçada ou Agarrada, usa Consumir Memórias e recupera 5 (1d10) PV."
        }
      ],
      "lair": "Água Corrompida (fontes a 1,5 km envenenam por 1 h, TR CON CD 15); Projeção Psiônica (no covil, pode lançar Projetar Imagem sem componentes, CD 16, alcance 1,5 km, usando telepatia da ilusão).",
      "lore": "Imortais anfíbios de intelecto alienígena que habitam abismos aquáticos, sonhando com impérios perdidos e dominando mentes."
    },
    {
      "id": "mm24_cultist_hierophant",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista Hierofante",
      "en": "Cultist Hierophant",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "acNote": "Peitoral / Armadura Arcana",
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 8,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 18,
        "INT": 13,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Percepção": 7,
        "Persuasão": 9,
        "Religião": 5
      },
      "gear": "Peitoral, Símbolo Sagrado",
      "senses": "Percepção passiva 17",
      "languages": "Celestial, Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina do Pacto ou Raio Radiante em qualquer combinação."
        },
        {
          "name": "Lâmina do Pacto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante mais 18 (4d8) Radiante."
        },
        {
          "name": "Raio Radiante",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "4d12+5",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +9, alcance 36 m. Acerto: 31 (4d12 + 5) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17). À vontade: Armadura Arcana (incluída na CA), Taumaturgia. 1/dia cada: Tempestade de Radiância de Jallarzi (7º círculo), Sugestão em Massa."
        }
      ],
      "lore": "Sumos sacerdotes e intérpretes máximos da vontade de seu patrono, cercados por relíquias e servos."
    },
    {
      "id": "mm24_deva",
      "source": "MM2024",
      "priority": 1,
      "name": "Deva",
      "en": "Deva",
      "size": "Médio",
      "type": "Celestial",
      "tag": "Anjo",
      "alignment": "Leal e Bom",
      "cr": "10",
      "ac": 17,
      "hp": 229,
      "hpFormula": "27d8 + 108",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 27,
        "hover": true
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 18,
        "INT": 17,
        "SAB": 20,
        "CAR": 20
      },
      "saves": {
        "SAB": 9,
        "CAR": 9
      },
      "skills": {
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Todos; telepatia 36 m",
      "habitats": [
        "Planos (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Exaltada",
          "desc": "Se morrer fora do Monte Celestia, desaparece e ganha um novo corpo instantaneamente no Monte Celestia com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça Sagrada."
        },
        {
          "name": "Maça Sagrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 7 (1d6 + 4) Concussão mais 18 (4d8) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Comunhão, Reviver os Mortos."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (2/Dia)",
          "desc": "Lança Curar Ferimentos, Restauração Menor ou Remover Maldição usando Carisma."
        }
      ],
      "lore": "Mensageiros angélicos que assumem disfarces mortais para guiar heróis em missões transformadoras."
    },
    {
      "id": "mm24_cyclops_oracle",
      "source": "MM2024",
      "priority": 1,
      "name": "Oráculo Ciclope",
      "en": "Cyclops Oracle",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 207,
      "hpFormula": "18d12 + 90",
      "initBonus": 8,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 11,
        "CON": 20,
        "INT": 16,
        "SAB": 18,
        "CAR": 10
      },
      "saves": {
        "CON": 9,
        "SAB": 8
      },
      "skills": {
        "História": 11,
        "Percepção": 12
      },
      "senses": "Visão Verdadeira 9 m; Percepção passiva 22",
      "languages": "Gigante",
      "habitats": [
        "Costa",
        "Deserto",
        "Pradaria",
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Golpe Radiante ou Clarão de Luz em qualquer combinação."
        },
        {
          "name": "Golpe Radiante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "3d10+6",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 22 (3d10 + 6) Radiante."
        },
        {
          "name": "Clarão de Luz",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "36 m",
          "dmg": "2d10+6",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +10, alcance 36 m. Acerto: 17 (2d10 + 6) Radiante, e o alvo tem Desvantagem em jogadas de ataque até o fim do próximo turno do ciclope."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 16), sem componentes materiais. 2/dia cada: Olho Arcano, Detectar Magia, Localizar Objeto. 1/dia: Conhecimento Lendário."
        }
      ],
      "reactions": [
        {
          "name": "Presságio (Recarga 4–6)",
          "desc": "Gatilho: o ciclope ou um aliado visível faz um Teste d20. O ciclope rola 1d20 e escolhe se substitui o resultado do d20 rolado."
        }
      ],
      "lore": "Ciclopes místicos capazes de contemplar a história e alterar o destino com presságios."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_young_gold_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Dourado Jovem",
      "en": "Young Gold Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "10",
      "ac": 18,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 6,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 21,
        "INT": 16,
        "SAB": 13,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "SAB": 5
      },
      "skills": {
        "Intuição": 5,
        "Percepção": 9,
        "Persuasão": 9,
        "Furtividade": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro Enfraquecedor."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 17 (2d10 + 6) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d10",
          "dmgType": "Fogo",
          "desc": "TR DES CD 17, cone de 9 m. Falha: 55 (10d10) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro Enfraquecedor",
          "save": "FOR CD 17",
          "desc": "TR FOR CD 17, cone de 9 m (alvos ainda não afetados). Falha: Desvantagem em Testes d20 de Força e subtrai 3 (1d6) das jogadas de dano; repete TR ao fim de cada turno (encerra após 1 min)."
        }
      ],
      "lore": "Cruzados dracônicos que enfrentam males crescentes de forma direta e corajosa."
    },
    {
      "id": "mm24_young_red_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Vermelho Jovem",
      "en": "Young Red Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 178,
      "hpFormula": "17d10 + 85",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 23,
        "DES": 10,
        "CON": 21,
        "INT": 14,
        "SAB": 11,
        "CAR": 19
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 4
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 18",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "16d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 17, cone de 9 m. Falha: 56 (16d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Predadores imprevisíveis que saqueiam e incendeiam regiões montanhosas para firmar seu reinado de terror."
    },
    {
      "id": "mm24_performer_legend",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lenda Artística",
      "en": "Performer Legend",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 20,
      "hp": 162,
      "hpFormula": "25d8 + 50",
      "initBonus": 10,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 14,
        "INT": 15,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 9,
        "INT": 6,
        "SAB": 7,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 13,
        "Atletismo": 5,
        "Percepção": 7,
        "Atuação": 13,
        "Furtividade": 9
      },
      "senses": "Percepção passiva 17",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Bastão Cravejado."
        },
        {
          "name": "Bastão Cravejado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 10 (2d4 + 5) Concussão mais 10 (3d6) Psíquico."
        },
        {
          "name": "Canção Majestosa",
          "save": "SAB CD 17",
          "dmg": "4d8+4",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 17, esfera de 6 m de raio a até 36 m. Falha: 22 (4d8 + 4) Psíquico e fica Enfeitiçado ou Amedrontado (escolha do artista) até o fim do próximo turno dele. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 17), sem componentes materiais. À vontade: Mãos Mágicas, Ilusão Menor, Prestidigitação. 1/dia cada: Imagem Maior, Projetar Imagem."
        }
      ],
      "reactions": [
        {
          "name": "Encanto Protetor",
          "save": "SAB CD 17",
          "desc": "Gatilho: uma criatura o acerta com uma jogada de ataque. TR SAB CD 17 do atacante: o ataque erra e o atacante fica Enfeitiçado até o fim do próximo turno do artista."
        }
      ],
      "lore": "Celebridades famosas em reinos e mundos inteiros cujo prestígio e arte enfeitiçam multidões."
    },
    {
      "id": "mm24_guardian_naga",
      "source": "MM 2024",
      "priority": 1,
      "name": "Naga Guardiã",
      "en": "Guardian Naga",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "10",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 16,
        "INT": 16,
        "SAB": 19,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "CON": 7,
        "INT": 7,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 11,
        "História": 11,
        "Religião": 11
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Envenenado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Celestial, Comum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planos (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Celestial",
          "desc": "Se morrer, volta à vida em 1d6 dias com todos os PV, salvo se Dissipar o Bem e o Mal for lançado sobre seus restos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida. Pode substituir qualquer ataque por Cuspe Venenoso."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d12+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d10 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 17 (2d12 + 4) Perfurante mais 22 (4d10) Veneno."
        },
        {
          "name": "Cuspe Venenoso",
          "save": "CON CD 16",
          "dmg": "7d8",
          "dmgType": "Veneno",
          "desc": "TR CON CD 16, criatura visível a até 18 m. Falha: 31 (7d8) Veneno e fica Cega até o início do próximo turno da naga. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 16), sem componentes somáticos ou materiais. À vontade: Taumaturgia. 1/dia cada: Clarividência, Curar Ferimentos (6º círculo), Coluna de Chamas (6º círculo), Missão, Visão da Verdade."
        }
      ],
      "lore": "Serpentes imortais de memória infalível que preservam a história e o conhecimento de civilizações."
    },
    {
      "id": "mm24_noble_prodigy",
      "source": "MM 2024",
      "priority": 1,
      "name": "Nobre Prodígio",
      "en": "Noble Prodigy",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "acNote": "Armadura Arcana",
      "hp": 148,
      "hpFormula": "27d8 + 27",
      "initBonus": 7,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 15,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CON": 5,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Percepção": 6,
        "Persuasão": 8
      },
      "senses": "Percepção passiva 16",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Golpe Sedutor."
        },
        {
          "name": "Golpe Sedutor",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "4d6+4",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou distância 18 m. Acerto: 18 (4d6 + 4) Psíquico, e o alvo fica Enfeitiçado até o início do próximo turno do nobre."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Armadura Arcana (incluída na CA), Mãos Mágicas, Ilusão Menor. 1/dia cada: Ofuscar Mente (Befuddlement), Detectar Pensamentos, Voo, Vidência, Despedaçar (7º círculo)."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Arcano (2/Dia)",
          "desc": "Lança Escudo Arcano em resposta ao gatilho usando Carisma."
        }
      ],
      "lore": "Herdeiros de linhagens heroicas, semidivinas ou dracônicas que manifestam poderosa magia inata."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_warrior_commander",
      "source": "MM 2024",
      "priority": 1,
      "name": "Comandante Guerreiro",
      "en": "Warrior Commander",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 18,
      "acNote": "Armadura de Placas",
      "hp": 161,
      "hpFormula": "19d8 + 76",
      "initBonus": 9,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 20,
        "CON": 18,
        "INT": 14,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "FOR": 9,
        "DES": 9,
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 9,
        "Intuição": 7,
        "Percepção": 7
      },
      "gear": [
        "Espada Grande",
        "Arco Longo",
        "Armadura de Placas"
      ],
      "senses": "Percepção passiva 17",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [],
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
          "dmg": "4d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 19 (4d6 + 5) Cortante mais efeito à escolha: Debilitar (alvo tem Desvantagem na próxima jogada de ataque antes do próximo turno do guerreiro) ou Manobra (um aliado que o veja/ouça pode usar Reação para mover metade do deslocamento sem ataques de oportunidade)."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "45/180 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +9, alcance 45/180 m. Acerto: 18 (3d8 + 5) Perfurante, e o deslocamento do alvo diminui em 3 m até o fim do próximo turno dele."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida Tática",
          "desc": "Move-se até metade de seu deslocamento em linha reta em direção a um inimigo visível sem provocar ataques de oportunidade."
        }
      ],
      "reactions": [
        {
          "name": "Contra-Ataque",
          "desc": "Gatilho: atingido por jogada de ataque. Adiciona +4 à CA contra o ataque; se errar, pode fazer um ataque de Espada Grande ou Arco Longo contra o atacante."
        }
      ],
      "lore": "Oficiais lendários e estrategistas de guerra que combinam domínio marcial e manobras táticas precisas."
    },
    {
      "id": "mm24_stone_golem",
      "source": "MM 2024",
      "priority": 1,
      "name": "Golem de Pedra",
      "en": "Stone Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 18,
      "hp": 220,
      "hpFormula": "21d10 + 105",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende Comum mais dois outros idiomas, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Não pode mudar de forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada ou Raio de Energia em qualquer combinação."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Energia",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 15 (2d8 + 6) Concussão mais 9 (2d8) Energia."
        },
        {
          "name": "Raio de Energia",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "4d10",
          "dmgType": "Energia",
          "desc": "Ataque à Distância: +9, alcance 36 m. Acerto: 22 (4d10) Energia."
        }
      ],
      "bonusActions": [
        {
          "name": "Lentidão (Recarga 5–6)",
          "desc": "Lança Lentidão sem componentes usando Constituição (CD 17)."
        }
      ],
      "lore": "Estátuas colossais animadas por magia que protegem monumentos, tumbas e santuários por séculos."
    },
    {
      "id": "mm24_spy_master",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mestre Espião",
      "en": "Spy Master",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 19,
      "hp": 137,
      "hpFormula": "25d8 + 25",
      "initBonus": 9,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 12,
        "INT": 18,
        "SAB": 16,
        "CAR": 16
      },
      "saves": {
        "DES": 9,
        "CON": 5,
        "INT": 8,
        "SAB": 7
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 7,
        "Investigação": 8,
        "Percepção": 11,
        "Prestidigitação": 9,
        "Furtividade": 13
      },
      "gear": [
        "Besta de Mão",
        "Rapieira",
        "Ferramentas de Ladrão"
      ],
      "senses": "Percepção passiva 21",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rapieira ou Besta de Mão em qualquer combinação."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque à Distância: +9, alcance 9/36 m. Acerto: 12 (2d6 + 5) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Bomba de Fumaça (1/Dia)",
          "save": "CON CD 16",
          "dmg": "8d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 16, esfera de 6 m de raio a até 9 m. Falha: 28 (8d6) Veneno e Cego até o fim do próximo turno do espião. Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza a ação Disparada, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Chefes de redes de espionagem capazes de roubar segredos de impérios sem deixar rastros."
    },
    {
      "id": "mm24_haunting_revenant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Revenante Assombrador",
      "en": "Haunting Revenant",
      "size": "Imenso",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 20,
      "hp": 203,
      "hpFormula": "14d20 + 56",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 16,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "CON": 8,
        "SAB": 8
      },
      "resistances": [
        "Necrótico",
        "Psíquico"
      ],
      "immunities": [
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
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 14",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Zona Assombrada",
          "desc": "TR CON CD 17 para qualquer criatura que lance uma magia dentro do espaço do revenante; em falha, a magia falha e é gasta."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se morrer, revive 24 horas depois animando outro objeto ou estrutura Imensa no mesmo plano com todos os PV, salvo se Dissipar o Bem e o Mal for lançado sobre seus restos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada de Objeto e usa Convite."
        },
        {
          "name": "Pancada de Objeto",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "3 m",
          "range": "9/27 m",
          "dmg": "5d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo ou à Distância: +9 (com Vantagem se o alvo estiver dentro do espaço do revenante), alcance 3 m ou distância 9/27 m. Acerto: 27 (5d8 + 5) Concussão."
        },
        {
          "name": "Convite",
          "save": "CAR CD 17",
          "desc": "TR CAR CD 17, cone de 18 m. Falha: teleportado para dentro do espaço do revenante e engolido (Cobertura Total contra efeitos externos; enquanto o revenante tiver PV, só pode sair via viagem planar como Viagem Planar)."
        }
      ],
      "lore": "Espíritos vingativos que possuem prédios abandonados, navios naufragados ou ruínas inteiras para aprisionar invasores."
    },
    {
      "id": "mm24_death_slaad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Slaad da Morte",
      "en": "Death Slaad",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 178,
      "hpFormula": "21d8 + 84",
      "initBonus": 10,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 19,
        "INT": 15,
        "SAB": 10,
        "CAR": 19
      },
      "skills": {
        "Arcanismo": 6,
        "Percepção": 8
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovejante"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Slaad; telepatia 18 m",
      "habitats": [
        "Planos (Limbo)"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV no início de cada turno se tiver pelo menos 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina do Caos."
        },
        {
          "name": "Lâmina do Caos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 11 (1d12 + 5) Cortante mais 10 (3d6) Necrótico e condição aleatória (1d4) até o início do próximo turno do slaad: 1 Enfeitiçado, 2 Amedrontado, 3 Envenenado, 4 Incapacitado."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 16), sem componentes materiais. À vontade: Detectar Magia, Detectar Pensamentos, Invisibilidade (pessoal), Mãos Mágicas, Imagem Maior. 1/dia cada: Malogro (5º círculo), Névoa Mortal (6º círculo), Voo, Viagem Planar, Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio ou retorna à forma verdadeira."
        }
      ],
      "lore": "Slaadi cinzentos infundidos com energia caótica pelos lordes slaad para coordenar conspirações planares."
    },
    {
      "id": "mm24_dire_worg",
      "source": "MM 2024",
      "priority": 1,
      "name": "Worg Terrível",
      "en": "Dire Worg",
      "size": "Enorme",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 147,
      "hpFormula": "14d12 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 14,
        "CON": 18,
        "INT": 7,
        "SAB": 16,
        "CAR": 8
      },
      "saves": {
        "DES": 6,
        "SAB": 7
      },
      "skills": {
        "Percepção": 11
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Goblin, Silvestre, Worg",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 15 (2d8 + 6) Perfurante mais 7 (2d6) Veneno, e o alvo fica Envenenado até o início do próximo turno do worg (sem poder recuperar PV)."
        },
        {
          "name": "Uivo Terrível (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "8d8",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 16, cada criatura não worg a até 9 m. Falha: 36 (8d8) Psíquico e Amedrontada até o início do próximo turno do worg. Sucesso: apenas metade do dano."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo de Distorção",
          "desc": "Teleporta-se até 9 m para espaço desocupado visível, podendo levar uma criatura voluntária a até 1,5 m."
        }
      ],
      "lore": "Worgs gigantescos da Agrestia das Fadas dotados de uivos psíquicos e passo teletransportador."
    },
    {
      "id": "mm24_yochlol",
      "source": "MM 2024",
      "priority": 1,
      "name": "Yochlol",
      "en": "Yochlol",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 15,
      "hp": 153,
      "hpFormula": "18d8 + 72",
      "initBonus": 8,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 19,
        "CON": 18,
        "INT": 13,
        "SAB": 15,
        "CAR": 17
      },
      "saves": {
        "DES": 8,
        "INT": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 11,
        "Intuição": 6
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Abissal, Élfico, Subcomum",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Andarilho das Teias",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote Cáustico e pode usar Conjuração para lançar Teia ou Dominar Pessoa, se disponível."
        },
        {
          "name": "Chicote Cáustico",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "3 m",
          "range": "36 m",
          "dmg": "6d6+4",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 3 m ou distância 36 m. Acerto: 25 (6d6 + 4) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15), sem componentes materiais. À vontade: Detectar Pensamentos, Forma Gasosa (pessoal), Teia. 1/dia: Dominar Pessoa."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Médio ou aranha Média ou retorna à forma verdadeira."
        }
      ],
      "reactions": [
        {
          "name": "Fuga Tóxica",
          "save": "CON CD 15",
          "desc": "Gatilho: atingido por jogada de ataque. Reduz o dano pela metade e teleporta-se até 9 m para espaço visível; criaturas a até 1,5 m do destino fazem TR CON CD 15 ou ficam Envenenadas e Incapacitadas até o fim do próximo turno delas."
        }
      ],
      "lore": "Servas abissais metamorfas de Lolth que se infiltram como cultistas ou aranhas para corromper os justos."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_alhoon",
      "source": "MPMM",
      "priority": 2,
      "name": "Alhoon",
      "en": "Alhoon",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Devorador de Mentes, Mago",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 15,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 4.5
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 16,
        "INT": 19,
        "SAB": 17,
        "CAR": 17
      },
      "saves": {
        "CON": 7,
        "INT": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 8,
        "Enganação": 7,
        "Furtividade": 5,
        "História": 8,
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Necrótico"
      ],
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Dialeto Obscuro, Subcomum, Telepatia 36 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Arrepiante ou Raio Arcano."
        },
        {
          "name": "Toque Arrepiante",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Frio",
          "desc": "Ataque Mágico Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (4d6) Frio e o alhoon recupera 14 PV."
        },
        {
          "name": "Raio Arcano",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "8d6",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +8, alcance 36 m. Acerto: 28 (8d6) Energia."
        },
        {
          "name": "Rajada Mental (Recarga 5–6)",
          "save": "INT CD 16",
          "dmg": "4d8+4",
          "dmgType": "Psíquico",
          "desc": "Cone de 18 m. TR INT CD 16 ou 22 (4d8 + 4) Psíquico e Atordoado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 16, sem componentes materiais. À vontade: Detectar Magia, Detectar Pensamentos, Disfarçar-se, Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Dominar Monstro, Globo de Invulnerabilidade, Invisibilidade, Modificar Memória, Muralha de Energia, Transição Planar (pessoal)."
        }
      ],
      "reactions": [
        {
          "name": "Negar Magia (3/Dia)",
          "desc": "Alveja conjurador visível a até 18 m: se a magia for de 3º círculo ou inferior, ela falha sem gastar o espaço de magia."
        }
      ],
      "lore": "Devorador de mentes arcanista exilado que atingiu uma forma colaborativa de não-morte através de um periapto da prisão mental."
    },
    {
      "id": "mpmm_death_kiss",
      "source": "MPMM",
      "priority": 2,
      "name": "Beijo da Morte",
      "en": "Death Kiss",
      "size": "Grande",
      "type": "Aberração",
      "tag": "Observador",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "saves": {
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Sangue Elétrico",
          "desc": "Criatura a até 1,5 m sofre 5 (1d10) Elétrico sempre que acertar o beijo da morte com ataque corpo a corpo Perfurante ou Cortante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo; pode substituir até três por Drenar Sangue (1 por tentáculo agarrando)."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "6 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 6 m. Acerto: 11 (2d6 + 4) Perfurante; se Enorme ou menor, fica Agarrado (CD 14) e Contido (10 tentáculos)."
        },
        {
          "name": "Drenar Sangue",
          "save": "CON CD 16",
          "dmg": "4d10",
          "dmgType": "Elétrico",
          "desc": "Criatura agarrada por um tentáculo: TR CON CD 16 ou 22 (4d10) Elétrico e o beijo da morte recupera PV iguais à metade do dano."
        }
      ],
      "lore": "Observador inferior nascido de pesadelos hemorrágicos, dotado de dez tentáculos dentados que drenam sangue e geram eletricidade."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_winter_eladrin",
      "source": "MPMM",
      "priority": 2,
      "name": "Eladrin Invernal",
      "en": "Winter Eladrin",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 19,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 16,
        "INT": 18,
        "SAB": 17,
        "CAR": 13
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Ártico",
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Presença Entristecedora",
          "desc": "Não-eladrin que inicie turno a até 18 m faz TR SAB CD 13 ou fica Enfeitiçado por 1 min com Desvantagem em testes e salvaguardas (repete TR ao fim do turno ou ao sofrer dano do eladrin; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa ou Arco Longo; pode substituir um por Conjuração."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Frio",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d8) ou 5 (1d10) Cortante mais 13 (3d8) Frio."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Frio",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 7 (1d8 + 3) Perfurante mais 13 (3d8) Frio."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 16, sem componentes materiais. À vontade: Lufada de Vento, Nevasca, Névoa Obscurecente."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Feérico (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Reprimenda Frígida",
          "save": "CON CD 16",
          "dmg": "2d10",
          "dmgType": "Frio",
          "desc": "Ao sofrer dano de criatura visível a até 18 m, força TR CON CD 16 ou 11 (2d10) Frio."
        }
      ],
      "lore": "Eladrin tomado pela melancolia invernal cuja tristeza irradia frio cortante e apatia."
    },
    {
      "id": "mpmm_autumn_eladrin",
      "source": "MPMM",
      "priority": 2,
      "name": "Eladrin Outonal",
      "en": "Autumn Eladrin",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 19,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 16,
        "INT": 14,
        "SAB": 17,
        "CAR": 18
      },
      "skills": {
        "Intuição": 7,
        "Medicina": 7
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Presença Encantadora",
          "desc": "Não-eladrin que inicie turno a até 18 m faz TR SAB CD 16 ou fica Enfeitiçado por 1 min (repete TR se sofrer dano do eladrin; imune 24h após passar)."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa ou Arco Longo; pode substituir um por Conjuração."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Cortante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d8 + 1) ou 6 (1d10 + 1) Cortante mais 22 (5d8) Psíquico."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 7 (1d8 + 3) Perfurante mais 22 (5d8) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Imobilizar Pessoa. 2/dia cada: Curar Ferimentos (5º círculo), Restauração Menor. 1/dia cada: Restauração Maior, Revivificar."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Feérico (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Promover a Paz",
          "desc": "Se criatura Enfeitiçada por ele acertar um ataque a até 18 m, faz o ataque errar magicamente."
        }
      ],
      "lore": "Eladrin sereno e benevolente do outono que cura sofrimentos e sufoca conflitos com encantamentos pacificadores."
    },
    {
      "id": "mpmm_spring_eladrin",
      "source": "MPMM",
      "priority": 2,
      "name": "Eladrin Primaveril",
      "en": "Spring Eladrin",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 19,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 18,
        "SAB": 11,
        "CAR": 18
      },
      "skills": {
        "Enganação": 8,
        "Persuasão": 8
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planície",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Presença Animadora",
          "desc": "Não-eladrin que inicie turno a até 18 m faz TR SAB CD 16 ou fica Enfeitiçado por 1 min (repete TR se sofrer dano do eladrin; imune 24h após passar)."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa ou Arco Longo; pode substituir um por Conjuração."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante mais 22 (5d8) Psíquico."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque à Distância: +7, alcance 45/180 m. Acerto: 7 (1d8 + 3) Perfurante mais 22 (5d8) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Gargalhada Nefasta de Tasha. 1/dia cada: Imagem Maior, Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Feérico (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "lore": "Eladrin travesso e eufórico da primavera cujas brincadeiras e gargalhadas levam mortais a perigos imprevisíveis."
    },
    {
      "id": "mpmm_summer_eladrin",
      "source": "MPMM",
      "priority": 2,
      "name": "Eladrin Veranil",
      "en": "Summer Eladrin",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 19,
      "hp": 165,
      "hpFormula": "22d8 + 66",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 21,
        "CON": 16,
        "INT": 14,
        "SAB": 12,
        "CAR": 18
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 8
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Presença Intimidadora",
          "desc": "Não-eladrin que inicie turno a até 18 m faz TR SAB CD 16 ou fica Amedrontado por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa ou Arco Longo."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (2d8 + 4) ou 15 (2d10 + 4) Cortante mais 9 (2d8) Fogo."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "45/180 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Fogo",
          "desc": "Ataque à Distância: +9, alcance 45/180 m. Acerto: 14 (2d8 + 5) Perfurante mais 9 (2d8) Fogo."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Feérico (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Ganha +3 na CA contra um ataque corpo a corpo visível enquanto empunha arma corpo a corpo."
        }
      ],
      "lore": "Eladrin abrasador da estação do verão que canaliza fúria tempestuosa em golpes flamejantes e velocidade assustadora."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_stone_giant_dreamwalker",
      "source": "MPMM",
      "priority": 2,
      "name": "Gigante da Pedra Andarilho dos Sonhos",
      "en": "Stone Giant Dreamwalker",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 18,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 21,
        "INT": 10,
        "SAB": 8,
        "CAR": 12
      },
      "saves": {
        "DES": 6,
        "CON": 9,
        "SAB": 3
      },
      "skills": {
        "Atletismo": 14,
        "Percepção": 3
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Gigante",
      "habitats": [
        "Costa",
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Encanto do Andarilho dos Sonhos",
          "desc": "Inimigo que inicie turno a até 9 m faz TR CAR CD 13 ou fica Enfeitiçado (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande ou Rocha."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "4d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 4,5 m. Acerto: 24 (4d8 + 6) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "18/72 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "save": "FOR CD 17",
          "desc": "Ataque à Distância: +10, alcance 18/72 m. Acerto: 22 (3d10 + 6) Concussão; TR FOR CD 17 ou Caído."
        },
        {
          "name": "Toque Petrificante",
          "save": "CON CD 17",
          "desc": "Toca criatura Média ou menor Enfeitiçada a até 3 m: TR CON CD 17 ou fica Petrificada e fundida ao corpo de pedra do gigante (só libertada por restauração após a morte do gigante)."
        }
      ],
      "lore": "Gigante da pedra exilado na superfície que perdeu a noção da realidade, enfeitiçando passantes e fundindo vítimas petrificadas ao próprio corpo."
    },
    {
      "id": "mpmm_githyanki_gish",
      "source": "MPMM",
      "priority": 2,
      "name": "Githyanki Gish",
      "en": "Githyanki Gish",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gith, Mago",
      "alignment": "Qualquer Alinhamento",
      "cr": "10",
      "ac": 17,
      "hp": 130,
      "hpFormula": "20d8 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 14,
        "INT": 16,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "CON": 6,
        "INT": 7,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 6,
        "Intuição": 6,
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
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Longa ou Raio Telecinético, ou faz um ataque e usa Conjuração."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "5d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante mais 22 (5d8) Psíquico."
        },
        {
          "name": "Raio Telecinético",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "8d6",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +7, alcance 36 m. Acerto: 28 (8d6) Energia."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 15, sem componentes. À vontade: Luz, Mãos Mágicas (invisível), Mensagem. 3/dia cada: Bola de Fogo, Indetectável (pessoal), Invisibilidade. 1/dia cada: Porta Dimensional, Telecinese, Transição Planar."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Astral (Recarga 4–6)",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 9 m."
        }
      ],
      "lore": "Espadachim-mago githyanki especializado em assassinatos, incursões planares e espionagem."
    },
    {
      "id": "mpmm_githzerai_enlightened",
      "source": "MPMM",
      "priority": 2,
      "name": "Githzerai Iluminado",
      "en": "Githzerai Enlightened",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Gith",
      "alignment": "Qualquer Alinhamento",
      "cr": "10",
      "ac": 18,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 16,
        "INT": 17,
        "SAB": 19,
        "CAR": 13
      },
      "saves": {
        "FOR": 6,
        "DES": 8,
        "INT": 7,
        "SAB": 8
      },
      "skills": {
        "Arcanismo": 7,
        "Intuição": 8,
        "Percepção": 8
      },
      "senses": "Percepção passiva 18",
      "languages": "Gith",
      "habitats": [
        "Deserto",
        "Montanha",
        "Urbano",
        "Planar (Limbo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Defesa Psíquica",
          "desc": "Sem armadura nem escudo, a CA inclui o modificador de Sabedoria."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Ataques Desarmados."
        },
        {
          "name": "Ataque Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão mais 18 (4d8) Psíquico."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Sabedoria, CD 16, sem componentes. À vontade: Mãos Mágicas (invisível). 3/dia: Ver o Invisível. 1/dia cada: Transição Planar, Teleporte."
        },
        {
          "name": "Golpe Temporal (Recarga 6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "8d12 Psíquico",
          "save": "SAB CD 16",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão mais 52 (8d12) Psíquico; TR SAB CD 16 ou alvo desaparece movido 1 rodada adiante no tempo."
        }
      ],
      "reactions": [
        {
          "name": "Queda Lenta",
          "desc": "Reduz qualquer dano de queda em 50 pontos."
        }
      ],
      "lore": "Mestre monástico githzerai que transcendeu os limites da matéria e do tempo através de meditação ascética."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_elder_oblex",
      "source": "MPMM",
      "priority": 2,
      "name": "Oblexo Ancião",
      "en": "Elder Oblex",
      "size": "Enorme",
      "type": "Gosma",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 115,
      "hpFormula": "10d12 + 50",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 21,
        "INT": 22,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "INT": 10,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 10,
        "Enganação": 8,
        "História": 10,
        "Natureza": 10,
        "Percepção": 5,
        "Religião": 10
      },
      "conditionImmunities": [
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Comum mais seis idiomas",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Pode atravessar espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Aversão ao Fogo",
          "desc": "Ao sofrer dano de Fogo, tem Desvantagem em ataques e testes de atributo até o fim do próximo turno."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa dormir."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pseudópode e usa Comer Memórias."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d6+3",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 17 (4d6 + 3) Concussão mais 14 (4d6) Psíquico."
        },
        {
          "name": "Comer Memórias",
          "save": "SAB CD 18",
          "dmg": "8d10",
          "dmgType": "Psíquico",
          "desc": "Criatura viva visível a até 1,5 m: TR SAB CD 18 ou 44 (8d10) Psíquico e memória drenada (subtrai 1d4→d20 de testes e ataques até descanso curto/longo ou Cura Completa/Restauração Maior)."
        },
        {
          "name": "Conjuração Inata (Psiônico)",
          "desc": "Inteligência, CD 18, sem componentes. À vontade: Detectar Pensamentos, Enfeitiçar Pessoa (5º círculo). 3/dia cada: Dominar Pessoa, Padrão Hipnótico, Porta Dimensional, Telecinese."
        }
      ],
      "bonusActions": [
        {
          "name": "Personificação Sulfurosa",
          "desc": "Projeta até 2d6 + 1 simulacros de vítimas Médias ou menores ligados por corda de lodo de até 36 m (cheiro leve de enxofre)."
        }
      ],
      "lore": "Mestre gosma psíquico capaz de operar uma taverna ou guilda inteira através de até 2d6 + 1 simulacros sulfurosos."
    },
    {
      "id": "mpmm_orthon",
      "source": "MPMM",
      "priority": 2,
      "name": "Orthon",
      "en": "Orthon",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 21,
        "INT": 15,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 9,
        "SAB": 6
      },
      "skills": {
        "Furtividade": 11,
        "Percepção": 10,
        "Sobrevivência": 10
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 20",
      "languages": "Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Adaga Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d4+6",
          "dmgType": "Energia",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 11 (2d4 + 6) Energia; TR CON CD 17 ou 22 (4d10) Veneno e Envenenado por 1 min (metade sem envenenamento em sucesso)."
        },
        {
          "name": "Besta de Latão",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "30/120 m",
          "dmg": "2d10+3",
          "dmgType": "Energia",
          "desc": "Ataque à Distância: +7, alcance 30/120 m. Acerto: 14 (2d10 + 3) Energia + 1 efeito (não repete em rodadas seguidas, CD 17): Ácido (CON ou 5d6 Ácido); Cegueira (+1d10 Radiante e criaturas a 6 m DES ou Cegas); Concussão (alvo e criaturas a 6 m CON ou 2d12 Trovão); Emaranhamento (DES ou Contido 1 h); Paralisia (+4d10 Elétrico e CON ou Paralisado 1 min); Rastreamento (sabe direção/distância por 24 h)."
        }
      ],
      "bonusActions": [
        {
          "name": "Campo de Invisibilidade (Recarga 4–6)",
          "desc": "Fica Invisível com equipamento até fazer uma jogada de ataque ou ser atingido por uma."
        }
      ],
      "reactions": [
        {
          "name": "Retribuição Explosiva",
          "save": "DES CD 17",
          "desc": "Ao cair a 15 PV ou menos, autodestrói-se em raio de 9 m: TR DES CD 17 ou 9 (2d8) Fogo + 9 (2d8) Trovão (metade em sucesso)."
        }
      ],
      "lore": "Caçador de recompensas infernal equipado com campo de invisibilidade, besta de latão tática e autodestruição explosiva."
    },
    {
      "id": "mpmm_star_spawn_hulk",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole Estelar Bruta",
      "en": "Star Spawn Hulk",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 136,
      "hpFormula": "13d10 + 65",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 21,
        "INT": 7,
        "SAB": 12,
        "CAR": 9
      },
      "saves": {
        "DES": 3,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Planar (Reino Distante)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Espelho Psíquico",
          "desc": "Se sofrer dano Psíquico, não sofre dano algum e todas as criaturas a até 3 m sofrem esse dano em seu lugar; pensamentos e posição indetectáveis por magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada; se ambos acertarem o mesmo alvo, +9 (2d8) Psíquico e TR CON CD 17 ou Atordoado até o fim do próximo turno."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Braços Colhedores (Recarga 5–6)",
          "save": "DES CD 17",
          "desc": "Faz uma Pancada em cada criatura a até 3 m; atingidos fazem TR DES CD 17 ou ficam Caídos."
        }
      ],
      "lore": "Guarda-costas aberrante translúcido dos Males Antigos que redireciona qualquer dano psíquico sofrido para todos ao seu redor."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_froghemoth",
      "source": "MPMM",
      "priority": 2,
      "name": "Sapomoth",
      "en": "Froghemoth",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 14,
      "hp": 161,
      "hpFormula": "14d12 + 70",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 23,
        "DES": 13,
        "CON": 20,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "saves": {
        "CON": 9,
        "SAB": 5
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 9
      },
      "resistances": [
        "Elétrico",
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 19",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Suscetibilidade a Choques",
          "desc": "Ao sofrer dano Elétrico, tem deslocamento reduzido à metade e Desvantagem em TR de Destreza até o fim do próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, dois de Tentáculo e pode usar Língua."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 22 (3d10 + 6) Perfurante e alvo Médio ou menor é Engolido (Cego, Contido, Cobertura Total, 10 [3d6] Ácido por turno; máx. 2; 20+ dano interno força TR CON CD 20 para regurgitar)."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "6 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +10, alcance 6 m. Acerto: 19 (3d8 + 6) Concussão; se Enorme ou menor, Agarrado (CD 16) e Contido (4 tentáculos)."
        },
        {
          "name": "Língua",
          "save": "FOR CD 18",
          "desc": "Alvo Médio ou menor visível a até 6 m: TR FOR CD 18 ou puxado para espaço a 1,5 m do sapomoth."
        }
      ],
      "lore": "Anfíbio colossal alienígena de quatro tentáculos e pedúnculo de três olhos venerado como deus por tribos de batraquianos."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_algorith",
      "source": "ToB",
      "priority": 4,
      "name": "Algorítico",
      "en": "Algorith",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "10",
      "ac": 18,
      "hp": 136,
      "hpFormula": "16d8 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 19,
        "INT": 13,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 9,
        "Intuição": 7,
        "Investigação": 5,
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Celestial, Comum, Dracônico, Infernal",
      "habitats": [
        "Planar (Reinos da Ordem)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina Lógica."
        },
        {
          "name": "Lâmina Lógica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d12+5",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 31 (4d12 + 5) Energia."
        },
        {
          "name": "Cone da Negação (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "12d6",
          "dmgType": "Energia",
          "desc": "Cone de 9 m: TR DES CD 16 ou 42 (12d6) Energia e sofre efeito de Dissipar Magia (metade sem dissipar em sucesso)."
        },
        {
          "name": "Bomba de Realidade (5/Dia)",
          "save": "DES CD 16",
          "dmg": "6d6",
          "dmgType": "Energia",
          "desc": "Runa de ordem (raio 9 m): TR DES CD 16 ou 21 (6d6) Energia e Atordoado até início do próximo turno (metade sem atordoar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Auxílio, Detectar Magia, Turvar, Porta Dimensional. 5/dia: Dissipar Magia. 1/dia cada: Comunhão (5 perguntas), Muralha de Energia."
        }
      ],
      "lore": "Guardião extraplanar feito de matemática pura e leis universais da física que elimina o caos em todo o multiverso."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_rubezahl_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Rubezahl",
      "en": "Rubezahl Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 15,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 14,
        "INT": 11,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CON": 6,
        "SAB": 5
      },
      "skills": {
        "Enganação": 8,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Atordoado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Compulsão por Contar",
          "desc": "Ação apontando conjunto ordenado de objetos impõe Desvantagem em ataques/testes e bloqueia Reações até fim do próx. turno (1x por conjunto)."
        },
        {
          "name": "Palavras Mentirosas",
          "desc": "Vantagem em Enganação e magia detectora de mentiras sempre acusa verdade."
        },
        {
          "name": "Ataque Furtivo (1/Turno)",
          "desc": "+10 (3d6) de dano com arma quando tem Vantagem ou aliado adjacente ao alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifres e dois de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 18 (3d8 + 5) Perfurante; TR FOR CD 15 ou Caído."
        },
        {
          "name": "Golpe Trovejante (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "8d8",
          "dmgType": "Elétrico",
          "desc": "Raio de 6 m num ponto visível a até 45 m: TR DES CD 16 ou 36 (8d8) Elétrico e Atordoado até o próximo turno (metade sem atordoar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Disfarçar-se (humanoide), Névoa Obscurecente. 3/dia cada: Convocar Relâmpagos, Lufada de Vento, Relâmpago. 1/dia: Controlar o Clima."
        }
      ],
      "lore": "Demônio cervídeo trapaceiro das tempestades cujas mentiras enganam até magia, mas compulsivamente distraído se desafiado a contar objetos."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_automata_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Autômato",
      "en": "Automata Devil",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 24,
        "DES": 17,
        "CON": 20,
        "INT": 11,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "FOR": 11,
        "DES": 7,
        "CON": 9,
        "SAB": 6,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 11,
        "Intimidação": 8
      },
      "resistances": [
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Comum, Infernal, Telepatia 30 m",
      "habitats": [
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
          "name": "Aura de Medo",
          "desc": "Criatura que inicie turno a até 3 m faz TR SAB CD 16 ou fica Amedrontada (sucesso dá imunidade permanente a este diabo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques em qualquer combinação de Mordida (máx. 1), Garras ou Chicote."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d10+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 18 (2d10 + 7) Cortante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Chicote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "4,5 m",
          "dmg": "1d8+7",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 4,5 m. Acerto: 11 (1d8 + 7) Cortante, Agarrado (CD 17) e Contido (máx. 2; 9 [2d8] Perfurante no início do turno do alvo)."
        },
        {
          "name": "Mandíbula Castigante",
          "desc": "Disputa de Atletismo contra alvo agarrado por Chicote: vencendo, puxa à barriga cheia de engrenagens causando 49 (4d20 + 7) Cortante imediatamente e a cada início de turno (máx. 1; derrota ainda causa 2d8 Perfurante)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Enfeitiçar Pessoa, Sugestão, Teleporte. 1/dia cada: Destruição Banidora, Névoa Mortal."
        }
      ],
      "lore": "Diabo das correntes promovido (castiga) com seis braços, engrenagens rangentes e uma segunda boca trituradora no abdômen."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_fear_smith",
      "source": "ToB",
      "priority": 4,
      "name": "Fobífice",
      "en": "Fear Smith",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 14,
        "INT": 11,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "SAB": 6
      },
      "skills": {
        "Furtividade": 7,
        "Intimidação": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 12",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olhar da Distorção",
          "desc": "Criatura que inicie turno a até 9 m vendo o olho faz TR SAB CD 16 ou fica desorientada (cai Caída sempre que tentar mover-se, Correr ou Desengajar; pode desviar o olhar tratando-o como Invisível)."
        },
        {
          "name": "Olho Oculto",
          "desc": "Vantagem em salvaguardas contra Cego."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 16 (2d12 + 3) Cortante (+13 [3d8] Psíquico e cura igual se alvo estiver desorientado pelo Olhar da Distorção)."
        },
        {
          "name": "Encarada de Parar o Coração",
          "save": "SAB CD 16",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "Criatura a até 9 m: TR SAB CD 16 ou Atordoada 1 rodada, sofre 13 (3d8) Psíquico e cura o fobífice igualmente."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais ou verbais. À vontade: Detectar Pensamentos, Medo. 2/dia cada: Comando, Confusão, Enfeitiçar Pessoa."
        }
      ],
      "lore": "Torturador feérico (Fiarsidhe) educado e elegante que abre a boca no rosto vazio revelando um único olho capaz de distorcer a gravidade e devorar o terror."
    },
    {
      "id": "tob_bone_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Ossos",
      "en": "Bone Swarm",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "Enxame de Miúdos",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 198,
      "hpFormula": "36d10",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 22,
        "DES": 18,
        "CON": 10,
        "INT": 9,
        "SAB": 15,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "SAB": 6,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 8,
        "Furtividade": 8,
        "Percepção": 6
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "resistances": [
        "Cortante e Perfurante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Montanha",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Ataca todas as criaturas hostis em seu espaço com Ossos Rodopiantes."
        },
        {
          "name": "Ossos Rodopiantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "0 m",
          "dmg": "5d8+9",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +10, alvo no espaço da fúria. Acerto: 31 (5d8 + 9) Concussão, Cortante ou Perfurante."
        },
        {
          "name": "Abraço da Morte (Recarga 5–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "0 m",
          "desc": "Alvo no espaço fica Agarrado (CD 16): a fúria redireciona o movimento do alvo e 50% dos ataques não-área contra a fúria acertam o alvo agarrado."
        }
      ],
      "lore": "Tempestade voadora de esqueletos humanos e animais em desespero que empurra presas de penhascos para agregar mais ossos."
    },
    {
      "id": "tob_salt_golem",
      "source": "ToB",
      "priority": 4,
      "name": "Golem de Sal",
      "en": "Salt Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 17,
      "hp": 110,
      "hpFormula": "11d10 + 55",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 20,
        "INT": 3,
        "SAB": 11,
        "CAR": 1
      },
      "skills": {
        "Atletismo": 9
      },
      "immunities": [
        "Fogo",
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Costa",
        "Deserto"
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
          "name": "Jato Cegante de Sal",
          "desc": "Sempre que atingido, criaturas a até 1,5 m fazem TR DES CD 17 ou ficam Cegas por 1d3 rodadas."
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
          "dmg": "5d8+5",
          "dmgType": "Concussão",
          "save": "CON CD 17",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 27 (5d8 + 5) Concussão; TR CON CD 17 ou +1 nível de exaustão."
        }
      ],
      "lore": "Constructo cristalino de 450 kg de sais raros (2.500 PO) que expele nuvens cegantes de sal sempre que atingido."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_hundun",
      "source": "ToB",
      "priority": 4,
      "name": "Hundun",
      "en": "Hundun",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "10",
      "ac": 18,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 4,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "CON": 7,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 9,
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Inconsciente",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 20",
      "languages": "Entende Celestial e Primordial, fala ininteligível",
      "habitats": [
        "Planar (Planos Superiores)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Desmiolados",
          "desc": "Imune a efeitos que permitam TR INT/SAB/CAR; tentar ler sua mente impõe Confusão ao conjurador."
        },
        {
          "name": "Dança da Criação / Perplexidade Iluminadora",
          "desc": "A cada 1d8 dias realiza efeito de Desejo puramente criativo; pode usar tabela de inspiração/obsessão quando causa Confusão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 17, sem componentes materiais. Constante: Confusão (centrada nele), Detectar Pensamentos. À vontade: Criar ou Destruir Água, Luzes Dançantes, Prestidigitação Arcana, Reparar. 3/dia cada: Compulsão, Dança Irresistível, Porta Dimensional, Tentáculos Negros. 1/dia cada: Banquete de Heróis, Crescimento de Plantas, Criação, Despertar, Mansão Magnífica, Moldar Rochas, Reencarnar."
        }
      ],
      "lore": "Celestial benevolente sem cabeça e de quatro braços que encarna o caos criativo e inspira epifanias e novos mundos."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_teulai",
      "source": "ToB",
      "priority": 4,
      "name": "Teulai",
      "en": "Teulai",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 149,
      "hpFormula": "13d12 + 65",
      "initBonus": 7,
      "speed": {
        "walk": 0,
        "fly": 30
      },
      "attrs": {
        "FOR": 22,
        "DES": 24,
        "CON": 20,
        "INT": 10,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "INT": 4,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Anão, Comum, Primordial",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Domínio do Ar / Visão na Neve",
          "desc": "Inimigos voando têm Desvantagem contra ele; enxerga perfeitamente em nevascas."
        },
        {
          "name": "Aura Glacial",
          "desc": "Início do turno: 7 (2d6) Frio a até 3 m; apaga chamas não mágicas e tenta dissipar (+5) proteções contra frio a até 6 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d8+6",
          "dmgType": "Cortante",
          "extraDmg": "4d12 Frio",
          "save": "CON CD 17",
          "desc": "Acerto: 15 (2d8 + 6) Cortante + 26 (4d12) Frio (usando armadura de metal, TR CON CD 17 ou +1 nível de exaustão)."
        },
        {
          "name": "Sopro Congelante (Recarga 5–6)",
          "save": "CON CD 17",
          "dmg": "6d12",
          "dmgType": "Frio",
          "desc": "Cone de 12 m: TR CON CD 17 ou 39 (6d12) Frio (metade em sucesso)."
        },
        {
          "name": "Uivo do Vento Enlouquecedor (3/Dia)",
          "save": "SAB CD 14",
          "desc": "Criaturas a até 30 m que ouçam: TR SAB CD 14 ou rolam 1d8/turno (1 normal, 2–4 balbucia, 5–6 fere a si mesmo, 7–8 ataca o mais próximo; repete TR ao fim do turno)."
        },
        {
          "name": "Nevasca (1/Dia)",
          "desc": "Esfera móvel de 15 m por 10 min: terreno difícil, obscurecida e Desvantagem em Percepção."
        }
      ],
      "lore": "Nevasca elemental furiosa criada por Bórea que apaga chamas, dissipa proteções contra frio e enlouquece vítimas com seu uivo."
    },
    {
      "id": "tob_sathaq_worm",
      "source": "ToB",
      "priority": 4,
      "name": "Verme Sataque",
      "en": "Sathaq Worm",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "burrow": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 22,
        "DES": 6,
        "CON": 20,
        "INT": 5,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 2,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 15",
      "languages": "Entende Dialeto Obscuro e Terran, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Deserto",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Agonia",
          "desc": "Criatura do Plano Material iniciando turno a 9 m faz TR CON CD 17 ou Envenenada até próx. turno (imune 24h após passar)."
        },
        {
          "name": "Deslizar na Terra / Monstro de Cerco",
          "desc": "Escava terra/rocha não trabalhada sem perturbar; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d8+6",
          "dmgType": "Perfurante",
          "save": "DES CD 18",
          "desc": "Acerto: 24 (4d8 + 6) Perfurante; Grande ou menor faz TR DES CD 18 ou Engolido (Cego, Contido, Cobertura Total, 2d6 Conc. + 2d6 Cort. + 2d6 Ácido/turno; máx. 1; 20+ dano interno exige TR CON CD 15 para não regurgitar)."
        }
      ],
      "lore": "Predador pétreo de 9 m do Plano da Terra repleto de larvas internas cuja presença ultrassônica adoece criaturas do Plano Material."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_toad_king",
      "source": "ToB2",
      "priority": 5,
      "name": "Rei Sapo",
      "en": "Toad King",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 15,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 17,
        "INT": 16,
        "SAB": 13,
        "CAR": 21
      },
      "saves": {
        "DES": 9,
        "CON": 7,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 9,
        "Enganação": 9,
        "História": 7,
        "Intuição": 5,
        "Natureza": 7,
        "Sobrevivência": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "name": "Rejuvenescimento / Passivismo Anuro / Salto Parado",
          "desc": "Reencarna em outro sapo/rã em 1d6 dias se morto; anfíbios não o atacam; salta 6 m horizontal ou 3 m vertical sem impulso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Sapo: 2 Mordidas. Humano: 3 Rapieiras. Real: 1 Mordida + 2 Rapieiras."
        },
        {
          "name": "Mordida (Sapo ou Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante + 7 (2d6) Veneno; Médio ou menor fica Agarrado (CD 14) e Contido (acertos automáticos de Mordida)."
        },
        {
          "name": "Rapieira (Humano ou Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante (mágica)."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre sapo esmeralda Grande, homem humano ou forma real de sapo bípede nobre."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Heroísmo, Sugestão. 3/dia cada: Retirada Acelerada, Área Escorregadia. 1/dia cada: Missão, Caminhar sobre as Águas."
        }
      ],
      "bonusActions": [
        {
          "name": "Finta / Coaxar Real",
          "desc": "Alvo a 1,5 m faz TR SAB CD 17 ou Rei Sapo tem Vantagem no próx. ataque; ou ordena a um sapo/rã a 9 m fazer ataque como Reação."
        }
      ],
      "reactions": [
        {
          "name": "Aparar (Humano ou Real)",
          "desc": "+4 na CA contra um ataque corpo a corpo visível."
        }
      ],
      "lore": "Senhor animal dos anfíbios que finge ser um príncipe amaldiçoado para enviar heróis em missões extravagantes rumo à sua apoteose."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_collais",
      "source": "ToB2",
      "priority": 5,
      "name": "Colláis",
      "en": "Colláis",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 17,
        "CAR": 13
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Intimidação": 9,
        "Percepção": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Entende Comum e Silvestre, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e dois ataques de Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante (em Médio ou menor, Ação Bônus Empalar e Arremessar: TR FOR CD 16 ou +11 [2d10] Perfurante, jogado 3 m e Caído)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Chamado da Floresta",
          "save": "CAR CD 16",
          "desc": "Criaturas a 30 m que ouçam: TR CAR CD 16 ou Amedrontadas até fim do próx. turno (feras/monstruosidades florestais INT ≤4 passam ou falham à escolha do colláis; imune 24h após passar)."
        }
      ],
      "lore": "Cervo negro barbado sem boca de olhos de brasa invocado por aldeias florestais em perigo para guardar o bosque por 24 horas."
    },
    {
      "id": "tob2_spawn_of_hriggala",
      "source": "ToB2",
      "priority": 5,
      "name": "Cria de Hriggala",
      "en": "Spawn of Hriggala",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": -2,
      "speed": {
        "walk": 12,
        "burrow": 9
      },
      "attrs": {
        "FOR": 25,
        "DES": 7,
        "CON": 21,
        "INT": 6,
        "SAB": 8,
        "CAR": 4
      },
      "saves": {
        "CON": 9,
        "SAB": 3
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Sentido Sísmico 18 m; Percepção passiva 9",
      "languages": "Comum, Darakhul, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escavador",
          "desc": "Escava rocha sólida à metade do desl. deixando túnel de 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Tentáculos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d8+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (3d8 + 7) Perfurante; Grande ou menor fica Agarrado (CD 17) e Contido."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d6+7",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Necrótico",
          "save": "CON CD 17",
          "desc": "Acerto: 17 (3d6 + 7) Concussão + 14 (4d6) Necrótico; TR CON CD 17 ou reduz PV máx. pelo dano necrótico (0 PV máx. consome sem deixar vestígio)."
        },
        {
          "name": "Escapar do Material",
          "desc": "Escava 6 m+ em rocha natural abrindo portal ao plano dos mortos-vivos por 2d4 rodadas."
        }
      ],
      "lore": "Verme demoníaco escavador usado por darakhuls e cultistas da fome para abrir túneis e portais planares."
    },
    {
      "id": "tob2_conjoined_queen",
      "source": "ToB2",
      "priority": 5,
      "name": "Rainha Conjunta",
      "en": "Conjoined Queen",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 18,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 21,
        "INT": 13,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 16",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Feromônios / Escavadora",
          "desc": "Iniciar turno a 9 m exige TR CON CD 14 ou Enfeitiçado, derrubando objetos e Atordoado 1 min (imune 24h após passar); escava rocha deixando túnel de 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada e um de Ferrão."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante mais 14 (4d6) Veneno."
        },
        {
          "name": "Estridular Irado da Rainha (1/Dia)",
          "desc": "Aliados a 18 m ganham Vantagem no próx. ataque e +3 m deslocamento até fim do próx. turno."
        },
        {
          "name": "Conjuração (Feiticeiro 9º nível)",
          "desc": "Carisma, CD 16 (+8 ataque). Truques: Borrifada Ácida, Mãos Mágicas, Prestidigitação Arcana, Raio de Gelo. 1º (4): Mãos Flamejantes, Mísseis Mágicos, Escudo Arcano, Onda Trovejante. 2º (3): Detectar Pensamentos, Passo Nebuloso, Teia. 3º (3): Clarividência, Contramagia, Celeridade. 4º (3): Banimento, Confusão. 5º (1): Praga de Insetos."
        }
      ],
      "lore": "Soberana humana fundida magicamente a uma rainha insetoide que governa hordas de insetos gigantes sob castelos em ruínas."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_fabricator",
      "source": "ToB2",
      "priority": 5,
      "name": "Fabricador",
      "en": "Fabricator",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 13,
      "hp": 147,
      "hpFormula": "14d10 + 70",
      "initBonus": -2,
      "speed": {
        "walk": 9,
        "climb": 4.5,
        "swim": 4.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 20,
        "INT": 15,
        "SAB": 15,
        "CAR": 5
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Energia",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Cego",
        "Surdo",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 16",
      "languages": "Entende Comum, Dialeto Obscuro e Dracônico, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Montar / Forma Desmontadora",
          "desc": "Refina matéria absorvida em objetos mundanos em 10 min–1 h; tocar/acertar a 1,5 m causa 3 (1d6) Energia e aplica -1 cumulativo em armas não mágicas (quebra em -5)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Desmontadora."
        },
        {
          "name": "Pancada Desmontadora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Energia",
          "desc": "Acerto: 15 (2d10 + 4) Concussão + 10 (3d6) Energia (reduzir a 0 PV mata e desintegra/absorve corpo e equipamento mundano; só Ressurreição Verdadeira ou Desejo restaura)."
        }
      ],
      "lore": "Limo artificial verde composto por milhões de nanoconstructos em mente coletiva que desmonta matéria para fabricar objetos não mágicos."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_kelp_eel",
      "source": "ToB2",
      "priority": 5,
      "name": "Enguia de Algas",
      "en": "Kelp Eel",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 17,
      "hp": 157,
      "hpFormula": "15d12 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "swim": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 19,
        "INT": 3,
        "SAB": 15,
        "CAR": 5
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Dispersar / Aparência Falsa",
          "desc": "Ao cair a 0 PV espalha-se em cubo de 9 m e reforma-se após 1 h com metade dos PV (salvo se >metade for removida da água e seca); imóvel parece alga comum."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Gavinhas de Alga, usa Recolher e faz duas Pancadas."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "6d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 31 (6d8 + 4) Concussão."
        },
        {
          "name": "Gavinha de Alga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "15 m",
          "desc": "Acerto: Agarrado (CD 16), Contido e começa a sufocar no início do próx. turno."
        },
        {
          "name": "Recolher",
          "desc": "Puxa cada criatura agarrada até 7,5 m em direção à enguia."
        }
      ],
      "lore": "Serpente marinha tecida de milhares de algas criada por acidente por arcanistas tritões que só morre de vez se suas algas forem retiradas da água e secas."
    },
    {
      "id": "tob2_dragonflesh_golem",
      "source": "ToB2",
      "priority": 5,
      "name": "Golem de Carne Dracônica",
      "en": "Dragonflesh Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 18,
      "hp": 115,
      "hpFormula": "11d10 + 55",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 22,
        "DES": 7,
        "CON": 20,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "immunities": [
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Aterrorizante e faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 17 (2d10 + 6) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (3d6 + 6) Cortante."
        },
        {
          "name": "Olhar Aterrorizante",
          "save": "SAB CD 17",
          "desc": "Alvo a 9 m que veja seus olhos: TR SAB CD 17 ou Amedrontado 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro Elemental (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "extraDmg": "6d6 Elemental",
          "desc": "Cone de 9 m: TR DES CD 17 ou 21 (6d6) Fogo + 21 (6d6) de 1d4 (1 Ácido, 2 Frio, 3 Elétrico, 4 Veneno; metade em sucesso)."
        }
      ],
      "lore": "Constructo montado com restos dos cinco dragões cromáticos adultos que exige infusões regulares de sangue dracônico."
    },
    {
      "id": "tob2_chameleon_hydra",
      "source": "ToB2",
      "priority": 5,
      "name": "Hidra Camaleão",
      "en": "Chameleon Hydra",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 15,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 20,
        "INT": 4,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 11
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Múltiplas Cabeças / Camuflagem Superior / Vigilante",
          "desc": "25+ dano em 1 turno mata 1 cabeça; fim do turno brota 2 (+10 PV cada) salvo dano de Fogo; esconde-se mesmo observada quando imóvel."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 1 Mordida por cabeça (começa com 5; pode trocar qualquer Mordida por Língua Pegajosa ou Recolher)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante."
        },
        {
          "name": "Língua Pegajosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "15 m",
          "desc": "Acerto: Agarrado (CD 15) e Contido."
        },
        {
          "name": "Recolher",
          "desc": "Puxa uma criatura agarrada até 7,5 m em direção à hidra."
        }
      ],
      "lore": "Predadora de emboscada de cinco cabeças camuflada nas copas da floresta que pesca presas no solo com línguas pegajosas de 15 m."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_runeswarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Runas",
      "en": "Runeswarm",
      "size": "Grande",
      "type": "Constructo",
      "tag": "Enxame de Constructos Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 15,
      "hp": 150,
      "hpFormula": "20d10 + 40",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 20,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 18
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado",
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Enxame",
          "desc": "Ocupa espaços alheios, atravessa aberturas Miúdas e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Lançar Runa e faz dois ataques de Runas Cortantes."
        },
        {
          "name": "Runas Cortantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "0 m",
          "dmg": "6d4",
          "dmgType": "Cortante",
          "desc": "Alvo no enxame: 15 (6d4) Cortante (ou 7 [3d4] com ≤metade dos PV)."
        },
        {
          "name": "Lançar Runa",
          "save": "CD 16",
          "desc": "Rola 1d6: 1 Algiz (invoca 2d4 Alces ou 1 Megaloceros 1 min); 2 Dagaz (6 m, TR CON CD 16 ou Cego 1 turno); 3 Ehwaz/Raido (aliado a 6 m ganha Retirada Acelerada + Movimentação Livre 1 min); 4 Ingwaz (aliado a 6 m ganha Vantagem próx. rolagem); 5 Elemental (6 m, TR DES CD 16 ou 14 [4d6] Frio/Fogo/Radiante/Elétrico); 6 Tewaz (6 m, TR SAB CD 16 ou Amedrontado 1 turno)."
        }
      ],
      "lore": "Nuvem senciente de runas de tinta que se formou sobre linhas ley e deixa uma runa aprendível ao ser destruída."
    },
    {
      "id": "tob2_tormented_qiqirn",
      "source": "ToB2",
      "priority": 5,
      "name": "Qiqirn Atormentado",
      "en": "Tormented Qiqirn",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 8,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 10
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Comum (não fala), Telepatia 18 m",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Aura de Dor / Autoaversão",
          "desc": "Iniciar turno a 1,5 m causa 4 (1d8) Necrótico e TR CON CD 16 ou Desv. próx. ataque corpo a corpo; gritar 'qiqirn' + Intimidação força TR SAB ou Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas ou usa Uivo Rancoroso duas vezes."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "save": "FOR CD 16",
          "desc": "Acerto: 15 (3d6 + 5) Perfurante + 9 (2d8) Necrótico; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Uivo Rancoroso",
          "save": "SAB CD 16",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "desc": "Alvo a 9 m que ouça: TR SAB CD 16 ou 18 (4d8) Necrótico (metade em sucesso)."
        },
        {
          "name": "Sussurros Perturbadores (Recarga 5–6)",
          "save": "SAB CD 16",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Até 3 alvos a 18 m: TR SAB CD 16 ou 21 (6d6) Psíquico + 1d6 por 1 min (1 Inconsciente, 2 Surdo, 3 Incapacitado, 4 Atordoado, 5 Amedrontado, 6 Paralisado)."
        }
      ],
      "reactions": [
        {
          "name": "Espíritos Protetores",
          "desc": "Ao sofrer dano, reduz o dano em 2d8."
        }
      ],
      "lore": "Qiqirn sobrecarregado por centenas de almas penadas próximo a vilarejos, transformado em corruptor furioso (só um Arauto de Almas Ankou ou Desejo o reverte)."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_nyctli_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Nyctlis",
      "en": "Nyctli Swarm",
      "size": "Grande",
      "type": "Feérico",
      "tag": "Enxame de Feéricos Miúdos",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 14,
      "hp": 110,
      "hpFormula": "20d10",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 10,
        "INT": 6,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Ocupa espaços alheios, atravessa aberturas Miúdas e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Ferrões",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "extraDmg": "12d6 Necrótico",
          "save": "CON CD 16",
          "desc": "Alvo no enxame: 21 (6d6) Perfurante (ou 10 [3d6] com ≤metade dos PV) + TR CON CD 16 ou 42 (12d6) Necrótico e Cego 1 min (metade sem cegar)."
        },
        {
          "name": "Apagar Luz",
          "desc": "Apaga ou dissipa 1 fonte de luz (mundana ou magia ≤5º círculo) a até 9 m."
        },
        {
          "name": "Conjuração Inata (1/Dia)",
          "desc": "Conjura Medo (Carisma, sem componentes materiais)."
        }
      ],
      "lore": "Nuvem sádica de nyctlis capaz de extinguir magias de luz de até 5º círculo e cegar grupos inteiros."
    },
    {
      "id": "tob2_major_malleable",
      "source": "ToB2",
      "priority": 5,
      "name": "Maleável Maior",
      "en": "Major Malleable",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 13,
      "hp": 218,
      "hpFormula": "23d12 + 69",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 8,
        "CON": 17,
        "INT": 19,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "INT": 8,
        "SAB": 7,
        "CAR": 4
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 13",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Mutabilidade Controlada / Absorção Psíquica",
          "desc": "Passa por 2,5 cm; metamorfose dura 1 turno; dano Psíquico o cura igualmente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Gavinha de Carne."
        },
        {
          "name": "Gavinha de Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (4d6 + 6) Concussão; Enorme ou menor fica Agarrado (CD 16)."
        },
        {
          "name": "Dreno Psíquico",
          "save": "INT CD 16",
          "dmg": "10d8",
          "dmgType": "Psíquico",
          "desc": "Alvo agarrado: TR INT CD 16 ou 45 (10d8) Psíquico (metade em sucesso) reduzindo PV máx. igualmente (0 PV máx. vira Maleável Menor)."
        },
        {
          "name": "Unir / Separar Maleáveis",
          "desc": "2 Maiores formam 1 Maciço; ou divide-se em 8 Menores ou 2 Moderados."
        }
      ],
      "bonusActions": [
        {
          "name": "Absorver Maleável",
          "desc": "Absorve 1 Maleável Menor ou Moderado a 1,5 m recuperando os PV dele."
        }
      ],
      "reactions": [
        {
          "name": "Separação Súbita",
          "desc": "Ao sofrer 20+ dano em 1 ataque, usa Separar Maleáveis repartindo o dano igualmente."
        }
      ],
      "lore": "Massa carnívora colossal detentora de saberes milenares e memórias roubadas de dezenas de vítimas."
    },
    {
      "id": "tob2_peat_mammoth",
      "source": "ToB2",
      "priority": 5,
      "name": "Mamute de Turfa",
      "en": "Peat Mammoth",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 172,
      "hpFormula": "15d12 + 75",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 6,
        "CON": 21,
        "INT": 1,
        "SAB": 8,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 6
      },
      "resistances": [
        "Fogo",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Queima Lenta / Camuflagem no Pântano",
          "desc": "Dano de Fogo o acende até fim do próx. turno (sofre 5 [1d10] Fogo/turno; morrer queimando explode em 4,5 m: TR DES CD 17 [Desv. engolfados] ou 14 [4d6] Fogo); Vantagem em Furtividade no pântano."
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
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "3d8+7",
          "dmgType": "Concussão",
          "desc": "Acerto: 20 (3d8 + 7) Concussão (+7 [2d6] Fogo se em chamas)."
        },
        {
          "name": "Engolfar",
          "save": "DES CD 17",
          "dmg": "5d8",
          "dmgType": "Necrótico",
          "desc": "Entra no espaço de Grandes ou menores: TR DES CD 17 ou 22 (5d8) Necrótico e Engolfado (Contido, sem respirar, 22 [5d8] Necrótico/turno; ação FOR CD 17 escapa; máx. 2)."
        }
      ],
      "lore": "Turfeira ambulante em forma de mamute impulsionada por espíritos afogados que explode em fogo se morrer em chamas."
    },
    {
      "id": "tob2_pumpkin_king",
      "source": "ToB2",
      "priority": 5,
      "name": "Rei Abóbora",
      "en": "Pumpkin King",
      "size": "Enorme",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 15,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 21,
        "INT": 12,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 3,
        "SAB": 6
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Vinha."
        },
        {
          "name": "Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão e Agarrado (CD 16)."
        },
        {
          "name": "Dança da Colheita (1/Dia)",
          "save": "DES CD 16",
          "dmg": "3d6",
          "dmgType": "Concussão",
          "desc": "Vórtice de abóboras em raio 4,5 m por 1 min (terreno difícil): entrar/iniciar turno exige TR DES CD 16 ou 10 (3d6) Concussão (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16 (+8 ataque), sem componentes materiais. À vontade: Emaranhar. 3/dia cada: Ampliar Plantas, Crescer Espinhos. 1/dia cada: Malogro, Praga de Insetos."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover / Ataque de Vinha",
          "cost": 1,
          "desc": "Move seu deslocamento sem oportunidades ou faz um ataque de Vinha."
        },
        {
          "name": "Chama de Alqueive (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR SAB CD 16 ou Amedrontado até fim do próx. turno; tocar/acertar a 1,5 m causa 5 (1d10) Fogo até próx. turno."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia inata."
        }
      ],
      "lore": "Senhor feérico menor da colheita outonal que abençoa fazendas por dez anos de fartura e retorna no décimo ano para cobrar sua parte."
    },
    {
      "id": "tob2_luck_leech",
      "source": "ToB2",
      "priority": 5,
      "name": "Sanguessuga da Sorte",
      "en": "Luck Leech",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 150,
      "hpFormula": "20d8 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 21,
        "CON": 16,
        "INT": 17,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 9,
        "SAB": 6
      },
      "skills": {
        "Enganação": 8,
        "Percepção": 6,
        "Prestidigitação": 9,
        "Furtividade": 9
      },
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Silvestre, Umbral",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sugar Sorte / Reserva de Fortuna",
          "desc": "Ganha 1 ponto de sorte (máx. 4) sempre que alguém a 18 m tira 20 natural (+2 ao pôr do sol); tendo ≥1 ponto, rerrola 1 natural no d20 sem gastar pontos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Braços Mordedores."
        },
        {
          "name": "Braços Mordedores",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Banquete de Fortuna (Recarga 6)",
          "save": "CAR CD 16",
          "dmg": "6d8",
          "dmgType": "Psíquico",
          "desc": "Raio 9 m: TR CAR CD 16 ou 27 (6d8) Psíquico, Cego 1 turno e amaldiçoado por 24 h sem somar bônus de proficiência em ataques/testes (acabar com 20 natural ou Remover Maldição); ganha 1 ponto de sorte/falha."
        }
      ],
      "bonusActions": [
        {
          "name": "Virar a Sorte",
          "desc": "Gasta 1 ponto de sorte para: ganhar Vantagem no próx. ataque/TR; conjurar Passo Nebuloso; +9 (2d8) Necrótico no próx. acerto; ou forçar TR CON CD 16 em todos concentrados em 18 m."
        }
      ],
      "lore": "Criminoso corrompido pelo Plano das Sombras com bocas de lampreia nos braços que ronda casas de apostas roubando sorte e riqueza."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_dragon_zombie",
      "source": "ToB2",
      "priority": 5,
      "name": "Zumbi de Dragão Azul Jovem",
      "en": "Young Blue Dragon Zombie",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": -2,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "fly": 21
      },
      "attrs": {
        "FOR": 21,
        "DES": 6,
        "CON": 19,
        "INT": 3,
        "SAB": 8,
        "CAR": 5
      },
      "saves": {
        "DES": 2,
        "CON": 8,
        "SAB": 3,
        "CAR": 1
      },
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Ao cair a 0 PV (salvo Radiante/crítico), TR CON CD 5+dano deixa com 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Necrótico",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante mais 5 (1d10) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro Putrefato (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d10",
          "dmgType": "Necrótico",
          "desc": "Linha de 18 m × 1,5 m: TR DES CD 16 ou 55 (10d10) Necrótico (metade em sucesso; humanoide reduzido a 0 PV morre e ergue-se imediatamente como Zumbi aliado)."
        }
      ],
      "lore": "Exemplo do modelo Zumbi de Dragão (qualquer dragão verdadeiro: Morto-Vivo NM, -3 m em todos os deslocamentos, DES 6, INT 3, SAB 8, CAR 5, sem perícias, imune Veneno/Envenenado, Fortitude Morta-Viva e Sopro Putrefato Necrótico que ergue zumbis)."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_aphasian_abomination",
      "source": "ToB3",
      "priority": 6,
      "name": "Abominação Afásica",
      "en": "Aphasian Abomination",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 15,
      "hp": 170,
      "hpFormula": "20d10 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 1,
        "DES": 20,
        "CON": 16,
        "INT": 17,
        "SAB": 20,
        "CAR": 5
      },
      "saves": {
        "DES": 9,
        "INT": 7,
        "SAB": 9
      },
      "skills": {
        "Arcanismo": 7,
        "Intuição": 9,
        "Percepção": 9
      },
      "immunities": [
        "Veneno",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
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
          "name": "Campo Afásico / Feito de Magia / Amorfo",
          "desc": "Iniciar turno em 18 m exige TR INT CD 17 ou falar sem sentido (conjurar verbal falha, gasta espaço e causa 2d8 Psíquico/círculo); some em Campo Antimagia; Dissipar Magia causa 6d6 (+2d6/círculo >3º) Psíquico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada de Energia."
        },
        {
          "name": "Rajada de Energia",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "4d8+5",
          "dmgType": "Energia",
          "desc": "Acerto: 23 (4d8 + 5) Energia."
        }
      ],
      "lore": "Arma viva de energia alaranjada cheia de bocas e olhos verdes criada em antigas guerras arcanas para aniquilar conjuradores."
    },
    {
      "id": "tob3_alazai",
      "source": "ToB3",
      "priority": 6,
      "name": "Alazai",
      "en": "Alazai",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 149,
      "hpFormula": "13d10 + 78",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 15,
        "CON": 22,
        "INT": 10,
        "SAB": 16,
        "CAR": 20
      },
      "saves": {
        "DES": 6,
        "SAB": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Ignan",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Invisibilidade Condicional / Forma de Fogo / Ruptura Férrea",
          "desc": "Invisível mesmo atacando (vapor <10 °C ou após dano Frio, olhos no escuro ou acerto de ferro frio o revelam; ferro frio também trava Chamas/Aura 1 turno); passa por 2,5 cm e causa 4 (1d8) Fogo ao toque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas Ardentes ou três Arremessar Chamas."
        },
        {
          "name": "Pancada Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Fogo",
          "desc": "Acerto: 14 (2d8 + 5) Concussão + 11 (2d10) Fogo e incendeia (5 [1d10] Fogo/turno até ação)."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "4d6+5",
          "dmgType": "Fogo",
          "desc": "Acerto: 19 (4d6 + 5) Fogo."
        },
        {
          "name": "Aura Escaldante (Recarga 6)",
          "save": "CON CD 16",
          "dmg": "5d8",
          "dmgType": "Fogo",
          "desc": "Quem toca metal manufaturado em 9 m sofre 22 (5d8) Fogo e faz TR CON CD 16 ou larga o objeto (senão Desv. ataques/testes até próx. turno)."
        }
      ],
      "lore": "Gênio de fogo solitário e naturalmente invisível (revelado apenas por frio abaixo de 10 °C, escuridão nos olhos ou ferro frio) que assola ermos escaldantes."
    },
    {
      "id": "tob3_belu",
      "source": "ToB3",
      "priority": 6,
      "name": "Belu",
      "en": "Belu",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "10",
      "ac": 16,
      "hp": 184,
      "hpFormula": "16d12 + 80",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 20,
        "INT": 12,
        "SAB": 10,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "CON": 9
      },
      "skills": {
        "Atletismo": 10,
        "Intuição": 4,
        "Natureza": 5
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cataplasma de Lótus (1/Dia)",
          "desc": "Em 1 min faz cataplasma (dura 24 h) que cura 18 (4d8) PV e remove todas as doenças e condições."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 20 (4d6 + 6) Concussão; TR FOR CD 16 ou empurrado 3 m e Caído."
        },
        {
          "name": "Pedra Estilhaçante (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "8d10",
          "dmgType": "Cortante",
          "desc": "Raio 3 m a 18 m: TR DES CD 16 ou 44 (8d10) Cortante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Emaranhar, Falar com Plantas, Moldar Rochas. 2/dia: Ampliar Plantas."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Pequeno/Médio e sua forma real Enorme."
        }
      ],
      "lore": "Gigante tatuado de presas curvas, exímio pedreiro e herborista que cultiva jardins tropicais de lótus medicinais."
    },
    {
      "id": "tob3_catonoctrix",
      "source": "ToB3",
      "priority": 6,
      "name": "Catonoctrix",
      "en": "Catonoctrix",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 168,
      "hpFormula": "16d10 + 80",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 12,
        "CON": 21,
        "INT": 18,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "DES": 5,
        "CON": 9,
        "INT": 8,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Intuição": 6,
        "Investigação": 8,
        "Percepção": 6,
        "Furtividade": 5
      },
      "immunities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Dialeto Obscuro, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Perfurar o Véu",
          "desc": "Aprende um segredo de qualquer criatura atordoada por sua Devastação Mental."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras, ou três Raios Psíquicos (pode trocar um por Conjuração)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Raio Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "18 m",
          "dmg": "4d6+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 18 (4d6 + 4) Psíquico."
        },
        {
          "name": "Devastação Mental (Recarga 5–6)",
          "save": "INT CD 16",
          "dmg": "10d8",
          "dmgType": "Psíquico",
          "desc": "Raio 6 m: TR INT CD 16 ou 45 (10d8) Psíquico e Atordoado 1 min (metade sem atordoar; aprende 1 segredo de cada alvo atordoado)."
        },
        {
          "name": "Conjuração (Psiônica)",
          "desc": "Inteligência, CD 15, sem componentes. À vontade: Detectar Pensamentos, Adivinhação. 1/dia cada: Confusão, Vidência, Sugestão."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Precognitiva",
          "desc": "+4 na CA contra um ataque de atacante visível a 9 m."
        }
      ],
      "lore": "Draco mutado em oráculo psíquico alado de crânio cristalino que manipula civilizações com profecias verdadeiras porém distorcidas."
    },
    {
      "id": "tob3_blood_flurry",
      "source": "ToB3",
      "priority": 6,
      "name": "Nevasca de Sangue",
      "en": "Blood Flurry",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Enxame de Aberrações Miúdas",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": 5,
      "speed": {
        "walk": 4.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 21,
        "CON": 18,
        "INT": 6,
        "SAB": 12,
        "CAR": 10
      },
      "resistances": [
        "Frio",
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Primordial, mas não fala",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Sangue / Aparência Falsa / Vulnerabilidade à Ferrugem / Enxame",
          "desc": "Localiza seres vivos em 9 m; parece neve se sem sangue há 24 h; afetado por efeitos contra ferro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cortes Sangrentos."
        },
        {
          "name": "Cortes Sangrentos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "0 m",
          "dmg": "6d8",
          "dmgType": "Cortante",
          "save": "CON CD 16",
          "desc": "Alvo no enxame: 27 (6d8) Cortante (ou 13 [3d8] com ≤metade dos PV); ser vivo faz TR CON CD 16 ou sangra 13 (3d8) PV/turno (Medicina CD 12 ou cura mágica estanca)."
        }
      ],
      "lore": "Enxame de flocos de neve cristalinos extraplanares que se disfarçam na nevasca e ruborizam ao sugar ferro do sangue das presas."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_despair_and_anger",
      "source": "ToB3",
      "priority": 6,
      "name": "Desespero e Fúria",
      "en": "Despair and Anger",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 19
      },
      "saves": {
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 7
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Amedrontado",
        "Caído",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aspectos Alternados",
          "desc": "Fúria dá Vantagem em Atletismo; Desespero dá Vantagem contra Enfeitiçado/Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Punhos Flamejantes (Fúria), três Gavinhas Sombrias (Desespero), ou três Raios Divinos."
        },
        {
          "name": "Punho Flamejante (Fúria)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo + 2d6 Radiante",
          "desc": "Acerto: 8 (1d8 + 4) Concussão + 7 (2d6) Fogo + 7 (2d6) Radiante."
        },
        {
          "name": "Gavinha Sombria (Desespero)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 11 (2d6 + 4) Concussão + 7 (2d6) Necrótico, Agarrado (CD 16, Contido, 3 gavinhas; 7 [2d6] Necrótico/turno curando metade)."
        },
        {
          "name": "Raio Divino",
          "atkType": "Mágico à Distância",
          "atkBonus": 8,
          "range": "36 m",
          "dmg": "4d8+4",
          "dmgType": "Necrótico",
          "desc": "Acerto: 22 (4d8 + 4) Necrótico (Desespero) ou Radiante (Fúria)."
        },
        {
          "name": "Fúria Ardente (Fúria, Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "6d6+6d6",
          "dmgType": "Fogo",
          "desc": "Raio 9 m: TR DES CD 16 ou 21 (6d6) Fogo + 21 (6d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Rejeição Desesperadora (Desespero, Recarga 4–6)",
          "save": "SAB CD 16",
          "dmg": "5d6+5d6",
          "dmgType": "Psíquico",
          "desc": "Até 3 alvos a 9 m: TR SAB CD 16 ou 17 (5d6) Frio + 17 (5d6) Psíquico e usa Reação para fugir sem oportunidades (metade sem fugir)."
        }
      ],
      "bonusActions": [
        {
          "name": "Trocar Aspecto",
          "desc": "Alterna entre Fúria e Desespero (soltando agarrados se trocar para Fúria)."
        }
      ],
      "lore": "Dois celestiais caídos fundidos por um lorde demônio sob uma única couraça prateada que alternam controle entre tristeza drenante e raiva incendiária."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_frostjack",
      "source": "ToB3",
      "priority": 6,
      "name": "João-Geada",
      "en": "Frostjack",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 16,
        "INT": 11,
        "SAB": 17,
        "CAR": 13
      },
      "saves": {
        "CON": 7,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 7,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Élfico, Gigante, Silvestre",
      "habitats": [
        "Ártico",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Presença Gélida / Caminhar no Gelo",
          "desc": "Início do turno em 4,5 m: TR CON CD 16 ou 5 (2d4) Frio (+1 exaustão/min), apaga chamas e dissipa magias ≤3º de res. a Frio; ignora terreno de gelo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lâminas de Gelo e um Toque do Inverno."
        },
        {
          "name": "Lâmina de Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Frio",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 14 (4d6) Frio."
        },
        {
          "name": "Toque do Inverno",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "save": "CON CD 15",
          "desc": "Acerto: 6 (1d4 + 4) Cortante + 7 (2d6) Frio; TR CON CD 15 ou Desv. ataques/testes FOR/DES (falhar no fim do próx. turno congela sólido até 10+ Fogo ou 12 h calor)."
        },
        {
          "name": "Barragem de Sincelos (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "5d6+5d6",
          "dmgType": "Frio",
          "desc": "Cone 9 m: TR DES CD 16 ou 17 (5d6) Perf. + 17 (5d6) Frio (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Proteção da Geada (3/Dia)",
          "desc": "Ao sofrer Fogo, ganha resistência a Fogo (inclusive ao golpe atual) até fim do próx. turno."
        }
      ],
      "lore": "Feérico malicioso de cabelos de gelo servo da Rainha das Neves que invade vilarejos com lobos invernais para roubar relíquias de família."
    },
    {
      "id": "tob3_drudge_pitcher",
      "source": "ToB3",
      "priority": 6,
      "name": "Planta-Jarro Necrótica",
      "en": "Drudge Pitcher",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d12 + 64",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 18,
        "INT": 5,
        "SAB": 10,
        "CAR": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Criadora de Mortos-Vivos",
          "desc": "Morrer num jarro cura a planta em 11 (2d10) PV e ergue o cadáver como Zumbi sob seu controle por 1d4 dias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz cinco Pancadas de Vinha (pode trocar duas por Engolir no Jarro)."
        },
        {
          "name": "Pancada de Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão."
        },
        {
          "name": "Engolir no Jarro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Necrótico",
          "save": "DES CD 16",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 7 (2d6) Necrótico; Grande/menor faz TR DES CD 16 ou cai no jarro (4 jarros; Cego, Contido, 10 [3d6] Necrótico/turno; 30+ dano interno: TR CON CD 14 ou cospe)."
        }
      ],
      "lore": "Planta carnívora colossal nascida de necromancia selvagem que derrete vítimas em seus quatro jarros e as cospe como zumbis."
    },
    {
      "id": "tob3_forgotten_regent",
      "source": "ToB3",
      "priority": 6,
      "name": "Regente Esquecido",
      "en": "Forgotten Regent",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 187,
      "hpFormula": "22d8 + 88",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 13,
        "SAB": 14,
        "CAR": 21
      },
      "saves": {
        "DES": 4,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6,
        "Intuição": 6,
        "Intimidação": 9
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Frio",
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Reinado Congelado / Movimento Incorpóreo / Desafio à Expulsão",
          "desc": "Mortos-vivos aliados em 9 m causam +4 (1d8) Frio e têm Vantagem contra expulsão; atravessa objetos (5 [1d10] Energia se terminar dentro)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Malhos Rúnicos Congelados ou duas Rajadas de Gelo."
        },
        {
          "name": "Malho Rúnico Congelado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 14 (2d8 + 5) Concussão mais 7 (2d6) Frio."
        },
        {
          "name": "Rajada de Gelo",
          "atkType": "Mágico à Distância",
          "atkBonus": 9,
          "range": "36 m",
          "dmg": "4d6+5",
          "dmgType": "Frio",
          "desc": "Acerto: 19 (4d6 + 5) Frio."
        },
        {
          "name": "Aprisionamento Glacial (Recarga 6)",
          "save": "CON CD 16",
          "desc": "Alvo a 18 m: TR CON CD 16 ou Contido (repete fim do próx. turno ou Petrificado em gelo, CA 15, 30 PV, vuln. Fogo; falha por 5+ petrifica na hora)."
        },
        {
          "name": "Cidadãos Congelados (1/Dia)",
          "desc": "Convoca 2d4 Esqueletos/Zumbis ou 2 Corruptores Glaciais aliados por 1 h."
        }
      ],
      "legendaryActions": [
        {
          "name": "Exército dos Condenados",
          "cost": 1,
          "desc": "Mortos-vivos aliados em 9 m ganham 10 PV temporários."
        },
        {
          "name": "Malho Rúnico / Teleporte (2 Ações)",
          "cost": 2,
          "desc": "Faz um Malho Rúnico Congelado ou teleporta-se até 36 m."
        }
      ],
      "lairActions": [
        {
          "name": "Vento Congelante",
          "desc": "Vivos em 18 m: TR CON CD 16 ou 7 (2d6) Frio; apaga chamas."
        },
        {
          "name": "Aperto Fantasmagórico",
          "desc": "Até 2 alvos a 18 m: TR FOR CD 16 ou puxados 6 m."
        },
        {
          "name": "Chão Gelado",
          "desc": "Raio 6 m a 18 m vira terreno difícil (TR DES CD 16 ou Caído)."
        }
      ],
      "lore": "Espírito coroado de um antigo regente amaldiçoado a liderar os mortos-vivos de seu reino congelado até que alguém o destrua para libertar seus súditos."
    },
    {
      "id": "tob3_ghost_knight_templar",
      "source": "ToB3",
      "priority": 6,
      "name": "Templário Cavaleiro Fantasma",
      "en": "Ghost Knight Templar",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 19,
        "CON": 16,
        "INT": 13,
        "SAB": 16,
        "CAR": 15
      },
      "saves": {
        "SAB": 7,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 9,
        "Lidar com Animais": 7,
        "Percepção": 7,
        "Furtividade": 8
      },
      "resistances": [
        "Frio",
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida / Movimento Incorpóreo / Desafio à Expulsão",
          "desc": "Atravessa objetos (5 [1d10] Energia se terminar dentro); ele e mortos-vivos em 9 m têm Vantagem contra expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Lâmina Sombria."
        },
        {
          "name": "Lâmina Sombria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 9 (1d8 + 5) Cortante + 10 (3d6) Necrótico (+10 [3d6] Cortante após Investida montada 6 m+)."
        },
        {
          "name": "Passo da Danação (A Pé, Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "10d6",
          "dmgType": "Frio",
          "desc": "Atravessa inimigos em 9 m sem oportunidades: TR DES CD 16 ou 35 (10d6) Frio (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Montaria Fantasmagórica",
          "desc": "Invoca/dispensa e monta cavalo esquelético incorpóreo voador (voo 18 m, 40 PV, res. Frio/Necr./não mágicos; 1 h recarga se morto)."
        }
      ],
      "lore": "Cavaleiro fantasma promovido após seu 113º abate que cavalga um corcel esquelético voador e incorpóreo."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_planes_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador Planar Kobold",
      "en": "Planes Hunter",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 181,
      "hpFormula": "33d6 + 66",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 15,
        "INT": 14,
        "SAB": 14,
        "CAR": 18
      },
      "skills": {
        "Acrobacia": 7,
        "Arcanismo": 6,
        "Atletismo": 8,
        "Intuição": 6,
        "Percepção": 6,
        "Sobrevivência": 6
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dracônico + 2 idiomas",
      "habitats": [
        "Planar (Planos Exteriores)",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Sintonia Planar / Caçador Planar",
          "desc": "Início do turno escolhe Ácido/Frio/Fogo/Elétrico/Necrótico/Radiante/Trovão (ganha resistência e +3d8 nas armas mágicas); Vantagem rastreando Celestiais/Corruptores/Elementais."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Espada Longa."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Energia",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante + 13 (3d8) do tipo da Sintonia Planar (crítico impede teleporte/viagem planar 1 min, TR CAR CD 16)."
        },
        {
          "name": "Redemoinho Distorcido (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "4d8+4d8",
          "dmgType": "Cortante",
          "desc": "Raio 3 m: TR DES CD 16 ou 18 (4d8) Cortante + 18 (4d8) do tipo da Sintonia Planar (metade em sucesso)."
        },
        {
          "name": "Viajante Planar (1/Dia)",
          "desc": "Viagem Planar apenas em si mesmo."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Planar",
          "desc": "Teleporta-se até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+4 na CA contra um ataque corpo a corpo visível."
        }
      ],
      "lore": "Aventureiro kobold saltador de planos equipado com lâmina que bloqueia teleporte e alterna energia elemental a cada turno."
    },
    {
      "id": "tob3_leviathan_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador de Leviatãs Kobold",
      "en": "Leviathan Hunter",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Caótico e Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 190,
      "hpFormula": "20d8 + 100",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 15,
        "CON": 21,
        "INT": 10,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 9,
        "Percepção": 6,
        "Sobrevivência": 6
      },
      "resistances": [
        "Concussão",
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Lutador Especialista / Defesa Robusta / Prender Respiração",
          "desc": "Agarra até Enormes andando normal (Médios/menores têm Desv. para escapar); soma CON na CA; prende fôlego 30 min; Vant. rastrear nadadores Grandes+."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas, ou um Arpão e duas Pancadas."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 9 (2d8) Frio ou Veneno (escolha; mágico) e Agarrado (CD 17; máx. 1)."
        },
        {
          "name": "Arpão",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 9,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante + 9 (2d8) Frio/Veneno e finca (7 [2d6] Perf./turno, preso a 18 m; FOR CD 17 ou cortar corda CA 10/25 PV solta)."
        },
        {
          "name": "Esmagar",
          "save": "FOR CD 17",
          "dmg": "8d6+5",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado: TR FOR CD 17 ou 33 (8d6 + 5) Concussão (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Recolher Arpão",
          "save": "FOR CD 17",
          "desc": "Puxa alvo arpoado 6 m (TR FOR CD 17)."
        }
      ],
      "reactions": [
        {
          "name": "Redirecionar Agarrado",
          "desc": "Usa o alvo agarrado como escudo assumindo um ataque direcionado ao caçador."
        }
      ],
      "lore": "Kobold musculoso e encorpado capitão de navios caçadores que agarra feras marinhas até Enormes na força bruta."
    },
    {
      "id": "tob3_empyrean_kobold",
      "source": "ToB3",
      "priority": 6,
      "name": "Kobold Empíreo",
      "en": "Empyrean Kobold",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 18,
      "hp": 150,
      "hpFormula": "20d6 + 80",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 18,
        "INT": 17,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "CON": 8,
        "SAB": 9,
        "CAR": 8
      },
      "skills": {
        "Intuição": 9,
        "Percepção": 9
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Montanha",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura de Virtude Dracônica",
          "desc": "Kobolds escolhidos em 9 m têm Vantagem em ataques e testes de habilidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Garras (pode trocar uma por Comando Divino)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Ácido",
          "desc": "Acerto: 7 (1d6 + 4) Cortante + 13 (3d8) Ácido, Frio, Fogo, Elétrico ou Veneno (escolha; mágico)."
        },
        {
          "name": "Invocar Deuses Dragões (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "14d6",
          "dmgType": "Fogo",
          "desc": "Cone 18 m: TR DES CD 16 ou 49 (14d6) Ácido/Frio/Fogo/Elétrico/Veneno (metade em sucesso)."
        },
        {
          "name": "Comando Divino / Invisibilidade",
          "desc": "Ordena kobold na Aura a atacar como Reação; ou fica Invisível (concentração)."
        }
      ],
      "reactions": [
        {
          "name": "Ascensão Dracônica (2/Hora)",
          "desc": "Quando um kobold visível cai a 0 PV, reencarna-o imediatamente como um Dragão Filhote condizente com suas virtudes."
        }
      ],
      "lore": "Anjo kobold iridescente de asas prismáticas que observa kobolds heroicos e os reencarna como dragões filhotes quando caem em combate."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_suncatcher_scarab",
      "source": "ToB3",
      "priority": 6,
      "name": "Escaravelho Caça-Sol",
      "en": "Suncatcher Scarab",
      "size": "Imenso",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 19,
      "hp": 145,
      "hpFormula": "10d20 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 12,
        "fly": 4.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 1,
        "SAB": 12,
        "CAR": 16
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Radiante",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Contido"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Zumbido Discordante / Monstro de Cerco / Imparável",
          "desc": "Em 4,5 m ninguém se ouve nem conjura magias verbais; dobro de dano a estruturas; ignora terreno difícil/lentidão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 16",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante + 7 (2d6) Veneno; TR CON CD 16 ou Envenenado 1 turno."
        },
        {
          "name": "Irrupção Escavadora",
          "save": "DES CD 16",
          "dmg": "6d8",
          "dmgType": "Concussão",
          "desc": "Após escavar ≥6 m emerge sob alvos (raio 3 m vira terreno difícil): TR DES CD 16 ou 27 (6d8) Concussão e Caído (metade e empurrado 3 m em sucesso)."
        },
        {
          "name": "Bater de Asas (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "10d6",
          "dmgType": "Radiante",
          "desc": "Cone 18 m: Élitros Fechados (TR CON CD 16 ou 35 [10d6] Trovão, empurrado 4,5 m e Caído) OU Abertos (35 [10d6] Radiante e Cego 1 turno; metade sem condição)."
        }
      ],
      "lore": "Escaravelho dourado colossal de asas em vitral que dorme por décadas no subsolo até emergir num frenesi destrutivo ensurdecedor."
    },
    {
      "id": "tob3_shoal_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Cardume",
      "en": "Shoal Ooze",
      "size": "Imenso",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 9,
      "hp": 232,
      "hpFormula": "16d20 + 64",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 19,
        "INT": 1,
        "SAB": 10,
        "CAR": 5
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Respiração Aquática",
          "desc": "Antes de atacar parece um grande cardume de peixes; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Espiral Hipnótica, faz três Pseudópodes e usa Engolfar."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão e Agarrado (CD 16)."
        },
        {
          "name": "Engolfar",
          "save": "CON CD 16",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "desc": "Engolfa Enorme/menor agarrado (até 2 Enormes ou 8 Grandes/menores; Contido, sem ar, TR CON CD 16 ou 21 [6d6] Ácido/turno; ação FOR CD 16 retira)."
        },
        {
          "name": "Espiral Hipnótica",
          "save": "SAB CD 16",
          "desc": "Raio 6 m que veja os peixes: TR SAB CD 16 ou Incapacitado (desl. 0) por 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Limo marinho quase invisível em simbiose com centenas de peixes prateados resistentes a ácido que hipnotizam presas em espirais."
    },
    {
      "id": "tob3_oaken_sentinel",
      "source": "ToB3",
      "priority": 6,
      "name": "Sentinela de Carvalho",
      "en": "Oaken Sentinel",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 16,
      "hp": 189,
      "hpFormula": "18d12 + 72",
      "initBonus": -2,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 22,
        "DES": 6,
        "CON": 19,
        "INT": 5,
        "SAB": 8,
        "CAR": 3
      },
      "vulnerabilities": [
        "Elétrico"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 9",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece um carvalho comum."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Galhos Agarradores ou Rochas (pode trocar um por Arremessar)."
        },
        {
          "name": "Galho Agarrador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "15 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 19 (3d8 + 6) Concussão, Agarrado (CD 16), Contido e 4 (1d8) Concussão/turno (até 6 galhos, cada um CA 16, 25 PV, vuln. Elétrico)."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 10,
          "range": "18/72 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (3d10 + 6) Concussão."
        },
        {
          "name": "Arremessar",
          "save": "DES CD 16",
          "desc": "Lança Médio/menor agarrado até 18 m em direção aleatória (Caído, 1d6/3 m em impacto; outro alvo atingido faz TR DES CD 16)."
        }
      ],
      "lore": "Carvalho colossal imbuído de sabedoria druídica que agarra invasores a 15 m e arremessa rochas contra quem foge."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_wandering_haze",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruma Errante",
      "en": "Wandering Haze",
      "size": "Imenso",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 16,
      "hp": 170,
      "hpFormula": "11d20 + 55",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 16,
        "CON": 20,
        "INT": 3,
        "SAB": 13,
        "CAR": 3
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Névoa Ácida / Forma de Nuvem / Aparência Falsa",
          "desc": "Iniciar dentro causa 7 (2d6) Ácido; espaço fortemente obscurecido, passa por 2,5 cm; imóvel parece nuvem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d4+6",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 11 (2d4 + 6) Concussão mais 7 (2d6) Ácido."
        },
        {
          "name": "Manto do Caos",
          "save": "SAB CD 17",
          "dmg": "6d8",
          "dmgType": "Psíquico",
          "desc": "Dentro da bruma: TR SAB CD 17 ou 27 (6d8) Psíquico e desorientado 1 turno (move aleatoriamente; metade sem desorientar)."
        },
        {
          "name": "Aguaceiro Ácido (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "10d6",
          "dmgType": "Ácido",
          "desc": "Raio 3 m: TR DES CD 17 ou 35 (10d6) Ácido e desl. metade 1 min (TR CON CD 17/turno encerra; metade sem lentidão)."
        }
      ],
      "lore": "Nuvem de montanha aberrante que na verdade é um limo gigantesco capaz de enlouquecer e derreter alpinistas com chuva ácida."
    },
    {
      "id": "tob3_void_knight",
      "source": "ToB3",
      "priority": 6,
      "name": "Cavaleiro do Vazio",
      "en": "Void Knight",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 18,
      "hp": 153,
      "hpFormula": "18d8 + 72",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 22,
        "DES": 7,
        "CON": 18,
        "INT": 12,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "FOR": 10,
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Energia",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Dialeto do Vazio, Telepatia 36 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Chamado do Vazio / Imóvel / Fim Implosivo",
          "desc": "Sair de 1,5 m exige TR FOR CD 13 (exceto magia); imune a movimento não mágico (Desv. Acrobacia/Furtividade); ao morrer explode em 1,5 m (TR DES CD 16 ou 18 [4d8] Energia)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Manoplas do Vazio ou três Raios do Vazio."
        },
        {
          "name": "Manopla do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Energia",
          "save": "FOR CD 16",
          "desc": "Acerto: 13 (2d6 + 6) Cortante + 18 (4d8) Energia; Médio/menor faz TR FOR CD 16 ou Caído."
        },
        {
          "name": "Raio do Vazio",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "4d8+3",
          "dmgType": "Energia",
          "desc": "Acerto: 21 (4d8 + 3) Energia."
        },
        {
          "name": "Atração do Vazio (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "8d8",
          "dmgType": "Energia",
          "desc": "Até 3 alvos a 18 m fazem TR FOR CD 16 ou puxados 9 m; depois todos a 1,5 m sofrem 36 (8d8) Energia."
        }
      ],
      "lore": "Armadura pesada preenchida por pura essência cósmica do Vazio que impede inimigos de fugirem e implode em energia ao morrer."
    },
    {
      "id": "tob3_field_commander",
      "source": "ToB3",
      "priority": 6,
      "name": "Comandante de Campo",
      "en": "Field Commander",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento",
      "cr": "10",
      "ac": 19,
      "hp": 170,
      "hpFormula": "20d8 + 80",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 12,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "CON": 5,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8,
        "Investigação": 5,
        "Percepção": 5,
        "Persuasão": 8
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum e mais um idioma",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura de Coragem e Proteção",
          "desc": "Aliados em 3 m são imunes a Amedrontado e têm Vantagem em todas as salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Grito de Batalha (se disponível) e faz três Espadas Longas (2 acertos no mesmo alvo: TR CON CD 16 ou Atordoado 1 turno), ou duas Espadas Longas e Conjuração."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "3d8 Radiante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante mais 13 (3d8) Radiante ou Necrótico (mágica)."
        },
        {
          "name": "Grito de Batalha (Recarga 5–6)",
          "save": "SAB CD 16",
          "desc": "Inimigos em 9 m fazem TR SAB CD 16 ou Amedrontados 1 min; aliados em 9 m têm Vantagem no próx. ataque."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16. À vontade: Comando, Proteção contra o Bem e Mal. 3/dia cada: Curar Ferimentos (3º), Convocar Montaria (ação). 1/dia: Revivificar."
        }
      ],
      "reactions": [
        {
          "name": "Encorajar Soldado",
          "desc": "Quando aliado visível sofre ataque com arma, concede-lhe 5 (1d10) PV temporários."
        }
      ],
      "lore": "Paladino comandante de linha de frente cuja aura de bravura concede Vantagem em todas as salvaguardas aos soldados próximos."
    },
    {
      "id": "tob3_underworld_sentinel",
      "source": "ToB3",
      "priority": 6,
      "name": "Sentinela do Submundo",
      "en": "Underworld Sentinel",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 23,
        "DES": 15,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "CON": 8,
        "SAB": 7
      },
      "skills": {
        "Atletismo": 10,
        "Percepção": 7,
        "Religião": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Darakhul, Gigante, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Guardião da Passagem / Imunidade à Expulsão",
          "desc": "Faz ataque de oportunidade quando inimigo se move dentro ou sai do alcance (4,5 m) e ganha +1 reação extra para oportunidades; imune a expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Foices ou dois Dobres da Morte."
        },
        {
          "name": "Foice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "4,5 m",
          "dmg": "2d10+6",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 17 (2d10 + 6) Cortante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Dobre da Morte",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "3d8+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 16 (3d8 + 3) Necrótico (ou 22 [3d12 + 3] se alvo ferido)."
        },
        {
          "name": "Ceifa Macabra (Recarga 5–6)",
          "desc": "Faz 1 ataque de Foice contra cada criatura em 4,5 m (quem sofrer Necrótico não recupera PV até fim do próx. turno)."
        }
      ],
      "lore": "Gigante da pedra rúnico transformado em guarda imortal de necrópoles e portões do submundo armado com foice colossal."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_elf_alchemist_archer",
      "source": "CC",
      "priority": 7,
      "name": "Arqueiro Alquimista Elfo",
      "en": "Alchemist Archer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 17,
      "hp": 135,
      "hpFormula": "18d8 + 54",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 20,
        "CON": 16,
        "INT": 18,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 4,
        "INT": 8
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 9,
        "Sobrevivência": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Élfico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Mira do Caçador",
          "desc": "+28 (8d6) de dano em um acerto de Arco Longo por turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Arcos Longos ou duas Cimitarras."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d6 + 5) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "45/180 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante (+28 [8d6] 1×/turno por Mira do Caçador)."
        }
      ],
      "bonusActions": [
        {
          "name": "Flechas Alquímicas",
          "desc": "Acopla tubo ao próx. disparo: Concussiva (+18 [4d8] Trovão e TR FOR CD 16 ou Caído), Enredante (+18 [4d8] Ácido e Contido até FOR CD 16 ou 5 PV) ou Explosiva (+18 [4d8] Fogo e incendeia +7 [2d6]/turno)."
        }
      ],
      "lore": "Atirador de elite élfico que acopla ampolas alquímicas concussivas, pegajosas ou explosivas em suas flechas."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_grave_behemoth",
      "source": "CC",
      "priority": 7,
      "name": "Beemote da Tumba",
      "en": "Grave Behemoth",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 9,
      "hp": 210,
      "hpFormula": "20d12 + 80",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 8,
        "CON": 19,
        "INT": 13,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "CON": 8,
        "SAB": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Subterrâneo",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Saco de Carne / Ferida Aberta / Guardião de Zumbis / Desafio à Expulsão",
          "desc": "Cada turno com ≥30 dano: 1d8 (1 perde braço, 2 perde perna) e derrama 2 (1d4) Zumbis imunes a Necrótico sob seu controle; Vant. expulsar em 9 m."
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
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Acerto: 19 (3d8 + 6) Concussão."
        },
        {
          "name": "Devorar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "3d12+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Necrótico",
          "desc": "Acerto: 25 (3d12 + 6) Perfurante mais 14 (4d6) Necrótico."
        },
        {
          "name": "Vomitar Carne (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "11d6",
          "dmgType": "Necrótico",
          "desc": "Cone 9 m despeja 5 (2d4) Zumbis: TR DES CD 16 ou 38 (11d6) Necrótico e coberto de gosma 1 min (zumbis têm Vantagem; ação limpa; metade sem gosma)."
        }
      ],
      "lore": "Pele costurada de gigante da colina recheada de dezenas de cadáveres conectados em mente-colmeia que vaza zumbis a cada ferimento grave."
    },
    {
      "id": "cc_cave_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante das Cavernas",
      "en": "Cave Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 200,
      "hpFormula": "16d12 + 96",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 22,
        "INT": 8,
        "SAB": 13,
        "CAR": 6
      },
      "saves": {
        "DES": 4,
        "CON": 10,
        "SAB": 5
      },
      "skills": {
        "Atletismo": 12,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Gigante",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Petrificação Solar",
          "desc": "Iniciar turno sob sol causa 20 Radiante, metade desl. e Desv. em ataques/testes; 0 PV no sol o Petrifica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Machadinhas e uma Presas."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 12,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "3d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (3d6 + 8) Cortante."
        },
        {
          "name": "Presas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "3 m",
          "dmg": "4d6+8",
          "dmgType": "Cortante",
          "save": "FOR CD 20",
          "desc": "Acerto: 22 (4d6 + 8) Cortante; Grande/menor faz TR FOR CD 20 ou Caído."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "18/72 m",
          "dmg": "4d10+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 30 (4d10 + 8) Concussão."
        }
      ],
      "lore": "Gigante subterrâneo primitivo de presas enormes que devora conjuradores em rituais xamânicos e petrifica se morrer sob a luz do sol."
    },
    {
      "id": "cc_altar_flame_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem Chama-de-Altar",
      "en": "Altar Flame Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "10",
      "ac": 16,
      "hp": 161,
      "hpFormula": "17d10 + 68",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
        "Fogo",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Montanha"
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
          "name": "Aversão à Água / Explosão Mortal / Absorção de Fogo / Aparência Falsa",
          "desc": "Frio/11 L água dão Desv. 1 turno; a 0 PV explode 4,5 m (TR DES CD 16 ou 28 [8d6] Fogo); Fogo cura PV iguais; imóvel parece altar."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Fogo",
          "desc": "Acerto: 13 (2d8 + 4) Concussão mais 11 (2d10) Fogo."
        },
        {
          "name": "Sopro Flamejante (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "8d8",
          "dmgType": "Fogo",
          "desc": "Cone 9 m: TR DES CD 16 ou 36 (8d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Altar de tijolos e fogo eterno que se ergue como guardião demoníaco contra profanadores de templos do fogo."
    },
    {
      "id": "cc_doom_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem da Ruína",
      "en": "Doom Golem",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 17,
      "hp": 161,
      "hpFormula": "19d10 + 57",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 24,
        "DES": 13,
        "CON": 16,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "immunities": [
        "Frio",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Ártico",
        "Montanha"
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
          "name": "Aura de Medo / Esqueleto Luminoso",
          "desc": "Não-Maus iniciando turno em 6 m fazem TR SAB CD 15 ou Amedrontados 1 turno (imune 24h após passar); meia-luz 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra da Ruína."
        },
        {
          "name": "Garra da Ruína",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "3 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 14 (2d6 + 7) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d10+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 23 (3d10 + 7) Cortante."
        },
        {
          "name": "Vento de Bóreas (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "11d6",
          "dmgType": "Frio",
          "desc": "Raio 4,5 m ou cone 9 m: TR CON CD 16 ou 38 (11d6) Frio (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Ruína Sobre Ti",
          "desc": "Ao ser atingido à distância por alvo em 18 m, dispara reflexo sombrio com mesma rolagem e efeitos causando dano Necrótico."
        }
      ],
      "lore": "Constructo de ossos, chifres, aço e corda de forca animado por um espírito invernal de destruição que reflete ataques à distância como raios necróticos."
    },
    {
      "id": "cc_incinis",
      "source": "CC",
      "priority": 7,
      "name": "Incinis",
      "en": "Incinis",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 180,
      "hpFormula": "19d10 + 76",
      "initBonus": 5,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 18,
        "INT": 10,
        "SAB": 16,
        "CAR": 10
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Ignan",
      "habitats": [
        "Montanha",
        "Subterrâneo",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Magma",
          "desc": "Passa por 2,5 cm; tocar/golpear a 1,5 m causa 5 (1d10) Fogo e exige TR FOR CD 16 ou arma fica presa (se não soltar, Agarrado sofrendo 5 [1d10] Fogo/turno até soltar ou ação FOR CD 16)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho de Magma."
        },
        {
          "name": "Punho de Magma",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 14 (2d8 + 5) Concussão mais 9 (2d8) Fogo."
        },
        {
          "name": "Onda de Magma (Recarga 5–6)",
          "save": "DES CD 17",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Move até 12 m em linha reta: TR DES CD 17 ou 21 (6d6) Fogo, empurrado à frente e Caído (metade sem empurrar)."
        }
      ],
      "lore": "Espírito vulcânico curioso de crosta negra rachada em lava que prende armas inimigas em seu corpo incandescente."
    },
    {
      "id": "cc_lamassu",
      "source": "CC",
      "priority": 7,
      "name": "Lamassu",
      "en": "Lamassu",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "10",
      "ac": 17,
      "hp": 157,
      "hpFormula": "15d10 + 75",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 20,
        "INT": 17,
        "SAB": 18,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "CON": 9,
        "SAB": 8,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7,
        "Intuição": 8,
        "Percepção": 8
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 18",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Urbano",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Bote",
          "desc": "Mover 6 m+ antes de Garra derruba (TR FOR CD 16) e libera Garra bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante + 9 (2d8) Radiante (Bote 6 m+: TR FOR CD 16 ou Caído, Garra bônus)."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Cura 22 (5d8) PV e remove maldições, doenças, Envenenado, Cego e Surdo."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 16, sem materiais. À vontade: Detectar o Bem e Mal, Mãos Mágicas, Círculo Mágico, Chama Sagrada, Servo Invisível. 3/dia cada: Bênção, Acalmar Emoções, Comando, Porta Dimensional, Invisibilidade, Onda Trovejante. 1/dia cada: Banimento, Coluna de Chamas, Glifo de Vigilância."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Garra",
          "cost": 1,
          "desc": "Faz teste de Percepção ou 1 ataque de Garra."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 3 m: TR DES CD 16 ou 11 (2d6 + 4) Concussão e Caído, depois voa 18 m."
        }
      ],
      "lore": "Protetor alado benevolente com cabeça humana barbada, corpo de leão e asas douradas que guarda ruínas sagradas e portões de cidades."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_foxfire_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo Fogo-Fátuo",
      "en": "Foxfire Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "10",
      "ac": 9,
      "hp": 136,
      "hpFormula": "13d10 + 65",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6,
        "fly": 3
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 20,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Ácido",
        "Fogo",
        "Elétrico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Emboscador / Tempestade Elétrica",
          "desc": "Vant. em surpresos; tocar/golpear com metal causa 9 (2d8) Elétrico e força todos com metal em 6 m a TR DES CD 16 ou 9 (2d8) Elétrico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Elétrico",
          "desc": "Acerto: 20 (3d10 + 4) Concussão mais 4 (1d8) Elétrico."
        }
      ],
      "lore": "Nuvem luminescente com cheiro de ozônio confundida com vaga-lumes que descarrega tempestades elétricas em quem usa metal."
    },
    {
      "id": "cc_nightgaunt",
      "source": "CC",
      "priority": 7,
      "name": "Vulto Noturno",
      "en": "Nightgaunt",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 17,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 18,
        "INT": 4,
        "SAB": 16,
        "CAR": 16
      },
      "saves": {
        "FOR": 8,
        "CON": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 7,
        "Percepção": 7,
        "Furtividade": 11
      },
      "resistances": [
        "Concussão",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 17",
      "languages": "Entende Comum, Abissal e Dialeto do Vazio, mas não fala",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Completamente Silencioso",
          "desc": "Não emite nenhum som e tem Vantagem em Furtividade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Funesta e faz duas Garras Agarradoras e uma Cauda Farpada (+1 Cauda extra se estiver agarrando)."
        },
        {
          "name": "Garras Agarradoras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante, Agarrado (CD 16) e Contido (2 garras, máx. 1 Médio/menor cada)."
        },
        {
          "name": "Cauda Farpada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Presença Funesta",
          "save": "SAB CD 16",
          "desc": "Raio 9 m: TR SAB CD 16 ou Desvantagem em todos os ataques e TR por 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Horror alado negro sem rosto com pele de baleia e voo absolutamente mudo usado como montaria de guerra por carniçais das sombras."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_vampire_patrician",
      "source": "CC",
      "priority": 7,
      "name": "Vampiro Patrício",
      "en": "Vampire Patrician",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "10",
      "ac": 16,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 18,
        "INT": 16,
        "SAB": 13,
        "CAR": 20
      },
      "saves": {
        "DES": 8,
        "SAB": 5,
        "CAR": 9
      },
      "skills": {
        "Enganação": 9,
        "Intimidação": 9,
        "Percepção": 5,
        "Persuasão": 9
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Fuga Nebulosa / Resiliência Nobre (1/Desc. Longo) / Regeneração / Fraquezas Vampíricas",
          "desc": "A 0 PV vira névoa (voo 6 m, volta em 2 h); ignora sol por 1 min; cura 15 PV/turno (Radiante/água benta desativa); Proibição, água corrente 20 Ácido, estaca e sol 20 Radiante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Arrepiante e faz dois ataques (máx. uma Mordida)."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Alvo voluntário/agarrado/Incapacitado/Contido: 7 (1d6 + 4) Perf. + 7 (2d6) Necrótico (reduz PV máx. e cura igualmente; enterrado ergue Cria Vampírica)."
        },
        {
          "name": "Olhar Arrepiante",
          "save": "CAR CD 17",
          "desc": "Humanoide a 9 m: TR CAR CD 17 ou Paralisado de medo até fim do próx. turno."
        },
        {
          "name": "Soltem os Cães! (1/Dia)",
          "desc": "Chama 4d6 Mastins (ou Falcões de Sangue ao ar livre) que chegam em 1d4 rodadas por 1 h."
        }
      ],
      "lore": "Nobre vampírico cruel de baronato que governa vilas pelo terror, capaz de suportar luz solar por 1 minuto e convocar matilhas de caça."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_10_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
