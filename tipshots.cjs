const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: false, hasTouch: false });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(900);
 await page.locator('#map-btn').click();
 await page.waitForTimeout(700);
 const info = await page.evaluate(() => {
  const dots = [...document.querySelectorAll('.map-joint')].map((d) => { const r = d.getBoundingClientRect(); return { id: d.dataset.joint, name: d.dataset.name, x: r.x, y: r.y }; });
  const pick = (f) => dots.reduce((a, c) => (f(c) < f(a) ? c : a));
  return { left: pick((d) => d.x), right: pick((d) => -d.x), mid: pick((d) => Math.abs(d.x - 180) + Math.abs(d.y - 400)) };
 });
 const shoot = async (dot, file) => {
  await page.locator('.map-joint[data-joint="' + dot.id + '"]').hover();
  await page.waitForTimeout(250);
  const box = await page.evaluate(() => {
   const tip = document.querySelector('.map-joint-tip').getBoundingClientRect();
   const net = document.getElementById('map-net').getBoundingClientRect();
   return { tip: [Math.round(tip.left), Math.round(tip.top), Math.round(tip.width), Math.round(tip.height)], net: [Math.round(net.left), Math.round(net.top), Math.round(net.width), Math.round(net.height)], text: document.querySelector('.map-joint-tip').textContent };
  });
  await page.screenshot({ path: file });
  return box;
 };
 const a = await shoot(info.left, '/downloads/tip-edge-left.png');
 const c = await shoot(info.mid, '/downloads/tip-middle.png');
 const d = await shoot(info.right, '/downloads/tip-edge-right.png');
 console.log(JSON.stringify({ left: a, mid: c, right: d }, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
