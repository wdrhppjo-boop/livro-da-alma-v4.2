/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 48: CLASSE — COZINHEIRO (GUIA XYLEFF)
   Arquivo: data/classes/cozinheiro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Iniciado em Magia (3 truques + 1 magia de 1º círculo 1×/Longo — B5.1/B5.2)
     - Proficiências e kits físicos completos (Utensílios, Herbalismo e Venenos)
     - Integração com Bancada de Cozinha Monstruosa (Refeições, Petiscos, Temperos)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de cozinheiro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "cozinheiro",
    name: "Cozinheiro",
    source: "Guia Xyleff",
    hitDie: 8,
    primaryAttrs: ["CON", "FOR", "DES"],
    saves: ["CON", "INT"],
    multiclassPrereq: { allOf: ["CON"], min: 13 },
    casterType: "none",
    spellAttr: "INT",
    spellListId: "todas",
    spellcastingProfile: {
      mode: "initiate",
      listId: "todas",
      attr: "INT",
      swapOn: "level_up",
      ritualCasting: false,
      cantripsByLevel:    [3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
      spellsLimitByLevel: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      maxCircleByLevel:   [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    },
    hasInitiateMagic: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves",
    weaponProf: "Simples (+Marciais via Açougueiro)",
    toolProf: "Utensílios de Cozinheiro, Kit de Venenos, Kit de Herbalismo",
    skillChoices: {
      count: 2,
      options: ["adestrar_animais", "atletismo", "intuicao", "medicina", "natureza", "percepcao", "persuasao", "sobrevivencia"],
      label: "Perícias de Cozinheiro (escolha 2)"
    },
    toolProfsFixed: ["utensilios_cozinheiro", "kit_venenos", "kit_herbalismo"],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 75,
      goldWithEquip: 15,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Utensílios de Cozinheiro", toolId: "utensilios_cozinheiro", category: "tool", qty: 1, weightKg: 4 },
        { name: "Kit de Herbalismo", toolId: "kit_herbalismo", category: "tool", qty: 1, weightKg: 1.5 },
        { name: "Kit de Venenos", toolId: "kit_venenos", category: "tool", qty: 1, weightKg: 1 }
      ],
      choices: [
        {
          id: "coz_arma",
          label: "Facas & Cutelos Iniciais",
          options: [
            { id: "cutelo_facas", label: "Machadinha (Cutelo) + 2 Adagas (Facas do Chef)", items: [{ name: "Machadinha (Cutelo)", weaponId: "machadinha", category: "equip", qty: 1, weightKg: 1 }, { name: "Adaga (Faca do Chef)", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] },
            { id: "clava_facas",  label: "Clava Grande (Frigideira Pesada) + 2 Adagas",     items: [{ name: "Clava Grande", weaponId: "clava_grande", category: "equip", qty: 1, weightKg: 4.5 }, { name: "Adaga (Faca do Chef)", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] }
          ]
        },
        {
          id: "coz_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "masmorra",   label: "Pacote de Masmorra",   items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "cozinheiro_chef",
    panelConfig: {
      id: "cozinheiro_chef",
      title: "Gastronomia Monstruosa, Petiscos, Temperos & Menu do Caos",
      icon: "🍲",
      resources: ["res_refeicoes_max", "res_inic_magia"],
      dieScaling: { 1: "1d4", 4: "2d4", 8: "3d4", 12: "4d4", 16: "5d4" },
      subMechanics: ["cook_snacks", "metamagic_spices", "chaos_menu"]
    },
    subclasses: [
      "Açougueiro",
      "Exótico",
      "Mixologista",
      "Hell's Kitchen"
    ],
    subclassDetails: {
      "Açougueiro": [
        { lvl: 3,  name: "Cortes Precisos", desc: "Proficiência em Armas Marciais e dano extra de corte/hemorragia em criaturas." },
        { lvl: 6,  name: "Desossa Rápida", desc: "Extrai o dobro de porções/ingredientes de monstros abatidos." },
        { lvl: 10, name: "Lâmina do Chef", desc: "Aplica efeitos culinários diretamente ao cortar inimigos." },
        { lvl: 14, name: "Mestre Açougueiro", desc: "Golpes letais com chance aumentada de crítico em monstros." }
      ],
      "Exótico": [
        { lvl: 3,  name: "Menu do Caos (1d12)", desc: "Sorteia Temperos Metamágicos inesperados e combina ingredientes raros." },
        { lvl: 6,  name: "Paladar Imune", desc: "Imunidade a venenos ingeridos e doenças alimentares." },
        { lvl: 10, name: "Prato Proibido", desc: "Cozinha até Constructos, Elementais e Mortos-Vivos!" },
        { lvl: 14, name: "Gastronomia Planar", desc: "Mutações exóticas com duração estendida." }
      ],
      "Mixologista": [
        { lvl: 3,  name: "Barril Arcano de Destilação", desc: "Produz até 50 po/dia em bebidas e elixires no ⏳ Tempo." },
        { lvl: 6,  name: "Coquetéis Táticos", desc: "Mistura poções com efeitos de Ação Bônus." },
        { lvl: 10, name: "Condensado Arcano", desc: "Destila essências mágicas (3/7/14/21/30 dias)." },
        { lvl: 14, name: "Destilado Lendário", desc: "Cria bebidas de poder épico sem perder propriedades." }
      ],
      "Hell's Kitchen": [
        { lvl: 3,  name: "Fúria da Cozinha", desc: "Chamas culinárias e intimidação ardente em combate." },
        { lvl: 6,  name: "Fogo Alto", desc: "Resistência a Fogo e dano flamejante extra nos pratos e ataques." },
        { lvl: 10, name: "Pressão do Serviço", desc: "Comanda aliados com gritos que concedem ações/bônus." },
        { lvl: 14, name: "Chef Infernal", desc: "Aura de calor escaldante e pratos explosivos." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Iniciado em Magia, Gastronomia Monstruosa & Petiscos (1d4)", desc: "3 truques + 1 magia Nv.1; até BP Refeições Mágicas (CD = 8+BP+CON); Petiscos 1d4→5d4 (24h)." },
      { lvl: 2,  name: "Especial do Chef & 11 Temperos Metamágicos", desc: "Ação Bônus p/ comer ou arremessar petisco (9 m); usa Ramos como temperos." },
      { lvl: 3,  name: "Arquétipo Culinário (Subclasse)", desc: "Escolhe seu estilo de Chef.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento / Talento • Petiscos 2d4", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra & Mutações Médias", desc: "2 ataques por ação; libera Mutações Médias." },
      { lvl: 6,  name: "Característica de Arquétipo (Nv. 6)", desc: "Novo poder culinário.", isSubclassMilestone: true },
      { lvl: 7,  name: "Buffet or Debuffet", desc: "Infunde poções benéficas ou venenos em petiscos como ação livre." },
      { lvl: 8,  name: "Incremento / Talento • Petiscos 3d4", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Spice Bae (2 Temperos)", desc: "Pode combinar até 2 Temperos Metamágicos no mesmo prato!" },
      { lvl: 10, name: "Característica de Arquétipo (Nv. 10)", desc: "Poder avançado do Chef.", isSubclassMilestone: true },
      { lvl: 11, name: "Master Chef (2 Mutações)", desc: "Cada prato agora concede até 2 Mutações simultâneas." },
      { lvl: 12, name: "Incremento / Talento • Petiscos 4d4", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Mutações Fortes", desc: "Desbloqueia Imunidade Elemental e Sem Polegares." },
      { lvl: 14, name: "Característica de Arquétipo (Nv. 14)", desc: "Ápice do seu arquétipo culinário.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento / Talento • Petiscos 5d4", desc: "Petiscos chegam ao máximo de 5d4 unidades!", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Grande Banquete (3 Mutações)", desc: "Até 3 Mutações simultâneas por prato." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Adamantine Chef (Crème de la Crème)", desc: "Concede 1 uso de Ação Lendária ou Resistência Lendária da criatura cozinhada por 1h!" }
    ],

    buildResources(lvl, mods, bp) {
      return [
        { id: "res_refeicoes_max", name: "Limite de Refeições Mágicas", max: bp, rest: "none", isCounter: true },
        { id: "res_inic_magia", name: "Magia Nv.1 (Iniciado em Magia)", max: 1, rest: "long" }
      ];
    }
  });
})(window);
