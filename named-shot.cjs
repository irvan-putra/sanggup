const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1400);
 await page.evaluate(() => document.getElementById('me-stats').scrollIntoView({ block: 'start' }));
 await page.waitForTimeout(400);
 await page.screenshot({ path: '/downloads/through-named.png' });
 // and a tile that is both crossed and overlapped
 const both = await page.evaluate(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const net = document.getElementById('map-net');
  const tap = (x, y) => { const el = document.elementFromPoint(x, y) || net; const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 31, pointerType: 'touch', isPrimary: true }; el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new PointerEvent('pointerup', o)); };
  const crossed = document.querySelector('.map-node-net.map-through');
  crossed.scrollIntoView({ block: 'center' });
  await sleep(300);
  const cr = crossed.getBoundingClientRect();
  const others = [...document.querySelectorAll('.map-node-net')].filter((el) => { if (el === crossed) return false; const r = el.getBoundingClientRect(); return r.top > 120 && r.bottom < innerHeight - 120; });
  const mr = others[0].getBoundingClientRect();
  tap(mr.x + mr.width / 2, mr.y + mr.height * 0.4);
  await sleep(120);
  let spot = null;
  for (const [dx, dy] of [[62, 0], [-62, 0], [0, 55], [70, 30], [-70, -30]]) {
   const x = cr.x + cr.width / 2 + dx, y = cr.y + cr.height / 2 + dy;
   const el = document.elementFromPoint(x, y);
   if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) { spot = { x, y }; break; }
  }
  if (!spot) return { ok: false };
  tap(spot.x, spot.y);
  await sleep(300);
  return { ok: true, name: crossed.querySelector('.map-name').textContent.trim(), text: document.getElementById('me-stats').textContent, both: crossed.classList.contains('map-clash') && crossed.classList.contains('map-through') };
 });
 await page.evaluate(() => document.getElementById('me-stats').scrollIntoView({ block: 'start' }));
 await page.waitForTimeout(300);
 await page.screenshot({ path: '/downloads/through-both.png' });
 console.log(JSON.stringify(both, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
