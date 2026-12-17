// ليه صوتك بيختلف في التسجيل: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: قطاع راس من الجنب headSec() (الأحبال، الزور، الجمجمة، الفك، القوقعة، الودن)، زوم الودن الوسطى earIn()،
// الموبايل phoneS()، أوضة القعدة living() مع زيزو (person «zizo»)، والبيانو piano() لبيتهوفن.
var AIR = "#46698a", BONEC = "#d9772f", WALLC = "#e9dcc2", FLOORW = "#cdb48c", FY = 900;
var MS = 2.7, MX = 250, MHY = FY - 90 * MS;   // زيزو: مكانه ومقاسه
POSE.PHONE2 = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 60, fa1: -40, ua2: 84, fa2: 92, hd: 6 };
POSE.SHOCK = { tr: -96, th1: 96, sh1: 90, th2: 82, sh2: 90, ua1: 40, fa1: -50, ua2: 120, fa2: 150, hd: -8 };
POSE.TALK = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: 10, ua2: 84, fa2: 92, hd: 0 };
POSE.LISTEN = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: -4 };

// نقطة البق والودن في العالم لشخص person()
function headPt(x, y, s, P, lx, ly, fl) { var c = jw(x, y, s, P, "C", fl), a = (P.tr + 90 + P.hd) * Math.PI / 180, sx = fl ? -1 : 1; return [c[0] + sx * (Math.cos(a) * lx - Math.sin(a) * ly) * s, c[1] + (Math.sin(a) * lx + Math.cos(a) * ly) * s]; }
function mouthAt(x, y, s, P, fl) { return headPt(x, y, s, P, 12, 7, fl); }
function earAt(x, y, s, P, fl) { return headPt(x, y, s, P, -1, 0, fl); }

// موجات صوت: أقواس طالعة من (x, y) ناحية الزاوية a0 (بالدرجات)، spread فتحتها
function waves(x, y, t, k, col, a0, spread, rmax, n, sw, sp) {
  if (k <= 0) return ""; var s = ""; n = n || 4; sp = sp || 0.8; spread = spread || 50;
  for (var i = 0; i < n; i++) {
    var p = (t * sp + i / n) % 1, r = 16 + p * (rmax || 160), a1 = (a0 - spread) * Math.PI / 180, a2 = (a0 + spread) * Math.PI / 180;
    s += '<path d="M' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + Math.cos(a2) * r) + ' ' + f(y + Math.sin(a2) * r) + '" stroke="' + col + '" stroke-width="' + f((sw || 5) * (1 - p * 0.6)) + '" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p)) + '"/>';
  }
  return s;
}
// موجة جيبية من x1 لـx2
function sineP(x1, x2, y, amp, wl, ph) { var d = ""; for (var x = x1; x <= x2 + 0.1; x += 4) d += (x === x1 ? "M" : " L") + f(x) + " " + f(y + Math.sin((x - x1) / wl * 6.283 - ph) * amp); return d; }
function sineW(x1, x2, y, amp, wl, ph, col, w) { return '<path d="' + sineP(x1, x2, y, amp, wl, ph) + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + sineP(x1, x2, y, amp, wl, ph) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
function note(x, y, s, col) { return G(x, y, s, '<ellipse cx="0" cy="0" rx="11" ry="8" transform="rotate(-20)" fill="' + (col || INK) + '"/><path d="M10 -3 V-46 L28 -38" stroke="' + (col || INK) + '" stroke-width="4" fill="none"/>'); }
function notes(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), note(x + Math.sin(p * 6 + i) * 24 + i * 30, y - p * 160, 0.9, col)); } return s; }

// ══ قطاع الراس من الجنب (الوش لليمين). (x, y) نص الراس. ══
// o: xr (0..1 أشعة)، vib (الأحبال بتهتز)، thr (هوا ماشي في الزور للبق)، air (موجات الهوا من البق)، earG (الودن منوّرة أزرق)،
//    bone (0..1 الطريق البرتقالي من الحنجرة للقوقعة)، coch (0..1 القوقعة منوّرة)، deep (0..1 موجات تخينة حوالين القوقعة)، wild (شعر بيتهوفن)، rod (عصاية في البق)، mouth
var HEADP = "M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C130 206 110 214 100 240 L96 330 Z";
var SKULL = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C200 20 190 36 176 44";
var JAWP = "M-12 60 C-16 110 -12 150 2 172 C50 196 130 200 186 190 C200 176 206 160 204 146";
var MOUTH = [236, 108], LAR = [66, 250], EARC = [-26, 56], COCH = [22, 44];
var THR = [[66, 252], [44, 214], [34, 168], [56, 128], [120, 112], [190, 108], [236, 108]];
var BONEP = [[70, 246], [112, 202], [150, 168], [112, 128], [64, 92], [24, 48]];
function cochlea(x, y, r, col, sw) { var d = ""; for (var i = 0; i <= 40; i++) { var a = i / 40 * 6.283 * 2.3, rr = r * (1 - i / 48); d += (i ? " L" : "M") + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr); } return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(sw + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || "#e9d39a") + '" stroke-width="' + f(sw) + '" fill="none" stroke-linecap="round"/>'; }
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "", xr = clamp(o.xr || 0);
  // موجات الهوا (ورا الراس، فالراس بتغطيها: تبان بره بس)
  if (o.air > 0) for (var i = 0; i < 5; i++) { var p = (t * 0.45 + i / 5) % 1, r = 20 + p * 340; g += '<circle cx="' + MOUTH[0] + '" cy="' + MOUTH[1] + '" r="' + f(r) + '" fill="none" stroke="' + AIR + '" stroke-width="' + f(7 * (1 - p * 0.7)) + '" opacity="' + f(o.air * (1 - p)) + '"/>'; }
  g += '<path d="' + HEADP + '" fill="#000" opacity=".1" transform="translate(10 12)"/>';
  g += shape(HEADP, SKINB, false, 2.8) + '<path d="' + HEADP + '" fill="url(#hatch)" opacity=".25"/>';
  // شعر
  var hc = o.wild ? "#5b4a3e" : HAIRC;
  g += '<path d="M-238 -20 C-240 -120 -170 -230 -10 -240 C120 -244 190 -190 214 -120 C170 -160 120 -190 40 -196 C-60 -200 -150 -150 -200 -60 Z" fill="' + hc + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.wild) for (var w = 0; w < 11; w++) { var a = Math.PI * (0.9 + w * 0.1), rr = 222 + 10 * Math.sin(w * 2.1 + t * 2); g += circle(Math.cos(a) * rr, -20 + Math.sin(a) * rr * 0.95, 34 + 8 * hash(w), hc, false, 2); }
  // ودن
  g += shape("M-10 0 C-44 -4 -60 40 -52 72 C-46 102 -26 120 -6 110 C6 102 2 88 -6 78 C2 58 10 16 -10 0 Z", SKINB, false, 2.4) + '<path d="M-20 18 C-40 22 -44 60 -30 86 M-26 52 q8 -4 12 4" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  // عين وحاجب وشفايف
  g += '<path d="M194 -2 q16 -10 30 0 q-14 10 -30 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' + circle(211, -2, 5, "#3a2a20", false, 0) + '<path d="M190 -24 q18 -10 36 -2" stroke="' + hc + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  var mo = o.mouth ? 0.5 + 0.5 * Math.abs(Math.sin(t * 9)) : 0;
  g += '<path d="M222 104 q8 ' + f(2 + 7 * mo) + ' 14 0" stroke="#9a4a40" stroke-width="3" fill="' + (mo ? "#7a3a30" : "none") + '"/>';
  if (xr > 0) {
    var X = '<path d="' + HEADP + '" fill="#f6eadc" opacity=".55"/>';
    // جمجمة وفك (عضم)
    [SKULL, JAWP].forEach(function (d) { X += '<path d="' + d + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + BONE + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#d8cba8" stroke-width="2" stroke-dasharray="4 6" fill="none"/>'; });
    for (var k = 0; k < 4; k++) X += R(178 + k * 11, 112, 9, 12, "#fbfaf2", 1.4, 2) + R(170 + k * 11, 136, 9, 12, "#fbfaf2", 1.4, 2);
    // الزور والقصبة الهوائية
    X += '<path d="' + smooth(THR) + '" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round"/><path d="' + smooth(THR) + '" stroke="#e7a6a0" stroke-width="21" fill="none" stroke-linecap="round"/>';
    X += tube([[66, 260], [62, 300], [58, 340]], 26, "#e9c9b8");
    for (var r2 = 0; r2 < 3; r2++) X += line(46, 282 + r2 * 18, 80, 280 + r2 * 18, INK, 1.6);
    // الحنجرة والأحبال الصوتية
    var vb = o.vib ? Math.sin(t * 46) * 4 * clamp(o.vib) : 0;
    X += R(40, 228, 54, 46, "#f0d9b8", 2.4, 10) + '<path d="M44 251 Q67 ' + f(244 - vb) + ' 90 251" stroke="#c4524a" stroke-width="5" fill="none"/><path d="M44 251 Q67 ' + f(258 + vb) + ' 90 251" stroke="#c4524a" stroke-width="5" fill="none"/>';
    // قناة الودن والقوقعة
    X += '<path d="M-14 62 L' + COCH[0] + ' ' + COCH[1] + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 5"/>' + E(4, 54, 3, 10, "#e7a6a0", 1.4);
    X += cochlea(COCH[0], COCH[1], 22, "#e9d39a", 6);
    g += op(xr, X);
  }
  if (o.vib > 0 && xr > 0) g += op(o.vib * xr, waves(LAR[0], LAR[1], t, 1, BONEC, 0, 180, 60, 3, 3, 1.6));
  if (o.thr > 0) g += flow(THR, t, 6, AIR, 0.9, 6 * clamp(o.thr), 1);
  if (o.earG > 0) g += '<circle cx="' + (EARC[0] + 10) + '" cy="' + EARC[1] + '" r="' + f(54 + 6 * Math.sin(t * 7)) + '" fill="' + AIR + '" opacity="' + f(0.35 * clamp(o.earG)) + '"/>';
  var bp = clamp(o.bone || 0);
  if (bp > 0) {
    var P = [], n = 24; for (var j = 0; j <= n * bp; j++) P.push(along(BONEP, j / n));
    if (P.length > 1) g += '<path d="' + poly(P) + '" stroke="' + BONEC + '" stroke-width="18" fill="none" stroke-linecap="round" opacity=".35"/><path d="' + poly(P) + '" stroke="' + BONEC + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 8" stroke-dashoffset="' + f(-t * 60) + '"/>';
    if (bp >= 1) g += flow(BONEP, t, 5, "#ffb070", 0.7, 6, 1);
  }
  var ck = clamp(o.coch || 0);
  if (ck > 0) g += '<circle cx="' + COCH[0] + '" cy="' + COCH[1] + '" r="' + f(46 + 6 * Math.sin(t * 8)) + '" fill="url(#glowO)" opacity="' + f(ck) + '"/>' + cochlea(COCH[0], COCH[1], 22, "#ffb070", 6);
  if (o.deep > 0) for (var q = 0; q < 3; q++) { var pq = (t * 0.6 + q / 3) % 1; g += '<circle cx="' + COCH[0] + '" cy="' + COCH[1] + '" r="' + f(26 + pq * 70) + '" fill="none" stroke="' + BONEC + '" stroke-width="' + f(12 * (1 - pq)) + '" opacity="' + f(o.deep * (1 - pq)) + '"/>'; }
  if (o.rod > 0) { var rk = clamp(o.rod), rx = 500; g += line(200, 118, lerp(236, rx, rk), 118, INK, 12) + line(200, 118, lerp(236, rx, rk), 118, "#b9bcc0", 8); for (var m = 0; m < 4; m++) { var mx = 270 + m * 50 + Math.sin(t * 30) * 2; g += op(rk, line(mx, 100, mx + 6, 92, INK, 2) + line(mx, 136, mx + 6, 144, INK, 2)); } }
  return G(x, y, s, g);
}
var HX = 320, HY = 600, HS = 1.0;
function hw(p) { return [HX + p[0] * HS, HY + p[1] * HS]; }   // نقطة من الراس للعالم

// ══ الودن الوسطى بالزوم (جوه دايرة نص قطرها 150): الطبلة، العضمات التلاتة، العضلة، القوقعة ══
// o: amp (0..1 قوة الصوت)، tense (0..1 العضلة شادّة)
function earIn(t, o) {
  o = o || {}; var g = '<rect x="-200" y="-200" width="400" height="400" fill="#f3e2cf"/><rect x="-200" y="-200" width="400" height="400" fill="url(#hatch)" opacity=".4"/>';
  var amp = o.amp == null ? 1 : o.amp, te = clamp(o.tense || 0), mv = Math.sin(t * 22) * 5 * amp * (1 - 0.7 * te);
  // قناة الودن
  g += R(-200, -38, 150, 76, "#f6d9c4", 2.4) + waves(-170, 0, t, amp, AIR, 0, 30, 110, 3, 5, 1.2);
  // الطبلة
  g += E(-50 + mv * 0.5, 0, 9, 56, "#e7a6a0", 2.4);
  // العضمات
  var ox = mv;
  g += shape("M" + f(-44 + ox) + " -4 L" + f(-30 + ox) + " -50 C" + f(-24 + ox) + " -66 " + f(-4 + ox) + " -64 " + f(-6 + ox) + " -46 L" + f(-36 + ox) + " 4 Z", BONE, false, 2);
  g += shape("M" + f(-8 + ox) + " -52 C" + f(10 + ox) + " -60 " + f(26 + ox) + " -44 " + f(18 + ox) + " -26 L" + f(26 + ox) + " -2 L" + f(18 + ox) + " 0 L" + f(6 + ox) + " -30 Z", BONE, false, 2);
  g += '<path d="M' + f(22 + ox) + ' -4 L' + f(56 + ox) + ' -22 L' + f(56 + ox) + ' 18 Z" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M' + f(22 + ox) + ' -4 L' + f(56 + ox) + ' -22 L' + f(56 + ox) + ' 18 Z" fill="none" stroke="' + BONE + '" stroke-width="2.4"/>';
  g += R(54 + ox, -26, 8, 48, BONE, 2, 3);
  // القوقعة
  g += cochlea(112, 6, 48, "#e9d39a", 10);
  g += sineW(80, 150, 90, 14 * amp * (1 - 0.65 * te), 30, t * 10, BONEC, 3);
  // العضلة (الركابية): من الحيطة لرقبة الركاب
  var mx1 = 36 + ox, my1 = 6, mx0 = -10, my0 = 100, cx = lerp(mx0, mx1, 0.5), cy = lerp(my0, my1, 0.5) + 6 * te, bw = 10 + 12 * te;
  g += line(mx0, my0, mx0 - 30, my0 + 40, INK, 3) + '<path d="M' + f(mx0) + ' ' + f(my0) + ' Q' + f(cx - bw) + ' ' + f(cy) + ' ' + f(mx1) + ' ' + f(my1) + ' Q' + f(cx + bw) + ' ' + f(cy + 10) + ' ' + f(mx0) + ' ' + f(my0) + ' Z" fill="' + (te > 0.3 ? "#d8453a" : "#c4625a") + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 3; i++) g += '<path d="M' + f(lerp(mx0, mx1, 0.3 + i * 0.15) - 4) + ' ' + f(lerp(my0, my1, 0.3 + i * 0.15)) + ' l8 -2" stroke="#7a2a24" stroke-width="1.4"/>';
  return g;
}

// ══ موبايل: (x, y) نصه. o: play (الموجة شغالة)، thin (موجة رفيعة)، skull (جمجمة متشطوبة)، rec (زرار تسجيل) ══
function phoneS(x, y, s, t, o) {
  o = o || {}; var g = R(-62, -112, 124, 224, "#2c2c2e", 3, 18) + R(-54, -96, 108, 186, "#eef3f4", 2, 6) + circle(0, 100, 5, "#555", false, 1);
  var th = clamp(o.thin || 0);
  for (var i = 0; i < 13; i++) { var bx = -42 + i * 7, hh = o.play ? (6 + 30 * Math.abs(Math.sin(t * 7 + i * (0.9 + th * 1.6)))) * (1 - 0.55 * th) : 6; g += R(bx - 2, -10 - hh / 2, 4, hh, th > 0.5 ? AIR : BONEC, 0, 2); }
  g += circle(0, 52, 15, "#f6f1e4", false, 2) + (o.play ? '<path d="M-5 45 v14 M5 45 v14" stroke="' + INK + '" stroke-width="3.4"/>' : '<path d="M-4 44 L8 52 L-4 60 Z" fill="' + INK + '"/>');
  if (o.rec) g += circle(0, -66, 9, "#d8453a", false, 1.4) + '<circle cx="0" cy="-66" r="' + f(13 + 3 * Math.sin(t * 6)) + '" fill="none" stroke="#d8453a" stroke-width="1.6"/>';
  return G(x, y, s, g, o.rot || 0);
}
// جمجمة صغيرة (أيقونة)
function skullIcon(x, y, s) { return G(x, y, s, shape("M-40 10 C-46 -40 -20 -60 0 -60 C20 -60 46 -40 40 10 C38 22 30 26 24 28 L24 44 L-24 44 L-24 28 C-30 26 -38 22 -40 10 Z", BONE, true, 3) + E(-16, -6, 11, 13, INK, 0) + E(16, -6, 11, 13, INK, 0) + '<path d="M0 10 l-6 12 h12 Z" fill="' + INK + '"/>' + line(-12, 44, -12, 32, INK, 2) + line(0, 44, 0, 32, INK, 2) + line(12, 44, 12, 32, INK, 2)); }
function xMark(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, s * k, '<path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#d8453a" stroke-width="13" stroke-linecap="round"/>'); }
function mic(x, y, s) { return G(x, y, s, R(-22, -60, 44, 84, "#9aa3ab", 2.6, 22) + '<path d="M-22 -40 h44 M-22 -24 h44 M-22 -8 h44" stroke="#6b737a" stroke-width="2"/><path d="M-36 -4 C-36 34 36 34 36 -4" stroke="' + INK + '" stroke-width="4" fill="none"/>' + line(0, 26, 0, 60, INK, 5) + line(-24, 60, 24, 60, INK, 5)); }

// ══ أوضة القعدة ══
function living(t) {
  var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".15"/>';
  s += R(-600, FY, 1840, 700, FLOORW, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(440, 230, 150, 180, "#cfe3ee", 3, 6) + line(515, 230, 515, 410, INK, 4) + line(440, 320, 590, 320, INK, 4);
  s += R(70, 250, 110, 84, "#f8f2e4", 2.6, 4) + '<path d="M84 320 L112 282 L132 304 L148 288 L168 320 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="1.6"/>' + circle(150, 272, 8, "#f2c14e", false, 1.4);
  // أباجورة
  s += line(560, FY, 560, 640, INK, 5) + shape("M520 640 L600 640 L584 580 L536 580 Z", "#f2c14e", true, 2.6) + '<ellipse cx="560" cy="660" rx="70" ry="30" fill="url(#glowO)" opacity="' + f(0.25 + 0.05 * Math.sin(t * 3)) + '"/>';
  return s;
}
function zizoP(t, P, o) { o = o || {}; return person(o.x == null ? MX : o.x, MHY, MS, P, { who: o.who || "zizo", eyes: o.eyes == null ? 1 : o.eyes, mouth: o.mouth || 0, flip: o.flip, sh: o.sh, shD: o.shD, pa: o.pa, paD: o.paD }); }
function handPt(P, x, fl) { return jw(x == null ? MX : x, MHY, MS, P, "W1", fl); }
// مستمع بسماعات
function listener(x, y, s, col, k, t) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, s * k, shape("M-46 120 C-46 30 46 30 46 120 Z", col, true, 2.6) + circle(0, 0, 36, SKINB, false, 2.6) + '<path d="M-40 -2 C-40 -60 40 -60 40 -2" stroke="' + INK + '" stroke-width="7" fill="none"/>' + R(-50, -14, 16, 30, "#3a3f46", 2, 6) + R(34, -14, 16, 30, "#3a3f46", 2, 6)); }
function stars(x, y, n, k, sz) { var s = ""; for (var i = 0; i < 5; i++) s += pbub(x + (i - 2) * sz * 1.9, y, k - i * 0.12, star(0, 0, sz, i < n ? "#f2c14e" : "#e2dccd", 0)); return s; }
// بيانو بالجنب: (x) حافته الشمال
function piano(x, t) {
  var s = shape("M" + x + " " + (FY - 330) + " L" + (x + 340) + " " + (FY - 330) + " C" + (x + 420) + " " + (FY - 330) + " " + (x + 460) + " " + (FY - 380) + " " + (x + 500) + " " + (FY - 380) + " L" + (x + 500) + " " + (FY - 260) + " L" + x + " " + (FY - 260) + " Z", "#2f2a26", false, 3);
  s += R(x - 10, FY - 300, 70, 30, "#fbfaf2", 2.2, 3); for (var i = 0; i < 4; i++) s += R(x + 2 + i * 15, FY - 300, 8, 18, INK, 0, 1);
  s += line(x + 40, FY - 260, x + 40, FY, INK, 12) + line(x + 460, FY - 260, x + 460, FY, INK, 12) + line(x + 40, FY - 260, x + 40, FY, "#4a3f36", 7) + line(x + 460, FY - 260, x + 460, FY, "#4a3f36", 7);
  s += shape("M" + (x + 60) + " " + (FY - 330) + " L" + (x + 300) + " " + (FY - 470) + " L" + (x + 310) + " " + (FY - 462) + " L" + (x + 90) + " " + (FY - 330) + " Z", "#3a332d", false, 2.4);
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: زيزو بيشغّل تسجيل لصوته ومستغرب
shot(0, camMove([320, 560, 1.0], [300, 500, 1.15]), function (u, d, t) {
  var P = POSE.PHONE2, s = living(t) + zizoP(t, P, { eyes: Math.abs(Math.sin(t * 0.9)) > 0.96 ? 0 : 1 }), h = handPt(P);
  s += phoneS(h[0] + 20, h[1] - 30, 0.42, t, { play: u > 0.5, rot: -8 });
  s += waves(h[0] + 30, h[1] - 50, t, ease((u - 0.6) / 0.4), BONEC, -60, 40, 120, 3, 4);
  s += tag("تسجيل", 470, 200, (u - 0.8) / 0.4, ORANGE, 30);
  s += pbub(MX + 40, MHY - 320, (u - 2.2) / 0.4, T("؟!", 0, 20, 70, ORANGE, 900));
  return s;
});
// 1: فقاعتين: الصوت اللي في دماغك ولا اللي في الموبايل؟
shot(1, camMove([300, 500, 1.15], [320, 480, 1.0]), function (u, d, t) {
  var P = POSE.STAND, s = living(t) + zizoP(t, P, {});
  s += pbub(140, 300, (u - 0.6) / 0.4, card(-100, -90, 200, 180) + G(0, 4, 0.32, headSec(0, 0, 1, t, { xr: 1, bone: 1, vib: 1 })));
  s += pbub(500, 300, (u - 1.6) / 0.4, card(-100, -90, 200, 180) + phoneS(0, 0, 0.62, t, { play: 1, thin: 1 }));
  s += qMark(320, 220, (u - 2.4) / 0.4, t, 0.6);
  return s;
});
// 2: قطاع الراس: الأحبال الصوتية بتهتز في الرقبة
shot(2, camMove([320, 600, 1.0], [386, 800, 1.4]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: ease((u - 0.2) / 0.8), vib: ease((u - 1.0) / 0.5), mouth: 1 });
  var L = hw(LAR); s += label(L[0] + 30, L[1], 480, 1010, "الأحبال الصوتية", BONEC, ease((u - 1.4) / 0.8), 26);
  return s;
});
// 3: الاهتزاز طالع من البق موجات في الهوا
shot(3, camMove([386, 800, 1.4], [400, 620, 1.05]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, thr: ease((u - 0.2) / 0.5), air: ease((u - 0.9) / 0.5), mouth: 1 });
  var M = hw(MOUTH); s += label(M[0] + 20, M[1] - 10, 500, 290, "موجات في الهوا", AIR, ease((u - 1.2) / 0.6), 26);
  return s;
});
// 4: الموجات بتلف وتدخل الودن من برّه
shot(4, camMove([400, 620, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, air: 1, earG: ease((u - 1.2) / 0.5), mouth: 1 });
  var Eh = hw(EARC); s += ring(Eh[0], Eh[1], 80, t, ease((u - 1.4) / 0.6));
  s += tag("من برّه", 140, 300, (u - 1.6) / 0.4, AIR, 30);
  s += listener(560, 940, 0.75, PUTTY, (u - 2.6) / 0.4, t) + waves(470, 900, t, ease((u - 2.8) / 0.4), AIR, 0, 30, 60, 3, 3);
  return s;
});
// 5: الموجات الزرقا تخف، وطريق برتقالي بيبدأ جوه العضم
shot(5, camMove([320, 600, 1.0], [330, 640, 1.15]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, air: 1 - 0.8 * ease(u / 1.0), bone: 0.3 * ease((u - 0.8) / 1.0), mouth: 1 });
  s += tag("طريق تاني", 470, 300, (u - 1.0) / 0.4, BONEC, 30);
  s += pbub(140, 300, (u - 1.8) / 0.4, '<circle r="44" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3"/><path d="M-14 -24 h28 v30 h-28 Z" fill="' + INK + '"/><circle cy="-30" r="12" fill="none" stroke="' + INK + '" stroke-width="5"/>');
  return s;
});
// 6: الاهتزاز ماشي في عضم الجمجمة لحد القوقعة
shot(6, camMove([330, 640, 1.15], [320, 640, 1.2]), function (u, d, t) {
  var bp = ease((u - 0.2) / 2.0), s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, bone: bp, coch: ease((u - 2.2) / 0.5), mouth: 1 });
  s += label(HX - 168 * HS, HY - 170 * HS, 160, 320, "الجمجمة", GREY, ease((u - 0.8) / 0.6), 26);
  var C = hw(COCH); s += label(C[0], C[1], 250, 900, "القوقعة", OLIVE, ease((u - 2.4) / 0.6), 26);
  return s;
});
// 7: التوصيل العظمي
shot(7, camMove([320, 640, 1.2], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, bone: 1, coch: 1, mouth: 1 });
  s += numBox("التوصيل العظمي", 320, 280, (u - 0.6) / 0.4, 28);
  return s;
});
// 8: العضم بيعدّي الموجة التخينة أحسن من الرفيعة
shot(8, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k1 = ease((u - 0.2) / 0.6), ph = t * 6;
  s += R(250, 300, 140, 480, BONE, 3, 14) + '<rect x="250" y="300" width="140" height="480" fill="url(#hatch)" opacity=".7" rx="14"/>';
  for (var i = 0; i < 8; i++) s += circle(270 + hash(i) * 100, 330 + hash(i + 9) * 420, 6 + hash(i + 3) * 8, "#e6dabb", false, 1.4);
  s += T("عضم", 320, 840, 34, INK, 800);
  // الموجة التخينة: بتعدي زي ما هي
  s += op(k1, sineW(30, 250, 420, 60, 200, ph, BONEC, 9) + sineW(390, 610, 420, 56 * (0.6 + 0.4 * ease((u - 1.0) / 0.5)), 200, ph + 0.6, BONEC, 9));
  // الموجة الرفيعة: بتضعف
  var k2 = ease((u - 1.0) / 0.6), fd = 1 - 0.85 * ease((u - 1.6) / 0.8);
  s += op(k2, sineW(30, 250, 660, 30, 46, ph * 2, AIR, 4) + sineW(390, 610, 660, 30 * fd, 46, ph * 2 + 0.6, AIR, 4));
  s += tag("تخينة", 130, 300, (u - 0.6) / 0.4, BONEC, 28) + tag("رفيعة", 130, 560, (u - 1.4) / 0.4, AIR, 28);
  s += check(540, 300, (u - 2.0) / 0.4);
  return s;
});
// 9: إنت بتسمع صوتك أتقل وأعمق: موجات تخينة حوالين القوقعة، وعداد العمق بيعلى
shot(9, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper() + headSec(HX, HY, HS, t, { xr: 1, vib: 1, bone: 1, coch: 1, deep: ease((u - 0.4) / 0.6), mouth: 1 });
  s += gauge(580, 860, 0.2 + 0.75 * ease((u - 0.6) / 1.6), "عمق");
  s += tag("أتقل وأعمق", 200, 260, (u - 1.0) / 0.4, BONEC, 28);
  return s;
});
// 10: زوم على الودن الوسطى: عضلة صغيرة بتنشد
var IX = 320, IY = 560, IR = 230;
function earInset(u, t, o, k) { return inset(IX, IY, IR, G(0, 0, IR / 150, earIn(t, o)), k); }
shot(10, camMove([320, 600, 1.0], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + op(1 - ease(u / 0.5), headSec(HX, HY, HS, t, { xr: 1, mouth: 1 }));
  var te = ease((u - 1.8) / 0.6);
  s += earInset(u, t, { amp: 1, tense: te }, (u - 0.3) / 0.5);
  s += label(IX - 5 * IR / 150, IY + 60 * IR / 150, 300, 920, "عضلة صغيرة", "#c4423a", ease((u - 1.2) / 0.6), 26);
  s += label(IX - 50 * IR / 150, IY - 50 * IR / 150, 150, 250, "الطبلة", GREY, ease((u - 0.9) / 0.6), 24);
  return s;
});
// 11: العضلة شادّة: الصوت جوه بيوطى
shot(11, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + earInset(u, t, { amp: 1, tense: 1 }, 1);
  var v = 1 - 0.6 * ease((u - 0.6) / 1.2);
  s += G(530, 900, 1, R(-40, -20, 30, 40, INK, 0, 3) + '<path d="M-10 -20 L20 -44 L20 44 L-10 20 Z" fill="' + INK + '"/>');
  for (var i = 0; i < 3; i++) s += op(v > 0.3 + i * 0.25 ? 1 : 0.15, '<path d="M' + (565 + i * 16) + ' 870 q14 30 0 60" stroke="' + INK + '" stroke-width="5" fill="none"/>');
  s += tag("بيوطّي الصوت", 220, 900, (u - 1.0) / 0.4, OLIVE, 28);
  return s;
});
// 12: الموبايل معندوش جمجمة
shot(12, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + phoneS(320, 600, 1.7, t, { play: 0, rec: 1 });
  s += pbub(480, 300, (u - 0.6) / 0.4, skullIcon(0, 0, 1.4)) + xMark(480, 296, 0.9, (u - 1.2) / 0.3);
  return s;
});
// 13: الميكروفون بيلقط الهوا وبس
shot(13, camMove([320, 560, 1.08], [340, 600, 1.15]), function (u, d, t) {
  var s = paper() + phoneS(450, 560, 1.6, t, { play: 1, thin: 1, rec: 1 }) + mic(450, 880, 0.9);
  s += waves(40, 560, t, ease((u - 0.2) / 0.4), AIR, 0, 40, 260, 4, 6);
  var p = clamp((u - 0.6) / 1.0); s += op(1 - ease((u - 1.4) / 0.6), '<path d="' + sineP(30, lerp(60, 300, p), 800, 30, 160, t * 6) + '" stroke="' + BONEC + '" stroke-width="9" fill="none" stroke-dasharray="16 10"/>') + xMark(300, 800, 0.4, (u - 1.4) / 0.3);
  s += tag("الهوا وبس", 200, 300, (u - 0.8) / 0.4, AIR, 30);
  return s;
});
// 14: الجزء التقيل بيضيع: أعمدة الترددات، والتقيلة بتنزل
shot(14, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + card(50, 300, 540, 520), dr = ease((u - 0.8) / 1.4);
  for (var i = 0; i < 10; i++) { var low = i < 4, h0 = 300 - Math.abs(i - 3) * 22 + 14 * Math.sin(t * 5 + i), h = low ? h0 * (1 - 0.75 * dr) : h0 * 0.7; s += R(90 + i * 48, 760 - h, 34, h, low ? BONEC : AIR, 2.4, 4); }
  s += line(80, 760, 560, 760, INK, 3) + T("تقيل", 130, 800, 24, BONEC, 800) + T("رفيع", 520, 800, 24, AIR, 800);
  s += tag("الجزء التقيل", 200, 240, (u - 1.0) / 0.4, BONEC, 28);
  if (dr > 0.3) s += arrow(200, 400, 200, 560, ORANGE, 6, ease((u - 1.2) / 0.5));
  return s;
});
// 15: زيزو مصدوم: ده مش أنا!
shot(15, camMove([320, 520, 1.0], [300, 480, 1.18]), function (u, d, t) {
  var P = lerpPose(POSE.PHONE2, POSE.SHOCK, ease((u - 1.2) / 0.4)), sh = u > 1.3 ? Math.sin(t * 40) * 3 : 0;
  var s = living(t) + G(sh, 0, 1, zizoP(t, P, { mouth: u > 1.3 ? 1 : 0 })), h = handPt(P);
  s += phoneS(h[0] + 20, h[1] - 30, 0.42, t, { play: 1, thin: 1, rot: -8 });
  s += bubble("ده مش أنا!", 470, 260, (u - 1.8) / 0.4, 30);
  if (u > 1.3) s += shake(MX + 40, MHY - 260, 1, t);
  return s;
});
// 16: الناس بتسمعك زي التسجيل: فكري قدام زيزو والموجات الزرقا بس
shot(16, camMove([320, 520, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = living(t), zx = 160, fx = 500, sc = 0.85;
  s += person(zx, FY - 90 * MS * sc, MS * sc, POSE.TALK, { who: "zizo", mouth: Math.sin(t * 9) > 0 ? 1 : 0 });
  s += person(fx, FY - 90 * MS * sc, MS * sc, POSE.LISTEN, { who: "fikri", flip: true });
  var m = mouthAt(zx, FY - 90 * MS * sc, MS * sc, POSE.TALK); s += waves(m[0] + 10, m[1], t, ease((u - 0.2) / 0.4), AIR, 0, 30, 250, 4, 6);
  s += tag("زي التسجيل", 320, 260, (u - 1.4) / 0.4, AIR, 28) + phoneS(320, 380, 0.5, t, { play: 1, thin: 1 });
  return s;
});
// 17: اسم علمي: مواجهة الصوت
shot(17, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + card(70, 320, 500, 260);
  s += T("مواجهة الصوت", 320, 430, 48, ORANGE, 900) + op(ease((u - 0.8) / 0.4), T("Voice Confrontation", 320, 500, 30, BLUE, 700));
  s += G(220, 800, 1, phoneS(0, 0, 0.9, t, { play: 1, thin: 1 })) + op(ease((u - 1.2) / 0.4), G(430, 800, 0.5, headSec(0, 0, 1, t, {})));
  s += op(ease((u - 1.4) / 0.3), T("⚡", 330, 820, 70, ORANGE, 900));
  return s;
});
// 18: تجربة ٢٠١٣: ناس بتسمع أصوات من غير ما تعرف صوت مين
shot(18, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 4; i++) { var x = 110 + i * 140; s += listener(x, 620, 1.05, [OLIVE, BLUE, "#a8434f", "#b5832a"][i], (u - 0.3 - i * 0.25) / 0.4, t); s += qMark(x, 520, (u - 2.0 - i * 0.2) / 0.4, t, 0.4); }
  s += G(320, 880, 1, R(-60, -40, 120, 80, "#3a3f46", 3, 14) + circle(-26, 0, 22, "#6b737a", false, 2) + circle(26, 0, 22, "#6b737a", false, 2)) + waves(320, 840, t, 1, AIR, -90, 60, 140, 3, 4);
  s += numBox("٢٠١٣", 320, 300, (u - 0.6) / 0.4, 30);
  return s;
});
// 19: المفاجأة: صوتهم هما خد نجوم أكتر
shot(19, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 4; i++) { var x = 110 + i * 140; s += listener(x, 620, 1.05, [OLIVE, BLUE, "#a8434f", "#b5832a"][i], 1, t); }
  s += card(70, 300, 500, 90) + T("صوتهم", 470, 360, 28, ORANGE, 800) + stars(250, 345, 5, (u - 0.8) / 0.3, 20);
  s += card(70, 820, 500, 90) + T("غيرهم", 470, 880, 28, GREY, 800) + stars(250, 865, 3, (u - 1.6) / 0.3, 20);
  s += sparkle(240, 345, t, ease((u - 2.2) / 0.4), 5, 120);
  return s;
});
// 20: المشكلة إنك مش متعود: زيزو مبسوط بصوته
shot(20, camMove([300, 480, 1.18], [320, 520, 1.0]), function (u, d, t) {
  var P = POSE.PHONE2, s = living(t) + zizoP(t, P, {}), h = handPt(P);
  s += phoneS(h[0] + 20, h[1] - 30, 0.42, t, { play: 1, thin: 1, rot: -8 });
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.6 + i / 3, 0, 1); s += op(ease((u - 1.6) / 0.4) * (1 - q), heart(h[0] + 60 + (i - 1) * 40, h[1] - 120 - q * 140, 0.6, "#e0424b")); }
  s += tag("مش متعود", 470, 230, (u - 2.2) / 0.4, OLIVE, 30);
  return s;
});
// 21: بيتهوفن قدام البيانو بيعض على عصاية معدن
var BEX = 150, BES = 2.6, BEY = FY - 44 * BES - 20;
shot(21, camMove([340, 560, 1.0], [330, 600, 1.12]), function (u, d, t) {
  var P = POSE.SIT, s = living(t) + piano(330, t);
  s += R(BEX - 70, BEY + 10, 140, 26, "#6b4a32", 2.4, 4) + line(BEX - 50, BEY + 36, BEX - 50, FY, INK, 8) + line(BEX + 50, BEY + 36, BEX + 50, FY, INK, 8);
  s += person(BEX, BEY, BES, P, { who: "zizo", sh: "#2f3a4f", shD: "#232c3d", pa: "#3a332d", paD: "#2a2520" });
  var C = jw(BEX, BEY, BES, P, "C"); for (var w = 0; w < 9; w++) { var a = Math.PI * (0.85 + w * 0.13); s += circle(C[0] + Math.cos(a) * 34 - 4, C[1] - 10 + Math.sin(a) * 30, 15 + 4 * hash(w), "#6b5a4e", false, 1.6); }
  s += line(C[0] + 10, C[1] + 28, C[0] + 34, C[1] + 30, "#fbfaf2", 9);
  var m = mouthAt(BEX, BEY, BES, P), rk = ease((u - 0.8) / 0.6), ex = lerp(m[0], 400, rk);
  s += line(m[0], m[1], ex, lerp(m[1], FY - 330, rk), INK, 9) + line(m[0], m[1], ex, lerp(m[1], FY - 330, rk), "#b9bcc0", 5);
  s += notes(560, FY - 440, t, ease((u - 1.4) / 0.4), INK);
  s += label((m[0] + 400) / 2, (m[1] + FY - 330) / 2, 330, 420, "عصاية معدن", GREY, ease((u - 1.8) / 0.6), 26);
  s += tag("بيتهوفن", 170, 260, (u - 0.3) / 0.4, ORANGE, 30);
  return s;
});
// 22: قطاع راس بيتهوفن: الاهتزاز من العصاية للفك للقوقعة
shot(22, camMove([340, 600, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var s = paper() + headSec(HX - 40, HY, HS, t, { xr: 1, wild: 1, rod: ease((u - 0.2) / 0.5), bone: ease((u - 0.8) / 1.6), coch: ease((u - 2.4) / 0.5) });
  s += notes(560, 420, t, 1, INK);
  s += label(HX - 40 + 120 * HS, HY + 194 * HS, 200, 990, "عضم الفك", BONEC, ease((u - 1.2) / 0.6), 26);
  s += tag("نفس الطريق", 170, 260, (u - 2.8) / 0.4, BONEC, 28);
  return s;
});
