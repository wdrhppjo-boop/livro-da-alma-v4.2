/* ============================================================================
   LIVRO DA ALMA v7.0 — LOTE 7, ENTREGA 7.5: 12 TEMAS, ECOLOGIA, FACÇÕES,
   PROPS TÁTICOS & TABELAS DE EXPLORAÇÃO DA DUNGEON 2.0
   Arquivo: data/mestre/dungeon/temas-dungeon.js
   Exportação Global: window.LIVRO_ALMA_DUNGEON_TEMAS
   Consumidores:
     - js/ui/mestre/geradores/dungeon-engine.js (Entrega 7.6)
     - js/ui/mestre/geradores/dungeon-svg-renderer.js (Entrega 7.7)
     - js/ui/mestre/geradores/gen-dungeon-svg.js (Entrega 7.8)
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. CONFIGURAÇÕES ESTRUTURAIS (TAMANHOS, DENSIDADES, CORREDORES, ESTILOS)
     -------------------------------------------------------------------------- */
  const SIZES = {
    pequena: { id: "pequena", label: "Pequena (5–7 salas/andar)",   minRooms: 5,  maxRooms: 7,  gridW: 36, gridH: 26 },
    media:   { id: "media",   label: "Média (8–11 salas/andar)",    minRooms: 8,  maxRooms: 11, gridW: 46, gridH: 34 },
    grande:  { id: "grande",  label: "Grande (12–16 salas/andar)",  minRooms: 12, maxRooms: 16, gridW: 56, gridH: 42 }
  };

  const DENSITIES = {
    equilibrada: {
      id: "equilibrada", icon: "⚖️", label: "Equilibrada",
      desc: "Ritmo clássico entre combates, armadilhas, puzzles e exploração.",
      weights: { combat: 38, trap: 20, puzzle: 16, combatTrap: 12, emptyLore: 14 },
      treasureChance: 44
    },
    combate: {
      id: "combate", icon: "⚔️", label: "Foco em Combate",
      desc: "Mais guarnições, patrulhas e encontros encadeados; menos salas vazias.",
      weights: { combat: 54, trap: 12, puzzle: 8, combatTrap: 18, emptyLore: 8 },
      treasureChance: 52
    },
    mortal: {
      id: "mortal", icon: "🪤", label: "Mortal (Armadilhas & Puzzles)",
      desc: "Alta concentração de armadilhas complexas, portas seladas e enigmas.",
      weights: { combat: 24, trap: 30, puzzle: 24, combatTrap: 16, emptyLore: 6 },
      treasureChance: 55
    },
    exploracao: {
      id: "exploracao", icon: "🔍", label: "Exploração & Mistério",
      desc: "Mais salas com pistas, lore, puzzles e espaços seguros para Descanso Curto.",
      weights: { combat: 24, trap: 14, puzzle: 26, combatTrap: 6, emptyLore: 30 },
      treasureChance: 40
    }
  };

  const CORRIDOR_WIDTHS = {
    estreito: { id: "estreito", icon: "📏", label: "Estreitos (1,5 m)",   widthCells: 1, mixed: false },
    misto:    { id: "misto",    icon: "🔀", label: "Mistos (1,5–3 m)",    widthCells: 1, mixed: true  },
    amplo:    { id: "amplo",    icon: "🛣️", label: "Amplos (3 m)",        widthCells: 2, mixed: false }
  };

  const VISUAL_STYLES = {
    tatico:      { id: "tatico",      icon: "🎨", label: "Tático Colorido" },
    cartografia: { id: "cartografia", icon: "🖋️", label: "Cartografia Clássica" },
    blueprint:   { id: "blueprint",   icon: "📐", label: "Blueprint Arcano" }
  };

  const VERTICAL_MODES = {
    subterranean: { id: "subterranean", icon: "⬇️", label: "Subterrânea (Desce: −1, −2...)" },
    tower:        { id: "tower",        icon: "⬆️", label: "Torre Vertical (Sobe: T, 1º, 2º...)" }
  };

  const TRANSITION_TYPES = {
    escada_caracol: { id: "escada_caracol", icon: "🌀", label: "Escada em Caracol",    short: "Escada",   note: "Degraus estreitos de pedra em espiral; criaturas Grandes movem-se espremidas." },
    poco_corda:     { id: "poco_corda",     icon: "🪢", label: "Alçapão / Poço",       short: "Poço",     note: "Queda vertical de 9 m com argolas de ferro (Atletismo CD 12 sem corda)." },
    elevador:       { id: "elevador",       icon: "⛓️", label: "Elevador de Polias",   short: "Elevador", note: "Plataforma com contrapeso; produz ruído audível a 18 m quando acionada." },
    portal_arcano:  { id: "portal_arcano",  icon: "✨", label: "Portal / Círculo",     short: "Portal",   note: "Círculo rúnico sincronizado; transporta quem pisar no centro por 1 rodada." },
    rampa_escada:   { id: "rampa_escada",   icon: "🪜", label: "Rampa / Galeria",      short: "Rampa",    note: "Descida inclinada ampla que permite passagem de carroças ou criaturas Grandes." }
  };

  /* 7 Tipos de Portas & Passagens (Decisão 11-C) */
  const DOOR_TYPES = {
    common:        { id: "common",        icon: "🚪", short: "",   label: "Porta Comum",           color: "#92400e", dcBase: 0,  tactical: "Abre livremente (1 interação de objeto); pode estar entreaberta." },
    reinforced:    { id: "reinforced",    icon: "🪵", short: "R",  label: "Reforçada / Emperrada", color: "#78350f", dcBase: 13, tactical: "Exige teste de FOR (Atletismo) para forçar ou 25 PV (CA 15) para derrubar." },
    locked:        { id: "locked",        icon: "🔒", short: "🔒", label: "Porta Trancada",        color: "#b91c1c", dcBase: 13, tactical: "Ferramentas de Ladrão (DES) para destrancar ou chave portada por inimigo do andar." },
    secret:        { id: "secret",        icon: "👁️", short: "S",  label: "Passagem Secreta",      color: "#7e22ce", dcBase: 14, tactical: "Oculta no Modo Jogador até ser marcada como Descoberta (Percepção/Investigação)." },
    portcullis:    { id: "portcullis",    icon: "⛓️", short: "G",  label: "Grade Levadiça",        color: "#475569", dcBase: 15, tactical: "Permite visão, magias e ataques perfurantes através (meia cobertura). Erguer exige Atletismo ou alavanca." },
    puzzle_sealed: { id: "puzzle_sealed", icon: "🧩", short: "✦",  label: "Selada por Runa/Puzzle",color: "#2563eb", dcBase: 15, tactical: "Destranca ao resolver o Puzzle da sala adjacente ou via Dissipar Magia / Arrombar." },
    blocked:       { id: "blocked",       icon: "🪨", short: "✕",  label: "Desabada / Alagada",    color: "#57534e", dcBase: 12, tactical: "Terreno difícil; exige 10 min para desobstruir (gera 1 rolagem de Tensão) ou Atletismo para atravessar." }
  };

  const ROOM_STATUSES = {
    intacta:   { id: "intacta",   icon: "⬜", label: "Intacta",            badge: "badge-ink" },
    explorada: { id: "explorada", icon: "👁️", label: "Explorada",          badge: "badge-steel" },
    limpa:     { id: "limpa",     icon: "⚔️", label: "Combate Concluído",  badge: "badge-gold" },
    segura:    { id: "segura",    icon: "⛺", label: "Segura (Descanso)",  badge: "badge-emerald" }
  };

  const LOCATIONS_LIST = [
    { id: "subterraneo", label: "🕳️ Subterrâneo Profundo" },
    { id: "montanha",    label: "⛰️ Montanhas & Colinas" },
    { id: "floresta",    label: "🌲 Floresta / Selva" },
    { id: "urbano",      label: "🏰 Sob uma Cidade" },
    { id: "deserto",     label: "🏜️ Deserto & Dunas" },
    { id: "pantano",     label: "🐊 Pântano & Brejo" },
    { id: "costa",       label: "🌊 Costa & Fundo do Mar" },
    { id: "artico",      label: "❄️ Geleira / Ártico" },
    { id: "planos",      label: "🌌 Fenda Planar / Vulcão" }
  ];

  const TIERS = [
    { num: 1, label: "Patamar I (Nv. 1–4)",    baseDC: 12 },
    { num: 2, label: "Patamar II (Nv. 5–10)",  baseDC: 14 },
    { num: 3, label: "Patamar III (Nv. 11–16)",baseDC: 16 },
    { num: 4, label: "Patamar IV (Nv. 17–20)", baseDC: 18 }
  ];

  /* --------------------------------------------------------------------------
     2. CATÁLOGO DE PROPS SVG & OBSTÁCULOS TÁTICOS (DECISÃO 3-C & 12-C)
     -------------------------------------------------------------------------- */
  const PROP_CATALOG = {
    pilar:      { id: "pilar",      label: "Pilares de Pedra",        shape: "pillar",     tactical: "Cobertura Total / ¾ (+5 CA atrás do pilar)" },
    altar:      { id: "altar",      label: "Altar Cerimonial",        shape: "altar",      tactical: "Meia cobertura (+2 CA); altura 1,2 m" },
    sarcofago:  { id: "sarcofago",  label: "Sarcófagos de Pedra",     shape: "sarcophagus",tactical: "Meia cobertura; pode conter tesouro ou morto-vivo" },
    estatua:    { id: "estatua",    label: "Estátua Monumental",      shape: "statue",     tactical: "Cobertura ¾; possível mecanismo oculto na base" },
    braseiro:   { id: "braseiro",   label: "Braseiros / Tochas",      shape: "brazier",    tactical: "Fonte de Luz Plena (6 m) + 1d6 Fogo se derrubado", isLight: true },
    runa_chao:  { id: "runa_chao",  label: "Círculo Rúnico",          shape: "rune",       tactical: "Penumbra arcana (4,5 m); foco de ritual/magia", isLight: true },
    estante:    { id: "estante",    label: "Estantes de Livros",      shape: "bookshelf",  tactical: "Cobertura Total; inflamável; guarda pergaminhos" },
    mesa:       { id: "mesa",       label: "Mesas / Bancadas",        shape: "table",      tactical: "Meia cobertura se virada (Ação livre com FOR 13+)" },
    bau_prop:   { id: "bau_prop",   label: "Baú / Relicário",         shape: "chest",      tactical: "Ponto focal de tesouro ou armadilha" },
    cela:       { id: "cela",       label: "Grades / Celas",          shape: "bars",       tactical: "Permite visão e tiros (meia cobertura); tranca CD 14" },
    barril:     { id: "barril",     label: "Barris & Caixotes",       shape: "crate",      tactical: "Meia cobertura; terreno difícil ao subir" },
    estalagmite:{ id: "estalagmite",label: "Estalagmites / Rochas",   shape: "rock",       tactical: "Cobertura ¾ + terreno difícil ao redor" },
    fungo:      { id: "fungo",      label: "Fungos Bioluminescentes", shape: "fungus",     tactical: "Penumbra suave (4,5 m); libera esporos se cortado", isLight: true },
    trilho:     { id: "trilho",     label: "Trilhos & Vagonete",      shape: "rail",       tactical: "Vagonete concede cobertura móvel em linha reta" },
    poco:       { id: "poco",       label: "Poço / Fonte Central",    shape: "well",       tactical: "Obstáculo circular; água potável ou abismo" },
    tapete:     { id: "tapete",     label: "Tapete / Estrado Elevado",shape: "dais",       tactical: "Terreno elevado (+1,5 m); vantagem narrativa de visão" },
    raizes:     { id: "raizes",     label: "Raízes & Vinhas Densas",  shape: "roots",      tactical: "Terreno difícil; pode esconder armadilhas naturais" },
    casulo:     { id: "casulo",     label: "Casulos / Cristais",      shape: "pod",        tactical: "Meia cobertura; orgânico e pulsante", isLight: true },
    trono:      { id: "trono",      label: "Trono / Assento Real",    shape: "throne",     tactical: "Sobre estrado elevado; ponto de comando do chefe" }
  };

  /* --------------------------------------------------------------------------
     3. OS 12 TEMAS COMPLETOS DE DUNGEON 2.0 (DECISÃO 8-C)
     -------------------------------------------------------------------------- */
  const THEMES = {
    cripta: {
      id: "cripta", icon: "⚰️", label: "Cripta / Catacumba",
      geometry: "architectural", defaultVertical: "subterranean",
      terrainId: "subterraneo", hazardKind: "chasm",
      transitionPool: ["escada_caracol", "poco_corda", "rampa_escada"],
      trapLocs: ["sala", "corredor", "porta", "altar", "bau", "ponte_fosso", "planar_covil"],
      palette: { bg: "#141118", wall: "#2f2638", floor: "#d7cebe", corr: "#c4b9a6", grid: "rgba(35,25,45,0.20)", fog: "#0a080f", accent: "#a855f7", liquid: "#1f1829", lightGlow: "rgba(168,85,247,0.28)" },
      nameA: ["Catacumbas", "Cripta", "Ossuário", "Mausoléu", "Tumba", "Sepulcro"],
      nameB: ["do Rei Pálido", "das Cinzas", "do Silêncio", "da Vigília", "dos Esquecidos", "da Coroa Partida"],
      builders: ["Antiga dinastia real caída", "Ordem clerical de guardiões funerários", "Clã nobre obcecado por imortalidade"],
      catastrophes: ["Um ritual de ressurreição fracassou e amaldiçoou todos os túmulos", "Uma praga selou a cidade acima deixando os mortos sem bênção", "Um necromante profanou o altar central há duas décadas"],
      factions: [
        { name: "Corte dos Mortos-Vivos Inquietos", goal: "Proteger o túmulo do soberano contra qualquer ser vivo", attitude: "Hostil, mas respeita brasões reais antigos" },
        { name: "Saqueadores da Lanterna Cinza", goal: "Encontrar a relíquia funerária antes que os ossos acordem", attitude: "Desconfiados — aceitam trégua por divisão do saque" },
        { name: "Culto do Véu Pálido", goal: "Concluir o despertar de um lorde vampiro ou lich no último andar", attitude: "Fanáticos — sacrificam prisioneiros no altar" }
      ],
      hooks: ["Recuperar o sinete real antes da coroação do herdeiro", "Silenciar os mortos que começaram a sair pelas fendas do cemitério", "Resgatar um estudioso preso após traduzir a inscrição errada"],
      secrets: ["O verdadeiro túmulo do rei não está no sarcófago central, mas atrás de uma parede falsa no andar anterior", "Há um espírito aliado preso em um relicário que conhece o ponto fraco do chefe"],
      roomRoles: [
        { role: "Vestíbulo Fúnebre", props: ["pilar", "braseiro", "estatua"] },
        { role: "Galeria de Nichos", props: ["sarcofago", "pilar"] },
        { role: "Câmara de Embalsamamento", props: ["mesa", "barril", "bau_prop"] },
        { role: "Capela Profanada", props: ["altar", "braseiro", "pilar"] },
        { role: "Ossuário", props: ["sarcofago", "pilar"] },
        { role: "Sala dos Sarcófagos", props: ["sarcofago", "estatua", "braseiro"] },
        { role: "Relicário Selado", props: ["bau_prop", "runa_chao", "estatua"] },
        { role: "Altar das Sombras", props: ["altar", "pilar", "braseiro", "sarcofago"], boss: true }
      ],
      descs: [
        "Nichos escavados nas paredes abrigam crânios antigos enfileirados sob grossas teias de aranha.",
        "Lajes trincadas exibem epitáfios gastos pelo tempo; o frio parece subir diretamente do mármore.",
        "Pilares esculpidos como figuras encapuzadas sustentam a abóbada escurecida por séculos de incenso.",
        "Urnas quebradas espalham cinzas pálidas pelo piso formando marcas de passos recentes."
      ],
      smells: ["Cera velha, poeira de ossos e mirra seca", "Umidade fria de pedra antiga e terra remexida", "Incenso funerário misturado a odor leve de ozônio", "Ar parado e metálico como ferro enferrujado"],
      sounds: ["Silêncio opressivo quebrado apenas por goteiras distantes", "Um arrastar suave de pedra vindo de alguma câmara vizinha", "Sussurros quase inaudíveis que cessam quando todos param de andar", "Estalos secos nas lajes conforme o peso do grupo avança"],
      curios: ["Uma vela recém-apagada ainda solta um fio fino de fumaça", "Um brasão real foi raspado deliberadamente da parede com cinzel", "Pétalas secas de rosas negras formam um círculo ao redor de uma laje", "Há marcas de unhas gravadas do lado de dentro da porta"],
      investigations: [
        { skill: "Religião", text: "Os símbolos nas paredes pertencem a um rito de selamento — algo aqui foi trancado para NÃO sair." },
        { skill: "Investigação", text: "Pegadas frescas na poeira mostram que pelo menos três pessoas passaram por aqui há menos de 24h." },
        { skill: "História", text: "Os epitáfios revelam o nome verdadeiro do guardião da cripta (dá Vantagem em Carisma contra espíritos locais)." }
      ],
      lights: ["Escuridão total", "Penumbra (braseiros de chama azul fria)", "Escuridão (velas apagadas recentes)", "Penumbra (frestas estreitas no teto)"],
      wanderingEvents: [
        "Patrulha de 1d4+1 Esqueletos ou Zumbis marchando em silêncio mecânico.",
        "Vento fúnebre apaga todas as chamas não mágicas por 1 rodada (TR SAB CD 11 contra susto).",
        "Um espectro mensageiro atravessa a parede murmurando uma pista sobre o andar inferior.",
        "Batedor de saqueadores rivais tropeça no corredor levando um saco com 2d10 po.",
        "Sarcófagos distantes batem em uníssono — o grupo ouve passos apressados se aproximando.",
        "Fenda necrótica pulsa frio intenso; criaturas vivas sentem arrepio (−10 min de luz de tocha)."
      ]
    },

    caverna: {
      id: "caverna", icon: "🕳️", label: "Caverna Natural",
      geometry: "organic", defaultVertical: "subterranean",
      terrainId: "subterraneo", hazardKind: "water",
      transitionPool: ["poco_corda", "rampa_escada"],
      trapLocs: ["caverna_mina", "sala", "ponte_fosso", "subaquatica_costa", "planar_covil"],
      palette: { bg: "#111713", wall: "#29342b", floor: "#cfc7b2", corr: "#bab098", grid: "rgba(30,40,30,0.20)", fog: "#070b08", accent: "#22c55e", liquid: "#1e5b73", lightGlow: "rgba(52,211,153,0.25)" },
      nameA: ["Gruta", "Caverna", "Covil", "Abismo", "Fenda", "Toca"],
      nameB: ["dos Ecos", "do Musgo Rubro", "Sem Fundo", "da Presa", "das Estalactites", "do Rio Oculto"],
      builders: ["Erosão de um rio subterrâneo milenar", "Túneis escavados por vermes gigantes antigos", "Fissura aberta por um terremoto esquecido"],
      catastrophes: ["Um predador alfa tomou as galerias inferiores expulsando as tribos", "Esporos alucinógenos infestaram o nível médio", "O desmoronamento da entrada principal isolou o ecossistema"],
      factions: [
        { name: "Matilha / Predadores das Profundezas", goal: "Defender o ninho e arrastar presas para a câmara de ossos", attitude: "Territorial e feroz" },
        { name: "Tribo Goblin / Kobold Subterrânea", goal: "Armar emboscadas e sobreviver longe da fera do fundo", attitude: "Medrosos sozinhos; negociam mapas pela própria vida" },
        { name: "Círculo de Miconídes / Fungos", goal: "Impedir que invasores queimem o bosque bioluminescente", attitude: "Neutros e telepáticos se respeitados" }
      ],
      hooks: ["Caçar a fera que ataca o gado das fazendas próximas", "Encontrar cristais raros ou ramos subterrâneos para um alquimista", "Seguir o rastro de viajantes desaparecidos na tempestade"],
      secrets: ["Um riacho subterrâneo liga a última câmara direto a uma enseada secreta na superfície", "Os cogumelos brilhantes da caverna valem 1d4 Ramos Roxos/Azuis intactos se colhidos com Natureza"],
      roomRoles: [
        { role: "Boca da Gruta", props: ["estalagmite", "fungo"] },
        { role: "Salão de Estalagmites", props: ["estalagmite", "estalagmite", "poco"] },
        { role: "Lago Subterrâneo", props: ["poco", "estalagmite", "fungo"] },
        { role: "Bosque de Fungos", props: ["fungo", "fungo", "raizes"] },
        { role: "Fenda Estreita", props: ["estalagmite"] },
        { role: "Covil de Ossos", props: ["estalagmite", "bau_prop", "barril"] },
        { role: "Câmara de Cristais", props: ["casulo", "estalagmite", "fungo"] },
        { role: "Toca do Predador Alfa", props: ["estalagmite", "casulo", "bau_prop"], boss: true }
      ],
      descs: [
        "Gotas d'água ecoam ritmicamente caindo de estalactites calcárias sobre poças cristalinas.",
        "Cogumelos pálidos crescem nas frestas úmidas exalando um aroma terroso penetrante.",
        "Paredes de calcário irregulares mostram marcas recentes de garras profundas e ossos roídos.",
        "Um fio de água fria escorre por fendas no piso tornando o cascalho escorregadio."
      ],
      smells: ["Terra molhada, limo fresco e cogumelos silvestres", "Almíscar forte de fera selvagem e sangue seco", "Ar mineral gelado vindo das profundezas", "Cheiro adocicado estranho de esporos suspensos"],
      sounds: ["Gotejamento constante com eco prolongado", "Bater apressado de asas de morcegos no teto alto", "Marulho distante de corredeira subterrânea", "Rosnado grave ou estalo de pedras rolando no escuro"],
      curios: ["Uma mochila rasgada de explorador com um diário molhado", "Veios de quartzo refletem a luz das tochas como estrelas", "Cacos de osso empilhados como aviso territorial", "Pequenos caranguejos albinos fogem da luz entrando nas frestas"],
      investigations: [
        { skill: "Sobrevivência", text: "As pegadas na lama indicam o porte exato do predador e que ele está ferido em uma pata." },
        { skill: "Natureza", text: "Os fungos brilham mais forte perto de correntes de ar — apontam para a saída ou nível superior." },
        { skill: "Percepção", text: "Há uma saliência natural no teto ótima para emboscadas (evita ser surpreendido na próxima sala)." }
      ],
      lights: ["Escuridão total", "Penumbra (fungos bioluminescentes)", "Escuridão (névoa úmida fria)", "Penumbra (fenda natural estreita no alto)"],
      wanderingEvents: [
        "Nuvem de morcegos assustados atravessa o túnel impondo Desvantagem em Percepção por 1 rodada.",
        "Batedores ou crias do predador local farejam o grupo pela retaguarda.",
        "Pequeno tremor derruba cascalho solto (TR DES CD 11 ou 1d4 Concussão).",
        "O grupo encontra um bolsão de 1d2 Ramos Herbais subterrâneos (Verde/Roxo) intactos.",
        "Corredeira súbita eleva a água nos tornozelos (terreno difícil por 10 min).",
        "Eco distante revela o som de vozes ou combate entre criaturas adiante."
      ]
    },

    fortaleza: {
      id: "fortaleza", icon: "🏰", label: "Fortaleza / Calabouço",
      geometry: "architectural", defaultVertical: "tower",
      terrainId: "urbano", hazardKind: "chasm",
      transitionPool: ["escada_caracol", "rampa_escada", "poco_corda"],
      trapLocs: ["corredor", "porta", "sala", "bau", "ponte_fosso", "cidade_esgoto"],
      palette: { bg: "#171412", wall: "#3c3128", floor: "#dfd5c0", corr: "#cbbda3", grid: "rgba(50,35,20,0.20)", fog: "#0e0c0a", accent: "#d97706", liquid: "#29201a", lightGlow: "rgba(251,146,60,0.32)" },
      nameA: ["Bastião", "Calabouço", "Forte", "Cidadela", "Torreão", "Guarnição"],
      nameB: ["de Ferro", "da Guarda Quebrada", "do Carrasco", "do Penhasco", "da Coroa Negra", "do Leste"],
      builders: ["Engenheiros militares de um império antigo", "Barão tirânico temendo rebeliões", "Ordem de paladinos fronteiriços"],
      catastrophes: ["Foi tomado por mercenários desertores após um cerco sangrento", "Um motim na prisão libertou os detentos mais perigosos", "O comandante fez um pacto sombrio para vencer uma guerra"],
      factions: [
        { name: "Companhia da Lâmina Quebrada (Bandidos/Mercenários)", goal: "Manter o controle do forte e cobrar pedágio nas estradas", attitude: "Disciplinados, usam apitos de alarme" },
        { name: "Prisioneiros Rebeldes", goal: "Roubar chaves do arsenal e escapar com vida", attitude: "Aliados em potencial se libertados e armados" },
        { name: "Guarda Espectral do Antigo Barão", goal: "Punir qualquer invasor que pise no torreão superior", attitude: "Implacáveis à noite" }
      ],
      hooks: ["Libertar um refém importante antes do resgate expirar", "Derrubar o capitão mercenário que bloqueia a rota comercial", "Recuperar um documento selado no cofre do comandante"],
      secrets: ["O cozinheiro da guarnição conhece a senha das trocas de turno e odeia o capitão", "Uma passagem de serviço atrás da lareira contorna o corpo de guarda principal"],
      roomRoles: [
        { role: "Corpo de Guarda", props: ["mesa", "braseiro", "barril"] },
        { role: "Caserna", props: ["mesa", "barril", "bau_prop"] },
        { role: "Sala de Interrogatório", props: ["mesa", "braseiro", "cela"] },
        { role: "Arsenal", props: ["barril", "mesa", "bau_prop"] },
        { role: "Celas de Prisão", props: ["cela", "cela", "braseiro"] },
        { role: "Refeitório", props: ["mesa", "mesa", "barril"] },
        { role: "Sala de Guerra", props: ["mesa", "tapete", "braseiro", "pilar"] },
        { role: "Salão do Comandante", props: ["trono", "tapete", "pilar", "bau_prop", "braseiro"], boss: true }
      ],
      descs: [
        "Suportes de armas e estandartes rasgados pendem das paredes de pedra firmemente rejuntadas.",
        "Grades de ferro enferrujadas dividem o espaço; correntes balançam suavemente na corrente de ar.",
        "Mesas pesadas de carvalho formam barricadas improvisadas cheias de marcas de flechas.",
        "Mapas táticos pregados com adagas cobrem a parede próxima a um braseiro fumegante."
      ],
      smells: ["Óleo de arma, couro suado e fumaça de lenha", "Ferrugem úmida e mofo de masmorra", "Cerveja derramada e comida requentada", "Pólvora seca e cera de lacre"],
      sounds: ["Passos ritmados de botas em patrulha no andar acima", "Tilintar metálico de correntes e fechaduras", "Conversas abafadas e risadas atrás de uma porta fechada", "Vento cortando pelas seteiras estreitas"],
      curios: ["Uma lista de turnos de guarda caída perto de uma arandela", "Marcas de contagem de dias riscadas na parede de pedra", "Um barril de pólvora ou óleo deixado perigosamente perto de uma tocha", "Um capacete amassado com o brasão de um reino vizinho"],
      investigations: [
        { skill: "Investigação", text: "O livro de ordens revela a posição exata das armadilhas do pátio e o efetivo do comandante." },
        { skill: "Percepção", text: "Uma seteira oculta permite espiar a próxima sala sem ser visto." },
        { skill: "História", text: "A arquitetura segue o padrão de fortes anões — sempre há uma porta secreta atrás da sala de guerra." }
      ],
      lights: ["Luz Plena (tochas acesas)", "Penumbra (braseiro quase apagado)", "Escuridão total", "Penumbra (frestas de seteiras)"],
      wanderingEvents: [
        "Ronda de 2 guardas trocando de turno com lanterna acesa (chance de Furtividade).",
        "Trombeta ou sino distante toca anunciando troca de vigia — inimigos ficam atentos por 10 min.",
        "Um prisioneiro fugitivo escondido atrás de barris oferece uma dica em troca de cobertura.",
        "Cão de guarda fareja o corredor (Adestrar Animais ou ração para distrair).",
        "Mensageiro apressado cruza a galeria carregando uma carta selada com ordens.",
        "Tocha de parede cai e se apaga criando uma zona de escuridão útil para emboscada."
      ]
    },

    ruina_arcana: {
      id: "ruina_arcana", icon: "🔮", label: "Ruína Arcana / Torre",
      geometry: "architectural", defaultVertical: "tower",
      terrainId: "planos", hazardKind: "arcane",
      transitionPool: ["portal_arcano", "escada_caracol"],
      trapLocs: ["torre_arcana", "sala", "corredor", "porta", "altar", "bau", "planar_covil"],
      palette: { bg: "#0e1120", wall: "#252b4f", floor: "#d6d4e6", corr: "#bfbcdc", grid: "rgba(35,35,90,0.20)", fog: "#060814", accent: "#8b5cf6", liquid: "#4c1d95", lightGlow: "rgba(139,92,246,0.34)" },
      nameA: ["Santuário", "Observatório", "Pináculo", "Laboratório", "Torre", "Câmara"],
      nameB: ["do Véu", "dos Astrolábios", "do Arquimago", "Cristalino", "da Fenda Estelar", "das Runas"],
      builders: ["Círculo de arquimagos da era dourada", "Artífice recluso estudando o tempo", "Academia arcana destruída em um duelo mágico"],
      catastrophes: ["Um experimento planar partiu o núcleo de energia da torre", "Os constructos guardiões interpretaram o dono como invasor", "Um feitiço de estase congelou partes da torre fora do tempo"],
      factions: [
        { name: "Constructos & Guardiões Rúnicos", goal: "Impedir que qualquer não-iniciado retire tomos ou cristais", attitude: "Lógicos — respondem a senhas arcanas antigas" },
        { name: "Aprendizes Renegados", goal: "Saquear o laboratório principal sem despertar o golem do topo", attitude: "Arrogantes, mas dispostos a trocar ajuda por proteção" },
        { name: "Elementais Soltos da Fenda", goal: "Consumir toda energia mágica restante nos andares", attitude: "Caóticos e imprevisíveis" }
      ],
      hooks: ["Estabilizar a fenda arcana antes que transforme a vila vizinha", "Recuperar um grimório raro ou fórmula de poção perdida", "Investigar o desaparecimento de um mago colega da guilda"],
      secrets: ["Dizer o nome verdadeiro do arquimago diante dos constructos desativa 1 rodada de ataques deles", "O planetário do último andar guarda um Orbe de Essência intacto"],
      roomRoles: [
        { role: "Antecâmara Rúnica", props: ["runa_chao", "pilar", "estatua"] },
        { role: "Biblioteca Destruída", props: ["estante", "estante", "tapete", "mesa"] },
        { role: "Laboratório Alquímico", props: ["mesa", "mesa", "runa_chao", "barril"] },
        { role: "Círculo de Invocação", props: ["runa_chao", "pilar", "braseiro"] },
        { role: "Galeria de Espelhos", props: ["estatua", "pilar", "tapete"] },
        { role: "Planetário", props: ["runa_chao", "pilar", "mesa"] },
        { role: "Arquivo Proibido", props: ["estante", "bau_prop", "runa_chao"] },
        { role: "Núcleo Arcano do Pináculo", props: ["runa_chao", "pilar", "trono", "bau_prop"], boss: true }
      ],
      descs: [
        "Círculos geométricos de prata incrustados no chão pulsam fracamente quando alguém se aproxima.",
        "Estantes tombadas espalham pergaminhos chamuscados e frascos de vidro multicoloridos.",
        "Pequenos fragmentos de pedra flutuam a um palmo do solo girando sob gravidade alterada.",
        "Runas luminosas deslizam devagar pelas paredes formando equações mágicas incompletas."
      ],
      smells: ["Ozônio elétrico, pergaminho velho e cera aromática", "Ervas destiladas e vapor alquímico adocicado", "Cheiro metálico forte após um relâmpago", "Poeira estelar seca e fria"],
      sounds: ["Zumbido arcano constante que arrepia os pelos dos braços", "Páginas virando sozinhas em livros sem vento", "Estalos cristalinos vindos de lentes e globos flutuantes", "Eco metálico de passos pesados de constructos"],
      curios: ["Um relógio de areia corre de baixo para cima", "A sombra de um personagem demora meio segundo a mais para se mover", "Um livro flutuante segue o conjurador do grupo pedindo atenção", "Pó de cristal brilhante desenha uma seta apontando para uma porta"],
      investigations: [
        { skill: "Arcanismo", text: "Identifica a escola de magia dominante na sala e previne a próxima descarga mágica." },
        { skill: "Investigação", text: "Encontra anotações do arquimago contendo a dica exata de um puzzle próximo." },
        { skill: "História", text: "Reconhece o selo da academia antiga — permite usar o comando verbal de pausa nos círculos." }
      ],
      lights: ["Penumbra (runas azuladas)", "Luz Plena (globos flutuantes)", "Penumbra (cristais rachados)", "Escuridão mágica parcial"],
      wanderingEvents: [
        "Pulso de magia selvagem faz o próximo truque ou magia gerar faíscas inofensivas (ou +1d4 Energia).",
        "Homúnculo ou armadura animada patrulha o corredor verificando intrusos.",
        "Gravidade fica reduzida por 1 minuto (saltos dobram de distância).",
        "Um livro rasgado cai da prateleira revelando 1 pergaminho de truque ou pista arcana.",
        "Voz ilusória do arquimago ecoa fazendo um aviso enigmático sobre o chefe.",
        "Portal menor cospe 1d2 Mephits ou faíscas elementais curiosas."
      ]
    },

    esgoto: {
      id: "esgoto", icon: "🐀", label: "Esgotos & Submundo",
      geometry: "architectural", defaultVertical: "subterranean",
      terrainId: "urbano", hazardKind: "sewage",
      transitionPool: ["poco_corda", "rampa_escada", "escada_caracol"],
      trapLocs: ["cidade_esgoto", "corredor", "porta", "ponte_fosso"],
      palette: { bg: "#0f1614", wall: "#253830", floor: "#c9cfc0", corr: "#b3baa8", grid: "rgba(25,45,35,0.22)", fog: "#070c0a", accent: "#10b981", liquid: "#3f5f3b", lightGlow: "rgba(16,185,129,0.26)" },
      nameA: ["Esgotos", "Cisterna", "Dutos", "Galeria", "Submundo", "Canais"],
      nameB: ["da Cidade Baixa", "dos Contrabandistas", "do Canal Negro", "da Praga", "dos Ratos", "das Comportas"],
      builders: ["Engenheiros municipais de séculos atrás", "Guilda de ladrões expandindo túneis clandestinos", "Ruínas de uma cidade antiga soterrada sob a atual"],
      catastrophes: ["Despejos alquímicos criaram limos e criaturas mutantes", "Uma guerra de guildas transformou os canais em campo minado", "A cheia do rio rompeu comportas antigas revelando catacumbas"],
      factions: [
        { name: "Guilda dos Contrabandistas do Rato", goal: "Proteger os depósitos clandestinos da guarda urbana", attitude: "Pragmáticos — aceitam suborno ou senhas de gíria de ladrões" },
        { name: "Culto da Praga Subterrânea", goal: "Contaminar a cisterna principal da cidade", attitude: "Fanáticos e silenciosos" },
        { name: "Homens-Rato & Monstros de Limo", goal: "Reivindicar os canais profundos como território de caça", attitude: "Hostis a qualquer luz forte" }
      ],
      hooks: ["Rastrear mercadoria roubada antes que saia pelo porto", "Impedir que envenenem o abastecimento de água da cidade", "Encontrar a entrada secreta sob a mansão de um nobre corrupto"],
      secrets: ["Símbolos de giz da guilda nas paredes indicam exatamente quais portas têm armadilhas", "Há uma saída secreta que leva direto para o porão de uma taverna amiga"],
      roomRoles: [
        { role: "Bueiro de Acesso", props: ["poco", "barril"] },
        { role: "Canal de Drenagem", props: ["pilar", "barril"] },
        { role: "Cisterna Central", props: ["poco", "pilar", "pilar"] },
        { role: "Esconderijo de Guilda", props: ["mesa", "barril", "bau_prop", "braseiro"] },
        { role: "Comporta Enferrujada", props: ["cela", "barril"] },
        { role: "Depósito Clandestino", props: ["barril", "barril", "bau_prop"] },
        { role: "Câmara de Válvulas", props: ["pilar", "mesa", "cela"] },
        { role: "Cais Subterrâneo do Chefe", props: ["barril", "mesa", "bau_prop", "braseiro"], boss: true }
      ],
      descs: [
        "Passarelas estreitas de tijolos limosos margeiam canais de água escura e odor penetrante.",
        "Marcas discretas de giz da guilda dos ladrões apontam rotas seguras nas paredes úmidas.",
        "Grades de ferro retêm detritos arrastados pela correnteza lenta e turva.",
        "Canos de cobre vazam vapor quente criando névoa rasa junto às abóbadas."
      ],
      smells: ["Lodo úmido, mofo e água estagnada", "Cheiro pungente de químicos alquímicos despejados acima", "Fumaça de tabaco barato de contrabandistas", "Ferrugem molhada e algas escuras"],
      sounds: ["Fluxo constante de água correndo nos canais", "Guinchar apressado de ratos fugindo das botas", "Ruído abafado de carroças passando nas ruas lá em cima", "Chiado rítmico de vapor escapando de válvulas velhas"],
      curios: ["Uma marca fresca de Gíria de Ladrões pintada com tinta fosforescente", "Um caixote selado com o brasão de um mercador famoso da superfície", "Botas secas deixadas ao lado de uma escada de ferro", "Um rato anormalmente grande observa o grupo sem fugir"],
      investigations: [
        { skill: "Investigação", text: "Traduz as marcas de giz — revela qual passagem leva ao depósito e qual tem armadilha." },
        { skill: "Sobrevivência", text: "Marcas na parede mostram o horário da maré alta (a água sobe em 2 horas)." },
        { skill: "Natureza", text: "O resíduo verde na água indica presença de Limo ou ácido alquímico adiante." }
      ],
      lights: ["Escuridão total", "Penumbra (grade da rua acima)", "Penumbra (lanternas de contrabandistas)", "Escuridão úmida"],
      wanderingEvents: [
        "Enxame de ratos assustados corre pela passarela (TR DES CD 10 ou fica Caído).",
        "Descarga repentina de água enche o canal (quem estiver na água rola TR FOR CD 12).",
        "Batedor contrabandista oferece passagem segura por 10 po ou informação valiosa.",
        "Bolha de gás de esgoto estoura — chamas abertas causam flash de 1d4 Fogo.",
        "Barulho de botas da guarda urbana ecoa pela grade de um bueiro acima.",
        "Pequeno limo ou criatura aquática emerge silenciosamente da margem escura."
      ]
    },

    mina: {
      id: "mina", icon: "⛏️", label: "Mina Abandonada",
      geometry: "hybrid", defaultVertical: "subterranean",
      terrainId: "montanha", hazardKind: "chasm",
      transitionPool: ["elevador", "rampa_escada", "poco_corda"],
      trapLocs: ["caverna_mina", "corredor", "ponte_fosso", "sala"],
      palette: { bg: "#19130f", wall: "#423023", floor: "#dcd0bd", corr: "#c8b9a0", grid: "rgba(65,45,25,0.20)", fog: "#0e0a07", accent: "#f59e0b", liquid: "#2b1d12", lightGlow: "rgba(245,158,11,0.30)" },
      nameA: ["Mina", "Galeria", "Escavação", "Filão", "Poço", "Jazida"],
      nameB: ["de Ferro Velho", "dos Anões Perdidos", "da Veia Rubra", "Profunda", "do Desabamento", "de Mithral"],
      builders: ["Clã minerador anão em busca de mithral", "Consórcio mercantil explorando ferro e gemas", "Prisioneiros forçados a cavar sob a montanha"],
      catastrophes: ["As picaretas romperam a parede de uma caverna primordial selada", "Uma explosão de gás matou o turno da noite e fechou o poço", "Duergares ou monstros escavadores invadiram pelos veios profundos"],
      factions: [
        { name: "Escavadores Duergares / Kobolds", goal: "Extrair o último veio de minério raro antes que a montanha ceda", attitude: "Desconfiados e defensivos" },
        { name: "Mineiros Sobreviventes / Fantasmas", goal: "Resgatar os colegas presos ou recuperar o livro de registros", attitude: "Pedem ajuda e conhecem os freios dos vagonetes" },
        { name: "Bestas Escavadoras (Ankheg / Verme)", goal: "Defender o ninho recém-aberto no nível mais fundo", attitude: "Predatórias ao sentir vibrações" }
      ],
      hooks: ["Reabrir a mina vital para a economia da cidade", "Resgatar a equipe desaparecida após o último tremor", "Garimpar uma amostra de minério especial para a Oficina NPC"],
      secrets: ["Um veio intacto de Prata ou Aço raro brilha atrás de uma escora marcada com um X azul", "O elevador sabotado pode ser consertado com Funileiro CD 13 criando atalho direto à entrada"],
      roomRoles: [
        { role: "Boca do Túnel", props: ["trilho", "barril", "braseiro"] },
        { role: "Pátio de Vagonetes", props: ["trilho", "trilho", "barril"] },
        { role: "Refeitório de Mineiros", props: ["mesa", "barril", "braseiro"] },
        { role: "Depósito de Pólvora", props: ["barril", "barril", "bau_prop"] },
        { role: "Câmara de Escoras", props: ["pilar", "estalagmite", "trilho"] },
        { role: "Poço de Elevação", props: ["poco", "trilho", "barril"] },
        { role: "Veio de Minério", props: ["estalagmite", "casulo", "trilho"] },
        { role: "Caverna Rompida Profunda", props: ["estalagmite", "casulo", "pilar", "bau_prop"], boss: true }
      ],
      descs: [
        "Trilhos enferrujados de vagonetes cortam o piso poeirento junto a picaretas e capacetes largados.",
        "Vigas grossas de carvalho gemem sob o peso da montanha; cascalho solto cai ao menor tremor.",
        "Veios metálicos cintilam discretamente nas paredes escavadas à mão.",
        "Caixotes de suprimentos e lanternas de óleo secas revelam uma evacuação às pressas."
      ],
      smells: ["Poeira de rocha seca, enxofre e óleo de lanterna", "Madeira úmida apodrecendo sob pressão", "Cheiro metálico fresco de minério recém-exposto", "Fuligem fria de explosões antigas"],
      sounds: ["Ranger prolongado de vigas de madeira suportando o teto", "Eco distante de picaretas batendo... embora a mina devesse estar vazia", "Pedrinhas rolando dentro de um poço escuro", "Sopro forte de corrente de ar pelos dutos de ventilação"],
      curios: ["Uma canário-gaiola vazia deixada sobre um vagonete (alerta de gás!)", "Uma pepita brilhante encravada na parede (15 po se extraída)", "Um mapa rabiscado a carvão na viga indicando uma galeria secreta", "Ferramentas anãs de excelente acabamento abandonadas em ordem"],
      investigations: [
        { skill: "Investigação", text: "Verifica a integridade das escoras — sabe quais vigas não devem ser atingidas em combate." },
        { skill: "Natureza", text: "Reconhece o veio mineral da parede (pode ser colhido como matéria-prima de forja!)." },
        { skill: "Sobrevivência", text: "Observa a chama da tocha inclinando — aponta a direção de uma saída de ventilação." }
      ],
      lights: ["Escuridão total", "Penumbra (lanternas esquecidas)", "Escuridão (poeira mineral suspensa)", "Penumbra (cristais de quartzo)"],
      wanderingEvents: [
        "Tremor leve derruba poeira do teto — escoras rangem ameaçadoramente.",
        "Um vagonete solto desce ruidosamente pelo trilho principal!",
        "Bolsão leve de gás apaga tochas comuns se não houver ventilação.",
        "Patrulha de mineiros invasores (kobolds/duergares) carrega um carrinho de minério.",
        "O grupo encontra uma caixa intacta com 2 tochas, 1 frasco de óleo e 1d4×10 pp.",
        "Vibração sob os pés anuncia uma criatura escavadora se aproximando."
      ]
    },

    templo_submerso: {
      id: "templo_submerso", icon: "🏛️", label: "Templo Submerso",
      geometry: "architectural", defaultVertical: "subterranean",
      terrainId: "costa", hazardKind: "water",
      transitionPool: ["poco_corda", "escada_caracol", "portal_arcano"],
      trapLocs: ["subaquatica_costa", "altar", "sala", "ponte_fosso", "corredor"],
      palette: { bg: "#08161d", wall: "#183c4a", floor: "#c5d9dc", corr: "#a9c5c9", grid: "rgba(15,65,80,0.22)", fog: "#040d12", accent: "#06b6d4", liquid: "#0e7490", lightGlow: "rgba(34,211,238,0.32)" },
      nameA: ["Templo", "Santuário", "Palácio", "Câmara", "Basílica", "Abismo"],
      nameB: ["das Marés", "de Coral", "Afogado", "do Leviatã", "dos Tritões", "das Pérolas"],
      builders: ["Sacerdotes oceânicos de uma cidade engolida pelo mar", "Tritões erguendo uma prisão para um abolete", "Civilização costeira que adorava deuses da tempestade"],
      catastrophes: ["Um maremoto afundou todo o santuário sob as ondas", "O selo da prisão abissal rachou corrompendo as águas", "Sahuagins invadiram o templo massacrando os guardiões"],
      factions: [
        { name: "Incursores Sahuagins / Cultistas do Abismo", goal: "Quebrar o último selo do santuário afogado", attitude: "Ferozes na água; recuam para áreas alagadas" },
        { name: "Guardiões Tritões / Elfos Marinhos", goal: "Conter a corrupção e expulsar profanadores", attitude: "Aliados se o grupo provar boas intenções" },
        { name: "Servo do Abolete / Criaturas de Recife", goal: "Atrair mentes curiosas para o tanque central", attitude: "Manipuladores e telepáticos" }
      ],
      hooks: ["Recuperar o tridente ou relíquia afundada antes da maré alta", "Acalmar as tempestades que afundam navios na costa", "Investigar o canto estranho ouvido pelos pescadores"],
      secrets: ["Acionar as válvulas do 1º andar reduz o nível da água em todo o templo", "Corais vivos no altar podem ser colhidos como material Orgânico de forja"],
      roomRoles: [
        { role: "Eclusa de Entrada", props: ["pilar", "poco"] },
        { role: "Galeria de Corais", props: ["pilar", "fungo", "estatua"] },
        { role: "Tanque de Oferendas", props: ["poco", "altar", "bau_prop"] },
        { role: "Salão das Colunas Alagadas", props: ["pilar", "pilar", "tapete"] },
        { role: "Câmara de Conchas & Arquivos", props: ["mesa", "estatua", "bau_prop"] },
        { role: "Ponte sobre a Fossa Marinha", props: ["pilar", "braseiro"] },
        { role: "Altar das Pérolas", props: ["altar", "runa_chao", "fungo"] },
        { role: "Santuário do Abismo", props: ["altar", "trono", "pilar", "poco"], boss: true }
      ],
      descs: [
        "Água cristalina até os tornozelos reflete luzes azuladas dançando nas colunas cobertas de cracas.",
        "Mosaicos de madrepérola retratam baleias, tridentes e cidades submersas intactas sob o limo.",
        "Bolsas de ar mágico mantêm algumas câmaras secas enquanto peixes nadam atrás de paredes d'água.",
        "Conchas gigantes e corais luminosos emolduram escadarias escorregadias de mármore verde."
      ],
      smells: ["Maresia intensa, algas frescas e sal marinho", "Ozônio úmido de tempestade oceânica", "Água salobra parada e conchas quebradas", "Perfume estranho de corais fluorescentes"],
      sounds: ["Pressão surda do oceano estalando nas abóbadas", "Marulho rítmico da maré subindo e descendo", "Canto distante e melancólico que vibra na água", "Bolhas subindo em colunas junto às paredes"],
      curios: ["Uma bolsa de ar perfeitamente seca guarda um baú de bronze imune à ferrugem", "Um cardume de peixes luminosos foge sincronizado em direção à saída", "Cracas formam o contorno de uma inscrição antiga legível ao raspar", "Uma pérola brilha presa dentro de uma ostra gigante entreaberta"],
      investigations: [
        { skill: "Natureza", text: "Prevê o ritmo da maré — indica exatamente quantos minutos restam antes da sala encher." },
        { skill: "Religião", text: "O hino gravado nas colunas acalma os guardiões aquáticos do templo." },
        { skill: "Percepção", text: "Nota uma bolha de ar respirável oculta no teto abobadado." }
      ],
      lights: ["Penumbra (corais bioluminescentes)", "Penumbra (luz solar filtrada pela água)", "Escuridão abissal", "Luz Plena (pérolas encantadas)"],
      wanderingEvents: [
        "Onda de maré sobe 30 cm — piso vira terreno difícil por 10 minutos.",
        "Cardume de enguias ou peixes predadores atravessa a passagem.",
        "Batedor sahuagin ou espírito afogado observa das sombras submersas.",
        "Uma bolha de ar mágico renova o fôlego e seca temporariamente os equipamentos.",
        "Canto hipnótico ecoa pelas galerias (TR SAB CD 11 ou fica distraído).",
        "Correnteza traz um objeto naufragado contendo 2d6 po ou uma garrafa com mapa."
      ]
    },

    vulcao: {
      id: "vulcao", icon: "🌋", label: "Cidadela Vulcânica / Covil",
      geometry: "hybrid", defaultVertical: "subterranean",
      terrainId: "planos", hazardKind: "lava",
      transitionPool: ["rampa_escada", "elevador", "portal_arcano"],
      trapLocs: ["planar_covil", "caverna_mina", "sala", "ponte_fosso", "corredor"],
      palette: { bg: "#1c0c09", wall: "#451a12", floor: "#d6c0b2", corr: "#bfa595", grid: "rgba(95,25,15,0.22)", fog: "#120604", accent: "#ef4444", liquid: "#ea580c", lightGlow: "rgba(249,115,22,0.38)" },
      nameA: ["Cidadela", "Forja", "Caldeira", "Covil", "Bastião", "Furna"],
      nameB: ["de Basalto", "das Cinzas", "do Magma", "de Obsidiana", "do Dragão Rubro", "do Fogo Eterno"],
      builders: ["Gigantes do fogo erguendo uma forja monumental", "Culto dracônico adorando um dragão vermelho", "Anões das profundezas que domaram um rio de lava"],
      catastrophes: ["O vulcão despertou inundando os corredores baixos com magma", "Um dragão tomou a cidadela escravizando os antigos ferreiros", "Uma fenda para o Plano do Fogo rasgou o salão principal"],
      factions: [
        { name: "Ferreiros Efreeti / Salamandras / Azer", goal: "Forjar armas de Ferro Febril e Brasa Eterna no coração da caldeira", attitude: "Respeitam força e artesanato de alto nível" },
        { name: "Culto da Escama Rubra", goal: "Reunir tesouros em ouro para apaziguar o senhor do vulcão", attitude: "Hostis, mas temem irritar o dragão com barulho" },
        { name: "Escravos Libertados / Aventureiros Presos", goal: "Alcançar o túnel de escape frio", attitude: "Gratos — conhecem os caminhos sem lava" }
      ],
      hooks: ["Forjar ou despertar uma relíquia nas chamas primordiais", "Impedir a erupção ritual que destruirá o vale", "Saquear o covil enquanto o guardião está fora caçando"],
      secrets: ["Canais de resfriamento ocultos podem solidificar pontes de obsidiana sobre a lava", "Fragmentos de Piroclasto e Obsidiana podem ser colhidos perto da forja"],
      roomRoles: [
        { role: "Pórtico de Basalto", props: ["pilar", "braseiro", "estatua"] },
        { role: "Passarela sobre o Magma", props: ["pilar", "braseiro"] },
        { role: "Forja Monumental", props: ["mesa", "braseiro", "barril", "bau_prop"] },
        { role: "Câmara de Cinzas", props: ["estalagmite", "braseiro"] },
        { role: "Quartel de Obsidiana", props: ["mesa", "barril", "cela"] },
        { role: "Câmara de Pressão Térmica", props: ["pilar", "poco", "braseiro"] },
        { role: "Tesouraria Incandescente", props: ["bau_prop", "bau_prop", "pilar"] },
        { role: "Coração da Caldeira", props: ["trono", "altar", "braseiro", "pilar", "bau_prop"], boss: true }
      ],
      descs: [
        "O calor pulsa em ondas vindas de fendas brilhantes no basalto negro sob os pés.",
        "Correntes colossais sustentam pontes metálicas sobre canais lentos de lava alaranjada.",
        "Cinzas quentes flutuam lentamente no ar como neve incandescente.",
        "Bigornas gigantescas e moldes de armas repousam ao lado de braseiros que nunca apagam."
      ],
      smells: ["Enxofre ardente, pedra derretida e fuligem quente", "Metal em brasa e óleo temperado", "Ar seco que resseca a garganta rapidamente", "Fumaça vulcânica acre"],
      sounds: ["Borbulhar pesado de magma nas profundezas", "Estrondo distante como um trovão vindo do núcleo da montanha", "Chiado de vapor escapando de fendas na rocha", "Marteladas rítmicas reverberando pelo basalto"],
      curios: ["Pegadas derretidas na pedra indicam o peso absurdo do guardião", "Um escudo derretido revela o destino da expedição anterior", "Cristais de enxofre puro crescem perto das saídas de vapor", "Uma corrente de ar surpreendentemente fresca sopra de uma fenda estreita"],
      investigations: [
        { skill: "Natureza", text: "Prevê o ciclo dos gêiseres de vapor — evita dano de Fogo na travessia." },
        { skill: "Investigação", text: "Encontra a alavanca de resfriamento que trava a ponte levadiça de ferro." },
        { skill: "Sobrevivência", text: "Identifica zonas de pedra mais fria ideais para um descanso breve sem exaustão térmica." }
      ],
      lights: ["Luz Plena (brilho constante da lava)", "Penumbra (brasas nas paredes)", "Luz Plena (fornalhas abertas)", "Penumbra (fumaça densa alaranjada)"],
      wanderingEvents: [
        "Onda de calor extremo exige consumo extra de água (TR CON CD 11 se de armadura pesada).",
        "Gêiser de faíscas irrompe no corredor (TR DES CD 12 ou 1d6 Fogo).",
        "Patrulha de elementais do fogo ou cultistas cruza a passarela.",
        "Tremor vulcânico abre uma pequena rachadura quente (terreno difícil).",
        "O grupo encontra uma arma ou lingote de Ferro Febril abandonado junto a uma bigorna.",
        "Rugido profundo faz cinzas caírem do teto reduzindo visão por 1 rodada."
      ]
    },

    piramide: {
      id: "piramide", icon: "🏜️", label: "Pirâmide / Tumba do Deserto",
      geometry: "architectural", defaultVertical: "subterranean",
      terrainId: "deserto", hazardKind: "sand",
      transitionPool: ["rampa_escada", "poco_corda", "escada_caracol"],
      trapLocs: ["sala", "corredor", "porta", "altar", "bau", "ponte_fosso"],
      palette: { bg: "#1c150b", wall: "#523d1e", floor: "#e8d5a7", corr: "#d6be89", grid: "rgba(95,65,20,0.20)", fog: "#120d06", accent: "#eab308", liquid: "#c29b48", lightGlow: "rgba(250,204,21,0.30)" },
      nameA: ["Pirâmide", "Tumba", "Templo", "Câmara", "Zigurate", "Necrópole"],
      nameB: ["do Sol Negro", "do Faraó Esquecido", "das Areias", "do Escaravelho", "de Ouro", "da Esfinge"],
      builders: ["Soberanos solares de um império engolido pelas dunas", "Sacerdotes astrônomos guardiões de um artefato", "Arquitetos de armadilhas que foram selados junto ao rei"],
      catastrophes: ["Uma maldição de areia sepultou a capital em uma única noite", "Ladrões de tumbas despertaram o lorde múmia", "Uma tempestade revelou a entrada após mil anos sob o deserto"],
      factions: [
        { name: "Corte Imortal da Múmia", goal: "Punir profanadores e preservar os vasos canópicos", attitude: "Solenes e implacáveis — respeitam ritos solares" },
        { name: "Expedição Arqueológica Rival", goal: "Cartografar a pirâmide e levar o tesouro para a capital", attitude: "Dispostos a negociar se encurralados por armadilhas" },
        { name: "Guardiões Escorpiões & Constructos de Arenito", goal: "Patrulhar os corredores de areia e devorar invasores", attitude: "Sem negociação — reagem a vibrações no piso" }
      ],
      hooks: ["Quebrar a maldição de seca que assola o oásis", "Recuperar a coroa solar antes da expedição rival", "Decifrar os hieróglifos que revelam a localização de outra relíquia"],
      secrets: ["A câmara do faraó real está oculta acima da câmara falsa do tesouro", "Os hieróglifos do corredor de entrada contêm literalmente o mapa das armadilhas!"],
      roomRoles: [
        { role: "Pórtico dos Hieróglifos", props: ["pilar", "estatua", "braseiro"] },
        { role: "Corredor de Areia", props: ["pilar", "sarcofago"] },
        { role: "Sala dos Vasos Canópicos", props: ["altar", "bau_prop", "pilar"] },
        { role: "Câmara da Balança Solar", props: ["altar", "estatua", "tapete"] },
        { role: "Galeria dos Escaravelhos", props: ["sarcofago", "pilar", "bau_prop"] },
        { role: "Antecâmara Falsa", props: ["bau_prop", "estatua", "braseiro"] },
        { role: "Observatório das Dunas", props: ["runa_chao", "pilar", "mesa"] },
        { role: "Câmara Funerária Real", props: ["sarcofago", "trono", "altar", "bau_prop", "pilar"], boss: true }
      ],
      descs: [
        "Hieróglifos pintados em ouro e lápis-lazúli cobrem cada centímetro das paredes de arenito quente.",
        "Areia fina escorre em filetes silenciosos por frestas no teto formando pequenos cones nos cantos.",
        "Estátuas com cabeças de chacal e falcão vigiam o centro da câmara com olhos de gema.",
        "O ar é absolutamente seco, preservando tecidos, papiros e pinturas há mais de um milênio."
      ],
      smells: ["Areia quente, especiarias de embalsamamento e papiro seco", "Resina antiga de cedro e incenso solar", "Ar poeirento e abafado", "Odor metálico de ouro velho"],
      sounds: ["Sussurro contínuo de areia deslizando pelas paredes", "Estalos secos de besouros correndo atrás das lajes", "Eco oco sob certos blocos do chão", "Vento do deserto uivando longe na entrada"],
      curios: ["Um hieróglifo mostra exatamente um aventureiro caindo em um alçapão adiante", "Um vaso selado ainda contém óleo perfumado intacto", "A marca de uma mão recente está impressa na areia do pedestal", "Um pequeno escaravelho dourado brilha no canto (vale 25 po)"],
      investigations: [
        { skill: "História", text: "Traduz os hieróglifos — ganha Vantagem para detectar a próxima armadilha ou resolver o puzzle." },
        { skill: "Investigação", text: "Percebe que a sala do tesouro é um chamariz e acha a junta da porta secreta." },
        { skill: "Religião", text: "Reconhece a bênção solar que protege contra a maldição de podridão da múmia." }
      ],
      lights: ["Escuridão total", "Penumbra (facho solar por duto de espelhos)", "Escuridão (poeira fina no ar)", "Penumbra (braseiros encantados)"],
      wanderingEvents: [
        "Enxame de escaravelhos emerge de uma rachadura (TR DES CD 11 ou 1d4 Perfurante).",
        "Duto oculto derrama areia fina transformando o corredor em terreno difícil.",
        "Sussurro ancestral impõe maldição leve de sede (consome 1 ração de água).",
        "Batedor de uma expedição rival cai em uma armadilha menor e grita por socorro.",
        "Ressonância de pedra revela o som de uma porta secreta se abrindo à distância.",
        "Guardião mumificado ou constructo de areia desperta na patrulha do andar."
      ]
    },

    mansao: {
      id: "mansao", icon: "🏚️", label: "Mansão Assombrada / Gótica",
      geometry: "architectural", defaultVertical: "tower",
      terrainId: "urbano", hazardKind: "chasm",
      transitionPool: ["escada_caracol", "rampa_escada", "poco_corda"],
      trapLocs: ["sala", "corredor", "porta", "bau", "cidade_esgoto"],
      palette: { bg: "#141016", wall: "#382633", floor: "#d9cfc8", corr: "#c2b4ac", grid: "rgba(65,30,45,0.18)", fog: "#0a070b", accent: "#e11d48", liquid: "#4c0519", lightGlow: "rgba(244,63,94,0.28)" },
      nameA: ["Mansão", "Solar", "Castelo", "Casarão", "Palacete", "Residência"],
      nameB: ["dos Corvos", "Sombrio", "da Noiva Pálida", "de Veludo", "do Relógio Parado", "dos Espelhos"],
      builders: ["Família aristocrática envolvida em pactos ocultos", "Lorde vampiro ou nobre amaldiçoado", "Colecionador excêntrico de relíquias malditas"],
      catastrophes: ["Todos os convidados de um baile desapareceram à meia-noite", "Uma traição familiar condenou a casa a reviver a mesma noite", "Um quadro amaldiçoado aprisionou as almas dos moradores"],
      factions: [
        { name: "Espectros & Servos da Casa", goal: "Manter o 'baile eterno' e impedir que os hóspedes saiam", attitude: "Educados e sinistros até serem contrariados" },
        { name: "Caçadores de Monstros / Inquisidores", goal: "Queimar o retrato amaldiçoado no sótão", attitude: "Paranoicos — desconfiam que o grupo seja ilusão" },
        { name: "Cria Vampírica & Gárgulas", goal: "Caçar invasores pelos corredores escuros", attitude: "Predatórios e silenciosos" }
      ],
      hooks: ["Descobrir o destino dos herdeiros desaparecidos", "Purificar a maldição que assombra a estrada vizinha", "Recuperar um testamento ou anel preso no escritório do sótão"],
      secrets: ["O mordomo fantasma quer libertar a casa e ajuda se alguém chamar a família pelo nome verdadeiro", "Todos os espelhos do 2º andar conectam-se como atalho se tocados com prata"],
      roomRoles: [
        { role: "Salão de Entrada", props: ["tapete", "estatua", "braseiro", "pilar"] },
        { role: "Sala de Jantar", props: ["mesa", "mesa", "braseiro", "tapete"] },
        { role: "Biblioteca Gótica", props: ["estante", "estante", "mesa", "tapete"] },
        { role: "Salão de Baile", props: ["pilar", "pilar", "tapete", "braseiro"] },
        { role: "Galeria de Retratos", props: ["estatua", "tapete", "braseiro"] },
        { role: "Cozinha & Adega", props: ["mesa", "barril", "barril"] },
        { role: "Escritório Selado", props: ["mesa", "estante", "bau_prop"] },
        { role: "Sótão do Segredo / Capela", props: ["altar", "trono", "bau_prop", "runa_chao"], boss: true }
      ],
      descs: [
        "Tapetes vermelhos puídos abafam passos sob lustres de ferro cobertos por cortinas de poeira.",
        "Retratos severos observam de molduras douradas; a lareira exala frio em vez de calor.",
        "A mesa de banquete continua posta com pratos de prata escurecidos e taças secas.",
        "Paredes revestidas em madeira escura rangem como se a própria casa estivesse respirando."
      ],
      smells: ["Madeira encerada antiga, mofo e rosas secas", "Perfume floral forte que surge do nada e desaparece", "Vinho azedo e cera derretida", "Cheiro frio de chuva batendo nas vidraças"],
      sounds: ["Tique-taque lento de um relógio de pêndulo que não deveria funcionar", "Notas soltas de cravo ou piano vindas do andar superior", "Ranger súbito de tábuas no corredor vazio atrás do grupo", "Riso baixo infantil ou sussurro vindo de trás de uma cortina"],
      curios: ["Uma carta inacabada sobre a escrivaninha avisa 'NÃO OLHE NOS ESPELHOS À MEIA-NOITE'", "Um retrato mostra alguém muito parecido com um dos personagens do grupo", "Uma porta fecha sozinha devagar sem nenhuma corrente de ar", "Uma garrafa de vinho reserva intacta repousa na adega"],
      investigations: [
        { skill: "Investigação", text: "Encontra a alavanca oculta atrás de um livro falso na estante." },
        { skill: "Intuição", text: "Percebe qual aparição é apenas um eco inofensivo e qual é hostil." },
        { skill: "História", text: "Reconhece a árvore genealógica da família revelando a fraqueza do senhor da mansão." }
      ],
      lights: ["Penumbra (candelabros tremulantes)", "Escuridão (relâmpagos pelas janelas)", "Penumbra (lareira de chama pálida)", "Escuridão total"],
      wanderingEvents: [
        "Portas do corredor batem todas ao mesmo tempo — teste de SAB CD 11 ou fica Abalado por 1 turno.",
        "Um criado espectral atravessa a sala carregando uma bandeja e deixa cair uma chave velha.",
        "Temperatura cai bruscamente — hálito condensa anunciando presença morta-viva próxima.",
        "Um objeto se move sozinho (Poltergeist brincalhão arremessa um livro — TR DES CD 11).",
        "Música de valsa preenche o andar inteiro por 1 minuto abafando passos.",
        "O grupo acha 1d2 garrafas de bebida Maturada intactas em um aparador."
      ]
    },

    selva: {
      id: "selva", icon: "🌿", label: "Ruína Tomada pela Selva",
      geometry: "hybrid", defaultVertical: "subterranean",
      terrainId: "floresta", hazardKind: "water",
      transitionPool: ["rampa_escada", "poco_corda", "escada_caracol"],
      trapLocs: ["floresta_selva", "altar", "sala", "corredor", "ponte_fosso"],
      palette: { bg: "#0c1710", wall: "#21422a", floor: "#d0d4be", corr: "#b8bfa3", grid: "rgba(25,65,30,0.20)", fog: "#060d08", accent: "#84cc16", liquid: "#15803d", lightGlow: "rgba(163,230,53,0.30)" },
      nameA: ["Zigurate", "Templo", "Ruína", "Santuário", "Cidade", "Altar"],
      nameB: ["das Vinhas", "da Serpente", "Esmeralda", "dos Esporos", "Perdido", "do Jaguar"],
      builders: ["Civilização antiga de druidas e astrônomos", "Império yuan-ti devoto da serpente", "Elfos silvestres que selaram um espírito corrompido"],
      catastrophes: ["A floresta engoliu o templo em semanas após uma maldição botânica", "Um culto serpentino transformou as câmaras em viveiro venenoso", "Raízes gigantes partiram as paredes abrindo caminho para feras"],
      factions: [
        { name: "Culto Yuan-ti / Povos-Lagarto", goal: "Defender o altar da serpente e capturar sacrifícios", attitude: "Calculistas e silenciosos nas folhagens" },
        { name: "Guardiões Feéricos & Plantas Animadas", goal: "Expulsar qualquer um que traga fogo ou machados", attitude: "Respondem bem a Druidas e Patrulheiros" },
        { name: "Caçadores de Tesouro Perdidos", goal: "Sair vivos da mata antes que o veneno os derrube", attitude: "Trocam informações sobre armadilhas por antídotos" }
      ],
      hooks: ["Encontrar a cura botânica rara para uma praga na cidade", "Recuperar um ídolo de jade roubado por cultistas", "Mapear a ruína perdida antes da estação das chuvas"],
      secrets: ["Colher flores brilhantes no jardim interno rende 1d4 Ramos Herbais sortidos", "O rio subterrâneo sob o templo permite evitar a entrada principal cheia de zarabatanas"],
      roomRoles: [
        { role: "Pátio das Raízes", props: ["raizes", "pilar", "estatua"] },
        { role: "Galeria dos Totens", props: ["estatua", "estatua", "raizes"] },
        { role: "Viveiro de Plantas", props: ["raizes", "fungo", "poco"] },
        { role: "Terraço Alagado", props: ["poco", "pilar", "raizes"] },
        { role: "Câmara dos Sacrifícios", props: ["altar", "braseiro", "estatua"] },
        { role: "Cofre de Jade", props: ["bau_prop", "pilar", "raizes"] },
        { role: "Bosque Subterrâneo", props: ["raizes", "fungo", "estalagmite"] },
        { role: "Templo da Serpente", props: ["altar", "trono", "estatua", "raizes", "bau_prop"], boss: true }
      ],
      descs: [
        "Raízes grossas como troncos rompem os blocos de pedra cobertos por musgo verde vibrante.",
        "Estátuas de serpentes e jaguares espiam por entre cortinas espessas de cipós pendentes.",
        "Flores luminosas crescem em poças de chuva filtrada pelas aberturas tomadas por copas no teto.",
        "O ar quente e úmido carrega pólen dourado que brilha nos fachos de luz."
      ],
      smells: ["Folhagem úmida, terra fértil e flores tropicais", "Veneno vegetal amargo e seiva recém-cortada", "Chuva quente sobre pedra coberta de musgo", "Frutas maduras caídas e podridão doce"],
      sounds: ["Zumbido incessante de insetos e coaxar de sapos escondidos", "Fricção lenta de cipós se movendo — vento ou algo vivo?", "Grito distante de aves tropicais ecoando pelas aberturas", "Rastejar suave sobre folhas secas no corredor ao lado"],
      curios: ["Uma zarabatana recém-disparada cravada no musgo da parede", "Flores raras de Herbalismo crescem exatamente sobre um crânio antigo", "Um ídolo pequeno de jade (30 po) preso entre raízes", "Pólen brilhante deixa pegadas visíveis de quem passou antes"],
      investigations: [
        { skill: "Natureza", text: "Identifica plantas venenosas (evita contato) e indica 1 ramo colhível intacto." },
        { skill: "Sobrevivência", text: "Reconhece fios de tensão camuflados entre os cipós." },
        { skill: "Religião", text: "Decifra o gesto de respeito aos totens que acalma os espíritos da mata." }
      ],
      lights: ["Penumbra (luz solar filtrada pelas frestas)", "Luz Plena (pátio aberto ao céu)", "Penumbra (flores bioluminescentes)", "Escuridão úmida sob raízes"],
      wanderingEvents: [
        "Chuva tropical cai pelas frestas deixando pisos escorregadios (Ensopado).",
        "Enxame de insetos ou serpentes desce das vinhas do teto.",
        "Pólen alucinógeno sopra pela sala (TR CON CD 11 ou Desvantagem em Percepção por 10 min).",
        "O grupo encontra um canteiro selvagem com 1d2 Ramos Herbais (Verde/Amarelo).",
        "Patrulha furtiva de guardiões da selva observa de cima dos pilares.",
        "Cipó vivo tenta agarrar o último personagem da fila (TR DES CD 12)."
      ]
    },

    colmeia: {
      id: "colmeia", icon: "🧠", label: "Colmeia / Covil Aberrante",
      geometry: "organic", defaultVertical: "subterranean",
      terrainId: "planos", hazardKind: "acid",
      transitionPool: ["poco_corda", "portal_arcano", "rampa_escada"],
      trapLocs: ["planar_covil", "caverna_mina", "sala", "corredor"],
      palette: { bg: "#14091a", wall: "#3b174d", floor: "#d8c7df", corr: "#c1abc9", grid: "rgba(75,20,95,0.20)", fog: "#0b040f", accent: "#d946ef", liquid: "#86198f", lightGlow: "rgba(217,70,239,0.34)" },
      nameA: ["Colmeia", "Covil", "Nexo", "Útero", "Labirinto", "Fenda"],
      nameB: ["do Olho", "Sussurrante", "de Quitina", "do Reino Distante", "Psiônico", "da Mente Una"],
      builders: ["Devoradores de mentes moldando pedra viva", "Colônia de aberrações insetoides escavando sob a terra", "Nave planar orgânica enterrada há eras"],
      catastrophes: ["Um cristal do Reino Distante caiu distorcendo a realidade ao redor", "A mente-colmeia despertou chamando cultistas telepaticamente", "Experimentos psíquicos fundiram carne, rocha e cristal"],
      factions: [
        { name: "Enxame da Colmeia / Aberrações", goal: "Capturar hospedeiros vivos para o tanque de incubação", attitude: "Coordenados telepaticamente" },
        { name: "Prisioneiros Despertos (Gith / Viajantes)", goal: "Destruir o cristal-nexo antes da próxima onda psíquica", attitude: "Aliados ferozes contra a colmeia" },
        { name: "Cultistas do Olho Estrelado", goal: "Oferecer memórias em troca de poder psíquico", attitude: "Fanáticos e alucinados" }
      ],
      hooks: ["Resgatar moradores atraídos em transe para a floresta", "Destruir o nexo aberrante antes que a colmeia se expanda", "Extrair Deep Crystal ou Quitina rara para a Oficina NPC"],
      secrets: ["Destruir os cristais condutores nos andares superiores enfraquece a aura psíquica do chefe", "Quitina e Deep Crystal podem ser colhidos diretamente das paredes e criaturas"],
      roomRoles: [
        { role: "Esfíncter de Entrada", props: ["casulo", "estalagmite"] },
        { role: "Galeria de Casulos", props: ["casulo", "casulo", "fungo"] },
        { role: "Câmara de Incubação", props: ["casulo", "poco", "casulo"] },
        { role: "Nexo Sináptico", props: ["runa_chao", "casulo", "pilar"] },
        { role: "Sala de Memórias", props: ["estatua", "casulo", "bau_prop"] },
        { role: "Duto Digestivo", props: ["poco", "estalagmite"] },
        { role: "Observatório Astral", props: ["runa_chao", "casulo", "mesa"] },
        { role: "Cérebro da Colmeia", props: ["trono", "casulo", "runa_chao", "bau_prop"], boss: true }
      ],
      descs: [
        "Paredes de pedra fundida com quitina violeta pulsam em um ritmo lento semelhante a respiração.",
        "Casulos translúcidos pendem do teto contendo sombras imóveis ou cristais vibrantes.",
        "O chão é levemente elástico e coberto por veios iridescentes que reagem aos passos.",
        "Ângulos impossíveis nas curvas do túnel causam leve vertigem em quem observa por muito tempo."
      ],
      smells: ["Ozônio metálico e fluido orgânico adocicado", "Cheiro ácido penetrante de secreção digestiva", "Ar quente e abafado como o interior de um ser vivo", "Aroma estranho que lembra uma memória de infância"],
      sounds: ["Pulso grave e compassado como um coração gigantesco", "Sussurros telepáticos fragmentados dentro da cabeça", "Estalos úmidos de membranas se abrindo à distância", "Zumbido cristalino agudo que vibra nos dentes"],
      curios: ["Um casulo rachado guarda equipamento intacto de um explorador anterior", "Pequenos olhos sem pálpebra abrem na parede e fecham quando iluminados", "Um fragmento de cristal violeta pulsa em sincronia com o batimento cardíaco", "A gravidade puxa levemente para o lado por dois segundos"],
      investigations: [
        { skill: "Arcanismo", text: "Entende o pulso da colmeia — prevê quando a onda psíquica passará sem afetar o grupo." },
        { skill: "Medicina", text: "Identifica que os prisioneiros nos casulos ainda podem ser despertos com segurança." },
        { skill: "Percepção", text: "Encontra um nervo exposto que, ao ser cortado, silencia o alarme biológico do andar." }
      ],
      lights: ["Penumbra (veios violetas bioluminescentes)", "Escuridão orgânica", "Penumbra (cristais psíquicos)", "Luz Plena (nexo central brilhante)"],
      wanderingEvents: [
        "Sussurro telepático coletivo (TR INT CD 12 ou ouve memórias falsas distraindo por 1 rodada).",
        "Membrana da parede pulsa expelindo névoa ácida leve (TR CON CD 11 ou 1d4 Ácido).",
        "Operários ou aberrações menores cruzam o túnel carregando um casulo brilhante.",
        "Um cristal solto vibra revelando uma imagem mental do chefe no último andar.",
        "Prisioneiro recém-escapado pede socorro sussurrando a rota livre de emboscadas.",
        "Espasmo na colmeia faz pisos estreitos virarem terreno difícil por 1 turno."
      ]
    }
  };

  /* --------------------------------------------------------------------------
     4. FUNÇÕES AUXILIARES DETERMINÍSTICAS (COMPATÍVEIS COM SEED DO MOTOR 7.6)
     -------------------------------------------------------------------------- */
  function pickRng(arr, rngFn) {
    if (!Array.isArray(arr) || !arr.length) return null;
    const r = typeof rngFn === "function" ? rngFn() : Math.random();
    const idx = Math.floor(Math.max(0, Math.min(0.999999, r)) * arr.length);
    return arr[idx] || arr[0];
  }

  function getTheme(themeId) {
    return THEMES[themeId] || THEMES.cripta;
  }

  /**
   * Constrói o Dossiê de Origem & Conflito de Facções (Decisão 9-C).
   */
  function buildOriginDossier(themeId, floorsCount, enableConflict, rngFn) {
    const th = getTheme(themeId);
    const facs = (th.factions || []).slice();
    const mainFac = pickRng(facs, rngFn) || { name: "Ocupantes Misteriosos", goal: "Defender o local", attitude: "Hostil" };

    let rivalFac = null;
    if (enableConflict && facs.length >= 2) {
      const others = facs.filter((f) => f.name !== mainFac.name);
      rivalFac = pickRng(others, rngFn);
    }

    const conflictNote = rivalFac
      ? `Disputa ativa: ${mainFac.name} domina ${floorsCount > 1 ? "os andares profundos" : "o núcleo"} enquanto ${rivalFac.name} tenta avançar pela entrada. Ótima chance de diplomacia, blefe ou fazer um lado atacar o outro!`
      : null;

    return {
      builder: pickRng(th.builders, rngFn) || "Construtores antigos",
      catastrophe: pickRng(th.catastrophes, rngFn) || "Abandonado após tragédia esquecida",
      mainFaction: mainFac,
      rivalFaction: rivalFac,
      conflictNote,
      hook: pickRng(th.hooks, rngFn) || "Explorar e recuperar relíquias perdidas",
      secret: pickRng(th.secrets, rngFn) || "Há passagens ocultas ligando câmaras-chave"
    };
  }

  /**
   * Gera os 5 Detalhes Sensoriais & Gancho de Investigação com CD (Decisão 3-C).
   */
  function buildRoomSensory(themeId, tierNum, rngFn) {
    const th = getTheme(themeId);
    const tObj = TIERS[Math.max(0, Math.min(3, (parseInt(tierNum, 10) || 1) - 1))] || TIERS[0];
    const inv = pickRng(th.investigations, rngFn) || { skill: "Investigação", text: "Há detalhes incomuns que revelam pistas sobre a sala adiante." };
    return {
      light: pickRng(th.lights, rngFn) || "Penumbra",
      smell: pickRng(th.smells, rngFn) || "Ar úmido e antigo",
      sound: pickRng(th.sounds, rngFn) || "Silêncio pesado",
      curio: pickRng(th.curios, rngFn) || "Marcas antigas de passagem nas paredes",
      investigation: {
        skill: inv.skill,
        dc: tObj.baseDC,
        text: inv.text
      }
    };
  }

  /**
   * Gera a Tabela de 6 Encontros Errantes & Eventos exclusiva da Dungeon (Decisão 10-C).
   */
  function buildWanderingTable(themeId, rngFn) {
    const th = getTheme(themeId);
    const base = (th.wanderingEvents || []).slice();
    return base.slice(0, 6).map((txt, idx) => ({
      roll: idx + 1,
      text: txt
    }));
  }

  /**
   * Retorna os Props táticos de uma sala conforme seu papel narrativo.
   */
  function getPropsForRole(themeId, roleObj) {
    const ids = (roleObj && Array.isArray(roleObj.props) && roleObj.props.length)
      ? roleObj.props
      : ["pilar", "braseiro"];
    return ids.map((pid) => PROP_CATALOG[pid]).filter(Boolean);
  }

  /* --------------------------------------------------------------------------
     5. EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_DUNGEON_TEMAS`)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_DUNGEON_TEMAS = {
    VERSION: "7.0.0",
    SIZES,
    DENSITIES,
    CORRIDOR_WIDTHS,
    VISUAL_STYLES,
    VERTICAL_MODES,
    TRANSITION_TYPES,
    DOOR_TYPES,
    ROOM_STATUSES,
    LOCATIONS_LIST,
    TIERS,
    PROP_CATALOG,
    THEMES,
    getTheme,
    buildOriginDossier,
    buildRoomSensory,
    buildWanderingTable,
    getPropsForRole
  };
})(window);
