/* ============================================================================
   LIVRO DA ALMA v5.0 — LOTE 3 (PARTE 1): REFERÊNCIA UNIFICADA DO MESTRE
   Arquivo: data/mestre/phb-referencia-mestre.js
   Exportação Global: window.LIVRO_ALMA_MESTRE_REGRAS_DATA
   Uso por:
     - js/ui/mestre/mestre-regras.js (Enciclopédia Única PHB 5.5e + Adicionais)
   Princípio (Q13):
     - Sempre que houver conflito entre o PHB 5.5e e as Regras Adicionais da
       campanha, a Regra Adicional tem prioridade absoluta (exibida em destaque
       com selo de sobrescrita e a regra base do PHB logo abaixo como referência).
   ============================================================================ */

(function (global) {
  "use strict";

  const CATEGORIES = [
    { id: "acoes",     icon: "⚡", label: "Ações em Combate" },
    { id: "combate",   icon: "⚔️", label: "Combate & Dano" },
    { id: "movimento", icon: "🧭", label: "Movimento, Viagem & Carga" },
    { id: "comercio",  icon: "💰", label: "Comércio, Oficina & Economia" },
    { id: "magia",     icon: "🔮", label: "Magia, Descansos & Evolução" },
    { id: "social",    icon: "🎭", label: "CDs, Perícias & Interação" }
  ];

  /* --------------------------------------------------------------------------
     1. TÓPICOS DE REGRAS (PHB 5.5e + OVERRIDES PRIORITÁRIOS DA CAMPANHA)
     -------------------------------------------------------------------------- */
  const TOPICS = [
    /* ================= AÇÕES EM COMBATE (PHB 5.5e / 2024) ================= */
    {
      id: "ac_atacar",
      category: "acoes",
      title: "Atacar (Attack)",
      badge: "Ação",
      summary: "Realiza 1 ataque armado ou Desarmado (ou mais com Ataque Extra).",
      phbText: "Você pode equipar ou guardar 1 arma antes ou depois de cada ataque feito nesta ação. Em 5.5e, Ataque Desarmado permite escolher entre: Dano (1 + FOR Concussão), Agarrar (TR FOR/DES CD 8 + FOR + BP) ou Empurrar (Caído ou empurrar 1,5 m; mesmo TR).",
      bullets: [
        "Maestrias de Arma (5.5e): personagens com a característica aplicam automaticamente a propriedade (Ágil, Derrubar, Empurrar, Lentidão, Raspar, Trespassar, etc.).",
        "Duas Armas (Propriedade Leve): ataque extra na Ação Bônus (ou na própria Ação Atacar se a arma possuir Maestria Ágil), sem somar modificador no dano salvo Estilo de Luta."
      ]
    },
    {
      id: "ac_magia",
      category: "acoes",
      title: "Magia (Magic)",
      badge: "Ação",
      summary: "Conjura uma magia com tempo de 1 Ação, ativa um item mágico ou usa habilidade mágica.",
      phbText: "Regra 5.5e de 1 Espaço por Turno: você só pode gastar 1 Espaço de Magia por turno. É permitido conjurar um Truque (Ação) + uma magia com espaço (Ação Bônus), ou uma magia de item/inata sem gastar espaço + uma magia com espaço.",
      bullets: [
        "Rituais: +10 minutos ao tempo de conjuração; não gasta Espaço de Magia.",
        "Foco de Conjuração ou Bolsa de Componentes substitui componentes materiais sem custo em ouro e não consumidos."
      ]
    },
    {
      id: "ac_disparada",
      category: "acoes",
      title: "Disparada (Dash)",
      badge: "Ação",
      summary: "Ganha deslocamento adicional igual ao seu deslocamento atual neste turno.",
      phbText: "Soma seu deslocamento atual (já considerando reduções de terreno difícil, condições ou sobrecarga) ao movimento disponível até o fim do turno."
    },
    {
      id: "ac_desengajar",
      category: "acoes",
      title: "Desengajar (Disengage)",
      badge: "Ação",
      summary: "Seu movimento não provoca Ataques de Oportunidade até o fim do turno.",
      phbText: "Anula Ataques de Oportunidade causados por sair do alcance inimigo durante todo o restante do turno atual."
    },
    {
      id: "ac_esquivar",
      category: "acoes",
      title: "Esquivar (Dodge)",
      badge: "Ação",
      summary: "Ataques contra você têm Desvantagem e você tem Vantagem em TR de Destreza.",
      phbText: "Dura até o início do seu próximo turno, desde que você enxergue o atacante e não esteja Incapacitado nem com deslocamento 0."
    },
    {
      id: "ac_ajudar",
      category: "acoes",
      title: "Ajudar (Help)",
      badge: "Ação",
      summary: "Concede Vantagem ao próximo teste de perícia/ferramenta ou ataque de um aliado.",
      phbText: "Em 5.5e, para ajudar em um teste de perícia ou ferramenta, você precisa ter proficiência nessa perícia/ferramenta. Para ajudar em combate, escolha 1 inimigo a até 1,5 m de você: o próximo ataque de um aliado contra ele antes do seu próximo turno tem Vantagem."
    },
    {
      id: "ac_esconder",
      category: "acoes",
      title: "Esconder (Hide)",
      badge: "Ação",
      summary: "Teste de Destreza (Furtividade) CD 15 estando em Cobertura 3/4, Total ou Área Muito Obscurecida.",
      phbText: "Na 5.5e, ao passar na CD 15 você recebe a condição Invisível (para ser encontrado, inimigos precisam usar a Ação Pesquisar com Percepção contra o resultado do seu teste). A condição termina ao emitir som alto, atacar, conjurar magia com componente verbal ou ser encontrado."
    },
    {
      id: "ac_influenciar",
      category: "acoes",
      title: "Influenciar (Influence)",
      badge: "Ação (5.5e)",
      summary: "Usa Carisma (ou Adestrar Animais) para convencer um NPC a agir conforme seu pedido.",
      phbText: "CD padrão = 15 ou Inteligência do alvo (o que for maior). NPCs Amigáveis concedem Vantagem; Hostis impõem Desvantagem ou recusam pedidos arriscados.",
      bullets: [
        "Enganação (CAR): mentir ou disfarçar intenções.",
        "Intimidação (CAR): forçar obediência por medo.",
        "Atuação (CAR): entreter ou distrair uma plateia.",
        "Persuasão (CAR): negociar com boa-fé, lógica ou apelo emocional.",
        "Adestrar Animais (SAB): acalmar ou guiar Bestas e Monstruosidades de INT baixa."
      ]
    },
    {
      id: "ac_pesquisar_estudar",
      category: "acoes",
      title: "Pesquisar & Estudar (Search / Study)",
      badge: "Ação (5.5e)",
      summary: "Pesquisar usa Sabedoria para perceber algo no ambiente; Estudar usa Inteligência para analisar/recordar.",
      phbText: "Pesquisar: Intuição (estado mental), Medicina (ferimentos/causa da morte), Percepção (criatura/objeto oculto), Sobrevivência (rastros). Estudar: Arcanismo (magias/planos), História (eventos), Investigação (armadilhas/pistas), Natureza (terreno/bestas), Religião (divindades/mortos-vivos)."
    },
    {
      id: "ac_preparar_utilizar",
      category: "acoes",
      title: "Preparar (Ready) & Utilizar (Utilize)",
      badge: "Ação",
      summary: "Preparar define gatilho + Reação; Utilizar opera objetos, kits, portas ou armadilhas.",
      phbText: "Preparar uma magia exige manter Concentração até o gatilho (se não disparar antes do próximo turno, o espaço é perdido). Utilizar cobre abrir cadeados, usar Kit de Primeiros Socorros, espalhar estrepes/esferas ou acionar mecanismos. Beber ou administrar uma Poção de Cura na 5.5e é Ação Bônus!"
    },

    /* ================= COMBATE & DANO (COM OVERRIDES DA CAMPANHA) ================= */
    {
      id: "cb_criticos",
      category: "combate",
      title: "Acertos Críticos (20 Natural)",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      ruleFlagKey: "optCriticosBrutais",
      summary: "Além de dobrar os dados de dano, o atacante escolhe 1 dos 5 Efeitos Neutros OU rola 1d100 nas 13 Tabelas de Críticos Brutais.",
      campaignText: "PRIORIDADE DA CAMPANHA: Quando ocorre um Acerto Crítico (20 natural ou margem ampliada), além de dobrar todos os dados de dano, o atacante pode escolher 1 dos 5 Efeitos Críticos Neutros (ex.: empurrão, derrubar, sangramento, desarme) OU rolar 1d100 na tabela específica do tipo de dano causado (13 tabelas: Cortante, Perfurante, Concussão, Fogo, Frio, Elétrico, Ácido, Veneno, Trovejante, Necrótico, Radiante, Psíquico e Energia). Use o Rolador de Críticos Brutais nesta aba!",
      phbText: "Regra base PHB 5.5e: em 20 natural o ataque acerta automaticamente independente da CA e dobra todos os dados de dano do ataque (incluindo Ataque Furtivo, Destruição Divina e dados elementais)."
    },
    {
      id: "cb_raspao",
      category: "combate",
      title: "Empate contra a CA — Ataque de Raspão",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      ruleFlagKey: "optAtaqueRaspao",
      summary: "Quando o total do ataque iguala exatamente a CA do alvo, o golpe pega de raspão e causa metade do dano.",
      campaignText: "PRIORIDADE DA CAMPANHA: Se a jogada de ataque resultar EXATAMENTE igual à CA do alvo (e não for 20 natural), o golpe acerta de raspão: causa metade do dano final (arredondado para baixo, mínimo 1) e NÃO dispara efeitos secundários que exijam impacto pleno.",
      phbText: "Regra base PHB 5.5e: igualar a CA do alvo conta como um acerto completo com dano integral."
    },
    {
      id: "cb_regra50",
      category: "combate",
      title: "Ensanguentado (≤ 50% PV) — Regra dos 50%",
      badge: "⚡ Regra Opcional",
      priorityOverride: true,
      ruleFlagKey: "optRegra50",
      summary: "Criaturas com 50% ou menos dos PV Máximos tornam-se Vulneráveis (×2 dano) a partir da rodada seguinte.",
      campaignText: "PRIORIDADE DA CAMPANHA (quando ativa em Mesa): Ao cair para 50% ou menos dos PV Máximos, a criatura fica Ensanguentada. Se iniciar a rodada seguinte ainda abaixo de 50%, sofre a condição Vulnerável (recebe dano dobrado até ser curada acima da metade ou encerrar o combate).",
      phbText: "Regra base PHB 5.5e: Ensanguentado (Bloodied) é apenas um indicador narrativo de ≤ 50% PV, sem penalidade automática."
    },
    {
      id: "cb_dureza",
      category: "combate",
      title: "Dureza de Materiais, Desgaste & Óleo de Linhaça",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "Equipamentos têm Dado de Dureza (d4 a ∞); falhas acumulam −1 de Desgaste até quebrar em −5.",
      campaignText: "PRIORIDADE DA CAMPANHA: Quando um equipamento sofre impacto extremo (crítico sofrido/corrosão/bloqueio), rola-se seu Dado de Dureza (d4, d6, d8, d10, d12 ou ∞). Tirar 1 ou 2 aplica −1 cumulativo em ataque/dano/CA. Em −5 o item quebra! Aplicar Óleo de Linhaça Fervido protege contra oxidação por 7 dias e anula o 1º teste de desgaste da semana. Reparos: 2 po/ponto na Forja do Jogador ou 10% do valor/ponto na Oficina NPC (50% se quebrado).",
      phbText: "Regra base PHB 5.5e: armas e armaduras não possuem sistema de desgaste contínuo fora de criaturas específicas (como Monstro Ferrugem e Limos)."
    },
    {
      id: "cb_iniciativa_surpresa",
      category: "combate",
      title: "Iniciativa, Surpresa (5.5e) & Cobertura",
      badge: "PHB 5.5e",
      summary: "Surpresa impõe Desvantagem na Iniciativa; Cobertura concede +2, +5 ou proteção total.",
      phbText: "Na 5.5e não existe mais 'rodada surpresa' que pula o turno inteiro: criaturas surpreendidas simplesmente rolam Iniciativa com Desvantagem (e criaturas escondidas ao iniciar combate rolam com Vantagem).",
      bullets: [
        "Meia Cobertura: +2 na CA e em TR de Destreza.",
        "Três Quartos de Cobertura: +5 na CA e em TR de Destreza.",
        "Cobertura Total: não pode ser alvo direto de ataques ou magias.",
        "Ataque de Oportunidade (Reação): dispara quando criatura hostil visível sai do seu alcance sem Desengajar."
      ]
    },
    {
      id: "cb_morte_dano",
      category: "combate",
      title: "0 PV, Testes de Morte, Dano Não Letal & Queda",
      badge: "PHB 5.5e",
      summary: "3 sucessos estabilizam, 3 falhas matam; 1 natural = 2 falhas; 20 natural = levanta com 1 PV.",
      phbText: "A 0 PV você cai Inconsciente. No início de cada turno rola 1d20 (10+ = sucesso). Sofrer dano a 0 PV causa 1 falha (2 falhas se for Crítico, como ataque corpo a corpo a 1,5 m). Dano excedente ≥ PV Máximo causa morte instantânea.",
      bullets: [
        "Dano Não Letal: ao zerar uma criatura com ataque corpo a corpo, você pode declará-la Inconsciente e Estável em vez de morta.",
        "Queda: 1d6 de Concussão para cada 3 metros de queda (máx. 20d6) e cai Caído (salvo se não sofrer dano).",
        "Resistência = ½ dano; Vulnerabilidade = ×2 dano (aplicados após somas/subtrações fixas; não acumulam múltiplas instâncias)."
      ]
    },

    /* ================= MOVIMENTO, VIAGEM & CARGA ================= */
    {
      id: "mv_carga",
      category: "movimento",
      title: "Capacidade de Carga, Pacotes & Peso de Moedas",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      ruleFlagKey: "optPesoMoedas",
      summary: "Carga Máxima = 10 × (FOR + CON) × Porte × Porte Poderoso; Mochila de Carga = 450 kg; 100 moedas = 1 kg.",
      campaignText: "PRIORIDADE DA CAMPANHA: A capacidade de carga é calculada por 10 × (FOR + CON) em kg, multiplicada pelo Tamanho (Grande ×2, Enorme ×4) e por traços raciais como Porte Poderoso/Equino (×2). Pacotes de Equipamento viram recipientes separados que dividem a carga total com a Mochila. Mochila de Carga tem capacidade dobrada na mesa (450 kg, pesando 7,5 kg por fora). Moedas pesam 1 kg a cada 100 peças (50 moedas = 0,5 kg) quando a regra de peso estiver ativa.",
      phbText: "Regra base PHB 5.5e: Carga máxima = 7,5 kg × FOR (15 lb × FOR); Mochila de Carga = 250 kg (500 lb)."
    },
    {
      id: "mv_ritmos",
      category: "movimento",
      title: "Ritmos de Viagem & Navegação",
      badge: "PHB 5.5e",
      summary: "Rápido (6 km/h • 48 km/dia), Normal (4,5 km/h • 36 km/dia) e Lento (3 km/h • 24 km/dia).",
      phbText: "Marcha normal dura até 8 horas por dia. Cada hora extra de marcha forçada exige TR CON CD 10 + 1/hora extra ou sofre +1 nível de Exaustão.",
      bullets: [
        "Rápido (48 km/dia): Desvantagem em Sabedoria (Percepção e Sobrevivência); −5 na Percepção Passiva.",
        "Normal (36 km/dia): sem penalidades ou bônus.",
        "Lento (24 km/dia): permite usar Furtividade durante a viagem e concede Vantagem em Percepção/Sobrevivência para notar emboscadas ou rastros."
      ]
    },
    {
      id: "mv_terreno_saltos",
      category: "movimento",
      title: "Terreno Difícil, Escalada, Natação, Saltos & Sufocamento",
      badge: "PHB 5.5e",
      summary: "Terreno difícil, escalar, nadar e rastejar custam +1,5 m extra para cada 1,5 m movido.",
      phbText: "Levantar-se de Caído custa metade do seu deslocamento. Atravessar espaço de aliado é permitido (mas não pode terminar o turno lá); espaço de inimigo só se houver 2 categorias de tamanho de diferença.",
      bullets: [
        "Salto em Distância (com 3 m de corrida): até (FOR × 0,3) metros; parado: metade.",
        "Salto em Altura (com 3 m de corrida): 0,9 m + (0,3 m × mod. FOR); parado: metade.",
        "Prender a Respiração: 1 + mod. CON minutos (mín. 30 s). Sem ar: sobrevive mod. CON rodadas (mín. 1) e depois cai a 0 PV morrendo."
      ]
    },
    {
      id: "mv_luz_visao",
      category: "movimento",
      title: "Iluminação, Obscurecimento & Sentidos Especiais",
      badge: "PHB 5.5e",
      summary: "Penumbra = Desvantagem em Percepção visual; Escuridão = efetivamente Cego sem Visão no Escuro.",
      phbText: "Levemente Obscurecido (Penumbra, neblina rala, folhagem moderada): Desvantagem em Percepção visual. Muito Obscurecido (Escuridão, névoa densa): criaturas sem sentido adequado sofrem condição Cego ao tentar ver ali.",
      bullets: [
        "Visão no Escuro: trata Penumbra como Luz Plena e Escuridão como Penumbra (em tons de cinza).",
        "Percepção às Cegas: percebe o ambiente sem depender da visão (ignora escuridão e invisibilidade no raio).",
        "Visão Verdadeira: enxerga na escuridão normal e mágica, vê criaturas invisíveis, ilusões, metamorfos e o Plano Etéreo."
      ]
    },

    /* ================= COMÉRCIO, OFICINA & ECONOMIA ================= */
    {
      id: "ec_moedas_mercado",
      category: "comercio",
      title: "5 Moedas, Mercado de Viagem & Comércio em Cidades",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "1 PL = 10 PO = 20 PE = 100 PP = 1.000 PC. Mercado de Viagem usa ±50% fixo; cidades são negociadas em mesa.",
      campaignText: "PRIORIDADE DA CAMPANHA: O Mercado de Viagem do aplicativo cobra +50% para comprar itens mundanos básicos em estrada e paga −50% (metade da tabela) na venda. Lojas de vilas, cidades e metrópoles são geradas e interpretadas presencialmente pelo Mestre (use o Gerador de Lojas na aba Geradores com faixas de Desconto, Normal ou Inflacionado!).",
      phbText: "Regra base PHB 5.5e: itens não danificados são vendidos a 50% do valor de tabela; gemas, obras de arte e bens comerciais (lingotes/especiarias) valem 100% do preço integral."
    },
    {
      id: "ec_oficina_npc",
      category: "comercio",
      title: "Oficina de Artesãos NPC (Materiais, 25 Modif. & Taxas)",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "Modificações estruturais e Materiais B–SA são exclusivos da Oficina NPC; Ajudante +50% só na taxa do artesão; Entregador +15%.",
      campaignText: "PRIORIDADE DA CAMPANHA: Na Forja pessoal o jogador só trabalha com Tiers D e C. Na Oficina NPC: (1) Fornecer matéria-prima do Inventário reduz o custo do material em −50%; (2) Ajudante reduz o tempo em −50% e cobra +50% UNICAMENTE sobre a taxa do artesão (nunca sobre o material); (3) Entregador cobra +15% sobre o pedido para enviar e trazer o item; (4) Pressa reduz o tempo em −50% mas impõe −1 no bônus do item. Tirar 20 natural na forja cria Obra-Prima (+1 bônus, teto +3).",
      phbText: "Regra base PHB 5.5e: criação de item mundano custa 50% do valor em matéria-prima e avança 5 po por dia de trabalho (8h)."
    },
    {
      id: "ec_orbes_encantamento",
      category: "comercio",
      title: "Encantamentos & 65 Orbes de Essência Tipados (5×13)",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "Cada equipamento exige Orbe do seu subtipo (Espadas, Escudos, Arm. Leve/Média/Pesada, Roupas, etc.) ou 🌟 Universal.",
      campaignText: "PRIORIDADE DA CAMPANHA: Encantar na Oficina NPC exige: Comum/Incomum (qualquer material), Raro (StarWood+), Muito Raro (StarStone+) e Lendário (StarMetal) — Roupas & Vestes (Robes, Capas, Mantos) dispensam liga metálica. Consumir 1 Orbe da categoria exata do item (ou 1 🌟 Orbe Universal) cobra 1× o valor base; sem Orbe o custo sobe para 3× em moedas! Um Escudo só aceita Orbe de Escudos (ou Universal), e assim para todas as 13 categorias.",
      phbText: "Regra base DMG 2024: criação de itens mágicos consome 50% do valor sugerido e de 5 dias (Comum) até 250 dias (Lendário), exigindo proficiência em Arcanismo e na ferramenta."
    },
    {
      id: "ec_venenos_multas",
      category: "comercio",
      title: "30 Venenos, Extração Pós-Combate & Multas 10×",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "22 Venenos Legais e 8 Venenos Ilegais (Graus I–IV) sujeitos a multa de 10× o valor em cidades.",
      campaignText: "PRIORIDADE DA CAMPANHA: Destilar venenos requer Kit de Venenos + Proficiência (Trava Dupla), Ramos Herbais e 1 Ingrediente Especial (extraído pós-combate com CD 10 + ⌊ND/2⌋, mín. 12, rendendo 1d4 unidades). Posse de qualquer dos 8 Venenos Ilegais em território civilizado implica confisco + multa de 10× o preço de mercado (e prisão/execução em Graus III–IV). Use a Calculadora de Multas nesta aba!",
      phbText: "Regra base DMG 2024: Veneno Básico custa 100 po (1d4 Veneno por 1 min); venenos especiais do DMG custam de 150 po a 2.000 po."
    },

    /* ================= MAGIA, DESCANSOS & EVOLUÇÃO ================= */
    {
      id: "mg_descansos_exaustao",
      category: "magia",
      title: "Descansos (Curto/Longo) & Exaustão (5.5e)",
      badge: "PHB 5.5e",
      summary: "Curto (1h, gasta Dados de Vida); Longo (8h, recupera 100% PV, TODOS os Dados de Vida e −1 Exaustão).",
      phbText: "Na 5.5e (2024), um Descanso Longo recupera TODOS os Dados de Vida gastos (não apenas metade), todos os PV e espaços de magia, e reduz 1 nível de Exaustão.",
      bullets: [
        "Exaustão 5.5e (Níveis 1 a 6): cada nível aplica −2 em TODOS os Testes d20 (ataques, perícias e testes de resistência) e reduz seu deslocamento em −1,5 m por nível.",
        "Nível 6 de Exaustão: Morte imediata.",
        "Sintonização: máximo de 3 itens mágicos simultâneos (Artífice sobe para 4 no Nv.10, 5 no Nv.14 e 6 no Nv.18). Exige 1 Descanso Curto focado."
      ]
    },
    {
      id: "mg_concentracao",
      category: "magia",
      title: "Concentração, Componentes & Conjuração em Armadura",
      badge: "PHB 5.5e",
      summary: "Ao sofrer dano, TR de Constituição CD 10 ou metade do dano (o que for maior, teto CD 30 na 5.5e).",
      phbText: "A Concentração encerra imediatamente se você conjurar outra magia com Concentração, ficar Incapacitado, morrer ou falhar no TR de Constituição ao sofrer dano.",
      bullets: [
        "Armadura sem proficiência: impede conjurar qualquer magia e impõe Desvantagem em testes/ataques de FOR e DES.",
        "Mão livre: componente Somático exige 1 mão livre (a mesma mão pode segurar o Foco se a magia também tiver componente Material)."
      ]
    },
    {
      id: "mg_reliquias_evolucao",
      category: "magia",
      title: "Evolução, Ritual de Ascensão & Relíquias (Graus I–V)",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      ruleFlagKey: "highLoot",
      summary: "Marcos (Nv. 4, 8, 12, 16, 19 + extras de classe) escolhem entre ASI (+2), Talento OU Despertar/Evoluir Relíquia.",
      campaignText: "PRIORIDADE DA CAMPANHA: (1) Ascensão sobe 1 nível por vez; PV por Média Fixa ou Rolagem com 1 rerrolagem automática se cair 1. (2) Nos Marcos de Evolução, o jogador escolhe 1 via: +2 Atributos (ASI), 1 Talento elegível OU 1 Despertar/Evolução de Relíquia (Graus I–V nos Nv. 4, 8, 12, 16 e 19). (3) Regra Anti-Combo: no máximo 1 equipamento em Grau II+. (4) No Modo High Loot (ativo por padrão), Relíquias dão +1 Atributo apenas nos Graus I, III e V (sem +1 em II e IV). (5) Novos talentos e proficiências em ferramentas são bloqueados fora dos marcos de evolução.",
      phbText: "Regra base PHB 5.5e: nos níveis de Incremento de Atributo (ASI), escolhe-se apenas entre +2 Atributos ou 1 Talento."
    },
    {
      id: "mg_bancadas_cozinha",
      category: "magia",
      title: "As 6 Bancadas do Jogador & Validade 24h",
      badge: "⚡ Regra da Campanha",
      priorityOverride: true,
      summary: "Trava Dupla obrigatória (Proficiência + Kit físico no Inventário); Refeições Monstruosas expiram em 24h no Relógio.",
      campaignText: "PRIORIDADE DA CAMPANHA: Operar qualquer uma das 6 Bancadas (Forja D–C, Herbalismo, Venenos, Bombas, Cozinha Monstruosa, Artífice/Xamã) exige simultaneamente a proficiência na ferramenta E a posse física do kit no Inventário. Pratos e Petiscos da Cozinha Monstruosa perdem o efeito mágico após 24 horas sincronizadas com o Relógio da Campanha. Curandeiro Nv.10+ desbloqueia o Ramo Marrom Coringa (substitui qualquer cor).",
      phbText: "Regra base PHB 5.5e: proficiência em ferramenta concede +BP nos testes (e Vantagem se também tiver proficiência na perícia associada)."
    },

    /* ================= CDS, PERÍCIAS & INTERAÇÃO SOCIAL ================= */
    {
      id: "sc_tabela_cds",
      category: "social",
      title: "Tabela Oficial de Dificuldades (CD)",
      badge: "PHB 5.5e",
      summary: "Guia rápido de CDs para arbitrar qualquer teste em sessão.",
      phbText: "Use Percepção Passiva (10 + bônus de Percepção; ±5 se Vantagem/Desvantagem) para notar emboscadas e segredos sem precisar pedir rolagem.",
      bullets: [
        "CD 5 — Muito Fácil (escalar corda com nós, lembrar fato óbvio).",
        "CD 10 — Fácil (ouvir conversa atrás de porta fina, pular riacho).",
        "CD 15 — Média (arrombar cadeado padrão, Esconder-se, Influenciar NPC Indiferente).",
        "CD 20 — Difícil (nadar contra correnteza forte, desarmar armadilha complexa).",
        "CD 25 — Muito Difícil (escalar parede lisa molhada, convencer nobre hostil).",
        "CD 30 — Quase Impossível (saltar abismo extremo, decifrar língua morta sem pista)."
      ]
    },
    {
      id: "sc_inspiracao_grupo",
      category: "social",
      title: "Inspiração Heroica (5.5e) & Testes em Grupo",
      badge: "PHB 5.5e",
      summary: "Na 5.5e, Inspiração Heroica permite rerrolar QUALQUER dado imediatamente após ver o resultado.",
      phbText: "Um jogador só pode guardar 1 Inspiração Heroica (Humanos ganham 1 a cada Descanso Longo). Se ganhar outra enquanto já possui, pode passá-la a um aliado. Em Testes em Grupo, o grupo tem sucesso se pelo menos metade dos participantes passar na CD."
    }
  ];

  /* --------------------------------------------------------------------------
     2. AS 15 CONDIÇÕES OFICIAIS DO PHB 5.5e (UNIFICADAS COM AS 11 DA CAMPANHA)
     -------------------------------------------------------------------------- */
  const STANDARD_CONDITIONS = [
    { id: "agarrado",     icon: "🤼", name: "Agarrado (Grappled)",       effect: "Deslocamento vira 0 m (não pode aumentar). Desvantagem em ataques contra qualquer alvo exceto quem o agarra. Move-se junto se o agarrador se mover (custo dobrado para o agarrador)." },
    { id: "amedrontado",  icon: "😱", name: "Amedrontado (Frightened)",  effect: "Desvantagem em testes de atributo e ataques enquanto a fonte do medo estiver na linha de visão. Não pode se mover voluntariamente para mais perto da fonte do medo." },
    { id: "atordoado",    icon: "💫", name: "Atordoado (Stunned)",       effect: "Incapacitado (sem Ações, Bônus ou Reações). Falha automaticamente em TR de FOR e DES. Ataques contra a criatura têm Vantagem." },
    { id: "caido",        icon: "⬇️", name: "Caído (Prone)",             effect: "Só pode rastejar (+1,5 m/1,5 m) ou gastar metade do deslocamento para levantar. Desvantagem nos ataques. Ataques a até 1,5 m têm Vantagem contra você; ataques a mais de 1,5 m têm Desvantagem." },
    { id: "cego",         icon: "🙈", name: "Cego (Blinded)",            effect: "Falha automaticamente em testes que exijam visão. Seus ataques têm Desvantagem; ataques contra você têm Vantagem." },
    { id: "enfeiticado",  icon: "💘", name: "Enfeitiçado (Charmed)",     effect: "Não pode atacar nem mirar habilidades/efeitos nocivos no encantador. O encantador tem Vantagem em testes sociais contra você." },
    { id: "envenenado",   icon: "🤢", name: "Envenenado (Poisoned)",     effect: "Desvantagem em jogadas de ataque e testes de atributo." },
    { id: "exaustao",     icon: "🥵", name: "Exaustão (Exhaustion 5.5e)",effect: "Acumula de 1 a 6. Cada nível impõe −2 em todos os Testes d20 e −1,5 m no deslocamento. Nível 6 = Morte. Descanso Longo reduz 1 nível." },
    { id: "impedido",     icon: "🕸️", name: "Impedido (Restrained)",     effect: "Deslocamento vira 0 m. Seus ataques e TR de Destreza têm Desvantagem; ataques contra você têm Vantagem." },
    { id: "incapacitado", icon: "🚫", name: "Incapacitado (Incapacitated)", effect: "Não pode realizar Ações, Ações Bônus nem Reações. Perde Concentração imediatamente. Não pode falar. Desvantagem na Iniciativa." },
    { id: "inconsciente", icon: "💤", name: "Inconsciente (Unconscious)",effect: "Incapacitado, Caído, larga o que segura e não percebe arredores. Falha automática em TR FOR/DES. Ataques têm Vantagem e qualquer acerto a até 1,5 m é Acerto Crítico!" },
    { id: "invisivel",    icon: "👻", name: "Invisível (Invisible 5.5e)",effect: "Vantagem na Iniciativa. Não pode ser alvo de efeitos que exijam ver o alvo. Seus ataques têm Vantagem e ataques contra você têm Desvantagem (salvo se o inimigo puder vê-lo)." },
    { id: "paralisado",   icon: "⚡", name: "Paralisado (Paralyzed)",    effect: "Incapacitado, não pode se mover nem falar. Falha automática em TR FOR/DES. Ataques têm Vantagem e qualquer acerto a até 1,5 m é Acerto Crítico!" },
    { id: "petrificado",  icon: "🗿", name: "Petrificado (Petrified)",   effect: "Transformado em pedra (peso ×10), Incapacitado, não envelhece. Ataques têm Vantagem; falha automática em TR FOR/DES; Resistência a TODOS os danos e Imunidade a Veneno." },
    { id: "surdo",        icon: "🙉", name: "Surdo (Deafened)",          effect: "Não pode ouvir e falha automaticamente em testes de atributo que dependam da audição." }
  ];

  function getTopicsByCategory(catId) {
    if (!catId || catId === "all") return TOPICS.slice();
    return TOPICS.filter((t) => t.category === catId);
  }

  function getPriorityOverrides() {
    return TOPICS.filter((t) => t.priorityOverride);
  }

  global.LIVRO_ALMA_MESTRE_REGRAS_DATA = {
    CATEGORIES,
    TOPICS,
    STANDARD_CONDITIONS,
    getTopicsByCategory,
    getPriorityOverrides
  };
})(window);
