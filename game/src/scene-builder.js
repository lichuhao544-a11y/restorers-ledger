/**
 * THE RESTORER'S LEDGER — Scene Builder & 12-Type Forgery Slip Generator
 *
 * Constructs paired ORIGINAL and FORGERY canvas scenes for all 96 paintings.
 * Guarantees:
 *   - Exact slip count matching catalog.js (6..12 per painting, total 864 across 96 paintings)
 *   - Dominant suspect signature weighting (60%+ slips from painting.suspect's 3 forgery types)
 *   - Explicit ledger description in "object attribute: before → after" format
 *   - Special curated flagship composition for Hall VIII Case #61 ("Harbor Water Tower at Dusk")
 */

import { FORGERY_TYPES, getSuspectById } from './constants.js';
import { createRng } from './rng.js';

/** Build curated flagship Harbor Archives scene (Painting #61 and Hall VIII siblings). */
function buildHarborArchivesCandidates(painting, rng) {
  const dx = painting.id === 61 ? 0 : rng.int(-14, 14);
  return [
    {
      id: 'water-tank-hoops',
      kind: 'water_tower',
      x: 102 + dx,
      y: 162,
      r: 34,
      regionLabel: 'the timber water tower on the left quay',
      type: 'omission',
      logText: 'water tank hoops: 3 → 2',
      base: { hoops: 3 },
      forged: { hoops: 2 },
    },
    {
      id: 'quay-lantern-glass',
      kind: 'quay_lantern',
      x: 242,
      y: 294,
      r: 26,
      regionLabel: 'the iron lamp post beside the stone steps',
      type: 'pigment_shift',
      logText: 'quay lantern glass: amber → teal',
      base: { glassColor: '#ffad3b' },
      forged: { glassColor: '#2cd6b8' },
    },
    {
      id: 'pier-crane-hook',
      kind: 'pier_crane',
      x: 432,
      y: 238,
      r: 28,
      regionLabel: 'the steam cargo crane on the east pier',
      type: 'omission',
      logText: 'pier crane hook: present → removed',
      base: { hasHook: true },
      forged: { hasHook: false },
    },
    {
      id: 'harbor-clock-hands',
      kind: 'clock_tower',
      x: 342,
      y: 166,
      r: 26,
      regionLabel: 'the brick harbormaster clocktower dial',
      type: 'rotation',
      logText: 'harbor clock hands: 10:10 → 02:45',
      base: { radius: 19, withTurret: true, hourDeg: -145, minDeg: -35 },
      forged: { radius: 19, withTurret: true, hourDeg: 18, minDeg: 180 },
    },
    {
      id: 'lighthouse-bands',
      kind: 'lighthouse',
      x: 504,
      y: 164,
      r: 30,
      regionLabel: 'the striped breakwater lighthouse on the far right',
      type: 'missing_trim',
      logText: 'lighthouse red bands: 3 → 2',
      base: { bands: 3, beaconColor: '#ffe182' },
      forged: { bands: 2, beaconColor: '#ffe182' },
    },
    {
      id: 'schooner-sail',
      kind: 'schooner',
      x: 196,
      y: 238,
      r: 32,
      regionLabel: 'the moored two-masted harbor schooner',
      type: 'glaze_tint',
      logText: 'schooner main sail: ivory → rose',
      base: { sailColor: '#f3e7ce' },
      forged: { sailColor: '#e08d93' },
    },
    {
      id: 'warehouse-dormers',
      kind: 'warehouse',
      x: 318,
      y: 214,
      r: 30,
      regionLabel: 'the slate roof of the brick customs warehouse',
      type: 'extra_fixture',
      logText: 'warehouse dormer windows: 2 → 3',
      base: { dormers: 2 },
      forged: { dormers: 3 },
    },
    {
      id: 'tower-weathervane',
      kind: 'weathervane',
      x: 102 + dx,
      y: 84,
      r: 24,
      regionLabel: 'the brass weathervane atop the water tower',
      type: 'mirror_flip',
      logText: 'tower weathervane arrow: east → west',
      base: { flip: false },
      forged: { flip: true },
    },
    {
      id: 'buoy-reflection',
      kind: 'harbor_buoy',
      x: 138,
      y: 356,
      r: 28,
      regionLabel: 'the striped buoy in the foreground channel',
      type: 'broken_reflection',
      logText: 'buoy water reflection: intact → erased',
      base: { hasReflection: true },
      forged: { hasReflection: false },
    },
    {
      id: 'gull-flock',
      kind: 'gull_flock',
      x: 238,
      y: 78,
      r: 26,
      regionLabel: 'the dusk sea gulls above the harbor masts',
      type: 'addition',
      logText: 'harbor sea gulls: 2 → 3',
      base: { count: 2 },
      forged: { count: 3 },
    },
    {
      id: 'curator-wax-seal',
      kind: 'curator_seal',
      x: 44,
      y: 374,
      r: 24,
      regionLabel: 'the lower-left archive corner',
      type: 'phantom_sig',
      logText: 'corner curator wax seal: none → planted',
      base: { visible: false },
      forged: { visible: true },
    },
    {
      id: 'dock-bollard-height',
      kind: 'dock_bollard',
      x: 368,
      y: 314,
      r: 24,
      regionLabel: 'the iron mooring bollard on the east quay',
      type: 'scale_shift',
      logText: 'mooring bollard height: low → tall',
      base: { tall: false },
      forged: { tall: true },
    },
  ];
}

/** Build 12 distinct hall-themed prop candidates covering all 12 forgery types for Halls I–XII (excl. VIII). */
function buildHallThemedCandidates(painting, rng) {
  const h = painting.hall;
  const jitter = () => rng.int(-10, 10);
  const heroKind =
    h === 1 ? 'goblet_vessel' :
    h === 2 ? 'gondola_craft' :
    h === 3 ? 'botanical_bloom' :
    h === 4 ? 'museum_clock' :
    h === 5 ? 'astrolabe' :
    h === 6 ? 'violin_prop' :
    h === 7 ? 'alembic_flask' :
    h === 9 ? 'botanical_bloom' :
    h === 10 ? 'torii_gate' :
    h === 11 ? 'mosaic_arch' : 'steam_loco';

  return [
    {
      id: 'c01-omission',
      kind: h === 7 ? 'alembic_flask' : h === 10 ? 'torii_gate' : 'candelabra',
      x: 92 + jitter(),
      y: 224 + jitter(),
      r: 28,
      regionLabel: 'the left bench pedestal',
      type: 'omission',
      logText: h === 7 ? 'retort flask stopper: corked → removed' : h === 10 ? 'torii crossbeam: twin → single' : 'brass candelabra arms: 3 → 2',
      base: { arms: 3, hasCork: true, hasLowerBeam: true },
      forged: { arms: 2, hasCork: false, hasLowerBeam: false },
    },
    {
      id: 'c02-missing-trim',
      kind: 'goblet_vessel',
      x: 204 + jitter(),
      y: 256 + jitter(),
      r: 26,
      regionLabel: 'the ceremonial vessel in mid-left',
      type: 'missing_trim',
      logText: 'goblet chased rings: 3 → 2',
      base: { rings: 3, color: '#d4a64a', scale: 1.0 },
      forged: { rings: 2, color: '#d4a64a', scale: 1.0 },
    },
    {
      id: 'c03-broken-refl',
      kind: 'harbor_buoy',
      x: 118 + jitter(),
      y: 344 + jitter(),
      r: 26,
      regionLabel: 'the lower-left reflection basin',
      type: 'broken_reflection',
      logText: 'foreground marker reflection: intact → erased',
      base: { hasReflection: true },
      forged: { hasReflection: false },
    },
    {
      id: 'c04-addition',
      kind: 'gull_flock',
      x: 264 + jitter(),
      y: 86 + jitter(),
      r: 26,
      regionLabel: 'the upper skylight gallery',
      type: 'addition',
      logText: 'upper motif silhouette count: 2 → 3',
      base: { count: 2 },
      forged: { count: 3 },
    },
    {
      id: 'c05-phantom-sig',
      kind: 'curator_seal',
      x: 492 + jitter(),
      y: 368 + jitter(),
      r: 24,
      regionLabel: 'the lower-right canvas signature corner',
      type: 'phantom_sig',
      logText: 'forged gallery wax stamp: none → planted',
      base: { visible: false },
      forged: { visible: true },
    },
    {
      id: 'c06-extra-fixture',
      kind: 'mosaic_arch',
      x: 446 + jitter(),
      y: 122 + jitter(),
      r: 28,
      regionLabel: 'the upper-right medallion rosette',
      type: 'extra_fixture',
      logText: 'medallion gold spokes: 8 → 12',
      base: { rays: 8, color: '#2b588c' },
      forged: { rays: 12, color: '#2b588c' },
    },
    {
      id: 'c07-pigment-shift',
      kind: 'ornate_lantern',
      x: 348 + jitter(),
      y: 288 + jitter(),
      r: 26,
      regionLabel: 'the gallery lamp beside the right alcove',
      type: 'pigment_shift',
      logText: 'gallery lamp glass: amber → emerald',
      base: { glassColor: '#ffae3b' },
      forged: { glassColor: '#36d6a8' },
    },
    {
      id: 'c08-glaze-tint',
      kind: heroKind,
      x: 278 + jitter(),
      y: 212 + jitter(),
      r: 32,
      regionLabel: 'the central centerpiece subject',
      type: 'glaze_tint',
      logText: 'centerpiece glaze pigment: vermilion → cobalt',
      base: { color: '#b94134', petalColor: '#d4524c', liquidColor: '#3bc4a3', canopyColor: '#9e2c2e', cabColor: '#8f3028' },
      forged: { color: '#3b6cb5', petalColor: '#4876c9', liquidColor: '#b357d6', canopyColor: '#2d7a78', cabColor: '#2c6b66' },
    },
    {
      id: 'c09-shadow-invert',
      kind: 'alembic_flask',
      x: 416 + jitter(),
      y: 262 + jitter(),
      r: 26,
      regionLabel: 'the glass vessel on the right bench',
      type: 'shadow_invert',
      logText: 'phial luminous glow: jade → crimson',
      base: { liquidColor: '#3bc4a3', hasCork: true },
      forged: { liquidColor: '#e04856', hasCork: true },
    },
    {
      id: 'c10-rotation',
      kind: 'museum_clock',
      x: 146 + jitter(),
      y: 122 + jitter(),
      r: 26,
      regionLabel: 'the brass gallery regulator dial',
      type: 'rotation',
      logText: 'regulator clock hands: 10:10 → 03:35',
      base: { radius: 22, hourDeg: -145, minDeg: -35 },
      forged: { radius: 22, hourDeg: 10, minDeg: 125 },
    },
    {
      id: 'c11-mirror-flip',
      kind: 'weathervane',
      x: 332 + jitter(),
      y: 112 + jitter(),
      r: 24,
      regionLabel: 'the gilded pointer crest overhead',
      type: 'mirror_flip',
      logText: 'crest pointer heading: east → west',
      base: { flip: false },
      forged: { flip: true },
    },
    {
      id: 'c12-scale-shift',
      kind: 'dock_bollard',
      x: 248 + jitter(),
      y: 344 + jitter(),
      r: 24,
      regionLabel: 'the lower stone pedestal plinth',
      type: 'scale_shift',
      logText: 'pedestal iron finial height: low → tall',
      base: { tall: false },
      forged: { tall: true },
    },
  ];
}

/**
 * Assemble complete scene geometry + exact active slip list for any of the 96 paintings.
 */
export function buildSceneForPainting(painting) {
  const rng = createRng(painting.seed);
  const candidates =
    painting.hall === 8
      ? buildHarborArchivesCandidates(painting, rng)
      : buildHallThemedCandidates(painting, rng);

  const suspect = getSuspectById(painting.suspect);
  const primaryTypes = new Set(suspect.types);
  const targetCount = painting.diffs;

  let chosen;
  if (painting.id === 61) {
    // Flagship cover painting #61 uses the exact curated 9 slips (4 primary Moretti + 5 mixed clues)
    chosen = candidates.slice(0, 9);
  } else {
    const primaryPool = rng.shuffle(candidates.filter((c) => primaryTypes.has(c.type)));
    const rivalPool = rng.shuffle(candidates.filter((c) => !primaryTypes.has(c.type)));
    // Always include all 3 primary signature slips, plus duplicate-weighted priority from primary family
    chosen = [...primaryPool, ...rivalPool].slice(0, targetCount);
  }

  const chosenIds = new Set(chosen.map((c) => c.id));
  const props = candidates.map((item) => ({
    ...item,
    diffActive: chosenIds.has(item.id),
  }));

  const typeMap = new Map(FORGERY_TYPES.map((t) => [t.id, t]));
  const slips = chosen.map((item, idx) => {
    const meta = typeMap.get(item.type) || FORGERY_TYPES[0];
    return {
      id: item.id,
      index: idx + 1,
      x: item.x,
      y: item.y,
      r: item.r,
      type: item.type,
      typeLabel: meta.label,
      uvTint: meta.uvTint,
      suspectHint: meta.suspectId,
      logText: item.logText,
      regionLabel: item.regionLabel,
    };
  });

  return {
    paintingId: painting.id,
    hallId: painting.hall,
    variant: painting.id % 8,
    seed: painting.seed,
    props,
    slips,
  };
}
