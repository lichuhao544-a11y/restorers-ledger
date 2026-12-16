/**
 * THE RESTORER'S LEDGER — Core Game State, Strict Tribunal Guards, 45s Forger Eraser & 36 Medals
 *
 * Enforces:
 *   - All slips must be logged before indictment; each case settles at most once (no repeat-scoring exploit)
 *   - Strict timer expiry locks the case cleanly (no post-timeout scoring)
 *   - Multi-zone hit detection matching true visual pixel deltas across all 864 slips
 *   - Isolated screenshot staging (persistEnabled=false prevents localStorage pollution)
 *   - Compact sequential ledger renumbering after erasures (no duplicate slip numbers)
 *   - Proper mode isolation (pendingModeId vs active modeId), Daily Seed binding, Endless shuffle & 2P scores
 */

import { buildScenePixelHitMaps } from './canvas-renderer.js';
import { CATALOG_TOTAL_SLIPS, getPaintingById, PAINTINGS } from './catalog.js';
import { MEDALS, MODES, SCALE_METRICS, SUSPECTS } from './constants.js';
import { createRng, getDailySeedInfo } from './rng.js';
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
    pendingModeId: 'story',
    dailyDate: null,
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
    caseSettled: false,
    timedOut: false,
    persistEnabled: true,
    activeTool: null, // 'uv' | 'loupe' | null
    pointer: { x: 278, y: 208, inside: false, side: 'forgery' },
    loupePinned: null,
    activeHintSlipId: null,
    hintFlashTimer: 0,
    particles: [],
    wrongClicks: [],
    verdict: null,
    hotseatTurn: 0,
    hotseatScores: [0, 0],
    hotseatFinds: [0, 0],
    hotseatStreaks: [0, 0],
    endlessVisited: [],
    endlessRng: createRng(Date.now() >>> 0),
    selectedHallId: 8,
    statusText: 'Inspect ORIGINAL vs FORGERY and click any anomaly to log it into the ledger.',
    progress,
  };

  function getModeConfig(id = state.modeId) {
    return MODES.find((m) => m.id === id) || MODES[0];
  }

  function persist() {
    if (state.persistEnabled) {
      saveProgress(state.progress);
    }
  }

  function renumberLoggedSlips() {
    const logged = state.slips.filter((s) => s.found).sort((a, b) => a.foundOrder - b.foundOrder);
    logged.forEach((s, idx) => {
      s.foundOrder = idx + 1;
    });
  }

  function pickEraseTarget() {
    const logged = state.slips.filter((s) => s.found);
    if (logged.length === 0) {
      state.eraseTargetId = null;
      return;
    }
    if (state.eraseTargetId && logged.some((s) => s.id === state.eraseTargetId)) return;
    const sorted = logged.slice().sort((a, b) => a.foundOrder - b.foundOrder);
    state.eraseTargetId = sorted[Math.min(2, sorted.length - 1)].id;
  }

  function unlockMedal(id, newlyList) {
    if (!state.progress.medals[id]) {
      state.progress.medals[id] = true;
      if (newlyList) newlyList.push(id);
    }
  }

  function evaluateMedals(verdict) {
    const p = state.progress;
    const newly = [];
    if (p.totalSlipsLogged >= 1) unlockMedal('M17', newly);
    if (p.totalSlipsLogged >= 100) unlockMedal('M27', newly);
    if (Object.keys(p.typesLogged).length >= 12) unlockMedal('M26', newly);
    if (p.bestStreak >= 5) unlockMedal('M21', newly);
    if (p.bestStreak >= 10) unlockMedal('M22', newly);
    if (p.uvFinds >= 15) unlockMedal('M23', newly);
    if (p.loupeFinds >= 15) unlockMedal('M24', newly);
    if (p.noHintClears >= 5) unlockMedal('M25', newly);
    if (p.indictmentsBySuspect.moretti >= 5) unlockMedal('M13', newly);
    if (p.indictmentsBySuspect.kessler >= 5) unlockMedal('M14', newly);
    if (p.indictmentsBySuspect.delacroix >= 5) unlockMedal('M15', newly);
    if (p.indictmentsBySuspect.vance >= 5) unlockMedal('M16', newly);

    const clearedCount = Object.keys(p.starsByPainting).length;
    const totalStars = Object.values(p.starsByPainting).reduce((a, b) => a + b, 0);
    if (clearedCount >= 48) unlockMedal('M28', newly);
    if (clearedCount >= 96) unlockMedal('M29', newly);
    if (totalStars >= 144) unlockMedal('M30', newly);
    if (totalStars >= 288) unlockMedal('M31', newly);

    for (let h = 1; h <= 12; h += 1) {
      const hallPaintings = PAINTINGS.filter((item) => item.hall === h);
      if (hallPaintings.every((item) => (p.starsByPainting[item.id] || 0) >= 1)) {
        unlockMedal(`M${String(h).padStart(2, '0')}`, newly);
      }
    }

    if (verdict && !verdict.timedOut) {
      if (state.misclicks === 0) unlockMedal('M18', newly);
      if (state.erasureCount === 0) unlockMedal('M19', newly);
      if (state.modeId === 'timed' && state.timeLeft >= 45) unlockMedal('M32', newly);
      if (state.modeId === 'endless' && p.endlessRun >= 5) unlockMedal('M33', newly);
      if (state.modeId === 'daily' && verdict.stars === 3) unlockMedal('M34', newly);
      if (state.modeId === 'expert' && verdict.correct) unlockMedal('M35', newly);
      if (state.modeId === 'hotseat') unlockMedal('M36', newly);
    }
    persist();
    return newly;
  }

  function startPainting(paintingId, modeId = state.modeId, customSeed = null, options = {}) {
    const carryEndless = Boolean(
      options.carryEndless &&
      state.modeId === 'endless' &&
      modeId === 'endless' &&
      state.caseSettled &&
      !state.timedOut &&
      state.verdict &&
      state.verdict.correct,
    );
    state.modeId = modeId;
    state.pendingModeId = modeId;
    const mode = getModeConfig(modeId);

    let targetId = paintingId || 61;
    let resolvedSeed = customSeed;
    state.dailyDate = null;

    if (modeId === 'daily') {
      const daily = getDailySeedInfo();
      targetId = daily.paintingId;
      resolvedSeed = daily.seed;
      state.dailyDate = daily.iso;
    }

    const basePainting = getPaintingById(targetId);
    const effectivePainting = resolvedSeed ? { ...basePainting, seed: resolvedSeed } : basePainting;
    const scene = buildSceneForPainting(effectivePainting);
    buildScenePixelHitMaps(scene);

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
    state.caseSettled = false;
    state.timedOut = false;
    state.activeHintSlipId = null;
    state.hintFlashTimer = 0;
    state.particles = [];
    state.wrongClicks = [];
    state.verdict = null;
    if (!carryEndless) {
      state.score = 0;
      state.streak = 0;
      state.endlessVisited = modeId === 'endless' ? [effectivePainting.id] : [];
      if (modeId === 'endless') {
        state.progress.endlessRun = 0;
        persist();
      }
    } else if (!state.endlessVisited.includes(effectivePainting.id)) {
      state.endlessVisited.push(effectivePainting.id);
    }
    state.hotseatTurn = 0;
    state.hotseatScores = [0, 0];
    state.hotseatFinds = [0, 0];
    state.hotseatStreaks = [0, 0];
    state.statusText = `Case #${effectivePainting.id}/96 "${effectivePainting.title}" opened (${mode.name}) — ${state.slips.length} slips to log.`;
  }

  function pickNextPaintingId() {
    if (state.modeId === 'daily') {
      return getDailySeedInfo().paintingId;
    }
    if (state.modeId === 'endless') {
      const pool = PAINTINGS.map((p) => p.id).filter((id) => !state.endlessVisited.includes(id));
      const candidates = pool.length > 0 ? pool : PAINTINGS.map((p) => p.id).filter((id) => id !== state.painting.id);
      if (pool.length === 0) state.endlessVisited = [];
      return state.endlessRng.pick(candidates);
    }
    return state.painting.id < 96 ? state.painting.id + 1 : 1;
  }

  function spawnSparkles(x, y, color = '#f3d27a') {
    for (let i = 0; i < 16; i += 1) {
      const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
      const spd = 38 + Math.random() * 88;
      state.particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.72, maxLife: 0.72, color, size: 2.5 + Math.random() * 2.5 });
    }
  }

  function triggerTimeout() {
    if (state.caseSettled) return;
    state.timeLeft = 0;
    state.timedOut = true;
    state.caseSettled = true;
    state.streak = 0;
    if (state.modeId === 'endless') {
      state.progress.endlessRun = 0;
      persist();
    }
    state.activeHintSlipId = null;
    state.hintFlashTimer = 0;
    const profiles = evaluateSuspects(state.slips);
    const actual = SUSPECTS.find((s) => s.id === state.painting.suspect) || SUSPECTS[0];
    state.verdict = {
      timedOut: true,
      correct: false,
      actual,
      accused: null,
      profiles,
      totalSlips: state.slips.length,
      matchingSlips: 0,
      signatureShare: 0,
      bonusPoints: 0,
      stars: 0,
      finalScore: state.score,
      timeRemaining: 0,
      newlyUnlocked: [],
      hotseatScores: [...state.hotseatScores],
      hotseatFinds: [...state.hotseatFinds],
    };
    state.view = 'verdict';
    audio.playVerdict(false);
    state.statusText = `Time expired on Case #${state.painting.id}/96! Retry or choose another painting from the gallery.`;
  }

  function logSlip(slip, viaTool = state.activeTool) {
    if (!slip || slip.found || state.caseSettled || state.timedOut) return false;
    const foundCount = state.slips.filter((s) => s.found).length;
    slip.found = true;
    slip.foundOrder = foundCount + 1;
    renumberLoggedSlips();

    state.streak += 1;
    state.progress.bestStreak = Math.max(state.progress.bestStreak, state.streak);
    const modeMult = state.modeId === 'expert' ? 2 : 1;
    let pts = (250 + state.streak * 60) * modeMult;
    if (state.modeId === 'hotseat') {
      // Independent per-player streak eliminates second-mover scoring bias
      const player = state.hotseatTurn;
      state.hotseatStreaks[player] += 1;
      pts = 250 + state.hotseatStreaks[player] * 60;
      state.hotseatScores[player] += pts;
      state.hotseatFinds[player] += 1;
      state.hotseatTurn = 1 - player;
    }
    state.score += pts;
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
      state.eraseTargetId = null;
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
    if (state.view !== 'play' || state.caseSettled || state.timedOut || state.timeLeft <= 0) return false;
    const scene = state.scene;
    if (scene && !scene.pixelHitReady) buildScenePixelHitMaps(scene);

    // Pass 1: Exact 2×2px visual-diff pixel mask lookup weighted by local RGB diff intensity
    // Solid prop pixel changes (high intensity) beat faint overlapping ambient glow/halos
    let pixelHit = null;
    let bestExact = false;
    let bestStrength = 0;
    let pixelBestDist = Infinity;
    if (scene && scene.pixelHitReady) {
      const cell = scene.pixelCell || 2;
      const gw = scene.pixelGridW;
      const gh = scene.pixelGridH;
      const gx = Math.max(0, Math.min(gw - 1, Math.floor(x / cell)));
      const gy = Math.max(0, Math.min(gh - 1, Math.floor(y / cell)));
      for (const slip of state.slips) {
        if (slip.found || !slip.pixelMask) continue;
        let strength = slip.pixelMask[gy * gw + gx];
        const isExact = strength > 0;
        if (!isExact) {
          // 1-cell (2px) border forgiveness for fractional pixel coordinates
          for (let dy = -1; dy <= 1; dy += 1) {
            const ny = gy + dy;
            if (ny < 0 || ny >= gh) continue;
            for (let dx = -1; dx <= 1; dx += 1) {
              const nx = gx + dx;
              if (nx >= 0 && nx < gw) {
                const v = slip.pixelMask[ny * gw + nx];
                if (v > strength) strength = v;
              }
            }
          }
        }
        if (strength > 0) {
          const cx = slip.pixelBounds ? slip.pixelBounds.cx : slip.x;
          const cy = slip.pixelBounds ? slip.pixelBounds.cy : slip.y;
          const d = Math.hypot(x - cx, y - cy);
          const beatsExact = isExact && !bestExact;
          const sameTier = isExact === bestExact;
          const beatsStrength = sameTier && strength > bestStrength + 10;
          const tiesStrengthCloser = sameTier && Math.abs(strength - bestStrength) <= 10 && d < pixelBestDist;
          if (!pixelHit || beatsExact || beatsStrength || tiesStrengthCloser) {
            pixelHit = slip;
            bestExact = isExact;
            bestStrength = strength;
            pixelBestDist = d;
          }
        }
      }
    }
    if (pixelHit) return logSlip(pixelHit);

    // Pass 2: Generous forgiving radius around slip visual center / hitZones for comfortable mouse play
    let best = null;
    let bestDist = Infinity;
    for (const slip of state.slips) {
      if (slip.found) continue;
      const zones = slip.hitZones && slip.hitZones.length > 0 ? slip.hitZones : [{ x: slip.x, y: slip.y, r: slip.r }];
      for (const z of zones) {
        const dist = Math.hypot(x - z.x, y - z.y);
        const hitRadius = Math.max(24, z.r + 6);
        if (dist <= hitRadius && dist < bestDist) {
          best = slip;
          bestDist = dist;
        }
      }
    }
    if (best) return logSlip(best);

    state.misclicks += 1;
    state.streak = 0;
    const penaltySec = state.modeId === 'expert' ? 10 : 5;
    state.timeLeft = Math.max(0, state.timeLeft - penaltySec);
    state.wrongClicks.push({ x, y, life: 0.75 });
    if (state.modeId === 'hotseat') {
      state.hotseatStreaks[state.hotseatTurn] = 0;
      state.hotseatTurn = 1 - state.hotseatTurn;
    }
    audio.playMiss();
    if (state.timeLeft <= 0) {
      triggerTimeout();
    } else {
      state.statusText = `False stroke! -${penaltySec}s clock penalty and streak reset.`;
    }
    return false;
  }

  function useHint() {
    if (state.view !== 'play' || state.caseSettled || state.timedOut || state.hintsLeft <= 0) return false;
    const unfound = state.slips.filter((s) => !s.found);
    if (unfound.length === 0) return false;
    state.hintsLeft -= 1;
    state.activeHintSlipId = unfound[0].id;
    state.hintFlashTimer = 6.5;
    audio.playTool(true);
    state.statusText = `Conservator Hint: examine ${unfound[0].regionLabel} (${state.hintsLeft} hints left).`;
    return true;
  }

  function canAccuse() {
    return !state.caseSettled && !state.timedOut && state.slips.length > 0 && state.slips.every((s) => s.found);
  }

  function submitAccusation(suspectId) {
    if (!canAccuse()) {
      const rem = state.slips.filter((s) => !s.found).length;
      state.statusText = state.caseSettled
        ? `Case #${state.painting.id}/96 is already closed. Start the next painting or replay to score again.`
        : `Cannot indict yet — ${rem} unlogged ${rem === 1 ? 'difference remains' : 'differences remain'}.`;
      return false;
    }
    if (!SUSPECTS.some((s) => s.id === suspectId)) return false;

    const breakdown = buildVerdictBreakdown(state.painting, state.slips, suspectId);
    const stars = 1 + (state.erasureCount === 0 && state.timeLeft > 0 ? 1 : 0) + (breakdown.correct ? 1 : 0);
    state.score += breakdown.bonusPoints + Math.round(state.timeLeft * 5);
    state.caseSettled = true;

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

    const baseVerdict = {
      ...breakdown,
      timedOut: false,
      stars,
      finalScore: state.score,
      timeRemaining: Math.round(state.timeLeft),
      hotseatScores: [...state.hotseatScores],
      hotseatFinds: [...state.hotseatFinds],
      newlyUnlocked: [],
    };
    const newlyUnlocked = evaluateMedals(baseVerdict);
    baseVerdict.newlyUnlocked = newlyUnlocked;

    state.verdict = baseVerdict;
    state.view = 'verdict';
    audio.playVerdict(breakdown.correct);
    state.statusText = breakdown.correct
      ? `Indictment confirmed: ${breakdown.actual.name} (${stars}/3 stars)!`
      : `Wrong indictment — real forger was ${breakdown.actual.name} (${stars}/3 stars).`;
    return true;
  }

  function step(dt) {
    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.94; p.vy *= 0.94; p.life -= dt;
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
    if (state.view !== 'play' || state.caseSettled || state.timedOut) return;

    state.elapsed += dt;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft <= 0) {
      triggerTimeout();
      return;
    }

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
          renumberLoggedSlips();
          state.erasureCount += 1;
          state.streak = 0;
          state.erasedBannerFlash = 3.0;
          audio.playErased();
          state.statusText = `FORGER ERASED "${victim.logText}"! Re-verify the canvas before the next ${state.eraseInterval}s sweep.`;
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
    pickNextPaintingId,
    handleCanvasClick,
    logSlip,
    useHint,
    canAccuse,
    submitAccusation,
    step,
    pickEraseTarget,
    getSummaryStats,
  };
}
