/* ============================================================================
   LIVRO DA ALMA v8.2.0 — LOTE 2, ENTREGA 2.2a: FICHA DUAL-UX EDITORIAL
   ÍCONES SVG AUTORAIS + MODO COMBATE LIMPO MOBILE + 3 COLUNAS DESKTOP
   Arquivo: js/ui/personagem-status.js
   Exportação Global: window.LIVRO_ALMA_STATUS
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/sheet-engine.js (LIVRO_ALMA_SHEET — fonte única da verdade)
     - js/core/icon-engine.js (LIVRO_ALMA_ICONS v8.2.0)
     - js/core/art-engine.js (LIVRO_ALMA_ART — miniaturas das armas nos ataques)
     - js/core/creature-art-engine.js (LIVRO_ALMA_CREATURE_ART)
     - js/core/emblem-art-engine.js (LIVRO_ALMA_EMBLEM_ART)
     - js/core/portrait-photo.js (LIVRO_ALMA_PORTRAIT_PHOTO)
     - js/core/encumbrance-engine.js (LIVRO_ALMA_ENCUMBRANCE)
     - js/core/dice-engine.js (LIVRO_ALMA_DICE — tabelas informativas Críticos)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/codex/regras-adicionais.js (LIVRO_ALMA_REGRAS_ADICIONAIS)
   ============================================================================ */

(function (global) {
  "use strict";

  let compactModeFallback = false;
  let skillsFilterProfOnly = Boolean(global.innerWidth && global.innerWidth <= 768);
  let hpAdjustOpen = false;

  const CLASS_ROLE_HINTS = {
    barbaro:     "barbaro berserker",
    bardo:       "bardo menestrel",
    bruxo:       "bruxo ocultista",
    clerigo:     "clerigo sacerdote",
    druida:      "druida xama",
    feiticeiro:  "feiticeiro mago",
    guerreiro:   "cavaleiro guarda soldado",
    ladino:      "ladino assassino",
    mago:        "mago arquimago",
    monge:       "monge asceta",
    paladino:    "paladino cavaleiro",
    patrulheiro: "patrulheiro arqueiro",
    artifice:    "artifice alquimista",
    martir:      "sacerdote clerigo",
    xama:        "xama druida",
    shinobi:     "shinobi assassino",
    curandeiro:  "curandeiro sacerdote",
    cozinheiro:  "alquimista mercador",
    lutador:     "gladiador barbaro"
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS, ÍCONES AUTORAIS SVG & MODO COMBATE
     -------------------------------------------------------------------------- */
  function getStore()         { return global.LIVRO_ALMA_STORE || null; }
  function getSheet()         { return global.LIVRO_ALMA_SHEET || null; }
  function getArt()           { return global.LIVRO_ALMA_ART || null; }
  function getCreatureArt()   { return global.LIVRO_ALMA_CREATURE_ART || null; }
  function getEmblemArt()     { return global.LIVRO_ALMA_EMBLEM_ART || null; }
  function getPortraitPhoto() { return global.LIVRO_ALMA_PORTRAIT_PHOTO || null; }
  function getEncumb()        { return global.LIVRO_ALMA_ENCUMBRANCE || null; }
  function getDice()          { return global.LIVRO_ALMA_DICE || null; }
  function getShell()         { return global.LIVRO_ALMA_SHELL || null; }
  function getExtraRules()    { return global.LIVRO_ALMA_REGRAS_ADICIONAIS || global.LIVRO_ALMA_REGRAS_CAMPANHA || null; }
  function getSpellsDb()      { return global.LIVRO_ALMA_MAGIAS || null; }

  function ico(name, size, tone) {
    const api = global.LIVRO_ALMA_ICONS;
    if (api && typeof api.get === "function") {
      return api.get(name, { size: size || 16, tone: tone || "current" });
    }
    return "";
  }

  function inlineIco(name, label, size, tone) {
    return `<span style="display:inline-flex; align-items:center; gap:0.28rem;">${ico(name, size || 14, tone || "current")}<span>${label}</span></span>`;
  }

  function isCombatCompactMode() {
    const st = getStore();
    if (st && typeof st.getUiPrefs === "function") {
      return Boolean(st.getUiPrefs().combatCompactMode);
    }
    return compactModeFallback;
  }

  function setCombatCompactMode(enabled, opts) {
    const next = Boolean(enabled);
    compactModeFallback = next;
    if (global.document && global.document.documentElement) {
      global.document.documentElement.dataset.combatCompact = next ? "true" : "false";
    }
    const st = getStore();
    if (st && typeof st.setUiPref === "function") {
      st.setUiPref("combatCompactMode", next);
    }
    if (!(opts && opts.silent)) playSfx("click");
    return next;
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

  function fmtMod(n) {
    const v = Math.round(Number(n) || 0);
    return v >= 0 ? `+${v}` : `${v}`;
  }

  function playSfx(name) {
    const sh = getShell();
    if (sh && typeof sh.playSfx === "function") sh.playSfx(name);
  }

  function toast(html, ms) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html, ms);
  }

  function openBrutalCritModal(defaultDmgType, contextLabel) {
    const dice = getDice();
    if (dice && typeof dice.openBrutalCritModal === "function") {
      playSfx("page");
      dice.openBrutalCritModal(defaultDmgType || "cortante", contextLabel || "Consulta da Ficha");
      return;
    }
    toast("Tabelas informativas de Críticos Brutais indisponíveis.");
  }

  function renderWeaponThumb(atk, sizePx) {
    const art = getArt();
    if (!art || typeof art.renderThumbHtml !== "function" || !atk) return "";
    return art.renderThumbHtml({
      name: atk.name || "Arma",
      category: "weapon",
      weaponId: atk.weaponId || null,
      rarity: atk.isMagic ? "Raro" : "Comum",
      isMagic: Boolean(atk.isMagic)
    }, { size: sizePx || 34 });
  }

  /* --------------------------------------------------------------------------
     1B. RETRATO (FOTO IMPORTADA OU PROCEDURAL) & MODAL DE BRASÃO
     -------------------------------------------------------------------------- */
  function getHeroPortraitFocus(ch) {
    const f = ch && ch.portraitFocus;
    return ["auto", "species", "class"].includes(f) ? f : "auto";
  }

  function buildHeroPortraitDescriptor(prof, snap, sh) {
    const ch = (prof && prof.character) || {};
    const ws = ch.classState && ch.classState.activeWildShape;
    if (ws && ws.name) {
      return {
        isWildShape: true,
        descriptor: {
          id: ws.monsterId || `ws_${ws.name}`,
          name: ws.speciesName || ws.name,
          type: ws.type || "Besta",
          size: ws.size || "Médio",
          cr: ws.cr || "1/4",
          ac: Number(ws.ac) || 12,
          speed: ws.speed || "9 m"
        }
      };
    }

    const spName = sh && typeof sh.getProfileSpeciesName === "function"
      ? sh.getProfileSpeciesName(prof)
      : (ch.speciesId || "Humano");
    const spNorm = norm(spName);
    const spIdNorm = norm(ch.speciesId || spName);
    const primaryClass = (Array.isArray(ch.classes) && ch.classes[0]) || { classId: "guerreiro", level: 1 };
    const clsNorm = norm(primaryClass.classId);
    const roleHint = CLASS_ROLE_HINTS[clsNorm] || "guerreiro";

    const focus = getHeroPortraitFocus(ch);
    const isHumanLike = !spIdNorm || spIdNorm === "humano" || spNorm === "humano" || spNorm === "humana";

    let resolvedName = roleHint;
    let resolvedType = "humanoide";
    if (focus === "class") {
      resolvedName = roleHint;
    } else if (focus === "species" || !isHumanLike) {
      if (spIdNorm === "aasimar") { resolvedName = "anjo deva"; resolvedType = "celestial"; }
      else if (spIdNorm === "fada") { resolvedName = "pixie sprite"; resolvedType = "fada"; }
      else if (spIdNorm === "tortuga") { resolvedName = "tartaruga"; }
      else if (spIdNorm === "tritao") { resolvedName = "tritao"; }
      else if (spIdNorm === "laparlonj") { resolvedName = "lebre coelho"; }
      else if (spIdNorm === "morfos") { resolvedName = "lobisomem licantropo"; }
      else if (isHumanLike) { resolvedName = roleHint; }
      else { resolvedName = spName; }
    }

    const totalLvl = (snap && snap.totalLevel) || 1;
    const acTotal = (snap && snap.ac && snap.ac.total) || 12;
    const flySpd = (snap && snap.speed && snap.speed.fly) || 0;

    return {
      isWildShape: false,
      descriptor: {
        id: `hero_${prof.id || ch.name || "heroi"}_${focus}_${spIdNorm}_${clsNorm}`,
        name: resolvedName,
        tag: ch.subraceId || primaryClass.subclass || "",
        type: resolvedType,
        size: "Médio",
        cr: Math.max(1, Math.min(20, totalLvl)),
        ac: acTotal,
        speed: flySpd > 0 ? `9 m, Voo ${flySpd} m` : "9 m"
      }
    };
  }

  function openHeroPortraitModal(prof, snap, ctx) {
    const { st, sh, ch, redraw } = ctx;
    const cArt = getCreatureArt();
    const emb = getEmblemArt();
    const photoApi = getPortraitPhoto();
    if (!sh || !prof || !ch) return;

    const renderBody = (body) => {
      if (!body) return;
      const focus = getHeroPortraitFocus(ch);
      const built = buildHeroPortraitDescriptor(prof, snap, sh);
      const spName = sh.getProfileSpeciesName ? sh.getProfileSpeciesName(prof) : (ch.speciesId || "Espécie");
      const clsSummary = sh.getProfileClassSummary ? sh.getProfileClassSummary(prof) : "";
      const hasPhoto = Boolean(photoApi && typeof photoApi.hasCustomPhoto === "function" && photoApi.hasCustomPhoto(prof));
      const photoUrl = hasPhoto ? photoApi.getPhotoUrl(prof) : "";

      let archLbl = "";
      if (cArt && typeof cArt.extractCreatureTraits === "function") {
        const tr = cArt.extractCreatureTraits(built.descriptor);
        if (tr) {
          const map = cArt.ARCHETYPE_LABELS || {};
          archLbl = (typeof cArt.getArchetypeLabel === "function" ? cArt.getArchetypeLabel(tr.archetype) : map[tr.archetype])
            || String(tr.archetype || "").replace(/_/g, " ");
        }
      }

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.7rem; align-items:center; text-align:center;">
          <div style="display:flex; gap:1rem; justify-content:center; align-items:center; flex-wrap:wrap;">
            <div>
              ${hasPhoto && !built.isWildShape ? `
                <div class="la-avatar-wrap" style="width:176px; height:176px;">
                  <div class="la-avatar-ring">
                    <div class="la-avatar-inner">
                      <img id="st-hero-photo-hd" src="${photoUrl}" alt="${esc(ch.name || "Herói")}" class="la-avatar-img">
                    </div>
                  </div>
                </div>
                <div class="muted-note" style="font-size:0.74rem; margin-top:0.3rem;">Foto Importada</div>
              ` : `
                <canvas id="st-hero-portrait-cv" width="256" height="256" style="width:176px; height:176px; border-radius:50%; border:3px solid var(--la-gold); box-shadow:0 6px 18px rgba(0,0,0,0.38); background:#18100c;"></canvas>
                <div class="muted-note" style="font-size:0.74rem; margin-top:0.3rem;">
                  ${built.isWildShape ? "Forma Selvagem Ativa" : esc(archLbl || "Retrato Procedural")}
                </div>
              `}
            </div>
            ${emb ? `
              <div>
                <canvas id="st-hero-crest-cv" width="256" height="256" style="width:154px; height:154px; filter:drop-shadow(0 4px 10px rgba(0,0,0,0.32));"></canvas>
                <div class="muted-note" style="font-size:0.74rem; margin-top:0.3rem;">Brasão Pessoal</div>
              </div>` : ""}
          </div>

          <div>
            <h3 style="margin:0;">${esc(ch.name || "Sem Nome")}</h3>
            <div class="muted-note" style="font-size:0.81rem;">${esc(spName)} • ${esc(clsSummary)}</div>
          </div>

          ${photoApi ? `
            <div class="inline-controls wrap" style="justify-content:center;">
              <button type="button" id="btn-st-import-photo" class="btn btn-gold btn-sm">${hasPhoto ? "Alterar / Recortar Foto" : "Importar Foto do Personagem"}</button>
              ${hasPhoto ? `<button type="button" id="btn-st-clear-photo" class="btn btn-ink btn-sm">Voltar ao Procedural</button>` : ""}
            </div>` : ""}

          ${!built.isWildShape && !hasPhoto ? `
            <div class="parchment-box" style="width:100%; text-align:left;">
              <div class="mini-label" style="margin-bottom:0.3rem;">Foco do Retrato Procedural</div>
              <div class="segmented wrap">
                <button type="button" class="seg-btn ${focus === "auto" ? "active" : ""}" data-hero-pfocus="auto">Automático</button>
                <button type="button" class="seg-btn ${focus === "species" ? "active" : ""}" data-hero-pfocus="species">Espécie (${esc(spName)})</button>
                <button type="button" class="seg-btn ${focus === "class" ? "active" : ""}" data-hero-pfocus="class">Classe</button>
              </div>
            </div>` : ""}
        </div>`;

      if (hasPhoto && !built.isWildShape && photoApi && typeof photoApi.getHdPhotoUrl === "function") {
        photoApi.getHdPhotoUrl(prof).then((hdUrl) => {
          const imgEl = body.querySelector("#st-hero-photo-hd");
          if (imgEl && hdUrl) imgEl.src = hdUrl;
        });
      } else {
        const pCv = body.querySelector("#st-hero-portrait-cv");
        if (pCv && cArt && typeof cArt.renderToCanvas === "function") {
          cArt.renderToCanvas(pCv, built.descriptor);
        }
      }

      const cCv = body.querySelector("#st-hero-crest-cv");
      if (cCv && emb && typeof emb.renderToCanvas === "function") {
        const motto = (prof.appearance && prof.appearance.motto) ? String(prof.appearance.motto).trim() : "";
        emb.renderToCanvas(cCv, {
          id: `crest_${prof.id || ch.name || "heroi"}`,
          name: ch.name || "Herói",
          kind: clsSummary,
          subtitle: `${spName} ${ch.backgroundId || ""} ${ch.alignment || ""}`,
          motto: (motto || ch.name || "").slice(0, 14)
        }, { frame: "shield_heater", ribbon: true });
      }

      const bImp = body.querySelector("#btn-st-import-photo");
      if (bImp && photoApi) {
        bImp.onclick = () => {
          sh.closeDialog();
          photoApi.openPhotoImportModal(prof, { onChanged: () => sh.renderAll() });
        };
      }
      const bClr = body.querySelector("#btn-st-clear-photo");
      if (bClr && photoApi) {
        bClr.onclick = () => {
          photoApi.clearPhoto(prof);
          renderBody(body);
          sh.renderHeaderAndChrome();
          redraw();
        };
      }

      body.querySelectorAll("[data-hero-pfocus]").forEach((btn) => {
        btn.onclick = () => {
          ch.portraitFocus = btn.dataset.heroPfocus;
          st.save("status:portrait-focus");
          playSfx("click");
          renderBody(body);
          sh.renderHeaderAndChrome();
          redraw();
        };
      });
    };

    const body = sh.openDialog(`Retrato & Brasão — ${ch.name || "Herói"}`, "", "modal-md");
    renderBody(body);
  }

  /* --------------------------------------------------------------------------
     2. GESTÃO DE PV, ESPAÇOS DE MAGIA (CLIQUE NAS BOLINHAS) & MODAL DE DEFESAS
     -------------------------------------------------------------------------- */
  function applyQuickHpChange(prof, delta, refresh) {
    const ch = prof.character;
    const vit = ch.vitals || (ch.vitals = {});
    const hpMax = Math.max(1, Number(ch.hpMax) || 10);
    const hpCur = Math.max(0, Math.min(hpMax, Number(ch.hpCurrent) || 0));
    const hpTemp = Math.max(0, Number(ch.hpTemp) || 0);

    if (delta < 0) {
      const rawDmg = Math.abs(delta);
      let rem = rawDmg;
      const absorb = Math.min(hpTemp, rem);
      ch.hpTemp = Math.max(0, hpTemp - absorb);
      rem -= absorb;
      ch.hpCurrent = Math.max(0, hpCur - rem);
      vit.hpTemp = ch.hpTemp;
      vit.hpCurrent = ch.hpCurrent;

      const concSpell = prof.spells && prof.spells.concentration;
      if (ch.hpCurrent === 0 && concSpell) {
        prof.spells.concentration = null;
        toast(`0 PV — Concentração em <strong>${esc(concSpell)}</strong> encerrada.`, 4200);
      } else if (concSpell && rawDmg > 0) {
        const concDc = Math.min(30, Math.max(10, Math.floor(rawDmg / 2)));
        toast(`<strong>Concentração (${esc(concSpell)}):</strong> role TR de CON <strong>CD ${concDc}</strong> na mesa!`, 4800);
      }
      playSfx(ch.hpCurrent === 0 ? "jam" : "hit");
    } else if (delta > 0) {
      ch.hpCurrent = Math.min(hpMax, hpCur + delta);
      vit.hpCurrent = ch.hpCurrent;
      if (ch.hpCurrent > 0) {
        ch.deathSaves = { succ: 0, fail: 0 };
        vit.deathSaves = { ok: 0, fail: 0 };
      }
      playSfx("heal");
    }
    refresh();
  }

  function openDefensesModal(prof, redraw) {
    const sh = getShell();
    const sheet = getSheet();
    if (!sh || !sheet || !prof) return;

    const renderModal = (body) => {
      if (!body) return;
      const def = sheet.getDefenseSummary(prof);
      const manual = def.manual;
      const types = sheet.DAMAGE_TYPES || [];

      body.innerHTML = `
        <div class="no-glossary" style="display:flex; flex-direction:column; gap:0.6rem;">
          ${def.sources.length ? `
            <div class="parchment-box" style="border-color:var(--emerald);">
              <div class="mini-label" style="margin-bottom:0.2rem;">Automático (Espécie &amp; Condições Ativas)</div>
              <div class="muted-note" style="font-size:0.78rem;">${esc(def.sources.join(" • "))}</div>
            </div>` : ""}

          <div class="parchment-box">
            <div class="box-header" style="margin-bottom:0.35rem;">
              <strong>Marcações Manuais (Fúria, Magias, Itens)</strong>
              <div class="inline-controls wrap">
                <button type="button" id="btn-def-rage" class="btn btn-gold btn-sm">Fúria (Físico)</button>
                <button type="button" id="btn-def-clear" class="btn btn-ink btn-sm">Limpar</button>
              </div>
            </div>
            <p class="muted-note" style="font-size:0.75rem; margin:0 0 0.45rem;">
              <strong>R</strong> = Resistência (½) • <strong>I</strong> = Imunidade (0) • <strong>V</strong> = Vulnerabilidade (×2)
            </p>
            <div style="display:flex; flex-direction:column; gap:0.26rem; max-height:330px; overflow-y:auto;">
              ${types.map((t) => {
                const isR = manual.resistances.includes(t.id);
                const isI = manual.immunities.includes(t.id);
                const isV = manual.vulnerabilities.includes(t.id);
                return `
                  <div class="vault-item" style="margin:0; padding:0.3rem 0.48rem;">
                    <span style="font-size:0.8rem;"><strong>${esc(t.name)}</strong></span>
                    <div class="inline-controls">
                      <button type="button" class="btn btn-sm ${isR ? "btn-emerald" : "btn-ink"}" data-def-tog="resistances:${t.id}" title="Resistência (½)">R</button>
                      <button type="button" class="btn btn-sm ${isI ? "btn-steel" : "btn-ink"}" data-def-tog="immunities:${t.id}" title="Imunidade (0)">I</button>
                      <button type="button" class="btn btn-sm ${isV ? "btn-wax" : "btn-ink"}" data-def-tog="vulnerabilities:${t.id}" title="Vulnerabilidade (×2)">V</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>`;

      body.querySelector("#btn-def-rage").onclick = () => {
        sheet.toggleRagePhysicalResistance(prof);
        playSfx("click");
        renderModal(body);
        redraw();
      };
      body.querySelector("#btn-def-clear").onclick = () => {
        sheet.clearManualDefenses(prof);
        playSfx("click");
        renderModal(body);
        redraw();
      };
      body.querySelectorAll("[data-def-tog]").forEach((btn) => {
        btn.onclick = () => {
          const [bucket, tid] = btn.dataset.defTog.split(":");
          sheet.toggleManualDefense(prof, bucket, tid);
          playSfx("click");
          renderModal(body);
          redraw();
        };
      });
    };

    const body = sh.openDialog("Defesas (Resistências, Imunidades & Vulnerabilidades)", "", "modal-md");
    renderModal(body);
  }

  /* --------------------------------------------------------------------------
     3. BLOCOS EDITORIAIS REUTILIZÁVEIS (PROPOSTA 1 — GRIMÓRIO CLÁSSICO)
     -------------------------------------------------------------------------- */
  function renderConditionWarningsHtml(snap) {
    const warnings = snap.conditions.warnings || [];
    if (!warnings.length) return "";
    return `
      <div class="feature-card" style="border-left-color:var(--wax); background:rgba(141,29,34,0.08); margin-bottom:0.65rem; padding:0.48rem 0.65rem;">
        <div class="mini-label" style="color:var(--wax-dark); margin-bottom:0.18rem;">Modificadores Ativos de Condições / Exaustão / Carga</div>
        <div style="display:flex; flex-direction:column; gap:0.16rem; font-size:0.79rem;">
          ${warnings.map((w) => `<div>• ${esc(w)}</div>`).join("")}
        </div>
      </div>`;
  }

  function renderDeathSavesHtml(deathSaves) {
    const ok = Math.max(0, Math.min(3, Number(deathSaves && deathSaves.ok) || 0));
    const fail = Math.max(0, Math.min(3, Number(deathSaves && deathSaves.fail) || 0));
    return `
      <div class="inline-controls wrap" style="justify-content:space-between; gap:0.35rem;">
        <div class="inline-controls wrap" style="gap:0.45rem;">
          <span style="font-size:0.76rem; display:inline-flex; align-items:center; gap:0.25rem;">${ico("skull", 14, "wax")}<strong>Morte:</strong></span>
          <span class="inline-controls" style="gap:3px;" title="Sucessos">
            <small style="font-weight:700; color:var(--la-emerald);">✓</small>
            ${[1, 2, 3].map((n) => `<button type="button" class="la-pip ${ok >= n ? "filled" : ""}" data-ds-ok="${n}" style="${ok >= n ? "background:var(--la-emerald); border-color:var(--la-emerald);" : ""}" aria-label="Sucesso ${n}"></button>`).join("")}
          </span>
          <span class="inline-controls" style="gap:3px;" title="Falhas">
            <small style="font-weight:700; color:var(--la-wax);">✕</small>
            ${[1, 2, 3].map((n) => `<button type="button" class="la-pip ${fail >= n ? "filled" : ""}" data-ds-fail="${n}" style="${fail >= n ? "background:var(--la-wax); border-color:var(--la-wax);" : ""}" aria-label="Falha ${n}"></button>`).join("")}
          </span>
        </div>
        <button type="button" id="btn-death-reset" class="btn btn-ink btn-sm" style="padding:0.12rem 0.42rem; min-height:24px;" title="Zerar Testes contra a Morte">↺</button>
      </div>`;
  }

  function renderQuickStatesHtml(ch, flags) {
    if (!flags.showQuickToggles) return "";
    return `
      <div class="tactical-checks no-glossary" style="margin-bottom:0.65rem; padding:0.42rem 0.6rem; background:rgba(194,155,77,0.12); border-radius:8px; border:1px dashed var(--la-gold);">
        <span class="mini-label" style="align-self:center; display:inline-flex; align-items:center; gap:0.22rem;">${ico("bolt", 13, "gold")} Estados Ativos:</span>
        ${flags.hasTortuga ? `
          <label class="check-pill" for="st-tog-tortuga">
            <input type="checkbox" id="st-tog-tortuga" name="toggleTortugaShell" ${ch.classState.tortugaShellActive ? "checked" : ""}>
            <span>Casco Defensivo (+4 CA • 0 m)</span>
          </label>` : ""}
        ${flags.hasMorfos ? `
          <label class="check-pill" for="st-tog-morfos">
            <input type="checkbox" id="st-tog-morfos" name="toggleMorfosShift" ${ch.classState.morfismoActive ? "checked" : ""}>
            <span>Morfismo Ativo (${esc(ch.subraceId || "Linhagem")})</span>
          </label>` : ""}
        ${flags.hasTabaxi ? `
          <label class="check-pill" for="st-tog-tabaxi">
            <input type="checkbox" id="st-tog-tabaxi" name="toggleTabaxiAgility" ${ch.classState.felineAgilityActive ? "checked" : ""}>
            <span>Agilidade Felina (×2 Desl.)</span>
          </label>` : ""}
        ${flags.hasLutador ? `
          <label for="st-lut-stance" class="inline-field" style="font-size:0.8rem;">Postura:
            <select id="st-lut-stance" name="lutadorStance">
              <option value="padrao" ${(!ch.classState.lutadorStance || ch.classState.lutadorStance === "padrao") ? "selected" : ""}>Padrão</option>
              <option value="defensiva" ${ch.classState.lutadorStance === "defensiva" ? "selected" : ""}>Defensiva (+2 CA)</option>
              <option value="agil" ${ch.classState.lutadorStance === "agil" ? "selected" : ""}>Ágil (+3 m)</option>
            </select>
          </label>` : ""}
      </div>`;
  }

  function renderSpellPipsHtml(circleKey, max, avail, isPact) {
    const out = [];
    for (let i = 1; i <= max; i++) {
      const filled = i <= avail;
      const attr = isPact
        ? `data-st-pact-pip="${i}" data-st-pact-max="${max}" data-st-pact-avail="${avail}"`
        : `data-st-slot-pip="${circleKey}:${i}:${max}:${avail}"`;
      out.push(`<button type="button" class="la-pip${filled ? " filled" : ""}" ${attr} title="${filled ? "Clique para gastar espaço" : "Clique para recuperar espaço"}" aria-label="${isPact ? "Pacto" : `${circleKey}º Círculo`} espaço ${i}"></button>`);
    }
    return out.join("");
  }

  function renderAttackCardHtml(atk, isMobile) {
    const thumb = renderWeaponThumb(atk, isMobile ? 38 : 34);
    const extraTxt = atk.extraDice.map((e) => `+ ${e.dice} ${e.type}`).join(" ");
    const flatTxt = atk.flatElemental.map((e) => `+ ${e.amount} ${e.type}`).join(" ");
    const dmgLine = `${atk.dmgDie}${fmtMod(atk.dmgBonus)} ${atk.dmgType}${extraTxt ? ` ${extraTxt}` : ""}${flatTxt ? ` ${flatTxt}` : ""}`;
    const masteryLine = atk.masteries && atk.masteries.length ? ` • ${atk.masteries.join(", ")}` : "";
    const critLine = atk.critMin < 20 ? ` • Crít. ${atk.critMin}–20` : "";

    return `
      <div class="la-atk-card">
        <div style="display:flex; align-items:center; gap:0.55rem; min-width:0; flex:1;">
          ${thumb ? `<div class="no-glossary" style="flex-shrink:0;">${thumb}</div>` : `<span style="display:inline-flex; flex-shrink:0;">${ico("sword", 20, "gold")}</span>`}
          <div style="min-width:0; flex:1;">
            <div class="la-atk-name">${esc(atk.name)}</div>
            <div class="la-atk-sub">${esc(dmgLine)}${esc(masteryLine)}${esc(critLine)}</div>
            ${!isMobile && atk.notes && atk.notes.length ? `<div class="la-atk-sub" style="color:var(--la-gold-dark);">${esc(atk.notes.join(" • "))}</div>` : ""}
          </div>
        </div>
        <div class="la-atk-bonus" title="Bônus total para somar ao d20 físico (${atk.attrKey})">${fmtMod(atk.atkBonus)}</div>
      </div>`;
  }

  function getQuickEquipmentSummary(prof) {
    const items = (prof && prof.inventory && Array.isArray(prof.inventory.items)) ? prof.inventory.items : [];
    const equipped = items.filter((it) => it && (Number(it.qty) || 0) > 0 && it.equipped);
    const list = equipped.length ? equipped : items.filter((it) => it && (Number(it.qty) || 0) > 0).slice(0, 6);
    return list.slice(0, 7);
  }

  function getFirstPreparedSpellName(prof) {
    const sp = prof && prof.spells;
    if (!sp) return "";
    if (sp.concentration) return `Conc.: ${sp.concentration}`;
    const ids = []
      .concat(Array.isArray(sp.extraAlwaysPrepared) ? sp.extraAlwaysPrepared : [])
      .concat(Array.isArray(sp.preparedIds) ? sp.preparedIds : []);
    if (!ids.length && sp.byClass && typeof sp.byClass === "object") {
      Object.keys(sp.byClass).forEach((cid) => {
        const b = sp.byClass[cid];
        if (b && Array.isArray(b.prepared)) ids.push.apply(ids, b.prepared);
      });
    }
    const firstId = ids.find(Boolean);
    if (!firstId) return "";
    const db = getSpellsDb();
    if (db) {
      const list = typeof db.getAll === "function" ? db.getAll() : (db.LIST || []);
      const hit = list.find((s) => s && (s.id === firstId || norm(s.n || s.name) === norm(firstId)));
      if (hit) return hit.n || hit.name || firstId;
    }
    return String(firstId).replace(/_/g, " ");
  }

  /* --------------------------------------------------------------------------
     4. MODO COMBATE (MOBILE PROPOSTA 1 — CARD 4 ROSETAS + DISCOS + ATAQUES)
     -------------------------------------------------------------------------- */
  function renderCombatCompactView(prof, container, snap, ctx) {
    const { ch, sheet, humCondsDb, flags } = ctx;
    const hp = snap.hp;
    const sp = snap.spellcasting;
    const accessibleAtks = snap.attacks.accessible || [];
    const droppedAtks = snap.attacks.dropped || [];
    const atkTag = snap.conditions.disadvantageOnAttacks
      ? `<span class="badge badge-wax">▼ Desvantagem</span>`
      : (snap.conditions.advantageOnAttacks ? `<span class="badge badge-emerald">▲ Vantagem</span>` : "");

    let quickSlotLabel = getFirstPreparedSpellName(prof);
    let quickPipsHtml = "";
    if (sp.hasAnySlots) {
      const firstIdx = sp.standard.findIndex((m) => m > 0);
      if (firstIdx >= 0) {
        const circle = firstIdx + 1;
        const max = sp.standard[firstIdx];
        const spent = Math.max(0, Math.min(max, Number(sp.state.slotsSpent[circle]) || 0));
        const avail = max - spent;
        if (!quickSlotLabel) quickSlotLabel = `${circle}º Círculo`;
        quickPipsHtml = renderSpellPipsHtml(circle, max, avail, false);
      } else if (sp.pact.slots > 0) {
        const pMax = sp.pact.slots;
        const pSpent = Math.max(0, Math.min(pMax, Number(sp.state.pactSpent) || 0));
        const pAvail = pMax - pSpent;
        if (!quickSlotLabel) quickSlotLabel = `Pacto (${sp.pact.circle}º)`;
        quickPipsHtml = renderSpellPipsHtml("pact", pMax, pAvail, true);
      }
    }

    container.innerHTML = `
      <div class="la-mobile-combat-stack">
        ${renderConditionWarningsHtml(snap)}

        <!-- 1. CARD PONTOS DE VIDA COM 4 ROSETAS CARMESIM & 4 DISCOS TÁTEIS -->
        <div class="la-grimoire-card la-card-rosette no-glossary">
          <div class="la-mobile-hp-title">PONTOS DE VIDA</div>
          <div class="la-hp-huge">
            ${hp.current} <small>/ ${hp.max}</small>
          </div>

          <div class="la-hp-track">
            <div class="la-hp-fill${hp.isBloodied || hp.current === 0 ? " bloodied" : ""}" style="width:${hp.pct}%;"></div>
          </div>

          <div class="la-hp-disks">
            <button type="button" class="la-hp-disk" data-hp-step="-5">−5</button>
            <button type="button" class="la-hp-disk" data-hp-step="-1">−1</button>
            <button type="button" class="la-hp-disk" data-hp-step="1">+1</button>
            <button type="button" class="la-hp-disk" data-hp-step="5">+5</button>
          </div>

          <div class="la-mobile-hp-temp">
            <span>PV Temporários: <strong>${hp.temp}</strong></span>
            <button type="button" id="btn-cc-temp-add" class="btn btn-ink btn-sm" style="margin-left:0.45rem; padding:0.12rem 0.45rem; min-height:26px;">+5 Temp</button>
            <button type="button" id="btn-cc-insp" class="btn btn-sm ${ch.inspiration ? "btn-gold" : "btn-ink"}" style="margin-left:0.25rem; padding:0.12rem 0.48rem; min-height:26px;">
              ${inlineIco("star", "Insp.", 12, ch.inspiration ? "ink" : "gold")}
            </button>
          </div>

          ${hp.current === 0 ? `
            <div style="margin-top:0.65rem; padding-top:0.5rem; border-top:1px dashed var(--la-gold-hairline);">
              ${renderDeathSavesHtml(hp.deathSaves)}
            </div>` : ""}
        </div>

        ${renderQuickStatesHtml(ch, flags)}

        <!-- 2. ATAQUES E COMBATE -->
        <div>
          <div class="la-mobile-section-head no-glossary">
            <div class="inline-controls wrap" style="gap:0.35rem;">
              <span style="display:inline-flex; align-items:center; gap:0.35rem;">${ico("swords", 16, "gold")} ATAQUES E COMBATE</span>
              ${atkTag}
            </div>
            <div class="inline-controls" style="gap:0.25rem;">
              ${snap.rules.optCriticosBrutais ? `<button type="button" id="btn-st-brutal-crit-top" class="btn btn-ink btn-sm" style="min-height:30px; padding:0.16rem 0.48rem;">Crít.</button>` : ""}
              <button type="button" id="btn-cc-actions24" class="btn btn-ink btn-sm" style="min-height:30px; padding:0.16rem 0.48rem;">Ações</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.48rem;">
            ${accessibleAtks.map((atk) => renderAttackCardHtml(atk, true)).join("")}
          </div>

          ${droppedAtks.length ? `
            <div class="muted-note no-glossary" style="margin-top:0.4rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; font-size:0.76rem;">
              <span>${droppedAtks.length} arma(s) na mochila largada</span>
              <button type="button" id="btn-st-recover-packs" class="btn btn-emerald btn-sm">Recolher</button>
            </div>` : ""}
        </div>

        <!-- 3. MAGIAS RÁPIDAS (SE CONJURADOR) -->
        ${sp.hasCasting ? `
          <div class="la-mobile-magic-strip no-glossary">
            <div style="min-width:0; flex:1;">
              <div style="font-size:0.74rem; color:var(--la-ink-muted); font-weight:700; display:inline-flex; align-items:center; gap:0.28rem;">
                ${ico("magic", 14, "arcane")} <span>Magias Rápidas</span>
              </div>
              <div style="font-family:var(--la-font-display); font-weight:700; font-size:0.94rem; color:var(--la-ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${esc(quickSlotLabel || "Abrir Grimório")}
              </div>
            </div>
            <div class="la-slot-pips">
              ${quickPipsHtml || `<button type="button" id="btn-st-goto-grim" class="btn btn-ink btn-sm">Grimório</button>`}
            </div>
          </div>` : ""}

        <!-- 4. RECURSOS ATIVOS (RECOLHÍVEL) -->
        ${snap.resources.length ? `
          <details class="la-grimoire-card no-glossary">
            <summary style="cursor:pointer; font-family:var(--la-font-display); font-weight:700; font-size:0.82rem; letter-spacing:0.06em; text-transform:uppercase; color:var(--la-ink-soft);">
              Recursos Ativos (${snap.resources.length}) • DV ${snap.hitDice.available}/${snap.hitDice.max}
            </summary>
            <div style="display:flex; flex-direction:column; gap:0.35rem; margin-top:0.55rem;">
              ${snap.resources.map((rp) => `
                <div class="la-skill-row">
                  <div style="min-width:0; flex:1;">
                    <strong>${esc(rp.name)}</strong>
                    <small class="muted-note"> (${rp.available}/${rp.max})</small>
                  </div>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-ink btn-sm" style="min-height:30px; padding:0.12rem 0.5rem;" data-res-spend="${esc(rp.id)}" data-res-max="${rp.max}" ${rp.available <= 0 ? "disabled" : ""}>−</button>
                    <button type="button" class="btn btn-emerald btn-sm" style="min-height:30px; padding:0.12rem 0.5rem;" data-res-rec="${esc(rp.id)}" ${rp.spent <= 0 ? "disabled" : ""}>+</button>
                  </div>
                </div>`).join("")}
            </div>
          </details>` : ""}

        <!-- 5. CONDIÇÕES, DEFESAS & SALVAGUARDAS -->
        <details class="la-grimoire-card no-glossary" ${snap.conditions.totalActiveCount > 0 ? "open" : ""}>
          <summary style="cursor:pointer; font-family:var(--la-font-display); font-weight:700; font-size:0.82rem; letter-spacing:0.06em; text-transform:uppercase; color:var(--la-ink-soft);">
            Condições (${snap.conditions.totalActiveCount}), Defesas &amp; Salvaguardas
          </summary>
          <div style="margin-top:0.55rem; display:flex; flex-direction:column; gap:0.55rem;">
            <div class="inline-controls wrap" style="justify-content:space-between;">
              <span class="tag-chip">${inlineIco("compass", `${snap.speed.total} m`, 13, "ink")}</span>
              <span class="tag-chip">${inlineIco("bolt", `Init ${fmtMod(snap.initiative.total)}`, 13, "gold")}</span>
              <span class="tag-chip">${inlineIco("eye", `Perc. ${snap.passives.perception}`, 13, "ink")}</span>
              <button type="button" id="btn-st-defenses" class="btn btn-ink btn-sm">${inlineIco("shield", "Defesas", 13, "gold")}</button>
            </div>

            <div class="tag-list">
              ${sheet.ATTR_KEYS.map((k) => {
                const sv = snap.saves[k];
                const mark = sv.autoFail ? " ✕" : (sv.disadvantage ? " ▼" : "");
                return `<span class="badge ${sv.autoFail ? "badge-wax" : (sv.proficient ? "badge-emerald" : "badge-ink")}">TR ${k} ${fmtMod(sv.bonus)}${mark}</span>`;
              }).join("")}
            </div>

            <div class="tactical-checks">
              ${sheet.CONDITIONS_55E.map((c) => {
                const on = ch.conditions.includes(c.id);
                return `
                  <label class="check-pill" for="st-cond-${c.id}" title="${esc(c.hint)}" style="${on ? "border-color:var(--wax); background:rgba(141,29,34,0.14);" : ""}">
                    <input type="checkbox" id="st-cond-${c.id}" data-toggle-cond="${c.id}" ${on ? "checked" : ""}>
                    <span>${esc(c.name)}</span>
                  </label>`;
              }).join("")}
            </div>

            ${snap.rules.optCondicoesHumanoides && humCondsDb.length ? `
              <div class="tactical-checks" style="padding-top:0.35rem; border-top:1px dashed var(--border);">
                ${humCondsDb.map((hc) => {
                  const on = ch.humanoidConditions.some((x) => norm(x) === norm(hc.name) || norm(x) === norm(hc.id));
                  return `
                    <label class="check-pill" for="st-hcond-${esc(hc.id)}" title="${esc(hc.summary)}" style="${on ? "border-color:var(--wax); background:rgba(185,28,28,0.16);" : ""}">
                      <input type="checkbox" id="st-hcond-${esc(hc.id)}" data-toggle-hcond="${esc(hc.name)}" ${on ? "checked" : ""}>
                      <span>${esc(hc.name)}</span>
                    </label>`;
                }).join("")}
              </div>` : ""}
          </div>
        </details>
      </div>
    `;

    bindCommonEvents(prof, container, snap, ctx);

    const bTemp5 = container.querySelector("#btn-cc-temp-add");
    if (bTemp5) {
      bTemp5.onclick = () => {
        ch.hpTemp = Math.max(hp.temp, hp.temp + 5);
        ch.vitals.hpTemp = ch.hpTemp;
        playSfx("click");
        toast(`PV Temporários: <strong>+${ch.hpTemp}</strong>`);
        ctx.refresh();
      };
    }

    const bInsp = container.querySelector("#btn-cc-insp");
    if (bInsp) {
      bInsp.onclick = () => {
        ch.inspiration = !ch.inspiration;
        ch.vitals.heroicInspiration = ch.inspiration;
        playSfx("click");
        ctx.refresh();
      };
    }

    const bAct24 = container.querySelector("#btn-cc-actions24");
    if (bAct24 && ctx.sh && typeof ctx.sh.openActions2024Modal === "function") {
      bAct24.onclick = () => ctx.sh.openActions2024Modal();
    }
  }

  /* --------------------------------------------------------------------------
     5. FICHA COMPLETA EM 3 COLUNAS (PROPOSTA 1 — GRIMÓRIO EDITORIAL CLÁSSICO)
     -------------------------------------------------------------------------- */
  function renderFullStatusView(prof, container, snap, ctx) {
    const { ch, sheet, humCondsDb, flags } = ctx;
    const hp = snap.hp;
    const sp = snap.spellcasting;
    const exh = snap.conditions.exhaustion;
    const initBadge = snap.initiative.advantage ? " ▲" : (snap.initiative.disadvantage ? " ▼" : "");
    const atkTag = snap.conditions.disadvantageOnAttacks
      ? `<span class="badge badge-wax">▼ Desv.</span>`
      : (snap.conditions.advantageOnAttacks ? `<span class="badge badge-emerald">▲ Vant.</span>` : "");

    const visibleSkills = skillsFilterProfOnly
      ? snap.skills.filter((s) => s.isProficient || s.isExpertise)
      : snap.skills;
    const quickEquip = getQuickEquipmentSummary(prof);

    const activeCondNames = ch.conditions
      .map((cid) => {
        const hit = sheet.CONDITIONS_55E.find((x) => x.id === cid);
        return hit ? hit.name : cid;
      })
      .concat(ch.humanoidConditions || []);

    container.innerHTML = `
      ${renderConditionWarningsHtml(snap)}
      ${renderQuickStatesHtml(ch, flags)}

      <div class="la-sheet-3col">
        <!-- ==================== COLUNA 1: ATRIBUTOS & PERÍCIAS ==================== -->
        <div class="la-sheet-col">
          <section class="la-grimoire-card">
            <h3 class="la-card-title">
              <span>ATRIBUTOS &amp; PERÍCIAS</span>
              <span class="badge badge-ink no-glossary">BP +${snap.bp}</span>
            </h3>

            <!-- 6 ESCUDOS DE ATRIBUTO (3×2) -->
            <div class="la-attr-grid no-glossary">
              ${sheet.ATTR_KEYS.map((k) => {
                const sc = snap.finals[k];
                const mod = snap.mods[k];
                const sv = snap.saves[k];
                const saveMark = sv.autoFail ? " ✕" : (sv.disadvantage ? " ▼" : "");
                return `
                  <div style="display:flex; flex-direction:column; align-items:center;">
                    <div class="la-attr-shield" style="width:100%;" title="${esc(sheet.ATTR_LABELS[k])}: Valor ${sc} • Mod ${fmtMod(mod)}">
                      <span class="la-attr-label">${k}</span>
                      <span class="la-attr-score">${sc}</span>
                      <span class="la-attr-mod">${fmtMod(mod)}</span>
                    </div>
                    <div class="la-attr-pips" title="Salvaguarda de ${esc(sheet.ATTR_LABELS[k])}: ${fmtMod(sv.bonus)}${sv.proficient ? " (Proficiente)" : ""}">
                      <span class="la-pip${sv.proficient ? " filled" : ""}" style="width:8px; height:8px; cursor:default;"></span>
                      <span style="font-size:0.69rem; font-weight:${sv.proficient ? "800" : "600"}; color:${sv.autoFail ? "var(--la-wax)" : "var(--la-ink-muted)"};">TR ${fmtMod(sv.bonus)}${saveMark}</span>
                    </div>
                  </div>`;
              }).join("")}
            </div>

            <!-- PERÍCIAS -->
            <div class="la-card-title" style="margin-top:0.55rem;">
              <span>PERÍCIAS</span>
              <button type="button" id="btn-st-skill-filter" class="btn btn-ink btn-sm no-glossary" style="padding:0.1rem 0.45rem; min-height:24px; font-size:0.7rem;">
                ${skillsFilterProfOnly ? `Prof. (${visibleSkills.length})` : `Todas (${snap.skills.length})`}
              </button>
            </div>

            <div class="no-glossary">
              ${visibleSkills.length ? visibleSkills.map((sk) => `
                <div class="la-skill-row">
                  <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                    <span style="color:${sk.isExpertise ? "var(--la-gold-dark)" : (sk.isProficient ? "var(--la-ink)" : "var(--la-ink-muted)")}; margin-right:0.28rem;">${sk.isExpertise ? "◆" : (sk.isProficient ? "●" : "○")}</span>
                    <span style="font-weight:${sk.isProficient || sk.isExpertise ? "700" : "400"};">${esc(sk.name)}</span>
                    <small class="muted-note" style="font-size:0.68rem;"> (${sk.attr})</small>
                  </span>
                  <span class="la-skill-val">
                    ${fmtMod(sk.total)}${sk.disadvantage ? " ▼" : ""}${sk.isExpertise ? `<span class="la-star-exp" title="Especialização (2× BP)">${ico("star", 12, "gold")}</span>` : ""}
                  </span>
                </div>`).join("") : `<div class="muted-note" style="font-size:0.78rem;">Nenhuma perícia proficiente marcada.</div>`}
            </div>
          </section>
        </div>

        <!-- ==================== COLUNA 2: VITAIS, ATAQUES & MAGIAS ==================== -->
        <div class="la-sheet-col">
          <!-- VITAIS 2×2 -->
          <section class="la-grimoire-card no-glossary">
            <h3 class="la-card-title">
              <span>VITAIS</span>
              <div class="inline-controls" style="gap:0.25rem;">
                <button type="button" id="btn-st-insp" class="btn btn-sm ${ch.inspiration ? "btn-gold" : "btn-ink"}" style="padding:0.1rem 0.45rem; min-height:24px; font-size:0.7rem;">
                  ${inlineIco("star", ch.inspiration ? "Inspiração" : "Insp.", 12, ch.inspiration ? "ink" : "gold")}
                </button>
                <button type="button" id="btn-st-hp-toggle" class="btn btn-ink btn-sm" style="padding:0.1rem 0.42rem; min-height:24px; font-size:0.7rem;" title="Ajustar PV Máx / Temp / Valor">
                  ${ico("settings", 13, "ink")}
                </button>
              </div>
            </h3>

            <div class="la-vitals-2x2">
              <div class="la-vital-cell" style="${hp.current === 0 || hp.isBloodied ? "border-color:var(--la-wax); background:var(--la-blush-bg);" : ""}">
                <span class="la-vital-ico">${ico("heart", 18, "wax")}</span>
                <div>
                  <span class="la-vital-lbl">PV${hp.temp > 0 ? ` (+${hp.temp} T)` : ""}</span>
                  <span class="la-vital-val">${hp.current} / ${hp.max}</span>
                </div>
              </div>
              <div class="la-vital-cell" title="${esc(snap.ac.breakdown)}">
                <span class="la-vital-ico">${ico("shield", 18, "gold")}</span>
                <div>
                  <span class="la-vital-lbl">CA</span>
                  <span class="la-vital-val">${snap.ac.total}</span>
                </div>
              </div>
              <div class="la-vital-cell" title="${esc(snap.speed.breakdown)}">
                <span class="la-vital-ico">${ico("compass", 18, "ink")}</span>
                <div>
                  <span class="la-vital-lbl">Deslocamento</span>
                  <span class="la-vital-val">${snap.speed.total} m</span>
                </div>
              </div>
              <div class="la-vital-cell" title="${esc(snap.initiative.breakdown)}">
                <span class="la-vital-ico">${ico("bolt", 18, "gold")}</span>
                <div>
                  <span class="la-vital-lbl">Iniciativa</span>
                  <span class="la-vital-val">${fmtMod(snap.initiative.total)}${initBadge}</span>
                </div>
              </div>
            </div>

            <div class="la-hp-track" style="margin:0.55rem 0 0.5rem; height:9px;">
              <div class="la-hp-fill${hp.isBloodied || hp.current === 0 ? " bloodied" : ""}" style="width:${hp.pct}%;"></div>
            </div>

            <div class="inline-controls wrap" style="justify-content:space-between; gap:0.3rem;">
              <div class="inline-controls" style="gap:0.25rem;">
                <button type="button" class="btn btn-ink btn-sm la-hp-btn-neg" data-hp-step="-5">−5</button>
                <button type="button" class="btn btn-ink btn-sm la-hp-btn-neg" data-hp-step="-1">−1</button>
                <button type="button" class="btn btn-ink btn-sm la-hp-btn-pos" data-hp-step="1">+1</button>
                <button type="button" class="btn btn-ink btn-sm la-hp-btn-pos" data-hp-step="5">+5</button>
              </div>
              <div class="inline-controls" style="gap:0.25rem;">
                <span class="tag-chip" title="Percepção Passiva">${inlineIco("eye", `${snap.passives.perception}`, 12, "ink")}</span>
                <span class="tag-chip" title="Dados de Vida disponíveis">DV ${snap.hitDice.available}/${snap.hitDice.max}</span>
              </div>
            </div>

            ${(snap.speed.fly > 0 || snap.speed.swim > 0 || snap.speed.climb > 0 || snap.darkvision > 0) ? `
              <div class="tag-list" style="margin-top:0.42rem;">
                ${snap.speed.fly > 0 ? `<span class="badge badge-ink">Voo ${snap.speed.fly} m</span>` : ""}
                ${snap.speed.flyBlocked ? `<span class="badge badge-wax">Voo Bloqueado</span>` : ""}
                ${snap.speed.swim > 0 ? `<span class="badge badge-ink">Nat. ${snap.speed.swim} m</span>` : ""}
                ${snap.speed.climb > 0 ? `<span class="badge badge-ink">Esc. ${snap.speed.climb} m</span>` : ""}
                ${snap.darkvision > 0 ? `<span class="tag-chip">Escuro ${snap.darkvision} m</span>` : ""}
              </div>` : ""}

            ${hpAdjustOpen ? `
              <div style="margin-top:0.55rem; padding-top:0.45rem; border-top:1px dashed var(--la-gold-hairline); display:flex; flex-direction:column; gap:0.4rem;">
                <div class="inline-controls wrap">
                  <label for="st-hp-delta" class="inline-field">Valor:<input type="number" id="st-hp-delta" name="hpDeltaValue" min="1" value="5" style="width:60px;"></label>
                  <button type="button" id="btn-hp-dmg" class="btn btn-wax btn-sm">− Dano</button>
                  <button type="button" id="btn-hp-heal" class="btn btn-emerald btn-sm">+ Cura</button>
                  <button type="button" id="btn-hp-temp" class="btn btn-gold btn-sm">+ Temp</button>
                </div>
                <div class="inline-controls wrap" style="justify-content:space-between;">
                  <label for="st-hp-max" class="inline-field">PV Máx:<input type="number" id="st-hp-max" name="hpMaxManual" min="1" value="${hp.max}" style="width:68px;"></label>
                  <span class="muted-note" style="font-size:0.74rem;">Inv. Passiva ${snap.passives.investigation} • Intuição ${snap.passives.insight}</span>
                </div>
              </div>` : ""}

            ${hp.current === 0 ? `
              <div style="margin-top:0.5rem; padding-top:0.45rem; border-top:1px dashed var(--la-wax);">
                ${renderDeathSavesHtml(hp.deathSaves)}
              </div>` : ""}
          </section>

          <!-- ATAQUES E MAESTRIAS -->
          <section class="la-grimoire-card">
            <h3 class="la-card-title">
              <span class="inline-controls" style="gap:0.35rem;">ATAQUES E MAESTRIAS ${atkTag}</span>
              <div class="inline-controls no-glossary" style="gap:0.25rem;">
                ${snap.rules.optCriticosBrutais ? `<button type="button" id="btn-st-brutal-crit-top" class="btn btn-ink btn-sm" style="padding:0.1rem 0.42rem; min-height:24px; font-size:0.7rem;" title="Consultar Tabelas de Críticos Brutais">Crít.</button>` : ""}
                <button type="button" id="btn-st-goto-inv" class="btn btn-ink btn-sm" style="padding:0.1rem 0.42rem; min-height:24px; font-size:0.7rem;">${inlineIco("bag", "Armas", 12, "ink")}</button>
              </div>
            </h3>

            <div style="display:flex; flex-direction:column; gap:0.45rem;">
              ${(snap.attacks.accessible || []).map((atk) => renderAttackCardHtml(atk, false)).join("")}
            </div>

            ${(snap.attacks.dropped || []).length ? `
              <div class="muted-note no-glossary" style="margin-top:0.45rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; font-size:0.75rem;">
                <span>${snap.attacks.dropped.length} arma(s) em mochila largada</span>
                <button type="button" id="btn-st-recover-packs" class="btn btn-emerald btn-sm">Recolher</button>
              </div>` : ""}
          </section>

          <!-- ESPAÇOS DE MAGIA (COM BOLINHAS CLICÁVEIS) -->
          ${sp.hasCasting ? `
            <section class="la-grimoire-card no-glossary">
              <h3 class="la-card-title">
                <span style="display:inline-flex; align-items:center; gap:0.3rem;">${ico("magic", 15, "arcane")} ESPAÇOS DE MAGIA</span>
                <button type="button" id="btn-st-goto-grim" class="btn btn-ink btn-sm" style="padding:0.1rem 0.45rem; min-height:24px; font-size:0.7rem;">Grimório</button>
              </h3>

              ${sp.castingClasses.length ? `
                <div class="tag-list" style="margin-bottom:0.4rem;">
                  ${sp.castingClasses.map((cc) => `<span class="badge badge-ink">${esc(cc.className)}: CD ${cc.saveDC} • Atq ${fmtMod(cc.attackBonus)}</span>`).join("")}
                </div>` : ""}

              ${sp.concentration ? `
                <div class="vault-item" style="margin:0 0 0.4rem; padding:0.32rem 0.5rem; border-color:var(--arcane); background:rgba(90,36,122,0.09);">
                  <span style="font-size:0.79rem;"><strong>Conc.:</strong> ${esc(sp.concentration)}</span>
                  <button type="button" id="btn-st-drop-conc" class="btn btn-ink btn-sm" style="padding:0.08rem 0.4rem; min-height:24px;">✕</button>
                </div>` : ""}

              ${sp.hasAnySlots ? `
                <div>
                  ${sp.standard.map((max, idx) => {
                    if (max <= 0) return "";
                    const circle = idx + 1;
                    const spent = Math.max(0, Math.min(max, Number(sp.state.slotsSpent[circle]) || 0));
                    const avail = max - spent;
                    return `
                      <div class="la-slot-row">
                        <span><strong>${circle}º Círculo</strong> <small class="muted-note">(${avail}/${max})</small></span>
                        <div class="la-slot-pips">${renderSpellPipsHtml(circle, max, avail, false)}</div>
                      </div>`;
                  }).join("")}
                  ${sp.pact.slots > 0 ? (() => {
                    const pMax = sp.pact.slots;
                    const pSpent = Math.max(0, Math.min(pMax, Number(sp.state.pactSpent) || 0));
                    const pAvail = pMax - pSpent;
                    return `
                      <div class="la-slot-row">
                        <span><strong>Pacto (${sp.pact.circle}º)</strong> <small class="muted-note">(${pAvail}/${pMax})</small></span>
                        <div class="la-slot-pips">${renderSpellPipsHtml("pact", pMax, pAvail, true)}</div>
                      </div>`;
                  })() : ""}
                </div>` : `<div class="muted-note" style="font-size:0.78rem;">Apenas truques ou conjuração inata disponível.</div>`}
            </section>` : ""}
        </div>

        <!-- ==================== COLUNA 3: RECURSOS, CONDIÇÕES & EQUIPAMENTO ==================== -->
        <div class="la-sheet-col">
          <!-- RECURSOS DE CLASSE -->
          <section class="la-grimoire-card no-glossary">
            <h3 class="la-card-title">
              <span>RECURSOS DE CLASSE</span>
              <span class="badge badge-ink">${snap.resources.length}</span>
            </h3>
            ${snap.resources.length ? `
              <div>
                ${snap.resources.map((rp) => `
                  <div class="la-skill-row" title="${esc(rp.desc)}">
                    <span style="min-width:0; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                      • <strong>${esc(rp.name)}</strong>
                    </span>
                    <div class="inline-controls" style="gap:0.25rem;">
                      <span class="tabular-nums" style="font-weight:700; font-size:0.8rem;">${rp.available}/${rp.max}</span>
                      <button type="button" class="btn btn-ink btn-sm" style="padding:0.05rem 0.36rem; min-height:24px;" data-res-spend="${esc(rp.id)}" data-res-max="${rp.max}" ${rp.available <= 0 ? "disabled" : ""}>−</button>
                      <button type="button" class="btn btn-ink btn-sm" style="padding:0.05rem 0.36rem; min-height:24px;" data-res-rec="${esc(rp.id)}" ${rp.spent <= 0 ? "disabled" : ""}>+</button>
                    </div>
                  </div>`).join("")}
              </div>` : `<div class="muted-note" style="font-size:0.8rem;">Sem recursos limitados neste nível.</div>`}
          </section>

          <!-- CONDIÇÕES & DEFESAS -->
          <section class="la-grimoire-card no-glossary">
            <h3 class="la-card-title">
              <span>CONDIÇÕES &amp; DEFESAS</span>
              <button type="button" id="btn-st-defenses" class="btn btn-ink btn-sm" style="padding:0.1rem 0.42rem; min-height:24px; font-size:0.7rem;">${inlineIco("shield", "Defesas", 12, "gold")}</button>
            </h3>

            <div style="font-size:0.83rem; display:flex; flex-direction:column; gap:0.28rem;">
              <div>• <strong>Estado:</strong> ${activeCondNames.length ? `<span style="color:var(--la-wax); font-weight:700;">${esc(activeCondNames.join(", "))}</span>` : "Normal"}</div>
              ${snap.defenses.resistanceLabels.length ? `<div>• <strong>Resistência:</strong> ${esc(snap.defenses.resistanceLabels.join(", "))}</div>` : ""}
              ${snap.defenses.immunityLabels.length ? `<div>• <strong>Imunidade:</strong> ${esc(snap.defenses.immunityLabels.join(", "))}</div>` : ""}
              ${snap.defenses.vulnerabilityLabels.length ? `<div>• <strong style="color:var(--la-wax);">Vulnerabilidade:</strong> ${esc(snap.defenses.vulnerabilityLabels.join(", "))}</div>` : ""}
              <div class="inline-controls wrap" style="justify-content:space-between; margin-top:0.15rem;">
                <span>• <strong>Exaustão:</strong> ${exh}/6${exh > 0 ? ` <small class="muted-note">(${snap.conditions.d20Penalty} d20)</small>` : ""}</span>
                <div class="inline-controls" style="gap:0.22rem;">
                  <button type="button" id="btn-exh-dec" class="btn btn-ink btn-sm" style="padding:0.05rem 0.38rem; min-height:24px;" ${exh <= 0 ? "disabled" : ""}>−</button>
                  <button type="button" id="btn-exh-inc" class="btn btn-wax btn-sm" style="padding:0.05rem 0.38rem; min-height:24px;" ${exh >= 6 ? "disabled" : ""}>+</button>
                </div>
              </div>
            </div>

            <details style="margin-top:0.5rem; padding-top:0.4rem; border-top:1px dashed var(--la-gold-hairline);" ${snap.conditions.totalActiveCount > 0 ? "open" : ""}>
              <summary style="cursor:pointer; font-size:0.76rem; font-weight:700; color:var(--la-ink-soft);">
                Marcar Condições 5.5e${snap.rules.optCondicoesHumanoides ? " &amp; 11 Humanoides" : ""} (${snap.conditions.totalActiveCount})
              </summary>
              <div class="tactical-checks" style="margin-top:0.4rem;">
                ${sheet.CONDITIONS_55E.map((c) => {
                  const on = ch.conditions.includes(c.id);
                  return `
                    <label class="check-pill" for="st-cond-${c.id}" title="${esc(c.hint)}" style="font-size:0.74rem; padding:0.2rem 0.45rem; ${on ? "border-color:var(--wax); background:rgba(141,29,34,0.14);" : ""}">
                      <input type="checkbox" id="st-cond-${c.id}" name="condition_${c.id}" data-toggle-cond="${c.id}" ${on ? "checked" : ""}>
                      <span>${esc(c.name)}</span>
                    </label>`;
                }).join("")}
              </div>

              ${snap.rules.optCondicoesHumanoides && humCondsDb.length ? `
                <div class="tactical-checks" style="margin-top:0.4rem; padding-top:0.35rem; border-top:1px dashed var(--la-gold-hairline);">
                  ${humCondsDb.map((hc) => {
                    const on = ch.humanoidConditions.some((x) => norm(x) === norm(hc.name) || norm(x) === norm(hc.id));
                    return `
                      <label class="check-pill" for="st-hcond-${esc(hc.id)}" title="${esc(hc.summary)} • Cura: ${esc(hc.cure)}" style="font-size:0.74rem; padding:0.2rem 0.45rem; ${on ? "border-color:var(--wax); background:rgba(185,28,28,0.16);" : ""}">
                        <input type="checkbox" id="st-hcond-${esc(hc.id)}" name="humCond_${esc(hc.id)}" data-toggle-hcond="${esc(hc.name)}" ${on ? "checked" : ""}>
                        <span>${esc(hc.name)}</span>
                      </label>`;
                  }).join("")}
                </div>` : ""}
            </details>
          </section>

          <!-- EQUIPAMENTO RÁPIDO -->
          <section class="la-grimoire-card no-glossary">
            <h3 class="la-card-title">
              <span>EQUIPAMENTO RÁPIDO</span>
              <span class="badge badge-ink">Sint. ${snap.attunement.used}/${snap.attunement.max}</span>
            </h3>
            ${quickEquip.length ? `
              <div style="font-size:0.82rem;">
                ${quickEquip.map((it) => `
                  <div class="la-skill-row">
                    <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                      • ${esc(it.name)}${Number(it.qty) > 1 ? ` <small class="muted-note">(×${it.qty})</small>` : ""}
                    </span>
                    ${it.equipped ? `<span class="badge badge-ink" style="font-size:0.64rem;">Eq.</span>` : ""}
                  </div>`).join("")}
              </div>` : `<div class="muted-note" style="font-size:0.8rem;">Nenhum item equipado ainda.</div>`}
            <div style="margin-top:0.45rem; text-align:right;">
              <button type="button" id="btn-st-goto-inv-eq" class="btn btn-ink btn-sm" style="padding:0.14rem 0.5rem; min-height:26px; font-size:0.74rem;">${inlineIco("bag", "Abrir Inventário", 12, "ink")}</button>
            </div>
          </section>
        </div>
      </div>
    `;

    bindCommonEvents(prof, container, snap, ctx);

    const bSkillFilt = container.querySelector("#btn-st-skill-filter");
    if (bSkillFilt) {
      bSkillFilt.onclick = () => {
        skillsFilterProfOnly = !skillsFilterProfOnly;
        playSfx("click");
        ctx.redraw();
      };
    }

    const bHpTog = container.querySelector("#btn-st-hp-toggle");
    if (bHpTog) {
      bHpTog.onclick = () => {
        hpAdjustOpen = !hpAdjustOpen;
        playSfx("click");
        ctx.redraw();
      };
    }

    const bInsp = container.querySelector("#btn-st-insp");
    if (bInsp) {
      bInsp.onclick = () => {
        ch.inspiration = !ch.inspiration;
        ch.vitals.heroicInspiration = ch.inspiration;
        playSfx("click");
        ctx.refresh();
      };
    }

    const readDelta = () => {
      const inp = container.querySelector("#st-hp-delta");
      return Math.max(1, parseInt(inp && inp.value, 10) || 1);
    };
    const bDmg = container.querySelector("#btn-hp-dmg");
    const bHeal = container.querySelector("#btn-hp-heal");
    const bTemp = container.querySelector("#btn-hp-temp");
    const inpHpMax = container.querySelector("#st-hp-max");

    if (bDmg) bDmg.onclick = () => applyQuickHpChange(prof, -readDelta(), ctx.refresh);
    if (bHeal) bHeal.onclick = () => applyQuickHpChange(prof, readDelta(), ctx.refresh);
    if (bTemp) {
      bTemp.onclick = () => {
        ch.hpTemp = Math.max(hp.temp, readDelta());
        ch.vitals.hpTemp = ch.hpTemp;
        playSfx("click");
        toast(`PV Temporários: <strong>+${ch.hpTemp}</strong> (mantém o maior).`);
        ctx.refresh();
      };
    }
    if (inpHpMax) {
      inpHpMax.onchange = (e) => {
        ch.hpMax = Math.max(1, parseInt(e.target.value, 10) || 1);
        ch.vitals.hpMax = ch.hpMax;
        if (ch.hpCurrent > ch.hpMax) { ch.hpCurrent = ch.hpMax; ch.vitals.hpCurrent = ch.hpMax; }
        ctx.refresh();
      };
    }

    const bExhDec = container.querySelector("#btn-exh-dec");
    const bExhInc = container.querySelector("#btn-exh-inc");
    if (bExhDec) {
      bExhDec.onclick = () => {
        ch.exhaustion = Math.max(0, exh - 1);
        ch.vitals.exhaustion = ch.exhaustion;
        playSfx("click");
        ctx.refresh();
      };
    }
    if (bExhInc) {
      bExhInc.onclick = () => {
        ch.exhaustion = Math.min(6, exh + 1);
        ch.vitals.exhaustion = ch.exhaustion;
        playSfx("jam");
        ctx.refresh();
      };
    }

    const bInvEq = container.querySelector("#btn-st-goto-inv-eq");
    if (bInvEq && ctx.sh) bInvEq.onclick = () => ctx.sh.switchFichaSub("sub-ficha-inventario");
  }

  /* --------------------------------------------------------------------------
     6. EVENTOS COMPARTILHADOS ENTRE FICHA 3 COLUNAS E MODO COMBATE MOBILE
     -------------------------------------------------------------------------- */
  function bindCommonEvents(prof, container, snap, ctx) {
    const { st, sh, ch, sheet, refresh, redraw } = ctx;
    const vit = ch.vitals;
    const spState = snap.spellcasting.state;

    container.querySelectorAll("[data-st-hero-art]").forEach((btn) => {
      btn.onclick = () => {
        playSfx("page");
        openHeroPortraitModal(prof, snap, ctx);
      };
    });

    const bDef = container.querySelector("#btn-st-defenses");
    if (bDef) bDef.onclick = () => openDefensesModal(prof, redraw);

    const bCrit = container.querySelector("#btn-st-brutal-crit-top");
    if (bCrit) bCrit.onclick = () => openBrutalCritModal("cortante", ch.name || "Ficha");

    container.querySelectorAll("[data-hp-step]").forEach((btn) => {
      btn.onclick = () => applyQuickHpChange(prof, parseInt(btn.dataset.hpStep, 10) || 0, refresh);
    });

    container.querySelectorAll("[data-ds-ok]").forEach((btn) => {
      btn.onclick = () => {
        const n = parseInt(btn.dataset.dsOk, 10) || 0;
        const cur = Number(vit.deathSaves.ok) || 0;
        vit.deathSaves.ok = cur === n ? n - 1 : n;
        ch.deathSaves = { succ: vit.deathSaves.ok, fail: vit.deathSaves.fail };
        playSfx("click");
        refresh();
      };
    });
    container.querySelectorAll("[data-ds-fail]").forEach((btn) => {
      btn.onclick = () => {
        const n = parseInt(btn.dataset.dsFail, 10) || 0;
        const cur = Number(vit.deathSaves.fail) || 0;
        vit.deathSaves.fail = cur === n ? n - 1 : n;
        ch.deathSaves = { succ: vit.deathSaves.ok, fail: vit.deathSaves.fail };
        playSfx("jam");
        refresh();
      };
    });
    const bDsReset = container.querySelector("#btn-death-reset");
    if (bDsReset) {
      bDsReset.onclick = () => {
        vit.deathSaves = { ok: 0, fail: 0 };
        ch.deathSaves = { succ: 0, fail: 0 };
        playSfx("click");
        refresh();
      };
    }

    const togTortuga = container.querySelector("#st-tog-tortuga");
    if (togTortuga) togTortuga.onchange = (e) => { ch.classState.tortugaShellActive = e.target.checked; playSfx("click"); refresh(); };
    const togMorfos = container.querySelector("#st-tog-morfos");
    if (togMorfos) togMorfos.onchange = (e) => { ch.classState.morfismoActive = e.target.checked; playSfx("click"); refresh(); };
    const togTabaxi = container.querySelector("#st-tog-tabaxi");
    if (togTabaxi) togTabaxi.onchange = (e) => { ch.classState.felineAgilityActive = e.target.checked; playSfx("click"); refresh(); };
    const selLut = container.querySelector("#st-lut-stance");
    if (selLut) selLut.onchange = (e) => { ch.classState.lutadorStance = e.target.value; playSfx("click"); refresh(); };

    const bInv = container.querySelector("#btn-st-goto-inv");
    if (bInv && sh) bInv.onclick = () => sh.switchFichaSub("sub-ficha-inventario");
    const bGrim = container.querySelector("#btn-st-goto-grim");
    if (bGrim && sh) bGrim.onclick = () => sh.switchFichaSub("sub-ficha-grimorio");

    const bRecPacks = container.querySelector("#btn-st-recover-packs");
    if (bRecPacks) {
      bRecPacks.onclick = () => {
        const enc = getEncumb();
        if (enc && typeof enc.setPacksDroppedInCombat === "function") {
          enc.setPacksDroppedInCombat(false, prof);
          playSfx("unlock");
          if (sh) sh.renderHeaderAndChrome();
          toast("Mochila recolhida! Armas guardadas voltaram a ficar acessíveis.");
          redraw();
        }
      };
    }

    const bDropConc = container.querySelector("#btn-st-drop-conc");
    if (bDropConc) {
      bDropConc.onclick = () => {
        spState.concentration = null;
        st.save("spells:conc-dropped");
        st.emit("spells:changed", { profileId: prof.id });
        playSfx("click");
        redraw();
      };
    }

    container.querySelectorAll("[data-st-slot-pip]").forEach((pip) => {
      pip.onclick = () => {
        const [circle, idxStr, maxStr, availStr] = pip.dataset.stSlotPip.split(":");
        const idx = parseInt(idxStr, 10) || 1;
        const max = parseInt(maxStr, 10) || 1;
        const avail = parseInt(availStr, 10) || 0;
        const nextAvail = idx <= avail ? (idx - 1) : idx;
        spState.slotsSpent[circle] = Math.max(0, Math.min(max, max - nextAvail));
        sheet.syncSpellSlotsBack(prof);
        st.save("spells:slot-sheet");
        st.emit("spells:changed", { profileId: prof.id });
        playSfx(nextAvail < avail ? "click" : "heal");
        redraw();
      };
    });

    container.querySelectorAll("[data-st-pact-pip]").forEach((pip) => {
      pip.onclick = () => {
        const idx = parseInt(pip.dataset.stPactPip, 10) || 1;
        const max = parseInt(pip.dataset.stPactMax, 10) || 1;
        const avail = parseInt(pip.dataset.stPactAvail, 10) || 0;
        const nextAvail = idx <= avail ? (idx - 1) : idx;
        spState.pactSpent = Math.max(0, Math.min(max, max - nextAvail));
        sheet.syncSpellSlotsBack(prof);
        st.save("spells:pact-sheet");
        st.emit("spells:changed", { profileId: prof.id });
        playSfx(nextAvail < avail ? "click" : "heal");
        redraw();
      };
    });

    container.querySelectorAll("[data-res-spend]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.resSpend;
        const max = parseInt(b.dataset.resMax, 10) || 1;
        ch.resourceSpent[id] = Math.min(max, (Number(ch.resourceSpent[id]) || 0) + 1);
        playSfx("click");
        refresh();
      };
    });
    container.querySelectorAll("[data-res-rec]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.resRec;
        ch.resourceSpent[id] = Math.max(0, (Number(ch.resourceSpent[id]) || 0) - 1);
        playSfx("heal");
        refresh();
      };
    });

    container.querySelectorAll("[data-toggle-cond]").forEach((chk) => {
      chk.onchange = () => {
        const cid = chk.dataset.toggleCond;
        if (chk.checked) {
          if (!ch.conditions.includes(cid)) ch.conditions.push(cid);
          if (["incapacitado", "atordoado", "inconsciente", "paralisado", "petrificado"].includes(cid) && prof.spells && prof.spells.concentration) {
            const lost = prof.spells.concentration;
            prof.spells.concentration = null;
            toast(`Condição <strong>${esc(cid)}</strong> encerrou Concentração em <strong>${esc(lost)}</strong>.`);
          }
        } else {
          ch.conditions = ch.conditions.filter((x) => x !== cid);
        }
        vit.conditions = ch.conditions.slice();
        playSfx("click");
        refresh();
      };
    });

    container.querySelectorAll("[data-toggle-hcond]").forEach((chk) => {
      chk.onchange = () => {
        const cname = chk.dataset.toggleHcond;
        if (chk.checked) {
          if (!ch.humanoidConditions.some((x) => norm(x) === norm(cname))) ch.humanoidConditions.push(cname);
        } else {
          ch.humanoidConditions = ch.humanoidConditions.filter((x) => norm(x) !== norm(cname));
        }
        playSfx("click");
        refresh();
      };
    });
  }

  /* --------------------------------------------------------------------------
     7. DISPATCHER PRINCIPAL & EXPORTAÇÃO PÚBLICA (`LIVRO_ALMA_STATUS` v8.2.0)
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const sheet = getSheet();
    const extraRules = getExtraRules();
    if (!prof || !prof.character || !container || !st) return;

    if (!sheet || typeof sheet.buildSheetSnapshot !== "function") {
      container.innerHTML = `<div class="parchment-box">Motor derivado da ficha (<code>js/core/sheet-engine.js</code>) não carregado.</div>`;
      return;
    }

    const snap = sheet.buildSheetSnapshot(prof);
    if (!snap) return;

    const ch = prof.character;
    const humCondsDb = (extraRules && Array.isArray(extraRules.HUMANOID_CONDITIONS)) ? extraRules.HUMANOID_CONDITIONS : [];
    const spId = norm(ch.speciesId);
    const hasLutador = (ch.classes || []).some((c) => c && norm(c.classId) === "lutador" && (parseInt(c.level, 10) || 0) >= 1);
    const flags = {
      hasTortuga: spId === "tortuga",
      hasMorfos: spId === "morfos",
      hasTabaxi: spId === "tabaxi",
      hasLutador,
      showQuickToggles: spId === "tortuga" || spId === "morfos" || spId === "tabaxi" || hasLutador
    };

    const redraw = () => render(prof, container);
    const refresh = () => {
      st.syncCharacterCompatibility(prof);
      st.save("status:updated");
      st.notifyVitalsRecalc(prof, "status:updated");
      if (sh) sh.renderHeaderAndChrome();
      render(prof, container);
    };

    const compact = isCombatCompactMode();
    if (global.document && global.document.documentElement) {
      global.document.documentElement.dataset.combatCompact = compact ? "true" : "false";
    }

    const ctx = { st, sh, ch, sheet, humCondsDb, flags, refresh, redraw };

    if (compact) {
      renderCombatCompactView(prof, container, snap, ctx);
    } else {
      renderFullStatusView(prof, container, snap, ctx);
    }
  }

  global.LIVRO_ALMA_STATUS = {
    VERSION: "8.2.0",
    render,
    openBrutalCritModal,
    openDefensesModal,
    openHeroPortraitModal,
    isCombatCompactMode,
    setCombatCompactMode
  };
})(window);
