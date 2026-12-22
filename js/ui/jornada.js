/* ============================================================================
   LIVRO DA ALMA v4.2 — ONDA 7, ENTREGA 97: FICHA — JORNADA & EVOLUÇÃO
   Arquivo: js/ui/jornada.js
   Dependências (lidas dinamicamente):
     - js/core/store.js (LIVRO_ALMA_STORE)
     - js/core/prereq-engine.js (LIVRO_ALMA_PREREQ)
     - js/ui/shell.js (LIVRO_ALMA_SHELL)
     - data/classes/registro-classes.js (LIVRO_ALMA_CLASSES)
     - data/especies/registro-especies.js (LIVRO_ALMA_ESPECIES)
     - data/origens/registro-origens.js (LIVRO_ALMA_ORIGENS)
     - data/talentos/registro-talentos.js (LIVRO_ALMA_TALENTOS)
   Correções consolidadas:
     - B0.1: Todos os campos possuem `id` e `name` exclusivos
     - B0.2: Apenas ícones 100% compatíveis com Windows 10
     - B4.3: Evolução Nv. 1–20, Multiclasse, Subclasses (seladas até GM) e
       escolhas estruturais de classe/espécie
     - B4.4: Grade aprimorada dos 106 Talentos (5 categorias + busca + ASI)
   ============================================================================ */

(function (global) {
  "use strict";

  const ATTR_KEYS = ["FOR", "DES", "CON", "INT", "SAB", "CAR"];
  const XP_TABLE_55E = [
    0, 0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
  ];

  const FEAT_CATEGORIES = [
    { id: "all",     label: "Todos" },
    { id: "origem",  label: "Origem" },
    { id: "estilos", label: "Estilos de Luta" },
    { id: "gerais",  label: "Gerais (Nv.4+)" },
    { id: "guia",    label: "Guia da Campanha" },
    { id: "epicas",  label: "Dádivas Épicas (Nv.19+)" }
  ];

  const ui = {
    activeSection: "progressao", // progressao | talentos | proficiencias
    featCat: "all",
    featQuery: "",
    showFeatPicker: false,
    multiclassId: "guerreiro",
    hpRollMode: "avg" // avg | roll
  };

  /* --------------------------------------------------------------------------
     1. ACESSORES SEGUROS & UTILITÁRIOS
     -------------------------------------------------------------------------- */
  function getStore()   { return global.LIVRO_ALMA_STORE || null; }
  function getPrereq()  { return global.LIVRO_ALMA_PREREQ || null; }
  function getShell()   { return global.LIVRO_ALMA_SHELL || null; }
  function getClasses() { return global.LIVRO_ALMA_CLASSES || null; }
  function getSpecies() { return global.LIVRO_ALMA_ESPECIES || null; }
  function getOrigins() { return global.LIVRO_ALMA_ORIGENS || null; }
  function getFeats()   { return global.LIVRO_ALMA_TALENTOS || null; }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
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

  function toast(html) {
    const sh = getShell();
    if (sh && typeof sh.toast === "function") sh.toast(html);
  }

  function rollDie(sides) {
    const s = Math.max(2, parseInt(sides, 10) || 8);
    const st = getStore();
    if (st && typeof st.rollDie === "function") return st.rollDie(s);
    if (global.GRIMORIO_RNG && typeof global.GRIMORIO_RNG.rollDie === "function") return global.GRIMORIO_RNG.rollDie(s);
    return Math.floor(Math.random() * s) + 1;
  }

  function getTotalLevel(prof) {
    const st = getStore();
    if (st && typeof st.getProfileTotalLevel === "function") return st.getProfileTotalLevel(prof);
    const list = (prof && prof.character && Array.isArray(prof.character.classes)) ? prof.character.classes : [];
    return Math.max(1, Math.min(20, list.reduce((a, c) => a + (parseInt(c && c.level, 10) || 0), 0) || 1));
  }

  function getEffectiveAttrs(prof) {
    const prereq = getPrereq();
    if (prereq && typeof prereq.getEffectiveAttributes === "function") {
      const r = prereq.getEffectiveAttributes(prof);
      if (r && r.finals) return r.finals;
    }
    return (prof && prof.character && (prof.character.finalAttrs || prof.character.baseAttrs)) || { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
  }

  function getAllFeatsCatalog() {
    const fApi = getFeats();
    if (!fApi) return [];
    if (typeof fApi.getAll === "function") return fApi.getAll();
    if (Array.isArray(fApi.LIST)) return fApi.LIST;
    return [];
  }

  function checkMulticlassPrereq(clsDef, finals) {
    if (!clsDef || isGm()) return { ok: true, reason: "" };
    const req = clsDef.multiclassPrereq || clsDef.primaryAttrs || [];
    if (!Array.isArray(req) || !req.length) return { ok: true, reason: "" };
    // Em 5.5e: classes com 2 atributos costumam exigir 13 em ambos (ou 13 em FOR ou DES para Guerreiro)
    if (clsDef.id === "guerreiro" || clsDef.id === "lutador") {
      const ok = (Number(finals.FOR) || 10) >= 13 || (Number(finals.DES) || 10) >= 13;
      return { ok, reason: ok ? "" : "Exige FOR 13+ ou DES 13+ para multiclasse." };
    }
    const missing = req.filter((k) => ATTR_KEYS.includes(k) && (Number(finals[k]) || 10) < 13);
    if (missing.length) {
      return { ok: false, reason: `Exige ${missing.map((k) => `${k} 13+`).join(" e ")} para multiclasse.` };
    }
    return { ok: true, reason: "" };
  }

  function checkFeatEligibility(feat, prof, totalLvl) {
    if (!feat) return { ok: false, reason: "Talento inválido." };
    if (isGm()) return { ok: true, reason: "" };
    const fApi = getFeats();
    if (fApi && typeof fApi.checkPrerequisites === "function") {
      return fApi.checkPrerequisites(feat.id, prof);
    }
    const minLvl = Number(feat.minLevel) || (feat.category === "epicas" ? 19 : (feat.category === "gerais" ? 4 : 1));
    if (totalLvl < minLvl) {
      return { ok: false, reason: `Exige Nível ${minLvl}+ (atual: ${totalLvl}).` };
    }
    return { ok: true, reason: "" };
  }

  function pushTimeline(prof, title, text) {
    const st = getStore();
    if (!prof || !prof.chronicle) return;
    if (!Array.isArray(prof.chronicle.timeline)) prof.chronicle.timeline = [];
    const camp = st && typeof st.getCampaign === "function" ? st.getCampaign() : null;
    prof.chronicle.timeline.unshift({
      id: (st && typeof st.genId === "function") ? st.genId("ev") : `ev_${Date.now()}`,
      day: (camp && camp.time && camp.time.day) || 1,
      dateBr: (st && typeof st.nowShortBr === "function") ? st.nowShortBr() : "",
      kind: "level_up",
      title,
      text
    });
  }

  /* --------------------------------------------------------------------------
     2. AÇÕES DE EVOLUÇÃO (+1 NÍVEL, MULTICLASSE, SUBCLASSE, ASI & TALENTOS)
     -------------------------------------------------------------------------- */
  function levelUpClass(prof, classIndex, container) {
    const st = getStore();
    const clsApi = getClasses();
    const sh = getShell();
    const ch = prof.character;
    const totalLvl = getTotalLevel(prof);

    if (totalLvl >= 20) {
      playSfx("jam");
      toast("⚠️ Nível máximo (20) atingido!");
      return;
    }

    const entry = ch.classes[classIndex];
    if (!entry) return;
    const def = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
    const hitDie = Number(def && def.hitDie) || 8;
    const finals = getEffectiveAttrs(prof);
    const conMod = getMod(finals.CON);
    const hasTough = (ch.feats || []).some((f) => norm(typeof f === "string" ? f : (f && f.id)) === "vigoroso");
    const dwarfAdd = ch.speciesId === "anao" ? 1 : 0;

    const baseRoll = ui.hpRollMode === "roll" ? rollDie(hitDie) : (Math.floor(hitDie / 2) + 1);
    const hpGain = Math.max(1, baseRoll + conMod) + dwarfAdd + (hasTough ? 2 : 0);

    entry.level = (Number(entry.level) || 1) + 1;
    if (!ch.vitals) ch.vitals = { hpMax: 10, hpCurrent: 10, hpTemp: 0 };
    ch.vitals.hpMax = (Number(ch.vitals.hpMax) || 10) + hpGain;
    ch.vitals.hpCurrent = Math.min(ch.vitals.hpMax, (Number(ch.vitals.hpCurrent) || 0) + hpGain);

    pushTimeline(
      prof,
      `Evolução: ${(def && def.name) || entry.classId} Nv. ${entry.level} (Total Nv. ${totalLvl + 1})`,
      `+${hpGain} PV Máximos (${ui.hpRollMode === "roll" ? `1d${hitDie}=${baseRoll}` : `média ${baseRoll}`} ${fmtMod(conMod)} CON${dwarfAdd ? " +1 Anão" : ""}${hasTough ? " +2 Vigoroso" : ""}).`
    );

    st.save("jornada:level-up");
    if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:level-up");
    playSfx("unlock");
    toast(`🌟 <strong>${esc((def && def.name) || entry.classId)} Nv. ${entry.level}</strong>! +${hpGain} PV Máximos!`);
    if (sh) sh.renderHeaderAndChrome();
    render(prof, container);
  }

  function addMulticlass(prof, classId, container) {
    const st = getStore();
    const clsApi = getClasses();
    const sh = getShell();
    const ch = prof.character;
    const totalLvl = getTotalLevel(prof);

    if (totalLvl >= 20) { toast("⚠️ Nível máximo (20) atingido!"); return; }
    if (ch.classes.some((c) => c && c.classId === classId)) {
      toast("ℹ️ Você já possui níveis nessa classe — use o botão +1 Nível no cartão dela.");
      return;
    }

    const def = clsApi && clsApi.getClassById ? clsApi.getClassById(classId) : null;
    if (!def) return;
    const finals = getEffectiveAttrs(prof);
    const check = checkMulticlassPrereq(def, finals);
    if (!check.ok) {
      playSfx("jam");
      toast(`🔒 ${esc(check.reason)}`);
      return;
    }

    const hitDie = Number(def.hitDie) || 8;
    const conMod = getMod(finals.CON);
    const hasTough = (ch.feats || []).some((f) => norm(typeof f === "string" ? f : (f && f.id)) === "vigoroso");
    const dwarfAdd = ch.speciesId === "anao" ? 1 : 0;
    const baseRoll = ui.hpRollMode === "roll" ? rollDie(hitDie) : (Math.floor(hitDie / 2) + 1);
    const hpGain = Math.max(1, baseRoll + conMod) + dwarfAdd + (hasTough ? 2 : 0);

    ch.classes.push({ classId: def.id, level: 1, subclass: "" });
    if (!ch.vitals) ch.vitals = { hpMax: 10, hpCurrent: 10, hpTemp: 0 };
    ch.vitals.hpMax = (Number(ch.vitals.hpMax) || 10) + hpGain;
    ch.vitals.hpCurrent = Math.min(ch.vitals.hpMax, (Number(ch.vitals.hpCurrent) || 0) + hpGain);

    pushTimeline(prof, `Multiclasse: ${def.name} Nv. 1`, `Novo caminho iniciado (+${hpGain} PV Máximos).`);
    st.save("jornada:multiclass");
    if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:multiclass");
    playSfx("unlock");
    toast(`✨ Multiclasse iniciada: <strong>${esc(def.name)} Nv. 1</strong> (+${hpGain} PV)!`);
    if (sh) sh.renderHeaderAndChrome();
    render(prof, container);
  }

  function openAsiModal(prof, container) {
    const sh = getShell();
    const st = getStore();
    if (!sh || !st) return;
    const finals = getEffectiveAttrs(prof);

    const body = sh.openDialog("📈 Melhoria de Atributo (ASI: +2 ou +1/+1)", `
      <p class="muted-note">Distribua +2 pontos em 1 Atributo (até o teto de 20) ou +1 em 2 Atributos diferentes.</p>
      <div class="field-pair" style="margin-top:0.5rem;">
        <label for="asi-sel-1">1º Ponto (+1)
          <select id="asi-sel-1" name="asiAttrFirst">
            ${ATTR_KEYS.map((k) => `<option value="${k}">${k} (atual: ${finals[k]})</option>`).join("")}
          </select>
        </label>
        <label for="asi-sel-2">2º Ponto (+1 — pode repetir p/ +2)
          <select id="asi-sel-2" name="asiAttrSecond">
            ${ATTR_KEYS.map((k) => `<option value="${k}">${k} (atual: ${finals[k]})</option>`).join("")}
          </select>
        </label>
      </div>
      <div style="text-align:right; margin-top:0.75rem;">
        <button type="button" id="btn-asi-apply" class="btn btn-gold">✅ Aplicar +2 em Atributos</button>
      </div>
    `, "modal-sm");
    if (!body) return;

    body.querySelector("#btn-asi-apply").onclick = () => {
      const a1 = body.querySelector("#asi-sel-1").value;
      const a2 = body.querySelector("#asi-sel-2").value;
      if (!prof.character.baseAttrs) prof.character.baseAttrs = { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 };
      prof.character.baseAttrs[a1] = Math.min(20, (Number(prof.character.baseAttrs[a1]) || 10) + 1);
      prof.character.baseAttrs[a2] = Math.min(20, (Number(prof.character.baseAttrs[a2]) || 10) + 1);
      pushTimeline(prof, "Melhoria de Atributo (ASI)", a1 === a2 ? `+2 em ${a1}.` : `+1 em ${a1} e +1 em ${a2}.`);
      st.save("jornada:asi");
      if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:asi");
      sh.closeDialog();
      playSfx("unlock");
      sh.renderHeaderAndChrome();
      render(prof, container);
      toast(`📈 ASI aplicado: <strong>${a1 === a2 ? `+2 ${a1}` : `+1 ${a1} / +1 ${a2}`}</strong>!`);
    };
  }

  /* --------------------------------------------------------------------------
     3. RENDER PRINCIPAL DA SUB-ABA JORNADA & EVOLUÇÃO
     -------------------------------------------------------------------------- */
  function render(prof, container) {
    const st = getStore();
    const sh = getShell();
    const clsApi = getClasses();
    const spApi = getSpecies();
    const origApi = getOrigins();
    if (!prof || !prof.character || !container || !st) return;

    const ch = prof.character;
    if (!Array.isArray(ch.classes)) ch.classes = [];
    if (!Array.isArray(ch.feats)) ch.feats = [];
    if (!ch.sealedDecisions || typeof ch.sealedDecisions !== "object") ch.sealedDecisions = {};

    const totalLvl = getTotalLevel(prof);
    const bp = Math.ceil(totalLvl / 4) + 1;
    const finals = getEffectiveAttrs(prof);
    const gmMode = isGm();
    const curXp = Math.max(0, Number(ch.xp) || 0);
    const nextXp = totalLvl < 20 ? XP_TABLE_55E[totalLvl + 1] : XP_TABLE_55E[20];

    container.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <div>
            <h2>🌟 Jornada, Evolução &amp; Talentos</h2>
            <div class="tag-list" style="margin-top:0.2rem;">
              <span class="badge badge-gold">Nível Total: ${totalLvl} / 20</span>
              <span class="badge badge-steel">BP: +${bp}</span>
              <span class="badge badge-ink">XP: ${curXp.toLocaleString("pt-BR")}${totalLvl < 20 ? ` / ${nextXp.toLocaleString("pt-BR")}` : " (Máx.)"}</span>
            </div>
          </div>
          <div class="segmented wrap">
            <button type="button" class="seg-btn ${ui.activeSection === "progressao" ? "active" : ""}" data-jn-sec="progressao">📈 Classes &amp; Escolhas</button>
            <button type="button" class="seg-btn ${ui.activeSection === "talentos" ? "active" : ""}" data-jn-sec="talentos">🏆 Talentos (${ch.feats.length}) &amp; ASI</button>
            <button type="button" class="seg-btn ${ui.activeSection === "proficiencias" ? "active" : ""}" data-jn-sec="proficiencias">🛠️ Proficiências</button>
          </div>
        </div>

        <div class="inline-controls wrap" style="justify-content:space-between;">
          <div class="inline-controls wrap">
            <label for="jn-xp-inp" class="inline-field">XP Atual:
              <input type="number" id="jn-xp-inp" name="jornadaXpTotal" min="0" value="${curXp}" style="width:110px;">
            </label>
            <button type="button" id="btn-jn-xp-save" class="btn btn-ink btn-sm">💾 Salvar XP</button>
          </div>
          <div class="inline-controls wrap">
            <span class="mini-label">PV ao subir de nível:</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${ui.hpRollMode === "avg" ? "active" : ""}" data-hp-mode="avg">Média Fixa</button>
              <button type="button" class="seg-btn ${ui.hpRollMode === "roll" ? "active" : ""}" data-hp-mode="roll">🎲 Rolar Dado</button>
            </div>
          </div>
        </div>
      </div>

      <div id="jornada-section-body"></div>
    `;

    container.querySelectorAll("[data-jn-sec]").forEach((b) => {
      b.onclick = () => { ui.activeSection = b.dataset.jnSec; playSfx("click"); render(prof, container); };
    });
    container.querySelectorAll("[data-hp-mode]").forEach((b) => {
      b.onclick = () => { ui.hpRollMode = b.dataset.hpMode; playSfx("click"); render(prof, container); };
    });
    container.querySelector("#btn-jn-xp-save").onclick = () => {
      ch.xp = Math.max(0, parseInt(container.querySelector("#jn-xp-inp").value, 10) || 0);
      st.save("jornada:xp");
      playSfx("coin");
      render(prof, container);
      toast(`⭐ XP atualizado para <strong>${ch.xp.toLocaleString("pt-BR")}</strong>.`);
    };

    const body = container.querySelector("#jornada-section-body");
    if (ui.activeSection === "progressao") renderProgressaoSection(prof, body, container, clsApi, spApi, finals, totalLvl, gmMode);
    else if (ui.activeSection === "talentos") renderTalentosSection(prof, body, container, totalLvl, gmMode);
    else renderProficienciasSection(prof, body, container, clsApi, origApi);
  }

  function renderProgressaoSection(prof, body, rootContainer, clsApi, spApi, finals, totalLvl, gmMode) {
    const st = getStore();
    const ch = prof.character;
    const allClasses = clsApi && typeof clsApi.getAllClasses === "function" ? clsApi.getAllClasses() : [];
    const availableMulti = allClasses.filter((c) => !ch.classes.some((e) => e && e.classId === c.id));
    if (availableMulti.length && !availableMulti.some((c) => c.id === ui.multiclassId)) {
      ui.multiclassId = availableMulti[0].id;
    }

    const sp = spApi && spApi.getById ? spApi.getById(ch.speciesId) : null;

    body.innerHTML = `
      <div class="two-col-layout">
        <!-- CLASSES ATIVAS, SUBCLASSES & MULTICLASSE -->
        <div style="display:flex; flex-direction:column; gap:0.65rem;">
          ${ch.classes.map((entry, idx) => {
            const def = clsApi && clsApi.getClassById ? clsApi.getClassById(entry.classId) : null;
            const subLvl = Number(def && def.subclassLevel) || 3;
            const subs = (def && Array.isArray(def.subclasses)) ? def.subclasses : [];
            const unlockedProg = (def && Array.isArray(def.progression))
              ? def.progression.filter((p) => Number(p.lvl) <= Number(entry.level))
              : [];
            const subLocked = Boolean(entry.subclass) && !gmMode;

            return `
              <div class="parchment-box">
                <div class="box-header">
                  <div>
                    <h3>⚔️ ${esc((def && def.name) || entry.classId)} — Nível ${entry.level}</h3>
                    <div class="muted-note">Dado de Vida: d${(def && def.hitDie) || 8}${entry.subclass ? ` • Subclasse: <strong>${esc(entry.subclass)}</strong>` : ""}</div>
                  </div>
                  <div class="inline-controls">
                    <button type="button" class="btn btn-gold btn-sm" data-lvl-up="${idx}" ${totalLvl >= 20 ? "disabled" : ""}>⬆️ +1 Nível</button>
                    ${gmMode && entry.level > 1 ? `<button type="button" class="btn btn-ink btn-sm" data-lvl-down="${idx}" title="Reduzir nível (GM)">−1</button>` : ""}
                  </div>
                </div>

                ${Number(entry.level) >= subLvl && subs.length ? `
                  <div style="margin-bottom:0.55rem;">
                    <label for="jn-sub-${idx}" class="mini-label">Subclasse (Nv. ${subLvl}+)${subLocked ? " — 🔒 Selada (somente Mestre altera)" : ""}:
                      <select id="jn-sub-${idx}" name="jornadaSubclass_${idx}" data-sub-idx="${idx}" style="width:100%; margin-top:0.2rem;" ${subLocked ? "disabled" : ""}>
                        <option value="">— Escolher Subclasse —</option>
                        ${subs.map((sb) => {
                          const sName = typeof sb === "string" ? sb : sb.name;
                          return `<option value="${esc(sName)}" ${entry.subclass === sName ? "selected" : ""}>${esc(sName)}</option>`;
                        }).join("")}
                      </select>
                    </label>
                  </div>` : ""}

                <div style="display:flex; flex-direction:column; gap:0.35rem;">
                  ${unlockedProg.map((feat) => {
                    const hasChoice = Boolean(feat.choiceKey && Array.isArray(feat.choices) && feat.choices.length);
                    const pickedVal = hasChoice ? (ch.sealedDecisions[feat.choiceKey] || "") : "";
                    const choiceLocked = Boolean(pickedVal) && !gmMode;
                    return `
                      <div class="feature-card" style="border-left-color:var(--steel);">
                        <div class="box-header" style="margin-bottom:0.1rem;">
                          <strong>Nv. ${feat.lvl} — ${esc(feat.name)}</strong>
                          ${hasChoice && pickedVal ? `<span class="badge badge-emerald">✓ Escolhida</span>` : ""}
                        </div>
                        <p style="font-size:0.79rem;">${esc(feat.desc || feat.summary || "")}</p>
                        ${hasChoice ? `
                          <label for="jn-ch-${esc(feat.choiceKey)}" class="mini-label" style="margin-top:0.25rem;">Decisão Estrutural${choiceLocked ? " (🔒 Selada)" : ""}:
                            <select id="jn-ch-${esc(feat.choiceKey)}" name="jornadaChoice_${esc(feat.choiceKey)}" data-sealed-key="${esc(feat.choiceKey)}" style="width:100%; margin-top:0.15rem;" ${choiceLocked ? "disabled" : ""}>
                              <option value="">— Selecionar —</option>
                              ${feat.choices.map((c) => `<option value="${esc(c.id)}" ${pickedVal === c.id ? "selected" : ""}>${esc(c.name)} — ${esc(c.summary || "")}</option>`).join("")}
                            </select>
                          </label>` : ""}
                      </div>`;
                  }).join("")}
                </div>
              </div>`;
          }).join("")}

          ${totalLvl < 20 && availableMulti.length ? `
            <div class="parchment-box">
              <div class="box-header">
                <h4>🔀 Adicionar Multiclasse (D&amp;D 5.5e)</h4>
                <span class="badge badge-ink">Nv. Atual ${totalLvl}/20</span>
              </div>
              <div class="inline-controls wrap">
                <select id="jn-multi-sel" name="jornadaMulticlassSelect" style="flex:1;">
                  ${availableMulti.map((c) => {
                    const chk = checkMulticlassPrereq(c, finals);
                    return `<option value="${esc(c.id)}" ${c.id === ui.multiclassId ? "selected" : ""}>${chk.ok ? "" : "🔒 "}${esc(c.name)} (d${c.hitDie} • ${(c.primaryAttrs || []).join("/")})</option>`;
                  }).join("")}
                </select>
                <button type="button" id="btn-jn-add-multi" class="btn btn-wax btn-sm">+ Iniciar Nv. 1</button>
              </div>
            </div>` : ""}
        </div>

        <!-- TRAÇOS DA ESPÉCIE & RESUMO DE SUBCLASSE -->
        <div class="parchment-box">
          <div class="box-header">
            <h3>🧬 Espécie: ${esc((sp && sp.name) || ch.speciesId)}</h3>
            <span class="badge badge-emerald">🧭 ${(sp && sp.speedMeters) || 9} m • ${esc(ch.size || "Médio")}</span>
          </div>
          ${sp ? `
            <div style="display:flex; flex-direction:column; gap:0.4rem;">
              ${(sp.traits || []).map((tr) => `
                <div class="feature-card" style="border-left-color:var(--emerald);">
                  <strong>✨ ${esc(tr.name)}</strong>
                  <p style="font-size:0.8rem;">${esc(tr.desc || "")}</p>
                </div>`).join("")}
            </div>` : `<p class="muted-note">Espécie personalizada.</p>`}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-lvl-up]").forEach((b) => {
      b.onclick = () => levelUpClass(prof, parseInt(b.dataset.lvlUp, 10), rootContainer);
    });
    body.querySelectorAll("[data-lvl-down]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.lvlDown, 10);
        if (ch.classes[idx] && ch.classes[idx].level > 1) {
          ch.classes[idx].level -= 1;
          st.save("jornada:gm-lvl-down");
          render(prof, rootContainer);
        }
      };
    });

    body.querySelectorAll("[data-sub-idx]").forEach((sel) => {
      sel.onchange = () => {
        const idx = parseInt(sel.dataset.subIdx, 10);
        if (!sel.value) return;
        ch.classes[idx].subclass = sel.value;
        pushTimeline(prof, `Subclasse Escolhida: ${sel.value}`, `Selada em ${ch.classes[idx].classId} Nv. ${ch.classes[idx].level}.`);
        st.save("jornada:subclass");
        playSfx("unlock");
        toast(`✨ Subclasse <strong>${esc(sel.value)}</strong> selada!`);
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-sealed-key]").forEach((sel) => {
      sel.onchange = () => {
        if (!sel.value) return;
        ch.sealedDecisions[sel.dataset.sealedKey] = sel.value;
        st.save("jornada:decision");
        playSfx("unlock");
        toast("✅ Escolha de classe registrada!");
        render(prof, rootContainer);
      };
    });

    const mSel = body.querySelector("#jn-multi-sel");
    if (mSel) mSel.onchange = (e) => { ui.multiclassId = e.target.value; };
    const mBtn = body.querySelector("#btn-jn-add-multi");
    if (mBtn) mBtn.onclick = () => addMulticlass(prof, ui.multiclassId, rootContainer);
  }

  function renderTalentosSection(prof, body, rootContainer, totalLvl, gmMode) {
    const st = getStore();
    const ch = prof.character;
    const allFeats = getAllFeatsCatalog();
    const ownedIds = new Set((ch.feats || []).map((f) => (typeof f === "string" ? f : (f && f.id))));

    const filtered = allFeats.filter((ft) => {
      if (ui.featCat !== "all" && ft.category !== ui.featCat) return false;
      if (ui.featQuery.trim()) {
        const q = norm(ui.featQuery);
        const hay = norm(`${ft.name} ${ft.summary || ""} ${ft.desc || ""} ${ft.prereq || ""}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    body.innerHTML = `
      <div class="parchment-box" style="margin-bottom:0.75rem;">
        <div class="box-header">
          <h3>🏆 Seus Talentos Ativos (${ch.feats.length})</h3>
          <div class="inline-controls wrap">
            <button type="button" id="btn-jn-open-asi" class="btn btn-gold btn-sm">📈 +2 ASI (Atributos)</button>
            <button type="button" id="btn-jn-toggle-feats" class="btn ${ui.showFeatPicker ? "btn-ink" : "btn-wax"} btn-sm">
              ${ui.showFeatPicker ? "✕ Fechar Catálogo" : "+ Adicionar Talento (106)"}
            </button>
          </div>
        </div>
        ${ch.feats.length ? `
          <div class="card-grid">
            ${ch.feats.map((f, idx) => {
              const fid = typeof f === "string" ? f : f.id;
              const def = allFeats.find((x) => x.id === fid);
              return `
                <article class="feat-card" style="border-left-color:var(--gold);">
                  <div class="spell-card-head">
                    <strong>🏆 ${esc((def && def.name) || (typeof f === "string" ? f : f.name))}</strong>
                    <button type="button" class="btn btn-ink btn-sm" data-rem-feat="${idx}" title="Remover talento">✕</button>
                  </div>
                  <div class="muted-note">${esc((f && f.source) || (def && def.category) || "Talento")}</div>
                  <p style="font-size:0.8rem;">${esc((def && (def.summary || def.desc)) || "")}</p>
                </article>`;
            }).join("")}
          </div>` : `<p class="muted-note">Nenhum talento registrado ainda.</p>`}
      </div>

      ${ui.showFeatPicker ? `
        <div class="parchment-box">
          <div class="box-header">
            <h3>📚 Grade Completa de Talentos (${filtered.length} exibidos)</h3>
            <span class="badge badge-ink">D&amp;D 5.5e + Guia da Campanha</span>
          </div>
          <div class="shelf-controls-row">
            <input type="text" id="jn-feat-search" name="jornadaFeatSearch" placeholder="🔍 Filtrar por nome, benefício ou pré-requisito..." value="${esc(ui.featQuery)}">
            <select id="jn-feat-cat" name="jornadaFeatCategory" aria-label="Filtrar categoria de talento">
              ${FEAT_CATEGORIES.map((c) => `<option value="${c.id}" ${ui.featCat === c.id ? "selected" : ""}>${c.label}</option>`).join("")}
            </select>
          </div>
          <div class="card-grid">
            ${filtered.map((ft) => {
              const owned = ownedIds.has(ft.id);
              const elig = checkFeatEligibility(ft, prof, totalLvl);
              return `
                <article class="feat-card" style="border-left-color:${owned ? "var(--emerald)" : (elig.ok ? "var(--arcane)" : "var(--border-strong)")}; opacity:${elig.ok || owned ? "1" : "0.7"};">
                  <div class="spell-card-head">
                    <strong>${esc(ft.name)}</strong>
                    <span class="badge badge-ink">${esc(ft.category || "geral")}</span>
                  </div>
                  ${ft.prereq ? `<div class="muted-note" style="font-size:0.74rem;">Prérreq.: ${esc(ft.prereq)}</div>` : ""}
                  <p style="font-size:0.79rem;">${esc(ft.summary || ft.desc || "")}</p>
                  <div class="inline-controls" style="justify-content:flex-end; margin-top:0.25rem;">
                    ${owned
                      ? `<span class="badge badge-emerald">✓ Já Possui</span>`
                      : `<button type="button" class="btn btn-sm ${elig.ok ? "btn-gold" : "btn-ink"}" data-add-feat="${esc(ft.id)}" ${!elig.ok && !gmMode ? "disabled" : ""} title="${esc(elig.reason)}">${elig.ok ? "+ Adquirir" : "🔒 Bloqueado"}</button>`}
                  </div>
                </article>`;
            }).join("")}
          </div>
        </div>` : ""}
    `;

    body.querySelector("#btn-jn-open-asi").onclick = () => openAsiModal(prof, rootContainer);
    body.querySelector("#btn-jn-toggle-feats").onclick = () => { ui.showFeatPicker = !ui.showFeatPicker; playSfx("click"); render(prof, rootContainer); };

    const fs = body.querySelector("#jn-feat-search");
    if (fs) fs.oninput = (e) => { ui.featQuery = e.target.value; render(prof, rootContainer); };
    const fc = body.querySelector("#jn-feat-cat");
    if (fc) fc.onchange = (e) => { ui.featCat = e.target.value; render(prof, rootContainer); };

    body.querySelectorAll("[data-add-feat]").forEach((b) => {
      b.onclick = () => {
        const ft = allFeats.find((x) => x.id === b.dataset.addFeat);
        if (!ft) return;
        ch.feats.push({ id: ft.id, name: ft.name, source: `Nível ${totalLvl}`, level: totalLvl });
        pushTimeline(prof, `Talento Adquirido: ${ft.name}`, ft.summary || "");
        st.save("jornada:feat-add");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:feat-add");
        playSfx("unlock");
        toast(`🏆 Talento <strong>${esc(ft.name)}</strong> adicionado!`);
        render(prof, rootContainer);
      };
    });

    body.querySelectorAll("[data-rem-feat]").forEach((b) => {
      b.onclick = () => {
        const idx = parseInt(b.dataset.remFeat, 10);
        ch.feats.splice(idx, 1);
        st.save("jornada:feat-rem");
        if (typeof st.notifyVitalsRecalc === "function") st.notifyVitalsRecalc(prof, "jornada:feat-rem");
        playSfx("click");
        render(prof, rootContainer);
      };
    });
  }

  function renderProficienciasSection(prof, body, rootContainer, clsApi, origApi) {
    const st = getStore();
    const ch = prof.character;
    if (!Array.isArray(ch.toolProfs)) ch.toolProfs = Array.isArray(ch.proficientTools) ? ch.proficientTools.slice() : [];
    if (!Array.isArray(ch.languages)) ch.languages = ["Comum"];

    const allTools = [].concat(
      (origApi && Array.isArray(origApi.TOOLS_DB)) ? origApi.TOOLS_DB : [],
      (origApi && Array.isArray(origApi.INSTRUMENTS_DB)) ? origApi.INSTRUMENTS_DB : []
    );

    const resolveToolLabel = (tid) => {
      const f = allTools.find((t) => t.id === tid);
      return f ? f.name : tid;
    };

    body.innerHTML = `
      <div class="two-col-layout">
        <div class="parchment-box">
          <div class="box-header">
            <h3>🛠️ Ferramentas &amp; Instrumentos Proficientes</h3>
            <span class="badge badge-steel">${ch.toolProfs.length}</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.65rem;">
            ${ch.toolProfs.length ? ch.toolProfs.map((tid) => `
              <span class="tag-chip">🛠️ ${esc(resolveToolLabel(tid))} <button type="button" style="border:none;background:none;cursor:pointer;color:var(--wax);font-weight:700;" data-del-tool="${esc(tid)}">✕</button></span>
            `).join("") : `<span class="muted-note">Nenhuma ferramenta registrada.</span>`}
          </div>
          <div class="inline-controls wrap">
            <select id="jn-add-tool-sel" name="jornadaAddTool" style="flex:1;">
              ${allTools.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join("")}
            </select>
            <button type="button" id="btn-jn-add-tool" class="btn btn-emerald btn-sm">+ Adicionar</button>
          </div>
        </div>

        <div class="parchment-box">
          <div class="box-header">
            <h3>🗣️ Idiomas Conhecidos</h3>
            <span class="badge badge-ink">${ch.languages.length}</span>
          </div>
          <div class="tag-list" style="margin-bottom:0.65rem;">
            ${ch.languages.map((lg, idx) => `
              <span class="tag-chip">🗣️ ${esc(lg)} <button type="button" style="border:none;background:none;cursor:pointer;color:var(--wax);font-weight:700;" data-del-lang="${idx}">✕</button></span>
            `).join("")}
          </div>
          <div class="inline-controls wrap">
            <input type="text" id="jn-add-lang-inp" name="jornadaAddLang" placeholder="Ex.: Élfico, Dracônico, Gíria de Ladrão..." style="flex:1;">
            <button type="button" id="btn-jn-add-lang" class="btn btn-emerald btn-sm">+ Idioma</button>
          </div>
        </div>
      </div>
    `;

    body.querySelector("#btn-jn-add-tool").onclick = () => {
      const tid = body.querySelector("#jn-add-tool-sel").value;
      if (tid && !ch.toolProfs.includes(tid)) {
        ch.toolProfs.push(tid);
        ch.proficientTools = ch.toolProfs.slice();
        st.save("jornada:tool-add");
        playSfx("click");
        render(prof, rootContainer);
      }
    };
    body.querySelectorAll("[data-del-tool]").forEach((b) => {
      b.onclick = () => {
        ch.toolProfs = ch.toolProfs.filter((x) => x !== b.dataset.delTool);
        ch.proficientTools = ch.toolProfs.slice();
        st.save("jornada:tool-del");
        render(prof, rootContainer);
      };
    });

    body.querySelector("#btn-jn-add-lang").onclick = () => {
      const val = body.querySelector("#jn-add-lang-inp").value.trim();
      if (val && !ch.languages.includes(val)) {
        ch.languages.push(val);
        st.save("jornada:lang-add");
        playSfx("click");
        render(prof, rootContainer);
      }
    };
    body.querySelectorAll("[data-del-lang]").forEach((b) => {
      b.onclick = () => {
        ch.languages.splice(parseInt(b.dataset.delLang, 10), 1);
        st.save("jornada:lang-del");
        render(prof, rootContainer);
      };
    });
  }

  global.LIVRO_ALMA_JORNADA = {
    render
  };
})(window);
