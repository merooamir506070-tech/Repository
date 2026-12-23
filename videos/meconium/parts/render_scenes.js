// يطلّع مشاهد معينة بس من غير الفيديو كله: node parts/render_scenes.js 0,1,2   (كل المشاهد بالتوازي على 4)
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '..'), B = D + '/build', FPS = 30, SIZES = [5, 5, 5, 4, 4, 1], ids = process.argv[2].split(',').map(Number);
const T = JSON.parse(fs.readFileSync(B + '/timing.js', 'utf8').replace(/^[^=]*=/, '').trim().replace(/;$/, '')), L = T.lines, part = SIZES.flatMap((n, p) => Array(n).fill(p + 1));
(async () => {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', B + '/mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false', B + '/mix_norm.wav']);
  fs.mkdirSync(B + '/clips', { recursive: true }); const b = await chromium.launch(), q = ids.slice();
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let i; (i = q.shift()) !== undefined;) {
      const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
      await p.goto('file://' + B + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
      const f0 = i ? Math.round((L[i].start - .15) * FPS) : 0, f1 = Math.round((i + 1 < L.length ? L[i + 1].start - .15 : T.duration + 1.5) * FPS), out = `${B}/clips/p${part[i]}_scene${String(i).padStart(2, '0')}.mp4`;
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-ss', String(f0 / FPS), '-i', B + '/mix_norm.wav', '-map', '0:v', '-map', '1:a', '-t', String((f1 - f0) / FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let k = f0; k < f1; k++) { await p.evaluate(t => renderAt(t), k / FPS); if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 95 }))) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); const code = await new Promise(r => ff.on('close', r)); await p.close(); console.log(code ? '✗' : '✓', out, f1 - f0);
    }
  })); await b.close();
})();
