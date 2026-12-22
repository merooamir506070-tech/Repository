// إخراج متوازي: نفس إعدادات render.js بتاع المحرك، بس الفريمات بتتصوّر على 4 متصفحات. node render_par.js
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs');
const B = __dirname + '/build/', FPS = 30, W = 4, TAIL = 1.5;
(async () => {
  let end, N;
  async function part(k) {
    const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
    await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
    end = (await p.evaluate(() => window.VIDEO_END)) + TAIL; N = Math.ceil(end * FPS);
    const a = Math.floor(N * k / W), z = Math.floor(N * (k + 1) / W);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', '-c', 'copy', `${B}seg${k}.mkv`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < z; i++) { await p.evaluate(t => renderAt(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 150 === 0) console.log(`جزء ${k}: ${i - a}/${z - a}`); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  }
  await Promise.all([...Array(W).keys()].map(part));
  fs.writeFileSync(B + 'segs.txt', [...Array(W).keys()].map(k => `file 'seg${k}.mkv'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-r', '' + FPS, '-i', B + 'segs.txt', '-i', B + 'mix.wav', '-map', '0:v', '-map', '1:a', '-t', '' + N / FPS, '-vf', `fade=t=out:st=${end - 0.6}:d=0.6`,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '' + FPS, '-g', '60',
    '-af', `apad,afade=t=out:st=${end - 0.8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false`, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', B + 'video.mp4'], { stdio: 'inherit' });
  for (let k = 0; k < W; k++) fs.unlinkSync(`${B}seg${k}.mkv`);
  console.log(`✓ ${N} فريم`);
})();
