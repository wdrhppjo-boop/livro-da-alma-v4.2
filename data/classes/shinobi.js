/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 46: CLASSE — SHINOBI (GUIA DE XYLEFF)
   Arquivo: data/classes/shinobi.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Hook `computeSpeedBonus` (+3 m → +6 m Passo Shinobi sem Méd/Pesada — B3.2)
     - Hook `computeACBonus` (+2 CA quando Postura Chudan no Kamae ativa — B3.1)
     - Armas canônicas reais (`katana`, `shuriken`, `kunai` — B2.5 & B3.7)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de shinobi.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "shinobi",
    name: "Shinobi",
    source: "Guia Xyleff",
    hitDie: 6,
    primaryAttrs: ["DES", "CON", "SAB"],
    saves: ["DES", "SAB"],
    multiclassPrereq: { allOf: ["DES", "SAB"], min: 13 },
    casterType: "none",
    spellAttr: "SAB",
    spellListId: null,
    spellcastingProfile: { mode: "none", listId: null, attr: "SAB" },
    unarmoredDefense: { attrs: ["DES", "SAB"], allowShield: false },
    hasKiPoints: true,
    kiStartsAtLevel: 2,
    weaponMasteriesAt: () => 2,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Nenhuma",
    weaponProf: "Simples, Marciais",
    toolProf: "Ferramentas de Ladrão",
    skillChoices: {
      count: 3,
      options: ["acrobacia", "atletismo", "enganacao", "furtividade", "intuicao", "investigacao", "percepcao", "prestidigitacao"],
      label: "Perícias de Shinobi (escolha 3)"
    },
    toolProfsFixed: ["ferramentas_ladrao"],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 75,
      goldWithEquip: 10,
      fixedItems: [
        { name: "Ferramentas de Ladrão", toolId: "ferramentas_ladrao", category: "tool", qty: 1, weightKg: 0.5 },
        { name: "Traje Shinobi Negro", category: "quest", qty: 1, weightKg: 1.5 }
      ],
      choices: [
        {
          id: "shin_arma_1",
          label: "Lâmina Principal",
          options: [
            { id: "espada_curta", label: "2 Espadas Curtas", items: [{ name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 2, weightKg: 1 }] },
            { id: "cimitarra",    label: "1 Cimitarra + 2 Adagas", items: [{ name: "Cimitarra", weaponId: "cimitarra", category: "equip", qty: 1, weightKg: 1 }, { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] },
            { id: "katana",       label: "1 Katana", items: [{ name: "Katana", weaponId: "katana", category: "equip", qty: 1, weightKg: 1 }] }
          ]
        },
        {
          id: "shin_arma_2",
          label: "Armas Arremessáveis",
          options: [
            { id: "10_shurikens", label: "10 Shurikens", items: [{ name: "Shuriken", weaponId: "shuriken", category: "equip", qty: 10, weightKg: 0.1 }] },
            { id: "4_kunais",     label: "4 Kunais",     items: [{ name: "Kunai", weaponId: "kunai", category: "equip", qty: 4, weightKg: 0.5 }] }
          ]
        },
        {
          id: "shin_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "assaltante", label: "Pacote de Assaltante", items: [{ name: "Pacote de Assaltante", category: "quest", qty: 1, weightKg: 21 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "shinobi_kamae",
    panelConfig: {
      id: "shinobi_kamae",
      title: "Foco Mortal, Pontos de Ki, 5 Posturas (Kamae) & Clã",
      icon: "🌑",
      resources: ["res_ki", "res_foco_mortal", "res_piscar", "res_arsenal_ossos"],
      subMechanics: ["shinobi_postures", "mortal_focus", "clan_powers"]
    },
    subclasses: [
      "Clã do Vulto",
      "Clã dos Ossos",
      "Clã Elemental",
      "Clã do Selamento"
    ],
    subclassDetails: {
      "Clã do Vulto": [
        { lvl: 3,  name: "Manto das Sombras", desc: "Furtividade superior e invisibilidade em penumbra/escuridão." },
        { lvl: 6,  name: "Passo do Vulto", desc: "Teleporte entre sombras com ataque surpresa letal." },
        { lvl: 11, name: "Clone das Sombras", desc: "Cria duplicatas sombrias que confundem e flanqueiam." },
        { lvl: 17, name: "Assassino Fantasma", desc: "Atravessa paredes e desfere cortes imperceptíveis." }
      ],
      "Clã dos Ossos": [
        { lvl: 3,  name: "Arsenal de Ossos", desc: "CON usos/Longo: molda lâminas, armadura óssea e espinhos do próprio esqueleto." },
        { lvl: 6,  name: "Medula Reforçada", desc: "Resistência física temporária e contra-dano perfurante." },
        { lvl: 11, name: "Dança da Samambaia Óssea", desc: "Explosão de espinhos de osso em área ao redor." },
        { lvl: 17, name: "Exoesqueleto Imortal", desc: "Blindagem óssea suprema e regeneração." }
      ],
      "Clã Elemental": [
        { lvl: 3,  name: "Ninjutsu Elemental", desc: "Gasta Ki para lançar técnicas de Fogo, Frio, Elétrico, Vento ou Terra." },
        { lvl: 6,  name: "Lâmina Infundida", desc: "Converte dano do Foco Mortal para elemento escolhido." },
        { lvl: 11, name: "Técnica Avançada", desc: "Desbloqueia técnicas em área de 3º–4º círculo via Ki." },
        { lvl: 17, name: "Mestre dos Elementos", desc: "Combina 2 elementos no mesmo golpe letal." }
      ],
      "Clã do Selamento": [
        { lvl: 3,  name: "Fuinjutsu (Selos)", desc: "Inscreve selos explosivos, paralisantes ou de supressão mágica." },
        { lvl: 6,  name: "Selo de Contenção", desc: "Prende deslocamento ou bloqueia conjuração inimiga." },
        { lvl: 11, name: "Barreira Selada", desc: "Cria domo de selos protetores contra magias e projéteis." },
        { lvl: 17, name: "Selo da Alma", desc: "Sela poderes lendários ou aprisiona entidades." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Foco Mortal, Um com a Arma & Defesa sem Armadura", desc: "Armas de DES usam dado 1d4→1d10; acumula até 3→6 dados (concentração) + Ataque Veloz Bônus; CA = 10+DES+SAB." },
      { lvl: 2,  name: "Controle de Ki, Kage Watari & 5 Posturas (Kamae)", desc: "Ki = nível (+1 Bordo); escolhe 1 das 5 Posturas marciais." },
      { lvl: 3,  name: "Clã Shinobi (Subclasse)", desc: "Escolhe seu Clã.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Momento (2 Reações!) & Postura Adicional (2 Simultâneas)", desc: "Realiza 2 Reações distintas por rodada e mantém 2 Posturas ao mesmo tempo!" },
      { lvl: 6,  name: "Característica de Clã (Nv. 6)", desc: "Novo poder do seu Clã.", isSubclassMilestone: true },
      { lvl: 7,  name: "Evasão Instintiva", desc: "Reação: move 3 m / 4,5 m / 6 m para sair de ataques e áreas." },
      { lvl: 8,  name: "Incremento / Talento & Piscar (1×/Curto)", desc: "Ativa Piscar 1×/Descanso Curto.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 11, name: "Característica de Clã (Nv. 11)", desc: "Técnica avançada do Clã.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Ki Aprimorado", desc: "Sequência Mortal (5 Ki: 6 ataques), Seis Pontos (1 Ki: Exaustão) e Dança das Lâminas (3 Ki)." },
      { lvl: 14, name: "Golpe Fantasma", desc: "Adia e acumula dano dos cortes até embainhar a lâmina!" },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Característica de Clã (Nv. 17)", desc: "Ápice secreto do Clã.", isSubclassMilestone: true },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Muon no Shi & Corpo e Mente", desc: "Golpe Fantasma imperceptível; DES e SAB +4 (teto 25)!" }
    ],

    computeACBonus(profile) {
      const st = profile && profile.character && profile.character.classState;
      if (!st) return null;
      const postures = Array.isArray(st.shinobiPostures) ? st.shinobiPostures : (st.shinobiPosture ? [st.shinobiPosture] : []);
      if (postures.includes("chudan")) {
        return { bonus: 2, label: "Chudan no Kamae (Shinobi)" };
      }
      return null;
    },

    computeSpeedBonus(profile, ctx) {
      if (ctx.classLevel >= 2 && ctx.armorCategory !== "Pesada" && ctx.armorCategory !== "Média") {
        const bonus = ctx.classLevel >= 14 ? 6 : ctx.classLevel >= 6 ? 4.5 : 3;
        return { bonus, label: "Passo Shinobi" };
      }
      return null;
    },

    buildResources(lvl, mods, bp, subclass) {
      const pools = [
        { id: "res_foco_mortal", name: "Dados de Foco Mortal", max: lvl >= 15 ? 6 : lvl >= 10 ? 5 : lvl >= 5 ? 4 : 3, rest: "combat", isCounter: true }
      ];
      if (lvl >= 8) pools.push({ id: "res_piscar", name: "Piscar (Shinobi)", max: 1, rest: "short" });
      if (subclass === "Clã dos Ossos" && lvl >= 3) {
        pools.push({ id: "res_arsenal_ossos", name: "Arsenal de Ossos", max: Math.max(1, mods.CON || 0), rest: "long" });
      }
      return pools;
    }
  });
})(window);
