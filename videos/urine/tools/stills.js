const { chromium } = require('playwright');
const [, , html, outDir] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 });
  await p.goto('file://' + html);
  await p.evaluate(() => document.fonts.ready);
  const T = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end]));
  const SIZES = [5, 5, 5, 5, 4, 1]; let i = 0;
  for (let part = 0; part < SIZES.length; part++) {
    const imgs = [];
    for (let k = 0; k < SIZES[part]; k++, i++) {
      const end = i + 1 < T.length ? T[i + 1][0] : T[i][1] + 0.5;
      await p.evaluate(t => renderAt(t), T[i][0] + (end - T[i][0]) * 0.85);
      imgs.push('data:image/png;base64,' + (await p.screenshot()).toString('base64'));
    }
    const n = imgs.length, W = 360, H = 640;
    const g = await b.newPage({ viewport: { width: n * (W + 10), height: H + 40 } });
    await g.setContent('<body style="margin:0;background:#222;display:flex;gap:10px;font:800 22px sans-serif;color:#fff">' + imgs.map((s, j) => '<div><img src="' + s + '" width="' + W + '" height="' + H + '" style="display:block"><div style="text-align:center;height:40px;line-height:40px">مشهد ' + (i - n + j) + '</div></div>').join('') + '</body>');
    await g.screenshot({ path: `${outDir}/part${part + 1}.png` }); await g.close();
  }
  await b.close();
})();
