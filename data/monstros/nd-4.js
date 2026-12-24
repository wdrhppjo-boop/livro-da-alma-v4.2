/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 4
   Arquivo: data/monstros/nd-4.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_4_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_aarakocra_aeromancer",
      "source": "MM2024",
      "priority": 1,
      "name": "Aeromante Aarakocra",
      "en": "Aarakocra Aeromancer",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 12,
        "INT": 13,
        "SAB": 17,
        "CAR": 12
      },
      "saves": {
        "DES": 5,
        "SAB": 5
      },
      "skills": {
        "Arcanismo": 3,
        "Natureza": 5,
        "Percepção": 7
      },
      "senses": "Percepção passiva 17",
      "languages": "Aarakocra, Primordial (Auran)",
      "habitats": [
        "Montanha",
        "Planos (Plano Elemental do Ar)"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "O aarakocra realiza dois ataques de Cajado de Vento e pode usar Conjuração para lançar Lufada de Vento."
        },
        {
          "name": "Cajado de Vento",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d10 Elétrico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5 para acertar, alcance 1,5 m ou distância 36 m. Acerto: 7 (1d8 + 3) Concussão mais 11 (2d10) Elétrico."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13), sem componentes materiais. À vontade: Elementalismo, Lufada de Vento, Mãos Mágicas, Mensagem. 1/dia: Relâmpago."
        }
      ],
      "reactions": [
        {
          "name": "Queda Suave (1/Dia)",
          "desc": "O aarakocra lança Queda Suave em resposta ao gatilho da magia, usando Sabedoria."
        }
      ],
      "lore": "Aeromantes aarakocras controlam ventos mágicos oriundos das tempestades sem fim do Plano Elemental do Ar."
    },
    {
      "id": "mm24_banshee",
      "source": "MM2024",
      "priority": 1,
      "name": "Banshee",
      "en": "Banshee",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 54,
      "hpFormula": "12d8",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 14,
        "CON": 10,
        "INT": 12,
        "SAB": 11,
        "CAR": 17
      },
      "saves": {
        "SAB": 2
      },
      "resistances": [
        "Ácido",
        "Concussão",
        "Fogo",
        "Elétrico",
        "Perfurante",
        "Cortante",
        "Trovejante"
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
      "languages": "Comum, Élfico",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Detectar Vida",
          "desc": "Sente magicamente a direção de criaturas a até 1,5 km que não sejam Constructos ou Mortos-Vivos."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Realiza dois ataques de Toque Corruptor e usa Horrorizar."
        },
        {
          "name": "Toque Corruptor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Necrótico."
        },
        {
          "name": "Horrorizar",
          "save": "SAB CD 13",
          "desc": "TR SAB CD 13, uma criatura visível a até 18 m que possa ver a banshee. Falha: Amedrontado até o início do próximo turno da banshee. Sucesso: imune a este efeito desta banshee por 24 horas."
        },
        {
          "name": "Lamento Mortal (1/Dia)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Psíquico",
          "desc": "Se não estiver sob luz solar, solta um lamento fúnebre. TR CON CD 13, cada criatura a até 9 m que possa ouvir (exceto Constructos e Mortos-Vivos). Falha: se tiver 25 PV ou menos, cai a 0 PV; caso contrário, sofre 10 (3d6) Psíquico."
        }
      ],
      "lore": "Espíritos atormentados por amargura ou pesar, cujos lamentos podem ceifar os vivos instantaneamente."
    },
    {
      "id": "mm24_chuul",
      "source": "MM2024",
      "priority": 1,
      "name": "Chuul",
      "en": "Chuul",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 16,
        "INT": 5,
        "SAB": 11,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Dialeto Obscuro, mas não fala",
      "habitats": [
        "Costa",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Sentir Magia",
          "desc": "Detecta magia a até 36 m como a magia Detectar Magia, mas sem ser um efeito mágico."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pinça e usa Tentáculos Paralisantes."
        },
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 9 (1d10 + 4) Concussão; se Grande ou menor, fica Agarrado (CD 14 para escapar) por uma de duas pinças."
        },
        {
          "name": "Tentáculos Paralisantes",
          "save": "CON CD 13",
          "desc": "TR CON CD 13, uma criatura Agarrada pelo chuul. Falha: Envenenado e Paralisado; repete o TR ao final de cada turno (passa automaticamente após 1 minuto)."
        }
      ],
      "lore": "Servos quitinosos criados em eras primevas por aboletes para coletar relíquias mágicas e guardar ruínas submersas."
    },
    {
      "id": "mm24_couatl",
      "source": "MM2024",
      "priority": 1,
      "name": "Couatl",
      "en": "Couatl",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "4",
      "ac": 19,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 5,
      "speed": {
        "walk": 9,
        "fly": 27
      },
      "attrs": {
        "FOR": 16,
        "DES": 20,
        "CON": 17,
        "INT": 18,
        "SAB": 20,
        "CAR": 18
      },
      "saves": {
        "CON": 5,
        "SAB": 7
      },
      "resistances": [
        "Concussão",
        "Perfurante",
        "Cortante"
      ],
      "immunities": [
        "Psíquico",
        "Radiante"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 15",
      "languages": "Todos; telepatia 36 m",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pradaria",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Mente Blindada",
          "desc": "Seus pensamentos não podem ser lidos por nenhum meio, e comunicação telepática só ocorre se ele permitir."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 11 (1d12 + 5) Perfurante e o alvo fica Envenenado até o fim do próximo turno do couatl."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 15",
          "dmg": "1d6+5",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 15, criatura Média ou menor visível a até 1,5 m. Falha: 8 (1d6 + 5) Concussão, Agarrado (CD 13 para escapar) e Contido até o agarramento terminar."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 15), sem componentes. À vontade: Detectar o Bem e o Mal, Detectar Magia, Detectar Pensamentos, Alterar Forma (apenas Fera ou Humanoide, sem PV temp. nem Concentração). 1/dia cada: Criar Alimentos, Sonho, Restauração Maior, Vidência, Sono."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (2/Dia)",
          "desc": "Lança Bênção, Restauração Menor ou Santuário sem componentes usando Sabedoria."
        }
      ],
      "lore": "Serpentes aladas celestiais que personificam decretos divinos e protegem segredos sagrados e profecias."
    },
    {
      "id": "mm24_flameskull",
      "source": "MM2024",
      "priority": 1,
      "name": "Crânio Flamejante",
      "en": "Flameskull",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 40,
      "hpFormula": "9d4 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 17,
        "CON": 14,
        "INT": 16,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 5,
        "Percepção": 2
      },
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
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum mais dois outros idiomas",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 4,5 m de raio e meia-luz por mais 4,5 m."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Restauração Morta-Viva",
          "desc": "Se destruído, recupera todos os PV em 1 hora, salvo se Água Benta for aspergida ou Dissipar o Bem e o Mal for lançado sobre seus restos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Raio de Fogo."
        },
        {
          "name": "Raio de Fogo",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "3d6+3",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 18 m. Acerto: 13 (3d6 + 3) Fogo."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 13), sem componentes somáticos ou materiais. À vontade: Mãos Mágicas. 2/dia: Mísseis Mágicos (2º círculo). 1/dia: Bola de Fogo."
        }
      ],
      "lore": "Crânios voadores em chamas erguidos dos restos de conjuradores obcecados para guardar criptas e segredos."
    },
    {
      "id": "mm24_swarm_of_dretches",
      "source": "MM2024",
      "priority": 1,
      "name": "Enxame de Dretches",
      "en": "Swarm of Dretches",
      "size": "Grande",
      "type": "Ínfero",
      "tag": "Enxame de Pequenos, Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 45,
      "hpFormula": "6d10 + 12",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 11,
        "CON": 14,
        "INT": 5,
        "SAB": 8,
        "CAR": 3
      },
      "resistances": [
        "Concussão",
        "Frio",
        "Fogo",
        "Elétrico",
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
        "Envenenado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Abissal; telepatia 18 m (apenas com quem entende Abissal)",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Fétida",
          "desc": "TR CON CD 12 para qualquer criatura que inicie seu turno em uma emanação de 3 m. Falha: Envenenado até o início do próximo turno dela (apenas ação OU ação bônus e sem Reações)."
        },
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas para criaturas Pequenas. Não recupera PV nem ganha PV temporários."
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
          "dmg": "3d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 12 (3d6 + 2) Cortante, ou 9 (3d4 + 2) Cortante se Sangrando."
        }
      ],
      "lore": "Multidões frenéticas de dretches que assolam regiões durante invasões abissais."
    },
    {
      "id": "mm24_ettin",
      "source": "MM2024",
      "priority": 1,
      "name": "Ettin",
      "en": "Ettin",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 8,
        "CON": 17,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Atordoado",
        "Inconsciente"
      ],
      "gear": "Machado de Batalha, Maça Estrela",
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Gigante",
      "habitats": [
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Machado de Batalha e um de Maça Estrela."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Cortante; se Grande ou menor, fica Caído."
        },
        {
          "name": "Maça Estrela",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Perfurante, e o alvo tem Desvantagem na próxima jogada de ataque antes do fim do próximo turno dele."
        }
      ],
      "lore": "Gigantes briguentos de duas cabeças com personalidades distintas e força avassaladora."
    },
    {
      "id": "mm24_bone_naga",
      "source": "MM2024",
      "priority": 1,
      "name": "Naga Óssea",
      "en": "Bone Naga",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 12,
        "INT": 16,
        "SAB": 15,
        "CAR": 15
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida. Pode substituir qualquer ataque por Olhar Serpentino."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) Perfurante mais 7 (2d6) Necrótico."
        },
        {
          "name": "Olhar Serpentino",
          "save": "SAB CD 13",
          "dmg": "3d6+3",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 13, uma criatura visível a até 18 m. Falha: 13 (3d6 + 3) Psíquico e fica Enfeitiçada até o início do próximo turno da naga."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência (CD 13), sem componentes materiais. À vontade: Mãos Mágicas, Taumaturgia. 1/dia cada: Comando, Detectar Pensamentos, Relâmpago."
        }
      ],
      "lore": "Restos esqueléticos de nagas erguidas por rituais profanos para servir como guardiãs imortais."
    },
    {
      "id": "mm24_black_pudding",
      "source": "MM2024",
      "priority": 1,
      "name": "Pudim Negro",
      "en": "Black Pudding",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 7,
      "hp": 68,
      "hpFormula": "8d10 + 24",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 5,
        "CON": 16,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "immunities": [
        "Ácido",
        "Frio",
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
          "name": "Forma Corrosiva",
          "desc": "Quem acerta o pudim em corpo a corpo sofre 4 (1d8) Ácido. Munição não mágica é destruída. Armas não mágicas acumulam -1 nas jogadas de ataque (destruídas em -5; reparável com Consertar). Em 1 minuto, corrói 60 cm de madeira ou metal não mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode Dissolvente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "4d6+3",
          "dmgType": "Ácido",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 17 (4d6 + 3) Ácido. Armadura não mágica vestida pelo alvo sofre penalidade cumulativa de -1 na CA (destruída se reduzida a 10; reparável com Consertar)."
        }
      ],
      "reactions": [
        {
          "name": "Dividir",
          "desc": "Gatilho: enquanto Grande ou Médio com 10+ PV, fica Sangrando ou sofre dano Elétrico ou Cortante. Divide-se em dois novos Pudins Negros um tamanho menor, cada um com metade dos PV atuais (arredondado para baixo)."
        }
      ],
      "lore": "Massas disformes e corrosivas que dissolvem carne, madeira e metal e se multiplicam ao serem cortadas ou eletrocutadas."
    },
    {
      "id": "mm24_bullywug_bog_sage",
      "source": "MM2024",
      "priority": 1,
      "name": "Sábio do Pântano Batraquiano",
      "en": "Bullywug Bog Sage",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 16,
        "CAR": 12
      },
      "saves": {
        "CON": 4,
        "SAB": 5
      },
      "skills": {
        "Natureza": 4,
        "Furtividade": 5
      },
      "gear": "Bolsa de Componentes",
      "senses": "Percepção passiva 13",
      "languages": "Batraquiano, Comum, Silvestre",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Implementos, Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Falar com Sapos e Rãs",
          "desc": "Pode comunicar conceitos simples a sapos e rãs falando em Batraquiano."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado do Brejo. Pode substituir qualquer ataque por Conjuração para lançar Raio Adoecente."
        },
        {
          "name": "Cajado do Brejo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão mais 10 (3d6) Veneno."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria (CD 13, +5 ataque mágico). À vontade: Luzes Dançantes, Druidismo, Raio Adoecente. 1/dia cada: Falar com Plantas, Esfera Vitriólica."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Xamãs batraquianos que canalizam a magia dos charcos para adoecer invasores e conversar com a flora pantanosa."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_guard_captain",
      "source": "MM 2024",
      "priority": 1,
      "name": "Capitão da Guarda",
      "en": "Guard Captain",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 18,
      "acNote": "Peitoral, Escudo",
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 12,
        "SAB": 14,
        "CAR": 13
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 4
      },
      "gear": [
        "Peitoral",
        "Azagaias (6)",
        "Espada Longa",
        "Escudo"
      ],
      "senses": "Percepção passiva 14",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Azagaia ou Espada Longa em qualquer combinação."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou distância 9/36 m. Acerto: 14 (3d6 + 4) Perfurante."
        },
        {
          "name": "Espada Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 15 (2d10 + 4) Cortante."
        }
      ],
      "lore": "Veteranos da guarda urbana, guarda-costas de elite e protetores de cofres e relíquias."
    },
    {
      "id": "mm24_red_dragon_wyrmling",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão Vermelho Filhote",
      "en": "Red Dragon Wyrmling",
      "size": "Médio",
      "type": "Dragão",
      "tag": "Cromático",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 17,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9,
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
        "Fogo"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Dracônico",
      "habitats": [
        "Colina",
        "Montanha"
      ],
      "treasure": "Qualquer",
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
          "dmgType": "Cortante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 9 (1d10 + 4) Cortante mais 3 (1d6) Fogo."
        },
        {
          "name": "Sopro de Fogo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "TR DES CD 13, cone de 4,5 m. Falha: 24 (7d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Filhotes arrogantes e incendiários que intimidam criaturas menores para acumular seus primeiros tesouros."
    },
    {
      "id": "mm24_ghost",
      "source": "MM 2024",
      "priority": 1,
      "name": "Fantasma",
      "en": "Ghost",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 11,
      "hp": 45,
      "hpFormula": "10d8",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "fly": 12,
        "hover": true
      },
      "attrs": {
        "FOR": 7,
        "DES": 13,
        "CON": 10,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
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
        "Amedrontado",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Visão Etérea",
          "desc": "O fantasma pode enxergar até 18 m no Plano Etéreo quando está no Plano Material."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Murchador."
        },
        {
          "name": "Toque Murchador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d10+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 19 (3d10 + 3) Necrótico."
        },
        {
          "name": "Forma Etérea",
          "desc": "Lança Forma Etérea sem componentes usando Carisma. Fica visível no Plano Material enquanto na Fronteira Etérea e vice-versa, sem afetar nem ser afetado pelo outro plano."
        },
        {
          "name": "Semblante Horrendo",
          "save": "SAB CD 13",
          "dmg": "2d6+3",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 13, cone de 18 m (criaturas não Mortas-Vivas que possam ver o fantasma). Falha: 10 (2d6 + 3) Psíquico e Amedrontado até o início do próximo turno do fantasma. Sucesso: imune por 24 horas."
        },
        {
          "name": "Possessão (Recarga 6)",
          "save": "CAR CD 13",
          "desc": "TR CAR CD 13, um Humanoide visível a até 1,5 m. Falha: possuído (fantasma desaparece; alvo fica Incapacitado e perde controle do corpo mantendo consciência; fantasma usa deslocamento e mods FOR/DES/CON do hospedeiro e só pode ser alvo de efeitos específicos contra Mortos-Vivos). Termina a 0 PV ou com Ação Bônus do fantasma; alvo fica imune por 24 horas."
        }
      ],
      "lore": "Almas perdidas e espíritos inquietos que assombram locais marcantes até concluírem pendências ou encontrarem descanso."
    },
    {
      "id": "mm24_helmed_horror",
      "source": "MM 2024",
      "priority": 1,
      "name": "Horror de Elmo",
      "en": "Helmed Horror",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 20,
      "acNote": "Armadura de Placas, Escudo",
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 16,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Percepção": 4
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Atordoado"
      ],
      "gear": [
        "Escudo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 14",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        },
        {
          "name": "Imunidade a Magias",
          "desc": "Imune a três magias escolhidas por seu criador (escolhas típicas: Esquentar Metal, Relâmpago e Mísseis Mágicos)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Espada Arcana."
        },
        {
          "name": "Espada Arcana",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Energia",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante mais 5 (1d10) Energia."
        }
      ],
      "lore": "Armaduras mágicas inteligentes e leais dotadas de astúcia tática e imunidade seletiva a magias."
    },
    {
      "id": "mm24_lamia",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lâmia",
      "en": "Lamia",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 97,
      "hpFormula": "13d10 + 26",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 15,
        "INT": 14,
        "SAB": 15,
        "CAR": 16
      },
      "skills": {
        "Enganação": 7,
        "Intuição": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Abissal, Comum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcana",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra. Pode substituir um deles por Toque Corruptor."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Cortante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Toque Corruptor",
          "save": "SAB CD 13",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 13, criatura visível a até 1,5 m. Falha: 13 (3d8) Psíquico e fica amaldiçoada por 1 hora (Enfeitiçada e Envenenada)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 13), sem componentes materiais. À vontade: Disfarçar-se (bípede Grande ou Médio), Ilusão Menor. 1/dia cada: Missão, Imagem Maior, Vidência."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Criaturas amaldiçoadas com corpo leonino nascidas de pactos com Graz'zt que saqueiam ruínas e corrompem viajantes."
    },
    {
      "id": "mm24_gnoll_fang_of_yeenoghu",
      "source": "MM 2024",
      "priority": 1,
      "name": "Presa de Yeenoghu Gnoll",
      "en": "Gnoll Fang of Yeenoghu",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 15,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "saves": {
        "CON": 4,
        "SAB": 2,
        "CAR": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Abissal, Gnoll",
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
          "desc": "Faz um ataque de Mordida e dois ataques de Mangual de Osso."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 7 (2d6) Veneno, e o alvo fica Envenenado até o início do próximo turno do gnoll."
        },
        {
          "name": "Mangual de Osso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 7 (1d8 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi (2/Dia)",
          "desc": "Imediatamente após causar dano a uma criatura já Sangrando, move-se até metade de seu deslocamento e faz um ataque de Mordida."
        }
      ],
      "lore": "Gnolls possuídos por fragmentos demoníacos de Yeenoghu que guiam matilhas em rituais de caos."
    },
    {
      "id": "mm24_lizardfolk_sovereign",
      "source": "MM 2024",
      "priority": 1,
      "name": "Soberano Povo-Lagarto",
      "en": "Lizardfolk Sovereign",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 15,
        "INT": 11,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "CON": 4,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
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
          "desc": "Faz um ataque de Mordida e um ataque de Malho Terreno."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (1d10 + 3) Perfurante; se não for Constructo ou Morto-Vivo, o soberano ganha PV temporários iguais ao dano causado."
        },
        {
          "name": "Malho Terreno",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Concussão; se Médio ou menor, fica Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Investida",
          "desc": "Move-se até seu deslocamento ou deslocamento de natação em linha reta em direção a um inimigo visível."
        }
      ],
      "lore": "Líderes do povo-lagarto fortalecidos por rituais do Plano Elemental da Terra."
    },
    {
      "id": "mm24_incubus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Íncubo",
      "en": "Incubus",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 13,
        "INT": 15,
        "SAB": 12,
        "CAR": 20
      },
      "skills": {
        "Enganação": 9,
        "Intuição": 5,
        "Percepção": 5,
        "Persuasão": 9,
        "Furtividade": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Veneno",
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal; telepatia 18 m",
      "habitats": [
        "Planos (Planos Inferiores)",
        "Urbano"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Forma de Súcubo",
          "desc": "Ao terminar um Descanso Longo, pode assumir a forma de uma Súcubo, usando o bloco de estatísticas dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Inquietante."
        },
        {
          "name": "Toque Inquietante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d6+5",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 15 (3d6 + 5) Psíquico e o alvo fica amaldiçoado por 24 horas (ou até o íncubo morrer), sem obter benefícios de Descansos Curtos."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 15), sem componentes materiais. À vontade: Disfarçar-se, Forma Etérea. 1/dia cada: Sonho, Padrão Hipnótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Pesadelo (Recarga 6)",
          "save": "SAB CD 15",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "TR SAB CD 15, criatura visível a até 18 m. Falha: se tiver 20 PV ou menos, fica Inconsciente por 1 hora (acorda com dano ou ação adjacente); caso contrário, sofre 18 (4d8) Psíquico."
        }
      ],
      "lore": "Predadores de sonhos dos Planos Inferiores que drenam a vitalidade de dormentes por meio de pesadelos."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_tough_boss",
      "source": "MM 2024",
      "priority": 1,
      "name": "Chefe Valentão",
      "en": "Tough Boss",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 16,
      "acNote": "Cota de Malha",
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 11,
        "SAB": 10,
        "CAR": 11
      },
      "saves": {
        "FOR": 5,
        "CON": 5,
        "CAR": 2
      },
      "gear": [
        "Cota de Malha",
        "Besta Pesada",
        "Martelo de Guerra"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum mais um outro idioma",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Martelo de Guerra ou Besta Pesada em qualquer combinação."
        },
        {
          "name": "Martelo de Guerra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Concussão; se Grande ou menor, empurrado até 3 m em linha reta para longe."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "30/120 m",
          "dmg": "2d10+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 30/120 m. Acerto: 13 (2d10 + 2) Perfurante."
        }
      ],
      "lore": "Chefes de gangue e executores temidos que lideram bandos urbanos com malícia e força."
    },
    {
      "id": "mm24_shadow_demon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Demônio das Sombras",
      "en": "Shadow Demon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9,
        "hover": true
      },
      "attrs": {
        "FOR": 1,
        "DES": 17,
        "CON": 12,
        "INT": 14,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 7
      },
      "vulnerabilities": [
        "Radiante"
      ],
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
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal; telepatia 36 m",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Restauração Demoníaca",
          "desc": "Se morrer fora do Abismo, dissolve-se em icor e ganha novo corpo instantaneamente no Abismo com todos os PV."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Pode atravessar criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Sensibilidade à Luz",
          "desc": "Sob luz plena, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Garra Umbral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d8+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 16 (3d8 + 3) Psíquico."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Vestígios incorpóreos de demônios destruídos que conspiram nas sombras para recuperar sua antiga forma física."
    },
    {
      "id": "mm24_juvenile_shadow_dragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Dragão das Sombras Juvenil",
      "en": "Juvenile Shadow Dragon",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "climb": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 17,
        "INT": 12,
        "SAB": 11,
        "CAR": 15
      },
      "saves": {
        "DES": 4,
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
      },
      "resistances": [
        "Em meia-luz ou escuridão: todo dano exceto Energia, Psíquico e Radiante"
      ],
      "immunities": [
        "Necrótico"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Sombra Viva",
          "desc": "Em meia-luz ou escuridão, tem Resistência a qualquer dano que não seja Energia, Psíquico ou Radiante."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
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
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 7 (1d8 + 3) Cortante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Sopro das Sombras (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "5d6",
          "dmgType": "Necrótico",
          "desc": "TR DES CD 13, cone de 9 m. Falha: 17 (5d6) Necrótico (metade em sucesso). Humanoide reduzido a 0 PV morre e ergue-se como Sombra sob controle do dragão, agindo logo após ele."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Em meia-luz ou escuridão, realiza a ação Esconder-se."
        }
      ],
      "lore": "Dragões jovens corrompidos pela energia negativa do Pendor das Sombras cujo sopro ergue sombras servis."
    },
    {
      "id": "mm24_wereboar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Homem-Javali",
      "en": "Wereboar",
      "size": "Médio ou Pequeno",
      "type": "Monstruosidade",
      "tag": "Licantropo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 97,
      "hpFormula": "15d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "walkAlt": "12 m (forma de javali)"
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 10,
        "SAB": 11,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2
      },
      "gear": [
        "Azagaias (6)"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum (não fala em forma de javali)",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Azagaia ou Presa em qualquer combinação. Pode substituir um deles por Chifrada."
        },
        {
          "name": "Chifrada (Apenas Forma de Javali ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante. Se Humanoide, TR CON CD 12 ou é amaldiçoado (a 0 PV, vira Homem-Javali sob controle do Mestre com 10 PV; sucesso garante imunidade por 24h)."
        },
        {
          "name": "Azagaia (Apenas Forma Humanoide ou Híbrida)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 9/36 m. Acerto: 13 (3d6 + 3) Perfurante."
        },
        {
          "name": "Presa (Apenas Forma de Javali ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante; se Médio ou menor e o homem-javali se moveu 6 m+ em linha reta antes, causa 7 (2d6) Perfurante extra e fica Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em híbrido javali-humanoide Médio, javali Pequeno (12 m) ou volta à forma humanoide verdadeira."
        }
      ],
      "lore": "Licantropos impetuosos e vorazes cuja maldição se manifesta em atos de ganância e fúria."
    },
    {
      "id": "mm24_weretiger",
      "source": "MM 2024",
      "priority": 1,
      "name": "Homem-Tigre",
      "en": "Weretiger",
      "size": "Médio ou Pequeno",
      "type": "Monstruosidade",
      "tag": "Licantropo",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 12,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "walkAlt": "12 m (forma de tigre)"
      },
      "attrs": {
        "FOR": 17,
        "DES": 15,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "gear": [
        "Arco Longo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum (não fala em forma de tigre)",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Arranhão ou Arco Longo em qualquer combinação. Pode substituir um deles por Mordida."
        },
        {
          "name": "Mordida (Apenas Forma de Tigre ou Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante. Se Humanoide, TR CON CD 13 ou é amaldiçoado (a 0 PV, vira Homem-Tigre sob controle do Mestre com 10 PV; sucesso garante imunidade por 24h)."
        },
        {
          "name": "Arranhão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Arco Longo (Apenas Forma Humanoide ou Híbrida)",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 45/180 m. Acerto: 11 (2d8 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Espreita (Apenas Forma de Tigre ou Híbrida)",
          "desc": "Move-se até seu deslocamento sem provocar ataques de oportunidade e pode realizar a ação Esconder-se ao final."
        },
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em híbrido tigre-humanoide Grande, tigre Grande (12 m) ou volta à forma humanoide verdadeira."
        }
      ],
      "lore": "Caçadores noturnos orgulhosos que encaram sua licantropia como bênção para proteger relíquias e locais sagrados."
    },
    {
      "id": "mm24_succubus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Súcubo",
      "en": "Succubus",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 13,
        "INT": 15,
        "SAB": 12,
        "CAR": 20
      },
      "skills": {
        "Enganação": 9,
        "Intuição": 5,
        "Percepção": 5,
        "Persuasão": 9,
        "Furtividade": 7
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Veneno",
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal; telepatia 18 m",
      "habitats": [
        "Planos (Planos Inferiores)",
        "Urbano"
      ],
      "treasure": "Implementos",
      "traits": [
        {
          "name": "Forma de Íncubo",
          "desc": "Ao terminar um Descanso Longo, pode assumir a forma de um Íncubo, usando o bloco de estatísticas dele."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Toque Profano e usa Encantar ou Beijo Drenante."
        },
        {
          "name": "Toque Profano",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Psíquico",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 16 (2d10 + 5) Psíquico."
        },
        {
          "name": "Encantar",
          "desc": "Lança Dominar Pessoa (8º círculo) sem componentes usando Carisma (CD 15)."
        },
        {
          "name": "Beijo Drenante",
          "save": "CON CD 15",
          "dmg": "3d8",
          "dmgType": "Psíquico",
          "desc": "TR CON CD 15, criatura Enfeitiçada pela súcubo a até 1,5 m. Falha: 13 (3d8) Psíquico (metade em sucesso). O PV máximo do alvo reduz no mesmo valor do dano sofrido."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar de Forma",
          "desc": "Transforma-se em Humanoide Pequeno ou Médio (sem deslocamento de voo) ou retorna à forma verdadeira."
        }
      ],
      "lore": "Sedutoras infernais que exploram desejos mortais para arruinar almas virtuosas e drenar sua essência vital."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_archelon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Arquelão",
      "en": "Archelon",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 17,
      "hp": 90,
      "hpFormula": "12d12 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "swim": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 13,
        "INT": 4,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "3d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 14 (3d6 + 4) Perfurante."
        }
      ],
      "lore": "Tartaruga marinha pré-histórica colossal protegida por um casco espesso."
    },
    {
      "id": "mm24_elephant",
      "source": "MM 2024",
      "priority": 1,
      "name": "Elefante",
      "en": "Elephant",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 12,
      "hp": 76,
      "hpFormula": "8d12 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 9,
        "CON": 17,
        "INT": 3,
        "SAB": 11,
        "CAR": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chifrada."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d8+6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +8, alcance 1,5 m. Acerto: 15 (2d8 + 6) Perfurante; se Enorme ou menor e o elefante se moveu 6 m+ em linha reta antes, fica Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Pisotear",
          "save": "DES CD 16",
          "dmg": "2d10+6",
          "dmgType": "Concussão",
          "desc": "TR DES CD 16, criatura Caída a até 1,5 m. Falha: 17 (2d10 + 6) Concussão (metade em sucesso)."
        }
      ],
      "lore": "Paquiderme imponente das savanas capaz de derrubar inimigos e pisoteá-los."
    },
    {
      "id": "mm24_hippopotamus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hipopótamo",
      "en": "Hippopotamus",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d10 + 22",
      "initBonus": -2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 21,
        "DES": 7,
        "CON": 15,
        "INT": 2,
        "SAB": 12,
        "CAR": 4
      },
      "saves": {
        "FOR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 10 minutos."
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
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 16 (2d10 + 5) Perfurante."
        }
      ],
      "lore": "Mamífero semiaquático extremamente territorial dotado de mandíbulas devastadoras."
    },
    /* === ENTREGA 05: Mordenkainen Presents: Monsters of the Multiverse (Parte 1) === */
    {
      "id": "mpmm_babau",
      "source": "MPMM",
      "priority": 2,
      "name": "Babau",
      "en": "Babau",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 16,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Abissal",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra; pode substituir um por Conjuração ou Olhar Enfraquecedor."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Ácido",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Cortante mais 2 (1d4) Ácido."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 11, sem componentes materiais. À vontade: Dissipar Magia, Escuridão, Esquentar Metal, Levitação, Medo."
        },
        {
          "name": "Olhar Enfraquecedor",
          "save": "CON CD 13",
          "desc": "Criatura visível a até 6 m: TR CON CD 13 ou causa metade do dano com ataques de arma baseados em Força por 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "Demônio esquelético e astuto nascido do sangue de Graz'zt, armado com garras ácidas e olhar debilitante."
    },
    {
      "id": "mpmm_barghest",
      "source": "MPMM",
      "priority": 2,
      "name": "Barghest",
      "en": "Barghest",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 17,
      "hp": 60,
      "hpFormula": "8d10 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 19,
        "DES": 15,
        "CON": 14,
        "INT": 13,
        "SAB": 12,
        "CAR": 14
      },
      "skills": {
        "Enganação": 4,
        "Furtividade": 4,
        "Intimidação": 4,
        "Percepção": 5
      },
      "resistances": [
        "Elétrico",
        "Frio",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Goblin, Infernal, Telepatia 18 m",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Banimento por Fogo",
          "desc": "Se iniciar o turno envolto em chamas de 3 m+ de altura/largura, faz TR CAR CD 15 ou é banido instantaneamente para Gehenna."
        },
        {
          "name": "Alimentar-se da Alma",
          "desc": "Consome cadáver de Feérico ou Humanoide morto há até 10 min (leva 1 min); aprisiona a alma por 24 h (50% de falha em reviver) até digeri-la permanentemente."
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
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem componentes materiais. À vontade: Ilusão Menor, Levitação, Passo sem Rastro. 1/dia cada: Enfeitiçar Pessoa, Porta Dimensional, Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em goblin Pequeno (deslocamento 9 m) ou volta à forma real."
        }
      ],
      "lore": "Devorador de almas lupino de Gehenna que se infiltra entre goblinoides na forma de goblin para consumir suas almas."
    },
    {
      "id": "mpmm_warlock_of_the_archfey",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo da Arquifada",
      "en": "Warlock of the Archfey",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 67,
      "hpFormula": "15d8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 11,
        "INT": 11,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "SAB": 3,
        "CAR": 6
      },
      "skills": {
        "Arcanismo": 2,
        "Enganação": 6,
        "Natureza": 2,
        "Persuasão": 6
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Quaisquer dois idiomas (normalmente Silvestre)",
      "habitats": [
        "Ártico",
        "Floresta",
        "Montanha",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rapieira ou usa Mundo Desconcertante duas vezes."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Energia",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 7 (2d6) Energia."
        },
        {
          "name": "Mundo Desconcertante",
          "save": "SAB CD 14",
          "dmg": "2d8",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 18 m: TR SAB CD 14 ou 9 (2d8) Psíquico e Desvantagem no próximo ataque até o fim do próximo turno do bruxo."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14. À vontade: Armadura Arcana (pessoal — CA 16), Disfarçar-se, Falar com Animais, Ilusão Menor, Luzes Dançantes, Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Enfeitiçar Pessoa, Imobilizar Monstro, Porta Dimensional."
        }
      ],
      "reactions": [
        {
          "name": "Fuga em Névoa (Recarga DC/DL)",
          "desc": "Ao sofrer dano, fica Invisível e teleporta-se até 18 m para espaço desocupado visível (até início do próximo turno ou atacar/conjurar)."
        }
      ],
      "lore": "Conjurador ligado por pacto aos senhores da Faéria, mestre de ilusões, encantamentos e fugas feéricas."
    },
    {
      "id": "mpmm_deathlock",
      "source": "MPMM",
      "priority": 2,
      "name": "Bruxo-Cadáver",
      "en": "Deathlock",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 36,
      "hpFormula": "8d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 15,
        "CON": 10,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "INT": 4,
        "CAR": 5
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Os idiomas que sabia em vida",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Resistência à Expulsão",
          "desc": "Vantagem em salvaguardas contra qualquer efeito que expulse mortos-vivos."
        },
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Mortífera ou Raio da Cova."
        },
        {
          "name": "Garra Mortífera",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Necrótico."
        },
        {
          "name": "Raio da Cova",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "2d10+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +5, alcance 36 m. Acerto: 14 (2d10 + 3) Necrótico."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 13. À vontade: Armadura Arcana (CA 15), Detectar Magia, Disfarçar-se, Mãos Mágicas. 1/dia cada: Escalada de Aranha, Dissipar Magia, Fome de Hadar, Invisibilidade."
        }
      ],
      "lore": "Bruxo que quebrou seu pacto com um patrono maligno e foi erguido como servo morto-vivo compulsivo."
    },
    {
      "id": "mpmm_yeth_hound",
      "source": "MPMM",
      "priority": 2,
      "name": "Cão Yeth",
      "en": "Yeth Hound",
      "size": "Grande",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 51,
      "hpFormula": "6d10 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "fly": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 17,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5
      },
      "immunities": [
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum, Élfico e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planar (Faéria)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Banimento Solar",
          "desc": "Se iniciar turno sob luz solar, é banido para o Etéreo Profundo até o pôr do sol (retorna ao Plano Material com 1 ação ao lado do mestre ou matilha)."
        },
        {
          "name": "Vínculo Telepático",
          "desc": "Comunica-se telepaticamente e transmite seus sentidos ao mestre no mesmo plano."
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
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Perfurante mais 14 (4d6) Psíquico se o alvo estiver Amedrontado."
        },
        {
          "name": "Uivo Pernicioso",
          "save": "SAB CD 13",
          "desc": "Inimigos a até 90 m fazem TR SAB CD 13 ou ficam Amedrontados até o fim do próximo turno do cão (quem inicia turno a até 9 m precisa fugir usando todo deslocamento; imune 24h após passar)."
        }
      ],
      "lore": "Cão de caça feérico de rosto sinistro presenteado por cortes sombrias, banido para o Etéreo pela luz do sol."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_dybbuk",
      "source": "MPMM",
      "priority": 2,
      "name": "Dybbuk",
      "en": "Dybbuk",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 37,
      "hpFormula": "5d8 + 15",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 19,
        "CON": 16,
        "INT": 16,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Enganação": 6,
        "Intimidação": 4,
        "Percepção": 4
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Abissal, Comum, Telepatia 36 m",
      "habitats": [
        "Deserto",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar o turno dentro de um objeto."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Necrótico e reduz PV máx. em 3 (1d6) até descanso curto/longo."
        },
        {
          "name": "Possuir Cadáver (Recarga 6)",
          "desc": "Entra em cadáver intacto Grande ou menor (Besta ou Humanoide) a 1,5 m, ganhando 20 PV temporários (adota tamanho, perde Movimento Incorpóreo; termina ao perder os PV temp. ou com Ação Bônus)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem componentes materiais. À vontade: Porta Dimensional. 3/dia: Força Espectral."
        }
      ],
      "bonusActions": [
        {
          "name": "Controlar Cadáver",
          "save": "SAB CD 12",
          "desc": "Enquanto possui cadáver, faz algo grotesco: Bestas e Humanoides que virem fazem TR SAB CD 12 ou ficam Amedrontados por 1 min (repete TR ao fim do turno; imune 24h após passar)."
        }
      ],
      "lore": "Demônio incorpóreo semelhante a uma água-viva que possui cadáveres e os contorce de modo grotesco para aterrorizar mortais."
    },
    {
      "id": "mpmm_stegosaurus",
      "source": "MPMM",
      "priority": 2,
      "name": "Estegossauro",
      "en": "Stegosaurus",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 76,
      "hpFormula": "8d12 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 9,
        "CON": 17,
        "INT": 2,
        "SAB": 11,
        "CAR": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "6d6+5",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 26 (6d6 + 5) Perfurante."
        }
      ],
      "lore": "Dinossauro herbívoro de placas dorsais que defende seu rebanho com uma cauda repleta de espinhos."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_girallon",
      "source": "MPMM",
      "priority": 2,
      "name": "Girallon",
      "en": "Girallon",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 59,
      "hpFormula": "7d10 + 21",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 16,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e quatro de Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move-se até seu deslocamento em direção a uma criatura hostil visível."
        }
      ],
      "lore": "Símio monstruoso de quatro braços e pelagem branca que habita ruínas tomadas pela selva em bandos."
    },
    {
      "id": "mpmm_hobgoblin_devastator",
      "source": "MPMM",
      "priority": 2,
      "name": "Hobgoblin Devastador",
      "en": "Hobgoblin Devastator",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Goblinoide",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 13,
      "hp": 45,
      "hpFormula": "7d8 + 14",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 14,
        "INT": 16,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Goblin",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Planar (Faéria)"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Arcanismo Militar",
          "desc": "Ao conjurar magia que cause dano ou force salvaguarda, protege a si e qualquer número de aliados (imunes ao dano e sucesso automático na salvaguarda)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Bastão ou Raio Devastador."
        },
        {
          "name": "Bastão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Energia",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Concussão mais 13 (3d8) Energia."
        },
        {
          "name": "Raio Devastador",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "18 m",
          "dmg": "4d8+3",
          "dmgType": "Energia",
          "desc": "Ataque Mágico à Distância: +5, alcance 18 m. Acerto: 21 (4d8 + 3) Energia e alvo fica Caído."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 13. À vontade: Mãos Mágicas, Prestidigitação Arcana. 2/dia cada: Bola de Fogo, Lufada de Vento, Névoa Obscurecente, Relâmpago, Voo."
        }
      ],
      "lore": "Mago de guerra hobgoblin feérico que lança explosões arcanas em meio à batalha sem ferir seus aliados."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_stone_defender",
      "source": "MPMM",
      "priority": 2,
      "name": "Mecanismo Defensor de Pedra",
      "en": "Stone Defender",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 16,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 10,
        "CON": 17,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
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
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão e alvo Grande ou menor fica Caído."
        }
      ],
      "reactions": [
        {
          "name": "Interceptar Ataque",
          "desc": "Quando outra criatura a até 1,5 m é atingida por ataque visível, concede +5 na CA dela contra esse ataque."
        }
      ],
      "lore": "Constructo gnômico revestido de grossas placas rochosas projetado para atuar como guarda-costas."
    },
    {
      "id": "mpmm_iron_cobra",
      "source": "MPMM",
      "priority": 2,
      "name": "Mecanismo Naja de Ferro",
      "en": "Iron Cobra",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 3,
        "SAB": 10,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 7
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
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
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante; TR CON CD 13 ou efeito aleatório (1d6): 1–2 Confusão (ataca alvo aleatório a 9 m no próx. turno); 3–4 Paralisado até fim do próx. turno; 5–6 +13 (3d8) Veneno."
        }
      ],
      "lore": "Serpente mecânica gnômica abastecida com misturas alquímicas de confusão, paralisia e veneno."
    },
    {
      "id": "mpmm_merregon",
      "source": "MPMM",
      "priority": 2,
      "name": "Merregon",
      "en": "Merregon",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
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
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Infernal (não fala), Telepatia 36 m",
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
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Alabarda."
        },
        {
          "name": "Alabarda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d10+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Besta Pesada",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "30/120 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 30/120 m. Acerto: 7 (1d10 + 2) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Guarda-Costas Leal",
          "desc": "Quando outro Corruptor a até 1,5 m é atingido por um ataque, o merregon recebe o ataque em seu lugar."
        }
      ],
      "lore": "Legionário infernal de máscara de metal aparafusada que protege diabos superiores sem jamais recuar."
    },
    {
      "id": "mpmm_neogi_master",
      "source": "MPMM",
      "priority": 2,
      "name": "Mestre Neogi",
      "en": "Neogi Master",
      "size": "Médio",
      "type": "Aberração",
      "tag": "Bruxo",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 14,
        "INT": 16,
        "SAB": 12,
        "CAR": 18
      },
      "saves": {
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 5,
        "Enganação": 6,
        "Intimidação": 6,
        "Percepção": 3,
        "Persuasão": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Dialeto Obscuro, Subcomum, Telepatia 9 m",
      "habitats": [
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Fortitude Mental",
          "desc": "Vantagem em salvaguardas contra ser Enfeitiçado ou Amedrontado e imune a sono mágico."
        },
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garra, ou dois de Tentáculo de Hadar."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 14 (4d6) Veneno; TR CON CD 12 ou Envenenado por 1 min."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 8 (2d4 + 3) Perfurante."
        },
        {
          "name": "Tentáculo de Hadar",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "36 m",
          "dmg": "3d6+4",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +6, alcance 36 m. Acerto: 14 (3d6 + 4) Necrótico e alvo não pode usar Reações até o fim do próximo turno."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14. À vontade: Ilusão Menor, Mãos Mágicas, Orientação, Prestidigitação Arcana. 1/dia cada: Fome de Hadar, Imobilizar Pessoa, Porta Dimensional."
        }
      ],
      "bonusActions": [
        {
          "name": "Escravizar (Recarga DC/DL)",
          "save": "SAB CD 14",
          "desc": "Criatura visível a até 9 m: TR SAB CD 14 ou Enfeitiçada por 1 dia (obedece comandos, sem Reações, telepatia 1,5 km; repete TR ao sofrer dano)."
        }
      ],
      "lore": "Líder bruxo neogi pactuado com estrelas aberrantes como Hadar e Acamar."
    },
    {
      "id": "mpmm_ogre_battering_ram",
      "source": "MPMM",
      "priority": 2,
      "name": "Ogro Aríete",
      "en": "Ogre Battering Ram",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 11,
      "hp": 76,
      "hpFormula": "9d10 + 27",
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
          "name": "Monstro de Cerco",
          "desc": "Causa o dobro de dano a objetos e estruturas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Encontrão."
        },
        {
          "name": "Encontrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 15 (2d10 + 4) Concussão e pode empurrar alvo Enorme ou menor até 1,5 m."
        }
      ],
      "reactions": [
        {
          "name": "Bloquear o Caminho",
          "desc": "Quando criatura entra a até 1,5 m, faz Encontrão (acertando, zera deslocamento do alvo até o início do próximo turno)."
        }
      ],
      "lore": "Ogro de cerco armado com enorme aríete para arrombar portões e deter avanços inimigos."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_yuan_ti_nightmare_speaker",
      "source": "MPMM",
      "priority": 2,
      "name": "Yuan-ti Orador de Pesadelos",
      "en": "Yuan-ti Nightmare Speaker",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 12,
        "CAR": 16
      },
      "saves": {
        "SAB": 3,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Visão Diabólica",
          "desc": "Escuridão mágica não impede sua visão no escuro."
        },
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Constrição e um de Cimitarra, ou dois de Presas Espectrais."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) Concussão; se Grande ou menor, Agarrado (CD 14) e Contido (máx. 1)."
        },
        {
          "name": "Cimitarra (Forma Yuan-ti)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Presas Espectrais",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "3d8+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Mágico à Distância: +5, alcance 36 m. Acerto: 16 (3d8 + 3) Necrótico."
        },
        {
          "name": "Invocar Pesadelo (Recarga DC/DL)",
          "save": "INT CD 13",
          "dmg": "4d10",
          "dmgType": "Psíquico",
          "desc": "Criatura visível a até 18 m (concentração 1 min): TR INT CD 13 ou 22 (4d10) Psíquico e Amedrontada por ilusão pessoal (repete TR ao fim do turno ou sofre +11 [2d10] Psíquico)."
        },
        {
          "name": "Conjuração (Forma Yuan-ti)",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Amizade Animal (serpentes), Mãos Mágicas, Mensagem, Prestidigitação Arcana. 3/dia: Sugestão. 2/dia cada: Escuridão, Medo."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em uma cobra Média ou volta à forma original (estatísticas iguais; equipamento não se transforma)."
        }
      ],
      "lore": "Sacerdote yuan-ti pactuado com Dendar, a Serpente Noturna, que manifesta os piores pesadelos de suas vítimas."
    },
    {
      "id": "mpmm_yuan_ti_mind_whisperer",
      "source": "MPMM",
      "priority": 2,
      "name": "Yuan-ti Sussurrador de Mentes",
      "en": "Yuan-ti Mind Whisperer",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "Bruxo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 71,
      "hpFormula": "13d8 + 13",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 14,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "SAB": 4,
        "CAR": 5
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 4
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 12",
      "languages": "Abissal, Comum, Dracônico",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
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
          "name": "Bênção de Sseth",
          "desc": "Ao reduzir um inimigo a 0 PV, ganha 9 PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e um de Cimitarra, ou dois de Presas Espectrais."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Cimitarra (Forma Yuan-ti)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Presas Espectrais",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "3d8+3",
          "dmgType": "Psíquico",
          "desc": "Ataque Mágico à Distância: +5, alcance 36 m. Acerto: 16 (3d8 + 3) Psíquico."
        },
        {
          "name": "Conjuração (Forma Yuan-ti)",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Amizade Animal (serpentes), Ilusão Menor, Mensagem, Prestidigitação Arcana. 3/dia: Sugestão. 2/dia cada: Detectar Pensamentos, Padrão Hipnótico."
        }
      ],
      "bonusActions": [
        {
          "name": "Alterar Forma",
          "desc": "Transforma-se em uma cobra Média ou volta à forma original (estatísticas iguais; equipamento não se transforma)."
        }
      ],
      "lore": "Manipulador traiçoeiro devotado a Sseth que joga facções umas contra as outras e confunde mentes inimigas."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_firebird",
      "source": "ToB",
      "priority": 4,
      "name": "Ave Ígnea",
      "en": "Firebird",
      "size": "Pequeno",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "4",
      "ac": 16,
      "hp": 99,
      "hpFormula": "18d6 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "fly": 30
      },
      "attrs": {
        "FOR": 12,
        "DES": 19,
        "CON": 14,
        "INT": 16,
        "SAB": 15,
        "CAR": 21
      },
      "saves": {
        "DES": 6,
        "CON": 4,
        "INT": 5,
        "SAB": 4,
        "CAR": 7
      },
      "skills": {
        "Acrobacia": 6,
        "Arcanismo": 5,
        "Intuição": 4,
        "Medicina": 4,
        "Natureza": 5,
        "Percepção": 7,
        "Religião": 5
      },
      "resistances": [
        "Elétrico",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Invisível"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 17",
      "languages": "Celestial, Comum, Élfico, Primordial, Silvestre",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Luz do Mundo",
          "desc": "Penas sempre brilham (de vela a lamparina; penas soltas iluminam como tochas)."
        },
        {
          "name": "Presença Aconchegante",
          "desc": "Ela e criaturas a até 1,5 m são imunes ao frio ambiental natural."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bicada e dois de Garras."
        },
        {
          "name": "Bicada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 13 (2d8 + 4) Cortante."
        },
        {
          "name": "Raio Cegante (Recarga 5–6)",
          "save": "DES CD 15",
          "dmg": "7d6",
          "dmgType": "Fogo",
          "desc": "Linha de 15 m × 1,5 m: TR DES CD 15 ou 24 (7d6) Fogo e Cego por 1d4 rodadas (metade sem cegueira em sucesso)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Falar com Animais, Orientação, Purificar Alimentos e Bebidas. 3/dia cada: Curar Ferimentos (2d8+5), Enfeitiçar Pessoa, Esquentar Metal, Fogo das Fadas, Línguas, Luz do Dia, Padrão Hipnótico. 1/dia cada: Cura Completa, Missão, Reencarnar."
        }
      ],
      "lore": "Pavão celestial de penas flamejantes multicolores que guia viajantes na escuridão e inspira redenção."
    },
    {
      "id": "tob_bereginya",
      "source": "ToB",
      "priority": 4,
      "name": "Beregínea",
      "en": "Bereginya",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 70,
      "hpFormula": "20d4 + 20",
      "initBonus": 5,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 20,
        "CON": 12,
        "INT": 13,
        "SAB": 12,
        "CAR": 11
      },
      "saves": {
        "DES": 7
      },
      "skills": {
        "Furtividade": 9,
        "Percepção": 5
      },
      "immunities": [
        "Concussão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras; se ambos acertarem o mesmo alvo, ele fica Agarrado (CD 12) e a beregínea usa Sufocar como Ação Bônus."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 9 (1d8 + 5) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Sufocar",
          "save": "FOR CD 14",
          "desc": "Em alvo agarrado, enfia gás pela garganta: TR FOR CD 14 ou perde o fôlego e começa a sufocar até soltar."
        }
      ],
      "lore": "Fada nebulosa das altas montanhas que se esconde na bruma e sufoca pastores e viajantes com tentáculos gasosos."
    },
    {
      "id": "tob_carrion_beetle",
      "source": "ToB",
      "priority": 4,
      "name": "Besouro da Carniça",
      "en": "Carrion Beetle",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 127,
      "hpFormula": "15d10 + 45",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 3,
        "burrow": 6
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 17,
        "INT": 1,
        "SAB": 13,
        "CAR": 10
      },
      "conditionImmunities": [
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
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
          "reach": "3 m",
          "dmg": "1d12+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 10 (1d12 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Jato Ácido (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "5d12",
          "dmgType": "Ácido",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 13 ou 32 (5d12) Ácido (metade em sucesso)."
        }
      ],
      "lore": "Besouro gigante escavador cuspidor de ácido domesticado por darakhuls como animal de carga e plataforma de cerco."
    },
    {
      "id": "tob_swarm_of_wharflings",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Bestas do Cais",
      "en": "Swarm of Wharflings",
      "size": "Grande",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 63,
      "hpFormula": "14d10 - 14",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 8,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Prestidigitação": 5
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
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Ocupa o espaço de outras criaturas e passa por aberturas de tamanho Miúdo; não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "6d6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alvo no espaço da fúria. Acerto: 21 (6d6) Perfurante (ou 10 [3d6] com ≤50% PV)."
        },
        {
          "name": "Mordida Travada",
          "desc": "Quem sai do espaço da fúria leva 1d3 bestas agarradas (CD 10; 5 [1d4 + 3] Perfurante cada no início do turno)."
        },
        {
          "name": "Larápio",
          "desc": "Faz 1d6 testes de Prestidigitação/rodada (CD 10 + mod. DES) contra criaturas no espaço para roubar objetos metálicos."
        }
      ],
      "lore": "Turba ondulante de bestas do cais que varre praias e docas em noites de luar saqueando e devorando pescadores."
    },
    {
      "id": "tob_deep_one_hybrid_priest",
      "source": "ToB",
      "priority": 4,
      "name": "Sacerdote Abissal Híbrido",
      "en": "Deep One Hybrid Priest",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 12,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "CON": 5,
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Atletismo": 6,
        "Enganação": 4,
        "Percepção": 3
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Frio"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Comum, Dialeto do Vazio",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Fúria Frenética",
          "desc": "Após sofrer 10+ dano em um único ataque, ganha Vantagem em corpo a corpo e +4 de dano em magias e Garras no próximo turno."
        },
        {
          "name": "Profundezas Eufóticas",
          "desc": "Imune à pressão das profundezas oceânicas."
        },
        {
          "name": "Voz das Profundezas",
          "desc": "Fascina ouvintes por 5 min para apagar memórias (TR SAB CD 13 ao fim para lembrar)."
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
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Chama Sagrada, Toque Chocante. 3/dia cada: Infligir Ferimentos, Santuário, Sono. 1/dia cada: Despedaçar, Tempestade Glacial."
        }
      ],
      "lore": "Sacerdote híbrido de linhagem abissal cuja fala murmurante apaga memórias de audiências costeiras."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_imperial_ghoul",
      "source": "ToB",
      "priority": 4,
      "name": "Carniçal Imperial",
      "en": "Imperial Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 93,
      "hpFormula": "17d8 + 17",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 12,
        "INT": 13,
        "SAB": 14,
        "CAR": 14
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Darakhul, Subcomum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Proteção contra Expulsão",
          "desc": "Ele e qualquer outro carniçal a até 9 m têm Vantagem em TR contra expulsar mortos-vivos."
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
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante; Humanoide faz TR CON CD 11 ou Febre Darakhul."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 17 (4d6 + 3) Cortante; não-elfo/morto-vivo faz TR CON CD 11 ou Paralisado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 24/96 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Tropa de choque disciplinada e imune à luz solar das legiões do Império Carniçal."
    },
    {
      "id": "tob_lich_hound",
      "source": "ToB",
      "priority": 4,
      "name": "Cão-Lich",
      "en": "Lich Hound",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 119,
      "hpFormula": "14d8 + 56",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 16
      },
      "saves": {
        "DES": 4,
        "CON": 4,
        "CAR": 3
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 4
      },
      "resistances": [
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Percepção às Cegas 30 m; Percepção passiva 14",
      "languages": "Entende Darakhul, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Planar (Plano Etéreo)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em Percepção que dependa de audição ou olfato."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d12+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 14",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 10 (1d12 + 4) Perfurante; TR FOR CD 14 ou Caído."
        },
        {
          "name": "Uivo",
          "save": "SAB CD 14",
          "desc": "Criaturas vivas a até 30 m que ouçam: TR SAB CD 14 ou Amedrontadas por 5 rodadas (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto Etéreo",
          "desc": "Salta magicamente entre o Plano Material e o Plano Etéreo."
        },
        {
          "name": "Estripar",
          "save": "CON CD 14",
          "dmg": "3d12",
          "dmgType": "Cortante",
          "desc": "Contra criatura adjacente Caída: 19 (3d12) Cortante e TR CON CD 14 ou Incapacitada por 1d4 rodadas (repete TR ao fim do turno)."
        }
      ],
      "lore": "Sabujo esquelético envolto em chamas púrpuras criado pelo assassinato ritual de um canino celestial para servir a liches e darakhuls."
    },
    {
      "id": "tob_dau",
      "source": "ToB",
      "priority": 4,
      "name": "Dau",
      "en": "Dau",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 13,
      "hp": 49,
      "hpFormula": "9d6 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 7,
        "DES": 17,
        "CON": 14,
        "INT": 14,
        "SAB": 17,
        "CAR": 16
      },
      "skills": {
        "Enganação": 5,
        "Furtividade": 5,
        "Intuição": 5,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Subcomum, Primordial, Silvestre, Telepatia 18 m",
      "habitats": [
        "Deserto"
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
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Necrótico",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão mais 10 (3d6) Necrótico (dau cura igual ao necrótico; TR CON CD 13 ou reduz PV máx. igualmente até descanso longo)."
        },
        {
          "name": "Ilusão Tangível (1/Dia)",
          "desc": "Torna um objeto ilusório (até 1,5 m³) fisicamente real e não mágico por 10 minutos."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Detectar Pensamentos. 3/dia cada: Invisibilidade, Reflexos. 1/dia cada: Ilusão Programada, Miragem Arcana, Projetar Imagem."
        }
      ],
      "reactions": [
        {
          "name": "Esquiva Espelhada (1/Dia)",
          "desc": "Ao ser atingido por ataque ou magia, deixa duplicata ilusória no lugar e teleporta-se ileso até 9 m."
        }
      ],
      "lore": "Feérico alado das miragens do deserto, anfitrião hedonista que se torna cruel quando convidados violam sua etiqueta."
    },
    {
      "id": "tob_accursed_defiler",
      "source": "ToB",
      "priority": 4,
      "name": "Decrépito Maldito",
      "en": "Accursed Defiler",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 14,
        "CON": 17,
        "INT": 6,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Furtividade": 4,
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
      "languages": "Entende um idioma antigo, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Existência Amaldiçoada",
          "desc": "Se morto no deserto (exceto em solo consagrado, por dano Radiante ou criatura abençoada), reforma-se no próximo pôr do sol a 1d100 km."
        },
        {
          "name": "Mortalha de Areia",
          "desc": "Raio de 3 m parcialmente obscurecido; Desvantagem para rastreá-lo."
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
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Concussão; atingido 2x na mesma rodada faz TR CON CD 13 ou +1 nível de exaustão."
        },
        {
          "name": "Golpe de Areia (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "6d6",
          "dmgType": "Cortante",
          "desc": "Criaturas a até 3 m: TR DES CD 14 ou 21 (6d6) Cortante (metade em sucesso)."
        }
      ],
      "lore": "Sobrevivente amaldiçoado de uma tribo profanadora de oásis que carrega tempestades de areia nos pulmões."
    },
    {
      "id": "tob_sap_demon",
      "source": "ToB",
      "priority": 4,
      "name": "Demônio de Seiva",
      "en": "Sap Demon",
      "size": "Pequeno",
      "type": "Gosma",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 67,
      "hpFormula": "15d6 + 15",
      "initBonus": -2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 6,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "resistances": [
        "Cortante e Perfurante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Concussão",
        "Elétrico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 27 m (cego além disso); Percepção passiva 12",
      "languages": "Idiomas do hospedeiro dominado",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por espaços de até 2,5 cm sem se espremer."
        },
        {
          "name": "Mudança das Estações",
          "desc": "10+ Fogo concede Celeridade até fim do próx. turno; 10+ Frio impõe Lentidão até início do próx. turno."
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
          "dmg": "2d8+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 11 (2d8 + 2) Concussão; se ambos acertarem alvo Médio ou menor, Agarrado (CD 12) e usa Alma de Seiva como Ação Bônus."
        },
        {
          "name": "Alma de Seiva",
          "save": "SAB CD 12",
          "desc": "Entra pela garganta de criatura viva Média ou menor agarrada/incapacitada/adormecida: TR SAB CD 12 ou dominada (como Dominar Monstro, ganha Percepção às Cegas 27 m, sangra 1 PV/h; dano no hospedeiro não fere a gosma)."
        }
      ],
      "lore": "Gosma âmbar vingativa nascida da seiva de árvores encantadas golpeadas por machados que possui o agressor."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_domovoi",
      "source": "ToB",
      "priority": 4,
      "name": "Domovoi",
      "en": "Domovoi",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 93,
      "hpFormula": "11d8 + 44",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 16
      },
      "skills": {
        "Intimidação": 5,
        "Percepção": 2
      },
      "immunities": [
        "Ácido",
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Anão, Comum, Élfico",
      "habitats": [
        "Deserto",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, sem componentes materiais. À vontade: Alterar-se, Invisibilidade. 3/dia cada: Celeridade, Escuridão, Porta Dimensional."
        }
      ],
      "lore": "Brutamontes feérico de barba musgosa e braços longos que atua como guardião de ruínas e cobrador de dívidas."
    },
    {
      "id": "tob_dorreq",
      "source": "ToB",
      "priority": 4,
      "name": "Dorreque",
      "en": "Dorreq",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 93,
      "hpFormula": "17d8 + 17",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 19,
        "DES": 19,
        "CON": 13,
        "INT": 11,
        "SAB": 8,
        "CAR": 6
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Furtividade": 8,
        "Intimidação": 2,
        "Percepção": 3
      },
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Deserto",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Emaranhar",
          "desc": "Criatura que inicie turno a até 3 m faz TR DES CD 14 ou fica Contida até o início do próximo turno."
        },
        {
          "name": "Passo dos Ermos",
          "desc": "Como Passo Arbóreo (alcance 9 m) através de solo arenoso ou rochoso."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Tentáculo e um de Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 22 (4d8 + 4) Perfurante."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 8 (1d8 + 4) Concussão (2 acertos no mesmo alvo o agarram [CD 14] e puxam para 1,5 m; máx. 1 Grande ou 2 Médios/Pequenos)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Inteligência, CD 10, sem componentes materiais. 3/dia cada: Celeridade, Despedaçar, Piscar, Porta Dimensional."
        }
      ],
      "lore": "Massa esférica de tentáculos e bico de lula a serviço de horrores do Vazio que emerge do solo rochoso sobre presas."
    },
    {
      "id": "tob_ash_drake",
      "source": "ToB",
      "priority": 4,
      "name": "Draco das Cinzas",
      "en": "Ash Drake",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 117,
      "hpFormula": "18d6 + 54",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 16,
        "INT": 9,
        "SAB": 15,
        "CAR": 10
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Fogo"
      ],
      "conditionImmunities": [
        "Inconsciente",
        "Paralisado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Individual",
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
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Fogo",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Perfurante mais 3 (1d6) Fogo."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Cortante."
        },
        {
          "name": "Nuvem de Cinzas",
          "save": "CON CD 14",
          "desc": "Raio de 3 m por 1 min (meia cobertura): entrar ou iniciar turno exige TR CON CD 14 ou Cego por 1d6 rodadas."
        },
        {
          "name": "Sopro de Cinzas (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Cone de 6 m: TR DES CD 13 ou 14 (4d6) Fogo e Envenenado 1 min (metade sem envenenar em sucesso; repete TR ao fim do turno)."
        }
      ],
      "lore": "Draco travesso e maldoso que faz ninhos em chaminés de fundições e sufoca vítimas com nuvens de fuligem escaldante."
    },
    {
      "id": "tob_edimmu",
      "source": "ToB",
      "priority": 4,
      "name": "Edimú",
      "en": "Edimmu",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 1,
        "DES": 19,
        "CON": 16,
        "INT": 12,
        "SAB": 13,
        "CAR": 13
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
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Rejuvenescimento",
          "desc": "Se destruído, reergue-se em 2d4 dias a menos que seus restos sejam sepultados em solo consagrado."
        },
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        }
      ],
      "actions": [
        {
          "name": "Sifão de Água",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "save": "CON CD 14",
          "desc": "Ataque Mágico Corpo a Corpo: +7, alcance 1,5 m. Acerto: 21 (6d6) Necrótico; TR CON CD 14 ou reduz PV máx. igualmente (até descanso longo com água/Restauração Maior), +1 exaustão e Atordoado 1 min (repete TR ao fim do turno)."
        }
      ],
      "lore": "Vento morto-vivo vingativo de párias exilados mortos de sede que suga toda a água dos vivos e ressurge até ser sepultado em solo consagrado."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_derro_fetal_savant",
      "source": "ToB",
      "priority": 4,
      "name": "Feto de Derro Sábio",
      "en": "Derro Fetal Savant",
      "size": "Miúdo",
      "type": "Humanoide",
      "tag": "Derro",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 2,
      "hpFormula": "4d4 - 8",
      "initBonus": -5,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 1,
        "DES": 1,
        "CON": 6,
        "INT": 6,
        "SAB": 12,
        "CAR": 20
      },
      "saves": {
        "SAB": 3,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Gaiola Encantada",
          "desc": "CA 19, 10 PV; bloqueia até 20 níveis cumulativos de magias ≤4º círculo (destruída por 1 h de sol direto)."
        },
        {
          "name": "Vulnerabilidade à Luz do Sol",
          "desc": "Perde 1 ponto de CON por hora sob luz solar (morre em 0)."
        }
      ],
      "actions": [
        {
          "name": "Balbucio",
          "save": "CAR CD 13",
          "desc": "Criaturas sãs que iniciem turno a até 18 m fazem TR CAR CD 13 ou Confusão por 1d4 rodadas (imune 24h após passar; não funciona durante Troca de Almas)."
        },
        {
          "name": "Troca de Almas",
          "save": "CAR CD 13",
          "desc": "Alvo visível a até 27 m faz TR CAR CD 13 ou troca de corpo (como Recipiente Mágico; vítima fica Paralisada no corpo do feto; se um morrer a >27 m do outro, ambos morrem; sucesso dá imunidade 24 h)."
        }
      ],
      "lore": "Bebê derro prematuro carregado em gaiola encantada capaz de semear loucura e trocar de corpo com inimigos."
    },
    {
      "id": "tob_shadow_fey_guardian",
      "source": "ToB",
      "priority": 4,
      "name": "Feérico das Sombras Guardião",
      "en": "Shadow Fey Guardian",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 16,
        "INT": 6,
        "SAB": 14,
        "CAR": 8
      },
      "saves": {
        "FOR": 6,
        "CON": 5
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 4
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m (enxerga em escuridão mágica); Percepção passiva 14",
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
          "desc": "Carisma, sem componentes materiais. 1/dia: Passo Nebuloso (apenas em sombras, meia-luz ou escuridão)."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Viajando na Escuridão",
          "desc": "Vantagem em Arcanismo para identificar estradas de sombras, magias ou itens de sombra."
        },
        {
          "name": "Vigília das Sombras",
          "desc": "Vantagem em Percepção e enxerga normalmente em escuridão mágica."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Lança Longa."
        },
        {
          "name": "Lança Longa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d10+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 15 (2d10 + 4) Perfurante."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +6, alcance 1,5 m ou 9/36 m. Acerto: 11 (2d6 + 4) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Proteger",
          "desc": "Impõe Desvantagem a um ataque contra aliado a até 1,5 m."
        }
      ],
      "lore": "Feérico das sombras de 3 metros expandido por matéria sombria que serve fanaticamente como guarda-costas implacável."
    },
    {
      "id": "tob_giant_ant_queen",
      "source": "ToB",
      "priority": 4,
      "name": "Formiga Gigante Rainha",
      "en": "Giant Ant Queen",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 13,
        "CON": 16,
        "INT": 2,
        "SAB": 11,
        "CAR": 4
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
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
        },
        {
          "name": "Perfume da Rainha",
          "desc": "Formigas gigantes defendendo a rainha têm Vantagem em todas as jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e um de Ferroada."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão, Agarrado (CD 13) e Contido."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "4d10 Veneno",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Perfurante mais 22 (4d10) Veneno (TR CON CD 14 metade do veneno)."
        }
      ],
      "lore": "Matriarca de uma colônia de formigas gigantes cujos feromônios enfurecem suas defensoras."
    },
    {
      "id": "tob_ocular_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria Ocular",
      "en": "Ocular Swarm",
      "size": "Grande",
      "type": "Aberração",
      "tag": "Enxame de Miúdos",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": 5,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 16,
        "INT": 8,
        "SAB": 15,
        "CAR": 17
      },
      "skills": {
        "Furtividade": 7,
        "Intuição": 6,
        "Percepção": 6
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
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Extração de Olho",
          "save": "CON CD 13",
          "desc": "Criaturas no espaço da fúria (se fúria tem >50 PV): TR CON CD 13 ou Cegas enquanto estiverem ali; falhar novamente já cego arranca os olhos permanentemente (1d8 Perfurante; sucesso dá imunidade 24 h)."
        },
        {
          "name": "Olhar (Recarga 5–6)",
          "save": "CAR CD 14",
          "desc": "Criaturas no espaço da fúria (mesmo cegas ou desviando o olhar): TR CAR CD 14 ou Confusão ou Imobilizar Pessoa (à escolha) por 1d4 rodadas."
        }
      ],
      "lore": "Nuvem flutuante de centenas de globos oculares com gânglios nascida de um sensor de vidência fracassado que rouba olhos frescos."
    },
    {
      "id": "tob_death_butterfly_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Borboletas da Morte",
      "en": "Death Butterfly Swarm",
      "size": "Grande",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 60,
      "hpFormula": "11d10",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 13,
        "CON": 10,
        "INT": 1,
        "SAB": 12,
        "CAR": 15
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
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
          "desc": "No espaço da fúria, deslocamento reduzido à metade e TR DES CD 13 ou Cego até sair."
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
          "atkBonus": 3,
          "reach": "0 m",
          "dmg": "6d6+1",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 13",
          "desc": "Ataque Corpo a Corpo: +3, todos no espaço da fúria. Acerto: 22 (6d6 + 1) Perfurante (11 [3d6 + 1] com ≤50% PV) + 10 (3d6) Veneno e Envenenado 1d4 rodadas (TR CON CD 13 metade sem envenenar; afeta mortos-vivos corpóreos)."
        }
      ],
      "lore": "Nuvem fétida de borboletas necrófagas corrompidas por sangue ínfero cujo veneno corrói até mortos-vivos."
    },
    {
      "id": "tob_mana_draining_scarab_swarm",
      "source": "ToB",
      "priority": 4,
      "name": "Fúria de Escaravelhos Drenamana",
      "en": "Swarm of Mana-Draining Scarabs",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 16,
        "INT": 1,
        "SAB": 13,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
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
        "Contido",
        "Enfeitiçado",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Percepção às Cegas 3 m, Sentido Sísmico 9 m, Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Fúria",
          "desc": "Pode ocupar o mesmo espaço que outra criatura e passar por frestas minúsculas; não recupera PV nem ganha PV temporários."
        },
        {
          "name": "Imunes à Magia / Farejam a Magia",
          "desc": "Imune a todas as magias e efeitos mágicos; detecta magia a até 36 m."
        },
        {
          "name": "Corrosão de Mana",
          "desc": "Suprime itens mágicos soltos por 1 min, drena 1d6 cargas ou 1 uso/dia, destrói poções/pergaminhos e dissipa efeitos mágicos (+5)."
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
          "save": "DES CD 15",
          "desc": "Ataque Corpo a Corpo: +5, alvo no espaço da fúria. Acerto: 14 (4d6) Perfurante (7 [2d6] com ≤50% PV); TR DES CD 15 ou item mágico aleatório sofre Corrosão de Mana; conjurador faz TR CAR CD 15 ou gasta seu menor espaço de magia."
        }
      ],
      "lore": "Enxame de besouros turquesa marcados por glifos dourados, imunes a magia e famintos por itens mágicos e espaços de magia."
    },
    {
      "id": "tob_frost_veil",
      "source": "ToB",
      "priority": 4,
      "name": "Geada-em-Véu",
      "en": "Frost Veil",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 16,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 20,
        "CON": 16,
        "INT": 1,
        "SAB": 11,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 7
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Concussão e Perfurante não mágicos"
      ],
      "immunities": [
        "Frio"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 30 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Ácido Arrepiante",
          "desc": "Acertá-la corpo a corpo a até 1,5 m causa 4 (1d8) Ácido."
        },
        {
          "name": "Aparência Falsa / Ao Sabor do Vento",
          "desc": "Imóvel parece gelo comum; voa 9 m ao vento (18 m em vento forte)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques de Tentáculo."
        },
        {
          "name": "Tentáculo",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 14 (2d8 + 5) Concussão (2 acertos no mesmo turno ativam Engolfar)."
        },
        {
          "name": "Engolfar",
          "desc": "Enrola-se em alvo Médio ou menor: 14 (2d8 + 5) Concussão + 13 (3d8) Ácido, Agarrado (CD 15; sofre 9 [2d8] Concussão + 13 [3d8] Ácido ao fim de cada turno; dano sofrido pela planta divide-se com a vítima exceto Cortante/Psíquico)."
        },
        {
          "name": "Esporo Espiritual (Recarga 6)",
          "save": "CON CD 13",
          "desc": "Nuvem de 3 m: TR CON CD 13 ou Confusão por 1d3 rodadas."
        }
      ],
      "lore": "Planta carnívora ártica em forma de véu de flocos de neve que plana no vento buscando o calor de criaturas vivas."
    },
    {
      "id": "tob_flab_giant",
      "source": "ToB",
      "priority": 4,
      "name": "Gigante da Pelanca",
      "en": "Flab Giant",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 110,
      "hpFormula": "13d10 + 39",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 6,
        "CON": 16,
        "INT": 9,
        "SAB": 13,
        "CAR": 8
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Anão, Gigante",
      "habitats": [
        "Colina",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Imenso",
          "desc": "Não pode Correr; ataques de empurrar, puxar ou agarrar contra ele têm Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada; acertando ambos, agarra (CD 15) e aplica Esmagada Imobilizadora como ação extra."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +7, alcance 1,5 m. Acerto: 12 (2d6 + 5) Concussão."
        },
        {
          "name": "Esmagada Imobilizadora",
          "desc": "Senta-se sobre até 2 alvos Médios ou menores: Agarrados e Contidos (CD 17), sofrendo 9 (1d8 + 5) Concussão no início de cada turno enquanto o gigante não sair do espaço."
        }
      ],
      "lore": "Gigante incrivelmente obeso de uma tonelada que esmaga inimigos sentando-se sobre eles."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_kobold_chieftain",
      "source": "ToB",
      "priority": 4,
      "name": "Kobold Chefe de Tribo",
      "en": "Kobold Chieftain",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Kobold",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 17,
      "hp": 82,
      "hpFormula": "15d6 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 14,
        "INT": 11,
        "SAB": 13,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 5,
        "Intimidação": 6
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Montanha",
        "Subterrâneo"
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
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques."
        },
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante mais 10 (3d6) Veneno; TR CON CD 12 ou Envenenado 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 12",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante mais 10 (3d6) Veneno; TR CON CD 12 ou Envenenado 1 min."
        },
        {
          "name": "Presença Inspiradora (Recarga Descanso Curto)",
          "desc": "Até 6 kobolds aliados a 9 m ganham imunidade a Amedrontado/Enfeitiçado e +2 em jogadas de ataque por 1 minuto."
        }
      ],
      "reactions": [
        {
          "name": "Escudo com Pregos Disparáveis (5/Descanso)",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ao sofrer ataque corpo a corpo a 1,5 m, dispara prego causando 3 (1d6) Perfurante + 3 (1d6) Veneno no atacante."
        }
      ],
      "lore": "Líder kobold orgulhoso com elmo de crânio dracônico dourado e escudo disparador de pregos envenenados."
    },
    {
      "id": "tob_lemurfolk_greyfur",
      "source": "ToB",
      "priority": 4,
      "name": "Lemureano Grisalho",
      "en": "Lemurfolk Greyfur",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Lemureano",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 13,
      "hp": 67,
      "hpFormula": "15d6 + 15",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 9,
        "DES": 16,
        "CON": 12,
        "INT": 16,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Lemureano",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Planar Silencioso",
          "desc": "Plana 12 m por até 1 min (movendo ≥6 m/turno) com Vantagem em Furtividade."
        },
        {
          "name": "Ataque Furtivo (1/Turno)",
          "desc": "+7 (2d6) de dano com arma quando tem Vantagem ou aliado adjacente."
        }
      ],
      "actions": [
        {
          "name": "Adaga Kukri",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Zarabatana",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "7,5/30 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +5, alcance 7,5/30 m. Acerto: 5 (1d4 + 3) Perfurante; TR CON CD 13 ou Envenenado e Inconsciente por 1d4 h."
        },
        {
          "name": "Conjuração (Mago 5º nível)",
          "desc": "Inteligência, CD 13 (+5 ataque; CA 16 com Armadura Arcana). Truques: Ilusão Menor, Luz, Mãos Mágicas, Rajada de Veneno, Resistência. 1º (4): Armadura Arcana, Sono. 2º (3): Detectar Pensamentos, Passo Nebuloso. 3º (2): Relâmpago."
        }
      ],
      "lore": "Ancião conjurador venerado das tribos lemureanas que combina furtividade aérea com feitiçaria arcana."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_nkosi_pridelord",
      "source": "ToB",
      "priority": 4,
      "name": "Líder Felino Nkosi",
      "en": "Nkosi Pridelord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Metamorfo, Nkosi",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 93,
      "hpFormula": "17d8 + 17",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 18,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 14
      },
      "skills": {
        "Sobrevivência": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Mandíbula de Caçador",
          "desc": "Movendo 6 m+ em linha reta antes da Cimitarra, alvo faz TR FOR CD 15 ou Caído (permite Mordida como Ação Bônus)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cimitarra ou Faca Mambele."
        },
        {
          "name": "Cimitarra (Nkosi)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Faca de Arremesso Mambele (Nkosi)",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 6/18 m. Acerto: 7 (1d6 + 4) Perfurante."
        },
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
          "name": "Rugido do Líder Felino (Recarga Descanso Curto)",
          "desc": "Cada nkosi aliado a até 9 m faz uma Mordida como Reação e o líder faz Mordida como Ação Bônus."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em leão Médio (desl. 15 m, sem fala) ou volta à forma humanoide."
        }
      ],
      "lore": "Campeão musculoso de juba imponente que lidera bandos de nkosis e desperta o instinto felino de seus guerreiros com seu rugido."
    },
    {
      "id": "tob_tusked_skyfish",
      "source": "ToB",
      "priority": 4,
      "name": "Medusa Dentes-de-Sabre",
      "en": "Tusked Skyfish",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "4",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "fly": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 17,
        "INT": 3,
        "SAB": 14,
        "CAR": 10
      },
      "immunities": [
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Cortina de Tentáculos",
          "desc": "Voando, criaturas até 6 m abaixo sofrem 10 (3d6) Elétrico (TR DES CD 13 metade)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Estocada e um de Tentáculos."
        },
        {
          "name": "Estocada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Perfurante."
        },
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "3d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d6 Elétrico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 13 (3d6 + 3) Concussão mais 10 (3d6) Elétrico, Agarrado (CD 13) e Contido."
        },
        {
          "name": "Jato de Fedor (Recarga 5–6)",
          "save": "CON CD 13",
          "desc": "Linha de 6 m × 1,5 m: TR CON CD 13 ou Envenenado 1 min (falha por 5+ fica Inconsciente; repete TR ao fim do turno)."
        }
      ],
      "lore": "Água-viva voadora alquímica de presas curvas usada por jinnatos como montaria e animal de carga aéreo."
    },
    {
      "id": "tob_deathcap_myconid",
      "source": "ToB",
      "priority": 4,
      "name": "Miconídeo-Cicuta",
      "en": "Deathcap Myconid",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 10,
        "CON": 16,
        "INT": 10,
        "SAB": 11,
        "CAR": 9
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Esporos de Sofrimento / Doença do Sol",
          "desc": "Outros miconídeos a 72 m sentem sua dor; Desvantagem sob sol e morre após 1 h de exposição solar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Esporos de Cicuta ou Esporos de Sonolência e faz um ataque de Punho."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "4d4+1",
          "dmgType": "Concussão",
          "extraDmg": "4d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 11 (4d4 + 1) Concussão mais 10 (4d4) Veneno."
        },
        {
          "name": "Esporos de Cicuta (3/Dia)",
          "save": "CON CD 13",
          "dmg": "4d4",
          "dmgType": "Veneno",
          "desc": "Criatura a 1,5 m: TR CON CD 13 ou Envenenada 3 rodadas sofrendo 10 (4d4) Veneno no início do turno (repete TR ao fim do turno)."
        },
        {
          "name": "Esporos de Sonolência (3/Dia)",
          "save": "CON CD 13",
          "desc": "Criatura a 1,5 m: TR CON CD 13 ou Envenenada e Inconsciente 1 min (dano ou chacoalhão acorda)."
        }
      ],
      "lore": "Cultivador subterrâneo de fungos gigantes aliado aos darakhuls que libera esporos tóxicos e soníferos em defesa de suas colônias."
    },
    {
      "id": "tob_mngwa",
      "source": "ToB",
      "priority": 4,
      "name": "Mngwa",
      "en": "Mngwa",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 17,
        "CON": 15,
        "INT": 11,
        "SAB": 17,
        "CAR": 17
      },
      "skills": {
        "Furtividade": 7,
        "Percepção": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Silvestre, fala com felinos",
      "habitats": [
        "Colina",
        "Montanha",
        "Planície"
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
          "name": "Pelagem Etérea / Empatia Felina",
          "desc": "Soma CAR à CA; ataques contra ele têm Desvantagem; esconde-se mesmo observado junto a fumaça/névoa; salta 7,5 m com impulso."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "lore": "Leão etéreo cor de ardósia (nunda) envolto em fumaça que caça em terrenos rochosos ao lado de nkosis e grandes felinos."
    },
    {
      "id": "tob_cavern_luminous_moss",
      "source": "ToB",
      "priority": 4,
      "name": "Musgo Luzente da Caverna",
      "en": "Cavern Luminous Moss",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 0,
      "speed": {
        "walk": 1.5,
        "climb": 1.5
      },
      "attrs": {
        "FOR": 24,
        "DES": 10,
        "CON": 18,
        "INT": 1,
        "SAB": 13,
        "CAR": 5
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Cortante não mágico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Atordoado",
        "Caído",
        "Enfeitiçado",
        "Inconsciente",
        "Surdo",
        "Paralisado"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Luminescência",
          "desc": "Emana brilho de tocha (pode reduzir a brilho de vela)."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 9,
          "reach": "3 m",
          "dmg": "4d12+7",
          "dmgType": "Concussão",
          "save": "CON CD 14",
          "desc": "Ataque Corpo a Corpo: +9, alcance 3 m. Acerto: 33 (4d12 + 7) Concussão, Agarrado (CD 17), Contido e TR CON CD 14 ou +1 nível de exaustão (musgo ganha +5 PV temporários)."
        }
      ],
      "lore": "Colônia carnívora de musgo luminescente pendente no teto de cavernas que drena a vitalidade de exploradores."
    },
    {
      "id": "tob_ostinato",
      "source": "ToB",
      "priority": 4,
      "name": "Ostinato",
      "en": "Ostinato",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 39,
      "hpFormula": "6d8 + 12",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 1,
        "DES": 20,
        "CON": 15,
        "INT": 5,
        "SAB": 12,
        "CAR": 17
      },
      "skills": {
        "Percepção": 3
      },
      "vulnerabilities": [
        "Trovão"
      ],
      "resistances": [
        "Ácido",
        "Elétrico",
        "Frio",
        "Fogo",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Agarrado",
        "Caído",
        "Contido",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Inconsciente",
        "Paralisado",
        "Petrificado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Telepatia 60 m",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Invisibilidade",
          "desc": "Permanentemente invisível (como Invisibilidade Maior)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Raio de Cacofonia."
        },
        {
          "name": "Raio de Cacofonia",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Ataque Mágico à Distância: +7, alcance 18 m. Acerto: 10 (3d6) Trovão."
        },
        {
          "name": "Simbiose de Aura (1/Dia)",
          "save": "CAR CD 13",
          "desc": "Humanoide a 1,5 m: TR CAR CD 13 ou o ostinato instala-se como música repetitiva em sua mente (dá Resistência à Magia e Vant. em CAR, mas Desv. em TR SAB e sem concentração >1 turno; ao encerrar explode 6d6 Trovão em 18 m, TR CON CD 13 metade)."
        },
        {
          "name": "Aura Voraz (1/Dia, em Simbiose)",
          "save": "CAR CD 13",
          "dmg": "1d6",
          "dmgType": "Necrótico",
          "desc": "Até 9 alvos a 18 m: TR CAR CD 13 ou 3 (1d6) Necrótico reduzindo PV máx. até descanso longo."
        }
      ],
      "lore": "Aberração invisível feita de pura melodia obsessiva que parasita a mente de artistas e drena a vitalidade da plateia."
    },
    {
      "id": "tob_ratatosk",
      "source": "ToB",
      "priority": 4,
      "name": "Ratatosque",
      "en": "Ratatosk",
      "size": "Miúdo",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 42,
      "hpFormula": "12d4 + 12",
      "initBonus": 4,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 4,
        "DES": 18,
        "CON": 12,
        "INT": 17,
        "SAB": 10,
        "CAR": 18
      },
      "saves": {
        "SAB": 4,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "Furtividade": 6,
        "Persuasão": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Celestial, Comum, Telepatia 30 m",
      "habitats": [
        "Floresta",
        "Planar (Asgard / Planos Exteriores)"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Estocada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "4d6 Psíquico",
          "save": "SAB CD 14",
          "desc": "Acerto: 1 Perfurante mais 14 (4d6) Psíquico; TR SAB CD 14 ou Enfeitiçado por 1 rodada tratando aliado aleatório como inimigo."
        },
        {
          "name": "Papo Divisor (Recarga 5–6)",
          "save": "CAR CD 14",
          "desc": "Até 6 alvos a 9 m que o ouçam: TR CAR CD 14 ou sob Confusão por 1 min (repete TR ao fim do turno)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais ou somáticos. À vontade: Mensageiro Animal, Mensagem, Zombaria Perversa. 3/dia cada: Remeter, Sugestão. 1/dia cada: Comunhão, Reflexos."
        }
      ],
      "bonusActions": [
        {
          "name": "Deslizar",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Mentiras Desesperadas",
          "save": "SAB CD 14",
          "desc": "Atacante que o ouça faz TR SAB CD 14 ou é obrigado a redirecionar o ataque para outro alvo (ou erra automaticamente)."
        }
      ],
      "lore": "Esquilo celestial fofoqueiro e embusteiro que espalha discórdia entre deuses, heróis e mortais."
    },
    {
      "id": "tob_water_leaper",
      "source": "ToB",
      "priority": 4,
      "name": "Saltador d'Água",
      "en": "Water Leaper",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 97,
      "hpFormula": "13d10 + 26",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 12,
        "fly": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 15,
        "INT": 4,
        "SAB": 12,
        "CAR": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Camuflagem",
          "desc": "Vantagem em Furtividade debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Guincho e faz um ataque de Mordida e um de Ferrão."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 10 (2d6 + 3) Perfurante, Agarrado (CD 13) e Contido."
        },
        {
          "name": "Guincho",
          "save": "CON CD 12",
          "desc": "Criaturas a 12 m que ouçam: TR CON CD 12 ou Amedrontadas até o próximo turno (imune 24h após passar)."
        },
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante; TR CON CD 12 ou Envenenado 1 min sofrendo 7 (2d6) Veneno/turno (repete TR ao fim do turno)."
        },
        {
          "name": "Engolir",
          "desc": "Morde alvo Médio ou menor agarrado engolindo-o: Cego, Contido, Cobertura Total e 10 (3d6) Ácido/turno (máx. 1)."
        }
      ],
      "lore": "Fera anfíbia sem patas com cabeça de sapo, asas de morcego e cauda venenosa que aterroriza pescadores em rios e lagos."
    },
    {
      "id": "tob_forest_marauder",
      "source": "ToB",
      "priority": 4,
      "name": "Saqueador da Floresta",
      "en": "Forest Marauder",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 114,
      "hpFormula": "12d10 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "CON": 6
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Gigante, Orc, Silvestre",
      "habitats": [
        "Floresta",
        "Colina"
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
          "desc": "Faz dois ataques de Lança Javalizeira."
        },
        {
          "name": "Lança Javalizeira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "save": "FOR CD 16",
          "desc": "Ataque Corpo a Corpo: +7, alcance 3 m. Acerto: 16 (2d10 + 5) Perfurante; TR FOR CD 16 ou empurrado 3 m."
        },
        {
          "name": "Pedregulho",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "3d8+5",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +5, alcance 9/36 m. Acerto: 19 (3d8 + 5) Concussão."
        }
      ],
      "lore": "Gigante primitivo pintado de lama e tinta que caça à noite em aliança com orcs e goblins."
    },
    {
      "id": "tob_selang",
      "source": "ToB",
      "priority": 4,
      "name": "Selangue",
      "en": "Selang",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 18,
        "INT": 12,
        "SAB": 14,
        "CAR": 19
      },
      "saves": {
        "DES": 4,
        "CON": 6,
        "CAR": 6
      },
      "skills": {
        "Atuação": 8,
        "Percepção": 6
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Ácido",
        "Elétrico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 16",
      "languages": "Comum, Dialeto do Vazio, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Pântano",
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Adaga ou dois de Arco Curto."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante; TR CON CD 14 ou Envenenado e Inconsciente por 2d6 rodadas (dano ou chacoalhão acorda)."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "24/96 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante; TR CON CD 14 ou Envenenado e Inconsciente por 2d6 rodadas."
        },
        {
          "name": "Flauta Alienígena (1/Dia cada efeito)",
          "save": "SAB CD 14",
          "desc": "Criaturas a até 18 m: TR SAB CD 14 ou sofrem Contágio, Confusão, Dança Irresistível ou Gargalhada Nefasta (imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Ilusão Menor, Luzes Dançantes. 3/dia cada: Alterar-se, Medo, Sono, Sugestão."
        }
      ],
      "lore": "Sátiro obscuro de pele de obsidiana e antenas insetoides devoto de deuses antigos que toca flautas alienígenas feitas de dorreques."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_city_watch_captain",
      "source": "ToB",
      "priority": 4,
      "name": "Capitão da Guarda da Cidade",
      "en": "City Watch Captain",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 17,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Inspiração Tática",
          "desc": "Vantagem em iniciativa; guardas sob seu comando agem na mesma iniciativa dele."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rapieira (pode substituir um por Ataque de Desarme) e um de Adaga."
        },
        {
          "name": "Rapieira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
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
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
        },
        {
          "name": "Ataque de Desarme",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "save": "FOR CD 13",
          "desc": "TR FOR CD 13 ou derruba um item segurado a até 3 m."
        },
        {
          "name": "Ordens para Atacar (1/Dia)",
          "desc": "Aliados escolhidos a 9 m que o ouçam fazem um ataque como Reação."
        }
      ],
      "lore": "Investigador urbano experiente e líder tático de patrulhas especialista em desarme e coordenação de guardas."
    },
    {
      "id": "tob_bandit_lord",
      "source": "ToB",
      "priority": 4,
      "name": "Lorde dos Bandidos",
      "en": "Bandit Lord",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Qualquer Não Leal",
      "cr": "4",
      "ac": 16,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 14,
        "INT": 14,
        "SAB": 11,
        "CAR": 14
      },
      "saves": {
        "FOR": 5,
        "DES": 4,
        "SAB": 2
      },
      "skills": {
        "Atletismo": 5,
        "Enganação": 4,
        "Intimidação": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano",
        "Floresta",
        "Colina",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três ataques corpo a corpo ou à distância."
        },
        {
          "name": "Espada Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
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
          "name": "Liderança (Recarga Descanso Curto)",
          "desc": "Por 1 min, concede +1d4 a ataques e salvaguardas de aliados não hostis a até 9 m."
        }
      ],
      "reactions": [
        {
          "name": "Aparar",
          "desc": "+2 na CA contra ataque corpo a corpo visível."
        },
        {
          "name": "Redirecionar Ataque",
          "desc": "Troca de lugar com aliado a 1,5 m tornando-o o alvo do ataque."
        }
      ],
      "lore": "Comandante astuto e implacável de um pequeno exército de foras-da-lei que troca de lugar com subalternos para escapar de golpes."
    },
    {
      "id": "tob_serpopard",
      "source": "ToB",
      "priority": 4,
      "name": "Serpopardo",
      "en": "Serpopard",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 16,
        "CON": 16,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Pântano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Rebote Sinuoso",
          "desc": "Pode usar qualquer quantidade de reações por rodada (máx. 1 por gatilho)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida e dois de Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 3 m. Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Almíscar (Recarga Descanso Curto)",
          "save": "DES CD 13",
          "desc": "Cone de 4,5 m por 2d4 rodadas: TR DES CD 13 ou encharcado e Envenenado por 1d4 h (criaturas a 1,5 m fazem TR CON CD 15 ou Envenenadas até próx. turno)."
        }
      ],
      "lore": "Quadrúpede escamoso de corpo leonino e longo pescoço ofídico capaz de realizar múltiplas reações na mesma rodada."
    },
    {
      "id": "tob_chitinous_ooze",
      "source": "ToB",
      "priority": 4,
      "name": "Tormento Parasita",
      "en": "Chitinous Ooze (Parasitic Torment)",
      "size": "Grande",
      "type": "Gosma",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 11,
        "CON": 19,
        "INT": 1,
        "SAB": 7,
        "CAR": 1
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cega além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Carapaça Quebrada",
          "desc": "Acertá-la corpo a corpo a 1,5 m causa 5 (1d10) Ácido ao atacante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garras e um de Ferroada."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "extraDmg": "1d10 Ácido",
          "desc": "Acerto: 6 (1d8 + 2) Cortante + 5 (1d10) Ácido e Agarrado (CD 12; 2 garras)."
        },
        {
          "name": "Ferroada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d10 Ácido",
          "desc": "Acerto: 7 (1d10 + 2) Perfurante + 5 (1d10) Ácido."
        },
        {
          "name": "Jato Ácido (Recarga 6)",
          "save": "DES CD 14",
          "dmg": "4d8",
          "dmgType": "Ácido",
          "desc": "Linha de 9 m × 1,5 m: TR DES CD 14 ou 18 (4d8) Ácido (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Infestação de Insetos",
          "save": "CON CD 14",
          "desc": "Ao ferir fera Média ou menor, TR CON CD 14 ou doença (-5 [1d10] PV máx./dia; 0 PV transforma em novo Tormento Parasita)."
        }
      ],
      "lore": "Gosma ácida parasita que devora grandes insetos por dentro e controla suas carapaças vazias."
    },
    {
      "id": "tob_trollkin_reaver",
      "source": "ToB",
      "priority": 4,
      "name": "Trolleano Ceifador",
      "en": "Trollkin Reaver",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trolleano",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 13,
        "CON": 16,
        "INT": 11,
        "SAB": 12,
        "CAR": 13
      },
      "saves": {
        "CON": 5,
        "SAB": 3,
        "CAR": 3
      },
      "skills": {
        "Intimidação": 5,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Trolleano",
      "habitats": [
        "Ártico",
        "Montanha",
        "Colina"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Regeneração",
          "desc": "Recupera 10 PV/turno (bloqueado por Ácido ou Fogo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz 2 Garras + 1 Mordida, ou 2 Machado de Batalha + 1 Machadinha, ou 2 Machadinhas à distância."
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
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Cortante."
        },
        {
          "name": "Machado de Batalha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Grito de Batalha (Recarga 6)",
          "desc": "Até três aliados a 9 m que o ouçam fazem um ataque corpo a corpo como Reação."
        }
      ],
      "lore": "Líder de guerra trolleano de pele grossa e sangue regenerativo que comanda incursões selvagens no norte."
    },
    {
      "id": "tob_angler_worm",
      "source": "ToB",
      "priority": 4,
      "name": "Verme Fisgador",
      "en": "Angler Worm",
      "size": "Enorme",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 133,
      "hpFormula": "14d12 + 42",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 5,
        "CON": 16,
        "INT": 3,
        "SAB": 14,
        "CAR": 1
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Envenenado",
        "Surdo"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha / Tato Aguçado",
          "desc": "Escala tetos e teias sem teste; Vantagem em Percepção por vibração."
        },
        {
          "name": "Arapuca Transparente",
          "desc": "Teias quase invisíveis (Percepção CD 12 com Desv.); entrar exige TR DES CD 12 (Desv. se oculta) ou Contido (CD 14)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um ataque de Fios contra cada criatura contida ao alcance."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 9 (2d6 + 2) Perfurante mais 3 (1d6) Ácido."
        },
        {
          "name": "Fios",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "3d8",
          "dmgType": "Ácido",
          "save": "DES CD 12",
          "desc": "Acerto: 13 (3d8) Ácido; TR DES CD 12 ou puxado, Agarrado (CD 12), Contido, sem respirar e sofre 22 (5d8) Ácido/turno."
        },
        {
          "name": "Isca Etérea (Recarga 4–6)",
          "save": "SAB CD 12",
          "desc": "Luz azul a 6 m: quem vir no início do turno faz TR SAB CD 12 ou Enfeitiçado, correndo até a luz e falhando contra armadilhas."
        }
      ],
      "lore": "Verme subterrâneo de teto que estende teias quase invisíveis e acende luz azulada hipnótica para fisgar exploradores."
    },
    {
      "id": "tob_vaettir",
      "source": "ToB",
      "priority": 4,
      "name": "Vættir",
      "en": "Vaettir",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 120,
      "hpFormula": "16d8 + 48",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 16,
        "INT": 10,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 4,
        "CON": 5,
        "SAB": 3,
        "CAR": 4
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Visão Verdadeira 9 m; Percepção passiva 11",
      "languages": "Todos os que conhecia em vida",
      "habitats": [
        "Ártico",
        "Colina",
        "Costa"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Vínculo Cobiçoso / Imortais",
          "desc": "Rastreia itens seus no mesmo plano; ressurge no anoitecer seguinte se morto sem decapitação/cremação ao mar ou sepultamento ritual."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado Grande ou dois de Arco Longo."
        },
        {
          "name": "Machado Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d12+5",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 11 (1d12 + 5) Cortante mais 3 (1d6) Necrótico."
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
          "name": "Sopro de Cadáver (Recarga 5–6)",
          "save": "CON CD 13",
          "desc": "Cone de 4,5 m: TR CON CD 13 ou Envenenado por 1d4 rodadas."
        },
        {
          "name": "Olhar Enlouquecedor (1/Dia)",
          "save": "CAR CD 12",
          "desc": "Alvo a até 9 m: TR CAR CD 12 ou Confusão por 1d4 rodadas (imune 24h após passar)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12, sem componentes materiais. 2/dia cada: Forma Gasosa, Marca do Predador. 1/dia cada: Aumentar/Reduzir, Montaria Fantasmagórica. 1/semana cada: Missão, Remover Maldição, Rogar Maldição."
        }
      ],
      "lore": "Espírito ancestral vingativo de pele azulada que persegue implacavelmente quem rouba seus bens ou ofende sua honra."
    },
    {
      "id": "tob_zimwi",
      "source": "ToB",
      "priority": 4,
      "name": "Zimwi",
      "en": "Zimwi",
      "size": "Médio",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 17,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 19,
        "INT": 6,
        "SAB": 9,
        "CAR": 7
      },
      "skills": {
        "Percepção": 1
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Gigante",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Garras e um de Mordida."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante; Médio ou menor fica Agarrado (CD 11; máx. 1)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante; se Médio ou menor estiver agarrado, é Engolido no estômago extradimensional (até 2 Médios ou 4 Pequenos; Cego, Contido, 14 [4d6] Ácido/turno; dano interno não fere o zimwi mas 20+ exige TR CON CD 14 para não regurgitar)."
        }
      ],
      "lore": "Gigante esguio veloz como cavalo atormentado por fome infinita cujo estômago extradimensional serve para fabricar bolsas cabe-tudo."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_mead_archon",
      "source": "ToB2",
      "priority": 5,
      "name": "Arconte do Hidromel",
      "en": "Mead Archon",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "4",
      "ac": 14,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 20,
        "DES": 16,
        "CON": 17,
        "INT": 14,
        "SAB": 18,
        "CAR": 20
      },
      "saves": {
        "CON": 5,
        "SAB": 6,
        "CAR": 7
      },
      "skills": {
        "Atletismo": 7
      },
      "resistances": [
        "Veneno",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Planar (Asgard / Planos Superiores)"
      ],
      "treasure": "Individual",
      "traits": [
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
          "desc": "Faz dois ataques corpo a corpo (pode trocar um por Toque Embriagante) ou dois de Raio Radiante."
        },
        {
          "name": "Malho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d6+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d6 + 5) Concussão (mágico)."
        },
        {
          "name": "Raio Radiante",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "3d6",
          "dmgType": "Radiante",
          "desc": "Acerto: 10 (3d6) Radiante."
        },
        {
          "name": "Toque Embriagante",
          "save": "CON CD 15",
          "desc": "Criatura a 1,5 m: TR CON CD 15 ou Envenenada por 1 h (repete TR ao sofrer dano)."
        },
        {
          "name": "Criar Poção de Cura (1/Dia)",
          "desc": "Transforma 500 ml de bebida alcoólica em Poção de Cura por 24 h."
        },
        {
          "name": "Gole Divino (Recarga 4–6)",
          "desc": "Bebe álcool e escolhe: arroto de fogo em cone de 4,5 m (14 [4d6] Fogo, TR DES CD 15 metade), Vantagem em ataques e TR até fim do próx. turno, ou recupera 10 PV."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 15, só componentes verbais. 1/dia cada: Ajuda, Aprimorar Habilidade, Restauração Menor, Proteção contra Veneno, Zona da Verdade."
        }
      ],
      "lore": "Emissário angelical festeiro e guerreiro de deuses da batalha e do hidromel que treina campeões mortais e celebra vitórias."
    },
    {
      "id": "tob2_brachyura_shambler",
      "source": "ToB2",
      "priority": 5,
      "name": "Braquiura Errante",
      "en": "Brachyura Shambler",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d8 + 22",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 15,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "resistances": [
        "Concussão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Braquiura",
      "habitats": [
        "Pântano",
        "Costa",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Garras Perfurantes",
          "desc": "Iniciar turno agarrado por ele exige TR FOR CD 13 ou sofre 7 (2d6) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra (acertar ambos em Médio ou menor agarra [CD 13] e deixa Contido)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante."
        },
        {
          "name": "Cuspe Doentio",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "6/18 m",
          "dmg": "2d4+2",
          "dmgType": "Ácido",
          "save": "CON CD 11",
          "desc": "Acerto: 7 (2d4 + 2) Ácido; TR CON CD 11 ou contrai Praga do Esgoto (manifesta em 1d4 dias: exaustão e recuperação reduzida)."
        }
      ],
      "lore": "Monstruosidade caranguejoide quitinosa que vive na lama se alimentando de carniça e disseminando praga dos esgotos."
    },
    {
      "id": "tob2_august_rooster",
      "source": "ToB2",
      "priority": 5,
      "name": "Galo Augusto",
      "en": "August Rooster",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 17,
        "INT": 8,
        "SAB": 7,
        "CAR": 18
      },
      "resistances": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Percepção passiva 8",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura de Subserviência",
          "desc": "Besta ou humanoide terminando turno a 9 m faz TR SAB CD 14 ou Enfeitiçado por 1 dia servindo seus caprichos (imune 24h após passar)."
        },
        {
          "name": "Saltador / Mergulho Bomba",
          "desc": "Pode voar até 12 m no turno mas precisa pousar em superfície sólida; voar 6 m+ direto causa +2d6 Cortante."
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
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante (+7 [2d6] em Mergulho Bomba após voar 6 m+)."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 14, sem componentes materiais. À vontade: Luzes Dançantes, Mãos Mágicas, Mensagem, Zombaria Perversa. 3/dia cada: Perdição, Enfeitiçar Pessoa, Riso Histérico. 1/dia cada: Palavra Curativa, Imobilizar Pessoa."
        }
      ],
      "lore": "Ave quimérica arrogante e mimada de porte humano que escraviza servos ao redor com sua aura de subserviência."
    },
    {
      "id": "tob2_alchemical_skunk",
      "source": "ToB2",
      "priority": 5,
      "name": "Gambá Alquímico",
      "en": "Alchemical Skunk",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 66,
      "hpFormula": "12d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 17,
        "CON": 14,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Jato Alquímico e faz uma Mordida e duas Garras."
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
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante."
        },
        {
          "name": "Jato Alquímico",
          "desc": "Role 1d6 (CD 13): 1 Névoa Agradável (3 m, TR CAR ou Enfeitiçado); 2 Nuvem Encolhedora (cone 4,5 m, TR CON ou Reduzir 1 min); 3 Gás Hilariante (cone 4,5 m, TR SAB ou Incapacitado rindo 1 min); 4 Jato Cegante (linha 9 m, TR DES ou Cego 1 min); 5 Névoa Sonífera (3 m, TR CON ou Inconsciente 1 min); 6 Névoa Venenosa (6 m, TR CON ou Envenenado)."
        }
      ],
      "lore": "Gambá mutado por poções cujas listras mudam de cor anunciando qual efeito alquímico borrifará."
    },
    {
      "id": "tob2_animated_bearskin_rug",
      "source": "ToB2",
      "priority": 5,
      "name": "Tapete de Pele de Urso Animado",
      "en": "Animated Bearskin Rug",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d10 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 12,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Paralisado",
        "Petrificado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Suscetibilidade Antimagia / Transferência de Dano",
          "desc": "Imóvel parece tapete comum; Incapacitado em antimagia (TR CON vs. Dissipar Magia ou Inconsciente 1 min); divide dano com alvo envolvido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Mordida e um de Garras (ou Envolver)."
        },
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
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Envolver",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "desc": "Médio ou menor fica Agarrado (CD 14) e Contido (máx. 1; transfere metade do dano sofrido pelo tapete ao alvo)."
        },
        {
          "name": "Rugido Ameaçador (Recarga 6)",
          "save": "SAB CD 13",
          "desc": "Criaturas a 6 m que ouçam: TR SAB CD 13 ou Amedrontadas 1 min fugindo com Correr (repete TR ao sofrer dano ou no fim do turno)."
        }
      ],
      "lore": "Decoração encantada usada por estalagens remotas como guardião contra ladrões que às vezes entra em fúria descontrolada."
    },
    /* === ENTREGA 18: Tome of Beasts 2 (Parte 2) === */
    {
      "id": "tob2_death_vulture",
      "source": "ToB2",
      "priority": 5,
      "name": "Abutre da Morte",
      "en": "Death Vulture",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 76,
      "hpFormula": "8d10 + 32",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "CON": 6
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Deserto",
        "Colina",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Fedor Terrível / Visão e Olfato Aguçados",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 14 ou Envenenado até próx. turno; Vantagem em Percepção (visão/olfato)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Bico e um de Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d4 + 4) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Sopro Putrefato (Recarga 6)",
          "save": "CON CD 14",
          "dmg": "4d10",
          "dmgType": "Necrótico",
          "desc": "Cone de 4,5 m: TR CON CD 14 ou 22 (4d10) Necrótico (falha por 5+ envelhece metade do dano em anos; metade sem envelhecer em sucesso)."
        }
      ],
      "lore": "Abutre gigante mutado por devorar carne morta-viva cujo sopro necromântico decompõe e envelhece vítimas vivas."
    },
    {
      "id": "tob2_deathspeaker",
      "source": "ToB2",
      "priority": 5,
      "name": "Arauto da Morte",
      "en": "Deathspeaker",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 97,
      "hpFormula": "13d8 + 39",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 17,
        "INT": 18,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Enganação": 8,
        "Persuasão": 8
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fala da Morte",
          "desc": "Após 1 min de conversa e leitura profética, ouvintes fazem TR INT CD 15 ou ficam amaldiçoados com Desvantagem em ataques e testes até Remover Maldição ou a morte do arauto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Rasgar ou dois de Raio Necrótico."
        },
        {
          "name": "Rasgar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (2d8 + 3) Cortante."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "Mágico à Distância",
          "atkBonus": 7,
          "range": "18 m",
          "dmg": "3d6",
          "dmgType": "Necrótico",
          "desc": "Acerto: 10 (3d6) Necrótico."
        },
        {
          "name": "Pronunciar Morte",
          "save": "CON CD 13",
          "desc": "Alvo a 0 PV a até 9 m faz TR CON CD 13 (Desv. se sob Fala da Morte) ou morre imediatamente."
        }
      ],
      "lore": "Charlatão reanimado que finge ler o destino para amaldiçoar ouvintes com a certeza de sua morte iminente."
    },
    {
      "id": "tob2_de_ogen",
      "source": "ToB2",
      "priority": 5,
      "name": "De Ogen",
      "en": "De Ogen",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 45,
      "hpFormula": "6d8 + 18",
      "initBonus": 5,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 20,
        "CON": 16,
        "INT": 11,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Furtividade": 9
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Elétrico",
        "Trovão",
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
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Envenenado",
        "Caído",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Floresta",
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
        },
        {
          "name": "Olhar Fixante / Passagem Murchante",
          "desc": "Iniciar turno a 9 m olhando-o exige TR SAB CD 14 ou Incapacitado com desl. 0 até próx. turno (pode desviar o olhar); atravessar criatura/objeto causa 5 (1d10) Fogo."
        }
      ],
      "actions": [
        {
          "name": "Toque Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Fogo",
          "desc": "Acerto: 14 (4d6) Fogo (alvo morto vira cinzas e humanoide ergue-se como Sombra em 24 h salvo água benta)."
        }
      ],
      "lore": "Espírito nevoento de assassino executado na fogueira com olhos de brasa que congela vítimas no olhar e gera sombras em seu rastro."
    },
    {
      "id": "tob2_dancing_foliage",
      "source": "ToB2",
      "priority": 5,
      "name": "Folhagem Dançante",
      "en": "Dancing Foliage",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Bom",
      "cr": "4",
      "ac": 13,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 9,
        "DES": 17,
        "CON": 12,
        "INT": 10,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 3,
        "Atuação": 6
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
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Druídico, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Evasão / Aparência Falsa",
          "desc": "Não sofre dano em sucesso de TR DES (metade em falha); imóvel parece arbusto florido."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Folhas Serrilhadas."
        },
        {
          "name": "Folhas Serrilhadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante."
        },
        {
          "name": "Dança das Flores (Recarga 4–6)",
          "desc": "Escolhe: Dança Sedutora (até 3 alvos a 6 m: TR SAB CD 12 ou Enfeitiçados, Incapacitados e desl. 0 por 1 min) ou Dança Serrilhada (raio 3 m: TR DES CD 12 ou 14 [4d6] Cortante, metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Dança Ágil",
          "desc": "Realiza Correr ou Desengajar."
        }
      ],
      "reactions": [
        {
          "name": "Chuva de Pétalas",
          "desc": "Impõe Desvantagem a um ataque visível contra si."
        }
      ],
      "lore": "Planta esguia de quatro braços coroada por flor vibrante que protege bosques e jardins urbanos dançando ao som de música inaudível."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_faceless_wanderer",
      "source": "ToB2",
      "priority": 5,
      "name": "Andarilho Sem Rosto",
      "en": "Faceless Wanderer",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 14,
        "INT": 16,
        "SAB": 12,
        "CAR": 10
      },
      "saves": {
        "SAB": 3
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Veneno",
        "Psíquico"
      ],
      "conditionImmunities": [
        "Cego",
        "Exaustão",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 12",
      "languages": "Todos, Telepatia 18 m",
      "habitats": [
        "Urbano",
        "Subterrâneo",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Perda de Memória / Regeneração",
          "desc": "1 min após partir, quem o viu faz TR SAB CD 11 ou esquece o encontro; regenera 5 PV/turno e reforma-se no Vazio em 1d10 dias se alguém falhou no Dreno de Memória no último minuto."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques (no máximo um Dreno de Memória)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Psíquico",
          "desc": "Acerto: 6 (1d6 + 3) Cortante mais 7 (2d6) Psíquico."
        },
        {
          "name": "Dreno de Memória",
          "save": "INT CD 13",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Adulto a 9 m: TR INT CD 13 ou 14 (4d6) Psíquico e -1d4 INT até descanso (0 INT mata e ergue novo Andarilho em 1d4 h; metade sem perder INT)."
        }
      ],
      "lore": "Sombra sólida com disco ósseo branco no lugar do rosto que devora memórias de adultos mas poupa crianças."
    },
    {
      "id": "tob2_fleshspurned",
      "source": "ToB2",
      "priority": 5,
      "name": "Desprezado pela Carne",
      "en": "Fleshspurned",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 14,
        "CAR": 16
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Devorador de Fantasmas",
          "desc": "Vantagem contra mortos-vivos incorpóreos e ignora sua imunidade a Necrótico; matar um concede PV temp. = 2×ND (mín. 1) e destrói permanentemente."
        }
      ],
      "actions": [
        {
          "name": "Mordida Fantasmal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d6+4",
          "dmgType": "Necrótico",
          "save": "CON CD 14",
          "desc": "Acerto: 18 (4d6 + 4) Necrótico; ser vivo faz TR CON CD 14 ou fica fantasmagórico 1 min (ganha Movimento Incorpóreo e vira alvo de Devorador de Fantasmas)."
        },
        {
          "name": "Bater de Dentes",
          "save": "SAB CD 14",
          "desc": "Criaturas a 9 m: TR SAB CD 14 ou sob Confusão 1 min (imune 24h após passar)."
        }
      ],
      "lore": "Mortalha flutuante de dentes gigantes nascida de alguém engolido vivo que caça e destrói permanentemente fantasmas e aparições."
    },
    {
      "id": "tob2_strobing_fungus",
      "source": "ToB2",
      "priority": 5,
      "name": "Fungo Estroboscópico",
      "en": "Strobing Fungus",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 76,
      "hpFormula": "9d8 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 19,
        "INT": 5,
        "SAB": 13,
        "CAR": 15
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Queimadura Química."
        },
        {
          "name": "Queimadura Química",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "3d6+3",
          "dmgType": "Ácido",
          "desc": "Acerto: 13 (3d6 + 3) Ácido."
        }
      ],
      "bonusActions": [
        {
          "name": "Estrobo",
          "save": "CON CD 14",
          "desc": "Pisca luz plena em 18 m (não ataca enquanto ativo): quem vê faz TR CON CD 14 ou Cego 1 min (pode usar Reação com escudo para proteger os olhos perdendo bônus de CA)."
        }
      ],
      "lore": "Cogumelo translúcido usado como guardião por seres de percepção às cegas que pisca flashes cegantes e dispara ácido corrosivo."
    },
    {
      "id": "tob2_emperors_hyena",
      "source": "ToB2",
      "priority": 5,
      "name": "Hiena do Imperador",
      "en": "Emperor's Hyena",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 91,
      "hpFormula": "14d8 + 28",
      "initBonus": 2,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 15,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Percepção": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Entende Comum e Darakhul (reproduz mensagens do Imperador)",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Fedor / Resistência à Expulsão",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 12 ou Envenenado até próx. turno (imune 24h após passar); Vantagem contra expulsar mortos-vivos."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 10 (3d6) Necrótico."
        },
        {
          "name": "Sopro Negro (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Cone de 4,5 m em seres vivos: TR CON CD 12 ou 14 (4d6) Necrótico (falha por 5+ dá +1 exaustão até descanso curto/longo; metade em sucesso)."
        }
      ],
      "lore": "Hiena morta-viva rara que serve como mensageira e guarda pessoal do Imperador dos Carniçais."
    },
    {
      "id": "tob2_falsifier_fog",
      "source": "ToB2",
      "priority": 5,
      "name": "Névoa Falsificadora",
      "en": "Falsifier Fog",
      "size": "Enorme",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d12",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 1,
        "DES": 17,
        "CON": 10,
        "INT": 14,
        "SAB": 16,
        "CAR": 15
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Fogo",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Agarrado",
        "Paralisado",
        "Envenenado",
        "Caído",
        "Contido",
        "Inconsciente"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 13",
      "languages": "Entende Comum (Telepatia no próprio espaço)",
      "habitats": [
        "Urbano",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Névoa Envolvente / Aparência Falsa / Ilusões Horríveis",
          "desc": "Atravessa 2,5 cm, dá 3/4 cobertura e meia-escuridão; imóvel parece neblina; iniciar turno dentro exige TR SAB CD 13 ou Amedrontado com desl. 0 (falha por 5+: loucura de curto prazo)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Calafrio."
        },
        {
          "name": "Calafrio",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d6",
          "dmgType": "Frio",
          "desc": "Alvo no espaço da névoa: 10 (3d6) Frio."
        },
        {
          "name": "Fantasmas Alcançantes (Recarga 5–6)",
          "save": "SAB CD 13",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Criaturas a até 3 m da névoa (Desv. dentro dela): TR SAB CD 13 ou 18 (4d8) Psíquico (metade em sucesso)."
        }
      ],
      "lore": "Neblina urbana maliciosa nascida de manipuladores e líderes de culto que imita a voz interior da vítima para fomentar paranoia e depressão."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_infernal_centaur",
      "source": "ToB2",
      "priority": 5,
      "name": "Centauro Infernal",
      "en": "Infernal Centaur",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 60,
      "hpFormula": "8d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 11,
        "SAB": 14,
        "CAR": 13
      },
      "skills": {
        "Intimidação": 3,
        "Percepção": 4
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Gnômico, Infernal",
      "habitats": [
        "Planície",
        "Subterrâneo",
        "Planar (Nove Infernos)"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Crueldade / Afinidade com Cães Infernais",
          "desc": "Crítico corpo a corpo dá ataque bônus com Vantagem; cães infernais não o atacam e o obedecem."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante (crítico corpo a corpo permite 1 ataque extra com Vantagem como Ação Bônus)."
        },
        {
          "name": "Sopro Ígneo (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "8d6",
          "dmgType": "Fogo",
          "desc": "Cone de 4,5 m: TR DES CD 13 ou 28 (8d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Fusão profana entre um gnomo cultista e um cão infernal que lidera matilhas de cães infernais em ataques brutais."
    },
    {
      "id": "tob2_guiguai",
      "source": "ToB2",
      "priority": 5,
      "name": "Guiguai",
      "en": "Guiguai",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 45,
      "hpFormula": "10d8",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 10,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
      },
      "skills": {
        "Enganação": 5
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos (exceto pessegueiro)"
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
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Urbano",
        "Floresta",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Movimento Incorpóreo",
          "desc": "Atravessa criaturas e objetos como terreno difícil; sofre 5 (1d10) Energia se terminar turno em objeto."
        },
        {
          "name": "Visão Etérea / Madeira de Pessegueiro / Vulnerabilidade Solar",
          "desc": "Vê 18 m no Etéreo; armas de madeira de pessegueiro contam como mágicas; sob sol sofre Desvantagem e perde resistência física."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Toque Murchante ou dois Raios Necróticos."
        },
        {
          "name": "Toque Murchante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 17 (4d6 + 3) Necrótico."
        },
        {
          "name": "Raio Necrótico",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/36 m",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 10 (2d6 + 3) Necrótico."
        },
        {
          "name": "Forma Etérea",
          "desc": "Alterna entre o Plano Material e o Etéreo (armas de madeira de pessegueiro ainda o atingem)."
        }
      ],
      "lore": "Fantasma nascido de funerais sem expiação de pecados; manifesta 1+ formas (+1 ND cada extra): Bagui (Vento Ressecante 9 m: 2d10 Necr.+2d10 Fogo), Meigui (Causar Caos Confusão + forma de animal de fazenda), Gudugui (Toque Venenoso + Grito de Insetos cone 4,5 m: 2d8 Perf.+2d8 Ven.), Xiqigui (anula magias ≤3º a 6 m curando 2×círculo) e Laogui (3+ formas: invoca Sombra 1/dia)."
    },
    {
      "id": "tob2_kezai",
      "source": "ToB2",
      "priority": 5,
      "name": "Kezai",
      "en": "Kezai",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 16,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 13,
        "DES": 18,
        "CON": 16,
        "INT": 4,
        "SAB": 12,
        "CAR": 12
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Gás Nauseante",
          "desc": "Raio 6 m levemente obscurecido: iniciar turno exige TR CON CD 14 ou 2 (1d4) Veneno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Farpa Venenosa e dois de Garra."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão."
        },
        {
          "name": "Farpa Venenosa",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 5 (1d4 + 4) Perfurante + TR CON CD 14 ou 7 (2d6) Veneno e Envenenado 1 min sofrendo 3 (1d6) Veneno/turno (metade sem envenenar)."
        },
        {
          "name": "Ácido Abrasador (Recarga 6)",
          "save": "DES CD 14",
          "dmg": "4d8",
          "dmgType": "Fogo",
          "desc": "Acende o gás ao redor em 6 m (desativa o gás por 1 min): TR DES CD 14 ou 18 (4d8) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Escorpião alado do deserto envolto em nuvem de gás inflamável que dispara farpas venenosas e detona o ar ao redor."
    },
    {
      "id": "tob2_rum_lord",
      "source": "ToB2",
      "priority": 5,
      "name": "Senhor do Rum",
      "en": "Rum Lord",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d6 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 3,
        "swim": 3
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 12,
        "SAB": 9,
        "CAR": 16
      },
      "skills": {
        "Atletismo": 6,
        "Intimidação": 5
      },
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Comum",
      "habitats": [
        "Urbano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aura de Embriaguez",
          "desc": "Iniciar turno a 6 m exige TR CON CD 12 (Desv. se bebeu álcool na última hora) ou Envenenado 1 h (cai Caído se mover >metade do desl.; imune 24h após passar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um ataque de Cetro de Torneira e um de Garrafa Quebrada."
        },
        {
          "name": "Cetro de Torneira",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 8 (1d8 + 4) Concussão (+1d6 Veneno contra Envenenados)."
        },
        {
          "name": "Garrafa Quebrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante (+1d6 Veneno contra Envenenados)."
        },
        {
          "name": "Arroto de Aguardente (Recarga 6)",
          "save": "DES CD 14",
          "dmg": "4d8",
          "dmgType": "Veneno",
          "desc": "Cone de 4,5 m: TR DES CD 14 ou 18 (4d8) Veneno e coberto de bile 1 min (gremlins do rum têm Vantagem; ação limpa; metade sem cobrir)."
        },
        {
          "name": "Mais Uma Rodada! (1/Dia)",
          "desc": "Arroto chama 1d4 Gremlins do Rum aliados em 1d4 rodadas por 1 h."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13, sem componentes materiais. À vontade: Prestidigitação Arcana. 3/dia: Comando."
        }
      ],
      "lore": "Rei bêbado dos gremlins do rum que reina de um trono de barril, imune a sinos e cercado por aura de embriaguez."
    },
    /* === ENTREGA 21: Tome of Beasts 2 (Parte 6) === */
    {
      "id": "tob2_spellhound",
      "source": "ToB2",
      "priority": 5,
      "name": "Cão-Arcano",
      "en": "Spellhound",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 15,
        "CON": 16,
        "INT": 3,
        "SAB": 13,
        "CAR": 8
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 4
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sentido Arcano / Quebra-Canalização",
          "desc": "Localiza conjuradores pelo olfato em 18 m; Vantagem em ataques contra quem mantém concentração."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 14",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante; TR FOR CD 14 ou Caído."
        },
        {
          "name": "Uivo Nulificador (1/Dia)",
          "save": "CON CD 14",
          "desc": "Raio 18 m: dissipa magias ≤3º círculo (4º+: teste CON CD 10+círculo); conjuradores a 9 m fazem TR CON CD 14 ou Atordoados até fim do próx. turno."
        }
      ],
      "lore": "Sabujo mutado por magia feérica que fareja conjuradores, quebra concentrações e uiva dissipando encantamentos."
    },
    {
      "id": "tob2_storm_maiden",
      "source": "ToB2",
      "priority": 5,
      "name": "Donzela da Tempestade",
      "en": "Storm Maiden",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 15,
        "INT": 10,
        "SAB": 12,
        "CAR": 17
      },
      "resistances": [
        "Elétrico",
        "Trovão",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Primordial",
      "habitats": [
        "Costa",
        "Montanha",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Pancada Trovejante."
        },
        {
          "name": "Pancada Trovejante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Trovão",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 7 (2d6) Trovão."
        },
        {
          "name": "Arremessar Relâmpago",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "4d6",
          "dmgType": "Elétrico",
          "save": "CON CD 13",
          "desc": "Acerto: 14 (4d6) Elétrico; TR CON CD 13 ou Incapacitado até fim do próx. turno."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (+5 ataque), sem componentes materiais. À vontade: Criar ou Destruir Água, Raio de Gelo, Passo Nebuloso, Onda Trovejante. 1/dia cada: Tempestade de Granizo, Muralha de Vento."
        }
      ],
      "lore": "Espírito elemental vingativo nascido de uma jovem sacrificada para aplacar secas cujo santuário foi profanado ou esquecido."
    },
    {
      "id": "tob2_quickserpent",
      "source": "ToB2",
      "priority": 5,
      "name": "Serpente Movediça",
      "en": "Quickserpent",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 20,
        "DES": 12,
        "CON": 17,
        "INT": 5,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Entende Terran, mas não fala",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem no Pântano",
          "desc": "Vantagem em Furtividade em terreno pantanoso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d6+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d6 + 5) Perfurante."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão; Grande ou menor fica Agarrado (CD 15) e Contido."
        },
        {
          "name": "Poço de Areia Movediça (Recarga 5–6)",
          "save": "DES CD 15",
          "desc": "Cubo de 3 m de lama/pedra solta: TR DES CD 15 ou afunda 1d4×30 cm e fica Contido (repete ao entrar/iniciar turno; submerso sufoca; ação FOR CD 15 escapa)."
        }
      ],
      "lore": "Descendente de serpentes do Plano da Terra adaptada a pântanos que transforma lama em areia movediça sob as presas."
    },
    {
      "id": "tob2_servant_of_the_unsated_god",
      "source": "ToB2",
      "priority": 5,
      "name": "Servo do Deus Insaciado",
      "en": "Servant of the Unsated God",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 17,
      "hp": 82,
      "hpFormula": "11d8 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 11,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Enganação": 3,
        "História": 2,
        "Religião": 2,
        "Furtividade": 3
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Relíquias",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Fome Inescapável / Mestre do Disfarce / Fedor / Desafio à Expulsão",
          "desc": "Seu dano Necrótico ignora resistência; Vantagem em Enganação disfarçado (sem Fedor); Fedor a 1,5 m (TR CON CD 13); carniçais a 9 m têm Vantagem contra expulsão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Maça do Devorador."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante; humanoide faz TR CON CD 13 ou contrai Febre Darakhul."
        },
        {
          "name": "Maça do Devorador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "2d8 Necrótico",
          "desc": "Acerto: 6 (1d6 + 3) Concussão mais 9 (2d8) Necrótico (mágica, ignora resistência a Necrótico)."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Golpe Faminto (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "6d6",
          "dmgType": "Necrótico",
          "desc": "Mandíbula sombria a 9 m: TR CON CD 13 ou 21 (6d6) Necrótico (ignora resistência; metade em sucesso)."
        },
        {
          "name": "Conjuração (Clérigo 4º nível)",
          "desc": "Sabedoria, CD 13 (+5 ataque). Truques: Orientação, Consertar, Resistência, Taumaturgia. 1º (4): Perdição, Comando, Infligir Ferimentos, Proteção contra o Bem e o Mal. 2º (3): Cegueira/Surdez, Imobilizar Pessoa, Arma Espiritual."
        }
      ],
      "lore": "Sacerdote darakhul devoto de Vardesain cujo poder necrótico atravessa resistências."
    },
    {
      "id": "tob2_sulsha",
      "source": "ToB2",
      "priority": 5,
      "name": "Sulsha",
      "en": "Sulsha",
      "size": "Grande",
      "type": "Humanoide",
      "tag": "Símio",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 11,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Acrobacia": 4,
        "Atletismo": 6,
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Símio",
      "habitats": [
        "Floresta",
        "Colina",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Tático Arbóreo / Salto Parado",
          "desc": "Sem oportunidades ao escalar e Vantagem contra escaladores; salto 9 m distância / 4,5 m altura."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz Mordida, Pancada e Esporão Caudal — ou arremessa duas Bombas."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Esporão Caudal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Bomba",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "extraDmg": "4d6 Fogo",
          "save": "DES CD 14",
          "desc": "Acerto: 7 (1d6 + 4) Concussão; alvo e raio 3 m fazem TR DES CD 14 ou 14 (4d6) Fogo (metade em sucesso)."
        },
        {
          "name": "Exibição Aterrorizante (Recarga 5–6)",
          "save": "SAB CD 14",
          "desc": "Raio 9 m: TR SAB CD 14 ou Amedrontado 1 min."
        }
      ],
      "lore": "Símio tirânico de pelos rubros e cauda esporada que fabrica bombas incendiárias e subjuga tribos símias menores na selva."
    },
    {
      "id": "tob2_deep_troll",
      "source": "ToB2",
      "priority": 5,
      "name": "Troll das Profundezas",
      "en": "Deep Troll",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 63,
      "hpFormula": "6d10 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 13,
        "CON": 20,
        "INT": 7,
        "SAB": 9,
        "CAR": 7
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Estrutura Maleável / Corpo Limoso / Regeneração",
          "desc": "Passa por aberturas Miúdas a 3 m; sofrer 15+ Cortante gera 1 pedaço limoso aliado (CA 10, 10 PV, desl. 4,5 m, +6 acerto, 7 [2d6] Ácido); regenera 10 PV/turno (Fogo interrompe)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d6 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        }
      ],
      "lore": "Troll subterrâneo de ossos elásticos que escorrega por rachaduras Miúdas e solta pedaços de carne ácida animada quando cortado."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_amber_ooze",
      "source": "ToB2",
      "priority": 5,
      "name": "Limo de Âmbar",
      "en": "Amber Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 7,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": -3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 5,
        "CON": 17,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos"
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
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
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
          "name": "Amorfo / Movimento Arbóreo",
          "desc": "Passa por 2,5 cm; atravessa árvores como terreno difícil (expelindo criaturas preservadas ao entrar na árvore)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Engolfar e faz dois ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão (+3 [1d6] Ácido contra plantas)."
        },
        {
          "name": "Engolfar",
          "save": "DES CD 13",
          "desc": "Entra no espaço de Grandes ou menores: TR DES CD 13 ou Engolfado (Contido, sem respirar, Petrificado após 1d4 rodadas até 24 h após sair; ação Atletismo CD 13 escapa)."
        }
      ],
      "lore": "Seiva viva nascida da morte de um ente que preserva animais e viajantes intactos em seu interior petrificante."
    },
    {
      "id": "tob2_greater_lunarchidna",
      "source": "ToB2",
      "priority": 5,
      "name": "Lunarchidna Maior",
      "en": "Greater Lunarchidna",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 58,
      "hpFormula": "9d8 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 12,
        "SAB": 12,
        "CAR": 15
      },
      "saves": {
        "CON": 4,
        "SAB": 3
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 7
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
          "name": "Caminhar na Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra (acertar ambos em Médio/menor prende em teia e usa Enrolar)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Necrótico; TR CON CD 13 ou PV máx. reduzido igualmente até descanso longo (0 PV máx. mata)."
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
          "name": "Teia (Recarga 5–6)",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9/18 m",
          "desc": "Acerto: Contido (FOR CD 13 ou destruir [CA 10, 5 PV, vuln. Fogo])."
        },
        {
          "name": "Enrolar",
          "save": "CON CD 13",
          "dmg": "1d4+3/turno",
          "dmgType": "Concussão",
          "desc": "Envolve alvo Contido (Cego, Contido, sufocando, TR CON CD 13/turno ou 5 [1d4 + 3] Concussão; casulo CA 10, 15 PV, vuln. Fogo; máx. 1)."
        },
        {
          "name": "Conjuração (Mago 4º nível)",
          "desc": "Inteligência, CD 11 (+3 ataque). Truques: Ilusão Menor, Mãos Mágicas, Rajada de Veneno, Raio de Gelo. 1º (4): Detectar Magia, Mísseis Mágicos, Escudo Arcano. 2º (3): Alterar-se, Sugestão."
        }
      ],
      "lore": "Forma de lua quarto crescente/minguante da lunarchidna, combinando conjuração arcana com emboscadas em casulo."
    },
    {
      "id": "tob2_mari_lwyd",
      "source": "ToB2",
      "priority": 5,
      "name": "Mari Lwyd",
      "en": "Mari Lwyd",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 66,
      "hpFormula": "7d10 + 28",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 19,
        "INT": 10,
        "SAB": 14,
        "CAR": 15
      },
      "saves": {
        "CAR": 4
      },
      "skills": {
        "Intimidação": 4,
        "Atuação": 6
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico, Élfico, Gigante, Primordial",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Expulsão / Expulsa por Rima",
          "desc": "Vantagem contra expulsar mortos-vivos; desafiada com ação para duelo de rimas sem ser atacada, teste de Atuação CD 14 a trata como expulsa por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Cascos."
        },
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
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 10 (2d6 + 3) Concussão."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 12 (+4 ataque), sem componentes materiais. À vontade: Toque Necrótico, Mãos Mágicas. 3/dia cada: Animar Mortos, Riso Histérico, Sugestão."
        }
      ],
      "lore": "Égua esquelética polida que fala exclusivamente em versos rimados exigindo hospedagem e só pode ser expulsa vencendo um duelo de rimas."
    },
    {
      "id": "tob2_ortifex",
      "source": "ToB2",
      "priority": 5,
      "name": "Ortifex",
      "en": "Ortifex",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 0,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 10,
        "CON": 15,
        "INT": 8,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "CON": 4,
        "SAB": 3
      },
      "immunities": [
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Portador e Sentido de Sangue / Batimento Hipnótico",
          "desc": "Vampiros drenam seus PV temp.; sente seres vivos em 18 m (direção 1,5 km); ouvir batimento a 18 m exige TR SAB CD 13 ou Enfeitiçado/Incapacitado marchando até ele (tapar ouvidos evita)."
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
          "extraDmg": "2d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Concussão mais 7 (2d6) Necrótico."
        },
        {
          "name": "Sifão de Sangue (Recarga 6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Seres com sangue em 6 m: TR CON CD 13 ou 14 (4d6) Necrótico (metade em sucesso); acumula PV temp. = maior dano (máx. 39 PV temp., drenáveis por vampiros como cura)."
        }
      ],
      "lore": "Coração gigante animado que flutua emitindo batimentos hipnóticos para drenar e estocar sangue para mestres vampiros."
    },
    {
      "id": "tob2_overshadow",
      "source": "ToB2",
      "priority": 5,
      "name": "Sobressombra",
      "en": "Overshadow",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 15,
        "INT": 13,
        "SAB": 13,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 6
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Idiomas que conhecia em vida",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Fraqueza Solar",
          "desc": "Passa por 2,5 cm; Furtividade +8 em penumbra/escuridão; sob sol tem Desvantagem em ataques, testes e TR."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Dreno de Força."
        },
        {
          "name": "Dreno de Força",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Necrótico",
          "desc": "Acerto: 13 (2d8 + 4) Necrótico e -1d4 FOR até descanso curto/longo (0 FOR mata e funde a sombra da vítima à sobressombra)."
        },
        {
          "name": "Portador da Escuridão",
          "desc": "Fora do sol, reduz à metade o raio de todas as fontes de luz em 18 m por 1 min."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade nas Sombras",
          "desc": "Em meia-luz ou escuridão, realiza Esconder-se."
        }
      ],
      "lore": "Coletivo de sombras nascido de exploradores perdidos no escuro que absorve as sombras das vítimas e apaga luzes."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_giant_water_scorpion",
      "source": "ToB2",
      "priority": 5,
      "name": "Escorpião d'Água Gigante",
      "en": "Giant Water Scorpion",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 17,
        "DES": 12,
        "CON": 16,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Percepção às Cegas 18 m, Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Costa"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender Respiração / Camuflagem Subaquática / Injeção Venenosa",
          "desc": "Prende fôlego 1 h (ou respira pela cauda a ≤4,5 m da superfície); Vantagem em Furtividade submerso; +3d6 Veneno na Probóscide contra imobilizados."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras (+ uma Probóscide se estiver agarrando alguém)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante; Médio ou menor fica Agarrado (CD 13; máx. 1)."
        },
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d10 + 3) Perfurante (+10 [3d6] Veneno contra agarrado/paralisado/contido/atordoado) e -1d4 FOR até descanso (0 FOR mata)."
        }
      ],
      "lore": "Emboscador de canais e brejos cuja cauda serve como tubo respiratório de até 4,5 m."
    },
    {
      "id": "tob2_winterghast",
      "source": "ToB2",
      "priority": 5,
      "name": "Lívido Invernal",
      "en": "Winterghast",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 15,
        "INT": 10,
        "SAB": 13,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Ártico"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fedor Oculto",
          "desc": "Ao sofrer dano de Fogo, derrete o gelo forçando criaturas em 6 m a TR CON CD 12 ou Envenenadas até fim do próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Garra, ou duas Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Frio",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante + 4 (1d8) Frio; humanoide faz TR CON CD 13 ou Frio Rastejante (descanso longo: TR CON CD 13 ou 9 [2d8] Frio + 5 [2d4] Necrótico reduzindo PV máx. e 1 exaustão; 0 PV máx. ergue Lívido Invernal em 1d4 h)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (2d6 + 3) Cortante; ser vivo faz TR CON CD 13 ou Paralisado 1 min."
        }
      ],
      "lore": "Carniçal azulado de espinha de estalactites que devora carne congelada na tundra e exala fedor fétido quando atingido por fogo."
    },
    {
      "id": "tob2_megaloceros",
      "source": "ToB2",
      "priority": 5,
      "name": "Megaloceros",
      "en": "Megaloceros",
      "size": "Enorme",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 20,
        "DES": 13,
        "CON": 16,
        "INT": 4,
        "SAB": 13,
        "CAR": 12
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida Arremessadora / Salto Gracioso / Cervo Primordial",
          "desc": "Salta 9 m sem oportunidades após 3 m de corrida; cervídeos não o atacam voluntariamente."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Chifrada e um Coice."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "2d10+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 16 (2d10 + 5) Perfurante (após Investida 6 m+: TR FOR CD 13 ou empurrado 4,5 m e Caído)."
        },
        {
          "name": "Coice",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 14 (2d8 + 5) Concussão; TR FOR CD 13 ou Caído."
        }
      ],
      "lore": "Alce ancestral benevolente de galhadas gigantescas que guia viajantes perdidos na neve e protege a fauna da floresta."
    },
    {
      "id": "tob2_vangsluagh",
      "source": "ToB2",
      "priority": 5,
      "name": "Vangsluagh",
      "en": "Vangsluagh",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 85,
      "hpFormula": "10d8 + 40",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 18,
        "INT": 10,
        "SAB": 10,
        "CAR": 5
      },
      "immunities": [
        "Trovão"
      ],
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Dialeto do Vazio",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Alarido Constante / Cacofonia Perturbadora",
          "desc": "Desvantagem em Furtividade; conjurar a 9 m exige TR do atributo de conjuração CD 13 ou magia não é lançada (sem gastar espaço), e iniciar turno concentrado exige TR CON CD 13."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Chicote Tentacular."
        },
        {
          "name": "Chicote Tentacular",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 12 (2d8 + 3) Concussão."
        },
        {
          "name": "Projétil Sônico",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "save": "CON CD 13",
          "desc": "Acerto: 10 (3d6) Trovão; TR CON CD 13 ou Surdo até fim do próx. turno."
        },
        {
          "name": "Trinado Agonizante (1/Descanso)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Trovão",
          "desc": "Raio 9 m: TR CON CD 13 ou 10 (3d6) Trovão e Atordoado 1 min (metade sem atordoar)."
        }
      ],
      "lore": "Massa de tentáculos terminados em bocas humanas berrantes que odeia qualquer beleza e interrompe conjuradores em 9 m."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_bloodfiend_alabroza",
      "source": "ToB3",
      "priority": 6,
      "name": "Alabroza Corruptora de Sangue",
      "en": "Bloodfiend Alabroza",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 72,
      "hpFormula": "16d6 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 15,
        "CON": 13,
        "INT": 9,
        "SAB": 15,
        "CAR": 14
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 5,
        "Furtividade": 4
      },
      "resistances": [
        "Frio",
        "Fogo",
        "Elétrico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sede de Sangue",
          "desc": "Precisa de 500 ml de sangue ou leite fresco/24 h ou sofre +1 exaustão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Vassouras, duas Garras, ou um Bico e uma Garra."
        },
        {
          "name": "Bico (Corruptor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante e gruda drenando 12 (2d8 + 3) PV/turno (ação FOR CD 13 solta)."
        },
        {
          "name": "Garras (Corruptor)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Cabo de Vassoura (Humanoide)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d8 + 3) Concussão."
        },
        {
          "name": "Olhar Hipnótico",
          "save": "SAB CD 12",
          "desc": "Alvo a 3 m: TR SAB CD 12 ou Enfeitiçado/Incapacitado com desl. 0 por 1 min sem tentar removê-la (imune 24h após passar)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem componentes materiais. À vontade: Ilusão Menor. 3/dia cada: Detectar Pensamentos, Sugestão."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre humanoide Médio (9 m), nuvem de névoa Pequena (voo 6 m, res. não mágica) e corruptor."
        }
      ],
      "lore": "Alabroza abençoada por Alquam capaz de se transformar em mulher humana (desl. 9 m) ou nuvem de névoa (voo 6 m) para infiltrar vilarejos."
    },
    {
      "id": "tob3_astralsupial",
      "source": "ToB3",
      "priority": 6,
      "name": "Astralsupial",
      "en": "Astralsupial",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 82,
      "hpFormula": "15d6 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 14,
        "INT": 4,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 5,
        "CAR": 4
      },
      "skills": {
        "Atletismo": 1,
        "Enganação": 4,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Planar (Plano Astral)",
        "Floresta",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Polegares Opositores",
          "desc": "Vantagem em Atletismo para escalar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e usa Bolsa Astral."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Bolsa Astral",
          "save": "DES CD 13",
          "desc": "Raio 3 m a 9 m, TR DES CD 13, 1d6: 1 Esferas (Caído); 2 Panelas (5 [2d4] Concussão); 3 Fios (Contido, FOR CD 10); 4 Espelho (1d4 Psíquico + Cego 1 turno); 5 Lixo (Envenenado 1 min); 6 Feijões Mágicos (10 [4d4] Fogo, metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Viajante Astral (2/Dia)",
          "desc": "Teleporta-se até 9 m para espaço visível."
        }
      ],
      "reactions": [
        {
          "name": "Fingir-se de Morto",
          "desc": "Ao cair para ≤10 PV, finge morte (Medicina CD 15 detecta); primeiro ataque ao encerrar tem Vantagem."
        }
      ],
      "lore": "Gambá gigante do Plano Astral com bolsa extradimensional cheia de bugigangas que prefere se fingir de morto a lutar até o fim."
    },
    {
      "id": "tob3_catamount",
      "source": "ToB3",
      "priority": 6,
      "name": "Gato-da-Montanha",
      "en": "Catamount",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 12,
      "hp": 117,
      "hpFormula": "18d10 + 18",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 12,
        "INT": 3,
        "SAB": 10,
        "CAR": 4
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 2,
        "Furtividade": 4
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Montanha",
        "Colina",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Bem Ancorado",
          "desc": "Vantagem em testes e TR contra ficar Caído."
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
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Controlar Terra",
          "save": "CD 14",
          "desc": "Em 9 m: Muralha de Pedra (9×1,5×1,5 m por 1 min, TR DES CD 14 evita cerco); Fenda (4,5×9×3 m fundo, TR DES CD 14 ou cai, derruba estruturas); ou Tremores (raio 9 m, TR FOR CD 14 ou 3 [1d6] Concussão e Caído)."
        }
      ],
      "lore": "Grande felino geomante de desfiladeiros que ergue muralhas de rocha e abre fendas para encurralar suas presas."
    },
    {
      "id": "tob3_psychopomp",
      "source": "ToB3",
      "priority": 6,
      "name": "Psicopompo",
      "en": "Psychopomp",
      "size": "Médio",
      "type": "Celestial",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 68,
      "hpFormula": "8d8 + 32",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 18
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 18,
        "INT": 14,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "CON": 6,
        "SAB": 5,
        "CAR": 6
      },
      "skills": {
        "Enganação": 6,
        "História": 4,
        "Intimidação": 6,
        "Percepção": 5
      },
      "resistances": [
        "Necrótico",
        "Radiante",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Todos, Telepatia 18 m",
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
          "name": "Cúmplice da Morte / Semblante Corruptor",
          "desc": "Pode trocar dano Radiante por Necrótico; em planos inferiores parece um corruptor nativo até se revelar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mangual Lanterna."
        },
        {
          "name": "Mangual Lanterna",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Radiante",
          "desc": "Acerto: 8 (1d10 + 3) Concussão + 4 (1d8) Radiante (+10 [3d6] Radiante extra em Corruptores ou Mortos-Vivos)."
        },
        {
          "name": "Édito Divino (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "5d8",
          "dmgType": "Radiante",
          "desc": "Alvos a 9 m: TR SAB CD 14 ou 22 (5d8) Radiante (metade em sucesso); encerra Enfeitiçado, Amedrontado ou possessão em aliados a 18 m."
        },
        {
          "name": "Desfazer Contrato (1/Dia)",
          "desc": "Liberta 1 criatura a 18 m de todos os pactos e vínculos sobre sua alma."
        }
      ],
      "bonusActions": [
        {
          "name": "Guardião Espiritual (3/Dia)",
          "desc": "Protege 1 alvo por 1 h (+11 PV temp., Celestiais/Corruptores/Mortos-Vivos têm Desv. contra ele, imune a Enfeitiçado/Amedrontado/possessão e não pode virar Morto-Vivo por 1 ano)."
        }
      ],
      "lore": "Anjo guia de almas que desce aos Planos Inferiores disfarçado de corruptor para resgatar fiéis e anular contratos infernais."
    },
    {
      "id": "tob3_animated_quartet",
      "source": "ToB3",
      "priority": 6,
      "name": "Quarteto Animado",
      "en": "Animated Quartet",
      "size": "Grande",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 17,
        "INT": 3,
        "SAB": 5,
        "CAR": 18
      },
      "skills": {
        "Atuação": 8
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
        "Petrificado",
        "Cego",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Harmonia a Quatro Vozes / Suscetibilidade Antimagia",
          "desc": "Cada golpe de 25+ dano derruba 1 instrumento reduzindo 1 dado dos ataques; vulnerável a antimagia/Dissipar Magia."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Arranjo Musical e faz duas Claves Problemáticas ou duas Notas Orquestrais."
        },
        {
          "name": "Clave Problemática",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (4d4 + 3) Concussão (-1d4 por instrumento caído)."
        },
        {
          "name": "Nota Orquestral",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "4d6+4",
          "dmgType": "Trovão",
          "desc": "Acerto: 18 (4d6 + 4) Trovão (-1d6 por instrumento caído)."
        },
        {
          "name": "Arranjo Musical",
          "save": "CD 14",
          "desc": "Raio 9 m: Canto Fúnebre (TR SAB CD 14 ou Amedrontado 1 turno), Abertura Opressiva (TR FOR CD 14 ou Caído) ou Sonata Sediciosa (TR CAR CD 14 ou Enfeitiçado 1 min sem atacar nem ajudar)."
        }
      ],
      "lore": "Quatro instrumentos encantados que atuam em perfeita harmonia militar ou cortesã."
    },
    {
      "id": "tob3_asp_vine",
      "source": "ToB3",
      "priority": 6,
      "name": "Vinha-Áspide",
      "en": "Asp Vine",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 1,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 12,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Deserto",
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece um emaranhado comum de vinhas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz quatro ataques de Vinha."
        },
        {
          "name": "Vinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "save": "CON CD 14",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante + 5 (2d4) Veneno, Agarrado (CD 14, máx. 4) e Contido; TR CON CD 14 ou Envenenado 1 min (repete TR/rodada agarrado ou +5 [2d4] Veneno)."
        }
      ],
      "lore": "Trepadeira de folhas em coração e espinhos como presas de serpente, cujos ramos secos servem de chicotes venenosos (+1d4 Veneno por 1 semana)."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_crystallite",
      "source": "ToB3",
      "priority": 6,
      "name": "Cristalita",
      "en": "Crystallite",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": -1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 8,
        "CON": 14,
        "INT": 17,
        "SAB": 11,
        "CAR": 9
      },
      "skills": {
        "Percepção": 2,
        "Medicina": 2,
        "Natureza": 5
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Gigante",
      "habitats": [
        "Subterrâneo",
        "Montanha"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa / Forma Final",
          "desc": "Imóvel parece geodo gigante; ao morrer vira objeto cristalino Grande (CA 17, 45 PV)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Membros de Cristal (pode trocar um por Biomineralizar)."
        },
        {
          "name": "Membro de Cristal",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante, empalando/Agarrando Médio ou menor (CD 14; escapar causa 9 [2d8] Cortante; 2 membros)."
        },
        {
          "name": "Biomineralizar",
          "save": "CON CD 14",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Alvo agarrado: TR CON CD 14 ou 14 (4d6) Necrótico (metade em sucesso) reduzindo PV máx. e curando o cristalita igualmente."
        }
      ],
      "reactions": [
        {
          "name": "Calcificar",
          "desc": "Ao sofrer 5+ dano, pode reduzir seus PV máx. igualmente até descanso longo para ganhar +1 CA cumulativo (máx. CA 20)."
        }
      ],
      "lore": "Primo contemplativo dos gigantes da pedra coberto por leques de cristais vivos que petrifica totalmente em cristal ao morrer."
    },
    {
      "id": "tob3_chroma_lizard",
      "source": "ToB3",
      "priority": 6,
      "name": "Lagarto-Cromo",
      "en": "Chroma Lizard",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "resistances": [
        "Radiante"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Escamas Espelhadas / Reflexo Radiante / Tímido ao Espelho",
          "desc": "Sob luz plena, ataques visuais contra ele têm Desv.; devolve metade do dano Radiante recebido ao atacante; ver-se num espelho em 9 m sob luz plena o deixa Cego até próx. turno."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Exibição Ofuscante e faz uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d10 + 3) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Exibição Ofuscante",
          "save": "CON CD 15",
          "desc": "Fora da escuridão, quem o vê faz TR CON CD 15 (Vant. em meia-luz) ou Cego até fim do próx. turno."
        }
      ],
      "lore": "Lagarto de savana coberto de escamas espelhadas que reflete dano radiante, mas fecha os olhos reflexivamente diante de espelhos."
    },
    {
      "id": "tob3_dire_pangolin",
      "source": "ToB3",
      "priority": 6,
      "name": "Pangolim Atroz",
      "en": "Dire Pangolin",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 16,
      "hp": 82,
      "hpFormula": "11d10 + 22",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 15,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição e Olfato Aguçados",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou olfato."
        },
        {
          "name": "Escamas Afiadas",
          "desc": "Tocar/acertar corpo a corpo a 1,5 m causa 4 (1d8) Cortante."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e um Golpe de Cauda."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Golpe de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "save": "FOR CD 14",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante; TR FOR CD 14 ou Caído."
        },
        {
          "name": "Encolher",
          "desc": "Vira bola blindada (res. Conc./Perf./Cort., imune a Caído, sem atacar/escalar; sai como Ação Bônus)."
        }
      ],
      "lore": "Pangolim do tamanho de um boi de escamas cortantes que embosca insetos gigantes do alto das árvores."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_angler_dwarf",
      "source": "ToB3",
      "priority": 6,
      "name": "Anão Pescador",
      "en": "Angler Dwarf",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 0,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 15,
        "INT": 9,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem Subterrânea",
          "desc": "Vantagem em Furtividade em rochas subterrâneas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Mordida e usa Farol Ofuscante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (4d6 + 3) Perfurante."
        },
        {
          "name": "Luz Atraente",
          "save": "SAB CD 14",
          "desc": "Isca frontal brilha (Ação Bônus apaga): quem a vê em 27 m faz TR SAB CD 14 ou Enfeitiçado/Incapacitado marchando até ele (imune 24h após passar)."
        },
        {
          "name": "Farol Ofuscante",
          "save": "DES CD 14",
          "dmg": "2d8",
          "dmgType": "Radiante",
          "desc": "Não-anões pescadores em 6 m: TR DES CD 14 ou 9 (2d8) Radiante e Cego 1 turno (metade sem cegar)."
        }
      ],
      "lore": "Anão subterrâneo degenerado com bocarra de adagas e um elemental luminoso simbiótico pendurado na testa como isca."
    },
    {
      "id": "tob3_giant_walking_stick",
      "source": "ToB3",
      "priority": 6,
      "name": "Bicho-Pau Gigante",
      "en": "Giant Walking Stick",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 76,
      "hpFormula": "9d10 + 27",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 12,
        "fly": 4.5
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 4
      },
      "resistances": [
        "Concussão",
        "Perfurante"
      ],
      "senses": "Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Camuflagem Florestal / Investida",
          "desc": "Imóvel parece galho/árvore; Vantagem em Furtividade na mata; Investida 6 m+ amplia Cabeçada."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Espinhos, ou uma Cabeçada e um Espinho."
        },
        {
          "name": "Cabeçada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d10 + 3) Concussão (após Investida 6 m+: TR FOR CD 13 ou Caído, Espinho bônus)."
        },
        {
          "name": "Espinho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante mais 7 (2d6) Veneno."
        },
        {
          "name": "Queda de Tronco (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "6d6",
          "dmgType": "Concussão",
          "desc": "De ≥4,5 m de altura cai em espaço a 6 m: ocupantes fazem TR DES CD 13 ou 21 (6d6) Concussão e Caídos (raio 3 m: TR DES CD 13 ou 10 [3d6] e Caído)."
        }
      ],
      "bonusActions": [
        {
          "name": "Exibição Assustadora",
          "save": "INT CD 13",
          "desc": "Raio 1,5 m faz TR INT CD 13 ou Incapacitado 1 turno; depois voa 4,5 m sem oportunidades."
        }
      ],
      "lore": "Inseto herbívoro colossal coberto de musgos que se confunde com árvores caídas e assusta predadores antes de escapar voando."
    },
    {
      "id": "tob3_cactus_drake",
      "source": "ToB3",
      "priority": 6,
      "name": "Draco Cacto",
      "en": "Cactus Drake",
      "size": "Médio",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "4",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 16,
        "INT": 9,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Natureza": 1,
        "Sobrevivência": 3
      },
      "resistances": [
        "Fogo",
        "Elétrico"
      ],
      "conditionImmunities": [
        "Paralisado",
        "Inconsciente"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 9 m; Percepção passiva 11",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa / Regeneração / Corpo Espinhoso / Oferenda de Polpa",
          "desc": "Imóvel parece cacto; regenera 5 PV/turno (Frio/Veneno trava); tocar/acertar a 1,5 m exige TR DES CD 13 ou 4 (1d8) Perf.; corta polpa com 1 L de água + 1 refeição."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante."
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
          "name": "Rajada de Espinhos (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d8",
          "dmgType": "Perfurante",
          "desc": "Raio 6 m: TR DES CD 13 ou 18 (4d8) Perfurante (falha por 5+: -3 m desl. até ação; metade em sucesso); perde Corpo Espinhoso 1 turno."
        }
      ],
      "lore": "Draco benigno meio planta que orienta viajantes perdidos no deserto e chega a doar polpa hidratante da própria carne."
    },
    {
      "id": "tob3_gnyan",
      "source": "ToB3",
      "priority": 6,
      "name": "Gnyan",
      "en": "Gnyan",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "4",
      "ac": 14,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 4,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 19,
        "CON": 15,
        "INT": 12,
        "SAB": 16,
        "CAR": 18
      },
      "saves": {
        "DES": 6,
        "CON": 4
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 6,
        "Sobrevivência": 5
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "immunities": [
        "Frio",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Esperança / Leite Glorioso / Passo na Neve / Bote",
          "desc": "Aliados em 9 m têm Vantagem contra Amedrontado; produz leite curativo (7 [2d6] PV e -2 exaustão, cap 20 PV/4 exaustões por descanso); sem rastros e Vant. Furtividade na neve."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante mais 3 (1d6) Frio."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "extraDmg": "1d6 Frio",
          "desc": "Acerto: 9 (2d4 + 4) Cortante + 3 (1d6) Frio (após Bote 6 m+: TR FOR CD 13 ou Caído, Mordida bônus)."
        },
        {
          "name": "Rugido de Avalanche (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "6d6",
          "dmgType": "Frio",
          "desc": "Cone 9 m: TR DES CD 13 ou 21 (6d6) Frio e Contido 1 turno (metade sem conter)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Nevado",
          "desc": "Teleporta-se até 9 m entre espaços com neve."
        }
      ],
      "lore": "Leão elemental de neve e turquesa protetor de peregrinos nas montanhas cujo leite mágico cura feridas e exaustão."
    },
    {
      "id": "tob3_duskwilt",
      "source": "ToB3",
      "priority": 6,
      "name": "Murcha-Crepúsculo",
      "en": "Duskwilt",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 97,
      "hpFormula": "15d6 + 45",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 18,
        "CON": 16,
        "INT": 10,
        "SAB": 13,
        "CAR": 14
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 6
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Entende Comum e Subcomum (não fala), Telepatia 36 m (fungos)",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Absorção de Luz",
          "desc": "Em 18 m, luz plena vira meia-luz e meia-luz vira escuridão."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Pancadas ou três Raios Sombrios."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 6 (1d4 + 4) Concussão mais 3 (1d6) Necrótico."
        },
        {
          "name": "Raio Sombrio",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "2d6+2",
          "dmgType": "Necrótico",
          "desc": "Acerto: 9 (2d6 + 2) Necrótico."
        },
        {
          "name": "Esporos Necrotizantes (3/Dia)",
          "save": "CON CD 14",
          "dmg": "6d4",
          "dmgType": "Veneno",
          "desc": "Seres vivos em 4,5 m: TR CON CD 14 ou 15 (6d4) Veneno e Envenenado 1 min (metade sem envenenar); Mortos-Vivos em 4,5 m ganham 7 (2d6) PV temp."
        }
      ],
      "lore": "Cogumelo azul-escuro parente dos miconídeos que absorve luz em 18 m e frequentemente auxilia patrulhas de carniçais e darakhul."
    },
    {
      "id": "tob3_dust_grazer",
      "source": "ToB3",
      "priority": 6,
      "name": "Pastador de Poeira",
      "en": "Dust Grazer",
      "size": "Grande",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 12,
      "hp": 105,
      "hpFormula": "10d10 + 50",
      "initBonus": -2,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 7,
        "CON": 20,
        "INT": 2,
        "SAB": 7,
        "CAR": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Esporos Mortais",
          "desc": "Ao morrer explode em 6 m: TR CON CD 14 ou 14 (4d6) Veneno e doença (Envenenado, só cura mágica, TR CON CD 14/24 h ou -7 [2d6] PV máx.; morto ergue novo Pastador em 2 dias)."
        }
      ],
      "actions": [
        {
          "name": "Gavinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "4,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 11 (2d6 + 4) Concussão + 7 (2d6) Ácido e Agarrado (CD 14; máx. 1)."
        },
        {
          "name": "Absorver",
          "desc": "Gavinha em Médio/menor agarrado o absorve (Cego, Contido, 7 [2d6] Ácido/turno; 10+ dano interno: TR CON CD 15 ou expele; Desv. contra Esporos Mortais se morrer dentro)."
        }
      ],
      "lore": "Massa flutuante de carne e fungos nascida de ermos arcanos que devora toda matéria orgânica e infecta vítimas com esporos ao morrer."
    },
    {
      "id": "tob3_thursir_hearth_priestess",
      "source": "ToB3",
      "priority": 6,
      "name": "Sacerdotisa da Lareira Thursir",
      "en": "Thursir Hearth Priestess",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 17,
        "INT": 11,
        "SAB": 16,
        "CAR": 14
      },
      "saves": {
        "SAB": 5,
        "CAR": 4
      },
      "skills": {
        "Arcanismo": 4,
        "Persuasão": 4,
        "Religião": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Anão, Gigante",
      "habitats": [
        "Ártico",
        "Montanha"
      ],
      "treasure": "Relíquias",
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
          "name": "Proteger a Lareira",
          "desc": "Quando atingida por arma, até 2 aliados a 18 m podem mover seu desl. até ela como Reação."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Bênção da Lareira e faz dois Cajados Rúnicos."
        },
        {
          "name": "Cajado Rúnico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Fogo",
          "desc": "Acerto: 10 (2d6 + 3) Concussão mais 4 (1d8) Fogo."
        },
        {
          "name": "Bênção da Lareira",
          "desc": "Aliado a 9 m (1 turno): Queima (+3 [1d6] Fogo na arma); Conforto (encerra Enfeitiçado/Amedrontado + 5 [1d10] PV temp.); ou Proteção (+2 CA e armadura imune a Esquentar Metal/ferrugem)."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13. À vontade: Consertar, Estabilizar, Taumaturgia. 3/dia cada: Curar Ferimentos, Esquentar Metal. 1/dia: Velocidade."
        }
      ],
      "lore": "Conselheira clériga dos clãs thursir que abençoa forjas e guerreiros antes da batalha."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_pesta_hag",
      "source": "ToB3",
      "priority": 6,
      "name": "Bruxa da Peste",
      "en": "Pesta Hag",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 17,
      "hp": 105,
      "hpFormula": "14d8 + 42",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 16,
        "INT": 13,
        "SAB": 17,
        "CAR": 15
      },
      "saves": {
        "FOR": 5,
        "SAB": 5
      },
      "skills": {
        "Intimidação": 4,
        "Medicina": 5,
        "Percepção": 5,
        "Furtividade": 4
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Gigante, Silvestre",
      "habitats": [
        "Urbano",
        "Pântano",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sentido de Doença / Aura de Pestilência / Portadora",
          "desc": "Detecta doentes/envenenados em 18 m (1,5 km direção); início do turno em 3 m causa 4 (1d8) Veneno (>1 min: TR CON CD 13 ou doença); imune a doenças."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Ancinhos Pestilentos ou dois Raios Venenosos."
        },
        {
          "name": "Ancinho Pestilento",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante + 5 (2d4) Necrótico; TR CON CD 13 ou reduz PV máx. pelo Necrótico e contrai doença à escolha (CD 13)."
        },
        {
          "name": "Raio Venenoso",
          "atkType": "Mágico à Distância",
          "atkBonus": 5,
          "range": "36 m",
          "dmg": "2d8+3",
          "dmgType": "Veneno",
          "desc": "Acerto: 12 (2d8 + 3) Veneno."
        },
        {
          "name": "Toque Curativo (3/Dia)",
          "desc": "Cura 10 (2d8 + 1) PV e remove doenças/venenos de um alvo tocado."
        },
        {
          "name": "Invocar Ratos da Praga (1/Dia)",
          "desc": "Convoca 1d3 Enxames de Ratos portadores de praga (TR CON CD 10 ou só cura mágica e -3 [1d6] PV máx./24 h) por 1 h."
        }
      ],
      "lore": "Personificação caprichosa das epidemias com ancinho de madeira que tanto espalha navios fantasmas quanto cura doentes por uma simples pera."
    },
    {
      "id": "tob3_moonless_hunter",
      "source": "ToB3",
      "priority": 6,
      "name": "Caçador sem Lua",
      "en": "Moonless Hunter",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 18,
        "CON": 16,
        "INT": 11,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "DES": 6,
        "CON": 5
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 4,
        "Furtividade": 8
      },
      "resistances": [
        "Necrótico",
        "Concussão/Perfurante/Cortante não mágicos (exceto prata)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre, Telepatia 9 m",
      "habitats": [
        "Costa",
        "Urbano"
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
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Origens Mortais / Salto de Pesadelo",
          "desc": "Afetado por expulsão e água benta como Morto-Vivo; gasta metade do desl. para teleportar 1,5 km entre 2 adormecidos (cada um faz TR SAB CD 14 ou +1 exaustão; falha por 5+: loucura longa)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Usa Abraço Salgado (se agarrando alguém) e faz duas Garras, ou uma Mordida e uma Garra."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante e Agarrado (CD 14; 2 garras)."
        },
        {
          "name": "Abraço Salgado",
          "save": "CON CD 14",
          "desc": "Alvo agarrado: TR CON CD 14 ou pulmões enchem de água do mar e começa a sufocar."
        },
        {
          "name": "Terrores Sussurrados (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "4d8",
          "dmgType": "Psíquico",
          "desc": "Até 3 alvos a 18 m: TR SAB CD 14 ou 18 (4d8) Psíquico e Amedrontado 1 turno (falha por 5+: loucura de curto prazo; metade sem condição)."
        }
      ],
      "lore": "Horror feérico encharcado nascido de afogados malignos que salta entre sonhos de adormecidos em estradas costeiras."
    },
    {
      "id": "tob3_mindshard",
      "source": "ToB3",
      "priority": 6,
      "name": "Estilhaço Mental",
      "en": "Mindshard",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 81,
      "hpFormula": "18d6 + 18",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 15,
        "CAR": 19
      },
      "saves": {
        "CON": 3,
        "INT": 2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Dialeto Obscuro, Telepatia 18 m",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura Sanguessuga Mental / Translúcido",
          "desc": "Enfeitiçados em 4,5 m sofrem 7 (2d6) Psíquico/turno; invisível a >18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Feixe de Luz Refratada."
        },
        {
          "name": "Feixe de Luz Refratada",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "2d6+3",
          "dmgType": "Radiante",
          "desc": "Acerto: 10 (2d6 + 3) Radiante."
        },
        {
          "name": "Construção Luminosa (Recarga 5–6)",
          "save": "SAB CD 14",
          "dmg": "4d6",
          "dmgType": "Psíquico",
          "desc": "Raio 6 m a 18 m: TR SAB CD 14 ou 14 (4d6) Psíquico, Enfeitiçado e Incapacitado 1 min (metade sem condição)."
        },
        {
          "name": "Refratar Mente (1/Dia)",
          "desc": "Absorve Humanoide (INT ≥5) a 0 PV matando-o e gerando 2d4 Cultistas aliados idênticos à vítima (cada um incuba um novo estilhaço após meses)."
        }
      ],
      "reactions": [
        {
          "name": "Defesa Cativante",
          "save": "CAR CD 14",
          "desc": "Atacante a 9 m que o acerte faz TR CAR CD 14 ou fica Enfeitiçado 1 turno."
        }
      ],
      "lore": "Prisma cristalino parasita das pradarias que refrata vítimas em duplicatas emocionais parciais para se reproduzir nas cidades."
    },
    {
      "id": "tob3_lobe_lemur",
      "source": "ToB3",
      "priority": 6,
      "name": "Lêmure-Lobo",
      "en": "Lobe Lemur",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 93,
      "hpFormula": "17d6 + 34",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "swim": 9,
        "climb": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 15,
        "INT": 5,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 3,
        "Furtividade": 8,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Perigo do Alto / Salto Parado / Camuflagem no Pântano",
          "desc": "Saltar ≥3 m de posição elevada dá Vantagem no próx. ataque; salta 9 m/4,5 m; Vantagem em Furtividade no pântano."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Arranhões de Garra, ou uma Trava Facial e dois Arranhões de Garra."
        },
        {
          "name": "Arranhão de Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 9 (2d4 + 4) Cortante."
        },
        {
          "name": "Trava Facial",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (2d4 + 4) Perfurante e agarra a cabeça do alvo (Vant. ataques contra ele; novo acerto de Trava Facial deixa Cego 1 turno; ação FOR CD 14 solta)."
        }
      ],
      "lore": "Lêmure noturno de pântanos florestados que decora o ninho com crânios e salta das copas para arrancar olhos e devorar cérebros."
    },
    {
      "id": "tob3_jubjub_bird",
      "source": "ToB3",
      "priority": 6,
      "name": "Pássaro Jubjub",
      "en": "Jubjub Bird",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 91,
      "hpFormula": "14d10 + 14",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 13,
        "INT": 3,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Intimidação": 3
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Grito Estridente / Teimoso / Imprevisível",
          "desc": "Vantagem em Intimidação e contra Enfeitiçado; Desv. em Lidar com Animais e ataques de oportunidade contra ele."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Mordida e uma Constrição."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante + 7 (2d6) Veneno; TR CON CD 13 ou Envenenado 1 min."
        },
        {
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d10+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d10 + 3) Concussão, Agarrado (CD 13) e Contido (máx. 1)."
        }
      ],
      "reactions": [
        {
          "name": "Resposta Apaixonada",
          "desc": "Quando alguém a 3 m erra um ataque contra ele, faz uma Mordida."
        }
      ],
      "lore": "Ave vistosa de cauda de serpente extremamente territorial e gritona cujos ovos do tamanho de melancias são iguarias raríssimas."
    },
    {
      "id": "tob3_monkeys_bane_vine",
      "source": "ToB3",
      "priority": 6,
      "name": "Vinha Ruína-dos-Macacos",
      "en": "Monkey's Bane Vine",
      "size": "Grande",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 119,
      "hpFormula": "14d10 + 42",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 16,
        "INT": 1,
        "SAB": 13,
        "CAR": 1
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Frio",
        "Fogo"
      ],
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Exaustão",
        "Caído"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aparência Falsa",
          "desc": "Imóvel parece uma trepadeira comum."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Gavinha."
        },
        {
          "name": "Gavinha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "6 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão; Grande/menor fica Agarrado (CD 14), Contido e sofre 7 (2d6) Concussão/turno (2 gavinhas)."
        }
      ],
      "lore": "Trepadeira carnívora de frutas alaranjadas doces irresistíveis para macacos (colhidas para produzir caro conhaque ruína-de-macaco)."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_relentless_hound",
      "source": "ToB3",
      "priority": 6,
      "name": "Cão Implacável",
      "en": "Relentless Hound",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 12,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 15,
        "INT": 4,
        "SAB": 11,
        "CAR": 6
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "resistances": [
        "Ácido",
        "Fogo",
        "Elétrico",
        "Trovão",
        "Concussão/Perfurante/Cortante não mágicos"
      ],
      "immunities": [
        "Frio",
        "Necrótico",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Bom Garoto / Movimento Incorpóreo",
          "desc": "Oferecer comida/carinho (ação) exige TR SAB CD 12 ou Enfeitiçado 1 h (Desv. contra Comando); atravessa objetos (5 [1d10] Energia dentro)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas Espectrais (acertar ambas no mesmo alvo: TR CON CD 13 ou +10 [3d6] Necrótico reduzindo PV máx.)."
        },
        {
          "name": "Mordida Espectral",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 10 (2d6 + 3) Necrótico."
        }
      ],
      "reactions": [
        {
          "name": "Multiplicar (3/Dia)",
          "desc": "Ao sofrer dano abaixo da metade dos PV, gera 1 Sombra sem fraqueza solar que vira novo Cão Implacável após descanso longo."
        }
      ],
      "lore": "Espírito de cão abusado e abandonado à morte que se multiplica em sombras ao ser ferido, mas pode ser acalmado com comida e palavras gentis."
    },
    {
      "id": "tob3_niya_atha_sorcerer",
      "source": "ToB3",
      "priority": 6,
      "name": "Feiticeiro Niya-Atha",
      "en": "Niya-Atha Sorcerer",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 13,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 16,
        "CON": 13,
        "INT": 12,
        "SAB": 10,
        "CAR": 18
      },
      "saves": {
        "INT": 3,
        "SAB": 2
      },
      "skills": {
        "Arcanismo": 3,
        "Percepção": 2,
        "Religião": 3
      },
      "resistances": [
        "Frio"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Fúria Gélida / Reduzir",
          "desc": "Enquanto aumentado perde Frio bônus e Iceberg, mas CA sobe para 16."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz três Cetros ou dois Estilhaços de Gelo."
        },
        {
          "name": "Cetro",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "extraDmg": "1d8 Frio",
          "desc": "Acerto: 4 (1d6 + 1) Concussão + 4 (1d8) Frio (ou 8 [2d6 + 1] Concussão sem Frio se aumentado)."
        },
        {
          "name": "Estilhaço de Gelo",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18/72 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "extraDmg": "2d8 Frio",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante mais 9 (2d8) Frio."
        },
        {
          "name": "Invocar Iceberg (Recarga 5–6, Não Aumentado)",
          "save": "DES CD 14",
          "dmg": "2d10+2d6",
          "dmgType": "Frio",
          "desc": "Raio 6 m a 36 m: TR DES CD 14 ou 11 (2d10) Concussão + 7 (2d6) Frio e Contido 1 turno (metade sem conter)."
        }
      ],
      "bonusActions": [
        {
          "name": "Aumentar",
          "desc": "Vira Grande (dobra dados de arma, Vantagem em testes/TR FOR, CA 16)."
        }
      ],
      "lore": "Feiticeiro gélido venerado como presságio de boa sorte entre os clãs niya-atha que troca poder ofensivo por carapaça de gelo ao crescer."
    },
    {
      "id": "tob3_leavesrot_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Folhapodre",
      "en": "Leavesrot Ooze",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 8,
      "hp": 105,
      "hpFormula": "14d10 + 28",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 17,
        "DES": 7,
        "CON": 15,
        "INT": 1,
        "SAB": 8,
        "CAR": 1
      },
      "immunities": [
        "Ácido",
        "Concussão",
        "Frio"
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
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Aparência Falsa / Folhas Podres",
          "desc": "Passa por 2,5 cm; imóvel parece monte de folhas; golpe corpo a corpo a 1,5 m exige TR CON CD 13 em 1,5 m ou Envenenado 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "3d8 Ácido",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 13 (3d8) Ácido, Agarrado (CD 13) e Contido (acertos automáticos; máx. 1)."
        },
        {
          "name": "Liberar Esporos (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "4d6",
          "dmgType": "Veneno",
          "desc": "Raio 6 m: TR CON CD 13 ou 14 (4d6) Veneno e sufocando (metade sem sufocar)."
        }
      ],
      "lore": "Pilha ambulante de folhas de outono coberta de mofo ácido que embosca viajantes e hiberna após devorar sete presas num mês."
    },
    {
      "id": "tob3_sinkhole_ooze",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Sumidouro",
      "en": "Sinkhole Ooze",
      "size": "Imenso",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 7,
      "hp": 108,
      "hpFormula": "8d20 + 24",
      "initBonus": -3,
      "speed": {
        "walk": 6,
        "burrow": 12,
        "climb": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 5,
        "CON": 16,
        "INT": 3,
        "SAB": 6,
        "CAR": 1
      },
      "saves": {
        "FOR": 6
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
      "senses": "Percepção às Cegas 36 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo / Forma Cilíndrica Oca / Aparência Limosa",
          "desc": "Esticado num poço (até 7,5 m raio/altura), todo o interior fica ao alcance e parece parede molhada."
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
          "atkBonus": 6,
          "reach": "4,5 m",
          "dmg": "1d10+4",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "desc": "Acerto: 9 (1d10 + 4) Concussão + 3 (1d6) Ácido, Agarrado (CD 14), Contido e 3 (1d6) Ácido/turno (até 6 gavinhas, cada uma CA 10, 10 PV)."
        }
      ],
      "bonusActions": [
        {
          "name": "Esticar Corpo",
          "desc": "Estica-se ao redor das paredes de um fosso/poço ou recolhe-se."
        }
      ],
      "reactions": [
        {
          "name": "Colher (Esticado)",
          "save": "DES CD 14",
          "desc": "Quando criaturas caem no poço, tenta agarrar até 2 (TR DES CD 14 ou Agarrado em Pseudópode)."
        }
      ],
      "lore": "Limo translúcido que forra as paredes internas de poços e dolinas para apanhar vítimas em queda livre com seis tentáculos."
    },
    {
      "id": "tob3_alleybasher_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro Quebra-Becos",
      "en": "Alleybasher Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 85,
      "hpFormula": "10d10 + 30",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 16,
        "INT": 8,
        "SAB": 7,
        "CAR": 7
      },
      "skills": {
        "Intimidação": 6,
        "Prestidigitação": 3,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Gigante",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Trabalho para o Chefe (3/Dia)",
          "desc": "A até 9 m de seu superior, pode usar o modificador de INT/SAB/CAR dele em salvaguardas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois Punhos (acertar ambos em Médio/menor: TR FOR CD 13 ou Caído) ou três Arremessar Tijolo."
        },
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 4) Concussão."
        },
        {
          "name": "Arremessar Tijolo",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 9 (2d4 + 4) Concussão."
        },
        {
          "name": "Punhado de Pedras e Areia (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Cone 4,5 m: TR DES CD 13 ou 14 (4d6) Concussão e Cego 1 turno (metade sem cegar)."
        }
      ],
      "reactions": [
        {
          "name": "Repulsa Intimidadora",
          "desc": "Faz Intimidação (FOR +6) contra um ataque a 9 m; se ≥ ataque, atacante re-rola e fica com o menor."
        }
      ],
      "lore": "Capanga ogro urbano de soco-inglês e couro cravejado contratado por guildas de ladrões que toma emprestado o bônus mental do chefe."
    },
    {
      "id": "tob3_rainforest_ogre",
      "source": "ToB3",
      "priority": 6,
      "name": "Ogro da Selva",
      "en": "Rainforest Ogre",
      "size": "Grande",
      "type": "Gigante",
      "tag": "Metamorfo",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 90,
      "hpFormula": "12d10 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 19,
        "DES": 12,
        "CON": 14,
        "INT": 7,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Ancestralidade Feérica / Falar com Feras",
          "desc": "Vantagem contra Enfeitiçado, imune a sono mágico; fala com bestas."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lanças (ou Presas) e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d10+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 9 (1d10 + 4) Perfurante e ganha 5 (2d4) PV temp."
        },
        {
          "name": "Lança (Ogro)",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "3 m",
          "range": "6/18 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) ou 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Presa (Javali)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante (após Investida 6 m+: TR FOR CD 14 ou Caído, Mordida bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mudar Forma",
          "desc": "Alterna entre ogro Grande e javali Grande."
        }
      ],
      "lore": "Antigo guarda-costas feérico banido às selvas tropicais que cria javalis gigantes e se transforma em javali para investir contra aldeias."
    },
    {
      "id": "tob3_quagga",
      "source": "ToB3",
      "priority": 6,
      "name": "Quagga",
      "en": "Quagga",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 4,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 15,
        "DES": 18,
        "CON": 14,
        "INT": 9,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 5,
        "Sobrevivência": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Visão e Olfato Aguçados / Dançarino das Facas / Investida",
          "desc": "Vantagem em Percepção visual/olfativa; não provoca oportunidades de quem acertou com Lâmina Gêmea."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lâminas Gêmeas e um Cascos, ou quatro Azagaias."
        },
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (2d4 + 2) Concussão."
        },
        {
          "name": "Azagaia",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Lâmina Gêmea",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante (sem oportunidades do alvo ao sair; após Investida 6 m+: TR FOR CD 14 ou Caído, Cascos bônus)."
        }
      ],
      "bonusActions": [
        {
          "name": "Surto de Guerra",
          "desc": "Ao reduzir criatura a 0 PV corpo a corpo, move 7,5 m e faz uma Lâmina Gêmea."
        }
      ],
      "lore": "Centauro-zebra nômade e orgulhoso das savanas (detesta o termo 'zebratauro') que defende rotas migratórias ancestrais."
    },
    {
      "id": "tob3_soil_snake",
      "source": "ToB3",
      "priority": 6,
      "name": "Serpente de Solo",
      "en": "Soil Snake",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 115,
      "hpFormula": "11d12 + 44",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "burrow": 12
      },
      "attrs": {
        "FOR": 21,
        "DES": 10,
        "CON": 18,
        "INT": 6,
        "SAB": 10,
        "CAR": 5
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 2
      },
      "resistances": [
        "Fogo"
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
        "Caído"
      ],
      "senses": "Visão no Escuro 18 m, Sentido Sísmico 18 m; Percepção passiva 12",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem nas Planícies",
          "desc": "Vantagem em Furtividade na pradaria."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e um Chicote de Cauda."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d8+5",
          "dmgType": "Perfurante",
          "desc": "Acerto: 14 (2d8 + 5) Perfurante."
        },
        {
          "name": "Chicote de Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "3 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        },
        {
          "name": "Investida Engolidora",
          "save": "DES CD 14",
          "dmg": "4d6",
          "dmgType": "Concussão",
          "desc": "Avança 9 m atravessando Médios/menores: TR DES CD 14 ou 14 (4d6) Concussão e soterrado (Contido, sem ar; ação FOR CD 14 solta; metade sem soterrar)."
        },
        {
          "name": "Jato de Terra (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "4d8",
          "dmgType": "Concussão",
          "desc": "Cone 9 m: TR DES CD 14 ou 18 (4d8) Concussão e Caído (metade sem cair)."
        }
      ],
      "lore": "Constructo de couro ignífugo e bronze criado por druidas e magos para abrir aceiros, apagar incêndios florestais e enterrar incendiários."
    },
    {
      "id": "tob3_slithy_tove",
      "source": "ToB3",
      "priority": 6,
      "name": "Tove Escorregadio",
      "en": "Slithy Tove",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 15,
      "hp": 91,
      "hpFormula": "14d6 + 42",
      "initBonus": 5,
      "speed": {
        "walk": 12,
        "burrow": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 20,
        "CON": 16,
        "INT": 5,
        "SAB": 14,
        "CAR": 9
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "conditionImmunities": [
        "Paralisado",
        "Envenenado",
        "Contido"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Distração",
          "desc": "Criatura (INT ≥5) iniciando turno a 1,5 m faz TR SAB CD 13 ou fica Incapacitada 1 turno (sucesso dá Vant. 24h)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras, ou uma Garra e uma Lambida."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "3d4+5",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (3d4 + 5) Cortante."
        },
        {
          "name": "Lambida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "4,5 m",
          "dmg": "1d8+5",
          "dmgType": "Concussão",
          "save": "FOR CD 13",
          "desc": "Acerto: 9 (1d8 + 5) Concussão; TR FOR CD 13 ou puxado 3 m."
        },
        {
          "name": "Almíscar da Descoordenação (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "3d6",
          "dmgType": "Veneno",
          "desc": "Cone 9 m: TR CON CD 13 ou 10 (3d6) Veneno e Envenenado 1 min (mover >1,5 m exige TR DES CD 13 ou cai Caído; metade sem envenenar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Passo Oculto",
          "desc": "Teleporta-se até 9 m e realiza Esconder-se."
        }
      ],
      "lore": "Tamanduá feérico branco de seis patas viciado em queijo que gira em círculos e solta almíscar alucinógeno."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_the_flesh",
      "source": "ToB3",
      "priority": 6,
      "name": "A Carne",
      "en": "The Flesh",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 14,
        "INT": 8,
        "SAB": 13,
        "CAR": 10
      },
      "skills": {
        "Enganação": 4,
        "Intuição": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Os idiomas que o hospedeiro conhecia em vida",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Amorfo (Forma Real) / Mimetismo / Regeneração",
          "desc": "Passa por 2,5 cm e escala/nada 9 m na forma real; imita voz (Intuição CD 14); regenera 5 PV/turno (Ácido/Fogo trava)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Pancadas ou dois Manipular Carne."
        },
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 11 (2d6 + 4) Concussão."
        },
        {
          "name": "Manipular Carne (Revela Forma Real)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "4d4+4",
          "dmgType": "Perfurante",
          "desc": "Mordida Múltipla (+6, 1,5 m: 14 [4d4 + 4] Perf., sem cura 1 turno); Tentáculo (+6, 3 m: 11 [2d6 + 4] Conc., Agarrado CD 13/Contido, máx. 2); ou Muco Ácido (+4, 18 m: 14 [4d6] Ácido + 7 [2d6] no próx. turno salvo Reação)."
        }
      ],
      "bonusActions": [
        {
          "name": "Assumir Forma",
          "desc": "Consome cadáver de Humanoide/Besta Médio ou menor a 1,5 m assumindo sua forma até usar Manipular Carne."
        }
      ],
      "lore": "Parasita infiltrador de olhos amarelados que devora cadáveres para assumir sua identidade antes de se rasgar em uma arma viva grotesca."
    },
    {
      "id": "tob3_oathrot_wraith",
      "source": "ToB3",
      "priority": 6,
      "name": "Aparição Quebra-Jura",
      "en": "Oathrot Wraith",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 15,
        "INT": 14,
        "SAB": 15,
        "CAR": 6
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
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Aura de Quebra de Juramento / Buscador de Votos",
          "desc": "Iniciar turno em 9 m exige TR CAR CD 13 ou amaldiçoado (Desv. concentração e não soma proficiência em testes/TR; imune 24h após passar); localiza clérigos/paladinos/celestiais em 18 m."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "4d8+2",
          "dmgType": "Necrótico",
          "save": "CON CD 13",
          "desc": "Acerto: 20 (4d8 + 2) Necrótico; TR CON CD 13 ou reduz PV máx. pelo dano."
        }
      ],
      "lore": "Alma acorrentada ao tomo espectral dos votos que traiu que caça clérigos e paladinos minando sua convicção e proficiência."
    },
    {
      "id": "tob3_atavist",
      "source": "ToB3",
      "priority": 6,
      "name": "Atavista",
      "en": "Atavist",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 14,
        "CON": 17,
        "INT": 13,
        "SAB": 7,
        "CAR": 9
      },
      "saves": {
        "SAB": 0
      },
      "skills": {
        "Arcanismo": 3,
        "Atletismo": 6,
        "Medicina": 2
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "senses": "Percepção passiva 8",
      "languages": "Quaisquer dois idiomas",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Fisiologia Maleável",
          "desc": "Início do turno escolhe: Visão no Escuro 9 m; escalada/voo/nado 9 m; Vant. Percepção audit./olfat.; ou espinhos ósseos causando 4 (1d8) Perf. a quem tocar/acertar a 1,5 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Lâminas de Queratina ou dois Estilhaços de Osso (acertar ambos no mesmo alvo: +7 [2d6] Perfurante)."
        },
        {
          "name": "Lâmina de Queratina",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 11 (2d6 + 4) Cortante."
        },
        {
          "name": "Estilhaço de Osso",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante."
        }
      ],
      "lore": "Cultista submetido a ritos de magia de sangue que remodela unhas em lâminas e ossos em projéteis."
    },
    {
      "id": "tob3_stone_eater_slime",
      "source": "ToB3",
      "priority": 6,
      "name": "Limo Come-Pedra",
      "en": "Stone-Eater Slime",
      "size": "Pequeno",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 12,
      "hp": 90,
      "hpFormula": "12d6 + 48",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 16,
        "DES": 11,
        "CON": 19,
        "INT": 1,
        "SAB": 6,
        "CAR": 3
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
        "Caído",
        "Petrificado"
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
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Amorfo",
          "desc": "Move-se por espaços de 2,5 cm sem espremer."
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
          "dmg": "2d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d6 Ácido",
          "save": "CON CD 14",
          "desc": "Acerto: 10 (2d6 + 3) Concussão + 3 (1d6) Ácido; TR CON CD 14 ou Petrificado 1 min."
        },
        {
          "name": "Dissolver Pedra",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Ácido",
          "desc": "Objeto de pedra/cristal a 1,5 m (destrói 15 cm curando 10 [3d6] PV, ou -1 CA/dano em equipamento de pedra); em Petrificado: TR CON CD 14 ou 21 (6d6) Ácido ignorando resistência, curando metade."
        }
      ],
      "lore": "Limo alaranjado odiado por medusas que ronda covis de basiliscos para petrificar e dissolver vítimas estatuadas."
    },
    {
      "id": "tob3_tripwire_patch",
      "source": "ToB3",
      "priority": 6,
      "name": "Moita de Tropeço",
      "en": "Tripwire Patch",
      "size": "Enorme",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 95,
      "hpFormula": "10d12 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "burrow": 6
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Caído"
      ],
      "senses": "Sentido Sísmico 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aparência Falsa / Morte Fértil",
          "desc": "Imóvel parece arbusto; abater criatura cria 6 m de terreno difícil e dobra colheitas em 3 km por 7 dias×ND."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Mordidas, ou uma Mordida e duas Vinhas de Tropeço."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante."
        },
        {
          "name": "Vinha de Tropeço",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "6 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Acerto: 7 (1d6 + 4) Concussão; TR FOR CD 14 ou Caído e puxado 4,5 m."
        }
      ],
      "reactions": [
        {
          "name": "Sem Escapatória",
          "desc": "Faz 1 Mordida quando criatura Caída a 1,5 m se levanta."
        }
      ],
      "lore": "Massa oculta de vinhas carnívoras que derruba viajantes para fertilizar magicamente as plantações num raio de 3 km após cada morte."
    },
    {
      "id": "tob3_gutter_troll",
      "source": "ToB3",
      "priority": 6,
      "name": "Troll de Sarjeta",
      "en": "Gutter Troll",
      "size": "Médio",
      "type": "Gigante",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 75,
      "hpFormula": "10d8 + 30",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 16,
        "CON": 16,
        "INT": 7,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Gigante",
      "habitats": [
        "Urbano",
        "Pântano"
      ],
      "treasure": "Individual",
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
          "name": "Suor Psicoativo / Regeneração",
          "desc": "Iniciar turno a 1,5 m exige TR CON CD 13 ou Envenenado 1 turno; regenera 10 PV/turno (Ácido/Fogo trava)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida (ou Língua Pegajosa) e duas Garras."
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
        },
        {
          "name": "Língua Pegajosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "6 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "save": "FOR CD 14",
          "desc": "Acerto: 7 (1d6 + 4) Concussão; TR FOR CD 14 ou puxado 4,5 m."
        }
      ],
      "lore": "Troll pequeno de cara de sapo e suor psicoativo nascido de sangue feérico do Rei Sapo que caça em esgotos e becos urbanos."
    },
    {
      "id": "tob3_veritigibbet",
      "source": "ToB3",
      "priority": 6,
      "name": "Veritigibbet",
      "en": "Veritigibbet",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 63,
      "hpFormula": "14d6 + 14",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 9,
        "DES": 19,
        "CON": 12,
        "INT": 14,
        "SAB": 11,
        "CAR": 19
      },
      "resistances": [
        "Concussão/Perfurante/Cortante não mágicos (exceto ferro frio)"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Mentiroso Fortíssimo / Ventríloquo",
          "desc": "Imune a silêncio e verdade forçada, reconhece mentiras; projeta voz a 18 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Réplica Ácida."
        },
        {
          "name": "Réplica Ácida",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "3d6+4",
          "dmgType": "Psíquico",
          "desc": "Acerto: 14 (3d6 + 4) Psíquico."
        },
        {
          "name": "Tagarelice",
          "save": "SAB CD 14",
          "desc": "Faz pergunta a alvo a 9 m: TR SAB CD 14 (sucesso causa 3 [1d6] Psíquico no veritigibbet; falha obriga responder a verdade completa ou sofrer Desv. em tudo por 1 h cumulativa)."
        },
        {
          "name": "Fuga Velada (1/Dia)",
          "desc": "Teleporta-se até 36 m ficando Invisível na chegada."
        }
      ],
      "reactions": [
        {
          "name": "Mentiroso, Mentiroso!",
          "save": "DES CD 14",
          "dmg": "1d6",
          "dmgType": "Fogo",
          "desc": "Quem mentir em 9 m faz TR DES CD 14 ou sofre 3 (1d6) Fogo e incendeia (+3 [1d6] Fogo/turno até ação)."
        }
      ],
      "lore": "Feérico fofoqueiro cabeçudo de asas nas têmporas usado como inquisidor nas cortes feéricas que põe fogo literalmente em quem mente perto dele."
    },
    {
      "id": "tob3_zilaq",
      "source": "ToB3",
      "priority": 6,
      "name": "Zilaq",
      "en": "Zilaq",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 82,
      "hpFormula": "15d4 + 45",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 16,
        "INT": 14,
        "SAB": 10,
        "CAR": 14
      },
      "saves": {
        "INT": 4,
        "CAR": 4
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4,
        "Atuação": 4
      },
      "immunities": [
        "Trovão"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Memória Eidética / Duas Cabeças",
          "desc": "Lembra tudo que lê/ouve (Vant. Arcanismo/História); Vant. Percepção e contra Cego/Enfeitiçado/Surdo/Amedrontado/Atordoado/Inconsciente."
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
          "reach": "1,5 m",
          "dmg": "2d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 7 (2d4 + 2) Perfurante."
        },
        {
          "name": "Guinchado Sônico (Recarga 5–6)",
          "save": "CON CD 13",
          "dmg": "6d6",
          "dmgType": "Trovão",
          "desc": "Raio 18 m: TR CON CD 13 ou 21 (6d6) Trovão (metade em sucesso)."
        },
        {
          "name": "Discurso Cativante (2/Dia)",
          "save": "SAB CD 13",
          "desc": "Raio 18 m: TR SAB CD 13 ou Enfeitiçado 1 min (fica hostil a outro enfeitiçado OU 50% de perder ação/turno)."
        },
        {
          "name": "Oratória Fantasmagórica (1/Dia)",
          "desc": "Cria ilusão semirreal de Besta/Monstruosidade/Planta ND ≤1 (sem habilidades de TR) por 1 h."
        }
      ],
      "lore": "Pequeno dragão púrpura bicéfalo apaixonado por bibliotecas e histórias — uma cabeça conversa enquanto a outra nunca para de ler."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_arcanaphage",
      "source": "CC",
      "priority": 7,
      "name": "Arcanófago",
      "en": "Arcanaphage",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 67,
      "hpFormula": "9d8 + 27",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 16,
        "INT": 2,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2
      },
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado",
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Plano Astral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Imunidade Mágica / Ingerir Magia / Fome e Descarga Arcana",
          "desc": "Imune a dano de magias (Vant. outros efeitos); concentrados em 9 m fazem TR CON CD 14 ou perdem magia (+1 Alimentação, máx. 8, cura 2×círculo); ao morrer explode em 1,5 m/Alimentação (TR DES CD 14 ou 1d6 Energia/Alimentação + zona 7 [2d6] Energia/turno por 1 min)."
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
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Voraz",
          "desc": "Usa Contramágica (+5 teste sempre) a 9 m; se anular, alimenta-se."
        }
      ],
      "lore": "Criatura flutuante iridescente magívora imune a dano de magias que devora concentrações, anula conjurações e explode em energia pura ao morrer."
    },
    {
      "id": "cc_azeban",
      "source": "CC",
      "priority": 7,
      "name": "Azeban",
      "en": "Azeban",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 84,
      "hpFormula": "13d8 + 26",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 14,
        "INT": 15,
        "SAB": 8,
        "CAR": 18
      },
      "saves": {
        "DES": 5,
        "SAB": 1
      },
      "skills": {
        "Enganação": 6,
        "Percepção": 1,
        "Prestidigitação": 5,
        "Furtividade": 5
      },
      "resistances": [
        "Frio"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Ártico"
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
          "desc": "Faz uma Mordida e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (2d6 + 3) Cortante."
        },
        {
          "name": "Grito Ensurdecedor (Recarga 5–6)",
          "save": "CON CD 14",
          "dmg": "6d6",
          "dmgType": "Trovão",
          "desc": "Cone 4,5 m: TR CON CD 14 (Desv. inorgânicos) ou 21 (6d6) Trovão e Surdo 1 min (metade sem ensurdecer)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 14, sem materiais. À vontade: Globos de Luz, Disfarçar-se, Fogo das Fadas, Ilusão Menor. 3/dia cada: Criação, Imagem Maior, Despistar, Semelhança. 1/dia cada: Miragem Arcana, Ilusão Programada."
        }
      ],
      "bonusActions": [
        {
          "name": "Elusivo",
          "desc": "Realiza Correr, Desengajar ou Esconder-se."
        }
      ],
      "lore": "Espírito guaxinim trapaceiro dos pinheirais do norte mestre em ilusões, peças inofensivas e berros ensurdecedores."
    },
    {
      "id": "cc_rattok",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Rattok",
      "en": "Rattok",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 66,
      "hpFormula": "12d6 + 24",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 14,
        "SAB": 6,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 5
      },
      "resistances": [
        "Frio",
        "Elétrico"
      ],
      "immunities": [
        "Fogo",
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Abissal, Comum, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Planar (Abismo)"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Dançarino do Fogo",
          "desc": "Sofrer Fogo ou Necrótico concede Movimentação Livre por 1 min."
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "desc": "Acerto: 7 (1d8 + 3) Perfurante mais 3 (1d6) Necrótico."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante."
        },
        {
          "name": "Investida Necrótica (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "desc": "Raio 4,5 m: TR DES CD 13 ou 14 (4d6) Necrótico (metade em sucesso)."
        }
      ],
      "bonusActions": [
        {
          "name": "Alma Engarrafada (3/Dia)",
          "desc": "Cura 7 (2d4 + 2) PV e ganha Vantagem em ataques e testes por 1 rodada (não-corruptores ficam Envenenados 1 h e Atordoados em falha CON CD 14)."
        }
      ],
      "lore": "Demônio-rato encapuzado servo de Chittr'k'k que destila almas engarrafadas como poções e dança livremente no fogo."
    },
    {
      "id": "cc_yek",
      "source": "CC",
      "priority": 7,
      "name": "Demônio, Yek",
      "en": "Yek",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 77,
      "hpFormula": "14d6 + 28",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 16,
        "CON": 15,
        "INT": 9,
        "SAB": 13,
        "CAR": 10
      },
      "saves": {
        "FOR": 5,
        "DES": 5,
        "CON": 4,
        "INT": 1
      },
      "skills": {
        "Percepção": 3,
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 13",
      "languages": "Abissal, Telepatia 36 m",
      "habitats": [
        "Planar (Abismo)",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Enxame Devorador",
          "desc": "Alvo com ≥3 yeks grudados no fim do turno faz TR CON CD 12 ou perde 1d4 CON."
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
          "dmg": "3d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (3d6 + 3) Perfurante e gruda em Grande/menor (Mordida com Vantagem; ação FOR CD 13 solta)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "3d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 10 (3d4 + 3) Cortante."
        }
      ],
      "lore": "Demônio canibal mercenário de focinho lupino que caça em matilhas grudando-se nas presas para drenar sua Constituição."
    },
    {
      "id": "cc_cats_of_ulthar",
      "source": "CC",
      "priority": 7,
      "name": "Gatos de Ulthar",
      "en": "Cats of Ulthar",
      "size": "Enorme",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 14,
      "hp": 55,
      "hpFormula": "10d10",
      "initBonus": 4,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 9,
        "DES": 18,
        "CON": 10,
        "INT": 2,
        "SAB": 14,
        "CAR": 3
      },
      "skills": {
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
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Terror Felino / Sentidos Aguçados / Enxame",
          "desc": "No enxame faz TR SAB CD 12 ou Caído e Amedrontado 1 min (imune 24h após passar); Vant. Percepção."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "0 m",
          "dmg": "4d6",
          "dmgType": "Perfurante",
          "desc": "Até dois alvos no enxame: 14 (4d6) Perfurante (ou 7 [2d6] se ≤metade PV)."
        }
      ],
      "lore": "Centenas de gatos domésticos e selvagens reunidos sob céus tempestuosos num único sibilo letal contra quem maltrata felinos."
    },
    {
      "id": "cc_dark_father",
      "source": "CC",
      "priority": 7,
      "name": "Pai Sombrio",
      "en": "Dark Father",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 18,
      "hp": 69,
      "hpFormula": "11d8 + 20",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "fly": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 15,
        "INT": 8,
        "SAB": 14,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 4
      },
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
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
          "name": "A Morte Aguarda / Ninguém Pode Deter a Morte",
          "desc": "Desv. contra alvos com PV cheios; quem curar (sem descanso) em 9 m faz TR CON CD 14 ou 3 (1d6) Necrótico e Desv. próx. TR de morte."
        }
      ],
      "actions": [
        {
          "name": "Drenar Vida",
          "atkType": "Mágico Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "4d6",
          "dmgType": "Necrótico",
          "save": "CON CD 14",
          "desc": "Acerto: 14 (4d6) Necrótico; TR CON CD 14 ou reduz PV máx. pelo dano."
        },
        {
          "name": "Cortina Final",
          "desc": "Absorve e destrói cadáver (<1 h) a 9 m no fim do próx. turno (só Desejo recupera)."
        }
      ],
      "reactions": [
        {
          "name": "Banir Esperança",
          "desc": "Usa Contramágica (+5 teste sempre) contra Evocação ou Necromancia em 9 m."
        }
      ],
      "lore": "Vulto fúnebre encapuzado que paira sobre moribundos em cemitérios e hospitais punindo magias de cura e absorvendo recém-mortos."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_venom_elemental",
      "source": "CC",
      "priority": 7,
      "name": "Elemental de Veneno",
      "en": "Venom Elemental",
      "size": "Grande",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "swim": 15
      },
      "attrs": {
        "FOR": 17,
        "DES": 14,
        "CON": 16,
        "INT": 6,
        "SAB": 10,
        "CAR": 8
      },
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
      "languages": "Entende Primordial, mas não fala",
      "habitats": [
        "Pântano",
        "Subaquático",
        "Planar (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Líquida / Camuflagem Subaquática",
          "desc": "Passa por 2,5 cm/ocupa espaços; Vantagem em Furtividade submerso."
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
          "atkBonus": 5,
          "reach": "3 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante + 7 (2d6) Veneno; TR CON CD 13 ou Envenenado 1 turno."
        }
      ],
      "lore": "Víbora gigante de veneno líquido serva da Rainha das Serpentes que anseia ser invocada para testar sua peçonha em mortais."
    },
    {
      "id": "cc_elophar",
      "source": "CC",
      "priority": 7,
      "name": "Elofar",
      "en": "Elophar",
      "size": "Grande",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 8,
      "hp": 126,
      "hpFormula": "12d10 + 60",
      "initBonus": -2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 19,
        "DES": 6,
        "CON": 20,
        "INT": 16,
        "SAB": 3,
        "CAR": 10
      },
      "saves": {
        "CON": 7,
        "SAB": -2
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 6",
      "languages": "Comum, Gigante, Infernal",
      "habitats": [
        "Montanha",
        "Colina",
        "Subterrâneo"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Jato Ectoplásmico / Possuído por Ancestrais",
          "desc": "Ao sofrer dano não-Ácido, sofre 7 (2d6) Ácido e raio 3 m faz TR DES CD 13 ou 7 (2d6) Ácido; início do turno rola 1d6 mudando tática."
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
          "desc": "Acerto: 13 (2d8 + 4) Concussão."
        },
        {
          "name": "Conjuração Rúnica",
          "desc": "Inteligência, CD 13, +5 ataque, sem materiais. À vontade: Espirro Ácido, Toque Arrepiante, Rajada de Veneno. 3/dia: Área Escorregadia, Onda Trovejante. 1/dia: Aumentar/Reduzir."
        }
      ],
      "lore": "Ogro mago morto num ritual malogrado cujo cadáver tatuado de olhos abriga seis espíritos ancestrais que trocam o controle a cada turno."
    },
    {
      "id": "cc_winds_harp",
      "source": "CC",
      "priority": 7,
      "name": "Harpa do Vento",
      "en": "Wind's Harp",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 63,
      "hpFormula": "14d8",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "fly": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 13,
        "CON": 10,
        "INT": 10,
        "SAB": 10,
        "CAR": 19
      },
      "saves": {
        "SAB": 2,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 5
      },
      "immunities": [
        "Frio",
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Infernal",
      "habitats": [
        "Planar (Nove Infernos)",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Aparência Falsa / Ventos Fortes",
          "desc": "Imóvel parece harpa; Vantagem em ataques se um elemental do ar ou demônio do vento aliado estiver a 6 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Ruído Infernal."
        },
        {
          "name": "Ruído Infernal",
          "atkType": "Mágico à Distância",
          "atkBonus": 6,
          "range": "18 m",
          "dmg": "2d8+1d6",
          "dmgType": "Psíquico",
          "desc": "Acerto: 9 (2d8) Psíquico mais 3 (1d6) Trovão."
        },
        {
          "name": "Coro Infernal (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "3d8+2d6",
          "dmgType": "Psíquico",
          "desc": "Não-diabos em 9 m: TR DES CD 14 ou 13 (3d8) Psíquico + 7 (2d6) Trovão (metade em sucesso)."
        }
      ],
      "reactions": [
        {
          "name": "Contracanto Diabólico",
          "desc": "Anula automaticamente qualquer magia ≤3º círculo conjurada em 18 m."
        }
      ],
      "lore": "Diabo vivo em forma de harpa de mogno usado como instrumento de tortura sônica e contra-feitiço nas cortes infernais."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_tar_ghoul",
      "source": "CC",
      "priority": 7,
      "name": "Carniçal de Alcatrão",
      "en": "Tar Ghoul",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 17,
        "CON": 13,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2
      },
      "resistances": [
        "Necrótico"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Darakhul",
      "habitats": [
        "Subterrâneo",
        "Deserto",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Risco de Incêndio",
          "desc": "Acende com Ação Bônus ou dano de Fogo (só Frio/imersão apaga): tocar/golpear causa 3 (1d6) Fogo e seus ataques somam +3 (1d6) Fogo."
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
          "dmg": "2d8+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 12 (2d8 + 3) Perfurante (+3 [1d6] Fogo se em chamas)."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 11",
          "desc": "Acerto: 10 (2d6 + 3) Cortante (+3 [1d6] Fogo se em chamas); não-elfo/morto-vivo faz TR CON CD 11 ou Paralisado 1 min."
        },
        {
          "name": "Vomitar Alcatrão (Recarga 5–6)",
          "save": "DES CD 13",
          "dmg": "6d6",
          "dmgType": "Fogo",
          "desc": "Quadrado 3 m a 1,5 m (TR DES CD 13 ou coberto de alcatrão que arde 5 [1d10] Fogo/turno por 1d6 rodadas); se já estiver em chamas, cone 4,5 m de 21 (6d6) Fogo imediato."
        }
      ],
      "lore": "Carniçal revestido de piche inflamável que se incendeia voluntariamente com pederneiras para assar suas presas vivas."
    },
    {
      "id": "cc_laestrigonian_giant",
      "source": "CC",
      "priority": 7,
      "name": "Gigante Lestrigão",
      "en": "Laestrigonian Giant",
      "size": "Grande",
      "type": "Gigante",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 20,
        "DES": 14,
        "CON": 18,
        "INT": 9,
        "SAB": 11,
        "CAR": 8
      },
      "senses": "Percepção passiva 10",
      "languages": "Comum, Gigante",
      "habitats": [
        "Costa"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Clava Grande e uma Mordida."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "1d8+5",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 9 (1d8 + 5) Perfurante; TR CON CD 14 ou doença (sem cura não mágica, -3 [1d6] PV máx./24 h)."
        },
        {
          "name": "Clava Grande",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "1,5 m",
          "dmg": "2d8+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 14 (2d8 + 5) Concussão."
        },
        {
          "name": "Rocha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 7,
          "reach": "1,5 m",
          "range": "18/72 m",
          "dmg": "2d10+5",
          "dmgType": "Concussão",
          "desc": "Acerto: 16 (2d10 + 5) Concussão."
        }
      ],
      "lore": "Náufrago amaldiçoado pelo canibalismo que cresceu três metros, veste trapos de vela e atrai navios para recifes."
    },
    {
      "id": "cc_necrophage_ghast",
      "source": "CC",
      "priority": 7,
      "name": "Lívido Necrófago",
      "en": "Necrophage Ghast",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 65,
      "hpFormula": "10d8 + 20",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 14,
        "INT": 16,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Arcanismo": 5,
        "Investigação": 5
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
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Fedor Necrófago / Desafio à Expulsão",
          "desc": "Vivos iniciando turno em 9 m fazem TR CON CD 13 ou Desv. em TR contra magias de lívidos necrófagos por 1 min (imune 24h após passar); Vant. contra expulsar em 9 m."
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
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Cortante",
          "save": "CON CD 10",
          "desc": "Acerto: 10 (2d6 + 3) Cortante; não-morto-vivo faz TR CON CD 10 ou Paralisado 1 min."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 5º, Inteligência CD 13, +5 ataque. Truques: Toque Arrepiante, Mãos Mágicas, Rajada de Veneno, Prestidigitação. 1º (4): Enfeitiçar Pessoa, Leque Cromático, Vitalidade Falsa, Mísseis Mágicos. 2º (3): Imobilizar Pessoa, Invisibilidade. 3º (2): Animar Mortos, Padrão Hipnótico."
        }
      ],
      "lore": "Lívido estudioso com runas arcanas na pele cujo fedor enfraquece a resistência mágica de quem o cerca."
    },
    {
      "id": "cc_darakhul_shadowmancer",
      "source": "CC",
      "priority": 7,
      "name": "Sombromante Darakhul",
      "en": "Darakhul Shadowmancer",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 16,
      "hp": 52,
      "hpFormula": "8d8 + 16",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 14,
        "INT": 18,
        "SAB": 13,
        "CAR": 9
      },
      "saves": {
        "INT": 6,
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 6,
        "Enganação": 1,
        "Investigação": 6,
        "Furtividade": 7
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Darakhul, Umbral",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        },
        {
          "name": "Mestre do Disfarce / Fedor / Desafio à Expulsão",
          "desc": "Disfarce anula Fedor; Fedor 1,5 m TR CON CD 13; Vant. expulsar em 9 m."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Adaga."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante; Humanoide faz TR CON CD 13 ou contrai Febre Darakhul."
        },
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 9º, Inteligência CD 14, +6 ataque. Truques: Espirro Ácido, Toque Arrepiante, Mãos Mágicas, Prestidigitação. 1º (4): Leque Cromático, Armadura Arcana (inclusa), Imagem Silenciosa. 2º (3): Passo Nebuloso, Raio Ardente, Ver o Invisível. 3º (3): Animar Mortos, Dissipar Magia, Névoa Fétida. 4º (2): Olho Arcano, Tentáculos Negros, Confusão. 5º (1): Círculo de Teleporte."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Esconde-se em meia-luz ou escuridão."
        }
      ],
      "lore": "Espião e arcano das sombras do Império Carniçal que infiltra cidades da superfície disfarçado de mortal."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_philosophers_ghost",
      "source": "CC",
      "priority": 7,
      "name": "Fantasma do Filósofo",
      "en": "Philosopher's Ghost",
      "size": "Médio",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 13,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 9,
        "DES": 17,
        "CON": 12,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "resistances": [
        "Ácido",
        "Frio",
        "Cortante"
      ],
      "immunities": [
        "Fogo",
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Ardente Persistente / Iluminação / Monstro de Cerco / Vulnerabilidade à Água",
          "desc": "Passa por 2,5 cm; tocar/atravessar causa 5 (1d10) Fogo e incendeia (+5 [1d10]/turno); luz 6 m (+6 m); 2× dano estruturas; imerso em água perde desl. até Incapacitado sem dano."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Ardente."
        },
        {
          "name": "Toque Ardente",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Fogo",
          "desc": "Acerto: 8 (2d4 + 3) Fogo e lesão ardente (+2 [1d4] Fogo/turno até Medicina CD 12 ou cura mágica)."
        }
      ],
      "lore": "Pesadelo alquímico meio fogo verde meio limo que derrete torres inteiras e só paralisa completamente se imerso em água."
    },
    {
      "id": "cc_ink_guardian",
      "source": "CC",
      "priority": 7,
      "name": "Limo Guardião de Tinta",
      "en": "Ink Guardian",
      "size": "Grande",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 8,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": -2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 7,
        "CON": 16,
        "INT": 6,
        "SAB": 6,
        "CAR": 1
      },
      "resistances": [
        "Fogo",
        "Cortante",
        "Trovão"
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
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 8",
      "languages": "Nenhum",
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
          "name": "Rejuvenescimento no Frasco / Cáustico Seletivo / Volátil",
          "desc": "Começa Miúdo e cresce 1 tamanho/turno até Grande; renasce em 3d8 h se frasco intacto; tocar/golpear causa 4 (1d8) Ácido; Trovão respinga 4 (1d8) Ácido em 1,5 m; a 0 PV explode 4,5 m (TR DES CD 13 ou 9 [2d8] Ácido)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos (Médio/Grande)",
          "desc": "Faz dois ataques de Pseudópode."
        },
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "extraDmg": "2d6 Ácido",
          "desc": "Acerto: 7 (1d8 + 3) Concussão mais 7 (2d6) Ácido."
        }
      ],
      "lore": "Tinta mágica guardiã de bibliotecas que salta de seu tinteiro crescendo a cada turno, corrói carne sem tocar papel e regenera no frasco (CA 20, 10 PV, só Concussão) em 3d8 h."
    },
    {
      "id": "cc_nian",
      "source": "CC",
      "priority": 7,
      "name": "Nian",
      "en": "Nian",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 13,
      "hp": 102,
      "hpFormula": "12d10 + 36",
      "initBonus": 0,
      "speed": {
        "walk": 15,
        "climb": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 17,
        "INT": 11,
        "SAB": 16,
        "CAR": 9
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão Verdadeira 18 m; Percepção passiva 13",
      "languages": "Silvestre, Telepatia 18 m",
      "habitats": [
        "Montanha",
        "Costa",
        "Subaquático"
      ],
      "treasure": "Qualquer",
      "traits": [
        {
          "name": "Prender Respiração / Investida Atropeladora / Trêmulo",
          "desc": "Prende ar 30 min; Investida 6 m+ derruba (TR FOR CD 14); fogo, Trovão ou cor vermelha exibida exigem TR SAB CD 13 ou Amedrontado 1 turno."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d12+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 17 (2d12 + 4) Perfurante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 13 (2d8 + 4) Perfurante (Investida 6 m+: TR FOR CD 14 ou Caído, Pisoteio bônus)."
        },
        {
          "name": "Pisoteio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "2d10+4",
          "dmgType": "Concussão",
          "desc": "Alvo Caído: 15 (2d10 + 4) Concussão."
        },
        {
          "name": "Fim do Ano (1/Dia)",
          "desc": "Esfera 4,5 m (concentração 10 min) de escuridão mágica e silêncio total (dissipa luz ≤2º círculo, Surdos e sem verbais dentro)."
        }
      ],
      "lore": "Fera lendária com corpo de touro, cabeça de leão e chifre curvo que desperta nas viradas de ano e teme fogo, barulho alto e a cor vermelha."
    },
    {
      "id": "cc_pech_stonemaster",
      "source": "CC",
      "priority": 7,
      "name": "Pech Mestre da Pedra",
      "en": "Pech Stonemaster",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "4",
      "ac": 16,
      "hp": 65,
      "hpFormula": "10d6 + 30",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 3
      },
      "attrs": {
        "FOR": 18,
        "DES": 11,
        "CON": 16,
        "INT": 11,
        "SAB": 16,
        "CAR": 11
      },
      "skills": {
        "Atletismo": 6,
        "Percepção": 5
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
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
          "desc": "Faz uma Picareta e um Martelo (acertar ambos no mesmo alvo: TR CON CD 13 ou Atordoado 1 turno)."
        },
        {
          "name": "Picareta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (1d8 + 4) Perfurante."
        },
        {
          "name": "Martelo",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 7 (1d6 + 4) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, CD 13, sem materiais. À vontade: Onda Trovejante. 3/dia: Despedaçar."
        }
      ],
      "bonusActions": [
        {
          "name": "Um com a Pedra (1/Descanso)",
          "desc": "Em contato com pedra bruta, ganha resistência a Perfurante e Cortante até fim do próx. turno."
        }
      ],
      "lore": "Líder de clã pech em sintonia profunda com a rocha capaz de emitir ondas sísmicas atordoantes."
    },
    {
      "id": "cc_pillar_of_the_lost_magocracy",
      "source": "CC",
      "priority": 7,
      "name": "Pilar da Magocracia Perdida",
      "en": "Pillar of the Lost Magocracy",
      "size": "Enorme",
      "type": "Constructo",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 97,
      "hpFormula": "13d12 + 13",
      "initBonus": -5,
      "speed": {
        "walk": 0
      },
      "attrs": {
        "FOR": 9,
        "DES": 1,
        "CON": 13,
        "INT": 18,
        "SAB": 8,
        "CAR": 13
      },
      "saves": {
        "CON": 3,
        "SAB": 1
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Entende Comum, Telepatia 36 m",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Agilidade Mental / Vingança Chocante",
          "desc": "Usa INT (+4) na Iniciativa; tocar ou golpear a 1,5 m causa 3 (1d6) Elétrico."
        }
      ],
      "actions": [
        {
          "name": "Ira do Mago Ancestral",
          "save": "CD 14",
          "dmg": "3d8",
          "dmgType": "Ácido",
          "desc": "Raio 6 m ou alvo a 36 m (1d4): 1-Plantas Mutantes (TR FOR CD 14 Contido 2d4 rodadas); 2-Chuva Ácida (cilindro 6×12 m, TR DES CD 14 ou 13 [3d8] Ácido); 3-Nuvem Nociva (esfera 6 m 1d4 rodadas, TR CON CD 14 ou 13 [3d8] Veneno e Cego); 4-Raio Encolhedor (TR CON CD 14 reduz tamanho pela metade 2d4 rodadas)."
        }
      ],
      "lore": "Obelisco rúnico imóvel dos ermos abrigando a mente insana de um mago antigo de Uxloon que dispara efeitos arcanos aleatórios."
    },
    {
      "id": "cc_servant_of_yig",
      "source": "CC",
      "priority": 7,
      "name": "Servo de Yig",
      "en": "Servant of Yig",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 12,
      "hp": 90,
      "hpFormula": "12d8 + 36",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 16,
        "INT": 14,
        "SAB": 12,
        "CAR": 14
      },
      "saves": {
        "DES": 4,
        "CON": 5,
        "SAB": 3,
        "CAR": 4
      },
      "skills": {
        "Percepção": 5,
        "Persuasão": 4,
        "Furtividade": 6
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Abissal, Comum, Dracônico, Infernal, Dialeto do Vazio",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz uma Mordida e uma Glaive."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 13",
          "desc": "Acerto: 4 (1d4 + 2) Perf. + 10 (3d6) Veneno; TR CON CD 13 ou Envenenado, Incapacitado e +7 (2d6) Veneno/turno até passar."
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
          "name": "Constrição",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 6 (1d8 + 2) Concussão, Agarrado (CD 14) e Contido (máx. 1)."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma, CD 12, sem materiais. 3/dia cada: Enfeitiçar Pessoa, Medo. 1/dia: Confusão."
        }
      ],
      "lore": "Carrasco ofídico de cabeça humanoide inexpressiva enviado pelo deus-serpente Yig cujo veneno incha cadáveres até explodirem."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_spawn_of_chernobog",
      "source": "CC",
      "priority": 7,
      "name": "Cria de Chernobog",
      "en": "Spawn of Chernobog",
      "size": "Grande",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 95,
      "hpFormula": "10d10 + 40",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 22,
        "DES": 12,
        "CON": 18,
        "INT": 10,
        "SAB": 12,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 8,
        "Furtividade": 3
      },
      "vulnerabilities": [
        "Radiante"
      ],
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Entende Comum, Umbral e Subcomum, mas não fala",
      "habitats": [
        "Floresta",
        "Ártico",
        "Planície"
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
          "desc": "Faz uma Mordida e uma Garras."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "1d8+6",
          "dmgType": "Perfurante",
          "save": "CON CD 14",
          "desc": "Acerto: 10 (1d8 + 6) Perfurante; TR CON CD 14 ou Sangue da Noite (doença em 5 estágios por descanso longo; 2 sucessos curam; 5ª falha mata ao pôr do sol gerando nova Cria à meia-noite)."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 8,
          "reach": "1,5 m",
          "dmg": "2d6+6",
          "dmgType": "Cortante",
          "desc": "Acerto: 13 (2d6 + 6) Cortante."
        }
      ],
      "lore": "Urso negro colossal com galhada de alce e óleo escuro nas presas nascido em locais de traição brutal e carnificina."
    },
    {
      "id": "cc_shoreline_scrapper",
      "source": "CC",
      "priority": 7,
      "name": "Sucateiro Costeiro",
      "en": "Shoreline Scrapper",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "4",
      "ac": 16,
      "hp": 93,
      "hpFormula": "11d10 + 33",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 16,
        "INT": 3,
        "SAB": 11,
        "CAR": 5
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Sobrevivência": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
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
          "name": "Carapaça Magnética / Sentido de Metal",
          "desc": "Início do turno em 1,5 m: TR FOR CD 15 ou metais (exceto ouro/prata) grudam na carapaça (armadura/metal fica Contido; soltar exige ação FOR CD 15); fareja metais a 18 m."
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
          "dmg": "2d10+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 14 (2d10 + 3) Cortante."
        },
        {
          "name": "Pulso Magnético (Recarga 5–6)",
          "save": "FOR CD 15",
          "desc": "Raio 7,5 m: aplica Carapaça Magnética, puxando itens metálicos ou criaturas de metal/armadura metálica 7,5 m para grudar Contidas na carapaça."
        }
      ],
      "reactions": [
        {
          "name": "Proteção de Carapaça",
          "desc": "+4 CA contra 1 ataque corpo a corpo recolhendo-se (mantém +4 CA, desl. 0 e sem garras/pulso até emergir com Ação Bônus)."
        }
      ],
      "lore": "Crustáceo robusto que acumula sucata e tesouros de naufrágios em uma carapaça magnética capaz de desarmar soldados inteiros."
    },
    {
      "id": "cc_trollkin_shaman",
      "source": "CC",
      "priority": 7,
      "name": "Xamã Trollkin",
      "en": "Trollkin Shaman",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Trollkin",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 14,
      "hp": 78,
      "hpFormula": "12d8 + 24",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 14,
        "INT": 10,
        "SAB": 16,
        "CAR": 12
      },
      "skills": {
        "Arcanismo": 2,
        "Percepção": 5,
        "Natureza": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Comum, Trollkin",
      "habitats": [
        "Ártico",
        "Colina",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Regeneração / Couro Grosso",
          "desc": "Cura 5 PV/turno (Ácido/Fogo desativa); +1 CA (incluso)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Cajado."
        },
        {
          "name": "Cajado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) ou 6 (1d8 + 2) Concussão."
        },
        {
          "name": "Inspirar Ferocidade (1/Dia)",
          "desc": "Até 3 trollkins visíveis ganham Vantagem em ataques e TR até fim do próx. turno e 10 PV temporários."
        },
        {
          "name": "Conjuração",
          "desc": "Druida 8º, Sabedoria CD 13, +5 ataque. Truques: Druidismo, Produzir Chamas, Bordão Místico. 1º (4): Curar Ferimentos, Constrição, Fogo das Fadas, Onda Trovejante. 2º (3): Esfera Flamejante, Imobilizar Pessoa. 3º (3): Dissipar Magia, Fundir-se às Pedras, Nevasca. 4º (2): Dominar Besta, Pele de Pedra."
        }
      ],
      "lore": "Guardião espiritual druídico dos assentamentos trollkin que fortalece seus guerreiros e comanda feras selvagens."
    },
    {
      "id": "cc_jeweled_drone_tosculi",
      "source": "CC",
      "priority": 7,
      "name": "Zangão Adornado Tosculi",
      "en": "Jeweled Drone Tosculi",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Tosculi",
      "alignment": "Leal e Mau",
      "cr": "4",
      "ac": 15,
      "hp": 90,
      "hpFormula": "12d6 + 48",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "fly": 18
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 18,
        "INT": 14,
        "SAB": 14,
        "CAR": 17
      },
      "skills": {
        "Enganação": 5,
        "Intuição": 4,
        "Persuasão": 5
      },
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Infernal, Tosculi",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Feromônios / Carapaça Cintilante",
          "desc": "Tosculis em 4,5 m somam +1d6 a 1 ataque/TR por turno; sob luz plena, não-tosculis em 9 m fazem TR SAB CD 12 ou Cegos 1 turno (pode desviar olhar)."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz duas Garras e uma Cimitarra."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "extraDmg": "3d6 Veneno",
          "desc": "Acerto: 7 (1d6 + 4) Cortante + 10 (3d6) Veneno (0 PV estabiliza Envenenado e Paralisado 1 h)."
        }
      ],
      "reactions": [
        {
          "name": "Proteger a Rainha",
          "desc": "Concede +2 na CA a uma rainha tosculi a 1,5 m contra um ataque."
        }
      ],
      "lore": "Conselheiro e consorte reluzente das rainhas da colmeia tosculi que fortalece o enxame com feromônios e ofusca inimigos à luz."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_water_horse",
      "source": "CC",
      "priority": 7,
      "name": "Cavalo d'Água",
      "en": "Water Horse",
      "size": "Médio",
      "type": "Feérico",
      "tag": "Metamorfo",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 77,
      "hpFormula": "14d8 + 14",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 14,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 15
      },
      "skills": {
        "Enganação": 4,
        "Persuasão": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Costa",
        "Subaquático",
        "Pântano"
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
          "desc": "Usa Olhar Enfeitiçante e faz duas Mordidas (cavalo), duas Espadas Longas (humanoide) ou uma de cada (híbrido)."
        },
        {
          "name": "Mordida (Híbrida/Cavalo)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 10 (2d6 + 3) Perfurante."
        },
        {
          "name": "Espada Longa (Humanoide/Híbrida)",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d8 + 3) ou 8 (1d10 + 3) Cortante."
        },
        {
          "name": "Arco Longo (Humanoide/Híbrida)",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "45/180 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Olhar Enfeitiçante",
          "save": "CAR CD 12",
          "desc": "Alvo a 9 m: TR CAR CD 12 ou Enfeitiçado, Incapacitado e só move até ele por 1 min (imune 24h após passar)."
        }
      ],
      "bonusActions": [
        {
          "name": "Metamorfo",
          "desc": "Alterna entre humanoide Médio, cavalo (desl. 18 m) e forma real híbrida."
        }
      ],
      "lore": "Each-uisge metamorfo que posa de belo pescador ou cavalo à beira de lagos e mares para atrair humanos ao seu covil submerso."
    },
    {
      "id": "cc_unhatched",
      "source": "CC",
      "priority": 7,
      "name": "Não-Chocado",
      "en": "Unhatched",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "4",
      "ac": 14,
      "hp": 71,
      "hpFormula": "11d6 + 33",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 16,
        "INT": 18,
        "SAB": 10,
        "CAR": 9
      },
      "skills": {
        "Percepção": 2
      },
      "vulnerabilities": [
        "Concussão"
      ],
      "resistances": [
        "Necrótico",
        "Perfurante"
      ],
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Paralisado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Ódio",
          "desc": "Vantagem em ataques contra quem usou a última ação para curar, restaurar ou fortalecer outra criatura."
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
          "dmg": "3d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 12 (3d6 + 2) Cortante."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Necrótico",
          "desc": "Acerto: 11 (2d8 + 2) Perfurante mais 4 (1d8) Necrótico."
        },
        {
          "name": "Sopro Dissecante (Recarga 5–6)",
          "save": "DES CD 14",
          "dmg": "3d10",
          "dmgType": "Necrótico",
          "desc": "Cone 9 m: TR DES CD 14 ou 16 (3d10) Necrótico e incapaz de falar até fim do próx. turno (metade sem silenciar)."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 14, +6 ataque, só verbais. À vontade: Toque Arrepiante, Ilusão Menor. 1/dia: Perdição."
        }
      ],
      "bonusActions": [
        {
          "name": "Resistência à Magia Menor (3/Dia)",
          "desc": "Concede a si Vantagem no próximo TR contra magia ou efeito mágico."
        }
      ],
      "lore": "Filhote esquelético nascido de um ovo de dragão cozido em caldo necromântico que guarda bibliotecas arcanas e odeia curandeiros."
    },
    {
      "id": "cc_tulpa",
      "source": "CC",
      "priority": 7,
      "name": "Tulpa",
      "en": "Tulpa",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "4",
      "ac": 13,
      "hp": 32,
      "hpFormula": "5d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 14,
        "CAR": 9
      },
      "vulnerabilities": [
        "Radiante"
      ],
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Os idiomas falados pelo criador",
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
          "name": "Erguer-se Novamente / Ela Segue",
          "desc": "Renasce em 1 dia a até 150 m do criador (imune a dano do criador); enquanto a ≤150 m, o criador tem Desv. em TR de SAB."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Garra Negra."
        },
        {
          "name": "Garra Negra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d8+3",
          "dmgType": "Necrótico",
          "desc": "Acerto: 12 (2d8 + 3) Necrótico."
        },
        {
          "name": "Rajada Psíquica",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "36 m",
          "dmg": "4d10",
          "dmgType": "Psíquico",
          "desc": "Acerto: 22 (4d10) Psíquico."
        },
        {
          "name": "Pavor Imponente (1/Dia)",
          "save": "SAB CD 13",
          "desc": "Raio 12 m (exceto criador): TR SAB CD 13 ou Amedrontado 1 turno e amaldiçoado (INT ≥6; repete a cada descanso longo; se não curado em 3 dias gera sua própria tulpa)."
        }
      ],
      "lore": "Sósia espectral de pensamentos obsessivos que paira a até 150 m do criador (voo igual ao desl. do criador), renascendo em 1 dia até a mente do criador ser curada."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_gear_mage",
      "source": "CC",
      "priority": 7,
      "name": "Mago das Engrenagens",
      "en": "Gear Mage",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Leal e Neutro",
      "cr": "4",
      "ac": 16,
      "hp": 55,
      "hpFormula": "10d8 + 10",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 12,
        "INT": 20,
        "SAB": 13,
        "CAR": 12
      },
      "saves": {
        "INT": 7,
        "SAB": 3
      },
      "skills": {
        "Arcanismo": 7,
        "Investigação": 7
      },
      "senses": "Percepção passiva 11",
      "languages": "Comum mais quatro idiomas quaisquer",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Encanto do Relojoeiro / Moldar Metal (1/Dia)",
          "desc": "+3 min de duração em magias que animam/criam/modificam objetos; molda peça não mágica de metal Pequena/menor nas mãos."
        }
      ],
      "actions": [
        {
          "name": "Bordão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Concussão."
        },
        {
          "name": "Conjuração",
          "desc": "Mago 9º, Inteligência CD 15, +7 ataque. Truques: Espirro Ácido, Consertar, Raio de Gelo, Toque Chocante. 1º (4): Área Escorregadia, Identificação, Armadura Arcana (inclusa), Escudo Arcano. 2º (3): Esfera Flamejante, Levitar, Despedaçar. 3º (3): Contramágica, Dissipar Magia, Lentidão. 4º (2): Tentáculos Negros, Fabricar. 5º (1): Animar Objetos, Névoa Mortal."
        }
      ],
      "lore": "Especialista urbano em magia mecânica e constructos que molda metal com o toque e prolonga magias sobre objetos."
    },
    {
      "id": "cc_battle_mage",
      "source": "CC",
      "priority": 7,
      "name": "Mago de Batalha",
      "en": "Battle Mage",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Qualquer Raça",
      "alignment": "Neutro",
      "cr": "4",
      "ac": 15,
      "hp": 66,
      "hpFormula": "12d8 + 12",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 12,
        "INT": 18,
        "SAB": 14,
        "CAR": 12
      },
      "saves": {
        "CON": 3,
        "INT": 6
      },
      "skills": {
        "Arcanismo": 6,
        "História": 6
      },
      "senses": "Percepção passiva 12",
      "languages": "Comum mais três idiomas quaisquer",
      "habitats": [
        "Urbano",
        "Planície"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Conjuração Tática",
          "desc": "Escolhe a si e aliados imunes ao dano e com sucesso automático no TR de suas magias."
        }
      ],
      "actions": [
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
          "name": "Conjuração",
          "desc": "Mago 7º, Inteligência CD 14, +6 ataque. Truques: Raio de Fogo, Mãos Mágicas, Rajada de Veneno, Toque Chocante. 1º (4): Mãos Flamejantes, Armadura Arcana (inclusa), Mísseis Mágicos, Onda Trovejante. 2º (3): Esfera Flamejante, Passo Nebuloso, Despedaçar. 3º (3): Contramágica, Bola de Fogo, Relâmpago. 4º (1): Tempestade de Gelo."
        }
      ],
      "bonusActions": [
        {
          "name": "Sobrecarga",
          "desc": "Até seu próx. turno, alvos têm Desv. nos TR de suas magias, mas ataques contra ele têm Vant."
        }
      ],
      "reactions": [
        {
          "name": "Conjuração de Autodefesa",
          "desc": "Ao ser atingido por arma, conjura um truque contra o atacante."
        }
      ],
      "lore": "Arma viva treinada em academias militares para moldar explosões arcanas ao redor dos próprios aliados sem feri-los."
    },
    {
      "id": "cc_graveslayer",
      "source": "CC",
      "priority": 7,
      "name": "Matador de Tumbas Anão",
      "en": "Graveslayer",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Anão",
      "alignment": "Qualquer Alinhamento Não-Mau",
      "cr": "4",
      "ac": 18,
      "hp": 112,
      "hpFormula": "15d8 + 45",
      "initBonus": 0,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 17,
        "INT": 10,
        "SAB": 14,
        "CAR": 13
      },
      "saves": {
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Intimidação": 3,
        "Religião": 2
      },
      "resistances": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Anão",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Machado de Batalha Abençoado."
        },
        {
          "name": "Machado de Batalha Abençoado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d8+4",
          "dmgType": "Cortante",
          "extraDmg": "2d6 Radiante",
          "desc": "Acerto: 8 (1d8 + 4) ou 9 (1d10 + 4) Cortante + 7 (2d6) Radiante (+3 [1d6] Radiante extra vs Morto-Vivo; prateado e mágico)."
        },
        {
          "name": "Machadinha",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        },
        {
          "name": "Expulsar Mortos-Vivos (1/Descanso)",
          "save": "SAB CD 12",
          "desc": "Mortos-Vivos em 9 m: TR SAB CD 12 ou Expulsos por 1 min."
        }
      ],
      "reactions": [
        {
          "name": "Sacrifício Bravo",
          "desc": "Troca de lugar com aliado a 1,5 m tornando-se o alvo de um ataque."
        }
      ],
      "lore": "Guerreiro anão fanático devoto do deus solar treinado para caçar mortos-vivos nas fronteiras de Morgau e resgatar corpos de camaradas."
    }
  ];

  monApi.registerMonsters(ND_4_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
