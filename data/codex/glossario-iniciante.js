/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 89: GLOSSÁRIO VIVO PARA INICIANTES
   Arquivo: data/codex/glossario-iniciante.js
   Dependência opcional: js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
   Responsabilidades (Fix B0.4):
     - Fornecer 40 verbetes claros, diretos e amigáveis para jogadores novos
       em D&D 5.5e e nas mecânicas exclusivas do Livro da Alma v4.2
     - Registrar-se automaticamente em `LIVRO_ALMA_GLOSSARY_INLINE` (se já
       carregado) para ativar os termos clicáveis inline em toda a interface
   ============================================================================ */

(function (global) {
  "use strict";

  const GLOSSARY_TERMS = [
    /* ==================== COMBATE & TESTES (14) ==================== */
    { id: "gl_ca", term: "CA", aliases: ["Classe de Armadura"], category: "Combate",
      summary: "Dificuldade que um inimigo precisa igualar ou superar no d20 + bônus para acertar você.",
      example: "Se sua CA é 16, um ataque inimigo que soma 16 acerta; 15 erra." },
    { id: "gl_bp", term: "BP", aliases: ["Bônus de Proficiência"], category: "Base",
      summary: "Valor que cresce com seu Nível Total (+2 no Nv.1–4, +3 no 5–8, +4 no 9–12, +5 no 13–16, +6 no 17–20) e soma em tudo que você sabe fazer bem.",
      example: "No nível 5 (BP +3), você soma +3 nos ataques com armas proficientes e perícias treinadas." },
    { id: "gl_cd", term: "CD", aliases: ["Classe de Dificuldade"], category: "Base",
      summary: "Número alvo que um Teste de d20 precisa igualar ou superar para ter sucesso.",
      example: "CD 15 em Furtividade significa que d20 + bônus precisa dar 15 ou mais." },
    { id: "gl_tr", term: "TR", aliases: ["Teste de Resistência", "Salvaguarda"], category: "Combate",
      summary: "Rolagem defensiva (1d20 + atributo + BP se proficiente) para evitar ou reduzir efeitos de magias, venenos e armadilhas.",
      example: "Bola de Fogo pede TR de Destreza: passar reduz o dano pela metade." },
    { id: "gl_vantagem", term: "Vantagem", aliases: ["Desvantagem"], category: "Base",
      summary: "Vantagem: rola 2d20 e usa o MAIOR resultado. Desvantagem: rola 2d20 e usa o MENOR. Se tiver ambas ao mesmo tempo, elas se anulam.",
      example: "Atacar um alvo Caído a 1,5 m dá Vantagem; atacar um alvo Invisível dá Desvantagem." },
    { id: "gl_iniciativa", term: "Iniciativa", aliases: [], category: "Combate",
      summary: "Teste de Destreza (1d20 + DES + bônus) feito no início do combate para definir a ordem dos turnos.",
      example: "Quem tirar o maior total age primeiro em todas as rodadas." },
    { id: "gl_acao_bonus", term: "Ação Bônus", aliases: ["Bônus"], category: "Combate",
      summary: "Ação rápida extra (máx. 1 por turno) que só pode ser usada se uma habilidade, magia ou arma com propriedade Leve liberar.",
      example: "Palavra Curativa, Fúria do Bárbaro e beber Poção de Cura na 5.5e usam Ação Bônus." },
    { id: "gl_reacao", term: "Reação", aliases: ["Ataque de Oportunidade", "AdO"], category: "Combate",
      summary: "Resposta instantânea (máx. 1 por rodada) disparada por um gatilho fora do seu turno, como Escudo Arcano ou Ataque de Oportunidade.",
      example: "Quando um inimigo sai do seu alcance sem usar Desengajar, você usa sua Reação para atacá-lo." },
    { id: "gl_critico", term: "Acerto Crítico", aliases: ["Crítico"], category: "Combate",
      summary: "Tirar 20 natural no ataque (ou 19–20 com habilidades especiais): acerta automaticamente e dobra todos os DADOS de dano da jogada.",
      example: "Uma Espada Longa (1d8+3) em Crítico rola 2d8+3." },
    { id: "gl_pv_temp", term: "PV Temporários", aliases: ["PV Temp"], category: "Combate",
      summary: "Escudo extra de vida absorvido antes dos seus PV reais. Não acumula entre fontes diferentes (você escolhe ficar com o maior valor).",
      example: "Se você tem 5 PV Temp e ganha 8 PV Temp, passa a ter 8 (não 13)." },
    { id: "gl_resistencia", term: "Resistência", aliases: ["Vulnerabilidade", "Imunidade"], category: "Combate",
      summary: "Resistência reduz o dano daquele tipo pela METADE (arredondado para baixo). Vulnerabilidade DOBRA o dano. Imunidade reduz a ZERO.",
      example: "Sofrer 15 de Fogo com Resistência a Fogo causa apenas 7 de dano." },
    { id: "gl_maestria", term: "Maestria em Armas", aliases: ["Maestria"], category: "Combate",
      summary: "Técnica especial de cada arma na 5.5e (como Ágil, Afligir, Derrubar, Empurrar, Garra, Lentidão, Raspar e Trespassar) liberada por classes marciais ou talento.",
      example: "Com Maestria Ágil na Adaga, o ataque extra de duas armas entra na própria ação Atacar, deixando sua Ação Bônus livre." },
    { id: "gl_acuidade", term: "Acuidade", aliases: [], category: "Combate",
      summary: "Propriedade de arma que permite escolher entre Força OU Destreza para a jogada de ataque e para o dano.",
      example: "Adagas, Rapieiras e Espadas Curtas possuem Acuidade." },
    { id: "gl_ensanguentado", term: "Ensanguentado", aliases: [], category: "Combate",
      summary: "Estado oficial da 5.5e quando uma criatura está com 50% ou menos dos seus Pontos de Vida Máximos.",
      example: "Um personagem com 40 PV Máximos fica Ensanguentado ao chegar a 20 PV ou menos." },

    /* ==================== MAGIA & CONJURAÇÃO (8) ==================== */
    { id: "gl_truque", term: "Truque", aliases: ["Círculo 0"], category: "Magia",
      summary: "Magia de nível 0 que pode ser conjurada à vontade, quantas vezes quiser, sem gastar Espaços de Magia.",
      example: "Raio de Fogo, Orientação e Rajada Mística escalam automaticamente nos níveis 5, 11 e 17." },
    { id: "gl_espaco_magia", term: "Espaço de Magia", aliases: ["Slot"], category: "Magia",
      summary: "Energia gasta para conjurar magias de 1º a 9º círculo. Recupera no Descanso Longo (ou no Descanso Curto para Magia de Pacto).",
      example: "Você pode usar um espaço de 3º círculo para lançar uma magia de 1º círculo mais forte (Upcast)." },
    { id: "gl_concentracao", term: "Concentração", aliases: [], category: "Magia",
      summary: "Algumas magias duradouras exigem foco contínuo: só pode manter 1 ativa por vez e sofrer dano exige TR de Constituição (CD 10 ou metade do dano).",
      example: "Lançar Bênção enquanto mantém Escudo da Fé encerra Escudo da Fé imediatamente." },
    { id: "gl_ritual", term: "Ritual", aliases: [], category: "Magia",
      summary: "Magias com a etiqueta Ritual podem ser lançadas levando +10 minutos extras SEM gastar nenhum Espaço de Magia.",
      example: "Detectar Magia e Identificação são muito usadas como Ritual fora de combate." },
    { id: "gl_sintonizacao", term: "Sintonização", aliases: ["Sintonizar"], category: "Magia",
      summary: "Vínculo mágico feito durante um Descanso Curto para ativar itens poderosos ou Relíquias despertas (limite padrão: 3 itens; Artífice chega até 6).",
      example: "Você precisa estar sintonizado em uma arma de Grau I+ para usar seus poderes mágicos." },
    { id: "gl_magia_pacto", term: "Magia de Pacto", aliases: [], category: "Magia",
      summary: "Conjuração especial do Bruxo e do Xamã: menos espaços, sempre lançados no círculo máximo disponível, mas todos recuperam em Descanso Curto!",
      example: "Um Bruxo Nv. 5 tem 2 espaços de 3º círculo e recupera ambos descansando 1 hora." },
    { id: "gl_foco_conjuracao", term: "Foco de Conjuração", aliases: ["Foco Arcano", "Símbolo Sagrado"], category: "Magia",
      summary: "Objeto mágico (Cajado, Orbe, Amuleto, Totem ou Instrumento Musical) que substitui componentes materiais sem preço listado em moedas.",
      example: "Se o componente exige 'diamante de 300 po', o Foco não substitui; se exige 'pitada de enxofre', substitui." },
    { id: "gl_emanacao", term: "Emanação", aliases: [], category: "Magia",
      summary: "Área de efeito da 5.5e que irradia em todas as direções a partir de você (ou de um ponto) e se move junto com você.",
      example: "Espíritos Guardiões cria uma Emanação de 4,5 m ao seu redor." },

    /* ==================== EVOLUÇÃO & SOBREVIVÊNCIA (7) ==================== */
    { id: "gl_especializacao", term: "Especialização", aliases: ["Expertise"], category: "Personagem",
      summary: "Dobra o seu Bônus de Proficiência (2× BP) em uma perícia em que você já seja proficiente.",
      example: "Com BP +3 e Especialização em Furtividade, você soma +6 + mod. de Destreza." },
    { id: "gl_inspiracao_heroica", term: "Inspiração Heroica", aliases: ["Inspiração"], category: "Personagem",
      summary: "Recurso especial (Humanos ganham todo Descanso Longo na 5.5e): gaste imediatamente após qualquer rolagem para rerrolar o dado!",
      example: "Tirou 2 em um TR crucial? Gaste sua Inspiração Heroica e role o d20 de novo." },
    { id: "gl_exaustao", term: "Exaustão", aliases: [], category: "Sobrevivência",
      summary: "Cansaço acumulado de Nível 1 a 6 na 5.5e: cada nível aplica −2 em todos os d20 e −1,5 m no deslocamento. Nível 6 = Morte. Descanso Longo reduz 1 nível.",
      example: "Com 2 níveis de Exaustão, você tem −4 nos d20 e −3 m de deslocamento." },
    { id: "gl_dado_vida", term: "Dado de Vida", aliases: ["Dados de Vida", "DV"], category: "Sobrevivência",
      summary: "Reserva de recuperação igual ao seu nível (d6 a d12 conforme a classe). Gasta no Descanso Curto para curar PV; recupera TODOS no Descanso Longo (5.5e).",
      example: "Um Guerreiro Nv. 4 tem 4d10 Dados de Vida." },
    { id: "gl_descanso_curto", term: "Descanso Curto", aliases: [], category: "Sobrevivência",
      summary: "Pausa de 1 hora sem combate para gastar Dados de Vida e recarregar habilidades rápidas (Ki, Pacto, Surto de Ação, +1 Fúria).",
      example: "Após uma luta dura na masmorra, 1 hora de Descanso Curto recompõe o grupo." },
    { id: "gl_descanso_longo", term: "Descanso Longo", aliases: [], category: "Sobrevivência",
      summary: "Repouso de 8 horas (4h para Elfos) que restaura todos os PV, todos os Dados de Vida, todos os slots de magia e cura 1 nível de Exaustão.",
      example: "Só é possível aproveitar 1 Descanso Longo a cada 24 horas." },
    { id: "gl_terreno_dificil", term: "Terreno Difícil", aliases: [], category: "Combate",
      summary: "Lama, escombros, neve profunda ou vinhas: cada 1,5 m percorrido custa 3 m do seu deslocamento.",
      example: "Com 9 m de deslocamento, você anda apenas 4,5 m em Terreno Difícil." },

    /* ==================== MECÂNICAS DA CAMPANHA v4.2 (11) ==================== */
    { id: "gl_pde", term: "PDE", aliases: ["Pontos de Equipamento"], category: "Campanha",
      summary: "Valor base em peças de ouro de uma arma/item (somado às suas modificações) usado na Oficina NPC para multiplicar pelo custo do Material.",
      example: "Espada Longa (PDE 15 po) forjada em Aço (30×) custa 450 po na Oficina NPC." },
    { id: "gl_dureza", term: "Dureza", aliases: ["Durabilidade", "Desgaste"], category: "Campanha",
      summary: "Dado de resistência física do material (d4 a d100; ∞ é indestrutível). Falhar no teste causa −1 de Desgaste (ao chegar em −5, o item quebra).",
      example: "Passar Óleo de Linhaça Fervido protege o equipamento por 7 dias e evita o 1º desgaste." },
    { id: "gl_obra_prima", term: "Obra-Prima", aliases: [], category: "Campanha",
      summary: "Equipamento forjado com 20 natural (sem Pressa) por um artesão: concede +1 adicional no bônus do material (teto máximo +3).",
      example: "Uma espada de Aço (+1) Obra-Prima torna-se +2!" },
    { id: "gl_orbe_essencia", term: "Orbe de Essência", aliases: ["Orbe"], category: "Campanha",
      summary: "Catalisador mágico raro usado na Oficina NPC para encantar equipamentos pagando apenas 1× o custo base (em vez de 3× pagando só em moedas).",
      example: "Encantar Raro custa 2.000 po com 1 Orbe Raro, ou 6.000 po só em moedas." },
    { id: "gl_tier_ss", term: "Tier SS", aliases: ["Tier SA"], category: "Campanha",
      summary: "Equipamento lendário criado na Oficina NPC fundindo 2 materiais Tier S (Tier SS) ou 1 material Tier S com outro material (Tier SA), até 4 materiais.",
      example: "Adamante + Aço Negro forma uma lâmina Tier SS indestrutível que absorve elementos." },
    { id: "gl_grau_reliquia", term: "Grau de Relíquia", aliases: ["Despertar", "Patente de Maestria"], category: "Campanha",
      summary: "Evolução individual de um equipamento seu nos níveis 4, 8, 12, 16 e 19 (Graus I a V), liberando bônus mágico, elemento, cargas e Trilha irreversível.",
      example: "Pela regra Anti-Combo, você pode ter apenas 1 equipamento desperto em Grau II+." },
    { id: "gl_high_loot", term: "High Loot", aliases: [], category: "Campanha",
      summary: "Regra padrão da campanha para campanhas ricas em itens mágicos: desativa o +1 de Atributo dos Graus II e IV no Despertar de Relíquias.",
      example: "No modo High Loot, Graus I, III e V ainda concedem +1 de Atributo." },
    { id: "gl_ramos", term: "Ramos", aliases: ["Ramo Marrom"], category: "Campanha",
      summary: "Ervas coloridas (8 cores em 1d20) usadas em Herbalismo, Venenos, Bombas, Temperos e Xamã. O Ramo Marrom (coringa) é exclusivo de Curandeiro Nv. 10+.",
      example: "Ramos comuns (Amarelo/Verde/Laranja/Roxo) custam 5 po; raros (Branco/Preto) custam 150 po." },
    { id: "gl_titulos", term: "Título", aliases: ["Títulos", "Patamares"], category: "Campanha",
      summary: "Condecorações, bênçãos ou marcas infames concedidas exclusivamente pelo Mestre (150 Títulos em 6 Patamares: Harpia → Marut), sem limite numérico.",
      example: "Títulos como 'Abençoado', 'Venenoso' ou 'Foragido' aplicam efeitos diretos na sua ficha." },
    { id: "gl_trava_dupla", term: "Trava Dupla", aliases: [], category: "Campanha",
      summary: "Regra de realismo das 6 Bancadas: para fabricar algo, você precisa ter PROFICIÊNCIA na ferramenta E carregá-la fisicamente no Inventário.",
      example: "Sem Kit de Alquimista na mochila, tentar montar uma bomba causa explosão imediata!" },
    { id: "gl_ignicao", term: "Ignição", aliases: ["Emperrado", "Rajada"], category: "Campanha",
      summary: "Propriedade das Armas de Fogo do Guia: exige pólvora para disparar. Tirar valor igual ou menor que o limite de Emperrado trava a arma até gastar ação para limpar.",
      example: "Usar Pólvora Refinada reduz o risco de Emperrado; Coronha Reforçada anula recuo." }
  ];

  const BY_ID = {};
  const BY_NORM = {};
  GLOSSARY_TERMS.forEach((g) => {
    BY_ID[g.id] = g;
    BY_NORM[normalizeKey(g.term)] = g;
    (g.aliases || []).forEach((al) => { BY_NORM[normalizeKey(al)] = g; });
  });

  function normalizeKey(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function search(query, category) {
    const q = normalizeKey(query || "");
    return GLOSSARY_TERMS.filter((g) => {
      if (category && category !== "all" && g.category !== category) return false;
      if (!q) return true;
      const hay = normalizeKey(`${g.term} ${(g.aliases || []).join(" ")} ${g.summary} ${g.example || ""}`);
      return hay.includes(q);
    });
  }

  const API = {
    LIST: GLOSSARY_TERMS,
    BY_ID,
    CATEGORIES: ["Base", "Combate", "Magia", "Personagem", "Sobrevivência", "Campanha"],
    getById: (id) => BY_ID[id] || null,
    findByTerm: (t) => BY_NORM[normalizeKey(t)] || null,
    search
  };

  global.LIVRO_ALMA_GLOSSARIO = API;
  if (!global.LIVRO_ALMA_CODEX) global.LIVRO_ALMA_CODEX = {};
  global.LIVRO_ALMA_CODEX.glossario = API;

  // Registra automaticamente no motor de Glossário Vivo Inline (Onda 1 — Fix B0.4)
  if (global.LIVRO_ALMA_GLOSSARY_INLINE && typeof global.LIVRO_ALMA_GLOSSARY_INLINE.registerTerms === "function") {
    global.LIVRO_ALMA_GLOSSARY_INLINE.registerTerms(GLOSSARY_TERMS);
  }
})(window);
