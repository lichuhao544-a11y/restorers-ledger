/**
 * THE RESTORER'S LEDGER — Core Game State, 45s Forger Eraser, Stars & 36 Medals Tracker
 *
 * Manages:
 *   - 6 gameplay modes (Story, Timed, Endless, Daily Seed, Expert, 2P Hotseat)
 *   - 45-second Forger Erasure countdown targeting a logged slip (with warning banner)
 *   - 4 restoration tools (UV Lamp, 2.6× Loupe, Forensic Ledger overlay, Accuse Desk)
 *   - Persistent progress across 96 paintings, 288 stars, 36 medals, and 12 forgery types
 */

import { CATALOG_TOTAL_SLIPS, getPaintingById, PAINTINGS } from './catalog.js';
import { MEDALS, MODES, SCALE_METRICS } from './constants.js';
import { getDailySeedInfo } from './rng.js';
import { buildSceneForPainting } from './scene-builder.js';
import { buildVerdictBreakdown, evaluateSuspects } from './suspect-engine.js';

const STORAGE_KEY = 'restorers_ledger_save_v1';

export function createInitialProgress() {
  return {
    starsByPainting: {},
    medals: {},
    totalSlipsLogged: 0,
    typesLogged: {},
    indictmentsBySuspect: { moretti: 0, kessler: 0, delacroix: 0, vance: 0 },
    noHintClears: 0,
    uvFinds: 0,
    loupeFinds: 0,
    bestStreak: 0,
    endlessRun: 0,
  };
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    return { ...createInitialProgress(), ...JSON.parse(raw) };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Offline sandbox without localStorage remains fully playable
  }
}

export function createGameState(audio) {
  const progress = loadProgress();
  const state = {
    view: 'play', // 'play' | 'gallery' | 'accuse' | 'verdict' | 'medals' | 'ledger_modal'
    modeId: 'story',
    painting: getPaintingById(61),
    scene: null,
    slips: [],
    score: 0,
    streak: 0,
    hintsLeft: 3,
    timeLeft: 240,
    elapsed: 0,
    misclicks: 0,
    erasureCount: 0,
    eraseInterval: SCALE_METRICS.eraseIntervalSec,
    eraseTimer: SCALE_METRICS.eraseIntervalSec,
    eraseTargetId: null,
    erasedBannerFlash: 0,
    activeTool: null, // 'uv' | 'loupe' | null
    pointer: { x: 278, y: 208, inside: false, side: 'forgery' },
    activeHintSlipId: null,
    hintFlashTimer: 0,
    particles: [],
    wrongClicks: [],
    verdict: null,
    hotseatTurn: 0, // 0 = Restorer A, 1 = Restorer B
    hotseatScores: [0, 0],
    selectedHallId: 8,
    statusText: 'Inspect ORIGINAL vs FORGERY and click any anomaly to log it into the ledger.',
    progress,
  };

  function getModeConfig() {
    return MODES.find((m) => m.id === state.modeId) || MODES[0];
  }

  function pickEraseTarget() {
    const logged = state.slips.filter((s) => s.found);
    if (logged.length === 0) {
      state.eraseTargetId = null;
      return;
    }
    if (state.eraseTargetId && logged.some((s) => s.id === state.eraseTargetId)) return;
    // Target the most vulnerable older entry so tension stays readable
    const sorted = logged.slice().sort((a, b) => a.foundOrder - b.foundOrder);
    state.eraseTargetId = sorted[Math.min(2, sorted.length - 1)].id;
  }

  function unlockMedal(id) {
    if (!state.progress.medals[id]) {
      state.progress.medals[id] = true;
    }
  }

  function evaluateMedals(verdict) {
    const p = state.progress;
    if (p.totalSlipsLogged >= 1) unlockMedal('M17');
    if (p.totalSlipsLogged >= 100) unlockMedal('M27');
    if (Object.keys(p.typesLogged).length >= 12) unlockMedal('M26');
    if (p.bestStreak >= 5) unlockMedal('M21');
    if (p.bestStreak >= 10) unlockMedal('M22');
    if (p.uvFinds >= 15) unlockMedal('M23');
    if (p.loupeFinds >= 15) unlockMedal('M24');
    if (p.noHintClears >= 5) unlockMedal('M25');
    if (p.indictmentsBySuspect.moretti >= 5) unlockMedal('M13');
    if (p.indictmentsBySuspect.kessler >= 5) unlockMedal('M14');
    if (p.indictmentsBySuspect.delacroix >= 5) unlockMedal('M15');
    if (p.indictmentsBySuspect.vance >= 5) unlockMedal('M16');

    const clearedCount = Object.keys(p.starsByPainting).length;
    const totalStars = Object.values(p.starsByPainting).reduce((a, b) => a + b, 0);
    if (clearedCount >= 48) unlockMedal('M28');
    if (clearedCount >= 96) unlockMedal('M29');
    if (totalStars >= 144) unlockMedal('M30');
    if (totalStars >= 288) unlockMedal('M31');

    for (let h = 1; h <= 12; h += 1) {
      const hallPaintings = PAINTINGS.filter((item) => item.hall === h);
      if (hallPaintings.every((item) => (p.starsByPainting[item.id] || 0) >= 1)) {
        unlockMedal(`M${String(h).padStart(2, '0')}`);
      }
    }

    if (verdict) {
      if (state.misclicks === 0) unlockMedal('M18');
      if (state.erasureCount === 0) unlockMedal('M19');
      if (state.modeId === 'timed' && state.timeLeft >= 45) unlockMedal('M32');
      if (state.modeId === 'endless' && p.endlessRun >= 5) unlockMedal('M33');
      if (state.modeId === 'daily' && verdict.stars === 3) unlockMedal('M34');
      if (state.modeId === 'expert' && verdict.correct) unlockMedal('M35');
      if (state.modeId === 'hotseat') unlockMedal('M36');
    }
    saveProgress(p);
  }

  function startPainting(paintingId, modeId = state.modeId, customSeed = null) {
    state.modeId = modeId;
    const mode = getModeConfig();
    let targetId = paintingId;
    if (modeId === 'daily' && !paintingId) {
      targetId = getDailySeedInfo().paintingId;
    }
    const painting = getPaintingById(targetId || 61);
    const effectivePainting = customSeed ? { ...painting, seed: customSeed } : painting;
    const scene = buildSceneForPainting(effectivePainting);

    state.painting = effectivePainting;
    state.selectedHallId = effectivePainting.hall;
    state.scene = scene;
    state.slips = scene.slips.map((s) => ({ ...s, found: false, foundOrder: 0, erasedCount: 0 }));
    state.view = 'play';
    state.hintsLeft = mode.hints;
    state.timeLeft = mode.timerSec;
    state.elapsed = 0;
    state.misclicks = 0;
    state.erasureCount = 0;
    state.eraseInterval = mode.eraseSec;
    state.eraseTimer = mode.eraseSec;
    state.eraseTargetId = null;
    state.erasedBannerFlash = 0;
    state.activeHintSlipId = null;
    state.hintFlashTimer = 0;
    state.particles = [];
    state.wrongClicks = [];
    state.verdict = null;
    if (modeId !== 'endless') {
      state.score = 0;
      state.streak = 0;
    }
    state.hotseatTurn = 0;
    state.hotseatScores = [0, 0];
    state.statusText = `Case #${effectivePainting.id}/96 "${effectivePainting.title}" opened — ${state.slips.length} forgery slips to log.`;
  }

  function spawnSparkles(x, y, color = '#f3d27a') {
    for (let i = 0; i < 16; i += 1) {
      const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
      const spd = 38 + Math.random() * 88;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.72,
        maxLife: 0.72,
        color,
        size: 2.5 + Math.random() * 2.5,
      });
    }
  }

  function logSlip(slip, viaTool = state.activeTool) {
    if (slip.found) return false;
    const foundCount = state.slips.filter((s) => s.found).length;
    slip.found = true;
    slip.foundOrder = foundCount + 1;
    state.streak += 1;
    state.progress.bestStreak = Math.max(state.progress.bestStreak, state.streak);
    const modeMult = state.modeId === 'expert' ? 2 : 1;
    const pts = (250 + state.streak * 60) * modeMult;
    state.score += pts;
    if (state.modeId === 'hotseat') {
      state.hotseatScores[state.hotseatTurn] += pts;
      state.hotseatTurn = 1 - state.hotseatTurn;
    }
    state.progress.totalSlipsLogged += 1;
    state.progress.typesLogged[slip.type] = (state.progress.typesLogged[slip.type] || 0) + 1;
    if (viaTool === 'uv') state.progress.uvFinds += 1;
    if (viaTool === 'loupe') state.progress.loupeFinds += 1;
    if (state.activeHintSlipId === slip.id) {
      state.activeHintSlipId = null;
      state.hintFlashTimer = 0;
    }
    spawnSparkles(slip.x, slip.y, '#f3d27a');
    audio.playFind(state.streak);

    const remaining = state.slips.filter((s) => !s.found).length;
    if (remaining === 0) {
      if (state.eraseTimer < 5 && state.erasureCount === 0) unlockMedal('M20');
      state.view = 'accuse';
      state.statusText = `All ${state.slips.length} slips logged! Compare the suspect signatures and indict the forger.`;
    } else {
      pickEraseTarget();
      state.statusText = `Logged #${slip.foundOrder}: ${slip.logText} (${remaining} differences left).`;
    }
    evaluateMedals(null);
    return true;
  }

  function handleCanvasClick(x, y) {
    if (state.view !== 'play') return;
    let best = null;
    let bestDist = Infinity;
    for (const slip of state.slips) {
      if (slip.found) continue;
      const dist = Math.hypot(x - slip.x, y - slip.y);
      const hitRadius = Math.max(26, slip.r + 8);
      if (dist <= hitRadius && dist < bestDist) {
        best = slip;
        bestDist = dist;
      }
    }
    if (best) {
      logSlip(best);
    } else {
      state.misclicks += 1;
      state.streak = 0;
      const penaltySec = state.modeId === 'expert' ? 10 : 5;
      state.timeLeft = Math.max(0, state.timeLeft - penaltySec);
      state.wrongClicks.push({ x, y, life: 0.75 });
      if (state.modeId === 'hotseat') state.hotseatTurn = 1 - state.hotseatTurn;
      audio.playMiss();
      state.statusText = `False stroke! -${penaltySec}s clock penalty and streak reset.`;
    }
  }

  function useHint() {
    if (state.view !== 'play' || state.hintsLeft <= 0) return false;
    const unfound = state.slips.filter((s) => !s.found);
    if (unfound.length === 0) return false;
    state.hintsLeft -= 1;
    state.activeHintSlipId = unfound[0].id;
    state.hintFlashTimer = 6.5;
    audio.playTool(true);
    state.statusText = `Conservator Hint: examine ${unfound[0].regionLabel} (${state.hintsLeft} hints left).`;
    return true;
  }

  function submitAccusation(suspectId) {
    const breakdown = buildVerdictBreakdown(state.painting, state.slips, suspectId);
    const stars = 1 + (state.erasureCount === 0 && state.timeLeft > 0 ? 1 : 0) + (breakdown.correct ? 1 : 0);
    state.score += breakdown.bonusPoints + Math.round(state.timeLeft * 5);

    const prevStars = state.progress.starsByPainting[state.painting.id] || 0;
    state.progress.starsByPainting[state.painting.id] = Math.max(prevStars, stars);
    if (breakdown.correct) {
      state.progress.indictmentsBySuspect[breakdown.actual.id] += 1;
    }
    if (state.hintsLeft === getModeConfig().hints) {
      state.progress.noHintClears += 1;
    }
    if (state.modeId === 'endless') {
      state.progress.endlessRun = breakdown.correct ? state.progress.endlessRun + 1 : 0;
    }

    state.verdict = { ...breakdown, stars, finalScore: state.score, timeRemaining: Math.round(state.timeLeft) };
    state.view = 'verdict';
    audio.playVerdict(breakdown.correct);
    evaluateMedals(state.verdict);
    state.statusText = breakdown.correct
      ? `Indictment confirmed: ${breakdown.actual.name} (${stars}/3 stars)!`
      : `Wrong indictment — real forger was ${breakdown.actual.name} (${stars}/3 stars).`;
  }

  function step(dt) {
    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.wrongClicks.length - 1; i >= 0; i -= 1) {
      state.wrongClicks[i].life -= dt;
      if (state.wrongClicks[i].life <= 0) state.wrongClicks.splice(i, 1);
    }
    if (state.hintFlashTimer > 0) {
      state.hintFlashTimer = Math.max(0, state.hintFlashTimer - dt);
      if (state.hintFlashTimer === 0) state.activeHintSlipId = null;
    }
    if (state.erasedBannerFlash > 0) {
      state.erasedBannerFlash = Math.max(0, state.erasedBannerFlash - dt);
    }
    if (state.view !== 'play') return;

    state.elapsed += dt;
    state.timeLeft = Math.max(0, state.timeLeft - dt);

    const logged = state.slips.filter((s) => s.found);
    if (logged.length > 0 && logged.length < state.slips.length) {
      pickEraseTarget();
      const prevCeil = Math.ceil(state.eraseTimer);
      state.eraseTimer -= dt;
      const currCeil = Math.ceil(state.eraseTimer);
      if (currCeil <= 5 && currCeil > 0 && currCeil < prevCeil) {
        audio.playEraseWarning();
      }
      if (state.eraseTimer <= 0) {
        const victim = state.slips.find((s) => s.id === state.eraseTargetId && s.found) || logged[0];
        if (victim) {
          victim.found = false;
          victim.foundOrder = 0;
          victim.erasedCount += 1;
          state.erasureCount += 1;
          state.streak = 0;
          state.erasedBannerFlash = 3.0;
          audio.playErased();
          state.statusText = `FORGER ERASED "${victim.logText}"! Re-verify the canvas before the next 45s sweep.`;
        }
        state.eraseTimer = state.eraseInterval;
        state.eraseTargetId = null;
        pickEraseTarget();
      }
    }
  }

  function getSummaryStats() {
    const starsEarned = Object.values(state.progress.starsByPainting).reduce((a, b) => a + b, 0);
    const medalsEarned = Object.keys(state.progress.medals).length;
    const paintingsCleared = Object.keys(state.progress.starsByPainting).length;
    return {
      starsEarned,
      starsTotal: SCALE_METRICS.stars,
      medalsEarned,
      medalsTotal: MEDALS.length,
      paintingsCleared,
      paintingsTotal: PAINTINGS.length,
      slipsTotal: CATALOG_TOTAL_SLIPS,
      suspects: evaluateSuspects(state.slips),
    };
  }

  return {
    state,
    startPainting,
    handleCanvasClick,
    logSlip,
    useHint,
    submitAccusation,
    step,
    pickEraseTarget,
    getSummaryStats,
  };
}
