/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 43: CLASSE — ARTÍFICE 5.5e (PDF)
   Arquivo: data/classes/artifice.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Redução da CD de Forja de Materiais pelo BP (`forgeDcReductionByBP: true`)
     - Sintonizações escaláveis (3 → 4 no Nv.10 → 5 no Nv.14 → 6 no Nv.18)
     - 7 Especialidades com Magias Sempre Preparadas e recursos próprios
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de artifice.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "artifice",
    name: "Artífice",
    source: "PDF 5.5e",
    hitDie: 8,
    primaryAttrs: ["INT", "CON"],
    saves: ["CON", "INT"],
    multiclassPrereq: { allOf: ["INT"], min: 13 },
    casterType: "artificer",
    spellAttr: "INT",
    spellListId: "artifice",
    spellcastingProfile: {
      mode: "prepared",
      listId: "artifice",
      attr: "INT",
      swapOn: "long_rest",
      ritualCasting: true,
      cantripsByLevel:    [2,2,2,2,2,2,2,2,2,3,3,3,3,4,4,4,4,4,4,4],
      spellsLimitByLevel: [2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15],
      alwaysPreparedByLevel: { 1: ["Consertar"] },
      plansKnownByLevel:  [0,4,4,4,4,5,5,5,5,6,6,6,6,7,7,7,7,8,8,8],
      plansActiveByLevel: [0,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6]
    },
    hasDomainSpells: true,
    forgeDcReductionByBP: true,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Leves, Médias, Escudos (+Pesadas via Armoreiro)",
    weaponProf: "Simples (+Marciais via Ferreiro de Batalha / Distância via Artilheiro)",
    toolProf: "Ferramentas de Ladrão, Ferramentas de Funileiro + 1 Ferramenta de Artesão",
    skillChoices: {
      count: 2,
      options: ["arcanismo", "historia", "investigacao", "medicina", "natureza", "percepcao", "prestidigitacao"],
      label: "Perícias de Artífice (escolha 2)"
    },
    toolProfsFixed: ["ferramentas_ladrao", "ferramentas_funileiro"],
    toolProfsChoice: {
      count: 1,
      category: "Artesão",
      label: "Proficiência em 1 Ferramenta de Artesão à escolha"
    },
    startingEquipment: {
      wealthOptionPo: 150,
      goldWithEquip: 16,
      fixedItems: [
        { name: "Ferramentas de Ladrão", toolId: "ferramentas_ladrao", category: "tool", qty: 1, weightKg: 0.5 },
        { name: "Ferramentas de Funileiro", toolId: "ferramentas_funileiro", category: "tool", qty: 1, weightKg: 5 },
        { name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }
      ],
      choices: [
        {
          id: "art_armadura",
          label: "Armadura Inicial",
          options: [
            { id: "couro_batido", label: "Couro Batido (Leve)", items: [{ name: "Couro Batido", armorId: "couro_batido", category: "equip", qty: 1, weightKg: 6 }] },
            { id: "brunea",       label: "Brunea (Média)",       items: [{ name: "Brunea", armorId: "brunea", category: "equip", qty: 1, weightKg: 22 }] }
          ]
        },
        {
          id: "art_armas",
          label: "Armamento Inicial",
          options: [
            { id: "besta_adagas", label: "Besta Leve (20 virotes) + 2 Adagas", items: [{ name: "Besta Leve", weaponId: "besta_leve", category: "equip", qty: 1, weightKg: 2.5 }, { name: "Virotes", ammoTypeId: "virote", category: "ammo", qty: 20, weightKg: 0.05 }, { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] },
            { id: "maca_escudo",  label: "Maça + Escudo Padrão + 2 Adagas",    items: [{ name: "Maça", weaponId: "maca", category: "equip", qty: 1, weightKg: 2 }, { name: "Escudo Padrão", shieldId: "escudo_padrao", category: "equip", qty: 1, weightKg: 3 }, { name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }] }
          ]
        }
      ]
    },
    panelType: "artifice_plans",
    panelConfig: {
      id: "artifice_plans",
      title: "Infusões/Planos, Funileiro, Lampejo & Especialidade",
      icon: "⚙️",
      resources: ["res_funileiro", "res_lampejo", "res_item_mag", "res_elixir_alq", "res_canhao_art"],
      subMechanics: ["replicate_plans", "tinker_magic", "alchemist_elixir", "artillerist_cannon", "battle_smith_defender"]
    },
    subclasses: [
      "Alquimista",
      "Armoreiro (Colosso)",
      "Armoreiro (Guardião)",
      "Armoreiro (Infiltrador)",
      "Artilheiro",
      "Ferreiro de Batalha",
      "Cartógrafo"
    ],
    subclassAlwaysPrepared: {
      "Alquimista":              { 3: ["Palavra Curativa", "Raio Adoecente"], 5: ["Esfera Flamejante", "Flecha Ácida de Melf"], 9: ["Forma Gasosa", "Palavra Curativa em Massa"], 13: ["Proteção contra a Morte", "Esfera Vitriólica"], 17: ["Névoa Mortal", "Reviver os Mortos"] },
      "Armoreiro (Colosso)":     { 3: ["Mísseis Mágicos", "Onda Trovejante"], 5: ["Reflexos", "Despedaçar"], 9: ["Padrão Hipnótico", "Relâmpago"], 13: ["Escudo de Fogo", "Invisibilidade Maior"], 17: ["Criar Passagem", "Muralha de Energia"] },
      "Armoreiro (Guardião)":    { 3: ["Mísseis Mágicos", "Onda Trovejante"], 5: ["Reflexos", "Despedaçar"], 9: ["Padrão Hipnótico", "Relâmpago"], 13: ["Escudo de Fogo", "Invisibilidade Maior"], 17: ["Criar Passagem", "Muralha de Energia"] },
      "Armoreiro (Infiltrador)": { 3: ["Mísseis Mágicos", "Onda Trovejante"], 5: ["Reflexos", "Despedaçar"], 9: ["Padrão Hipnótico", "Relâmpago"], 13: ["Escudo de Fogo", "Invisibilidade Maior"], 17: ["Criar Passagem", "Muralha de Energia"] },
      "Artilheiro":              { 3: ["Escudo Arcano", "Onda Trovejante"], 5: ["Raio Ardente", "Despedaçar"], 9: ["Bola de Fogo", "Muralha de Vento"], 13: ["Tempestade de Gelo", "Muralha de Fogo"], 17: ["Cone de Frio", "Muralha de Energia"] },
      "Ferreiro de Batalha":     { 3: ["Heroísmo", "Escudo Arcano"], 5: ["Destruição Reluzente", "Vínculo Protetor"], 9: ["Aura de Vitalidade", "Conjurar Saraivada"], 13: ["Aura de Pureza", "Escudo de Fogo"], 17: ["Destruição Banidora", "Curar Ferimentos em Massa"] },
      "Cartógrafo":              { 3: ["Fogo das Fadas", "Raio Guiador", "Palavra Curativa"], 5: ["Localizar Objeto", "Espinho Mental"], 9: ["Convocar Relâmpagos", "Clarividência"], 13: ["Banimento", "Localizar Criatura"], 17: ["Vidência", "Círculo de Teletransporte"] }
    },
    subclassDetails: {
      "Alquimista": [
        { lvl: 3,  name: "Elixir Experimental", desc: "Produz 2→4 Elixires gratuitos/Desc. Longo (ou 1 por slot gasto) com efeitos de Cura, Agilidade, Resiliência, Ousadia ou Voo." },
        { lvl: 5,  name: "Sábio Alquímico", desc: "Soma mod. de INT em rolagens de cura ou dano de Ácido, Fogo, Necrótico ou Veneno." },
        { lvl: 9,  name: "Reagentes Restauradores", desc: "Quem beber Elixir ganha 2d6+INT PV Temp; lança Restauração Menor grátis INT/Longo." },
        { lvl: 15, name: "Maestria Química", desc: "Resistência a Ácido/Veneno, imune a Envenenado e lança Caldeirão Borbulhante de Tasha grátis!" }
      ],
      "Armoreiro (Colosso)": [
        { lvl: 3,  name: "Armadura Arcana (Colosso)", desc: "Sem req. FOR; aumenta p/ Grande (1 min) e desfere golpes titânicos com INT." },
        { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
        { lvl: 9,  name: "Modificações da Armadura", desc: "Peças separadas (elmo, peitoral, botas, arma) recebem +2 Planos extras." },
        { lvl: 15, name: "Armadura Aperfeiçoada", desc: "Poder máximo do modelo Colosso." }
      ],
      "Armoreiro (Guardião)": [
        { lvl: 3,  name: "Manoplas Trovejantes & Campo Defensivo", desc: "1d8 Trovejante (INT) provocando Desvantagem contra aliados; Bônus = nível PV Temp." },
        { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
        { lvl: 9,  name: "Modificações da Armadura", desc: "+2 Planos extras na Armadura Arcana." },
        { lvl: 15, name: "Armadura Aperfeiçoada", desc: "Reação puxa inimigo a 9 m e ataca se ele terminar turno longe." }
      ],
      "Armoreiro (Infiltrador)": [
        { lvl: 3,  name: "Lançador de Raios & Passo Silencioso", desc: "1d6 Elétrico (2d6 1×/turno) com INT; +1,5 m desl. e Vantagem em Furtividade." },
        { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
        { lvl: 9,  name: "Modificações da Armadura", desc: "+2 Planos extras na Armadura Arcana." },
        { lvl: 15, name: "Armadura Aperfeiçoada", desc: "Alvo atingido brilha dando Vantagem e sofre Desvantagem ao atacar você." }
      ],
      "Artilheiro": [
        { lvl: 3,  name: "Canhão Místico", desc: "Lança-Chamas (2d8), Balista de Energia (2d8 + empurra 1,5 m) ou Protetor (1d8+INT PV Temp) acionado com Bônus." },
        { lvl: 5,  name: "Arma de Fogo Arcana", desc: "Foco Arcano soma +1d8 de dano em suas magias de Artífice." },
        { lvl: 9,  name: "Canhão Explosivo", desc: "Canhão sobe p/ 3d8 e pode autodestruir por 3d10 Energia em 6 m." },
        { lvl: 15, name: "Posição Fortificada", desc: "Pode manter 2 Canhões Místicos ativos + Meia Cobertura a aliados a 3 m!" }
      ],
      "Ferreiro de Batalha": [
        { lvl: 3,  name: "Pronto p/ Batalha & Defensor de Aço", desc: "Ataca com INT em armas mágicas; Constructo aliado com Reação Defletir Ataque." },
        { lvl: 5,  name: "Ataque Extra", desc: "2 ataques por ação Atacar." },
        { lvl: 9,  name: "Sacudida Arcana", desc: "INT/Longo: +2d6 Energia no acerto OU cura 2d6 em aliado a 9 m." },
        { lvl: 15, name: "Defensor Aprimorado", desc: "Sacudida sobe p/ 4d6; Defensor ganha +2 CA e causa 1d4+INT Energia ao defletir." }
      ],
      "Cartógrafo": [
        { lvl: 3,  name: "Atlas do Aventureiro", desc: "Aliados portando mapas somam +1d4 na Iniciativa e conhecem a posição uns dos outros." },
        { lvl: 5,  name: "Portal & Orientação", desc: "Teleporte tático curto e bônus em magias de detecção/guiamento." },
        { lvl: 9,  name: "Rota Segura", desc: "Protege aliados mapeados contra emboscadas e teletransporta aliados em perigo." },
        { lvl: 15, name: "Mestre dos Caminhos", desc: "Conjura Encontrar o Caminho e reposiciona o grupo inteiro pelo Atlas!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Magia de Funileiro, Conjuração & Perícia de Forja (−BP na CD)", desc: "Consertar grátis; cria itens mundanos temporários (INT/Longo); na Forja de Materiais (com ferramenta proficiente), reduz a CD do teste de êxito pelo seu BP!" },
      { lvl: 2,  name: "Replicar Item Mágico (4 Planos • 2 Ativos)", desc: "Replica itens mágicos reais ao concluir Descanso Longo (Mochila de Carga suporta 450 kg na regra da mesa).", choiceCategory: "mandatory_reversible" },
      { lvl: 3,  name: "Subclasse de Artífice (Especialidade)", desc: "Escolhe Especialidade com Magias Sempre Preparadas.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Característica de Subclasse (Nv. 5)", desc: "Ataque Extra ou amplificação arcana.", isSubclassMilestone: true },
      { lvl: 6,  name: "Funileiro de Itens Mágicos (5 Planos • 3 Ativos)", desc: "Carregar Item Mágico, Drenar Item Mágico (gera slot 1º/2º) e Transmutar Item." },
      { lvl: 7,  name: "Lampejo de Genialidade", desc: "Reação (INT/Longo): soma mod. de INT a qualquer teste ou TR falho a até 9 m." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Característica de Subclasse (Nv. 9)", desc: "Novo poder da especialidade.", isSubclassMilestone: true },
      { lvl: 10, name: "Adepto em Itens Mágicos (4 Sintonizações!)", desc: "Limite de Sintonização sobe p/ 4; 6 Planos / 4 Ativos." },
      { lvl: 11, name: "Item Armazenador de Magia", desc: "Armazena magia de 1º–3º círculo em arma/foco com 2×INT usos!" },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Sábio em Itens Mágicos (5 Sintonizações!)", desc: "Limite de Sintonização sobe p/ 5; 7 Planos / 5 Ativos; recupera 1 Lampejo em Curto." },
      { lvl: 15, name: "Característica de Subclasse (Nv. 15)", desc: "Ápice da especialidade.", isSubclassMilestone: true },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Mestre em Itens Mágicos (6 Sintonizações!)", desc: "Limite de Sintonização sobe p/ 6; 8 Planos / 6 Ativos." },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Alma do Artifício", desc: "+1 em todos os TR por item sintonizado; ao cair a 0 PV, desintegra itens replicados para voltar com 20×itens PV!" }
    ],

    computeSpeedBonus(profile, ctx) {
      if (ctx.subclass === "Armoreiro (Infiltrador)" && ctx.classLevel >= 3 && ctx.wearingArmor) {
        return { bonus: 1.5, label: "Passo Silencioso (Armoreiro)" };
      }
      return null;
    },

    buildResources(lvl, mods, bp, subclass) {
      const pools = [
        { id: "res_funileiro", name: "Magia de Funileiro", max: Math.max(1, mods.INT || 0), rest: "long" }
      ];
      if (lvl >= 7) {
        pools.push({
          id: "res_lampejo",
          name: "Lampejo de Genialidade",
          max: Math.max(1, mods.INT || 0),
          rest: lvl >= 20 ? "short" : (lvl >= 14 ? "long_plus1_short" : "long")
        });
      }
      if (lvl >= 11) {
        pools.push({ id: "res_item_mag", name: "Item Armazenador de Magia", max: Math.max(2, (mods.INT || 1) * 2), rest: "long" });
      }
      if (subclass === "Alquimista" && lvl >= 3) {
        pools.push({ id: "res_elixir_alq", name: "Elixires Experimentais (Grátis)", max: lvl >= 15 ? 4 : lvl >= 6 ? 3 : 2, rest: "long" });
      }
      if (subclass === "Artilheiro" && lvl >= 3) {
        pools.push({ id: "res_canhao_art", name: "Canhão Místico (Grátis)", max: 1, rest: "long" });
      }
      return pools;
    },

    onShortRest(profile, entry) {
      const lvl = parseInt(entry && entry.level, 10) || 1;
      const r = profile.character && profile.character.classResources && profile.character.classResources.res_lampejo;
      if (!r || r.spent <= 0) return;
      if (lvl >= 20) r.spent = 0;
      else if (lvl >= 14) r.spent = Math.max(0, r.spent - 1);
    }
  });
})(window);
