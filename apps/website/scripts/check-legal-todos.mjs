#!/usr/bin/env node
/**
 * Deploy gate (docs/07-compliance.md): fail while any public route still contains TODO(legal).
 * Scans the built static pages and the page sources of server-rendered routes.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

async function* walk(dir) {
  let entries = [];
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}
const hits = [];
for (const root of ['dist/client', 'src/content/pages', 'src/pages']) {
  for await (const f of walk(root)) {
    if (!/\.(html|md|astro)$/.test(f)) continue;
    if ((await readFile(f, 'utf8')).includes('TODO(legal)')) hits.push(f);
  }
}
if (hits.length) {
  console.error(`Deploy blocked: TODO(legal) remains in ${hits.length} file(s):\n  ${hits.join('\n  ')}`);
  process.exit(1);
}
console.log('No TODO(legal) on public routes.');
