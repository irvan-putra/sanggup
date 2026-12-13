const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1200);
 const l = page.locator('.map-node-net[aria-label^="Network and"]');
 await l.scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
 const bb = await l.boundingBox();
 console.log('tile box', bb, 'scrollY', await page.evaluate(() => scrollY));
 console.log('before', await page.evaluate(() => {
  const net = document.getElementById('map-net'); const r = net.getBoundingClientRect();
  return { hidden: document.getElementById('skill-map').hidden, net: [r.x, r.y, r.width, r.height], vh: innerHeight, scrollY };
 }));
 await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height * 0.4);
 await page.waitForTimeout(300);
 console.log('after', await page.evaluate(() => {
  const net = document.getElementById('map-net'); const r = net.getBoundingClientRect();
  const pts = [];
  for (const [x, y] of [[10, 200], [200, 200], [200, 400], [380, 600]]) { const e = document.elementFromPoint(x, y); pts.push([x, y, e ? (e.id || e.className || e.tagName) : null]); }
  return { hidden: document.getElementById('skill-map').hidden, sel: document.querySelectorAll('.map-selected').length, net: [r.x, r.y, r.width, r.height], vh: innerHeight, scrollY, pts };
 }));
 await b.close();
})();
