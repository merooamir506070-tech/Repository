// node stills.js "سطر:نسبة,سطر:نسبة" [scale]  -> build/stills/sNN_PP.png
const { chromium } = require('playwright');
(async () => {
  const J = process.argv[2].split(',').map(x => x.split(':').map(Number)), b = await chromium.launch(); require('fs').mkdirSync(__dirname + '/build/stills', { recursive: true });
  await Promise.all([0, 1, 2, 3].map(async w => {
    const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 }); await p.goto('file://' + __dirname + '/build/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    const L = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end]));
    for (let j = w; j < J.length; j += 4) { const [i, q] = J[j]; await p.evaluate(t => renderAt(t), L[i][0] + (L[i][1] - L[i][0]) * q); await p.screenshot({ path: `${__dirname}/build/stills/s${String(i).padStart(2, '0')}_${Math.round(q * 100)}.png` }); }
  })); await b.close();
})();
