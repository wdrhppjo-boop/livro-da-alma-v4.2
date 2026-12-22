/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 3, ENTREGA 40: CLASSE — MONGE (PHB 2024)
   Arquivo: data/classes/monge.js
   Dependência: data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
   Destaques v4.2:
     - Hook `computeSpeedBonus` (+3 m → +9 m Movimento Sem Armadura — B3.2)
     - Pontos de Foco (Ki) automáticos via `hasKiPoints: true`
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_CLASSES || typeof global.LIVRO_ALMA_CLASSES.registerClass !== "function") {
    console.error("LIVRO_ALMA_CLASSES não encontrado. Carregue registro-classes.js antes de monge.js.");
    return;
  }

  global.LIVRO_ALMA_CLASSES.registerClass({
    id: "monge",
    name: "Monge",
    source: "PHB 2024",
    hitDie: 8,
    primaryAttrs: ["DES", "SAB"],
    saves: ["FOR", "DES"],
    multiclassPrereq: { allOf: ["DES", "SAB"], min: 13 },
    casterType: "none",
    spellAttr: "SAB",
    spellListId: null,
    spellcastingProfile: { mode: "none", listId: null, attr: "SAB" },
    unarmoredDefense: { attrs: ["DES", "SAB"], allowShield: false },
    hasKiPoints: true,
    kiStartsAtLevel: 2,
    weaponMasteriesAt: () => 0,
    asiLevels: [4, 8, 12, 16, 19],
    armorProf: "Nenhuma",
    weaponProf: "Simples, Marciais Leves",
    skillChoices: {
      count: 2,
      options: ["acrobacia", "atletismo", "furtividade", "historia", "intuicao", "religiao"],
      label: "Perícias de Monge (escolha 2)"
    },
    toolProfsFixed: [],
    toolProfsChoice: {
      count: 1,
      category: "ArtesãoOuInstrumento",
      label: "Proficiência em 1 Ferramenta de Artesão ou Instrumento Musical"
    },
    startingEquipment: {
      wealthOptionPo: 50,
      goldWithEquip: 11,
      fixedItems: [
        { name: "Adaga", weaponId: "adaga", category: "equip", qty: 5, weightKg: 0.5 }
      ],
      choices: [
        {
          id: "monge_arma",
          label: "Arma de Monge",
          options: [
            { id: "lanca",        label: "Lança",        items: [{ name: "Lança", weaponId: "lanca", category: "equip", qty: 1, weightKg: 1.5 }] },
            { id: "espada_curta", label: "Espada Curta", items: [{ name: "Espada Curta", weaponId: "espada_curta", category: "equip", qty: 1, weightKg: 1 }] },
            { id: "bordao",       label: "Bordão",       items: [{ name: "Bordão", weaponId: "bordao", category: "equip", qty: 1, weightKg: 2 }] }
          ]
        },
        {
          id: "monge_pacote",
          label: "Pacote de Equipamento",
          options: [
            { id: "explorador", label: "Pacote de Explorador", items: [{ name: "Pacote de Explorador", category: "quest", qty: 1, weightKg: 25 }] },
            { id: "masmorra",   label: "Pacote de Masmorra",   items: [{ name: "Pacote de Masmorra", category: "quest", qty: 1, weightKg: 25 }] }
          ]
        }
      ]
    },
    panelType: "monge_focus",
    panelConfig: {
      id: "monge_focus",
      title: "Disciplina, Pontos de Foco (Ki) & Artes Marciais",
      icon: "☯️",
      resources: ["res_ki", "res_plenitude_corpo"],
      dieScaling: { 1: "1d6", 5: "1d8", 11: "1d10", 17: "1d12" },
      subMechanics: ["ki_techniques", "martial_arts_die"]
    },
    subclasses: [
      "Guerreiro da Misericórdia",
      "Guerreiro das Sombras",
      "Guerreiro dos Elementos",
      "Guerreiro da Mão Aberta"
    ],
    subclassDetails: {
      "Guerreiro da Misericórdia": [
        { lvl: 3,  name: "Mão da Cura & Mão do Dano", desc: "Gasta 1 Foco: cura dado+SAB ou causa +dado+SAB Necrótico no acerto." },
        { lvl: 6,  name: "Toque do Médico", desc: "Mão da Cura remove condições; Mão do Dano aplica Envenenado sem TR!" },
        { lvl: 11, name: "Rajada de Cura e Dano", desc: "Substitui golpes da Rajada por Mão da Cura/Dano sem Foco extra (SAB/Longo)." },
        { lvl: 17, name: "Mão da Misericórdia Suprema", desc: "5 Foco: traz criatura morta há até 24h de volta à vida com 4d10+SAB PV!" }
      ],
      "Guerreiro das Sombras": [
        { lvl: 3,  name: "Artes Sombrias", desc: "1 Foco conjura Escuridão (que você enxerga através!) + Visão Escuro 18 m + Ilusão Menor." },
        { lvl: 6,  name: "Passo Sombrio", desc: "Ação Bônus: teleporte 18 m entre sombras com Vantagem no próximo golpe!" },
        { lvl: 11, name: "Passo Sombrio Aprimorado", desc: "1 Foco permite teleportar mesmo na luz e faz 1 golpe desarmado ao chegar." },
        { lvl: 17, name: "Manto das Sombras", desc: "3 Foco (1 min): Invisível, atravessa paredes e Rajada de Golpes grátis!" }
      ],
      "Guerreiro dos Elementos": [
        { lvl: 3,  name: "Sintonização Elemental", desc: "1 Foco (10 min): alcance desarmado +3 m, dano Ácido/Frio/Fogo/Elétrico/Trovejante e empurra/puxa 3 m." },
        { lvl: 6,  name: "Explosão Elemental", desc: "2 Foco: Esfera 6 m a 36 m causa 3×dado elemental (TR DES metade)." },
        { lvl: 11, name: "Passos Elementais", desc: "Enquanto sintonizado, ganha Voo e Natação iguais ao deslocamento!" },
        { lvl: 17, name: "Epítome Elemental", desc: "Resistência elemental escolhida, +dado extra 1×/turno e trilha destrutiva." }
      ],
      "Guerreiro da Mão Aberta": [
        { lvl: 3,  name: "Técnica da Mão Aberta", desc: "Rajada de Golpes pode Derrubar (TR DES), Empurrar 4,5 m (TR FOR) ou tirar AdO." },
        { lvl: 6,  name: "Plenitude do Corpo", desc: "Ação Bônus (SAB/Longo): cura 1 dado de Artes Marciais + SAB PV." },
        { lvl: 11, name: "Passo Veloz", desc: "Quando usa Bônus diferente de Passo do Vento, pode também usar Passo do Vento!" },
        { lvl: 17, name: "Palma Vibrante", desc: "4 Foco: vibrações letais que causam 10d12 Energia ao acionar (TR CON metade)!" }
      ]
    },
    progression: [
      { lvl: 1,  name: "Artes Marciais (1d6) & Defesa sem Armadura", desc: "Golpe desarmado 1d6 (DES) + 1 golpe desarmado como Ação Bônus; CA = 10+DES+SAB." },
      { lvl: 2,  name: "Foco do Monge (Ki), Movimento (+3 m) & Metabolismo", desc: "Pontos de Foco = nível (+1 c/ Bordo): Rajada (2 golpes), Defesa Paciente (Desengajar grátis!) e Passo do Vento (Disparada grátis!)." },
      { lvl: 3,  name: "Subclasse de Monge & Desviar Ataques", desc: "Reação reduz dano de ataque em 1d10 + DES + nível (devolve se zerar!).", isSubclassMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 4,  name: "Incremento / Talento & Queda Lenta", desc: "Reação reduz dano de queda em 5 × nível.", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 5,  name: "Ataque Extra & Golpe Atordoante (1d8)", desc: "2 ataques; 1 Foco (1×/turno) força TR CON ou Atordoado (sucesso = ½ desl. e Vantagem contra ele)." },
      { lvl: 6,  name: "Característica de Subclasse (Nv. 6) & Golpes Energizados", desc: "Golpes desarmados podem causar dano de Energia.", isSubclassMilestone: true },
      { lvl: 7,  name: "Evasão", desc: "0 dano em sucesso TR DES (metade em falha)." },
      { lvl: 8,  name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 9,  name: "Movimento Acrobático", desc: "Corre sobre superfícies verticais e líquidos durante o movimento." },
      { lvl: 10, name: "Foco Elevado & Autorestauração", desc: "Rajada faz 3 golpes! Defesa Paciente dá 2 dados PV Temp; encerra Enfeitiçado/Amedrontado/Envenenado livremente." },
      { lvl: 11, name: "Característica de Subclasse (Nv. 11) • Dado 1d10", desc: "Poder avançado da subclasse; dado vira 1d10.", isSubclassMilestone: true },
      { lvl: 12, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 13, name: "Desviar Energia", desc: "Desviar Ataques agora funciona contra TODOS os tipos de dano (inclusive magias)!" },
      { lvl: 14, name: "Sobrevivente Disciplinado", desc: "Proficiência em TODOS os 6 TR (+ TR Morte) e gasta 1 Foco p/ rerrolar TR falho!" },
      { lvl: 15, name: "Foco Perfeito", desc: "Se rolar Iniciativa com menos de 4 Foco, sobe imediatamente para 4." },
      { lvl: 16, name: "Incremento de Habilidade / Talento", desc: "+2 em Atributos, Talento Geral ou Despertar de Relíquia (Obrigatório).", isAsiMilestone: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 17, name: "Característica de Subclasse (Nv. 17) • Dado 1d12", desc: "Ápice da subclasse; dado vira 1d12.", isSubclassMilestone: true },
      { lvl: 18, name: "Defesa Superior", desc: "3 Foco (1 min): Resistência a TODOS os danos exceto Energia!" },
      { lvl: 19, name: "Dádiva Épica (Epic Boon)", desc: "Escolhe 1 Dádiva Épica, Talento ou Despertar Grau V.", isAsiMilestone: true, isEpicBoon: true, choiceCategory: "mandatory_irreversible" },
      { lvl: 20, name: "Corpo e Mente", desc: "DES e SAB aumentam em +4 (teto 25)!" }
    ],

    computeSpeedBonus(profile, ctx) {
      if (ctx.classLevel >= 2 && !ctx.wearingArmor && !ctx.hasShield) {
        const lvl = ctx.classLevel;
        const bonus = lvl >= 18 ? 9 : lvl >= 14 ? 7.5 : lvl >= 10 ? 6 : lvl >= 6 ? 4.5 : 3;
        return { bonus, label: "Movimento Sem Armadura (Monge)" };
      }
      return null;
    },

    buildResources(lvl, mods, bp, subclass) {
      const pools = [];
      if (subclass === "Guerreiro da Mão Aberta" && lvl >= 6) {
        pools.push({ id: "res_plenitude_corpo", name: "Plenitude do Corpo", max: Math.max(1, mods.SAB || 0), rest: "long" });
      }
      return pools;
    }
  });
})(window);
