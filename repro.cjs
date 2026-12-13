const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1200);
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(300);
 const dump = async (tag) => page.evaluate((tag) => {
  const routed = [...document.querySelectorAll('svg.map-wires')].filter((s) => getComputedStyle(s).display !== 'none');
  return { tag, routedVisible: routed.length, straightLines: document.querySelectorAll('svg.map-edit-wires line').length, sel: document.querySelectorAll('.map-selected').length };
 }, tag);
 const out = [];
 out.push(await dump('start'));
 const tile = page.locator('.map-node-net[aria-label^="Network and"]');
 const bb = await tile.boundingBox();
 await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height * 0.4);
 await page.waitForTimeout(200);
 const spot = await page.evaluate(() => {
  for (let y = 260; y < innerHeight - 120; y += 9) for (let x = 20; x < innerWidth - 20; x += 9) {
   const el = document.elementFromPoint(x, y);
   if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
  }
  return null;
 });
 await page.mouse.click(spot.x, spot.y);
 await page.waitForTimeout(250);
 out.push(await dump('after tile move'));
 await page.evaluate(() => document.querySelector('.map-joint').click());
 await page.waitForTimeout(250);
 const row = page.locator('#map-joint-detail .joint-row').first();
 if (await row.count()) { await row.click(); await page.waitForTimeout(500); await page.evaluate(() => document.getElementById('back-to-tracks').click()); await page.waitForTimeout(800); }
 out.push(await dump('after a path and back'));
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(400);
 await page.screenshot({ path: '/downloads/repro-knot.png' });
 console.log(JSON.stringify(out, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
