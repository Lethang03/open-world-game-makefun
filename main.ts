// Lantern Vale — Open World Courier: make.fun entry program (Node 22+, stdlib only).
//
// The game itself is the static site in ./game (one self-contained index.html,
// procedural canvas art and WebAudio, zero network requests). This program is
// the courier that hands it in: it copies game/ and screenshots/ from beside
// this file into the output directory and writes dossier.json — the summary
// the judge reads — using the vendored make.fun library in ./vendor.
//
// Paths are resolved from import.meta.url, never from the process working
// directory, so the grader can run this from anywhere (including /).
// Output goes to MAKEFUN_OUTPUT_DIR when set, else /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game locally with any static server, e.g.:
//   cd game && python3 -m http.server 8080

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// 1. Stage the payload: the playable game plus its screenshots.
mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
const shotsDir = join(entryDir, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}
const shotNames = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(jpe?g|png)$/i.test(name)).sort()
  : [];
console.log(`Lantern Vale: staged game/ + ${shotNames.length} screenshot(s) into ${outputDir}`);

// 2. Build the dossier under the scorer's caps. text_max_bytes shapes the
//    source outline the judge reads; the rest refuse an entry the scorer
//    would refuse anyway (over 4 screenshots or one over 256 KiB, over 993
//    game files or 48 MiB of game files, a game path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Lantern Vale: dossier.json written (${dossier.length} bytes), cover = ${shotNames[0] ?? 'none'}`);
} catch (err) {
  if (err instanceof DossierError) {
    // A cap refusal: name it plainly so a local run shows exactly what to fix.
    console.error(`Lantern Vale: dossier refused — ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
