/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 79: 25 MODIFICAÇÕES & MOTOR PDE (NPC)
   Arquivo: data/oficina/modificacoes.js
   Dependências opcionais (lidas dinamicamente):
     - data/oficina/registro-oficina.js (LIVRO_ALMA_OFICINA_DATA)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS)
   Conteúdo:
     - Todas as 25 Modificações de Armas do Guia (exclusivas da Oficina NPC)
     - Validador `checkCompatibility(modId, weapon, appliedMods)` compatível
       com a Oficina NPC v3.0 (Armas, Escudos, Armaduras e Focos)
     - Escalonamento de dado de dano (1 → 1d4 → 1d6 → 1d8 → 1d10 → 1d12/2d6)
     - Resolução de propriedades, peso, Maestrias, PDE e orçamentos NPC
     - Exportação dupla (`GRIMORIO_MODS` e `GRIMORIO_MODIFICACOES`)
   ============================================================================ */

(function (global) {
  "use strict";

  const DIE_STEPS = ["1", "1d4", "1d6", "1d8", "1d10", "1d12"];

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function hasProp(propsList, propName) {
    const target = norm(propName).replace(/-/g, " ");
    return (propsList || []).some((p) => {
      const cleaned = norm(String(p).replace(/\(.*?\)/g, "")).replace(/-/g, " ");
      if (cleaned === target) return true;
      if (target === "duplo" && cleaned === "dupla") return true;
      return false;
    });
  }

  function stepDamageDie(dieStr, steps) {
    if (!dieStr || !steps) return dieStr;
    const raw = String(dieStr).trim().toLowerCase();
    if (raw === "2d6" || raw === "1d12" || raw === "especial" || raw === "corporal") {
      return dieStr;
    }
    const idx = DIE_STEPS.indexOf(raw);
    if (idx === -1) return dieStr;
    const nextIdx = Math.max(0, Math.min(DIE_STEPS.length - 1, idx + steps));
    return DIE_STEPS[nextIdx];
  }

  function getEffectiveProperties(weapon, appliedMods) {
    const base = Array.isArray(weapon && weapon.properties) ? weapon.properties.slice() : [];
    const mods = Array.isArray(appliedMods) ? appliedMods : [];

    mods.forEach((m) => {
      const id = typeof m === "string" ? m : (m && m.id);
      if (id === "tensao" && !hasProp(base, "Tensão")) base.push("Tensão");
      if (id === "espaco" && !hasProp(base, "Espaço")) base.push("Espaço");
      if (id === "retorno" && !hasProp(base, "Retorno")) base.push("Retorno");
      if (id === "rajada") {
        if (!hasProp(base, "Rajada")) base.push("Rajada");
        if (!hasProp(base, "Emperrado")) base.push("Emperrado");
      }
      if (id === "arremesso" && !hasProp(base, "Arremesso")) base.push("Arremesso (6/18)");
      if (id === "alcance" && !hasProp(base, "Alcance")) base.push("Alcance");
      if (id === "flexivel" && !hasProp(base, "Flexível")) base.push("Flexível");
      if (id === "montaria" && !hasProp(base, "Montaria")) base.push("Montaria");
      if (id === "arma_gemea") {
        if (!hasProp(base, "Duas Mãos")) base.push("Duas Mãos");
        if (!hasProp(base, "Duplo")) base.push("Duplo");
      }
    });

    return base;
  }

  function isMeleeWeapon(weapon) {
    if (!weapon) return false;
    return weapon.category === "Corpo a Corpo" ||
      ["Corporais", "Sutis", "Espadas", "Haste", "Outras"].includes(weapon.group) ||
      (weapon.group === "Colossais" && !hasProp(weapon.properties, "Munição") && !hasProp(weapon.properties, "Arremesso"));
  }

  function isRangedCapable(weapon, effProps) {
    if (!weapon) return false;
    return weapon.category === "Distância" ||
      hasProp(effProps, "Munição") ||
      hasProp(effProps, "Arremesso");
  }

  function isCrossbow(weapon) {
    return Boolean(weapon && norm(weapon.name).includes("besta"));
  }

  /* --------------------------------------------------------------------------
     1. CATÁLOGO COMPLETO DAS 25 MODIFICAÇÕES (EXCLUSIVO OFICINA NPC)
     -------------------------------------------------------------------------- */
  const LIST = [
    {
      id: "dano_extra",
      name: "Dano Extra",
      category: "Combate",
      costPo: 10,
      allowMultiple: false,
      optionType: "dmgType",
      optionLabel: "Tipo de dano adicional",
      options: ["Cortante", "Perfurante", "Concussão"],
      compatLabel: "Armas corpo a corpo ou de arremesso",
      description: "O ferreiro adiciona elementos à arma (como ponta no nunchaku, espinhos na clava ou fio cortante na rapieira) para ampliar sua versatilidade.",
      effect: "Sua arma passa a ter a opção de causar um tipo de dano físico adicional (Cortante, Perfurante ou Concussão), escolhido ao aplicar a modificação. Ao atacar, você escolhe entre o tipo original ou o adicional. Máximo de 1 vez por arma.",
      checkCompat: (w, effProps) => {
        if (isMeleeWeapon(w) || hasProp(effProps, "Arremesso")) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige arma corpo a corpo ou com propriedade Arremesso." };
      }
    },
    {
      id: "estrutura_leve",
      name: "Estrutura Leve",
      category: "Estrutural",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer item",
      description: "O ferreiro redesenha a estrutura do item com técnicas de balanceamento e alívio de massa sem comprometer a resistência.",
      effect: "O peso total do item é reduzido em 25%.",
      checkCompat: () => ({ ok: true, reason: "" })
    },
    {
      id: "estrutura_ocultavel",
      name: "Estrutura Ocultável",
      category: "Estrutural",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer item sem a propriedade Pesada",
      description: "O ferreiro adapta a arma com perfis discretos ou mecanismos dobráveis para ocultação sob roupas.",
      effect: "Você tem Vantagem em testes de Destreza (Furtividade) feitos para esconder a arma em sua pessoa, e não precisa rolar teste caso não seja revistado fisicamente.",
      checkCompat: (w, effProps) => {
        if (!hasProp(effProps, "Pesada")) return { ok: true, reason: "" };
        return { ok: false, reason: "Incompatível com armas que possuem a propriedade Pesada." };
      }
    },
    {
      id: "camara_expandida",
      name: "Câmara Expandida",
      category: "Combate",
      costPo: 25,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas com a propriedade Ignição",
      description: "O ferreiro reforça e amplia a câmara de combustão da arma de fogo, permitindo cargas mais intensas de pólvora.",
      effect: "O dano da arma aumenta em +1d10, eleva em +3 o valor necessário para ativar Emperrado e empurra o usuário 1,5 metros para trás se ele for Pequeno ou menor (anulado por Coronha Reforçada).",
      checkCompat: (w, effProps) => {
        if (hasProp(effProps, "Ignição")) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige uma arma de fogo com a propriedade Ignição." };
      }
    },
    {
      id: "suporte_baioneta",
      name: "Suporte para Baioneta",
      category: "Combate",
      costPo: 10,
      allowMultiple: false,
      optionType: "bayonet",
      optionLabel: "Arma Sutil acoplada",
      options: ["Adaga (1d4 Perfurante)", "Punhal (1d4 Perfurante)", "Kunai (1d4 Perfurante)", "Adaga Kris (1d4 Perfurante)", "Sai (1d4 Perfurante)"],
      compatLabel: "Armas com a propriedade Munição ou focos de conjuração",
      description: "Instala um encaixe frontal que permite acoplar uma arma da categoria Sutis como baioneta para defesa a curta distância.",
      effect: "Permite acoplar qualquer arma Sutil na baioneta e alternar livremente entre ataques à distância e corpo a corpo no combate (usando ataques separados em seu turno).",
      checkCompat: (w, effProps) => {
        if (hasProp(effProps, "Munição")) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige arma com a propriedade Munição." };
      }
    },
    {
      id: "protese",
      name: "Prótese",
      category: "Estrutural",
      costPo: 5,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer item que não seja de Duas Mãos",
      description: "Adapta o item com encaixes, cintas e travas de fixação diretamente em um membro amputado ou inutilizado.",
      effect: "Enquanto acoplada, pode ser usada normalmente por esse membro e ninguém pode desarmá-la. Uma criatura disposta acopla/remove/troca como Ação Bônus; você mesmo gasta 1 Ação (com mão livre).",
      checkCompat: (w, effProps) => {
        if (!hasProp(effProps, "Duas Mãos")) return { ok: true, reason: "" };
        return { ok: false, reason: "Incompatível com armas de Duas Mãos." };
      }
    },
    {
      id: "amalgama",
      name: "Amálgama",
      category: "Híbrida",
      costPo: 5,
      allowMultiple: false,
      optionType: "text",
      optionLabel: "Segunda arma / forma acoplada",
      defaultOption: "Besta de Mão",
      compatLabel: "Qualquer item aprovado pelo Mestre (5 po em cada item)",
      description: "Forjamento complexo que funde duas armas em um único item híbrido transformável (ex.: Machado-Besta ou Alaúde-Arco).",
      effect: "Os itens se tornam um item híbrido mantendo o peso do mais pesado. No início do turno, use uma Ação Livre (1×/rodada) para alternar entre as formas. Cada forma continua contando separadamente para a regra de Materiais.",
      checkCompat: () => ({ ok: true, reason: "" })
    },
    {
      id: "desacoplamento",
      name: "Desacoplamento",
      category: "Híbrida",
      costPo: 5,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Arma com propriedade Duplo ou modificação Amálgama (5 po em cada)",
      description: "Adiciona travas rápidas que permitem separar uma arma dupla ou híbrida em dois itens independentes.",
      effect: "No início do turno, use uma Ação Livre (1×/rodada) para separar o item 'dois em um' em dois itens individuais (permitindo emprestar uma parte ou distribuir peso).",
      checkCompat: (w, effProps, appliedMods) => {
        const hasAmalgama = (appliedMods || []).some((m) => (m.id || m) === "amalgama");
        if (hasProp(effProps, "Duplo") || hasAmalgama) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige propriedade Duplo ou a modificação Amálgama." };
      }
    },
    {
      id: "arma_gemea",
      name: "Arma Gêmea",
      category: "Híbrida",
      costPo: 5,
      allowMultiple: false,
      optionType: "mastery",
      optionLabel: "Maestria enquanto acoplada",
      compatLabel: "Armas corpo a corpo com a propriedade Leve (5 po em cada)",
      description: "Cria um conector de cabo para unir duas armas leves em uma arma dupla de duas mãos (já inclui Desacoplamento).",
      effect: "No início do turno, use uma Ação Livre (1×/rodada) para unir duas armas leves em uma arma com Duas Mãos e Duplo. Enquanto acoplada, substitui as maestrias originais pela Maestria escolhida nesta modificação.",
      checkCompat: (w, effProps) => {
        if (isMeleeWeapon(w) && hasProp(effProps, "Leve")) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige arma corpo a corpo com a propriedade Leve." };
      }
    },
    {
      id: "usuario_preferido",
      name: "Usuário Preferido",
      category: "Estrutural",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer item",
      description: "Adapta a empunhadura, balanço ou trava secreta exclusivamente ao estilo de manuseio do dono.",
      effect: "Qualquer outra criatura que tentar empunhar a arma sem conhecer seu segredo não pode usá-la com proficiência, mesmo possuindo proficiência normalmente naquele tipo de arma.",
      checkCompat: () => ({ ok: true, reason: "" })
    },
    {
      id: "compartimento_secreto",
      name: "Compartimento Secreto",
      category: "Estrutural",
      costPo: 5,
      allowMultiple: true,
      optionType: "text",
      optionLabel: "Item guardado (opcional)",
      defaultOption: "Frasco de Veneno / Chave",
      compatLabel: "Qualquer item grande o suficiente (pode aplicar múltiplos)",
      description: "Esculpe um compartimento oculto no cabo, pomo ou coronha para armazenar um objeto pequeno.",
      effect: "Guarda 1 item pequeno proporcional ao tamanho da arma. Retirar o item é uma Ação Livre; guardá-lo exige uma Ação.",
      checkCompat: () => ({ ok: true, reason: "" })
    },
    {
      id: "suporte_carregador",
      name: "Suporte para Carregador de Munição",
      category: "Combate",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Bestas",
      description: "Instala um trilho superior na besta que aceita Carregadores de Munição (5 po, 10 virotes cada).",
      effect: "Permite acoplar um Carregador de Munição (10 virotes). Enquanto o carregador tiver munição, você ignora a propriedade Recarga da sua besta.",
      checkCompat: (w) => {
        if (isCrossbow(w)) return { ok: true, reason: "" };
        return { ok: false, reason: "Compatível exclusivamente com Bestas." };
      }
    },
    {
      id: "coronha_reforcada",
      name: "Coronha Reforçada",
      category: "Combate",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas com as propriedades Ignição ou Recarga",
      description: "Adiciona reforços estruturais e amortecimento na coronha para absorver completamente o coice do disparo.",
      effect: "Ignora qualquer deslocamento involuntário causado pelo recuo do seu próprio disparo (como Pólvora Potente ou Câmara Expandida).",
      checkCompat: (w, effProps) => {
        if (hasProp(effProps, "Ignição") || hasProp(effProps, "Recarga")) return { ok: true, reason: "" };
        return { ok: false, reason: "Exige propriedade Ignição ou Recarga." };
      }
    },
    {
      id: "ferramenta_integrada",
      name: "Ferramenta Integrada",
      category: "Estrutural",
      costPo: 5,
      allowMultiple: false,
      optionType: "text",
      optionLabel: "Ferramenta integrada",
      defaultOption: "Pé de cabra / Gancho",
      compatLabel: "Qualquer arma corpo a corpo",
      description: "Adapta parte da arma para servir como ferramenta de trabalho bruto (alavanca, gancho, martelo, cinzel ou serra leve).",
      effect: "A arma pode ser utilizada como a ferramenta escolhida no momento da modificação.",
      checkCompat: (w) => {
        if (isMeleeWeapon(w)) return { ok: true, reason: "" };
        return { ok: false, reason: "Compatível apenas com armas corpo a corpo." };
      }
    },
    {
      id: "remocao_maestria",
      name: "Remoção de Maestria",
      category: "Maestria",
      costPo: 0,
      allowMultiple: false,
      optionType: "remocaoMode",
      optionLabel: "Benefício escolhido",
      options: [
        { value: "cost", label: "Reduzir PDE base em −30 po (mín. 1 po)" },
        { value: "dice", label: "Subir dado de dano em +1 passo (bloqueia Maestrias)" }
      ],
      compatLabel: "Qualquer arma que possua Maestria (Sem custo em po)",
      description: "O ferreiro remove contrapesos, ganchos ou entalhes de técnica; ele fica com o material removido, tornando o serviço gratuito.",
      effect: "A arma perde sua Maestria. Escolha um efeito: (1) Reduzir o valor-base (PDE) em 30 po (mínimo 1 po); OU (2) Aumentar o dado de dano em um passo (1 → d4 → d6 → d8 → d10 → d12/2d6), impedindo a arma de receber qualquer efeito de Maestria.",
      checkCompat: (w, effProps, appliedMods) => {
        const hasExtra = (appliedMods || []).some((m) => (m.id || m) === "maestria_adicional");
        if (!w || !w.baseMastery) return { ok: false, reason: "Esta arma não possui Maestria base." };
        if (hasExtra) return { ok: false, reason: "Conflita com Maestria Adicional." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "maestria_adicional",
      name: "Maestria Adicional",
      category: "Maestria",
      costPo: 35,
      allowMultiple: false,
      optionType: "mastery",
      optionLabel: "Segunda Maestria",
      compatLabel: "Qualquer arma ou escudo (máximo de 2 Maestrias)",
      description: "O ferreiro acrescenta uma segunda configuração de equilíbrio, fio ou mecanismo à arma para suportar uma técnica adicional.",
      effect: "Escolha uma Maestria diferente da que a arma já possui. A arma passa a possuir duas Maestrias simultaneamente (teto de 2).",
      checkCompat: (w, effProps, appliedMods) => {
        const rem = (appliedMods || []).find((m) => (m.id || m) === "remocao_maestria");
        if (rem && (rem.choice === "dice" || rem.option === "dado")) {
          return { ok: false, reason: "Armas com Remoção de Maestria (+1 passo de dado) não podem receber Maestrias." };
        }
        return { ok: true, reason: "" };
      }
    },
    {
      id: "maestria_reconfigurada",
      name: "Maestria Reconfigurada",
      category: "Maestria",
      costPo: 5,
      allowMultiple: false,
      optionType: "mastery",
      optionLabel: "Nova Maestria (substitui a original)",
      compatLabel: "Qualquer arma ou escudo que possua uma Maestria",
      description: "O ferreiro altera o equilíbrio, empunhadura ou pontos de impacto para adequar a arma a outra técnica de combate.",
      effect: "Substitui a Maestria base do item por outra Maestria à sua escolha.",
      checkCompat: (w, effProps, appliedMods) => {
        const rem = (appliedMods || []).find((m) => (m.id || m) === "remocao_maestria");
        if (!w || !w.baseMastery || rem) {
          return { ok: false, reason: "A arma precisa possuir uma Maestria ativa para reconfigurar." };
        }
        return { ok: true, reason: "" };
      }
    },
    {
      id: "tensao",
      name: "Tensão",
      category: "Propriedade",
      costPo: 5,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer arma capaz de realizar ataques à distância",
      description: "Adapta a estrutura de disparo ou lançamento para aceitar tanto a força física quanto a precisão do portador.",
      effect: "A arma recebe a propriedade Tensão (pode usar FOR ou DES em ataques à distância).",
      checkCompat: (w, effProps) => {
        if (!isRangedCapable(w, effProps)) return { ok: false, reason: "Exige arma capaz de ataques à distância (Munição ou Arremesso)." };
        if (hasProp(effProps, "Tensão")) return { ok: false, reason: "A arma já possui a propriedade Tensão." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "espaco",
      name: "Espaço",
      category: "Propriedade",
      costPo: 20,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas com a propriedade Alcance",
      description: "Alongamento e balanceamento de ponta para golpes devastadores a média distância, dificultando combate colado.",
      effect: "A arma recebe a propriedade Espaço (Desvantagem contra alvos adjacentes sem espaço mínimo) e aumenta o dado de dano da arma em um passo (1 → d4 → d6 → d8 → d10 → d12/2d6).",
      checkCompat: (w, effProps) => {
        if (!hasProp(effProps, "Alcance")) return { ok: false, reason: "Exige arma com a propriedade Alcance." };
        if (hasProp(effProps, "Espaço")) return { ok: false, reason: "A arma já possui a propriedade Espaço." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "retorno",
      name: "Retorno",
      category: "Propriedade",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas com a propriedade Arremesso",
      description: "Perfil aerodinâmico e distribuição de massa que faz a arma descrever curvas e retornar após um arremesso errado.",
      effect: "A arma recebe a propriedade Retorno (volta à mão ao fim do turno se errar e ignora Meia e Três-Quartos de Cobertura).",
      checkCompat: (w, effProps) => {
        if (!hasProp(effProps, "Arremesso")) return { ok: false, reason: "Exige arma com a propriedade Arremesso." };
        if (hasProp(effProps, "Retorno")) return { ok: false, reason: "A arma já possui a propriedade Retorno." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "rajada",
      name: "Rajada",
      category: "Propriedade",
      costPo: 35,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas com a propriedade Munição",
      description: "Instala mecanismo de disparo contínuo para liberar múltiplos projéteis em sequência, sacrificando estabilidade.",
      effect: "A arma recebe a propriedade Rajada (e Emperrado com trava em 10−; +3 disparos extras ao final dos ataques normais, subindo +2 na trava por disparo).",
      checkCompat: (w, effProps) => {
        if (!hasProp(effProps, "Munição")) return { ok: false, reason: "Exige arma com a propriedade Munição." };
        if (hasProp(effProps, "Rajada")) return { ok: false, reason: "A arma já possui a propriedade Rajada." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "arremesso",
      name: "Arremesso",
      category: "Propriedade",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer arma (sem Arremesso)",
      description: "Ajusta o centro de gravidade da arma para permitir lançá-la sem comprometer o uso corpo a corpo.",
      effect: "A arma recebe a propriedade Arremesso (distância 6/18 m).",
      checkCompat: (w, effProps) => {
        if (hasProp(effProps, "Arremesso")) return { ok: false, reason: "A arma já possui a propriedade Arremesso." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "alcance",
      name: "Alcance",
      category: "Propriedade",
      costPo: 20,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas corpo a corpo (sem Alcance)",
      description: "Aumenta o comprimento útil da haste ou estende a empunhadura para golpear inimigos mais distantes.",
      effect: "A arma recebe a propriedade Alcance (+1,5 m no alcance corpo a corpo e Ataques de Oportunidade).",
      checkCompat: (w, effProps) => {
        if (!isMeleeWeapon(w)) return { ok: false, reason: "Compatível apenas com armas corpo a corpo." };
        if (hasProp(effProps, "Alcance")) return { ok: false, reason: "A arma já possui a propriedade Alcance." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "flexivel",
      name: "Flexível",
      category: "Propriedade",
      costPo: 5,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Qualquer arma corpo a corpo (sem Flexível)",
      description: "Substitui parte da estrutura rígida por correntes, cabos ou segmentos articulados capazes de curvar no golpe.",
      effect: "A arma recebe a propriedade Flexível.",
      checkCompat: (w, effProps) => {
        if (!isMeleeWeapon(w)) return { ok: false, reason: "Compatível apenas com armas corpo a corpo." };
        if (hasProp(effProps, "Flexível")) return { ok: false, reason: "A arma já possui a propriedade Flexível." };
        return { ok: true, reason: "" };
      }
    },
    {
      id: "montaria",
      name: "Montaria",
      category: "Propriedade",
      costPo: 10,
      allowMultiple: false,
      optionType: null,
      compatLabel: "Armas corpo a corpo com a propriedade Duas Mãos",
      description: "Reposiciona o contrapeso e o apoio de braço para permitir sustentar uma arma pesada com 1 mão sobre montaria.",
      effect: "A arma recebe a propriedade Montaria (pode ser empunhada com 1 mão enquanto montado).",
      checkCompat: (w, effProps) => {
        if (!isMeleeWeapon(w) || !hasProp(effProps, "Duas Mãos")) {
          return { ok: false, reason: "Exige arma corpo a corpo com a propriedade Duas Mãos." };
        }
        if (hasProp(effProps, "Montaria")) return { ok: false, reason: "A arma já possui a propriedade Montaria." };
        return { ok: true, reason: "" };
      }
    }
  ];

  const BY_ID = {};
  LIST.forEach((m) => { BY_ID[m.id] = m; });

  function getAll()     { return LIST.slice(); }
  function getById(id)  { return BY_ID[id] || null; }

  function checkCompatibility(modId, weapon, appliedMods) {
    const def = BY_ID[modId];
    if (!def) return { ok: false, reason: "Modificação não encontrada." };
    if (!weapon) return { ok: false, reason: "Equipamento inválido." };

    const mods = Array.isArray(appliedMods) ? appliedMods : [];
    const alreadyHas = mods.some((m) => (m && (m.id || m)) === modId);
    if (alreadyHas && !def.allowMultiple) {
      return { ok: false, reason: "Esta modificação já está aplicada neste equipamento." };
    }

    const effProps = getEffectiveProperties(weapon, mods);
    return typeof def.checkCompat === "function"
      ? def.checkCompat(weapon, effProps, mods)
      : { ok: true, reason: "" };
  }

  /* --------------------------------------------------------------------------
     2. RESOLUÇÃO DE ESTATÍSTICAS MODIFICADAS (DANO, MAESTRIAS & PESO)
     -------------------------------------------------------------------------- */
  function getEffectiveDamageDie(weapon, appliedMods, twoHanded) {
    if (!weapon) return "1d4";
    const mods = Array.isArray(appliedMods) ? appliedMods : [];
    const baseDie = (twoHanded && weapon.versatileDie) ? weapon.versatileDie : (weapon.damageDie || weapon.dmg || "1d4");
    let steps = 0;

    mods.forEach((m) => {
      const id = m && (m.id || m);
      if (id === "espaco") steps += 1;
      if (id === "remocao_maestria" && (m.choice === "dice" || m.option === "dado")) steps += 1;
    });

    return stepDamageDie(baseDie, steps);
  }

  function getEffectiveMasteries(weapon, appliedMods, extraMasteries) {
    const mods = Array.isArray(appliedMods) ? appliedMods : [];
    const rem = mods.find((m) => (m && (m.id || m)) === "remocao_maestria");
    if (rem && (rem.choice === "dice" || rem.option === "dado")) {
      return [];
    }

    let list = [];
    if (!rem && weapon && weapon.baseMastery) {
      list.push(weapon.baseMastery);
    }

    const reconf = mods.find((m) => (m && (m.id || m)) === "maestria_reconfigurada");
    const reconfVal = reconf && (reconf.newMastery || reconf.mastery || reconf.option);
    if (reconfVal && list.length > 0) {
      list[0] = reconfVal;
    }

    const add = mods.find((m) => (m && (m.id || m)) === "maestria_adicional");
    const addVal = add && (add.mastery || add.option);
    if (addVal && !list.includes(addVal)) {
      list.push(addVal);
    }

    const gemea = mods.find((m) => (m && (m.id || m)) === "arma_gemea");
    const gemeaVal = gemea && (gemea.mastery || gemea.option);
    if (gemeaVal && gemea.coupled !== false) {
      list = [gemeaVal];
    }

    (extraMasteries || []).forEach((em) => {
      if (em && !list.includes(em)) list.push(em);
    });

    return list;
  }

  function getEffectiveWeight(weapon, appliedMods, materialWeightFactor) {
    let w = Number((weapon && weapon.weightKg) || 0);
    const mods = Array.isArray(appliedMods) ? appliedMods : [];
    if (mods.some((m) => (m && (m.id || m)) === "estrutura_leve")) {
      w = w * 0.75;
    }
    if (typeof materialWeightFactor === "number" && materialWeightFactor > 0) {
      if (materialWeightFactor === 0.5) {
        w = w >= 2 ? Math.floor(w * 0.5) : Math.round(w * 5) / 10;
      } else {
        w = w * materialWeightFactor;
      }
    }
    return Math.round(w * 100) / 100;
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DE PDE, ORÇAMENTO & TEMPO DE FORJA (EXCLUSIVO OFICINA NPC)
     -------------------------------------------------------------------------- */
  function calculateEffectivePDE(weapon, appliedMods, singleEndDuplo) {
    let pde = Number((weapon && (weapon.costPo != null ? weapon.costPo : weapon.pricePo)) || 1);
    const mods = Array.isArray(appliedMods) ? appliedMods : [];

    mods.forEach((m) => {
      const def = BY_ID[m && (m.id || m)];
      if (!def) return;
      pde += def.costPo;
      if (def.id === "remocao_maestria" && (m.choice === "cost" || m.option === "desconto")) {
        pde -= 30;
      }
    });

    pde = Math.max(1, pde);

    const effProps = getEffectiveProperties(weapon, mods);
    if (singleEndDuplo && hasProp(effProps, "Duplo")) {
      pde = Math.max(1, Math.round((pde / 2) * 100) / 100);
    }
    return pde;
  }

  function getMaterialsTotalMultiplier(materials) {
    if (!Array.isArray(materials) || materials.length === 0) return 1;
    return materials.reduce((acc, mat) => acc + Number((mat && mat.costMult) || 1), 0);
  }

  function calculateWeaponTotalValue(weapon, appliedMods, materials, singleEndDuplo) {
    const pde = calculateEffectivePDE(weapon, appliedMods, singleEndDuplo);
    const mult = getMaterialsTotalMultiplier(materials);
    return Math.round(pde * mult);
  }

  function computeForgeHours(materials, effProps) {
    const table = (global.GRIMORIO_REGRAS && global.GRIMORIO_REGRAS.CRAFT_TIME_TABLE) || {
      D: 24, C: 24, B: 48, A: 96, S: 192
    };
    const mats = Array.isArray(materials) && materials.length ? materials : [{ tier: "C" }];
    let total = mats.reduce((sum, m) => sum + (table[(m && m.tier) || "C"] || 24), 0);

    if (hasProp(effProps, "Leve")) total = Math.max(8, total - 8);
    if (hasProp(effProps, "Pesada")) total += 8;

    return total;
  }

  function calculateOrderQuote(params) {
    const p = params || {};
    const weapon = p.weapon;
    const currentMods = Array.isArray(p.currentMods) ? p.currentMods : [];
    const currentMaterials = Array.isArray(p.currentMaterials) ? p.currentMaterials : [];
    const effProps = getEffectiveProperties(weapon, currentMods);
    const pdeAtual = calculateEffectivePDE(weapon, currentMods, Boolean(p.singleEndDuplo));
    const multAtual = getMaterialsTotalMultiplier(currentMaterials);
    const valorAtual = Math.round(pdeAtual * multAtual);

    let baseCost = 0;
    let formulaText = "";
    let hours = 8;

    if ((p.serviceType === "forjar_material" || p.serviceType === "fundir_material") && p.targetMaterial) {
      baseCost = Math.round(pdeAtual * p.targetMaterial.costMult);
      formulaText = `${p.serviceType === "fundir_material" ? "Junção: " : ""}${pdeAtual} po (PDE) × ${p.targetMaterial.costMult} (${p.targetMaterial.name})`;
      if (p.playerSupplied) {
        baseCost = Math.ceil(baseCost * 0.5);
        formulaText += " × 50% (matéria-prima fornecida)";
      }
      hours = computeForgeHours([p.targetMaterial], effProps);
    } else if (p.serviceType === "aplicar_mod" && p.targetMod) {
      const modCost = Number(p.targetMod.costPo || 0);
      if (modCost === 0) {
        baseCost = 0;
        formulaText = "Sem custo (o ferreiro fica com o material removido)";
      } else {
        baseCost = Math.round(modCost * multAtual);
        formulaText = `${modCost} po (${p.targetMod.name}) × ${multAtual} (Multiplicador Material atual)`;
        if (p.playerSupplied) {
          baseCost = Math.ceil(baseCost * 0.5);
          formulaText += " × 50% (material fornecido)";
        }
      }
      hours = Math.max(8, Math.round(computeForgeHours(currentMaterials.slice(0, 1), effProps) / 2));
    } else if (p.serviceType === "encantar" && p.targetEnchant) {
      baseCost = Number(p.targetEnchant.costPo || 0);
      formulaText = `Reagentes e ritual de encantamento (${p.targetEnchant.name})`;
      hours = Number(p.targetEnchant.hours || 24);
    } else if (p.serviceType === "reparar") {
      baseCost = Math.max(1, Math.ceil(valorAtual * 0.5));
      formulaText = `50% do valor total do item (${valorAtual} po)`;
      hours = 8;
    }

    const finalCost = Math.max(0, Math.round(baseCost * Number(p.npcFeeMult || 1)));
    let finalHours = hours;
    if (p.helper) finalHours = Math.max(4, Math.ceil(finalHours / 2));
    if (p.haste) finalHours = Math.max(4, Math.ceil(finalHours / 2));

    return {
      pdeAtual,
      multAtual,
      valorAtual,
      baseCost,
      finalCost,
      formulaText,
      hours: finalHours,
      days: Math.round((finalHours / 8) * 10) / 10,
      hastePenalty: p.haste ? -1 : 0,
      targetModOption: p.targetModOption || null
    };
  }

  /* --------------------------------------------------------------------------
     EXPORTAÇÃO DUPLA (`GRIMORIO_MODS` & `GRIMORIO_MODIFICACOES`)
     -------------------------------------------------------------------------- */
  const API = {
    LIST,
    BY_ID,
    DIE_STEPS,
    exclusiveNpcWorkshop: true,
    getAll,
    getById,
    hasProp,
    stepDamageDie,
    checkCompatibility,
    getEffectiveProperties,
    getEffectiveDamageDie,
    getEffectiveMasteries,
    getEffectiveWeight,
    calculateEffectivePDE,
    getMaterialsTotalMultiplier,
    calculateWeaponTotalValue,
    calculateOrderQuote,
    computeForgeHours
  };

  global.GRIMORIO_MODS = API;
  global.GRIMORIO_MODIFICACOES = API;
})(window);
