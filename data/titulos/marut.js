/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 6, ENTREGA 86: TÍTULOS — PATAMAR MARUT (20)
   Arquivo: data/titulos/marut.js
   Dependência: data/titulos/registro-titulos.js (LIVRO_ALMA_TITULOS)
   Conteúdo: Títulos #131 a #150 — "Arauto dos Deuses! A Grande Tormenta!"
   ============================================================================ */

(function (global) {
  "use strict";

  const hub = global.LIVRO_ALMA_TITULOS;
  if (!hub || typeof hub.registerTitlePack !== "function") {
    console.error("LIVRO_ALMA_TITULOS não encontrado. Carregue registro-titulos.js antes de marut.js.");
    return;
  }

  const t = hub.makeTitle;

  hub.registerTitlePack("Patamar Marut (20)", [
    t(131, "intocavel", "Intocável", "marut", "recompensa", "defesa", "passivo",
      "A base da sua CA sem armadura sobe de 10 para 20 (ex.: 20 + DES ou 20 + DES + CON/SAB)!",
      "O valor base do seu cálculo de CA sem armadura sobe de 10 para 20 (ex.: 20 + DES, ou 20 + DES + CON/SAB em Defesa sem Armadura!).",
      { unarmoredBaseAcOverride: 20 }),
    t(132, "sombra_partida", "Sombra Partida", "marut", "recompensa", "furtividade", "passivo",
      "1×/turno usa Disparada e Desengajar SEM gastar nenhuma Ação!",
      "1× por turno, você pode usar Disparada e Desengajar sem gastar nenhuma Ação (inclusive ambas no mesmo turno!)."),
    t(133, "mil_truques", "Mil Truques", "marut", "recompensa", "magia", "passivo",
      "Aprende TODOS os Truques oficiais do jogo (34+ Truques 5.5e)!",
      "Você aprende TODOS os Truques oficiais do jogo (todos os 34+ Truques 5.5e + os aprovados pelo Mestre).",
      { grantsSpellcasting: true, knowsAllCantrips: true }),
    t(134, "mil_laminas", "Mil Lâminas", "marut", "recompensa", "combate", "passivo",
      "Usa a ação Atacar também como Ação Bônus; se tiver Surto de Ação, usa 2× no mesmo turno!",
      "Pode executar a ação Atacar também como Ação Bônus; além disso, se possuir Surto de Ação, pode usá-lo 2 vezes no mesmo turno."),
    t(135, "genio_magico", "Gênio Mágico", "marut", "recompensa", "magia", "passivo",
      "Aprende Nv. 3 e Nv. 6 de 1 Subclasse de Mago 5.5e, OU Nv. 3 de 2 Subclasses de Mago diferentes!",
      "Aprende as características de Nível 3 e Nível 6 de 1 Subclasse de Mago 5.5e (Abjurador, Adivinho, Evocador ou Ilusionista), OU a característica de Nível 3 de 2 Subclasses de Mago diferentes.",
      null, { choicePrompt: "Subclasse(s) de Mago 5.5e escolhida(s)" }),
    t(136, "indesejado_numero_1", "Indesejado Número 1", "marut", "punicao", "furtividade", "evento",
      "O plano inteiro caça o grupo: 12 horas para fugir de plano ou forjar a própria morte!",
      "O plano inteiro caça você e seus companheiros: vocês têm 12 horas para fugir para outro Plano de Existência ou forjar a própria morte, enquanto aventureiros de renome do mesmo nível os perseguem. Escapar ou forjar a morte remove o título."),
    t(137, "filho_de_deus", "Filho de Deus", "marut", "recompensa", "divino", "ativo",
      "Conjura Palavra Divina (7º círculo 5.5e) sem espaço ⌊BP/2⌋ vezes/Descanso Longo!",
      "Conjura Palavra Divina (7º círculo 5.5e) sem espaço nem materiais ⌊BP/2⌋ vezes / Descanso Longo.",
      { innateSpell: { name: "Palavra Divina", uses: "HALF_BP", rest: "long" }, resourcePool: { id: "tit_filho_deus", name: "Palavra Divina (Título)", max: "HALF_BP", rest: "long" } }),
    t(138, "cataclisma_arcano", "Cataclisma Arcano", "marut", "recompensa", "magia", "passivo",
      "Todas as magias em área têm o DOBRO do raio/cone/Emanação/alcance ou o DOBRO de alvos!",
      "Todas as suas magias em área têm o dobro do raio, lado, cone, Emanação, alcance ou o dobro de alvos."),
    t(139, "imortal", "Imortal", "marut", "recompensa", "defesa", "passivo",
      "Imunidade a 1 dano escolhido, Resistência a TODOS os outros danos e Vantagem em TR contra Condições!",
      "Escolha 1 tipo de dano: você ganha Imunidade a ele e Resistência a todos os outros tipos de dano, além de Vantagem em TR para evitar ou encerrar qualquer Condição.",
      null, { choicePrompt: "Tipo de dano escolhido para Imunidade" }),
    t(140, "divino", "Divino", "marut", "recompensa", "divino", "ativo",
      "Ação implora intervenção divina (1d100 ≤ nível; para Clérigos é automática e colossal)!",
      "1 Ação: implora auxílio divino e rola 1d100; resultado ≤ seu nível = a divindade intervém (recarga: 7 dias se intervir, Descanso Longo se falhar). Para Clérigos: a intervenção é automática e de poder/abrangência muito maiores (decididos pelo Mestre).",
      { roller: "divino", resourcePool: { id: "tit_divino", name: "Intervenção (Título Divino)", max: 1, rest: "long" } }),
    t(141, "moldador_de_realidades", "Moldador de Realidades", "marut", "recompensa", "magia", "ativo",
      "Ação Bônus ao conjurar altera 1 palavra do texto de efeito da magia (Substituir, Excluir ou Permutar)!",
      "Ao conjurar qualquer magia, gaste Ação Bônus para alterar 1 palavra do texto de efeito (números não contam) por Substituir, Excluir ou Permutar (o texto resultante precisa fazer sentido ou a magia falha)."),
    t(142, "inalcancavel", "Inalcançável", "marut", "recompensa", "defesa", "passivo",
      "Escolhe 1 dos 6 Atributos para se tornar imediatamente 30 (+10)!",
      "Escolha 1 dos 6 Atributos: seu valor torna-se imediatamente 30 (+10)!",
      { setAttr30: true }, { choicePrompt: "Escolha o Atributo (FOR, DES, CON, INT, SAB ou CAR) que vira 30" }),
    t(143, "fim_derradeiro", "Fim Derradeiro", "marut", "recompensa", "morte", "passivo",
      "Ataques CaC impedem cura (só Desejo); quem você mata só revive com Desejo ou Ressurreição Verdadeira!",
      "Seus ataques corpo a corpo impedem qualquer cura dos PV perdidos (curáveis apenas com Desejo), e qualquer criatura morta por você só pode voltar à vida com Desejo ou Ressurreição Verdadeira."),
    t(144, "deicida", "Deicida", "marut", "recompensa", "morte", "companheiro",
      "Conjura Invocar Corruptor (6º círculo) sem espaço BP vezes/Descanso Longo!",
      "Conjura Invocar Corruptor (6º círculo 5.5e / Chamado Infernal) sem espaço/materiais BP vezes / Descanso Longo; o Corruptor obedece sem custar ação enquanto a ordem não ferir o alinhamento dele.",
      { innateSpell: { name: "Invocar Corruptor", uses: "BP", rest: "long" }, resourcePool: { id: "tit_deicida", name: "Invocar Corruptor (Título)", max: "BP", rest: "long" } }),
    t(145, "corruptor_de_celestiais", "Corruptor de Celestiais", "marut", "misto", "morte", "ativo",
      "Alinhamento Mau; Resistência e Críticos automáticos vs Celestiais; TR SAB CD 17 enfeitiça Celestial ND ≤ 16!",
      "Alinhamento muda para Mau; Resistência a todo dano e efeito vindo de Celestiais; todos os acertos contra Celestiais são Críticos; força Celestial de ND ≤ 16 a TR SAB CD 17 (Vantagem em combate) ou fica Enfeitiçado/Amigável por 24h (sucesso = imune)."),
    t(146, "matador_de_dragoes", "Matador de Dragões", "marut", "recompensa", "combate", "companheiro",
      "1×/dia sacrifica metade dos PV atuais para mutar-se em qualquer Gigante (MM 2024) de ND < nível!",
      "1× / dia, sacrifique metade dos seus PV atuais para mutar-se em qualquer Gigante (MM 2024) de ND menor que seu nível (mantém tendência, personalidade e maior INT/SAB/CAR; usa a ficha do Gigante até cair a 0 PV e voltar ao normal).",
      { resourcePool: { id: "tit_matador_dragoes", name: "Forma Gigante", max: 1, rest: "long" } }),
    t(147, "terror_dos_inferos", "Terror dos Ínferos", "marut", "recompensa", "divino", "passivo",
      "Resistência e Críticos automáticos vs Corruptores; mata Corruptores permanentemente em qualquer plano!",
      "Resistência a todo dano e efeito vindo de Corruptores; todos os acertos contra Corruptores são Críticos; você pode matar permanentemente um Corruptor mesmo fora do plano de origem dele."),
    t(148, "angustia_das_aberracoes", "Angústia das Aberrações", "marut", "recompensa", "divino", "ativo",
      "Resistência e Críticos automáticos vs Aberrações; 1×/dia força Aberração a TR CON CD 17 ou Petrificada!",
      "Resistência a todo dano e efeito vindo de Aberrações; todos os acertos contra Aberrações são Críticos; 1× / dia, força uma Aberração a TR CON CD 17 ou fica Petrificada automaticamente (sucesso = imune).",
      { resourcePool: { id: "tit_angustia_aber", name: "Petrificar Aberração", max: 1, rest: "long" } }),
    t(149, "da_verdadeira_ressurreicao", "Da Verdadeira Ressurreição", "marut", "recompensa", "divino", "evento",
      "Ao morrer, conjura automaticamente Ressurreição Verdadeira em si mesmo em até 1 ano!",
      "Ao morrer, se nenhuma contramedida impedir em até 1 ano, sua alma conjura automaticamente Ressurreição Verdadeira em si mesmo (se não houver corpo, você escolhe o plano e o local onde o novo corpo surgirá)."),
    t(150, "semideus", "Semideus", "marut", "recompensa", "divino", "companheiro",
      "Tipo muda para Celestial e ganha todas as Ações do Planetário (Planetar, MM 2024 — ND 16)!",
      "Seu tipo de criatura muda para Celestial e você aprende a executar todas as Ações do Planetário (Planetar, MM 2024 — ND 16): Ataques Múltiplos, Espada Grande Radiante (4d6+7 + 5d8 Radiante), Toque Curativo (6d8+3, 4×/dia) e Conjuração Inata!",
      { creatureTypeOverride: "Celestial", resourcePool: { id: "tit_semideus_cura", name: "Toque Curativo (Planetário)", max: 4, rest: "long" } })
  ]);
})(window);
