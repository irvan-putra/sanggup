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
 const state = async (tag) => page.evaluate((tag) => {
  const net = document.getElementById('map-net'); const nr = net.getBoundingClientRect();
  const tilePos = (el) => { const r = el.getBoundingClientRect(); return [Math.round(((r.x + r.width / 2) - nr.x) / nr.width * 390), Math.round(((r.y + r.height / 2) - nr.y) / nr.height * 1100)]; };
  const network = document.querySelector('.map-node-net[aria-label^="Network and"]');
  const lines = [...document.querySelectorAll('svg.map-edit-wires line')].map((l) => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]);
  const ends = lines.filter((l) => Math.abs(l[2] - tilePos(network)[0]) < 3 && Math.abs(l[3] - tilePos(network)[1]) < 3).length;
  const fixed = document.getElementById('me-out').value.split('\n').find((l) => l.includes("'Network'"));
  return { tag, network: tilePos(network), lines: lines.length, linesEndingAtNetwork: ends, fixed, sel: [...document.querySelectorAll('.map-selected')].map((e) => e.className) };
 }, tag);
 const out = [];
 out.push(await state('initial'));
 const tile = page.locator('.map-node-net[aria-label^="Network and"]');
 let bb = await tile.boundingBox();
 await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height * 0.4);
 await page.waitForTimeout(250);
 out.push(await state('selected'));
 // tap empty spot well away, lower middle
 const spot = await page.evaluate(() => {
  for (let y = 300; y < innerHeight - 120; y += 9) for (let x = 20; x < innerWidth - 20; x += 9) {
   const el = document.elementFromPoint(x, y);
   if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
  }
  return null;
 });
 await page.mouse.click(spot.x, spot.y);
 await page.waitForTimeout(300);
 out.push(await state('moved'));
 await page.screenshot({ path: '/downloads/diag-network.png' });
 console.log(JSON.stringify(out, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
