/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 38: CLASSE — LADINO (PHB 2024)
   Arquivo: data/classes/ladino.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de ladino.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "ladino",
    name: "Ladino",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["DES", "INT", "CAR"],
    saves: ["DES", "INT"],
    multiclassPrereq: { allOf: ["DES"], min: 13 },
    casterType: "none",
    spellAttr: "INT",
    spellListId: "mago",
    spellcastingProfile: { mode: "none", thirdCasterSubclass: "Trapaceiro Arcano" },
    thirdCasterSubclasses: ["Trapaceiro Arcano"],
    weaponMasteriesAt: () => 2,
    asiLevels: [4, 8, 10, 12, 16, 19],
    armorProf: "Leves",
    weaponProf: "Simples, Marciais com Acuidade ou Leve",
    skillChoices: {
      count: 4,
      options: ["acrobacia", "atletismo", "enganacao", "furtividade", "intimidacao", "intuicao", "investigacao", "percepcao", "persuasao", "prestidigitacao"],
      label: "Perícias de Ladino (escolha 4)"
    },
    toolProfsFixed: ["ferramentas_ladrao"],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 100,
      goldWithEquip: 8,
      fixedItems: [
        { name: "Couro", armorId: "armadura_couro", category: "equip", qty: 1, weightKg: 5 },
        { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 },
        { name: "Ferramentas de Ladrão", toolId: "ferramentas_ladrao", category: "tool", qty: 1, weightKg: 0.5 }
      ],
      choices: [
        {
          id: "lad_arma",
          label: "Armas Principais",
          options: [
            { id: "espada_curta_arco", label: "Espada Curta + Arco Curto (20 flechas)", items: [{ name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 1, weightKg: 1 }, { name: "Arco Curto", weaponId: "arco_curto", category: "equip", qty: 1, weightKg: 1 }, { name: "Flechas", ammoTypeId: "flecha", category: "ammo", qty: 20, weightKg: 0.05 }] },
            { id: "rapieira_arco",     label: "Rapieira + Arco Curto (20 flechas)",     items: [{ name: "Rapieira", weaponId: "rapieira", category: "equip", qty: 1, weightKg: 1 }, { name: "Arco Curto", weaponId: "arco_curto", category: "equip", qty: 1, weightKg: 1 }, { name: "Flechas", ammoTypeId: "flecha", category: "ammo", qty: 20, weightKg: 0.05 }] }
          ]
        },
        {
          id: "lad_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "assaltante", label: "Pacote de Assaltante", items: [{ name: "Pacote de Assaltante", category: "quest", qty: 1, weightKg: 21 }] },
            { id: "masmorra",   label: "Pacote de Masmorra",   items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "ladino_sneak",
    panelConfig: {
      id: "ladino_sneak",
      title: "Ataque Furtivo, Ação Ardilosa & Golpes Astutos",
      icon: "🗡️",
      resources: ["res_psi_ladino", "res_golpe_sorte"],
      subMechanics: ["sneak_attack", "cunning_strikes"]
    },
    subclasses: [
      "Trapaceiro Arcano",
      "Assassino",
      "Lâmina Espiritual",
      "Ladrão"
    ],
    subclassDetails: {
      "Trapaceiro Arcano": [
        { lvl: 3,  name: "Conjuração (1/3 Mago) & Prestidigitação Arcana", desc: "Mãos Mágicas invisíveis que destrancam fechaduras e furtam à distância." },
        { lvl: 9,  name: "Emboscada Mágica", desc: "Se estiver Escondido, alvos têm Desvantagem no TR contra sua magia." },
        { lvl: 13, name: "Trapaceiro Versátil", desc: "Usa Mãos Mágicas para distrair e garantir Ataque Furtivo." },
        { lvl: 17, name: "Ladrão de Magias", desc: "Reação (1×/Longo): rouba uma magia conjurada contra você e pode lançá-la por 8h!" }
      ],
      "Assassino": [
        { lvl: 3,  name: "Assassinar & Ferramentas", desc: "Vantagem na Iniciativa e ataques contra quem ainda não agiu; +nível de dano no 1º Furtivo! Ganha Kit de Disfarce e Kit de Venenos." },
        { lvl: 9,  name: "Especialista em Infiltração", desc: "Imita vozes/escrita e move normalmente em velocidade de viagem cautelosa." },
        { lvl: 13, name: "Armas Envenenadas", desc: "Golpe Astuto Veneno causa +2d6 Veneno extra e ignora Resistência a Veneno!" },
        { lvl: 17, name: "Golpe Mortal", desc: "No 1º turno, alvo atingido faz TR CON ou sofre o DOBRO do dano do ataque!" }
      ],
      "Lâmina Espiritual": [
        { lvl: 3,  name: "Energia Psiônica & Lâminas Psíquicas", desc: "Manifesta lâminas 1d6 Psíquico (e Bônus 1d4) sem deixar marcas + Telepatia." },
        { lvl: 9,  name: "Lâminas da Alma", desc: "Soma Dado Psiônico em ataques errados e teleporta até 3×dado metros!" },
        { lvl: 13, name: "Véu Psíquico", desc: "Ação (1×/Longo ou 1 dado): fica Invisível por 1 hora." },
        { lvl: 17, name: "Mente Rasgada", desc: "Furtivo com Lâmina Psíquica força TR SAB ou Atordoa por 1 min." }
      ],
      "Ladrão": [
        { lvl: 3,  name: "Mãos Rápidas & Andarilho", desc: "Usa Utilizar / Ferramentas de Ladrão / Item Mágico como Ação Bônus; escalada igual desl." },
        { lvl: 9,  name: "Furtividade Suprema", desc: "Novo Golpe Astuto (1d6): permanece Escondido após atacar à distância!" },
        { lvl: 13, name: "Usar Dispositivo Mágico", desc: "4 Sintonizações, ignora requisitos de classe em itens/pergaminhos e chance de não gastar carga." },
        { lvl: 17, name: "Reflexos de Ladrão", desc: "Age DUAS vezes na 1ª rodada de todo combate (Iniciativa e Iniciativa −10)!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Especialização (2), Ataque Furtivo (1d6), Gíria & Maestria (2)", desc: "Furtivo escala 1d6→10d6 nos níveis ímpares.", choiceCategory: "mandatory_irreversible" },
      { lvl: 2,  name: "Ação Ardilosa", desc: "Ação Bônus: Disparada, Desengajar ou Esconder-se." },
      { lvl: 3,  name: "Subclasse de Ladino & Mira Firme", desc: "Mira Firme (Bônus, 0 movimento): Vantagem no próximo ataque.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Golpe Astuto & Esquiva Sobrenatural", desc: "Troca dados de Furtivo por Veneno/Derrubar/Recuo; Reação reduz ataque à metade." },
      { lvl: 6,  name: "Especialização (+2 Perícias)", desc: "Mais 2 perícias ganham Especialização.", choiceCategory: "mandatory_irreversible" },
      { lvl: 7,  name: "Evasão & Talento Confiável", desc: "0 dano em sucesso TR DES; piso mínimo 10 natural em qualquer perícia/ferramenta proficiente!" },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Característica de Subclasse (Nv. 9)", desc: "Novo poder da sua subclasse.", isSubclassMilestone: true },
      { lvl: 10, name: "Incremento / Talento Extra de Ladino", desc: "Marco extra exclusivo de Ladino (Obrigatório)!", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 11, name: "Golpe Astuto Aprimorado", desc: "Pode aplicar até 2 efeitos de Golpe Astuto no mesmo Ataque Furtivo!" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Característica de Subclasse (Nv. 13)", desc: "Poder avançado da subclasse.", isSubclassMilestone: true },
      { lvl: 14, name: "Golpes Ardis", desc: "Desbloqueia Atordoar, Nocaute e Obscurecer no Golpe Astuto." },
      { lvl: 15, name: "Mente Escorregadia", desc: "Ganha proficiência nos TR de Sabedoria e Carisma." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Característica de Subclasse (Nv. 17)", desc: "Ápice da sua subclasse.", isSubclassMilestone: true },
      { lvl: 18, name: "Elusivo", desc: "Nenhuma jogada de ataque contra você tem Vantagem enquanto não estiver Incapacitado." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Golpe de Sorte", desc: "1×/Descanso Curto ou Longo: transforma qualquer Teste de d20 falho em um 20 NATURAL!" }
    ],

    buildResources(lvl, mods, bp, subclass) {
      const pools = [];
      if (subclass === "Lâmina Espiritual" && lvl >= 3) {
        pools.push({ id: "res_psi_ladino", name: "Dados Psiônicos (Lâmina Espiritual)", max: bp * 2, rest: "long_plus1_short" });
      }
      if (lvl >= 20) {
        pools.push({ id: "res_golpe_sorte", name: "Golpe de Sorte (20 Natural)", max: 1, rest: "short" });
      }
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_psi_ladino;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    }
  });
})(window);
