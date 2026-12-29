// صور كتير بمتصفح واحد وأربع صفحات: node grab.js 0:.3 0:.95 1:.9
const { chromium } = require('playwright');
(async () => {
  const J = process.argv.slice(2).map(a => a.split(':').map(Number)), b = await chromium.launch(); require('fs').mkdirSync(__dirname + '/build/stills', { recursive: true });
  await Promise.all([0, 1, 2, 3].map(async () => {
    const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 }); await p.goto('file://' + __dirname + '/build/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    for (let j; (j = J.shift());) { await p.evaluate(([i, k]) => { const l = window.TIMING.lines[i]; renderAt(l.start + (l.end - l.start) * k); }, j); await p.screenshot({ path: `${__dirname}/build/stills/s${String(j[0]).padStart(2, '0')}_v${Math.round(j[1] * 100)}.png` }); }
  })); await b.close();
})();
