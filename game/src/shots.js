/**
 * THE RESTORER'S LEDGER — Isolated Deterministic Screenshot Scene Stager (?shot=cover|gallery|verdict|uv)
 *
 * Validates shot name up front, runs on a fresh detached in-memory progress object with persistence
 * disabled so visiting any ?shot= URL NEVER writes to or pollutes the player's localStorage save.
 */

import { PAINTINGS } from './catalog.js';
import { createInitialProgress } from './state.js';

const VALID_SHOTS = new Set(['cover', 'gallery', 'verdict', 'uv']);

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
  const seed = Number.isFinite(seedOverride) && seedOverride > 0 ? seedOverride : 6108;

  // Isolate screenshot staging completely from browser localStorage
  state.persistEnabled = false;
  state.progress = createInitialProgress();
  seedDetachedDemoProgress(state.progress);

  controller.startPainting(61, 'story', seed);

  if (shotName === 'cover') {
    state.score = 13250;
    state.streak = 0;
    for (let i = 0; i < 4; i += 1) {
      controller.logSlip(state.slips[i], null);
    }
    state.hintsLeft = 3;
    state.timeLeft = 138; // 02:18
    state.eraseTimer = 14; // 00:14 / 00:45
    state.eraseTargetId = state.slips[2].id; // #3 pier crane hook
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
    state.activeTool = 'uv';
    state.pointer = { x: 466, y: 196, inside: true, side: 'forgery' };
    state.loupePinned = { x: 102, y: 158 };
    state.view = 'play';
    return true;
  }

  return false;
}
