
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
shot(1, camPush(320, 500, 1, 1.05), function (u, d, t) { return paper(); });
