/* ============================================================================
   LIVRO DA ALMA v4.3 — LOTE 2, ENTREGA 2.10: CÓDEX — REGRAS DA CAMPANHA &
   REGRAS ADICIONAIS COMPLETAS (COMBATE TÁTICO, 11 CONDIÇÕES & 13 CRÍTICOS)
   Arquivo: data/codex/regras-adicionais.js
   Dependências: Nenhuma obrigatória (registra em LIVRO_ALMA_CODEX,
                 LIVRO_ALMA_REGRAS_CAMPANHA e LIVRO_ALMA_REGRAS_ADICIONAIS)
   Conteúdo:
     1. 9 Capítulos Estruturais da Campanha (Relíquias I–V, Materiais & Oficina
        NPC v4.3 com Ajudante/Entregador, 6 Bancadas, Venenos & Lei, 150
        Títulos, Economia & Mercado de Viagem, Combate Tático, 11 Condições
        Humanoides e Críticos Brutais)
     2. Catálogo Estruturado de Ações & Regras Táticas de Combate (Regra dos
        50%, Ataque de Raspão, Empréstimo de Poder, Último Suspiro, Escudo
        Vivo, Desarmar, Atropelar, Atrapalhar, Flanqueamento, Oportunidades
        Extras e Testes contra a Morte Secretos)
     3. 11 Condições Humanoides Opcionais (com efeito mecânico, cura/remoção e
        flags automáticas para integração na Ficha e Arena 2D)
     4. Efeitos Críticos Neutros + 13 Tabelas d100 de Críticos Brutais (todos
        os 13 tipos de dano oficiais de D&D 5.5e) com motor CSPRNG `rollBrutalCrit()`
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CAPÍTULOS OFICIAIS DE SISTEMAS DO APLICATIVO & DA CAMPANHA
     -------------------------------------------------------------------------- */
  const CAMPAIGN_RULE_CHAPTERS = [
    {
      id: "cap_desabrochar_arvore",
      codexKey: "base",
      icon: "🌳",
      title: "Desabrochar Progressivo & Árvore da Alma",
      tag: "Evolução",
      summary: "O Livro da Alma se revela gradualmente conforme o personagem adquire habilidades, ferramentas, magias, vínculos e feitos em mesa.",
      rules: [
        "Desabrochar por Pré-Requisitos: abas como Grimório, Companheiros, Bancadas, Relíquias e Títulos só aparecem quando o personagem cumpre os requisitos reais para usá-las.",
        "Árvore da Alma Interativa: visualize sua progressão em ramos (Linhagem, Grimório, Companheiros, Classe, Bancadas e Relíquias) e toque em qualquer nó para abrir seus detalhes em janela flutuante.",
        "Talentos & Proficiências: gerencie escolhas de Talento, aumentos de atributo, perícias, idiomas e ferramentas diretamente nas abas da Árvore da Alma."
      ]
    },
    {
      id: "cap_mesa_rolagens",
      codexKey: "base",
      icon: "🎲",
      title: "Foco na Mesa Presencial & Rolagens Inteligentes Opcionais",
      tag: "Mesa Presencial",
      summary: "O aplicativo é um complemento para a mesa ao vivo: dados físicos continuam sendo prioridade, com rolagens digitais opcionais na ficha.",
      rules: [
        "Rolagens Inteligentes na Ficha: clicar em atributos, testes de resistência, perícias, ataques ou magias executa o teste automaticamente com todos os bônus, proficiências e modificadores da ficha.",
        "Magias Inteligentes: apenas magias que causam dano, cura ou exigem jogada de ataque exibem botões de rolagem apropriados; magias puramente utilitárias mantêm foco na leitura de efeitos.",
        "Bancadas 100% Presenciais: todas as 9 Bancadas utilizam exclusivamente os botões de Êxito e Fracasso para acompanhar o resultado dos dados físicos rolados na mesa."
      ]
    },
    {
      id: "cap_relogio_vivo",
      codexKey: "base",
      icon: "🕰️",
      title: "Relógio Vivo & Passagem do Tempo",
      tag: "Tempo",
      summary: "Um relógio analógico animado sincronizado ao tema ativo permite aos jogadores acompanhar horas, dias e avanços narrativos na campanha.",
      rules: [
        "Descanso Curto (1 hora): gira os ponteiros de forma animada e restaura recursos de descanso curto, espaços de Pacto e recuperação de Dados de Vida.",
        "Descanso Longo (8 horas): avança o período completo, restaura PV, espaços de magia, recursos diários e limpa fadiga conforme as regras da mesa.",
        "Salto Temporal (Timeskip): escolha qualquer quantidade e unidade de tempo (minutos, horas, dias, semanas ou meses) para avançar o calendário e o ponteiro do relógio."
      ]
    },
    {
      id: "cap_concentracao_condicoes",
      codexKey: "base",
      icon: "🧠",
      title: "Concentração & Condições Inteligentes",
      tag: "Combate",
      summary: "A ficha monitora automaticamente magias em Concentração e aplica os efeitos mecânicos das condições ativas.",
      rules: [
        "Concentração Automática: ao sofrer dano enquanto mantém uma magia de Concentração, a ficha calcula imediatamente a CD do Teste de Resistência de Constituição (mínimo 10 ou metade do dano) e alerta o jogador.",
        "Condições Inteligentes: marcar condições padrão ou expandidas atualiza automaticamente deslocamento, alertas de Vantagem/Desvantagem, bloqueio de ações e penalidades de Exaustão."
      ]
    },
    {
      id: "cap_cartas_tesouros",
      codexKey: "base",
      icon: "✉️",
      title: "Cartas Seladas & Entrega de Tesouros",
      tag: "Crônica",
      summary: "Correspondências lacradas enviadas pelo Mestre chegam à Crônica do personagem com selos de cera e anexos de moedas ou itens.",
      rules: [
        "Abertura Narrativa: cartas seladas exibem remetente, selo e mensagem secreta, podendo ser recebidas diretamente pelo Hub do Mestre ou por código/QR.",
        "Entrega Direta de Tesouros: moedas, itens mundanos, itens mágicos ou recompensas anexados a uma carta são resgatados diretamente para a Mochila do personagem ao romper o selo."
      ]
    },
    {
      id: "cap_mercado_economia",
      codexKey: "base",
      icon: "💰",
      title: "5 Moedas, Loja Inicial & Mercado de Viagem",
      tag: "Economia",
      summary: "Sistema completo de 5 moedas (PC, PP, PE, PO e PL) com troco automático, Loja Inicial na criação e Mercado de Viagem emergencial.",
      rules: [
        "5 Moedas Oficiais: 1 PL = 10 PO = 20 PE = 100 PP = 1.000 PC. A conversão automática preserva peças de Electro (PE) intactas.",
        "Loja Inicial (Criação): durante a criação do personagem, equipamentos iniciais podem ser vendidos e itens mundanos comprados por 100% do valor de tabela.",
        "Mercado de Viagem (Emergencial): disponível na Mochila para emergências em campo, com cotações próprias para compras e vendas rápidas.",
        "Comércio Regular: compras e vendas em cidades, guildas e mercados comuns continuam sendo negociadas presencialmente com o Mestre."
      ]
    },
    {
      id: "cap_bancadas_receitas",
      codexKey: "bancadas",
      icon: "⚒️",
      title: "As 9 Bancadas Presenciais & Trava Dupla",
      tag: "Bancadas",
      summary: "Nove bancadas especializadas desbloqueadas individualmente por proficiência, posse física da ferramenta ou característica de classe.",
      rules: [
        "Trava Dupla Individual: a aba Bancadas só aparece quando o personagem desbloqueia ao menos uma bancada, e somente as bancadas efetivamente desbloqueadas ficam visíveis.",
        "As 9 Bancadas: Forja, Herbalismo, Venenos, Bombas, Cozinha, Alquimia, Cervejeiro, Artífice e Xamã — todas operam no fluxo presencial de Êxito ou Fracasso.",
        "Forja do Jogador vs. Oficina NPC: jogadores forjam materiais comuns (Tiers D e C) com proficiência e ferramenta física; modificações estruturais, ligas superiores e encantamentos são serviços de Artesãos NPC na Oficina.",
        "Venenos & Cautela Penal: destilações ilegais geram alerta preventivo na Mochila para vistoria da guarda em mesa.",
        "Catálogo Unificado de Insumos: todos os materiais de forja, Orbes de Essência, Ramos Herbais, ingredientes de venenos, pólvoras, temperos, insumos de cervejeiro e materiais de extração estão centralizados na aba Códex → Materiais."
      ]
    },
    {
      id: "cap_reliquias",
      codexKey: "reliquias",
      icon: "✨",
      title: "Sistema de Relíquias (Graus I–V)",
      tag: "Relíquias",
      summary: "Armas, armaduras, escudos e focos proficientes da Mochila evoluem em poder nos marcos de nível 4, 8, 12, 16 e 19.",
      rules: [
        "Desbloqueio Progressivo: a aba Relíquias surge após a aba Bancadas assim que o personagem atinge os pré-requisitos de nível (Nv. 4+) ou recebe uma Relíquia do Mestre.",
        "Vínculo Individual: cada peça física guarda seu próprio Grau (0 a V), Trilha evolutiva, Elemento, Cargas e Durabilidade.",
        "Regra Anti-Combo & High Loot: no máximo 1 equipamento desperto em Grau II ou superior por personagem (Grau I é livre, respeitando Sintonização), preservando o equilíbrio com itens mágicos.",
        "Trilhas Irreversíveis: escolhidas no Grau II e seladas na peça (destravamento apenas pelo Mestre)."
      ]
    },
    {
      id: "cap_titulos_150",
      codexKey: "titulos",
      icon: "👑",
      title: "Sistema de 150 Títulos (Harpia → Marut)",
      tag: "Títulos",
      summary: "Honrarias, marcos e infâmias concedidos exclusivamente pelo Mestre em resposta às ações marcantes do grupo.",
      rules: [
        "6 Patamares de Poder: Harpia, Balgura, Abolete, Verme Púrpura, Leviatã e Marut, divididos entre Recompensa, Misto/Risco e Punição/Infâmia.",
        "Zero-Spoiler & Desabrochar: a aba Títulos na Crônica só aparece após o personagem conquistar seu primeiro Título; o acervo completo permanece sob custódia do Mestre.",
        "Brasão Sincronizado: a heráldica exibida na Crônica reflete o mesmo brasão oficial do topo da ficha do personagem."
      ]
    },
    {
      id: "cap_homebrew_campanha",
      codexKey: "base",
      icon: "📖",
      title: "Oficina Homebrew & Compêndio da Campanha",
      tag: "Campanha",
      summary: "Criação de conteúdo personalizado exclusiva do Mestre e integração completa das criaturas e itens oficiais da campanha.",
      rules: [
        "Oficina Homebrew (Exclusiva do Mestre): o Mestre pode criar itens, armas, magias, criaturas e receitas personalizadas dentro do Hub do Mestre e distribuí-los à mesa.",
        "Compêndio \"Campanha: Onde dorme o Criador\": todas as criaturas, extrações, armas de fogo e magitec, itens mágicos, relíquias, materiais e receitas da campanha estão integrados ao Bestiário, Itens, Bancadas e Busca Global com filtro dedicado de fonte.",
        "Sincronização em Nuvem (Google Drive): backup opcional da ficha e dados da campanha em pasta dedicada na conta Google do usuário."
      ]
    },
    {
      id: "cap_combate_tatico",
      codexKey: "combate",
      icon: "⚔️",
      title: "Combate Tático, Condições Expandidas & Críticos Brutais",
      tag: "Combate",
      summary: "Regras modulares de combate de alta tensão ativáveis pelo Mestre: Regra dos 50%, Ataque de Raspão, Condições Humanoides e Tabelas d100 de Críticos Brutais.",
      rules: [
        "Manobras Táticas: inclui Regra dos 50% (Ensanguentado/Vulnerável), Ataque de Raspão, Empréstimo de Poder, Último Suspiro, Escudo Vivo e Oportunidades Extras.",
        "11 Condições Humanoides: ferimentos localizados e interações elementais (Hemorragia, Queimando, Ensopado, Inflamável, Membros Inutilizados, Ferimento Interno) consultáveis na aba Combate.",
        "Críticos Brutais: em um 20 natural, escolha 1 Efeito Crítico Neutro ou consulte o d100 físico nas 13 tabelas por tipo de dano na aba Combate."
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2. COMBATE TÁTICO & AÇÕES OPCIONAIS (REGRAS ADICIONAIS)
     -------------------------------------------------------------------------- */
  const TACTICAL_COMBAT_RULES = [
    {
      id: "regra_50_vulneravel",
      name: "Regra dos 50% (Ensanguentado → Vulnerável)",
      cost: "Passiva",
      category: "Vitalidade",
      summary: "Ao atingir 50% ou menos dos PV máximos, a criatura entra em estado crítico (Ensanguentada) e fica exposta à condição Vulnerável na rodada seguinte.",
      detail: "Quando uma criatura sofre dano que a reduz a 50% ou menos de seus PV Máximos, ela fica Ensanguentada (aviso visual imediato na ficha). Quando a regra de Vulnerabilidade 50% estiver ativa na mesa, a partir da rodada seguinte ataques bem-sucedidos causam dano dobrado (Resistência anula a dobra; Imunidade continua zerando o dano)."
    },
    {
      id: "ataque_de_raspao",
      name: "Ataque de Raspão",
      cost: "Automático",
      category: "Ataque",
      summary: "Igualar EXATAMENTE a CA do alvo acerta de raspão, causando metade do dano total.",
      detail: "Sempre que o resultado total de uma jogada de ataque (d20 + bônus) for exatamente igual à Classe de Armadura do alvo, o golpe não penetra plenamente as defesas: ainda acerta, mas causa metade do dano final (arredondado para baixo) e efeitos secundários de impacto forte ficam a critério do Mestre."
    },
    {
      id: "emprestimo_de_poder",
      name: "Empréstimo de Poder",
      cost: "Inspiração + Exaustão",
      category: "Recurso Extremo",
      summary: "Conjura magia sem espaço ou reutiliza habilidade gasta pagando Inspiração Heroica e níveis de Exaustão.",
      detail: "Quando seus espaços de magia ou usos de habilidade de classe terminarem, você pode forçar o corpo e a alma: gaste 1 Inspiração Heroica + 1 nível de Exaustão (para habilidades curtas ou magias de 1º–2º círculo; +1 Exaustão adicional a cada 2 círculos acima). Sem Inspiração Heroica disponível, o custo aumenta em +1 nível de Exaustão extra."
    },
    {
      id: "ultimo_suspiro",
      name: "Último Suspiro",
      cost: "Reação ao cair a 0 PV",
      category: "Sobrevivência",
      summary: "Ao cair a 0 PV, paga 1 Inspiração + 1 Exaustão (ou 2 Exaustões) para lutar por mais 1 rodada inteira.",
      detail: "Ao ser reduzido a 0 PV sem morrer instantaneamente por dano massivo, você pode gastar 1 Inspiração Heroica + 1 nível de Exaustão (ou 2 níveis de Exaustão sem Inspiração) para permanecer consciente e de pé por mais 1 rodada completa. Qualquer dano sofrido durante o Último Suspiro é acumulado como dano negativo (arriscando morte instantânea se atingir −PV Máx); ao fim da rodada, você cai Inconsciente a 0 PV."
    },
    {
      id: "escudo_vivo",
      name: "Escudo Vivo",
      cost: "Livre (enquanto Agarra)",
      category: "Defesa",
      summary: "Usa criatura agarrada, incapacitada ou corpo como cobertura tática conforme o porte.",
      detail: "Enquanto estiver Agarrando uma criatura (ou segurando um corpo/criatura incapacitada), você pode posicioná-la entre você e ataques vindos de uma direção: criatura Menor que você = Meia Cobertura (+2 CA / TR DES); mesmo Tamanho = Três-Quartos de Cobertura (+5 CA / TR DES); Maior = Cobertura Total. Ataques que errem sua CA apenas pelo bônus de cobertura atingem o Escudo Vivo!"
    },
    {
      id: "desarmar_tatico",
      name: "Desarmar (Manobra Opcional)",
      cost: "Substitui 1 Ataque",
      category: "Manobra",
      summary: "Ataque contra Atletismo ou Acrobacia do alvo para fazê-lo soltar o item empunhado.",
      detail: "Você realiza uma jogada de ataque com arma disputada por um teste de Força (Atletismo) ou Destreza (Acrobacia) do alvo. Se vencer, o golpe não causa dano, mas o alvo larga o item escolhido no chão (Vantagem se o alvo segura com 1 mão leve; Desvantagem se empunha com 2 mãos ou for maior que você)."
    },
    {
      id: "atropelar_invadir",
      name: "Atropelar / Passar por Inimigo",
      cost: "Ação ou Ação Bônus",
      category: "Movimento",
      summary: "Atletismo vs Atletismo (Atropelar) ou Acrobacia vs Acrobacia (Rolar/Escorregar) para atravessar espaço hostil.",
      detail: "Para atravessar o espaço de uma criatura hostil, faça Atletismo disputado (Atropelar; Vantagem se você for maior, Desvantagem se menor) OU Acrobacia disputada (Escorregar pelo espaço). Em sucesso, você atravessa o espaço dela normalmente (ainda contando como Terreno Difícil)."
    },
    {
      id: "atrapalhar_abrir_guarda",
      name: "Atrapalhar / Abrir Guarda",
      cost: "Ação (ou 1 Ataque com Quebra-Guarda)",
      category: "Apoio Tático",
      summary: "Pressiona a defesa de 1 inimigo adjacente, reduzindo sua CA efetiva em −2 contra o próximo ataque aliado.",
      detail: "Foca em desestabilizar o escudo ou postura de um inimigo a 1,5 m (teste de Atletismo ou ataque contra CA 10 + DES/escudo): em sucesso, o próximo ataque realizado por um aliado contra aquele alvo antes do início do seu próximo turno recebe +2 na jogada de ataque (ou ignora o bônus de Escudo)."
    },
    {
      id: "fintar_combate",
      name: "Fintar",
      cost: "Ação Bônus",
      category: "Engano",
      summary: "Enganação vs Intuição de um inimigo adjacente para ganhar Vantagem no próximo ataque deste turno.",
      detail: "Realize um teste de Carisma (Enganação) disputado pela Sabedoria (Intuição) de um inimigo a até 1,5 m que possa vê-lo. Em sucesso, você ganha Vantagem no próximo ataque corpo a corpo que fizer contra ele neste turno."
    },
    {
      id: "oportunidades_extras",
      name: "Brechas de Oportunidade (1 Natural & Chão)",
      cost: "Reação do Inimigo",
      category: "Risco",
      summary: "Tirar 1 natural em ataque CaC ou abaixar-se para pegar item no chão abre brecha para Ataque de Oportunidade.",
      detail: "Quando um combatente tira 1 natural em uma jogada de ataque corpo a corpo (desequilibrando a guarda) ou tenta apanhar um item caído no chão enquanto ameaçado, 1 inimigo adjacente pode gastar sua Reação para realizar um Ataque de Oportunidade."
    },
    {
      id: "morte_secreta",
      name: "Testes contra a Morte Secretos",
      cost: "Automático (0 PV)",
      category: "Sobrevivência",
      summary: "Rolagens feitas em segredo pelo Mestre para preservar a urgência dramática do resgate.",
      detail: "Apenas o Mestre conhece quantos sucessos e falhas um personagem caído a 0 PV acumulou nos Testes contra a Morte, incentivando o grupo a agir imediatamente para estabilizar ou curar companheiros inconscientes."
    }
  ];

  /* --------------------------------------------------------------------------
     3. AS 11 CONDIÇÕES HUMANOIDES OPCIONAIS (INTEGRÁVEIS À FICHA & ARENA 2D)
     -------------------------------------------------------------------------- */
  const HUMANOID_CONDITIONS = [
    {
      id: "vulneravel",
      name: "Vulnerável",
      icon: "🎯",
      severity: "crítica",
      speedPenaltyM: 0,
      speedHalf: false,
      summary: "Sofre dano DOBRADO de todas as fontes (Resistência impede a dobra; Imunidade continua zerando).",
      effect: "Qualquer dano sofrido pela criatura é dobrado. Se a criatura tiver Resistência ao tipo de dano, a Resistência e a Vulnerabilidade se anulam (dano normal). Ativa-se na regra dos 50% PV ou por Críticos Brutais.",
      cure: "Recuperar PV acima de 50% dos PV Máximos (na regra dos 50%) ou encerrar o efeito/duração que aplicou a condição."
    },
    {
      id: "hemorragia",
      name: "Hemorragia",
      icon: "🩸",
      severity: "alta",
      dotPerTurn: 3,
      dotType: "Perda de Sangue",
      summary: "Perde 3 PV no início de cada turno até ser estancada.",
      effect: "No início de cada um de seus turnos, a criatura perde 3 Pontos de Vida por sangramento contínuo (ignora armadura; não afeta construtos ou mortos-vivos sem sangue).",
      cure: "Ação + teste de Sabedoria (Medicina) CD 12, uso de Kit de Primeiros Socorros (automático), qualquer cura mágica ou cauterização (< 8 de dano de Fogo, Frio ou Radiante)."
    },
    {
      id: "queimando",
      name: "Queimando",
      icon: "🔥",
      severity: "alta",
      dotPerTurn: 3,
      dotType: "Fogo",
      summary: "Sofre 3 de dano de Fogo no início de cada rodada até apagar as chamas.",
      effect: "No início de cada rodada/turno, sofre 3 de dano de Fogo e emite luz fraca em 3 m. Objetos inflamáveis carregados podem pegar fogo.",
      cure: "Gastar 1 Ação (ou rolar no chão como movimento + Ação Bônus) para apagar, sofrer dano de Frio, vento forte ou receber a condição Ensopado."
    },
    {
      id: "ensopado",
      name: "Ensopado",
      icon: "💧",
      severity: "média",
      summary: "Próximo dano de Frio ou Elétrico é DOBRADO; próximo dano de Fogo é reduzido à METADE.",
      effect: "Encharcado de água: apaga imediatamente a condição Queimando. O próximo dano de Frio ou Elétrico sofrido é dobrado; o próximo dano de Fogo sofrido é reduzido pela metade (e encerra Ensopado).",
      cure: "Seca naturalmente após 1 minuto em ambiente seco/quente ou imediatamente ao sofrer dano de Fogo."
    },
    {
      id: "inflamavel",
      name: "Inflamável",
      icon: "🛢️",
      severity: "média",
      summary: "Coberto por óleo ou álcool: entra imediatamente em Queimando ao sofrer Fogo, Elétrico ou Radiante.",
      effect: "Se sofrer qualquer dano de Fogo, Elétrico ou Radiante enquanto Inflamável, sofre +1d6 de dano de Fogo adicional e adquire imediatamente a condição Queimando.",
      cure: "Evapora/seca em 30 segundos (5 rodadas) ou pode ser lavado com água (ficando Ensopado)."
    },
    {
      id: "ferimento_interno",
      name: "Ferimento Interno",
      icon: "💔",
      severity: "crítica",
      summary: "Exige TR de Constituição ao tentar agir; falha impede ações e reações até o próximo turno.",
      effect: "Sempre que tentar realizar uma Ação ou Reação em combate, a criatura deve passar em um Teste de Resistência de Constituição (CD 12 ou a CD do golpe que causou o ferimento). Em falha, tosse sangue e perde suas ações e reações até o início do próximo turno.",
      cure: "Qualquer cura mágica que restaure ao menos 15 PV (ou Restauração Menor / Curar Ferimentos) ou 10 dias de repouso assistido."
    },
    {
      id: "braco_inutilizado",
      name: "Braço Inutilizado",
      icon: "🦾",
      severity: "alta",
      summary: "Não pode usar o braço afetado, empunhar armas de duas mãos ou segurar mais de 1 objeto.",
      effect: "O braço atingido fica deslocado, fraturado ou paralisado: larga o que segurava naquela mão, não pode usar armas com propriedade Duas Mãos, não pode equipar Escudo naquele braço e tem Desvantagem em escalada/Atletismo com duas mãos.",
      cure: "Cura mágica (Restauração Menor ou cura ≥ 10 PV com osso recolocado via Medicina CD 15) ou 7 dias de imobilização."
    },
    {
      id: "perna_inutilizada",
      name: "Perna Inutilizada",
      icon: "🦵",
      severity: "alta",
      speedHalf: true,
      summary: "Deslocamento reduzido à METADE, Desvantagem em TR de DES, cai após Disparada e não levanta sem apoio.",
      effect: "Seu deslocamento cai pela metade (integrado ao motor de velocidade da ficha), sofre Desvantagem em Testes de Resistência de Destreza, cai Caído se usar Disparada e não consegue levantar sem apoio ou muleta.",
      cure: "Restauração Menor, cura mágica ≥ 15 PV ou 10 dias de recuperação com tala."
    },
    {
      id: "manco",
      name: "Manco",
      icon: "🥾",
      severity: "média",
      speedPenaltyM: 1.5,
      summary: "Deslocamento reduzido em −1,5 m; usar Disparada exige TR de Destreza CD 15 ou cai Caído.",
      effect: "Seu deslocamento reduz em 1,5 metro (aplicado automaticamente na ficha). Sempre que realizar a ação Disparada, deve passar em um TR de Destreza CD 15 ou cai Caído ao fim do movimento.",
      cure: "Teste de Medicina CD 12 (tala/bandagem), qualquer cura mágica ou 1 Descanso Longo."
    },
    {
      id: "mudo",
      name: "Mudo",
      icon: "🔇",
      severity: "média",
      summary: "Incapaz de falar, gritar comandos ou conjurar magias com componente Verbal (V).",
      effect: "A garganta ou cordas vocais foram lesionadas/silenciadas: não pode falar em voz alta, usar habilidades dependentes de voz nem conjurar magias que exijam componente Verbal (V).",
      cure: "Cura mágica (qualquer restauração de PV ou Restauração Menor) ou 1 Descanso Curto/Longo conforme gravidade."
    },
    {
      id: "visao_prejudicada",
      name: "Visão Prejudicada",
      icon: "👁️",
      severity: "média",
      summary: "Desvantagem em Percepção/Investigação visual e metade do alcance em ataques à distância.",
      effect: "Sangue nos olhos, fumaça ou trauma ocular: Desvantagem em testes de Sabedoria (Percepção) e Inteligência (Investigação) baseados em visão, e tanto o alcance normal quanto o longo de seus ataques à distância caem pela metade.",
      cure: "Gastar 1 Ação limpando os olhos (se superficial), Medicina CD 12 ou cura mágica (se trauma ocular)."
    }
  ];

  /* --------------------------------------------------------------------------
     4. EFEITOS CRÍTICOS NEUTROS (ESCOLHA GARANTIDA EM VEZ DE ROLAR d100)
     -------------------------------------------------------------------------- */
  const NEUTRAL_CRIT_EFFECTS = [
    {
      id: "neutro_empurrao",
      name: "Impacto Repulsor",
      summary: "Empurra o alvo 3 metros para longe em linha reta (criaturas Enormes ou maiores movem 1,5 m)."
    },
    {
      id: "neutro_derrubar",
      name: "Golpe Desequilibrante",
      summary: "O alvo deve passar em TR de Força ou Destreza (CD 8 + BP + atributo do ataque) ou cai Caído."
    },
    {
      id: "neutro_abertura",
      name: "Brecha Tática",
      summary: "O próximo ataque realizado por um aliado contra este alvo antes do início do seu próximo turno tem Vantagem."
    },
    {
      id: "neutro_recuo_seguro",
      name: "Passo de Maestria",
      summary: "Você pode se mover até 3 metros imediatamente sem provocar Ataques de Oportunidade do alvo atingido."
    },
    {
      id: "neutro_desarmar_parcial",
      name: "Choque na Guarda",
      summary: "O alvo sofre −2 na sua próxima jogada de ataque ou perde sua Reação até o início do próximo turno dele."
    }
  ];

  /* --------------------------------------------------------------------------
     5. AS 13 TABELAS d100 DE CRÍTICOS BRUTAIS (TODOS OS 13 TIPOS DE DANO 5.5e)
        Faixas contínuas sem lacunas: 01-20 | 21-40 | 41-60 | 61-75 | 76-88 | 89-96 | 97-100
     -------------------------------------------------------------------------- */
  const BRUTAL_CRIT_DAMAGE_TYPES = [
    { id: "cortante",   name: "Cortante",   icon: "🗡️", group: "Físico" },
    { id: "perfurante", name: "Perfurante", icon: "🏹", group: "Físico" },
    { id: "concussao",  name: "Concussão",  icon: "🔨", group: "Físico" },
    { id: "fogo",       name: "Fogo",       icon: "🔥", group: "Elemental" },
    { id: "frio",       name: "Frio",       icon: "❄️", group: "Elemental" },
    { id: "eletrico",   name: "Elétrico",   icon: "⚡", group: "Elemental" },
    { id: "acido",      name: "Ácido",      icon: "🧪", group: "Elemental" },
    { id: "trovejante", name: "Trovejante", icon: "💥", group: "Elemental" },
    { id: "veneno",     name: "Veneno",     icon: "☠️", group: "Orgânico" },
    { id: "necrotico",  name: "Necrótico",  icon: "💀", group: "Planar" },
    { id: "radiante",   name: "Radiante",   icon: "☀️", group: "Planar" },
    { id: "psiquico",   name: "Psíquico",   icon: "🧠", group: "Mental" },
    { id: "energia",    name: "Energia (Força)", icon: "🔮", group: "Arcano" }
  ];

  const BRUTAL_CRIT_TABLES = {
    cortante: [
      { min: 1,  max: 20, title: "Talho Superficial",       condition: null,                effect: "Dano crítico normal e o alvo perde sua Reação até o início do próximo turno dele." },
      { min: 21, max: 40, title: "Corte Sangrento",         condition: "hemorragia",        effect: "Abre um corte fundo: o alvo adquire a condição Hemorragia (−3 PV no início de cada turno)." },
      { min: 41, max: 60, title: "Sangue nos Olhos",        condition: "visao_prejudicada", effect: "Talho na testa: aplica Visão Prejudicada (Desvantagem visual e metade do alcance) até gastar 1 Ação limpando." },
      { min: 61, max: 75, title: "Tendão Atingido",         condition: "manco",             effect: "Corte na perna: o alvo fica Manco (−1,5 m de deslocamento; TR DES CD 15 ao usar Disparada)." },
      { min: 76, max: 88, title: "Fenda na Armadura",       condition: "hemorragia",        effect: "Aplica Hemorragia e reduz a CA da armadura/escudo mundano do alvo em −1 (desgaste) até ser reparado." },
      { min: 89, max: 96, title: "Membro Incapacitado",     condition: "braco_inutilizado", effect: "TR CON CD 15 ou sofre Braço Inutilizado (larga o item daquela mão) + +1 dado extra de dano Cortante." },
      { min: 97, max: 100, title: "Golpe Severo / Arterial", condition: "vulneravel",       effect: "Adiciona +2 dados extras de dano Cortante, aplica Hemorragia (6 PV/turno) e deixa o alvo Vulnerável por 1 rodada!" }
    ],
    perfurante: [
      { min: 1,  max: 20, title: "Estocada Precisa",        condition: null,                effect: "Atravessa a fresta da defesa: adiciona +1 dado extra de dano da arma." },
      { min: 21, max: 40, title: "Perfuração Profunda",     condition: "hemorragia",        effect: "O alvo adquire Hemorragia e tem Desvantagem em seu próximo teste de Concentração." },
      { min: 41, max: 60, title: "Golpe no Joelho/Pé",      condition: "manco",             effect: "Perfura a articulação inferior: o alvo fica Manco (−1,5 m) e tem o deslocamento reduzido em −3 m neste turno." },
      { min: 61, max: 75, title: "Perfuração na Garganta",  condition: "mudo",              effect: "TR CON CD 14 ou fica Mudo até receber cura mágica (ou fim do combate) + +1 dado extra de dano." },
      { min: 76, max: 88, title: "Órgão Transpassado",      condition: "ferimento_interno", effect: "TR CON CD 15 ou adquire Ferimento Interno (precisa passar em TR CON para agir em combate)." },
      { min: 89, max: 96, title: "Membro Cravado",          condition: "perna_inutilizada", effect: "TR CON CD 15 ou sofre Perna Inutilizada (deslocamento pela metade e Desvantagem em TR DES) + +1 dado extra." },
      { min: 97, max: 100, title: "Ponto Vital Absoluto",   condition: "vulneravel",        effect: "Causa o dano MÁXIMO em todos os dados extras do crítico, aplica Hemorragia e deixa o alvo Vulnerável até o fim do seu próximo turno!" }
    ],
    concussao: [
      { min: 1,  max: 20, title: "Choque Contundente",      condition: null,                effect: "Empurra o alvo 3 metros para trás; se colidir com parede/obstáculo, sofre +1d6 de Concussão." },
      { min: 21, max: 40, title: "Impacto Derrubador",      condition: null,                effect: "O alvo cai Caído imediatamente e não pode usar Reações até o início do próximo turno dele." },
      { min: 41, max: 60, title: "Fôlego Arrancado",        condition: "mudo",              effect: "Golpe no diafragma: o alvo fica Mudo até o fim do próximo turno dele e sofre Desvantagem no próximo ataque." },
      { min: 61, max: 75, title: "Fratura no Braço",        condition: "braco_inutilizado", effect: "TR CON CD 14 ou sofre Braço Inutilizado e larga imediatamente o item empunhado naquela mão." },
      { min: 76, max: 88, title: "Trauma Craniano",         condition: null,                effect: "TR CON CD 15 ou fica Atordoado até o final do próximo turno dele (em sucesso, fica com Visão Prejudicada por 1 rodada)." },
      { min: 89, max: 96, title: "Costelas Esmagadas",      condition: "ferimento_interno", effect: "TR CON CD 15 ou adquire Ferimento Interno + +1 dado extra de Concussão e cai Caído." },
      { min: 97, max: 100, title: "Esmagamento Demolidor",  condition: "perna_inutilizada", effect: "Causa +2 dados extras de Concussão, derruba Caído, aplica Perna Inutilizada e deixa o alvo Atordoado por 1 rodada (TR CON CD 16 reduz para 1 nível de Exaustão)!" }
    ],
    fogo: [
      { min: 1,  max: 20, title: "Labareda Abrasadora",     condition: null,                effect: "Causa +1d6 de dano de Fogo extra e seca instantaneamente a condição Ensopado." },
      { min: 21, max: 40, title: "Vestes em Chamas",        condition: "queimando",         effect: "O alvo entra em chamas e adquire a condição Queimando (3 de dano de Fogo por rodada até apagar)." },
      { min: 41, max: 60, title: "Fumaça Sufocante",        condition: "visao_prejudicada", effect: "Fumaça e cinzas atingem o rosto: aplica Visão Prejudicada e Queimando por 1 rodada." },
      { min: 61, max: 75, title: "Calor Sufocante",         condition: "queimando",         effect: "Aplica Queimando (6 de dano de Fogo/rodada) e impõe Desvantagem no próximo TR de Concentração." },
      { min: 76, max: 88, title: "Onda Incendiária",        condition: "queimando",         effect: "Explosão secundária: todas as criaturas hostis a 1,5 m do alvo sofrem 2d6 de Fogo e o alvo principal fica Queimando." },
      { min: 89, max: 96, title: "Queimadura Severa",       condition: "vulneravel",        effect: "TR CON CD 15 ou ganha 1 nível de Exaustão e fica Queimando; armaduras de metal aquecem (+1d8 Fogo no próximo turno)." },
      { min: 97, max: 100, title: "Incinerar",              condition: "queimando",         effect: "Soma +3d6 de Fogo extra, ignora Resistência a Fogo neste golpe, aplica Queimando (6/rodada) e deixa o alvo Amedrontado das chamas por 1 rodada!" }
    ],
    frio: [
      { min: 1,  max: 20, title: "Geada Cortante",          condition: null,                effect: "O deslocamento do alvo cai em −3 metros até o fim do próximo turno dele." },
      { min: 21, max: 40, title: "Articulações Rígidas",    condition: "manco",             effect: "Gelo cobre pernas e botas: aplica Manco e remove Reações até o início do próximo turno do alvo." },
      { min: 41, max: 60, title: "Névoa Glacial",           condition: "visao_prejudicada", effect: "Cristais de gelo cobrem o rosto do alvo: aplica Visão Prejudicada e Desvantagem no próximo ataque." },
      { min: 61, max: 75, title: "Membros Entorpecidos",    condition: "braco_inutilizado", effect: "TR CON CD 14 ou sofre Braço Inutilizado por 2 rodadas devido ao congelamento severo." },
      { min: 76, max: 88, title: "Hipotermia Aguda",        condition: null,                effect: "TR CON CD 15 ou sofre 1 nível de Exaustão e tem deslocamento reduzido pela metade por 2 rodadas." },
      { min: 89, max: 96, title: "Pés Congelados no Solo",  condition: null,                effect: "O alvo fica Impedido (deslocamento 0) envolto em gelo até gastar 1 Ação (Atletismo CD 15) ou sofrer dano de Fogo." },
      { min: 97, max: 100, title: "Zero Absoluto",          condition: "vulneravel",        effect: "Causa +3d6 de Frio extra, deixa o alvo Impedido e Vulnerável ao próximo dano de Concussão ou Trovejante (estilhaçar gelo)!" }
    ],
    eletrico: [
      { min: 1,  max: 20, title: "Fagulha Paralisante",     condition: null,                effect: "O alvo não pode realizar Reações até o final do próximo turno dele." },
      { min: 21, max: 40, title: "Arco Voltaico",           condition: null,                effect: "Um raio salta para 1 outra criatura hostil a até 3 m do alvo, causando 2d6 de dano Elétrico." },
      { min: 41, max: 60, title: "Espasmo Muscular",        condition: "braco_inutilizado", effect: "TR CON CD 14 ou larga o item que estava empunhando (braço entorpecido até o próximo turno)." },
      { min: 61, max: 75, title: "Clarão Elétrico",         condition: "visao_prejudicada", effect: "Causa +1d8 Elétrico extra e aplica Visão Prejudicada (ou Cego por 1 rodada se falhar em TR CON CD 14)." },
      { min: 76, max: 88, title: "Sobrecarga Sináptica",    condition: null,                effect: "TR CON CD 15 ou o alvo fica Atordoado até o início do próximo turno dele (Desvantagem se estiver Ensopado ou de armadura metálica)." },
      { min: 89, max: 96, title: "Descarga em Cadeia",      condition: "queimando",         effect: "Causa +2d8 Elétrico, aplica Queimando e salta para até 2 inimigos a 4,5 m causando 2d6 Elétrico em cada." },
      { min: 97, max: 100, title: "Fulminação Celestial",   condition: "vulneravel",        effect: "Causa +3d8 Elétrico extra, derruba Caído, aplica Paralisado até o fim do próximo turno (TR CON CD 16 reduz para Atordoado)!" }
    ],
    acido: [
      { min: 1,  max: 20, title: "Respingo Corrosivo",      condition: null,                effect: "Causa +1d6 de dano Ácido adicional no final do próximo turno do alvo." },
      { min: 21, max: 40, title: "Corrosão de Armadura",    condition: null,                effect: "Corrói a proteção: reduz a CA da armadura/escudo não mágico do alvo em −1 (desgaste) até ser reparado." },
      { min: 41, max: 60, title: "Vapor Cáustico",          condition: "visao_prejudicada", effect: "Ácido e vapor atingem o rosto: aplica Visão Prejudicada e +1d6 Ácido no turno seguinte." },
      { min: 61, max: 75, title: "Bolhas Profundas",        condition: "hemorragia",        effect: "Aplica Hemorragia (dor e erosão tecidual de 3 PV/turno) e Desvantagem no próximo ataque do alvo." },
      { min: 76, max: 88, title: "Arma Dissolvida",         condition: null,                effect: "Arma ou escudo não mágico do alvo sofre −2 de desgaste imediato; criaturas sem equipamento sofrem +2d8 Ácido." },
      { min: 89, max: 96, title: "Banho Vitriólico",        condition: "ferimento_interno", effect: "TR CON CD 15 ou sofre Ferimento Interno (inalação/erosão severa) + 2d6 Ácido no início do próximo turno." },
      { min: 97, max: 100, title: "Dissolução Total",       condition: "vulneravel",        effect: "Causa +3d6 Ácido extra, aplica −2 permanente na CA de armadura não mágica (ou Vulnerável por 1 rodada) e ignora Resistência a Ácido!" }
    ],
    trovejante: [
      { min: 1,  max: 20, title: "Onda de Pressão",         condition: null,                effect: "Empurra o alvo 3 metros para longe e emite estrondo audível a 90 metros." },
      { min: 21, max: 40, title: "Tímpanos Estourados",     condition: null,                effect: "O alvo fica Surdo por 1 minuto (TR CON CD 14 ao fim de cada turno para encerrar)." },
      { min: 41, max: 60, title: "Estouro Desequilibrante", condition: null,                effect: "O alvo é empurrado 4,5 metros e cai Caído (se colidir com objeto sólido, sofre +1d8 Concussão)." },
      { min: 61, max: 75, title: "Ressonância Quebra-Foco", condition: "mudo",              effect: "Impõe Desvantagem automática em Concentração e aplica Mudo por 1 rodada devido ao choque sônico." },
      { min: 76, max: 88, title: "Impacto Sônico",          condition: "ferimento_interno", effect: "TR CON CD 15 ou fica Surdo, cai Caído e sofre Ferimento Interno por choque de pressão." },
      { min: 89, max: 96, title: "Trovão em Área",          condition: null,                effect: "Todas as criaturas hostis a até 3 m do alvo sofrem 2d8 Trovejante e são empurradas 3 m (TR FOR CD 15 metade e sem empurrão)." },
      { min: 97, max: 100, title: "Ruptura Sísmica",        condition: "vulneravel",        effect: "Causa +3d8 Trovejante extra, empurra 6 m, derruba Caído, deixa Atordoado por 1 rodada (TR CON CD 16 reduz para Surdo + Caído)!" }
    ],
    veneno: [
      { min: 1,  max: 20, title: "Náusea Súbita",           condition: null,                effect: "O alvo fica Envenenado até o final do próximo turno dele (sem teste)." },
      { min: 21, max: 40, title: "Toxina Persistente",      condition: null,                effect: "O alvo fica Envenenado por 1 minuto (TR CON CD 14 ao fim de cada turno para encerrar)." },
      { min: 41, max: 60, title: "Visão Turva",             condition: "visao_prejudicada", effect: "Aplica Visão Prejudicada e Envenenado por 2 rodadas + +1d6 de dano de Veneno." },
      { min: 61, max: 75, title: "Veneno Hemotóxico",       condition: "hemorragia",        effect: "Afina o sangue: aplica Hemorragia (3 PV/turno) e Envenenado até receber cura ou antídoto." },
      { min: 76, max: 88, title: "Paralisia Muscular",      condition: "manco",             effect: "TR CON CD 15 ou sofre Braço Inutilizado ou Manco (à escolha do atacante) + Envenenado por 1 minuto." },
      { min: 89, max: 96, title: "Colapso Sistêmico",       condition: "ferimento_interno", effect: "TR CON CD 15 ou ganha 1 nível de Exaustão, Ferimento Interno e sofre +2d6 Veneno no início do próximo turno." },
      { min: 97, max: 100, title: "Peçonha Letal",          condition: "vulneravel",        effect: "Ignora Resistência a Veneno neste golpe, soma +3d6 Veneno, aplica Envenenado + Paralisado por 1 rodada (TR CON CD 16 reduz para 1 Exaustão)!" }
    ],
    necrotico: [
      { min: 1,  max: 20, title: "Toque Murcho",            condition: null,                effect: "O alvo não pode recuperar Pontos de Vida até o início do seu próximo turno." },
      { min: 21, max: 40, title: "Dreno Vital",             condition: null,                effect: "Você absorve a vitalidade arrancada, ganhando Pontos de Vida Temporários iguais à metade do dano necrótico extra do crítico." },
      { min: 41, max: 60, title: "Carne Podre",             condition: "hemorragia",        effect: "A ferida apodrece: aplica Hemorragia e impede cura não mágica até receber cura mágica." },
      { min: 61, max: 75, title: "Definhamento Muscular",   condition: "manco",             effect: "Reduz os PV Máximos do alvo pelo valor do dano necrótico extra até o próximo Descanso Longo e aplica Manco." },
      { min: 76, max: 88, title: "Terror da Sepultura",     condition: null,                effect: "TR SAB CD 15 ou o alvo fica Amedrontado de você por 1 minuto e sofre 1 nível de Exaustão." },
      { min: 89, max: 96, title: "Membro Necrosado",        condition: "braco_inutilizado", effect: "TR CON CD 15 ou sofre Braço Inutilizado, reduz PV Máximos em metade do dano e você recupera 2d8 PV." },
      { min: 97, max: 100, title: "Sentença da Morte",      condition: "vulneravel",        effect: "Causa +3d8 Necrótico extra, reduz PV Máximos pelo total extra, aplica Vulnerável por 1 rodada e se o alvo cair a 0 PV, não pode ser revivido por 1 minuto!" }
    ],
    radiante: [
      { min: 1,  max: 20, title: "Clarão Sagrado",          condition: null,                effect: "O alvo brilha com luz intensa: o próximo ataque contra ele antes do seu próximo turno tem Vantagem." },
      { min: 21, max: 40, title: "Ofuscamento Solar",       condition: "visao_prejudicada", effect: "Aplica Visão Prejudicada por 2 rodadas (ou Cego por 1 rodada se for Morto-Vivo ou Ínfero)." },
      { min: 41, max: 60, title: "Marca Purificadora",      condition: "queimando",         effect: "Chamas douradas aderem ao alvo (Queimando com dano Radiante) e anulam Invisibilidade por 1 minuto." },
      { min: 61, max: 75, title: "Choque de Convicção",     condition: null,                effect: "Você ou 1 aliado a até 9 m recupera 2d6 PV (ou ganha 2d6 PV Temporários) com o reflexo da luz." },
      { min: 76, max: 88, title: "Cegueira Divina",         condition: null,                effect: "TR CON CD 15 ou o alvo fica Cego por 2 rodadas e sofre +2d6 Radiante extra (dobrado contra Mortos-Vivos/Ínferos)." },
      { min: 89, max: 96, title: "Julgamento Arrasador",    condition: "vulneravel",        effect: "Dissipa 1 efeito mágico de até 3º círculo no alvo, derruba-o Caído e aplica Vulnerável ao próximo golpe." },
      { min: 97, max: 100, title: "Aurora Divina",          condition: "vulneravel",        effect: "Causa +3d8 Radiante extra, cega o alvo por 1 rodada, cura 2d8 PV de você e 1 aliado a 9 m, e ignora Resistência a Radiante!" }
    ],
    psiquico: [
      { min: 1,  max: 20, title: "Zumbido Mental",          condition: null,                effect: "Desvantagem imediata no próximo teste de Concentração ou ataque do alvo." },
      { min: 21, max: 40, title: "Afasia Temporária",       condition: "mudo",              effect: "Embaralha o centro da fala: o alvo fica Mudo por 2 rodadas (impedindo magias Verbais)." },
      { min: 41, max: 60, title: "Alucinação Tática",       condition: "visao_prejudicada", effect: "Sombras e duplos ilusórios cercam o alvo: aplica Visão Prejudicada e remove Reações por 1 rodada." },
      { min: 61, max: 75, title: "Pânico Profundo",         condition: null,                effect: "TR SAB CD 15 ou o alvo fica Amedrontado de você por 1 minuto e deve usar sua Reação para se afastar metade do deslocamento." },
      { min: 76, max: 88, title: "Curto-Circuito Mental",   condition: null,                effect: "TR INT CD 15 ou o alvo fica Incapacitado até o fim do próximo turno dele e perde Concentração automaticamente." },
      { min: 89, max: 96, title: "Hemorragia Nasal",        condition: "ferimento_interno", effect: "Causa +2d8 Psíquico extra e TR INT CD 15 ou sofre Ferimento Interno (enxaqueca lancinante) + 1 nível de Exaustão." },
      { min: 97, max: 100, title: "Colapso da Mente",       condition: "vulneravel",        effect: "Causa +3d8 Psíquico extra, deixa o alvo Atordoado por 1 rodada (TR INT CD 16 reduz para Confuso/Incapacitado) e Vulnerável ao próximo dano Psíquico!" }
    ],
    energia: [
      { min: 1,  max: 20, title: "Pulso Cinético",          condition: null,                effect: "Empurra o alvo 3 metros em qualquer direção horizontal à escolha do atacante." },
      { min: 21, max: 40, title: "Distorção Gravitacional", condition: null,                effect: "Derruba o alvo Caído e reduz seu deslocamento em −3 m no próximo turno." },
      { min: 41, max: 60, title: "Ruptura de Campo",        condition: null,                effect: "Estilhaça proteções arcanas: encerra Escudo Arcano/Armadura Arcana ou causa +2d6 Energia extra se não houver." },
      { min: 61, max: 75, title: "Deslocamento Forçado",    condition: null,                effect: "Arremessa o alvo 6 metros para longe ou 3 metros para cima (causando dano de queda adicional)." },
      { min: 76, max: 88, title: "Compressão Arcana",       condition: "ferimento_interno", effect: "TR CON CD 15 ou sofre Ferimento Interno + +2d6 Energia e perde sua Reação." },
      { min: 89, max: 96, title: "Vórtice de Força",        condition: null,                effect: "Puxa ou empurra todas as criaturas hostis a 3 m do alvo em 3 m, causando 2d6 Energia a cada uma." },
      { min: 97, max: 100, title: "Singuralidade Pura",     condition: "vulneravel",        effect: "Causa +3d10 de Energia extra, empurra 6 m, derruba Caído, dissipa 1 magia ativa de até 4º círculo e deixa o alvo Vulnerável por 1 rodada!" }
    ]
  };

  /* --------------------------------------------------------------------------
     6. UTILITÁRIOS & MOTOR ROLADOR DE CRÍTICOS BRUTAIS (CSPRNG)
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function rollD100() {
    if (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function") {
      return global.LIVRO_ALMA_STORE.rollDie(100);
    }
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") {
      return global.GRIMORIO_RNG.rollDie(100);
    }
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / 100) * 100;
      let val = 0;
      do { cryptoObj.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return (val % 100) + 1;
    }
    return Math.floor(Math.random() * 100) + 1;
  }

  function resolveDamageTypeKey(rawType) {
    const k = norm(rawType);
    if (!k) return "cortante";
    if (BRUTAL_CRIT_TABLES[k]) return k;
    if (k.includes("cort")) return "cortante";
    if (k.includes("perf")) return "perfurante";
    if (k.includes("conc") || k.includes("contund")) return "concussao";
    if (k.includes("fog") || k.includes("ign")) return "fogo";
    if (k.includes("fri") || k.includes("gel")) return "frio";
    if (k.includes("elet") || k.includes("relamp")) return "eletrico";
    if (k.includes("acid")) return "acido";
    if (k.includes("trov")) return "trovejante";
    if (k.includes("ven")) return "veneno";
    if (k.includes("necr")) return "necrotico";
    if (k.includes("rad")) return "radiante";
    if (k.includes("psiq")) return "psiquico";
    if (k.includes("energ") || k.includes("forc")) return "energia";
    return "cortante";
  }

  function getBrutalCritTable(damageType) {
    const key = resolveDamageTypeKey(damageType);
    const meta = BRUTAL_CRIT_DAMAGE_TYPES.find((t) => t.id === key) || BRUTAL_CRIT_DAMAGE_TYPES[0];
    return {
      id: key,
      meta,
      rows: (BRUTAL_CRIT_TABLES[key] || []).slice()
    };
  }

  function rollBrutalCrit(damageType, forcedRoll) {
    const table = getBrutalCritTable(damageType);
    const roll = forcedRoll != null
      ? Math.max(1, Math.min(100, parseInt(forcedRoll, 10) || 1))
      : rollD100();
    const entry = table.rows.find((r) => roll >= r.min && roll <= r.max) || table.rows[0];
    const condObj = entry && entry.condition
      ? HUMANOID_CONDITIONS.find((c) => c.id === entry.condition) || null
      : null;

    return {
      damageTypeId: table.id,
      damageTypeName: table.meta.name,
      damageTypeIcon: table.meta.icon,
      roll,
      range: entry ? `${String(entry.min).padStart(2, "0")}–${String(entry.max).padStart(2, "0")}` : "01–20",
      title: entry ? entry.title : "Crítico",
      effect: entry ? entry.effect : "",
      conditionId: entry ? entry.condition : null,
      conditionObj: condObj
    };
  }

  function getConditionById(idOrName) {
    const q = norm(idOrName);
    return HUMANOID_CONDITIONS.find((c) => norm(c.id) === q || norm(c.name) === q) || null;
  }

  function getTacticalRuleById(idOrName) {
    const q = norm(idOrName);
    return TACTICAL_COMBAT_RULES.find((r) => norm(r.id) === q || norm(r.name) === q) || null;
  }

  /* --------------------------------------------------------------------------
     7. EXPORTAÇÃO PÚBLICA RETROCOMPATÍVEL & REGISTRO NO GLOSSÁRIO INLINE
     -------------------------------------------------------------------------- */
  const API = {
    CHAPTERS: CAMPAIGN_RULE_CHAPTERS,
    TACTICAL_COMBAT_RULES,
    HUMANOID_CONDITIONS,
    NEUTRAL_CRIT_EFFECTS,
    BRUTAL_CRIT_DAMAGE_TYPES,
    BRUTAL_CRIT_TABLES,

    getById: (id) => CAMPAIGN_RULE_CHAPTERS.find((c) => c.id === id) || null,
    getConditionById,
    getTacticalRuleById,
    resolveDamageTypeKey,
    getBrutalCritTable,
    rollBrutalCrit
  };

  global.LIVRO_ALMA_REGRAS_CAMPANHA = API;
  global.LIVRO_ALMA_REGRAS_ADICIONAIS = API;
  if (!global.LIVRO_ALMA_CODEX) global.LIVRO_ALMA_CODEX = {};
  global.LIVRO_ALMA_CODEX.campanha = API;
  global.LIVRO_ALMA_CODEX.regrasAdicionais = API;

  // Registra todas as 11 Condições Humanoides e ações táticas no Glossário Vivo Inline
  if (global.LIVRO_ALMA_GLOSSARY_INLINE && typeof global.LIVRO_ALMA_GLOSSARY_INLINE.registerTerms === "function") {
    const termsToRegister = HUMANOID_CONDITIONS.map((c) => ({
      id: `cond_hum_${c.id}`,
      term: c.name,
      category: "Regras Adicionais",
      badge: `${c.icon} Condição Humanoide`,
      desc: `${c.effect} Cura/Remoção: ${c.cure}`
    })).concat(TACTICAL_COMBAT_RULES.map((r) => ({
      id: `tact_${r.id}`,
      term: r.name.replace(/\s*\(.*?\)/g, ""),
      category: "Regras Adicionais",
      badge: `⚔️ ${r.cost}`,
      desc: r.detail
    })));
    global.LIVRO_ALMA_GLOSSARY_INLINE.registerTerms(termsToRegister);
  }
})(window);
