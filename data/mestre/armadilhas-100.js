/* ============================================================================
   LIVRO DA ALMA v5.0 — LOTE 5 (PARTE 1): CATÁLOGO DAS 100 ARMADILHAS
   Arquivo: data/mestre/armadilhas-100.js
   Exportação Global: window.LIVRO_ALMA_ARMADILHAS_100
   Uso dinâmico por:
     - js/ui/mestre/geradores/gen-armadilhas.js (Gerador & Consulta das 100)
     - js/ui/mestre/geradores/gen-dungeon-svg.js (População automática de salas)
   ============================================================================ */

(function (global) {
  "use strict";

  const SEVERITIES = {
    incomodo: { id: "incomodo", label: "Incômodo", icon: "⚠️", badge: "badge-gold",  dcBase: [11, 13, 15, 17], atkBase: [4, 6, 8, 10], diceCount: [1, 2, 4, 8] },
    perigoso: { id: "perigoso", label: "Perigoso", icon: "🔥", badge: "badge-wax",   dcBase: [13, 15, 17, 19], atkBase: [6, 8, 10, 12], diceCount: [2, 4, 10, 16] },
    mortal:   { id: "mortal",   label: "Mortal",   icon: "💀", badge: "badge-arcane", dcBase: [15, 17, 19, 21], atkBase: [8, 10, 12, 14], diceCount: [4, 10, 18, 24] }
  };

  const LOCATIONS = {
    corredor:    { id: "corredor",    label: "Corredor / Passagem", icon: "🚪" },
    porta:       { id: "porta",       label: "Porta / Fechadura",   icon: "🔐" },
    bau:         { id: "bau",         label: "Baú / Cofre",         icon: "🧰" },
    sala:        { id: "sala",        label: "Sala / Câmara",       icon: "🏛️" },
    ponte_fosso: { id: "ponte_fosso", label: "Ponte / Fosso / Escada", icon: "🌉" },
    altar:       { id: "altar",       label: "Altar / Pedestal",    icon: "🗿" },
    externo:     { id: "externo",     label: "Externo / Selva",     icon: "🌲" }
  };

  const TYPES = {
    mecanica:  { id: "mecanica",  label: "Mecânica",           icon: "⚙️" },
    magica:    { id: "magica",    label: "Mágica",             icon: "🔮" },
    alquimica: { id: "alquimica", label: "Alquímica / Veneno", icon: "🧪" },
    ambiental: { id: "ambiental", label: "Ambiental / Natural",icon: "🪨" }
  };

  const TIERS = [
    { num: 1, label: "Patamar I (Nv. 1–4)" },
    { num: 2, label: "Patamar II (Nv. 5–10)" },
    { num: 3, label: "Patamar III (Nv. 11–16)" },
    { num: 4, label: "Patamar IV (Nv. 17–20)" }
  ];

  function t(num, name, severity, location, type, dmgType, dieSides, mode, trigger, detectSkill, disarm, effect, counter) {
    return {
      num,
      id: `trap_${String(num).padStart(3, "0")}`,
      name,
      severity,
      location,
      type,
      dmgType,
      dieSides: dieSides || 10,
      mode, // "TR DES" | "TR CON" | "TR FOR" | "TR SAB" | "TR INT" | "TR CAR" | "Ataque"
      trigger,
      detectSkill,
      disarm,
      effect,
      counter
    };
  }

  /* --------------------------------------------------------------------------
     AS 100 ARMADILHAS ÚNICAS (#001 a #100)
     -------------------------------------------------------------------------- */
  const LIST = [
    /* ===================== 001–025: MECÂNICAS ===================== */
    t(1,  "Laje de Dardos Ocultos", "incomodo", "corredor", "mecanica", "Perfurante", 6, "Ataque",
      "Pisar na laje solta de 1,5 m no centro da passagem.", "Percepção (furos na parede)", "Ferramentas de Ladrão (travar a placa)",
      "Dispara 1d4 dardos metálicos contra o gatilho.", "Cunha de ferro sob a laje ou pular o ladrilho marcado."),
    t(2,  "Fio de Tropeço com Sino & Besta", "incomodo", "corredor", "mecanica", "Perfurante", 8, "Ataque",
      "Tocar o fio esticado a 15 cm do chão.", "Percepção / Investigação", "Ferramentas de Ladrão (cortar sob tensão)",
      "Dispara virote de besta pesada e toca um sino alertando guardas a 45 m.", "Passar por cima do fio ou bloquear o trilho da besta."),
    t(3,  "Agulha Envenenada na Fechadura", "incomodo", "porta", "mecanica", "Perfurante", 6, "TR DES",
      "Girar a fechadura sem a chave correta ou falhar ao arrombar por 5+.", "Investigação (orifício no miolo)", "Ferramentas de Ladrão (desengatar mola)",
      "Agulha salta perfurando a mão; alvo sofre dano e fica Envenenado por 1 min.", "Usar luvas metálicas ou remover o pino lateral antes de abrir."),
    t(4,  "Rede Ponderada do Teto", "incomodo", "sala", "mecanica", "Concussão", 6, "TR DES",
      "Atravessar o tapete central da sala.", "Percepção (cordas nas vigas)", "Ferramentas de Ladrão ou cortar cordas à distância",
      "Rede com pesos de chumbo cai em 3×3 m deixando alvos Impedidos (FOR CD da armadilha ou 15 dano Cortante p/ rasgar).", "Rasgar ou disparar de longe com flecha."),
    t(5,  "Alçapão Raso com Estrepes", "incomodo", "corredor", "mecanica", "Perfurante", 6, "TR DES",
      "Mais de 25 kg sobre a tampa camuflada de 3×3 m.", "Investigação (juntas perfeitas)", "Travar dobradiças com pítons de ferro",
      "Queda de 3 m sobre estrepes; reduz deslocamento em −3 m até receber cura.", "Escorar a tampa ou contornar pelas bordas."),
    t(6,  "Tranca de Lâmina Retrátil", "incomodo", "bau", "mecanica", "Cortante", 8, "TR DES",
      "Levantar a tampa do baú sem pressionar o botão oculto no fundo.", "Investigação (sulco na dobradiça)", "Ferramentas de Ladrão (soltar trava)",
      "Lâmina em arco rasga os braços de quem abre (metade em sucesso).", "Abrir usando vara de 3 m ou Mãos Mágicas."),
    t(7,  "Degrau Basculante", "incomodo", "ponte_fosso", "mecanica", "Concussão", 6, "TR DES",
      "Pisar no quarto degrau de uma escadaria de pedra.", "Percepção (desgaste irregular)", "Calçar o degrau com pedra ou cunha",
      "Escada vira rampa lisa; alvos escorregam 6 m sofrendo dano e ficando Caídos.", "Pular o degrau ou usar corda ancorada no topo."),
    t(8,  "Gaiola Suspensa de Ferro", "incomodo", "altar", "mecanica", "Concussão", 6, "TR DES",
      "Remover o objeto sobre o pedestal sem substituir o peso.", "Investigação (correntes no teto)", "Travar a roldana acima do altar",
      "Gaiola de 3×3 m despenca prendendo quem está no altar (FOR CD +3 para erguer ou Ladrão para abrir).", "Trocar por saco de areia de peso equivalente."),
    t(9,  "Laço de Tornozelo", "incomodo", "externo", "mecanica", "Concussão", 6, "TR DES",
      "Pisar no círculo de corda sob folhas secas.", "Percepção / Sobrevivência", "Desatar o nó de liberação do galho",
      "Iça a vítima a 3 m do chão deixando-a Impedida e de ponta-cabeça.", "Cortar a corda (CA 11, 5 PV; atenção à queda)."),
    t(10, "Pêndulo de Lâminas Gêmeas", "perigoso", "corredor", "mecanica", "Cortante", 10, "TR DES",
      "Interromper o peso de duas placas consecutivas.", "Investigação (fendas estreitas no teto)", "Ferramentas de Ladrão no compartimento lateral",
      "Duas foices cruzam o corredor de 3 m; dano total em falha (metade em sucesso) e risco de Hemorragia.", "Rastejar Caído reduz o dano pela metade."),
    t(11, "Fosso Profundo com Estacas", "perigoso", "corredor", "mecanica", "Perfurante", 10, "TR DES",
      "Pisar na seção central falsa de 3×3 m.", "Percepção / Investigação", "Travar contrapeso lateral",
      "Alçapão abre sobre fosso de 9 m forrado de estacas de ferro (dano de queda + estacas).", "Saltar 3 m ou colocar pranchas reforçadas."),
    t(12, "Esfera Rolante de Pedra", "perigoso", "corredor", "mecanica", "Concussão", 10, "TR DES",
      "Retirar relíquia ou abrir porta ao fim de corredor inclinado.", "Investigação (marcas de rolamento no chão)", "Travar a comporta no teto da galeria",
      "Esfera de 3 m de diâmetro percorre 18 m/rodada esmagando tudo no caminho e derrubando Caído.", "Abrigar-se em nichos laterais ou conjurar Muralha de Pedra."),
    t(13, "Estátua de Alabarda Giratória", "perigoso", "sala", "mecanica", "Cortante", 10, "Ataque",
      "Qualquer criatura entra a até 3 m da estátua sem proferir a senha.", "Investigação (engrenagens na base)", "Ferramentas de Ladrão na base (2 sucessos)",
      "Gira em 360° atacando todos em raio de 3 m (pode rearmar na rodada seguinte).", "Derrubar ou destruir o eixo (CA 16, 35 PV)."),
    t(14, "Porta Guilhotina", "perigoso", "porta", "mecanica", "Cortante", 10, "TR DES",
      "Abrir a porta pesada sem girar a maçaneta no sentido anti-horário.", "Investigação (ranhura acima do batente)", "Ferramentas de Ladrão ou calço de aço",
      "Lâmina pesada cai na soleira decepando quem atravessa no momento.", "Calçar o vão superior com barra de ferro."),
    t(15, "Ponte de Tábuas Frouxas", "perigoso", "ponte_fosso", "mecanica", "Concussão", 10, "TR DES",
      "Mais de 80 kg simultâneos no vão central da ponte.", "Percepção / Investigação", "Carpintaria / Corda de segurança",
      "Seis metros de ponte desabam sobre desfiladeiro ou rio rochoso (queda de 12 m).", "Atravessar um por vez amarrados com corda."),
    t(16, "Baú de Mandíbula de Aço", "perigoso", "bau", "mecanica", "Perfurante", 10, "TR DES",
      "Inserir a mão no fundo falso do baú.", "Investigação (dentes sob a borda)", "Ferramentas de Ladrão (desarmar mola)",
      "Tampa fecha violentamente prendendo o braço (Agarrado + Hemorragia até FOR CD da armadilha).", "Usar pé de cabra para manter a tampa escorada."),
    t(17, "Serralheria de Parede Oculta", "perigoso", "corredor", "mecanica", "Cortante", 10, "TR DES",
      "Puxar a alavanca errada em uma bifurcação.", "Investigação (pó de ferro junto ao rodapé)", "Destruir a caixa de engrenagens atrás do painel",
      "Serras circulares avançam 1,5 m de ambas as paredes por 2 rodadas.", "Manter-se exatamente no centro ou retroceder 6 m."),
    t(18, "Armadilha de Tronco Pendular", "perigoso", "externo", "mecanica", "Concussão", 10, "TR DES",
      "Atravessar o estreito entre duas árvores marcadas.", "Sobrevivência / Percepção", "Cortar a corda de gatilho fora da linha de impacto",
      "Tronco cravejado de galhos afiados varre 4,5 m empurrando 6 m e derrubando Caído.", "Disparar à distância arremessando uma pedra."),
    t(19, "Besta Giratória de Repetição", "perigoso", "sala", "mecanica", "Perfurante", 8, "Ataque",
      "Entrar no salão sem carregar o medalhão da facção.", "Percepção (frestas na galeria superior)", "Ferramentas de Ladrão no pedestal central",
      "Realiza 2 disparos por rodada (Iniciativa 10) até ficar sem virotes (12 tiros).", "Usar Cobertura Total ou destruir a torre (CA 15, 25 PV)."),
    t(20, "Câmara de Paredes Esmagadoras", "mortal", "sala", "mecanica", "Concussão", 10, "TR FOR",
      "Retirar o tesouro central tranca as duas portas de ferro.", "Investigação (trilhos de bronze no chão)", "Painel de engrenagens (3 sucessos de Ladrão)",
      "As paredes avançam 1,5 m/rodada por 4 rodadas; esmaga quem não escapar ou travar o mecanismo.", "Inserir Bastão Imóvel ou arrombar a porta (FOR CD +3)."),
    t(21, "Teto Desabante de Lajes", "mortal", "sala", "mecanica", "Concussão", 10, "TR DES",
      "Quebrar o selo da porta interna ou puxar corrente falsa.", "Investigação (pilares rachados de propósito)", "Alavanca oculta sob o trono/altar",
      "O teto desce rapidamente em 3 rodadas esmagando e soterrando (Impedido + sufocamento).", "Refugiar-se sob arcos laterais ou destruir o contrapeso."),
    t(22, "Fosso Inundável Selado", "mortal", "ponte_fosso", "mecanica", "Concussão", 10, "TR FOR",
      "Cair no alçapão de 6 m fecha a grade superior e abre comportas.", "Investigação (marcas de nível d'água)", "Abrir a grade (Ladrão ou FOR) antes de 4 rodadas",
      "Enche completamente em 4 rodadas causando dano de impacto da correnteza e risco de afogamento.", "Destruir o ralo no fundo (CA 17, 40 PV) para drenar."),
    t(23, "Colhedora de Lanças do Piso", "mortal", "corredor", "mecanica", "Perfurante", 10, "TR DES",
      "Acionar 3 lajes de pressão em sequência rápida.", "Investigação (orifícios cobertos por areia fina)", "Desarmar alavanca mestra no nicho da parede",
      "Dezenas de lanças sobem em área de 6×3 m empalando quem falhar (deslocamento 0 m por 1 turno).", "Levitação, voo ou desativar o painel de controle."),
    t(24, "Altar Esmagador de Contrapeso", "mortal", "altar", "mecanica", "Concussão", 10, "TR DES",
      "Mover a relíquia sem destravar os 3 pinos ocultos na base.", "Investigação (correntes tensas no teto)", "Ferramentas de Ladrão (destravar os 3 pinos)",
      "Bloco de granito de 5 toneladas cai sobre área de 3×3 m (metade em sucesso e empurrado para fora).", "Imobilizar correntes com cunhas ou usar telecinésia."),
    t(25, "Cofre de Trava Mortífera", "mortal", "bau", "mecanica", "Cortante", 10, "TR DES",
      "Errar a combinação de 3 discos rúnicos duas vezes.", "Investigação (frestas afiadas ao redor do cofre)", "Ferramentas de Ladrão (CD +2) ou código correto",
      "Molas explosivas projetam lâminas em raio de 3 m ao redor do cofre e trancam o tesouro por dentro.", "Abrir de longe com corda/telecinésia e escudo erguido."),

    /* ===================== 026–050: MÁGICAS ===================== */
    t(26, "Glifo de Alarme Estrondoso", "incomodo", "porta", "magica", "Trovejante", 6, "TR CON",
      "Abrir a porta sem pronunciar a palavra-chave.", "Arcanismo / Investigação", "Dissipar Magia ou raspar a runa sem tocar no centro",
      "Estrondo audível a 120 m causa dano Trovejante e deixa Surdo por 1 minuto.", "Magia Silêncio ou Dissipar Magia."),
    t(27, "Selo de Choque na Maçaneta", "incomodo", "porta", "magica", "Elétrico", 8, "TR CON",
      "Tocar a maçaneta metálica com pele nua ou luva condutora.", "Arcanismo (ozônio no ar)", "Dissipar Magia ou abrir com haste de madeira",
      "Descarga elétrica impede a vítima de usar Reações até o próximo turno.", "Usar objeto isolante ou Dissipar Magia."),
    t(28, "Runa de Empurrão Repulsivo", "incomodo", "ponte_fosso", "magica", "Energia", 6, "TR FOR",
      "Atravessar o arco rúnico sobre a ponte estreita.", "Arcanismo / Percepção", "Dissipar Magia ou cobrir a runa com chumbo",
      "Onda de energia empurra o alvo 4,5 m lateralmente (risco de queda no fosso!).", "Rastejar com corda de segurança ou dissipar o glifo."),
    t(29, "Piso Ilusório sobre Degraus", "incomodo", "corredor", "magica", "Psíquico", 6, "TR INT",
      "Avançar sem testar o chão com objeto físico.", "Investigação (brilho sutil)", "Dissipar Magia ou aviso verbal após 1 toque",
      "Ilusão oculta desnível abrupto causando queda e confusão mental breve.", "Testar o piso com vara de 3 m."),
    t(30, "Sussurros da Paranoia", "incomodo", "sala", "magica", "Psíquico", 6, "TR SAB",
      "Permanecer mais de 1 rodada no salão sem tampa-ouvidos.", "Arcanismo / Intuição", "Dissipar Magia ou destruir o cristal no lustre",
      "Vozes ilusórias causam dano Psíquico e deixam o alvo Amedrontado do aliado mais próximo por 1 turno.", "Silêncio ou quebrar o foco de cristal."),
    t(31, "Baú de Fogo Fátuo", "incomodo", "bau", "magica", "Radiante", 6, "TR CON",
      "Abrir o baú sem cobrir os olhos.", "Arcanismo (frestas luminosas)", "Dissipar Magia ou abrir de costas",
      "Clarão cegante em raio de 4,5 m: dano Radiante e Cego por 1 rodada.", "Fechar os olhos ao destravar a tampa."),
    t(32, "Névoa Congelante de Escada", "incomodo", "ponte_fosso", "magica", "Frio", 8, "TR CON",
      "Passar pelo patamar central.", "Arcanismo (geada nas paredes)", "Dissipar Magia ou aplicar fonte de fogo intenso",
      "Rajada gélida cobre 4,5 m de gelo escorregadio (terreno difícil) e reduz deslocamento em −3 m.", "Calor mágico ou botas com cravos."),
    t(33, "Armadilha de Enredar Arcana", "incomodo", "externo", "magica", "Cortante", 6, "TR FOR",
      "Pisar no círculo de pedras rúnicas na clareira.", "Arcanismo / Natureza", "Dissipar Magia ou desalinha uma pedra do círculo",
      "Vinhas espectrais espinhosas agarram em raio de 6 m deixando Impedido por 1 min.", "Mover qualquer pedra da borda com vara longa."),
    t(34, "Raio de Gelo Automático", "perigoso", "corredor", "magica", "Frio", 10, "Ataque",
      "Romper o feixe invisível entre duas gárgulas.", "Investigação / Detectar Magia", "Dissipar Magia ou destruir os olhos de safira",
      "Dispara raio congelante reduzindo deslocamento em −3 m e cobrindo o alvo de geada.", "Espelho reflete ou Dissipar Magia."),
    t(35, "Glifo de Bola de Fogo", "perigoso", "sala", "magica", "Fogo", 8, "TR DES",
      "Aproximar-se a menos de 3 m do baú ou altar protegido.", "Investigação / Arcanismo", "Dissipar Magia (CD da armadilha)",
      "Explosão ígnea em esfera de 6 m (metade em sucesso), incendiando objetos inflamáveis.", "Detectar Magia + Dissipar Magia."),
    t(36, "Estátua de Olhar Petrificante", "perigoso", "sala", "magica", "Necrótico", 8, "TR CON",
      "Encarar a estátua de basalto quando seus olhos se acendem.", "Arcanismo / Percepção", "Cobrir a cabeça da estátua com pano espesso",
      "Falha deixa Impedido (começando a virar pedra); segunda falha na rodada seguinte Petrifica por 1 hora.", "Lutar desviando o olhar ou cobrir a estátua."),
    t(37, "Corredor de Relâmpagos em Cadeia", "perigoso", "corredor", "magica", "Elétrico", 10, "TR DES",
      "Entrar no corredor portando metal descoberto.", "Arcanismo (bobinas de cobre nas colunas)", "Aterrar as bobinas ou Dissipar Magia",
      "Linha elétrica de 18 m atravessa todo o corredor (Desvantagem no TR para quem veste armadura de metal).", "Atravessar sem metal exposto ou quebrar 1 bobina."),
    t(38, "Altar de Dreno Necrótico", "perigoso", "altar", "magica", "Necrótico", 10, "TR CON",
      "Tocar o cálice ou relicário sem bênção divina.", "Religião / Arcanismo", "Cerimônia, Água Benta ou Dissipar Magia",
      "Onda sombria em raio de 6 m reduz o PV Máximo no valor do dano sofrido até Descanso Longo.", "Jogar Água Benta sobre a runa do altar."),
    t(39, "Portal de Teleporte Desorientador", "perigoso", "porta", "magica", "Energia", 8, "TR CAR",
      "Cruzar o umbral sem a chave rúnica.", "Arcanismo (ar tremulante no batente)", "Dissipar Magia ou riscar o selo no piso",
      "Arremessa o alvo para uma sala aleatória da masmorra (ou 18 m para trás) sofrendo dano de Energia.", "Dissipar Magia ou enviar objeto teste primeiro."),
    t(40, "Selo de Gravidade Invertida", "perigoso", "sala", "magica", "Concussão", 10, "TR DES",
      "Pisar no mosaico estrelado no centro da câmara.", "Arcanismo / Investigação", "Dissipar Magia no centro do mosaico",
      "Alvos caem para o teto (9 m) por 1 rodada e depois despencam de volta ao chão.", "Agarrar-se a colunas fixas ou conjurar Queda Suave."),
    t(41, "Espelho da Sombra Hostil", "perigoso", "sala", "magica", "Necrótico", 8, "TR CAR",
      "Refletir-se no espelho de prata negra.", "Arcanismo / Percepção", "Cobrir ou quebrar o espelho sem olhar direto",
      "Drena energia vital e cria uma Sombra temporária que ataca a vítima por 3 rodadas.", "Quebrar o espelho com ataque às cegas."),
    t(42, "Baú Devorador de Magia", "perigoso", "bau", "magica", "Energia", 10, "TR INT",
      "Tentar abrir o baú com magia ou sem a palavra-chave.", "Arcanismo (runas anti-magia)", "Ferramentas de Ladrão físicas (sem usar magia!)",
      "Explode em pulso arcano e drena 1 Espaço de Magia do menor círculo disponível de conjuradores a 4,5 m.", "Abrir apenas manualmente com ferramentas comuns."),
    t(43, "Totem de Grito Psíquico", "perigoso", "externo", "magica", "Psíquico", 8, "TR INT",
      "Invadir o perímetro de 9 m do totem gravado.", "Arcanismo / Sobrevivência", "Destruir o totem à distância (CA 14, 20 PV)",
      "Pulso mental em 9 m causa dano Psíquico e deixa Atordoado até o fim do próximo turno.", "Quebrar o totem de fora do raio de 9 m."),
    t(44, "Muralha Prismática Oculta", "mortal", "corredor", "magica", "Radiante", 10, "TR DES",
      "Atravessar o arco sem o anel de passagem.", "Arcanismo / Visão Verdadeira", "Dissipar Magia (CD +2) ou anel da ordem",
      "Cortina de luz irrompe causando dano Radiante massivo e deixando Cego por 1 minuto.", "Dissipar Magia ou teleporte através da barreira."),
    t(45, "Esfera de Aniquilação Disfarçada", "mortal", "altar", "magica", "Energia", 12, "TR DES",
      "Inserir mão ou objeto na boca negra da estátua do altar.", "Arcanismo / Investigação", "Teste de Arcanismo CD +3 para afastar a esfera",
      "Desintegra matéria tocada causando dano colossal de Energia (se zerar PV, o alvo vira pó).", "Nunca colocar membros na abertura escura."),
    t(46, "Selo de Desintegração", "mortal", "bau", "magica", "Energia", 10, "TR DES",
      "Forçar a tampa do cofre real sem desativar as 3 runas.", "Arcanismo / Investigação", "Dissipar Magia (nível 5+) ou desativar na ordem correta",
      "Feixe esverdeado dispara em linha de 9 m reduzindo alvos zerados a cinzas finas.", "Desativar as runas em ordem Sol → Lua → Estrela."),
    t(47, "Câmara do Vácuo Antimagia", "mortal", "sala", "magica", "Trovejante", 10, "TR CON",
      "Entrar todos na câmara fecha o selo e suga o ar.", "Arcanismo (ausência total de eco)", "Destruir os 2 pilares de obsidiana (CA 17, 45 PV)",
      "Campo Antimagia ativa enquanto o ar rarefaz: dano Trovejante/rodada + sufocamento em 3 rodadas.", "Manter 1 aliado segurando a porta externa."),
    t(48, "Obelisco de Fogo Infernal", "mortal", "altar", "magica", "Fogo", 10, "TR DES",
      "Profanar o altar ou derrubar o braseiro.", "Religião / Arcanismo", "Dissipar Magia ou apagar os 4 glifos com Água Benta",
      "Coluna de chamas profanas de 6 m de raio que ignora Resistência a Fogo.", "Água Benta nos 4 cantos simultaneamente."),
    t(49, "Labirinto de Espelhos Temporais", "mortal", "sala", "magica", "Psíquico", 10, "TR SAB",
      "Atravessar o salão sem olhar apenas para o piso.", "Arcanismo / Percepção", "Quebrar o espelho central verdadeiro",
      "Causa envelhecimento ilusório doloroso (dano Psíquico + +1 Exaustão por falha).", "Caminhar de olhos fechados guiado por corda."),
    t(50, "Runa da Palavra de Ruína", "mortal", "porta", "magica", "Necrótico", 12, "TR CON",
      "Ler em voz alta a inscrição na porta da tumba.", "Arcanismo / Religião", "Dissipar Magia ou raspar sem ler em voz alta",
      "Eco mortífero em raio de 9 m causa dano Necrótico severo e aplica Vulnerável por 1 rodada.", "Cobrir a inscrição com lama ou pano antes de passar."),

    /* ===================== 051–075: ALQUÍMICAS & VENENO ===================== */
    t(51, "Ampola de Fumaça Cegante", "incomodo", "porta", "alquimica", "Ácido", 6, "TR CON",
      "Empurrar a porta quebra a ampola no batente superior.", "Percepção (brilho de vidro no topo)", "Ferramentas de Ladrão / Kit de Alquimista",
      "Nuvem irritante de 4,5 m (Muito Obscurecida) por 3 rodadas; falha deixa Cego e tossindo por 1 turno.", "Abrir a porta lentamente segurando a ampola."),
    t(52, "Resina Inflamável no Piso", "incomodo", "corredor", "alquimica", "Fogo", 6, "TR DES",
      "Passar com tocha ou acionar pederneira no chão.", "Natureza / Percepção (cheiro de resina)", "Jogar areia ou água antes de passar",
      "Área de 3×3 m entra em chamas por 3 rodadas aplicando Inflamável/Queimando.", "Apagar chamas abertas e atravessar sem faíscas."),
    t(53, "Dardo de Sonífero Suave", "incomodo", "bau", "alquimica", "Veneno", 6, "TR CON",
      "Abrir o fecho lateral sem remover o tubo de vidro.", "Investigação / Kit de Venenos", "Ferramentas de Ladrão ou Kit de Venenos",
      "Causa dano de Veneno e sono súbito (Inconsciente por 1 min se falhar por 5+).", "Usar Antitoxina ou abrir de lado."),
    t(54, "Esporos de Espirro Incontrolável", "incomodo", "sala", "alquimica", "Veneno", 6, "TR CON",
      "Agitar os jarros secos nas prateleiras.", "Natureza / Percepção", "Molhar os jarros antes de tocar",
      "Nuvem de 4,5 m: alvos ficam Incapacitados tossindo por 1 turno (repete TR no fim do turno).", "Cobrir nariz/boca com pano molhado concede Vantagem."),
    t(55, "Óleo Escorregadio Alquímico", "incomodo", "ponte_fosso", "alquimica", "Concussão", 6, "TR DES",
      "Correr ou avançar normalmente sobre o trecho lubrificado.", "Percepção (brilho oleoso)", "Jogar cinzas, areia ou incendiar de longe",
      "Alvos caem Caídos e deslizam 3 m adiante; ficam Inflamáveis por 1 minuto.", "Mover-se a metade do deslocamento evita cair."),
    t(56, "Pó de Coceira Incapacitante", "incomodo", "bau", "alquimica", "Veneno", 6, "TR CON",
      "Remover o falso forro de veludo do baú.", "Investigação / Natureza", "Kit de Herbalismo ou lavar com água",
      "Desvantagem em jogadas de ataque e testes de perícia por 10 minutos até lavar com água.", "Usar luvas e soprar o pó antes de mexer."),
    t(57, "Válvula de Gás Fétido", "incomodo", "corredor", "alquimica", "Veneno", 6, "TR CON",
      "Pisar na grade de drenagem do corredor.", "Percepção (odor de enxofre)", "Obstruir a válvula com pano ou cera",
      "Nuvem nauseante de 4,5 m: falha faz perder a Ação do turno vomitando (Envenenado por 1 min).", "Prender a respiração e correr através da névoa."),
    t(58, "Bolsa de Pólvora de Alarme", "incomodo", "porta", "alquimica", "Fogo", 8, "TR DES",
      "Chutar ou arrombar a porta aciona pederneira acoplada.", "Percepção / Investigação", "Molhar o pavio ou cortar o fio",
      "Explosão de 3 m causa dano de Fogo e alerta toda a ala da masmorra.", "Derramar água sob a fresta da porta."),
    t(59, "Chuveiro de Ácido Corrosivo", "perigoso", "corredor", "alquimica", "Ácido", 10, "TR DES",
      "Atravessar o arco de cobre sob o reservatório.", "Investigação (tubos corroídos no teto)", "Fechar o registro lateral (Ladrão)",
      "Jato ácido em 3×3 m causa dano elevado e força Teste de Dureza em armaduras/escudos atingidos!", "Usar Guarda-chuva metálico ou fechar o registro."),
    t(60, "Bomba de Fogo Alquímico Oculta", "perigoso", "bau", "alquimica", "Fogo", 10, "TR DES",
      "Quebrar o cadeado em vez de destrancá-lo suavemente.", "Investigação (frascos presos à tampa)", "Ferramentas de Ladrão / Kit de Alquimista",
      "Detona em esfera de 4,5 m aplicando condição Queimando em todos que falharem.", "Abrir a fechadura sem impacto brusco."),
    t(61, "Dardos de Veneno Paralisante", "perigoso", "corredor", "alquimica", "Veneno", 10, "TR CON",
      "Pisar em qualquer ladrilho com símbolo de serpente.", "Percepção / Kit de Venenos", "Ferramentas de Ladrão nos bocais laterais",
      "Dardos atingem alvos na linha: dano de Veneno e Paralisado por 1 rodada (TR CON no fim do turno).", "Caminhar apenas nos ladrilhos lisos."),
    t(62, "Incensário de Gás Alucinógeno", "perigoso", "altar", "alquimica", "Psíquico", 8, "TR SAB",
      "Acender ou tocar o incensário principal da sala.", "Natureza / Kit de Herbalismo", "Abafar o braseiro com areia ou água",
      "Fumaça violeta preenche 6 m: vítimas atacam a criatura mais próxima (aliado ou inimigo) por 1 rodada.", "Apagar o incensário de longe (Criar Água / rajada de vento)."),
    t(63, "Poça de Ácido Sob Água Turva", "perigoso", "ponte_fosso", "alquimica", "Ácido", 10, "TR CON",
      "Entrar no canal inundado achando ser água comum.", "Natureza (ausência de musgo e bolhas sutis)", "Neutralizar com bicarbonato/cal ou atravessar sem tocar",
      "Cada turno na água causa dano de Ácido contínuo e corrói botas e armas caídas.", "Testar com ponta de madeira (ela fumega imediatamente)."),
    t(64, "Agulha de Veneno Necrosante", "perigoso", "porta", "alquimica", "Veneno", 10, "TR CON",
      "Tocar o relevo dourado no centro da porta.", "Investigação / Kit de Venenos", "Extrair a ampola com Kit de Venenos (pode coletar 1 dose!)",
      "Aplica dano de Veneno + condição Hemorragia contínua até receber Medicina ou cura.", "Desarmar com Kit de Venenos rende 1 dose utilizável!"),
    t(65, "Mina de Pólvora Poderosa", "perigoso", "externo", "alquimica", "Fogo", 10, "TR DES",
      "Pisar na terra remexida da estrada ou acampamento.", "Percepção / Sobrevivência", "Kit de Alquimista / Ladrão (desconectar espoleta)",
      "Explosão em raio de 6 m arremessa alvos 3 m e derruba Caídos.", "Detonar à distância com flecha incendiária."),
    t(66, "Gás Lacrimogêneo de Pimenta Arcana", "perigoso", "sala", "alquimica", "Ácido", 8, "TR CON",
      "Abrir a porta interna libera pressão de 4 cilindros.", "Investigação / Alquimia", "Vedar os bocais com cera ou argila",
      "Preenche a sala por 1 min: dano + Cego + Desvantagem em Concentração.", "Vento Forte (Lufada de Vento) dispersa imediatamente."),
    t(67, "Frasco de Limo Corrosivo Suspenso", "perigoso", "porta", "alquimica", "Ácido", 10, "TR DES",
      "Abrir a porta completamente sem travar a corrente.", "Percepção (jarro pesado acima da porta)", "Desenganchar o fio da dobradiça",
      "Derrama geleia ácida sobre 1,5 m causando dano ácido por 2 turnos até raspar (Ação).", "Usar água em abundância ou raspar com lâmina."),
    t(68, "Armadilha de Sangue Inflamável", "perigoso", "altar", "alquimica", "Fogo", 10, "TR DES",
      "Derramar qualquer líquido ou aproximar fogo do altar.", "Investigação / Alquimia", "Limpar os sulcos do altar sem faíscas",
      "Canaletas escondidas inflamam ao redor de toda a sala (raio 6 m) prendendo o grupo em anel de fogo.", "Atravessar saltando ou apagar com água/gelo."),
    t(69, "Névoa de Petrificação Alquímica", "perigoso", "bau", "alquimica", "Veneno", 8, "TR CON",
      "Abrir o compartimento secreto sem máscara.", "Alquimia / Investigação", "Quebrar o frasco à distância e aguardar 1 min",
      "Fumaça cinzenta endurece juntas: deslocamento cai pela metade e −2 CA por 1 minuto.", "Esperar a nuvem decantar em 1 minuto."),
    t(70, "Câmara de Gás Mortal (Morte Púrpura)", "mortal", "sala", "alquimica", "Veneno", 10, "TR CON",
      "Trancar a saída aciona 6 bicos de gás letal.", "Investigação (manchas roxas nos bicos)", "Bloquear os 6 bicos ou abrir a porta principal",
      "Dano letal de Veneno por rodada por 3 rodadas + Envenenado severo (metade em sucesso).", "Purificar Ar / Proteção contra Veneno / abrir saída."),
    t(71, "Tanque de Ácido Vitriólico", "mortal", "ponte_fosso", "alquimica", "Ácido", 12, "TR DES",
      "Cair na grade corroída sobre o tanque subterrâneo.", "Investigação (vapor acre subindo)", "Contornar pelas passarelas laterais",
      "Submersão em ácido concentrado causa dano extremo por rodada e destrói equipamento mundano não oleado.", "Içar o aliado imediatamente com corda/telecinésia."),
    t(72, "Barril de Pólvora Refinada em Cadeia", "mortal", "corredor", "alquimica", "Fogo", 12, "TR DES",
      "Qualquer chama ou gatilho de fio detona 4 barris ocultos.", "Percepção (cheiro forte de pólvora)", "Encharcar os pavios (água) ou cortar a linha",
      "Explosão devastadora de 9 m de raio que desaba parcialmente o corredor.", "Desarmar o pavio mestre ou molhar a área."),
    t(73, "Relicário de Peste Instantânea", "mortal", "altar", "alquimica", "Necrótico", 10, "TR CON",
      "Romper o selo de cera negra do relicário.", "Medicina / Religião / Venenos", "Selar com fogo purificador ou remover sem quebrar o vidro",
      "Libera miasma negro em 6 m: dano Necrótico massivo + 1 nível de Exaustão + Ferimento Interno.", "Restauração Menor ou Proteção contra Veneno."),
    t(74, "Chuva de Fogo Líquido (Nafta)", "mortal", "sala", "alquimica", "Fogo", 12, "TR DES",
      "Pisar no círculo central da sala de tesouros.", "Investigação (grades enegrecidas no teto)", "Travar a válvula atrás da tapeçaria",
      "Todo o piso da sala (9×9 m) vira mar de chamas por 4 rodadas (Queimando contínuo).", "Voar, escalar paredes ou fechar a válvula antes."),
    t(75, "Cofre de Toxina Volátil (Gás de Wyvern)", "mortal", "bau", "alquimica", "Veneno", 12, "TR CON",
      "Falhar no teste de Ferramentas de Ladrão rompe a ampola interna.", "Investigação / Kit de Venenos", "Desarmar com CD +2 (sucesso recupera 2 doses raras!)",
      "Explosão gasosa de 4,5 m com veneno de grau letal; alvo que falhar por 5+ cai a 0 PV estabilizado.", "Usar Antitoxina antes de abrir ou desarmar com cuidado."),

    /* ===================== 076–100: AMBIENTAIS & NATURAIS ===================== */
    t(76, "Colmeia de Vespas Gigantes", "incomodo", "externo", "ambiental", "Perfurante", 6, "TR DES",
      "Tocar o galho caído ou fazer barulho alto sob a copa.", "Natureza / Percepção", "Fumaça densa acalma o enxame",
      "Nuvem furiosa persegue por 18 m causando dano contínuo e Desvantagem em Concentração.", "Usar fumaça de tocha ou mergulhar na água."),
    t(77, "Piso de Gelo Fino", "incomodo", "ponte_fosso", "ambiental", "Frio", 6, "TR DES",
      "Caminhar ereto sobre o lago ou poço congelado.", "Natureza / Sobrevivência", "Rastejar distribuindo o peso",
      "O gelo rompe; vítima mergulha em água gelada (dano de Frio + ensopado + difícil sair).", "Rastejar Caído ou usar pranchas de madeira."),
    t(78, "Hera Venenosa Rubra", "incomodo", "externo", "ambiental", "Veneno", 6, "TR CON",
      "Atravessar o matagal sem facão ou botas grossas.", "Natureza / Sobrevivência", "Queimar ou contornar a mancha avermelhada",
      "Contato causa irritação severa (dano de Veneno + Envenenado por 10 min).", "Cortar com arma longa sem encostar na seiva."),
    t(79, "Estalactite Solta", "incomodo", "corredor", "ambiental", "Perfurante", 8, "TR DES",
      "Gritos, magias Trovejantes ou passos pesados na caverna.", "Percepção (rachadura no teto)", "Derrubar à distância com pedra/flecha",
      "Ponta de calcário despenca sobre área de 1,5 m.", "Mover-se em silêncio ou derrubar antes de passar."),
    t(80, "Areia Movediça Rasa", "incomodo", "externo", "ambiental", "Concussão", 6, "TR FOR",
      "Avançar sem sondar o terreno lamacento.", "Sobrevivência / Natureza", "Sondar com vara de 3 m e contornar",
      "A vítima afunda até a cintura ficando Impedida (FOR CD da armadilha para sair; ajuda dá Vantagem).", "Jogar corda para puxar o aliado."),
    t(81, "Ninho de Víboras sob Pedras", "incomodo", "sala", "ambiental", "Veneno", 6, "TR DES",
      "Revirar os escombros ou dormir no canto morno da ruína.", "Natureza / Percepção", "Adestrar Animais ou bater o chão com bastão",
      "Múltiplas picadas causam dano de Veneno antes das cobras fugirem pelas frestas.", "Iluminar e bater no chão antes de mexer nos escombros."),
    t(82, "Fumaça Vulcânica Rasteira", "incomodo", "corredor", "ambiental", "Veneno", 6, "TR CON",
      "Atravessar o trecho baixo do túnel sem tocha teste.", "Natureza (chama da tocha enfraquece)", "Manter-se erguido ou atravessar prendendo o ar",
      "Gás pesado acumulado no chão causa sufocamento e tontura (Envenenado por 1 turno; Pequenos têm Desvantagem).", "Carregar personagens Pequenos nos ombros."),
    t(83, "Limo Escorregadio de Esgoto", "incomodo", "corredor", "ambiental", "Concussão", 6, "TR DES",
      "Correr ou lutar no trecho inclinado coberto de musgo.", "Percepção / Natureza", "Espalhar areia ou andar a metade da velocidade",
      "Escorregão derruba Caído e arrasta 4,5 m rumo ao bueiro.", "Movimento cuidadoso (meia velocidade)."),
    t(84, "Mofo Marrom Devorador de Calor", "perigoso", "sala", "ambiental", "Frio", 10, "TR CON",
      "Aproximar-se a 1,5 m da mancha marrom ou aproximar fogo!", "Natureza (frio anormal na sala)", "Dano de Frio mata o mofo imediatamente!",
      "Suga o calor corporal em raio de 3 m; qualquer chama faz o mofo EXPANDIR instantaneamente para 6 m!", "Usar Raio de Gelo ou qualquer dano de Frio (destrói na hora)."),
    t(85, "Mofo Amarelo Esporulante", "perigoso", "corredor", "ambiental", "Veneno", 10, "TR CON",
      "Tocar ou pisar nas manchas amarelas brilhantes.", "Natureza / Percepção", "Luz solar ou qualquer dano de Fogo destrói o mofo",
      "Explode em nuvem de esporos de 3 m; dano de Veneno imediato + contínuo por 1 min se Envenenado.", "Queimar à distância com tocha ou Rajada de Fogo."),
    t(86, "Lodo Verde Corrosivo (Green Slime)", "perigoso", "porta", "ambiental", "Ácido", 10, "TR DES",
      "Passar sob a mancha úmida no teto da entrada.", "Percepção (gotas chiando no chão)", "Luz solar, Fogo ou Frio destroem o lodo",
      "Cai sobre o alvo causando dano Ácido contínuo/rodada e corroendo madeira e metal rapidamente!", "Raspar com Ação ou aplicar Fogo/Frio."),
    t(87, "Gêiser de Vapor Escaldante", "perigoso", "ponte_fosso", "ambiental", "Fogo", 10, "TR CON",
      "Passar pela fissura no ciclo de erupção (a cada 2 rodadas).", "Natureza / Percepção (chiado ritmado)", "Contar o ritmo e passar na janela segura",
      "Coluna de vapor fervente de 3 m de raio causa dano de Fogo e empurra 3 m para cima/lado.", "Observar 1 rodada para cronometrar o intervalo."),
    t(88, "Desmoronamento de Túnel Instável", "perigoso", "corredor", "ambiental", "Concussão", 10, "TR DES",
      "Explosões, combates pesados ou remover escoras de madeira.", "Investigação / Alvenaria", "Reforçar vigas com Carpintaria ou passar sem ruído",
      "Rochas bloqueiam 4,5 m do túnel deixando alvos Caídos e soterrados (Impedido; FOR CD da armadilha p/ sair).", "Escorar vigas antes de avançar."),
    t(89, "Enxurrada Subterrânea Repentina", "perigoso", "corredor", "ambiental", "Concussão", 10, "TR FOR",
      "Chuva na superfície ou abertura de comporta distante.", "Percepção (rugido grave 1 rodada antes)", "Escalar saliências acima de 2 m",
      "Onda arrasta todos por 12 m contra pedras deixando Ensopado e Caído.", "Ancorar corda ou subir em nichos altos."),
    t(90, "Planta Carnívora Camuflada", "perigoso", "externo", "ambiental", "Ácido", 8, "TR FOR",
      "Aproximar-se das flores aromáticas gigantes.", "Natureza / Percepção", "Dano Cortante ou Fogo liberta a vítima",
      "Gavinhas agarram e puxam para a corola ácida (Agarrado + dano Ácido/turno).", "Atacar a haste principal (CA 12, 25 PV)."),
    t(91, "Tempestade de Estilhaços de Cristal", "perigoso", "sala", "ambiental", "Cortante", 10, "TR DES",
      "Qualquer som alto ou magia Trovejante na caverna de quartzo.", "Natureza / Percepção", "Avançar em silêncio absoluto (Furtividade CD 12)",
      "Cristais ressoam e estilhaçam em 6 m de raio causando dano Cortante + risco de Hemorragia.", "Magia Silêncio ou comunicação por gestos."),
    t(92, "Poço de Piche Fervente", "perigoso", "ponte_fosso", "ambiental", "Fogo", 10, "TR DES",
      "A borda escorregadia cede sob o peso do explorador.", "Sobrevivência / Percepção", "Contornar mantendo 1,5 m de margem",
      "Piche gruda na pele deixando Impedido + dano de Fogo contínuo até sair.", "Usar prancha longa ou corda de resgate."),
    t(93, "Nuvem de Gás de Carvão (Grisu)", "perigoso", "corredor", "ambiental", "Fogo", 10, "TR DES",
      "Entrar na mina abandonada com chama exposta.", "Natureza / Sobrevivência (ar abafado)", "Usar apenas luz mágica (Luz/Truque) sem fogo real",
      "Ignita toda a galeria em 9 m de raio causando explosão violenta.", "Apagar tochas e usar Luz mágica ou Visão no Escuro."),
    t(94, "Avalanche de Neve & Rocha", "mortal", "externo", "ambiental", "Concussão", 12, "TR FOR",
      "Estrondo ou passagem imprudente na encosta nevada.", "Sobrevivência / Percepção", "Abrigar-se sob rocha saliente ou rota alternativa",
      "Parede de neve varre 18 m, causa dano massivo e soterra vítimas a 3 m de profundidade (sufocamento).", "Manter corda entre o grupo e sinalizadores."),
    t(95, "Fissura de Magma Ativa", "mortal", "sala", "ambiental", "Fogo", 12, "TR DES",
      "A crosta fina sobre o veio vulcânico rompe sob 60+ kg.", "Natureza / Percepção (calor extremo no solado)", "Voo, escalada de paredes ou piso de pedra sólida",
      "Erupção local de lava em 4,5 m derrete metal comum e incendeia tudo no alcance.", "Resistência a Fogo ou atravessar pelas paredes."),
    t(96, "Maremoto de Caverna Costeira", "mortal", "ponte_fosso", "ambiental", "Concussão", 10, "TR FOR",
      "A maré sobe bruscamente inundando toda a gruta.", "Natureza (marcas de cracas até o teto)", "Aguardar a maré baixa (6h) ou respiração aquática",
      "Correnteza brutal esmaga contra rochas e inunda 100% da caverna por 4 horas.", "Checar a tabela de marés antes de entrar."),
    t(97, "Nuvem de Esporos Mortais do Subterrâneo", "mortal", "sala", "ambiental", "Necrótico", 10, "TR CON",
      "Perturbar os fungos gigantes vermelhos.", "Natureza / Medicina", "Queimar à distância ou vedar respiração",
      "Esporos invadem pulmões causando dano Necrótico severo e condição Ferimento Interno.", "Imunidade/Resistência a veneno ou fogo à distância."),
    t(98, "Desabamento Total da Ponte Antiga", "mortal", "ponte_fosso", "ambiental", "Concussão", 12, "TR DES",
      "Chegar ao meio do arco de pedra secular.", "Investigação / Alvenaria", "Voo, teleporte ou rapel com cordas ancoradas",
      "Todo o vão de 15 m desaba em abismo de 24 m.", "Testar estrutura e cruzar preso por cordas duplas."),
    t(99, "Tempestade Elétrica Concentrada", "mortal", "externo", "ambiental", "Elétrico", 12, "TR DES",
      "Cruzar o cume metálico ou círculo de menires sob tempestade.", "Natureza / Sobrevivência", "Guardar armas de metal e descer do ponto mais alto",
      "Relâmpago natural cai no alvo mais alto com metal (raio 3 m; Atordoado por 1 turno em falha).", "Evitar armaduras metálicas no pico ou usar para-raios."),
    t(100,"Colapso da Câmara do Tesouro", "mortal", "altar", "ambiental", "Concussão", 12, "TR DES",
      "Remover o núcleo de sustentação do altar central.", "Investigação / Arcanismo (vibração imediata)", "Corrida de fuga (3 rodadas para sair da sala!)",
      "Toda a câmara entra em colapso em 3 rodadas causando chuva de rochas a cada turno até desabar totalmente.", "Substituir o núcleo ou ter rota de fuga/teleporte pronta.")
  ];

  const BY_ID = {};
  LIST.forEach((tr) => { BY_ID[tr.id] = tr; });

  /* --------------------------------------------------------------------------
     ESCALONAMENTO AUTOMÁTICO POR PATAMAR (I–IV) & FILTROS
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function scaleTrapForTier(trap, tierNum) {
    const tIdx = Math.max(0, Math.min(3, (parseInt(tierNum, 10) || 1) - 1));
    const sev = SEVERITIES[trap.severity] || SEVERITIES.perigoso;
    const dc = sev.dcBase[tIdx];
    const atkBonus = sev.atkBase[tIdx];
    const diceCount = sev.diceCount[tIdx];
    const dieSides = Number(trap.dieSides) || 10;
    const dmgExpr = `${diceCount}d${dieSides}`;
    const avgDmg = Math.round(diceCount * ((dieSides + 1) / 2));

    return {
      tierNum: tIdx + 1,
      tierLabel: TIERS[tIdx].label,
      detectDC: dc,
      disarmDC: dc,
      saveDC: dc,
      atkBonus,
      dmgExpr,
      avgDmg,
      isAttack: trap.mode === "Ataque"
    };
  }

  function filterTraps(filters) {
    const f = filters || {};
    const q = norm(f.query || "");
    return LIST.filter((tr) => {
      if (f.severity && f.severity !== "all" && tr.severity !== f.severity) return false;
      if (f.location && f.location !== "all" && tr.location !== f.location) return false;
      if (f.type && f.type !== "all" && tr.type !== f.type) return false;
      if (q && !norm(`#${tr.num} ${tr.name} ${tr.dmgType} ${tr.trigger} ${tr.effect} ${tr.counter}`).includes(q)) return false;
      return true;
    });
  }

  function rollRandomTrap(filters, tierNum) {
    const pool = filterTraps(filters);
    const list = pool.length ? pool : LIST;
    const r = (global.LIVRO_ALMA_STORE && typeof global.LIVRO_ALMA_STORE.rollDie === "function")
      ? global.LIVRO_ALMA_STORE.rollDie(list.length)
      : Math.floor(Math.random() * list.length) + 1;
    const trap = list[r - 1] || list[0];
    return {
      trap,
      scaled: scaleTrapForTier(trap, tierNum || 1)
    };
  }

  global.LIVRO_ALMA_ARMADILHAS_100 = {
    SEVERITIES,
    LOCATIONS,
    TYPES,
    TIERS,
    LIST,
    BY_ID,
    getById: (id) => BY_ID[id] || null,
    scaleTrapForTier,
    filterTraps,
    rollRandomTrap
  };
})(window);
