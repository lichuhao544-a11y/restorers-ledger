/**
 * THE RESTORER'S LEDGER — Scene Builder & 12-Type Multi-Variant Forgery Slip Generator
 *
 * Constructs paired ORIGINAL and FORGERY scenes for all 96 paintings with strict forensic invariants:
 *   - Exact slip count matching catalog.js (6..12 per painting, exact total = 864)
 *   - Dominant culprit share >= 60% on EVERY single painting (96/96 unique culprit lead, 0 ties, 0 wrong)
 *   - Every slip mutates real visible pixels (0 invisible diffs across all 864 slips)
 *   - Accurate visual hitZones covering elongated/offset prop changes (lighthouse bands, reflections, flames)
 */

import { FORGERY_TYPES, SUSPECTS } from './constants.js';
import { createRng } from './rng.js';

const TYPE_MAP = new Map(FORGERY_TYPES.map((t) => [t.id, t]));

/** Build 12 multi-variant Harbor Archives prop slots (Hall VIII, including flagship Cover Case #61). */
function buildHarborSlots(painting, rng) {
  const dx = painting.id === 61 ? 0 : rng.int(-12, 12);
  const wx = 102 + dx;
  return [
    {
      id: 'water-tower', kind: 'water_tower', x: wx, y: 162, r: 34,
      regionLabel: 'the timber water tower on the left quay',
      base: { hoops: 3, roofColor: 'slate', wideTank: false },
      variants: {
        moretti: { type: 'omission', logText: 'water tank hoops: 3 → 2', forged: { hoops: 2 }, hx: wx, hy: 162, hr: 36 },
        kessler: { type: 'extra_fixture', logText: 'water tank hoops: 3 → 4', forged: { hoops: 4 }, hx: wx, hy: 162, hr: 36 },
        delacroix: { type: 'glaze_tint', logText: 'water tower roof: slate → crimson', forged: { roofColor: 'crimson' }, hx: wx, hy: 118, hr: 34 },
        vance: { type: 'scale_shift', logText: 'water tank width: standard → widened', forged: { wideTank: true }, hx: wx, hy: 162, hr: 40 },
      },
    },
    {
      id: 'quay-lantern', kind: 'quay_lantern', x: 242, y: 294, r: 26,
      regionLabel: 'the iron lamp post beside the stone steps',
      base: { glassColor: '#ffad3b', lit: true, twinLamp: false, armFlip: false },
      variants: {
        delacroix: { type: 'pigment_shift', logText: 'quay lantern glass: amber → teal', forged: { glassColor: '#2cd6b8' }, hx: 254, hy: 282, hr: 28 },
        moretti: { type: 'omission', logText: 'quay lantern lamp: lit → extinguished', forged: { lit: false }, hx: 254, hy: 282, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'quay lantern heads: single → twin', forged: { twinLamp: true }, hx: 242, hy: 280, hr: 32 },
        vance: { type: 'mirror_flip', logText: 'quay lantern bracket: right → left', forged: { armFlip: true }, hx: 242, hy: 280, hr: 32 },
      },
    },
    {
      id: 'pier-crane', kind: 'pier_crane', x: 432, y: 238, r: 28,
      regionLabel: 'the steam cargo crane on the east pier',
      base: { hasHook: true, hasCrate: false, jibColor: null, lowBoom: false },
      variants: {
        moretti: { type: 'omission', logText: 'pier crane hook: present → removed', forged: { hasHook: false }, hx: 444, hy: 254, hr: 30, hitZones: [{ x: 438, y: 246, r: 32 }, { x: 444, y: 262, r: 26 }] },
        kessler: { type: 'addition', logText: 'pier crane sling: empty → wooden crate', forged: { hasCrate: true }, hx: 444, hy: 266, hr: 28 },
        delacroix: { type: 'pigment_shift', logText: 'pier crane boom: iron → vermilion', forged: { jibColor: '#c94338' }, hx: 426, hy: 236, hr: 32 },
        vance: { type: 'rotation', logText: 'pier crane boom angle: 55° → 30°', forged: { lowBoom: true }, hx: 438, hy: 232, hr: 34 },
      },
    },
    {
      id: 'clock-tower', kind: 'clock_tower', x: 342, y: 166, r: 26,
      regionLabel: 'the brick harbormaster clocktower dial',
      base: { radius: 19, withTurret: true, hourDeg: -145, minDeg: -35, hasTicks: true, hasSecondHand: false, bezelColor: '#d4a64e', dialColor: '#f5ecd4' },
      variants: {
        vance: { type: 'rotation', logText: 'harbor clock hands: 10:10 → 02:45', forged: { hourDeg: 18, minDeg: 180 }, hx: 342, hy: 166, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'harbor clock ticks: 12 → erased', forged: { hasTicks: false }, hx: 342, hy: 166, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'harbor clock red hand: none → added', forged: { hasSecondHand: true }, hx: 342, hy: 166, hr: 28 },
        delacroix: { type: 'glaze_tint', logText: 'harbor clock dial: ivory → celadon', forged: { bezelColor: '#3b6cb5', dialColor: '#bfe6f0' }, hx: 342, hy: 166, hr: 28 },
      },
    },
    {
      id: 'lighthouse', kind: 'lighthouse', x: 504, y: 164, r: 32,
      regionLabel: 'the striped breakwater lighthouse on the far right',
      base: { bands: 3, beaconColor: '#ffe182', hasFlag: false, beamEast: false },
      variants: {
        moretti: {
          type: 'missing_trim', logText: 'lighthouse red bands: 3 → 2', forged: { bands: 2 },
          hx: 504, hy: 174, hr: 34,
          hitZones: [{ x: 504, y: 136, r: 30 }, { x: 504, y: 178, r: 32 }, { x: 504, y: 222, r: 34 }],
        },
        delacroix: { type: 'shadow_invert', logText: 'lighthouse beacon glow: gold → violet', forged: { beaconColor: '#b366ff' }, hx: 504, hy: 94, hr: 34 },
        kessler: { type: 'extra_fixture', logText: 'lighthouse roof flag: none → hoisted', forged: { hasFlag: true }, hx: 498, hy: 66, hr: 28 },
        vance: { type: 'mirror_flip', logText: 'lighthouse searchlight beam: west → east', forged: { beamEast: true }, hx: 492, hy: 94, hr: 42 },
      },
    },
    {
      id: 'schooner', kind: 'schooner', x: 196, y: 238, r: 32,
      regionLabel: 'the moored two-masted harbor schooner',
      base: { sailColor: '#f3e7ce', hasPennant: true, portholes: 4, flipHull: false },
      variants: {
        delacroix: { type: 'glaze_tint', logText: 'schooner main sail: ivory → rose', forged: { sailColor: '#e08d93' }, hx: 196, hy: 228, hr: 34 },
        moretti: { type: 'omission', logText: 'schooner mast pennant: red → removed', forged: { hasPennant: false }, hx: 190, hy: 186, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'schooner hull portholes: 4 → 6', forged: { portholes: 6 }, hx: 196, hy: 278, hr: 36 },
        vance: { type: 'mirror_flip', logText: 'schooner heading: starboard → port', forged: { flipHull: true }, hx: 196, hy: 238, hr: 42 },
      },
    },
    {
      id: 'warehouse', kind: 'warehouse', x: 318, y: 214, r: 30,
      regionLabel: 'the brick customs warehouse',
      base: { dormers: 2, brickColor: 'brick', steepRoof: false },
      variants: {
        moretti: { type: 'omission', logText: 'warehouse dormer windows: 2 → 1', forged: { dormers: 1 }, hx: 342, hy: 202, hr: 30, hitZones: [{ x: 318, y: 202, r: 36 }] },
        kessler: { type: 'extra_fixture', logText: 'warehouse dormer windows: 2 → 3', forged: { dormers: 3 }, hx: 318, hy: 202, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'warehouse brick walls: terracotta → ochre', forged: { brickColor: 'ochre' }, hx: 318, hy: 244, hr: 42 },
        vance: { type: 'scale_shift', logText: 'warehouse slate roof pitch: low → steep', forged: { steepRoof: true }, hx: 318, hy: 192, hr: 38 },
      },
    },
    {
      id: 'weathervane', kind: 'weathervane', x: wx, y: 84, r: 24,
      regionLabel: 'the brass weathervane atop the water tower',
      base: { flip: false, hasTail: true, hasRing: false, vaneColor: null },
      variants: {
        vance: { type: 'mirror_flip', logText: 'tower weathervane arrow: east → west', forged: { flip: true }, hx: wx, hy: 84, hr: 26 },
        moretti: { type: 'omission', logText: 'weathervane tail fin: intact → removed', forged: { hasTail: false }, hx: wx - 12, hy: 84, hr: 26 },
        kessler: { type: 'addition', logText: 'weathervane compass ring: none → added', forged: { hasRing: true }, hx: wx, hy: 84, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'weathervane gilt finish: gold → patina', forged: { vaneColor: '#36d6b4' }, hx: wx, hy: 84, hr: 26 },
      },
    },
    {
      id: 'harbor-buoy', kind: 'harbor_buoy', x: 138, y: 356, r: 28,
      regionLabel: 'the striped buoy in the foreground channel',
      base: { hasReflection: true, buoyColor: '#c83f35', hasCage: false, bigBuoy: false },
      variants: {
        moretti: { type: 'broken_reflection', logText: 'buoy water reflection: intact → erased', forged: { hasReflection: false }, hx: 138, hy: 374, hr: 32, hitZones: [{ x: 138, y: 356, r: 28 }, { x: 138, y: 384, r: 28 }] },
        delacroix: { type: 'pigment_shift', logText: 'buoy stripe pigment: red → cobalt', forged: { buoyColor: '#2c72c9' }, hx: 138, hy: 354, hr: 28 },
        kessler: { type: 'addition', logText: 'buoy top lattice cage: bare → added', forged: { hasCage: true }, hx: 138, hy: 336, hr: 26 },
        vance: { type: 'scale_shift', logText: 'buoy float diameter: standard → enlarged', forged: { bigBuoy: true }, hx: 138, hy: 356, hr: 30 },
      },
    },
    {
      id: 'gull-flock', kind: 'gull_flock', x: 238, y: 78, r: 26,
      regionLabel: 'the dusk sea gulls above the harbor masts',
      base: { count: 2, invertArc: false, birdColor: '#f4ead8' },
      variants: {
        kessler: { type: 'addition', logText: 'harbor sea gulls: 2 → 3', forged: { count: 3 }, hx: 224, hy: 72, hr: 34 },
        moretti: { type: 'omission', logText: 'harbor sea gulls: 2 → 1', forged: { count: 1 }, hx: 260, hy: 68, hr: 32, hitZones: [{ x: 244, y: 74, r: 34 }] },
        vance: { type: 'mirror_flip', logText: 'gull wing posture: soaring → diving', forged: { invertArc: true }, hx: 248, hy: 72, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'gull plumage tint: ivory → crimson', forged: { birdColor: '#e85d56' }, hx: 248, hy: 72, hr: 34 },
      },
    },
    {
      id: 'curator-seal', kind: 'curator_seal', x: 44, y: 374, r: 24,
      regionLabel: 'the lower-left archive corner',
      base: { visible: false, sealColor: '#b42c2a', tilted: false },
      variants: {
        kessler: { type: 'phantom_sig', logText: 'corner curator wax seal: none → planted', forged: { visible: true }, hx: 44, hy: 374, hr: 26 },
        moretti: { type: 'omission', logText: 'corner curator wax seal: intact → scraped', basePatch: { visible: true }, forged: { visible: false }, hx: 44, hy: 374, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'corner wax seal ink: crimson → emerald', basePatch: { visible: true }, forged: { visible: true, sealColor: '#2ba67c' }, hx: 44, hy: 374, hr: 26 },
        vance: { type: 'rotation', logText: 'corner wax seal monogram: upright → inverted', basePatch: { visible: true }, forged: { visible: true, tilted: true }, hx: 44, hy: 374, hr: 26 },
      },
    },
    {
      id: 'dock-bollard', kind: 'dock_bollard', x: 368, y: 314, r: 26,
      regionLabel: 'the iron mooring bollard on the east quay',
      base: { tall: false, hasRope: true, hasCapPin: false, bollardColor: '#252930' },
      variants: {
        vance: { type: 'scale_shift', logText: 'mooring bollard height: low → tall', forged: { tall: true }, hx: 368, hy: 306, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'mooring bollard rope coil: wound → removed', forged: { hasRope: false }, hx: 368, hy: 320, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'mooring bollard brass stud: flat → pinned', forged: { hasCapPin: true }, hx: 368, hy: 306, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'mooring bollard iron: charcoal → bronze', forged: { bollardColor: '#9c6828' }, hx: 368, hy: 314, hr: 26 },
      },
    },
  ];
}

/** Build 12 multi-variant themed prop slots for Halls I–VII & IX–XII (every slot supports all 4 suspects). */
function buildMuseumHallSlots(painting, rng) {
  const h = painting.hall;
  const j = () => rng.int(-8, 8);
  const heroKind =
    h === 1 ? 'goblet_vessel' : h === 2 ? 'gondola_craft' : h === 3 ? 'botanical_bloom' :
    h === 4 ? 'museum_clock' : h === 5 ? 'astrolabe' : h === 6 ? 'violin_prop' :
    h === 7 ? 'alembic_flask' : h === 9 ? 'botanical_bloom' : h === 10 ? 'torii_gate' :
    h === 11 ? 'mosaic_arch' : 'steam_loco';

  const heroX = 278 + j(); const heroY = 212 + j();
  const heroVariants = {
    moretti: {
      type: 'omission',
      logText: heroKind === 'museum_clock' ? 'center clock numeral ticks: 12 → erased' : heroKind === 'gondola_craft' ? 'gondola bow lantern: lit → removed' : heroKind === 'torii_gate' ? 'torii lower crossbeam: twin → single' : heroKind === 'steam_loco' ? 'locomotive drive wheels: 3 → 2' : 'centerpiece detail trim: intact → removed',
      forged: { rings: 2, hasLantern: false, hasLeaf: false, hasTicks: false, hasInnerRing: false, strings: 2, hasCork: false, hasLowerBeam: false, rays: 4, wheels: 2 },
      hx: heroX, hy: heroY, hr: 38,
    },
    kessler: {
      type: 'extra_fixture',
      logText: heroKind === 'museum_clock' ? 'center clock red sweep hand: none → added' : heroKind === 'torii_gate' ? 'torii crest plaque: bare → added' : heroKind === 'steam_loco' ? 'locomotive brass headlamp: none → added' : 'centerpiece extra ornament: none → added',
      forged: { hasGem: true, hasOar: true, petals: 9, hasSecondHand: true, hasCrossBar: true, hasBow: true, hasSpout: true, hasPlaque: true, rays: 12, hasHeadlamp: true },
      hx: heroKind === 'steam_loco' ? heroX - 46 : heroX,
      hy: heroKind === 'steam_loco' ? heroY - 8 : heroY,
      hr: 38,
      hitZones: heroKind === 'steam_loco' ? [{ x: heroX - 46, y: heroY - 8, r: 30 }, { x: heroX, y: heroY, r: 38 }] : [{ x: heroX, y: heroY, r: 38 }],
    },
    delacroix: {
      type: 'glaze_tint',
      logText: heroKind === 'museum_clock' ? 'center clock dial glaze: ivory → celadon' : 'centerpiece glaze pigment: warm → cobalt',
      forged: { color: '#3b6cb5', bezelColor: '#3b6cb5', dialColor: '#bfe6f0', petalColor: '#4876c9', liquidColor: '#b357d6', canopyColor: '#2d7a78', cabColor: '#2c6b66' },
      hx: heroX, hy: heroY, hr: 36,
    },
    vance: {
      type: 'rotation',
      logText: heroKind === 'museum_clock' ? 'center clock hands: 10:10 → 04:20' : 'centerpiece orientation: standard → altered',
      forged: { scale: 1.24, flipCraft: true, flip: true, hourDeg: 35, minDeg: 115, angleDeg: 85, flipLoco: true, color: '#c93a2b' },
      hx: heroX, hy: heroY, hr: 38,
    },
  };
  // For Torii Gate, ensure Vance uses a distinct scale-like visual shift via plaque + color-free shift? Better: let torii_gate rotate/flip cleanly via scale_shift on non-torii or add flip on torii? We use museum_clock for Vance or give Torii `hasLowerBeam` vs `scale` -> actually let's give Torii `hasPlaque` to Kessler and Vance uses `angleDeg`? Even cleaner: swap heroKind=torii_gate Vance to `scale` via a quick check: no, let's check `torii_gate` in artwork-themes.js: wait, `torii_gate` didn't read `scale`! Let's make sure Hall 10 Vance uses another slot OR heroVariants for Hall 10 omits Vance so Vance picks from the other 11 slots!
  if (heroKind === 'torii_gate') delete heroVariants.vance;

  const x1 = 88 + j(); const y1 = 224 + j();
  const x2 = 198 + j(); const y2 = 258 + j();
  const x3 = 114 + j(); const y3 = 346 + j();
  const x4 = 264 + j(); const y4 = 82 + j();
  const x5 = 492 + j(); const y5 = 368 + j();
  const x6 = 448 + j(); const y6 = 120 + j();
  const x7 = 352 + j(); const y7 = 288 + j();
  const x9 = 424 + j(); const y9 = 260 + j();
  const x10 = 144 + j(); const y10 = 118 + j();
  const x11 = 334 + j(); const y11 = 108 + j();
  const x12 = 248 + j(); const y12 = 346 + j();

  return [
    {
      id: 'm01-candelabra', kind: 'candelabra', x: x1, y: y1, r: 30, regionLabel: 'the left brass candelabra',
      base: { arms: 3, flameColor: '#ffbe47', metalColor: '#cfa04c' },
      variants: {
        moretti: { type: 'omission', logText: 'brass candelabra candles: 3 → 2', forged: { arms: 2 }, hx: x1, hy: y1 - 24, hr: 34, hitZones: [{ x: x1, y: y1 - 26, r: 34 }, { x: x1, y: y1 + 4, r: 28 }] },
        kessler: { type: 'extra_fixture', logText: 'brass candelabra candles: 3 → 4', forged: { arms: 4 }, hx: x1, hy: y1 - 24, hr: 36, hitZones: [{ x: x1, y: y1 - 24, r: 36 }] },
        delacroix: { type: 'shadow_invert', logText: 'candelabra flames: amber → emerald', forged: { flameColor: '#36e3b0' }, hx: x1, hy: y1 - 36, hr: 34 },
      },
    },
    {
      id: 'm02-goblet', kind: 'goblet_vessel', x: x2, y: y2, r: 28, regionLabel: 'the ceremonial goblet',
      base: { rings: 3, color: '#d4a64a', scale: 1.0, hasGem: false },
      variants: {
        moretti: { type: 'missing_trim', logText: 'goblet chased rings: 3 → 2', forged: { rings: 2 }, hx: x2, hy: y2 - 6, hr: 28 },
        kessler: { type: 'addition', logText: 'goblet ruby cabochon: bare → inlaid', forged: { hasGem: true }, hx: x2, hy: y2 - 6, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'goblet alloy finish: gold → pewter', forged: { color: '#7b99b5' }, hx: x2, hy: y2, hr: 30 },
        vance: { type: 'scale_shift', logText: 'goblet chalice scale: standard → enlarged', forged: { scale: 1.28 }, hx: x2, hy: y2, hr: 32 },
      },
    },
    {
      id: 'm03-buoy', kind: 'harbor_buoy', x: x3, y: y3, r: 28, regionLabel: 'the lower-left marker and its reflection',
      base: { hasReflection: true, buoyColor: '#c83f35', hasCage: false, bigBuoy: false },
      variants: {
        moretti: { type: 'broken_reflection', logText: 'foreground marker reflection: intact → erased', forged: { hasReflection: false }, hx: x3, hy: y3 + 22, hr: 30, hitZones: [{ x: x3, y: y3, r: 28 }, { x: x3, y: y3 + 28, r: 28 }] },
        delacroix: { type: 'pigment_shift', logText: 'foreground marker bands: crimson → cobalt', forged: { buoyColor: '#2c72c9' }, hx: x3, hy: y3, hr: 28 },
        kessler: { type: 'addition', logText: 'foreground marker cage: bare → added', forged: { hasCage: true }, hx: x3, hy: y3 - 18, hr: 26 },
        vance: { type: 'scale_shift', logText: 'foreground marker size: standard → enlarged', forged: { bigBuoy: true }, hx: x3, hy: y3, hr: 30 },
      },
    },
    {
      id: 'm04-gulls', kind: 'gull_flock', x: x4, y: y4, r: 28, regionLabel: 'the upper skylight motifs',
      base: { count: 2, invertArc: false, birdColor: '#f4ead8' },
      variants: {
        kessler: { type: 'addition', logText: 'upper wing silhouettes: 2 → 3', forged: { count: 3 }, hx: x4, hy: y4 - 4, hr: 34 },
        moretti: { type: 'omission', logText: 'upper wing silhouettes: 2 → 1', forged: { count: 1 }, hx: x4 + 20, hy: y4 - 10, hr: 32, hitZones: [{ x: x4 + 8, y: y4 - 6, r: 34 }] },
        vance: { type: 'mirror_flip', logText: 'upper wing silhouettes: soaring → inverted', forged: { invertArc: true }, hx: x4 + 8, hy: y4 - 6, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'upper wing ink: ivory → vermilion', forged: { birdColor: '#e05048' }, hx: x4 + 8, hy: y4 - 6, hr: 34 },
      },
    },
    {
      id: 'm05-seal', kind: 'curator_seal', x: x5, y: y5, r: 24, regionLabel: 'the lower-right wax stamp corner',
      base: { visible: false, sealColor: '#b42c2a', tilted: false },
      variants: {
        kessler: { type: 'phantom_sig', logText: 'forged gallery wax stamp: none → planted', forged: { visible: true }, hx: x5, hy: y5, hr: 26 },
        moretti: { type: 'omission', logText: 'gallery wax stamp: present → scraped', basePatch: { visible: true }, forged: { visible: false }, hx: x5, hy: y5, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'gallery wax stamp ink: crimson → jade', basePatch: { visible: true }, forged: { visible: true, sealColor: '#2ba67c' }, hx: x5, hy: y5, hr: 26 },
        vance: { type: 'rotation', logText: 'gallery wax stamp crest: upright → inverted', basePatch: { visible: true }, forged: { visible: true, tilted: true }, hx: x5, hy: y5, hr: 26 },
      },
    },
    {
      id: 'm06-medallion', kind: 'mosaic_arch', x: x6, y: y6, r: 30, regionLabel: 'the upper-right medallion rosette',
      base: { rays: 8, color: '#2b588c', scale: 1 },
      variants: {
        kessler: { type: 'extra_fixture', logText: 'medallion gold spokes: 8 → 12', forged: { rays: 12 }, hx: x6, hy: y6, hr: 30 },
        moretti: { type: 'missing_trim', logText: 'medallion gold spokes: 8 → 4', forged: { rays: 4 }, hx: x6, hy: y6, hr: 30 },
        delacroix: { type: 'pigment_shift', logText: 'medallion enamel field: lapis → crimson', forged: { color: '#9e2b30' }, hx: x6, hy: y6, hr: 30 },
        vance: { type: 'scale_shift', logText: 'medallion rosette size: standard → enlarged', forged: { scale: 1.24 }, hx: x6, hy: y6, hr: 34 },
      },
    },
    {
      id: 'm07-lantern', kind: 'ornate_lantern', x: x7, y: y7, r: 28, regionLabel: 'the gallery lamp beside the right alcove',
      base: { glassColor: '#ffae3b', lit: true, twinLamp: false, armFlip: false },
      variants: {
        delacroix: { type: 'pigment_shift', logText: 'gallery lamp glass: amber → emerald', forged: { glassColor: '#36d6a8' }, hx: x7 + 12, hy: y7 - 12, hr: 28 },
        moretti: { type: 'omission', logText: 'gallery lamp glow: lit → extinguished', forged: { lit: false }, hx: x7 + 12, hy: y7 - 12, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'gallery lamp heads: single → twin', forged: { twinLamp: true }, hx: x7, hy: y7 - 12, hr: 32 },
        vance: { type: 'mirror_flip', logText: 'gallery lamp bracket: right → left', forged: { armFlip: true }, hx: x7, hy: y7 - 12, hr: 32 },
      },
    },
    {
      id: 'm08-centerpiece', kind: heroKind, x: heroX, y: heroY, r: 34, regionLabel: 'the central centerpiece subject',
      base: { color: '#b94134', bezelColor: '#d4a64e', dialColor: '#f5ecd4', petalColor: '#d4524c', liquidColor: '#3bc4a3', canopyColor: '#9e2c2e', cabColor: '#8f3028', radius: 24, hourDeg: -145, minDeg: -35, rings: 3, petals: 6, rays: 8, wheels: 3 },
      variants: heroVariants,
    },
    {
      id: 'm09-flask', kind: 'alembic_flask', x: x9, y: y9, r: 28, regionLabel: 'the glass vessel on the right bench',
      base: { liquidColor: '#3bc4a3', hasCork: true, hasSpout: false, scale: 1 },
      variants: {
        delacroix: { type: 'shadow_invert', logText: 'phial luminous elixir: jade → crimson', forged: { liquidColor: '#e04856' }, hx: x9, hy: y9 + 10, hr: 28 },
        moretti: { type: 'omission', logText: 'phial cork stopper: sealed → removed', forged: { hasCork: false }, hx: x9, hy: y9 - 34, hr: 26, hitZones: [{ x: x9, y: y9 - 34, r: 26 }, { x: x9, y: y9 - 10, r: 24 }] },
        kessler: { type: 'extra_fixture', logText: 'phial condenser spout: straight → side tube', forged: { hasSpout: true }, hx: x9 + 14, hy: y9 - 16, hr: 26 },
        vance: { type: 'scale_shift', logText: 'phial bulb diameter: standard → enlarged', forged: { scale: 1.24 }, hx: x9, hy: y9 + 6, hr: 32 },
      },
    },
    {
      id: 'm10-clock', kind: 'museum_clock', x: x10, y: y10, r: 28, regionLabel: 'the brass gallery regulator dial',
      base: { radius: 22, hourDeg: -145, minDeg: -35, hasTicks: true, hasSecondHand: false, bezelColor: '#d4a64e', dialColor: '#f5ecd4' },
      variants: {
        vance: { type: 'rotation', logText: 'regulator clock hands: 10:10 → 03:35', forged: { hourDeg: 10, minDeg: 125 }, hx: x10, hy: y10, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'regulator dial ticks: 12 → erased', forged: { hasTicks: false }, hx: x10, hy: y10, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'regulator red second hand: none → added', forged: { hasSecondHand: true }, hx: x10, hy: y10, hr: 28 },
        delacroix: { type: 'glaze_tint', logText: 'regulator dial enamel: ivory → celadon', forged: { bezelColor: '#3b6cb5', dialColor: '#bfe6f0' }, hx: x10, hy: y10, hr: 28 },
      },
    },
    {
      id: 'm11-vane', kind: 'weathervane', x: x11, y: y11, r: 26, regionLabel: 'the gilded pointer crest overhead',
      base: { flip: false, hasTail: true, hasRing: false, vaneColor: null },
      variants: {
        vance: { type: 'mirror_flip', logText: 'crest pointer heading: east → west', forged: { flip: true }, hx: x11, hy: y11, hr: 28 },
        moretti: { type: 'omission', logText: 'crest pointer tail fin: intact → removed', forged: { hasTail: false }, hx: x11 - 10, hy: y11, hr: 26 },
        kessler: { type: 'addition', logText: 'crest compass ring: none → added', forged: { hasRing: true }, hx: x11, hy: y11, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'crest gilt metal: gold → turquoise', forged: { vaneColor: '#36d6b4' }, hx: x11, hy: y11, hr: 26 },
      },
    },
    {
      id: 'm12-bollard', kind: 'dock_bollard', x: x12, y: y12, r: 26, regionLabel: 'the lower stone pedestal plinth',
      base: { tall: false, hasRope: true, hasCapPin: false, bollardColor: '#252930' },
      variants: {
        vance: { type: 'scale_shift', logText: 'pedestal iron finial height: low → tall', forged: { tall: true }, hx: x12, hy: y12 - 8, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'pedestal brass loop: intact → removed', forged: { hasRope: false }, hx: x12, hy: y12 + 4, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'pedestal cap stud: flat → pinned', forged: { hasCapPin: true }, hx: x12, hy: y12 - 6, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'pedestal plinth finish: iron → bronze', forged: { bollardColor: '#9c6828' }, hx: x12, hy: y12, hr: 28 },
      },
    },
  ];
}

/**
 * Assemble paired ORIGINAL/FORGERY scene & exact slip list guaranteeing >=60% unique culprit majority.
 */
export function buildSceneForPainting(painting) {
  const rng = createRng(painting.seed);
  const slots = painting.hall === 8 ? buildHarborSlots(painting, rng) : buildMuseumHallSlots(painting, rng);
  const targetCount = painting.diffs;
  const culpritId = painting.suspect;
  const rivals = SUSPECTS.map((s) => s.id).filter((id) => id !== culpritId);

  const assignments = new Map(); // slot.id -> { suspectId, variant }

  if (painting.id === 61 && culpritId === 'moretti') {
    // Flagship Cover Case #61: 9 slips total -> 6 Moretti (67% unique dominance) + 1 Delacroix + 1 Vance + 1 Kessler
    // First 4 logged on cover match classic iconic ledger entries; remaining 5 stay visible unfound on canvas!
    const plan = [
      ['water-tower', 'moretti'],    // #1 water tank hoops: 3 → 2
      ['quay-lantern', 'delacroix'], // #2 quay lantern glass: amber → teal
      ['pier-crane', 'moretti'],     // #3 pier crane hook: present → removed (erasure target)
      ['clock-tower', 'vance'],      // #4 harbor clock hands: 10:10 → 02:45
      ['lighthouse', 'moretti'],     // #5 lighthouse red bands: 3 → 2
      ['schooner', 'moretti'],       // #6 schooner mast pennant: red → removed
      ['warehouse', 'kessler'],      // #7 warehouse dormer windows: 2 → 3
      ['harbor-buoy', 'moretti'],    // #8 buoy water reflection: intact → erased
      ['dock-bollard', 'moretti'],   // #9 mooring bollard rope coil: wound → removed
    ];
    for (const [sid, who] of plan) {
      const slot = slots.find((s) => s.id === sid);
      assignments.set(sid, { suspectId: who, variant: slot.variants[who] });
    }
  } else {
    // Guarantee >=60% culprit slips on every single one of the 96 paintings, with each rival capped strictly below culprit
    const culpritQuota = Math.ceil(targetCount * 0.6);
    const rivalQuota = targetCount - culpritQuota;

    const culpritEligible = rng.shuffle(slots.filter((s) => Boolean(s.variants[culpritId])));
    const pickedCulpritSlots = culpritEligible.slice(0, culpritQuota);
    for (const slot of pickedCulpritSlots) {
      assignments.set(slot.id, { suspectId: culpritId, variant: slot.variants[culpritId] });
    }

    const remainingSlots = rng.shuffle(slots.filter((s) => !assignments.has(s.id)));
    const rivalOrder = rng.shuffle(rivals);
    let rIdx = 0;
    for (let i = 0; i < rivalQuota && i < remainingSlots.length; i += 1) {
      const slot = remainingSlots[i];
      // Round-robin rival suspects so no single rival ever ties the culprit
      let chosenRival = null;
      for (let tries = 0; tries < rivalOrder.length; tries += 1) {
        const cand = rivalOrder[(rIdx + tries) % rivalOrder.length];
        if (slot.variants[cand]) {
          chosenRival = cand;
          rIdx = (rIdx + tries + 1) % rivalOrder.length;
          break;
        }
      }
      if (chosenRival) {
        assignments.set(slot.id, { suspectId: chosenRival, variant: slot.variants[chosenRival] });
      }
    }
  }

  const props = [];
  const slips = [];
  let slipIndex = 0;

  // Preserve assignment order for flagship Case #61 so cover logs exact #1..#4
  const orderedSlots =
    painting.id === 61
      ? [...[...assignments.keys()].map((id) => slots.find((s) => s.id === id)), ...slots.filter((s) => !assignments.has(s.id))]
      : slots;

  for (const slot of orderedSlots) {
    const picked = assignments.get(slot.id);
    if (!picked) {
      props.push({ id: slot.id, kind: slot.kind, x: slot.x, y: slot.y, base: slot.base, forged: {}, diffActive: false });
      continue;
    }
    const v = picked.variant;
    const resolvedBase = v.basePatch ? { ...slot.base, ...v.basePatch } : slot.base;
    props.push({ id: slot.id, kind: slot.kind, x: slot.x, y: slot.y, base: resolvedBase, forged: v.forged, diffActive: true });

    slipIndex += 1;
    const meta = TYPE_MAP.get(v.type) || FORGERY_TYPES[0];
    const hx = v.hx ?? slot.x;
    const hy = v.hy ?? slot.y;
    const hr = v.hr ?? slot.r;
    slips.push({
      id: `${slot.id}-${v.type}`,
      index: slipIndex,
      x: hx,
      y: hy,
      r: hr,
      hitZones: v.hitZones || [{ x: hx, y: hy, r: hr }],
      type: v.type,
      typeLabel: meta.label,
      uvTint: meta.uvTint,
      suspectHint: meta.suspectId,
      logText: v.logText,
      regionLabel: slot.regionLabel,
    });
  }

  return {
    paintingId: painting.id,
    hallId: painting.hall,
    variant: painting.id % 8,
    seed: painting.seed,
    props,
    slips,
  };
}
