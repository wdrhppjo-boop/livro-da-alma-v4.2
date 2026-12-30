/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 6, ENTREGA 6.2: INTERFACE INTERATIVA DE MASMORRAS
   EM <canvas> 2D HiDPI (BATTLEMAP ILUMINADO + CARTOGRAFIA HACHURADA)
   Arquivo: js/ui/mestre/geradores/gen-dungeon-svg.js
   Exportação Global: window.LIVRO_ALMA_GEN_DUNGEON
   Dependências (lidas dinamicamente):
     - js/core/canvas-viewport.js (LIVRO_ALMA_CANVAS_VIEWPORT)
     - data/mestre/dungeon/temas-dungeon.js (LIVRO_ALMA_DUNGEON_TEMAS)
     - js/ui/mestre/geradores/dungeon-engine.js (LIVRO_ALMA_DUNGEON_ENGINE)
     - js/ui/mestre/geradores/dungeon-canvas-renderer.js (LIVRO_ALMA_DUNGEON_RENDERER)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
     - data/mestre/puzzles/registro-puzzles.js (LIVRO_ALMA_PUZZLES)
     - js/ui/mestre/geradores/gen-puzzles.js (LIVRO_ALMA_GEN_PUZZLES)
     - js/ui/mestre-hub.js (LIVRO_ALMA_MESTRE_HUB)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — exclusivo do Mestre)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE)
   ============================================================================ */

(function (global) {
  "use strict";

  const COND_LABELS = {
    hemorragia:     "🩸 Hemorragia",
    queimando:      "🔥 Queimando",
    ensopado:       "💧 Ensopado",
    inflamavel:     "🛢️ Inflamável",
    membro_inut:    "🦴 Membro Inut.",
    ferimento_int:  "💔 Ferim. Interno",
    manco:          "🦿 Manco",
    mudo:           "🤐 Mudo",
    visao_prej:     "👁️ Visão Prej.",
    vulneravel:     "🎯 Vulnerável",
    atordoado_leve: "💫 Abalado"
  };

  const GM_PIN_PRESETS = [
    { kind: "patrulha", icon: "⚔️", label: "Patrulha / Inimigos" },
    { kind: "chefe",    icon: "👑", label: "Chefe / Líder" },
    { kind: "npc",      icon: "💬", label: "NPC / Prisioneiro" },
    { kind: "pista",    icon: "❗", label: "Pista / Alerta" }
  ];

  const VISUAL_STYLE_UI = [
    { id: "tatico",      icon: "🔥", label: "Battlemap Iluminado",   title: "Textura de pedra, oclusão de paredes e iluminação radial dinâmica" },
    { id: "cartografia", icon: "🖋️", label: "Cartografia Hachurada", title: "Papel pergaminho a bico-de-pena com hachuras ortogonais clássicas" },
    { id: "blueprint",   icon: "📐", label: "Blueprint Arcano",      title: "Prancha técnica azul-marinho com linhas ciano" }
  ];

  const ui = {
    sizeId: "media",
    typeId: "cripta",
    tierNum: 1,
    floorsCount: 2,
    verticalMode: "subterranean",
    densityId: "equilibrada",
    corridorWidthId: "misto",
    locationId: "subterraneo",
    visualStyle: "tatico",
    enableFactionConflict: true,
    seedInput: "",

    playerMode: false,
    tool: "select", // "select" | "party" | "fog" | "ruler" | "pin"
    pinPresetKind: "patrulha",
    showGrid: true,
    showNumbers: true,
    showSecrets: true,
    showIcons: true,
    showProps: true,
    showLegend: true,
    showDossier: false,
    advanceClockOnTurn: true,

    savedCam: null,
    needsFit: true,
    ruler: null,

    activeDungeon: null,
    activeFloorIdx: 0,
    selectedRoomId: 1,
    log: []
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, MOTOR NARRATIVO v8.3.0 & GRAMÁTICA SENSORIAL
     -------------------------------------------------------------------------- */
  function getNar()      { return global.LIVRO_ALMA_NARRATIVE || null; }
  function getLocker()   { const n = getNar(); return n ? n.getLocker("dungeon") : null; }
  function getTemas()    { return global.LIVRO_ALMA_DUNGEON_TEMAS || null; }
  function getEngine()   { return global.LIVRO_ALMA_DUNGEON_ENGINE || null; }
  function getRenderer() { return global.LIVRO_ALMA_DUNGEON_CANVAS || global.LIVRO_ALMA_DUNGEON_RENDERER || null; }
  function getMonsters() { return global.LIVRO_ALMA_MONSTROS || null; }
  function getPuzDb()    { return global.LIVRO_ALMA_PUZZLES || null; }
  function getPuzUi()    { return global.LIVRO_ALMA_GEN_PUZZLES || null; }
  function getDice()     { return global.LIVRO_ALMA_DICE || null; }
  function getQr()       { return global.LIVRO_ALMA_QR || null; }
  function getGlossary() { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }

  function ico(name, size, tone) {
    const n = getNar();
    return n ? n.icon(name, size || 14, tone) : "";
  }

  function renderLockBtn(key) {
    const locker = getLocker();
    const locked = locker ? locker.isLocked(key) : false;
    return `
      <button type="button" class="la-nar-lock-btn ${locked ? "locked" : ""}" data-nar-lock="${key}" title="${locked ? "Destravar bloco para rerrolar" : "Travar bloco durante rerrolagens da sala"}">
        ${ico(locked ? "lock" : "unlock", 13)}
        <span>${locked ? "Travado" : "Travar"}</span>
      </button>`;
  }

  const ROOM_INVESTIGATION_CLUES = [
    { skill: "Investigação", text: "Há marcas de arrasto recentes sob a poeira levando a uma junta solta de #material# com #marca#.", tags: ["sombrio", "urbano", "nobre"] },
    { skill: "Percepção",    text: "Uma corrente de ar trazendo #cheiro# escapa por uma fresta oculta de 15 cm atrás de uma laje gasta.", tags: ["sombrio", "fronteira", "submundo"] },
    { skill: "Arcanismo",    text: "Resíduos luminosos de conjuração antiga delineiam um círculo partido — quem cruzar o centro sente vibração na pele.", tags: ["arcano", "sombrio"] },
    { skill: "História",     text: "As inscrições nas molduras pertencem à #faccao# e alertam sobre uma câmara selada dois corredores adiante.", tags: ["nobre", "religioso", "urbano"] },
    { skill: "Sobrevivência",text: "Pegadas frescas indicam que patrulheiros passam por aqui em intervalos regulares deixando #marca# como aviso.", tags: ["fronteira", "selvagem", "submundo"] },
    { skill: "Religião",     text: "Restos de cera e cinzas sugerem um rito apressado para manter algo aprisionado nesta ala.", tags: ["religioso", "sombrio"] },
    { skill: "Natureza",     text: "O musgo e a umidade se concentram numa só parede, denunciando infiltração ou passagem para águas próximas.", tags: ["selvagem", "maritimo"] },
    { skill: "Investigação", text: "Um compartimento raso no rodapé guarda restos de pergaminho rasgado citando o chefe ou líder deste andar.", tags: ["submundo", "nobre", "arcano"] }
  ];

  const ROOM_VIGNETTE_TEMPLATES = [
    "A câmara é banhada por #luz#; no ar paira #cheiro#, enquanto o silêncio é quebrado por #som#.",
    "Sob #luz#, as superfícies revelam toque #textura#, acompanhadas pelo cheiro de #cheiro# e por #som#.",
    "Ao avançar, nota-se #luz# refletindo sobre detalhes de #material#, cheiro de #cheiro# e #som# ao longe."
  ];

  function getDungeonTags(dng) {
    const nar = getNar();
    const tid = String((dng && dng.typeId) || "").toLowerCase();
    const raw = [];
    if (tid.includes("cripta") || tid.includes("catacumb") || tid.includes("necro")) raw.push("sombrio", "religioso");
    else if (tid.includes("torre") || tid.includes("arcan") || tid.includes("biblio") || tid.includes("laborat")) raw.push("arcano", "nobre");
    else if (tid.includes("esgoto") || tid.includes("submund") || tid.includes("guilda") || tid.includes("prisao")) raw.push("submundo", "urbano");
    else if (tid.includes("templo") || tid.includes("santuario") || tid.includes("abadia")) raw.push("religioso", "nobre");
    else if (tid.includes("caverna") || tid.includes("mina") || tid.includes("fortaleza") || tid.includes("covil")) raw.push("fronteira", "sombrio");
    else if (tid.includes("mar") || tid.includes("gruta") || tid.includes("navio") || tid.includes("porto")) raw.push("maritimo", "sombrio");
    else if (tid.includes("bosque") || tid.includes("ruina") || tid.includes("selva")) raw.push("selvagem", "fronteira");
    else raw.push("sombrio", "fronteira");
    return nar ? nar.collectTags(raw) : raw;
  }

  function enrichRoomSensory(dng, floorIdx, rm, salt) {
    const nar = getNar();
    if (!nar || !dng || !rm) return;
    const tags = getDungeonTags(dng);
    const tierScale = nar.LEXICON.getTierScale(dng.tierNum || 1);
    const seedStr = `${dng.seed || "DUNG"}-F${floorIdx + 1}-R${rm.num}${salt ? `-${salt}` : ""}`;
    const rng = nar.createRng(seedStr);

    const light = nar.expand("#luz.cap#", null, rng.fork("l"), tags);
    const smell = nar.expand("#cheiro.cap#", null, rng.fork("s"), tags);
    const sound = nar.expand("#som.cap#", null, rng.fork("a"), tags);
    const curio = nar.expand("Detalhe de #material# (#textura#) com #marca#.", null, rng.fork("c"), tags);
    const vignetteTpl = rng.pick(ROOM_VIGNETTE_TEMPLATES) || ROOM_VIGNETTE_TEMPLATES[0];
    const vignette = nar.expand(vignetteTpl, null, rng.fork("v"), tags);
    const clueObj = nar.pickWeighted(ROOM_INVESTIGATION_CLUES, rng.fork("cl"), tags) || ROOM_INVESTIGATION_CLUES[0];
    const clueText = nar.expand(clueObj.text, null, rng.fork("cl_t"), tags);
    const clueDc = rng.chance(40) ? tierScale.dcHard : tierScale.dcMed;

    rm.sensory = Object.assign({}, rm.sensory || {}, {
      light,
      smell,
      sound,
      curio,
      vignette,
      narSeed: seedStr,
      investigation: {
        skill: clueObj.skill || "Investigação",
        dc: clueDc,
        text: clueText
      }
    });
  }

  function enrichAllDungeonRooms(dng) {
    if (!dng || !Array.isArray(dng.floors)) return;
    dng.floors.forEach((fl, fIdx) => {
      (fl.rooms || []).forEach((rm) => {
        if (!rm.sensory || !rm.sensory.vignette) {
          enrichRoomSensory(dng, fIdx, rm);
        }
      });
    });
  }

  function enhanceScope(el, hub) {
    if (hub && typeof hub.enhanceScope === "function") { hub.enhanceScope(el); return; }
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") gl.enhanceContainer(el);
  }

  function recordInDice(payload) {
    const dice = getDice();
    if (dice && typeof dice.recordExternalRoll === "function") dice.recordExternalRoll(payload);
  }

  function pushLog(html, cls) {
    ui.log.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      html,
      cls: cls || "log-hit"
    });
    if (ui.log.length > 24) ui.log.length = 24;
  }

  function getActiveFloor(dng) {
    if (!dng || !Array.isArray(dng.floors) || !dng.floors.length) return null;
    const idx = Math.max(0, Math.min(dng.floors.length - 1, ui.activeFloorIdx || 0));
    ui.activeFloorIdx = idx;
    dng.activeFloorIdx = idx;
    return dng.floors[idx];
  }

  function getRenderOpts(dng, overrides) {
    return Object.assign({
      visualStyle: ui.visualStyle || (dng && dng.visualStyle) || "tatico",
      playerMode: ui.playerMode,
      tool: ui.tool,
      showGrid: ui.showGrid,
      showNumbers: ui.showNumbers,
      showSecrets: ui.showSecrets,
      showIcons: ui.showIcons,
      showProps: ui.showProps,
      showLegend: ui.showLegend,
      selectedRoomId: ui.selectedRoomId,
      ruler: ui.ruler,
      initialCam: ui.needsFit ? null : ui.savedCam,
      autoFit: ui.needsFit
    }, overrides || {});
  }

  /* --------------------------------------------------------------------------
     2. VIEWPORT MULTI-TOQUE HiDPI (<canvas> 2D via LIVRO_ALMA_CANVAS_VIEWPORT)
     -------------------------------------------------------------------------- */
  function mountInteractiveViewport(hostEl, dng, floorIdx, callbacks, opts) {
    const rend = getRenderer();
    const fl = dng && dng.floors && dng.floors[floorIdx];
    if (!hostEl || !rend || !fl) return null;

    if (typeof rend.mountFloorViewport !== "function") {
      hostEl.innerHTML = `<div class="lock-notice">Renderizador <code>dungeon-canvas-renderer.js</code> ou <code>canvas-viewport.js</code> não carregado.</div>`;
      return null;
    }

    const wrappedCb = Object.assign({}, callbacks || {}, {
      onCameraChange: (cam) => {
        if (!(opts && opts.ignoreSavedCam)) {
          ui.savedCam = cam;
          ui.needsFit = false;
        }
        if (callbacks && typeof callbacks.onCameraChange === "function") {
          callbacks.onCameraChange(cam);
        }
      },
      onRulerChange: (r) => {
        ui.ruler = r;
        if (callbacks && typeof callbacks.onRulerChange === "function") {
          callbacks.onRulerChange(r);
        }
      }
    });

    const ctrl = rend.mountFloorViewport(hostEl, dng, floorIdx, wrappedCb, opts);
    if (ctrl && opts && opts.autoFit && !(opts && opts.ignoreSavedCam)) {
      ui.needsFit = false;
    }
    return ctrl;
  }

  /* --------------------------------------------------------------------------
     3. MODAIS AUXILIARES (STATBLOCK DO MONSTRO, EDITAR SALA, QR & TELA CHEIA)
     -------------------------------------------------------------------------- */
  function openMonsterQuickStatblockModal(monsterId, fallbackName, hub) {
    const monApi = getMonsters();
    let mon = null;
    if (monApi) {
      if (typeof monApi.getById === "function" && monsterId) mon = monApi.getById(monsterId);
      if (!mon && typeof monApi.findByName === "function" && fallbackName) mon = monApi.findByName(fallbackName);
      if (!mon && Array.isArray(monApi.LIST)) {
        mon = monApi.LIST.find((m) => m && (m.id === monsterId || m.name === fallbackName)) || null;
      }
    }

    if (!mon) {
      hub.toast(`⚠️ Criatura "${hub.esc(fallbackName || monsterId || "Desconhecida")}" sem ficha completa no Bestiário.`);
      return;
    }

    const attrs = mon.attrs || mon.abilities || {};
    const attrKeys = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
    const fmtMod = (v) => {
      const m = Math.floor(((Number(v) || 10) - 10) / 2);
      return m >= 0 ? `+${m}` : `${m}`;
    };

    const renderSectionList = (title, arr) => {
      if (!Array.isArray(arr) || !arr.length) return "";
      return `
        <div style="margin-top:0.5rem;">
          <h4 style="margin:0 0 0.25rem; border-bottom:1px solid var(--border); padding-bottom:0.15rem;">${title}</h4>
          ${arr.map((it) => {
            if (typeof it === "string") return `<p style="font-size:0.81rem; margin:0.18rem 0;">${hub.esc(it)}</p>`;
            return `<p style="font-size:0.81rem; margin:0.2rem 0;"><strong>${hub.esc(it.name || it.n || "Ação")}:</strong> ${hub.esc(it.desc || it.text || it.d || "")}</p>`;
          }).join("")}
        </div>`;
    };

    const html = `
      <div class="gm-stat-panel">
        <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
          <span class="badge badge-wax">ND ${hub.esc(mon.cr != null ? mon.cr : "?")}</span>
          <span class="badge badge-steel">🛡️ CA ${hub.esc(mon.ac || "?")}</span>
          <span class="badge badge-emerald">❤️ PV ${hub.esc(mon.hp || "?")}</span>
          <span class="badge badge-ink">🧭 ${hub.esc(mon.speed || "9 m")}</span>
          ${mon.type ? `<span class="badge badge-gold">${hub.esc(mon.size || "")} ${hub.esc(mon.type)}</span>` : ""}
        </div>

        ${Object.keys(attrs).length ? `
          <div class="tag-list no-glossary" style="margin-bottom:0.45rem;">
            ${attrKeys.map((k) => {
              const val = attrs[k] != null ? attrs[k] : (attrs[k.toLowerCase()] || 10);
              return `<span class="tag-chip"><strong>${k}</strong> ${val} (${fmtMod(val)})</span>`;
            }).join("")}
          </div>` : ""}

        <div style="font-size:0.79rem; display:flex; flex-direction:column; gap:0.14rem;">
          ${mon.saves ? `<div><strong>Salvaguardas:</strong> ${hub.esc(mon.saves)}</div>` : ""}
          ${mon.skills ? `<div><strong>Perícias:</strong> ${hub.esc(mon.skills)}</div>` : ""}
          ${mon.resistances ? `<div><strong>Resistências:</strong> ${hub.esc(mon.resistances)}</div>` : ""}
          ${mon.immunities ? `<div><strong>Imunidades:</strong> ${hub.esc(mon.immunities)}</div>` : ""}
          ${mon.senses ? `<div><strong>Sentidos:</strong> ${hub.esc(mon.senses)}</div>` : ""}
          ${mon.languages ? `<div><strong>Idiomas:</strong> ${hub.esc(mon.languages)}</div>` : ""}
        </div>

        ${renderSectionList("✨ Traços & Passivas", mon.traits)}
        ${renderSectionList("⚔️ Ações", mon.actions)}
        ${renderSectionList("⚡ Ações Bônus", mon.bonusActions)}
        ${renderSectionList("🛡️ Reações", mon.reactions)}
        ${renderSectionList("👑 Ações Lendárias", mon.legendaryActions)}
      </div>`;

    hub.openExpandedModal(`🐉 ${mon.name} (ND ${mon.cr != null ? mon.cr : "?"})`, html, (mBody) => {
      enhanceScope(mBody, hub);
    });
  }

  function emitRoomSensoryQr(dng, fl, rm, hub) {
    const qr = getQr();
    if (!qr || typeof qr.showQrModal !== "function") { hub.toast("⚠️ Motor QR indisponível."); return; }
    const s = rm.sensory || {};
    const body = [
      rm.desc,
      s.light ? `Iluminação: ${s.light}.` : "",
      s.smell ? `Cheiro: ${s.smell}.` : "",
      s.sound ? `Som: ${s.sound}.` : "",
      s.curio ? `Detalhe perceptível: ${s.curio}.` : ""
    ].filter(Boolean).join("\n");

    qr.showQrModal({
      type: "NOTE",
      payload: {
        kind: "local",
        title: `${dng.name} (${fl.code}) — Sala #${rm.num}: ${rm.role}`,
        author: "Mestre (Descrição Sensorial)",
        body
      },
      title: `📜 QR Descrição — Sala #${rm.num}`,
      subtitle: "Envia apenas a descrição sensorial sem spoilers de armadilhas, encontros ou soluções."
    });
  }

  function openRoomEditorModal(dng, fl, rm, hub, rootRender) {
    const s = rm.sensory || { light: "", smell: "", sound: "", curio: "", investigation: { skill: "Investigação", dc: 12, text: "" } };
    const inv = s.investigation || { skill: "Investigação", dc: 12, text: "" };

    const html = `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.5rem;">
        <div class="field-pair">
          <label for="ed-rm-role">Papel / Título da Sala
            <input type="text" id="ed-rm-role" value="${hub.esc(rm.role)}">
          </label>
          <label for="ed-rm-light">Iluminação
            <input type="text" id="ed-rm-light" value="${hub.esc(s.light || "")}">
          </label>
        </div>
        <label for="ed-rm-desc">Descrição Narrativa (Voz Alta)
          <textarea id="ed-rm-desc" rows="3" style="width:100%;">${hub.esc(rm.desc || "")}</textarea>
        </label>
        <div class="field-pair">
          <label for="ed-rm-smell">Cheiro<input type="text" id="ed-rm-smell" value="${hub.esc(s.smell || "")}"></label>
          <label for="ed-rm-sound">Som<input type="text" id="ed-rm-sound" value="${hub.esc(s.sound || "")}"></label>
        </div>
        <label for="ed-rm-curio">Detalhe Curioso
          <input type="text" id="ed-rm-curio" value="${hub.esc(s.curio || "")}">
        </label>
        <div class="three-col-layout">
          <label for="ed-rm-inv-sk">Perícia da Pista<input type="text" id="ed-rm-inv-sk" value="${hub.esc(inv.skill || "Investigação")}"></label>
          <label for="ed-rm-inv-dc">CD<input type="number" id="ed-rm-inv-dc" min="5" max="30" value="${Number(inv.dc) || 12}"></label>
          <label for="ed-rm-inv-tx">Pista de Investigação<input type="text" id="ed-rm-inv-tx" value="${hub.esc(inv.text || "")}"></label>
        </div>
        <label for="ed-rm-notes">Notas Secretas do Mestre
          <textarea id="ed-rm-notes" rows="2" style="width:100%;">${hub.esc(rm.notes || "")}</textarea>
        </label>
        <div style="text-align:right; margin-top:0.25rem;">
          <button type="button" id="btn-ed-rm-save" class="btn btn-gold">💾 Salvar Alterações na Sala</button>
        </div>
      </div>`;

    hub.openExpandedModal(`✏️ Editar Sala #${rm.num} (${fl.code})`, html, (mBody) => {
      mBody.querySelector("#btn-ed-rm-save").onclick = () => {
        rm.role = mBody.querySelector("#ed-rm-role").value.trim() || rm.role;
        rm.desc = mBody.querySelector("#ed-rm-desc").value.trim();
        rm.sensory = {
          light: mBody.querySelector("#ed-rm-light").value.trim(),
          smell: mBody.querySelector("#ed-rm-smell").value.trim(),
          sound: mBody.querySelector("#ed-rm-sound").value.trim(),
          curio: mBody.querySelector("#ed-rm-curio").value.trim(),
          investigation: {
            skill: mBody.querySelector("#ed-rm-inv-sk").value.trim() || "Investigação",
            dc: Math.max(5, Math.min(30, parseInt(mBody.querySelector("#ed-rm-inv-dc").value, 10) || 12)),
            text: mBody.querySelector("#ed-rm-inv-tx").value.trim()
          }
        };
        rm.notes = mBody.querySelector("#ed-rm-notes").value.trim();
        hub.playSfx("unlock");
        if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.closeDialog();
        hub.toast(`✅ Sala #${rm.num} atualizada!`);
        rootRender();
      };
    });
  }

  function openFullscreenMapModal(dng, floorIdx, hub, rootRender) {
    const fl = dng && dng.floors && dng.floors[floorIdx];
    const rend = getRenderer();
    const engine = getEngine();
    if (!fl || !rend) return;

    let fsCam = null;

    hub.openExpandedModal(`${dng.name} — ${fl.label}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.45rem;">
        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="inline-controls wrap" style="gap:0.25rem;">
            <button type="button" id="fs-toggle-mode" class="btn btn-sm ${ui.playerMode ? "btn-emerald" : "btn-wax"}">${ui.playerMode ? "Modo Jogador" : "Modo Mestre"}</button>
            <button type="button" id="fs-tool-party" class="btn btn-sm ${ui.tool === "party" ? "btn-gold" : "btn-ink"}">Mover Grupo</button>
            <button type="button" id="fs-tool-fog" class="btn btn-sm ${ui.tool === "fog" ? "btn-gold" : "btn-ink"}">Pincel Névoa</button>
            <button type="button" id="fs-tool-ruler" class="btn btn-sm ${ui.tool === "ruler" ? "btn-gold" : "btn-ink"}">Régua</button>
            <select id="fs-style-sel" style="font-size:0.75rem; padding:0.18rem 0.35rem;">
              ${VISUAL_STYLE_UI.map((st) => `<option value="${st.id}" ${ui.visualStyle === st.id ? "selected" : ""}>${hub.esc(st.label)}</option>`).join("")}
            </select>
          </div>
          <div class="inline-controls wrap" style="gap:0.25rem;">
            <button type="button" id="fs-png-gm" class="btn btn-ink btn-sm" title="Baixar mapa PNG do Mestre">PNG Mestre</button>
            <button type="button" id="fs-png-pl" class="btn btn-emerald btn-sm" title="Baixar mapa PNG para Jogadores (com Névoa de Guerra)">PNG Jogadores</button>
            <button type="button" id="fs-fit" class="btn btn-gold btn-sm">Ajustar</button>
          </div>
        </div>
        <div id="fs-map-host" style="width:100%; border-radius:8px; overflow:hidden; border:1.5px solid var(--border-strong);"></div>
      </div>`, (mBody) => {
      const syncFsButtons = () => {
        const bMode = mBody.querySelector("#fs-toggle-mode");
        if (bMode) {
          bMode.className = `btn btn-sm ${ui.playerMode ? "btn-emerald" : "btn-wax"}`;
          bMode.textContent = ui.playerMode ? "👁️ Modo Jogador" : "👑 Modo Mestre";
        }
        const bParty = mBody.querySelector("#fs-tool-party");
        const bFog = mBody.querySelector("#fs-tool-fog");
        const bRuler = mBody.querySelector("#fs-tool-ruler");
        if (bParty) bParty.className = `btn btn-sm ${ui.tool === "party" ? "btn-gold" : "btn-ink"}`;
        if (bFog) bFog.className = `btn btn-sm ${ui.tool === "fog" ? "btn-gold" : "btn-ink"}`;
        if (bRuler) bRuler.className = `btn btn-sm ${ui.tool === "ruler" ? "btn-gold" : "btn-ink"}`;
      };

      const redrawFs = (autoFit) => {
        syncFsButtons();
        const ctrl = mountInteractiveViewport(mBody.querySelector("#fs-map-host"), dng, ui.activeFloorIdx, {
          onCameraChange: (cam) => { fsCam = cam; },
          onRoomClick: (rid) => {
            const curFl = dng.floors[ui.activeFloorIdx];
            const rm = curFl && curFl.rooms.find((r) => r.id === rid);
            if (!rm) return;
            if (ui.tool === "fog") rm.revealed = !rm.revealed;
            else ui.selectedRoomId = rid;
            hub.playSfx("click");
            redrawFs(false);
            rootRender();
          },
          onMovePartyCell: (gx, gy) => {
            if (engine) engine.movePartyToGrid(dng, ui.activeFloorIdx, gx, gy);
            hub.playSfx("page");
            redrawFs(false);
            rootRender();
          },
          onDoorClick: (doorId) => {
            if (!engine) return;
            const dr = engine.toggleSecretDoor(dng, ui.activeFloorIdx, doorId);
            if (dr && dr.kind === "secret") {
              hub.playSfx("unlock");
              hub.toast(dr.discovered ? "👁️ Porta Secreta revelada no Modo Jogador!" : "🔒 Porta Secreta ocultada novamente.");
              redrawFs(false);
              rootRender();
            }
          },
          onTransitionClick: (fIdx, rId) => {
            ui.activeFloorIdx = fIdx;
            ui.selectedRoomId = rId;
            fsCam = null;
            hub.playSfx("page");
            redrawFs(true);
            rootRender();
          }
        }, getRenderOpts(dng, {
          heightPx: Math.max(460, Math.min(720, (global.innerHeight || 720) - 210)),
          initialCam: autoFit ? null : fsCam,
          autoFit,
          ignoreSavedCam: true
        }));

        const bFit = mBody.querySelector("#fs-fit");
        if (bFit && ctrl) bFit.onclick = () => ctrl.fitCenter();
      };

      mBody.querySelector("#fs-toggle-mode").onclick = () => { ui.playerMode = !ui.playerMode; redrawFs(false); rootRender(); };
      mBody.querySelector("#fs-tool-party").onclick = () => { ui.tool = ui.tool === "party" ? "select" : "party"; ui.ruler = null; redrawFs(false); rootRender(); };
      mBody.querySelector("#fs-tool-fog").onclick = () => { ui.tool = ui.tool === "fog" ? "select" : "fog"; ui.ruler = null; redrawFs(false); rootRender(); };
      mBody.querySelector("#fs-tool-ruler").onclick = () => { ui.tool = ui.tool === "ruler" ? "select" : "ruler"; ui.ruler = null; redrawFs(false); rootRender(); };
      mBody.querySelector("#fs-style-sel").onchange = (e) => {
        ui.visualStyle = e.target.value;
        dng.visualStyle = ui.visualStyle;
        redrawFs(false);
        rootRender();
      };
      mBody.querySelector("#fs-png-gm").onclick = () => rend.exportFloorPng(dng, ui.activeFloorIdx, getRenderOpts(dng, { playerMode: false }), hub);
      mBody.querySelector("#fs-png-pl").onclick = () => rend.exportFloorPng(dng, ui.activeFloorIdx, getRenderOpts(dng, { playerMode: true }), hub);

      redrawFs(true);
    });
  }

  /* --------------------------------------------------------------------------
     4. CONSTRUTOR DO PAINEL DA SALA SELECIONADA (CHAVE COMPLETA DA SALA)
     -------------------------------------------------------------------------- */
  function buildRoomDetailHtml(dng, fl, rm, prof, temas, hub) {
    const dimsM = `${(rm.w * 1.5).toFixed(1).replace(".0", "")}×${(rm.h * 1.5).toFixed(1).replace(".0", "")} m`;
    const shapeLabels = { rect: "Retangular", l_shape: "Em L", t_shape: "Em T", cross: "Em Cruz", octagon: "Octogonal", circle: "Circular", organic: "Orgânica" };
    const connectedDoors = (fl.doors || []).filter((dr) => dr.roomA === rm.id || dr.roomB === rm.id);
    const s = rm.sensory || {};

    return `
      <div class="gm-stat-panel">
        <!-- CABEÇALHO DA SALA -->
        <div class="box-header no-glossary" style="margin-bottom:0.3rem;">
          <div>
            <h3 style="margin:0;">Sala #${rm.num} — ${hub.esc(rm.role)}</h3>
            <div class="muted-note" style="font-size:0.75rem;">
              ${fl.code} • ${dimsM} • Forma: ${hub.esc(shapeLabels[rm.shape] || rm.shape)}
              ${rm.isBossRoom ? " • Câmara Principal" : (rm.isEntrance ? " • Entrada" : "")}
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-rm-party-here" class="btn btn-gold btn-sm" title="Mover o Pino do Grupo para esta sala (revela Névoa)">Grupo</button>
            <button type="button" id="btn-rm-fog" class="btn btn-sm ${rm.revealed ? "btn-emerald" : "btn-ink"}" title="Alternar visibilidade no Modo Jogador (Fog-of-War)">${rm.revealed ? "Visível" : "Oculta"}</button>
            <button type="button" id="btn-rm-edit" class="btn btn-ink btn-sm" title="Editar texto, sentidos e notas desta sala">Editar</button>
            <button type="button" id="btn-rm-reroll-all" class="btn btn-gold btn-sm" title="Rerrola apenas os blocos destravados desta sala">${ico("refresh", 13)} Rerrolar Sala</button>
          </div>
        </div>

        <!-- STATUS DA SALA -->
        <div class="inline-controls wrap no-glossary" style="gap:0.25rem; margin-bottom:0.45rem;">
          ${Object.values(temas.ROOM_STATUSES).map((st) => `
            <button type="button" class="btn btn-sm ${rm.status === st.id ? "btn-wax" : "btn-ink"}" style="padding:0.12rem 0.42rem; font-size:0.72rem;" data-rm-status="${st.id}">
              ${st.icon} ${hub.esc(st.label)}
            </button>`).join("")}
        </div>

        <!-- TRANSIÇÕES ENTRE ANDARES -->
        ${(rm.transitionUp || rm.transitionDown) ? `
          <div class="inline-controls wrap no-glossary" style="margin-bottom:0.45rem;">
            ${rm.transitionUp ? `<button type="button" class="btn btn-steel btn-sm" data-rm-jump-floor="${rm.transitionUp.targetFloorIdx}:${rm.transitionUp.targetRoomId}">${rm.transitionUp.icon} ${hub.esc(rm.transitionUp.dirLabel)}: ${hub.esc(rm.transitionUp.label)} (Sala #${rm.transitionUp.targetRoomId})</button>` : ""}
            ${rm.transitionDown ? `<button type="button" class="btn btn-steel btn-sm" data-rm-jump-floor="${rm.transitionDown.targetFloorIdx}:${rm.transitionDown.targetRoomId}">${rm.transitionDown.icon} ${hub.esc(rm.transitionDown.dirLabel)}: ${hub.esc(rm.transitionDown.label)} (Sala #${rm.transitionDown.targetRoomId})</button>` : ""}
          </div>` : ""}

        <!-- DESCRIÇÃO & DETALHES SENSORIAIS COM CD (GRAMÁTICA v8.3.0) -->
        <div class="feature-card" style="border-left-color:var(--steel); margin-bottom:0.45rem; font-size:0.8rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.18rem;">
            <strong>${ico("eye", 14, "gold")} Descrição &amp; Sentidos</strong>
            <div class="inline-controls wrap">
              ${renderLockBtn("sensory")}
              <button type="button" id="btn-rm-reroll-sensory" class="btn btn-ink btn-sm" title="Gerar nova leitura sensorial coerente com o bioma">${ico("refresh", 13)}</button>
              <button type="button" id="btn-rm-qr-desc" class="btn btn-ink btn-sm" title="Enviar descrição sensorial sem spoilers via QR">QR Voz Alta</button>
            </div>
          </div>
          <div style="font-style:italic; margin-bottom:0.25rem;">“${hub.esc(rm.desc)}”</div>
          ${s.vignette ? `<div class="la-nar-player-banner" style="margin:0.25rem 0 0.35rem; padding:0.35rem 0.5rem; font-size:0.76rem;">${hub.esc(s.vignette)}</div>` : ""}
          <div style="font-size:0.75rem; display:flex; flex-direction:column; gap:0.12rem;">
            ${s.light ? `<div><strong>Luz:</strong> ${hub.esc(s.light)}</div>` : ""}
            ${s.smell ? `<div><strong>Cheiro:</strong> ${hub.esc(s.smell)}</div>` : ""}
            ${s.sound ? `<div><strong>Som:</strong> ${hub.esc(s.sound)}</div>` : ""}
            ${s.curio ? `<div><strong>Detalhe:</strong> ${hub.esc(s.curio)}</div>` : ""}
            ${s.investigation && s.investigation.text ? `<div style="margin-top:0.16rem;"><span class="badge badge-steel">${hub.esc(s.investigation.skill)} CD ${s.investigation.dc}</span> ${hub.esc(s.investigation.text)}</div>` : ""}
          </div>
        </div>

        <!-- PERIGO AMBIENTAL & PROPS TÁTICOS -->
        ${(rm.hazard || (rm.props && rm.props.length)) ? `
          <div class="feature-card" style="border-left-color:var(--emerald); margin-bottom:0.45rem; font-size:0.78rem;">
            <div class="box-header no-glossary" style="margin-bottom:0.15rem;">
              <strong>Adereços, Cobertura &amp; Terreno</strong>
              <div class="inline-controls">
                ${renderLockBtn("props")}
                <button type="button" id="btn-rm-reroll-props" class="btn btn-ink btn-sm" title="Sortear outros props/perigo">${ico("refresh", 13)}</button>
              </div>
            </div>
            ${rm.hazard ? `<div style="margin-bottom:0.2rem; color:var(--wax-dark);"><strong>${hub.esc(rm.hazard.label)}:</strong> ${hub.esc(rm.hazard.tactical)}</div>` : ""}
            ${(rm.props || []).map((pr) => `<div style="font-size:0.74rem;">• <strong>${hub.esc(pr.label)}:</strong> ${hub.esc(pr.tactical)}</div>`).join("")}
          </div>` : ""}

        <!-- PORTAS & PASSAGENS CONECTADAS -->
        ${connectedDoors.length ? `
          <div class="feature-card no-glossary" style="border-left-color:var(--border-strong); margin-bottom:0.45rem; font-size:0.77rem;">
            <div class="mini-label" style="margin-bottom:0.2rem;">Passagens Conectadas (${connectedDoors.length})</div>
            ${connectedDoors.map((dr) => {
              const otherId = dr.roomA === rm.id ? dr.roomB : dr.roomA;
              const dm = temas.DOOR_TYPES[dr.kind] || temas.DOOR_TYPES.common;
              return `
                <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.16rem;">
                  <span>
                    ${dm.icon} <strong>${hub.esc(dm.label)}</strong> → Sala #${otherId}
                    ${dr.dc ? `<span class="badge badge-ink">CD ${dr.dc}</span>` : ""}
                    ${dr.opened ? `<span class="badge badge-emerald">Destravada</span>` : ""}
                  </span>
                  ${dr.kind === "secret"
                    ? `<button type="button" class="btn btn-sm ${dr.discovered ? "btn-emerald" : "btn-steel"}" data-rm-secret="${hub.esc(dr.id)}">${dr.discovered ? "Descoberta" : "Oculta"}</button>`
                    : ""}
                </div>`;
            }).join("")}
          </div>` : ""}

        <!-- ENCONTRO (STATBLOCK DIRETO DO BESTIÁRIO) -->
        <div class="feature-card" style="border-left-color:var(--wax); margin-bottom:0.45rem; font-size:0.8rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.18rem;">
            <strong>${ico("swords", 14, "wax")} Encontro</strong>
            <div class="inline-controls">
              ${renderLockBtn("encounter")}
              <button type="button" id="btn-rm-reroll-enc" class="btn btn-ink btn-sm" title="Sortear encontro">${ico("refresh", 13)}</button>
              ${rm.encounter ? `<button type="button" id="btn-rm-clr-enc" class="btn btn-wax btn-sm" title="Remover encontro">${ico("trash", 13)}</button>` : ""}
            </div>
          </div>
          ${rm.encounter ? `
            <div><strong>${hub.esc(rm.encounter.title)}</strong> <span class="badge badge-wax">${(rm.encounter.totalXp || 0).toLocaleString("pt-BR")} XP</span></div>
            ${(rm.encounter.members || []).length ? `
              <div class="inline-controls wrap no-glossary" style="margin-top:0.25rem; gap:0.25rem;">
                ${rm.encounter.members.map((m) => `
                  <button type="button" class="btn btn-ink btn-sm" data-rm-stat-mon="${hub.esc(m.id || "")}" data-rm-stat-name="${hub.esc(m.name || "")}" title="Abrir ficha completa de ${hub.esc(m.name)} no Bestiário">
                    ${m.qty}× ${hub.esc(m.name)} (ND ${hub.esc(m.cr)})
                  </button>`).join("")}
              </div>` : ""}
          ` : `<div class="muted-note">Nenhum combate ativo — clique no botão de rerrolar para popular.</div>`}
        </div>

        <!-- ARMADILHA (400+ SIMPLES & COMPLEXAS) -->
        <div class="feature-card" style="border-left-color:${rm.trap && rm.trap.isComplex ? "var(--arcane)" : "var(--gold)"}; margin-bottom:0.45rem; font-size:0.8rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.18rem;">
            <strong>${ico("trap", 14, "gold")} ${rm.trap && rm.trap.isComplex ? "Armadilha Complexa" : "Armadilha"}</strong>
            <div class="inline-controls">
              ${renderLockBtn("trap")}
              ${rm.trap ? `<button type="button" id="btn-rm-roll-trap" class="btn btn-wax btn-sm">Rolar</button>` : ""}
              <button type="button" id="btn-rm-reroll-trap" class="btn btn-ink btn-sm" title="Sortear armadilha temática">${ico("refresh", 13)}</button>
              ${rm.trap ? `<button type="button" id="btn-rm-clr-trap" class="btn btn-wax btn-sm" title="Remover armadilha">${ico("trash", 13)}</button>` : ""}
            </div>
          </div>
          ${rm.trap ? `
            <div>
              <strong>#${String(rm.trap.num).padStart(3, "0")} ${hub.esc(rm.trap.name)}</strong>
              ${rm.trap.isComplex ? `<span class="badge badge-arcane">Inic. ${rm.trap.initiative || 20}</span>` : ""}
              ${rm.trap.conditionId ? `<span class="badge badge-wax">${hub.esc(COND_LABELS[rm.trap.conditionId] || rm.trap.conditionId)}</span>` : ""}
            </div>
            <div class="muted-note" style="font-size:0.74rem;">
              Detectar CD ${rm.trap.detectDC} • Desarmar CD ${rm.trap.disarmDC} • ${rm.trap.isAttack ? `Atk +${rm.trap.atkBonus}` : `${hub.esc(rm.trap.mode)} CD ${rm.trap.saveDC}`} • ${hub.esc(rm.trap.dmgExpr)} ${hub.esc(rm.trap.dmgType)}
            </div>
            <div style="font-size:0.76rem; margin-top:0.15rem;"><strong>Gatilho:</strong> ${hub.esc(rm.trap.trigger)}</div>
            <div style="font-size:0.76rem;"><strong>Efeito:</strong> ${hub.esc(rm.trap.effect)}</div>
            ${rm.trap.isComplex ? `
              <details style="margin-top:0.25rem; font-size:0.74rem;">
                <summary class="no-glossary" style="cursor:pointer; font-weight:700; color:var(--arcane);">Rodadas, Escalonamento &amp; Contramedidas</summary>
                <div style="margin-top:0.2rem; display:flex; flex-direction:column; gap:0.12rem;">
                  ${(rm.trap.activeElements || []).map((x) => `<div>• ${hub.esc(x)}</div>`).join("")}
                  ${(rm.trap.dynamicElements || []).map((x) => `<div>• ${hub.esc(x)}</div>`).join("")}
                  ${(rm.trap.countermeasures || []).map((x) => `<div>• ${hub.esc(x)}</div>`).join("")}
                </div>
              </details>` : ""}
          ` : `<div class="muted-note">Nenhuma armadilha — clique no botão de rerrolar para inserir.</div>`}
        </div>

        <!-- PUZZLE & ENIGMA DA SALA -->
        <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.45rem; font-size:0.8rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.18rem;">
            <strong>${ico("puzzle", 14, "gold")} Puzzle / Enigma</strong>
            <div class="inline-controls wrap">
              ${renderLockBtn("puzzle")}
              ${rm.puzzle ? `<button type="button" id="btn-rm-proj-puz" class="btn btn-steel btn-sm" title="Abrir tela limpa sem spoiler para os jogadores">Projetar</button>` : ""}
              ${rm.puzzle ? `<button type="button" id="btn-rm-qr-puz" class="btn btn-ink btn-sm" title="Enviar enunciado sem spoiler via QR">${ico("send", 13)}</button>` : ""}
              <button type="button" id="btn-rm-reroll-puz" class="btn btn-ink btn-sm" title="Sortear puzzle temático">${ico("refresh", 13)}</button>
              ${rm.puzzle ? `<button type="button" id="btn-rm-clr-puz" class="btn btn-wax btn-sm" title="Remover puzzle">${ico("trash", 13)}</button>` : ""}
            </div>
          </div>
          ${rm.puzzle ? `
            <div>
              <strong>#${String(rm.puzzle.num).padStart(3, "0")} ${hub.esc(rm.puzzle.name)}</strong>
              ${rm.puzzle.hasBoard ? `<span class="badge badge-steel">Tabuleiro</span>` : ""}
              <span class="badge ${rm.puzzle.solved ? "badge-emerald" : "badge-gold"}">${rm.puzzle.solved ? "Resolvido" : `Erros: ${rm.puzzle.errors || 0}/${rm.puzzle.maxAttempts || 3}`}</span>
            </div>
            <div style="font-size:0.76rem; font-style:italic; margin:0.18rem 0;">“${hub.esc(rm.puzzle.readAloud)}”</div>
            <div class="inline-controls wrap no-glossary" style="margin-bottom:0.2rem;">
              <button type="button" id="btn-rm-puz-solve" class="btn btn-sm ${rm.puzzle.solved ? "btn-emerald" : "btn-ink"}">${rm.puzzle.solved ? "Resolvido" : "Resolver & Destrancar"}</button>
              <button type="button" id="btn-rm-puz-fail" class="btn btn-wax btn-sm">Erro (${hub.esc(rm.puzzle.dmgExpr)})</button>
            </div>
            <details style="font-size:0.75rem;">
              <summary class="no-glossary" style="cursor:pointer; font-weight:700; color:var(--wax-dark);">Solução &amp; Dicas do Mestre</summary>
              <div style="margin-top:0.2rem;"><strong>Solução:</strong> ${hub.esc(rm.puzzle.solution)}</div>
              <div><strong>Alternativa:</strong> ${hub.esc(rm.puzzle.altSolution)}</div>
              ${(rm.puzzle.hintDCs || []).map((h, i) => `<div><strong>Dica ${i + 1} (${hub.esc(h.skill)} CD ${h.dc}):</strong> ${hub.esc(h.text)}</div>`).join("")}
            </details>
          ` : `<div class="muted-note">Nenhum puzzle nesta sala — clique no botão de rerrolar para sortear um enigma.</div>`}
        </div>

        <!-- TESOURO -->
        <div class="feature-card" style="border-left-color:var(--gold); margin-bottom:0.45rem; font-size:0.8rem;">
          <div class="box-header no-glossary" style="margin-bottom:0.18rem;">
            <strong>${ico("coins", 14, "gold")} Tesouro</strong>
            <div class="inline-controls">
              ${renderLockBtn("treasure")}
              ${rm.treasure ? `<button type="button" id="btn-rm-loot-qr" class="btn btn-steel btn-sm" title="Emitir QR de Loot">${ico("send", 13)}</button>` : ""}
              ${rm.treasure && prof ? `<button type="button" id="btn-rm-loot-deliver" class="btn btn-emerald btn-sm" title="Entregar a ${hub.esc(prof.character.name)}">Entregar</button>` : ""}
              <button type="button" id="btn-rm-reroll-loot" class="btn btn-ink btn-sm" title="Sortear tesouro">${ico("refresh", 13)}</button>
              ${rm.treasure ? `<button type="button" id="btn-rm-clr-loot" class="btn btn-wax btn-sm" title="Remover tesouro">${ico("trash", 13)}</button>` : ""}
            </div>
          </div>
          ${rm.treasure ? `<div>${hub.esc(rm.treasure.summary)}</div>` : `<div class="muted-note">Nenhum tesouro — clique no botão de rerrolar para gerar saque.</div>`}
        </div>

        <!-- NOTAS DO MESTRE -->
        <label class="no-glossary" style="display:block; font-size:0.76rem; font-weight:700;">Notas Rápidas da Sala #${rm.num}:
          <textarea id="rm-notes-live" rows="2" style="width:100%; margin-top:0.18rem;" placeholder="Segredos, mudanças após combate ou pistas deixadas pelo grupo...">${hub.esc(rm.notes || "")}</textarea>
        </label>
      </div>`;
  }

  /* === FIM DA PARTE 1/2 — COLE A PARTE 2/2 LOGO ABAIXO === */
  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DO GERADOR DE MASMORRAS (<canvas> 2D HiDPI • v7.2)
     -------------------------------------------------------------------------- */
  function render(ctx) {
    const { prof, container, rootRender, hub } = ctx;
    const temas = getTemas();
    const engine = getEngine();
    const rend = getRenderer();

    if (!temas || !engine || !rend) {
      container.innerHTML = `<div class="muted-note">Módulos do Gerador de Masmorras não carregados.</div>`;
      return;
    }

    const savedDungeons = hub.getSavedDungeons();
    const dng = ui.activeDungeon;
    const fl = getActiveFloor(dng);
    if (fl && !fl.rooms.some((r) => r.id === ui.selectedRoomId)) {
      ui.selectedRoomId = fl.rooms[0] ? fl.rooms[0].id : 1;
    }
    const selRoom = fl ? fl.rooms.find((r) => r.id === ui.selectedRoomId) : null;

    container.innerHTML = `
      <!-- PAINEL DE CONFIGURAÇÃO & GERAÇÃO -->
      <div class="feature-card no-glossary" style="border-left-color:var(--arcane); margin-bottom:0.6rem;">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div>
            <h3>Gerador Cartográfico de Masmorras</h3>
            <div class="muted-note" style="font-size:0.76rem;">
              Mapas táteis e hachurados, Névoa de Guerra clicável, zoom multi-toque, régua, puzzles e exportação PNG para Mestre e Jogadores.
            </div>
          </div>
          <div class="inline-controls wrap">
            <button type="button" id="btn-dng-gen" class="btn btn-arcane">Gerar Masmorra</button>
          </div>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.38rem;">
          <select id="dng-type" title="Tema / Bioma">
            ${Object.values(temas.THEMES).map((t) => `<option value="${t.id}" ${ui.typeId === t.id ? "selected" : ""}>${t.icon} ${hub.esc(t.label)}</option>`).join("")}
          </select>
          <select id="dng-size" title="Salas por andar">
            ${Object.values(temas.SIZES).map((s) => `<option value="${s.id}" ${ui.sizeId === s.id ? "selected" : ""}>${hub.esc(s.label)}</option>`).join("")}
          </select>
          <select id="dng-floors" title="Quantidade de Andares">
            ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${Number(ui.floorsCount) === n ? "selected" : ""}>${n} Andar${n > 1 ? "es" : ""}</option>`).join("")}
          </select>
          <select id="dng-vert" title="Orientação Vertical">
            ${Object.values(temas.VERTICAL_MODES).map((v) => `<option value="${v.id}" ${ui.verticalMode === v.id ? "selected" : ""}>${v.icon} ${hub.esc(v.label)}</option>`).join("")}
          </select>
          <select id="dng-tier" title="Patamar I–IV">
            ${temas.TIERS.map((ti) => `<option value="${ti.num}" ${Number(ui.tierNum) === ti.num ? "selected" : ""}>${hub.esc(ti.label)}</option>`).join("")}
          </select>
        </div>

        <div class="shelf-controls-row" style="margin-bottom:0.35rem;">
          <select id="dng-density" title="Densidade de conteúdo">
            ${Object.values(temas.DENSITIES).map((dn) => `<option value="${dn.id}" ${ui.densityId === dn.id ? "selected" : ""}>${dn.icon} ${hub.esc(dn.label)}</option>`).join("")}
          </select>
          <select id="dng-width" title="Largura dos Corredores">
            ${Object.values(temas.CORRIDOR_WIDTHS).map((w) => `<option value="${w.id}" ${ui.corridorWidthId === w.id ? "selected" : ""}>${w.icon} ${hub.esc(w.label)}</option>`).join("")}
          </select>
          <select id="dng-loc" title="Localização p/ Encontros">
            ${temas.LOCATIONS_LIST.map((l) => `<option value="${l.id}" ${ui.locationId === l.id ? "selected" : ""}>${hub.esc(l.label)}</option>`).join("")}
          </select>
          <input type="text" id="dng-seed" value="${hub.esc(ui.seedInput)}" placeholder="🌱 Seed (vazio = aleatória)" style="max-width:170px;">
          <label class="check-pill" for="dng-f-conflict">
            <input type="checkbox" id="dng-f-conflict" ${ui.enableFactionConflict ? "checked" : ""}>
            <span>⚔️ Conflito de Facções</span>
          </label>
        </div>

        ${savedDungeons.length ? `
          <div class="inline-controls wrap" style="margin-top:0.4rem; padding-top:0.4rem; border-top:1px dashed var(--border);">
            <span class="mini-label">💾 Salvas (${savedDungeons.length}):</span>
            ${savedDungeons.map((sd) => `
              <span class="inline-controls" style="gap:0.15rem;">
                <button type="button" class="btn btn-sm ${dng && dng.id === sd.id ? "btn-arcane" : "btn-ink"}" data-dng-load="${hub.esc(sd.id)}">${hub.esc(sd.name)}</button>
                <button type="button" class="btn btn-wax btn-sm" data-dng-del="${hub.esc(sd.id)}" title="Excluir dungeon salva">✕</button>
              </span>`).join("")}
          </div>` : ""}
      </div>

      ${dng && fl ? `
        <div class="parchment-box">
          <!-- CABEÇALHO DA DUNGEON ATIVA + EXPORTAÇÕES PNG (MESTRE / JOGADORES) + TURNO -->
          <div class="box-header no-glossary" style="margin-bottom:0.45rem;">
            <div style="flex:1; min-width:220px;">
              <input type="text" id="dng-edit-name" value="${hub.esc(dng.name)}" style="font-size:1.05rem; font-weight:800; width:100%; max-width:340px;">
              <div class="tag-list" style="margin-top:0.2rem;">
                <span class="badge badge-arcane">${hub.esc(dng.typeLabel)}</span>
                <span class="badge badge-gold">${hub.esc(dng.tierLabel)}</span>
                <span class="badge badge-ink">${hub.esc(dng.densityLabel)}</span>
                <button type="button" id="btn-dng-copy-seed" class="badge badge-steel" style="cursor:pointer; border:none;" title="Copiar Seed para recriar este mapa">🌱 Seed: ${hub.esc(dng.seed || "—")}</button>
              </div>
            </div>
            <div class="inline-controls wrap">
              <button type="button" id="btn-dng-turn" class="btn btn-gold btn-sm" title="Avança +10 min no Relógio e rola 1d6 Tensão (Turno #${dng.turnCount || 0})">Turno #${(dng.turnCount || 0) + 1} (+10m)</button>
              <button type="button" id="btn-dng-save" class="btn btn-emerald btn-sm">Salvar</button>
              <button type="button" id="btn-dng-copy-md" class="btn btn-ink btn-sm" title="Copiar Chave Completa em Markdown">MD</button>
              <button type="button" id="btn-dng-print" class="btn btn-ink btn-sm" title="Abrir Dossiê A4 pronto para imprimir / salvar PDF">PDF A4</button>
              <button type="button" id="btn-dng-png-gm" class="btn btn-wax btn-sm" title="Baixar mapa PNG do Mestre (com segredos, números e ícones)">PNG Mestre</button>
              <button type="button" id="btn-dng-png-pl" class="btn btn-emerald btn-sm" title="Baixar mapa PNG dos Jogadores (com Névoa de Guerra opaca e sem spoilers)">PNG Jogadores</button>
              ${dng.floors.length > 1 ? `<button type="button" id="btn-dng-png-all" class="btn btn-ink btn-sm" title="Baixar PNG de todos os ${dng.floors.length} andares no modo atual (${ui.playerMode ? "Jogadores" : "Mestre"})">Todos (${dng.floors.length})</button>` : ""}
            </div>
          </div>

          <!-- DOSSIÊ DE ORIGEM, FACÇÕES & TABELA ERRANTE 1d6 (EXPANSÍVEL) -->
          <details class="feature-card" id="dng-dossier-box" style="border-left-color:var(--gold); margin-bottom:0.5rem;" ${ui.showDossier ? "open" : ""}>
            <summary class="no-glossary" style="cursor:pointer; font-weight:800; font-size:0.82rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.35rem;">
              <span>📜 Dossiê de Origem, Facções &amp; Tabela de Encontros Errantes (1d6)</span>
              <span class="badge badge-ink">Turnos gastos: ${dng.turnCount || 0} (${(dng.turnCount || 0) * 10} min)</span>
            </summary>
            <div class="two-col-layout" style="margin-top:0.45rem; font-size:0.79rem;">
              <div style="display:flex; flex-direction:column; gap:0.2rem;">
                ${dng.dossier ? `
                  <div><strong>🏛️ Construtores:</strong> ${hub.esc(dng.dossier.builder)}</div>
                  <div><strong>💥 O que deu errado:</strong> ${hub.esc(dng.dossier.catastrophe)}</div>
                  <div><strong>🚩 Facção Dominante:</strong> ${hub.esc(dng.dossier.mainFaction.name)} — ${hub.esc(dng.dossier.mainFaction.goal)} <em>(${hub.esc(dng.dossier.mainFaction.attitude)})</em></div>
                  ${dng.dossier.rivalFaction ? `<div><strong>⚔️ Facção Rival:</strong> ${hub.esc(dng.dossier.rivalFaction.name)} — ${hub.esc(dng.dossier.rivalFaction.goal)}</div>` : ""}
                  ${dng.dossier.conflictNote ? `<div style="color:var(--wax-dark);"><strong>🔥 Conflito:</strong> ${hub.esc(dng.dossier.conflictNote)}</div>` : ""}
                  <div><strong>🎣 Gancho:</strong> ${hub.esc(dng.dossier.hook)}</div>
                  <div><strong>🗝️ Segredo:</strong> ${hub.esc(dng.dossier.secret)}</div>
                ` : `<div class="muted-note">Dungeon legada sem dossiê de origem.</div>`}
              </div>
              <div>
                <div class="box-header no-glossary" style="margin-bottom:0.2rem;">
                  <strong>🎲 Eventos &amp; Encontros Errantes (1d6)</strong>
                  <button type="button" id="btn-dng-roll-wand" class="btn btn-gold btn-sm">🎲 Rolar 1d6</button>
                </div>
                <ol style="margin:0 0 0 1.1rem; padding:0; display:flex; flex-direction:column; gap:0.14rem; font-size:0.76rem;">
                  ${(dng.wanderingTable || []).map((ev) => `<li>${hub.esc(ev.text)}</li>`).join("")}
                </ol>
              </div>
            </div>
          </details>

          <!-- BARRA DE ANDARES + SELETOR DE ESTILO VISUAL (BATTLEMAP / HACHURADO / BLUEPRINT) -->
          <div class="box-header no-glossary" style="margin-bottom:0.4rem; gap:0.4rem;">
            <div class="segmented wrap">
              ${dng.floors.map((f, idx) => `
                <button type="button" class="seg-btn ${ui.activeFloorIdx === idx ? "active" : ""}" data-dng-floor="${idx}">
                  ${dng.verticalMode === "tower" ? "🏛️" : "⬇️"} ${hub.esc(f.label)} (${f.rooms.length})
                </button>`).join("")}
            </div>
            <div class="segmented wrap">
              ${VISUAL_STYLE_UI.map((st) => `
                <button type="button" class="seg-btn ${ui.visualStyle === st.id ? "active" : ""}" data-dng-style="${st.id}" title="${hub.esc(st.title)}">
                  ${st.icon} ${hub.esc(st.label)}
                </button>`).join("")}
            </div>
          </div>

          <!-- BARRA DE FERRAMENTAS INTERATIVAS DO MAPA -->
          <div class="inline-controls wrap no-glossary" style="justify-content:space-between; margin-bottom:0.4rem; padding:0.35rem 0.45rem; border-radius:6px; border:1px solid var(--border); background:rgba(148,163,184,0.08);">
            <div class="inline-controls wrap" style="gap:0.25rem;">
              <button type="button" class="btn btn-sm ${ui.tool === "select" ? "btn-gold" : "btn-ink"}" data-dng-tool="select">👆 Selecionar</button>
              <button type="button" class="btn btn-sm ${ui.tool === "party" ? "btn-gold" : "btn-ink"}" data-dng-tool="party" title="Toque no mapa para mover o Pino do Grupo e revelar Névoa automaticamente">🧭 Mover Grupo</button>
              <button type="button" class="btn btn-sm ${ui.tool === "fog" ? "btn-gold" : "btn-ink"}" data-dng-tool="fog" title="Toque em qualquer sala para revelar/ocultar Fog-of-War">🌫️ Pincel Névoa</button>
              <button type="button" class="btn btn-sm ${ui.tool === "ruler" ? "btn-gold" : "btn-ink"}" data-dng-tool="ruler" title="Arraste entre dois pontos do mapa para medir em metros">📏 Régua</button>
              <button type="button" class="btn btn-sm ${ui.tool === "pin" ? "btn-gold" : "btn-ink"}" data-dng-tool="pin" title="Toque no mapa para colocar um Pino do Mestre">📌 Pinos</button>
              ${ui.tool === "pin" ? `
                <select id="dng-pin-preset" style="font-size:0.74rem; padding:0.16rem 0.3rem;">
                  ${GM_PIN_PRESETS.map((pp) => `<option value="${pp.kind}" ${ui.pinPresetKind === pp.kind ? "selected" : ""}>${pp.icon} ${hub.esc(pp.label)}</option>`).join("")}
                </select>` : ""}
              ${ui.ruler ? `<button type="button" id="btn-dng-clr-ruler" class="btn btn-wax btn-sm">✕ Régua</button>` : ""}
            </div>

            <div class="inline-controls wrap" style="gap:0.25rem;">
              <button type="button" id="btn-dng-player-mode" class="btn btn-sm ${ui.playerMode ? "btn-emerald" : "btn-wax"}">${ui.playerMode ? "👁️ Jogador" : "👑 Mestre"}</button>
              <button type="button" id="btn-dng-reveal-all" class="btn btn-ink btn-sm" title="Revelar todas as salas deste andar">☀️</button>
              <button type="button" id="btn-dng-hide-all" class="btn btn-ink btn-sm" title="Cobrir este andar com Névoa (exceto entrada)">🌫️</button>
              <button type="button" id="btn-dng-zoom-in" class="btn btn-ink btn-sm">＋</button>
              <button type="button" id="btn-dng-zoom-out" class="btn btn-ink btn-sm">－</button>
              <button type="button" id="btn-dng-fit" class="btn btn-ink btn-sm" title="Centralizar mapa">⌖</button>
              <button type="button" id="btn-dng-full" class="btn btn-arcane btn-sm" title="Abrir mapa amplo / projeção">⛶</button>
            </div>
          </div>

          <!-- CHECKBOXES DE CAMADAS -->
          <div class="tactical-checks no-glossary" style="margin-bottom:0.45rem;">
            <label class="check-pill" for="dng-l-grid"><input type="checkbox" id="dng-l-grid" ${ui.showGrid ? "checked" : ""}><span>Grade 1,5 m</span></label>
            <label class="check-pill" for="dng-l-num"><input type="checkbox" id="dng-l-num" ${ui.showNumbers ? "checked" : ""}><span>Números</span></label>
            <label class="check-pill" for="dng-l-props"><input type="checkbox" id="dng-l-props" ${ui.showProps ? "checked" : ""}><span>🪑 Props &amp; Perigos</span></label>
            <label class="check-pill" for="dng-l-sec"><input type="checkbox" id="dng-l-sec" ${ui.showSecrets ? "checked" : ""}><span>👁️ Segredos</span></label>
            <label class="check-pill" for="dng-l-ico"><input type="checkbox" id="dng-l-ico" ${ui.showIcons ? "checked" : ""}><span>⚔️ Ícones</span></label>
            <label class="check-pill" for="dng-l-leg"><input type="checkbox" id="dng-l-leg" ${ui.showLegend ? "checked" : ""}><span>🗺️ Legenda</span></label>
            <label class="check-pill" for="dng-l-clk"><input type="checkbox" id="dng-l-clk" ${ui.advanceClockOnTurn ? "checked" : ""}><span>⏳ Turno avança Relógio</span></label>
          </div>

          <!-- MAPA CANVAS 2D HiDPI + CHAVE DA SALA -->
          <div class="gm-split-layout" style="grid-template-columns: minmax(0, 1.48fr) minmax(300px, 1fr);">
            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              <div id="dng-canvas-viewport" style="border-radius:8px; overflow:hidden; border:1.5px solid var(--border-strong);"></div>
              <div class="muted-note no-glossary" style="font-size:0.73rem;">
                💡 <strong>Dicas:</strong> Pinça ou roda do mouse para Zoom (até 400%) • Arraste com inércia • Toque numa <strong>Porta Secreta (S)</strong> para revelar/ocultar • Toque em <strong>⬆/⬇</strong> para trocar de andar • Use <strong>🌫️ Pincel Névoa</strong> para clicar sala a sala • Shift+Clique num <strong>Pino</strong> para remover.
              </div>
              ${ui.log.length ? `
                <div class="parchment-box no-glossary" style="margin:0;">
                  <div class="box-header" style="margin-bottom:0.2rem;">
                    <h4>📜 Diário de Exploração da Masmorra</h4>
                    <button type="button" id="btn-dng-clr-log" class="btn btn-ink btn-sm">Limpar</button>
                  </div>
                  <div class="combat-log" style="max-height:130px;">
                    ${ui.log.map((e) => `<div class="log-entry ${e.cls}"><small class="muted-note">[${e.time}]</small> ${e.html}</div>`).join("")}
                  </div>
                </div>` : ""}
            </div>

            <div id="dng-room-detail" class="gm-detail-col">
              ${selRoom ? buildRoomDetailHtml(dng, fl, selRoom, prof, temas, hub) : `<div class="muted-note">Toque em qualquer sala do mapa para inspecionar sua chave completa.</div>`}
            </div>
          </div>
        </div>
      ` : `
        <div class="feature-card no-glossary" style="border-left-color:var(--arcane); text-align:center; padding:1.25rem;">
          <p class="muted-note" style="margin:0;">Escolha o <strong>Tema (12 biomas)</strong>, quantidade de <strong>Andares (1–5)</strong>, <strong>Densidade</strong> e (opcionalmente) uma <strong>Seed</strong> acima e clique em <strong>🎲 Gerar Masmorra</strong>.</p>
        </div>`}
    `;

    /* ==================== EVENTOS DE CONFIGURAÇÃO ==================== */
    container.querySelector("#dng-type").onchange = (e) => {
      ui.typeId = e.target.value;
      const th = temas.getTheme(ui.typeId);
      if (th) {
        ui.verticalMode = th.defaultVertical || "subterranean";
        ui.locationId = th.terrainId || "subterraneo";
      }
      rootRender();
    };
    container.querySelector("#dng-size").onchange = (e) => { ui.sizeId = e.target.value; };
    container.querySelector("#dng-floors").onchange = (e) => { ui.floorsCount = Math.max(1, Math.min(5, parseInt(e.target.value, 10) || 1)); };
    container.querySelector("#dng-vert").onchange = (e) => { ui.verticalMode = e.target.value; };
    container.querySelector("#dng-tier").onchange = (e) => { ui.tierNum = parseInt(e.target.value, 10) || 1; };
    container.querySelector("#dng-density").onchange = (e) => { ui.densityId = e.target.value; };
    container.querySelector("#dng-width").onchange = (e) => { ui.corridorWidthId = e.target.value; };
    container.querySelector("#dng-loc").onchange = (e) => { ui.locationId = e.target.value; };
    container.querySelector("#dng-seed").oninput = (e) => { ui.seedInput = e.target.value.toUpperCase(); };
    container.querySelector("#dng-f-conflict").onchange = (e) => { ui.enableFactionConflict = e.target.checked; };

    container.querySelector("#btn-dng-gen").onclick = () => {
      const nar = getNar();
      const seedToUse = ui.seedInput.trim() || (nar ? nar.makeSeed("DUNG") : undefined);
      const next = engine.generateDungeon({
        sizeId: ui.sizeId,
        typeId: ui.typeId,
        tierNum: ui.tierNum,
        floorsCount: ui.floorsCount,
        verticalMode: ui.verticalMode,
        densityId: ui.densityId,
        corridorWidthId: ui.corridorWidthId,
        locationId: ui.locationId,
        visualStyle: ui.visualStyle,
        enableFactionConflict: ui.enableFactionConflict,
        seed: seedToUse
      });
      if (!next) return;
      enrichAllDungeonRooms(next);
      ui.seedInput = next.seed || seedToUse || "";
      ui.activeDungeon = next;
      ui.activeFloorIdx = 0;
      ui.selectedRoomId = 1;
      ui.playerMode = false;
      ui.tool = "select";
      ui.ruler = null;
      ui.savedCam = null;
      ui.needsFit = true;
      pushLog(`Nova masmorra gerada: <strong>${hub.esc(next.name)}</strong> (${next.floors.length} andar(es) • Seed <code>${hub.esc(next.seed)}</code>).`, "log-hit");
      recordInDice({
        label: `Masmorra Gerada: ${next.name}`,
        source: "Masmorras",
        expression: `Seed ${next.seed}`,
        total: `${next.floors.length} andar(es)`,
        breakdown: `${next.typeLabel} • ${next.tierLabel} • ${next.densityLabel}`
      });
      hub.playSfx("unlock");
      rootRender();
    };

    container.querySelectorAll("[data-dng-load]").forEach((b) => {
      b.onclick = () => {
        const hit = savedDungeons.find((x) => x.id === b.dataset.dngLoad);
        if (!hit) return;
        ui.activeDungeon = engine.normalizeLegacyDungeon(JSON.parse(JSON.stringify(hit)));
        ui.activeFloorIdx = ui.activeDungeon.activeFloorIdx || 0;
        ui.visualStyle = ui.activeDungeon.visualStyle || "tatico";
        ui.selectedRoomId = 1;
        ui.ruler = null;
        ui.savedCam = null;
        ui.needsFit = true;
        hub.playSfx("page");
        rootRender();
      };
    });

    container.querySelectorAll("[data-dng-del]").forEach((b) => {
      b.onclick = () => {
        const did = b.dataset.dngDel;
        hub.deleteDungeon(did);
        if (ui.activeDungeon && ui.activeDungeon.id === did) ui.activeDungeon = null;
        hub.playSfx("click");
        hub.toast("🗑️ Dungeon removida do acervo salvo.");
        rootRender();
      };
    });

    if (!dng || !fl) return;

    /* ==================== EVENTOS DO MAPA CANVAS 2D HiDPI ==================== */
    const viewportCtrl = mountInteractiveViewport(container.querySelector("#dng-canvas-viewport"), dng, ui.activeFloorIdx, {
      onRoomClick: (rid) => {
        const rm = fl.rooms.find((r) => r.id === rid);
        if (!rm) return;
        if (ui.tool === "fog") {
          rm.revealed = !rm.revealed;
        } else {
          ui.selectedRoomId = rid;
        }
        hub.playSfx("click");
        rootRender();
      },
      onMovePartyCell: (gx, gy) => {
        engine.movePartyToGrid(dng, ui.activeFloorIdx, gx, gy);
        if (fl.partyPos && fl.partyPos.roomId) ui.selectedRoomId = fl.partyPos.roomId;
        hub.playSfx("page");
        rootRender();
      },
      onPlacePin: (gx, gy) => {
        const preset = GM_PIN_PRESETS.find((p) => p.kind === ui.pinPresetKind) || GM_PIN_PRESETS[0];
        if (!Array.isArray(fl.gmPins)) fl.gmPins = [];
        fl.gmPins.push({
          id: `pin_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`,
          kind: preset.kind,
          icon: preset.icon,
          label: preset.label,
          gx, gy,
          visibleToPlayers: false
        });
        hub.playSfx("click");
        hub.toast(`📌 Pino <strong>${preset.icon} ${hub.esc(preset.label)}</strong> colocado (clique nele para mostrar/ocultar aos jogadores; Shift+Clique para apagar).`);
        rootRender();
      },
      onPinClick: (pinId, removeNow) => {
        if (!Array.isArray(fl.gmPins)) return;
        const idx = fl.gmPins.findIndex((p) => p.id === pinId);
        if (idx < 0) return;
        if (removeNow) {
          fl.gmPins.splice(idx, 1);
          hub.playSfx("click");
          hub.toast("🗑️ Pino removido.");
        } else {
          fl.gmPins[idx].visibleToPlayers = !fl.gmPins[idx].visibleToPlayers;
          hub.playSfx("page");
          hub.toast(fl.gmPins[idx].visibleToPlayers ? "👁️ Pino visível no Modo Jogador!" : "🔒 Pino oculto apenas para o Mestre.");
        }
        rootRender();
      },
      onDoorClick: (doorId) => {
        const dr = (fl.doors || []).find((x) => x.id === doorId);
        if (!dr) return;
        const dm = temas.DOOR_TYPES[dr.kind] || temas.DOOR_TYPES.common;
        if (dr.kind === "secret") {
          engine.toggleSecretDoor(dng, ui.activeFloorIdx, doorId);
          hub.playSfx("unlock");
          pushLog(`👁️ Passagem Secreta (#${dr.roomA}↔#${dr.roomB}) ${dr.discovered ? "DESCOBERTA" : "ocultada"}.`, "log-hit");
          hub.toast(dr.discovered ? `👁️ Passagem Secreta (#${dr.roomA}↔#${dr.roomB}) revelada no Modo Jogador!` : "🔒 Passagem Secreta ocultada novamente.");
          rootRender();
          return;
        }
        hub.playSfx("click");
        hub.toast(`${dm.icon} <strong>${hub.esc(dm.label)}</strong> (Salas #${dr.roomA}↔#${dr.roomB}${dr.dc ? ` • CD ${dr.dc}` : ""}): ${hub.esc(dm.tactical)}`, 4800);
      },
      onTransitionClick: (targetFloorIdx, targetRoomId) => {
        ui.activeFloorIdx = targetFloorIdx;
        ui.selectedRoomId = targetRoomId;
        ui.ruler = null;
        ui.savedCam = null;
        ui.needsFit = true;
        if (ui.tool === "party") engine.movePartyToRoom(dng, targetFloorIdx, targetRoomId);
        hub.playSfx("page");
        rootRender();
      }
    }, getRenderOpts(dng, { heightPx: 520, autoFit: ui.needsFit }));

    /* ==================== EVENTOS DE BARRA SUPERIOR & ANDARES ==================== */
    container.querySelector("#dng-edit-name").oninput = (e) => { dng.name = e.target.value; };
    const dossierBox = container.querySelector("#dng-dossier-box");
    if (dossierBox) dossierBox.ontoggle = () => { ui.showDossier = Boolean(dossierBox.open); };

    container.querySelector("#btn-dng-copy-seed").onclick = () => {
      ui.seedInput = dng.seed || "";
      if (global.navigator && global.navigator.clipboard) {
        global.navigator.clipboard.writeText(dng.seed || "").catch(() => {});
      }
      hub.playSfx("coin");
      hub.toast(`🌱 Seed <strong>${hub.esc(dng.seed)}</strong> copiada!`);
      rootRender();
    };

    container.querySelector("#btn-dng-turn").onclick = () => {
      const res = engine.rollExplorationTurn(dng, ui.advanceClockOnTurn);
      if (!res) return;
      const tag = res.outcome === "encounter" ? "⚠️ EVENTO!" : (res.outcome === "omen" ? "👁️ PRESSÁGIO" : "✅ Calmo");
      const msg = `⏳ <strong>Turno #${res.turn}</strong> (1d6=${res.tension} → ${tag}): ${hub.esc(res.eventText)}${res.torchWarn ? ` • ${hub.esc(res.torchWarn)}` : ""}`;
      pushLog(msg, res.outcome === "encounter" ? "log-warn" : "log-hit");
      hub.playSfx(res.outcome === "encounter" ? "warn" : "dice");
      hub.toast(msg, 5200);
      if (global.LIVRO_ALMA_SHELL) global.LIVRO_ALMA_SHELL.renderHeaderAndChrome();
      rootRender();
    };

    const bRollWand = container.querySelector("#btn-dng-roll-wand");
    if (bRollWand) {
      bRollWand.onclick = () => {
        const tbl = dng.wanderingTable || [];
        if (!tbl.length) return;
        const r = hub.rollDie(tbl.length);
        const ev = tbl[r - 1] || tbl[0];
        const msg = `🎲 <strong>Tabela Errante (1d${tbl.length}=${r}):</strong> ${hub.esc(ev.text)}`;
        pushLog(msg, "log-warn");
        recordInDice({ label: `Evento Errante (${dng.name})`, source: "Masmorras", expression: `1d${tbl.length}`, total: r, breakdown: ev.text });
        hub.playSfx("dice");
        hub.toast(msg, 4800);
        rootRender();
      };
    }

    container.querySelector("#btn-dng-save").onclick = () => {
      dng.visualStyle = ui.visualStyle;
      const saved = hub.saveDungeon(dng);
      if (saved) {
        ui.activeDungeon.id = saved.id;
        hub.playSfx("unlock");
        hub.toast(`💾 Masmorra <strong>${hub.esc(dng.name)}</strong> (${dng.floors.length} andar(es)) salva no Backup .json!`);
        rootRender();
      }
    };

    container.querySelector("#btn-dng-copy-md").onclick = () => {
      const md = rend.buildMarkdownDossier(dng);
      if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === "function") {
        global.navigator.clipboard.writeText(md).then(() => {
          hub.playSfx("coin");
          hub.toast("📋 Chave completa da Masmorra copiada em Markdown!");
        }).catch(() => hub.openExpandedModal(`📋 Markdown — ${dng.name}`, `<textarea rows="14" style="width:100%;">${hub.esc(md)}</textarea>`));
      } else {
        hub.openExpandedModal(`📋 Markdown — ${dng.name}`, `<textarea rows="14" style="width:100%;">${hub.esc(md)}</textarea>`);
      }
    };

    container.querySelector("#btn-dng-print").onclick = () => rend.openPrintDossier(dng, { visualStyle: ui.visualStyle }, hub);
    container.querySelector("#btn-dng-png-gm").onclick = () => rend.exportFloorPng(dng, ui.activeFloorIdx, getRenderOpts(dng, { playerMode: false }), hub);
    container.querySelector("#btn-dng-png-pl").onclick = () => rend.exportFloorPng(dng, ui.activeFloorIdx, getRenderOpts(dng, { playerMode: true }), hub);
    const bPngAll = container.querySelector("#btn-dng-png-all");
    if (bPngAll) bPngAll.onclick = () => rend.exportAllFloorsPng(dng, getRenderOpts(dng), hub);

    container.querySelectorAll("[data-dng-floor]").forEach((b) => {
      b.onclick = () => {
        ui.activeFloorIdx = parseInt(b.dataset.dngFloor, 10) || 0;
        ui.selectedRoomId = 1;
        ui.ruler = null;
        ui.savedCam = null;
        ui.needsFit = true;
        hub.playSfx("page");
        rootRender();
      };
    });

    container.querySelectorAll("[data-dng-style]").forEach((b) => {
      b.onclick = () => {
        ui.visualStyle = b.dataset.dngStyle;
        dng.visualStyle = ui.visualStyle;
        hub.playSfx("click");
        rootRender();
      };
    });

    container.querySelectorAll("[data-dng-tool]").forEach((b) => {
      b.onclick = () => {
        ui.tool = b.dataset.dngTool;
        if (ui.tool !== "ruler") ui.ruler = null;
        hub.playSfx("click");
        rootRender();
      };
    });

    const pinSel = container.querySelector("#dng-pin-preset");
    if (pinSel) pinSel.onchange = (e) => { ui.pinPresetKind = e.target.value; };
    const bClrRuler = container.querySelector("#btn-dng-clr-ruler");
    if (bClrRuler) bClrRuler.onclick = () => { ui.ruler = null; rootRender(); };

    container.querySelector("#btn-dng-player-mode").onclick = () => { ui.playerMode = !ui.playerMode; hub.playSfx("click"); rootRender(); };
    container.querySelector("#btn-dng-reveal-all").onclick = () => { fl.rooms.forEach((r) => { r.revealed = true; }); hub.playSfx("unlock"); rootRender(); };
    container.querySelector("#btn-dng-hide-all").onclick = () => { fl.rooms.forEach((r, i) => { r.revealed = i === 0; }); hub.playSfx("click"); rootRender(); };
    container.querySelector("#btn-dng-zoom-in").onclick = () => { if (viewportCtrl) viewportCtrl.zoomIn(); };
    container.querySelector("#btn-dng-zoom-out").onclick = () => { if (viewportCtrl) viewportCtrl.zoomOut(); };
    container.querySelector("#btn-dng-fit").onclick = () => { if (viewportCtrl) viewportCtrl.fitCenter(); };
    container.querySelector("#btn-dng-full").onclick = () => openFullscreenMapModal(dng, ui.activeFloorIdx, hub, rootRender);

    const bindLayer = (id, key) => { const el = container.querySelector(id); if (el) el.onchange = (e) => { ui[key] = e.target.checked; rootRender(); }; };
    bindLayer("#dng-l-grid",  "showGrid");
    bindLayer("#dng-l-num",   "showNumbers");
    bindLayer("#dng-l-props", "showProps");
    bindLayer("#dng-l-sec",   "showSecrets");
    bindLayer("#dng-l-ico",   "showIcons");
    bindLayer("#dng-l-leg",   "showLegend");
    const chkClk = container.querySelector("#dng-l-clk");
    if (chkClk) chkClk.onchange = (e) => { ui.advanceClockOnTurn = e.target.checked; };

    const bClrLog = container.querySelector("#btn-dng-clr-log");
    if (bClrLog) bClrLog.onclick = () => { ui.log = []; rootRender(); };

    /* ==================== EVENTOS DA CHAVE DA SALA SELECIONADA ==================== */
    const nar = getNar();
    const locker = getLocker();
    if (nar && locker) {
      nar.bindLockButtons(container, locker, () => {
        hub.playSfx("click");
        rootRender();
      });
    }

    if (selRoom) {
      container.querySelector("#btn-rm-party-here").onclick = () => {
        engine.movePartyToRoom(dng, ui.activeFloorIdx, selRoom.id);
        hub.playSfx("page");
        hub.toast(`Grupo movido para a <strong>Sala #${selRoom.num}</strong> (Névoa revelada)!`);
        rootRender();
      };
      container.querySelector("#btn-rm-fog").onclick = () => { selRoom.revealed = !selRoom.revealed; hub.playSfx("click"); rootRender(); };
      container.querySelector("#btn-rm-edit").onclick = () => openRoomEditorModal(dng, fl, selRoom, hub, rootRender);
      container.querySelector("#btn-rm-reroll-all").onclick = () => {
        if (!locker || !locker.isLocked("props")) engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "props");
        if (!locker || !locker.isLocked("encounter")) engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "encounter");
        if (!locker || !locker.isLocked("trap")) engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "trap");
        if (!locker || !locker.isLocked("puzzle")) engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "puzzle");
        if (!locker || !locker.isLocked("treasure")) engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "treasure");
        if (!locker || !locker.isLocked("sensory")) {
          enrichRoomSensory(dng, ui.activeFloorIdx, selRoom, nar ? nar.makeSeed("RM") : Date.now().toString(36));
        }
        hub.playSfx("dice");
        hub.toast(`Sala #${selRoom.num} rerrolada (blocos travados preservados).`);
        rootRender();
      };

      const bReSens = container.querySelector("#btn-rm-reroll-sensory");
      if (bReSens) {
        bReSens.onclick = () => {
          enrichRoomSensory(dng, ui.activeFloorIdx, selRoom, nar ? nar.makeSeed("SN") : Date.now().toString(36));
          hub.playSfx("dice");
          rootRender();
        };
      }

      container.querySelectorAll("[data-rm-status]").forEach((b) => {
        b.onclick = () => { selRoom.status = b.dataset.rmStatus; hub.playSfx("click"); rootRender(); };
      });

      container.querySelectorAll("[data-rm-jump-floor]").forEach((b) => {
        b.onclick = () => {
          const [fIdx, rId] = b.dataset.rmJumpFloor.split(":").map((x) => parseInt(x, 10) || 0);
          ui.activeFloorIdx = fIdx;
          ui.selectedRoomId = rId || 1;
          ui.savedCam = null;
          ui.needsFit = true;
          hub.playSfx("page");
          rootRender();
        };
      });

      const bQrDesc = container.querySelector("#btn-rm-qr-desc");
      if (bQrDesc) bQrDesc.onclick = () => emitRoomSensoryQr(dng, fl, selRoom, hub);

      const bReProps = container.querySelector("#btn-rm-reroll-props");
      if (bReProps) bReProps.onclick = () => { engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "props"); hub.playSfx("dice"); rootRender(); };

      container.querySelectorAll("[data-rm-secret]").forEach((b) => {
        b.onclick = () => {
          const dr = engine.toggleSecretDoor(dng, ui.activeFloorIdx, b.dataset.rmSecret);
          if (dr) {
            hub.playSfx("unlock");
            hub.toast(dr.discovered ? "👁️ Porta Secreta descoberta (visível no Modo Jogador)!" : "🔒 Porta Secreta oculta novamente.");
            rootRender();
          }
        };
      });

      // Encontro (statblock completo do Bestiário)
      container.querySelector("#btn-rm-reroll-enc").onclick = () => { engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "encounter"); hub.playSfx("dice"); rootRender(); };
      const bClrEnc = container.querySelector("#btn-rm-clr-enc");
      if (bClrEnc) bClrEnc.onclick = () => { selRoom.encounter = null; hub.playSfx("click"); rootRender(); };
      container.querySelectorAll("[data-rm-stat-mon]").forEach((b) => {
        b.onclick = () => {
          openMonsterQuickStatblockModal(b.dataset.rmStatMon, b.dataset.rmStatName, hub);
        };
      });

      // Armadilha
      container.querySelector("#btn-rm-reroll-trap").onclick = () => { engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "trap"); hub.playSfx("dice"); rootRender(); };
      const bClrTrap = container.querySelector("#btn-rm-clr-trap");
      if (bClrTrap) bClrTrap.onclick = () => { selRoom.trap = null; hub.playSfx("click"); rootRender(); };
      const bRollTrap = container.querySelector("#btn-rm-roll-trap");
      if (bRollTrap && selRoom.trap) {
        bRollTrap.onclick = () => {
          const tr = selRoom.trap;
          if (tr.isAttack) {
            const d20 = hub.rollDie(20);
            const total = d20 + (Number(tr.atkBonus) || 6);
            const isCrit = d20 === 20;
            const dr = hub.rollFormula(tr.dmgExpr || "2d6", isCrit);
            const msg = `⚔️ <strong>${hub.esc(tr.name)}</strong> (Sala #${selRoom.num}) — Atk <strong>${total}</strong> (d20=${d20}+${tr.atkBonus || 6}${isCrit ? " 🌟CRIT" : ""}) → <strong>${dr.total} ${hub.esc(tr.dmgType || "")}</strong> [${dr.text}]`;
            pushLog(msg, "log-warn");
            recordInDice({ label: `Masmorra #${selRoom.num}: ${tr.name}`, source: "Masmorras", expression: `1d20+${tr.atkBonus || 6}`, total, breakdown: `[${d20}] • Dano ${dr.total} ${tr.dmgType || ""}`, isCrit, damageType: tr.dmgType });
            hub.playSfx(isCrit ? "crit" : "bomb");
            hub.toast(msg, 4800);
          } else {
            const dr = hub.rollFormula(tr.dmgExpr || "2d6", false);
            const msg = `<strong>${hub.esc(tr.name)}</strong> (Sala #${selRoom.num} • ${hub.esc(tr.mode)} CD ${tr.saveDC}) → <strong>${dr.total} ${hub.esc(tr.dmgType || "")}</strong> [${dr.text}]`;
            pushLog(msg, "log-warn");
            recordInDice({ label: `Masmorra #${selRoom.num}: ${tr.name}`, source: "Masmorras", expression: tr.dmgExpr || "2d6", total: dr.total, breakdown: `${dr.text} ${tr.dmgType || ""} (${tr.mode} CD ${tr.saveDC})`, damageType: tr.dmgType });
            hub.playSfx("bomb");
            hub.toast(msg, 4800);
          }
          rootRender();
        };
      }

      // Puzzle da Sala
      container.querySelector("#btn-rm-reroll-puz").onclick = () => { engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "puzzle"); hub.playSfx("dice"); rootRender(); };
      const bClrPuz = container.querySelector("#btn-rm-clr-puz");
      if (bClrPuz) bClrPuz.onclick = () => { selRoom.puzzle = null; hub.playSfx("click"); rootRender(); };
      const bProjPuz = container.querySelector("#btn-rm-proj-puz");
      if (bProjPuz && selRoom.puzzle) {
        bProjPuz.onclick = () => {
          const puzDb = getPuzDb();
          const puzUi = getPuzUi();
          const fullPuz = puzDb && typeof puzDb.getById === "function" ? puzDb.getById(selRoom.puzzle.id) : selRoom.puzzle;
          if (puzUi && typeof puzUi.openPlayerProjectionModal === "function" && fullPuz) {
            puzUi.openPlayerProjectionModal(fullPuz, {
              hub,
              tierNum: dng.tierNum,
              onStateChange: (live) => {
                selRoom.puzzle.errors = live.errors;
                if (live.solved && !selRoom.puzzle.solved) {
                  selRoom.puzzle.solved = true;
                  (fl.doors || []).forEach((dr) => {
                    if (dr.kind === "puzzle_sealed" && (dr.roomA === selRoom.id || dr.roomB === selRoom.id)) dr.opened = true;
                  });
                  pushLog(`✅ Puzzle <strong>${hub.esc(selRoom.puzzle.name)}</strong> (Sala #${selRoom.num}) resolvido — selos destrancados!`, "log-hit");
                }
                rootRender();
              }
            });
          } else {
            hub.toast("⚠️ Módulo de Projeção de Puzzles não carregado.");
          }
        };
      }
      const bQrPuz = container.querySelector("#btn-rm-qr-puz");
      if (bQrPuz && selRoom.puzzle) {
        bQrPuz.onclick = () => {
          const puzUi = getPuzUi();
          if (puzUi && typeof puzUi.emitPuzzleRiddleQr === "function") puzUi.emitPuzzleRiddleQr(selRoom.puzzle, hub);
        };
      }
      const bSolvePuz = container.querySelector("#btn-rm-puz-solve");
      if (bSolvePuz && selRoom.puzzle) {
        bSolvePuz.onclick = () => {
          selRoom.puzzle.solved = !selRoom.puzzle.solved;
          if (selRoom.puzzle.solved) {
            (fl.doors || []).forEach((dr) => {
              if (dr.kind === "puzzle_sealed" && (dr.roomA === selRoom.id || dr.roomB === selRoom.id)) dr.opened = true;
            });
            pushLog(`✅ Puzzle <strong>${hub.esc(selRoom.puzzle.name)}</strong> (Sala #${selRoom.num}) resolvido!`, "log-hit");
            hub.playSfx("unlock");
            hub.toast("✅ Puzzle resolvido e portas seladas adjacentes destrancadas!");
          } else {
            hub.playSfx("click");
          }
          rootRender();
        };
      }
      const bFailPuz = container.querySelector("#btn-rm-puz-fail");
      if (bFailPuz && selRoom.puzzle) {
        bFailPuz.onclick = () => {
          selRoom.puzzle.errors = (Number(selRoom.puzzle.errors) || 0) + 1;
          const dr = hub.rollFormula(selRoom.puzzle.dmgExpr || "2d8", false);
          const msg = `💥 Erro #${selRoom.puzzle.errors} no Puzzle <strong>${hub.esc(selRoom.puzzle.name)}</strong> (${hub.esc(selRoom.puzzle.failSave)} CD ${selRoom.puzzle.saveDC}): <strong>${dr.total} ${hub.esc(selRoom.puzzle.failDmgType)}</strong> [${dr.text}]`;
          pushLog(msg, "log-warn");
          recordInDice({ label: `Erro Puzzle Sala #${selRoom.num}: ${selRoom.puzzle.name}`, source: "Masmorras", expression: selRoom.puzzle.dmgExpr || "2d8", total: dr.total, breakdown: `${dr.text} ${selRoom.puzzle.failDmgType}`, damageType: selRoom.puzzle.failDmgType });
          hub.playSfx("bomb");
          hub.toast(msg, 4800);
          rootRender();
        };
      }

      // Tesouro
      container.querySelector("#btn-rm-reroll-loot").onclick = () => { engine.rerollRoomContent(dng, ui.activeFloorIdx, selRoom.id, "treasure"); hub.playSfx("dice"); rootRender(); };
      const bClrLoot = container.querySelector("#btn-rm-clr-loot");
      if (bClrLoot) bClrLoot.onclick = () => { selRoom.treasure = null; hub.playSfx("click"); rootRender(); };
      const bQrLoot = container.querySelector("#btn-rm-loot-qr");
      if (bQrLoot && selRoom.treasure) {
        bQrLoot.onclick = () => {
          const items = (selRoom.treasure.items || []).map((x) => x.payload).filter(Boolean);
          hub.emitLootQr({ coins: selRoom.treasure.coins || null, items, note: `${dng.name} (${fl.code}) — Sala #${selRoom.num}` });
        };
      }
      const bDelivLoot = container.querySelector("#btn-rm-loot-deliver");
      if (bDelivLoot && selRoom.treasure && prof) {
        bDelivLoot.onclick = () => {
          const tr = selRoom.treasure;
          const orbsArr = (tr.items || []).filter((x) => x.orbTier).map((x) => ({ tier: x.orbTier, category: x.orbCategory || "universal", qty: x.qty || 1 }));
          const directItems = (tr.items || []).filter((x) => !x.orbTier && x.payload).map((x) => x.payload);
          hub.deliverLootBundleToActiveHero({ coins: tr.coins || null, items: directItems, orbs: orbsArr.length ? orbsArr : null }, prof);
        };
      }

      // Notas ao vivo
      const notesEl = container.querySelector("#rm-notes-live");
      if (notesEl) notesEl.oninput = (e) => { selRoom.notes = e.target.value; };

      enhanceScope(container.querySelector("#dng-room-detail"), hub);
    }
  }

  /* --------------------------------------------------------------------------
     6. EXPORTAÇÃO PÚBLICA RETROCOMPATÍVEL (`LIVRO_ALMA_GEN_DUNGEON`)
     -------------------------------------------------------------------------- */
  const API = {
    VERSION: "8.3.0",
    get SIZES()         { const t = getTemas(); return t ? t.SIZES : {}; },
    get DUNGEON_TYPES() { const t = getTemas(); return t ? t.THEMES : {}; },
    generateDungeon: (cfg) => {
      const e = getEngine();
      const dng = e ? e.generateDungeon(cfg) : null;
      if (dng) enrichAllDungeonRooms(dng);
      return dng;
    },
    enrichRoomSensory,
    getSavedCount: () => {
      const h = global.LIVRO_ALMA_MESTRE_HUB;
      return h && typeof h.getSavedDungeons === "function" ? h.getSavedDungeons().length : 0;
    },
    buildDungeonSvgString: (dng, opts) => {
      const r = getRenderer();
      const e = getEngine();
      const normDng = e ? e.normalizeLegacyDungeon(dng) : dng;
      return r ? r.buildFloorSvgString(normDng, (opts && opts.floorIdx) || 0, opts) : "";
    },
    exportDungeonPng: (dng, asPlayerView, hub) => {
      const r = getRenderer();
      const e = getEngine();
      const normDng = e ? e.normalizeLegacyDungeon(dng) : dng;
      if (r) r.exportFloorPng(normDng, ui.activeFloorIdx || 0, getRenderOpts(normDng, { playerMode: Boolean(asPlayerView) }), hub);
    },
    render
  };

  global.LIVRO_ALMA_GEN_DUNGEON = API;
  if (global.LIVRO_ALMA_MESTRE_GERADORES && typeof global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator === "function") {
    global.LIVRO_ALMA_MESTRE_GERADORES.registerGenerator("dungeon", API);
  }
})(window);
