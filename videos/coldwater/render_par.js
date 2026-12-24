// نفس render.js بتاع المحرك بس بيصوّر الفريمات على كذا عملية مع بعض: node render_par.js [عدد]
const { chromium } = require('playwright'); const { spawn, spawnSync } = require('child_process'); const fs = require('fs');
const B = __dirname + '/build', W = +(process.argv[2] || 3), FPS = 30, TAIL = 1.5;
const done = f => new Promise((r, j) => f.on('close', c => c ? j(new Error('ffmpeg ' + c)) : r()));
async function open() { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort()); await p.goto('file://' + B + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500); return [b, p]; }
(async () => {
  const pages = await Promise.all(Array.from({ length: W }, open)), end = (await pages[0][1].evaluate(() => window.VIDEO_END)) + TAIL, N = Math.ceil(end * FPS), t0 = Date.now();
  await Promise.all(pages.map(async ([b, p], k) => {
    const a = Math.floor(N * k / W), z = Math.floor(N * (k + 1) / W), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', '-c', 'copy', `${B}/seg${k}.mkv`], { stdio: ['pipe', 'inherit', 'inherit'] }), fin = done(ff);
    for (let i = a; i < z; i++) { await p.evaluate(t => renderAt(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 200 === 0) console.log(`w${k} ${i - a}/${z - a} ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await fin; await b.close();
  }));
  fs.writeFileSync(B + '/segs.txt', pages.map((_, k) => `file 'seg${k}.mkv'`).join('\n'));
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', B + '/segs.txt', '-i', B + '/mix.wav', '-map', '0:v', '-map', '1:a', '-t', '' + N / FPS, '-vf', `fade=t=out:st=${end - 0.6}:d=0.6`, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '' + FPS, '-g', '60',
    '-af', `apad,afade=t=out:st=${end - 0.8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false`, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', B + '/video.mp4'], { stdio: 'inherit' });
  if (r.status) process.exit(1); for (let k = 0; k < W; k++) fs.unlinkSync(`${B}/seg${k}.mkv`); console.log('done', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
