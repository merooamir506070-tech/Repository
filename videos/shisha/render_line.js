// إخراج مشهد واحد بصوته: node render_line.js <سطر>  (بعد run.sh و video.py sound)
const { chromium } = require('playwright'), { spawn } = require('child_process'), n = +process.argv[2], B = __dirname + '/build/', FPS = 30, W = 4;
(async () => {
  const b = await chromium.launch(), P = await Promise.all(Array.from({ length: W }, async () => { const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800); return p; }));
  const [a, z] = await P[0].evaluate(n => { const L = TIMING.lines; return [n ? L[n].start - 0.04 : 0, n + 1 < L.length ? L[n + 1].start - 0.06 : TIMING.duration]; }, n), N = Math.floor((z - a) * FPS), F = [];
  await Promise.all(P.map(async (p, w) => { for (let i = w; i < N; i += W) { await p.evaluate(t => renderAt(t), a + i / FPS); F[i] = await p.screenshot({ type: 'jpeg', quality: 95 }); } }));
  await b.close(); const d = N / FPS;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-ss', String(a), '-t', String(d), '-i', B + 'mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-af', `afade=t=out:st=${d - 0.12}:d=0.12,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000`, '-c:a', 'aac', '-b:a', '192k', '-t', String(d), '-movflags', '+faststart', `${B}line${n}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (const f of F) if (!ff.stdin.write(f)) await new Promise(r => ff.stdin.once('drain', r));
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', N, d);
})();
