/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 85: TÍTULOS — PATAMAR LEVIATÃ (22)
   Arquivo: data/titulos/leviata.js
   Dependência: data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Conteúdo: Títulos #109 a #130 — "Heróis Lendários ou Vilões Terríveis!"
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_TITULOS;
  if (!hub || typeof hub.registerTitlePack !== "function") {
    console.error("LIVRO_ALMA_TITULOS não encontrado. Carregue registro-titulos.js antes de leviata.js.");
    return;
  }

  const t = hub.makeTitle;

  hub.registerTitlePack("Patamar Leviatã (22)", [
    t(109, "velocista", "Velocista", "leviata", "recompensa", "exploracao", "passivo",
      "Ganha bônus nos deslocamentos igual ao deslocamento base da sua Espécie (ex.: 9 m → 18 m)!",
      "Ganha um bônus em seus deslocamentos igual ao deslocamento base da sua Espécie (ex.: Humano 9 m → 18 m).",
      { doubleBaseSpeciesSpeed: true }),
    t(110, "exercito_de_um_so", "Exército de Um Só", "leviata", "recompensa", "combate", "companheiro",
      "1×/Longo invoca ⌊BP/2⌋ guerreiros aliados (nível ⌊Nível/3⌋) por 1 minuto.",
      "1× / Descanso Longo, invoca ⌊BP/2⌋ guerreiros aliados por 1 minuto (nível = ⌊Nível/3⌋, baseados no Warrior MM 2024).",
      { resourcePool: { id: "tit_exercito", name: "Exército de Um Só", max: 1, rest: "long" } }),
    t(111, "escudo_divino", "Escudo Divino", "leviata", "recompensa", "defesa", "passivo",
      "+3 na CA permanente (Escudo da Fé aprimorado acumulável com outro conjurador).",
      "Você está permanentemente sob efeito aprimorado de Escudo da Fé, recebendo +3 na CA (acumulável com outro Escudo da Fé conjurado por outra criatura).",
      { acFlatBonus: 3 }),
    t(112, "senhor_da_morte", "Senhor da Morte", "leviata", "recompensa", "morte", "ativo",
      "Vincula alma a 1 gema (1.000+ po): morrer a até 1,6 km consome a gema e revive com PV cheios!",
      "Ritual de 12h vincula sua alma a 1 gema (1.000+ po). Se morrer definitivamente a até 1,6 km no mesmo plano, a gema vira pó e você revive imediatamente com PV cheios (máx. 1 gema vinculada por vez)."),
    t(113, "ressurgido", "Ressurgido", "leviata", "misto", "morte", "companheiro",
      "Ao morrer definitivamente, retorna como Morto-Vivo (MM 2024) de ND próximo focado em vingança.",
      "Ao morrer definitivamente, retorna como Morto-Vivo (MM 2024) com ND mais próximo do seu nível (em empate, menor ND), tendência Leal e Mau, focado em destruir seu objeto de rancor. Mantém maior INT/SAB/CAR e personalidade corrompida."),
    t(114, "meio_morto_meio_vivo", "Meio Morto, Meio Vivo", "leviata", "misto", "morte", "ativo",
      "Tipo muda para Morto-Vivo; ⌊BP/2⌋×/Longo Vantagem em TR Morte e levanta com ¼ dos PV Máximos!",
      "Seu tipo de criatura muda para Morto-Vivo. ⌊BP/2⌋ vezes / Descanso Longo, tem Vantagem em Testes contra a Morte e, ao passar, levanta imediatamente com ¼ dos seus PV Máximos em vez de apenas estabilizar.",
      { creatureTypeOverride: "Morto-Vivo", resourcePool: { id: "tit_meio_morto", name: "Reerguer Morto-Vivo", max: "HALF_BP", rest: "long" } }),
    t(115, "inexistente", "Inexistente", "leviata", "recompensa", "morte", "passivo",
      "Sem Tipo de Criatura (imune a efeitos que alvejam tipos) e imune a efeitos que especificam partes do corpo.",
      "Deixa de pertencer a qualquer Tipo de Criatura (imune a efeitos direcionados a tipos específicos; ainda afetado por efeitos que excluam um tipo). Além disso, efeitos que especificam partes do corpo não o afetam.",
      { creatureTypeOverride: "Nenhum (Inexistente)" }),
    t(116, "procurado_vivo_ou_morto", "Procurado Vivo ou Morto", "leviata", "punicao", "furtividade", "evento",
      "Cidades mobilizam 2d10 guerreiros de elite; fora de cidades 50%/dia de emboscada de Ladino Assassino.",
      "Evolução de Inimigo do Estado: no reino em questão, entrar em cidades mobiliza 2d10 guerreiros de elite (nível = BP) e fora de cidades há 50%/dia de emboscada de um Ladino Assassino do mesmo nível. Em outros reinos, conta como Procurado."),
    t(117, "lamina_estrondosa", "Lâmina Estrondosa", "leviata", "recompensa", "combate", "passivo",
      "Todos os ataques CaC aplicam Lâmina Trovejante (+1d8 Trovejante se o alvo se mover voluntariamente).",
      "Todos os seus ataques corpo a corpo com arma aplicam automaticamente o efeito de Lâmina Trovejante (Booming Blade Nv. 1: se o alvo se mover voluntariamente antes do seu próximo turno, sofre 1d8 Trovejante)."),
    t(118, "imparavel", "Imparável", "leviata", "recompensa", "combate", "ativo",
      "Ataques de Oportunidade contra você falham sempre; Disparada + Bônus ataca TODOS ao redor com Crítico automático!",
      "Todos os Ataques de Oportunidade contra você falham automaticamente. Ao usar a ação Disparada, pode gastar sua Ação Bônus ao final do movimento para fazer 1 ataque CaC em área contra todas as criaturas no alcance (indiscriminado!) — todo acerto é Acerto Crítico!"),
    t(119, "da_voz_angelical", "Da Voz Angelical", "leviata", "recompensa", "social", "ativo",
      "Aprende Sugestão e pode conjurá-la à vontade como Truque!",
      "Aprende Sugestão e pode conjurá-la como Truque (conta no limite de preparadas; se já a conhecia, fica sempre preparada sem contar no limite).",
      { innateSpell: { name: "Sugestão", uses: "AT_WILL", rest: "none" } }),
    t(120, "cortador_de_nuvens", "Cortador de Nuvens", "leviata", "recompensa", "exploracao", "passivo",
      "Manifesta asas translúcidas ganhando Deslocamento de Voo igual ao de caminhada (ou soma se já voar).",
      "Manifesta asas translúcidas (aparência à escolha), ganhando Deslocamento de Voo igual ao de caminhada (se já tinha voo, soma +deslocamento de caminhada ao voo existente!).",
      { flySpeedAddWalk: true }),
    t(121, "esgrimista_magistral", "Esgrimista Magistral", "leviata", "recompensa", "combate", "passivo",
      "Ataques CaC com qualquer Espada somam o DOBRO do modificador de atributo no ataque e no dano!",
      "Ao realizar ataques corpo a corpo com qualquer Espada (categoria Espadas do Guia), você adiciona o dobro do seu modificador de atributo nas jogadas de ataque e dano.",
      { swordDoubleAttrMod: true }),
    t(122, "feiticeiro_supremo", "Feiticeiro Supremo", "leviata", "recompensa", "magia", "passivo",
      "1 Metamagia escolhida aplica-se passivamente a TODAS as suas magias!",
      "Escolha 1 Metamagia (5.5e): ela se aplica passivamente a todas as suas magias. Se a Metamagia exigir pontos extras para efeitos ampliados, faça TR CAR (CD 16 + pontos extras) — em falha, nenhum efeito metamágico ocorre.",
      null, { choicePrompt: "Metamagia passiva escolhida" }),
    t(123, "avatar_da_natureza", "Avatar da Natureza", "leviata", "recompensa", "exploracao", "companheiro",
      "Conjura Conjurar Animais sem espaço BP vezes/Descanso Longo.",
      "Conjura Conjurar Animais (chega no próximo turno) sem espaço nem materiais BP vezes / Descanso Longo.",
      { innateSpell: { name: "Conjurar Animais", uses: "BP", rest: "long" }, resourcePool: { id: "tit_avatar_nat", name: "Conjurar Animais (Título)", max: "BP", rest: "long" } }),
    t(124, "rejeitado_por_todos", "Rejeitado por Todos", "leviata", "punicao", "social", "passivo",
      "Falha automática em socialização e Desvantagem lidando com pessoas (só perde com Bem-Aventurado).",
      "Exceto o grupo aliado, todos o ignoram ou respondem com hostilidade: você falha automaticamente em testes de socialização (Influenciar) e tem Desvantagem em qualquer teste envolvendo lidar com pessoas. Só perde ao conquistar Bem-Aventurado."),
    t(125, "regicida", "Regicida", "leviata", "punicao", "social", "evento",
      "Condenado à morte em 3 dias; escapar marca todos com Procurado Vivo ou Morto até anistia de novo poder.",
      "Condenado à morte em 3 dias (mantido com Algemas Dimensionais sob guarda especial); se escapar, todos os envolvidos na fuga recebem Procurado Vivo ou Morto, perdem qualquer título de nobreza ou proteção legal no reino e permanecem caçados até que um novo poder assuma o trono e conceda anistia ou a sentença seja revogada."),
    t(126, "decapitador", "Decapitador", "leviata", "misto", "combate", "passivo",
      "Armas Cortantes causam −1d4, mas 2º Crítico no d20 em Crítico DECEPA a cabeça (+6d8 se imune/lendário)!",
      "Acertos CaC com armas Cortantes causam −1d4 de dano; porém, em Acerto Crítico contra criatura com cabeça, role outro d20 — um 2º Crítico decepa uma cabeça (morte instantânea se não puder sobreviver sem ela; imunes/Ações Lendárias/muito grandes sofrem +6d8 Cortante extra)."),
    t(127, "tomo_da_verdade", "Tomo da Verdade", "leviata", "recompensa", "magia", "passivo",
      "Aprende a produzir (por 500 po) e usar um Grimório exatamente como um Mago 5.5e.",
      "Aprende a produzir (por 500 po) e usar um Grimório exatamente como um Mago 5.5e.",
      { grantsSpellcasting: true }),
    t(128, "stalker", "Stalker", "leviata", "misto", "exploracao", "ativo",
      "Desvantagem em socialização, mas conjura Localizar Animais/Plantas e Localizar Objeto como Truques!",
      "Desvantagem em testes de socialização; em troca, aprende Localizar Animais ou Plantas e Localizar Objeto como Truques (sem contar no limite de magias).",
      { innateSpell: { name: "Localizar Objeto", uses: "AT_WILL", rest: "none" } }),
    t(129, "fidalgo_eterno", "Fidalgo Eterno", "leviata", "recompensa", "divino", "companheiro",
      "Um Dragão Dourado Jovem (MM 2024 — ND 10) torna-se seu aliado fiel na campanha!",
      "Um Dragão Dourado Jovem (MM 2024 — ND 10) admira sua honra e torna-se seu aliado fiel para acompanhar sua saga."),
    t(130, "furta_vidas", "Furta Vidas", "leviata", "recompensa", "morte", "passivo",
      "Crítico CaC mágico (não Constructo/Morto-Vivo): +10 Necrótico (só cura Longo/Desejo) e +10 PV Temp!",
      "Em Acerto Crítico com arma CaC mágica contra alvo que não seja Constructo ou Morto-Vivo: causa +10 Necrótico extra e você ganha +10 PV Temporários. PV perdidos dessa maneira só curam com Descanso Longo ou Desejo.")
  ]);
})(window);
