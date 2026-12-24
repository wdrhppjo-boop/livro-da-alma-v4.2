/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 2
   Arquivo: data/monstros/nd-2.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_2_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_ankheg",
      "source": "MM2024",
      "priority": 1,
      "name": "Ankheg",
      "en": "Ankheg",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 14,
        "INT": 1,
        "SAB": 13,
        "CAR": 6
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pradaria"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escavador de Túneis",
          "desc": "O ankheg pode escavar rocha sólida com metade de seu deslocamento de escavação, deixando um túnel de 3 m de diâmetro atrás de si."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Ácido",
          "desc": "Ataque Corpo a Corpo: +5 (com Vantagem se o alvo estiver Agarrado pelo ankheg), alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante mais 3 (1d6) Ácido. Se o alvo for Grande ou menor, fica Agarrado (CD 13 para escapar)."
        },
        {
          "name": "Borrifo Ácido (Recarga 6)",
          "save": "DES CD 12",
          "dmg": "4d6",
          "dmgType": "Ácido",
          "desc": "TR DES CD 12, cada criatura em uma linha de 9 m de comprimento e 1,5 m de largura. Falha: 14 (4d6) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Predadores insetoides gigantes que cavam labirintos rasos sob campos e florestas para emboscar presas com ácido e mandíbulas."
    },
    {
      "id": "mm24_berserker",
      "source": "MM2024",
      "priority": 1,
      "name": "Berserker",
      "en": "Berserker",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "acNote": "Gibão de Peles",
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 17,
        "INT": 9,
        "SAB": 11,
        "CAR": 9
      },
      "gear": "Machado Grande, Gibão de Peles",
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Frenesi Ensanguentado",
          "desc": "Enquanto Sangrando, tem Vantagem em jogadas de ataque e testes de resistência."
        }
      ],
      "actions": [
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d12+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 9 (1d12 + 3) Cortante."
        }
      ],
      "lore": "Guerreiros impetuosos tomados pela adrenalina e pela fúria da batalha."
    },
    {
      "id": "mm24_bandit_captain",
      "source": "MM2024",
      "priority": 1,
      "name": "Capitão Bandido",
      "en": "Bandit Captain",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "acNote": "Couro Batido",
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 14,
        "INT": 14,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "FOR": 4,
        "DES": 5,
        "SAB": 2
      },
      "skills": {
        "Atletismo": 4,
        "Enganação": 4
      },
      "gear": "Pistola, Cimitarra, Armadura de Couro Batido",
      "senses": "Percepção passiva 10",
      "languages": "Comum, Gíria de Ladrões",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Realiza dois ataques de Cimitarra e Pistola em qualquer combinação."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Pistola",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/27 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 9/27 m. Acerto: 8 (1d10 + 3) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "Gatilho: atingido por um ataque corpo a corpo enquanto empunha uma arma. Adiciona +2 à CA contra aquele ataque, podendo fazê-lo errar."
        }
      ],
      "lore": "Líderes experientes de gangues de criminosos e guardas de elite de organizações clandestinas."
    },
    {
      "id": "mm24_gelatinous_cube",
      "source": "MM2024",
      "priority": 1,
      "name": "Cubo Gelatinoso",
      "en": "Gelatinous Cube",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 6,
      "hp": 63,
      "hpFormula": "6d10 + 30",
      "initBonus": -4,
      "speed": {
        "walk": 4.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 3,
        "CON": 20,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Cubo de Limo",
          "desc": "Preenche todo o seu espaço e é transparente. Quem entra em seu espaço sofre Engolfar com Desvantagem no TR. Comporta 1 criatura Grande ou até 4 Médias/Pequenas (Cobertura Total). Puxar alguém de dentro exige ação de Atletismo CD 12 e causa 10 (3d6) Ácido ao puxador."
        },
        {
          "name": "Transparente",
          "desc": "Mesmo à vista, exige Percepção CD 15 para ser notado se não tiver se movido ou agido."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "3d6+2",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Ácido."
        },
        {
          "name": "Engolfar",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Ácido",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade, entrando no espaço de criaturas Grandes ou menores se couberem. TR DES CD 12. Falha: 10 (3d6) Ácido e engolfado (sufocando, sem magias verbais, Contido, 10 [3d6] Ácido no início de cada turno do cubo; escapar exige ação de Atletismo CD 12). Sucesso: metade do dano e sai para espaço adjacente."
        }
      ],
      "lore": "Blocos transparentes de limo ácido que varrem corredores de masmorras dissolvendo matéria orgânica."
    },
    {
      "id": "mm24_cultist_fanatic",
      "source": "MM2024",
      "priority": 1,
      "name": "Cultista Fanático",
      "en": "Cultist Fanatic",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "acNote": "Armadura de Couro",
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Enganação": 3,
        "Persuasão": 3,
        "Religião": 2
      },
      "gear": "Símbolo Sagrado, Armadura de Couro",
      "senses": "Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Lâmina do Pacto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12, +4 ataque mágico). À vontade: Luz, Taumaturgia. 2/dia: Comando. 1/dia: Imobilizar Pessoa."
        }
      ],
      "bonusActions": [
        {
          "name": "Arma Espiritual (2/Dia)",
          "desc": "Lança Arma Espiritual usando Sabedoria."
        }
      ],
      "lore": "Líderes de células de culto iniciados nos mistérios mágicos de seu patrono."
    },
    {
      "id": "mm24_faerie_dragon_adult",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Feérico Adulto",
      "en": "Faerie Dragon Adult",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "2",
      "ac": 15,
      "hp": 35,
      "hpFormula": "10d4 + 10",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 20,
        "CON": 13,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Arcanismo": 4,
        "Percepção": 3,
        "Furtividade": 7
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d4 + 5) Perfurante mais 3 (1d6) Psíquico."
        },
        {
          "name": "Sopro de Euforia (Recarga 5–6)",
          "save": "SAB CD 13",
          "desc": "TR SAB CD 13, cone de 4,5 m. Falha: Incapacitado (repete TR ao fim de cada turno; encerra em 1 min) e gasta todo movimento andando em direção aleatória."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 13), sem componentes materiais. À vontade: Luzes Dançantes, Mãos Mágicas, Ilusão Menor. 1/dia cada: Terreno Alucinógeno, Metamorfose."
        }
      ],
      "bonusActions": [
        {
          "name": "Invisibilidade Superior",
          "desc": "Lança Invisibilidade Maior em si mesmo sem componentes usando Carisma."
        }
      ],
      "lore": "Pequenos dragões travessos de asas de borboleta cujas peças guiam viajantes a fazer o bem."
    },
    {
      "id": "mm24_black_dragon_wyrmling",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão Negro Filhote",
      "en": "Black Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 17,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 13,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "DES": 4,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Ácido",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante mais 2 (1d4) Ácido."
        },
        {
          "name": "Sopro Ácido (Recarga 5–6)",
          "save": "DES CD 11",
          "dmg": "5d8",
          "dmgType": "Ácido",
          "desc": "TR DES CD 11, linha de 4,5 m por 1,5 m. Falha: 22 (5d8) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Filhotes cruéis que espreitam em brejos e águas poluídas buscando subjugar presas e rivais."
    },
    {
      "id": "mm24_bronze_dragon_wyrmling",
      "source": "MM2024",
      "priority": 1,
      "name": "Dragão de Bronze Filhote",
      "en": "Bronze Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "2",
      "ac": 15,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 12,
        "SAB": 11,
        "CAR": 15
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
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Costa"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Sopro Elétrico (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "3d10",
          "dmgType": "Elétrico",
          "desc": "TR DES CD 12, linha de 12 m por 1,5 m. Falha: 16 (3d10) Elétrico (metade em sucesso)."
        },
        {
          "name": "Sopro Repulsor",
          "save": "FOR CD 12",
          "desc": "TR FOR CD 12, cone de 9 m. Falha: empurrado até 9 m em linha reta para longe do dragão e derrubado Caído."
        }
      ],
      "lore": "Filhotes zelosos e idealistas que tentam resolver todos os problemas locais que encontram."
    },
    {
      "id": "mm24_druid",
      "source": "MM2024",
      "priority": 1,
      "name": "Druida",
      "en": "Druid",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Druida",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "acNote": "Couro Batido",
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 13,
        "INT": 12,
        "SAB": 16,
        "CAR": 11
      },
      "skills": {
        "Medicina": 5,
        "Natureza": 3,
        "Percepção": 5
      },
      "gear": "Armadura de Couro Batido",
      "senses": "Percepção passiva 15",
      "languages": "Comum, Druídico, Silvestre",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado de Vinhas ou Fogo-Fátuo Verdejante em qualquer combinação."
        },
        {
          "name": "Cajado de Vinhas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 2 (1d4) Veneno."
        },
        {
          "name": "Fogo-Fátuo Verdejante",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "27 m",
          "dmg": "3d6",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +5, alcance 27 m. Acerto: 10 (3d6) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13). À vontade: Druidismo, Falar com Animais. 2/dia cada: Constrição, Onda Trovejante. 1/dia cada: Mensageiro Animal, Passos Longos, Raio Lunar."
        }
      ],
      "lore": "Guardiões e sábios da natureza que usam magia primal para proteger terras selvagens e curar desastres."
    },
    {
      "id": "mm24_ettercap",
      "source": "MM2024",
      "priority": 1,
      "name": "Ettercap",
      "en": "Ettercap",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 13,
        "INT": 7,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Andarilho das Teias",
          "desc": "Ignora restrições de teias e conhece a posição de qualquer criatura em contato com a mesma teia."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 2 (1d4) Veneno, e fica Envenenado até o início do próximo turno do ettercap."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante."
        },
        {
          "name": "Fio de Teia (Recarga 5–6)",
          "save": "DES CD 12",
          "desc": "TR DES CD 12, criatura Grande ou menor visível a até 9 m. Falha: Contida até a teia ser destruída (CA 10, 5 PV, Vulnerabilidade a Fogo, Imunidade a Concussão, Veneno e Psíquico)."
        }
      ],
      "bonusActions": [
        {
          "name": "Puxar",
          "desc": "Puxa uma criatura a até 9 m que esteja Contida pelo Fio de Teia até 7,5 m em sua direção."
        }
      ],
      "lore": "Caçadores aracnídeos florestais que constroem ninhos de teias e caçam ao lado de aranhas gigantes."
    },
    {
      "id": "mm24_bulette_pup",
      "source": "MM2024",
      "priority": 1,
      "name": "Filhote de Bulette",
      "en": "Bulette Pup",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 16,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 17,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 9 m, Sentido Sísmico 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Pradaria",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 14 (2d10 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Bulettes jovens que caçam em pequenos grupos e frequentemente anunciam a proximidade de um adulto."
    },
    {
      "id": "mm24_gargoyle",
      "source": "MM2024",
      "priority": 1,
      "name": "Gárgula",
      "en": "Gargoyle",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 11,
        "CON": 16,
        "INT": 6,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Terran)",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataque de oportunidade ao voar para fora do alcance de um inimigo."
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
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante."
        }
      ],
      "lore": "Esculturas habitadas por espíritos elementais da terra que permanecem imóveis por meses aguardando emboscadas."
    },
    {
      "id": "mm24_ghast",
      "source": "MM2024",
      "priority": 1,
      "name": "Lívido",
      "en": "Ghast",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 10,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "SAB": 2
      },
      "resistances": [
        "Necrótico"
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
      "traits": [
        {
          "name": "Fedor",
          "desc": "TR CON CD 10 para qualquer criatura que inicie o turno em uma emanação de 1,5 m. Falha: Envenenado até o início do próximo turno dela. Sucesso: imune por 24 horas."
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
          "extraDmg": "2d8 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 9 (2d8) Necrótico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante. Se não for Morto-Vivo, TR CON CD 10 ou fica Paralisado até o fim do próximo turno dele."
        }
      ],
      "lore": "Cadáveres fétidos e tirânicos que organizam bandos de carniçais para saquear criptas."
    },
    {
      "id": "mm24_azer_sentinel",
      "source": "MM2024",
      "priority": 1,
      "name": "Sentinela Azer",
      "en": "Azer Sentinel",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 17,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 12,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "CON": 4
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Primordial (Ignan)",
      "habitats": [
        "Montanha",
        "Planos (Plano Elemental do Fogo)"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [
        {
          "name": "Aura de Fogo",
          "desc": "Ao final de cada turno do azer, cada criatura à escolha dele em uma emanação de 1,5 m sofre 5 (1d10) Fogo (salvo se Incapacitado)."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 3 m de raio e meia-luz por mais 3 m."
        }
      ],
      "actions": [
        {
          "name": "Martelo Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Concussão mais 3 (1d6) Fogo."
        }
      ],
      "lore": "Ferreiros de bronze vivo que defendem suas comunidades canalizando fogo pelas armas."
    },
    {
      "id": "mm24_centaur_trooper",
      "source": "MM2024",
      "priority": 1,
      "name": "Soldado Centauro",
      "en": "Centaur Trooper",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "2",
      "ac": 16,
      "acNote": "Peitoral",
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 9,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3
      },
      "gear": "Peitoral, Arco Longo, Pique",
      "senses": "Percepção passiva 13",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pradaria",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pique ou Arco Longo em qualquer combinação."
        },
        {
          "name": "Pique",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida Atropeladora (Recarga 5–6)",
          "save": "FOR CD 14",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade, podendo atravessar espaços de criaturas Médias ou menores. Cada criatura atravessada faz TR FOR CD 14 (1 vez): 7 (1d6 + 4) Concussão e fica Caída."
        }
      ],
      "lore": "Guardiões cavaleirescos das florestas e planícies feéricas que investem contra ameaças."
    },
    {
      "id": "mm24_animated_rug_of_smothering",
      "source": "MM2024",
      "priority": 1,
      "name": "Tapete Sufocante Animado",
      "en": "Animated Rug of Smothering",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 27,
      "hpFormula": "5d10",
      "initBonus": 4,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 10,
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
          "name": "Sufocar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão. Se o alvo for Médio ou menor, o tapete pode deixá-lo Agarrado (CD 13 para escapar) em vez de causar dano. Enquanto Agarrado, o alvo fica Cego, Contido, sufocando e sofre 10 (2d6 + 3) Concussão no início de cada turno dele. Apenas 1 criatura por vez; enquanto agarra, o tapete reduz à metade todo dano que sofre e o alvo sofre a mesma quantidade."
        }
      ],
      "lore": "Tapetes e tapeçarias armadilhadas que se enrolam sobre intrusos ou ladrões incautos para sufocá-los."
    },
    {
      "id": "mm24_carrion_crawler",
      "source": "MM2024",
      "priority": 1,
      "name": "Verme da Carniça",
      "en": "Carrion Crawler",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 51,
      "hpFormula": "6d10 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 16,
        "INT": 1,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Tentáculos Paralisantes e realiza um ataque de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Tentáculos Paralisantes",
          "save": "DES CD 12",
          "desc": "TR DES CD 12, criatura visível a até 3 m. Falha: Envenenado e Paralisado; repete o TR ao final de cada turno (encerra automaticamente após 1 minuto)."
        }
      ],
      "lore": "Necrófagos segmentados de esgotos e catacumbas que paralisam presas com oito tentáculos venenosos."
    },
    {
      "id": "mm24_awakened_tree",
      "source": "MM2024",
      "priority": 1,
      "name": "Árvore Desperta",
      "en": "Awakened Tree",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 59,
      "hpFormula": "7d12 + 14",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 6,
        "CON": 15,
        "INT": 10,
        "SAB": 10,
        "CAR": 7
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 14 (3d6 + 4) Concussão."
        }
      ],
      "lore": "Árvores animadas por magia ou influências planares que meditam imóveis ou patrulham bosques sagrados."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_gibbering_mouther",
      "source": "MM 2024",
      "priority": 1,
      "name": "Abocanhador Matraqueante",
      "en": "Gibbering Mouther",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 9,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": -1,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 8,
        "CON": 16,
        "INT": 3,
        "SAB": 10,
        "CAR": 6
      },
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Solo Aberrante",
          "desc": "O solo em uma emanação de 3 m ao redor do abocanhador é terreno difícil."
        },
        {
          "name": "Matraquear",
          "desc": "Balbucia incoerentemente enquanto não Incapacitado. TR SAB CD 10 para qualquer criatura que inicie o turno a até 6 m. Falha (1d8): 1–4 não faz nada; 5–6 sem ação/ação bônus e move tudo em direção aleatória; 7–8 realiza ataque corpo a corpo em criatura aleatória ao alcance."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "2d6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 7 (2d6) Perfurante; se Médio ou menor, fica Caído. Se reduzido a 0 PV, morre e seu corpo é absorvido (deixando apenas o equipamento)."
        },
        {
          "name": "Cuspe Cegante (Recarga 5–6)",
          "save": "DES CD 10",
          "dmg": "2d6",
          "dmgType": "Radiante",
          "desc": "TR DES CD 10, esfera de 3 m de raio a até 9 m. Falha: 7 (2d6) Radiante e Cego até o fim do próximo turno do abocanhador."
        }
      ],
      "lore": "Massas amebóides repletas de olhos e bocas que cantam, gritam e devoram tudo que encontram."
    },
    {
      "id": "mm24_mage_apprentice",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aprendiz de Mago",
      "en": "Mage Apprentice",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Mago",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "acNote": "Armadura Arcana",
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 12,
        "INT": 16,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "INT": 5,
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 3
      },
      "gear": [
        "Bolsa de Componentes"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Arcana, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Rajada Arcana",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d10+3",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 36 m. Acerto: 14 (2d10 + 3) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 13, +5 ataque mágico). À vontade: Mãos Mágicas, Prestidigitação. 1/dia cada: Disfarçar-se, Faca de Gelo, Armadura Arcana (incluída na CA), Onda Trovejante."
        }
      ],
      "lore": "Estudantes de magia arcana ou conjuradores autodidatas nos primeiros passos de suas artes."
    },
    {
      "id": "mm24_intellect_devourer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Devorador de Intelecto",
      "en": "Intellect Devourer",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 28,
      "hpFormula": "8d4 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "resistances": [
        "Psíquico"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Entende Dialeto Obscuro, mas não fala; telepatia 18 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Detectar Inteligência",
          "desc": "Percebe magicamente a localização de qualquer criatura a até 90 m com Inteligência 3 ou superior, ignorando barreiras."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garra e usa Devorar Intelecto."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante."
        },
        {
          "name": "Devorar Intelecto",
          "save": "INT CD 12",
          "dmg": "2d10",
          "dmgType": "Psíquico",
          "desc": "TR INT CD 12, criatura visível a até 1,5 m. Falha: 11 (2d10) Psíquico e fica Atordoada até o fim do próximo turno do devorador."
        },
        {
          "name": "Roubar Corpo",
          "save": "INT CD 12",
          "desc": "TR INT CD 12, Humanoide ou Besta Pequena/Média a até 1,5 m que esteja Incapacitada com 10 PV ou menos. Falha: consome o cérebro, teleporta-se para o crânio (Cobertura Total) e assume controle total do corpo, mantendo INT/SAB/CAR, telepatia e memórias do hospedeiro."
        }
      ],
      "lore": "Cérebros quadrúpedes criados por devoradores de mentes para infiltrar sociedades roubando corpos de vítimas."
    },
    {
      "id": "mm24_green_dragon_wyrmling",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Verde Filhote",
      "en": "Green Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 17,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 9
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
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Floresta"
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
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Cortante mais 3 (1d6) Veneno."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 11",
          "dmg": "6d6",
          "dmgType": "Veneno",
          "desc": "TR CON CD 11, cone de 4,5 m. Falha: 21 (6d6) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Filhotes dissimulados que aprendem a arte da manipulação servindo dragões mais velhos antes de reivindicar suas próprias florestas."
    },
    {
      "id": "mm24_ochre_jelly",
      "source": "MM 2024",
      "priority": 1,
      "name": "Geleia Ocre",
      "en": "Ochre Jelly",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 8,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 6,
        "CON": 14,
        "INT": 2,
        "SAB": 6,
        "CAR": 1
      },
      "resistances": [
        "Ácido"
      ],
      "immunities": [
        "Elétrico",
        "Cortante"
      ],
      "conditionImmunities": [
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
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "3d6+2",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Ácido."
        }
      ],
      "reactions": [
        {
          "name": "Dividir",
          "desc": "Gatilho: enquanto Grande ou Média com 10+ PV, fica Sangrando ou sofre dano Elétrico ou Cortante. Divide-se em duas novas Geleias Ocres um tamanho menor, dividindo os PV igualmente (arredondado para baixo)."
        }
      ],
      "lore": "Amebas ácidas gigantes que dissolvem carne, deixam ossos e metal limpos e se dividem ao sofrer cortes ou raios."
    },
    {
      "id": "mm24_lizardfolk_geomancer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Geomante Povo-Lagarto",
      "en": "Lizardfolk Geomancer",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 10,
        "SAB": 15,
        "CAR": 8
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Dracônico, Primordial (Terran)",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rajada Terrena."
        },
        {
          "name": "Rajada Terrena",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 18 m. Acerto: 9 (2d6 + 2) Concussão."
        },
        {
          "name": "Saraivada de Pedras (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "6d4",
          "dmgType": "Concussão",
          "desc": "TR CON CD 12, cilindro de 6 m de raio e 12 m de altura a até 18 m. Falha: 15 (6d4) Concussão e fica Caído. Sucesso: apenas metade do dano."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12), sem componentes materiais. À vontade: Elementalismo. 1/dia cada: Mesclar-se às Rochas, Falar com Plantas, Crescer Espinhos."
        }
      ],
      "lore": "Guardiões reptilianos vinculados ao Plano Elemental da Terra que protegem florestas e pântanos."
    },
    {
      "id": "mm24_grick",
      "source": "MM 2024",
      "priority": 1,
      "name": "Grick",
      "en": "Grick",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 11,
        "INT": 3,
        "SAB": 14,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico e um ataque de Tentáculos."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Perfurante."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Cortante; se Médio ou menor, fica Agarrado (CD 12 para escapar) por todos os quatro tentáculos."
        }
      ],
      "lore": "Vermes emboscadores com bico cortante que se escondem em fendas rochosas e florestas escuras."
    },
    {
      "id": "mm24_griffon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Grifo",
      "en": "Griffon",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 24
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 2,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante; se Médio ou menor, fica Agarrado (CD 14 para escapar) por ambas as garras dianteiras."
        }
      ],
      "lore": "Majestosos predadores híbridos de águia e leão, valorizados como montarias aéreas e símbolos da realeza."
    },
    {
      "id": "mm24_gnoll_pack_lord",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lorde da Matilha Gnoll",
      "en": "Gnoll Pack Lord",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 8,
        "SAB": 11,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Gnoll",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote de Osso ou Azagaia de Osso em qualquer combinação e usa Incitar Frenesi, se disponível."
        },
        {
          "name": "Chicote de Osso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Azagaia de Osso",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 9/36 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Incitar Frenesi (Recarga 5–6)",
          "desc": "Escolhe outra criatura visível a até 18 m que possua a Ação Bônus Frenesi; o alvo pode usar uma Reação para realizar um ataque corpo a corpo."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (2/Dia)",
          "desc": "Imediatamente após causar dano a uma criatura já Sangrando, move-se até metade de seu deslocamento e faz um ataque de Chicote de Osso."
        }
      ],
      "lore": "Líderes brutais que aterrorizam gnolls menores e os impelem a massacres."
    },
    {
      "id": "mm24_merrow",
      "source": "MM 2024",
      "priority": 1,
      "name": "Merrow",
      "en": "Merrow",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 15,
        "INT": 8,
        "SAB": 10,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida, Garra ou Arpão em qualquer combinação."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Perfurante e fica Envenenado até o fim do próximo turno do merrow."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Arpão",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 6/18 m. Acerto: 11 (2d6 + 4) Perfurante; se Grande ou menor, puxa o alvo até 4,5 m em sua direção."
        }
      ],
      "lore": "Predadores costeiros semelhantes a ogros marinhos que arpoadam presas e arrastam prisioneiros para o fundo do mar."
    },
    {
      "id": "mm24_modron_pentadrone",
      "source": "MM 2024",
      "priority": 1,
      "name": "Modron Pentadrone",
      "en": "Modron Pentadrone",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 16,
      "hp": 32,
      "hpFormula": "5d10 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 13
      },
      "skills": {
        "Percepção": 4
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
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
          "desc": "Faz cinco ataques de Pancada ou cinco ataques de Descarga Elétrica."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Energia."
        },
        {
          "name": "Descarga Elétrica",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "1d6+2",
          "dmgType": "Elétrico",
          "desc": "Ataque à Distância: +4, alcance 36 m. Acerto: 5 (1d6 + 2) Elétrico."
        },
        {
          "name": "Gás Paralisante (Recarga 5–6)",
          "save": "CON CD 11",
          "desc": "TR CON CD 11, cone de 9 m. Falha: Paralisado (repete TR ao fim de cada turno; passa automaticamente após 1 minuto)."
        }
      ],
      "lore": "Supervisores burocráticos de cinco braços que protegem contingentes de modrons com gás paralisante."
    },
    {
      "id": "mm24_githzerai_monk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Monge Githzerai",
      "en": "Githzerai Monk",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Gith",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 12,
        "INT": 13,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 3,
        "DES": 4,
        "INT": 3,
        "SAB": 4
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Concussão mais 9 (2d8) Psíquico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, sem componentes. À vontade: Mãos Mágicas (invisível). 1/dia: Ver o Invisível."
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
      "lore": "Ascetas do Limbo que treinam disciplina mental e marcial seguindo os ensinamentos de Zerthimon."
    },
    {
      "id": "mm24_mimic",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mímico",
      "en": "Mimic",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 5,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 5
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Adesivo (Apenas Forma de Objeto)",
          "desc": "Adere a tudo que o tocar. Criatura Enorme ou menor aderida fica Agarrada (CD 13 para escapar, com Desvantagem nos testes de atributo para escapar)."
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
          "extraDmg": "1d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +5 (com Vantagem se o alvo estiver Agarrado), alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante — ou 12 (2d8 + 3) se Agarrado — mais 4 (1d8) Ácido."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Ácido",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 4 (1d8) Ácido; se Grande ou menor, fica Agarrado (CD 13 com Desvantagem para escapar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em objeto Médio ou Pequeno mantendo suas estatísticas, ou retorna à forma natural."
        }
      ],
      "lore": "Metamorfos predadores que se disfarçam de baús, portas e mobílias para emboscar aventureiros."
    },
    {
      "id": "mm24_nothic",
      "source": "MM 2024",
      "priority": 1,
      "name": "Nótico",
      "en": "Nothic",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 13,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 3,
        "Intuição": 4,
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão Verdadeira 36 m; Percepção passiva 14",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [],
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
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Olhar Apodrecedor",
          "save": "CON CD 13",
          "dmg": "5d6",
          "dmgType": "Necrótico",
          "desc": "TR CON CD 13, criatura visível a até 36 m. Falha: 17 (5d6) Necrótico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Intuição Bizarra (Recarga 6)",
          "save": "SAB CD 14",
          "desc": "TR SAB CD 14, criatura visível a até 36 m. Falha: o nótico descobre magicamente um fato ou segredo sobre o alvo."
        }
      ],
      "lore": "Antigos eruditos deformados por maldição arcana em seres de um único olho imenso obcecados por segredos proibidos."
    },
    {
      "id": "mm24_ogre",
      "source": "MM 2024",
      "priority": 1,
      "name": "Ogro",
      "en": "Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 11,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 7
      },
      "gear": [
        "Clava Grande",
        "Azagaias (3)"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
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
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 9/36 m. Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "lore": "Brutamontes vorazes de três metros que saqueiam aldeias, destroem obras delicadas e se aliam a vilões por comida e tesouro."
    },
    {
      "id": "mm24_peryton",
      "source": "MM 2024",
      "priority": 1,
      "name": "Peryton",
      "en": "Peryton",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 13,
        "INT": 9,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 3
      },
      "senses": "Percepção passiva 15",
      "languages": "Entende Comum e Élfico, mas não fala",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifrada e um ataque de Garras."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante; se o peryton se moveu 9 m ou mais em linha reta imediatamente antes, causa 9 (2d8) Perfurante extra."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Perfurante; se reduzir um Humanoide a 0 PV, mata-o arrancando seu coração."
        }
      ],
      "lore": "Predadores alados de cabeça de cervo que projetam sombras humanoides e caçam corações de viajantes."
    },
    {
      "id": "mm24_poltergeist",
      "source": "MM 2024",
      "priority": 1,
      "name": "Poltergeist",
      "en": "Poltergeist",
      "size": "Médio ou Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 14,
        "CON": 11,
        "INT": 10,
        "SAB": 10,
        "CAR": 14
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
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Arremesso de Objeto e usa Empurrão Telecinético."
        },
        {
          "name": "Arremesso de Objeto",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "9 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 9 m. Acerto: 7 (2d4 + 2) Concussão."
        },
        {
          "name": "Empurrão Telecinético",
          "save": "FOR CD 12",
          "dmg": "2d6+2",
          "dmgType": "Energia",
          "desc": "TR FOR CD 12, criatura visível a até 9 m. Falha: 9 (2d6 + 2) Energia e empurrada até 9 m em linha reta para longe."
        }
      ],
      "bonusActions": [
        {
          "name": "Desaparecer",
          "desc": "Concede a si mesmo a condição Invisível ou encerra essa condição."
        }
      ],
      "lore": "Espíritos invisíveis e perturbadores que movem objetos telecineticamente para confundir e atormentar os vivos."
    },
    {
      "id": "mm24_pegasus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pégaso",
      "en": "Pegasus",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "2",
      "ac": 12,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 2,
      "speed": {
        "walk": 18,
        "fly": 27
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 10,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "DES": 4,
        "CON": 5,
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Entende Celestial, Comum, Élfico e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planos (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Radiante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Concussão mais 5 (2d4) Radiante."
        }
      ],
      "lore": "Cavalos alados nobres e esquivos que servem divindades benevolentes e escolhem apenas heróis virtuosos como cavaleiros."
    },
    {
      "id": "mm24_quaggoth",
      "source": "MM 2024",
      "priority": 1,
      "name": "Quaggoth",
      "en": "Quaggoth",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria Ensanguentada",
          "desc": "Enquanto Sangrando, tem Vantagem em jogadas de ataque."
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
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante, ou 13 (3d6 + 3) Cortante se o quaggoth estiver Sangrando."
        }
      ],
      "lore": "Caçadores ferozes e rancorosos do Subterrâneo que lutam com fúria redobrada quando feridos."
    },
    {
      "id": "mm24_priest",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sacerdote",
      "en": "Priest",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Clérigo",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "acNote": "Camisão de Malha",
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 12,
        "INT": 13,
        "SAB": 16,
        "CAR": 13
      },
      "skills": {
        "Medicina": 7,
        "Percepção": 5,
        "Religião": 5
      },
      "gear": [
        "Camisão de Malha",
        "Símbolo Sagrado",
        "Maça"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Maça ou Chama Radiante em qualquer combinação."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Radiante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão mais 5 (2d4) Radiante."
        },
        {
          "name": "Chama Radiante",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d10",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +5, alcance 18 m. Acerto: 11 (2d10) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13). À vontade: Luz, Taumaturgia. 1/dia: Guardiões Espirituais."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (3/Dia)",
          "desc": "Lança Bênção, Dissipar Magia, Palavra Curativa ou Restauração Menor usando Sabedoria."
        }
      ],
      "lore": "Clérigos devotados que canalizam a fé para curar aliados e punir inimigos com chamas radiantes."
    },
    {
      "id": "mm24_myconid_sovereign",
      "source": "MM 2024",
      "priority": 1,
      "name": "Soberano Miconide",
      "en": "Myconid Sovereign",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 10,
        "CON": 14,
        "INT": 13,
        "SAB": 15,
        "CAR": 10
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Telepatia 72 m",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Enjoo Solar",
          "desc": "Sob luz solar, tem Desvantagem em Testes d20; morre após mais de 1 hora exposto à luz solar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Pancada e usa Esporos Pacificadores."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Concussão mais 5 (2d4) Veneno."
        },
        {
          "name": "Esporos Animadores (3/Dia)",
          "desc": "Libera esporos em um cadáver Médio ou Pequeno a até 1,5 m (não Constructo/Morto-Vivo). Em 24 horas, ergue-se como Servo de Esporos Miconide por 1d4 + 1 semanas."
        },
        {
          "name": "Esporos Pacificadores",
          "save": "CON CD 12",
          "desc": "TR CON CD 12, criatura visível a até 3 m. Falha: Atordoada (repete TR ao fim de cada turno; passa automaticamente após 1 minuto)."
        },
        {
          "name": "Esporos de Comunhão",
          "desc": "Expele esporos em emanação de 9 m. Criaturas na área com INT 2+ (exceto Constructos, Elementais e Mortos-Vivos) ganham telepatia de 9 m por 1 hora."
        }
      ],
      "lore": "Líderes fúngicos imponentes que cultivam colônias miconides e animam servos de esporos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_spined_devil",
      "source": "MM 2024",
      "priority": 1,
      "name": "Diabo Espinhoso",
      "en": "Spined Devil",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 11,
        "SAB": 14,
        "CAR": 8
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
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 12",
      "languages": "Infernal; telepatia 36 m",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Forquilha Infernal ou Espinho Caudal em qualquer combinação."
        },
        {
          "name": "Forquilha Infernal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Espinho Caudal",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/24 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque à Distância: +4, alcance 6/24 m. Acerto: 4 (1d4 + 2) Perfurante mais 3 (1d6) Fogo."
        }
      ],
      "lore": "Spinagons alados e espiões dos Nove Infernos que disparam espinhos flamejantes do ar."
    },
    {
      "id": "mm24_white_dragon_wyrmling",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Branco Filhote",
      "en": "White Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 16,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "fly": 18,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 14,
        "INT": 5,
        "SAB": 10,
        "CAR": 11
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
        "Frio"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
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
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante mais 2 (1d4) Frio."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "5d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 12, cone de 4,5 m. Falha: 22 (5d8) Frio (metade em sucesso)."
        }
      ],
      "lore": "Filhotes ferozes e solitários que sobrevivem caçando e pilhando nas tundras congeladas."
    },
    {
      "id": "mm24_silver_dragon_wyrmling",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Prateado Filhote",
      "en": "Silver Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Metálico",
      "alignment": "Leal e Bom",
      "cr": "2",
      "ac": 17,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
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
        "DES": 2,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 2
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dilacerar."
        },
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Sopro Gélido (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Frio",
          "desc": "TR CON CD 13, cone de 4,5 m. Falha: 18 (4d8) Frio (metade em sucesso)."
        },
        {
          "name": "Sopro Paralisante",
          "save": "CON CD 13",
          "desc": "TR CON CD 13, cone de 4,5 m. 1ª Falha: Incapacitado até o fim do próximo turno (repete TR). 2ª Falha: Paralisado (repete TR ao fim de cada turno; encerra em 1 min)."
        }
      ],
      "lore": "Filhotes prateados curiosos e corajosos que aprendem a história do mundo ao lado de mentores."
    },
    {
      "id": "mm24_swarm_of_stirges",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Stirges",
      "en": "Swarm of Stirges",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 11,
        "INT": 2,
        "SAB": 8,
        "CAR": 6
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas para criaturas Miúdas. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Enxame de Probóscides",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 14 (2d10 + 3) Perfurante, ou 8 (1d10 + 3) se Sangrando. Se Médio ou menor no espaço do enxame, fica Agarrado (CD 13 para escapar) e sofre 7 (2d6) Necrótico ao final de cada turno dele."
        }
      ],
      "lore": "Nuvens vorazes de stirges capazes de drenar rebanhos e viajantes inteiros em pântanos e cavernas."
    },
    {
      "id": "mm24_will_o_wisp",
      "source": "MM 2024",
      "priority": 1,
      "name": "Fogo-Fátuo",
      "en": "Will-o'-Wisp",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 19,
      "hp": 27,
      "hpFormula": "11d4",
      "initBonus": 9,
      "speed": {
        "walk": 1.5,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 28,
        "CON": 10,
        "INT": 13,
        "SAB": 14,
        "CAR": 11
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Necrótico",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Elétrico",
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Efêmero",
          "desc": "Não pode vestir ou carregar nenhum objeto."
        },
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 6 m de raio e meia-luz por mais 6 m."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        }
      ],
      "actions": [
        {
          "name": "Choque",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Elétrico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d8 + 2) Elétrico."
        }
      ],
      "bonusActions": [
        {
          "name": "Consumir Vida",
          "save": "CON CD 10",
          "desc": "TR CON CD 10, criatura viva visível a até 1,5 m com 0 PV. Falha: o alvo morre e o fogo-fátuo recupera 10 (3d6) PV."
        },
        {
          "name": "Desaparecer",
          "desc": "O fogo-fátuo e sua luz ficam Invisíveis (Concentração), terminando logo após fazer jogada de ataque ou usar Consumir Vida."
        }
      ],
      "lore": "Esferas espectrais enganadoras semelhantes a lanternas que atraem viajantes para pântanos e armadilhas."
    },
    {
      "id": "mm24_wererat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Homem-Rato",
      "en": "Wererat",
      "size": "Médio ou Pequeno",
      "type": "Monstruosidade",
      "tag": "Licantropo",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "gear": [
        "Besta de Mão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum (não fala em forma de rato)",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arranhão ou Besta de Mão em qualquer combinação. Pode substituir um deles por Mordida."
        },
        {
          "name": "Mordida (Apenas Forma de Rato ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Perfurante. Se Humanoide, TR CON CD 11 ou é amaldiçoado (a 0 PV, vira Homem-Rato sob controle do Mestre com 10 PV; sucesso garante imunidade por 24h)."
        },
        {
          "name": "Arranhão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Besta de Mão (Apenas Forma Humanoide ou Híbrida)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 9/36 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em híbrido rato-humanoide Médio, rato Pequeno ou volta à forma humanoide verdadeira."
        }
      ],
      "lore": "Licantropos astutos e ardilosos que frequentemente formam guildas de ladrões e bandos subterrâneos."
    },
    {
      "id": "mm24_sea_hag",
      "source": "MM 2024",
      "priority": 1,
      "name": "Megera do Mar",
      "en": "Sea Hag",
      "size": "Médio",
      "type": "Fada",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 16,
        "INT": 12,
        "SAB": 12,
        "CAR": 13
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Gigante, Primordial (Aquan)",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Magia de Coven",
          "desc": "A até 9 m de pelo menos duas megeras aliadas, pode lançar uma destas magias (1/Descanso Longo cada, sem materiais, INT CD 11): Augúrio, Convocar Familiar, Identificar, Localizar Objeto, Vidência ou Servo Invisível."
        },
        {
          "name": "Aparência Vil",
          "desc": "TR SAB CD 11 para Besta ou Humanoide que inicie o turno a até 9 m vendo a forma verdadeira da megera. Falha: Amedrontado até o início do próximo turno dela. Sucesso: imune por 24 horas."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Olhar Mortal (Recarga 5–6)",
          "save": "SAB CD 11",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 11, criatura Amedrontada visível a até 9 m. Falha: cai a 0 PV se tiver 20 PV ou menos; caso contrário, sofre 13 (3d8) Psíquico."
        },
        {
          "name": "Aparência Ilusória",
          "desc": "Lança Disfarçar-se usando Constituição (CD 13), com duração de 24 horas."
        }
      ],
      "lore": "Bruxas marinhas amargas e hediondas que se disfarçam com ilusões para semear discórdia e fulminar vítimas aterrorizadas."
    },
    {
      "id": "mm24_minotaur_skeleton",
      "source": "MM 2024",
      "priority": 1,
      "name": "Minotauro Esqueleto",
      "en": "Minotaur Skeleton",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 15,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante; se Grande ou menor e o esqueleto se moveu 6 m ou mais em linha reta imediatamente antes, sofre 9 (2d8) Perfurante extra e fica Caído."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 15 (2d10 + 4) Concussão."
        }
      ],
      "lore": "Ossadas colossais de minotauros ou amálgamas ósseos que investem com força avassaladora."
    },
    {
      "id": "mm24_ogre_zombie",
      "source": "MM 2024",
      "priority": 1,
      "name": "Ogro Zumbi",
      "en": "Ogre Zombie",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 8,
      "hp": 85,
      "hpFormula": "9d10 + 36",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 6,
        "CON": 18,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "saves": {
        "SAB": 0
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende Comum e Gigante, mas não fala",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Se dano reduzi-lo a 0 PV, faz TR CON (CD 5 + dano sofrido), salvo se o dano for Radiante ou de Acerto Crítico; em sucesso, cai a 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Concussão."
        }
      ],
      "lore": "Cadáveres de ogros reanimados como força de trabalho incansável e aríetes vivos de guerra."
    },
    {
      "id": "mm24_sahuagin_priest",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sacerdote Sahuagin",
      "en": "Sahuagin Priest",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 12,
        "INT": 12,
        "SAB": 14,
        "CAR": 13
      },
      "skills": {
        "Percepção": 6,
        "Religião": 3
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Sahuagin",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Frenesi Sanguinário",
          "desc": "Vantagem em jogadas de ataque contra qualquer criatura sem todos os seus PV."
        },
        {
          "name": "Anfíbio Limitado",
          "desc": "Respira ar e água, mas precisa submergir ao menos uma vez a cada 4 horas."
        },
        {
          "name": "Telepatia com Tubarões",
          "desc": "Controla magicamente tubarões a até 36 m usando telepatia especial."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mandíbulas Espectrais."
        },
        {
          "name": "Mandíbulas Espectrais",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "2d8+2",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 36 m. Acerto: 11 (2d8 + 2) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 12), sem componentes materiais. À vontade: Taumaturgia. 2/dia cada: Imobilizar Pessoa, Idiomas."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Profano (2/Dia)",
          "desc": "Lança Bênção ou Palavra Curativa usando Sabedoria."
        }
      ],
      "lore": "Clérigos de Sekolah que lideram incursões sahuagin e dedicam cada morte em batalha como sacrifício."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_giant_elk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Alce Gigante",
      "en": "Giant Elk",
      "size": "Enorme",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "2",
      "ac": 14,
      "hp": 42,
      "hpFormula": "5d12 + 10",
      "initBonus": 6,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 18,
        "CON": 14,
        "INT": 7,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "FOR": 6,
        "DES": 6
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 14",
      "languages": "Celestial; entende Comum, Élfico e Silvestre, mas não os fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Investida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d4 Radiante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) Concussão mais 5 (2d4) Radiante; se Enorme ou menor e o alce se moveu 6 m+ em linha reta antes, causa 5 (2d4) Concussão extra e fica Caído."
        }
      ],
      "lore": "Guardiões celestiais místicos das florestas antigas dotados de galhadas radiantes."
    },
    {
      "id": "mm24_allosaurus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Alossauro",
      "en": "Allosaurus",
      "size": "Grande",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 51,
      "hpFormula": "6d10 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 17,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante. Se Grande ou menor e o alossauro se moveu 9 m ou mais em linha reta imediatamente antes, fica Caído e o alossauro pode fazer um ataque de Mordida contra ele."
        }
      ],
      "lore": "Dinossauro predador ágil e feroz que derruba suas presas em investidas rápidas."
    },
    {
      "id": "mm24_giant_constrictor_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cobra Constritora Gigante",
      "en": "Giant Constrictor Snake",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 60,
      "hpFormula": "8d12 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 12,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e usa Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 14",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 14, criatura Grande ou menor visível a até 3 m. Falha: 13 (2d8 + 4) Concussão e fica Agarrada (CD 14 para escapar)."
        }
      ],
      "lore": "Sucuri colossal de pântanos, selvas e rios capaz de sufocar presas do tamanho de cavalos."
    },
    {
      "id": "mm24_swarm_of_venomous_snakes",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Cobras Venenosas",
      "en": "Swarm of Venomous Snakes",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 11,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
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
      "senses": "Percepção às Cegas 3 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Planície",
        "Colina",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para uma cobra Miúda. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante — ou 6 (1d4 + 4) se Sangrando — mais 10 (3d6) Veneno."
        }
      ],
      "lore": "Emaranhado letal de víboras rastejantes que ataca de todos os lados."
    },
    {
      "id": "mm24_giant_boar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Javali Gigante",
      "en": "Giant Boar",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 42,
      "hpFormula": "5d10 + 15",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 16,
        "INT": 2,
        "SAB": 7,
        "CAR": 5
      },
      "saves": {
        "FOR": 5
      },
      "senses": "Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria Sangrenta",
          "desc": "Enquanto Sangrando, tem Vantagem em ataques corpo a corpo."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; se Grande ou menor e o javali se moveu 6 m+ em linha reta antes, causa 7 (2d6) Perfurante extra e fica Caído."
        }
      ],
      "lore": "Javali de proporções monstruosas cujas investidas derrubam até montarias."
    },
    {
      "id": "mm24_plesiosaurus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Plesiossauro",
      "en": "Plesiosaurus",
      "size": "Grande",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 1 hora."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "lore": "Réptil marinho pré-histórico de pescoço comprido que desliza por mares e lagos profundos."
    },
    {
      "id": "mm24_rhinoceros",
      "source": "MM 2024",
      "priority": 1,
      "name": "Rinoceronte",
      "en": "Rhinoceros",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante; se Grande ou menor e o rinoceronte se moveu 6 m+ em linha reta antes, causa 9 (2d8) Perfurante extra e fica Caído."
        }
      ],
      "lore": "Herbívoro encouraçado de temperamento explosivo cujas investidas derrubam qualquer obstáculo."
    },
    {
      "id": "mm24_saber_toothed_tiger",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tigre Dente-de-Sabre",
      "en": "Saber-Toothed Tiger",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "FOR": 6,
        "DES": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Salto com Corrida",
          "desc": "Com 3 m de impulso, pode realizar salto em distância de até 7,5 m."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "lore": "Grande felino pré-histórico de presas longas que espreita colinas geladas e montanhas."
    },
    {
      "id": "mm24_hunter_shark",
      "source": "MM 2024",
      "priority": 1,
      "name": "Tubarão Caçador",
      "en": "Hunter Shark",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 15,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6 (com Vantagem se o alvo não tiver todos os PV), alcance 1,5 m. Acerto: 14 (3d6 + 4) Perfurante."
        }
      ],
      "lore": "Tubarão predador de mar aberto que entra em frenesi diante de presas feridas."
    },
    {
      "id": "mm24_polar_bear",
      "source": "MM 2024",
      "priority": 1,
      "name": "Urso Polar",
      "en": "Polar Bear",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 42,
      "hpFormula": "5d10 + 15",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 2,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (1d8 + 5) Cortante."
        }
      ],
      "lore": "Urso ártico de pelagem branca, nadador incansável e predador formidável nas geleiras."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_bard",
      "source": "MPMM",
      "priority": 2,
      "name": "Bardo",
      "en": "Bard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 4,
        "SAB": 3
      },
      "skills": {
        "Acrobacia": 4,
        "Atuação": 6,
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta ou Arco Curto; pode substituir um por Conjuração."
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
        },
        {
          "name": "Cacofonia (Recarga 4–6)",
          "save": "CON CD 12",
          "dmg": "2d8",
          "dmgType": "Trovão",
          "desc": "Cubo de 4,5 m originado no bardo: TR CON CD 12 ou 9 (2d8) Trovão e empurrado 3 m (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12. À vontade: Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Enfeitiçar Pessoa, Invisibilidade, Sono."
        }
      ],
      "bonusActions": [
        {
          "name": "Provocar (2/Dia)",
          "save": "CAR CD 12",
          "desc": "Criatura a até 9 m que o ouça faz TR CAR CD 12 ou tem Desvantagem em testes, ataques e salvaguardas até o início do próximo turno do bardo."
        }
      ],
      "lore": "Poeta, músico e conjurador viajante encontrado em tavernas, cortes e bandos de aventureiros."
    },
    {
      "id": "mpmm_berbalang",
      "source": "MPMM",
      "priority": 2,
      "name": "Berbalang",
      "en": "Berbalang",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 49,
      "hpFormula": "14d8 - 14",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 9,
        "INT": 17,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "INT": 5
      },
      "skills": {
        "Arcanismo": 5,
        "História": 5,
        "Intuição": 2,
        "Percepção": 2,
        "Religião": 5
      },
      "senses": "Visão Verdadeira 36 m; Percepção passiva 12",
      "languages": "Todos",
      "habitats": [
        "Deserto",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 4 (1d8) Psíquico."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, sem componentes materiais. À vontade: Falar com Mortos. 1/dia: Transição Planar (pessoal)."
        }
      ],
      "bonusActions": [
        {
          "name": "Duplicata Espectral (Recarga DC/DL)",
          "desc": "Cria duplicata espectral a até 18 m com mesmas estatísticas (dano vira Psíquico); o corpo real fica Inconsciente enquanto ela existir."
        }
      ],
      "lore": "Coletor astral de segredos que interroga ossos de deuses e mortais e projeta duplicatas espectrais para espionar outros planos."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_aurochs",
      "source": "MPMM",
      "priority": 2,
      "name": "Auroques",
      "en": "Aurochs",
      "size": "Grande",
      "type": "Besta",
      "tag": "Gado",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 11,
      "hp": 38,
      "hpFormula": "4d10 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 10,
        "CON": 19,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "save": "FOR CD 15",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante; se moveu 6 m+ em linha reta antes, +9 (2d8) Perfurante e TR FOR CD 15 ou Caído."
        }
      ],
      "lore": "Bovino selvagem colossal de chifres proeminentes, às vezes adestrado como montaria de guerra."
    },
    {
      "id": "mpmm_guard_drake",
      "source": "MPMM",
      "priority": 2,
      "name": "Dragonete de Guarda",
      "en": "Guard Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d8 + 21",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 16,
        "INT": 4,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Dracônico, mas não fala",
      "habitats": [
        "Ártico",
        "Deserto",
        "Floresta",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Variantes Cromáticas",
          "desc": "Azul: escavação 6 m, res. Elétrico. Branco: escavação 6 m, escalada 9 m, res. Frio. Negro: anfíbio, natação 9 m, res. Ácido. Verde: anfíbio, natação 9 m, res. Veneno. Vermelho: escalada 9 m, res. Fogo."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão."
        }
      ],
      "lore": "Réptil dracônico sem asas criado ritualmente a partir de escamas de dragões cromáticos para atuar como cão de guarda."
    },
    {
      "id": "mpmm_duergar_stone_guard",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Guarda de Pedra",
      "en": "Duergar Stone Guard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 18,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 14,
        "INT": 11,
        "SAB": 10,
        "CAR": 9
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
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resiliência Duergar",
          "desc": "Vantagem em salvaguardas contra magias e contra as condições Enfeitiçado, Paralisado e Envenenado."
        },
        {
          "name": "Formação de Falange",
          "desc": "Vantagem em ataques e TR de Destreza enquanto a até 1,5 m de um aliado com escudo."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta ou Azagaia."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante, ou 11 (2d6 + 4) sob Aumentar."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 9/36 m. Acerto: 7 (1d6 + 4) Perfurante, ou 11 (2d6 + 4) sob Aumentar."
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
      "lore": "Soldado de elite duergar especializado em formações fechadas de escudos."
    },
    {
      "id": "mpmm_duergar_kavalrachni",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Kavalaracni",
      "en": "Duergar Kavalrachni",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 16,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 14,
        "DES": 11,
        "CON": 14,
        "INT": 11,
        "SAB": 10,
        "CAR": 9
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
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Treinamento de Cavalaria",
          "desc": "Ao acertar ataque corpo a corpo montado, a montaria pode usar Reação para atacar o mesmo alvo."
        },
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
          "desc": "Faz dois ataques de Picareta de Guerra."
        },
        {
          "name": "Picareta de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "30/120 m",
          "dmg": "1d10",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +2, alcance 30/120 m. Acerto: 5 (1d10) Perfurante."
        },
        {
          "name": "Invisibilidade Compartilhada (Recarga DC/DL)",
          "desc": "Fica Invisível por até 1 h (concentração) junto com sua montaria enquanto montado."
        }
      ],
      "lore": "Cavaleiro duergar adestrado para combater sobre montaranhas e compartilhar invisibilidade com sua montaria."
    },
    {
      "id": "mpmm_duergar_hammerer",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Martelador",
      "en": "Duergar Hammerer",
      "size": "Médio",
      "type": "Constructo",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 17,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 7,
        "CON": 12,
        "INT": 5,
        "SAB": 5,
        "CAR": 5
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 7",
      "languages": "Entende Anão, mas não fala",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garra e um de Martelo."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Martelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Motor da Dor",
          "desc": "Ao ser acertado por criatura a 1,5 m, faz um ataque de Martelo contra ela."
        }
      ],
      "lore": "Máquina de cerco e escavação pilotada internamente por um duergar ligado psionicamente ao chassi."
    },
    {
      "id": "mpmm_duergar_mind_master",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Mestre Mental",
      "en": "Duergar Mind Master",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 14,
        "INT": 15,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 2
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 12",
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
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga de Veneno Mental; pode substituir um por Maestria Mental."
        },
        {
          "name": "Adaga de Veneno Mental",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante (ou 1 sob Reduzir) mais 10 (3d6) Psíquico."
        },
        {
          "name": "Invisibilidade (Recarga 4–6)",
          "desc": "Fica Invisível por até 1 h (concentração) ou até atacar ou forçar salvaguarda."
        },
        {
          "name": "Maestria Mental",
          "save": "INT CD 12",
          "desc": "Criatura visível a até 18 m (imunes a Enfeitiçado ignoram): TR INT CD 12 ou usa Reação para atacar outro alvo ou mover-se até 3 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Reduzir (Recarga DC/DL)",
          "desc": "Por 1 min fica Miúdo (+5 Furtividade, +5 CA, Esconder-se como Ação Bônus; dano de arma cai para 1 e Desv. em FOR)."
        }
      ],
      "lore": "Espião mascarado duergar dotado de visão verdadeira e capaz de encolher ao tamanho Miúdo."
    },
    {
      "id": "mpmm_duergar_xarrorn",
      "source": "MPMM",
      "priority": 2,
      "name": "Duergar Xarrorn",
      "en": "Duergar Xarrorn",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 18,
      "hp": 26,
      "hpFormula": "4d8 + 8",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 14,
        "INT": 11,
        "SAB": 10,
        "CAR": 9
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
          "name": "Lança Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d12+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 9 (1d12 + 3) ou 16 (2d12 + 3) Perfurante (sob Aumentar) mais 3 (1d6) Fogo."
        },
        {
          "name": "Jato Ígneo (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m ou linha de 9 m × 1,5 m: TR DES CD 12 ou 10 (3d6) Fogo (metade em sucesso)."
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
      "lore": "Especialista alquímico-psiônico duergar armado com uma lança lança-chamas."
    },
    {
      "id": "mpmm_darkling_elder",
      "source": "MPMM",
      "priority": 2,
      "name": "Escurídeo Ancião",
      "en": "Darkling Elder",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 27,
      "hpFormula": "5d8 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 13
      },
      "skills": {
        "Acrobacia": 5,
        "Enganação": 3,
        "Furtividade": 7,
        "Percepção": 6
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Morte Incinerante",
          "desc": "Ao morrer, vira cinzas num clarão de 3 m: TR CON CD 11 ou 7 (2d6) Radiante e Cego até o fim do próximo turno (metade sem cegueira em sucesso)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Escuridão (Recarga DC/DL)",
          "desc": "Conjura Escuridão (SAB) sem componentes materiais."
        }
      ],
      "lore": "Líder escurídeo que sobreviveu ao ritual de tatuagens luminosas, crescendo à estatura de um elfo."
    },
    {
      "id": "mpmm_quetzalcoatlus",
      "source": "MPMM",
      "priority": 2,
      "name": "Quetzalcoatlus",
      "en": "Quetzalcoatlus",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 30,
      "hpFormula": "4d12 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 3,
        "fly": 24
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "3d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 3 m. Acerto: 12 (3d6 + 2) Perfurante, mais 10 (3d6) Perfurante se voou 9 m+ em direção ao alvo antes."
        }
      ],
      "lore": "Pterossauro colossal de mais de 9 metros de envergadura que mergulha dos céus sobre presas."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_grung_elite_warrior",
      "source": "MPMM",
      "priority": 2,
      "name": "Grung Guerreiro de Elite",
      "en": "Grung Elite Warrior",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 49,
      "hpFormula": "9d6 + 18",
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
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Atletismo": 2,
        "Furtividade": 5,
        "Percepção": 2,
        "Sobrevivência": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Grung",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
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
          "name": "Zumbido Hipnotizante (Recarga 6)",
          "save": "SAB CD 12",
          "desc": "Humanoides e Bestas (exceto grungs) a até 4,5 m: TR SAB CD 12 ou Atordoados até o fim do próximo turno do grung."
        }
      ],
      "lore": "Líder de guerra grung capaz de atordoar inimigos com um zumbido hipnótico."
    },
    {
      "id": "mpmm_hobgoblin_iron_shadow",
      "source": "MPMM",
      "priority": 2,
      "name": "Hobgoblin Sombra de Ferro",
      "en": "Hobgoblin Iron Shadow",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Goblinoide",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 15,
        "INT": 14,
        "SAB": 15,
        "CAR": 11
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Defesa Sem Armadura",
          "desc": "Sem armadura nem escudo, a CA inclui o modificador de Sabedoria."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques (Ataque Desarmado e/ou Dardo) e pode usar Salto Sombrio uma vez antes ou depois de um ataque."
        },
        {
          "name": "Ataque Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Salto Sombrio",
          "desc": "Teleporta-se até 9 m de meia-luz/escuridão para outro espaço em meia-luz/escuridão."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 12. À vontade: Ilusão Menor, Prestidigitação Arcana. 1/dia cada: Disfarçar-se, Enfeitiçar Pessoa, Imagem Silenciosa."
        }
      ],
      "lore": "Espião e assassino marcial mascarado das cortes hobgoblins que salta entre sombras."
    },
    {
      "id": "mpmm_adult_kruthik",
      "source": "MPMM",
      "priority": 2,
      "name": "Krutik Adulto",
      "en": "Adult Kruthik",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 18,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 15,
        "INT": 7,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 15",
      "languages": "Krutik",
      "habitats": [
        "Deserto",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em jogadas de ataque contra uma criatura se ao menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Tunelador",
          "desc": "Cava através de rocha sólida com metade do deslocamento de escavação, deixando túnel de 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Punhalada ou Espinho."
        },
        {
          "name": "Punhalada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Espinho",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "lore": "Predador subterrâneo quitinoso capaz de disparar espinhos pontiagudos de suas pernas."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_shadow_mastiff",
      "source": "MPMM",
      "priority": 2,
      "name": "Mastim das Sombras",
      "en": "Shadow Mastiff",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 6,
        "Percepção": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina",
        "Pântano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Consciência Etérea",
          "desc": "Pode ver criaturas e objetos etéreos."
        },
        {
          "name": "Fraqueza à Luz Solar",
          "desc": "Sob luz solar plena, Desvantagem em jogadas de ataque, testes de atributo e salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "FOR CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; TR FOR CD 13 ou Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Fundir-se às Sombras",
          "desc": "Em meia-luz ou escuridão, fica Invisível até atacar, entrar em luz plena, ficar Incapacitado ou encerrar com Ação Bônus."
        }
      ],
      "lore": "Cão de caça sombrio do Sombral que enxerga o Plano Etéreo e se funde às trevas para emboscar presas."
    },
    {
      "id": "mpmm_meenlock",
      "source": "MPMM",
      "priority": 2,
      "name": "Meenlock",
      "en": "Meenlock",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 31,
      "hpFormula": "7d6 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 12,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 6,
        "Sobrevivência": 2
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Telepatia 36 m",
      "habitats": [
        "Floresta",
        "Pântano",
        "Urbano",
        "Planar (Faéria)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura do Medo",
          "desc": "Besta ou Humanoide que inicie turno a até 3 m faz TR SAB CD 11 ou fica Amedrontado até o início do próximo turno."
        },
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em ataques e Percepção visual."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante; TR CON CD 11 ou Paralisado por 1 min (repete TR ao fim do turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte Sombrio (Recarga 5–6)",
          "desc": "Teleporta-se até 9 m de meia-luz/escuridão para outro espaço em meia-luz/escuridão (sem precisar de linha de visão)."
        }
      ],
      "lore": "Feérico crustáceo nascido do medo puro que paralisa vítimas, teleporta-se entre sombras e transforma humanoides em meenlocks por tormento telepático."
    },
    {
      "id": "mpmm_ogre_howdah",
      "source": "MPMM",
      "priority": 2,
      "name": "Ogro Howdah",
      "en": "Ogre Howdah",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 8,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Howdah",
          "desc": "Carrega forte nas costas para até 4 criaturas Pequenas (Cobertura de 3/4 contra ataques externos; precisam de armas de alcance/distância)."
        }
      ],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão."
        }
      ],
      "lore": "Ogro blindado que carrega nas costas um pequeno forte paliçado para até quatro combatentes Pequenos com cobertura de três quartos."
    },
    {
      "id": "mpmm_ogre_bolt_launcher",
      "source": "MPMM",
      "priority": 2,
      "name": "Ogro Lançador de Setas",
      "en": "Ogre Bolt Launcher",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 16,
        "INT": 5,
        "SAB": 7,
        "CAR": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (2d4 + 4) Concussão."
        },
        {
          "name": "Lançador de Setas",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "36/144 m",
          "dmg": "3d10+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 36/144 m. Acerto: 17 (3d10 + 1) Perfurante."
        }
      ],
      "lore": "Ogro artilheiro que dispara uma balista portátil usando setas gigantescas ou troncos improvisados."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_rutterkin",
      "source": "MPMM",
      "priority": 2,
      "name": "Rutterkin",
      "en": "Rutterkin",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 6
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Medo Paralisante",
          "desc": "Não-demônio que inicie turno a até 9 m faz TR SAB CD 11 (Desv. se houver 6+ rutterkins) ou fica Amedrontado e Contido por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "3d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Perfurante; TR CON CD 13 (doença) ou Envenenado (repete após descanso longo; caindo a 0 PV pelo veneno, morre e vira Manes; só Desejo reverte)."
        }
      ],
      "lore": "Demônio abissal distorcido que caça em turbas paralisantes de medo e transforma vítimas infectadas em manes."
    },
    {
      "id": "mpmm_tortle_druid",
      "source": "MPMM",
      "priority": 2,
      "name": "Tortuga Druida",
      "en": "Tortle Druid",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 17,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 12,
        "INT": 11,
        "SAB": 15,
        "CAR": 12
      },
      "skills": {
        "Lidar com Animais": 4,
        "Natureza": 2,
        "Sobrevivência": 4
      },
      "senses": "Percepção passiva 12",
      "languages": "Aquan, Comum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 1 hora."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Garra e dois de Ira da Natureza."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante."
        },
        {
          "name": "Ira da Natureza",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "27 m",
          "dmg": "2d6+2",
          "dmgType": "Elemental",
          "desc": "Ataque Mágico à Distância: +4, alcance 27 m. Acerto: 9 (2d6 + 2) Elétrico, Frio, Fogo ou Trovão."
        },
        {
          "name": "Casco Defensivo",
          "desc": "Retrai-se no casco (+4 CA, Vantagem em TR FOR/CON; fica Caído, desl. 0, Desv. em TR DES, sem Reações; só pode sair como Ação Bônus)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 12. À vontade: Arte Druídica, Orientação. 2/dia cada: Curar Ferimentos, Falar com Animais, Imobilizar Pessoa, Onda Trovejante."
        }
      ],
      "lore": "Tortuga contemplativo sintonizado à magia primal dos mares, ventos e florestas."
    },
    {
      "id": "mpmm_vegepygmy_chief",
      "source": "MPMM",
      "priority": 2,
      "name": "Vegepigmeu Comandante",
      "en": "Vegepygmy Chief",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 14,
        "INT": 7,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 3
      },
      "resistances": [
        "Elétrico",
        "Perfurante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Vegepigmeu",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem de Planta",
          "desc": "Vantagem em Furtividade em terreno com vegetação densa."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV no início do turno (bloqueado se sofrer Frio, Fogo ou Necrótico)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra ou dois ataques corpo a corpo de Lança."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Esporos (1/Dia)",
          "save": "CON CD 12",
          "dmg": "2d8",
          "dmgType": "Veneno",
          "desc": "Raio de 4,5 m: não-Plantas fazem TR CON CD 12 ou ficam Envenenadas sofrendo 9 (2d8) Veneno no início de cada turno (repete TR ao fim do turno)."
        }
      ],
      "lore": "Líder ancião de uma tribo vegepigmeu coberto de bolsas de esporos letais."
    },
    {
      "id": "mpmm_yuan_ti_broodguard",
      "source": "MPMM",
      "priority": 2,
      "name": "Yuan-ti Guardião de Ninhada",
      "en": "Yuan-ti Broodguard",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 6,
        "SAB": 11,
        "CAR": 4
      },
      "saves": {
        "FOR": 4,
        "DES": 4,
        "SAB": 2
      },
      "skills": {
        "Percepção": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Imprudente",
          "desc": "No início do turno, pode ganhar Vantagem em ataques corpo a corpo, mas ataques contra ele têm Vantagem até o próximo turno."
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
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        }
      ],
      "lore": "Cativo humanoide transformado por elixir alquímico em vigia de ovos escamoso, fanático e imprudente."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_deep_one",
      "source": "ToB",
      "priority": 4,
      "name": "Abissal",
      "en": "Deep One",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 14,
        "INT": 10,
        "SAB": 8,
        "CAR": 12
      },
      "saves": {
        "FOR": 5,
        "CON": 4,
        "CAR": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Fúria Frenética",
          "desc": "Após sofrer 10+ dano em um único ataque, ganha Vantagem e +2 de dano em Garras no próximo turno."
        },
        {
          "name": "Profundezas Eufóticas",
          "desc": "Imune aos efeitos da pressão das profundezas oceânicas."
        }
      ],
      "actions": [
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
      "lore": "Humanoide pisciforme corcunda e escamoso devoto de deuses antigos das profundezas que exige tributos de vilas costeiras."
    },
    {
      "id": "tob_anubian",
      "source": "ToB",
      "priority": 4,
      "name": "Anubiano",
      "en": "Anubian",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 5
      },
      "resistances": [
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
      "senses": "Sentido Sísmico 9 m, Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Primordial",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Pé de Areia",
          "desc": "Desintegra-se em areia para ressurgir a até 3 m sem provocar ataques de oportunidade (pode Esconder-se na areia e passar sob portas)."
        },
        {
          "name": "Vulnerabilidade à Água",
          "desc": "Sofre 2 (1d4) Frio por cada 1,5 m ou 3,8 L de água (10 [4d4] se submerso)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Tempestade de Areia (1/Dia)",
          "save": "FOR CD 13",
          "dmg": "1d6",
          "dmgType": "Cortante",
          "desc": "Cilindro de 1,5 m de raio × 9 m (concentração 10 min, desl. 1,5 m): totalmente obscurecido, entrar/terminar turno causa 3 (1d6) Cortante e TR FOR CD 13 ou Contido (ação FOR CD 13 para sair)."
        }
      ],
      "lore": "Elemental de areia com cabeça de chacal invocado para guardar tumbas no deserto."
    },
    {
      "id": "tob_clockwork_jumping_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha Mecânica Salteadora",
      "en": "Clockwork Jumping Spider",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 54,
      "hpFormula": "12d6 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 12,
        "CON": 12,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 3
      },
      "resistances": [
        "Fogo"
      ],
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum, mas não fala",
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
          "name": "Salto Auxiliado por Fios",
          "desc": "Com Fio Cortante disponível, salta 6 m em qualquer direção carregando até 11 kg."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra em Foice."
        },
        {
          "name": "Garra em Foice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d8+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 10 (2d8 + 1) Cortante."
        },
        {
          "name": "Fio Cortante (Recarga 5–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "4,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 4,5 m. Acerto: 3 (1d4 + 1) Cortante e Agarrado (CD 10); pode se puxar ao espaço do alvo ganhando Vantagem nas Garras em Foice."
        }
      ],
      "lore": "Constructo aracnídeo de guildas de ladrões capaz de saltar vãos de 6 metros com fios cortantes."
    },
    {
      "id": "tob_putrid_haunt",
      "source": "ToB",
      "priority": 4,
      "name": "Assombro Pútrido",
      "en": "Putrid Haunt",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 8,
        "CON": 13,
        "INT": 6,
        "SAB": 11,
        "CAR": 6
      },
      "resistances": [
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Mortalmente Imóvel",
          "desc": "Considerado Invisível quando enterrado na lama do charco."
        },
        {
          "name": "Caminhar do Pântano",
          "desc": "Ignora terreno difícil pantanoso."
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
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Vômito de Sanguessugas (Recarga 6)",
          "desc": "Alvo a 1,5 m fica coberto por 2d6 sanguessugas mortas-vivas (1 Necrótico por sanguessuga no início do turno do alvo, dando PV temporários ao assombro; ação remove 1d3)."
        }
      ],
      "lore": "Cadáver encharcado de pântanos coberto de musgo e hospedeiro de sanguessugas mortas-vivas."
    },
    {
      "id": "tob_bloody_barber",
      "source": "ToB",
      "priority": 4,
      "name": "Barbeiro Sanguinário",
      "en": "Bloody Barber",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 28,
      "hpFormula": "8d6",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 10,
        "INT": 10,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 3,
        "Furtividade": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata ou ferro frio)"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Goblin, Silvestre, Umbralês",
      "habitats": [
        "Urbano",
        "Planar (Faéria)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Retalhador Corpo a Corpo",
          "desc": "Vantagem em ataques contra criaturas no mesmo espaço que ele."
        },
        {
          "name": "Extremamente Rápido",
          "desc": "Pode usar duas ações bônus diferentes por turno."
        },
        {
          "name": "Invasivo",
          "desc": "Entra e permanece no espaço de criaturas hostis sem penalidade."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Navalha."
        },
        {
          "name": "Navalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Cortante."
        },
        {
          "name": "Corte Imundo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Necrótico",
          "save": "SAB CD 15",
          "desc": "Contra alvo agarrado/incapacitado/contido: +6, 6 (1d4 + 4) Cortante + 7 (2d6) Necrótico; alvo e aliados que virem fazem TR SAB CD 15 ou Amedrontados por 1d4 rodadas."
        }
      ],
      "bonusActions": [
        {
          "name": "Escapada Ágil / Larápio",
          "desc": "Realiza Desengajar, Esconder-se, Usar Objeto ou Prestidigitação."
        },
        {
          "name": "Passo da Sombra",
          "desc": "Teleporta-se até 25 m entre áreas de meia-luz/escuridão e ganha Vantagem no primeiro ataque corpo a corpo."
        }
      ],
      "lore": "Assassino sádico da corte unseelie (siabhra) armado com navalha que salta entre sombras e executa duas ações bônus por turno."
    },
    {
      "id": "tob_behtu",
      "source": "ToB",
      "priority": 4,
      "name": "Behtu",
      "en": "Behtu",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 52,
      "hpFormula": "8d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 16,
        "INT": 12,
        "SAB": 11,
        "CAR": 7
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Behtu, Comum, Infernal",
      "habitats": [
        "Costa",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Infusões Icorosas",
          "desc": "Carrega frascos de icor (+4 FOR/CON, 4× desloc., -4 INT/SAB por 2d6 rodadas; não-behtus fazem TR CON CD 14 ou sofrem 3d6 Veneno e Envenenado)."
        }
      ],
      "actions": [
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
          "name": "Lança Curta",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 6/18 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Sopro de Fogo (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "5d8",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 21 (5d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Pigmeu símio de sangue demoníaco devoto de Mechuiti que bebe infusões icorosas (+4 FOR/CON, 4× desl., -4 INT/SAB por 2d6 rodadas)."
    },
    {
      "id": "tob_beli",
      "source": "ToB",
      "priority": 4,
      "name": "Beli",
      "en": "Beli",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 8,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Anão, Comum, Gigante",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Caçadoras Árticas",
          "desc": "Vantagem em Furtividade e Percepção em ambientes gélidos."
        },
        {
          "name": "Regeneração Gélida",
          "desc": "Abaixo de 0°C recupera 3 PV no início do turno (bloqueado por Fogo)."
        },
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Adaga de Gelo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 2 (1d4) Frio."
        },
        {
          "name": "Arco Curto Gélido",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 5 (1d4 + 3) Perfurante mais 2 (1d4) Frio; TR CON CD 13 ou +2 níveis de exaustão até curar o dano gélido (sucesso dá imunidade por 24 h)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Invisibilidade. 3/dia: Toque Necrótico."
        }
      ],
      "lore": "Sprite invernal perversa a serviço de Bórea que embosca viajantes na neve com flechas gélidas exauridoras."
    },
    {
      "id": "tob_roachling_lord",
      "source": "ToB",
      "priority": 4,
      "name": "Lorde Baráteo",
      "en": "Roachling Lord",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Baráteo",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 63,
      "hpFormula": "14d6 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "CON": 3
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 7
      },
      "senses": "Sentido Sísmico 3 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistente",
          "desc": "Vantagem em salvaguardas de Constituição."
        },
        {
          "name": "Desagradável",
          "desc": "Desvantagem em Atuação e Persuasão com não-baráteos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Curta Imunda ou dois de Dardo Imundo."
        },
        {
          "name": "Espada Curta Imunda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Dardo Imundo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Chefe paranoico e astuto de um bando baráteo armado com lâminas besuntadas de veneno imundo."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_clockwork_hound",
      "source": "ToB",
      "priority": 4,
      "name": "Cão de Caça Mecânico",
      "en": "Clockwork Hound",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 14,
        "INT": 1,
        "SAB": 10,
        "CAR": 1
      },
      "saves": {
        "DES": 4,
        "CON": 4
      },
      "skills": {
        "Atletismo": 7,
        "Percepção": 4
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
        },
        {
          "name": "Rastreador Diligente",
          "desc": "Vantagem em Percepção e Sobrevivência ao rastrear."
        },
        {
          "name": "Cerne Explosivo",
          "desc": "Ao ser destruído, explode em 1,5 m: TR DES CD 12 ou 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante."
        },
        {
          "name": "Língua Oscilante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "4,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "save": "FOR CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 4,5 m. Acerto: 9 (1d8 + 5) Cortante; TR FOR CD 13 ou Caído."
        }
      ],
      "lore": "Sabujo autômato parceiro dos caçadores mecânicos, animado por espírito de cão de caça para rastrear presas incansavelmente."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_ink_devil",
      "source": "ToB",
      "priority": 4,
      "name": "Diabo do Nanquim",
      "en": "Ink Devil",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 54,
      "hpFormula": "12d6 + 12",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 12,
        "INT": 20,
        "SAB": 8,
        "CAR": 18
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Arcanismo": 9,
        "Enganação": 8,
        "Furtividade": 8,
        "História": 9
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Celestial, Comum, Dracônico, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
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
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 14 (3d6 + 4) Cortante."
        },
        {
          "name": "Pergaminho Corrompido",
          "desc": "Ao toque, corrompe pergaminho mágico (usá-lo exige TR INT CD 13 ou inverte o alvo da magia)."
        },
        {
          "name": "Marca do Diabo",
          "save": "DES CD 13",
          "desc": "Espirra tinta em alvo a até 4,5 m: TR DES CD 13 ou recebe selo infernal (demônios têm Vantagem em ataques mágicos; alvo tem Desvantagem em TR contra diabos; Remover Maldição remove)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Detectar Magia, Escrita Ilusória, Invisibilidade, Teleporte (pessoal + 23 kg). 1/dia cada: Aliado Extraplanar (1d4+1 Lêmures ou 1 Diabo do Nanquim), Glifo de Proteção."
        }
      ],
      "bonusActions": [
        {
          "name": "Tiradores de Concentração",
          "save": "SAB CD 13",
          "desc": "Criatura a até 9 m faz TR SAB CD 13 ou perde a concentração até o próximo turno."
        }
      ],
      "lore": "Escriba diabólico covarde e bibliófilo de dedos em ponta de pena que adultera documentos e sabota conjuradores."
    },
    {
      "id": "tob_paper_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco de Papel",
      "en": "Paper Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 78,
      "hpFormula": "12d6 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 30
      },
      "attrs": {
        "FOR": 7,
        "DES": 17,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 13
      },
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Anão, Comum, Dracônico, Élfico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Arquivamento",
          "desc": "Dobra-se em formato plano para se camuflar como livro em estantes."
        },
        {
          "name": "Dobra Nova (Recarga 5–6)",
          "desc": "Ajusta livremente seu tamanho entre Miúdo e Médio sem alterar estatísticas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garras e um de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 13 (3d6 + 3) Cortante."
        },
        {
          "name": "Cauda (Recarga 5–6)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "5d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 20 (5d6 + 3) Cortante; TR CON CD 13 ou Incapacitado por 1 rodada."
        }
      ],
      "lore": "Draco de origami vivo que se esconde dobrado em estantes de bibliotecas apagando ou corrigindo manuscritos."
    },
    {
      "id": "tob_cave_dragon_wyrmling",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão das Cavernas Filhote",
      "en": "Cave Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "fly": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 8,
        "SAB": 10,
        "CAR": 12
      },
      "saves": {
        "DES": 3,
        "CON": 5,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 2
      },
      "immunities": [
        "Ácido",
        "Trovão",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 12",
      "languages": "Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Escavador de Túneis",
          "desc": "Escava rocha sólida a metade do deslocamento deixando túnel de 1,5 m × 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Sopro Venenoso (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou 14 (4d6) Veneno e Envenenado até descanso curto/longo (metade sem envenenar em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, sem componentes materiais. 3/dia: Escuridão."
        }
      ],
      "lore": "Filhote cego e voraz de dragão das cavernas capaz de abrir túneis em rocha sólida."
    },
    {
      "id": "tob_void_dragon_wyrmling",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão do Vazio Filhote",
      "en": "Void Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 17,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 17,
        "INT": 12,
        "SAB": 9,
        "CAR": 17
      },
      "saves": {
        "DES": 4,
        "CON": 5,
        "SAB": 1,
        "CAR": 5
      },
      "skills": {
        "Furtividade": 2,
        "Percepção": 3
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Dialeto do Vazio, Dracônico",
      "habitats": [
        "Montanha",
        "Planar (Plano Astral)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Frio do Vazio",
          "desc": "Todo dano de Frio causado ignora resistência a Frio (mas não imunidade)."
        },
        {
          "name": "Habitantes do Vazio",
          "desc": "Não precisa respirar, comer, beber ou dormir; desliza pelos ventos solares entre as estrelas."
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
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES CD 13",
          "desc": "Sopro de Gravidade (cubo 4,5 m: TR DES CD 13 ou Contido) ou Sopro de Flama Estelar (cone 4,5 m: TR DES CD 13 ou 10 [3d6] Fogo + 10 [3d6] Radiante, metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Torção do Vazio",
          "desc": "+2 na CA contra ataque à distância; fazendo-o errar, redireciona para outra criatura a até 9 m."
        }
      ],
      "lore": "Filhote estelar nascido no vazio espacial já capaz de torcer o espaço contra projéteis."
    },
    {
      "id": "tob_sea_dragon_wyrmling",
      "source": "ToB",
      "priority": 4,
      "name": "Dragão dos Mares Filhote",
      "en": "Sea Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 17,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 13,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 2,
        "CON": 4,
        "SAB": 2,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 2,
        "Percepção": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dracônico, Primordial",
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Sopro de Maré (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "2d10",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Frio",
          "desc": "Cone de 4,5 m: TR DES CD 12 ou 11 (2d10) Concussão + 11 (2d10) Frio, empurrado 4,5 m e Caído (metade em sucesso)."
        }
      ],
      "lore": "Filhote anfíbio de dragão dos mares que caça em cardumes próximos a recifes costeiros."
    },
    {
      "id": "tob_eala",
      "source": "ToB",
      "priority": 4,
      "name": "Eala",
      "en": "Eala",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 40,
      "hpFormula": "9d6 + 9",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 2,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Sombral)"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lâminas da Asa."
        },
        {
          "name": "Lâminas da Asa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 11",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone de 6 m (derrete metais macios soltos): TR DES CD 11 ou 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Canto do Cisne",
          "save": "CAR CD 13",
          "desc": "Ao cair a 0 PV, canta melodia: criaturas a 6 m que ouçam fazem TR CAR CD 13 ou ficam Incapacitadas (desl. 0) por 1 rodada."
        }
      ],
      "lore": "Cisne do Plano das Sombras de penas metálicas cortantes que derrete ouro e prata para alimentar sua plumagem."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_eel_hound",
      "source": "ToB",
      "priority": 4,
      "name": "Enguia Caçadora",
      "en": "Eel Hound",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 13,
        "INT": 6,
        "SAB": 13,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre",
      "habitats": [
        "Costa",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Saliva Escorregadia",
          "desc": "Após 2 rodadas, cobre 1,5 m × 1,5 m como magia Graxa por 1 hora."
        },
        {
          "name": "Mordida Deslizante",
          "desc": "Alvo que ela ataque não pode fazer ataques de oportunidade contra ela até o próximo turno."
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
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante e Agarrado (CD 14)."
        }
      ],
      "lore": "Fera feérica anfíbia metade cão, metade enguia que embosca presas em trilhas ribeirinhas cobertas com sua saliva escorregadia."
    },
    {
      "id": "tob_flame_scourged_scion",
      "source": "ToB",
      "priority": 4,
      "name": "Espectro Flamejante",
      "en": "Flame-Scourged Scion",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 87,
      "hpFormula": "25d6",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 18,
        "CON": 10,
        "INT": 4,
        "SAB": 16,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Ignan",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Plano Elemental do Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Cobertura da Luz do Fogo / Iluminação",
          "desc": "Meia-luz 9 m; +2 Furtividade em luz de chamas (+4 escondido dentro do fogo)."
        },
        {
          "name": "Sensibilidade à Luz Mágica",
          "desc": "Desvantagem em ataques e testes sob luz mágica."
        },
        {
          "name": "Susceptibilidade à Água",
          "desc": "3 Frio a cada 1,5 m na água ou 3,8 L derramados."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Concussão."
        },
        {
          "name": "Toque Combustivo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "1d10",
          "dmgType": "Fogo",
          "desc": "Ao acertar Pancada, alvo faz TR DES CD 13 ou pega fogo sofrendo 5 (1d10) Fogo no início de cada turno até ação para apagar."
        }
      ],
      "lore": "Eco rancoroso de um elemental do fogo humilhado longe de seu plano que incendeia indiscriminadamente tudo o que toca."
    },
    {
      "id": "tob_giant_ant",
      "source": "ToB",
      "priority": 4,
      "name": "Formiga Gigante",
      "en": "Giant Ant",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 52,
      "hpFormula": "7d10 + 14",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 15,
        "INT": 1,
        "SAB": 9,
        "CAR": 2
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Ferroada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Concussão, Agarrado (CD 12) e Contido."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "4d10 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante mais 22 (4d10) Veneno (TR CON CD 12 metade do veneno)."
        }
      ],
      "lore": "Formiga soldada do tamanho de um pônei armada com mandíbulas serrilhadas e ferrão letal."
    },
    {
      "id": "tob_cobbleswarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Pedras",
      "en": "Cobbleswarm",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 11,
        "CON": 11,
        "INT": 5,
        "SAB": 12,
        "CAR": 5
      },
      "resistances": [
        "Concussão",
        "Cortante",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel, indistinguível de pedras normais de pavimento."
        },
        {
          "name": "Chão Movente",
          "desc": "Entrar ou iniciar turno no espaço da fúria exige TR DES CD 13 ou Caído (exige Acrobacia para levantar-se ali)."
        }
      ],
      "actions": [
        {
          "name": "Ferroadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "0 m",
          "dmg": "4d4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alvo no espaço da fúria. Acerto: 10 (4d4) Perfurante (5 [2d4] com ≤50% PV)."
        }
      ],
      "bonusActions": [
        {
          "name": "Rolam e Se Deslocam",
          "desc": "Empurra 1,5 m uma criatura Caída em seu espaço."
        }
      ],
      "lore": "Enxame de pavipípedos — pequenos crustáceos idênticos a paralelepípedos — que derrubam invasores e os rolam para armadilhas."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_tendril_puppet",
      "source": "ToB",
      "priority": 4,
      "name": "Fantoche de Gavinhas",
      "en": "Tendril Puppet",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 34,
      "hpFormula": "4d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 18,
        "INT": 6,
        "SAB": 6,
        "CAR": 8
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 9 m (18 m na selva do lorde; cego além); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Andarilho Verde",
          "desc": "Ignora restrições de movimento e danos causados por vegetação rasteira natural."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Regeneração / Mente-Raiz",
          "desc": "Na selva natal: recupera 5 PV/turno, Percepção às Cegas 18 m, sucesso automático em Percepção e nunca surpreendido."
        }
      ],
      "actions": [
        {
          "name": "Lança Assegai",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou 6/18 m. Acerto: 6 (1d6 + 3) ou 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Projétil de Espinhos",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "DES CD 13",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 12 (2d8 + 3) Perfurante e explode em 3 m (outros fazem TR DES CD 13 ou 4 [1d8] Perfurante, metade em sucesso)."
        }
      ],
      "lore": "Humanoide ou fera tomado por vinhas do Lorde das Vinhas que luta até a morte conectado à mente-raiz da selva."
    },
    {
      "id": "tob_kobold_alchemist",
      "source": "ToB",
      "priority": 4,
      "name": "Kobold Alquimista",
      "en": "Kobold Alchemist",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 15,
        "INT": 16,
        "SAB": 9,
        "CAR": 8
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Arcanismo": 5,
        "Medicina": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Subterrâneo",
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque à Distância: +5, alcance 6/18 m. Acerto: 5 (1d4 + 3) Perfurante mais 5 (2d4) Veneno."
        },
        {
          "name": "Proteção Alquímica (Recarga Descanso Curto)",
          "desc": "Até 6 aliados a 3 m ganham resistência a Veneno (ou ao tipo do Boticário) por 10 min."
        },
        {
          "name": "Frasco Explosivo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "5d6",
          "dmgType": "Veneno",
          "desc": "Raio 4,5 m a até 9 m: TR DES CD 13 ou 17 (5d6) Veneno (ou tipo do Boticário) e Envenenado 1 min (metade sem envenenar em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Boticário",
          "desc": "Escolhe resistência a Ácido, Frio ou Fogo (também altera o tipo de dano do Frasco Explosivo e da Proteção Alquímica)."
        }
      ],
      "lore": "Boticário kobold imprudente carregado de frascos voláteis que protege o clã com vapores alquímicos."
    },
    {
      "id": "tob_kot_bayun",
      "source": "ToB",
      "priority": 4,
      "name": "Kot Bayun",
      "en": "Kot Bayun",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 13,
        "INT": 12,
        "SAB": 16,
        "CAR": 17
      },
      "saves": {
        "DES": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Cura Folclórica",
          "desc": "Ouvir seus contos por 1 h concede Restauração Menor à vontade ou Restauração Maior (1/semana)."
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
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 14 (2d10 + 3) Cortante."
        },
        {
          "name": "Canção de Ninar",
          "save": "CAR CD 13",
          "desc": "Alvo a até 30 m (1 novo alvo por rodada): TR CAR CD 13 ou adormece (afeta até elfos, com Vantagem; repete TR ao fim do turno; imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. 3/dia cada: Invisibilidade (pessoal), Névoa Obscurecente. 1/dia: Piscar."
        }
      ],
      "lore": "Pantera mágica falante e eloquente que adormece presas com canções de ninar, mas cujos poemas podem curar aflições severas."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_myling",
      "source": "ToB",
      "priority": 4,
      "name": "Mailingue",
      "en": "Myling",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d6 + 10",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Enfeitiçado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (2d4 + 2) Cortante e Agarrado (CD 12; se já agarrado, acerta automaticamente)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 8 (2d6 + 1) Cortante."
        },
        {
          "name": "Enterrados Vivos",
          "desc": "No local escolhido para sepultamento, afunda na terra levando a vítima agarrada (em 2 turnos enterra totalmente: Atordoada e sufocando; Atletismo CD 20 única tentativa para escapar)."
        }
      ],
      "lore": "Alma de criança ou viajante insepulto que salta nas costas de andarilhos exigindo ser carregado até o túmulo para enterrá-los vivos."
    },
    {
      "id": "tob_shellycoat",
      "source": "ToB",
      "priority": 4,
      "name": "Manto de Conchas",
      "en": "Shellycoat",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 16,
        "INT": 13,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 1
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Gigante, Silvestre",
      "habitats": [
        "Costa",
        "Pântano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 3 PV/turno (bloqueado por Fogo)."
        },
        {
          "name": "Observador Furtivo / Petrificação na Luz Solar",
          "desc": "Vantagem em Furtividade e Percepção auditiva; petrifica após 2d4 turnos de sol direto."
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
          "reach": "4,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "save": "FOR CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 4,5 m. Acerto: 12 (2d8 + 3) Cortante, Agarrado (CD 13), Contido e Envenenado (TR FOR CD 13 evita envenenar; desloca alvo 4,5 m com Ação Bônus)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Sem componentes. 1/dia cada: Escuridão, Névoa Obscurecente, Respirar na Água (se usando o casaco)."
        }
      ],
      "lore": "Feérico atarracado parente de trolls (troll das pontes) vestido com casaco de conchas que estica braços longos para puxar viajantes para debaixo d'água."
    },
    {
      "id": "tob_leng_merchant",
      "source": "ToB",
      "priority": 4,
      "name": "Mercador de Leng",
      "en": "Denizen of Leng",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 18,
        "INT": 14,
        "SAB": 16,
        "CAR": 22
      },
      "saves": {
        "DES": 4,
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 4,
        "Enganação": 8,
        "Percepção": 5
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 15",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Ártico",
        "Deserto",
        "Planar (Plano Astral)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV/turno (bloqueado por Radiante; mesmo morto, ressurge em cripta de Leng)."
        },
        {
          "name": "Marinheiros do Vazio",
          "desc": "Viaja pelo vácuo espacial sem sofrer dano."
        }
      ],
      "actions": [
        {
          "name": "Arpão Etéreo",
          "atkType": "À Distância",
          "atkBonus": 8,
          "range": "9 m",
          "dmg": "1d8+6",
          "dmgType": "Necrótico",
          "save": "SAB CD 13",
          "desc": "Ignora armaduras (conta apenas DES na CA). Acerto: 10 (1d8 + 6) Necrótico; TR SAB CD 13 ou Agarrado (CD 13)."
        },
        {
          "name": "Cimitarra Psíquica",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante mais 3 (1d6) Psíquico."
        },
        {
          "name": "Rede de Seda de Aranha com Ganchos (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/15 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "extraDmg": "3d12 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 3 (1d6) Perfurante + 19 (3d12) Veneno (TR CON CD 14 metade do veneno) e Contido."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 16, sem componentes materiais. À vontade: Compreender Idiomas, Ilusão Menor. 3/dia cada: Disfarçar-se, Sugestão. 1/dia cada: Forma Etérea, Sonho."
        }
      ],
      "bonusActions": [
        {
          "name": "Encarada do Vazio",
          "desc": "Enxerga através de portas e além de esquinas."
        }
      ],
      "lore": "Escravagista mascarado e interplanar de patas caprinas e dentes de tubarão que navega pelo vazio com redes de seda de Leng."
    },
    {
      "id": "tob_noctiny",
      "source": "ToB",
      "priority": 4,
      "name": "Noctíneo",
      "en": "Noctiny",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Noctíneo",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 16
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum e o idioma de sua mestre fext",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Ira do Pacto",
          "desc": "Arma mágica soma CAR ao dano (já incluído)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Cajado do Pacto",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m (mágico). Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Concussão."
        },
        {
          "name": "Conjuração (3º nível)",
          "desc": "Carisma, CD 13 (+5 ataque). Truques: Raio Místico, Rajada de Veneno, Toque Necrótico. 1º (4): Armadura de Agathys, Danação, Enfeitiçar Pessoa, Repreensão Diabólica. 2º (2): Coroa da Loucura, Passo Nebuloso."
        }
      ],
      "lore": "Humanoide corrompido coberto de cinzas e pó de ossos que serve como acólito e bucha de canhão das mortas-vivas fexts."
    },
    {
      "id": "tob_clone_rat",
      "source": "ToB",
      "priority": 4,
      "name": "Rato Clonador",
      "en": "Clone Rat",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d4 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 4.5,
        "climb": 4.5,
        "swim": 4.5
      },
      "attrs": {
        "FOR": 2,
        "DES": 17,
        "CON": 14,
        "INT": 2,
        "SAB": 13,
        "CAR": 2
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Moléstia da Dobra",
          "desc": "Vítima expele um clone natimorto a cada descanso longo, ficando Incapacitada 1 h (2 sucessos em TR CON CD 12 curam)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante (ao fim do encontro, mordidos fazem TR CON CD 12 ou contraem Moléstia da Dobra)."
        }
      ],
      "bonusActions": [
        {
          "name": "Duplicação Arcana (Recarga 10 min)",
          "desc": "Por 4 rodadas, quadruplica o número de ratos vivos (máx. 20; clones têm 4 PV, CA 13 e duram 1 min; Natureza/Percepção CD 15 acha o original)."
        }
      ],
      "lore": "Roedor mutante nascido de uma magia Clone descontrolada que se quadruplica a cada rodada até somar 20 clones."
    },
    {
      "id": "tob_thirster",
      "source": "ToB",
      "priority": 4,
      "name": "Sedento",
      "en": "Thirster (Parched One)",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 15,
        "INT": 6,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 5
      },
      "resistances": [
        "Concussão",
        "Necrótico"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sede",
          "desc": "Raio 9 m: iniciar ou entrar no turno exige TR CON CD 12 ou +1 nível de exaustão (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Turbante Mordaz."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Turbante Mordaz",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d4+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 5 (1d4 + 3) Necrótico (reduz PV máx. igualmente se alvo falhou contra Sede neste encontro, até zerar exaustão)."
        },
        {
          "name": "Aridez (1/Dia)",
          "save": "CON CD 13",
          "dmg": "2d8",
          "dmgType": "Necrótico",
          "desc": "Raio 6 m: transforma líquidos não mágicos em pó e seres vivos sofrem 9 (2d8) Necrótico (TR CON CD 13 metade; Plantas, Gosmas e aquáticos têm Desvantagem)."
        }
      ],
      "lore": "Viajante morto de sede no deserto que contamina oásis e irradia uma aura ressecante de exaustão."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_shadhavar",
      "source": "ToB",
      "priority": 4,
      "name": "Shadhavar",
      "en": "Shadhavar",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 97,
      "hpFormula": "13d10 + 26",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 14,
        "INT": 8,
        "SAB": 10,
        "CAR": 16
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m (funciona em escuridão mágica); Percepção passiva 12",
      "languages": "Entende Élfico e Umbralês, mas não fala",
      "habitats": [
        "Floresta",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Visão das Sombras",
          "desc": "Enxerga normalmente em escuridão mágica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Chifre e um de Cascos."
        },
        {
          "name": "Chifre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m (mágico). Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "3d6+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Concussão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes. À vontade: Disfarçar-se (cavalo ou unicórnio). 2/dia: Escuridão (centrada nele)."
        }
      ],
      "bonusActions": [
        {
          "name": "Melodia Lamuriosa (3/Dia)",
          "save": "SAB CD 13",
          "desc": "Criaturas a 18 m que ouçam: TR SAB CD 13 ou Enfeitiçadas, Incapacitadas e desl. 0 até seu próximo turno (Vantagem nos ataques contra elas)."
        }
      ],
      "lore": "Corcel sombrio semelhante a um unicórnio ressecado cujo chifre oco entoa melodias paralisantes para atrair presas."
    },
    {
      "id": "tob_tosculi_warrior",
      "source": "ToB",
      "priority": 4,
      "name": "Tôsculi Guerreiro",
      "en": "Tosculi Warrior",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 58,
      "hpFormula": "9d6 + 27",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 20,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 12
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Tôsculi",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Deslizar",
          "desc": "Até 2 tôsculis podem dividir o mesmo espaço com Vantagem nos ataques."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida, um de Garras e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 7 (1d4 + 5) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 10 (2d4 + 5) Cortante."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d4 + 5) Perfurante; TR CON CD 13 ou Paralisado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Preparar Hospedeiro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d4+5",
          "dmgType": "Perfurante",
          "desc": "Contra alvo Paralisado (crítico automático já incluso): 10 (2d4 + 5) Perfurante e Paralisado por 8 h (Medicina CD 20 ou cura de doença encerra)."
        }
      ],
      "lore": "Soldado vespeano que paralisa vítimas por horas para levá-las como hospedeiros vivos dos ovos da rainha."
    },
    {
      "id": "tob_uraeus",
      "source": "ToB",
      "priority": 4,
      "name": "Uréu",
      "en": "Uraeus",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 40,
      "hpFormula": "9d4 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 14",
      "languages": "Entende Celestial e Comum, mas não fala",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora de alcance."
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
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante + 9 (2d8) Veneno; TR CON CD 12 ou Envenenado 1 min sofrendo 9 (2d8) Fogo/turno (repete TR ao fim do turno)."
        },
        {
          "name": "Sopro Abrasador (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m: TR DES CD 12 ou 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Vínculo de Proteção",
          "desc": "Vincula-se a aliado voluntário a 1,5 m sabendo direção, distância e estado de saúde dele."
        }
      ],
      "reactions": [
        {
          "name": "Salvadora Vinculada",
          "desc": "Transfere dano sofrido pelo protegido vinculado para si mesma (ignorando resistências/imunidades)."
        }
      ],
      "lore": "Serpente celestial lápis-lazúli de asas de bronze que se vincula a protegidos dignos e absorve seus ferimentos."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_crinaea",
      "source": "ToB2",
      "priority": 5,
      "name": "Crineia",
      "en": "Crinaea",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 14,
        "SAB": 12,
        "CAR": 17
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "resistances": [
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Forma Aquosa / Vinculada à Água",
          "desc": "Invisível totalmente submersa e passa por 2,5 cm; ganha 1 nível de exaustão/dia longe de sua fonte (vincula-se a nova em descanso longo)."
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
          "extraDmg": "2d6 Frio",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Frio."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Rajada de Veneno. 3/dia cada: Criar Água, Purificar Alimentos (água). 1/dia cada: Disfarçar-se, Névoa Obscurecente, Proteção contra Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Maldição da Crineia",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Envenena até 3,8 L de água retirada de sua fonte a até 90 m (mesmo ingerida há ≤30 min): TR CON CD 13 ou 18 (4d8) Veneno e Envenenado 1 h (metade sem envenenar)."
        }
      ],
      "lore": "Ninfa aquática sociável ligada a poços e fontes que oferece água pura a educados, mas pode envenenar até a água já ingerida por grosseiros."
    },
    {
      "id": "tob2_derro_explorer",
      "source": "ToB2",
      "priority": 5,
      "name": "Derro Explorador",
      "en": "Derro Explorer",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Qualquer Não Bom",
      "cr": "2",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d6 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Atletismo": 3,
        "Percepção": 3,
        "Furtividade": 5,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Anão, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Viajante das Cavernas / Insanidade",
          "desc": "Ignora terreno difícil rochoso e tem Vantagem para escalá-lo; Vantagem em TR contra Enfeitiçado/Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 6 (1d6 + 3) Cortante (+1d6 contra Humanoides) + 7 (2d6) Veneno (TR CON CD 12 metade)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 12",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante (+1d6 contra Humanoides) + 7 (2d6) Veneno (TR CON CD 12 metade)."
        }
      ],
      "lore": "Batedor subterrâneo derro equipado com botas de escalada e lâminas envenenadas especializado em caçar humanoides."
    },
    {
      "id": "tob2_boreal_dragon_wyrmling",
      "source": "ToB2",
      "priority": 5,
      "name": "Dragão Boreal Filhote",
      "en": "Boreal Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 17,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 18,
        "swim": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 11,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "DES": 2,
        "CON": 4,
        "SAB": 3,
        "CAR": 3
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 5,
        "Furtividade": 2
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d10 + 3) Perfurante."
        },
        {
          "name": "Sopro de Brasas (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "4d10",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m: TR DES CD 12 ou 22 (4d10) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Filhote de dragão boreal coberto de pelagem nevada e temperamento impetuoso."
    },
    {
      "id": "tob2_chimeric_phantom",
      "source": "ToB2",
      "priority": 5,
      "name": "Fantasma Quimérico",
      "en": "Chimeric Phantom",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 11,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 13,
        "CON": 10,
        "INT": 13,
        "SAB": 14,
        "CAR": 12
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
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
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Idiomas que suas almas conheciam em vida",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Loucura Aterradora",
          "desc": "Iniciar turno a 3 m exige TR SAB CD 12 ou Amedrontado até próx. turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Aperto Enlouquecedor."
        },
        {
          "name": "Aperto Enlouquecedor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Necrótico",
          "desc": "Acerto: 9 (2d6 + 2) Necrótico."
        }
      ],
      "lore": "Amálgama insano de fragmentos de almas descartados por um kachlian cujos rostos mudam sem parar em tormento."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_hoarfrost_drake",
      "source": "ToB2",
      "priority": 5,
      "name": "Draco da Geada",
      "en": "Hoarfrost Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "CON": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 27 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Caminhar no Gelo / Escamas Gélidas",
          "desc": "Ignora terreno difícil/escalada no gelo; Vantagem para escapar de agarrão."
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
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Frio",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 2 (1d4) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante."
        },
        {
          "name": "Nuvem de Geada (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Frio",
          "desc": "Raio 6 m: TR CON CD 14 ou 14 (4d6) Frio e TR DES CD 12 ou derruba o que segura; área vira terreno difícil escorregadio (TR DES CD 14 ou Caído)."
        }
      ],
      "reactions": [
        {
          "name": "Escorregão Retaliatório",
          "desc": "Ao ser agarrado, tenta escapar imediatamente; se conseguir, faz um ataque de Mordida no agressor."
        }
      ],
      "lore": "Lacaio cruel de dragões brancos coberto de espinhos congelados que odeia fogo e zomba de inimigos escorregando em seu gelo."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_egret_harpy",
      "source": "ToB2",
      "priority": 5,
      "name": "Harpia-Garça",
      "en": "Egret Harpy",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 17,
        "INT": 11,
        "SAB": 14,
        "CAR": 15
      },
      "skills": {
        "Acrobacia": 4,
        "Natureza": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Pântano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Lança e um de Garras."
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
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Golpe de Asas (Recarga 5–6)",
          "save": "FOR CD 13",
          "dmg": "3d6",
          "dmgType": "Concussão",
          "desc": "Médios ou menores a 1,5 m: TR FOR CD 13 ou 10 (3d6) Concussão e Caído (metade sem cair)."
        },
        {
          "name": "Canção Guia",
          "save": "SAB CD 12",
          "desc": "Humanoides/gigantes escolhidos a 90 m ganham Vantagem em Sobrevivência e ignoram terreno difícil pantanoso (mantido com Ação Bônus; encerrar com Ação conjura Sugestão em Massa CD 12 1/dia)."
        },
        {
          "name": "Conjuração Inata (3/Dia)",
          "desc": "Conjura Sugestão (Carisma, sem componentes materiais)."
        }
      ],
      "lore": "Harpia pernalta protetora dos pântanos, muito mais hospitaleira que suas primas, que guia viajantes respeitosos em segurança."
    },
    {
      "id": "tob2_initiate_of_the_elder_elementals",
      "source": "ToB2",
      "priority": 5,
      "name": "Iniciado dos Elementais Anciões",
      "en": "Initiate of the Elder Elementals",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Qualquer Mau",
      "cr": "2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 15,
        "INT": 16,
        "SAB": 11,
        "CAR": 12
      },
      "saves": {
        "CON": 4,
        "INT": 5
      },
      "skills": {
        "Intimidação": 3,
        "Religião": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Dracônico, Primordial",
      "habitats": [
        "Subterrâneo",
        "Montanha"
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
          "name": "Bênção dos Elementais Anciões",
          "desc": "Vantagem em TR contra magias/efeitos de Ácido, Frio, Fogo ou Elétrico."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Dádiva dos Elementais Anciões",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "2d6",
          "dmgType": "Elemental",
          "desc": "Acerto: 7 (2d6) Ácido, Frio, Fogo ou Elétrico e alvo tem Desvantagem no próx. TR contra magia dele desse elemento."
        },
        {
          "name": "Conjuração (Mago 5º nível)",
          "desc": "Inteligência, CD 13 (+5 ataque). Truques: Borrifada Ácida, Luz, Mãos Mágicas, Raio de Gelo. 1º (4): Mãos Flamejantes, Armadura Arcana (CA 15), Escudo Arcano. 2º (3): Lufada de Vento, Passo Nebuloso, Raio Ardente. 3º (2): Relâmpago, Tempestade de Granizo."
        }
      ],
      "bonusActions": [
        {
          "name": "Versatilidade Elemental",
          "desc": "Troca o tipo de dano da magia que conjurar entre Ácido, Frio, Fogo e Elétrico."
        }
      ],
      "lore": "Cultista kobold de uma cabala elemental capaz de transmutar livremente o elemento de suas magias arcanas."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_rock_roach",
      "source": "ToB2",
      "priority": 5,
      "name": "Barata-de-Rocha",
      "en": "Rock Roach",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 16,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 17,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "resistances": [
        "Concussão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Cérebro Duplo",
          "desc": "Continua funcionando sem a cabeça; enquanto tem ambos os cérebros, usa CON no lugar de INT em TR INT."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas ou dois Cuspes Ácidos."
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
          "name": "Cuspe Ácido",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Ácido",
          "desc": "Acerto: 5 (1d6 + 2) Ácido + 3 (1d6) Ácido no início do próx. turno salvo Reação para limpar."
        }
      ],
      "lore": "Inseto subterrâneo de dois cérebros que dissolve paredes de pedra com saliva ácida e fornece carapaça para armadura (CA 14 + DES máx. 2, 200 po)."
    },
    {
      "id": "tob2_swampgas_bubble",
      "source": "ToB2",
      "priority": 5,
      "name": "Bolha de Gás do Pântano",
      "en": "Swampgas Bubble",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 8,
      "hp": 59,
      "hpFormula": "7d8 + 28",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 7,
        "CON": 18,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Concussão",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Quique de Concussão / Morte Ígnea",
          "desc": "Dano de Concussão a empurra 3 m sem ferir (TR FOR CD 13 se presa); com ≤metade dos PV, qualquer dano de Fogo a explode em 6 m (TR DES CD 13 ou 7 [2d6] Fogo)."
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
          "extraDmg": "1d8 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 4 (1d8) Veneno."
        },
        {
          "name": "Aperto Sufocante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão; Médio ou menor tem cabeça envolta (Cego, 9 [2d8] Veneno/turno e sufoca; ação FOR CD 13 solta; larga ao desmaiar)."
        }
      ],
      "lore": "Bolha azulada flutuante que quica com pancadas, envolve cabeças para sugar gás carbônico e explode em fogo ao ser ferida."
    },
    {
      "id": "tob2_tree_skinner",
      "source": "ToB2",
      "priority": 5,
      "name": "Esfoladora de Árvores",
      "en": "Tree Skinner",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 13,
        "INT": 14,
        "SAB": 15,
        "CAR": 18
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Abissal, Élfico, Infernal, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aparência Falsa (Forma de Árvore)",
          "desc": "Imóvel dentro de árvore, indistinguível de árvore comum."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Cortante; TR CON CD 13 ou 7 (2d6) Veneno e Envenenado até fim do próx. turno."
        },
        {
          "name": "Chicote de Vinha (Forma de Árvore)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "6 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão; Grande ou menor fica Agarrado (CD 13; máx. 2)."
        },
        {
          "name": "Espremer (Forma de Árvore)",
          "desc": "Faz um Chicote de Vinha em alvo agarrado: acerto impede respiração e componentes verbais até escapar."
        }
      ],
      "bonusActions": [
        {
          "name": "Habitar Árvore",
          "desc": "Entra/sai de árvore Média+ (CA 15, desl. 0, Sentido Sísmico 9 m, vuln. Fogo; árvore morre aos 15 PV dela ou após 3 dias)."
        }
      ],
      "lore": "Dríade corrompida por bruxas da noite que possui e apodrece árvores por dentro para massacrar comunidades feéricas."
    },
    {
      "id": "tob2_dragon_skeleton",
      "source": "ToB2",
      "priority": 5,
      "name": "Esqueleto de Dragão Prateado Filhote",
      "en": "Dragon Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 17,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 17,
        "INT": 8,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "DES": 2,
        "CON": 5,
        "SAB": 2,
        "CAR": 1
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante."
        },
        {
          "name": "Armas de Sopro (Recarga 5–6)",
          "save": "DES/CON CD 13",
          "dmg": "4d8",
          "dmgType": "Perfurante",
          "desc": "Cone de 4,5 m: Sopro de Estilhaços (TR DES CD 13 ou 18 [4d8] Perfurante, metade em sucesso) ou Sopro Nocivo (TR CON CD 13 ou Envenenado 1 min)."
        }
      ],
      "lore": "Exemplo do modelo Esqueleto de Dragão (qualquer dragão verdadeiro: Morto-Vivo LM, INT ≤8, SAB 10, CAR 8, sem perícias/conjuração, vuln. Concussão, imune Veneno/Exaustão/Envenenado, Sopro de Estilhaços/Nocivo em cone de 4,5/9/18/27 m)."
    },
    {
      "id": "tob2_qiqirn",
      "source": "ToB2",
      "priority": 5,
      "name": "Qiqirn",
      "en": "Qiqirn",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 38,
      "hpFormula": "7d6 + 14",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 18,
        "CON": 15,
        "INT": 5,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "CON": 4,
        "SAB": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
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
          "name": "Autoaversão",
          "desc": "Dizer 'qiqirn' com ação + Intimidação força TR SAB CD = teste ou Amedrontado 1 turno (imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "save": "FOR CD 12",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante + 4 (1d8) Necrótico; TR FOR CD 12 ou Caído."
        },
        {
          "name": "Ganido Espiritual",
          "save": "SAB CD 12",
          "dmg": "2d8",
          "dmgType": "Necrótico",
          "desc": "Alvo a 9 m que ouça: TR SAB CD 12 ou 9 (2d8) Necrótico (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Lamento Aterrorizante",
          "save": "SAB CD 12",
          "desc": "Ao sofrer dano, o agressor que o ouça faz TR SAB CD 12 ou fica Amedrontado até fim do próx. turno."
        }
      ],
      "lore": "Cão pelado ártico de dorso eriçado que serve de receptáculo involuntário para almas condenadas e foge se alguém gritar seu nome."
    },
    {
      "id": "tob2_rotsam",
      "source": "ToB2",
      "priority": 5,
      "name": "Rotsam",
      "en": "Rotsam",
      "size": "Miúdo",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d4 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 5,
        "DES": 16,
        "CON": 14,
        "INT": 1,
        "SAB": 9,
        "CAR": 6
      },
      "immunities": [
        "Necrótico"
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
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo",
          "desc": "Passa por aberturas de 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Mordida Doentia",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante + 10 (3d6) Necrótico e gruda causando 10 (3d6) Necrótico/turno (ação FOR CD 12 solta; terminar turno grudado exige TR CON CD 12 ou Podridão do Brejo: -7 [2d6] PV máx./24 h e cheiro de podridão)."
        }
      ],
      "lore": "Globo viscoso necrótico que se prende como sanguessuga para apodrecer carne viva e morta."
    },
    {
      "id": "tob2_scrofin",
      "source": "ToB2",
      "priority": 5,
      "name": "Scrofin",
      "en": "Scrofin",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 18,
        "INT": 9,
        "SAB": 9,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Planície",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Lutador Experiente / Implacável",
          "desc": "Agarra até 2 tamanhos maiores sem penalidade de movimento (Médios/menores têm Desv. para escapar); 1/descanso reduz queda a 0 PV por ≤10 dano para 1 PV."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Punho e uma Chifrada, ou dois Punhos."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão e Agarrado (CD 13; máx. 1; crítico força TR CON CD 13 ou Atordoado 1 turno)."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Rápido para a Ira (1/Descanso)",
          "desc": "Ferido em desafio ou reduzido a metade dos PV: fica furioso por 1 min (Vantagem ataques corpo a corpo e TR contra Enfeitiçado/Amedrontado/Inconsciente; res. Concussão)."
        }
      ],
      "lore": "Javali feérico bípede e honrado que vaga pelo mundo desafiando campeões para lutas livres justas de 30 segundos."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_mad_piper",
      "source": "ToB2",
      "priority": 5,
      "name": "Flautista Louco",
      "en": "Mad Piper",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 14,
        "INT": 5,
        "SAB": 7,
        "CAR": 16
      },
      "skills": {
        "Atuação": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende Comum e Dialeto do Vazio, mas não fala",
      "habitats": [
        "Urbano",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mangual Gritante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Trovão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão mais 2 (1d4) Trovão."
        },
        {
          "name": "Canto Fúnebre Terrível",
          "save": "SAB CD 13",
          "desc": "Alvos escolhidos a 9 m que ouçam: TR SAB CD 13 ou Amedrontados 1 min (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Inspirar",
          "desc": "Aliado a 9 m que ouça ganha Vantagem no próx. teste, ataque ou TR."
        }
      ],
      "lore": "Amálgama de cinco humanoides fundidos a uma gaita de foles de ossos de ogro criada por cultistas dos Grandes Antigos."
    },
    {
      "id": "tob2_ichor_ooze",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo de Icor",
      "en": "Ichor Ooze",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 8,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 6,
        "CON": 14,
        "INT": 3,
        "SAB": 7,
        "CAR": 1
      },
      "resistances": [
        "Necrótico",
        "Veneno",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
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
        "Planar (Planos Inferiores)",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Sentir Destruidor",
          "desc": "Passa por 2,5 cm; sabe direção e distância do assassino do corruptor no mesmo plano."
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
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 5 (1d6 + 2) Concussão + 3 (1d6) Fogo; Grande ou menor fica Agarrado (CD 12)."
        },
        {
          "name": "Arremessar Centelha",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "3/9 m",
          "dmg": "1d6+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 5 (1d6 + 2) Fogo."
        },
        {
          "name": "Dreno de Vida",
          "save": "CON CD 12",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 12 ou 10 (3d6) Necrótico (metade em sucesso) reduzindo PV máx. e curando o limo igualmente (0 PV máx. mata)."
        }
      ],
      "lore": "Lodo negro de veios rubros nascido do cadáver de um corruptor morto fora do plano natal para caçar sem trégua seu assassino."
    },
    {
      "id": "tob2_lesser_lunarchidna",
      "source": "ToB2",
      "priority": 5,
      "name": "Lunarchidna Menor",
      "en": "Lesser Lunarchidna",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Contido"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dialeto Obscuro, Élfico",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em ataques e Percepção visual."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Necrótico",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Necrótico; TR CON CD 12 ou PV máx. reduzido igualmente até descanso longo (0 PV máx. mata)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Forma de dia, lua nova ou crescente da aberração de teia e luar que odeia elfos e se fortalece com as fases da lua."
    },
    {
      "id": "tob2_ophinix",
      "source": "ToB2",
      "priority": 5,
      "name": "Ophinix",
      "en": "Ophinix",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d10 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 36 m; Percepção passiva 13",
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
          "name": "Pelo Condutor / Recarga Elétrica",
          "desc": "Dano Elétrico o carrega por 1 min; carregado causa 2 (1d4) Elétrico a quem o toca/acerta a 1,5 m."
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
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante (+5 [2d4] Elétrico se carregado)."
        },
        {
          "name": "Gerar Estática",
          "desc": "Esfrega-se em superfície seca carregando o pelo por 1 min."
        },
        {
          "name": "Descarga Elétrica (Requer Carga)",
          "save": "DES CD 12",
          "dmg": "2d4",
          "dmgType": "Elétrico",
          "desc": "Até 3 alvos a 9 m: TR DES CD 12 ou 5 (2d4) Elétrico (metade em sucesso); descarrega o pelo."
        }
      ],
      "lore": "Morcego azul gigante de pelo eletrostático caçado por mineiros e ocasionalmente domado como montaria por derros e gnomos profundos."
    },
    {
      "id": "tob2_orphan_of_the_black",
      "source": "ToB2",
      "priority": 5,
      "name": "Órfão do Escuro",
      "en": "Orphan of the Black",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 49,
      "hpFormula": "9d6 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 8,
        "SAB": 10,
        "CAR": 13
      },
      "resistances": [
        "Concussão"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Proibição / Sentir a Lei / Transmitir Dor",
          "desc": "Não entra em residência sem convite; localiza criaturas Leais a 9 m; quem o acerta faz TR SAB CD 12 ou sofre 7 (2d6) Psíquico."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão."
        },
        {
          "name": "Incitar Violência (Recarga 5–6)",
          "save": "SAB CD 12",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 4,5 m (imunes a Enfeitiçado ignoram): TR SAB CD 12 ou usa próx. ação atacando a criatura mais próxima (sucesso sofre 7 [2d6] Psíquico)."
        }
      ],
      "lore": "Criança negligenciada transformada em feérico feral pelo Sombral que odeia autoridades, detecta criaturas Leais e devolve dor psíquica a agressores."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_swarm_of_esteron",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Esterons",
      "en": "Swarm of Esteron",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 11,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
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
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Enxame",
          "desc": "Ocupa espaços alheios, atravessa aberturas Miúdas e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 14 (4d6) Perfurante (ou 7 [2d6] com ≤metade dos PV)."
        }
      ],
      "lore": "Cardume cooperativo de salamandras aladas subterrâneas que defende ferozmente suas fontes d'água."
    },
    {
      "id": "tob2_leech_swarm",
      "source": "ToB2",
      "priority": 5,
      "name": "Enxame de Sanguessugas",
      "en": "Leech Swarm",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 16,
        "CON": 15,
        "INT": 2,
        "SAB": 13,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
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
      "senses": "Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Frenesi e Sentido de Sangue / Enxame",
          "desc": "Vantagem contra feridos; localiza seres vivos em 9 m; ocupa espaços e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "save": "DES CD 13",
          "desc": "Alvo no enxame: 14 (4d6) Perfurante (ou 7 [2d6] com ≤metade dos PV); ser vivo faz TR DES CD 13 ou perde 2 (1d4) PV/turno por sanguessugas grudadas (ação Percepção CD 13 ou dano de Fogo solta)."
        }
      ],
      "lore": "Centenas de sanguessugas pantaneiras atraídas pelo cheiro de sangue."
    },
    {
      "id": "tob2_yumerai",
      "source": "ToB2",
      "priority": 5,
      "name": "Yumerai",
      "en": "Yumerai",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 14,
        "INT": 13,
        "SAB": 14,
        "CAR": 16
      },
      "skills": {
        "Intuição": 4,
        "Percepção": 4,
        "Furtividade": 5
      },
      "resistances": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Salto Onírico",
          "desc": "1x/turno gasta metade do desl. para entrar no sonho de um dormente a 1,5 m e emergir junto a outro dormente a até 1,5 km (se não houver outro, fica Atordoado 1 turno)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote Psíquico."
        },
        {
          "name": "Chicote Psíquico",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 7 (2d6) Psíquico."
        },
        {
          "name": "Sonambulismo",
          "save": "SAB CD 13",
          "desc": "Controla 1 criatura adormecida a 9 m dando ordens simples (dano, ordem suicida, perigo ou agarrão permite TR SAB CD 13 para acordar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Luzes Dançantes, Mensagem, Ilusão Menor. 3/dia cada: Detectar Pensamentos, Imagem Silenciosa, Sono. 1/dia cada: Confusão, Imagem Maior."
        }
      ],
      "lore": "Feérico prateado nascido de sonhos primordiais que salta entre sonhadores a até 1,5 km e coleta energia onírica como moeda."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_akanka",
      "source": "ToB3",
      "priority": 6,
      "name": "Akanka",
      "en": "Akanka",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 14,
        "INT": 15,
        "SAB": 10,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Percepção": 2
      },
      "conditionImmunities": [
        "Inconsciente"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sentido e Caminhar na Teia",
          "desc": "Localiza qualquer criatura na mesma teia e ignora restrições de movimento de teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Carapaça Espelhada e faz uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante; TR CON CD 12 ou Inconsciente 1 min (dano ou ação acorda)."
        },
        {
          "name": "Carapaça Espelhada",
          "desc": "Fora da escuridão, projeta duplicata ilusória: ataques com resultado <15 atingem e destroem a duplicata."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Ilusão Menor, Imagem Silenciosa. 3/dia: Imagem Maior. 1/dia: Terreno Alucinógeno."
        }
      ],
      "lore": "Feérico aracnídeo de carapaça cravejada que se disfarça de oráculo prestativo até emboscar caçadores de tesouro no retorno."
    },
    {
      "id": "tob3_alliumite_husker",
      "source": "ToB3",
      "priority": 6,
      "name": "Aliumita Casca-Grossa",
      "en": "Alliumite Husker",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "burrow": 3
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 18,
        "INT": 9,
        "SAB": 12,
        "CAR": 16
      },
      "skills": {
        "Intimidação": 5,
        "Atuação": 5,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fedor Avassalador / Camuflagem Vegetal",
          "desc": "Ao sofrer dano, criaturas a 1,5 m fazem TR CON CD 15 ou Cegas até fim do próx. turno (Vant. 1 min após passar); Vantagem em Furtividade em plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Clavas Nodosas, ou uma Clava Nodosa e uma Ameaça Provocadora."
        },
        {
          "name": "Clava Nodosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "save": "FOR CD 12",
          "desc": "Acerto: 6 (1d8 + 2) Concussão; TR FOR CD 12 ou Caído."
        },
        {
          "name": "Ameaça Provocadora",
          "save": "CAR CD 13",
          "dmg": "2d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR CAR CD 13 ou 7 (2d6) Psíquico e Desv. em ataques contra outros que não o aliumita até próx. turno (metade sem desv.)."
        }
      ],
      "lore": "Guardião robusto de cebola-roxa das comunidades de aliumitas cujo cheiro pungente faz inimigos chorarem ao feri-lo."
    },
    {
      "id": "tob3_alliumite_rapscallion",
      "source": "ToB3",
      "priority": 6,
      "name": "Aliumita Patife",
      "en": "Alliumite Rapscallion",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 38,
      "hpFormula": "7d6 + 14",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 14,
        "INT": 9,
        "SAB": 12,
        "CAR": 18
      },
      "skills": {
        "Percepção": 3,
        "Sobrevivência": 3,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Costa",
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fedor Lacrimoso / Camuflagem Vegetal",
          "desc": "Ao sofrer dano, criaturas a 1,5 m fazem TR CON CD 14 ou Cegas até próx. turno (imune 1 min após passar); Vantagem em Furtividade em plantas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Floretes Espinhosos, ou um Florete Espinhoso e um Chicote-Cipó."
        },
        {
          "name": "Florete Espinhoso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Cortante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante mais 3 (1d6) Cortante."
        },
        {
          "name": "Chicote-Cipó",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "save": "FOR CD 14",
          "desc": "Acerto: 9 (2d4 + 4) Cortante; TR FOR CD 14 ou larga 1 arma."
        }
      ],
      "reactions": [
        {
          "name": "Fuga no Chicote / Réplica Pungente",
          "desc": "Ao ser atingido corpo a corpo balança 6 m sem oportunidades; ou quando alvo a 18 m inicia turno/conjura, TR SAB CD 14 ou soluça 1 turno (Desv. ataques/testes e CON CD 14 para conjurar com visão)."
        }
      ],
      "lore": "Espadachim cebola pirata e fanfarrão que se balança em lustres e mastros e faz inimigos chorarem com réplicas ácidas."
    },
    {
      "id": "tob3_bannik",
      "source": "ToB3",
      "priority": 6,
      "name": "Bannik",
      "en": "Bannik",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 60,
      "hpFormula": "11d8 + 11",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 13,
        "INT": 9,
        "SAB": 17,
        "CAR": 10
      },
      "saves": {
        "CON": 3,
        "CAR": 2
      },
      "skills": {
        "Arcanismo": 3,
        "Atletismo": 4,
        "História": 3,
        "Intuição": 5
      },
      "vulnerabilities": [
        "Frio"
      ],
      "resistances": [
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Visão na Névoa / Prender Respiração",
          "desc": "Enxerga através de névoa, fumaça e vapor; prende fôlego 10 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras Escaldantes."
        },
        {
          "name": "Garras Escaldantes",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 5 (1d6 + 2) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Respingo Escaldante (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Raio 3 m a 18 m (apaga chamas): TR CON CD 13 ou 14 (4d6) Fogo e escaldado 1 min (Desv. ataques com arma e concentração; metade sem escaldar)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13 (requer ramo de abeto). À vontade: Augúrio, Criar ou Destruir Água, Névoa Obscurecente. 3/dia: Restauração Menor."
        }
      ],
      "lore": "Espírito ancião e temperamental de casas de banho que prevê o futuro acariciando ou arranhando as costas nuas de suplicantes sem símbolos sagrados."
    },
    {
      "id": "tob3_avestruzii_champion",
      "source": "ToB3",
      "priority": 6,
      "name": "Campeão Avestruzii",
      "en": "Avestruzii Champion",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Avestruzii",
      "alignment": "Qualquer Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 5,
        "Intimidação": 2,
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum, Terran",
      "habitats": [
        "Planície",
        "Planar (Plano Elemental da Terra)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado Grande."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d12+3",
          "dmgType": "Cortante",
          "save": "FOR CD 13",
          "desc": "Acerto: 9 (1d12 + 3) Cortante; TR FOR CD 13 ou empurrado 1,5 m."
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
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Fincar Pés",
          "desc": "Se não se moveu no turno anterior, ganha resistência contra um ataque com arma corpo a corpo visível."
        }
      ],
      "lore": "Líder marcial dos clãs avestruzii que lidera cargas de infantaria veloz com golpes pesados de machado."
    },
    {
      "id": "tob3_birgemon_seal",
      "source": "ToB3",
      "priority": 6,
      "name": "Foca de Birgemon",
      "en": "Birgemon Seal",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "swim": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 16,
        "INT": 4,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "resistances": [
        "Ácido",
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Firme no Gelo / Prender Respiração",
          "desc": "Imune a movimento forçado sobre neve/gelo; prende fôlego 90 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida, uma Bocarra Dentuça e três Gavinhas (ou troca as 3 Gavinhas por Puxar)."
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
          "name": "Bocarra Dentuça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante."
        },
        {
          "name": "Gavinha / Puxar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "4,5 m",
          "desc": "Agarra Médio/menor (CD 13; ≥2 gavinhas Contém); Puxar arrasta agarrados 3 m."
        }
      ],
      "bonusActions": [
        {
          "name": "Deslizar no Gelo",
          "desc": "Após mover 3 m em linha reta no gelo/neve, desliza mais 12 m."
        }
      ],
      "lore": "Foca ártica portadora hereditária de um parasita extraplanar que abre uma bocarra de tentáculos nas costas — inimiga mortal das focas cintilantes."
    },
    {
      "id": "tob3_alseid_woad_warrior",
      "source": "ToB3",
      "priority": 6,
      "name": "Guerreiro de Ísatis Alseide",
      "en": "Alseid Woad Warrior",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 17,
        "CON": 12,
        "INT": 8,
        "SAB": 16,
        "CAR": 10
      },
      "skills": {
        "Intimidação": 4,
        "Natureza": 3,
        "Percepção": 5,
        "Furtividade": 5,
        "Sobrevivência": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Pintado para a Guerra / Amigo das Matas",
          "desc": "Vantagem em Intimidação e contra Amedrontado (estendida a aliados em 3 m); não deixa rastros na floresta e sabe o norte verdadeiro."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Grandes ou dois Arcos Curtos."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Bomba de Tinta (3/Dia)",
          "save": "DES CD 13",
          "desc": "Raio 3 m: TR DES CD 13 ou pintado por 8 h (ataques e Percepção/Sobrevivência contra o alvo têm Vantagem; 1 min banho/magia limpa)."
        }
      ],
      "lore": "Defensor cervídeo pintado de azul-ísatis que marca invasores florestais com bombas de tinta brilhante para caçadas implacáveis."
    },
    {
      "id": "tob3_ahu_nixta_mechanon",
      "source": "ToB3",
      "priority": 6,
      "name": "Mecanão Ahu-Nixta",
      "en": "Ahu-Nixta Mechanon",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 51,
      "hpFormula": "6d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 18,
        "INT": 5,
        "SAB": 14,
        "CAR": 3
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
      "languages": "Entende Dialeto Obscuro e Dialeto do Vazio (fala limitada)",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Falha Crítica / Reativação de Alma",
          "desc": "Crítico tem 20% de chance de atordoá-lo 1 turno; a 0 PV fica inerte 1 h e reativa com PV cheios + ND se ser vivo Pequeno+ morrer a 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Braço Utilitário, ou uma Pancada e um Braço Utilitário."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Braço Utilitário (1 opção por unidade)",
          "desc": "Garra (+5, 3 m, 8 [2d4 + 3] Perf. + Agarrado/Contido CD 13); Disruptor Sônico (+4, 18 m, 9 [2d6 + 2] Trovão + TR CON CD 12 ou Incapacitado 1 turno); ou Projetor Telecinético (18 m, TR FOR CD 13 ou move alvo/objeto ≤135 kg até 9 m)."
        },
        {
          "name": "Adaptar Apêndice / Reparar (2/Dia)",
          "desc": "Troca Braço Utilitário com outro mecanão a 1,5 m; ou toca ahu-nixta/constructo curando 11 (2d8 + 2) PV."
        }
      ],
      "lore": "Autômato esférico tripode movido por uma gema de alma que serve os ahu-nixtas e reativa-se absorvendo almas que morram a 9 m."
    },
    {
      "id": "tob3_baleful_miasma",
      "source": "ToB3",
      "priority": 6,
      "name": "Miasma Funesto",
      "en": "Baleful Miasma",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 14,
        "INT": 6,
        "SAB": 11,
        "CAR": 6
      },
      "resistances": [
        "Elétrico",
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
      "languages": "Auran",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma de Ar / Asfixiar",
          "desc": "Ocupa espaços alheios e passa por 2,5 cm; iniciar turno em seu espaço exige TR CON CD 12 ou sufoca até sair (ao sair fica Envenenado 1 turno)."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 3 (1d6) Veneno."
        }
      ],
      "reactions": [
        {
          "name": "Avanço Veloz",
          "desc": "Acompanha até 18 m sem oportunidades uma criatura que saia do seu espaço."
        }
      ],
      "lore": "Elemental do ar corrompido por gases tóxicos frequentemente confundido com aparição que asfixia presas e transforma elementais do ar mortos em novos miasmas."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_guardian_archaeopteryx",
      "source": "ToB3",
      "priority": 6,
      "name": "Arqueoptérix Guardião",
      "en": "Guardian Archaeopteryx",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 4.5,
        "fly": 15
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 13,
        "INT": 5,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Percepção": 4
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta"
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
          "desc": "Faz um Bico e uma Garras, ou dois Cuspir Espinho (2 acertos no mesmo alvo: TR CON CD 11 ou 2 [1d4] Veneno e Envenenado 1 turno)."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante mais 2 (1d4) Veneno."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (2d4 + 2) Cortante."
        },
        {
          "name": "Cuspir Espinho",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante mais 2 (1d4) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Imbuir Veneno",
          "desc": "Próximo ataque de aliado a 9 m causa +2 (1d4) Veneno e TR CON CD 11 ou Envenenado 1 turno."
        }
      ],
      "lore": "Dinossauro emplumado azul-esverdeado criado por druidas ancestrais para vigiar ruínas sagradas e envenenar armas de bandos aliados."
    },
    {
      "id": "tob3_balbazu",
      "source": "ToB3",
      "priority": 6,
      "name": "Balbazu",
      "en": "Balbazu",
      "size": "Miúdo",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "swim": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 13,
        "INT": 5,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 5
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Pântano",
        "Subaquático",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Invisibilidade Aquática / Comida de Demônio",
          "desc": "Invisível submerso; outro demônio a 1,5 m usa Ação Bônus para beber até 10 PV do sangue estocado como cura."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante, gruda drenando 10 (2d6 + 3) PV/turno (cura metade e estoca no Reservatório de Sangue) e TR CON CD 11 ou vítima não sente dor nem percebe o demônio (ação solta)."
        }
      ],
      "lore": "Demônio sanguessuga invisível na água cuja saliva anestésica drena sangue sem dor e serve de cantil de cura para demônios maiores."
    },
    {
      "id": "tob3_razorback_crab",
      "source": "ToB3",
      "priority": 6,
      "name": "Caranguejo Dorso-Navalha",
      "en": "Razorback Crab",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 17,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Casco Laminado / Bote",
          "desc": "Tocar/acertar corpo a corpo a 1,5 m causa 3 (1d6) Cortante; Bote 4,5 m+ amplia Pancada de Casco."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e uma Pancada de Casco."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão e Agarrado (CD 13; 2 garras)."
        },
        {
          "name": "Pancada de Casco",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Concussão + 3 (1d6) Cortante (após mover 4,5 m+: TR FOR CD 13 ou Caído, Garra bônus)."
        }
      ],
      "lore": "Crustáceo terrestre escavador sem brânquias de casco serrilhado que devasta galinheiros, mas rende um banquete suculento assado."
    },
    {
      "id": "tob3_dokkaebi",
      "source": "ToB3",
      "priority": 6,
      "name": "Dokkaebi",
      "en": "Dokkaebi",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 14,
        "INT": 13,
        "SAB": 9,
        "CAR": 12
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Chapéu de Invisibilidade / Lutador",
          "desc": "Emprestar o chapéu com permissão concede Invisibilidade; Vantagem em Atletismo para agarrar/escapar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Clava Dokkaebi."
        },
        {
          "name": "Dokkaebi Bangmangi",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão (bastão mágico 3 cargas: teleporta até 22 kg / 100 po de objetos Miúdos de até 1,5 km)."
        },
        {
          "name": "Invisibilidade (Requer Chapéu)",
          "desc": "Fica Invisível (concentração) até atacar."
        }
      ],
      "lore": "Feérico gregário e brigão de chapéu invisibilizante que adora lutas livres, detesta valentões e 'conjura' objetos surrupiados de vizinhos com seu porrete mágico."
    },
    {
      "id": "tob3_prismatic_dragon_wyrmling",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragão Prismático Filhote",
      "en": "Prismatic Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 16,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 15,
        "INT": 14,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "DES": 2,
        "CON": 4,
        "SAB": 3,
        "CAR": 3
      },
      "skills": {
        "Arcanismo": 4,
        "Percepção": 5,
        "Furtividade": 2
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Dracônico",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [],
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
          "name": "Feixe de Luz (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "4d8",
          "dmgType": "Radiante",
          "desc": "Linha 9×1,5 m: TR DES CD 12 ou 18 (4d8) Radiante (metade em sucesso)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 12, sem materiais. À vontade: Luzes Dançantes. 1/dia cada: Enfeitiçar Pessoa, Leque Cromático."
        }
      ],
      "lore": "Filhote rosado de dragão prismático que se alimenta de minerais e cristais baratos no Subterrâneo."
    },
    {
      "id": "tob3_desolation_nymph",
      "source": "ToB3",
      "priority": 6,
      "name": "Ninfa da Desolação",
      "en": "Desolation Nymph",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5,
        "climb": 4.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 16,
        "INT": 1,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio Limitado / Camuflagem Mutável",
          "desc": "Precisa submergir a cada 4 h; Vantagem em Furtividade em terreno natural."
        }
      ],
      "actions": [
        {
          "name": "Mandíbula Articulada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "4,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante; Médio ou menor fica Agarrado (CD 13), Contido e puxado a 1,5 m."
        },
        {
          "name": "Engolir",
          "desc": "Ataca alvo Médio/menor agarrado engolindo-o: Cego, Contido, 7 (2d6) Ácido/turno (máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Jato d'Água",
          "save": "DES CD 13",
          "desc": "Desengaja e quem estiver a 1,5 m faz TR DES CD 13 ou fica Cego 1 turno."
        }
      ],
      "lore": "Forma larval aquática da temível Libélula da Alvorada que se camufla entre raízes de mangue e projeta a mandíbula retrátil."
    },
    {
      "id": "tob3_razorfeather_raptor",
      "source": "ToB3",
      "priority": 6,
      "name": "Raptor Pena-Navalha",
      "en": "Razorfeather Raptor",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 16,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 17,
        "CON": 14,
        "INT": 7,
        "SAB": 12,
        "CAR": 6
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Bote",
          "desc": "Mover 6 m+ antes de Garra força TR FOR CD 13 ou Caído (Pena Laminada bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Pena Laminada e uma Garra."
        },
        {
          "name": "Pena Laminada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9/27 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d10 + 3) Cortante e -3 m desl. até fim do próx. turno."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante (após mover 6 m+: TR FOR CD 13 ou Caído, Pena Laminada bônus)."
        }
      ],
      "lore": "Velociraptor inteligente fugido de experimentos arcanos que abre portas, arma emboscadas e caça humanoides compulsivamente."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_giant_pufferfish",
      "source": "ToB3",
      "priority": 6,
      "name": "Baiacu Gigante",
      "en": "Giant Pufferfish",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 15,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Corpo Espinhoso / Respiração Aquática",
          "desc": "Tocar/acertar a 1,5 m causa 2 (1d4) Perf. (5 [2d4] inflado); respira só submerso."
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
          "desc": "Acerto: 7 (1d8 + 3) Perfurante (ou 12 [2d8 + 3] inflado)."
        },
        {
          "name": "Espinho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante (8 [2d4 + 3] inflado); TR CON CD 13 ou 5 (2d4) Veneno (metade; falha por 5+: +2 [1d4] no fim do próx. turno)."
        }
      ],
      "bonusActions": [
        {
          "name": "Arrancada (Recarga 5–6) / Inflar (1/Descanso)",
          "desc": "Usa Correr; ou infla para Médio por 1 min (dobra dados de ataque + Vant. testes/TR FOR)."
        }
      ],
      "lore": "Peixe-balão carnívoro dourado de espinhos tóxicos que dobra de tamanho para intimidar predadores."
    },
    {
      "id": "tob3_dubius",
      "source": "ToB3",
      "priority": 6,
      "name": "Dubius",
      "en": "Dubius",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 36,
      "hpFormula": "8d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 15,
        "CON": 12,
        "INT": 10,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Persuasão": 5,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Abissal, Comum, Infernal, Telepatia 36 m",
      "habitats": [
        "Urbano",
        "Planar (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Memória da Vergonha",
          "desc": "Humanoide a 9 m que o veja: TR SAB CD 13 ou Amedrontado 1 min (pode desviar o olhar; espelho sob luz plena afeta o próprio dubius)."
        }
      ],
      "actions": [
        {
          "name": "Dúvida",
          "save": "SAB CD 13",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Alvo a 9 m: TR SAB CD 13 (Desv. se Amedrontado pelo dubius) ou 14 (4d6) Psíquico (metade em sucesso)."
        },
        {
          "name": "Repulsa",
          "save": "SAB CD 13",
          "desc": "Alvo a 9 m: TR SAB CD 13 ou ataca criatura escolhida a 9 m no próx. turno (sucesso: não dá nem recebe ajuda/magias de aliados 1 turno)."
        }
      ],
      "reactions": [
        {
          "name": "Hesitação / Autopiedade",
          "desc": "Subtrai 1d6 de um ataque contra si (se errar, atacante fica Atordoado 1 turno); ou quando alguém a 9 m cura PV, o dubius cura metade."
        }
      ],
      "lore": "Corruptor nascido de humilhação e autopiedade que se cura quando outros se curam e pode ser amedrontado pelo próprio reflexo."
    },
    {
      "id": "tob3_swarm_of_fleas",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Pulgas",
      "en": "Swarm of Fleas",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Voraz / Sentido de Sangue / Salto / Enxame",
          "desc": "Feridos que iniciam turno no enxame fazem TR DES CD 12 ou perdem 5 (2d4) PV; salta 9 m/4,5 m."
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
          "desc": "Alvo no enxame: 14 (4d6) Perfurante (ou 7 [2d6] com ≤metade dos PV)."
        }
      ],
      "lore": "Nuvem saltitante de pulgas vorazes que acompanha pulgas gigantes para sugar o sangue de vítimas feridas."
    },
    {
      "id": "tob3_ember_glider",
      "source": "ToB3",
      "priority": 6,
      "name": "Esquilo Planador de Brasas",
      "en": "Ember Glider",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 13,
        "INT": 3,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "DES": 5,
        "CAR": 2
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 2
      },
      "resistances": [
        "Veneno"
      ],
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Colina",
        "Planar (Fogo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Planar / Corpo Aquecido / Brilho",
          "desc": "Desce 18 m/rodada sem dano de queda (5 m horizontal/1 m queda); tocar/acertar a 1,5 m causa 4 (1d8) Fogo; meia-luz 3 m."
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
          "desc": "Acerto: 12 (2d8 + 3) Perfurante."
        },
        {
          "name": "Bolota de Enxofre",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "2d6+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 10 (2d6 + 3) Fogo e incendeia (3 [1d6] Fogo/turno até ação)."
        },
        {
          "name": "Cauda Flamejante (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 14 (4d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Esquilo-voador gigante infundido pelo Plano do Fogo que enterra bolotas incendiárias e plana sobre rochedos."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_rum_story_keeper",
      "source": "ToB3",
      "priority": 6,
      "name": "Contador de Histórias do Rum",
      "en": "Rum Story Keeper",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 38,
      "hpFormula": "7d4 + 21",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 3,
        "swim": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 16,
        "INT": 12,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Atuação": 5,
        "Persuasão": 5
      },
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura de Embriaguez",
          "desc": "Iniciar turno em 6 m exige TR CON CD 12 (Desv. se bebeu álcool) ou Envenenado 1 h (cai Caído se mover >metade do desl.; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Canecada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 7 (2d6) Veneno."
        },
        {
          "name": "Respingo de Rum",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "12/24 m",
          "dmg": "2d6",
          "dmgType": "Veneno",
          "desc": "Acerto: 7 (2d6) Veneno."
        },
        {
          "name": "Histórias de Bebedeira (Ação Bônus mantém)",
          "desc": "Gremlins do rum em 9 m: Coragem Líquida (+5 PV temp. e Vant. contra Amedrontado); Correria da Taverna (Reação move desl. + Correr/Desengajar bônus); ou Grande Festa (Reação empurra Médio/menor + Vant. Atletismo e empurra 2 tamanhos maiores)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13, sem materiais. À vontade: Prestidigitação Arcana. 3/dia cada: Enfeitiçar Pessoa, Reflexos."
        }
      ],
      "lore": "Bardo barrigudo e egocêntrico das cortes de gremlins do rum que sabota artistas rivais e embebeda quem se aproxima."
    },
    {
      "id": "tob3_bilge_gremlin_bosun",
      "source": "ToB3",
      "priority": 6,
      "name": "Contramestre Gremlin de Porão",
      "en": "Bilge Gremlin Bosun",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 60,
      "hpFormula": "11d6 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 14,
        "INT": 14,
        "SAB": 11,
        "CAR": 14
      },
      "skills": {
        "Prestidigitação": 6,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Aquan, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Aura de Falha Mecânica / Morador da Imundície",
          "desc": "Mecanismos em 6 m falham em 4–6 no d6 (INT CD 13 destrava); imune a doenças."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Armas Improvisadas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante + 5 (2d4) Veneno; TR CON CD 13 ou Peste dos Esgotos."
        },
        {
          "name": "Arma Improvisada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Concussão, Perfurante ou Cortante."
        }
      ],
      "lore": "Líder crescido de uma infestação de gremlins de porão cuja aura sabota mecanismos com muito mais frequência."
    },
    {
      "id": "tob3_swarm_of_musk_deer",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Cervos-Almiscareiros",
      "en": "Swarm of Musk Deer",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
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
        "Atordoado",
        "Envenenado"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha",
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Ocupa espaços alheios e não recupera PV."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "4d8",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 18 (4d8) Perfurante (ou 9 [2d8] com ≤metade dos PV)."
        }
      ],
      "bonusActions": [
        {
          "name": "Almíscar (1/Descanso) / Velocista",
          "save": "CON CD 12",
          "desc": "Por 1 min raio 3 m faz TR CON CD 12 ou Envenenado 1 min e rastreável com Vantagem 1 h; ou usa Correr."
        }
      ],
      "lore": "Bando agitado de pequenos cervos dentuços que sufoca predadores numa nuvem sufocante de almíscar."
    },
    {
      "id": "tob3_wereotter",
      "source": "ToB3",
      "priority": 6,
      "name": "Lontramem",
      "en": "Wereotter",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Humano, Metamorfo",
      "alignment": "Caótico e Bom",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 13,
        "INT": 12,
        "SAB": 15,
        "CAR": 17
      },
      "skills": {
        "Percepção": 4,
        "Sobrevivência": 5
      },
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "senses": "Visão no Escuro 18 m (lontra/híbrido); Percepção passiva 14",
      "languages": "Comum (não fala em forma lontra)",
      "habitats": [
        "Floresta",
        "Pântano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Prender Respiração",
          "desc": "Prende a respiração por 10 min (nado 12 m apenas em lontra/híbrido)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Azagaias, ou uma Mordida e duas Azagaias (pode trocar uma Azagaia por Rede)."
        },
        {
          "name": "Mordida (Lontra/Híbrido)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; Humanoide faz TR CON CD 11 ou licantropia."
        },
        {
          "name": "Azagaia (Humanoide/Híbrido)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Rede (Humanoide/Híbrido)",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "1,5/4,5 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Acerto: Grande/menor fica Contido (ação FOR CD 11 ou 5 dano Cortante na rede CA 10 solta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Médio, híbrido Médio e lontra Grande."
        }
      ],
      "lore": "Licantropo gentil e familiar de vilas sobre palafitas que prefere capturar invasores com redes para evitar espalhar sua maldição."
    },
    {
      "id": "tob3_megantereon",
      "source": "ToB3",
      "priority": 6,
      "name": "Megantereon",
      "en": "Megantereon",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Camuflagem nas Planícies / Bote / Salto em Corrida",
          "desc": "Vantagem em Furtividade na savana; corre 3 m para saltar 6 m."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; ser vivo faz TR CON CD 12 ou sangra 2 (1d4) PV/turno (Medicina CD 12 ou cura mágica estanca)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (após Bote 6 m+: TR FOR CD 14 ou Caído, Mordida bônus)."
        }
      ],
      "lore": "Felino ancestral de presas em adaga que salta de árvores para infligir ferimentos hemorrágicos e esperar a presa sangrar."
    },
    {
      "id": "tob3_muraenid",
      "source": "ToB3",
      "priority": 6,
      "name": "Muraenídeo",
      "en": "Muraenid",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d10 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "swim": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 12,
        "INT": 12,
        "SAB": 13,
        "CAR": 7
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Aquan, Dialeto Obscuro",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Falar com Criaturas Aquáticas / Respiração Aquática",
          "desc": "Comunica-se com feras/monstros nadadores; respira só submerso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante e Agarrado (CD 13; Vantagem para morder agarrado)."
        },
        {
          "name": "Aperto Telecinético",
          "save": "FOR CD 13",
          "desc": "Alvo a 18 m: TR FOR CD 13 ou movido 9 m e Contido 1 turno (ou manipula objeto ≤135 kg)."
        },
        {
          "name": "Senhor dos Peixes (1/Dia)",
          "save": "SAB CD 12",
          "desc": "Besta nadadora a 9 m: TR SAB CD 12 ou Enfeitiçada por 1 dia obedecendo ordens."
        }
      ],
      "lore": "Moreia inteligente de pintas de leopardo liberta dos aboletes que ergue catedrais de coral e escraviza polvos gigantes."
    },
    {
      "id": "tob3_hirudine_stalker",
      "source": "ToB3",
      "priority": 6,
      "name": "Perseguidor Hirudíneo",
      "en": "Hirudine Stalker",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "CON": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5,
        "Sobrevivência": 4
      },
      "vulnerabilities": [
        "Psíquico"
      ],
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 14",
      "languages": "Comum, Telepatia 36 m (outros hirudíneos)",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Faro de Sangue",
          "desc": "Vantagem em Percepção/Sobrevivência contra criaturas feridas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas ou dois Cuspir Dente."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante mais 3 (1d6) Necrótico (cura o perseguidor igual ao Necrótico)."
        },
        {
          "name": "Cuspir Dente",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante; TR CON CD 13 ou veneno: Anestésico (não percebe dano de Cuspir Dente por 1 h); Debilitante (Incapacitado 1 turno; falha por 5+: +1 exaustão até 3); ou Ruína de Magos (Desv. concentração 1 h; falha por 5+: perde espaço de magia mais baixo)."
        }
      ],
      "bonusActions": [
        {
          "name": "Predador Oculto",
          "desc": "Realiza a ação Esconder-se."
        }
      ],
      "lore": "Sanguessuga bípede pálida sem olhos de clãs clonais que dispara dentes envenenados das sombras da selva."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_scarsupial",
      "source": "ToB3",
      "priority": 6,
      "name": "Cicatrizupial",
      "en": "Scarsupial",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 39,
      "hpFormula": "6d6 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 2,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 3,
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Pouso Perfeito / Bote Vertical",
          "desc": "Imune a dano e queda Caído por queda; queda ≥3 m ativa Bote na Garra."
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
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante (após cair ≥3 m sobre alvo: TR FOR CD 13 ou Caído, Mordida bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Disparada",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "lore": "'Urso-da-gravidade' aparentemente fofo de pelagem cinza que despenca das copas das árvores estendendo garras mortais."
    },
    {
      "id": "tob3_niya_atha_warrior",
      "source": "ToB3",
      "priority": 6,
      "name": "Guerreiro Niya-Atha",
      "en": "Niya-Atha Warrior",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 16,
      "hp": 49,
      "hpFormula": "9d8 + 9",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CON": 3
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 4,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Salto Parado / Reduzir",
          "desc": "Salta 6 m/3 m (não enquanto aumentado); retorna ao tamanho Médio livremente no início do turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Maças ou dois Arcos Longos."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) ou 9 (2d6 + 2) Concussão se aumentado."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) ou 12 (2d8 + 3) Perfurante se aumentado."
        }
      ],
      "bonusActions": [
        {
          "name": "Aumentar",
          "desc": "Vira Grande (dobra dados de arma, Vantagem em testes/TR FOR, perde Salto Parado)."
        }
      ],
      "lore": "Guerreiro feérico símio de reinos selvagens obcecados por glória marcial que constringe viajantes como mercenários honrados."
    },
    {
      "id": "tob3_peri",
      "source": "ToB3",
      "priority": 6,
      "name": "Peri",
      "en": "Peri",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "2",
      "ac": 15,
      "hp": 60,
      "hpFormula": "11d6 + 22",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 14,
        "INT": 11,
        "SAB": 13,
        "CAR": 18
      },
      "saves": {
        "SAB": 3,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Prestidigitação": 5
      },
      "resistances": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Auran, Comum",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Morte Elemental",
          "desc": "Ao morrer desintegra-se numa brisa quente."
        }
      ],
      "actions": [
        {
          "name": "Corte de Vento",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Elétrico",
          "desc": "Acerto: 9 (2d4 + 4) Cortante mais 7 (2d6) Elétrico ou Trovão."
        },
        {
          "name": "Invisibilidade",
          "desc": "Fica Invisível (concentração) até atacar ou usar Onda Tempestuosa."
        },
        {
          "name": "Onda Tempestuosa (1/Dia)",
          "save": "DES CD 12",
          "dmg": "2d6+2d6",
          "dmgType": "Elétrico",
          "desc": "Linha 9×1,5 m: TR DES CD 12 ou 7 (2d6) Elétrico + 7 (2d6) Trovão e empurrado 3 m (metade sem empurrar)."
        }
      ],
      "lore": "Gênio menor alado banido do Plano do Ar em penitência que ajuda viajantes perdidos nas montanhas enquanto prega peças em caçadores gananciosos."
    },
    {
      "id": "tob3_star_thrall",
      "source": "ToB3",
      "priority": 6,
      "name": "Servo Estelar",
      "en": "Star Thrall",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "resistances": [
        "Frio",
        "Fogo"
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
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Telepatia com seu Sinstar",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Defesa Espinhosa",
          "desc": "Tocar/acertar a 1,5 m causa 3 (1d6) Perf. + TR CON CD 13 ou Paralisado 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Concussão mais 3 (1d6) Perfurante."
        },
        {
          "name": "Disparar Espinhos (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Perfurante",
          "desc": "Raio 4,5 m: TR DES CD 13 ou 10 (3d6) Perfurante e Paralisado 1 turno (metade sem paralisar)."
        }
      ],
      "lore": "Humanoide transformado em cacto ambulante sob controle telepático absoluto de um Sinstar."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_fixer",
      "source": "ToB3",
      "priority": 6,
      "name": "Agente Limpador",
      "en": "Fixer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 44,
      "hpFormula": "8d8 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 13,
        "SAB": 15,
        "CAR": 15
      },
      "skills": {
        "Enganação": 4,
        "Percepção": 4,
        "Persuasão": 4,
        "Prestidigitação": 4,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Limpeza Ritual",
          "desc": "Em 10 min protege criatura, objeto ou cubo 6 m contra adivinhação ≤4º círculo por 8 h."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas ou duas Bestas de Mão."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Besta de Mão",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante mais 3 (1d6) Veneno."
        },
        {
          "name": "Faxineiro",
          "desc": "Conjura Prestidigitação Arcana e Servo Invisível à vontade (Sabedoria, sem materiais)."
        }
      ],
      "lore": "Especialista em apagar rastros, encobrir crimes e blindar cenas contra magias de adivinhação."
    },
    {
      "id": "tob3_umbral_shambler",
      "source": "ToB3",
      "priority": 6,
      "name": "Cambaleante Umbral",
      "en": "Umbral Shambler",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 15,
        "INT": 11,
        "SAB": 14,
        "CAR": 12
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
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Agilidade Tenebrosa",
          "desc": "Na meia-luz/escuridão dobra desl. (12 m), não provoca oportunidades e ataques visuais contra ele têm Desvantagem."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 5 (1d4 + 3) Cortante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Passo Distorcido",
          "desc": "Por 1 rodada atravessa objetos ≤90 cm com um lado nas sombras (5 [1d10] Energia se iniciar dentro)."
        }
      ],
      "lore": "Humanoide distorcido pela exposição ao Vazio usado como assassino por cultos e satarres graças à sua velocidade nas trevas."
    },
    {
      "id": "tob3_swarm_of_ice_borers",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Perfuradores de Gelo",
      "en": "Swarm of Ice Borers",
      "size": "Médio",
      "type": "Elemental",
      "tag": "Enxame de Elementais Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 40,
      "hpFormula": "9d8",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "climb": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 10,
        "INT": 4,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Frio"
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
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Aparência Falsa / Massa Gélida / Sentido de Calor",
          "desc": "Imóvel parece sincelos (exceto 2 h após sangrar presa); iniciar turno no espaço causa 4 (1d8) Frio; detecta calor em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Empalar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "2d6",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Alvo no enxame: 7 (2d6) Perfurante + 9 (2d8) Frio (ou 3 [1d6] + 4 [1d8] se ≤metade PV)."
        }
      ],
      "lore": "Enxame de sincelos alados carnívoros que ficam rubros de sangue após comer e despencam de beirais congelados sobre presas quentes."
    },
    {
      "id": "tob3_infiltrator",
      "source": "ToB3",
      "priority": 6,
      "name": "Infiltrador",
      "en": "Infiltrator",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 13,
        "INT": 16,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Investigação": 5,
        "Percepção": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Quaisquer três idiomas",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Amuleto de Conhecimento",
          "desc": "Concede 2 perícias e 1 idioma extras alteráveis em ritual de 10 min (perde magia se morrer)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas e uma Adaga (pode trocar um ataque por Conjuração)."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 13. À vontade: Mãos Mágicas, Mensagem, Ilusão Menor. 3/dia cada: Enfeitiçar Pessoa, Sono. 1/dia: Invisibilidade."
        }
      ],
      "bonusActions": [
        {
          "name": "Ação Ardilosa",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Espião versátil portador de um amuleto organizacional que lhe concede proficiência em quaisquer duas perícias e um idioma adicional."
    },
    {
      "id": "tob3_swampgas_shade",
      "source": "ToB3",
      "priority": 6,
      "name": "Sombra de Gás do Pântano",
      "en": "Swampgas Shade",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 15,
        "INT": 8,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Vinculada ao Pântano / Rejuvenescimento / Camuflagem",
          "desc": "Passa por 2,5 cm; presa a 1,5 km do cadáver (perde Drenar Alma fora); renasce em 1d4 dias; Vantagem em Furtividade no brejo."
        }
      ],
      "actions": [
        {
          "name": "Drenar Alma",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 12 (2d8 + 3) Psíquico e reduz CAR em 1d4 (0 mata impedindo ressurreição até a sombra descansar)."
        },
        {
          "name": "Murmúrios Assombrados",
          "atkType": "Mágico à Distância",
          "atkBonus": 3,
          "range": "18 m",
          "dmg": "1d8+3",
          "dmgType": "Psíquico",
          "desc": "Acerto: 8 (1d8 + 3) Psíquico."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade no Pântano",
          "desc": "Esconde-se em terreno pantanoso."
        }
      ],
      "lore": "Espírito furioso de alguém assassinado num brejo que retorna em 1d4 dias até que seu cadáver seja enterrado fora do pântano."
    },
    {
      "id": "tob3_wakwak",
      "source": "ToB3",
      "priority": 6,
      "name": "Wakwak",
      "en": "Wakwak",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "fly": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Costa"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garra."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante (após Bote 6 m+: TR FOR CD 13 ou Caído, Bico bônus ganhando metade do dano em PV temp.)."
        },
        {
          "name": "Tapa de Asa (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Cortante",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 10 (3d6) Cortante, empurrado 3 m e Caído (metade sem cair)."
        }
      ],
      "lore": "Ave predadora bebedora de sangue de asas serrilhadas cujo grito 'wakwak' fica mais baixo à medida que se aproxima da presa."
    },
    {
      "id": "tob3_trollkin_fire_shaman",
      "source": "ToB3",
      "priority": 6,
      "name": "Xamã do Fogo Trollkin",
      "en": "Trollkin Fire Shaman",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 14,
        "INT": 9,
        "SAB": 16,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 1,
        "Percepção": 5,
        "Religião": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Regeneração / Pele Grossa",
          "desc": "Recupera 3 PV/turno (Ácido/Fogo trava); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Marcar Inimigo e faz dois Arremessar Chama ou três Cajados."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d6) ou 4 (1d8) Concussão."
        },
        {
          "name": "Arremessar Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "2d4+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 8 (2d4 + 3) Fogo."
        },
        {
          "name": "Marcar Inimigo",
          "save": "SAB CD 13",
          "desc": "Alvo a 18 m: TR SAB CD 13 ou envolto em fogo 1 min (sem Esconder/Invisível; próx. dano causa +7 [2d6] Fogo e encerra)."
        }
      ],
      "reactions": [
        {
          "name": "Fuga Ígnea (2/Dia)",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Ao sofrer dano, raio 1,5 m faz TR DES CD 13 ou 7 (2d6) Fogo e o xamã teleporta-se 9 m."
        }
      ],
      "lore": "Líder espiritual dos trollkin do deserto que marca inimigos com chamas solares e se teleporta em explosão de fogo quando ferido."
    },
    {
      "id": "tob3_yali",
      "source": "ToB3",
      "priority": 6,
      "name": "Yali",
      "en": "Yali",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 51,
      "hpFormula": "6d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 7,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 4,
        "SAB": 4
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 4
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Aparência Falsa / Salto Parado / Bote Arremessador",
          "desc": "Imóvel parece estátua; salta 12 m distância / 6 m altura."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Presa e uma Garra."
        },
        {
          "name": "Presa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante (após Bote 6 m+: Grande/menor faz TR FOR CD 12 ou arremessado 4,5 m Caído, 1d6/3 m impacto)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d4+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d4 + 5) Cortante."
        },
        {
          "name": "Trombeteio (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "4d4",
          "dmgType": "Trovão",
          "desc": "Cone 4,5 m: TR CON CD 12 ou 10 (4d4) Trovão e Surdo 1 min (metade sem ensurdecer)."
        }
      ],
      "lore": "Estátua guardiã de templos tropicais com juba de leão, tromba de elefante e garupa de cavalo que também serve de montaria incansável."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_ahuizotl",
      "source": "CC",
      "priority": 7,
      "name": "Ahuizotl",
      "en": "Ahuizotl",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 71,
      "hpFormula": "13d6 + 26",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Pelagem Espinhosa",
          "desc": "Tocar/acertar a 1,5 m exige TR DES CD 14 ou 4 (1d8) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Agarrar com a Cauda e faz uma Mordida e uma Garra."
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
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Agarrar com a Cauda",
          "save": "FOR CD 14",
          "desc": "Médio/menor faz TR FOR CD 14 ou Agarrado (CD 14; Ação Bônus move arrastando com Desv. ataques/TR DES); ou arranca item/arma (TR FOR CD 14) e foge."
        }
      ],
      "lore": "Caçador lacustre de pelo espinhoso e cauda terminada em mão com garras que arrasta presas para o fundo e rouba objetos brilhantes."
    },
    {
      "id": "cc_arcamag",
      "source": "CC",
      "priority": 7,
      "name": "Arcamague",
      "en": "Arcamag",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 22,
      "hpFormula": "5d4 + 10",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 10,
        "CON": 15,
        "INT": 5,
        "SAB": 12,
        "CAR": 18
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Camuflagem / Metamorfo / Parasita Arcano",
          "desc": "Vant. Furtividade grudado; vira objeto mágico pequeno; hospedeiro ganha +1 espaço/círculo (TR CON CD 10 ou +1 exaustão), 3×/descanso curto truque bônus (perde PV=nível), mas 1 no d20 ao conjurar perde o espaço."
        }
      ],
      "actions": [
        {
          "name": "Grudar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Psíquico",
          "desc": "Gruda em conjurador (ação FOR CD 15 de terceiro ou gastar todos os espaços solta causando 1d4 Psíquico/nível de conjurador)."
        },
        {
          "name": "Teleporte (1/Dia)",
          "desc": "Teleporta-se até 18 m (desgrudando-se automaticamente)."
        }
      ],
      "lore": "Carrapato cristalino que se disfarça de anel ou varinha e parasita conjuradores, concedendo espaços extras e truques bônus ao custo de exaustão e PV."
    },
    {
      "id": "cc_bearmit_crab",
      "source": "CC",
      "priority": 7,
      "name": "Caranguejo-Urso",
      "en": "Bearmit Crab",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 4,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Concussão"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Aparência Falsa / Carapaça Viscosa",
          "desc": "Imóvel parece monte de rochas; arma Perf./Cort. que o acertar exige TR FOR CD 13 ou fica colada (ação FOR CD 13 solta)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras, ou uma Garra e uma Mordida."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão, Agarrado (CD 13) e Contido (2 garras, máx. 1 cada)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        }
      ],
      "lore": "Monstruosidade costeira que cola pedras com própolis de abelha em sua carapaça para prender armas cortantes e perfurantes."
    },
    {
      "id": "cc_wind_demon",
      "source": "CC",
      "priority": 7,
      "name": "Demônio do Vento",
      "en": "Wind Demon",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 28,
      "hpFormula": "8d6",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 10,
        "INT": 10,
        "SAB": 7,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 8
      },
      "resistances": [
        "Fogo",
        "Elétrico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Abissal, Comum, Dialeto do Vazio",
      "habitats": [
        "Pântano",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Ruína das Flechas",
          "desc": "Ataques à distância contra ele rolam 1d6: 1–5 impõe Desvantagem; 6 reflete o ataque ao atacante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Gélida."
        },
        {
          "name": "Garra Gélida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 6 (1d4 + 4) Cortante mais 3 (1d6) Frio."
        }
      ],
      "reactions": [
        {
          "name": "Veloz como a Geada",
          "desc": "Após sofrer dano, move seu desl. sem oportunidades."
        }
      ],
      "lore": "Demônio inquieto de vento pestilento que reflete projéteis de volta aos atacantes e adora fedores de podridão."
    },
    {
      "id": "cc_giant_vampire_bat",
      "source": "CC",
      "priority": 7,
      "name": "Morcego Vampiro Gigante",
      "en": "Giant Vampire Bat",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 60,
      "hpFormula": "8d10 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 14,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas se Surdo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante + 7 (2d6) Necrótico (cura o morcego igualmente), Agarrado (CD 13) e Contido (máx. 1)."
        }
      ],
      "lore": "Morcego do tamanho de um cavalo capaz de agarrar presas em pleno ataque e drenar seu sangue."
    },
    {
      "id": "cc_cauldronborn",
      "source": "CC",
      "priority": 7,
      "name": "Nascido do Caldeirão",
      "en": "Cauldronborn",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 7,
        "CON": 12,
        "INT": 3,
        "SAB": 6,
        "CAR": 1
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Detectar Elixir / Regeneração / Disparada",
          "desc": "Localiza poções em 18 m (1,5 km direção); regenera 2 PV/turno; triplica desl. (18 m) rumo a uma poção."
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
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d4 + 2) Concussão."
        },
        {
          "name": "Chamar Poção (Recarga 5–6)",
          "save": "DES CD 13",
          "desc": "Poções em 3 m voam para 1,5 m dele (portador faz TR DES CD 13 por poção para segurar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Consumo",
          "desc": "Consome poção livre a 1,5 m ganhando seu efeito e +3 (1d6) PV e PV máx."
        }
      ],
      "lore": "Constructo de terra e pedra animado por poções derramadas em campos de batalha que persegue desesperadamente qualquer elixir."
    },
    {
      "id": "cc_iron_teeth_of_baba_yaga",
      "source": "CC",
      "priority": 7,
      "name": "Os Dentes de Ferro de Baba Yaga",
      "en": "The Iron Teeth of Baba Yaga",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 67,
      "hpFormula": "15d6 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 12,
        "INT": 18,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
      },
      "resistances": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Anão, Élfico, Infernal, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Beliscão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (3d4 + 4) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14, +6 ataque, só verbais. À vontade: Detectar Magia, Consertar, Raio de Gelo, Ataque Certeiro. 2/dia cada: Área Escorregadia, Mísseis Mágicos, Escudo Arcano. 1/dia cada: Flecha Ácida, Reflexos, Esquentar Metal."
        }
      ],
      "lore": "Dentaduras de ferro voadoras eruditas e teimosas que ocasionalmente fogem da boca de Baba Yaga para explorar ruínas ou sabotá-la."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_dragonborn_heavy_cavalry",
      "source": "CC",
      "priority": 7,
      "name": "Cavalaria Pesada Draconata",
      "en": "Dragonborn Heavy Cavalry",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 19,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 17,
        "INT": 10,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sela Travada / Guerreiro Montado",
          "desc": "Montado não cai Caído nem é desmontado; montaria imune a Enfeitiçado/Amedrontado."
        }
      ],
      "actions": [
        {
          "name": "Lança de Montaria",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d12+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d12 + 2) Perfurante (Investida 6 m+ montado: Atropelar bônus)."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "30/120 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d10 + 1) Perfurante."
        },
        {
          "name": "Atropelar (Montado)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 9 (2d6 + 2) Concussão; TR FOR CD 13 ou Caído."
        },
        {
          "name": "Sopro de Fogo (1/Descanso)",
          "save": "DES CD 13",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 10 (3d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Cavaleiro blindado draconato preso à sela de um lagarto gigante com brunea (CA 15) que rompe formações inimigas."
    },
    {
      "id": "cc_shadow_fey_pattern_dancer",
      "source": "CC",
      "priority": 7,
      "name": "Dançarino de Padrões Feérico das Sombras",
      "en": "Pattern Dancer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 12,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "DES": 5,
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Acrobacia": 5,
        "Enganação": 5,
        "Atuação": 7
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum, Élfico",
      "habitats": [
        "Urbano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajante das Trevas",
          "desc": "Vantagem em Arcanismo sobre estradas/magias das sombras."
        }
      ],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "45/180 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 5º, Carisma CD 13, +5 ataque. Truques: Globos de Luz, Ilusão Menor, Rajada de Veneno, Prestidigitação. 1º (4): Leque Cromático, Disfarçar-se, Mísseis Mágicos, Escudo Arcano. 2º (3): Reflexos, Imagem Espelhada. 3º (2): Imagem Maior, Indetectável. Em trio (Ações em Grupo, 18 m, 11º): Imobilizar Pessoa (à vontade), 3/dia Medo/Sono, 1/dia Confusão/Padrão Hipnótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante das Sombras (1/Dia)",
          "desc": "Teleporta 9 m nas sombras."
        }
      ],
      "lore": "Espião e artista itinerante da Rainha da Noite e da Magia que vende serviços por memórias e conjura ilusões coletivas em trupe."
    },
    {
      "id": "cc_forest_drake",
      "source": "CC",
      "priority": 7,
      "name": "Draco da Floresta",
      "en": "Forest Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d6 + 32",
      "initBonus": -1,
      "speed": {
        "walk": 9,
        "climb": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 8,
        "CON": 19,
        "INT": 12,
        "SAB": 15,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 5,
        "Natureza": 3
      },
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Dracônico, Druídico, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Salto Poderoso",
          "desc": "Salta 9 m/4,5 m; pousar a 1,5 m de inimigo dá Vantagem no 1º ataque do turno."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "5d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 17 (5d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Draco áptero aliado de druidas que ateia pequenas queimadas controladas para prevenir incêndios florestais catastróficos."
    },
    {
      "id": "cc_dragonborn_elementalist",
      "source": "CC",
      "priority": 7,
      "name": "Draconato Elementalista",
      "en": "Dragonborn Elementalist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 15,
        "INT": 12,
        "SAB": 10,
        "CAR": 17
      },
      "skills": {
        "Arcanismo": 3,
        "Furtividade": 5
      },
      "resistances": [
        "Fogo, Elétrico, Frio ou Veneno (Foco)"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Planície",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Foco Elemental / Mago de Guerra",
          "desc": "Carisma CD 13, +5 ataque: Chama (Produzir Chamas; 3/dia Esquentar Metal/Raio Ardente), Tempestade (Toque Chocante; 3/dia Reflexos/Lufada), Maré (Raio de Gelo; 3/dia Nevasca/Respirar na Água) ou Caverna (Rajada de Veneno; 3/dia Fundir-se às Pedras/Despedaçar); conjura em ataques de oportunidade."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Sopro Elemental (1/Descanso)",
          "save": "DES CD 12",
          "dmg": "3d6",
          "dmgType": "Fogo",
          "desc": "Cone 4,5 m: TR DES CD 12 ou 10 (3d6) do tipo de Foco Elemental (metade em sucesso)."
        }
      ],
      "lore": "Artilheiro arcano draconato especializado em um elemento (Chama, Tempestade, Maré ou Caverna) treinado para combate de linha."
    },
    {
      "id": "cc_light_dragon_wyrmling",
      "source": "CC",
      "priority": 7,
      "name": "Dragão da Luz Filhote",
      "en": "Light Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 15,
        "INT": 12,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "DES": 2,
        "CON": 4,
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Radiante"
      ],
      "conditionImmunities": [
        "Cego"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Deserto",
        "Costa",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Iluminação",
          "desc": "Luz plena 3 m e meia-luz +3 m."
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
          "name": "Sopro (Recarga 5–6)",
          "save": "DES CD 12",
          "dmg": "3d10",
          "dmgType": "Radiante",
          "desc": "Cone 4,5 m: Radiante (TR DES CD 12 ou 16 [3d10] Radiante, metade em sucesso) OU Clarão (TR CON CD 12 ou Cego; Morto-Vivo TR SAB CD 12 ou expulso 1 min, ND ≤1/2 destruído)."
        }
      ],
      "lore": "Filhote luminoso de dragão celestial que atravessa objetos sólidos e emite clarões destruidores de mortos-vivos."
    },
    {
      "id": "cc_flame_eater_swarm",
      "source": "CC",
      "priority": 7,
      "name": "Enxame Devorador de Chamas",
      "en": "Flame Eater Swarm",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d8 + 6",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 3,
        "DES": 15,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
        "CAR": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Fogo"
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
      "senses": "Percepção às Cegas 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Consumir Chama / Enxame",
          "desc": "Apaga fogo mundano no espaço (mágico: CON CD 13), ganhando +9 (2d8) Fogo na Mordida e 4 (1d8) Fogo/turno a ocupantes por 1 min."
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
          "atkBonus": 4,
          "reach": "0 m",
          "dmg": "2d6",
          "dmgType": "Perfurante",
          "desc": "Alvo no enxame: 7 (2d6) Perfurante (ou 3 [1d6] ≤metade PV; +9 [2d8] Fogo por 1 min após consumir chama)."
        }
      ],
      "lore": "Nuvem de morceguinhos de fuligem criados por cultistas de Camazotz que apagam fogueiras e armas flamejantes para incendiar suas mordidas."
    },
    {
      "id": "cc_dream_squire",
      "source": "CC",
      "priority": 7,
      "name": "Escudeiro Onírico",
      "en": "Dream Squire",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 2
      },
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Umbral",
      "habitats": [
        "Planar (Plano das Sombras)",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Devoção Vinculada / Vínculo do Mestre",
          "desc": "Vant. contra Enfeitiçado/Amedrontado; obedece ao mestre telepaticamente (Dissipar o Bem e Mal quebra vínculo e reverte em Guarda humano)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques corpo a corpo."
        },
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Psíquico",
          "desc": "Acerto: 5 (1d6 + 2) Concussão mais 3 (1d6) Psíquico."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Psíquico",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante mais 3 (1d6) Psíquico."
        }
      ],
      "reactions": [
        {
          "name": "Pelo Mestre",
          "desc": "Quando o mestre é alvo de ataque/magia no mesmo plano, teleporta para 1,5 m dele e assume o alvo sofrendo metade do dano."
        }
      ],
      "lore": "Mortal transformado em guarda-costas incansável de um nobre feérico das sombras que se teleporta para absorver golpes dirigidos ao mestre."
    },
    {
      "id": "cc_fear_liath",
      "source": "CC",
      "priority": 7,
      "name": "Fear Liath",
      "en": "Fear Liath",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 12,
      "hp": 33,
      "hpFormula": "6d10",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 10,
        "INT": 8,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 5,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Maldição Cinzenta / Inobservável",
          "desc": "Remover Maldição o destrói; matar Humanoide o liberta e ergue a vítima como novo Fear Liath em 1d4 h; vira incorpóreo (res. elementais/não mágicas) sempre que olhado diretamente."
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
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Concussão; TR CON CD 13 ou Cego 1 min."
        }
      ],
      "lore": "O Homem Cinzento das passagens montanhosas que fica incorpóreo sempre que alguém olha diretamente para ele e passa sua maldição a quem mata."
    },
    {
      "id": "cc_lystrosaurus",
      "source": "CC",
      "priority": 7,
      "name": "Listrossauro",
      "en": "Lystrosaurus",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 16,
        "INT": 2,
        "SAB": 9,
        "CAR": 6
      },
      "saves": {
        "CON": 5,
        "SAB": 1
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (2d4 + 3) Concussão (após mover 3 m+: TR FOR CD 13 ou Caído, Mordida bônus)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (3d6 + 3) Perfurante."
        }
      ],
      "lore": "Réptil herbívoro entroncado com presas voltadas para baixo usado como animal de guarda por kobolds em climas quentes."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_lady_in_white",
      "source": "CC",
      "priority": 7,
      "name": "Dama de Branco",
      "en": "Lady in White",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 10,
        "INT": 10,
        "SAB": 11,
        "CAR": 18
      },
      "resistances": [
        "Ácido",
        "Fogo",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Os idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        }
      ],
      "actions": [
        {
          "name": "Agarrar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Necrótico",
          "desc": "Acerto: 4 (1d4 + 2) Necrótico e gruda nas costas de Humanoide Grande/menor fora de visão (outro usa ação FOR CD 14 para puxar)."
        },
        {
          "name": "Infligir Pesar",
          "desc": "Faz 1 Agarrar no alvo grudado: reduz CAR em 1d4 até descanso (0 CAR mata; mulher morta vira Dama de Branco em 1d4 h)."
        },
        {
          "name": "Invisibilidade / Cadáver Revelado",
          "save": "SAB CD 13",
          "desc": "Fica Invisível (concentração) até atacar; ou revela rosto morto em 15 m (TR SAB CD 13 ou Amedrontado 1 min)."
        }
      ],
      "lore": "Espírito trágico vestido de branco que pede escolta na estrada antes de grudar nas costas da vítima e drenar seu Carisma com pesar."
    },
    {
      "id": "cc_glass_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Vidro",
      "en": "Glass Golem",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 49,
      "hpFormula": "11d6 + 11",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 13,
        "INT": 3,
        "SAB": 8,
        "CAR": 1
      },
      "vulnerabilities": [
        "Concussão"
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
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
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Estilhaço",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d6 + 2) Cortante."
        }
      ],
      "reactions": [
        {
          "name": "Estilhaçar",
          "desc": "Ao sofrer dano de Concussão, faz 1 ataque de Estilhaço contra cada criatura a 1,5 m."
        }
      ],
      "lore": "Golem menor quebradiço de vidro afiado que explode em cacos cortantes contra quem o golpea com armas de concussão."
    },
    {
      "id": "cc_kallikantzaros",
      "source": "CC",
      "priority": 7,
      "name": "Kallikantzaros",
      "en": "Kallikantzaros",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 59,
      "hpFormula": "17d6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 13,
        "CON": 10,
        "INT": 6,
        "SAB": 8,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Silvestre, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Ártico",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica",
          "desc": "Vantagem em salvaguardas contra Enfeitiçado e imune a sono mágico."
        },
        {
          "name": "Cheiros Odiosos",
          "desc": "Iniciar turno a 6 m de incenso ou sapatos velhos queimando exige TR CON CD 13 ou Desv. ataques e não pode aproximar-se."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Serrotes ou duas Lanças."
        },
        {
          "name": "Serrote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante (+1d6 contra alvos sem armadura)."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Serra da Miséria (Em Par)",
          "save": "DES CD 13",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Dois correm juntos com serra dupla: TR DES CD 13 ou 9 (2d6 + 2) Cortante + TR FOR CD 13 ou Caído (ambos fazem Serrote bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza Desengajar ou Esconder-se."
        }
      ],
      "lore": "Feérico subterrâneo com pernas de bode que passa o ano serrando as raízes de Yggdrasil e sobe à superfície nos doze dias do solstício de inverno."
    },
    {
      "id": "cc_kappa",
      "source": "CC",
      "priority": 7,
      "name": "Kappa",
      "en": "Kappa",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 16,
      "hp": 49,
      "hpFormula": "11d6 + 11",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 12,
        "INT": 7,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Atletismo": 6,
        "Medicina": 4,
        "Percepção": 4,
        "Furtividade": 4
      },
      "senses": "Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Pântano",
        "Costa",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Lutador Perito / Tigela na Cabeça / Escorregadio / Firme",
          "desc": "Agarra até Grande e arrasta sem reduzir desl.; se tigela esvaziar (Caído ou 2º agarrão) tem Desv. ataques/testes até encher; Vant. escapar agarrão e contra Caído."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante e Agarrado (CD 14; máx. 1 Grande/menor)."
        }
      ],
      "lore": "Espírito fluvial educado com casco de tartaruga e tigela de água no alto da cabeça apaixonado por pepinos que perde a força se derramar sua água."
    },
    {
      "id": "cc_kitsune",
      "source": "CC",
      "priority": 7,
      "name": "Kitsune",
      "en": "Kitsune",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 49,
      "hpFormula": "14d6",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 11,
        "INT": 12,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Metamorfo",
          "desc": "Polimorfa em Humanoide Pequeno/Médio (desl. 9 m; mantém caudas)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Florete e uma Adaga (humanoide) ou duas Mordidas (raposa)."
        },
        {
          "name": "Mordida (Raposa)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante."
        },
        {
          "name": "Florete (Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Adaga (Humanoide)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, +4 ataque, sem materiais. À vontade: Detectar Pensamentos, Raio de Fogo (2d10), Invisibilidade (pessoal), Imagem Maior. 2/dia cada: Disfarçar-se, Medo, Idiomas. 1/dia cada: Confusão, Voo."
        }
      ],
      "lore": "Espírito raposa feérico de múltiplas caudas mestre em ilusões, travessuras elegantes e lealdade aos seus amigos."
    },
    {
      "id": "cc_kuunganisha",
      "source": "CC",
      "priority": 7,
      "name": "Kuunganisha",
      "en": "Kuunganisha",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Qualquer Alinhamento Mau",
      "cr": "2",
      "ac": 13,
      "hp": 21,
      "hpFormula": "6d6",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 17,
        "CON": 11,
        "INT": 10,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Intuição": 3,
        "Furtividade": 5
      },
      "resistances": [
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
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Planar (Planos Inferiores)",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Visão Corruptora / Regeneração / Vontade do Mestre",
          "desc": "Vê em escuridão mágica; regenera 1 PV/turno; mestre pode conjurar magias originadas dele usando seus sentidos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Garra e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 ou +5 (2d4) Veneno e Envenenado 1 min."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante."
        },
        {
          "name": "Invisibilidade",
          "desc": "Fica Invisível (concentração) até atacar."
        }
      ],
      "lore": "Híbrido demoníaco-infernal criado como familiar condutor arcano que compartilha Resistência à Magia e permite ao mestre conjurar através de seus olhos."
    },
    {
      "id": "cc_kobold_junk_shaman",
      "source": "CC",
      "priority": 7,
      "name": "Xamã da Sucata Kobold",
      "en": "Junk Shaman",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 42,
      "hpFormula": "12d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 11,
        "INT": 11,
        "SAB": 17,
        "CAR": 9
      },
      "saves": {
        "DES": 4,
        "SAB": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Deserto"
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
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado de Sucata."
        },
        {
          "name": "Cajado de Sucata",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Fogo",
          "desc": "Acerto: 4 (1d4 + 2) Concussão mais 3 (1d6) Fogo."
        },
        {
          "name": "Jato de Chama",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d6) Fogo e incendeia (+3 [1d6] Fogo/turno até ação apagar)."
        },
        {
          "name": "Animar Objetos (1/Dia)",
          "desc": "Conjura Animar Objetos sem componentes (Sabedoria)."
        }
      ],
      "bonusActions": [
        {
          "name": "Armadura de Sucata",
          "desc": "Cria armadura mágica de sucata (CA 13 + DES; transforma acertos críticos contra si em acertos normais)."
        }
      ],
      "lore": "Oráculo marginal das pilhas de ferro-velho que anima sucata descartada e se protege em armadura mágica de cacos."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_roachling_scout",
      "source": "CC",
      "priority": 7,
      "name": "Batedor Barata",
      "en": "Roachling Scout",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Barata",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 63,
      "hpFormula": "14d6 + 14",
      "initBonus": 4,
      "speed": {
        "walk": 7.5,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 13,
        "INT": 10,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "DES": 6,
        "CON": 3
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 6,
        "Furtividade": 6,
        "Sobrevivência": 6
      },
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 3 m; Percepção passiva 16",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Resistente / Viajante Furtivo / Pouco Atraente",
          "desc": "Vant. em TR de CON; move-se furtivo em passo normal; Desv. em Atuação/Persuasão com outros povos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas Sujas ou dois Dardos Sujos."
        },
        {
          "name": "Espada Curta Suja",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Dardo Sujo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante mais 7 (2d6) Veneno."
        }
      ],
      "lore": "Espião furtivo e incansável do povo-barata com faro infalível para açúcar e armas besuntadas de sujeira venenosa."
    },
    {
      "id": "cc_rageipede",
      "source": "CC",
      "priority": 7,
      "name": "Centopeia da Fúria",
      "en": "Rageipede",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 15,
      "hp": 55,
      "hpFormula": "10d6 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 15,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem Natural / Mordida Surpresa",
          "desc": "Vant. Furtividade em florestas/grama alta; alvo surpreso tem Desv. no TR da Mordida."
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "save": "SAB CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perf. + 3 (1d6) Veneno; TR SAB CD 12 (Desv. se surpreso) ou Fúria 1 min (Vant. e +3 [1d6] corpo a corpo atacando qualquer criatura próxima exceto a centopeia)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        }
      ],
      "lore": "Centopeia de um metro cujo veneno leva vítimas a massacrar aliados para depois se alimentar da carniça deixada para trás."
    },
    {
      "id": "cc_lou_carcolh",
      "source": "CC",
      "priority": 7,
      "name": "Lou Carcolh",
      "en": "Lou Carcolh",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 3,
        "swim": 6
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "senses": "Sentido Sísmico 18 m; Percepção passiva 12",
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
          "name": "Línguas Pegajosas (6) / Trilha de Gosma (1/Dia)",
          "desc": "Estende 6 línguas em armadilha (TR DES CD 13 Contido); deixa trilha de terreno difícil por 1 min (Acrobacia CD 13 ou Caído, dura 1 h)."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 11 (2d8 + 2) Perf. + 2 (1d4) Veneno; TR CON CD 13 ou Envenenado 1 turno."
        },
        {
          "name": "Cuspir Veneno",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "3d10",
          "dmgType": "Veneno",
          "desc": "Acerto: 16 (3d10) Veneno."
        },
        {
          "name": "Língua Pegajosa / Puxar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "18 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Prende alvo Contido (6 línguas, CA 12, 10 PV, dano passa ao monstro); Puxar arrasta todos Contidos Grandes/menores 9 m Caídos (+ Mordida bônus se a 1,5 m)."
        }
      ],
      "lore": "Híbrido viscoso de serpente e caracol usado como montaria por feéricos sombrios que arma emboscadas estendendo seis línguas de 18 metros."
    },
    {
      "id": "cc_ratfolk_mercenary",
      "source": "CC",
      "priority": 7,
      "name": "Mercenário Povo-Rato",
      "en": "Ratfolk Mercenary",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Rato",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 15,
      "hp": 45,
      "hpFormula": "13d6",
      "initBonus": 4,
      "speed": {
        "walk": 7.5,
        "swim": 3
      },
      "attrs": {
        "FOR": 7,
        "DES": 18,
        "CON": 11,
        "INT": 14,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 6,
        "INT": 4
      },
      "skills": {
        "Acrobacia": 8,
        "Enganação": 2,
        "Intimidação": 2,
        "Percepção": 2,
        "Furtividade": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Esquadrão Retalhador / Agilidade / Armado até os Dentes",
          "desc": "+1 dado corpo a corpo perto de aliado; passa por Médios+; Espada após mover 3 m+ libera Dardo bônus."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Espadas Curtas (acertar ambas no mesmo alvo libera mordida automática +4 [1d8] Perf. como Ação Bônus) ou dois Dardos."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante (+1d6 com aliado a 1,5 m; após mover 3 m+ libera Dardo bônus a 6 m sem Desv.)."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Proteger o Chefão",
          "desc": "Concede +2 na CA ao empregador a 1,5 m contra um ataque."
        }
      ],
      "lore": "Soldado de aluguel especialista em túneis e emboscadas noturnas leal apenas até o próximo pagamento."
    },
    {
      "id": "cc_black_sun_orc",
      "source": "CC",
      "priority": 7,
      "name": "Orc do Sol Negro",
      "en": "Black Sun Orc",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Orc",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 14,
        "INT": 9,
        "SAB": 12,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Orc",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em jogadas de ataque e testes de Percepção baseados na visão."
        },
        {
          "name": "Visão do Sol Negro / Camuflagem em Pedra",
          "desc": "Vê em escuridão mágica; Vantagem em Furtividade em rochas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Clavas Grandes ou duas Fundas."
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
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move seu desl. em direção a um inimigo visível."
        }
      ],
      "lore": "Orc subterrâneo pálido estritamente noturno que enxerga em escuridão mágica e sequestra vítimas da superfície para sacrifícios."
    },
    {
      "id": "cc_pech",
      "source": "CC",
      "priority": 7,
      "name": "Pech",
      "en": "Pech",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "2",
      "ac": 15,
      "hp": 33,
      "hpFormula": "6d6 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 14,
        "INT": 11,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3
      },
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Terran, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Montanha",
        "Planar (Terra)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, Desvantagem em jogadas de ataque e testes de Percepção baseados na visão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Picareta e um Martelo (acertar ambos no mesmo alvo: TR CON CD 11 ou Incapacitado 1 turno)."
        },
        {
          "name": "Picareta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Martelo",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão."
        }
      ],
      "bonusActions": [
        {
          "name": "Um com a Pedra (1/Descanso)",
          "desc": "Em contato com pedra bruta, ganha resistência a Perfurante e Cortante até fim do próx. turno."
        }
      ],
      "lore": "Elemental da terra humilde de braços pétreos e unhas de pitão que esculpe monólitos para gigantes da pedra e adora cerveja."
    },
    {
      "id": "cc_roggenwolf",
      "source": "CC",
      "priority": 7,
      "name": "Roggenwolf",
      "en": "Roggenwolf",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 13,
        "INT": 5,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Necrótico."
        },
        {
          "name": "Uivo (Recarga 5–6)",
          "save": "SAB CD 13",
          "desc": "Raio 9 m (mental; exceto Constructos/Mortos-Vivos): TR SAB CD 13 ou Amedrontado e Contido 1 min."
        }
      ],
      "lore": "Lobo branco de olhos negros que ronda plantações de centeio e milho imobilizando presas inteligentes com uivos telepáticos."
    },
    {
      "id": "cc_scitalis",
      "source": "CC",
      "priority": 7,
      "name": "Scitalis",
      "en": "Scitalis",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 13,
      "hp": 58,
      "hpFormula": "9d10 + 9",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 12,
        "INT": 2,
        "SAB": 18,
        "CAR": 3
      },
      "saves": {
        "CON": 3,
        "SAB": 6,
        "CAR": 2
      },
      "skills": {
        "Percepção": 6
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção às Cegas 3 m; Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta",
        "Pântano"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 9 (2d8) Veneno."
        },
        {
          "name": "Escamas Atordoantes",
          "save": "SAB CD 14",
          "desc": "Alvos em 18 m que a vejam: TR SAB CD 14 ou Atordoado 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Serpente de sangue quente de escamas iridescentes hipnóticas (que rendem um Manto de Iridescência) capaz de vagar até por terras árticas."
    },
    {
      "id": "cc_lesser_scrag",
      "source": "CC",
      "priority": 7,
      "name": "Scrag Menor",
      "en": "Lesser Scrag",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 15,
        "INT": 8,
        "SAB": 10,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Aquan",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Regeneração",
          "desc": "Recupera 5 PV/turno em contato com água (Ácido/Fogo desativam no próx. turno)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante."
        }
      ],
      "lore": "Primo marinho menor do troll que rouba redes de pescadores e regenera enquanto estiver em contato com a água."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_crypt_spider",
      "source": "CC",
      "priority": 7,
      "name": "Aranha de Cripta",
      "en": "Crypt Spider",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 15,
      "hp": 38,
      "hpFormula": "7d8 + 7",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 10,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Enganação": 1,
        "Intimidação": 1,
        "Furtividade": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Sentido na Teia / Andar na Teia",
          "desc": "Sente posição exata de criaturas na mesma teia e ignora restrições de movimento em teias."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d8 + 2) Perf. + TR CON CD 13 ou 9 (2d8) Veneno (0 PV estabiliza Envenenado e Paralisado 1 h)."
        },
        {
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/18 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Contido (FOR CD 13 ou teia CA 10, 5 PV, vuln. Fogo)."
        },
        {
          "name": "Criar Zumbi",
          "desc": "Anima humanoide morto por seu veneno como Zumbi por 1d4 dias (máx. 4; ao morrer/terminar estoura em Enxame de Aranhas)."
        }
      ],
      "bonusActions": [
        {
          "name": "Encasular Presa",
          "desc": "Alvo Contido em teia a 1,5 m passa a ter Desv. em testes e TR para escapar."
        }
      ],
      "lore": "Aracnídeo inteligente negro e rubro de cemitérios que põe ovos em cadáveres animados como zumbis incubadores."
    },
    {
      "id": "cc_terror_bird",
      "source": "CC",
      "priority": 7,
      "name": "Ave do Terror",
      "en": "Terror Bird",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 12,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Mordida em Passagem",
          "desc": "Mover ≥6 m em linha reta rumo ao alvo dá Vantagem no próximo ataque."
        }
      ],
      "actions": [
        {
          "name": "Bico Serrilhado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "3d6+4",
          "dmgType": "Cortante",
          "save": "CON CD 12",
          "desc": "Acerto: 14 (3d6 + 4) Cortante; TR CON CD 12 ou +7 (2d6) Cortante no início do próx. turno."
        }
      ],
      "lore": "Ave corredora de três metros caçadora em bando usada como montaria por tribos das planícies (variante Rainha Vermelha ND 4 faz 2 Bicos e corre no ar até 60 m)."
    },
    {
      "id": "cc_clacking_skeleton",
      "source": "CC",
      "priority": 7,
      "name": "Esqueleto Estalante",
      "en": "Clacking Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "10d8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 11,
        "INT": 6,
        "SAB": 8,
        "CAR": 5
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Estalo Horrível",
          "desc": "Ao mover ≥3 m, Bestas e Humanoides em 9 m que o ouçam fazem TR SAB CD 13 ou Amedrontados 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Glaive e uma Chifrada, ou dois Arcos Curtos."
        },
        {
          "name": "Glaive",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        }
      ],
      "lore": "Guardião de tumbas montado com restos misturados de ossos e chifres cujo ranger rítmico apavora quem o escuta."
    },
    {
      "id": "cc_shadow_skeleton",
      "source": "CC",
      "priority": 7,
      "name": "Esqueleto das Sombras",
      "en": "Shadow Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 15,
        "INT": 9,
        "SAB": 11,
        "CAR": 9
      },
      "resistances": [
        "Fogo",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Pântano",
        "Costa",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) Cortante (+7 [2d6] Necrótico se alvo marcado por aura sombria)."
        },
        {
          "name": "Dardos de Dedos",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d4 + 3) Perf. + 3 (1d6) Necrótico; vivo faz TR CON CD 12 ou aura sombria 1 min (+2d6 Necr. nas Cimitarras; ação Arcanismo CD 12 ou cura mágica apaga)."
        }
      ],
      "lore": "Servo cruel dos senhores dos rios sombrios com costelas repletas de essência negra serpentina que marca presas com dardos de osso."
    },
    {
      "id": "cc_sigilian",
      "source": "CC",
      "priority": 7,
      "name": "Sigiliano",
      "en": "Sigilian",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "2",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 14,
        "INT": 5,
        "SAB": 10,
        "CAR": 20
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Psíquico"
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
        "Paralisado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Cognívoro / Lar Doce Tomo",
          "desc": "Passa por 2,5 cm; em livro comum come 1d6 páginas e cura 7 (2d6) PV/turno; entra em livro gastando metade desl. (carregado TR DES CD 14 evita; Investigação CD 12 + Ação Bônus rasgar páginas expulsa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Recortar e dois Colar."
        },
        {
          "name": "Recortar",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante e copia 1 ataque de arma do alvo por 1 min."
        },
        {
          "name": "Colar",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "1d8",
          "dmgType": "Cortante",
          "desc": "Acerto: aplica dado e tipo de dano da arma copiada por Recortar em runas luminosas."
        },
        {
          "name": "Devorar Magia",
          "desc": "Dentro de grimório come a magia de maior círculo e sai: próx. Colar usa dados = círculo ou cura 3 PV/círculo (dono repara por metade do custo/tempo)."
        }
      ],
      "lore": "Nuvem de runas vivas nascida de erros de transcrição que salta entre livros devorando texto e magias inscritas."
    },
    {
      "id": "cc_trollkin_grunt",
      "source": "CC",
      "priority": 7,
      "name": "Soldado Trollkin",
      "en": "Trollkin Grunt",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 14,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 9,
        "SAB": 11,
        "CAR": 10
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Ártico",
        "Colina",
        "Floresta"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração / Couro Grosso",
          "desc": "Cura 3 PV/turno (Ácido/Fogo desativa); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças ou dois Arcos Longos."
        },
        {
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) ou 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Arco Longo",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "45/180 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d8 + 1) Perfurante."
        }
      ],
      "lore": "Guarda-costas bruto e resistente que defende o lar do clã trollkin sob as ordens do xamã."
    },
    {
      "id": "cc_vanara",
      "source": "CC",
      "priority": 7,
      "name": "Vanara",
      "en": "Vanara",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Símio",
      "alignment": "Neutro e Bom",
      "cr": "2",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 15,
        "CAR": 12
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Símio",
      "habitats": [
        "Floresta",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Salto Parado",
          "desc": "Salto em distância 9 m e altura 4,5 m sem impulso."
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
          "save": "DES CD 13",
          "desc": "Acerto: 12 (2d8 + 3) Concussão; TR DES CD 13 ou larga a arma em 3 m."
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
          "name": "Uivo (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d8",
          "dmgType": "Trovão",
          "desc": "Cone 4,5 m: TR CON CD 13 ou 18 (4d8) Trovão e Surdo 1 min (metade sem ensurdecer)."
        }
      ],
      "bonusActions": [
        {
          "name": "Distrair / Corrida Quadrúpede",
          "desc": "Alvo a 1,5 m faz TR DES CD 13 ou Desv. contra ele 1 turno; ou corre 24 m sem oportunidades com mãos livres (≤4,5 kg)."
        }
      ],
      "lore": "Guardião florestal símio espiritualizado de turbante colorido que alerta intrusos com canções sonoras ouvidas a quilômetros."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_white_stag",
      "source": "CC",
      "priority": 7,
      "name": "Cervo Branco",
      "en": "White Stag",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "2",
      "ac": 13,
      "hp": 45,
      "hpFormula": "7d10 + 7",
      "initBonus": 2,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 13,
        "INT": 10,
        "SAB": 14,
        "CAR": 15
      },
      "skills": {
        "Atletismo": 5,
        "Intuição": 4,
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Celestial, Comum, Élfico e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Planar (Planos Superiores)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amado pelos Deuses / Corredor da Floresta / Salto com Impulso",
          "desc": "Seu assassino é amaldiçoado pela natureza (Desv. Adestrar Animais, raízes e ventos contrários até Remover Maldição/penitência); ignora terreno difícil florestal; salta 7,5 m com impulso 3 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e uma Cascos."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        }
      ],
      "lore": "Mensageiro celestial resplandecente enviado pelos deuses élficos para guiar heróis em florestas; matá-lo invoca maldição divina da natureza."
    },
    {
      "id": "cc_wind_eater",
      "source": "CC",
      "priority": 7,
      "name": "Devorador de Vento",
      "en": "Wind Eater",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "2",
      "ac": 14,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 18,
        "CON": 14,
        "INT": 12,
        "SAB": 16,
        "CAR": 13
      },
      "saves": {
        "CON": 4,
        "SAB": 5
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
        "Necrótico",
        "Perfurante",
        "Cortante",
        "Trovão"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 15",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil (sofre 5 [1d10] Energia se terminar turno dentro de objeto)."
        },
        {
          "name": "Aura de Silêncio",
          "desc": "Desv. Percepção auditiva em 36 m; em 6 m cria Silêncio móvel (Surdos e imunes a Trovão)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, só somáticos. À vontade: Imagem Silenciosa. 3/dia cada: Nublar, Imagem Maior. 1/dia: Miragem Arcana."
        }
      ],
      "bonusActions": [
        {
          "name": "Mesclar nas Sombras",
          "desc": "Na meia-luz/escuridão fica Invisível até atacar, entrar em luz plena ou encerrar."
        }
      ],
      "lore": "Vítima silenciosa de guerras arcanas que assombra ruínas devastadas em aura permanente de silêncio para impedir saques de saberes proibidos."
    },
    {
      "id": "cc_wind_weasel",
      "source": "CC",
      "priority": 7,
      "name": "Doninha do Vento",
      "en": "Wind Weasel",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Caótico e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "DES": 5
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre, Umbral",
      "habitats": [
        "Floresta",
        "Planar (Agrestia das Fadas)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e duas Garras-Foice."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Garra-Foice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Folhas Rodopiantes (Forma Redemoinho)",
          "save": "DES CD 13",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "No espaço do redemoinho: TR DES CD 13 ou 21 (6d6) Cortante (metade em sucesso)."
        },
        {
          "name": "Metamorfo",
          "desc": "Vira redemoinho (voo 18 m, Sobrevoo, passa 2,5 cm, parece redemoinho natural Investigação CD 15, res. não mágico, imune Agarrado/Petrificado/Contido/Caído; Lentidão força volta Incapacitado 1 turno; Ação Bônus volta)."
        }
      ],
      "lore": "Feérico mustelídeo azul e branco de garras em foice que se disfarça de redemoinho de folhas de outono para retalhar invasores."
    },
    {
      "id": "cc_vampire_thrall",
      "source": "CC",
      "priority": 7,
      "name": "Servo Vampírico",
      "en": "Vampire Thrall",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Alinhamento Não-Bom",
      "cr": "2",
      "ac": 12,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 14,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 4,
        "CON": 4
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 11",
      "languages": "Qualquer um idioma (geralmente Comum)",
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
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Vinculado ao Sangue / Sentidos Aguçados / Regeneração Limitada",
          "desc": "Sem 30 ml de sangue vampírico/sem. fica Envenenado e perde poderes; Vant. Percepção; cura 2 PV/turno fora do sol (Radiante desativa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Longa."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d8 + 2) ou 7 (1d10 + 2) Cortante."
        }
      ],
      "lore": "Mortal viciado em doses semanais de sangue de seu mestre vampiro, recebendo sentidos aguçados, escalada e regeneração leve."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_metee_kolen_ol",
      "source": "CC",
      "priority": 7,
      "name": "Metee-Kolen-Ol",
      "en": "Metee-Kolen-Ol",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Caótico e Mau",
      "cr": "2",
      "ac": 16,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 14,
        "INT": 17,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Arcanismo": 5,
        "Intuição": 3
      },
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Exaustão"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Comum mais dois idiomas quaisquer",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Olhar Invernal",
          "desc": "Iniciar turno em 9 m vendo-o exige TR SAB CD 12 ou desl. metade, -2 CA e -2 TR DES por 1 min (pode desviar olhar; imune 24h após passar)."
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
          "name": "Conjuração",
          "desc": "Mago 5º, Inteligência CD 13, +5 ataque. Truques: Toque Arrepiante, Ilusão Menor, Luz, Raio de Gelo. 1º (4): Leque Cromático, Névoa Obscurecente, Armadura Arcana (inclusa). 2º (3): Flecha Ácida, Alterar-se, Despedaçar. 3º (2): Dissipar Magia, Nevasca."
        }
      ],
      "lore": "Arcanista de coração gelado corrompido por deuses dos ermos congelados cujo olhar entorpece inimigos."
    },
    {
      "id": "cc_yakirian",
      "source": "CC",
      "priority": 7,
      "name": "Yakiriano",
      "en": "Yakirian",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Yakiriano",
      "alignment": "Leal e Neutro",
      "cr": "2",
      "ac": 13,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 11,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 4,
        "Sobrevivência": 3
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Yakiriano (entende Dialeto do Vazio, mas recusa falar)",
      "habitats": [
        "Montanha",
        "Ártico"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Alma Resiliente",
          "desc": "Vantagem em TR contra Enfeitiçado, Amedrontado, confusão, corrupção ou loucura."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e uma Faca Ritual."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Faca Ritual",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Consumir Coração",
          "desc": "Consome coração de humanoide/gigante morto a 1,5 m há <1 min: aprende respostas a 2 perguntas, +10 PV máx./atuais e Vant. em FOR e todos os TR por 1 h."
        }
      ],
      "lore": "Povo-iaque espiritualizado do Planalto de Leng que contém horrores do Vazio e honra mortos consumindo seus corações (variante Cismático ND 3 consome e aprisiona a alma por 24 h)."
    },
    {
      "id": "cc_yann_an_oed",
      "source": "CC",
      "priority": 7,
      "name": "Yann-An-Oed",
      "en": "Yann-An-Oed",
      "size": "Enorme",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro",
      "cr": "2",
      "ac": 12,
      "hp": 47,
      "hpFormula": "5d12 + 15",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 11,
        "CON": 17,
        "INT": 8,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 2
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Aquan, Telepatia 36 m",
      "habitats": [
        "Subaquático",
        "Costa",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem Subaquática",
          "desc": "Vantagem em Furtividade submerso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "4,5 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d4 + 2) Concussão, Agarrado (CD 12) e Contido (máx. 2 Grandes/menores)."
        },
        {
          "name": "Engolir",
          "desc": "Mordida em agarrado Grande/menor engole: Cego, Contido, cobertura total, 7 (2d6) Ácido/turno (máx. 1; ≥10 dano interno TR CON CD 11 regurgita)."
        },
        {
          "name": "Pio (1/Descanso)",
          "save": "SAB CD 12",
          "desc": "Raio 36 m: TR SAB CD 12 ou responde ao pio e é rastreado infalivelmente por 1 h mesmo através de magia ou planos."
        }
      ],
      "lore": "Aberração anfíbia de seis olhos e braços de tentáculos nascida de esporos dimensionais cujo pio de coruja obriga presas a revelar sua posição."
    },
    {
      "id": "cc_blood_zombie",
      "source": "CC",
      "priority": 7,
      "name": "Zumbi de Sangue",
      "en": "Blood Zombie",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "2",
      "ac": 10,
      "hp": 51,
      "hpFormula": "6d8 + 24",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 6,
        "CON": 18,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "saves": {
        "SAB": 0
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende os idiomas que conhecia em vida, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fortitude Morta-Viva",
          "desc": "Ao cair a 0 PV (salvo Radiante ou crítico), TR CON CD 5 + dano deixa em 1 PV."
        },
        {
          "name": "Drenar Sangue",
          "desc": "Tocar ou golpear a 1,5 m causa 4 (1d8) Necrótico e dá PV temp. (Radiante ou arma mágica desativa 1 turno)."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 7 (1d10 + 2) Concussão + 4 (1d8) Necrótico (ganha PV temp. iguais, acumuláveis até metade dos PV máx.)."
        }
      ],
      "lore": "Cadáver encharcado de sangue vivo a serviço de magos de sangue e vampiros que drena sangue ao menor toque."
    }
  ];

  monApi.registerMonsters(ND_2_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
