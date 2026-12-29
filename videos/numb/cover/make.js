// غلاف استايل ٢: node cover/make.js -> cover/cover.png (بعد build)
const { chromium } = require('playwright'), fs = require('fs'), D = __dirname + '/';
(async () => {
  let js = fs.readFileSync(D + '../build/scenes.js', 'utf8'); js = js.slice(0, js.lastIndexOf('})();')) + `
  var t = 2.35, stars = ""; for (var i = 0; i < 26; i++) stars += circle(hash(i) * 640, 580 + hash(i + 50) * 540, 2 + 3 * hash(i + 9), "#fff3c4", false, 0.1);
  var A = '<rect x="-50" y="-50" width="760" height="620" fill="#f6e7c8"/><rect x="-50" y="-50" width="760" height="620" fill="url(#hatch)" opacity=".5"/>';
  function mv(tx, ty, s, g) { return '<g transform="translate(' + tx + ' ' + ty + ') scale(' + s + ')">' + g + '</g>'; }
  // الراجل من فوق زي المشهد 0، ملفوف بالعرض: الدراع شمال والجسم يمين
  A += shape("M318 190 C400 168 520 172 602 188 C622 250 618 400 604 462 C520 482 400 480 320 464 C300 400 302 250 318 190 Z", "#fffaf0", true, 4.4) + P_("M336 212 q20 14 26 34 M336 444 q18 -12 24 -30", "#cfc3a8", 4);
  A += '<g transform="translate(-425 505) rotate(-90) scale(0.52)"><g transform="translate(' + HX * (1 - HK) + ' ' + HY * (1 - HK) + ') scale(' + HK + ')">' + armN(t, {}) + pricks(t, 0.8, 1.3) + '</g>' + sleepN(t, { one: 1 }) + gl(322, 1490, 105, "gRd", 0.8) + '</g>' + zzz(430, 130, t, 1, "#46698a");
  var B = '<rect x="-50" y="569" width="760" height="640" fill="#24304a"/>' + stars + gl(250, 860, 330, "gNv", 0.4);
  B += '<g transform="translate(240 1000) scale(0.72) rotate(-8)"><g transform="translate(-322 -740)">' + armN(t, { xr: 1, nerve: 1 }) + pricks(t, 1, 1.45) + '</g></g>';
  var lab = function (x, y, tx, w, fill, col) { return R(x - w / 2 + 5, y - 38, w, 64, INK, 0, 14) + R(x - w / 2, y - 43, w, 64, fill, 4, 14) + T(tx, x, y + 5, 44, col, 900); };
  document.getElementById("c").innerHTML = defsNb() + clipD("M0 0 H640 V569 H0 Z", A) + clipD("M0 569 H640 V1138 H0 Z", B) + lab(150, 76, "نايم عليها", 236, "#fff8e6", INK) + lab(495, 1070, "ألف دبوس!", 248, "#fff8e6", REDN);
})();`;
  const h = fs.readFileSync(D + '../build/index.html', 'utf8'), defs = (h.match(/<defs>[\s\S]*?<\/defs>/g) || []).map(x => '<svg width="0" height="0">' + x + '</svg>').join('');
  fs.writeFileSync(D + 'cover.html', `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="../build/fonts/fonts.css"><style>text{direction:rtl}body{margin:0;width:360px;height:640px;overflow:hidden;position:relative}#c{position:absolute;left:0;top:0;width:360px;height:640px}.q{position:absolute;left:50%;top:320px;transform:translate(-50%,-50%);background:#c4532c;color:#fff;font:900 27px/1.35 "Noto Sans Arabic";padding:9px 20px;border-radius:6px;outline:3px solid #fff;white-space:nowrap;direction:rtl}</style><div style="position:absolute;width:0;height:0;overflow:hidden">${defs}</div><svg id="c" viewBox="0 0 640 1138"></svg><div class="q">ليه إيدك بتنمّل؟</div><script src="../build/timing.js"></script><script>${js}</script>`);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + D + 'cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); await p.screenshot({ path: D + 'cover.png' }); await b.close();
})();
