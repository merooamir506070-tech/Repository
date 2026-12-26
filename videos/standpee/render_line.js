// إخراج مشهد واحد بصوته: node render_line.js <رقم السطر>  (بعد check وsound) -> build/clips/line00.mp4
const { chromium } = require('playwright'), { spawn } = require('child_process'), fs = require('fs'), B = __dirname + '/build/', n = +process.argv[2], FPS = 30;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1000);
  const L = await p.evaluate(() => window.TIMING.lines.map(l => [l.start, l.end])), a = n ? (L[n - 1][1] + L[n][0]) / 2 : 0, z = L[n + 1] ? (L[n][1] + L[n + 1][0]) / 2 : await p.evaluate(() => window.VIDEO_END), N = Math.round((z - a) * FPS);
  fs.mkdirSync(B + 'clips', { recursive: true }); const o = `${B}clips/line${String(n).padStart(2, '0')}.mp4`;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-ss', String(a), '-t', String(N / FPS), '-i', B + 'mix.wav', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-af', 'volume=1.5,alimiter=limit=0.85:level=false,aresample=48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await p.evaluate(t => renderAt(t), a + i / FPS); const f = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(f)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log(o, N);
})();
