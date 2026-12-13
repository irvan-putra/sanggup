// Measure where each tile's label sits, in the map's own coordinates.
//
// Fonts decide how wide "Negotiation 0/6" is, so this cannot be computed from
// the data: it opens the real page in Chromium and reads the boxes. Run it when
// a skill is renamed or its stage count changes, then run the router.
//
//     node tools/measure-labels.mjs
//     node tools/landscape-edges.mjs
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const ARTIFACT = path.join(root, 'landscape-edges.js');

const server = http.createServer((req, res) => {
  let file = path.join(root, decodeURIComponent(req.url.split('?')[0]) || '/index.html');
  try {
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    res.setHeader('Content-Type', file.endsWith('.js') ? 'application/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html');
    res.end(fs.readFileSync(file));
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 1600 } });
await page.goto('http://127.0.0.1:' + server.address().port);
await page.waitForTimeout(700);
await page.locator('#map-btn').click();
await page.waitForTimeout(500);

const labels = await page.evaluate(() => {
  const L = window.SANGGUP_LANDSCAPE;
  const [W, H] = L.box;
  const net = document.getElementById('map-net');
  const nr = net.getBoundingClientRect();
  const kx = nr.width / W;
  const ky = nr.height / H;
  const out = {};
  for (const node of document.querySelectorAll('.map-node-net')) {
    const name = node.querySelector('.map-name').textContent.trim();
    const parts = ['.map-name', '.map-count']
      .map((s) => node.querySelector(s))
      .filter(Boolean)
      .map((e) => e.getBoundingClientRect());
    const x0 = Math.min(...parts.map((r) => r.x));
    const x1 = Math.max(...parts.map((r) => r.right));
    const y0 = Math.min(...parts.map((r) => r.y));
    const y1 = Math.max(...parts.map((r) => r.bottom));
    out[name] = {
      x: Math.round(((x0 - nr.x) / kx) * 10) / 10,
      y: Math.round(((y0 - nr.y) / ky) * 10) / 10,
      w: Math.round(((x1 - x0) / kx) * 10) / 10,
      h: Math.round(((y1 - y0) / ky) * 10) / 10,
    };
  }
  return out;
});

await browser.close();
server.close();

const art = fs.existsSync(ARTIFACT)
  ? JSON.parse(fs.readFileSync(ARTIFACT, 'utf8').replace(/^window\.SANGGUP_LANDSCAPE_EDGES = /, '').replace(/;\s*$/, ''))
  : {};
art.labels = labels;
fs.writeFileSync(ARTIFACT, 'window.SANGGUP_LANDSCAPE_EDGES = ' + JSON.stringify(art, null, 1) + ';\n');
console.log('measured ' + Object.keys(labels).length + ' label boxes; now run node tools/landscape-edges.mjs');
