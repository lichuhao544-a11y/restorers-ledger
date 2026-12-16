/**
 * THE RESTORER'S LEDGER — Application Bootstrap, Input Controller & Animation Loop
 *
 * Controls:
 *   Mouse Click   — Mark difference on either ORIGINAL or FORGERY canvas
 *   1 / 2 / 3 / 4 — Toggle UV Lamp, 2.6× Loupe, Spoiler-Free Ledger, or Accuse Tribunal / Verdict
 *   H             — Use Conservator Hint
 *   G             — Open 12 Halls Gallery Map
 *   Escape        — Return to active restoration bench
 */

import { createAudioEngine } from './audio.js';
import { CANVAS_SIZE } from './constants.js';
import { createCanvasRenderer } from './canvas-renderer.js';
import { stageShot } from './shots.js';
import { createGameState } from './state.js';
import { createUiViews } from './ui-views.js';

function getLogicalCanvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_SIZE.width;
  const y = ((clientY - rect.top) / Math.max(1, rect.height)) * CANVAS_SIZE.height;
  return {
    x: Math.max(0, Math.min(CANVAS_SIZE.width, x)),
    y: Math.max(0, Math.min(CANVAS_SIZE.height, y)),
  };
}

function bootstrap() {
  const origCanvas = document.getElementById('canvas-original');
  const forgCanvas = document.getElementById('canvas-forgery');
  const audio = createAudioEngine();
  const controller = createGameState(audio);
  const renderer = createCanvasRenderer(origCanvas, forgCanvas);
  const { state } = controller;

  const ui = createUiViews({
    closeOverlay() {
      // Returning to bench preserves active mode without adopting unlaunched pendingModeId
      state.pendingModeId = state.modeId;
      state.view = 'play';
      ui.forceOverlayRefresh();
    },
    openGallery() {
      state.pendingModeId = state.modeId;
      state.view = 'gallery';
      ui.forceOverlayRefresh();
    },
    openMedals() {
      state.view = 'medals';
      ui.forceOverlayRefresh();
    },
    openAccuse() {
      state.view = state.caseSettled ? 'verdict' : 'accuse';
      ui.forceOverlayRefresh();
    },
    selectPendingMode(modeId) {
      // Stage mode choice cleanly without mutating an in-progress case until launched
      state.pendingModeId = modeId;
      ui.forceOverlayRefresh();
    },
    startPendingMode() {
      const targetId = state.pendingModeId === 'daily' ? null : state.painting.id;
      controller.startPainting(targetId, state.pendingModeId);
      ui.forceOverlayRefresh();
    },
    selectHall(hallId) {
      state.selectedHallId = hallId;
      ui.forceOverlayRefresh();
    },
    openPainting(paintingId) {
      controller.startPainting(paintingId, state.pendingModeId);
      ui.forceOverlayRefresh();
    },
    nextPainting() {
      const nextId = controller.pickNextPaintingId();
      controller.startPainting(nextId, state.modeId, null, { carryEndless: state.modeId === 'endless' });
      ui.forceOverlayRefresh();
    },
    replayPainting() {
      controller.startPainting(state.painting.id, state.modeId, null, { carryEndless: false });
      ui.forceOverlayRefresh();
    },
    submitAccusation(suspectId) {
      controller.submitAccusation(suspectId);
      ui.forceOverlayRefresh();
    },
  });

  function toggleTool(toolId) {
    state.loupePinned = null;
    if (toolId === 'uv') {
      state.view = 'play';
      state.activeTool = state.activeTool === 'uv' ? null : 'uv';
      audio.playTool(state.activeTool === 'uv');
    } else if (toolId === 'loupe') {
      state.view = 'play';
      state.activeTool = state.activeTool === 'loupe' ? null : 'loupe';
      audio.playTool(state.activeTool === 'loupe');
    } else if (toolId === 'ledger') {
      state.view = state.view === 'ledger_modal' ? 'play' : 'ledger_modal';
      audio.playTool(state.view === 'ledger_modal');
    } else if (toolId === 'accuse') {
      const targetView = state.caseSettled ? 'verdict' : 'accuse';
      state.view = state.view === targetView ? 'play' : targetView;
      audio.playTool(state.view === targetView);
    }
    ui.forceOverlayRefresh();
  }

  document.getElementById('btn-tool-uv').addEventListener('click', () => toggleTool('uv'));
  document.getElementById('btn-tool-loupe').addEventListener('click', () => toggleTool('loupe'));
  document.getElementById('btn-tool-ledger').addEventListener('click', () => toggleTool('ledger'));
  document.getElementById('btn-tool-accuse').addEventListener('click', () => toggleTool('accuse'));
  document.getElementById('btn-hint').addEventListener('click', () => controller.useHint());
  document.getElementById('btn-gallery').addEventListener('click', () => {
    state.pendingModeId = state.modeId;
    state.view = state.view === 'gallery' ? 'play' : 'gallery';
    ui.forceOverlayRefresh();
  });

  for (const [canvas, side] of [
    [origCanvas, 'original'],
    [forgCanvas, 'forgery'],
  ]) {
    canvas.addEventListener('pointermove', (e) => {
      const pt = getLogicalCanvasPoint(canvas, e.clientX, e.clientY);
      state.pointer = { x: pt.x, y: pt.y, inside: true, side };
    });
    canvas.addEventListener('pointerleave', () => {
      state.pointer.inside = false;
    });
    canvas.addEventListener('pointerdown', (e) => {
      const pt = getLogicalCanvasPoint(canvas, e.clientX, e.clientY);
      state.pointer = { x: pt.x, y: pt.y, inside: true, side };
      controller.handleCanvasClick(pt.x, pt.y);
      ui.forceOverlayRefresh();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === '1') toggleTool('uv');
    else if (e.key === '2') toggleTool('loupe');
    else if (e.key === '3') toggleTool('ledger');
    else if (e.key === '4') toggleTool('accuse');
    else if (e.key === 'h' || e.key === 'H') controller.useHint();
    else if (e.key === 'g' || e.key === 'G') {
      state.pendingModeId = state.modeId;
      state.view = state.view === 'gallery' ? 'play' : 'gallery';
      ui.forceOverlayRefresh();
    } else if (e.key === 'Escape') {
      state.pendingModeId = state.modeId;
      state.view = 'play';
      state.activeTool = null;
      state.loupePinned = null;
      ui.forceOverlayRefresh();
    }
  });

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seedParam = Number(params.get('seed'));
  const frozenShot = Boolean(shot && stageShot(shot, controller, seedParam));
  if (!frozenShot) {
    controller.startPainting(61, 'story', Number.isFinite(seedParam) && seedParam > 0 ? seedParam : null);
  }

  ui.update(state, controller.getSummaryStats());
  renderer.render(state, 1.25);

  window.__LEDGER_APP__ = { state, controller };

  if (frozenShot) return;

  let prevTs = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - prevTs) / 1000));
    prevTs = now;
    controller.step(dt);
    ui.update(state, controller.getSummaryStats());
    renderer.render(state, now / 1000);
    window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);
}

bootstrap();
