// إخراج على 4 أجزاء بالتوازي: node render_par.js  (بعد check وsound)
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs');
const B = __dirname + '/build/', FPS = 30, W = 4;
(async () => {
  const b = await chromium.launch(); let N, end;
  const open = async () => { const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200); return p; };
  const P = await Promise.all(Array.from({ length: W }, open)); end = (await P[0].evaluate(() => window.VIDEO_END)) + 1.5; N = Math.ceil(end * FPS);
  await Promise.all(P.map(async (p, w) => {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(String(w))) return;   // ONLY=0 يعيد جزء واحد بس
    const a = Math.floor(N * w / W), z = Math.floor(N * (w + 1) / W);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', '60', ...(w === W - 1 ? ['-vf', `fade=t=out:st=${end - 0.6 - a / FPS}:d=0.6`] : []), `${B}seg${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < z; i++) { await p.evaluate(t => renderAt(t), i / FPS); const f = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(f)) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 150 === 0) console.log(w, i - a, z - a); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }));
  await b.close(); fs.writeFileSync(B + 'segs.txt', Array.from({ length: W }, (_, w) => `file 'seg${w}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', B + 'segs.txt', '-i', B + 'mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', `apad,afade=t=out:st=${end - 0.8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false`, '-c:a', 'aac', '-b:a', '192k', '-t', String(N / FPS), '-movflags', '+faststart', B + 'video.mp4']); console.log('done', N);
})();
