// لقطة من آخر كل مشهد (عند ٨٥٪) في صورتين: build/stills_1.png و build/stills_2.png
const { chromium } = require('playwright');
const path = require('path'), D = path.resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 } });
  await p.goto('file://' + D + '/build/index.html'); await p.evaluate(() => document.fonts.ready);
  const T = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end]));
  const shots = [];
  for (let i = 0; i < T.length; i++) { const e = i + 1 < T.length ? T[i + 1][0] : T[i][1] + 1; await p.evaluate(t => renderAt(t), T[i][0] + (e - T[i][0]) * 0.85); shots.push((await p.screenshot()).toString('base64')); }
  const half = Math.ceil(shots.length / 2);
  for (const [n, list, off] of [[1, shots.slice(0, half), 0], [2, shots.slice(half), half]]) {
    const g = await b.newPage({ viewport: { width: 4 * 270, height: Math.ceil(list.length / 4) * 502 }, deviceScaleFactor: 1 });
    await g.setContent('<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(4,270px);font:700 16px sans-serif;color:#fff">' + list.map((s, i) => '<div><img src="data:image/png;base64,' + s + '" width="270" height="480" style="display:block"><div style="height:22px;text-align:center">مشهد ' + (i + off) + '</div></div>').join('') + '</body>');
    await g.screenshot({ path: D + '/build/stills_' + n + '.png', fullPage: true });
  }
  await b.close();
})();
