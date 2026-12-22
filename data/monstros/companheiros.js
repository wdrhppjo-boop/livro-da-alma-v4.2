/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 63: CATÁLOGO DE COMPANHEIROS & FORMAS
   Arquivo: data/monstros/companheiros.js
   Dependência: data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Conteúdo (32 Blocos Completos para Jogadores — Zero-Spoiler & Fix B5.4):
     - Montarias Comuns (`mount_common`): Cavalo de Montaria, Cavalo de Guerra,
       Pônei, Mula, Camelo, Mastim
     - Familiares (`familiar`): Coruja, Gato, Corvo, Morcego, Falcão, Aranha,
       Sapo, Doninha
     - Familiares do Pacto da Corrente (`pact_chain_familiar`): Diabrete,
       Pseudodragão, Quasit, Sprite, Esfinge da Maravilha
     - Formas Selvagens / Bestas (`wild_shape`): Lobo, Lobo Terrível, Urso
       Negro, Urso Pardo, Pantera, Águia Gigante, Crocodilo, Tubarão dos Recifes,
       Aranha Gigante, Tigre Dentes-de-Sabre
     - Companheiros de Classe & Magias: Besta da Terra/Mar/Céu (`ranger_companion`),
       Corcel Sobrenatural (`steed_spell`), Defensor de Aço & Servo Homúnculo
       (`artificer_construct`), Espírito Bestial/Feérico (`summon_spell`)
     - Companheiros de Títulos Especiais: Filhote de Dragão Dourado
       (`title_gold_dragon`), Guerreiro Veterano (`title_warrior`) e Gigante da
       Colina Aliado (`title_giant`)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MONSTROS || typeof global.LIVRO_ALMA_MONSTROS.registerMonsterPack !== "function") {
    console.error("LIVRO_ALMA_MONSTROS não encontrado. Carregue registro-monstros.js antes de companheiros.js.");
    return;
  }

  global.LIVRO_ALMA_MONSTROS.registerMonsterPack("Companheiros, Montarias & Formas Selvagens (32)", [
    /* ==================== MONTARIAS COMUNS (6) ==================== */
    {
      id: "cavalo_montaria", name: "Cavalo de Montaria", en: "Riding Horse", size: "Grande", type: "Besta",
      cr: "1/4", ac: 11, hp: 13, hpFormula: "2d10+2", speed: "18 m",
      attrs: { FOR: 16, DES: 13, CON: 12, INT: 2, SAB: 11, CAR: 7 },
      senses: "Percepção passiva 10", playerTags: ["mount_common", "wild_shape"],
      actions: [{ name: "Cascos", atkBonus: 5, dmg: "1d8+3", dmgType: "Concussão", desc: "Ataque CaC: +5, alcance 1,5 m. Acerto: 1d8 + 3 de dano de Concussão." }]
    },
    {
      id: "cavalo_guerra", name: "Cavalo de Guerra", en: "Warhorse", size: "Grande", type: "Besta",
      cr: "1/2", ac: 11, hp: 19, hpFormula: "3d10+3", speed: "18 m",
      attrs: { FOR: 18, DES: 12, CON: 13, INT: 2, SAB: 12, CAR: 7 },
      senses: "Percepção passiva 11", playerTags: ["mount_common", "wild_shape"],
      traits: [{ name: "Investida Atropeladora", desc: "Se mover 6 m+ em linha reta e acertar Cascos, alvo faz TR FOR CD 14 ou cai Caído (libera ataque Bônus de Cascos)." }],
      actions: [{ name: "Cascos", atkBonus: 6, dmg: "2d6+4", dmgType: "Concussão", desc: "Ataque CaC: +6, alcance 1,5 m. Acerto: 2d6 + 4 de dano de Concussão." }]
    },
    {
      id: "ponei", name: "Pônei", en: "Pony", size: "Médio", type: "Besta",
      cr: "1/8", ac: 10, hp: 11, hpFormula: "2d8+2", speed: "12 m",
      attrs: { FOR: 15, DES: 10, CON: 13, INT: 2, SAB: 11, CAR: 7 },
      senses: "Percepção passiva 10", playerTags: ["mount_common", "wild_shape"],
      actions: [{ name: "Cascos", atkBonus: 4, dmg: "1d6+2", dmgType: "Concussão", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1d6 + 2 Concussão." }]
    },
    {
      id: "mula", name: "Mula", en: "Mule", size: "Médio", type: "Besta",
      cr: "1/8", ac: 10, hp: 11, hpFormula: "2d8+2", speed: "12 m",
      attrs: { FOR: 14, DES: 10, CON: 13, INT: 2, SAB: 10, CAR: 5 },
      senses: "Percepção passiva 10", playerTags: ["mount_common", "wild_shape"],
      traits: [{ name: "Besta de Carga", desc: "Conta como tamanho Grande para capacidade de carga (carrega até 2× mais peso)." }, { name: "Passo Seguro", desc: "Vantagem em TR FOR e DES contra ser derrubada Caída." }],
      actions: [{ name: "Cascos", atkBonus: 4, dmg: "1d4+2", dmgType: "Concussão", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1d4 + 2 Concussão." }]
    },
    {
      id: "camelo", name: "Camelo", en: "Camel", size: "Grande", type: "Besta",
      cr: "1/8", ac: 10, hp: 17, hpFormula: "2d10+6", speed: "15 m",
      attrs: { FOR: 15, DES: 8, CON: 17, INT: 2, SAB: 11, CAR: 5 },
      senses: "Percepção passiva 10", playerTags: ["mount_common", "wild_shape"],
      actions: [{ name: "Mordida", atkBonus: 4, dmg: "1d4+2", dmgType: "Concussão", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1d4 + 2 Concussão." }]
    },
    {
      id: "mastim", name: "Mastim", en: "Mastiff", size: "Médio", type: "Besta",
      cr: "1/8", ac: 12, hp: 5, hpFormula: "1d8+1", speed: "12 m",
      attrs: { FOR: 13, DES: 14, CON: 12, INT: 3, SAB: 12, CAR: 7 },
      skills: "Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15",
      playerTags: ["mount_common", "wild_shape"],
      traits: [{ name: "Faro e Audição Aguçados", desc: "Vantagem em testes de Percepção baseados em olfato ou audição." }],
      actions: [{ name: "Mordida", atkBonus: 3, dmg: "1d6+1", dmgType: "Perfurante", desc: "Ataque CaC: +3, alcance 1,5 m. Acerto: 1d6 + 1 Perfurante e alvo Médio− faz TR FOR CD 11 ou cai Caído." }]
    },

    /* ==================== FAMILIARES PADRÃO (7) ==================== */
    {
      id: "coruja", name: "Coruja", en: "Owl", size: "Miúdo", type: "Besta",
      cr: "0", ac: 11, hp: 1, hpFormula: "1d4-1", speed: "1,5 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 3, DES: 13, CON: 8, INT: 2, SAB: 12, CAR: 7 },
      skills: "Furtividade +5, Percepção +5", senses: "Visão no Escuro 36 m, Percepção passiva 15",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Sobrevoo (Flyby)", desc: "Não provoca Ataques de Oportunidade ao sair do alcance inimigo voando." }, { name: "Visão e Audição Aguçadas", desc: "Vantagem em Percepção visual ou auditiva." }],
      actions: [{ name: "Garras", atkBonus: 3, dmg: "1", dmgType: "Cortante", desc: "Ataque CaC: +3, alcance 1,5 m. Acerto: 1 Cortante." }]
    },
    {
      id: "gato", name: "Gato", en: "Cat", size: "Miúdo", type: "Besta",
      cr: "0", ac: 12, hp: 2, hpFormula: "1d4", speed: "12 m, Escalada 12 m",
      attrs: { FOR: 3, DES: 15, CON: 10, INT: 3, SAB: 12, CAR: 7 },
      skills: "Furtividade +4, Percepção +3", senses: "Visão no Escuro 18 m, Percepção passiva 13",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Salto Ágil", desc: "Pula até 3 m sem embalo e tem Vantagem em Percepção pelo olfato." }],
      actions: [{ name: "Arranhão", atkBonus: 4, dmg: "1", dmgType: "Cortante", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1 Cortante." }]
    },
    {
      id: "corvo", name: "Corvo", en: "Raven", size: "Miúdo", type: "Besta",
      cr: "0", ac: 12, hp: 2, hpFormula: "1d4", speed: "3 m, Voo 15 m", hasFly: true,
      attrs: { FOR: 2, DES: 14, CON: 10, INT: 5, SAB: 13, CAR: 6 },
      skills: "Percepção +3", senses: "Percepção passiva 13",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Mimetismo", desc: "Imita sons simples que tenha ouvido (Intuição CD 10 para distinguir)." }],
      actions: [{ name: "Bico", atkBonus: 4, dmg: "1", dmgType: "Perfurante", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1 Perfurante." }]
    },
    {
      id: "morcego", name: "Morcego", en: "Bat", size: "Miúdo", type: "Besta",
      cr: "0", ac: 12, hp: 1, hpFormula: "1d4-1", speed: "1,5 m, Voo 9 m", hasFly: true,
      attrs: { FOR: 2, DES: 15, CON: 8, INT: 2, SAB: 12, CAR: 4 },
      senses: "Percepção às Cegas 18 m, Percepção passiva 11",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Ecolocalização", desc: "Não pode usar Percepção às Cegas enquanto Surdo; Vantagem em Percepção auditiva." }],
      actions: [{ name: "Mordida", atkBonus: 4, dmg: "1", dmgType: "Perfurante", desc: "Ataque CaC: +4, alcance 1,5 m. Acerto: 1 Perfurante." }]
    },
    {
      id: "falcao", name: "Falcão", en: "Hawk", size: "Miúdo", type: "Besta",
      cr: "0", ac: 13, hp: 1, hpFormula: "1d4-1", speed: "3 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 5, DES: 16, CON: 8, INT: 2, SAB: 14, CAR: 6 },
      skills: "Percepção +6", senses: "Percepção passiva 16",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Visão Aguçada", desc: "Vantagem em testes de Percepção baseados em visão." }],
      actions: [{ name: "Garras", atkBonus: 5, dmg: "1", dmgType: "Cortante", desc: "Ataque CaC: +5, alcance 1,5 m. Acerto: 1 Cortante." }]
    },
    {
      id: "aranha", name: "Aranha", en: "Spider", size: "Miúdo", type: "Besta",
      cr: "0", ac: 12, hp: 1, hpFormula: "1d4-1", speed: "6 m, Escalada 6 m",
      attrs: { FOR: 2, DES: 14, CON: 8, INT: 1, SAB: 10, CAR: 2 },
      skills: "Furtividade +4", senses: "Visão no Escuro 9 m, Percepção passiva 10",
      playerTags: ["familiar", "wild_shape"],
      traits: [{ name: "Escalada Aracnídea", desc: "Escala paredes verticais e tetos sem teste; ignora restrições de teia." }],
      actions: [{ name: "Picada", atkBonus: 4, dmg: "1", dmgType: "Perfurante", desc: "Ataque CaC: +4. Acerto: 1 Perfurante + 1d4 Veneno." }]
    },
    {
      id: "doninha", name: "Doninha", en: "Weasel", size: "Miúdo", type: "Besta",
      cr: "0", ac: 13, hp: 1, hpFormula: "1d4-1", speed: "9 m",
      attrs: { FOR: 3, DES: 16, CON: 8, INT: 2, SAB: 12, CAR: 3 },
      skills: "Acrobacia +5, Furtividade +5, Percepção +3", senses: "Visão no Escuro 18 m, Percepção passiva 13",
      playerTags: ["familiar", "wild_shape"],
      actions: [{ name: "Mordida", atkBonus: 5, dmg: "1", dmgType: "Perfurante", desc: "Ataque CaC: +5, alcance 1,5 m. Acerto: 1 Perfurante." }]
    },

    /* ==================== PACTO DA CORRENTE (4) ==================== */
    {
      id: "diabrete", name: "Diabrete (Imp)", en: "Imp", size: "Miúdo", type: "Corruptor",
      cr: "1", ac: 13, hp: 21, hpFormula: "6d4+6", speed: "6 m, Voo 12 m", hasFly: true,
      attrs: { FOR: 6, DES: 17, CON: 13, INT: 11, SAB: 12, CAR: 14 },
      skills: "Enganação +4, Furtividade +5, Intuição +3, Persuasão +4",
      resistances: "Frio", immunities: "Fogo, Veneno; Envenenado",
      senses: "Visão no Escuro 36 m (vê em escuridão mágica), Percepção passiva 11",
      languages: "Comum, Infernal", sprite: "devil",
      playerTags: ["pact_chain_familiar"],
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias e efeitos mágicos." }, { name: "Metamorfo", desc: "Assume forma de Rato, Corvo ou Aranha." }],
      actions: [
        { name: "Ferrão", atkBonus: 5, dmg: "1d4+3", dmgType: "Perfurante", desc: "Ataque CaC: +5, alcance 1,5 m. Acerto: 1d4+3 Perfurante + 2d6 Veneno." },
        { name: "Invisibilidade", desc: "Fica magicamente Invisível até atacar ou perder Concentração." }
      ]
    },
    {
      id: "pseudodragao", name: "Pseudodragão", en: "Pseudodragon", size: "Miúdo", type: "Dragão",
      cr: "1/4", ac: 14, hp: 10, hpFormula: "3d4+3", speed: "4,5 m, Voo 18 m", hasFly: true,
      attrs: { FOR: 6, DES: 15, CON: 13, INT: 10, SAB: 12, CAR: 10 },
      skills: "Furtividade +4, Percepção +5", senses: "Percepção às Cegas 3 m, Visão no Escuro 18 m, Percepção passiva 15",
      languages: "Entende Comum e Dracônico; Telepatia limitada 36 m", sprite: "dragon",
      playerTags: ["pact_chain_familiar"],
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Mordida", atkBonus: 4, dmg: "1d4+2", dmgType: "Perfurante", desc: "Ataque CaC: +4. Acerto: 1d4+2 Perfurante." },
        { name: "Ferrão", atkBonus: 4, dmg: "1d4+2", dmgType: "Perfurante", desc: "TR CON CD 12 ou Envenenado por 1h (falha por 5+ cai Inconsciente!)." }
      ]
    },
    {
      id: "quasit", name: "Quasit", en: "Quasit", size: "Miúdo", type: "Corruptor",
      cr: "1", ac: 13, hp: 25, hpFormula: "10d4", speed: "12 m",
      attrs: { FOR: 5, DES: 17, CON: 10, INT: 7, SAB: 10, CAR: 10 },
      skills: "Furtividade +5", resistances: "Elétrico, Fogo, Frio", immunities: "Veneno; Envenenado",
      senses: "Visão no Escuro 36 m, Percepção passiva 10", languages: "Abissal, Comum", sprite: "devil",
      playerTags: ["pact_chain_familiar"],
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [
        { name: "Garras", atkBonus: 5, dmg: "1d4+3", dmgType: "Cortante", desc: "Acerto: 1d4+3 Cortante + TR CON CD 10 ou Envenenado (1d4 Veneno/turno)." },
        { name: "Assustar (1×/Dia)", desc: "1 criatura a 6 m faz TR SAB CD 10 ou fica Amedrontada por 1 min." },
        { name: "Invisibilidade", desc: "Fica Invisível enquanto mantiver Concentração." }
      ]
    },
    {
      id: "esfinge_maravilha", name: "Esfinge da Maravilha", en: "Sphinx of Wonder", size: "Miúdo", type: "Celestial",
      cr: "1", ac: 13, hp: 24, hpFormula: "7d4+7", speed: "6 m, Voo 12 m", hasFly: true,
      attrs: { FOR: 6, DES: 17, CON: 13, INT: 15, SAB: 12, CAR: 11 },
      skills: "Arcanismo +4, Religião +4, Furtividade +5", resistances: "Necrótico, Psíquico, Radiante",
      senses: "Visão no Escuro 18 m, Percepção passiva 11", languages: "Celestial, Comum", sprite: "owlbear",
      playerTags: ["pact_chain_familiar"],
      traits: [{ name: "Resistência à Magia", desc: "Vantagem em TR contra magias." }],
      actions: [{ name: "Garras", atkBonus: 5, dmg: "1d4+3", dmgType: "Cortante", desc: "Acerto: 1d4+3 Cortante + 2d6 Radiante!" }],
      reactions: ["Explosão de Engenhosidade (2×/Dia): soma +2 a um teste de habilidade ou TR de criatura a 9 m."]
    },

    /* ==================== FORMAS SELVAGENS CLÁSSICAS (8) ==================== */
    {
      id: "lobo", name: "Lobo", en: "Wolf", size: "Médio", type: "Besta",
      cr: "1/4", ac: 12, hp: 11, hpFormula: "2d8+2", speed: "12 m",
      attrs: { FOR: 14, DES: 15, CON: 12, INT: 3, SAB: 12, CAR: 6 },
      skills: "Furtividade +4, Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15",
      playerTags: ["wild_shape"],
      traits: [{ name: "Táticas de Matilha", desc: "Vantagem em ataques contra criatura com ao menos 1 aliado seu a 1,5 m dela." }],
      actions: [{ name: "Mordida", atkBonus: 4, dmg: "1d6+2", dmgType: "Perfurante", desc: "Acerto: 1d6+2 Perfurante e derruba alvo Médio− Caído automaticamente (5.5e)!" }]
    },
    {
      id: "pantera", name: "Pantera", en: "Panther", size: "Médio", type: "Besta",
      cr: "1/4", ac: 13, hp: 13, hpFormula: "3d8", speed: "15 m, Escalada 12 m",
      attrs: { FOR: 14, DES: 16, CON: 10, INT: 3, SAB: 14, CAR: 7 },
      skills: "Furtividade +6, Percepção +4", senses: "Percepção passiva 14",
      playerTags: ["wild_shape"],
      bonusActions: ["Rondar: usa Esconder-se como Ação Bônus."],
      actions: [{ name: "Dilacerar", atkBonus: 5, dmg: "1d6+3", dmgType: "Cortante", desc: "Acerto: 1d6+3 Cortante." }]
    },
    {
      id: "urso_negro", name: "Urso Negro", en: "Black Bear", size: "Médio", type: "Besta",
      cr: "1/2", ac: 11, hp: 19, hpFormula: "3d8+6", speed: "9 m, Escalada 9 m, Natação 9 m", hasSwim: true,
      attrs: { FOR: 15, DES: 12, CON: 14, INT: 2, SAB: 12, CAR: 7 },
      skills: "Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15",
      playerTags: ["wild_shape"],
      actions: [{ name: "Multiataque (2× Dilacerar)", atkBonus: 4, dmg: "1d6+2", dmgType: "Cortante", desc: "Faz 2 ataques de Dilacerar (+4, 1d6+2 Cortante cada)." }]
    },
    {
      id: "crocodilo", name: "Crocodilo", en: "Crocodile", size: "Grande", type: "Besta",
      cr: "1/2", ac: 12, hp: 13, hpFormula: "2d10+2", speed: "6 m, Natação 9 m", hasSwim: true,
      attrs: { FOR: 15, DES: 10, CON: 13, INT: 2, SAB: 10, CAR: 5 },
      skills: "Furtividade +2", senses: "Percepção passiva 10",
      playerTags: ["wild_shape"],
      traits: [{ name: "Prender a Respiração", desc: "Prende o fôlego por 15 minutos debaixo d'água." }],
      actions: [{ name: "Mordida", atkBonus: 4, dmg: "1d8+2", dmgType: "Perfurante", desc: "Acerto: 1d8+2 Perfurante e o alvo Médio− fica Agarrado e Impedido (CD 12)." }]
    },
    {
      id: "lobo_terrivel", name: "Lobo Terrível", en: "Dire Wolf", size: "Grande", type: "Besta",
      cr: "1", ac: 14, hp: 22, hpFormula: "3d10+6", speed: "15 m",
      attrs: { FOR: 17, DES: 15, CON: 15, INT: 3, SAB: 12, CAR: 7 },
      skills: "Furtividade +4, Percepção +5", senses: "Visão no Escuro 18 m, Percepção passiva 15",
      playerTags: ["wild_shape"],
      traits: [{ name: "Táticas de Matilha", desc: "Vantagem em ataques quando aliado estiver a 1,5 m do alvo." }],
      actions: [{ name: "Mordida", atkBonus: 5, dmg: "1d10+3", dmgType: "Perfurante", desc: "Acerto: 1d10+3 Perfurante e alvo Grande− cai Caído automaticamente!" }]
    },
    {
      id: "urso_pardo", name: "Urso Pardo", en: "Brown Bear", size: "Grande", type: "Besta",
      cr: "1", ac: 11, hp: 22, hpFormula: "3d10+6", speed: "12 m, Escalada 9 m",
      attrs: { FOR: 17, DES: 12, CON: 15, INT: 2, SAB: 13, CAR: 7 },
      skills: "Percepção +3", senses: "Visão no Escuro 18 m, Percepção passiva 13",
      playerTags: ["wild_shape"],
      actions: [
        { name: "Multiataque", atkBonus: 5, dmg: "1d8+3", dmgType: "Perfurante", desc: "Faz 1 Mordida (+5, 1d8+3 Perfurante) e 1 Garra (+5, 1d4+3 Cortante que derruba Grande− Caído!)." }
      ]
    },
    {
      id: "aranha_gigante", name: "Aranha Gigante", en: "Giant Spider", size: "Grande", type: "Besta",
      cr: "1", ac: 14, hp: 26, hpFormula: "4d10+4", speed: "9 m, Escalada 9 m",
      attrs: { FOR: 14, DES: 16, CON: 12, INT: 2, SAB: 11, CAR: 4 },
      skills: "Furtividade +7, Percepção +4", senses: "Visão no Escuro 18 m, Percepção passiva 14",
      playerTags: ["wild_shape"],
      traits: [{ name: "Escalada Aracnídea", desc: "Anda em paredes e tetos sem teste; sente vibrações na teia." }],
      actions: [
        { name: "Mordida", atkBonus: 5, dmg: "1d8+3", dmgType: "Perfurante", desc: "Acerto: 1d8+3 Perfurante + 2d6 Veneno." },
        { name: "Teia (Recarga 5–6)", desc: "TR DES CD 13 a 18 m ou fica Impedido (escapa com Atletismo CD 12)." }
      ]
    },
    {
      id: "aguia_gigante", name: "Águia Gigante", en: "Giant Eagle", size: "Grande", type: "Celestial",
      cr: "1", ac: 13, hp: 26, hpFormula: "4d10+4", speed: "3 m, Voo 24 m", hasFly: true,
      attrs: { FOR: 16, DES: 17, CON: 13, INT: 8, SAB: 14, CAR: 10 },
      skills: "Percepção +6", senses: "Percepção passiva 16", languages: "Celestial; entende Comum e Primordial",
      playerTags: ["wild_shape"],
      actions: [{ name: "Multiataque (2× Dilacerar)", atkBonus: 5, dmg: "1d4+3", dmgType: "Cortante", desc: "2 ataques: +5, 1d4+3 Cortante + 1d6 Radiante cada." }]
    },

    /* ==================== COMPANHEIROS DE CLASSE & MAGIAS (4) ==================== */
    {
      id: "besta_primal_patrulheiro", name: "Besta Primal (Terra / Mar / Céu)", en: "Primal Companion", size: "Médio", type: "Besta",
      cr: "1", ac: 13, acNote: "13 + SAB do Patrulheiro", hp: 20, hpFormula: "5 + 5×Nv. Patrulheiro", speed: "12 m (ou Natação/Voo 18 m)",
      attrs: { FOR: 14, DES: 14, CON: 15, INT: 8, SAB: 14, CAR: 11 },
      senses: "Visão no Escuro 18 m", scalesWithOwner: true,
      scalingNote: "CA = 13 + mod. SAB | PV = 5 + 5×Nv. Patrulheiro | Ataque = seu Bônus de Ataque Mágico | Dano = 1d8 + 2 + SAB.",
      playerTags: ["ranger_companion"],
      traits: [{ name: "Elo Primal", desc: "Soma seu BP em todos os testes de habilidade e TR; age no seu turno obedecendo à sua Ação Bônus (ou substituindo 1 ataque seu)." }],
      actions: [{ name: "Golpe Bestial", atkBonus: 5, dmg: "1d8+4", dmgType: "Cortante", desc: "Terra: derruba Caído se mover 6 m+. Mar: agarra alvo. Céu: Sobrevoo (sem AdO) 1d4+3+SAB." }]
    },
    {
      id: "corcel_sobrenatural", name: "Corcel Sobrenatural (Encontrar Montaria)", en: "Otherworldly Steed", size: "Grande", type: "Celestial",
      cr: "1", ac: 12, acNote: "10 + 1×Círculo", hp: 25, hpFormula: "5 + 10×Círculo", speed: "18 m (Voo 18 m em 4º+)",
      attrs: { FOR: 18, DES: 12, CON: 14, INT: 6, SAB: 12, CAR: 8 },
      senses: "Percepção passiva 11", languages: "Telepatia 1,5 km com o conjurador", scalesWithOwner: true,
      scalingNote: "CA = 10 + Círculo | PV = 5 + 10×Círculo | Voo 18 m em espaço de 4º+ círculo | Escolha: Celestial (Cura), Feérico (Teleporte 18 m) ou Corruptor (Medo).",
      playerTags: ["steed_spell"],
      actions: [{ name: "Golpe Sobrenatural", atkBonus: 5, dmg: "1d8+2", dmgType: "Radiante", desc: "Ataque CaC usando seu Bônus de Ataque Mágico: 1d8 + círculo (Radiante, Psíquico ou Necrótico)." }]
    },
    {
      id: "defensor_aco", name: "Defensor de Aço (Artífice)", en: "Steel Defender", size: "Médio", type: "Constructo",
      cr: "1", ac: 15, acNote: "15 (armadura natural; +2 no Nv.15)", hp: 20, hpFormula: "2 + INT + 5×Nv. Artífice", speed: "12 m",
      attrs: { FOR: 14, DES: 12, CON: 14, INT: 4, SAB: 10, CAR: 6 },
      immunities: "Veneno; Enfeitiçado, Exaustão, Envenenado", senses: "Visão no Escuro 18 m, Percepção passiva 10",
      sprite: "construct", scalesWithOwner: true,
      scalingNote: "PV = 2 + INT + 5×Nv. Artífice | Consertar cura 2d6 PV | Comanda com Ação Bônus.",
      playerTags: ["artificer_construct"],
      actions: [
        { name: "Golpe Poderoso", atkBonus: 5, dmg: "1d8+2", dmgType: "Energia", desc: "Usa seu Bônus de Ataque Mágico: 1d8 + BP de dano de Energia." },
        { name: "Reparo (3×/Dia)", desc: "Restaura 2d8 + BP PV em si mesmo ou em 1 objeto/constructo a 1,5 m." }
      ],
      reactions: ["Defletir Ataque: impõe Desvantagem a 1 ataque contra criatura a 1,5 m dele!"]
    },
    {
      id: "espirito_invocado", name: "Espírito Invocado (Magia de Invocação)", en: "Summoned Spirit", size: "Médio", type: "Feérico",
      cr: "2", ac: 14, acNote: "11–12 + Círculo", hp: 30, hpFormula: "30 + 10×(Círculo − base)", speed: "12 m",
      attrs: { FOR: 14, DES: 16, CON: 14, INT: 12, SAB: 12, CAR: 14 },
      senses: "Visão no Escuro 18 m", scalesWithOwner: true,
      scalingNote: "Modelo universal para Invocar Besta/Feérico/Morto-Vivo/Elemental/Aberração/Constructo/Celestial/Dragão. Multiataque = ⌊Círculo/2⌋ ataques.",
      playerTags: ["summon_spell"],
      actions: [{ name: "Multiataque Espiritual", atkBonus: 6, dmg: "1d8+4", dmgType: "Energia", desc: "Realiza ⌊Círculo/2⌋ ataques usando seu Bônus de Ataque Mágico." }]
    },

    /* ==================== COMPANHEIROS DE TÍTULOS (3) ==================== */
    {
      id: "filhote_dragao_dourado", name: "Filhote de Dragão Dourado (Fidalgo Eterno)", en: "Gold Dragon Wyrmling", size: "Médio", type: "Dragão",
      cr: "3", ac: 17, hp: 60, hpFormula: "8d8+24", speed: "9 m, Natação 9 m, Voo 18 m", hasFly: true, hasSwim: true,
      attrs: { FOR: 19, DES: 14, CON: 17, INT: 14, SAB: 11, CAR: 16 },
      saves: "DES +4, CON +5, SAB +2, CAR +5", skills: "Furtividade +4, Percepção +4", immunities: "Fogo",
      senses: "Percepção às Cegas 3 m, Visão no Escuro 18 m, Percepção passiva 14", languages: "Dracônico", sprite: "dragon",
      playerTags: ["title_gold_dragon"],
      traits: [{ name: "Anfíbio", desc: "Respira ar e água." }],
      actions: [
        { name: "Multiataque (2× Dilacerar)", atkBonus: 6, dmg: "1d10+4", dmgType: "Cortante", desc: "2 ataques: +6, 1d10+4 Cortante cada." },
        { name: "Sopro de Fogo (Recarga 5–6)", dmg: "4d10", dmgType: "Fogo", desc: "Cone de 4,5 m: TR DES CD 13 ou 4d10 Fogo (metade em sucesso). Alternativa: Sopro Enfraquecedor (TR FOR CD 13 ou Desvantagem)." }
      ]
    },
    {
      id: "guerreiro_aliado_titulo", name: "Guerreiro Veterano (Exército de Um Só)", en: "Veteran Warrior", size: "Médio", type: "Humanoide",
      cr: "3", ac: 17, acNote: "Armadura de Talas", hp: 65, hpFormula: "10d8+20", speed: "9 m",
      attrs: { FOR: 16, DES: 13, CON: 14, INT: 10, SAB: 11, CAR: 10 },
      skills: "Atletismo +5, Percepção +2", senses: "Percepção passiva 12", languages: "Comum", sprite: "deathknight",
      playerTags: ["title_warrior"],
      actions: [
        { name: "Multiataque (2× Espada Longa)", atkBonus: 5, dmg: "1d8+3", dmgType: "Cortante", desc: "Realiza 2 ataques com Espada Longa (+5, 1d8+3 Cortante) ou 1 Besta Pesada (+3, 1d10+1 Perfurante)." }
      ]
    },
    {
      id: "gigante_colina_aliado", name: "Gigante da Colina (Matador de Dragões)", en: "Hill Giant", size: "Enorme", type: "Gigante",
      cr: "5", ac: 13, acNote: "Armadura natural", hp: 105, hpFormula: "10d12+40", speed: "12 m",
      attrs: { FOR: 21, DES: 8, CON: 19, INT: 5, SAB: 9, CAR: 6 },
      skills: "Percepção +2", senses: "Percepção passiva 12", languages: "Gigante", sprite: "golem",
      playerTags: ["title_giant"],
      actions: [
        { name: "Multiataque (2× Clava Grande)", atkBonus: 8, dmg: "3d8+5", dmgType: "Concussão", desc: "2 golpes de Clava Grande (+8, alcance 3 m, 3d8+5 Concussão) ou Arremesso de Rocha (+8, 18/72 m, 3d10+5 Concussão)." }
      ]
    }
  ]);
})(window);
