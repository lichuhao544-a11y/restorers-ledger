/**
 * THE RESTORER'S LEDGER — Isolated Deterministic Screenshot Stager
 *
 * Showcases 3 completely distinct museum art styles + all 4 core signature mechanics across 4 shots:
 *   1. cover     -> Hall VIII #61 Impressionist Dusk Harbor (active play, 4/9 logged, 14s erasure warning)
 *   2. ukiyoe    -> Hall X #76 Edo Woodblock Ukiyo-e + synchronized 2.6× brass Loupe close-up
 *   3. verdict   -> High-contrast Forensic Tribunal Verdict (V. Moretti indicted, 67% match, 3/3 stars + 12 halls bar)
 *   4. celestial -> Hall V #37 Renaissance Celestial Atlas + 365nm UV Lamp fluorescence scan
 *
 * All staging runs with persistEnabled = false on a fresh detached progress object (zero localStorage pollution).
 */

import { PAINTINGS } from './catalog.js';
import { createInitialProgress } from './state.js';

const VALID_SHOTS = new Set(['cover', 'ukiyoe', 'gallery', 'verdict', 'celestial', 'uv']);

function seedDetachedDemoProgress(progress) {
  for (const p of PAINTINGS) {
    if (p.id < 61) {
      progress.starsByPainting[p.id] = p.id % 5 === 0 ? 2 : 3;
    }
  }
  const unlocked = [
    'M01', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07',
    'M13', 'M14', 'M15', 'M16', 'M17', 'M18', 'M19',
    'M21', 'M23', 'M24', 'M25', 'M26', 'M27', 'M28', 'M30', 'M32', 'M34',
  ];
  for (const id of unlocked) progress.medals[id] = true;
}

export function stageShot(shotName, controller, seedOverride) {
  if (!VALID_SHOTS.has(shotName)) return false;

  const { state } = controller;
  state.persistEnabled = false;
  state.progress = createInitialProgress();
  seedDetachedDemoProgress(state.progress);

  if (shotName === 'cover') {
    controller.startPainting(61, 'story', Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 6108);
    state.score = 13250;
    state.streak = 0;
    for (let i = 0; i < 4; i += 1) controller.logSlip(state.slips[i], null);
    state.hintsLeft = 3;
    state.timeLeft = 138;
    state.eraseTimer = 14;
    state.eraseTargetId = state.slips[2].id;
    state.activeTool = null;
    state.loupePinned = null;
    state.view = 'play';
    return true;
  }

  if (shotName === 'ukiyoe') {
    // Hall X #76 Edo Woodblock Ukiyo-e with 2.6× synchronized brass Loupe over vermilion torii / skiff
    controller.startPainting(76, 'story', Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 10044);
    state.score = 18420;
    state.streak = 0;
    for (let i = 0; i < 3; i += 1) controller.logSlip(state.slips[i], 'loupe');
    state.hintsLeft = 2;
    state.timeLeft = 164;
    state.eraseTimer = 26;
    state.eraseTargetId = state.slips[1].id;
    const focusSlip = state.slips.find((s) => !s.found) || state.slips[0];
    state.activeTool = 'loupe';
    state.pointer = { x: focusSlip.x, y: focusSlip.y, inside: true, side: 'forgery' };
    state.loupePinned = { x: focusSlip.x, y: focusSlip.y };
    state.view = 'play';
    return true;
  }

  if (shotName === 'gallery') {
    controller.startPainting(61, 'story', 6108);
    state.score = 14850;
    state.streak = 4;
    state.selectedHallId = 8;
    state.view = 'gallery';
    return true;
  }

  if (shotName === 'verdict') {
    controller.startPainting(61, 'story', Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 6108);
    state.score = 12400;
    for (let i = 0; i < state.slips.length; i += 1) controller.logSlip(state.slips[i], null);
    state.timeLeft = 96;
    state.erasureCount = 0;
    controller.submitAccusation('moretti');
    return true;
  }

  if (shotName === 'celestial') {
    // Hall V #37 Renaissance Celestial Atlas with 365nm UV fluorescence scan on armillary & constellation
    controller.startPainting(37, 'story', Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 5055);
    state.score = 16120;
    state.streak = 0;
    const morettiSlips = state.slips.filter((s) => s.suspectHint === 'moretti');
    const otherSlips = state.slips.filter((s) => s.suspectHint !== 'moretti');
    const picks = [...morettiSlips.slice(0, 2), ...otherSlips.slice(0, 1)].slice(0, 3);
    for (const s of picks) controller.logSlip(s, 'uv');
    state.hintsLeft = 3;
    state.timeLeft = 148;
    state.eraseTimer = 19;
    state.eraseTargetId = picks[1] ? picks[1].id : state.slips[0].id;
    state.activeTool = 'uv';
    state.pointer = { x: 278, y: 204, inside: true, side: 'forgery' };
    state.loupePinned = null;
    state.view = 'play';
    return true;
  }

  if (shotName === 'uv') {
    controller.startPainting(61, 'story', 6108);
    state.score = 14850;
    for (let i = 0; i < 4; i += 1) controller.logSlip(state.slips[i], 'uv');
    state.hintsLeft = 3;
    state.timeLeft = 112;
    state.eraseTimer = 22;
    state.eraseTargetId = state.slips[2].id;
    state.activeTool = 'uv';
    state.pointer = { x: 466, y: 196, inside: true, side: 'forgery' };
    state.loupePinned = { x: 102, y: 158 };
    state.view = 'play';
    return true;
  }

  return false;
}
