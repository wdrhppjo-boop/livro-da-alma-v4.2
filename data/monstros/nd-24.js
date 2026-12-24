/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 24
   Arquivo: data/monstros/nd-24.js
   [NOVO ARQUIVO — PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_24_MONSTROS = [
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_ancient_gold_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Dourado Ancião",
      "en": "Ancient Gold Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "24",
      "ac": 22,
      "hp": 546,
      "hpFormula": "28d20 + 252",
      "initBonus": 16,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 30,
        "DES": 14,
        "CON": 29,
        "INT": 18,
        "SAB": 17,
        "CAR": 28
      },
      "saves": {
        "DES": 9,
        "SAB": 10
      },
      "skills": {
        "Intuição": 10,
        "Percepção": 17,
        "Persuasão": 16,
        "Furtividade": 9
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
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
        },
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Raio Guiador (4º círculo) ou por Sopro Enfraquecedor."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "2d8+10",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +17, alcance 4,5 m. Acerto: 19 (2d8 + 10) Cortante mais 9 (2d8) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 24",
          "dmg": "13d10",
          "dmgType": "Fogo",
          "desc": "TR DES CD 24, cone de 27 m. Falha: 71 (13d10) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro Enfraquecedor",
          "save": "FOR CD 24",
          "desc": "TR FOR CD 24, cone de 27 m (alvos ainda não afetados). Falha: Desvantagem em Testes d20 de Força e subtrai 5 (1d10) das jogadas de dano; repete TR ao fim de cada turno (encerra após 1 min)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 24), sem componentes materiais. À vontade: Detectar Magia, Raio Guiador (4º círculo), Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Coluna de Chamas (6º círculo), Palavra de Recordação, Zona da Verdade."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Banir",
            "save": "CAR CD 24",
            "dmg": "7d6",
            "dmgType": "Energia",
            "desc": "TR CAR CD 24, criatura visível a até 36 m. Falha: 24 (7d6) Energia, Incapacitada e transportada a um semiplano inofensivo até o início do próximo turno do dragão (1/rodada)."
          },
          {
            "name": "Luz Guiadora",
            "desc": "Usa Conjuração para lançar Raio Guiador (4º círculo)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Locais de maravilha natural e mágica (ND 25 / 75.000 XP no covil).",
        "regionEffects": [
          "Mensageiro dos Sonhos: no covil, pode lançar Sonho sem componentes materiais com alcance de 9 km (Carisma).",
          "Névoa Profética: a até 1,5 km, névoa opalescente deixa a área levemente obscurecida e impede criaturas de serem surpreendidas."
        ]
      },
      "lore": "Os mais poderosos entre os dragões metálicos, sábios que protegem o destino do mundo nos momentos mais críticos."
    },
    {
      "id": "mm24_ancient_red_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Vermelho Ancião",
      "en": "Ancient Red Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "24",
      "ac": 22,
      "hp": 507,
      "hpFormula": "26d20 + 234",
      "initBonus": 14,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 30,
        "DES": 10,
        "CON": 29,
        "INT": 18,
        "SAB": 15,
        "CAR": 27
      },
      "saves": {
        "DES": 7,
        "SAB": 9
      },
      "skills": {
        "Percepção": 16,
        "Furtividade": 7
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (4/Dia, ou 5/Dia no Covil)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir um deles por Conjuração para lançar Raio Ardente (3º círculo)."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 17,
          "reach": "4,5 m",
          "dmg": "2d8+10",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +17, alcance 4,5 m. Acerto: 19 (2d8 + 10) Cortante mais 10 (3d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 24",
          "dmg": "26d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 24, cone de 27 m. Falha: 91 (26d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 23, +15 ataque mágico), sem componentes materiais. À vontade: Comando (2º círculo), Detectar Magia, Raio Ardente (3º círculo). 1/dia cada: Bola de Fogo (5º círculo), Vidência."
        }
      ],
      "legendary": {
        "uses": 3,
        "desc": "3 usos por rodada (4 no covil).",
        "actions": [
          {
            "name": "Presença Comandante",
            "desc": "Usa Conjuração para lançar Comando (2º círculo) (1/rodada)."
          },
          {
            "name": "Raios Ígneos",
            "desc": "Usa Conjuração para lançar Raio Ardente (3º círculo) (1/rodada)."
          },
          {
            "name": "Bote",
            "desc": "Move-se até metade de seu deslocamento e faz um ataque de Dilacerar."
          }
        ]
      },
      "lair": {
        "desc": "Montanhas vulcânicas e ermos escaldantes (ND 25 / 75.000 XP no covil).",
        "regionEffects": [
          "Calor Abrasador: calor extremo a até 1,5 km; criaturas ou objetos em chamas sofrem 1d4 Fogo extra no início de cada turno.",
          "Névoa Fumegante: cinzas deixam 1,5 km levemente obscurecido; terminar Descanso Longo exige TR CON CD 15 ou fica Envenenado por 1 hora."
        ]
      },
      "lore": "Entre os seres mais temidos e destrutivos do multiverso, senhores de covis vulcânicos e tesouros incalculáveis."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_grazzt",
      "source": "MPMM",
      "priority": 2,
      "name": "Graz'zt",
      "en": "Graz'zt",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "24",
      "ac": 20,
      "hp": 346,
      "hpFormula": "33d10 + 165",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 15,
        "CON": 21,
        "INT": 23,
        "SAB": 21,
        "CAR": 26
      },
      "saves": {
        "DES": 9,
        "CON": 12,
        "SAB": 12
      },
      "skills": {
        "Enganação": 15,
        "Intuição": 12,
        "Percepção": 12,
        "Persuasão": 15
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Arcano",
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
          "desc": "Faz dois ataques de Onda de Tristeza; pode substituir um por Conjuração."
        },
        {
          "name": "Onda de Tristeza (Espada Grande)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d6+6",
          "dmgType": "Energia",
          "extraDmg": "4d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 20 (4d6 + 6) Energia mais 14 (4d6) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 23, sem componentes materiais. À vontade: Detectar Magia, Dissipar Magia, Enfeitiçar Pessoa. 3/dia cada: Dominar Pessoa, Escuridão, Telecinese, Teleporte. 1/dia cada: Dominar Monstro, Invisibilidade Maior."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se com equipamento para espaço desocupado visível a até 36 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Assume forma de humanoide Médio ou volta à forma real."
        }
      ],
      "reactions": [
        {
          "name": "Negar Magia (Recarga 5–6)",
          "desc": "Anula magia conjurada visível a até 18 m (automático até 3º círculo; teste CAR CD 10 + círculo para 4º+)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Magia Abissal",
          "cost": 1,
          "desc": "Usa Conjuração ou Teleporte."
        },
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Onda de Tristeza."
        },
        {
          "name": "Dance, Meu Fantoche!",
          "cost": 1,
          "desc": "Criatura Enfeitiçada visível usa Reação para mover-se até seu deslocamento conforme ordem de Graz'zt."
        }
      ],
      "lairActions": [
        "Comando (Iniciativa 20): conjura Comando em todas as criaturas à escolha no covil com a mesma ordem.",
        "Conjurar Espelhos: superfícies lisas do covil viram espelhos, impondo Desvantagem em Furtividade."
      ],
      "lore": "O Príncipe Negro de Azzagrat, lorde demônio da indulgência, sedução e tirania ardilosa."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_yeenoghu",
      "source": "MPMM",
      "priority": 2,
      "name": "Yeenoghu",
      "en": "Yeenoghu",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "24",
      "ac": 20,
      "hp": 333,
      "hpFormula": "23d12 + 184",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 29,
        "DES": 16,
        "CON": 26,
        "INT": 15,
        "SAB": 24,
        "CAR": 15
      },
      "saves": {
        "DES": 10,
        "CON": 15,
        "SAB": 14
      },
      "skills": {
        "Intimidação": 9,
        "Percepção": 14
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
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
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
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
          "desc": "Faz três ataques de Mangual."
        },
        {
          "name": "Mangual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d12+9",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 22 (2d12 + 9) Energia + 1 efeito por ataque (1/turno cada no turno de Yeenoghu): Confusão (SAB CD 17); Força (+13 [2d12] Energia); Paralisia (CON CD 17 até início do próx. turno)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d10+9",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 20 (2d10 + 9) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 17, sem componentes materiais. À vontade: Detectar Magia. 3/dia cada: Dissipar Magia, Invisibilidade, Medo. 1/dia: Teleporte."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Quando reduz uma criatura a 0 PV com ataque corpo a corpo em seu turno, move-se até metade do deslocamento e faz um ataque de Mordida."
        }
      ],
      "legendaryActions": [
        {
          "name": "Investida",
          "cost": 1,
          "desc": "Move-se até seu deslocamento."
        },
        {
          "name": "Esmagar e Empurrar",
          "cost": 1,
          "desc": "Faz ataque de Mangual; se acertar, TR FOR CD 24 ou empurrado 4,5 m (Caído se falhar por 5+)."
        },
        {
          "name": "Selvageria (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Mordida em cada criatura a até 3 m."
        }
      ],
      "lairActions": [
        "Espinho de Ferro (Iniciativa 20): espinho surge a até 30 m, TR DES CD 24 ou 27 (6d8) Perfurante e Contido (ação para soltar).",
        "Incitar o Bando: gnolls e hienas no covil atacam corpo a corpo com Vantagem (e sofrem ataques com Vantagem) até próxima iniciativa 20.",
        "Investida de Bando: cada gnoll ou hiena visível usa Reação para mover até seu deslocamento."
      ],
      "lore": "A Besta da Carnificina e Senhor dos Gnolls, lorde demônio do massacre insaciável armado com o mangual de três cabeças Açougueiro (ND 25 no covil)."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_totivillus",
      "source": "ToB",
      "priority": 4,
      "name": "Totivillus, Escriba do Inferno",
      "en": "Totivillus, Scribe of Hell",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "24",
      "ac": 19,
      "hp": 299,
      "hpFormula": "26d8 + 182",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 24,
        "INT": 26,
        "SAB": 22,
        "CAR": 18
      },
      "saves": {
        "DES": 11,
        "CON": 14,
        "INT": 15,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 15,
        "História": 15,
        "Investigação": 15,
        "Percepção": 13,
        "Religião": 15
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 9 m; Percepção passiva 23",
      "languages": "Celestial, Comum, Dialeto do Vazio, Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
      ],
      "treasure": "Arcano",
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
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Aura de Medo",
          "desc": "Inimigo que inicie turno a até 6 m faz TR SAB CD 21 ou fica Amedrontado até próx. turno (imune 24h após passar)."
        },
        {
          "name": "Mesclar-se com Textos",
          "desc": "Pode entrar e esconder-se indefinidamente em qualquer livro, pergaminho ou escrito."
        },
        {
          "name": "Aura de Confiança",
          "desc": "Enquanto fala, criaturas em 7,5 m (inclusive diabos) fazem TR SAB CD 23 no início do turno ou não conseguem atacá-lo diretamente (termina por 1 min se ele atacar fisicamente)."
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
          "atkBonus": 11,
          "reach": "1,5 m",
          "dmg": "4d12+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +11, alcance 1,5 m. Acerto: 30 (4d12 + 4) Cortante."
        },
        {
          "name": "Raio de Fogo do Inferno (Recarga 5–6)",
          "atkType": "Mágico à Distância",
          "atkBonus": 15,
          "range": "36 m",
          "dmg": "10d12",
          "dmgType": "Energia",
          "extraDmg": "6d10 Trovão",
          "save": "DES CD 20",
          "desc": "Ataque Mágico à Distância: +15, alcance 36 m. Acerto: 65 (10d12) Energia mais 33 (6d10) Trovão (TR DES CD 20 metade do trovão)."
        },
        {
          "name": "Conjuração (Mago 20º nível)",
          "desc": "Inteligência, CD 23 (+15 ataque), sem componentes materiais. Truques: Ilusão Menor, Luz, Prestidigitação Arcana, Rajada de Veneno, Toque Necrótico. 1º (4): Compreender Idiomas, Disfarçar-se, Escrita Ilusória, Mísseis Mágicos, Servo Invisível. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Passo Nebuloso, Reflexos. 3º (3): Celeridade, Contramagia, Dissipar Magia, Proteção contra Energia. 4º (3): Banimento, Invisibilidade Maior, Polimorfia, Porta Dimensional. 5º (3): Criar Passagem, Dominar Pessoa, Missão, Modificar Memória. 6º (2): Mau Olhado, Proteger Fortaleza, Sugestão em Massa. 7º (2): Cárcere de Energia, Transição Planar. 8º (1): Enfraquecer Intelecto. 9º (1): Parar o Tempo."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque com as Garras",
          "cost": 1,
          "desc": "Faz um ataque de Garras."
        },
        {
          "name": "Marca do Diabo",
          "cost": 1,
          "desc": "Alvo a até 9 m faz TR DES CD 23 ou recebe tatuagem profana (demônios têm Vantagem em ataques mágicos e alvo tem Desvantagem em TR contra eles; Remover Maldição CD 23)."
        },
        {
          "name": "Conjurar uma Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma magia preparada usando um espaço normalmente."
        }
      ],
      "lore": "O discreto arquiduque oculto e guardião supremo de todos os contratos e pactos infernais, capaz de esconder-se dentro de textos escritos."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_ancient_flame_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Chamas Ancião",
      "en": "Ancient Flame Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "24",
      "ac": 22,
      "hp": 481,
      "hpFormula": "26d20 + 208",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 27,
        "INT": 19,
        "SAB": 16,
        "CAR": 22
      },
      "saves": {
        "DES": 9,
        "CON": 15,
        "SAB": 10,
        "CAR": 13
      },
      "skills": {
        "Enganação": 13,
        "Furtividade": 9,
        "Intuição": 10,
        "Percepção": 17,
        "Persuasão": 13
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 27",
      "languages": "Comum, Dracônico, Gigante, Ignan, Infernal, Orc",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Fogo Encarnado",
          "desc": "Todo dano de Fogo causado ignora resistência a Fogo (mas não imunidade)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "4,5 m",
          "dmg": "2d10+6",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +13, alcance 4,5 m. Acerto: 17 (2d10 + 6) Perfurante mais 14 (4d6) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +13, alcance 3 m. Acerto: 13 (2d6 + 6) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "6 m",
          "dmg": "2d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +13, alcance 6 m. Acerto: 15 (2d8 + 6) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 21",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 21 ou Amedrontadas 1 min (repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "26d6",
          "dmgType": "Fogo",
          "desc": "Cone de 27 m: TR DES CD 23 ou 91 (26d6) Fogo (metade em sucesso; ignora resistência) + TR SAB CD 21 ou Frenesi por 1 min (ataca criatura viva mais próxima)."
        },
        {
          "name": "Chamas Mutantes",
          "desc": "Polimorfa-se em qualquer criatura imune a Fogo de tamanho e ND não superiores aos seus."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Ataque com a Asa (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 21 ou 13 (2d6 + 6) Concussão e Caído; voa até metade do deslocamento."
        }
      ],
      "lairActions": [
        "Nuvem de Fumaça (Iniciativa 20): esfera de 6 m a até 36 m — TR CON CD 15 ou Cego por 1 min (repete TR ao fim do turno).",
        "Erupção Vulcânica: ponto a até 36 m (raio 6 m) — TR DES CD 15 ou Caído e Contido (ação FOR CD 15 liberta).",
        "Muralha de Fogo: 18 m × 3 m × 1,5 m a até 36 m — TR DES CD 15 ou 21 (6d6) Fogo ao surgir, entrar ou terminar turno nela."
      ],
      "lore": "Manipulador sádico e narcisista de escamas em brasa que destrói impérios inteiros com intrigas e fogo que rasga resistências."
    },
    {
      "id": "tob_ancient_void_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão do Vazio Ancião",
      "en": "Ancient Void Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "24",
      "ac": 22,
      "hp": 448,
      "hpFormula": "23d20 + 207",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 28,
        "DES": 10,
        "CON": 29,
        "INT": 18,
        "SAB": 15,
        "CAR": 23
      },
      "saves": {
        "DES": 7,
        "CON": 16,
        "SAB": 9,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 18,
        "Furtividade": 7,
        "Percepção": 16,
        "Persuasão": 13
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 26",
      "languages": "Celestial, Comum, Dialeto do Vazio, Dracônico, Infernal, Primordial",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Frio do Vazio",
          "desc": "Todo dano de Frio causado ignora resistência a Frio (mas não imunidade)."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Habitantes do Vazio",
          "desc": "Não precisa respirar, comer, beber ou dormir; desliza pelos ventos solares entre as estrelas."
        },
        {
          "name": "Explosão Estelar",
          "desc": "Ao morrer, explode em raio de 1,6 km: 55 (10d10) Concussão (TR DES CD 21), 55 (10d10) Frio (TR CON CD 21) e 55 (10d10) Psíquico (TR SAB CD 21); falhar em 2+ TR envia a plano aleatório."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Aura de Loucura e faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Frio",
          "desc": "Ataque Corpo a Corpo: +16, alcance 4,5 m. Acerto: 20 (2d10 + 9) Perfurante mais 14 (4d6) Frio."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Ataque Corpo a Corpo: +16, alcance 3 m. Acerto: 16 (2d6 + 9) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +16, alcance 6 m. Acerto: 18 (2d8 + 9) Concussão."
        },
        {
          "name": "Aura de Loucura",
          "save": "SAB CD 22",
          "desc": "Criaturas escolhidas a até 36 m: TR SAB CD 22 ou Amedrontadas 1 min (falha por 5+ fica louca com Confusão permanente enquanto amedrontada; imune 24h após passar)."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 24",
          "desc": "Escolhe: Sopro de Gravidade (cubo 27 m centrado nele até recarregar: TR DES CD 24 ou Contido; sucesso metade do desloc.; quedas +1d10/3 m) ou Sopro de Flama Estelar (cone 27 m: TR DES CD 24 ou 45 [13d6] Fogo + 45 [13d6] Radiante, metade em sucesso)."
        },
        {
          "name": "Teleporte",
          "desc": "Teleporta-se para qualquer espaço aberto a até 30 m."
        }
      ],
      "reactions": [
        {
          "name": "Torção do Vazio",
          "desc": "+7 na CA contra ataque à distância; fazendo-o errar, redireciona para outra criatura a até 9 m."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Deslizamento do Vazio (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 21 ou 13 (2d6 + 6) Concussão e Caído; teleporta até 12 m."
        },
        {
          "name": "Esconderijo no Vazio (3 Ações)",
          "cost": 3,
          "desc": "Retira ou deposita um item diretamente no seu tesouro."
        }
      ],
      "lairActions": [
        "Gravidade Zero (Iniciativa 20): criaturas fora do Sopro de Gravidade flutuam 3 m, Contidas (metade do desloc. sem voo mágico) até próxima iniciativa 20.",
        "Esfera do Vazio: esfera de 6 m sem ar e escuridão total a até 36 m — 10 (3d6) Frio (TR CON CD 15 metade) ao surgir e ao fim de cada turno.",
        "Colisão Espacial: força duas criaturas visíveis a até 36 m ao mesmo espaço — TR FOR CD 15 ou 16 (3d10) Energia e Caídas (metade sem cair em sucesso)."
      ],
      "lore": "Colosso feito de céu noturno estrelado que vaga pelo espaço vazio e explode numa supernova cósmica de 1,6 km ao morrer (ND 25 no covil)."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_ancient_boreal_dragon",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Boreal Ancião",
      "en": "Ancient Boreal Dragon",
      "size": "Imenso",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "24",
      "ac": 22,
      "hp": 407,
      "hpFormula": "22d20 + 176",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24,
        "swim": 9
      },
      "attrs": {
        "FOR": 29,
        "DES": 10,
        "CON": 27,
        "INT": 17,
        "SAB": 19,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "CON": 15,
        "SAB": 11,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 16,
        "Percepção": 18,
        "Furtividade": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 28",
      "languages": "Dracônico, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "desc": "Acerto: 20 (2d10 + 9) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (2d6 + 9) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (2d8 + 9) Concussão."
        },
        {
          "name": "Presença Aterradora",
          "save": "SAB CD 19",
          "desc": "Criaturas a 36 m: TR SAB CD 19 ou Amedrontadas 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro de Brasas (Recarga 5–6)",
          "save": "DES CD 23",
          "dmg": "16d10",
          "dmgType": "Fogo",
          "desc": "Cone de 27 m de brasas branco-azuladas: TR DES CD 23 ou 88 (16d10) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Manto de Brasas (1/Dia)",
          "save": "CON CD 23",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Por 1 min (ou até usar Sopro): entrar/iniciar turno a 9 m exige TR CON CD 23 ou 10 (3d6) Fogo (falha por 5+ dá +1 exaustão; metade em sucesso)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Cauda",
          "cost": 1,
          "desc": "Faz teste de Percepção ou um ataque de Cauda."
        },
        {
          "name": "Ataque de Asas (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR DES CD 23 ou 16 (2d6 + 9) Concussão e Caído; voa metade do desl."
        }
      ],
      "lairActions": [
        "Fúria Boreal (Iniciativa 20): alvo a 36 m faz TR SAB CD 15 ou ataca criatura mais próxima com Vantagem.",
        "Fera Ártica: chama 1 Tigre Dentes-de-Sabre ou Urso Polar aliado a 36 m por 1 min.",
        "Ventos Abrasadores: raio 6 m a 36 m, TR DES CD 15 ou 3d6 Fogo + 3d6 Concussão (metade em sucesso)."
      ],
      "lore": "Dragão ártico peludo de escamas branco-azuladas que paradoxalmente habita fontes termais polares e incinera rivais com brasas brancas."
    },
    {
      "id": "tob2_the_curator",
      "source": "ToB2",
      "priority": 5,
      "name": "O Curador, Colecionador do Inferno",
      "en": "The Curator, Hell's Collector",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "24",
      "ac": 18,
      "hp": 337,
      "hpFormula": "27d10 + 189",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 29,
        "DES": 12,
        "CON": 25,
        "INT": 26,
        "SAB": 24,
        "CAR": 26
      },
      "saves": {
        "DES": 8,
        "CON": 14,
        "INT": 15,
        "SAB": 14
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 17",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Pântano",
        "Planar (Nove Infernos)"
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
          "name": "Aura de Tormento / Regeneração de Almas",
          "desc": "Iniciar turno a 3 m causa 5 (1d10) Psíquico; recupera 20 PV/turno (bloqueado por Radiante)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Língua) e dois ataques de Jaula de Almas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "1,5 m",
          "dmg": "3d8+9",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 22 (3d8 + 9) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "3d8+9",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (3d8 + 9) Concussão e puxa Grande ou menor até 3 m."
        },
        {
          "name": "Jaula de Almas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "1,5 m",
          "dmg": "2d8+9",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Psíquico",
          "desc": "Acerto: 18 (2d8 + 9) Concussão + 14 (4d6) Psíquico (Vantagem se contiver alma de aliado do alvo)."
        },
        {
          "name": "Desvincular Alma (Recarga 5–6)",
          "save": "SAB CD 20",
          "desc": "Alvo a 18 m: TR SAB CD 20 ou Contido (repete no próx. turno; falha por 5+ ou 2ª falha: Inconsciente com alma presa na jaula — morre em 3 dias; Dissipar Magia CD 19 liberta)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 23, sem componentes materiais. À vontade: Mensageiro Animal, Olho Arcano, Detectar Magia, Dissipar Magia, Invisibilidade (pessoal). 3/dia cada: Mau Olhado, Lendas e Histórias, Reflexos, Alterar Forma (sapo/rã gigante). 1/dia cada: Jaula de Energia, Sequestro, Teleporte (pessoal)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Salto Ágil",
          "cost": 1,
          "desc": "Salta seu deslocamento sem oportunidades ignorando terreno difícil."
        },
        {
          "name": "Ataque (2 Ações)",
          "cost": 2,
          "desc": "Faz um ataque de Mordida ou Língua."
        },
        {
          "name": "Conjurar Magia (3 Ações)",
          "cost": 3,
          "desc": "Conjura uma de suas magias inatas."
        }
      ],
      "lairActions": [
        "Apagar Almas (Iniciativa 20): mergulha o museu em escuridão total até a próxima iniciativa 20.",
        "Escudo de Almas: ganha 15 PV temporários até a próxima iniciativa 20.",
        "Grito das Almas: criaturas a 36 m fazem TR SAB CD 20 ou sofrem 18 (4d8) Psíquico."
      ],
      "lore": "Arquidiabo anfíbio mutado pelas águas do Estige que mantém um museu cristalino de almas raras nos pântanos infernais."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_iorvensiav",
      "source": "ToB3",
      "priority": 6,
      "name": "Iorvensiav, Senhora do Frio Implacável",
      "en": "Iorvensiav, Lady of the Unforgiving Cold",
      "size": "Imenso",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "24",
      "ac": 21,
      "hp": 362,
      "hpFormula": "25d20 + 100",
      "initBonus": 4,
      "speed": {
        "walk": 15,
        "climb": 12,
        "fly": 27,
        "swim": 15
      },
      "attrs": {
        "FOR": 28,
        "DES": 18,
        "CON": 19,
        "INT": 22,
        "SAB": 20,
        "CAR": 27
      },
      "saves": {
        "FOR": 16,
        "DES": 11,
        "CON": 11,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Percepção": 12,
        "Furtividade": 11
      },
      "resistances": [
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 22",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Ártico",
        "Planar (Nove Infernos)"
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
          "name": "Estertores da Morte",
          "desc": "Ao morrer explode em 9 m (TR CON CD 21 ou 70 [20d6] Frio, congelando objetos soltos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (pode trocar uma Garra por Corrente Congelante)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d10+9",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 20 (2d10 + 9) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "3 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 16 (2d6 + 9) Cortante mais 7 (2d6) Frio."
        },
        {
          "name": "Corrente Congelante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "4,5 m",
          "dmg": "2d6+9",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 16 (2d6 + 9) Cortante + 7 (2d6) Frio, Agarrado (CD 21), Contido e 14 (4d6) Frio/turno."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 16,
          "reach": "6 m",
          "dmg": "2d8+9",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 18 (2d8 + 9) Cortante + 7 (2d6) Frio (ignora res. Cortante; 20 natural decapita ou +27 [6d6] Cortante)."
        },
        {
          "name": "Sopro de Gelo Trovejante (Recarga 5–6)",
          "save": "CON CD 21",
          "dmg": "8d10+8d10",
          "dmgType": "Frio",
          "desc": "Cone de 27 m: TR CON CD 21 ou 45 (8d10) Frio + 45 (8d10) Trovão (falha por 5+: Atordoado 1 turno; metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Transforma-se em qualquer Besta, Corruptor ou Humanoide Enorme/menor."
        }
      ],
      "legendaryActions": [
        {
          "name": "Detectar / Ataque de Cauda",
          "cost": 1,
          "desc": "Teste de Percepção ou faz um ataque de Cauda."
        },
        {
          "name": "Asas Gélidas (2 Ações)",
          "cost": 2,
          "desc": "Raio 4,5 m: TR CON CD 21 ou 14 (4d6) Frio e Atordoado 1 turno; depois voa 13,5 m."
        }
      ],
      "lairActions": [
        {
          "name": "Névoa Congelante",
          "desc": "Raio 9 m a 36 m: TR CON CD 21 ou desl. metade, -2 CA/TR DES e sem reações 1 turno."
        },
        {
          "name": "Rajada Frígida",
          "desc": "Raio 18 m: TR FOR CD 21 (Desv. voadores) ou Caído."
        },
        {
          "name": "Barragem de Gelo",
          "desc": "Raio 6 m a 36 m: TR DES CD 21 ou 10 (3d6) Perfurante + 10 (3d6) Frio."
        }
      ],
      "lore": "Arquidiaba dracônica de oito membros e escamas glaciais que coleciona estátuas de almas congeladas em seu reino gélido de Efrizar."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_24_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
