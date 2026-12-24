/* ============================================================================
   LIVRO DA ALMA v5.0 — BESTIÁRIO OFICIAL: ND 0
   Arquivo: data/monstros/nd-0.js
   [PARCIAL — AGUARDANDO PRÓXIMAS ENTREGAS E RODAPÉ FINAL]
   ============================================================================ */

(function (global) {
  "use strict";

  const monApi = global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO;
  if (!monApi) return;

  const ND_0_MONSTROS = [
    /* === ENTREGA 01: Monster Manual 2024 (Partes 1 e 2) === */
    {
      "id": "mm24_awakened_shrub",
      "source": "MM2024",
      "priority": 1,
      "name": "Arbusto Desperto",
      "en": "Awakened Shrub",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Neutro",
      "cr": "0",
      "ac": 9,
      "hp": 10,
      "hpFormula": "3d6",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 3,
        "DES": 8,
        "CON": 11,
        "INT": 10,
        "SAB": 10,
        "CAR": 6
      },
      "vulnerabilities": [
        "Fogo"
      ],
      "resistances": [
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
          "name": "Arranhão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 Cortante."
        }
      ],
      "lore": "Arbustos e plantas pequenas dotadas de consciência, voz e mobilidade por magia primal."
    },
    {
      "id": "mm24_shrieker_fungus",
      "source": "MM2024",
      "priority": 1,
      "name": "Fungo Guinchador",
      "en": "Shrieker Fungus",
      "size": "Médio",
      "type": "Planta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 5,
      "hp": 13,
      "hpFormula": "3d8",
      "initBonus": -5,
      "speed": {
        "walk": 1.5
      },
      "attrs": {
        "FOR": 1,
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
      "actions": [],
      "reactions": [
        {
          "name": "Guincho",
          "desc": "Gatilho: uma criatura ou fonte de luz plena se move a até 9 m. Emite um guincho audível a até 90 m por 1 minuto ou até morrer."
        }
      ],
      "lore": "Cogumelos do Subterrâneo que disparam guinchos estridentes ao detectar luz ou movimento, atraindo predadores."
    },
    {
      "id": "mm24_crawling_claw",
      "source": "MM2024",
      "priority": 1,
      "name": "Garra Rastejante",
      "en": "Crawling Claw",
      "size": "Miúdo",
      "type": "Morto-Vivo",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "0",
      "ac": 12,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 13,
        "DES": 14,
        "CON": 11,
        "INT": 5,
        "SAB": 10,
        "CAR": 4
      },
      "immunities": [
        "Necrótico",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Exaustão",
        "Amedrontado",
        "Incapacitado",
        "Envenenado"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 10",
      "languages": "Entende Comum, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "2",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 2 Necrótico."
        }
      ],
      "lore": "Mãos decepadas animadas por malícia ou necromancia que rastejam para assassinar os vivos."
    },
    {
      "id": "mm24_commoner",
      "source": "MM2024",
      "priority": 1,
      "name": "Plebeu",
      "en": "Commoner",
      "size": "Médio ou Pequeno",
      "type": "Humanoide",
      "tag": "",
      "alignment": "Neutro",
      "cr": "0",
      "ac": 10,
      "hp": 4,
      "hpFormula": "1d8",
      "initBonus": 0,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 10,
        "DES": 10,
        "CON": 10,
        "INT": 10,
        "SAB": 10,
        "CAR": 10
      },
      "gear": "Clava",
      "senses": "Percepção passiva 10",
      "languages": "Comum",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Individual",
      "traits": [
        {
          "name": "Treinamento",
          "desc": "O plebeu tem proficiência em uma perícia à escolha do Mestre e tem Vantagem sempre que faz testes com essa perícia."
        }
      ],
      "actions": [
        {
          "name": "Clava",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) Concussão."
        }
      ],
      "lore": "Cidadãos comuns, artesãos, fazendeiros e trabalhadores do cotidiano que não seguem vida de aventuras."
    },
    /* === ENTREGA 02: Monster Manual 2024 (Partes 3 e 4) === */
    {
      "id": "mm24_myconid_sprout",
      "source": "MM 2024",
      "priority": 1,
      "name": "Broto Miconide",
      "en": "Myconid Sprout",
      "size": "Pequeno",
      "type": "Planta",
      "tag": "",
      "alignment": "Leal e Neutro",
      "cr": "0",
      "ac": 10,
      "hp": 3,
      "hpFormula": "1d6",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 8,
        "DES": 10,
        "CON": 10,
        "INT": 8,
        "SAB": 11,
        "CAR": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 10",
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
          "name": "Pancada",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d4-1",
          "dmgType": "Concussão",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 - 1) Concussão mais 2 (1d4) Veneno."
        },
        {
          "name": "Esporos de Comunhão",
          "desc": "Expele esporos em emanação de 9 m. Criaturas na área com INT 2+ (exceto Constructos, Elementais e Mortos-Vivos) ganham telepatia de 9 m por 1 hora."
        }
      ],
      "lore": "Jovens miconides que cuidam de jardins fúngicos no Subterrâneo e vigiam invasores."
    },
    {
      "id": "mm24_homunculus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Homúnculo",
      "en": "Homunculus",
      "size": "Miúdo",
      "type": "Constructo",
      "tag": "",
      "alignment": "Neutro",
      "cr": "0",
      "ac": 13,
      "hp": 4,
      "hpFormula": "1d4 + 2",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "fly": 12
      },
      "attrs": {
        "FOR": 4,
        "DES": 15,
        "CON": 14,
        "INT": 10,
        "SAB": 10,
        "CAR": 7
      },
      "saves": {
        "SAB": 2,
        "CAR": 0
      },
      "immunities": [
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Qualquer"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Vínculo Telepático",
          "desc": "Enquanto no mesmo plano de existência que seu mestre, ambos podem se comunicar telepaticamente."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "save": "CON CD 12",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante e TR CON CD 12. Falha: Envenenado até o fim do próximo turno do homúnculo. Falha por 5 ou mais: Envenenado e Inconsciente por 1 minuto (termina se sofrer dano)."
        }
      ],
      "lore": "Pequenos assistentes alados criados a partir do sangue de um mago, ligados telepaticamente ao criador."
    },
    {
      "id": "mm24_larva",
      "source": "MM 2024",
      "priority": 1,
      "name": "Larva",
      "en": "Larva",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "",
      "alignment": "Neutro e Mau",
      "cr": "0",
      "ac": 9,
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": -1,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 9,
        "DES": 9,
        "CON": 10,
        "INT": 6,
        "SAB": 10,
        "CAR": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Entende Comum mais um outro idioma, mas não fala",
      "habitats": [
        "Planos (Planos Inferiores)"
      ],
      "treasure": "Nenhum",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d4-1",
          "dmgType": "Necrótico",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 - 1) Necrótico."
        }
      ],
      "lore": "Almas condenadas aos Planos Inferiores na forma de vermes pálidos negociados por megeras da noite."
    },
    {
      "id": "mm24_lemure",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lêmure",
      "en": "Lemure",
      "size": "Médio",
      "type": "Corruptor",
      "tag": "Diabo",
      "alignment": "Leal e Mau",
      "cr": "0",
      "ac": 9,
      "hp": 9,
      "hpFormula": "2d8",
      "initBonus": -3,
      "speed": {
        "walk": 6
      },
      "attrs": {
        "FOR": 10,
        "DES": 5,
        "CON": 11,
        "INT": 1,
        "SAB": 11,
        "CAR": 3
      },
      "resistances": [
        "Frio"
      ],
      "immunities": [
        "Fogo",
        "Veneno"
      ],
      "conditionImmunities": [
        "Enfeitiçado",
        "Amedrontado",
        "Envenenado"
      ],
      "senses": "Visão no Escuro 36 m (não impedida por Escuridão mágica); Percepção passiva 10",
      "languages": "Entende Infernal, mas não fala",
      "habitats": [
        "Planos (Nove Infernos)"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Restauração Infernal",
          "desc": "Se morrer nos Nove Infernos, revive com todos os PV em 1d10 dias, salvo se morto por criatura sob efeito de Bênção ou se seus restos forem aspergidos com Água Benta."
        }
      ],
      "actions": [
        {
          "name": "Limo Vil",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Veneno",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) Veneno."
        }
      ],
      "lore": "A forma mais ínfima de diabo nos Nove Infernos, massas angustiadas de protomatéria infernal."
    },
    /* === ENTREGA 04: Monster Manual 2024 (Apêndice A: Animais) === */
    {
      "id": "mm24_vulture",
      "source": "MM 2024",
      "priority": 1,
      "name": "Abutre",
      "en": "Vulture",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 10,
      "hp": 5,
      "hpFormula": "1d8 + 1",
      "initBonus": 0,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 7,
        "DES": 10,
        "CON": 13,
        "INT": 2,
        "SAB": 12,
        "CAR": 4
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Táticas de Matilha",
          "desc": "Vantagem em ataques contra uma criatura se pelo menos um aliado não Incapacitado estiver a até 1,5 m dela."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) Perfurante."
        }
      ],
      "lore": "Ave necrófaga que circula em bandos sobre campos de batalha e desertos."
    },
    {
      "id": "mm24_spider",
      "source": "MM 2024",
      "priority": 1,
      "name": "Aranha",
      "en": "Spider",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 2,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 2,
        "DES": 14,
        "CON": 8,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "1d4 Veneno",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante mais 2 (1d4) Veneno."
        }
      ],
      "lore": "Pequeno aracnídeo escalador encontrado em quase qualquer ambiente."
    },
    {
      "id": "mm24_baboon",
      "source": "MM 2024",
      "priority": 1,
      "name": "Babuíno",
      "en": "Baboon",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 3,
      "hpFormula": "1d6",
      "initBonus": 2,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 14,
        "CON": 11,
        "INT": 4,
        "SAB": 12,
        "CAR": 6
      },
      "senses": "Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d4-1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 − 1) Perfurante."
        }
      ],
      "lore": "Macaco social de colinas e florestas que age em bandos barulhentos e coordenados."
    },
    {
      "id": "mm24_giant_fire_beetle",
      "source": "MM 2024",
      "priority": 1,
      "name": "Besouro de Fogo Gigante",
      "en": "Giant Fire Beetle",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 4,
      "hpFormula": "1d6 + 1",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 8,
        "DES": 10,
        "CON": 12,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "resistances": [
        "Fogo"
      ],
      "senses": "Percepção às Cegas 9 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Iluminação",
          "desc": "Emite luz plena em 3 m de raio e meia-luz por mais 3 m."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Fogo",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 Fogo."
        }
      ],
      "lore": "Besouro cavernícola bioluminescente valorizado por mineiros e exploradores por suas glândulas luminosas."
    },
    {
      "id": "mm24_goat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Bode",
      "en": "Goat",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 10,
      "hp": 4,
      "hpFormula": "1d8",
      "initBonus": 0,
      "speed": {
        "walk": 12,
        "climb": 9
      },
      "attrs": {
        "FOR": 11,
        "DES": 10,
        "CON": 11,
        "INT": 2,
        "SAB": 10,
        "CAR": 5
      },
      "saves": {
        "FOR": 2
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Colina",
        "Montanha",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Investida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Concussão, ou 2 (1d4) se o bode se moveu 6 m+ em linha reta imediatamente antes."
        }
      ],
      "lore": "Animal doméstico ou montanhês teimoso e excelente escalador de terrenos íngremes."
    },
    {
      "id": "mm24_crab",
      "source": "MM 2024",
      "priority": 1,
      "name": "Caranguejo",
      "en": "Crab",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 3,
      "hpFormula": "1d4 + 1",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 6,
        "DES": 11,
        "CON": 12,
        "INT": 1,
        "SAB": 8,
        "CAR": 2
      },
      "skills": {
        "Furtividade": 2
      },
      "senses": "Percepção às Cegas 9 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        }
      ],
      "actions": [
        {
          "name": "Pinça",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Concussão."
        }
      ],
      "lore": "Crustáceo anfíbio costeiro dotado de carapaça dura e pinças."
    },
    {
      "id": "mm24_seahorse",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cavalo-Marinho",
      "en": "Seahorse",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "swim": 6
      },
      "attrs": {
        "FOR": 1,
        "DES": 12,
        "CON": 8,
        "INT": 1,
        "SAB": 10,
        "CAR": 2
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "senses": "Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Impulso de Bolhas",
          "desc": "Debaixo d'água, move-se até seu deslocamento de natação sem provocar ataques de oportunidade."
        }
      ],
      "lore": "Pequeno peixe marinho inofensivo que se camufla entre algas e corais."
    },
    {
      "id": "mm24_deer",
      "source": "MM 2024",
      "priority": 1,
      "name": "Cervo",
      "en": "Deer",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 4,
      "hpFormula": "1d8",
      "initBonus": 3,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 11,
        "DES": 16,
        "CON": 11,
        "INT": 2,
        "SAB": 14,
        "CAR": 5
      },
      "skills": {
        "Percepção": 4
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 14",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Ágil",
          "desc": "Não provoca ataques de oportunidade ao sair do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Investida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d4",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 2 (1d4) Concussão."
        }
      ],
      "lore": "Herbívoro veloz e arisco de bosques e campinas que escapa com facilidade de predadores."
    },
    {
      "id": "mm24_jackal",
      "source": "MM 2024",
      "priority": 1,
      "name": "Chacal",
      "en": "Jackal",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 3,
      "hpFormula": "1d6",
      "initBonus": 2,
      "speed": {
        "walk": 12
      },
      "attrs": {
        "FOR": 8,
        "DES": 15,
        "CON": 11,
        "INT": 3,
        "SAB": 12,
        "CAR": 6
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 4
      },
      "senses": "Visão no Escuro 27 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Planície"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 1,
          "reach": "1,5 m",
          "dmg": "1d4-1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +1, alcance 1,5 m. Acerto: 1 (1d4 − 1) Perfurante."
        }
      ],
      "lore": "Canídeo astuto e furtivo de desertos e savanas com sentidos noturnos aguçados."
    },
    {
      "id": "mm24_owl",
      "source": "MM 2024",
      "priority": 1,
      "name": "Coruja",
      "en": "Owl",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 1,
      "speed": {
        "walk": 1.5,
        "fly": 18
      },
      "attrs": {
        "FOR": 3,
        "DES": 13,
        "CON": 8,
        "INT": 2,
        "SAB": 12,
        "CAR": 7
      },
      "skills": {
        "Percepção": 5,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 36 m; Percepção passiva 15",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Floresta",
        "Colina"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 1 Cortante."
        }
      ],
      "lore": "Ave de rapina silenciosa de visão noturna excepcional, favorita como familiar de magos."
    },
    {
      "id": "mm24_raven",
      "source": "MM 2024",
      "priority": 1,
      "name": "Corvo",
      "en": "Raven",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 15
      },
      "attrs": {
        "FOR": 2,
        "DES": 14,
        "CON": 10,
        "INT": 5,
        "SAB": 13,
        "CAR": 6
      },
      "skills": {
        "Percepção": 3
      },
      "senses": "Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Colina",
        "Pântano",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Mimetismo",
          "desc": "Imita sons simples que ouviu (Intuição CD 10 para reconhecer a imitação)."
        }
      ],
      "actions": [
        {
          "name": "Bico",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Ave inteligente e observadora capaz de imitar sussurros e sons simples."
    },
    {
      "id": "mm24_weasel",
      "source": "MM 2024",
      "priority": 1,
      "name": "Doninha",
      "en": "Weasel",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 8,
        "INT": 2,
        "SAB": 12,
        "CAR": 3
      },
      "skills": {
        "Acrobacia": 5,
        "Percepção": 3,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Planície",
        "Colina"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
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
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Pequeno caçador ágil e furtivo de tocas, troncos ocos e matagais."
    },
    {
      "id": "mm24_scorpion",
      "source": "MM 2024",
      "priority": 1,
      "name": "Escorpião",
      "en": "Scorpion",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 0,
      "speed": {
        "walk": 3
      },
      "attrs": {
        "FOR": 2,
        "DES": 11,
        "CON": 8,
        "INT": 1,
        "SAB": 8,
        "CAR": 2
      },
      "senses": "Percepção às Cegas 3 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Deserto"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Ferrão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "extraDmg": "1d6 Veneno",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Perfurante mais 3 (1d6) Veneno."
        }
      ],
      "lore": "Pequeno aracnídeo peçonhento que se esconde sob pedras e areia nos desertos."
    },
    {
      "id": "mm24_hawk",
      "source": "MM 2024",
      "priority": 1,
      "name": "Falcão",
      "en": "Hawk",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 3,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 5,
        "DES": 16,
        "CON": 8,
        "INT": 2,
        "SAB": 14,
        "CAR": 6
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Ártico",
        "Costa",
        "Floresta",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +5, alcance 1,5 m. Acerto: 1 Cortante."
        }
      ],
      "lore": "Ave de rapina veloz de visão extraordinária, frequentemente adestrada por nobres e batedores."
    },
    {
      "id": "mm24_cat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Gato",
      "en": "Cat",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 2,
      "speed": {
        "walk": 12,
        "climb": 12
      },
      "attrs": {
        "FOR": 3,
        "DES": 15,
        "CON": 10,
        "INT": 3,
        "SAB": 12,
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
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Floresta",
        "Planície",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Saltador",
          "desc": "A distância de salto do gato é determinada por Destreza em vez de Força."
        }
      ],
      "actions": [
        {
          "name": "Arranhão",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Cortante."
        }
      ],
      "lore": "Felino ágil e silencioso, companheiro frequente de cidades, navios e conjuradores."
    },
    {
      "id": "mm24_hyena",
      "source": "MM 2024",
      "priority": 1,
      "name": "Hiena",
      "en": "Hyena",
      "size": "Médio",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 5,
      "hpFormula": "1d8 + 1",
      "initBonus": 1,
      "speed": {
        "walk": 15
      },
      "attrs": {
        "FOR": 11,
        "DES": 13,
        "CON": 12,
        "INT": 2,
        "SAB": 12,
        "CAR": 5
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
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1d6",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 3 (1d6) Perfurante."
        }
      ],
      "lore": "Carniceiro e caçador social de savanas e desertos com mandíbulas poderosas."
    },
    {
      "id": "mm24_lizard",
      "source": "MM 2024",
      "priority": 1,
      "name": "Lagarto",
      "en": "Lizard",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 10,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 2,
        "DES": 11,
        "CON": 10,
        "INT": 1,
        "SAB": 8,
        "CAR": 3
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 9",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Deserto",
        "Floresta",
        "Pântano",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Pequeno réptil escalador encontrado em quase todos os climas quentes e cavernas."
    },
    {
      "id": "mm24_bat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Morcego",
      "en": "Bat",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "fly": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 15,
        "CON": 8,
        "INT": 2,
        "SAB": 12,
        "CAR": 4
      },
      "senses": "Percepção às Cegas 18 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Montanha",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Mamífero voador noturno que se orienta por ecolocalização em cavernas e ruínas."
    },
    {
      "id": "mm24_piranha",
      "source": "MM 2024",
      "priority": 1,
      "name": "Piranha",
      "en": "Piranha",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 3,
      "speed": {
        "walk": 1.5,
        "swim": 12
      },
      "attrs": {
        "FOR": 2,
        "DES": 16,
        "CON": 9,
        "INT": 1,
        "SAB": 7,
        "CAR": 2
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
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
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +5 (com Vantagem se o alvo não tiver todos os PV), alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Peixe carnívoro de dentes afiados atraído freneticamente por presas sangrando."
    },
    {
      "id": "mm24_octopus",
      "source": "MM 2024",
      "priority": 1,
      "name": "Polvo",
      "en": "Octopus",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 3,
      "hpFormula": "1d6",
      "initBonus": 2,
      "speed": {
        "walk": 1.5,
        "swim": 9
      },
      "attrs": {
        "FOR": 4,
        "DES": 15,
        "CON": 11,
        "INT": 3,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 6
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Subaquático"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Compressão",
          "desc": "Pode passar por espaços de até 2,5 cm sem movimento extra."
        },
        {
          "name": "Respiração Aquática",
          "desc": "Pode respirar apenas debaixo d'água."
        }
      ],
      "actions": [
        {
          "name": "Tentáculos",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Concussão",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Concussão."
        }
      ],
      "reactions": [
        {
          "name": "Nuvem de Tinta (1/Dia)",
          "desc": "Gatilho: uma criatura termina o turno a até 1,5 m enquanto o polvo está submerso. Libera tinta em cubo de 1,5 m (escuridão densa por 1 min) e nada até seu deslocamento de natação."
        }
      ],
      "lore": "Cefalópode camuflado capaz de espremer-se por frestas minúsculas e fugir em nuvens de tinta."
    },
    {
      "id": "mm24_rat",
      "source": "MM 2024",
      "priority": 1,
      "name": "Rato",
      "en": "Rat",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 10,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "climb": 6
      },
      "attrs": {
        "FOR": 2,
        "DES": 11,
        "CON": 9,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "skills": {
        "Percepção": 2
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 12",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano",
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Ágil",
          "desc": "Não provoca ataques de oportunidade ao sair do alcance de um inimigo."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Roedor oportunista e veloz presente em cidades, porões, pântanos e cavernas."
    },
    {
      "id": "mm24_frog",
      "source": "MM 2024",
      "priority": 1,
      "name": "Sapo",
      "en": "Frog",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 1,
      "hpFormula": "1d4 - 1",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "swim": 6
      },
      "attrs": {
        "FOR": 1,
        "DES": 13,
        "CON": 8,
        "INT": 1,
        "SAB": 8,
        "CAR": 3
      },
      "skills": {
        "Percepção": 1,
        "Furtividade": 3
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 11",
      "languages": "Nenhum",
      "habitats": [
        "Floresta",
        "Pântano"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Anfíbio",
          "desc": "Pode respirar ar e água."
        },
        {
          "name": "Salto Parado",
          "desc": "Salto em distância de até 3 m e em altura de até 1,5 m, com ou sem impulso."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +3, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Pequeno anfíbio saltador comum em brejos, lagos e florestas úmidas."
    },
    {
      "id": "mm24_badger",
      "source": "MM 2024",
      "priority": 1,
      "name": "Texugo",
      "en": "Badger",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 5,
      "hpFormula": "1d4 + 3",
      "initBonus": 0,
      "speed": {
        "walk": 6,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 10,
        "DES": 11,
        "CON": 16,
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
      "senses": "Visão no Escuro 9 m; Percepção passiva 13",
      "languages": "Nenhum",
      "habitats": [
        "Floresta"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +2, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "lore": "Mamífero escavador tenaz e resistente a toxinas naturais."
    },
    {
      "id": "mm24_eagle",
      "source": "MM 2024",
      "priority": 1,
      "name": "Águia",
      "en": "Eagle",
      "size": "Pequeno",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 4,
      "hpFormula": "1d6 + 1",
      "initBonus": 2,
      "speed": {
        "walk": 3,
        "fly": 18
      },
      "attrs": {
        "FOR": 6,
        "DES": 15,
        "CON": 12,
        "INT": 2,
        "SAB": 14,
        "CAR": 7
      },
      "skills": {
        "Percepção": 6
      },
      "senses": "Percepção passiva 16",
      "languages": "Nenhum",
      "habitats": [
        "Costa",
        "Planície",
        "Colina",
        "Montanha"
      ],
      "treasure": "Nenhum",
      "companionEligible": true,
      "tags": [
        "familiar"
      ],
      "traits": [],
      "actions": [
        {
          "name": "Garras",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1d4+2",
          "dmgType": "Cortante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 4 (1d4 + 2) Cortante."
        }
      ],
      "lore": "Ave de rapina de visão aguçada que plana sobre montanhas, colinas e costas."
    },
    /* === ENTREGA 09: Mordenkainen Presents: Monsters of the Multiverse (Parte 5 — Final) === */
    {
      "id": "mpmm_cranium_rat",
      "source": "MPMM",
      "priority": 2,
      "name": "Rato Craniano",
      "en": "Cranium Rat",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 12,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 2,
      "speed": {
        "walk": 9
      },
      "attrs": {
        "FOR": 2,
        "DES": 14,
        "CON": 10,
        "INT": 4,
        "SAB": 11,
        "CAR": 8
      },
      "senses": "Visão no Escuro 9 m; Percepção passiva 10",
      "languages": "Telepatia 9 m",
      "habitats": [
        "Subterrâneo",
        "Urbano"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Manto Telepático",
          "desc": "Imune a leitura de pensamentos, detecção de emoções e magias de adivinhação."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 4,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Ataque Corpo a Corpo: +4, alcance 1,5 m. Acerto: 1 Perfurante."
        }
      ],
      "bonusActions": [
        {
          "name": "Iluminação",
          "desc": "Emite ou extingue meia-luz de 1,5 m a partir do cérebro exposto."
        }
      ],
      "lore": "Rato alterado psionicamente por devoradores de mentes com cérebro exposto luminoso usado como espião."
    },
    /* === ENTREGA 17: Tome of Beasts 2 (Parte 1) === */
    {
      "id": "tob2_lantern_beetle",
      "source": "ToB2",
      "priority": 5,
      "name": "Besouro-Lanterna",
      "en": "Lantern Beetle",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 13,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 1,
      "speed": {
        "walk": 9,
        "climb": 3,
        "fly": 3
      },
      "attrs": {
        "FOR": 6,
        "DES": 12,
        "CON": 10,
        "INT": 1,
        "SAB": 7,
        "CAR": 3
      },
      "senses": "Percepção passiva 8",
      "languages": "Nenhum",
      "habitats": [
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Iluminação",
          "desc": "Luz plena 3 m + meia-luz 3 m (continua brilhando 6 h após a morte)."
        }
      ],
      "actions": [
        {
          "name": "Chifre",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 1 Perfurante."
        }
      ],
      "lore": "Besouro subterrâneo dócil de abdômen bioluminescente muito popular entre magos aprendizes como familiar luminoso."
    },
    /* === ENTREGA 23: Tome of Beasts 2 (Parte 7 + Apêndice) === */
    {
      "id": "tob2_bilby",
      "source": "ToB2",
      "priority": 5,
      "name": "Bilby",
      "en": "Bilby",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 10,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 0,
      "speed": {
        "walk": 9,
        "burrow": 1.5
      },
      "attrs": {
        "FOR": 6,
        "DES": 10,
        "CON": 10,
        "INT": 2,
        "SAB": 10,
        "CAR": 8
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Deserto",
        "Subterrâneo"
      ],
      "treasure": "Nenhum",
      "tags": [
        "familiar"
      ],
      "traits": [
        {
          "name": "Camuflagem nas Sombras",
          "desc": "Vantagem em Furtividade na penumbra ou escuridão."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 2,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 1 Perfurante."
        }
      ],
      "lore": "Marsupial orelhudo de desertos e cavernas que revira mochilas por comida e serve como familiar."
    },
    /* === ENTREGA 27: Tome of Beasts 3 (Parte 4) === */
    {
      "id": "tob3_meerkat",
      "source": "ToB3",
      "priority": 6,
      "name": "Suricate",
      "en": "Meerkat",
      "size": "Miúdo",
      "type": "Besta",
      "tag": "",
      "alignment": "Sem Alinhamento",
      "cr": "0",
      "ac": 11,
      "hp": 2,
      "hpFormula": "1d4",
      "initBonus": 1,
      "speed": {
        "walk": 6,
        "burrow": 3
      },
      "attrs": {
        "FOR": 4,
        "DES": 12,
        "CON": 10,
        "INT": 2,
        "SAB": 10,
        "CAR": 4
      },
      "resistances": [
        "Veneno"
      ],
      "senses": "Percepção passiva 10",
      "languages": "Nenhum",
      "habitats": [
        "Planície",
        "Deserto"
      ],
      "treasure": "Nenhum",
      "traits": [
        {
          "name": "Visão Aguçada",
          "desc": "Vantagem em testes de Percepção que dependam da visão."
        },
        {
          "name": "Caçador de Cobras",
          "desc": "Vantagem em TR contra Envenenado."
        }
      ],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 3,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 1 Perfurante."
        }
      ],
      "lore": "Pequeno mamífero sentinela de savanas resistente a veneno de serpentes."
    },
    /* === ENTREGA 34C (FINAL): Creature Codex Revised (Parte 5 — Bloco 3/3) === */
    {
      "id": "cc_zoog",
      "source": "CC",
      "priority": 7,
      "name": "Zoog",
      "en": "Zoog",
      "size": "Miúdo",
      "type": "Aberração",
      "tag": "",
      "alignment": "Caótico e Mau",
      "cr": "0",
      "ac": 13,
      "hp": 3,
      "hpFormula": "1d4 + 1",
      "initBonus": 3,
      "speed": {
        "walk": 9,
        "climb": 9
      },
      "attrs": {
        "FOR": 3,
        "DES": 16,
        "CON": 12,
        "INT": 11,
        "SAB": 10,
        "CAR": 8
      },
      "skills": {
        "Percepção": 2,
        "Furtividade": 5
      },
      "senses": "Visão no Escuro 18 m; Percepção passiva 12",
      "languages": "Dialeto Obscuro, Dialeto do Vazio",
      "habitats": [
        "Subterrâneo",
        "Floresta",
        "Urbano"
      ],
      "treasure": "Individual",
      "traits": [],
      "actions": [
        {
          "name": "Mordida",
          "atkType": "Corpo a Corpo",
          "atkBonus": 5,
          "reach": "1,5 m",
          "dmg": "1",
          "dmgType": "Perfurante",
          "desc": "Acerto: 1 Perfurante."
        }
      ],
      "lore": "Roedor inteligente de tentáculos bucais servo de deuses do Vazio que rouba moedas, negocia segredos proibidos e odeia felinos."
    }
  ];

  monApi.registerMonsters(ND_0_MONSTROS);
})(typeof window !== "undefined" ? window : globalThis);
