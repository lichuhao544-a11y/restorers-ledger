/**
 * THE RESTORER'S LEDGER — Dual-Canvas Oil-Painting Renderer, Exact Pixel Hit-Map, UV Lamp & 2.6× Twin Loupe
 *
 * Renders both ORIGINAL (left) and FORGERY (right) paired HTML5 2D canvases and computes
 * an exact per-slip pixel-delta hit mask on scene load so clicking ANY visibly changed pixel
 * (lighthouse beam tip, goblet foot, pine needles, reflections) maps 100% accurately to its slip.
 */

import { drawHallBackdrop, drawProp, getCanvasGrainPattern } from './artwork-themes.js';
import { CANVAS_SIZE } from './constants.js';
import { createRng } from './rng.js';

const W = CANVAS_SIZE.width;
const H = CANVAS_SIZE.height;
const CELL = 2;
const GW = Math.ceil(W / CELL);
const GH = Math.ceil(H / CELL);

/**
 * Compute compact 2×2px exact visual diff masks for every active slip in a scene.
 * Runs once per painting load (~2–4ms offscreen) and eliminates local miss / wrong-owner clicks.
 */
export function buildScenePixelHitMaps(scene) {
  if (typeof document === 'undefined' || !scene || !scene.slips || scene.slips.length === 0) return;
  if (scene.pixelHitReady) return;

  const cBase = document.createElement('canvas');
  const cMod = document.createElement('canvas');
  cBase.width = W; cBase.height = H;
  cMod.width = W; cMod.height = H;
  const ctxBase = cBase.getContext('2d', { willReadFrequently: true });
  const ctxMod = cMod.getContext('2d', { willReadFrequently: true });

  drawHallBackdrop(ctxBase, scene.hallId, scene.variant, createRng(scene.seed ^ 0x51a7));
  for (const prop of scene.props) drawProp(ctxBase, prop, false);
  const basePixels = ctxBase.getImageData(0, 0, W, H).data;

  // Map each active prop to its matching slip in order
  const activeProps = scene.props.filter((pr) => pr.diffActive);
  const masks = [];

  for (let i = 0; i < scene.slips.length && i < activeProps.length; i += 1) {
    const targetProp = activeProps[i];
    const slip = scene.slips[i];
    ctxMod.clearRect(0, 0, W, H);
    drawHallBackdrop(ctxMod, scene.hallId, scene.variant, createRng(scene.seed ^ 0x51a7));
    for (const prop of scene.props) drawProp(ctxMod, prop, prop === targetProp);
    const modPixels = ctxMod.getImageData(0, 0, W, H).data;

    const mask = new Uint8Array(GW * GH);
    let minX = W; let minY = H; let maxX = 0; let maxY = 0;
    let sumX = 0; let sumY = 0; let count = 0;

    for (let gy = 0; gy < GH; gy += 1) {
      const py = gy * CELL;
      for (let gx = 0; gx < GW; gx += 1) {
        const px = gx * CELL;
        let maxDelta = 0;
        for (let oy = 0; oy < CELL && py + oy < H; oy += 1) {
          for (let ox = 0; ox < CELL && px + ox < W; ox += 1) {
            const idx = ((py + oy) * W + (px + ox)) * 4;
            const d =
              Math.abs(basePixels[idx] - modPixels[idx]) +
              Math.abs(basePixels[idx + 1] - modPixels[idx + 1]) +
              Math.abs(basePixels[idx + 2] - modPixels[idx + 2]);
            if (d > maxDelta) maxDelta = d;
          }
        }
        if (maxDelta >= 32) {
          // Store normalized diff intensity (11..255) so solid prop diffs beat faint overlapping halos
          mask[gy * GW + gx] = Math.min(255, Math.max(1, Math.round(maxDelta / 3)));
          if (px < minX) minX = px;
          if (py < minY) minY = py;
          if (px + CELL > maxX) maxX = px + CELL;
          if (py + CELL > maxY) maxY = py + CELL;
          sumX += px + 1;
          sumY += py + 1;
          count += 1;
        }
      }
    }

    slip.pixelMask = mask;
    slip.pixelBounds = count > 0 ? { minX, minY, maxX, maxY, cx: sumX / count, cy: sumY / count } : null;
    masks.push(mask);
  }

  scene.pixelHitReady = true;
  scene.pixelGridW = GW;
  scene.pixelGridH = GH;
  scene.pixelCell = CELL;
}

export function createCanvasRenderer(origCanvas, forgCanvas) {
  const origBuf = document.createElement('canvas');
  const forgBuf = document.createElement('canvas');
  origBuf.width = W; origBuf.height = H;
  forgBuf.width = W; forgBuf.height = H;

  let cachedSceneKey = null;

  function ensureOffscreenArt(scene) {
    const key = `${scene.paintingId}-${scene.seed}`;
    if (cachedSceneKey === key) return;
    cachedSceneKey = key;

    for (const [buf, isForgery] of [[origBuf, false], [forgBuf, true]]) {
      const ctx = buf.getContext('2d');
      ctx.clearRect(0, 0, W, H);
      const rng = createRng(scene.seed ^ 0x51a7);
      drawHallBackdrop(ctx, scene.hallId, scene.variant, rng);
      for (const prop of scene.props) drawProp(ctx, prop, isForgery);

      const pattern = getCanvasGrainPattern(ctx);
      if (pattern) { ctx.fillStyle = pattern; ctx.fillRect(0, 0, W, H); }

      const vig = ctx.createRadialGradient(W * 0.5, H * 0.48, W * 0.28, W * 0.5, H * 0.5, W * 0.68);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(12,8,5,0.34)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    buildScenePixelHitMaps(scene);
  }

  function renderPanel(canvas, sourceBuf, state, isForgery, timeSec) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(W * dpr);
    const targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.drawImage(sourceBuf, 0, 0, W, H);

    // 1. UV Lamp Spectral Mode
    if (state.activeTool === 'uv') {
      ctx.fillStyle = 'rgba(20, 10, 44, 0.54)';
      ctx.fillRect(0, 0, W, H);

      const px = state.pointer.x;
      const py = state.pointer.y;
      const beamR = 112;

      ctx.save();
      ctx.beginPath(); ctx.arc(px, py, beamR, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(sourceBuf, 0, 0, W, H);
      ctx.fillStyle = 'rgba(104, 52, 232, 0.24)';
      ctx.fillRect(px - beamR, py - beamR, beamR * 2, beamR * 2);

      for (const slip of state.slips) {
        const dist = Math.hypot(slip.x - px, slip.y - py);
        if (dist > beamR + 34) continue;
        const glow = ctx.createRadialGradient(slip.x, slip.y, 4, slip.x, slip.y, slip.r + 16);
        if (isForgery) {
          glow.addColorStop(0, 'rgba(120, 255, 224, 0.72)');
          glow.addColorStop(0.55, 'rgba(162, 108, 255, 0.48)');
          glow.addColorStop(1, 'rgba(162, 108, 255, 0)');
        } else {
          glow.addColorStop(0, 'rgba(180, 165, 255, 0.16)');
          glow.addColorStop(1, 'rgba(180, 165, 255, 0)');
        }
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(slip.x, slip.y, slip.r + 16, 0, Math.PI * 2); ctx.fill();

        if (isForgery) {
          ctx.strokeStyle = 'rgba(130, 255, 225, 0.92)';
          ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.arc(slip.x, slip.y, slip.r * 0.78, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          if (dist < beamR - 30) {
            const labelY = slip.found ? slip.y + slip.r * 0.98 + 11 : slip.y - slip.r * 0.9 - 4;
            const txt = `UV:${slip.type.toUpperCase()}`;
            ctx.font = 'bold 9.5px monospace';
            const tw = ctx.measureText(txt).width + 8;
            ctx.fillStyle = 'rgba(18, 10, 38, 0.85)';
            ctx.fillRect(slip.x - tw / 2, labelY - 9, tw, 13);
            ctx.fillStyle = '#8efce4';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(txt, slip.x, labelY - 2);
          }
        }
      }
      ctx.restore();

      ctx.strokeStyle = '#b48bff'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(px, py, beamR, 0, Math.PI * 2); ctx.stroke();
      const tagY = Math.min(H - 22, py + beamR - 4);
      ctx.fillStyle = 'rgba(20, 10, 44, 0.92)'; ctx.fillRect(px - 46, tagY, 92, 18);
      ctx.strokeStyle = '#b48bff'; ctx.lineWidth = 1; ctx.strokeRect(px - 46, tagY, 92, 18);
      ctx.fillStyle = '#d4beff'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('UV 365nm SCAN', px, tagY + 9.5);
    }

    // 2. Hint Radar Pulse
    if (state.activeHintSlipId && state.hintFlashTimer > 0) {
      const target = state.slips.find((s) => s.id === state.activeHintSlipId);
      if (target) {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 8);
        ctx.strokeStyle = `rgba(92, 232, 180, ${(0.55 + pulse * 0.45).toFixed(2)})`;
        ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(target.x, target.y, target.r + 6 + pulse * 6, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // 3. Logged Difference Stamps
    for (const slip of state.slips) {
      if (!slip.found) continue;
      const isThreatened = slip.id === state.eraseTargetId;
      const ringR = Math.max(20, slip.r * 0.78);

      ctx.strokeStyle = 'rgba(18, 12, 8, 0.78)'; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.arc(slip.x, slip.y, ringR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = isThreatened ? '#ff574f' : '#f3d27a'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(slip.x, slip.y, ringR, 0, Math.PI * 2); ctx.stroke();

      if (isThreatened) {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 7);
        ctx.strokeStyle = `rgba(255, 87, 79, ${(0.45 + pulse * 0.5).toFixed(2)})`;
        ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(slip.x, slip.y, ringR + 7, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }

      const bx = slip.x + ringR * 0.74; const by = slip.y - ringR * 0.74;
      ctx.fillStyle = isThreatened ? '#c9322c' : '#241911';
      ctx.beginPath(); ctx.arc(bx, by, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = isThreatened ? '#ffd0cc' : '#f3d27a'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#fff5dc'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(slip.foundOrder), bx, by + 0.5);
    }

    // 4. Particles & wrong-click markers
    for (const p of state.particles) {
      ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const wc of state.wrongClicks) {
      ctx.strokeStyle = `rgba(235, 72, 66, ${Math.min(1, wc.life * 1.4).toFixed(2)})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wc.x - 10, wc.y - 10); ctx.lineTo(wc.x + 10, wc.y + 10);
      ctx.moveTo(wc.x + 10, wc.y - 10); ctx.lineTo(wc.x - 10, wc.y + 10); ctx.stroke();
    }

    // 5. Synchronized 2.6× Brass Loupe Magnifier
    if (state.activeTool === 'loupe' || state.loupePinned) {
      const lx = state.loupePinned ? state.loupePinned.x : state.pointer.x;
      const ly = state.loupePinned ? state.loupePinned.y : state.pointer.y;
      const lensR = 64; const zoom = 2.6; const srcR = lensR / zoom;
      ctx.save();
      ctx.beginPath(); ctx.arc(lx, ly, lensR, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#120e0b'; ctx.fillRect(lx - lensR, ly - lensR, lensR * 2, lensR * 2);
      ctx.drawImage(sourceBuf, lx - srcR, ly - srcR, srcR * 2, srcR * 2, lx - lensR, ly - lensR, lensR * 2, lensR * 2);
      ctx.strokeStyle = 'rgba(243, 210, 122, 0.6)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(lx - lensR, ly); ctx.lineTo(lx + lensR, ly); ctx.moveTo(lx, ly - lensR); ctx.lineTo(lx, ly + lensR); ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#1b140f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(lx, ly, lensR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#e5be67'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(lx, ly, lensR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#1d1611'; ctx.fillRect(lx - 32, ly + lensR - 11, 64, 16);
      ctx.strokeStyle = '#d4a853'; ctx.lineWidth = 1; ctx.strokeRect(lx - 32, ly + lensR - 11, 64, 16);
      ctx.fillStyle = '#f3d27a'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('2.6× LOUPE', lx, ly + lensR - 3);
    }

    // 6. Subtle top-left plate stamp
    ctx.fillStyle = 'rgba(18, 13, 10, 0.78)'; ctx.fillRect(8, 8, isForgery ? 116 : 112, 22);
    ctx.strokeStyle = isForgery ? '#d9534f' : '#d4a853'; ctx.lineWidth = 1.2; ctx.strokeRect(8, 8, isForgery ? 116 : 112, 22);
    ctx.fillStyle = isForgery ? '#ffb5b0' : '#f3d27a'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(isForgery ? 'FORGERY COPY' : 'ORIGINAL PLATE', 15, 19.5);
    ctx.restore();
  }

  function render(state, timeSec = 0) {
    if (!state.scene) return;
    ensureOffscreenArt(state.scene);
    renderPanel(origCanvas, origBuf, state, false, timeSec);
    renderPanel(forgCanvas, forgBuf, state, true, timeSec);
  }

  return { render };
}
