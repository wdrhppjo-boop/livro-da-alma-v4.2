/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 5, ENTREGA 55: MAGIAS DE 3º CÍRCULO (PHB 2024)
   Arquivo: data/magias/circulo-3.js
   Dependência: data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Conteúdo: 48 Magias de 3º Círculo oficiais 5.5e (incluindo Bola de Fogo,
             Contramagia 5.5e, Espíritos Guardiões, Revivificar, Velocidade,
             Voo, Invocar Feérico/Morto-Vivo e todas as magias das subclasses).
   ============================================================================ */

(function (global) {
  "use strict";

  if (!global.LIVRO_ALMA_MAGIAS || typeof global.LIVRO_ALMA_MAGIAS.registerSpellPack !== "function") {
    console.error("LIVRO_ALMA_MAGIAS não encontrado. Carregue motor-magias.js antes de circulo-3.js.");
    return;
  }

  global.LIVRO_ALMA_MAGIAS.registerSpellPack("3º Círculo (5.5e)", [
    {
      n: "Ampliar Plantas", en: "Plant Growth", l: 3, s: "Transmutação", t: "1 Ação ou 8 Horas", r: "45 m", d: "Instantânea", c: "V, S",
      cls: ["bardo", "druida", "patrulheiro"],
      desc: "1 Ação: vegetação em raio de 30 m cresce densa (1,5 m de movimento custa 6 m!). 8 Horas: enriquece solo em 800 m dobrando colheitas por 1 ano."
    },
    {
      n: "Andar na Água", en: "Water Walk", l: 3, s: "Transmutação", t: "1 Ação", r: "9 m", d: "1 hora", c: "V, S, M",
      mat: "Um pedaço de cortiça", rit: true, cls: ["clerigo", "druida", "feiticeiro", "patrulheiro"],
      desc: "Até 10 criaturas voluntárias caminham normalmente sobre água, lama, neve, areia movediça ou lava como se fosse chão sólido (não protege contra calor da lava)."
    },
    {
      n: "Animar Mortos", en: "Animate Dead", l: 3, s: "Necromancia", t: "1 Minuto", r: "3 m", d: "Instantânea", c: "V, S, M",
      mat: "Gota de sangue, pedaço de carne e pó de osso", cls: ["clerigo", "mago"],
      desc: "Ergue 1 Esqueleto ou Zumbi sob seu controle por 24 horas (Ação Bônus comanda mentalmente). Reconjurar renova controle de até 4 mortos-vivos.",
      up: "+2 mortos-vivos criados ou mantidos por círculo acima do 3º."
    },
    {
      n: "Arma Elemental", en: "Elemental Weapon", l: 3, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S",
      conc: true, dmg: "1d4", dmgType: "Energia", cls: ["druida", "paladino", "patrulheiro", "artifice"],
      desc: "Arma não mágica torna-se mágica (+1 ataque e +1d4 de Ácido, Elétrico, Fogo, Frio ou Trovejante).",
      up: "5º–6º: +2 ataque e +2d4; 7º+: +3 ataque e +3d4."
    },
    {
      n: "Aura de Vitalidade", en: "Aura of Vitality", l: 3, s: "Abjuração", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 1 min", c: "V",
      conc: true, heal: "2d6", cls: ["clerigo", "druida", "paladino"],
      desc: "Emanação curativa de 9 m ao seu redor: em cada turno (como Ação Bônus), 1 criatura na aura recupera 2d6 PV (até 20d6 ao longo de 1 minuto!)."
    },
    {
      n: "Bola de Fogo", en: "Fireball", l: 3, s: "Evocação", t: "1 Ação", r: "45 m", d: "Instantânea", c: "V, S, M",
      mat: "Bolinha de guano de morcego e enxofre", save: "DES", dmg: "8d6", dmgType: "Fogo", cls: ["feiticeiro", "mago"],
      desc: "Explosão ígnea em esfera de 6 m de raio (contorna esquinas): criaturas fazem TR de DES, sofrendo 8d6 Fogo em falha ou metade em sucesso.",
      up: "+1d6 Fogo por círculo acima do 3º."
    },
    {
      n: "Círculo Mágico", en: "Magic Circle", l: 3, s: "Abjuração", t: "1 Minuto", r: "3 m", d: "1 hora", c: "V, S, M",
      mat: "Água benta ou pó de prata e ferro (100 po, consumido)", cls: ["bruxo", "clerigo", "mago", "paladino"],
      desc: "Cilindro de 3 m de raio contra 1+ tipos (Celestiais, Elementais, Feéricos, Corruptores ou Mortos-Vivos): bloqueia entrada, impõe Desvantagem e impede teleporte/encanto (pode inverter para aprisionar).",
      up: "+1 hora de duração por círculo acima do 3º."
    },
    {
      n: "Clarividência", en: "Clairvoyance", l: 3, s: "Adivinhação", t: "10 Minutos", r: "1,5 km", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Foco de 100+ po (chifre ou olho de vidro)", conc: true, cls: ["bardo", "clerigo", "feiticeiro", "mago"],
      desc: "Cria sensor invisível em local familiar (ou óbvio a até 1,5 km) permitindo ver OU ouvir através dele (troca sentido com Ação Bônus)."
    },
    {
      n: "Conjurar Animais", en: "Conjure Animals", l: 3, s: "Conjuração", t: "1 Ação", r: "18 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "DES", dmg: "3d10", dmgType: "Cortante", cls: ["druida", "patrulheiro"],
      desc: "Reformulado 5.5e! Invoca matilha espectral (Grande, move 9 m): dá Vantagem em TR FOR a você e aliados a 1,5 m; quando inimigo entra a 3 m ou encerra o turno lá, faz TR DES ou sofre 3d10 Cortante.",
      up: "+1d10 Cortante por círculo acima do 3º."
    },
    {
      n: "Conjurar Saraivada", en: "Conjure Barrage", l: 3, s: "Conjuração", t: "1 Ação", r: "Pessoal (18 m)", d: "Instantânea", c: "V, S, M",
      mat: "Uma munição ou arma de arremesso", save: "DES", dmg: "5d8", dmgType: "Energia", cls: ["patrulheiro"],
      desc: "Reformulado 5.5e! Multiplica sua arma/munição em cone de 18 m de projéteis espectrais (apenas criaturas escolhidas!): TR de DES ou 5d8 Energia (metade em sucesso).",
      up: "+1d8 Energia por círculo acima do 3º."
    },
    {
      n: "Contramagia", en: "Counterspell", l: 3, s: "Abjuração", t: "1 Reação", r: "18 m", d: "Instantânea", c: "S",
      save: "CON", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Reformulado 5.5e! Reação ao ver criatura conjurar magia a 18 m: o conjurador faz TR de CON — em falha a magia é dissipada sem efeito e ele NÃO perde o espaço de magia gasto (apenas a ação)."
    },
    {
      n: "Convocar Relâmpagos", en: "Call Lightning", l: 3, s: "Conjuração", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S",
      conc: true, save: "DES", dmg: "3d10", dmgType: "Elétrico", cls: ["druida"],
      desc: "Nuvem tempestuosa (raio 18 m): ao conjurar e com Ação nos turnos seguintes, dispara raio em ponto a 36 m (raio 1,5 m): TR DES ou 3d10 Elétrico (4d10 sob tempestade natural; metade em sucesso).",
      up: "+1d10 Elétrico por círculo acima do 3º."
    },
    {
      n: "Destruição Cegante", en: "Blinding Smite", l: 3, s: "Evocação", t: "1 Ação Bônus", r: "Pessoal", d: "1 min", c: "V",
      save: "CON", dmg: "3d8", dmgType: "Radiante", cls: ["paladino"],
      desc: "5.5e (sem Concentração!): logo após acertar CaC/Desarmado, causa +3d8 Radiante e o alvo fica automaticamente Cego até passar em TR de CON no fim do turno dele!",
      up: "+1d8 Radiante por círculo acima do 3º."
    },
    {
      n: "Dificultar Detecção", en: "Nondetection", l: 3, s: "Abjuração", t: "1 Ação", r: "Toque", d: "8 horas", c: "V, S, M",
      mat: "Pó de diamante de 25 po (consumido)", cls: ["bardo", "mago", "patrulheiro"],
      desc: "Oculta 1 criatura ou local tocado (até 3 m) contra qualquer magia de Adivinhação e sensores mágicos de vidência por 8 horas."
    },
    {
      n: "Dissipar Magia", en: "Dispel Magic", l: 3, s: "Abjuração", t: "1 Ação", r: "36 m", d: "Instantânea", c: "V, S",
      cls: ["bardo", "bruxo", "clerigo", "druida", "feiticeiro", "mago", "paladino", "patrulheiro", "artifice"],
      desc: "Encerra automaticamente qualquer magia de 3º círculo ou inferior no alvo. Para círculos maiores, faça teste do atributo de conjuração (CD = 10 + círculo da magia).",
      up: "Encerra automaticamente magias de círculo igual ou inferior ao espaço gasto."
    },
    {
      n: "Enviar Mensagem", en: "Sending", l: 3, s: "Adivinhação", t: "1 Ação", r: "Ilimitado", d: "1 rodada", c: "V, S, M",
      mat: "Fio fino de cobre", cls: ["bardo", "clerigo", "mago"],
      desc: "Envia mensagem mental de até 25 palavras para 1 criatura conhecida em qualquer lugar (mesmo em outro plano, 5% de chance de falha); ela pode responder imediatamente com até 25 palavras."
    },
    {
      n: "Espíritos Guardiões", en: "Spirit Guardians", l: 3, s: "Conjuração", t: "1 Ação", r: "Pessoal (4,5 m)", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um símbolo sagrado", conc: true, save: "SAB", dmg: "3d8", dmgType: "Radiante", cls: ["clerigo"],
      desc: "Emanação de 4,5 m de espíritos protetores: deslocamento de inimigos cai pela metade na área e, ao entrar ou encerrar o turno lá (1×/turno), fazem TR de SAB sofrendo 3d8 Radiante ou Necrótico (metade em sucesso).",
      up: "+1d8 por círculo acima do 3º."
    },
    {
      n: "Falar com os Mortos", en: "Speak with Dead", l: 3, s: "Necromancia", t: "1 Ação", r: "3 m", d: "10 min", c: "V, S, M",
      mat: "Incenso queimando", cls: ["bardo", "clerigo", "mago"],
      desc: "Concede semelhança de vida a um cadáver com boca (não Morto-Vivo) permitindo fazer até 5 perguntas (respostas curtas/crípticas; só funciona 1× a cada 10 dias no mesmo corpo)."
    },
    {
      n: "Falar com Plantas", en: "Speak with Plants", l: 3, s: "Transmutação", t: "1 Ação", r: "Pessoal (9 m)", d: "10 min", c: "V, S",
      cls: ["bardo", "druida", "patrulheiro"],
      desc: "Comunica-se com plantas comuns a até 9 m para obter informações sobre eventos das últimas 24h ou transformar vegetação em Terreno Difícil / caminho livre."
    },
    {
      n: "Fome de Hadar", en: "Hunger of Hadar", l: 3, s: "Conjuração", t: "1 Ação", r: "45 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Tentáculo de polvo em conserva", conc: true, save: "DES", dmg: "2d6", dmgType: "Frio", cls: ["bruxo"],
      desc: "Esfera de 6 m de vácuo escuro (Terreno Difícil + Cego dentro): 2d6 Frio no início do turno e TR de DES ou 2d6 Ácido no fim do turno.",
      up: "+1d6 Frio ou Ácido por círculo acima do 3º."
    },
    {
      n: "Forma Gasosa", en: "Gaseous Form", l: 3, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Tira de gaze", conc: true, cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Alvo vira nuvem de névoa (Voo 3 m, passa por frestas, Resistência a dano não mágico e Vantagem em TR de FOR/DES/CON; não ataca nem conjura).",
      up: "+1 criatura adicional por círculo acima do 3º."
    },
    {
      n: "Glifo de Vigilância", en: "Glyph of Warding", l: 3, s: "Abjuração", t: "1 Hora", r: "Toque", d: "Até ser dissipada ou ativado", c: "V, S, M",
      mat: "Incenso e pó de diamante de 200 po (consumido)", save: "DES", dmg: "5d8", dmgType: "Energia", cls: ["bardo", "clerigo", "mago", "artifice"],
      desc: "Inscreve runa quase invisível em superfície/objeto: Runas Explosivas (esfera 6 m, 5d8 Ácido/Elétrico/Fogo/Frio/Trovejante) OU Glifo de Magia (armazena magia de até 3º círculo).",
      up: "+1d8 nas Runas Explosivas ou armazena magia de círculo igual ao espaço gasto."
    },
    {
      n: "Idiomas", en: "Tongues", l: 3, s: "Adivinhação", t: "1 Ação", r: "Toque", d: "1 hora", c: "V, M",
      mat: "Pequena estátua de argila de um zigurate", cls: ["bardo", "bruxo", "clerigo", "feiticeiro", "mago"],
      desc: "A criatura tocada compreende qualquer idioma falado e, quando fala, qualquer criatura que saiba ao menos 1 idioma entende perfeitamente."
    },
    {
      n: "Imagem Maior", en: "Major Image", l: 3, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Um pouco de lã", conc: true, cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Cria ilusão sensorial completa (visão, som, cheiro e temperatura) em cubo de 6 m, movível com sua Ação.",
      up: "6º+ círculo: dura até ser dissipada, sem Concentração."
    },
    {
      n: "Indetectável", en: "Nondetection (Alias)", l: 3, s: "Abjuração", t: "1 Ação", r: "Toque", d: "8 horas", c: "V, S, M",
      mat: "Pó de diamante de 25 po (consumido)", cls: ["bardo", "mago", "patrulheiro"],
      desc: "Variante nominal de Dificultar Detecção: oculta criatura ou objeto contra toda magia de Adivinhação e sensores de vidência por 8 horas."
    },
    {
      n: "Invocar Feérico", en: "Summon Fey", l: 3, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Flor dourada de 300+ po", conc: true, cls: ["druida", "mago", "patrulheiro", "bruxo"],
      desc: "Invoca um Espírito Feérico (Fumegante, Alegre ou Trapaceiro) com teleporte 9 m como Ação Bônus e Multiataque escalável com o espaço gasto.",
      up: "Escala PV, CA, dano e ataques (⌊círculo/2⌋) com o círculo gasto."
    },
    {
      n: "Invocar Morto-Vivo", en: "Summon Undead", l: 3, s: "Necromancia", t: "1 Ação", r: "27 m", d: "Conc., até 1 hora", c: "V, S, M",
      mat: "Crânio dourado de 300+ po", conc: true, cls: ["bruxo", "mago"],
      desc: "Invoca um Espírito Morto-Vivo (Fantasmagórico, Pútrido ou Esquelético) obediente que aplica Amedrontado, Paralisado (se envenenado) ou rajadas necróticas.",
      up: "Escala PV, CA, dano e Multiataque (⌊círculo/2⌋) com o espaço gasto."
    },
    {
      n: "Lentidão", en: "Slow", l: 3, s: "Transmutação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma gota de melaço", conc: true, save: "SAB", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Até 6 criaturas em cubo de 12 m fazem TR de SAB: em falha têm metade do deslocamento, −2 na CA e TR de DES, perdem Reações, fazem só 1 ataque por turno e não podem usar Ação + Ação Bônus juntas."
    },
    {
      n: "Luz do Dia", en: "Daylight", l: 3, s: "Evocação", t: "1 Ação", r: "18 m", d: "1 hora", c: "V, S",
      cls: ["clerigo", "druida", "feiticeiro", "paladino", "patrulheiro"],
      desc: "Reformulado 5.5e! Esfera de 18 m de LUZ SOLAR real (+18 m Penumbra) que dissipa escuridão mágica de até 3º círculo e ativa sensibilidade à luz solar!"
    },
    {
      n: "Manto do Cruzado", en: "Crusader's Mantle", l: 3, s: "Evocação", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 1 min", c: "V",
      conc: true, dmg: "1d4", dmgType: "Radiante", cls: ["paladino"],
      desc: "Emanação de 9 m: todos os aliados na aura causam +1d4 Radiante extra sempre que acertarem ataques com armas ou Ataques Desarmados."
    },
    {
      n: "Medo", en: "Fear", l: 3, s: "Ilusão", t: "1 Ação", r: "Pessoal (9 m)", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Uma pena branca", conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Cone de 9 m de terror visceral: criaturas falham TR de SAB, largam o que seguram, ficam Amedrontadas e precisam usar Disparada fugindo de você."
    },
    {
      n: "Montaria Fantasmagórica", en: "Phantom Steed", l: 3, s: "Ilusão", t: "1 Minuto", r: "9 m", d: "1 hora", c: "V, S",
      rit: true, cls: ["mago"],
      desc: "Invoca corcel quase real (Deslocamento 30 m = 15 km/h normal ou 20 km/h rápido; 1 PV — desfaz-se suavemente em 1 min ao sofrer dano)."
    },
    {
      n: "Muralha de Vento", en: "Wind Wall", l: 3, s: "Evocação", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Leque minúsculo e pena exótica", conc: true, save: "FOR", dmg: "4d8", dmgType: "Concussão", cls: ["druida", "patrulheiro"],
      desc: "Parede de vento forte (15 m × 4,5 m): 4d8 Concussão (TR FOR metade), desvia automaticamente flechas/virotes/névoas e bloqueia criaturas voadoras Pequenas ou menores."
    },
    {
      n: "Nevasca", en: "Sleet Storm", l: 3, s: "Conjuração", t: "1 Ação", r: "45 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Miniatura de guarda-chuva", conc: true, save: "DES", cls: ["druida", "feiticeiro", "mago"],
      desc: "Cilindro de 12 m de raio de gelo e neve (Fortemente Obscurecido + Terreno Difícil): TR DES ou cai Caído; conjuradores dentro fazem TR de CON contra sua CD ou perdem Concentração!"
    },
    {
      n: "Nuvem Fétida", en: "Stinking Cloud", l: 3, s: "Conjuração", t: "1 Ação", r: "27 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Ovo podre ou folhas de repolho", conc: true, save: "CON", cls: ["bardo", "feiticeiro", "mago"],
      desc: "Esfera de 6 m de raio de gás nauseante (Fortemente Obscurecida): criaturas que iniciam o turno lá fazem TR de CON ou ficam Envenenadas sem poder usar Ação nem Ação Bônus naquele turno."
    },
    {
      n: "Padrão Hipnótico", en: "Hypnotic Pattern", l: 3, s: "Ilusão", t: "1 Ação", r: "36 m", d: "Conc., até 1 min", c: "S, M",
      mat: "Vareta de incenso acesa ou frasco fosforescente", conc: true, save: "SAB", cls: ["bardo", "bruxo", "feiticeiro", "mago"],
      desc: "Padrão rodopiante de cores em cubo de 9 m: criaturas que virem fazem TR de SAB ou ficam Enfeitiçadas, Incapacitadas e com deslocamento 0 até sofrer dano ou serem sacudidas."
    },
    {
      n: "Palavra Curativa em Massa", en: "Mass Healing Word", l: 3, s: "Abjuração", t: "1 Ação Bônus", r: "18 m", d: "Instantânea", c: "V",
      heal: "2d4", cls: ["bardo", "clerigo"],
      desc: "Reformulado 5.5e (dobrado)! Até 6 criaturas visíveis a até 18 m recuperam 2d4 + seu modificador de conjuração em PV.",
      up: "+1d4 de cura por círculo acima do 3º."
    },
    {
      n: "Pequena Cabana de Leomund", en: "Leomund's Tiny Hut", l: 3, s: "Evocação", t: "1 Minuto", r: "Pessoal (3 m)", d: "8 horas", c: "V, S, M",
      mat: "Uma pequena conta de cristal", rit: true, cls: ["bardo", "mago"],
      desc: "Domo imóvel de energia (3 m de raio) comportando você e até 9 criaturas Médias. Clima confortável, opaco por fora, bloqueia objetos, ataques e magias de até 3º círculo."
    },
    {
      n: "Piscar", en: "Blink", l: 3, s: "Transmutação", t: "1 Ação", r: "Pessoal", d: "1 min", c: "V, S",
      cls: ["feiticeiro", "mago", "artifice"],
      desc: "Sem Concentração! No final de cada turno seu, role 1d20: com 11+, você some para o Plano Etéreo (imune a ataques/efeitos no Plano Material) e reaparece a até 3 m no início do seu próximo turno."
    },
    {
      n: "Proteção contra Energia", en: "Protection from Energy", l: 3, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Conc., até 1 hora", c: "V, S",
      conc: true, cls: ["clerigo", "druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "1 criatura voluntária tocada ganha Resistência a 1 tipo escolhido entre Ácido, Elétrico, Fogo, Frio ou Trovejante por 1 hora."
    },
    {
      n: "Relâmpago", en: "Lightning Bolt", l: 3, s: "Evocação", t: "1 Ação", r: "Pessoal (30 m)", d: "Instantânea", c: "V, S, M",
      mat: "Um pouco de pelo e haste de cristal", save: "DES", dmg: "8d6", dmgType: "Elétrico", cls: ["feiticeiro", "mago"],
      desc: "Linha de 30 m × 1,5 m de relâmpago crepitante: criaturas na linha fazem TR de DES, sofrendo 8d6 Elétrico em falha ou metade em sucesso.",
      up: "+1d6 Elétrico por círculo acima do 3º."
    },
    {
      n: "Remover Maldição", en: "Remove Curse", l: 3, s: "Abjuração", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S",
      cls: ["bruxo", "clerigo", "mago", "paladino"],
      desc: "Encerra todas as maldições que afetam uma criatura ou quebra o vínculo de sintonização de um item amaldiçoado tocado."
    },
    {
      n: "Respirar na Água", en: "Water Breathing", l: 3, s: "Transmutação", t: "1 Ação", r: "9 m", d: "24 horas", c: "V, S, M",
      mat: "Um junco curto", rit: true, cls: ["druida", "feiticeiro", "mago", "patrulheiro", "artifice"],
      desc: "Até 10 criaturas voluntárias a 9 m ganham a capacidade de respirar debaixo d'água (mantendo a respiração normal no ar) por 24 horas."
    },
    {
      n: "Revivificar", en: "Revivify", l: 3, s: "Necromancia", t: "1 Ação", r: "Toque", d: "Instantânea", c: "V, S, M",
      mat: "Diamante de 300+ po (consumido)", cls: ["clerigo", "druida", "paladino", "patrulheiro", "artifice"],
      desc: "Toca 1 criatura que morreu há no máximo 1 minuto: ela retorna à vida com 1 Ponto de Vida (não restaura membros perdidos nem reverte morte por velhice)."
    },
    {
      n: "Rogar Maldição", en: "Bestow Curse", l: 3, s: "Necromancia", t: "1 Ação", r: "Toque", d: "Conc., até 1 min", c: "V, S",
      conc: true, save: "SAB", dmg: "1d8", dmgType: "Necrótico", cls: ["bardo", "clerigo", "mago"],
      desc: "Alvo faz TR de SAB ou sofre maldição: Desvantagem em 1 atributo/TR, Desvantagem em ataques contra você, perde turno (TR SAB) OU +1d8 Necrótico extra em cada acerto seu.",
      up: "4º: 10 min; 5º+: 8h sem Conc.; 7º+: 24h; 9º: até ser dissipada."
    },
    {
      n: "Sinal de Esperança", en: "Beacon of Hope", l: 3, s: "Abjuração", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S",
      conc: true, cls: ["clerigo"],
      desc: "Qualquer número de aliados a 9 m ganha Vantagem em TR de SAB, Vantagem em Testes contra a Morte e recupera o VALOR MÁXIMO possível de qualquer dado de cura!"
    },
    {
      n: "Toque Vampírico", en: "Vampiric Touch", l: 3, s: "Necromancia", t: "1 Ação", r: "Pessoal", d: "Conc., até 1 min", c: "V, S",
      conc: true, atk: "corpo", dmg: "3d6", dmgType: "Necrótico", cls: ["bruxo", "feiticeiro", "mago"],
      desc: "Ataque mágico CaC (repetível com Ação pela duração): causa 3d6 Necrótico e você recupera PV iguais à METADE do dano necrótico causado.",
      up: "+1d6 Necrótico por círculo acima do 3º."
    },
    {
      n: "Velocidade", en: "Haste", l: 3, s: "Transmutação", t: "1 Ação", r: "9 m", d: "Conc., até 1 min", c: "V, S, M",
      mat: "Raspas de raiz de alcaçuz", conc: true, cls: ["feiticeiro", "mago", "artifice"],
      desc: "1 criatura voluntária dobra o deslocamento, ganha +2 na CA, Vantagem em TR de DES e 1 Ação extra/turno (1 ataque de arma, Disparada, Desengajar, Esconder ou Utilizar). Ao terminar, fica letárgica por 1 turno."
    },
    {
      n: "Voo", en: "Fly", l: 3, s: "Transmutação", t: "1 Ação", r: "Toque", d: "Conc., até 10 min", c: "V, S, M",
      mat: "Uma pena de asa", conc: true, cls: ["bruxo", "feiticeiro", "mago", "artifice"],
      desc: "1 criatura voluntária tocada ganha Deslocamento de Voo de 18 metros pela duração.",
      up: "+1 criatura adicional por círculo acima do 3º."
    }
  ]);
})(window);
