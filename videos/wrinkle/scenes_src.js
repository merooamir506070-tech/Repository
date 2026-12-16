// ليه صوابعك بتتكرمش في المية: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// القطاع المشترك tipSec() (جلد طرف الصباع: مية، بشرة، فتحات عرق، عصب، أوعية، عضمة) بيحكي السطور 2 و5–11 و18، والإيد من جوه palmHand().
var WATER = "#bfdcea", WATERD = "#8fbdd3", EPI = "#efc3a5", EPIT = "#d99f80", DERM = "#f6dccb", FAT = "#f3e2a8", FATD = "#e3cc82", NERVE = "#f2c94c", NERVED = "#d9a92c", VES = "#c9483e", VESL = "#e98a7f", SYMP = "#b9a6d6", RED = "#d0453c", PALE = "#eed9cb", WRK = "#a96d55", ROAD = "#4a4f57", TIRE = "#2b2a2a", LAND = "#d9d2a8", SEPIAC = "#c9a877";

function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}

// ══════════════ الإيد من جوه (ناحية الكف)، الصوابع لفوق، الرسغ عند (0,0). إيد يمين: الإبهام على اليمين ══════════════
// o: wr (0..1 الكرمشة في أطراف الصوابع)، nerve (0..1 العصب منوّر)، cut (العصب مقطوع عند الرسغ)، t، arm (يرسم الساعد)
var PF = [[-64, -180, -7, 122, 38], [-22, -184, -2, 152, 42], [20, -186, 2, 166, 44], [60, -182, 7, 150, 42]];
function fingD(L_, w) { var a = w / 2, c = w * 0.43; return "M" + f(-a) + " 40 L" + f(-c) + " " + f(-L_ + c) + " Q" + f(-c) + " " + f(-L_) + " 0 " + f(-L_) + " Q" + f(c) + " " + f(-L_) + " " + f(c) + " " + f(-L_ + c) + " L" + f(a) + " 40 Z"; }
function padWr(L_, w, wr, seed) {   // تجاعيد جلد طرف الصباع
  if (wr <= 0.01) return ""; var g = "", c = w * 0.43, y0 = -L_ + 6, y1 = -L_ * 0.72;
  for (var i = 0; i < 5; i++) { var y = lerp(y0 + 4, y1 - 2, i / 4), a = 2 + hash(seed + i) * 3; g += '<path d="M' + f(-c + 3) + ' ' + f(y) + ' q' + f(c * 0.5) + ' ' + f(-a) + ' ' + f(c) + ' 0 t' + f(c) + ' 0" stroke="' + WRK + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>'; }
  for (var j = 0; j < 3; j++) { var x = lerp(-c * 0.55, c * 0.55, j / 2); g += '<path d="M' + f(x) + ' ' + f(y0 + 2) + ' q4 ' + f((y1 - y0) * 0.25) + ' 0 ' + f((y1 - y0) * 0.5) + ' t0 ' + f((y1 - y0) * 0.5) + '" stroke="' + WRK + '" stroke-width="1.4" fill="none" opacity=".8"/>'; }
  return op(wr, g);
}
function padTint(L_, w, wr) { var c = w * 0.43; return op(wr * 0.75, '<path d="M' + f(-c) + ' ' + f(-L_ * 0.72) + ' L' + f(-c) + ' ' + f(-L_ + c) + ' Q' + f(-c) + ' ' + f(-L_) + ' 0 ' + f(-L_) + ' Q' + f(c) + ' ' + f(-L_) + ' ' + f(c) + ' ' + f(-L_ + c) + ' L' + f(c) + ' ' + f(-L_ * 0.72) + ' Z" fill="' + PALE + '"/>'); }
function oneFinger(L_, w, o, seed) {
  var g = shape(fingD(L_, w), SKINB, false, 2.4) + padTint(L_, w, o.wr || 0);
  g += line(-w * 0.42, -L_ * 0.45, w * 0.42, -L_ * 0.45, INK, 1.3, ' opacity=".5"') + line(-w * 0.4, -L_ * 0.72, w * 0.4, -L_ * 0.72, INK, 1.3, ' opacity=".5"');
  g += padWr(L_, w, o.wr || 0, seed);
  return g;
}
function palmHand(x, y, s, o) {
  o = o || {}; var g = "", t = o.t || 0;
  if (o.arm !== 0) g += shape("M-74 4 L-64 320 L84 320 L92 4 Z", SKINB, false, 2.4) + '<path d="M-74 4 L-64 320 L84 320 L92 4 Z" fill="url(#hatch)" opacity=".25"/>';
  g += G(80, -64, 1, oneFinger(118, 44, o, 9), 44);
  PF.forEach(function (q, i) { g += G(q[0], q[1], 1, oneFinger(q[3], q[4], o, i * 7), q[2]); });
  g += shape("M-88 -2 C-94 -70 -94 -150 -88 -196 L80 -200 C90 -150 104 -90 96 -40 C90 -6 66 12 30 14 L-58 14 C-78 10 -86 6 -88 -2 Z", SKINB, false, 2.4);
  // خطوط الكف
  g += '<path d="M-84 -120 C-30 -110 20 -130 70 -150 M-84 -86 C-30 -70 30 -84 80 -110 M60 -30 C30 -60 20 -110 30 -170" stroke="' + INK + '" stroke-width="1.5" fill="none" opacity=".35"/>';
  // العصب: من طرف كل صباع لحد الرسغ وبعدين الدراع
  var nv = o.nerve || 0;
  if (nv > 0) {
    var tips = PF.map(function (q) { var a = q[2] * Math.PI / 180, L_ = q[3] * 0.9; return [q[0] + Math.sin(a) * L_, q[1] - Math.cos(a) * L_]; });
    tips.push([80 + Math.sin(44 * Math.PI / 180) * 106, -64 - Math.cos(44 * Math.PI / 180) * 106]);
    var paths = tips.map(function (p, i) { var base = i < 4 ? [PF[i][0], PF[i][1]] : [70, -50]; return [p, base, [lerp(base[0], 6, 0.6), -60], [6, 0], [6, 150], [6, 320]]; });
    var ng = "";
    paths.forEach(function (P, i) { ng += '<path d="' + smooth(P) + '" stroke="' + NERVED + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; });
    if (o.cut) ng += R(-14, 72, 40, 40, SKINB, 0) + line(-6, 74, 16, 78, NERVED, 4) + line(-4, 112, 18, 108, NERVED, 4);
    if (!o.cut && (o.pulse || 0) > 0) paths.forEach(function (P, i) { for (var k = 0; k < 2; k++) { var p = (t * 0.5 + k / 2 + i * 0.13) % 1, q = along(P, p); ng += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="16" fill="url(#glowO)" opacity="' + f(o.pulse) + '"/>' + circle(q[0], q[1], 5, "#fff3c8", false, 1.2); } });
    g += op(nv, ng);
  }
  return G(x, y, s, g);
}
// مية بموج من فوق: من y لحد تحت
function waterBand(y, t, x0, x1, alpha) { x0 = x0 == null ? -600 : x0; x1 = x1 == null ? 1240 : x1; var d = "M" + x0 + " " + f(y); for (var x = x0; x <= x1; x += 20) d += " L" + x + " " + f(y + 5 * Math.sin(x / 34 + t * 2.4)); d += " L" + x1 + " 1600 L" + x0 + " 1600 Z"; return '<path d="' + d + '" fill="' + WATER + '" opacity="' + (alpha || 0.72) + '"/><path d="' + d.split(" L" + x1 + " 1600")[0] + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>'; }
function steam(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.4 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI) * 0.8, '<path d="M' + f(x + i * 40) + ' ' + f(y - p * 90) + ' q12 -14 0 -28 q-12 -14 0 -28" stroke="#9fb3bd" stroke-width="4" fill="none" stroke-linecap="round"/>'); } return s; }
function raisin(x, y, s) { return G(x, y, s, shape("M0 -46 C30 -46 44 -20 42 6 C40 34 20 50 0 50 C-22 50 -42 32 -42 4 C-42 -24 -26 -46 0 -46 Z", "#7a4a5c", false, 2.6) + '<path d="M-26 -20 q10 8 4 20 M-6 -34 q12 14 2 30 q-8 12 4 26 M18 -26 q-6 14 6 28 M-30 18 q14 2 22 16 M14 22 q10 0 16 10" stroke="#4e2c3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + '<path d="M-2 -46 l2 -12" stroke="' + INK + '" stroke-width="3"/>'); }

// ══════════════ القطاع المشترك: جلد طرف الصباع من الجنب ══════════════
// o: t، water (المية فوق)، wr (الكرمشة)، sh (اللي تحت الجلد بيقل)، sw (الفكرة الغلط: الجلد بينفخ)، ducts (فتحات العرق باينة)، inflow (المية داخلة في الفتحات)
//    salt (الملح بيتغيّر)، sig (إشارة رايحة في العصب)، ret (الرد راجع)، narrow (الأوعية بتضيق)، teth (الألياف اللي بتشد لتحت)، ruler (مسطرة طول الجلد)
var Y0 = 360, EPT = 44, AK = [110, 250, 390, 530], DX = [40, 180, 320, 460, 600];
function gss(x, c, w) { var d = (x - c) / w; return Math.exp(-d * d); }
function ys(x, o) { var wr = o.wr || 0, sh = o.sh || 0, sw = o.sw || 0, b = 0; for (var i = 0; i < AK.length; i++) b += gss(x, AK[i], 24); return Y0 + 16 * sh + wr * (-12 + 54 * b) - sw * (26 + 8 * Math.sin(x / 50)) + 2.4 * Math.sin(x / 7); }
function surfP(o, dy) { var P = []; for (var x = -80; x <= 720; x += 6) P.push([x, ys(x, o) + (dy || 0)]); return P; }
function tipSec(o) {
  var t = o.t || 0, g = "", top = surfP(o, 0), bot = surfP(o, EPT), DB = 650, BB = 870;
  // المية
  if ((o.water || 0) > 0) g += op(o.water, '<path d="M-80 60 L720 60 L720 ' + f(top[top.length - 1][1]) + ' ' + poly(top.slice().reverse()).replace("M", "L") + ' Z" fill="' + WATER + '"/>' + dots(t, 0, 120, 640, Y0 - 180, 14, "#ffffff", 0.4));
  // الدهون والعضمة
  g += R(-80, DB, 800, BB - DB, FAT, 0);
  for (var i = 0; i < 16; i++) g += E(-40 + i * 50 + (i % 2) * 18, DB + 60 + (i % 3) * 60, 30, 24, "#f7ebbd", 1.4, ' opacity=".9"');
  g += '<path d="M-80 ' + BB + ' C100 ' + (BB - 20) + ' 540 ' + (BB - 20) + ' 720 ' + BB + ' L720 1100 L-80 1100 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-80 ' + BB + ' C100 ' + (BB - 20) + ' 540 ' + (BB - 20) + ' 720 ' + BB + ' L720 1100 L-80 1100 Z" fill="url(#hatch)"/>';
  // الأدمة
  g += '<path d="' + poly(bot) + ' L720 ' + DB + ' L-80 ' + DB + ' Z" fill="' + DERM + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += line(-80, DB, 720, DB, INK, 1.6, ' stroke-dasharray="6 6" opacity=".5"');
  // الألياف اللي بتربط الجلد بالعضمة
  var tk = o.teth || 0;
  if (tk > 0) AK.forEach(function (ax) { var y = ys(ax, o) + EPT; g += op(tk, '<path d="M' + ax + ' ' + f(y) + ' L' + ax + ' ' + (BB - 14) + '" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="10 6"/>' + circle(ax, BB - 14, 6, OLIVE, false, 1.4)); });
  // الأوعية: خط رئيسي وحلقات طالعة لفوق
  var vw = lerp(22, 8, o.narrow || 0), VY = 690, loops = AK.map(function (ax) { var yt = ys(ax, o) + EPT + 34; return [[ax - 16, VY], [ax - 16, yt + 20], [ax, yt], [ax + 16, yt + 20], [ax + 16, VY]]; });
  g += tube([[-80, VY], [720, VY]], vw, VES);
  loops.forEach(function (P) { g += tube(P, vw * 0.5, VES); });
  g += flow([[-80, VY], [720, VY]], t, 12, VESL, 0.18, Math.max(2.5, vw * 0.26), 1, "#7a2a24");
  loops.forEach(function (P, i) { g += flow(P, t + i * 0.3, 3, VESL, 0.35, Math.max(2, vw * 0.18), 1, "#7a2a24"); });
  if ((o.sq || 0) > 0) loops.forEach(function (P) { var x = P[2][0], y = (P[1][1] + VY) / 2, p = 0.5 + 0.5 * Math.sin(t * 6); g += op(o.sq, arrow(x - 46 - 6 * p, y, x - 22, y, ORANGE, 3.4, 1) + arrow(x + 46 + 6 * p, y, x + 22, y, ORANGE, 3.4, 1)); });
  // الألياف اللي بترجع بالرد (عصب الأوعية)
  var rk = o.ret || 0, RY = 610;
  if (rk > 0) { var rp = [[720, RY], [-80, RY]]; g += op(Math.min(1, rk * 2), tube(rp, 5, SYMP)); AK.forEach(function (ax) { g += op(Math.min(1, rk * 2), tube([[ax + 16, RY], [ax + 16, VY - vw / 2]], 3.5, SYMP)); });
    for (var r = 0; r < 4; r++) { var p = (t * 0.45 + r / 4) % 1, q = along(rp, p); g += op(rk, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="18" fill="url(#glowW)"/>' + circle(q[0], q[1], 7, BLUE, false, 1.4)); } }
  // العصب: خط أصفر وفروع لتحت فتحات العرق
  var NY = 560, np = [[-80, NY], [720, NY]];
  g += tube(np, 9, NERVE);
  [180, 320, 460].forEach(function (x) { var yt = ys(x, o) + EPT + 26; g += tube([[x + 26, NY], [x + 22, (NY + yt) / 2], [x + 30, yt]], 4, NERVE); });
  if ((o.sig || 0) > 0) for (var k = 0; k < 4; k++) { var p2 = (t * 0.5 + k / 4) % 1, q2 = along(np, p2); g += op(o.sig, '<circle cx="' + f(q2[0]) + '" cy="' + f(q2[1]) + '" r="22" fill="url(#glowO)"/>' + circle(q2[0], q2[1], 7, "#fff3c8", false, 1.4)); }
  // فتحات العرق: أنبوبة ملفوفة من السطح لحد الغدة
  var dk = o.ducts == null ? 1 : o.ducts;
  if (dk > 0) DX.forEach(function (x0, i) { var y = ys(x0, o), P = [[x0, y - 2], [x0 + 7, y + 30], [x0 - 7, y + 60], [x0 + 7, y + 90], [x0 - 5, y + 130], [x0, 590]];
    var dg = tube(P, 7, "#eef6f8") + circle(x0, 606, 17, "#eef6f8", false, 2.2) + '<path d="M' + (x0 - 10) + ' 606 q5 -10 10 0 t10 0 M' + (x0 - 8) + ' 598 q8 6 16 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
    if ((o.inflow || 0) > 0) dg += op(o.inflow, flow(P, t + i * 0.2, 3, WATERD, 0.45, 4, 1, BLUE));
    g += op(dk, dg); });
  // البشرة فوق كل حاجة
  g += '<path d="' + poly(top) + ' ' + poly(bot.slice().reverse()).replace("M", "L") + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + poly(top) + ' ' + poly(bot.slice().reverse()).replace("M", "L") + ' Z" fill="url(#hatch)" opacity=".35"/>';
  g += '<path d="' + poly(top) + '" stroke="' + EPIT + '" stroke-width="6" fill="none" opacity=".8"/>' + '<path d="' + poly(top) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  if (dk > 0) DX.forEach(function (x0) { var y = ys(x0, o); g += op(dk, E(x0, y + 3, 6, 3, "#eef6f8", 1.6)); });
  // الملح: نقط برتقالي تحت الجلد، والمية بتدخل بينها
  var sk = o.salt || 0;
  if (sk > 0) for (var j = 0; j < 22; j++) { var sx = 20 + hash(j) * 600, sy0 = ys(sx, o) + EPT + 14 + hash(j + 5) * 70, jx2 = Math.sin(t * 2 + j) * 6 * sk; g += op(Math.min(1, sk * 2) * (1 - 0.45 * sk * (j % 2)), R(sx - 5 + jx2 * 2.5, sy0 - 5, 10, 10, ORANGE, 1.2, 2)); if (j % 2) g += op(sk, circle(sx + 14 - jx2, sy0 + 8, 5, WATERD, false, 1.2)); }
  // الفكرة الغلط: نقط مية داخلة من كل حتة
  if ((o.sw || 0) > 0 || (o.soak || 0) > 0) for (var w = 0; w < 10; w++) { var p3 = (t * 0.5 + w / 10) % 1, wx = 30 + w * 64; g += op((o.soak || 0) * Math.sin(p3 * Math.PI), dropS(wx, ys(wx, o) - 60 + p3 * 90, 0.5, WATER)); }
  // مسطرة طول الجلد
  if ((o.ruler || 0) > 0) { var rk2 = clamp(o.ruler); g += op(rk2, line(40, 220, 600, 220, INK, 3) + line(40, 205, 40, 235, INK, 3) + line(600, 205, 600, 235, INK, 3) + '<path d="M40 220 L' + f(lerp(40, 600, rk2)) + ' 220" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/>'); }
  return g;
}
function secLab(px, py, lx, ly, text, col, k) { return label(px, py, lx, ly, text, col, k, 30); }

// ══════════════ جسم من قدام، راجل عادي بتيشيرت وشورت وحافي ══════════════
var TEE = "#4f8a6e", TEED = "#3d6f57", SHORTS = "#3c4f73", SHORTSD = "#2f3e5c", HAIRK = "#2b1f19";
function frontMan(x, y, s, o) {
  o = o || {}; var g = "", sk = SKINB;
  // رجلين وقدمين
  [-1, 1].forEach(function (k) { g += shape("M" + (k * 12) + " -180 L" + (k * 50) + " -180 L" + (k * 44) + " -22 L" + (k * 18) + " -22 Z", sk, false, 2.4) + '<path d="M' + (k * 44) + ' -100 q' + (-k * 6) + ' -6 ' + (-k * 14) + ' 0" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".5"/>';
    g += shape("M" + (k * 14) + " -24 L" + (k * 48) + " -24 C" + (k * 62) + " -16 " + (k * 64) + " -2 " + (k * 56) + " 2 L" + (k * 10) + " 2 C" + (k * 6) + " -6 " + (k * 8) + " -18 " + (k * 14) + " -24 Z", sk, false, 2.2);
    for (var i = 0; i < 5; i++) g += E(k * (16 + i * 9), 0, 4.2, 3.4, sk, 1.2); });
  // دراعين وإيدين
  [-1, 1].forEach(function (k) { g += shape("M" + (k * 66) + " -440 C" + (k * 86) + " -420 " + (k * 94) + " -360 " + (k * 96) + " -320 L" + (k * 102) + " -236 L" + (k * 82) + " -236 L" + (k * 74) + " -322 C" + (k * 70) + " -360 " + (k * 62) + " -400 " + (k * 56) + " -420 Z", sk, false, 2.4);
    g += shape("M" + (k * 80) + " -240 L" + (k * 104) + " -240 C" + (k * 110) + " -222 " + (k * 108) + " -196 " + (k * 100) + " -186 L" + (k * 86) + " -186 C" + (k * 80) + " -200 " + (k * 78) + " -224 " + (k * 80) + " -240 Z", sk, false, 2.2);
    g += '<path d="M' + (k * 86) + ' -200 v14 M' + (k * 92) + ' -198 v14 M' + (k * 98) + ' -200 v14" stroke="' + INK + '" stroke-width="1.3" opacity=".6"/>' + shape("M" + (k * 80) + " -232 C" + (k * 72) + " -224 " + (k * 72) + " -214 " + (k * 76) + " -208", "none", false, 2); });
  // شورت
  g += shape("M-62 -280 L62 -280 L66 -170 L8 -170 L0 -214 L-8 -170 L-66 -170 Z", SHORTS, true, 2.4);
  // تيشيرت بأكمام
  g += shape("M-34 -458 C-20 -446 20 -446 34 -458 L72 -444 L94 -392 L72 -380 L64 -400 L62 -272 L-62 -272 L-64 -400 L-72 -380 L-94 -392 L-72 -444 Z", TEE, false, 2.4) + '<path d="M-62 -272 L-64 -400 L-72 -380 L-94 -392 L-72 -444 L-34 -458 C-20 -446 20 -446 34 -458 L72 -444 L94 -392 L72 -380 L64 -400 L62 -272 Z" fill="url(#hatch)" opacity=".3"/>';
  g += '<path d="M-34 -458 C-20 -440 20 -440 34 -458" stroke="' + TEED + '" stroke-width="5" fill="none"/>';
  // رقبة وراس
  g += R(-13, -478, 26, 26, sk, 2.2);
  g += E(-37, -510, 7, 12, sk, 2) + E(37, -510, 7, 12, sk, 2) + E(0, -512, 36, 42, sk, 2.4);
  g += '<path d="M-36 -520 C-40 -556 -16 -566 2 -564 C24 -564 42 -552 36 -518 C30 -534 18 -542 0 -540 C-18 -540 -30 -534 -36 -520 Z" fill="' + HAIRK + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M-22 -522 q8 -5 15 0 M7 -522 q8 -5 15 0" stroke="' + HAIRK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += E(-14, -510, 5.5, 3.8, "#fff", 1.2) + E(14, -510, 5.5, 3.8, "#fff", 1.2) + circle(-14, -510, 2.4, "#3a2a20", false, 0) + circle(14, -510, 2.4, "#3a2a20", false, 0);
  g += '<path d="M0 -506 L-5 -492 L3 -490" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-12 -480 q12 8 24 0" stroke="#9a4a3e" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}

// ══════════════ فرع شبه مجاري المية (للتجاعيد والخريطة) ══════════════
function branchTree(n) { var B = []; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + 0.3, P = [[0, 0]]; for (var k = 1; k <= 4; k++) { var r = k * 34, b = a + Math.sin(i * 3 + k) * 0.25; P.push([Math.cos(b) * r, Math.sin(b) * r * 1.25]); } B.push(P);
    var m = P[2], c = a + 0.7; B.push([m, [m[0] + Math.cos(c) * 40, m[1] + Math.sin(c) * 50]]); var c2 = a - 0.7; B.push([P[3], [P[3][0] + Math.cos(c2) * 30, P[3][1] + Math.sin(c2) * 38]]); } return B; }
var TREE = branchTree(7);
function treeDraw(col, w, k, t, flowCol) { var g = ""; TREE.forEach(function (P, i) { var kk = clamp(k * 1.6 - i * 0.03); if (kk <= 0) return; var d = smooth(P); g += '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (P.length > 2 ? w : w * 0.7) + '" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="' + f(kk) + ' 1"/>'; if (flowCol && P.length > 2) g += flow(P, t + i * 0.2, 2, flowCol, 0.5, 4, kk, BLUE); }); return g; }
function padTop(x, y, s, k, t, o) { o = o || {}; return G(x, y, s, E(0, 0, 150, 190, SKINB, 3) + E(0, 0, 150, 190, PALE, 0, ' opacity="' + f(0.6 * k) + '"') + treeDraw(WRK, 7, k, t, o.flow ? WATERD : null) + (o.out ? arrowsOut(t, o.out) : "")); }
function arrowsOut(t, k) { var g = ""; for (var i = 0; i < 7; i++) { var a = i / 7 * 6.283 + 0.3, p = (t * 0.8 + i / 7) % 1, r0 = 150 + p * 50; g += op(k * (1 - p), dropS(Math.cos(a) * r0, Math.sin(a) * r0 * 1.25, 0.42, WATER)); } return g; }
function riverMap(x, y, s, k, t) { return G(x, y, s, card(-170, -210, 340, 420, LAND) + '<rect x="-170" y="-210" width="340" height="420" fill="url(#hatch)" opacity=".25"/>' + E(-90, -120, 40, 26, "#a9b97a", 1.4) + E(100, 130, 46, 30, "#a9b97a", 1.4) + E(110, -140, 30, 20, "#a9b97a", 1.4) + treeDraw(BLUE, 8, k, t, "#e8f4fb")); }

// ══════════════ كاوتش العربية من فوق على أرض مبلولة ══════════════
function tireTop(x, y, s, t, k) {
  var g = R(-120, -240, 240, 480, ROAD, 2.6, 6), off = (t * 120) % 60;
  g += clipD("M-90 -220 h180 v440 h-180 Z", R(-90, -220, 180, 440, TIRE, 0) + (function () { var s2 = ""; for (var i = -1; i < 9; i++) { var yy = -220 + i * 60 + off; s2 += '<path d="M-90 ' + f(yy) + ' L-20 ' + f(yy + 26) + ' L0 ' + f(yy + 10) + ' L20 ' + f(yy + 26) + ' L90 ' + f(yy) + '" stroke="' + WATERD + '" stroke-width="9" fill="none"/>'; } return s2 + R(-8, -220, 16, 440, WATERD, 0); })());
  g += R(-90, -220, 180, 440, "none", 3, 18);
  for (var j = 0; j < 8; j++) { var p = (t * 1.2 + j / 8) % 1, sd = j % 2 ? 1 : -1, yy2 = -160 + (j % 4) * 100; g += op(k * (1 - p), dropS(sd * (100 + p * 90), yy2 - p * 30, 0.45, WATER)); }
  return G(x, y, s, g);
}
function rain(t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 26; i++) { var x = hash(i) * 700 - 30, y = ((t * 520 + hash(i + 3) * 1100) % 1100) - 40; g += op(k * 0.6, line(x, y, x - 8, y + 30, WATERD, 3)); } return g; }

// ══════════════ تجربة البِلي من فوق: طبقين، وصباعين بيشيلوا بِلية ══════════════
function bowlTop(x, y, r, wet, t) { var g = circle(x, y, r + 10, "#e8e1d0", false, 3) + circle(x, y, r, wet ? WATER : "#f4efe2", false, 2); if (wet) g += '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * (0.5 + 0.3 * ((t * 0.7) % 1))) + '" fill="none" stroke="#fff" stroke-width="2" opacity="' + f(1 - (t * 0.7) % 1) + '"/>'; return g; }
var MARC = ["#4f7aa0", "#c4532c", "#6b7d3c", "#d6a12f", "#8a5a9c"];
function marbles(x, y, n, t) { var g = ""; for (var i = 0; i < n; i++) { var a = i * 2.4, r = 14 + (i % 3) * 14; g += circle(x + Math.cos(a) * r, y + Math.sin(a) * r, 11, MARC[i % 5], false, 1.8) + circle(x + Math.cos(a) * r - 3, y + Math.sin(a) * r - 3, 3, "#fff", false, 0); } return g; }
function pinch(x, y, wr) { return G(x - 16, y - 74, 1, oneFinger(72, 30, { wr: wr }, 3), 192) + G(x + 16, y - 74, 1, oneFinger(68, 30, { wr: wr }, 5), 168); }
function marbleRow(y, speed, wet, wr, t, cnt, labelTxt, col) {
  var g = "", p = (t * speed) % 1, ax = 150, bx = 490, k = ease(p), mx = lerp(ax, bx, k), my = y - Math.sin(k * Math.PI) * 70;
  g += bowlTop(ax, y, 70, wet, t) + bowlTop(bx, y, 70, wet, t) + marbles(ax, y, 5, t) + marbles(bx, y, Math.min(7, cnt % 8), t);
  g += circle(mx, my, 11, MARC[1], false, 1.8) + (wet ? dropS(mx, my + 22, 0.25, WATER) : "") + pinch(mx, my - 4, wr);
  g += T(labelTxt, 320, y - 104, 26, col, 900);
  return g;
}

var HX = 320, HY = 760;
// الشخصيات الجديدة للفيديو ده: راجل بشعر كيرلي ودقن خفيفة وتيشيرت مستردة، ودكتور بشعر ودقن رمادي ونضارة وسماعة
var MAN2 = { who: "man2", tee: 1, collar: 0, shirt: "#d9a43a", shirtD: "#b9852a", pants: "#4a5873", pantsD: "#3a4660" };
var DOC = { who: "doc", coat: 1, steth: 1, pants: "#5f9a8e", pantsD: "#4a7d72" };
// ══════════════ المشاهد ══════════════
// 0: زيزو في البانيو رافع إيده، ودايرة تكبير على صوابعه وهي بتتكرمش
shot(0, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 600, "#d7e3e6", 0) + line(-600, 900, 1240, 900, INK, 3);
  for (var i = 0; i < 8; i++) s += R(-40 + i * 90, 300, 90, 90, "#eef3f4", 1.4);
  var tub = "M60 640 L590 640 L580 820 C575 870 540 880 500 880 L150 880 C110 880 75 870 70 820 Z";
  s += R(100, 880, 22, 24, "#b9bcc0", 2) + R(530, 880, 22, 24, "#b9bcc0", 2);
  s += shape(tub, "#f8f6f0", false, 3);
  var P = { tr: -72, th1: -4, sh1: -2, th2: -2, sh2: 0, ua1: -20, fa1: -78, ua2: 70, fa2: 20, hd: -4 }, S1 = 2.8;
  s += clipD("M64 560 L590 560 L580 820 C575 870 540 880 500 880 L150 880 C110 880 75 870 70 820 Z", person(170, 770, S1, P, { who: "man2", bare: 1, mouth: 1 }) + waterBand(720, t, 40, 620, 0.85) + dots(t, 100, 730, 450, 130, 12, "#ffffff", 0.3));
  s += shape("M60 640 L590 640", "none", false, 4) + R(52, 628, 546, 16, "#ffffff", 3, 8);
  s += R(560, 560, 18, 70, "#b9bcc0", 2, 4) + R(540, 548, 60, 16, "#b9bcc0", 2, 6);
  s += steam(200, 610, t, 1);
  var W = ease((u - 0.6) / (d - 0.8));
  s += inset(470, 340, 150, palmHand(0, 150, 0.52, { wr: W, arm: 0, t: t }), (u - 0.3) / 0.4);
  var hp = jw(170, 770, S1, P, "W1"); s += op(ease((u - 0.4) / 0.4), line(hp[0] + 10, hp[1] - 20, 360, 400, INK, 2, ' stroke-dasharray="6 6"'));
  return s;
});
// 1: إيد في مية دافية، ساعة بتعدّ لخمس دقايق، والصوابع بتبقى زي الزبيبة
shot(1, camMove([320, 560, 1.0], [330, 520, 1.06]), function (u, d, t) {
  var k = ease(u / (d * 0.75)), s = paper() + palmHand(HX - 40, HY + 40, 1.45, { wr: k, t: t });
  s += waterBand(lerp(980, 380, ease(u / 0.8)), t, -600, 1240, 0.35) + steam(120, 360, t, 1);
  s += G(520, 230, 1, clockC(0, 0, 70, k, t, ORANGE)) + nb(ar(Math.round(k * 5)) + " دقايق", 520, 345, (u - 0.2) / 0.4, 22);
  s += pbub(130, 230, (u - d * 0.6) / 0.4, raisin(0, 0, 1.3)) + tag("زي الزبيبة", 140, 340, (u - d * 0.65) / 0.4, ORANGE, 26);
  return s;
});
// 2: الفكرة الشايعة: الجلد بيشرب مية وبينفخ
shot(2, camMove([320, 500, 1.0], [320, 480, 1.08]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4), s = paper() + tipSec({ t: t, water: 1, sw: k, soak: 1, ducts: 0 });
  s += secLab(320, ys(320, { sw: k }) + 20, 470, 790, "الجلد بيشرب مية؟", ORANGE, ease((u - 0.8) / 0.6));
  s += qMark(120, 200, (u - 1.4) / 0.4, t, 0.7);
  return s;
});
// 3: جسم كامل: صوابع الإيد والرجل بتنور، والدراع والوش عليهم ✗
shot(3, camMove([320, 560, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = paper(), FX = 320, FY = 990, FS = 1.55, gk = ease((u - 1.0) / 0.5), p = 0.75 + 0.25 * Math.sin(t * 5);
  s += frontMan(FX, FY, FS, {});
  [[-93, -192], [93, -192], [-36, 0], [36, 0]].forEach(function (q, i) { var x = FX + q[0] * FS, y = FY + q[1] * FS; s += op(gk, '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(56 * p) + '" fill="url(#glowO)"/>') + ring(x, y, 36, t, gk); });
  s += crossMark(FX + 92 * FS, FY - 330 * FS, 0.8, (u - 2.6) / 0.4) + crossMark(FX - 92 * FS, FY - 330 * FS, 0.8, (u - 2.8) / 0.4) + crossMark(FX + 58 * FS, FY - 520 * FS, 0.8, (u - 3.4) / 0.4);
  return s;
});
// 4: مش في الجلد... في الأعصاب: العصب بينوّر من أطراف الصوابع لحد الدراع
shot(4, camMove([320, 600, 1.0], [320, 540, 0.92]), function (u, d, t) {
  var nk = ease((u - 1.6) / 0.8), s = paper() + palmHand(HX, 640, 1.5, { wr: 0.6, nerve: nk, pulse: nk, t: t });
  s += pbub(320, 200, (u - 0.1) / 0.4, card(-150, -60, 300, 120, "#f8f2e4") + T("الجلد", 0, 14, 40, INK, 900)) + crossMark(320, 200, 1.2, (u - 0.8) / 0.4);
  s += label(HX + 8, 760, 520, 900, "أعصابك", ORANGE, ease((u - 2.4) / 0.6), 34);
  return s;
});
// 5: القطاع المشترك: فتحات العرق في جلد طرف الصباع
shot(5, camMove([320, 560, 1.15], [320, 520, 1.0]), function (u, d, t) {
  var dk = ease((u - 0.3) / 1.0), s = paper() + tipSec({ t: t, water: 0.3, ducts: dk });
  s += secLab(180, ys(180, {}) + 4, 140, 170, "فتحات عرق", BLUE, ease((u - 1.0) / 0.6)) + secLab(460, 606, 520, 170, "غدة العرق", OLIVE, ease((u - 1.6) / 0.6));
  s += inset(470, 860, 110, G(0, 0, 1, E(0, 0, 90, 110, SKINB, 2) + (function () { var g = ""; for (var i = -5; i <= 5; i++) g += '<path d="M-90 ' + (i * 18) + ' q45 -16 90 0 t90 0" stroke="' + WRK + '" stroke-width="2.2" fill="none"/>'; for (var j = 0; j < 22; j++) g += circle(-70 + hash(j) * 140, -90 + hash(j + 4) * 180, 2.4, INK, false, 0); return g; })()), (u - 0.6) / 0.4);
  return s;
});
// 6: المية بتدخل من الفتحات ونسبة الملح بتتغيّر
shot(6, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + tipSec({ t: t, water: 1, inflow: ease((u - 0.2) / 0.6), salt: ease((u - 1.4) / 1.4) });
  s += secLab(320, ys(320, {}) + 40, 320, 170, "المية داخلة", BLUE, ease((u - 0.5) / 0.6)) + secLab(90, ys(90, {}) + 80, 150, 830, "نسبة الملح", ORANGE, ease((u - 2.0) / 0.6));
  return s;
});
// 7: العصب بيحس وبيبعت إشارة
shot(7, camMove([320, 560, 1.1], [360, 560, 1.0]), function (u, d, t) {
  var sg = ease((u - 0.6) / 0.6), s = paper() + tipSec({ t: t, water: 1, inflow: 0.5, salt: 1, sig: sg });
  s += secLab(220, 560, 160, 830, "عصب", OLIVE, ease((u - 0.3) / 0.6)) + tag("إشارة ←", 470, 470, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});
// 8: الرد بيرجع: الأوعية الدموية بتضيق
shot(8, camMove([360, 600, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var nr = ease((u - 1.4) / 1.6), s = paper() + tipSec({ t: t, water: 1, salt: 1, ret: ease((u - 0.2) / 0.6), narrow: nr, sq: nr > 0.05 && nr < 0.98 ? 1 : 0 });
  s += secLab(80, 690, 140, 850, "أوعية دموية", RED, ease((u - 0.8) / 0.6)) + tag("تضيق", 470, 820, (u - 1.8) / 0.4, ORANGE, 30);
  return s;
});
// 9: الحجم اللي تحت الجلد بيقل
shot(9, camMove([320, 560, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var sh = ease((u - 0.3) / 1.6), s = paper() + tipSec({ t: t, water: 1, narrow: 1, sh: sh });
  for (var i = 0; i < 3; i++) { var x = 150 + i * 170, p = (t * 0.8 + i / 3) % 1; s += op(sh * (1 - p), arrow(x, 470 + p * 30, x, 520 + p * 30, ORANGE, 5, 1)); }
  s += tag("الحجم يقل", 320, 180, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 10: الجلد اللي فوق مساحته زي ما هي (مسطرة)
shot(10, camMove([320, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var s = paper() + tipSec({ t: t, water: 1, narrow: 1, sh: 1, ruler: ease((u - 0.2) / 0.8) });
  s += tag("نفس المساحة", 320, 150, (u - 0.8) / 0.4, BLUE, 30);
  return s;
});
// 11: الجلد بيتشد لتحت في أماكن معينة وتطلع التجاعيد
shot(11, camMove([320, 520, 1.0], [320, 470, 1.12]), function (u, d, t) {
  var wr = ease((u - 0.3) / 1.8), s = paper() + tipSec({ t: t, water: 1, narrow: 1, sh: 1, wr: wr, teth: ease((u - 0.1) / 0.6) });
  AK.forEach(function (ax, i) { s += op(wr * (wr < 0.98 ? 1 : 0), arrow(ax, 250, ax, ys(ax, { wr: wr, sh: 1 }) - 12, ORANGE, 4, 1)); });
  s += secLab(250, ys(250, { wr: wr, sh: 1 }) + 10, 380, 170, "تجاعيد", ORANGE, ease((u - 2.0) / 0.6));
  return s;
});
// 12: مش عطل... جسمك بيعملها بقصد
shot(12, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + palmHand(HX, HY + 20, 1.45, { wr: 1, t: t });
  s += tag("عطل", 170, 200, (u - 0.2) / 0.4, INK, 34) + op(ease((u - 0.8) / 0.3), line(100, 200, 240, 200, ORANGE, 8));
  s += G(470, 210, 1, pop((u - 2.0) / 0.4) > 0 ? G(0, 0, pop((u - 2.0) / 0.4), circle(0, 0, 80, "none", false, 0) + '<circle r="80" fill="none" stroke="' + OLIVE + '" stroke-width="7"/><circle r="66" fill="none" stroke="' + OLIVE + '" stroke-width="2.4"/>' + T("بقصد", 0, 14, 40, OLIVE, 900), -12) : "");
  return s;
});
// 13: طب ليه؟
shot(13, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  return paper() + palmHand(HX, HY + 60, 1.35, { wr: 1, t: t }) + qMark(320, 230, u / 0.3, t, 1.2);
});
// 14: التجاعيد شبه مجاري المية في الأرض
shot(14, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.1) / 1.4), s = paper();
  s += padTop(320, 330, 0.95, k, t, {}) + T("طرف صباعك", 320, 125, 26, INK, 900);
  s += op(ease((u - 1.4) / 0.4), T("=", 320, 600, 60, ORANGE, 900));
  s += pbub(320, 810, (u - 1.6) / 0.4, riverMap(0, 0, 0.82, ease((u - 1.8) / 1.0), t)) + label(380, 760, 540, 620, "مجاري مية", BLUE, ease((u - 2.4) / 0.6), 28);
  return s;
});
// 15: زي حزوز الكاوتش في المطر: بتطرد المية
shot(15, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + rain(t, 1) + tireTop(170, 560, 1.0, t, 1) + T("كاوتش", 170, 270, 28, INK, 900);
  s += pbub(470, 560, (u - 1.6) / 0.4, padTop(0, 0, 0.62, 1, t, { flow: 1, out: 1 })) + T("صباعك", 470, 400, 28, INK, 900);
  s += tag("بتطرد المية", 320, 880, (u - 2.8) / 0.4, BLUE, 30);
  return s;
});
// 16: تجربة ٢٠١٣: البِلي المبلول أسرع بحوالي ١٢٪ مع الصوابع المتكرمشة
shot(16, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + calPageY(520, 150, "٢٠١٣", (u - 0.2) / 0.4);
  s += marbleRow(420, 0.62, true, 1, t, Math.floor(u * 0.62), "متكرمشة", ORANGE) + marbleRow(760, 0.55, true, 0, t, Math.floor(u * 0.55), "ملسا", GREY);
  s += numBox("١٢٪ أسرع", 170, 150, (u - 3.6) / 0.4, 24);
  return s;
});
// 17: مع البِلي الناشف مفيش فرق
shot(17, camMove([320, 540, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + marbleRow(420, 0.58, false, 1, t, Math.floor(u * 0.58), "متكرمشة", ORANGE) + marbleRow(760, 0.58, false, 0, t, Math.floor(u * 0.58), "ملسا", GREY);
  s += tag("ناشف", 150, 150, (u - 0.3) / 0.4, INK, 28) + numBox("= مفيش فرق", 470, 150, (u - 1.6) / 0.4, 22);
  return s;
});
// 18: تطلع من المية: الأوعية بتفتح والجلد بيتفرد
shot(18, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var k = ease((u - 0.6) / 2.4), s = paper() + tipSec({ t: t, water: 1 - ease(u / 0.8), narrow: 1 - k, sh: 1 - k, wr: 1 - k });
  s += secLab(80, 690, 140, 850, "بتفتح", RED, ease((u - 1.2) / 0.6)) + tag("بيتفرد", 470, 170, (u - 2.4) / 0.4, OLIVE, 30);
  return s;
});
// 19: سنة ١٩٣٥: دكاترة لاحظوا حاجة غريبة (صورة قديمة بلون بني)
shot(19, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + card(40, 200, 560, 640, "#efe2c4"), S1 = 2.3;
  s += clipD("M44 204 h552 v632 h-552 Z", R(40, 200, 560, 640, "#e6d3a8", 0) + R(40, 700, 560, 140, "#cdb48a", 0) + line(40, 700, 600, 700, INK, 2) +
    person(190, 700 - 96 * S1, S1, POSE.STAND, DOC) + person(450, 700 - 96 * S1, S1, POSE.STAND, { who: "doc2", coat: 1, flip: 1, pants: "#4a4440", pantsD: "#3a3430" }) +
    '<rect x="40" y="200" width="560" height="640" fill="' + SEPIAC + '" opacity=".35"/>' + '<rect x="40" y="200" width="560" height="640" fill="url(#hatch)" opacity=".25"/>');
  s += calPageY(320, 130, "١٩٣٥", (u - 0.3) / 0.4) + pbub(320, 330, (u - 2.6) / 0.4, circle(0, 0, 44, BONE, false, 3) + T("!", 0, 22, 64, ORANGE, 900));
  return s;
});
// 20: إيد العصب بتاعها سليم بتتكرمش، وإيد العصب مقطوع فيها مش بتتكرمش
shot(20, camMove([320, 600, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var w = ease((u - 0.6) / 1.4), s = paper() + palmHand(170, 740, 0.95, { wr: w, nerve: 1, t: t, pulse: 1 }) + palmHand(470, 740, 0.95, { wr: 0, nerve: 1, cut: 1, t: t });
  s += waterBand(560, t, -600, 1240, 0.5);
  s += tag("سليم", 170, 960, (u - 0.3) / 0.4, OLIVE, 28) + tag("مقطوع", 470, 960, (u - 0.9) / 0.4, ORANGE, 28) + crossMark(476, 830, 0.8, (u - 1.2) / 0.4);
  s += tag("مش بتتكرمش", 470, 330, (u - 2.4) / 0.4, ORANGE, 26);
  return s;
});
// 21: النهارده: الدكتور بيحط إيد المريض في مية عشان يعرف العصب سليم
shot(21, camMove([320, 580, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 600, "#e6d6b6", 0) + line(-600, 900, 1240, 900, INK, 3), S1 = 2.4;
  s += R(230, 700, 260, 16, WOOD, 2.4, 3) + R(250, 716, 14, 184, WOOD, 2) + R(456, 716, 14, 184, WOOD, 2);
  s += R(40, 790, 120, 14, WOOD, 2, 3) + R(52, 804, 12, 96, WOOD, 2) + R(140, 804, 12, 96, WOOD, 2);
  var P = reach(110, 790, S1, POSE.SIT, false, 350, 680);
  s += person(110, 790, S1, P, MAN2);
  s += shape("M300 640 L400 640 L388 700 L312 700 Z", "#dfeef3", false, 2.6) + '<path d="M304 652 L396 652 L388 700 L312 700 Z" fill="' + WATER + '" opacity=".8"/>';
  s += person(560, 900 - 96 * S1, S1, POSE.STAND, Object.assign({ flip: 1 }, DOC));
  s += inset(470, 300, 130, palmHand(0, 150, 0.5, { wr: ease((u - 0.8) / 1.6), arm: 0, t: t }), (u - 0.4) / 0.4) + check(560, 420, (u - 2.8) / 0.4);
  s += tag("العصب سليم", 200, 200, (u - 3.0) / 0.4, OLIVE, 28);
  return s;
});
function calPageY(x, y, txt, k) { return calPage(x, y, txt, k); }
