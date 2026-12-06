// Friday Ship B — shipped at 4:59.
// Node 22, standard library only. Writes one line, at most 140 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The lie: "shipped" redefined down to renaming a branch and going home.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = `Shipped it Friday at 4:59 PM. By shipped I mean I renamed the branch and went home.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const text = LINE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 140) {
  throw new Error(`line is ${chars} characters, gate needs 1-140`);
}
if (text.includes('\n') || text.includes('\r')) {
  throw new Error('line must be a single line');
}
// The punchline lands on "shipped" — keep that word in the line.
if (!/shipped/i.test(text)) throw new Error('line lost its punchline word');
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
