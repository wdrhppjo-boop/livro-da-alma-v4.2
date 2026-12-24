/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 1
   Arquivo: data/monstros/nd-1.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_1_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_animated_armor",
      "source": "MM2024",
      "priority": 1,
      "name": "Armadura Animada",
      "en": "Animated Armor",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 18,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 11,
        "CON": 13,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "A armadura realiza dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão."
        }
      ],
      "lore": "Armaduras de placas ou estátuas metálicas animadas magicamente para guardar salões e tesouros."
    },
    {
      "id": "mm24_death_dog",
      "source": "MM2024",
      "priority": 1,
      "name": "Cão da Morte",
      "en": "Death Dog",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 3,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante e TR CON CD 12. 1ª Falha: Envenenado (PV máximo não recupera em Descanso Longo; repete TR a cada 24h). Falhas subsequentes: PV máximo reduz em 5 (1d10)."
        }
      ],
      "lore": "Caninos bicéfalos do deserto cujas mordidas disseminam pragas degenerativas."
    },
    {
      "id": "mm24_faerie_dragon_youth",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Feérico Jovem",
      "en": "Faerie Dragon Youth",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 21,
      "hpFormula": "6d4 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 12,
        "INT": 12,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dracônico, Silvestre; telepatia 18 m (apenas dragões feéricos)",
      "habitats": [
        "Floresta"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 2 (1d4) Psíquico."
        },
        {
          "name": "Sopro de Euforia (Recarga 5–6)",
          "save": "SAB CD 12",
          "desc": "TR SAB CD 12, cone de 4,5 m. Falha: Incapacitado até o fim do próximo turno dele e gasta todo movimento andando em direção aleatória."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 12), sem componentes materiais. À vontade: Luzes Dançantes, Mãos Mágicas, Ilusão Menor."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade Superior",
          "desc": "Lança Invisibilidade Maior em si mesmo sem componentes usando Carisma."
        }
      ],
      "lore": "Jovens dragões feéricos de escamas quentes que pregam peças eufóricas em pessoas sisudas."
    },
    {
      "id": "mm24_copper_dragon_wyrmling",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Cobre Filhote",
      "en": "Copper Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "1",
      "ac": 16,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 13,
        "INT": 14,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "DES": 3,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 3
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Colina"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 11",
          "dmg": "4d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 11, linha de 6 m por 1,5 m. Falha: 18 (4d8) Ácido (metade em sucesso)."
        },
        {
          "name": "Sopro da Lentidão",
          "save": "CON CD 11",
          "desc": "TR CON CD 11, cone de 4,5 m. Falha: não pode usar Reações, deslocamento cai à metade e só pode realizar ação OU ação bônus no turno até o fim do próximo turno dele."
        }
      ],
      "lore": "Filhotes alegres e brincalhões que buscam amizades duradouras e maravilhas pelas colinas."
    },
    {
      "id": "mm24_brass_dragon_wyrmling",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Latão Filhote",
      "en": "Brass Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Caótico e Bom",
      "cr": "1",
      "ac": 15,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "DES": 2,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 2
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 11",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 11, linha de 6 m por 1,5 m. Falha: 14 (4d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Sopro do Sono",
          "save": "CON CD 11",
          "desc": "TR CON CD 11, cone de 4,5 m. Falha: Incapacitado até o fim do próximo turno, quando repete o TR. 2ª Falha: Inconsciente por 1 minuto (termina se sofrer dano ou for acordado com uma ação)."
        }
      ],
      "lore": "Filhotes incansavelmente curiosos e conversadores que anseiam por histórias e aventuras."
    },
    {
      "id": "mm24_dryad",
      "source": "MM2024",
      "priority": 1,
      "name": "Dríade",
      "en": "Dryad",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 16,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 11,
        "INT": 14,
        "SAB": 15,
        "CAR": 18
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Falar com Feras e Plantas",
          "desc": "Comunica-se com Feras e Plantas como se compartilhassem um idioma."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chicote de Vinha ou Rajada de Espinhos e pode usar Conjuração para lançar Enfeitiçar Monstro."
        },
        {
          "name": "Chicote de Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Rajada de Espinhos",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 18 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 14), sem componentes materiais. À vontade: Amizade Animal, Enfeitiçar Monstro (dura 24h; encerra se lançar novamente), Druidismo. 1/dia cada: Constrição, Passos sem Pegadas."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo das Árvores",
          "desc": "Se estiver a até 1,5 m de uma árvore Grande ou maior, teleporta-se para um espaço desocupado a até 1,5 m de outra árvore Grande ou maior a até 18 m."
        }
      ],
      "lore": "Guardiãs feéricas ligadas a árvores sagradas que transitam entre troncos para proteger suas florestas."
    },
    {
      "id": "mm24_bugbear_warrior",
      "source": "MM2024",
      "priority": 1,
      "name": "Guerreiro Bugbear",
      "en": "Bugbear Warrior",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Goblinoide",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 14,
      "acNote": "Gibão de Peles",
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 13,
        "INT": 8,
        "SAB": 11,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 6,
        "Sobrevivência": 2
      },
      "gear": "Gibão de Peles, Martelos Leves (3)",
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Pradaria",
        "Planos (Agrestia das Fadas)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Abduzir",
          "desc": "Não gasta movimento extra para mover uma criatura que esteja agarrando."
        }
      ],
      "actions": [
        {
          "name": "Agarrar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 9 (2d6 + 2) Concussão; se Médio ou menor, fica Agarrado (CD 12 para escapar)."
        },
        {
          "name": "Martelo Leve",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "3d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4 (com Vantagem se o alvo estiver Agarrado pelo bugbear), alcance 3 m ou distância 6/18 m. Acerto: 9 (3d4 + 2) Concussão."
        }
      ],
      "lore": "Brutamontes goblinoides furtivos que servem quem lhes oferecer tesouro, comida ou caçadas desafiadoras."
    },
    {
      "id": "mm24_empyrean_iota",
      "source": "MM2024",
      "priority": 1,
      "name": "Iota Empíreo",
      "en": "Empyrean Iota",
      "size": "Médio",
      "type": "Celestial ou Ínfero",
      "tag": "Titã",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 14,
        "CON": 10,
        "INT": 15,
        "SAB": 16,
        "CAR": 16
      },
      "skills": {
        "História": 4,
        "Intuição": 5,
        "Percepção": 5
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão Verdadeira 9 m; Percepção passiva 15",
      "languages": "Todos",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Golpe Sobrenatural",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9 m",
          "dmg": "1d8+3",
          "dmgType": "Necrótico ou Radiante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 9 m. Acerto: 7 (1d8 + 3) Necrótico ou Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, sem componentes materiais. 1/dia cada: Bênção, Restauração Menor (como ação)."
        }
      ],
      "bonusActions": [
        {
          "name": "Palavra Curativa (1/Dia)",
          "desc": "Lança Palavra Curativa usando Sabedoria."
        }
      ],
      "lore": "Fragmentos autônomos de pensamentos e atenções divinas que servem como mensageiros dos deuses."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_kuo_toa_whip",
      "source": "MM 2024",
      "priority": 1,
      "name": "Açoite Kuo-Toa",
      "en": "Kuo-toa Whip",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Percepção": 6,
        "Religião": 3
      },
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 16",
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
          "name": "Cajado Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 9 (2d6 + 2) Perfurante; se Médio ou menor, fica Agarrado (CD 12 para escapar) e o kuo-toa não pode repetir este ataque enquanto agarra."
        },
        {
          "name": "Conjurar Glóbulo Viscoso",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "3d4+2",
          "dmgType": "Ácido",
          "desc": "Ataque à Distância: +4, alcance 18 m. Acerto: 9 (3d4 + 2) Ácido."
        }
      ],
      "bonusActions": [
        {
          "name": "Escudo da Fé (2/Dia)",
          "desc": "Lança Escudo da Fé usando Sabedoria."
        }
      ],
      "lore": "Executivos zelosos dos arquissacerdotes kuo-toa que conduzem grupos de guerra com cajados-pinça."
    },
    {
      "id": "mm24_ghoul",
      "source": "MM 2024",
      "priority": 1,
      "name": "Carniçal",
      "en": "Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 15,
        "CON": 10,
        "INT": 7,
        "SAB": 10,
        "CAR": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante. Se não for Morto-Vivo nem elfo, TR CON CD 10 ou fica Paralisado até o fim do próximo turno dele."
        }
      ],
      "lore": "Cadáveres esqueléticos vorazes que rondam cemitérios e catacumbas em matilhas."
    },
    {
      "id": "mm24_lacedon_ghoul",
      "source": "MM 2024",
      "priority": 1,
      "name": "Carniçal Lacedon",
      "en": "Lacedon Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 15,
        "CON": 10,
        "INT": 7,
        "SAB": 10,
        "CAR": 6
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida Gélida."
        },
        {
          "name": "Mordida Gélida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Frio",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Frio, e o deslocamento do alvo diminui em 1,5 m até o início do próximo turno do carniçal."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante. Se não for Morto-Vivo nem elfo, TR CON CD 10 ou fica Paralisado até o fim do próximo turno dele."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida Aquática",
          "desc": "Enquanto submerso, move-se até metade de seu deslocamento de natação sem provocar ataques de oportunidade."
        }
      ],
      "lore": "Carniçais aquáticos erguidos dos corpos de piratas gananciosos e náufragos afogados."
    },
    {
      "id": "mm24_goblin_boss",
      "source": "MM 2024",
      "priority": 1,
      "name": "Chefe Goblin",
      "en": "Goblin Boss",
      "size": "Pequeno",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 17,
      "acNote": "Camisão de Malha, Escudo",
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 10,
        "INT": 10,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 6
      },
      "gear": [
        "Camisão de Malha",
        "Cimitarra",
        "Escudo",
        "Arco Curto"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Acheron, Agrestia das Fadas)",
        "Subterrâneo"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques usando Cimitarra ou Arco Curto em qualquer combinação."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante, mais 2 (1d4) Cortante se teve Vantagem."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 24/96 m. Acerto: 5 (1d6 + 2) Perfurante, mais 2 (1d4) Perfurante se teve Vantagem."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Redirecionar Ataque",
          "desc": "Gatilho: uma criatura visível faz uma jogada de ataque contra o goblin. Escolhe um aliado Pequeno ou Médio a até 1,5 m; ambos trocam de lugar e o aliado torna-se o alvo do ataque."
        }
      ],
      "lore": "Líderes goblins covardes e oportunistas que usam subordinados como escudo vivo."
    },
    {
      "id": "mm24_imp",
      "source": "MM 2024",
      "priority": 1,
      "name": "Diabrete",
      "en": "Imp",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 21,
      "hpFormula": "6d4 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 13,
        "INT": 11,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 4,
        "Intuição": 3,
        "Furtividade": 5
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
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 11",
      "languages": "Comum, Infernal",
      "habitats": [
        "Qualquer"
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
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Invisibilidade",
          "desc": "Lança Invisibilidade em si mesmo sem componentes usando Carisma."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em rato (6 m), corvo (6 m, voo 18 m) ou aranha (6 m, escalada 6 m), ou retorna à forma verdadeira (estatísticas iguais, exceto deslocamento)."
        }
      ],
      "lore": "Diabos diminutos espiões e bajuladores que servem mestres malignos enquanto distorcem informações a seu favor."
    },
    {
      "id": "mm24_swarm_of_larvae",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Larvas",
      "en": "Swarm of Larvae",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "Enxame de Médios",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 22,
      "hpFormula": "3d10 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 11,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende todos, mas não fala",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas para criaturas Médias. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Necrótico, ou 7 (2d4 + 2) Necrótico se Sangrando."
        }
      ],
      "lore": "Multidões desesperadas de larvas infernais que avançam em ondas contorcidas."
    },
    {
      "id": "mm24_harpy",
      "source": "MM 2024",
      "priority": 1,
      "name": "Harpia",
      "en": "Harpy",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 12,
        "INT": 7,
        "SAB": 10,
        "CAR": 13
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Floresta",
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Cortante."
        },
        {
          "name": "Canção Sedutora",
          "save": "SAB CD 11",
          "desc": "Canta melodia mágica (Concentração). TR SAB CD 11, Humanoides e Gigantes a até 90 m. Falha: Enfeitiçado e Incapacitado, move-se pelo caminho mais direto até ficar a 1,5 m da harpia sem evitar ataques de oportunidade (repete TR ao fim de cada turno, antes de entrar em terreno danoso ou ao sofrer dano de outra fonte). Sucesso: imune por 24 horas."
        }
      ],
      "lore": "Criaturas aladas cruéis cujo canto atrai viajantes incautos para penhascos e emboscadas."
    },
    {
      "id": "mm24_hippogriff",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hipogrifo",
      "en": "Hippogriff",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 26,
      "hpFormula": "4d10 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 13,
        "INT": 2,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        }
      ],
      "lore": "Criaturas majestosas metade ave de rapina, metade cavalo, conhecidas por longas migrações pelos céus."
    },
    {
      "id": "mm24_psychic_gray_ooze",
      "source": "MM 2024",
      "priority": 1,
      "name": "Limo Cinzento Psíquico",
      "en": "Psychic Gray Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 9,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": -1,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 8,
        "CON": 16,
        "INT": 10,
        "SAB": 6,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 3
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Caído",
        "Contido"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Pode passar por espaços de até 2,5 cm sem gastar movimento extra."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "3d6+1",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 11 (3d6 + 1) Ácido, e o alvo tem Desvantagem em TR de Inteligência até o fim do próximo turno do limo."
        },
        {
          "name": "Esmagamento Psíquico",
          "save": "INT CD 10",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 10, criatura visível a até 18 m. Falha: 13 (3d8) Psíquico."
        }
      ],
      "reactions": [
        {
          "name": "Corrosão Mental",
          "desc": "Gatilho: o limo falha em um TR contra uma magia ou efeito mágico de uma criatura. A criatura causadora sofre 3 (1d6) Psíquico."
        }
      ],
      "lore": "Limos cinzentos imbuídos de energia psiônica violenta."
    },
    {
      "id": "mm24_manes_vaporspawn",
      "source": "MM 2024",
      "priority": 1,
      "name": "Manes Vaporígena",
      "en": "Manes Vaporspawn",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 15,
        "INT": 5,
        "SAB": 8,
        "CAR": 3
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
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Envenenado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Contorcionista",
          "desc": "Pode passar por espaços de até 2,5 cm sem gastar movimento extra."
        },
        {
          "name": "Vapores Nauseantes",
          "desc": "TR CON CD 12 para cada criatura em emanação de 1,5 m ao final do turno do manes. Falha: Incapacitado até o fim do próximo turno dele. Sucesso: imune por 24 horas."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "2d4 Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante mais 5 (2d4) Necrótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Manes distorcidos por tormentos abissais que exalam vapores incapacitantes."
    },
    {
      "id": "mm24_modron_quadrone",
      "source": "MM 2024",
      "priority": 1,
      "name": "Modron Quadrone",
      "en": "Modron Quadrone",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Percepção": 2
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 12",
      "languages": "Modron",
      "habitats": [
        "Planos (Mechanus)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Desintegração",
          "desc": "Ao morrer, desintegra-se em pó, deixando para trás tudo que vestia ou carregava."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Pancada ou quatro ataques de Lançador de Engrenagens."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Energia."
        },
        {
          "name": "Lançador de Engrenagens",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "96 m",
          "dmg": "1d4+2",
          "dmgType": "Energia",
          "desc": "Ataque à Distância: +4, alcance 96 m. Acerto: 4 (1d4 + 2) Energia."
        }
      ],
      "lore": "Modrons cúbicos alados e mais adaptáveis, os mais propensos a desenvolver livre-arbítrio."
    },
    {
      "id": "mm24_ogrillon_ogre",
      "source": "MM 2024",
      "priority": 1,
      "name": "Ogro Ogrillon",
      "en": "Ogrillon Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 14,
        "INT": 7,
        "SAB": 9,
        "CAR": 10
      },
      "gear": [
        "Machado de Batalha",
        "Azagaias (3)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Gigante",
      "habitats": [
        "Ártico",
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 9/36 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Humanoides amaldiçoados por magia profana ou deuses irados, transformados em gigantes tomados por fúria sobrenatural."
    },
    {
      "id": "mm24_pirate",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pirata",
      "en": "Pirate",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 14,
      "acNote": "Armadura de Couro",
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 8,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CAR": 4
      },
      "gear": [
        "Adagas (6)",
        "Armadura de Couro"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Implementos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga. Pode substituir um deles por Estilo Fascinante."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 6/18 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Estilo Fascinante",
          "save": "SAB CD 12",
          "desc": "TR SAB CD 12, criatura visível a até 9 m. Falha: fica Enfeitiçada até o início do próximo turno do pirata."
        }
      ],
      "lore": "Corsários, saqueadores marítimos e caçadores de fortuna experientes na navegação e no combate a bordo."
    },
    {
      "id": "mm24_quasit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Quasit",
      "en": "Quasit",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 25,
      "hpFormula": "10d4",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 17,
        "CON": 10,
        "INT": 7,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 5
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Abissal, Comum",
      "habitats": [
        "Planos (Abismo)"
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
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Cortante, e o alvo fica Envenenado até o início do próximo turno do quasit."
        },
        {
          "name": "Invisibilidade",
          "desc": "Lança Invisibilidade em si mesmo sem componentes usando Carisma."
        },
        {
          "name": "Assustar (1/Dia)",
          "save": "SAB CD 10",
          "desc": "TR SAB CD 10, criatura a até 6 m. Falha: Amedrontado (repete TR ao fim de cada turno; passa automaticamente após 1 min)."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em morcego (3 m, voo 12 m), centopeia (12 m, escalada 12 m) ou sapo (12 m, natação 12 m), ou volta à forma verdadeira."
        }
      ],
      "lore": "Pequenos demônios sabotadores que se ocultam invisíveis ou metamorfoseados para espalhar discórdia e emboscar vítimas."
    },
    {
      "id": "mm24_myconid_spore_servant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Servo de Esporos Miconide",
      "en": "Myconid Spore Servant",
      "size": "Médio ou Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Telepatia 9 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão mais 2 (1d4) Veneno."
        }
      ],
      "lore": "Cadáveres tomados por esporos e reanimados para obedecer a um Soberano Miconide."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_sphinx_of_wonder",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esfinge da Maravilha",
      "en": "Sphinx of Wonder",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 24,
      "hpFormula": "7d4 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 13,
        "INT": 15,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 4,
        "Religião": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Necrótico",
        "Psíquico",
        "Radiante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Celestial, Comum",
      "habitats": [
        "Deserto",
        "Planos (Planos Superiores)"
      ],
      "treasure": "Arcana",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Radiante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Cortante mais 7 (2d6) Radiante."
        }
      ],
      "reactions": [
        {
          "name": "Centelha de Engenhosidade (2/Dia)",
          "desc": "Gatilho: a esfinge ou outra criatura a até 9 m faz teste de atributo ou teste de resistência. Adiciona +2 à rolagem."
        }
      ],
      "lore": "Pequenas esfinges emplumadas nascidas quando surge uma ideia única no Plano Material, frequentemente parceiras de eruditos."
    },
    {
      "id": "mm24_scarecrow",
      "source": "MM 2024",
      "priority": 1,
      "name": "Espantalho",
      "en": "Scarecrow",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 13,
        "CON": 11,
        "INT": 10,
        "SAB": 10,
        "CAR": 13
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Garra Temível",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Cortante, e o alvo fica Amedrontado até o fim do próximo turno do espantalho."
        },
        {
          "name": "Olhar Aterrorizante",
          "save": "SAB CD 11",
          "desc": "TR SAB CD 11, criatura visível a até 9 m. Falha: Amedrontado e Paralisado até o fim do próximo turno do espantalho."
        }
      ],
      "lore": "Espíritos vingativos vinculados a efígies de palha, trapos e madeira por magia folclórica ou maldições."
    },
    {
      "id": "mm24_specter",
      "source": "MM 2024",
      "priority": 1,
      "name": "Espectro",
      "en": "Specter",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 14,
        "CON": 11,
        "INT": 10,
        "SAB": 10,
        "CAR": 11
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante",
        "Trovejante"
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
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d6) Necrótico, e o PV máximo da criatura reduz no mesmo valor."
        }
      ],
      "lore": "Espíritos odiosos sem corpo atraídos por tragédias e lugares maculados que devoram a essência vital."
    },
    {
      "id": "mm24_spy",
      "source": "MM 2024",
      "priority": 1,
      "name": "Espião",
      "en": "Spy",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 12,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 10,
        "INT": 12,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 4,
        "Investigação": 5,
        "Percepção": 6,
        "Prestidigitação": 4,
        "Furtividade": 6
      },
      "gear": [
        "Besta de Mão",
        "Espada Curta",
        "Ferramentas de Ladrão"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque à Distância: +4, alcance 9/36 m. Acerto: 5 (1d6 + 2) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza a ação Disparada, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Infiltradores e informantes treinados em disfarce, engano, envenenamento e fuga rápida."
    },
    {
      "id": "mm24_yuan_ti_infiltrator",
      "source": "MM 2024",
      "priority": 1,
      "name": "Infiltrador Yuan-Ti",
      "en": "Yuan-ti Infiltrator",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 11,
        "INT": 13,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 4,
        "Furtividade": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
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
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Cortante."
        },
        {
          "name": "Raio Venenoso",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "2d6+2",
          "dmgType": "Veneno",
          "desc": "Ataque à Distância: +4, alcance 36 m. Acerto: 9 (2d6 + 2) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12), sem componentes materiais. À vontade: Amizade Animal (apenas serpentes). 2/dia: Sugestão."
        }
      ],
      "lore": "Espiões yuan-ti de aparência quase humana que se infiltram em cortes e guildas para pavimentar conspirações serpentinas."
    },
    {
      "id": "mm24_thri_kreen_marauder",
      "source": "MM 2024",
      "priority": 1,
      "name": "Saqueador Thri-Kreen",
      "en": "Thri-kreen Marauder",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 13,
        "INT": 8,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Thri-kreen; telepatia 18 m",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Gythka ou Chatkcha em qualquer combinação."
        },
        {
          "name": "Gythka",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Cortante mais 2 (1d4) Veneno."
        },
        {
          "name": "Chatkcha",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque à Distância: +4, alcance 9/36 m. Acerto: 5 (1d6 + 2) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 4,5 m gastando 1,5 m de deslocamento."
        }
      ],
      "lore": "Caçadores nômades insetoides dos desertos e savanas armados com gythkas e lâminas de arremesso chatkcha."
    },
    {
      "id": "mm24_salamander_fire_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Serpente de Fogo Salamandra",
      "en": "Salamander Fire Snake",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 14,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 11,
        "INT": 7,
        "SAB": 10,
        "CAR": 8
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Primordial, mas não fala",
      "habitats": [
        "Planos (Plano Elemental do Fogo)",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno, cada criatura à escolha da salamandra em uma emanação de 1,5 m sofre 3 (1d6) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Fogo."
        }
      ],
      "lore": "Salamandras juvenis que eclodem de ovos incandescentes e rastejam por regiões vulcânicas e pelo Plano do Fogo."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_vulture",
      "source": "MM 2024",
      "priority": 1,
      "name": "Abutre Gigante",
      "en": "Giant Vulture",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 10,
      "hp": 25,
      "hpFormula": "3d10 + 9",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Deserto",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Arrancar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Perfurante, e o alvo fica Envenenado até o fim de seu próximo turno."
        }
      ],
      "lore": "Abutre maligno e cruel de grande inteligência que frequentemente serve vilões e cultos sombrios."
    },
    {
      "id": "mm24_giant_spider",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aranha Gigante",
      "en": "Giant Spider",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 26,
      "hpFormula": "4d10 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 2,
        "SAB": 11,
        "CAR": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Andarilho das Teias",
          "desc": "Ignora restrições de movimento causadas por teias e conhece a posição de qualquer criatura em contato com a mesma teia."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "save": "DES CD 13",
          "desc": "TR DES CD 13, criatura visível a até 18 m. Falha: Contida até a teia ser destruída (CA 10, 5 PV, Vulnerável a Fogo, Imune a Veneno e Psíquico)."
        }
      ],
      "lore": "Aracnídeo caçador que tece armadilhas pegajosas em cavernas, florestas e ruínas."
    },
    {
      "id": "mm24_swarm_of_piranhas",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Piranhas",
      "en": "Swarm of Piranhas",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d8 - 8",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 9,
        "INT": 1,
        "SAB": 7,
        "CAR": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para uma piranha Miúda. Não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5 (com Vantagem se o alvo não tiver todos os PV), alcance 1,5 m. Acerto: 8 (2d4 + 3) Perfurante, ou 5 (1d4 + 3) se o enxame estiver Sangrando."
        }
      ],
      "lore": "Cardume frenético capaz de reduzir uma presa ferida a ossos em segundos."
    },
    {
      "id": "mm24_giant_hyena",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hiena Gigante",
      "en": "Giant Hyena",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (1/Dia)",
          "desc": "Logo após causar dano a uma criatura que já estava Sangrando, move-se até metade de seu deslocamento e faz um ataque de Mordida."
        }
      ],
      "lore": "Predadora voraz das savanas frequentemente acompanhada por bandos gnolls."
    },
    {
      "id": "mm24_lion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Leão",
      "en": "Lion",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 22,
      "hpFormula": "4d10",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 11,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Salto com Corrida",
          "desc": "Com 3 m de impulso, pode realizar salto em distância de até 7,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar. Pode substituir um deles por Rugido."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Rugido",
          "save": "SAB CD 11",
          "desc": "TR SAB CD 11, criatura a até 4,5 m. Falha: Amedrontada até o início do próximo turno do leão."
        }
      ],
      "lore": "Grande felino social das planícies que caça em grupo e intimida adversários com seu rugido."
    },
    {
      "id": "mm24_dire_wolf",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lobo Terrível",
      "en": "Dire Wolf",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 22,
      "hpFormula": "3d10 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante; se Grande ou menor, fica Caído."
        }
      ],
      "lore": "Lobo gigantesco e feroz que caça em alcateias coordenadas pelas florestas e colinas."
    },
    {
      "id": "mm24_giant_octopus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Polvo Gigante",
      "en": "Giant Octopus",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 45,
      "hpFormula": "7d10 + 7",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "swim": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 13,
        "INT": 5,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Respira apenas debaixo d'água; pode prender a respiração por 1 hora fora d'água."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) Concussão; se Médio ou menor, fica Agarrado (CD 13 para escapar) por todos os oito tentáculos e Contido até escapar."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Tinta (1/Dia)",
          "desc": "Gatilho: sofre dano debaixo d'água. Libera nuvem de tinta em cubo de 3 m (escuridão densa por 1 min) e nada até seu deslocamento de natação."
        }
      ],
      "lore": "Cefalópode inteligente de recifes e fossas marinhas que foge em nuvens de tinta negra."
    },
    {
      "id": "mm24_giant_toad",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sapo-Boi Gigante",
      "en": "Giant Toad",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 39,
      "hpFormula": "6d10 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Floresta",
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
          "name": "Salto Parado",
          "desc": "Salto em distância de até 6 m e em altura de até 3 m, com ou sem impulso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 5 (2d4) Veneno; se Médio ou menor, fica Agarrado (CD 12 para escapar)."
        },
        {
          "name": "Engolir",
          "desc": "Engole alvo Médio ou menor que esteja Agarrado (Cego, Contido, Cobertura Total; sofre 10 [3d6] Ácido ao fim de cada turno do sapo; máx. 1 engolido; não pode usar Mordida enquanto tiver alvo engolido)."
        }
      ],
      "lore": "Anfíbio colossal de pântanos e cavernas que engole humanoides inteiros em seu estômago ácido."
    },
    {
      "id": "mm24_tiger",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tigre",
      "en": "Tiger",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 30,
      "hpFormula": "4d10 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante; se Grande ou menor, fica Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "lore": "Predador listrado silencioso e letal das selvas e savanas."
    },
    {
      "id": "mm24_brown_bear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Urso Pardo",
      "en": "Brown Bear",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 22,
      "hpFormula": "3d10 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 2,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Cortante; se Grande ou menor, fica Caído."
        }
      ],
      "lore": "Grande predador de florestas e colinas capaz de derrubar adversários com uma única patada."
    },
    {
      "id": "mm24_giant_eagle",
      "source": "MM 2024",
      "priority": 1,
      "name": "Águia Gigante",
      "en": "Giant Eagle",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 26,
      "hpFormula": "4d10 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 24
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 13,
        "INT": 8,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Celestial; entende Comum e Primordial (Auran), mas não os fala",
      "habitats": [
        "Costa",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Radiante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Cortante mais 3 (1d6) Radiante."
        }
      ],
      "lore": "Águias celestiais nobres e inteligentes que frequentemente auxiliam heróis."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_stone_cursed",
      "source": "MPMM",
      "priority": 2,
      "name": "Amaldiçoado Pétreo",
      "en": "Stone Cursed",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 17,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": -3,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 5,
        "CON": 14,
        "INT": 5,
        "SAB": 8,
        "CAR": 7
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Petrificado"
      ],
      "senses": "Percepção passiva 9",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Deserto",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Oportunista Astuto",
          "desc": "Vantagem em ataques de oportunidade."
        },
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel no início do combate tem Vantagem na iniciativa; Investigação CD 18 para discernir que não é estátua comum."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Garras Petrificantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Cortante; TR CON CD 12 ou fica Contido e repete ao fim do próximo turno (segunda falha: Petrificado por 24h)."
        }
      ],
      "lore": "Estátua de humanoide petrificado animada por ritual alquímico vil; abriga um crânio de obsidiana com ecos de memória."
    },
    {
      "id": "mpmm_giant_strider",
      "source": "MPMM",
      "priority": 2,
      "name": "Andarilho Gigante",
      "en": "Giant Strider",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 22,
      "hpFormula": "3d10 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 6
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Absorção de Fogo",
          "desc": "Dano de Fogo não o fere e recupera PV iguais à metade do dano de Fogo causado."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Explosão de Fogo (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Ponto/criatura visível a até 18 m, esfera de 3 m de raio: TR DES CD 12 ou 14 (4d6) Fogo (metade em sucesso; incendeia objetos inflamáveis)."
        }
      ],
      "lore": "Besta elemental aviana-reptiliana de regiões vulcânicas usada como montaria por lagartos ígneos."
    },
    {
      "id": "mpmm_maw_demon",
      "source": "MPMM",
      "priority": 2,
      "name": "Demônio Bocarra",
      "en": "Maw Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 13,
        "INT": 5,
        "SAB": 8,
        "CAR": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planar (Abismo)"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Regurgitar (Recarga 6)",
          "save": "DES CD 11",
          "dmg": "2d10",
          "dmgType": "Ácido",
          "desc": "Cubo de 4,5 m: TR DES CD 11 ou 11 (2d10) Ácido e fica Caído."
        }
      ],
      "lore": "Demônio voraz criado por Yeenoghu que acompanha bandos gnolls e devora tudo em seu caminho."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_deinonychus",
      "source": "MPMM",
      "priority": 2,
      "name": "Deinonico",
      "en": "Deinonychus",
      "size": "Médio",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 15,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Bote",
          "desc": "Movendo-se 6 m+ em linha reta antes de acertar Garra, alvo faz TR FOR CD 12 ou fica Caído (se Caído, pode fazer Mordida como Ação Bônus)."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante."
        }
      ],
      "lore": "Predador ágil parente maior do velocirraptor que salta sobre presas para derrubá-las com garras curvas."
    },
    {
      "id": "mpmm_duergar_soulblade",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Laminalma",
      "en": "Duergar Soulblade",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 10,
        "INT": 11,
        "SAB": 10,
        "CAR": 12
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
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
          "name": "Laminalma",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Energia, ou 13 (3d6 + 3) sob Aumentar."
        },
        {
          "name": "Invisibilidade (Recarga DC/DL)",
          "desc": "Fica Invisível por até 1 h (concentração) ou até atacar ou forçar salvaguarda."
        }
      ],
      "bonusActions": [
        {
          "name": "Aumentar (Recarga DC/DL)",
          "desc": "Por 1 min, fica Grande, dobra os dados de dano em ataques de arma baseados em Força e tem Vantagem em testes e salvaguardas de Força."
        }
      ],
      "lore": "Combatente psiônico duergar que manifesta lâminas de pura energia mental."
    },
    {
      "id": "mpmm_choker",
      "source": "MPMM",
      "priority": 2,
      "name": "Estrangulador (Choker)",
      "en": "Choker",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 16,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 4,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Rapidez Aberrante (Recarga DC/DL)",
          "desc": "Pode realizar uma ação extra em seu turno."
        },
        {
          "name": "Desossado",
          "desc": "Ocupa e atravessa espaços de até 10 cm sem se espremer."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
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
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 5 (1d4 + 3) Perfurante; se Grande ou menor, fica Agarrado (CD 15) e Contido (2 tentáculos; em crítico, alvo não respira nem fala até soltar)."
        }
      ],
      "lore": "Predador cartilaginoso sem ossos que se esconde em fendas de cavernas e estrangula presas com braços elásticos."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_gnoll_flesh_gnawer",
      "source": "MPMM",
      "priority": 2,
      "name": "Gnoll Roedor de Carne",
      "en": "Gnoll Flesh Gnawer",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 14,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 12,
        "INT": 8,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "DES": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Gnoll",
      "habitats": [
        "Ártico",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Espada Curta."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Ímpeto Súbito",
          "desc": "Até o fim do turno, deslocamento aumenta em 18 m e não provoca ataques de oportunidade."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Quando reduz uma criatura a 0 PV com ataque corpo a corpo em seu turno, move-se até metade do deslocamento e faz um ataque de Mordida."
        }
      ],
      "lore": "Escaramuçador frenético que dispara pelo campo de batalha com lâminas curtas para retalhar inimigos isolados."
    },
    {
      "id": "mpmm_grung_wildling",
      "source": "MPMM",
      "priority": 2,
      "name": "Grung Selvagem",
      "en": "Grung Wildling",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1",
      "ac": 16,
      "hp": 27,
      "hpFormula": "5d6 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 15,
        "INT": 10,
        "SAB": 15,
        "CAR": 11
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Atletismo": 2,
        "Furtividade": 5,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Grung",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Pele Venenosa",
          "desc": "Criatura que o agarre ou toque sua pele diretamente faz TR CON CD 12 ou fica Envenenada por 1 min (repete TR ao fim do turno quando sem contato)."
        },
        {
          "name": "Salto Parado",
          "desc": "Salto em distância de até 7,5 m e altura de até 4,5 m, com ou sem impulso."
        },
        {
          "name": "Dependência de Água",
          "desc": "Sofre 1 nível de exaustão ao fim do dia se não ficar imerso em água por pelo menos 1 hora."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 12. À vontade: Arte Druídica. 3/dia cada: Crescer Espinhos, Curar Ferimentos. 2/dia: Crescimento de Plantas."
        }
      ],
      "lore": "Conselheiro, curandeiro e conjurador druídico de uma comunidade grung."
    },
    {
      "id": "mpmm_kobold_dragonshield",
      "source": "MPMM",
      "priority": 2,
      "name": "Kobold Escudo de Dragão",
      "en": "Kobold Dragonshield",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 8,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Percepção": 1
      },
      "resistances": [
        "Conforme a cor do dragão patrono (Ácido, Frio, Fogo, Elétrico ou Veneno)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Coração de Dragão",
          "desc": "No início do turno, pode repetir TR contra Amedrontado ou Paralisado para encerrar em si e em kobolds a até 9 m (concedendo Vantagem no próximo ataque)."
        },
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em jogadas de ataque contra uma criatura se ao menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Perfurante."
        }
      ],
      "lore": "Campeão kobold imbuído de poder por um dragão para proteger ovos e inspirar seus irmãos em batalha."
    },
    {
      "id": "mpmm_kobold_scale_sorcerer",
      "source": "MPMM",
      "priority": 2,
      "name": "Kobold Feiticeiro Escamoso",
      "en": "Kobold Scale Sorcerer",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 27,
      "hpFormula": "5d6 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 9,
        "CAR": 14
      },
      "skills": {
        "Arcanismo": 2,
        "Medicina": 1
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Colina",
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em jogadas de ataque contra uma criatura se ao menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga ou Raio Cromático; pode substituir um por Conjuração."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Raio Cromático",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "2d6+2",
          "dmgType": "Elemental",
          "desc": "Ataque Mágico à Distância: +4, alcance 18 m. Acerto: 9 (2d6 + 2) Ácido, Frio, Fogo, Elétrico, Trovão ou Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem componentes. À vontade: Mãos Mágicas, Prestidigitação Arcana. 2/dia cada: Enfeitiçar Pessoa, Levitação, Névoa Obscurecente."
        }
      ],
      "lore": "Feiticeiro kobold de sangue dracônico que atua como conselheiro e porta-voz de covis de dragões."
    },
    {
      "id": "mpmm_firenewt_warlock_of_imix",
      "source": "MPMM",
      "priority": 2,
      "name": "Lagarto Ígneo Bruxo de Imix",
      "en": "Firenewt Warlock of Imix",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 10,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 12,
        "INT": 9,
        "SAB": 11,
        "CAR": 14
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Dracônico, Ignan",
      "habitats": [
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Bênção de Imix",
          "desc": "Ao reduzir um inimigo a 0 PV, ganha 5 PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Maça Estrela ou Raio de Fogo."
        },
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Raio de Fogo",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "1d6+2",
          "dmgType": "Fogo",
          "desc": "Ataque Mágico à Distância: +4, alcance 36 m. Acerto: 5 (1d6 + 2) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12. À vontade: Armadura Arcana (CA 13), Luz, Mãos Mágicas, Prestidigitação Arcana, Orientação."
        }
      ],
      "lore": "Líder teocrático dos lagartos ígneos devotado a Imix, Príncipe do Fogo Maligno."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_meazel",
      "source": "MPMM",
      "priority": 2,
      "name": "Meazel",
      "en": "Meazel",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 35,
      "hpFormula": "10d8 - 10",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 9,
        "INT": 14,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Garrote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m (alvo Médio ou menor). Acerto: 6 (1d6 + 3) Concussão e Agarrado (CD 13 com Desvantagem; sofre 10 [2d6 + 3] Concussão no início de cada turno do meazel)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Teleporte Sombrio (Recarga 5–6)",
          "desc": "Teleporta-se com alvo agarrado até 150 m (de meia-luz/escuridão para outro local conhecido em meia-luz/escuridão); a vítima fica amaldiçoada por 1 h (mortos-vivos e seres do Sombral a até 90 m sentem sua posição)."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Eremita corrompido pelo Sombral que estrangula viajantes com garrote e os teleporta para covis de horrores sombrios."
    },
    {
      "id": "mpmm_bronze_scout",
      "source": "MPMM",
      "priority": 2,
      "name": "Mecanismo Batedor de Bronze",
      "en": "Bronze Scout",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 11,
        "INT": 3,
        "SAB": 14,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 6
      },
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende um idioma do seu criador, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Armadura de Terra",
          "desc": "Não provoca ataques de oportunidade quando escava."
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 3 (1d6) Elétrico."
        },
        {
          "name": "Lampejo Elétrico (Recarga DC/DL)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Elétrico",
          "desc": "Criaturas tocando o solo a até 4,5 m: TR DES CD 13 ou 14 (4d6) Elétrico (metade em sucesso)."
        }
      ],
      "lore": "Constructo escavador gnômico de olhos telescópicos que vigia inimigos do subsolo e dispara descargas elétricas."
    },
    {
      "id": "mpmm_female_steeder",
      "source": "MPMM",
      "priority": 2,
      "name": "Montaranha Fêmea",
      "en": "Female Steeder",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 30,
      "hpFormula": "4d10 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Salto Extraordinário",
          "desc": "Distância de salto em distância triplicada."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Perna Pegajosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "desc": "Alvo Médio ou menor fica grudado e Agarrado (CD 12; máx. 1)."
        }
      ],
      "lore": "Aranha caçadora gigante de pernas pegajosas adestrada pelos duergar como montaria de guerra subterrânea."
    },
    {
      "id": "mpmm_nilbog",
      "source": "MPMM",
      "priority": 2,
      "name": "Nilbog",
      "en": "Nilbog",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Goblinoide",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 10,
        "INT": 10,
        "SAB": 8,
        "CAR": 15
      },
      "skills": {
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Colina",
        "Subterrâneo",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Nilbogismo",
          "desc": "Quem tentar feri-lo faz TR CAR CD 12 ou fica Enfeitiçado e gasta a ação elogiando-o; só recupera PV via Inversão da Fortuna."
        }
      ],
      "actions": [
        {
          "name": "Cetro do Tolo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Palavra de Deboche",
          "save": "SAB CD 12",
          "dmg": "2d4",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 18 m: TR SAB CD 12 ou 5 (2d4) Psíquico e Desvantagem no próximo ataque até fim do próximo turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12. À vontade: Gargalhada Nefasta de Tasha, Mãos Mágicas."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ligeira",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Inversão da Fortuna",
          "desc": "Reduz o dano de um ataque sofrido a 0 e recupera 3 (1d6) PV."
        }
      ],
      "lore": "Goblin possuído pelo espírito fragmentado de um deus trapaceiro anárquico que inverte ataques em elogios e cura."
    },
    {
      "id": "mpmm_sea_spawn",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole do Mar",
      "en": "Sea Spawn",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 8,
        "CON": 15,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Entende Aquan e Comum, mas não fala",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio Limitado",
          "desc": "Respira ar e água, mas precisa submergir no mar por 1 min ao menos uma vez por dia para não sufocar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Ataques Desarmados e um ataque de Anatomia Píscea."
        },
        {
          "name": "Ataque Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Concussão."
        },
        {
          "name": "Anatomia Píscea",
          "desc": "Escolhe ou rola 1d6: 1–2 Mordida (+4, 1,5 m, 4 [1d4 + 2] Perfurante); 3–4 Espinhos Venenosos (+4, 1,5 m, 3 [1d6] Veneno + TR CON CD 12 ou Envenenado 1 min); 5–6 Tentáculo (+4, 3 m, 5 [1d6 + 2] Concussão e Agarrado CD 12 se Médio ou menor)."
        }
      ],
      "lore": "Mortal transformado por krakens, morkoths ou megeras do mar em servo ictioide coberto de cracas, tentáculos ou espinhos."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_vargouille",
      "source": "MPMM",
      "priority": 2,
      "name": "Vargouille",
      "en": "Vargouille",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 18,
      "hpFormula": "4d4 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 14,
        "INT": 4,
        "SAB": 7,
        "CAR": 2
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende Abissal, Infernal e idiomas antigos, mas não fala",
      "habitats": [
        "Deserto",
        "Pântano",
        "Subterrâneo",
        "Planar (Abismo / Carceri)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 10 (3d6) Veneno."
        },
        {
          "name": "Maldição Abissal",
          "save": "CAR CD 12",
          "desc": "Humanoide Incapacitado visível a 1,5 m: TR CAR CD 12 ou amaldiçoado, perdendo 1 CAR/hora (pausa sob luz solar/Luz do Dia); ao chegar a CAR 2, morre e a cabeça se desprende como novo Vargouille."
        },
        {
          "name": "Grito Atordoante (Recarga 5–6)",
          "save": "SAB CD 12",
          "desc": "Humanoides e Bestas a até 9 m: TR SAB CD 12 ou Amedrontados e Atordoados até o fim do próximo turno (imune 1 h após passar)."
        }
      ],
      "lore": "Cabeça decepada alada dos Planos Inferiores que amaldiçoa vítimas paralisadas até que suas próprias cabeças se soltem em sangue."
    },
    {
      "id": "mpmm_thorny_vegepygmy",
      "source": "MPMM",
      "priority": 2,
      "name": "Vegepigmeu Espinhoso",
      "en": "Thorny Vegepygmy",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 3,
        "Percepção": 4
      },
      "resistances": [
        "Elétrico",
        "Perfurante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem de Planta",
          "desc": "Vantagem em Furtividade em terreno com vegetação densa."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início do turno (bloqueado se sofrer Frio, Fogo ou Necrótico)."
        },
        {
          "name": "Corpo Espinhoso",
          "desc": "Causa 2 (1d4) Perfurante a qualquer criatura que esteja agarrando."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 10 (2d8 + 1) Perfurante."
        }
      ],
      "lore": "Fera fúngica quadrúpede e espinhosa gerada quando um animal morre infectado por bolor ferrugem."
    },
    {
      "id": "mpmm_quickling",
      "source": "MPMM",
      "priority": 2,
      "name": "Velocídeo",
      "en": "Quickling",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 16,
      "hp": 10,
      "hpFormula": "3d4 + 3",
      "initBonus": 6,
      "speed": {
        "walk": 36
      },
      "attrs": {
        "FOR": 4,
        "DES": 23,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 8,
        "Furtividade": 8,
        "Percepção": 5,
        "Prestidigitação": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Deslocamento Borrado",
          "desc": "Ataques contra ele têm Desvantagem enquanto não estiver Incapacitado nem com deslocamento 0."
        },
        {
          "name": "Evasão",
          "desc": "Em TR DES para metade do dano, não sofre dano em sucesso e apenas metade em falha."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Adaga."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 8,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +8, alcance 1,5 m ou 6/18 m. Acerto: 8 (1d4 + 6) Perfurante."
        }
      ],
      "lore": "Feérico minúsculo e hiperveloz amaldiçoado pela Rainha do Ar e das Trevas que vive apenas 15 anos semeando sabotagem e crueldade."
    },
    {
      "id": "mpmm_xvart_warlock_of_raxivort",
      "source": "MPMM",
      "priority": 2,
      "name": "Xavarte Bruxo de Raxivort",
      "en": "Xvart Warlock of Raxivort",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 12,
        "INT": 8,
        "SAB": 11,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 10",
      "languages": "Abissal",
      "habitats": [
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Bênção de Raxivort",
          "desc": "Ao reduzir um inimigo a 0 PV, ganha 4 PV temporários."
        },
        {
          "name": "Língua de Raxivort",
          "desc": "Comunica-se com ratos e morcegos (comuns e gigantes)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra ou Mordida de Raxivort."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Mordida de Raxivort",
          "atkType": "Mágico à Distância",
          "atkBonus": 3,
          "range": "9 m",
          "dmg": "1d10+2",
          "dmgType": "Veneno",
          "desc": "Ataque Mágico à Distância: +3, alcance 9 m. Acerto: 7 (1d10 + 2) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 11, sem componentes materiais. À vontade: Armadura Arcana (CA 15, pessoal), Detectar Magia, Ilusão Menor, Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Invisibilidade, Mãos Flamejantes."
        }
      ],
      "bonusActions": [
        {
          "name": "Astúcia Baixa",
          "desc": "Realiza a ação Desengajar."
        }
      ],
      "lore": "Xavarte nascido com uma centelha do poder divino de Raxivort que lidera clãs com magia de pacto."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_clockwork_weaving_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha Mecânica Tecelã",
      "en": "Clockwork Weaving Spider",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 25,
      "hpFormula": "10d4",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 10,
        "INT": 9,
        "SAB": 8,
        "CAR": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Surdo",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâmina de Corte ou dois de Lançadeira de Agulhas Envenenadas."
        },
        {
          "name": "Lâmina de Corte",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante (se exceder CA em 5+, TR DES CD 13 ou rasga/danifica uma posse)."
        },
        {
          "name": "Lançadeira de Agulhas Envenenadas",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +5, alcance 9 m. Acerto: 7 (1d8 + 3) Perfurante; TR CON CD 13 ou Paralisado (repete TR ao fim do turno)."
        }
      ],
      "lore": "Autômato aracnídeo de dez patas usado por guildas de tecelões tanto para tecer quanto para espionar e defender oficinas."
    },
    {
      "id": "tob_glass_gator",
      "source": "ToB",
      "priority": 4,
      "name": "Besta Vítrea",
      "en": "Vitreous Beast",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 45,
      "hpFormula": "7d10 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 12",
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
          "name": "Bote",
          "desc": "Saltando 3 m+ e acertando Garras, pode usar Constrição como Ação Bônus."
        },
        {
          "name": "Transparência",
          "desc": "Vantagem em Furtividade debaixo d'água ou em meia-luz."
        },
        {
          "name": "Salto Parado",
          "desc": "Salto longo de 4,5 m da água ou 3 m da terra sem impulso."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante, Agarrado (CD 12) e Contido (máx. 1)."
        },
        {
          "name": "Constrição",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 11",
          "desc": "Em criatura agarrada: 7 (2d4 + 2) Concussão mais 7 (2d6) Veneno (TR CON CD 11 metade do veneno)."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Lodo (Recarga DC/DL)",
          "desc": "Ao sofrer dano na água, levanta lodo (raio 3 m, totalmente obscurecido) e move até seu deslocamento."
        }
      ],
      "lore": "Predador aquático quase transparente cujo ventre coberto de ferrões injeta neurotoxinas após envolver a presa."
    },
    {
      "id": "tob_boloti",
      "source": "ToB",
      "priority": 4,
      "name": "Boloti",
      "en": "Boloti",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 15,
      "hp": 63,
      "hpFormula": "14d4 + 28",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Primordial, Silvestre",
      "habitats": [
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Domínio da Água",
          "desc": "Vantagem em ataques quando ambos estão na água; Desvantagem quando ambos estão em terra firme."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +7, alcance 1,5 m ou 6/18 m. Acerto: 7 (1d4 + 5) Perfurante."
        },
        {
          "name": "Vórtice (1/Dia)",
          "save": "DES CD 15",
          "dmg": "2d8",
          "dmgType": "Concussão",
          "desc": "Debaixo d'água, vira redemoinho por até 4 min: criatura em seu espaço no início do turno faz TR DES CD 15 ou sofre 9 (2d8) Concussão, Agarrada (CD 11), Contida e sufocando (se Média ou menor)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 11, sem componentes materiais. À vontade: Caminhar sobre as Águas, Detectar Magia. 3/dia cada: Controlar Água, Criar ou Destruir Água, Invisibilidade, Névoa Obscurecente, Respirar na Água, Ver o Invisível. 1/dia: Muralha de Gelo."
        }
      ],
      "lore": "Espírito aquático malicioso dos pântanos que transforma-se em vórtice para afogar vítimas e roubar objetos brilhantes."
    },
    {
      "id": "tob_nihilithic_zombie",
      "source": "ToB",
      "priority": 4,
      "name": "Zumbi Nihilético",
      "en": "Nihilithic Zombie",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 9,
      "hp": 22,
      "hpFormula": "3d8 + 9",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 6,
        "CON": 16,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "saves": {
        "SAB": 0
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (material)"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos (forma etérea)"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende Dialeto do Vazio e idiomas antigos, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude de Morto-Vivo",
          "desc": "Ao cair a 0 PV (exceto Radiante/crítico), TR CON CD 5 + dano ou fica com 1 PV."
        },
        {
          "name": "Estado Dual",
          "desc": "Alterna entre forma material e forma etérea."
        }
      ],
      "actions": [
        {
          "name": "Pancada (Forma Material)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Concussão; TR CON CD 13 ou contrai doença nihilética (morto ergue-se em 2d6 rodadas como Zumbi Nihilético)."
        },
        {
          "name": "Toque Decadente (Forma Etérea)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Necrótico."
        },
        {
          "name": "Sacrificar Vida",
          "desc": "Morre instantaneamente transferindo todos os seus PV atuais como cura para um Nihilete a até 9 m."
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
          "desc": "Reduz em 1d12 o dano de uma fonte única (exceto Radiante)."
        }
      ],
      "lore": "Servo morto-vivo translúcido e viscoso criado pela praga de um nihilete, capaz de oscilar para o plano etéreo."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_chernomoi",
      "source": "ToB",
      "priority": 4,
      "name": "Chernomoi",
      "en": "Chernomoi",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 32,
      "hpFormula": "5d4 + 20",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 6
      },
      "attrs": {
        "FOR": 9,
        "DES": 18,
        "CON": 18,
        "INT": 12,
        "SAB": 11,
        "CAR": 16
      },
      "skills": {
        "Acrobacia": 6,
        "Furtividade": 6,
        "Percepção": 2
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico, Silvestre",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Guincho (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Criaturas a até 18 m que ouçam: TR CON CD 13 ou 10 (3d6) Trovão (metade em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Detectar Magia, Invisibilidade, Mãos Mágicas, Mensagem, Prestidigitação Arcana, Reparar. 1/dia cada: Detectar Veneno e Doença, Porta Dimensional."
        }
      ],
      "lore": "Minúsculo sprite dracônico vestido com armadura de moedas que limpa e vigia covis de dragões e lares draconatos."
    },
    {
      "id": "tob_briar_spawn",
      "source": "ToB",
      "priority": 4,
      "name": "Cria do Espinheiro",
      "en": "Briar Spawn",
      "size": "Miúdo",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 50,
      "hpFormula": "20d4",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 11,
        "INT": 13,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Espinholido, Silvestre",
      "habitats": [
        "Floresta",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sangue Feérico",
          "desc": "Conta como Planta e Feérico para efeitos baseados em tipo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras; se ambos acertarem o mesmo alvo Médio ou menor, Agarrado (CD 13) sofrendo 2 (1d4) Perfurante no fim de cada turno da cria."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Língua Cospe-Dardo (Recarga 4–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Emaranhar (Cooperação)",
          "save": "FOR CD 13",
          "desc": "Duas crias a até 3 m gastam suas ações juntas para conjurar Emaranhar à vontade (TR FOR CD 13; crias são imunes)."
        }
      ],
      "lore": "Planta feérica minúscula e maliciosa que brota em matagais espinhosos e serve de espiã a cortes feéricas."
    },
    {
      "id": "tob_copper_forest_viper",
      "source": "ToB",
      "priority": 4,
      "name": "Víbora da Floresta de Cobre",
      "en": "Copper Forest Viper",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 38,
      "hpFormula": "4d10 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 11,
        "CON": 18,
        "INT": 2,
        "SAB": 13,
        "CAR": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 10 (2d8 + 1) Perfurante; TR CON CD 14 ou Envenenado e Cego, sofrendo 7 (2d6) Veneno no início de cada turno (repete TR ao fim do turno)."
        }
      ],
      "lore": "Enorme serpente de 6 a 9 metros que caça humanos adultos com presas do tamanho de adagas e veneno cegante."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_crimson_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco Carmesim",
      "en": "Crimson Drake",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 14,
      "hp": 54,
      "hpFormula": "12d4 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 4.5,
        "fly": 24
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 14,
        "INT": 8,
        "SAB": 9,
        "CAR": 14
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Acrobacia": 4,
        "Percepção": 1
      },
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Dracônico, Telepatia 18 m",
      "habitats": [
        "Floresta",
        "Montanha"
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
          "desc": "Faz um ataque de Mordida e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 4 (1d8) Fogo."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante; TR CON CD 13 ou Envenenado 1 h (falhando por 5+, +2 [1d4] Veneno/turno por 3 rodadas)."
        },
        {
          "name": "Arma de Sopro (Recarga 6)",
          "save": "DES CD 12",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m: TR DES CD 12 ou 18 (4d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Draco incendiário minúsculo confundido com pseudodragão que provoca incêndios em vilas e ferroa vítimas com cauda de escorpião."
    },
    {
      "id": "tob_wind_dragon_wyrmling",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Ventos Filhote",
      "en": "Wind Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "fly": 24
      },
      "attrs": {
        "FOR": 16,
        "DES": 19,
        "CON": 14,
        "INT": 12,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "DES": 6,
        "CON": 4,
        "SAB": 2,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 4
      },
      "immunities": [
        "Elétrico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico, Primordial",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Sopro de Vendaval (Recarga 5–6)",
          "save": "FOR CD 12",
          "desc": "Cone de 4,5 m: TR FOR CD 12 ou empurrado 4,5 m e Caído (apaga chamas desprotegidas)."
        }
      ],
      "lore": "O mais veloz e frágil dos filhotes dracônicos, mas destinado a crescer como tirano dos céus."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_erina_defender",
      "source": "ToB",
      "priority": 4,
      "name": "Erina Defensor",
      "en": "Erina Defender",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Erina",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Erina",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Duro na Queda",
          "desc": "Vantagem em salvaguardas contra veneno."
        },
        {
          "name": "Espinhos",
          "desc": "Inimigo que o acerte corpo a corpo a 1,5 m sofre 5 (2d4) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 24/96 m. Acerto: 5 (1d6 + 2) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Proteger",
          "desc": "Impõe Desvantagem a ataques contra um aliado a até 1,5 m."
        }
      ],
      "lore": "Guardião robusto das tocas erinas de espinhos afiados que protege sua comunidade contra invasores."
    },
    {
      "id": "tob_chronowanderer",
      "source": "ToB",
      "priority": 4,
      "name": "Errante Eônico",
      "en": "Chronowanderer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Humano",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 14,
        "INT": 18,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum, Eônico, Gigante, Silvestre",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Derivar para o Passado ou faz dois ataques de Cajado de Distorção Temporal."
        },
        {
          "name": "Cajado de Distorção Temporal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Concussão."
        },
        {
          "name": "Derivar para o Passado (1/Dia)",
          "desc": "Invoca sua versão futura a até 9 m (com PV máx., age logo após ele; se morrer diante dele, TR SAB CD 13 ou sofre condição em 1d6 por 1d4 rodadas)."
        },
        {
          "name": "Derivar para o Futuro (2/Dia, Versão Futura)",
          "save": "SAB CD 13",
          "desc": "Acerto com o cajado envia ambos 1d4 rodadas para o futuro (sem dano); ao voltar, alvo faz TR SAB CD 13 ou sofre condição aleatória (1 Amedrontado, 2 Incapacitado, 3 Paralisado, 4 Inconsciente, 5–6 Desvantagem) por 1d4 rodadas."
        }
      ],
      "lore": "Viajante do tempo paranoico e mumificado pelas eras que protege desesperadamente seu cinturão de cristais temporais."
    },
    {
      "id": "tob_moss_lurker",
      "source": "ToB",
      "priority": 4,
      "name": "Espreitador Musgoso",
      "en": "Moss Lurker",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 12,
        "INT": 12,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "FOR": 4,
        "DES": 4
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 2
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Gigante, Silvestre, Trolleano",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem / Sentidos Aguçados",
          "desc": "Vantagem em Furtividade em floresta/pântano e em Percepção por audição/olfato."
        },
        {
          "name": "Presentes Envenenados",
          "desc": "Contamina comida/bebida (TR CON CD 11 ou Envenenado 1 h, podendo impor Inconsciente ou Paralisado)."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Espada Grande ou Malho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4 (com Desvantagem), alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante ou Concussão."
        },
        {
          "name": "Azagaia com Veneno de Cogumelo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d12 Veneno",
          "save": "CON CD 11",
          "desc": "Ataque à Distância: +4, alcance 9 m. Acerto: 5 (1d6 + 2) Perfurante mais 6 (1d12) Veneno e Envenenado até próx. turno (TR CON CD 11 metade sem envenenar)."
        },
        {
          "name": "Rocha Derrubada",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "30 m vertical",
          "dmg": "3d6",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância (de cima): +4, alcance 30 m. Acerto: 10 (3d6) Concussão."
        }
      ],
      "lore": "Humanoide silvestre de barba verde e cheiro fúngico que embosca viajantes derrubando pedras e usando venenos de cogumelo."
    },
    {
      "id": "tob_sharkjaw_skeleton",
      "source": "ToB",
      "priority": 4,
      "name": "Esqueleto Mandíbulas de Tubarão",
      "en": "Sharkjaw Skeleton",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 15,
        "INT": 6,
        "SAB": 8,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 2,
        "Percepção": 1
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante; se Grande ou menor, Agarrado (CD 13; Vantagem para morder o alvo agarrado)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Cortante."
        }
      ],
      "lore": "Esqueleto montado com dezenas de mandíbulas de tubarão entrelaçadas por sacerdotes sahuagin para vigiar sepulcros submersos."
    },
    {
      "id": "tob_bastet_temple_cat",
      "source": "ToB",
      "priority": 4,
      "name": "Gato dos Templos de Bastet",
      "en": "Bastet Temple Cat",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 40,
      "hpFormula": "9d6 + 9",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 19,
        "CON": 12,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Nuriano, Silvestre",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Ronronar Sacerdotal",
          "desc": "Clérigos/paladinos de Bastet podem imbuir nele 2 magias de 1º e 1 de 2º círculo (1/dia cada, sem componente verbal)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Atração Fascinante",
          "save": "SAB CD 14",
          "desc": "Humanoide visível a até 9 m que o ouça: TR SAB CD 14 ou Enfeitiçado, aproximando-se para acarinhá-lo/segurá-lo (gato ganha Vantagem para atacá-lo; repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14 (+6 ataque), sem componentes materiais. À vontade: Orientação. 3/dia cada: Curar Ferimentos, Enfeitiçar Pessoa. 1/dia: Aprimorar Atributo (Graça do Gato)."
        }
      ],
      "lore": "Felino negro encantado de olhos dourados que ronrona em templos de Bastet para atrair e rasgar invasores noturnos."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_gerridae",
      "source": "ToB",
      "priority": 4,
      "name": "Guerridário",
      "en": "Gerridae",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 77,
      "hpFormula": "9d10 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "climb": 3,
        "swim": 24
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 17,
        "INT": 2,
        "SAB": 13,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Criados para Serem Montaria",
          "desc": "Sem penalidade de deslocamento carregando um cavaleiro (até 140 kg sem sobrecarga)."
        },
        {
          "name": "Deslocamento na Água",
          "desc": "Corre sobre a superfície da água ignorando águas revoltas; sofre 1 de dano por hora em terra firme."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Cortante."
        }
      ],
      "lore": "Grande inseto feérico criado por elfos como montaria aquática capaz de deslizar velozmente sobre águas revoltas."
    },
    {
      "id": "tob_kobold_trapsmith",
      "source": "ToB",
      "priority": 4,
      "name": "Kobold Armadilheiro",
      "en": "Kobold Trapsmith",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 12,
        "INT": 16,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Armadilhas e Ardis",
          "desc": "Monta em 5 min armadilhas CD 13 (+5 ataque): Bomba Asfixiante (fumaça 6 m, Envenenado), Farpa Envenenada (1d4 + 4d6 Veneno), Rachacuca (2d10) ou Armadilha de Laço (Contido)."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Veneno (TR CON CD 13 metade do veneno)."
        },
        {
          "name": "Ralador (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Esfera de 4,5 m a até 9 m: TR DES CD 13 ou 14 (4d6) Perfurante (metade em sucesso); cria terreno difícil de espinhos (cair causa 2d6 Perfurante)."
        },
        {
          "name": "Atordoador (1/Dia)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Elétrico",
          "desc": "Vantagem contra armadura metálica. Acerto: 5 (1d4 + 3) Concussão, Contido (CD 13), Caído e sofre 7 (2d6) Elétrico no início de cada turno."
        }
      ],
      "lore": "Engenhoqueiro kobold de grandes óculos que transforma túneis em corredores de armadilhas mecânicas letais."
    },
    {
      "id": "tob_leshy",
      "source": "ToB",
      "priority": 4,
      "name": "Leshy",
      "en": "Leshy",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 14,
        "INT": 14,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 3,
        "Percepção": 4,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem / Mimetismo",
          "desc": "Vantagem em Furtividade na folhagem; imita vozes e sons de animais com Enganação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Clava."
        },
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Mudança de Tamanho",
          "desc": "Altera ilusoriamente sua aparência de Miúdo (folha de grama) até Imenso (carvalho gigante) sem mudar estatísticas."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Amizade Animal, Falar com Animais, Passo sem Rastro. 1/dia cada: Bordão Místico, Crescimento de Plantas, Emaranhar, Falar com Plantas, Gargalhada Nefasta."
        }
      ],
      "lore": "Guardião travesso das fronteiras florestais de barba de trepadeiras que rouba machados e desorienta viajantes imitando vozes."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_broodiken",
      "source": "ToB",
      "priority": 4,
      "name": "Ninhante",
      "en": "Broodiken",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d4 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 16,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 4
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
        "Exaustão",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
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
          "name": "Fúria Compartilhada",
          "desc": "Recebe ordens mentais de caça através das emoções e imagens do criador."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Perfurante e gruda agarrando o alvo (CD 9; dano automático em cada turno enquanto grudado)."
        }
      ],
      "lore": "Caricatura minúscula de 30 cm incubada dentro do corpo de um conjurador que responde à fúria emocional do criador."
    },
    {
      "id": "tob_emerald_eye",
      "source": "ToB",
      "priority": 4,
      "name": "Olho Esmeralda",
      "en": "Emerald Eye",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 14,
      "hp": 54,
      "hpFormula": "12d4 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 15,
        "CON": 14,
        "INT": 15,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "CON": 4,
        "INT": 4
      },
      "skills": {
        "Acrobacia": 4,
        "Arcanismo": 4,
        "Enganação": 5,
        "História": 4,
        "Percepção": 3,
        "Persuasão": 5,
        "Religião": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Cego",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Surdo",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico, Telepatia 76 m",
      "habitats": [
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
          "name": "Vínculo",
          "desc": "Não pode afastar-se mais de 7,5 m da criatura vinculada."
        }
      ],
      "actions": [
        {
          "name": "Corte",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "5d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 14 (5d4 + 2) Cortante."
        },
        {
          "name": "Atração (Recarga 5–6)",
          "save": "CAR CD 13",
          "desc": "Criatura a até 7,5 m faz TR CAR CD 13 ou sente compulsão de mover-se em direção a um alvo/objeto escolhido (repete TR no início do turno)."
        },
        {
          "name": "Vincular (3/Dia)",
          "save": "CAR CD 13",
          "desc": "Alvo com INT ≥6 faz TR CAR CD 13 sem notar ou torna-se o novo hospedeiro do vínculo (alcance máx. 7,5 m)."
        },
        {
          "name": "Chicote Telepático (3/Dia)",
          "save": "SAB CD 13",
          "desc": "Humanoide a 7,5 m: TR SAB CD 13 ou Atordoado por 1 rodada."
        }
      ],
      "lore": "Cristal falante traidor verde-escuro que finge ser uma pedra ioun para manipular telepaticamente novos hospedeiros."
    },
    {
      "id": "tob_wampus_cat",
      "source": "ToB",
      "priority": 4,
      "name": "Pumaruna",
      "en": "Wampus Cat",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 15,
        "INT": 12,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Persuasão": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Animosidade Focada",
          "desc": "Vantagem em ataques corpo a corpo contra homens que usem magia divina ou símbolo sagrado."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Uivo (Recarga 5–6)",
          "save": "CAR CD 13",
          "desc": "Criaturas inteligentes a 18 m: TR CAR CD 13 ou acham sua voz hipnótica por 1 min (Vantagem em CAR contra elas e não podem atacá-la salvo feridas)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Disfarçar-se (humana), Mãos Mágicas. 2/dia: Danação."
        }
      ],
      "lore": "Criatura amaldiçoada metade mulher, metade leão da montanha que espreita riachos e guarda ódio feroz contra sacerdotes homens."
    },
    {
      "id": "tob_ratfolk_rogue",
      "source": "ToB",
      "priority": 4,
      "name": "Ratazeano Ladino",
      "en": "Ratfolk Rogue",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Ratazeano",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "swim": 3
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 12,
        "INT": 14,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 7,
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Gíria do Ladrão",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Agilidade / Ataque Furtivo (1/Turno)",
          "desc": "Atravessa espaços de Médios+; +3 (1d6) de dano com Vantagem ou aliado adjacente."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Agitação de Adagas de Rato",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataca três alvos a até 6/18 m causando 5 (1d4 + 3) Perfurante em cada."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Batedor e sabotador ratazeano especialista em arremesso múltiplo de adagas e emboscadas furtivas."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_rime_worm_grub",
      "source": "ToB",
      "priority": 4,
      "name": "Larva de Verme da Geada",
      "en": "Rime Worm Grub",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 4,
        "SAB": 12,
        "CAR": 3
      },
      "saves": {
        "FOR": 5,
        "CON": 5
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 60 m; Percepção passiva 11",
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
          "name": "Faminto",
          "desc": "Faz ataques de oportunidade mesmo contra inimigos que usem Desengajar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Tentáculo e um de Trituração."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Trituração",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        }
      ],
      "lore": "Estágio larval voraz do verme da geada que ataca até inimigos tentando recuar."
    },
    {
      "id": "tob_mole_hound",
      "source": "ToB",
      "priority": 4,
      "name": "Touperro",
      "en": "Mole-Hound (Talpid)",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "swim": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 10
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escavação / Fúria Assassina de Vermes",
          "desc": "Abre túneis de 1,5 m em terra/escombros; ao ferir insetos/vermes ganha +4 FOR, +4 CON e -2 CA por 3 rodadas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "3d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Cortante."
        }
      ],
      "lore": "Toupeira gigante domesticada por anões mineiros para puxar vagonetes, farejar gases tóxicos e caçar vermes subterrâneos."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_giant_snow_beetle",
      "source": "ToB2",
      "priority": 5,
      "name": "Besouro da Neve Gigante",
      "en": "Giant Snow Beetle",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 14,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 2
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ocultação em Bola de Neve",
          "desc": "Vantagem em Furtividade e esconde-se mesmo visto a até 3 m de bola de neve Grande+ (rola uma em 1 min)."
        }
      ],
      "actions": [
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Bola de Neve",
          "save": "DES CD 12",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Raio 1,5 m a até 6 m: TR DES CD 12 ou 7 (2d6) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Bola de Neve Podre (Recarga 6)",
          "save": "DES CD 12",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Raio 1,5 m a até 6 m: TR DES CD 12 ou 7 (2d6) Concussão e Envenenado 1 min (TR CON CD 13/turno encerra; metade sem envenenar)."
        }
      ],
      "lore": "Besouro carniceiro ártico que rola enormes bolas de neve cheias de carne podre para estocar comida e bombardear ameaças."
    },
    {
      "id": "tob2_carnivorous_sod",
      "source": "ToB2",
      "priority": 5,
      "name": "Relva Carnívora",
      "en": "Carnivorous Sod",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 6,
        "CON": 12,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m, Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Devoradora de Magia",
          "desc": "Imóvel parece grama comum; absorve magias que fortalecem plantas na área (ex.: Emaranhar, Crescer Plantas) encerrando-as e ganhando 10 PV temp./círculo por 1 h."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante."
        },
        {
          "name": "Rasteira de Grama",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "desc": "Acerto: alvo fica Caído (se a relva não se moveu no turno anterior, faz Mordida como Ação Bônus)."
        }
      ],
      "lore": "Placa de grama carnívora de dentes de madeira que embosca quem pisa sobre ela e absorve magias vegetais como PV temporários."
    },
    {
      "id": "tob2_bulbous_violet",
      "source": "ToB2",
      "priority": 5,
      "name": "Violeta Bulbosa",
      "en": "Bulbous Violet",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 2
      },
      "immunities": [
        "Ácido"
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
          "name": "Bolsas Ácidas / Aparência Falsa / Faro de Carne",
          "desc": "Ao sofrer dano físico, criaturas a 1,5 m fazem TR DES CD 12 ou 2 (1d4) Ácido; imóvel parece planta comum; detecta carne a 18 m."
        }
      ],
      "actions": [
        {
          "name": "Gavinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Ácido",
          "desc": "Acerto: 4 (1d4 + 2) Concussão + 2 (1d4) Ácido e Agarrado (CD 12; 2 gavinhas), Contido e 2 (1d4) Ácido/turno (reduzir a 0 PV cura a violeta em 7 [2d6] PV)."
        }
      ],
      "lore": "Flor púrpura carnívora migratória cravejada de bolsas ácidas que dissolve presas para beber carne liquefeita e semear o solo."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_chamrosh",
      "source": "ToB2",
      "priority": 5,
      "name": "Chamrosh",
      "en": "Chamrosh",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1",
      "ac": 14,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 14,
        "INT": 8,
        "SAB": 15,
        "CAR": 16
      },
      "saves": {
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 6,
        "Sobrevivência": 6
      },
      "resistances": [
        "Fogo",
        "Radiante"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Celestial, Comum, Telepatia 18 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Consciência Angelical / Sobrevoo",
          "desc": "Vantagem em Intuição para detectar mentiras ou alinhamento mau; não provoca ataques de oportunidade ao voar."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d10 + 2) Perfurante."
        },
        {
          "name": "Latido Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 13",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Alvo maligno a até 9 m: TR SAB CD 13 ou 10 (3d6) Psíquico e Amedrontado até fim do próx. turno (metade sem medo em sucesso)."
        },
        {
          "name": "Lambida Curativa (2/Dia)",
          "desc": "Alvo tocado recupera 10 (2d8 + 1) PV e encerra Enfeitiçado, Amedrontado e Envenenado."
        }
      ],
      "lore": "Cão pastor celestial alado de pelagem branco-dourada forjado de almas de guardiões altruístas que fareja o mal e resgata viajantes."
    },
    {
      "id": "tob2_swarm_of_compsognathus",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Compsognatos",
      "en": "Swarm of Compsognathus",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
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
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame / Camuflagem em Planícies",
          "desc": "Ocupa espaço de outras criaturas; não recupera PV; Vantagem em Furtividade na grama alta."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no espaço do enxame: 14 (4d6) Perfurante (ou 7 [2d6] com metade dos PV ou menos)."
        }
      ],
      "lore": "Bando voraz de dezenas de compsognatos capaz de cercar e devorar presas muito maiores na vegetação alta."
    },
    {
      "id": "tob2_clockwork_leech",
      "source": "ToB2",
      "priority": 5,
      "name": "Sanguessuga Mecânica",
      "en": "Clockwork Leech",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 17,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 3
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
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
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante (Percepção CD 13 para notar) e gruda drenando 5 (1d6 + 2) PV/turno + TR CON CD 13 ou Envenenado (solta após 10 PV; ação FOR CD 10 destaca)."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d10 + 2) Concussão."
        }
      ],
      "lore": "Constructo anfíbio de placas de cobre criado por bruxas para coletar sangue discretamente com mordida anestésica."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_glacial_corrupter",
      "source": "ToB2",
      "priority": 5,
      "name": "Corruptor Glacial",
      "en": "Glacial Corrupter",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 15,
      "hp": 34,
      "hpFormula": "4d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 18,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Ártico",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Toque Glacial (Recarga 5–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Frio",
          "save": "CON CD 13",
          "desc": "Acerto: 9 (2d6 + 2) Frio; TR CON CD 13 ou lasca gelada causa 2 (1d4) Frio/turno (Medicina CD 12 ou cura mágica remove; humanoide morto vira novo Corruptor em 1 semana)."
        }
      ],
      "lore": "Esqueleto de ossos cristalinos envoltos em geada erguido de vítimas de outro corruptor glacial ou de uma geleia safira."
    },
    {
      "id": "tob2_flithidir",
      "source": "ToB2",
      "priority": 5,
      "name": "Flithidir",
      "en": "Flithidir",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d6 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 12,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 3,
        "Atuação": 6,
        "Prestidigitação": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Auran, Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cacofonia",
          "desc": "3+ flithidirs a 4,5 m iniciam coro (mantido com Ação Bônus): iniciar turno a 9 m exige TR CON CD 10 (+1/flithidir, máx. 16) ou Desvantagem no próx. ataque/teste."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Adaga (Humanoide ou Feérico)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Bico (Ave)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humanoide Pequeno (9 m), ave Pequena ou menor (6 m, voo 18 m) e forma real colorida."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12, sem componentes materiais. À vontade: Ilusão Menor (só som), Zombaria Perversa. 1/dia cada: Enfeitiçar Pessoa, Cativar."
        }
      ],
      "reactions": [
        {
          "name": "Réplica Zombeteira",
          "desc": "Quando criatura visível erra um ataque contra ele, conjura Zombaria Perversa no atacante."
        }
      ],
      "lore": "Feérico aviário colorido, curioso e entediado que coleciona bugigangas e cria cacofonias perturbadoras em bando."
    },
    {
      "id": "tob2_ghillie_dubh",
      "source": "ToB2",
      "priority": 5,
      "name": "Ghillie Dubh",
      "en": "Ghillie Dubh",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 14,
        "INT": 12,
        "SAB": 19,
        "CAR": 16
      },
      "saves": {
        "SAB": 6,
        "CAR": 5
      },
      "skills": {
        "Natureza": 3,
        "Percepção": 6,
        "Furtividade": 3,
        "Sobrevivência": 8
      },
      "resistances": [
        "Frio",
        "Radiante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 16",
      "languages": "Celestial, Comum, Silvestre, Telepatia 18 m",
      "habitats": [
        "Floresta",
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem Florestal / Um com as Árvores / Falar com Feras e Plantas",
          "desc": "Vantagem em Furtividade e (após 24 h) em Percepção na floresta; cria sensor sensorial a até 1,5 km por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 9 (2d6 + 2) Concussão."
        },
        {
          "name": "Conhecimento da Floresta (Recarga 6)",
          "save": "CAR CD 13",
          "desc": "Raio 9 m por 24 h: Remover Conhecimento (TR CAR CD 13 ou perde-se com Desv. Sobrevivência e +50% tempo de viagem) ou Compartilhar Conhecimento (Vant. Sobrevivência e ignora terreno difícil vegetal)."
        }
      ],
      "lore": "Celestial coberto de folhas e musgo que resgata viajantes perdidos em florestas frias e pune quem desrespeita a mata."
    },
    {
      "id": "tob2_garlicle",
      "source": "ToB2",
      "priority": 5,
      "name": "Oráculo-Alho",
      "en": "Garlicle",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 12,
      "hp": 31,
      "hpFormula": "7d6 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 12,
        "INT": 12,
        "SAB": 18,
        "CAR": 12
      },
      "skills": {
        "Intuição": 6,
        "Percepção": 6,
        "Persuasão": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem Vegetal / Fedor Lacrimejante",
          "desc": "Vantagem em Furtividade em folhagens; ao sofrer dano, não-aliumitas a 1,5 m fazem TR CON CD 14 ou Cegos 1 turno (imune 1 min após passar)."
        }
      ],
      "actions": [
        {
          "name": "Cajado de Caminhada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 0,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 1 (1d6-2) Concussão ou +6 acerto e 8 (1d8 + 4) Concussão com Bordão Mágico."
        },
        {
          "name": "Dentes do Destino (Recarga 4–6)",
          "desc": "Arremessa dentes de alho em até 3 alvos a 9 m (1d4; aliados +1, inimigos -1): 0 derruba item e cai; 1 sofre 10 (3d6) Veneno e TR CON CD 14 ou Envenenado; 2 Desv. próx. ataque; 3 Vant. próx. ataque; 4 cura 5 (2d4) PV; 5 próx. acerto é crítico."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sabedoria, CD 14, sem componentes materiais. À vontade: Orientação, Bordão Mágico. 3/dia cada: Augúrio, Compreender Idiomas. 1/dia cada: Adivinhação, Emaranhar."
        }
      ],
      "lore": "Ancião adivinho dos aliumitas que arranca dentes de alho da própria cabeça para prever o futuro e alterar a sorte."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_grimmlet",
      "source": "ToB2",
      "priority": 5,
      "name": "Grimmlet",
      "en": "Grimmlet",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 12,
        "CON": 13,
        "INT": 3,
        "SAB": 10,
        "CAR": 14
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Deserto",
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Reproduzir / Autodestruição",
          "desc": "Dano de magia (sem matar) cria novos grimmlets = círculo da magia (1 para truque) a 3 m (16+ a 9 m formam Enxame como Reação); ao morrer explode em 1,5 m (TR DES CD 12 ou 1d6 Cort. + 1d6 Psíq.)."
        }
      ],
      "actions": [
        {
          "name": "Fio de Cristal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Psíquico",
          "desc": "Acerto: 3 (1d4 + 1) Cortante mais 2 (1d4) Psíquico."
        },
        {
          "name": "Conjuração Inata (Psiônica)",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes. À vontade: Rajada Mística, Ilusão Menor. 3/dia: Leque Cromático."
        }
      ],
      "lore": "Estilhaço flutuante de cristal fumê do Vazio que se clona ao sofrer dano de magias até 16 espécimes se fundirem em um Enxame de Grimmlets."
    },
    {
      "id": "tob2_heggarna",
      "source": "ToB2",
      "priority": 5,
      "name": "Heggarna",
      "en": "Heggarna",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 16,
      "hp": 40,
      "hpFormula": "9d4 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 13,
        "CAR": 16
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dialeto Obscuro, Telepatia 9 m",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Psíquico",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 3 (1d6) Psíquico."
        },
        {
          "name": "Fenda Onírica (Recarga 5–6)",
          "save": "SAB CD 13",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Cone de 4,5 m: TR SAB CD 13 ou 7 (2d6) Psíquico e Incapacitado até fim do próx. turno (metade sem incapacitar)."
        },
        {
          "name": "Aparência Ilusória",
          "desc": "Disfarça-se como gato Miúdo (Investigação CD 15 revela; Vantagem em Furtividade na penumbra)."
        }
      ],
      "bonusActions": [
        {
          "name": "Devorar Sonhos",
          "save": "SAB CD 13",
          "desc": "Gruda em criatura adormecida reduzindo CAR em 1d4 (+1/hora até -8; 0 CAR mata) e impedindo benefícios do descanso salvo TR SAB CD 13 (passar por 5+ acorda)."
        }
      ],
      "lore": "Aberração sanguessuga com cabeça de tigre que se disfarça de gato de rua de dia para drenar Carisma e semear pesadelos em adormecidos à noite."
    },
    {
      "id": "tob2_irid",
      "source": "ToB2",
      "priority": 5,
      "name": "Íride",
      "en": "Irid",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 20,
      "hpFormula": "8d4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 17,
        "CON": 10,
        "INT": 12,
        "SAB": 10,
        "CAR": 16
      },
      "saves": {
        "SAB": 2,
        "CAR": 5
      },
      "skills": {
        "Enganação": 7,
        "Percepção": 2,
        "Persuasão": 7,
        "Furtividade": 5
      },
      "resistances": [
        "Radiante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Celestial, Comum, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Memória Fotográfica",
          "desc": "Recorda perfeitamente tudo que viu ou ouviu no último mês."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Fofoca e depois Rajada Iridescente."
        },
        {
          "name": "Rajada Iridescente",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d6",
          "dmgType": "Radiante",
          "desc": "Acerto: 7 (2d6) Radiante."
        },
        {
          "name": "Fofoca",
          "save": "CAR CD 13",
          "desc": "Alvo a 9 m: inimigo faz TR CAR CD 13 ou Desvantagem no próx. ataque; aliado ganha Vantagem no próx. ataque."
        },
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar, usar Fofoca ou perder concentração."
        }
      ],
      "bonusActions": [
        {
          "name": "Iridescência",
          "desc": "Ativa ou suprime luz plena de 3 m (+3 m meia-luz) da cor desejada."
        }
      ],
      "lore": "Pequeno mensageiro celestial do arco-íris vaidoso, fofoqueiro e dotado de memória fotográfica."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_putrescent_slime",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo Putrescente",
      "en": "Putrescent Slime",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 8,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "swim": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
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
        "Caído"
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
          "name": "Amorfo / Fedor",
          "desc": "Passa por 2,5 cm; iniciar turno a 1,5 m exige TR CON CD 13 ou Envenenado até próx. turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d6+1",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 8 (2d6 + 1) Concussão mais 3 (1d6) Veneno."
        }
      ],
      "lore": "Limo fétido frequentemente confundido com algas em poças subterrâneas que ataca viajantes sedentos."
    },
    {
      "id": "tob2_trollkin_raider",
      "source": "ToB2",
      "priority": 5,
      "name": "Saqueador Trollkin",
      "en": "Trollkin Raider",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 12,
        "CON": 14,
        "INT": 9,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Lidar com Animais": 3,
        "Intuição": 3,
        "Natureza": 1,
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Floresta",
        "Ártico",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração / Couro Grosso",
          "desc": "Regenera 1 PV/turno (Ácido ou Fogo interrompe); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças, ou uma Mordida e duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "desc": "Acerto: 3 (1d4 + 1) Cortante."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Perfurante."
        }
      ],
      "lore": "Guerreiro trollkin especialista em incursões noturnas coordenadas contra aldeias, caravanas e rotas fluviais."
    },
    {
      "id": "tob2_sema",
      "source": "ToB2",
      "priority": 5,
      "name": "Sema",
      "en": "Sema",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 31,
      "hpFormula": "7d6 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 13,
        "INT": 6,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Dialeto do Vazio, mas não fala",
      "habitats": [
        "Planar (Plano Astral)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante."
        },
        {
          "name": "Rajada de Energia Caótica",
          "atkType": "Mágico à Distância",
          "atkBonus": 3,
          "range": "18 m",
          "dmg": "2d4",
          "dmgType": "Energia",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (2d4) Energia; TR CON CD 13 ou Atordoado até fim do próx. turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (2/Dia)",
          "desc": "Em sombra/meia-luz/escuridão, teleporta até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Rajada Reflexa",
          "desc": "Ao ser atingido por ataque à distância de atacante visível a 18 m, dispara Rajada de Energia Caótica nele."
        }
      ],
      "lore": "Mascote sádico do Platô de Leng que acompanha lívidos e kavephs saltando pelas sombras e revidando ataques à distância."
    },
    {
      "id": "tob2_stone_creeper",
      "source": "ToB2",
      "priority": 5,
      "name": "Trepadeira de Pedra",
      "en": "Stone Creeper",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 16,
        "INT": 4,
        "SAB": 6,
        "CAR": 4
      },
      "resistances": [
        "Concussão"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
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
          "name": "Aparência Falsa / Massa de Vinhas",
          "desc": "Imóvel parece vinha comum; passa por frestas de 30 cm."
        }
      ],
      "actions": [
        {
          "name": "Vinha Espinhosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Ácido",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 5 (2d4) Ácido."
        },
        {
          "name": "Espinho Ácido",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Ácido",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante mais 2 (1d4) Ácido."
        },
        {
          "name": "Enfraquecer Pedra",
          "save": "DES CD 12",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Em parede/teto de pedra trabalhada: 3 m da parede ou cubo 3 m sob teto faz TR DES CD 12 ou 7 (2d6) Concussão (sob teto também cai Caído e soterrado/Contido; ação FOR CD 10 liberta)."
        }
      ],
      "lore": "Vinha carnívora de ruínas e masmorras que dissolve argamassa com ácido para derrubar blocos de pedra sobre intrusos."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_mountain_strider",
      "source": "ToB2",
      "priority": 5,
      "name": "Andarilho das Montanhas",
      "en": "Mountain Strider",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 12,
      "hp": 34,
      "hpFormula": "4d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Sobrevivência": 4
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Investida / Pés Firmes",
          "desc": "Investida 4,5 m+ amplia Cabeçada; Vantagem contra efeitos que o derrubem Caído."
        }
      ],
      "actions": [
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão (após Investida 4,5 m+: +5 [2d4] e TR FOR CD 13 ou empurrado 3 m e Caído)."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Balido Trovejante (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Trovão",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 7 (2d6) Trovão (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Vingança pelos Caídos",
          "desc": "Quando aliado visível a 9 m cai a 0 PV, move metade do desl. e faz uma Cabeçada."
        }
      ],
      "lore": "Caprino bípede branco e comunitário das altas montanhas que se comunica por balidos melódicos e vinga aliados caídos."
    },
    {
      "id": "tob2_pestilence_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame da Pestilência",
      "en": "Pestilence Swarm",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 13,
        "INT": 1,
        "SAB": 12,
        "CAR": 7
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Dormente na Escuridão / Enxame",
          "desc": "Passivo no escuro total; desperta ao ver luz (dorme após 1 min no escuro sem sofrer dano); ocupa espaços e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordidas Doentias",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Alvo no enxame: 10 (4d4) Perfurante (ou 5 [2d4] com ≤metade dos PV); TR CON CD 11 ou contrai Peste dos Esgotos (1d4 dias, +1 exaustão e recuperação reduzida; descanso longo TR CON CD 11 aumenta/reduz exaustão)."
        }
      ],
      "lore": "Nuvem de moscas inchadas que dorme imóvel na escuridão completa e desperta em frenesi devorador ao mínimo lampejo de luz."
    },
    {
      "id": "tob2_minor_malleable",
      "source": "ToB2",
      "priority": 5,
      "name": "Maleável Menor",
      "en": "Minor Malleable",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 11,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 14,
        "INT": 15,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "INT": 4,
        "SAB": 4,
        "CAR": 2
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Caído"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 12",
      "languages": "Todos, Telepatia 18 m",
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
          "desc": "Passa por 2,5 cm; efeitos de metamorfose duram só 1 turno; dano Psíquico o cura igualmente."
        }
      ],
      "actions": [
        {
          "name": "Gavinha de Carne",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão; Médio ou menor fica Agarrado (CD 12)."
        },
        {
          "name": "Dreno Psíquico",
          "save": "INT CD 12",
          "dmg": "1d8",
          "dmgType": "Psíquico",
          "desc": "Alvo agarrado: TR INT CD 12 ou 4 (1d8) Psíquico (metade em sucesso) reduzindo PV máx. igualmente até descanso longo (0 PV máx. mata e vira novo Maleável Menor)."
        },
        {
          "name": "Unir Maleáveis",
          "desc": "4/8/16 Menores a 3 m fundem-se em 1 Moderado/Maior/Maciço somando seus PV."
        }
      ],
      "lore": "Pilha de carne avessa com memória perfeita que absorve dano psíquico como cura e se funde com semelhantes."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_balloon_spider",
      "source": "ToB2",
      "priority": 5,
      "name": "Aranha-Balão",
      "en": "Balloon Spider",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 10,
        "INT": 2,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Descarga Errática",
          "desc": "Iniciar turno a 3 m exige TR CON CD 12 (falha: 2 [1d4] Elétrico e só move OU age; sucesso: ganha Celeridade até fim do turno e imunidade 24h)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Elétrico",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante + 5 (2d4) Elétrico; TR CON CD 12 ou só move OU age no turno."
        },
        {
          "name": "Teia Carregada (Recarga 4–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "12/24 m",
          "desc": "Acerto: Agarrado (CD 13), flutua e sofre 1 Elétrico/turno (Acrobacia CD 12 permite voar 3 m)."
        },
        {
          "name": "Puxar",
          "desc": "Puxa todos os agarrados 3 m; se chegarem a 1,5 m, faz uma Mordida como Ação Bônus."
        }
      ],
      "lore": "Aranha que flutua em campos eletromagnéticos com teias azuis eletrificadas cobiçadas por inventores de máquinas voadoras."
    },
    {
      "id": "tob2_sporous_crab",
      "source": "ToB2",
      "priority": 5,
      "name": "Caranguejo Esporoso",
      "en": "Sporous Crab",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 15,
        "INT": 3,
        "SAB": 13,
        "CAR": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Imundo",
          "desc": "Tocar/acertar a 1,5 m exige TR CON CD 12 ou Envenenado 1 turno (falha por 5+: Peste dos Esgotos; imune 24h após passar)."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        },
        {
          "name": "Esporo (Recarga 6)",
          "save": "CON CD 12",
          "dmg": "2d6",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR CON CD 12 ou 7 (2d6) Veneno e infectado por esporos (descanso longo TR CON CD 12 cura; 7 falhas seguidas eclodem filhotes causando 9 [2d8] Cortante; metade sem infectar)."
        }
      ],
      "lore": "Caranguejo imundo de esgotos e águas salobras frequentemente mantido por errantes braquiúros."
    },
    {
      "id": "tob2_swarm_of_bees",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Abelhas",
      "en": "Swarm of Bees",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 10,
        "INT": 2,
        "SAB": 12,
        "CAR": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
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
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "save": "CON CD 10",
          "desc": "Alvo no enxame: 10 (4d4) Perfurante (ou 5 [2d4] com ≤metade dos PV) + TR CON CD 10 ou 1 Veneno."
        }
      ],
      "lore": "Nuvem enfurecida de abelhas capaz de subjugar viajantes desprevenidos."
    },
    {
      "id": "tob2_wood_ward",
      "source": "ToB2",
      "priority": 5,
      "name": "Guardião de Madeira",
      "en": "Wood Ward",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 19,
      "hpFormula": "2d10 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 18,
        "INT": 3,
        "SAB": 12,
        "CAR": 1
      },
      "vulnerabilities": [
        "Fogo"
      ],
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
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
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d4 + 1) Concussão."
        },
        {
          "name": "Olhar de Horror (1/Dia)",
          "save": "CAR CD 10",
          "desc": "Cone de 9 m: TR CAR CD 10 ou Amedrontado 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Espantalho de madeira e palha erguido em vilas florestais como protetor contra espíritos, mas secretamente concebido por druidas malignos."
    },
    {
      "id": "tob2_spurred_water_skate",
      "source": "ToB2",
      "priority": 5,
      "name": "Patinador d'Água Esporado",
      "en": "Spurred Water Skate",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d10 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 15,
        "INT": 3,
        "SAB": 10,
        "CAR": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Caminhante das Águas",
          "desc": "Move-se sobre superfícies líquidas a 9 m como se fossem chão sólido."
        }
      ],
      "actions": [
        {
          "name": "Patas Perfurantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante; Médio/menor fica Agarrado (CD 12) e Contido (máx. 2; pode mantê-los submersos para afogar)."
        }
      ],
      "lore": "Inseto aquático veloz domado como montaria pantaneira por cueyatls e povo-lagarto."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_alabroza",
      "source": "ToB3",
      "priority": 6,
      "name": "Alabroza",
      "en": "Alabroza",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 13,
        "INT": 4,
        "SAB": 15,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planície",
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sede de Sangue",
          "desc": "Precisa de 500 ml de sangue ou leite fresco a cada 24 h ou ganha +1 exaustão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras, ou uma Garra e uma Presas Drenantes."
        },
        {
          "name": "Presas Drenantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante e gruda drenando 6 (1d8 + 2) PV/turno até 0 PV ou ação para soltar."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        }
      ],
      "lore": "Ave noturna de asas de morcego criada por Alquam que drena leite de rebanhos e sangue de adormecidos (beber 13 humanoides secos a transforma em Corruptora de Sangue)."
    },
    {
      "id": "tob3_word_archon",
      "source": "ToB3",
      "priority": 6,
      "name": "Arconte da Palavra",
      "en": "Word Archon",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 27
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 13,
        "INT": 13,
        "SAB": 17,
        "CAR": 16
      },
      "saves": {
        "SAB": 5,
        "CAR": 5
      },
      "skills": {
        "Persuasão": 5
      },
      "resistances": [
        "Radiante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Radiante",
          "desc": "Acerto: 7 (2d4 + 2) Radiante."
        },
        {
          "name": "Palavras Contundentes",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "27 m",
          "dmg": "2d6+3",
          "dmgType": "Radiante",
          "desc": "Acerto: 10 (2d6 + 3) Radiante."
        },
        {
          "name": "Partilhar Punição (3/Dia)",
          "desc": "Arma de aliado a 9 m ganha +9 (2d8) Radiante (ou 13 [3d8] em Corruptor/Morto-Vivo) 1x/turno por 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, só verbal. À vontade: Luzes Dançantes, Mensagem, Ataque Certeiro. 1/dia cada: Fogo das Fadas, Heroísmo."
        }
      ],
      "lore": "Elmo alado brilhante e amante de trocadilhos que vigia o avanço do caos no Plano Material e convoca legiões de arcontes se necessário."
    },
    {
      "id": "tob3_clacker_beetle_soldier",
      "source": "ToB3",
      "priority": 6,
      "name": "Besouro-Matraca Soldado",
      "en": "Clacker Beetle Soldier",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 13,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "resistances": [
        "Cortante não mágico"
      ],
      "immunities": [
        "Trovão"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Compacto",
          "desc": "Dois soldados podem ocupar o mesmo espaço."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Estalo",
          "save": "CON CD 13",
          "dmg": "2d4",
          "dmgType": "Trovão",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou 5 (2d4) Trovão (metade em sucesso; cones sobrepostos no mesmo turno somam o dano num único TR com Desvantagem)."
        }
      ],
      "lore": "Besouro subterrâneo dourado que estala mandíbulas desiguais como marretas sônicas e pilha tesouros brilhantes de tumbas."
    },
    {
      "id": "tob3_brownie",
      "source": "ToB3",
      "priority": 6,
      "name": "Brownie",
      "en": "Brownie",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1",
      "ac": 15,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 5,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 20,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "CAR": 3
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Falar com Feras",
          "desc": "Comunica-se livremente com bestas."
        }
      ],
      "actions": [
        {
          "name": "Lança de Galho",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d4 + 5) Perfurante."
        },
        {
          "name": "Magia Doméstica / Invisibilidade",
          "desc": "Conjura Consertar e Prestidigitação Arcana à vontade; ou fica Invisível (concentração) até atacar ou usar magia."
        }
      ],
      "lore": "Feérico minúsculo de elmo de bolota que adota lares em troca de leite e mel (abandonando quem se gaba dele) e não teme ferro."
    },
    {
      "id": "tob3_capybear",
      "source": "ToB3",
      "priority": 6,
      "name": "Capivurso",
      "en": "Capybear",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 9,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 13",
      "languages": "Capivurso",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Prender Respiração / Camuflagem / Bote",
          "desc": "Prende fôlego 30 min; Vantagem em Furtividade na lama; Bote 6 m+ amplia Pancada."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d4 + 2) Concussão (após mover 6 m+: TR FOR CD 13 ou Caído, Mordida bônus)."
        }
      ],
      "reactions": [
        {
          "name": "Proteger a Comunidade",
          "desc": "Assume um ataque direcionado a outro capivurso a 1,5 m."
        }
      ],
      "lore": "Roedor inteligente e comunitário do tamanho de um pônei que vive em grupos igualitários nos brejos e limpa ervas daninhas para vizinhos amigáveis."
    },
    {
      "id": "tob3_caretaker_weevil",
      "source": "ToB3",
      "priority": 6,
      "name": "Gorgulho Zelador",
      "en": "Caretaker Weevil",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 51,
      "hpFormula": "6d8 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 12,
        "DES": 10,
        "CON": 18,
        "INT": 3,
        "SAB": 14,
        "CAR": 4
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Presença Calmante / Preservação Diligente",
          "desc": "Entrar/iniciar turno a 1,5 m exige TR CAR CD 13 ou ficar indiferente enquanto a 18 m; em 18 m, criaturas a 0 PV estabilizam automaticamente e cadáveres não apodrecem nem viram Mortos-Vivos."
        }
      ],
      "actions": [
        {
          "name": "Mandíbulas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d8 + 1) Cortante."
        },
        {
          "name": "Glóbulo de Cola",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "9/18 m",
          "dmg": "2d6",
          "dmgType": "Ácido",
          "save": "DES CD 13",
          "desc": "Acerto: 7 (2d6) Ácido; TR DES CD 13 ou Contido 1 min (sucesso reduz desl. à metade 1 min)."
        },
        {
          "name": "Cuspe Regenerativo (3/Dia)",
          "desc": "Alvo a 3 m cura 2 (1d4) PV imediatamente + 1 PV/turno por 1 min."
        }
      ],
      "lore": "Inseto herbívoro de pescoço articulado estimado por druidas e fazendeiros por acalmar hostilidades, estabilizar moribundos e recuperar ecossistemas."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_cloudhoof_assassin",
      "source": "ToB3",
      "priority": 6,
      "name": "Carneiro-Nuvem Assassino",
      "en": "Cloudhoof Assassin",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 17,
        "CON": 14,
        "INT": 2,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Empurradora / Cascos Firmes",
          "desc": "Investida 6 m+ empurra 3–4,5 m; Vantagem contra ficar Caído e em Atletismo/Acrobacia em rochas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Cabeçada e um Coice Empurrador."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão (após Investida 6 m+: TR FOR CD 13 ou empurrado 3 m, ou 4,5 m se falhar por 5+)."
        },
        {
          "name": "Coice Empurrador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Concussão; TR FOR CD 13 ou empurrado 1,5 m (3 m em crítico)."
        }
      ],
      "lore": "Carneiro carniceiro das montanhas que segue viajantes solitários fingindo mansidão para arremessá-los de penhascos."
    },
    {
      "id": "tob3_doppelixir",
      "source": "ToB3",
      "priority": 6,
      "name": "Doppelixir",
      "en": "Doppelixir",
      "size": "Miúdo",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d4 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "resistances": [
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Aparência Falsa",
          "desc": "Passa por 2,5 cm; imóvel é indistinguível da poção imitada."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão e gruda drenando 10 (2d6 + 3) PV/turno até 20 PV ou ação FOR CD 13 soltar."
        },
        {
          "name": "Impulso Telepático",
          "save": "SAB CD 11",
          "desc": "Alvo a 18 m: TR SAB CD 11 ou Enfeitiçado 1 min tentando bebê-lo (se tentar beber, faz Pancada com Vantagem como Reação; imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Líquido Imitativo",
          "desc": "Imita qualquer poção, óleo ou alquímico Comum ou Incomum."
        }
      ],
      "lore": "Limo alquímico fugido que imita qualquer poção comum/incomum dentro de frascos para induzir vítimas a bebê-lo (se morto sem Ácido/Fogo/Veneno, seus restos funcionam como a poção imitada)."
    },
    {
      "id": "tob3_catterball",
      "source": "ToB3",
      "priority": 6,
      "name": "Gato-Bola",
      "en": "Catterball",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 14,
        "INT": 5,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Atletismo": 1,
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Ácido"
      ],
      "immunities": [
        "Concussão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 11",
      "languages": "Silvestre",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Carne Emborrachada / Salto Parado (Bola)",
          "desc": "Imune a alteração de forma, Vantagem para escapar de agarrão e passa por 2,5 cm; em bola salta 18 m distância / 9 m altura."
        }
      ],
      "actions": [
        {
          "name": "Pancada (Estendido ou Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão (alcance até 4,5 m estendido)."
        },
        {
          "name": "Estalo de Retorno (Estendido)",
          "save": "DES CD 12",
          "dmg": "1d8",
          "dmgType": "Trovão",
          "desc": "Raio 1,5 m: TR DES CD 12 ou 4 (1d8) Trovão (ou 9 [2d8] se estendido a 4,5 m) e Surdo 1 min (metade sem ensurdecer)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Estende corpo (+1,5 m alcance e -1 CA até 4,5 m), enrola-se em bola ou volta ao normal."
        }
      ],
      "lore": "Gato elástico sem pelos criado por nobres feéricos que adora comida estragada, caça ratos obsessivamente e pode servir como familiar (+1,5 m de alcance ao mestre a 3 m)."
    },
    {
      "id": "tob3_inciter",
      "source": "ToB3",
      "priority": 6,
      "name": "Incitador",
      "en": "Inciter",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 11,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 3,
        "Persuasão": 7,
        "Furtividade": 4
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Abissal, Comum",
      "habitats": [
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Aura de Desconfiança",
          "desc": "Passa por 2,5 cm; não-corruptores em 9 m têm Desv. em Intuição e fazem TR CAR CD 13 ao entrar/iniciar turno ou não podem usar/receber Ajudar nem magias benéficas de aliados."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Inspirar Violência (Recarga 5–6)",
          "save": "CAR CD 13",
          "desc": "Sussurra a alvo a 1,5 m (imunes a Enfeitiçado ignoram): TR CAR CD 13 ou usa próx. ação atacando criatura escolhida pelo incitador."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade (Concentração)",
          "desc": "Fica Invisível até atacar ou perder concentração."
        }
      ],
      "lore": "Demônio de fumaça e chama fria que sabota negociações diplomáticas bloqueando ajuda e magias benéficas entre aliados."
    },
    {
      "id": "tob3_conniption_bug",
      "source": "ToB3",
      "priority": 6,
      "name": "Inseto Chilique",
      "en": "Conniption Bug",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d6 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 14,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Armadilha Mortal / Anfíbio Limitado / Salto / Ferida Cruel",
          "desc": "Crítico em 19–20; precisa submergir a cada 4 h; salta 6 m distância / 3 m altura."
        }
      ],
      "actions": [
        {
          "name": "Mandíbulas Farpadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante e Agarrado (CD 13) sofrendo 4 (1d8) Perfurante/turno (trava mesmo morto; Atletismo/Medicina CD 11 remove)."
        },
        {
          "name": "Garras Farpadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante."
        }
      ],
      "lore": "Inseto saltador feroz de mandíbulas travadas mesmo após a morte (variante Inseto Flagelo ND 2 em zonas mágicas ganha res. elementais e +2d6 dano elemental nas mandíbulas)."
    },
    {
      "id": "tob3_clockwork_pugilist",
      "source": "ToB3",
      "priority": 6,
      "name": "Pugilista Mecânico",
      "en": "Clockwork Pugilist",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 15,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 14,
        "INT": 6,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 5,
        "CON": 4
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3,
        "Atuação": 4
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punho."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Investida de Latão (Recarga 6)",
          "desc": "Move 3 m sem oportunidades e faz um Punho com +10 (3d6) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Abaixe-se, Senhor! / Aparar",
          "desc": "Intercepta ataque à distância/magia contra aliado a 1,5 m; ou soma +2 CA contra ataque corpo a corpo visível."
        }
      ],
      "lore": "Guarda-costas e boxeador de latão filigranado ostentado por aristocratas em torneios clandestinos de pugilismo mecânico."
    },
    {
      "id": "tob3_death_worm",
      "source": "ToB3",
      "priority": 6,
      "name": "Verme da Morte",
      "en": "Death Worm",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 9,
        "DES": 15,
        "CON": 14,
        "INT": 1,
        "SAB": 11,
        "CAR": 3
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Detectar Vida / Descarga / Arco Elétrico / Regeneração",
          "desc": "Sente seres vivos a 1,5 km; terminar turno a 1,5 m causa 2 (1d4) Elétrico; iniciar turno a 4,5 m de ≥2 vermes exige TR DES CD 14 (Desv. se ≥3) ou 5 (2d4) Elétrico; regenera 3 PV/turno."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Elétrico + 1d8 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante + 2 (1d4) Elétrico + 4 (1d8) Veneno; TR CON CD 12 ou Veneno dos Sonhos (Desv. TR SAB, -2 [1d4] PV máx./24 h até passar TR)."
        },
        {
          "name": "Cuspir Veneno",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "4,5/9 m",
          "dmg": "2d8",
          "dmgType": "Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 9 (2d8) Veneno; TR CON CD 12 ou Veneno dos Sonhos."
        }
      ],
      "lore": "Verme vermelho elétrico de desertos elevados cujo veneno induz sonhos letais e forma arcos voltaicos quando em bando."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_kobold_ettin",
      "source": "ToB3",
      "priority": 6,
      "name": "Ettin Kobold",
      "en": "Kobold Ettin",
      "size": "Médio",
      "type": "Gigante",
      "tag": "Kobold",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 34,
      "hpFormula": "4d8 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 18,
        "INT": 6,
        "SAB": 8,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Colina"
      ],
      "treasure": "Individual",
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
          "name": "Cabeças Briguentas / Força de Gigante",
          "desc": "Desv. em Furtividade sonora, Vantagem em Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente; carga de Grande."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Clavas Grandes ou duas Lanças."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Arrotos Ecoantes (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d4",
          "dmgType": "Trovão",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 10 (4d4) Trovão e Incapacitado 1 turno (metade sem incapacitar)."
        }
      ],
      "lore": "Kobold gigante bicéfalo barulhento e brigão que defende tocas kobolds sem a covardia típica da espécie."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_moppet",
      "source": "ToB3",
      "priority": 6,
      "name": "Boneco Moppet",
      "en": "Moppet",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 10,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 10,
        "CON": 10,
        "INT": 3,
        "SAB": 10,
        "CAR": 15
      },
      "resistances": [
        "Concussão",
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
        "Incapacitado",
        "Atordoado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende 1 idioma do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Reserva Psíquica",
          "desc": "Imóvel parece boneco comum; armazena até 4 Pontos Psíquicos que o dono a 1,5 m gasta com Ação Bônus para conjurar sem gastar espaço."
        }
      ],
      "actions": [
        {
          "name": "Explosão Psíquica",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d6+2",
          "dmgType": "Psíquico",
          "desc": "Acerto: 9 (2d6 + 2) Psíquico (crítico gera 1 Ponto Psíquico)."
        },
        {
          "name": "Pesadelo Desperto",
          "save": "INT CD 13",
          "desc": "Criaturas (INT ≥3) em 18 m: TR INT CD 13 ou entram em fuga mental Inconsciente enfrentando um Pesadelo (Urso Pardo com dano Psíquico; quem cai a 0 PV gera 1 Ponto Psíquico; dano externo dá TR com Vant.; imune 24h após sair)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passos Ágeis",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "Boneco de madeira aparentemente inofensivo (sem efeito sobre crianças) que prende adultos em pesadelos compartilhados para abastecer magias do dono."
    },
    {
      "id": "tob3_herd_skulker",
      "source": "ToB3",
      "priority": 6,
      "name": "Espreitador de Rebanho",
      "en": "Herd Skulker",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 15,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 17,
        "CON": 15,
        "INT": 5,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 3,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Um do Rebanho / Oculto no Rebanho",
          "desc": "Animais domésticos tratam-no como parte do rebanho até vê-lo atacar; Vantagem em Furtividade/Enganação na forma de gado."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "FOR CD 13",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante; TR FOR CD 13 ou Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma / Fuga Ágil",
          "desc": "Transforma-se em animal doméstico Grande/menor visível ou forma canina; ou realiza Desengajar/Esconder-se."
        }
      ],
      "lore": "Lobo metamorfo covarde e cruel que assume forma de gado e encanta rebanhos para que o aceitem enquanto devora retardatários."
    },
    {
      "id": "tob3_khamaseen",
      "source": "ToB3",
      "priority": 6,
      "name": "Khamaseen",
      "en": "Khamaseen",
      "size": "Miúdo",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d4 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 15,
        "INT": 6,
        "SAB": 10,
        "CAR": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Auran, Terran",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Poeira Cortante",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 12 ou Desv. em ataques 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Elétrico",
          "desc": "Acerto: 5 (1d6 + 2) Concussão mais 5 (2d4) Elétrico."
        },
        {
          "name": "Nuvem Sufocante (Recarga 6)",
          "save": "CON CD 12",
          "desc": "Raio 3 m: TR CON CD 12 ou Incapacitado sem respirar por 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Choque",
          "save": "DES CD 12",
          "dmg": "2d4",
          "dmgType": "Elétrico",
          "desc": "Criatura com metal entra a 1,5 m: TR DES CD 12 ou 5 (2d4) Elétrico."
        }
      ],
      "lore": "Redemoinho de areia e faíscas nascido em tempestades desérticas com desejo destrutivo atraído por ferro e armaduras."
    },
    {
      "id": "tob3_young_myrmex",
      "source": "ToB3",
      "priority": 6,
      "name": "Myrmex Jovem",
      "en": "Young Myrmex",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 54,
      "hpFormula": "12d6 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "climb": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 13,
        "INT": 8,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2
      },
      "resistances": [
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Entende Terran (não fala), Telepatia limitada 36 m",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Passo na Pedra",
          "desc": "Ignora terreno difícil de terra ou rocha."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d4 + 3 no bloco) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Deslocar Terra",
          "atkType": "Mágico à Distância",
          "atkBonus": 2,
          "range": "18 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Alvo no solo: empurrado 3 m e -1,5 m desl. 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Manipulação da Terra",
          "desc": "Molda cubo 1,5 m de terra a 9 m ou alterna terreno difícil em 3 m."
        }
      ],
      "lore": "Filhote myrmex esculpido de barro e minerais raros incentivado a viajar com exploradores para trazer histórias à colônia."
    },
    {
      "id": "tob3_ice_urchin",
      "source": "ToB3",
      "priority": 6,
      "name": "Ouriço de Gelo",
      "en": "Ice Urchin",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 14,
        "INT": 5,
        "SAB": 11,
        "CAR": 5
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Entende Aquan, mas não fala",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Medo de Fogo / Derretimento / Deslizar no Gelo / Defesa Espinhosa",
          "desc": "Fogo exige TR SAB CD 13 ou Amedrontado 1 turno e dá -2 CA/Desv. ataques; desl. 18 m na neve/gelo; tocar/acertar a 1,5 m causa 3 (1d6) Perf. + 2 (1d4) Frio."
        }
      ],
      "actions": [
        {
          "name": "Espinho de Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante mais 2 (1d4) Frio."
        },
        {
          "name": "Espinho Venenoso (12/Descanso)",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "6/18 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio + 2d6 Veneno",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante + 2 (1d4) Frio + 7 (2d6) Veneno."
        }
      ],
      "lore": "Porco-espinho polar gigante que desliza a 18 m no gelo, teme fogo e serve de petisco elemental para dragões (+1 dado de Frio no sopro por 1 h)."
    },
    {
      "id": "tob3_iceworm",
      "source": "ToB3",
      "priority": 6,
      "name": "Verme de Gelo",
      "en": "Iceworm",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 38,
      "hpFormula": "7d6 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "burrow": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 15,
        "INT": 3,
        "SAB": 8,
        "CAR": 4
      },
      "skills": {
        "Percepção": 1
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso), Sentido Sísmico 9 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Fisiologia Fria / Sensibilidade ao Calor / Escorregadio",
          "desc": "Exaustão >4 °C; Desv. ataques a 1,5 m de fogo, mas localiza sangue quente em 27 m (1,5 km direção); Vant. escapar de agarrão."
        }
      ],
      "actions": [
        {
          "name": "Mordida Gélida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Cuspe Gélido",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "2d6+3",
          "dmgType": "Frio",
          "desc": "Acerto: 10 (2d6 + 3) Frio e muco congelante (-3 m desl. e Desv. no 1º ataque/turno até ação para limpar)."
        }
      ],
      "lore": "Verme glacial cego atraído pelo calor de sangue quente que rodeia acampamentos esperando a fogueira se apagar."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_offal_walker",
      "source": "ToB3",
      "priority": 6,
      "name": "Andarilho de Vísceras",
      "en": "Offal Walker",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 16,
        "INT": 5,
        "SAB": 6,
        "CAR": 7
      },
      "saves": {
        "SAB": 0
      },
      "skills": {
        "Percepção": 0
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Laço para cada laço intestinal disponível (até 3) e depois usa Puxar."
        },
        {
          "name": "Laço",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "9 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d4 + 1) Concussão, Agarrado (CD 13) e Contido (3 laços, cada um CA 13, 5 PV)."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d6+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d6 + 1) Concussão."
        },
        {
          "name": "Puxar",
          "desc": "Puxa 1 criatura agarrada até 7,5 m na sua direção."
        }
      ],
      "lore": "Morto-vivo improvisado com sobras de ossos e centenas de metros de intestinos usado por necromantes para laçar e imobilizar inimigos."
    },
    {
      "id": "tob3_scorchrunner_jackal",
      "source": "ToB3",
      "priority": 6,
      "name": "Chacal Corre-Brasas",
      "en": "Scorchrunner Jackal",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 12,
        "INT": 4,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5,
        "Sobrevivência": 4
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Caçador Diurno",
          "desc": "Sob luz solar soma +1d4 a todas as jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas ou dois Raios de Chama."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Raio de Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "1d8+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 6 (1d8 + 2) Fogo e ganha meia cobertura contra ataques a >9 m por 1 turno."
        }
      ],
      "bonusActions": [
        {
          "name": "Escaramuça Diurna",
          "desc": "Sob luz solar realiza Correr ou Esquivar."
        }
      ],
      "lore": "Chacal solar dos ermos de bulbos brilhantes no dorso que dispara raios flamejantes sob a luz do dia."
    },
    {
      "id": "tob3_manure_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo de Esterco",
      "en": "Manure Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 7,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 5,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "immunities": [
        "Ácido",
        "Frio",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Fedor Lacrimejante / Inflamável",
          "desc": "Passa por 2,5 cm; iniciar turno em 6 m exige TR CON CD 13 ou Desv. ataques 1 turno; Fogo o incendeia 1 turno (+1d6 Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d6 + 2) Concussão + 3 (1d6) Veneno (+3 [1d6] Fogo se inflamado)."
        },
        {
          "name": "Digerir Cadáver",
          "desc": "Dissolve cadáver (<1 semana) no espaço curando 1d6 PV por categoria de tamanho."
        }
      ],
      "reactions": [
        {
          "name": "Dividir",
          "desc": "Ao sofrer Cortante com ≥10 PV e Médio+, divide-se em dois limos menores com metade dos PV."
        }
      ],
      "lore": "Massa lamacenta fétida nascida em fazendas saturadas de magia que se divide ao ser cortada e fertiliza prodigiosamente o solo."
    },
    {
      "id": "tob3_stained_glass_moth",
      "source": "ToB3",
      "priority": 6,
      "name": "Mariposa de Vitral",
      "en": "Stained-Glass Moth",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d6 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 18,
        "INT": 5,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Concussão",
        "Trovão"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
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
          "name": "Aparência Falsa",
          "desc": "Imóvel contra janela/parede parece vitral comum."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Asas Abençoadas e faz dois Cortes de Asa ou duas Asas Radiantes."
        },
        {
          "name": "Corte de Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Asa Radiante",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d8+2",
          "dmgType": "Radiante",
          "desc": "Acerto: 6 (1d8 + 2) Radiante."
        },
        {
          "name": "Asas Abençoadas",
          "desc": "Alvo a 9 m: inimigo dá Vantagem ao próx. ataque contra si; aliado ganha +2 CA até próx. turno."
        }
      ],
      "lore": "Constructo mecânico delicado camuflado nas janelas de catedrais que ilumina cultos de dia e protege o templo à noite."
    },
    {
      "id": "tob3_pescavitus",
      "source": "ToB3",
      "priority": 6,
      "name": "Pescavitus",
      "en": "Pescavitus",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "swim": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 15,
        "INT": 15,
        "SAB": 10,
        "CAR": 16
      },
      "saves": {
        "SAB": 2,
        "CAR": 5
      },
      "resistances": [
        "Radiante"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Celestial, Telepatia 18 m",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Maldição Piscina / Respiração Aquática",
          "desc": "Quem o reduz a 0 PV faz TR CAR CD 13 (comer carne falha automático) ou fica amaldiçoado 5 dias (detectado como Corruptor, cura mágica pela metade, sem descanso longo); respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Radiante",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 5 (2d4) Radiante (mágica)."
        },
        {
          "name": "Bolha de Ar (1/Descanso)",
          "desc": "Cria bolhas em criaturas tocadas (respiram água e natação 6 m; 24 h divididas entre os beneficiados)."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Cura 5 (1d8 + 1) PV e remove doenças, veneno, cegueira e surdez."
        }
      ],
      "lore": "Peixe-anjo celestial de rosto humanoide que socorre náufragos e amaldiçoa quem o matar ou comer sua carne."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_agnibarra",
      "source": "CC",
      "priority": 7,
      "name": "Agnibarra",
      "en": "Agnibarra",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1",
      "ac": 12,
      "hp": 39,
      "hpFormula": "6d6 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 16,
        "INT": 8,
        "SAB": 10,
        "CAR": 12
      },
      "vulnerabilities": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Ignan",
      "habitats": [
        "Montanha",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Corpo em Chamas / Iluminação",
          "desc": "Tocar/acertar a 1,5 m causa 3 (1d6) Fogo e inflama objetos; luz 3 m (+3 m meia-luz)."
        }
      ],
      "actions": [
        {
          "name": "Garra Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 4 (1d4 + 2) Cortante + 3 (1d6) Fogo e incendeia (+5 [1d10] Fogo/turno até ação apagar)."
        },
        {
          "name": "Cuspir Fogo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "4,5/9 m",
          "dmg": "2d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 9 (2d6 + 2) Fogo e incendeia (+5 [1d10] Fogo/turno até ação apagar)."
        }
      ],
      "lore": "Criaturinha vulcânica coberta de alcatrão em chamas que serve templos do fogo por acreditar que tudo fica mais belo pegando fogo."
    },
    {
      "id": "cc_alp",
      "source": "CC",
      "priority": 7,
      "name": "Alp",
      "en": "Alp",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 16,
        "CAR": 8
      },
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre, Umbral",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Metamorfo",
          "desc": "Polimorfa em Besta Pequena/Miúda (o gorro branco não muda)."
        }
      ],
      "actions": [
        {
          "name": "Tapa do Adormecido",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "save": "SAB CD 13",
          "desc": "Acerto: 8 (2d4 + 3) Concussão; se alvo dormia/Inconsciente, TR SAB CD 13 ou Amedrontado e Contido 1 min (TR fim do turno encerra Contido, depois Amedrontado)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, sem materiais. À vontade: Invisibilidade (pessoal). 3/dia cada: Imagem Silenciosa, Sono. 1/dia cada: Rogar Maldição, Sonho."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Esconde-se em meia-luz ou escuridão."
        }
      ],
      "lore": "Feérico peludo de gorro branco mágico que atormenta fazendas à noite e senta sobre adormecidos causando paralisia do sono e pesadelos."
    },
    {
      "id": "cc_eye_of_the_gods",
      "source": "CC",
      "priority": 7,
      "name": "Anjo, Olho dos Deuses",
      "en": "Eye of the Gods",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1",
      "ac": 14,
      "hp": 40,
      "hpFormula": "9d6 + 9",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 12,
        "INT": 13,
        "SAB": 20,
        "CAR": 16
      },
      "skills": {
        "Percepção": 9
      },
      "resistances": [
        "Fogo",
        "Radiante"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 19",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Planar (Planos Superiores)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Nimbo Flamejante / Coroa da Verdade / Conduto Divino",
          "desc": "Tocar/acertar a 1,5 m causa 3 (1d6) Radiante/Necrótico; aliados em 3 m ganham Visão Verdadeira 6 m; divindade vê tudo que ele vê."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Radiante",
          "desc": "Acerto: 7 (1d6 + 4) Radiante (Bom/Neutro) ou Necrótico (Mau)."
        },
        {
          "name": "Inspiração Divina (Recarga 5–6)",
          "desc": "Aliados em 3 m ganham Vantagem contra Amedrontado por 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Alterna entre o Plano Material e o Plano Etéreo."
        }
      ],
      "lore": "Olho flamejante alado enviado por divindades como espião onividente e cronista nos planos mortais."
    },
    {
      "id": "cc_anophiloi",
      "source": "CC",
      "priority": 7,
      "name": "Anofiloi",
      "en": "Anophiloi",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 14,
        "INT": 5,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi de Sangue / Sentido de Sangue",
          "desc": "Vantagem contra feridos; localiza vivos em 9 m pelo cheiro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garras e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante e gruda em Grande/menor drenando 5 (1d6 + 2) PV/turno até 20 PV (ação FOR CD 13 solta)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante."
        }
      ],
      "lore": "Mosquito inteligente do tamanho de um cão que hiberna no frio parecendo um feixe de gravetos e ataca rebanhos nos meses úmidos."
    },
    {
      "id": "cc_bilwis",
      "source": "CC",
      "priority": 7,
      "name": "Bilwis",
      "en": "Bilwis",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 49,
      "hpFormula": "11d8",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 10,
        "INT": 10,
        "SAB": 13,
        "CAR": 16
      },
      "resistances": [
        "Elétrico",
        "Trovão"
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Auran",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar",
          "desc": "Ocupa espaços inimigos e passa por aberturas de 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Redemoinho (Recarga 5–6)",
          "save": "FOR CD 12",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Espaço e raio 1,5 m: TR FOR CD 12 ou 14 (4d6) Concussão e Caído (metade sem cair)."
        }
      ],
      "lore": "Elemental de ar e palha de milho invocado por fazendeiros invejosos para arruinar colheitas alheias (frequentemente confundido com fantasma)."
    },
    {
      "id": "cc_carbuncle",
      "source": "CC",
      "priority": 7,
      "name": "Carbúnculo",
      "en": "Carbuncle",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "1",
      "ac": 12,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Carbúnculo, Comum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Camuflagem na Selva",
          "desc": "Vantagem em Furtividade em terreno de selva."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Feixe de Luz (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Radiante",
          "desc": "Linha 9×1,5 m: TR DES CD 13 ou 10 (3d6) Radiante (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Iluminação da Gema",
          "desc": "Acende/apaga granada (luz 3 m + 3 m meia-luz)."
        }
      ],
      "lore": "Jaguatirica emplumada astuta com uma granada mágica na testa que só retém poder arcano se doada voluntariamente."
    },
    {
      "id": "cc_cueyatl_warrior",
      "source": "CC",
      "priority": 7,
      "name": "Guerreiro Cueyatl",
      "en": "Cueyatl Warrior",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "FOR": 3
      },
      "skills": {
        "Acrobacia": 4,
        "Sobrevivência": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Cueyatl",
      "habitats": [
        "Floresta",
        "Costa",
        "Pântano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem na Selva / Escorregadio / Salto Parado",
          "desc": "Vant. Furtividade na selva e para escapar de agarrões; salta 6 m distância / 3 m altura."
        }
      ],
      "actions": [
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Soldado de elite da selva cueyatl armado com machado envenenado e obediência fanática aos reis-sacerdotes."
    },
    {
      "id": "cc_cueyatl_sea_priest",
      "source": "CC",
      "priority": 7,
      "name": "Sacerdote do Mar Cueyatl",
      "en": "Cueyatl Sea Priest",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "DES": 3
      },
      "skills": {
        "Medicina": 4,
        "Religião": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Aquan, Cueyatl",
      "habitats": [
        "Floresta",
        "Costa",
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem na Selva / Escorregadio / Salto Parado",
          "desc": "Vant. Furtividade na selva e para escapar de agarrões; salta 6 m distância / 3 m altura."
        },
        {
          "name": "Falar com Vida Marinha",
          "desc": "Comunica-se com Bestas e Monstruosidades anfíbias/aquáticas."
        }
      ],
      "actions": [
        {
          "name": "Tridente",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 2,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 3 (1d6) ou 4 (1d8) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Druida 2º, Sabedoria CD 12, +4 ataque. Truques: Orientação, Rajada de Veneno. 1º (3): Amizade Animal, Criar ou Destruir Água, Névoa Obscurecente, Falar com Animais."
        }
      ],
      "lore": "Sacerdote marinho dos cueyatl que comanda feras anfíbias e cobre ataques piratas em névoa densa."
    },
    {
      "id": "cc_dark_servant",
      "source": "CC",
      "priority": 7,
      "name": "Servo Sombrio",
      "en": "Dark Servant",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Povo Sombrio",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 13,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Umbral",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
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
          "name": "Devoção Sombria / Visão Tenebrosa",
          "desc": "Vant. contra Enfeitiçado/Amedrontado; vê em escuridão mágica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Foice Curta."
        },
        {
          "name": "Foice Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d8 + 1) Perfurante."
        }
      ],
      "lore": "O mais numeroso do povo sombrio, totalmente enfaixado contra a luz solar e armado com duas foices ensanguentadas."
    },
    {
      "id": "cc_clockwork_soldier",
      "source": "CC",
      "priority": 7,
      "name": "Soldado Mecânico",
      "en": "Clockwork Soldier",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 13,
        "CON": 16,
        "INT": 5,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Atletismo": 5,
        "Intimidação": -3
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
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
          "name": "Legiões Intimidadoras",
          "desc": "Soma +1 em Intimidação por cada outro Soldado Mecânico visível ou audível pelo alvo."
        }
      ],
      "actions": [
        {
          "name": "Alabarda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Rajada em Sobrecarga (Recarga 6)",
          "desc": "Faz quatro ataques de Alabarda e fica Atordoado até fim do próx. turno."
        }
      ],
      "lore": "Infantaria de choque de latão e ferro a vapor que marcha em legiões intimidadoras e sobrecarrega sua fornalha interna em rajadas."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dragonborn_light_cavalry",
      "source": "CC",
      "priority": 7,
      "name": "Cavalaria Leve Draconata",
      "en": "Dragonborn Light Cavalry",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 15,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Matador de Infantaria / Guerreiro Montado",
          "desc": "Montado tem Vantagem corpo a corpo contra Médios/menores desmontados; montaria imune a Enfeitiçado/Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Sabre de Cavalaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Sopro de Fogo (1/Descanso)",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 12 ou 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Batedor montado draconato especializado em ataques rápidos contra infantaria a pé."
    },
    {
      "id": "cc_dhampir",
      "source": "CC",
      "priority": 7,
      "name": "Dampiro",
      "en": "Dhampir",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Dampiro",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 15,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 3,
        "Enganação": 5,
        "Persuasão": 5,
        "Furtividade": 4
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência de Morto-Vivo",
          "desc": "Vantagem em salvaguardas contra doenças."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Floretes ou dois Arcos Curtos (pode trocar qualquer um por Agarrar ou Sede Sombria)."
        },
        {
          "name": "Florete",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Sede Sombria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Alvo agarrado/Incapacitado/Contido: 1 Perf. + 3 (1d6) Necrótico (cura o dampiro igualmente)."
        },
        {
          "name": "Charme Predatório",
          "save": "CAR CD 13",
          "desc": "Humanoide a 9 m: TR CAR CD 13 ou dampiro tem Vantagem em testes de CAR contra ele por 1 h (imune 24h após passar/dano)."
        }
      ],
      "lore": "Filho meio-vivo de vampiro e mãe mortal que luta contra sua sede de sangue e magnetismo sobrenatural."
    },
    {
      "id": "cc_pact_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco de Pacto",
      "en": "Pact Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 54,
      "hpFormula": "9d6 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 17,
        "INT": 17,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "DES": 4,
        "SAB": 6
      },
      "skills": {
        "Intuição": 8,
        "Investigação": 5,
        "Percepção": 6
      },
      "immunities": [
        "Psíquico",
        "Radiante"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 18 m; Percepção passiva 16",
      "languages": "Todos",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Testemunha Vinculante / Sentir Falsidade",
          "desc": "Signatários têm Desv. contra Vidência do draco; reconhece mentiras automaticamente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (2d4 + 2) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Diplomacia Forçada (Recarga 5–6)",
          "save": "CAR CD 15",
          "desc": "Cone 9 m: TR CAR CD 15 ou Enfeitiçado 1 min (não pode atacar até 5 criaturas escolhidas)."
        },
        {
          "name": "Punir Transgressor",
          "save": "CAR CD 15",
          "desc": "Quem violou pacto testemunhado a 18 m faz TR CAR CD 15 ou Cego, Surdo e Atordoado 1d6 min (+ Desv. TR até descanso longo)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 15, só somáticos. À vontade: Detectar Magia. 3/dia cada: Olho Arcano, Clarividência, Vidência."
        }
      ],
      "lore": "Personificação dracônica da lei contratada por reinos para testemunhar tratados e punir perjuros."
    },
    {
      "id": "cc_wirbeln_fungi",
      "source": "CC",
      "priority": 7,
      "name": "Fungo Wirbeln",
      "en": "Wirbeln Fungi",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 13,
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Druídico, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Natural",
          "desc": "Imóvel parece cogumelo comum."
        }
      ],
      "actions": [
        {
          "name": "Agulha Venenosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 ou Envenenado 1 min."
        },
        {
          "name": "Dardo Venenoso",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 ou Envenenado 1 min."
        },
        {
          "name": "Nuvem de Esporos (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "1d10",
          "dmgType": "Veneno",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 5 (1d10) Veneno + efeito 1 min pela cor (verde=Envenenado, vermelho=Cego, amarelo=Incapacitado, azul=Paralisado, roxo=Amedrontado, preto=+5 [2d4] Veneno/turno)."
        }
      ],
      "lore": "Cogumelo voador espiralado leal a elfos e entes que borrifa esporos de efeitos variados conforme sua cor."
    },
    {
      "id": "cc_nodosaurus",
      "source": "CC",
      "priority": 7,
      "name": "Nodossauro",
      "en": "Nodosaurus",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 14,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Camuflagem no Pântano",
          "desc": "Vantagem em Furtividade em terreno pantanoso."
        }
      ],
      "actions": [
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        }
      ],
      "lore": "Dinossauro couraçado dócil treinado por povos-lagarto como besta de carga em migrações pantanosas."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_mud_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Lama",
      "en": "Mud Golem",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 10,
      "hp": 31,
      "hpFormula": "7d6 + 7",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 3,
        "SAB": 8,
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Pântano"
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Bola de Lama",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "9/36 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d6) Concussão e Cego até fim do próx. turno."
        }
      ],
      "lore": "Golem menor rústico de lama úmida que ajuda alquimistas a mexer caldeirões e arremessa bolas de barro cegantes."
    },
    {
      "id": "cc_grindylow",
      "source": "CC",
      "priority": 7,
      "name": "Grindylow",
      "en": "Grindylow",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 12,
        "INT": 8,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 4,
        "Atletismo": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Aquan",
      "habitats": [
        "Costa",
        "Subaquático",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Imitação / Escorregadio / Respiração Aquática",
          "desc": "Imita vozes (Intuição CD 13); Vant. para escapar de agarrões; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "3 m",
          "dmg": "2d6+1",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d6 + 1) Cortante, Agarrado (CD 13) e Contido (máx. 1)."
        },
        {
          "name": "Nuvem de Tinta (1/Descanso)",
          "desc": "Submerso: raio 6 m fortemente obscurecido por 1 min e usa Correr como Ação Bônus."
        }
      ],
      "lore": "Aberração marinha com cauda de enguia e braços esguios que imita vozes humanas na margem para arrastar incautos para o fundo."
    },
    {
      "id": "cc_gumienniki",
      "source": "CC",
      "priority": 7,
      "name": "Gumienniki",
      "en": "Gumienniki",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 14,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 5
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Através da Grama e Feixes",
          "desc": "Dobra deslocamento (18 m) em gramados e lavouras."
        }
      ],
      "actions": [
        {
          "name": "Foice Flamejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Fogo",
          "desc": "Acerto: 5 (1d4 + 3) Cortante mais 7 (2d6) Fogo."
        },
        {
          "name": "Piscar Corruptor (1/Dia)",
          "save": "CON CD 12",
          "desc": "Cone 4,5 m: TR CON CD 12 ou Cego 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre forma real e gato doméstico Miúdo (sem Foice)."
        }
      ],
      "reactions": [
        {
          "name": "Gargalhada Provocadora",
          "save": "SAB CD 12",
          "desc": "Ao ser errado por ataque, atacante faz TR SAB CD 12 ou Desv. no próx. ataque ou TR."
        }
      ],
      "lore": "Corruptor de celeiros de pele vermelha que firma pactos traiçoeiros com fazendeiros, assume forma de gato e corre em dobro por plantações."
    },
    {
      "id": "cc_elite_kobold",
      "source": "CC",
      "priority": 7,
      "name": "Kobold de Elite",
      "en": "Elite Kobold",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "1",
      "ac": 14,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Urbano"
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
          "name": "Escavador de Combate",
          "desc": "Em dupla com picaretas/pás ganha escavação 4,5 m em solo macio."
        }
      ],
      "actions": [
        {
          "name": "Picareta de Mineração",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Respingo de Lanterna (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 14 (4d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Pequeno mas Feroz (Em Par)",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Concussão",
          "desc": "Dois adjacentes fendem o solo em linha 6×1,5 m: TR DES CD 13 ou 7 (2d6) Concussão e Caído (metade sem cair)."
        }
      ],
      "lore": "Sargento engenheiro e mineiro alfabetizado das guildas kobolds que escava túneis em dupla e arremessa óleo fervente de lanterna."
    },
    {
      "id": "cc_shockwing",
      "source": "CC",
      "priority": 7,
      "name": "Mariposa Asa-de-Choque",
      "en": "Shockwing",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 12,
      "hp": 27,
      "hpFormula": "5d6 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 15,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Antenas",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Carregada",
          "desc": "Início do turno: raio 1,5 m faz TR CON CD 12 ou 2 (1d4) Elétrico (desliga 24 h após Asas Fulminantes)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Probóscide."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Elétrico",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 2 (1d4) Elétrico."
        },
        {
          "name": "Asas Fulminantes (1/Dia)",
          "save": "CON CD 12",
          "desc": "Raio 6 m: TR CON CD 12 ou Atordoado 1 turno."
        }
      ],
      "lore": "Mariposa azul-elétrica que anuncia tempestades de raios e emite descargas atordoantes."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_ratfolk_warlock",
      "source": "CC",
      "priority": 7,
      "name": "Bruxo Povo-Rato",
      "en": "Ratfolk Warlock",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Rato",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 16,
      "hp": 27,
      "hpFormula": "6d6 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "swim": 3
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 14,
        "SAB": 12,
        "CAR": 17
      },
      "saves": {
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 5,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Agilidade",
          "desc": "Atravessa espaços de criaturas Médias ou maiores."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Bordão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d6-1",
          "dmgType": "Concussão",
          "desc": "Acerto: 2 (1d6 - 1) ou 3 (1d8 - 1) Concussão."
        },
        {
          "name": "Escurecer",
          "save": "SAB CD 13",
          "desc": "Raio 3 m: TR SAB CD 13 ou Contido por gavinhas sombrias até fim do próx. turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, +5 ataque, sem materiais. À vontade: Globos de Luz, Rajada Mística, Raio de Fogo, Armadura Arcana (inclusa), Mãos Mágicas, Ilusão Menor, Rajada de Veneno, Falar com Animais. 3/dia cada: Comando, Escuridão, Repreensão Infernal. 1/dia cada: Cegueira/Surdez, Imobilizar Pessoa."
        }
      ],
      "lore": "Líder arrogante coberto de sinos e amuletos de pacto que comanda bandos de mercenários povo-rato."
    },
    {
      "id": "cc_phantom",
      "source": "CC",
      "priority": 7,
      "name": "Espectro Desorientado",
      "en": "Phantom",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1",
      "ac": 11,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 12,
        "CON": 10,
        "INT": 6,
        "SAB": 12,
        "CAR": 12
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante",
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
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Fraqueza à Luz Solar",
          "desc": "Sob sol tem Desvantagem em ataques, testes e TR."
        }
      ],
      "actions": [
        {
          "name": "Aperto Fantasmagórico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 7 (2d6) Necrótico."
        },
        {
          "name": "Gemido Gelado (Recarga 5–6)",
          "save": "SAB CD 13",
          "dmg": "2d8",
          "dmgType": "Frio",
          "desc": "Raio 9 m (exceto Constructos/Mortos-Vivos): TR SAB CD 13 ou 9 (2d8) Frio e Amedrontado 1 turno (falha por 5+: Paralisado; metade sem amedrontar)."
        }
      ],
      "lore": "Alma traumatizada que não percebe ter morrido e mata vivos por acidente ao tentar agarrá-los e se comunicar."
    },
    {
      "id": "cc_great_mandrake",
      "source": "CC",
      "priority": 7,
      "name": "Grande Mandrágora",
      "en": "Great Mandrake",
      "size": "Miúdo",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 44,
      "hpFormula": "8d4 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 16,
        "INT": 4,
        "SAB": 11,
        "CAR": 12
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Sentido Sísmico 18 m (cego além disso); Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas (pode trocar uma por Grito)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante."
        },
        {
          "name": "Grito (Recarga 3–6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Raio 18 m: TR CON CD 13 ou 11 (3d6) Trovão (falha por 5+: Atordoado 1 turno; por 10+: Inconsciente até passar)."
        }
      ],
      "lore": "Mandrágora florida espinhosa capaz de falar e disparar gritos trovejantes com ainda mais frequência."
    },
    {
      "id": "cc_alchemical_apprentice_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo Aprendiz Alquímico",
      "en": "Alchemical Apprentice",
      "size": "Pequeno",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 11,
      "hp": 63,
      "hpFormula": "14d6 + 14",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 6,
        "CON": 13,
        "INT": 16,
        "SAB": 6,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 5
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Entende Comum, Telepatia 3 m",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Absorver Poção / Perecível / Produzir Poção (1/Dia)",
          "desc": "Absorve/anula poções; morre em >1 min de sol ou falha CON CD 12/dia a >1,5 km do laboratório; gera 1 poção comum/dia."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d8 + 1) Concussão."
        },
        {
          "name": "Borbulha Mágica",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "3d6",
          "dmgType": "Ácido",
          "desc": "Acerto: 10 (3d6) Ácido, Frio, Fogo ou Veneno."
        }
      ],
      "lore": "Limo inteligente nascido de resíduos de laboratório que produz uma poção comum por dia mas morre se exposto ao sol por 1 minuto."
    },
    {
      "id": "cc_suppurating_ooze",
      "source": "CC",
      "priority": 7,
      "name": "Limo Supurante",
      "en": "Suppurating Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 8,
      "hp": 30,
      "hpFormula": "4d8 + 12",
      "initBonus": -2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 2
      },
      "saves": {
        "CON": 5
      },
      "resistances": [
        "Frio",
        "Necrótico",
        "Cortante"
      ],
      "immunities": [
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
        "Pântano",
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
          "name": "Morte Vazante",
          "desc": "Tocar/golpear a 1,5 m causa 4 (1d8) Necrótico e força TR CON CD 13 contra a doença (Restauração Menor cura)."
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
          "extraDmg": "2d8 Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Concussão + 9 (2d8) Necrótico; TR CON CD 13 ou contrai Morte Vazante (-1d4 DES/descanso longo; 0 DES mata virando novo Limo em 1d4 h)."
        }
      ],
      "lore": "Poça pulsante de pus e coagulante nascida da necrose liquefativa Morte Vazante (os ossos restantes podem erguer-se como Esqueleto da Morte Vazante ND 2)."
    },
    {
      "id": "cc_serpentine_lamia",
      "source": "CC",
      "priority": 7,
      "name": "Lâmia Serpentina",
      "en": "Serpentine Lamia",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 11,
        "INT": 8,
        "SAB": 13,
        "CAR": 15
      },
      "skills": {
        "Enganação": 6,
        "Intimidação": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Abissal, Comum",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olhar Sedutor / Golpe da Serpente / Corpo Ofídico",
          "desc": "Humanoide iniciando turno em 9 m olhando-a faz TR CAR CD 13 ou Enfeitiçado 1 min (pode desviar olhar); Vant. contra surpresos ou enfeitiçados; Vant. contra Caído."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (máx. uma Constrição)."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão, Agarrado (CD 12) e Contido (máx. 1 Médio/menor)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        }
      ],
      "lore": "Lâmia de cauda ofídica hedonista que vive em cidades como negociante de arte, despreza lâmias leoninas e festeja sob a lua cheia."
    },
    {
      "id": "cc_the_barbed",
      "source": "CC",
      "priority": 7,
      "name": "O Farpado",
      "en": "The Barbed",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 8,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 4,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Montanha"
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
        }
      ],
      "actions": [
        {
          "name": "Corte Farpado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 7 (2d4 + 2) Cortante + 3 (1d6) Veneno; TR CON CD 12 ou Envenenado 1 turno."
        },
        {
          "name": "Azagaia",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        }
      ],
      "lore": "Kobold musculoso devoto de Mantik com um espinho venenoso da cauda do rei atravessado no próprio punho."
    },
    {
      "id": "cc_serpentfolk_of_yig",
      "source": "CC",
      "priority": 7,
      "name": "Povo-Serpente de Yig",
      "en": "Serpentfolk of Yig",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 12,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 11,
        "INT": 14,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "CAR": 4
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 2,
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum, Dracônico, Infernal, Dialeto do Vazio",
      "habitats": [
        "Floresta",
        "Urbano",
        "Subterrâneo"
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
          "desc": "Faz uma Mordida e uma Cimitarra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem materiais. 3/dia cada: Enfeitiçar Pessoa, Disfarçar-se."
        }
      ],
      "lore": "Cultista pré-histórico ofídico infiltrado sob disfarces mágicos em cidades mortais para preparar a ascensão do Grande Antigo Yig."
    },
    {
      "id": "cc_shadow_blight",
      "source": "CC",
      "priority": 7,
      "name": "Praga das Sombras",
      "en": "Shadow Blight",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d6 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 15,
        "CON": 16,
        "INT": 5,
        "SAB": 16,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio",
        "Necrótico"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece toco de árvore morta."
        }
      ],
      "actions": [
        {
          "name": "Gavinha de Sombra Gélida",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+1d6",
          "dmgType": "Frio",
          "desc": "Acerto: 7 (2d6) Frio mais 3 (1d6) Necrótico."
        },
        {
          "name": "Animar Plantas (1/Descanso)",
          "desc": "Anima 1d4 plantas em 18 m como Arbustos Despertos (+3 [1d6] Necrótico) que viram novas Pragas das Sombras após 1 h."
        }
      ],
      "lore": "Toco enegrecido de conífera andando sobre seis raízes nascido do refúgio de uma Névoa Carmesim que floresce em rosa ao matar."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_sunset_raptor",
      "source": "CC",
      "priority": 7,
      "name": "Raptor do Crepúsculo",
      "en": "Sunset Raptor",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Plumagem Hipnótica",
          "desc": "Iniciar turno em 30 m vendo sua cauda exige TR SAB CD 12 ou Enfeitiçado, Incapacitado e caminha até ele 1 turno (pode desviar olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) Cortante."
        }
      ],
      "lore": "Predador ágil de plumagem carmesim e cauda dourada de pavão que cerca presas em bando hipnotizando-as com visões surreais."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_albino_death_weasel",
      "source": "CC",
      "priority": 7,
      "name": "Doninha da Morte Albina",
      "en": "Albino Death Weasel",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "burrow": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 15,
        "INT": 4,
        "SAB": 15,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Bote",
          "desc": "Mover 6 m+ antes de Garra derruba (TR FOR CD 13) e libera Mordida como Ação Bônus."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante, Agarrado (CD 13) e Contido (máx. 1 Médio/menor; Bote 6 m+: TR FOR CD 13 ou Caído, Mordida bônus)."
        },
        {
          "name": "Jato de Almíscar (Recarga 5–6)",
          "save": "CON CD 12",
          "desc": "Cone 6 m: TR CON CD 12 ou Envenenado 1 min."
        }
      ],
      "lore": "Doninha branca voraz do tamanho de um cavalo treinada por gigantes, vampiros e magos para farejar intrusos invisíveis."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_1_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
