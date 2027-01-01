// غلاف استايل 4 (غامق ببرواز ودايرة تكبير): node cover/make.js بعد run.sh
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await p.goto('file://' + __dirname + '/../build/index.html'); await p.evaluate(() => document.fonts.ready);
  const src = require('fs').readFileSync(__dirname + '/../build/scenes.js', 'utf8'), k = src.lastIndexOf('})()');
  await p.addScriptTag({ content: src.slice(0, k) + ';window.__ev = function (s) { return eval(s); };' + src.slice(k) });
  await p.evaluate(f => window.__ev('(' + f + ')()'), (() => {
    const t = 3.3, Z = [447, 690, 168], cv = document.getElementById('cv'); let d = ''; 
    d += '<circle cx="250" cy="600" r="380" fill="url(#glowO)" opacity=".5"/>';
    d += SHI(185, 905, 0.655, t, { H: [[160, -366], [260, -385], [330, -350], [390, -320]] });
    d += P_('M245 845 L322 792', '#ff9a3c', 9, ' stroke-dasharray="2 17"');
    d += '<circle cx="447" cy="690" r="186" fill="#111"/><circle cx="447" cy="690" r="180" fill="#ff9a3c"/>';
    d += lens(Z[0], Z[1], Z[2], R(250, 480, 420, 420, '#f3e6cc', 0) + '<rect x="250" y="610" width="420" height="300" fill="' + WAT + '"/>' + P_('M250 612 Q350 600 447 612 T670 612', INK, 5) + R(429, 440, 52, 320, '#f4ead2', 5) + flowZ([[447, 480], [447, 750]], 4, t, 0.3, 0.5)
      + [[350, 752, 44, 'co'], [545, 770, 42, 'nic'], [368, 664, 36, 'car'], [556, 680, 50, 'co'], [486, 812, 30, 'tar']].map(q => circle(q[0], q[1], q[2], '#dad6cf', false, 4.6) + mol(q[0], q[1], q[2] / 68, q[3], t, { face: 'bad', rot: 0 })).join('') + [[350, 560, 'co'], [560, 565, 'tar']].map(q => puff(q[0], q[1], 32, .6) + mol(q[0], q[1], 0.8, q[2], t, { face: 'bad', rot: 0 })).join(''), '#f3e6cc') + '<circle cx="447" cy="690" r="175" fill="none" stroke="#ff9a3c" stroke-width="17"/><circle cx="447" cy="690" r="166" fill="none" stroke="#111" stroke-width="4"/>';
    const st = document.createElement('style'); st.textContent = `#cv{background:radial-gradient(ellipse 70% 45% at 50% 55%,#3a3226 0%,#1d1c20 62%,#121216 100%)!important}.abs{position:absolute;left:0;right:0;text-align:center}
.t{top:26px;left:16px!important;right:16px!important;padding:10px 6px 15px;border:2.5px solid #f4efe0;border-radius:14px;background:#17171b;box-shadow:5px 5px 0 #ff9a3c}.l1{font:900 35px/1.22 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.l1 b,.bt b{color:#ffc83a;font-weight:900}.l2{margin-top:7px;font:800 17px/1.3 "Noto Sans Arabic";color:#ff9a3c}
.bt{bottom:66px;font:900 26px/1.2 "Noto Sans Arabic";color:#fff;text-shadow:0 3px 0 #000}.p{bottom:20px}.p span{display:inline-block;background:#f4efe0;color:#1d1c20;border-radius:12px;padding:3px 18px 8px;font:800 16px "Noto Sans Arabic";box-shadow:0 4px 0 #000}
.tg{position:absolute;padding:2px 10px 6px;border-radius:7px;font:800 14px "Noto Sans Arabic";color:#fff;border:1.5px solid #111}`; document.head.appendChild(st);
    cv.innerHTML = '<svg viewBox="0 0 640 1138" width="360" height="640" style="position:absolute;inset:0"><g transform="translate(0 20)">' + d + '</g></svg><div class="abs t"><div class="l1"><b>الشيشة</b> أقل ضررًا<br>من السجائر؟</div><div class="l2">والمية بتنضّف الدخان… فعلًا؟</div></div><div class="tg" style="background:#e8603c;left:20px;top:198px">الفحم</div><div class="tg" style="background:#3d7fd0;left:176px;top:483px">المية</div><div class="tg" style="background:#5a9a4a;left:232px;top:278px">السموم</div><div class="abs bt">شوف <b>الحقيقة</b> من جوه</div><div class="abs p"><span>السر في الفقاقيع!</span></div>'; }).toString());
  await p.waitForTimeout(300); await p.screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
