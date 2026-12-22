/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 4, ENTREGA 49: CLASSE — LUTADOR (GUIA XYLEFF)
   Arquivo: data/classes/lutador.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Hooks reativos de CA (`Postura Defensiva +2 CA` — B3.1) e Deslocamento
       (`Postura Ágil +3 m` — B3.2)
     - Kit inicial com opção Corporal (`Cestus`), além de Adagas/Dardos e Bordão
     - Escala de Crítico Ampliado (19–20 → 18–20 → 17–20) e Pontos de Brutalidade
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de lutador.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "lutador",
    name: "Lutador",
    source: "Guia Xyleff",
    hitDie: 10,
    primaryAttrs: ["FOR", "DES", "CON"],
    saves: ["CON", "FOR"],
    multiclassPrereq: { anyOf: ["FOR", "DES"], min: 13 },
    casterType: "none",
    spellAttr: null,
    spellListId: null,
    spellcastingProfile: { mode: "none", listId: null, attr: null },
    unarmoredDefense: { attrs: ["DES", "CON"], allowShield: false },
    weaponMasteriesAt: (lvl, attrs) => {
      const forScore = Number(attrs && attrs.FOR) || 10;
      return Math.max(1, Math.floor((forScore - 10) / 2));
    },
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Nenhuma",
    weaponProf: "Todas Armas Corporais, Adagas, Dardos, Fundas, Bordões, Bestas Leves",
    skillChoices: {
      count: 2,
      options: ["acrobacia", "atletismo", "intimidacao", "intuicao", "percepcao", "sobrevivencia"],
      label: "Perícias de Lutador (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: null,
    startingEquipment: {
      wealthOptionPo: 60,
      goldWithEquip: 15,
      fixedItems: [
        { name: "Faixas de Combate (Bandagens)", category: "quest", qty: 2, weightKg: 0.25 }
      ],
      choices: [
        {
          id: "lut_arma",
          label: "Arma Corporal / Auxiliar",
          options: [
            { id: "par_cestus",       label: "Par de Cestus (Corporal) + 4 Dardos", items: [{ name: "Cestus", weaponId: "cestus", category: "equip", qty: 2, weightKg: 0.5 }, { name: "Dardo", weaponId: "dardo", category: "equip", qty: 4, weightKg: 0.1 }] },
            { id: "soqueiras_adagas", label: "2 Adagas + 4 Dardos",                 items: [{ name: "Adaga", weaponId: "adaga", category: "equip", qty: 2, weightKg: 0.5 }, { name: "Dardo", weaponId: "dardo", category: "equip", qty: 4, weightKg: 0.1 }] },
            { id: "bordao_funda",     label: "Bordão + Funda (20 balas)",           items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }, { name: "Funda", weaponId: "funda", category: "equip", qty: 1, weightKg: 0.1 }, { name: "Balas", ammoTypeId: "bala", category: "ammo", qty: 20, weightKg: 0.05 }] }
          ]
        },
        {
          id: "lut_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "masmorra",   label: "Pacote de Masmorra",   items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "lutador_brutality",
    panelConfig: {
      id: "lutador_brutality",
      title: "Posturas de Combate, Crítico Ampliado, Brutalidade & Estilo",
      icon: "🥊",
      resources: ["res_brutalidade"],
      subMechanics: ["lutador_postures", "brutality_points", "fighting_art"]
    },
    subclasses: [
      "Boxing",
      "Muay Thai",
      "Capoeira",
      "Jiu Jitsu"
    ],
    subclassDetails: {
      "Boxing": [
        { lvl: 3,  name: "Punhos Pesados (d6→d12)", desc: "Dado desarmado sobe 1 passo (1d6→1d12) com esquiva rápida." },
        { lvl: 6,  name: "Jab & Cruzado", desc: "Combos de socos com bônus em acertos consecutivos." },
        { lvl: 11, name: "Guarda de Aço", desc: "Redução de dano em Reação e contra-soco." },
        { lvl: 20, name: "Técnica Secreta: Soco Fantasma", desc: "1×/combate: golpe relâmpago devastador com Brutalidade." }
      ],
      "Muay Thai": [
        { lvl: 3,  name: "Oito Membros", desc: "Cotoveladas e joelhadas causam sangramento/atordoamento em curta distância." },
        { lvl: 6,  name: "Canela de Ferro", desc: "Bloqueia golpes devolvendo Concussão ao atacante." },
        { lvl: 11, name: "Clinch Brutal", desc: "Vantagem em ataques corpo a corpo contra alvos agarrados." },
        { lvl: 20, name: "Técnica Secreta: Joelhada Crítica", desc: "1×/combate: impacto crítico garantido esmagador." }
      ],
      "Capoeira": [
        { lvl: 3,  name: "Ginga & Ritmo", desc: "Movimento acrobático sem provocar AdO e chutes com empurrão." },
        { lvl: 6,  name: "Rasteira & Esquiva", desc: "Derruba inimigos Caídos e ganha bônus em Acrobacia/CA." },
        { lvl: 11, name: "Roda Mortal", desc: "Atinge múltiplos oponentes ao girar em combate." },
        { lvl: 20, name: "Técnica Secreta: Chute Giratório", desc: "1×/combate: golpe circular avassalador." }
      ],
      "Jiu Jitsu": [
        { lvl: 3,  name: "Domínio de Chão (Nível 1)", desc: "Imobilizações técnicas (CD = 8+FOR+DES+BP) que travam o oponente." },
        { lvl: 6,  name: "Chave & Domínio 2", desc: "Causa dano contínuo ou impõe Impedido ao alvo dominado." },
        { lvl: 11, name: "Finalização Rápida", desc: "Escapa automaticamente de agarrões e reverte posições." },
        { lvl: 20, name: "Técnica Secreta: Mata-Leão (Domínio 3)", desc: "1×/combate: finalização que leva o alvo à inconsciência!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Fundamentos Marciais, Sequência & Defesa sem Armadura", desc: "Dado 1d4→1d10; Sequência (+1 ataque grátis em todo Crítico!); CA = 10+DES+CON; Maestrias Corporais = FOR." },
      { lvl: 2,  name: "Golpe Baixo (Crítico 19–20) & Posturas", desc: "Alterna entre Postura Ofensiva (2×FOR), Defensiva (+2 CA / −DES dano), Agarrão ou Ágil (+3 m)." },
      { lvl: 3,  name: "Estilo de Luta Marcial (Subclasse)", desc: "Escolhe Boxing, Muay Thai, Capoeira ou Jiu Jitsu.", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra & Pontos de Brutalidade (5→10)", desc: "Ganha em críticos: +1 dano mantido ou troca por BP PV Temporários." },
      { lvl: 6,  name: "Característica de Estilo (Nv. 6)", desc: "Novo poder do seu Estilo.", isSubclassMilestone: true },
      { lvl: 7,  name: "Evasão", desc: "0 dano em sucesso TR DES." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Crítico Brutal (+1 dado extra)", desc: "Seus críticos rolam +1 dado de dano adicional." },
      { lvl: 10, name: "Olho do Tigre", desc: "Gasta 1 Ponto de Brutalidade para rerrolar um Teste de Resistência falho!" },
      { lvl: 11, name: "Crítico 18–20 & Poder de Estilo (Nv. 11)", desc: "Margem de crítico desarmado amplia para 18–20.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 14, name: "Crítico Brutal (+2 dados extras)", desc: "Críticos rolam +2 dados adicionais." },
      { lvl: 15, name: "Crítico 17–20", desc: "Margem de crítico desarmado amplia para 17–20!" },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 18, name: "Crítico Brutal (+3 dados extras)", desc: "Críticos rolam +3 dados adicionais!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Técnica Secreta (Nv. 20)", desc: "Libera o golpe supremo do seu Estilo!", isSubclassMilestone: true }
    ],

    computeACBonus(profile) {
      const st = profile && profile.character && profile.character.classState;
      if (st && st.lutadorStance === "defensiva") {
        return { bonus: 2, label: "Postura Defensiva (Lutador)" };
      }
      return null;
    },

    computeSpeedBonus(profile) {
      const st = profile && profile.character && profile.character.classState;
      if (st && st.lutadorStance === "agil") {
        return { bonus: 3, label: "Postura Ágil (Lutador)" };
      }
      return null;
    },

    buildResources(lvl) {
      if (lvl < 5) return [];
      return [
        {
          id: "res_brutalidade",
          name: "Pontos de Brutalidade",
          max: lvl >= 20 ? 10 : lvl >= 17 ? 8 : lvl >= 13 ? 7 : lvl >= 9 ? 6 : 5,
          rest: "combat",
          isCounter: true
        }
      ];
    }
  });
})(window);
