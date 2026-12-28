/* ============================================================================
   LIVRO DA ALMA v7.2 — LOTE 3B, ENTREGA 3.11: BANCADA 9 — XAMÃ
   Arquivo: js/ui/bancadas/xama-ui.js
   Dependências (lidas dinamicamente):
     - js/ui/bancadas/hub-bancadas.js (LIVRO_ALMA_BANCADAS_UI)
     - data/bancadas/registro-bancadas.js (LIVRO_ALMA_BANCADAS)
     - data/bancadas/xama.js (LIVRO_ALMA_XAMA)
     - data/bancadas/herbalismo.js (LIVRO_ALMA_HERBALISMO)
   Mudanças v7.2:
     - Removida a árvore SVG individual e as rolagens digitais (Tarô e Orixás)
     - Tarô dos 22 Arcanos e Possessão dos 6 Orixás convertidos em consultas
       rápidas para dados/cartas físicas na mesa
     - Mantidas todas as 30 Conjurações Herbáceas com consumo real de Ramos
   ============================================================================ */

(function (global) {
  "use strict";

  const hubUi = global.LIVRO_ALMA_BANCADAS_UI;
  if (!hubUi || typeof hubUi.registerRenderer !== "function") return;

  let useBrownWildcard = false;
  let searchQuery = "";
  let blockLevelFilter = "all";
  let onlyReady = false;
  let showLockedBlock = true;
  let tarotLookupNum = "";
  let orixaLookupD6 = "";

  function getXamaApi() {
    return global.LIVRO_ALMA_XAMA || global.LIVRO_ALMA_ARTIFICE_XAMA || null;
  }

  function getHerbApi() {
    return global.LIVRO_ALMA_HERBALISMO || null;
  }

  function formatHerbs(ing) {
    const herbApi = getHerbApi();
    if (herbApi && typeof herbApi.formatIngredientsText === "function") {
      return herbApi.formatIngredientsText(ing);
    }
    return Object.keys(ing || {}).map((k) => {
      if (k === "diff3") return "3× Cores diferentes";
      if (k === "diff4") return "4× Cores diferentes";
      return `${ing[k]}× ${k[0].toUpperCase()}${k.slice(1)}`;
    }).join(" + ") || "Livre";
  }

  function matchesLevelFilter(minLvl, filterVal) {
    if (!filterVal || filterVal === "all") return true;
    const lvl = Number(minLvl) || 1;
    if (filterVal === "9+") return lvl >= 9;
    return String(lvl) === String(filterVal);
  }

  function doPrepareCast(castId, prof, xamaApi, hub) {
    const res = xamaApi.prepareShamanHerbCast(castId, prof, { useBrownWildcard });
    if (!res.ok) {
      hub.playSfx("jam");
      hub.toast(`⚠️ ${hub.esc(res.reason)}`);
      return;
    }
    hub.playSfx("craft_success");
    hub.appendLog(hub.esc(res.summary), "log-hit");
    hub.toast(hub.esc(res.summary));
    hub.refreshAll(prof);
  }

  function renderXamaUI(ctx) {
    const { prof, access, leftEl, rightEl, rightTitleEl, hub } = ctx;
    const hubData = global.LIVRO_ALMA_BANCADAS;
    const xamaApi = getXamaApi();
    const herbApi = getHerbApi();

    if (rightTitleEl) rightTitleEl.textContent = "🍃 Conjurações Herbáceas do Xamã (30)";
    if (!hubData || !xamaApi) {
      leftEl.innerHTML = `<div class="muted-note">Motor do Xamã não carregado.</div>`;
      rightEl.innerHTML = "";
      return;
    }

    const xamaLvl = hubData.getClassLevel(prof, "xama");
    const canBrown = hubData.canUseBrownBranch(prof, false);
    if (!canBrown) useBrownWildcard = false;

    const allCasts = Array.isArray(xamaApi.SHAMAN_HERB_CASTS) ? xamaApi.SHAMAN_HERB_CASTS : [];
    const eligibleIds = new Set((xamaApi.getEligibleShamanCasts(prof) || []).map((c) => c.id));
    const herbsBag = (prof.inventory && prof.inventory.herbs) || {};
    const visibleBranches = (herbApi && typeof herbApi.getVisibleHerbBranches === "function" ? herbApi.getVisibleHerbBranches(prof) : []) || [];

    const tarotCards = Array.isArray(xamaApi.TAROT_CARDS) ? xamaApi.TAROT_CARDS : [];
    const tarotVal = tarotLookupNum !== "" ? Math.max(0, Math.min(22, parseInt(tarotLookupNum, 10) || 0)) : -1;
    const tarotHit = tarotVal >= 0 ? tarotCards.find((c) => Number(c.n) === tarotVal) || null : null;

    const orixas = Array.isArray(xamaApi.ORIXA_POSSESSIONS) ? xamaApi.ORIXA_POSSESSIONS : [];
    const orixaVal = orixaLookupD6 !== "" ? Math.max(1, Math.min(6, parseInt(orixaLookupD6, 10) || 0)) : 0;
    const orixaHit = orixaVal > 0 ? orixas.find((o) => Number(o.d6) === orixaVal) || null : null;

    leftEl.innerHTML = `
      ${hub.renderLockNotice(access)}
      <div class="box-header">
        <span class="mini-label">🍃 Totem &amp; Ritos do Xamã</span>
        <div class="tag-list">
          <span class="badge badge-emerald">Xamã Nv.${xamaLvl}</span>
          <span class="badge badge-ink">${eligibleIds.size}/${allCasts.length} Liberadas</span>
        </div>
      </div>

      ${visibleBranches.length ? `
        <div class="tag-list" style="margin-bottom:0.45rem;">
          ${visibleBranches.map((b) => `
            <span class="tag-chip">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${b.color};border:1px solid #222;"></span>
              ${hub.esc(b.name.replace("Ramo ", ""))}: <strong>${Math.max(0, parseInt(herbsBag[b.id], 10) || 0)}</strong>
            </span>`).join("")}
        </div>` : ""}

      <div class="inline-controls wrap" style="margin-bottom:0.5rem;">
        <button type="button" class="btn btn-ink btn-sm" data-bench-nav="inv">🎒 Bolsa de Ramos</button>
        ${canBrown ? `<label class="check-pill" for="xama-brown-chk"><input type="checkbox" id="xama-brown-chk" ${useBrownWildcard ? "checked" : ""}><span>🌟 Ramo Marrom</span></label>` : ""}
      </div>

      <div class="feature-card" style="border-left-color:var(--arcane); margin-bottom:0.55rem;">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <strong>🃏 Tarô dos 22 Arcanos (Consulta)</strong>
          <input type="number" id="xama-tarot-num" min="0" max="22" value="${hub.esc(tarotLookupNum)}" placeholder="0–22" style="width:68px; text-align:center;">
        </div>
        ${tarotHit ? `
          <div style="font-size:0.79rem; padding:0.3rem 0.45rem; border-radius:6px; background:rgba(90,36,122,0.12); margin-bottom:0.25rem;">
            <strong>#${tarotHit.n} — ${hub.esc(tarotHit.name)}:</strong> ${hub.esc(tarotHit.meaning)}
          </div>` : `<div class="muted-note" style="font-size:0.74rem; margin-bottom:0.2rem;">Puxe a carta ou role fisicamente na mesa e digite o número do Arcano acima.</div>`}
        <details style="margin-top:0.25rem;">
          <summary style="cursor:pointer; font-size:0.76rem; font-weight:600;">Consultar os 22 Arcanos</summary>
          <div style="margin-top:0.35rem; font-size:0.74rem; max-height:190px; overflow-y:auto;">
            ${tarotCards.map((c) => `<div><strong>${c.n}. ${hub.esc(c.name)}:</strong> ${hub.esc(c.meaning)}</div>`).join("")}
          </div>
        </details>
      </div>

      <div class="feature-card" style="border-left-color:var(--gold);">
        <div class="box-header" style="margin-bottom:0.25rem;">
          <strong>✨ Possessão dos Orixás (d6 físico • 1d4h)</strong>
          <input type="number" id="xama-orixa-d6" min="1" max="6" value="${hub.esc(orixaLookupD6)}" placeholder="1–6" style="width:62px; text-align:center;">
        </div>
        ${orixaHit ? `
          <div style="font-size:0.79rem; padding:0.3rem 0.45rem; border-radius:6px; background:rgba(181,131,40,0.16); margin-bottom:0.3rem;">
            <strong>${orixaHit.d6}. ${hub.esc(orixaHit.name)}:</strong> ${hub.esc(orixaHit.effect)}
          </div>` : ""}
        <div style="font-size:0.75rem;">
          ${orixas.map((o) => `<div><strong>${o.d6}. ${hub.esc(o.name)}:</strong> ${hub.esc(o.effect)}</div>`).join("")}
        </div>
      </div>`;

    const chkBr = leftEl.querySelector("#xama-brown-chk");
    if (chkBr) chkBr.onchange = (e) => { useBrownWildcard = e.target.checked; hub.render(prof); };

    const tInp = leftEl.querySelector("#xama-tarot-num");
    if (tInp) {
      tInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        tarotLookupNum = e.target.value;
        hub.render(prof);
        const re = global.document.querySelector("#xama-tarot-num");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const oInp = leftEl.querySelector("#xama-orixa-d6");
    if (oInp) {
      oInp.oninput = (e) => {
        const pos = e.target.selectionStart;
        orixaLookupD6 = e.target.value;
        hub.render(prof);
        const re = global.document.querySelector("#xama-orixa-d6");
        if (re) { re.focus(); try { re.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }

    const q = hubData.norm(searchQuery);
    const listSource = showLockedBlock ? allCasts : allCasts.filter((c) => eligibleIds.has(c.id));
    const filtered = listSource.filter((c) => {
      if (!matchesLevelFilter(c.minLvl, blockLevelFilter)) return false;
      if (q && !hubData.norm(c.name).includes(q)) return false;
      if (onlyReady) {
        if (!eligibleIds.has(c.id)) return false;
        if (!hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard }).ok) return false;
      }
      return true;
    });

    rightEl.innerHTML = `
      <div class="shelf-controls-row">
        <input type="text" id="xama-search-inp" name="xamaHerbSearch" placeholder="🔍 Filtrar conjurações..." value="${hub.esc(searchQuery)}">
        <select id="xama-lvl-sel" name="xamaLevelFilter">
          <option value="all">Todos Níveis</option>
          ${["1", "3", "5", "7", "9+"].map((lv) => `<option value="${lv}" ${blockLevelFilter === lv ? "selected" : ""}>Xamã Nv. ${lv}</option>`).join("")}
        </select>
        <label class="check-pill" for="xama-only-prep"><input type="checkbox" id="xama-only-prep" ${onlyReady ? "checked" : ""}><span>Ramos OK</span></label>
        <label class="check-pill" for="xama-show-locked"><input type="checkbox" id="xama-show-locked" ${showLockedBlock ? "checked" : ""}><span>🔒 Futuras</span></label>
      </div>
      ${filtered.length ? `
        <div style="display:flex; flex-direction:column; gap:0.42rem; max-height:460px; overflow-y:auto;">
          ${filtered.map((c) => {
            const isElig = eligibleIds.has(c.id);
            const stock = hubData.checkHerbStockForRecipe(herbsBag, c.ingredients, prof, { useBrownWildcard });
            const canPrep = isElig && access.ok && stock.ok;
            return `
              <div class="feature-card" style="border-left-color:${!isElig ? "var(--border-strong)" : (stock.ok ? "var(--emerald)" : "var(--gold)")}; opacity:${isElig ? "1" : "0.75"};">
                <div class="box-header" style="margin-bottom:0.15rem;">
                  <strong>${isElig ? "🍃" : "🔒"} ${hub.esc(c.name)} <small class="muted-note">(Xamã Nv.${c.minLvl}+)</small></strong>
                  <button type="button" class="btn btn-sm ${canPrep ? "btn-emerald" : "btn-ink"}" data-xama-prep="${hub.esc(c.id)}" ${!canPrep ? "disabled" : ""}>${isElig ? "🍃 Preparar" : `🔒 Nv.${c.minLvl}`}</button>
                </div>
                <div class="tag-list">
                  <span class="tag-chip">🌿 ${hub.esc(formatHerbs(c.ingredients))}</span>
                </div>
                ${isElig && !stock.ok ? `<div class="muted-note" style="font-size:0.74rem; color:var(--wax); margin-top:0.15rem;">Faltam: ${hub.esc(stock.missing.join(", "))}</div>` : ""}
              </div>`;
          }).join("")}
        </div>` : `<div class="muted-note">Nenhuma Conjuração disponível neste filtro.</div>`}`;

    hub.bindSearchKeepFocus(rightEl, "#xama-search-inp", (v) => { searchQuery = v; }, prof);
    rightEl.querySelector("#xama-lvl-sel").onchange = (e) => { blockLevelFilter = e.target.value; hub.render(prof); };
    rightEl.querySelector("#xama-only-prep").onchange = (e) => { onlyReady = e.target.checked; hub.render(prof); };
    rightEl.querySelector("#xama-show-locked").onchange = (e) => { showLockedBlock = e.target.checked; hub.render(prof); };
    rightEl.querySelectorAll("[data-xama-prep]").forEach((btn) => {
      btn.onclick = () => doPrepareCast(btn.dataset.xamaPrep, prof, xamaApi, hub);
    });
  }

  hubUi.registerRenderer("xama", renderXamaUI);
})(window);
