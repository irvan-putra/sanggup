const { chromium } = require('playwright');
(async () => {
 const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
 const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 const url = 'https://vanipy.com/sanggup/?edit';
 await page.goto(url, { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1200);
 const tile = page.locator('.map-node-net[aria-label^="Swimming:"]');
 await tile.scrollIntoViewIfNeeded();
 await page.waitForTimeout(400);
 let b = await tile.boundingBox();
 await page.mouse.click(b.x + b.width / 2, b.y + b.height * 0.4);
 await page.waitForTimeout(300);
 const sel1 = await page.$$eval('.map-selected', (els) => els.map((e) => (e.getAttribute('class') || '').trim()));
 const beforeText = await page.$eval('#me-out', (e) => e.value);
 const dotsText = await page.$eval('#me-dots', (e) => e.value);
 await page.screenshot({ path: '/downloads/tap-selected.png' });
 const spot = await page.evaluate(() => {
  const net = document.getElementById('map-net');
  const r = net.getBoundingClientRect();
  for (let fy = 0.2; fy < 0.9; fy += 0.04)
   for (let fx = 0.12; fx < 0.9; fx += 0.04) {
    const x = r.x + r.width * fx, y = r.y + r.height * fy;
    if (y < 70 || y > innerHeight - 90) continue;
    const el = document.elementFromPoint(x, y);
    if (el && !el.closest('.map-node-net') && !el.closest('.map-joint') && !el.closest('.map-edit')) return { x, y };
   }
  return null;
 });
 if (!spot) throw new Error('no empty spot');
 await page.mouse.click(spot.x, spot.y);
 await page.waitForTimeout(350);
 const afterText = await page.$eval('#me-out', (e) => e.value);
 const beforeLines = beforeText.split('\n'), afterLines = afterText.split('\n');
 const moved = beforeLines.find((l, i) => l !== afterLines[i]);
 const movedTo = afterLines[beforeLines.findIndex((l, i) => l !== afterLines[i])];
 const sel2 = await page.$$eval('.map-selected', (els) => els.length);
 const stats = await page.$eval('#me-stats', (e) => e.textContent);
 await page.screenshot({ path: '/downloads/tap-moved.png' });
 // a scroll must not move anything
 await page.mouse.move(spot.x, spot.y);
 await page.mouse.down();
 await page.mouse.move(spot.x, spot.y + 140, { steps: 12 });
 await page.mouse.up();
 await page.waitForTimeout(300);
 const scrollText = await page.$eval('#me-out', (e) => e.value);
 console.log(JSON.stringify({ sel1, sel2, moved, movedTo, stats, dotsLines: dotsText.split('\n').length, scrollMoved: scrollText !== afterText }, null, 1));
 await browser.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
