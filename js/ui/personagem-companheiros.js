/* ============================================================================
   LIVRO DA ALMA v7.4.0 — LOTE 4: COMPANHEIROS & FORMA SELVAGEM 2024
   COM 180 ARQUÉTIPOS ANATÔMICOS HiDPI (256×256) & ZOOM DE RETRATO
   Arquivo: js/ui/personagem-companheiros.js
   Exportação Global: window.LIVRO_ALMA_COMPANHEIROS
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART v7.4.0 + 8 Packs)
     - js/core/art-engine.js (LIVRO_ALMA_ART — ponte opcional)
     - js/core/glossary-inline.js (LIVRO_ALMA_GLOSSARY_INLINE — Glossário Vivo)
     - js/core/qr-engine.js (LIVRO_ALMA_QR)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/monstros/registro-monstros.js (LIVRO_ALMA_MONSTROS)
   Novidades v7.4.0:
     - Suporte aos 180 arquétipos anatômicos HiDPI (256×256) para familiares,
       montarias, bestas primais, constructos e formas selvagens
     - Retratos clicáveis (ficha do companheiro e banner de Forma Selvagem)
       para visualização ampliada em alta nitidez
     - Preview 256×256 ao vivo com exibição do arquétipo detectado em PT no
       modal de Criar Aliado Personalizado (Modo Mestre)
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];

  const ROLE_LABELS = {
    mount_common:        "🐎 Montaria",
    familiar:            "🦉 Familiar",
    pact_chain_familiar: "😈 Pacto da Corrente",
    wild_shape:          "🐺 Forma Selvagem",
    ranger_companion:    "🐾 Besta Primal",
    steed_spell:         "✨ Corcel Sobrenatural",
    artificer_construct: "⚙️ Constructo Artífice",
    summon_spell:        "🔮 Invocação",
    title_gold_dragon:   "🐉 Aliado de Título",
    title_warrior:       "⚔️ Aliado de Título",
    title_giant:         "🗿 Aliado de Título",
    gm_granted:          "👑 Concedido pelo Mestre"
  };

  const QUICK_CONDITIONS = [
    "Caído", "Agarrado", "Amedrontado", "Envenenado",
    "Impedido", "Atordoado", "Inconsciente", "Invisível"
  ];

  const ui = {
    selectedCompId: null,
    catalogQuery: "",
    catalogTag: "all",
    showCatalog: false
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, ARTE DE CRIATURAS v7.4 & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()       { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()      { return global.LIVRO_ALMA_PREREQ || null; }
  function getCreatureArt() { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getGlossary()    { return global.LIVRO_ALMA_GLOSSARY_INLINE || null; }
  function getShell()       { return global.LIVRO_ALMA_SHELL || null; }
  function getQr()          { return global.LIVRO_ALMA_QR || null; }
  function getMonsters()    { return global.LIVRO_ALMA_MONSTROS || global.GRIMORIO_BESTIARIO || null; }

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

  function getMod(score) {
    return Math.floor(((Number(score) || 10) - 10) / 2);
  }

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function isGm() {
    const st = getStore();
    return Boolean(st && typeof st.isGmUnlocked === "function" && st.isGmUnlocked());
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function enhanceScope(el) {
    const gl = getGlossary();
    if (gl && el && typeof gl.enhanceContainer === "function") {
      gl.enhanceContainer(el);
    }
  }

  function buildPortraitDescriptor(c) {
    if (!c) return null;
    const baseName = c.name || c.speciesName || "Companheiro";
    const fullName = (c.speciesName && norm(c.speciesName) !== norm(baseName))
      ? `${baseName} (${c.speciesName})`
      : baseName;
    return {
      id: c.monsterId || c.id || fullName,
      name: fullName,
      en: c.en || "",
      tag: c.tag || "",
      subType: c.speciesName || c.role || "",
      type: c.type || "Besta",
      size: c.size || "Médio",
      cr: c.cr || "1/4",
      ac: Number(c.ac) || 12,
      speed: c.speed || "9 m",
      traits: Array.isArray(c.traits) ? c.traits : [],
      actions: Array.isArray(c.actions) ? c.actions : []
    };
  }

  function getArchetypeMeta(entity) {
    const cApi = getCreatureArt();
    if (!cApi || !entity || typeof cApi.extractCreatureTraits !== "function") return null;
    const desc = buildPortraitDescriptor(entity);
    const tr = cApi.extractCreatureTraits(desc);
    if (!tr) return null;
    const map = cApi.ARCHETYPE_LABELS || {};
    const label = (typeof cApi.getArchetypeLabel === "function" ? cApi.getArchetypeLabel(tr.archetype) : map[tr.archetype])
      || String(tr.archetype || "").replace(/_/g, " ");
    return { traits: tr, key: tr.archetype, label };
  }

  function renderCreatureThumb(entity, sizePx, opts) {
    if (!entity) return "";
    const desc = buildPortraitDescriptor(entity);
    const cfg = Object.assign({ size: sizePx || 42 }, opts || {});
    const cApi = getCreatureArt();
    if (cApi && typeof cApi.renderThumbHtml === "function") {
      return cApi.renderThumbHtml(desc, cfg);
    }
    const art = global.LIVRO_ALMA_ART || null;
    if (art && typeof art.renderCreatureThumbHtml === "function") {
      return art.renderCreatureThumbHtml(desc, cfg);
    }
    return "";
  }

  function openCompanionPortraitModal(entity, titlePrefix) {
    const sh = getShell();
    const cApi = getCreatureArt();
    if (!sh || !entity || !cApi || typeof cApi.renderToCanvas !== "function") return;
    const desc = buildPortraitDescriptor(entity);
    const meta = getArchetypeMeta(entity);
    const tr = meta ? meta.traits : null;

    const tags = [];
    if (meta && meta.label) tags.push(`🎨 ${meta.label}`);
    if (tr && tr.element) tags.push(`✨ Aura: ${tr.element}`);
    if (tr && tr.isWinged) tags.push("🪽 Alado");

    const body = sh.openDialog(`${titlePrefix || "🐾"} ${entity.name || "Companheiro"}`, `
      <div class="no-glossary" style="display:flex; flex-direction:column; align-items:center; gap:0.6rem; text-align:center; padding:0.25rem 0;">
        <canvas id="comp-zoom-cv" width="256" height="256" style="width:236px; height:236px; border-radius:14px; box-shadow:0 8px 22px rgba(0,0,0,0.42); background:#18100c;"></canvas>
        <div>
          <h3 style="margin:0; font-size:1.15rem;">${esc(entity.name || "Companheiro")}</h3>
          <div class="muted-note" style="font-size:0.8rem; margin-top:0.15rem;">
            ${esc(entity.size || "Médio")} • ${esc(entity.type || "Fera")}${entity.cr ? ` • ND ${esc(entity.cr)}` : ""}
          </div>
        </div>
        ${tags.length ? `
          <div class="tag-list" style="justify-content:center;">
            ${tags.map((t) => `<span class="badge badge-ink">${esc(t)}</span>`).join("")}
          </div>` : ""}
      </div>
    `, "modal-sm");
    if (!body) return;
    const cv = body.querySelector("#comp-zoom-cv");
    if (cv) cApi.renderToCanvas(cv, desc);
  }

  function ensureCompanions(prof) {
    if (!Array.isArray(prof.companions)) prof.companions = [];
    prof.companions.forEach((c) => {
      if (!c) return;
      if (c.hpTemp == null) c.hpTemp = 0;
      if (!Array.isArray(c.conditions)) c.conditions = [];
    });
    return prof.companions;
  }

  /* --------------------------------------------------------------------------
     2. MOTOR DE FORMA SELVAGEM 2024 (1 CLIQUE)
     -------------------------------------------------------------------------- */
  function getWildShapeProfileInfo(prof) {
    const ch = (prof && prof.character) || {};
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const druid = classes.find((c) => c && norm(c.classId) === "druida" && Number(c.level) >= 2);
    const xama = classes.find((c) => c && norm(c.classId) === "xama" && Number(c.level) >= 3 && norm(c.subclass).includes("best"));
    const canUse = Boolean(druid || xama || isGm());
    const druidLvl = druid ? (Number(druid.level) || 2) : (xama ? (Number(xama.level) || 3) : 2);
    const isMoon = Boolean(druid && norm(druid.subclass).includes("lua"));
    const tempHpGrant = isMoon ? druidLvl * 3 : druidLvl;
    const maxUses = druidLvl >= 17 ? 4 : (druidLvl >= 6 ? 3 : 2);
    const spent = Math.max(0, Number(ch.resourceSpent && ch.resourceSpent.res_forma_selv) || 0);
    const availUses = Math.max(0, maxUses - spent);

    const prereq = getPrereq();
    const eff = prereq && typeof prereq.getEffectiveAttributes === "function"
      ? prereq.getEffectiveAttributes(prof)
      : { finals: ch.baseAttrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 }, mods: { SAB: 0 } };
    const moonMinAc = isMoon ? (13 + (Number(eff.mods && eff.mods.SAB) || 0)) : 0;

    return {
      canUse,
      druidLvl,
      isMoon,
      tempHpGrant,
      moonMinAc,
      maxUses,
      availUses,
      mentalAttrs: {
        INT: Number(eff.finals && eff.finals.INT) || 10,
        SAB: Number(eff.finals && eff.finals.SAB) || 10,
        CAR: Number(eff.finals && eff.finals.CAR) || 10
      }
    };
  }

  function activateWildShape(prof, comp) {
    const st = getStore();
    const sh = getShell();
    if (!prof || !prof.character || !comp || !st) return;

    const ch = prof.character;
    if (!ch.classState || typeof ch.classState !== "object") ch.classState = {};
    if (!ch.resourceSpent || typeof ch.resourceSpent !== "object") ch.resourceSpent = {};

    const wsInfo = getWildShapeProfileInfo(prof);
    const beastAc = Math.max(Number(comp.ac) || 10, wsInfo.moonMinAc || 0);

    const prevTemp = Math.max(0, Number(ch.hpTemp) || 0);
    ch.hpTemp = Math.max(prevTemp, wsInfo.tempHpGrant);
    if (ch.vitals) ch.vitals.hpTemp = ch.hpTemp;

    if (wsInfo.availUses > 0) {
      ch.resourceSpent.res_forma_selv = (Number(ch.resourceSpent.res_forma_selv) || 0) + 1;
    }

    ch.classState.activeWildShape = {
      companionId: comp.id,
      monsterId: comp.monsterId || null,
      speciesName: comp.speciesName || comp.name,
      name: comp.name,
      type: comp.type || "Besta",
      size: comp.size || "Médio",
      cr: comp.cr || "1/4",
      ac: beastAc,
      speed: comp.speed || "9 m",
      senses: comp.senses || "—",
      attrs: {
        FOR: Number(comp.attrs && comp.attrs.FOR) || 10,
        DES: Number(comp.attrs && comp.attrs.DES) || 10,
        CON: Number(comp.attrs && comp.attrs.CON) || 10
      },
      traits: Array.isArray(comp.traits) ? comp.traits.slice(0, 4) : [],
      actions: Array.isArray(comp.actions) ? comp.actions.slice(0, 4) : [],
      tempHpGranted: wsInfo.tempHpGrant
    };

    st.syncCharacterCompatibility(prof);
    st.save("companions:wild-shape-on");
    st.notifyVitalsRecalc(prof, "companions:wild-shape-on");
    playSfx("unlock");
    if (sh) sh.renderHeaderAndChrome();
    toast(`🐺 <strong>Forma Selvagem ativada: ${esc(comp.name)}!</strong> (+${wsInfo.tempHpGrant} PV Temp • CA ${beastAc} • INT/SAB/CAR e Concentração mantidos)`, 4800);
  }

  function deactivateWildShape(prof) {
    const st = getStore();
    const sh = getShell();
    if (!prof || !prof.character || !st) return;

    const ch = prof.character;
    const prevName = ch.classState && ch.classState.activeWildShape ? ch.classState.activeWildShape.name : "Fera";
    if (ch.classState) ch.classState.activeWildShape = null;

    st.save("companions:wild-shape-off");
    st.notifyVitalsRecalc(prof, "companions:wild-shape-off");
    playSfx("click");
    if (sh) sh.renderHeaderAndChrome();
    toast(`🌿 Retornou à forma original (encerrou <strong>${esc(prevName)}</strong>).`);
  }

  function renderActiveWildShapeBannerHtml(prof) {
    const ch = prof && prof.character;
    const ws = ch && ch.classState && ch.classState.activeWildShape;
    if (!ws) return "";

    const wsInfo = getWildShapeProfileInfo(prof);
    const activeConc = (prof.spells && prof.spells.concentration) || null;
    const wsThumb = renderCreatureThumb(ws, 58, { round: false });

    return `
      <div class="parchment-box" style="margin-bottom:0.75rem; border:2px solid var(--emerald); background:rgba(36,107,71,0.09);">
        <div class="box-header" style="margin-bottom:0.35rem;">
          <div class="inline-controls" style="gap:0.55rem; align-items:center;">
            ${wsThumb ? `
              <button type="button" class="no-glossary" data-ws-zoom-art="1" title="Ampliar retrato da Forma Selvagem" style="padding:0; border:none; background:transparent; cursor:zoom-in; border-radius:8px; flex-shrink:0;">
                ${wsThumb}
              </button>` : ""}
            <div>
              <h3>🐺 Forma Selvagem Ativa — ${esc(ws.name)}</h3>
              <div class="tag-list" style="margin-top:0.2rem;">
                <span class="badge badge-steel">🛡️ CA ${ws.ac}</span>
                <span class="badge badge-emerald">❤️ PV ${ch.hpCurrent}/${ch.hpMax}${ch.hpTemp > 0 ? ` (+${ch.hpTemp} Temp)` : ""}</span>
                <span class="badge badge-ink">🧭 ${esc(ws.speed)}</span>
                ${activeConc ? `<span class="badge badge-arcane">🧠 Conc.: ${esc(activeConc)}</span>` : ""}
              </div>
            </div>
          </div>
          <button type="button" id="btn-ws-deactivate" class="btn btn-wax btn-sm">🌿 Encerrar Forma</button>
        </div>

        <div class="muted-note" style="font-size:0.76rem; margin-bottom:0.4rem;">
          <strong>Físicos da Fera:</strong> FOR ${ws.attrs.FOR} (${fmtMod(getMod(ws.attrs.FOR))}) • DES ${ws.attrs.DES} (${fmtMod(getMod(ws.attrs.DES))}) • CON ${ws.attrs.CON} (${fmtMod(getMod(ws.attrs.CON))})
          &nbsp;|&nbsp;
          <strong>Mentais Mantidos:</strong> INT ${wsInfo.mentalAttrs.INT} • SAB ${wsInfo.mentalAttrs.SAB} • CAR ${wsInfo.mentalAttrs.CAR}
        </div>

        ${(ws.actions || []).length ? `
          <div class="tag-list" style="gap:0.35rem;">
            ${ws.actions.map((act) => `
              <span class="tag-chip">
                ⚔️ <strong>${esc(act.name)}</strong>${act.atkBonus != null ? ` (${fmtMod(act.atkBonus)})` : ""}${act.dmg ? ` • 💥 ${esc(act.dmg)} ${esc(act.dmgType || "")}` : ""}
              </span>`).join("")}
          </div>` : ""}
      </div>`;
  }

  /* --------------------------------------------------------------------------
     3. PAINEL DE ELEGIBILIDADE & LIMITES (ZERO-SPOILER)
     -------------------------------------------------------------------------- */
  function collectProfileSpellNames(prof) {
    const names = [];
    const sp = prof && prof.spells;
    if (!sp) return names;
    (sp.preparedIds || []).forEach((x) => names.push(norm(x)));
    (sp.spellbookIds || []).forEach((x) => names.push(norm(x)));
    (sp.extraAlwaysPrepared || []).forEach((x) => names.push(norm(x)));
    if (sp.byClass && typeof sp.byClass === "object") {
      Object.keys(sp.byClass).forEach((cid) => {
        const b = sp.byClass[cid];
        if (!b) return;
        (b.prepared || []).forEach((x) => names.push(norm(x)));
        (b.spellbook || []).forEach((x) => names.push(norm(x)));
      });
    }
    return names;
  }

  function getEligibilityBadges(prof) {
    const ch = (prof && prof.character) || {};
    const classes = Array.isArray(ch.classes) ? ch.classes : [];
    const spells = collectProfileSpellNames(prof);
    const invocs = (prof && prof.spells && Array.isArray(prof.spells.invocationIds)) ? prof.spells.invocationIds.map(norm) : [];
    const badges = [];

    badges.push({ icon: "🐎", label: "Montaria Comum", detail: "Sempre elegível", cls: "badge-ink" });

    const druid = classes.find((c) => c && norm(c.classId) === "druida" && Number(c.level) >= 2);
    if (druid) {
      const lvl = Number(druid.level) || 2;
      const isMoon = norm(druid.subclass).includes("lua");
      const maxCr = isMoon
        ? (lvl >= 6 ? String(Math.floor(lvl / 3)) : "1")
        : (lvl >= 8 ? "1" : (lvl >= 4 ? "1/2" : "1/4"));
      const canFly = lvl >= 8;
      badges.push({
        icon: "🐺",
        label: `Forma Selvagem (ND ≤ ${maxCr})`,
        detail: `${isMoon ? "Círculo da Lua" : "Druida"} • Natação ok • ${canFly ? "Voo liberado" : "Sem voo até Nv. 8"}`,
        cls: "badge-emerald"
      });
    }

    const warlock = classes.find((c) => c && norm(c.classId) === "bruxo" && Number(c.level) >= 1);
    const hasChain = Boolean(warlock && (invocs.some((i) => i.includes("corrente") || i.includes("chain")) || norm(warlock.subclass).includes("corrente")));
    const hasFamiliarSpell = spells.some((s) => s.includes("familiar"));
    if (hasChain) {
      badges.push({ icon: "😈", label: "Pacto da Corrente", detail: "Familiares padrão + especiais", cls: "badge-arcane" });
    } else if (hasFamiliarSpell) {
      badges.push({ icon: "🦉", label: "Familiar", detail: "Via Convocar Familiar", cls: "badge-steel" });
    }

    const ranger = classes.find((c) => c && norm(c.classId) === "patrulheiro" && Number(c.level) >= 3);
    if (ranger) {
      badges.push({ icon: "🐾", label: "Besta Primal", detail: `Patrulheiro Nv. ${ranger.level}`, cls: "badge-emerald" });
    }

    const paladin = classes.find((c) => c && norm(c.classId) === "paladino" && Number(c.level) >= 5);
    const hasSteedSpell = spells.some((s) => s.includes("montaria") || s.includes("corcel") || s.includes("steed"));
    if (paladin || hasSteedSpell) {
      badges.push({ icon: "✨", label: "Corcel Sobrenatural", detail: "Convocar Montaria", cls: "badge-gold" });
    }

    const art = classes.find((c) => c && norm(c.classId) === "artifice" && Number(c.level) >= 3);
    if (art) {
      badges.push({ icon: "⚙️", label: "Constructo Artífice", detail: `Artífice Nv. ${art.level}`, cls: "badge-steel" });
    }

    if (spells.some((s) => s.includes("invocar") || s.includes("conjurar") || s.includes("summon"))) {
      badges.push({ icon: "🔮", label: "Invocações", detail: "Magias de Conjuração preparadas", cls: "badge-arcane" });
    }

    if (isGm()) {
      badges.push({ icon: "👑", label: "Modo Mestre Ativo", detail: "Catálogo completo liberado", cls: "badge-gold" });
    }

    return badges;
  }

  /* --------------------------------------------------------------------------
     4. MODAL DE CRIAR COMPANHEIRO / ALIADO CUSTOM (MODO MESTRE + PREVIEW 256×256)
     -------------------------------------------------------------------------- */
  function openCustomCompanionModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;

    const body = sh.openDialog("Criar Aliado / Montaria Personalizada", `
      <div class="no-glossary">
        <div class="feature-card" style="border-left-color:var(--gold); display:flex; gap:0.65rem; align-items:center; margin-bottom:0.5rem;">
          <canvas id="cc-art-preview" width="256" height="256" style="width:84px; height:84px; border-radius:8px; background:#18100c; box-shadow:0 2px 5px rgba(0,0,0,0.32);"></canvas>
          <div style="flex:1; min-width:170px;">
            <div class="mini-label">Retrato Ilustrado (Prévia)</div>
            <div id="cc-art-info" class="muted-note" style="font-size:0.74rem; margin-top:0.12rem;">Seleciona automaticamente o arquétipo visual conforme nome, tipo, CA e deslocamento.</div>
          </div>
        </div>

        <div class="field-pair">
          <label for="cc-name">Nome *<input type="text" id="cc-name" name="customCompName" placeholder="Ex.: Lobo Cinzento"></label>
          <label for="cc-type">Tipo / Porte<input type="text" id="cc-type" name="customCompType" value="Besta • Médio"></label>
        </div>
        <div class="three-col-layout" style="margin-top:0.45rem;">
          <label for="cc-ac" class="mini-label">CA<input type="number" id="cc-ac" name="customCompAc" min="1" value="13" style="width:100%;"></label>
          <label for="cc-hp" class="mini-label">PV Máx<input type="number" id="cc-hp" name="customCompHp" min="1" value="18" style="width:100%;"></label>
          <label for="cc-spd" class="mini-label">Deslocamento<input type="text" id="cc-spd" name="customCompSpeed" value="12 m" style="width:100%;"></label>
        </div>
        <div class="field-pair" style="margin-top:0.45rem;">
          <label for="cc-atk-name">Ataque Principal<input type="text" id="cc-atk-name" name="customCompAtkName" value="Mordida"></label>
          <div class="inline-controls">
            <label for="cc-atk-bon" class="mini-label">Acerto (+)<input type="number" id="cc-atk-bon" name="customCompAtkBonus" value="4" style="width:68px;"></label>
            <label for="cc-atk-dmg" class="mini-label">Dano<input type="text" id="cc-atk-dmg" name="customCompAtkDmg" value="1d6+2" style="width:88px;"></label>
          </div>
        </div>
        <label for="cc-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Traços &amp; Notas
          <textarea id="cc-notes" name="customCompNotes" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="Sentidos, habilidades especiais..."></textarea>
        </label>
        <div style="text-align:right; margin-top:0.65rem;">
          <button type="button" id="btn-cc-save" class="btn btn-gold">✅ Vincular à Ficha</button>
        </div>
      </div>
    `, "modal-md");
    if (!body) return;

    const cApi = getCreatureArt();
    const previewCv = body.querySelector("#cc-art-preview");
    const infoEl = body.querySelector("#cc-art-info");
    const refreshPreview = () => {
      if (!cApi || !previewCv || typeof cApi.renderToCanvas !== "function") return;
      const draft = {
        id: "cc_preview",
        name: body.querySelector("#cc-name").value.trim() || "Lobo Cinzento",
        type: body.querySelector("#cc-type").value.trim() || "Besta",
        ac: parseInt(body.querySelector("#cc-ac").value, 10) || 13,
        speed: body.querySelector("#cc-spd").value.trim() || "12 m",
        cr: "1/2",
        traits: [{ name: "Notas", desc: body.querySelector("#cc-notes").value.trim() }]
      };
      cApi.renderToCanvas(previewCv, draft);
      if (infoEl) {
        const meta = getArchetypeMeta(draft);
        if (meta && meta.traits) {
          const parts = [meta.label || meta.key];
          if (meta.traits.element) parts.push(`aura ${meta.traits.element}`);
          if (meta.traits.isWinged) parts.push("alado");
          infoEl.textContent = `Arquétipo detectado: ${parts.join(" • ")}`;
        }
      }
    };
    ["#cc-name", "#cc-type", "#cc-ac", "#cc-spd", "#cc-notes"].forEach((s) => {
      const el = body.querySelector(s);
      if (el) el.addEventListener("input", refreshPreview);
    });
    refreshPreview();

    body.querySelector("#btn-cc-save").onclick = () => {
      const name = body.querySelector("#cc-name").value.trim();
      if (!name) { toast("⚠️ Informe o nome do companheiro."); return; }
      const hp = Math.max(1, parseInt(body.querySelector("#cc-hp").value, 10) || 10);
      const ac = Math.max(1, parseInt(body.querySelector("#cc-ac").value, 10) || 12);
      const atkName = body.querySelector("#cc-atk-name").value.trim() || "Ataque";
      const atkBon = parseInt(body.querySelector("#cc-atk-bon").value, 10) || 3;
      const atkDmg = body.querySelector("#cc-atk-dmg").value.trim() || "1d6+1";

      const list = ensureCompanions(prof);
      const inst = {
        id: st.genId("cmp"),
        speciesName: name,
        name,
        role: "gm_granted",
        size: "Médio",
        type: body.querySelector("#cc-type").value.trim() || "Aliado",
        cr: "—",
        ac,
        hpMax: hp,
        hpCurrent: hp,
        hpTemp: 0,
        speed: body.querySelector("#cc-spd").value.trim() || "9 m",
        attrs: { FOR: 12, DES: 12, CON: 12, INT: 6, SAB: 12, CAR: 8 },
        senses: "Percepção Passiva 11",
        languages: "—",
        traits: [],
        actions: [{ name: atkName, atkBonus: atkBon, dmg: atkDmg, dmgType: "Físico", desc: `Ataque corpo a corpo: ${fmtMod(atkBon)} para acertar, dano ${atkDmg}.` }],
        bonusActions: [],
        reactions: [],
        conditions: [],
        notes: body.querySelector("#cc-notes").value.trim()
      };

      list.unshift(inst);
      ui.selectedCompId = inst.id;
      st.save("companions:custom-add");
      st.evaluateBloomUnlocks(prof, { silent: false });
      playSfx("unlock");
      sh.closeDialog();
      toast(`🐾 <strong>${esc(name)}</strong> vinculado à ficha!`);
      render(prof, container);
    };
  }

  /* --------------------------------------------------------------------------
     5. RENDER PRINCIPAL DA SUB-ABA COMPANHEIROS (v7.4.0 — 180 ARQUÉTIPOS HiDPI)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const monApi = getMonsters();
    if (!prof || !container || !st) return;

    const list = ensureCompanions(prof);
    if (list.length && (!ui.selectedCompId || !list.some((c) => c.id === ui.selectedCompId))) {
      ui.selectedCompId = list[0].id;
    }
    const active = list.find((c) => c.id === ui.selectedCompId) || null;
    const wsInfo = getWildShapeProfileInfo(prof);

    const camp = typeof st.getCampaign === "function" ? st.getCampaign() : null;
    const customCreatures = (camp && Array.isArray(camp.customCreatures)) ? camp.customCreatures : [];
    const eligibleCatalog = monApi && typeof monApi.filterCreatures === "function"
      ? monApi.filterCreatures({ query: ui.catalogQuery, tag: ui.catalogTag }, prof, customCreatures)
      : [];

    const eligBadges = getEligibilityBadges(prof);
    const gmMode = isGm();

    container.innerHTML = `
      ${renderActiveWildShapeBannerHtml(prof)}

      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="la-split-bar" style="margin-bottom:0.6rem;">
          <div class="la-bar-left" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
            <h2 style="margin:0;">Companheiros, Montarias &amp; Formas Selvagens</h2>
            <div class="tag-list">
              ${eligBadges.map((b) => `<span class="badge ${b.cls}" title="${esc(b.detail)}">${esc(b.label)}</span>`).join("")}
            </div>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-comp-qr" class="btn btn-ink btn-sm" title="Receber companheiro concedido pelo Mestre via QR">Receber QR</button>
            ${gmMode ? `<button type="button" id="btn-comp-custom" class="btn btn-emerald btn-sm">+ Criar Aliado</button>` : ""}
            <button type="button" id="btn-comp-toggle-cat" class="btn ${ui.showCatalog ? "btn-ink" : "btn-gold"} btn-sm">
              ${ui.showCatalog ? "✕ Fechar Catálogo" : `+ Catálogo Elegível (${eligibleCatalog.length})`}
            </button>
          </div>
        </div>

        ${ui.showCatalog ? `
          <div class="parchment-box" style="margin-bottom:0.65rem; border-color:var(--gold);">
            <div class="muted-note" style="font-size:0.76rem; margin-bottom:0.4rem;"><strong>Zero-Spoiler ativo:</strong> exibindo apenas criaturas elegíveis para as suas classes, magias e montarias comuns.</div>
            <div class="la-filter-strip" style="margin-bottom:0.6rem;">
              <input type="text" id="comp-cat-search" name="companionCatalogSearch" placeholder="Filtrar criaturas elegíveis..." value="${esc(ui.catalogQuery)}">
              <select id="comp-cat-tag" name="companionCatalogTag" aria-label="Filtrar categoria">
                <option value="all">Todas Elegíveis (${eligibleCatalog.length})</option>
                ${Object.keys(ROLE_LABELS).filter((k) => k !== "gm_granted").map((k) => `<option value="${k}" ${ui.catalogTag === k ? "selected" : ""}>${ROLE_LABELS[k]}</option>`).join("")}
              </select>
            </div>
            <div class="service-item-list">
              ${eligibleCatalog.length ? eligibleCatalog.map((m) => `
                <div class="service-card" style="cursor:default;">
                  <div style="display:flex; align-items:center; gap:0.5rem;">
                    ${renderCreatureThumb(m, 44)}
                    <div style="min-width:0; flex:1;">
                      <div class="service-card-head">
                        <strong>${esc(m.name)}</strong>
                        <span class="badge badge-ink">ND ${esc(m.cr)}</span>
                      </div>
                      <div class="muted-note" style="font-size:0.75rem;">${esc(m.size)} • ${esc(m.type)} • CA ${m.ac} • PV ${m.hp} • ${esc(m.speed)}</div>
                    </div>
                  </div>
                  <div class="la-card-footer-split">
                    <span></span>
                    <div class="la-bar-right">
                      <button type="button" class="btn btn-emerald btn-sm" data-add-comp="${esc(m.id)}">+ Vincular à Ficha</button>
                    </div>
                  </div>
                </div>`).join("") : `<div class="muted-note">Nenhuma criatura elegível para este filtro.</div>`}
            </div>
          </div>` : ""}

        <div class="two-col-layout">
          <div>
            <div class="mini-label" style="margin-bottom:0.35rem;">Seus Companheiros Ativos (${list.length})</div>
            ${list.length ? list.map((c) => `
              <div class="vault-item" style="cursor:pointer; border-color:${active && active.id === c.id ? "var(--wax)" : "var(--border)"}; background:${active && active.id === c.id ? "var(--parchment-warm)" : "var(--parchment-card-strong)"};" data-sel-comp="${esc(c.id)}">
                <div style="display:flex; align-items:center; gap:0.5rem; min-width:0; flex:1;">
                  ${renderCreatureThumb(c, 44)}
                  <div style="min-width:0;">
                    <strong>${esc(c.name)}</strong> <span class="badge badge-ink">ND ${esc(c.cr || "—")}</span>
                    <div class="muted-note">${esc(ROLE_LABELS[c.role] || c.type || "Companheiro")} • ❤️ ${c.hpCurrent}/${c.hpMax}${c.hpTemp > 0 ? ` (+${c.hpTemp})` : ""} • 🛡️ CA ${c.ac}</div>
                    ${(c.conditions && c.conditions.length) ? `<div class="tag-list" style="margin-top:0.15rem;">${c.conditions.map((cd) => `<span class="badge badge-wax" style="font-size:0.65rem;">${esc(cd)}</span>`).join("")}</div>` : ""}
                  </div>
                </div>
                <button type="button" class="btn btn-ink btn-sm" data-del-comp="${esc(c.id)}" title="Remover companheiro">✕</button>
              </div>`).join("") : `
              <div class="muted-note">Você ainda não vinculou nenhuma montaria, familiar, forma selvagem ou aliado. Clique em <strong>+ Catálogo Elegível</strong> acima!</div>`}
          </div>

          <div>
            ${active ? renderCompanionStatBlock(active, prof, wsInfo) : `
              <div class="parchment-box" style="text-align:center;">
                <p class="muted-note">Selecione um companheiro à esquerda para visualizar sua ficha tática completa.</p>
              </div>`}
          </div>
        </div>
      </div>
    `;

    const redraw = () => render(prof, container);
    const saveAndRedraw = () => {
      st.save("companions:updated");
      render(prof, container);
    };

    const btnWsOff = container.querySelector("#btn-ws-deactivate");
    if (btnWsOff) btnWsOff.onclick = () => { deactivateWildShape(prof); redraw(); };

    const btnWsZoom = container.querySelector("[data-ws-zoom-art]");
    if (btnWsZoom && prof.character && prof.character.classState && prof.character.classState.activeWildShape) {
      btnWsZoom.onclick = () => {
        playSfx("page");
        openCompanionPortraitModal(prof.character.classState.activeWildShape, "🐺");
      };
    }

    container.querySelector("#btn-comp-toggle-cat").onclick = () => {
      ui.showCatalog = !ui.showCatalog;
      playSfx("click");
      redraw();
    };

    const btnQr = container.querySelector("#btn-comp-qr");
    if (btnQr) {
      btnQr.onclick = () => {
        const qr = getQr();
        if (qr && typeof qr.openScannerModal === "function") qr.openScannerModal();
        else toast("⚠️ Motor QR não carregado.");
      };
    }

    const btnCustom = container.querySelector("#btn-comp-custom");
    if (btnCustom) btnCustom.onclick = () => openCustomCompanionModal(prof, container);

    const qInp = container.querySelector("#comp-cat-search");
    if (qInp) {
      qInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        ui.catalogQuery = e.target.value;
        redraw();
        const again = container.querySelector("#comp-cat-search");
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
    const tSel = container.querySelector("#comp-cat-tag");
    if (tSel) tSel.onchange = (e) => { ui.catalogTag = e.target.value; redraw(); };

    container.querySelectorAll("[data-add-comp]").forEach((btn) => {
      btn.onclick = () => {
        if (!monApi || typeof monApi.createCompanionInstance !== "function") return;
        const mon = monApi.getById(btn.dataset.addComp, customCreatures);
        if (!mon) return;
        const inst = monApi.createCompanionInstance(mon);
        if (!inst) return;
        inst.hpTemp = 0;
        inst.conditions = [];
        list.unshift(inst);
        ui.selectedCompId = inst.id;
        ui.showCatalog = false;
        st.evaluateBloomUnlocks(prof, { silent: false });
        playSfx("unlock");
        toast(`🐾 <strong>${esc(inst.name)}</strong> vinculado à sua ficha!`);
        saveAndRedraw();
      };
    });

    container.querySelectorAll("[data-sel-comp]").forEach((row) => {
      row.onclick = (e) => {
        if (e.target && e.target.closest("[data-del-comp]")) return;
        ui.selectedCompId = row.dataset.selComp;
        playSfx("click");
        redraw();
      };
    });

    container.querySelectorAll("[data-del-comp]").forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.dataset.delComp;
        prof.companions = list.filter((c) => c.id !== cid);
        if (ui.selectedCompId === cid) ui.selectedCompId = prof.companions[0] ? prof.companions[0].id : null;
        playSfx("click");
        saveAndRedraw();
      };
    });

    if (active) {
      const btnCompZoom = container.querySelector("[data-comp-zoom-art]");
      if (btnCompZoom) {
        btnCompZoom.onclick = () => {
          playSfx("page");
          openCompanionPortraitModal(active, "🐾");
        };
      }

      const btnWsOn = container.querySelector("#btn-comp-activate-ws");
      if (btnWsOn) {
        btnWsOn.onclick = () => {
          activateWildShape(prof, active);
          redraw();
        };
      }

      const nameInp = container.querySelector("#comp-edit-name");
      if (nameInp) nameInp.onchange = (e) => { active.name = e.target.value.trim() || active.speciesName || "Companheiro"; saveAndRedraw(); };

      const hpMaxInp = container.querySelector("#comp-edit-hpmax");
      if (hpMaxInp) hpMaxInp.onchange = (e) => {
        active.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
        if (active.hpCurrent > active.hpMax) active.hpCurrent = active.hpMax;
        saveAndRedraw();
      };

      const acInp = container.querySelector("#comp-edit-ac");
      if (acInp) acInp.onchange = (e) => { active.ac = Math.max(1, parseInt(e.target.value, 10) || 10); saveAndRedraw(); };

      const notesInp = container.querySelector("#comp-edit-notes");
      if (notesInp) notesInp.onchange = (e) => { active.notes = e.target.value; st.save("companions:notes"); };

      const applyCompHp = (delta) => {
        if (delta < 0) {
          let dmg = Math.abs(delta);
          const abs = Math.min(Number(active.hpTemp) || 0, dmg);
          active.hpTemp = Math.max(0, (Number(active.hpTemp) || 0) - abs);
          dmg -= abs;
          active.hpCurrent = Math.max(0, (Number(active.hpCurrent) || 0) - dmg);
          playSfx("hit");
        } else if (delta > 0) {
          active.hpCurrent = Math.min(active.hpMax, (Number(active.hpCurrent) || 0) + delta);
          playSfx("heal");
        }
        saveAndRedraw();
      };

      container.querySelectorAll("[data-comp-hp-step]").forEach((btn) => {
        btn.onclick = () => applyCompHp(parseInt(btn.dataset.compHpStep, 10) || 0);
      });

      const deltaVal = () => Math.max(1, parseInt(container.querySelector("#comp-hp-delta").value, 10) || 1);
      const bDmg = container.querySelector("#btn-comp-dmg");
      const bHeal = container.querySelector("#btn-comp-heal");
      const bTemp = container.querySelector("#btn-comp-temp");
      const bFull = container.querySelector("#btn-comp-full");

      if (bDmg)  bDmg.onclick  = () => applyCompHp(-deltaVal());
      if (bHeal) bHeal.onclick = () => applyCompHp(deltaVal());
      if (bTemp) {
        bTemp.onclick = () => {
          active.hpTemp = Math.max(Number(active.hpTemp) || 0, deltaVal());
          playSfx("click");
          saveAndRedraw();
        };
      }
      if (bFull) {
        bFull.onclick = () => {
          active.hpCurrent = active.hpMax;
          active.hpTemp = 0;
          playSfx("heal");
          saveAndRedraw();
        };
      }

      container.querySelectorAll("[data-comp-cond]").forEach((chk) => {
        chk.onchange = () => {
          const cond = chk.dataset.compCond;
          if (chk.checked) {
            if (!active.conditions.includes(cond)) active.conditions.push(cond);
          } else {
            active.conditions = active.conditions.filter((x) => x !== cond);
          }
          playSfx("click");
          saveAndRedraw();
        };
      });
    }

    enhanceScope(container);
  }

  function renderCompanionStatBlock(c, prof, wsInfo) {
    const attrs = c.attrs || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
    const hpTemp = Number(c.hpTemp) || 0;
    const isBloodied = c.hpCurrent > 0 && c.hpCurrent <= Math.floor((Number(c.hpMax) || 1) / 2);
    const canWildShapeThis = Boolean(wsInfo && wsInfo.canUse && (c.role === "wild_shape" || norm(c.type).includes("fera") || norm(c.type).includes("besta")));
    const isCurrentWs = Boolean(prof && prof.character && prof.character.classState && prof.character.classState.activeWildShape && prof.character.classState.activeWildShape.companionId === c.id);
    const portraitHtml = renderCreatureThumb(c, 68);
    const archMeta = getArchetypeMeta(c);

    return `
      <div class="parchment-box" style="border-color:var(--gold);">
        <div style="display:flex; gap:0.6rem; align-items:flex-start; margin-bottom:0.45rem; flex-wrap:wrap;">
          ${portraitHtml ? `
            <button type="button" class="no-glossary" data-comp-zoom-art="1" title="Ampliar retrato${archMeta ? ` • ${esc(archMeta.label)}` : ""}" style="padding:0; border:none; background:transparent; cursor:zoom-in; border-radius:8px; flex-shrink:0;">
              ${portraitHtml}
            </button>` : ""}
          <div class="field-pair" style="flex:1; min-width:200px; margin-bottom:0;">
            <label for="comp-edit-name">Nome do Companheiro
              <input type="text" id="comp-edit-name" name="companionName" value="${esc(c.name)}">
            </label>
            <div class="inline-controls wrap" style="align-items:flex-end;">
              <label for="comp-edit-ac" class="inline-field">CA:<input type="number" id="comp-edit-ac" name="companionAc" min="1" value="${c.ac}" style="width:62px;"></label>
              <label for="comp-edit-hpmax" class="inline-field">PV Máx:<input type="number" id="comp-edit-hpmax" name="companionHpMax" min="1" value="${c.hpMax}" style="width:68px;"></label>
            </div>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:0.45rem;">
          <span class="badge badge-gold">${esc(c.size || "Médio")} • ${esc(c.type || "Fera")} • ND ${esc(c.cr || "—")}</span>
          <span class="badge badge-steel">${esc(c.speed || "9 m")}</span>
          <span class="badge ${c.hpCurrent === 0 ? "badge-wax" : (isBloodied ? "badge-gold" : "badge-emerald")}">PV ${c.hpCurrent}/${c.hpMax}${hpTemp > 0 ? ` (+${hpTemp} Temp)` : ""}</span>
          ${archMeta && archMeta.label ? `<span class="badge badge-ink no-glossary">${esc(archMeta.label)}</span>` : ""}
        </div>

        ${canWildShapeThis ? `
          <div style="margin-bottom:0.5rem;">
            <button type="button" id="btn-comp-activate-ws" class="btn ${isCurrentWs ? "btn-emerald" : "btn-gold"} btn-sm full-width">
              ${isCurrentWs ? "Forma Selvagem Ativa (Reaplicar +PV Temp)" : `Ativar Forma Selvagem (+${wsInfo.tempHpGrant} PV Temp • ${wsInfo.availUses}/${wsInfo.maxUses} usos)`}
            </button>
          </div>` : ""}

        <div class="combat-quick-stepper" style="margin-bottom:0.35rem;">
          <button type="button" class="btn btn-wax btn-sm" data-comp-hp-step="-5">−5</button>
          <button type="button" class="btn btn-wax btn-sm" data-comp-hp-step="-1">−1</button>
          <button type="button" class="btn btn-emerald btn-sm" data-comp-hp-step="1">+1</button>
          <button type="button" class="btn btn-emerald btn-sm" data-comp-hp-step="5">+5</button>
        </div>

        <div class="la-split-bar" style="margin-bottom:0.55rem;">
          <div class="la-bar-left">
            <label for="comp-hp-delta" class="inline-field">Valor:<input type="number" id="comp-hp-delta" name="companionHpDelta" min="1" value="5" style="width:62px;"></label>
          </div>
          <div class="la-bar-right">
            <button type="button" id="btn-comp-dmg" class="btn btn-wax btn-sm">− Dano</button>
            <button type="button" id="btn-comp-heal" class="btn btn-emerald btn-sm">+ Cura</button>
            <button type="button" id="btn-comp-temp" class="btn btn-gold btn-sm">+ Temp</button>
            <button type="button" id="btn-comp-full" class="btn btn-ink btn-sm">↺ Cheios</button>
          </div>
        </div>

        ${c.scalingNote ? `<div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.5rem; font-size:0.78rem;"><strong>📈 Escalonamento com o Dono:</strong> ${esc(c.scalingNote)}</div>` : ""}

        <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:0.25rem; text-align:center; margin-bottom:0.55rem;">
          ${ATTR_KEYS.map((k) => `
            <div style="padding:0.25rem; border:1px solid var(--border); border-radius:5px; background:var(--parchment-card-strong);">
              <div class="mini-label" style="font-size:0.68rem;">${k}</div>
              <strong>${attrs[k]}</strong>
              <div class="muted-note" style="font-size:0.7rem;">${fmtMod(getMod(attrs[k]))}</div>
            </div>`).join("")}
        </div>

        <div class="muted-note" style="font-size:0.78rem; margin-bottom:0.5rem;">
          ${c.saves ? `<div><strong>Salvaguardas:</strong> ${esc(c.saves)}</div>` : ""}
          ${c.skills ? `<div><strong>Perícias:</strong> ${esc(c.skills)}</div>` : ""}
          ${c.resistances ? `<div><strong>Resistências:</strong> ${esc(c.resistances)}</div>` : ""}
          ${c.immunities ? `<div><strong>Imunidades:</strong> ${esc(c.immunities)}</div>` : ""}
          <div><strong>Sentidos:</strong> ${esc(c.senses || "—")} • <strong>Idiomas:</strong> ${esc(c.languages || "—")}</div>
        </div>

        ${(c.traits || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">✨ Traços</div>
            ${c.traits.map((tr) => `<div style="font-size:0.8rem; margin-top:0.15rem;"><strong>${esc(tr.name)}:</strong> ${esc(tr.desc)}</div>`).join("")}
          </div>` : ""}

        ${(c.actions || []).length ? `
          <div style="margin-bottom:0.5rem;">
            <div class="mini-label">⚔️ Ações</div>
            ${c.actions.map((act) => `
              <div class="feature-card" style="margin-top:0.28rem; border-left-color:var(--wax);">
                <div class="box-header" style="margin-bottom:0.12rem;">
                  <strong>${esc(act.name)}</strong>
                  <div class="inline-controls wrap">
                    ${act.atkBonus != null ? `<span class="badge badge-wax">Acerto ${fmtMod(act.atkBonus)}</span>` : ""}
                    ${act.dmg ? `<span class="badge badge-gold">💥 ${esc(act.dmg)} ${esc(act.dmgType || "")}</span>` : ""}
                  </div>
                </div>
                <div style="font-size:0.79rem;">${esc(act.desc)}</div>
              </div>`).join("")}
          </div>` : ""}

        ${(c.bonusActions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.3rem;"><strong>⚡ Ações Bônus:</strong> ${esc(c.bonusActions.join(" • "))}</div>` : ""}
        ${(c.reactions || []).length ? `<div style="font-size:0.79rem; margin-bottom:0.35rem;"><strong>🛡️ Reações:</strong> ${esc(c.reactions.join(" • "))}</div>` : ""}

        <div style="margin-top:0.45rem; padding-top:0.35rem; border-top:1px dashed var(--border);">
          <div class="mini-label" style="margin-bottom:0.25rem;">⚠️ Condições Rápidas</div>
          <div class="tactical-checks">
            ${QUICK_CONDITIONS.map((cond) => {
              const on = Array.isArray(c.conditions) && c.conditions.includes(cond);
              return `
                <label class="check-pill" for="cmp-cd-${esc(cond)}" style="${on ? "border-color:var(--wax); background:rgba(143,29,36,0.14);" : ""}">
                  <input type="checkbox" id="cmp-cd-${esc(cond)}" name="compCond_${esc(cond)}" data-comp-cond="${esc(cond)}" ${on ? "checked" : ""}>
                  <span>${esc(cond)}</span>
                </label>`;
            }).join("")}
          </div>
        </div>

        <label for="comp-edit-notes" class="mini-label" style="display:block; margin-top:0.45rem;">Notas do Companheiro
          <textarea id="comp-edit-notes" name="companionNotes" rows="2" style="width:100%; margin-top:0.2rem;" placeholder="Sela, alforje, comandos especiais...">${esc(c.notes || "")}</textarea>
        </label>
      </div>`;
  }

  global.LIVRO_ALMA_COMPANHEIROS = {
    VERSION: "7.4.0",
    render,
    activateWildShape,
    deactivateWildShape,
    openCompanionPortraitModal
  };
})(window);
