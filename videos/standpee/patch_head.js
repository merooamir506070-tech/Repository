// يعيد إخراج أول N فريم بس ويركّبهم على seg0..3 القديمة: node patch_head.js <N>  (N لازم يكون عند keyframe في seg0.mp4)
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs'), B = __dirname + '/build/', N = +process.argv[2], W = 3;
const enc = ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', '60'];
(async () => {
  const b = await chromium.launch(), D = B + 'head/'; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D);
  await Promise.all(Array.from({ length: W }, async (_, w) => { const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); await p.goto('file://' + B + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200); for (let i = w; i < N; i += W) { await p.evaluate(t => renderAt(t), i / 30); await p.screenshot({ type: 'jpeg', quality: 95, path: D + String(i).padStart(5, '0') + '.jpg' }); } }));
  await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', D + '%05d.jpg', ...enc, B + 'segH.mp4']);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', (N / 30 + 0.001).toFixed(3), '-i', B + 'seg0.mp4', '-c', 'copy', '-avoid_negative_ts', 'make_zero', B + 'seg0b.mp4']);
  fs.writeFileSync(B + 'segsH.txt', ['segH', 'seg0b', 'seg1', 'seg2', 'seg3'].map(s => `file '${s}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', B + 'segsH.txt', '-i', B + 'video.mp4', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', B + 'video2.mp4']);
})();
