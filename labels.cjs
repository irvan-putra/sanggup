const { chromium } = require('playwright');
(async () => {
 const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
 const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
 await p.goto('https://vanipy.com/sanggup/?edit', { waitUntil: 'networkidle' });
 await p.waitForTimeout(1500);
 console.log(await p.$$eval('.map-node-net', (els) => els.map((e) => e.getAttribute('aria-label'))));
 await b.close();
})();
