/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 27: TALENTOS GERAIS PHB 2024 (41)
   Arquivo: data/talentos/gerais.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: Todos os 41 Talentos Gerais do Livro do Jogador D&D 5.5e (Nv. 4+)
             com pré-requisitos padronizados e bônus mecânicos mapeados.
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de gerais.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Talentos Gerais PHB 2024 (41)", [
    {
      id: "adepto_elemental", name: "Adepto Elemental", enName: "Elemental Adept", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Conjuração ou Magia de Pacto",
      prereq: { ruleId: "feat_adepto_elemental", minLevel: 4, spellcasting: true },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: true,
      summary: "+1 INT/SAB/CAR; magias de 1 elemento escolhido ignoram Resistência e tratam 1 como 2.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Escolha Ácido, Frio, Fogo, Elétrico ou Trovejante: suas magias ignoram Resistência a esse dano e resultados 1 nos dados de dano contam como 2 (repetível p/ outro elemento)."
      ]
    },
    {
      id: "atirador_agucado", name: "Atirador Aguçado", enName: "Sharpshooter", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_atirador_agucado", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; ignora Meia/Três-Quartos de Cobertura, atira a 1,5 m sem Desvantagem e sem Desv. em distância longa.",
      benefits: [
        "+1 em DES (teto 20).",
        "Ignora Meia Cobertura (+2 CA) e Três-Quartos de Cobertura (+5 CA) em ataques à distância com arma.",
        "Sem Desvantagem por inimigo a 1,5 m e sem Desvantagem por distância longa."
      ]
    },
    {
      id: "atirador_magico", name: "Atirador Mágico", enName: "Spell Sniper", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Conjuração ou Magia de Pacto",
      prereq: { ruleId: "feat_atirador_magico", minLevel: 4, spellcasting: true },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; ignora Cobertura em magias de ataque, sem Desv. a 1,5 m e +18 m de alcance.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Ataques mágicos ignoram Meia e Três-Quartos de Cobertura e não sofrem Desvantagem a 1,5 m.",
        "Aumenta em +18 m o alcance de magias de ataque com alcance ≥ 3 m."
      ]
    },
    {
      id: "atleta", name: "Atleta", enName: "Athlete", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_atleta", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; Deslocamento de Escalada, levanta gastando só 1,5 m e salta com 1,5 m de corrida.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Ganha Deslocamento de Escalada igual ao de caminhada.",
        "Levantar-se de Caído custa apenas 1,5 m de movimento; saltos exigem só 1,5 m de embalo."
      ]
    },
    {
      id: "ator", name: "Ator", enName: "Actor", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, CAR 13+",
      prereq: { ruleId: "feat_ator", minLevel: 4, attrs: { CAR: 13 } },
      asiChoices: ["CAR"], asiCap: 20, repeatable: false,
      summary: "+1 CAR; Vantagem em Enganação/Atuação disfarçado e imita vozes e sons perfeitamente.",
      benefits: [
        "+1 em CAR (teto 20).",
        "Vantagem em Enganação e Atuação ao se passar por outra pessoa.",
        "Mimetismo: imita vozes ou sons ouvidos por 1 minuto (Intuição vs sua CD CAR)."
      ]
    },
    {
      id: "carregador", name: "Investida (Carregador)", enName: "Charger", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_carregador", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; +3 m na Disparada e mover 3 m em linha reta dá +1d8 dano OU empurra 3 m.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Disparada Aprimorada: +3 m de movimento ao usar a ação Disparada.",
        "Ataque de Investida (1×/turno): mover 3 m em linha reta até o alvo dá +1d8 no dano OU empurra 3 m (Grande−)."
      ]
    },
    {
      id: "chef", name: "Chef", enName: "Chef", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_chef", minLevel: 4 },
      asiChoices: ["CON", "SAB"], asiCap: 20, repeatable: false,
      summary: "+1 CON/SAB; Utensílios de Cozinheiro, +1d8 cura em Descanso Curto e petiscos que dão BP PV Temp.",
      benefits: [
        "+1 em CON ou SAB (teto 20) e proficiência em Utensílios de Cozinheiro.",
        "Em Descanso Curto, cozinha para 4+BP criaturas: quem gastar Dado de Vida cura +1d8 extra.",
        "Em 1h ou Descanso Longo cria BP guloseimas (duram 8h; Ação Bônus concede BP PV Temporários)."
      ],
      mechanical: { grantTools: ["utensilios_cozinheiro"] }
    },
    {
      id: "com_armadura_leve", name: "Com Armadura Leve", enName: "Lightly Armored", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_com_armadura_leve", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ganha proficiência em Armaduras Leves e Escudos.",
      benefits: ["+1 em FOR ou DES (teto 20) e treinamento com Armaduras Leves e Escudos."],
      mechanical: { grantArmorProfs: ["Leves", "Escudos"] }
    },
    {
      id: "com_armadura_media", name: "Com Armadura Média", enName: "Moderately Armored", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Proficiência em Armaduras Leves",
      prereq: { ruleId: "feat_com_armadura_media", minLevel: 4, proficiencies: { armor: ["leve", "leves"], armorAny: true } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ganha proficiência em Armaduras Médias.",
      benefits: ["+1 em FOR ou DES (teto 20) e treinamento com Armaduras Médias."],
      mechanical: { grantArmorProfs: ["Médias"] }
    },
    {
      id: "com_armadura_pesada", name: "Com Armadura Pesada", enName: "Heavily Armored", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Proficiência em Armaduras Médias",
      prereq: { ruleId: "feat_com_armadura_pesada", minLevel: 4, proficiencies: { armor: ["media", "medias"], armorAny: true } },
      asiChoices: ["FOR", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON; ganha proficiência em Armaduras Pesadas.",
      benefits: ["+1 em FOR ou CON (teto 20) e treinamento com Armaduras Pesadas."],
      mechanical: { grantArmorProfs: ["Pesadas"] }
    },
    {
      id: "combatente_duas_armas", name: "Combatente com Duas Armas", enName: "Dual Wielder", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_combatente_duas_armas", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ataque Bônus extra com arma de 1 mão não-Pesada e saca/guarda 2 armas juntas.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Empunho Aprimorado: após atacar com arma Leve, pode usar Ação Bônus para atacar com outra arma CaC (sem Duas Mãos).",
        "Saque Rápido: saca ou guarda 2 armas ao mesmo tempo."
      ]
    },
    {
      id: "combatente_montado", name: "Combatente Montado", enName: "Mounted Combatant", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_combatente_montado", minLevel: 4 },
      asiChoices: ["FOR", "DES", "SAB"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES/SAB; Vantagem CaC contra desmontados menores, protege montaria e dá Evasão a ela.",
      benefits: [
        "+1 em FOR, DES ou SAB (teto 20).",
        "Vantagem em ataques CaC contra criaturas desmontadas menores que sua montaria.",
        "Redireciona ataques contra a montaria para você; a montaria ganha Evasão em TR DES."
      ]
    },
    {
      id: "conjurador_de_guerra", name: "Conjurador de Guerra", enName: "War Caster", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Conjuração ou Magia de Pacto",
      prereq: { ruleId: "feat_conjurador_de_guerra", minLevel: 4, spellcasting: true },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; Vantagem em Concentração, conjura magia como Ataque de Oportunidade e ignora mãos ocupadas p/ Somático.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Vantagem em TR de Constituição para manter Concentração.",
        "Magia Reativa: pode conjurar 1 magia de 1 Ação (alvo único) no lugar de Ataque de Oportunidade!",
        "Realiza componentes Somáticos mesmo segurando armas ou Escudo."
      ]
    },
    {
      id: "cortador", name: "Cortador", enName: "Slasher", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_cortador", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; dano Cortante reduz deslocamento em 3 m (1×/turno) e Crítico impõe Desvantagem nos ataques do alvo.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "1×/turno ao causar dano Cortante, reduz deslocamento do alvo em 3 m até o início do seu próximo turno.",
        "Em Acerto Crítico Cortante, o alvo sofre Desvantagem em todas as jogadas de ataque até seu próximo turno."
      ]
    },
    {
      id: "duelista_defensivo", name: "Duelista Defensivo", enName: "Defensive Duelist", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_duelista_defensivo", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; Reação com arma de Acuidade soma +BP na CA contra ataques CaC até o início do seu próximo turno!",
      benefits: [
        "+1 em DES (teto 20).",
        "Aparar (5.5e): Reação com arma de Acuidade ao ser atingido em CaC soma +BP à sua CA contra esse e todos os ataques CaC até o início do seu próximo turno!"
      ]
    },
    {
      id: "duravel", name: "Durável", enName: "Durable", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_duravel", minLevel: 4 },
      asiChoices: ["CON"], asiCap: 20, repeatable: false,
      summary: "+1 CON; Vantagem em Testes contra a Morte e gasta 1 Dado de Vida como Ação Bônus para curar!",
      benefits: [
        "+1 em CON (teto 20).",
        "Desafiar a Morte: Vantagem em todos os Testes contra a Morte.",
        "Recuperação Rápida: Ação Bônus gasta 1 Dado de Vida e recupera o valor rolado em PV."
      ]
    },
    {
      id: "envenenador", name: "Envenenador", enName: "Poisoner", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_envenenador", minLevel: 4 },
      asiChoices: ["DES", "INT"], asiCap: 20, repeatable: false,
      summary: "+1 DES/INT; ignora Resistência a Veneno, aplica veneno como Ação Bônus e fabrica BP doses (2d8 + Envenenado).",
      benefits: [
        "+1 em DES ou INT (teto 20) e proficiência em Kit de Venenos.",
        "Seu dano de Veneno ignora Resistência; aplica veneno em arma/munição como Ação Bônus.",
        "1h + 50 po fabrica BP doses de Veneno Potente (TR CON CD 8+attr+BP ou 2d8 Veneno + Envenenado)."
      ],
      mechanical: { grantTools: ["kit_venenos"] }
    },
    {
      id: "esmagador", name: "Esmagador", enName: "Crusher", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_esmagador", minLevel: 4 },
      asiChoices: ["FOR", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON; dano de Concussão empurra 1,5 m (1×/turno) e Crítico dá Vantagem em todos ataques contra o alvo!",
      benefits: [
        "+1 em FOR ou CON (teto 20).",
        "1×/turno ao causar dano de Concussão, move o alvo 1,5 m para um espaço desocupado (máx. 1 tamanho maior).",
        "Em Crítico de Concussão, todas as jogadas de ataque contra esse alvo têm Vantagem até o início do seu próximo turno."
      ]
    },
    {
      id: "especialista_besta", name: "Especialista em Besta", enName: "Crossbow Expert", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_especialista_besta", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; ignora Recarga de Bestas (inclusive sem mão livre), atira a 1,5 m sem Desv. e soma DES na Besta de Mão.",
      benefits: [
        "+1 em DES (teto 20).",
        "Ignora a propriedade Recarga de Bestas e recarrega mesmo sem mão livre.",
        "Sem Desvantagem a 1,5 m e soma mod. de habilidade no dano do ataque extra de Besta de Mão (Leve)."
      ]
    },
    {
      id: "especialista_pericia", name: "Especialista em Perícia", enName: "Skill Expert", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_especialista_pericia", minLevel: 4 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 em qualquer Atributo, +1 Proficiência em Perícia e +1 Especialização (2× BP).",
      benefits: [
        "+1 em qualquer Atributo à sua escolha (teto 20).",
        "Ganha Proficiência em 1 perícia e Especialização (2× BP) em 1 perícia em que seja proficiente."
      ]
    },
    {
      id: "furtivo", name: "Furtivo", enName: "Skulker", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, DES 13+",
      prereq: { ruleId: "feat_furtivo", minLevel: 4, attrs: { DES: 13 } },
      asiChoices: ["DES"], asiCap: 20, repeatable: false,
      summary: "+1 DES; Percepção às Cegas 3 m, Vantagem para Esconder-se em combate e errar tiro escondido não revela posição.",
      benefits: [
        "+1 em DES (teto 20) e Percepção às Cegas de 3 m.",
        "Vantagem em testes de Furtividade para usar Esconder-se em combate.",
        "Atirador Furtivo: errar um ataque à distância enquanto Escondido não revela sua localização."
      ]
    },
    {
      id: "agarrador", name: "Agarrador (Lutador)", enName: "Grappler", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_agarrador", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; Soco e Agarrão no mesmo golpe, Vantagem contra quem agarra e move em velocidade total!",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Soco e Agarrão (1×/turno): acertar Ataque Desarmado causa dano E tenta Agarrar no mesmo ataque!",
        "Vantagem em jogadas de ataque contra criaturas Agarradas por você; arrasta alvos do seu tamanho ou menores sem perder deslocamento!"
      ]
    },
    {
      id: "lider_inspirador", name: "Líder Inspirador", enName: "Inspiring Leader", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, SAB ou CAR 13+",
      prereq: { ruleId: "feat_lider_inspirador", minLevel: 4, attrsAny: { SAB: 13, CAR: 13 } },
      asiChoices: ["SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 SAB/CAR; após Descanso Curto ou Longo concede Nível + SAB/CAR em PV Temporários a até 6 aliados.",
      benefits: [
        "+1 em SAB ou CAR (teto 20).",
        "Discurso Encorajador: ao fim de Descanso Curto ou Longo, até 6 aliados (incl. você) a 9 m ganham Nível + mod. SAB/CAR em PV Temporários."
      ]
    },
    {
      id: "matador_de_magos", name: "Matador de Magos", enName: "Mage Slayer", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_matador_de_magos", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; impõe Desvantagem em Concentração ao causar dano e passa automaticamente em 1 TR mental/Curto!",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Quebrador de Concentração: inimigos que sofram dano seu têm Desvantagem no TR de Concentração.",
        "Mente Guardada (1×/Descanso Curto ou Longo): ao falhar em um TR de INT, SAB ou CAR, escolhe PASSAR automaticamente!"
      ]
    },
    {
      id: "mente_agucada", name: "Mente Aguçada", enName: "Keen Mind", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, INT 13+",
      prereq: { ruleId: "feat_mente_agucada", minLevel: 4, attrs: { INT: 13 } },
      asiChoices: ["INT"], asiCap: 20, repeatable: false,
      summary: "+1 INT; Proficiência ou Especialização em 1 perícia de INT e ação Estudar como Ação Bônus.",
      benefits: [
        "+1 em INT (teto 20).",
        "Ganha Proficiência (ou Especialização se já tiver) em Arcanismo, História, Investigação, Natureza ou Religião.",
        "Estudo Rápido: executa a ação Estudar como Ação Bônus."
      ]
    },
    {
      id: "mestre_armaduras_medias", name: "Mestre em Armaduras Médias", enName: "Medium Armor Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Proficiência em Armaduras Médias",
      prereq: { ruleId: "feat_mestre_armaduras_medias", minLevel: 4, proficiencies: { armor: ["media", "medias"], armorAny: true } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; soma até +3 de DES (em vez de +2) na CA de Armaduras Médias.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Com DES 16+, soma até +3 de Destreza (em vez de +2) na CA usando Armaduras Médias."
      ],
      mechanical: { mediumArmorDexCap: 3 }
    },
    {
      id: "mestre_armaduras_pesadas", name: "Mestre em Armaduras Pesadas", enName: "Heavy Armor Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Proficiência em Armaduras Pesadas",
      prereq: { ruleId: "feat_mestre_armaduras_pesadas", minLevel: 4, proficiencies: { armor: ["pesada", "pesadas"], armorAny: true } },
      asiChoices: ["FOR", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/CON; vestindo Armadura Pesada reduz todo dano físico (inclusive mágico na 5.5e!) em −BP.",
      benefits: [
        "+1 em FOR ou CON (teto 20).",
        "Redução de Dano (5.5e): vestindo Armadura Pesada, reduz qualquer dano Cortante, Perfurante e de Concussão sofrido em valor igual ao seu BP!"
      ],
      mechanical: { heavyArmorPhysicalDR: "BP" }
    },
    {
      id: "mestre_armas", name: "Mestre em Armas", enName: "Weapon Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_mestre_armas", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ganha acesso à propriedade de Maestria em 1 arma em que seja proficiente (trocável no Descanso Longo).",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Propriedade de Maestria: escolhe 1 arma simples ou marcial com a qual tenha proficiência para usar sua Maestria (pode trocar após Descanso Longo)."
      ]
    },
    {
      id: "mestre_armas_grandes", name: "Mestre em Armas Grandes", enName: "Great Weapon Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR 13+",
      prereq: { ruleId: "feat_mestre_armas_grandes", minLevel: 4, attrs: { FOR: 13 } },
      asiChoices: ["FOR"], asiCap: 20, repeatable: false,
      summary: "+1 FOR; soma +BP no dano de armas Pesadas na ação Atacar e faz ataque Bônus ao critar ou abater inimigo!",
      benefits: [
        "+1 em FOR (teto 20).",
        "Maestria Pesada (5.5e): ao acertar com arma Pesada na ação Atacar, soma +BP de dano extra!",
        "Tesar: ao conseguir Crítico ou reduzir criatura a 0 PV com arma CaC, realiza 1 ataque CaC extra como Ação Bônus."
      ],
      mechanical: { heavyWeaponDamageAddBP: true }
    },
    {
      id: "mestre_armas_haste", name: "Mestre em Armas de Haste", enName: "Polearm Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_mestre_armas_haste", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ataque Bônus com a haste (1d4 Concussão) e Reação quando inimigo entra no alcance.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Golpe com a Haste: após atacar com Bordão, Lança ou arma Pesada com Alcance, Ação Bônus ataca com a extremidade oposta (1d4 + mod Concussão).",
        "Golpe Reativo: Reação para atacar 1 criatura que entrar no seu alcance com essas armas."
      ]
    },
    {
      id: "mestre_escudos", name: "Mestre em Escudos", enName: "Shield Master", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, Proficiência em Escudos",
      prereq: { ruleId: "feat_mestre_escudos", minLevel: 4, proficiencies: { armor: ["escudo", "escudos"], armorAny: true } },
      asiChoices: ["FOR"], asiCap: 20, repeatable: false,
      summary: "+1 FOR; empurra ou derruba com Escudo após atacar CaC (sem gastar Bônus!) e anula dano em sucesso TR DES.",
      benefits: [
        "+1 em FOR (teto 20).",
        "Golpe de Escudo (1×/turno): após acertar CaC, força TR FOR (CD 8+FOR+BP) ou empurra 1,5 m / derruba Caído.",
        "Interpor Escudo: Reação em sucesso de TR DES para sofrer 0 dano em vez de metade!"
      ]
    },
    {
      id: "observador", name: "Observador", enName: "Observant", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, INT ou SAB 13+",
      prereq: { ruleId: "feat_observador", minLevel: 4, attrsAny: { INT: 13, SAB: 13 } },
      asiChoices: ["INT", "SAB"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB; Proficiência/Especialização em Intuição, Investigação ou Percepção e ação Procurar como Ação Bônus.",
      benefits: [
        "+1 em INT ou SAB (teto 20).",
        "Ganha Proficiência (ou Especialização se já tiver) em Intuição, Investigação ou Percepção.",
        "Busca Rápida: executa a ação Procurar como Ação Bônus."
      ]
    },
    {
      id: "perfurador", name: "Perfurador", enName: "Piercer", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_perfurador", minLevel: 4 },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; rerrola 1 dado de dano Perfurante/turno e rola +1 dado extra em Críticos Perfurantes.",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Perfurar (1×/turno): rerrola 1 dos dados de dano Perfurante e usa o novo resultado.",
        "Crítico Aprimorado: em Crítico Perfurante, rola +1 dado de dano da arma adicional."
      ]
    },
    {
      id: "resiliente_talento", name: "Resiliente", enName: "Resilient", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_resiliente", minLevel: 4 },
      asiChoices: ["FOR", "DES", "CON", "INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 em um Atributo sem proficiência em TR e ganha proficiência no Teste de Resistência dele.",
      benefits: ["Escolha 1 Atributo em que não tenha proficiência no TR: recebe +1 nesse Atributo (teto 20) e proficiência no seu TR."]
    },
    {
      id: "ritualista", name: "Ritualista", enName: "Ritual Caster", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, INT, SAB ou CAR 13+",
      prereq: { ruleId: "feat_ritualista", minLevel: 4, attrsAny: { INT: 13, SAB: 13, CAR: 13 } },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; aprende BP magias de Ritual (1º círculo) e 1×/Longo lança um Ritual no tempo normal!",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Aprende BP magias de 1º círculo com a etiqueta Ritual (sobe conforme seu BP aumenta).",
        "Ritual Rápido (1×/Descanso Longo): conjura um desses rituais no tempo normal sem +10 min e sem gastar espaço."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "sentinela", name: "Sentinela", enName: "Sentinel", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, FOR ou DES 13+",
      prereq: { ruleId: "feat_sentinela", minLevel: 4, attrsAny: { FOR: 13, DES: 13 } },
      asiChoices: ["FOR", "DES"], asiCap: 20, repeatable: false,
      summary: "+1 FOR/DES; ataca em Reação quem usa Desengajar ou ataca aliado adjacente, e zera o deslocamento ao acertar AdO!",
      benefits: [
        "+1 em FOR ou DES (teto 20).",
        "Guardião: Reação para fazer Ataque de Oportunidade quando inimigo a 1,5 m usar Desengajar ou atacar outro alvo.",
        "Parar: acertar um Ataque de Oportunidade reduz o deslocamento do alvo a 0 pelo resto do turno."
      ]
    },
    {
      id: "telecinetico", name: "Telecinético", enName: "Telekinetic", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_telecinetico", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; Mãos Mágicas invisível (+9 m) e Ação Bônus empurra/puxa criatura 1,5 m (TR FOR).",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Aprende Mãos Mágicas invisível sem V/S (+9 m de alcance se já conhecia).",
        "Empurrão Telecinético (Ação Bônus): 1 criatura a 9 m faz TR FOR ou é movida 1,5 m para perto ou longe de você."
      ]
    },
    {
      id: "telepatico", name: "Telepático", enName: "Telepathic", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_telepatico", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; telepatia a 18 m e conjura Detectar Pensamentos 1×/Descanso Longo sem espaço.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Fala Telepática: comunica-se mentalmente com criaturas visíveis a até 18 m (que conheçam 1 idioma).",
        "Sempre prepara Detectar Pensamentos (1×/Descanso Longo grátis sem V/S/M)."
      ]
    },
    {
      id: "tocado_pelas_fadas", name: "Tocado pelas Fadas", enName: "Fey-Touched", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_tocado_pelas_fadas", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; aprende Passo Nebuloso + 1 magia de 1º (Adivinhação/Encantamento), 1×/Longo grátis cada.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Sempre prepara Passo Nebuloso e 1 magia de 1º círculo de Adivinhação ou Encantamento (1×/Longo grátis cada + lançáveis com slots)."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "tocado_pelas_sombras", name: "Tocado pelas Sombras", enName: "Shadow-Touched", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+", prereq: { ruleId: "feat_tocado_pelas_sombras", minLevel: 4 },
      asiChoices: ["INT", "SAB", "CAR"], asiCap: 20, repeatable: false,
      summary: "+1 INT/SAB/CAR; aprende Invisibilidade + 1 magia de 1º (Ilusão/Necromancia), 1×/Longo grátis cada.",
      benefits: [
        "+1 em INT, SAB ou CAR (teto 20).",
        "Sempre prepara Invisibilidade e 1 magia de 1º círculo de Ilusão ou Necromancia (1×/Longo grátis cada + lançáveis com slots)."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "veloz", name: "Veloz", enName: "Speedy", category: "geral", source: "PHB 2024",
      prereqText: "Nível 4+, DES ou CON 13+",
      prereq: { ruleId: "feat_veloz", minLevel: 4, attrsAny: { DES: 13, CON: 13 } },
      asiChoices: ["DES", "CON"], asiCap: 20, repeatable: false,
      summary: "+1 DES/CON; +3 m de deslocamento, ignora Terreno Difícil na Disparada e AdO contra você têm Desvantagem.",
      benefits: [
        "+1 em DES ou CON (teto 20).",
        "Aumento de Velocidade: +3 metros de deslocamento permanente.",
        "Disparada ignora Terreno Difícil; Ataques de Oportunidade contra você sofrem Desvantagem."
      ],
      mechanical: { speedBonusM: 3 }
    }
  ]);
})(window);
