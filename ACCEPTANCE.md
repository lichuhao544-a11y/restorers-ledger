# ACCEPTANCE CHECKLIST — THE RESTORER'S LEDGER

**Official Submission Title**
`THE RESTORER'S LEDGER — name the forger before he erases your finds: 96 paintings, 864 slips, 12 halls, 4 suspects, 12 kinds of forgery, 288 stars, 6 modes`

## 1. Five-Place Metric Alignment
| Metric | Title | Cover Top HUD | Cover Bottom Band | README.md | ACCEPTANCE.md | Verified Source |
|---|---:|---:|---:|---:|---:|---|
| Paintings | 96 | 61/96 | 96 PAINTINGS | 96 | 96 | `game/src/catalog.js` (`PAINTINGS.length === 96`) |
| Forgery Slips | 864 | 4/9 logged + 5 left | 864 SLIPS | 864 | 864 | `game/src/catalog.js` (`CATALOG_TOTAL_SLIPS === 864`, 6–12/painting) |
| Museum Halls | 12 | Hall VIII | 12 HALLS | 12 | 12 | `game/src/catalog.js` (`HALLS.length === 12`, 8 paintings/hall) |
| Master Suspects | 4 | 4 cards + Prime | 4 SUSPECTS | 4 | 4 | `game/src/constants.js` (`SUSPECTS.length === 4`, 24 paintings each) |
| Forgery Types | 12 | Ledger badges | 12 FORGERY TYPES | 12 | 12 | `game/src/constants.js` (`FORGERY_TYPES.length === 12`) |
| Mastery Stars | 288 | 168/288 in map | 288 STARS | 288 | 288 | `game/src/catalog.js` (`CATALOG_TOTAL_STARS === 288`) |
| Curator Medals | 36 | 24/36 in map | 36 MEDALS | 36 | 36 | `game/src/constants.js` (`MEDALS.length === 36`) |
| Play Modes | 6 | STORY badge | 6 MODES | 6 | 6 | `game/src/constants.js` (`MODES.length === 6`) |
| Bench Tools | 4 | `[1] UV`–`[4] ACCUSE` | 4 TOOLS | 4 | 4 | `game/src/constants.js` (`TOOLS.length === 4`) |

## 2. Cover & Four-Screenshot Verification (1280×760, ≤256 KiB each)
1. `screenshots/1-cover-play.jpg` — Cover (`?shot=cover&seed=6108`):
   - Dual canvases occupy 90.3% of viewport width (`578px × 2` inside `1280px`), zero scrollbars (`1280×760`).
   - Top HUD displays `PAINTING 61/96`, `SCORE 14,850`, `STREAK ×4`, `HINTS 3`, `TIME 02:18`, and all 4 tool toggles.
   - Forger 45s Erasure Banner warns `FORGER ERASING FIND #3 IN 00:14 — "pier crane hook: present → removed"` with progress bar.
   - Inline parchment ledger lists logged finds (`#1 water tank hoops: 3 → 2`, `#2 quay lantern glass: amber → teal`, `#3 pier crane hook: present → removed`, `#4 harbor clock hands: 10:10 → 02:45`).
   - Prominent counter reads `5 DIFFERENCES LEFT` with 5 real unfound differences visible on the paired canvases.
   - Bottom dock shows all 4 suspect cards (V. Moretti, H. Kessler, S. Delacroix, K. Vance) with modus operandi, 4-pip meters, and full scale band.
2. `screenshots/2-ukiyoe-loupe.jpg` — Hall X Case #76 Edo Woodblock Ukiyo-e (`?shot=ukiyoe&seed=10044`) with 100% authentic woodblock composition (Fuji, clawed waves, vermilion torii, skiffs, cranes, pine boughs, cartouche) and synchronized 2.6× brass Loupe close-up.
3. `screenshots/3-accuse-verdict.jpg` — High-contrast Forensic Tribunal Verdict (`?shot=verdict&seed=6108`) showing all 9/9 slips verified, 4 bold suspect signature distribution bars, V. Moretti indictment stamp, 3/3 mastery stars, and 12 Museum Halls progression bar.
4. `screenshots/4-celestial-uv.jpg` — Hall V Case #37 Renaissance Celestial Atlas (`?shot=celestial&seed=5055`) with gilded armillary sphere, compass rose, lunar phases, constellations, brass telescope, and active 365nm UV Lamp fluorescence scan.

## 3. Exhaustive 96-Painting × 864-Slip QA & Gate Integrity
- **Deduction Uniqueness**: 96 / 96 paintings verified `unique` culprit lead (`0 ties`, `0 wrong`), every painting ≥60% dominant culprit share.
- **Exact Pixel Hit-Map & Visibility**: 864 / 864 slips verified visible in headless Chromium (`0 invisible slips`); 6,048 / 6,048 extreme changed-pixel probes across all 96 paintings hit their exact owning slip via intensity-weighted 2×2px visual-diff masks (`0 misses`, `0 wrong-owner clicks`).
- **Gameplay & Fairness Guards**: Zero-diff indictment blocked, repeat post-verdict scoring blocked, strict timer expiry locks scoring, `[3]`/`[4]` redact unfound slips, `?shot=` staging isolated from `localStorage`, Gallery mode selection isolated from active play with zero overflow across all 6 modes (`BENCH` right edge ≤1253px), Daily Seed locked to UTC date seed, Endless uses non-sequential shuffle with explicit `carryEndless` gating (no re-select farming, no cross-mode score carry, timeout resets streak & `endlessRun`), 2P Hotseat tracks independent per-player streaks (`1110` vs `1110` symmetric scoring), erasures renumber ledger sequentially (`1..K`).
- **Flagship Art Craft**: Painterly twilight cumulus clouds, cirrus wisps, smooth layered headlands, curved cylindrical water-tower hoops & lighthouse daymarks, weathered brick warehouse, authentic Edo woodblock Ukiyo-e, and gilded Renaissance Celestial Atlas — plus high-contrast thumbnail-readable `GUILTY:` tribunal verdict banner.
- Offline static `game/` with zero external network requests, zero console errors, zero page errors.
- `vendor/makefun-game.ts` byte-for-byte identical to official competition kit (`sha256: dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).
- Root `main.ts` authored in-session; dual runs produce byte-identical `/output/dossier.json`.
- OSI-approved `LICENSE` (MIT).
- Official `node cli/makefun.mjs bundle` + `node cli/makefun.mjs check` pre-flight verified with 0 failures.
