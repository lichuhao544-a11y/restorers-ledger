/**
 * THE RESTORER'S LEDGER — Painterly Museum Illustration Engine
 *
 * Dedicated high-craft Canvas 2D illustration primitives for flagship exhibition styles:
 *   1. Impressionist Dusk Harbor (Hall VIII, Cover #61): volumetric layered sunset clouds,
 *      crepuscular light shafts, misted headland ridges, perspective water reflections,
 *      weathered stone masonry, timber grain, rigging, and subtle impasto oil brushwork.
 *   2. Edo Woodblock Ukiyo-e (Hall X, Case #76): washi paper grain, bokashi sky wash,
 *      snow-capped Fuji, multi-tier Hokusai clawed waves, vermilion torii, thatched skiff,
 *      pine bough, cranes, stone lantern, pagoda silhouette, and vertical cinnabar cartouche.
 *   3. Renaissance Celestial Atlas (Hall V, Case #37): gilded parchment border, ecliptic
 *      meridians, graded starfield, brass armillary sphere, compass rose, lunar phases,
 *      constellation links, refractor telescope, sextant, comet, ringed Saturn & hourglass.
 */

import { CANVAS_SIZE } from './constants.js';

const W = CANVAS_SIZE.width;
const H = CANVAS_SIZE.height;
const TAU = Math.PI * 2;
const disk = (ctx, x, y, r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const seg = (ctx, x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };

/** Organic wind-swept twilight cumulus bank with shadowed indigo crest, impasto body & sunlit apricot rim. */
function paintVolumetricCloud(ctx, cx, cy, span, height, rng, sunX = 216, sunY = 236) {
  ctx.save();
  // Asymmetric cloud spine lobes (wider base, billowing peak shifted off-center, wispy windward tail)
  const peakBias = (rng.next() - 0.5) * 0.28;
  const lobes = [];
  const count = 9;
  for (let i = 0; i < count; i += 1) {
    const u = i / (count - 1) - 0.5;
    const distFromPeak = Math.abs(u - peakBias);
    const bell = Math.max(0.22, Math.cos(Math.min(1, distFromPeak * 1.65) * Math.PI * 0.5));
    const lx = cx + u * span + (rng.next() - 0.5) * (span * 0.08);
    const ly = cy + (1 - bell) * height * 0.36 - bell * height * 0.32 + (rng.next() - 0.5) * 4;
    const rx = span * (0.11 + bell * 0.14) * (0.86 + rng.next() * 0.28);
    const ry = height * (0.28 + bell * 0.44) * (0.85 + rng.next() * 0.3);
    const tilt = (u * 0.14) + (rng.next() - 0.5) * 0.18;
    lobes.push({ lx, ly, rx, ry, tilt, bell });
  }

  // Pass 1: broad atmospheric plum-violet dusk cloud body (soft silhouette base)
  for (const l of lobes) {
    const g = ctx.createRadialGradient(l.lx, l.ly - l.ry * 0.18, 1, l.lx, l.ly, Math.max(l.rx, l.ry) * 1.12);
    g.addColorStop(0, 'rgba(54, 52, 82, 0.34)');
    g.addColorStop(0.55, 'rgba(84, 62, 88, 0.20)');
    g.addColorStop(1, 'rgba(84, 62, 88, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(l.lx, l.ly, l.rx * 1.15, l.ry * 1.04, l.tilt, 0, TAU);
    ctx.fill();
  }

  // Pass 2: cool twilight-slate upper shadow crests (broken, non-uniform puffs)
  for (let i = 0; i < lobes.length; i += 1) {
    const l = lobes[i];
    const ux = l.lx + (rng.next() - 0.5) * 8;
    const uy = l.ly - l.ry * 0.36;
    const g = ctx.createRadialGradient(ux, uy - 2, 1, ux, uy, Math.max(l.rx, l.ry) * 0.88);
    g.addColorStop(0, 'rgba(26, 36, 62, 0.44)');
    g.addColorStop(0.58, 'rgba(46, 48, 76, 0.22)');
    g.addColorStop(1, 'rgba(46, 48, 76, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(ux, uy, l.rx * 0.86, l.ry * 0.72, l.tilt * 0.7, 0, TAU);
    ctx.fill();
  }

  // Pass 3: sun-facing warm apricot & ember-gold underside rim (angled toward setting sun)
  for (const l of lobes) {
    const dx = sunX - l.lx;
    const dy = sunY - l.ly;
    const mag = Math.hypot(dx, dy) || 1;
    const rxOff = (dx / mag) * Math.min(10, l.rx * 0.26);
    const ryOff = Math.max(3, (dy / mag) * Math.min(9, l.ry * 0.52));
    const gx = l.lx + rxOff;
    const gy = l.ly + ryOff;
    const g = ctx.createRadialGradient(gx, gy, 1, gx, gy, Math.max(l.rx, l.ry) * 0.92);
    g.addColorStop(0, 'rgba(255, 214, 146, 0.44)');
    g.addColorStop(0.42, 'rgba(238, 138, 86, 0.24)');
    g.addColorStop(0.78, 'rgba(186, 90, 82, 0.08)');
    g.addColorStop(1, 'rgba(186, 90, 82, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(gx, gy, l.rx * 0.94, l.ry * 0.58, l.tilt - 0.06, 0, TAU);
    ctx.fill();
  }

  // Pass 4: painterly dry-brush horizontal/wind-tilted cloud streaks to dissolve smooth gradients
  for (let s = 0; s < 16; s += 1) {
    const l = lobes[s % lobes.length];
    const sx = l.lx + (rng.next() - 0.5) * l.rx * 1.4;
    const sy = l.ly + (rng.next() - 0.2) * l.ry * 0.85;
    const sw = 12 + rng.next() * 28;
    const sh = 1.4 + rng.next() * 2.4;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.08 + (rng.next() - 0.5) * 0.12);
    ctx.fillStyle = sy > l.ly
      ? `rgba(255, 206, 136, ${(0.14 + rng.next() * 0.16).toFixed(3)})`
      : `rgba(38, 44, 74, ${(0.12 + rng.next() * 0.14).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, sw * 0.5, sh, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/** High-altitude wind-drawn cirrus streaks catching last golden-rose twilight light. */
function paintCirrusWisps(ctx, rng) {
  ctx.save();
  const bands = [
    [24, 34, 152, 24, 248, 38, 'rgba(232, 168, 134, 0.15)'],
    [258, 28, 396, 18, 526, 36, 'rgba(208, 154, 146, 0.13)'],
    [68, 96, 194, 82, 312, 98, 'rgba(255, 204, 138, 0.18)'],
    [332, 114, 434, 102, 542, 118, 'rgba(244, 174, 122, 0.15)'],
  ];
  for (const [x0, y0, cx, cy, x1, y1, col] of bands) {
    ctx.strokeStyle = col;
    for (let k = 0; k < 4; k += 1) {
      const dy = (k - 1.5) * 2.8 + (rng.next() - 0.5) * 2;
      ctx.lineWidth = 1.2 + rng.next() * 2.2;
      ctx.beginPath();
      ctx.moveTo(x0 + k * 9, y0 + dy);
      ctx.quadraticCurveTo(cx, cy + dy * 0.7, x1 - k * 6, y1 + dy);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Subtle painterly oil brushwork dabs across sky & water for organic hand-painted feel. */
export function paintOilBrushTexture(ctx, rng, alpha = 0.045) {
  ctx.save();
  for (let i = 0; i < 230; i += 1) {
    const bx = rng.next() * W;
    const by = rng.next() * H;
    const bw = 9 + rng.next() * 22;
    const bh = 1.4 + rng.next() * 2.8;
    const tilt = (rng.next() - 0.5) * 0.24;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(tilt);
    ctx.fillStyle = rng.next() > 0.48
      ? `rgba(255, 232, 188, ${(alpha * (0.45 + rng.next())).toFixed(3)})`
      : `rgba(18, 22, 34, ${(alpha * (0.45 + rng.next())).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, bw * 0.5, bh * 0.5, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/** Hall VIII: Impressionist Golden-Hour Harbor Backdrop (Cover #61). */
export function drawPainterlyHarborBackdrop(ctx, variant, rng) {
  ctx.save();
  const shift = ((variant % 4) - 1.5) * 7;
  const sunX = 216 + shift * 2;
  const sunY = 236;

  // 1. Seven-stop rich atmospheric twilight sky
  const sky = ctx.createLinearGradient(0, 0, 0, 272);
  sky.addColorStop(0.0, '#0b1629');
  sky.addColorStop(0.20, '#1c2d4c');
  sky.addColorStop(0.44, '#474363');
  sky.addColorStop(0.66, '#96544d');
  sky.addColorStop(0.83, '#db8449');
  sky.addColorStop(0.94, '#f4bc6c');
  sky.addColorStop(1.0, '#fde2a4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 274);

  // 2. Solar horizon radiance + crepuscular twilight rays
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 192);
  sunGlow.addColorStop(0, 'rgba(255, 248, 212, 0.98)');
  sunGlow.addColorStop(0.16, 'rgba(255, 208, 128, 0.68)');
  sunGlow.addColorStop(0.42, 'rgba(234, 134, 78, 0.30)');
  sunGlow.addColorStop(0.75, 'rgba(182, 86, 78, 0.09)');
  sunGlow.addColorStop(1, 'rgba(182, 86, 78, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 42, W, 238);

  for (let i = 0; i < 7; i += 1) {
    const a = -Math.PI * 0.88 + i * 0.24;
    const rg = ctx.createLinearGradient(sunX, sunY, sunX + Math.cos(a) * 270, sunY + Math.sin(a) * 230);
    rg.addColorStop(0, 'rgba(255, 228, 160, 0.13)');
    rg.addColorStop(1, 'rgba(255, 228, 160, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(a - 0.055) * 280, sunY + Math.sin(a - 0.055) * 235);
    ctx.lineTo(sunX + Math.cos(a + 0.055) * 280, sunY + Math.sin(a + 0.055) * 235);
    ctx.closePath();
    ctx.fill();
  }

  // Faint evening stars in zenith indigo
  for (let i = 0; i < 18; i += 1) {
    disk(ctx, 18 + rng.next() * (W - 36), 10 + rng.next() * 72, 0.65 + rng.next() * 0.85, `rgba(255,244,214,${(0.28 + rng.next() * 0.44).toFixed(2)})`);
  }

  // 3. High cirrus wisps + sweeping asymmetric sunset cumulus clouds (clean sky preserved around gulls & beacon)
  paintCirrusWisps(ctx, rng);
  paintVolumetricCloud(ctx, 76, 52, 188, 30, rng, sunX, sunY);
  paintVolumetricCloud(ctx, 314, 42, 236, 34, rng, sunX, sunY);
  paintVolumetricCloud(ctx, 188, 118, 158, 18, rng, sunX, sunY);
  paintVolumetricCloud(ctx, 412, 92, 174, 22, rng, sunX, sunY);
  paintVolumetricCloud(ctx, 342, 146, 134, 14, rng, sunX, sunY);

  // 4. Three atmospheric perspective headland ridges (smooth quadratic-curve organic crests)
  const drawSmoothRidge = (pts, fill, rimFill) => {
    ctx.beginPath();
    ctx.moveTo(0, 272);
    ctx.lineTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length - 2; i += 2) {
      const mx = (pts[i] + pts[i + 2]) * 0.5;
      const my = (pts[i + 1] + pts[i + 3]) * 0.5;
      ctx.quadraticCurveTo(pts[i], pts[i + 1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 2], pts[pts.length - 1]);
    ctx.lineTo(W, 272);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (rimFill) {
      ctx.strokeStyle = rimFill;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length - 2; i += 2) {
        const mx = (pts[i] + pts[i + 2]) * 0.5;
        const my = (pts[i + 1] + pts[i + 3]) * 0.5;
        ctx.quadraticCurveTo(pts[i], pts[i + 1], mx, my);
      }
      ctx.stroke();
    }
  };
  drawSmoothRidge([0, 238, 48, 214, 118, 232, 198, 224, 282, 206, 368, 226, 452, 210, W, 228], 'rgba(76, 62, 88, 0.52)', 'rgba(246, 184, 128, 0.16)');
  drawSmoothRidge([0, 248, 68, 224, 148, 244, 236, 236, 326, 220, 420, 240, 498, 226, W, 240], '#343750', 'rgba(220, 152, 112, 0.12)');
  drawSmoothRidge([0, 256, 86, 236, 174, 252, 268, 246, 372, 236, 472, 248, W, 244], '#23283b', null);

  // Atmospheric golden mist band along far shoreline
  const mist = ctx.createLinearGradient(0, 230, 0, 270);
  mist.addColorStop(0, 'rgba(246, 184, 116, 0)');
  mist.addColorStop(0.55, 'rgba(246, 184, 116, 0.25)');
  mist.addColorStop(1, 'rgba(246, 184, 116, 0)');
  ctx.fillStyle = mist; ctx.fillRect(0, 230, W, 40);

  // Varied distant harbor town silhouettes: Dutch gables, sloped roofs, church belfry, distant mast forest
  const town = [
    [6, 226, 17, 26, 'gable'], [24, 234, 14, 18, 'shed'], [39, 221, 19, 31, 'gable'], [60, 231, 15, 21, 'flat'],
    [122, 236, 20, 18, 'gable'], [144, 230, 15, 24, 'shed'], [161, 239, 13, 15, 'flat'],
    [382, 228, 18, 26, 'gable'], [402, 220, 23, 34, 'gable'], [427, 230, 17, 24, 'shed'], [446, 236, 14, 18, 'flat'],
  ];
  for (const [tx, ty, tw, th, roof] of town) {
    ctx.fillStyle = '#1c2132';
    ctx.fillRect(tx, ty, tw, th);
    if (roof === 'gable') {
      ctx.beginPath(); ctx.moveTo(tx - 2, ty); ctx.lineTo(tx + tw * 0.5, ty - 9); ctx.lineTo(tx + tw + 2, ty); ctx.closePath(); ctx.fill();
    } else if (roof === 'shed') {
      ctx.beginPath(); ctx.moveTo(tx - 1, ty); ctx.lineTo(tx + tw + 1, ty - 6); ctx.lineTo(tx + tw + 1, ty); ctx.closePath(); ctx.fill();
    }
    for (let wy = ty + 5; wy < ty + th - 6; wy += 7) {
      for (let wx = tx + 4; wx < tx + tw - 5; wx += 6) {
        if (((wx * 3 + wy) % 4) !== 0) {
          ctx.fillStyle = 'rgba(255, 202, 112, 0.72)';
          ctx.fillRect(wx, wy, 2.4, 3.4);
        }
      }
    }
  }
  // Distant church spire & slender moored mast silhouettes along far shore
  ctx.fillStyle = '#191e2e';
  ctx.beginPath(); ctx.moveTo(46, 221); ctx.lineTo(48.5, 196); ctx.lineTo(51, 221); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30, 34, 52, 0.72)'; ctx.lineWidth = 1;
  for (const [mx, mh] of [[116, 28], [134, 24], [174, 22], [374, 26], [392, 21]]) {
    seg(ctx, mx, 256, mx, 256 - mh);
    seg(ctx, mx - 5, 256 - mh * 0.65, mx + 5, 256 - mh * 0.6);
  }
  // Light atmospheric veil softening far town into horizon distance
  ctx.fillStyle = 'rgba(232, 168, 114, 0.08)';
  ctx.fillRect(0, 214, W, 44);

  // 5. Harbor water with reflected twilight gradient & painterly impressionist wave dabs
  const water = ctx.createLinearGradient(0, 268, 0, H);
  water.addColorStop(0.0, '#6e575a');
  water.addColorStop(0.14, '#444b64');
  water.addColorStop(0.38, '#263851');
  water.addColorStop(0.72, '#162438');
  water.addColorStop(1.0, '#0d1624');
  ctx.fillStyle = water;
  ctx.fillRect(0, 268, W, H - 268);

  // Soft reflected warm sunset column across harbor bay
  const reflSun = ctx.createLinearGradient(sunX, 268, sunX, H);
  reflSun.addColorStop(0, 'rgba(255, 214, 134, 0.58)');
  reflSun.addColorStop(0.45, 'rgba(235, 146, 86, 0.25)');
  reflSun.addColorStop(1, 'rgba(235, 146, 86, 0)');
  ctx.fillStyle = reflSun;
  ctx.fillRect(sunX - 64, 268, 128, H - 268);

  // Organic perspective impressionist wave strokes (curved broken brush dabs, not uniform bars)
  for (let row = 0; row < 54; row += 1) {
    const t = row / 53;
    const wy = 270 + Math.pow(t, 1.36) * (H - 275);
    const thickness = 0.9 + t * 2.1;
    const sunSpan = (1 - t * 0.42) * 102 + Math.sin(row * 1.9) * 20;
    const jitter = Math.sin(row * 2.7 + variant) * (7 + t * 16);
    // Shimmering gold & apricot sunset reflection strokes
    ctx.strokeStyle = `rgba(255, 214, 134, ${(0.36 * (1 - t * 0.62)).toFixed(3)})`;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(sunX - sunSpan * 0.52 + jitter, wy);
    ctx.quadraticCurveTo(sunX - sunSpan * 0.14 + jitter, wy - 1.1, sunX + sunSpan * 0.14 + jitter, wy + 0.5);
    ctx.stroke();
    ctx.strokeStyle = `rgba(244, 152, 92, ${(0.22 * (1 - t * 0.55)).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(sunX + sunSpan * 0.10 - jitter * 0.45, wy + 1.2);
    ctx.quadraticCurveTo(sunX + sunSpan * 0.30 - jitter * 0.45, wy + 0.2, sunX + sunSpan * 0.46 - jitter * 0.45, wy + 1.4);
    ctx.stroke();

    // Ambient twilight sky-blue, plum & deep navy wave troughs
    for (let k = 0; k < 5; k += 1) {
      const wx = ((row * 143 + k * 127 + (row % 3) * 19) % (W - 44));
      const ww = 12 + t * 34 + (k % 3) * 6;
      const strokeCol = k % 3 === 0
        ? `rgba(126, 152, 184, ${(0.12 * (1 - t * 0.35)).toFixed(3)})`
        : k % 3 === 1
          ? `rgba(128, 92, 114, ${(0.10 * (1 - t * 0.45)).toFixed(3)})`
          : `rgba(9, 15, 24, ${(0.30 + t * 0.22).toFixed(3)})`;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = thickness * 0.85;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + ww * 0.5, wy + ((row + k) % 2 === 0 ? -1.1 : 1.1), wx + ww, wy);
      ctx.stroke();
    }
  }

  // Reflected lighthouse crimson & ivory bands rippling on far-right harbor water
  for (let i = 0; i < 18; i += 1) {
    const ry = 326 + i * 4.8;
    const dx = Math.sin(i * 1.5) * 6;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(198, 72, 62, 0.28)' : 'rgba(250, 224, 166, 0.22)';
    ctx.beginPath();
    ctx.ellipse(502 + dx, ry, Math.max(6, 16 - i * 0.38), 1.3, 0, 0, TAU);
    ctx.fill();
  }

  // 6. Left weathered granite embankment, stone coping, mooring iron ring & stacked harbor cargo
  const leftQuay = ctx.createLinearGradient(0, 246, 0, 324);
  leftQuay.addColorStop(0, '#726052');
  leftQuay.addColorStop(0.28, '#4c3e35');
  leftQuay.addColorStop(1, '#201a16');
  ctx.fillStyle = leftQuay;
  ctx.beginPath(); ctx.moveTo(0, 246); ctx.lineTo(156, 246); ctx.lineTo(148, 306); ctx.lineTo(0, 322); ctx.closePath(); ctx.fill();
  // Warm sunset top coping stone highlight & bevel shadow
  ctx.fillStyle = '#b49472'; ctx.fillRect(0, 245, 156, 3.2);
  ctx.fillStyle = 'rgba(20, 14, 10, 0.42)'; ctx.fillRect(0, 248.2, 156, 2.2);
  // Irregular weathered ashlar masonry blocks on left quay
  for (let r = 0; r < 5; r += 1) {
    const yy = 256 + r * 11;
    for (let xx = (r % 2) * 14; xx < 146; xx += 30) {
      const tone = ((xx * 5 + r * 11) % 5) * 4 - 8;
      ctx.fillStyle = `rgb(${76 + tone}, ${63 + tone}, ${53 + tone})`;
      ctx.fillRect(xx + 1, yy + 1, 27, 9);
      ctx.strokeStyle = 'rgba(18, 13, 10, 0.5)'; ctx.lineWidth = 0.9;
      ctx.strokeRect(xx, yy, 29, 10.5);
    }
  }
  ctx.fillStyle = 'rgba(16, 36, 30, 0.52)'; ctx.fillRect(0, 302, 148, 12);

  // 7. Right masonry quay wall, coping stones, timber pilings, iron rings, draped chains & tide line
  const rightQuay = ctx.createLinearGradient(224, 256, 224, 336);
  rightQuay.addColorStop(0, '#6e5c4d');
  rightQuay.addColorStop(0.22, '#4d4036');
  rightQuay.addColorStop(0.8, '#2b231d');
  rightQuay.addColorStop(1, '#16120e');
  ctx.fillStyle = rightQuay;
  ctx.beginPath(); ctx.moveTo(222, 264); ctx.lineTo(W, 254); ctx.lineTo(W, 332); ctx.lineTo(238, 324); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#b59675'; ctx.lineWidth = 3; seg(ctx, 222, 264, W, 254);

  // Textured individual dressed stones along right quay
  for (let row = 0; row < 5; row += 1) {
    const y = 272 + row * 11;
    for (let x = 236 + (row % 2) * 15; x < W - 4; x += 30) {
      const shade = ((x * 7 + row * 13) % 5) * 5 - 10;
      ctx.fillStyle = `rgb(${78 + shade}, ${65 + shade}, ${55 + shade})`;
      ctx.fillRect(x + 1, y + 1, 27, 9);
      ctx.strokeStyle = 'rgba(18,14,11,0.5)'; ctx.lineWidth = 0.9;
      ctx.strokeRect(x, y, 29, 10.5);
    }
  }
  // Mossy dark tide band + organic harbor water foam lapping quay base
  ctx.fillStyle = 'rgba(16, 38, 32, 0.58)'; ctx.fillRect(236, 316, W - 236, 12);
  ctx.strokeStyle = 'rgba(222, 232, 240, 0.36)'; ctx.lineWidth = 1.4;
  for (let x = 240; x < W; x += 19) {
    ctx.beginPath();
    ctx.moveTo(x, 325 + Math.sin(x * 0.2) * 1.4);
    ctx.quadraticCurveTo(x + 6, 323.5, x + 12, 325.4);
    ctx.stroke();
  }

  // Heavy tarred timber pilings with sunlit rim, iron band, wet reflections & draped harbor chains
  for (let x = 250; x < W; x += 48) {
    const pg = ctx.createLinearGradient(x, 310, x + 10, 310);
    pg.addColorStop(0, '#5e4430'); pg.addColorStop(0.38, '#36271d'); pg.addColorStop(1, '#140f0b');
    ctx.fillStyle = pg; ctx.fillRect(x, 310, 10, 38);
    ctx.fillStyle = '#20242a'; ctx.fillRect(x - 1, 316, 12, 2.6);
    ctx.fillStyle = 'rgba(12, 18, 26, 0.48)'; ctx.fillRect(x + 1, 348, 8, 22);
    // Cast-iron mooring ring bolted near quay waterline
    ctx.strokeStyle = '#3c3633'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x + 5, 303, 3.6, 0, TAU); ctx.stroke();
  }
  // Draped hemp rope & rusted iron chain swags along timber fenders
  for (let x = 255; x < W - 48; x += 48) {
    ctx.strokeStyle = '#9c7c52'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(x, 314); ctx.quadraticCurveTo(x + 24, 325, x + 48, 314); ctx.stroke();
    ctx.strokeStyle = 'rgba(42, 36, 34, 0.72)'; ctx.lineWidth = 1.2;
    ctx.setLineDash([2.5, 2]);
    ctx.beginPath(); ctx.moveTo(x + 2, 305); ctx.quadraticCurveTo(x + 24, 317, x + 46, 305); ctx.stroke();
    ctx.setLineDash([]);
  }

  // Dockside cargo crate, tarped bale, coiled mooring line & wooden barrel
  ctx.fillStyle = '#714d31'; ctx.fillRect(20, 255, 25, 21);
  ctx.fillStyle = '#9e7046'; ctx.fillRect(20, 255, 25, 3);
  ctx.strokeStyle = '#2b1b0f'; ctx.lineWidth = 1.2; ctx.strokeRect(20, 255, 25, 21); seg(ctx, 20, 255, 45, 276); seg(ctx, 45, 255, 20, 276);
  // Staved wooden barrel next to crate
  const brl = ctx.createLinearGradient(47, 267, 62, 267);
  brl.addColorStop(0, '#5a3820'); brl.addColorStop(0.6, '#94623c'); brl.addColorStop(1, '#3d2414');
  ctx.fillStyle = brl; ctx.beginPath(); ctx.ellipse(55, 267, 7.5, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1f2228'; ctx.lineWidth = 1.2; seg(ctx, 48, 263, 62, 263); seg(ctx, 48, 271, 62, 271);
  // Coiled rope stack on stone edge
  ctx.strokeStyle = '#b4905c'; ctx.lineWidth = 1.6;
  for (let c = 0; c < 3; c += 1) { ctx.beginPath(); ctx.ellipse(134, 251 - c * 1.6, 8 - c * 1.2, 2.4, 0, 0, TAU); ctx.stroke(); }

  // Jagged layered granite headland rocks & crashing sea spray beneath right lighthouse
  ctx.fillStyle = '#262224';
  ctx.beginPath();
  ctx.moveTo(458, 262); ctx.lineTo(468, 249); ctx.lineTo(478, 252); ctx.lineTo(488, 240);
  ctx.lineTo(506, 242); ctx.lineTo(520, 238); ctx.lineTo(536, 246); ctx.lineTo(552, 252);
  ctx.lineTo(W, 264); ctx.lineTo(458, 264); ctx.closePath(); ctx.fill();
  // Sunlit rock facets catching warm amber west glow
  ctx.fillStyle = '#5c4b42';
  ctx.beginPath(); ctx.moveTo(468, 258); ctx.lineTo(486, 242); ctx.lineTo(498, 248); ctx.lineTo(490, 259); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#483c38';
  ctx.beginPath(); ctx.moveTo(502, 257); ctx.lineTo(518, 241); ctx.lineTo(532, 248); ctx.lineTo(528, 259); ctx.closePath(); ctx.fill();
  // Soft sea foam splashes curling along rocks
  ctx.strokeStyle = 'rgba(242, 236, 224, 0.56)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(462, 260); ctx.quadraticCurveTo(476, 254, 492, 259); ctx.quadraticCurveTo(516, 255, 544, 260); ctx.stroke();

  paintOilBrushTexture(ctx, rng, 0.045);
  ctx.restore();
}

/** Hall X: Authentic Edo Woodblock Ukiyo-e Backdrop (Case #76). */
export function drawUkiyoeBackdrop(ctx, variant, rng) {
  ctx.save();
  const shift = ((variant % 4) - 1.5) * 6;
  // Washi paper base + classic Prussian-blue bokashi top wash
  const paper = ctx.createLinearGradient(0, 0, 0, 270);
  paper.addColorStop(0.0, '#2a4d73');
  paper.addColorStop(0.18, '#6689a8');
  paper.addColorStop(0.36, '#ddd0b3');
  paper.addColorStop(0.82, '#efe3c6');
  paper.addColorStop(1.0, '#e3cfa9');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, 276);

  // Woodblock washi horizontal fiber lines
  ctx.fillStyle = 'rgba(130, 106, 74, 0.05)';
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

  // Stylized scalloped woodblock gold-cream clouds
  ctx.fillStyle = 'rgba(248, 238, 212, 0.65)';
  for (const [cx, cy, cw] of [[118, 86, 115], [346, 72, 136], [472, 128, 92]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw * 0.45, 11, 0, 0, TAU);
    ctx.ellipse(cx + cw * 0.28, cy + 5, cw * 0.34, 9, 0, 0, TAU);
    ctx.fill();
  }

  // Snow-capped Mt. Fuji in Prussian blue with crisp woodblock ink outline
  const fx = 286 + shift;
  ctx.fillStyle = '#254469';
  ctx.beginPath();
  ctx.moveTo(fx - 138, 258); ctx.quadraticCurveTo(fx - 46, 202, fx - 14, 122);
  ctx.lineTo(fx + 14, 122); ctx.quadraticCurveTo(fx + 46, 202, fx + 138, 258);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#182d47'; ctx.lineWidth = 1.6; ctx.stroke();

  // Jagged snow crown on Fuji
  ctx.fillStyle = '#f7f1e1';
  ctx.beginPath();
  ctx.moveTo(fx - 14, 122); ctx.lineTo(fx + 14, 122);
  ctx.lineTo(fx + 44, 174); ctx.lineTo(fx + 26, 162); ctx.lineTo(fx + 14, 180);
  ctx.lineTo(fx, 164); ctx.lineTo(fx - 16, 182); ctx.lineTo(fx - 28, 164); ctx.lineTo(fx - 44, 174);
  ctx.closePath(); ctx.fill();

  // Misty lowland spit on far shore
  ctx.fillStyle = '#476970';
  ctx.beginPath(); ctx.moveTo(0, 256); ctx.quadraticCurveTo(110, 232, 224, 254); ctx.lineTo(224, 268); ctx.lineTo(0, 268); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a5961';
  ctx.beginPath(); ctx.moveTo(356, 254); ctx.quadraticCurveTo(458, 230, W, 248); ctx.lineTo(W, 268); ctx.lineTo(356, 268); ctx.closePath(); ctx.fill();

  // Multi-tiered Hokusai surging woodblock waves with white clawed foam crests
  const waveBands = [
    { y: 256, fill: '#3b6791', edge: '#1a3654', amp: 14, step: 64 },
    { y: 294, fill: '#264b73', edge: '#122a45', amp: 18, step: 74 },
    { y: 336, fill: '#193657', edge: '#0c1f36', amp: 20, step: 86 },
    { y: 378, fill: '#10243d', edge: '#081424', amp: 16, step: 92 },
  ];
  for (let b = 0; b < waveBands.length; b += 1) {
    const wb = waveBands[b];
    ctx.fillStyle = wb.fill;
    ctx.beginPath();
    ctx.moveTo(0, H); ctx.lineTo(0, wb.y);
    for (let x = 0; x <= W; x += wb.step) {
      ctx.bezierCurveTo(x + wb.step * 0.28, wb.y - wb.amp, x + wb.step * 0.62, wb.y - wb.amp * 0.6, x + wb.step, wb.y + 4);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = wb.edge; ctx.lineWidth = 1.6; ctx.stroke();

    // Inner striated woodblock swell lines + curling white wave claws
    ctx.strokeStyle = 'rgba(220, 234, 245, 0.25)'; ctx.lineWidth = 1;
    for (let x = 14 + b * 19; x < W - 20; x += wb.step) {
      ctx.beginPath(); ctx.moveTo(x, wb.y + 8); ctx.quadraticCurveTo(x + 22, wb.y - 2, x + 44, wb.y + 10); ctx.stroke();
      // White foam claw crest
      ctx.fillStyle = '#f5efe0';
      ctx.beginPath();
      ctx.arc(x + 12, wb.y - wb.amp * 0.56, 5.5, 0, TAU);
      ctx.arc(x + 19, wb.y - wb.amp * 0.42, 4, 0, TAU);
      ctx.arc(x + 6, wb.y - wb.amp * 0.36, 3.5, 0, TAU);
      ctx.fill();
    }
  }

  // Classic woodblock double ink border framing the print
  ctx.strokeStyle = '#1f2b38'; ctx.lineWidth = 2.5; ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.restore();
}

/** Hall V: Authentic Renaissance Celestial Atlas Backdrop (Case #37). */
export function drawCelestialBackdrop(ctx, variant, rng) {
  ctx.save();
  // Deep indigo velvet parchment radial glow
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 34, W * 0.5, H * 0.5, 340);
  bg.addColorStop(0.0, '#1e335c');
  bg.addColorStop(0.45, '#132242');
  bg.addColorStop(0.85, '#0b1429');
  bg.addColorStop(1.0, '#070d1c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle nebula dust wash
  const neb = ctx.createRadialGradient(W * 0.35, H * 0.4, 12, W * 0.35, H * 0.4, 190);
  neb.addColorStop(0, 'rgba(98, 124, 214, 0.16)'); neb.addColorStop(1, 'rgba(98, 124, 214, 0)');
  ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);

  // Gilded Renaissance double atlas frame with degree ticks & corner rosettes
  ctx.strokeStyle = '#d4aa55'; ctx.lineWidth = 2.2; ctx.strokeRect(12, 12, W - 24, H - 24);
  ctx.strokeStyle = 'rgba(212, 170, 85, 0.52)'; ctx.lineWidth = 1; ctx.strokeRect(18, 18, W - 36, H - 36);
  for (let x = 28; x < W - 24; x += 20) { seg(ctx, x, 12, x, 18); seg(ctx, x, H - 18, x, H - 12); }
  for (let y = 28; y < H - 24; y += 20) { seg(ctx, 12, y, 18, y); seg(ctx, W - 18, y, W - 12, y); }

  // Concentric celestial coordinate circles & 12 zodiac meridian sectors
  ctx.strokeStyle = 'rgba(232, 196, 108, 0.25)'; ctx.lineWidth = 1.1;
  for (const r of [64, 114, 162, 196]) { ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.stroke(); }
  // Tilted ecliptic dashed arc
  ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(245, 210, 118, 0.42)';
  ctx.beginPath(); ctx.ellipse(W / 2, H / 2, 196, 98, -0.26, 0, TAU); ctx.stroke(); ctx.restore();

  for (let i = 0; i < 12; i += 1) {
    const a = (i * TAU) / 12;
    ctx.strokeStyle = 'rgba(232, 196, 108, 0.16)';
    seg(ctx, W / 2 + Math.cos(a) * 44, H / 2 + Math.sin(a) * 44, W / 2 + Math.cos(a) * 196, H / 2 + Math.sin(a) * 196);
  }

  // Graded gold & sapphire starfield (150 stars)
  for (let i = 0; i < 150; i += 1) {
    const sx = 24 + rng.next() * (W - 48);
    const sy = 24 + rng.next() * (H - 48);
    const sr = rng.next() > 0.86 ? 2.0 : rng.next() > 0.55 ? 1.2 : 0.75;
    disk(ctx, sx, sy, sr, rng.next() > 0.25 ? 'rgba(255, 238, 184, 0.82)' : 'rgba(174, 212, 255, 0.78)');
  }
  ctx.restore();
}

// ---------- Dedicated Ukiyo-e Prop Primitives (100% Woodblock Aesthetic) ----------

export function drawUkiyoeSun(ctx, x, y, p) {
  const r = p.bigSun ? 40 : 30;
  disk(ctx, x, y, r, p.sunColor || '#d64536');
  if (p.hasHalo) { ctx.strokeStyle = '#f2c166'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 7, 0, TAU); ctx.stroke(); }
  if (p.hasMistBand !== false) { ctx.fillStyle = 'rgba(245, 235, 212, 0.72)'; ctx.fillRect(x - r - 12, y + 6, (r + 12) * 2, 7); }
}

export function drawPineBough(ctx, x, y, p) {
  ctx.save(); if (p.flipPine) { ctx.translate(x, y); ctx.scale(-1, 1); ctx.translate(-x, -y); }
  ctx.strokeStyle = '#473022'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 54, y - 14); ctx.quadraticCurveTo(x - 10, y + 4, x + 36, y + 12); ctx.stroke();
  ctx.lineWidth = 3; seg(ctx, x - 14, y, x + 12, y - 18); seg(ctx, x + 2, y + 6, x + 28, y - 6);
  const clusters = p.clusters ?? 3;
  const pts = clusters === 2 ? [[x - 2, y - 16], [x + 26, y + 8]] : clusters === 4 ? [[x - 24, y - 14], [x - 2, y - 20], [x + 22, y - 8], [x + 36, y + 10]] : [[x - 18, y - 12], [x + 6, y - 18], [x + 30, y + 8]];
  for (const [cx, cy] of pts) {
    ctx.fillStyle = p.needleColor || '#264d36';
    ctx.beginPath(); ctx.arc(cx, cy, 16, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#14291c'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
}

export function drawCraneFlock(ctx, x, y, p) {
  const count = p.count ?? 2;
  const flip = p.flipCranes ? -1 : 1;
  const offsets = [[0, 0], [32, -14], [-28, -10]];
  for (let i = 0; i < count; i += 1) {
    const [ox, oy] = offsets[i];
    ctx.save(); ctx.translate(x + ox, y + oy); ctx.scale(flip, 1);
    ctx.fillStyle = p.wingColor || '#faf6ec';
    ctx.beginPath(); ctx.moveTo(-16, 2); ctx.quadraticCurveTo(-4, -12, 4, -2); ctx.quadraticCurveTo(10, -10, 18, 0); ctx.quadraticCurveTo(6, 5, -16, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#1b2029'; ctx.lineWidth = 1.4; ctx.stroke();
    disk(ctx, 13, -1, 2.2, '#c9342b'); // Red crane crown
    ctx.restore();
  }
}

export function drawUkiyoeBoat(ctx, x, y, p) {
  ctx.save(); if (p.flipBoat) { ctx.translate(x, y); ctx.scale(-1, 1); ctx.translate(-x, -y); }
  // Curved cypress wood hull
  ctx.fillStyle = '#9c6e44';
  ctx.beginPath(); ctx.moveTo(x - 52, y - 4); ctx.quadraticCurveTo(x, y + 20, x + 54, y - 8); ctx.lineTo(x + 42, y + 12); ctx.quadraticCurveTo(x, y + 24, x - 40, y + 12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2b1b10'; ctx.lineWidth = 1.6; ctx.stroke();
  // Thatched roof cabin
  ctx.fillStyle = p.roofColor || '#c9a66b';
  ctx.beginPath(); ctx.moveTo(x - 18, y + 2); ctx.quadraticCurveTo(x, y - 22, x + 20, y + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3b2817'; ctx.stroke();
  // Bow paper lantern
  if (p.hasLantern !== false) {
    disk(ctx, x - 38, y - 10, 8, p.lanternColor || '#ffbe55');
    ctx.strokeStyle = '#291b10'; ctx.lineWidth = 1.2; ctx.strokeRect(x - 41, y - 19, 6, 2);
  }
  if (p.hasBanner) {
    ctx.fillStyle = '#c93a2b'; ctx.fillRect(x + 32, y - 34, 9, 26);
    ctx.strokeStyle = '#241810'; seg(ctx, x + 32, y - 36, x + 32, y + 2);
  }
  ctx.restore();
}

export function drawStoneLantern(ctx, x, y, p) {
  const sc = p.tall ? 1.24 : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = '#73706a';
  ctx.fillRect(-14, 18, 28, 7); ctx.fillRect(-5, -2, 10, 20); ctx.fillRect(-13, -18, 26, 16);
  ctx.fillStyle = p.lit === false ? '#2e3033' : (p.glowColor || '#ffbe52');
  ctx.fillRect(-7, -14, 14, 10);
  // Curved stone pagoda roof cap
  ctx.fillStyle = '#5e5b55';
  ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(0, -34, 22, -16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#242320'; ctx.lineWidth = 1.2; ctx.stroke();
  if (p.hasFinial) disk(ctx, 0, -29, 4.5, '#d64536');
  ctx.restore();
}

export function drawPagodaTower(ctx, x, y, p) {
  const tiers = p.tiers ?? 3;
  ctx.fillStyle = p.color || '#2c3d52';
  for (let i = 0; i < tiers; i += 1) {
    const ty = y + 18 - i * 16;
    const hw = 24 - i * 4;
    ctx.fillRect(x - hw * 0.55, ty - 10, hw * 1.1, 10);
    ctx.beginPath(); ctx.moveTo(x - hw, ty - 8); ctx.quadraticCurveTo(x, ty - 18, x + hw, ty - 8); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#d9b462'; ctx.lineWidth = 2; seg(ctx, x, y + 18 - tiers * 16 - 4, x, y + 18 - tiers * 16 - 20);
}

export function drawUkiyoeCartouche(ctx, x, y, p) {
  if (p.visible === false) return;
  ctx.save(); ctx.translate(x, y); if (p.tilted) ctx.rotate(0.28);
  ctx.fillStyle = p.bgColor || '#c9382b'; ctx.fillRect(-11, -30, 22, 60);
  ctx.strokeStyle = '#f5e8cc'; ctx.lineWidth = 1.5; ctx.strokeRect(-8, -27, 16, 54);
  ctx.fillStyle = '#f7edd8'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('富', 0, -10); ctx.fillText('嶽', 0, 5); ctx.fillText('景', 0, 20);
  ctx.restore();
}

export function drawBridgePost(ctx, x, y, p) {
  const h = p.tall ? 54 : 38;
  ctx.fillStyle = p.color || '#b8352a'; ctx.fillRect(x - 8, y - h + 22, 16, h);
  ctx.fillStyle = '#241c17'; ctx.fillRect(x - 10, y - h + 20, 20, 4);
  if (p.hasGiboshi !== false) {
    ctx.fillStyle = '#e5be5c';
    ctx.beginPath(); ctx.arc(x, y - h + 13, 7, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 4, y - h + 9); ctx.lineTo(x, y - h + 2); ctx.lineTo(x + 4, y - h + 9); ctx.closePath(); ctx.fill();
  }
  if (p.hasRailBar) { ctx.fillStyle = '#b8352a'; ctx.fillRect(x + 8, y - h + 30, 24, 6); }
}

// ---------- Dedicated Celestial Atlas Prop Primitives (100% Copperplate Star Chart) ----------

export function drawArmillarySphere(ctx, x, y, p) {
  const sc = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  const metal = p.color || '#e3ba60';
  // Pedestal stand
  ctx.fillStyle = metal; ctx.fillRect(-4, 42, 8, 22); ctx.beginPath(); ctx.ellipse(0, 66, 22, 6, 0, 0, TAU); ctx.fill();
  // Outer meridian ring
  ctx.strokeStyle = metal; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke();
  // Tilted ecliptic & equatorial rings
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(0, 0, 42, 16, ((p.tiltDeg ?? -24) * Math.PI) / 180, 0, TAU); ctx.stroke();
  if (p.hasInnerRing !== false) {
    ctx.strokeStyle = '#f5dc93'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 18, 42, 0.25, 0, TAU); ctx.stroke();
  }
  // Central brass sun/earth globe
  disk(ctx, 0, 0, 12, p.coreColor || '#d48238');
  if (p.hasMoons) { disk(ctx, 26, -10, 4.5, '#f7e6b5'); disk(ctx, -26, 12, 4, '#8ec6f5'); }
  ctx.restore();
}

export function drawCompassRose(ctx, x, y, p) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(((p.angleDeg ?? 0) * Math.PI) / 180);
  const pts = p.points ?? 8;
  for (let i = 0; i < pts; i += 1) {
    const a = (i * TAU) / pts;
    const len = i % 2 === 0 ? 30 : 20;
    ctx.fillStyle = i % 2 === 0 ? (p.color || '#f0ca68') : '#89a7d6';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - 0.18) * 7, Math.sin(a - 0.18) * 7);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len); ctx.lineTo(Math.cos(a + 0.18) * 7, Math.sin(a + 0.18) * 7);
    ctx.closePath(); ctx.fill();
  }
  disk(ctx, 0, 0, 5.5, '#19294a'); ctx.strokeStyle = '#f5dc93'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}

export function drawMoonPhases(ctx, x, y, p) {
  const count = p.count ?? 4;
  for (let i = 0; i < count; i += 1) {
    const mx = x - 36 + i * 24;
    disk(ctx, mx, y, 9, p.moonColor || '#f5e1a4');
    if (i === 0) disk(ctx, mx + 4, y, 8, '#101d38');
    if (i === 1) { ctx.fillStyle = '#101d38'; ctx.fillRect(mx, y - 9, 9, 18); }
    if (i === 3) disk(ctx, mx - 4, y, 8, '#101d38');
    ctx.strokeStyle = '#d4aa55'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(mx, y, 9, 0, TAU); ctx.stroke();
  }
}

export function drawConstellationChart(ctx, x, y, p) {
  const nodes = [[x - 32, y - 16], [x - 10, y - 24], [x + 12, y - 8], [x + 32, y - 18], [x + 18, y + 18], [x - 12, y + 16]];
  const used = p.missingStar ? nodes.slice(0, 4) : p.extraStar ? [...nodes, [x - 36, y + 20]] : nodes;
  ctx.strokeStyle = p.lineColor || 'rgba(245, 214, 130, 0.78)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  used.forEach(([nx, ny], idx) => { if (idx === 0) ctx.moveTo(nx, ny); else ctx.lineTo(nx, ny); });
  ctx.stroke();
  for (const [nx, ny] of used) {
    disk(ctx, nx, ny, p.bigStars ? 5 : 3.4, p.starColor || '#fff2c2');
  }
}

export function drawBrassTelescope(ctx, x, y, p) {
  ctx.save(); ctx.translate(x, y);
  // Tripod legs
  ctx.strokeStyle = '#6b472b'; ctx.lineWidth = 3;
  seg(ctx, 0, 8, -22, 44); seg(ctx, 0, 8, 22, 44); if (p.hasCenterLeg !== false) seg(ctx, 0, 8, 0, 46);
  // Angled brass tube
  ctx.rotate(((p.angleDeg ?? -28) * Math.PI) / 180);
  ctx.fillStyle = p.tubeColor || '#d4a64a'; ctx.fillRect(-34, -6, 68, 12);
  ctx.fillStyle = '#9c7228'; ctx.fillRect(-38, -8, 10, 16); ctx.fillRect(28, -5, 12, 10);
  if (p.hasFinder) { ctx.fillStyle = '#f3d27a'; ctx.fillRect(-10, -14, 28, 5); }
  ctx.restore();
}

export function drawSextantTool(ctx, x, y, p) {
  const sc = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.strokeStyle = p.color || '#e3ba60'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -12, 30, 0.45, Math.PI - 0.45); ctx.stroke();
  seg(ctx, 0, -12, -26, 8); seg(ctx, 0, -12, 26, 8);
  const armRad = ((p.armDeg ?? 18) * Math.PI) / 180;
  ctx.strokeStyle = '#f7e1a0'; ctx.lineWidth = 2.4;
  seg(ctx, 0, -12, Math.sin(armRad) * 32, -12 + Math.cos(armRad) * 32);
  if (p.hasEyepiece) disk(ctx, -18, -6, 5.5, '#6ec8e8');
  ctx.restore();
}

export function drawCometGlyph(ctx, x, y, p) {
  const flip = p.flip ? -1 : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
  const g = ctx.createLinearGradient(16, 0, -44, -14);
  g.addColorStop(0, p.tailColor || 'rgba(255, 224, 136, 0.92)');
  g.addColorStop(1, 'rgba(130, 180, 255, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-42, -16); ctx.lineTo(-36, 6); ctx.closePath(); ctx.fill();
  if (p.twinTail) {
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-38, 16); ctx.lineTo(-44, 4); ctx.closePath(); ctx.fill();
  }
  if (p.hasCore !== false) disk(ctx, 16, 0, 7, '#fff3c4');
  ctx.restore();
}

export function drawSaturnOrrery(ctx, x, y, p) {
  ctx.save(); ctx.translate(x, y);
  disk(ctx, 0, 0, 15, p.planetColor || '#d9a45b');
  if (p.hasRing !== false) {
    ctx.strokeStyle = '#f2d99b'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.ellipse(0, 0, 32, 9, ((p.tiltDeg ?? -20) * Math.PI) / 180, 0, TAU); ctx.stroke();
  }
  if (p.hasMoons) { disk(ctx, -28, -14, 3.8, '#fff2cc'); disk(ctx, 30, 12, 3.8, '#9fd4ff'); }
  ctx.restore();
}

export function drawHourglassProp(ctx, x, y, p) {
  const sc = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = '#cfa04c'; ctx.fillRect(-16, -28, 32, 5); ctx.fillRect(-16, 23, 32, 5);
  if (p.hasPillars !== false) { ctx.fillRect(-13, -23, 3, 46); ctx.fillRect(10, -23, 3, 46); }
  ctx.strokeStyle = 'rgba(220, 240, 255, 0.85)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-10, -23); ctx.lineTo(10, -23); ctx.lineTo(2, 0); ctx.lineTo(10, 23); ctx.lineTo(-10, 23); ctx.lineTo(-2, 0); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = p.sandColor || '#f2c968';
  ctx.beginPath(); ctx.moveTo(-8, 22); ctx.lineTo(8, 22); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill();
  if (p.topFull) { ctx.beginPath(); ctx.moveTo(-7, -21); ctx.lineTo(7, -21); ctx.lineTo(0, -8); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

export function drawQuillInkwell(ctx, x, y, p) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#25324a'; ctx.fillRect(-12, 2, 24, 18);
  ctx.strokeStyle = '#d4aa55'; ctx.lineWidth = 1.5; ctx.strokeRect(-12, 2, 24, 18);
  if (p.hasQuill !== false) {
    ctx.save(); ctx.rotate(((p.angleDeg ?? 28) * Math.PI) / 180);
    ctx.fillStyle = p.featherColor || '#f5edd6';
    ctx.beginPath(); ctx.ellipse(0, -20, 7, 20, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5c462e'; seg(ctx, 0, 4, 0, -38);
    ctx.restore();
  }
  if (p.hasSeal) disk(ctx, 18, 12, 7, '#c9382b');
  ctx.restore();
}
