// Sunday 6 December 2026 front page: writes the committed entry.png to /output/entry.png.
// Node 22, standard library only, no network. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The picture is drawn ahead of time from page/index.html (tools/render.mjs). This program only checks it is a
// whole PNG within the gate's limits and copies the exact bytes, so both runs write the same file.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const src = new URL('./entry.png', import.meta.url);
const png = readFileSync(src);

const problems = checkPng(png);
for (const p of problems) console.error(`entry.png: ${p}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
writeFileSync(dest, png);

// One line on stdout so a local run shows what was written (the grader ignores it).
const side = png.length >= 24 ? `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}` : '?';
console.log(`wrote ${dest}: ${png.length} bytes, ${side}${problems.length ? `, ${problems.length} problem(s)` : ''}`);

/** Every way the buffer falls short of a whole PNG the gate takes; empty when it is fine. */
function checkPng(b: Buffer): string[] {
  const out: string[] = [];
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length > MAX_BYTES) out.push(`${b.length} bytes is over ${MAX_BYTES}`);
  if (b.length < 33 || !sig.every((v, i) => b[i] === v)) return [...out, 'not a PNG signature'];
  if (b.toString('latin1', 12, 16) !== 'IHDR') return [...out, 'first chunk is not IHDR'];
  const w = b.readUInt32BE(16);
  const h = b.readUInt32BE(20);
  if (w < 1 || h < 1 || w > MAX_SIDE || h > MAX_SIDE) out.push(`size ${w}x${h} is outside 1..${MAX_SIDE}`);
  // Walk the chunks to IEND so a cut-off file is caught here rather than at the gate.
  let at = 8;
  let sawEnd = false;
  while (at + 12 <= b.length) {
    const len = b.readUInt32BE(at);
    const type = b.toString('latin1', at + 4, at + 8);
    at += 12 + len;
    if (type === 'IEND') { sawEnd = true; break; }
  }
  if (!sawEnd || at > b.length) out.push('chunks do not reach IEND');
  return out;
}
