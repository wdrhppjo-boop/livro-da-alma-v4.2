/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 09: TÍTULOS DE VOCAÇÃO & 6 ESCUDOS
   Arquivo: data/armas/titulos-escudos.js
   Dependência: data/armas/registro.js (GRIMORIO_ARMAS)
   Conteúdo (100% fiel à Pág. 162 do Guia de Xyleff Sualky):
     1. Sistema Lúdico de Títulos (GRIMORIO_TITULOS):
        - Grau 0 = sem título; Graus I–V = Aprendiz até Grão-Mestre
        - 10 Vocações (8 categorias de Armas + Escudos [Guardião] + Armaduras [Defensor])
        - Ícone de Armaduras atualizado para 🛡️ (compatível Windows 10 — Fix B0.2)
     2. Registrador Defensivo Unificado (GRIMORIO_DEFESAS):
        - Sincronizado com GRIMORIO_ARMAS v4.2 (`BY_NORM_NAME`, aliases, `acLabel`,
          `masteries` completas) para Escudos, Armaduras Leves/Médias/Pesadas e Peça
     3. 6 Escudos Exatos da Página 162 do PDF (com 5 Graus e 3 Trilhas cada):
        - Broquel             (1 Concussão • +1 CA • Leve, Acuidade • Aparar   • 1 kg  • 35 po)
        - Rodela              (1 Concussão • +1 CA • Leve, Acuidade • Drenar   • 1 kg  • 35 po)
        - Escudo Padrão       (1 Concussão • +2 CA • —              • Defletir • 3 kg  • 50 po)
        - Escudo Grande       (1 Concussão • +2 CA • FOR 13, Desv.  • Derrubar • 5 kg  • 75 po)
        - Escudo Aerodinâmico (1d4 Conc.   • +2 CA • Retorno, Arr. 6/18 • Forma • 2 kg • 75 po)
        - Escudo de Duas Mãos (1d4 Cort.   • +3 CA • FOR 15, Desv., 2 Mãos, Cob. Massiva • Empurrar • 20 kg • 100 po)
   ============================================================================ */

(function (global) {
  "use strict";

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  /* --------------------------------------------------------------------------
     1. SISTEMA LÚDICO DE TÍTULOS POR GRAU (I–V) E CATEGORIA (10 VOCAÇÕES)
     -------------------------------------------------------------------------- */
  const TITLE_RANKS = {
    0: null,
    1: "Aprendiz",
    2: "Discípulo",
    3: "Veterano",
    4: "Mestre",
    5: "Grão-Mestre"
  };

  const CATEGORY_VOCATIONS = {
    "Espadas":   { vocation: "Espadachim",     icon: "⚔️", badgeClass: "badge-wax" },
    "Corporais": { vocation: "Pugilista",      icon: "🥊", badgeClass: "badge-gold" },
    "Sutis":     { vocation: "Duelista Sutil", icon: "🗡️", badgeClass: "badge-arcane" },
    "Colossais": { vocation: "Titã",           icon: "🗿", badgeClass: "badge-wax" },
    "Haste":     { vocation: "Lanceiro",       icon: "🔱", badgeClass: "badge-emerald" },
    "Outras":    { vocation: "Gladiador",      icon: "🪓", badgeClass: "badge-gold" },
    "Distância": { vocation: "Atirador",       icon: "🏹", badgeClass: "badge-emerald" },
    "Fogo":      { vocation: "Artilheiro",     icon: "💥", badgeClass: "badge-wax" },
    "Escudos":   { vocation: "Guardião",       icon: "🛡️", badgeClass: "badge-arcane" },
    "Armaduras": { vocation: "Defensor",       icon: "🛡️", badgeClass: "badge-gold" }
  };

  function getTitle(group, grau) {
    const g = Math.max(0, Math.min(5, Math.floor(Number(grau) || 0)));
    const rank = TITLE_RANKS[g];
    if (!rank) return null;

    const info = CATEGORY_VOCATIONS[group] || {
      vocation: "Combatente",
      icon: "🏅",
      badgeClass: "badge-gold"
    };

    return {
      grau: g,
      group: group || "Outras",
      rank,
      vocation: info.vocation,
      icon: info.icon,
      badgeClass: info.badgeClass,
      full: `${rank} ${info.vocation}`
    };
  }

  function getTitleText(group, grau) {
    const t = getTitle(group, grau);
    return t ? t.full : "";
  }

  function getAllTitlesTable() {
    return Object.keys(CATEGORY_VOCATIONS).map((group) => {
      const info = CATEGORY_VOCATIONS[group];
      return {
        group,
        icon: info.icon,
        vocation: info.vocation,
        graus: {
          1: `${TITLE_RANKS[1]} ${info.vocation}`,
          2: `${TITLE_RANKS[2]} ${info.vocation}`,
          3: `${TITLE_RANKS[3]} ${info.vocation}`,
          4: `${TITLE_RANKS[4]} ${info.vocation}`,
          5: `${TITLE_RANKS[5]} ${info.vocation}`
        }
      };
    });
  }

  global.GRIMORIO_TITULOS = {
    RANKS: TITLE_RANKS,
    VOCATIONS: CATEGORY_VOCATIONS,
    getTitle,
    getTitleText,
    getAllTitlesTable
  };

  /* --------------------------------------------------------------------------
     2. REGISTRADOR DEFENSIVO UNIFICADO (ESCUDOS + ARMADURAS DO PDF)
     -------------------------------------------------------------------------- */
  const DEFENSES_LIST = [];
  const DEFENSES_BY_ID = {};
  const DEFENSES_BY_NORM_NAME = {};

  const DEFENSE_ID_ALIASES = {
    escudo: "escudo_padrao",
    escudo_madeira: "escudo_padrao",
    placas: "armadura_placas",
    couro: "armadura_couro",
    acolchoada: "armadura_acolchoada",
    peitoral: "peitoral_aco"
  };

  function buildAcLabel(item) {
    if (!item) return "";
    if (item.itemKind === "shield") {
      return `+${item.acBonus || 2} CA`;
    }
    if (item.isArmorPiece) {
      return `+${item.acBonus || 2} CA (Sem Armadura)`;
    }
    if (item.acBase != null) {
      if (item.dexCap === 0) return `CA ${item.acBase}`;
      if (item.dexCap != null) return `CA ${item.acBase} + DES (máx. ${item.dexCap})`;
      return `CA ${item.acBase} + DES`;
    }
    return "Proteção";
  }

  function registerDefenseBatch(lotName, items) {
    if (!global.GRIMORIO_ARMAS || typeof global.GRIMORIO_ARMAS.defWeapon !== "function") {
      console.error("GRIMORIO_ARMAS não encontrado. Carregue data/armas/registro.js antes de " + lotName + ".");
      return 0;
    }

    const registeredIds = [];

    (items || []).forEach((raw) => {
      if (!raw || !raw.id) return;

      const itemKind = raw.itemKind || (raw.group === "Armaduras" ? "armor" : "shield");
      const item = global.GRIMORIO_ARMAS.defWeapon({
        id: raw.id,
        name: raw.name,
        group: raw.group,
        itemKind,
        proficiency: raw.proficiency,
        combatMode: raw.combatMode || "Corpo a Corpo",
        spriteType: raw.spriteType,
        damageDie: raw.damageDie || "1",
        damageTypes: raw.damageTypes || ["Concussão"],
        properties: raw.properties || [],
        baseMastery: raw.baseMastery || null,
        weightKg: raw.weightKg,
        costPo: raw.costPo,
        defaultMaterial: raw.defaultMaterial || "ferro",
        attackAttrs: raw.attackAttrs,
        dcAttrs: raw.dcAttrs,
        evoAttrs: raw.evoAttrs,
        flavor: raw.flavor || ""
      });

      item.itemKind = itemKind;
      item.armorCategory = raw.armorCategory || null;      // "Leve" | "Média" | "Pesada" | null
      item.isArmorPiece = Boolean(raw.isArmorPiece);       // Regra especial: Peça de Armadura (Pág. 161)
      item.acBase = raw.acBase != null ? Number(raw.acBase) : null;
      item.acBonus = raw.acBonus != null ? Number(raw.acBonus) : 0;
      item.dexCap = raw.dexCap !== undefined ? raw.dexCap : null; // null = sem limite; 2 = Média; 0 = Pesada
      item.strReq = Number(raw.strReq) || 0;
      item.stealthDisadvantage = Boolean(raw.stealthDisadvantage);
      item.donTime = raw.donTime || (item.itemKind === "shield" ? "1 Ação" : "1 Minuto");
      item.doffTime = raw.doffTime || (item.itemKind === "shield" ? "1 Ação" : "1 Minuto");
      item.shieldCanAttack = item.itemKind === "shield";
      item.acLabel = buildAcLabel(item);

      item.hasEvolution = Boolean(raw.graus);
      item.lotName = lotName;
      if (raw.grau1AttackAttrs) item.grau1AttackAttrs = raw.grau1AttackAttrs;
      item.graus = raw.graus || null;

      if (typeof global.GRIMORIO_ARMAS.getWeaponAllMasteries === "function") {
        item.masteries = global.GRIMORIO_ARMAS.getWeaponAllMasteries(item);
      }

      const existingIdx = global.GRIMORIO_ARMAS.LIST.findIndex((x) => x.id === item.id);
      if (existingIdx >= 0) {
        global.GRIMORIO_ARMAS.LIST[existingIdx] = item;
      } else {
        global.GRIMORIO_ARMAS.LIST.push(item);
      }
      global.GRIMORIO_ARMAS.BY_ID[item.id] = item;
      if (global.GRIMORIO_ARMAS.BY_NORM_NAME) {
        global.GRIMORIO_ARMAS.BY_NORM_NAME[norm(item.name)] = item;
      }

      const defIdx = DEFENSES_LIST.findIndex((x) => x.id === item.id);
      if (defIdx >= 0) DEFENSES_LIST[defIdx] = item;
      else DEFENSES_LIST.push(item);
      DEFENSES_BY_ID[item.id] = item;
      DEFENSES_BY_NORM_NAME[norm(item.name)] = item;

      registeredIds.push(item.id);
    });

    if (Array.isArray(global.GRIMORIO_ARMAS.LOADED_LOTS)) {
      const already = global.GRIMORIO_ARMAS.LOADED_LOTS.some((l) => l.name === lotName);
      if (!already) {
        global.GRIMORIO_ARMAS.LOADED_LOTS.push({
          name: lotName,
          weaponIds: registeredIds,
          count: registeredIds.length
        });
      }
    }

    return registeredIds.length;
  }

  function getDefenseById(id) {
    if (!id) return null;
    const key = DEFENSE_ID_ALIASES[norm(id)] || id;
    return DEFENSES_BY_ID[key] || DEFENSES_BY_ID[norm(key)] || null;
  }

  function findDefenseByName(name) {
    if (!name) return null;
    return DEFENSES_BY_NORM_NAME[norm(name)] || null;
  }

  global.GRIMORIO_DEFESAS = {
    LIST: DEFENSES_LIST,
    BY_ID: DEFENSES_BY_ID,
    BY_NORM_NAME: DEFENSES_BY_NORM_NAME,
    registerDefenseBatch,
    getShields: () => DEFENSES_LIST.filter((x) => x.itemKind === "shield"),
    getArmors: () => DEFENSES_LIST.filter((x) => x.itemKind === "armor"),
    getById: getDefenseById,
    findByName: findDefenseByName
  };

  /* --------------------------------------------------------------------------
     3. CATÁLOGO DOS 6 ESCUDOS DO PDF (Pág. 162 — 5 Graus + 3 Trilhas cada)
     -------------------------------------------------------------------------- */
  registerDefenseBatch("Expansão Defensiva I — Escudos do Guia (6)", [
    /* ========================================================================
       1. BROQUEL (Pág. 162: 1 Concussão • +1 CA • Leve, Acuidade • Aparar • 1kg • 35po)
       ======================================================================== */
    {
      id: "broquel",
      name: "Broquel",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_buckler",
      acBonus: 1,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "Ação Bônus",
      doffTime: "Ação Bônus",
      damageDie: "1",
      damageTypes: ["Concussão"],
      properties: ["Leve", "Acuidade"],
      baseMastery: "Aparar",
      weightKg: 1,
      costPo: 35,
      defaultMaterial: "ferro",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      flavor:
        "Pequeno escudo metálico empunhado com máxima agilidade (+1 CA) — perfeito para duelistas que buscam aparar lâminas sem perder mobilidade.",
      graus: {
        1: {
          title: "Grau I — Aparada de Esgrimista (Incomum)",
          features: [
            {
              name: "Mão Ágil",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Aparar com o Broquel mesmo sem possuir Maestria em Armas. Seu dado de ataque com o Broquel sobe de 1 fixo para 1d4, e você pode segurar objetos leves ou realizar componentes somáticos de magias na mão do Broquel sem perdê-lo."
            },
            {
              name: "Desvio Preciso",
              action: "Passiva",
              desc:
                "Quando você usar a Maestria Aparar com o Broquel para reduzir o dano de um ataque corpo a corpo, recebe +2 na redução de dano e seu próximo ataque contra aquele inimigo antes do fim do seu próximo turno recebe +1 na jogada."
            }
          ]
        },
        2: {
          title: "Grau II — Três Escolas do Broquel (Rara)",
          features: [
            {
              name: "Centro de Equilíbrio",
              action: "Passiva",
              desc:
                "O Broquel deixa de ser um acessório passivo e passa a ditar o ritmo dos duelos. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "broquel_duelista",
              name: "Broquel do Mestre Esgrimista",
              subtitle: "Desarmar, contra-golpes velozes e domínio 1×1",
              extraMasteries: ["Desarmar"],
              chargeName: "Fintas de Broquel",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pancada de Borda",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Desarmar com o Broquel. Quando usar Aparar ou quando um inimigo a 1,5 m errar um ataque corpo a corpo em você, gaste 1 carga para golpear o pulso dele com a borda do Broquel: causa 1d8 + seu modificador de Concussão e força TR de Força ou Destreza (CD da Relíquia + 3) ou ele é desarmado."
                }
              ],
              grau3Features: [
                {
                  name: "Ritmo do Contra-Ataque",
                  action: "Passiva",
                  desc:
                    "Sempre que você reduzir o dano de um ataque a 0 usando Aparar com o Broquel, o atacante fica sob efeito de Afligir (Vantagem no seu próximo ataque contra ele) até o final do seu próximo turno."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda Impecável",
                  action: "Passiva",
                  desc:
                    "O dano da Pancada de Borda sobe para 2d8 + modificador. Além disso, enquanto estiver em combate contra apenas 1 inimigo adjacente, o bônus de CA do Broquel sobe em +1 contra ataques dele."
                }
              ],
              grau5Features: [
                {
                  name: "Dança do Broquel Perfeito",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você assume uma postura de esgrima lendária: ganha +2 na CA, uma Reação adicional por rodada exclusiva para Aparar ou Desarmar, e toda vez que um inimigo errar um ataque corpo a corpo em você, ele sofre 2d8 de Concussão da borda do Broquel."
                }
              ]
            },
            {
              id: "broquel_arcano",
              name: "Broquel do Escudo Rúnico",
              subtitle: "Defletir projéteis, absorção elemental e clarões de Energia",
              extraMasteries: ["Defletir"],
              elements: ["Energia", "Radiante", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["INT", "CAR", "DES"],
              chargeName: "Runas de Guarda",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Selo Refletor",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Defletir e escolhe Energia, Radiante ou Elétrico (+1d4 desse dano nos ataques com o Broquel). Quando sofrer um ataque à distância ou magia de ataque, gaste 1 carga para somar +3 à CA contra aquele golpe; se ele errar, dispara um raio de retorno (alcance 18 m) causando 2d6 do seu elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Foco Rúnico de Antebraço",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. O Broquel pode ser usado como foco arcano ou sagrado e concede +1 em Testes de Resistência de Destreza contra efeitos em área."
                }
              ],
              grau4Features: [
                {
                  name: "Espelho Arcano",
                  action: "Passiva",
                  desc:
                    "O raio de retorno do Selo Refletor sobe para 3d6 e ignora resistências ao elemento escolhido. Você também ganha resistência ao elemento escolhido contra ataques à distância."
                }
              ],
              grau5Features: [
                {
                  name: "Égide Prismática",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você projeta uma cúpula prismática a partir do Broquel em uma Emanação de 3 metros até o início do seu próximo turno. Inimigos na área fazem TR de Destreza (CD da Relíquia), sofrendo 8d8 do seu elemento e ficando empurrados 3 m em falha (metade em sucesso). Você e aliados na área recebem +3 na CA e Vantagem em TR contra magias até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "broquel_pugilista",
              name: "Broquel de Borda Afiada",
              subtitle: "Ataque ágil na mão secundária, Ágil e Sangramento",
              extraMasteries: ["Ágil", "Sangramento"],
              chargeName: "Golpes de Borda",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Borda Navalha",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Sangramento com o Broquel, podendo causar dano Cortante com a borda. Ao acertar um golpe com o Broquel, gaste 1 carga para causar +1d8 Cortante extra e forçar TR de Constituição (CD da Relíquia) ou aplicar Hemorragia."
                }
              ],
              grau3Features: [
                {
                  name: "Combo de Escudo Leve",
                  action: "Passiva",
                  desc:
                    "Quando você realizar o ataque extra da propriedade Leve / Maestria Ágil com o Broquel, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Corte Giratório",
                  action: "Passiva",
                  desc:
                    "O dano da Borda Navalha sobe para +2d8 Cortante. Inimigos sob Hemorragia causada pelo Broquel sofrem −1 nas jogadas de ataque contra você."
                }
              ],
              grau5Features: [
                {
                  name: "Tempestade da Borda Carmesim",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você investe girando o Broquel afiado contra até 2 inimigos a 1,5 m. Realize 3 ataques com Vantagem (cada acerto causa +2d8 Cortante e aplica Hemorragia severa de 2d8/turno em falha no TR de Constituição)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Broquel (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Broquel preso ao seu antebraço com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Aparada Sem Falhas",
              action: "Passiva",
              desc:
                "A redução de dano da Maestria Aparar com este Broquel sobe para 2 × BP + seu modificador de Destreza (ou Força), seu dado de dano sobe para 1d6 e seus ataques ignoram resistência a dano físico e ao elemento da Trilha."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Broquel Lendário (Lendária)",
          features: [
            {
              name: "Ápice do Guardião Ágil (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, você pode usar a Maestria Aparar sem gastar sua Reação normal (desde que não esteja Incapacitado), e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       2. RODELA (Pág. 162: 1 Concussão • +1 CA • Leve, Acuidade • Drenar • 1kg • 35po)
       ======================================================================== */
    {
      id: "rodela",
      name: "Rodela",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_rondache",
      acBonus: 1,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "Ação Bônus",
      doffTime: "Ação Bônus",
      damageDie: "1",
      damageTypes: ["Concussão"],
      properties: ["Leve", "Acuidade"],
      baseMastery: "Drenar",
      weightKg: 1,
      costPo: 35,
      defaultMaterial: "ferro",
      evoAttrs: ["DES", "FOR", "CON"],
      dcAttrs: ["DES", "FOR", "CON"],
      flavor:
        "Disco circular compacto com umbigo central reforçado (+1 CA) — desenhado para quebrar o ímpeto do adversário no corpo a corpo e drenar a precisão dos seus golpes.",
      graus: {
        1: {
          title: "Grau I — Umbigo Perturbador (Incomum)",
          features: [
            {
              name: "Golpe Debilitante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Drenar com a Rodela mesmo sem possuir Maestria em Armas. Seu dado de dano ofensivo sobe de 1 fixo para 1d4, e quando você aplicar Drenar em uma criatura, ganha +1 na CA contra o próximo ataque dela."
            },
            {
              name: "Giro de Antebraço",
              action: "Passiva",
              desc:
                "Sempre que uma criatura sob efeito da sua Maestria Drenar errar um ataque corpo a corpo contra você, você pode dar um passo de 1,5 m sem provocar Ataques de Oportunidade."
            }
          ]
        },
        2: {
          title: "Grau II — Três Artes da Rodela (Rara)",
          features: [
            {
              name: "Equilíbrio Circular",
              action: "Passiva",
              desc:
                "A face curva e o centro metálico da Rodela desestabilizam qualquer atacante. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "rodela_espelho",
              name: "Rodela Espelhada",
              subtitle: "Clarões Radiantes/Elétricos, Defletir e cegar o agressor",
              extraMasteries: ["Defletir"],
              elements: ["Radiante", "Elétrico"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Reflexos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Clarão do Umbigo",
                  action: "1 Carga (ao acertar ou Reação)",
                  desc:
                    "Você desbloqueia a Maestria Defletir e escolhe Radiante ou Elétrico (+1d4 desse dano nos ataques). Ao acertar com a Rodela ou usar Defletir, gaste 1 carga para disparar um clarão: o alvo sofre 2d6 do seu elemento e faz TR de Constituição (CD da Relíquia) ou fica Cego até o fim do turno dele."
                }
              ],
              grau3Features: [
                {
                  name: "Superfície Polida",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Você tem Vantagem em Testes de Resistência contra ficar Cego e contra ataques visuais."
                }
              ],
              grau4Features: [
                {
                  name: "Refração Perfeita",
                  action: "Passiva",
                  desc:
                    "O dano do Clarão do Umbigo sobe para 3d6 e ignora resistências a Radiante/Elétrico. Se um ataque à distância errar você via Defletir, o raio ricocheteia causando 2d8 no atirador (até 18 m)."
                }
              ],
              grau5Features: [
                {
                  name: "Explosão do Espelho Solar",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você capta a luz ao redor na face da Rodela e libera um cone cegante de 12 metros. Todos os inimigos no cone fazem TR de Constituição (CD da Relíquia): em falha, sofrem 8d10 do seu elemento e ficam Cegos até o final do próximo turno deles (metade e sem cegueira em sucesso)."
                }
              ]
            },
            {
              id: "rodela_escaramuca",
              name: "Rodela do Escaramuçador",
              subtitle: "Ágil, Afligir e combos rápidos com arma leve na outra mão",
              extraMasteries: ["Ágil", "Afligir"],
              chargeName: "Giros",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Batida de Finta",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Ágil e Afligir com a Rodela. Ao acertar um ataque com ela, gaste 1 carga para causar +1d8 de Concussão extra e aplicar simultaneamente Drenar e Afligir no alvo."
                }
              ],
              grau3Features: [
                {
                  name: "Combo de Duas Mãos Leves",
                  action: "Passiva",
                  desc:
                    "Quando você realizar o ataque extra da propriedade Leve / Maestria Ágil com a Rodela, soma seu modificador de atributo completo ao dano."
                }
              ],
              grau4Features: [
                {
                  name: "Ritmo Sufocante",
                  action: "Passiva",
                  desc:
                    "O dano da Batida de Finta sobe para +2d8 de Concussão, e o alvo atingido perde a Reação até o início do seu próximo turno."
                }
              ],
              grau5Features: [
                {
                  name: "Saraivada da Rodela Veloz",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você pressiona até 2 inimigos a 1,5 m com golpes rápidos de escudo e fintas implacáveis. Realize 4 ataques com Vantagem (cada acerto causa +2d6 de Concussão e aplica Drenar automaticamente)."
                }
              ]
            },
            {
              id: "rodela_sentinela",
              name: "Rodela da Guarda Cruzada",
              subtitle: "Aparar, Empurrar e proteção móvel para aliados",
              extraMasteries: ["Aparar", "Empurrar"],
              chargeName: "Passos de Guarda",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Interpor-se",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Empurrar. Quando um aliado a até 3 metros for alvo de um ataque, gaste 1 carga como Reação para saltar até um espaço adjacente a ele, aplicar Aparar (−2×BP dano) e impor Drenar ao atacante."
                }
              ],
              grau3Features: [
                {
                  name: "Impulso Protetor",
                  action: "Passiva",
                  desc:
                    "Sempre que você usar Interpor-se, você e o aliado protegido ganham Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda Incansável",
                  action: "Passiva",
                  desc:
                    "O alcance do salto de Interpor-se sobe para 4,5 metros e, se o ataque errar o aliado, você pode empurrar um atacante corpo a corpo 3 metros."
                }
              ],
              grau5Features: [
                {
                  name: "Círculo do Guardião Veloz",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, seu deslocamento aumenta em +3 metros, você ganha uma Reação adicional por rodada exclusiva para Aparar ou Interpor-se, e todo inimigo a 1,5 m que atacar um aliado tem Desvantagem."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo da Rodela (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar a Rodela à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Disco Indestrutível",
              action: "Passiva",
              desc:
                "Seu dado de dano com a Rodela sobe para 1d6, seus ataques ignoram resistência a dano físico e ao elemento da Trilha, e inimigos sob sua Maestria Drenar sofrem Desvantagem nos dois primeiros ataques (em vez de apenas no primeiro) uma vez por rodada."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica da Rodela Lendária (Lendária)",
          features: [
            {
              name: "Ápice do Quebra-Ritmo (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um ataque com a Rodela, você aplica Drenar automaticamente mesmo usando outra Maestria, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       3. ESCUDO PADRÃO (Pág. 162: 1 Concussão • +2 CA • Defletir • 3kg • 50po)
       ======================================================================== */
    {
      id: "escudo_padrao",
      name: "Escudo Padrão",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_standard",
      acBonus: 2,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "1 Ação",
      doffTime: "1 Ação",
      damageDie: "1",
      damageTypes: ["Concussão"],
      properties: [],
      baseMastery: "Defletir",
      weightKg: 3,
      costPo: 50,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON", "SAB"],
      dcAttrs: ["FOR", "CON", "CAR"],
      flavor:
        "O brasão clássico de cavaleiros, paladinos e soldados de linha (+2 CA) — equilíbrio perfeito para defletir flechas, proteger o flanco e avançar sob fogo cerrado.",
      graus: {
        1: {
          title: "Grau I — Brasão de Vanguarda (Incomum)",
          features: [
            {
              name: "Interceptação de Linha",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Defletir com o Escudo Padrão mesmo sem possuir Maestria em Armas. Seu dado de dano ofensivo sobe de 1 fixo para 1d6, e você recebe +1 em Testes de Resistência de Destreza contra efeitos em área que possa ver."
            },
            {
              name: "Ombro Firme",
              action: "Passiva",
              desc:
                "Quando você usar uma Ação Bônus após realizar a ação Atacar, pode dar um encontrão com o Escudo Padrão tentando empurrar uma criatura Grande ou menor a 1,5 m em 1,5 m ou derrubá-la Caída (TR de Força CD da Relíquia)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Ordens do Escudo Padrão (Rara)",
          features: [
            {
              name: "Símbolo da Linha de Frente",
              action: "Passiva",
              desc:
                "O brasão forjado no escudo desperta a vocação do seu portador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "escudo_paladino",
              name: "Égide do Juramento",
              subtitle: "Proteção sagrada de aliados, luz Radiante e cura de combate",
              elements: ["Radiante", "Fogo"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              overrideDcAttrs: ["CAR", "SAB", "CON"],
              chargeName: "Votos da Égide",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Luz Protetora",
                  action: "Reação ou Ação Bônus (1 Carga)",
                  desc:
                    "Escolha Radiante ou Fogo (+1d4 desse dano nos golpes com escudo). Como Reação quando um aliado a até 3 metros sofrer um ataque, gaste 1 carga para projetar um clarão: o ataque tem Desvantagem e o atacante sofre 2d6 do seu elemento (se estiver a até 3 m)."
                }
              ],
              grau3Features: [
                {
                  name: "Aura do Brasão",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. O Escudo Padrão serve como símbolo sagrado e concede +1 em Testes de Resistência contra ficar Amedrontado para você e aliados a até 3 metros."
                }
              ],
              grau4Features: [
                {
                  name: "Santuário de Aço",
                  action: "Passiva",
                  desc:
                    "O dano da Luz Protetora sobe para 3d6 e ignora resistências a Radiante/Fogo. Além disso, o aliado protegido recebe Pontos de Vida Temporários iguais ao seu Bônus de Proficiência."
                }
              ],
              grau5Features: [
                {
                  name: "Bastião da Alvorada Eterna",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você ergue o escudo irradiando uma Emanação sagrada de 6 metros. Todos os inimigos na área fazem TR de Constituição (CD da Relíquia), sofrendo 8d8 do seu elemento e ficando Cegos até o fim do próximo turno deles (metade em sucesso). Você e todos os aliados na área recuperam 4d8 PV e ganham +2 na CA até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "escudo_ariete",
              name: "Escudo do Aríete",
              subtitle: "Empurrar, Derrubar e cargas esmagadoras",
              extraMasteries: ["Empurrar", "Derrubar"],
              chargeName: "Investidas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Carga Esmagadora",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Derrubar com o Escudo Padrão. Ao acertar um golpe com o escudo (ou usar Ombro Firme após mover-se 3 m+), gaste 1 carga para causar +1d10 de Concussão extra, empurrar o alvo 4,5 metros e derrubá-lo Caído em falha no TR de Força."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto de Parede",
                  action: "Passiva",
                  desc:
                    "Se um inimigo empurrado pelo seu escudo colidir com uma parede, obstáculo ou outra criatura, ele sofre +1d8 de dano de Concussão adicional."
                }
              ],
              grau4Features: [
                {
                  name: "Escudo de Demolição",
                  action: "Passiva",
                  desc:
                    "O dano da Carga Esmagadora sobe para +2d10 de Concussão e seus golpes com o escudo causam o dobro do dano contra portas e barricadas mundanas."
                }
              ],
              grau5Features: [
                {
                  name: "Investida do Juggernaut",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você dispara até 9 metros em linha reta com o escudo à frente (sem provocar Ataques de Oportunidade), atropelando todos no caminho. Cada inimigo atingido faz TR de Força (CD da Relíquia): em falha, sofrem 9d8 de Concussão, é arremessado 4,5 metros e cai Caído (metade e sem cair em sucesso)."
                }
              ]
            },
            {
              id: "escudo_muralha",
              name: "Escudo do Legionário",
              subtitle: "Aparar, formação fechada e proteção de aliados",
              extraMasteries: ["Aparar"],
              chargeName: "Ordens de Formação",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Formação Tartaruga",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar com o Escudo Padrão. Ao usar Aparar ou Defletir, gaste 1 carga para somar +1d10 à redução de dano (ou +2 extras na CA) e conceder Meia Cobertura a 1 aliado adjacente até o início do seu próximo turno."
                }
              ],
              grau3Features: [
                {
                  name: "Ombro a Ombro",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver adjacente a pelo menos 1 aliado, você e esse aliado recebem +1 em Testes de Resistência de Força e Destreza."
                }
              ],
              grau4Features: [
                {
                  name: "Muralha de Ferro",
                  action: "Passiva",
                  desc:
                    "O dado adicional de Formação Tartaruga sobe para +2d10, e quando você passar em um TR de Destreza para sofrer metade do dano, você não sofre dano algum."
                }
              ],
              grau5Features: [
                {
                  name: "Falange Indestrutível",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se torna o centro de uma formação intransponível: ganha Pontos de Vida Temporários iguais a 4 × seu nível, aliados a até 3 metros recebem +2 na CA, e você ganha uma Reação adicional por rodada exclusiva para Aparar ou Defletir."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Escudo Padrão (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Escudo Padrão já afivelado ao seu braço com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Brasão Inquebrável",
              action: "Passiva",
              desc:
                "Você recebe +2 em Testes de Resistência de Destreza contra efeitos em área (substituindo o +1 do Grau I), a Maestria Defletir passa a valer contra magias de ataque à distância, e seus ataques ignoram resistência a dano físico e ao elemento da Trilha."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Escudo Padrão (Lendária)",
          features: [
            {
              name: "Ápice do Guardião (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por rodada, você pode usar a Maestria Defletir sem gastar sua Reação normal, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       4. ESCUDO GRANDE (Pág. 162: 1 Concussão • +2 CA • FOR 13 • Desv. • Derrubar • 5kg • 75po)
       ======================================================================== */
    {
      id: "escudo_grande",
      name: "Escudo Grande",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_tower",
      acBonus: 2,
      strReq: 13,
      stealthDisadvantage: true,
      donTime: "1 Ação",
      doffTime: "1 Ação",
      damageDie: "1",
      damageTypes: ["Concussão"],
      properties: ["FOR 13", "Desv. Furtividade"],
      baseMastery: "Derrubar",
      weightKg: 5,
      costPo: 75,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      flavor:
        "Escudo alongado de infantaria pesada (+2 CA, FOR 13) — feito para esmagar joelhos, derrubar inimigos no choque frontal e segurar o portão contra qualquer investida.",
      graus: {
        1: {
          title: "Grau I — Parede de Infantaria (Incomum)",
          features: [
            {
              name: "Choque que Derruba",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Derrubar com o Escudo Grande mesmo sem possuir Maestria em Armas. Seu dado de dano ofensivo sobe de 1 fixo para 1d6, e o alvo sofre −1 no TR de Constituição contra a sua Maestria Derrubar."
            },
            {
              name: "Âncora de Guerra",
              action: "Passiva",
              desc:
                "Enquanto empunhar o Escudo Grande, qualquer efeito que tente empurrar ou mover você contra a vontade tem sua distância reduzida em 3 metros."
            }
          ]
        },
        2: {
          title: "Grau II — Três Fortalezas do Escudo Grande (Rara)",
          features: [
            {
              name: "Peso da Muralha",
              action: "Passiva",
              desc:
                "Atrás deste escudo alongado, o medo não entra e nenhuma investida passa. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "torre_fortaleza",
              name: "Bastião Inexpugnável",
              subtitle: "Cobertura Massiva, Aparar e redução de dano maciça",
              extraMasteries: ["Aparar"],
              chargeName: "Fincadas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Fincar Muralha",
                  action: "Ação Bônus (1 Carga)",
                  desc:
                    "Você desbloqueia a Maestria Aparar e ganha a propriedade Cobertura Massiva. Como Ação Bônus, gaste 1 carga para fincar o Escudo Grande no chão até o início do seu próximo turno: seu deslocamento vira 0, mas você ganha Meia Cobertura (+2 CA e TR de Destreza) e resistência a dano não mágico."
                }
              ],
              grau3Features: [
                {
                  name: "Abrigo de Cerco",
                  action: "Passiva",
                  desc:
                    "Enquanto estiver sob efeito de Fincar Muralha, você não pode ser movido contra a vontade nem derrubado Caído, e 1 aliado atrás de você recebe Meia Cobertura."
                }
              ],
              grau4Features: [
                {
                  name: "Vigor de Pedra",
                  action: "Passiva",
                  desc:
                    "Sempre que ativar Fincar Muralha, você ganha Pontos de Vida Temporários iguais a 2 × seu Bônus de Proficiência."
                }
              ],
              grau5Features: [
                {
                  name: "Cidadela Viva",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você ergue uma aura de fortaleza em 4,5 metros: você ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todos os danos exceto Psíquico, Meia Cobertura permanente sem gastar Reação, e aliados atrás de você têm resistência a danos em área."
                }
              ]
            },
            {
              id: "torre_colosso",
              name: "Escudo do Esmagador",
              subtitle: "Empurrar, Drenar e esmagamento brutal com a face do escudo",
              extraMasteries: ["Empurrar", "Drenar"],
              chargeName: "Impactos",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Bate-Estaca",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Empurrar e Drenar. Ao acertar um golpe com o Escudo Grande, gaste 1 carga para causar +1d10 de Concussão extra e empurrar o alvo 4,5 metros (derrubando-o Caído se falhar no TR de Força)."
                }
              ],
              grau3Features: [
                {
                  name: "Avanço Blindado",
                  action: "Passiva",
                  desc:
                    "Você ignora terreno difícil mundano ao avançar em linha reta com o Escudo Grande à frente, e causa +1d6 de Concussão extra contra criaturas Caídas (1x/turno)."
                }
              ],
              grau4Features: [
                {
                  name: "Quebra-Formação",
                  action: "Passiva",
                  desc:
                    "O dano de Bate-Estaca sobe para +2d10 de Concussão e causa o dobro do dano contra portas e estruturas."
                }
              ],
              grau5Features: [
                {
                  name: "Avalanche da Torre",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você esmaga a base do escudo no chão gerando uma onda de choque frontal em um cone de 9 metros. Todos os inimigos no cone fazem TR de Força (CD da Relíquia): em falha, sofrem 9d10 de Concussão, caem Caídos e são arremessados 6 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "torre_elemental",
              name: "Escudo do Bastião Elemental",
              subtitle: "Absorver Fogo, Frio ou Trovejante e devolver em cone",
              elements: ["Fogo", "Frio", "Trovejante"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Selos Elementais",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Barreira Elemental",
                  action: "Reação (1 Carga)",
                  desc:
                    "Escolha Fogo, Frio ou Trovejante (+1d4 desse dano nos ataques). Quando sofrer dano elemental (ou um efeito em área), gaste 1 carga como Reação para ganhar resistência àquele dano até o início do próximo turno e carregar o escudo: seu próximo golpe causa +2d6 do seu elemento."
                }
              ],
              grau3Features: [
                {
                  name: "Placas Temperadas",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6, e você possui resistência permanente ao elemento escolhido enquanto empunhar o Escudo Grande."
                }
              ],
              grau4Features: [
                {
                  name: "Contra-Onda",
                  action: "Passiva",
                  desc:
                    "A descarga da Barreira Elemental sobe para +3d6 em um cone de 3 metros à sua frente e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Muralha do Cataclismo",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você bate com força na face do escudo liberando uma onda colossal em um cone de 12 metros. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando empurrados 4,5 metros (metade em sucesso). Aliados atrás de você não sofrem dano e ganham resistência ao elemento por 1 minuto."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Escudo Grande (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Escudo Grande ao seu braço com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Torre Inabalável",
              action: "Passiva",
              desc:
                "Seu dado de dano sobe para 1d8, você reduz qualquer empurrão sofrido em 4,5 metros e seus ataques ignoram resistência a dano físico e ao elemento da Trilha."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Escudo Grande (Lendária)",
          features: [
            {
              name: "Ápice do Colosso Defensor (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um inimigo Caído com o Escudo Grande, você soma seu modificador de Força uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       5. ESCUDO AERODINÂMICO (Pág. 162: 1d4 Concussão • +2 CA • Retorno, Arremesso 6/18 • Forma • 2kg • 75po)
       ======================================================================== */
    {
      id: "escudo_aerodinamico",
      name: "Escudo Aerodinâmico",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_aero",
      acBonus: 2,
      strReq: 0,
      stealthDisadvantage: false,
      donTime: "1 Ação",
      doffTime: "1 Ação",
      damageDie: "1d4",
      damageTypes: ["Concussão"],
      properties: ["Retorno", "Arremesso (6/18)"],
      baseMastery: "Forma",
      weightKg: 2,
      costPo: 75,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "DES", "CAR"],
      dcAttrs: ["FOR", "DES", "CAR"],
      grau1AttackAttrs: ["DES"],
      flavor:
        "Disco côncavo de perfil aerodinâmico (+2 CA) — voa contornando coberturas, volta à mão do portador e explode em 1d12 nos acertos críticos pela Maestria Forma.",
      graus: {
        1: {
          title: "Grau I — Voo do Campeão (Incomum)",
          features: [
            {
              name: "Retorno Instantâneo",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Forma com o Escudo Aerodinâmico mesmo sem possuir Maestria em Armas (elevando o dado de dano para 1d12 em críticos!) e pode usar Força ou Destreza em seus ataques. Sempre que arremessar o escudo, ele retorna à sua mão ao final do ataque (acertando ou errando), mantendo seu +2 de CA ativo."
            },
            {
              name: "Quique Preciso",
              action: "Passiva",
              desc:
                "Seus arremessos ignoram Meia e Três-Quartos de Cobertura (propriedade Retorno) e seu dado de dano sobe para 1d6 (1d12 em críticos pela Maestria Forma)."
            }
          ]
        },
        2: {
          title: "Grau II — Três Trajetórias do Escudo Aerodinâmico (Rara)",
          features: [
            {
              name: "Curva Perfeita",
              action: "Passiva",
              desc:
                "O escudo obedece às leis da física apenas quando convém ao seu portador. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "aero_ricochete",
              name: "Campeão do Ricochete",
              subtitle: "Trespassar em cadeia, Crítico (combado com Forma!) e múltiplos alvos",
              extraMasteries: ["Trespassar", "Crítico"],
              chargeName: "Ricochetes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Salto em Cadeia",
                  action: "1 Carga (ao acertar arremesso)",
                  desc:
                    "Você desbloqueia as Maestrias Trespassar e Crítico (19–20, cumulativa — ativando 1d12 da Maestria Forma com frequência!). Ao acertar um inimigo com um arremesso, gaste 1 carga para causar +1d8 de Concussão extra e ricochetear o escudo em até 2 outros inimigos a até 6 metros entre si."
                }
              ],
              grau3Features: [
                {
                  name: "Embalo Aéreo",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar ou Salto em Cadeia, o escudo soma seu modificador de atributo completo ao dano de todos os alvos atingidos, e o alcance normal sobe para 9 metros (longo 27 m)."
                }
              ],
              grau4Features: [
                {
                  name: "Órbita Implacável",
                  action: "Passiva",
                  desc:
                    "O dano do Salto em Cadeia sobe para +2d8 no alvo principal, e em acertos críticos você adiciona +1d12 extra além da Maestria Forma."
                }
              ],
              grau5Features: [
                {
                  name: "Arremesso dos Cem Ricochetes",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o escudo em um trajeto fulminante que atinge até 6 inimigos à sua escolha em até 27 metros (ou quica 3 vezes em um único alvo isolado). Cada inimigo atingido faz TR de Destreza (CD da Relíquia), sofrendo 9d8 de Concussão e perdendo a Reação (metade em sucesso)."
                }
              ]
            },
            {
              id: "aero_protetor",
              name: "Escudo do Comandante",
              subtitle: "Defletir à distância, proteger aliados e Empurrar",
              extraMasteries: ["Defletir", "Empurrar"],
              overrideDcAttrs: ["CAR", "FOR", "DES"],
              chargeName: "Ordens",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Interceptação Aérea",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Defletir e Empurrar. Quando um aliado a até 9 metros for alvo de um ataque, gaste 1 carga como Reação para arremessar o escudo no trajeto: o aliado ganha +BP na CA contra aquele golpe e o escudo volta à sua mão."
                }
              ],
              grau3Features: [
                {
                  name: "Inspiração do Herói",
                  action: "Passiva",
                  desc:
                    "Sempre que você acertar um arremesso com o Escudo Aerodinâmico, o próximo ataque de um aliado contra o mesmo alvo antes do seu próximo turno recebe +1d4 de dano."
                }
              ],
              grau4Features: [
                {
                  name: "Guarda à Distância",
                  action: "Passiva",
                  desc:
                    "O alcance de Interceptação Aérea sobe para 15 metros e, se o golpe errar o aliado, o escudo acerta o atacante causando 2d8 + seu modificador."
                }
              ],
              grau5Features: [
                {
                  name: "Bandeira do Primeiro Campeão",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o escudo em um grande arco protetor de 9 metros ao seu redor. Inimigos na área fazem TR de Força (CD da Relíquia), sofrendo 8d10 de Concussão e sendo empurrados 4,5 metros. Todos os aliados na área ganham +2 na CA e Vantagem no próximo ataque até o início do seu próximo turno."
                }
              ]
            },
            {
              id: "aero_sonico",
              name: "Disco da Ressonância",
              subtitle: "Trovejante/Elétrico/Energia e ondas sônicas no impacto",
              elements: ["Trovejante", "Elétrico", "Energia"],
              grau2ElementDie: "1d4",
              grau3ElementDie: "1d6",
              chargeName: "Vibrações",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Impacto Sônico",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Escolha Trovejante, Elétrico ou Energia (+1d4 desse dano). Ao acertar um ataque (corpo a corpo ou arremesso), gaste 1 carga para detonar uma onda de 3 metros ao redor do alvo: +2d6 desse elemento no alvo e TR de Constituição (CD da Relíquia) para metade nos adjacentes."
                }
              ],
              grau3Features: [
                {
                  name: "Zumbido Hipersônico",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d6. Inimigos atingidos pelo Impacto Sônico perdem a Reação e têm Desvantagem em Concentração."
                }
              ],
              grau4Features: [
                {
                  name: "Ressonância Pura",
                  action: "Passiva",
                  desc:
                    "O dano do Impacto Sônico sobe para +3d6 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Supernova Cinética",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você arremessa o escudo sobrecarregado em um ponto a até 24 metros onde ele libera uma onda sônica de 6 metros de raio. Todos os inimigos fazem TR de Constituição (CD da Relíquia), sofrendo 9d8 do seu elemento e ficando Atordoados até o início do seu próximo turno em falha (metade e sem atordoar em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Escudo Aerodinâmico (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Escudo Aerodinâmico à sua mão com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Disco Implacável",
              action: "Passiva",
              desc:
                "Seus golpes com o Escudo Aerodinâmico ignoram resistência a dano físico e ao elemento da Trilha. Além disso, o dado base ofensivo sobe para 1d8 (e 1d12 em críticos pela Maestria Forma)."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Escudo Aerodinâmico (Lendária)",
          features: [
            {
              name: "Ápice do Campeão (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um arremesso com o Escudo Aerodinâmico, você soma seu modificador de ataque completo uma segunda vez ao dano, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    },

    /* ========================================================================
       6. ESCUDO DE DUAS MÃOS (Pág. 162: 1d4 Cortante • +3 CA • FOR 15 • Desv. •
          Duas Mãos, Cobertura Massiva • Empurrar • 20kg • 100po)
       ======================================================================== */
    {
      id: "escudo_duas_maos",
      name: "Escudo de Duas Mãos",
      group: "Escudos",
      itemKind: "shield",
      proficiency: "Escudo",
      combatMode: "Corpo a Corpo",
      spriteType: "shield_twohanded",
      acBonus: 3,
      strReq: 15,
      stealthDisadvantage: true,
      donTime: "1 Ação",
      doffTime: "1 Ação",
      damageDie: "1d4",
      damageTypes: ["Cortante"],
      properties: ["Duas Mãos", "Cobertura Massiva", "FOR 15", "Desv. Furtividade"],
      baseMastery: "Empurrar",
      weightKg: 20,
      costPo: 100,
      defaultMaterial: "ferro",
      evoAttrs: ["FOR", "CON"],
      dcAttrs: ["FOR", "CON"],
      flavor:
        "Uma barreira de ferro maciço equipada com lâminas e ganchos nas extremidades (+3 CA, 1d4 Cortante, 20 kg) — exige ambas as mãos, oferecendo cobertura de fortaleza e investidas cortantes implacáveis.",
      graus: {
        1: {
          title: "Grau I — Portão Lâmina (Incomum)",
          features: [
            {
              name: "Aríete Cortante",
              action: "Passiva",
              desc:
                "Você pode usar a Maestria Empurrar com o Escudo de Duas Mãos mesmo sem possuir Maestria em Armas (empurrando até 4,5 metros!). Seu dado de dano Cortante sobe para 1d8, e seus golpes causam o dobro do dano contra estruturas mundanas."
            },
            {
              name: "Muro Vivo",
              action: "Passiva",
              desc:
                "Quando você usar sua Reação para ativar Cobertura Massiva, você também concede Meia Cobertura a até 1 aliado Médio ou menor posicionado diretamente atrás de você."
            }
          ]
        },
        2: {
          title: "Grau II — Três Doutrinas do Escudo de Duas Mãos (Rara)",
          features: [
            {
              name: "A Melhor Defesa é um Muro Armado",
              action: "Passiva",
              desc:
                "Com lâminas nas pontas e 20 quilos de blindagem, a própria fortaleza avança sobre o inimigo. Escolha permanentemente uma das 3 Trilhas abaixo."
            }
          ],
          trilhas: [
            {
              id: "e2m_ariete",
              name: "Escudo do Titã Aríete",
              subtitle: "Derrubar, Trespassar e atropelamento devastador",
              extraMasteries: ["Derrubar", "Trespassar"],
              chargeName: "Aríetes",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Esmagamento Frontal",
                  action: "1 Carga (ao acertar)",
                  desc:
                    "Você desbloqueia as Maestrias Derrubar e Trespassar. Ao acertar um golpe com o Escudo de Duas Mãos, gaste 1 carga para causar +1d10 Cortante extra, empurrar o alvo 4,5 metros e forçar TR de Força (CD da Relíquia) ou ele cai Caído."
                }
              ],
              grau3Features: [
                {
                  name: "Impacto Duplo",
                  action: "Passiva",
                  desc:
                    "Ao ativar Trespassar com o Escudo de Duas Mãos, soma seu modificador de Força completo ao dano do segundo inimigo."
                }
              ],
              grau4Features: [
                {
                  name: "Muro em Movimento",
                  action: "Passiva",
                  desc:
                    "O dano de Esmagamento Frontal sobe para +2d10 Cortante. Se um inimigo empurrado colidir com uma parede ou outro inimigo, ambos sofrem +2d6 de Concussão."
                }
              ],
              grau5Features: [
                {
                  name: "Carga do Colosso Imparável",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você avança até 9 metros rasgando tudo à frente em uma faixa de 3 metros de largura (sem provocar Ataques de Oportunidade). Todos os inimigos atingidos fazem TR de Força (CD da Relíquia): em falha, sofrem 10d8 Cortante, caem Caídos e são arremessados 6 metros (metade em sucesso)."
                }
              ]
            },
            {
              id: "e2m_bastiao",
              name: "Portão Inquebrável",
              subtitle: "Aparar, Garantido e absorção de dano de grupo",
              extraMasteries: ["Aparar", "Garantido"],
              chargeName: "Muralhas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Defesa Absoluta",
                  action: "Reação (1 Carga)",
                  desc:
                    "Você desbloqueia as Maestrias Aparar e Garantido. Ao usar Aparar contra um ataque que atinja você ou um aliado adjacente, gaste 1 carga para somar +2d8 + seu modificador de Constituição à redução de dano."
                }
              ],
              grau3Features: [
                {
                  name: "Provocação do Bastião",
                  action: "Passiva",
                  desc:
                    "Inimigos a até 1,5 m de você que atacarem um aliado em vez de você têm Desvantagem na jogada de ataque."
                }
              ],
              grau4Features: [
                {
                  name: "Pele de Fortaleza",
                  action: "Passiva",
                  desc:
                    "A redução de dano de Defesa Absoluta sobe para +3d8 + Constituição, e você reduz todo dano Cortante, Perfurante e de Concussão não mágico sofrido em 3."
                }
              ],
              grau5Features: [
                {
                  name: "O Grande Portão Eterno",
                  action: "Ação Bônus (1x/Desc. Curto ou Longo)",
                  desc:
                    "Por 1 minuto, você se transforma em uma fortaleza lendária: ganha Pontos de Vida Temporários iguais a 5 × seu nível, resistência a todo dano físico e elemental, uma Reação extra por rodada exclusiva para Aparar, e imunidade a ser empurrado ou derrubado."
                }
              ]
            },
            {
              id: "e2m_espinhos",
              name: "Portão das Lâminas Ardentes",
              subtitle: "Sangramento e contra-dano automático de Fogo/Trovejante/Radiante",
              extraMasteries: ["Sangramento"],
              elements: ["Fogo", "Trovejante", "Radiante"],
              grau2ElementDie: "1d6",
              grau3ElementDie: "1d8",
              chargeName: "Lâminas",
              chargeMax: "BP",
              grau2Features: [
                {
                  name: "Pontas de Retaliação",
                  action: "1 Carga (ao acertar ou sofrer ataque)",
                  desc:
                    "Você desbloqueia a Maestria Sangramento e escolhe Fogo, Trovejante ou Radiante (+1d6 desse dano nos ataques). Quando um inimigo a 1,5 m acertar ou errar um ataque corpo a corpo em você, pode gastar 1 carga (sem gastar Reação, 1x/turno) para devolver 2d8 do seu elemento + empurrão de 3 m."
                }
              ],
              grau3Features: [
                {
                  name: "Borda Serrilhada",
                  action: "Passiva",
                  desc:
                    "O dano elemental passivo sobe para +1d8. Qualquer inimigo que iniciar o turno Agarrado por você ou acertar um ataque corpo a corpo em você sofre dano igual ao seu BP do seu elemento."
                }
              ],
              grau4Features: [
                {
                  name: "Forja Viva",
                  action: "Passiva",
                  desc:
                    "O contra-dano de Pontas de Retaliação sobe para 3d8 e ignora resistências ao elemento escolhido."
                }
              ],
              grau5Features: [
                {
                  name: "Erupção da Fortaleza",
                  action: "Ação (1x/Desc. Curto ou Longo)",
                  desc:
                    "Você crava o Escudo de Duas Mãos no chão liberando uma onda de lâminas e energia em uma Emanação de 6 metros. Todos os inimigos fazem TR de Destreza (CD da Relíquia), sofrendo 10d8 do seu elemento e ficando empurrados 4,5 metros (metade em sucesso)."
                }
              ]
            }
          ]
        },
        3: {
          title: "Grau III — Vínculo do Escudo de Duas Mãos (Muito Rara)",
          features: [
            {
              name: "Vínculo de Maestria",
              action: "Ação Bônus / Passiva",
              desc:
                "Você pode invocar o Escudo de Duas Mãos às suas mãos com uma Ação Bônus no mesmo plano, não pode ser desarmado enquanto consciente e recupera 1 carga da Trilha ao concluir um Descanso Curto."
            }
          ]
        },
        4: {
          title: "Grau IV — Relíquia Viva (Relíquia)",
          features: [
            {
              name: "Porta Inquebrável",
              action: "Passiva",
              desc:
                "Seus golpes com o Escudo de Duas Mãos ignoram resistência a dano Cortante e ao elemento da Trilha. Além disso, o dado base ofensivo sobe para 1d10."
            }
          ]
        },
        5: {
          title: "Grau V — Dádiva Épica do Escudo de Duas Mãos (Lendária)",
          features: [
            {
              name: "Ápice do Guardião Titânico (+1 até 30)",
              action: "Passiva",
              desc:
                "O aumento de atributo deste Grau pode ultrapassar 20 (até 30). Uma vez por turno, ao acertar um golpe com o Escudo de Duas Mãos, você soma seu modificador de Constituição ao dano como impacto adicional, e desbloqueia a Técnica Suprema."
            }
          ]
        }
      }
    }
  ]);
})(window);
