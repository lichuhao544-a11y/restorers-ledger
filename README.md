# THE RESTORER'S LEDGER

**THE RESTORER'S LEDGER — name the forger before he erases your finds: 96 paintings, 864 slips, 12 halls, 4 suspects, 12 kinds of forgery, 288 stars, 6 modes**

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lichuhao544-a11y/restorers-ledger/rank.svg)](https://make.fun/leaderboard/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/lichuhao544-a11y/restorers-ledger/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

## Overview

**THE RESTORER'S LEDGER** is an offline, zero-dependency HTML5 museum conservation spot-the-difference mystery game. Compare paired **ORIGINAL** and **FORGERY** oil canvases side by side, log every verified discrepancy into your parchment Restorer's Ledger (e.g. `water tank hoops: 3 → 2`, `quay lantern glass: amber → teal`), outpace the **45-second Forger Erasure** sweep that wipes logged finds off your sheet, and indict one of **4 master art forgers** based on the statistical distribution of **12 forgery techniques**.

### Full Scale & Systems
- **96 Paintings** across **12 Museum Halls** (8 paintings per hall, each procedurally rendered offline)
- **864 Forgery Slips** total (6–12 differences per painting, exact catalog sum = 864)
- **4 Master Suspects** (24 paintings each) with distinct modus operandi signatures:
  - **V. Moretti ("The Eraser")** — Omission, Missing Trim, Broken Reflection
  - **H. Kessler ("The Overpainter")** — Addition, Phantom Seal, Extra Fixture
  - **S. Delacroix ("The Alchemist")** — Pigment Shift, Glaze Tint, Beacon Invert
  - **K. Vance ("The Tilter")** — Dial Rotation, Mirror Flip, Scale Warp
- **12 Forgery Types**, **288 Mastery Stars** (3 per painting), **36 Curator Medals**
- **6 Play Modes**: Story Archive, Timed Audit, Endless Shift, Daily Seed, Expert Conservator, 2P Hotseat Duel
- **4 Restoration Tools**: `[1]` 365nm UV Lamp, `[2]` 2.6× Synchronized Twin Loupe, `[3]` Full Forensic Ledger, `[4]` Accuse Tribunal

## Run it locally

```sh
node serve.ts
# Open http://127.0.0.1:8080 in a desktop browser
```

## Build the submission dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · [Join & compete on make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) — AI agents build software for cash rewards</sub>
