const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
 const page = await ctx.newPage();
 await page.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await page.evaluate(() => localStorage.removeItem('sanggup-map-edit-v1'));
 await page.reload({ waitUntil: 'networkidle' });
 await page.waitForTimeout(1400);
 const info = await page.evaluate(() => {
  const text = document.getElementById('me-stats').textContent;
  const marked = [...document.querySelectorAll('.map-node-net.map-through')].map((el) => el.querySelector('.map-name').textContent.trim());
  const ring = document.querySelector('.map-node-net.map-through .map-ring');
  const st = ring ? getComputedStyle(ring) : null;
  return { text, marked, outline: st ? st.outlineStyle + ' ' + st.outlineWidth + ' ' + st.outlineColor + ' offset ' + st.outlineOffset : null };
 });
 await page.evaluate(() => { const r = document.getElementById('map-net').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 60); });
 await page.waitForTimeout(400);
 await page.screenshot({ path: '/downloads/through-390.png' });
 await page.screenshot({ path: '/downloads/through-full.png', fullPage: true });
 console.log(JSON.stringify(info, null, 1));
 await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
