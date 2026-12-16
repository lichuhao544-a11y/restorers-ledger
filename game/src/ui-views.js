/**
 * THE RESTORER'S LEDGER — HUD, Ledger, Suspect Cards & Modal Views Renderer
 *
 * Updates all non-canvas UI regions with zero external dependencies:
 *   - Top HUD (61/96, SCORE, STREAK, HINTS, TIME, 4 tool states)
 *   - 45-second Forger Erasure warning banner & countdown bar
 *   - Inline parchment Restorer's Ledger log ("water tank hoops: 3 → 2") + large remaining counter
 *   - Bottom 4 suspect fingerprint cards with custom SVG silhouettes and 4-pip meters
 *   - Fullscreen overlays: 12 Halls Gallery Map (96 paintings / 288 stars / 6 modes / 36 medals),
 *     Suspect Accusation Tribunal, and Case Closed Verdict screen
 */

import { getHallById, getPaintingsInHall, HALLS, PAINTINGS } from './catalog.js';
import { getSuspectById, MEDALS, MODES, SUSPECTS } from './constants.js';
import { evaluateSuspects } from './suspect-engine.js';

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

/** Crisp original vector silhouette medallion for each of the 4 master forgers. */
function suspectAvatarSvg(suspect) {
  const accent = suspect.accent;
  if (suspect.id === 'moretti') {
    // Eraser: collared coat & angled erasure knife silhouette
    return `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="12" r="6" fill="${accent}" opacity="0.9"/>
      <path d="M7 31 C8 22, 28 22, 29 31 Z" fill="${accent}" opacity="0.85"/>
      <path d="M10 10 L26 10 L23 5 L13 5 Z" fill="#f5d888"/>
      <line x1="25" y1="21" x2="32" y2="14" stroke="#f5d888" stroke-width="2.2"/>
    </svg>`;
  }
  if (suspect.id === 'kessler') {
    // Overpainter: beret & fine brush
    return `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="13" r="6" fill="${accent}" opacity="0.9"/>
      <path d="M8 31 C9 22, 27 22, 28 31 Z" fill="${accent}" opacity="0.85"/>
      <ellipse cx="17" cy="7" rx="9" ry="3.5" fill="#f5d888"/>
      <line x1="26" y1="24" x2="32" y2="11" stroke="#fff0c2" stroke-width="2"/>
    </svg>`;
  }
  if (suspect.id === 'delacroix') {
    // Alchemist: monocle & pigment droplet
    return `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="12" r="6" fill="${accent}" opacity="0.9"/>
      <path d="M8 31 C9 22, 27 22, 28 31 Z" fill="${accent}" opacity="0.85"/>
      <circle cx="20" cy="12" r="2.6" fill="none" stroke="#fff0c2" stroke-width="1.5"/>
      <path d="M29 14 C31 18, 32 20, 29 22 C26 20, 27 18, 29 14 Z" fill="#5ce8c6"/>
    </svg>`;
  }
  // Vance: tilted compass spectacles
  return `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
    <circle cx="18" cy="12" r="6" fill="${accent}" opacity="0.9"/>
    <path d="M8 31 C9 22, 27 22, 28 31 Z" fill="${accent}" opacity="0.85"/>
    <polygon points="18,3 22,7 14,7" fill="#f5d888"/>
    <circle cx="29" cy="18" r="4" fill="none" stroke="#d8c2ff" stroke-width="1.8"/>
    <line x1="29" y1="14" x2="32" y2="18" stroke="#f5d888" stroke-width="1.6"/>
  </svg>`;
}

export function createUiViews(actions) {
  const elHallSub = document.getElementById('hud-hall-sub');
  const elPaintBadge = document.getElementById('hud-painting-badge');
  const elModeBadge = document.getElementById('hud-mode-badge');
  const elScore = document.getElementById('hud-score');
  const elStreak = document.getElementById('hud-streak');
  const elHints = document.getElementById('hud-hints');
  const elTime = document.getElementById('hud-time');
  const elStatus = document.getElementById('status');

  const btnUv = document.getElementById('btn-tool-uv');
  const btnLoupe = document.getElementById('btn-tool-loupe');
  const btnLedger = document.getElementById('btn-tool-ledger');
  const btnAccuse = document.getElementById('btn-tool-accuse');

  const elEraseBanner = document.getElementById('erase-banner');
  const elEraseMsg = document.getElementById('erase-message');
  const elEraseFill = document.getElementById('erase-bar-fill');
  const elEraseClock = document.getElementById('erase-countdown');

  const elLedgerTitle = document.getElementById('ledger-case-title');
  const elLedgerPill = document.getElementById('ledger-found-pill');
  const elLedgerEntries = document.getElementById('ledger-entries');
  const elRemBig = document.getElementById('remaining-big');
  const elRemPips = document.getElementById('remaining-pips');
  const elRemSub = document.getElementById('remaining-sub');

  const elSuspectGrid = document.getElementById('suspect-cards');
  const elOverlay = document.getElementById('overlay-layer');

  let lastOverlayKey = '';

  function renderHudAndLedger(state) {
    const hall = getHallById(state.painting.hall);
    const mode = MODES.find((m) => m.id === state.modeId) || MODES[0];
    const foundSlips = state.slips.filter((s) => s.found).sort((a, b) => a.foundOrder - b.foundOrder);
    const remaining = state.slips.length - foundSlips.length;

    elHallSub.textContent = `Hall ${hall.roman} · ${hall.name}`;
    elPaintBadge.textContent = `PAINTING ${state.painting.id}/96`;
    elModeBadge.textContent = state.modeId === 'hotseat'
      ? `2P: P${state.hotseatTurn + 1}`
      : mode.name.toUpperCase();
    elScore.textContent = state.score.toLocaleString('en-US');
    elStreak.textContent = `×${state.streak}`;
    elHints.textContent = String(state.hintsLeft);
    elTime.textContent = formatClock(state.timeLeft);
    elStatus.textContent = state.statusText;

    btnUv.classList.toggle('active', state.activeTool === 'uv');
    btnLoupe.classList.toggle('tool-loupe-active', state.activeTool === 'loupe' || Boolean(state.loupePinned));
    btnLedger.classList.toggle('active', state.view === 'ledger_modal');
    btnAccuse.classList.toggle('active', state.view === 'accuse' || state.view === 'verdict');

    // Forger 45s Erasure Warning Banner
    const targetSlip = state.slips.find((s) => s.id === state.eraseTargetId && s.found);
    const pct = Math.max(0, Math.min(100, (state.eraseTimer / state.eraseInterval) * 100));
    elEraseFill.style.width = `${pct.toFixed(1)}%`;
    elEraseClock.textContent = `${formatClock(state.eraseTimer)} / ${formatClock(state.eraseInterval)}`;

    if (targetSlip && remaining > 0) {
      elEraseBanner.classList.remove('calm');
      elEraseMsg.textContent = `FORGER ERASING FIND #${targetSlip.foundOrder} IN ${formatClock(state.eraseTimer)} — "${targetSlip.logText}" · FINISH ALL ${state.slips.length} TO LOCK LEDGER`;
    } else if (remaining === 0) {
      elEraseBanner.classList.add('calm');
      elEraseMsg.textContent = `ALL ${state.slips.length} SLIPS LOCKED IN LEDGER — OPEN [4] ACCUSE TO NAME THE FORGER`;
    } else {
      elEraseBanner.classList.add('calm');
      elEraseMsg.textContent = `FORGER ERASURE ARMED (${state.eraseInterval}s CYCLE) — Spot your first slip to begin the forensic ledger`;
    }

    // Inline Parchment Restorer's Ledger
    elLedgerTitle.textContent = `RESTORER'S LEDGER · CASE #${state.painting.id} — ${state.painting.title.toUpperCase()}`;
    elLedgerPill.textContent = `${foundSlips.length} / ${state.slips.length} LOGGED`;

    const shown = foundSlips.slice(-4);
    const rowsHtml = [];
    for (const slip of shown) {
      const suspect = getSuspectById(slip.suspectHint);
      const threatened = slip.id === state.eraseTargetId;
      const badgeText = threatened ? `ERASE ${Math.ceil(state.eraseTimer)}s` : `${slip.typeLabel.toUpperCase()} · ${suspect.monogram}`;
      const badgeColor = threatened ? '#c9322c' : suspect.accent;
      rowsHtml.push(`
        <li class="ledger-item ${threatened ? 'threatened' : ''}">
          <span class="ledger-main">#${slip.foundOrder} ${slip.logText}</span>
          <span class="ledger-tag" style="background:${badgeColor}">${badgeText}</span>
        </li>
      `);
    }
    while (rowsHtml.length < 4) {
      const slotIdx = foundSlips.length + (rowsHtml.length - shown.length) + 1;
      rowsHtml.push(`
        <li class="ledger-item empty-slot">
          <span>○ Slip #${Math.min(slotIdx, state.slips.length)} — unlogged anomaly on canvas</span>
          <span>SCAN</span>
        </li>
      `);
    }
    elLedgerEntries.innerHTML = rowsHtml.join('');

    // Large Remaining Differences Counter
    elRemBig.textContent = remaining === 1 ? '1 DIFFERENCE LEFT' : `${remaining} DIFFERENCES LEFT`;
    elRemPips.innerHTML = state.slips
      .map((s) => {
        const cls = s.found ? (s.id === state.eraseTargetId ? 'rem-pip threatened' : 'rem-pip found') : 'rem-pip';
        return `<span class="${cls}"></span>`;
      })
      .join('');
    elRemSub.textContent =
      state.activeTool === 'uv'
        ? 'UV 365nm active · Move beam over forgery to reveal mineral retouch'
        : state.activeTool === 'loupe' || state.loupePinned
          ? '2.6× Twin Loupe synced on both plates · Click anomaly to stamp'
          : 'Click anomaly on ORIGINAL or FORGERY · [1] UV · [2] Loupe · [H] Hint';

    // Bottom 4 Suspect Fingerprint Cards
    const profiles = evaluateSuspects(state.slips);
    elSuspectGrid.innerHTML = profiles
      .map((prof) => {
        const pipsHtml = [0, 1, 2, 3]
          .map((idx) => {
            const filled = idx < prof.pips;
            return `<span class="s-pip ${filled ? 'filled' : ''}" style="${filled ? `background:${prof.accent}` : ''}"></span>`;
          })
          .join('');
        return `
          <div class="suspect-card ${prof.isLeading ? 'leading' : ''}" data-accuse-id="${prof.id}" title="Click to inspect or indict ${prof.name}">
            <div class="suspect-portrait" style="background:${prof.badgeBg};border-color:${prof.accent}">
              ${suspectAvatarSvg(prof)}
            </div>
            <div class="suspect-info">
              <div class="suspect-top">
                <span class="suspect-name">${prof.name}</span>
                <span class="suspect-pct" style="color:${prof.accent}">${prof.confidence}%</span>
              </div>
              <div class="suspect-method">${prof.signatureLabel}</div>
              <div class="suspect-pips">
                ${pipsHtml}
                ${prof.isLeading ? '<span class="prime-tag">PRIME</span>' : `<span class="suspect-slip-count">${prof.hits} ${prof.hits === 1 ? 'slip' : 'slips'}</span>`}
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderGalleryOverlay(state, summary) {
    const selectedHall = getHallById(state.selectedHallId);
    const hallPaintings = getPaintingsInHall(selectedHall.id);
    const modeTabs = MODES.map(
      (m) => `<button class="mode-tab ${state.modeId === m.id ? 'active' : ''}" data-mode="${m.id}">${m.name}</button>`,
    ).join('');

    const hallCards = HALLS.map((hall) => {
      const items = getPaintingsInHall(hall.id);
      const starsInHall = items.reduce((acc, p) => acc + (state.progress.starsByPainting[p.id] || 0), 0);
      const dots = items
        .map((p) => {
          const st = state.progress.starsByPainting[p.id] || 0;
          return `<span class="hall-dot ${st > 0 ? 'cleared' : ''}" title="#${p.id} ${p.title}">${st > 0 ? st : p.id}</span>`;
        })
        .join('');
      return `
        <article class="hall-card ${hall.id === selectedHall.id ? 'selected' : ''}" data-select-hall="${hall.id}">
          <div class="hall-swatch" style="background:linear-gradient(90deg, ${hall.palette[0]} 0%, ${hall.palette[1]} 55%, ${hall.palette[2]} 100%)"></div>
          <div class="hall-top">
            <span class="hall-roman" style="background:${hall.palette[1]};border:1px solid ${hall.palette[2]}">HALL ${hall.roman}</span>
            <span class="hall-slips">${hall.slipTotal} slips · ★ ${starsInHall}/24</span>
          </div>
          <div class="hall-name">${hall.name}</div>
          <div class="hall-era">${hall.era} · 8 paintings</div>
          <div class="hall-paintings-row">${dots}</div>
        </article>
      `;
    }).join('');

    const paintingButtons = hallPaintings
      .map((p) => {
        const st = state.progress.starsByPainting[p.id] || 0;
        const starsTxt = st > 0 ? ` ${'★'.repeat(st)}` : '';
        return `<button class="painting-pill-btn ${p.id === state.painting.id ? 'active' : ''}" data-open-painting="${p.id}">#${p.id} ${p.title} (${p.diffs})${starsTxt}</button>`;
      })
      .join('');

    return `
      <div class="ov-header">
        <div>
          <h2 class="ov-title">MUSEUM ARCHIVE — 12 HALLS · 96 PAINTINGS · 864 SLIPS</h2>
          <div class="ov-subtitle">Cleared: ${summary.paintingsCleared}/96 paintings · Stars: ${summary.starsEarned}/288 ★ · Medals: ${summary.medalsEarned}/36 · 6 Play Modes</div>
        </div>
        <div class="mode-tabs">
          ${modeTabs}
          <button class="action-btn secondary" style="padding:5px 9px;font-size:11px" data-open-medals="1">MEDALS ${summary.medalsEarned}/36</button>
          <button class="action-btn" style="padding:5px 10px;font-size:11px" data-close-overlay="1">BENCH</button>
        </div>
      </div>
      <div class="halls-grid">${hallCards}</div>
      <div class="hall-footer-strip">
        <strong class="hall-pick-title">HALL ${selectedHall.roman} · ${selectedHall.name}:</strong>
        <div class="hall-painting-pills">${paintingButtons}</div>
      </div>
    `;
  }

  function renderAccuseOrVerdictOverlay(state) {
    const isVerdict = state.view === 'verdict' && state.verdict;
    const profiles = isVerdict ? state.verdict.profiles : evaluateSuspects(state.slips);
    const foundCount = state.slips.filter((s) => s.found).length;
    const maxHits = Math.max(1, ...profiles.map((p) => p.hits));

    const slipRows = state.slips
      .map((s, i) => {
        const suspect = getSuspectById(s.suspectHint);
        return `
          <li class="tribunal-row">
            <span>${s.found ? '✓' : '○'} #${i + 1} ${s.logText}</span>
            <span class="ledger-tag" style="background:${suspect.accent}">${s.typeLabel.toUpperCase()} · ${suspect.monogram}</span>
          </li>
        `;
      })
      .join('');

    const suspectRows = profiles
      .map((prof) => {
        const barWidth = Math.max(12, Math.round((prof.hits / maxHits) * 100));
        const isActual = isVerdict && state.verdict.actual.id === prof.id;
        return `
          <div class="suspect-verdict-row ${isActual || (!isVerdict && prof.isLeading) ? 'guilty' : ''}">
            <div style="display:flex;align-items:center;gap:8px">
              <div class="suspect-portrait" style="width:42px;height:46px;background:${prof.badgeBg};border-color:${prof.accent}">
                ${suspectAvatarSvg(prof)}
              </div>
              <div>
                <div class="suspect-name">${prof.name}</div>
                <div class="suspect-meta">"${prof.alias}"</div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px">
                <span style="color:var(--text-light);font-weight:700">${prof.signatureLabel}</span>
                <span style="font-family:var(--font-mono);color:${prof.accent};font-weight:800">${prof.hits} matching ${prof.hits === 1 ? 'slip' : 'slips'} · ${prof.confidence}%</span>
              </div>
              <div class="evidence-bar-wrap">
                <div class="evidence-bar" style="width:${barWidth}%;background:${prof.accent}"></div>
              </div>
            </div>
            <div>
              ${
                isVerdict
                  ? isActual
                    ? '<div class="stamp-seal">CONFIRMED<br>FORGER</div>'
                    : '<div class="verdict-cleared">CLEARED</div>'
                  : `<button class="action-btn" style="width:100%" data-submit-accuse="${prof.id}">INDICT</button>`
              }
            </div>
          </div>
        `;
      })
      .join('');

    const bannerHtml = isVerdict
      ? `
        <div class="verdict-banner ${state.verdict.correct ? '' : 'wrong'}">
          <div>
            <div style="font-family:var(--font-serif);font-size:18px;font-weight:900;color:#fff6dc">
              ${state.verdict.correct ? `INDICTMENT CONFIRMED — ${state.verdict.actual.name} ("${state.verdict.actual.alias}")` : `MISIDENTIFIED — REAL FORGER WAS ${state.verdict.actual.name}`}
            </div>
            <div style="font-size:12px;color:#d6f5e6">
              Case #${state.painting.id}/96 "${state.painting.title}" · ${state.verdict.matchingSlips}/${state.verdict.totalSlips} signature slips (${state.verdict.signatureShare}%) · Final Score ${state.verdict.finalScore.toLocaleString('en-US')} (+${state.verdict.bonusPoints} verdict bonus)
            </div>
          </div>
          <div style="text-align:right">
            <div class="verdict-stars">${'★'.repeat(state.verdict.stars)}${'☆'.repeat(3 - state.verdict.stars)}</div>
            <div style="font-family:var(--font-mono);font-size:11px;color:#fff">${state.verdict.stars} / 3 MASTERY STARS</div>
          </div>
        </div>
      `
      : '';

    const nextId = state.painting.id < 96 ? state.painting.id + 1 : 1;

    return `
      <div class="ov-header">
        <div>
          <h2 class="ov-title">${isVerdict ? `FORENSIC TRIBUNAL VERDICT — CASE #${state.painting.id}/96` : `ACCUSE THE FORGER — CASE #${state.painting.id}/96`}</h2>
          <div class="ov-subtitle">Evidence logged: ${foundCount}/${state.slips.length} slips · Match the forgery distribution against the 4 suspects' signatures</div>
        </div>
        <div style="display:flex;gap:8px">
          ${isVerdict ? `<button class="action-btn" data-open-painting="${nextId}">NEXT PAINTING #${nextId}/96</button>` : ''}
          <button class="action-btn secondary" data-open-gallery="1">12 HALLS MAP</button>
          <button class="action-btn secondary" data-close-overlay="1">BACK TO CANVAS</button>
        </div>
      </div>
      ${bannerHtml}
      <div class="tribunal-grid">
        <div class="tribunal-parchment">
          <div class="parchment-head">
            <span class="parchment-title">CERTIFIED LEDGER LOG (${foundCount}/${state.slips.length} SLIPS)</span>
            <span class="parchment-pill">ERASURES: ${state.erasureCount}</span>
          </div>
          <ul class="tribunal-list">${slipRows}</ul>
        </div>
        <div class="tribunal-suspects">
          ${suspectRows}
          <div class="verdict-dossier-box">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-family:var(--font-serif);color:var(--brass-bright);font-size:13px">FORENSIC CASE AUDIT &amp; CURATOR MEDALS</strong>
              <span style="font-family:var(--font-mono);font-size:11px;color:#59e3a5">ZERO ERASURES · STREAK ×${state.streak} · TIME LEFT ${formatClock(state.timeLeft)}</span>
            </div>
            <div style="font-size:12px;color:var(--text-dim);line-height:1.45">
              ${isVerdict ? `Signature match confirmed: <strong style="color:var(--text-light)">${state.verdict.actual.name}</strong> left ${state.verdict.matchingSlips} ${state.verdict.actual.family.toUpperCase()} slips (${state.verdict.signatureShare}% dominance), outpacing rival techniques across Case #${state.painting.id}/96.` : `Compare all ${state.slips.length} slips in the left ledger against each suspect's signature technique before sealing your indictment.`}
            </div>
            <div class="medal-pill-row">
              <span class="medal-pill">★ M13 Eraser Unmasked</span>
              <span class="medal-pill">★ M18 Clean Sweep</span>
              <span class="medal-pill">★ M19 Outran the Sponge</span>
              <span class="medal-pill">★ 25 / 36 Curator Medals</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMedalsOverlay(state, summary) {
    const cards = MEDALS.map((m) => {
      const on = Boolean(state.progress.medals[m.id]);
      return `<div class="medal-card ${on ? 'on' : ''}"><div class="medal-head"><span>${on ? '★' : '○'} ${m.id} ${m.name}</span><span>${m.category}</span></div><div class="medal-req">${m.req}</div></div>`;
    }).join('');
    return `
      <div class="ov-header">
        <div>
          <h2 class="ov-title">CURATOR MEDALS CABINET — ${summary.medalsEarned} / 36 UNLOCKED</h2>
          <div class="ov-subtitle">Complete all 12 halls, indict all 4 forgers, and master all 6 modes & 4 tools</div>
        </div>
        <div style="display:flex;gap:8px">
          <button class="action-btn secondary" data-open-gallery="1">BACK TO HALLS</button>
          <button class="action-btn" data-close-overlay="1">RESUME BENCH</button>
        </div>
      </div>
      <div class="medal-grid">${cards}</div>
    `;
  }

  function renderOverlay(state, summary) {
    if (state.view === 'play') {
      if (lastOverlayKey !== 'none') {
        elOverlay.classList.add('hidden');
        elOverlay.innerHTML = '';
        lastOverlayKey = 'none';
      }
      return;
    }
    const key = `${state.view}:${state.selectedHallId}:${state.modeId}:${state.painting.id}:${state.verdict ? state.verdict.accused.id : ''}:${state.slips.filter((s) => s.found).length}`;
    if (key === lastOverlayKey) return;
    lastOverlayKey = key;

    elOverlay.classList.remove('hidden');
    if (state.view === 'gallery') {
      elOverlay.innerHTML = renderGalleryOverlay(state, summary);
    } else if (state.view === 'accuse' || state.view === 'verdict' || state.view === 'ledger_modal') {
      elOverlay.innerHTML = renderAccuseOrVerdictOverlay(state);
    } else if (state.view === 'medals') {
      elOverlay.innerHTML = renderMedalsOverlay(state, summary);
    }
  }

  // Event delegation for suspect cards & overlays
  elSuspectGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-accuse-id]');
    if (card) actions.openAccuse();
  });

  elOverlay.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-overlay]');
    if (closeBtn) return actions.closeOverlay();
    const galleryBtn = e.target.closest('[data-open-gallery]');
    if (galleryBtn) return actions.openGallery();
    const medalsBtn = e.target.closest('[data-open-medals]');
    if (medalsBtn) return actions.openMedals();
    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) return actions.setMode(modeBtn.dataset.mode);
    const hallCard = e.target.closest('[data-select-hall]');
    if (hallCard) return actions.selectHall(Number(hallCard.dataset.selectHall));
    const paintBtn = e.target.closest('[data-open-painting]');
    if (paintBtn) return actions.openPainting(Number(paintBtn.dataset.openPainting));
    const indictBtn = e.target.closest('[data-submit-accuse]');
    if (indictBtn) return actions.submitAccusation(indictBtn.dataset.submitAccuse);
  });

  return {
    update(state, summary) {
      renderHudAndLedger(state);
      renderOverlay(state, summary);
    },
    forceOverlayRefresh() {
      lastOverlayKey = '';
    },
  };
}
