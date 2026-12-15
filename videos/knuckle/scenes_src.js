// طقطقة الصوابع: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع المفصل المشترك jointSec() بيحكي الكيس والسايل والغاز والفقاعة، والإيد الكبيرة bigHand() من فوق.
var BRAINC = "#e8a5a0";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
// رعشة الكهربا: بيهز الزوايا

// ══════════════ أدوات الفيديو ده ══════════════
var FLUID = "#f3e4a6", FLUIDD = "#e6cf7a", CART = "#bcdbe6", CAPS = "#c98a7a", SOFT = "#f4d6c2", NAIL = "#f6dcd0", GASC = "#7fb7d9", XRAY = "#1f2b33", SEP = "#e2cfa6", SEPD = "#b99c6b", WOOD = "#9a6a3e", RED = "#d0453c";

// ── الإيد الكبيرة من فوق (ضهر الإيد)، الصوابع لفوق، الرسغ عند (0,0). إيد يمين: الإبهام على الشمال ──
// o: xray (عضم جوه)، hot (رقم الصباع اللي مفصله منوّر)، swell (ورم أحمر على مفصل hot)، pull (السبابة بتطول)، crack (خطوط طق عند المفصل)، t
// كل صباع: [x, y] مكان مفصل القاعدة (العُقلة)، الميل بالدرجات، الطول، العرض
var FING = [[-60, -196, -7, 150, 38], [-19, -206, -2, 168, 40], [22, -201, 3, 156, 38], [60, -186, 9, 122, 32]];
// صباع مخروطي بعُقل: من القاعدة (0,0) لفوق
function fingerD(L_, w) { var a = w / 2, b = w * 0.43, c = w * 0.4, j1 = -L_ * 0.5, j2 = -L_ * 0.78; return "M" + f(-a) + " 20 L" + f(-a) + " " + f(j1) + " Q" + f(-a - 1.5) + " " + f(j1 - 6) + " " + f(-b) + " " + f(j1 - 12) + " L" + f(-c) + " " + f(j2) + " L" + f(-c) + " " + f(-L_ + c) + " Q" + f(-c) + " " + f(-L_) + " 0 " + f(-L_) + " Q" + f(c) + " " + f(-L_) + " " + f(c) + " " + f(-L_ + c) + " L" + f(c) + " " + f(j2) + " L" + f(b) + " " + f(j1 - 12) + " Q" + f(a + 1.5) + " " + f(j1 - 6) + " " + f(a) + " " + f(j1) + " L" + f(a) + " 20 Z"; }
function knuckleAt(i) { return [FING[i][0], FING[i][1]]; }
function bigHand(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", xr = o.xray || 0, xray = xr > 0.5, sk = xray ? "#dfe8ec" : SKINB, skD = xray ? "#c9d4d9" : "#e3a98a";
  // الدراع وكُم القميص
  g += shape("M-66 -10 L-62 230 L64 230 L70 -10 Z", sk, false, 2.6) + (xray ? "" : R(-80, 120, 162, 130, SHIRT, 2.6, 8) + R(-80, 120, 162, 22, "#44698c", 2.2, 6));
  // الإبهام (مفصلين)، بيطلع من جنب الكف
  var th = G(-62, -40, 1, '<path d="M-26 0 C-34 -40 -40 -70 -56 -96 C-66 -112 -70 -130 -64 -146 C-58 -160 -40 -160 -32 -146 C-24 -132 -22 -116 -12 -98 C-2 -80 14 -50 22 -20 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + (xray ? "" : '<path d="M-60 -140 C-58 -152 -44 -154 -38 -144 L-40 -126 C-48 -122 -58 -126 -60 -140 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-48 -100 q8 4 16 -2" stroke="' + INK + '" stroke-width="1.5" fill="none" opacity=".5"/>'));
  g += th;
  // الصوابع
  FING.forEach(function (q, i) {
    var L_ = q[3] + (i === 0 ? (o.pull || 0) * 16 : 0), w = q[4], fg = '<path d="' + fingerD(L_, w) + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    if (!xray) {
      fg += '<path d="M' + f(-w * 0.3) + ' ' + f(-L_ + 4) + ' Q0 ' + f(-L_ - 1) + ' ' + f(w * 0.3) + ' ' + f(-L_ + 4) + ' L' + f(w * 0.3) + ' ' + f(-L_ + 28) + ' Q0 ' + f(-L_ + 33) + ' ' + f(-w * 0.3) + ' ' + f(-L_ + 28) + ' Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.6"/>';
      [0.5, 0.78].forEach(function (k, j) { var yy = -L_ * k - (j ? 0 : 12); for (var m = 0; m < 2; m++) fg += '<path d="M' + f(-w * 0.22) + ' ' + f(yy + m * 5) + ' q' + f(w * 0.22) + ' ' + f(-4 + m * 2) + ' ' + f(w * 0.44) + ' 0" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".45"/>'; });
    }
    g += G(q[0], q[1], 1, fg, q[2]);
  });
  // الكف (ضهر الإيد)
  g += '<path d="M-70 0 C-74 -40 -88 -80 -92 -120 C-96 -160 -90 -196 -78 -208 C-60 -222 -40 -218 -20 -224 C4 -228 30 -222 44 -214 C64 -206 82 -200 86 -176 C92 -130 84 -60 72 0 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  if (!xray) {
    g += '<path d="M-70 0 C-74 -40 -88 -80 -92 -120 C-96 -160 -90 -196 -78 -208 C-60 -222 -40 -218 -20 -224 C4 -228 30 -222 44 -214 C64 -206 82 -200 86 -176 C92 -130 84 -60 72 0 Z" fill="url(#hatch)" opacity=".18"/>';
    FING.forEach(function (q) { g += '<path d="M' + f(q[0] * 0.35) + ' -20 Q' + f(q[0] * 0.7) + ' -110 ' + f(q[0]) + ' ' + f(q[1] + 14) + '" stroke="' + skD + '" stroke-width="2.4" fill="none" opacity=".7"/>' + '<path d="M' + f(q[0] - 12) + ' ' + f(q[1] + 6) + ' q12 -9 24 0" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".55"/>'; });
  }
  // العضم (أشعة)
  if (xr > 0) {
    var b = "", bn = function (x1, y1, x2, y2, w) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" stroke-linecap="round"/><path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + BONE + '" stroke-width="' + f(w) + '" stroke-linecap="round"/>'; };
    for (var c = 0; c < 6; c++) b += circle(-40 + (c % 3) * 34 + (c > 2 ? 8 : 0), -14 - (c > 2 ? 26 : 0), 13, BONE, false, 2);   // عضم الرسغ
    FING.forEach(function (q, i) {
      var L_ = q[3] + (i === 0 ? (o.pull || 0) * 16 : 0), bw = q[4] * 0.4;
      b += bn(q[0] * 0.5, -52, q[0], q[1] + 4, bw + 2);
      var ph = bn(0, -6, 0, -L_ * 0.47, bw) + bn(0, -L_ * 0.53, 0, -L_ * 0.75, bw * 0.92) + bn(0, -L_ * 0.81, 0, -L_ + 10, bw * 0.85);
      b += G(q[0], q[1], 1, ph, q[2]);
    });
    b += G(-62, -40, 1, bn(-6, -6, -30, -76, 14) + bn(-40, -94, -50, -132, 12));
    g += op(xr, b);
  }
  var hq = FING[o.hot || 0];
  if (o.hot != null) { var gl = 0.6 + 0.4 * Math.sin(t * 6); g += op(o.hotK == null ? 1 : o.hotK, op(0.35, circle(hq[0], hq[1], 24 + 6 * gl, ORANGE, false, 0)) + circle(hq[0], hq[1], 12, "#ffd27a", false, 2)); }
  if (o.swell) { var p = 1 + 0.08 * Math.sin(t * 7); g += op(o.swell, '<ellipse cx="' + f(hq[0]) + '" cy="' + f(hq[1]) + '" rx="' + f(32 * p) + '" ry="' + f(28 * p) + '" fill="' + RED + '" opacity=".55" stroke="' + RED + '" stroke-width="3"/>'); }
  if (o.crack) g += crackLines(hq[0], hq[1] - 4, t, o.crack, 0.8);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// خطوط "طق!" حوالين نقطة
function crackLines(x, y, t, k, s) { k = clamp(k); if (k <= 0) return ""; var g = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + 0.2, r0 = 30 + k * 10, r1 = r0 + 26 * k; g += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, ORANGE, 5); } return op(k, G(x, y, s || 1, G(-x, -y, 1, g))); }
// كلمة "طق!" بتنط
function takWord(x, y, k, s) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * (s || 1), shape("M-80 -50 L-40 -40 L-20 -70 L10 -42 L50 -62 L52 -26 L90 -10 L56 12 L70 50 L28 36 L6 66 L-14 36 L-56 50 L-46 14 L-88 0 L-52 -18 Z", "#ffd23f", false, 3) + T("طق!", 0, 14, 40, INK, 900), -8); }
// موجات صوت
function soundW(x, y, t, k, dir_) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1, r = 30 + p * 70; g += op(k * (1 - p), '<path d="M' + f(x + (dir_ || 1) * r * 0.5) + ' ' + f(y - r * 0.8) + ' Q' + f(x + (dir_ || 1) * r) + ' ' + f(y) + ' ' + f(x + (dir_ || 1) * r * 0.5) + ' ' + f(y + r * 0.8) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return g; }

// ── قطاع المفصل (من الجنب): عضمة الكف شمال وعضمة الصباع يمين، والكيس حواليهم ──
// o: sep (0..1 بُعد العضم)، fill (0..1 السايل بيملا)، gas (0..1 نقط الغاز الدايبة)، gather (0..1 الغاز رايح للنص)، bub (0..1 حجم الفقاعة)، fade (0..1 الفقاعة بتدوب)، flash (طق)، stretch (الكيس بيتمط)، slide (العضم بيتحرك)، cartOk (الغضروف منوّر أخضر)، t
var JY = 560, JS = 1.45;
function jx(x) { return 320 + (x - 304) * JS; }
function jy(y) { return 560 + (y - 560) * JS; }
function jointSec(o) { return '<g transform="translate(320 560) scale(' + JS + ') translate(-304 -560)">' + jointSec0(o) + '</g>'; }
function jointSec0(o) {
  o = o || {}; var t = o.t || 0, sx = (o.sep || 0) * 44 + (o.slide || 0) * 6 * Math.sin(t * 5), cy = JY, g = "";
  // الجلد واللحم حوالين المفصل
  g += R(-200, cy - 170, 1040, 340, SKINB, 3, 0) + '<rect x="-200" y="' + (cy - 170) + '" width="1040" height="340" fill="url(#hatch)" opacity=".35"/>';
  g += R(-200, cy - 150, 1040, 300, SOFT, 0, 0);
  // الكيس والسايل
  var st = o.stretch == null ? (o.sep || 0) : o.stretch, by = lerp(452, 486, st), cr = 412 + sx;
  var capD = "M196 " + (cy - 66) + " C236 " + f(by) + " " + f(cr - 50) + " " + f(by) + " " + f(cr) + " " + (cy - 66) + " L" + f(cr) + " " + (cy + 66) + " C" + f(cr - 50) + " " + f(2 * cy - by) + " 236 " + f(2 * cy - by) + " 196 " + (cy + 66) + " Z";
  var fl = o.fill == null ? 1 : o.fill;
  g += '<path d="' + capD + '" fill="#fbf3dc" stroke="none"/>';
  if (fl > 0) g += clipD(capD, R(150, cy + 130 - 260 * fl, 320, 270, FLUID, 0) + (fl < 1 ? '<path d="M150 ' + f(cy + 130 - 260 * fl) + ' q30 ' + f(6 * Math.sin(t * 4)) + ' 60 0 t60 0 t60 0 t60 0 t60 0" stroke="' + FLUIDD + '" stroke-width="3" fill="none"/>' : ""));
  // عضمة الكف (شمال): جسم + راس مدورة بغضروف
  g += R(-200, cy - 46, 440, 92, BONE, 2.6, 10) + '<rect x="-200" y="' + (cy - 46) + '" width="440" height="92" fill="url(#hatch)" opacity=".25"/>';
  var cc = o.cartOk ? "#9fd39a" : CART;
  g += circle(262, cy, 62, cc, false, 2.6) + circle(256, cy, 54, BONE, false, 0) + R(196, cy - 46, 60, 92, BONE, 0, 0);
  if (o.cartOk) g += op(0.4 + 0.3 * Math.sin(t * 5), '<path d="M262 ' + (cy - 62) + ' A62 62 0 0 1 262 ' + (cy + 62) + '" stroke="#4fae5a" stroke-width="8" fill="none"/>');
  // عضمة الصباع (يمين): وش مقعّر بغضروف
  var px = 334 + sx;
  g += G(sx, 0, 1, '<path d="M334 ' + (cy - 70) + ' Q378 ' + cy + ' 334 ' + (cy + 70) + ' L346 ' + (cy + 70) + ' L346 ' + (cy + 46) + ' L840 ' + (cy + 42) + ' L840 ' + (cy - 42) + ' L346 ' + (cy - 46) + ' L346 ' + (cy - 70) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M334 ' + (cy - 70) + ' Q378 ' + cy + ' 334 ' + (cy + 70) + ' L344 ' + (cy + 70) + ' Q390 ' + cy + ' 344 ' + (cy - 70) + ' Z" fill="' + cc + '" stroke="' + INK + '" stroke-width="2"/>');
  // جدار الكيس
  g += '<path d="' + capD + '" fill="none" stroke="' + CAPS + '" stroke-width="9" stroke-linejoin="round"/><path d="' + capD + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="10 8"/>';
  // نقط الغاز
  var gk = o.gas || 0, ga = o.gather || 0, gcx = 341 + sx / 2;
  if (gk > 0) for (var i = 0; i < 22; i++) {
    var hx = 210 + hash(i) * (cr - 230), hy = cy - 90 + hash(i + 40) * 180, ox = hx + 6 * Math.sin(t * 2 + i), oy = hy + 6 * Math.cos(t * 1.7 + i * 2);
    var qx = lerp(ox, gcx, ease(ga)), qy = lerp(oy, cy, ease(ga));
    if (Math.abs(qx - 262) < 64 && Math.abs(qy - cy) < 60 && ga < 0.5 && qx < 320) continue;   // مش جوه العضم
    if (qx > px - 4 && ga < 0.5 && Math.abs(qy - cy) < 44) continue;
    g += op(gk * (1 - (o.bub || 0) * 0.9), circle(qx, qy, 4.5, GASC, false, 1.2));
  }
  // الفقاعة
  var bk = (o.bub || 0) * (1 - (o.fade || 0)), gw = 30 + sx;
  if (bk > 0.01) {
    var rx = Math.max(8, gw * 0.48) * bk, ry = 64 * bk;
    g += '<ellipse cx="' + f(gcx + 4) + '" cy="' + cy + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#eaf6fb" stroke="' + GASC + '" stroke-width="3.4" opacity=".95"/>' + '<path d="M' + f(gcx + 4 - rx * 0.4) + ' ' + f(cy - ry * 0.5) + ' q' + f(rx * 0.2) + ' ' + f(-ry * 0.25) + ' ' + f(rx * 0.6) + ' ' + f(-ry * 0.3) + '" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }
  if (o.flash) g += op(o.flash, op(0.55, circle(gcx, cy, 90, "#fff6c8", false, 0))) + crackLines(gcx, cy, t, o.flash, 2.2);
  return g;
}
function secBg(t) { return paper(); }
// عداد ضغط
function pGauge(x, y, k, val, t) { k = pop(k); if (k <= 0) return ""; var a = lerp(-200, 20, 1 - clamp(val)) * Math.PI / 180, g = circle(0, 0, 64, "#f8f2e4", false, 3); for (var i = 0; i <= 8; i++) { var b = lerp(-200, 20, i / 8) * Math.PI / 180; g += line(Math.cos(b) * 48, Math.sin(b) * 48, Math.cos(b) * 58, Math.sin(b) * 58, INK, 3); } g += '<path d="M' + f(Math.cos(-200 * Math.PI / 180) * 40) + ' ' + f(Math.sin(-200 * Math.PI / 180) * 40) + ' A40 40 0 0 1 ' + f(Math.cos(-90 * Math.PI / 180) * 40) + ' ' + f(Math.sin(-90 * Math.PI / 180) * 40) + '" stroke="' + OLIVE + '" stroke-width="8" fill="none"/>'; g += line(0, 0, Math.cos(a) * 46, Math.sin(a) * 46, RED, 5) + circle(0, 0, 7, INK, false, 0) + T("ضغط", 0, 36, 20, INK, 900); return G(x, y, k, g); }
// إزازة حاجة ساقعة مقفولة وفيها فقاقيع
function soda(x, y, s, t, open_) { var g = shape("M-34 -40 C-34 -70 -16 -80 -14 -110 L-14 -140 L14 -140 L14 -110 C16 -80 34 -70 34 -40 L34 110 Q34 124 20 124 L-20 124 Q-34 124 -34 110 Z", "#9b3b2f", false, 3) + R(-34, -10, 68, 60, "#f2e6c8", 2.2, 0) + T("كولا", 0, 28, 20, RED, 900) + R(-18, -156, 36, 20, open_ ? "none" : "#c8323a", 2.4, 4); for (var i = 0; i < 6; i++) { var p = (t * 0.6 + i / 6) % 1; g += op(0.8 * (1 - p), circle(-20 + hash(i) * 40, 100 - p * 150, 3 + hash(i + 3) * 3, "#f6d9b0", false, 1)); } return G(x, y, s, g); }
// بيضة مكسورة وبياضها سايل
function eggW(x, y, s, t) { var dr = 0.5 + 0.5 * Math.sin(t * 2); return G(x, y, s, '<path d="M-60 -10 C-60 -70 60 -70 60 -10 L48 -16 L36 -2 L22 -18 L8 -2 L-6 -18 L-20 -2 L-34 -18 L-48 -2 Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="M-30 10 C-40 40 -20 70 0 ' + f(70 + dr * 20) + ' C20 70 40 40 30 10 Z" fill="#fdfbe8" stroke="' + INK + '" stroke-width="2" opacity=".9"/>' + circle(0, 34, 16, "#f2b83a", false, 2)); }
// جهاز رنين مغناطيسي
function mri(x, y, s, t) { var g = R(-200, 110, 400, 40, "#cfd6da", 2.6, 6) + circle(0, 0, 160, "#eef1f2", false, 3.4) + circle(0, 0, 70, "#3a4a52", false, 3) + circle(0, 0, 120, "none", false, 1.6) + R(-260, 30, 520, 26, "#dfe5e8", 2.4, 8); for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, circle(0, 0, 70 + p * 60, "none", false, 0) + '<circle r="' + f(70 + p * 60) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>'); } return G(x, y, s, g); }
// شاشة أشعة فيها قطاع صغير
function screenBox(x, y, w, h, inner) { return R(x - w / 2 + 6, y - h / 2 + 7, w, h, INK, 0, 14) + R(x - w / 2, y - h / 2, w, h, XRAY, 3, 14) + clipD("M" + f(x - w / 2 + 10) + " " + f(y - h / 2 + 10) + " h" + f(w - 20) + " v" + f(h - 20) + " h" + f(-(w - 20)) + " Z", inner); }
// يافطة في إيد عالِم
function sign(x, y, text, k, col, icon) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, R(-4, 0, 8, 120, WOOD, 2, 2) + card(-100, -110, 200, 120, "#f8f2e4") + T(text, 0, -26, 28, col || INK, 900) + (icon || "")); }
// كاس الجايزة
function trophy(x, y, s, t) { var sh = 0.5 + 0.5 * Math.sin(t * 3); return G(x, y, s, shape("M-80 -160 L80 -160 L70 -60 C60 -10 20 10 0 10 C-20 10 -60 -10 -70 -60 Z", "#f2c14e", true, 3) + '<path d="M-78 -140 C-140 -140 -130 -60 -66 -70 M78 -140 C140 -140 130 -60 66 -70" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-78 -140 C-140 -140 -130 -60 -66 -70 M78 -140 C140 -140 130 -60 66 -70" stroke="#f2c14e" stroke-width="7" fill="none"/>' + R(-16, 10, 32, 50, "#d9a52c", 2.6) + R(-70, 60, 140, 40, "#7a5a3a", 2.8, 6) + T("Ig Nobel", 0, 88, 24, "#f8f2e4", 900) + op(sh, '<path d="M-40 -140 L-24 -70" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>')); }
// علامة "ممنوع"
function noSign(x, y, k, s) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * (s || 1), circle(0, 0, 50, "none", false, 0) + '<circle r="50" fill="none" stroke="' + RED + '" stroke-width="12"/>' + line(-34, -34, 34, 34, RED, 12)); }
// عظمة مكسورة (فكرة غلط)
function brokenBone(x, y, s) { return G(x, y, s, shape("M-110 -14 L-14 -14 L-4 -30 L6 -6 L-2 14 L-110 14 C-130 34 -150 10 -136 0 C-150 -10 -130 -34 -110 -14 Z", BONE, false, 2.6) + shape("M110 -14 L22 -14 L14 4 L24 14 L110 14 C130 34 150 10 136 0 C150 -10 130 -34 110 -14 Z", BONE, false, 2.6)); }

// ══════════════ المشاهد ══════════════
var HX = 320, HY = 900, HS = 1.7;   // مكان الإيد الكبيرة
// 0: إيد بتطقطق السبابة: طق!
shot(0, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var c = clamp(1 - Math.abs(((u * 1.4) % 1.4) - 0.7) / 0.18), s = paper();
  s += bigHand(HX, HY, HS, { t: t, hot: 0, hotK: c, crack: c, pull: 0.5 + 0.5 * Math.sin(u * 4.5) });
  s += takWord(480, 400, c > 0.3 ? 1 : 0, 0.9) + soundW(HX - 70, HY - 340, t, c, -1) + soundW(HX - 40, HY - 340, t, c, 1);
  return s;
});
// 1: مفيش حاجة بتتكسر: عضمة مكسورة عليها X، وعلامة استفهام
shot(1, camMove([320, 580, 1.0], [320, 570, 1.04]), function (u, d, t) {
  var s = paper() + bigHand(HX, HY + 40, 1.5, { t: t, hot: 0, hotK: 0.7 });
  s += pbub(320, 360, (u - 1.4) / 0.4, card(-180, -80, 360, 160, "#f8f2e4") + brokenBone(0, 0, 1.1)) + crossMark(320, 360, 1.4, (u - 2.0) / 0.4);
  s += qMark(140, 560, (u - 0.2) / 0.4, t, 0.8);
  return s;
});
// 2: من جوه: عضمتين جوه كيس مقفول
shot(2, camMove([320, 560, 1.3], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + jointSec({ t: t, fill: 0, slide: 1 });
  s += label(jx(100), JY, 110, 250, "عضم", OLIVE, ease((u - 0.6) / 0.6), 30) + label(jx(520), JY, 530, 250, "عضم", OLIVE, ease((u - 1.0) / 0.6), 30);
  s += label(jx(300), jy(462), 320, 880, "كيس مقفول", ORANGE, ease((u - 1.8) / 0.6), 30);
  s += inset(500, 950, 80, '<g transform="scale(.3) translate(0 220)">' + bigHand(0, 0, 1, { t: t, hot: 0, xray: 1 }) + '</g>', (u - 0.2) / 0.5);
  return s;
});
// 3: السايل الزلالي بيملا الكيس، شبه بياض البيض
shot(3, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + jointSec({ t: t, fill: ease((u - 0.2) / 1.6), slide: 1 });
  s += label(jx(300), jy(610), 300, 880, "السائل الزلالي", BLUE, ease((u - 1.4) / 0.6), 30);
  s += inset(500, 220, 90, eggW(0, -10, 0.8, t), (u - 2.6) / 0.5) + tag("بياض البيض", 500, 330, (u - 3.0) / 0.4, OLIVE, 24);
  return s;
});
// 4: بيزيّت المفصل: العضم بيتحرك من غير احتكاك
shot(4, camMove([320, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + jointSec({ t: t, slide: 3 });
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(jx(300)) + ' ' + f(JY - 120 + p * 240) + ' q24 -12 48 0" stroke="' + FLUIDD + '" stroke-width="5" fill="none"/>'); }
  s += tag("بيزيّت", 320, 250, (u - 0.6) / 0.4, BLUE, 32) + tag("من غير احتكاك", 290, 880, (u - 2.2) / 0.4, OLIVE, 30) + check(540, 880, (u - 2.6) / 0.4);
  return s;
});
// 5: غازات دايبة في السايل، زي الحاجة الساقعة المقفولة
shot(5, camMove([320, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = paper() + jointSec({ t: t, gas: ease((u - 0.4) / 1.0) });
  s += tag("CO₂", 160, 250, (u - 2.0) / 0.4, BLUE, 30) + tag("N₂", 300, 250, (u - 3.2) / 0.4, BLUE, 30);
  s += inset(500, 220, 100, soda(0, 0, 0.55, t, false), (u - 4.4) / 0.5) + tag("مقفولة", 330, 220, (u - 5.0) / 0.4, ORANGE, 24);
  return s;
});
// 6: بتشد الصباع: العضمتين بيبعدوا
shot(6, camMove([320, 560, 1.0], [330, 560, 1.04]), function (u, d, t) {
  var k = ease((u - 1.2) / 1.6), s = paper() + jointSec({ t: t, gas: 1, sep: k, stretch: 0 });
  s += arrow(520, 250, 620, 250, ORANGE, 7, ease((u - 1.2) / 0.5)) + arrow(120, 250, 20, 250, ORANGE, 7, ease((u - 1.2) / 0.5));
  s += tag("بيبعدوا", 320, 250, (u - 2.4) / 0.4, ORANGE, 32);
  s += inset(320, 940, 84, '<g transform="scale(.3) translate(0 220)">' + bigHand(0, 0, 1, { t: t, hot: 0, pull: k }) + '</g>', (u - 0.1) / 0.5);
  return s;
});
// 7: الكيس بيتمط والضغط بيقل فجأة
shot(7, camMove([330, 560, 1.04], [330, 540, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = paper() + jointSec({ t: t, gas: 1, sep: 1, stretch: k });
  s += label(jx(300), jy(486), 160, 240, "بيتمط", ORANGE, ease((u - 0.4) / 0.5), 30);
  s += pGauge(470, 220, (u - 1.2) / 0.4, 1 - ease((u - 1.8) / 0.5), t) + op(ease((u - 2.0) / 0.3), arrow(560, 190, 560, 270, RED, 6, 1)) + tag("الضغط بيقل", 320, 900, (u - 2.0) / 0.4, BLUE, 30);
  return s;
});
// 8: الغاز بيتجمع ويعمل فقاعة في أقل من ثانية
shot(8, camMove([340, 560, 1.0], [345, 560, 1.25]), function (u, d, t) {
  var ga = ease((u - 0.4) / 1.4), s = paper() + jointSec({ t: t, gas: 1, sep: 1, gather: ga, bub: ease((u - 1.4) / 0.6) });
  s += label(jx(345), jy(520), 470, 240, "فقاعة", BLUE, ease((u - 2.0) / 0.5), 30) + nb("أقل من ثانية", 320, 900, (u - 2.4) / 0.4, 24);
  return s;
});
// 9: لحظة ما الفقاعة بتتكون = صوت الطقطقة
shot(9, camMove([345, 560, 1.25], [340, 560, 1.05]), function (u, d, t) {
  var c = clamp(1 - Math.abs(u - 2.4) / 0.5), s = paper() + jointSec({ t: t, gas: 1, sep: 1, gather: 1, bub: ease((u - 2.0) / 0.25), flash: c });
  s += takWord(470, 240, (u - 2.4) / 0.4, 1) + soundW(jx(380), JY, t, ease((u - 2.3) / 0.3), 1) + soundW(jx(300), JY, t, ease((u - 2.3) / 0.3), -1);
  return s;
});
// 10: العلما مختلفين ٧٠ سنة: بتتكون ولا بتفرقع؟
shot(10, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, 880, 1840, 600, "#e6d6b6", 0) + line(-600, 880, 1240, 880, INK, 3), S1 = 2.3;
  var P1 = reach(150, 880 - 96 * S1, S1, POSE.STAND, false, 210, 880 - 96 * S1 - 40, 1), P2 = reach(490, 880 - 96 * S1, S1, POSE.STAND, true, 430, 880 - 96 * S1 - 40, 1);
  s += sign(210, 880 - 96 * S1 - 150, "بتتكون", (u - 1.6) / 0.4, BLUE, circle(0, -80, 0, "none", false, 0)) + sign(430, 880 - 96 * S1 - 150 + 6 * Math.sin(t * 3), "بتفرقع", (u - 4.0) / 0.4, ORANGE);
  s += person(150, 880 - 96 * S1, S1, P1, { who: "fikri", coat: 1, mouth: Math.sin(t * 9) > 0 && u < 3 ? 1 : 0 }) + person(490, 880 - 96 * S1, S1, P2, { who: "zizo", coat: 1, flip: 1, mouth: Math.sin(t * 9) > 0 && u > 3 ? 1 : 0 });
  s += nb(ar(counter(u, 0.3, 2.0, 0, 70)) + " سنة", 320, 330, (u - 0.2) / 0.4, 28) + qMark(320, 490, (u - 5.0) / 0.4, t, 0.6);
  return s;
});
// 11: كندا ٢٠١٥: صوابع جوه جهاز رنين وهي بتطقطق
shot(11, camMove([320, 560, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper() + mri(320, 560, 1.4, t);
  s += G(320, 560, 1, bigHand(0, 0, 0.32, { t: t, hot: 0 }), 90);
  s += tag("كندا", 160, 330, (u - 1.2) / 0.4, RED, 30) + nb("٢٠١٥", 460, 330, (u - 0.3) / 0.4, 30) + tag("رنين مغناطيسي", 320, 880, (u - 3.6) / 0.4, BLUE, 28);
  return s;
});
// 12: على شاشة الرنين: الفقاعة بتظهر مع الصوت وبتفضل موجودة
shot(12, camMove([340, 560, 1.06], [340, 560, 1.0]), function (u, d, t) {
  var c = clamp(1 - Math.abs(u - 0.9) / 0.4), s = paper() + jointSec({ t: t, gas: 0.5, sep: 1, gather: 1, bub: ease((u - 0.7) / 0.25), flash: c });
  s += takWord(480, 240, (u - 0.9) / 0.4, 0.8) + tag("لسه موجودة", 300, 890, (u - 2.4) / 0.4, BLUE, 30) + check(520, 890, (u - 2.7) / 0.4);
  return s;
});
// 13: الفقاعة لسه موجودة، فالشد تاني مش بيطلّع صوت
shot(13, camMove([340, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var tug = 0.6 + 0.4 * Math.abs(Math.sin(u * 3)), s = paper() + jointSec({ t: t, gas: 0.3, sep: tug, gather: 1, bub: 1 });
  s += arrow(520, 250, 620, 250, ORANGE, 7, 1) + arrow(120, 250, 20, 250, ORANGE, 7, 1);
  s += crossMark(320, 250, 0.9, (u - 1.4) / 0.4) + tag("مفيش صوت", 320, 890, (u - 1.8) / 0.4, ORANGE, 30);
  return s;
});
// 14: عشرين دقيقة لحد ما الغاز يدوب تاني
shot(14, camMove([330, 500, 1.0], [330, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 2.6), s = paper() + jointSec({ t: t, gas: k, sep: 1 - k, gather: 1 - k, bub: 1, fade: k });
  s += card(60, 130, 170, 170, "#f8f2e4") + clockC(145, 215, 68, k * 0.333, t, BLUE) + nb("٢٠ دقيقة", 420, 215, (u - 0.6) / 0.4, 26);
  s += tag("الغاز بيدوب", 320, 900, (u - 2.0) / 0.4, BLUE, 30);
  return s;
});
// 15: طب بتعمل خشونة؟ زيزو قلقان وبيبص لإيده
shot(15, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var S1 = 2.6, P = lerpPose(POSE.STAND, POSE.STAND, 0); P.hd = 14; P = reach(250, 900 - 96 * S1, S1, P, false, 330, 900 - 96 * S1 - 110, 1);
  var s = paper() + R(-600, 900, 1840, 600, "#e6d6b6", 0) + line(-600, 900, 1240, 900, INK, 3) + person(250, 900 - 96 * S1, S1, P, { who: "zizo" });
  s += qMark(470, 330, (u - 0.2) / 0.4, t, 0.8) + tag("خشونة؟", 470, 480, (u - 1.0) / 0.4, ORANGE, 32);
  return s;
});
// 16: مفيش علاقة: الغضروف سليم
shot(16, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + jointSec({ t: t, slide: 2, cartOk: ease((u - 0.8) / 0.5) > 0.5 });
  s += label(jx(262), jy(500), 200, 240, "الغضروف سليم", OLIVE, ease((u - 1.0) / 0.5), 28) + check(560, 330, (u - 1.8) / 0.4) + tag("مفيش علاقة", 320, 890, (u - 2.4) / 0.4, OLIVE, 32);
  return s;
});
// 17: وجع أو ورم = روح لدكتور
shot(17, camMove([320, 580, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var s = paper() + bigHand(220, HY + 40, 1.3, { t: t, hot: 1, swell: ease((u - 0.8) / 0.5) });
  s += tag("وجع", 120, 380, (u - 1.0) / 0.4, RED, 28) + tag("ورم", 280, 380, (u - 1.6) / 0.4, RED, 28);
  var S1 = 2.1; s += op(ease((u - 2.4) / 0.4), person(500, 920 - 96 * S1, S1, lerpPose(POSE.STAND, POSE.STAND, 0), { who: "fikri", coat: 1, flip: 1 })) + tag("دكتور", 500, 400, (u - 2.7) / 0.4, OLIVE, 30);
  return s;
});
// 18: دكتور أمريكي اسمه دونالد أنجر
shot(18, camMove([320, 600, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var S1 = 2.7, s = paper() + R(-600, 920, 1840, 600, "#e6d6b6", 0) + line(-600, 920, 1240, 920, INK, 3);
  s += person(320, 920 - 96 * S1, S1, lerpPose(POSE.STAND, POSE.STAND, 0), { who: "fikri", coat: 1 });
  s += tag("دونالد أنجر", 320, 300, (u - 1.0) / 0.4, OLIVE, 34) + tag("أمريكا", 140, 420, (u - 0.4) / 0.4, BLUE, 26) + op(ease((u - 2.2) / 0.4), lamp(520, 420, t, 1, 0.8));
  return s;
});
// 19: بيطقطق إيده الشمال بس، مرتين كل يوم، ٦٠ سنة
shot(19, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var c = clamp(1 - Math.abs(((u * 1.2) % 1.2) - 0.6) / 0.16), s = paper();
  s += bigHand(150, 860, 0.85, { t: t, flip: 1, hot: 0, hotK: c, crack: c }) + bigHand(490, 860, 0.85, { t: t });
  s += tag("الشمال", 150, 400, (u - 0.5) / 0.4, ORANGE, 30) + nb("٢× كل يوم", 150, 990, (u - 2.0) / 0.4, 22);
  s += nb(ar(counter(u, 2.6, 4.8, 0, 60)) + " سنة", 490, 330, (u - 2.6) / 0.4, 28);
  return s;
});
// 20: اليمين ما اتطقطقتش خالص
shot(20, camMove([320, 580, 1.04], [400, 580, 1.12]), function (u, d, t) {
  var s = paper() + bigHand(150, 860, 0.85, { t: t, flip: 1 }) + bigHand(490, 860, 0.85, { t: t, hot: 0, hotK: 0.3 });
  s += tag("اليمين", 490, 400, (u - 0.2) / 0.4, BLUE, 30) + noSign(490, 560, (u - 0.8) / 0.4, 1);
  return s;
});
// 21: الإيدين الاتنين سليمين في الأشعة
shot(21, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var xr = ease((u - 0.3) / 0.6), s = paper() + op(xr, R(10, 260, 620, 720, XRAY, 3, 16));
  s += bigHand(150, 860, 0.85, { t: t, flip: 1, xray: xr }) + bigHand(490, 860, 0.85, { t: t, xray: xr });
  s += check(150, 330, (u - 1.6) / 0.4) + check(490, 330, (u - 2.0) / 0.4) + tag("مفيش خشونة", 320, 1010, (u - 3.0) / 0.4, OLIVE, 28);
  return s;
});
// 22: جايزة إيج نوبل ٢٠٠٩
shot(22, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + pbub(320, 640, (u - 0.2) / 0.5, trophy(0, 0, 1.6, t)) + sparkle(320, 520, t, ease((u - 0.8) / 0.4), 7, 200);
  s += nb("٢٠٠٩", 320, 920, (u - 1.6) / 0.4, 30);
  return s;
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
