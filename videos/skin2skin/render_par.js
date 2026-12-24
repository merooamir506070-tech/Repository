// إخراج سريع: بيصوّر الفريمات على 4 أجزاء مع بعض وبعدين يلزقهم ويركّب الصوت (نفس إعدادات engine/render.js). node render_par.js [أجزاء بس، زي 2,3]
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs');
const B = __dirname + '/build/', FPS = 30, TAIL = 1.5, W = 4;
async function seg(k, a, b, end) {
  const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-threads', '1', '-profile:v', 'high', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', '60', `${B}seg${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < b; i++) { await p.evaluate(t => renderAt(t), i / FPS); if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 95 }))) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 200 === 0) console.log(`جزء ${k}: ${i - a}/${b - a}`); }
  ff.stdin.end(); const c = await new Promise(r => ff.on('close', r)); await br.close(); if (c || errs.length) throw new Error('seg ' + k + ' ' + errs[0]);
}
(async () => {
  const dur = JSON.parse(fs.readFileSync(B + 'timing.js', 'utf8').split('=').slice(1).join('=').trim().replace(/;$/, '')).duration, end = dur + TAIL, N = Math.ceil(end * FPS);
  await Promise.all([...Array(W).keys()].filter(k => !process.argv[2] || process.argv[2].split(',').includes('' + k)).map(k => seg(k, Math.floor(N * k / W), Math.floor(N * (k + 1) / W))));
  fs.writeFileSync(B + 'segs.txt', [...Array(W).keys()].map(k => `file 'seg${k}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', B + 'segs.txt', '-i', B + 'mix.wav', '-map', '0:v', '-map', '1:a', '-t', '' + N / FPS, '-c:v', 'copy', '-af', `apad,afade=t=out:st=${end - 0.8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false`, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', B + 'video.mp4'], { stdio: 'inherit' });
  console.log('done', N);
})().catch(e => { console.error(e); process.exit(1); });
