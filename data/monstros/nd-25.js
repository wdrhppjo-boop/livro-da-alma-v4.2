/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 25
   Arquivo: data/monstros/nd-25.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_25_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_colossus",
      "source": "MM2024",
      "priority": 1,
      "name": "Colosso",
      "en": "Colossus",
      "size": "Colossal",
      "type": "Constructo",
      "tag": "Titã",
      "alignment": "Sem Alinhamento",
      "cr": "25",
      "ac": 23,
      "hp": 553,
      "hpFormula": "27d20 + 270",
      "initBonus": 16,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 30,
        "DES": 11,
        "CON": 30,
        "INT": 3,
        "SAB": 11,
        "CAR": 8
      },
      "saves": {
        "DES": 8,
        "SAB": 8
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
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
        "Envenenado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 90 m; Percepção passiva 10",
      "languages": "Entende Celestial e Comum, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Não pode mudar de forma."
        },
        {
          "name": "Resistência Lendária (4/Dia)",
          "desc": "Se falhar em um teste de resistência, pode escolher passar."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pancada ou Raio Radiante em qualquer combinação."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 18,
          "reach": "6 m",
          "dmg": "4d10+10",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +18, alcance 6 m. Acerto: 32 (4d10 + 10) Concussão e empurra o alvo até 6 m em linha reta para longe."
        },
        {
          "name": "Raio Radiante",
          "atkType": "À Distância",
          "atkBonus": 18,
          "range": "90 m",
          "dmg": "4d10",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +18, alcance 90 m. Acerto: 22 (4d10) Radiante; se Grande ou menor, fica Caído."
        },
        {
          "name": "Feixe Divino (Recarga 5–6)",
          "save": "DES CD 26",
          "dmg": "10d12",
          "dmgType": "Radiante",
          "desc": "TR DES CD 26, linha de 90 m por 3 m. Falha: 65 (10d12) Radiante (metade em sucesso). Uma criatura reduzida a 0 PV por este feixe se desintegra em pó, deixando apenas itens mágicos."
        }
      ],
      "legendaryUses": 3,
      "legendaryActions": [
        {
          "name": "Punir",
          "desc": "Faz um ataque de Raio Radiante."
        },
        {
          "name": "Pisotear",
          "desc": "Move-se até metade de seu deslocamento sem provocar ataques de oportunidade e pode fazer um ataque de Pancada em qualquer ponto do movimento."
        }
      ],
      "lore": "Estátuas colossais infundidas com poder divino em um cristal central para executar a vontade de um deus."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_marut",
      "source": "MPMM",
      "priority": 2,
      "name": "Marut",
      "en": "Marut",
      "size": "Grande",
      "type": "Constructo",
      "tag": "Inevitável",
      "alignment": "Leal e Neutro",
      "cr": "25",
      "ac": 22,
      "hp": 432,
      "hpFormula": "32d10 + 256",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 9
      },
      "attrs": {
        "FOR": 28,
        "DES": 12,
        "CON": 26,
        "INT": 19,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "INT": 12,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Intimidação": 12,
        "Intuição": 10,
        "Percepção": 10
      },
      "resistances": [
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 20",
      "languages": "Todos (raramente fala)",
      "habitats": [
        "Planar (Mecânos / Sigil)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Existência Imutável",
          "desc": "Imune a magias ou efeitos que alterem sua forma."
        },
        {
          "name": "Resistência Lendária (3/Dia)",
          "desc": "Se falhar em uma salvaguarda, pode escolher obter sucesso."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Infalível."
        },
        {
          "name": "Pancada Infalível",
          "atkType": "Corpo a Corpo",
          "reach": "1,5 m",
          "dmg": "60",
          "dmgType": "Energia",
          "desc": "Acerto automático, alcance 1,5 m. Dano: 60 Energia e empurra até 1,5 m se Grande ou menor."
        },
        {
          "name": "Édito Flamejante (Recarga 5–6)",
          "save": "SAB CD 20",
          "dmg": "45",
          "dmgType": "Radiante",
          "desc": "Cubo de 18 m: cada criatura sofre 45 Radiante e faz TR SAB CD 20 ou fica Atordoada até o fim do próximo turno do marut."
        },
        {
          "name": "Transição Planar (3/Dia)",
          "save": "CAR CD 20",
          "desc": "Conjura Transição Planar (INT) sem componentes, ou bane criatura involuntária visível a até 18 m (TR CAR CD 20) ao Salão da Concordância em Sigil."
        }
      ],
      "lore": "Inevitável quase imparável criado por Primus para fazer cumprir à risca contratos gravados em ouro no Salão da Concordância em Sigil."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_mammon",
      "source": "ToB",
      "priority": 4,
      "name": "Mammon",
      "en": "Mammon",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "25",
      "ac": 20,
      "hp": 378,
      "hpFormula": "28d12 + 196",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 22,
        "DES": 13,
        "CON": 24,
        "INT": 23,
        "SAB": 21,
        "CAR": 26
      },
      "saves": {
        "DES": 9,
        "INT": 14,
        "SAB": 13,
        "CAR": 16
      },
      "skills": {
        "Enganação": 16,
        "Intuição": 13,
        "Percepção": 13,
        "Persuasão": 16
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno",
        "Concussão/Perfurante/Cortante (exceto prata)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 23",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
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
        },
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Carteira ou Moedas Fundidas."
        },
        {
          "name": "Carteira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 14,
          "reach": "3 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Radiante",
          "desc": "Ataque Corpo a Corpo: +14, alcance 3 m. Acerto: 19 (3d8 + 6) Concussão mais 18 (4d8) Radiante."
        },
        {
          "name": "Moedas Fundidas",
          "atkType": "À Distância",
          "atkBonus": 14,
          "range": "12/36 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "extraDmg": "4d8 Fogo",
          "desc": "Ataque à Distância: +14, alcance 12/36 m. Acerto: 16 (3d6 + 6) Concussão mais 18 (4d8) Fogo."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 24 (+16 ataque), sem componentes materiais. À vontade: Aura Mágica, Detectar Magia, Dissipar Magia, Enfeitiçar Pessoa, Esquentar Metal, Fabricar (objetos de valor). 3/dia cada: Animar Objetos, Contramagia, Convocação Instantânea, Criação, Lendas e Histórias, Teleporte. 1/dia cada: Aprisionamento (gema), Explosão Solar."
        }
      ],
      "bonusActions": [
        {
          "name": "Seu Peso em Ouro (Recarga 5–6)",
          "save": "CON CD 24",
          "desc": "Após acertar Carteira, alvo faz TR CON CD 24: falha por 5+ fica instantaneamente Petrificado em ouro maciço; falha comum fica Contido e repete TR no fim do próx. turno (ou Petrificado; Restauração Maior reverte)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Atacar",
          "cost": 1,
          "desc": "Faz um ataque de Carteira ou Moedas Fundidas."
        },
        {
          "name": "Que Chova!",
          "cost": 1,
          "desc": "Espalha ouro/joias a até 18 m: criaturas a até 18 m que vejam fazem TR SAB CD 24 ou usam Reação para mover-se até as riquezas."
        },
        {
          "name": "Bolsos Profundos (3 Ações)",
          "cost": 3,
          "desc": "Recarrega Seu Peso em Ouro."
        }
      ],
      "lairActions": [
        "Elemental de Tesouro (Iniciativa 20): anima uma pilha de tesouros como elemental de metais e gemas.",
        "Avalanche Dourada: pilhas de tesouro desmoronam sobre criatura visível, deixando-a Contida até próxima iniciativa 20 (ação FOR CD 18 liberta).",
        "Teleporte de Tesouros: teleporta-se entre duas pilhas de tesouro a até 45 m."
      ],
      "lore": "O Duque Dourado e Arquidiabo da Avareza, colosso de pele de ouro que petrifica inimigos em estátuas de ouro maciço nos Salões da Cobiça."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_parzelon",
      "source": "CC",
      "priority": 7,
      "name": "Parzelon, Rei dos Segredos",
      "en": "Parzelon, King of Secrets",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "25",
      "ac": 20,
      "hp": 391,
      "hpFormula": "29d12 + 203",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 18,
        "CON": 24,
        "INT": 26,
        "SAB": 22,
        "CAR": 18
      },
      "saves": {
        "DES": 12,
        "CON": 15,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Adestrar Animais": 14,
        "Arcanismo": 24,
        "História": 24,
        "Intimidação": 12,
        "Investigação": 16,
        "Medicina": 22,
        "Percepção": 14,
        "Persuasão": 12,
        "Religião": 24
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Psíquico"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 24",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Nove Infernos)"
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
          "name": "Aura de Medo",
          "desc": "Inimigos iniciando turno em 6 m fazem TR SAB CD 20 ou Amedrontados 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Necrótico",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante mais 14 (4d6) Necrótico."
        },
        {
          "name": "Chicote Serpentino",
          "atkType": "Corpo a Corpo",
          "atkBonus": 13,
          "reach": "3 m",
          "dmg": "4d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "desc": "Acerto: 15 (4d4 + 5) Perfurante mais 21 (6d6) Veneno."
        },
        {
          "name": "Convocar Diabo (1/Dia)",
          "desc": "Invoca 1d4 Diabos Farpados ou 1d4 Crias de Parzelon a 18 m por 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 20º, Inteligência CD 24, +16 ataque, sem materiais. Truques: Raio de Fogo, Ilusão Menor, Prestidigitação, Raio de Gelo, Toque Chocante. 1º (4)–9º (1): inclui Contramágica/Velocidade/Relâmpago, Porta Dimensional, Dominar Pessoa, Muralha de Energia, Desintegrar, Rajada Prismática, Enfrentamento Mental, Previsão."
        }
      ],
      "legendaryActions": [
        {
          "name": "Chicote Serpentino",
          "cost": 1,
          "desc": "Faz 1 ataque de Chicote Serpentino."
        },
        {
          "name": "Magia (2 Ações)",
          "cost": 2,
          "desc": "Conjura uma magia."
        },
        {
          "name": "Trompa de Nessus (3 Ações)",
          "cost": 3,
          "desc": "Cone 9 m: TR CON CD 20 ou 32 (5d12) Veneno e Incapacitado 1 min (metade sem incapacitar)."
        }
      ],
      "lore": "Arquidiabo com cabeça de leão coroado, patrono sombrio de estudiosos e casas caídas que empunha uma víbora imortal e uma trombeta de prata."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_25_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
