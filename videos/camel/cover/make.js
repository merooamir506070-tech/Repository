// غلاف استايل ٢ (نصين): node cover/make.js  (بعد run.sh) -> cover/cover.png
const { chromium } = require('playwright'), fs = require('fs'), B = __dirname + '/../build/';
const draw = `
window.__cover = function () {
  CLIPN = 9000; var t = 1.1, P = [], i; for (i = -7; i < 8; i++) P.push([i * 18, -432 + 5 * Math.sin(i * 1.3)]);
  var W = '<rect x="-140" y="-500" width="290" height="200" fill="#eef6fa"/><path d="' + pl(P) + ' V-290 H-126 Z" fill="#4f9fd2"/>' + [0, 1, 2, 3, 4].map(function (i) { return circle(-60 + i * 30, -345 - (i * 37) % 60, 6, "#cfeafa", false, 1.6); }).join("");
  var tap = G(-86, -386, 1, R(-44, -9, 50, 18, "#c3cdd3", 3.6, 5) + R(-52, -9, 18, 34, "#c3cdd3", 3.6, 5) + R(-34, -28, 26, 9, RD, 3, 4) + line(-21, -19, -21, -9, INK, 5) + dropS(-43, 60, 0.62, "#4f9fd2")), st = "";
  for (i = 0; i < 26; i++) st += '<circle cx="' + f(hash(i) * 360) + '" cy="' + f(345 + hash(i + 30) * 130) + '" r="' + f(0.8 + 1.4 * hash(i + 9)) + '" fill="#fff"/>';
  return glowDefs() + clipD("M0 0 H360 V320 H0 Z", '<rect width="360" height="320" fill="#f6e7c8"/><rect width="360" height="320" fill="url(#hatch)" opacity=".6"/>' + '<rect y="262" width="360" height="60" fill="#e6c88e"/>' + cam(124, 346, 0.57, t, { cut: 1, inner: W }) + G(124, 346, 0.57, tap) + G(222, 62, 0.34, noX(0, 0, 84, 1)))
   + clipD("M0 320 H360 V640 H0 Z", '<rect y="320" width="360" height="320" fill="#24304a"/>' + st + '<rect y="598" width="360" height="60" fill="#3a4a6b"/>' + '<radialGradient id="cvY"><stop offset="0" stop-color="#ffd94a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd94a" stop-opacity="0"/></radialGradient><circle cx="122" cy="440" r="125" fill="url(#cvY)"/>' + cam(124, 672, 0.57, t, { cut: 1, gold: 0.5 }) + G(222, 392, 0.62, check(0, 0, 1)));
};`;
(async () => {
  const js = fs.readFileSync(B + 'scenes.js', 'utf8'), k = js.lastIndexOf('})();'); fs.writeFileSync(B + 'cover_scenes.js', js.slice(0, k) + draw + js.slice(k));
  fs.writeFileSync(B + 'cover.html', fs.readFileSync(B + 'index.html', 'utf8').replace('src="scenes.js"', 'src="cover_scenes.js"'));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + B + 'cover.html'); await p.evaluate(() => {
    const d = document.createElement('div'); d.innerHTML = `<style>.cv2{position:fixed;inset:0;z-index:99;background:#24304a;direction:rtl}.cv2 svg{position:absolute;inset:0;width:360px;height:640px}.cv2 b{position:absolute;white-space:nowrap;font:900 32px/1.25 "Noto Sans Arabic"}.cv2 .p{border-radius:12px;padding:1px 14px 8px;border:2.5px solid #2a2622;box-shadow:3px 3px 0 #2a2622}.cv2 .q{left:50%;top:320px;transform:translate(-50%,-50%);background:#c4532c;color:#fff;font-size:25px;padding:5px 15px 11px;border:3px solid #fff;border-radius:6px}</style><div class="cv2"><svg viewBox="0 0 360 640">${window.__cover()}</svg><b class="p" style="right:12px;top:212px;background:#f8f2e4;color:#2f6f9f">مية؟</b><b class="p" style="right:12px;top:566px;background:#ffd23f;color:#2a2622">دهون!</b><b class="q">إيه اللي جوه ضهر الجمل؟</b></div>`; document.body.appendChild(d); });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); await p.screenshot({ path: __dirname + '/cover.png' }); await b.close();
})();
