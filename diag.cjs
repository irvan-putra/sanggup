const { chromium } = require('playwright');
(async () => {
 const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1200);
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(300);
 const tapTile = async (name) => {
  const l = page.locator('.map-node-net[aria-label^="' + name + ':"]');
  await l.scrollIntoViewIfNeeded(); await page.waitForTimeout(200);
  const b = await l.boundingBox();
  await page.mouse.click(b.x + b.width / 2, b.y + b.height * 0.4);
  await page.waitForTimeout(200);
 };
 const tapEmptyNear = async () => {
  const p = await page.evaluate(() => {
   for (let y = 100; y < innerHeight - 100; y += 9)
    for (let x = 6; x < innerWidth - 6; x += 9) {
     const el = document.elementFromPoint(x, y);
     if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
    }
   return null;
  });
  if (!p) throw new Error('no spot');
  await page.mouse.click(p.x, p.y); await page.waitForTimeout(250);
  return p;
 };
 const dump = async (tag) => page.evaluate((tag) => {
  const net = document.getElementById('map-net');
  const wires = [...document.querySelectorAll('svg.map-wires')];
  const editSvg = document.querySelector('svg.map-edit-wires');
  const line0 = editSvg && editSvg.querySelector('line');
  const nr = net.getBoundingClientRect();
  const dots = [...document.querySelectorAll('.map-joint')].slice(0, 3).map((d) => {
   const r = d.getBoundingClientRect();
   return { id: d.dataset.joint, model: [Math.round(((r.x + r.width / 2) - nr.x) / nr.width * 390), Math.round(((r.y + r.height / 2) - nr.y) / nr.height * 1100)], style: d.style.left + '/' + d.style.top };
  });
  return {
   tag,
   wiresCount: wires.length,
   wiresDisplay: wires.map((w) => getComputedStyle(w).display),
   wiresPaths: wires.map((w) => w.querySelectorAll('path,line').length),
   editLines: editSvg ? editSvg.querySelectorAll('line').length : null,
   line0: line0 ? [line0.getAttribute('x1'), line0.getAttribute('y1'), line0.getAttribute('x2'), line0.getAttribute('y2')] : null,
   dots,
   netRect: [Math.round(nr.x), Math.round(nr.y), Math.round(nr.width), Math.round(nr.height)],
  };
 }, tag);
 const out = [];
 out.push(await dump('initial'));
 await tapTile('Network and community');
 out.push(await dump('network selected'));
 const spot1 = await tapEmptyNear();
 out.push(await dump('network moved'));
 const dot = page.locator('.map-joint').nth(2);
 await dot.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
 const db = await dot.boundingBox();
 await page.mouse.click(db.x + db.width / 2, db.y + db.height / 2);
 out.push(await dump('dot selected'));
 const spot2 = await tapEmptyNear();
 out.push(await dump('dot moved'));
 await page.screenshot({ path: '/downloads/diag-after.png' });
 console.log(JSON.stringify({ spot1, spot2, out }, null, 1));
 await browser.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
