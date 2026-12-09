
// ══ إضافات فيديو خرطوم المكنسة ══
var VAC = "#c4532c", VACD = "#9e3f20", HOSE = "#6f7f8c", WAND = "#b9c0c6", MARK = "#c2394a";
// من إحداثيات جسم زيزو (local) للعالم، مع الميل حوالين الوسط (0,-250)
function zw(x, y, s, lean, lx, ly) { var a = lean * Math.PI / 180, dx = lx, dy = ly + 250; return [x + s * (dx * Math.cos(a) - dy * Math.sin(a)), y + s * (dx * Math.sin(a) + dy * Math.cos(a) - 250)]; }
function wz(x, y, s, lean, wx, wy) { var a = -lean * Math.PI / 180, dx = (wx - x) / s, dy = (wy - y) / s + 250; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a) - 250]; }
// خرطوم مرن بحلقات
function hoseS(P, w) { var d = smooth(P); return tube(P, w, HOSE) + '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w - 3) + '" fill="none" stroke-dasharray="2.2 8" opacity=".45"/>' + '<path d="' + d + '" stroke="#fff" stroke-width="2" fill="none" opacity=".25" transform="translate(-2 -4)"/>'; }
// المكنسة (العلبة على الأرض) من الجنب، المدخل على الشمال
function vacuum(x, y, s, t, on) {
  var v = on ? Math.sin(t * 40) * 1.6 : 0, g = "";
  g += E(-56, -14, 22, 22, "#2b2d33", 2.4) + circle(-56, -14, 8, GREY, false, 1.6) + E(70, -14, 22, 22, "#2b2d33", 2.4) + circle(70, -14, 8, GREY, false, 1.6);
  g += shape("M-90 -30 C-96 -100 -60 -130 0 -130 C70 -130 110 -110 110 -60 L110 -30 Z", VAC, true, 2.6);
  g += shape("M-40 -128 C-30 -170 50 -170 60 -128", "none", false, 8) + '<path d="M-40 -128 C-30 -170 50 -170 60 -128" stroke="#3b3f46" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += R(-20, -100, 70, 34, "#f4efe0", 2, 8) + circle(-2, -83, 7, on ? "#7ccf6a" : GREY, false, 1.6) + R(14, -90, 26, 12, "#2b2d33", 0, 3);
  g += R(-104, -82, 22, 34, VACD, 2.4, 6);
  // سلك الكهربا
  g += '<path d="M110 -40 C150 -40 160 -10 200 -6" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  if (on) for (var i = 0; i < 3; i++) { var p = wrap(t * 2 + i / 3, 0, 1); g += op(1 - p, '<path d="M' + f(118 + p * 40) + ' ' + f(-100 - i * 14) + ' q8 -6 16 0" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  return G(x + v, y, s, g);
}
// سرير ورا زيزو
function bed(x, y, s) {
  var g = R(-300, -150, 26, 150, "#8a6a3e", 2.4, 6) + R(-290, -70, 560, 46, "#b98a54", 2.4, 6) + R(-286, -24, 16, 24, "#8a6a3e", 2) + R(244, -24, 16, 24, "#8a6a3e", 2);
  g += shape("M-276 -70 L262 -70 L262 -102 C200 -110 -200 -110 -276 -102 Z", "#f8f2e4", false, 2.4) + E(-220, -114, 56, 22, "#fbf8ee", 2.4);
  g += shape("M-80 -104 C0 -120 160 -118 262 -104 L270 -40 L-60 -40 Z", "#8fb3cf", true, 2.4);
  return G(x, y, s, g);
}
// شمس الصبح من الشباك
function sunWin(t) { return '<circle cx="475" cy="330" r="' + f(170 + 8 * Math.sin(t * 1.5)) + '" fill="url(#glowW)" opacity=".8"/>' + circle(520, 280, 30, "#f2c14e", false, 2) ; }
// علامة الشفط على الرقبة: k ظهور، t نبض
function hickey(x, y, s, t, k, rot) { if (k <= 0) return ""; var p = 1 + 0.08 * Math.sin(t * 7); return G(x, y, s * pop(k) * p, E(0, 0, 13, 17, MARK, 1.6, ' opacity=".9"') + E(-3, -3, 5, 7, "#e0647a", 0, ' opacity=".7"') + circle(5, 7, 2.2, "#8e2234", false, 0) + circle(-6, 6, 1.8, "#8e2234", false, 0), rot || 0); }
// خطوط حركة قصيرة حوالين نقطة
function shakeLines(x, y, t, k, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.3, j = 0.6 + 0.4 * Math.sin(t * 18 + i * 2); s += op(k * j, line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 22 * j), y + Math.sin(a) * (r + 22 * j), INK, 3)); } return s; }
// انفجار «بلوب»
function burst(x, y, p) { if (p <= 0 || p >= 1) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - p, line(x + Math.cos(a) * (20 + 50 * p), y + Math.sin(a) * (20 + 50 * p), x + Math.cos(a) * (40 + 80 * p), y + Math.sin(a) * (40 + 80 * p), ORANGE, 5)); } return s; }

// 0: لقطة قريبة جدًا (زي المرجع): جنب الرقبة مالي الكادر، بوز خرطوم المكنسة لازق وبيشفط، وإيده بتشده… يتخلع ويسيب علامة
var POP0 = 0.6, PX = 330, PY = 560;
function neckBg() {
  var s = R(-200, -200, 1040, 1445, "url(#hkBg)", 0, 0) + '<rect x="-200" y="-200" width="1040" height="1445" fill="url(#hkGrid)"/>';
  // الجلد: الوش من فوق والرقبة لحد الياقة
  var SK = "M-200 -200 L470 -200 C520 60 600 200 590 268 C580 300 548 312 520 318 C548 460 572 660 612 870 L-200 870 Z";
  s += '<path d="' + SK + '" fill="url(#hkSkin)" stroke="' + INK + '" stroke-width="2.6"/>';
  // ضل تحت الفك وخط الفك
  s += clipD(SK, '<path d="M60 250 C220 280 400 300 520 318 L540 420 C400 390 200 360 40 330 Z" fill="url(#hkJaw)" filter="url(#soft)"/>' +
    '<path d="M150 260 C260 400 400 620 520 870" stroke="#b47456" stroke-width="40" fill="none" opacity=".25" filter="url(#soft)"/>' +
    '<path d="M190 250 C300 400 430 620 560 870" stroke="#f3c6aa" stroke-width="14" fill="none" opacity=".35" filter="url(#soft2)"/>');
  s += '<path d="M60 250 C220 280 400 300 520 318" stroke="#8a5038" stroke-width="3" fill="none" opacity=".6"/>';
  // تفاحة آدم وخط الزور
  s += '<path d="M548 470 C566 500 568 540 556 566" stroke="#8a5038" stroke-width="3" fill="none" opacity=".55"/>';
  // الودن والشعر
  s += E(110, 160, 46, 70, "#d58f6e", 2.4) + '<path d="M98 112 C138 120 146 190 112 214 C96 196 106 160 92 140" stroke="#8a5038" stroke-width="4" fill="none"/>';
  s += shape("M-200 -200 L180 -200 C170 -60 120 60 40 90 C0 104 -60 110 -200 120 Z", "#2f2a26", false, 2.4) + '<path d="M120 -150 C110 -60 70 30 10 70" stroke="#4a423c" stroke-width="3" fill="none"/>';
  // مسام وشعر دقن خفيف
  for (var i = 0; i < 70; i++) { var x = 40 + hash(i) * 520, y = 300 + hash(i + 50) * 540; if (x > 520 + (y - 318) * 0.32) continue; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1 + hash(i + 9) * 1.4) + '" fill="#9a5c44" opacity=".35"/>'; }
  for (var j = 0; j < 40; j++) { var x2 = 260 + hash(j + 200) * 300, y2 = 40 + hash(j + 300) * 250; if (x2 > 470 + y2 * 0.4) continue; s += line(x2, y2, x2 + 3, y2 + 5, "#5a4030", 1.6, ' opacity=".45"'); }
  // ياقة التيشيرت
  s += shape("M-200 880 C100 830 420 836 640 870 L840 1245 L-200 1245 Z", "url(#hkShirt)", false, 2.6) + '<path d="M-200 880 C100 830 420 836 640 870 L644 910 C420 878 100 872 -200 920 Z" fill="#2f78bf" stroke="' + INK + '" stroke-width="2.2"/><path d="M-200 880 C100 830 420 836 640 870 L644 910 C420 878 100 872 -200 920 Z" fill="url(#hkRib)"/>';
  return s;
}
// البوز والعصاية والإيد: A = بُق البوز، ang اتجاه العصاية (لليمين)
function wandHand(A, ang, t, grip) {
  var dx = Math.cos(ang), dy = Math.sin(ang), deg = ang * 180 / Math.PI, s = "";
  // الدراع جاي من تحت يمين
  var Hd = [A[0] + dx * 230, A[1] + dy * 230];
  s += '<path d="M' + f(Hd[0] + 10) + ' ' + f(Hd[1] + 30) + ' C' + f(Hd[0] + 40) + ' ' + f(Hd[1] + 160) + ' ' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 300) + ' ' + f(Hd[0] + 140) + ' ' + f(Hd[1] + 600) + '" stroke="' + INK + '" stroke-width="96" fill="none" stroke-linecap="round"/><path d="M' + f(Hd[0] + 10) + ' ' + f(Hd[1] + 30) + ' C' + f(Hd[0] + 40) + ' ' + f(Hd[1] + 160) + ' ' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 300) + ' ' + f(Hd[0] + 140) + ' ' + f(Hd[1] + 600) + '" stroke="#d99a78" stroke-width="90" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(Hd[0] + 50) + ' ' + f(Hd[1] + 240) + ' C' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 380) + ' ' + f(Hd[0] + 110) + ' ' + f(Hd[1] + 500) + ' ' + f(Hd[0] + 150) + ' ' + f(Hd[1] + 700) + '" stroke="' + INK + '" stroke-width="128" fill="none"/><path d="M' + f(Hd[0] + 50) + ' ' + f(Hd[1] + 240) + ' C' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 380) + ' ' + f(Hd[0] + 110) + ' ' + f(Hd[1] + 500) + ' ' + f(Hd[0] + 150) + ' ' + f(Hd[1] + 700) + '" stroke="url(#hkShirt)" stroke-width="122" fill="none"/>';
  // العصاية المعدن
  var g = R(90, -22, 700, 44, "url(#hkMetal)", 2.6, 22) + line(110, -12, 780, -12, "#fff", 3, ' opacity=".7"');
  // البوز الكاوتش
  g += shape("M-6 -46 C-10 -20 -10 20 -6 46 L60 34 C80 30 96 26 110 24 L110 -24 C96 -26 80 -30 60 -34 Z", "url(#hkRubber)", false, 2.6) + '<path d="M8 -36 L60 -26" stroke="#7a7f86" stroke-width="3" opacity=".7"/>' + E(-4, 0, 9, 46, "#151619", 2.4);
  s += G(A[0], A[1], 1, g, deg);
  // القبضة ملفوفة على العصاية
  var fist = shape("M-40 -46 C-10 -64 40 -62 62 -40 L66 40 C40 64 -10 62 -40 48 Z", "#e2a584", false, 2.6);
  for (var i = 0; i < 4; i++) fist += '<path d="M' + (-28 + i * 24) + ' -50 C' + (-34 + i * 24) + ' -10 ' + (-34 + i * 24) + ' 20 ' + (-26 + i * 24) + ' 50" stroke="#9a5c44" stroke-width="2.6" fill="none"/>';
  fist += shape("M-44 -20 C-70 -30 -78 -2 -60 10 C-50 16 -40 14 -34 8 Z", "#e2a584", false, 2.4) + '<path d="M-56 -12 q6 2 8 8" stroke="#9a5c44" stroke-width="2" fill="none"/>';
  s += G(Hd[0], Hd[1], 1, fist, deg + (grip ? Math.sin(t * 16) * 2 : 0));
  return s;
}
shot(0, function (u, d) {
  var k = ease((u - d * POP0 - 0.2) / 0.9);
  return [lerp(330, PX + 20, k), lerp(522, PY - 30, k), lerp(1.0, 1.45, k) + 0.03 * (u / d)];
}, function (u, d, t) {
  var popU = d * POP0, after = u > popU, pa = clamp((u - popU) / 0.6);
  var s = neckBg();
  var ang = (8 + 2 * Math.sin(t * 9)) * Math.PI / 180, tug = after ? 0 : 6 * Math.sin(t * 15) + 4;
  // الجلد المسحوب جوه البوز + تجاعيد حواليه
  if (!after) {
    var pz = 1 + 0.06 * Math.sin(t * 15);
    s += '<ellipse cx="' + f(PX + 6) + '" cy="' + f(PY) + '" rx="' + f(70 * pz) + '" ry="' + f(86 * pz) + '" fill="url(#hkBruise)" opacity="' + f(0.25 + 0.25 * clamp(u / 2)) + '"/>';
    for (var i = 0; i < 9; i++) { var a = -1.4 + i * 0.35, r0 = 60, r1 = 92 + 8 * Math.sin(t * 15 + i); s += '<path d="M' + f(PX + Math.cos(a + 3.14) * r1) + ' ' + f(PY + Math.sin(a + 3.14) * r1) + ' Q' + f(PX + Math.cos(a + 3.2) * (r0 + 12)) + ' ' + f(PY + Math.sin(a + 3.2) * (r0 + 12)) + ' ' + f(PX + Math.cos(a + 3.14) * r0) + ' ' + f(PY + Math.sin(a + 3.14) * r0) + '" stroke="#9a5c44" stroke-width="2.2" fill="none" opacity=".55"/>'; }
    // حلقات الشفط
    for (var q = 0; q < 3; q++) { var p = wrap(t * 1.6 + q / 3, 0, 1); s += '<ellipse cx="' + f(PX) + '" cy="' + f(PY) + '" rx="' + f(120 - 60 * p) + '" ry="' + f(150 - 75 * p) + '" fill="none" stroke="#fff" stroke-width="3" opacity="' + f(0.5 * p) + '"/>'; }
    s += '<ellipse cx="' + f(PX + 10 + tug * 0.6) + '" cy="' + f(PY) + '" rx="' + f(22 + tug * 0.8) + '" ry="46" fill="url(#hkPull)" stroke="' + INK + '" stroke-width="2"/>';
  }
  // العلامة بعد الخلع
  if (after) {
    var bk = pop((u - popU - 0.05) / 0.5), pb = 1 + 0.04 * Math.sin(t * 6);
    if (bk > 0) {
      s += G(PX + 8, PY, bk * pb, '<ellipse cx="0" cy="0" rx="62" ry="80" fill="url(#hkBruise)"/>');
      for (var m = 0; m < 26; m++) { var aa = hash(m + 400) * 6.283, rr = 12 + hash(m + 500) * 40; s += circle(PX + 8 + Math.cos(aa) * rr * 0.8 * bk, PY + Math.sin(aa) * rr * bk, 0.9 + hash(m) * 1.1, "#7a1428", false, 0).replace("/>", ' opacity=".7"/>'); }
    }
  }
  // البوز والإيد: قبل الخلع بيترعشوا مع الشد، بعده بيطيروا لليمين
  var off = after ? ease(pa) * 260 : tug, A = [PX + 6 + Math.cos(ang) * off, PY + Math.sin(ang) * off - (after ? 40 * Math.sin(Math.PI * pa) : 0)];
  s += wandHand(A, ang + (after ? 0.25 * ease(pa) : 0), t, !after);
  if (!after) {
    s += shakeLines(PX + 140, PY - 10, t, ease(u / 0.5), 90);
    s += tag("شفففط", 470, 400, (u - 0.4) / 0.4, ORANGE, 28);
  }
  s += burst(PX + 6, PY, (u - popU) / 0.5) + (u < popU + 1.1 ? tag("بلوب!", PX + 170, PY - 150, (u - popU) / 0.3, ORANGE, 32) : "");
  s += op(u > popU && u < popU + 0.12 ? 0.5 : 0, R(-400, -300, 1440, 1600, "#fffbe8", 0, 0));
  if (u > d - 1.4) s += ring(PX + 8, PY, 100, t, ease((u - (d - 1.6)) / 0.6)) + qMark(PX + 160, PY - 140, (u - (d - 1.4)) / 0.4, t);
  return s;
});

// ══ أدوات المشاهد من 1 لـ20 ══
var FBB = "#1877f2", BLOOD = "#b8283c", BLOODD = "#7e1426", EPI = "#e2a98a", DERM = "#f3d2bd", FATC = "#f3dc9a", COLD = "#7fb6dd", WARM = "#e8902e";
var BCOL = ["#b8283c", "#6a3a8a", "#7d9a3c", "#d9b33a"];
function hx2(c) { var n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mixC(a, b, k) { var A = hx2(a), B = hx2(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], clamp(k))); }).join(",") + ")"; }
function bruiseCol(p) { p = Math.max(0, Math.min(3, p)); var i = Math.min(2, Math.floor(p)); return mixC(BCOL[i], BCOL[i + 1], p - i); }
// كدمة على الجلد بلون col
function bruise(x, y, s, col, k, t, a) {
  if (k <= 0) return ""; var p = 1 + 0.03 * Math.sin(t * 5), g = '<ellipse rx="62" ry="80" fill="' + col + '" opacity="' + f(0.85 * (a == null ? 1 : a)) + '" filter="url(#soft)"/><ellipse rx="38" ry="52" fill="' + col + '" opacity="' + f(0.6 * (a == null ? 1 : a)) + '" filter="url(#soft2)"/>';
  for (var m = 0; m < 18; m++) { var aa = hash(m + 400) * 6.283, rr = 10 + hash(m + 500) * 40; g += '<circle cx="' + f(Math.cos(aa) * rr * 0.8) + '" cy="' + f(Math.sin(aa) * rr) + '" r="' + f(1 + hash(m) * 1.2) + '" fill="' + col + '" opacity="' + f(0.8 * (a == null ? 1 : a)) + '"/>'; }
  return G(x, y, s * k * p, g);
}
// قطاع الجلد: o.pull سحب لفوق، o.press ضغط لتحت، o.burst فرقعة، o.pool بقعة الدم، o.col لونها، o.wide عرض الشعيرات، o.sp سرعة الدم
function bumpY(x, b) { return b * Math.exp(-Math.pow((x - 320) / 120, 2)); }
function surfP(y0, b) { var P = []; for (var x = -220; x <= 860; x += 20) P.push([x, y0 - bumpY(x, b)]); return P; }
function capP(x, b) { var yt = 352 - bumpY(x, b) * 0.8; return [[x - 18, 520], [x - 16, 410], [x - 10, yt + 8], [x, yt], [x + 10, yt + 8], [x + 16, 410], [x + 18, 520]]; }
function skinSec(t, o) {
  o = o || {}; var b = (o.pull || 0) * 80 - (o.press || 0) * 34, w = o.wide || 1, s = paper(), i;
  s += R(-220, 650, 1080, 600, FATC, 2.4, 0);
  for (i = 0; i < 22; i++) s += circle(-200 + (i % 11) * 100 + (i > 10 ? 50 : 0), 720 + (i > 10 ? 90 : 0), 44, "#f7e6b0", false, 1.6);
  var top = surfP(300, b), mid = surfP(338, b * 0.8);
  s += '<path d="' + poly(mid) + ' L860 650 L-220 650 Z" fill="' + DERM + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var epi = poly(top) + " " + poly(mid.slice().reverse()).replace("M", "L") + " Z";
  s += '<path d="' + epi + '" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.4"/><path d="' + epi + '" fill="url(#hatch)"/>';
  // الأوعية العميقة
  s += tube([[-220, 580], [860, 580]], 24, "#c23a3a") + tube([[-220, 620], [860, 620]], 24, "#4f6fa8") + flow([[-220, 580], [860, 580]], t, 10, "#7e1426", 0.08 * (o.sp || 1), 5);
  // الشعيرات
  for (i = 0; i < 10; i++) {
    var x = -10 + i * 74, P = capP(x, b), brk = o.burst > 0 && Math.abs(x - 320) < 90 + (o.more || 0) * 80;
    s += tube([[x - 18, 520], [x - 18, 580]], 6 * w, "#c8323a") + tube([[x + 18, 520], [x + 18, 620]], 6 * w, "#6a7fb0");
    s += tube(P, 7 * w, brk ? "#d9707f" : "#c8323a");
    if (!brk) s += flow(P, t + i * 0.3, 3, "#7e1426", 0.4 * (o.sp || 1), 3.2 * Math.max(0.7, w));
    if (brk) { var q = P[3]; for (var j = 0; j < 7; j++) { var a = -2.6 + j * 0.85 + hash(i * 9 + j) * 0.4, pr = wrap(t * 0.8 + hash(j + i * 7), 0, 1) * o.burst, r = 10 + pr * 60; s += op(1 - pr, circle(q[0] + Math.cos(a) * r, q[1] + 20 + Math.sin(a) * r * 0.6, 4, BLOOD, false, 1)); } }
  }
  if (o.pool > 0) { var py = 382 - bumpY(320, b) * 0.7; s += '<ellipse cx="320" cy="' + f(py) + '" rx="' + f(150 * o.pool) + '" ry="' + f(42 * o.pool) + '" fill="' + (o.col || BLOOD) + '" opacity=".8" filter="url(#soft2)"/>'; for (var m = 0; m < 26 * o.pool; m++) s += circle(320 + (hash(m) - 0.5) * 260 * o.pool, py + (hash(m + 40) - 0.5) * 60 * o.pool, 3.2, o.col || BLOODD, false, 0.8); }
  return s;
}
// بوز الشفط من الجنب فوق الجلد
function cup(x, y, s, t) { return G(x, y, s, shape("M-70 0 C-70 -50 -40 -70 -30 -90 L-30 -360 L30 -360 L30 -90 C40 -70 70 -50 70 0 Z", "url(#hkRubber)", false, 2.6) + E(0, 0, 70, 10, "#151619", 2.2)); }
function iceCube(x, y, s, rot) { return G(x, y, s, shape("M-30 -26 L22 -34 L34 20 L-22 30 Z", "#d9eef8", false, 2.6) + '<path d="M-20 -16 L10 -22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' + shape("M22 -34 L34 -26 L44 26 L34 20 Z", "#a9d3ea", false, 2), rot || 0); }
function towel(x, y, s, t, rot) { var g = shape("M-90 -50 C-60 -70 60 -70 90 -50 C104 -10 104 20 90 50 C60 70 -60 70 -90 50 C-104 20 -104 -10 -90 -50 Z", "#f1f6fa", false, 2.6); for (var i = 0; i < 4; i++) g += line(-80 + i * 8, -40 + i * 26, 80 - i * 8, -40 + i * 26, "#7fb6dd", 4, ' opacity=".7"'); g += iceCube(-30, -64, 0.6, -10) + iceCube(30, -60, 0.55, 12); return G(x, y, s, g, rot || 0); }
function mist(x, y, t, k, col) { var s = ""; for (var i = 0; i < 6; i++) { var p = wrap(t * 0.6 + i / 6, 0, 1); s += op(k * (1 - p) * 0.8, '<path d="M' + f(x - 60 + i * 24) + ' ' + f(y - p * 120) + ' q10 -12 0 -24 q-10 -12 0 -24" stroke="' + (col || "#cfe6f3") + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return s; }
function snow(t, n) { var s = ""; for (var i = 0; i < n; i++) { var y = wrap(t * (40 + hash(i) * 40) + hash(i + 3) * 1100, -60, 1100), x = hash(i + 9) * 680 - 20 + 16 * Math.sin(t + i); s += circle(x, y, 3 + hash(i) * 4, "#fff", false, 1.2); } return s; }
function stick(x, y, s, col, rot) { return G(x, y, s, R(-22, -40, 44, 160, "#e8e2d4", 2.6, 8) + R(-24, 60, 48, 20, "#b9b2a4", 2.2, 3) + shape("M-20 -40 L-20 -90 C-20 -110 20 -116 20 -96 L20 -40 Z", col, false, 2.6), rot || 0); }
function coin(x, y, s) { return G(x, y, s, circle(0, 0, 50, "#d6a24a", false, 3) + circle(0, 0, 38, "none", false, 2) + T("١", 0, 14, 40, "#8a6420", 900)); }
function comb(x, y, s, rot) { var g = R(-110, -24, 220, 30, "#6a8fb5", 2.6, 8); for (var i = 0; i < 18; i++) g += R(-104 + i * 12, 4, 6, 44, "#6a8fb5", 1.6, 2); return G(x, y, s, g, rot || 0); }
function paste(x, y, s, rot) { return G(x, y, s, shape("M-120 -36 L80 -40 L110 -20 L110 20 L80 40 L-120 36 L-130 0 Z", "#f4f1ea", false, 2.6) + R(110, -16, 30, 32, "#2f78bf", 2.4, 4) + R(-70, -16, 110, 32, "#c8323a", 0, 6) + T("معجون", -15, 10, 22, "#fff", 900), rot || 0); }
function scarfZ(x, y, s, t) { var w = 6 * Math.sin(t * 5); return G(x, y, s, shape("M-34 -470 C-20 -486 30 -486 44 -468 L40 -440 C20 -448 -16 -448 -38 -440 Z", "#c4532c", false, 2.4) + shape("M-36 -452 C-60 -420 " + f(-70 + w) + " -380 " + f(-64 + w) + " -340 L" + f(-40 + w) + " -344 C-44 -390 -30 -420 -20 -446 Z", "#c4532c", false, 2.4) + line(-60 + w, -350, -44 + w, -352, "#f2c14e", 4)); }
function neckZoom(t) { return neckBg(); }

// 1: تحت جلد الرقبة فيه شعيرات دموية رفيعة جدًا، أرفع من الشعرة
shot(1, camMove([320, 470, 1.0], [320, 430, 1.35]), function (u, d, t) {
  var s = skinSec(t, { pool: 0 });
  s += label(306, 360, 120, 200, "شعيرات دموية", BLOOD, ease((u - 0.4) / 0.8), 24);
  var hk = ease((u - 2.0) / 0.6);
  if (hk > 0) s += op(hk, tube([[60, 250], [200, 236], [330, 246]], 26, "#4a3426") + T("شعرة", 120, 210, 30, INK, 800));
  s += tag("أرفع من الشعرة!", 320, 120, (u - 2.6) / 0.4, ORANGE, 30);
  s += inset(540, 120, 90, G(-338, -560, 0.9, neckBg() + bruise(338, 560, 1, BCOL[0], 1, t)), (u - 0.1) / 0.5);
  return s;
});
// 2: جلد الرقبة من أرق الأماكن، فالشعيرات قريبة من السطح
shot(2, camMove([320, 440, 1.25], [320, 522, 1.0]), function (u, d, t) {
  var s = skinSec(t, {});
  var k = ease((u - 0.3) / 0.6);
  s += op(k, line(600, 300, 600, 338, ORANGE, 5) + line(588, 300, 612, 300, ORANGE, 4) + line(588, 338, 612, 338, ORANGE, 4)) + label(600, 318, 470, 230, "جلد رقيق", ORANGE, ease((u - 0.5) / 0.8), 24);
  // مقارنة: جلد الضهر vs جلد الرقبة
  var c = pop((u - 1.6) / 0.5);
  if (c > 0) s += G(320, 860, c, card(-280, -110, 560, 220, "#f8f2e4") + T("جلد الضهر", 150, -50, 26, INK, 800) + R(60, -30, 180, 90, EPI, 2.4, 4) + '<rect x="60" y="-30" width="180" height="90" fill="url(#hatch)"/>' + T("جلد الرقبة", -150, -50, 26, ORANGE, 800) + R(-240, -30, 180, 18, EPI, 2.4, 3) + R(-240, -12, 180, 72, DERM, 2.4, 3));
  var q = ease((u - 3.2) / 0.6); s += op(q, arrow(320, 230, 320, 340, BLOOD, 5, q)) + tag("قريبة من السطح", 320, 190, (u - 3.4) / 0.4, BLOOD, 28);
  return s;
});
// 3: الشفط بيعمل ضغط سالب بيشد الجلد لبرّة
shot(3, camMove([320, 400, 1.1], [320, 360, 1.25]), function (u, d, t) {
  var pl = ease((u - 0.4) / 1.2) * (1 + 0.06 * Math.sin(t * 14)), s = skinSec(t, { pull: pl });
  s += cup(320, 300 - pl * 80 - 6, 1, t);
  for (var i = 0; i < 3; i++) { var p = wrap(t * 1.2 + i / 3, 0, 1); s += op(pl * (1 - p), arrow(320 + (i - 1) * 30, 280 - pl * 80 - p * 90, 320 + (i - 1) * 30, 220 - pl * 80 - p * 90, "#fff", 5, 1)); }
  s += tag("ضغط سالب", 500, 120, (u - 1.0) / 0.4, BLUE, 30) + label(380, 290 - pl * 80, 520, 200, "الجلد بيتشد", ORANGE, ease((u - 1.8) / 0.8), 22);
  return s;
});
// 4: الشعيرات ما بتستحملش، فبتتفرقع ويخرج منها دم تحت الجلد
shot(4, camMove([320, 400, 1.3], [320, 390, 1.45]), function (u, d, t) {
  var bk = ease((u - 0.5) / 0.6), pl = 1 - ease((u - 2.4) / 0.8), s = skinSec(t, { pull: pl, burst: bk, pool: ease((u - 1.6) / 1.4) * 0.9 });
  s += op(pl, cup(320, 300 - pl * 80 - 6, 1, t));
  s += burst(320, 360 - pl * 60, (u - 0.6) / 0.5) + tag("طق!", 470, 210, (u - 0.6) / 0.3, ORANGE, 34);
  s += label(320, 386, 150, 210, "دم تحت الجلد", BLOOD, ease((u - 2.2) / 0.8), 22);
  return s;
});
// 5: العلامة دي كدمة، زي لما تخبط في الترابيزة، بس من غير خبطة
shot(5, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper();
  // فوق: رجل بتخبط في الترابيزة
  s += card(40, 100, 560, 400, "#f8f2e4") + desk(200, 420, 1.1);
  var sw = Math.min(1, (u % 2.2) / 0.5), hitK = ease((u - 1.0) / 0.5);
  s += G(400, 170, 1, tube([[0, 0], [0, 140]], 50, "#3d4a5c") + tube([[0, 140], [-40, 280]], 44, SKINB) + E(-70, 290, 44, 16, "#1e1e22", 2) + bruise(-26, 230, 0.3, BCOL[1], hitK, t), 14 * Math.max(0, Math.sin(t * 3)));
  s += tag("خبطة", 330, 180, (u - 0.8) / 0.3, ORANGE, 26);
  // تحت: الرقبة وعليها نفس الكدمة
  s += card(40, 560, 560, 400, "#f8f2e4");
  s += G(320, 760, 0.42, clipD("M-650 -470 L650 -470 L650 470 L-650 470 Z", G(-338, -560, 1, neckBg())) + bruise(0, 0, 1, BCOL[1], 1, t));
  s += T("=", 320, 545, 70, INK, 900) + tag("كدمة", 320, 900, (u - 1.6) / 0.4, BLUE, 30) + tag("من غير خبطة", 320, 640, (u - 3.2) / 0.4, ORANGE, 26);
  return s;
});
// 6: لونها بيتغير: أحمر، بنفسجي، أخضر، أصفر
shot(6, camMove([338, 560, 1.3], [338, 600, 1.5]), function (u, d, t) {
  var p = clamp((u - 0.9) / (d - 1.4)) * 3, s = neckBg() + bruise(338, 560, 1, bruiseCol(p), 1, t);
  var nm = ["أحمر", "بنفسجي", "أخضر", "أصفر"];
  for (var i = 0; i < 4; i++) { var k = pop((p - i + 0.4) / 0.4); if (k > 0) s += G(208 + i * 90, 770, k, circle(0, 0, 28, BCOL[i], false, 2.6) + T(nm[i], 0, 62, 20, "#fff", 800)); }
  return s;
});
// 7: جسمك بيكسّر الدم المحبوس خطوة خطوة لحد ما يشيله
shot(7, camMove([320, 410, 1.45], [320, 400, 1.6]), function (u, d, t) {
  var k = clamp(u / d), s = skinSec(t, { pool: 0.9 - 0.45 * k, col: bruiseCol(k * 3) });
  for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + t * 0.4, r = lerp(170, 90, ease(u / 1.6)), x = 320 + Math.cos(a) * r, y = 400 + Math.sin(a) * r * 0.35; s += G(x, y, 1, shape("M-22 -6 C-24 -24 4 -28 16 -18 C30 -8 26 14 12 20 C-4 26 -24 14 -22 -6 Z", "#eef0f6", false, 2.2) + circle(0, 0, 7, "#9aa6c8", false, 1.4), t * 40 + i * 90); }
  s += label(410, 400, 520, 250, "خلايا بتنضّف", BLUE, ease((u - 0.5) / 0.8), 22);
  return s;
});
// 8: لو سبتها لوحدها، بتختفي في حوالي أسبوع لأسبوعين
shot(8, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.3, d - 0.4, 1, 14), k = (n - 1) / 13;
  s += G(320, 360, 0.55, clipD("M-500 -420 L500 -420 L500 420 L-500 420 Z", G(-338, -560, 1, neckBg())) + bruise(0, 0, 1, bruiseCol(k * 3), 1, t, 1 - 0.85 * k));
  s += R(64, 120, 512, 480, "none", 4, 14);
  s += cal(320, 790, "يوم " + ar(n), 1, 1.1);
  s += tag("أسبوع لأسبوعين", 320, 980, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});
// 9: عايزها تمشي أسرع؟ أول ٢٤ ساعة… تلج
shot(9, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = paper(), a = t * 200;
  s += circle(320, 380, 190, BONE, false, 4); for (var i = 0; i < 12; i++) { var aa = i / 12 * 6.283; s += line(320 + Math.cos(aa) * 160, 380 + Math.sin(aa) * 160, 320 + Math.cos(aa) * 178, 380 + Math.sin(aa) * 178, INK, 4); }
  s += G(320, 380, 1, line(0, 0, 0, -140, ORANGE, 8), a) + G(320, 380, 1, line(0, 0, 0, -90, INK, 10), a / 12) + circle(320, 380, 12, INK, false, 0);
  s += numBox("٢٤ ساعة", 320, 640, (u - 0.6) / 0.4, 30);
  var ik = pop((u - 1.4) / 0.4); if (ik > 0) s += G(320, 840 + 10 * Math.sin(t * 6), ik * 2.2, iceCube(0, 0, 1, 8 * Math.sin(t * 3))) + mist(320, 790, t, ik);
  return s;
});
// 10: تلج في فوطة على العلامة ١٠ دقايق، وكرر كذا مرة
shot(10, camMove([338, 560, 1.2], [338, 580, 1.3]), function (u, d, t) {
  var s = neckBg() + bruise(338, 560, 1, BCOL[0], 1, t), k = ease((u - 0.2) / 0.6);
  s += G(lerp(620, 350, k), lerp(760, 560, k) + 4 * Math.sin(t * 3), 1.15, towel(0, 0, 1, t, -12)) + mist(350, 500, t, k);
  var m = counter(u, 1.0, 3.0, 10, 0);
  s += numBox(ar(m) + " دقايق", 320, 860, (u - 0.8) / 0.4, 26);
  for (var i = 0; i < 3; i++) s += pbub(200 + i * 120, 980, (u - 3.0 - i * 0.3) / 0.3, circle(0, 0, 30, "#d9eef8", false, 2.4) + T("×" + ar(i + 1), 0, 10, 24, INK, 900));
  return s;
});
// 11: البرد بيقفّل الشعيرات، فالدم يقل والعلامة ما تكبرش
shot(11, camMove([320, 420, 1.3], [320, 410, 1.4]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4), s = skinSec(t, { burst: 1 - k * 0.9, pool: 0.6, wide: 1 - 0.55 * k, sp: 1 - 0.6 * k });
  s += '<rect x="-220" y="-300" width="1080" height="1300" fill="' + COLD + '" opacity="' + f(0.18 * k) + '"/>';
  s += arrows(t, 320, 160, 320, 300, 5, COLD, 260) + iceCube(320, 140 + 6 * Math.sin(t * 4), 1.3, 6);
  s += label(392, 360, 520, 230, "الشعيرات بتقفل", BLUE, ease((u - 1.2) / 0.8), 22) + tag("ما تكبرش", 320, 860, (u - 3.0) / 0.4, BLUE, 30);
  return s;
});
// 12: أوعى تحط التلج على الجلد على طول
shot(12, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper();
  s += card(30, 140, 280, 560, "#f8f2e4") + card(330, 140, 280, 560, "#f8f2e4");
  s += R(50, 520, 240, 160, EPI, 2.4, 6) + R(350, 520, 240, 160, EPI, 2.4, 6);
  s += iceCube(170, 470 + 4 * Math.sin(t * 5), 1.8, 0) + towel(470, 460, 1.0, t, 0);
  s += op(ease((u - 0.6) / 0.6), E(170, 530, 80, 16, "#ffffff", 0, ' opacity=".8"')) + crossMark(170, 300, 1.4, (u - 1.0) / 0.4) + check(470, 300, (u - 1.6) / 0.4);
  s += tag("بيحرق الجلد", 170, 780, (u - 1.4) / 0.4, ORANGE, 24) + tag("في فوطة", 470, 780, (u - 1.9) / 0.4, OLIVE, 24) + mist(470, 400, t, 1);
  return s;
});
// 13: بعد يومين، كمادات دافية
shot(13, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.1, 1.0, 1, 3);
  s += cal(180, 300, "يوم " + ar(n), 1, 1);
  var k = pop((u - 0.8) / 0.4);
  if (k > 0) s += G(400, 620, k, E(0, 40, 170, 40, "#c9c2b3", 2.6) + shape("M-170 40 L-140 160 C-100 190 100 190 140 160 L170 40 Z", "#e8e2d4", true, 2.6) + E(0, 40, 160, 32, "#f2b08a", 2.2) + towel(0, -20, 0.9, t, -6).replace(/#7fb6dd/g, "#e8902e").replace(/<g transform="translate\(-30 -64\)[\s\S]*$/, "")) + mist(400, 560, t, k, "#f3c6aa");
  s += tag("كمادات دافية", 320, 900, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 14: الدفا بيوسّع الأوعية، فالدم بيجري أكتر ويشيل بقايا الكدمة
shot(14, camMove([320, 420, 1.3], [320, 410, 1.4]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.2), s = skinSec(t, { pool: 0.65 - 0.4 * ease((u - 1.6) / (d - 1.8)), col: bruiseCol(1.5 + k), wide: 1 + 0.6 * k, sp: 1 + 1.6 * k });
  s += '<rect x="-220" y="-300" width="1080" height="1300" fill="' + WARM + '" opacity="' + f(0.12 * k) + '"/>';
  s += arrows(t, 320, 160, 320, 300, 5, WARM, 260) + mist(320, 220, t, k, "#f3c6aa");
  s += label(392, 360, 520, 230, "الأوعية بتوسع", ORANGE, ease((u - 0.8) / 0.8), 22) + tag("بيشيل بقايا الكدمة", 320, 860, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
// 15: بلاش حركة العملة والمشط ومعجون السنان
shot(15, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), b = 6 * Math.sin(t * 3);
  s += coin(320, 240 + b, 1.4) + comb(320, 520 - b, 1.3, -8) + paste(320, 790 + b, 1.2, 6);
  s += crossMark(320, 240, 1.7, (u - 0.6) / 0.3) + crossMark(320, 520, 1.7, (u - 1.2) / 0.3) + crossMark(320, 790, 1.7, (u - 1.9) / 0.3);
  s += tag("من النت", 320, 100, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 16: دي بتضغط على شعيرات مكسورة أصلًا، فالعلامة تكبر
shot(16, camMove([320, 400, 1.2], [320, 400, 1.35]), function (u, d, t) {
  var pr = ease((u - 0.3) / 0.6) * (0.8 + 0.2 * Math.sin(t * 12)), s = skinSec(t, { press: pr, burst: 1, more: ease((u - 1.0) / 1.0), pool: 0.5 + 0.5 * ease((u - 1.2) / 1.6) });
  s += G(320 + 30 * Math.sin(t * 6) * ease(u / 0.6), 250 + pr * 34, 1, G(0, 0, 1, R(-60, -20, 120, 40, "#d6a24a", 3, 20) + R(-50, -12, 100, 10, "#f2d08a", 0, 4)) + shape("M-20 -20 L-30 -180 L30 -180 L20 -20 Z", SKINB, false, 2.4));
  s += tag("بتكبر!", 320, 860, (u - 2.2) / 0.4, ORANGE, 34) + arrows(t, 150, 400, 80, 400, 2, BLOOD, 30) + arrows(t, 490, 400, 560, 400, 2, BLOOD, 30);
  return s;
});
// 17: الكونسيلر الأخضر بيلغي اللون الأحمر
shot(17, camMove([338, 560, 1.2], [338, 600, 1.25]), function (u, d, t) {
  var k = ease((u - 1.0) / 1.4), s = neckBg() + bruise(338, 560, 1, BCOL[0], 1, t, 1 - 0.75 * k);
  s += op(k, '<ellipse cx="338" cy="560" rx="70" ry="88" fill="#a9c48a" opacity=".35" filter="url(#soft)"/>');
  var sx = 338 + 50 * Math.sin(t * 6) * clamp(u - 0.9), sy = lerp(900, 560, ease((u - 0.2) / 0.7));
  if (u < d - 0.6) s += stick(sx + 40, sy - 70, 0.9, "#7fb06a", 30);
  // عجلة الألوان: الأحمر قصاد الأخضر
  var w = pop((u - 2.6) / 0.4);
  if (w > 0) { var g = card(-150, -110, 300, 220, "#f8f2e4") + circle(-60, 0, 46, BCOL[0], false, 2.4) + circle(60, 0, 46, "#7fb06a", false, 2.4) + T("+", 0, 14, 40, INK, 900); s += G(330, 880, w, g); }
  return s;
});
// 18: لو بقت بنفسجي، كونسيلر خوخي وفوقه لون بشرتك
shot(18, camMove([338, 560, 1.2], [338, 600, 1.25]), function (u, d, t) {
  var k1 = ease((u - 1.2) / 1.0), k2 = ease((u - 2.8) / 1.0), s = neckBg() + bruise(338, 560, 1, BCOL[1], 1, t, 1 - 0.5 * k1 - 0.45 * k2);
  s += op(k1 * (1 - k2 * 0.6), '<ellipse cx="338" cy="560" rx="70" ry="88" fill="#f2a98a" opacity=".45" filter="url(#soft)"/>') + op(k2, '<ellipse cx="338" cy="560" rx="80" ry="96" fill="#d99a78" opacity=".55" filter="url(#soft)"/>');
  var c = u < 2.6 ? "#f2a98a" : "#d99a78", sx = 338 + 40 * Math.sin(t * 6) * clamp(u - 1.0);
  if (u < d - 0.5) s += stick(sx + 40, 490, 0.9, c, 30);
  s += pbub(220, 880, (u - 1.0) / 0.4, circle(0, 0, 40, "#f2a98a", false, 2.6) + T("خوخي", 0, 80, 22, "#fff", 800)) + pbub(460, 880, (u - 2.6) / 0.4, circle(0, 0, 40, "#d99a78", false, 2.6) + T("لون بشرتك", 0, 80, 22, "#fff", 800));
  s += op(clamp((u - 2.6) / 0.3), arrow(280, 880, 400, 880, "#fff", 5, ease((u - 2.6) / 0.4)));
  return s;
});
// 19: قميص بياقة عالية أو كوفية، والشتا في صفك
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = '<rect x="-220" y="-300" width="1080" height="1500" fill="#cfdbe6"/>' + R(-220, 880, 1080, 400, "#f4f6f8", 2.4, 0);
  for (var i = 0; i < 6; i++) { var x = wrap(-t * 80 + i * 200, -200, 1000); s += R(x, 560, 90, 320, "#aebccb", 2, 4) + R(x + 20, 600, 20, 30, "#f2d08a", 1.4) + R(x + 52, 600, 20, 30, "#f2d08a", 1.4); }
  var bob = Math.abs(Math.sin(t * 5)) * 8;
  s += zizo(320, 900 - bob, 1.25, t, { smile: 1, hand: [40, -300] }) + scarfZ(320, 900 - bob, 1.25, t);
  s += snow(t, 40) + tag("ياقة عالية أو كوفية", 320, 200, (u - 0.6) / 0.4, ORANGE, 28) + tag("الشتا في صفك", 320, 320, (u - 2.4) / 0.4, BLUE, 28);
  return s;
});
// 20: لايك وتابعنا: كارت الصفحة والإيد بتدوس «متابعة»
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}
shot(20, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var pr = u > 1.2, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - 0.4) / 0.8) - ease((u - 1.5) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > 1.1 && u < 1.3 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - 1.2) / 0.4), 6, 170);
  s += pbub(150, 1000, (u - 1.8) / 0.4, heart(0, 0, 2.2 + 0.1 * Math.sin(t * 6), "#c8323a")) + tag("لايك وتابعنا", 380, 1000, (u - 1.8) / 0.4, ORANGE, 26);
  return s;
});
