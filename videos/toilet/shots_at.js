// لقطات سريعة لمشاهد معينة: node shots_at.js out.png "0:0.9,2:0.8" (سطر:نسبة)
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1 }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + __dirname + '/build/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600); const im = [];
  for (const q of process.argv[3].split(',')) { const [i, k] = q.split(':').map(Number); await p.evaluate(([i, k]) => { const l = window.TIMING.lines[i]; renderAt(l.start + (l.end - l.start) * k); }, [i, k]); im.push((await p.screenshot()).toString('base64')); }
  await p.setViewportSize({ width: 6 * 366, height: Math.ceil(im.length / 6) * 646 }); await p.setContent('<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:6px">' + im.map(x => '<img src="data:image/png;base64,' + x + '">').join('')); await p.waitForTimeout(200); await p.screenshot({ path: process.argv[2] }); await b.close(); })();
