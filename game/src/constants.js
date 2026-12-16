/**
 * THE RESTORER'S LEDGER — Master Game Constants & Forensic Taxonomy
 *
 * System Manifest:
 *   - 96 paintings across 12 museum halls (8 paintings per hall)
 *   - 864 total forgery slips (6 to 12 differences per painting, exact sum 864)
 *   - 12 forgery types grouped under 4 suspect signature families (3 types each)
 *   - 4 named art forgers with distinct modus operandi & statistical fingerprints
 *   - 45-second Forger Erasure mechanic (erases a logged find unless locked/cleared)
 *   - 288 mastery stars (3 per painting: completion, erasure-free/time, accusation)
 *   - 36 curator medals, 6 play modes (Story, Timed, Endless, Daily Seed, Expert, 2P Hotseat)
 *   - 4 restoration bench tools (UV Lamp, 2.6x Loupe, Forensic Ledger, Accuse Desk)
 */

export const GAME_TITLE = "THE RESTORER'S LEDGER";
export const GAME_TAGLINE =
  "THE RESTORER'S LEDGER — name the forger before he erases your finds: 96 paintings, 864 slips, 12 halls, 4 suspects, 12 kinds of forgery, 288 stars, 6 modes";

export const SCALE_METRICS = Object.freeze({
  paintings: 96,
  slips: 864,
  halls: 12,
  suspects: 4,
  forgeryTypes: 12,
  stars: 288,
  medals: 36,
  modes: 6,
  tools: 4,
  eraseIntervalSec: 45,
});

export const CANVAS_SIZE = Object.freeze({
  width: 556,
  height: 416,
});

export const SUSPECTS = Object.freeze([
  {
    id: 'moretti',
    name: 'V. MORETTI',
    alias: 'The Eraser',
    family: 'omission',
    signatureLabel: 'OMISSION · deletes details',
    shortMethod: 'DELETES / OMITS',
    accent: '#d9534f',
    badgeBg: '#3a1716',
    monogram: 'VM',
    motto: 'Strips hoops, hooks, trim bands, and water reflections.',
    types: ['omission', 'missing_trim', 'broken_reflection'],
  },
  {
    id: 'kessler',
    name: 'H. KESSLER',
    alias: 'The Overpainter',
    family: 'addition',
    signatureLabel: 'ADDITION · plants extras',
    shortMethod: 'ADDS / OVERPAINTS',
    accent: '#e69f38',
    badgeBg: '#382510',
    monogram: 'HK',
    motto: 'Sneaks in phantom seals, extra gulls, and false dormers.',
    types: ['addition', 'phantom_sig', 'extra_fixture'],
  },
  {
    id: 'delacroix',
    name: 'S. DELACROIX',
    alias: 'The Alchemist',
    family: 'pigment',
    signatureLabel: 'PIGMENT · alters hues',
    shortMethod: 'RECOLORS / GLAZES',
    accent: '#39b59a',
    badgeBg: '#122f2a',
    monogram: 'SD',
    motto: 'Swaps lantern glass, sail glazes, and beacon spectra.',
    types: ['pigment_shift', 'glaze_tint', 'shadow_invert'],
  },
  {
    id: 'vance',
    name: 'K. VANCE',
    alias: 'The Tilter',
    family: 'geometry',
    signatureLabel: 'ROTATION · warps angles',
    shortMethod: 'ROTATES / FLIPS',
    accent: '#9d7bf2',
    badgeBg: '#231a3a',
    monogram: 'KV',
    motto: 'Twists clock hands, flips vanes, and stretches proportions.',
    types: ['rotation', 'mirror_flip', 'scale_shift'],
  },
]);

export const FORGERY_TYPES = Object.freeze([
  { id: 'omission', label: 'Omission', family: 'omission', suspectId: 'moretti', uvTint: '#ff6b6b', desc: 'Removes a structural part or fastener' },
  { id: 'missing_trim', label: 'Missing Trim', family: 'omission', suspectId: 'moretti', uvTint: '#ff8787', desc: 'Erases decorative banding or moldings' },
  { id: 'broken_reflection', label: 'Broken Reflection', family: 'omission', suspectId: 'moretti', uvTint: '#ffa8a8', desc: 'Drops water reflection or cast shadow' },
  { id: 'addition', label: 'Addition', family: 'addition', suspectId: 'kessler', uvTint: '#f5b041', desc: 'Paints an intrusive extra motif' },
  { id: 'phantom_sig', label: 'Phantom Seal', family: 'addition', suspectId: 'kessler', uvTint: '#f8c471', desc: 'Inserts a forged curator seal or glyph' },
  { id: 'extra_fixture', label: 'Extra Fixture', family: 'addition', suspectId: 'kessler', uvTint: '#fad7a0', desc: 'Duplicates a window, finial, or lantern' },
  { id: 'pigment_shift', label: 'Pigment Shift', family: 'pigment', suspectId: 'delacroix', uvTint: '#48c9b0', desc: 'Substitutes a key mineral pigment hue' },
  { id: 'glaze_tint', label: 'Glaze Tint', family: 'pigment', suspectId: 'delacroix', uvTint: '#76d7c4', desc: 'Tints sail, drapery, or ceramic glaze' },
  { id: 'shadow_invert', label: 'Beacon Invert', family: 'pigment', suspectId: 'delacroix', uvTint: '#a3e4d7', desc: 'Reverses lamp warmth or luminous glow' },
  { id: 'rotation', label: 'Dial Rotation', family: 'geometry', suspectId: 'vance', uvTint: '#b388ff', desc: 'Turns clock hands, needles, or vanes' },
  { id: 'mirror_flip', label: 'Mirror Flip', family: 'geometry', suspectId: 'vance', uvTint: '#c5a3ff', desc: 'Reverses facing direction of a motif' },
  { id: 'scale_shift', label: 'Scale Warp', family: 'geometry', suspectId: 'vance', uvTint: '#d8c2ff', desc: 'Alters height or diameter of an object' },
]);

export const MODES = Object.freeze([
  { id: 'story', name: 'Story', label: 'STORY ARCHIVE', timerSec: 240, eraseSec: 45, hints: 3, desc: '96 curated restorations across 12 halls with suspect deduction' },
  { id: 'timed', name: 'Timed', label: 'TIMED AUDIT', timerSec: 120, eraseSec: 35, hints: 2, desc: 'Tighter 2-minute gallery clock and 35s erasure pressure' },
  { id: 'endless', name: 'Endless', label: 'ENDLESS SHIFT', timerSec: 180, eraseSec: 40, hints: 3, desc: 'Continuous shuffled paintings with carrying streak multiplier' },
  { id: 'daily', name: 'Daily Seed', label: 'DAILY SEED', timerSec: 180, eraseSec: 45, hints: 2, desc: 'Deterministic date-seeded museum dossier shared globally' },
  { id: 'expert', name: 'Expert', label: 'EXPERT CONSERVATOR', timerSec: 150, eraseSec: 30, hints: 0, desc: 'Zero hints, 30s erasure cycle, double score & strict clicks' },
  { id: 'hotseat', name: '2P Hotseat', label: '2P HOTSEAT DUEL', timerSec: 210, eraseSec: 45, hints: 2, desc: 'Alternating Restorer A vs Restorer B turns on the same canvas' },
]);

export const TOOLS = Object.freeze([
  { id: 'uv', key: '1', name: 'UV Lamp', short: 'UV LAMP', desc: 'Ultraviolet spectral beam reveals mineral retouch fluorescence' },
  { id: 'loupe', key: '2', name: 'Loupe', short: '2.6× LOUPE', desc: 'Synchronized twin magnifier lens across both canvases' },
  { id: 'ledger', key: '3', name: 'Ledger', short: 'LEDGER', desc: 'Inspect complete forensic slip log and suspect probability matrix' },
  { id: 'accuse', key: '4', name: 'Accuse', short: 'ACCUSE', desc: 'Open tribunal desk to indict one of the 4 master forgers' },
]);

export const MEDALS = Object.freeze([
  { id: 'M01', name: 'Dutch Master', category: 'Hall', req: 'Clear Hall I · Dutch Still Life' },
  { id: 'M02', name: 'Lagoon Watcher', category: 'Hall', req: 'Clear Hall II · Venetian Nocturne' },
  { id: 'M03', name: 'Herbarium Seal', category: 'Hall', req: 'Clear Hall III · Botanical Folio' },
  { id: 'M04', name: 'Escapement Eye', category: 'Hall', req: 'Clear Hall IV · Horologist Bench' },
  { id: 'M05', name: 'Star Cartographer', category: 'Hall', req: 'Clear Hall V · Celestial Atlas' },
  { id: 'M06', name: 'Baroque Virtuoso', category: 'Hall', req: 'Clear Hall VI · Music Salon' },
  { id: 'M07', name: 'Crucible Scribe', category: 'Hall', req: 'Clear Hall VII · Alchemist Study' },
  { id: 'M08', name: 'Harbor Keeper', category: 'Hall', req: 'Clear Hall VIII · Harbor Archives' },
  { id: 'M09', name: 'Glasshouse Warden', category: 'Hall', req: 'Clear Hall IX · Victorian Conservatory' },
  { id: 'M10', name: 'Wave Printer', category: 'Hall', req: 'Clear Hall X · Ukiyo-e Harbor' },
  { id: 'M11', name: 'Gold Tessera', category: 'Hall', req: 'Clear Hall XI · Byzantine Mosaic' },
  { id: 'M12', name: 'Iron Conductor', category: 'Hall', req: 'Clear Hall XII · Iron Viaduct' },
  { id: 'M13', name: 'Eraser Unmasked', category: 'Suspect', req: 'Correctly indict V. Moretti 5 times' },
  { id: 'M14', name: 'Overpaint Exposed', category: 'Suspect', req: 'Correctly indict H. Kessler 5 times' },
  { id: 'M15', name: 'Pigment Chemist', category: 'Suspect', req: 'Correctly indict S. Delacroix 5 times' },
  { id: 'M16', name: 'Angle Calibrator', category: 'Suspect', req: 'Correctly indict K. Vance 5 times' },
  { id: 'M17', name: 'First Entry', category: 'Craft', req: 'Log your very first forgery slip' },
  { id: 'M18', name: 'Clean Sweep', category: 'Craft', req: 'Finish a painting with zero misclicks' },
  { id: 'M19', name: 'Outran the Sponge', category: 'Pressure', req: 'Complete a painting before any erasure fires' },
  { id: 'M20', name: 'Last-Second Lock', category: 'Pressure', req: 'Log the final slip with <5s on erasure clock' },
  { id: 'M21', name: 'Five-Chain Streak', category: 'Combo', req: 'Reach a ×5 uninterrupted find streak' },
  { id: 'M22', name: 'Ten-Chain Streak', category: 'Combo', req: 'Reach a ×10 uninterrupted find streak' },
  { id: 'M23', name: 'Ultraviolet Vision', category: 'Tool', req: 'Spot 15 slips while UV Lamp is active' },
  { id: 'M24', name: 'Brass Loupe Scholar', category: 'Tool', req: 'Spot 15 slips through the 2.6× Loupe' },
  { id: 'M25', name: 'Self-Reliant Eye', category: 'Skill', req: 'Clear 5 paintings without using a Hint' },
  { id: 'M26', name: 'Full Taxonomy', category: 'Taxonomy', req: 'Log all 12 distinct forgery types' },
  { id: 'M27', name: 'Century of Slips', category: 'Volume', req: 'Log 100 cumulative forgery slips' },
  { id: 'M28', name: 'Halfway Archive', category: 'Volume', req: 'Restore 48 of 96 museum paintings' },
  { id: 'M29', name: 'Grand Curator', category: 'Volume', req: 'Restore all 96 paintings (864 slips)' },
  { id: 'M30', name: 'Starlight Vault', category: 'Stars', req: 'Earn 144 of 288 mastery stars' },
  { id: 'M31', name: 'Perfect 288', category: 'Stars', req: 'Earn all 288 mastery stars across 12 halls' },
  { id: 'M32', name: 'Timed Sprinter', category: 'Mode', req: 'Clear a Timed Audit case with 45s left' },
  { id: 'M33', name: 'Endless Stamina', category: 'Mode', req: 'Clear 5 consecutive paintings in Endless Shift' },
  { id: 'M34', name: 'Daily Archivist', category: 'Mode', req: 'Complete a Daily Seed dossier with 3 stars' },
  { id: 'M35', name: 'Expert Verdict', category: 'Mode', req: 'Win an Expert Conservator case & accusation' },
  { id: 'M36', name: 'Dual Restorers', category: 'Mode', req: 'Finish a 2P Hotseat Duel match' },
]);

export function getSuspectById(id) {
  return SUSPECTS.find((s) => s.id === id) || SUSPECTS[0];
}

export function getForgeryTypeById(id) {
  return FORGERY_TYPES.find((t) => t.id === id) || FORGERY_TYPES[0];
}
