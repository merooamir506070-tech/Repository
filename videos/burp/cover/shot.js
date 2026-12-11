const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
await p.goto('file://' + __dirname + '/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await (await p.$('#cover')).screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
