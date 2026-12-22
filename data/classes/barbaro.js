/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 31: CLASSE — BÁRBARO (PHB 2024)
   Arquivo: data/classes/barbaro.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Hook `computeSpeedBonus` (+3 m Movimento Rápido no Nv. 5+ sem Pesada — B3.2)
     - Escolhas completas do Caminho do Coração Selvagem (Nv. 3, 6 e 14 — B4.3)
     - Recursos dinâmicos (Fúria +1 em Descanso Curto, dados de cura Fanático)
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de barbaro.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "barbaro",
    name: "Bárbaro",
    source: "PHB 2024",
    hitDie: 12,
    primaryAttrs: ["FOR", "CON"],
    saves: ["FOR", "CON"],
    multiclassPrereq: { allOf: ["FOR"], min: 13 },
    casterType: "none",
    spellAttr: null,
    spellListId: null,
    spellcastingProfile: { mode: "none", listId: null, attr: null },
    unarmoredDefense: { attrs: ["DES", "CON"], allowShield: true },
    weaponMasteriesAt: (lvl) => (lvl >= 10 ? 4 : lvl >= 4 ? 3 : 2),
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos",
    weaponProf: "Simples, Marciais",
    skillChoices: {
      count: 2,
      options: ["adestrar_animais", "atletismo", "intimidacao", "natureza", "percepcao", "sobrevivencia"],
      label: "Perícias de Bárbaro (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 75,
      goldWithEquip: 15,
      fixedItems: [
        { name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }
      ],
      choices: [
        {
          id: "barb_arma_1",
          label: "Arma Principal",
          options: [
            { id: "machado_grande", label: "1 Machado Grande", items: [{ name: "Machado Grande", weaponId: "machado_grande", category: "equip", qty: 1, weightKg: 3 }] },
            { id: "espada_grande",  label: "1 Espada Grande",  items: [{ name: "Espada Grande", weaponId: "espada_grande", category: "equip", qty: 1, weightKg: 3 }] },
            { id: "marreta",        label: "1 Marreta",        items: [{ name: "Marreta", weaponId: "marreta", category: "equip", qty: 1, weightKg: 5 }] }
          ]
        },
        {
          id: "barb_arma_2",
          label: "Armas Secundárias",
          options: [
            { id: "4_machadinhas", label: "4 Machadinhas", items: [{ name: "Machadinha", weaponId: "machadinha", category: "equip", qty: 4, weightKg: 1 }] },
            { id: "2_mach_4_azag", label: "2 Machadinhas + 4 Azagaias", items: [{ name: "Machadinha", weaponId: "machadinha", category: "equip", qty: 2, weightKg: 1 }, { name: "Azagaia", weaponId: "azagaia", category: "equip", qty: 4, weightKg: 1 }] }
          ]
        }
      ]
    },
    panelType: "barbaro_rage",
    panelConfig: {
      id: "barbaro_rage",
      title: "Fúria, Ataque Descuidado & Golpe Brutal",
      icon: "🪓",
      resources: ["res_furia", "res_fanatico_cura"],
      toggles: ["em_furia", "ataque_descuidado"],
      subMechanics: ["brutal_strikes", "wild_heart_totem"]
    },
    subclasses: [
      "Caminho do Berserker",
      "Caminho do Coração Selvagem",
      "Caminho da Árvore do Mundo",
      "Caminho do Fanático"
    ],
    subclassChoices: {
      "Caminho do Coração Selvagem": [
        {
          lvl: 3,
          choiceKey: "barbaro_selvagem_nv3",
          title: "Fera Interior — Espírito Animal (Nv. 3)",
          desc: "Escolha o espírito animal padrão da sua Fúria (na 5.5e você pode alternar o espírito sempre que ativar Fúria).",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "urso",  name: "Urso",  summary: "Resistência a todos os danos exceto Energia, Necrótico, Psíquico e Radiante em Fúria." },
            { id: "aguia", name: "Águia", summary: "Ação Bônus: usa Desengajar e Disparada simultaneamente enquanto em Fúria." },
            { id: "lobo",  name: "Lobo",  summary: "Aliados têm Vantagem em ataques CaC contra inimigos a 1,5 m de você em Fúria." }
          ]
        },
        {
          lvl: 6,
          choiceKey: "barbaro_selvagem_nv6",
          title: "Aspecto da Selva — Espírito Animal (Nv. 6)",
          desc: "Escolha o aspecto animal passivo (pode ser trocado após Descanso Longo na 5.5e).",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "coruja",  name: "Coruja",  summary: "Visão no Escuro 18 m (ou +18 m se já possuir)." },
            { id: "pantera", name: "Pantera", summary: "Deslocamento de Escalada igual ao seu deslocamento de caminhada." },
            { id: "salmao",  name: "Salmão",  summary: "Deslocamento de Natação igual ao seu deslocamento de caminhada." }
          ]
        },
        {
          lvl: 14,
          choiceKey: "barbaro_selvagem_nv14",
          title: "Poder da Selva — Espírito Animal (Nv. 14)",
          desc: "Escolha o aspecto épico ativado durante sua Fúria.",
          choiceCategory: "mandatory_reversible",
          options: [
            { id: "falcao",   name: "Falcão",   summary: "Ganha Deslocamento de Voo igual ao deslocamento de caminhada em Fúria." },
            { id: "leao",     name: "Leão",     summary: "Inimigos a 1,5 m têm Desvantagem ao atacar outros além de você." },
            { id: "carneiro", name: "Carneiro", summary: "Ao acertar criatura Grande ou menor em CaC, derruba-a Caída." }
          ]
        }
      ],
      "Caminho do Fanático": [
        {
          lvl: 3,
          choiceKey: "barbaro_fanatico_dano",
          title: "Fúria Divina — Elemento Sagrado (Nv. 3)",
          desc: "Escolha o tipo de dano da sua Fúria Divina (+1d6 + ½ nível no 1º acerto do turno).",
          choiceCategory: "mandatory_irreversible",
          options: [
            { id: "radiante",  name: "Radiante",  summary: "Canaliza luz divina no primeiro golpe de cada turno em Fúria." },
            { id: "necrotico", name: "Necrótico", summary: "Canaliza entropia sombria no primeiro golpe de cada turno em Fúria." }
          ]
        }
      ]
    },
    subclassDetails: {
      "Caminho do Berserker": [
        { lvl: 3,  name: "Frenesi", desc: "Com Ataque Descuidado em Fúria, 1º acerto do turno causa +dados de Fúria (2d6→4d6) extras." },
        { lvl: 6,  name: "Fúria Inconsciente", desc: "Imune a Enfeitiçado e Amedrontado durante a Fúria." },
        { lvl: 10, name: "Retaliação", desc: "Reação ao sofrer dano de inimigo a 1,5 m: desfere 1 ataque CaC contra ele." },
        { lvl: 14, name: "Presença Intimidadora", desc: "Ação Bônus (1×/Longo ou gasta Fúria): Emanação 9 m TR SAB ou Amedrontado 1 min." }
      ],
      "Caminho do Coração Selvagem": [
        { lvl: 3,  name: "Fera Interior (Urso/Águia/Lobo)", desc: "Escolhe Urso, Águia ou Lobo sempre que entra em Fúria." },
        { lvl: 6,  name: "Aspecto da Selva (Coruja/Pantera/Salmão)", desc: "Escolhe Visão no Escuro (Coruja), Escalada (Pantera) ou Natação (Salmão)." },
        { lvl: 10, name: "Orador da Natureza", desc: "Conjura Comunhão com a Natureza como Ritual." },
        { lvl: 14, name: "Poder da Selva (Falcão/Leão/Carneiro)", desc: "Voo em Fúria (Falcão), aura Desvantagem inimiga (Leão) ou derrubar Caído (Carneiro)." }
      ],
      "Caminho da Árvore do Mundo": [
        { lvl: 3,  name: "Vitalidade da Árvore", desc: "Ao ativar Fúria ganha PV Temp (= nível) e no início do turno dá 2d6→4d6 PV Temp a aliado a 3 m." },
        { lvl: 6,  name: "Galhos da Árvore", desc: "Reação em Fúria: teleporta criatura a 9 m para espaço adjacente a você (TR FOR) e zera desl." },
        { lvl: 10, name: "Raízes Batedoras", desc: "Alcance CaC +3 m em armas Pesadas/Versáteis; aplica Empurrar ou Derrubar." },
        { lvl: 14, name: "Viajar pela Árvore", desc: "Ação Bônus em Fúria: teleporte 18 m (ou 150 m levando até 6 aliados 1×/Fúria)." }
      ],
      "Caminho do Fanático": [
        { lvl: 3,  name: "Fúria Divina & Guerreiro dos Deuses", desc: "1º acerto/turno em Fúria causa +1d6 + ½ nível (Radiante ou Necrótico); reserva de 4d12→7d12 cura Bônus." },
        { lvl: 6,  name: "Foco Fanático", desc: "1×/Fúria rerrola um TR falho somando seu bônus de dano de Fúria." },
        { lvl: 10, name: "Presença Zelosa", desc: "Ação Bônus (1×/Longo): até 10 aliados a 18 m têm Vantagem em ataques e TR por 1 rodada." },
        { lvl: 14, name: "Fúria dos Deuses", desc: "1×/Longo por 1 min: Voo, Resistência a Necrótico/Psíquico/Radiante e impede aliados a 9 m de cair a 0 PV." }
      ]
    },
    progression: [
      { lvl: 1,  name: "Fúria, Defesa sem Armadura & Maestria em Armas", desc: "Fúria (+2/+3/+4 dano FOR, resistência física, Vantagem FOR); CA = 10+DES+CON; 2 Maestrias." },
      { lvl: 2,  name: "Sentido de Perigo & Ataque Descuidado", desc: "Vantagem em TR DES; pode ganhar Vantagem em ataques FOR até o próximo turno." },
      { lvl: 3,  name: "Subclasse de Bárbaro & Conhecimento Primal", desc: "Escolhe Caminho (Subclasse) e usa FOR em Acrobacia, Intimidação, Percepção, Furtividade ou Sobrevivência em Fúria.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra & Movimento Rápido", desc: "2 ataques por ação Atacar; +3 m de deslocamento sem armadura pesada." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6)", desc: "Novo poder do seu Caminho.", isSubclassMilestone: true },
      { lvl: 7,  name: "Instinto Feral & Salto Instintivo", desc: "Vantagem na Iniciativa; ao ativar Fúria move metade do deslocamento." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Golpe Brutal (+1d10)", desc: "Abdica da Vantagem para +1d10 e escolhe Golpe Poderoso ou Mutilador." },
      { lvl: 10, name: "Característica de Subclasse (Nv. 10)", desc: "Poder avançado do Caminho; 4 Maestrias em Armas.", isSubclassMilestone: true },
      { lvl: 11, name: "Fúria Implacável", desc: "Ao cair a 0 PV em Fúria, TR CON CD 10 (+5/uso) para voltar com 2× nível PV." },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Golpe Brutal Aprimorado", desc: "Desbloqueia Golpe Cambaleante e Golpe Fendedor." },
      { lvl: 14, name: "Característica de Subclasse (Nv. 14)", desc: "Ápice do seu Caminho.", isSubclassMilestone: true },
      { lvl: 15, name: "Fúria Persistente", desc: "Recupera todos os usos de Fúria ao rolar Iniciativa (1×/Longo); Fúria dura 10 min sem exigir ataques." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Golpe Brutal Aprimorado (+2d10)", desc: "Dano do Golpe Brutal sobe para +2d10 e aplica 2 efeitos simultâneos!" },
      { lvl: 18, name: "Força Indomável", desc: "Em qualquer teste/TR de FOR abaixo do seu valor de FOR, usa seu valor de FOR." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica (Nv. 19+), Talento ou Despertar Grau V (teto 30).", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Campeão Primal", desc: "FOR e CON aumentam em +4 (teto sobe para 25)!" }
    ],

    computeSpeedBonus(profile, ctx) {
      if (ctx.classLevel >= 5 && ctx.armorCategory !== "Pesada") {
        return { bonus: 3, label: "Movimento Rápido (Bárbaro)" };
      }
      return null;
    },

    buildResources(lvl, mods, bp, subclass) {
      const pools = [
        {
          id: "res_furia",
          name: "Fúria",
          max: lvl >= 17 ? 6 : lvl >= 12 ? 5 : lvl >= 6 ? 4 : lvl >= 3 ? 3 : 2,
          rest: "long_plus1_short"
        }
      ];
      if (subclass === "Caminho do Fanático" && lvl >= 3) {
        pools.push({
          id: "res_fanatico_cura",
          name: "Guerreiro dos Deuses (d12)",
          max: lvl >= 17 ? 7 : lvl >= 12 ? 6 : lvl >= 6 ? 5 : 4,
          rest: "long"
        });
      }
      return pools;
    },

    onShortRest(profile) {
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_furia;
      if (r && r.spent > 0) r.spent = Math.max(0, r.spent - 1);
    },

    onLongRest(profile) {
      if (profile.character && profile.character.classState) {
        profile.character.classState.em_furia = false;
        profile.character.classState.ataque_descuidado = false;
      }
    }
  });
})(window);
