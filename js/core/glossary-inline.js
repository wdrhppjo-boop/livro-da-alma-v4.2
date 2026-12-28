/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 5, ENTREGA 5.1: GLOSSÁRIO VIVO UNIVERSAL
   Arquivo: js/core/glossary-inline.js
   Exportação Global: window.LIVRO_ALMA_GLOSSARY_INLINE
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/art-engine.js (LIVRO_ALMA_ART — miniaturas na janela informativa)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - js/ui/codex-ui.js (LIVRO_ALMA_CODEX_UI)
     - Bancos indexados: LIVRO_ALMA_GLOSSARIO, GRIMORIO_REGRAS, GRIMORIO_MODS,
       GRIMORIO_MATERIAIS, GRIMORIO_ARMAS, LIVRO_ALMA_MAGIAS, LIVRO_ALMA_TALENTOS,
       LIVRO_ALMA_ESPECIES, LIVRO_ALMA_ORIGENS, LIVRO_ALMA_CLASSES,
       LIVRO_ALMA_TITULOS, LIVRO_ALMA_REGISTRO_ITENS_MAGICOS, LIVRO_ALMA_MONSTROS
   Novidades v7.2 (Lote 5):
     - Indexador Multi-Banco Universal com prioridades de resolução
     - Fronteiras Unicode reais (\p{L} / \p{N} / \p{M}) para português acentuado
     - Algoritmo Longest-Match-First com eliminação de sobreposições
     - Janela informativa com hiperligações recursivas e histórico (← Voltar / →)
     - Trava Zero-Spoiler estrita em Materiais, Títulos, Itens Mágicos e Bestiário
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. GUIA RÁPIDO DE AÇÕES DE COMBATE 2024 (PHB 2024 • SISTEMA MÉTRICO)
     -------------------------------------------------------------------------- */
  const ACTIONS_2024 = [
    {
      id: "act_atacar",
      name: "Atacar",
      icon: "⚔️",
      cost: "Ação",
      group: "Ofensiva",
      skills: "Ataque com Arma / Golpe Desarmado",
      summary: "Realiza 1 ataque com arma ou Golpe Desarmado (pode sacar ou guardar 1 arma como parte do ataque; aplica Maestria de Arma se dominar).",
      rule: "Na 5.5e, você pode intercalar seu movimento entre ataques (com Ataque Extra) e substituir um ataque por Agarrar ou Empurrar usando Golpe Desarmado."
    },
    {
      id: "act_agarrar",
      name: "Agarrar",
      icon: "🤼",
      cost: "Golpe Desarmado (Ação / 1 Ataque)",
      group: "Ofensiva",
      skills: "TR FOR ou DES do alvo (CD 8 + FOR + BP)",
      summary: "Tenta segurar uma criatura até 1 tamanho maior que você a 1,5 m com 1 mão livre.",
      rule: "Na 5.5e, Agarrar NÃO é mais disputa de Atletismo: o alvo faz um Teste de Resistência de Força ou Destreza contra CD = 8 + seu mod. de Força + BP. Se falhar, fica Agarrado (deslocamento 0; você pode arrastá-lo pagando 3 m por 1,5 m). Para escapar, o alvo usa sua Ação (Atletismo ou Acrobacia vs mesma CD)."
    },
    {
      id: "act_empurrar",
      name: "Empurrar",
      icon: "💥",
      cost: "Golpe Desarmado (Ação / 1 Ataque)",
      group: "Ofensiva",
      skills: "TR FOR ou DES do alvo (CD 8 + FOR + BP)",
      summary: "Empurra uma criatura até 1 tamanho maior 1,5 m para longe OU derruba-a Caída.",
      rule: "Parte do Golpe Desarmado na 5.5e: o alvo faz TR de Força ou Destreza (CD = 8 + mod. de Força + BP). Em falha, escolha: afastar o alvo 1,5 m de você OU deixá-lo Caído."
    },
    {
      id: "act_magia",
      name: "Magia",
      icon: "🔮",
      cost: "Ação (ou tempo da magia)",
      group: "Arcana & Itens",
      skills: "Conjuração / Item Mágico",
      summary: "Conjura uma magia com tempo de 1 Ação, ativa um traço mágico ou usa um item mágico que exija a ação Magia.",
      rule: "Na 5.5e, você só pode gastar 1 Espaço de Magia por turno (truques e magias sem gasto de espaço continuam liberados no mesmo turno)."
    },
    {
      id: "act_utilizar",
      name: "Utilizar",
      icon: "🧰",
      cost: "Ação",
      group: "Arcana & Itens",
      skills: "Ferramentas / Objeto Mundano",
      summary: "Usa um objeto não mágico ou uma ferramenta (ex.: acionar alavanca, espalhar estrepes/esferas, aplicar óleo, usar Kit de Primeiros Socorros ou Ferramentas de Ladrão).",
      rule: "Substitui o antigo 'Usar um Objeto'. Beber ou administrar uma Poção de Cura passou a ser Ação Bônus na 5.5e; itens mágicos usam a ação Magia."
    },
    {
      id: "act_estudar",
      name: "Estudar",
      icon: "📚",
      cost: "Ação",
      group: "Mental & Social",
      skills: "Arcanismo, História, Investigação, Natureza ou Religião",
      summary: "Analisa uma criatura, fenômeno, pista ou objeto para recordar informações cruciais (fraquezas, resistências, natureza mágica ou segredos).",
      rule: "Ação oficial nova de 2024: o Mestre escolhe a perícia de Inteligência adequada (Arcanismo para construtos/magia/planos; História para eventos/civilizações; Investigação para armadilhas/cifras; Natureza para bestas/plantas/clima; Religião para celestiais/ínferos/mortos-vivos)."
    },
    {
      id: "act_influenciar",
      name: "Influenciar",
      icon: "🗣️",
      cost: "Ação",
      group: "Mental & Social",
      skills: "Enganação, Intimidação, Atuação, Persuasão ou Adestrar Animais",
      summary: "Tenta convencer, intimidar, acalmar ou enganar um monstro ou NPC a agir conforme seu pedido.",
      rule: "Ação oficial nova de 2024: a CD base costuma ser 15 ou o valor de Inteligência do alvo (o que for maior), com Vantagem para criaturas Amigáveis e Desvantagem para Hostis (criaturas Hostis em combate raramente cedem sem barganha real)."
    },
    {
      id: "act_procurar",
      name: "Procurar",
      icon: "🔎",
      cost: "Ação",
      group: "Mental & Social",
      skills: "Intuição, Medicina, Percepção ou Sobrevivência",
      summary: "Dedica atenção ativa para localizar algo escondido, ler intenções, diagnosticar um ferimento ou seguir rastros.",
      rule: "Na 5.5e: Percepção encontra criaturas/objetos ocultos; Intuição lê emoções/mentiras; Medicina avalia doenças ou causas de morte; Sobrevivência rastreia pegadas e ameaças naturais."
    },
    {
      id: "act_esconder",
      name: "Esconder",
      icon: "🥷",
      cost: "Ação",
      group: "Defensiva & Mobilidade",
      skills: "Destreza (Furtividade) CD 15",
      summary: "Tenta ocultar-se fora da linha de visão (Três-Quartos/Cobertura Total ou Área de Escuridão Densa) para adquirir a condição Invisível.",
      rule: "Na 5.5e, o teste mínimo é Furtividade CD 15. Em sucesso, você fica oculto (ganha os benefícios da condição Invisível) e o resultado do seu teste torna-se a CD para inimigos encontrarem você com a ação Procurar (Percepção). Falar alto, atacar ou perder cobertura encerra o efeito."
    },
    {
      id: "act_esquivar",
      name: "Esquivar",
      icon: "🛡️",
      cost: "Ação",
      group: "Defensiva & Mobilidade",
      skills: "Postura Defensiva",
      summary: "Até o início do seu próximo turno, ataques de atacantes visíveis contra você têm Desvantagem e você tem Vantagem em TR de Destreza.",
      rule: "Você perde este benefício se ficar Incapacitado ou se seu deslocamento cair para 0."
    },
    {
      id: "act_desengajar",
      name: "Desengajar",
      icon: "💨",
      cost: "Ação",
      group: "Defensiva & Mobilidade",
      skills: "Recuo Seguro",
      summary: "Seu movimento não provoca Ataques de Oportunidade pelo restante do turno atual.",
      rule: "Ideal para conjuradores ou feridos saírem do alcance de 1,5 m (ou 3 m de criaturas com Alcance) sem sofrer golpes de oportunidade."
    },
    {
      id: "act_disparada",
      name: "Disparada",
      icon: "🏃",
      cost: "Ação",
      group: "Defensiva & Mobilidade",
      skills: "Movimento Extra",
      summary: "Ganha deslocamento extra igual ao seu Deslocamento atual (ex.: +9 m) neste turno, já considerando modificadores.",
      rule: "Se você tiver 9 m de deslocamento, pode mover até 18 m no turno (lembrando que Terreno Difícil custa 3 m por 1,5 m percorridos)."
    },
    {
      id: "act_ajudar",
      name: "Ajudar",
      icon: "🤝",
      cost: "Ação",
      group: "Apoio & Reação",
      skills: "Perícia Proficiente / Distração (1,5 m)",
      summary: "Concede Vantagem ao próximo teste de habilidade de um aliado (exige proficiência na 5.5e) OU ao próximo ataque contra 1 inimigo a 1,5 m de você.",
      rule: "Na 5.5e, para Ajudar em um teste de habilidade, você precisa ter proficiência na perícia ou ferramenta utilizada. Para Ajudar no ataque, basta distrair um inimigo a até 1,5 m de você."
    },
    {
      id: "act_preparar",
      name: "Preparar",
      icon: "⏳",
      cost: "Ação (+ Reação no gatilho)",
      group: "Apoio & Reação",
      skills: "Gatilho Perceptível",
      summary: "Define um gatilho observável e guarda 1 ação (ou movimento até seu deslocamento) para disparar usando sua Reação antes do próximo turno.",
      rule: "Preparar uma magia exige Concentração até o gatilho disparar; se o gatilho não ocorrer até seu próximo turno, o espaço de magia gasto é perdido."
    }
  ];

  /* --------------------------------------------------------------------------
     2. DICIONÁRIO NUCLEAR 5.5e + BESTIÁRIO + AÇÕES 2024 + SISTEMA v7.2
     -------------------------------------------------------------------------- */
  const CORE_TERMS = [
    // Combate & Testes d20
    { term: "Vantagem", category: "Combate", badge: "Teste d20", autoLink: true,
      desc: "Role 2d20 e use o maior resultado. Qualquer Vantagem e qualquer Desvantagem simultâneas se cancelam, voltando a 1d20 normal.",
      example: "Atacar um inimigo Caído a 1,5 m concede Vantagem no ataque." },
    { term: "Desvantagem", category: "Combate", badge: "Teste d20", autoLink: true,
      desc: "Role 2d20 e use o menor resultado. Qualquer Desvantagem e qualquer Vantagem simultâneas se cancelam.",
      example: "Atacar estando Envenenado ou Cego impõe Desvantagem." },
    { term: "Inspiração Heroica", category: "Combate", badge: "5.5e", autoLink: true,
      desc: "Recurso especial (máximo 1 guardado): permite rerrolar qualquer dado recém-jogado (ataque, teste de habilidade, TR ou dano) e ficar com o novo resultado.",
      example: "Tirou 3 em um Teste de Resistência decisivo? Gaste Inspiração Heroica para rerrolar o d20." },
    { term: "Ataque de Oportunidade", aliases: ["Ataques de Oportunidade"], category: "Combate", badge: "Reação", autoLink: true,
      desc: "Quando um inimigo visível sai voluntariamente do seu alcance corpo a corpo sem usar Desengajar, você pode gastar sua Reação para fazer 1 ataque corpo a corpo contra ele.",
      example: "Nas Regras Adicionais, tirar 1 natural ou tentar pegar um item no chão também pode liberar Ataque de Oportunidade." },
    { term: "Ação Bônus", category: "Combate", badge: "Turno", autoLink: true,
      desc: "Uma ação rápida adicional no seu turno, disponível apenas quando uma habilidade, magia, talento ou propriedade (como Leve) especificar seu uso. Limite: 1 por turno.",
      example: "Na 5.5e, beber uma Poção de Cura usa sua Ação Bônus." },
    { term: "Reação", aliases: ["Reações"], category: "Combate", badge: "Turno", autoLink: true,
      desc: "Resposta instantânea a um gatilho específico (no seu turno ou no de outra criatura). Você tem 1 Reação por rodada e a recupera no início do seu próximo turno.",
      example: "Escudo Arcano, Contramagia e Ataque de Oportunidade consomem sua Reação." },
    { term: "Teste de Resistência", aliases: ["Testes de Resistência", "Salvaguarda", "Salvaguardas"], category: "Combate", badge: "TR", autoLink: true,
      desc: "Rolagem defensiva de 1d20 + modificador do atributo exigido (+ BP se proficiente) para evitar ou reduzir efeitos nocivos contra uma Classe de Dificuldade (CD).",
      example: "Bola de Fogo exige TR de Destreza: sucesso reduz o dano pela metade." },
    { term: "Teste contra a Morte", aliases: ["Testes contra a Morte"], category: "Combate", badge: "0 PV", autoLink: true,
      desc: "No início do turno com 0 PV: role 1d20 (10+ = sucesso; 9− = falha). 3 sucessos estabilizam; 3 falhas matam. 20 natural levanta com 1 PV; 1 natural conta 2 falhas.",
      example: "Com a regra secreta da mesa, o Mestre rola em segredo para aumentar a tensão dramática." },
    { term: "Meia Cobertura", category: "Combate", badge: "+2 CA / TR DES", autoLink: true,
      desc: "Obstáculo que cobre pelo menos metade do corpo concede +2 na Classe de Armadura (CA) e +2 em Testes de Resistência de Destreza." },
    { term: "Três-Quartos de Cobertura", category: "Combate", badge: "+5 CA / TR DES", autoLink: true,
      desc: "Obstáculo que cobre cerca de três quartos do corpo concede +5 na Classe de Armadura (CA) e +5 em Testes de Resistência de Destreza." },
    { term: "Cobertura Total", category: "Combate", badge: "Sem Alvo Direto", autoLink: true,
      desc: "Um alvo sob Cobertura Total não pode ser alvejado diretamente por ataques ou magias (embora certas magias de área ainda possam alcançá-lo se contornarem o obstáculo)." },
    { term: "Terreno Difícil", category: "Combate", badge: "Movimento", autoLink: true,
      desc: "Cada 1,5 m movido em Terreno Difícil custa 3 m do seu deslocamento (custo dobrado)." },
    { term: "Acerto Crítico", aliases: ["Acertos Críticos"], category: "Combate", badge: "20 Natural", autoLink: true,
      desc: "Tirar 20 natural no ataque acerta automaticamente e dobra todos os dados de dano rolados no golpe (somando modificadores fixos apenas uma vez)." },

    // Ações de Combate 2024
    { term: "Desengajar", category: "Ações 2024", badge: "Ação", autoLink: true,
      desc: "Ação que impede seu movimento de provocar Ataques de Oportunidade pelo restante do turno." },
    { term: "Disparada", category: "Ações 2024", badge: "Ação", autoLink: true,
      desc: "Ação que concede deslocamento adicional igual ao seu Deslocamento atual neste turno." },
    { term: "Esquivar", category: "Ações 2024", badge: "Ação", autoLink: true,
      desc: "Até o início do seu próximo turno, ataques de atacantes visíveis contra você têm Desvantagem e você tem Vantagem em TR de Destreza." },
    { term: "Estudar", category: "Ações 2024", badge: "Ação 2024", autoLink: true,
      desc: "Ação oficial 2024: faz um teste de Inteligência (Arcanismo, História, Investigação, Natureza ou Religião) para descobrir fraquezas, resistências ou segredos de criaturas e fenômenos." },
    { term: "Influenciar", category: "Ações 2024", badge: "Ação 2024", autoLink: true,
      desc: "Ação oficial 2024: usa Carisma (Enganação, Intimidação, Atuação, Persuasão) ou Adestrar Animais para persuadir ou intimidar um NPC/criatura." },
    { term: "Utilizar", category: "Ações 2024", badge: "Ação 2024", autoLink: true,
      desc: "Ação oficial 2024: interage com um objeto não mágico ou ferramenta (alavancas, óleo, estrepes, Ferramentas de Ladrão). Itens mágicos usam a ação Magia." },
    { term: "Esconder", category: "Ações 2024", badge: "Ação 2024", autoLink: true,
      desc: "Ação oficial 2024: fora da visão inimiga, faça Furtividade CD 15 para ganhar a condição Invisível (oculto) até ser encontrado por Procurar (Percepção), atacar ou falar alto." },
    { term: "Agarrar", category: "Ações 2024", badge: "Golpe Desarmado", autoLink: true,
      desc: "Parte do Golpe Desarmado na 5.5e: alvo até 1 tamanho maior faz TR de FOR ou DES (CD 8 + FOR + BP); em falha, fica Agarrado." },
    { term: "Empurrar", category: "Ações 2024", badge: "Golpe Desarmado", autoLink: true,
      desc: "Parte do Golpe Desarmado na 5.5e: alvo até 1 tamanho maior faz TR de FOR ou DES (CD 8 + FOR + BP); em falha, é afastado 1,5 m ou cai Caído." },

    // Sentidos & Mecânicas do Bestiário 5.5e
    { term: "Visão no Escuro", category: "Sentidos & Bestiário", badge: "Sentido", autoLink: true,
      desc: "Enxerga na Penumbra como Luz Plena e na Escuridão como Penumbra (em tons de cinza) dentro do raio indicado em metros." },
    { term: "Percepção às Cegas", aliases: ["Visão às Cegas"], category: "Sentidos & Bestiário", badge: "Sentido", autoLink: true,
      desc: "Percebe tudo dentro do raio indicado em metros sem depender da visão — ignora escuridão, névoa, Cegueira e criaturas Invisíveis nesse alcance." },
    { term: "Sentido Sísmico", category: "Sentidos & Bestiário", badge: "Sentido", autoLink: true,
      desc: "Detecta a posição exata de criaturas e objetos em movimento que estejam tocando a mesma superfície ou líquido dentro do raio indicado em metros." },
    { term: "Visão Verdadeira", category: "Sentidos & Bestiário", badge: "Sentido", autoLink: true,
      desc: "Enxerga na escuridão normal e mágica, vê criaturas e objetos Invisíveis, detecta ilusões visuais automaticamente, enxerga a forma real de metamorfos e alcança o Plano Etéreo." },
    { term: "Resistência Lendária", category: "Sentidos & Bestiário", badge: "Chefe", autoLink: true,
      desc: "Se a criatura falhar em um Teste de Resistência, pode gastar 1 uso de Resistência Lendária para escolher ter sucesso automaticamente." },
    { term: "Ações Lendárias", aliases: ["Ação Lendária"], category: "Sentidos & Bestiário", badge: "Chefe", autoLink: true,
      desc: "Ações especiais que um chefe pode realizar imediatamente ao final do turno de outra criatura (recupera os usos no início do próprio turno)." },
    { term: "Ações de Covil", aliases: ["Ação de Covil"], category: "Sentidos & Bestiário", badge: "Chefe", autoLink: true,
      desc: "Efeitos ambientais poderosos disparados na contagem de Iniciativa 20 (perdendo empates) quando o chefe luta em seu próprio covil." },
    { term: "Resistência à Magia", category: "Sentidos & Bestiário", badge: "Defesa", autoLink: true,
      desc: "A criatura tem Vantagem em Testes de Resistência contra magias e outros efeitos mágicos." },
    { term: "Ataques Múltiplos", aliases: ["Ataque Múltiplo"], category: "Sentidos & Bestiário", badge: "Bestiário", autoLink: true,
      desc: "Ação exclusiva de monstros que permite desferir múltiplos ataques específicos em uma única Ação no turno (não se aplica a Ataques de Oportunidade)." },
    { term: "Telepatia", category: "Sentidos & Bestiário", badge: "Comunicação", autoLink: true,
      desc: "Comunicação mental silenciosa dentro do alcance em metros com criaturas que compreendam ao menos um idioma." },
    { term: "Imunidade", aliases: ["Imunidades"], category: "Sentidos & Bestiário", badge: "Defesa", autoLink: true,
      desc: "Reduz a zero todo dano do tipo listado ou impede completamente que a condição listada afete a criatura." },
    { term: "Resistência", aliases: ["Resistências"], category: "Sentidos & Bestiário", badge: "Defesa", autoLink: true,
      desc: "Reduz pela metade (arredondado para baixo) todo dano sofrido daquele tipo. Múltiplas resistências ao mesmo tipo não se acumulam." },

    // Siglas (Case-Sensitive)
    { term: "CA", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Classe de Armadura: número mínimo que uma jogada de ataque inimiga precisa igualar ou superar para acertar você.",
      example: "Com CA 17, ataques somando 17+ acertam; 16 ou menos erram." },
    { term: "CD", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Classe de Dificuldade: valor alvo que um teste de habilidade ou Teste de Resistência precisa igualar ou superar para ter sucesso." },
    { term: "BP", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Bônus de Proficiência (+2 no Nv.1–4, +3 no Nv.5–8, +4 no Nv.9–12, +5 no Nv.13–16, +6 no Nv.17–20), somado a ataques, perícias, ferramentas e TRs proficientes." },
    { term: "TR", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Teste de Resistência: 1d20 + modificador do atributo (+ BP se proficiente) contra a CD de uma magia, armadilha ou habilidade." },
    { term: "PV", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Pontos de Vida: medida da vitalidade atual e máxima do personagem. Ao chegar a 0 PV, cai Inconsciente e inicia Testes contra a Morte." },
    { term: "ND", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Nível de Desafio: indicador da ameaça de um monstro em relação a um grupo de 4 aventureiros do mesmo nível." },
    { term: "PDE", category: "Ofícios & Economia", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Preço do Equipamento base usado na Calculadora de Encomendas da Oficina do Mestre: Valor Final = (PDE Base + Modificações) × Multiplicador do Material." },

    // Condições Oficiais 5.5e
    { term: "Agarrado", aliases: ["Agarrada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Deslocamento reduzido a 0, Desvantagem em ataques contra qualquer alvo que não seja quem o agarra, e pode ser arrastado pelo agarrador." },
    { term: "Amedrontado", aliases: ["Amedrontada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Desvantagem em testes de habilidade e jogadas de ataque enquanto a fonte do medo estiver visível; não pode aproximar-se voluntariamente dela." },
    { term: "Atordoado", aliases: ["Atordoada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Fica Incapacitado (sem ações/reações), falha automaticamente em TR de FOR e DES, e ataques contra você têm Vantagem." },
    { term: "Caído", aliases: ["Caída"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Só pode rastejar (custo dobrado) até gastar metade do deslocamento para levantar. Desvantagem nos seus ataques; inimigos a 1,5 m têm Vantagem contra você (à distância têm Desvantagem)." },
    { term: "Cego", aliases: ["Cega"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Não enxerga e falha automaticamente em testes que exijam visão. Seus ataques têm Desvantagem e ataques contra você têm Vantagem." },
    { term: "Enfeitiçado", aliases: ["Enfeitiçada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Não pode atacar nem alvejar o encantador com habilidades/magias nocivas; o encantador tem Vantagem em testes sociais contra você." },
    { term: "Envenenado", aliases: ["Envenenada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Sofre Desvantagem em todas as jogadas de ataque e testes de habilidade enquanto a condição durar." },
    { term: "Exaustão", category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Na 5.5e (níveis 1 a 6): cada nível impõe −2 em TODOS os testes de d20 (ataques, testes e TRs) e −1,5 m de deslocamento. No nível 6 o personagem morre. Descanso Longo reduz 1 nível." },
    { term: "Impedido", aliases: ["Impedida"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Deslocamento cai a 0, seus ataques e TR de DES têm Desvantagem, e jogadas de ataque contra você têm Vantagem." },
    { term: "Incapacitado", aliases: ["Incapacitada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Não pode realizar Ações, Ações Bônus ou Reações, perde Concentração imediatamente e tem Desvantagem na Iniciativa." },
    { term: "Inconsciente", category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Incapacitado, Caído, larga o que segurava, falha em TR FOR/DES, ataques contra você têm Vantagem e qualquer acerto a 1,5 m é Acerto Crítico!" },
    { term: "Invisível", category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Oculto à visão comum; Vantagem na Iniciativa, seus ataques têm Vantagem e ataques contra você têm Desvantagem (contra quem não puder vê-lo)." },
    { term: "Paralisado", aliases: ["Paralisada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Incapacitado, deslocamento 0, falha em TR FOR/DES, ataques contra você têm Vantagem e qualquer acerto a 1,5 m é Acerto Crítico!" },
    { term: "Petrificado", aliases: ["Petrificada"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Transformado em pedra (peso ×10), Incapacitado, falha em TR FOR/DES, Resistência a todos os danos e imune a venenos/doenças." },
    { term: "Surdo", aliases: ["Surda"], category: "Condições", badge: "Condição 5.5e", autoLink: true,
      desc: "Não ouve e falha automaticamente em testes de habilidade que dependam de audição." },

    // Regras Adicionais da Campanha
    { term: "Vulnerável", category: "Regras Adicionais", badge: "Regra dos 50%", autoLink: true,
      desc: "Qualquer criatura com esta condição sofre dano dobrado de todas as fontes (Resistência impede a dobra; Imunidade continua zerando). Ativa-se na rodada seguinte ao ficar com 50% ou menos dos PV máximos." },
    { term: "Hemorragia", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Perde 3 PV no início de cada turno. Estanca com Ação + Medicina CD 12 (automático com Kit de Primeiros Socorros), cura ou cauterização (< 8 dano de Fogo, Frio ou Radiante)." },
    { term: "Queimando", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Sofre 3 de dano de Fogo no início de cada rodada até gastar 1 Ação apagando, sofrer dano de Frio, vento moderado ou ficar Ensopado." },
    { term: "Ensopado", aliases: ["Ensopada"], category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Sofre dano dobrado do próximo dano de Frio ou Elétrico, ou metade do próximo dano de Fogo (encerra após o dano ou em 1 minuto)." },
    { term: "Inflamável", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Coberto por óleo ou álcool: entra imediatamente em Queimando se sofrer dano de Fogo, Elétrico ou Radiante (seca em 30 segundos / 5 rodadas)." },
    { term: "Ferimento Interno", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Ao tentar agir, exige TR de Constituição contra a CD indicada; em falha, perde ações e reações até o início do próximo turno. Cura com magia ou 10 dias de repouso." },
    { term: "Braço Inutilizado", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Não pode usar o braço afetado nem empunhar itens de duas mãos; só segura 1 objeto por vez." },
    { term: "Perna Inutilizada", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Deslocamento reduzido à metade, Desvantagem em TR de Destreza, cai após Disparada e não levanta sem apoio ou muleta." },
    { term: "Manco", aliases: ["Manca"], category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Deslocamento reduzido em 1,5 m; após usar Disparada, deve passar em TR de Destreza CD 15 ou fica Caído." },
    { term: "Mudo", aliases: ["Muda"], category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Incapaz de falar ou conjurar magias que exijam componente Verbal (V)." },
    { term: "Visão Prejudicada", category: "Regras Adicionais", badge: "Condição Humanoide", autoLink: true,
      desc: "Desvantagem em Percepção e Investigação baseadas em visão e metade do alcance em ataques à distância." },
    { term: "Empréstimo de Poder", category: "Regras Adicionais", badge: "Combate Tático", autoLink: true,
      desc: "Permite conjurar magia sem espaço ou reutilizar habilidade de classe gasta pagando 1 Inspiração + níveis de Exaustão (ou +1 Exaustão extra sem Inspiração)." },
    { term: "Último Suspiro", category: "Regras Adicionais", badge: "Combate Tático", autoLink: true,
      desc: "Ao cair a 0 PV, gaste 1 Inspiração + 1 Exaustão (ou 2 Exaustões) para permanecer de pé por mais 1 rodada, sofrendo dano no negativo." },
    { term: "Ataque de Raspão", category: "Regras Adicionais", badge: "Combate Tático", autoLink: true,
      desc: "Quando a jogada de ataque iguala EXATAMENTE a CA do alvo, o golpe acerta de raspão causando metade do dano total." },
    { term: "Críticos Brutais", aliases: ["Crítico Brutal"], category: "Regras Adicionais", badge: "20 Natural", autoLink: true,
      desc: "Em um 20 natural, além de dobrar os dados de dano, você escolhe um Efeito Crítico Neutro ou consulta 1d100 na tabela do tipo de dano causado (3× 20 seguidos = 0 PV!)." },
    { term: "Escudo Vivo", category: "Regras Adicionais", badge: "Combate Tático", autoLink: true,
      desc: "Usa uma criatura agarrada (ou incapacitada/morta) como cobertura: Menor = Meia Cobertura, Igual = Três-Quartos, Maior = Cobertura Total." },

    // Magia & Descansos
    { term: "Concentração", category: "Magia", badge: "Conjuração", autoLink: true,
      desc: "Você só pode manter 1 magia de Concentração por vez. Ao sofrer dano, faça TR de Constituição (CD = maior entre 10 ou metade do dano sofrido) para não perdê-la." },
    { term: "Ritual", category: "Magia", badge: "Conjuração", autoLink: true,
      desc: "Permite conjurar uma magia com a marcação Ritual gastando +10 minutos extras sem consumir nenhum Espaço de Magia." },
    { term: "Magia de Pacto", category: "Magia", badge: "Bruxo / Xamã", autoLink: true,
      desc: "Espaços de magia conjurados sempre no maior círculo disponível do pacto e recuperados totalmente após um Descanso Curto." },
    { term: "Descanso Curto", category: "Descanso & Carga", badge: "1 Hora", autoLink: true,
      desc: "Pausa de 1 hora que permite gastar Dados de Vida (+CON) para curar PV, recuperar Magia de Pacto, recursos curtos e cargas de Relíquia Grau II+." },
    { term: "Descanso Longo", category: "Descanso & Carga", badge: "8h / 4h Elfo", autoLink: true,
      desc: "Repouso de 8 horas (4h para Elfos em Transe) que restaura 100% dos PV, 100% dos Dados de Vida, todos os Espaços de Magia, cargas de Relíquias e remove 1 nível de Exaustão." },

    // Ofícios, Economia & Campanha v7.2
    { term: "Sintonização", category: "Ofícios & Economia", badge: "Limite 3", autoLink: true,
      desc: "Vínculo mágico com um item (1 Descanso Curto). Limite padrão de 3 itens simultâneos (Artífice amplia para 4/5/6 nos Níveis 10/14/18)." },
    { term: "Sobrecarga", category: "Descanso & Carga", badge: "10×(FOR+CON) kg", autoLink: true,
      desc: "Ocorre quando o peso pessoal excede 10 × (FOR + CON) kg (× porte). Reduz deslocamento em −3 m / −6 m, aplica Desvantagem física em carga pesada e exige TR de CON ao viajar." },
    { term: "Mochila Largada", aliases: ["Largar Mochila"], category: "Descanso & Carga", badge: "Combate Leve", autoLink: true,
      desc: "No início do combate, você pode largar mochilas e pacotes no chão para aliviar a carga imediatamente. Todos os itens guardados dentro deles ficam inacessíveis até a mochila ser recolhida." },
    { term: "High Loot", category: "Ofícios & Economia", badge: "Regra v7.2", autoLink: true,
      desc: "Modo padrão da campanha: Relíquias concedem +1 de Atributo nos Graus I, III e V (omitindo os bônus de atributo nos Graus II e IV para equilíbrio)." },
    { term: "Anti-Combo", category: "Ofícios & Economia", badge: "Relíquias", autoLink: true,
      desc: "Cada personagem pode manter apenas 1 Relíquia desperta em Grau II ou superior simultaneamente (múltiplos itens em Grau I continuam liberados)." },
    { term: "Orbe de Essência", aliases: ["Orbes de Essência"], category: "Ofícios & Economia", badge: "12+1 Categorias", autoLink: true,
      desc: "Catalisador mágico (12 categorias específicas + Universal em 5 raridades) entregue numa encomenda ao Mestre para encantar itens permanentes pagando 1× o custo base em vez de 3×. Consumíveis e Artefatos não aceitam Orbes." },
    { term: "Óleo de Linhaça", aliases: ["Óleo de Linhaça Fervido"], category: "Ofícios & Economia", badge: "Manutenção", autoLink: true,
      desc: "Frasco de 1 po (5 usos). Protege equipamento por 7 dias contra umidade/oxidação e anula o primeiro teste de desgaste causado por acerto crítico." },
    { term: "Suplementos de Detonação", category: "Ofícios & Economia", badge: "Bancada Bombas", autoLink: true,
      desc: "Kit especializado (50 po) exigido em conjunto com sua proficiência para operar a Bancada de Bombas & Munição (18 explosivos, 11 pólvoras e munição para Armas de Fogo)." },
    { term: "Armas de Fogo", aliases: ["Arma de Fogo"], category: "Combate", badge: "Proficiência", autoLink: true,
      desc: "Pistolas, Mosquetes, Bacamartes e similares usam Destreza e exigem proficiência específica em Armas de Fogo (por classe, talento ou Mestre) para somar o Bônus de Proficiência (BP) e ativar Maestrias." }
  ];

  /* --------------------------------------------------------------------------
     3. DETECÇÃO UNICODE (\p{L}), GUARDAS DE DOM & ESTADO DO INDEXADOR
     -------------------------------------------------------------------------- */
  let UNICODE_WORD_RE;
  try {
    UNICODE_WORD_RE = new RegExp("[\\p{L}\\p{N}\\p{M}_]", "u");
  } catch (_) {
    UNICODE_WORD_RE = /[A-Za-z0-9À-ÖØ-öø-ÿ_]/;
  }

  function isUnicodeWordChar(ch) {
    return Boolean(ch && UNICODE_WORD_RE.test(ch));
  }

  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION",
    "BUTTON", "A", "CODE", "PRE", "CANVAS", "SVG", "H1", "H2", "H3", "H4", "LABEL", "KBD"
  ]);

  const SKIP_CLASS_SELECTOR = [
    ".kw-link", ".no-glossary", ".glossary-popover", ".badge", ".tag-chip",
    ".mini-label", ".vital-pill", ".vital-chip", ".combat-box-lbl", ".seg-btn",
    ".nav-tab", ".char-subtab", ".wizard-step-pill", ".gm-roll-chip", ".st-hud-btn",
    ".omni-item", ".cvp-zoom-dock"
  ].join(", ");

  const AUTO_SCAN_SELECTOR = [
    ".gm-stat-panel",
    ".spell-card",
    ".feat-card",
    ".st-inspector-card",
    ".omni-preview-text",
    ".parchment-box p",
    ".parchment-box li",
    ".feature-card p",
    ".feature-card li",
    ".feature-card .muted-note",
    ".codex-entry p",
    ".codex-entry li",
    ".evo-block p",
    ".evo-block li",
    ".grau-detail p",
    ".grau-detail li",
    ".grau-detail-panel p",
    ".grau-detail-panel li",
    ".features-stack .muted-note",
    ".spells-list .spell-desc",
    ".service-card p",
    ".modal-body p",
    ".modal-body li"
  ].join(", ");

  // Palavras genéricas de língua comum que NÃO devem receber auto-link para evitar ruído visual
  const AUTO_LINK_STOPWORDS = new Set([
    "bonus", "slot", "titulo", "orbe", "despertar", "forma", "leve", "pesada",
    "especial", "distancia", "espaco", "alcance", "retorno", "tensao", "arremesso",
    "flexivel", "montaria", "protese", "rajada", "ferro", "aco", "cobre", "bronze",
    "prata", "ouro", "pedra", "osso", "carvalho", "couro", "madeira", "humano",
    "soldado", "nobre", "artista", "guarda", "guia", "sabio", "eremita", "marujo",
    "artesao", "comerciante", "acólito", "acolito", "criminoso", "fazendeiro",
    "escriba", "charlatao", "andarilho", "barbaro", "bardo", "bruxo", "clerigo",
    "druida", "feiticeiro", "guerreiro", "ladino", "mago", "monge", "paladino",
    "patrulheiro", "cozinheiro", "lutador", "curandeiro", "agua", "fogo", "luz",
    "sono", "voo", "alarme", "bencao", "escudo", "salto", "medo", "teia", "queda",
    "chama", "vento", "nevoa", "cura", "dardo", "lanca", "clava", "rede", "funda",
    "arco", "adaga", "maca", "chifre", "lira", "flauta", "tambor", "coroa", "anel",
    "capa", "bota", "luva", "elmo", "cinto", "manto"
  ]);

  let indexReady = false;
  let termsList = [];
  let extraRegisteredTerms = [];
  let lookupMap = {};
  let exactCaseMap = {};
  let autoLinkRegex = null;
  let compiledSurfaceCount = 0;

  let shellRef = null;
  let initialized = false;
  let observer = null;
  let isAnnotating = false;
  let scanTimer = null;
  const pendingRoots = new Set();

  // Estado da Janela Informativa & Pilha de Histórico de Navegação
  let popoverEl = null;
  let activeAnchorEl = null;
  let navHistory = [];
  let navIndex = -1;

  /* --------------------------------------------------------------------------
     4. ACESSORES SEGUROS, NORMALIZAÇÃO & TRAVA ZERO-SPOILER
     -------------------------------------------------------------------------- */
  function getStore() { return global.LIVRO_ALMA_STORE || null; }
  function getArt()   { return global.LIVRO_ALMA_ART || null; }
  function getShell() { return shellRef || global.LIVRO_ALMA_SHELL || null; }
  function getAudio() { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

  function getAppRoot() {
    if (!global.document) return null;
    return global.document.getElementById("app-main") ||
      global.document.getElementById("grimoire-cover") ||
      global.document.body;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function playSfx(name) {
    const a = getAudio();
    if (a && typeof a.playSfx === "function") a.playSfx(name);
  }

  function isBeginnerModeActive() {
    const store = getStore();
    if (store && typeof store.getUiPrefs === "function") {
      return store.getUiPrefs().beginnerMode !== false;
    }
    const attr = global.document && global.document.documentElement.getAttribute("data-beginner-mode");
    return attr !== "off";
  }

  function isGm() {
    const store = getStore();
    return Boolean(store && typeof store.isGmUnlocked === "function" && store.isGmUnlocked());
  }

  function getActiveProf() {
    const store = getStore();
    return store && typeof store.getActiveProfile === "function" ? store.getActiveProfile() : null;
  }

  /**
   * Constrói conjuntos rápidos com o que o jogador já descobriu/possui para
   * garantir Zero-Spoiler absoluto fora do Modo Mestre.
   */
  function buildZeroSpoilerWhitelist(prof) {
    const unlockedMats = new Set();
    const ownedMagicIds = new Set();
    const ownedMagicNames = new Set();
    const activeTitleIds = new Set();
    const activeCompanionNames = new Set();

    if (!prof) {
      return { unlockedMats, ownedMagicIds, ownedMagicNames, activeTitleIds, activeCompanionNames };
    }

    const ch = prof.character || {};
    (Array.isArray(ch.unlockedMaterialIds) ? ch.unlockedMaterialIds : []).forEach((id) => {
      if (id) unlockedMats.add(norm(id));
    });

    const inv = prof.inventory || {};
    (Array.isArray(inv.items) ? inv.items : []).forEach((it) => {
      if (!it) return;
      if (it.materialId) unlockedMats.add(norm(it.materialId));
      if (Array.isArray(it.materials)) it.materials.forEach((m) => { if (m) unlockedMats.add(norm(m)); });
      if (it.magicItemId) ownedMagicIds.add(norm(it.magicItemId));
      if (it.isMagic && it.name) ownedMagicNames.add(norm(it.name));
    });
    if (inv.rawMaterials && typeof inv.rawMaterials === "object") {
      Object.keys(inv.rawMaterials).forEach((mid) => {
        if ((Number(inv.rawMaterials[mid]) || 0) > 0) unlockedMats.add(norm(mid));
      });
    }

    const tit = prof.titles || {};
    (Array.isArray(tit.active) ? tit.active : []).forEach((t) => {
      const id = typeof t === "string" ? t : (t && (t.id || t.titleId));
      if (id) activeTitleIds.add(norm(id));
    });
    (Array.isArray(tit.unlocked) ? tit.unlocked : []).forEach((id) => {
      if (id) activeTitleIds.add(norm(id));
    });

    (Array.isArray(prof.companions) ? prof.companions : []).forEach((c) => {
      if (!c) return;
      if (c.creatureName) activeCompanionNames.add(norm(c.creatureName));
      if (c.name) activeCompanionNames.add(norm(c.name));
    });

    return { unlockedMats, ownedMagicIds, ownedMagicNames, activeTitleIds, activeCompanionNames };
  }

  /* --------------------------------------------------------------------------
     5. ESTILOS AUTO-INJETADOS DO POPOVER UNIVERSAL & TRILHA DE HISTÓRICO
     -------------------------------------------------------------------------- */
  function injectPopoverStyles() {
    if (!global.document || global.document.getElementById("la-glossary-popover-style")) return;
    const style = global.document.createElement("style");
    style.id = "la-glossary-popover-style";
    style.textContent = `
      .kw-link {
        color: inherit;
        text-decoration: underline dotted var(--gold-dark, #a67c2e) 1.5px;
        text-underline-offset: 2px;
        cursor: pointer;
        border-radius: 3px;
        padding: 0 1px;
        transition: background-color 0.14s ease, color 0.14s ease;
      }
      .kw-link:hover, .kw-link:focus-visible {
        background-color: rgba(201, 154, 58, 0.24);
        outline: none;
      }
      .glossary-popover {
        position: fixed;
        z-index: 12000;
        width: min(390px, calc(100vw - 24px));
        max-height: min(70vh, 460px);
        overflow-y: auto;
        background: var(--parchment-card-strong, #fbf6ea);
        color: var(--ink, #23180f);
        border: 1.5px solid var(--gold, #b88a35);
        border-radius: 12px;
        box-shadow: 0 16px 40px rgba(18, 10, 4, 0.42);
        padding: 0.75rem 0.88rem;
        font-size: 0.87rem;
        line-height: 1.48;
        animation: laPopFade 0.14s ease-out;
      }
      [data-theme-mode="class-dark"] .glossary-popover {
        background: #1d1a17;
        color: #f4ead9;
        border-color: #d4a64a;
      }
      @keyframes laPopFade {
        from { opacity: 0; transform: translateY(4px) scale(0.98); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      .glossary-pop-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.35rem;
        margin-bottom: 0.45rem;
        padding-bottom: 0.35rem;
        border-bottom: 1px dashed rgba(184, 138, 53, 0.32);
        font-size: 0.74rem;
      }
      .glossary-pop-crumb {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        opacity: 0.78;
        text-align: center;
      }
      .glossary-pop-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.42rem;
        padding-bottom: 0.35rem;
        border-bottom: 1px solid rgba(184, 138, 53, 0.28);
      }
      .glossary-pop-head-main {
        display: flex;
        align-items: flex-start;
        gap: 0.52rem;
        min-width: 0;
        flex: 1;
      }
      .glossary-pop-title {
        font-size: 1rem;
        font-weight: 800;
        margin: 0;
        line-height: 1.24;
      }
      .glossary-pop-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 0.28rem;
        margin-top: 0.22rem;
      }
      .glossary-pop-body p {
        margin: 0 0 0.35rem;
      }
      .glossary-pop-example {
        margin-top: 0.42rem;
        padding: 0.4rem 0.55rem;
        border-left: 3px solid var(--gold, #b88a35);
        background: rgba(184, 138, 53, 0.11);
        border-radius: 4px;
        font-size: 0.8rem;
      }
      .glossary-pop-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin-top: 0.55rem;
        padding-top: 0.42rem;
        border-top: 1px solid rgba(184, 138, 53, 0.22);
      }
      @media (max-width: 560px) {
        .glossary-popover.mobile-sheet {
          left: 10px !important;
          right: 10px !important;
          top: auto !important;
          bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important;
          width: auto;
          max-height: 66dvh;
        }
      }
    `;
    global.document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     6. INDEXADOR MULTI-BANCO UNIVERSAL (COM PRIORIDADES & ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function registerEntry(raw, priority) {
    if (!raw || !(raw.term || raw.name || raw.title)) return;
    const termStr = String(raw.term || raw.name || raw.title).trim();
    const key = norm(termStr);
    if (!key) return;

    const prio = Number(priority != null ? priority : (raw.priority != null ? raw.priority : 50));
    const entry = {
      id: raw.id || `gl_${key.replace(/[^a-z0-9]+/g, "_")}`,
      term: termStr,
      aliases: Array.isArray(raw.aliases) ? raw.aliases.filter(Boolean) : [],
      category: raw.category || "Regras 5.5e",
      badge: raw.badge || raw.category || "Glossário",
      source: raw.source || "",
      codexTab: raw.codexTab || "glossario",
      desc: raw.desc || raw.summary || raw.text || raw.definition || "",
      example: raw.example || "",
      bodyHtml: raw.bodyHtml || "",
      artItem: raw.artItem || null,
      spoilerScope: raw.spoilerScope || "public", // public | gm_only | unlocked
      priority: prio,
      autoLink: raw.autoLink !== false,
      caseSensitive: Boolean(raw.caseSensitive || (termStr.length <= 3 && termStr === termStr.toUpperCase()))
    };

    const existing = lookupMap[key];
    if (!existing) {
      termsList.push(entry);
    } else {
      const replaceByPriority = entry.priority > existing.priority;
      const samePriorityRicher = entry.priority === existing.priority &&
        (entry.desc.length + entry.bodyHtml.length + entry.example.length) >
        (existing.desc.length + existing.bodyHtml.length + existing.example.length);

      if (replaceByPriority || samePriorityRicher) {
        const idx = termsList.indexOf(existing);
        if (idx >= 0) termsList[idx] = entry;
      } else {
        if (!existing.example && entry.example) existing.example = entry.example;
        if (!existing.artItem && entry.artItem) existing.artItem = entry.artItem;
        return;
      }
    }

    const forms = [entry.term].concat(entry.aliases);
    forms.forEach((f) => {
      const clean = String(f || "").trim();
      if (!clean) return;
      if (entry.caseSensitive || (clean.length <= 3 && clean === clean.toUpperCase())) {
        exactCaseMap[clean] = entry;
      }
      const fk = norm(clean);
      if (!lookupMap[fk] || entry.priority >= lookupMap[fk].priority) {
        lookupMap[fk] = entry;
      }
    });
  }

  function registerTerms(entries) {
    if (!Array.isArray(entries) || !entries.length) return 0;
    entries.forEach((it) => {
      if (it && (it.term || it.name || it.title)) extraRegisteredTerms.push(it);
    });
    if (indexReady) rebuildIndex();
    return entries.length;
  }

  function rebuildIndex() {
    termsList = [];
    lookupMap = {};
    exactCaseMap = {};

    const gm = isGm();
    const prof = getActiveProf();
    const wl = buildZeroSpoilerWhitelist(prof);

    // 1. Termos nucleares 5.5e, Sentidos, Ações 2024 e Regras Adicionais (Prioridade 100)
    CORE_TERMS.forEach((it) => registerEntry(it, 100));

    // 2. Termos registrados dinamicamente via registerTerms() (Prioridade 95)
    extraRegisteredTerms.forEach((it) => registerEntry(it, 95));

    // 3. Banco Glossário Iniciante (`data/codex/glossario-iniciante.js`) (Prioridade 90)
    const extGloss = global.LIVRO_ALMA_GLOSSARIO;
    if (extGloss) {
      const extArr = Array.isArray(extGloss.TERMS) ? extGloss.TERMS
        : Array.isArray(extGloss.LIST) ? extGloss.LIST
        : Array.isArray(extGloss.ENTRIES) ? extGloss.ENTRIES : [];
      extArr.forEach((it) => registerEntry(it, 90));
    }

    // 4. Maestrias & Propriedades (`GRIMORIO_REGRAS`) (Prioridade 85)
    const regras = global.GRIMORIO_REGRAS;
    if (regras) {
      if (regras.MASTERIES_DB) {
        Object.keys(regras.MASTERIES_DB).forEach((k) => {
          const m = regras.MASTERIES_DB[k];
          if (!m || !m.name) return;
          const mNorm = norm(m.name);
          registerEntry({
            id: `mast_${mNorm}`,
            term: m.name,
            aliases: m.aliases || [],
            category: "Maestrias",
            badge: `⚡ Maestria • ${m.trigger || "5.5e"}`,
            codexTab: "consultas",
            desc: m.fullText || m.summary || "",
            autoLink: mNorm.length >= 4 && !AUTO_LINK_STOPWORDS.has(mNorm)
          }, 85);
        });
      }
      if (regras.PROPERTIES_DB) {
        Object.keys(regras.PROPERTIES_DB).forEach((k) => {
          const p = regras.PROPERTIES_DB[k];
          if (!p || !p.name) return;
          const low = norm(p.name);
          registerEntry({
            id: `prop_${low}`,
            term: p.name,
            category: "Propriedades",
            badge: `📌 ${p.category || "Propriedade"}`,
            codexTab: "equipamentos",
            desc: p.fullText || p.summary || "",
            autoLink: low.length >= 5 && !AUTO_LINK_STOPWORDS.has(low)
          }, 84);
        });
      }
    }

    // 5. Modificações Estruturais (`GRIMORIO_MODS`) (Prioridade 78)
    const modsApi = global.GRIMORIO_MODS || global.GRIMORIO_MODIFICACOES;
    if (modsApi && Array.isArray(modsApi.LIST)) {
      modsApi.LIST.forEach((mod) => {
        if (!mod || !mod.name) return;
        const mn = norm(mod.name);
        registerEntry({
          id: `mod_${mod.id}`,
          term: mod.name,
          category: "Ofícios & Economia",
          badge: `⚙️ Modificação • ${mod.costPo > 0 ? `+${mod.costPo} po` : "Grátis"}`,
          codexTab: "campanha",
          desc: `${mod.effect || ""}${mod.compatLabel ? ` (Compatível: ${mod.compatLabel})` : ""}`,
          autoLink: mod.name.length >= 8 && !AUTO_LINK_STOPWORDS.has(mn)
        }, 78);
      });
    }

    // 6. Materiais Especiais — TRAVA ZERO-SPOILER (Tiers D/C + desbloqueados; GM vê todos) (Prioridade 76)
    const matApi = global.GRIMORIO_MATERIAIS;
    if (matApi && Array.isArray(matApi.LIST)) {
      matApi.LIST.forEach((mat) => {
        if (!mat || !mat.name) return;
        const t = String(mat.tier || "C").toUpperCase();
        const isBaseTier = t === "D" || t === "C";
        const isUnlocked = wl.unlockedMats.has(norm(mat.id));
        if (!gm && !isBaseTier && !isUnlocked) return;

        const mn = norm(mat.name);
        const effectsHtml = Array.isArray(mat.effects) && mat.effects.length
          ? `<ul style="margin:0.35rem 0 0; padding-left:1.1rem;">${mat.effects.map((ef) => `<li><strong>${esc(ef.scope)}:</strong> ${esc(ef.text)}</li>`).join("")}</ul>`
          : "";
        registerEntry({
          id: `mat_${mat.id}`,
          term: mat.name,
          category: "Materiais",
          badge: `💎 Tier ${t} • ${mat.family || "Material"} • Dureza ${mat.hardness || "d6"}`,
          codexTab: "materiais",
          desc: mat.description || mat.shortDesc || mat.property || "",
          bodyHtml: `<p>${esc(mat.description || mat.shortDesc || mat.property || "")}</p>${effectsHtml}`,
          artItem: { name: mat.name, subType: "raw_material", materialId: mat.id },
          spoilerScope: isBaseTier ? "public" : "unlocked",
          autoLink: mat.name.length >= 6 && !AUTO_LINK_STOPWORDS.has(mn)
        }, 76);
      });
    }

    // 7. Talentos (`LIVRO_ALMA_TALENTOS` — 50 Origem, Estilos, Gerais, Guia, Épicas) (Prioridade 72)
    const featsApi = global.LIVRO_ALMA_TALENTOS;
    const featsArr = featsApi ? (typeof featsApi.getAll === "function" ? featsApi.getAll() : (Array.isArray(featsApi.LIST) ? featsApi.LIST : [])) : [];
    featsArr.forEach((ft) => {
      if (!ft || !ft.name) return;
      const fn = norm(ft.name);
      const benHtml = Array.isArray(ft.benefits) && ft.benefits.length
        ? `<ul style="margin:0.3rem 0 0; padding-left:1.1rem; font-size:0.8rem;">${ft.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
        : "";
      const prereqTxt = ft.prereqText || (typeof ft.prereq === "string" ? ft.prereq : "");
      registerEntry({
        id: `ft_${ft.id || fn}`,
        term: ft.name,
        category: "Talentos",
        badge: `🏆 ${ft.category || "Talento"}${prereqTxt ? ` • ${prereqTxt}` : ""}`,
        codexTab: "consultas",
        desc: ft.summary || ft.desc || "",
        bodyHtml: `<p>${esc(ft.summary || ft.desc || "")}</p>${benHtml}`,
        autoLink: ft.name.length >= 7 && ft.name.includes(" ") && !AUTO_LINK_STOPWORDS.has(fn)
      }, 72);
    });

    // 8. 40 Espécies, 50 Origens & 21 Ferramentas (`LIVRO_ALMA_ESPECIES` & `LIVRO_ALMA_ORIGENS`) (Prioridade 68)
    const spApi = global.LIVRO_ALMA_ESPECIES;
    const spArr = spApi ? (typeof spApi.getAll === "function" ? spApi.getAll() : (Array.isArray(spApi.LIST) ? spApi.LIST : [])) : [];
    spArr.forEach((sp) => {
      if (!sp || !sp.name) return;
      const sn = norm(sp.name);
      const traitsHtml = Array.isArray(sp.traits) && sp.traits.length
        ? `<div class="muted-note" style="font-size:0.78rem; margin-top:0.25rem;"><strong>Traços:</strong> ${esc(sp.traits.map((t) => t.name).join(" • "))}</div>`
        : "";
      registerEntry({
        id: `sp_race_${sp.id || sn}`,
        term: sp.name,
        category: "Espécies",
        badge: `🧬 ${sp.creatureType || "Humanoide"} • ${sp.speedMeters || sp.speed || 9} m`,
        codexTab: "consultas",
        desc: sp.summary || sp.flavor || "",
        bodyHtml: `<p>${esc(sp.summary || sp.flavor || "")}</p>${traitsHtml}`,
        autoLink: false // Consultável via lookup/modal sem poluir narrativas comuns
      }, 68);
    });

    const origApi = global.LIVRO_ALMA_ORIGENS;
    if (origApi) {
      const bgs = typeof origApi.getAllBackgrounds === "function"
        ? origApi.getAllBackgrounds()
        : (Array.isArray(origApi.BACKGROUNDS_55E) ? origApi.BACKGROUNDS_55E : (Array.isArray(origApi.LIST) ? origApi.LIST : []));
      bgs.forEach((bg) => {
        if (!bg || !bg.name) return;
        const bn = norm(bg.name);
        registerEntry({
          id: `orig_${bg.id || bn}`,
          term: bg.name,
          category: "Origens",
          badge: `🌱 ${bg.originFeatName || bg.originFeat || "Origem"}`,
          codexTab: "consultas",
          desc: bg.flavor || `Atributos: ${(bg.attrs || []).join("/")}. Perícias: ${(bg.skills || []).join(", ")}.`,
          autoLink: false
        }, 64);
      });

      const tools = [].concat(
        Array.isArray(origApi.TOOLS_DB) ? origApi.TOOLS_DB : [],
        Array.isArray(origApi.INSTRUMENTS_DB) ? origApi.INSTRUMENTS_DB : []
      );
      tools.forEach((tl) => {
        if (!tl || !tl.name) return;
        const tn = norm(tl.name);
        registerEntry({
          id: `tool_${tl.id || tn}`,
          term: tl.name,
          category: "Ferramentas & Kits",
          badge: `🛠️ ${tl.costPo || 0} po • ${tl.weightKg || 0} kg`,
          codexTab: "phb",
          desc: tl.desc || "Ferramenta de ofício ou instrumento musical.",
          artItem: { name: tl.name, toolId: String(tl.id || "").startsWith("inst_") ? null : tl.id, instrumentId: String(tl.id || "").startsWith("inst_") ? tl.id : null, category: "tool" },
          autoLink: tl.name.length >= 10 && tl.name.includes(" ") && !AUTO_LINK_STOPWORDS.has(tn)
        }, 70);
      });
    }

    // 9. Armas, Armas de Fogo, Armaduras, Escudos & Focos (`GRIMORIO_ARMAS`) (Prioridade 62)
    const armApi = global.GRIMORIO_ARMAS;
    const armArr = armApi && typeof armApi.getAll === "function" ? armApi.getAll() : [];
    armArr.forEach((w) => {
      if (!w || !w.name) return;
      const wn = norm(w.name);
      const price = w.costPo != null ? w.costPo : (w.pricePo || 0);
      const metaParts = [
        w.damageDie ? `${w.damageDie} ${w.damageType || ""}`.trim() : "",
        w.baseAC ? `CA ${w.baseAC}` : "",
        w.acBonus ? `+${w.acBonus} CA` : "",
        `${price} po`,
        `${w.weightKg || 1} kg`
      ].filter(Boolean);
      registerEntry({
        id: `eq_${w.id || wn}`,
        term: w.name,
        category: "Equipamentos",
        badge: `⚔️ ${w.group || "Equip."} • ${price} po`,
        codexTab: "equipamentos",
        desc: `${metaParts.join(" • ")}${w.baseMastery ? `. Maestria: ${w.baseMastery}` : ""}${w.properties && w.properties.length ? `. Propriedades: ${w.properties.join(", ")}` : ""}`,
        artItem: w,
        autoLink: false // Evita transformar toda menção de "Espada Longa" em link sem perder o lookup completo
      }, 62);
    });

    // 10. Magias 5.5e (`LIVRO_ALMA_MAGIAS`) (Prioridade 66 — autoLink só em nomes compostos >= 9 chars)
    const magApi = global.LIVRO_ALMA_MAGIAS;
    const spellsArr = magApi ? (typeof magApi.getAll === "function" ? magApi.getAll() : (Array.isArray(magApi.LIST) ? magApi.LIST : [])) : [];
    spellsArr.forEach((sp) => {
      if (!sp) return;
      const spName = String(sp.n || sp.name || "").trim();
      if (!spName) return;
      const sn = norm(spName);
      const lvl = Number(sp.l != null ? sp.l : sp.level) || 0;
      const lvlTxt = lvl === 0 ? "Truque" : `${lvl}º Círculo`;
      registerEntry({
        id: `sp_${sp.id || sn}`,
        term: spName,
        category: "Magias",
        badge: `🔮 ${lvlTxt} • ${sp.s || sp.school || "Magia"}${sp.conc || sp.concentration ? " • Conc." : ""}${sp.rit || sp.ritual ? " • Ritual" : ""}`,
        codexTab: "consultas",
        desc: sp.desc || "",
        bodyHtml: `
          <div style="font-size:0.78rem; margin-bottom:0.35rem; opacity:0.9;">
            <strong>Tempo:</strong> ${esc(sp.t || sp.castingTime || "1 Ação")} •
            <strong>Alcance:</strong> ${esc(sp.r || sp.range || "—")} •
            <strong>Duração:</strong> ${esc(sp.d || sp.duration || "—")}
          </div>
          <p>${esc(sp.desc || "")}</p>
          ${sp.up || sp.higherLevel ? `<p class="muted-note" style="margin:0.32rem 0 0;"><strong>Círculos Superiores:</strong> ${esc(sp.up || sp.higherLevel)}</p>` : ""}
        `,
        autoLink: spName.length >= 10 && spName.includes(" ") && !AUTO_LINK_STOPWORDS.has(sn)
      }, 66);
    });

    // 11. Títulos Conquistados — TRAVA ZERO-SPOILER (apenas conquistados/ativos; GM vê todos) (Prioridade 60)
    const titApi = global.LIVRO_ALMA_TITULOS;
    const titArr = titApi ? (typeof titApi.getAll === "function" ? titApi.getAll() : (Array.isArray(titApi.LIST) ? titApi.LIST : [])) : [];
    titArr.forEach((t) => {
      if (!t || !t.name) return;
      const tid = norm(t.id || t.name);
      if (!gm && !wl.activeTitleIds.has(tid)) return;
      registerEntry({
        id: `tit_${t.id || tid}`,
        term: t.name,
        category: "Títulos",
        badge: `👑 Título${t.tier ? ` • ${String(t.tier).toUpperCase()}` : ""}`,
        codexTab: "campanha",
        desc: t.effect || t.summary || t.desc || "",
        spoilerScope: gm && !wl.activeTitleIds.has(tid) ? "gm_only" : "unlocked",
        autoLink: false
      }, 60);
    });

    // 12. Itens Mágicos — TRAVA ZERO-SPOILER (apenas itens no inventário do jogador; GM vê todos) (Prioridade 58)
    const magReg = global.LIVRO_ALMA_REGISTRO_ITENS_MAGICOS || global.LIVRO_ALMA_ITENS_MAGICOS;
    const magicItemsArr = magReg ? (typeof magReg.getAll === "function" ? magReg.getAll() : (Array.isArray(magReg.LIST) ? magReg.LIST : [])) : [];
    magicItemsArr.forEach((mi) => {
      if (!mi || !mi.name) return;
      const mid = norm(mi.id || "");
      const mname = norm(mi.name);
      const playerKnows = (mid && wl.ownedMagicIds.has(mid)) || wl.ownedMagicNames.has(mname);
      if (!gm && !playerKnows) return;
      registerEntry({
        id: `mi_${mi.id || mname}`,
        term: mi.name,
        category: "Itens Mágicos",
        badge: `✨ ${mi.rarity || "Mágico"}${mi.attunement ? " • Sint." : ""}`,
        codexTab: "campanha",
        desc: mi.desc || mi.summary || mi.effect || "",
        artItem: { name: mi.name, rarity: mi.rarity, isMagic: true, category: mi.category || "quest" },
        spoilerScope: playerKnows ? "unlocked" : "gm_only",
        autoLink: false
      }, 58);
    });

    // 13. Bestiário — TRAVA ZERO-SPOILER (apenas Modo Mestre ou Companheiros ativos do jogador) (Prioridade 52)
    const monApi = global.LIVRO_ALMA_MONSTROS;
    if (monApi && (gm || wl.activeCompanionNames.size > 0)) {
      const monArr = typeof monApi.getAll === "function" ? monApi.getAll() : (Array.isArray(monApi.LIST) ? monApi.LIST : []);
      monArr.forEach((mon) => {
        if (!mon || !mon.name) return;
        const mNorm = norm(mon.name);
        if (!gm && !wl.activeCompanionNames.has(mNorm)) return;
        registerEntry({
          id: `mon_${mon.id || mNorm}`,
          term: mon.name,
          category: "Bestiário",
          badge: `🐉 ND ${mon.cr != null ? mon.cr : "?"} • ${mon.type || "Criatura"}`,
          codexTab: "glossario",
          desc: `CA ${mon.ac || "?"} • PV ${mon.hp || "?"} • Desl. ${mon.speed || "9 m"}${mon.senses ? ` • Sentidos: ${mon.senses}` : ""}`,
          spoilerScope: gm ? "gm_only" : "unlocked",
          autoLink: false
        }, 52);
      });
    }

    // Compila uma única RegExp Longest-Match-First (ordenada estritamente do termo mais longo ao mais curto)
    const surfaceForms = [];
    const seenPattern = new Set();

    termsList.forEach((entry) => {
      if (!entry.autoLink) return;
      [entry.term].concat(entry.aliases || []).forEach((f) => {
        const clean = String(f || "").trim();
        if (!clean || clean.length < 2) return;
        const fn = norm(clean);
        if (AUTO_LINK_STOPWORDS.has(fn) && clean !== entry.term) return;
        const pKey = entry.caseSensitive ? `CS:${clean}` : `CI:${fn}`;
        if (seenPattern.has(pKey)) return;
        seenPattern.add(pKey);
        surfaceForms.push(clean);
      });
    });

    // Ordenação Longest-Match-First: garante que "Três-Quartos de Cobertura" e "Ataque de Oportunidade"
    // tenham sempre precedência sobre subtermos menores
    surfaceForms.sort((a, b) => b.length - a.length || a.localeCompare(b, "pt-BR"));
    compiledSurfaceCount = surfaceForms.length;

    if (surfaceForms.length) {
      try {
        autoLinkRegex = new RegExp(surfaceForms.map(escapeRegex).join("|"), "giu");
      } catch (_) {
        autoLinkRegex = new RegExp(surfaceForms.map(escapeRegex).join("|"), "gi");
      }
    } else {
      autoLinkRegex = null;
    }

    indexReady = true;
    return termsList.length;
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     7. RESOLUÇÃO MULTI-BANCO & GUARDA ZERO-SPOILER
     -------------------------------------------------------------------------- */
  function isEntryAccessible(entry) {
    if (!entry) return false;
    if (entry.spoilerScope === "gm_only" && !isGm()) return false;
    return true;
  }

  function lookupTerm(rawTerm) {
    if (!indexReady) rebuildIndex();
    const clean = String(rawTerm || "").trim();
    if (!clean) return null;

    const exact = exactCaseMap[clean];
    if (exact && isEntryAccessible(exact)) return exact;

    const key = norm(clean);
    const hit = lookupMap[key];
    if (hit && isEntryAccessible(hit)) return hit;

    // Fallback dinâmico em regras públicas (GRIMORIO_REGRAS)
    const regras = global.GRIMORIO_REGRAS;
    if (regras && typeof regras.findKeyword === "function") {
      const kw = regras.findKeyword(clean);
      if (kw) {
        return {
          id: `kw_${key}`,
          term: kw.title || clean,
          category: "Regras",
          badge: kw.badge || "Regra",
          codexTab: "phb",
          desc: "",
          example: "",
          bodyHtml: kw.bodyHtml || "",
          spoilerScope: "public"
        };
      }
    }

    // Fallback dinâmico em magias públicas (LIVRO_ALMA_MAGIAS)
    const magApi = global.LIVRO_ALMA_MAGIAS;
    if (magApi && typeof magApi.findSpellByName === "function") {
      const sp = magApi.findSpellByName(clean);
      if (sp) {
        const lvl = Number(sp.l != null ? sp.l : sp.level) || 0;
        const lvlTxt = lvl === 0 ? "Truque" : `${lvl}º Círculo`;
        return {
          id: `sp_${sp.id || key}`,
          term: sp.n || sp.name || clean,
          category: "Magias",
          badge: `🔮 ${lvlTxt} • ${sp.s || sp.school || "Magia"}${sp.conc || sp.concentration ? " • Conc." : ""}`,
          codexTab: "consultas",
          desc: sp.desc || "",
          example: "",
          spoilerScope: "public",
          bodyHtml: `
            <div style="font-size:0.78rem; margin-bottom:0.35rem; opacity:0.9;">
              <strong>Tempo:</strong> ${esc(sp.t || sp.castingTime || "1 Ação")} •
              <strong>Alcance:</strong> ${esc(sp.r || sp.range || "—")} •
              <strong>Duração:</strong> ${esc(sp.d || sp.duration || "—")}
            </div>
            <p>${esc(sp.desc || "")}</p>
            ${sp.up || sp.higherLevel ? `<p class="muted-note" style="margin:0.32rem 0 0;"><strong>Círculos Superiores:</strong> ${esc(sp.up || sp.higherLevel)}</p>` : ""}
          `
        };
      }
    }

    return null;
  }

  /* --------------------------------------------------------------------------
     8. MOTOR LONGEST-MATCH-FIRST COM FRONTEIRAS UNICODE (\p{L}) & DOM SEGURO
     -------------------------------------------------------------------------- */
  function matchEntryForToken(token) {
    if (exactCaseMap[token]) {
      return isEntryAccessible(exactCaseMap[token]) ? exactCaseMap[token] : null;
    }
    const entry = lookupMap[norm(token)];
    if (!entry || !isEntryAccessible(entry)) return null;
    if (entry.caseSensitive && token !== entry.term && !(entry.aliases || []).includes(token)) {
      return null;
    }
    return entry;
  }

  /**
   * Localiza ocorrências respeitando fronteiras Unicode (\p{L}/\p{N}/\p{M}) e
   * resolve conflitos estritamente por Longest-Match-First sem sobreposições.
   */
  function findMatchesInPlainText(text, opts) {
    if (!autoLinkRegex || !text || text.length < 2) return [];
    const o = opts || {};
    const excludeKey = o.excludeTermKey ? norm(o.excludeTermKey) : "";
    const maxCandidates = 140;
    const maxMatches = Number(o.maxMatches) || 40;

    const candidates = [];
    autoLinkRegex.lastIndex = 0;
    let m;

    while ((m = autoLinkRegex.exec(text)) !== null) {
      const token = m[0];
      const start = m.index;
      const end = start + token.length;

      const prevChar = start > 0 ? text[start - 1] : "";
      const nextChar = end < text.length ? text[end] : "";
      const validBoundary = !isUnicodeWordChar(prevChar) && !isUnicodeWordChar(nextChar);

      if (validBoundary) {
        const entry = matchEntryForToken(token);
        if (entry && (!excludeKey || norm(entry.term) !== excludeKey)) {
          candidates.push({ start, end, len: token.length, token, entry });
          if (candidates.length >= maxCandidates) break;
        }
      }

      // Avança 1 caractere para não perder termos mais longos que comecem dentro
      // de uma correspondência rejeitada pela fronteira ou sobreposta
      autoLinkRegex.lastIndex = start + 1;
    }

    if (!candidates.length) return [];

    // Resolução estrita Longest-Match-First (maior comprimento primeiro, desempate por prioridade e posição)
    candidates.sort((a, b) =>
      (b.len - a.len) ||
      ((b.entry.priority || 0) - (a.entry.priority || 0)) ||
      (a.start - b.start)
    );

    const accepted = [];
    const seenIds = o.dedupeInText ? new Set() : null;

    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      if (seenIds && seenIds.has(cand.entry.id)) continue;

      let overlaps = false;
      for (let j = 0; j < accepted.length; j++) {
        const acc = accepted[j];
        if (cand.start < acc.end && cand.end > acc.start) {
          overlaps = true;
          break;
        }
      }
      if (overlaps) continue;

      accepted.push(cand);
      if (seenIds) seenIds.add(cand.entry.id);
      if (accepted.length >= maxMatches) break;
    }

    accepted.sort((a, b) => a.start - b.start);
    return accepted;
  }

  function annotateText(plainText, opts) {
    const raw = String(plainText == null ? "" : plainText);
    if (!raw) return "";
    if (!isBeginnerModeActive() && !(opts && opts.force)) return esc(raw);
    if (!indexReady) rebuildIndex();

    const matches = findMatchesInPlainText(raw, opts);
    if (!matches.length) return esc(raw);

    let out = "";
    let cursor = 0;
    matches.forEach((m) => {
      if (m.start < cursor) return;
      if (m.start > cursor) out += esc(raw.slice(cursor, m.start));
      out += `<span class="kw-link" role="button" tabindex="0" data-kw="${esc(m.entry.term)}" title="Clique para ver: ${esc(m.entry.term)}">${esc(m.token)}</span>`;
      cursor = m.end;
    });
    if (cursor < raw.length) out += esc(raw.slice(cursor));
    return out;
  }

  function shouldSkipNode(node, stopRoot, allowInsidePopover) {
    if (!node || !node.parentElement) return true;
    let el = node.parentElement;
    while (el && el !== global.document.body) {
      if (allowInsidePopover && stopRoot && el === stopRoot) return false;
      if (SKIP_TAGS.has(el.tagName)) return true;
      if (el.matches) {
        if (allowInsidePopover && el.classList && el.classList.contains("glossary-popover")) {
          return false;
        }
        if (el.matches(SKIP_CLASS_SELECTOR)) return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function enhanceElementNode(el, opts) {
    if (!el || el.nodeType !== 1) return 0;
    const o = opts || {};
    const allowPop = Boolean(o.allowInsidePopover);
    if (SKIP_TAGS.has(el.tagName)) return 0;
    if (!allowPop && el.matches && el.matches(SKIP_CLASS_SELECTOR)) return 0;

    const walker = global.document.createTreeWalker(el, global.NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) {
      if (!cur.nodeValue || cur.nodeValue.trim().length < 2) continue;
      if (shouldSkipNode(cur, el, allowPop)) continue;
      textNodes.push(cur);
    }

    let linkedCount = 0;
    const seenInBlock = new Set();

    textNodes.forEach((tNode) => {
      const text = tNode.nodeValue;
      const matches = findMatchesInPlainText(text, {
        excludeTermKey: o.excludeTermKey,
        dedupeInText: true
      });
      if (!matches.length) return;

      const frag = global.document.createDocumentFragment();
      let cursor = 0;
      let nodeLinked = 0;

      matches.forEach((m) => {
        if (m.start < cursor) return;
        // Evita repetir o mesmo link várias vezes dentro de um mesmo bloco curto
        if (seenInBlock.has(m.entry.id)) return;

        if (m.start > cursor) {
          frag.appendChild(global.document.createTextNode(text.slice(cursor, m.start)));
        }

        const span = global.document.createElement("span");
        span.className = "kw-link";
        span.setAttribute("role", "button");
        span.setAttribute("tabindex", "0");
        span.setAttribute("data-kw", m.entry.term);
        span.setAttribute("title", `Clique para ver: ${m.entry.term}`);
        span.textContent = m.token;
        frag.appendChild(span);

        seenInBlock.add(m.entry.id);
        cursor = m.end;
        linkedCount++;
        nodeLinked++;
      });

      if (!nodeLinked) return;
      if (cursor < text.length) {
        frag.appendChild(global.document.createTextNode(text.slice(cursor)));
      }
      if (tNode.parentNode) tNode.parentNode.replaceChild(frag, tNode);
    });

    return linkedCount;
  }

  function enhanceContainer(rootEl, opts) {
    if (!isBeginnerModeActive() && !(opts && opts.force)) return 0;
    if (!indexReady) rebuildIndex();
    const target = rootEl || getAppRoot();
    if (!target || target.nodeType !== 1) return 0;

    isAnnotating = true;
    let total = 0;
    try {
      const matched = target.matches && target.matches(AUTO_SCAN_SELECTOR)
        ? [target]
        : Array.from(target.querySelectorAll(AUTO_SCAN_SELECTOR));

      if (matched.length) {
        const uniqueBlocks = matched.filter((blk) => !matched.some((other) => other !== blk && other.contains(blk)));
        uniqueBlocks.forEach((blk) => { total += enhanceElementNode(blk, opts); });
      } else {
        total += enhanceElementNode(target, opts);
      }
    } finally {
      isAnnotating = false;
    }
    return total;
  }

  function clearAnnotations(rootEl) {
    const target = rootEl || (global.document && global.document.body);
    if (!target) return;
    isAnnotating = true;
    try {
      target.querySelectorAll("span.kw-link[data-kw]").forEach((span) => {
        const txt = global.document.createTextNode(span.textContent || "");
        if (span.parentNode) span.parentNode.replaceChild(txt, span);
      });
    } finally {
      isAnnotating = false;
    }
  }

  /* --------------------------------------------------------------------------
     9. JANELA INFORMATIVA COM HISTÓRICO (← VOLTAR / AVANÇAR →) & LINKS RECURSIVOS
     -------------------------------------------------------------------------- */
  function closePopover(keepHistory) {
    if (popoverEl) {
      popoverEl.remove();
      popoverEl = null;
    }
    activeAnchorEl = null;
    if (!keepHistory) {
      navHistory = [];
      navIndex = -1;
    }
  }

  function positionPopover(pop, anchorEl) {
    if (!pop) return;
    const vw = global.innerWidth || 360;
    const vh = global.innerHeight || 640;

    if (vw <= 560 || !anchorEl || !anchorEl.getBoundingClientRect) {
      pop.classList.add("mobile-sheet");
      return;
    }

    pop.classList.remove("mobile-sheet");
    const rect = anchorEl.getBoundingClientRect();
    const popW = pop.offsetWidth || 365;
    const popH = pop.offsetHeight || 220;

    let left = rect.left + (rect.width / 2) - (popW / 2);
    left = Math.max(12, Math.min(vw - popW - 12, left));

    let top = rect.bottom + 8;
    if (top + popH > vh - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function openInCodex(termQuery, codexTab) {
    closePopover();
    const sh = getShell();
    const codexUi = global.LIVRO_ALMA_CODEX_UI;

    if (codexUi && typeof codexUi.openTab === "function") {
      if (sh && sh.closeDialog) sh.closeDialog();
      codexUi.openTab(codexTab || "glossario", termQuery || "");
      return;
    }

    if (sh && typeof sh.switchView === "function") {
      if (sh.closeDialog) sh.closeDialog();
      sh.switchView("view-codex");
      global.setTimeout(() => {
        const inp = global.document.querySelector("#codex-root input[type='text'], #codex-root input[type='search']");
        if (inp) {
          inp.value = termQuery;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 60);
      return;
    }
    openGlossaryModal(termQuery);
  }

  function renderThumbForEntry(entry, size) {
    const art = getArt();
    if (!entry || !entry.artItem || !art || typeof art.renderThumbHtml !== "function") return "";
    return art.renderThumbHtml(entry.artItem, { size: size || 42 });
  }

  function renderPopoverContent(pop, entry) {
    if (!pop || !entry) return;
    const canBack = navIndex > 0;
    const canFwd = navIndex >= 0 && navIndex < navHistory.length - 1;
    const showNavBar = navHistory.length > 1;
    const thumbHtml = renderThumbForEntry(entry, 44);
    const trailText = navHistory
      .slice(Math.max(0, navIndex - 2), navIndex + 1)
      .map((item) => item.term)
      .join(" › ");

    pop.setAttribute("aria-label", `Verbete: ${entry.term}`);
    pop.innerHTML = `
      ${showNavBar ? `
        <div class="glossary-pop-nav">
          <div class="inline-controls" style="gap:0.25rem;">
            <button type="button" class="btn btn-ink btn-sm" style="padding:0.12rem 0.42rem; min-height:26px;" data-pop-back ${!canBack ? "disabled" : ""} title="Voltar ao verbete anterior (Alt+←)">← Voltar</button>
            <button type="button" class="btn btn-ink btn-sm" style="padding:0.12rem 0.36rem; min-height:26px;" data-pop-fwd ${!canFwd ? "disabled" : ""} title="Avançar no histórico (Alt+→)">→</button>
          </div>
          <span class="glossary-pop-crumb" title="${esc(trailText)}">${esc(trailText)}</span>
          <span class="badge badge-ink" style="font-size:0.68rem;">${navIndex + 1}/${navHistory.length}</span>
        </div>` : ""}

      <div class="glossary-pop-head">
        <div class="glossary-pop-head-main">
          ${thumbHtml}
          <div style="min-width:0; flex:1;">
            <h4 class="glossary-pop-title">📘 ${esc(entry.term)}</h4>
            <div class="glossary-pop-badges">
              <span class="badge badge-arcane">${esc(entry.category)}</span>
              <span class="badge badge-gold">${esc(entry.badge)}</span>
              ${entry.spoilerScope === "gm_only" ? `<span class="badge badge-wax">👑 GM</span>` : ""}
            </div>
          </div>
        </div>
        <button type="button" class="btn btn-ink btn-sm" data-pop-close aria-label="Fechar">✕</button>
      </div>

      <div class="glossary-pop-body">
        ${entry.bodyHtml || `<p>${esc(entry.desc)}</p>`}
        ${entry.example ? `<div class="glossary-pop-example"><strong>Exemplo:</strong> ${esc(entry.example)}</div>` : ""}
      </div>

      <div class="glossary-pop-foot">
        <button type="button" class="btn btn-gold btn-sm" data-pop-codex>📚 Ver no Códex</button>
        <button type="button" class="btn btn-ink btn-sm" data-pop-all>🔍 Glossário</button>
      </div>
    `;

    // Hiperligações recursivas dentro do corpo da janela informativa (excluindo o próprio termo)
    const bodyBox = pop.querySelector(".glossary-pop-body");
    if (bodyBox) {
      isAnnotating = true;
      try {
        enhanceElementNode(bodyBox, {
          allowInsidePopover: true,
          excludeTermKey: norm(entry.term)
        });
      } finally {
        isAnnotating = false;
      }
    }

    const bClose = pop.querySelector("[data-pop-close]");
    if (bClose) bClose.onclick = () => closePopover();

    const bCodex = pop.querySelector("[data-pop-codex]");
    if (bCodex) bCodex.onclick = () => openInCodex(entry.term, entry.codexTab);

    const bAll = pop.querySelector("[data-pop-all]");
    if (bAll) bAll.onclick = () => { closePopover(); openGlossaryModal(entry.term); };

    const bBack = pop.querySelector("[data-pop-back]");
    if (bBack) bBack.onclick = () => navigateHistory(-1);

    const bFwd = pop.querySelector("[data-pop-fwd]");
    if (bFwd) bFwd.onclick = () => navigateHistory(1);
  }

  function navigateHistory(delta) {
    if (!popoverEl || !navHistory.length) return false;
    const nextIdx = navIndex + (Number(delta) || 0);
    if (nextIdx < 0 || nextIdx >= navHistory.length) return false;

    const target = navHistory[nextIdx];
    const freshEntry = lookupTerm(target.term) || target;
    if (!isEntryAccessible(freshEntry)) return false;

    navIndex = nextIdx;
    playSfx("page");
    renderPopoverContent(popoverEl, freshEntry);
    positionPopover(popoverEl, activeAnchorEl);
    popoverEl.scrollTop = 0;
    return true;
  }

  function openTermPopover(termOrKey, anchorEl, navOpts) {
    const o = navOpts || {};
    const entry = lookupTerm(termOrKey);
    if (!entry) {
      openGlossaryModal(String(termOrKey || ""));
      return false;
    }

    const clickedInsideExisting = Boolean(
      popoverEl && (o.pushHistory || (anchorEl && popoverEl.contains(anchorEl)))
    );

    if (!clickedInsideExisting && popoverEl && activeAnchorEl && activeAnchorEl === anchorEl) {
      closePopover();
      return true;
    }

    injectPopoverStyles();
    playSfx("click");

    if (clickedInsideExisting && popoverEl) {
      // Navegação recursiva dentro do popover: empilha no histórico preservando âncora
      const current = navHistory[navIndex];
      if (!current || norm(current.term) !== norm(entry.term)) {
        navHistory = navHistory.slice(0, navIndex + 1);
        navHistory.push(entry);
        if (navHistory.length > 30) navHistory.shift();
        navIndex = navHistory.length - 1;
      }
      renderPopoverContent(popoverEl, entry);
      positionPopover(popoverEl, activeAnchorEl);
      popoverEl.scrollTop = 0;
      return true;
    }

    // Nova abertura a partir de um termo na página: inicia nova pilha de histórico
    closePopover(false);
    navHistory = [entry];
    navIndex = 0;

    const pop = global.document.createElement("aside");
    pop.className = "glossary-popover no-glossary";
    pop.setAttribute("role", "dialog");

    global.document.body.appendChild(pop);
    popoverEl = pop;
    activeAnchorEl = anchorEl || null;

    renderPopoverContent(pop, entry);
    positionPopover(pop, anchorEl);
    return true;
  }

  function openTermModal(termOrKey, anchorEl) {
    if (anchorEl) return openTermPopover(termOrKey, anchorEl);

    const entry = lookupTerm(termOrKey);
    const sh = getShell();
    if (!entry) { openGlossaryModal(String(termOrKey || "")); return false; }

    playSfx("click");
    const thumbHtml = renderThumbForEntry(entry, 48);
    const contentHtml = `
      <div class="parchment-box no-glossary" style="margin-bottom:0.55rem;">
        <div class="box-header" style="align-items:center;">
          <div class="inline-controls" style="gap:0.45rem;">
            ${thumbHtml}
            <div class="tag-list">
              <span class="badge badge-arcane">${esc(entry.category)}</span>
              <span class="badge badge-gold">${esc(entry.badge)}</span>
            </div>
          </div>
        </div>
        <div class="glossary-modal-rich-body" style="font-size:0.93rem; line-height:1.5; margin-top:0.35rem;">
          ${entry.bodyHtml || `<p>${esc(entry.desc)}</p>`}
          ${entry.example ? `<div class="glossary-pop-example"><strong>Exemplo:</strong> ${esc(entry.example)}</div>` : ""}
        </div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <button type="button" id="btn-kw-goto-codex" class="btn btn-gold btn-sm">📚 Ver no Códex</button>
        <button type="button" id="btn-kw-open-full-glossary" class="btn btn-ink btn-sm">🔍 Glossário Completo</button>
      </div>
    `;

    if (sh && typeof sh.openDialog === "function") {
      const body = sh.openDialog(`📘 ${entry.term}`, contentHtml, "modal-sm");
      if (body) {
        const rich = body.querySelector(".glossary-modal-rich-body");
        if (rich) {
          enhanceElementNode(rich, { allowInsidePopover: true, excludeTermKey: norm(entry.term) });
        }
        const bCodex = body.querySelector("#btn-kw-goto-codex");
        const bFull = body.querySelector("#btn-kw-open-full-glossary");
        if (bCodex) bCodex.onclick = () => openInCodex(entry.term, entry.codexTab);
        if (bFull) bFull.onclick = () => openGlossaryModal("");
      }
      return true;
    }
    return openTermPopover(termOrKey, null);
  }

  /* --------------------------------------------------------------------------
     10. MODAIS: GUIA DE AÇÕES 2024 & GLOSSÁRIO COMPLETO UNIVERSAL
     -------------------------------------------------------------------------- */
  function openActions2024Modal(initialGroup) {
    closePopover();
    const sh = getShell();
    if (!sh || typeof sh.openDialog !== "function") return;

    playSfx("click");
    let activeGroup = initialGroup || "all";
    let query = "";

    const groups = ["all"].concat(Array.from(new Set(ACTIONS_2024.map((a) => a.group))));

    const renderBody = (body) => {
      if (!body) return;
      const q = norm(query);
      const filtered = ACTIONS_2024.filter((a) => {
        if (activeGroup !== "all" && a.group !== activeGroup) return false;
        if (!q) return true;
        return norm(`${a.name} ${a.skills} ${a.summary} ${a.rule} ${a.group}`).includes(q);
      });

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.55rem;">
          <div class="inline-controls wrap">
            <input type="search" id="act24-search" value="${esc(query)}" placeholder="🔍 Filtrar ação (Estudar, Influenciar, Agarrar, Esconder...)" style="flex:1; min-width:180px;">
            <button type="button" id="btn-act24-glossary" class="btn btn-ink btn-sm">📘 Glossário Completo</button>
          </div>

          <div class="inline-controls wrap">
            ${groups.map((g) => `
              <button type="button" class="btn btn-sm ${activeGroup === g ? "btn-wax" : "btn-ink"}" data-act24-grp="${esc(g)}">
                ${g === "all" ? `Todas (${ACTIONS_2024.length})` : esc(g)}
              </button>`).join("")}
          </div>

          <div id="act24-cards-grid" class="card-grid" style="max-height:56vh; overflow-y:auto; padding-right:0.15rem;">
            ${filtered.map((a) => `
              <article class="feature-card" style="border-left-color:var(--gold);">
                <div class="spell-card-head">
                  <strong style="font-size:0.92rem;">${esc(a.icon)} ${esc(a.name)}</strong>
                  <span class="badge badge-gold">${esc(a.cost)}</span>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">${esc(a.group)}</span>
                  <span class="tag-chip">🎯 ${esc(a.skills)}</span>
                </div>
                <p style="font-size:0.8rem; margin:0.18rem 0 0;">${esc(a.summary)}</p>
                <div class="muted-note" style="font-size:0.75rem; margin-top:0.2rem; padding-top:0.22rem; border-top:1px dashed var(--border);">
                  ${esc(a.rule)}
                </div>
              </article>`).join("") || `<div class="muted-note" style="text-align:center; padding:0.75rem;">Nenhuma ação encontrada.</div>`}
          </div>
        </div>
      `;

      const cardsGrid = body.querySelector("#act24-cards-grid");
      if (cardsGrid) {
        cardsGrid.querySelectorAll("p, .muted-note").forEach((el) => {
          enhanceElementNode(el, { allowInsidePopover: true });
        });
      }

      const inp = body.querySelector("#act24-search");
      if (inp) {
        inp.oninput = (e) => {
          const pos = e.target.selectionStart;
          query = e.target.value || "";
          renderBody(body);
          const re = body.querySelector("#act24-search");
          if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
        };
      }

      body.querySelectorAll("[data-act24-grp]").forEach((btn) => {
        btn.onclick = () => { activeGroup = btn.dataset.act24Grp; playSfx("click"); renderBody(body); };
      });

      const glBtn = body.querySelector("#btn-act24-glossary");
      if (glBtn) glBtn.onclick = () => openGlossaryModal("");
    };

    const body = sh.openDialog("⚔️ Guia Rápido — Ações de Combate (D&D 5.5e / 2024)", "", "modal-lg");
    renderBody(body);
  }

  function openGlossaryModal(initialQuery) {
    closePopover();
    if (!indexReady) rebuildIndex();
    const sh = getShell();
    if (!sh || typeof sh.openDialog !== "function") return;

    let query = String(initialQuery || "");
    let activeCat = "all";

    const visibleTerms = termsList.filter(isEntryAccessible);
    const categories = ["all"].concat(
      Array.from(new Set(visibleTerms.map((t) => t.category))).sort((a, b) => a.localeCompare(b, "pt-BR"))
    );

    const body = sh.openDialog("📘 Glossário Vivo Universal (D&D 5.5e • v7.2)", `
      <div class="no-glossary">
        <div class="shelf-controls" style="margin-bottom:0.5rem;">
          <div class="inline-controls wrap" style="margin-bottom:0.35rem;">
            <input type="text" id="glossary-modal-search" name="glossaryModalSearch" value="${esc(query)}" placeholder="🔍 Pesquisar condição, sentido, maestria, magia, talento, material..." autocomplete="off" style="flex:1;">
            <button type="button" id="btn-gl-actions24" class="btn btn-gold btn-sm">⚔️ Ações 2024</button>
          </div>
          <div class="inline-controls wrap" style="justify-content:space-between; font-size:0.74rem; margin-bottom:0.25rem;">
            <span class="muted-note">Índice Multi-Banco: <strong>${visibleTerms.length}</strong> verbetes acessíveis (${compiledSurfaceCount} formas auto-linkadas).</span>
            <span class="badge ${isGm() ? "badge-arcane" : "badge-emerald"}">${isGm() ? "👑 Modo Mestre (Total)" : "🔒 Zero-Spoiler Ativo"}</span>
          </div>
          <div id="glossary-cat-bar" class="inline-controls wrap" style="margin-top:0.25rem;"></div>
        </div>
        <div id="glossary-results-list" class="features-stack" style="max-height:54vh; overflow-y:auto;"></div>
      </div>
    `, "modal-md");

    if (!body) return;
    const searchInp = body.querySelector("#glossary-modal-search");
    const catBar = body.querySelector("#glossary-cat-bar");
    const listBox = body.querySelector("#glossary-results-list");
    const btnAct24 = body.querySelector("#btn-gl-actions24");
    if (btnAct24) btnAct24.onclick = () => openActions2024Modal();

    const renderList = () => {
      if (catBar) {
        catBar.innerHTML = categories.map((c) => `
          <button type="button" class="btn btn-sm ${activeCat === c ? "btn-gold" : "btn-ink"}" data-gl-cat="${esc(c)}">
            ${c === "all" ? `Todos (${visibleTerms.length})` : esc(c)}
          </button>`).join("");
        catBar.querySelectorAll("[data-gl-cat]").forEach((btn) => {
          btn.onclick = () => { activeCat = btn.dataset.glCat; playSfx("click"); renderList(); };
        });
      }

      const q = norm(query);
      let filtered = visibleTerms.filter((t) => {
        if (activeCat !== "all" && t.category !== activeCat) return false;
        if (!q) return true;
        return norm(`${t.term} ${(t.aliases || []).join(" ")} ${t.category} ${t.badge} ${t.desc} ${t.example || ""}`).includes(q);
      });

      if (q && filtered.length < 3) {
        const direct = lookupTerm(query);
        if (direct && isEntryAccessible(direct) && !filtered.some((x) => norm(x.term) === norm(direct.term))) {
          filtered = [direct].concat(filtered);
        }
      }

      if (!filtered.length) {
        listBox.innerHTML = `<div class="muted-note" style="padding:0.75rem; text-align:center;">Nenhum verbete encontrado para "${esc(query)}".</div>`;
        return;
      }

      listBox.innerHTML = filtered.slice(0, 80).map((t) => {
        const thumb = renderThumbForEntry(t, 36);
        return `
          <article class="parchment-box" style="margin-bottom:0.4rem;">
            <div style="display:flex; gap:0.45rem; align-items:flex-start;">
              ${thumb}
              <div style="flex:1; min-width:0;">
                <div class="box-header">
                  <strong>${esc(t.term)}</strong>
                  <div class="inline-controls">
                    <span class="badge badge-gold">${esc(t.badge)}</span>
                    <button type="button" class="btn btn-ink btn-sm" data-gl-inspect="${esc(t.term)}" title="Abrir com links cruzados">↗</button>
                  </div>
                </div>
                <div style="font-size:0.85rem; margin-top:0.22rem;">
                  ${t.bodyHtml || `<p style="margin:0;">${esc(t.desc)}</p>`}
                  ${t.example ? `<div class="glossary-pop-example"><strong>Exemplo:</strong> ${esc(t.example)}</div>` : ""}
                </div>
              </div>
            </div>
          </article>`;
      }).join("") + (filtered.length > 80
        ? `<div class="muted-note" style="text-align:center;">Mostrando 80 de ${filtered.length} verbetes. Refine sua pesquisa.</div>`
        : "");

      listBox.querySelectorAll("[data-gl-inspect]").forEach((btn) => {
        btn.onclick = () => openTermPopover(btn.dataset.glInspect, btn);
      });
    };

    if (searchInp) {
      searchInp.addEventListener("input", (e) => { query = e.target.value || ""; renderList(); });
      global.setTimeout(() => { try { searchInp.focus(); } catch (_) {} }, 40);
    }

    renderList();
  }

  /* --------------------------------------------------------------------------
     11. OBSERVADOR AUTOMÁTICO LEVE (#app-main) & DELEGAÇÃO GLOBAL
     -------------------------------------------------------------------------- */
  function scheduleScan(el) {
    if (!isBeginnerModeActive() || isAnnotating || !el) return;
    pendingRoots.add(el);
    if (scanTimer) global.clearTimeout(scanTimer);
    scanTimer = global.setTimeout(() => {
      const batch = Array.from(pendingRoots);
      pendingRoots.clear();
      batch.forEach((node) => {
        if (node && node.isConnected) enhanceContainer(node);
      });
    }, 110);
  }

  let rebuildTimer = null;
  function scheduleIndexRebuild() {
    if (rebuildTimer) global.clearTimeout(rebuildTimer);
    rebuildTimer = global.setTimeout(() => {
      rebuildTimer = null;
      rebuildIndex();
    }, 120);
  }

  function startAutoObserver() {
    if (observer || !global.MutationObserver || !global.document) return;
    const root = getAppRoot();
    if (!root) return;

    observer = new global.MutationObserver((mutations) => {
      if (isAnnotating || !isBeginnerModeActive()) return;
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === "childList" && m.addedNodes && m.addedNodes.length) {
          const target = m.target && m.target.nodeType === 1 ? m.target : root;
          if (!target.closest || !target.closest(".no-glossary, .glossary-popover")) {
            scheduleScan(target);
          }
        }
      }
    });

    observer.observe(root, { childList: true, subtree: true });
  }

  function bindGlobalDelegation() {
    if (!global.document) return;

    global.document.addEventListener("click", (ev) => {
      const kwEl = ev.target && ev.target.closest ? ev.target.closest(".kw-link[data-kw]") : null;
      if (kwEl) {
        ev.preventDefault();
        ev.stopPropagation();
        const insidePop = Boolean(popoverEl && popoverEl.contains(kwEl));
        openTermPopover(kwEl.dataset.kw || kwEl.textContent, kwEl, { pushHistory: insidePop });
        return;
      }
      if (popoverEl && !popoverEl.contains(ev.target)) {
        closePopover();
      }
    });

    global.document.addEventListener("keydown", (ev) => {
      if (popoverEl) {
        if (ev.key === "Escape") {
          closePopover();
          return;
        }
        if (ev.altKey && ev.key === "ArrowLeft") {
          ev.preventDefault();
          navigateHistory(-1);
          return;
        }
        if (ev.altKey && ev.key === "ArrowRight") {
          ev.preventDefault();
          navigateHistory(1);
          return;
        }
      }

      if (ev.key !== "Enter" && ev.key !== " ") return;
      const kwEl = ev.target && ev.target.closest ? ev.target.closest(".kw-link[data-kw]") : null;
      if (!kwEl) return;
      ev.preventDefault();
      const insidePop = Boolean(popoverEl && popoverEl.contains(kwEl));
      openTermPopover(kwEl.dataset.kw || kwEl.textContent, kwEl, { pushHistory: insidePop });
    });

    global.addEventListener("resize", () => {
      if (popoverEl && activeAnchorEl) positionPopover(popoverEl, activeAnchorEl);
    });
  }

  function init(shell) {
    if (shell) shellRef = shell;
    if (initialized) {
      rebuildIndex();
      if (isBeginnerModeActive()) scheduleScan(getAppRoot());
      return;
    }
    initialized = true;

    injectPopoverStyles();
    rebuildIndex();
    bindGlobalDelegation();
    startAutoObserver();

    const store = getStore();
    if (store && typeof store.on === "function") {
      store.on("ui:prefs-changed", (ev) => {
        if (ev && ev.key === "beginnerMode") {
          if (ev.val) enhanceContainer(getAppRoot());
          else { closePopover(); clearAnnotations(); }
        }
      });
      store.on("gm:changed", () => { closePopover(); scheduleIndexRebuild(); });
      store.on("profile:switched", () => { closePopover(); scheduleIndexRebuild(); });
      store.on("material:unlocked", () => { scheduleIndexRebuild(); });
      store.on("inventory:changed", () => { scheduleIndexRebuild(); });
      store.on("titles:changed", () => { scheduleIndexRebuild(); });
    }

    if (isBeginnerModeActive()) scheduleScan(getAppRoot());
  }

  /* --------------------------------------------------------------------------
     12. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_GLOSSARY_INLINE` v7.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_GLOSSARY_INLINE = {
    VERSION: "7.2.0",
    ACTIONS_2024,
    getActions2024: () => ACTIONS_2024.slice(),
    openActions2024Modal,
    init,
    registerTerms,
    rebuildIndex,
    lookupTerm,
    annotateText,
    enhanceContainer,
    enhance: enhanceContainer,
    clearAnnotations,
    openTermPopover,
    navigateHistory,
    getHistory: () => ({ items: navHistory.slice(), index: navIndex }),
    closePopover,
    openTermModal,
    openGlossaryModal,
    getStats: () => {
      if (!indexReady) rebuildIndex();
      return {
        totalIndexed: termsList.length,
        accessibleCount: termsList.filter(isEntryAccessible).length,
        autoLinkSurfaceForms: compiledSurfaceCount,
        zeroSpoilerActive: !isGm()
      };
    },
    getAllTerms: () => {
      if (!indexReady) rebuildIndex();
      return termsList.filter(isEntryAccessible);
    }
  };
})(window);
