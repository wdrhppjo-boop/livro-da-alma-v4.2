/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 47: CLASSE — CURANDEIRO (GUIA XYLEFF)
   Arquivo: data/classes/curandeiro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - 5 Doutorados (Hematologista com Moldar Sangue, Dr. Morte, Farmacêutico,
       Médico Clandestino e Personal Trainer)
     - Desbloqueio exclusivo do Ramo Marrom Coringa no Nv. 10 (`canUseBrownBranch`)
     - Equipamentos e kits físicos com IDs canônicos (Herbalismo, Venenos, Socorros)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de curandeiro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "curandeiro",
    name: "Curandeiro",
    source: "Guia Xyleff",
    hitDie: 10,
    primaryAttrs: ["SAB", "DES", "CON"],
    saves: ["SAB", "INT"],
    multiclassPrereq: { allOf: ["SAB"], min: 13 },
    casterType: "none",
    spellAttr: "SAB",
    spellListId: "curandeiro",
    spellcastingProfile: { mode: "none", listId: "curandeiro", attr: "SAB" },
    hasHerbalismBonus: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 10, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos",
    weaponProf: "Adagas, Dardos, Fundas, Bordões, Bestas Leves",
    toolProf: "Kit de Herbalismo, Kit de Venenos",
    skillChoices: {
      count: 3,
      options: ["intuicao", "investigacao", "medicina", "natureza", "percepcao", "persuasao", "religiao", "sobrevivencia"],
      label: "Perícias de Curandeiro (escolha 3)"
    },
    toolProfsFixed: ["kit_herbalismo", "kit_venenos"],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 100,
      goldWithEquip: 15,
      fixedItems: [
        { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
        { name: "Kit de Venenos", toolId: "kit_venenos", category: "tool", qty: 1, weightKg: 1 },
        { name: "Kit de Primeiros Socorros", category: "consumable", qty: 2, weightKg: 1.5 }
      ],
      choices: [
        {
          id: "cur_armadura",
          label: "Armadura Inicial",
          options: [
            { id: "couro_batido", label: "Couro Batido (Leve)",     items: [{ name: "Couro Batido", armorId: "couro_batido", category: "equip", qty: 1, weightKg: 6 }] },
            { id: "camisao",      label: "Camisão de Malha (Média)", items: [{ name: "Camisão de Malha", armorId: "camisao_malha", category: "equip", qty: 1, weightKg: 10 }] }
          ]
        },
        {
          id: "cur_arma",
          label: "Arma de Defesa",
          options: [
            { id: "besta_adagas", label: "Besta Leve (20 virotes) + 2 Adagas", items: [{ name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 }, { name: "Virotes", ammoTypeId: "virote", category: "ammo", qty: 20, weightKg: 0.05 }, { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] },
            { id: "bordao_esc",   label: "Bordão + Escudo Padrão + 2 Adagas",  items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }, { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 }, { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] }
          ]
        },
        {
          id: "cur_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "estudioso",  label: "Pacote de Erudito",    items: [{ name: "Pacote de Erudito", category: "quest", qty: 1, weightKg: 11 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "curandeiro_med",
    panelConfig: {
      id: "curandeiro_med",
      title: "Medicina, Ramos Marrons, Toxicologia & Doutorado",
      icon: "🌿",
      resources: ["res_trat_int", "res_trat_esp"],
      subMechanics: ["blood_compat", "healer_toxicology", "brown_branches", "doctorate_powers"]
    },
    subclasses: [
      "Hematologista",
      "Dr. Morte",
      "Farmacêutico",
      "Médico Clandestino",
      "Personal Trainer"
    ],
    subclassAlwaysPrepared: {
      "Hematologista": { 3: ["Moldar Sangue"] }
    },
    subclassDetails: {
      "Hematologista": [
        { lvl: 3,  name: "Moldar Sangue & Transfusão", desc: "Aprende o truque exclusivo Moldar Sangue e realiza transfusões compatíveis (1d8)." },
        { lvl: 6,  name: "Controle Sanguíneo", desc: "Estanca Hemorragias à distância e manipula coágulos." },
        { lvl: 11, name: "Hemostasia", desc: "Resistência física temporária e estabilização automática." },
        { lvl: 18, name: "Mestre do Sangue", desc: "Hemorragia progressiva 1d6→5d6 em inimigos." }
      ],
      "Dr. Morte": [
        { lvl: 3,  name: "Venenos de Sangue", desc: "Converte 5/10/30/60/90/120 PV em venenos potentes (1d4→12d6, CD 12–17)." },
        { lvl: 6,  name: "Imunidade Patológica", desc: "Resistência a Veneno e Necrótico." },
        { lvl: 11, name: "Peste Controlada", desc: "Espalha venenos letais sem afetar aliados." },
        { lvl: 18, name: "Antídoto da Patologia", desc: "Desbloqueia receita lendária de cura definitiva." }
      ],
      "Farmacêutico": [
        { lvl: 3,  name: "Efeito Placebo", desc: "Itens herbáceos falsos ativam efeito real no 3º uso!" },
        { lvl: 6,  name: "Anestésico da Resistência", desc: "Receita de Resistência a 1 dano por 10 min." },
        { lvl: 11, name: "Cura Vital Ultrapoderosa", desc: "Cura 3d8 a 9d8 com colateral após 24h." },
        { lvl: 15, name: "Ultra Energético & Poção Suprema (Nv.18)", desc: "Receitas farmacêuticas extremas." }
      ],
      "Médico Clandestino": [
        { lvl: 3,  name: "Substância & Mercado Negro", desc: "Receita de Substância (150 po) e cirurgias sem perguntas." },
        { lvl: 6,  name: "Anatomia Ilegal", desc: "Dano cirúrgico extra em alvos vulneráveis/envenenados." },
        { lvl: 11, name: "Soro Clandestino", desc: "Misturas rápidas em combate." },
        { lvl: 18, name: "Barão do Submundo Médico", desc: "Controle total de toxinas e implantes." }
      ],
      "Personal Trainer": [
        { lvl: 3,  name: "Treinamento Intensivo", desc: "Concede bônus físicos temporários aos aliados em descansos." },
        { lvl: 6,  name: "Shake Proteico", desc: "Receita que dá Vantagem vs Exaustão e treino em Descanso Curto." },
        { lvl: 11, name: "Físico de Ferro", desc: "Aumenta PV Temp e desempenho atlético do grupo." },
        { lvl: 18, name: "O Suco", desc: "Receita de +4 FOR (teto 24) por 24h!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Fundamentos da Medicina, Herbalismo & Toxicologia", desc: "Ajudar como Ação Bônus; usa Medicina p/ forragear (4 ramos, receitas em 1 min, sabe todas!)." },
      { lvl: 2,  name: "Hemograma Completo, Especialização (2) & Trabalho Honesto", desc: "Análise sanguínea; ganha 1d100→5d100 PO em 8h de atendimento.", choiceCategory: "mandatory_irreversible" },
      { lvl: 3,  name: "Doutorado (Subclasse)", desc: "Escolhe sua especialidade médica.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Assistente de Campo", desc: "Ajudar como Reação dá Vantagem em TR a 1,5 m e levanta aliados caídos." },
      { lvl: 6,  name: "Característica de Doutorado (Nv. 6)", desc: "Novo poder médico.", isSubclassMilestone: true },
      { lvl: 7,  name: "Mão Firme & Síntese de Antídoto (+2 Espec.)", desc: "Mínimo 10 natural em perícias proficientes; não consome mais usos do Kit de Primeiros Socorros!", choiceCategory: "mandatory_irreversible" },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Reanimação", desc: "Ressuscita criatura morta há até 1 minuto sem magia (1×/dia por alvo)!" },
      { lvl: 10, name: "Raiz (Ramo Marrom Coringa ★) & Talento Extra", desc: "Exclusivo Curandeiro: todo forrageio encontra +1 Ramo Marrom que substitui QUALQUER cor! +1 Marco de Talento/ASI.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 11, name: "Característica de Doutorado (Nv. 11)", desc: "Poder avançado do Doutorado.", isSubclassMilestone: true },
      { lvl: 12, name: "Tratamento Intensivo & Incremento", desc: "1×/Descanso Curto cura pesada não mágica.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Análise Crítica", desc: "Ação: próximo acerto do aliado escolhido contra o alvo vira ACERTO CRÍTICO garantido (1×/Curto por aliado)!" },
      { lvl: 14, name: "Tratamento Especial", desc: "1×/dia realiza intervenção médica que remove condições severas/exaustão." },
      { lvl: 15, name: "Reagente Saturado", desc: "Receitas que DOBRAM dados de poções de cura ou venenos!" },
      { lvl: 16, name: "Poções Superiores/Supremas/Vitalidade & Incremento", desc: "Desbloqueia receitas herbáceas lendárias (até Cura Completa e Velocidade).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Característica de Doutorado (Nv. 18)", desc: "Ápice do seu Doutorado.", isSubclassMilestone: true },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Cafézinho", desc: "Realiza 2 Ações e 2 Ações Bônus em TODOS os seus turnos!" }
    ],

    buildResources(lvl) {
      const pools = [];
      if (lvl >= 12) pools.push({ id: "res_trat_int", name: "Tratamento Intensivo", max: 1, rest: "short" });
      if (lvl >= 14) pools.push({ id: "res_trat_esp", name: "Tratamento Especial", max: 1, rest: "long" });
      return pools;
    }
  });
})(window);
