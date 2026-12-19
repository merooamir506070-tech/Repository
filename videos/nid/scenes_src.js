// الرقم القومي: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمة مشتركة: شريط الـ14 خانة strip() فوق، وتحته مساحة الشرح (نتيجة، خريطة مصر، بيبيهات، ترس...).
// الرقم مثال متألف: ٢ ٩٥٠٦١٥ ٠١ ٠١٢٣ ٧  (مولود ١٥ يونيو ١٩٩٥، القاهرة، ذكر). الرقم الـ13 (قبل الأخير) هو النوع.
var DG = [2, 9, 5, 0, 6, 1, 5, 0, 1, 0, 1, 2, 3, 7];
var CEN = ORANGE, DAT = BLUE, GOV = OLIVE, SEQ = "#8a6bb0", CHK = "#c8323a", PINK = "#e07fa0", BOYC = "#4f86c6";
var YRC = "#3d6fa8", MOC = "#5a9bb8", DYC = "#2f5577";
var SY = 250, BW = 32, BH = 54;
function grpOf(i) { return i === 0 ? 0 : i <= 6 ? 1 : i <= 8 ? 2 : i <= 12 ? 3 : 4; }
function colOf(i) { return [CEN, DAT, GOV, SEQ, CHK][grpOf(i)]; }
function bx(i) { var g = grpOf(i), w = 14 * BW + 4 * 12 + 13 * 3; return 320 - w / 2 + i * (BW + 3) + g * 12 + BW / 2; }
// o.hl: الخانات المنوّرة (الباقي باهت)، o.col: تلوين المجموعات، o.dig: {i: رقم بديل}، o.glow: خانة بتنبض، o.fly: {i: [dx, dy, scale]}
function strip(t, o) {
  o = o || {}; var s = "", y = o.y || SY;
  s += R(bx(0) - BW / 2 - 18 + 6, y - BH / 2 - 16 + 7, bx(13) - bx(0) + BW + 36, BH + 32, INK, 0, 14) + R(bx(0) - BW / 2 - 18, y - BH / 2 - 16, bx(13) - bx(0) + BW + 36, BH + 32, "#f8f2e4", 2.6, 14);
  for (var i = 0; i < 14; i++) {
    var on = !o.hl || o.hl.indexOf(i) >= 0, c = o.col ? colOf(i) : INK, x = bx(i), dg = o.dig && o.dig[i] != null ? o.dig[i] : DG[i];
    var gl = o.glow === i ? 0.5 + 0.5 * Math.sin(t * 7) : 0, sc = 1 + (o.glow === i ? 0.08 * gl : 0);
    var box = R(-BW / 2, -BH / 2, BW, BH, on ? (o.col ? mixC(c, 0.16) : "#fff") : "#e9e2d0", on ? 2.4 : 1.4, 6) + T(ar(dg), 0, 13, 34, on ? (o.col ? c : INK) : "#b9b09c", 900);
    if (gl > 0) box = R2(-BW / 2 - 6, -BH / 2 - 6, BW + 12, BH + 12, "none", 0, 9, ' stroke="' + c + '" stroke-width="' + f(2 + 3 * gl) + '" opacity="' + f(0.4 + 0.6 * gl) + '"') + box;
    s += G(x, y, sc, box);
  }
  return s;
}
function R2(x, y, w, h, fill, sw, rx, ex) { return R(x, y, w, h, fill, sw, rx, ex).replace(' stroke="' + INK + '" stroke-width="0"', ''); }
function mixC(c, k) { var a = parseInt(c.slice(1), 16), r = a >> 16, g = (a >> 8) & 255, b = a & 255; r = Math.round(r * k + 255 * (1 - k)); g = Math.round(g * k + 255 * (1 - k)); b = Math.round(b * k + 255 * (1 - k)); return "rgb(" + r + "," + g + "," + b + ")"; }
// قوس فوق/تحت مجموعة خانات
function brace(i0, i1, y, col, k, text, below) {
  k = clamp(k); if (k <= 0) return ""; var x0 = bx(i0) - BW / 2, x1 = bx(i1) + BW / 2, d = below ? 1 : -1, yy = y + d * (BH / 2 + 26);
  var s = '<path d="M' + f(x0) + ' ' + f(yy - d * 10) + ' L' + f(x0) + ' ' + f(yy) + ' L' + f(x1) + ' ' + f(yy) + ' L' + f(x1) + ' ' + f(yy - d * 10) + '" stroke="' + col + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
  if (text) s += tag(text, (x0 + x1) / 2, yy + d * 40, k, col, 24);
  return op(k, s);
}
// ── البطاقة (شبه البطاقة الحقيقية، ببيانات متألفة) ──
function idCard(x, y, s, t, o) {
  o = o || {}; var g = "", CLP = "M-258 -175 L258 -175 Q280 -175 280 -153 L280 153 Q280 175 258 175 L-258 175 Q-280 175 -280 153 L-280 -153 Q-280 -175 -258 -175 Z";
  g += R(-274, -168, 560, 350, INK, 0, 22) + R(-280, -175, 560, 350, "#eef1ea", 2.8, 22);
  // خلفية: ألوان باهتة وخطوط متموجة (جيوشيه) وهرم باهت
  var bg = '<rect x="-280" y="-175" width="560" height="350" fill="#eaf0e6"/><path d="M-280 -175 L280 -175 L280 -40 C120 -90 -60 20 -280 -60 Z" fill="#dce9ef" opacity=".9"/><path d="M-280 80 C-80 30 120 130 280 60 L280 175 L-280 175 Z" fill="#f1e2e6" opacity=".9"/>';
  for (var i = 0; i < 14; i++) { var yy = -160 + i * 24, d = "M-280 " + yy; for (var xx = -280; xx <= 280; xx += 20) d += " L" + xx + " " + f(yy + Math.sin(xx / 34 + i * 0.7) * 7); bg += '<path d="' + d + '" stroke="' + (["#b9cfc0", "#c9b6cf", "#aec6d8"][i % 3]) + '" stroke-width="1" fill="none" opacity=".7"/>'; }
  bg += '<path d="M-20 60 L60 -60 L140 60 Z M90 60 L150 -30 L210 60 Z" fill="#d6dccb" opacity=".55"/>';
  for (var c = 0; c < 4; c++) bg += '<circle cx="-40" cy="20" r="' + (40 + c * 22) + '" fill="none" stroke="#c7d6cc" stroke-width="1.2" opacity=".7"/>';
  g += clipD(CLP, bg);
  // العنوان فوق
  g += T("جمهورية مصر العربية", 262, -138, 22, "#2f4a3a", 900, "start") + T("بطاقة تحقيق الشخصية", 262, -108, 20, "#2f4a3a", 800, "start");
  // الصورة وتحتها صورة صغيرة باهتة
  g += R(-262, -150, 128, 158, "#f4efe0", 2.2, 6) + circle(-198, -88, 32, "#c9a184", false, 1.8) + '<path d="M-232 -110 C-226 -134 -170 -134 -164 -108 C-176 -120 -220 -120 -232 -110 Z" fill="' + HAIRC + '"/>' + shape("M-254 8 C-250 -32 -146 -32 -142 8 Z", "#4f6f8f", false, 1.8);
  g += op(0.35, R(-262, 24, 50, 62, "#e8e2d4", 1, 4) + circle(-237, 46, 12, "#b9a08a", false, 1) + shape("M-258 86 C-256 66 -218 66 -216 86 Z", "#8aa0b4", false, 1));
  g += T("FA1234567", -198, 112, 15, "#5a5a5a", 700);
  // الاسم والعنوان (متألفين)
  g += T("أحمد", 262, -58, 32, INK, 900, "start") + T("محمد علي حسن", 262, -20, 28, INK, 900, "start");
  g += T("١٢ شارع النيل", 262, 22, 20, "#3a3a3a", 700, "start") + T("الدقي - الجيزة", 262, 50, 20, "#3a3a3a", 700, "start");
  // الرقم القومي تحت
  var nx0 = -122, sp = 27;
  for (var j = 0; j < 14; j++) {
    var gl = o.wave != null ? clamp(1 - Math.abs(o.wave - j) / 1.6) : 0, hl = o.hl && o.hl.indexOf(j) >= 0, cx = nx0 + j * sp + 13;
    g += T(ar(DG[j]), cx, 140, 34, gl > 0 ? mixCol(INK, ORANGE, gl) : hl ? ORANGE : INK, 900);
    if (gl > 0) g += '<circle cx="' + f(cx) + '" cy="128" r="' + f(20 * gl) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" opacity="' + f(gl) + '"/>';
  }
  return G(x, y, s, g, o.rot || 0);
}
function mixCol(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "rgb(" + r + "," + g + "," + bl + ")"; }
// صفحة نتيجة: فوق شريط ملوّن، ورقم كبير، وتحت كلام
function calN(x, y, s, top, big, bot, col, k, flipK) {
  k = pop(k); if (k <= 0) return ""; var g = R(-110 + 6, -120 + 7, 220, 250, INK, 0, 14) + R(-110, -120, 220, 250, "#fff", 2.6, 14) + R(-110, -120, 220, 60, col || ORANGE, 2.6, 14) + R(-110, -80, 220, 20, col || ORANGE, 0, 0);
  g += circle(-60, -122, 8, PUTTY, false, 2) + circle(60, -122, 8, PUTTY, false, 2) + T(top, 0, -78, 28, "#fff", 900) + T(big, 0, 50, big.length > 3 ? 62 : 84, INK, 900) + T(bot, 0, 106, 24, GREY, 800);
  if (flipK) g += op(flipK, '<path d="M-110 -60 L110 -60 L110 ' + f(-60 + 180 * (1 - flipK)) + ' L-110 ' + f(-60 + 190 * (1 - flipK)) + ' Z" fill="#f4efe0" stroke="' + INK + '" stroke-width="2"/>');
  return G(x, y, k * s, g);
}
// ── خريطة مصر (خط الطول والعرض ← x, y) ──
var MK = 36, MX0 = 25, MY0 = 31.7;
function mp(lon, lat, ox, oy) { return [ox + (lon - MX0) * MK, oy + (MY0 - lat) * MK]; }
var EGY = [[25, 31.6], [27.2, 31.3], [29.0, 30.9], [29.9, 31.25], [30.6, 31.5], [31.4, 31.55], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.25, 27.75], [33.3, 28.6], [32.6, 29.95], [32.4, 29.6], [32.9, 28.5], [33.8, 27.1], [34.6, 25.7], [35.6, 23.9], [36.9, 22], [25, 22]];
var NILE = [[31.85, 31.5], [31.2, 30.1], [31.25, 29.0], [30.8, 28.1], [31.2, 27.2], [31.7, 26.6], [32.7, 26.1], [32.65, 25.7], [32.9, 24.1], [32.4, 23.2], [31.4, 22.0]];
function egyptMap(ox, oy, t, k) {
  if (k <= 0) return ""; var d = "M" + EGY.map(function (p) { var q = mp(p[0], p[1], ox, oy); return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z";
  var s = '<rect x="' + f(ox - 40) + '" y="' + f(oy - 60) + '" width="520" height="70" fill="' + WATERC + '" opacity=".55"/>';
  s += '<path d="' + d + '" fill="#e8d3a2" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
  var n = NILE.map(function (p) { return mp(p[0], p[1], ox, oy); });
  s += '<path d="' + smooth(n) + '" stroke="' + WATERC + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="' + smooth(n) + '" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".4"/>';
  var dl = mp(31.2, 30.1, ox, oy); s += '<path d="M' + f(dl[0]) + ' ' + f(dl[1]) + ' L' + f(mp(29.95, 31.25, ox, oy)[0]) + ' ' + f(mp(29.95, 31.25, ox, oy)[1]) + ' M' + f(dl[0]) + ' ' + f(dl[1]) + ' L' + f(mp(31.85, 31.5, ox, oy)[0]) + ' ' + f(mp(31.85, 31.5, ox, oy)[1]) + '" stroke="' + WATERC + '" stroke-width="4" fill="none"/>';
  s += T("البحر المتوسط", ox + 200, oy - 22, 20, BLUE, 800) + T("البحر الأحمر", mp(36.2, 25.5, ox, oy)[0], mp(36.2, 25.5, ox, oy)[1], 18, BLUE, 800, "middle");
  return G(320, oy + 170, pop(k), G(-320, -(oy + 170), 1, s));
}
var WATERC = "#8fc3dc";
function pin(x, y, k, col, txt, code, side, ly) {
  ly = ly || 0;
  k = pop(k); if (k <= 0) return ""; var g = shape("M0 0 C-6 -10 -16 -18 -16 -30 A16 16 0 0 1 16 -30 C16 -18 6 -10 0 0 Z", col, false, 2.2) + circle(0, -30, 6, "#fff", false, 1.6);
  var lx = side * 110; g += line(side * 10, -30, lx - side * 62, -30 + ly, INK, 1.6) + G(lx, -30 + ly, 1, card(-62, -36, 124, 72) + T(txt, 0, -6, 22, INK, 900) + T(code, 0, 26, 26, col, 900));
  return G(x, y - 30 * (1 - k), k, g);
}
// ── أيقونات ──
function plane(x, y, s, rot) { return G(x, y, s, shape("M-40 0 C-40 -6 30 -6 40 0 C30 6 -40 6 -40 0 Z M-4 -2 L-20 -34 L-10 -34 L16 -2 Z M-4 2 L-20 34 L-10 34 L16 2 Z M-36 -2 L-44 -16 L-38 -16 L-28 -2 Z", "#f4f4f0", false, 2), rot); }
function babyB(x, y, s, t, col, k) {
  k = pop(k); if (k <= 0) return ""; var g = '<path d="M-26 0 C-30 40 -16 62 0 62 C16 62 30 40 26 0 Z" fill="' + (col || "#f4efe0") + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += circle(0, -4, 24, SKINB, false, 2.4) + '<path d="M-16 -18 C-8 -30 10 -30 18 -16" stroke="' + INK + '" stroke-width="2" fill="none"/>' + circle(-8, -4, 2.2, INK, false, 0) + circle(8, -4, 2.2, INK, false, 0) + '<path d="M-5 8 q5 4 10 0" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  return G(x, y + Math.sin(t * 3 + x) * 3, k * s, g);
}
function kid(x, y, s, girl, k, t) {
  k = pop(k); if (k <= 0) return ""; var c = girl ? PINK : BOYC, g = "";
  if (girl) g += shape("M-30 -6 C-36 40 -40 70 -44 90 L44 90 C40 70 36 40 30 -6 Z", c, true, 2.6) + '<path d="M-30 -80 C-50 -70 -50 -30 -40 -10 M30 -80 C50 -70 50 -30 40 -10" stroke="' + HAIRC + '" stroke-width="12" stroke-linecap="round" fill="none"/>';
  else g += R(-30, -8, 60, 70, c, 2.6, 10) + R(-26, 60, 22, 34, PANTS, 2.2, 4) + R(4, 60, 22, 34, PANTS, 2.2, 4);
  g += circle(0, -50, 34, SKINB, false, 2.6) + '<path d="M-34 -56 C-30 -90 30 -90 34 -56 C20 -70 -20 -70 -34 -56 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>' + circle(-11, -48, 3, INK, false, 0) + circle(11, -48, 3, INK, false, 0) + '<path d="M-9 -34 q9 7 18 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  if (girl) g += G(28, -78, 1, shape("M0 0 L-14 -10 L-14 10 Z M0 0 L14 -10 L14 10 Z", ORANGE, false, 1.6));
  return G(x, y + Math.sin((t || 0) * 4 + x) * 3, k * s, g);
}
function pencil(x, y, s, rot) { return G(x, y, s, R(-8, -120, 16, 100, "#f2c14e", 2.2, 2) + R(-8, -134, 16, 16, "#e08a9a", 2.2, 3) + shape("M-8 -20 L8 -20 L0 0 Z", "#e9d2a8", false, 2) + shape("M-3 -8 L3 -8 L0 0 Z", INK, false, 0), rot); }
function stamp(x, y, k, txt, col) { k = clamp(k); if (k <= 0) return ""; var sc = lerp(2.2, 1, ease(k)); return op(Math.min(1, k * 2), G(x, y, sc, R2(-150, -50, 300, 100, "none", 0, 12, ' stroke="' + col + '" stroke-width="7"') + R2(-138, -38, 276, 76, "none", 0, 8, ' stroke="' + col + '" stroke-width="2.5"') + T(txt, 0, 22, 58, col, 900), -12)); }
function monitor(x, y, s, inner) { return G(x, y, s, R(-120, -90, 240, 160, "#3a3f4a", 2.6, 12) + R(-108, -78, 216, 136, "#eef3f6", 2, 6) + inner + R(-14, 70, 28, 30, "#3a3f4a", 2.2, 2) + R(-60, 98, 120, 14, "#3a3f4a", 2.2, 6)); }
function gearOut(x, y, t, k) { return op(k, gearS(x, y, 64, t, 1.2, PUTTY, 10) + circle(x, y, 22, BONE, false, 2.4)); }

// ════════════════ المشاهد ════════════════
// 0: الأربعتاشر رقم اللي على بطاقتك… تفتكر اترصّوا كده عشوائي؟
shot(0, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var s = paper(), pull = ease((u - 0.2) / 1.0);
  // المحفظة
  s += R(110, 640, 420, 300, "#7a4a2a", 3, 26) + '<rect x="110" y="640" width="420" height="300" rx="26" fill="url(#hatch)" opacity=".3"/>';
  s += idCard(320, lerp(780, 470, pull), 0.82, t, { wave: u > 1.4 ? ((u - 1.4) * 6) % 18 - 2 : -9, rot: lerp(-6, 0, pull) });
  s += R(110, 760, 420, 180, "#8a5a36", 3, 20) + '<path d="M130 790 H510" stroke="#5e3a20" stroke-width="2.4" stroke-dasharray="10 8"/>';
  // إيد ماسكة البطاقة
  if (pull > 0.05) s += G(470, lerp(860, 560, pull), 1, shape("M-10 -40 C-30 -40 -40 -20 -36 0 L-30 60 L30 60 L34 0 C36 -20 20 -44 -10 -40 Z", SKINB, false, 2.4) + shape("M-34 -14 C-50 -18 -56 -4 -46 4 L-30 8 Z", SKINB, false, 2.2));
  s += tag("١٤ رقم", 160, 200, (u - 1.2) / 0.4, INK, 30) + qMark(500, 230, (u - 2.6) / 0.4, t, 0.8) + tag("عشوائي؟", 330, 990, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 1: إزاي موظف البنك يعرف سنك ومحافظتك من غير ما يسألك؟
shot(1, camMove([320, 560, 0.95], [330, 540, 1.02]), function (u, d, t) {
  var s = paper(), FL = 900;
  s += R(-200, FL, 1100, 300, "#cdbf9f", 0) + line(-200, FL, 900, FL, INK, 3);
  // الموظف ورا الشباك
  s += person(600, FL - 220, 2.3, POSE.STAND, { who: "fikri", flip: 1 });
  s += R(330, 660, 330, 240, "#b9a07a", 3, 4) + '<rect x="330" y="660" width="330" height="240" fill="url(#hatch)" opacity=".35"/>' + R(320, 645, 350, 22, "#8a7050", 2.6, 4);
  s += monitor(395, 545, 0.95, T("السن", 90, -36, 24, GREY, 800, "start") + T(u > 1.6 ? "٣٠ سنة" : "…", -10, -36, 26, ORANGE, 900, "start") + T("المحافظة", 90, 14, 24, GREY, 800, "start") + T(u > 2.4 ? "القاهرة" : "…", -20, 14, 26, ORANGE, 900, "start"));
  // البطاقة على الرخامة
  s += idCard(560, 630, 0.22, t, { rot: -8 });
  // زيزو قدام الشباك
  s += person(150, FL - 220, 2.3, POSE.STAND, { who: "zizo" });
  s += pbub(180, 330, (u - 0.6) / 0.4, card(-80, -50, 160, 100) + T("ولا كلمة!", 0, 12, 28, ORANGE, 900));
  s += qMark(520, 300, (u - 0.2) / 0.4, t, 0.7);
  return s;
});
// 2: الرقم القومي بطاقة تعريف كاملة… بس متشفّرة
shot(2, camMove([320, 520, 1.0], [320, 510, 1.02]), function (u, d, t) {
  var s = paper(), z = ease(u / 0.8), lk = ease((u - 1.6) / 0.6);
  s += idCard(320, 540, lerp(0.5, 0.92, z), t, { hl: u > 0.8 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] : null });
  // قفل بيتفتح
  s += G(320, 230, 1, R(-46, -10, 92, 76, "#d9a43a", 3, 10) + '<rect x="-46" y="-10" width="92" height="76" rx="10" fill="url(#hatch)" opacity=".3"/>' + circle(0, 22, 9, INK, false, 0) + R(-3, 22, 6, 22, INK, 0) + '<path d="M-28 -10 L-28 -34 A28 28 0 0 1 28 -34 L28 ' + f(-10 - 26 * lk) + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" transform="translate(0 ' + f(-14 * lk) + ')"/>');
  s += tag("بطاقة تعريف كاملة", 320, 820, (u - 0.6) / 0.4, BLUE, 28) + tag("متشفّرة", 320, 920, (u - 1.8) / 0.4, ORANGE, 28);
  for (var i = 0; i < 5; i++) { var p = wrap(t * 0.5 + i / 5, 0, 1); s += op(lk * (1 - p), T(["؟", "٢", "٩", "؟", "٥"][i], 200 + i * 60, 300 - p * 120, 26, GREY, 900)); }
  return s;
});
// 3: أول رقم من الشمال = القرن
shot(3, camMove([320, 420, 1.0], [220, 360, 1.25]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [0], glow: 0 });
  s += ring(bx(0), SY, 46, t, ease((u - 0.4) / 0.6)) + arrow(bx(0) + 70, SY + 140, bx(0) + 10, SY + 50, ORANGE, 6, ease((u - 0.3) / 0.4));
  s += tag("من الشمال", bx(0) + 130, SY + 170, (u - 0.5) / 0.4, INK, 24) + tag("أنهي قرن؟", 220, 520, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});
// 4: لو ٢ = من ١٩٠٠ لـ١٩٩٩
shot(4, camMove([320, 520, 1.0], [320, 540, 1.02]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [0], glow: 0 }), y = counter(u, 1.4, 6.0, 1900, 1999);
  s += arrow(bx(0), SY + 50, 200, 470, ORANGE, 6, ease((u - 0.3) / 0.5));
  s += calN(320, 640, 1.2, "القرن العشرين", ar(y), "٢ = ١٩٠٠ ← ١٩٩٩", ORANGE, (u - 0.5) / 0.4, u > 1.4 && u < 6 ? (t * 6) % 1 : 0);
  s += pbub(bx(0), SY, (u - 0.2) / 0.3, numBox("٢", 0, -90, 1, 30));
  return s;
});
// 5: لو ٣ = من ٢٠٠٠ وطالع
shot(5, camMove([320, 540, 1.02], [320, 540, 1.04]), function (u, d, t) {
  var fl = u > 0.5 ? 3 : 2, s = paper() + strip(t, { hl: [0], glow: 0, dig: { 0: fl } }), y = counter(u, 0.8, 2.4, 2000, 2026);
  s += arrow(bx(0), SY + 50, 200, 470, BLUE, 6, 1);
  s += calN(320, 640, 1.2, "من سنة ٢٠٠٠", ar(y), "٣ = ٢٠٠٠ وطالع", BLUE, 1, u > 0.8 && u < 2.4 ? (t * 6) % 1 : 0);
  s += numBox(ar(fl), bx(0), SY - 90, pop((u - 0.5) / 0.3) || 1, 30);
  s += sparkle(bx(0), SY, t, ease((u - 0.5) / 0.3) * (1 - ease((u - 1.6) / 0.5)), 5, 50);
  return s;
});
// 6: الستة أرقام اللي بعده = تاريخ ميلادك
shot(6, camMove([320, 440, 1.0], [320, 430, 1.04]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [1, 2, 3, 4, 5, 6], col: u > 0.6 });
  var pl = 0.5 + 0.5 * Math.sin(t * 5);
  s += op(ease((u - 0.3) / 0.4), R2(bx(1) - BW / 2 - 8, SY - BH / 2 - 8, bx(6) - bx(1) + BW + 16, BH + 16, "none", 0, 10, ' stroke="' + DAT + '" stroke-width="' + f(3 + 2 * pl) + '"'));
  s += brace(1, 6, SY, DAT, ease((u - 0.6) / 0.5), "تاريخ ميلادك", true);
  s += pbub(330, 640, (u - 1.2) / 0.4, G(0, 0, 1, '<path d="M-80 60 L-80 -10 L80 -10 L80 60 Z" fill="#f2d7a8" stroke="' + INK + '" stroke-width="2.6"/><path d="M-80 10 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0" stroke="' + PINK + '" stroke-width="5" fill="none"/>' + R(-6, -50, 12, 40, "#9fc6e8", 2) + '<path d="M0 -50 C-8 -60 -2 -70 0 -76 C2 -70 8 -60 0 -50 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6" transform="rotate(' + f(Math.sin(t * 10) * 6) + ' 0 -50)"/>'));
  return s;
});
// 7: أول رقمين السنة، وبعدهم الشهر، وبعدهم اليوم
shot(7, camMove([320, 430, 1.04], [320, 440, 1.04]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [1, 2, 3, 4, 5, 6] }), ks = [ease((u - 0.2) / 0.4), ease((u - 1.1) / 0.4), ease((u - 2.0) / 0.4)];
  var gs = [[1, 2, YRC, "السنة"], [3, 4, MOC, "الشهر"], [5, 6, DYC, "اليوم"]];
  for (var g = 0; g < 3; g++) {
    var a = gs[g], k = ks[g]; if (k <= 0) continue;
    s += op(k, R2(bx(a[0]) - BW / 2 - 4, SY - BH / 2 - 4, bx(a[1]) - bx(a[0]) + BW + 8, BH + 8, "none", 0, 8, ' stroke="' + a[2] + '" stroke-width="5"'));
    s += brace(a[0], a[1], SY, a[2], k, a[3], g !== 1);
  }
  return s;
});
// 8: ٢ ٩٥٠٦١٥ ← ١٥ يونيو ١٩٩٥
shot(8, camMove([320, 480, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [0, 1, 2, 3, 4, 5, 6], col: true }), rd = (u - 0.3) / 0.45;
  for (var i = 0; i <= 6; i++) { var k = ease(rd - i * 1.0 + 1); if (k > 0 && k < 1) s += ring(bx(i), SY, 30, t, k) ; }
  var fly = ease((u - 4.2) / 0.9);
  var tgt = { 1: [255, 770], 2: [285, 770], 3: [300, 690], 4: [330, 690], 5: [300, 610], 6: [330, 610] };
  for (var j = 1; j <= 6; j++) { if (fly <= 0 || fly >= 1) break; var a = [bx(j), SY], b = tgt[j]; s += T(ar(DG[j]), lerp(a[0], b[0], fly), lerp(a[1], b[1], fly) - Math.sin(fly * 3.14) * 80 + 14, 40, colOf(j), 900); }
  s += calN(320, 650, 1.35, "يونيو", "١٥", "سنة ١٩٩٥", DAT, (u - 5.0) / 0.4);
  s += sparkle(320, 650, t, ease((u - 5.3) / 0.4), 6, 190);
  return s;
});
// 9: رقمين للمحافظة
shot(9, camMove([320, 460, 1.0], [320, 540, 0.98]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [7, 8], col: true, glow: 7 });
  s += brace(7, 8, SY, GOV, ease((u - 0.2) / 0.4), "المحافظة", false);
  s += egyptMap(110, 430, t, (u - 0.7) / 0.5);
  return s;
});
// 10: القاهرة ٠١، إسكندرية ٠٢، الجيزة ٢١
shot(10, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [7, 8], col: true }) + egyptMap(110, 430, t, 1);
  var c = mp(31.24, 30.05, 110, 430), a = mp(29.92, 31.2, 110, 430), g = mp(31.0, 29.95, 110, 430);
  s += pin(c[0], c[1], (u - 0.2) / 0.35, ORANGE, "القاهرة", "٠١", 1);
  s += pin(a[0], a[1], (u - 1.1) / 0.35, BLUE, "إسكندرية", "٠٢", -1);
  s += pin(g[0], g[1], (u - 2.1) / 0.35, GOV, "الجيزة", "٢١", -1, 110);
  return s;
});
// 11: لو اتولدت برا مصر = ٨٨
shot(11, camMove([320, 600, 1.0], [320, 620, 0.95]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [7, 8], col: true, dig: u > 1.5 ? { 7: 8, 8: 8 } : null, glow: u > 1.5 ? 8 : -1 });
  var gk = ease(u / 0.6);
  s += op(1 - gk, egyptMap(110, 430, t, 1));
  s += op(gk, globe(320, 640, 190, t));
  var a = t * 1.4; s += op(gk, plane(320 + Math.cos(a) * 250, 640 + Math.sin(a) * 120, 1.1, a * 57.3 + 90));
  s += numBox("٨٨", 320, 930, (u - 1.4) / 0.4, 40) + tag("برا مصر", 320, 400, (u - 0.6) / 0.4, BLUE, 28);
  return s;
});
// 12: أربع أرقام = ترتيبك وسط مواليد نفس اليوم ونفس المحافظة
shot(12, camMove([320, 460, 1.0], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [9, 10, 11, 12], col: true });
  s += brace(9, 12, SY, SEQ, ease((u - 0.2) / 0.4), "الترتيب", false);
  s += R(60, 470, 520, 420, "#f8f2e4", 2.6, 16) + T("مواليد ١٥ يونيو ١٩٩٥ • القاهرة", 320, 515, 22, GREY, 800);
  for (var i = 0; i < 8; i++) { var x = 120 + (i % 4) * 133, y = 600 + Math.floor(i / 4) * 160; s += babyB(x, y, 0.95, t, i === 7 ? "#f2e1a8" : "#f4efe0", (u - 0.8 - i * 0.28) / 0.3) + pbub(x, y + 90, (u - 0.9 - i * 0.28) / 0.3, T(ar(i + 1), 0, 10, 28, i === 7 ? ORANGE : INK, 900)); }
  s += tag("إنت رقم ١٢٣", 320, 950, (u - 3.6) / 0.4, ORANGE, 26);
  return s;
});
// 13: الرقم ده بيقول إنت ولد ولا بنت (الرقم الـ13، قبل الأخير)
shot(13, camMove([320, 420, 1.0], [430, 340, 1.4]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [12], col: true, glow: 12 });
  s += ring(bx(12), SY, 44, t, ease((u - 0.8) / 0.6)) + tag("السر هنا", bx(12) - 40, SY + 140, (u - 0.5) / 0.4, ORANGE, 26);
  s += pbub(bx(12) - 40, SY + 250, (u - 2.4) / 0.4, kid(-60, 0, 0.6, false, 1, t) + T("ولا", 0, 10, 26, GREY, 800) + kid(60, 0, 0.6, true, 1, t));
  return s;
});
// 14: فردي = ذكر، زوجي = أنثى
shot(14, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var odd = u < 1.25, dd = odd ? 3 : 4, s = paper() + strip(t, { hl: [12], col: true, dig: { 12: dd }, glow: 12 });
  s += numBox(ar(dd), 320, 420, 1, 34) + T(odd ? "فردي" : "زوجي", 320, 500, 32, odd ? BOYC : PINK, 900);
  s += op(odd ? 1 : 0.25, kid(190, 760, 1.4, false, (u - 0.1) / 0.35, t)) + op(odd ? 0.25 : 1, kid(450, 760, 1.4, true, (u - 1.25) / 0.35, t));
  s += tag("ذكر", 190, 950, (u - 0.3) / 0.3, BOYC, 30) + tag("أنثى", 450, 950, (u - 1.4) / 0.3, PINK, 30);
  s += arrow(320, 530, odd ? 220 : 420, 600, odd ? BOYC : PINK, 6, 1);
  return s;
});
// 15: آخر رقم = أذكى رقم
shot(15, camMove([320, 420, 1.0], [470, 340, 1.4]), function (u, d, t) {
  var s = paper() + strip(t, { hl: [13], col: true, glow: 13 });
  for (var i = 0; i < 4; i++) { var a = t * 2 + i * 1.57; s += star(bx(13) + Math.cos(a) * 56, SY + Math.sin(a) * 56, 10, "#f2c14e", a * 40); }
  s += tag("أذكى رقم", bx(13) - 60, SY + 140, (u - 1.2) / 0.4, CHK, 26);
  return s;
});
// 16: بيتحسب بمعادلة من التلاتاشر رقم اللي قبله
shot(16, camMove([320, 500, 0.98], [320, 520, 1.0]), function (u, d, t) {
  var s = paper() + strip(t, { col: true }), gx = 320, gy = 620, k = ease((u - 0.6) / 0.6);
  s += crossMark(bx(13), SY - 80, 0.5, (u - 0.1) / 0.3) + tag("مش عنك", bx(13) - 30, SY - 80 + 0, 0, CHK, 20);
  for (var i = 0; i < 13; i++) { var p = wrap(t * 0.8 + i * 0.13, 0, 1), x0 = bx(i), y0 = SY + BH / 2 + 4; s += op(k * 0.6, line(x0, y0, gx, gy - 70, colOf(i), 2)); s += op(k * (1 - p), circle(lerp(x0, gx, p), lerp(y0, gy - 70, p), 5, colOf(i), false, 1)); }
  s += gearOut(gx, gy, t, k) + T("معادلة", gx, gy + 110, 28, INK, 900);
  var ok = ease((u - 2.6) / 0.6);
  s += op(ok, arrow(gx + 70, gy, 520, 860, CHK, 6, ok)) + pbub(540, 900, (u - 3.0) / 0.4, R(-40, -50, 80, 100, mixC(CHK, 0.16), 3, 10) + T("٧", 0, 22, 60, CHK, 900));
  return s;
});
// 17: لو حد غلط وهو بيكتب رقمك، أو غيّر رقم واحد بس
shot(17, camMove([320, 440, 1.0], [300, 380, 1.18]), function (u, d, t) {
  var ch = u > 2.4, s = paper() + strip(t, { col: true, dig: ch ? { 5: 8 } : null, glow: ch ? 5 : -1 });
  var pk = ease((u - 1.4) / 0.6), px = bx(5) + 40, py = SY + 30;
  s += op(pk, pencil(px + 30 * (1 - pk) + (u > 2.0 && u < 2.6 ? Math.sin(t * 40) * 6 : 0), py, 1.2, 30));
  if (ch) s += tag("١ ← ٨", bx(5), SY - 100, (u - 2.4) / 0.3, ORANGE, 26);
  s += tag("رقم واحد بس", 320, 560, (u - 2.8) / 0.4, ORANGE, 28);
  s += pbub(320, 760, (u - 0.3) / 0.4, card(-180, -80, 360, 160) + T("كتب رقمك غلط", 0, 12, 30, INK, 800));
  return s;
});
// 18: السيستم بيعيد الحساب، والنتيجة مش زي الرقم الأخير
shot(18, camMove([320, 520, 0.98], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + strip(t, { col: true, dig: { 5: 8 } }), gx = 230, gy = 620;
  for (var i = 0; i < 13; i++) { var p = wrap(t * 0.8 + i * 0.13, 0, 1), x0 = bx(i), y0 = SY + BH / 2 + 4; s += op(0.5, line(x0, y0, gx, gy - 70, colOf(i), 2)) + op(1 - p, circle(lerp(x0, gx, p), lerp(y0, gy - 70, p), 5, colOf(i), false, 1)); }
  s += gearOut(gx, gy, t, 1);
  var r = ease((u - 1.0) / 0.5);
  s += pbub(gx, gy + 190, r, R(-44, -54, 88, 108, "#fff", 3, 10) + T("٤", 0, 24, 64, INK, 900)) + T("الحساب", gx, gy + 280, 22, GREY, 800);
  s += op(ease((u - 0.4) / 0.4), line(bx(13), SY + BH / 2 + 4, 460, gy + 130, CHK, 2.4, ' stroke-dasharray="6 6"'));
  s += pbub(460, gy + 190, ease((u - 0.4) / 0.4), R(-44, -54, 88, 108, mixC(CHK, 0.16), 3, 10) + T("٧", 0, 24, 64, CHK, 900)) + T("آخر رقم", 460, gy + 280, 22, GREY, 800);
  s += pbub(345, gy + 190, (u - 1.8) / 0.4, circle(0, 0, 34, "#fff", false, 3) + T("≠", 0, 18, 52, ORANGE, 900));
  return s;
});
// 19: فيعرف في ثانية إن الرقم غلط أو متزوّر
shot(19, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = paper(), sh = u > 0.5 && u < 0.8 ? Math.sin(t * 60) * 6 : 0;
  s += G(sh, 0, 1, idCard(320, 520, 0.92, t, { hl: [5] }));
  s += stamp(320, 520, (u - 0.3) / 0.35, "مرفوض", CHK);
  s += tag("في ثانية", 320, 830, (u - 1.0) / 0.4, ORANGE, 30);
  s += clockC(320, 250, 60, (t * 0.5) % 1, t, ORANGE);
  return s;
});
// 20: الرقم ده مش بتاخده لما تطلّع البطاقة وإنت عندك ١٦ سنة
shot(20, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), FL = 930;
  s += R(-200, FL, 1100, 300, "#cdbf9f", 0) + line(-200, FL, 900, FL, INK, 3);
  s += person(200, FL - 215, 2.25, lerpPose(POSE.STAND, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 84, fa2: 92, hd: 0 }, ease((u - 0.3) / 0.5)), { who: "zizo" });
  var w = jw(200, FL - 215, 2.25, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 84, fa2: 92, hd: 0 }, "W1");
  s += op(ease((u - 0.6) / 0.4), idCard(w[0] + 30, w[1] - 30, 0.2, t, { rot: -10 }));
  // تورتة ١٦
  s += G(460, 780, 1, R(-90, -10, 180, 90, "#f2d7a8", 2.8, 10) + '<path d="M-90 20 q22 16 45 0 q22 16 45 0 q22 16 45 0 q22 16 45 0" stroke="' + PINK + '" stroke-width="6" fill="none"/>' + R(-110, 78, 220, 14, PUTTY, 2.4, 6) + T("١٦", 0, -60, 60, ORANGE, 900));
  for (var i = 0; i < 2; i++) s += G(440 + i * 40, 750, 1, R(-5, -30, 10, 30, "#9fc6e8", 1.8) + '<path d="M0 -30 C-6 -38 -2 -46 0 -50 C2 -46 6 -38 0 -30 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4" transform="rotate(' + f(Math.sin(t * 10 + i) * 8) + ' 0 -30)"/>');
  s += crossMark(460, 700, 1.0, (u - 1.6) / 0.4) + tag("مش من ١٦ سنة", 400, 300, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 21: إنت واخده من يوم ما اتولدت، ومكتوب في شهادة ميلادك
shot(21, camMove([320, 600, 0.95], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  // سرير البيبي
  s += R(70, 760, 260, 120, "#e9d2a8", 2.8, 10) + '<rect x="70" y="760" width="260" height="120" rx="10" fill="url(#hatch)" opacity=".3"/>';
  for (var i = 0; i < 7; i++) s += line(90 + i * 36, 650, 90 + i * 36, 760, "#a8845a", 6);
  s += line(70, 650, 330, 650, "#a8845a", 8) + R(60, 870, 280, 16, "#a8845a", 2, 4);
  s += babyB(200, 690, 1.3, t, "#cfe0f0", 1) + zzz(260, 600, t, 1, BLUE);
  // شهادة الميلاد
  var k = pop((u - 0.4) / 0.5);
  if (k > 0) {
    var g = R(-150 + 6, -200 + 7, 300, 400, INK, 0, 12) + R(-150, -200, 300, 400, "#fbf6ea", 2.8, 12) + R2(-136, -186, 272, 372, "none", 0, 8, ' stroke="' + GOV + '" stroke-width="2"') + T("شهادة ميلاد", 0, -140, 30, GOV, 900);
    for (var j = 0; j < 4; j++) g += R(-110, -100 + j * 40, 220 - j * 30, 12, PUTTY, 0, 6);
    var gl = 0.5 + 0.5 * Math.sin(t * 5);
    g += R(-130, 90, 260, 54, mixC(ORANGE, 0.12 + 0.12 * gl), 2.2, 8);
    for (var q = 0; q < 14; q++) g += T(ar(DG[q]), -117 + q * 18.2, 127, 22, ORANGE, 900);
    g += T("الرقم القومي", 0, 170, 18, GREY, 800);
    s += G(470, 560, k, g, 4);
  }
  s += sparkle(470, 690, t, ease((u - 1.4) / 0.4), 6, 170) + tag("من أول يوم", 470, 900, (u - 2.4) / 0.4, ORANGE, 28);
  return s;
});
// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
