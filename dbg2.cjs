const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = '/tmp/sanggup';
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split('?')[0]) || '/index.html');
  try {
    if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    res.setHeader('Content-Type', f.endsWith('.js') ? 'application/javascript' : 'text/html');
    res.end(fs.readFileSync(f));
  } catch {
    res.writeHead(404).end();
  }
});
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  const url = 'http://127.0.0.1:' + server.address().port;
  await p.goto(url + '/#cooking');
  await p.waitForTimeout(800);
  console.log('direct hash load: landscape?', await p.evaluate(() => !!window.SANGGUP_LANDSCAPE), 'title', await p.evaluate(() => document.getElementById('path-title') ? document.getElementById('path-title').textContent : 'n/a'), 'errs', errs.slice(0,2));
  await p.goto(url);
  await p.waitForTimeout(500);
  await p.getByRole('button', { name: /^Cooking,/ }).click();
  await p.locator('#plan-make').click();
  await p.locator('#plan-name-input').fill('T');
  await p.locator('#plan-perweek').fill('2');
  await p.getByRole('button', { name: 'Create plan' }).click();
  await p.locator('.plan-card').first().waitFor();
  const href = await p.locator('.plan-card input[aria-label="Plan share link"]').inputValue();
  await p.goto(href);
  await p.locator('#plan-view:not([hidden])').waitFor();
  await p.getByRole('button', { name: 'Import this plan into my sanggup' }).click();
  await p.locator('#import-note a').click();
  await p.waitForTimeout(2500);
  console.log('errors:', errs.slice(0, 3));
  console.log('title:', await p.evaluate(() => document.getElementById('path-title').textContent));
  console.log('hash:', await p.evaluate(() => location.hash));
  await b.close();
  server.close();
})();
