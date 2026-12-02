// Injects server-rendered HTML + extra JSON-LD into dist/index.html so crawlers
// (and users on slow connections) get real content without executing JS.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.cwd();
const template = path.join(root, 'dist', 'index.html');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { render } = await import(pathToFileURL(serverEntry).href);
const { html, jsonLd } = render();

let page = await readFile(template, 'utf8');
if (!page.includes('<div id="root"></div>')) throw new Error('Root placeholder not found in dist/index.html');

const ld = jsonLd
  .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\u003c')}</script>`)
  .join('\n    ');

page = page
  .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  .replace('</head>', `    ${ld}\n  </head>`);

await writeFile(template, page);
await rm(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Prerendered dist/index.html (${(html.length / 1024).toFixed(1)} kB of HTML)`);
