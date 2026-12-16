/**
 * THE RESTORER'S LEDGER — Application Bootstrap, Input Controller & Animation Loop
 *
 * Wires together:
 *   - constants.js (scale metrics, 4 suspects, 12 forgery types, 36 medals, 6 modes, 4 tools)
 *   - catalog.js (12 museum halls, 96 paintings, 864 slips, 288 stars)
 *   - scene-builder.js + artwork-themes.js + canvas-renderer.js (paired oil canvases, UV lamp, 2.6× loupe)
 *   - state.js + suspect-engine.js + audio.js + ui-views.js + shots.js
 *
 * Controls:
 *   Mouse Click  — Mark difference on either ORIGINAL or FORGERY canvas
 *   1 / 2 / 3 / 4 — Toggle UV Lamp, 2.6× Loupe, Full Ledger, or Accuse Tribunal
 *   H            — Use Conservator Hint
 *   G            — Open 12 Halls Gallery Map
 *   Escape       — Return to active restoration bench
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
      state.view = 'play';
      ui.forceOverlayRefresh();
    },
    openGallery() {
      state.view = 'gallery';
      ui.forceOverlayRefresh();
    },
    openMedals() {
      state.view = 'medals';
      ui.forceOverlayRefresh();
    },
    openAccuse() {
      state.view = 'accuse';
      ui.forceOverlayRefresh();
    },
    setMode(modeId) {
      state.modeId = modeId;
      ui.forceOverlayRefresh();
    },
    selectHall(hallId) {
      state.selectedHallId = hallId;
      ui.forceOverlayRefresh();
    },
    openPainting(paintingId) {
      controller.startPainting(paintingId, state.modeId);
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
      state.view = state.view === 'accuse' ? 'play' : 'accuse';
      audio.playTool(state.view === 'accuse');
    }
    ui.forceOverlayRefresh();
  }

  // Bind HUD buttons
  document.getElementById('btn-tool-uv').addEventListener('click', () => toggleTool('uv'));
  document.getElementById('btn-tool-loupe').addEventListener('click', () => toggleTool('loupe'));
  document.getElementById('btn-tool-ledger').addEventListener('click', () => toggleTool('ledger'));
  document.getElementById('btn-tool-accuse').addEventListener('click', () => toggleTool('accuse'));
  document.getElementById('btn-hint').addEventListener('click', () => controller.useHint());
  document.getElementById('btn-gallery').addEventListener('click', () => {
    state.view = state.view === 'gallery' ? 'play' : 'gallery';
    ui.forceOverlayRefresh();
  });

  // Bind both paired canvases for synchronized mouse inspection & difference clicks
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

  // Keyboard shortcuts for fast desktop play
  window.addEventListener('keydown', (e) => {
    if (e.key === '1') toggleTool('uv');
    else if (e.key === '2') toggleTool('loupe');
    else if (e.key === '3') toggleTool('ledger');
    else if (e.key === '4') toggleTool('accuse');
    else if (e.key === 'h' || e.key === 'H') controller.useHint();
    else if (e.key === 'g' || e.key === 'G') {
      state.view = state.view === 'gallery' ? 'play' : 'gallery';
      ui.forceOverlayRefresh();
    } else if (e.key === 'Escape') {
      state.view = 'play';
      state.activeTool = null;
      state.loupePinned = null;
      ui.forceOverlayRefresh();
    }
  });

  // Check URL query parameters for deterministic screenshot staging (?shot=cover|gallery|verdict|uv)
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seedParam = Number(params.get('seed'));
  const frozenShot = Boolean(shot && stageShot(shot, controller, seedParam));
  if (!frozenShot) {
    controller.startPainting(61, 'story', Number.isFinite(seedParam) && seedParam > 0 ? seedParam : null);
  }

  // Render immediately so automated screenshot captures see a settled first frame
  ui.update(state, controller.getSummaryStats());
  renderer.render(state, 1.25);

  // Expose read-only test handle for local QA verification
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
