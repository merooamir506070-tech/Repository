// يعيد تصوير مشاهد من سطر A لسطر B بس، ويركّبها مكانها في build/video.mp4 (نفس الصوت): node parts/patch_scenes.js 11 12
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs');
const D = __dirname + '/../build/', A = +process.argv[2], B = +process.argv[3], F = 30;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + D + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const L = await p.evaluate(() => window.TIMING.lines.map(l => l.start)), a = Math.floor(L[A] * F), z = Math.ceil(L[B + 1] * F);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', D + 'seg.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < z; i++) { await p.evaluate(t => renderAt(t), i / F); if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 95 }))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', D + 'video.mp4', '-i', D + 'seg.mp4', '-filter_complex',
    `[0:v]split[x][y];[x]trim=end_frame=${a},setpts=PTS-STARTPTS[v0];[y]trim=start_frame=${z},setpts=PTS-STARTPTS[v2];[1:v]format=yuv420p,setpts=PTS-STARTPTS[v1];[v0][v1][v2]concat=n=3:v=1:a=0,fps=30[v]`,
    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', D + 'video_new.mp4'], { stdio: 'inherit' });
  fs.renameSync(D + 'video_new.mp4', D + 'video.mp4'); console.log('frames', a, z);
})();
