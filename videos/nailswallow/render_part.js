// يصوّر جزء من الفيديو (من غير صوت): node render_part.js <رقم الجزء> <عدد الأجزاء>. render_par.sh بيشغلهم مع بعض
const { chromium } = require('playwright'), { spawn } = require('child_process');
const k = +process.argv[2], n = +process.argv[3], FPS = 30;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + __dirname + '/build/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const N = Math.ceil((await p.evaluate(() => window.VIDEO_END) + 1.5) * FPS), a = Math.round(N * k / n), z = Math.round(N * (k + 1) / n);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-threads', '1', '-g', '60', `${__dirname}/build/v${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < z; i++) { await p.evaluate(t => renderAt(t), i / FPS); if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 95 }))) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 150 === 0) console.log(`part ${k}: ${i - a}/${z - a}`); }
  ff.stdin.end(); const c = await new Promise(r => ff.on('close', r)); await b.close(); process.exit(c);
})();
