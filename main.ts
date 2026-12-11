// One brutally honest "Restart Required to Install Updates" popup line.
// The program harness runs `node main.ts` and judges /output/entry.txt
// (MAKEFUN_OUTPUT_DIR overrides the output directory when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Restart required to install updates — yes, now, with 40 unsaved tabs, a form that times out in 60 seconds, and your boss pinging "??". The patch notes just say "minor improvements" to Edge.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
