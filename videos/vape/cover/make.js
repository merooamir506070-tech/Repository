// غلاف استايل 1 (ورق كريمي): node cover/make.js بعد run.sh
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + __dirname + '/../build/index.html'); await p.evaluate(() => document.fonts.ready);
  const src = require('fs').readFileSync(__dirname + '/../build/scenes.js', 'utf8'), k = src.lastIndexOf('})()');
  await p.addScriptTag({ content: src.slice(0, k) + ';window.__ev = function (s) { return eval(s); };' + src.slice(k) });
  await p.evaluate(f => window.__ev('(' + f + ')()'), (() => {
    const t = 3.3, cv = document.getElementById('cv'), C = 'M36 320 H604 V968 H36 Z'; let d = R(44, 330, 568, 648, INK, 0, 22) + R(36, 320, 568, 648, '#f3e3da', 5, 22);
    d += clipD('M58 322 H582 Q602 322 602 342 V946 Q602 966 582 966 H58 Q38 966 38 946 V342 Q38 322 58 322 Z',
      '<rect x="36" y="320" width="284" height="650" fill="#e0d6c8"/><rect x="320" y="320" width="284" height="650" fill="#dcd3f0"/>'
      + smk(104, 480, 130, t, 1, '#8f8880', 9) + mist(536, 480, 130, t, 1, 9)
      + lungs2(320, 715, 1.03, t, { k: 1, c: '#6f665e', dk: .9 }, { k: 1, c: VP, dk: .1 }));
    d += cigZ(112, 655, 0.4, t, -8) + vapeU(528, 462, 0.43, t, 8);
    d += R(36, 320, 568, 648, 'none', 5, 22);
    d += circle(326, 437, 54, INK, false, 0) + circle(320, 430, 54, '#fdf9ee', false, 5) + T('ضد', 320, 447, 46, '#c4532c', 900);
    d += circle(546, 925, 74, INK, false, 0) + circle(540, 917, 74, '#eaf4f6', false, 6) + dropZ(540, 922, 0.32, 0, { worry: 1, arms: 0 }) + noX(540, 917, 58, 1);
    const st = document.createElement('style'); st.textContent = `.abs{position:absolute;left:0;right:0;text-align:center}
.l1{top:28px;font:900 37px/1.25 "Noto Sans Arabic";color:#2a2622}.l2{top:88px}.l2 span{display:inline-block;background:#c4532c;color:#fff;border:2.5px solid #2a2622;box-shadow:4px 4px 0 #2a2622;padding:3px 16px 11px;font:900 28px/1.3 "Noto Sans Arabic";transform:rotate(-2deg);border-radius:6px}
.p{bottom:27px}.p span{display:inline-block;background:#f8f2e4;color:#2a2622;border:2.5px solid #2a2622;border-radius:24px;box-shadow:3px 4px 0 #2a2622;padding:3px 20px 9px;font:900 20px/1.4 "Noto Sans Arabic"}`; document.head.appendChild(st);
    cv.className = 'canvas'; cv.style.background = '#ede4cf'; let g = ''; for (let i = 0; i < 40; i++) g += '<path d="M' + i * 32 + ' 0 V1138 M0 ' + i * 32 + ' H640" stroke="#d9cdb2" stroke-width="1.4"/>';
    cv.innerHTML = '<svg viewBox="0 0 640 1138" width="360" height="640" style="position:absolute;inset:0">' + g + d + '</svg><div class="abs l1">الفيب ولا السجاير؟</div><div class="abs l2"><span>إيه اللي بيوصل لرئتك؟</span></div><div class="abs p"><span>الفيب مش بخار مية!</span></div>'; }).toString());
  await p.waitForTimeout(300); await p.screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
