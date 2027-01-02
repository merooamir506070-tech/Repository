// غلاف استايل 4 (غامق ببرواز ودايرة تكبير): node cover/make.js بعد run.sh
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + __dirname + '/../build/index.html'); await p.evaluate(() => document.fonts.ready);
  const src = require('fs').readFileSync(__dirname + '/../build/scenes.js', 'utf8'), k = src.lastIndexOf('})()');
  await p.addScriptTag({ content: src.slice(0, k) + ';window.__ev = function (s) { return eval(s); };' + src.slice(k) });
  await p.evaluate(f => window.__ev('(' + f + ')()'), (() => {
    const t = 3.3, Z = [436, 738, 176], OUT = 'M14 600 C10 380 120 196 254 180 C286 176 306 190 320 194 C334 190 354 176 386 180 C520 196 630 380 626 600 C624 830 500 972 320 974 C140 972 16 830 14 600 Z'; let d = ''; const cv = document.getElementById('cv');
    d += '<circle cx="270" cy="600" r="400" fill="url(#glowO)" opacity=".55"/>';
    d += GB(8, 200, 0.74, clipD(OUT, mouthT(t, { L: { st: 1, gl: .5 }, Rr: { st: 1 } })) + P_(OUT, INK, 8));
    d += P_('M165 655 L268 700', '#ff9a3c', 10, ' stroke-dasharray="2 18"');
    d += '<circle cx="436" cy="738" r="194" fill="#111"/><circle cx="436" cy="738" r="188" fill="#ff9a3c"/>';
    d += lens(Z[0], Z[1], Z[2], GB(436 - 320 * 1.12, 738 - 690 * 1.12, 1.12, tonS(t, { st: 1.15, h: 1, bact: .56 })) + stinkZ(436, 700, 150, t, 1, 3), CAV) + '<circle cx="436" cy="738" r="182" fill="none" stroke="#ff9a3c" stroke-width="17"/><circle cx="436" cy="738" r="173" fill="none" stroke="#111" stroke-width="4"/>';
    const st = document.createElement('style'); st.textContent = `#cv{background:radial-gradient(ellipse 70% 45% at 50% 55%,#3a3226 0%,#1d1c20 62%,#121216 100%)!important}.abs{position:absolute;left:0;right:0;text-align:center}
.t{top:26px;left:16px!important;right:16px!important;padding:10px 6px 15px;border:2.5px solid #f4efe0;border-radius:14px;background:#17171b;box-shadow:5px 5px 0 #ff9a3c}.l1{font:900 35px/1.22 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.l1 b,.bt b{color:#ffc83a;font-weight:900}.l2{margin-top:7px;font:800 17px/1.3 "Noto Sans Arabic";color:#ff9a3c}
.bt{bottom:66px;font:900 26px/1.2 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.p{bottom:20px}.p span{display:inline-block;background:#f4efe0;color:#1d1c20;border-radius:12px;padding:3px 18px 8px;font:800 16px "Noto Sans Arabic";box-shadow:0 4px 0 #000}
.tg{position:absolute;padding:2px 10px 6px;border-radius:7px;font:800 14px "Noto Sans Arabic";color:#fff;border:1.5px solid #111}`; document.head.appendChild(st);
    cv.innerHTML = '<svg viewBox="0 0 640 1138" width="360" height="640" style="position:absolute;inset:0"><g transform="translate(0 20)">' + d + '</g></svg><div class="abs t"><div class="l1">حتة <b>بيضا</b> طالعة<br>من زورك؟</div><div class="l2">وريحتها وحشة جدًا… دي إيه؟</div></div><div class="tg" style="background:#3d7fd0;left:22px;top:300px">اللوزة</div><div class="tg" style="background:#e8603c;left:112px;top:478px">الحصوة</div><div class="tg" style="background:#5a9a4a;left:236px;top:305px;white-space:nowrap">سبب الريحة</div><div class="abs bt">إزاي <b>بتتكوّن</b> جواك؟</div><div class="abs p"><span>اوعى تطلعها بدبوس!</span></div>'; }).toString());
  await p.waitForTimeout(300); await p.screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
