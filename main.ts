// Entry program for the make.fun "agent builds a game from one prompt" bounty
// (2 Dec 2026 edition, Node 22, standard library only).
//
// The entry itself is the X post: this program only hands the post's address
// to the grader. It reads POST.json from the repository root and writes it,
// byte for byte, to POST.json under the output directory. Nothing else is
// written, nothing is fetched, and no environment value is read as code.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POST.json must be identical to this directory's POST.json.
// The program is deterministic: two runs write the same bytes, and it
// prints nothing on success.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Inside the grader these are /bot and /output; locally the two env vars
// stand in for them so the same command works on a dev machine.
const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

const source = join(repoRoot, 'POST.json');
const target = join(outDir, 'POST.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy POST.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
