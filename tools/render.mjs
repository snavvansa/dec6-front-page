// Renders page/index.html to a 1024x1024 PNG with Playwright's Chromium and warns about layout faults:
// boxes whose content overflows, one-line items cut by ellipsis, and anything past the bottom edge.
// Usage: PW_DIR=/root/makefun-work/pw node tools/render.mjs entry.png
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pwDir = process.env.PW_DIR;
if (!pwDir) throw new Error('set PW_DIR to a folder with playwright installed');
const { chromium } = createRequire(join(pwDir, 'package.json'))('playwright');

const out = resolve(process.argv[2] ?? 'entry.png');
const page_url = pathToFileURL(join(here, '..', 'page', 'index.html')).href;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto(page_url);
await page.waitForTimeout(150);

const faults = await page.evaluate(() => {
  const found = [];
  const name = (el) => (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').join('.') : '')) + ' "' + (el.textContent || '').trim().slice(0, 40) + '"';
  for (const el of document.querySelectorAll('[data-fit]')) {
    if (el.scrollHeight > el.clientHeight + 1) found.push(`overflow-y ${el.scrollHeight - el.clientHeight}px: ${name(el)}`);
  }
  for (const el of document.querySelectorAll('.one')) {
    if (el.scrollWidth > el.clientWidth + 1) found.push(`cut ${el.scrollWidth - el.clientWidth}px: ${name(el)}`);
  }
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.bottom > 1024.5) { found.push(`past bottom (${Math.round(r.bottom)}): ${name(el)}`); break; }
    if (r.width > 0 && r.right > 1024.5) { found.push(`past right (${Math.round(r.right)}): ${name(el)}`); break; }
  }
  return found;
});

await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
await browser.close();
for (const f of faults) console.log('WARN', f);
console.log('wrote', out);
