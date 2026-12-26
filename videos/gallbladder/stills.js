// صور المشاهد: node stills.js [نسبة من المشهد] [سطور] [بادئة]. 3 صفحات مع بعض
const { chromium } = require('playwright');
(async () => {
  const p0 = parseFloat(process.argv[2] || '0.85'), only = process.argv[3] ? process.argv[3].split(',').map(Number) : null, pre = process.argv[4] || 'scene';
  const D = __dirname + '/build/'; require('fs').mkdirSync(D + 'stills', { recursive: true }); const b = await chromium.launch(), errs = [];
  await Promise.all([0, 1, 2].map(async w => {
    const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + D + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    const L = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end]));
    for (let i = w; i < L.length; i += 3) { if (only && !only.includes(i)) continue; try { await p.evaluate(t => renderAt(t), L[i][0] + (L[i][1] - L[i][0]) * p0); } catch (e) { errs.push(i + ' ' + e.message.split('\n')[0]); } await p.screenshot({ path: `${D}stills/${pre}${String(i).padStart(2, '0')}.png` }); }
  }));
  await b.close(); console.log(errs.length ? errs.join('\n') : 'ok');
})();
