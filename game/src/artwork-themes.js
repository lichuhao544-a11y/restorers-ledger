/**
 * THE RESTORER'S LEDGER — 12 Museum Hall Oil-Painting Backdrops & Rich Prop Primitives
 *
 * Delegates flagship Impressionist Harbor (Hall VIII), Edo Ukiyo-e (Hall X), and
 * Renaissance Celestial Atlas (Hall V) scenes to painterly-art.js while providing
 * high-craft layered oil backdrops and cohesive museum props across all 12 halls.
 */

import { CANVAS_SIZE } from './constants.js';
import {
  drawArmillarySphere,
  drawBrassTelescope,
  drawBridgePost,
  drawCelestialBackdrop,
  drawCometGlyph,
  drawCompassRose,
  drawConstellationChart,
  drawCraneFlock,
  drawHourglassProp,
  drawMoonPhases,
  drawPagodaTower,
  drawPainterlyHarborBackdrop,
  drawPineBough,
  drawQuillInkwell,
  drawSaturnOrrery,
  drawSextantTool,
  drawStoneLantern,
  drawUkiyoeBackdrop,
  drawUkiyoeBoat,
  drawUkiyoeCartouche,
  drawUkiyoeSun,
  paintOilBrushTexture,
} from './painterly-art.js';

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
    gc.fillStyle = 'rgba(255,244,220,0.032)';
    for (let y = 0; y < 24; y += 3) gc.fillRect(0, y, 24, 1);
    gc.fillStyle = 'rgba(18,12,8,0.042)';
    for (let x = 0; x < 24; x += 4) gc.fillRect(x, 0, 1, 24);
    cachedGrainCanvas = g;
  }
  return cachedGrainCanvas ? ctx.createPattern(cachedGrainCanvas, 'repeat') : null;
}

export function drawHallBackdrop(ctx, hallId, variant, rng) {
  if (hallId === 8) return drawPainterlyHarborBackdrop(ctx, variant, rng);
  if (hallId === 10) return drawUkiyoeBackdrop(ctx, variant, rng);
  if (hallId === 5) return drawCelestialBackdrop(ctx, variant, rng);

  ctx.save();
  const shift = ((variant % 4) - 1.5) * 8;
  const palettes = {
    1: ['#1a120d', '#382419', '#4f3321', '#22150e'],
    2: ['#0c1528', '#1a2f52', '#263c5e', '#111f36'],
    3: ['#ece2c9', '#dfd1ae', '#d1be96', '#e4d7b7'],
    4: ['#19130e', '#33251a', '#4d3926', '#1f1610'],
    6: ['#261015', '#4c1e28', '#632c35', '#210e13'],
    7: ['#151422', '#2a2642', '#393356', '#1a1729'],
    9: ['#122620', '#21473c', '#326655', '#172e27'],
    11: ['#3d2b12', '#6e4e1c', '#997128', '#2a1c0c'],
    12: ['#1a2334', '#4b5266', '#9a6853', '#232a36'],
  };
  const pal = palettes[hallId] || palettes[1];
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, pal[0]); bg.addColorStop(0.45, pal[1]); bg.addColorStop(0.75, pal[2]); bg.addColorStop(1, pal[3]);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  if (hallId === 1) {
    drawDraperyFolds(ctx, 0, 0, 185, 276, 'rgba(98,24,28,0.52)');
    ctx.fillStyle = '#362216'; ctx.fillRect(0, 276, W, H - 276);
    ctx.fillStyle = '#63432b'; ctx.fillRect(0, 274, W, 8);
    const light = ctx.createRadialGradient(270 + shift, 190, 20, 270 + shift, 210, 270);
    light.addColorStop(0, 'rgba(255,220,152,0.26)'); light.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = light; ctx.fillRect(0, 0, W, H);
  } else if (hallId === 2) {
    drawMoonAndStars(ctx, 435 + shift, 68, 22, rng);
    ctx.fillStyle = '#19273d'; ctx.fillRect(0, 118, 175, 168); ctx.fillRect(365, 108, 191, 178);
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        ctx.fillStyle = (row + col) % 3 === 0 ? 'rgba(246,194,104,0.82)' : 'rgba(18,28,46,0.72)';
        ctx.fillRect(20 + col * 36, 138 + row * 40, 16, 24);
        ctx.fillRect(386 + col * 38, 130 + row * 40, 16, 24);
      }
    }
    ctx.fillStyle = '#3e4659';
    ctx.beginPath(); ctx.moveTo(158, 268); ctx.lineTo(382, 268); ctx.lineTo(382, 296); ctx.quadraticCurveTo(270, 226, 158, 296); ctx.closePath(); ctx.fill();
    const canal = ctx.createLinearGradient(0, 282, 0, H); canal.addColorStop(0, '#192e4a'); canal.addColorStop(1, '#0b1524');
    ctx.fillStyle = canal; ctx.fillRect(0, 282, W, H - 282);
  } else if (hallId === 3) {
    ctx.strokeStyle = 'rgba(72,56,38,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.lineWidth = 1; ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.strokeStyle = 'rgba(92,74,52,0.12)';
    for (let x = 60; x < W - 40; x += 48) seg(ctx, x, 26, x, H - 26);
    for (let y = 60; y < H - 40; y += 48) seg(ctx, 26, y, W - 26, y);
  } else if (hallId === 4) {
    ctx.strokeStyle = 'rgba(218,174,94,0.18)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i += 1) ctx.strokeRect(20 + i * 134, 24, 118, 232);
    ctx.fillStyle = '#382518'; ctx.fillRect(0, 272, W, H - 272);
    ctx.fillStyle = '#6b4c30'; ctx.fillRect(0, 270, W, 7);
  } else if (hallId === 6) {
    drawDraperyFolds(ctx, 0, 0, 125, 290, 'rgba(130,30,42,0.58)');
    drawDraperyFolds(ctx, W - 125, 0, 125, 290, 'rgba(130,30,42,0.58)');
    ctx.strokeStyle = 'rgba(224,179,94,0.3)'; ctx.lineWidth = 2; ctx.strokeRect(138, 26, W - 276, 224);
    ctx.fillStyle = '#3d2518'; ctx.fillRect(0, 286, W, H - 286);
  } else if (hallId === 7) {
    for (let y = 64; y <= 214; y += 50) {
      ctx.fillStyle = '#232036'; ctx.fillRect(28, y, W - 56, 8);
      for (let bx = 42; bx < W - 64; bx += 22) { ctx.fillStyle = ['#6e2b30', '#2b4d5c', '#5c4928', '#3d2c54'][(bx + y) % 4]; ctx.fillRect(bx, y - 34, 15, 34); }
    }
    ctx.fillStyle = '#30231b'; ctx.fillRect(0, 276, W, H - 276);
  } else if (hallId === 9) {
    ctx.strokeStyle = 'rgba(214,232,222,0.3)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i += 1) { const x = 30 + i * 62; ctx.beginPath(); ctx.moveTo(x, 278); ctx.quadraticCurveTo(x, 60, W / 2, 18); ctx.stroke(); }
    for (let y = 78; y <= 240; y += 54) seg(ctx, 20, y, W - 20, y);
    ctx.fillStyle = '#2a332d'; ctx.fillRect(0, 278, W, H - 278);
  } else if (hallId === 11) {
    ctx.fillStyle = 'rgba(240,200,92,0.16)';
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
  paintOilBrushTexture(ctx, rng, 0.03);
  ctx.restore();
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
    // Flagship Harbor Archives props (upgraded painterly rendering)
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
    // Dedicated Edo Ukiyo-e props (Hall X)
    case 'ukiyoe_sun': drawUkiyoeSun(ctx, prop.x, prop.y, p); break;
    case 'pine_bough': drawPineBough(ctx, prop.x, prop.y, p); break;
    case 'crane_flock': drawCraneFlock(ctx, prop.x, prop.y, p); break;
    case 'ukiyoe_boat': drawUkiyoeBoat(ctx, prop.x, prop.y, p); break;
    case 'stone_lantern': drawStoneLantern(ctx, prop.x, prop.y, p); break;
    case 'pagoda_tower': drawPagodaTower(ctx, prop.x, prop.y, p); break;
    case 'ukiyoe_cartouche': drawUkiyoeCartouche(ctx, prop.x, prop.y, p); break;
    case 'bridge_post': drawBridgePost(ctx, prop.x, prop.y, p); break;
    case 'torii_gate': drawToriiGate(ctx, prop.x, prop.y, p); break;
    // Dedicated Celestial Atlas props (Hall V)
    case 'armillary_sphere': drawArmillarySphere(ctx, prop.x, prop.y, p); break;
    case 'compass_rose': drawCompassRose(ctx, prop.x, prop.y, p); break;
    case 'moon_phases': drawMoonPhases(ctx, prop.x, prop.y, p); break;
    case 'constellation_chart': drawConstellationChart(ctx, prop.x, prop.y, p); break;
    case 'brass_telescope': drawBrassTelescope(ctx, prop.x, prop.y, p); break;
    case 'sextant_tool': drawSextantTool(ctx, prop.x, prop.y, p); break;
    case 'comet_glyph': drawCometGlyph(ctx, prop.x, prop.y, p); break;
    case 'saturn_orrery': drawSaturnOrrery(ctx, prop.x, prop.y, p); break;
    case 'hourglass_prop': drawHourglassProp(ctx, prop.x, prop.y, p); break;
    case 'quill_inkwell': drawQuillInkwell(ctx, prop.x, prop.y, p); break;
    // Cohesive Museum Collection props (other halls)
    case 'goblet_vessel': drawGobletVessel(ctx, prop.x, prop.y, p); break;
    case 'candelabra': drawCandelabra(ctx, prop.x, prop.y, p); break;
    case 'astrolabe': drawArmillarySphere(ctx, prop.x, prop.y, { ...p, scale: 0.72 }); break;
    case 'botanical_bloom': drawBotanicalBloom(ctx, prop.x, prop.y, p); break;
    case 'violin_prop': drawViolinProp(ctx, prop.x, prop.y, p); break;
    case 'alembic_flask': drawAlembicFlask(ctx, prop.x, prop.y, p); break;
    case 'mosaic_arch': drawMosaicMedallion(ctx, prop.x, prop.y, p); break;
    case 'steam_loco': drawSteamLocomotive(ctx, prop.x, prop.y, p); break;
    case 'gondola_craft': drawGondola(ctx, prop.x, prop.y, p); break;
    case 'ornate_urn': drawOrnateUrn(ctx, prop.x, prop.y, p); break;
    default: drawGobletVessel(ctx, prop.x, prop.y, p); break;
  }
  ctx.restore();
}

// ---------- Painterly Harbor Archives Flagship Props (Rich Shading, Rim Light, Masonry & Timber) ----------

function drawWaterTower(ctx, x, y, p) {
  const tankW = p.wideTank ? 86 : 72;
  const halfW = tankW * 0.5;
  const tankH = 66;
  // Ground cast shadow on stone embankment
  ctx.fillStyle = 'rgba(12, 9, 7, 0.44)';
  ctx.beginPath(); ctx.ellipse(x + 4, y + 108, 46, 7, 0, 0, TAU); ctx.fill();

  // Heavy weathered timber trestle legs with warm sunset rim edge on right side
  const legs = [[x - 24, y + 32, x - 37, y + 108], [x, y + 32, x, y + 108], [x + 24, y + 32, x + 37, y + 108]];
  for (const [x1, y1, x2, y2] of legs) {
    ctx.strokeStyle = '#261912'; ctx.lineWidth = 6.2; seg(ctx, x1, y1, x2, y2);
    ctx.strokeStyle = '#734d32'; ctx.lineWidth = 1.6; seg(ctx, x1 + 2, y1, x2 + 2, y2);
  }
  // Cross-braced X struts + horizontal tie beam + iron gusset bolts
  ctx.strokeStyle = '#443022'; ctx.lineWidth = 2.4;
  seg(ctx, x - 27, y + 40, x + 33, y + 74); seg(ctx, x + 27, y + 40, x - 33, y + 74);
  seg(ctx, x - 32, y + 74, x + 36, y + 104); seg(ctx, x + 32, y + 74, x - 36, y + 104);
  ctx.fillStyle = '#3b291d'; ctx.fillRect(x - 35, y + 72, 70, 4.5);
  for (const bx of [x - 29, x, x + 29]) disk(ctx, bx, y + 74, 2, '#1a1d22');

  // Maintenance wooden ladder leaning against right trestle frame (breaks rigid symmetry)
  ctx.strokeStyle = '#4f3522'; ctx.lineWidth = 2.1;
  seg(ctx, x + 31, y + 29, x + 44, y + 107);
  seg(ctx, x + 39, y + 29, x + 52, y + 107);
  ctx.lineWidth = 1.4;
  for (let r = 0; r < 8; r += 1) {
    const t = (r + 0.6) / 8.6;
    seg(ctx, x + 31 + t * 13, y + 29 + t * 78, x + 39 + t * 13, y + 29 + t * 78);
  }

  // Central vertical cast-iron riser pipe + flange collar beneath tank
  const pipe = ctx.createLinearGradient(x - 6, y, x + 6, y);
  pipe.addColorStop(0, '#272a30'); pipe.addColorStop(0.65, '#6e7684'); pipe.addColorStop(1, '#1e2127');
  ctx.fillStyle = pipe; ctx.fillRect(x - 5, y + 34, 10, 72);
  ctx.fillStyle = '#2e333c'; ctx.fillRect(x - 7, y + 60, 14, 3); ctx.fillRect(x - 7, y + 86, 14, 3);

  // Corbeled timber catwalk balcony & railing beneath redwood vat
  ctx.fillStyle = '#4c3424'; ctx.fillRect(x - halfW - 10, y + 28, tankW + 20, 7);
  ctx.fillStyle = '#2b1c13';
  for (let cx = x - halfW - 6; cx <= x + halfW + 6; cx += 16) {
    ctx.beginPath(); ctx.moveTo(cx, y + 35); ctx.lineTo(cx + 5, y + 35); ctx.lineTo(cx + 2, y + 42); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#231710'; ctx.lineWidth = 1.2;
  seg(ctx, x - halfW - 9, y + 18, x + halfW + 9, y + 18);
  for (let rx = x - halfW - 8; rx <= x + halfW + 8; rx += 11) seg(ctx, rx, y + 18, rx, y + 29);

  // Curved cylindrical redwood stave vat (organic rounded bottom lip + sunlit warm right cheek)
  const tankGrad = ctx.createLinearGradient(x - halfW, y, x + halfW, y);
  tankGrad.addColorStop(0.0, '#3a2419');
  tankGrad.addColorStop(0.24, '#6d442b');
  tankGrad.addColorStop(0.60, '#9d6440');
  tankGrad.addColorStop(0.86, '#d4945e');
  tankGrad.addColorStop(1.0, '#6a4028');
  ctx.fillStyle = tankGrad;
  ctx.beginPath();
  ctx.moveTo(x - halfW, y - 34);
  ctx.lineTo(x + halfW, y - 34);
  ctx.lineTo(x + halfW, y + 29);
  ctx.quadraticCurveTo(x, y + 37, x - halfW, y + 29);
  ctx.closePath();
  ctx.fill();

  // Individual varied-tone weathered redwood staves & moisture drips under eaves
  for (let i = 0; i < Math.floor(tankW / 6); i += 1) {
    const sx = x - halfW + i * 6;
    if (i % 3 === 0) {
      ctx.fillStyle = 'rgba(34, 18, 10, 0.14)';
      ctx.fillRect(sx, y - 34, 5.5, tankH - 2);
    } else if (i % 4 === 1) {
      ctx.fillStyle = 'rgba(246, 188, 124, 0.08)';
      ctx.fillRect(sx, y - 34, 5.5, tankH - 2);
    }
    ctx.strokeStyle = 'rgba(24, 14, 8, 0.44)'; ctx.lineWidth = 0.95;
    seg(ctx, sx, y - 34, sx, y + 30 + Math.sin((i / (tankW / 6)) * Math.PI) * 3.5);
  }
  ctx.fillStyle = 'rgba(16, 10, 7, 0.30)'; ctx.fillRect(x - halfW, y - 34, tankW, 8);

  // Weathered timber water-level gauge board on left tank edge
  ctx.fillStyle = '#ddd0b2'; ctx.fillRect(x - halfW + 5, y - 22, 4.5, 42);
  ctx.fillStyle = '#241c18';
  for (let gy = y - 18; gy <= y + 16; gy += 6) ctx.fillRect(x - halfW + 5.5, gy, 3.2, 1.3);

  // Curved cylindrical iron tension hoops with lug bolts & metallic glint (KEY DIFFERENCE TARGET: 3 → 2)
  const hoops = p.hoops ?? 3;
  const hoopYs = hoops === 2 ? [y - 20, y + 17] : hoops === 4 ? [y - 24, y - 9, y + 7, y + 22] : [y - 22, y - 2, y + 19];
  for (const hy of hoopYs) {
    const curve = 4.6;
    // Drop shadow under curved hoop
    ctx.strokeStyle = 'rgba(12, 8, 6, 0.48)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(x - halfW - 1, hy + 4); ctx.quadraticCurveTo(x, hy + 4 + curve, x + halfW + 1, hy + 4); ctx.stroke();
    // Main forged dark iron band curving around cylindrical barrel
    ctx.strokeStyle = '#1b1f26'; ctx.lineWidth = 5.0;
    ctx.beginPath(); ctx.moveTo(x - halfW - 1.5, hy + 1); ctx.quadraticCurveTo(x, hy + 1 + curve, x + halfW + 1.5, hy + 1); ctx.stroke();
    // Specular metallic highlight arc
    ctx.strokeStyle = '#cad4de'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(x - halfW + 2, hy - 0.3); ctx.quadraticCurveTo(x + 4, hy - 0.3 + curve, x + halfW - 2, hy - 0.3); ctx.stroke();
    // Side turnbuckle lug rivet
    ctx.fillStyle = '#3c434f'; ctx.fillRect(x + halfW - 5, hy - 1.5, 5, 5);
  }

  // Conical weathered slate-shingle roof with gently flared eaves & warm sunset rim
  const roofGrad = ctx.createLinearGradient(x - 42, y - 66, x + 44, y - 34);
  if (p.roofColor === 'crimson') {
    roofGrad.addColorStop(0, '#5a181c'); roofGrad.addColorStop(0.62, '#ae3732'); roofGrad.addColorStop(1, '#f2a46f');
  } else {
    roofGrad.addColorStop(0, '#1e2736'); roofGrad.addColorStop(0.58, '#46566e'); roofGrad.addColorStop(0.90, '#b57e58'); roofGrad.addColorStop(1, '#f4bc78');
  }
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(x - halfW - 11, y - 32);
  ctx.quadraticCurveTo(x - halfW * 0.45, y - 44, x, y - 68);
  ctx.quadraticCurveTo(x + halfW * 0.45, y - 44, x + halfW + 11, y - 32);
  ctx.quadraticCurveTo(x, y - 27, x - halfW - 11, y - 32);
  ctx.closePath();
  ctx.fill();
  // Shingle arc courses + sunlit golden edge
  ctx.strokeStyle = 'rgba(18, 22, 30, 0.42)'; ctx.lineWidth = 1;
  for (let row = 1; row <= 4; row += 1) {
    const ry = y - 67 + row * 8.2;
    const hw = (row / 4.4) * (halfW + 9);
    ctx.beginPath(); ctx.moveTo(x - hw, ry); ctx.quadraticCurveTo(x, ry + 2.8, x + hw, ry); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 224, 158, 0.42)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x, y - 68); ctx.quadraticCurveTo(x + halfW * 0.45, y - 44, x + halfW + 10, y - 32); ctx.stroke();
}

function drawWeathervane(ctx, x, y, p) {
  const dir = p.flip ? -1 : 1;
  const col = p.vaneColor || '#e2bc6b';
  ctx.strokeStyle = col; ctx.lineWidth = 2.4;
  seg(ctx, x, y + 18, x, y - 10); seg(ctx, x - 16, y, x + 16, y);
  if (p.hasRing) { ctx.strokeStyle = '#f5d888'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = p.vaneColor ? col : '#f7d98b';
  ctx.beginPath(); ctx.moveTo(x + dir * 20, y); ctx.lineTo(x + dir * 10, y - 6); ctx.lineTo(x + dir * 10, y + 6); ctx.closePath(); ctx.fill();
  if (p.hasTail !== false) { ctx.fillStyle = p.vaneColor ? col : '#c9933c'; ctx.fillRect(x - dir * 18, y - 4, dir * 8, 8); }
}

function drawLighthouse(ctx, x, y, p) {
  const topY = y - 82; const botY = y + 92;
  // Tapered whitewashed stone lighthouse tower with strong warm sunset left rim & cool twilight right shadow
  const grad = ctx.createLinearGradient(x - 24, y, x + 24, y);
  grad.addColorStop(0.0, '#f8d8a8');
  grad.addColorStop(0.28, '#f5ecd9');
  grad.addColorStop(0.68, '#bfb3a0');
  grad.addColorStop(1.0, '#625c58');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x - 14, topY + 26); ctx.lineTo(x + 14, topY + 26);
  ctx.quadraticCurveTo(x + 18, y + 12, x + 26, botY);
  ctx.quadraticCurveTo(x, botY + 3, x - 26, botY);
  ctx.quadraticCurveTo(x - 18, y + 12, x - 14, topY + 26);
  ctx.closePath();
  ctx.fill();

  // Curved cylindrical crimson daymark bands following tower perspective (KEY DIFFERENCE TARGET: 3 → 2)
  const bandCount = p.bands ?? 3;
  const bandYs = bandCount === 2 ? [topY + 46, topY + 122] : [topY + 42, topY + 86, topY + 130];
  for (const by of bandYs) {
    const t0 = (by - topY) / (botY - topY);
    const t1 = (by + 16 - topY) / (botY - topY);
    const hw0 = 13.5 + t0 * 12;
    const hw1 = 13.5 + t1 * 12;
    const dip = 2.6 + t0 * 1.4;
    const bg = ctx.createLinearGradient(x - hw1, by, x + hw1, by);
    bg.addColorStop(0, '#e35a44'); bg.addColorStop(0.45, '#bd342b'); bg.addColorStop(1, '#681c18');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(x - hw0, by);
    ctx.quadraticCurveTo(x, by + dip, x + hw0, by);
    ctx.lineTo(x + hw1, by + 16);
    ctx.quadraticCurveTo(x, by + 16 + dip, x - hw1, by + 16);
    ctx.closePath();
    ctx.fill();
  }
  // Curved weathered stone course mortar lines & subtle salt weathering
  ctx.strokeStyle = 'rgba(30, 25, 22, 0.20)'; ctx.lineWidth = 0.8;
  for (let my = topY + 34; my < botY - 4; my += 14) {
    const hw = 13.5 + ((my - topY) / (botY - topY)) * 12;
    ctx.beginPath(); ctx.moveTo(x - hw, my); ctx.quadraticCurveTo(x, my + 2.4, x + hw, my); ctx.stroke();
  }

  // Corbeled cast-iron gallery deck + stone brackets + delicate balustrade railing
  ctx.fillStyle = '#2d333f';
  for (let bx = x - 16; bx <= x + 16; bx += 8) {
    ctx.beginPath(); ctx.moveTo(bx - 1.5, topY + 26); ctx.lineTo(bx + 1.5, topY + 26); ctx.lineTo(bx, topY + 33); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#1e242e'; ctx.fillRect(x - 20, topY + 21, 40, 5.5);
  ctx.strokeStyle = '#475366'; ctx.lineWidth = 1.2;
  seg(ctx, x - 20, topY + 14, x + 20, topY + 14);
  for (let rx = x - 18; rx <= x + 18; rx += 6) seg(ctx, rx, topY + 14, rx, topY + 21);

  // Sweeping twin Fresnel searchlight cones across dusk sky
  const glowColor = p.beaconColor || '#ffe48a';
  const beamDir = p.beamEast ? 1 : -1;
  const sweep = ctx.createLinearGradient(x + beamDir * 8, topY + 11, x + beamDir * 170, topY - 28);
  sweep.addColorStop(0, p.beaconColor === '#b366ff' ? 'rgba(179,102,255,0.48)' : 'rgba(255,232,148,0.36)');
  sweep.addColorStop(0.55, p.beaconColor === '#b366ff' ? 'rgba(179,102,255,0.16)' : 'rgba(255,216,120,0.13)');
  sweep.addColorStop(1, 'rgba(255,232,148,0)');
  ctx.fillStyle = sweep;
  ctx.beginPath(); ctx.moveTo(x + beamDir * 8, topY + 6); ctx.lineTo(x + beamDir * 170, topY - 36);
  ctx.lineTo(x + beamDir * 170, topY + 28); ctx.lineTo(x + beamDir * 8, topY + 18); ctx.closePath(); ctx.fill();

  // Warm lantern room halo + Fresnel glass panes + verdigris copper cupola
  const beam = ctx.createRadialGradient(x, topY + 11, 2, x, topY + 11, 68);
  beam.addColorStop(0, glowColor); beam.addColorStop(0.35, p.beaconColor === '#b366ff' ? 'rgba(179,102,255,0.45)' : 'rgba(255,222,126,0.38)'); beam.addColorStop(1, 'rgba(255,222,126,0)');
  disk(ctx, x, topY + 11, 68, beam);

  ctx.fillStyle = glowColor; ctx.fillRect(x - 10, topY + 3, 20, 18);
  ctx.strokeStyle = '#1b2029'; ctx.lineWidth = 1.3; ctx.strokeRect(x - 10, topY + 3, 20, 18);
  seg(ctx, x - 3.5, topY + 3, x - 3.5, topY + 21); seg(ctx, x + 3.5, topY + 3, x + 3.5, topY + 21);
  seg(ctx, x - 10, topY + 12, x + 10, topY + 12);

  const domeG = ctx.createLinearGradient(x - 12, topY, x + 12, topY);
  domeG.addColorStop(0, '#c44637'); domeG.addColorStop(0.55, '#9d2d25'); domeG.addColorStop(1, '#4f1814');
  ctx.fillStyle = domeG; ctx.beginPath(); ctx.arc(x, topY + 3, 12.2, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#f2cc72'; ctx.lineWidth = 1.6; seg(ctx, x, topY - 9, x, topY - 23);
  if (p.hasFlag) {
    ctx.fillStyle = '#f5d888'; ctx.beginPath(); ctx.moveTo(x, topY - 22); ctx.lineTo(x - 18, topY - 17); ctx.lineTo(x, topY - 12); ctx.closePath(); ctx.fill();
  }
  // Recessed deep stone tower windows with sunlit limestone sill
  for (const wy of [topY + 66, topY + 108]) {
    ctx.fillStyle = '#1c222e'; ctx.fillRect(x - 3.5, wy, 7, 11);
    ctx.fillStyle = '#eedcc0'; ctx.fillRect(x - 4.5, wy + 11, 9, 2);
  }
}

function drawWarehouse(ctx, x, y, p) {
  const bw = 118; const bh = 68;
  // Weathered brick chimney & soft drifting watercolor twilight smoke plume (not geometric balls)
  ctx.fillStyle = '#5e2f23'; ctx.fillRect(x - bw / 2 + 12, y - 42, 12, 24);
  ctx.fillStyle = '#3b1e16'; ctx.fillRect(x - bw / 2 + 10, y - 44, 16, 4);
  const wisps = [[18, -47, 7, 3.5, 0.22], [27, -53, 12, 5, 0.16], [40, -59, 17, 6, 0.11], [56, -63, 22, 6.5, 0.06]];
  for (const [wx, wy, rx, ry, a] of wisps) {
    const sg = ctx.createRadialGradient(x - bw / 2 + wx, y + wy, 1, x - bw / 2 + wx, y + wy, rx);
    sg.addColorStop(0, `rgba(232, 214, 198, ${a})`);
    sg.addColorStop(1, 'rgba(232, 214, 198, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.ellipse(x - bw / 2 + wx, y + wy, rx, ry, -0.2, 0, TAU); ctx.fill();
  }

  // Weathered multi-tone brick masonry facade with sunset warm west face
  const brick = ctx.createLinearGradient(x - bw / 2, y, x + bw / 2, y);
  if (p.brickColor === 'ochre') {
    brick.addColorStop(0, '#b28741'); brick.addColorStop(0.55, '#c8994a'); brick.addColorStop(1, '#6c5023');
  } else {
    brick.addColorStop(0, '#8f4734'); brick.addColorStop(0.55, '#76392a'); brick.addColorStop(1, '#442018');
  }
  ctx.fillStyle = brick; ctx.fillRect(x - bw / 2, y, bw, bh);
  // Hand-laid varied brick texture courses & subtle damp moss near plinth
  for (let ry = y + 5; ry < y + bh - 4; ry += 6) {
    for (let rx = x - bw / 2 + 6 + ((ry % 2) * 7); rx < x + bw / 2 - 12; rx += 14) {
      ctx.fillStyle = ((rx + ry) % 3 === 0) ? 'rgba(255, 212, 172, 0.11)' : 'rgba(28, 12, 8, 0.14)';
      ctx.fillRect(rx, ry, 8.5, 3);
    }
  }
  ctx.fillStyle = 'rgba(22, 38, 28, 0.34)';
  ctx.fillRect(x - bw / 2, y + bh - 7, bw, 7);
  // Dressed limestone corner quoins
  ctx.fillStyle = '#a38b71';
  for (let qy = y + 4; qy < y + bh - 4; qy += 12) {
    ctx.fillRect(x - bw / 2, qy, 5.5, 6); ctx.fillRect(x + bw / 2 - 5.5, qy, 5.5, 6);
  }
  // Climbing ivy dark foliage silhouette along left warehouse corner
  ctx.fillStyle = 'rgba(24, 44, 28, 0.65)';
  for (const [ix, iy, ir] of [[-54, 18, 5], [-51, 27, 4], [-55, 36, 5.5], [-49, 44, 4], [-53, 54, 5]]) {
    disk(ctx, x + ix, y + iy, ir, 'rgba(24, 46, 30, 0.65)');
  }

  // Pitched slate-shingle roof with terracotta ridge cap, textured slate rows & timber eave brackets
  const roofH = p.steepRoof ? 35 : 23;
  const rg = ctx.createLinearGradient(x - bw / 2, y - roofH, x + bw / 2, y);
  rg.addColorStop(0, '#4a5a73'); rg.addColorStop(0.55, '#344156'); rg.addColorStop(1, '#1e2533');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.moveTo(x - bw / 2 - 8, y + 1); ctx.lineTo(x - bw / 2 + 12, y - roofH);
  ctx.lineTo(x + bw / 2 - 12, y - roofH); ctx.lineTo(x + bw / 2 + 8, y + 1); ctx.closePath(); ctx.fill();
  // Scalloped slate-tile course strokes across roof plane
  ctx.strokeStyle = 'rgba(16, 20, 28, 0.36)'; ctx.lineWidth = 0.9;
  for (let r = 1; r <= 3; r += 1) {
    const ry = y - (r / 4) * roofH;
    const inset = (r / 4) * 18;
    seg(ctx, x - bw / 2 - 6 + inset, ry, x + bw / 2 + 6 - inset, ry);
  }
  // Terracotta ridge crest + warm sunset roof glint
  ctx.strokeStyle = '#9a684e'; ctx.lineWidth = 2.2;
  seg(ctx, x - bw / 2 + 12, y - roofH, x + bw / 2 - 12, y - roofH);
  // Cast eave shadow & wooden corbel brackets
  ctx.fillStyle = 'rgba(12, 8, 6, 0.45)'; ctx.fillRect(x - bw / 2, y + 1, bw, 5);
  ctx.fillStyle = '#332218';
  for (let bx = x - bw / 2 + 8; bx <= x + bw / 2 - 8; bx += 16) ctx.fillRect(bx, y + 1, 3, 5);

  // Glowing timber-framed gabled dormer windows (KEY DIFFERENCE TARGET: 2 → 3 Kessler / 2 → 1 Moretti)
  const dormers = p.dormers ?? 2;
  const positions = dormers === 3 ? [x - 34, x, x + 34] : dormers === 1 ? [x - 24] : [x - 24, x + 24];
  for (const dx of positions) {
    ctx.fillStyle = '#252d3c';
    ctx.beginPath(); ctx.moveTo(dx - 11, y - 19); ctx.lineTo(dx, y - 26); ctx.lineTo(dx + 11, y - 19); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3d2f27'; ctx.fillRect(dx - 9, y - 19, 18, 15);
    ctx.fillStyle = '#ffd278'; ctx.fillRect(dx - 6, y - 16, 12, 10.5);
    ctx.strokeStyle = '#241c18'; ctx.lineWidth = 1.2; seg(ctx, dx, y - 16, dx, y - 5.5); seg(ctx, dx - 6, y - 10.8, dx + 6, y - 10.8);
    ctx.fillStyle = '#b49472'; ctx.fillRect(dx - 9, y - 4.5, 18, 2);
  }

  // Three brick loading arches with warm lantern depth, stacked cargo shadows & limestone voussoirs
  for (let i = -1; i <= 1; i += 1) {
    const ax = x + i * 34;
    const archGlow = ctx.createRadialGradient(ax, y + 48, 2, ax, y + 48, 22);
    archGlow.addColorStop(0, i === 0 ? '#784e2c' : '#4a2f1e');
    archGlow.addColorStop(0.65, '#261710');
    archGlow.addColorStop(1, '#150d0a');
    ctx.fillStyle = archGlow;
    ctx.beginPath(); ctx.arc(ax, y + 36, 11.5, Math.PI, 0); ctx.lineTo(ax + 11.5, y + bh); ctx.lineTo(ax - 11.5, y + bh); ctx.closePath(); ctx.fill();
    // Subtle cargo crate silhouettes inside arched doorway
    ctx.fillStyle = 'rgba(22, 13, 9, 0.72)';
    ctx.fillRect(ax - 8, y + 54, 7, 13);
    if (i !== 1) ctx.fillRect(ax + 1, y + 57, 7, 10);
    ctx.strokeStyle = '#c89d73'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(ax, y + 36, 12.2, Math.PI, 0); ctx.stroke();
    // Limestone keystone & radial brick arch joints
    ctx.fillStyle = '#dec096'; ctx.fillRect(ax - 2.5, y + 21, 5, 5.5);
  }
}

function drawClockDial(ctx, x, y, p) {
  const r = p.radius || 22;
  if (p.withTurret) {
    const tg = ctx.createLinearGradient(x - 26, y, x + 26, y);
    tg.addColorStop(0, '#8d4f3a'); tg.addColorStop(0.6, '#6a3929'); tg.addColorStop(1, '#412117');
    ctx.fillStyle = tg; ctx.fillRect(x - 26, y - 26, 52, 86);
    // Brick horizontal courses on clock turret
    ctx.fillStyle = 'rgba(255, 212, 174, 0.08)';
    for (let cy = y - 20; cy < y + 48; cy += 8) ctx.fillRect(x - 22, cy, 44, 2);
    ctx.fillStyle = '#cfab7e'; ctx.fillRect(x - 29, y - 29, 58, 4.5);
    const spireG = ctx.createLinearGradient(x - 31, y - 59, x + 31, y - 28);
    spireG.addColorStop(0, '#41516b'); spireG.addColorStop(0.65, '#273245'); spireG.addColorStop(1, '#19212e');
    ctx.fillStyle = spireG;
    ctx.beginPath(); ctx.moveTo(x - 31, y - 28); ctx.quadraticCurveTo(x - 10, y - 42, x, y - 61);
    ctx.quadraticCurveTo(x + 10, y - 42, x + 31, y - 28); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 214, 146, 0.35)'; ctx.lineWidth = 1.1; seg(ctx, x - 31, y - 28, x, y - 61);
    ctx.strokeStyle = '#e5be67'; ctx.lineWidth = 1.6; seg(ctx, x, y - 60, x, y - 71);
    disk(ctx, x, y - 64, 2.2, '#f2d07a');
  }
  const bezel = p.bezelColor || p.color || '#d4a64e';
  const dial = p.dialColor || (p.color === '#3b6cb5' ? '#bfe6f0' : '#f7efd8');
  disk(ctx, x, y, r + 4.5, '#2b1e12');
  disk(ctx, x, y, r + 3.2, bezel);
  disk(ctx, x, y, r, dial);
  // Inner decorative chapter ring
  ctx.strokeStyle = 'rgba(72, 54, 34, 0.35)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, r - 5.5, 0, TAU); ctx.stroke();
  if (p.hasTicks !== false) {
    ctx.strokeStyle = '#2b1f15'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i += 1) { const a = (i * Math.PI) / 6; seg(ctx, x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5), x + Math.cos(a) * (r - 1.2), y + Math.sin(a) * (r - 1.2)); }
  }
  const hRad = ((p.hourDeg ?? -145) * Math.PI) / 180;
  const mRad = ((p.minDeg ?? -35) * Math.PI) / 180;
  ctx.strokeStyle = '#1b1410'; ctx.lineWidth = 2.6; seg(ctx, x, y, x + Math.cos(hRad) * (r * 0.56), y + Math.sin(hRad) * (r * 0.56));
  ctx.lineWidth = 1.8; seg(ctx, x, y, x + Math.cos(mRad) * (r * 0.8), y + Math.sin(mRad) * (r * 0.8));
  if (p.hasSecondHand) { ctx.strokeStyle = '#d4332a'; ctx.lineWidth = 1.6; seg(ctx, x, y, x + r * 0.85, y + r * 0.35); }
  disk(ctx, x, y, 2.6, '#b9362f');
}

function drawPierCrane(ctx, x, y, p) {
  const tipX = p.lowBoom ? x + 26 : x + 12;
  const tipY = p.lowBoom ? y - 16 : y - 36;
  // Cast-iron steam boiler cabin + small exhaust stack
  ctx.fillStyle = '#202630'; ctx.fillRect(x - 39, y + 22, 30, 30);
  ctx.fillStyle = '#384252'; ctx.fillRect(x - 36, y + 25, 11, 9);
  ctx.fillStyle = '#151920'; ctx.fillRect(x - 37, y + 10, 5, 13);
  // Open-lattice iron jib boom (dual chords + diagonal webbing)
  ctx.strokeStyle = p.jibColor || '#1b2029'; ctx.lineWidth = 4.2; seg(ctx, x - 24, y + 32, tipX, tipY);
  ctx.strokeStyle = p.jibColor ? '#f29e6d' : '#586475'; ctx.lineWidth = 2.2; seg(ctx, x - 31, y + 26, tipX - 5, tipY + 6);
  ctx.lineWidth = 1.2;
  for (let t = 0.2; t <= 0.85; t += 0.22) {
    seg(ctx, x - 24 + (tipX - (x - 24)) * t, y + 32 + (tipY - (y + 32)) * t, x - 31 + (tipX - 5 - (x - 31)) * (t + 0.12), y + 26 + (tipY + 6 - (y + 26)) * (t + 0.12));
  }
  // Pulley sheave & taut steel hoist cable
  disk(ctx, tipX, tipY + 1, 3.5, '#d4a64e');
  ctx.strokeStyle = '#dfd2b8'; ctx.lineWidth = 1.5; seg(ctx, tipX, tipY + 2, tipX, y + 12);
  if (p.hasHook !== false) {
    ctx.fillStyle = '#c89b44'; ctx.fillRect(tipX - 5, y + 8, 10, 10);
    ctx.strokeStyle = '#f2cf7a'; ctx.lineWidth = 3;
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
  // Rippled water reflection of hull & billowing sails beneath waterline
  for (let i = 0; i < 6; i += 1) {
    const ry = y + 50 + i * 4.5;
    const dx = Math.sin(i * 1.9) * 4;
    ctx.fillStyle = i < 3 ? 'rgba(20, 24, 34, 0.34)' : 'rgba(244, 224, 186, 0.14)';
    ctx.beginPath(); ctx.ellipse(x + dx, ry, 42 - i * 4, 1.8, 0, 0, TAU); ctx.fill();
  }
  // Gentle waterline foam streak
  ctx.strokeStyle = 'rgba(232, 236, 240, 0.42)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x - 42, y + 48); ctx.quadraticCurveTo(x, y + 50, x + 44, y + 48); ctx.stroke();

  // Curved timber schooner hull + bowsprit + deck cabin
  const hullG = ctx.createLinearGradient(x, y + 30, x, y + 49);
  hullG.addColorStop(0, '#443022'); hullG.addColorStop(0.58, '#261b13'); hullG.addColorStop(1, '#120d0a');
  ctx.fillStyle = hullG;
  ctx.beginPath(); ctx.moveTo(x - 50, y + 31); ctx.quadraticCurveTo(x, y + 35, x + 54, y + 30);
  ctx.lineTo(x + 41, y + 48); ctx.lineTo(x - 38, y + 48); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#dca456'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x - 46, y + 36); ctx.quadraticCurveTo(x, y + 38.5, x + 50, y + 35); ctx.stroke();
  // Bowsprit & deckhouse with warm cabin windows
  ctx.strokeStyle = '#523a27'; ctx.lineWidth = 2.6; seg(ctx, x - 46, y + 32, x - 68, y + 22);
  ctx.fillStyle = '#543926'; ctx.fillRect(x + 4, y + 24, 22, 9);
  ctx.fillStyle = '#ffd170'; ctx.fillRect(x + 9, y + 26, 5, 4); ctx.fillRect(x + 17, y + 26, 5, 4);

  // Tapered masts, gaff spar & boom
  ctx.strokeStyle = '#3b281b'; ctx.lineWidth = 3; seg(ctx, x - 10, y + 32, x - 10, y - 56); seg(ctx, x + 18, y + 32, x + 18, y - 42);
  ctx.lineWidth = 2; seg(ctx, x - 10, y + 24, x + 14, y + 24);

  // Billowing main sail with warm sunset rim gradient & curved canvas seams
  const sailBase = p.sailColor || '#f4e8ce';
  const sg = ctx.createLinearGradient(x - 8, y - 44, x + 18, y + 24);
  sg.addColorStop(0, sailBase); sg.addColorStop(0.68, sailBase); sg.addColorStop(1, '#c8b290');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(x - 8, y - 48); ctx.quadraticCurveTo(x + 21, y - 16, x + 12, y + 24); ctx.lineTo(x - 8, y + 24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(72, 52, 34, 0.24)'; ctx.lineWidth = 0.9;
  for (const sy of [y - 24, y - 8, y + 8]) {
    ctx.beginPath(); ctx.moveTo(x - 8, sy); ctx.quadraticCurveTo(x + 3, sy - 2, x + 12, sy); ctx.stroke();
  }

  // Fore jib sail catching dusk warmth
  const jg = ctx.createLinearGradient(x - 46, y + 20, x - 12, y - 44);
  jg.addColorStop(0, '#d8c29f'); jg.addColorStop(0.7, '#efe0c2'); jg.addColorStop(1, '#fff1d4');
  ctx.fillStyle = jg;
  ctx.beginPath(); ctx.moveTo(x - 12, y - 44); ctx.quadraticCurveTo(x - 24, y - 10, x - 46, y + 24); ctx.lineTo(x - 12, y + 22); ctx.closePath(); ctx.fill();

  // Standing rigging & ratlines
  ctx.strokeStyle = 'rgba(235, 214, 178, 0.44)'; ctx.lineWidth = 1;
  seg(ctx, x - 10, y - 54, x - 64, y + 24); seg(ctx, x - 10, y - 48, x + 18, y - 34); seg(ctx, x + 18, y - 40, x + 50, y + 32);
  const holes = p.portholes === 6 ? [-30, -18, -6, 6, 18, 30] : [-24, -4, 16, 32];
  for (const px of holes) disk(ctx, x + px, y + 41, 2.2, '#f5d078');
  if (p.hasPennant !== false) {
    ctx.fillStyle = '#cf4338'; ctx.beginPath(); ctx.moveTo(x - 10, y - 56); ctx.quadraticCurveTo(x - 1, y - 55, x + 9, y - 52); ctx.lineTo(x - 10, y - 48); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawQuayLantern(ctx, x, y, p) {
  const dir = p.armFlip ? -1 : 1;
  ctx.strokeStyle = '#1b1d22'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y + 42); ctx.lineTo(x, y - 16); ctx.quadraticCurveTo(x, y - 28, x + dir * 12, y - 28); ctx.stroke();
  // Cast-iron decorative scroll bracket
  ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x + dir * 5, y - 16, 5, 0, TAU); ctx.stroke();
  const heads = p.twinLamp ? [x + dir * 12, x - dir * 12] : [x + dir * 12];
  if (p.twinLamp) { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.quadraticCurveTo(x, y - 28, x - dir * 12, y - 28); ctx.stroke(); }
  for (const hx of heads) {
    const glassColor = p.lit === false ? '#3a3f4a' : (p.glassColor || '#ffae42');
    if (p.lit !== false) {
      const halo = ctx.createRadialGradient(hx, y - 12, 2, hx, y - 12, 36);
      halo.addColorStop(0, glassColor); halo.addColorStop(1, 'rgba(0,0,0,0)');
      disk(ctx, hx, y - 12, 36, halo);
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
      ctx.fillStyle = i % 2 === 0 ? 'rgba(214,76,62,0.48)' : 'rgba(244,218,162,0.44)';
      ctx.beginPath();
      ctx.ellipse(x + Math.sin(i * 1.6) * 2.5, y + 15 + i * 5, 11 - i * 0.9, 1.8, 0, 0, TAU);
      ctx.fill();
    }
  }
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  // Concentric harbor water ripple rings around floating buoy base
  ctx.strokeStyle = 'rgba(232, 238, 244, 0.34)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.ellipse(0, 8, 19, 4.5, 0, 0, TAU); ctx.stroke();
  const baseG = ctx.createLinearGradient(-15, 4, 15, 4);
  baseG.addColorStop(0, col); baseG.addColorStop(0.55, col); baseG.addColorStop(1, '#4c1816');
  ctx.fillStyle = baseG; ctx.beginPath(); ctx.ellipse(0, 4, 15, 8.5, 0, 0, TAU); ctx.fill();
  const bodyG = ctx.createLinearGradient(-7, -14, 7, -14);
  bodyG.addColorStop(0, '#fff5de'); bodyG.addColorStop(0.6, '#ead9b8'); bodyG.addColorStop(1, '#9d8e75');
  ctx.fillStyle = bodyG; ctx.fillRect(-7, -14, 14, 18);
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
  if (p.hasCapPin) { disk(ctx, x, y - h + 7, 7, '#a82c26'); disk(ctx, x, y - h + 7, 3.2, '#ffe082'); }
}

function drawOrnateUrn(ctx, x, y, p) {
  const sc = p.bigUrn ? 1.28 : 1;
  if (p.hasReflection !== false) {
    ctx.fillStyle = 'rgba(32, 62, 92, 0.52)'; ctx.beginPath(); ctx.ellipse(x, y + 32, 18, 6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(24, 48, 74, 0.44)'; ctx.fillRect(x - 11, y + 36, 22, 12);
    ctx.fillStyle = 'rgba(212, 166, 74, 0.55)'; ctx.fillRect(x - 12, y + 33, 24, 3);
  }
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = p.urnColor || '#325a7a';
  ctx.beginPath(); ctx.ellipse(0, 6, 15, 20, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#d4a64a'; ctx.fillRect(-10, -18, 20, 6); ctx.fillRect(-12, 23, 24, 5);
  if (p.hasHandles) { ctx.strokeStyle = '#e5be67'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(-15, 0, 6, 0, TAU); ctx.arc(15, 0, 6, 0, TAU); ctx.stroke(); }
  ctx.restore();
}

function drawGobletVessel(ctx, x, y, p) {
  const s = p.scale || 1;
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = p.color || '#d4a64a';
  ctx.beginPath(); ctx.ellipse(0, 32, 18, 6, 0, 0, TAU); ctx.fill(); ctx.fillRect(-3.5, 4, 7, 28);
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
  const sc = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = p.color || '#c93a2b';
  ctx.fillRect(-30, -24, 8, 68); ctx.fillRect(22, -24, 8, 68);
  // Curved upturned kasagi lintel roof beam
  ctx.beginPath(); ctx.moveTo(-44, -30); ctx.quadraticCurveTo(0, -22, 44, -30); ctx.lineTo(40, -22); ctx.quadraticCurveTo(0, -16, -40, -22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1b1815'; ctx.fillRect(-42, -31, 84, 3);
  if (p.hasLowerBeam !== false) { ctx.fillStyle = p.color || '#c93a2b'; ctx.fillRect(-34, -12, 68, 6); }
  if (p.hasPlaque) { ctx.fillStyle = '#1d1814'; ctx.fillRect(-6, -24, 12, 14); ctx.strokeStyle = '#f5d888'; ctx.lineWidth = 1.4; ctx.strokeRect(-6, -24, 12, 14); }
  ctx.restore();
}
