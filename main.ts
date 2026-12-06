// Hands Clasp to the make.fun dossier house.
// Copies this folder's game/ and screenshots/ into the output directory, then writes
// dossier.json with the official caps. Two runs over the same files write the same bytes.

import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function listShots(dir: string): string[] {
  return readdirSync(join(dir, 'screenshots'))
    .filter((name) => !name.startsWith('.'))
    .sort();
}

function replaceTree(from: string, to: string): void {
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function handIn(): void {
  const shots = listShots(root);
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ needs 3 or 4 images, found ${shots.length}`);
  }
  mkdirSync(outputDir, { recursive: true });
  replaceTree(join(root, 'game'), join(outputDir, 'game'));
  replaceTree(join(root, 'screenshots'), join(outputDir, 'screenshots'));
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, buildDossier(outputDir, caps));
  const bytes = statSync(dossierPath).size;
  const shotBytes = shots.map((name) => `${name} ${statSync(join(root, 'screenshots', name)).size}`).join(', ');
  console.log(`Clasp dossier ${bytes} bytes (${shotBytes}) -> ${outputDir}`);
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
