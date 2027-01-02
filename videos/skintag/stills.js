// يطلع صورة لكل مشهد عند نسبة p من طوله: node stills.js [p] [سطور مفصولة بفاصلة]
const { chromium } = require('playwright');
(async () => {
  const p0 = parseFloat(process.argv[2] || '0.7'), only = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 });
  await p.goto('file://' + __dirname + '/build/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  const L = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end]));
  require('fs').mkdirSync(__dirname + '/build/stills', { recursive: true });
  for (let i = 0; i < L.length; i++) { if (only && !only.includes(i)) continue; const t = L[i][0] + (L[i][1] - L[i][0]) * p0; await p.evaluate(t => renderAt(t), t); await p.screenshot({ path: `${__dirname}/build/stills/s${String(i).padStart(2, '0')}_${process.argv[4] || 0}.png` }); }
  await b.close();
})();
