// يعمل غلاف استايل ٣ (ليلي) بنفس رسومات الفيديو: node make.js → cover.html
const fs = require('fs'), vm = require('vm');
const ctx = { window: { TIMING: { lines: [], duration: 0 } }, Math, String, Object, JSON, console };
ctx.shot = () => {}; ctx.intro = () => {}; ctx.outro = () => {}; ctx.camMove = ctx.camPush = ctx.camPan = () => null;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('../style/helpers.js', 'utf8') + '\n' + fs.readFileSync('../shots.js', 'utf8'), ctx);
const t = 1.3;
const draw = vm.runInContext(`(function(){
  var s = "";
  // سما ليلي ونجوم وهلال
  s += '<rect width="640" height="1138" fill="url(#sky)"/>';
  for (var i = 0; i < 60; i++) s += '<circle cx="' + f(hash(i) * 640) + '" cy="' + f(hash(i + 9) * 620) + '" r="' + f(1 + hash(i + 4) * 2) + '" fill="#efe6cf" opacity="' + f(0.3 + 0.6 * hash(i + 2)) + '"/>';
  s += '<circle cx="545" cy="400" r="40" fill="#efe6cf" stroke="#15171c" stroke-width="2"/><circle cx="561" cy="388" r="36" fill="#191e30"/>';
  // أرضية غامقة ولمبة دافية ورا الأم
  s += '<rect x="0" y="1000" width="640" height="140" fill="#22252d"/><path d="M0 1000 H640" stroke="#15171c" stroke-width="3"/>';
  s += '<circle cx="300" cy="720" r="300" fill="url(#warm)"/>';
  s += mama3(250, 1010, 1.2, ${t}, { hold: 1, pat: 1, smile: 1, bburp: 1 });
  s += burpPuff(470, 600, 1, ${t});
  s += '<ellipse cx="270" cy="1012" rx="150" ry="16" fill="#000" opacity=".35"/>';
  return s;
})()`, ctx);
const badge = vm.runInContext(`stomach(0, 0, 0.3, 1.3, { milk: 0.5, bub: [[-10, -120, 34]] })`, ctx);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link href="../build/fonts/fonts.css" rel="stylesheet"><style>
body{margin:0;background:#000} .c{position:relative;width:360px;height:640px;overflow:hidden;font-family:"Noto Sans Arabic"}
svg.bg{position:absolute;inset:0;width:360px;height:640px}
.t{position:absolute;top:34px;left:0;right:0;text-align:center;color:#fff;font:900 38px/1.3 "Noto Sans Arabic";text-shadow:3px 3px 0 #000}
.t b{display:block;color:#ff8a3a;font-weight:900}
.s{position:absolute;top:156px;left:0;right:0;text-align:center;color:#c9c6bd;font:700 18px "Noto Sans Arabic"}
.badge{position:absolute;right:18px;bottom:18px;width:96px;height:96px;border-radius:50%;background:#f8f2e4;border:3px solid #2a2622;box-shadow:0 0 26px 10px rgba(255,138,58,.75)}
.badge svg{width:96px;height:96px}
</style></head><body><div class="c" id="cover">
<svg class="bg" viewBox="0 0 640 1138"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1220"/><stop offset="1" stop-color="#2a2f45"/></linearGradient>
<radialGradient id="warm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb46a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb46a" stop-opacity="0"/></radialGradient>
<radialGradient id="glowO" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V7" stroke="#2b2b2b" stroke-width="1" opacity=".16"/></pattern>
</defs>${draw}</svg>
<div class="t">ليه لازم البيبي<b>يتكرّع بعد الرضعة؟</b></div>
<div class="s">الهوا اللي في بطنه بيعمل كل ده…</div>
<div class="badge"><svg viewBox="-110 -150 220 220"><defs><pattern id="hatch2" width="7" height="7" patternUnits="userSpaceOnUse"></pattern></defs>${badge}</svg></div>
</div></body></html>`;
fs.writeFileSync('cover.html', html);
