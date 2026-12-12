// صور ثابتة لكل مشهد: node stills.js [frac] [lines...] → build/stills/sNN.png
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '..'), B = D + '/build';
const T = JSON.parse(fs.readFileSync(B + '/timing.js', 'utf8').split('=').slice(1).join('=').trim().replace(/;$/, ''));
const frac = +(process.argv[2] || 0.7), only = process.argv.slice(3).map(Number);
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 });
  await pg.goto('file://' + B + '/index.html'); await pg.waitForTimeout(800); fs.mkdirSync(B + '/stills', { recursive: true });
  for (let i = 0; i < T.lines.length; i++) {
    if (only.length && !only.includes(i)) continue;
    const a = T.lines[i].start, b = i + 1 < T.lines.length ? T.lines[i + 1].start : T.duration;
    await pg.evaluate(t => window.renderAt(t), a + (b - a) * frac); await pg.waitForTimeout(60);
    await pg.screenshot({ path: `${B}/stills/s${String(i).padStart(2, '0')}.png` });
  }
  await br.close();
})();
