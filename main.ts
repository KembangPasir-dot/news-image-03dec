// main.ts — entrypoint: renders Thursday 3 December 2026's world news as one
// image and writes it to $MAKEFUN_OUTPUT_DIR/entry.png (default: out/).
// Deterministic: no clock, no randomness, no network — same code, same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderPage } from './src/layout.js';
import { encodePNG } from './src/png.js';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';
const { cv, usedHeight } = renderPage();
const png = encodePNG(cv.w, cv.h, cv.buf);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), png);
console.log(`wrote ${join(outDir, 'entry.png')} ${png.length} bytes, ${cv.w}x${cv.h}, used height ${usedHeight}`);
