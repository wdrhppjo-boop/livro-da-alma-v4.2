/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 1/4
   Arquivo: data/monstros/nd-1-4.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_1_4_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_axe_beak",
      "source": "MM2024",
      "priority": 1,
      "name": "Bico-de-Machado",
      "en": "Axe Beak",
      "size": "Grande",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 12,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Pradaria",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante."
        }
      ],
      "lore": "Aves predadoras não voadoras e velozes com bicos afiados em formato de lâmina de machado."
    },
    {
      "id": "mm24_blink_dog",
      "source": "MM2024",
      "priority": 1,
      "name": "Cão Teleportador",
      "en": "Blink Dog",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Leal e Bom",
      "cr": "1/4",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 12,
        "INT": 10,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Cão Teleportador; entende Élfico e Silvestre, mas não fala",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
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
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Teleporte (Recarga 4–6)",
          "desc": "O cão se teleporta até 12 m para um espaço desocupado que possa ver."
        }
      ],
      "lore": "Caninos feéricos que cintilam com magia de teleporte, caçando ao lado de centauros e fadas."
    },
    {
      "id": "mm24_dretch",
      "source": "MM2024",
      "priority": 1,
      "name": "Dretch",
      "en": "Dretch",
      "size": "Pequeno",
      "type": "Ínfero",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 11,
        "CON": 12,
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
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Abissal; telepatia 18 m (apenas com quem entende Abissal)",
      "habitats": [
        "Planos (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Cortante."
        },
        {
          "name": "Nuvem Fétida (1/Dia)",
          "save": "CON CD 11",
          "desc": "TR CON CD 11, emanação de 3 m. Falha: Envenenado até o fim do próximo turno dele (só pode fazer ação OU ação bônus e não pode usar Reações)."
        }
      ],
      "lore": "Demônios inferiores fétidos e violentos que compõem as hordas mais numerosas do Abismo."
    },
    {
      "id": "mm24_aarakocra_skirmisher",
      "source": "MM2024",
      "priority": 1,
      "name": "Escaramuçador Aarakocra",
      "en": "Aarakocra Skirmisher",
      "size": "Médio",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 15
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Percepção": 5
      },
      "senses": "Percepção passiva 15",
      "languages": "Aarakocra, Primordial (Auran)",
      "habitats": [
        "Montanha",
        "Planos (Plano Elemental do Ar)"
      ],
      "treasure": "Implementos, Individual",
      "traits": [],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante, ou 9 (3d4 + 2) Cortante se o aarakocra tiver se movido 9 m ou mais em linha reta em direção ao alvo imediatamente antes do acerto."
        },
        {
          "name": "Azagaia de Vento",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "9/36 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Trovejante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 9/36 m. Acerto: 5 (1d6 + 2) Perfurante mais 2 (1d4) Trovejante. Acerto ou Erro: a azagaia retorna magicamente à mão do aarakocra imediatamente após um ataque à distância."
        }
      ],
      "lore": "Escaramuçadores aarakocras são especialistas em combate aéreo entre as nuvens e em ataques em mergulho contra ameaças terrestres."
    },
    {
      "id": "mm24_animated_flying_sword",
      "source": "MM2024",
      "priority": 1,
      "name": "Espada Voadora Animada",
      "en": "Animated Flying Sword",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 17,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 4,
      "speed": {
        "walk": 1.5,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 11,
        "INT": 1,
        "SAB": 5,
        "CAR": 1
      },
      "saves": {
        "DES": 4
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Corte",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Cortante."
        }
      ],
      "lore": "Lâminas encantadas que lutam no ar como se empunhadas por guerreiros invisíveis."
    },
    {
      "id": "mm24_needle_blight",
      "source": "MM2024",
      "priority": 1,
      "name": "Espinho Corrupto",
      "en": "Needle Blight",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 12,
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 12,
        "CON": 13,
        "INT": 4,
        "SAB": 8,
        "CAR": 3
      },
      "conditionImmunities": [
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 9",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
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
          "name": "Agulhas",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "9/18 m",
          "dmg": "2d4+1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +3, alcance 9/18 m. Acerto: 6 (2d4 + 1) Perfurante."
        }
      ],
      "lore": "Plantas bípedes macabras que disparam rajadas de espinhos serrilhados contra presas."
    },
    {
      "id": "mm24_violet_fungus",
      "source": "MM2024",
      "priority": 1,
      "name": "Fungo Violeta",
      "en": "Violet Fungus",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 5,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": -5,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 3,
        "DES": 1,
        "CON": 10,
        "INT": 1,
        "SAB": 3,
        "CAR": 1
      },
      "conditionImmunities": [
        "Cego",
        "Enfeitiçado",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 6",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Toque Apodrecedor."
        },
        {
          "name": "Toque Apodrecedor",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "3 m",
          "dmg": "1d8",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +2, alcance 3 m. Acerto: 4 (1d8) Necrótico."
        }
      ],
      "lore": "Fungos lentos porém móveis que apodrecem carne com suas gavinhas."
    },
    {
      "id": "mm24_bullywug_warrior",
      "source": "MM2024",
      "priority": 1,
      "name": "Guerreiro Batraquiano",
      "en": "Bullywug Warrior",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 15,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 13,
        "INT": 7,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Batraquiano, Comum",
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
          "name": "Rapieira Insetoide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante mais 2 (1d4) Veneno."
        }
      ],
      "bonusActions": [
        {
          "name": "Salto",
          "desc": "Salta até 9 m gastando 3 m de deslocamento."
        }
      ],
      "lore": "Protetores anfíbios dos pântanos que emboscam intrusos ao lado de sapos gigantes adestrados."
    },
    {
      "id": "mm24_animated_broom",
      "source": "MM2024",
      "priority": 1,
      "name": "Vassoura Animada",
      "en": "Animated Broom",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 15,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 5,
      "speed": {
        "walk": 1.5,
        "fly": 15,
        "hover": true
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 10,
        "INT": 1,
        "SAB": 5,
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
      "senses": "Percepção às Cegas 18 m; Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "A vassoura não provoca ataque de oportunidade quando voa para fora do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Concussão."
        }
      ],
      "lore": "Vassouras e ferramentas animadas que mantêm torres arcanas limpas e investem pelo ar contra intrusos."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_priest_acolyte",
      "source": "MM 2024",
      "priority": 1,
      "name": "Acólito Sacerdote",
      "en": "Priest Acolyte",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "Clérigo",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "acNote": "Camisão de Malha",
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Medicina": 4,
        "Religião": 2
      },
      "gear": [
        "Camisão de Malha",
        "Símbolo Sagrado",
        "Maça"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual, Relíquias",
      "traits": [],
      "actions": [
        {
          "name": "Maça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Radiante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão mais 2 (1d4) Radiante."
        },
        {
          "name": "Chama Radiante",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "2d6",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +4, alcance 18 m. Acerto: 7 (2d6) Radiante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria. À vontade: Luz, Taumaturgia."
        }
      ],
      "bonusActions": [
        {
          "name": "Auxílio Divino (1/Dia)",
          "desc": "Lança Bênção, Palavra Curativa ou Santuário usando Sabedoria."
        }
      ],
      "lore": "Iniciados de templos, peregrinos e curandeiros comunitários com grande fé e magia divina básica."
    },
    {
      "id": "mm24_grimlock",
      "source": "MM 2024",
      "priority": 1,
      "name": "Grimlock",
      "en": "Grimlock",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 12,
        "INT": 9,
        "SAB": 8,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 5,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Qualquer",
      "traits": [],
      "actions": [
        {
          "name": "Porrete de Osso",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão mais 2 (1d4) Psíquico."
        }
      ],
      "lore": "Humanoides cegos e remodelados psiquicamente por devoradores de mentes para servirem como lacaios no Subterrâneo."
    },
    {
      "id": "mm24_goblin_warrior",
      "source": "MM 2024",
      "priority": 1,
      "name": "Guerreiro Goblin",
      "en": "Goblin Warrior",
      "size": "Pequeno",
      "type": "Fada",
      "tag": "Goblinoide",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 15,
      "acNote": "Armadura de Couro, Escudo",
      "hp": 10,
      "hpFormula": "3d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 10,
        "INT": 10,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 6
      },
      "gear": [
        "Armadura de Couro",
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
      "lore": "Incursores goblinoides astutos que preparam emboscadas e semeiam caos."
    },
    {
      "id": "mm24_kenku",
      "source": "MM 2024",
      "priority": 1,
      "name": "Kenku",
      "en": "Kenku",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 10,
        "INT": 11,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Enganação": 4,
        "Percepção": 2,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Primordial (Auran)",
      "habitats": [
        "Floresta",
        "Planos (Pendor das Sombras)",
        "Urbano"
      ],
      "treasure": "Implementos, Individual",
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Imita qualquer som ou voz que tenha ouvido; perceber a imitação exige Intuição CD 14."
        }
      ],
      "actions": [
        {
          "name": "Lâmina Sombria",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "1d6+3",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo ou à Distância: +5, alcance 1,5 m ou distância 18 m. Acerto: 6 (1d6 + 3) Necrótico. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        }
      ],
      "bonusActions": [
        {
          "name": "Lanterna Sobrenatural (Recarga 4–6)",
          "desc": "Lança Fogo das Fadas usando Inteligência (CD 10)."
        }
      ],
      "lore": "Povo-corvo amaldiçoado sem asas nem voz própria, que se comunica imitando sons e espreita pelas sombras."
    },
    {
      "id": "mm24_winged_kobold",
      "source": "MM 2024",
      "priority": 1,
      "name": "Kobold Alado",
      "en": "Winged Kobold",
      "size": "Pequeno",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 15,
      "hp": 10,
      "hpFormula": "4d6 - 4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 16,
        "CON": 9,
        "INT": 8,
        "SAB": 7,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Ártico",
        "Costa",
        "Deserto",
        "Floresta",
        "Colina",
        "Montanha",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Lâmina Dente-de-Dragão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Cuspe Cromático",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "9 m",
          "dmg": "1d6+3",
          "dmgType": "Elemental",
          "desc": "Ataque à Distância: +5, alcance 9 m. Acerto: 6 (1d6 + 3) de Ácido, Frio, Fogo, Elétrico ou Veneno (escolha do kobold)."
        }
      ],
      "lore": "Kobolds nascidos com asas (urds), tidos como abençoados por dragões ou por Tiamat."
    },
    {
      "id": "mm24_kuo_toa",
      "source": "MM 2024",
      "priority": 1,
      "name": "Kuo-Toa",
      "en": "Kuo-toa",
      "size": "Médio",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 10,
        "CON": 11,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 4
      },
      "gear": [
        "Lança"
      ],
      "senses": "Visão no Escuro 36 m, Visão Verdadeira 9 m; Percepção passiva 14",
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
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d8+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou distância 6/18 m. Acerto: 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Rede Pegajosa (1/Dia)",
          "save": "DES CD 10",
          "desc": "TR DES CD 10, criatura Grande ou menor visível a até 4,5 m. Falha: Contida até a rede ser destruída (CA 10, 5 PV, Imune a Concussão/Veneno/Psíquico) ou solta com ação de Atletismo CD 10."
        }
      ],
      "reactions": [
        {
          "name": "Escudo Pegajoso",
          "save": "FOR CD 11",
          "desc": "Gatilho: criatura erra ataque corpo a corpo com arma contra o kuo-toa. TR FOR CD 11: a arma gruda no escudo (alvo fica Agarrado se não largar; soltar exige ação de Atletismo CD 11)."
        }
      ],
      "lore": "Fanáticos pisciformes das profundezas que capturam prisioneiros com escudos pegajosos e redes para seus deuses bizarros."
    },
    {
      "id": "mm24_smoke_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit da Fumaça",
      "en": "Smoke Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 12,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 12,
        "INT": 10,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Primordial (Auran, Ignan)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR CON CD 11, emanação de 1,5 m. Falha: Envenenado até o fim do próximo turno dele."
        }
      ],
      "actions": [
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
          "name": "Sopro de Brasas (Recarga 6)",
          "save": "DES CD 11",
          "desc": "TR DES CD 11, criatura visível a até 4,5 m. Falha: Cego até o fim do próximo turno do mephit."
        }
      ],
      "lore": "Mephits fugidios de cinzas e ar quente que zombam de viajantes enganados."
    },
    {
      "id": "mm24_mud_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit da Lama",
      "en": "Mud Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "fly": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 12,
        "CON": 12,
        "INT": 9,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 3
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Aquan, Terran)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 11, emanação de 1,5 m. Falha: Contido até o fim do próximo turno dele."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Concussão."
        },
        {
          "name": "Sopro de Lama (Recarga 6)",
          "save": "DES CD 11",
          "desc": "TR DES CD 11, criatura visível a até 4,5 m. Falha: Contida até o fim do próximo turno do mephit."
        }
      ],
      "lore": "Criaturas elementais grosseiras de terra e água que adoram arruinar pertences e contaminar mantimentos."
    },
    {
      "id": "mm24_steam_mephit",
      "source": "MM 2024",
      "priority": 1,
      "name": "Mephit do Vapor",
      "en": "Steam Mephit",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 10,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "fly": 9
      },
      "attrs": {
        "FOR": 5,
        "DES": 11,
        "CON": 10,
        "INT": 11,
        "SAB": 10,
        "CAR": 12
      },
      "skills": {
        "Furtividade": 2
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Primordial (Aquan, Ignan)",
      "habitats": [
        "Planos (Planos Elementais)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Forma Turva",
          "desc": "Jogadas de ataque contra o mephit têm Desvantagem (salvo se Incapacitado)."
        },
        {
          "name": "Explosão Mortal",
          "desc": "Explode ao morrer. TR DES CD 10, emanação de 1,5 m. Falha: 5 (2d4) Fogo (metade em sucesso)."
        }
      ],
      "actions": [
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Cortante",
          "extraDmg": "1d4 Fogo",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) Cortante mais 2 (1d4) Fogo."
        },
        {
          "name": "Sopro de Vapor (Recarga 6)",
          "save": "CON CD 10",
          "dmg": "2d4",
          "dmgType": "Fogo",
          "desc": "TR CON CD 10, cone de 4,5 m. Falha: 5 (2d4) Fogo e deslocamento reduzido em 3 m até o fim do próximo turno do mephit (metade em sucesso; estar submerso não concede Resistência)."
        }
      ],
      "lore": "Mephits arrogantes de vapor escaldante que enganam mortais para receber favores e nunca pagam."
    },
    {
      "id": "mm24_modron_duodrone",
      "source": "MM 2024",
      "priority": 1,
      "name": "Modron Duodrone",
      "en": "Modron Duodrone",
      "size": "Médio",
      "type": "Constructo",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "1/4",
      "ac": 15,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 13,
        "CON": 12,
        "INT": 6,
        "SAB": 10,
        "CAR": 7
      },
      "conditionImmunities": [
        "Enfeitiçado"
      ],
      "senses": "Visão Verdadeira 36 m; Percepção passiva 10",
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
          "desc": "Faz dois ataques de Lâmina Mecânica."
        },
        {
          "name": "Lâmina Mecânica",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "9 m",
          "dmg": "1d6+1",
          "dmgType": "Energia",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou distância 9 m. Acerto: 4 (1d6 + 1) Energia. Acerto ou Erro: retorna magicamente à mão após ataque à distância."
        }
      ],
      "lore": "Modrons capazes de cumprir duas tarefas simultâneas que supervisionam equipes de monodrones."
    },
    {
      "id": "mm24_pixie",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pixie",
      "en": "Pixie",
      "size": "Miúdo",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/4",
      "ac": 15,
      "hp": 9,
      "hpFormula": "6d4 - 6",
      "initBonus": 5,
      "speed": {
        "walk": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 20,
        "CON": 8,
        "INT": 10,
        "SAB": 14,
        "CAR": 15
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Percepção passiva 14",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Arcana",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em testes de resistência contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Pó de Fada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "18 m",
          "dmg": "1",
          "dmgType": "Radiante",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou distância 18 m. Acerto: 1 Radiante, e o alvo fica Enfeitiçado ou Envenenado (escolha da pixie) até o início do próximo turno da pixie."
        },
        {
          "name": "Conjuração",
          "desc": "Carisma (CD 12), sem componentes materiais. À vontade: Luzes Dançantes, Druidismo, Invisibilidade (apenas pessoal). 1/dia cada: Detectar Pensamentos, Voo, Sono."
        }
      ],
      "lore": "Fadinhas diminutas de asas translúcidas que observam viajantes invisivelmente e pregam peças nos mal-intencionados."
    },
    {
      "id": "mm24_pseudodragon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pseudodragão",
      "en": "Pseudodragon",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/4",
      "ac": 14,
      "hp": 10,
      "hpFormula": "3d4 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 4.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 15,
        "CON": 13,
        "INT": 10,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Entende Comum e Dracônico, mas não fala",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Colina",
        "Montanha",
        "Urbano"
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
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Ferrão",
          "save": "CON CD 12",
          "dmg": "2d4",
          "dmgType": "Veneno",
          "desc": "TR CON CD 12, criatura visível a até 1,5 m. Falha: 5 (2d4) Veneno e Envenenado por 1 hora. Falha por 5 ou mais: também fica Inconsciente até sofrer dano ou ser sacudido com uma ação."
        }
      ],
      "lore": "Pequenos dragões do tamanho de gatos cobiçados como familiares por conjuradores, exigentes quanto a mimos e guloseimas."
    },
    /* === ENTREGA 03: Monster Manual 2024 (Parte 5 + Parte 6 Monstros R-Z) === */
    {
      "id": "mm24_skeleton",
      "source": "MM 2024",
      "priority": 1,
      "name": "Esqueleto",
      "en": "Skeleton",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/4",
      "ac": 14,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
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
      "gear": [
        "Arco Curto",
        "Espada Curta"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Planos (Pendor das Sombras)",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Ossadas reanimadas por necromancia que empunham suas antigas armas como sentinelas ou soldados incansáveis."
    },
    {
      "id": "mm24_sprite",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sprite",
      "en": "Sprite",
      "size": "Miúdo",
      "type": "Fada",
      "tag": "",
      "alignment": "Neutro e Bom",
      "cr": "1/4",
      "ac": 15,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 3,
        "DES": 18,
        "CON": 10,
        "INT": 14,
        "SAB": 13,
        "CAR": 11
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 8
      },
      "senses": "Percepção passiva 13",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Floresta",
        "Planos (Agrestia das Fadas)"
      ],
      "treasure": "Armamentos",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Espada Agulha",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Arco Encantador",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "12/48 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +6, alcance 12/48 m. Acerto: 1 Perfurante, e o alvo fica Enfeitiçado até o início do próximo turno do sprite."
        },
        {
          "name": "Visão do Coração",
          "save": "CAR CD 10",
          "desc": "TR CAR CD 10, criatura visível a até 1,5 m (Celestiais, Corruptores e Mortos-Vivos falham automaticamente). Falha: o sprite conhece as emoções e o alinhamento do alvo."
        },
        {
          "name": "Invisibilidade",
          "desc": "Lança Invisibilidade em si mesmo sem componentes usando Carisma."
        }
      ],
      "lore": "Pequenos guerreiros feéricos alados que julgam o coração dos viajantes e protegem florestas encantadas."
    },
    {
      "id": "mm24_troglodyte",
      "source": "MM 2024",
      "priority": 1,
      "name": "Troglodita",
      "en": "Troglodyte",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 14,
        "INT": 6,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Troglodita",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Fedor",
          "desc": "TR CON CD 12 para qualquer criatura não troglodita que inicie o turno em emanação de 1,5 m. Falha: Envenenada até o início do próximo turno dela. Sucesso: imune ao Fedor de todos os trogloditas por 1 hora."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        }
      ],
      "lore": "Caçadores reptilianos camaleônicos do Subterrâneo envoltos em um fedor nauseante."
    },
    {
      "id": "mm24_zombie",
      "source": "MM 2024",
      "priority": 1,
      "name": "Zumbi",
      "en": "Zombie",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 8,
      "hp": 15,
      "hpFormula": "2d8 + 6",
      "initBonus": -2,
      "speed": {
        "walk": 6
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
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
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
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Concussão."
        }
      ],
      "lore": "Cadáveres reanimados implacáveis e resistentes que obedecem ordens simples sem hesitação."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_elk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Alce",
      "en": "Elk",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 11,
      "hpFormula": "2d10",
      "initBonus": 0,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 16,
        "DES": 10,
        "CON": 11,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Concussão; se Grande ou menor e o alce se moveu 6 m+ em linha reta antes, causa 3 (1d6) Concussão extra e fica Caído."
        }
      ],
      "lore": "Cervídeo de grande porte dotado de galhada imponente."
    },
    {
      "id": "mm24_giant_wolf_spider",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aranha-Lobo Gigante",
      "en": "Giant Wolf Spider",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 12,
        "DES": 16,
        "CON": 13,
        "INT": 3,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 7
      },
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Planície",
        "Colina"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Perfurante mais 5 (2d4) Veneno."
        }
      ],
      "lore": "Aranha caçadora veloz que persegue presas no chão sem depender de teias."
    },
    {
      "id": "mm24_riding_horse",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo de Montaria",
      "en": "Riding Horse",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 13,
      "hpFormula": "2d10 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 18
      },
      "attrs": {
        "FOR": 16,
        "DES": 13,
        "CON": 12,
        "INT": 2,
        "SAB": 11,
        "CAR": 7
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d8+3",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 7 (1d8 + 3) Concussão."
        }
      ],
      "lore": "Cavalo veloz adestrado para longas jornadas por estradas e planícies."
    },
    {
      "id": "mm24_draft_horse",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo de Tração",
      "en": "Draft Horse",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 15,
      "hpFormula": "2d10 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 15,
        "INT": 2,
        "SAB": 11,
        "CAR": 7
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 6 (1d4 + 4) Concussão."
        }
      ],
      "lore": "Cavalo robusto criado para puxar carroças, arados e cargas pesadas."
    },
    {
      "id": "mm24_giant_centipede",
      "source": "MM 2024",
      "priority": 1,
      "name": "Centopeia Gigante",
      "en": "Giant Centipede",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 9,
      "hpFormula": "2d6 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 5,
        "DES": 14,
        "CON": 12,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante, e o alvo fica Envenenado até o início do próximo turno da centopeia."
        }
      ],
      "lore": "Artrópode subterrâneo e urbano cuja picada injeta veneno paralisante."
    },
    {
      "id": "mm24_constrictor_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cobra Constritora",
      "en": "Constrictor Snake",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "2d10 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 12,
        "INT": 1,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante."
        },
        {
          "name": "Constrição",
          "save": "FOR CD 12",
          "dmg": "3d4",
          "dmgType": "Concussão",
          "desc": "TR FOR CD 12, criatura Média ou menor visível a até 1,5 m. Falha: 7 (3d4) Concussão e fica Agarrada (CD 12 para escapar)."
        }
      ],
      "lore": "Serpente musculosa que embosca e esmaga presas em seus anéis."
    },
    {
      "id": "mm24_giant_venomous_snake",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cobra Venenosa Gigante",
      "en": "Giant Venomous Snake",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 4,
      "speed": {
        "walk": 12,
        "swim": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 12",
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
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "3 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +6, alcance 3 m. Acerto: 6 (1d4 + 4) Perfurante mais 4 (1d8) Veneno."
        }
      ],
      "lore": "Serpente peçonhenta de grande porte capaz de dar botes rápidos a três metros."
    },
    {
      "id": "mm24_giant_owl",
      "source": "MM 2024",
      "priority": 1,
      "name": "Coruja Gigante",
      "en": "Giant Owl",
      "size": "Grande",
      "type": "Celestial",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 13,
        "DES": 15,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 10
      },
      "saves": {
        "SAB": 4
      },
      "skills": {
        "Percepção": 6,
        "Furtividade": 6
      },
      "resistances": [
        "Necrótico",
        "Radiante"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 16",
      "languages": "Celestial; entende Comum, Élfico e Silvestre, mas não os fala",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina"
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
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Sabedoria, sem componentes. À vontade: Detectar o Bem e o Mal, Detectar Magia. 1/dia: Clarividência."
        }
      ],
      "lore": "Sábias aves celestiais noturnas e videntes silenciosas das florestas."
    },
    {
      "id": "mm24_swarm_of_ravens",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Corvos",
      "en": "Swarm of Ravens",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 12,
        "INT": 5,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5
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
      "senses": "Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para um corvo Miúdo. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Bicos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante, ou 2 (1d4) se o enxame estiver Sangrando."
        },
        {
          "name": "Cacofonia (Recarga 6)",
          "save": "SAB CD 10",
          "desc": "TR SAB CD 10, uma criatura no espaço do enxame. Falha: Surda até o início do próximo turno do enxame; enquanto Surda, tem Desvantagem em testes de atributo e jogadas de ataque."
        }
      ],
      "lore": "Bando agourento de corvos que desorienta intrusos com grasnidos ensurdecedores."
    },
    {
      "id": "mm24_swarm_of_bats",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Morcegos",
      "en": "Swarm of Bats",
      "size": "Grande",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d10",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 5,
        "DES": 15,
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
        "Agarrado",
        "Paralisado",
        "Petrificado",
        "Caído",
        "Contido",
        "Atordoado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para um morcego Miúdo. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (2d4) Perfurante, ou 2 (1d4) se o enxame estiver Sangrando."
        }
      ],
      "lore": "Nuvem agitada de morcegos que emerge em revoada de cavernas e torres antigas."
    },
    {
      "id": "mm24_swarm_of_rats",
      "source": "MM 2024",
      "priority": 1,
      "name": "Enxame de Ratos",
      "en": "Swarm of Rats",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Miúdos",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 14,
      "hpFormula": "4d8 - 4",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 11,
        "CON": 9,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "saves": {
        "DES": 2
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Enxame",
          "desc": "Pode ocupar o espaço de outra criatura e passar por aberturas suficientes para um rato Miúdo. Não recupera PV nem ganha PV temporários."
        }
      ],
      "actions": [
        {
          "name": "Mordidas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "2d4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 5 (2d4) Perfurante, ou 2 (1d4) se o enxame estiver Sangrando."
        }
      ],
      "lore": "Maré chiante de roedores famintos que infesta esgotos, catacumbas e navios."
    },
    {
      "id": "mm24_boar",
      "source": "MM 2024",
      "priority": 1,
      "name": "Javali",
      "en": "Boar",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 13,
        "DES": 11,
        "CON": 14,
        "INT": 2,
        "SAB": 9,
        "CAR": 5
      },
      "senses": "Percepção passiva 9",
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
          "desc": "Enquanto Sangrando, tem Vantagem em jogadas de ataque."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d6 + 1) Perfurante; se Médio ou menor e o javali se moveu 6 m+ em linha reta antes, causa 3 (1d6) Perfurante extra e fica Caído."
        }
      ],
      "lore": "Suíno selvagem territorial que investe com presas afiadas e luta com fúria quando ferido."
    },
    {
      "id": "mm24_giant_lizard",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lagarto Gigante",
      "en": "Giant Lizard",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "DES": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Réptil escalador de grande porte frequentemente domado como montaria no Subterrâneo."
    },
    {
      "id": "mm24_wolf",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lobo",
      "en": "Wolf",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 15,
        "CON": 12,
        "INT": 3,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante; se Médio ou menor, fica Caído."
        }
      ],
      "lore": "Predador canino astuto que caça em alcateias disciplinadas por florestas e colinas."
    },
    {
      "id": "mm24_giant_bat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Morcego Gigante",
      "en": "Giant Bat",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d10",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 15,
        "DES": 16,
        "CON": 11,
        "INT": 2,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Percepção às Cegas 36 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Morcego predador de envergadura imensa que habita cavernas profundas e ruínas sombrias."
    },
    {
      "id": "mm24_panther",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pantera",
      "en": "Panther",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 3,
      "speed": {
        "walk": 15,
        "climb": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 10,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Dilacerar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza a ação Desengajar ou Esconder-se."
        }
      ],
      "lore": "Felino furtivo e escalador de selvas e montanhas (também usado para pumas e leopardos)."
    },
    {
      "id": "mm24_pteranodon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Pteranodonte",
      "en": "Pteranodon",
      "size": "Médio",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 10,
        "INT": 2,
        "SAB": 9,
        "CAR": 5
      },
      "skills": {
        "Percepção": 1
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Planície",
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
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante."
        }
      ],
      "lore": "Réptil voador pré-histórico de asas membranosas que realiza rasantes sobre falésias e planícies."
    },
    {
      "id": "mm24_giant_frog",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sapo Gigante",
      "en": "Giant Frog",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 13,
        "CON": 11,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 12",
      "languages": "Nenhum",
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
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante; se Médio ou menor, fica Agarrado (CD 11 para escapar)."
        },
        {
          "name": "Engolir",
          "desc": "Engole alvo Pequeno ou menor que esteja Agarrado (Cego, Contido, Cobertura Total; sapo não pode morder enquanto engole). Ao final do próximo turno do sapo, sofre 5 (2d4) Ácido; se não morrer, o sapo o regurgita Caído."
        }
      ],
      "lore": "Anfíbio predador de pântanos capaz de saltar longas distâncias e engolir criaturas pequenas inteiras."
    },
    {
      "id": "mm24_giant_badger",
      "source": "MM 2024",
      "priority": 1,
      "name": "Texugo Gigante",
      "en": "Giant Badger",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 15,
      "hpFormula": "2d8 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 13,
        "DES": 10,
        "CON": 17,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
      },
      "skills": {
        "Percepção": 3
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Perfurante."
        }
      ],
      "lore": "Escavador robusto e destemido que defende sua toca ferozmente."
    },
    /* === ENTREGA 06: Mordenkainen Presents: Monsters of the Multiverse (Parte 2) === */
    {
      "id": "mpmm_ox",
      "source": "MPMM",
      "priority": 2,
      "name": "Boi",
      "en": "Ox",
      "size": "Grande",
      "type": "Besta",
      "tag": "Gado",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 15,
      "hpFormula": "2d10 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Animal de Carga",
          "desc": "Conta como um tamanho maior para determinar sua capacidade de carga."
        }
      ],
      "actions": [
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante, mais 7 (2d6) Perfurante se moveu 6 m+ em linha reta antes."
        }
      ],
      "lore": "Gado domesticado robusto utilizado em fazendas, transporte e tração de carroças."
    },
    {
      "id": "mpmm_derro",
      "source": "MPMM",
      "priority": 2,
      "name": "Derro",
      "en": "Derro",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 12,
        "INT": 11,
        "SAB": 5,
        "CAR": 9
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 7",
      "languages": "Anão, Subcomum",
      "habitats": [
        "Montanha",
        "Subterrâneo"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Resistência a Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Lança de Gancho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 3 (1d6) Perfurante; se Médio ou menor, pode optar por não causar dano e derrubar o alvo (Caído)."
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
      "lore": "Descendente degenerado de anões retorcidos por energia psiônica ilitíde que vagueia em bandos cruéis pelo Subterrâneo."
    },
    {
      "id": "mpmm_dimetrodon",
      "source": "MPMM",
      "priority": 2,
      "name": "Dimetrodon",
      "en": "Dimetrodon",
      "size": "Médio",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 15,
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
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 9 (2d6 + 2) Perfurante."
        }
      ],
      "lore": "Réptil pré-histórico de vela dorsal que caça em orlas e águas rasas como um crocodilo."
    },
    {
      "id": "mpmm_hadrosaurus",
      "source": "MPMM",
      "priority": 2,
      "name": "Hadrossauro",
      "en": "Hadrosaurus",
      "size": "Grande",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 19,
      "hpFormula": "3d10 + 3",
      "initBonus": 0,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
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
        "Planície",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Cauda",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d10+2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 7 (1d10 + 2) Concussão."
        }
      ],
      "lore": "Dinossauro herbívoro de crista óssea que pode ser domado como montaria se criado desde filhote."
    },
    {
      "id": "mpmm_deep_rothe",
      "source": "MPMM",
      "priority": 2,
      "name": "Rothé das Profundezas",
      "en": "Deep Rothé",
      "size": "Médio",
      "type": "Besta",
      "tag": "Gado",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 18,
        "DES": 10,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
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
          "name": "Animal de Carga",
          "desc": "Conta como um tamanho maior para determinar sua capacidade de carga."
        }
      ],
      "actions": [
        {
          "name": "Chifres",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 7 (1d6 + 4) Perfurante, mais 7 (2d6) Perfurante se moveu 6 m+ em linha reta antes."
        },
        {
          "name": "Luzes Dançantes",
          "desc": "Conjura Luzes Dançantes (SAB) sem componentes materiais."
        }
      ],
      "lore": "Gado do Subterrâneo que se comunica através da magia Luzes Dançantes."
    },
    {
      "id": "mpmm_velociraptor",
      "source": "MPMM",
      "priority": 2,
      "name": "Velocirraptor",
      "en": "Velociraptor",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "Dinossauro",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 10,
      "hpFormula": "3d4 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 13,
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
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Grupo",
          "desc": "Vantagem em ataques contra uma criatura se ao menos um aliado não Incapacitado estiver a até 1,5 m dela."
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
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante."
        }
      ],
      "lore": "Pequeno dinossauro emplumado e agressivo que caça em bandos coordenados para abater presas maiores."
    },
    /* === ENTREGA 07: Mordenkainen Presents: Monsters of the Multiverse (Parte 3) === */
    {
      "id": "mpmm_gnoll_witherling",
      "source": "MPMM",
      "priority": 2,
      "name": "Gnoll Descarnado",
      "en": "Gnoll Witherling",
      "size": "Médio",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 8,
        "CON": 12,
        "INT": 5,
        "SAB": 5,
        "CAR": 5
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado",
        "Exaustão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 7",
      "languages": "Entende Gnoll, mas não fala",
      "habitats": [
        "Ártico",
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Natureza Incomum",
          "desc": "Não precisa comer, beber, dormir ou respirar."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz dois ataques de Mordida ou Clava com Espinhos."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Necrótico."
        },
        {
          "name": "Clava com Espinhos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Frenesi",
          "desc": "Quando reduz uma criatura a 0 PV com ataque corpo a corpo em seu turno, move-se até metade do deslocamento e faz um ataque de Mordida."
        }
      ],
      "reactions": [
        {
          "name": "Golpe Vingativo",
          "desc": "Quando um gnoll cai a 0 PV a até 9 m, faz um ataque de Mordida ou Clava com Espinhos."
        }
      ],
      "lore": "Esqueleto de gnoll devorado por sua própria matilha e reanimado pelos rituais profanos de Yeenoghu."
    },
    {
      "id": "mpmm_grung",
      "source": "MPMM",
      "priority": 2,
      "name": "Grung",
      "en": "Grung",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 15,
        "INT": 10,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Atletismo": 2,
        "Furtividade": 4,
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
      "treasure": "Individual",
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "2d4 Veneno",
          "desc": "Ataque Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 6/18 m. Acerto: 4 (1d4 + 2) Perfurante mais 5 (2d4) Veneno."
        }
      ],
      "lore": "Povo-sapo arbóreo colorido das selvas cuja pele secreta venenos com efeitos variados por cor."
    },
    {
      "id": "mpmm_the_wretched",
      "source": "MPMM",
      "priority": 2,
      "name": "Jurado da Angústia Miserável",
      "en": "The Wretched",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 15,
      "hp": 10,
      "hpFormula": "4d6 - 4",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 7,
        "DES": 12,
        "CON": 9,
        "INT": 5,
        "SAB": 6,
        "CAR": 5
      },
      "resistances": [
        "Concussão/Perfurante/Cortante sob meia-luz ou escuridão"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Subterrâneo",
        "Urbano",
        "Planar (Sombral)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Grupo Miseráveis",
          "desc": "Vantagem em ataques se aliado não Incapacitado estiver a até 1,5 m do alvo; caso contrário, Desvantagem."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d10+1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (1d10 + 1) Perfurante e gruda no alvo (causa 6 [1d10 + 1] Necrótico no início de cada turno do jurado; ação para desprender)."
        }
      ],
      "lore": "Pequena criatura desesperada do Sombral que caça em enxames para sugar força vital."
    },
    {
      "id": "mpmm_kobold_inventor",
      "source": "MPMM",
      "priority": 2,
      "name": "Kobold Inventor",
      "en": "Kobold Inventor",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 12,
        "INT": 14,
        "SAB": 10,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Floresta",
        "Colina",
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Individual",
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
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +4, alcance 9/36 m. Acerto: 4 (1d4 + 2) Concussão."
        },
        {
          "name": "Invenção de Armas (1/Dia cada opção)",
          "desc": "Usa 1 engenhoca improvisada (1d8): 1 Ácido (+4, 1,5/6 m, 2d6 Ácido); 2 Fogo de Alquimista (+4, 1d4 Fogo/turno até DES CD 10); 3 Cesta de Centopeias (Enxame de Insetos 11 PV); 4 Pote de Lodo Verde (+4, 1d10 Ácido + 1d10/turno até remover); 5 Pote de Larvas Pútridas; 6 Escorpião no Palito (+4, 1 Perf. + CON CD 9 ou 1d8 Veneno); 7 Gambá na Gaiola (CON CD 9 ou Incapacitado 1 min); 8 Bolsa com Ninho de Vespa (Enxame de Insetos 11 PV)."
        }
      ],
      "lore": "Engenheiro improvisador kobold carregado de potes de lodo, insetos, escorpiões e bombas alquímicas."
    },
    {
      "id": "mpmm_apprentice_wizard",
      "source": "MPMM",
      "priority": 2,
      "name": "Mago Aprendiz",
      "en": "Apprentice Wizard",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/4",
      "ac": 10,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 10,
        "CON": 10,
        "INT": 14,
        "SAB": 10,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 4,
        "História": 4
      },
      "senses": "Percepção passiva 10",
      "languages": "Um idioma qualquer (geralmente Comum)",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [],
      "actions": [
        {
          "name": "Explosão Arcana",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 4,
          "reach": "1,5 m",
          "range": "36 m",
          "dmg": "1d10+2",
          "dmgType": "Energia",
          "desc": "Ataque Mágico Corpo a Corpo ou à Distância: +4, alcance 1,5 m ou 36 m. Acerto: 7 (1d10 + 2) Energia."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 12. À vontade: Mãos Mágicas, Prestidigitação Arcana. 1/dia cada: Armadura Arcana (CA 13), Disfarçar-se, Mãos Flamejantes."
        }
      ],
      "lore": "Estudante novato de magia arcana que serve mestres experientes em academias e torres."
    },
    /* === ENTREGA 08: Mordenkainen Presents: Monsters of the Multiverse (Parte 4) === */
    {
      "id": "mpmm_oblex_spawn",
      "source": "MPMM",
      "priority": 2,
      "name": "Cria de Oblexo",
      "en": "Oblex Spawn",
      "size": "Miúdo",
      "type": "Gosma",
      "tag": "",
      "alignment": "Leal e Mau",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d4 + 8",
      "initBonus": 3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 15,
        "INT": 14,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "INT": 4,
        "CAR": 2
      },
      "conditionImmunities": [
        "Caído",
        "Cego",
        "Enfeitiçado",
        "Exaustão",
        "Surdo"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 12",
      "languages": "Nenhum",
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
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Psíquico",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 5 (1d4 + 3) Concussão mais 2 (1d4) Psíquico."
        }
      ],
      "lore": "Gosma psíquica jovem criada por devoradores de mentes que caça memórias para amadurecer."
    },
    {
      "id": "mpmm_male_steeder",
      "source": "MPMM",
      "priority": 2,
      "name": "Montaranha Macho",
      "en": "Male Steeder",
      "size": "Médio",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 14,
        "INT": 2,
        "SAB": 10,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 5,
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Perfurante",
          "extraDmg": "1d8 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 6 (1d8 + 2) Perfurante mais 4 (1d8) Veneno."
        },
        {
          "name": "Perna Pegajosa",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "desc": "Alvo Pequeno ou Miúdo fica grudado e Agarrado (CD 12; máx. 1)."
        }
      ],
      "lore": "Aranha subterrânea menor usada como animal de tração pelos duergar."
    },
    {
      "id": "mpmm_star_spawn_grue",
      "source": "MPMM",
      "priority": 2,
      "name": "Prole Estelar Grue",
      "en": "Star Spawn Grue",
      "size": "Pequeno",
      "type": "Aberração",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 13,
        "CON": 10,
        "INT": 9,
        "SAB": 11,
        "CAR": 6
      },
      "immunities": [
        "Psíquico"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Dialeto Obscuro",
      "habitats": [
        "Montanha",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Aura de Guinchos",
          "desc": "Não-aberrações a até 6 m têm Desvantagem em salvaguardas e em ataques contra criaturas que não sejam prole estelar grue."
        }
      ],
      "actions": [
        {
          "name": "Mordida Desconcertante",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2d4+1",
          "dmgType": "Perfurante",
          "save": "SAB CD 10",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 6 (2d4 + 1) Perfurante; TR SAB CD 10 ou ataques contra o alvo têm Vantagem até o início do próximo turno da grue."
        }
      ],
      "lore": "Criatura aberrante sorridente e espinhosa cujos guinchos psíquicos desorientam não-aberrações próximas."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_tortle",
      "source": "MPMM",
      "priority": 2,
      "name": "Tortuga",
      "en": "Tortle",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/4",
      "ac": 17,
      "hp": 22,
      "hpFormula": "4d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 12,
        "INT": 11,
        "SAB": 13,
        "CAR": 12
      },
      "skills": {
        "Atletismo": 4,
        "Sobrevivência": 3
      },
      "senses": "Percepção passiva 11",
      "languages": "Aquan, Comum",
      "habitats": [
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Prender a Respiração",
          "desc": "Pode prender a respiração por 1 hora."
        }
      ],
      "actions": [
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
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 2,
          "range": "24/96 m",
          "dmg": "1d8",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +2, alcance 24/96 m. Acerto: 4 (1d8) Perfurante."
        },
        {
          "name": "Casco Defensivo",
          "desc": "Retrai-se no casco (+4 CA, Vantagem em TR FOR/CON; fica Caído, desl. 0, Desv. em TR DES, sem Reações; só pode sair como Ação Bônus)."
        }
      ],
      "lore": "Viajante bípede de carapaça natural que percorre costas e terras distantes carregando sua casa nas costas."
    },
    {
      "id": "mpmm_vegepygmy",
      "source": "MPMM",
      "priority": 2,
      "name": "Vegepigmeu",
      "en": "Vegepygmy",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 13,
        "INT": 6,
        "SAB": 11,
        "CAR": 7
      },
      "skills": {
        "Furtividade": 4,
        "Percepção": 2
      },
      "resistances": [
        "Elétrico",
        "Perfurante"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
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
          "desc": "Recupera 3 PV no início do turno (bloqueado se sofrer Frio, Fogo ou Necrótico)."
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
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +4, alcance 9/36 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Criatura fúngica nascida de cadáveres mortos por bolor ferrugem que habita florestas sombrias e cavernas úmidas."
    },
    /* === ENTREGA 10: MToF Exclusivo + Tome of Beasts (Parte 1) === */
    {
      "id": "tob_red_banded_line_spider",
      "source": "ToB",
      "priority": 4,
      "name": "Aranha Linha-Rubra",
      "en": "Red-Banded Line Spider",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 10,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 5,
        "Percepção": 2
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Escalada Aracnídea",
          "desc": "Pode escalar superfícies difíceis, inclusive tetos, sem teste de atributo."
        },
        {
          "name": "Passo da Teia",
          "desc": "Ignora restrições de movimento causadas por teias."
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
          "save": "CON CD 10",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante; TR CON CD 10 ou 3 (1d6) Veneno e Envenenado até próx. turno (alvo já envenenado falha automaticamente e sofre +1d6 Veneno)."
        },
        {
          "name": "Linha de Balanço",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "18 m",
          "desc": "Estando acima do alvo (3 m+), balança até ele e faz Mordida com Vantagem."
        }
      ],
      "lore": "Pequena aranha caçadora de abdômen listrado de vermelho que despenca de linhas adesivas sobre presas."
    },
    {
      "id": "tob_roachling_skirmisher",
      "source": "ToB",
      "priority": 4,
      "name": "Baráteo Escaramuçador",
      "en": "Roachling Skirmisher",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Baráteo",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 7.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 11,
        "INT": 10,
        "SAB": 9,
        "CAR": 8
      },
      "saves": {
        "DES": 4,
        "CON": 2
      },
      "skills": {
        "Acrobacia": 4,
        "Furtividade": 6
      },
      "senses": "Sentido Sísmico 3 m, Visão no Escuro 18 m; Percepção passiva 9",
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
          "name": "Espada Curta",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Dardo",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +4, alcance 6/18 m. Acerto: 4 (1d4 + 2) Perfurante."
        }
      ],
      "lore": "Humanoide pequeno de carapaça dorsal e antenas famoso por táticas sujas e furtividade em esgotos."
    },
    {
      "id": "mtof_abyssal_wretch",
      "source": "MToF",
      "priority": 3,
      "name": "Miserável Abissal",
      "en": "Abyssal Wretch",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Demônio",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 11,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": 1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 9,
        "DES": 12,
        "CON": 11,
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
      "senses": "Visão no Escuro 36 m; Percepção passiva 9",
      "languages": "Entende Abissal, mas não fala",
      "habitats": [
        "Planar (Abismo)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d8+1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 5 (1d8 + 1) Cortante."
        }
      ],
      "lore": "Demônio deformado e miserável gerado a partir de vítimas mortas pela praga corruptora dos rutterkins."
    },
    /* === ENTREGA 11: Tome of Beasts (Parte 2) === */
    {
      "id": "tob_kalke",
      "source": "ToB",
      "priority": 4,
      "name": "Calque",
      "en": "Kalke",
      "size": "Pequeno",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 14,
      "hp": 9,
      "hpFormula": "2d6 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 17,
        "CON": 12,
        "INT": 13,
        "SAB": 7,
        "CAR": 13
      },
      "skills": {
        "Percepção": 0,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
      "languages": "Abissal, Comum, Infernal",
      "habitats": [
        "Floresta",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Arcano",
      "traits": [
        {
          "name": "Detectar Conjuração",
          "desc": "Sente conjuração de magias não inatas num raio de 8 km."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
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
        }
      ],
      "bonusActions": [
        {
          "name": "Extinção de Chamas",
          "desc": "Apaga velas, lamparinas e pequenas fogueiras a até 36 m."
        }
      ],
      "lore": "Peste ínfera de cabeça de bode e corpo de babuíno que rouba componentes de magos para encenar rituais caóticos."
    },
    {
      "id": "tob_garroter_crab",
      "source": "ToB",
      "priority": 4,
      "name": "Caranguejo Estrangulador",
      "en": "Garroter Crab",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d4 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "swim": 6
      },
      "attrs": {
        "FOR": 7,
        "DES": 14,
        "CON": 14,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "immunities": [
        "Psíquico"
      ],
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano"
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
          "name": "Garra-Chicote",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante e Agarrado (CD 8; enquanto agarrado, não pode falar nem usar componentes verbais)."
        }
      ],
      "lore": "Caranguejo agressivo de água doce cuja garra direita articulada estrangula presas como um chicote farpado."
    },
    {
      "id": "tob_clurichaun",
      "source": "ToB",
      "priority": 4,
      "name": "Clurichaun",
      "en": "Clurichaun",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 22,
      "hpFormula": "4d4 + 12",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 13,
        "DES": 12,
        "CON": 16,
        "INT": 10,
        "SAB": 8,
        "CAR": 16
      },
      "saves": {
        "CON": 5
      },
      "skills": {
        "Furtividade": 3,
        "Percepção": 1
      },
      "conditionImmunities": [
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Comum, Élfico, Silvestre",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Sorte de Clurichaun",
          "desc": "Soma modificadores de DES e CAR à sua CA (já incluído)."
        },
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        }
      ],
      "actions": [
        {
          "name": "Golpe Desarmado",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 2 Concussão."
        },
        {
          "name": "Arma Improvisada",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo ou à Distância: +3, alcance 1,5 m ou 6/18 m. Acerto: 3 (1d4 + 1) Concussão/Cortante/Perfurante."
        },
        {
          "name": "Conjuração Inata",
          "desc": "Carisma, CD 13 (requer álcool). À vontade: Amigos, Ilusão Menor, Purificar Alimentos e Bebidas, Reparar, Zombaria Perversa. 1/dia cada: Acalmar Emoções, Heroísmo, Sono, Sugestão, Turvar."
        }
      ],
      "lore": "Feérico arruaceiro e beberrão de adegas que protege vinhos se bem tratado e só vai embora se derrotado numa disputa de bebida."
    },
    {
      "id": "tob_swamp_adder",
      "source": "ToB",
      "priority": 4,
      "name": "Jararaca do Pântano",
      "en": "Swamp Adder",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 12,
        "INT": 1,
        "SAB": 10,
        "CAR": 4
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem do Pântano",
          "desc": "Vantagem em Furtividade em terreno pantanoso."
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
          "save": "CON CD 11",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante; TR CON CD 11 ou Envenenado e Paralisado, sofrendo 3 (1d6) Veneno no início de cada turno (repete TR ao fim do turno)."
        }
      ],
      "lore": "Serpente de faixa amarela dos charcos sulistas cobiçada no mercado negro por seu veneno paralisante."
    },
    /* === ENTREGA 12: Tome of Beasts (Parte 3) === */
    {
      "id": "tob_dipsa",
      "source": "ToB",
      "priority": 4,
      "name": "Dipsa",
      "en": "Dipsa",
      "size": "Miúdo",
      "type": "Gosma",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 15,
      "hp": 27,
      "hpFormula": "6d4 + 12",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "climb": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 17,
        "CON": 14,
        "INT": 1,
        "SAB": 6,
        "CAR": 1
      },
      "skills": {
        "Furtividade": 7
      },
      "resistances": [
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
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfa",
          "desc": "Passa por espaços de 2,5 cm sem se espremer."
        },
        {
          "name": "Mordida Discreta",
          "desc": "Vítima precisa de Percepção CD 15 para perceber o ataque ou dano."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 7,
          "reach": "0 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +7, alvo no seu espaço. Acerto: 1 Perfurante e gruda (3 [1d6] Ácido/rodada; TR CON CD 12 ou PV máx. reduzidos igualmente até Restauração Menor)."
        }
      ],
      "bonusActions": [
        {
          "name": "Translúcidas",
          "desc": "Realiza a ação Esconder-se."
        }
      ],
      "lore": "Gosma tubular minúscula confundida com cobra cuja mordida anestésica dissolve a vítima por dentro sem ser percebida."
    },
    /* === ENTREGA 13: Tome of Beasts (Parte 4) === */
    {
      "id": "tob_erina_scrounger",
      "source": "ToB",
      "priority": 4,
      "name": "Erina Surrupiador",
      "en": "Erina Scrounger",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Erina",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "burrow": 6
      },
      "attrs": {
        "FOR": 9,
        "DES": 12,
        "CON": 14,
        "INT": 13,
        "SAB": 10,
        "CAR": 11
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Erina",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina",
        "Urbano"
      ],
      "treasure": "Individual",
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
          "desc": "Inimigo que o acerte corpo a corpo a 1,5 m sofre 2 (1d4) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante."
        },
        {
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Ataque à Distância: +3, alcance 9/36 m. Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Pequeno porcoespinhano escavador curioso e pacífico que vive em tocas comunitárias e coleta apenas o que precisa."
    },
    {
      "id": "tob_shadow_fey",
      "source": "ToB",
      "priority": 4,
      "name": "Feérico das Sombras",
      "en": "Shadow Fey",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Elfo",
      "alignment": "Leal e Mau",
      "cr": "1/4",
      "ac": 15,
      "hp": 31,
      "hpFormula": "7d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 14,
        "CON": 10,
        "INT": 11,
        "SAB": 11,
        "CAR": 13
      },
      "skills": {
        "Arcanismo": 2,
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum, Élfico, Umbralês",
      "habitats": [
        "Floresta",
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
      "lore": "Elfo corrompido do Plano das Sombras (Scáthsidhe) que controla as secretas estradas de sombras."
    },
    {
      "id": "tob_dust_goblin",
      "source": "ToB",
      "priority": 4,
      "name": "Goblin da Poeira",
      "en": "Dust Goblin",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Goblinoide",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 14,
      "hp": 5,
      "hpFormula": "1d6 + 2",
      "initBonus": 3,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 14,
        "INT": 10,
        "SAB": 8,
        "CAR": 8
      },
      "skills": {
        "Furtividade": 7
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 9",
      "languages": "Comum, Goblin",
      "habitats": [
        "Deserto",
        "Colina"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Deturpado",
          "desc": "Ao atacar de um esconderijo, alvo faz TR SAB CD 10 ou fica Amedrontado até fim do próximo turno."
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
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Besta Leve",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "24/96 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Ataque à Distância: +5, alcance 24/96 m. Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "Goblin esguio e destemido dos ermos mágicos que usa elmos de crânio, alia-se a aberrações e assusta vítimas ao emboscá-las."
    },
    {
      "id": "tob_azza_gremlin",
      "source": "ToB",
      "priority": 4,
      "name": "Gremlin Azza",
      "en": "Azza Gremlin",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 5,
        "DES": 18,
        "CON": 10,
        "INT": 12,
        "SAB": 13,
        "CAR": 10
      },
      "immunities": [
        "Elétrico",
        "Trovão"
      ],
      "senses": "Visão no Escuro 36 m; Percepção passiva 11",
      "languages": "Comum, Primordial",
      "habitats": [
        "Montanha",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Eletricidade Contagiosa",
          "desc": "Tocar, acertar com metal ou sofrer Descarga exige TR CON CD 10 ou atrai eletricidade por 1 min (ataques elétricos têm Vantagem, Desv. em TR elétricos e sofrer Elétrico paralisa até fim do próx. turno; repete TR ao fim do turno)."
        }
      ],
      "actions": [
        {
          "name": "Descarga Elétrica",
          "atkType": "Mágico Corpo a Corpo ou à Distância",
          "atkBonus": 6,
          "reach": "1,5 m",
          "range": "9 m",
          "dmg": "1d6",
          "dmgType": "Elétrico",
          "save": "CON CD 10",
          "desc": "Ataque Mágico: +6, alcance 1,5 m ou 9 m. Acerto: 3 (1d6) Elétrico e aplica Eletricidade Contagiosa."
        }
      ],
      "reactions": [
        {
          "name": "Montaria de Raio",
          "desc": "A até 1,5 m de um efeito elétrico, teleporta-se para qualquer espaço livre dentro ou a 1,5 m dele."
        }
      ],
      "lore": "Peste feérica eletrostática que plana em campos magnéticos, cavalga relâmpagos e imanta inimigos para atrair raios."
    },
    /* === ENTREGA 14: Tome of Beasts (Parte 5) === */
    {
      "id": "tob_lemurfolk",
      "source": "ToB",
      "priority": 4,
      "name": "Lemureano",
      "en": "Lemurfolk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Lemureano",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 11,
        "INT": 12,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Acrobacia": 4,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Comum, Lemureano",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Planar Silencioso",
          "desc": "Plana 12 m por até 1 min (movendo ≥6 m/turno) com Vantagem em Furtividade."
        },
        {
          "name": "Ataque Furtivo (1/Turno)",
          "desc": "+3 (1d6) de dano com arma quando tem Vantagem ou aliado adjacente."
        }
      ],
      "actions": [
        {
          "name": "Adaga Kukri",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Zarabatana",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "7,5/30 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "save": "CON CD 13",
          "desc": "Ataque à Distância: +4, alcance 7,5/30 m. Acerto: 4 (1d4 + 2) Perfurante; TR CON CD 13 ou Envenenado e Inconsciente por 1d4 h (ação acorda, mantém veneno)."
        }
      ],
      "lore": "Pequeno humanoide símio noturno (kaguani) que plana silenciosamente pelas copas da selva usando zarabatanas soníferas."
    },
    {
      "id": "tob_suturefly",
      "source": "ToB",
      "priority": 4,
      "name": "Libéstura",
      "en": "Suturefly",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 1,
        "DES": 19,
        "CON": 10,
        "INT": 1,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Camuflagem",
          "desc": "Vantagem em Furtividade em florestas."
        },
        {
          "name": "Detectam Blasfêmias",
          "desc": "Detecta mentiras ou blasfêmias em voz alta a até 30 m (TR CAR CD 13 evita atraí-la)."
        }
      ],
      "actions": [
        {
          "name": "Costura",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +6, alcance 1,5 m. Acerto: 1 Perfurante e costura boca, narinas ou olhos com a própria pele (reabrir exige 2 ações com lâmina e causa 2 Cortante; boca + narinas fechadas iniciam sufocamento)."
        }
      ],
      "lore": "Libélula de asas de teia e corpo de madeira farpada que detecta mentiras e blasfêmias e costura os orifícios faciais dos culpados."
    },
    /* === ENTREGA 15: Tome of Beasts (Parte 6) === */
    {
      "id": "tob_map_mimic",
      "source": "ToB",
      "priority": 4,
      "name": "Mapa Mímico",
      "en": "Map Mimic",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "Metamorfo",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 22,
      "hpFormula": "5d4 + 10",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "fly": 4.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 14,
        "INT": 13,
        "SAB": 15,
        "CAR": 16
      },
      "immunities": [
        "Ácido"
      ],
      "conditionImmunities": [
        "Caído"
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
          "name": "Aparência Falsa",
          "desc": "Imóvel como objeto, indistinguível de um pergaminho comum."
        },
        {
          "name": "Rosto Constritor",
          "desc": "Ao tocar criatura Média ou menor, adere ao rosto (CD 13 para escapar), deixando-a Cega, Surda e sufocando."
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
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Concussão (na forma de objeto ativa Rosto Constritor)."
        },
        {
          "name": "Metamorfo",
          "desc": "Transforma-se em qualquer objeto Miúdo e plano (exibindo mapa que leva até seu mímico progenitor)."
        }
      ],
      "lore": "Filhote de mímico disfarçado de mapa do tesouro que atrai aventureiros até seu progenitor ou se gruda sufocando rostos."
    },
    {
      "id": "tob_treacle",
      "source": "ToB",
      "priority": 4,
      "name": "Melaço",
      "en": "Treacle",
      "size": "Miúdo",
      "type": "Gosma",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d4 + 12",
      "initBonus": -2,
      "speed": {
        "walk": 4.5,
        "climb": 3
      },
      "attrs": {
        "FOR": 4,
        "DES": 6,
        "CON": 17,
        "INT": 1,
        "SAB": 1,
        "CAR": 10
      },
      "skills": {
        "Enganação": 4
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 5",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Amorfo / Presença Encantadora",
          "desc": "Passa por espaços de 2,5 cm; Vantagem em Enganação contra Intuição/Percepção para manter o disfarce."
        }
      ],
      "actions": [
        {
          "name": "Mudar de Forma",
          "desc": "Assume forma e deslocamento de qualquer criatura ou objeto Miúdo inofensivo (filhote, brinquedo, coelho)."
        },
        {
          "name": "Dreno de Sangue",
          "dmg": "1d8",
          "dmgType": "Necrótico",
          "desc": "Ao tocar pele quente, drena 4 (1d8) Necrótico/hora reduzindo PV máx. sem a vítima notar até romper contato (Percepção CD 13)."
        }
      ],
      "lore": "Pequena gosma parasita pálida que imita filhotes feridos ou brinquedos para drenar o sangue de almas compassivas."
    },
    {
      "id": "tob_living_wick",
      "source": "ToB",
      "priority": 4,
      "name": "Pavio Vivo",
      "en": "Living Wick",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 28,
      "hpFormula": "8d6",
      "initBonus": 0,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 10,
        "CON": 10,
        "INT": 5,
        "SAB": 5,
        "CAR": 5
      },
      "vulnerabilities": [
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
        "Petrificado",
        "Cego",
        "Inconsciente",
        "Surdo"
      ],
      "senses": "Visão 6 m (cego além da própria luz); Percepção passiva 7",
      "languages": "Telepatia com quem acendeu seu pavio",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Controlados / Luz / Derretimento",
          "desc": "Só age aceso (luz de tocha), obedecendo quem o acendeu; perde 1 PV a cada 24 h aceso."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 3 (1d6) Concussão."
        },
        {
          "name": "Autoconsumo",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Explode em raio de 6 m causando 7 (2d6) Fogo (TR DES CD 13 metade), incendiando objetos e derretendo-se em cera."
        }
      ],
      "lore": "Estátua de cera obediente animada por um pavio mágico que perde 1 PV por dia aceso e pode detonar sob comando."
    },
    {
      "id": "tob_ramag",
      "source": "ToB",
      "priority": 4,
      "name": "Ramague",
      "en": "Ramag",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Ramague",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 27,
      "hpFormula": "6d8",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 9,
        "DES": 14,
        "CON": 10,
        "INT": 16,
        "SAB": 12,
        "CAR": 11
      },
      "skills": {
        "Arcanismo": 5,
        "Investigação": 5
      },
      "senses": "Percepção passiva 11",
      "languages": "Comum",
      "habitats": [
        "Deserto",
        "Urbano"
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
          "name": "Cimitarra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 5 (1d6 + 2) Cortante."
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
      "lore": "Humanoide alongado e erudito de antigos portais e Linhas de Ley que habita os distritos espalhados de Ramagani."
    },
    {
      "id": "tob_ratfolk",
      "source": "ToB",
      "priority": 4,
      "name": "Ratazeano",
      "en": "Ratfolk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Ratazeano",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "swim": 3
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 11,
        "INT": 14,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Subterrâneo",
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Agilidade",
          "desc": "Move-se através do espaço de criaturas Médias ou maiores."
        }
      ],
      "actions": [
        {
          "name": "Adaga",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Perfurante."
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
      "lore": "Sobrevivente roedor ágil e sagaz que vive em bandos em esgotos, ruínas e guildas clandestinas."
    },
    /* === ENTREGA 16: Tome of Beasts (Parte 7 + Apêndice A) === */
    {
      "id": "tob_lumina",
      "source": "ToB",
      "priority": 4,
      "name": "Servo-Luz",
      "en": "Lumina (Light Servant)",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": 4,
      "speed": {
        "walk": 0,
        "fly": 15
      },
      "attrs": {
        "FOR": 1,
        "DES": 18,
        "CON": 10,
        "INT": 10,
        "SAB": 13,
        "CAR": 7
      },
      "skills": {
        "Percepção": 3
      },
      "immunities": [
        "Radiante",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Vulnerabilidade a Dissipar Magia",
          "desc": "Dissipar Magia paralisa a servo-luz por 1d10 rodadas."
        },
        {
          "name": "Luminância / Impalpável como a Luz",
          "desc": "Brilho de tocha (Desv. em Furtividade); atravessa qualquer espaço por onde passe luz."
        }
      ],
      "actions": [
        {
          "name": "Raio de Luz",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "9 m",
          "dmg": "1d4+4",
          "dmgType": "Radiante",
          "desc": "Ataque à Distância: +6, alcance 9 m. Acerto: 6 (1d4 + 4) Radiante."
        },
        {
          "name": "Lampejo (Recarga 5–6)",
          "save": "CON CD 10",
          "desc": "Criaturas a até 9 m que enxerguem: TR CON CD 10 ou Cegas por 1d4 rodadas."
        }
      ],
      "lore": "Esfera luminosa cristalina animada de quartzo que serve magos como familiar, guia e mensageiro de lampejos."
    },
    {
      "id": "tob_xanka",
      "source": "ToB",
      "priority": 4,
      "name": "Xanka",
      "en": "Xanka",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 15,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "climb": 4.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 4,
        "SAB": 10,
        "CAR": 7
      },
      "conditionImmunities": [
        "Amedrontado",
        "Enfeitiçado",
        "Envenenado",
        "Exaustão",
        "Paralisado"
      ],
      "senses": "Percepção às Cegas 36 m; Percepção passiva 10",
      "languages": "Entende o idioma do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Armas Mágicas",
          "desc": "Seus ataques com arma são mágicos."
        },
        {
          "name": "Ingestão de Armas",
          "desc": "Arma corpo a corpo que o acerte com total ≤19 (mesmo mágica) sofre -1 permanente no dano (destruída em -5)."
        }
      ],
      "actions": [
        {
          "name": "Absorver",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Energia",
          "save": "DES CD 12",
          "desc": "Acerto: 6 (1d8 + 2) Energia e cura o xanka igualmente; ser vivo faz TR DES CD 12 ou sangra 2 (1d4) Necrótico/turno até Medicina CD 10/cura mágica (ou reduz permanentemente CA de armadura/escudo em 1 para evitar)."
        }
      ],
      "lore": "Globo metálico aracnídeo criado por gnomos para desintegrar entulho de oficinas capaz de corroer até armas mágicas."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_giant_bombardier_beetle",
      "source": "ToB2",
      "priority": 5,
      "name": "Besouro Bombardeiro Gigante",
      "en": "Giant Bombardier Beetle",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 10,
        "CON": 15,
        "INT": 3,
        "SAB": 10,
        "CAR": 3
      },
      "saves": {
        "CON": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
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
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Jato Escaldante",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "4,5/9 m",
          "dmg": "2d4+2",
          "dmgType": "Fogo",
          "desc": "Acerto: 7 (2d4 + 2) Fogo."
        }
      ],
      "lore": "Herbívoro florestal pacífico treinado por patrulheiros que borrifa líquido fervente para afastar predadores."
    },
    /* === ENTREGA 19: Tome of Beasts 2 (Parte 3) === */
    {
      "id": "tob2_shiftshroom",
      "source": "ToB2",
      "priority": 5,
      "name": "Cogumelo Mutante",
      "en": "Shiftshroom",
      "size": "Médio",
      "type": "Planta",
      "tag": "Metamorfo",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 5,
      "hp": 18,
      "hpFormula": "4d8",
      "initBonus": -5,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 12,
        "DES": 1,
        "CON": 10,
        "INT": 1,
        "SAB": 5,
        "CAR": 1
      },
      "conditionImmunities": [
        "Cego",
        "Surdo",
        "Amedrontado"
      ],
      "senses": "Percepção às Cegas 9 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d6 + 1) Concussão."
        },
        {
          "name": "Metamorfo",
          "desc": "Assume forma assustadora de fungo letal (só usa Esquivar/Desengajar/Esconder-se; iniciar turno a 3 m exige TR SAB CD 10 ou Amedrontado 1 turno; volta ao normal como Reação ao sofrer dano)."
        }
      ],
      "lore": "Cogumelo branco de sabor amendoado muito apreciado por gourmets que se disfarça de fungos venenosos para não ser colhido."
    },
    {
      "id": "tob2_edjet_initiate",
      "source": "ToB2",
      "priority": 5,
      "name": "Iniciado Edjet",
      "en": "Edjet Initiate",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Draconato",
      "alignment": "Leal e Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d8 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "skills": {
        "Atletismo": 4
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Urbano",
        "Deserto",
        "Montanha"
      ],
      "treasure": "Armamentos",
      "traits": [
        {
          "name": "Aprendiz Impulsivo / Mostrar Brio",
          "desc": "Começando turno a 1,5 m de outro draconato, ganha Vantagem em ataques corpo a corpo (ataques contra ele também têm Vantagem); Vantagem contra Amedrontado vendo oficial."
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
          "name": "Arco Curto",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "24/96 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        }
      ],
      "lore": "Recruta draconato fanático ansioso para provar seu valor em batalha e ingressar na guarda de elite edjet."
    },
    /* === ENTREGA 20: Tome of Beasts 2 (Parte 4) === */
    {
      "id": "tob2_harefolk",
      "source": "ToB2",
      "priority": 5,
      "name": "Povo-Lebre",
      "en": "Harefolk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Lebre",
      "alignment": "Caótico e Bom",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 3
      },
      "attrs": {
        "FOR": 10,
        "DES": 15,
        "CON": 12,
        "INT": 10,
        "SAB": 12,
        "CAR": 13
      },
      "skills": {
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Comum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Pronto para Problemas / Sensibilidade a Metamorfos / Neve",
          "desc": "Imune a surpresa e Vantagem em iniciativa; detecta lobisomens automaticamente e tem Vantagem no 1º ataque/turno contra metamorfos; Vantagem em Furtividade e sem terreno difícil na neve/gelo."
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
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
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
          "name": "Funda",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "9/36 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Humanoide leporino ártico brincalhão, criador de coelhos e inimigo jurado de lobisomens e metamorfos."
    },
    /* === ENTREGA 22: Tome of Beasts 2 (Parte 5) === */
    {
      "id": "tob2_nyctli",
      "source": "ToB2",
      "priority": 5,
      "name": "Nyctli",
      "en": "Nyctli",
      "size": "Miúdo",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 14,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 4,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 2,
        "DES": 18,
        "CON": 10,
        "INT": 6,
        "SAB": 14,
        "CAR": 12
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Silvestre",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ferrões",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Necrótico",
          "save": "CON CD 11",
          "desc": "Acerto: 1 Perfurante + 3 (1d6) Necrótico; TR CON CD 11 ou Cego até fim do próx. turno."
        },
        {
          "name": "Apagar Luz",
          "desc": "Apaga ou dissipa 1 fonte de luz (mundana ou magia ≤2º círculo) a até 9 m."
        }
      ],
      "lore": "Bola carnuda minúscula com rosto élfico nascida de furúnculos de bruxas verdes que apaga tochas e cega vítimas."
    },
    {
      "id": "tob2_gray_orc",
      "source": "ToB2",
      "priority": 5,
      "name": "Orc Cinzento",
      "en": "Gray Orc",
      "size": "Médio",
      "type": "Humanoide",
      "tag": "Orc",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 15,
      "hpFormula": "2d8 + 6",
      "initBonus": 3,
      "speed": {
        "walk": 12,
        "burrow": 6,
        "climb": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 16,
        "CON": 16,
        "INT": 9,
        "SAB": 11,
        "CAR": 10
      },
      "skills": {
        "Acrobacia": 5,
        "Atletismo": 4,
        "Percepção": 2,
        "Furtividade": 7
      },
      "senses": "Percepção às Cegas 9 m, Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Orc",
      "habitats": [
        "Subterrâneo",
        "Colina",
        "Montanha"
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
          "name": "Absorção de Magia",
          "desc": "Atingido ou na área de uma magia, recupera PV igual ao círculo da magia após sua resolução."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d4 + 3) Cortante."
        }
      ],
      "bonusActions": [
        {
          "name": "Agressivo",
          "desc": "Move seu deslocamento em direção a um inimigo visível."
        }
      ],
      "lore": "Orc pálido subterrâneo pintado com resina negra que detesta corrupção arcana, emerge do solo em bandos sincronizados e se cura ao ser atingido por magias."
    },
    {
      "id": "tob2_orniraptor",
      "source": "ToB2",
      "priority": 5,
      "name": "Orniraptor",
      "en": "Orniraptor",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 16,
      "hpFormula": "3d6 + 6",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 13,
        "CON": 14,
        "INT": 2,
        "SAB": 7,
        "CAR": 8
      },
      "senses": "Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Jorro de Sangue / Percepção Coletiva / Visão Fraca",
          "desc": "Dano Perf./Cort. a 1,5 m força TR DES CD 11 ou 3 (1d6) Ácido; só enxerga quem se moveu, mas compartilha percepção com outros orniraptors a 6 m."
        }
      ],
      "actions": [
        {
          "name": "Bicada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Cuspir Pedra",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "6/18 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 3 (1d4 + 1) Concussão."
        }
      ],
      "lore": "Ave ciclope sem penas nem pele com órgãos visíveis sob membrana transparente que compartilha visão baseada em movimento em bando."
    },
    {
      "id": "tob2_otterfolk",
      "source": "ToB2",
      "priority": 5,
      "name": "Povo-Lontra",
      "en": "Otterfolk",
      "size": "Pequeno",
      "type": "Humanoide",
      "tag": "Povo-Lontra",
      "alignment": "Caótico e Bom",
      "cr": "1/4",
      "ac": 14,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 7.5,
        "climb": 4.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 17,
        "CON": 12,
        "INT": 10,
        "SAB": 14,
        "CAR": 11
      },
      "skills": {
        "Furtividade": 5,
        "Sobrevivência": 4
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 12",
      "languages": "Comum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        },
        {
          "name": "Prender Respiração / Inimigo de Répteis",
          "desc": "Prende fôlego 15 min; Vantagem em Sobrevivência para rastrear répteis e em INT sobre eles."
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
          "name": "Dardo de Atlatl",
          "atkType": "À Distância",
          "atkBonus": 5,
          "range": "6/18 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        },
        {
          "name": "Secretar Óleo (Recarga 4–6)",
          "desc": "Fica escorregadio até fim do próx. turno com Vantagem para escapar de agarrões (e pode tentar escapar como Ação Bônus)."
        }
      ],
      "lore": "Guia pantaneiro cordial e habilidoso com atlatl, treinador de lontras e inimigo histórico de jacarés, nagas e povo-lagarto."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_giant_honey_bee",
      "source": "ToB2",
      "priority": 5,
      "name": "Abelha-Melífera Gigante",
      "en": "Giant Honey Bee",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 9,
      "hpFormula": "2d6 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 12,
        "INT": 6,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "FOR": 1,
        "DES": 4
      },
      "skills": {
        "Sobrevivência": 3
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 11",
      "languages": "Dança das Abelhas",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Perfurante",
          "extraDmg": "3d6 Veneno",
          "save": "CON CD 11",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante + 10 (3d6) Veneno (TR CON CD 11 metade; 0 PV deixa estável, Envenenado e Paralisado 1 h)."
        }
      ],
      "lore": "Abelha inteligente que não perde o ferrão, comunica-se por danças complexas e faz parcerias com povo-urso."
    },
    {
      "id": "tob2_holler_spider",
      "source": "ToB2",
      "priority": 5,
      "name": "Aranha-Berrante",
      "en": "Holler Spider",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 14,
      "hpFormula": "4d4 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "climb": 7.5
      },
      "attrs": {
        "FOR": 7,
        "DES": 15,
        "CON": 10,
        "INT": 5,
        "SAB": 14,
        "CAR": 5
      },
      "saves": {
        "DES": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 4
      },
      "resistances": [
        "Trovão"
      ],
      "senses": "Percepção às Cegas 3 m, Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Escalada de Aranha",
          "desc": "Escala superfícies difíceis e tetos sem teste de habilidade."
        },
        {
          "name": "Vigilante",
          "desc": "Imóvel por 1 min ganha Vantagem em Percepção e Furtividade."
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
          "desc": "Acerto: 4 (1d4 + 2) Perfurante."
        },
        {
          "name": "Buzinar",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Trovão",
          "desc": "Acerto: 5 (1d6 + 2) Trovão (crítico empurra a aranha 1,5 m para trás)."
        },
        {
          "name": "Descarga Aflita (Recarga 5–6)",
          "save": "CON CD 12",
          "dmg": "2d4",
          "dmgType": "Trovão",
          "desc": "Cone de 4,5 m: TR CON CD 12 ou 5 (2d4) Trovão (metade em sucesso); a aranha recua 4,5 m."
        }
      ],
      "reactions": [
        {
          "name": "Soar Alarme",
          "desc": "Ao detectar criatura a 18 m, toca corneta audível a 90 m."
        }
      ],
      "lore": "Aranha amigável com corneta quitinosa usada como sentinela, familiar ou acompanhante musical (variante de Apoio troca Alarme por Afinar: impõe Desv. a 1 alvo de magia de Trovão de aliado a 4,5 m)."
    },
    {
      "id": "tob2_howler_baboon",
      "source": "ToB2",
      "priority": 5,
      "name": "Babuíno Uivador",
      "en": "Howler Baboon",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 14,
        "CON": 14,
        "INT": 6,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "FOR": 4,
        "SAB": 3
      },
      "skills": {
        "Atletismo": 4,
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Táticas de Bando",
          "desc": "Vantagem em ataques se um aliado não Incapacitado estiver a até 1,5 m do alvo."
        }
      ],
      "actions": [
        {
          "name": "Punho",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        },
        {
          "name": "Pedra",
          "atkType": "À Distância",
          "atkBonus": 4,
          "range": "6/18 m",
          "dmg": "1d6+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d6 + 2) Concussão."
        }
      ],
      "lore": "Primata territorial que protege florestas e colinas em grandes bandos ruidosos."
    },
    {
      "id": "tob2_cave_goat",
      "source": "ToB2",
      "priority": 5,
      "name": "Cabra das Cavernas",
      "en": "Cave Goat",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 14,
        "DES": 13,
        "CON": 15,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "skills": {
        "Atletismo": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Escalador Firme",
          "desc": "Vantagem em Atletismo para escalar rochas."
        }
      ],
      "actions": [
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão."
        }
      ],
      "lore": "Cabra subterrânea com patas de cão fiel e escaladora usada como companheira por viajantes do Subterrâneo."
    },
    {
      "id": "tob2_great_gray_owl",
      "source": "ToB2",
      "priority": 5,
      "name": "Coruja-Cinza Grande",
      "en": "Great Gray Owl",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 10,
      "hpFormula": "3d6",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 5,
        "DES": 16,
        "CON": 11,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "saves": {
        "DES": 5,
        "SAB": 4
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 14",
      "languages": "Nenhum",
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
          "name": "Audição e Visão Aguçadas",
          "desc": "Vantagem em testes de Percepção que dependam da audição ou visão."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "lore": "A maior das corujas comuns, caçadora silenciosa que raramente se assusta em seu poleiro."
    },
    {
      "id": "tob2_forest_falcon",
      "source": "ToB2",
      "priority": 5,
      "name": "Falcão da Floresta",
      "en": "Forest Falcon",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 12,
        "INT": 3,
        "SAB": 14,
        "CAR": 5
      },
      "saves": {
        "DES": 5,
        "SAB": 4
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
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Mergulho de Falcão",
          "desc": "Mergulhar 6 m+ dá Vantagem e +2 (1d4) dano no próx. ataque."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante (+2 [1d4] e Vantagem após mergulho de 6 m+)."
        }
      ],
      "lore": "Ave de rapina ágil adaptada a mergulhos sob copas densas."
    },
    {
      "id": "tob2_alligator",
      "source": "ToB2",
      "priority": 5,
      "name": "Jacaré",
      "en": "Alligator",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 10,
        "CON": 13,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "FOR": 4,
        "CON": 3
      },
      "skills": {
        "Furtividade": 2
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender Respiração",
          "desc": "Prende o fôlego por 15 minutos."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante, Agarrado (CD 12) e Contido."
        }
      ],
      "lore": "Predador aquático de pântanos que agarra e arrasta presas para o fundo."
    },
    {
      "id": "tob2_giant_mongoose",
      "source": "ToB2",
      "priority": 5,
      "name": "Mangusto Gigante",
      "en": "Giant Mongoose",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 16,
        "CON": 14,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "saves": {
        "CON": 4,
        "SAB": 4
      },
      "skills": {
        "Atletismo": 2,
        "Furtividade": 5
      },
      "resistances": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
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
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Rolamento Defensivo",
          "desc": "Soma bônus de Atletismo (+2) à CA contra um ataque visível."
        }
      ],
      "lore": "Caçador ágil resistente a venenos que esquiva de ataques com sua dança defensiva."
    },
    {
      "id": "tob2_ghoul_bat",
      "source": "ToB2",
      "priority": 5,
      "name": "Morcego Carniçal",
      "en": "Ghoul Bat",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "1/4",
      "ac": 13,
      "hp": 14,
      "hpFormula": "4d6",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 11,
        "INT": 8,
        "SAB": 12,
        "CAR": 10
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Audição Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da audição."
        },
        {
          "name": "Ecolocalização",
          "desc": "Perde Percepção às Cegas enquanto Surdo."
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
          "save": "CON CD 10",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante; ser vivo faz TR CON CD 10 ou Paralisado até fim do próx. turno."
        }
      ],
      "lore": "Morcego morto-vivo de dentes de agulha criado como mensageiro e animal de estimação no Império dos Carniçais."
    },
    {
      "id": "tob2_giant_leech",
      "source": "ToB2",
      "priority": 5,
      "name": "Sanguessuga Gigante",
      "en": "Giant Leech",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 7,
      "hpFormula": "2d6",
      "initBonus": 3,
      "speed": {
        "walk": 4.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 10,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "saves": {
        "DES": 5,
        "CON": 2
      },
      "skills": {
        "Furtividade": 5
      },
      "senses": "Sentido Sísmico 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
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
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante e gruda drenando 5 (1d4 + 3) PV/turno até 15 PV ou ação para arrancar."
        }
      ],
      "lore": "Hematófaga aquática que detecta vibrações em lagoas e riachos."
    },
    {
      "id": "tob2_resinous_frog",
      "source": "ToB2",
      "priority": 5,
      "name": "Sapo Resinoso",
      "en": "Resinous Frog",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 19,
      "hpFormula": "3d6 + 9",
      "initBonus": -1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 9,
        "CON": 16,
        "INT": 3,
        "SAB": 11,
        "CAR": 6
      },
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Pele Adesiva / Presa Fácil",
          "desc": "Tocar agarra (CD 12) e armas que o atingem fazem TR FOR CD 12 ou grudam (ação FOR CD 12 solta); Vantagem na Mordida contra agarrados."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante (Vantagem contra agarrados)."
        },
        {
          "name": "Língua",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão; Médio/menor fica Agarrado (CD 12; máx. 1)."
        }
      ],
      "bonusActions": [
        {
          "name": "Soltar / Desprender Língua",
          "desc": "Libera um objeto/ser grudado, ou destaca a língua movendo metade do desl. sem oportunidades (regenera em descanso)."
        }
      ],
      "lore": "Sapo disponível como familiar cuja resina cola objetos e armas até sob a água (produz 1 dose/dia ou 4 se morto; FOR CD 13 solta)."
    },
    {
      "id": "tob2_alligator_turtle",
      "source": "ToB2",
      "priority": 5,
      "name": "Tartaruga-Jacaré",
      "en": "Alligator Turtle",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 15,
      "hp": 11,
      "hpFormula": "2d8 + 2",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 9
      },
      "attrs": {
        "FOR": 15,
        "DES": 12,
        "CON": 13,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "FOR": 4,
        "CON": 3
      },
      "skills": {
        "Furtividade": 3
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Prender Respiração",
          "desc": "Prende o fôlego por 1 hora."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "3 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante, Agarrado (CD 12) e Contido."
        }
      ],
      "lore": "Réptil irascível de pescoço surpreendentemente longo e bico cortante."
    },
    {
      "id": "tob2_giant_armadillo",
      "source": "ToB2",
      "priority": 5,
      "name": "Tatu Gigante",
      "en": "Giant Armadillo",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 10,
      "hpFormula": "3d6",
      "initBonus": -1,
      "speed": {
        "walk": 7.5,
        "burrow": 4.5
      },
      "attrs": {
        "FOR": 12,
        "DES": 8,
        "CON": 10,
        "INT": 2,
        "SAB": 10,
        "CAR": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d6 + 1) Cortante."
        },
        {
          "name": "Encolher na Carapaça",
          "desc": "Vira bola blindada (res. Concussão/Perfurante/Cortante, não ataca/escava; sai como Ação Bônus)."
        }
      ],
      "lore": "Escavador plácido de carapaça que se fecha em bola resistente quando ameaçado."
    },
    {
      "id": "tob2_bull",
      "source": "ToB2",
      "priority": 5,
      "name": "Touro",
      "en": "Bull",
      "size": "Grande",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 25,
      "hpFormula": "3d10 + 9",
      "initBonus": 1,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 18,
        "DES": 12,
        "CON": 16,
        "INT": 2,
        "SAB": 9,
        "CAR": 7
      },
      "senses": "Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Planície"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Investida",
          "desc": "Mover 9 m+ em linha reta antes da Chifrada causa +3 (1d6) Perfurante."
        }
      ],
      "actions": [
        {
          "name": "Cascos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d4+4",
          "dmgType": "Concussão",
          "desc": "Acerto: 9 (2d4 + 4) Concussão."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "2d6+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 11 (2d6 + 4) Perfurante (+3 [1d6] após Investida de 9 m+)."
        }
      ],
      "lore": "Bovino territorial corpulento que investe contra qualquer criatura vista como rival."
    },
    {
      "id": "tob2_grove_bear",
      "source": "ToB2",
      "priority": 5,
      "name": "Urso do Bosque",
      "en": "Grove Bear",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "2d8 + 4",
      "initBonus": 1,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 16,
        "DES": 12,
        "CON": 14,
        "INT": 3,
        "SAB": 12,
        "CAR": 7
      },
      "saves": {
        "FOR": 5,
        "CON": 4
      },
      "skills": {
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
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Agarrador",
          "desc": "Vantagem em ataques contra criaturas agarradas por ele."
        }
      ],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 8 (2d4 + 3) Cortante e Agarrado (CD 13; máx. 1)."
        }
      ],
      "lore": "Urso negro ágil de focinho claro especialista em lutas de agarrão."
    },
    /* === ENTREGA 24: Tome of Beasts 3 (Parte 1) === */
    {
      "id": "tob3_blood_barnacle",
      "source": "ToB3",
      "priority": 6,
      "name": "Craca Sanguinária",
      "en": "Blood Barnacle",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 25,
      "hpFormula": "10d4",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "swim": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 14,
        "CON": 10,
        "INT": 1,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "CON": 2
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
        "Necrótico"
      ],
      "conditionImmunities": [
        "Caído"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Sangue / Aparência Falsa",
          "desc": "Fareja feridos em 18 m (direção 1,5 km); imóvel parece craca comum."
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
          "save": "CON CD 12",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante e gruda drenando 5 (1d6 + 2) PV/turno (ação FOR CD 12 remove causando 2 [1d4] Perf.); terminar turno grudado exige TR CON CD 12 ou Calafrios da Craca (só cura mágica, -3 [1d6] PV máx./24 h; morrer ergue Zumbi aliado em 24 h)."
        }
      ],
      "reactions": [
        {
          "name": "Defesa do Hospedeiro",
          "save": "SAB CD 12",
          "desc": "Se ferida por dano não-Fogo enquanto grudada, hospedeiro faz TR SAB CD 12 ou divide o dano meio a meio com ela."
        }
      ],
      "lore": "Craca corrompida por sangue de mortos-vivos marinhos que se esconde em cascos e píeres esperando feridos."
    },
    {
      "id": "tob3_animated_instrument",
      "source": "ToB3",
      "priority": 6,
      "name": "Instrumento Animado",
      "en": "Animated Instrument",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 17,
      "hpFormula": "7d4",
      "initBonus": 1,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 1,
        "DES": 12,
        "CON": 11,
        "INT": 1,
        "SAB": 5,
        "CAR": 15
      },
      "skills": {
        "Atuação": 6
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
          "name": "Suscetibilidade Antimagia / Aparência Falsa",
          "desc": "Incapacitado em Campo Antimagia; Dissipar Magia exige TR CON ou Inconsciente 1 min; imóvel parece instrumento comum."
        }
      ],
      "actions": [
        {
          "name": "Clave Problemática",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 1) Concussão."
        },
        {
          "name": "Nota Orquestral",
          "atkType": "Mágico à Distância",
          "atkBonus": 4,
          "range": "18 m",
          "dmg": "1d6+2",
          "dmgType": "Trovão",
          "desc": "Acerto: 5 (1d6 + 2) Trovão."
        },
        {
          "name": "Solo Animado (Recarga 5–6)",
          "save": "SAB CD 12",
          "desc": "Raio 9 m que ouça: TR SAB CD 12 ou Incapacitado 1 turno (sucesso dá Vantagem em Atuação por 1 dia)."
        },
        {
          "name": "Hino Corajoso (1/Dia)",
          "desc": "Aliados em 9 m ganham +1 em ataques, testes e TR enquanto mantido com Ação Bônus."
        }
      ],
      "lore": "Instrumento musical encantado para acompanhar bardos ou vigiar salões (Pequeno ND 1/4 17 PV dados +1 passo; Médio ND 1/2 27 PV +2 passos; Grande ND 1/2 27 PV desl. 9 m +3 passos)."
    },
    /* === ENTREGA 25: Tome of Beasts 3 (Parte 2) === */
    {
      "id": "tob3_diving_gel",
      "source": "ToB3",
      "priority": 6,
      "name": "Gel de Mergulho",
      "en": "Diving Gel",
      "size": "Miúdo",
      "type": "Limo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 17,
      "hpFormula": "5d4 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 13,
        "INT": 3,
        "SAB": 6,
        "CAR": 1
      },
      "resistances": [
        "Ácido",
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
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático",
        "Costa"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Amorfo",
          "desc": "Passa por aberturas de 2,5 cm."
        }
      ],
      "actions": [
        {
          "name": "Pseudópode",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Acoplar",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "0",
          "dmgType": "Concussão",
          "desc": "Prende-se ao rosto/guelras (Vant. ataques; ação FOR CD 12 solta): permite a seres terrestres respirarem submersos, mas sufoca seres aquáticos."
        }
      ],
      "lore": "Limo verde oxigenado criado para caçadores de tesouros submarinos que acumula bugigangas brilhantes e sufoca peixes."
    },
    {
      "id": "tob3_jeholopterus",
      "source": "ToB3",
      "priority": 6,
      "name": "Jeholopterus",
      "en": "Jeholopterus",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 12,
      "hpFormula": "5d4",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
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
        "Acrobacia": 5,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Costa"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Drenar Sangue",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "2d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 8 (2d4 + 3) Perfurante e gruda drenando 8 (2d4 + 3) PV/turno até 15 PV ou ação FOR CD 13 para soltar."
        },
        {
          "name": "Garra",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 3) Cortante."
        }
      ],
      "lore": "Réptil voador peludo do tamanho de um ganso disponível como familiar (compartilha Visão Aguçada a 3 m) que abre feridas para atrair insetos."
    },
    {
      "id": "tob3_clockwork_armadillo",
      "source": "ToB3",
      "priority": 6,
      "name": "Tatu Mecânico",
      "en": "Clockwork Armadillo",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 4,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 18,
        "CON": 14,
        "INT": 5,
        "SAB": 10,
        "CAR": 10
      },
      "saves": {
        "DES": 6
      },
      "skills": {
        "Acrobacia": 6,
        "Percepção": 2,
        "Furtividade": 6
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
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Individual",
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
          "name": "Sobrecarga",
          "desc": "Vantagem em jogadas de iniciativa."
        }
      ],
      "actions": [
        {
          "name": "Garras Tesoura",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d4+4",
          "dmgType": "Cortante",
          "save": "CON CD 11",
          "desc": "Acerto: 6 (1d4 + 4) Cortante; TR CON CD 11 ou larga o que segura."
        },
        {
          "name": "Encolher",
          "desc": "Vira bola blindada (res. Conc./Perf./Cort., imune a Caído, sem Garras) engolindo 1 objeto solto Pequeno/menor a 1,5 m (desenrola e solta com Ação Bônus)."
        }
      ],
      "lore": "Autômato de latão usado por nobres em cofres para confiscar itens de invasores dentro da carapaça e fugir rolando."
    },
    /* === ENTREGA 26: Tome of Beasts 3 (Parte 3) === */
    {
      "id": "tob3_barnyard_dragonette",
      "source": "ToB3",
      "priority": 6,
      "name": "Dragãozinho de Fazenda",
      "en": "Barnyard Dragonette",
      "size": "Miúdo",
      "type": "Dragão",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d4 + 8",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 14,
        "DES": 12,
        "CON": 15,
        "INT": 8,
        "SAB": 13,
        "CAR": 13
      },
      "skills": {
        "Percepção": 3,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Dracônico",
      "habitats": [
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Falar com Feras",
          "desc": "Comunica-se livremente com bestas."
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
          "save": "FOR CD 12",
          "desc": "Acerto: 4 (1d4 + 2) Perfurante; Pequeno/menor faz TR FOR CD 12 ou Agarrado."
        },
        {
          "name": "Arranhão de Escamas",
          "save": "FOR CD 12",
          "dmg": "2d4",
          "dmgType": "Cortante",
          "desc": "Alvo agarrado: TR FOR CD 12 ou 5 (2d4) Cortante (metade em sucesso)."
        },
        {
          "name": "Sopro Arenoso (Recarga 5–6)",
          "save": "CON CD 12",
          "desc": "Cone 4,5 m: TR CON CD 12 ou Cego 1 min."
        }
      ],
      "lore": "Pequeno dragão brincalhão que guarda fazendas contra lobos em troca de esterco para seus ovos (serve como familiar, compartilhando Falar com Feras a 3 m)."
    },
    {
      "id": "tob3_giant_flea",
      "source": "ToB3",
      "priority": 6,
      "name": "Pulga Gigante",
      "en": "Giant Flea",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 14,
      "hp": 27,
      "hpFormula": "5d6 + 10",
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
        "Concussão"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Montanha",
        "Ártico"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Sentido de Sangue / Salto Parado",
          "desc": "Localiza seres com sangue em 18 m; salta 9 m distância / 4,5 m altura."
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
          "desc": "Acerto: 4 (1d4 + 2) Perfurante e gruda drenando 4 (1d4 + 2) PV/turno até 12 PV ou ação FOR CD 11 soltar."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Saltadora",
          "desc": "Salta 4,5 m sem oportunidades."
        }
      ],
      "lore": "Parasita hematófago do tamanho de um halfling que infesta mamutes, rocas e outras feras colossais."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_hinderling",
      "source": "ToB3",
      "priority": 6,
      "name": "Atrapalhador",
      "en": "Hinderling",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 6
      },
      "attrs": {
        "FOR": 11,
        "DES": 17,
        "CON": 13,
        "INT": 9,
        "SAB": 15,
        "CAR": 13
      },
      "saves": {
        "SAB": 4,
        "CAR": 3
      },
      "skills": {
        "Percepção": 4,
        "Prestidigitação": 5,
        "Furtividade": 7
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Urbano",
        "Floresta"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Aura de Infortúnio / Rejuvenescimento",
          "desc": "Em 4,5 m, rolagens 20 viram 19 e ninguém se beneficia de Vantagem; se morto, retorna em 1 dia a 30 m da vítima amaldiçoada."
        }
      ],
      "actions": [
        {
          "name": "Pertence Furtado",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 5,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d4+3",
          "dmgType": "Concussão",
          "desc": "Acerto: 5 (1d4 + 3) Concussão."
        },
        {
          "name": "Correria Louca",
          "save": "DES CD 13",
          "desc": "Move 18 m atravessando Médios+ sem oportunidades: TR DES CD 13 ou Caído."
        }
      ],
      "bonusActions": [
        {
          "name": "Fuga Ágil",
          "desc": "Realiza Desengajar ou Esconder-se."
        }
      ],
      "reactions": [
        {
          "name": "Correr e Esconder",
          "desc": "Redireciona ataque com arma contra si para outra criatura a 1,5 m e move 4,5 m sem oportunidades."
        }
      ],
      "lore": "Feérico rabugento invocado por maldição de bruxa que anula críticos e Vantagem, sabota seu alvo e só vai embora mediante suborno (cerveja, cobres e desculpa ou nome de rival) ou Desejo."
    },
    {
      "id": "tob3_musk_deer",
      "source": "ToB3",
      "priority": 6,
      "name": "Cervo-Almiscareiro",
      "en": "Musk Deer",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 17,
      "hpFormula": "5d4 + 5",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 16,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
        "CAR": 7
      },
      "conditionImmunities": [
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
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d6 + 3) Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Almíscar (1/Descanso) / Velocista",
          "save": "CON CD 11",
          "desc": "Por 1 min raio 3 m faz TR CON CD 11 ou Envenenado 1 min e rastreável com Vantagem 1 h (10 min de banho limpa); ou usa Correr."
        }
      ],
      "lore": "Cervo miniatura sem galhada de presas caninas longas disponível como familiar (Encontrar Familiar) que libera almíscar pungente se assustado."
    },
    /* === ENTREGA 28: Tome of Beasts 3 (Parte 5) === */
    {
      "id": "tob3_qumdaq",
      "source": "ToB3",
      "priority": 6,
      "name": "Qumdaq",
      "en": "Qumdaq",
      "size": "Pequeno",
      "type": "Elemental",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 13,
        "INT": 6,
        "SAB": 11,
        "CAR": 10
      },
      "saves": {
        "SAB": 2
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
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
      "senses": "Visão no Escuro 9 m, Sentido Sísmico 9 m; Percepção passiva 12",
      "languages": "Terran",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Deslizar na Terra / Presente Final / Táticas de Horda / Sentir Magia",
          "desc": "Atravessa areia/terra; ao morrer cura/dá 5 (2d4) PV a outro qumdaq em 3 m; Vantagem em bando (+1d4 se 3+); sente magia em 18 m."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "desc": "Acerto: 4 (1d4 + 2) Concussão (+2 [1d4] se ≥3 aliados a 1,5 m)."
        },
        {
          "name": "Campo Dessecante (1/Dia)",
          "save": "CON CD 10",
          "dmg": "2d4",
          "dmgType": "Concussão",
          "desc": "Não-qumdaqs em 3 m: TR CON CD 10 ou 5 (2d4) Concussão e +1 exaustão 1 h (ou até beber água; máx. 3 níveis; metade sem exaustão)."
        }
      ],
      "lore": "Pequeno elemental de areia que trabalha em bando para purificar terras corrompidas por magia e ataca conjuradores invasores."
    },
    /* === ENTREGA 29: Tome of Beasts 3 (Parte 6 + Apêndice NPCs) === */
    {
      "id": "tob3_biting_gnat_swarm",
      "source": "ToB3",
      "priority": 6,
      "name": "Enxame de Mosquitos-Pólvora",
      "en": "Biting Gnat Swarm",
      "size": "Médio",
      "type": "Besta",
      "tag": "Enxame de Bestas Miúdas",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 16,
      "hpFormula": "3d8 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "climb": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 17,
        "CON": 12,
        "INT": 1,
        "SAB": 10,
        "CAR": 1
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
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Pântano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sentido de Sangue / Zumbido Distrator / Enxame",
          "desc": "Fareja sangue quente em 6 m; iniciar turno no enxame (não Surdo) exige TR SAB CD 10 ou Desv. em ataques e testes INT/SAB/CAR por 1 min."
        }
      ],
      "actions": [
        {
          "name": "Picadas",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "0 m",
          "dmg": "2d4",
          "dmgType": "Perfurante",
          "save": "CON CD 11",
          "desc": "Alvo no enxame: 5 (2d4) Perfurante (ou 2 [1d4] se ≤metade PV); TR CON CD 11 ou Cego 1 min (ação limpa olhos)."
        }
      ],
      "lore": "Nuvem densa de insetos hematófagos de brejos cujo zumbido distrai conjuradores e cega presas de sangue quente."
    },
    {
      "id": "tob3_tuberkith",
      "source": "ToB3",
      "priority": 6,
      "name": "Povo-Tubérculo",
      "en": "Tuberkith",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Qualquer Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 22,
      "hpFormula": "4d6 + 8",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 15,
        "INT": 10,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Natureza": 2,
        "Percepção": 3,
        "Sobrevivência": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Comum, Silvestre",
      "habitats": [
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Raízes Profundas / Dúzias de Olhos",
          "desc": "Vantagem contra movimento forçado e Cego e em Percepção visual; inimigos não aplicam Táticas de Bando ou Ataque Furtivo por aliado contra ele."
        }
      ],
      "actions": [
        {
          "name": "Descascador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 5 (1d6 + 2) Cortante."
        },
        {
          "name": "Amassador",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d8+2",
          "dmgType": "Concussão",
          "save": "FOR CD 12",
          "desc": "Acerto: 6 (1d8 + 2) Concussão; TR FOR CD 12 ou Caído."
        }
      ],
      "lore": "Raiz comestível despertada por uma maldição feérica que virou bênção agrícola (5+ trabalhando uma fazenda enriquecem safras em 8 km com +50% colheita)."
    },
    /* === ENTREGA 30: Creature Codex Revised (Parte 1) === */
    {
      "id": "cc_alliumite",
      "source": "CC",
      "priority": 7,
      "name": "Aliúmita",
      "en": "Alliumite",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Caótico e Neutro",
      "cr": "1/4",
      "ac": 14,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 4,
      "speed": {
        "walk": 9,
        "burrow": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 18,
        "CON": 12,
        "INT": 7,
        "SAB": 12,
        "CAR": 9
      },
      "skills": {
        "Percepção": 3,
        "Sobrevivência": 3,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Silvestre",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Camuflagem Vegetal / Fedor Lacrimejante",
          "desc": "Vantagem em Furtividade em folhagens; ao sofrer dano, raio 1,5 m faz TR CON CD 13 ou Cego 1 turno (sucesso dá imunidade 1 min)."
        }
      ],
      "actions": [
        {
          "name": "Dardo de Espinho",
          "atkType": "À Distância",
          "atkBonus": 6,
          "range": "6/18 m",
          "dmg": "1d4+4",
          "dmgType": "Perfurante",
          "desc": "Acerto: 6 (1d4 + 4) Perfurante."
        },
        {
          "name": "Lâmina de Capim",
          "atkType": "Corpo a Corpo",
          "atkBonus": 6,
          "reach": "1,5 m",
          "dmg": "1d6+4",
          "dmgType": "Cortante",
          "desc": "Acerto: 7 (1d6 + 4) Cortante."
        }
      ],
      "lore": "Povo-cebola feérico escavador que cultiva jardins secretos de alho e ervas e libera ardor lacrimejante quando ferido."
    },
    {
      "id": "cc_acid_ant",
      "source": "CC",
      "priority": 7,
      "name": "Formiga Ácida",
      "en": "Acid Ant",
      "size": "Pequeno",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 13,
        "CON": 12,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "immunities": [
        "Ácido"
      ],
      "senses": "Percepção às Cegas 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Subterrâneo",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Olfato Aguçado",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        },
        {
          "name": "Morte Explosiva",
          "desc": "A 0 PV explode em 1,5 m: TR DES CD 11 ou 5 (2d4) Ácido."
        }
      ],
      "actions": [
        {
          "name": "Cuspe Ácido",
          "atkType": "À Distância",
          "atkBonus": 3,
          "range": "6/18 m",
          "dmg": "2d4",
          "dmgType": "Ácido",
          "desc": "Acerto: 5 (2d4) Ácido (+1 Ácido no próx. turno salvo Reação para limpar)."
        },
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Ácido",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante mais 2 (1d4) Ácido."
        }
      ],
      "lore": "Formiga voraz do tamanho de um gato com abdômen verde pulsante que explode em ácido ao morrer e devora vilas inteiras em hordas."
    },
    /* === ENTREGA 31: Creature Codex Revised (Parte 2) === */
    {
      "id": "cc_archaeopteryx",
      "source": "CC",
      "priority": 7,
      "name": "Arqueoptérix",
      "en": "Archaeopteryx",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 7,
      "hpFormula": "3d4",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "fly": 15
      },
      "attrs": {
        "FOR": 6,
        "DES": 13,
        "CON": 10,
        "INT": 2,
        "SAB": 14,
        "CAR": 6
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Pântano",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        }
      ],
      "actions": [
        {
          "name": "Ataques Múltiplos",
          "desc": "Faz um Bico e uma Garras."
        },
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 3 (1d4 + 1) Perfurante."
        },
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d4+1",
          "dmgType": "Cortante",
          "desc": "Acerto: 3 (1d4 + 1) Cortante."
        }
      ],
      "lore": "Pequeno réptil emplumado do tamanho de um corvo treinado por nobres draconatos para caça como falcões."
    },
    {
      "id": "cc_exploding_toad",
      "source": "CC",
      "priority": 7,
      "name": "Sapo Explosivo",
      "en": "Exploding Toad",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 12,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 1,
        "DES": 13,
        "CON": 11,
        "INT": 4,
        "SAB": 8,
        "CAR": 3
      },
      "skills": {
        "Furtividade": 5
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 9 m; Percepção passiva 9",
      "languages": "Entende Goblin, mas não fala",
      "habitats": [
        "Deserto",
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
          "name": "Coaxo Final / Saltos Loucos / Imunidade Seletiva",
          "desc": "A 0 PV explode em 3 m (TR DES CD 11 ou 10 [3d6] Fogo); Desv. em ataques à distância contra ele; pode escolher sofrer Fogo; salta 3 m/1,5 m."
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
          "desc": "Acerto: 3 (1d4 + 1) Perfurante."
        }
      ],
      "reactions": [
        {
          "name": "Salto da Morte",
          "desc": "Transforma um ataque errado contra si em acerto ou falha voluntariamente um TR."
        }
      ],
      "lore": "Armadilha viva criada por xamãs goblins da poeira que se joga deliberadamente na frente de golpes para detonar em reação em cadeia."
    },
    /* === ENTREGA 32: Creature Codex Revised (Parte 3) === */
    {
      "id": "cc_hair_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Cabelo",
      "en": "Hair Golem",
      "size": "Pequeno",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 18,
      "hpFormula": "4d6 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 17,
        "CON": 13,
        "INT": 3,
        "SAB": 8,
        "CAR": 1
      },
      "vulnerabilities": [
        "Cortante"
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
        }
      ],
      "actions": [
        {
          "name": "Chicotada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Cortante",
          "save": "DES CD 11",
          "desc": "Acerto: 5 (1d4 + 3) Cortante; TR DES CD 11 ou Caído."
        }
      ],
      "lore": "Pilha animada de cabelos trançados criada por aprendizes ou templos para varrer pisos e derrubar intrusos."
    },
    {
      "id": "cc_paper_golem",
      "source": "CC",
      "priority": 7,
      "name": "Golem de Papel",
      "en": "Paper Golem",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 10,
      "hpFormula": "3d4 + 3",
      "initBonus": 3,
      "speed": {
        "walk": 6,
        "fly": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 16,
        "CON": 12,
        "INT": 3,
        "SAB": 7,
        "CAR": 3
      },
      "vulnerabilities": [
        "Fogo"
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
      "senses": "Visão no Escuro 9 m; Percepção passiva 8",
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
          "name": "Aparência Falsa",
          "desc": "Imóvel parece uma folha de papel comum."
        }
      ],
      "actions": [
        {
          "name": "Corte de Papel",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d6+3",
          "dmgType": "Cortante",
          "desc": "Acerto: 6 (1d6 + 3) Cortante (+TR CON CD 13 ou 5 [2d4] Veneno se com Mancha de Tinta)."
        }
      ],
      "bonusActions": [
        {
          "name": "Mancha de Tinta (Recarga 4–6)",
          "desc": "Próx. Corte de Papel exige TR CON CD 13 ou +5 (2d4) Veneno (metade em sucesso)."
        }
      ],
      "lore": "Folha de pergaminho guardiã de grimórios que desfere cortes envenenados com tinta mágica."
    },
    {
      "id": "cc_inkling",
      "source": "CC",
      "priority": 7,
      "name": "Gotinha de Tinta",
      "en": "Inkling",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 10,
      "hpFormula": "4d4",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 4,
        "DES": 14,
        "CON": 10,
        "INT": 14,
        "SAB": 12,
        "CAR": 10
      },
      "skills": {
        "Arcanismo": 4,
        "Furtividade": 4
      },
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 11",
      "languages": "Entende os idiomas do criador, mas não fala",
      "habitats": [
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Resistência à Magia",
          "desc": "Vantagem em salvaguardas contra magias e outros efeitos mágicos."
        },
        {
          "name": "Amorfo / Sede de Conhecimento",
          "desc": "Passa por 2,5 cm; 24 h sobre grimório/pergaminho apaga e aprende 1 magia ≤2º círculo (1/dia)."
        }
      ],
      "actions": [
        {
          "name": "Chicotada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Acerto: 4 (1d4 + 2) Cortante."
        },
        {
          "name": "Conjuração",
          "desc": "Inteligência, CD 12, +4 ataque, só somáticos. À vontade: Raio de Fogo, Consertar, Ilusão Menor, Prestidigitação. 1/dia cada: Leque Cromático, Detectar Magia, Mísseis Mágicos."
        }
      ],
      "reactions": [
        {
          "name": "Redirecionar Magia",
          "save": "INT CD 12",
          "desc": "Ao ser atingida por ataque mágico, atacante faz TR INT CD 12 ou magia redireciona a outro alvo em 9 m."
        }
      ],
      "lore": "Poça viva de tinta arcana nascida em grimórios esquecidos que absorve magias de livros alheios e desvia ataques mágicos."
    },
    {
      "id": "cc_sootwing",
      "source": "CC",
      "priority": 7,
      "name": "Mariposa Asa-de-Fuligem",
      "en": "Sootwing",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 11,
      "hp": 13,
      "hpFormula": "3d6 + 3",
      "initBonus": 1,
      "speed": {
        "walk": 7.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 12,
        "CON": 12,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 3
      },
      "immunities": [
        "Fogo"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Antenas",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) Perfurante."
        },
        {
          "name": "Asas Fuliginosas (1/Dia)",
          "save": "CON CD 11",
          "dmg": "1d8",
          "dmgType": "Fogo",
          "desc": "Raio 6 m: TR CON CD 11 ou 4 (1d8) Fogo e Cego 1 turno (metade sem cegar)."
        }
      ],
      "lore": "Mariposa acinzentada de olhos incandescentes que deposita ovos em florestas queimadas e encostas vulcânicas."
    },
    {
      "id": "cc_rimewing",
      "source": "CC",
      "priority": 7,
      "name": "Mariposa Asa-de-Geada",
      "en": "Rimewing",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d6 + 5",
      "initBonus": 2,
      "speed": {
        "walk": 7.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 14,
        "CON": 12,
        "INT": 3,
        "SAB": 10,
        "CAR": 7
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 4
      },
      "immunities": [
        "Frio"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Antenas",
          "desc": "Vantagem em testes de Percepção que dependam do olfato."
        }
      ],
      "actions": [
        {
          "name": "Probóscide",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d6+2",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d6 + 2) Perfurante."
        },
        {
          "name": "Asas Gélidas (1/Dia)",
          "save": "SAB CD 10",
          "desc": "Raio 6 m: TR SAB CD 10 ou Enfeitiçado, Incapacitado e caminha até 1,5 m dela por 1 min."
        }
      ],
      "lore": "Mariposa ártica com asas em padrão de floco de neve e antenas de gelo que hipnotiza presas."
    },
    {
      "id": "cc_goreling",
      "source": "CC",
      "priority": 7,
      "name": "Sangrentinho",
      "en": "Goreling",
      "size": "Pequeno",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 11,
      "hpFormula": "2d6 + 4",
      "initBonus": 2,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 12,
        "DES": 14,
        "CON": 14,
        "INT": 1,
        "SAB": 5,
        "CAR": 1
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 18 m (cego além disso); Percepção passiva 7",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Sanguinário / Em Bando",
          "desc": "Com ≥6 em 9 m somam +2 (1d4) Necrótico; até 5 ocupam o mesmo espaço."
        }
      ],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Necrótico",
          "desc": "Acerto: 4 (1d4 + 2) Concussão mais 2 (1d4) Necrótico."
        }
      ],
      "reactions": [
        {
          "name": "Multiplicar",
          "desc": "Ao ser atingido sem zerar PV, divide-se em dois novos de 1 PV um tamanho menor sem esta reação."
        }
      ],
      "lore": "Restos reanimados de carne moída e órgãos soltos que se dividem ao ser atingidos e ficam frenéticos em bandos (variante Podre ND 1/2 tem Fedor 9 m CD 13)."
    },
    /* === ENTREGA 33: Creature Codex Revised (Parte 4) === */
    {
      "id": "cc_necrotic_tick",
      "source": "CC",
      "priority": 7,
      "name": "Carrapato Necrótico",
      "en": "Necrotic Tick",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 15,
      "hp": 3,
      "hpFormula": "1d4 + 1",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "climb": 3
      },
      "attrs": {
        "FOR": 2,
        "DES": 14,
        "CON": 12,
        "INT": 1,
        "SAB": 12,
        "CAR": 8
      },
      "saves": {
        "CON": 3
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Pântano",
        "Floresta",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Regeneração Necrótica / Cavalgar Hospedeiro",
          "desc": "Hospedeiro regenera 2 PV necróticos/turno (cura mágica subtrai; igualar PV máx. vira Zumbi); após perder 3/4 PV, hospedeiro faz TR SAB CD 13 ou agarra outro vivo a 1,5 m como Reação."
        }
      ],
      "actions": [
        {
          "name": "Drenar Sangue",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "save": "SAB CD 13",
          "desc": "Acerto: 1 Perf. e gruda drenando 5 (1d4 + 3) PV/turno (TR SAB CD 13 ou vítima não tenta arrancar; descolar causa 1 Necrótico)."
        }
      ],
      "lore": "Carrapato inchado do tamanho de uma cabeça infantil que regenera o hospedeiro com carne necrosada até transformá-lo em zumbi."
    },
    {
      "id": "cc_morko",
      "source": "CC",
      "priority": 7,
      "name": "Morko",
      "en": "Morko",
      "size": "Pequeno",
      "type": "Feérico",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "1/4",
      "ac": 12,
      "hp": 17,
      "hpFormula": "5d6",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 12,
        "DES": 15,
        "CON": 11,
        "INT": 12,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "senses": "Percepção passiva 12",
      "languages": "Élfico, Silvestre",
      "habitats": [
        "Planície",
        "Urbano",
        "Floresta"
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
          "name": "Lança",
          "atkType": "Corpo a Corpo ou à Distância",
          "atkBonus": 3,
          "reach": "1,5 m",
          "range": "6/18 m",
          "dmg": "1d6+1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 4 (1d6 + 1) ou 5 (1d8 + 1) Perfurante."
        },
        {
          "name": "Olhar Desdenhoso (Recarga 6)",
          "save": "SAB CD 13",
          "desc": "Alvo a 9 m: TR SAB CD 13 ou amaldiçoado com maus modos (Desv. em testes/TR de CAR até Remover Maldição ou beber jarro de leite coalhado)."
        },
        {
          "name": "Encolher (1/Descanso)",
          "desc": "Vira Miúdo por 1 min (metade dados de FOR, Desv. FOR)."
        }
      ],
      "lore": "Feérico parasita imune ao fogo que dorme dentro de chaminés defumando casas e amaldiçoa camponeses antes de festas de aldeia."
    },
    {
      "id": "cc_living_shade",
      "source": "CC",
      "priority": 7,
      "name": "Sombra Viva",
      "en": "Living Shade",
      "size": "Médio",
      "type": "Feérico",
      "tag": "",
      "alignment": "Neutro",
      "cr": "1/4",
      "ac": 12,
      "hp": 22,
      "hpFormula": "5d8",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 6,
        "DES": 14,
        "CON": 10,
        "INT": 9,
        "SAB": 10,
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
        "Trovão"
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
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Urbano",
        "Planar (Plano das Sombras)"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Amorfo",
          "desc": "Passa por frestas de 2,5 cm sem se espremer."
        },
        {
          "name": "Sensibilidade à Luz Solar",
          "desc": "Sob luz solar, Desvantagem em jogadas de ataque e testes de Percepção que dependam da visão."
        }
      ],
      "actions": [
        {
          "name": "Toque Sombrio",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Frio",
          "desc": "Acerto: 2 (1d4) Frio."
        }
      ],
      "bonusActions": [
        {
          "name": "Furtividade Sombria",
          "desc": "Esconde-se em meia-luz ou escuridão."
        }
      ],
      "lore": "Espírito feérico brincalhão nascido da própria sombra de um mortal que faz mímicas e pode servir como familiar (compartilhando Furtividade Sombria a 3 m)."
    },
    /* === ENTREGA 34A: Creature Codex Revised (Parte 5 — Bloco 1/3) === */
    {
      "id": "cc_snow_cat",
      "source": "CC",
      "priority": 7,
      "name": "Gato das Neves",
      "en": "Snow Cat",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 12,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": 2,
      "speed": {
        "walk": 15,
        "climb": 12
      },
      "attrs": {
        "FOR": 14,
        "DES": 14,
        "CON": 10,
        "INT": 3,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 4,
        "Furtividade": 6
      },
      "senses": "Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "tags": [
        "montaria"
      ],
      "traits": [
        {
          "name": "Sentidos Aguçados / Espreitador / Camuflagem na Neve",
          "desc": "Vant. Percepção (visão/audição/olfato) e Furtividade na neve; Mordida em surpreso Agarra (CD 12)."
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
          "desc": "Acerto: 5 (1d6 + 2) Perfurante (se alvo surpreso, Agarra Médio/menor CD 12)."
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
      "lore": "Lince do tamanho de uma pantera de patas largas que caminha sobre a neve fofa e costuma servir de batedor a gnomos e halflings."
    },
    {
      "id": "cc_skull_lantern",
      "source": "CC",
      "priority": 7,
      "name": "Lanterna de Crânio",
      "en": "Skull Lantern",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 14,
      "hpFormula": "4d4 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 0,
        "fly": 9
      },
      "attrs": {
        "FOR": 1,
        "DES": 16,
        "CON": 12,
        "INT": 3,
        "SAB": 6,
        "CAR": 5
      },
      "saves": {
        "DES": 5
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
        "Caído",
        "Inconsciente"
      ],
      "senses": "Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Clarão / Iluminação / Fortitude Morta-Viva",
          "desc": "Luz 6 m (+6 m); em escuridão mágica dissipa em raio 9 m por 1d4 rodadas e desliga (50% reanima em 1 sem.); TR CON CD 5+dano evita 0 PV (salvo Radiante/crítico)."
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
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Feixe de Fogo (Recarga 6)",
          "save": "DES CD 13",
          "dmg": "2d6",
          "dmgType": "Fogo",
          "desc": "Linha 4,5×1,5 m: TR DES CD 13 ou 7 (2d6) Fogo (metade em sucesso)."
        }
      ],
      "lore": "Crânio flutuante de luz esverdeada surgido espontaneamente de mortos-vivos vencidos que pode ser adestrado na coleira como lanterna."
    },
    /* === ENTREGA 34B: Creature Codex Revised (Parte 5 — Bloco 2/3) === */
    {
      "id": "cc_wolpertinger",
      "source": "CC",
      "priority": 7,
      "name": "Wolpertinger",
      "en": "Wolpertinger",
      "size": "Miúdo",
      "type": "Monstruosidade",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "1/4",
      "ac": 13,
      "hp": 9,
      "hpFormula": "2d4 + 4",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "burrow": 3,
        "fly": 9
      },
      "attrs": {
        "FOR": 6,
        "DES": 16,
        "CON": 14,
        "INT": 5,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Sobrevoo",
          "desc": "Não provoca ataques de oportunidade ao voar para fora do alcance inimigo."
        },
        {
          "name": "Investida / Salto Parado",
          "desc": "+2 (1d4) na Chifrada após 3 m+; salta 6 m/3 m sem impulso."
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
          "desc": "Acerto: 5 (1d4 + 3) Perfurante."
        },
        {
          "name": "Chifrada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1d4+3",
          "dmgType": "Perfurante",
          "desc": "Acerto: 5 (1d4 + 3) Perfurante (+2 [1d4] após Investida 3 m+)."
        },
        {
          "name": "Guincho (Recarga 6)",
          "save": "CON CD 13",
          "desc": "Raio 9 m: TR CON CD 13 ou Surdo 1 min (Bestas INT ≤4 também fazem TR SAB CD 13 ou Amedrontadas 1 turno)."
        }
      ],
      "lore": "Coelho alado com galhada e presas adorado por feéricos e gnomos que pode atuar como familiar (compartilha Salto Parado a 3 m)."
    },
    /* === FECHAMENTO FINAL DO ARQUIVO (LOTE 7 CONCLUÍDO) === */
  ];

  monApi.registerMonsters(ND_1_4_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
