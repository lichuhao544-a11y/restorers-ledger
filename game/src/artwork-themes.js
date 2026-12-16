/**
 * THE RESTORER'S LEDGER — 12 Museum Hall Oil-Painting Backdrops & Multi-Variant Prop Primitives
 *
 * Renders museum-grade layered compositions across all 12 halls (556 × 416 logical canvas).
 * Every prop primitive supports visible, fair mutations across all 4 forger families
 * (Moretti omission, Kessler addition, Delacroix pigment, Vance geometry) with zero invisible diffs.
 */

import { CANVAS_SIZE } from './constants.js';

const W = CANVAS_SIZE.width;
const H = CANVAS_SIZE.height;
const TAU = Math.PI * 2;
const disk = (ctx, x, y, r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const seg = (ctx, x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };

let cachedGrainCanvas = null;

export function getCanvasGrainPattern(ctx) {
  if (!cachedGrainCanvas && typeof document !== 'undefined') {
    const g = document.createElement('canvas');
    g.width = 24; g.height = 24;
    const gc = g.getContext('2d');
    gc.fillStyle = 'rgba(255,244,220,0.035)';
    for (let y = 0; y < 24; y += 3) gc.fillRect(0, y, 24, 1);
    gc.fillStyle = 'rgba(18,12,8,0.045)';
    for (let x = 0; x < 24; x += 4) gc.fillRect(x, 0, 1, 24);
    cachedGrainCanvas = g;
  }
  return cachedGrainCanvas ? ctx.createPattern(cachedGrainCanvas, 'repeat') : null;
}

export function drawHallBackdrop(ctx, hallId, variant, rng) {
  ctx.save();
  const shift = ((variant % 4) - 1.5) * 8;

  if (hallId === 8) {
    const sky = ctx.createLinearGradient(0, 0, 0, 270);
    sky.addColorStop(0, variant % 2 === 0 ? '#182438' : '#1b2840');
    sky.addColorStop(0.36, '#394660');
    sky.addColorStop(0.66, '#8b5548');
    sky.addColorStop(0.88, '#d98c53');
    sky.addColorStop(1, '#f0be74');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 272);

    const sunX = 212 + shift * 2; const sunY = 236;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 130);
    sunGlow.addColorStop(0, 'rgba(255,238,184,0.92)');
    sunGlow.addColorStop(0.28, 'rgba(246,166,94,0.48)');
    sunGlow.addColorStop(1, 'rgba(246,166,94,0)');
    ctx.fillStyle = sunGlow; ctx.fillRect(0, 90, W, 210);

    for (const [sx, sy, sr] of [[42, 26, 1.2], [156, 34, 1.5], [274, 22, 1.1], [388, 30, 1.4], [526, 24, 1.2], [462, 46, 1.0]]) {
      disk(ctx, sx, sy, sr, 'rgba(255,244,214,0.68)');
    }
    drawCloudBand(ctx, 72, 62, 130, 18, 'rgba(245,180,128,0.22)');
    drawCloudBand(ctx, 290, 52, 175, 22, 'rgba(250,196,142,0.2)');
    drawCloudBand(ctx, 412, 96, 118, 15, 'rgba(235,148,108,0.24)');
    drawCloudBand(ctx, 162, 108, 120, 14, 'rgba(255,212,155,0.22)');

    ctx.fillStyle = '#2d3247';
    ctx.beginPath(); ctx.moveTo(0, 268); ctx.quadraticCurveTo(85, 220, 180, 250);
    ctx.quadraticCurveTo(285, 214, 395, 248); ctx.quadraticCurveTo(480, 224, W, 246);
    ctx.lineTo(W, 272); ctx.closePath(); ctx.fill();
    for (const [tx, ty, tw, th] of [[18, 226, 20, 24], [40, 232, 16, 18], [134, 234, 22, 18], [392, 230, 18, 22], [412, 224, 22, 28]]) {
      ctx.fillStyle = '#24293b'; ctx.fillRect(tx, ty, tw, th);
      ctx.fillStyle = 'rgba(250,198,105,0.58)'; ctx.fillRect(tx + 4, ty + 6, 3, 4); ctx.fillRect(tx + tw - 8, ty + 6, 3, 4);
    }

    const water = ctx.createLinearGradient(0, 266, 0, H);
    water.addColorStop(0, '#464a5e'); water.addColorStop(0.22, '#354259');
    water.addColorStop(0.6, '#1f2d40'); water.addColorStop(1, '#141d2b');
    ctx.fillStyle = water; ctx.fillRect(0, 266, W, H - 266);

    for (let i = 0; i < 24; i += 1) {
      const ry = 272 + i * 5.8;
      const rw = Math.max(12, 92 - i * 2.5 + Math.sin(i * 1.9) * 14);
      ctx.fillStyle = `rgba(246,188,112,${(0.32 - i * 0.011).toFixed(3)})`;
      ctx.fillRect(sunX - rw / 2 + Math.sin(i) * 8, ry, rw, 2);
    }
    ctx.strokeStyle = 'rgba(14,22,34,0.45)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 18; i += 1) {
      const wy = 282 + i * 7.4; const wx = ((i * 89 + 30) % (W - 90));
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 24, wy - 2, wx + 48, wy); ctx.stroke();
    }

    const quayGrad = ctx.createLinearGradient(0, 248, 0, 342);
    quayGrad.addColorStop(0, '#5a4d43'); quayGrad.addColorStop(1, '#2b241f');
    ctx.fillStyle = quayGrad;
    ctx.beginPath(); ctx.moveTo(0, 246); ctx.lineTo(155, 246); ctx.lineTo(148, 304); ctx.lineTo(0, 318); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#473d35';
    ctx.beginPath(); ctx.moveTo(222, 264); ctx.lineTo(W, 256); ctx.lineTo(W, 330); ctx.lineTo(240, 324); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(24,18,14,0.45)'; ctx.lineWidth = 1;
    for (let row = 0; row < 4; row += 1) {
      const y = 276 + row * 12; seg(ctx, 234, y, W, y - 3);
      for (let x = 248 + (row % 2) * 18; x < W; x += 36) seg(ctx, x, y, x, y + 12);
    }
    ctx.fillStyle = '#251d17';
    for (let x = 250; x < W; x += 48) ctx.fillRect(x, 316, 8, 32);
    ctx.fillStyle = '#6a4a31'; ctx.fillRect(26, 258, 22, 18);
    ctx.strokeStyle = '#362315'; ctx.lineWidth = 1.2; ctx.strokeRect(26, 258, 22, 18); seg(ctx, 26, 258, 48, 276);
    ctx.fillStyle = '#573a25'; ctx.fillRect(464, 268, 18, 16); ctx.strokeRect(464, 268, 18, 16);
    for (let i = 0; i < 9; i += 1) {
      ctx.fillStyle = `rgba(255,220,136,${(0.2 - i * 0.018).toFixed(3)})`;
      ctx.fillRect(492 - i * 2, 336 + i * 7, 24 + i * 4, 2);
    }
    ctx.restore();
    return;
  }

  const palettes = {
    1: ['#1d1410', '#382419', '#4a3020', '#241710'],
    2: ['#0d1729', '#1c3152', '#263a57', '#132238'],
    3: ['#e8dec4', '#d8cba8', '#cab992', '#dfd2b4'],
    4: ['#1b1510', '#33251a', '#4d3926', '#211811'],
    5: ['#0b1326', '#162547', '#1e325c', '#0e182e'],
    6: ['#261217', '#4a1f28', '#5e2b33', '#231015'],
    7: ['#161522', '#2a2640', '#373252', '#1c192b'],
    9: ['#142621', '#22453b', '#316152', '#192f28'],
    10: ['#d8ccb2', '#82a0b8', '#33597a', '#1b3652'],
    11: ['#3d2b12', '#6b4c1c', '#8f6926', '#2c1e0e'],
    12: ['#1c2433', '#495163', '#8c6252', '#262d38'],
  };
  const pal = palettes[hallId] || palettes[1];
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, pal[0]); bg.addColorStop(0.45, pal[1]); bg.addColorStop(0.75, pal[2]); bg.addColorStop(1, pal[3]);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  if (hallId === 1) {
    drawDraperyFolds(ctx, 0, 0, 180, 270, 'rgba(92,24,28,0.45)');
    ctx.fillStyle = '#362216'; ctx.fillRect(0, 276, W, H - 276);
    ctx.fillStyle = '#573a25'; ctx.fillRect(0, 274, W, 8);
    const light = ctx.createRadialGradient(270 + shift, 190, 20, 270 + shift, 210, 260);
    light.addColorStop(0, 'rgba(255,216,148,0.22)'); light.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = light; ctx.fillRect(0, 0, W, H);
  } else if (hallId === 2) {
    drawMoonAndStars(ctx, 435 + shift, 68, 22, rng);
    ctx.fillStyle = '#19273d'; ctx.fillRect(0, 120, 175, 165); ctx.fillRect(365, 110, 191, 175);
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        ctx.fillStyle = (row + col) % 3 === 0 ? 'rgba(246,194,104,0.75)' : 'rgba(18,28,46,0.7)';
        ctx.fillRect(20 + col * 36, 140 + row * 40, 16, 24);
        ctx.fillRect(386 + col * 38, 132 + row * 40, 16, 24);
      }
    }
    ctx.fillStyle = '#3b4252';
    ctx.beginPath(); ctx.moveTo(158, 268); ctx.lineTo(382, 268); ctx.lineTo(382, 294); ctx.quadraticCurveTo(270, 228, 158, 294); ctx.closePath(); ctx.fill();
    const canal = ctx.createLinearGradient(0, 282, 0, H); canal.addColorStop(0, '#182b44'); canal.addColorStop(1, '#0c1624');
    ctx.fillStyle = canal; ctx.fillRect(0, 282, W, H - 282);
  } else if (hallId === 3) {
    ctx.strokeStyle = 'rgba(72,56,38,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.lineWidth = 1; ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = 'rgba(92,74,52,0.12)';
    for (let x = 60; x < W - 40; x += 48) seg(ctx, x, 26, x, H - 26);
    for (let y = 60; y < H - 40; y += 48) seg(ctx, 26, y, W - 26, y);
  } else if (hallId === 4) {
    ctx.strokeStyle = 'rgba(218,174,94,0.16)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i += 1) ctx.strokeRect(20 + i * 134, 24, 118, 232);
    ctx.fillStyle = '#382518'; ctx.fillRect(0, 272, W, H - 272);
    ctx.fillStyle = '#63462c'; ctx.fillRect(0, 270, W, 7);
  } else if (hallId === 5) {
    drawMoonAndStars(ctx, 90, 74, 16, rng);
    ctx.strokeStyle = 'rgba(232,196,104,0.24)'; ctx.lineWidth = 1.2;
    for (const r of [68, 118, 168, 214]) { ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.stroke(); }
    for (let a = 0; a < 12; a += 1) { const rad = (a * Math.PI) / 6; seg(ctx, W / 2 + Math.cos(rad) * 40, H / 2 + Math.sin(rad) * 40, W / 2 + Math.cos(rad) * 214, H / 2 + Math.sin(rad) * 214); }
  } else if (hallId === 6) {
    drawDraperyFolds(ctx, 0, 0, 125, 290, 'rgba(130,30,42,0.55)');
    drawDraperyFolds(ctx, W - 125, 0, 125, 290, 'rgba(130,30,42,0.55)');
    ctx.strokeStyle = 'rgba(224,179,94,0.28)'; ctx.lineWidth = 2; ctx.strokeRect(138, 26, W - 276, 224);
    ctx.fillStyle = '#3d2518'; ctx.fillRect(0, 286, W, H - 286);
  } else if (hallId === 7) {
    for (let y = 64; y <= 214; y += 50) {
      ctx.fillStyle = '#232036'; ctx.fillRect(28, y, W - 56, 8);
      for (let bx = 42; bx < W - 64; bx += 22) { ctx.fillStyle = ['#6e2b30', '#2b4d5c', '#5c4928', '#3d2c54'][(bx + y) % 4]; ctx.fillRect(bx, y - 34, 15, 34); }
    }
    ctx.fillStyle = '#30231b'; ctx.fillRect(0, 276, W, H - 276);
  } else if (hallId === 9) {
    ctx.strokeStyle = 'rgba(214,232,222,0.28)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i += 1) { const x = 30 + i * 62; ctx.beginPath(); ctx.moveTo(x, 278); ctx.quadraticCurveTo(x, 60, W / 2, 18); ctx.stroke(); }
    for (let y = 78; y <= 240; y += 54) seg(ctx, 20, y, W - 20, y);
    ctx.fillStyle = '#2a332d'; ctx.fillRect(0, 278, W, H - 278);
  } else if (hallId === 10) {
    disk(ctx, 432 + shift, 84, 34, '#d94d3b');
    ctx.fillStyle = '#2f4b6e'; ctx.beginPath(); ctx.moveTo(140, 260); ctx.lineTo(278, 128); ctx.lineTo(416, 260); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2ede0'; ctx.beginPath(); ctx.moveTo(240, 165); ctx.lineTo(278, 128); ctx.lineTo(316, 165); ctx.lineTo(298, 158); ctx.lineTo(278, 174); ctx.lineTo(258, 158); ctx.closePath(); ctx.fill();
    for (let band = 0; band < 4; band += 1) {
      ctx.fillStyle = ['#294c70', '#1e3c5c', '#152d47', '#102136'][band];
      const baseY = 258 + band * 38;
      ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, baseY);
      for (let x = 0; x <= W; x += 46) ctx.quadraticCurveTo(x + 23, baseY - 20 + (band % 2) * 8, x + 46, baseY);
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }
  } else if (hallId === 11) {
    ctx.fillStyle = 'rgba(240,200,92,0.14)';
    for (let y = 16; y < 270; y += 14) for (let x = 16; x < W - 16; x += 14) ctx.fillRect(x, y, 11, 11);
    ctx.strokeStyle = '#e6be58'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W / 2, 268, 224, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#38251a'; ctx.fillRect(0, 278, W, H - 278);
  } else if (hallId === 12) {
    ctx.fillStyle = '#2a3342'; ctx.beginPath(); ctx.moveTo(0, 250); ctx.lineTo(130, 152); ctx.lineTo(265, 228); ctx.lineTo(420, 144); ctx.lineTo(W, 232); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5c534c'; ctx.fillRect(0, 242, W, 24);
    for (let i = 0; i < 5; i += 1) {
      const px = 22 + i * 112; ctx.fillRect(px, 266, 26, 150);
      ctx.fillStyle = '#202633'; ctx.beginPath(); ctx.arc(px + 69, 286, 43, Math.PI, 0); ctx.lineTo(px + 112, H); ctx.lineTo(px + 26, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5c534c';
    }
  }
  ctx.restore();
}

function drawCloudBand(ctx, x, y, w, h, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.ellipse(x, y, w * 0.45, h * 0.65, 0, 0, TAU);
  ctx.ellipse(x + w * 0.25, y - h * 0.18, w * 0.36, h * 0.58, 0, 0, TAU);
  ctx.ellipse(x - w * 0.22, y + h * 0.12, w * 0.3, h * 0.48, 0, 0, TAU);
  ctx.fill(); ctx.restore();
}

function drawDraperyFolds(ctx, x, y, w, h, color) {
  ctx.save(); ctx.fillStyle = color;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath(); ctx.moveTo(x + i * (w / 5), y);
    ctx.quadraticCurveTo(x + (i + 0.7) * (w / 5), y + h * 0.55, x + i * (w / 5), y + h);
    ctx.lineTo(x + (i + 1) * (w / 5), y + h); ctx.lineTo(x + (i + 1) * (w / 5), y); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawMoonAndStars(ctx, mx, my, r, rng) {
  ctx.save();
  for (let i = 0; i < 36; i += 1) disk(ctx, rng.int(16, W - 16), rng.int(14, 155), rng.next() > 0.78 ? 1.8 : 1.0, 'rgba(255,244,205,0.85)');
  disk(ctx, mx, my, r, '#f6e7b8');
  ctx.restore();
}

export function drawProp(ctx, prop, isForgery) {
  const active = isForgery && prop.diffActive;
  const p = { ...prop.base, ...(active ? prop.forged : {}) };
  ctx.save();
  switch (prop.kind) {
    case 'water_tower': drawWaterTower(ctx, prop.x, prop.y, p); break;
    case 'weathervane': drawWeathervane(ctx, prop.x, prop.y, p); break;
    case 'lighthouse': drawLighthouse(ctx, prop.x, prop.y, p); break;
    case 'warehouse': drawWarehouse(ctx, prop.x, prop.y, p); break;
    case 'clock_tower': case 'museum_clock': drawClockDial(ctx, prop.x, prop.y, p); break;
    case 'pier_crane': drawPierCrane(ctx, prop.x, prop.y, p); break;
    case 'schooner': drawSchooner(ctx, prop.x, prop.y, p); break;
    case 'quay_lantern': case 'ornate_lantern': drawQuayLantern(ctx, prop.x, prop.y, p); break;
    case 'harbor_buoy': drawHarborBuoy(ctx, prop.x, prop.y, p); break;
    case 'gull_flock': drawGullFlock(ctx, prop.x, prop.y, p); break;
    case 'curator_seal': drawCuratorSeal(ctx, prop.x, prop.y, p); break;
    case 'dock_bollard': drawDockBollard(ctx, prop.x, prop.y, p); break;
    case 'goblet_vessel': drawGobletVessel(ctx, prop.x, prop.y, p); break;
    case 'candelabra': drawCandelabra(ctx, prop.x, prop.y, p); break;
    case 'astrolabe': drawAstrolabe(ctx, prop.x, prop.y, p); break;
    case 'botanical_bloom': drawBotanicalBloom(ctx, prop.x, prop.y, p); break;
    case 'violin_prop': drawViolinProp(ctx, prop.x, prop.y, p); break;
    case 'alembic_flask': drawAlembicFlask(ctx, prop.x, prop.y, p); break;
    case 'mosaic_arch': drawMosaicMedallion(ctx, prop.x, prop.y, p); break;
    case 'steam_loco': drawSteamLocomotive(ctx, prop.x, prop.y, p); break;
    case 'gondola_craft': drawGondola(ctx, prop.x, prop.y, p); break;
    case 'torii_gate': drawToriiGate(ctx, prop.x, prop.y, p); break;
    default: drawGobletVessel(ctx, prop.x, prop.y, p); break;
  }
  ctx.restore();
}

function drawWaterTower(ctx, x, y, p) {
  const tankW = p.wideTank ? 86 : 70;
  const tankH = 66;
  ctx.strokeStyle = '#332219'; ctx.lineWidth = 5;
  seg(ctx, x - 24, y + 32, x - 36, y + 108); seg(ctx, x + 24, y + 32, x + 36, y + 108); seg(ctx, x, y + 32, x, y + 108);
  ctx.strokeStyle = '#4f3a2c'; ctx.lineWidth = 2.2;
  seg(ctx, x - 26, y + 40, x + 32, y + 74); seg(ctx, x + 26, y + 40, x - 32, y + 74);
  seg(ctx, x - 31, y + 74, x + 35, y + 104); seg(ctx, x + 31, y + 74, x - 35, y + 104);
  ctx.fillStyle = '#4e3727'; ctx.fillRect(x - tankW / 2 - 7, y + 29, tankW + 14, 7);

  const tankGrad = ctx.createLinearGradient(x - tankW / 2, y, x + tankW / 2, y);
  tankGrad.addColorStop(0, '#5d3b27'); tankGrad.addColorStop(0.55, '#8c5a3c');
  tankGrad.addColorStop(0.85, '#b67b50'); tankGrad.addColorStop(1, '#6b432b');
  ctx.fillStyle = tankGrad; ctx.fillRect(x - tankW / 2, y - 34, tankW, tankH);
  ctx.strokeStyle = 'rgba(34,20,12,0.45)'; ctx.lineWidth = 1;
  for (let sx = x - tankW / 2 + 7; sx <= x + tankW / 2 - 7; sx += 7) seg(ctx, sx, y - 34, sx, y + 32);

  const hoops = p.hoops ?? 3;
  const hoopYs = hoops === 2 ? [y - 20, y + 18] : hoops === 4 ? [y - 24, y - 8, y + 8, y + 23] : [y - 22, y - 1, y + 20];
  for (const hy of hoopYs) {
    ctx.fillStyle = '#1b1d22'; ctx.fillRect(x - tankW / 2 - 2, hy, tankW + 4, 4.5);
    ctx.fillStyle = '#9aa4b2'; ctx.fillRect(x - tankW / 2 - 1, hy + 0.8, tankW + 2, 1.2);
  }

  const roofGrad = ctx.createLinearGradient(x - 42, y - 62, x + 42, y - 34);
  if (p.roofColor === 'crimson') {
    roofGrad.addColorStop(0, '#6e2022'); roofGrad.addColorStop(0.7, '#b53a36'); roofGrad.addColorStop(1, '#e68c65');
  } else {
    roofGrad.addColorStop(0, '#2e3847'); roofGrad.addColorStop(0.7, '#4c596d'); roofGrad.addColorStop(1, '#c88856');
  }
  ctx.fillStyle = roofGrad;
  ctx.beginPath(); ctx.moveTo(x - tankW / 2 - 8, y - 34); ctx.lineTo(x, y - 66); ctx.lineTo(x + tankW / 2 + 8, y - 34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1d222c'; ctx.lineWidth = 1.5; ctx.stroke();
}

function drawWeathervane(ctx, x, y, p) {
  const dir = p.flip ? -1 : 1;
  const col = p.vaneColor || '#d9b466';
  ctx.strokeStyle = col; ctx.lineWidth = 2.4;
  seg(ctx, x, y + 18, x, y - 10); seg(ctx, x - 16, y, x + 16, y);
  if (p.hasRing) { ctx.strokeStyle = '#f5d888'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = p.vaneColor ? col : '#f2cf7e';
  ctx.beginPath(); ctx.moveTo(x + dir * 20, y); ctx.lineTo(x + dir * 10, y - 6); ctx.lineTo(x + dir * 10, y + 6); ctx.closePath(); ctx.fill();
  if (p.hasTail !== false) { ctx.fillStyle = p.vaneColor ? col : '#c48f3b'; ctx.fillRect(x - dir * 18, y - 4, dir * 8, 8); }
}

function drawLighthouse(ctx, x, y, p) {
  const topY = y - 82; const botY = y + 96;
  const grad = ctx.createLinearGradient(x - 24, y, x + 24, y);
  grad.addColorStop(0, '#d8d0c1'); grad.addColorStop(0.65, '#f2e8d4'); grad.addColorStop(1, '#9d907e');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.moveTo(x - 14, topY + 26); ctx.lineTo(x + 14, topY + 26); ctx.lineTo(x + 24, botY); ctx.lineTo(x - 24, botY); ctx.closePath(); ctx.fill();

  const bandCount = p.bands ?? 3;
  ctx.fillStyle = '#b9362f';
  const bandYs = bandCount === 2 ? [topY + 46, topY + 122] : [topY + 42, topY + 86, topY + 130];
  for (const by of bandYs) {
    const hw = 14 + ((by - topY) / (botY - topY)) * 10;
    ctx.fillRect(x - hw, by, hw * 2, 16);
  }

  ctx.fillStyle = '#252a34'; ctx.fillRect(x - 19, topY + 21, 38, 6);
  const glowColor = p.beaconColor || '#ffe182';
  const beamDir = p.beamEast ? 1 : -1;
  const sweep = ctx.createLinearGradient(x + beamDir * 8, topY + 11, x + beamDir * 140, topY - 24);
  sweep.addColorStop(0, p.beaconColor === '#b366ff' ? 'rgba(179,102,255,0.42)' : 'rgba(255,232,148,0.28)');
  sweep.addColorStop(1, 'rgba(255,232,148,0)');
  ctx.fillStyle = sweep;
  ctx.beginPath(); ctx.moveTo(x + beamDir * 8, topY + 7); ctx.lineTo(x + beamDir * 140, topY - 32);
  ctx.lineTo(x + beamDir * 140, topY + 26); ctx.lineTo(x + beamDir * 8, topY + 18); ctx.closePath(); ctx.fill();

  const beam = ctx.createRadialGradient(x, topY + 11, 2, x, topY + 11, 62);
  beam.addColorStop(0, glowColor); beam.addColorStop(0.35, p.beaconColor === '#b366ff' ? 'rgba(179,102,255,0.45)' : 'rgba(255,222,126,0.34)'); beam.addColorStop(1, 'rgba(255,222,126,0)');
  ctx.fillStyle = beam; ctx.beginPath(); ctx.arc(x, topY + 11, 62, 0, TAU); ctx.fill();

  ctx.fillStyle = glowColor; ctx.fillRect(x - 10, topY + 3, 20, 18);
  ctx.strokeStyle = '#1e222b'; ctx.lineWidth = 1.5; ctx.strokeRect(x - 10, topY + 3, 20, 18);
  ctx.fillStyle = '#b9362f'; ctx.beginPath(); ctx.arc(x, topY + 3, 12, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#e8c470'; seg(ctx, x, topY - 9, x, topY - 22);
  if (p.hasFlag) {
    ctx.fillStyle = '#f5d888'; ctx.beginPath(); ctx.moveTo(x, topY - 22); ctx.lineTo(x - 18, topY - 17); ctx.lineTo(x, topY - 12); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#232833'; ctx.fillRect(x - 3, topY + 66, 6, 10); ctx.fillRect(x - 3, topY + 108, 6, 10);
}

function drawWarehouse(ctx, x, y, p) {
  const bw = 114; const bh = 68;
  const brick = ctx.createLinearGradient(x - bw / 2, y, x + bw / 2, y);
  if (p.brickColor === 'ochre') {
    brick.addColorStop(0, '#967236'); brick.addColorStop(0.65, '#c4984c'); brick.addColorStop(1, '#785a26');
  } else {
    brick.addColorStop(0, '#6e372a'); brick.addColorStop(0.65, '#8c4736'); brick.addColorStop(1, '#582b20');
  }
  ctx.fillStyle = brick; ctx.fillRect(x - bw / 2, y, bw, bh);

  const roofH = p.steepRoof ? 40 : 26;
  ctx.fillStyle = '#2c3545';
  ctx.beginPath(); ctx.moveTo(x - bw / 2 - 6, y); ctx.lineTo(x - bw / 2 + 12, y - roofH);
  ctx.lineTo(x + bw / 2 - 12, y - roofH); ctx.lineTo(x + bw / 2 + 6, y); ctx.closePath(); ctx.fill();

  const dormers = p.dormers ?? 2;
  const positions = dormers === 3 ? [x - 34, x, x + 34] : dormers === 1 ? [x - 24] : [x - 24, x + 24];
  for (const dx of positions) {
    ctx.fillStyle = '#4c3a32'; ctx.fillRect(dx - 9, y - 20, 18, 16);
    ctx.fillStyle = '#f2c16b'; ctx.fillRect(dx - 6, y - 17, 12, 11);
    ctx.strokeStyle = '#241c18'; ctx.lineWidth = 1.2; seg(ctx, dx, y - 17, dx, y - 6); seg(ctx, dx - 6, y - 11.5, dx + 6, y - 11.5);
  }
  for (let i = -1; i <= 1; i += 1) {
    const ax = x + i * 33;
    ctx.fillStyle = '#221714'; ctx.beginPath(); ctx.arc(ax, y + 36, 11, Math.PI, 0); ctx.lineTo(ax + 11, y + bh); ctx.lineTo(ax - 11, y + bh); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c4966e'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(ax, y + 36, 12, Math.PI, 0); ctx.stroke();
  }
}

function drawClockDial(ctx, x, y, p) {
  const r = p.radius || 22;
  if (p.withTurret) {
    ctx.fillStyle = '#6d3e2f'; ctx.fillRect(x - 26, y - 26, 52, 86);
    ctx.fillStyle = '#2c3545'; ctx.beginPath(); ctx.moveTo(x - 30, y - 26); ctx.lineTo(x, y - 56); ctx.lineTo(x + 30, y - 26); ctx.closePath(); ctx.fill();
  }
  // Supports full bezel & enamel dial glaze mutations (fixes Hall IV invisible clock diff!)
  const bezel = p.bezelColor || p.color || '#d4a64e';
  const dial = p.dialColor || (p.color === '#3b6cb5' ? '#bfe6f0' : '#f5ecd4');
  disk(ctx, x, y, r + 4, bezel);
  disk(ctx, x, y, r, dial);
  if (p.hasTicks !== false) {
    ctx.strokeStyle = '#332519'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i += 1) { const a = (i * Math.PI) / 6; seg(ctx, x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5), x + Math.cos(a) * (r - 1.2), y + Math.sin(a) * (r - 1.2)); }
  }
  const hRad = ((p.hourDeg ?? -145) * Math.PI) / 180;
  const mRad = ((p.minDeg ?? -35) * Math.PI) / 180;
  ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 2.6; seg(ctx, x, y, x + Math.cos(hRad) * (r * 0.56), y + Math.sin(hRad) * (r * 0.56));
  ctx.lineWidth = 1.8; seg(ctx, x, y, x + Math.cos(mRad) * (r * 0.8), y + Math.sin(mRad) * (r * 0.8));
  if (p.hasSecondHand) {
    ctx.strokeStyle = '#d4332a'; ctx.lineWidth = 1.6; seg(ctx, x, y, x + r * 0.85, y + r * 0.35);
  }
  disk(ctx, x, y, 2.5, '#b9362f');
}

function drawPierCrane(ctx, x, y, p) {
  const tipX = p.lowBoom ? x + 26 : x + 12;
  const tipY = p.lowBoom ? y - 16 : y - 36;
  ctx.fillStyle = '#252a33'; ctx.fillRect(x - 36, y + 26, 26, 26);
  ctx.strokeStyle = p.jibColor || '#1b1f26'; ctx.lineWidth = 5; seg(ctx, x - 24, y + 32, tipX, tipY);
  ctx.strokeStyle = p.jibColor ? '#f29e6d' : '#606b7a'; ctx.lineWidth = 2; seg(ctx, x - 30, y + 28, tipX - 6, tipY + 8);
  ctx.strokeStyle = '#d4c8b0'; ctx.lineWidth = 1.5; seg(ctx, tipX, tipY + 1, tipX, y + 12);
  if (p.hasHook !== false) {
    ctx.fillStyle = '#c89b44'; ctx.fillRect(tipX - 5, y + 8, 10, 10);
    ctx.strokeStyle = '#e8c468'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(tipX, y + 25, 7, -Math.PI * 0.4, Math.PI * 1.15); ctx.stroke();
  }
  if (p.hasCrate) {
    ctx.fillStyle = '#b57b3c'; ctx.fillRect(tipX - 11, y + 24, 22, 18);
    ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 1.4; ctx.strokeRect(tipX - 11, y + 24, 22, 18);
  }
}

function drawSchooner(ctx, x, y, p) {
  ctx.save();
  if (p.flipHull) { ctx.translate(x, y); ctx.scale(-1, 1); ctx.translate(-x, -y); }
  ctx.fillStyle = '#2b2019';
  ctx.beginPath(); ctx.moveTo(x - 48, y + 32); ctx.lineTo(x + 54, y + 32); ctx.lineTo(x + 40, y + 48); ctx.lineTo(x - 38, y + 48); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9934d'; ctx.lineWidth = 1.6; seg(ctx, x - 45, y + 36, x + 50, y + 36);
  ctx.strokeStyle = '#3b291c'; ctx.lineWidth = 3; seg(ctx, x - 10, y + 32, x - 10, y - 56); seg(ctx, x + 18, y + 32, x + 18, y - 42);
  ctx.fillStyle = p.sailColor || '#f2e6cc';
  ctx.beginPath(); ctx.moveTo(x - 8, y - 48); ctx.quadraticCurveTo(x + 16, y - 16, x + 10, y + 24); ctx.lineTo(x - 8, y + 24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(54,38,24,0.35)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#e5d4b3';
  ctx.beginPath(); ctx.moveTo(x - 12, y - 44); ctx.lineTo(x - 44, y + 24); ctx.lineTo(x - 12, y + 22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(235,214,178,0.42)'; ctx.lineWidth = 1;
  seg(ctx, x - 10, y - 54, x - 46, y + 32); seg(ctx, x - 10, y - 48, x + 18, y - 34); seg(ctx, x + 18, y - 40, x + 50, y + 32);
  const holes = p.portholes === 6 ? [-30, -18, -6, 6, 18, 30] : [-24, -4, 16, 32];
  for (const px of holes) disk(ctx, x + px, y + 41, 2.2, '#f3cb72');
  if (p.hasPennant !== false) {
    ctx.fillStyle = '#c94338'; ctx.beginPath(); ctx.moveTo(x - 10, y - 56); ctx.lineTo(x + 8, y - 52); ctx.lineTo(x - 10, y - 48); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawQuayLantern(ctx, x, y, p) {
  const dir = p.armFlip ? -1 : 1;
  ctx.strokeStyle = '#1b1d22'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y + 42); ctx.lineTo(x, y - 16); ctx.quadraticCurveTo(x, y - 28, x + dir * 12, y - 28); ctx.stroke();
  const heads = p.twinLamp ? [x + dir * 12, x - dir * 12] : [x + dir * 12];
  if (p.twinLamp) { ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.quadraticCurveTo(x, y - 28, x - dir * 12, y - 28); ctx.stroke(); }
  for (const hx of heads) {
    const glassColor = p.lit === false ? '#3a3f4a' : (p.glassColor || '#ffae42');
    if (p.lit !== false) {
      const halo = ctx.createRadialGradient(hx, y - 12, 2, hx, y - 12, 34);
      halo.addColorStop(0, glassColor); halo.addColorStop(1, 'rgba(0,0,0,0)');
      disk(ctx, hx, y - 12, 34, halo);
    }
    ctx.fillStyle = '#1e2026'; ctx.beginPath(); ctx.moveTo(hx - 8, y - 22); ctx.lineTo(hx, y - 30); ctx.lineTo(hx + 8, y - 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = glassColor; ctx.beginPath(); ctx.moveTo(hx - 7, y - 22); ctx.lineTo(hx + 7, y - 22); ctx.lineTo(hx + 4, y - 4); ctx.lineTo(hx - 4, y - 4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#1d1e22'; ctx.lineWidth = 1.5; ctx.stroke();
  }
}

function drawHarborBuoy(ctx, x, y, p) {
  const sc = p.bigBuoy ? 1.32 : 1;
  const col = p.buoyColor || '#c83f35';
  if (p.hasReflection !== false) {
    for (let i = 0; i < 6; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(214,76,62,0.45)' : 'rgba(244,218,162,0.4)';
      ctx.fillRect(x - 10 + i, y + 14 + i * 5, 20 - i * 2, 3);
    }
  }
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 4, 15, 9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#f2e4c8'; ctx.fillRect(-7, -14, 14, 18);
  ctx.fillStyle = col; ctx.fillRect(-7, -8, 14, 6);
  if (p.hasCage) { ctx.strokeStyle = '#e8c468'; ctx.lineWidth = 1.8; ctx.strokeRect(-7, -26, 14, 12); }
  disk(ctx, 0, -18, 4, '#ffd66e');
  ctx.restore();
}

function drawGullFlock(ctx, x, y, p) {
  const count = p.count ?? 2;
  const inv = p.invertArc ? -1 : 1;
  ctx.strokeStyle = p.birdColor || '#f4ead8'; ctx.lineWidth = 2.4;
  const offsets = [[0, 0, 12], [26, -12, 10], [-22, -8, 11]];
  for (let i = 0; i < count; i += 1) {
    const [ox, oy, span] = offsets[i];
    ctx.beginPath();
    ctx.moveTo(x + ox - span, y + oy + 2 * inv);
    ctx.quadraticCurveTo(x + ox - span * 0.4, y + oy - 7 * inv, x + ox, y + oy);
    ctx.quadraticCurveTo(x + ox + span * 0.4, y + oy - 7 * inv, x + ox + span, y + oy + 2 * inv);
    ctx.stroke();
  }
}

function drawCuratorSeal(ctx, x, y, p) {
  if (!p.visible) return;
  ctx.save(); ctx.translate(x, y); if (p.tilted) ctx.rotate(Math.PI);
  disk(ctx, 0, 0, 12.5, p.sealColor || '#b42c2a');
  ctx.strokeStyle = '#f3d27a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#f3d27a'; ctx.font = 'bold 10px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('K', 0, 0.5);
  ctx.restore();
}

function drawDockBollard(ctx, x, y, p) {
  const h = p.tall ? 36 : 20;
  ctx.fillStyle = p.bollardColor || '#252930'; ctx.fillRect(x - 10, y - h + 16, 20, h);
  ctx.fillStyle = p.bollardColor ? '#f0c670' : '#474f5c'; ctx.beginPath(); ctx.ellipse(x, y - h + 16, 12, 4.5, 0, 0, TAU); ctx.fill();
  if (p.hasRope !== false) { ctx.strokeStyle = '#b89460'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y - h + 25, 11, 0, Math.PI); ctx.stroke(); }
  if (p.hasCapPin) {
    disk(ctx, x, y - h + 7, 7, '#a82c26');
    disk(ctx, x, y - h + 7, 3.2, '#ffe082');
  }
}

function drawGobletVessel(ctx, x, y, p) {
  const s = p.scale || 1;
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = p.color || '#d4a64a';
  ctx.beginPath(); ctx.ellipse(0, 32, 18, 6, 0, 0, TAU); ctx.fill();
  ctx.fillRect(-3.5, 4, 7, 28);
  ctx.beginPath(); ctx.moveTo(-20, -24); ctx.quadraticCurveTo(-18, 10, 0, 10); ctx.quadraticCurveTo(18, 10, 20, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,248,225,0.45)'; ctx.fillRect(-12, -20, 4, 22);
  ctx.strokeStyle = '#3b2412'; ctx.lineWidth = 2;
  for (let i = 0; i < (p.rings ?? 3); i += 1) seg(ctx, -16 + i, -14 + i * 7, 16 - i, -14 + i * 7);
  if (p.hasGem) disk(ctx, 0, -6, 5, '#e0423b');
}

function drawCandelabra(ctx, x, y, p) {
  ctx.fillStyle = p.metalColor || '#cfa04c'; ctx.fillRect(x - 3, y - 16, 6, 56); ctx.fillRect(x - 18, y + 36, 36, 6);
  const arms = p.arms ?? 3;
  const xs = arms === 2 ? [x - 24, x + 24] : arms === 4 ? [x - 28, x - 10, x + 10, x + 28] : [x - 24, x, x + 24];
  ctx.strokeStyle = p.metalColor || '#cfa04c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 26, y - 14); ctx.quadraticCurveTo(x, y + 10, x + 26, y - 14); ctx.stroke();
  for (const cx of xs) {
    ctx.fillStyle = '#f5ebd6'; ctx.fillRect(cx - 4, y - 34, 8, 22);
    ctx.fillStyle = p.flameColor || '#ffbe47'; ctx.beginPath(); ctx.ellipse(cx, y - 41, 4.5, 8, 0, 0, TAU); ctx.fill();
  }
}

function drawAstrolabe(ctx, x, y, p) {
  ctx.strokeStyle = p.color || '#e3ba60'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 32, 0, TAU); ctx.stroke();
  if (p.hasInnerRing !== false) { ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.stroke(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(((p.angleDeg ?? 25) * Math.PI) / 180);
  ctx.strokeStyle = '#f5dc93'; ctx.lineWidth = 2.4; seg(ctx, -36, 0, 36, 0);
  ctx.fillStyle = '#d9534f'; ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(26, -5); ctx.lineTo(26, 5); ctx.closePath(); ctx.fill();
  if (p.hasCrossBar) { ctx.strokeStyle = '#f5dc93'; seg(ctx, 0, -30, 0, 30); }
  ctx.restore();
}

function drawBotanicalBloom(ctx, x, y, p) {
  const petals = p.petals ?? 6; const flip = p.flip ? -1 : 1;
  ctx.strokeStyle = '#3f6b3e'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(x, y + 48); ctx.quadraticCurveTo(x + flip * 10, y + 18, x, y); ctx.stroke();
  if (p.hasLeaf !== false) { ctx.fillStyle = '#4e8248'; ctx.beginPath(); ctx.ellipse(x + flip * 16, y + 24, 14, 6, flip * 0.4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = p.petalColor || '#d4524c';
  for (let i = 0; i < petals; i += 1) { const a = (i * TAU) / petals; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 14, y + Math.sin(a) * 14, 11, 6, a, 0, TAU); ctx.fill(); }
  disk(ctx, x, y, 7, '#f3cc5a');
}

function drawViolinProp(ctx, x, y, p) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(((p.angleDeg ?? -12) * Math.PI) / 180);
  ctx.fillStyle = p.color || '#9c4c24';
  ctx.beginPath(); ctx.ellipse(0, -14, 16, 19, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 14, 21, 22, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#241711'; ctx.fillRect(-3.5, -52, 7, 46);
  ctx.strokeStyle = '#f2d99b'; ctx.lineWidth = 1.2;
  for (let i = 0; i < (p.strings ?? 4); i += 1) seg(ctx, -4 + i * 2.5, -48, -4 + i * 2.5, 26);
  if (p.hasBow) { ctx.strokeStyle = '#f5d888'; ctx.lineWidth = 2.2; seg(ctx, -26, 26, 26, -34); }
  ctx.restore();
}

function drawAlembicFlask(ctx, x, y, p) {
  const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  disk(ctx, 0, 10, 22, 'rgba(210,235,245,0.22)');
  ctx.fillStyle = p.liquidColor || '#3bc4a3'; ctx.beginPath(); ctx.arc(0, 10, 18, 0.15, Math.PI - 0.15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(230,245,255,0.72)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 10, 22, 0, TAU); ctx.stroke();
  ctx.strokeRect(-6, -34, 12, 24);
  if (p.hasCork !== false) { ctx.fillStyle = '#9c6e42'; ctx.fillRect(-5, -40, 10, 8); }
  if (p.hasSpout) { ctx.strokeStyle = 'rgba(230,245,255,0.85)'; seg(ctx, 6, -24, 28, -8); }
  ctx.restore();
}

function drawMosaicMedallion(ctx, x, y, p) {
  const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  disk(ctx, 0, 0, 28, p.color || '#28568c');
  ctx.strokeStyle = '#f0ca63'; ctx.lineWidth = 3; ctx.stroke();
  const rays = p.rays ?? 8;
  for (let i = 0; i < rays; i += 1) { const a = (i * TAU) / rays; seg(ctx, Math.cos(a) * 8, Math.sin(a) * 8, Math.cos(a) * 23, Math.sin(a) * 23); }
  ctx.restore();
}

function drawSteamLocomotive(ctx, x, y, p) {
  ctx.save(); if (p.flipLoco) { ctx.translate(x, y); ctx.scale(-1, 1); ctx.translate(-x, -y); }
  ctx.fillStyle = '#222832'; ctx.fillRect(x - 46, y - 16, 62, 26);
  ctx.fillStyle = p.cabColor || '#8f3028'; ctx.fillRect(x + 14, y - 28, 28, 38);
  ctx.fillStyle = '#f3cb6b'; ctx.fillRect(x + 20, y - 22, 16, 12);
  ctx.fillStyle = '#1b1f26'; ctx.fillRect(x - 38, y - 36, 10, 22);
  if (p.hasHeadlamp) disk(ctx, x - 48, y - 8, 5, '#ffe57d');
  ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2.6;
  for (let i = 0; i < (p.wheels ?? 3); i += 1) { ctx.beginPath(); ctx.arc(x - 32 + i * 24, y + 14, 9, 0, TAU); ctx.stroke(); }
  ctx.restore();
}

function drawGondola(ctx, x, y, p) {
  ctx.save(); if (p.flipCraft) { ctx.translate(x, y); ctx.scale(-1, 1); ctx.translate(-x, -y); }
  ctx.fillStyle = '#161920';
  ctx.beginPath(); ctx.moveTo(x - 48, y + 2); ctx.quadraticCurveTo(x, y + 22, x + 50, y); ctx.lineTo(x + 42, y + 14); ctx.quadraticCurveTo(x, y + 26, x - 40, y + 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = p.canopyColor || '#9e2c2e'; ctx.fillRect(x - 16, y - 12, 28, 16);
  if (p.hasLantern !== false) disk(ctx, x - 38, y - 4, 5.5, '#ffd46e');
  if (p.hasOar) { ctx.strokeStyle = '#e5be67'; ctx.lineWidth = 2.5; seg(ctx, x + 16, y + 4, x + 44, y - 22); }
  ctx.restore();
}

function drawToriiGate(ctx, x, y, p) {
  ctx.fillStyle = p.color || '#c93a2b';
  ctx.fillRect(x - 28, y - 24, 8, 66); ctx.fillRect(x + 20, y - 24, 8, 66); ctx.fillRect(x - 38, y - 28, 76, 8);
  if (p.hasLowerBeam !== false) ctx.fillRect(x - 32, y - 12, 64, 6);
  if (p.hasPlaque) { ctx.fillStyle = '#1d1814'; ctx.fillRect(x - 6, y - 24, 12, 14); ctx.strokeStyle = '#f5d888'; ctx.strokeRect(x - 6, y - 24, 12, 14); }
}
