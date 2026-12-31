// node stills.js out.png t1,t2,...  → شيت لقطات عند أوقات معينة
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs');
(async () => { const [, , out, ts, sc = '1', cols = '4'] = process.argv, D = __dirname + '/build/', b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: +sc });
  p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + D + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => renderAt(1)); await p.waitForTimeout(500);
  const T = ts.split(','); fs.mkdirSync(D + 's', { recursive: true }); for (let i = 0; i < T.length; i++) { const t0 = Date.now(); await p.evaluate(t => renderAt(t), +T[i]); await p.screenshot({ path: `${D}s/${i}.png` }); }
  await b.close(); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', D + 's/%d.png', '-frames:v', '1', '-vf', `tile=${cols}x${Math.ceil(T.length / cols)}:padding=6:color=white`, out]); fs.rmSync(D + 's', { recursive: true }); })();
