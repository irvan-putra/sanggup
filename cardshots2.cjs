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
 const open = async (id, file) => {
  await page.evaluate((id) => {
   const net = document.getElementById('map-net');
   const d = document.querySelector('.map-joint[data-joint="' + id + '"]');
   const r = d.getBoundingClientRect(); const nr = net.getBoundingClientRect();
   window.scrollTo(0, scrollY + (r.y - nr.y) - 120);
  }, id);
  await page.waitForTimeout(350);
  await page.evaluate((id) => document.querySelector('.map-joint[data-joint="' + id + '"]').click(), id);
  await page.waitForTimeout(300);
  const box = await page.evaluate(() => {
   const tip = document.querySelector('.map-joint-tip').getBoundingClientRect();
   const net = document.getElementById('map-net').getBoundingClientRect();
   return { tip: [Math.round(tip.width), Math.round(tip.height), Math.round(tip.left), Math.round(tip.top)], inside: tip.left >= net.left - 0.5 && tip.right <= net.right + 0.5 && tip.top >= net.top - 0.5 && tip.bottom <= net.bottom + 0.5 };
  });
  await page.screenshot({ path: file });
  return box;
 };
 const a = await open('ai-claims', '/downloads/card-worst.png');
 await page.evaluate(() => document.querySelector('.map-joint-tip').dataset.show && document.body.click());
 await page.waitForTimeout(150);
 const right = await page.evaluate(() => {
  const net = document.getElementById('map-net').getBoundingClientRect();
  return [...document.querySelectorAll('.map-joint')].map((d) => { const r = d.getBoundingClientRect(); return { id: d.dataset.joint, right: net.right - (r.x + r.width / 2) }; }).reduce((x, y) => (y.right < x.right ? y : x)).id;
 });
 const c = await open(right, '/downloads/card-edge.png');
 console.log(JSON.stringify({ worst: a, edge: { id: right, ...c } }));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
