/* ============================================================================
   LIVRO DA ALMA v8.1.0 — LOTE 3, ENTREGA 3.2: MOTOR DE RETRATOS SEMÂNTICOS
   HiDPI 256×256 + 180 ARQUÉTIPOS + ACABAMENTO DE BESTIÁRIO TÁTIL (CAMINHO C)
   Arquivo: js/core/creature-art-engine.js
   Exportação Global: window.LIVRO_ALMA_CREATURE_ART
   Dependências (plugáveis, carregadas depois):
     - js/core/material-engine.js (LIVRO_ALMA_MATERIALS — gouache/metal/stone/wood)
     - js/core/art-packs/creatures-pack1-mamiferos.js         (+20)
     - js/core/art-packs/creatures-pack2-repteis-aves-dinos.js(+20)
     - js/core/art-packs/creatures-pack3-marinhos-insetos.js  (+20)
     - js/core/art-packs/creatures-pack4-humanoides-povos.js  (+20)
     - js/core/art-packs/creatures-pack5-npcs-papeis.js       (+20)
     - js/core/art-packs/creatures-pack6-dragoes-gigantes-monstros.js (+20)
     - js/core/art-packs/creatures-pack7-mortos-vivos-corruptores.js  (+20)
     - js/core/art-packs/creatures-pack8-extraplanares-constructos.js (+20)
   ============================================================================ */

(function (global) {
  "use strict";

  const BASE_SIZE = 128;
  const RENDER_SIZE = 256;
  const MAX_CACHE_ENTRIES = 2400;
  const portraitCache = new Map();
  const loadedPacks = [];
  const ARCHETYPES = {};
  const ARCHETYPE_LABELS = {
    dragon:            "Dragão",
    beholder:          "Observador",
    mindflayer:        "Devorador de Mentes",
    lich_skull:        "Lich / Crânio",
    vampire_ghost:     "Vampiro / Espectro",
    fiend_demon:       "Corruptor / Demônio",
    celestial:         "Celestial",
    construct:         "Constructo",
    elemental:         "Elemental",
    fey:               "Fada",
    giant:             "Gigante",
    arachnid_insect:   "Aracnídeo / Inseto",
    serpent_hydra:     "Serpente / Hidra",
    avian_griffon:     "Ave / Grifo",
    beast_canine:      "Besta Canídea",
    beast_feline_bear: "Besta Felina / Urso",
    ooze:              "Limo",
    plant:             "Planta",
    humanoid:          "Humanoide",
    monstrosity:       "Monstruosidade"
  };

  function getMaterials() {
    return global.LIVRO_ALMA_MATERIALS || null;
  }

  /* --------------------------------------------------------------------------
     1. PALETAS POR TIPO DE CRIATURA (14 TIPOS 5.5e), ND, CORES & ELEMENTOS
     -------------------------------------------------------------------------- */
  const TYPE_STYLES = {
    aberracao:      { border: "#7e22ce", bg0: "#241136", bg1: "#0e0617", skin: "#6b46c1", eye: "#fde047", accent: "#c084fc" },
    besta:          { border: "#8c5a2b", bg0: "#362516", bg1: "#181009", skin: "#8b5a2b", eye: "#facc15", accent: "#d4a443" },
    celestial:      { border: "#eab308", bg0: "#3d2f12", bg1: "#1a1306", skin: "#f5e6c8", eye: "#fef08a", accent: "#facc15" },
    constructo:     { border: "#64748b", bg0: "#262f3b", bg1: "#11161d", skin: "#7c8a99", eye: "#38bdf8", accent: "#d4a443" },
    corruptor:      { border: "#b91c1c", bg0: "#361114", bg1: "#140507", skin: "#991b1b", eye: "#fde047", accent: "#f97316" },
    dragao:         { border: "#c2410c", bg0: "#36190d", bg1: "#160904", skin: "#b91c1c", eye: "#fde047", accent: "#f59e0b" },
    elemental:      { border: "#0284c7", bg0: "#10283b", bg1: "#07121c", skin: "#0ea5e9", eye: "#fef9c3", accent: "#7dd3fc" },
    fada:           { border: "#db2777", bg0: "#2f122b", bg1: "#140713", skin: "#be185d", eye: "#a7f3d0", accent: "#f472b6" },
    gigante:        { border: "#475569", bg0: "#262c34", bg1: "#101419", skin: "#64748b", eye: "#e2e8f0", accent: "#94a3b8" },
    humanoide:      { border: "#9a7b4f", bg0: "#33261b", bg1: "#16100b", skin: "#c69c72", eye: "#fef3c7", accent: "#c6923a" },
    limo:           { border: "#65a30d", bg0: "#1b2e10", bg1: "#0a1405", skin: "#84cc16", eye: "#fef9c3", accent: "#bef264" },
    monstruosidade: { border: "#9f1239", bg0: "#331420", bg1: "#15070d", skin: "#7c3f58", eye: "#facc15", accent: "#fb7185" },
    morto_vivo:     { border: "#6d28d9", bg0: "#1e162e", bg1: "#0b0812", skin: "#b8c0cc", eye: "#34d399", accent: "#a78bfa" },
    planta:         { border: "#15803d", bg0: "#132c19", bg1: "#07140a", skin: "#2f855a", eye: "#fde047", accent: "#86efac" }
  };

  const CREATURE_COLOR_HINTS = [
    { rx: /\b(vermelh|rubr|carmesim|escarlat|fogo|chama|magma|brasa|sangue|infernal|rubi|red|crimson|fire|flame)/, skin: "#b91c1c", accent: "#f97316", eye: "#fef08a" },
    { rx: /\b(azul|safir|eletric|relamp|tempest|marinh|agua|gelo|gelid|glaci|frio|blue|frost|ice|storm)/,          skin: "#1d4ed8", accent: "#38bdf8", eye: "#e0f2fe" },
    { rx: /\b(branc|neve|geada|prata|pratead|platina|marfim|osso|albin|polar|celest|white|silver|snow|bone)/,       skin: "#cbd5e1", accent: "#93c5fd", eye: "#38bdf8" },
    { rx: /\b(negr|pret|sombr|sombri|obsidian|noturn|trevas|abissal|ebano|drow|pantera|black|shadow|dark)/,         skin: "#2d323e", accent: "#a855f7", eye: "#f43f5e" },
    { rx: /\b(verd|esmerald|venen|acido|pantano|florest|musgo|goblin|orc|troll|limo|green|acid|poison)/,            skin: "#2f855a", accent: "#84cc16", eye: "#fde047" },
    { rx: /\b(ouro|dourad|latao|bronze|cobre|ambar|solar|areia|deserto|leao|gold|brass|bronze|copper|sand)/,      skin: "#c6923a", accent: "#fde047", eye: "#fef9c3" },
    { rx: /\b(purpur|rox|violet|ametist|psiquic|astral|mente|devorador|verme purpura|purple|violet|psychic)/,       skin: "#7e22ce", accent: "#e879f9", eye: "#fef08a" },
    { rx: /\b(pedra|rocha|terra|barro|argila|ferro|aco|gargula|cinz|cinzent|stone|iron|steel|gray|grey|clay)/,      skin: "#6b7280", accent: "#94a3b8", eye: "#fbbf24" },
    { rx: /\b(castanh|marrom|pardo|terra|couro|madeira|brown|tawny|russet)/,                                         skin: "#8b5a2b", accent: "#d4a443", eye: "#fde047" },
    { rx: /\b(laranj|ferrug|rust|orange|ochre|ocre)/,                                                                skin: "#c2410c", accent: "#fb923c", eye: "#fef08a" }
  ];

  const ELEMENT_AURAS = {
    fire:      { main: "#ea580c", hi: "#fde047", glow: "rgba(234,88,12,0.5)" },
    frost:     { main: "#0284c7", hi: "#bae6fd", glow: "rgba(56,189,248,0.5)" },
    lightning: { main: "#eab308", hi: "#fef9c3", glow: "rgba(250,204,21,0.52)" },
    poison:    { main: "#16a34a", hi: "#bbf7d0", glow: "rgba(34,197,94,0.48)" },
    necrotic:  { main: "#7e22ce", hi: "#e9d5ff", glow: "rgba(147,51,234,0.52)" },
    radiant:   { main: "#f59e0b", hi: "#fef3c7", glow: "rgba(251,191,36,0.56)" },
    psychic:   { main: "#db2777", hi: "#fbcfe8", glow: "rgba(219,39,119,0.5)" },
    acid:      { main: "#65a30d", hi: "#d9f99d", glow: "rgba(132,204,22,0.5)" }
  };

  /* --------------------------------------------------------------------------
     2. NORMALIZAÇÃO, HASH, CORES & ROTEADOR SEMÂNTICO PARA 180 ARQUÉTIPOS
     -------------------------------------------------------------------------- */
  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function hashFnv1a(str) {
    const s = String(str || "creature_alma");
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makeRng(seedU32) {
    let a = (seedU32 >>> 0) || 0x9e3779b9;
    return function next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const clean = String(hex || "#7c8a99").replace("#", "").trim();
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "8").slice(0, 6);
    const n = parseInt(full, 16);
    if (!Number.isFinite(n)) return { r: 124, g: 138, b: 153 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function shadeHex(hex, factor) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const adj = (v) => factor >= 0 ? clamp(v + (255 - v) * factor) : clamp(v * (1 + factor));
    return `rgb(${adj(r)}, ${adj(g)}, ${adj(b)})`;
  }

  function tintHex(hexA, hexB, ratio) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const t = Math.max(0, Math.min(1, Number(ratio) || 0));
    const mix = (x, y) => Math.round(x + (y - x) * t);
    return `rgb(${mix(a.r, b.r)}, ${mix(a.g, b.g)}, ${mix(a.b, b.b)})`;
  }

  function parseCrNum(cr) {
    const s = String(cr == null ? "0" : cr).trim();
    if (s === "1/8") return 0.125;
    if (s === "1/4") return 0.25;
    if (s === "1/2") return 0.5;
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : 0;
  }

  function normalizeTypeKey(rawType) {
    const t = norm(rawType || "");
    if (t.includes("aberrac")) return "aberracao";
    if (t.includes("celest")) return "celestial";
    if (t.includes("construct")) return "constructo";
    if (t.includes("corrupt") || t.includes("demon") || t.includes("diab") || t.includes("fiend")) return "corruptor";
    if (t.includes("drag")) return "dragao";
    if (t.includes("element")) return "elemental";
    if (t.includes("fada") || t.includes("fey")) return "fada";
    if (t.includes("gigant")) return "gigante";
    if (t.includes("humanoid")) return "humanoide";
    if (t.includes("limo") || t.includes("ooze")) return "limo";
    if (t.includes("morto") || t.includes("undead")) return "morto_vivo";
    if (t.includes("planta") || t.includes("plant")) return "planta";
    if (t.includes("monstruos")) return "monstruosidade";
    if (t.includes("besta") || t.includes("beast")) return "besta";
    return "monstruosidade";
  }

  function preferArch(key, fallback) {
    return ARCHETYPES[key] ? key : (ARCHETYPES[fallback] ? fallback : "monstrosity");
  }

  function resolveArchetype(monster) {
    const m = monster || {};
    if (m.artArchetype && ARCHETYPES[m.artArchetype]) return m.artArchetype;
    const nm = norm(`${m.name || ""} ${m.en || ""} ${m.subType || ""} ${m.tag || ""}`);
    const typeKey = normalizeTypeKey(m.type);

    // --- PACK 8: EXTRAPLANARES, CONSTRUCTOS, ABERRACOES, LIMOS, PLANTAS, FADAS, CELESTIAIS ---
    if (/\b(observador|beholder|tirano da morte|olho tirano|espectador|gauth|death kiss|death tyrant)\b/.test(nm)) return "beholder";
    if (/\b(devorador de intelecto|intellect devourer|cerebro ancestral|elder brain)\b/.test(nm)) return preferArch("intellect_elder_brain", "mindflayer");
    if (/\b(devorador de mentes|illithid|mind flayer|alhoon|ulitharid)\b/.test(nm)) return "mindflayer";
    if (/\b(abolete|aboleth)\b/.test(nm)) return preferArch("aboleth_eldritch", "mindflayer");
    if (/\b(nothic|abocanhador|gibbering|grell|grick|destrachan|chuul-mente|otyugh)\b/.test(nm)) return preferArch("nothic_gibbering_grell", "monstrosity");
    if (/\b(cria estelar|star spawn|caos aberrante|sladdi|kaorti|yog)\b/.test(nm)) return preferArch("star_spawn_aberration", "mindflayer");
    if (/\b(cubo gelatinoso|gelatinous cube|pudim negro|black pudding|geleia ocre|ochre jelly|oblex|gray ooze|limo cinzento)\b/.test(nm)) return preferArch("gelatinous_cube_pudding", "ooze");
    if (/\b(miconide|myconid|fungo|cogumelo|violet fungus|shrieker|gas spore|campestri|vegepygmy)\b/.test(nm)) return preferArch("myconid_fungus", "plant");
    if (/\b(ente\b|treant|monte errante|shambling mound|blight|galho maligno|planta carnivora|vinha assassina|awakened tree|awakened shrub|kelpie|corpo-planta|mycon)\b/.test(nm)) return preferArch("shambling_blight_treant", "plant");
    if (/\b(pixie|sprite|driade|dryad|ninfa|nymph|silfo|sylph|quickling|boggle|redcap|fada|fairy|eladrin menor)\b/.test(nm)) return preferArch("pixie_sprite_dryad", "fey");
    if (/\b(anjo|angel|solar|planetar|deva|serafim|querubim|valquiria|empyrean|arcanjo|celestial alado)\b/.test(nm)) return preferArch("angel_solar_deva", "celestial");
    if (/\b(efreeti|elemental do fogo|elemental de fogo|fire elemental|magmin|azer)\b/.test(nm)) return preferArch("elem_fire_efreeti", "elemental");
    if (/\b(marid|elemental da agua|elemental de agua|water elemental|water weird|estranho da agua)\b/.test(nm)) return preferArch("elem_water_marid", "elemental");
    if (/\b(djinn|elemental do ar|elemental de ar|air elemental|invisible stalker|cacador invisivel)\b/.test(nm)) return preferArch("elem_air_djinn", "elemental");
    if (/\b(dao\b|xorn|galeb duhr|elemental da terra|elemental de terra|earth elemental|mud elemental)\b/.test(nm)) return preferArch("elem_earth_dao", "elemental");
    if (/\b(mephit|fogo-fatuo|will-o'-wisp|will o wisp|centelha)\b/.test(nm)) return preferArch("mephit_wisp", "elemental");
    if (/\b(golem de pedra|stone golem|golem de barro|clay golem|golem de cristal|golem de argila|colosso de pedra)\b/.test(nm)) return preferArch("golem_stone_clay", "construct");
    if (/\b(golem de ferro|iron golem|golem de carne|flesh golem|golem de bronze|shield guardian|guardiao de escudo|golem)\b/.test(nm)) return preferArch("golem_iron_flesh", "construct");
    if (/\b(armadura animada|animated armor|horror de elmo|helmed horror|espada voadora|flying sword|rug of smothering|tapete sufocante)\b/.test(nm)) return preferArch("animated_armor_sword", "construct");
    if (/\b(modron|monodrone|duodrone|tridrone|quadrone|pentadrone|marut|inevitavel|inevitable|automato|clockwork|relojoeiro)\b/.test(nm)) return preferArch("modron_marut", "construct");
    if (/\b(gargula|gargoyle|estatua viva|living statue|cariatide)\b/.test(nm)) return preferArch("gargoyle_statue", "construct");
    if (/\b(espantalho|scarecrow|homunculo|homunculus|boneco|marionete|efigie)\b/.test(nm)) return preferArch("scarecrow_homunculus", "construct");

    // --- PACK 7: MORTOS-VIVOS & CORRUPTORES ---
    if (/\b(cranio flamejante|flameskull|demilich|caveira voadora|cranio)\b/.test(nm)) return preferArch("flameskull_demilich", "lich_skull");
    if (/\b(garra ossea|boneclaw|mao rastejante|crawling claw)\b/.test(nm)) return preferArch("crawling_claw_boneclaw", "lich_skull");
    if (/\b(mumia|mummy)\b/.test(nm)) return preferArch("mummy_lord", "lich_skull");
    if (/\b(esqueleto|skeleton|esqueleto guerreiro|skeletal)\b/.test(nm)) return preferArch("skeleton_warrior", "lich_skull");
    if (/\b(zumbi|zombie|carnical|ghoul|ghast|livido|cadaver|afogado)\b/.test(nm)) return preferArch("zombie_ghoul", "vampire_ghost");
    if (/\b(fantasma|ghost|banshee|poltergeist|dama branca)\b/.test(nm)) return preferArch("ghost_banshee", "vampire_ghost");
    if (/\b(espectro|wraith|specter|sombra|shadow\b|wight|inumano|tumular|ceifador)\b/.test(nm) && !/\b(demonio das sombras|shadow demon|mastim)\b/.test(nm)) return preferArch("wraith_specter_wight", "vampire_ghost");
    if (/\b(revena|revenant|bodak|atropal|spawn of kyuss)\b/.test(nm)) return preferArch("revenant_bodak", "vampire_ghost");
    if (/\b(cavaleiro da morte|death knight|guarda negro|blackguard|paladino caido)\b/.test(nm)) return preferArch("npc_death_knight", "lich_skull");
    if (/\b(vampiro|vampire|nosferatu|strahd|cria vampirica)\b/.test(nm)) return preferArch("npc_vampire_lord", "vampire_ghost");
    if (/\b(cao infernal|hell hound|cerbero|cerberus|mastim das sombras|shadow mastiff)\b/.test(nm)) return preferArch("hellhound_cerberus", "beast_canine");
    if (/\b(rakshasa)\b/.test(nm)) return preferArch("rakshasa_fiend", "fiend_demon");
    if (/\b(dem[oô]nio das sombras|shadow demon|babau|rutterkin)\b/.test(nm)) return preferArch("shadow_demon", "fiend_demon");
    if (/\b(balor|arquidiabo|archdevil|pit fiend|diabo das fossas|asmodeus|orcus|demogorgon|baphomet|mephistopheles|zariel|baalzebul)\b/.test(nm)) return preferArch("balor_archdevil", "fiend_demon");
    if (/\b(balgura|barlgura|hezrou|goristro|nalfeshnee)\b/.test(nm)) return preferArch("balgura_hezrou", "fiend_demon");
    if (/\b(vrock|chasme)\b/.test(nm)) return preferArch("vrock_chasme", "fiend_demon");
    if (/\b(marilith|glabrezu|bebilith)\b/.test(nm)) return preferArch("marilith_glabrezu", "fiend_demon");
    if (/\b(sucub|succub|incub|erinia|erinyes|furia infernal)\b/.test(nm)) return preferArch("succubus_erinyes", "fiend_demon");
    if (/\b(diabrete|imp\b|quasit|lemure|manes|dretch|nupperibo)\b/.test(nm)) return preferArch("imp_quasit_lemure", "fiend_demon");
    if (/\b(diabo dos chifres|horned devil|diabo de gelo|ice devil|diabo das correntes|chain devil|kyton|barbazu|bearded devil)\b/.test(nm)) return preferArch("horned_ice_chain_devil", "fiend_demon");
    if (/\b(diabo dos ossos|bone devil|osyluth|diabo farpado|barbed devil|hamatula|spined devil)\b/.test(nm)) return preferArch("bone_barbed_devil", "fiend_demon");
    if (/\b(yugoloth|arcanaloth|mezzoloth|nycaloth|ultroloth|canoloth|merrenoloth|hydroloth)\b/.test(nm)) return preferArch("yugoloth_arcanaloth", "fiend_demon");

    // --- PACK 6: DRAGÕES, GIGANTES & MONSTROS CLÁSSICOS ---
    if (/\b(dracolich|dragao esqueletico|dragao zumbi|hollow dragon)\b/.test(nm)) return preferArch("dracolich_bone", "dragon");
    if (/\b(tartaruga-dragao|dragon turtle)\b/.test(nm)) return preferArch("turtle_tortoise", "dragon");
    if (/\b(wyvern|drake|pseudodragao|pseudodragon|faerie dragon|dragao-fada|serpe alada)\b/.test(nm)) return preferArch("wyvern_drake", "dragon");
    if (/\b(dragao oriental|ki-rin|kirin|lung dragon|bahamut|dragao astral|moonstone|solar dragon)\b/.test(nm)) return preferArch("dragon_oriental_kirin", "dragon");
    if (/\b(dragao (dourad|pratead|bronz|latao|cobre|platina|gold|silver|bronze|brass|copper|metalic))\b/.test(nm)) return preferArch("dragon_metallic", "dragon");
    if (/\b(dragao|dragon|wyrm|tiamat|dracon)\b/.test(nm) && !/\b(draconato|dragonborn)\b/.test(nm)) return preferArch("dragon_chromatic", "dragon");
    if (/\b(coruja-urso|owlbear)\b/.test(nm)) return preferArch("owlbear", "beast_feline_bear");
    if (/\b(medusa|gorgona|gorgon\b|maedar)\b/.test(nm)) return preferArch("medusa_gorgon", "serpent_hydra");
    if (/\b(manticora|manticore|quimera|chimera)\b/.test(nm)) return preferArch("manticore_chimera", "monstrosity");
    if (/\b(esfinge|sphinx|lamia)\b/.test(nm)) return preferArch("sphinx_lamia", "beast_feline_bear");
    if (/\b(mimico|mimic)\b/.test(nm)) return preferArch("mimic_chest", "monstrosity");
    if (/\b(tarrasque|colosso|tita bestial)\b/.test(nm)) return preferArch("tarrasque_colossus", "monstrosity");
    if (/\b(bulette|tubarao-da-terra|landshark)\b/.test(nm)) return preferArch("bulette_landshark", "monstrosity");
    if (/\b(umber hulk|horror de gancho|hook horror)\b/.test(nm)) return preferArch("umber_hulk_hook", "monstrosity");
    if (/\b(roper|manto negro|cloaker|piercer|trapper|darkmantle)\b/.test(nm)) return preferArch("roper_cloaker", "monstrosity");
    if (/\b(hidra|hydra|pirohidra|criohidra)\b/.test(nm)) return preferArch("hydra_multihead", "serpent_hydra");
    if (/\b(ogro|ogre|ettin|oni|merrow)\b/.test(nm)) return preferArch("ogre_ettin_oni", "giant");
    if (/\b(troll)\b/.test(nm)) return preferArch("troll_beast", "giant");
    if (/\b(ciclope|cyclops|fomoriano|fomorian)\b/.test(nm)) return preferArch("cyclops_fomorian", "giant");
    if (/\b(yeti|wendigo|pe-grande|sasquatch)\b/.test(nm)) return preferArch("yeti_wendigo", "giant");
    if (/\b(gigante|giant|tita|titan)\b/.test(nm)) return preferArch("giant_elemental_kin", "giant");

    // --- PACK 3: MARINHOS, ANFÍBIOS & INSETOS ---
    if (/\b(verme purpura|purple worm|neothelid|verme gigante|minhoca|worm)\b/.test(nm)) return preferArch("purple_worm", "serpent_hydra");
    if (/\b(monstro ferrugem|rust monster)\b/.test(nm)) return preferArch("rust_monster", "arachnid_insect");
    if (/\b(drider|ettercap|aranha de fase|phase spider)\b/.test(nm)) return preferArch("drider_ettercap", "arachnid_insect");
    if (/\b(centopeia|centipede|verme da carcaca|carrion crawler|remorhaz|lacraia|milipede)\b/.test(nm)) return preferArch("centipede_remorhaz", "arachnid_insect");
    if (/\b(escorpiao|scorpion|lacrau)\b/.test(nm)) return preferArch("scorpion_arach", "arachnid_insect");
    if (/\b(aranha|spider|tarantula)\b/.test(nm)) return "arachnid_insect";
    if (/\b(caracol|snail|lesma|slug|flail snail|molusco|ostra)\b/.test(nm)) return preferArch("flail_snail", "ooze");
    if (/\b(besouro|beetle|escaravelho|scarab|ankheg|joaninha|fire beetle)\b/.test(nm)) return preferArch("beetle_ankheg", "arachnid_insect");
    if (/\b(vespa|wasp|abelha|bee|marimbondo|zangao|hornet)\b/.test(nm)) return preferArch("wasp_bee", "arachnid_insect");
    if (/\b(louva-a-deus|mantis|thri-kreen)\b/.test(nm)) return preferArch("mantis_thrikreen", "arachnid_insect");
    if (/\b(formiga|ant\b|cupim|kruthik|termite)\b/.test(nm)) return preferArch("ant_kruthik", "arachnid_insect");
    if (/\b(mariposa|moth|borboleta|butterfly|libelula|dragonfly|gafanhoto|grilo|mosca|mosquito|cigarra|enxame de insetos|swarm of insects)\b/.test(nm)) return preferArch("moth_dragonfly", "arachnid_insect");
    if (/\b(tubarao|shark|megalodonte|cacao)\b/.test(nm)) return preferArch("shark_megalodon", "monstrosity");
    if (/\b(baleia|whale|orca|cachalote|leviata|leviathan)\b/.test(nm)) return preferArch("whale_leviathan", "monstrosity");
    if (/\b(polvo|octopus|lula|squid|kraken|sepias)\b/.test(nm)) return preferArch("octopus_kraken", "mindflayer");
    if (/\b(agua-viva|jellyfish|flumph|caravela)\b/.test(nm)) return preferArch("jellyfish_flumph", "ooze");
    if (/\b(caranguejo|crab|lagosta|lobster|siri|chuul|lagostim)\b/.test(nm)) return preferArch("crab_chuul", "arachnid_insect");
    if (/\b(cavalo-marinho|seahorse|narval|narwhal|morsa|walrus|foca|seal|leao-marinho|peixe-boi)\b/.test(nm)) return preferArch("seahorse_narwhal_walrus", "beast_feline_bear");
    if (/\b(enguia|eel|arraia|raia|ray\b|manta|peixe|fish|piranha|salmao|bagre|quipper|baiacu)\b/.test(nm)) return preferArch("eel_ray_fish", "serpent_hydra");
    if (/\b(sereia|mermaid|tritao|triton|merfolk|nereida)\b/.test(nm)) return preferArch("merfolk_triton", "humanoid");
    if (/\b(sahuagin|kuo-toa|homem-peixe|locathah|deep one)\b/.test(nm)) return preferArch("sahuagin_kuotoa", "monstrosity");

    // --- PACK 2: RÉPTEIS, ANFÍBIOS, AVES & DINOSSAUROS ---
    if (/\b(tiranossauro|t-rex|tyrannosaurus|alossauro|allosaurus|espinossauro|carnossauro)\b/.test(nm)) return preferArch("trex_dino", "serpent_hydra");
    if (/\b(velociraptor|deinonychus|raptor)\b/.test(nm)) return preferArch("velociraptor_dino", "serpent_hydra");
    if (/\b(triceratops|estegossauro|stegosaurus|anquilossauro|ankylosaurus|paquicefalossauro)\b/.test(nm)) return preferArch("triceratops_ankylo", "monstrosity");
    if (/\b(brontossauro|brontosaurus|braquiossauro|diplodoco|hadrossauro)\b/.test(nm)) return preferArch("brontosaurus_dino", "serpent_hydra");
    if (/\b(pteranodonte|pteranodon|quetzalcoatlus|pterodactilo|dimorfodonte)\b/.test(nm)) return preferArch("pteranodon_dino", "avian_griffon");
    if (/\b(plesiossauro|plesiosaurus|mosassauro|ictiossauro)\b/.test(nm)) return preferArch("plesiosaurus_dino", "serpent_hydra");
    if (/\b(crocodilo|crocodile|jacare|alligator|gavial|caimao)\b/.test(nm)) return preferArch("crocodile_alligator", "serpent_hydra");
    if (/\b(tartaruga|turtle|tortoise|cagado|snapper)\b/.test(nm)) return preferArch("turtle_tortoise", "serpent_hydra");
    if (/\b(basilisco|basilisk|lagarto|lizard|iguana|camaleao|chameleon|komodo|monitor lizard)\b/.test(nm)) return preferArch("lizard_basilisk", "serpent_hydra");
    if (/\b(couatl|serpente emplumada|feathered serpent|amphiptere)\b/.test(nm)) return preferArch("couatl_feathered", "serpent_hydra");
    if (/\b(naja|cobra|vibora|viper|cascavel|piton|python|constritora|serpente|snake|asp|mamba)\b/.test(nm)) return preferArch("cobra_viper", "serpent_hydra");
    if (/\b(sapo|toad|ra\b|frog|bullywug|slaad|grung)\b/.test(nm)) return preferArch("frog_toad_slaad", "monstrosity");
    if (/\b(salamandra|salamander|axolote|axolotl|tritao anf|newt|lagartixa|gecko)\b/.test(nm)) return preferArch("salamander_axolotl", "serpent_hydra");
    if (/\b(hipogrifo|hippogriff|grifo|griffon)\b/.test(nm)) return preferArch("hippogriff_griffon", "avian_griffon");
    if (/\b(fenix|phoenix|passaro trovao|thunderbird|roc de fogo)\b/.test(nm)) return preferArch("phoenix_thunderbird", "avian_griffon");
    if (/\b(cocatriz|cockatrice|bico-de-machado|axe beak|avestruz|emu|casuar|galinha|galo|pato|cisne|peru)\b/.test(nm)) return preferArch("cockatrice_axebeak", "avian_griffon");
    if (/\b(coruja|owl\b|mocho|suindara)\b/.test(nm) && !/\b(owlbear|coruja-urso)\b/.test(nm)) return preferArch("owl_bird", "avian_griffon");
    if (/\b(corvo|raven|crow|gralha|pega)\b/.test(nm) && !/\b(kenku)\b/.test(nm)) return preferArch("raven_crow", "avian_griffon");
    if (/\b(abutre|vulture|harpia|harpy|peryton|urubu|condor)\b/.test(nm)) return preferArch("vulture_harpy_peryton", "avian_griffon");
    if (/\b(aguia|eagle|falcao|falcon|hawk|gaviao|roc\b|ave\b|passaro|bird|gaivota|pelicano|cegonha|papagaio|arara|pombo)\b/.test(nm)) return preferArch("eagle_hawk_roc", "avian_griffon");

    // --- PACK 1: MAMÍFEROS DIFERENCIADOS ---
    if (/\b(rato|rat\b|camundongo|mouse|ratazana|gerbil|hamster|chinchila|lemingue|craniorato|cranium rat)\b/.test(nm) && !/\b(homem-rato|wererat)\b/.test(nm)) return preferArch("rat_mouse", "beast_canine");
    if (/\b(suricato|meerkat|doninha|weasel|furao|ferret|marta|lontra|otter|quati|mangusto|mongoose|guaxinim|raccoon|gamb[aá]|skunk|mink)\b/.test(nm)) return preferArch("meerkat_weasel", "beast_canine");
    if (/\b(texugo|badger|carcaju|wolverine)\b/.test(nm)) return preferArch("badger_wolverine", "beast_feline_bear");
    if (/\b(esquilo|squirrel|coelho|rabbit|lebre|hare|capivara|marmota|castor|beaver|paca|cutia|porquinho)\b/.test(nm)) return preferArch("squirrel_rabbit", "beast_canine");
    if (/\b(morcego|bat\b|stirge|chupa-cabra)\b/.test(nm)) return preferArch("bat_stirge", "avian_griffon");
    if (/\b(unicornio|unicorn|pegaso|pegasus|alicornio)\b/.test(nm)) return preferArch("unicorn_pegasus", "celestial");
    if (/\b(cavalo|horse|ponei|pony|mula|mule|burro|donkey|pesadelo|nightmare|warhorse|destrier|corcel|egua|potro)\b/.test(nm)) return preferArch("horse_nightmare", "beast_feline_bear");
    if (/\b(cervo|deer|alce|elk|moose|rena|reindeer|gazela|antilope|corca|veado)\b/.test(nm)) return preferArch("deer_elk", "beast_feline_bear");
    if (/\b(cabra|goat|carneiro|ram|bode|ibex|ovelha|sheep|cordeiro|lamb)\b/.test(nm)) return preferArch("goat_ram", "beast_feline_bear");
    if (/\b(javali|boar|porco|pig|warthog|suino|pecari)\b/.test(nm)) return preferArch("boar_warthog", "beast_feline_bear");
    if (/\b(touro|bull|bisao|bison|bufalo|buffalo|vaca|cow|boi|ox\b|auroque|iaque|yak)\b/.test(nm)) return preferArch("bull_bison", "beast_feline_bear");
    if (/\b(elefante|elephant|mamute|mammoth|mastodonte|olifante)\b/.test(nm)) return preferArch("elephant_mammoth", "beast_feline_bear");
    if (/\b(rinoceronte|rhinoceros|rhino|hipopotamo|hippopotamus|hippo|anta|tapir)\b/.test(nm)) return preferArch("rhino_hippo", "beast_feline_bear");
    if (/\b(tatu|armadillo|toupeira|mole\b|porco-espinho|porcupine|ourico|hedgehog|pangolim|ornitorrinco|tamandua|preguica)\b/.test(nm)) return preferArch("armadillo_mole_porcupine", "beast_canine");
    if (/\b(camelo|camel|dromedario|lhama|llama|alpaca|girafa|giraffe)\b/.test(nm)) return preferArch("camel_llama", "beast_feline_bear");
    if (/\b(gorila|gorilla|macaco|monkey|babuino|baboon|chimpanze|orangotango|girallon|ape\b|simio)\b/.test(nm)) return preferArch("ape_gorilla", "beast_feline_bear");
    if (/\b(hiena|hyena|chacal|jackal|raposa|fox|coiote|coyote|dholes|lobo-guara)\b/.test(nm)) return preferArch("hyena_jackal_fox", "beast_canine");
    if (/\b(lobo|wolf|cao|dog|hound|worg|mastim|mastiff|feral dog)\b/.test(nm) && !/\b(lobisomem|werewolf|gnoll)\b/.test(nm)) return "beast_canine";
    if (/\b(urso|bear)\b/.test(nm) && !/\b(bugurso|bugbear|owlbear|coruja-urso|homem-urso|werebear)\b/.test(nm)) return preferArch("bear_dedicated", "beast_feline_bear");
    if (/\b(pantera|panther|gato|cat\b|lince|lynx|jaguar|puma|leopardo|leopard|guepardo|fera deslocadora|displacer|jaguatirica)\b/.test(nm)) return preferArch("panther_cat", "beast_feline_bear");
    if (/\b(leao|lion|tigre|tiger|dentes-de-sabre|saber-tooth)\b/.test(nm) && !/\b(leonino|leonin|rakshasa|mant[ií]cora)\b/.test(nm)) return preferArch("lion_tiger", "beast_feline_bear");

    // --- PACK 4 & 5: POVOS HUMANOIDES, LICANTROPOS & PAPÉIS DE NPC ---
    if (/\b(lobisomem|werewolf|licantropo|lycanthrope|homem-urso|werebear|homem-tigre|weretiger|homem-javali|wereboar|homem-rato|wererat)\b/.test(nm)) return preferArch("npc_werewolf_lycan", "beast_canine");
    if (/\b(bruxa|megera|hag\b|feiticeria pantano|sea hag|green hag|night hag|annis hag|bheur hag)\b/.test(nm)) return preferArch("npc_hag_witch", "fey");
    if (/\b(goblin|nilbog|verdan)\b/.test(nm) && !/\bhobgoblin\b/.test(nm)) return preferArch("goblin_imp", "humanoid");
    if (/\b(kobold|urd\b)\b/.test(nm)) return preferArch("kobold_drakekin", "dragon");
    if (/\b(hobgoblin)\b/.test(nm)) return preferArch("hobgoblin_soldier", "humanoid");
    if (/\b(orc\b|orog|meio-orc|half-orc|tanarukk)\b/.test(nm)) return preferArch("orc_orog", "humanoid");
    if (/\b(bugurso|bugbear)\b/.test(nm)) return preferArch("bugbear_brute", "humanoid");
    if (/\b(gnoll|flind)\b/.test(nm)) return preferArch("gnoll_flind", "beast_canine");
    if (/\b(povo-lagarto|lizardfolk|yuan-ti|troglodita|troglodyte|reptante)\b/.test(nm)) return preferArch("lizardfolk_yuanti", "serpent_hydra");
    if (/\b(minotauro|minotaur)\b/.test(nm)) return preferArch("minotaur_beastman", "monstrosity");
    if (/\b(centauro|centaur|satiro|satyr|fauno)\b/.test(nm)) return preferArch("centaur_satyr", "fey");
    if (/\b(tabaxi|leonino|leonin|povo-gato|catfolk)\b/.test(nm)) return preferArch("tabaxi_leonin", "beast_feline_bear");
    if (/\b(kenku|aarakocra|owlin|povo-coruja|povo-passaro)\b/.test(nm)) return preferArch("kenku_hooded", "avian_griffon");
    if (/\b(githyanki|githzerai|gith)\b/.test(nm)) return preferArch("gith_warrior", "humanoid");
    if (/\b(draconato|dragonborn|meio-dragao|half-dragon)\b/.test(nm)) return preferArch("dragonborn_halfdrag", "dragon");
    if (/\b(tiefling|cambion|meio-demonio)\b/.test(nm)) return preferArch("tiefling_cambion", "fiend_demon");
    if (/\b(golias|goliath|firbolg|meio-gigante)\b/.test(nm)) return preferArch("goliath_firbolg", "giant");
    if (/\b(genasi)\b/.test(nm)) return preferArch("genasi_elemental_kin", "elemental");
    if (/\b(duplicante|doppelganger|metamorfo|changeling|morfo)\b/.test(nm)) return preferArch("doppelganger_changeling", "humanoid");
    if (/\b(anao|dwarf|duergar)\b/.test(nm)) return preferArch("dwarf_duergar", "humanoid");
    if (/\b(elfo|elf\b|drow|eladrin|shadar-kai)\b/.test(nm)) return preferArch("elf_drow", "humanoid");
    if (/\b(halfling|gnomo|gnome|svirfneblin|pequenino)\b/.test(nm)) return preferArch("halfling_gnome", "humanoid");

    // Papéis de NPC
    if (/\b(cavaleiro|knight|paladino|paladin|campeao|champion|templario|cruzado)\b/.test(nm)) return preferArch("npc_knight_paladin", "humanoid");
    if (/\b(guarda|guard\b|soldado|soldier|veterano|veteran|sentinela|miliciano|alabardeiro|legionario)\b/.test(nm)) return preferArch("npc_guard_soldier", "humanoid");
    if (/\b(mago|mage|arquimago|archmage|feiticeir|sorcerer|evocador|abjurador|ilusionista|adivinhador|transmutador|encantador|wizard|aprendiz)\b/.test(nm)) return preferArch("npc_mage_archmage", "humanoid");
    if (/\b(assassino|assassin|ladino|rogue|shinobi|ninja|espiao|spy|ladrao|thief)\b/.test(nm)) return preferArch("npc_assassin_rogue", "humanoid");
    if (/\b(pirata|pirate|corsario|bucaneiro|marinheiro|sailor|swashbuckler)\b/.test(nm)) return preferArch("npc_pirate_corsair", "humanoid");
    if (/\b(bandido|bandit|capanga|thug|rufiao|salteador|saqueador|fora-da-lei)\b/.test(nm)) return preferArch("npc_bandit_thug", "humanoid");
    if (/\b(sacerdote|priest|clerigo|cleric|acolito|acolyte|inquisidor|bispo|abade|curandeiro|martir)\b/.test(nm)) return preferArch("npc_priest_cleric", "humanoid");
    if (/\b(cultista|cultist|bruxo|warlock|necromante|necromancer|fanatico|herege|pactuario)\b/.test(nm)) return preferArch("npc_cultist_warlock", "humanoid");
    if (/\b(druida|druid|xama|shaman|arquidruida)\b/.test(nm)) return preferArch("npc_druid_shaman", "humanoid");
    if (/\b(barbaro|barbarian|berserker|gladiador|gladiator|lutador|pugilista|tribal)\b/.test(nm)) return preferArch("npc_barbarian_gladiator", "humanoid");
    if (/\b(patrulheiro|ranger|arqueiro|archer|batedor|scout|cacador|hunter|rastreador)\b/.test(nm)) return preferArch("npc_ranger_scout", "humanoid");
    if (/\b(bardo|bard|menestrel|trovador|bufao|artista|minstrel)\b/.test(nm)) return preferArch("npc_bard_minstrel", "humanoid");
    if (/\b(monge|monk|samurai|asceta|artes marciais|martial)\b/.test(nm)) return preferArch("npc_monk_martial", "humanoid");
    if (/\b(artifice|artificer|alquimista|alchemist|inventor|engenheiro|ferreiro|cozinheiro|tinker)\b/.test(nm)) return preferArch("npc_artificer_alchemist", "humanoid");
    if (/\b(nobre|noble|rei\b|king|rainha|queen|principe|princesa|duque|barao|lorde|lady|imperador|sultao|monarca)\b/.test(nm)) return preferArch("npc_noble_monarch", "humanoid");
    if (/\b(mercador|merchant|plebeu|commoner|campones|taverneiro|aldeao|estalajadeiro)\b/.test(nm)) return preferArch("npc_merchant_commoner", "humanoid");

    // --- FALLBACK GENÉRICO PELO TIPO OFICIAL ---
    if (typeKey === "dragao") return preferArch("dragon_chromatic", "dragon");
    if (typeKey === "aberracao") return preferArch("star_spawn_aberration", "mindflayer");
    if (typeKey === "morto_vivo") return preferArch("zombie_ghoul", "lich_skull");
    if (typeKey === "corruptor") return "fiend_demon";
    if (typeKey === "celestial") return preferArch("angel_solar_deva", "celestial");
    if (typeKey === "constructo") return preferArch("golem_stone_clay", "construct");
    if (typeKey === "elemental") return "elemental";
    if (typeKey === "fada") return preferArch("pixie_sprite_dryad", "fey");
    if (typeKey === "gigante") return preferArch("giant_elemental_kin", "giant");
    if (typeKey === "limo") return preferArch("gelatinous_cube_pudding", "ooze");
    if (typeKey === "planta") return preferArch("shambling_blight_treant", "plant");
    if (typeKey === "humanoide") return "humanoid";
    if (typeKey === "besta") return "beast_canine";
    return "monstrosity";
  }

  function extractCreatureTraits(monster) {
    const m = monster || {};
    const typeKey = normalizeTypeKey(m.type);
    const baseStyle = TYPE_STYLES[typeKey] || TYPE_STYLES.monstruosidade;
    const archetype = resolveArchetype(m);
    const crNum = parseCrNum(m.cr);

    const actionsTxt = Array.isArray(m.actions) ? m.actions.map((a) => `${a.name || ""} ${a.desc || ""}`).join(" ") : "";
    const traitsTxt = Array.isArray(m.traits) ? m.traits.map((t) => `${t.name || ""} ${t.desc || ""}`).join(" ") : "";
    const nameTxt = norm(`${m.name || ""} ${m.en || ""}`);
    const fullTxt = norm(`${nameTxt} ${m.type || ""} ${m.size || ""} ${traitsTxt.slice(0, 260)} ${actionsTxt.slice(0, 260)}`);

    const seed = hashFnv1a(`${m.id || ""}|${nameTxt}|${typeKey}|${m.cr || 0}`);
    const rng = makeRng(seed);

    const colorHit = CREATURE_COLOR_HINTS.find((c) => c.rx.test(nameTxt)) ||
                     CREATURE_COLOR_HINTS.find((c) => c.rx.test(fullTxt)) || null;

    let element = "";
    if (/\b(fogo|chama|flamej|magma|brasa|infernal|vermelho|efreeti|salamandra|fenix|fire|flame)\b/.test(fullTxt)) element = "fire";
    else if (/\b(gelo|frio|gelid|branco|inverno|neve|glacial|prata|yeti|frost|ice|cold)\b/.test(fullTxt)) element = "frost";
    else if (/\b(raio|eletric|relamp|azul|bronze|tempest|trovao|lightning|storm|thunder)\b/.test(fullTxt)) element = "lightning";
    else if (/\b(acido|acid|limo negro|pudim negro)\b/.test(fullTxt)) element = "acid";
    else if (/\b(venen|verde|negro|peconh|toxina|limo|poison|venom)\b/.test(fullTxt)) element = "poison";
    else if (/\b(necrot|morte|lich|vampir|espectr|fantasm|sombra|zumbi|undead|necrotic)\b/.test(fullTxt)) element = "necrotic";
    else if (/\b(radiant|celest|anjo|solar|ouro|dourad|luz|divin|radiant|angel)\b/.test(fullTxt)) element = "radiant";
    else if (/\b(psiquic|mente|observador|illithid|abolete|astral|psychic)\b/.test(fullTxt)) element = "psychic";

    const isLegendary = Boolean(
      (Array.isArray(m.legendaryActions) && m.legendaryActions.length > 0) ||
      (m.legendary && Array.isArray(m.legendary.actions) && m.legendary.actions.length > 0) ||
      crNum >= 15 ||
      /\b(antigo|anciao|arquidiabo|senhor|rei|rainha|imperador|lorde|avatar|chefe|tarrasque|ancient|archdevil|lord)\b/.test(nameTxt)
    );
    const isCrowned = /\b(rei|rainha|principe|lorde|imperador|tirano|arquimago|chefe|lider|nobre|lich|vampiro|arquidiabo|king|queen|lord|prince)\b/.test(nameTxt);
    const isWinged = Boolean(
      (m.speed && typeof m.speed === "object" && m.speed.fly) ||
      (typeof m.speed === "string" && /voo|fly/i.test(m.speed)) ||
      /\b(dragao|anjo|grifo|harpia|demonio|diabo|gargula|morcego|fenix|fada|wyvern|aguia|corvo|coruja|pegaso|dragon|angel|griffon)\b/.test(nameTxt)
    );
    const isSpectral = /\b(fantasma|espectro|aparicao|banshee|sombra|ghost|wraith|specter|poltergeist|fogo-fatuo)\b/.test(nameTxt);
    const isArmored = Boolean(
      Number(m.ac) >= 16 ||
      /\b(cavaleiro|guarda|soldado|paladino|guerreiro|campeao|gladiador|veterano|armadura|golem|hobgoblin|duergar|anao)\b/.test(nameTxt)
    );
    const isCaster = /\b(mago|feiticeir|brux|cleric|druida|xama|cultista|lich|arquimago|necromante|sacerdot|bardo)\b/.test(nameTxt);
    const isMultiHead = /\b(hidra|hydra|ettin|quimera|chimera|cerbero|cerberus|tiamat|duas cabecas)\b/.test(nameTxt);

    const skinShift = (rng() - 0.5) * 0.22;
    const rawSkin = (colorHit && colorHit.skin) || baseStyle.skin;
    const skin = shadeHex(rawSkin, skinShift);
    const skinLight = shadeHex(rawSkin, 0.34);
    const skinDark = shadeHex(rawSkin, -0.38);
    const accent = (colorHit && colorHit.accent) || baseStyle.accent;
    const eye = (colorHit && colorHit.eye) || baseStyle.eye;

    return {
      seed,
      sig: `${seed.toString(36)}_${archetype}_${element}_${isLegendary ? 1 : 0}${isCrowned ? 1 : 0}`,
      typeKey,
      archetype,
      crNum,
      baseStyle,
      skin,
      skinLight,
      skinDark,
      accent,
      eye,
      element,
      aura: element ? ELEMENT_AURAS[element] : null,
      isLegendary,
      isCrowned,
      isWinged,
      isSpectral,
      isArmored,
      isCaster,
      isMultiHead,
      variant: Math.floor(rng() * 5),
      hornStyle: Math.floor(rng() * 4),
      scarStyle: Math.floor(rng() * 4),
      pupilSlit: /dragon|draco|serpent|cobra|crocod|lizard|trex|raptor|fiend|demon|devil|rakshasa|panther|lion|tiger|feline|cat/.test(archetype)
    };
  }

  /* --------------------------------------------------------------------------
     3. AUXILIARES ANATÔMICOS COMPARTILHADOS COM OS 8 PACKS DE CRIATURAS
     -------------------------------------------------------------------------- */
  function inkStroke(ctx, w) {
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = w || 2.1;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function rrPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 4, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y); ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawGlowingEye(ctx, x, y, rx, ry, color, slit) {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = color;
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#160d08";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = "#120a07";
    if (slit) {
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(1, rx * 0.28), ry * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(rx, ry) * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(-rx * 0.3, -ry * 0.3, Math.max(0.9, rx * 0.2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBackWings(ctx, color, feathered) {
    ctx.save();
    ctx.translate(64, 68);
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      if (feathered) {
        ctx.moveTo(dir * 10, 4);
        ctx.quadraticCurveTo(dir * 32, -34, dir * 54, -26);
        ctx.quadraticCurveTo(dir * 48, -6, dir * 50, 6);
        ctx.quadraticCurveTo(dir * 38, 10, dir * 42, 22);
        ctx.quadraticCurveTo(dir * 26, 20, dir * 12, 24);
      } else {
        ctx.moveTo(dir * 10, 2);
        ctx.lineTo(dir * 48, -36);
        ctx.lineTo(dir * 54, -8);
        ctx.quadraticCurveTo(dir * 38, -6, dir * 46, 12);
        ctx.quadraticCurveTo(dir * 30, 8, dir * 32, 24);
        ctx.quadraticCurveTo(dir * 20, 14, dir * 10, 18);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      inkStroke(ctx, 1.8);
    });
    ctx.restore();
  }

  function drawPortraitCrown(ctx, yTop, color) {
    ctx.save();
    ctx.translate(64, yTop);
    ctx.beginPath();
    ctx.moveTo(-16, 4); ctx.lineTo(-18, -8); ctx.lineTo(-8, -2);
    ctx.lineTo(0, -13); ctx.lineTo(8, -2); ctx.lineTo(18, -8);
    ctx.lineTo(16, 4); ctx.closePath();
    ctx.fillStyle = color || "#eab308";
    ctx.fill();
    inkStroke(ctx, 1.6);
    ctx.restore();
  }

  function drawFurTufts(ctx, cx, cy, r, count, color) {
    ctx.save();
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const a = (i * Math.PI * 2) / count;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      const tx = cx + Math.cos(a) * (r + 7);
      const ty = cy + Math.sin(a) * (r + 7);
      ctx.beginPath();
      ctx.moveTo(px + Math.sin(a) * 4, py - Math.cos(a) * 4);
      ctx.lineTo(tx, ty);
      ctx.lineTo(px - Math.sin(a) * 4, py + Math.cos(a) * 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawScalesPatch(ctx, x, y, w, h, color) {
    ctx.save();
    ctx.strokeStyle = color || "rgba(255,255,255,0.2)";
    ctx.lineWidth = 1;
    for (let yy = y; yy < y + h; yy += 7) {
      const off = (Math.round(yy / 7) % 2) * 4.5;
      for (let xx = x; xx < x + w; xx += 9) {
        ctx.beginPath();
        ctx.arc(xx + off, yy, 4.5, 0, Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawShoulders(ctx, color, wHalf, yTop) {
    const wh = wHalf || 38;
    const yt = yTop != null ? yTop : 8;
    ctx.beginPath();
    ctx.moveTo(-wh, 48);
    ctx.quadraticCurveTo(-wh * 0.9, yt + 2, -16, yt);
    ctx.lineTo(16, yt);
    ctx.quadraticCurveTo(wh * 0.9, yt + 2, wh, 48);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    inkStroke(ctx, 2.2);
  }

  function drawPortraitFrameBg(ctx, tr) {
    ctx.save();
    const st = tr.baseStyle;
    const grad = ctx.createRadialGradient(64, 56, 8, 64, 64, 78);
    if (tr.aura) {
      grad.addColorStop(0, tr.aura.glow);
      grad.addColorStop(0.58, st.bg0);
      grad.addColorStop(1, st.bg1);
    } else {
      grad.addColorStop(0, st.bg0);
      grad.addColorStop(1, st.bg1);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, BASE_SIZE, BASE_SIZE);

    // Textura sutil de papel/guache no fundo do retrato
    const matApi = getMaterials();
    if (matApi && typeof matApi.applySurface === "function") {
      matApi.applySurface(ctx, "gouache", { x: 0, y: 0, w: BASE_SIZE, h: BASE_SIZE, blend: "soft-light", alpha: 0.24, scale: 0.42 });
    }

    if (tr.isLegendary) {
      ctx.save();
      ctx.translate(64, 64);
      ctx.strokeStyle = tr.aura ? tr.aura.hi : "#facc15";
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44);
        ctx.lineTo(Math.cos(a) * 56, Math.sin(a) * 56);
        ctx.stroke();
      }
      ctx.restore();
    }

    const vig = ctx.createRadialGradient(64, 64, 34, 64, 64, 82);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.52)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, BASE_SIZE, BASE_SIZE);
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     4. ARQUÉTIPOS BASE — GRUPO A (11)
     -------------------------------------------------------------------------- */
  ARCHETYPES.dragon = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, false);
    ctx.save();
    ctx.translate(64, 68);
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 12, -16);
      ctx.quadraticCurveTo(dir * 32, -26, dir * 38, -46);
      ctx.quadraticCurveTo(dir * 26, -30, dir * 18, -10);
      ctx.closePath();
      ctx.fillStyle = tr.variant % 2 === 0 ? "#e7dcc8" : tr.skinDark;
      ctx.fill(); inkStroke(ctx, 1.8);
    });
    ctx.beginPath();
    ctx.moveTo(-22, 46); ctx.quadraticCurveTo(-18, 14, -14, -4);
    ctx.lineTo(14, -4); ctx.quadraticCurveTo(18, 14, 22, 46); ctx.closePath();
    ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 2);
    ctx.strokeStyle = tr.accent; ctx.lineWidth = 1.6;
    [14, 24, 34].forEach((y) => { ctx.beginPath(); ctx.moveTo(-11, y); ctx.quadraticCurveTo(0, y + 4, 11, y); ctx.stroke(); });
    ctx.beginPath();
    ctx.moveTo(0, -32); ctx.lineTo(22, -14); ctx.lineTo(18, 8);
    ctx.lineTo(10, 26); ctx.lineTo(0, 31); ctx.lineTo(-10, 26);
    ctx.lineTo(-18, 8); ctx.lineTo(-22, -14); ctx.closePath();
    const g = ctx.createLinearGradient(-22, -32, 22, 31);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.5, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.strokeStyle = tr.accent; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 14); ctx.stroke();
    ctx.fillStyle = "#fef9c3";
    [-7, 7].forEach((x) => {
      ctx.beginPath(); ctx.moveTo(x - 2, 22); ctx.lineTo(x, 30); ctx.lineTo(x + 2, 22); ctx.closePath(); ctx.fill();
    });
    drawGlowingEye(ctx, -10, -4, 5.2, 3.2, tr.eye, true);
    drawGlowingEye(ctx, 10, -4, 5.2, 3.2, tr.eye, true);
    ctx.restore();
  };

  ARCHETYPES.beholder = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 66);
    [[-32, -32], [-18, -42], [0, -45], [18, -42], [32, -32], [-38, -10], [38, -10]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(sx * 0.45, sy * 0.45);
      ctx.quadraticCurveTo(sx * 0.72, sy * 0.95, sx, sy);
      ctx.strokeStyle = tr.skin; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.2; ctx.stroke();
      drawGlowingEye(ctx, sx, sy, 4.2, 4.2, tr.eye, false);
    });
    ctx.beginPath(); ctx.arc(0, 4, 28, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-8, -6, 4, 0, 4, 30);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.55, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.3);
    drawGlowingEye(ctx, 0, -2, 13, 11, tr.eye, true);
    ctx.beginPath();
    ctx.moveTo(-16, 16); ctx.quadraticCurveTo(0, 27, 16, 16); ctx.quadraticCurveTo(0, 12, -16, 16); ctx.closePath();
    ctx.fillStyle = "#1b090e"; ctx.fill(); inkStroke(ctx, 1.8);
    ctx.fillStyle = "#fef9c3";
    for (let x = -11; x <= 11; x += 5.5) {
      ctx.beginPath(); ctx.moveTo(x - 2, 16); ctx.lineTo(x, 22); ctx.lineTo(x + 2, 16); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };

  ARCHETYPES.mindflayer = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 66);
    ctx.beginPath();
    ctx.moveTo(-36, 46); ctx.lineTo(-28, -10); ctx.lineTo(0, 4); ctx.lineTo(28, -10); ctx.lineTo(36, 46); ctx.closePath();
    ctx.fillStyle = "#2b163b"; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.beginPath(); ctx.ellipse(0, -14, 21, 24, 0, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(-6, -22, 4, 0, -14, 24);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.55, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.2);
    [-12, -4, 4, 12].forEach((tx, idx) => {
      const sway = (idx % 2 === 0 ? -1 : 1) * 8;
      ctx.beginPath();
      ctx.moveTo(tx, 2);
      ctx.bezierCurveTo(tx + sway, 16, tx - sway, 26, tx + sway * 0.7, 38);
      ctx.strokeStyle = tr.skin; ctx.lineWidth = 4.6; ctx.lineCap = "round"; ctx.stroke();
      ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.4; ctx.stroke();
    });
    drawGlowingEye(ctx, -9, -12, 5, 3.2, tr.eye, false);
    drawGlowingEye(ctx, 9, -12, 5, 3.2, tr.eye, false);
    ctx.restore();
  };

  ARCHETYPES.lich_skull = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);
    if (tr.isCaster || tr.crNum >= 5) {
      ctx.beginPath();
      ctx.moveTo(-38, 46); ctx.quadraticCurveTo(-36, -34, 0, -44);
      ctx.quadraticCurveTo(36, -34, 38, 46); ctx.closePath();
      ctx.fillStyle = "#1d1429"; ctx.fill(); inkStroke(ctx, 2.2);
    }
    ctx.beginPath();
    ctx.arc(0, -12, 23, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(17, 10); ctx.lineTo(13, 24); ctx.lineTo(-13, 24); ctx.lineTo(-17, 10); ctx.closePath();
    const g = ctx.createRadialGradient(-6, -18, 4, 0, -4, 28);
    g.addColorStop(0, "#f1ede3"); g.addColorStop(0.6, "#cfc7b4"); g.addColorStop(1, "#7c7567");
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.2);
    [-9, 9].forEach((ex) => {
      ctx.beginPath(); ctx.ellipse(ex, -6, 6.2, 5.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#120917"; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, -6, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = tr.eye; ctx.shadowColor = tr.eye; ctx.shadowBlur = 7; ctx.fill(); ctx.shadowBlur = 0;
    });
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(3, 7); ctx.lineTo(-3, 7); ctx.closePath();
    ctx.fillStyle = "#120917"; ctx.fill();
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-11, 16); ctx.lineTo(11, 16); ctx.stroke();
    [-8, -4, 0, 4, 8].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 13); ctx.lineTo(dx, 22); ctx.stroke(); });
    if (tr.isCrowned || tr.crNum >= 10) drawPortraitCrown(ctx, -33, "#d4a443");
    ctx.restore();
  };

  ARCHETYPES.vampire_ghost = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);
    if (tr.isSpectral) ctx.globalAlpha = 0.82;
    ctx.beginPath();
    ctx.moveTo(-36, 46); ctx.quadraticCurveTo(-34, -22, 0, -40);
    ctx.quadraticCurveTo(34, -22, 36, 46); ctx.closePath();
    ctx.fillStyle = tr.isSpectral ? "#164e63" : "#3b0d18";
    ctx.fill(); inkStroke(ctx, 2.2);
    ctx.beginPath(); ctx.ellipse(0, -6, 19, 25, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.isSpectral ? "#a5f3fc" : "#d8d3db";
    ctx.fill(); inkStroke(ctx, 2.1);
    drawGlowingEye(ctx, -7.5, -8, 4.2, 2.8, tr.isSpectral ? "#38bdf8" : "#ef4444", false);
    drawGlowingEye(ctx, 7.5, -8, 4.2, 2.8, tr.isSpectral ? "#38bdf8" : "#ef4444", false);
    ctx.beginPath(); ctx.moveTo(-8, 8); ctx.quadraticCurveTo(0, 14, 8, 8);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2; ctx.stroke();
    if (!tr.isSpectral) {
      ctx.fillStyle = "#ffffff";
      [-5, 5].forEach((fx) => {
        ctx.beginPath(); ctx.moveTo(fx - 1.5, 9); ctx.lineTo(fx, 15); ctx.lineTo(fx + 1.5, 9); ctx.closePath(); ctx.fill();
      });
    }
    ctx.restore();
  };

  ARCHETYPES.fiend_demon = function (ctx, tr) {
    if (tr.isWinged) drawBackWings(ctx, "#3d0b0e", false);
    ctx.save();
    ctx.translate(64, 68);
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 13, -18);
      ctx.bezierCurveTo(dir * 34, -24, dir * 42, -40, dir * 24, -48);
      ctx.bezierCurveTo(dir * 30, -34, dir * 22, -24, dir * 16, -8);
      ctx.closePath();
      ctx.fillStyle = "#27272a"; ctx.fill(); inkStroke(ctx, 1.9);
    });
    ctx.beginPath();
    ctx.moveTo(0, -30); ctx.lineTo(22, -16); ctx.lineTo(20, 8);
    ctx.lineTo(8, 28); ctx.lineTo(0, 32); ctx.lineTo(-8, 28);
    ctx.lineTo(-20, 8); ctx.lineTo(-22, -16); ctx.closePath();
    const g = ctx.createLinearGradient(-22, -30, 22, 32);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.55, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.2);
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(-4, -7); ctx.moveTo(16, -12); ctx.lineTo(4, -7); ctx.stroke();
    drawGlowingEye(ctx, -9.5, -4, 4.6, 3, tr.eye, true);
    drawGlowingEye(ctx, 9.5, -4, 4.6, 3, tr.eye, true);
    ctx.beginPath(); ctx.moveTo(-11, 15); ctx.quadraticCurveTo(0, 12, 11, 15); ctx.stroke();
    ctx.fillStyle = "#fef9c3";
    [-7, 7].forEach((x) => { ctx.beginPath(); ctx.moveTo(x - 2, 16); ctx.lineTo(x, 9); ctx.lineTo(x + 2, 16); ctx.closePath(); ctx.fill(); });
    ctx.restore();
  };

  ARCHETYPES.celestial = function (ctx, tr) {
    drawBackWings(ctx, "#f8fafc", true);
    ctx.save();
    ctx.translate(64, 68);
    ctx.beginPath(); ctx.ellipse(0, -39, 22, 6.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3.2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 7; ctx.stroke(); ctx.shadowBlur = 0;
    drawShoulders(ctx, "#d4a443", 34, 10);
    ctx.beginPath(); ctx.ellipse(0, -8, 17, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.skin; ctx.fill(); inkStroke(ctx, 2);
    drawGlowingEye(ctx, -6.5, -10, 3.8, 2.6, "#fef08a", false);
    drawGlowingEye(ctx, 6.5, -10, 3.8, 2.6, "#fef08a", false);
    ctx.strokeStyle = "#d4a443"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(0, -26); ctx.lineTo(14, -20); ctx.stroke();
    ctx.restore();
  };

  ARCHETYPES.construct = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 66);
    rrPath(ctx, -38, 12, 76, 36, 8);
    ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 2.3);
    ctx.beginPath();
    ctx.moveTo(-18, -32); ctx.lineTo(18, -32); ctx.lineTo(24, -16);
    ctx.lineTo(22, 16); ctx.lineTo(10, 26); ctx.lineTo(-10, 26);
    ctx.lineTo(-22, 16); ctx.lineTo(-24, -16); ctx.closePath();
    const g = ctx.createLinearGradient(-24, -32, 24, 26);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.5, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.3);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-16, -12, 32, 8);
    ctx.fillStyle = tr.eye; ctx.shadowColor = tr.eye; ctx.shadowBlur = 7;
    ctx.fillRect(-11, -10, 7, 4); ctx.fillRect(4, -10, 7, 4);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = tr.accent; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(5, -21); ctx.lineTo(0, -16); ctx.lineTo(-5, -21); ctx.closePath(); ctx.stroke();
    [-16, 16].forEach((rx) => { ctx.beginPath(); ctx.arc(rx, 10, 2.2, 0, Math.PI * 2); ctx.fillStyle = tr.accent; ctx.fill(); });
    ctx.restore();
  };

  ARCHETYPES.elemental = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);
    const colMain = (tr.aura && tr.aura.main) || tr.skin;
    const colHi = (tr.aura && tr.aura.hi) || tr.skinLight;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.bezierCurveTo(22, -30, 34, -10, 28, 18);
    ctx.quadraticCurveTo(34, 34, 16, 42);
    ctx.lineTo(-16, 42);
    ctx.quadraticCurveTo(-34, 34, -28, 18);
    ctx.bezierCurveTo(-34, -10, -22, -30, 0, -44);
    ctx.closePath();
    const g = ctx.createRadialGradient(0, -4, 6, 0, 4, 42);
    g.addColorStop(0, colHi); g.addColorStop(0.55, colMain); g.addColorStop(1, shadeHex(colMain, -0.45));
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.2);
    drawGlowingEye(ctx, -10, -6, 5.5, 3.2, "#ffffff", false);
    drawGlowingEye(ctx, 10, -6, 5.5, 3.2, "#ffffff", false);
    ctx.strokeStyle = colHi; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
    ctx.beginPath(); ctx.arc(0, 14, 12, 0.2, Math.PI * 1.4); ctx.stroke();
    ctx.restore();
  };

  ARCHETYPES.fey = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 66);
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.ellipse(dir * 28, -14, 22, 14, dir * -0.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 114, 182, 0.42)"; ctx.fill();
      ctx.strokeStyle = tr.accent; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(dir * 24, 10, 16, 10, dir * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(167, 243, 208, 0.36)"; ctx.fill(); ctx.stroke();
    });
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.moveTo(dir * 16, -12); ctx.lineTo(dir * 34, -22); ctx.lineTo(dir * 18, -2); ctx.closePath();
      ctx.fillStyle = "#f2d3c2"; ctx.fill(); inkStroke(ctx, 1.7);
    });
    ctx.beginPath(); ctx.ellipse(0, -6, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f2d3c2"; ctx.fill(); inkStroke(ctx, 2);
    ctx.fillStyle = "#22c55e";
    [-12, -4, 4, 12].forEach((lx, i) => {
      ctx.beginPath(); ctx.ellipse(lx, -25 + Math.abs(lx) * 0.2, 5, 3, (i - 1.5) * 0.3, 0, Math.PI * 2); ctx.fill(); inkStroke(ctx, 1.2);
    });
    drawGlowingEye(ctx, -6.5, -8, 4.2, 3.2, tr.eye, false);
    drawGlowingEye(ctx, 6.5, -8, 4.2, 3.2, tr.eye, false);
    ctx.restore();
  };

  ARCHETYPES.giant = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);
    drawShoulders(ctx, "#5b3b24", 44, 6);
    rrPath(ctx, -20, -34, 40, 48, 12);
    const g = ctx.createLinearGradient(-20, -34, 20, 14);
    g.addColorStop(0, tr.skinLight); g.addColorStop(0.55, tr.skin); g.addColorStop(1, tr.skinDark);
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.3);
    if (tr.variant % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(-20, 2); ctx.quadraticCurveTo(0, 32, 20, 2); ctx.lineTo(14, 26); ctx.lineTo(0, 34); ctx.lineTo(-14, 26); ctx.closePath();
      ctx.fillStyle = "#3f2e21"; ctx.fill(); inkStroke(ctx, 1.9);
    }
    ctx.strokeStyle = "#160d08"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-15, -16); ctx.lineTo(15, -16); ctx.stroke();
    drawGlowingEye(ctx, -8.5, -10, 4, 2.8, tr.eye, false);
    drawGlowingEye(ctx, 8.5, -10, 4, 2.8, tr.eye, false);
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     5. AUXILIARES ANATÔMICOS ADICIONAIS PARA OS 8 PACKS (+160 ARQUÉTIPOS)
     -------------------------------------------------------------------------- */
  function drawHeadGrad(ctx, x0, y0, x1, y1, tr) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, tr.skinLight);
    g.addColorStop(0.52, tr.skin);
    g.addColorStop(1, tr.skinDark);
    return g;
  }

  function drawRadialHeadGrad(ctx, cx, cy, r, tr) {
    const g = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.28, r * 0.14, cx, cy, r * 1.08);
    g.addColorStop(0, tr.skinLight);
    g.addColorStop(0.55, tr.skin);
    g.addColorStop(1, tr.skinDark);
    return g;
  }

  function drawHornsPair(ctx, opts) {
    const o = opts || {};
    const xBase = o.xBase != null ? o.xBase : 14;
    const yBase = o.yBase != null ? o.yBase : -18;
    const xTip = o.xTip != null ? o.xTip : 34;
    const yTip = o.yTip != null ? o.yTip : -42;
    const cx = o.cx != null ? o.cx : 32;
    const cy = o.cy != null ? o.cy : -18;
    const col = o.color || "#dfd5c0";
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * xBase, yBase);
      ctx.quadraticCurveTo(dir * cx, cy, dir * xTip, yTip);
      ctx.quadraticCurveTo(dir * (cx * 0.72), cy - 4, dir * (xBase + 4), yBase + 8);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      inkStroke(ctx, 1.8);
    });
  }

  function drawFangs(ctx, yLine, spread, len, upDir) {
    const dir = upDir ? -1 : 1;
    const sp = spread != null ? spread : 7;
    const l = len != null ? len : 7;
    ctx.fillStyle = "#fef9c3";
    [-sp, sp].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x - 2, yLine);
      ctx.lineTo(x, yLine + dir * l);
      ctx.lineTo(x + 2, yLine);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#160d08";
      ctx.lineWidth = 0.9;
      ctx.stroke();
    });
  }

  function drawWhiskers(ctx, yCenter, xStart, length, color) {
    ctx.save();
    ctx.strokeStyle = color || "rgba(24, 16, 12, 0.72)";
    ctx.lineWidth = 1.25;
    ctx.lineCap = "round";
    [-1, 1].forEach((dir) => {
      [-3.5, 0, 3.5].forEach((dy, idx) => {
        ctx.beginPath();
        ctx.moveTo(dir * xStart, yCenter + dy);
        ctx.quadraticCurveTo(
          dir * (xStart + length * 0.55),
          yCenter + dy + (idx - 1) * 2.5,
          dir * (xStart + length),
          yCenter + dy + (idx - 1) * 5.2
        );
        ctx.stroke();
      });
    });
    ctx.restore();
  }

  function drawPointedEars(ctx, xBase, yBase, xTip, yTip, outerCol, innerCol) {
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * xBase, yBase - 6);
      ctx.lineTo(dir * xTip, yTip);
      ctx.lineTo(dir * (xBase + 2), yBase + 6);
      ctx.closePath();
      ctx.fillStyle = outerCol;
      ctx.fill();
      inkStroke(ctx, 1.8);
      if (innerCol) {
        ctx.beginPath();
        ctx.moveTo(dir * (xBase + 2), yBase - 3);
        ctx.lineTo(dir * (xBase + (xTip - xBase) * 0.68), yBase + (yTip - yBase) * 0.68);
        ctx.lineTo(dir * (xBase + 3), yBase + 3);
        ctx.closePath();
        ctx.fillStyle = innerCol;
        ctx.fill();
      }
    });
  }

  function drawRoundEars(ctx, xOff, yOff, r, outerCol, innerCol) {
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.arc(dir * xOff, yOff, r, 0, Math.PI * 2);
      ctx.fillStyle = outerCol;
      ctx.fill();
      inkStroke(ctx, 1.9);
      if (innerCol) {
        ctx.beginPath();
        ctx.arc(dir * xOff, yOff, r * 0.52, 0, Math.PI * 2);
        ctx.fillStyle = innerCol;
        ctx.fill();
      }
    });
  }

  function drawManeRing(ctx, cx, cy, rInner, rOuter, spikes, color) {
    ctx.beginPath();
    const total = Math.max(8, spikes * 2);
    for (let i = 0; i < total; i++) {
      const a = (i * Math.PI * 2) / total - Math.PI / 2;
      const rad = i % 2 === 0 ? rOuter : rInner;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    inkStroke(ctx, 2.0);
  }

  function drawCollarArmor(ctx, yTop, mainCol, trimCol) {
    ctx.beginPath();
    ctx.moveTo(-40, 48);
    ctx.quadraticCurveTo(-36, yTop + 4, -18, yTop);
    ctx.lineTo(18, yTop);
    ctx.quadraticCurveTo(36, yTop + 4, 40, 48);
    ctx.closePath();
    ctx.fillStyle = mainCol;
    ctx.fill();
    inkStroke(ctx, 2.2);

    ctx.strokeStyle = trimCol || "#d4a443";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-18, yTop + 3);
    ctx.quadraticCurveTo(0, yTop + 14, 18, yTop + 3);
    ctx.stroke();
  }

  function drawScarOverlay(ctx, tr) {
    if (!tr || tr.scarStyle !== 3) return;
    ctx.save();
    ctx.strokeStyle = "rgba(127, 29, 29, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-13, -15);
    ctx.lineTo(-5, 3);
    ctx.stroke();
    ctx.restore();
  }

  function drawSparkle(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color || "#fef08a";
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.9);
    ctx.lineTo(x + r * 0.45, y - r * 0.45);
    ctx.lineTo(x + r * 1.9, y);
    ctx.lineTo(x + r * 0.45, y + r * 0.45);
    ctx.lineTo(x, y + r * 1.9);
    ctx.lineTo(x - r * 0.45, y + r * 0.45);
    ctx.lineTo(x - r * 1.9, y);
    ctx.lineTo(x - r * 0.45, y - r * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     6. ARQUÉTIPOS BASE — GRUPO B (9)
     -------------------------------------------------------------------------- */
  ARCHETYPES.arachnid_insect = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    ctx.strokeStyle = tr.skinDark;
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    [-1, 1].forEach((dir) => {
      [[-18, -28, -42, -8], [-22, -16, -46, 8], [-20, -2, -44, 24], [-14, 12, -36, 38]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(dir * 12, y1 * 0.35);
        ctx.lineTo(dir * Math.abs(x1) * 1.5, y1);
        ctx.lineTo(dir * Math.abs(x2), y2);
        ctx.stroke();
      });
    });

    ctx.beginPath();
    ctx.ellipse(0, -14, 24, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.skinDark;
    ctx.fill();
    inkStroke(ctx, 2.1);

    ctx.fillStyle = tr.accent;
    ctx.beginPath();
    ctx.moveTo(-6, -24); ctx.lineTo(6, -24); ctx.lineTo(0, -15);
    ctx.lineTo(6, -6); ctx.lineTo(-6, -6); ctx.lineTo(0, -15);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 10, 18, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 10, 18, tr);
    ctx.fill();
    inkStroke(ctx, 2.1);

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 6, 20);
      ctx.quadraticCurveTo(dir * 12, 32, dir * 3, 35);
      ctx.lineTo(dir * 2, 24);
      ctx.closePath();
      ctx.fillStyle = "#18100c";
      ctx.fill();
      inkStroke(ctx, 1.5);
    });

    drawGlowingEye(ctx, -6, 10, 3.6, 3.6, tr.eye, false);
    drawGlowingEye(ctx, 6, 10, 3.6, 3.6, tr.eye, false);
    drawGlowingEye(ctx, -12, 6, 2.2, 2.2, tr.eye, false);
    drawGlowingEye(ctx, 12, 6, 2.2, 2.2, tr.eye, false);
    drawGlowingEye(ctx, -4, 3, 2, 2, tr.eye, false);
    drawGlowingEye(ctx, 4, 3, 2, 2, tr.eye, false);
    ctx.restore();
  };

  ARCHETYPES.serpent_hydra = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    const drawSerpentHead = (ox, oy, sc, rot) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.scale(sc, sc);

      ctx.beginPath();
      ctx.moveTo(-10, 44); ctx.quadraticCurveTo(-18, 16, -8, -4);
      ctx.lineTo(8, -4); ctx.quadraticCurveTo(18, 16, 10, 44); ctx.closePath();
      ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 2);

      if (tr.variant % 2 === 0 && sc >= 0.9) {
        ctx.beginPath();
        ctx.moveTo(-10, -14); ctx.quadraticCurveTo(-34, -4, -18, 22);
        ctx.lineTo(18, 22); ctx.quadraticCurveTo(34, -4, 10, -14); ctx.closePath();
        ctx.fillStyle = tr.skin; ctx.fill(); inkStroke(ctx, 2);
      }

      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.lineTo(19, -12); ctx.lineTo(13, 14);
      ctx.lineTo(0, 22); ctx.lineTo(-13, 14); ctx.lineTo(-19, -12); ctx.closePath();
      ctx.fillStyle = drawHeadGrad(ctx, -19, -30, 19, 22, tr);
      ctx.fill(); inkStroke(ctx, 2.2);

      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 21); ctx.lineTo(0, 31);
      ctx.lineTo(-4, 36); ctx.moveTo(0, 31); ctx.lineTo(4, 36);
      ctx.stroke();

      drawGlowingEye(ctx, -8.5, -6, 4.4, 2.8, tr.eye, true);
      drawGlowingEye(ctx, 8.5, -6, 4.4, 2.8, tr.eye, true);
      ctx.restore();
    };

    if (tr.isMultiHead) {
      drawSerpentHead(-24, 6, 0.64, -0.32);
      drawSerpentHead(24, 6, 0.64, 0.32);
      drawSerpentHead(0, -6, 0.84, 0);
    } else {
      drawSerpentHead(0, 0, 1, 0);
    }
    ctx.restore();
  };

  ARCHETYPES.avian_griffon = function (ctx, tr) {
    drawBackWings(ctx, tr.skinDark, true);
    ctx.save();
    ctx.translate(64, 68);

    ctx.beginPath();
    ctx.moveTo(-24, 46); ctx.quadraticCurveTo(-20, 12, -16, -6);
    ctx.lineTo(16, -6); ctx.quadraticCurveTo(20, 12, 24, 46); ctx.closePath();
    ctx.fillStyle = tr.skin; ctx.fill(); inkStroke(ctx, 2.1);

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(dir * 10, -24); ctx.lineTo(dir * 26, -38); ctx.lineTo(dir * 18, -14); ctx.closePath();
      ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 1.8);
    });

    ctx.beginPath(); ctx.arc(0, -10, 20, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -10, 20, tr);
    ctx.fill(); inkStroke(ctx, 2.1);

    ctx.beginPath();
    ctx.moveTo(-8, -2); ctx.quadraticCurveTo(0, -8, 8, -2);
    ctx.quadraticCurveTo(6, 16, 0, 24);
    ctx.quadraticCurveTo(-6, 16, -8, -2); ctx.closePath();
    ctx.fillStyle = tr.accent; ctx.fill(); inkStroke(ctx, 2);

    drawGlowingEye(ctx, -9.5, -12, 4.4, 3.2, tr.eye, false);
    drawGlowingEye(ctx, 9.5, -12, 4.4, 3.2, tr.eye, false);
    ctx.restore();
  };

  ARCHETYPES.beast_canine = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    ctx.beginPath();
    ctx.moveTo(-32, 46); ctx.lineTo(-28, 8); ctx.lineTo(-20, -10);
    ctx.lineTo(20, -10); ctx.lineTo(28, 8); ctx.lineTo(32, 46); ctx.closePath();
    ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 2.2);

    drawPointedEars(ctx, 10, -18, 24, -44, tr.skin, "#5c2a2a");

    ctx.beginPath();
    ctx.moveTo(0, -28); ctx.lineTo(22, -12); ctx.lineTo(18, 6);
    ctx.lineTo(10, 24); ctx.lineTo(0, 28); ctx.lineTo(-10, 24);
    ctx.lineTo(-18, 6); ctx.lineTo(-22, -12); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -22, -28, 22, 28, tr);
    ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath(); ctx.moveTo(-6, 12); ctx.lineTo(6, 12); ctx.lineTo(0, 19); ctx.closePath();
    ctx.fillStyle = "#18100c"; ctx.fill();

    drawFangs(ctx, 21, 7, 8, false);
    drawGlowingEye(ctx, -9.5, -8, 4.4, 3, tr.eye, false);
    drawGlowingEye(ctx, 9.5, -8, 4.4, 3, tr.eye, false);
    ctx.restore();
  };

  ARCHETYPES.beast_feline_bear = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    ctx.beginPath();
    ctx.arc(0, 4, 34, 0, Math.PI * 2);
    ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 2.2);

    drawRoundEars(ctx, 20, -24, 9.5, tr.skin, tr.skinDark);

    ctx.beginPath(); ctx.ellipse(0, -2, 24, 23, 0, 0, Math.PI * 2);
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, -2, 24, tr);
    ctx.fill(); inkStroke(ctx, 2.2);

    ctx.beginPath(); ctx.ellipse(0, 10, 12, 9.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.skinLight; ctx.fill(); inkStroke(ctx, 1.8);

    ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(6, 5); ctx.lineTo(0, 12); ctx.closePath();
    ctx.fillStyle = "#18100c"; ctx.fill();

    drawFangs(ctx, 16, 6.5, 7, false);
    drawGlowingEye(ctx, -9.5, -8, 4.4, 3.1, tr.eye, tr.pupilSlit);
    drawGlowingEye(ctx, 9.5, -8, 4.4, 3.1, tr.eye, tr.pupilSlit);
    ctx.restore();
  };

  ARCHETYPES.ooze = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 72);

    ctx.beginPath();
    ctx.moveTo(-36, 28);
    ctx.bezierCurveTo(-40, 2, -26, -34, 0, -36);
    ctx.bezierCurveTo(26, -34, 40, 2, 36, 28);
    ctx.quadraticCurveTo(18, 36, 0, 32);
    ctx.quadraticCurveTo(-18, 36, -36, 28);
    ctx.closePath();

    ctx.globalAlpha = 0.88;
    ctx.fillStyle = drawRadialHeadGrad(ctx, 0, 4, 38, tr);
    ctx.fill();
    ctx.globalAlpha = 1;
    inkStroke(ctx, 2.2);

    ctx.fillStyle = "rgba(255,255,255,0.28)";
    [[-12, -10, 6], [10, 4, 5], [-4, 14, 4], [14, -14, 3.5]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    });

    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-6, -8, 18, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
    ctx.restore();
  };

  ARCHETYPES.plant = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    ctx.strokeStyle = "#4a2c16"; ctx.lineWidth = 4.2; ctx.lineCap = "round";
    [[-14, -24, -34, -44], [-4, -28, -12, -48], [6, -28, 14, -48], [14, -24, 34, -44]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x2, y2, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = tr.skin; ctx.fill(); inkStroke(ctx, 1.5);
    });

    ctx.beginPath();
    ctx.moveTo(-26, 44); ctx.quadraticCurveTo(-24, 4, -20, -24);
    ctx.quadraticCurveTo(0, -32, 20, -24);
    ctx.quadraticCurveTo(24, 4, 26, 44); ctx.closePath();
    const g = ctx.createLinearGradient(-26, 0, 26, 0);
    g.addColorStop(0, "#7c5230"); g.addColorStop(0.5, "#59381d"); g.addColorStop(1, "#382110");
    ctx.fillStyle = g; ctx.fill(); inkStroke(ctx, 2.3);

    ctx.strokeStyle = "#26150a"; ctx.lineWidth = 1.4;
    [-12, 0, 12].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -22); ctx.lineTo(x + 2, 36); ctx.stroke(); });

    drawGlowingEye(ctx, -9, -6, 4.5, 3, tr.eye, false);
    drawGlowingEye(ctx, 9, -6, 4.5, 3, tr.eye, false);

    ctx.beginPath(); ctx.moveTo(-10, 12); ctx.lineTo(-4, 16); ctx.lineTo(4, 13); ctx.lineTo(10, 16);
    ctx.strokeStyle = "#180d06"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  };

  ARCHETYPES.humanoid = function (ctx, tr) {
    ctx.save();
    ctx.translate(64, 68);

    drawShoulders(ctx, tr.isArmored ? "#64748b" : (tr.isCaster ? "#3b1c5a" : "#5c3820"), 38, 8);

    if (tr.isCaster) {
      ctx.beginPath();
      ctx.moveTo(-26, 12); ctx.quadraticCurveTo(-28, -32, 0, -40);
      ctx.quadraticCurveTo(28, -32, 26, 12); ctx.closePath();
      ctx.fillStyle = "#2d1247"; ctx.fill(); inkStroke(ctx, 2.1);
    }

    ctx.beginPath(); ctx.ellipse(0, -8, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = tr.skin; ctx.fill(); inkStroke(ctx, 2.1);

    if (tr.isArmored && !tr.isCaster) {
      ctx.beginPath(); ctx.arc(0, -12, 18.5, Math.PI, 0);
      ctx.lineTo(18.5, -2); ctx.lineTo(11, -6); ctx.lineTo(-11, -6); ctx.lineTo(-18.5, -2); ctx.closePath();
      ctx.fillStyle = "#94a3b8"; ctx.fill(); inkStroke(ctx, 1.9);
      ctx.fillStyle = tr.accent; ctx.fillRect(-2, -31, 4, 24);
    } else if (!tr.isCaster) {
      ctx.beginPath(); ctx.arc(0, -14, 18, Math.PI * 0.95, Math.PI * 2.05); ctx.closePath();
      ctx.fillStyle = tr.skinDark; ctx.fill(); inkStroke(ctx, 1.8);
    }

    drawGlowingEye(ctx, -6.5, -8, 3.6, 2.4, tr.isCaster ? tr.eye : "#fef3c7", false);
    drawGlowingEye(ctx, 6.5, -8, 3.6, 2.4, tr.isCaster ? tr.eye : "#fef3c7", false);
    drawScarOverlay(ctx, tr);

    ctx.strokeStyle = "#18100c"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(6, 4); ctx.stroke();

    if (tr.isCrowned) drawPortraitCrown(ctx, -31, "#eab308");
    ctx.restore();
  };

  ARCHETYPES.monstrosity = function (ctx, tr) {
    if (tr.isWinged) drawBackWings(ctx, tr.skinDark, false);
    ctx.save();
    ctx.translate(64, 68);

    if (tr.hornStyle % 2 === 0) {
      drawHornsPair(ctx, { xBase: 16, yBase: -14, cx: 38, cy: -16, xTip: 34, yTip: -40, color: "#dfd5c0" });
    } else {
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -18); ctx.lineTo(dir * 34, -34); ctx.lineTo(dir * 24, -6); ctx.closePath();
        ctx.fillStyle = "#dfd5c0"; ctx.fill(); inkStroke(ctx, 1.9);
      });
    }

    drawShoulders(ctx, tr.skinDark, 34, 4);

    ctx.beginPath();
    ctx.moveTo(0, -30); ctx.lineTo(24, -14); ctx.lineTo(20, 12);
    ctx.lineTo(12, 26); ctx.lineTo(-12, 26); ctx.lineTo(-20, 12); ctx.lineTo(-24, -14); ctx.closePath();
    ctx.fillStyle = drawHeadGrad(ctx, -24, -30, 24, 26, tr);
    ctx.fill(); inkStroke(ctx, 2.3);

    drawGlowingEye(ctx, -10, -6, 4.8, 3.2, tr.eye, true);
    drawGlowingEye(ctx, 10, -6, 4.8, 3.2, tr.eye, true);
    if (tr.variant === 3) drawGlowingEye(ctx, 0, -17, 3.8, 2.8, tr.eye, true);

    ctx.beginPath(); ctx.moveTo(-12, 13); ctx.lineTo(12, 13); ctx.lineTo(8, 21); ctx.lineTo(-8, 21); ctx.closePath();
    ctx.fillStyle = "#1b090e"; ctx.fill(); inkStroke(ctx, 1.7);
    ctx.fillStyle = "#fef9c3";
    [-7, -2, 2, 7].forEach((x) => {
      ctx.beginPath(); ctx.moveTo(x - 1.8, 13); ctx.lineTo(x, 19); ctx.lineTo(x + 1.8, 13); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  };

  /* --------------------------------------------------------------------------
     7. ACABAMENTO DE BESTIÁRIO TÁTIL v8.1, EFEITOS FRONTAIS & PIPELINE 256×256
     -------------------------------------------------------------------------- */
  function applyCreatureTactilePass(ctx, tr) {
    const matApi = getMaterials();
    if (!matApi || typeof matApi.applySurface !== "function") return;

    let matName = "gouache";
    let blend = "multiply";
    let alpha = 0.24;
    let scale = 0.44;

    if (tr.typeKey === "constructo") {
      matName = "metal";
      blend = "overlay";
      alpha = 0.26;
      scale = 0.36;
    } else if (tr.typeKey === "gigante" || tr.typeKey === "elemental") {
      matName = "stone";
      blend = "soft-light";
      alpha = 0.28;
      scale = 0.40;
    } else if (tr.typeKey === "planta") {
      matName = "wood";
      blend = "multiply";
      alpha = 0.26;
      scale = 0.42;
    }

    matApi.applySurface(ctx, matName, {
      x: 4,
      y: 4,
      w: BASE_SIZE - 8,
      h: BASE_SIZE - 8,
      blend,
      alpha,
      scale
    });

    // Iluminação direcional quente sutil (sensação de pintura a óleo / guache)
    ctx.save();
    const lg = ctx.createLinearGradient(0, 0, BASE_SIZE, BASE_SIZE);
    lg.addColorStop(0, "rgba(255, 244, 218, 0.14)");
    lg.addColorStop(0.5, "rgba(255, 244, 218, 0)");
    lg.addColorStop(1, "rgba(18, 10, 5, 0.20)");
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = lg;
    ctx.fillRect(4, 4, BASE_SIZE - 8, BASE_SIZE - 8);
    ctx.restore();
  }

  function drawCreatureFrontEffects(ctx, tr) {
    if (!tr.aura && !tr.isLegendary) return;
    const rng = makeRng((tr.seed ^ 0x7a1c) >>> 0);
    ctx.save();

    if (tr.aura) {
      const col = tr.aura.hi;
      ctx.fillStyle = col;
      ctx.shadowColor = tr.aura.main;
      ctx.shadowBlur = 5;
      for (let i = 0; i < 6; i++) {
        const px = 16 + rng() * 96;
        const py = 16 + rng() * 96;
        const pr = 1.6 + rng() * 2.2;
        ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    if (tr.isLegendary) {
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.4;
      [[9, 9, 1, 1], [119, 9, -1, 1], [9, 119, 1, -1], [119, 119, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * 14); ctx.lineTo(x, y); ctx.lineTo(x + dx * 14, y);
        ctx.stroke();
      });
    }
    ctx.restore();
  }

  function drawPortraitFrameBorder(ctx, tr) {
    ctx.save();
    const borderCol = tr.isLegendary
      ? "#eab308"
      : (tr.crNum >= 10 ? "#c2410c" : tr.baseStyle.border);

    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(3.5, 3.5, BASE_SIZE - 7, BASE_SIZE - 7);

    ctx.strokeStyle = "rgba(255, 240, 200, 0.25)";
    ctx.lineWidth = 1.1;
    ctx.strokeRect(8, 8, BASE_SIZE - 16, BASE_SIZE - 16);

    if (tr.isLegendary) {
      ctx.fillStyle = "rgba(18, 11, 9, 0.78)";
      rrPath(ctx, 44, 108, 40, 13, 6);
      ctx.fill();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 8.5px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("👑 CHEFE", 64, 114.8);
    }
    ctx.restore();
  }

  function renderToCanvas(canvas, monster, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tr = extractCreatureTraits(monster);
    const W = canvas.width || RENDER_SIZE;
    const H = canvas.height || RENDER_SIZE;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.scale(W / BASE_SIZE, H / BASE_SIZE);

    drawPortraitFrameBg(ctx, tr);

    const drawer = ARCHETYPES[tr.archetype] || ARCHETYPES.monstrosity;
    ctx.save();
    if (tr.isSpectral) {
      ctx.shadowColor = "rgba(56, 189, 248, 0.8)";
      ctx.shadowBlur = 9;
    } else {
      ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
    }
    drawer(ctx, tr);
    ctx.restore();

    applyCreatureTactilePass(ctx, tr);
    drawCreatureFrontEffects(ctx, tr);
    drawPortraitFrameBorder(ctx, tr);
    ctx.restore();
  }

  function renderRawPortrait(ctx, archetypeKey, monster) {
    if (!ctx) return false;
    const tr = extractCreatureTraits(monster || { name: archetypeKey });
    const key = ARCHETYPES[archetypeKey] ? archetypeKey : tr.archetype;
    const drawer = ARCHETYPES[key];
    if (!drawer) return false;
    drawer(ctx, tr);
    return true;
  }

  function buildCacheKey(monster) {
    const m = monster || {};
    const tr = extractCreatureTraits(m);
    const matApi = getMaterials();
    const mTag = matApi && typeof matApi.getDiagnostics === "function" ? matApi.getDiagnostics().realCount : 0;
    return `c81|${tr.sig}|${norm(m.name || "")}|${m.cr || 0}|p${loadedPacks.length}|m${mTag}`;
  }

  function getCreatureDataUrl(monster, opts) {
    const key = buildCacheKey(monster);
    if (portraitCache.has(key)) return portraitCache.get(key);

    const cv = global.document && typeof global.document.createElement === "function"
      ? global.document.createElement("canvas")
      : null;
    if (!cv) return "";

    cv.width = RENDER_SIZE;
    cv.height = RENDER_SIZE;
    renderToCanvas(cv, monster, opts);

    const url = cv.toDataURL("image/png");
    if (portraitCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = portraitCache.keys().next().value;
      if (oldestKey) portraitCache.delete(oldestKey);
    }
    portraitCache.set(key, url);
    return url;
  }

  function escAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderThumbHtml(monster, opts) {
    const o = opts || {};
    const size = Math.max(24, parseInt(o.size, 10) || 44);
    const src = getCreatureDataUrl(monster, o);
    if (!src) return "";
    const alt = escAttr((monster && monster.name) || "Criatura");
    const cls = escAttr(o.className || "creature-art-thumb");
    const radius = o.round ? "50%" : "8px";
    return `<img src="${src}" alt="${alt}" width="${size}" height="${size}" class="${cls}" style="width:${size}px; height:${size}px; border-radius:${radius}; flex-shrink:0; object-fit:cover; display:block; box-shadow:0 2px 5px rgba(0,0,0,0.32);">`;
  }

  function clearCache() {
    portraitCache.clear();
  }

  /* ---- HELPERS COMPARTILHADOS COM OS 8 PACKS (`creatures-pack*.js`) ---- */
  const HELPERS = {
    inkStroke,
    rrPath,
    drawGlowingEye,
    drawBackWings,
    drawPortraitCrown,
    drawFurTufts,
    drawScalesPatch,
    drawShoulders,
    drawHeadGrad,
    drawRadialHeadGrad,
    drawHornsPair,
    drawFangs,
    drawWhiskers,
    drawPointedEars,
    drawRoundEars,
    drawManeRing,
    drawCollarArmor,
    drawScarOverlay,
    drawSparkle,
    shadeHex,
    tintHex,
    hexToRgb,
    norm,
    hashFnv1a,
    makeRng
  };

  /* --------------------------------------------------------------------------
     8. EXPORTAÇÃO PÚBLICA & REGISTRO DE PACKS (`LIVRO_ALMA_CREATURE_ART` v8.1.0)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "8.1.0",
    BASE_SIZE,
    RENDER_SIZE,
    TYPE_STYLES,
    ARCHETYPE_LABELS,
    ARCHETYPE_KEYS: Object.keys(ARCHETYPES),
    LOADED_PACKS: loadedPacks,
    HELPERS,

    registerArchetypes(newArchetypes, newLabels, packMeta) {
      if (!newArchetypes || typeof newArchetypes !== "object") return 0;
      let count = 0;
      Object.keys(newArchetypes).forEach((key) => {
        if (typeof newArchetypes[key] === "function") {
          ARCHETYPES[key] = newArchetypes[key];
          count++;
        }
      });
      if (newLabels && typeof newLabels === "object") {
        Object.keys(newLabels).forEach((key) => {
          if (newLabels[key]) ARCHETYPE_LABELS[key] = String(newLabels[key]);
        });
      }
      if (packMeta && packMeta.id && !loadedPacks.some((p) => p.id === packMeta.id)) {
        loadedPacks.push({
          id: String(packMeta.id),
          label: String(packMeta.label || packMeta.id),
          count,
          version: String(packMeta.version || "8.1.0")
        });
      }
      API.ARCHETYPE_KEYS = Object.keys(ARCHETYPES);
      portraitCache.clear();
      return count;
    },

    hasArchetype: (key) => Boolean(key && ARCHETYPES[key]),
    getStats: () => ({
      version: API.VERSION,
      archetypeCount: Object.keys(ARCHETYPES).length,
      materialsActive: Boolean(getMaterials()),
      cacheSize: portraitCache.size,
      packs: loadedPacks.slice()
    }),

    resolveArchetype,
    extractCreatureTraits,
    renderToCanvas,
    renderRawPortrait,
    getCreatureDataUrl,
    renderThumbHtml,
    clearCache
  };

  global.LIVRO_ALMA_CREATURE_ART = API;
})(window);
