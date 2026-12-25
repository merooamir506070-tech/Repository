// صور المشاهد على 4 صفحات بالتوازي: node stills.js "0:.9,1:.3,..."  -> build/stills/s<سطر>_<نسبة>.png
const { chromium } = require('playwright'), D = __dirname + '/build/';
(async () => {
  const J = process.argv[2].split(',').map(x => x.split(':').map(Number)), b = await chromium.launch(); require('fs').mkdirSync(D + 'stills', { recursive: true });
  await Promise.all([0, 1, 2, 3].map(async w => {
    const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 }); await p.goto('file://' + D + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    for (let k = w; k < J.length; k += 4) { const [i, q] = J[k]; await p.evaluate(([i, q]) => { const l = window.TIMING.lines[i]; renderAt(l.start + (l.end - l.start) * q); }, [i, q]); await p.screenshot({ path: `${D}stills/s${String(i).padStart(2, '0')}_${Math.round(q * 100)}.png` }); }
  }));
  await b.close();
})();
