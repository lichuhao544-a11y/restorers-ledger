// THE RESTORER'S LEDGER — make.fun entry hand-in script (Node 22, standard library only).
// Packages the offline museum restoration spot-the-difference game:
//   96 paintings, 864 slips, 12 halls, 4 suspects, 12 kinds of forgery, 288 stars, 36 medals, 6 modes, 4 tools.
// Deterministic across repeated runs: copies game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (or /output)
// and writes /output/dossier.json using the unmodified vendor/makefun-game.ts library.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const REPO_ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const TARGET_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

/** Competition gate caps for best-spot-the-difference-game-20261216-0400. */
const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Copy a directory cleanly into destination so repeated runs produce identical output bytes. */
function copyCleanDirectory(sourceDir: string, destDir: string): void {
  if (existsSync(destDir)) {
    rmSync(destDir, { recursive: true, force: true });
  }
  mkdirSync(destDir, { recursive: true });
  if (existsSync(sourceDir)) {
    cpSync(sourceDir, destDir, { recursive: true });
  }
}

/** Summarise local directory counts to aid diagnostics when buildDossier refuses an output tree. */
function collectDiagnostics(outputRoot: string): string[] {
  const notes: string[] = [];
  const gameDir = join(outputRoot, 'game');
  const shotDir = join(outputRoot, 'screenshots');

  if (!existsSync(gameDir)) {
    notes.push('missing game/ directory');
  } else {
    let fileCount = 0;
    let totalBytes = 0;
    const queue = [gameDir];
    while (queue.length > 0) {
      const current = queue.pop()!;
      for (const entry of readdirSync(current, { withFileTypes: true })) {
        const full = join(current, entry.name);
        const stat = lstatSync(full);
        fileCount += 1;
        if (stat.isDirectory()) queue.push(full);
        else if (stat.isFile()) totalBytes += stat.size;
      }
    }
    notes.push(`game/: ${fileCount} entries, ${totalBytes} bytes`);
  }

  if (!existsSync(shotDir)) {
    notes.push('missing screenshots/ directory');
  } else {
    const names = readdirSync(shotDir).filter((n) => !n.startsWith('.')).sort();
    notes.push(`screenshots/: ${names.length} files (${names.join(', ')})`);
  }
  return notes;
}

function runHandIn(): void {
  mkdirSync(TARGET_DIR, { recursive: true });
  copyCleanDirectory(join(REPO_ROOT, 'game'), join(TARGET_DIR, 'game'));
  copyCleanDirectory(join(REPO_ROOT, 'screenshots'), join(TARGET_DIR, 'screenshots'));

  try {
    const dossierBytes = buildDossier(TARGET_DIR, GATE_CAPS);
    writeFileSync(join(TARGET_DIR, 'dossier.json'), dossierBytes);
  } catch (error) {
    if (error instanceof DossierError) {
      const summary = collectDiagnostics(TARGET_DIR).join(' | ');
      console.error(`Restorer's Ledger hand-in refused (${error.limit ?? 'rule'}): ${error.message}`);
      console.error(`Diagnostics: ${summary}`);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

runHandIn();
