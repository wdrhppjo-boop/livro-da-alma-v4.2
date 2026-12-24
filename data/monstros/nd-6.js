/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 6
   Arquivo: data/monstros/nd-6.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_6_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_chasme",
      "source": "MM2024",
      "priority": 1,
      "name": "Chasme",
      "en": "Chasme",
      "size": "Grande",
      "type": "Ínfero",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d10 + 12",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 15,
        "CON": 12,
        "INT": 11,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5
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
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha um novo corpo instantaneamente no Abismo com todos os seus PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 16 (4d6 + 2) Perfurante mais 21 (6d6) Necrótico, e o PV máximo da criatura diminui pelo dano necrótico sofrido."
        }
      ],
      "bonusActions": [
        {
          "name": "Zumbido",
          "save": "CON CD 12",
          "desc": "TR CON CD 12, emanação de 9 m (demônios passam automaticamente). Falha: Inconsciente; repete o TR ao final de cada turno (encerra após 10 min, ao sofrer dano ou se alguém gastar uma ação para despejar Água Benta). Sucesso: imune por 24 horas."
        }
      ],
      "lore": "Demônios semelhantes a moscas gigantes que adormecem presas com seu zumbido e drenam sua vitalidade."
    },
    {
      "id": "mm24_young_brass_dragon",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Latão Jovem",
      "en": "Young Brass Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "6",
      "ac": 17,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 17,
        "INT": 12,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 3,
        "SAB": 3
      },
      "skills": {
        "Percepção": 6,
        "Persuasão": 5,
        "Furtividade": 3
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Dilacerar. Pode substituir dois deles por Sopro do Sono."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 15 (2d10 + 4) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "11d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 14, linha de 12 m por 1,5 m. Falha: 38 (11d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro do Sono",
          "save": "CON CD 14",
          "desc": "TR CON CD 14, cone de 9 m. Falha: Incapacitado até o fim do próximo turno, quando repete o TR. 2ª Falha: Inconsciente por 1 minuto (termina com dano ou ação para acordar)."
        }
      ],
      "lore": "Viajantes sociáveis que percorrem desertos e encruzilhadas trocando notícias entre aliados metálicos."
    },
    {
      "id": "mm24_drider",
      "source": "MM2024",
      "priority": 1,
      "name": "Drider",
      "en": "Drider",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 19,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 18,
        "INT": 13,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 10
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Élfico, Subcomum",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        },
        {
          "name": "Andarilho das Teias",
          "desc": "Ignora restrições de movimento causadas por teias e conhece a localização de qualquer criatura em contato com a mesma teia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pata Dianteira ou Rajada de Veneno em qualquer combinação."
        },
        {
          "name": "Pata Dianteira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Rajada de Veneno",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d6+3",
          "dmgType": "Veneno",
          "desc": "Ataque à Distância: +6, alcance 36 m. Acerto: 13 (3d6 + 3) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Magia da Rainha Aranha (Recarga 5–6)",
          "desc": "Lança Escuridão, Fogo das Fadas ou Teia sem componentes materiais usando Sabedoria (CD 14)."
        }
      ],
      "lore": "Caçadores híbridos de drow e aranha gigante transformados pela bênção ou punição de Lolth."
    },
    {
      "id": "mm24_galeb_duhr",
      "source": "MM2024",
      "priority": 1,
      "name": "Galeb Duhr",
      "en": "Galeb Duhr",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 123,
      "hpFormula": "13d8 + 65",
      "initBonus": 2,
      "speed": {
        "walk": 4.5,
        "roll": 9,
        "rollDownhill": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 11,
        "SAB": 12,
        "CAR": 11
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Primordial (Terran)",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Pancada de Avalanche",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Concussão. Se Grande ou menor e o galeb duhr se moveu 6 m ou mais em linha reta imediatamente antes, sofre 7 (2d6) Concussão extra e fica Caído."
        },
        {
          "name": "Animar Pedregulhos (1/Dia)",
          "desc": "Anima magicamente 1 ou 2 pedregulhos visíveis a até 18 m por 1 minuto (ou até morrer). Cada um usa o bloco de Galeb Duhr, mas com INT 1, CAR 1 e sem esta ação, agindo logo após ele."
        }
      ],
      "lore": "Seres de rocha viva longevos como montanhas que ouvem as vibrações da terra e animam pedregulhos."
    },
    {
      "id": "mm24_ghast_gravecaller",
      "source": "MM2024",
      "priority": 1,
      "name": "Lívido Chamador de Tumbas",
      "en": "Ghast Gravecaller",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 14,
        "INT": 18,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "CON": 5,
        "SAB": 5
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Abissal, Comum",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Fedor",
          "desc": "TR CON CD 13 para qualquer criatura que inicie o turno em uma emanação de 1,5 m. Falha: Envenenado até o início do próximo turno dela. Sucesso: imune por 24 horas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Necrose Horrenda. Pode substituir um deles por um ataque de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (3d6 + 3) Cortante; se não for Morto-Vivo, fica Paralisado até o fim do próximo turno dele."
        },
        {
          "name": "Necrose Horrenda",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d10+4",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 36 m. Acerto: 15 (2d10 + 4) Necrótico, e o alvo fica Amedrontado até o fim do próximo turno dele."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, sem componentes materiais. À vontade: Falar com os Mortos, Taumaturgia."
        }
      ],
      "lore": "Lívidos necromantes que conversam com cadáveres e frequentemente se passam por liches ou vampiros."
    },
    {
      "id": "mm24_azer_pyromancer",
      "source": "MM2024",
      "priority": 1,
      "name": "Piromante Azer",
      "en": "Azer Pyromancer",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 18,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 16,
        "INT": 12,
        "SAB": 18,
        "CAR": 13
      },
      "saves": {
        "CON": 6,
        "SAB": 7
      },
      "skills": {
        "Arcanismo": 4,
        "Percepção": 7
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 17",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Montanha",
        "Planos (Plano Elemental do Fogo)"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno do azer, cada criatura à escolha dele em uma emanação de 1,5 m sofre 11 (2d10) Fogo (salvo se Incapacitado)."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 3 m de raio e meia-luz por mais 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O azer realiza dois ataques de Rajada de Chamas."
        },
        {
          "name": "Rajada de Chamas",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d10+4",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 36 m. Acerto: 15 (2d10 + 4) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15), sem componentes materiais. À vontade: Elementalismo, Mãos Mágicas. 1/dia: Bola de Fogo."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão Infernal (2/Dia)",
          "desc": "Lança Repreensão Infernal em resposta ao gatilho usando Sabedoria."
        }
      ],
      "lore": "Azers conjuradores que manipulam chamas do Plano Elemental do Fogo para defender suas forjas."
    },
    {
      "id": "mm24_chimera",
      "source": "MM2024",
      "priority": 1,
      "name": "Quimera",
      "en": "Chimera",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 19,
        "INT": 3,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Entende Dracônico, mas não fala",
      "habitats": [
        "Pradaria",
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifrada, um de Mordida e um de Garra. Pode substituir o ataque de Garra por Sopro de Fogo, se disponível."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante, ou 18 (4d6 + 4) Perfurante se a quimera tiver Vantagem na jogada de ataque."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 10 (1d12 + 4) Concussão; se Médio ou menor, fica Caído."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "7d8",
          "dmgType": "Fogo",
          "desc": "TR DES CD 15, cone de 4,5 m. Falha: 31 (7d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Predadores ferozes de três cabeças (leão, carneiro e dragão vermelho) que acumulam tesouros em cavernas montanhosas."
    },
    {
      "id": "mm24_cyclops_sentry",
      "source": "MM2024",
      "priority": 1,
      "name": "Sentinela Ciclope",
      "en": "Cyclops Sentry",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 11,
        "CON": 20,
        "INT": 8,
        "SAB": 6,
        "CAR": 10
      },
      "senses": "Percepção passiva 8",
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
          "desc": "Faz dois ataques de Clava Grande ou Pedra em qualquer combinação."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "3d6+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 16 (3d6 + 6) Concussão; se Enorme ou menor, fica Caído."
        },
        {
          "name": "Pedra",
          "atkType": "À Distância",
          "atkBonus": 9,
          "range": "9/36 m",
          "dmg": "3d10+6",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +9, alcance 9/36 m. Acerto: 22 (3d10 + 6) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Previsão Limitada (Recarga 6)",
          "desc": "Gatilho: criatura visível faz uma jogada de ataque contra o ciclope. Impõe Desvantagem ao ataque e ganha Vantagem em ataques contra o alvo até o fim do próximo turno do ciclope."
        }
      ],
      "lore": "Gigantes de um só olho que guardam territórios sagrados e combatem quem desafia o destino."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_kuo_toa_archpriest",
      "source": "MM 2024",
      "priority": 1,
      "name": "Arquissacerdote Kuo-Toa",
      "en": "Kuo-toa Archpriest",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 13,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 13,
        "SAB": 16,
        "CAR": 14
      },
      "skills": {
        "Percepção": 9,
        "Religião": 4
      },
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 19",
      "languages": "Subcomum",
      "habitats": [
        "Costa",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cetro Estranho."
        },
        {
          "name": "Cetro Estranho",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "5d6+3",
          "dmgType": "Elétrico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 36 m. Acerto: 20 (5d6 + 3) Elétrico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 14), sem componentes materiais. À vontade: Detectar Magia, Taumaturgia. 1/dia cada: Onda Destrutiva, Adivinhação, Imobilizar Monstro (6º círculo), Vidência, Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Escudo da Fé (2/Dia)",
          "desc": "Lança Escudo da Fé usando Sabedoria."
        }
      ],
      "lore": "Líderes teocráticos que interpretam presságios de deuses bizarros como Blibdoolpoolp."
    },
    {
      "id": "mm24_pirate_captain",
      "source": "MM 2024",
      "priority": 1,
      "name": "Capitão Pirata",
      "en": "Pirate Captain",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 7,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "FOR": 3,
        "DES": 7,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 7,
        "Percepção": 5
      },
      "gear": [
        "Pistola",
        "Rapieira"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Implementos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rapieira ou Pistola em qualquer combinação."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante, e o pirata ganha Vantagem na próxima jogada de ataque neste turno."
        },
        {
          "name": "Pistola",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/27 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +7, alcance 9/27 m. Acerto: 15 (2d10 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Charme do Capitão",
          "save": "SAB CD 14",
          "desc": "TR SAB CD 14, criatura visível a até 9 m. Falha: Enfeitiçada até o início do próximo turno do pirata."
        }
      ],
      "reactions": [
        {
          "name": "Ripostar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +3 à CA contra o ataque; se o ataque errar, realiza um ataque de Rapieira contra o atacante se estiver no alcance."
        }
      ],
      "lore": "Comandantes carismáticos e temidos que lideram tripulações piratas sob reputações lendárias."
    },
    {
      "id": "mm24_merfolk_wavebender",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dobrador de Ondas Tritão",
      "en": "Merfolk Wavebender",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 14,
        "INT": 13,
        "SAB": 19,
        "CAR": 15
      },
      "saves": {
        "DES": 7,
        "CON": 5,
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção passiva 17",
      "languages": "Comum, Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rajada Aquática."
        },
        {
          "name": "Rajada Aquática",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "3d10+4",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou distância 18 m. Acerto: 20 (3d10 + 4) Frio; se Grande ou menor, fica Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15), sem componentes materiais. À vontade: Elementalismo, Luz. 1/dia cada: Controlar Água, Criar ou Destruir Água."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão Aquática",
          "save": "FOR CD 15",
          "dmg": "4d6",
          "dmgType": "Frio",
          "desc": "Gatilho: um inimigo visível entra em um espaço a até 1,5 m. TR FOR CD 15: 14 (4d6) Frio; se Grande ou menor, empurrado até 9 m para longe."
        }
      ],
      "lore": "Magos marinhos que dobram correntes, tempestades e ondas em defesa dos oceanos."
    },
    {
      "id": "mm24_performer_maestro",
      "source": "MM 2024",
      "priority": 1,
      "name": "Maestro Artista",
      "en": "Performer Maestro",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 18,
      "hp": 110,
      "hpFormula": "17d8 + 34",
      "initBonus": 8,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 14,
        "INT": 13,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 7,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 10,
        "Atletismo": 4,
        "Percepção": 5,
        "Atuação": 10,
        "Furtividade": 7
      },
      "gear": [
        "Rapieira"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rapieira."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Canção Sedutora",
          "save": "SAB CD 15",
          "dmg": "3d10+4",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 15, esfera de 6 m de raio a até 36 m. Falha: 20 (3d10 + 4) Psíquico e fica Enfeitiçado até o fim do próximo turno do artista. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15), sem componentes materiais. À vontade: Ilusão Menor, Prestidigitação. 1/dia: Riso Histérico de Tasha (3º círculo)."
        }
      ],
      "lore": "Atrações principais de grandes teatros e cortes reais que entrelaçam charme mágico às suas apresentações."
    },
    {
      "id": "mm24_mage",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mago",
      "en": "Mage",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Mago",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "acNote": "Armadura Arcana",
      "hp": 81,
      "hpFormula": "18d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 6,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6,
        "Percepção": 4
      },
      "gear": [
        "Varinha"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum mais três outros idiomas",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Rajada Arcana."
        },
        {
          "name": "Rajada Arcana",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d8+3",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 36 m. Acerto: 16 (3d8 + 3) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 14). À vontade: Detectar Magia, Luz, Armadura Arcana (incluída na CA), Mãos Mágicas, Prestidigitação. 2/dia cada: Bola de Fogo (4º círculo), Invisibilidade. 1/dia cada: Cone de Frio, Voo."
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
      "lore": "Eruditos e conjuradores experientes dedicados à pesquisa mística, à guerra arcana ou ao conselho de governantes."
    },
    {
      "id": "mm24_medusa",
      "source": "MM 2024",
      "priority": 1,
      "name": "Medusa",
      "en": "Medusa",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 127,
      "hpFormula": "17d8 + 51",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 16,
        "INT": 12,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 4,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 45 m; Percepção passiva 14",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e um de Cabelo de Serpentes, ou três ataques de Raio Venenoso."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Cabelo de Serpentes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 14 (4d6) Veneno."
        },
        {
          "name": "Raio Venenoso",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45 m",
          "dmg": "2d8+2",
          "dmgType": "Veneno",
          "desc": "Ataque à Distância: +5, alcance 45 m. Acerto: 11 (2d8 + 2) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Petrificante (Recarga 5–6)",
          "save": "CON CD 13",
          "desc": "TR CON CD 13, cone de 9 m (a medusa também faz o TR se vir seu reflexo no cone). 1ª Falha: Contido (repete TR ao fim do próximo turno). 2ª Falha: Petrificado."
        }
      ],
      "lore": "Reclusas de cabelos serpentinos cujo olhar petrifica intrusos em jardins de estátuas."
    },
    {
      "id": "mm24_invisible_stalker",
      "source": "MM 2024",
      "priority": 1,
      "name": "Perseguidor Invisível",
      "en": "Invisible Stalker",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 97,
      "hpFormula": "13d10 + 26",
      "initBonus": 7,
      "speed": {
        "walk": 15,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 14,
        "INT": 10,
        "SAB": 15,
        "CAR": 11
      },
      "skills": {
        "Percepção": 8,
        "Furtividade": 10
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 18",
      "languages": "Comum, Primordial (Auran)",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar",
          "desc": "Pode entrar e parar no espaço de inimigos e atravessar espaços de até 2,5 cm sem movimento extra."
        },
        {
          "name": "Invisibilidade",
          "desc": "Tem a condição Invisível."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Golpe de Vento. Pode substituir um deles por Vórtice."
        },
        {
          "name": "Golpe de Vento",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Energia."
        },
        {
          "name": "Vórtice",
          "save": "CON CD 14",
          "dmg": "1d8+3",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 14, criatura Grande ou menor no espaço do perseguidor. Falha: 7 (1d8 + 3) Trovejante e fica Agarrada (CD 13 para escapar); enquanto Agarrada, não pode lançar magias com componente verbal e sofre 7 (2d6) Trovejante no início de cada turno do perseguidor."
        }
      ],
      "lore": "Espíritos do ar sem corpo conjurados por arcanistas para atuar como assassinos e ladrões implacáveis."
    },
    {
      "id": "mm24_hobgoblin_warlord",
      "source": "MM 2024",
      "priority": 1,
      "name": "Senhor da Guerra Hobgoblin",
      "en": "Hobgoblin Warlord",
      "size": "Médio",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 20,
      "acNote": "Armadura de Placas, Escudo",
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 14,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "INT": 5,
        "SAB": 3,
        "CAR": 5
      },
      "gear": [
        "Azagaias (9)",
        "Espada Longa",
        "Armadura de Placas",
        "Escudo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Goblin",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Planos (Acheron)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Aura de Autoridade",
          "desc": "Enquanto em uma emanação de 9 m ao redor do hobgoblin (salvo se Incapacitado), o hobgoblin e seus aliados têm Vantagem em jogadas de ataque e testes de resistência."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Azagaia ou Espada Longa em qualquer combinação."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 9/36 m. Acerto: 10 (2d6 + 3) Perfurante, e o deslocamento do alvo diminui em 3 m até o início do próximo turno do hobgoblin."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 12 (2d8 + 3) Cortante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por ataque corpo a corpo enquanto empunha uma arma. Adiciona +3 à CA contra aquele ataque."
        }
      ],
      "lore": "Generais veteranos que conduzem exércitos inteiros em campanhas de conquista sob a bandeira de Maglubiyet."
    },
    {
      "id": "mm24_githzerai_zerth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Zerth Githzerai",
      "en": "Githzerai Zerth",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 7,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 15,
        "INT": 16,
        "SAB": 17,
        "CAR": 12
      },
      "saves": {
        "FOR": 4,
        "DES": 7,
        "INT": 6,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 6,
        "Intuição": 6,
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Comum, Gith",
      "habitats": [
        "Planos (Limbo)"
      ],
      "treasure": "Arcana, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Psiônico."
        },
        {
          "name": "Golpe Psiônico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão mais 13 (3d8) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 14), sem componentes. À vontade: Mãos Mágicas (invisível). 1/dia cada: Assassino Fantasmagórico (6º círculo), Viagem Planar, Ver o Invisível."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Psiônico (2/Dia)",
          "desc": "Lança Salto sem componentes usando Sabedoria."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Psiônica (2/Dia)",
          "desc": "Lança Queda Suave ou Escudo Arcano em resposta ao gatilho, sem componentes, usando Sabedoria."
        }
      ],
      "lore": "Mestres psiônicos githzerai que protegem mosteiros no Limbo e transitam pelos planos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_young_white_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Branco Jovem",
      "en": "Young White Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 123,
      "hpFormula": "13d10 + 52",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "fly": 24,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "DES": 3,
        "SAB": 3
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 3
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Caminhar no Gelo",
          "desc": "Move-se e escala superfícies geladas sem testes; terreno difícil de gelo ou neve não custa movimento extra."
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
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 9 (2d4 + 4) Cortante mais 2 (1d4) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "9d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 15, cone de 9 m. Falha: 40 (9d8) Frio (metade em sucesso)."
        }
      ],
      "lore": "Predadores territoriais das geleiras que defendem ferozmente seus campos de caça."
    },
    {
      "id": "mm24_satyr_revelmaster",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mestre da Folia Sátiro",
      "en": "Satyr Revelmaster",
      "size": "Médio",
      "type": "Fada",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 82,
      "hpFormula": "15d8 + 15",
      "initBonus": 7,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 12,
        "INT": 12,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "DES": 7,
        "SAB": 5
      },
      "skills": {
        "Acrobacia": 7,
        "Percepção": 5,
        "Atuação": 9
      },
      "senses": "Percepção passiva 15",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Pirueta."
        },
        {
          "name": "Pirueta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão, e o alvo fica Enfeitiçado até o início do próximo turno do sátiro."
        },
        {
          "name": "Melodia Feérica (Recarga 4–6)",
          "save": "SAB CD 14",
          "desc": "TR SAB CD 14, cada inimigo em emanação de 18 m. Escolhe Encantadora (Enfeitiçado e Incapacitado por 1 min, dança no lugar usando todo movimento; termina ao sofrer dano) ou Aterrorizante (10 [2d6 + 3] Psíquico e Amedrontado por 1 min; termina ao fim de turno fora de linha de visão)."
        }
      ],
      "lore": "Músicos feéricos cuja melodia mágica faz multidões dançarem sem controle ou fugirem em pânico."
    },
    {
      "id": "mm24_vrock",
      "source": "MM 2024",
      "priority": 1,
      "name": "Vrock",
      "en": "Vrock",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 152,
      "hpFormula": "16d10 + 64",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 18,
        "INT": 8,
        "SAB": 13,
        "CAR": 8
      },
      "saves": {
        "DES": 5,
        "SAB": 4,
        "CAR": 2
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rasgar."
        },
        {
          "name": "Rasgar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Esporos (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "1d10",
          "dmgType": "Veneno",
          "desc": "TR CON CD 15, emanação de 6 m. Falha: Envenenado e sofre 5 (1d10) Veneno no início de cada turno (repete TR ao fim de cada turno; despejar Água Benta encerra imediatamente)."
        },
        {
          "name": "Guincho Atordoante (1/Dia)",
          "save": "CON CD 15",
          "dmg": "3d6",
          "dmgType": "Trovejante",
          "desc": "TR CON CD 15, emanação de 6 m (demônios passam automaticamente). Falha: 10 (3d6) Trovejante e Atordoado até o fim do próximo turno do vrock."
        }
      ],
      "lore": "Demônios abutres que planam do Abismo espalhando esporos tóxicos e guinchos ensurdecedores."
    },
    {
      "id": "mm24_wyvern",
      "source": "MM 2024",
      "priority": 1,
      "name": "Wyvern",
      "en": "Wyvern",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 14,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "7d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 11 (2d6 + 4) Perfurante mais 24 (7d6) Veneno, e o alvo fica Envenenado até o início do próximo turno do wyvern."
        }
      ],
      "lore": "Predadores dracônicos territoriais armados com um ferrão caudal carregado de peçonha mortal."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_squid",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lula Gigante",
      "en": "Giant Squid",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 12,
      "hp": 120,
      "hpFormula": "16d12 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 24
      },
      "attrs": {
        "FOR": 23,
        "DES": 14,
        "CON": 12,
        "INT": 5,
        "SAB": 11,
        "CAR": 4
      },
      "saves": {
        "FOR": 9,
        "DES": 5
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Tentáculo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "4d10+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 28 (4d10 + 6) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "4,5 m",
          "dmg": "3d8+6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +9, alcance 4,5 m. Acerto: 19 (3d8 + 6) Concussão; se Enorme ou menor, fica Agarrado (CD 16 para escapar) por um de dois tentáculos e pode ser puxado até 3 m em linha reta."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Tinta (1/Dia)",
          "desc": "Gatilho: sofre dano debaixo d'água. Libera nuvem de tinta em cubo de 4,5 m (escuridão densa por 1 min) e nada até seu deslocamento de natação."
        }
      ],
      "lore": "Predador abissal gigantesco que arrasta presas com longos tentáculos e foge em nuvens de tinta."
    },
    {
      "id": "mm24_mammoth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mamute",
      "en": "Mammoth",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 13,
      "hp": 126,
      "hpFormula": "11d12 + 55",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 24,
        "DES": 9,
        "CON": 21,
        "INT": 3,
        "SAB": 11,
        "CAR": 6
      },
      "saves": {
        "FOR": 10,
        "CON": 8
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chifrada."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "3 m",
          "dmg": "2d10+7",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +10, alcance 3 m. Acerto: 18 (2d10 + 7) Perfurante; se Enorme ou menor e o mamute se moveu 6 m+ em linha reta antes, fica Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Pisotear",
          "save": "DES CD 18",
          "dmg": "4d10+7",
          "dmgType": "Concussão",
          "desc": "TR DES CD 18, criatura Caída a até 1,5 m. Falha: 29 (4d10 + 7) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Paquiderme peludo colossal da tundra ártica dotado de presas recurvas gigantescas."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_white_abishai",
      "source": "MPMM",
      "priority": 2,
      "name": "Abishai Branco",
      "en": "White Abishai",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 18,
        "INT": 11,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "FOR": 6,
        "CON": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Dracônico, Infernal, Telepatia 36 m",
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
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Imprudente",
          "desc": "No início do turno, pode ganhar Vantagem em ataques corpo a corpo neste turno, mas ataques contra ele têm Vantagem até seu próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garra e um de Espada Longa."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d8 + 3) Energia, ou 8 (1d10 + 3) com duas mãos."
        }
      ],
      "reactions": [
        {
          "name": "Represália Violenta",
          "desc": "Ao sofrer dano, faz uma Mordida contra criatura aleatória a 1,5 m (ou move metade do deslocamento rumo a um inimigo sem provocar ataques de oportunidade)."
        }
      ],
      "lore": "Diabo dracônico furioso e destemido que forma a linha de frente das legiões de Tiamat."
    },
    {
      "id": "mpmm_mouth_of_grolantor",
      "source": "MPMM",
      "priority": 2,
      "name": "Boca de Grolantor",
      "en": "Mouth of Grolantor",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "Gigante da Colina",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 105,
      "hpFormula": "10d12 + 40",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 5,
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 1
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Gigante",
      "habitats": [
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Boca do Caos",
          "desc": "Imune a Confusão; move-se todo turno rumo à criatura/comida mais próxima e rola 1d10: 1–3 faz 3 Punhos em alvo aleatório (ou ganha Vantagem até fim do próx. turno); 4–5 faz 1 Punho em cada criatura ao alcance (ou em si mesmo); 6–7 faz 1 Mordida (ou fica Atordoado); 8–10 faz 1 Mordida e 2 Punhos (ou ganha Vantagem)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (3d6 + 5) Perfurante e o gigante recupera PV iguais ao dano causado."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 18 (3d8 + 5) Concussão."
        }
      ],
      "lore": "Gigante da colina levado à loucura pela fome sagrada de Grolantor, mantido acorrentado até ser solto em batalha."
    },
    {
      "id": "mpmm_bodak",
      "source": "MPMM",
      "priority": 2,
      "name": "Bodak",
      "en": "Bodak",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 15,
        "INT": 7,
        "SAB": 12,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Abissal e os idiomas que sabia em vida",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Encarada Mortal",
          "desc": "Criatura que inicie turno a até 9 m vendo os olhos do bodak faz TR CON CD 13: falha por 5+ cai a 0 PV (se não imune a Amedrontado); falha normal sofre 16 (3d10) Psíquico (pode desviar o olhar e atacar com Desvantagem)."
        },
        {
          "name": "Hipersensibilidade à Luz Solar",
          "desc": "Sofre 5 Radiante se iniciar turno sob luz solar; Desvantagem em ataques e testes sob luz solar."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão mais 9 (2d8) Necrótico."
        },
        {
          "name": "Encarada Atrofiante",
          "save": "CON CD 13",
          "dmg": "4d10",
          "dmgType": "Necrótico",
          "desc": "Criatura visível a até 18 m: TR CON CD 13 ou 22 (4d10) Necrótico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Aura de Aniquilação",
          "desc": "Ativa/desativa aura de 9 m: criaturas (exceto Mortos-Vivos e Corruptores) que terminem o turno na área sofrem 5 Necrótico."
        }
      ],
      "lore": "Carcaça sem alma de um devoto de Orcus cujo olhar letal e aura necrótica drenam a vida ao redor."
    },
    {
      "id": "mpmm_warlock_of_the_great_old_one",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo d'O Grande Antigo",
      "en": "Warlock of the Great Old One",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 13,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 15,
        "INT": 12,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Quaisquer dois idiomas, Telepatia 9 m",
      "habitats": [
        "Ártico",
        "Colina",
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Aura Sussurrante",
          "desc": "No início de seu turno, criaturas à escolha a até 3 m fazem TR SAB CD 15 ou sofrem 10 (3d6) Psíquico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Psíquico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 10 (3d6) Psíquico."
        },
        {
          "name": "Vazio Uivante",
          "save": "SAB CD 15",
          "dmg": "2d8",
          "dmgType": "Psíquico",
          "desc": "Cubo de 6 m a até 18 m: TR SAB CD 15 ou 9 (2d8) Psíquico e Amedrontado até o início do próximo turno do bruxo (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15. À vontade: Armadura Arcana (pessoal — CA 16), Detectar Magia, Falar com Mortos, Ilusão Menor, Levitação, Mãos Mágicas, Orientação, Prestidigitação Arcana. 1/dia cada: Detectar Pensamentos, Portais Arcanos, Visão da Verdade."
        }
      ],
      "lore": "Bruxo que forjou pacto com entidades alienígenas de além das estrelas, cercado por sussurros enlouquecedores."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_duergar_warlord",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Senhor da Guerra",
      "en": "Duergar Warlord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 20,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 17,
        "INT": 12,
        "SAB": 12,
        "CAR": 14
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resiliência Duergar",
          "desc": "Vantagem em salvaguardas contra magias e contra as condições Enfeitiçado, Paralisado e Envenenado."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Martelo Sintonizado Psiquicamente ou Azagaia e usa Chamado ao Ataque."
        },
        {
          "name": "Martelo Sintonizado Psiquicamente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "extraDmg": "1d10 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (1d10 + 4) ou 15 (2d10 + 4) Concussão (sob Aumentar) mais 5 (1d10) Psíquico."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 9/36 m. Acerto: 7 (1d6 + 4) Perfurante, ou 11 (2d6 + 4) sob Aumentar."
        },
        {
          "name": "Chamado ao Ataque",
          "desc": "Até três aliados a até 36 m que o ouçam usam Reação para fazer um ataque com arma."
        },
        {
          "name": "Invisibilidade (Recarga 4–6)",
          "desc": "Fica Invisível por até 1 h (concentração) ou até atacar ou forçar salvaguarda."
        }
      ],
      "bonusActions": [
        {
          "name": "Aumentar (Recarga DC/DL)",
          "desc": "Por 1 min, fica Grande, dobra os dados de dano em ataques de arma baseados em Força e tem Vantagem em testes e salvaguardas de Força."
        }
      ],
      "reactions": [
        {
          "name": "Instrução Flagelante",
          "desc": "Quando aliado visível rola d20, pode somar 1d6 ao resultado aceitando sofrer 3 (1d6) Psíquico."
        }
      ],
      "lore": "Comandante impiedoso que usa picos de dor psiônica para extrair o máximo de seus guerreiros."
    },
    {
      "id": "mpmm_gauth",
      "source": "MPMM",
      "priority": 2,
      "name": "Gauth",
      "en": "Gauth",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Observador",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 16,
        "INT": 15,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "INT": 5,
        "SAB": 5,
        "CAR": 4
      },
      "skills": {
        "Percepção": 5
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Dialeto Obscuro, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Olhar Atordoante",
          "desc": "Criatura que inicie turno a até 9 m vendo seu olho central faz TR SAB CD 14 ou fica Atordoada até o início do próximo turno (pode desviar o olhar)."
        },
        {
          "name": "Espasmo da Morte",
          "desc": "Ao morrer, explode em 3 m: TR DES CD 14 ou 13 (3d8) Energia (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 9 (2d8) Perfurante."
        },
        {
          "name": "Raios Oculares",
          "desc": "Dispara 3 raios aleatórios distintos (1–6) em 1 a 3 alvos visíveis a até 36 m (CD 14): 1 Devorador de Magia (DES: suprime item mágico até próx. turno e drena 1d4 cargas); 2 Enervação (CON: 18 [4d8] Necrótico, metade em sucesso); 3 Fogo (DES: 22 [4d10] Fogo); 4 Paralisante (CON: Paralisado 1 min); 5 Empurrador (FOR: empurra 4,5 m e reduz desloc. à metade); 6 Sono (SAB: Inconsciente 1 min)."
        }
      ],
      "lore": "Parente tirânico do observador que se alimenta drenando a magia de itens encantados."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_conjurer_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Conjurador",
      "en": "Conjurer Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 12,
      "hp": 58,
      "hpFormula": "13d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 11,
        "INT": 17,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "INT": 6,
        "SAB": 4
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer quatro idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Explosão Arcana."
        },
        {
          "name": "Explosão Arcana",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "3d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 36 m. Acerto: 19 (3d10 + 3) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14. À vontade: Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana. 2/dia cada: Armadura Arcana (CA 15), Bola de Fogo, Servo Invisível. 1/dia cada: Nuvem Fétida, Teia, Voo."
        }
      ],
      "bonusActions": [
        {
          "name": "Transporte Benigno (Recarga 4–6)",
          "desc": "Teleporta-se até 9 m para espaço desocupado ou troca de lugar com criatura voluntária Pequena ou Média."
        },
        {
          "name": "Invocar Elemental (1/Dia)",
          "desc": "Convoca um Elemental (Ar, Terra, Fogo ou Água) obediente a até 18 m por 1 hora."
        }
      ],
      "lore": "Mestre da convocação planar e do teleporte capaz de chamar elementais em segundos."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_annis_hag",
      "source": "MPMM",
      "priority": 2,
      "name": "Megera Annis",
      "en": "Annis Hag",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 12,
        "CON": 14,
        "INT": 13,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 5
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Gigante, Silvestre",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Arcano",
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
          "dmg": "3d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (3d6 + 5) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (3d6 + 5) Cortante."
        },
        {
          "name": "Abraço Esmagador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "9d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 36 (9d6 + 5) Concussão; alvo Grande ou menor fica Agarrado (CD 15) e sofre 36 (9d6 + 5) Concussão no início de cada turno da megera (não ataca enquanto agarra)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13. 3/dia cada: Disfarçar-se (incluindo Humanoide Médio), Névoa Obscurecente."
        }
      ],
      "lore": "A maior e mais brutal das megeras (ND 8 em laia), que presenteia crianças com símbolos de ferro sussurrantes para corrompê-las e esmaga inimigos em abraços mortais."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_angatra",
      "source": "ToB",
      "priority": 4,
      "name": "Angatra",
      "en": "Angatra",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 85,
      "hpFormula": "10d8 + 40",
      "initBonus": 5,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 18,
        "INT": 8,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Floresta",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Olhar Agonizante",
          "desc": "Criatura que inicie turno a até 9 m vendo seus olhos faz TR CAR CD 13 ou fica Vulnerável a todos os tipos de dano até o fim do próximo turno (pode desviar o olhar)."
        },
        {
          "name": "Fúria Ancestral",
          "desc": "Vantagem em ataques contra descendentes de sua tribo (que têm Desvantagem em TR contra ele)."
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
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 10 (2d4 + 5) Perfurante; TR CON CD 15 ou Paralisado pela dor até o fim do próximo turno."
        }
      ],
      "lore": "Espírito ancestral furioso de um transgressor tribal que rasga suas mortalhas para caçar seus descendentes negligentes."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_chezinique",
      "source": "ToB",
      "priority": 4,
      "name": "Chezinique",
      "en": "Chezinique",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 153,
      "hpFormula": "18d6 + 72",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 18,
        "INT": 15,
        "SAB": 16,
        "CAR": 16
      },
      "saves": {
        "FOR": 10,
        "CON": 10
      },
      "conditionImmunities": [
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Darakhul, Élfico",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Picareta de Guerra ou dois de Besta de Mão."
        },
        {
          "name": "Picareta de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 9/36 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14 (+6 ataque), sem componentes materiais. À vontade: Detectar o Bem e o Mal, Escuridão, Fogo das Fadas, Invisibilidade*, Luzes Dançantes, Mãos Mágicas, Raio de Gelo, Voo* (*com gorro sumidouro). 5/dia cada: Imagem Silenciosa, Mísseis Mágicos, Raio do Enfraquecimento. 3/dia cada: Gargalhada Nefasta, Localizar Objeto, Teia. 1/dia cada: Dissipar Magia, Dominar Pessoa, Imobilizar Pessoa."
        }
      ],
      "lore": "Feérico anão corrompido que assombra minas alagadas usando um gorro mágico de voo/invisibilidade e barba arcana."
    },
    {
      "id": "tob_apau_perape",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio Pergorila Gorau",
      "en": "Apau Perape Demon",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 18,
        "CON": 19,
        "INT": 10,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "DES": 7,
        "CON": 7,
        "SAB": 4
      },
      "skills": {
        "Intimidação": 5,
        "Furtividade": 7,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Elétrico",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Abissal, Gorila, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ícor Infectado",
          "desc": "Ao sofrer Cortante/Perfurante, espirra sangue em linha de 3 m: 1ª criatura faz TR CON CD 15 ou contrai Ícor de Mechuiti (Envenenada; perde 5 [2d4] PV máx. por dia até passar no TR)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. 1/dia cada: Medo, Muralha de Fogo."
        }
      ],
      "lore": "Gorila demoníaco incendiário devotado a Mechuiti cujo sangue cáustico espirra transmitindo doença mortal."
    },
    {
      "id": "tob_fate_eater",
      "source": "ToB",
      "priority": 4,
      "name": "Devorador de Sina",
      "en": "Fate Eater",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 182,
      "hpFormula": "28d8 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 14,
        "INT": 18,
        "SAB": 16,
        "CAR": 9
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7,
        "Intuição": 6,
        "Religião": 7
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 13",
      "languages": "Telepatia 30 m",
      "habitats": [
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Carne Visionária",
          "desc": "Comer sua carne exige TR CON CD 15: sucesso concede Presságio; falha vomita sangue e falha na próxima salvaguarda em combate."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "5d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Necrótico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 26 (5d8 + 4) Cortante mais 11 (2d10) Necrótico; em crítico, Mordida Espectral (TR CAR CD 15 ou altera permanentemente o destino do alvo em 1d6: Confusão, deslocamento aleatório, troca perícia, perde característica de classe, -1 atributo ou PV atuais viram PV máx.)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15, sem componentes materiais. 1/dia cada: Piscar, Terreno Alucinatório."
        }
      ],
      "lore": "Centopeia translúcida violeta que infesta planos distantes devorando os fios do destino das Parcas."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_crystalline_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo Cristalino",
      "en": "Crystalline Devil",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 18,
        "INT": 14,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Enganação": 8,
        "Intuição": 4
      },
      "resistances": [
        "Ácido",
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Celestial, Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Qualquer",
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
          "name": "Ataque Furtivo (1/Turno)",
          "desc": "+7 (2d6) de dano quando tem Vantagem ou aliado adjacente ao alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras."
        },
        {
          "name": "Piropo Traidor",
          "desc": "Transforma-se em joia indestrutível (500 PO) consciente dos arredores; na forma de gema conjura Comando (2/dia) e Sugestão (1/dia, CAR CD 13)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Jato Cristalino (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "7d4",
          "dmgType": "Perfurante",
          "desc": "Cone de 4,5 m: TR DES CD 15 ou 17 (7d4) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Servo de Mammon cravejado de gemas que se disfarça de pedra preciosa de 500 PO para semear traição em grupos de aventureiros."
    },
    {
      "id": "tob_salt_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo do Sal",
      "en": "Salt Devil",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 13,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 18,
        "INT": 13,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 4,
        "CON": 7,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Celestial, Comum, Gnoll, Infernal, Telepatia 36 m",
      "habitats": [
        "Deserto",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Necrótico",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante + criatura viva sofre 5 (1d10) Necrótico (TR CON CD 15 metade; Plantas/Gosmas/aquáticos têm Desv.; falha por 5+ impõe +1 nível de exaustão)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Escuridão. 1/dia cada: Moléstia, Teleporte."
        }
      ],
      "lore": "Escravagista incrustado de cristais de sal a serviço de Mammon que envenena oásis e desidrata vítimas em minas desérticas."
    },
    {
      "id": "tob_frost_maiden",
      "source": "ToB",
      "priority": 4,
      "name": "Donzela Gélida",
      "en": "Frost Maiden",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 15,
        "INT": 19,
        "SAB": 13,
        "CAR": 23
      },
      "saves": {
        "CON": 5,
        "CAR": 9
      },
      "skills": {
        "Enganação": 9,
        "Furtividade": 6,
        "Persuasão": 9
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Gigante, Silvestre",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Presença Arrepiante",
          "desc": "Apaga chamas pequenas, congela água e dissipa proteções contra frio; 10 min a 4,5 m exige TR CON CD 15 contra frio severo."
        },
        {
          "name": "Olhos Frios / Andar no Gelo",
          "desc": "Enxerga perfeitamente em nevascas e ignora terreno difícil de gelo e neve."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga de Gelo."
        },
        {
          "name": "Adaga de Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 3) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Forma de Turbilhão",
          "desc": "Assume forma de Elemental do Ar causando dano de Frio em vez de Concussão (ação para reverter)."
        },
        {
          "name": "Abraço Gelado",
          "save": "FOR CD 17",
          "desc": "Restringe inimigos com gelo e neve como Emaranhar (CD 17)."
        },
        {
          "name": "Beijo do Coração Congelado",
          "desc": "Beija alvo voluntário: dominado (máx. 3 servos), alinhamento vira Leal e Mau e ganha imunidade a Frio (Dissipar Magia CD 17, Restauração Maior ou beijo de amor verdadeiro encerram)."
        },
        {
          "name": "Explosão Cegante de Neve",
          "save": "CAR CD 17",
          "desc": "Em ambiente nevado, criaturas a até 9 m (não imunes a Frio) fazem TR CAR CD 17 ou ficam Cegas por 1 hora."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 17. À vontade: Detectar Magia, Luz, Mãos Mágicas, Prestidigitação Arcana, Resistência, Toque Necrótico. 5/dia cada: Medo, Névoa Obscurecente, Passo Nebuloso. 3/dia cada: Alterar-se, Nevasca, Proteção contra Energia. 1/dia: Tempestade Glacial."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade na Neve",
          "desc": "Em ambientes nevados, fica Invisível."
        }
      ],
      "lore": "Filha solitária de seres do inverno eterno que busca afeto desesperadamente, mas congela os corações de quem a beija."
    },
    {
      "id": "tob_young_mithral_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão de Mitral Jovem",
      "en": "Young Mithral Dragon",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 92,
      "hpFormula": "16d8 + 20",
      "initBonus": 6,
      "speed": {
        "walk": 15,
        "fly": 18
      },
      "attrs": {
        "FOR": 13,
        "DES": 22,
        "CON": 13,
        "INT": 14,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "DES": 9,
        "CON": 4,
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 6,
        "Intuição": 5,
        "Percepção": 5,
        "Persuasão": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Celestial, Comum, Dracônico, Primordial",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 14 (2d10 + 3) Cortante + hemorragia cumulativa de 3 PV/turno por 6 rodadas."
        },
        {
          "name": "Arma de Sopro (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Linha de 15 m × 1,5 m: TR DES CD 12 ou 21 (6d6) Cortante mágico (metade em sucesso) + 5 PV/turno de hemorragia por 6 rodadas."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, sem componentes materiais. À vontade: Línguas. 3/dia: Aprimorar Atributo."
        }
      ],
      "lore": "Dragão de mitral jovem e cobiçoso que saqueia tesouros antes de atingir a serenidade da maturidade."
    },
    {
      "id": "tob_young_wind_dragon",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Ventos Jovem",
      "en": "Young Wind Dragon",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 150,
      "hpFormula": "16d10 + 62",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 27
      },
      "attrs": {
        "FOR": 20,
        "DES": 19,
        "CON": 18,
        "INT": 14,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 7,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 7
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Contido",
        "Enfeitiçado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Dracônico, Primordial",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Visão na Neblina",
          "desc": "Enxerga normalmente através de névoas, brumas, nuvens e vendavais."
        },
        {
          "name": "Incontrolável",
          "desc": "Ignora terreno difícil e penalidades subaquáticas; deslocamento não pode ser reduzido por magia; imune a Contido e escapa de contenções não mágicas gastando 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Cortante."
        },
        {
          "name": "Sopro de Vendaval (Recarga 5–6)",
          "save": "FOR CD 16",
          "dmg": "2d10",
          "dmgType": "Concussão",
          "desc": "Cone de 9 m: TR FOR CD 16 ou 11 (2d10) Concussão, empurrado 7,5 m e Caído (sucesso metade e Caído sem empurrar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Queda Suave."
        }
      ],
      "lore": "Dragão dos ventos jovem e incontrolável que varre inimigos de penhascos com rajadas violentas."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_weeping_treant",
      "source": "ToB",
      "priority": 4,
      "name": "Ent Lamurioso",
      "en": "Weeping Treant",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 105,
      "hpFormula": "10d12 + 40",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 18,
        "INT": 12,
        "SAB": 16,
        "CAR": 11
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        },
        {
          "name": "Dialeto Arbóreo",
          "desc": "Conversa com plantas, que tendem a ser amigáveis."
        },
        {
          "name": "Lágrimas Ácidas",
          "desc": "Atacá-lo a até 1,5 m exige TR DES CD 15 ou sofre 6 (1d12) Ácido imediatamente e no início de cada turno por até 3 turnos (ação limpa)."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/55 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +8, alcance 18/55 m. Acerto: 21 (3d10 + 5) Concussão."
        }
      ],
      "lore": "Guardião nodoso de florestas sombrias cujo tronco negro chora continuamente lágrimas de seiva ácida corrosiva."
    },
    {
      "id": "tob_fext",
      "source": "ToB",
      "priority": 4,
      "name": "Fext",
      "en": "Fext",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 17,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 14,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Todos os idiomas falados por seu patrono",
      "habitats": [
        "Urbano",
        "Subterrâneo"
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
          "name": "Bênção do Patrono",
          "desc": "CA = 10 + CAR + DES do patrono (já incluído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou à distância."
        },
        {
          "name": "Lâmina Sobrenatural",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "extraDmg": "3d10 Energia",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante mais 16 (3d10) Energia."
        },
        {
          "name": "Fúria Sobrenatural",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18/60 m",
          "dmg": "4d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +6, alcance 18/60 m. Acerto: 25 (4d10 + 3) Energia."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Danação. 3/dia cada: Contramagia, Forma Gasosa, Medo. 1/dia cada: Imobilizar Monstro, Visão da Verdade."
        }
      ],
      "lore": "Antigo bruxo transformado em executor morto-vivo totalmente escravizado à vontade e aos olhos de seu patrono."
    },
    {
      "id": "tob_shadow_fey_duelist",
      "source": "ToB",
      "priority": 4,
      "name": "Feérico das Sombras Duelista",
      "en": "Shadow Fey Duelist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 20,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 8,
        "CON": 5,
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 6,
        "Furtividade": 8,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Umbralês",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em TR contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 3/dia: Passo Nebuloso (apenas em sombras, meia-luz ou escuridão)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajando na Escuridão",
          "desc": "Vantagem em Arcanismo para identificar estradas de sombras, magias ou itens de sombra."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rapieira e, se portando adaga, um ataque de Adaga."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d4 + 5) Perfurante; TR CON CD 15 ou Envenenado 1 h (repete TR ao fim do turno)."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Adiciona +3 à CA contra um ataque corpo a corpo que o atingiria."
        }
      ],
      "lore": "Campeão e guarda-costas nobre dos feéricos das sombras mestre de lâminas envenenadas."
    },
    {
      "id": "tob_wolf_spirit_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Espíritos de Lobo",
      "en": "Wolf Spirit Swarm",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "Enxame de Médios",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 97,
      "hpFormula": "15d10 + 15",
      "initBonus": 3,
      "speed": {
        "walk": 15,
        "fly": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "FOR": 5,
        "DES": 6
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 3
      },
      "resistances": [
        "Necrótico",
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado",
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Velocidade Sobre a Neve",
          "desc": "Ignora terreno difícil causado por neve ou gelo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Perdição Gélida (se disponível) e faz três ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Perfurante mais 3 (1d6) Frio (alvo fica Caído em crítico)."
        },
        {
          "name": "Perdição Gélida (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "4d10",
          "dmgType": "Frio",
          "desc": "Criaturas a até 1,5 m: TR CON CD 14 ou 22 (4d10) Frio, +1 nível de exaustão e Amedrontadas até próx. turno (metade sem efeitos em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Uivo de Gelar o Sangue (1º Turno)",
          "save": "CAR CD 12",
          "desc": "Criaturas a até 90 m que ouçam fazem TR CAR CD 12 ou ficam Amedrontadas até o próximo turno."
        }
      ],
      "lore": "Alcateia fantasmagórica de lobos mortos de frio que desliza sobre a neve como névoa verde uivante."
    },
    {
      "id": "tob_gbahali",
      "source": "ToB",
      "priority": 4,
      "name": "Gbahali (Postosuchus)",
      "en": "Gbahali (Postosuchus)",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 19,
        "INT": 2,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 8,
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Carapaça Camaleônica",
          "desc": "Vantagem em Furtividade; se mover até metade do deslocamento, ataques contra ele têm Desvantagem até seu próximo turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 24 (3d12 + 5) Perfurante; se Médio ou menor, Agarrado (CD 15) e Contido (máx. 1)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante."
        }
      ],
      "lore": "Réptil terrestre pré-histórico camaleônico que se camufla como rochedo em savanas antes de disparar sobre caravanas."
    },
    {
      "id": "tob_white_ape",
      "source": "ToB",
      "priority": 4,
      "name": "Gorila Branco",
      "en": "White Ape",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 18,
        "INT": 8,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 6,
        "Atletismo": 7,
        "Furtividade": 6,
        "Intimidação": 2,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ódio por Conjuradores",
          "desc": "Adiciona 1 dado extra de dano por ataque contra inimigo que tenha visto conjurar magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 14 ou Peste Arcana (-1d3 INT e -1d3 SAB após descanso longo se falhar TR CON CD 15)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (2d10 + 4) Cortante."
        },
        {
          "name": "Frenesi (1/Dia)",
          "desc": "Com 2+ inimigos adjacentes, faz 1 Mordida e 2 Garras em cada um (ataques corpo a corpo contra ele têm Vantagem até seu próximo turno)."
        }
      ],
      "lore": "Primata albino despertado por feitiçaria antiga que odeia conjuradores e carrega a temida peste arcana."
    },
    {
      "id": "tob_greater_death_butterfly_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Grande Fúria de Borboletas da Morte",
      "en": "Greater Death Butterfly Swarm",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 84,
      "hpFormula": "13d12",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 16,
        "CON": 10,
        "INT": 1,
        "SAB": 15,
        "CAR": 12
      },
      "vulnerabilities": [
        "Frio",
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Veneno Potente",
          "desc": "Seu veneno afeta mortos-vivos corpóreos normalmente imunes."
        },
        {
          "name": "Peso das Asas",
          "desc": "No espaço da fúria, deslocamento reduzido à metade e TR DES CD 16 ou Cego até sair."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordidas contra cada alvo em seu espaço."
        },
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "0 m",
          "dmg": "6d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "5d6 Veneno",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +6, todos no espaço da fúria. Acerto: 24 (6d6 + 3) Perfurante (13 [3d6 + 3] com ≤50% PV) + 17 (5d6) Veneno e Envenenado 1d4 rodadas (TR CON CD 15 metade sem envenenar; afeta mortos-vivos corpóreos)."
        }
      ],
      "lore": "Enxame enorme e avassalador de borboletas da morte atraído especialmente por vampiros e carniçais."
    },
    {
      "id": "tob_spectral_guardian",
      "source": "ToB",
      "priority": 4,
      "name": "Égide Espectral",
      "en": "Spectral Guardian",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d8 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 18,
        "INT": 11,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 7,
        "SAB": 6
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
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Vinculados à Tumba",
          "desc": "Não pode se afastar mais de 30 m do local que protege."
        },
        {
          "name": "Miasma Definhante",
          "desc": "Criatura que inicie turno no espaço da égide faz TR CON CD 15 ou sofre 18 (4d8) Necrótico e reduz PV máx. igualmente até descanso longo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rasgo Espectral."
        },
        {
          "name": "Rasgo Espectral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Necrótico",
          "save": "SAB CD 14",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 13 (2d8 + 4) Necrótico; TR SAB CD 14 ou Amedrontado com desl. 0 até o fim do próximo turno."
        }
      ],
      "lore": "Espírito esquelético envolto em névoa verde luminosa condenado a guardar eternamente o local de sua desgraça."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_likho",
      "source": "ToB",
      "priority": 4,
      "name": "Likho",
      "en": "Likho",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 16,
        "INT": 13,
        "SAB": 16,
        "CAR": 21
      },
      "saves": {
        "DES": 7,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 7,
        "Furtividade": 10,
        "Percepção": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto do Vazio, Goblin",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Bote",
          "desc": "Movendo 6 m+ em linha reta antes das Garras, alvo faz TR FOR CD 14 ou Caído (permite 2 ataques extras de Garras como Ação Bônus)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Mensagem. 3/dia cada: Coroa da Loucura, Raio do Enfraquecimento, Reflexos. 1/dia: Rogar Maldição."
        }
      ],
      "bonusActions": [
        {
          "name": "Olhar Disruptivo",
          "desc": "Alvo visível sofre Desvantagem em ataques, salvaguardas e testes de perícia até fim do próximo turno."
        }
      ],
      "lore": "Criatura ciclópica deformada que persegue humanoides zombando deles à distância, trazendo azar e devorando seus órgãos."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_loxoda",
      "source": "ToB",
      "priority": 4,
      "name": "Loxoda",
      "en": "Loxoda",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 13,
      "hp": 147,
      "hpFormula": "14d12 + 56",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 19,
        "INT": 12,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Sobrevivência": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Loxodanês",
      "habitats": [
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Atropelar em Investida",
          "desc": "Movendo 6 m+ em linha reta, Pisão tem Vantagem e força TR FOR CD 15 ou Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (no máximo um de Malho ou Azagaia)."
        },
        {
          "name": "Malho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "6d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 25 (6d6 + 4) Concussão."
        },
        {
          "name": "Pisão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 20 (3d10 + 4) Concussão."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 9/36 m. Acerto: 14 (3d6 + 4) Perfurante."
        }
      ],
      "lore": "Centauro-elefante nômade de 5,5 m e 9 toneladas com tronco ogroide que decora presas com joias saqueadas."
    },
    {
      "id": "tob_malphas",
      "source": "ToB",
      "priority": 4,
      "name": "Malfas (Corvo da Tempestade)",
      "en": "Malphas (Storm Crow)",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 19,
        "CON": 16,
        "INT": 14,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "CON": 6,
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Corveano, Gigante, Silvestre",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Mísseis Mágicos. 1/dia: Celeridade."
        }
      ],
      "bonusActions": [
        {
          "name": "Terror Noturno (1/Rodada)",
          "desc": "Após acerto corpo a corpo, conjura Mísseis Mágicos no mesmo alvo."
        }
      ],
      "reactions": [
        {
          "name": "Chamado das Sombras",
          "desc": "Ao ser atingido por arma à distância, conjura Mísseis Mágicos."
        }
      ],
      "lore": "Espadachim feérico alado a serviço da nobreza dos feéricos das sombras que dispara mísseis mágicos após cada golpe."
    },
    {
      "id": "tob_mamura",
      "source": "ToB",
      "priority": 4,
      "name": "Mamura",
      "en": "Mamura",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "Feérico",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 97,
      "hpFormula": "13d6 + 52",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 19,
        "INT": 17,
        "SAB": 11,
        "CAR": 16
      },
      "saves": {
        "DES": 7,
        "CON": 7,
        "CAR": 6
      },
      "skills": {
        "Acrobacia": 7,
        "Furtividade": 7,
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto do Vazio, Élfico, Goblin, Silvestre",
      "habitats": [
        "Pântano",
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão de 360 Graus / Sobrevoo",
          "desc": "Imune a vantagem/dano extra por aliados próximos; voa sem provocar oportunidades."
        },
        {
          "name": "Distração",
          "desc": "Conjurar ou manter concentração a até 6 m exige teste de conjuração CD 14 ou perde a ação/concentração."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garras e um de Ferrão do Chicote de Cauda."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante; TR CON CD 15 ou Envenenado 1 rodada (duração cumulativa)."
        },
        {
          "name": "Ferrão do Chicote de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "save": "CON CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante; TR CON CD 15 ou +3 (1d6) Veneno (+1d6/turno se já envenenado pelas garras)."
        }
      ],
      "bonusActions": [
        {
          "name": "Amigo da Escuridão",
          "desc": "Em meia-luz ou escuridão, Vantagem em Furtividade e realiza Esconder-se."
        }
      ],
      "lore": "Feérico deformado de três braços deslocado entre dimensões cujo balbucio profético perturba conjuradores próximos."
    },
    {
      "id": "tob_mirror_hag",
      "source": "ToB",
      "priority": 4,
      "name": "Megera Espelhar",
      "en": "Mirror Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 168,
      "hpFormula": "16d8 + 96",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 3
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 22,
        "INT": 12,
        "SAB": 14,
        "CAR": 19
      },
      "resistances": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Confusão por Feiura",
          "desc": "No início do turno, quem olhar para ela faz TR CON CD 15 ou fica Atordoado até seu próximo turno (pode desviar o olhar com Desvantagem contra ela)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Maldição de Reconfiguração e faz um ataque corpo a corpo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 21 (4d8 + 3) Perfurante (ou 39 [8d8 + 3] contra alvo Atordoado)."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Maldição de Reconfiguração",
          "save": "CON CD 15",
          "desc": "Criatura a até 18 m: TR CON CD 15 ou perde 1d6 CAR assumindo feições grotescas (imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. À vontade: Disfarçar-se, Infligir Ferimentos (4d10), Mensagem, Raio do Enfraquecimento. 1/dia cada: Bordão Místico, Detectar Pensamentos, Dissipar Magia, Localizar Criatura, Nuvem Fétida, Relâmpago, Teleporte."
        }
      ],
      "lore": "Megera grotesca cuja aparência atordoa quem a encara e cuja maldição deforma o rosto de almas vaidosas."
    },
    {
      "id": "tob_clockwork_myrmidon",
      "source": "ToB",
      "priority": 4,
      "name": "Mirmidão Mecânico",
      "en": "Clockwork Myrmidon",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "FOR": 11,
        "DES": 5
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 6
      },
      "immunities": [
        "Psíquico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Comum",
      "habitats": [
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
          "name": "Bola de Fogo Alquímico",
          "desc": "Ao ser destruído (com cargas de fogo restantes), explode em 1,5 m causando 19 (3d12) Fogo (TR DES CD 15 metade)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Erguer Coisas Pesadas e/ou Pancada."
        },
        {
          "name": "Erguer Coisas Pesadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 11 (1d12 + 5) Concussão."
        },
        {
          "name": "Jato de Fogo Alquímico (Recarga 5–6; 4 cargas)",
          "save": "DES CD 15",
          "dmg": "4d12",
          "dmgType": "Fogo",
          "desc": "Linha de 6 m × 1,5 m: TR DES CD 15 ou 26 (4d12) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Jato de Graxa (Recarga 5–6; 4 cargas)",
          "save": "DES CD 15",
          "desc": "Quadrado de 3 m a até 9 m vira terreno difícil escorregadio (TR DES CD 15 ou Caído)."
        }
      ],
      "lore": "Colosso mecânico de elite de 2,7 m em latão e aço equipado com jatos alquímicos de fogo e graxa."
    },
    {
      "id": "tob_dolia_niquine",
      "source": "ToB",
      "priority": 4,
      "name": "Niquíneo",
      "en": "Niquine (Dolia)",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 19,
        "CON": 17,
        "INT": 18,
        "SAB": 18,
        "CAR": 19
      },
      "saves": {
        "DES": 7
      },
      "skills": {
        "Acrobacia": 7,
        "Intuição": 7,
        "Percepção": 7
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Élfico, Dialeto do Vazio, Primordial, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Movimentação Livre",
          "desc": "Sob Movimentação Livre constante (exceto contra luvas/correntes de ouro ou oricalco)."
        },
        {
          "name": "Impregnar de Sorte (1/Dia) / Adivinhação (1/Semana)",
          "desc": "Encanta seixo dando +1 em TR por 24 h; responde 3 perguntas em enigmas (2 verdadeiras, 1 falsa)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 17 (2d12 + 4) Cortante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15 (+7 ataque), sem componentes materiais. À vontade: Detectar Magia, Invisibilidade, Mísseis Mágicos, Raio de Gelo. 3/dia cada: Celeridade, Piscar, Polimorfia (pessoal), Porta Dimensional. 1/dia cada: Palavra de Regresso, Teleporte."
        }
      ],
      "bonusActions": [
        {
          "name": "Aura de Sorte",
          "desc": "Ativa/suprime aura de 3 m: +1 a aliados e -1 a inimigos em ataques, salvaguardas e testes."
        }
      ],
      "lore": "Gato negro feérico ancestral vestido com roupas arcaicas (dolia) que profere profecias em trios — duas verdades e uma mentira."
    },
    {
      "id": "tob_nightgarm",
      "source": "ToB",
      "priority": 4,
      "name": "Peeira Noturna",
      "en": "Nightgarm",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 5
      },
      "vulnerabilities": [
        "Radiante",
        "Armas de prata"
      ],
      "resistances": [
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Gigante, Goblin, Telepatia 60 m (falsumanoides)",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Criação de Falsumanoides",
          "desc": "Devorar cadáver humanoide gera em 9 h um falsumanoide idêntico leal a ela (máx. 14)."
        },
        {
          "name": "Superstição",
          "desc": "Mantém-se a >1,5 m de símbolo sagrado brandido ou acônito aceso (TR CAR CD 15 supera por 1 turno)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "4d10+5",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 27 (4d10 + 5) Perfurante; Médio ou menor faz TR FOR CD 15 ou Engolido (Cego, Contido, 21 [6d6] Ácido/turno; máx. 1; 25+ dano interno exige TR CON CD 14 para não regurgitar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. 3/dia cada: Escuridão, Imobilizar Pessoa, Sussurros Dissonantes. 1/dia cada: Invocar Seres da Floresta (lobos), Porta Dimensional, Vidência (falsumanoides)."
        }
      ],
      "lore": "Loba monstruosa devota de Fenris capaz de engolir cadáveres humanoides e parir duplicatas infiltradoras (falsumanoides) em 9 horas."
    },
    {
      "id": "tob_snapjaw",
      "source": "ToB",
      "priority": 4,
      "name": "Rosnaque",
      "en": "Snapjaw",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 63,
      "hpFormula": "14d6 + 14",
      "initBonus": 6,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 22,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
        "CAR": 1
      },
      "saves": {
        "DES": 9
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 5
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Psíquico",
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
      "senses": "Percepção às Cegas 9 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "save": "DES CD 16",
          "desc": "Ataque Corpo a Corpo: +9, alcance 1,5 m. Acerto: 15 (2d8 + 6) Perfurante; TR DES CD 16 ou Caído (derrubar alvo Médio ou menor ativa Roída: faz imediatamente 3 Mordidas extras e move 1,5 m com Ação Bônus)."
        }
      ],
      "lore": "Armadilha de urso animada em aço e molas que salta incessantemente derrubando e triturando qualquer invasor."
    },
    {
      "id": "tob_rusalka",
      "source": "ToB",
      "priority": 4,
      "name": "Rusalka",
      "en": "Rusalka",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 88,
      "hpFormula": "16d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 12,
        "INT": 11,
        "SAB": 15,
        "CAR": 18
      },
      "immunities": [
        "Necrótico",
        "Veneno",
        "Cortante e Perfurante não mágicos"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Pântano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Tranças Murchas / Camuflagem Aquática",
          "desc": "Morre se passar >24 h fora d'água; invisível debaixo d'água em meia-luz ou escuridão."
        }
      ],
      "actions": [
        {
          "name": "Beijo de Tirar o Fôlego",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "desc": "Alvo fica Agarrado (CD 13) e tem todo o ar sugado dos pulmões (começa a sufocar se arrastado para a água)."
        },
        {
          "name": "Cabelo Afogador (1/Dia)",
          "save": "CON CD 15",
          "dmg": "6d10",
          "dmgType": "Necrótico",
          "desc": "Contra alvo agarrado: TR CON CD 15 ou 33 (6d10) Necrótico (metade em sucesso); fica Contido com Desvantagem em FOR para escapar."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Caminhar sobre as Águas, Controlar Água, Línguas, Sugestão. 1/dia: Dominar Pessoa."
        }
      ],
      "lore": "Espírito morto-vivo de mulher afogada que seduz transeuntes nas margens para sufocá-los com seus longos cabelos molhados."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_ghost_knight",
      "source": "ToB",
      "priority": 4,
      "name": "Cavaleira Fantasma",
      "en": "Ghost Knight",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 14,
        "INT": 8,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 6,
        "Furtividade": 5,
        "Lidar com Animais": 3,
        "Percepção": 3
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida / Guerreira Montada",
          "desc": "+7 (2d6) de dano após carga montada de 9 m+; Vantagem contra desmontados menores que a montaria (que tem Evasão)."
        },
        {
          "name": "Proteção contra Expulsão",
          "desc": "Ela e darakhuls/carniçais a 9 m têm Vantagem contra expulsão de mortos-vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (2d4 + 3) Cortante; não-elfo/morto-vivo faz TR CON CD 13 ou Paralisado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante + 10 (3d6) Necrótico."
        },
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d12+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 9 (1d12 + 3) Perfurante + 10 (3d6) Necrótico (+2d6 em Investida montada)."
        }
      ],
      "lore": "Cavaleira darakhul montada em cavalo de guerra esqueleto que empala inimigos e protege carniçais contra expulsão."
    },
    {
      "id": "tob_corrupted_ogre_chieftain",
      "source": "ToB",
      "priority": 4,
      "name": "Ogro Chefe de Tribo Corrompido",
      "en": "Corrupted Ogre Chieftain",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 8
      },
      "saves": {
        "FOR": 8,
        "CON": 6,
        "CAR": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Colina",
        "Montanha",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Mutação",
          "desc": "Possui 1 mutação: Pele Reforçada (res. física não mágica), Braço Extra (3 ataques), Sábio (CAR 16 + psiônica Égide/Passo Nebuloso/Dominar Monstro/Levitar CD 14) ou Terror Extra (Presença Aterradora 18 m, SAB CD 15)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo (três se tiver a mutação Braço Extra)."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move até seu deslocamento em direção a um inimigo visível."
        }
      ],
      "lore": "Chefe ogro selvagem fortalecido por mutação caótica ou ínfera (pele escamosa, braço extra, psiônica ou presença aterradora)."
    },
    {
      "id": "tob_sand_wyrm",
      "source": "ToB",
      "priority": 4,
      "name": "Serpe da Areia",
      "en": "Sand Wyrm",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "burrow": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 18,
        "INT": 5,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 7
      },
      "senses": "Sentido Sísmico 36 m, Visão no Escuro 12 m; Percepção passiva 17",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida (ou Chifre) e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Chifre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 11 (1d12 + 5) Perfurante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "extraDmg": "7d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante + 24 (7d6) Veneno (TR CON CD 15 metade; 0 PV estabiliza mas deixa Envenenado e Paralisado 1 h)."
        }
      ],
      "reactions": [
        {
          "name": "Armadilha Espinhal",
          "save": "DES CD 15",
          "desc": "Enterrado, fecha as 'costelas' sobre até 1 Grande, 2 Médios ou 4 Pequenos/Miúdos: TR DES CD 15 ou Contidos (ação FOR CD 15 escapa; Ferrão tem Vantagem contra eles)."
        }
      ],
      "lore": "Draco desértico enterrado sob dunas cujas costelas dorsais expostas imitam carcaças secas para aprisionar viajantes."
    },
    {
      "id": "tob_sand_silhouette",
      "source": "ToB",
      "priority": 4,
      "name": "Silhueta Arenosa",
      "en": "Sand Silhouette",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 17,
        "INT": 7,
        "SAB": 12,
        "CAR": 10
      },
      "resistances": [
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
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Sentido Sísmico 18 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem / Forma de Areia / Deslizar na Areia",
          "desc": "Esconde-se sob observação no deserto; passa por 2,5 cm; invisível ao escavar areia solta."
        },
        {
          "name": "Vulnerabilidade à Água",
          "desc": "Sofre 2 (1d4) Frio por 1,5 m na água ou 3,8 L derramados (10 [4d4] se submersa)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão (2 acertos no mesmo alvo Médio ou menor o agarram [CD 14] e ativam Engolfar)."
        },
        {
          "name": "Engolfar",
          "save": "CON CD 15",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado fica Cego e Contido (máx. 1), fazendo TR CON CD 15/turno ou 14 (3d6 + 4) Concussão."
        },
        {
          "name": "Tempestade de Areia Assombrada (Recarga 4–6)",
          "save": "SAB CD 15",
          "desc": "Vira nuvem de 18 m: iniciar turno ali exige fechar olhos (Cego) ou TR SAB CD 15 ou Amedrontado 1 min."
        }
      ],
      "lore": "Espírito morto-vivo de viajantes soterrados em tempestades de areia que desliza invisível pelas dunas sem deixar rastros."
    },
    {
      "id": "tob_gearforged_templar",
      "source": "ToB",
      "priority": 4,
      "name": "Templário Enforjado",
      "en": "Gearforged Templar",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Enforjado",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 18,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 15,
        "INT": 12,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "DES": 2,
        "CON": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Zona Defensiva",
          "desc": "Faz ataque de oportunidade quando inimigo entra em seu alcance."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Glaive."
        },
        {
          "name": "Glaive",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 3 m. Acerto: 10 (1d10 + 5) Cortante."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque: +8, alcance 1,5 m ou 9/36 m. Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Redemoinho (Recarga 5–6)",
          "save": "DES CD 16",
          "dmg": "3d10",
          "dmgType": "Cortante",
          "desc": "Criaturas a até 3 m: TR DES CD 16 ou 16 (3d10) Cortante (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Massacre",
          "desc": "Realiza um ataque de Empurrão."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+3 na CA contra ataque corpo a corpo visível."
        }
      ],
      "lore": "Campeão enforjado de bronze e mitral animado por uma joia-da-alma que serve como comandante incansável de guardas."
    },
    {
      "id": "tob_fell_wind",
      "source": "ToB",
      "priority": 4,
      "name": "Vento Putréfico",
      "en": "Fell Wind (Putrid Wind)",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 82,
      "hpFormula": "11d10 + 22",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 15,
        "INT": 7,
        "SAB": 12,
        "CAR": 10
      },
      "resistances": [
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
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar / Invisibilidade / Presença Poluidora",
          "desc": "Passa por 2,5 cm e para no espaço de alvos; sempre invisível; corrompe plantas e líquidos no mesmo espaço."
        }
      ],
      "actions": [
        {
          "name": "Vento da Decadência",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "0 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 14 (4d6) Necrótico (dobro em Plantas); TR CON CD 15 ou Podridão da Tumba (sem cura e -10 [3d6] PV máx./dia até Remover Maldição)."
        }
      ],
      "lore": "Rajada invisível de ar de necrópole que murcha lavouras, contamina águas e espalha a podridão da tumba."
    },
    {
      "id": "tob_adult_rime_worm",
      "source": "ToB",
      "priority": 4,
      "name": "Verme da Geada Adulto",
      "en": "Adult Rime Worm",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 20,
        "INT": 6,
        "SAB": 14,
        "CAR": 3
      },
      "saves": {
        "FOR": 8,
        "CON": 8
      },
      "immunities": [
        "Frio",
        "Necrótico"
      ],
      "senses": "Visão no Escuro 60 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Rodeados de Gelo e Morte",
          "desc": "Início do turno: inimigos a 1,5 m sofrem 2 (1d4) Frio + 2 (1d4) Necrótico (2+ feridos recarregam Borrifo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d6 + 5) Cortante (2 acertos no mesmo turno deixam o alvo Agarrado, CD 15; máx. 1)."
        },
        {
          "name": "Devorar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d12+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (2d12 + 5) Cortante (+13 [2d12] Frio se alvo estiver Agarrado)."
        },
        {
          "name": "Borrifo",
          "save": "CON CD 15",
          "dmg": "4d12",
          "dmgType": "Necrótico",
          "desc": "Linha de 9 m × 1,5 m: 26 (4d12) Necrótico e Cego (TR CON CD 15 evita cegueira; repete TR ao fim do turno; recarrega se aura ferir 2+ inimigos)."
        }
      ],
      "lore": "Lesma cristalina ártica criada por gigantes do gelo cercada por aura gélida e necrótica que escava neve e gelo."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_akaasit",
      "source": "ToB2",
      "priority": 5,
      "name": "Akaasit",
      "en": "Akaasit",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 5
      },
      "resistances": [
        "Perfurante"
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
        "Petrificado",
        "Cego"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Planos Exteriores)",
        "Deserto",
        "Urbano"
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
          "name": "Desprendido do Tempo",
          "desc": "Jogadas de ataque contra o akaasit têm Desvantagem (interrompido até o próximo turno se acertado)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina de Braço."
        },
        {
          "name": "Lâmina de Braço",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Energia",
          "desc": "Acerto: 13 (2d8 + 4) Cortante mais 3 (1d6) Energia."
        }
      ],
      "reactions": [
        {
          "name": "Contra-Ataque Temporal",
          "desc": "Quando atacado a até 1,5 m, faz um ataque de Lâmina de Braço antes do golpe; se derrubar o atacante a 0 PV, o ataque dele não acerta."
        }
      ],
      "lore": "Constructo louva-a-deus composto por triângulos cinzentos flutuantes fora do fluxo temporal, atraído por magos cronomantes."
    },
    {
      "id": "tob2_akhlut",
      "source": "ToB2",
      "priority": 5,
      "name": "Akhlut",
      "en": "Akhlut",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d10 + 32",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "swim": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 15,
        "INT": 4,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Ecolocalização / Prender a Respiração",
          "desc": "Perde Percepção às Cegas se Surdo; prende o fôlego por 30 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Caudada (não pode mirar ambos no mesmo alvo)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 18 (4d6 + 4) Perfurante."
        },
        {
          "name": "Caudada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 22 (4d8 + 4) Concussão."
        }
      ],
      "lore": "Predador polar alfa com corpo e cauda de orca e pernas musculosas de lobo que caça em matilhas tanto na terra quanto no mar."
    },
    {
      "id": "tob2_barometz",
      "source": "ToB2",
      "priority": 5,
      "name": "Barometz",
      "en": "Barometz",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 18,
        "INT": 5,
        "SAB": 16,
        "CAR": 13
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Silvestre, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vinha Parental / Regeneração",
          "desc": "Preso a árvore por vinha de 15–30 m (CA 13, 20 PV, res. a tudo salvo Cortante); regenera 5 PV/turno enquanto ligada (cortada causa 1 exaustão/hora)."
        },
        {
          "name": "Fruto da Terra / Corredor Selvagem",
          "desc": "Ao morrer gera frutas com efeito de Banquete de Heróis por 8 h (consumir em 1 h); atravessa plantas mágicas e naturais sem dano."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifrada e um de Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "save": "FOR CD 14",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante; Médio ou menor faz TR FOR CD 14 ou Caído."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        }
      ],
      "lore": "Bode vegetal musgoso nascido de um fruto gigante e preso à árvore-mãe por uma vinha cuja morte gera um Banquete de Heróis."
    },
    {
      "id": "tob2_ashen_custodian",
      "source": "ToB2",
      "priority": 5,
      "name": "Guardiã das Cinzas",
      "en": "Ashen Custodian",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 99,
      "hpFormula": "18d8 + 18",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 21,
        "CON": 12,
        "INT": 14,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "CON": 4
      },
      "skills": {
        "Natureza": 5,
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Presença Aquecedora",
          "desc": "Hostis iniciando turno a 3 m fazem TR CON CD 15 ou 3 (1d6) Fogo; aliados a 3 m curados ganham +1d6 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe Purificador."
        },
        {
          "name": "Golpe Purificador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Fogo",
          "desc": "Acerto: 9 (1d8 + 5) Concussão + 9 (2d8) Fogo (+2d8 Fogo em Plantas) e incendeia o alvo (5 [1d10] Fogo/turno até ação para apagar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Arte Druídica, Produzir Chama. 3/dia cada: Mãos Flamejantes, Curar Ferimentos, Lâmina Flamejante, Névoa Obscurecente. 1/dia cada: Conjurar Elemental (fogo), Muralha de Fogo."
        }
      ],
      "bonusActions": [
        {
          "name": "Controladora do Fogo",
          "desc": "Cria, apaga ou expande fogo em cubo de 1,5 m a até 9 m (dá Vantagem ou Desvantagem a Elementais do Fogo)."
        }
      ],
      "lore": "Feérica de cabelos flamejantes nascida das cinzas de dríades queimadas que mantém o ciclo natural do fogo renovador nas florestas."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_spawn_of_alquam",
      "source": "ToB2",
      "priority": 5,
      "name": "Cria de Alquam",
      "en": "Spawn of Alquam",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 19,
        "INT": 14,
        "SAB": 16,
        "CAR": 13
      },
      "skills": {
        "Enganação": 4,
        "Percepção": 6,
        "Furtividade": 6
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
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Abissal, Telepatia 18 m",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Emboscador / Ataque Furtivo (1/Turno) / Visão Aguçada",
          "desc": "Vantagem na 1ª rodada contra surpreendidos; +10 (3d6) de dano com Vantagem ou aliado adjacente; fala com aves."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra e uma Mordida (ou Cuspe Sombrio)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Cuspe Sombrio",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9 m",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "save": "DES CD 15",
          "desc": "Acerto: 10 (2d6 + 3) Necrótico; TR DES CD 15 ou Cego até fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Demônio aviário furtivo a serviço do Lorde Demônio Alquam que comanda bandos de pássaros e embosca inimigos na escuridão."
    },
    {
      "id": "tob2_spawn_of_rhopalocerex",
      "source": "ToB2",
      "priority": 5,
      "name": "Cria de Rhopalocerex",
      "en": "Spawn of Rhopalocerex",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "CAR": 5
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
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Infernal, Telepatia 18 m",
      "habitats": [
        "Floresta",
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
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante + 14 (4d6) Veneno (TR CON CD 15 metade)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Exibição Encantadora (Recarga 5–6)",
          "save": "CAR CD 15",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Criaturas a 9 m que o vejam: TR CAR CD 15 ou Enfeitiçadas 1 min (quem passar sofre 14 [4d6] Psíquico!)."
        }
      ],
      "lore": "Agente alado alaranjado de Rhopalocerex cujas asas brilhantes enfeitiçam quem falha e queimam psiquicamente quem resiste."
    },
    {
      "id": "tob2_cryoceros",
      "source": "ToB2",
      "priority": 5,
      "name": "Crioceros",
      "en": "Cryoceros",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 11,
        "CON": 18,
        "INT": 3,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 7
      },
      "resistances": [
        "Concussão",
        "Frio"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem na Neve / Investida Atropeladora",
          "desc": "Vantagem em Furtividade na neve; mover 6 m+ antes da Chifrada força TR FOR CD 15 ou Caído (permite Pisotear como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 9 (2d8) Frio."
        },
        {
          "name": "Pisotear",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d10+4",
          "dmgType": "Concussão",
          "desc": "Alvo Caído: 20 (3d10 + 4) Concussão."
        },
        {
          "name": "Estilhaços de Gelo (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "3d6",
          "dmgType": "Frio",
          "extraDmg": "3d6 Perfurante",
          "desc": "Cone de 4,5 m: TR DES CD 15 ou 10 (3d6) Frio + 10 (3d6) Perfurante (metade em sucesso)."
        }
      ],
      "lore": "Rinoceronte lanoso de couro congelado que pasta na tundra e esmaga intrusos obstinadamente quando provocado."
    },
    {
      "id": "tob2_derro_shadowseeker",
      "source": "ToB2",
      "priority": 5,
      "name": "Derro Buscador das Sombras",
      "en": "Derro Shadowseeker",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 112,
      "hpFormula": "15d6 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 20,
        "CON": 18,
        "INT": 13,
        "SAB": 7,
        "CAR": 14
      },
      "saves": {
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 8,
        "Percepção": 1,
        "Prestidigitação": 8,
        "Furtividade": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum, Anão, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Evasão / Ataque Furtivo (1/Turno)",
          "desc": "Evasão em TR DES; +14 (4d6) dano com Vantagem ou aliado adjacente; oportunidades contra ele têm Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d4 + 5) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "24/96 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante."
        },
        {
          "name": "Convulsões Enlouquecedoras (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "Não-derros a 1,5 m que o vejam: TR SAB CD 15 ou Confusão por 1 min (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Movimento Errático",
          "desc": "Realiza Desengajar ou Esconder-se."
        }
      ],
      "lore": "Assassino derro tomado por espasmos erráticos que desconcertam inimigos e esquivam golpes com facilidade."
    },
    {
      "id": "tob2_clockwork_mantis",
      "source": "ToB2",
      "priority": 5,
      "name": "Louva-a-Deus Mecânico",
      "en": "Clockwork Mantis",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 19,
        "CON": 16,
        "INT": 3,
        "SAB": 15,
        "CAR": 1
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "immunities": [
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Floresta"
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
          "name": "Golpe Debilitante / Salto Parado",
          "desc": "Ataque de oportunidade bem-sucedido reduz desl. do alvo a 0 até próx. turno; salta 6 m horizontal ou 3 m vertical sem impulso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina Serrilhada (acertar ambos no mesmo alvo permite Mordida contra outro alvo ao alcance como Ação Bônus)."
        },
        {
          "name": "Lâmina Serrilhada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar ou perder concentração."
        }
      ],
      "lore": "Autômato assassino invisível construído pelo mestre gnomo Zook que mutila tendões em ataques de oportunidade."
    },
    {
      "id": "tob2_clockwork_tiger",
      "source": "ToB2",
      "priority": 5,
      "name": "Tigre Mecânico",
      "en": "Clockwork Tiger",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 7,
        "SAB": 10,
        "CAR": 6
      },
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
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
          "name": "Bote / Guardião Reativo",
          "desc": "Mover 6 m+ antes de Garra força TR FOR CD 15 ou Caído (permite Mordida como Ação Bônus); tem 2 reações extras só para Salto Defletor."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "reactions": [
        {
          "name": "Salto Defletor",
          "desc": "Move até 3 m sem oportunidades até ficar a 1,5 m do protegido atacado e torna-se o alvo do ataque."
        }
      ],
      "lore": "Guardião felino de bronze e aço quase sempre encontrado em pares dedicados a interceptar golpes contra seu protegido."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_bloated_ghoul",
      "source": "ToB2",
      "priority": 5,
      "name": "Carniçal Inchado",
      "en": "Bloated Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 13
      },
      "resistances": [
        "Necrótico",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Darakhul, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Desafio à Expulsão / Fedor Profano",
          "desc": "Ele e carniçais a 9 m têm Vantagem contra expulsão; ao sofrer dano Perfurante/Cortante, criaturas a 3 m fazem TR CON CD 14 ou 7 (2d6) Veneno e Envenenadas 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 16 (3d8 + 3) Perfurante; humanoide faz TR CON CD 14 ou contrai Febre Darakhul (CD 17/descanso longo: 4d6 Necr. reduzindo PV máx.; morrer ergue carniçal/lívido/darakhul)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 14",
          "desc": "Acerto: 13 (3d6 + 3) Cortante; ser vivo faz TR CON CD 14 ou desl. metade e Desv. testes/TR DES por 1 min."
        },
        {
          "name": "Banquete Hediondo",
          "desc": "Devora cadáver a 1,5 m (<1 semana; 1x/corpo) recuperando 1d8 PV por categoria de tamanho (Miúdo 1d8 até Grande 4d8)."
        }
      ],
      "lore": "Carniçal empanturrado por rituais de gula que jorra gases tóxicos quando perfurado ou cortado."
    },
    {
      "id": "tob2_sanddrift_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco das Dunas",
      "en": "Sanddrift Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "burrow": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 13,
        "DES": 19,
        "CON": 17,
        "INT": 7,
        "SAB": 15,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7,
        "Sobrevivência": 5
      },
      "resistances": [
        "Veneno"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Camuflagem no Deserto / Deslizar na Areia",
          "desc": "Vantagem em Furtividade na areia; escava areia e terra sem perturbar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 15 ou desl. metade 1 min (2ª falha: Paralisado 1 min)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Sopro de Onda de Calor (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Cone de 9 m: TR CON CD 15 ou 21 (6d6) Fogo (falha por 5+ dá +1 exaustão; metade em sucesso)."
        }
      ],
      "lore": "Draco serpentino de seis patas que desliza sob as areias do deserto e serve de montaria para o exército de Tarkun."
    },
    {
      "id": "tob2_magnetic_elemental",
      "source": "ToB2",
      "priority": 5,
      "name": "Elemental Magnético",
      "en": "Magnetic Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "fly": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Terran",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Polaridade Controlada / Magnetismo",
          "desc": "Vantagem contra quem veste armadura metálica e impõe Desvantagem a armas metálicas a 3 m; puxa objetos metálicos soltos em 1,5 m ao mover."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Pulso Magnético (Recarga 4–6)",
          "save": "FOR CD 15",
          "dmg": "6d6",
          "dmgType": "Energia",
          "desc": "Ignora ouro/prata. Puxar (1,5 m): TR FOR CD 15 ou armadura/arma metálica gruda nele (Agarrado CD 15, +1 CA/alvo). Empurrar (3 m): TR FOR CD 15 (Desv. se agarrado) ou 21 (6d6) Energia e empurrado 3 m."
        }
      ],
      "lore": "Rocha polida flutuante nascida entre os planos da Terra e do Ar que atrai ou repele armaduras e armas metálicas."
    },
    {
      "id": "tob2_bearing_golem",
      "source": "ToB2",
      "priority": 5,
      "name": "Golem de Esferas",
      "en": "Bearing Golem",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 18,
        "CON": 16,
        "INT": 8,
        "SAB": 12,
        "CAR": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 7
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
        "Petrificado",
        "Agarrado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 13",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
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
        },
        {
          "name": "Emboscador / Aparência Falsa",
          "desc": "Vantagem na 1ª rodada contra surpreendidos; disperso parece pilha comum de esferas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas ou dois Tiros de Aço."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Tiro de Aço",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "9/36 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Explosão de Esferas (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d8",
          "dmgType": "Concussão",
          "desc": "Raio 4,5 m: TR DES CD 15 ou 36 (8d8) Concussão e Caído (metade sem cair); dispersa-se imediatamente."
        }
      ],
      "bonusActions": [
        {
          "name": "Dispersar / Reformar",
          "desc": "Espalha-se em cubo de 4,5 m (mover em velocidade normal exige TR DES CD 15 ou Caído; intocável salvo dano em área); reforma-se sem oportunidades e ataca alvo Caído a 1,5 m na mesma Ação Bônus."
        }
      ],
      "lore": "Constructo feito de milhares de esferas de aço (ou estrepes, causando dano Perfurante) que se espalha como armadilha no chão para derrubar e emboscar invasores."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_hooden_horse",
      "source": "ToB2",
      "priority": 5,
      "name": "Cavalo Hooden",
      "en": "Hooden Horse",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 12,
        "SAB": 15,
        "CAR": 19
      },
      "skills": {
        "Percepção": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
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
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Idiomas da vila onde foi criado",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Colher Vida / Rastrear Culpado",
          "desc": "Ao derrubar alvo a 0 PV cura 10 (3d6) PV; sabe sempre a direção do culpado sobrevivente (reforma-se após 1 ano se o crime continuar impune)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina da Retribuição."
        },
        {
          "name": "Lâmina da Retribuição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Necrótico",
          "extraDmg": "4d6 Psíquico",
          "save": "SAB CD 13",
          "desc": "Acerto: 9 (1d10 + 4) Necrótico + TR SAB CD 13 (Desv. para culpados do crime original) ou 14 (4d6) Psíquico (metade em sucesso)."
        },
        {
          "name": "Chamado ao Julgamento",
          "save": "CAR CD 15",
          "desc": "Alvo visível: TR CAR CD 15 ou Enfeitiçado 1 min correndo direto até ele (máx. 1; repete TR ao sofrer dano ou no fim do turno)."
        }
      ],
      "lore": "Devorador de pecados folclórico fundido a um crânio equino por espíritos de vingança quando um crime grave fica impune na vila."
    },
    {
      "id": "tob2_bloom_hydra",
      "source": "ToB2",
      "priority": 5,
      "name": "Hidra Florescente",
      "en": "Bloom Hydra",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 4,
        "SAB": 14,
        "CAR": 6
      },
      "saves": {
        "DES": 5,
        "CAR": 1
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 5,
        "Furtividade": 8
      },
      "resistances": [
        "Concussão",
        "Fogo",
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vinhas Floridas / Poderes das Flores",
          "desc": "15+ dano em 1 turno mata 1 vinha (todas mortas matam a hidra); fim do turno brota 2 vinhas/morta (25% Lírio-Hidra) salvo dano Ácido. Azaleia: 1d6 Veneno a atacantes corpo a corpo; Margarida: regenera 5 PV/turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 1 Chicote de Vinha por vinha florida (2 acertos em Médio ou menor agarra, CD 14); pode trocar 1 ataque por Raio de Calêndula."
        },
        {
          "name": "Chicote de Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Raio de Calêndula (Requer Calêndula)",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d6) Fogo."
        },
        {
          "name": "Flor da Morte (Recarga 5–6; Requer Lírio-Hidra)",
          "save": "CON CD 14",
          "dmg": "6d8",
          "dmgType": "Necrótico",
          "desc": "Raio 4,5 m: TR CON CD 14 ou 27 (6d8) Necrótico (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Força da Dália (Requer Dália)",
          "desc": "+3 na CA contra um ataque corpo a corpo visível."
        }
      ],
      "lore": "Predadora arbórea da selva com 4 vinhas floridas (azaleia, dália, margarida, calêndula) que brotam o dobro ao serem cortadas e podem gerar raros lírios-hidra."
    },
    {
      "id": "tob2_hverhuldra",
      "source": "ToB2",
      "priority": 5,
      "name": "Hverhuldra",
      "en": "Hverhuldra",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "6",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d6 + 64",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 18,
        "INT": 11,
        "SAB": 15,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 4,
        "Intimidação": 7,
        "Natureza": 3,
        "Sobrevivência": 5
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Aquan, Comum, Silvestre",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Purificar Água / Proteção da Água",
          "desc": "Purifica água após 1 h submerso; submerso ganha Vantagem em Furtividade e resistência física não mágica (suspensa até fim do próx. turno se sofrer Frio)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho Fumegante."
        },
        {
          "name": "Punho Fumegante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 12 (2d8 + 3) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Jato Escaldante (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 15 ou 21 (6d6) Fogo e Cego 1 min (TR CON CD 15/turno encerra; metade sem cegar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes. À vontade: Criar ou Destruir Água, Detectar Veneno e Doença, Purificar Alimentos. 1/dia cada: Cegueira/Surdez, Proteção contra Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Resgate Rápido",
          "desc": "Concede Respiração Aquática por 1 min a um aliado voluntário a até 18 m."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Vapor",
          "desc": "Ao sofrer dano de Frio, cria efeito de Névoa Obscurecente a até 18 m (dissipável com Ação Bônus)."
        }
      ],
      "lore": "Feérico gentil protetor de fontes termais árticas que purifica águas, impede monopólios e ferve intrusos violentos."
    },
    {
      "id": "tob2_kaveph",
      "source": "ToB2",
      "priority": 5,
      "name": "Kaveph",
      "en": "Kaveph",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 136,
      "hpFormula": "13d12 + 52",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 13,
        "CON": 18,
        "INT": 8,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "DES": 4,
        "CON": 7
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 10",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Esmagar."
        },
        {
          "name": "Esmagar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 14 (2d8 + 5) Concussão; TR FOR CD 15 ou empurrado 3 m."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 21 (3d10 + 5) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Fúria",
          "desc": "Ao derrubar um inimigo a 0 PV corpo a corpo, move metade do desl. e faz um ataque de Esmagar."
        }
      ],
      "reactions": [
        {
          "name": "Vingança",
          "desc": "Ao sobreviver a um ataque único de 20+ dano, faz um ataque de Esmagar no agressor."
        }
      ],
      "lore": "Brutamontes púrpura sem olhos do Platô de Leng usado como tropa de choque dispensável pelos lívidos maiores de Leng."
    },
    {
      "id": "tob2_naizu_ha",
      "source": "ToB2",
      "priority": 5,
      "name": "Naizu-ha",
      "en": "Naizu-ha",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Kami",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 17,
      "hp": 117,
      "hpFormula": "18d6 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 17,
        "INT": 13,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Cego",
        "Agarrado"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Ambiente Cegador de Lâminas",
          "desc": "Armas laminadas causando dano Perfurante/Cortante a até 9 m rolam o dano duas vezes e ficam com o menor resultado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras-Tesoura e uma Cauda-Foice (acertar ambas as Garras exige TR DES CD 14 ou +7 [2d6] Cortante)."
        },
        {
          "name": "Garras-Tesoura",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Cauda-Foice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante (após mover 4,5 m+, TR DES CD 14 ou Caído permitindo Pernas-Adaga como Ação Bônus)."
        },
        {
          "name": "Pernas-Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Alvo Caído: 8 (2d4 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Forma de Adaga (1/Dia)",
          "desc": "Transforma-se em adaga mágica +1 com crítico 19–20 (portador precisa passar em TR SAB CD 12 para poder Desengajar)."
        }
      ],
      "lore": "Kami sanguinário das lâminas pequenas invocado para assassinatos que frequentemente trai e mata o próprio contratante após concluir o serviço."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_tidehunter",
      "source": "ToB2",
      "priority": 5,
      "name": "Caçador das Marés",
      "en": "Tidehunter",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Tecelão de Redes / Camuflagem Subaquática",
          "desc": "Tece rede em 1 min (carrega 2); Vantagem em Furtividade submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques (máx. 1 Rede; pode trocar duas Garras por Puxar)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão e Agarrado (CD 15; 2 garras)."
        },
        {
          "name": "Rede",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "desc": "Grande ou menor fica Contido (ação FOR CD 15 ou 15 Cortante na rede [CA 13] liberta)."
        },
        {
          "name": "Puxar",
          "desc": "Puxa criatura contida na rede até 6 m; se terminar a 3 m, faz uma Garra como Ação Bônus."
        }
      ],
      "reactions": [
        {
          "name": "Enredar Arma",
          "save": "DES CD 16",
          "desc": "Com rede vazia, atacante corpo a corpo faz TR DES CD 16 ou erra o ataque."
        }
      ],
      "lore": "Caranguejo azul de 6 m que tece redes de algas em 1 min com suas garras farpadas para pescar banhistas e tubarões."
    },
    {
      "id": "tob2_rotsam_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Rotsams",
      "en": "Rotsam Swarm",
      "size": "Grande",
      "type": "Limo",
      "tag": "Enxame de Limos Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 9,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 1,
        "SAB": 9,
        "CAR": 6
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Enxame",
          "desc": "Ocupa espaços alheios, atravessa aberturas Miúdas e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordidas Doentias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "0 m",
          "dmg": "4d4+6d6",
          "dmgType": "Necrótico",
          "save": "CON CD 15",
          "desc": "Alvo no enxame: 10 (4d4) Perfurante + 21 (6d6) Necrótico (metade se ≤metade dos PV) e TR CON CD 15 ou Podridão do Brejo (-2d6 PV máx./24 h)."
        }
      ],
      "lore": "Massa faminta de centenas de rotsams criada por cultos da decadência."
    },
    {
      "id": "tob2_sapphire_jelly",
      "source": "ToB2",
      "priority": 5,
      "name": "Geleia Safira",
      "en": "Sapphire Jelly",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 9,
      "hp": 144,
      "hpFormula": "17d8 + 68",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 18,
        "INT": 3,
        "SAB": 12,
        "CAR": 12
      },
      "saves": {
        "SAB": 4,
        "CAR": 4
      },
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Transformação Gélida",
          "desc": "Passa por 2,5 cm; humanoide morto por ela ergue-se em 1 semana como Corruptor Glacial."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Congelante."
        },
        {
          "name": "Pancada Congelante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Frio",
          "desc": "Acerto: 10 (2d6 + 3) Concussão mais 10 (3d6) Frio."
        },
        {
          "name": "Engolfar",
          "save": "DES CD 15",
          "dmg": "3d6",
          "dmgType": "Frio",
          "desc": "Entra no espaço de Médio ou menor: TR DES CD 15 ou 10 (3d6) Frio e Engolfado (Contido, sem respirar, 21 [6d6] Frio/turno; ação FOR CD 15 escapa ou puxa sofrendo 3d6 Frio; máx. 1)."
        }
      ],
      "lore": "Poça azul cristalina de frio extremo cujas vítimas humanoides erguem-se após 1 semana como Corruptores Glaciais."
    },
    {
      "id": "tob2_stormboar",
      "source": "ToB2",
      "priority": 5,
      "name": "Javali da Tempestade",
      "en": "Stormboar",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Faro de Ferro / Couro Relâmpago / Implacável",
          "desc": "Detecta ferro a 18 m; tocar/acertar a 1,5 m causa 5 (2d4) Elétrico; 1/descanso reduz queda a 0 PV por ≤15 dano para 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Presa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "extraDmg": "2d10 Elétrico",
          "desc": "Acerto: 11 (2d6 + 4) Cortante + 11 (2d10) Elétrico (armadura metálica não mágica sofre -2 CA cumulativo até quebrar em CA 10; após Investida 6 m+: +11 [2d10] Trovão e TR FOR CD 15 ou Caído)."
        },
        {
          "name": "Corrida Relâmpago (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "4d10",
          "dmgType": "Elétrico",
          "desc": "Vira raio movendo 12 m sem oportunidades através de seres/objetos: quem atravessa faz TR DES CD 15 ou 22 (4d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Salto Trovejante (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "3d10",
          "dmgType": "Trovão",
          "desc": "Salta até 6 m: criaturas a 3 m da saída e da chegada fazem TR CON CD 15 ou 16 (3d10) Trovão e empurradas 3 m (metade sem empurrar)."
        }
      ],
      "lore": "Javali de escamas verdes eletrificadas nascido da explosão de uma torre arcana que fareja e devora metais e armaduras."
    },
    {
      "id": "tob2_tembril",
      "source": "ToB2",
      "priority": 5,
      "name": "Tembril",
      "en": "Tembril",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 18,
        "INT": 4,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 8
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Emboscador",
          "desc": "Vantagem na 1ª rodada contra criaturas surpreendidas."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (crítico reduzindo Médio/menor abaixo de metade dos PV máx.: TR CON CD 15 ou decapitação instantânea)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Chilrear Enlouquecedor (Recarga 6)",
          "save": "SAB CD 15",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m: TR SAB CD 15 ou 21 (6d6) Psíquico e Incapacitado 1 min (falha por 5+: loucura de curto prazo; metade sem incapacitar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Ágil",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Esquilo escamoso do tamanho de um urso que decapita humanoides e estoca crânios congelados em ocos de árvores para o inverno."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_primal_oozer",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo Primordial",
      "en": "Primal Oozer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 3,
        "swim": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 6,
        "SAB": 15,
        "CAR": 5
      },
      "saves": {
        "DES": 4
      },
      "resistances": [
        "Perfurante"
      ],
      "immunities": [
        "Ácido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Limo Ácido / Corpo Viscoso",
          "desc": "Tocar/acertar a 1,5 m causa 3 (1d6) Ácido; Vantagem para escapar de agarrões."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas (acertar ambas no mesmo alvo exige TR CON CD 15 ou 7 [2d6] Ácido e Peste Limosa: -5 [2d4] PV máx./24 h; morrer ergue Geleia Ocre em 24 h)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "save": "FOR CD 15",
          "desc": "Acerto: 11 (2d6 + 4) Cortante; TR FOR CD 15 ou Caído."
        }
      ],
      "lore": "Cão pantaneiro viscoso de tentáculos maxilares aliado dos mydnaris cuja doença transforma humanoides mortos em geleias ocres."
    },
    {
      "id": "tob2_tar_ooze",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo de Piche",
      "en": "Tar Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 9,
      "hp": 120,
      "hpFormula": "15d10 + 45",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 16,
        "INT": 1,
        "SAB": 8,
        "CAR": 2
      },
      "immunities": [
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Perigo de Incêndio / Situação Pegajosa",
          "desc": "Fogo o incendeia (até Frio ou água): tocar/acertar a 1,5 m causa 5 (1d10) Fogo e seus ataques ganham +5 (1d10) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Pseudópodes (acertar ambos no mesmo alvo o cobre de piche)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Necrótico",
          "desc": "Acerto: 7 (1d6 + 4) Concussão mais 14 (4d6) Necrótico."
        },
        {
          "name": "Arremessar Piche",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "18 m",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "save": "DES CD 14",
          "desc": "Acerto: 14 (4d6) Necrótico; TR DES CD 14 ou coberto de piche (desl. metade 1 min; pega fogo se tocado por fogo causando 10 [2d10] Fogo/turno; morrer coberto ergue Carniçal de Piche em 1 h)."
        }
      ],
      "lore": "Lama necrótica flamejante formada por restos de carniçais de piche cujo alcatrão queima eternamente quando incendiado."
    },
    {
      "id": "tob2_transcendent_lunarchidna",
      "source": "ToB2",
      "priority": 5,
      "name": "Lunarchidna Transcendente",
      "en": "Transcendent Lunarchidna",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 14,
        "INT": 18,
        "SAB": 12,
        "CAR": 17
      },
      "saves": {
        "CON": 5,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 9
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Contido"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dialeto Obscuro, Élfico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Invisibilidade na Luz / Caminhar na Teia",
          "desc": "Invisível em luz plena ou meia-luz; ignora restrições de teia."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Necrótico; TR CON CD 13 ou PV máx. reduzido igualmente até descanso longo (0 PV máx. mata)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9/18 m",
          "desc": "Acerto: Contido (FOR CD 13 ou destruir [CA 10, 5 PV, vuln. Fogo])."
        },
        {
          "name": "Feixe Lunar (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d6",
          "dmgType": "Radiante",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 15 ou 28 (8d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração (Mago 8º nível)",
          "desc": "Inteligência, CD 15 (+7 ataque). Truques: Ilusão Menor, Mãos Mágicas, Rajada de Veneno, Raio de Gelo. 1º (4): Leque Cromático, Detectar Magia, Mísseis Mágicos, Escudo Arcano. 2º (3): Alterar-se, Sugestão, Teia. 3º (3): Contramagia, Bola de Fogo, Imagem Maior. 4º (2): Tentáculos Negros, Confusão."
        }
      ],
      "lore": "Ápice da lunarchidna sob lua cheia ou gibosa, invisível à luz e capaz de disparar feixes lunares radiantes."
    },
    {
      "id": "tob2_scroll_mummy",
      "source": "ToB2",
      "priority": 5,
      "name": "Múmia de Pergaminho",
      "en": "Scroll Mummy",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 12,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 17,
        "INT": 18,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Corpo de Pergaminhos",
          "desc": "Copia magias de grimórios, pergaminhos ou via Punho Sifonador e pode conjurar cada magia inscrita 1/dia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho Sifonador de Magias."
        },
        {
          "name": "Punho Sifonador de Magias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Energia",
          "save": "CAR CD 15",
          "desc": "Acerto: 7 (1d8 + 3) Concussão + 11 (2d10) Energia; conjurador faz TR CAR CD 15 ou perde 1 espaço de magia aleatório e a múmia inscreve 1 magia desse círculo em suas bandagens (uso 1/dia)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 15 (+7 ataque), só verbal. À vontade: Compreender Idiomas, Raio de Fogo, Mãos Mágicas, Prestidigitação Arcana, Raio Adoecente. 5/dia cada: Imobilizar Pessoa, Infligir Ferimentos, Raio Ardente. 3/dia cada: Rogar Maldição, Medo. 1/dia cada: Tentáculos Negros, Confusão."
        }
      ],
      "lore": "Arcanista envolvido em pergaminhos mágicos imunes ao fogo que rouba e inscreve feitiços diretamente de conjuradores vivos."
    },
    {
      "id": "tob2_swamp_naga",
      "source": "ToB2",
      "priority": 5,
      "name": "Naga do Pântano",
      "en": "Swamp Naga",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 17,
        "INT": 11,
        "SAB": 14,
        "CAR": 17
      },
      "saves": {
        "CON": 6,
        "SAB": 5
      },
      "skills": {
        "Natureza": 3,
        "Persuasão": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Nuvem de Insetos / Rejuvenescimento / Passivismo",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 14 ou 9 (2d8) Veneno e Envenenado 1 min (vento ≥16 km/h dispersa 1 min); renasce em 1d6 dias; insetos e serpentes não a atacam voluntariamente."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d8 Veneno",
          "desc": "Acerto: 17 (3d8 + 4) Perfurante mais 13 (3d8) Veneno."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (3d6 + 4) Concussão, Agarrado (CD 14) e Contido."
        },
        {
          "name": "Conjuração (Feiticeiro 8º nível)",
          "desc": "Carisma, CD 14 (+6 ataque), só verbal. Truques: Luzes Dançantes, Mãos Mágicas, Mensagem, Rajada de Veneno. 1º (4): Enfeitiçar Pessoa, Névoa Obscurecente, Imagem Silenciosa, Sono. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Sugestão. 3º (3): Padrão Hipnótico, Nuvem Fétida, Respirar na Água. 4º (2): Malogro."
        }
      ],
      "lore": "Soberana reptiliana cercada por enxame de insetos que renasce em 1d6 dias salvo se retirada do pântano por 1 ano ou alvo de Desejo."
    },
    {
      "id": "tob2_mountain_nymph",
      "source": "ToB2",
      "priority": 5,
      "name": "Ninfa da Montanha",
      "en": "Mountain Nymph",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "DES": 7,
        "SAB": 7
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 7,
        "Sobrevivência": 7
      },
      "senses": "Visão no Escuro 27 m; Percepção passiva 17",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Previsão da Caçadora / Passo na Montanha / À Queima-Roupa",
          "desc": "Contra alvo com Marca do Caçador tem Vantagem em ataques e TR contra habilidades dele; escala/ignora terreno rochoso; sem Desv. corpo a corpo com arco."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Arco Longo."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante (cria flechas automaticamente; sem Desv. a 1,5 m)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 15, sem componentes materiais. À vontade: Marca do Caçador. 3/dia cada: Passo Nebuloso, Crescer Espinhos. 1/dia: Passos sem Pegadas."
        }
      ],
      "lore": "Caçadora feérica implacável de olhos totalmente negros que persegue por continentes quem explore recursos naturais em excesso."
    },
    {
      "id": "tob2_ogrepede",
      "source": "ToB2",
      "priority": 5,
      "name": "Ogropéia",
      "en": "Ogrepede",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 13,
      "hp": 142,
      "hpFormula": "15d12 + 45",
      "initBonus": -1,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 21,
        "DES": 9,
        "CON": 17,
        "INT": 5,
        "SAB": 5,
        "CAR": 3
      },
      "saves": {
        "SAB": 0
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 7",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Investida Desastrada / Assalto Avassalador",
          "desc": "Mover 3 m+ e acertar Pancada conta como crítico (mas ataques contra ela ganham Vantagem até próx. turno); crítico exige TR SAB CD 16 em 1,5 m do alvo ou Amedrontado 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Pancada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão (ou 8 [1d6 + 5] com ≤metade dos PV; crítico rola dados 3x em vez de 2x)."
        }
      ],
      "lore": "Centopeia necrótica costurada de torsos e cabeças de ogros que investe de forma desastrada garantindo acertos críticos aterrorizantes."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_vexxeh",
      "source": "ToB2",
      "priority": 5,
      "name": "Vexxeh",
      "en": "Vexxeh",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 94,
      "hpFormula": "9d12 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 19,
        "INT": 12,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "FOR": 8,
        "SAB": 3
      },
      "skills": {
        "Intimidação": 4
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
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 10",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planar (Nove Infernos)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Galope Quadrúpede / Vontade Fraca",
          "desc": "Ao usar Correr move 3× seu deslocamento (36 m); Desvantagem em TR contra Enfeitiçado."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras (acertar ambas no mesmo alvo força alvo e raio 1,5 m a TR SAB CD 15 ou Amedrontados 1 turno)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d6 + 5) Cortante."
        }
      ],
      "lore": "Corruptor infernal bestial e impecavelmente educado que serve conjuradores malignos com lealdade literal e pede desculpas enquanto esquarteja vítimas."
    },
    {
      "id": "tob2_wardu",
      "source": "ToB2",
      "priority": 5,
      "name": "Wardu",
      "en": "Wardu",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 4,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 15,
        "CAR": 12
      },
      "saves": {
        "INT": 3,
        "CAR": 4
      },
      "conditionImmunities": [
        "Exaustão",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Dialeto Obscuro (não fala), Telepatia 18 m",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Olhar Segmentado e faz dois ataques de Probóscide."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante curando metade do dano (conjuradores têm Desv. em TR CON de concentração até fim do próx. turno)."
        },
        {
          "name": "Olhar Segmentado",
          "save": "CON CD 15",
          "desc": "Alvo a 9 m: TR CON CD 15 ou sofre 1d4 até fim do próx. turno (1 Cego, 2 Amedrontado, 3 Surdo, 4 Incapacitado)."
        }
      ],
      "lore": "Esfera flutuante carmesim vinda do Platô de Leng que suga o sangue de conjuradores e dispara efeitos mágicos erráticos pelo olho central."
    },
    {
      "id": "tob2_werynax",
      "source": "ToB2",
      "priority": 5,
      "name": "Werynax",
      "en": "Werynax",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 18,
        "INT": 10,
        "SAB": 15,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "SAB": 5
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5,
        "Furtividade": 6
      },
      "resistances": [
        "Energia"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Bote",
          "desc": "Mover 6 m+ antes de Garra força TR FOR CD 15 ou Caído (Mordida como Ação Bônus)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Bombardeio Arcano (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Energia",
          "desc": "Raio 6 m: TR DES CD 15 ou 21 (6d6) Energia e Atordoado até fim do próx. turno (metade sem atordoar)."
        },
        {
          "name": "Cura da Natureza (2/Dia)",
          "desc": "Recupera 13 (3d8) PV e remove doenças, veneno, Cego e Surdo."
        }
      ],
      "lore": "Arminho escamoso gigante com presas e asas prismáticas de mariposa que drena energia de linhas ley naturais."
    },
    {
      "id": "tob2_yavalnoi",
      "source": "ToB2",
      "priority": 5,
      "name": "Yavalnoi",
      "en": "Yavalnoi",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 20,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 8,
        "SAB": 6
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 16",
      "languages": "Aquan, Primordial",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Respira apenas submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Garra e uma Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Explosão Luminosa (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "Inimigos a 9 m: TR SAB CD 15 ou delineados em luz azul 1 min (incapazes de respirar sob a água, dissipando Respirar na Água, e sofrendo Vantagem de ataques do yavalnoi e aliados)."
        },
        {
          "name": "Chamado das Profundezas (1/Dia)",
          "desc": "Convoca 2d4 Caranguejos Gigantes ou 1 Polvo Gigante aliados por 1 h."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Raio do Enfraquecimento, Imagem Silenciosa. 3/dia cada: Controlar Água, Lentidão."
        }
      ],
      "lore": "Sereia aberrante venerada por sahuagins e scrags capaz de procriar com qualquer fera marinha e suprimir a respiração aquática de inimigos."
    },
    {
      "id": "tob2_zeitgeist",
      "source": "ToB2",
      "priority": 5,
      "name": "Zeitgeist",
      "en": "Zeitgeist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 18,
        "CON": 16,
        "INT": 12,
        "SAB": 10,
        "CAR": 6
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Corpo Distorcido pelo Tempo",
          "desc": "Início do turno rola dado: par = Forma Veloz (CA 16, desl. 12 m, Correr/Desengajar bônus); ímpar = Forma Lenta (desl. 6 m, res. Concussão/Perfurante/Cortante não mágicos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Forma Veloz: 3 Rasgos Velozes. Forma Lenta: 2 Pancadas Lentas."
        },
        {
          "name": "Rasgo Veloz (Forma Veloz)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Energia",
          "desc": "Acerto: 6 (1d4 + 4) Cortante mais 7 (2d6) Energia."
        },
        {
          "name": "Pancada Lenta (Forma Lenta)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Energia",
          "desc": "Acerto: 12 (2d8 + 3) Concussão mais 7 (2d6) Energia (crítico derruba Caído)."
        },
        {
          "name": "Grito Atormentado (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 9 m: TR INT CD 15 ou 21 (6d6) Psíquico (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Retroceder (Recarga 4–6)",
          "desc": "Ao sofrer dano ou iniciar turno sob uma condição (mesmo Paralisado/Atordoado), volta o tempo anulando o dano ou a condição."
        }
      ],
      "lore": "Humanoide distorcido por acidentes de magia temporal que alterna aleatoriamente entre forma acelerada (CA 16, 12 m) e lenta (res. física, 6 m)."
    },
    {
      "id": "tob2_zouyu",
      "source": "ToB2",
      "priority": 5,
      "name": "Zouyu",
      "en": "Zouyu",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "6",
      "ac": 17,
      "hp": 114,
      "hpFormula": "12d12 + 36",
      "initBonus": 7,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 24,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "DES": 10,
        "SAB": 4
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 10
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Corredor de Distância / Visão e Olfato Aguçados / Bote",
          "desc": "Corre até 500 km/dia; Vantagem em Percepção visual/olfativa; mover 6 m+ antes de Garra força TR FOR CD 15 ou Caído (Mordida bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Alterar Sorte e faz uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d8+7",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d8 + 7) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 10,
          "reach": "1,5 m",
          "dmg": "2d6+7",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d6 + 7) Cortante."
        },
        {
          "name": "Alterar Sorte",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: Conceder Sorte (Vantagem no próx. teste/ataque/TR) ou Roubar Sorte (TR SAB CD 15 ou Desv. no próx. teste/ataque/TR dando Vantagem ao zouyu)."
        }
      ],
      "lore": "Felino herbívoro do tamanho de um elefante cuja pena caudal concedida voluntariamente produz poção de sorte (mas traz azar se roubada)."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_black_patch",
      "source": "ToB3",
      "priority": 6,
      "name": "Mancha Negra",
      "en": "Black Patch",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 7,
      "hp": 153,
      "hpFormula": "18d10 + 54",
      "initBonus": -3,
      "speed": {
        "walk": 0,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 5,
        "CON": 16,
        "INT": 4,
        "SAB": 6,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 3
      },
      "resistances": [
        "Frio"
      ],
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
        "Caído",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Luminância Mística / Forma Fluida",
          "desc": "Iniciar turno a 27 m vendo-a exige TR SAB CD 15 ou marcha hipnotizado até ela por 1 min (imune 24h após passar); ocupa espaços e passa por 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Pseudópodes (pode trocar um por Sufocamento Viscoso)."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Ácido",
          "desc": "Acerto: 7 (1d6 + 4) Concussão mais 13 (3d8) Ácido."
        },
        {
          "name": "Sufocamento Viscoso",
          "save": "DES CD 15",
          "dmg": "4d8",
          "dmgType": "Ácido",
          "desc": "Alvo no espaço: TR DES CD 15 ou 18 (4d8) Ácido e gruda (desl. metade, sem respirar, 9 [2d8] Ácido/turno, Desv. nadar; ação FOR CD 15 solta; dissolve só carne/osso)."
        }
      ],
      "lore": "Limo aquático negro de reflexos psicodélicos que hipnotiza observadores até 27 m para afogá-los e dissolvê-los."
    },
    {
      "id": "tob3_bearfolk_thunderstomper",
      "source": "ToB3",
      "priority": 6,
      "name": "Povo-Urso Pisoteador do Trovão",
      "en": "Bearfolk Thunderstomper",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo-Urso",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 9,
        "SAB": 14,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "CON": 6
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 5,
        "Percepção": 5,
        "Atuação": 7,
        "Persuasão": 7
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 15",
      "languages": "Comum, Gigante, Umbral",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Passos Enganosos",
          "desc": "Imita passos de gigantes em raio de 800 m (Percepção CD 15 para distinguir)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Pisoteio Trovejante ou Canção de Guerra, e faz uma Mordida e uma Flauta de Guerra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Flauta de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Trovão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão mais 4 (1d8) Trovão."
        },
        {
          "name": "Pisoteio Trovejante",
          "save": "FOR CD 15",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Cubo 4,5 m: TR FOR CD 15 ou 10 (3d6) Trovão e Caído."
        },
        {
          "name": "Canção de Guerra",
          "desc": "Aliados em 18 m ganham Vantagem contra Enfeitiçado e Amedrontado até fim do próx. turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15. À vontade: Luzes Dançantes, Prestidigitação Arcana, Zombaria Perversa. 2/dia cada: Enfeitiçar Pessoa, Disfarçar-se, Reflexos. 1/dia cada: Compulsão, Cativar, Movimentação Livre, Padrão Hipnótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (1/Descanso) / Provocar (2/Dia)",
          "desc": "Frenesi 1 min (res. não mágica + Vantagem de/contra ele); ou alvo a 9 m faz TR CAR CD 15 ou Desv. em ataques/testes/TR 1 turno."
        }
      ],
      "lore": "Bardo povo-urso ruidoso cuja dança percussiva imita passos de gigantes a até 800 m e descarrega ondas sônicas."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_samurai_crab",
      "source": "ToB3",
      "priority": 6,
      "name": "Caranguejo Samurai",
      "en": "Samurai Crab",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 16,
        "INT": 6,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 7
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 5,
        "Furtividade": 3
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Costa"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo (se agarrando dois alvos não pode usar Espada Crustácea)."
        },
        {
          "name": "Espada Crustácea",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão; Médio ou menor fica Agarrado (CD 15; 2 garras)."
        }
      ],
      "bonusActions": [
        {
          "name": "Postura de Luta",
          "desc": "Alterna entre Garra Enfaixada (3 [1d6] Concussão/turno em agarrados), Casco Duro (+2 CA) ou Casco Macio (Vantagem no 1º ataque de espada/turno)."
        }
      ],
      "lore": "Caranguejo duelista com carapaça em forma de elmo e bainha natural que desafia espadachins costeiros para duelos honrados."
    },
    {
      "id": "tob3_abysswalker_derro",
      "source": "ToB3",
      "priority": 6,
      "name": "Derro Andarilho do Abismo",
      "en": "Abysswalker Derro",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d6 + 60",
      "initBonus": 4,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 11,
        "DES": 18,
        "CON": 18,
        "INT": 10,
        "SAB": 7,
        "CAR": 17
      },
      "saves": {
        "FOR": 3,
        "SAB": 1,
        "CAR": 6
      },
      "skills": {
        "Percepção": 1,
        "Furtividade": 7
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Comum, Anão, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Insanidade / Vapores Venenosos",
          "desc": "Vantagem contra Enfeitiçado/Amedrontado; entrar/iniciar turno a 1,5 m exige TR CON CD 15 ou 13 (2d12) Veneno e Envenenado 1 turno (metade sem envenenar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz Mordida, Garra e Cimitarra — ou Mordida e duas Cimitarras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão; Médio ou menor fica Agarrado (CD 15) e Contido."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "lore": "Derro mutado pelo Abismo com garra monstruosa de caranguejo e vapores venenosos vazando da pele cinzenta."
    },
    {
      "id": "tob3_voidwarped_derro",
      "source": "ToB3",
      "priority": 6,
      "name": "Derro Distorcido pelo Vazio",
      "en": "Voidwarped Derro",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d6 + 64",
      "initBonus": 4,
      "speed": {
        "walk": 7.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 18,
        "INT": 13,
        "SAB": 5,
        "CAR": 17
      },
      "saves": {
        "DES": 7,
        "INT": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 0,
        "Persuasão": 6,
        "Furtividade": 7
      },
      "resistances": [
        "Energia",
        "Psíquico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Comum, Anão, Subcomum, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Insanidade / Viajante do Vazio / Armas do Vazio",
          "desc": "Vantagem contra Enfeitiçado/Amedrontado; não precisa de ar/pressão; armas mágicas com +1d6 Frio + 1d6 Energia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas e uma Gavinha do Vazio."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio + 1d6 Energia",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + 3 (1d6) Frio + 3 (1d6) Energia (mágica)."
        },
        {
          "name": "Gavinha do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Frio + 1d6 Energia",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (2d6) Concussão + 3 (1d6) Frio + 3 (1d6) Energia; TR CON CD 15 ou PV máx. reduzido pelo dano total até descanso longo (0 mata)."
        },
        {
          "name": "Discurso do Vazio (Recarga 5–6)",
          "save": "SAB CD 15",
          "dmg": "5d10",
          "dmgType": "Psíquico",
          "desc": "Raio 12 m que ouça: TR SAB CD 15 ou 27 (5d10) Psíquico e Incapacitado 1 turno (metade sem incapacitar)."
        }
      ],
      "lore": "Profeta flutuante do Vazio que sobrevive no vácuo sem ar nem pressão e prega a desintegração da realidade."
    },
    {
      "id": "tob3_hellforged_derro",
      "source": "ToB3",
      "priority": 6,
      "name": "Derro Forjado no Inferno",
      "en": "Hellforged Derro",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 112,
      "hpFormula": "15d6 + 60",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 18,
        "INT": 11,
        "SAB": 7,
        "CAR": 15
      },
      "saves": {
        "DES": 5,
        "CON": 7,
        "CAR": 5
      },
      "skills": {
        "Percepção": 1,
        "Furtividade": 5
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum, Anão, Infernal, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Insanidade / Armas de Fogo Infernal",
          "desc": "Vantagem contra Enfeitiçado/Amedrontado; armas mágicas com +2d6 Fogo (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Machados de Batalha ou três Arremessar Fogo Infernal."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante mais 7 (2d6) Fogo (mágico)."
        },
        {
          "name": "Arremessar Fogo Infernal",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "3d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 12 (3d6 + 2) Fogo e incendeia (5 [1d10] Fogo/turno até ação)."
        }
      ],
      "reactions": [
        {
          "name": "Voz de Autoridade (Recarga 5–6)",
          "save": "SAB CD 15",
          "desc": "Ao ser atingido, grita ordem de 1 palavra (como Comando, ignora idioma): TR SAB CD 15 ou obedece no próx. turno."
        }
      ],
      "lore": "Derro fascinado pela ordem tirânica dos Nove Infernos que comanda inimigos em gritos imperativos."
    },
    {
      "id": "tob3_rimepacted",
      "source": "ToB3",
      "priority": 6,
      "name": "Diabo Pactuado da Geada",
      "en": "Rimepacted",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 15,
        "INT": 9,
        "SAB": 13,
        "CAR": 16
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4,
        "Sobrevivência": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Infernal",
      "habitats": [
        "Ártico",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Diabólica / Vórtice Frígido / Escavador de Neve",
          "desc": "Escava neve/gelo; vento em 4,5 m (ativável, dá Desv. Furtividade) apaga chamas e exige TR FOR CD 15 ou Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras Gélidas ou três Raios de Gelo."
        },
        {
          "name": "Garra Gélida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Frio",
          "desc": "Acerto: 9 (1d10 + 4) Cortante mais 10 (3d6) Frio."
        },
        {
          "name": "Raio de Gelo",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "3d6+3",
          "dmgType": "Frio",
          "desc": "Acerto: 13 (3d6 + 3) Frio e -3 m desl. até fim do próx. turno."
        },
        {
          "name": "Punição Congelante (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d6",
          "dmgType": "Frio",
          "desc": "Raio 9 m: TR CON CD 15 ou 21 (6d6) Frio (falha por 5+: Contido em gelo 1 turno; metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Fúria da Tempestade",
          "desc": "Quando alguém cai Caído pelo Vórtice Frígido, move metade do desl. até ele."
        }
      ],
      "lore": "Alma de viajante morto por hipotermia reforjada em gelo por diabos glaciais que escava neve e derruba inimigos em ventanias."
    },
    {
      "id": "tob3_dire_lionfish",
      "source": "ToB3",
      "priority": 6,
      "name": "Peixe-Leão Atroz",
      "en": "Dire Lionfish",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 17,
        "INT": 3,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Espinhos Venenosos / Investida / Camuflagem em Coral / Respiração Aquática",
          "desc": "Tocar/acertar a 1,5 m causa 7 (2d6) Veneno; Vantagem contra Envenenado e Furtividade em corais; respira apenas submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Cabeçada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 12 (2d8 + 3) Concussão + 7 (2d6) Veneno (+9 [2d8] Perf. após Investida de 9 m+)."
        },
        {
          "name": "Cuspe Pressurizado (Recarga 4–6)",
          "save": "DES CD 14",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "Linha 9 m × 1,5 m: TR DES CD 14 ou 21 (6d6) Concussão, empurrado 6 m e Caído (metade e empurrado 3 m em sucesso)."
        }
      ],
      "lore": "Peixe-leão de 700 kg territorial e belicoso treinado por povo-do-mar como guarda de recifes sagrados."
    },
    {
      "id": "tob3_doom_creeper",
      "source": "ToB3",
      "priority": 6,
      "name": "Trepadeira da Perdição",
      "en": "Doom Creeper",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 137,
      "hpFormula": "25d6 + 50",
      "initBonus": 5,
      "speed": {
        "walk": 4.5,
        "climb": 13.5,
        "burrow": 3
      },
      "attrs": {
        "FOR": 8,
        "DES": 21,
        "CON": 14,
        "INT": 5,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 8,
        "Acrobacia": 8
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 15",
      "languages": "Entende Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Rosa da Morte e faz duas Vinhas Putrefatas."
        },
        {
          "name": "Vinha Putrefata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 12 (2d6 + 5) Cortante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Rosa da Morte",
          "save": "CD 15",
          "desc": "Feixe púrpura em 1 alvo a 18 m (1 min): Pétala Desorientadora (TR INT ou Incapacitado); Aterradora (TR CAR ou Amedrontado); Lenta (TR SAB ou desl. metade, -2 CA/TR DES e sem reações); ou Definhante (TR CON ou vuln. Necrótico e metade da cura mágica)."
        }
      ],
      "lore": "Rosa negra piscante conhecida como Rosa da Morte que devora cadáveres e mortos-vivos nas matas e serve dríades e bruxas da madeira."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_thursir_armorer",
      "source": "ToB3",
      "priority": 6,
      "name": "Armeiro Thursir",
      "en": "Thursir Armorer",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "6",
      "ac": 19,
      "hp": 138,
      "hpFormula": "12d10 + 72",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 23,
        "INT": 12,
        "SAB": 15,
        "CAR": 9
      },
      "saves": {
        "CON": 9
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Anão, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Falsificação Forjada",
          "desc": "Crítico de quem tem proficiência em ferramentas de ferreiro quebra sua armadura (-5 CA; 2º crítico a destrói reduzindo CA a 12)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Golpe Arremessador (se disponível) e faz dois Machados de Batalha (ou 1 Machado e 1 Empurrão de Escudo)."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) ou 16 (2d10 + 5) Cortante."
        },
        {
          "name": "Empurrão de Escudo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "2d4+5",
          "dmgType": "Concussão",
          "save": "FOR CD 16",
          "desc": "Acerto: 10 (2d4 + 5) Concussão; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Golpe Arremessador (Recarga 5–6)",
          "save": "FOR CD 16",
          "desc": "Raio 3 m: TR FOR CD 16 ou empurrado 4,5 m e Caído."
        },
        {
          "name": "Armadura Rúnica (3/Dia)",
          "desc": "Por 1 min, quem o atingir corpo a corpo sofre 4 (1d8) Elétrico e perde reações até próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Canalizar Alma Anã (6 Crânios)",
          "desc": "Ganha Vantagem em testes de ferreiro e ataques com machado/martelo até próx. turno."
        }
      ],
      "lore": "Ferreiro gigante thursir vestido com retalhos fundidos de armaduras anãs que carrega seis crânios rúnicos de anões no cinto."
    },
    {
      "id": "tob3_vapor_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco de Vapor",
      "en": "Vapor Drake",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 15,
        "swim": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 7,
        "SAB": 15,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ascensão Gasosa / Bote Mergulhador / Camuflagem no Pântano",
          "desc": "Voo requer gás de pântano e cessa ao usar Sopro até recarregar; comunica-se com bestas do pântano; Vantagem em Furtividade no brejo."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 15",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR CON CD 15 ou Envenenado 1 min."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (em Bote voador 6 m+: TR FOR CD 13 ou Caído, Mordida bônus)."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "6d8",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 15 ou 27 (6d8) Veneno (se voando, cai imediatamente e quem falhou fica Envenenado 1 min; perde voo até recarregar)."
        }
      ],
      "lore": "Draco pantaneiro sem asas que infla bolsas de gás de pântano para planar e mergulhar sobre invasores."
    },
    {
      "id": "tob3_permafrost_elemental",
      "source": "ToB3",
      "priority": 6,
      "name": "Elemental do Permafrost",
      "en": "Permafrost Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "burrow": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 18,
        "INT": 5,
        "SAB": 15,
        "CAR": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Terran",
      "habitats": [
        "Ártico",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra / Pegadas Gélidas / Portador de Praga",
          "desc": "Atravessa terra/pedra; 3 m ao redor congela (terreno difícil); >15 dano Fogo num turno exige TR CON CD 14 em 3 m ou Praga Primordial (Envenenado, -5 [1d10] PV máx./24 h)."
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
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 13 (2d8 + 4) Concussão mais 7 (2d6) Frio."
        },
        {
          "name": "Esmagamento Pestilento (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "3d6+3d6",
          "dmgType": "Frio",
          "desc": "No solo em 6 m: TR DES CD 14 ou 10 (3d6) Concussão + 10 (3d6) Frio, Caído e infectado com Praga Primordial (metade sem cair/infectar)."
        }
      ],
      "lore": "Elemental de terra congelada que aprisiona pragas ancestrais no gelo — derretê-lo com fogo libera doenças milenares."
    },
    {
      "id": "tob3_mulcher",
      "source": "ToB3",
      "priority": 6,
      "name": "Fungo Triturador",
      "en": "Mulcher",
      "size": "Imenso",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 139,
      "hpFormula": "9d20 + 45",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "burrow": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 6,
        "CON": 20,
        "INT": 4,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fosso Triturador / Caule Central",
          "desc": "Escavar 6 m+ abre fosso 3 m×6 m fundo (TR DES CD 15 ou cai Caído + 14 [4d6] Perf. + Espinho bônus); com Caule exposto (CA 13, 50 PV, vuln. Ácido/Frio/Fogo) regenera 15 PV/turno e 6 m vira terreno difícil (destruir dá Desv. em ataques)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espinho de Micélio."
        },
        {
          "name": "Espinho de Micélio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante; TR FOR CD 15 ou Agarrado (CD 15; máx. 2)."
        },
        {
          "name": "Escavar Armadilha",
          "desc": "Subterrâneo cria cobertura camuflada 6×6 m; quem pisar sofre Reação de Espinho de Micélio (Desv. no TR de agarrão)."
        }
      ],
      "bonusActions": [
        {
          "name": "Expor Caule / Escavação Rápida",
          "desc": "Expõe caule (sem escavar); ou solta agarrados e escava 18 m (oportunidades têm Desv.)."
        }
      ],
      "reactions": [
        {
          "name": "Caule Emergente",
          "desc": "Ao cair <metade dos PV ou sofrer crítico, usa Expor Caule."
        }
      ],
      "lore": "Fungo colossal subterrâneo que abre fossos forrados de espinhos sob as presas e expõe seu caule vulnerável para regenerar."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_plague_harpy",
      "source": "ToB3",
      "priority": 6,
      "name": "Harpia da Peste",
      "en": "Plague Harpy",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 142,
      "hpFormula": "19d8 + 57",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 11,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 27 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Montanha",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Telepatia Limitada / Virulência",
          "desc": "Envia imagens a 27 m; infectados viram contagiosos em 24 h (TR CON CD 15 em 1,5 m)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Canto Fúnebre e faz uma Mordida e duas Garras (2 acertos de Garras em Médio/menor o Agarra [CD 15] com acertos automáticos), ou três Grasnidos Dolorosos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante + 7 (2d6) Necrótico; TR CON CD 15 ou Praga da Harpia (só cura mágica, -10 [3d6] PV máx./24 h; se abatido reduz PV máx. na hora; contagiosa em 1,5 m após 24 h)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d10 + 3) Cortante."
        },
        {
          "name": "Grasnido Doloroso",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "27 m",
          "dmg": "3d6+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 13 (3d6 + 3) Psíquico."
        },
        {
          "name": "Canto Fúnebre",
          "save": "SAB CD 15",
          "desc": "Alvo a 27 m recebe visões telepáticas de entes morrendo: TR SAB CD 15 ou abatido 1 min (Desv. contra veneno/doença)."
        }
      ],
      "lore": "Harpia com cabeça de abutre que infecta vítimas e as deixa fugir para disseminar sua praga contagiosa."
    },
    {
      "id": "tob3_ibexian",
      "source": "ToB3",
      "priority": 6,
      "name": "Ibexiano",
      "en": "Ibexian",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 17,
        "INT": 6,
        "SAB": 14,
        "CAR": 7
      },
      "saves": {
        "FOR": 7,
        "CON": 6
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 5
      },
      "resistances": [
        "Frio",
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Montanha",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Sangue Ígneo / Investida Ígnea",
          "desc": "Ao sofrer dano, raio 1,5 m faz TR DES CD 15 ou 3 (1d6) Fogo; Investida 6 m+ amplia Chifrada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e um Cascos, ou dois Cuspir Fogo."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 13 (2d8 + 4) Concussão + 7 (2d6) Fogo (após Investida 6 m+: +7 [2d6] Fogo e TR FOR CD 15 ou empurrado 3 m e Caído)."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 9 (2d4 + 4) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Cuspir Fogo",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "4d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 16 (4d6 + 2) Fogo."
        },
        {
          "name": "Piroclasma (1/Dia)",
          "save": "DES CD 15",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Avança 9 m até alvo (aliados ibexianos em 15 m juntam-se com Reação): raio 6 m do alvo faz TR DES CD 15 ou 14 (4d6, +1d6/ibexiano extra até 8d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Carneiro demoníaco de cascos flamejantes usado como tropa de choque em cargas explosivas coordenadas."
    },
    {
      "id": "tob3_mortifera",
      "source": "ToB3",
      "priority": 6,
      "name": "Mortífera",
      "en": "Mortifera",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 135,
      "hpFormula": "18d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 8,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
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
          "name": "Aparência Falsa",
          "desc": "Imóvel e submersa parece um canteiro de flores de lótus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Tentáculos Presas e duas Pancadas, ou três Pancadas (pode trocar duas Pancadas por Abocanhar)."
        },
        {
          "name": "Tentáculos Presas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 9 (2d4 + 4) Perfurante + 9 (2d8) Veneno, Agarrado (CD 15) e Contido (máx. 1; início do turno agarrado TR CON CD 15 ou Envenenado 1 min)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (1d12 + 4) Concussão."
        },
        {
          "name": "Abocanhar",
          "save": "FOR CD 15",
          "dmg": "3d6+3d8",
          "dmgType": "Veneno",
          "desc": "Puxa alvo agarrado 1,5 m à bocarra no peito: TR FOR CD 15 ou 10 (3d6) Perf. + 13 (3d8) Veneno (metade em sucesso)."
        },
        {
          "name": "Borrifo Venenoso (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d8",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR DES CD 15 ou 27 (6d8) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Aberração anfíbia sem cabeça com enorme bocarra no torso cujos tentáculos florescem na superfície do pântano fingindo ser um canteiro de lótus."
    },
    {
      "id": "tob3_ice_willow",
      "source": "ToB3",
      "priority": 6,
      "name": "Salgueiro de Gelo",
      "en": "Ice Willow",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 142,
      "hpFormula": "15d10 + 60",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Elétrico",
        "Cortante"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Silvestre",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Degelo",
          "desc": "Imóvel parece salgueiro gelado; sofrer Fogo dá Vantagem em TR contra seus Sincelos por 1 turno."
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
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 13 (2d8 + 4) Concussão mais 7 (2d6) Frio."
        },
        {
          "name": "Queda de Sincelos (Recarga 4–6)",
          "save": "DES CD 15",
          "dmg": "2d8+2d6",
          "dmgType": "Frio",
          "desc": "Raio 3 m: TR DES CD 15 ou 9 (2d8) Perfurante + 7 (2d6) Frio (metade em sucesso)."
        },
        {
          "name": "Rajada de Sincelos (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "4d8+4d6",
          "dmgType": "Frio",
          "desc": "Cone 9 m: TR DES CD 15 ou 18 (4d8) Perfurante + 14 (4d6) Frio (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Sincelos Derretidos",
          "desc": "Ao sofrer Fogo, usa Queda de Sincelos imediatamente se disponível."
        }
      ],
      "lore": "Árvore guardiã despertada por druidas árticos que abriga viajantes perdidos contra nevascas, mas apaga fogueiras com chuva de sincelos."
    },
    {
      "id": "tob3_moonweb",
      "source": "ToB3",
      "priority": 6,
      "name": "Teia-da-Lua",
      "en": "Moonweb",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 16,
        "INT": 1,
        "SAB": 16,
        "CAR": 6
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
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
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Plano Etéreo)",
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Transparente",
          "desc": "Vantagem em Furtividade imóvel ou na meia-luz."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida Dissolvente e uma Gavinhas."
        },
        {
          "name": "Mordida Dissolvente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Ácido",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 9 (2d8) Ácido (cura a teia igual ao Ácido)."
        },
        {
          "name": "Gavinhas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante; TR CON CD 14 ou Paralisado 1 min."
        },
        {
          "name": "Pulso Etéreo (Recarga 6)",
          "save": "CON CD 14",
          "desc": "Raio 9 m: TR CON CD 14 ou parcialmente etéreo (acerta normal a teia-da-lua, mas todos os demais têm res. a seus golpes não mágicos e a teia tem Vantagem contra ele)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Alterna entre Plano Material e Plano Etéreo."
        }
      ],
      "lore": "Água-viva etérea transparente que atravessa ao Plano Material sob a lua cheia para paralisar e dissolver presas."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_silent_crier",
      "source": "ToB3",
      "priority": 6,
      "name": "Arauto Silencioso",
      "en": "Silent Crier",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 16,
        "INT": 10,
        "SAB": 18,
        "CAR": 16
      },
      "skills": {
        "Percepção": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Psíquico"
      ],
      "immunities": [
        "Veneno",
        "Trovão"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 17",
      "languages": "Entende Abissal, Comum e Infernal, mas não fala",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas e usa Badalada do Sino."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Badalada do Sino (Não Repete em Seguida)",
          "save": "CON/SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Trovão",
          "desc": "Afeta até Surdos: Dobre Concussivo (6 m: TR CON CD 15 ou Atordoado 1 turno); Badalada Esmagadora (6 m: TR CON CD 15 ou 18 [4d8] Trovão); Toque Interminável (imóvel, Ação Bônus mantém, 18 m: TR CON CD 15 ou Surdo e sem magias verbais); ou Arauto do Pavor (18 m: TR SAB CD 15 ou Amedrontado 1 min)."
        }
      ],
      "lore": "Figura de olhos e boca costurados que carrega um enorme sino de bronze amaldiçoado preso aos ombros anunciando ruína."
    },
    {
      "id": "tob3_ruin_scarab",
      "source": "ToB3",
      "priority": 6,
      "name": "Escaravelho da Ruína",
      "en": "Ruin Scarab",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 136,
      "hpFormula": "16d10 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "climb": 4.5,
        "fly": 4.5
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 3,
        "SAB": 14,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 5
      },
      "immunities": [
        "Veneno",
        "Trovão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado",
        "Contido"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Submundo)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Carnívora / Passos Silenciosos / Imparável",
          "desc": "Feridos em 3 m sofrem 2 (1d4) Necrótico/turno e cura mágica é metade; Vant. Furtividade e raio 1,5 m fica Surdo; ignora terreno difícil/lentidão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas (pode trocar uma por Rasgar Entranhas)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Necrótico",
          "save": "FOR CD 14",
          "desc": "Acerto: 14 (2d10 + 3) Cortante + 5 (2d4) Necrótico; TR FOR CD 14 ou Caído/empurrado 1,5 m."
        },
        {
          "name": "Rasgar Entranhas",
          "save": "CON CD 15",
          "dmg": "2d10+2d4",
          "dmgType": "Cortante",
          "desc": "Alvo Caído a 1,5 m: TR CON CD 15 ou 11 (2d10) Cortante + 5 (2d4) Necrótico e Incapacitado 1 min (metade sem incapacitar)."
        }
      ],
      "reactions": [
        {
          "name": "Perseguição Implacável",
          "desc": "Quando alguém a 3 m se afasta, move 4,5 m atrás dele."
        }
      ],
      "lore": "Besouro morto-vivo branco-osso perfeitamente silencioso criado por senhores da morte para esquartejar cadáveres e coletar órgãos raros."
    },
    {
      "id": "tob3_sodwose",
      "source": "ToB3",
      "priority": 6,
      "name": "Espantalho de Relva",
      "en": "Sodwose",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 127,
      "hpFormula": "15d8 + 60",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 21,
        "CON": 18,
        "INT": 10,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 8
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 15",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem nas Planícies / Espantalho",
          "desc": "Vantagem em Furtividade na grama; iniciar turno em 3 m exige TR SAB CD 15 ou Amedrontado 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Chicote de Capim."
        },
        {
          "name": "Chicote de Capim",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "save": "FOR CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Cortante; TR FOR CD 15 ou puxado 3 m."
        },
        {
          "name": "Emaranhar (1/Dia)",
          "save": "FOR CD 15",
          "desc": "Raio 6 m a 18 m por 1 min: TR FOR CD 15 ou Contido por raízes (ação FOR CD 15 solta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo na Relva / Armar Laço",
          "desc": "Teleporta 9 m entre gramados; ou arma laço 1,5 m a 9 m (máx. 3; TR FOR CD 15 ou Contido)."
        }
      ],
      "lore": "Planta humanoide trançada de capim que odeia o avanço da civilização sobre as pradarias e arma laços sangrentos contra colonos."
    },
    {
      "id": "tob3_rockwood",
      "source": "ToB3",
      "priority": 6,
      "name": "Madeira-de-Rocha",
      "en": "Rockwood",
      "size": "Enorme",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 94,
      "hpFormula": "9d12 + 36",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 19,
        "INT": 10,
        "SAB": 15,
        "CAR": 10
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Silvestre, Terran",
      "habitats": [
        "Montanha",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra / Raízes Revoltas / Monstro de Cerco",
          "desc": "Atravessa terra/pedra; 4,5 m ao redor é terreno difícil; dobro de dano a estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas Estrondosas (acertar ambas: raio 1,5 m do alvo faz TR DES CD 15 ou 9 [2d8] Concussão e Caído) ou duas Rochas."
        },
        {
          "name": "Pancada Estrondosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 15",
          "desc": "Acerto: 18 (3d8 + 5) Concussão; Grande/menor faz TR FOR CD 15 ou Caído."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/54 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão (sem Desv. a 1,5 m)."
        },
        {
          "name": "Barragem Fóssil (Recarga 6)",
          "save": "DES CD 15",
          "dmg": "8d6",
          "dmgType": "Perfurante",
          "desc": "Cone 9 m: TR DES CD 15 ou 28 (8d6) Perfurante (metade em sucesso; recarrega 1/descanso ao cair <metade PV)."
        }
      ],
      "lore": "Ente petrificado em quartzo e calcedônia que guarda saudades melancólicas de suas folhas e esmaga mineradores e lenhadores."
    },
    {
      "id": "tob3_void_blessed_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro Abençoado pelo Vazio",
      "en": "Void-Blessed Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 8,
        "CON": 19,
        "INT": 5,
        "SAB": 16,
        "CAR": 6
      },
      "saves": {
        "CON": 7,
        "SAB": 6
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 6
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso), Sentido Sísmico 36 m; Percepção passiva 16",
      "languages": "Gigante, Dialeto do Vazio",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Sentidos dos Tentáculos",
          "desc": "Perde Sentido Sísmico enquanto Agarrado ou Contido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Chicote de Tentáculo e uma Mordida do Vazio, ou três Cuspes do Vazio."
        },
        {
          "name": "Chicote de Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Psíquico",
          "save": "INT CD 15",
          "desc": "Acerto: 12 (2d6 + 5) Concussão + 7 (2d6) Psíquico; TR INT CD 15 ou Cego 1 turno."
        },
        {
          "name": "Mordida do Vazio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Cuspe do Vazio",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "2d8+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 12 (2d8 + 3) Necrótico."
        }
      ],
      "reactions": [
        {
          "name": "Estômago Volátil",
          "save": "CON CD 15",
          "dmg": "1d8",
          "dmgType": "Necrótico",
          "desc": "Ao sofrer Conc./Perf./Cort., raio 1,5 m faz TR CON CD 15 ou 4 (1d8) Necrótico e Envenenado 1 turno (+ poça de 4 [1d8] Necrótico a 1,5 m)."
        }
      ],
      "lore": "Ogro roxo sem olhos com tentáculos nos ombros venerado por cultos do Vazio cujos sussurros ressoam ao toque."
    },
    {
      "id": "tob3_pyrite_pile",
      "source": "ToB3",
      "priority": 6,
      "name": "Pilha de Pirita",
      "en": "Pyrite Pile",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 18,
      "hp": 136,
      "hpFormula": "13d10 + 65",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 20,
        "INT": 5,
        "SAB": 8,
        "CAR": 19
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 9",
      "languages": "Entende Anão e Terran, mas não fala",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa / Febre do Ouro / Sentido de Metal",
          "desc": "Imóvel parece pilha de pepitas; Humanoide/xorn em 18 m faz TR SAB CD 15 ou marcha para tocá-la; fareja metais preciosos em 18 m (1,5 km)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas (acertar ambas em Médio/menor o Agarra [CD 16] sofrendo 7 [2d6] Concussão/turno; máx. 1)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 15 (3d6 + 5) Concussão."
        },
        {
          "name": "Arremessar Pepita",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "6/18 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Comer Ouro",
          "desc": "Destrói 52 (8d12) PO de moedas/metais preciosos não mágicos (exceto cobre) do alvo agarrado, curando metade desse valor em PV."
        }
      ],
      "lore": "Elemental de ouro-de-tolo inimigo mortal dos xorns que hipnotiza mineradores com Febre do Ouro para devorar suas moedas (detesta cobre)."
    },
    {
      "id": "tob3_necrotech_reaver",
      "source": "ToB3",
      "priority": 6,
      "name": "Saqueador Necrotec",
      "en": "Necrotech Reaver",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": -2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 7,
        "CON": 18,
        "INT": 3,
        "SAB": 8,
        "CAR": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Comum e Darakhul, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco / Apoio Instável",
          "desc": "Dobro de dano a estruturas; Desvantagem em TR contra cair Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote de Corrente."
        },
        {
          "name": "Chicote de Corrente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "4,5 m",
          "dmg": "4d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 18 (4d6 + 4) Cortante e Agarrado (CD 15; 4 correntes)."
        },
        {
          "name": "Varredura Laminada (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Raio 4,5 m: TR DES CD 15 ou 21 (6d6) Cortante e Caído (falha por 5+: empurrado 4,5 m; metade sem cair)."
        }
      ],
      "lore": "Amálgama de partes de gigantes escorado por andaimes de madeira e correntes laminadas usado na vanguarda de cercos mortos-vivos."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_witchalder",
      "source": "ToB3",
      "priority": 6,
      "name": "Amieiro-Bruxo",
      "en": "Witchalder",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 9,
        "CON": 18,
        "INT": 9,
        "SAB": 16,
        "CAR": 10
      },
      "saves": {
        "DES": 2,
        "SAB": 6
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 6,
        "Furtividade": 2
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Entende Silvestre, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Raízes Profundas / Aparência Falsa / Regeneração Solar",
          "desc": "Vant. contra movimento forçado; imóvel parece amieiro doente; regenera 5 PV/turno ao sol; fala com plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas (pode trocar uma por Estrangular)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (4d6 + 4) Concussão e Agarrado (CD 15; máx. 2 Médios/menores)."
        },
        {
          "name": "Estrangular",
          "save": "FOR CD 15",
          "dmg": "4d6+4",
          "dmgType": "Concussão",
          "desc": "Alvo agarrado: TR FOR CD 15 ou 18 (4d6 + 4) Concussão e sem respirar/falar/magias verbais até soltar (metade sem sufocar)."
        },
        {
          "name": "Nuvem de Pólen (Recarga 6)",
          "save": "CON CD 15",
          "dmg": "5d8",
          "dmgType": "Veneno",
          "desc": "Raio 4,5 m: TR CON CD 15 ou 22 (5d8) Veneno e Incapacitado 1 min (metade sem incapacitar)."
        },
        {
          "name": "Moldar Madeira",
          "save": "DES CD 15",
          "desc": "Deforma objeto de madeira ≤1,5 m a 9 m (portado TR DES CD 15; arma corpo a corpo dá Desv., distância inutilizada)."
        }
      ],
      "lore": "Árvore corrompida por bruxas da mata que se move sobre raízes carnudas para estrangular invasores e deformar armas de madeira."
    },
    {
      "id": "tob3_wilderness_crone",
      "source": "ToB3",
      "priority": 6,
      "name": "Anciã Selvagem",
      "en": "Wilderness Crone",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 17,
        "INT": 15,
        "SAB": 18,
        "CAR": 8
      },
      "saves": {
        "CON": 6,
        "SAB": 7
      },
      "skills": {
        "Medicina": 7,
        "Natureza": 8,
        "Furtividade": 3
      },
      "resistances": [
        "Perfurante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Pacifismo Animal / Falar com Feras e Plantas",
          "desc": "Bestas (INT ≤3) não a atacam voluntariamente; fala com bestas e plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Cajado Selvagem."
        },
        {
          "name": "Cajado Selvagem",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Energia",
          "desc": "Acerto: 10 (2d6 + 3) Concussão mais 4 (1d8) Energia."
        },
        {
          "name": "Sopro de Agulhas (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "8d6",
          "dmgType": "Perfurante",
          "desc": "Cone 9 m: TR DES CD 15 ou 28 (8d6) Perfurante (variantes: Neve = Frio+Perf., Pedra = Veneno, Cinzas = Fogo; metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 15, sem materiais. À vontade: Ilusão Menor, Caminhar em Árvores. 3/dia cada: Bom Fruto, Imobilizar Pessoa, Localizar Animais ou Plantas. 1/dia cada: Comunhão com a Natureza, Remover Maldição."
        }
      ],
      "reactions": [
        {
          "name": "Golpe Transmigratório",
          "desc": "Ao matar um Humanoide, pode reencarná-lo imediatamente como uma Besta de ND ≤ seu ND/nível."
        }
      ],
      "lore": "Feérica guardiã solitária (não é bruxa maligna) de pele de casca de árvore que reencarna caçadores abatidos em bestas selvagens."
    },
    {
      "id": "tob3_apostle",
      "source": "ToB3",
      "priority": 6,
      "name": "Apóstolo",
      "en": "Apostle",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 117,
      "hpFormula": "18d8 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 15,
        "INT": 10,
        "SAB": 18,
        "CAR": 14
      },
      "saves": {
        "SAB": 7,
        "CAR": 5
      },
      "skills": {
        "Intuição": 7,
        "Persuasão": 5,
        "Religião": 3
      },
      "senses": "Percepção passiva 10",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Recompensa da Fé",
          "desc": "Recebe automaticamente os benefícios de sua Bênção e recupera metade dos PV sempre que cura outra criatura."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Maças ou três Raios Divinos (pode trocar um por Conjuração)."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Radiante",
          "desc": "Acerto: 4 (1d6 + 1) Concussão mais 9 (2d8) Radiante ou Necrótico."
        },
        {
          "name": "Raio Divino",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "36 m",
          "dmg": "2d8+4",
          "dmgType": "Radiante",
          "desc": "Acerto: 13 (2d8 + 4) Radiante ou Necrótico."
        },
        {
          "name": "Destruir Mortos-Vivos (2/Dia)",
          "save": "SAB CD 15",
          "dmg": "8d6",
          "dmgType": "Radiante",
          "desc": "Mortos-Vivos em 9 m: TR SAB CD 15 ou 28 (8d6) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 15. À vontade: Orientação, Estabilizar, Taumaturgia. 3/dia cada: Bênção, Curar Ferimentos (3º), Imobilizar Pessoa, Restauração Menor. 1/dia cada: Rogar Maldição, Luz do Dia, Movimentação Livre, Curar Ferimentos em Massa, Revivificar."
        }
      ],
      "lore": "Clérigo devoto defensor de sua congregação que se cura pela metade sempre que cura aliados."
    },
    {
      "id": "tob3_merchant_captain",
      "source": "ToB3",
      "priority": 6,
      "name": "Capitão Mercante",
      "en": "Merchant Captain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 104,
      "hpFormula": "19d8 + 19",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 13,
        "INT": 14,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CAR": 7
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 4,
        "Atuação": 7,
        "Persuasão": 7,
        "Prestidigitação": 6
      },
      "senses": "Percepção passiva 14",
      "languages": "Comum + quaisquer dois idiomas",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Lábia Rápida e faz três Floretes ou três Chistes (pode trocar um por Conjuração)."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Chiste",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "3d6+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 14 (3d6 + 4) Psíquico."
        },
        {
          "name": "Lábia Rápida",
          "save": "CAR CD 15",
          "desc": "Alvo a 9 m: TR CAR CD 15 ou Desv. no próx. TR SAB até fim do próx. turno do capitão."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15. À vontade: Compreender Idiomas, Mãos Mágicas, Consertar. 3/dia cada: Acalmar Emoções, Cativar, Heroísmo. 1/dia cada: Confusão, Movimentação Livre."
        }
      ],
      "reactions": [
        {
          "name": "Inspiração (4/Dia)",
          "desc": "Força criatura a 9 m que falhou em ataque, teste ou TR a re-rolar o dado."
        }
      ],
      "lore": "Líder de grandes caravanas mercantes de língua afiada capaz de desconcertar adversários e inspirar guardas a re-rolar falhas."
    },
    {
      "id": "tob3_urushi_constrictor",
      "source": "ToB3",
      "priority": 6,
      "name": "Constritora Urushi",
      "en": "Urushi Constrictor",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 14,
      "hp": 133,
      "hpFormula": "14d10 + 56",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 18,
        "INT": 3,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Concussão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem na Selva / Folhas Venenosas / Praga Urushi",
          "desc": "Vant. Furtividade na selva; tocar/acertar a 1,5 m causa 7 (2d6) Veneno; doença dá Desv. em concentração e testes/TR DES e CAR (2 sucessos CON CD 15/descanso longo curam)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Mordida e uma Constrição Venenosa."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Constrição Venenosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "save": "CON CD 15",
          "desc": "Acerto: 12 (2d8 + 3) Concussão, Agarrado (CD 15), Contido e 10 (3d6) Veneno/turno + TR CON CD 15 ou Praga Urushi (máx. 1)."
        }
      ],
      "lore": "Píton fundida a trepadeiras urticantes tóxicas cujo abraço causa bolhas dolorosas que prejudicam concentração e destreza."
    },
    {
      "id": "tob3_gryllus_swarm",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Gryllus",
      "en": "Gryllus Swarm",
      "size": "Grande",
      "type": "Constructo",
      "tag": "Enxame de Constructos Miúdos",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 110,
      "hpFormula": "17d10 + 17",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 13,
        "INT": 6,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Ácido",
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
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
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Imutável",
          "desc": "Imune a qualquer magia ou efeito que altere sua forma."
        },
        {
          "name": "Preso ao Livro / Nas Margens / Enxame",
          "desc": "Perde 1 PV máx./min a >18 m do livro (destruir livro: TR CON CD 11 ou cai a 10 PV; vincula novo em descanso curto); entra/sai do livro por metade do desl."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Nos Joelhos ou Nos Olhos (pode trocar um por Madeira!)."
        },
        {
          "name": "Nos Joelhos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "0 m",
          "dmg": "4d8",
          "dmgType": "Cortante",
          "save": "CON CD 15",
          "desc": "Alvo no enxame: 18 (4d8) Cortante (ou 8 [2d4 + 3] se ≤metade PV); TR CON CD 15 ou -3 m desl. 1 turno."
        },
        {
          "name": "Nos Olhos",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "dmg": "4d8",
          "dmgType": "Perfurante",
          "save": "SAB CD 15",
          "desc": "Acerto: 18 (4d8) Perfurante (ou 8 [2d4 + 3] se ≤metade PV); TR SAB CD 15 ou Cego 1 turno."
        },
        {
          "name": "Madeira!",
          "save": "FOR CD 15",
          "desc": "Alvo no enxame: TR FOR CD 15 ou Caído (+ Nos Joelhos como Ação Bônus)."
        }
      ],
      "lore": "Ilustrações de margem de grimórios trazidas à vida por transmutação para proteger livros preciosos contra leitores indesejados."
    },
    {
      "id": "tob3_wild_sirocco",
      "source": "ToB3",
      "priority": 6,
      "name": "Siroco Selvagem",
      "en": "Wild Sirocco",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 13,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 5,
        "SAB": 10,
        "CAR": 7
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente",
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Auran, Ignan",
      "habitats": [
        "Deserto",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Turbilhão Flamejante / Suscetibilidade à Água",
          "desc": "Passa por 2,5 cm/ocupa espaços (tocar/golpear/entrar no espaço causa 3 [1d6] Fogo + TR FOR CD 15 ou Caído); sofre 1 Frio/4 L ou 1,5 m na água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Ígnea."
        },
        {
          "name": "Pancada Ígnea",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 11 (2d6 + 4) Concussão mais 7 (2d6) Fogo."
        },
        {
          "name": "Ventos Escaldantes (Recarga 5–6)",
          "save": "FOR CD 15",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Raio 3 m: TR FOR CD 15 ou 21 (6d6) Fogo, incendeia (+3 [1d6] Fogo/turno até ação) e é arremessado 6 m Caído (1d6/3 m impacto)."
        }
      ],
      "lore": "Redemoinho de chamas nascido entre os Planos do Ar e do Fogo que arranca árvores e incinera tudo em seu caminho."
    },
    {
      "id": "tob3_tatzelwurm",
      "source": "ToB3",
      "priority": 6,
      "name": "Tatzelwurm",
      "en": "Tatzelwurm",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "DES": 5,
        "CON": 6,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Colina",
        "Montanha",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sangue Venenoso / Bote",
          "desc": "Ao sofrer Perf./Cort., raio 1,5 m faz TR CON CD 14 ou 5 (2d4) Veneno; comer sua carne envenena por 8 h."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d4 + 3) Cortante (após Bote 6 m+: TR FOR CD 14 ou Caído, Mordida bônus)."
        },
        {
          "name": "Sopro Venenoso (Recarga 6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Cone 4,5 m: TR CON CD 14 ou 21 (6d6) Veneno e Envenenado 1 min (metade sem envenenar)."
        }
      ],
      "legendaryActions": [
        {
          "name": "Mover",
          "cost": 1,
          "desc": "Move 6 m sem oportunidades."
        },
        {
          "name": "Silvo Furioso / Caudada (2 Ações)",
          "cost": 2,
          "desc": "Raio 9 m faz TR SAB CD 13 ou Amedrontado 1 turno; ou raio 3 m faz TR FOR CD 14 ou Caído."
        }
      ],
      "lore": "Dragão menor serpentino com cabeça felina, sangue cáustico e silvos aterrorizantes que usa iscas para emboscar montarias."
    },
    {
      "id": "tob3_thripper",
      "source": "ToB3",
      "priority": 6,
      "name": "Thripper",
      "en": "Thripper",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Thripper",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 104,
      "hpFormula": "16d8 + 32",
      "initBonus": 4,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 15,
        "INT": 11,
        "SAB": 16,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 6,
        "Furtividade": 7
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 16",
      "languages": "Thrippish, Dialeto do Vazio",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Armas Ruína-de-Fadas / Sentido Feérico / Asas Macias",
          "desc": "Armas são ferro frio/mágicas/Energia contra Feéricos; fareja feéricos em 18 m (1,5 km); voa 12 m mas precisa pousar no fim do turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças Extratoras ou dois Chilreios Desorientadores."
        },
        {
          "name": "Lança Extratora",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (Energia em Feéricos) + 7 (2d6) Necrótico (reduz PV máx. e cura thripper em metade do Necrótico)."
        },
        {
          "name": "Chilreio Desorientador",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "3d8+3",
          "dmgType": "Trovão",
          "save": "SAB CD 14",
          "desc": "Acerto: 16 (3d8 + 3) Trovão; TR SAB CD 14 ou Caído."
        }
      ],
      "reactions": [
        {
          "name": "Anular Encanto",
          "desc": "Anula magia de Encantamento ou Ilusão a 9 m (teste +6, CD 10 + círculo)."
        }
      ],
      "lore": "Caçador insectoide de outra dimensão que se sustenta de sangue feérico com lanças de ferro frio e contra-mágica contra ilusões."
    },
    {
      "id": "tob3_tumor_troll",
      "source": "ToB3",
      "priority": 6,
      "name": "Troll Tumor",
      "en": "Tumor Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 13,
      "hp": 125,
      "hpFormula": "10d10 + 70",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 7,
        "CON": 24,
        "INT": 5,
        "SAB": 7,
        "CAR": 5
      },
      "saves": {
        "SAB": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Gigante",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração / Crescimento Descontrolado",
          "desc": "Regenera 10 PV/turno (Ácido/Fogo trava) ganhando teratoma aleatório (d6, máx. 3): 1-Vant. Percepção audit./olfat.; 2-Imune Caído; 3-Imune Amedrontado/Exaustão; 4-Membro gruda causando 3 (1d6) Veneno/turno ao arremessar; 5-Percepção às Cegas 18 m; 6-Desv. em testes/TR não-ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas e duas Garras (pode trocar uma Garra por Arremessar Membro sem Desv. a 1,5 m)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Arremessar Membro (Gasta 1 Teratoma)",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "6/18 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 9 (2d4 + 4) Concussão mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Troll atormentado por mutação regenerativa descontrolada que cria teratomas bizarros (até 3) e os arranca para atirar nos inimigos."
    },
    {
      "id": "tob3_xecha",
      "source": "ToB3",
      "priority": 6,
      "name": "Xecha",
      "en": "Xecha",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 133,
      "hpFormula": "14d8 + 70",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 20,
        "INT": 11,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "DES": 6,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 6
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
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 12",
      "languages": "Abissal, Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Inferiores)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Amorfo / Assumir os Mortos / Transparente",
          "desc": "Passa por 30 cm; veste cadáver (<24 h) Pequeno–Grande por 2d4 dias (15+ dano/turno exige TR CON CD 15 ou ejeta); imóvel exige Percepção CD 16."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Pseudópodes ou três Pancadas."
        },
        {
          "name": "Pseudópode (Forma Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 13 (3d6 + 3) Concussão mais 7 (2d6) Ácido."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Sobrecarga Sensorial (Recarga 5–6)",
          "save": "INT CD 15",
          "dmg": "7d6",
          "dmgType": "Psíquico",
          "desc": "Vivos em 6 m: TR INT CD 15 ou 24 (7d6) Psíquico, Cego e Surdo 1 turno (metade sem condições)."
        }
      ],
      "lore": "Espião corruptor gelatinoso verde-azulado com esqueleto flutuante que se despeja dentro de cadáveres frescos para pilotá-los por dias."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_song_angel",
      "source": "CC",
      "priority": 7,
      "name": "Anjo da Canção",
      "en": "Song Angel",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "6",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 16,
        "INT": 18,
        "SAB": 18,
        "CAR": 21
      },
      "saves": {
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Intuição": 7,
        "Atuação": 11
      },
      "resistances": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 36 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Armas Angélicas",
          "desc": "Armas mágicas com +4d8 Radiante (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "4d8 Radiante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante mais 18 (4d8) Radiante (mágica)."
        },
        {
          "name": "Trompa da Explosão (Recarga 5–6)",
          "save": "CON CD 15",
          "dmg": "5d6",
          "dmgType": "Trovão",
          "desc": "Cone 9 m: TR CON CD 15 ou 17 (5d6) Trovão (35 [10d6] e Desv. em vidro/cristal) e Surdo 1 min (metade sem ensurdecer)."
        },
        {
          "name": "Trompa dos Espíritos (1/Descanso Longo)",
          "desc": "Invoca 10 (3d4 + 3) espíritos guerreiros (Guerreiros Tribais, 1 deles Berserker) por 1 h."
        },
        {
          "name": "Mudar Forma",
          "desc": "Polimorfa em Humanoide de ND ≤6."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 16, sem materiais. À vontade: Alterar-se, Acalmar Emoções, Enfeitiçar Pessoa, Criar Alimentos, Detectar o Bem e Mal. 3/dia cada: Cativar, Silêncio, Zona da Verdade. 1/dia cada: Dança Irresistível, Curar Ferimentos em Massa."
        }
      ],
      "reactions": [
        {
          "name": "Inspiração Celestial",
          "desc": "Permite que criatura que falhou em teste, TR ou ataque re-role com Vantagem."
        }
      ],
      "lore": "Anjo dourado cuja pele registra cada nota que canta, liderando exércitos de mortais com inspiração divina."
    },
    {
      "id": "cc_clockwork_assassin",
      "source": "CC",
      "priority": 7,
      "name": "Assassino Mecânico",
      "en": "Clockwork Assassin",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 16,
      "hp": 99,
      "hpFormula": "18d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 12,
        "INT": 12,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "DES": 6,
        "CON": 4
      },
      "skills": {
        "Acrobacia": 6,
        "Furtividade": 9,
        "Investigação": 4,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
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
          "name": "Assassinar / Ataque Furtivo / Núcleo Explosivo / Suscetibilidade Psíquica",
          "desc": "Crítico em surpresos; +10 (3d6) Furtivo; ao morrer explode em 1,5 m (TR DES CD 13 ou 10 [3d6] Fogo); dano Psíquico dá Desv. em tudo 1 turno; salta 6 m/3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Florete."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d10 Veneno",
          "save": "CON CD 15",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante; TR CON CD 15 ou 11 (2d10) Veneno e Envenenado 1 min."
        },
        {
          "name": "Desmontagem",
          "desc": "Vira cilindro serpentino passando por 15 cm (não ataca; ataques contra ele têm Vantagem)."
        }
      ],
      "lore": "Autômato assassino letal de engrenagens silenciosas que se desmonta para atravessar dutos e explode em vapor escaldante ao ser destruído."
    },
    {
      "id": "cc_bearfolk_chieftain",
      "source": "CC",
      "priority": 7,
      "name": "Chefe Povo-Urso",
      "en": "Bearfolk Chieftain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo-Urso",
      "alignment": "Caótico e Bom",
      "cr": "6",
      "ac": 17,
      "hp": 130,
      "hpFormula": "20d8 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 14,
        "CON": 16,
        "INT": 9,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 5,
        "SAB": 5
      },
      "skills": {
        "Atletismo": 11,
        "Intuição": 5,
        "Intimidação": 7,
        "Persuasão": 4,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Bruto / Investida Selvagem",
          "desc": "+1 dado de arma (incluso); Investida 6 m+ derruba (TR FOR CD 15)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Machados de Batalha e uma Mordida."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d8 + 5) ou 16 (2d10 + 5) Cortante (Investida 6 m+: TR FOR CD 15 ou Caído, Mordida bônus)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d6 + 5) Perfurante."
        },
        {
          "name": "Liderança (1/Descanso)",
          "desc": "Por 1 min, usa Reação para somar +1d4 a ataque ou TR de aliado visível em 9 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (1/Descanso)",
          "desc": "Por 1 min ganha res. Conc./Perf./Cort. não mágicos e Vantagem em ataques (ataques contra ele têm Vantagem)."
        }
      ],
      "lore": "Líder veterano de pelo branco de um clã povo-urso empunhando seu machado-totem de soberania."
    },
    {
      "id": "cc_echo_demon",
      "source": "CC",
      "priority": 7,
      "name": "Demônio do Eco",
      "en": "Echo",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 20,
        "CON": 18,
        "INT": 14,
        "SAB": 18,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 8,
        "Persuasão": 6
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Celestial",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Cacofonia",
          "desc": "Quem puder ouvi-lo em 30 m tem Desvantagem em concentração."
        }
      ],
      "actions": [
        {
          "name": "Garras de Ferro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "save": "CON CD 15",
          "desc": "Acerto: 14 (2d8 + 5) Cortante; se usar armadura metálica faz TR CON CD 15 ou Surdo 1 turno."
        },
        {
          "name": "Em Todo Lugar ao Mesmo Tempo (Recarga 5–6)",
          "desc": "Teleporta até 18 m e faz 1 Garras de Ferro com Vantagem como Ação Bônus."
        },
        {
          "name": "Ecos do Abismo (1/Dia)",
          "save": "SAB CD 15",
          "desc": "Raio 18 m: TR SAB CD 15 ou Atordoado 1 turno e Desv. em testes de INT até descanso longo."
        }
      ],
      "lore": "Alma de um mentiroso execrável transformada em demônio-morcego que repete todas as mentiras já contadas atrapalhando conjuradores."
    },
    {
      "id": "cc_child_of_yggdrasil",
      "source": "CC",
      "priority": 7,
      "name": "Filho de Yggdrasil",
      "en": "Child of Yggdrasil",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d10 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 14,
        "INT": 10,
        "SAB": 18,
        "CAR": 8
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Ácido",
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
      "languages": "Comum, Gigante",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Camuflagem Florestal",
          "desc": "Vantagem em Furtividade em florestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 7 (1d8 + 3) Cortante mais 7 (2d6) Ácido."
        },
        {
          "name": "Toque Ácido",
          "desc": "Destrói um objeto não mágico solto (corda, tábua, caldeirão)."
        }
      ],
      "lore": "Muda arbórea aberrante nascida de ovos de dragão untados com seiva da Árvore do Mundo que escala penhascos sibilando."
    },
    {
      "id": "cc_crimson_mist",
      "source": "CC",
      "priority": 7,
      "name": "Névoa Carmesim",
      "en": "Crimson Mist",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 20,
        "CON": 18,
        "INT": 5,
        "SAB": 13,
        "CAR": 8
      },
      "saves": {
        "DES": 8,
        "SAB": 4,
        "CAR": 2
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Trovão"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende os idiomas que conhecia como vampiro, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Pseudocorpóreo / Banquete Sanguíneo / Fraquezas de Vampiro",
          "desc": "Passa por onde ar passa; Necrótico reduz PV máx. e cura metade na névoa; proibição, água corrente 20 Energia, sol 20 Radiante."
        }
      ],
      "actions": [
        {
          "name": "Engolfar",
          "save": "DES CD 15",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Move e entra no espaço de Médio/menor: TR DES CD 15 ou 15 (4d6) Necrótico, Contido, sem respirar e +15 (4d6) Necrótico/turno (ação FOR CD 14 solta; terceiro sofre 14 [4d6] Necrótico ao puxar; máx. 1)."
        }
      ],
      "lore": "Nuvem de sangue pensante nascida de um vampiro destruído pelo sol enquanto se alimentava, que drena sangue e memórias de suas presas."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_fey_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco Feérico",
      "en": "Fey Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 82,
      "hpFormula": "15d6 + 30",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 24
      },
      "attrs": {
        "FOR": 6,
        "DES": 20,
        "CON": 15,
        "INT": 15,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 8,
        "CON": 5,
        "SAB": 6
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 7,
        "Percepção": 6,
        "Furtividade": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Comum, Dracônico, Silvestre, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "save": "CON CD 16",
          "desc": "Acerto: 10 (2d4 + 5) Perfurante; TR CON CD 16 ou Envenenado 1 h."
        },
        {
          "name": "Sopro Desconcertante (Recarga 5–6)",
          "save": "SAB CD 16",
          "desc": "Cone 4,5 m: TR SAB CD 16 ou Enfeitiçado 1 min (sem Ações Bônus/Reações e Desv. em testes/TR INT/SAB/CAR)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, +7 ataque, sem materiais. À vontade: Enfeitiçar Pessoa, Leque Cromático, Área Escorregadia. 3/dia cada: Padrão Hipnótico, Localizar Criatura, Sugestão. 1/dia cada: Dominar Pessoa, Polimorfose."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade Superior",
          "desc": "Fica Invisível (concentração)."
        }
      ],
      "lore": "Draco caprichoso abençoado por deuses dracônicos que fica invisível à vontade e manipula mortais por diversão."
    },
    {
      "id": "cc_dracotaur",
      "source": "CC",
      "priority": 7,
      "name": "Dracotauro",
      "en": "Dracotaur",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 17,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 3,
      "speed": {
        "walk": 15,
        "burrow": 6
      },
      "attrs": {
        "FOR": 21,
        "DES": 17,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 15
      },
      "saves": {
        "CON": 6,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 8,
        "Intimidação": 5,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dracônico, Élfico",
      "habitats": [
        "Planície",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida",
          "desc": "+14 (4d6) Perfurante na Mordida após mover 9 m em linha reta."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garras, ou dois Arcos Longos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante + 7 (2d6) Elétrico (+14 [4d6] após Investida 9 m+)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "45/180 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante."
        },
        {
          "name": "Flecha Relâmpago (1/Descanso) / Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d10",
          "dmgType": "Elétrico",
          "desc": "Flecha explode em raio 6 m a 45 m (TR DES CD 15 ou 28 [8d6] Elétrico); ou Sopro em linha 18×1,5 m (TR DES CD 15 ou 33 [6d10] Elétrico; metade em sucesso)."
        }
      ],
      "lore": "Centauro dracônico de escamas azuis (variantes dos Quatro Ventos: vermelho/Fogo, amarelo/Trovão/voo, verde/Veneno/natação) armado com flechas trovejantes."
    },
    {
      "id": "cc_elf_deathsworn",
      "source": "CC",
      "priority": 7,
      "name": "Elfo Juramentado da Morte",
      "en": "Deathsworn",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 82,
      "hpFormula": "15d8 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 19,
        "CON": 12,
        "INT": 11,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Percepção": 7,
        "Furtividade": 10,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 17",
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
          "name": "Audição e Visão Aguçadas / Ataque Surpresa",
          "desc": "Vant. Percepção; +10 (3d6) contra alvo surpreso na 1ª rodada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo ou quatro ataques à distância."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 7,
          "range": "45/180 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Saraivada (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "4d8+2d6",
          "dmgType": "Perfurante",
          "desc": "Cone 9 m: TR DES CD 15 ou 18 (4d8) Perfurante + 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo do Arqueiro / Viajante Furtivo / Seta Mortal (3/Dia)",
          "desc": "Desengaja, Esconde-se ou imbui flecha disparada com +7 (2d6) Fogo."
        }
      ],
      "lore": "Arqueiro de elite devoto do deus élfico da guerra que conversa com seu arco ancestral e dispara quatro flechas por turno."
    },
    {
      "id": "cc_fragrite",
      "source": "CC",
      "priority": 7,
      "name": "Fragrita",
      "en": "Fragrite",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 14,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 15,
        "INT": 6,
        "SAB": 8,
        "CAR": 8
      },
      "resistances": [
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Terran",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem e Deslizar na Areia",
          "desc": "Na Forma de Areia: escava 15 m sem perturbar, passa por 2,5 cm, imune a Agarrado e Vant. Furtividade; na Forma de Vidro: vuln. Trovão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Golpe."
        },
        {
          "name": "Golpe",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão (ou 16 [3d8 + 3] Cortante se em Forma de Vidro com <metade PV)."
        },
        {
          "name": "Explosão Espontânea (Forma de Vidro; Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "6d8",
          "dmgType": "Cortante",
          "desc": "Sofre 5 (2d4) PV; raio 4,5 m faz TR DES CD 14 ou 27 (6d8) Cortante (metade em sucesso) e vira areia."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre Forma de Areia e Forma de Vidro."
        }
      ],
      "lore": "Elemental de fulgurito nascido onde relâmpagos vitrificam dunas, alternando entre areia escavadora e vidro cortante explosivo."
    },
    {
      "id": "cc_elf_servant_of_the_vine",
      "source": "CC",
      "priority": 7,
      "name": "Servo da Videira Elfo",
      "en": "Servant of the Vine",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 16,
      "hp": 72,
      "hpFormula": "16d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 11,
        "INT": 13,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "SAB": 6,
        "CAR": 5
      },
      "skills": {
        "Medicina": 6,
        "Percepção": 6,
        "Persuasão": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Inspirar Arte (3/Dia)",
          "desc": "Concede Vantagem em Acrobacia, Prestidigitação ou Atuação a até 6 criaturas em 15 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Corte Embriagado."
        },
        {
          "name": "Corte Embriagado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "save": "CON CD 14",
          "desc": "Acerto: 5 (1d6 + 2) Cortante; TR CON CD 14 ou Envenenado 1 min."
        },
        {
          "name": "Sopro Estuporoso (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "Cone 4,5 m: TR CON CD 14 ou 21 (6d6) Veneno e adormece 1 min (acorda Envenenado até descanso; metade sem dormir)."
        },
        {
          "name": "Conjuração",
          "desc": "Clérigo 11º, Sabedoria CD 14, +6 ataque. Truques: Orientação, Luz, Chama Sagrada, Taumaturgia. 1º (4): Bênção, Criar/Destruir Vinho, Curar Ferimentos, Santuário. 2º (3): Imobilizar Pessoa, Restauração Menor, Proteção contra Veneno. 3º (3): Rogar Maldição, Dissipar Magia. 4º (3): Guardião da Fé, Movimentação Livre. 5º (2): Praga. 6º (1): Doença Plena, Cura Completa."
        }
      ],
      "lore": "Clérigo festivo do deus élfico do vinho e das artes que inspira artistas e deixa tavernas inteiras inconscientes de embriaguez."
    },
    {
      "id": "cc_fleshpod_hornet",
      "source": "CC",
      "priority": 7,
      "name": "Vespa Vagem-de-Carne",
      "en": "Fleshpod Hornet",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d10 + 32",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Aérea",
          "desc": "Voar 6 m+ antes de Pancada força TR FOR CD 13 ou alvo cai Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Pancada e um Ferrão."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão (Investida Aérea 6 m+: TR FOR CD 13 ou Caído)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "6d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante + TR CON CD 13 ou 21 (6d6) Veneno e tumor de ovos (Desv. testes/TR; em 24 h Vespa Gigante eclode causando 33 [6d10] Cortante; Medicina CD 15 remove causando 16 [3d10])."
        }
      ],
      "lore": "Vespa predadora de selva coberta de tumores em favo que implanta larvas parasitárias em vítimas ferroadas."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_ghost_dwarf",
      "source": "CC",
      "priority": 7,
      "name": "Anão Fantasma",
      "en": "Ghost Dwarf",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 76,
      "hpFormula": "17d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 14,
        "CON": 10,
        "INT": 10,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "SAB": 5
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "Enxerga 18 m no Plano Etéreo a partir do Plano Material e vice-versa."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Aura de Desafio",
          "desc": "Ele e Mortos-Vivos em 3 m têm Vantagem contra Expulsar Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques (máx. uma Mão da Tumba)."
        },
        {
          "name": "Machado Fantasmagórico",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 5 (1d6 + 2) Cortante mais 9 (2d8) Necrótico (reaparece na mão ao arremessar)."
        },
        {
          "name": "Mão da Tumba",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d8",
          "dmgType": "Necrótico",
          "save": "CON CD 15",
          "desc": "Acerto: 18 (4d8) Necrótico; TR CON CD 15 ou reduz PV máx. pelo dano até descanso longo."
        },
        {
          "name": "Preces sem Resposta (Recarga 5–6) / Forma Etérea",
          "save": "SAB CD 15",
          "desc": "Raio 9 m: TR SAB CD 15 ou Amedrontado 1 min; ou alterna entre Material e Etéreo."
        }
      ],
      "lore": "Espectro de um paladino anão morto em cruzada contra mortos-vivos, enviado por mestres sombrios contra seus próprios parentes."
    },
    {
      "id": "cc_green_knight_of_the_woods",
      "source": "CC",
      "priority": 7,
      "name": "Cavaleiro Verde dos Bosques",
      "en": "Green Knight of the Woods",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 20,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 10,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 3,
        "CON": 5
      },
      "skills": {
        "Atletismo": 7,
        "Intimidação": 6,
        "Sobrevivência": 4
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Tormento do Carrasco / Falar com Bestas e Plantas",
          "desc": "Cabeça decepada reconecta com vinhas no próx. turno sem matá-lo; conversa com animais e plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Machado de Batalha e um Golpe de Escudo."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Golpe de Escudo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão, Agarrado (CD 15) e Contido por vinhas do escudo (máx. 1)."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Desafio do Cavaleiro (3/Dia)",
          "save": "SAB CD 14",
          "desc": "Alvo a 9 m: TR SAB CD 14 ou compelido por 1 min a avançar e atacá-lo corpo a corpo."
        }
      ],
      "reactions": [
        {
          "name": "Repreensão do Cavaleiro",
          "desc": "Ao ser atingido corpo a corpo pelo alvo desafiado, faz 1 Machado de Batalha com Vantagem."
        }
      ],
      "lore": "Campeão honrado dos Lordes Feéricos em armadura de placas esmeralda que recoloca a própria cabeça com vinhas se decapitado."
    },
    {
      "id": "cc_haunted_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante Assombrado",
      "en": "Haunted Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "6",
      "ac": 20,
      "hp": 126,
      "hpFormula": "12d12 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 19,
        "INT": 5,
        "SAB": 9,
        "CAR": 6
      },
      "saves": {
        "DES": 2,
        "CON": 7,
        "SAB": 2
      },
      "skills": {
        "Atletismo": 8,
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Gigante",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Espíritos Ancestrais (3)",
          "desc": "3 espíritos em 3 m (CA/TR do gigante, 15 PV, só sofrem Radiante, não expulsáveis). Cada espírito expulso reduz CA em 1 e remove 1 traço (Imprudente, Ver o Invisível/Etéreo, Firme [imun. Enfeitiçado/Amedrontado])."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "18/72 m",
          "dmg": "3d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 21 (3d10 + 5) Concussão."
        }
      ],
      "lore": "Gigante melancólico escoltado por três espíritos ancestrais (15 PV cada, só Radiante) que lhe conferem CA, Imprudente, Ver o Invisível e Imune a Enfeitiçado/Amedrontado."
    },
    {
      "id": "cc_cacus_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante Caco",
      "en": "Cacus Giant",
      "size": "Enorme",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 16,
      "hp": 138,
      "hpFormula": "12d12 + 60",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 11,
        "CON": 20,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 8,
        "CON": 8,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Gigante",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Último Suspiro",
          "desc": "Ao morrer explode em 1,5 m: TR DES CD 16 ou 27 (6d8) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava Grande."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 18 (3d8 + 5) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "4d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 27 (4d10 + 5) Concussão."
        },
        {
          "name": "Sopro de Fogo (Recarga 4–6)",
          "save": "DES CD 16",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Cone 9 m: TR DES CD 16 ou 24 (7d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Descendente degenerado de um deus menor do fogo que assola aldeias, solta fumaça pelas narinas e explode em chamas ao morrer."
    },
    {
      "id": "cc_gulon",
      "source": "CC",
      "priority": 7,
      "name": "Gulon",
      "en": "Gulon",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5,
        "Sobrevivência": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 30 cm sem espremer, deixando cubo 1,5 m de terreno difícil tóxico (TR CON CD 16 ou Envenenado 1 min)."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 16",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; TR FOR CD 16 ou Caído."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Cheio Demais (Recarga 5–6)",
          "save": "CON CD 16",
          "dmg": "7d8",
          "dmgType": "Veneno",
          "desc": "Raio 4,5 m: TR CON CD 16 ou 31 (7d8) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Predador glutão de rosto felino e pelo ruivo que se espreme entre árvores para esvaziar o estômago e continuar devorando novas espécies."
    },
    {
      "id": "cc_elder_ghost_boar",
      "source": "CC",
      "priority": 7,
      "name": "Javali Fantasma Ancião",
      "en": "Elder Ghost Boar",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 104,
      "hpFormula": "11d12 + 33",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 17,
        "INT": 7,
        "SAB": 12,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida / Passo Incorpóreo / Implacável / Conduto Espiritual",
          "desc": "Investida 6 m+; atravessa objetos ao mover; dano ≤20 deixa em 1 PV (1/descanso); morto em 9 m pode possuí-lo por 1 min (Incapacitado) falando como Falar com os Mortos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Presa."
        },
        {
          "name": "Presa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "1,5 m",
          "dmg": "3d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 16 (3d6 + 6) Cortante (+14 [4d6] e TR FOR CD 17 ou Caído após Investida 6 m+)."
        }
      ],
      "reactions": [
        {
          "name": "Deslize Fantasmagórico",
          "desc": "Ao ser alvo de ataque/magia ou Agarrado/Contido, ganha res. a tudo exceto Energia e encerra Agarrado/Contido."
        }
      ],
      "lore": "Javali fantasma colossal que atrai espíritos recém-falecidos para falar através de sua boca como Falar com os Mortos."
    },
    {
      "id": "cc_jiangshi",
      "source": "CC",
      "priority": 7,
      "name": "Jiangshi",
      "en": "Jiangshi",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 123,
      "hpFormula": "19d8 + 38",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 14",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Urbano",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Sentidos Cegos / Prece de Resistência à Magia / Salto / Aparência Aterradora",
          "desc": "Perde Percepção às Cegas se Surdo; Vant. contra magias até arrancarem pergaminho (ação FOR CD 16); salta 9 m/4,5 m; iniciar em 9 m faz TR SAB CD 14 ou Amedrontado 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (pode trocar uma por Drenar Vida)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante e Agarrado (CD 14; máx. 2 Médios/menores)."
        },
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "save": "CON CD 14",
          "desc": "Alvo agarrado/Incapacitado/Contido: 14 (4d6) Necrótico; TR CON CD 14 ou reduz PV máx. (0 PV vira jiangshi em 24 h salvo banho de vinagre)."
        }
      ],
      "lore": "Vampiro saltitante cego de enterro malfeito que rastreia o som da respiração e porta um talismã de papel na testa que lhe dá Resistência à Magia."
    },
    {
      "id": "cc_king_kobold",
      "source": "CC",
      "priority": 7,
      "name": "Rei Kobold",
      "en": "King Kobold",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "6",
      "ac": 18,
      "hp": 112,
      "hpFormula": "25d6 + 25",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 20,
        "CON": 12,
        "INT": 14,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "DES": 8,
        "INT": 5
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 8,
        "Intimidação": 8,
        "Persuasão": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Qualquer",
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
          "name": "Evasão / Ataque Furtivo",
          "desc": "Evasão; +14 (4d6) Furtivo 1×/turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9/36 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 4º, Inteligência CD 13, +5 ataque. Truques: Raio de Fogo, Mãos Mágicas, Ilusão Menor, Rajada de Veneno. 1º (4): Alarme, Área Escorregadia, Armadura Arcana (inclusa). 2º (3): Alterar-se, Imobilizar Pessoa, Invisibilidade."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Sobrenatural",
          "desc": "Reduz à metade o dano de um ataque visível contra si."
        }
      ],
      "lore": "Soberano astuto e impiedoso de múltiplas tocas kobolds que combina truques arcanos, ataques furtivos e fuga estratégica."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_quiet_soul",
      "source": "CC",
      "priority": 7,
      "name": "Alma Silenciosa",
      "en": "Quiet Soul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 90,
      "hpFormula": "20d8",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 6,
        "DES": 10,
        "CON": 10,
        "INT": 8,
        "SAB": 18,
        "CAR": 10
      },
      "saves": {
        "CON": 3,
        "SAB": 7,
        "CAR": 3
      },
      "skills": {
        "Percepção": 7
      },
      "immunities": [
        "Frio",
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 17",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Ártico",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Emanação Melancólica",
          "desc": "Imóvel parece cadáver comum; iniciar turno em 9 m exige TR SAB CD 15 ou Inconsciente 1 min (dano ou ação acorda)."
        }
      ],
      "actions": [
        {
          "name": "Chicote Psíquico",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "6d6",
          "dmgType": "Psíquico",
          "save": "SAB CD 15",
          "desc": "Acerto: 21 (6d6) Psíquico (se alvo Inconsciente, TR SAB CD 15 para acordar; falha segue dormindo)."
        }
      ],
      "lore": "Esqueleto de alguém abandonado para morrer de frio (suiksarpok) cuja melancolia adormece viajantes antes de dilacerar suas mentes."
    },
    {
      "id": "cc_ruby_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo Rubi",
      "en": "Ruby Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 9,
      "hp": 102,
      "hpFormula": "12d8 + 48",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 18,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "vulnerabilities": [
        "Elétrico"
      ],
      "immunities": [
        "Ácido",
        "Fogo"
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
        "Subterrâneo",
        "Montanha"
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
          "name": "Emboscador / Forma Corrosiva / Aparência Falsa",
          "desc": "Vant. em surpresos; tocar/golpear causa 7 (2d6) Ácido e corrói armas não mágicas (-1 cumulativo, -5 destrói); imóvel parece pilha de rubis."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Ácido",
          "desc": "Acerto: 9 (2d6 + 2) Concussão mais 14 (4d6) Ácido."
        },
        {
          "name": "Jato Ácido (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "desc": "Linha 6×1,5 m: TR DES CD 15 ou 21 (6d6) Ácido e Contido cristalizando (fim do próx. turno TR CON CD 15 ou +21 [6d6] Ácido e Petrificado em rubi)."
        }
      ],
      "lore": "Limo que se disfarça de pilha ou veio de rubis em minas, corrói madeira e metal e petrifica suas vítimas em pedra vermelha translúcida."
    },
    {
      "id": "cc_blood_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo de Sangue",
      "en": "Blood Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 8,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 18,
        "INT": 1,
        "SAB": 8,
        "CAR": 2
      },
      "immunities": [
        "Ácido",
        "Fogo",
        "Necrótico",
        "Cortante"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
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
          "name": "Drenar Sangue",
          "desc": "Tocar/golpear a 1,5 m causa 5 (1d10) Necrótico e dá PV temp. ao limo (Radiante desativa no próx. turno)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d10 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Concussão + 16 (3d10) Necrótico (ganha PV temp. iguais, acumuláveis até metade do PV máx.)."
        }
      ],
      "reactions": [
        {
          "name": "Transbordar",
          "save": "CON CD 15",
          "dmg": "2d10",
          "dmgType": "Necrótico",
          "desc": "Ao ser atingido corpo a corpo, atacante faz TR CON CD 15 ou 11 (2d10) Necrótico (dá PV temp. ao limo)."
        }
      ],
      "lore": "Poça espessa de sangue sacrificial animado em altares profanos que acumula PV temporários drenando sangue ao menor toque."
    },
    {
      "id": "cc_moonchild_naga",
      "source": "CC",
      "priority": 7,
      "name": "Naga Filho-da-Lua",
      "en": "Moonchild Naga",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d10 + 20",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 18,
        "CON": 14,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 7,
        "Intuição": 6,
        "Persuasão": 7
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Deserto",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Rejuvenescimento",
          "desc": "Se morrer, volta à vida em 1d6 dias com PV cheios (apenas Desejo impede)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "4d8 Veneno",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante mais 18 (4d8) Veneno."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão, Agarrado (CD 14) e Contido (máx. 1)."
        },
        {
          "name": "Olhar Estrelado",
          "save": "SAB CD 15",
          "desc": "Alvo a 9 m: TR SAB CD 15 ou Atordoado até fim do próx. turno da naga (imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, +7 ataque, só verbais. À vontade: Enfeitiçar Pessoa, Mãos Mágicas, Mensagem, Ilusão Menor, Rajada de Veneno, Prestidigitação, Sugestão. 3/dia cada: Leque Cromático, Dissipar Magia, Medo, Imobilizar Pessoa. 1/dia cada: Dominar Besta, Padrão Hipnótico."
        }
      ],
      "lore": "Serpente charlatã de rosto humano e olhos estrelados que forma cultos de seguidores iludidos e renasce em 1d6 dias se morta sem Desejo."
    },
    {
      "id": "cc_ouroboros",
      "source": "CC",
      "priority": 7,
      "name": "Ouroboros",
      "en": "Ouroboros",
      "size": "Enorme",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "6",
      "ac": 15,
      "hp": 94,
      "hpFormula": "9d12 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 21,
        "DES": 11,
        "CON": 19,
        "INT": 15,
        "SAB": 18,
        "CAR": 12
      },
      "saves": {
        "DES": 3,
        "CON": 7,
        "SAB": 7,
        "CAR": 4
      },
      "skills": {
        "Arcanismo": 8,
        "História": 8,
        "Percepção": 7
      },
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 36 m; Percepção passiva 17",
      "languages": "Todos",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Renascimento Energético",
          "desc": "Ao morrer renasce em raio 90 m: par cura 22 (5d8) PV e faz plantas crescerem; ímpar força TR CON CD 15 ou 22 (5d8) Necrótico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Introspectiva e faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "3 m",
          "dmg": "1d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (1d10 + 5) Perfurante."
        },
        {
          "name": "Presença Introspectiva",
          "save": "SAB CD 15",
          "desc": "Raio 36 m: TR SAB CD 15 ou Incapacitado em contemplação 1 min (imune 24h após passar)."
        },
        {
          "name": "Sopro Caleidoscópico (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "6d8",
          "dmgType": "Radiante",
          "desc": "Cone 9 m: TR DES CD 15 ou 27 (6d8) de Ácido, Frio, Fogo, Elétrico, Necrótico, Veneno, Radiante ou Trovão à escolha (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Escamas Variegadas",
          "desc": "Ganha imunidade a 1 tipo de dano escolhido (pode trocar a cada turno)."
        }
      ],
      "reactions": [
        {
          "name": "Couro Reativo",
          "desc": "Ao ser atingido, ganha resistência ao tipo de dano do golpe (inclusive no ataque gatilho) até fim do próx. turno."
        }
      ],
      "legendaryActions": [
        {
          "name": "Ataque de Mordida",
          "cost": 1,
          "desc": "Faz um ataque de Mordida."
        },
        {
          "name": "Fachada Borrada / Farol Guia (2 Ações)",
          "cost": 2,
          "desc": "Alvo a 18 m (TR SAB CD 15 resiste): ataques contra ele têm Desvantagem (Fachada) ou Vantagem (Farol) 1 turno."
        }
      ],
      "lore": "Dragão serpentino imortal metade branco metade negro que alterna sua imunidade, reage a golpes e renasce em explosão vital ou necrótica."
    },
    {
      "id": "cc_piasa",
      "source": "CC",
      "priority": 7,
      "name": "Piasa",
      "en": "Piasa",
      "size": "Grande",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 144,
      "hpFormula": "17d10 + 51",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 9,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "DES": 3,
        "CON": 6
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 4,
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Veneno"
      ],
      "senses": "Percepção às Cegas 4,5 m, Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Montanha",
        "Floresta",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cauda Segmentada",
          "desc": "≥25 dano num turno corta 1 segmento (regenera 1/descanso longo): 1º vira Concussão -1d8; 2º sem dano só agarra; 3º sem ataque de Cauda."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Presença Aterradora e faz uma Mordida ou Cauda e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante, Agarrado (CD 15) e Contido (máx. 1 Médio/menor)."
        },
        {
          "name": "Presença Aterradora / Sopro do Sono (Recarga 5–6)",
          "save": "SAB/CON CD 15",
          "desc": "Presença em 36 m (TR SAB CD 15 ou Amedrontado 1 min); ou Sopro em cone 9 m (TR CON CD 15 ou Inconsciente 10 min até dano/ação)."
        }
      ],
      "lore": "Dragão menor barbado de galhada de cervo e longa cauda segmentada que extermina cobras por ser vulnerável a veneno."
    },
    {
      "id": "cc_pixiu",
      "source": "CC",
      "priority": 7,
      "name": "Pixiu",
      "en": "Pixiu",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "6",
      "ac": 15,
      "hp": 112,
      "hpFormula": "15d10 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 14,
        "INT": 5,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende todos, mas não fala",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Consumir Tesouro / Protetor do Qi / Sentido de Tesouro",
          "desc": "Come ouro/gemas (25% de quebrar item mágico); imune a doenças e redução de PV máx. (aliados em 3 m ganham Vant. doenças e imun. redução PV máx.); fareja tesouros em 18 m."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (3d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        }
      ],
      "lore": "Leão alado de rosto dracônico apaixonado por comer ouro, joias e sinos de bronze cuja aura protege aliados contra doenças e drenagem de vida."
    },
    {
      "id": "cc_devil_bough",
      "source": "CC",
      "priority": 7,
      "name": "Ramo Diabólico",
      "en": "Devil Bough",
      "size": "Enorme",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "6",
      "ac": 14,
      "hp": 114,
      "hpFormula": "12d12 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 10,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 13",
      "languages": "Abissal, Infernal, Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mandíbula Trituradora / Semelhante Chama Semelhante",
          "desc": "Vantagem contra alvo agarrado pela Mordida; detecta Maus em 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e uma Mordida."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (3d8 + 4) Perfurante, Agarrado (CD 15) e Contido (Vant. ataques contra agarrado; máx. 1 Grande/menor)."
        }
      ],
      "reactions": [
        {
          "name": "Arcassíntese",
          "desc": "Quando magia ≤5º círculo é conjurada em 30 m, tem 50% de chance de curar 5 (1d10) PV por círculo da magia."
        }
      ],
      "lore": "Árvore infernal carnívora camuflada com um único braço carnudo com garras que bebe energia de magias conjuradas por perto."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_desert_troll",
      "source": "CC",
      "priority": 7,
      "name": "Troll do Deserto",
      "en": "Desert Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 20,
        "INT": 9,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gigante",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Camuflagem no Deserto / Irromper / Regeneração / Suscetibilidade à Água",
          "desc": "Vant. Furtividade em deserto; escavar ≥4,5 m e emergir: TR FOR CD 16 ou 10 (3d6) Conc., empurrado e Caído; cura 10 PV/turno (Ácido desativa); sofre 1 Ácido por 1,5 m na água ou galão jogado."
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
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d6 + 5) Cortante."
        }
      ],
      "lore": "Troll astuto de pele ressecada imune ao fogo que escava sob as dunas para irromper de surpresa e derrete em contato com água."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_doomspeaker",
      "source": "CC",
      "priority": 7,
      "name": "Arauto da Ruína",
      "en": "Doomspeaker",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Mau",
      "cr": "6",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 15,
        "INT": 10,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "CON": 5,
        "SAB": 4
      },
      "skills": {
        "Religião": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Dois idiomas quaisquer",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura do Banquete Fúnebre / Destruição Profana",
          "desc": "Ganha 10 (3d6) PV temp. quando criatura morre em 3 m; +2d8 Necrótico corpo a corpo (+3d8 vs Celestial/Dragão Bom/Feérico, incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Perf. + 9 (2d8) Necrótico (ou 13 [3d8] contra Celestial, Dragão Bom ou Feérico)."
        },
        {
          "name": "Conjuração",
          "desc": "Paladino 12º, Carisma CD 15, +7 ataque. 1º (4): Comando, Favor Divino, Proteção Bem/Mal, Escudo da Fé. 2º (3): Golpe Marcante, Localizar Objeto, Arma Mágica, Proteção contra Veneno. 3º (3): Dissipar Magia, Círculo Mágico."
        }
      ],
      "lore": "Paladino caído devoto de demônios que recruta hordas furiosas e se fortalece sempre que alguém tomba ao seu lado."
    },
    {
      "id": "cc_necromancer",
      "source": "CC",
      "priority": 7,
      "name": "Necromante",
      "en": "Necromancer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Mau",
      "cr": "6",
      "ac": 15,
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 18,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "INT": 7,
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 7,
        "História": 7
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum mais três idiomas quaisquer",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Colheita Sombria / Servos Mortos-Vivos",
          "desc": "1×/turno quando vivo sofre/falha sua Necromancia ≥1º círculo, cura 3× círculo; Animar Mortos cria +1 servo extra e todos recebem +9 PV e +3 dano."
        }
      ],
      "actions": [
        {
          "name": "Bordão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d6) ou 4 (1d8) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 10º, Inteligência CD 15, +7 ataque. Truques: Toque Arrepiante, Mãos Mágicas, Rajada de Veneno, Raio de Gelo. 1º (4): Vitalidade Falsa, Armadura Arcana (inclusa), Proteção Bem/Mal. 2º (3): Cegueira/Surdez*, Raio de Enfraquecimento*. 3º (3): Animar Mortos, Dissipar Magia, Medo, Toque Vampírico*. 4º (3): Malogro*, Tempestade de Gelo, Pele de Pedra. 5º (2): Névoa Mortal, Cone de Frio. (*ativa Colheita Sombria)."
        }
      ],
      "lore": "Mestre de cemitérios que cura a si mesmo com magias necromânticas e anima servos mortos-vivos fortalecidos."
    }
  ];

  monApi.registerMonsters(ND_6_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
