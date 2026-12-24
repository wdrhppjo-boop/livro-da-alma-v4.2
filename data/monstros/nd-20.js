/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 20
   Arquivo: data/monstros/nd-20.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_20_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_ancient_brass_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Latão Ancião",
      "en": "Ancient Brass Dragon",
      "size": "Colossal",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "20",
      "crLair": "21",
      "ac": 20,
      "hp": 332,
      "hpFormula": "19d20 + 133",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 27,
        "DES": 10,
        "CON": 25,
        "INT": 16,
        "SAB": 15,
        "CAR": 22
      },
      "saves": {
        "DES": 6,
        "SAB": 8
      },
      "skills": {
        "História": 9,
        "Percepção": 14,
        "Persuasão": 12,
        "Furtividade": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 24",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Sopro do Sono ou por Conjuração para lançar Raio Ardente (3º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d10+8",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 19 (2d10 + 8) Cortante mais 7 (2d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "13d8",
          "dmgType": "Fogo",
          "desc": "TR DES CD 21, linha de 27 m por 1,5 m. Falha: 58 (13d8) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro do Sono",
          "save": "CON CD 21",
          "desc": "TR CON CD 21, cone de 27 m. Falha: Incapacitado até o fim do próximo turno, quando repete o TR. 2ª Falha: Inconsciente por 10 minutos (termina com dano ou ação para acordar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 20), sem componentes materiais. À vontade: Detectar Magia, Ilusão Menor, Raio Ardente (3º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração), Falar com Animais. 1/dia cada: Controlar o Clima, Detectar Pensamentos."
        }
      ],
      "legendaryUses": 3,
      "legendaryUsesLair": 4,
      "legendaryActions": [
        {
          "name": "Luz Ardente",
          "desc": "Usa Conjuração para lançar Raio Ardente (3º círculo)."
        },
        {
          "name": "Bote",
          "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
        },
        {
          "name": "Areias Escaldantes",
          "save": "DES CD 20",
          "dmg": "8d8",
          "dmgType": "Fogo",
          "desc": "TR DES CD 20, criatura visível a até 36 m. Falha: 36 (8d8) Fogo e deslocamento reduzido à metade até o fim do próximo turno dela (1/rodada)."
        }
      ],
      "lair": "Miragens (no covil, lança Imagem Maior a até 1,5 km sem precisar ver o local); Água Refrescante (água a 1,5 km dá 2d4 PV temporários e alerta o dragão).",
      "lore": "Anciãos de redes de informação entre mundos que protegem povos contra a tirania e o esquecimento histórico."
    },
    {
      "id": "mm24_animal_lord",
      "source": "MM2024",
      "priority": 1,
      "name": "Lorde Animal",
      "en": "Animal Lord",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "20",
      "ac": 19,
      "hp": 323,
      "hpFormula": "34d8 + 170",
      "initBonus": 19,
      "speed": {
        "walk": 18,
        "fly": 18,
        "hover": true,
        "swim": 18
      },
      "attrs": {
        "FOR": 24,
        "DES": 25,
        "CON": 20,
        "INT": 19,
        "SAB": 23,
        "CAR": 22
      },
      "saves": {
        "CON": 11,
        "SAB": 12
      },
      "skills": {
        "Acrobacia": 13,
        "Atletismo": 13,
        "Percepção": 18,
        "Furtividade": 13
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Necrótico",
        "Psíquico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Atordoado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 28",
      "languages": "Todos",
      "habitats": [
        "Planos (Terras das Feras)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Soberania Animal",
          "desc": "Um lorde animal representa um Coletor (Forager), Caçador (Hunter) ou Sábio (Sage), à escolha do Mestre, determinando certos efeitos."
        },
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se o lorde animal falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Presença Régia",
          "desc": "TR SAB CD 20, qualquer inimigo que iniciar seu turno em uma emanação de 9 m. Falha: Cativado (Coletor: Enfeitiçado e Incapacitado até o fim do próximo turno), Aterrorizado (Caçador: Amedrontado até o fim do próximo turno) ou Perturbado (Sábio: 10 (3d6) Psíquico e subtrai 1d4 dos TR até o fim do próximo turno)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "O lorde animal tem Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O lorde animal faz dois ataques (Dilacerar ou Raio Radiante em qualquer combinação) e usa Espírito Animal."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Energia",
          "desc": "Ataque Corpo a Corpo: +13, alcance 1,5 m. Acerto: 14 (2d6 + 7) Cortante mais 7 (2d6) Energia."
        },
        {
          "name": "Raio Radiante",
          "atkType": "À Distância",
          "atkBonus": 12,
          "range": "36 m",
          "dmg": "4d6+6",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +12, alcance 36 m. Acerto: 20 (4d6 + 6) Radiante."
        },
        {
          "name": "Espírito Animal",
          "save": "DES CD 20",
          "dmg": "4d10+6",
          "dmgType": "Radiante",
          "desc": "TR DES CD 20, uma criatura visível a até 36 m. Falha: 28 (4d10 + 6) Radiante (metade em sucesso). Em falha ou sucesso: Fortalecer (Coletor: ganha 20 PV temporários), Marcado como Presa (Caçador: Vantagem nos ataques contra o alvo até o início do próximo turno do lorde) ou Enxame Incômodo (Sábio: o alvo tem Desvantagem em jogadas de ataque e testes de atributo até o fim do próximo turno dele)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 20), sem componentes materiais. À vontade: Amizade Animal, Mensageiro Animal, Falar com Animais. 2/dia cada: Despertar, Restauração Maior. 1/dia cada (apenas Sábio): Formas Animais, Explosão Solar."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em uma versão Enorme ou menor do animal que representa, em um Humanoide Médio ou Pequeno, ou retorna à forma verdadeira. Estatísticas permanecem iguais (exceto tamanho); equipamentos não se transformam."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Golpe Feral",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade e realiza um ataque de Dilacerar."
        },
        {
          "name": "Golpe Radiante",
          "desc": "Realiza um ataque de Raio Radiante."
        }
      ],
      "lore": "Espíritos imortais de animais lendários que protegem todas as feras de sua espécie a partir das Terras das Feras."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_pit_fiend",
      "source": "MM 2024",
      "priority": 1,
      "name": "Senhor das Profundezas",
      "en": "Pit Fiend",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "20",
      "ac": 21,
      "hp": 337,
      "hpFormula": "27d10 + 189",
      "initBonus": 14,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 26,
        "DES": 14,
        "CON": 24,
        "INT": 22,
        "SAB": 18,
        "CAR": 24
      },
      "saves": {
        "DES": 8,
        "SAB": 10
      },
      "skills": {
        "Percepção": 10,
        "Persuasão": 19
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 20",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Diabólica",
          "desc": "Se morrer fora dos Nove Infernos, desaparece em fumaça sulfurosa e ganha novo corpo instantaneamente nos Nove Infernos com todos os PV."
        },
        {
          "name": "Aura de Medo",
          "desc": "Enquanto não Incapacitado, cada inimigo que iniciar o turno em uma emanação de 6 m faz TR SAB CD 21 ou fica Amedrontado até o início do próximo turno dele (sucesso garante imunidade por 24 horas)."
        },
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, dois de Garra Diabólica e um de Maça Ígnea."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d6+8",
          "dmgType": "Perfurante",
          "save": "CON CD 21",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 18 (3d6 + 8) Perfurante e TR CON CD 21. Falha: Envenenado (não recupera PV e sofre 21 [6d6] Veneno no início de cada turno; repete TR ao fim de cada turno; encerra em 1 min)."
        },
        {
          "name": "Garra Diabólica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d8+8",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 26 (4d8 + 8) Necrótico."
        },
        {
          "name": "Maça Ígnea",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "4d6+8",
          "dmgType": "Energia",
          "extraDmg": "6d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 22 (4d6 + 8) Energia mais 21 (6d6) Fogo."
        },
        {
          "name": "Conjuração de Fogo Infernal (Recarga 4–6)",
          "desc": "Lança Bola de Fogo (5º círculo) duas vezes sem componentes materiais usando Carisma (CD 21). Pode substituir uma Bola de Fogo por Imobilizar Monstro (7º círculo) ou Muralha de Fogo."
        }
      ],
      "lore": "A nobreza militar dos Nove Infernos, generais diabólicos que comandam legiões inteiras e orquestram conspirações planares."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_ancient_white_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Branco Ancião",
      "en": "Ancient White Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "20",
      "ac": 20,
      "hp": 333,
      "hpFormula": "18d20 + 144",
      "initBonus": 12,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 26,
        "DES": 10,
        "CON": 26,
        "INT": 10,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "SAB": 7
      },
      "skills": {
        "Percepção": 13,
        "Furtividade": 6
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 23",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Caminhar no Gelo",
          "desc": "Move-se e escala superfícies geladas sem testes; terreno difícil de gelo ou neve não custa movimento extra."
        },
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque Corpo a Corpo: +14, alcance 4,5 m. Acerto: 17 (2d8 + 8) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 22",
          "dmg": "14d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 22, cone de 27 m. Falha: 63 (14d8) Frio (metade em sucesso)."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Explosão Congelante",
            "save": "CON CD 20",
            "dmg": "4d6",
            "dmgType": "Frio",
            "desc": "TR CON CD 20, esfera de 9 m de raio a até 36 m. Falha: 14 (4d6) Frio e deslocamento cai a 0 até o fim do próximo turno dele (1/rodada)."
          },
          {
            "name": "Presença Aterradora",
            "desc": "Lança Medo sem componentes materiais usando Carisma (CD 18) (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Cavernas de gelo e pedra no extremo ártico (ND 21 / 33.000 XP no covil).",
        "regionEffects": [
          "Frio Glacial: frio extremo e água congelante em até 1,5 km.",
          "Penumbra Glacial: neblina gelada deixa 1,5 km levemente obscurecido; terminar Descanso Longo exige TR CON CD 15 ou perde 3 m de deslocamento por 1 hora."
        ]
      },
      "lore": "Tempestades vivas dos mares e picos congelados que desafiam outros dragões e congelam navios inteiros."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_drow_matron_mother",
      "source": "MPMM",
      "priority": 2,
      "name": "Drow Matriarca",
      "en": "Drow Matron Mother",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Clérigo, Elfo",
      "alignment": "Neutro e Mau",
      "cr": "20",
      "ac": 17,
      "hp": 247,
      "hpFormula": "33d8 + 99",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 16,
        "INT": 17,
        "SAB": 21,
        "CAR": 22
      },
      "saves": {
        "CON": 9,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 10,
        "Intuição": 11,
        "Percepção": 11,
        "Religião": 9
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 21",
      "languages": "Élfico, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Equipamento Especial",
          "desc": "Empunha um Cetro Tentacular."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado Demoníaco, ou um de Cajado Demoníaco e três de Cetro Tentacular."
        },
        {
          "name": "Cajado Demoníaco",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Psíquico",
          "save": "SAB CD 19",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Concussão + 14 (4d6) Psíquico; TR SAB CD 19 ou Amedrontado por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Cetro Tentacular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 3 (1d6) Concussão; atingido 3x no turno faz TR CON CD 15 ou sofre lentidão (metade do deslocamento, Desv. TR DES, sem Reações, só ação ou ação bônus) por 1 min."
        },
        {
          "name": "Chama Divina (2/Dia)",
          "save": "DES CD 20",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "extraDmg": "4d6 Radiante",
          "desc": "Coluna de 3 m de raio × 12 m de altura a até 36 m: TR DES CD 20 ou 14 (4d6) Fogo + 14 (4d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 20, sem componentes materiais. À vontade: Comando, Detectar Magia, Luzes Dançantes, Taumaturgia. 2/dia cada: Banimento, Barreira de Lâminas, Curar Ferimentos, Imobilizar Pessoa, Silêncio, Transição Planar. 1/dia cada: Clarividência, Detectar Pensamentos, Dissipar Magia, Escuridão, Fogo das Fadas, Levitação (pessoal), Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Favor Fugidio de Lolth",
          "desc": "Aliado visível a até 9 m sofre 7 (2d6) Psíquico e ganha Vantagem no próximo ataque até o fim do próximo turno."
        },
        {
          "name": "Invocar Servo (1/Dia)",
          "desc": "Invoca um Glabrezu ou Yochlol aliado a até 18 m por 10 min."
        }
      ],
      "legendaryActions": [
        {
          "name": "Compelir Demônio",
          "cost": 1,
          "desc": "Demônio aliado a até 9 m usa Reação para atacar alvo visível escolhido pela matriarca."
        },
        {
          "name": "Cajado Demoníaco",
          "cost": 1,
          "desc": "Faz um ataque de Cajado Demoníaco."
        },
        {
          "name": "Conjurar uma Magia (2 Ações)",
          "cost": 2,
          "desc": "Usa Conjuração."
        }
      ],
      "lairActions": [
        "Arremesso Telecinético (Iniciativa 20): criatura visível a até 18 m faz TR FOR CD 19 ou é arremessada 2d6 × 3 m pelo ar (1d6 Concussão por 3 m se colidir).",
        "Perceber Intruso: até a próxima iniciativa 20, hostis no covil não podem se esconder nem se beneficiar de Invisibilidade contra ela.",
        "Teia Espectral: teia a até 36 m (raio 18 m): TR DES CD 19 ou Contido por 1 min (repete TR ao fim do turno)."
      ],
      "lore": "Soberana absoluta de uma casa nobre drow e suma sacerdotisa de Lolth cercada por demônios e consortes."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_leviathan",
      "source": "MPMM",
      "priority": 2,
      "name": "Leviatã",
      "en": "Leviathan",
      "size": "Imenso",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "20",
      "ac": 17,
      "hp": 328,
      "hpFormula": "16d20 + 160",
      "initBonus": 7,
      "speed": {
        "walk": 12,
        "swim": 36
      },
      "attrs": {
        "FOR": 27,
        "DES": 24,
        "CON": 30,
        "INT": 2,
        "SAB": 18,
        "CAR": 17
      },
      "saves": {
        "SAB": 10,
        "CAR": 9
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Atordoado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático",
        "Planar (Plano Elemental da Água)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Congelamento Parcial",
          "desc": "Sofrendo 50+ Frio em um único turno, deslocamento cai a 6 m e ataca com Desvantagem até o fim do próximo turno."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        },
        {
          "name": "Forma Líquida",
          "desc": "Pode entrar e parar no espaço de inimigos e atravessar espaços de até 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada e um de Cauda."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "6 m",
          "dmg": "2d12+8",
          "dmgType": "Concussão",
          "extraDmg": "2d12 Ácido",
          "desc": "Ataque Corpo a Corpo: +14, alcance 6 m. Acerto: 21 (2d12 + 8) Concussão mais 13 (2d12) Ácido."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "6 m",
          "dmg": "2d10+8",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +14, alcance 6 m. Acerto: 19 (2d10 + 8) Concussão mais 10 (3d6) Ácido."
        },
        {
          "name": "Maremoto (Recarga 6)",
          "save": "FOR CD 24",
          "dmg": "7d12",
          "dmgType": "Concussão",
          "desc": "Onda de 75 m × 75 m × 15 m a partir de ponto visível a até 36 m: TR FOR CD 24 ou 45 (7d12) Concussão e Caído (metade em sucesso; apaga chamas em 75 m)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move-se até seu deslocamento."
        },
        {
          "name": "Pancada (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Pancada."
        }
      ],
      "lore": "Serpente elemental anciã de água pura que afunda frotas inteiras e arrasa cidades costeiras com maremotos."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_nightwalker",
      "source": "MPMM",
      "priority": 2,
      "name": "Sonâmbulo",
      "en": "Nightwalker",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "20",
      "ac": 14,
      "hp": 337,
      "hpFormula": "25d12 + 175",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 19,
        "CON": 24,
        "INT": 6,
        "SAB": 9,
        "CAR": 8
      },
      "saves": {
        "CON": 13
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Amedrontado",
        "Caído",
        "Contido",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Deserto",
        "Pântano",
        "Subterrâneo",
        "Planar (Plano Negativo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Aniquiladora",
          "desc": "Criatura viva que inicie turno a até 9 m faz TR CON CD 21 ou sofre 21 (6d6) Necrótico."
        },
        {
          "name": "Devorador de Vida",
          "desc": "Criatura reduzida a 0 PV pelo sonâmbulo morre instantaneamente e só pode ser revivida por Desejo."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Foco Enervante; pode substituir um por Dedo da Ruína (se disponível)."
        },
        {
          "name": "Foco Enervante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 12,
          "reach": "4,5 m",
          "dmg": "5d8+6",
          "dmgType": "Necrótico",
          "save": "CON CD 21",
          "desc": "Ataque Corpo a Corpo: +12, alcance 4,5 m. Acerto: 28 (5d8 + 6) Necrótico; TR CON CD 21 ou PV máx. reduzidos igual ao dano até descanso longo."
        },
        {
          "name": "Dedo da Ruína (Recarga 6)",
          "save": "SAB CD 21",
          "dmg": "6d12",
          "dmgType": "Necrótico",
          "desc": "Criatura visível a até 90 m: TR SAB CD 21 ou 39 (6d12) Necrótico, Amedrontada e Paralisada até o fim do próximo turno (imune 24h após passar)."
        }
      ],
      "lore": "Horror colossal do Plano Negativo liberado no mundo sempre que uma criatura adentra aquele plano de aniquilação."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_ghoul_emperor",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal Imperador",
      "en": "Ghoul Emperor",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "20",
      "ac": 20,
      "hp": 204,
      "hpFormula": "24d8 + 96",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 19,
        "INT": 20,
        "SAB": 17,
        "CAR": 21
      },
      "saves": {
        "DES": 8,
        "SAB": 9
      },
      "skills": {
        "Enganação": 11,
        "Intuição": 9,
        "Percepção": 9,
        "Persuasão": 11
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "immunities": [
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 19",
      "languages": "Comum, Darakhul, Dracônico, Gnoll, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras (pode substituir uma Garra pelo Cetro)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 18",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 18 ou contrai Febre Darakhul."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 18",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante; TR CON CD 18 ou Paralisado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Cetro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "extraDmg": "5d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +10, alcance 1,5 m. Acerto: 9 (1d10 + 4) Concussão mais 17 (5d6) Necrótico."
        },
        {
          "name": "Conjuração (Feiticeiro 17º nível)",
          "desc": "Carisma, CD 19 (+11 ataque). Truques: Golpe Certeiro, Mensagem, Prestidigitação Arcana, Proteção contra Lâminas, Toque Chocante, Toque Necrótico. 1º (4): Égide, Mísseis Mágicos. 2º (3): Força Espectral, Reflexos. 3º (3): Bola de Fogo, Medo. 4º (3): Malogro, Porta Dimensional. 5º (2): Imobilizar Monstro, Névoa Mortal. 6º (1): Círculo da Morte. 7º (1): Dedo da Morte, Teleporte. 8º (1): Palavra de Poder: Atordoar. 9º (1): Palavra de Poder: Matar."
        }
      ],
      "reactions": [
        {
          "name": "Armadura Sanguínea",
          "desc": "Ao sofrer dano de criatura visível a até 18 m, o atacante sofre dano Necrótico igual à metade do dano causado."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Mordida ou de Garras."
        },
        {
          "name": "Truque",
          "cost": 1,
          "desc": "Conjura um truque."
        },
        {
          "name": "Fonte de Poder (3 Ações)",
          "cost": 3,
          "desc": "Rola 1d8 e recupera um espaço de magia desse círculo ou inferior."
        }
      ],
      "lairActions": [
        "Eco Necrótico (Iniciativa 20): criaturas vivas que sofreram Necrótico sofrem +7 (2d6) Necrótico na próxima iniciativa 20.",
        "Dreno Imperial: criatura visível a até 9 m faz TR CON CD 15 ou sofre 18 (4d8) Necrótico e o imperador cura igual.",
        "Muralha de Gelo: ergue muralha de 18 m × 3 m × 1,5 m (TR DES CD 15 ou 3d6 Frio; cada seção CA 10, 15 PV, Vuln. Fogo)."
      ],
      "lore": "O Imperador Nicoforus, o Pálido — soberano cortês e implacável do Império Darakhul, mestre da necromancia e da feitiçaria."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_adult_imperial_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Imperial Adulto",
      "en": "Adult Imperial Dragon",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "20",
      "ac": 19,
      "hp": 297,
      "hpFormula": "22d12 + 154",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 27,
        "DES": 12,
        "CON": 25,
        "INT": 18,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 13,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 10,
        "História": 10,
        "Intuição": 9,
        "Percepção": 15,
        "Furtividade": 7
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 25",
      "languages": "Todos (Fala Verdadeira)",
      "habitats": [
        "Costa",
        "Subaquático",
        "Montanha"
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
          "name": "Fala Verdadeira",
          "desc": "Comunica-se com qualquer criatura viva."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Hipnotizante e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "2d10+8",
          "dmgType": "Perfurante",
          "desc": "Acerto: 19 (2d10 + 8) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "1,5 m",
          "dmg": "2d6+8",
          "dmgType": "Cortante",
          "desc": "Acerto: 15 (2d6 + 8) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "4,5 m",
          "dmg": "2d8+8",
          "dmgType": "Concussão",
          "desc": "Acerto: 17 (2d8 + 8) Concussão."
        },
        {
          "name": "Presença Hipnotizante",
          "save": "SAB CD 20",
          "desc": "Criaturas a 36 m: TR SAB CD 20 ou Enfeitiçadas 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 21",
          "dmg": "10d10",
          "dmgType": "Elétrico",
          "desc": "Linha de 27 m × 1,5 m: TR DES CD 21 ou 55 (10d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Polimorfa-se em humanoide ou besta de ND ≤20 (ou volta à forma real)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 18, sem componentes materiais. À vontade: Névoa Obscurecente. 3/dia cada: Controlar Água, Lufada de Vento, Nuvem Fétida. 1/dia cada: Névoa Mortal, Controlar o Clima."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lore": "Emissário dracônico sereno e sábio que negocia com celestiais, espíritos e divindades enquanto guarda santuários costeiros."
    },
    {
      "id": "tob2_rhopalocerex",
      "source": "ToB2",
      "priority": 5,
      "name": "Rhopalocerex, Lorde Demônio do Engano",
      "en": "Rhopalocerex, Demon Lord of Deception",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "20",
      "ac": 18,
      "hp": 220,
      "hpFormula": "21d10 + 105",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 19,
        "DES": 21,
        "CON": 20,
        "INT": 22,
        "SAB": 18,
        "CAR": 25
      },
      "saves": {
        "DES": 11,
        "CON": 11,
        "INT": 12,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 12,
        "Atletismo": 10,
        "Enganação": 19,
        "Natureza": 12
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
        "Cego",
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Abismo)"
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
          "desc": "Faz um ataque de Mordida e dois de Garra (pode substituir uma Garra por Golpe de Asas)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "save": "CON CD 19",
          "desc": "Acerto: 18 (3d8 + 5) Perfurante + 21 (6d6) Veneno (TR CON CD 19 metade)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "save": "CON CD 19",
          "desc": "Acerto: 15 (3d6 + 5) Cortante; TR CON CD 19 ou Envenenado e Cego até fim do próx. turno."
        },
        {
          "name": "Golpe de Asas",
          "save": "DES CD 19",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Raio 3 m: TR DES CD 19 ou 18 (3d8 + 5) Concussão, empurrado 3 m e Caído (metade sem empurrar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 21 (+13 ataque), sem componentes materiais. À vontade: Ilusão Menor, Rajada de Veneno, Prestidigitação Arcana, Raio de Gelo. 3/dia cada: Enfeitiçar Pessoa, Leque Cromático, Compreender Idiomas, Escuridão, Detectar Magia, Invisibilidade, Reflexos, Sugestão. 2/dia cada: Dissipar Magia, Padrão Hipnótico, Nuvem Fétida. 1/dia cada: Névoa Mortal, Dominar Pessoa, Muralha de Fogo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Voar",
          "cost": 1,
          "desc": "Conjura magia à vontade ou voa metade do deslocamento sem oportunidades."
        },
        {
          "name": "Garra (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Garra."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lairActions": [
        "Convocar Inseto/Demônio (Iniciativa 20): chama 1 inseto gigante ou demônio de ND ≤5 por 1 h.",
        "Nuvem de Mariposas: até 2 alvos a 18 m fazem TR DES CD 15 ou têm Desvantagem em ataques até próx. iniciativa 20.",
        "Fibras Pegajosas: até 2 alvos a 4,5 m de parede fazem TR FOR CD 15 ou ficam Agarrados (CD 15)."
      ],
      "lore": "Mestre das Mariposas e pai das borboletas da morte — lorde demônio de beleza sedutora e mortal que reina no topo de uma árvore abissal."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_harbinger_of_wrath",
      "source": "ToB2",
      "priority": 5,
      "name": "Arauto da Ira",
      "en": "Harbinger of Wrath",
      "size": "Imenso",
      "type": "Constructo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "20",
      "ac": 21,
      "hp": 297,
      "hpFormula": "18d20 + 108",
      "initBonus": -1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 28,
        "DES": 8,
        "CON": 22,
        "INT": 5,
        "SAB": 11,
        "CAR": 3
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno",
        "Psíquico",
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Planar (Abismo)",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Armas de Adamante",
          "desc": "Seus ataques são mágicos e de adamante."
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
          "atkBonus": 15,
          "reach": "4,5 m",
          "dmg": "6d8+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 36 (6d8 + 9) Concussão; Grande ou menor fica Agarrado (CD 20; máx. 2)."
        },
        {
          "name": "Empalar",
          "desc": "Faz uma Pancada em alvo agarrado empalando-o em seus espinhos (Contido e sofre 21 [6d6] Perfurante/turno; ação FOR CD 20 liberta)."
        },
        {
          "name": "Drenar Vida (Recarga 5–6)",
          "save": "CON CD 20",
          "dmg": "10d10",
          "dmgType": "Necrótico",
          "desc": "Alvo empalado: TR CON CD 20 ou 55 (10d10) Necrótico curando o arauto igualmente (matar absorve a alma; só Desejo restaura)."
        },
        {
          "name": "Saraivada de Espinhos (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "12d6",
          "dmgType": "Perfurante",
          "desc": "Raio 18 m: TR DES CD 20 ou 42 (12d6) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Máquina de guerra infernal feita de espinhos de adamante e crânios demoníacos que empala até aliados para drenar suas almas."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_zirnitran",
      "source": "ToB3",
      "priority": 6,
      "name": "Zirnitran",
      "en": "Zirnitran",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "20",
      "ac": 19,
      "hp": 325,
      "hpFormula": "26d12 + 156",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 23,
        "INT": 25,
        "SAB": 25,
        "CAR": 20
      },
      "saves": {
        "FOR": 10,
        "DES": 8,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 13,
        "História": 13,
        "Intuição": 13,
        "Percepção": 13,
        "Religião": 13
      },
      "resistances": [
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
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
          "name": "Aura de Equilíbrio / Observador de Dragões / Escamas Endurecidas",
          "desc": "Em 6 m anula toda Vantagem e Desvantagem (ativável); Evasão + Vantagem contra sopros de dragão; imune a acertos críticos; percebe mentiras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Vislumbre dos Céus e faz três Garras Ungidas ou três Rajadas Dracônicas."
        },
        {
          "name": "Garras Ungidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "5d8 Radiante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante mais 22 (5d8) Radiante."
        },
        {
          "name": "Rajada Dracônica",
          "atkType": "Mágico à Distância",
          "atkBonus": 13,
          "range": "36 m",
          "dmg": "5d8+7",
          "dmgType": "Radiante",
          "desc": "Acerto: 29 (5d8 + 7) Radiante (ou Ácido, Frio, Fogo, Elétrico ou Veneno)."
        },
        {
          "name": "Vislumbre dos Céus",
          "save": "SAB CD 19",
          "desc": "Alvos a 18 m que o vejam: TR SAB CD 19 ou Amedrontados 1 min (falha por 5+: Cego até Restauração Maior; imune 24h após passar)."
        },
        {
          "name": "Sopro de Chama Sagrada (Recarga 5–6)",
          "save": "DES CD 20",
          "dmg": "6d10+6d10",
          "dmgType": "Radiante",
          "desc": "Cone de 27 m: TR DES CD 20 ou 33 (6d10) Fogo + 33 (6d10) Radiante (metade em sucesso) e dissipa magias ≤7º círculo."
        },
        {
          "name": "Segredos do Tesouro Oculto (2/Dia)",
          "desc": "Conjura qualquer magia ≤8º círculo de Clérigo ou Mago como ação."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 21, sem componentes materiais. À vontade: Detectar o Bem e o Mal, Invisibilidade (pessoal), Conhecimento Lendário, Taumaturgia. 3/dia cada: Dissipar o Bem e o Mal, Missão (ação). 1/dia cada: Campo Antimagia, Viagem Planar."
        }
      ],
      "reactions": [
        {
          "name": "Égide das Seis Escamas",
          "desc": "Ao sofrer dano, ganha resistência àquele tipo (inclusive ao golpe atual) por 1 min."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Mover",
          "cost": 1,
          "desc": "Detecta dragões e seres dracônicos a 36 m, ou voa 12 m sem oportunidades."
        },
        {
          "name": "Ataque / Conjurar Magia (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque ou usa Conjuração."
        },
        {
          "name": "Sob Asas Negras (3 Ações)",
          "cost": 3,
          "desc": "Concede +2 CA e 20 PV temporários a si ou alvo a 36 m até fim do próx. turno."
        }
      ],
      "lore": "Anjo dracônico de seis asas negras e pergaminhos sagrados que cronica toda a história dos dragões e guarda segredos divinos."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_baba_yaga",
      "source": "CC",
      "priority": 7,
      "name": "Baba Yaga",
      "en": "Baba Yaga",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "20",
      "ac": 18,
      "hp": 408,
      "hpFormula": "48d8 + 192",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 18,
        "INT": 16,
        "SAB": 22,
        "CAR": 20
      },
      "saves": {
        "CON": 10,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 15,
        "Natureza": 15,
        "Percepção": 12,
        "Persuasão": 11
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Visão e Fala da Anciã / Dentes da Avó / Almofariz e Pilão",
          "desc": "Ação lê emoção/alinhamento/segredo (TR CAR CD 19); INT ≤3 obedecem; conjura magias dos Dentes como Ação Bônus; almofariz indestrutível dá meia cobertura e Sobrevoo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas de Pilão e uma Mordida, ou três Pancadas de Pilão."
        },
        {
          "name": "Pancada de Pilão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "6d8+4",
          "dmgType": "Concussão",
          "save": "CON CD 20",
          "desc": "Acerto: 31 (6d8 + 4) Concussão; TR CON CD 20 ou Desv. concentração 1 turno."
        },
        {
          "name": "Mordida (Com Dentes de Ferro)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "6d10+4",
          "dmgType": "Perfurante",
          "save": "SAB CD 20",
          "desc": "Acerto: 37 (6d10 + 4) Perfurante; TR SAB CD 20 ou Amedrontado 1 turno."
        },
        {
          "name": "Sopro da Mãe de Ossos (Recarga 5–6)",
          "save": "CON CD 18",
          "dmg": "10d8",
          "dmgType": "Necrótico",
          "desc": "Cone 12 m: TR CON CD 18 ou 45 (10d8) Necrótico e Rogar Maldição 1 min (metade sem maldição); feridos soltam Névoa Fétida (CD 18) por 1d4 rodadas."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 20, +12 ataque, só verbais. À vontade: Rajada Mística (2d10), Mensagem, Ilusão Menor, Estabilizar. 5/dia: Comando, Disfarçar-se, Riso Histérico. 4/dia: Cegueira/Surdez, Escuridão, Cativar. 3/dia: Clarividência, Contramágica, Relâmpago. 2/dia: Banimento, Malogro, Polimorfose. 1/dia: Animar Objetos, Praga de Insetos."
        }
      ],
      "reactions": [
        {
          "name": "Dança da Zombadora do Tempo (1/Dia)",
          "save": "INT CD 18",
          "desc": "Ao fim do turno joga um turno extra; quem a vir faz TR INT CD 18 ou fica Atordoado 1 turno."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia à Vontade / Pancada de Pilão",
          "cost": 1,
          "desc": "Conjura magia à vontade (dela ou dos dentes) ou faz 1 Pancada de Pilão."
        },
        {
          "name": "Sopro da Mãe de Ossos (2 Ações)",
          "cost": 2,
          "desc": "Usa Sopro da Mãe de Ossos (se disponível)."
        }
      ],
      "lore": "A lendária Velha Bruxa colecionadora de segredos que voa em seu almofariz com pilão, habita uma cabana com pernas de galinha e usa dentaduras sencientes de ferro."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_20_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
