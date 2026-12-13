const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(900);
 await page.locator('#map-btn').click();
 await page.waitForTimeout(700);
 const dots = await page.evaluate(() => [...document.querySelectorAll('.map-joint')].map((d) => ({ id: d.dataset.joint, name: d.dataset.name })));
 let worst = null;
 for (const d of dots) {
  await page.locator('.map-joint[data-joint="' + d.id + '"]').click();
  await page.waitForTimeout(120);
  const m = await page.evaluate(() => {
   const tip = document.querySelector('.map-joint-tip');
   const net = document.getElementById('map-net').getBoundingClientRect();
   const r = tip.getBoundingClientRect();
   return { w: Math.round(r.width), h: Math.round(r.height), area: Math.round(r.width * r.height), net: Math.round(net.width * net.height), rows: tip.querySelectorAll('.joint-row').length, text: tip.textContent.slice(0, 40) };
  });
  const cov = +(100 * m.area / m.net).toFixed(1);
  if (!worst || cov > worst.cov) worst = { ...d, ...m, cov };
  await page.mouse.click(2, 2);
  await page.waitForTimeout(80);
 }
 // dismissal check
 await page.locator('.map-joint[data-joint="' + worst.id + '"]').click();
 await page.waitForTimeout(120);
 const openBefore = await page.locator('.map-joint-tip').isVisible();
 await page.mouse.click(200, 60);
 await page.waitForTimeout(150);
 const openAfter = await page.locator('.map-joint-tip').isVisible();
 console.log(JSON.stringify({ worst, openBefore, openAfter }, null, 1));
 // screenshots: the worst card, and an edge dot's card
 await page.locator('.map-joint[data-joint="' + worst.id + '"]').click();
 await page.waitForTimeout(200);
 await page.screenshot({ path: '/downloads/card-worst.png' });
 await page.mouse.click(2, 2); await page.waitForTimeout(100);
 const edge = await page.evaluate(() => {
  const net = document.getElementById('map-net').getBoundingClientRect();
  const ds = [...document.querySelectorAll('.map-joint')].map((d) => { const r = d.getBoundingClientRect(); return { id: d.dataset.joint, x: r.x + r.width / 2, right: net.right - (r.x + r.width / 2) }; });
  return ds.reduce((a, c) => (c.right < a.right ? c : a));
 });
 await page.locator('.map-joint[data-joint="' + edge.id + '"]').click();
 await page.waitForTimeout(200);
 await page.screenshot({ path: '/downloads/card-edge.png' });
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
