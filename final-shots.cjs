const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 const boot = async () => {
  await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1300);
  await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
  await page.waitForTimeout(400);
 };
 const check = async (tag) => page.evaluate((tag) => {
  const net = document.getElementById('map-net'); const nr = net.getBoundingClientRect();
  const model = (el) => { const r = el.getBoundingClientRect(); return [((r.x + r.width / 2) - nr.x) / nr.width * 390, ((r.y + r.height / 2) - nr.y) / nr.height * 1100]; };
  const tiles = [...document.querySelectorAll('.map-node-net')].map(model);
  const dots = [...document.querySelectorAll('.map-joint')].map(model);
  const near = (p, list) => list.some((q) => Math.abs(p[0] - q[0]) < 2 && Math.abs(p[1] - q[1]) < 2);
  const lines = [...document.querySelectorAll('svg.map-edit-wires line')].map((l) => [[+l.getAttribute('x1'), +l.getAttribute('y1')], [+l.getAttribute('x2'), +l.getAttribute('y2')]]);
  const bad = lines.filter(([a, c]) => !near(a, dots) || !near(c, tiles));
  const routed = [...document.querySelectorAll('svg.map-wires')].filter((s) => getComputedStyle(s).display !== 'none');
  return { tag, lines: lines.length, bad: bad.length, routedVisible: routed.length, stats: document.getElementById('me-stats').textContent, rings: document.querySelectorAll('.map-node-net.map-clash').length };
 }, tag);
 const tapTile = async (name) => {
  const l = page.locator('.map-node-net[aria-label^="' + name + '"]');
  await l.scrollIntoViewIfNeeded(); await page.waitForTimeout(200);
  await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); if (r.top > 60) window.scrollTo(0, scrollY + r.top - 60); });
  await page.waitForTimeout(200);
  const bb = await l.boundingBox();
  await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height * 0.4);
  await page.waitForTimeout(200);
 };
 const tapSpot = async (fx, fy) => {
  const p = await page.evaluate(([fx, fy]) => {
   const net = document.getElementById('map-net'); const r = net.getBoundingClientRect();
   for (let dy = 0; dy < 0.3; dy += 0.02) for (let dx = 0; dx < 0.3; dx += 0.02) {
    for (const s of [[1,1],[-1,1],[1,-1],[-1,-1]]) {
     const x = r.x + r.width * (fx + dx * s[0]), y = r.y + r.height * (fy + dy * s[1]);
     if (y < 110 || y > innerHeight - 120) continue;
     const el = document.elementFromPoint(x, y);
     if (el && el.closest('#map-net') && !el.closest('.map-node-net') && !el.closest('.map-joint')) return { x, y };
    }
   }
   return null;
  }, [fx, fy]);
  if (!p) throw new Error('no spot near ' + fx + ',' + fy);
  await page.mouse.click(p.x, p.y); await page.waitForTimeout(250);
  return p;
 };
 const tapDotAt = async (x, y) => {
  const p = await page.evaluate(([x, y]) => {
   const net = document.getElementById('map-net'); const r = net.getBoundingClientRect();
   const tx = r.x + r.width * x / 390, ty = r.y + r.height * y / 1100;
   let best = null, bd = 1e9;
   for (const d of document.querySelectorAll('.map-joint')) {
    const b = d.getBoundingClientRect();
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const dd = Math.hypot(cx - tx, cy - ty);
    if (dd < bd) { bd = dd; best = { x: cx, y: cy, id: d.dataset.joint }; }
   }
   return best;
  }, [x, y]);
  await page.mouse.click(p.x, p.y); await page.waitForTimeout(200);
  return p;
 };
 const out = {};
 // scenario 1: Network moved, then a dot placed between Projects and Network
 await boot();
 out.start = await check('start');
 await tapTile('Network and community');
 await tapSpot(0.25, 0.32);
 out.networkMoved = await check('network moved');
 // the dot that sits nearest Projects and the new Network spot
 const target = await page.evaluate(() => {
  const net = document.getElementById('map-net'); const nr = net.getBoundingClientRect();
  const model = (el) => { const r = el.getBoundingClientRect(); return [((r.x + r.width / 2) - nr.x) / nr.width * 390, ((r.y + r.height / 2) - nr.y) / nr.height * 1100]; };
  const proj = document.querySelector('.map-node-net[aria-label^="Projects"]');
  const netw = document.querySelector('.map-node-net[aria-label^="Network and"]');
  const a = model(proj), c = model(netw);
  const mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
  let best = null, bd = 1e9;
  for (const d of document.querySelectorAll('.map-joint')) {
   const m = model(d); const dd = Math.hypot(m[0] - mid[0], m[1] - mid[1]);
   if (dd < bd) { bd = dd; best = m; }
  }
  return { mid, dot: best };
 });
 await tapDotAt(target.dot[0], target.dot[1]);
 await tapSpot(target.mid[0] / 390, target.mid[1] / 1100);
 out.dotMoved = await check('dot moved');
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(300);
 await page.screenshot({ path: '/downloads/wires-follow.png' });
 // scenario 2: a dot on its own, fresh layout
 await boot();
 await tapDotAt(target.dot[0], target.dot[1]);
 await tapSpot(0.55, 0.30);
 out.dotOnly = await check('dot alone');
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(300);
 await page.screenshot({ path: '/downloads/wires-dot-alone.png' });
 // what a redraw costs: time 20 moves of a tile
 await boot();
 const timing = await page.evaluate(async () => {
  const net = document.getElementById('map-net');
  const r = net.getBoundingClientRect();
  const o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 21, pointerType: 'touch', isPrimary: true });
  const tap = (x, y) => { const el = document.elementFromPoint(x, y) || net; el.dispatchEvent(new PointerEvent('pointerdown', o(x, y))); el.dispatchEvent(new PointerEvent('pointerup', o(x, y))); };
  const tile = document.querySelector('.map-node-net');
  const tb = tile.getBoundingClientRect();
  tap(tb.x + tb.width / 2, tb.y + tb.height * 0.4);
  await new Promise((res) => setTimeout(res, 100));
  const times = [];
  for (let i = 0; i < 20; i++) {
   const x = r.x + r.width * (0.3 + (i % 5) * 0.1), y = r.y + r.height * (0.25 + (i % 4) * 0.05);
   const t0 = performance.now();
   tap(x, y);
   times.push(performance.now() - t0);
  }
  times.sort((a, b) => a - b);
  return { median: +times[10].toFixed(1), worst: +times[19].toFixed(1), lines: document.querySelectorAll('svg.map-edit-wires line').length };
 });
 out.timing = timing;
 console.log(JSON.stringify(out, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
