const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(900);
 await page.locator('#map-btn').click();
 await page.waitForTimeout(900);
 const m = await page.evaluate(() => {
  const net = document.getElementById('map-net');
  const nr = net.getBoundingClientRect();
  const kx = nr.width / 390, ky = nr.height / 1100;
  const boxes = [];
  for (const el of document.querySelectorAll('.map-node-net')) {
   const name = el.querySelector('.map-name').textContent.trim();
   const parts = [el.querySelector('.map-ring'), el.querySelector('.map-name'), el.querySelector('.map-count')].filter(Boolean);
   const rs = parts.map((p) => p.getBoundingClientRect());
   const x0 = Math.min(...rs.map((r) => r.x)), x1 = Math.max(...rs.map((r) => r.right));
   const y0 = Math.min(...rs.map((r) => r.y)), y1 = Math.max(...rs.map((r) => r.bottom));
   boxes.push({ name, x0: +((x0 - nr.x) / kx).toFixed(1), x1: +((x1 - nr.x) / kx).toFixed(1), y0: +((y0 - nr.y) / ky).toFixed(1), y1: +((y1 - nr.y) / ky).toFixed(1) });
  }
  const dots = [...document.querySelectorAll('.map-joint')].map((d) => {
   const r = d.getBoundingClientRect();
   return { id: d.dataset.joint, y: +(((r.y + r.height / 2) - nr.y) / ky).toFixed(1), x: +(((r.x + r.width / 2) - nr.x) / kx).toFixed(1) };
  });
  const cs = getComputedStyle(net);
  return { net: { w: +nr.width.toFixed(1), h: +nr.height.toFixed(1) }, overflow: cs.overflow, boxes, dots };
 });
 const out = m.boxes.filter((b) => b.y0 < 0 || b.y1 > 1100 || b.x0 < 0 || b.x1 > 390);
 const dotsOut = m.dots.filter((d) => d.y > 1100 || d.y < 0 || d.x < 0 || d.x > 390);
 const dot1060 = m.dots.find((d) => d.id === 'review-revise');
 const three = m.boxes.filter((b) => b.name === 'Languages' || b.name === 'Music' || b.name === 'Coding');
 const top = m.boxes.filter((b) => b.name === 'Chess' || b.name === 'Security');
 console.log(JSON.stringify({ net: m.net, overflow: m.overflow, outside: out, dotsOutside: dotsOut, reviewRevise: dot1060, bottomThree: three, topTwo: top }, null, 1));
 await page.screenshot({ path: '/downloads/his-map-390.png', fullPage: true });
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
