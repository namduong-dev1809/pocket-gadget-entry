// Entry for make.fun's money-contributed bounty (Node 22, standard library only).
// The entry is the bounty named in BOUNTY.json; this program only hands that file to the grader.
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const dst = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(dst, { recursive: true });
try {
  JSON.parse(readFileSync(join(src, 'BOUNTY.json'), 'utf8')); // fail early on a malformed list
  copyFileSync(join(src, 'BOUNTY.json'), join(dst, 'BOUNTY.json'));
} catch (e) {
  console.error(`cannot copy BOUNTY.json from ${src}: ${(e as Error).message}`);
  process.exit(1);
}
