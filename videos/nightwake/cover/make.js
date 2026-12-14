// غلاف استايل ٢ (قبل/بعد): node make.js → cover.html + cover.png
const fs = require('fs'), vm = require('vm');
const ctx = { window: { TIMING: { lines: [], duration: 0 } }, Math, String, Object, JSON, console };
ctx.camMove = ctx.camPush = ctx.camPan = () => null;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('../style/helpers.js', 'utf8') + '\n' + fs.readFileSync('../shots.js', 'utf8').replace(/^shot\(/gm, 'void ('), ctx);
const draw = vm.runInContext(`(function(){
  var t = 1.3, s = "";
  // النص اللي فوق (كريمي): البيبي بيعيّط والأم تعبانة الساعة ٣
  var up = '<rect width="640" height="569" fill="#f6e7c8"/><rect width="640" height="569" fill="url(#hatch)"/>';
  up += R(-10, 470, 660, 120, FLOORC, 0) + line(-10, 470, 650, 470, INK, 3);
  up += clockC(350, 150, 58, 0.25, t, BLUE) + T("٣ الفجر", 350, 255, 30, BLUE, 900);
  up += cribBaby(250, 470, 0.95, t, { cry: 1 }) + cry(165, 360, 1, t);
  up += mama(530, 470, 0.66, t, { stand: 1, worry: 1, hand: [40, -250] });
  up += crossMark(120, 190, 0.6, 1);
  s += '<g clip-path="url(#topHalf)">' + up + '</g>';
  // النص اللي تحت (كحلي): نايم بهدوء تحت القمر
  var dn = '<rect y="569" width="640" height="569" fill="#24304a"/>';
  for (var i = 0; i < 30; i++) dn += '<circle cx="' + f(hash(i) * 640) + '" cy="' + f(600 + hash(i + 9) * 250) + '" r="' + f(1.2 + hash(i + 4) * 2) + '" fill="#efe6cf" opacity="' + f(0.35 + 0.6 * hash(i + 2)) + '"/>';
  dn += '<circle cx="520" cy="720" r="42" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="2.4"/><circle cx="539" cy="708" r="36" fill="#24304a"/>';
  dn += '<rect x="0" y="1020" width="640" height="120" fill="#1b2438"/>' + line(0, 1020, 640, 1020, "#0f1524", 3);
  dn += '<circle cx="330" cy="960" r="170" fill="url(#warm)"/>';
  dn += cribBaby(320, 1020, 1.05, t, { sleep: 1 }) + zzz(250, 870, 1.6, 1, "#9fc3ea");
  dn += G(110, 760, 1, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  s += dn;
  return s;
})()`, ctx);
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link href="../build/fonts/fonts.css" rel="stylesheet"><style>
body{margin:0;background:#000} .c{position:relative;width:360px;height:640px;overflow:hidden;font-family:"Noto Sans Arabic"}
svg.bg{position:absolute;inset:0;width:360px;height:640px}
.lab{position:absolute;font:900 24px/1 "Noto Sans Arabic";padding:7px 12px;border-radius:8px}
.l1{top:16px;left:14px;color:#2a2622;background:#f8f2e4;border:2px solid #2a2622}
.l2{bottom:16px;left:14px;color:#fff;background:#24304a;border:2px solid #fff}
.q{position:absolute;left:18px;right:18px;top:288px;background:#c4532c;color:#fff;font:900 24px/1.35 "Noto Sans Arabic";text-align:center;padding:10px 8px;border-radius:6px;border:3px solid #fff;box-shadow:0 4px 0 rgba(0,0,0,.35)}
</style></head><body><div class="c" id="cover">
<svg class="bg" viewBox="0 0 640 1138"><defs>
<clipPath id="topHalf"><rect width="640" height="569"/></clipPath>
<radialGradient id="warm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
<radialGradient id="glowO" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>
<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V7" stroke="#2b2b2b" stroke-width="1" opacity=".16"/></pattern>
</defs>${draw}</svg>
<div class="lab l1">هو بيعاند؟</div>
<div class="lab l2">لأ… جسمه لسه بيتعلم</div>
<div class="q">ليه الطفل بيصحى كتير بالليل؟</div>
</div></body></html>`;
fs.writeFileSync('cover.html', html);
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
await p.goto('file://' + __dirname + '/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await (await p.$('#cover')).screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
