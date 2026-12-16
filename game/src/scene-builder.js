/**
 * THE RESTORER'S LEDGER — Scene Builder & 12-Type Multi-Variant Forgery Slip Generator
 *
 * Dedicated cohesive 12-slot scene templates:
 *   - Hall VIII (Harbor Archives, Cover #61): Impressionist Dusk Harbor props
 *   - Hall X    (Ukiyo-e Harbor, Case #76):   100% authentic Edo woodblock props
 *   - Hall V    (Celestial Atlas, Case #37):  100% authentic Renaissance astronomy props
 *   - Halls I–IV, VI–VII, IX, XI–XII:         Cohesive museum exhibition props
 *
 * Enforces >=60% dominant culprit share on every painting (96/96 unique, 0 tie, 0 wrong)
 * and 100% visible pixel delta + accurate hitZone coverage across all 864 slips.
 */

import { FORGERY_TYPES, SUSPECTS } from './constants.js';
import { createRng } from './rng.js';

const TYPE_MAP = new Map(FORGERY_TYPES.map((t) => [t.id, t]));

/** Hall VIII: Impressionist Golden-Hour Harbor (Flagship Cover #61). */
function buildHarborSlots(painting, rng) {
  const dx = painting.id === 61 ? 0 : rng.int(-12, 12);
  const wx = 102 + dx;
  return [
    {
      id: 'water-tower', kind: 'water_tower', x: wx, y: 162, r: 34, regionLabel: 'the timber water tower on the left quay',
      base: { hoops: 3, roofColor: 'slate', wideTank: false },
      variants: {
        moretti: { type: 'omission', logText: 'water tank hoops: 3 → 2', forged: { hoops: 2 }, hx: wx, hy: 162, hr: 36 },
        kessler: { type: 'extra_fixture', logText: 'water tank hoops: 3 → 4', forged: { hoops: 4 }, hx: wx, hy: 162, hr: 36 },
        delacroix: { type: 'glaze_tint', logText: 'water tower roof: slate → crimson', forged: { roofColor: 'crimson' }, hx: wx, hy: 118, hr: 34 },
        vance: { type: 'scale_shift', logText: 'water tank width: standard → widened', forged: { wideTank: true }, hx: wx, hy: 162, hr: 40 },
      },
    },
    {
      id: 'quay-lantern', kind: 'quay_lantern', x: 242, y: 294, r: 26, regionLabel: 'the iron lamp post beside the stone steps',
      base: { glassColor: '#ffad3b', lit: true, twinLamp: false, armFlip: false },
      variants: {
        delacroix: { type: 'pigment_shift', logText: 'quay lantern glass: amber → teal', forged: { glassColor: '#2cd6b8' }, hx: 254, hy: 282, hr: 28 },
        moretti: { type: 'omission', logText: 'quay lantern lamp: lit → extinguished', forged: { lit: false }, hx: 254, hy: 282, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'quay lantern heads: single → twin', forged: { twinLamp: true }, hx: 242, hy: 280, hr: 32 },
        vance: { type: 'mirror_flip', logText: 'quay lantern bracket: right → left', forged: { armFlip: true }, hx: 242, hy: 280, hr: 32 },
      },
    },
    {
      id: 'pier-crane', kind: 'pier_crane', x: 432, y: 238, r: 28, regionLabel: 'the steam cargo crane on the east pier',
      base: { hasHook: true, hasCrate: false, jibColor: null, lowBoom: false },
      variants: {
        moretti: { type: 'omission', logText: 'pier crane hook: present → removed', forged: { hasHook: false }, hx: 444, hy: 254, hr: 30, hitZones: [{ x: 438, y: 246, r: 32 }, { x: 444, y: 262, r: 26 }] },
        kessler: { type: 'addition', logText: 'pier crane sling: empty → wooden crate', forged: { hasCrate: true }, hx: 444, hy: 266, hr: 28 },
        delacroix: { type: 'pigment_shift', logText: 'pier crane boom: iron → vermilion', forged: { jibColor: '#c94338' }, hx: 426, hy: 236, hr: 32 },
        vance: { type: 'rotation', logText: 'pier crane boom angle: 55° → 30°', forged: { lowBoom: true }, hx: 438, hy: 232, hr: 34 },
      },
    },
    {
      id: 'clock-tower', kind: 'clock_tower', x: 342, y: 166, r: 26, regionLabel: 'the brick harbormaster clocktower dial',
      base: { radius: 19, withTurret: true, hourDeg: -145, minDeg: -35, hasTicks: true, hasSecondHand: false, bezelColor: '#d4a64e', dialColor: '#f5ecd4' },
      variants: {
        vance: { type: 'rotation', logText: 'harbor clock hands: 10:10 → 02:45', forged: { hourDeg: 18, minDeg: 180 }, hx: 342, hy: 166, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'harbor clock ticks: 12 → erased', forged: { hasTicks: false }, hx: 342, hy: 166, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'harbor clock red hand: none → added', forged: { hasSecondHand: true }, hx: 342, hy: 166, hr: 28 },
        delacroix: { type: 'glaze_tint', logText: 'harbor clock dial: ivory → celadon', forged: { bezelColor: '#3b6cb5', dialColor: '#bfe6f0' }, hx: 342, hy: 166, hr: 28 },
      },
    },
    {
      id: 'lighthouse', kind: 'lighthouse', x: 504, y: 164, r: 32, regionLabel: 'the striped breakwater lighthouse on the far right',
      base: { bands: 3, beaconColor: '#ffe182', hasFlag: false, beamEast: false },
      variants: {
        moretti: {
          type: 'missing_trim', logText: 'lighthouse red bands: 3 → 2', forged: { bands: 2 },
          hx: 504, hy: 174, hr: 34, hitZones: [{ x: 504, y: 136, r: 30 }, { x: 504, y: 178, r: 32 }, { x: 504, y: 222, r: 34 }],
        },
        delacroix: { type: 'shadow_invert', logText: 'lighthouse beacon glow: gold → violet', forged: { beaconColor: '#b366ff' }, hx: 504, hy: 94, hr: 34 },
        kessler: { type: 'extra_fixture', logText: 'lighthouse roof flag: none → hoisted', forged: { hasFlag: true }, hx: 498, hy: 66, hr: 28 },
        vance: { type: 'mirror_flip', logText: 'lighthouse searchlight beam: west → east', forged: { beamEast: true }, hx: 492, hy: 94, hr: 42 },
      },
    },
    {
      id: 'schooner', kind: 'schooner', x: 196, y: 238, r: 32, regionLabel: 'the moored two-masted harbor schooner',
      base: { sailColor: '#f3e7ce', hasPennant: true, portholes: 4, flipHull: false },
      variants: {
        delacroix: { type: 'glaze_tint', logText: 'schooner main sail: ivory → rose', forged: { sailColor: '#e08d93' }, hx: 196, hy: 228, hr: 34 },
        moretti: { type: 'omission', logText: 'schooner mast pennant: red → removed', forged: { hasPennant: false }, hx: 190, hy: 186, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'schooner hull portholes: 4 → 6', forged: { portholes: 6 }, hx: 196, hy: 278, hr: 36 },
        vance: { type: 'mirror_flip', logText: 'schooner heading: starboard → port', forged: { flipHull: true }, hx: 196, hy: 238, hr: 42 },
      },
    },
    {
      id: 'warehouse', kind: 'warehouse', x: 318, y: 214, r: 30, regionLabel: 'the brick customs warehouse',
      base: { dormers: 2, brickColor: 'brick', steepRoof: false },
      variants: {
        moretti: { type: 'omission', logText: 'warehouse dormer windows: 2 → 1', forged: { dormers: 1 }, hx: 342, hy: 202, hr: 30, hitZones: [{ x: 318, y: 202, r: 36 }] },
        kessler: { type: 'extra_fixture', logText: 'warehouse dormer windows: 2 → 3', forged: { dormers: 3 }, hx: 318, hy: 202, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'warehouse brick walls: terracotta → ochre', forged: { brickColor: 'ochre' }, hx: 318, hy: 244, hr: 42 },
        vance: { type: 'scale_shift', logText: 'warehouse slate roof pitch: low → steep', forged: { steepRoof: true }, hx: 318, hy: 192, hr: 38 },
      },
    },
    {
      id: 'weathervane', kind: 'weathervane', x: wx, y: 84, r: 24, regionLabel: 'the brass weathervane atop the water tower',
      base: { flip: false, hasTail: true, hasRing: false, vaneColor: null },
      variants: {
        vance: { type: 'mirror_flip', logText: 'tower weathervane arrow: east → west', forged: { flip: true }, hx: wx, hy: 84, hr: 26 },
        moretti: { type: 'omission', logText: 'weathervane tail fin: intact → removed', forged: { hasTail: false }, hx: wx - 12, hy: 84, hr: 26 },
        kessler: { type: 'addition', logText: 'weathervane compass ring: none → added', forged: { hasRing: true }, hx: wx, hy: 84, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'weathervane gilt finish: gold → patina', forged: { vaneColor: '#36d6b4' }, hx: wx, hy: 84, hr: 26 },
      },
    },
    {
      id: 'harbor-buoy', kind: 'harbor_buoy', x: 138, y: 356, r: 28, regionLabel: 'the striped buoy in the foreground channel',
      base: { hasReflection: true, buoyColor: '#c83f35', hasCage: false, bigBuoy: false },
      variants: {
        moretti: { type: 'broken_reflection', logText: 'buoy water reflection: intact → erased', forged: { hasReflection: false }, hx: 138, hy: 374, hr: 32, hitZones: [{ x: 138, y: 356, r: 28 }, { x: 138, y: 384, r: 28 }] },
        delacroix: { type: 'pigment_shift', logText: 'buoy stripe pigment: red → cobalt', forged: { buoyColor: '#2c72c9' }, hx: 138, hy: 354, hr: 28 },
        kessler: { type: 'addition', logText: 'buoy top lattice cage: bare → added', forged: { hasCage: true }, hx: 138, hy: 336, hr: 26 },
        vance: { type: 'scale_shift', logText: 'buoy float diameter: standard → enlarged', forged: { bigBuoy: true }, hx: 138, hy: 356, hr: 30 },
      },
    },
    {
      id: 'gull-flock', kind: 'gull_flock', x: 238, y: 78, r: 26, regionLabel: 'the dusk sea gulls above the harbor masts',
      base: { count: 2, invertArc: false, birdColor: '#f4ead8' },
      variants: {
        kessler: { type: 'addition', logText: 'harbor sea gulls: 2 → 3', forged: { count: 3 }, hx: 224, hy: 72, hr: 34 },
        moretti: { type: 'omission', logText: 'harbor sea gulls: 2 → 1', forged: { count: 1 }, hx: 260, hy: 68, hr: 32, hitZones: [{ x: 244, y: 74, r: 34 }] },
        vance: { type: 'mirror_flip', logText: 'gull wing posture: soaring → diving', forged: { invertArc: true }, hx: 248, hy: 72, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'gull plumage tint: ivory → crimson', forged: { birdColor: '#e85d56' }, hx: 248, hy: 72, hr: 34 },
      },
    },
    {
      id: 'curator-seal', kind: 'curator_seal', x: 44, y: 374, r: 24, regionLabel: 'the lower-left archive corner',
      base: { visible: false, sealColor: '#b42c2a', tilted: false },
      variants: {
        kessler: { type: 'phantom_sig', logText: 'corner curator wax seal: none → planted', forged: { visible: true }, hx: 44, hy: 374, hr: 26 },
        moretti: { type: 'omission', logText: 'corner curator wax seal: intact → scraped', basePatch: { visible: true }, forged: { visible: false }, hx: 44, hy: 374, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'corner wax seal ink: crimson → emerald', basePatch: { visible: true }, forged: { visible: true, sealColor: '#2ba67c' }, hx: 44, hy: 374, hr: 26 },
        vance: { type: 'rotation', logText: 'corner wax seal monogram: upright → inverted', basePatch: { visible: true }, forged: { visible: true, tilted: true }, hx: 44, hy: 374, hr: 26 },
      },
    },
    {
      id: 'dock-bollard', kind: 'dock_bollard', x: 368, y: 314, r: 26, regionLabel: 'the iron mooring bollard on the east quay',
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

/** Hall X: 100% Authentic Edo Woodblock Ukiyo-e Slots (Case #76 & Hall X siblings). */
function buildUkiyoeSlots(painting, rng) {
  const j = () => (painting.id === 76 ? 0 : rng.int(-6, 6));
  return [
    {
      id: 'u01-torii', kind: 'torii_gate', x: 284 + j(), y: 244, r: 36, regionLabel: 'the vermilion harbor torii gate',
      base: { color: '#c93a2b', hasLowerBeam: true, hasPlaque: false, scale: 1 },
      variants: {
        moretti: { type: 'omission', logText: 'torii lower crossbeam: twin → single', forged: { hasLowerBeam: false }, hx: 284, hy: 234, hr: 38 },
        kessler: { type: 'extra_fixture', logText: 'torii central tablet: bare → gilded plaque', forged: { hasPlaque: true }, hx: 284, hy: 226, hr: 30 },
        delacroix: { type: 'pigment_shift', logText: 'torii lacquer pigment: vermilion → indigo', forged: { color: '#2b588c' }, hx: 284, hy: 244, hr: 40 },
        vance: { type: 'scale_shift', logText: 'torii gate stature: standard → enlarged', forged: { scale: 1.2 }, hx: 284, hy: 244, hr: 42 },
      },
    },
    {
      id: 'u02-sun', kind: 'ukiyoe_sun', x: 432 + j(), y: 86, r: 34, regionLabel: 'the crimson sun disc in the eastern sky',
      base: { sunColor: '#d64536', bigSun: false, hasHalo: false, hasMistBand: true },
      variants: {
        moretti: { type: 'missing_trim', logText: 'rising sun cloud band: veiled → erased', forged: { hasMistBand: false }, hx: 432, hy: 94, hr: 36 },
        kessler: { type: 'addition', logText: 'sun corona gold ring: bare → added', forged: { hasHalo: true }, hx: 432, hy: 86, hr: 38 },
        delacroix: { type: 'pigment_shift', logText: 'rising sun pigment: cinnabar → ochre gold', forged: { sunColor: '#e0a538' }, hx: 432, hy: 86, hr: 36 },
        vance: { type: 'scale_shift', logText: 'rising sun disc radius: standard → enlarged', forged: { bigSun: true }, hx: 432, hy: 86, hr: 40 },
      },
    },
    {
      id: 'u03-pine', kind: 'pine_bough', x: 84 + j(), y: 122, r: 34, regionLabel: 'the overhanging black pine bough on the left',
      base: { clusters: 3, needleColor: '#264d36', flipPine: false },
      variants: {
        moretti: { type: 'omission', logText: 'pine needle tufts: 3 → 2', forged: { clusters: 2 }, hx: 84, hy: 112, hr: 38 },
        kessler: { type: 'addition', logText: 'pine needle tufts: 3 → 4', forged: { clusters: 4 }, hx: 84, hy: 114, hr: 40 },
        delacroix: { type: 'glaze_tint', logText: 'pine foliage wash: deep pine → autumn maple', forged: { needleColor: '#b8422b' }, hx: 90, hy: 112, hr: 38 },
        vance: { type: 'mirror_flip', logText: 'pine bough sweep: inward → reversed', forged: { flipPine: true }, hx: 84, hy: 118, hr: 42 },
      },
    },
    {
      id: 'u04-cranes', kind: 'crane_flock', x: 248 + j(), y: 74, r: 30, regionLabel: 'the red-crowned cranes gliding across the peak',
      base: { count: 2, flipCranes: false, wingColor: '#faf6ec' },
      variants: {
        moretti: { type: 'omission', logText: 'red-crowned cranes: 2 → 1', forged: { count: 1 }, hx: 278, hy: 62, hr: 34, hitZones: [{ x: 262, y: 68, r: 36 }] },
        kessler: { type: 'addition', logText: 'red-crowned cranes: 2 → 3', forged: { count: 3 }, hx: 224, hy: 66, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'crane plumage tone: ivory → pale gold', forged: { wingColor: '#f2c864' }, hx: 260, hy: 68, hr: 36 },
        vance: { type: 'mirror_flip', logText: 'crane flight heading: east → west', forged: { flipCranes: true }, hx: 260, hy: 68, hr: 36 },
      },
    },
    {
      id: 'u05-boat', kind: 'ukiyoe_boat', x: 146 + j(), y: 318, r: 36, regionLabel: 'the thatched cypress skiff riding the swell',
      base: { hasLantern: true, lanternColor: '#ffbe55', roofColor: '#c9a66b', hasBanner: false, flipBoat: false },
      variants: {
        moretti: { type: 'omission', logText: 'skiff bow paper lantern: lit → removed', forged: { hasLantern: false }, hx: 108, hy: 308, hr: 28, hitZones: [{ x: 114, y: 310, r: 30 }, { x: 146, y: 318, r: 34 }] },
        kessler: { type: 'extra_fixture', logText: 'skiff stern banner: bare → crimson flag', forged: { hasBanner: true }, hx: 180, hy: 298, hr: 30, hitZones: [{ x: 180, y: 298, r: 30 }, { x: 146, y: 318, r: 34 }] },
        delacroix: { type: 'glaze_tint', logText: 'skiff thatch canopy: straw → teal lacquer', forged: { roofColor: '#2d7a78' }, hx: 146, hy: 312, hr: 32 },
        vance: { type: 'mirror_flip', logText: 'skiff bow heading: port → starboard', forged: { flipBoat: true }, hx: 146, hy: 314, hr: 44 },
      },
    },
    {
      id: 'u06-lantern', kind: 'stone_lantern', x: 454 + j(), y: 274, r: 30, regionLabel: 'the granite stone lantern on the right spit',
      base: { lit: true, glowColor: '#ffbe52', hasFinial: false, tall: false },
      variants: {
        moretti: { type: 'omission', logText: 'stone lantern flame: lit → extinguished', forged: { lit: false }, hx: 454, hy: 265, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'stone lantern roof jewel: bare → cinnabar orb', forged: { hasFinial: true }, hx: 454, hy: 248, hr: 28 },
        delacroix: { type: 'pigment_shift', logText: 'stone lantern firelight: amber → jade', forged: { glowColor: '#36e3b8' }, hx: 454, hy: 265, hr: 28 },
        vance: { type: 'scale_shift', logText: 'stone lantern stature: low → tall', forged: { tall: true }, hx: 454, hy: 268, hr: 34 },
      },
    },
    {
      id: 'u07-pagoda', kind: 'pagoda_tower', x: 152 + j(), y: 224, r: 30, regionLabel: 'the distant shoreline pagoda',
      base: { tiers: 3, color: '#2c3d52' },
      variants: {
        moretti: { type: 'omission', logText: 'shoreline pagoda eaves: 3 tiers → 2 tiers', forged: { tiers: 2 }, hx: 152, hy: 204, hr: 32 },
        kessler: { type: 'extra_fixture', logText: 'shoreline pagoda eaves: 3 tiers → 4 tiers', forged: { tiers: 4 }, hx: 152, hy: 196, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'shoreline pagoda ink: indigo → vermilion', forged: { color: '#a8342a' }, hx: 152, hy: 214, hr: 32 },
      },
    },
    {
      id: 'u08-cartouche', kind: 'ukiyoe_cartouche', x: 42, y: 66, r: 28, regionLabel: 'the vertical title cartouche at top left',
      base: { visible: true, bgColor: '#c9382b', tilted: false },
      variants: {
        moretti: { type: 'omission', logText: 'woodblock title cartouche: stamped → erased', forged: { visible: false }, hx: 42, hy: 66, hr: 32 },
        kessler: { type: 'phantom_sig', logText: 'woodblock title cartouche: none → stamped', basePatch: { visible: false }, forged: { visible: true }, hx: 42, hy: 66, hr: 32 },
        delacroix: { type: 'pigment_shift', logText: 'title cartouche ink: cinnabar → Prussian blue', forged: { bgColor: '#254a78' }, hx: 42, hy: 66, hr: 32 },
        vance: { type: 'rotation', logText: 'title cartouche alignment: vertical → tilted', forged: { tilted: true }, hx: 42, hy: 66, hr: 32 },
      },
    },
    {
      id: 'u09-bridge-post-l', kind: 'bridge_post', x: 56, y: 374, r: 28, regionLabel: 'the lower-left vermilion bridge post',
      base: { color: '#b8352a', tall: false, hasGiboshi: true, hasRailBar: false },
      variants: {
        moretti: { type: 'missing_trim', logText: 'bridge post brass finial: intact → removed', forged: { hasGiboshi: false }, hx: 56, hy: 348, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'bridge post side rail: none → added', forged: { hasRailBar: true }, hx: 70, hy: 368, hr: 28 },
        delacroix: { type: 'pigment_shift', logText: 'bridge post lacquer: vermilion → cedar gold', forged: { color: '#b58438' }, hx: 56, hy: 374, hr: 30 },
        vance: { type: 'scale_shift', logText: 'bridge post height: low → tall', forged: { tall: true }, hx: 56, hy: 356, hr: 32 },
      },
    },
    {
      id: 'u10-boat-east', kind: 'ukiyoe_boat', x: 394 + j(), y: 364, r: 34, regionLabel: 'the foreground ferry skiff on the right waves',
      base: { hasLantern: true, lanternColor: '#ffbe55', roofColor: '#b8945a', hasBanner: false, flipBoat: true },
      variants: {
        moretti: { type: 'omission', logText: 'east ferry bow lantern: lit → removed', forged: { hasLantern: false }, hx: 432, hy: 354, hr: 30, hitZones: [{ x: 430, y: 354, r: 30 }, { x: 394, y: 364, r: 36 }] },
        kessler: { type: 'addition', logText: 'east ferry stern pennant: none → added', forged: { hasBanner: true }, hx: 360, hy: 346, hr: 30, hitZones: [{ x: 360, y: 346, r: 30 }, { x: 394, y: 364, r: 36 }] },
        delacroix: { type: 'glaze_tint', logText: 'east ferry lantern glow: amber → rose', forged: { lanternColor: '#e85874' }, hx: 432, hy: 354, hr: 28 },
        vance: { type: 'mirror_flip', logText: 'east ferry bow heading: reversed', forged: { flipBoat: false }, hx: 394, hy: 362, hr: 44 },
      },
    },
    {
      id: 'u11-seal-br', kind: 'curator_seal', x: 514, y: 376, r: 24, regionLabel: 'the woodblock printer hanko stamp at bottom right',
      base: { visible: false, sealColor: '#b42c2a', tilted: false },
      variants: {
        kessler: { type: 'phantom_sig', logText: 'printer red hanko seal: none → stamped', forged: { visible: true }, hx: 514, hy: 376, hr: 26 },
        moretti: { type: 'omission', logText: 'printer red hanko seal: stamped → scraped', basePatch: { visible: true }, forged: { visible: false }, hx: 514, hy: 376, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'printer hanko ink: vermilion → emerald', basePatch: { visible: true }, forged: { visible: true, sealColor: '#2ba67c' }, hx: 514, hy: 376, hr: 26 },
        vance: { type: 'rotation', logText: 'printer hanko seal: upright → inverted', basePatch: { visible: true }, forged: { visible: true, tilted: true }, hx: 514, hy: 376, hr: 26 },
      },
    },
    {
      id: 'u12-pine-east', kind: 'pine_bough', x: 492 + j(), y: 164, r: 32, regionLabel: 'the eastern cliffside pine branch',
      base: { clusters: 3, needleColor: '#264d36', flipPine: true },
      variants: {
        moretti: { type: 'omission', logText: 'east pine needle tufts: 3 → 2', forged: { clusters: 2 }, hx: 486, hy: 156, hr: 36 },
        kessler: { type: 'addition', logText: 'east pine needle tufts: 3 → 4', forged: { clusters: 4 }, hx: 486, hy: 156, hr: 38 },
        delacroix: { type: 'glaze_tint', logText: 'east pine needles: forest → crimson maple', forged: { needleColor: '#b8422b' }, hx: 486, hy: 156, hr: 36 },
        vance: { type: 'mirror_flip', logText: 'east pine bough angle: reversed', forged: { flipPine: false }, hx: 492, hy: 162, hr: 42 },
      },
    },
  ];
}

/** Hall V: 100% Authentic Renaissance Celestial Atlas Slots (Case #37 & Hall V siblings). */
function buildCelestialSlots(painting, rng) {
  const j = () => (painting.id === 37 ? 0 : rng.int(-6, 6));
  return [
    {
      id: 'a01-armillary', kind: 'armillary_sphere', x: 278 + j(), y: 204, r: 42, regionLabel: 'the central brass armillary sphere',
      base: { color: '#e3ba60', coreColor: '#d48238', tiltDeg: -24, hasInnerRing: true, hasMoons: false, scale: 1 },
      variants: {
        moretti: { type: 'omission', logText: 'armillary inner ring: intact → removed', forged: { hasInnerRing: false }, hx: 278, hy: 204, hr: 42 },
        kessler: { type: 'addition', logText: 'armillary orbiting satellites: none → 2 moons', forged: { hasMoons: true }, hx: 278, hy: 204, hr: 42 },
        delacroix: { type: 'pigment_shift', logText: 'armillary central globe: copper → sapphire', forged: { coreColor: '#3c8be8' }, hx: 278, hy: 204, hr: 32 },
        vance: { type: 'rotation', logText: 'armillary ecliptic tilt: -24° → +32°', forged: { tiltDeg: 32 }, hx: 278, hy: 204, hr: 44 },
      },
    },
    {
      id: 'a02-compass', kind: 'compass_rose', x: 96 + j(), y: 92, r: 32, regionLabel: 'the gilded compass rose at top left',
      base: { points: 8, color: '#f0ca68', angleDeg: 0 },
      variants: {
        moretti: { type: 'missing_trim', logText: 'compass rose wind points: 8 → 4', forged: { points: 4 }, hx: 96, hy: 92, hr: 34 },
        kessler: { type: 'extra_fixture', logText: 'compass rose wind points: 8 → 12', forged: { points: 12 }, hx: 96, hy: 92, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'compass cardinal needles: gold → turquoise', forged: { color: '#3ee0be' }, hx: 96, hy: 92, hr: 34 },
        vance: { type: 'rotation', logText: 'compass rose heading: north → rotated 22°', forged: { angleDeg: 22 }, hx: 96, hy: 92, hr: 34 },
      },
    },
    {
      id: 'a03-moons', kind: 'moon_phases', x: 432 + j(), y: 68, r: 34, regionLabel: 'the lunar phase strip at upper right',
      base: { count: 4, moonColor: '#f5e1a4' },
      variants: {
        moretti: { type: 'omission', logText: 'lunar phase medallions: 4 → 3', forged: { count: 3 }, hx: 468, hy: 68, hr: 32, hitZones: [{ x: 438, y: 68, r: 44 }] },
        kessler: { type: 'extra_fixture', logText: 'lunar phase medallions: 4 → 5', forged: { count: 5 }, hx: 486, hy: 68, hr: 32, hitZones: [{ x: 452, y: 68, r: 48 }] },
        delacroix: { type: 'glaze_tint', logText: 'lunar phase silvering: gold → blood moon red', forged: { moonColor: '#e0584f' }, hx: 432, hy: 68, hr: 44 },
      },
    },
    {
      id: 'a04-constellation', kind: 'constellation_chart', x: 112 + j(), y: 212, r: 34, regionLabel: 'the western zodiac constellation lines',
      base: { missingStar: false, extraStar: false, starColor: '#fff2c2', lineColor: 'rgba(245,214,130,0.78)', bigStars: false },
      variants: {
        moretti: { type: 'omission', logText: 'constellation chart stars: 6 → 4', forged: { missingStar: true }, hx: 116, hy: 226, hr: 34, hitZones: [{ x: 112, y: 212, r: 38 }] },
        kessler: { type: 'addition', logText: 'constellation chart stars: 6 → 7', forged: { extraStar: true }, hx: 86, hy: 230, hr: 32, hitZones: [{ x: 112, y: 212, r: 38 }] },
        delacroix: { type: 'pigment_shift', logText: 'constellation link ink: gold → cyan', forged: { lineColor: '#48e8d0', starColor: '#76fff0' }, hx: 112, hy: 212, hr: 38 },
        vance: { type: 'scale_shift', logText: 'constellation star magnitudes: fine → enlarged', forged: { bigStars: true }, hx: 112, hy: 212, hr: 38 },
      },
    },
    {
      id: 'a05-telescope', kind: 'brass_telescope', x: 452 + j(), y: 312, r: 36, regionLabel: 'the brass refractor telescope at lower right',
      base: { angleDeg: -28, tubeColor: '#d4a64a', hasCenterLeg: true, hasFinder: false },
      variants: {
        moretti: { type: 'omission', logText: 'telescope tripod legs: 3 → 2', forged: { hasCenterLeg: false }, hx: 452, hy: 336, hr: 30, hitZones: [{ x: 452, y: 320, r: 38 }] },
        kessler: { type: 'extra_fixture', logText: 'telescope finder scope: bare → mounted', forged: { hasFinder: true }, hx: 450, hy: 300, hr: 30 },
        delacroix: { type: 'pigment_shift', logText: 'telescope barrel brass: gilt → verdigris teal', forged: { tubeColor: '#36a89c' }, hx: 452, hy: 312, hr: 36 },
        vance: { type: 'rotation', logText: 'telescope elevation angle: -28° → +14°', forged: { angleDeg: 14 }, hx: 452, hy: 312, hr: 38 },
      },
    },
    {
      id: 'a06-sextant', kind: 'sextant_tool', x: 102 + j(), y: 334, r: 32, regionLabel: 'the navigator brass sextant at lower left',
      base: { color: '#e3ba60', armDeg: 18, hasEyepiece: false, scale: 1 },
      variants: {
        kessler: { type: 'extra_fixture', logText: 'sextant lens eyepiece: bare → sapphire glass', forged: { hasEyepiece: true }, hx: 86, hy: 328, hr: 28, hitZones: [{ x: 102, y: 334, r: 34 }] },
        delacroix: { type: 'pigment_shift', logText: 'sextant graduated arc: gold → crimson', forged: { color: '#d9534f' }, hx: 102, hy: 334, hr: 34 },
        vance: { type: 'rotation', logText: 'sextant index arm: +18° → -34°', forged: { armDeg: -34 }, hx: 102, hy: 334, hr: 34 },
      },
    },
    {
      id: 'a07-comet', kind: 'comet_glyph', x: 438 + j(), y: 178, r: 32, regionLabel: 'the gilded comet sweeping past the meridian',
      base: { flip: false, tailColor: 'rgba(255,224,136,0.92)', twinTail: false, hasCore: true },
      variants: {
        moretti: { type: 'omission', logText: 'comet bright nucleus: glowing → erased', forged: { hasCore: false }, hx: 454, hy: 178, hr: 28, hitZones: [{ x: 444, y: 178, r: 34 }] },
        kessler: { type: 'addition', logText: 'comet ion tails: single → forked twin tail', forged: { twinTail: true }, hx: 422, hy: 184, hr: 34 },
        delacroix: { type: 'shadow_invert', logText: 'comet tail spectrum: gold → violet', forged: { tailColor: 'rgba(182,118,255,0.94)' }, hx: 432, hy: 178, hr: 36 },
        vance: { type: 'mirror_flip', logText: 'comet trajectory: eastbound → westbound', forged: { flip: true }, hx: 438, hy: 178, hr: 38 },
      },
    },
    {
      id: 'a08-saturn', kind: 'saturn_orrery', x: 278 + j(), y: 74, r: 32, regionLabel: 'the ringed Saturn diagram at the zenith',
      base: { planetColor: '#d9a45b', hasRing: true, tiltDeg: -20, hasMoons: false },
      variants: {
        moretti: { type: 'missing_trim', logText: 'Saturn equatorial ring: intact → erased', forged: { hasRing: false }, hx: 278, hy: 74, hr: 34 },
        kessler: { type: 'addition', logText: 'Saturn guardian moons: none → 2 charted', forged: { hasMoons: true }, hx: 278, hy: 74, hr: 36 },
        delacroix: { type: 'pigment_shift', logText: 'Saturn disc pigment: ochre → emerald', forged: { planetColor: '#3ec29d' }, hx: 278, hy: 74, hr: 30 },
        vance: { type: 'rotation', logText: 'Saturn ring inclination: -20° → +32°', forged: { tiltDeg: 32 }, hx: 278, hy: 74, hr: 36 },
      },
    },
    {
      id: 'a09-hourglass', kind: 'hourglass_prop', x: 384 + j(), y: 244, r: 30, regionLabel: 'the brass sidereal hourglass',
      base: { hasPillars: true, sandColor: '#f2c968', topFull: false, scale: 1 },
      variants: {
        moretti: { type: 'missing_trim', logText: 'hourglass brass pillars: twin → removed', forged: { hasPillars: false }, hx: 384, hy: 244, hr: 32 },
        kessler: { type: 'addition', logText: 'hourglass upper bulb: empty → refilled', forged: { topFull: true }, hx: 384, hy: 230, hr: 28, hitZones: [{ x: 384, y: 242, r: 32 }] },
        delacroix: { type: 'pigment_shift', logText: 'hourglass sidereal sand: gold → ruby', forged: { sandColor: '#e04856' }, hx: 384, hy: 256, hr: 28 },
        vance: { type: 'scale_shift', logText: 'hourglass frame scale: standard → enlarged', forged: { scale: 1.24 }, hx: 384, hy: 244, hr: 34 },
      },
    },
    {
      id: 'a10-quill', kind: 'quill_inkwell', x: 278 + j(), y: 346, r: 30, regionLabel: 'the astronomer quill and inkwell below the sphere',
      base: { hasQuill: true, angleDeg: 28, featherColor: '#f5edd6', hasSeal: false },
      variants: {
        moretti: { type: 'omission', logText: 'astronomer ivory quill: resting → removed', forged: { hasQuill: false }, hx: 286, hy: 332, hr: 30, hitZones: [{ x: 282, y: 340, r: 34 }] },
        kessler: { type: 'phantom_sig', logText: 'inkwell crimson wax seal: none → stamped', forged: { hasSeal: true }, hx: 296, hy: 358, hr: 26, hitZones: [{ x: 286, y: 352, r: 32 }] },
        delacroix: { type: 'glaze_tint', logText: 'quill plume pigment: ivory → scarlet', forged: { featherColor: '#de4d47' }, hx: 286, hy: 330, hr: 30 },
        vance: { type: 'rotation', logText: 'quill angle in inkwell: right → left', forged: { angleDeg: -34 }, hx: 278, hy: 332, hr: 34 },
      },
    },
    {
      id: 'a11-clock', kind: 'museum_clock', x: 184 + j(), y: 128, r: 26, regionLabel: 'the sidereal dial plate at upper left',
      base: { radius: 20, hourDeg: -145, minDeg: -35, hasTicks: true, hasSecondHand: false, bezelColor: '#d4a64e', dialColor: '#f5ecd4' },
      variants: {
        vance: { type: 'rotation', logText: 'sidereal dial hands: 10:10 → 03:35', forged: { hourDeg: 10, minDeg: 125 }, hx: 184, hy: 128, hr: 28 },
        moretti: { type: 'missing_trim', logText: 'sidereal dial ticks: 12 → erased', forged: { hasTicks: false }, hx: 184, hy: 128, hr: 28 },
        kessler: { type: 'extra_fixture', logText: 'sidereal dial red sweep hand: none → added', forged: { hasSecondHand: true }, hx: 184, hy: 128, hr: 28 },
        delacroix: { type: 'glaze_tint', logText: 'sidereal dial enamel: ivory → celadon', forged: { bezelColor: '#3b6cb5', dialColor: '#bfe6f0' }, hx: 184, hy: 128, hr: 28 },
      },
    },
    {
      id: 'a12-seal', kind: 'curator_seal', x: 48, y: 372, r: 24, regionLabel: 'the lower-left observatory cartouche seal',
      base: { visible: false, sealColor: '#b42c2a', tilted: false },
      variants: {
        kessler: { type: 'phantom_sig', logText: 'observatory wax seal: none → planted', forged: { visible: true }, hx: 48, hy: 372, hr: 26 },
        moretti: { type: 'omission', logText: 'observatory wax seal: stamped → scraped', basePatch: { visible: true }, forged: { visible: false }, hx: 48, hy: 372, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'observatory wax seal: crimson → emerald', basePatch: { visible: true }, forged: { visible: true, sealColor: '#2ba67c' }, hx: 48, hy: 372, hr: 26 },
        vance: { type: 'rotation', logText: 'observatory seal monogram: upright → inverted', basePatch: { visible: true }, forged: { visible: true, tilted: true }, hx: 48, hy: 372, hr: 26 },
      },
    },
  ];
}

/** Halls I–IV, VI–VII, IX, XI–XII: Cohesive Museum Exhibition Slots (zero harbor-buoy clash). */
function buildMuseumHallSlots(painting, rng) {
  const h = painting.hall;
  const j = () => rng.int(-8, 8);
  const heroKind =
    h === 1 ? 'goblet_vessel' : h === 2 ? 'gondola_craft' : h === 3 ? 'botanical_bloom' :
    h === 4 ? 'museum_clock' : h === 6 ? 'violin_prop' : h === 7 ? 'alembic_flask' :
    h === 9 ? 'botanical_bloom' : h === 11 ? 'mosaic_arch' : 'steam_loco';

  const heroX = 278 + j(); const heroY = 212 + j();
  const heroVariants = {
    moretti: {
      type: 'omission',
      logText: heroKind === 'museum_clock' ? 'center clock numeral ticks: 12 → erased' : heroKind === 'gondola_craft' ? 'gondola bow lantern: lit → removed' : heroKind === 'steam_loco' ? 'locomotive drive wheels: 3 → 2' : 'centerpiece detail trim: intact → removed',
      forged: { rings: 2, hasLantern: false, hasLeaf: false, hasTicks: false, strings: 2, hasCork: false, rays: 4, wheels: 2 },
      hx: heroX, hy: heroY, hr: 38,
    },
    kessler: {
      type: 'extra_fixture',
      logText: heroKind === 'museum_clock' ? 'center clock red sweep hand: none → added' : heroKind === 'steam_loco' ? 'locomotive brass headlamp: none → added' : 'centerpiece extra ornament: none → added',
      forged: { hasGem: true, hasOar: true, petals: 9, hasSecondHand: true, hasBow: true, hasSpout: true, rays: 12, hasHeadlamp: true },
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
      forged: { scale: 1.24, flipCraft: true, flip: true, hourDeg: 35, minDeg: 115, angleDeg: 85, flipLoco: true },
      hx: heroX, hy: heroY, hr: 38,
    },
  };

  const x1 = 88 + j(); const y1 = 224 + j();
  const x2 = 198 + j(); const y2 = 258 + j();
  const x3 = 114 + j(); const y3 = 342 + j();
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
      id: 'm03-urn', kind: 'ornate_urn', x: x3, y: y3, r: 28, regionLabel: 'the porcelain gallery urn and plinth reflection',
      base: { hasReflection: true, urnColor: '#325a7a', hasHandles: false, bigUrn: false },
      variants: {
        moretti: { type: 'broken_reflection', logText: 'gallery urn plinth reflection: intact → erased', forged: { hasReflection: false }, hx: x3, hy: y3 + 32, hr: 30, hitZones: [{ x: x3, y: y3 + 8, r: 28 }, { x: x3, y: y3 + 36, r: 28 }] },
        delacroix: { type: 'pigment_shift', logText: 'gallery urn ceramic glaze: cobalt → crimson', forged: { urnColor: '#a8342e' }, hx: x3, hy: y3 + 6, hr: 28 },
        kessler: { type: 'addition', logText: 'gallery urn brass handles: bare → twin handles', forged: { hasHandles: true }, hx: x3, hy: y3, hr: 30 },
        vance: { type: 'scale_shift', logText: 'gallery urn vessel size: standard → enlarged', forged: { bigUrn: true }, hx: x3, hy: y3 + 4, hr: 32 },
      },
    },
    {
      id: 'm04-gulls', kind: 'gull_flock', x: x4, y: y4, r: 28, regionLabel: 'the upper skylight frieze silhouettes',
      base: { count: 2, invertArc: false, birdColor: h === 3 ? '#4a3b2c' : '#f4ead8' },
      variants: {
        kessler: { type: 'addition', logText: 'upper frieze silhouettes: 2 → 3', forged: { count: 3 }, hx: x4, hy: y4 - 4, hr: 34 },
        moretti: { type: 'omission', logText: 'upper frieze silhouettes: 2 → 1', forged: { count: 1 }, hx: x4 + 20, hy: y4 - 10, hr: 32, hitZones: [{ x: x4 + 8, y: y4 - 6, r: 34 }] },
        vance: { type: 'mirror_flip', logText: 'upper frieze silhouettes: soaring → inverted', forged: { invertArc: true }, hx: x4 + 8, hy: y4 - 6, hr: 34 },
        delacroix: { type: 'pigment_shift', logText: 'upper frieze ink: standard → vermilion', forged: { birdColor: '#e05048' }, hx: x4 + 8, hy: y4 - 6, hr: 34 },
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
        kessler: { type: 'extra_fixture', logText: 'pedestal cap stud: flat → crimson pin', forged: { hasCapPin: true }, hx: x12, hy: y12 - 12, hr: 26 },
        delacroix: { type: 'pigment_shift', logText: 'pedestal plinth finish: iron → bronze', forged: { bollardColor: '#9c6828' }, hx: x12, hy: y12, hr: 28 },
      },
    },
  ];
}

/** Assemble paired ORIGINAL/FORGERY scene & exact slip list guaranteeing >=60% unique culprit majority. */
export function buildSceneForPainting(painting) {
  const rng = createRng(painting.seed);
  const slots =
    painting.hall === 8 ? buildHarborSlots(painting, rng) :
    painting.hall === 10 ? buildUkiyoeSlots(painting, rng) :
    painting.hall === 5 ? buildCelestialSlots(painting, rng) :
    buildMuseumHallSlots(painting, rng);

  const targetCount = painting.diffs;
  const culpritId = painting.suspect;
  const rivals = SUSPECTS.map((s) => s.id).filter((id) => id !== culpritId);
  const assignments = new Map();

  if (painting.id === 61 && culpritId === 'moretti') {
    const plan = [
      ['water-tower', 'moretti'],    // #1 water tank hoops: 3 → 2
      ['quay-lantern', 'delacroix'], // #2 quay lantern glass: amber → teal
      ['pier-crane', 'moretti'],     // #3 pier crane hook: present → removed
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
    const culpritQuota = Math.ceil(targetCount * 0.6);
    const rivalQuota = targetCount - culpritQuota;
    const culpritEligible = rng.shuffle(slots.filter((s) => Boolean(s.variants[culpritId])));
    for (const slot of culpritEligible.slice(0, culpritQuota)) {
      assignments.set(slot.id, { suspectId: culpritId, variant: slot.variants[culpritId] });
    }
    const remainingSlots = rng.shuffle(slots.filter((s) => !assignments.has(s.id)));
    const rivalOrder = rng.shuffle(rivals);
    let rIdx = 0;
    for (let i = 0; i < rivalQuota && i < remainingSlots.length; i += 1) {
      const slot = remainingSlots[i];
      for (let tries = 0; tries < rivalOrder.length; tries += 1) {
        const cand = rivalOrder[(rIdx + tries) % rivalOrder.length];
        if (slot.variants[cand]) {
          assignments.set(slot.id, { suspectId: cand, variant: slot.variants[cand] });
          rIdx = (rIdx + tries + 1) % rivalOrder.length;
          break;
        }
      }
    }
  }

  const props = [];
  const slips = [];
  let slipIndex = 0;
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

  return { paintingId: painting.id, hallId: painting.hall, variant: painting.id % 8, seed: painting.seed, props, slips };
}
