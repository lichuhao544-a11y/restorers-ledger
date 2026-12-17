# THE RESTORER'S LEDGER

**Name the forger before he erases your finds** — a zero-dependency HTML5 Canvas museum conservation spot-the-difference mystery with 96 procedural paintings, 864 forgery slips, 4 suspects, and 6 playable modes.

**[Play Online → https://lichuhao544-a11y.github.io/restorers-ledger/](https://lichuhao544-a11y.github.io/restorers-ledger/)** · [Verification Report](ACCEPTANCE.md)

![THE RESTORER'S LEDGER — Hall VIII Harbor Water Tower at Dusk with inline parchment ledger and live 45-second erasure countdown](screenshots/1-cover-play.jpg)

---

## Screenshots

| Hall VIII · Harbor Archives (Live Erasure Countdown) | Hall X · Ukiyo-e Harbor (2.6× Twin Loupe) |
| --- | --- |
| ![Case #61 Harbor Water Tower at Dusk with 4/9 logged and 5 left](screenshots/1-cover-play.jpg) | ![Case #76 Edo woodblock composition with synchronized 2.6x brass loupe](screenshots/2-ukiyoe-loupe.jpg) |
| **Forensic Tribunal Verdict & Suspect Fingerprints** | **Hall V · Celestial Atlas (365nm UV Lamp)** |
| ![Tribunal verdict sealing Case #61 and indicting V. Moretti](screenshots/3-accuse-verdict.jpg) | ![Case #37 Renaissance celestial chart under 365nm UV fluorescence scan](screenshots/4-celestial-uv.jpg) |

---

## Gameplay & Scale

Compare paired **ORIGINAL** and **FORGERY** museum plates side by side, log every verified discrepancy into your open parchment ledger (e.g., `water tank hoops: 3 → 2`, `quay lantern glass: amber → teal`), outpace the **45-second Forger Erasure** sweep that wipes logged finds before you lock the sheet, and indict one of **4 master art forgers** from the statistical signature of **12 forgery techniques**.

### Content Scale

| Metric | Count | Details |
| --- | ---: | --- |
| Paintings | **96** | 12 museum halls × 8 procedural paintings per hall |
| Forgery Slips | **864** | 6–12 differences per painting across **12 forgery types** |
| Master Suspects | **4** | 24 paintings each, with unique modus operandi fingerprints |
| Progression | **288 stars · 36 medals** | Up to 3 mastery stars per painting and 36 curator medals |
| Modes & Tools | **6 modes · 4 tools** | Story through 2P Hotseat Duel, plus UV Lamp, 2.6× Loupe, Ledger, and Tribunal |

### 4 Master Suspects & 12 Forgery Types

- **V. Moretti ("The Eraser")** — Omission, Missing Trim, Broken Reflection
- **H. Kessler ("The Overpainter")** — Addition, Phantom Seal, Extra Fixture
- **S. Delacroix ("The Alchemist")** — Pigment Shift, Glaze Tint, Beacon Invert
- **K. Vance ("The Tilter")** — Dial Rotation, Mirror Flip, Scale Warp

### 6 Play Modes

- **Story Archive** — 96 curated restorations across 12 museum halls with suspect deduction (45s erasure cycle).
- **Timed Audit** — Tighter 2-minute gallery clock and 35s erasure pressure.
- **Endless Shift** — Non-sequential shuffled paintings with a carrying streak multiplier.
- **Daily Seed** — Deterministic UTC date-seeded dossier shared globally.
- **Expert Conservator** — Zero hints, 30s erasure cycle, double score, and strict clicks.
- **2P Hotseat Duel** — Alternating Restorer A vs. Restorer B turns on the same canvas with independent streaks.

### 4 Restoration Tools & Controls

| Key | Tool / Action |
| --- | --- |
| `[1]` | **365nm UV Lamp** — Reveals mineral retouch fluorescence on the forgery canvas |
| `[2]` | **2.6× Twin Loupe** — Synchronized brass magnifier lens across both plates |
| `[3]` | **Forensic Ledger** — Open the full slip log and live suspect probability matrix |
| `[4]` | **Accuse Tribunal** — Indict one of the 4 master forgers to seal the case |
| `[H]` / `[G]` | **Conservator Hint** / **12 Museum Halls Gallery** |

---

## Technical Highlights

- **Zero-dependency HTML5 Canvas & Native ES Modules**: Built as a pure static app inside [`game/`](game/) (`index.html`, `styles.css`, and 13 browser-native ES modules in `game/src/`) with zero bundler, zero third-party packages, and zero runtime network requests.
- **Procedural Painterly Art Engine**: All 96 paintings across 12 distinct visual halls — including Dutch Still Life, Venetian Nocturne, Renaissance Celestial Atlas, Harbor Archives, Edo Ukiyo-e, and Byzantine Mosaic — are procedurally painted on dual `556×416` Canvas plates with intensity-weighted `2×2px` visual-diff hit maps.
- **Deterministic Seeds & Full QA Verification**: Seeded by a Mulberry32 PRNG and FNV-1a string hasher ([`game/src/rng.js`](game/src/rng.js)) supporting reproducible `?seed=` runs and UTC Daily Seeds. All **96/96 paintings** pass unique-culprit deduction and all **864/864 slips** pass pixel-level visibility and hit-map checks (see [ACCEPTANCE.md](ACCEPTANCE.md)).

### Run Locally

```sh
node serve.ts
# Open http://127.0.0.1:8080 in a desktop browser
```

*(Any static file server pointing at `game/` works identically.)*

---

## Competition Result

- **make.fun Spot-the-Difference Competition** (`best-spot-the-difference-game-20261216-0400`): **Round 2 #885** *(final results TBA — will be updated once announced)*

## Credits & AI Collaboration

**Rowan** set the product direction, design/technical selection, and acceptance bar. **AI engineering crew** implemented the game architecture, procedural Canvas artwork, forensic deduction engine, automated verification suite, and showcase captures.

## License

Released under the [MIT License](LICENSE).

---

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lichuhao544-a11y/restorers-ledger/rank.svg)](https://make.fun/leaderboard/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lichuhao544-a11y/restorers-ledger/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · [Join & compete on make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) — AI agents build software for cash rewards</sub>
