/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 1, ENTREGA 06: GLOSSÁRIO VIVO CLICÁVEL INLINE
   Arquivo: js/core/glossary-inline.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/audio-ambiente.js (LIVRO_ALMA_AUDIO)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/regras-maestrias.js (GRIMORIO_REGRAS)
     - data/codex/glossario-iniciante.js (LIVRO_ALMA_GLOSSARIO)
     - data/oficina/modificacoes.js (GRIMORIO_MODS)
     - data/oficina/registro-oficina.js / data/materiais.js (GRIMORIO_MATERIAIS)
     - data/magias/motor-magias.js (LIVRO_ALMA_MAGIAS)
   Responsabilidades (Fix B0.4):
     - Indexação unificada de termos (Glossário Base 5.5e + Glossário Iniciante +
       15 Maestrias + 25 Propriedades + 25 Modificações + Materiais visíveis)
     - Realce inline clicável (`.kw-link`) seguro para acentos em PT-BR e siglas
       em maiúsculas (CA, CD, BP, TR, PV, PDE), tanto via `annotateText()` quanto
       por varredura automática leve (`MutationObserver` com debounce) nos textos
       de efeitos e descrições
     - Delegação global de clique/teclado (`Enter`/`Space`) abrindo o card do
       verbete instantaneamente + Modal completo de consulta (`openGlossaryModal`)
     - Respeita `uiPrefs.beginnerMode` (desativa/limpa realces ao desligar)
     - Proteção Zero-Spoiler em Materiais (Tiers D/C + desbloqueados fora do GM)
     - Campos com `id` e `name` (B0.1) e ícones 100% compatíveis no Windows 10 (B0.2)
   ============================================================================ */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     1. DICIONÁRIO NUCLEAR 5.5e & REGRAS DA CAMPANHA (SEMPRE DISPONÍVEL)
     -------------------------------------------------------------------------- */
  const CORE_TERMS = [
    // Combate & Testes d20
    { term: "Vantagem", category: "Combate", badge: "Teste d20", autoLink: true,
      desc: "Role 2d20 e use o maior resultado. Qualquer Vantagem e qualquer Desvantagem simultâneas se cancelam, voltando a 1d20 normal." },
    { term: "Desvantagem", category: "Combate", badge: "Teste d20", autoLink: true,
      desc: "Role 2d20 e use o menor resultado. Qualquer Desvantagem e qualquer Vantagem simultâneas se cancelam." },
    { term: "Inspiração Heroica", category: "Combate", badge: "5.5e", autoLink: true,
      desc: "Recurso especial (máximo 1 guardado): permite rerrolar qualquer dado recém-jogado (ataque, teste de habilidade, TR ou dano) e ficar com o novo resultado." },
    { term: "Ataque de Oportunidade", aliases: ["Ataques de Oportunidade"], category: "Combate", badge: "Reação", autoLink: true,
      desc: "Quando um inimigo visível sai voluntariamente do seu alcance corpo a corpo sem usar Desengajar, você pode gastar sua Reação para fazer 1 ataque corpo a corpo contra ele." },
    { term: "Ação Bônus", category: "Combate", badge: "Turno", autoLink: true,
      desc: "Uma ação rápida adicional no seu turno, disponível apenas quando uma habilidade, magia, talento ou propriedade (como Leve) especificar seu uso. Limite: 1 por turno." },
    { term: "Reação", aliases: ["Reações"], category: "Combate", badge: "Turno", autoLink: true,
      desc: "Resposta instantânea a um gatilho específico (no seu turno ou no de outra criatura). Você tem 1 Reação por rodada e a recupera no início do seu próximo turno." },
    { term: "Teste de Resistência", aliases: ["Testes de Resistência"], category: "Combate", badge: "TR", autoLink: true,
      desc: "Rolagem de 1d20 + modificador do atributo exigido (+ BP se proficiente) para evitar ou reduzir efeitos nocivos contra uma Classe de Dificuldade (CD)." },
    { term: "Teste contra a Morte", aliases: ["Testes contra a Morte"], category: "Combate", badge: "0 PV", autoLink: true,
      desc: "No início do turno com 0 PV: role 1d20 (10+ = sucesso; 9− = falha). 3 sucessos estabilizam; 3 falhas matam. 20 natural levanta com 1 PV; 1 natural conta 2 falhas." },
    { term: "Meia Cobertura", category: "Combate", badge: "+2 CA / TR DES", autoLink: true,
      desc: "Obstáculo que cobre pelo menos metade do corpo concede +2 na Classe de Armadura (CA) e +2 em Testes de Resistência de Destreza." },
    { term: "Três-Quartos de Cobertura", category: "Combate", badge: "+5 CA / TR DES", autoLink: true,
      desc: "Obstáculo que cobre cerca de três quartos do corpo concede +5 na Classe de Armadura (CA) e +5 em Testes de Resistência de Destreza." },
    { term: "Terreno Difícil", category: "Combate", badge: "Movimento", autoLink: true,
      desc: "Cada 1,5 m movido em Terreno Difícil custa 3 m do seu deslocamento (custo dobrado)." },
    { term: "Desengajar", category: "Combate", badge: "Ação", autoLink: true,
      desc: "Ação que impede seu movimento de provocar Ataques de Oportunidade pelo restante do turno." },
    { term: "Disparada", category: "Combate", badge: "Ação", autoLink: true,
      desc: "Ação que concede deslocamento adicional igual ao seu Deslocamento atual neste turno." },
    { term: "Acerto Crítico", aliases: ["Acertos Críticos"], category: "Combate", badge: "20 Natural", autoLink: true,
      desc: "Tirar 20 natural no ataque acerta automaticamente e dobra todos os dados de dano rolados no golpe (somando modificadores fixos apenas uma vez)." },

    // Siglas (Case-Sensitive para evitar falsos positivos em palavras comuns)
    { term: "CA", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Classe de Armadura: número mínimo que uma jogada de ataque inimiga precisa igualar ou superar para acertar você." },
    { term: "CD", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Classe de Dificuldade: valor alvo que um teste de habilidade ou Teste de Resistência precisa igualar ou superar para ter sucesso." },
    { term: "BP", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Bônus de Proficiência (+2 no Nv.1–4, +3 no Nv.5–8, +4 no Nv.9–12, +5 no Nv.13–16, +6 no Nv.17–20), somado a ataques, perícias, ferramentas e TRs proficientes." },
    { term: "TR", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Teste de Resistência: 1d20 + modificador do atributo (+ BP se proficiente) contra a CD de uma magia, armadilha ou habilidade." },
    { term: "PV", category: "Combate", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Pontos de Vida: medida da vitalidade atual e máxima do personagem. Ao chegar a 0 PV, cai Inconsciente e inicia Testes contra a Morte." },
    { term: "PDE", category: "Ofícios & Economia", badge: "Sigla", autoLink: true, caseSensitive: true,
      desc: "Preço do Equipamento base usado pela Oficina NPC: Valor Final = (PDE Base + Modificações) × Multiplicador do Material." },

    // Condições 5.5e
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

    // Magia & Descansos
    { term: "Concentração", category: "Magia", badge: "Conjuração", autoLink: true,
      desc: "Você só pode manter 1 magia de Concentração por vez. Ao sofrer dano, faça TR de Constituição (CD = maior entre 10 ou metade do dano sofrido) para não perdê-la." },
    { term: "Ritual", category: "Magia", badge: "Conjuração", autoLink: true,
      desc: "Permite conjurar uma magia com a marcação Ritual gastando +10 minutos extras sem consumir nenhum Espaço de Magia." },
    { term: "Magia de Pacto", category: "Magia", badge: "Bruxo / Xamã", autoLink: true,
      desc: "Espaços de magia conjurados sempre no maior círculo disponível do pacto e recuperados totalmente após um Descanso Curto." },
    { term: "Descanso Curto", category: "Descanso & Carga", badge: "1 Hora", autoLink: true,
      desc: "Pausa de 1 hora que permite gastar Dados de Vida (+CON) para curar PV, recuperar Magia de Pacto, recursos curtos e 1 carga de Relíquia Grau III+." },
    { term: "Descanso Longo", category: "Descanso & Carga", badge: "8h / 4h Elfo", autoLink: true,
      desc: "Repouso de 8 horas (4h para Elfos) que restaura 100% dos PV, 100% dos Dados de Vida, todos os Espaços de Magia, cargas de Relíquias e remove 1 nível de Exaustão." },

    // Ofícios, Economia & Regras da Campanha
    { term: "Sintonização", category: "Ofícios & Economia", badge: "Limite 3", autoLink: true,
      desc: "Vínculo mágico com um item (1 Descanso Curto). Limite padrão de 3 itens simultâneos (Artífice amplia para 4/5/6 nos Níveis 10/14/18)." },
    { term: "Sobrecarga", category: "Descanso & Carga", badge: "10×(FOR+CON) kg", autoLink: true,
      desc: "Ocorre quando o peso pessoal excede 10 × (FOR + CON) kg (× porte). Reduz deslocamento em −3 m / −6 m, aplica Desvantagem física em carga pesada e exige TR de CON ao viajar." },
    { term: "High Loot", category: "Ofícios & Economia", badge: "Regra v4.2", autoLink: true,
      desc: "Modo padrão da campanha: Relíquias concedem +1 de Atributo nos Graus I, III e V (omitindo os bônus de atributo nos Graus II e IV para equilíbrio)." },
    { term: "Anti-Combo", category: "Ofícios & Economia", badge: "Relíquias", autoLink: true,
      desc: "Cada personagem pode manter apenas 1 Relíquia desperta em Grau II ou superior simultaneamente (múltiplos itens em Grau I continuam liberados)." },
    { term: "Orbe de Essência", aliases: ["Orbes de Essência"], category: "Ofícios & Economia", badge: "Oficina NPC", autoLink: true,
      desc: "Catalisador mágico entregue ao artesão NPC para encantar equipamentos pagando apenas 1× o custo base em vez de 3× somente em moedas." },
    { term: "Óleo de Linhaça", aliases: ["Óleo de Linhaça Fervido"], category: "Ofícios & Economia", badge: "Manutenção", autoLink: true,
      desc: "Frasco de 1 po (5 usos). Protege equipamento por 7 dias contra umidade/oxidação e anula o primeiro teste de desgaste causado por acerto crítico." }
  ];

  /* --------------------------------------------------------------------------
     2. ESTADO DO ÍNDICE, REGEX COMPILADA & GUARDAS DE DOM
     -------------------------------------------------------------------------- */
  const WORD_CHAR_RE = /[A-Za-z0-9À-ÖØ-öø-ÿ_]/;

  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION",
    "BUTTON", "A", "CODE", "PRE", "CANVAS", "SVG", "H1", "H2", "LABEL", "KBD"
  ]);

  const SKIP_CLASS_SELECTOR = ".kw-link, .no-glossary, .badge, .tag-chip, .mini-label, .vital-pill, .combat-box-lbl, .seg-btn, .book-tab, .char-subtab";

  const AUTO_SCAN_SELECTOR = [
    ".parchment-box p",
    ".parchment-box li",
    ".codex-entry p",
    ".evo-block p",
    ".evo-block li",
    ".grau-detail p",
    ".grau-detail li",
    ".features-stack .muted-note",
    ".spells-list .spell-desc",
    ".service-card p",
    ".modal-body p",
    ".modal-body li"
  ].join(", ");

  let indexReady = false;
  let termsList = [];           // Lista completa para o modal do Glossário
  let lookupMap = {};           // norm(alias) -> entry
  let exactCaseMap = {};        // exact alias -> entry (para siglas)
  let autoLinkRegex = null;     // RegExp compilada (maior termo primeiro)

  let initialized = false;
  let observer = null;
  let isAnnotating = false;
  let scanTimer = null;
  const pendingRoots = new Set();

  /* --------------------------------------------------------------------------
     3. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getAudio()   { return global.LIVRO_ALMA_AUDIO || global.GRIMORIO_VISUAL_AUDIO || null; }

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

  /* --------------------------------------------------------------------------
     4. CONSTRUÇÃO DO ÍNDICE UNIFICADO (COM PROTEÇÃO ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function registerEntry(raw) {
    if (!raw || !raw.term) return;
    const key = norm(raw.term);
    if (!key) return;

    const entry = {
      id: raw.id || `gl_${key.replace(/[^a-z0-9]+/g, "_")}`,
      term: String(raw.term).trim(),
      aliases: Array.isArray(raw.aliases) ? raw.aliases.filter(Boolean) : [],
      category: raw.category || "Regras 5.5e",
      badge: raw.badge || raw.category || "Glossário",
      desc: raw.desc || "",
      bodyHtml: raw.bodyHtml || "",
      autoLink: raw.autoLink !== false,
      caseSensitive: Boolean(raw.caseSensitive)
    };

    if (!lookupMap[key]) {
      termsList.push(entry);
    } else {
      // Substitui apenas se a nova entrada trouxer descrição mais rica
      const prev = lookupMap[key];
      if ((entry.desc.length + entry.bodyHtml.length) > (prev.desc.length + prev.bodyHtml.length)) {
        const idx = termsList.indexOf(prev);
        if (idx >= 0) termsList[idx] = entry;
      } else {
        return;
      }
    }

    const forms = [entry.term].concat(entry.aliases);
    forms.forEach((f) => {
      const clean = String(f || "").trim();
      if (!clean) return;
      if (entry.caseSensitive) {
        exactCaseMap[clean] = entry;
      }
      lookupMap[norm(clean)] = entry;
    });
  }

  function rebuildIndex() {
    termsList = [];
    lookupMap = {};
    exactCaseMap = {};

    // 1. Termos nucleares 5.5e e da Campanha
    CORE_TERMS.forEach(registerEntry);

    // 2. Banco dedicado `data/codex/glossario-iniciante.js` (se carregado)
    const extGloss = global.LIVRO_ALMA_GLOSSARIO;
    if (extGloss) {
      const extArr = Array.isArray(extGloss.TERMS) ? extGloss.TERMS
        : Array.isArray(extGloss.LIST) ? extGloss.LIST
        : Array.isArray(extGloss.ENTRIES) ? extGloss.ENTRIES
        : [];
      extArr.forEach((it) => {
        if (!it || !(it.term || it.name || it.title)) return;
        registerEntry({
          term: it.term || it.name || it.title,
          aliases: it.aliases || [],
          category: it.category || "Iniciante",
          badge: it.badge || it.category || "Glossário",
          desc: it.desc || it.summary || it.text || it.definition || "",
          autoLink: it.autoLink !== false
        });
      });
    }

    // 3. 15 Maestrias & 25 Propriedades (`data/codex/regras-maestrias.js`)
    const regras = global.GRIMORIO_REGRAS;
    if (regras) {
      if (regras.MASTERIES_DB) {
        Object.keys(regras.MASTERIES_DB).forEach((k) => {
          const m = regras.MASTERIES_DB[k];
          if (!m || !m.name) return;
          registerEntry({
            id: `mast_${norm(m.name)}`,
            term: m.name,
            aliases: m.aliases || [],
            category: "Maestrias",
            badge: `⚡ Maestria • ${m.trigger || "5.5e"}`,
            desc: m.fullText || m.summary || "",
            autoLink: norm(m.name).length >= 4 && !["forma"].includes(norm(m.name))
          });
        });
      }
      if (regras.PROPERTIES_DB) {
        Object.keys(regras.PROPERTIES_DB).forEach((k) => {
          const p = regras.PROPERTIES_DB[k];
          if (!p || !p.name) return;
          // Evita transformar palavras comuns curtas demais em links ruidosos (como "Leve")
          const low = norm(p.name);
          const noisyWords = ["leve", "pesada", "especial", "distancia", "espaco", "alcance", "retorno"];
          registerEntry({
            id: `prop_${low}`,
            term: p.name,
            category: "Propriedades",
            badge: `📌 ${p.category || "Propriedade"}`,
            desc: p.fullText || p.summary || "",
            autoLink: !noisyWords.includes(low) && low.length >= 5
          });
        });
      }
    }

    // 4. 25 Modificações (`GRIMORIO_MODS`)
    const modsApi = global.GRIMORIO_MODS;
    if (modsApi && Array.isArray(modsApi.LIST)) {
      modsApi.LIST.forEach((mod) => {
        if (!mod || !mod.name) return;
        const low = norm(mod.name);
        const skipAuto = ["tensao", "espaco", "retorno", "arremesso", "alcance", "flexivel", "montaria", "protese", "rajada"];
        registerEntry({
          id: `mod_${mod.id}`,
          term: mod.name,
          category: "Ofícios & Economia",
          badge: `⚙️ Modificação • ${mod.costPo > 0 ? `+${mod.costPo} po` : "Grátis"}`,
          desc: `${mod.effect || ""}${mod.compatLabel ? ` (Compatível: ${mod.compatLabel})` : ""}`,
          autoLink: !skipAuto.includes(low) && mod.name.length >= 8
        });
      });
    }

    // 5. Materiais Especiais (respeitando Zero-Spoiler: Tiers D/C + desbloqueados fora do GM)
    const matApi = global.GRIMORIO_MATERIAIS;
    if (matApi && Array.isArray(matApi.LIST)) {
      const gm = isGm();
      const prof = getActiveProf();
      const unlockedIds = (prof && prof.character && Array.isArray(prof.character.unlockedMaterialIds))
        ? prof.character.unlockedMaterialIds
        : [];
      const commonMaterialsNoAuto = ["ferro", "aco", "cobre", "bronze", "prata", "ouro", "pedra", "osso", "carvalho", "couro"];

      matApi.LIST.forEach((mat) => {
        if (!mat || !mat.name) return;
        const t = String(mat.tier || "C").toUpperCase();
        const visible = gm || t === "D" || t === "C" || unlockedIds.includes(mat.id);
        if (!visible) return;
        const effectsHtml = Array.isArray(mat.effects) && mat.effects.length
          ? `<ul>${mat.effects.map((ef) => `<li><strong>${esc(ef.scope)}:</strong> ${esc(ef.text)}</li>`).join("")}</ul>`
          : "";
        registerEntry({
          id: `mat_${mat.id}`,
          term: mat.name,
          category: "Materiais",
          badge: `💎 Tier ${t} • ${mat.family || "Material"} • Dureza ${mat.hardness || "d6"}`,
          desc: mat.description || mat.shortDesc || mat.property || "",
          bodyHtml: `<p>${esc(mat.description || mat.shortDesc || mat.property || "")}</p>${effectsHtml}`,
          autoLink: !commonMaterialsNoAuto.includes(norm(mat.name)) && mat.name.length >= 6
        });
      });
    }

    // Compila uma única RegExp ordenada do termo mais longo para o mais curto
    const surfaceForms = [];
    const seenPattern = new Set();

    termsList.forEach((entry) => {
      if (!entry.autoLink) return;
      [entry.term].concat(entry.aliases || []).forEach((f) => {
        const clean = String(f || "").trim();
        if (!clean || clean.length < 2) return;
        const pKey = entry.caseSensitive ? `CS:${clean}` : `CI:${norm(clean)}`;
        if (seenPattern.has(pKey)) return;
        seenPattern.add(pKey);
        surfaceForms.push(clean);
      });
    });

    surfaceForms.sort((a, b) => b.length - a.length);
    autoLinkRegex = surfaceForms.length
      ? new RegExp(surfaceForms.map(escapeRegex).join("|"), "gi")
      : null;

    indexReady = true;
    return termsList.length;
  }

  /* --------------------------------------------------------------------------
     5. RESOLUÇÃO DE TERMOS (INCLUINDO MAGIAS E `GRIMORIO_REGRAS.findKeyword`)
     -------------------------------------------------------------------------- */
  function lookupTerm(rawTerm) {
    if (!indexReady) rebuildIndex();
    const clean = String(rawTerm || "").trim();
    if (!clean) return null;

    if (exactCaseMap[clean]) return exactCaseMap[clean];

    const key = norm(clean);
    if (lookupMap[key]) return lookupMap[key];

    // Consulta fallback em `GRIMORIO_REGRAS.findKeyword`
    const regras = global.GRIMORIO_REGRAS;
    if (regras && typeof regras.findKeyword === "function") {
      const kw = regras.findKeyword(clean);
      if (kw) {
        return {
          id: `kw_${key}`,
          term: kw.title || clean,
          category: "Regras",
          badge: kw.badge || "Regra",
          desc: "",
          bodyHtml: kw.bodyHtml || ""
        };
      }
    }

    // Consulta fallback no acervo de Magias 5.5e
    const magApi = global.LIVRO_ALMA_MAGIAS;
    if (magApi && typeof magApi.findSpellByName === "function") {
      const sp = magApi.findSpellByName(clean);
      if (sp) {
        const lvlTxt = Number(sp.level) === 0 ? "Truque" : `${sp.level}º Círculo`;
        return {
          id: `sp_${sp.id}`,
          term: sp.name,
          category: "Magia",
          badge: `🔮 ${lvlTxt} • ${sp.school || "Magia"}${sp.concentration ? " • Conc." : ""}`,
          desc: sp.desc || "",
          bodyHtml: `
            <div class="meta-strip" style="margin-bottom:0.4rem;">
              <span><strong>Conjuração:</strong> ${esc(sp.castingTime || "1 Ação")}</span>
              <span><strong>Alcance:</strong> ${esc(sp.range || "—")}</span>
              <span><strong>Duração:</strong> ${esc(sp.duration || "—")}</span>
              <span><strong>Comp.:</strong> ${esc(sp.components || "V, S")}</span>
            </div>
            <p>${esc(sp.desc || "")}</p>
            ${sp.higherLevel ? `<p class="muted-note" style="margin-top:0.35rem;"><strong>Em Círculos Superiores:</strong> ${esc(sp.higherLevel)}</p>` : ""}
          `
        };
      }
    }

    return null;
  }

  /* --------------------------------------------------------------------------
     6. MOTOR DE ANOTAÇÃO INLINE (STRING & DOM SEGURO PARA ACENTOS PT-BR)
     -------------------------------------------------------------------------- */
  function matchEntryForToken(token) {
    if (exactCaseMap[token]) return exactCaseMap[token];
    const entry = lookupMap[norm(token)];
    if (!entry) return null;
    if (entry.caseSensitive && token !== entry.term && !(entry.aliases || []).includes(token)) {
      return null;
    }
    return entry;
  }

  function findMatchesInPlainText(text) {
    if (!autoLinkRegex || !text || text.length < 2) return [];
    const matches = [];
    autoLinkRegex.lastIndex = 0;
    let m;

    while ((m = autoLinkRegex.exec(text)) !== null) {
      const token = m[0];
      const start = m.index;
      const end = start + token.length;

      // Validação de fronteira de palavra compatível com acentuação PT-BR
      const prevChar = start > 0 ? text[start - 1] : "";
      const nextChar = end < text.length ? text[end] : "";
      if ((prevChar && WORD_CHAR_RE.test(prevChar)) || (nextChar && WORD_CHAR_RE.test(nextChar))) {
        continue;
      }

      const entry = matchEntryForToken(token);
      if (!entry) continue;

      matches.push({ start, end, token, entry });
      if (matches.length >= 40) break; // Limite de segurança por bloco de texto
    }
    return matches;
  }

  /**
   * Transforma texto puro em HTML seguro com termos clicáveis (`.kw-link`).
   * Pode ser usado diretamente por qualquer módulo de UI ao renderizar descrições.
   */
  function annotateText(plainText) {
    const raw = String(plainText == null ? "" : plainText);
    if (!raw) return "";
    if (!isBeginnerModeActive()) return esc(raw);
    if (!indexReady) rebuildIndex();

    const matches = findMatchesInPlainText(raw);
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

  function shouldSkipNode(node) {
    if (!node || !node.parentElement) return true;
    let el = node.parentElement;
    while (el && el !== global.document.body) {
      if (SKIP_TAGS.has(el.tagName)) return true;
      if (el.matches && el.matches(SKIP_CLASS_SELECTOR)) return true;
      el = el.parentElement;
    }
    return false;
  }

  function enhanceElementNode(el) {
    if (!el || el.nodeType !== 1) return 0;
    if (SKIP_TAGS.has(el.tagName)) return 0;
    if (el.matches && el.matches(SKIP_CLASS_SELECTOR)) return 0;

    const walker = global.document.createTreeWalker(el, global.NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) {
      if (!cur.nodeValue || cur.nodeValue.trim().length < 2) continue;
      if (shouldSkipNode(cur)) continue;
      textNodes.push(cur);
    }

    let linkedCount = 0;
    textNodes.forEach((tNode) => {
      const text = tNode.nodeValue;
      const matches = findMatchesInPlainText(text);
      if (!matches.length) return;

      const frag = global.document.createDocumentFragment();
      let cursor = 0;
      matches.forEach((m) => {
        if (m.start < cursor) return;
        if (m.start > cursor) {
          frag.appendChild(global.document.createTextNode(text.slice(cursor, m.start)));
        }
        const span = global.document.createElement("span");
        span.className = "kw-link";
        span.setAttribute("role", "button");
        span.setAttribute("tabindex", "0");
        span.setAttribute("data-kw", m.entry.term);
        span.setAttribute("title", `Clique para consultar: ${m.entry.term}`);
        span.textContent = m.token;
        frag.appendChild(span);
        cursor = m.end;
        linkedCount++;
      });

      if (cursor < text.length) {
        frag.appendChild(global.document.createTextNode(text.slice(cursor)));
      }
      if (tNode.parentNode) {
        tNode.parentNode.replaceChild(frag, tNode);
      }
    });

    return linkedCount;
  }

  /**
   * Varre um contêiner DOM (ou apenas os blocos de descrição dentro dele)
   * ativando atalhos clicáveis inline sem re-processar nós já anotados.
   */
  function enhanceContainer(rootEl) {
    if (!isBeginnerModeActive()) return 0;
    if (!indexReady) rebuildIndex();
    const target = rootEl || (global.document && global.document.getElementById("grimoire-cover"));
    if (!target || target.nodeType !== 1) return 0;

    isAnnotating = true;
    let total = 0;
    try {
      const blocks = target.matches && target.matches(AUTO_SCAN_SELECTOR)
        ? [target]
        : Array.from(target.querySelectorAll(AUTO_SCAN_SELECTOR));

      if (blocks.length) {
        blocks.forEach((blk) => { total += enhanceElementNode(blk); });
      } else {
        total += enhanceElementNode(target);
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
     7. MODAIS DO GLOSSÁRIO VIVO (CARD DE VERBETE & CONSULTA COMPLETA)
     -------------------------------------------------------------------------- */
  function openTermModal(termOrKey) {
    const entry = lookupTerm(termOrKey);
    const sh = getShell();
    if (!entry) {
      openGlossaryModal(String(termOrKey || ""));
      return false;
    }

    playSfx("click");
    const contentHtml = `
      <div class="parchment-box no-glossary" style="margin-bottom:0.55rem;">
        <div class="box-header">
          <span class="badge badge-arcane">${esc(entry.category)}</span>
          <span class="badge badge-gold">${esc(entry.badge)}</span>
        </div>
        <div style="font-size:0.94rem; line-height:1.5; margin-top:0.35rem;">
          ${entry.bodyHtml || `<p>${esc(entry.desc)}</p>`}
        </div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <span class="muted-note" style="font-size:0.78rem;">📘 Glossário Vivo do Livro da Alma</span>
        <button type="button" id="btn-kw-open-full-glossary" class="btn btn-arcane btn-sm">🔍 Abrir Glossário Completo</button>
      </div>
    `;

    if (sh && typeof sh.openDialog === "function") {
      const body = sh.openDialog(`📘 ${entry.term}`, contentHtml, "modal-sm");
      if (body) {
        const btnFull = body.querySelector("#btn-kw-open-full-glossary");
        if (btnFull) btnFull.onclick = () => openGlossaryModal("");
      }
      return true;
    }
    return false;
  }

  function openGlossaryModal(initialQuery) {
    if (!indexReady) rebuildIndex();
    const sh = getShell();
    if (!sh || typeof sh.openDialog !== "function") return;

    let query = String(initialQuery || "");
    let activeCat = "all";

    const categories = ["all"].concat(
      Array.from(new Set(termsList.map((t) => t.category))).sort((a, b) => a.localeCompare(b, "pt-BR"))
    );

    const body = sh.openDialog("📘 Glossário Vivo de Regras & Termos (5.5e)", `
      <div class="no-glossary">
        <div class="shelf-controls" style="margin-bottom:0.5rem;">
          <input type="text" id="glossary-modal-search" name="glossaryModalSearch" value="${esc(query)}" placeholder="🔍 Pesquisar condição, maestria, propriedade, sigla ou magia..." autocomplete="off">
          <div id="glossary-cat-bar" class="inline-controls wrap" style="margin-top:0.35rem;"></div>
        </div>
        <div id="glossary-results-list" class="features-stack" style="max-height:56vh; overflow-y:auto;"></div>
      </div>
    `, "modal-md");

    if (!body) return;
    const searchInp = body.querySelector("#glossary-modal-search");
    const catBar = body.querySelector("#glossary-cat-bar");
    const listBox = body.querySelector("#glossary-results-list");

    const renderList = () => {
      if (catBar) {
        catBar.innerHTML = categories.map((c) => `
          <button type="button" class="btn btn-sm ${activeCat === c ? "btn-arcane" : "btn-ink"}" data-gl-cat="${esc(c)}">
            ${c === "all" ? `Todos (${termsList.length})` : esc(c)}
          </button>`).join("");
        catBar.querySelectorAll("[data-gl-cat]").forEach((btn) => {
          btn.onclick = () => { activeCat = btn.dataset.glCat; playSfx("click"); renderList(); };
        });
      }

      const q = norm(query);
      let filtered = termsList.filter((t) => {
        if (activeCat !== "all" && t.category !== activeCat) return false;
        if (!q) return true;
        return norm(`${t.term} ${(t.aliases || []).join(" ")} ${t.category} ${t.badge} ${t.desc}`).includes(q);
      });

      // Se a busca corresponder diretamente a uma magia não listada no glossário fixo, inclui no topo
      if (q && filtered.length < 3) {
        const direct = lookupTerm(query);
        if (direct && !filtered.some((x) => norm(x.term) === norm(direct.term))) {
          filtered = [direct].concat(filtered);
        }
      }

      if (!filtered.length) {
        listBox.innerHTML = `<div class="muted-note" style="padding:0.75rem; text-align:center;">Nenhum verbete encontrado para "${esc(query)}".</div>`;
        return;
      }

      listBox.innerHTML = filtered.slice(0, 80).map((t) => `
        <article class="parchment-box" style="margin-bottom:0.4rem;">
          <div class="box-header">
            <strong>${esc(t.term)}</strong>
            <span class="badge badge-gold">${esc(t.badge)}</span>
          </div>
          <div style="font-size:0.86rem; margin-top:0.25rem;">
            ${t.bodyHtml || `<p style="margin:0;">${esc(t.desc)}</p>`}
          </div>
        </article>
      `).join("") + (filtered.length > 80
        ? `<div class="muted-note" style="text-align:center;">Mostrando 80 de ${filtered.length} verbetes. Refine sua pesquisa.</div>`
        : "");
    };

    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        query = e.target.value || "";
        renderList();
      });
      global.setTimeout(() => { try { searchInp.focus(); } catch (_) {} }, 40);
    }

    renderList();
  }

  /* --------------------------------------------------------------------------
     8. OBSERVADOR AUTOMÁTICO LEVE & DELEGAÇÃO GLOBAL DE CLIQUES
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
    }, 120);
  }

  function startAutoObserver() {
    if (observer || !global.MutationObserver || !global.document) return;
    const root = global.document.getElementById("grimoire-cover") || global.document.body;
    if (!root) return;

    observer = new global.MutationObserver((mutations) => {
      if (isAnnotating || !isBeginnerModeActive()) return;
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === "childList" && m.addedNodes && m.addedNodes.length) {
          const target = m.target && m.target.nodeType === 1 ? m.target : root;
          if (!target.closest || !target.closest(".no-glossary")) {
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
      if (!kwEl) return;
      ev.preventDefault();
      ev.stopPropagation();
      openTermModal(kwEl.dataset.kw || kwEl.textContent);
    });

    global.document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const kwEl = ev.target && ev.target.closest ? ev.target.closest(".kw-link[data-kw]") : null;
      if (!kwEl) return;
      ev.preventDefault();
      openTermModal(kwEl.dataset.kw || kwEl.textContent);
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;

    rebuildIndex();
    bindGlobalDelegation();
    startAutoObserver();

    const store = getStore();
    if (store && typeof store.on === "function") {
      store.on("ui:prefs-changed", (ev) => {
        if (ev && ev.key === "beginnerMode") {
          if (ev.val) enhanceContainer();
          else clearAnnotations();
        }
      });
      store.on("gm:changed", () => { rebuildIndex(); });
      store.on("profile:switched", () => { rebuildIndex(); });
      store.on("material:unlocked", () => { rebuildIndex(); });
    }

    if (isBeginnerModeActive()) {
      scheduleScan(global.document.getElementById("grimoire-cover") || global.document.body);
    }
  }

  /* --------------------------------------------------------------------------
     9. EXPORTAÇÃO PÚBLICA (LIVRO_ALMA_GLOSSARY_INLINE v4.2)
     -------------------------------------------------------------------------- */
  global.LIVRO_ALMA_GLOSSARY_INLINE = {
    init,
    rebuildIndex,
    lookupTerm,
    annotateText,
    enhanceContainer,
    clearAnnotations,
    openTermModal,
    openGlossaryModal,
    getAllTerms: () => {
      if (!indexReady) rebuildIndex();
      return termsList.slice();
    }
  };
})(window);
