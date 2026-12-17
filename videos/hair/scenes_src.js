// زراعة الشعر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمتين مشتركتين: قطاع فروة الراس scalpSec() (السطور 2–3 و9 و13–14 و17–18 و20) والراس من الجنب headSide() (1 و4–7 و19).
var EPI = "#efc3a5", DERM = "#f6dccb", FAT = "#f3e2a8", FATD = "#e3cc82", SHEATH = "#f7d9c2", BULB = "#e9b394", PAP = "#c9483e", HAIR = "#2e241e", VES = "#c9483e", VESL = "#e98a7f", DHTC = "#d0453c", SAL = "#cfe6ee", SALD = "#9cc6d6", SEPIAC = "#c9a877", SEPD = "#8a6a43", NOW = "#e6eef0", GREENG = "#7f9a46";

function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
function dhtDot(x, y, k, lab) { if (k <= 0) return ""; return op(k, circle(x, y, 9, DHTC, false, 1.6) + (lab ? T("DHT", x, y - 14, 15, DHTC, 900) : "")); }

// ══════════════ القطاع المشترك: فروة الراس من الجنب ══════════════
// السطح عند SY، بشرة، أدمة، دهون، عضمة الجمجمة. البصيلات مايلة (الشعر بيطلع مايل لليمين).
// o: t، fol(i) بترجع حالة كل بصيلة {m: انكماش 0..1، gone: مش موجودة، g: مزروعة (خضرا)، shed: الشعرة وقعت، grow: طول الشعرة 0..1، lift: البصيلة بتطلع لبره 0..1، ins: بتدخل في فتحة 0..1، sleep}
//    dht (هرمون في الدم)، bounce (الهرمون بيرتد)، punch {i, k: نزول الإبرة، spin}، slits [{x, k, a: زاوية}]، guide (خطوط الاتجاه)، wrong (فتحة واقفة غلط)
var SY = 430, FX = [30, 120, 210, 300, 390, 480, 570], FA = -66, HA = -58;
function fdir(a) { var r = a * Math.PI / 180; return [Math.cos(r), Math.sin(r)]; }
function follicle(x, st, o, i) {
  var t = o.t || 0, m = st.m || 0, d = fdir(FA), h = fdir(HA), Ld = 230 * (1 - 0.55 * m), lift = st.lift || 0, ins = st.ins == null ? 1 : st.ins;
  var off = lift * 300 + (1 - ins) * 260, ox = d[0] * off, oy = d[1] * off;   // الوحدة بتتحرك على محورها
  var sx = x + ox, sy = SY + oy, bx = sx - d[0] * Ld, by = sy - d[1] * Ld, w = 30 * (1 - 0.5 * m), col = st.g ? "#dfe9c6" : SHEATH, line_ = st.g ? OLIVE : INK, g = "";
  // الغلاف حوالين الجذر
  g += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(bx) + ' ' + f(by) + '" stroke="' + line_ + '" stroke-width="' + f(w + 3) + '" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(bx) + ' ' + f(by) + '" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round"/>';
  // البصيلة والحليمة
  var br = 26 * (1 - 0.6 * m);
  g += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(br * 0.8) + '" ry="' + f(br) + '" transform="rotate(' + f(FA + 90) + ' ' + f(bx) + ' ' + f(by) + ')" fill="' + (st.g ? "#cfe0a8" : BULB) + '" stroke="' + line_ + '" stroke-width="2.2"/>';
  g += circle(bx - d[0] * br * 0.35, by - d[1] * br * 0.35, br * 0.32, st.sleep ? "#b98b7a" : PAP, false, 1.2);
  if (st.sleep) g += op(0.35 + 0.25 * Math.sin(t * 2.4), '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(br * 1.5) + '" ry="' + f(br * 1.7) + '" fill="url(#glowW)"/>');
  // الشعرة جوه الجذر وبره الجلد
  var hw = 7 * (1 - 0.65 * m), Lh = (st.shed ? 0 : 1) * 190 * (1 - 0.85 * m) * (st.grow == null ? 1 : st.grow);
  g += '<path d="M' + f(bx + d[0] * br * 0.5) + ' ' + f(by + d[1] * br * 0.5) + ' L' + f(sx) + ' ' + f(sy) + '" stroke="' + HAIR + '" stroke-width="' + f(hw) + '" stroke-linecap="round" opacity="' + (st.shed ? 0.25 : 1) + '"/>';
  if (Lh > 2) { var sway = Math.sin(t * 1.6 + i) * 6 * (Lh / 190), ex = sx + h[0] * Lh + sway, ey = sy + h[1] * Lh; g += '<path d="M' + f(sx) + ' ' + f(sy) + ' Q' + f(sx + h[0] * Lh * 0.55) + ' ' + f(sy + h[1] * Lh * 0.55) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + HAIR + '" stroke-width="' + f(hw) + '" fill="none" stroke-linecap="round"/>'; }
  return g;
}
function scalpSec(o) {
  o = o || {}; var t = o.t || 0, g = paper();
  var top = SY, eB = SY + 34, dB = SY + 270, fB = SY + 380, bT = SY + 400, bB = SY + 490;
  // الطبقات
  g += R(-600, dB, 1840, fB - dB, FAT, 0) + '<rect x="-600" y="' + dB + '" width="1840" height="' + (fB - dB) + '" fill="url(#hatch)" opacity=".35"/>';
  for (var k = 0; k < 14; k++) g += E(-80 + k * 64 + (k % 2) * 20, dB + 40 + (k % 3) * 28, 26, 18, FATD, 1.2);
  g += R(-600, eB, 1840, dB - eB, DERM, 0);
  g += R(-600, bT, 1840, bB - bT, BONE, 0) + '<rect x="-600" y="' + bT + '" width="1840" height="' + (bB - bT) + '" fill="url(#hatch)" opacity=".7"/>' + line(-600, bT, 1240, bT, INK, 2.4) + line(-600, bB, 1240, bB, INK, 2.4);
  g += R(-600, fB, 1840, bT - fB, "#e7d7c6", 0);
  // وعاء دموي في الأدمة العميقة + فروع للبصيلات
  var vy = SY + 236;
  g += '<path d="M-600 ' + vy + ' L1240 ' + vy + '" stroke="' + INK + '" stroke-width="15"/><path d="M-600 ' + vy + ' L1240 ' + vy + '" stroke="' + VES + '" stroke-width="11"/>';
  // البصيلات
  FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (!st || st.gone) { if (st && st.hole) g += hole(x, st.hole); return; } g += follicle(x, st, o, i); });
  // البشرة فوق كل حاجة (عشان الجذور تبان طالعة منها)
  var d = "M-600 " + top;
  for (var x = -600; x <= 1240; x += 20) d += " L" + x + " " + f(top + 2 * Math.sin(x / 9));
  d += " L1240 " + eB + " L-600 " + eB + " Z";
  g += '<path d="' + d + '" fill="' + EPI + '" opacity=".92" stroke="' + INK + '" stroke-width="2.2"/>';
  FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (st && !st.gone && (st.lift || 0) < 0.05 && (st.ins == null || st.ins > 0.95)) { var w = 30 * (1 - 0.5 * (st.m || 0)); g += R(x - w / 2, top - 2, w, eB - top + 2, st.g ? "#dfe9c6" : SHEATH, 0) + follicleTop(x, st, o, i); } });
  // الهرمون
  if (o.dht > 0) {
    for (var j = 0; j < 9; j++) { var p = wrap(t * 70 + j * 90, -120, 760); g += dhtDot(p, vy, o.dht, j % 3 === 0); }
    FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (!st || st.gone) return; var dd = fdir(FA), Ld = 230 * (1 - 0.55 * (st.m || 0)), bx = x - dd[0] * Ld, by = SY - dd[1] * Ld;
      var p = ((t * 0.6 + i * 0.27) % 1), yy = lerp(vy, by + 20, p);
      if (o.bounce && st.g) { var q = p < 0.6 ? p / 0.6 : 1 - (p - 0.6) / 0.4; yy = lerp(vy, by + 34, q); g += dhtDot(bx, yy, o.dht, false) + (p > 0.55 && p < 0.75 ? op(o.dht, T("✕", bx + 26, by + 40, 26, OLIVE, 900)) : ""); }
      else g += line(bx, vy, bx, by + 18, VESL, 3, ' opacity=".7"') + dhtDot(bx, yy, o.dht * (p < 0.92 ? 1 : 0), false);
    });
  }
  // فتحات في الجلد
  (o.slits || []).forEach(function (s) { if (s.k <= 0) return; var a = s.a == null ? FA : s.a, dd = fdir(a), L_ = 70 * ease(s.k); g += '<path d="M' + f(s.x) + ' ' + f(SY - 2) + ' L' + f(s.x - dd[0] * L_) + ' ' + f(SY - dd[1] * L_) + '" stroke="#7a2c26" stroke-width="7" stroke-linecap="round"/>' + op(s.k, circle(s.x, SY, 6, "#a3423a", false, 1.2)); });
  // الإبرة المجوفة
  if (o.punch) g += punchTool(o.punch, t);
  if (o.guide) g += guides(o.guide, t);
  return g;
}
function follicleTop(x, st, o, i) { var h = fdir(HA), hw = 7 * (1 - 0.65 * (st.m || 0)); return st.shed ? "" : line(x, SY + 36, x + h[0] * 4, SY - 4, HAIR, hw); }
function hole(x, k) { var d = fdir(FA), L_ = 220; return op(k, '<path d="M' + f(x) + ' ' + f(SY) + ' L' + f(x - d[0] * L_) + ' ' + f(SY - d[1] * L_) + '" stroke="#c98f7c" stroke-width="22" stroke-linecap="round" opacity=".55"/>'); }
// الإبرة: أنبوبة مجوفة على محور البصيلة i. k: قد إيه نزلت، spin: بتلف
function punchTool(p, t) {
  var x = FX[p.i], d = fdir(FA), dep = 250 * ease(p.k), sx = x - d[0] * (dep - 260), sy = SY - d[1] * (dep - 260), ex = x - d[0] * dep, ey = SY - d[1] * dep;
  var nx = -d[1], ny = d[0], r = 26, g = "";
  var c1 = [sx + nx * r, sy + ny * r], c2 = [ex + nx * r, ey + ny * r], c3 = [ex - nx * r, ey - ny * r], c4 = [sx - nx * r, sy - ny * r];
  g += '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c4[0]) + ' ' + f(c4[1]) + ' Z" fill="#d7dde0" opacity=".55" stroke="' + INK + '" stroke-width="2.4"/>';
  // خطوط اللف
  var sp = p.spin ? t * 3 : 0;
  for (var k = 0; k < 6; k++) { var q = ((k / 6 + sp) % 1), ax = lerp(sx, ex, q), ay = lerp(sy, ey, q); g += line(ax + nx * r, ay + ny * r, ax - nx * r * 0.3, ay - ny * r * 0.3 + 6, "#8b9499", 1.6, ' opacity=".7"'); }
  g += line(c2[0], c2[1], c3[0], c3[1], ORANGE, 3);
  // سنون في الطرف
  g += '<path d="M' + f(c2[0]) + ' ' + f(c2[1]) + ' l' + f(d[0] * 12) + ' ' + f(d[1] * 12 + 6) + ' M' + f(c3[0]) + ' ' + f(c3[1]) + ' l' + f(d[0] * 12) + ' ' + f(d[1] * 12 + 6) + '" stroke="' + INK + '" stroke-width="2"/>';
  // المقبض فوق
  g += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(sx + d[0] * 160) + ' ' + f(sy + d[1] * 160) + '" stroke="' + INK + '" stroke-width="40" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(sx + d[0] * 160) + ' ' + f(sy + d[1] * 160) + '" stroke="#7d8a93" stroke-width="34" stroke-linecap="round"/>';
  return g;
}
function guides(k, t) { var g = "", h = fdir(HA); FX.forEach(function (x, i) { var p = clamp(k * 3 - i * 0.3); if (p <= 0) return; g += '<path d="M' + f(x) + ' ' + f(SY) + ' L' + f(x + h[0] * 200 * p) + ' ' + f(SY + h[1] * 200 * p) + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 8" fill="none"/>'; }); return g; }

// ══════════════ الراس من الجنب (الوش لليمين) ══════════════
// o: t، top (شعر فوق 0..1)، donor (المنطقة المانحة منوّرة)، dots (فتحات الاستخراج 0..1)، imp (الزرع قدام 0..1)، dht (هرمون نازل)، shield (درع على المنطقة اللي ورا)، eyes، smile، numb (البنج)
var HEADP = "M-150 -10 C-160 -120 -60 -195 20 -190 C110 -188 160 -120 162 -40 C163 -10 160 5 168 22 L194 72 L172 84 C174 94 178 100 173 108 C177 118 171 126 166 132 C170 150 158 168 130 172 C100 176 70 168 50 150 C0 150 -40 132 -80 112 C-130 92 -150 50 -150 -10 Z";
var FRINGE = "M58 -58 C30 -84 -60 -112 -132 -82 C-162 -44 -160 22 -142 62 C-122 92 -92 110 -72 112 C-82 70 -64 32 -30 6 C-12 -6 18 -4 34 8 L44 40 C52 20 56 -10 58 -58 Z";
var TOPH = "M150 -88 C128 -168 30 -200 -50 -184 C-112 -170 -146 -126 -148 -70 L-128 -86 C-70 -112 20 -86 58 -60 C90 -80 122 -84 150 -88 Z";
var DONOR = "M48 -46 C20 -70 -60 -96 -124 -70 C-150 -36 -148 18 -132 52 C-114 80 -92 96 -76 98 C-84 62 -66 28 -34 4 C-14 -8 16 -8 36 4 C42 -14 46 -30 48 -46 Z";
function hairStrokes(seed, pts, col) { var s = ""; pts.forEach(function (p, i) { s += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' q' + f(6 + hash(seed + i) * 6) + ' -6 ' + f(12 + hash(seed + i) * 8) + ' -2" stroke="' + (col || "#5a4636") + '" stroke-width="1.6" fill="none"/>'; }); return s; }
function donorPts(n) { var P = []; for (var i = 0; i < n; i++) { var a = 0.15 + 0.7 * hash(i * 3.1), r = 0.25 + 0.6 * hash(i * 7.7 + 1); var ang = lerp(-2.25, -4.0, a); P.push([-40 + Math.cos(ang) * (60 + 60 * r) * 1.1, 0 + Math.sin(ang) * (60 + 60 * r) * 0.9]); } return P; }
function topPts(n) { var P = []; for (var i = 0; i < n; i++) { var a = hash(i * 5.3 + 2), r = hash(i * 2.9 + 4); P.push([lerp(140, -60, a) + r * 10, lerp(-120, -170, Math.sin(a * Math.PI)) + r * 28]); } return P; }
function headSide(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "";
  g += shape("M-70 100 L-64 300 L104 300 L92 150 Z", SKINB, false, 2.4) + '<path d="M-70 100 L-64 300 L104 300 L92 150 Z" fill="url(#hatch)" opacity=".3"/>';
  g += shape(HEADP, SKINB, false, 2.8);
  g += '<path d="M-120 60 C-100 110 -40 140 40 148" stroke="#e3a98a" stroke-width="6" fill="none" opacity=".5"/>';
  // الوش
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += '<path d="M118 -6 q12 -9 26 0 q-13 8 -26 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(134, -5, 5, "#3a2a20", false, 0);
  else g += '<path d="M118 -4 q13 8 26 -1" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += '<path d="M114 -24 q18 -8 36 -2" stroke="#3a2e26" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += o.smile ? '<path d="M150 118 q12 8 22 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<path d="M152 116 q10 2 20 -1" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
  // الودن
  g += E(4, 22, 22, 34, SKINB, 2.4) + '<path d="M4 2 q12 6 8 24 q-4 12 -12 10" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الشعر اللي ورا وعلى الجناب (ثابت)
  g += shape(FRINGE, "#3a2e26", false, 2.2) + hairStrokes(3, [[-120, -50], [-140, 0], [-120, 50], [-90, 80], [-60, -80], [-10, -70], [20, -40], [-100, -10]], "#6a5444");
  // الشعر اللي فوق
  var tp = o.top == null ? 0.15 : o.top;
  if (tp > 0) g += op(tp, shape(TOPH, "#3a2e26", false, 2.2) + hairStrokes(9, [[120, -120], [80, -160], [20, -176], [-40, -170], [-100, -140], [60, -110]], "#6a5444"));
  if (o.shine !== 0) g += op(1 - tp, '<path d="M40 -170 q50 0 80 40" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>');
  // المنطقة المانحة
  if (o.donor > 0) g += op(o.donor, '<path d="' + DONOR + '" fill="' + GREENG + '" opacity="' + f(0.35 + 0.15 * Math.sin(t * 3)) + '"/><path d="' + DONOR + '" fill="none" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="12 8"/>');
  if (o.shield > 0) g += op(o.shield, '<path d="M-176 -60 C-196 0 -186 70 -150 120" stroke="' + OLIVE + '" stroke-width="10" fill="none" stroke-linecap="round"/>');
  // فتحات الاستخراج الصغيرة
  if (o.dots > 0) { var P = donorPts(60), n = Math.floor(P.length * clamp(o.dots)); for (var i = 0; i < n; i++) g += circle(P[i][0], P[i][1], 3.2, "#e9b9a0", false, 1); }
  // الزرع قدام
  if (o.imp > 0) { var Q = topPts(70), m = Math.floor(Q.length * clamp(o.imp)); for (var j = 0; j < m; j++) g += line(Q[j][0], Q[j][1], Q[j][0] + 7, Q[j][1] - 9, "#3a2e26", 2.6); }
  // الهرمون نازل على فوق وقدام
  if (o.dht > 0) for (var k = 0; k < 10; k++) { var p = (t * 0.45 + k / 10) % 1, xx = lerp(-180, 170, hash(k * 4.4)), y0 = -320, yy = lerp(y0, -150 - (xx > -60 ? 20 : 0), p);
    var back = xx < 30 && xx > -170, hit = p > 0.85;
    if (back && o.shield > 0) { var q = p < 0.7 ? p / 0.7 : 1 - (p - 0.7) / 0.3 * 0.6; yy = lerp(y0, -120, q); }
    g += dhtDot(xx, yy, o.dht * (hit && !back ? 1 - (p - 0.85) / 0.15 : 1), k % 4 === 0); }
  if (o.numb > 0) g += op(o.numb, sparkle(-70, 10, t, 1, 6, 70));
  return G(x, y, s, g);
}

// ══════════════ وحدة شعر (جذر + شعرات) لوحدها ══════════════
function graft(x, y, s, n, rot, green) {
  var g = shape("M-14 0 C-16 -40 -12 -80 -10 -110 L10 -110 C12 -80 16 -40 14 0 C14 14 8 22 0 22 C-8 22 -14 14 -14 0 Z", green ? "#dfe9c6" : SHEATH, false, 2.2);
  g += E(0, 8, 12, 14, green ? "#cfe0a8" : BULB, 2) + circle(0, 12, 5, PAP, false, 1);
  for (var i = 0; i < n; i++) { var dx = (i - (n - 1) / 2) * 7; g += '<path d="M' + f(dx * 0.4) + ' 0 L' + f(dx * 0.6) + ' -110 Q' + f(dx * 1.4 + 10) + ' -170 ' + f(dx * 2.2 + 26) + ' -220" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  return G(x, y, s, g, rot || 0);
}
// الإبرة لوحدها كبيرة (منظر جانبي)
function punchBig(x, y, s, t) {
  var g = R(-26, -330, 52, 200, "#7d8a93", 2.6, 10) + '<rect x="-26" y="-330" width="52" height="200" fill="url(#hatch)" opacity=".5"/>';
  g += R(-12, -130, 24, 120, "#d7dde0", 2.4) + line(-4, -126, -4, -20, "#fff", 2, ' opacity=".8"');
  g += '<path d="M-12 -10 L-12 0 L-6 -6 L0 2 L6 -6 L12 0 L12 -10" fill="#d7dde0" stroke="' + INK + '" stroke-width="2"/>';
  for (var k = 0; k < 5; k++) { var q = (k / 5 + t * 0.8) % 1; g += line(-12, -128 + q * 110, 12, -120 + q * 110, "#8b9499", 1.5, ' opacity=".7"'); }
  return G(x, y, s, g);
}
// طبق المحلول
function dish(x, y, s, t, n, ice) {
  var g = E(0, 30, 200, 52, "#c9d3d6", 3) + E(0, 10, 190, 46, SAL, 2.4);
  g += '<path d="M-170 6 q40 -8 80 0 t80 0 t80 0 t80 0" stroke="#fff" stroke-width="2.4" fill="none" opacity="' + f(0.5 + 0.3 * Math.sin(t * 3)) + '"/>';
  for (var i = 0; i < n; i++) { var a = hash(i * 3.7), b = hash(i * 9.1 + 2); g += G(lerp(-140, 140, a), lerp(-4, 28, b), 0.3, graft(0, 0, 1, 1 + (i % 4), 80 + b * 30)); }
  g += '<ellipse cx="0" cy="10" rx="190" ry="46" fill="' + SAL + '" opacity=".5"/>';
  if (ice) for (var k = 0; k < 3; k++) g += T("❄", -120 + k * 120, -60 - 8 * Math.sin(t * 2 + k), 40, BLUE, 700);
  return G(x, y, s, g);
}
// الراس من قدام (لخط الشعر)
function headFront(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "";
  g += shape("M-60 150 L-70 300 L70 300 L60 150 Z", SKINB, false, 2.4);
  g += E(-150, 20, 26, 44, SKINB, 2.4) + E(150, 20, 26, 44, SKINB, 2.4);
  g += shape("M0 -210 C100 -210 150 -130 150 -30 C150 70 110 170 0 190 C-110 170 -150 70 -150 -30 C-150 -130 -100 -210 0 -210 Z", SKINB, false, 2.8);
  // جناب
  g += shape("M-150 -40 C-158 -100 -140 -150 -110 -170 C-120 -120 -124 -80 -132 -10 Z", "#3a2e26", false, 2) + shape("M150 -40 C158 -100 140 -150 110 -170 C120 -120 124 -80 132 -10 Z", "#3a2e26", false, 2);
  // عيون وحواجب ومناخير وبق
  g += '<path d="M-78 10 q22 -14 44 0 q-22 12 -44 0 Z M34 10 q22 -14 44 0 q-22 12 -44 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(-56, 10, 6, "#3a2a20", false, 0) + circle(56, 10, 6, "#3a2a20", false, 0);
  g += '<path d="M-84 -18 q28 -12 54 -2 M30 -20 q28 -10 54 2" stroke="#3a2e26" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M0 20 L-12 76 Q0 84 12 76" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-34 120 q34 18 68 0" stroke="#9a5a4a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  // خط الشعر: وحدات شعرة واحدة في الحرف، وورا وحدات أكتر
  var line1 = [], k1 = clamp(o.front || 0), k2 = clamp(o.back || 0);
  for (var i = 0; i < 22; i++) { var a = i / 21, xx = lerp(-118, 118, a), yy = -112 - 30 * Math.sin(a * Math.PI) + 6 * Math.cos(a * 12); line1.push([xx, yy]); }
  for (var r = 1; r < 3; r++) for (var j = 0; j < 16; j++) { var b = j / 15, p = ((r - 1) * 16 + j) / 32; if (p > k2) continue; var bx = lerp(-100, 100, b) + (r % 2) * 6, by = -112 - 30 * Math.sin(b * Math.PI) - r * 18; var n = r + 1; for (var q = 0; q < n; q++) g += line(bx + q * 4 - 4, by, bx + q * 4, by - 12, "#3a2e26", 2.2); }
  line1.forEach(function (p, i) { if (i / 22 >= k1) return; g += line(p[0], p[1], p[0] + 2, p[1] - 12, "#3a2e26", 2.2) + op(o.dotHL || 0, circle(p[0], p[1] + 2, 3, ORANGE, false, 0)); });
  return G(x, y, s, g);
}
function clockC(x, y, r, frac, t) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3.4); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.94, y + Math.sin(b) * r * 0.94, INK, 2.6); } s += line(x, y, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, INK, 6) + line(x, y, x + Math.cos(a * 12) * r * 0.8, y + Math.sin(a * 12) * r * 0.8, ORANGE, 3.4) + circle(x, y, 6, INK, false, 0); return s; }
function mirror(x, y, w, h) { return R(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, "#8a6a43", 2.6, 10) + R(x - w / 2, y - h / 2, w, h, "#dfe9ee", 2.2, 6) + '<path d="M' + f(x - w / 2 + 20) + ' ' + f(y - h / 2 + 60) + ' l60 -50 M' + f(x - w / 2 + 20) + ' ' + f(y - h / 2 + 110) + ' l90 -80" stroke="#fff" stroke-width="6" opacity=".7"/>'; }
function chair(x, y, s) { return G(x, y, s, shape("M-120 0 L80 -10 L90 20 L-110 30 Z", "#5e7d8c", true, 2.4) + shape("M-120 0 L-170 -160 L-140 -170 L-96 4 Z", "#5e7d8c", true, 2.4) + R(-20, 24, 20, 120, "#9aa3a8", 2.2) + R(-80, 140, 140, 16, "#9aa3a8", 2.2, 6)); }
function syringe(x, y, s, rot, k) { return G(x, y, s, R(0, -12, 120, 24, "#e9f1f3", 2.2, 4) + R(120, -18, 14, 36, "#9aa3a8", 2) + R(134, -4, 60, 8, "#b9bcc0", 1.6) + R(6, -10, 80 * (1 - (k || 0)), 20, "#bfe0ea", 0) + line(-6, 0, -50, 0, INK, 2.4), rot); }
function sepiaCard() { return '<rect x="-600" y="-600" width="1840" height="2400" fill="#efe2c4"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".25"/>'; }
function skyline(x, y, s) { var g = "", B = [[-260, 140], [-210, 220], [-160, 170], [-110, 300], [-60, 200], [-10, 360], [40, 240], [90, 190], [140, 280], [190, 160], [240, 210]]; B.forEach(function (b, i) { g += R(b[0], -b[1], 46, b[1], i === 5 ? "#9aa3a8" : "#b8b0a0", 2.2) + '<rect x="' + b[0] + '" y="' + (-b[1]) + '" width="46" height="' + b[1] + '" fill="url(#hatch)" opacity=".4"/>'; for (var w = 0; w < b[1] / 40 - 1; w++) g += R(b[0] + 10, -b[1] + 20 + w * 40, 8, 12, "#f2d98a", 0) + R(b[0] + 28, -b[1] + 20 + w * 40, 8, 12, "#f2d98a", 0); }); g += '<path d="M-10 -360 L13 -420 L36 -360" fill="#9aa3a8" stroke="' + INK + '" stroke-width="2"/>'; return G(x, y, s, g); }
function blast(x, y, s, t, k) { if (k <= 0) return ""; var g = "", P = []; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283, r = i % 2 ? 50 : 100 + 10 * Math.sin(t * 9 + i); P.push([Math.cos(a) * r, Math.sin(a) * r]); } g += shape(poly(P) + " Z", "#e8a24a", false, 2.6) + circle(0, 0, 40, "#f2d98a", false, 2); return G(x, y, s * pop(k), g); }

// ══════════════ المشاهد ══════════════
var PT = { who: "bald", shirt: "#7a9a6a", shirtD: "#5e7d52", tee: 1, collar: 0 };   // المريض: صلعة من فوق، تيشيرت أخضر
var DOCO = { who: "fikri", shirt: "#6f9f94", shirtD: "#4f7d72", pants: "#4f7d72", pantsD: "#3e665c", tee: 1, collar: 0 };   // فكري الدكتور بلبس العمليات

// 0: المريض قدام المراية بيبص على مقدمة راسه
shot(0, camMove([330, 520, 1.0], [330, 470, 1.15]), function (u, d, t) {
  var g = paper() + R(-600, 860, 1840, 600, "#e6d6b6", 0) + line(-600, 860, 1240, 860, INK, 3);
  g += mirror(500, 560, 220, 460);
  var P = reach(250, 830, 3.4, POSE.STAND, false, 300, 530, 1);
  g += clipD("M390 330 H610 V790 H390 Z", person(560, 830, 3.4, POSE.STAND, Object.assign({ flip: 1 }, PT)));
  g += person(250, 830, 3.4, P, PT);
  g += ring(282, 512, 50, t, ease((u - 0.6) / 0.8)) + qMark(110, 380, (u - 1.4) / 0.6, t, 0.7);
  return g;
});
// 1: سهم من ورا لقدام + علامة طول العمر
shot(1, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var g = paper() + headSide(300, 560, 1.25, { t: t, top: 0.1, donor: ease(u / 0.6) * 0.6 });
  var A = [[180, 540], [190, 300], [330, 250], [460, 330]], p = ease((u - 0.3) / 1.2);
  if (p > 0) { var pts = []; for (var i = 0; i <= 20; i++) pts.push(along(A, i / 20 * p)); g += '<path d="' + smooth(pts) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="16 10" fill="none" stroke-linecap="round"/>'; var e = along(A, p); g += circle(e[0], e[1], 12, ORANGE, false, 2); }
  g += tag("طول العمر؟", 320, 900, (u - 1.6) / 0.6, ORANGE, 34) + qMark(520, 170, (u - 1.2) / 0.6, t, 0.6);
  return g;
});
// 2: القطاع: هرمون DHT في الدم واصل للبصيلات
shot(2, camMove([320, 560, 1.15], [320, 600, 1.0]), function (u, d, t) {
  var g = scalpSec({ t: t, dht: ease((u - 0.4) / 0.8), fol: function (i) { return {}; } });
  g += label(300, 220, 470, 140, "شعرة", OLIVE, ease((u - 0.3) / 0.8)) + label(212, 640, 70, 760, "بصيلة", OLIVE, ease((u - 0.8) / 0.8)) + label(560, SY + 236, 470, 960, "الدم", VES, ease((u - 1.2) / 0.8));
  g += nb("DHT", 320, 120, (u - 1.6) / 0.6, 26);
  return g;
});
// 3: البصيلة بتنكمش والشعرة ترفع وتقصر لحد ما تختفي
shot(3, camMove([320, 600, 1.0], [330, 560, 1.25]), function (u, d, t) {
  var k = ease((u - 0.4) / (d - 1.2));
  var g = scalpSec({ t: t, dht: 0.9, fol: function (i) { var m = clamp(k * 1.6 - (6 - i) * 0.08); return m > 0.97 ? { gone: 1 } : { m: m }; } });
  g += tag("بتنكمش", 320, 150, (u - 0.8) / 0.6, ORANGE, 32);
  return g;
});
// 4: المنطقة اللي ورا بين الودنين: الهرمون مش بيأثر فيها
shot(4, camMove([320, 480, 1.0], [280, 520, 1.12]), function (u, d, t) {
  var g = paper() + headSide(330, 600, 1.25, { t: t, top: 0.1, dht: 1, shield: ease((u - 1.6) / 0.6), donor: ease((u - 1.8) / 0.6) });
  g += label(200, 620, 90, 900, "ورا بين الودنين", OLIVE, ease((u - 2.2) / 0.8));
  return g;
});
// 5: تلات رؤوس بدرجات صلع مختلفة، واللي ورا ثابت
shot(5, camPan(300, 340, 520, 1.0), function (u, d, t) {
  var g = paper(), tops = [0.75, 0.35, 0];
  tops.forEach(function (tp, i) { var k = pop((u - 0.2 - i * 0.5) / 0.6); if (k <= 0) return; g += G(130 + i * 190, 380 + (i % 2) * 300, k, headSide(0, 0, 0.7, { t: t + i, top: tp, donor: ease((u - 2.4) / 0.6) })); });
  g += tag("ورا وعلى الجناب ✓", 320, 950, (u - 3) / 0.6, OLIVE, 30);
  return g;
});
// 6: المنطقة المانحة
shot(6, camMove([320, 520, 1.0], [250, 560, 1.3]), function (u, d, t) {
  var g = paper() + headSide(330, 600, 1.25, { t: t, top: 0.1, donor: ease((u - 0.3) / 0.6) });
  g += tag("المنطقة المانحة", 300, 920, (u - 2.4) / 0.6, OLIVE, 34);
  return g;
});
// 7: البنج الموضعي والمريض صاحي
shot(7, camMove([320, 540, 1.0], [300, 520, 1.1]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.2);
  var g = paper() + headSide(340, 580, 1.25, { t: t, top: 0.1, donor: 0.4, numb: ease((u - 1.6) / 0.6), smile: u > 3, eyes: 1 });
  g += syringe(lerp(40, 120, k), lerp(430, 560, k), 1.1, 30, ease((u - 1.6) / 1)) + tag("بنج موضعي", 320, 140, (u - 0.8) / 0.6, BLUE, 30);
  g += tag("صاحي 🙂", 470, 940, (u - 3.4) / 0.6, OLIVE, 30);
  return g;
});
// 8: الإبرة المجوفة أقل من مللي
shot(8, camPush(320, 520, 1.0, 1.12), function (u, d, t) {
  var g = paper() + punchBig(260, 700, 1.6, t);
  g += inset(470, 420, 120, G(0, 0, 1, circle(0, 0, 70, "#d7dde0", false, 6) + circle(0, 0, 54, PAPER, false, 3) + T("مجوفة", 0, 110, 24, INK, 800)), (u - 0.8) / 0.6);
  var k = ease((u - 1.6) / 0.6);
  g += op(k, line(220, 740, 300, 740, ORANGE, 4) + line(220, 726, 220, 754, ORANGE, 4) + line(300, 726, 300, 754, ORANGE, 4)) + nb("أقل من ١ مم", 260, 820, (u - 1.9) / 0.5, 22);
  return g;
});
// 9: الإبرة بتلف حوالين الوحدة وتطلعها بجذرها
shot(9, camMove([320, 520, 1.0], [300, 420, 1.0]), function (u, d, t) {
  var dn = ease((u - 0.2) / 1.2), up = ease((u - 2.0) / 1.4);
  var g = scalpSec({ t: t, fol: function (i) { if (i === 3) return { lift: up }; if (i === 1) return u > 3.4 ? { gone: 1, hole: 1 } : { lift: ease((u - 3.4) / 0.4) }; return {}; }, punch: up < 0.05 ? { i: 3, k: dn, spin: 1 } : null });
  g += tag("بجذرها كاملة", 320, 120, (u - 2.4) / 0.6, OLIVE, 30) + tag("واحدة واحدة", 320, 980, (u - 3.0) / 0.6, ORANGE, 28);
  return g;
});
// 10: وحدات فيها ١ و٢ و٣ و٤ شعرات + FUE
shot(10, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var g = paper();
  for (var n = 1; n <= 4; n++) { var k = pop((u - 0.2 - (n - 1) * 0.4) / 0.5); if (k <= 0) continue; g += G(95 + (n - 1) * 150, 700, k, graft(0, 0, 1.7, n, 0)) + T(ar(n), 95 + (n - 1) * 150, 790, 44, ORANGE, 900); }
  g += nb("FUE", 320, 220, (u - 2.4) / 0.6, 30);
  return g;
});
// 11: المحلول الساقع
shot(11, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var n = Math.floor(clamp(u / 2.2) * 12);
  var g = paper() + dish(320, 620, 1.4, t, n, u > 1.4);
  g += tag("محلول ساقع", 320, 260, (u - 1.2) / 0.6, BLUE, 32);
  return g;
});
// 12: عداد من صفر لأربع آلاف
shot(12, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var c = counter(u, 0.3, d - 0.4, 0, 4000), g = paper();
  g += R(80, 560, 480, 260, "#d9dfe2", 3, 18) + R(96, 576, 448, 228, SAL, 2, 12);
  var n = Math.floor(clamp((u - 0.3) / (d - 0.7)) * 32);
  for (var i = 0; i < n; i++) g += G(130 + (i % 8) * 56, 620 + Math.floor(i / 8) * 50, 0.26, graft(0, 0, 1, 1 + (i % 4), 80));
  g += nb(ar(c.toLocaleString("en-US")), 320, 400, 1, 40) + T("وحدة", 320, 480, 30, INK, 800);
  return g;
});
// 13: فتحات صغيرة في الجلد الأصلع
shot(13, camMove([320, 520, 1.0], [320, 470, 1.15]), function (u, d, t) {
  var S = [60, 160, 250, 350, 440, 530].map(function (x, i) { return { x: x, k: (u - 0.8 - i * 0.35) / 0.4 }; });
  var g = scalpSec({ t: t, fol: function (i) { return { gone: 1 }; }, slits: S });
  g += tag("المنطقة الصلعا", 320, 150, (u - 0.3) / 0.6, ORANGE, 30);
  return g;
});
// 14: الزاوية والاتجاه: فتحة واقفة غلط، والصح مايلة
shot(14, camMove([320, 500, 1.0], [320, 460, 1.1]), function (u, d, t) {
  var S = [60, 160, 250, 350, 440, 530].map(function (x, i) { return { x: x, k: 1 }; });
  S.push({ x: 600, k: (u - 2.4) / 0.4, a: -90 });
  var g = scalpSec({ t: t, fol: function (i) { return { gone: 1 }; }, slits: S, guide: ease((u - 0.4) / 1.4) });
  g += crossMark(600, SY - 110, 0.8, (u - 2.8) / 0.4) + tag("زاوية واتجاه", 320, 150, (u - 0.6) / 0.6, BLUE, 30);
  return g;
});
// 15: خط الشعر من قدام: شعرة واحدة في الحرف
shot(15, camMove([320, 520, 1.0], [320, 380, 1.35]), function (u, d, t) {
  var g = paper() + headFront(320, 600, 1.4, { t: t, back: ease((u - 0.2) / 1.4), front: ease((u - 1.6) / 1.6), dotHL: ease((u - 2.6) / 0.6) });
  g += inset(470, 200, 100, G(-20, 60, 0.55, graft(0, 0, 1, 1, 0)) + T("١", 50, 40, 44, ORANGE, 900), (u - 2.4) / 0.6);
  return g;
});
// 16: ساعة بتلف بسرعة، وفكري شغال
shot(16, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var g = paper() + R(-600, 880, 1840, 600, "#e6d6b6", 0) + line(-600, 880, 1240, 880, INK, 3);
  var PP = { tr: -160, th1: 10, sh1: 70, th2: 5, sh2: 75, ua1: 20, fa1: 10, ua2: 30, fa2: 20, hd: -20 }, hc = jw(400, 650, 2.2, PP, "C");
  g += chair(420, 700, 1.4) + person(400, 650, 2.2, PP, PT);
  var P = reach(130, 710, 2.2, POSE.STAND, false, hc[0] - 10, hc[1] - 24 + 6 * Math.sin(t * 6), 1);
  g += person(130, 710, 2.2, P, DOCO);
  g += clockC(470, 200, 100, u * 0.9, t) + nb("٦ – ٨ ساعات", 470, 360, (u - 0.6) / 0.5, 22);
  return g;
});
// 17: الشعر المزروع بيقع
shot(17, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var g = scalpSec({ t: t, fol: function (i) { var k = clamp((u - 0.8 - i * 0.15) / 0.5); return { g: 1, shed: k > 0.5 }; } });
  for (var i = 0; i < 7; i++) { var k = clamp((u - 0.8 - i * 0.15) / 1.4); if (k <= 0 || k >= 1) continue; var h = fdir(HA); g += op(1 - k, '<path d="M' + f(FX[i] + 20 * k) + ' ' + f(SY - 100 + 340 * k * k) + ' l' + f(h[0] * 150) + ' ' + f(h[1] * 150) + '" stroke="' + HAIR + '" stroke-width="6" stroke-linecap="round"/>'); }
  g += tag("بيقع!", 320, 130, (u - 1.6) / 0.5, ORANGE, 36) + nb("٢ – ٤ أسابيع", 320, 980, (u - 0.4) / 0.5, 22);
  return g;
});
// 18: البصيلة نايمة تحت الجلد
shot(18, camMove([320, 560, 1.0], [300, 640, 1.3]), function (u, d, t) {
  var g = scalpSec({ t: t, fol: function (i) { return { g: 1, shed: 1, sleep: 1 }; } });
  var dd = fdir(FA); FX.forEach(function (x, i) { if (i % 2) return; g += zzz(x - dd[0] * 230 + 20, SY - dd[1] * 230 - 30, t + i, ease((u - 0.8) / 0.6), BLUE); });
  g += tag("نايمة", 320, 1000, (u - 1.2) / 0.6, BLUE, 32);
  return g;
});
// 19: بعد تلت شهور شعر جديد، والنتيجة بعد سنة
shot(19, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.8));
  var g = paper() + headSide(320, 520, 1.15, { t: t, top: lerp(0.08, 1, ease((k - 0.25) / 0.75)), imp: k < 0.3 ? 1 : 0 });
  g += R(80, 860, 480, 40, "#ece2cc", 2.4, 20) + (k > 0.01 ? R(80, 860, 480 * k, 40, OLIVE, 2.4, 20) : "");
  g += T("٣ شهور", 80 + 480 * 0.25, 940, 24, INK, 800) + line(80 + 480 * 0.25, 852, 80 + 480 * 0.25, 908, INK, 2.4) + T("سنة", 540, 940, 26, ORANGE, 900);
  return g;
});
// 20: الشعر المزروع جايب مقاومته: الهرمون بيرتد
shot(20, camMove([320, 560, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var g = scalpSec({ t: t, dht: ease((u - 0.3) / 0.6), bounce: 1, fol: function (i) { return { g: 1 }; } });
  g += tag("مقاوم للهرمون", 320, 130, (u - 1.2) / 0.6, OLIVE, 30);
  return g;
});
// 21: أوكودا سنة ١٩٣٩
shot(21, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var g = sepiaCard() + R(100, 260, 440, 520, "#e0cfa8", 3, 8) + R(120, 280, 400, 480, "#d6c39a", 2, 4);
  g += person(300, 700, 2.5, reach(300, 700, 2.5, POSE.STAND, false, 420, 470, 1), { who: "doc2", coat: 1, pants: "#5a4b3a", pantsD: "#4a3d30" });
  g += punchBig(432, 470, 0.4, t) + nb("١٩٣٩", 320, 860, (u - 0.6) / 0.5, 30) + tag("شوجي أوكودا", 320, 190, (u - 1.6) / 0.6, SEPD, 30);
  return g;
});
// 22: الحرب، وبعدين اتنست عشرين سنة، ونيويورك ١٩٥٩
shot(22, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var w = clamp(u / 2.2), g = sepiaCard();
  if (u < 2.4) { g += blast(220, 520, 1, t, u / 0.4) + blast(440, 420, 0.8, t, (u - 0.5) / 0.4) + blast(360, 660, 0.7, t, (u - 1.0) / 0.4) + tag("الحرب العالمية التانية", 320, 180, (u - 0.2) / 0.6, ORANGE, 26); }
  else { var k = ease((u - 2.4) / 0.6); g += op(k, skyline(320, 820, 1.2)) + nb("نيويورك ١٩٥٩", 320, 200, (u - 2.8) / 0.5, 26) + numBox("بعد ٢٠ سنة", 320, 960, (u - 2.6) / 0.5, 22); }
  return g;
});
