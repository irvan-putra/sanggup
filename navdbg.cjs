const { chromium } = require('playwright');
const http = require('node:http'); const fs = require('node:fs'); const path = require('node:path');
const root = __dirname;
const server = http.createServer((req, res) => { let f = path.join(root, decodeURIComponent(req.url.split('?')[0]) || '/index.html'); try { if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); res.setHeader('Content-Type', f.endsWith('.js') ? 'application/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html'); res.end(fs.readFileSync(f)); } catch { res.writeHead(404).end(); } });
(async () => {
 await new Promise((r) => server.listen(0, '127.0.0.1', r));
 const url = 'http://127.0.0.1:' + server.address().port;
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const page = await b.newPage({ viewport: { width: 390, height: 844 } });
 page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
 await page.goto(url); await page.waitForTimeout(400);
 await page.getByRole('button', { name: /^Home,/ }).click();
 await page.waitForTimeout(300);
 console.log('hash', await page.evaluate(() => location.hash), 'title', await page.locator('#path-title').innerText().catch(() => 'none'), 'cards', await page.locator('.stage-card').count(), 'done', await page.locator('.stage-card.done').count());
 await page.locator('#map-btn').click(); await page.waitForTimeout(400);
 console.log('after map hash', await page.evaluate(() => location.hash), 'tiles', await page.locator('.map-node-net').count());
 await b.close(); server.close();
})();
