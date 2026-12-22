/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 87: CÓDEX — PHB 2024 & ECONOMIA
   Arquivo: data/codex/phb-regras-economia.js
   Dependências: Nenhuma obrigatória (registra em LIVRO_ALMA_CODEX se existir)
   Conteúdo:
     - 12 Ações Oficiais de Combate (D&D 5.5e / PHB 2024)
     - Regras Essenciais de Mesa (Cobertura, Iluminação, Descansos, Exaustão
       5.5e, Queda, Morte, Concentração, Ocultação e Regra de Carga da Mesa)
     - Economia das 5 Moedas (PC/PP/PE/PO/PL), Despesas de Estilo de Vida,
       Hospedagem, Serviços, Montarias, Veículos e Equipamentos de Aventura
   ============================================================================ */

(function (global) {
  "use strict";

  const COMBAT_ACTIONS_55E = [
    { id: "act_atacar",     name: "Atacar",     cost: "1 Ação", summary: "Realiza 1 ataque com arma ou Ataque Desarmado (ou múltiplos com Ataque Extra). Pode sacar/guardar 1 arma por ataque e mover-se entre ataques." },
    { id: "act_magia",      name: "Magia",      cost: "1 Ação", summary: "Conjura uma magia de 1 Ação, ativa uma característica mágica ou usa um item mágico que exija a ação Magia." },
    { id: "act_disparada",  name: "Disparada",  cost: "1 Ação", summary: "Ganha movimento extra igual ao seu Deslocamento atual neste turno (após modificadores)." },
    { id: "act_desengajar", name: "Desengajar", cost: "1 Ação", summary: "Seu movimento não provoca Ataques de Oportunidade pelo restante do turno." },
    { id: "act_esquivar",   name: "Esquivar",   cost: "1 Ação", summary: "Até o início do seu próximo turno: ataques contra você sofrem Desvantagem e você tem Vantagem em TR de Destreza." },
    { id: "act_ajudar",     name: "Ajudar",     cost: "1 Ação", summary: "Concede Vantagem no próximo teste de perícia/ferramenta proficiente de um aliado OU distrai 1 inimigo a 1,5 m dando Vantagem ao próximo ataque contra ele." },
    { id: "act_esconder",   name: "Esconder-se",cost: "1 Ação", summary: "Exige Cobertura Total/Três-Quartos ou área Fortemente Obscurecida: teste de Furtividade CD 15 concede a condição Invisível até ser encontrado, atacar ou conjurar com som." },
    { id: "act_influenciar",name: "Influenciar",cost: "1 Ação", summary: "Tenta alterar a atitude (Amigável/Indiferente/Hostil) ou convencer um NPC com Carisma (Persuasão, Enganação, Intimidação, Atuação) ou Sabedoria (Adestrar Animais)." },
    { id: "act_procurar",   name: "Procurar",   cost: "1 Ação", summary: "Usa Sabedoria (Intuição, Medicina, Percepção ou Sobrevivência) para localizar algo escondido, rastros ou ferimentos." },
    { id: "act_estudar",    name: "Estudar",    cost: "1 Ação", summary: "Usa Inteligência (Arcanismo, História, Investigação, Natureza ou Religião) para analisar criaturas, runas, armadilhas ou memórias." },
    { id: "act_utilizar",   name: "Utilizar",   cost: "1 Ação", summary: "Interage com um objeto não mágico (abrir porta trancada, usar Kit de Primeiros Socorros, aplicar veneno de contato/inalação, acender tocha)." },
    { id: "act_preparar",   name: "Preparar",   cost: "1 Ação + Reação", summary: "Define um gatilho perceptível e uma ação (ou movimento) para disparar usando sua Reação antes do início do próximo turno (preparar magia exige Concentração)." }
  ];

  const CORE_RULES_55E = [
    {
      id: "reg_exaustao",
      title: "Exaustão (Regra Atualizada 5.5e)",
      icon: "🥵",
      category: "Sobrevivência",
      bullets: [
        "Escala cumulativa de Nível 1 a Nível 6.",
        "Penalidade em Testes de d20: −2 por nível de Exaustão (aplica-se a jogadas de ataque, testes de habilidade e Testes de Resistência).",
        "Penalidade no Deslocamento: −1,5 metro por nível de Exaustão.",
        "Nível 6 causa Morte imediata.",
        "Concluir um Descanso Longo (com comida e água) remove 1 nível de Exaustão."
      ]
    },
    {
      id: "reg_descansos",
      title: "Descanso Curto & Descanso Longo",
      icon: "⛺",
      category: "Sobrevivência",
      bullets: [
        "Descanso Curto (1 hora): atividade leve; gasta Dados de Vida (rola dado + CON) para recuperar PV; recupera recursos marcados como 'Curto' (ex.: Magia de Pacto, Ki, Retomar Fôlego +1, Fúria +1).",
        "Descanso Longo (8 horas; 4h para Elfos em Transe): restaura TODOS os PV Máximos, TODOS os Dados de Vida gastos (5.5e!), todos os espaços de magia e reduz Exaustão em 1 nível (máx. 1 Descanso Longo a cada 24h)."
      ]
    },
    {
      id: "reg_cobertura",
      title: "Cobertura & Iluminação",
      icon: "🛡️",
      category: "Combate",
      bullets: [
        "Meia Cobertura: +2 na CA e em Testes de Resistência de Destreza.",
        "Três-Quartos de Cobertura: +5 na CA e em Testes de Resistência de Destreza.",
        "Cobertura Total: não pode ser alvo direto de ataques ou magias (ainda pode ser atingido por áreas que contornem).",
        "Levemente Obscurecido (Penumbra/névoa leve): Desvantagem em Percepção visual.",
        "Fortemente Obscurecido (Escuridão/neblina densa): criaturas sem sentido especial sofrem efeito equivalente a Cego ao olhar para dentro."
      ]
    },
    {
      id: "reg_morte_conc",
      title: "Testes contra a Morte & Concentração",
      icon: "💀",
      category: "Combate",
      bullets: [
        "0 PV: cai Inconsciente; no início de cada turno rola 1d20 puro (10+ Sucesso, 9− Falha). 3 Sucessos = Estável; 3 Falhas = Morte. 20 natural = volta com 1 PV! 1 natural = 2 falhas.",
        "Sofrer dano com 0 PV gera 1 falha (2 falhas se for Acerto Crítico; ataques a 1,5 m contra Inconsciente são Críticos!). Dano sobressalente ≥ PV Máximos causa Morte Instantânea.",
        "Concentração: manter 1 magia de Concentração por vez. Ao sofrer dano, faz TR de Constituição CD = maior entre 10 ou metade do dano sofrido (teto CD 30 na 5.5e)."
      ]
    },
    {
      id: "reg_carga_mesa",
      title: "Capacidade de Carga (Regra Oficial da Mesa)",
      icon: "🎒",
      category: "Economia",
      bullets: [
        "Fórmula da campanha: Capacidade Máxima (kg) = 10 × (Força + Constituição) × Multiplicador de Tamanho.",
        "Acima de 100% da capacidade: sobrecarga severa (deslocamento reduzido a 1,5 m e Desvantagem em testes físicos).",
        "Mochila de Carga (Regra da Mesa): capacidade dobrada para 450 kg (peso próprio 7,5 kg; conteúdo interno não soma no peso carregado).",
        "Moedas possuem peso físico real na bolsa (100 moedas = 1 kg), salvo se guardadas em cofre/banco ou recipiente extradimensional."
      ]
    },
    {
      id: "reg_desarmado",
      title: "Ataque Desarmado, Agarrar & Empurrar (5.5e)",
      icon: "🥊",
      category: "Combate",
      bullets: [
        "Na 5.5e, Agarrar e Empurrar são opções diretas do Ataque Desarmado!",
        "Dano: jogada de ataque (FOR + BP) causando 1 + FOR de Concussão (ou dado de Monge/Lutador/Espécie).",
        "Agarrar ou Empurrar: o alvo (até 1 tamanho maior) faz TR de FOR ou DES contra CD = 8 + FOR + BP (em vez de teste resistido de Atletismo).",
        "Empurrar move o alvo 1,5 m para longe OU derruba-o Caído."
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     ECONOMIA DAS 5 MOEDAS, ESTILO DE VIDA, SERVIÇOS & EQUIPAMENTOS DE AVENTURA
     -------------------------------------------------------------------------- */
  const CURRENCY_CONVERSION = [
    { id: "pc", name: "Peça de Cobre (PC)",   inCopper: 1,    inGold: 0.01, summary: "100 PC = 1 PO" },
    { id: "pp", name: "Peça de Prata (PP)",   inCopper: 10,   inGold: 0.1,  summary: "10 PP = 1 PO" },
    { id: "pe", name: "Peça de Electro (PE)", inCopper: 50,   inGold: 0.5,  summary: "2 PE = 1 PO" },
    { id: "po", name: "Peça de Ouro (PO)",    inCopper: 100,  inGold: 1,    summary: "Moeda padrão de aventura" },
    { id: "pl", name: "Peça de Platina (PL)", inCopper: 1000, inGold: 10,   summary: "1 PL = 10 PO" }
  ];

  const LIFESTYLE_EXPENSES = [
    { name: "Miserável",    costPerDay: "0 po",  desc: "Dormindo ao relento ou em ruínas; alto risco de doenças e furtos." },
    { name: "Esquálido",    costPerDay: "1 pp",  desc: "Abrigos precários ou celeiros; comida mínima e proteção quase nula." },
    { name: "Pobre",        costPerDay: "2 pp",  desc: "Estalagem simples, pão e ensopado ralo; roupa remendada." },
    { name: "Modesto",      costPerDay: "1 po",  desc: "Quarto limpo em taverna honesta, refeições quentes e equipamento bem mantido." },
    { name: "Confortável",  costPerDay: "2 po",  desc: "Estalagem de prestígio, boas refeições, roupas novas e contato com mercadores." },
    { name: "Rico",         costPerDay: "4 po",  desc: "Aposentos amplos, empregados, vinhos finos e acesso a círculos de influência." },
    { name: "Aristocrático",costPerDay: "10+ po",desc: "Mansões, banquetes, guarda particular e entrada direta na alta corte." }
  ];

  const ADVENTURING_GEAR_DB = [
    { id: "gear_mochila",     name: "Mochila",                      costPo: 2,   weightKg: 2.5, desc: "Comporta até 15 kg de equipamentos ou 30 litros de volume." },
    { id: "gear_saco_dormir", name: "Saco de Dormir",               costPo: 1,   weightKg: 3.5, desc: "Mantém o aventureiro aquecido em acampamentos ao ar livre." },
    { id: "gear_corda",       name: "Corda de Cânhamo (15 m)",      costPo: 1,   weightKg: 5,   desc: "Corda resistente (2 PV; arrebenta com Atletismo CD 17)." },
    { id: "gear_tocha",       name: "Tocha (pacote com 5)",         costPo: 0.05,weightKg: 2.5, desc: "Cada tocha queima por 1h iluminando 6 m Luz Plena + 6 m Penumbra." },
    { id: "gear_lanterna",    name: "Lanterna Furta-Fogo",          costPo: 10,  weightKg: 1,   desc: "Cone de 18 m Luz Plena + 18 m Penumbra por 6h (1 frasco de óleo)." },
    { id: "gear_oleo",        name: "Óleo (frasco)",                costPo: 0.1, weightKg: 0.5, desc: "Combustível de lanterna ou superfície inflamável (+5 Fogo se incendiado)." },
    { id: "gear_racao",       name: "Rações de Viagem (1 dia)",     costPo: 0.5, weightKg: 1,   desc: "Alimento seco e nutritivo suficiente para 1 dia completo de marcha." },
    { id: "gear_cantil",      name: "Cantil (2 litros)",            costPo: 0.2, weightKg: 2.5, desc: "Armazena água potável para meio dia de viagem sob calor moderado." },
    { id: "gear_socorros",    name: "Kit de Primeiros Socorros (10 usos)", costPo: 5, weightKg: 1.5, desc: "Ação Utilizar estabiliza criatura com 0 PV sem exigir teste de Medicina." },
    { id: "gear_escalada",    name: "Kit de Escalada",              costPo: 25,  weightKg: 6,   desc: "Pítons, luvas e arnês: impede quedas acima de 7,5 m do ponto de ancoragem." },
    { id: "gear_pocao_cura",  name: "Poção de Cura (Comum)",        costPo: 50,  weightKg: 0.25,desc: "Ação Bônus (5.5e!): recupera 2d4 + 2 Pontos de Vida." },
    { id: "gear_antitoxina",  name: "Antitoxina",                   costPo: 50,  weightKg: 0.1, desc: "Ação Bônus: Vantagem em TR contra Veneno por 1 hora." },
    { id: "gear_agua_benta",  name: "Água Benta (frasco)",          costPo: 25,  weightKg: 0.5, desc: "Arremesso 6 m (TR DES): 2d8 Radiante em Corruptores e Mortos-Vivos." },
    { id: "gear_acido",       name: "Ácido (frasco)",               costPo: 25,  weightKg: 0.5, desc: "Arremesso 6 m (TR DES): 2d6 Ácido em 1 alvo." },
    { id: "gear_fogo_alq",    name: "Fogo Alquímico (frasco)",      costPo: 50,  weightKg: 0.5, desc: "Arremesso 6 m (TR DES): 1d4 Fogo + condição Queimando (1d4/turno)." },
    { id: "gear_estrepes",    name: "Estrepes (bolsa com 20)",      costPo: 1,   weightKg: 1,   desc: "Cobre quadrado de 1,5 m: TR DES CD 15 ou 1 Perfurante e deslocamento 0." },
    { id: "gear_esferas",     name: "Esferas de Metal (bolsa)",     costPo: 1,   weightKg: 1,   desc: "Cobre quadrado de 3 m: TR DES CD 10 ou cai Caído." },
    { id: "gear_algemas",     name: "Algemas de Ferro",             costPo: 2,   weightKg: 3,   desc: "Prendem criatura Média/Pequena (CD 20 escapar / CD 15 Ladrão)." },
    { id: "gear_pe_cabra",    name: "Pé de Cabra",                  costPo: 2,   weightKg: 2.5, desc: "Concede Vantagem em testes de Força onde alavancagem possa ser aplicada." },
    { id: "gear_gancho",      name: "Gancho de Escalada",           costPo: 2,   weightKg: 2,   desc: "Arremessado com corda (Acrobacia CD 13) para ancorar em beirais." },
    { id: "gear_tenda",       name: "Tenda (2 pessoas)",            costPo: 2,   weightKg: 10,  desc: "Abrigo simples de lona contra chuva e vento moderado." },
    { id: "gear_grimorio",    name: "Grimório em Branco",           costPo: 50,  weightKg: 1.5, desc: "100 páginas de pergaminho tratado para registro de magias de Mago." }
  ];

  const MOUNTS_AND_SERVICES = [
    { kind: "Montaria", name: "Mula / Burro",          costPo: 8,    note: "Desl. 12 m • Capacidade 210 kg (Besta de Carga)." },
    { kind: "Montaria", name: "Pônei",                 costPo: 30,   note: "Desl. 12 m • Capacidade 112 kg." },
    { kind: "Montaria", name: "Cavalo de Carga",       costPo: 50,   note: "Desl. 12 m • Capacidade 270 kg." },
    { kind: "Montaria", name: "Cavalo de Montaria",    costPo: 75,   note: "Desl. 18 m • Capacidade 240 kg." },
    { kind: "Montaria", name: "Cavalo de Guerra",      costPo: 400,  note: "Desl. 18 m • Capacidade 270 kg • Investida Atropeladora." },
    { kind: "Montaria", name: "Sela Militar / Alforje",costPo: 20,   note: "Vantagem contra ser derrubado da montaria (+4 po por par de alforjes)." },
    { kind: "Serviço",  name: "Estalagem (1 noite)",   costPo: 0.5,  note: "5 pp (Modesta) a 4 po (Rica) por noite." },
    { kind: "Serviço",  name: "Refeição Quente",       costPo: 0.3,  note: "3 pp (Modesta) a 2 po (Banquete)." },
    { kind: "Serviço",  name: "Estábulo & Ração (dia)",costPo: 0.5,  note: "5 pp por montaria/dia." },
    { kind: "Serviço",  name: "Trabalhador / Guia (dia)",costPo: 2,  note: "2 pp (não qualificado) ou 2 po/dia (qualificado / mercenário)." },
    { kind: "Serviço",  name: "Passagem de Navio",     costPo: 0.1,  note: "1 pp por quilômetro (0,1 po/km)." }
  ];

  const API = {
    COMBAT_ACTIONS_55E,
    CORE_RULES_55E,
    CURRENCY_CONVERSION,
    LIFESTYLE_EXPENSES,
    ADVENTURING_GEAR_DB,
    MOUNTS_AND_SERVICES
  };

  global.LIVRO_ALMA_PHB_REGRAS = API;
  if (!global.LIVRO_ALMA_CODEX) global.LIVRO_ALMA_CODEX = {};
  global.LIVRO_ALMA_CODEX.phb = API;
})(window);
