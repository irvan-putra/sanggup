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
 const check = async (tag) => page.evaluate((tag) => {
  const net = document.getElementById('map-net'); const nr = net.getBoundingClientRect();
  const model = (el) => { const r = el.getBoundingClientRect(); return [((r.x + r.width / 2) - nr.x) / nr.width * 390, ((r.y + r.height / 2) - nr.y) / nr.height * 1100]; };
  const tiles = [...document.querySelectorAll('.map-node-net')].map(model);
  const dots = [...document.querySelectorAll('.map-joint')].map(model);
  const near = (p, list) => list.some((q) => Math.abs(p[0] - q[0]) < 2 && Math.abs(p[1] - q[1]) < 2);
  const lines = [...document.querySelectorAll('svg.map-edit-wires line')].map((l) => [[+l.getAttribute('x1'), +l.getAttribute('y1')], [+l.getAttribute('x2'), +l.getAttribute('y2')]]);
  const bad = lines.filter(([a, b]) => !near(a, dots) || !near(b, tiles));
  return { tag, lines: lines.length, bad: bad.length, sample: bad.slice(0, 3) };
 }, tag);
 const out = [await check('start')];
 // move a dot on its own
 const dot = page.locator('.map-joint').nth(2);
 await dot.scrollIntoViewIfNeeded(); await page.waitForTimeout(200);
 const db = await dot.boundingBox();
 await page.mouse.click(db.x + db.width / 2, db.y + db.height / 2);
 await page.waitForTimeout(200);
 const spot = await page.evaluate(() => {
  for (let y = 140; y < innerHeight - 120; y += 9) for (let x = 20; x < innerWidth - 20; x += 9) {
   const el = document.elementFromPoint(x, y);
   if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
  }
  return null;
 });
 await page.mouse.click(spot.x, spot.y);
 await page.waitForTimeout(300);
 out.push(await check('after dot move'));
 console.log(JSON.stringify(out, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
