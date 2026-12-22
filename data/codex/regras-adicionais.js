/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 88: CÓDEX — REGRAS DA CAMPANHA
   Arquivo: data/codex/regras-adicionais.js
   Dependências: Nenhuma obrigatória (registra em LIVRO_ALMA_CODEX se existir)
   Conteúdo (Compêndio Oficial do Guia de Xyleff & Regras da Mesa v4.2):
     - Sistema de Armas, Armaduras & Focos Evoluíveis (Graus I–V, Patentes de
       Maestria, Anti-Combo e Modo High Loot)
     - Materiais Especiais (Tiers D–SS/SA), Dureza/Durabilidade e Regras de
       Forja (Jogador Tiers D–C vs Artesãos NPC com 1 nível de Forjador)
     - Modificações Exclusivas de NPC, Pólvoras, Bombas, 30 Venenos & Alerta
       Preventivo de Cautela Penal (10× valor)
     - Herbalismo (8 cores + Ramo Marrom exclusivo Curandeiro Nv. 10+),
       Cozinha Monstruosa (validade 24h) e os 150 Títulos (Harpia → Marut)
   ============================================================================ */

(function (global) {
  "use strict";

  const CAMPAIGN_RULE_CHAPTERS = [
    {
      id: "cap_reliquias",
      icon: "✨",
      title: "Sistema de Despertar de Relíquias (Graus I–V)",
      tag: "Evolução",
      summary: "Armas, Armaduras, Escudos e Focos proficientes do seu Inventário evoluem nos marcos de Talento/ASI (Nv. 4, 8, 12, 16 e 19).",
      rules: [
        "Vínculo Individual por Item: cada peça física no Inventário guarda seu próprio Grau (0 a V), Trilha irreversível, Elemento, Cargas e Durabilidade.",
        "Terminologia Oficial: títulos de poder em equipamentos chamam-se 'Patente de Maestria' (o termo 'Título' é exclusivo dos 150 Títulos de personagem).",
        "Grande Ordem Anti-Combo: cada personagem pode manter no máximo 1 equipamento desperto em Grau II ou superior (equipamentos em Grau I são livres, respeitando Sintonização).",
        "Modo High Loot (Padrão da Campanha): nos Graus II e IV, o bônus +1 de Atributo da Relíquia fica desativado para preservar o equilíbrio com itens mágicos de campanha.",
        "Trilhas Evolutivas: escolhidas ao atingir o Grau II e seladas de forma irreversível (apenas o Mestre pode destravar)."
      ]
    },
    {
      id: "cap_materiais_forja",
      icon: "🔨",
      title: "68 Materiais, Dureza, Forja do Jogador & Oficina NPC",
      tag: "Forja & Oficina",
      summary: "Distinção estrita entre a Bancada do Jogador (Tiers D/C, sem modificações) e a Oficina de Artesãos NPC (Tiers D–SS, 25 Modificações e Encantamentos).",
      rules: [
        "4 Famílias × Ferramentas: Metal (Ferreiro), Vegetal (Carpinteiro ou Entalhador), Geológico (Joalheiro) e Orgânico (Coureiro).",
        "Bancada do Jogador: forja apenas materiais Tier D (CD 12) e Tier C (CD 15), exigindo proficiência E posse física da ferramenta no Inventário. Jogadores possuem 0 níveis de Forjador — o teste de êxito é sempre obrigatório (Artífice reduz a CD pelo próprio BP).",
        "Proibição de Modificações por Jogadores: todas as 25 Modificações estruturais, ligas Tier B/A/S/SS/SA e Encantamentos são 100% exclusivos dos Artesãos NPC na Oficina.",
        "Artesãos NPC: possuem 1 nível de Forjador (sucesso garantido quando dominam família e Tier), trabalham por PDE × Multiplicador de Material e aceitam matéria-prima do Inventário (−50% custo) ou Orbe de Essência (1× no encantamento em vez de 3× em moedas).",
        "Obra-Prima: rolar 20 natural na forja (sem Pressa) concede +1 no bônus do material (teto +3) e marca o item com ★.",
        "Durabilidade & Óleo de Linhaça: testes de Dureza (d4 a d100; ∞ é indestrutível) reduzem de 0 até −5 (Quebrado). Óleo de Linhaça Fervido protege por 7 dias e anula o 1º desgaste da semana.",
        "Ferramentas & Instrumentos: 18 Ferramentas aceitam somente Metais; 10 Instrumentos Musicais (PDE base 75 po) aceitam qualquer família de material (ambos somam o bônus do material nos testes, sem Graus)."
      ]
    },
    {
      id: "cap_bancadas_receitas",
      icon: "🌿",
      title: "As 6 Bancadas, Trava Dupla & Receitas Conhecidas",
      tag: "Ofícios",
      summary: "Toda bancada exige proficiência na ferramenta, posse física do kit na Mochila e conhecimento prévio da receita.",
      rules: [
        "Herbalismo: 8 cores de Ramos coletáveis em 1d20 + 44 receitas. Curandeiro Nv. 1+ conhece automaticamente todas as receitas gerais/elegíveis; demais proficientes aprendem por escolhas de nível ou Estudo.",
        "Ramo Marrom (Raiz Coringa): EXCLUSIVO da classe Curandeiro Nv. 10+! Encontrado (+1) em todo forrageio bem-sucedido e substitui qualquer cor de ramo; invisível e inutilizável por outras classes.",
        "Bombas & 11 Pólvoras: exige Kit de Alquimista proficiente e no Inventário (tentar montar sem o kit gera Falha Crítica e explosão imediata!).",
        "Cozinha Monstruosa: aproveita criaturas abatidas por porte (Miúdo 1 a Imenso incontável), 11 Temperos Metamágicos e 21 Mutações. Todos os pratos e petiscos expiram em 24h pelo ⏳ Relógio.",
        "Artífice & Xamã: Artífice gere seus Planos de Replicação 5.5e (com Mochila de Carga 450 kg) e Elixires; Xamã prepara suas 30 Conjurações Herbáceas, puxa cartas do Tarô (22 Arcanos) e rola Possessão Orixá (1d6)."
      ]
    },
    {
      id: "cap_venenos_lei",
      icon: "☠️",
      title: "30 Venenos, Toxicologia & Cautela Penal (8 Ilegais)",
      tag: "Venenos",
      summary: "Sistema de destilação (Ramos + Ingrediente Especial), Engenharia Reversa, Extração pós-combate e alerta preventivo de substâncias proibidas.",
      rules: [
        "Destilação: exige Kit de Venenos (proficiência + posse física), fórmula conhecida, Ramos e 1 Ingrediente Especial (comprado ou extraído de criaturas abatidas).",
        "20 Natural (Destilação Pura): rende 2 doses OU 1 dose concentrada (+1 na CD). 1 Natural: Vazamento Tóxico no criador!",
        "8 Venenos Ilegais (Grau I e Grau II): portar substâncias proibidas gera alerta preventivo na mochila. SE o personagem for pego em vistoria da guarda na mesa presencial, fica sujeito a confisco, prisão e multa de 10× o valor por dose (podendo gerar Títulos como Foragido ou Inimigo do Estado).",
        "Curandeiro Toxicologia: altera o tipo de aplicação (1 ramo), dilui 1 dose em 2 (½ dano), sintetiza veneno contra imunidade específica (Nv. 8) e satura dobrando dados (Nv. 15)."
      ]
    },
    {
      id: "cap_titulos_150",
      icon: "👑",
      title: "Sistema Oficial de 150 Títulos (Harpia → Marut)",
      tag: "Títulos",
      summary: "Concedidos ou revogados exclusivamente pelo Mestre pelas ações marcantes da mesa — sem limite numérico de quantidade.",
      rules: [
        "6 Patamares de Escala de Poder: Harpia (30), Balgura (28), Abolete (26), Verme Púrpura (24), Leviatã (22) e Marut (20).",
        "3 Naturezas: Recompensa (bônus puros), Misto / Risco (ganhos com contrapartida) e Punição / Infâmia (consequências narrativas e mecânicas).",
        "Zero-Spoiler: jogadores visualizam apenas os Títulos que já conquistaram; a biblioteca completa de 150 Títulos fica sob custódia do Mestre.",
        "Concessão Presencial: pode ser feita diretamente pelo Hub do Mestre ou por leitura de QR Code (LA4:TITL), removendo automaticamente Títulos opostos (ex.: Bom Moço remove Trombadinha)."
      ]
    }
  ];

  const API = {
    CHAPTERS: CAMPAIGN_RULE_CHAPTERS,
    getById: (id) => CAMPAIGN_RULE_CHAPTERS.find((c) => c.id === id) || null
  };

  global.LIVRO_ALMA_REGRAS_CAMPANHA = API;
  if (!global.LIVRO_ALMA_CODEX) global.LIVRO_ALMA_CODEX = {};
  global.LIVRO_ALMA_CODEX.campanha = API;
})(window);
