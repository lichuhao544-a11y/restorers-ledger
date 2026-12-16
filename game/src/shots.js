/**
 * THE RESTORER'S LEDGER — Deterministic Screenshot Scene Stager (?shot=cover|gallery|verdict|uv)
 *
 * Drives the real game rules and state engine into 4 deterministic inspection frames:
 *   1. cover   -> Painting 61/96, 4 logged slips, 5 differences left, 14s erasure warning active
 *   2. gallery -> 12 Museum Halls overview map with curated progression & 288-star ledger
 *   3. verdict -> All 9 slips of Case #61 verified, V. Moretti indicted with 3/3 mastery stars
 *   4. uv      -> 365nm UV Lamp fluorescence beam + synchronized 2.6× brass Loupe close-up
 */

import { PAINTINGS } from './catalog.js';

function seedDemoMuseumProgress(progress) {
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
  const { state } = controller;
  const seed = Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 6108;

  // Always start from Painting #61 ("Harbor Water Tower at Dusk") with deterministic seed
  controller.startPainting(61, 'story', seed);
  seedDemoMuseumProgress(state.progress);

  if (shotName === 'cover') {
    state.score = 13250;
    state.streak = 0;
    // Log first 4 slips through real game rules so ledger, rings & suspect pips reflect authentic state
    for (let i = 0; i < 4; i += 1) {
      controller.logSlip(state.slips[i], null);
    }
    state.hintsLeft = 3;
    state.timeLeft = 138; // 02:18
    state.eraseTimer = 14; // 00:14 / 00:45 — intense visible countdown pressure
    state.eraseTargetId = state.slips[2].id; // #3 pier crane hook targeted by forger
    state.activeTool = null;
    state.loupePinned = null;
    state.view = 'play';
    return true;
  }

  if (shotName === 'gallery') {
    state.score = 14850;
    state.streak = 4;
    state.selectedHallId = 8;
    state.view = 'gallery';
    return true;
  }

  if (shotName === 'verdict') {
    state.score = 12400;
    for (let i = 0; i < state.slips.length; i += 1) {
      controller.logSlip(state.slips[i], null);
    }
    state.timeLeft = 96;
    state.erasureCount = 0;
    controller.submitAccusation('moretti');
    return true;
  }

  if (shotName === 'uv') {
    state.score = 14850;
    for (let i = 0; i < 4; i += 1) {
      controller.logSlip(state.slips[i], 'uv');
    }
    state.hintsLeft = 3;
    state.timeLeft = 112;
    state.eraseTimer = 22;
    state.eraseTargetId = state.slips[2].id;
    // Aim UV 365nm lamp squarely over lighthouse + crane while pinning 2.6× Loupe on water tank hoops
    state.activeTool = 'uv';
    state.pointer = { x: 466, y: 196, inside: true, side: 'forgery' };
    state.loupePinned = { x: 102, y: 158 };
    state.view = 'play';
    return true;
  }

  return false;
}
