/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 2, ENTREGA 25: TALENTOS DE ORIGEM (14)
   Arquivo: data/talentos/origem.js
   Dependência: data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Conteúdo: 10 Talentos de Origem (PHB 2024) + 4 do Guia da Campanha
             (Iniciado em Runomancia removido conforme decisão do Mestre).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_TALENTOS || typeof global.LIVRO_ALMA_TALENTOS.registerFeatPack !== "function") {
    console.error("LIVRO_ALMA_TALENTOS não encontrado. Carregue registro-talentos.js antes de origem.js.");
    return;
  }

  global.LIVRO_ALMA_TALENTOS.registerFeatPack("Talentos de Origem (14)", [
    {
      id: "alerta", name: "Alerta", enName: "Alert", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_alerta" }, asiChoices: null, repeatable: false,
      summary: "Soma seu Bônus de Proficiência na Iniciativa e pode trocar de Iniciativa com um aliado.",
      benefits: [
        "Proficiência na Iniciativa: soma seu BP nas rolagens de Iniciativa.",
        "Troca de Iniciativa: logo após rolar Iniciativa, pode trocar sua posição com 1 aliado voluntário (se nenhum estiver Incapacitado)."
      ],
      mechanical: { initAddBP: true }
    },
    {
      id: "artifice_habilidoso", name: "Artífice Habilidoso", enName: "Crafter", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_artifice_habilidoso" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em 3 Ferramentas de Artesão, 20% de desconto em itens não mágicos e criação rápida.",
      benefits: [
        "Ganha proficiência em 3 Ferramentas de Artesão à escolha.",
        "Desconto de 20% ao comprar itens não mágicos.",
        "Criação Rápida: após Descanso Longo, cria 1 item simples (corda, tocha, pá, escada, etc.) que dura até o próximo Descanso Longo."
      ],
      mechanical: { grantToolChoices: { count: 3, category: "Artesão" }, nonMagicDiscountPct: 20 }
    },
    {
      id: "atacante_selvagem", name: "Atacante Selvagem", enName: "Savage Attacker", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_atacante_selvagem" }, asiChoices: null, repeatable: false,
      summary: "1×/turno ao acertar com arma, rola os dados de dano da arma duas vezes e escolhe o maior.",
      benefits: [
        "Uma vez por turno, ao acertar um alvo com uma arma, você pode rolar os dados de dano da arma duas vezes e usar qualquer um dos resultados."
      ]
    },
    {
      id: "brigao_de_taverna", name: "Brigão de Taverna", enName: "Tavern Brawler", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_brigao_de_taverna" }, asiChoices: null, repeatable: false,
      summary: "Ataque Desarmado vira 1d4 + FOR, rerrola 1s, empurra 1,5 m e dá proficiência em armas improvisadas.",
      benefits: [
        "Ataque Desarmado Aprimorado: causa 1d4 + FOR de dano de Concussão.",
        "Rerrolagens de Dano: ao rolar 1 no dado de dano desarmado, rerrola o dado.",
        "Armas Improvisadas: você tem proficiência com armas improvisadas.",
        "Empurrão (1×/turno): ao acertar com Ataque Desarmado, empurra o alvo 1,5 m além do dano."
      ],
      mechanical: { unarmedMinDie: "1d4" }
    },
    {
      id: "curandeiro_talento", name: "Curandeiro", enName: "Healer", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_curandeiro_talento" }, asiChoices: null, repeatable: false,
      summary: "Usa Kit de Primeiros Socorros para curar Dados de Vida em combate e rerrola 1s em curas.",
      benefits: [
        "Médico de Batalha: ação Utilizar (1 uso do Kit) faz 1 criatura a 1,5 m gastar 1 Dado de Vida e recuperar o valor rolado + seu BP.",
        "Rerrolagens de Cura: sempre que rolar 1 em um dado de cura (por magia ou por este talento), rerrola o dado."
      ]
    },
    {
      id: "habilidoso", name: "Habilidoso", enName: "Skilled", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_habilidoso" }, asiChoices: null, repeatable: true,
      summary: "Ganha proficiência em qualquer combinação de 3 Perícias ou Ferramentas (repetível).",
      benefits: [
        "Escolha qualquer combinação de 3 Perícias ou Ferramentas para ganhar proficiência.",
        "Repetível: você pode escolher este talento mais de uma vez."
      ]
    },
    {
      id: "iniciado_em_magia", name: "Iniciado em Magia", enName: "Magic Initiate", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_iniciado_em_magia" }, asiChoices: null, repeatable: true,
      summary: "Escolhe Clérigo, Druida ou Mago: aprende 2 Truques + 1 magia de 1º círculo (1×/Longo grátis + slots).",
      benefits: [
        "Escolha uma lista (Clérigo, Druida ou Mago) e o atributo de conjuração (INT, SAB ou CAR).",
        "Aprende 2 Truques e 1 magia de 1º círculo sempre preparada (1×/Descanso Longo sem espaço + pode lançar com seus espaços).",
        "Repetível (escolhendo uma lista de classe diferente a cada vez)."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "musico", name: "Músico", enName: "Musician", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_musico" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em 3 Instrumentos Musicais e concede Inspiração Heroica a aliados após descansos.",
      benefits: [
        "Proficiência com 3 Instrumentos Musicais à sua escolha.",
        "Canção Encorajadora: ao terminar Descanso Curto ou Longo tocando, concede Inspiração Heroica a até BP aliados que ouvirem."
      ],
      mechanical: { grantToolChoices: { count: 3, category: "Instrumento" } }
    },
    {
      id: "sortudo", name: "Sortudo", enName: "Lucky", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_sortudo" }, asiChoices: null, repeatable: false,
      summary: "BP Pontos de Sorte por Descanso Longo para dar Vantagem a si ou Desvantagem a um atacante.",
      benefits: [
        "Você tem Pontos de Sorte iguais ao seu BP (recuperados em Descanso Longo).",
        "Gaste 1 ponto para ganhar Vantagem em um Teste de d20 seu, OU impor Desvantagem em uma jogada de ataque contra você."
      ],
      mechanical: { resourcePool: { id: "feat_sortudo", name: "Pontos de Sorte", max: "BP", rest: "long" } }
    },
    {
      id: "vigoroso", name: "Vigoroso", enName: "Tough", category: "origem", source: "PHB 2024",
      prereqText: "Nenhum", prereq: { ruleId: "feat_vigoroso" }, asiChoices: null, repeatable: false,
      summary: "Seus Pontos de Vida Máximos aumentam em +2 por nível de personagem.",
      benefits: [
        "Ao adquirir este talento, seus PV Máximos aumentam em 2 × seu nível atual.",
        "A cada novo nível ganho, seus PV Máximos sobem em +2 adicionais."
      ],
      mechanical: { hpPerLevel: 2 }
    },

    /* --- GUIA DA CAMPANHA (4) --- */
    {
      id: "ataque_giratorio", name: "Ataque Giratório", enName: "Whirlwind Attack", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_ataque_giratorio" }, asiChoices: null, repeatable: false,
      summary: "Executa um golpe circular atingindo criaturas adjacentes ao seu redor.",
      benefits: [
        "Com uma Ação (ou 1×/Descanso Curto conforme mesa), realiza um golpe giratório com arma CaC contra criaturas hostis a até 1,5 m de você.",
        "Combina com armas Cortantes e de Alcance para controle de cercos desde o nível 1."
      ]
    },
    {
      id: "aprendiz_de_magia", name: "Aprendiz de Magia", enName: "Spell Apprentice", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_aprendiz_de_magia" }, asiChoices: null, repeatable: false,
      summary: "Treinamento arcano/místico inicial concedendo truques e afinidade mágica básica.",
      benefits: [
        "Concede acesso inicial a conjuração básica (truque + estudo mágico) e destrava a sub-aba Grimório de Magias.",
        "Permite usar Focos de Conjuração e ativar pergaminhos da lista escolhida."
      ],
      mechanical: { grantsSpellcasting: true }
    },
    {
      id: "iniciado_cozinha_magica", aliases: ["iniciado_em_cozinha_magica"],
      name: "Iniciado em Cozinha Mágica", enName: "Culinary Magic Initiate", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_iniciado_cozinha_magica" }, asiChoices: null, repeatable: false,
      summary: "Proficiência em Utensílios de Cozinheiro e preparo básico de receitas da Cozinha Monstruosa.",
      benefits: [
        "Ganha proficiência em Utensílios de Cozinheiro e libera a Bancada de Cozinha Monstruosa (com Utensílios no inventário).",
        "Pode preparar Refeições Mágicas básicas com Mutações Fracas a partir de criaturas abatidas."
      ],
      mechanical: { grantTools: ["utensilios_cozinheiro"] }
    },
    {
      id: "talento_cultural", name: "Talento Cultural", enName: "Cultural Talent", category: "origem", source: "Guia da Campanha",
      prereqText: "Nenhum", prereq: { ruleId: "feat_talento_cultural" }, asiChoices: null, repeatable: false,
      summary: "Herança de sua terra natal: idiomas, armas tradicionais ou ofícios regionais.",
      benefits: [
        "Concede proficiência cultural adicional (idioma regional, perícia social/histórica ou arma/ferramenta tradicional acordada com o Mestre)."
      ]
    }
  ]);
})(window);
