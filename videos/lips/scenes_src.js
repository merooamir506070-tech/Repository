// لحس الشفايف في الشتا: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: وش الراجل من قدام faceF()، والشفايف المقرّبة lipsF()/lipsBig()، وقطاع الجلد skinSec() (جلد عادي شمال، شفايف يمين).
var WATER = "#8fc3dc", WATERD = "#4d8fb0", LIPC = "#cf6f69", LIPDRY = "#c59a88", RED = "#d6493c", VAS = "#f3e3a4", ENZ = "#8a5fa8", OIL = "#e8b93c", SNOWC = "#f7f7f2";
function mix(a, b, k) { k = clamp(k); var h = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, s = "#"; for (var i = 0; i < 3; i++) s += ("0" + Math.round(lerp(h(a, i), h(b, i), k)).toString(16)).slice(-2); return s; }
function pth(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + f(w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// اسم جزء: نقطة وخط، والكلام في كارت عند آخر الخط (عشان مايدخلش في الخط)
function lab2(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.6); return line(px, py, lerp(px, lx, e), lerp(py, ly, e), INK, 3) + circle(px, py, 6, col || INK, false, 1.6) + tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 28); }
function kf(u, a, dur) { return ease((u - a) / (dur || 0.6)); }

// ── بخار طالع: خطوط متموجة ونقط بتخف ──
function vapor(x, y, w, t, n, k, h, col) {
  if (k <= 0) return ""; var s = ""; h = h || 160; col = col || WATERD;
  for (var i = 0; i < n; i++) {
    var p = (t * 0.45 + hash(i * 3)) % 1, xx = x - w / 2 + (i + 0.5) / n * w, yy = y - p * h, a = Math.sin(p * Math.PI);
    s += op(k * a, pth("M" + f(xx) + " " + f(yy) + " q12 -14 0 -28 q-12 -14 0 -28", col, 4) + (i % 2 ? circle(xx + 16, yy - 10, 5, WATER, false, 1.6) : ""));
  }
  return s;
}
function snow(t, n, k) { var s = ""; for (var i = 0; i < n; i++) { var y = wrap(hash(i) * 1300 + t * (60 + 50 * hash(i + 9)), -100, 1150), x = wrap(hash(i + 40) * 900 + t * 34 + Math.sin(t + i) * 18, -120, 780); s += circle(x, y, 4 + 5 * hash(i + 5), SNOWC, false, 1.1); } return op(k == null ? 1 : k, s); }
function drop(x, y, s, col) { return dropS(x, y, s, col || WATER); }

// ── الشفايف من قدام حوالين (0,0)، عرضها 140 ──
// o: open فتحة البق، dry 0..1، wet 0..1، lick 0..1 اللسان ماشي على الشفايف، smile، ring الحلقة الحمرا، vas فازلين، sw سُمك الخط
function lipsF(x, y, s, o) {
  o = o || {}; var g = "", op_ = o.open || 0, dy = 26 * op_, dr = clamp(o.dry || 0), w = o.sw || 2.2, c = mix(LIPC, LIPDRY, dr), cl = mix("#dd8680", "#d6b2a2", dr), sm = o.smile ? -9 * o.smile : 0;
  var L_ = "-70 " + f(sm), Rr = "70 " + f(sm);
  var UP = "M" + L_ + " C-46 -16 -26 -34 -11 -31 C-5 -30 -3 -26 0 -26 C3 -26 5 -30 11 -31 C26 -34 46 -16 " + Rr + " C44 " + f(4 - dy * 0.5) + " 22 " + f(1 - dy) + " 0 " + f(4 - dy) + " C-22 " + f(1 - dy) + " -44 " + f(4 - dy * 0.5) + " " + L_ + " Z";
  var LO = "M" + L_ + " C-44 " + f(4 + dy * 0.5) + " -22 " + f(3 + dy) + " 0 " + f(5 + dy) + " C22 " + f(3 + dy) + " 44 " + f(4 + dy * 0.5) + " " + Rr + " C48 " + f(30 + dy) + " 26 " + f(42 + dy) + " 0 " + f(42 + dy) + " C-26 " + f(42 + dy) + " -48 " + f(30 + dy) + " " + L_ + " Z";
  if (o.ring) g += op(o.ring, E(0, 6, 112, 72, "#e0695c", 0).replace("<ellipse", '<ellipse opacity=".55"') + E(0, 6, 98, 60, "#e88f80", 0).replace("<ellipse", '<ellipse opacity=".6"') + (function () { var q = ""; for (var i = 0; i < 26; i++) { var a = i / 26 * 6.283, r = 0.9 + 0.12 * hash(i); q += circle(Math.cos(a) * 104 * r, 6 + Math.sin(a) * 66 * r, 2.2 + 1.6 * hash(i + 4), "#c43d34", false, 0); } return q; })());
  if (op_ > 0.02) g += '<path d="M' + L_ + " C-44 " + f(4 - dy * 0.5) + " -22 " + f(1 - dy) + " 0 " + f(4 - dy) + " C22 " + f(1 - dy) + " 44 " + f(4 - dy * 0.5) + " " + Rr + " C44 " + f(4 + dy * 0.5) + " 22 " + f(3 + dy) + " 0 " + f(5 + dy) + " C-22 " + f(3 + dy) + " -44 " + f(4 + dy * 0.5) + " " + L_ + ' Z" fill="#5a2622" stroke="' + INK + '" stroke-width="' + w + '"/>' + (op_ > 0.4 ? '<path d="M-38 ' + f(-dy * 0.72) + " Q0 " + f(4 - dy) + " 38 " + f(-dy * 0.72) + " L34 " + f(-dy * 0.72 + 11) + " Q0 " + f(14 - dy) + " -34 " + f(-dy * 0.72 + 11) + ' Z" fill="#fbf8ef" stroke="' + INK + '" stroke-width="' + w * 0.5 + '"/>' : "");
  g += '<path d="' + LO + '" fill="' + cl + '" stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round"/><path d="' + UP + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  // خطوط الشفايف الطبيعية
  var ln = ""; for (var i = -5; i <= 5; i++) { var q = i / 5.6, hU = 20 * (1 - q * q), hL = 26 * (1 - q * q); ln += "M" + f(i * 11.4) + " " + f(-3 - dy * (1 - q * q) + sm * q * q) + " l" + f(i * 0.5) + " " + f(-hU * 0.62) + " M" + f(i * 11.4) + " " + f(12 + dy * (1 - q * q) + sm * q * q) + " l" + f(i * 0.6) + " " + f(hL * 0.7) + " "; }
  g += pth(ln, mix("#a84f4c", "#8d6152", dr), w * 0.45, ' opacity=".65"');
  if (dr > 0.05) {   // شقوق وقشر
    var cr = [[-34, 14, 3, 17], [-12, 11, -4, 26], [14, 12, 5, 24], [38, 13, -3, 15], [-24, -8, 3, -14], [20, -8, -4, -15], [0, 12, 2, 18]], k2 = clamp(dr * 1.2);
    cr.forEach(function (c0, j) { var y0 = c0[1] + (c0[1] > 0 ? dy * 0.85 : -dy * 0.85), m = clamp(k2 * 1.6 - j * 0.1); if (m > 0) g += '<path d="M' + f(c0[0] - 2.6) + " " + f(y0) + " L" + f(c0[0] + c0[2]) + " " + f(y0 + c0[3] * 0.5 * m) + " L" + f(c0[0] + c0[2] * 0.3) + " " + f(y0 + c0[3] * m) + " L" + f(c0[0] + c0[2] + 3) + " " + f(y0 + c0[3] * 0.45 * m) + " L" + f(c0[0] + 2.6) + " " + f(y0) + ' Z" fill="#8e2f2a" stroke="#5a1f1a" stroke-width="' + w * 0.35 + '"/>'; });
    [[-46, 14], [-4, 34], [28, 30], [48, 8], [-30, -14], [32, -14], [6, -16]].forEach(function (c0, j) { var y0 = c0[1] + (c0[1] > 0 ? dy * 0.8 : -dy * 0.8); g += op(clamp(dr * 1.6 - 0.4), pth("M" + (c0[0] - 5) + " " + f(y0) + " q4 -6 9 -1 q-3 1 -4 5 Z", "#8d6152", w * 0.4).replace('fill="none"', 'fill="#f3e2d4"')); });
  }
  var wt = clamp(o.wet || 0);
  if (wt > 0) g += '<g opacity="' + f(wt) + '"><path d="' + UP + '" fill="' + WATER + '" opacity=".42"/><path d="' + LO + '" fill="' + WATER + '" opacity=".42"/>' + pth("M-34 " + f(20 + dy) + " Q-16 " + f(31 + dy) + " 6 " + f(31 + dy) + " M18 " + f(29 + dy) + " l5 -1.5", "#fff", w * 2) + pth("M-30 " + f(-16 - dy * 0.6) + " Q-22 " + f(-22 - dy) + " -13 " + f(-23 - dy) + " M22 " + f(-20 - dy) + " l7 3", "#fff", w * 1.5) + "</g>";
  if (o.vas) g += '<g opacity="' + f(clamp(o.vas)) + '"><path d="' + UP + '" fill="' + VAS + '" opacity=".6"/><path d="' + LO + '" fill="' + VAS + '" opacity=".6"/>' + pth("M-34 " + f(20 + dy) + " Q-12 " + f(32 + dy) + " 12 " + f(31 + dy), "#fffdf2", w * 2) + "</g>";
  var lk = o.lick; if (lk != null && lk > 0 && lk < 1) {   // اللسان: طالع من البق وطرفه ماشي على الشفة اللي فوق وبعدين اللي تحت
    var out_ = Math.min(1, Math.min(lk, 1 - lk) * 8), tx, ty;
    if (lk < 0.5) { tx = lerp(-42, 42, lk * 2); ty = -20 - 7 * (1 - Math.pow(tx / 42, 2)) - dy * 0.6; } else { tx = lerp(42, -42, (lk - 0.5) * 2); ty = 27 + 8 * (1 - Math.pow(tx / 42, 2)) + dy * 0.6; }
    var bx = tx * 0.35, by = 4, ex = lerp(bx, tx, out_), ey = lerp(by, ty, out_), d = "M" + f(bx) + " " + by + " Q" + f(lerp(bx, ex, 0.7)) + " " + f(lerp(by, ey, 0.3)) + " " + f(ex) + " " + f(ey);
    // اللسان طالع من خط البق: الجزء اللي جوه البق بيتقص
    var tw = 36, up_ = lk < 0.5, my = up_ ? 5 + dy * 0.5 : 3 - dy * 0.5, cl_ = up_ ? "M-90 -120 H90 V" + f(my) + " H-90 Z" : "M-90 " + f(my) + " H90 V140 H-90 Z", ang = Math.atan2(ey - by, ex - bx);
    g += clipD(cl_, pth(d, INK, tw + w * 2) + pth(d, "#e58a8f", tw) + pth("M" + f(bx) + " " + by + " L" + f(lerp(bx, ex, 0.7)) + " " + f(lerp(by, ey, 0.7)), "#c9666d", w) + pth("M" + f(ex + Math.cos(ang - 1.1) * 11) + " " + f(ey + Math.sin(ang - 1.1) * 11) + " L" + f(ex + Math.cos(ang - 0.3) * 12) + " " + f(ey + Math.sin(ang - 0.3) * 12), "#fbe3e2", w * 1.5)) + pth("M" + f(bx - tw / 2 - w) + " " + f(my) + " H" + f(bx + tw / 2 + w), INK, w);
  }
  return G(x, y, s, g);
}

// ── وش الراجل من قدام (شخصية جديدة): طاقية صوف وكوفية وجاكيت. البق عند (0, 88) ──
// o: lips اختيارات الشفايف، eyes 0..1، look، brow، noHat (بيجامة)، kid (طفل)، chez (مخترع الفازلين)
function faceF(x, y, s, t, o) {
  o = o || {}; var g = "", kid = o.kid, chez = o.chez, sk = o.pale ? "#edd0ba" : SKINB, bob = Math.sin(t * 2) * 2, sw = Math.sin(t * 2.6) * 7;
  // الكتاف والرقبة
  var coat = kid ? "#5f93ad" : chez ? "#4a4038" : o.noHat ? "#8fa7bd" : "#4d6a57";
  g += shape("M-250 460 C-246 300 -190 246 -80 222 L80 222 C190 246 246 300 250 460 L250 560 L-250 560 Z", coat, true, 3);
  g += R(-46, 128, 92, 110, mix(sk, "#d99f7c", 0.35), 2.6, 14);
  if (chez) { g += shape("M-62 214 L0 262 L62 214 L74 250 L16 300 L-16 300 L-74 250 Z", "#fbf8ef", false, 2.4) + shape("M0 276 L-46 254 L-46 302 Z M0 276 L46 254 L46 302 Z", "#7a2f2a", false, 2.2) + circle(0, 277, 9, "#7a2f2a", false, 2) + shape("M-80 226 L-20 480 L-120 480 L-150 262 Z", "#3a322c", false, 2.4) + shape("M80 226 L20 480 L120 480 L150 262 Z", "#3a322c", false, 2.4); }
  else if (o.noHat) { g += shape("M-60 216 L0 286 L60 216 L80 236 L10 330 L-10 330 L-80 236 Z", "#dfe7ec", false, 2.4) + line(0, 330, 0, 556, INK, 2) + circle(10, 380, 6, "#fff", false, 1.6) + circle(10, 460, 6, "#fff", false, 1.6); }
  else {
    var sc = kid ? "#e0a03a" : "#c98b2e", sd = kid ? "#c4532c" : "#8f3f2c";
    g += line(0, 300, 0, 556, INK, 2.4);
    g += shape("M54 268 L" + f(96 + sw) + " 452 L" + f(34 + sw) + " 462 L10 276 Z", sc, true, 2.6) + pth("M" + f(80 + sw * 0.6) + " 390 l-58 9 M" + f(88 + sw * 0.8) + " 422 l-60 9", sd, 9);
    for (var i = 0; i < 6; i++) g += line(38 + sw + i * 11, 461 - i * 1.6, 36 + sw * 1.3 + i * 11, 482, sd, 3);
    g += shape("M-118 206 C-70 250 70 250 118 206 C134 240 120 282 90 292 C40 312 -40 312 -90 292 C-120 282 -134 240 -118 206 Z", sc, true, 3) + pth("M-90 236 q6 24 -4 46 M-30 252 q4 24 -2 46 M34 252 q4 24 -2 46 M92 236 q-4 24 4 44", sd, 8);
  }
  var h = "";
  // الودان والوش
  h += shape("M-124 -34 C-156 -48 -160 14 -124 24 Z", sk, false, 2.6) + shape("M124 -34 C156 -48 160 14 124 24 Z", sk, false, 2.6);
  h += kid ? shape("M-132 -30 C-134 -180 134 -180 132 -30 C140 60 96 158 0 160 C-96 158 -140 60 -132 -30 Z", sk, false, 3) : shape("M-126 -50 C-130 -190 130 -190 126 -50 C128 30 118 92 82 134 C52 170 -52 170 -82 134 C-118 92 -128 30 -126 -50 Z", sk, false, 3);
  if (!chez) h += op(o.cold == null ? 0.55 : o.cold, E(-78, 34, 27, 17, "#ea8d78", 0) + E(78, 34, 27, 17, "#ea8d78", 0));
  if (!kid && !chez) h += '<path d="M-116 36 C-112 92 -96 118 -78 134 C-50 166 50 166 78 134 C96 118 112 92 116 36 C104 66 96 74 84 66 C76 128 52 144 0 146 C-52 144 -76 128 -84 66 C-96 74 -104 66 -116 36 Z" fill="#5a4030" opacity=".22"/>';
  // العيون
  var e = o.eyes == null ? 1 : o.eyes; if (Math.sin(t * 1.7) > 0.985) e = 0; var lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], ek = kid ? 1.25 : 1;
  [-50, 50].forEach(function (ex) {
    if (e > 0.3) h += '<g transform="translate(' + ex + ' -28) scale(' + ek + ')">' + '<path d="M-24 2 Q0 ' + f(-24 * e) + ' 24 2 Q0 ' + f(17 * e) + ' -24 2 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + circle(lx * 7, -1 + ly * 5, 8.6, "#5b3b26", false, 1.4) + circle(lx * 7, -1 + ly * 5, 4.2, "#17110d", false, 0) + circle(lx * 7 + 3, -4 + ly * 5, 2.4, "#fff", false, 0) + '</g>';
    else h += pth("M" + (ex - 22) + " -28 Q" + ex + " " + (o.lips && o.lips.smile ? -44 : -14) + " " + (ex + 22) + " -28", INK, 3.6);
  });
  var br = o.brow || 0, bc = chez ? "#8b8378" : kid ? "#8a5a2c" : "#3a271c";
  h += pth("M-78 " + f(-58 + br * 4) + " Q-52 -74 -26 " + f(-60 - br * 12), bc, kid ? 5 : 8) + pth("M78 " + f(-58 + br * 4) + " Q52 -74 26 " + f(-60 - br * 12), bc, kid ? 5 : 8);
  h += pth(kid ? "M-12 26 Q0 36 12 26" : "M-6 -20 C-10 8 -22 24 -18 32 C-12 40 12 40 18 32 C20 28 16 22 14 18", INK, 2.6) + (o.cold === 0 || chez ? "" : op(0.5, E(0, 26, 17, 11, "#e5806c", 0)));
  h += lipsF(0, 88, kid ? 0.62 : 0.72, o.lips || {});
  // الشعر أو الطاقية
  if (chez) {
    h += shape("M-126 -40 C-146 -70 -140 -130 -104 -146 C-112 -110 -108 -80 -112 -30 Z", "#b9b1a4", true, 2.4) + shape("M126 -40 C146 -70 140 -130 104 -146 C112 -110 108 -80 112 -30 Z", "#b9b1a4", true, 2.4);
    h += pth("M-108 -140 C-60 -176 60 -176 108 -140", "#b9b1a4", 10) + pth("M-50 -108 Q0 -118 50 -108 M-40 -92 Q0 -100 40 -92", INK, 1.6, ' opacity=".45"');
    h += shape("M0 48 C-22 38 -62 46 -92 74 C-70 78 -36 76 0 64 C36 76 70 78 92 74 C62 46 22 38 0 48 Z", "#cfc8bb", true, 2.4);
    h += '<g fill="none" stroke="' + INK + '" stroke-width="3"><circle cx="-50" cy="-28" r="33"/><circle cx="50" cy="-28" r="33"/><path d="M-17 -30 Q0 -40 17 -30 M-83 -32 L-124 -26 M83 -32 L124 -26"/></g>';
  } else if (kid) {
    h += shape("M-134 -30 C-146 -150 -70 -186 0 -180 C80 -188 146 -140 134 -30 C122 -72 100 -96 74 -104 C40 -84 -10 -92 -34 -110 C-60 -96 -120 -92 -134 -30 Z", "#a06a34", true, 2.8) + shape("M-8 -178 C-24 -214 14 -222 22 -204 C10 -204 8 -190 14 -178 Z", "#a06a34", false, 2.4);
  } else if (o.noHat) {
    h += shape("M-130 -34 C-146 -140 -84 -190 0 -186 C92 -190 146 -134 130 -34 C122 -66 112 -92 92 -106 C50 -96 -30 -92 -58 -120 C-78 -100 -120 -96 -130 -34 Z", "#3a271c", true, 2.8) + pth("M-70 -138 q40 -30 90 -20 M-20 -124 q60 6 100 -16", "#5d4230", 2.4);
  } else {
    h += shape("M-124 -92 C-134 -220 -66 -252 0 -252 C66 -252 134 -220 124 -92 Z", "#a8434f", true, 3) + pth("M-84 -110 C-88 -190 -56 -232 -30 -248 M-30 -110 C-32 -180 -18 -230 0 -250 M30 -110 C32 -180 18 -230 0 -250 M84 -110 C88 -190 56 -232 30 -248", "#86333d", 2.4);
    h += R(-138, -122, 276, 48, "#8f3642", 3, 20); for (var j = 0; j < 13; j++) h += line(-120 + j * 20, -116, -120 + j * 20, -80, "#6f2731", 2.4);
    h += circle(0, -262, 30, "#efe6d4", false, 3) + pth("M-20 -270 l14 10 M8 -284 l-4 16 M20 -260 l-14 2 M-6 -244 l4 -12", INK, 1.6, ' opacity=".5"');
  }
  return G(x, y, s, g + G(0, bob, 1, h));
}
// إيد بصباع واحد ممدود لفوق، طرف الصباع عند (0,0)
function fingerUp(x, y, s, sleeve, rot, blob) { return G(x, y, s, shape("M-34 150 L-44 330 L62 330 L52 150 Z", sleeve || "#4d6a57", true, 2.8) + shape("M-13 14 C-13 -6 13 -6 13 14 L14 74 C26 64 44 70 46 84 C60 84 64 98 60 112 C62 150 46 166 8 166 C-32 166 -40 140 -38 108 C-38 88 -26 74 -13 78 Z", SKINB, false, 2.6) + pth("M14 74 L14 104 M46 84 q-4 12 -2 22 M-8 6 q8 -8 16 0", INK, 1.8) + (blob ? shape("M-15 6 C-18 -14 16 -18 16 4 C10 10 -8 12 -15 6 Z", VAS, false, 2) : ""), rot || 0); }
function jar(x, y, s, o) { o = o || {}; var g = shape("M-70 -90 L70 -90 C82 -84 84 -70 84 -56 L84 40 C84 56 76 62 62 62 L-62 62 C-76 62 -84 56 -84 40 L-84 -56 C-84 -70 -82 -84 -70 -90 Z", VAS, false, 3) + pth("M-66 -70 L-66 34", "#fffdf2", 6) + R(-60, -44, 120, 66, "#f8f2e4", 2.2, 6) + T("فازلين", 0, 0, 30, INK, 900) + line(-30, 12, 30, 12, OLIVE, 3); g += o.openL ? E(0, -92, 72, 16, "#fbf2cc", 2.6) + shape("M-34 -94 C-20 -116 10 -98 30 -96 C10 -88 -20 -86 -34 -94 Z", "#fffaf0", false, 1.8) : R(-78, -122, 156, 36, OLIVE, 2.8, 7) + pth("M-60 -116 v24 M-40 -116 v24 M-20 -116 v24 M0 -116 v24 M20 -116 v24 M40 -116 v24 M60 -116 v24", "#4c5a28", 2.4); return G(x, y, s, g); }

// ── خلفيات ──
function street(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfdbe0"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  [[-90, 330, 170, "#d8c8a8"], [90, 250, 150, "#c9a88c"], [250, 360, 160, "#d9cdb2"], [420, 220, 150, "#bfae98"], [580, 320, 180, "#d8c8a8"]].forEach(function (b, i) {
    s += R(b[0], b[1], b[2], 800, b[3], 2.4) + '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="800" fill="url(#hatch)" opacity=".4"/>' + shape("M" + (b[0] - 6) + " " + b[1] + " q20 -26 " + b[2] / 2 + " -20 q" + b[2] / 2 + " -8 " + (b[2] / 2 + 6) + " 20 Z", SNOWC, false, 2);
    for (var r = 0; r < 5; r++) for (var c = 0; c < 3; c++) s += R(b[0] + 18 + c * (b[2] - 36) / 3, b[1] + 34 + r * 84, 26, 40, hash(i * 31 + r * 7 + c) > 0.55 ? "#f2cf7c" : "#8ea6b3", 1.8);
  });
  return s + R(-600, 860, 1840, 400, "#eef0ea", 2.4);
}
function skinBg() { return '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SKINB + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".18"/>'; }
// وش مقرّب على البق: مناخير فوق ودقن تحت
function lipsBig(t, o, s) {
  s = s || 3.6; var g = skinBg(), Y = 560;
  g += '<ellipse cx="-40" cy="430" rx="190" ry="150" fill="#ea8d78" opacity=".22"/><ellipse cx="680" cy="430" rx="190" ry="150" fill="#ea8d78" opacity=".22"/>';
  g += '<path d="M214 -80 C206 60 170 190 146 246 C160 284 214 274 238 262 C270 290 370 290 402 262 C426 274 480 284 494 246 C470 190 434 60 426 -80 Z" fill="' + mix(SKINB, "#e9a88c", 0.35) + '"/>' + pth("M214 -80 C206 60 170 190 146 246 C160 284 214 274 238 262 C270 290 370 290 402 262 C426 274 480 284 494 246 C470 190 434 60 426 -80", INK, 3) + E(232, 252, 26, 11, "#8a4a3a", 2.2) + E(408, 252, 26, 11, "#8a4a3a", 2.2);
  g += pth("M298 300 Q290 370 284 420 M342 300 Q350 370 356 420", "#c98a6a", 3, ' opacity=".7"') + pth("M230 800 Q320 836 410 800", "#c98a6a", 4, ' opacity=".7"') + pth("M20 260 Q-30 420 10 560 M620 260 Q670 420 630 560", "#c98a6a", 3, ' opacity=".6"');
  for (var i = 0; i < 40; i++) g += circle(hash(i) * 640, 780 + hash(i + 50) * 260, 1.8, "#8a5f48", false, 0);
  var q = {}; for (var k in o) q[k] = o[k]; q.sw = 1;
  return g + lipsF(320, Y, s, q);
}

// ══ قطاع الجلد المشترك: جلد عادي (شمال الشاشة) وشفايف (يمين) ══
// o: sx الحد بينهم، nS وnL عدد الصفوف الظاهرة، gland، oil، loss (فقد المية)، sal (ريق)، enz، irr (تهيّج)، gap (الصفوف بتتفكك)، vas، bounce، noLip/noSkin
var EPI = 640, RH = 14.5;
function bricks(x0, x1, n, col, o) {
  var s = "", W = 62; o = o || {};
  for (var r = 0; r < Math.ceil(n); r++) {
    var a = clamp(n - r), y = EPI - 6 - (r + 1) * RH - (1 - a) * 60, off = (r % 2) * W / 2, m = 0;
    for (var x = x0 - off; x < x1; x += W, m++) {
      var xa = Math.max(x, x0), xb = Math.min(x + W - 3, x1); if (xb - xa < 5) continue; var gp = o.gap ? o.gap * (hash(r * 17 + m) - 0.4) * 16 : 0, up = o.gap && r > 1 ? -o.gap * hash(r * 5 + m) * 18 : 0;
      s += op(a, '<rect x="' + f(xa) + '" y="' + f(y + up) + '" width="' + f(Math.max(4, xb - xa - Math.abs(gp))) + '" height="' + f(RH - 2) + '" rx="5" fill="' + (hash(r * 13 + m) > 0.5 ? col : mix(col, "#ffffff", 0.25)) + '" stroke="' + INK + '" stroke-width="1.5"' + (o.gap ? ' transform="rotate(' + f(gp * 0.8) + ' ' + f(xa) + ' ' + f(y) + ')"' : "") + '/>');
    }
  }
  return s;
}
function living(x0, x1, col, t) {   // الخلايا الحية: مدورة وفيها نواة
  var s = R(x0, EPI - 6, x1 - x0, 90, mix(col, "#ffffff", 0.2), 0); for (var r = 0; r < 3; r++) for (var x = x0 + 18 + (r % 2) * 19; x < x1 - 8; x += 38) s += E(x, EPI + 8 + r * 27, 17, 12, col, 1.5) + circle(x, EPI + 8 + r * 27, 4, "#a5574e", false, 0);
  return s;
}
function skinSec(t, o) {
  o = o || {}; var SX = o.sx == null ? 320 : o.sx, X0 = -160, X1 = 800, s = paper(), nS = o.nS == null ? 15 : o.nS, nL = o.nL == null ? 4 : o.nL, irr = clamp(o.irr || 0);
  var LC = mix("#eeb0a4", "#e2604f", irr), topS = EPI - 6 - nS * RH, topL = EPI - 6 - Math.max(nL, 0) * RH;
  // الأدمة
  s += '<rect x="' + X0 + '" y="' + (EPI + 78) + '" width="960" height="700" fill="#f0c9b4"/>';
  if (SX < X1) s += '<rect x="' + SX + '" y="' + (EPI + 78) + '" width="' + (X1 - SX) + '" height="700" fill="' + mix("#eba79a", "#e0705f", irr) + '"/>';
  s += '<rect x="' + X0 + '" y="' + (EPI + 78) + '" width="960" height="700" fill="url(#hatch)" opacity=".35"/>';
  // عروق دم: كتير وقريبة تحت الشفايف (عشان كده لونها أحمر)
  for (var i = 0; i < 18; i++) { var lx = SX + 34 + i * 58; if (lx > X1) break; var d = "M" + lx + " 960 C" + (lx - 8) + " 860 " + (lx - 14) + " 770 " + lx + " 752 C" + (lx + 18) + " 740 " + (lx + 22) + " 800 " + (lx + 16) + " 960"; s += pth(d, INK, 10) + pth(d, "#c9463c", 6.5); }
  for (i = 0; i < 3 && SX > 100; i++) { var sx_ = 196 + i * 50; var d2 = "M" + sx_ + " 1000 C" + (sx_ - 6) + " 940 " + (sx_ - 8) + " 890 " + sx_ + " 880 C" + (sx_ + 14) + " 874 " + (sx_ + 14) + " 930 " + (sx_ + 10) + " 1000"; if (sx_ < SX - 30) s += pth(d2, INK, 8) + pth(d2, "#c9463c", 5); }
  if (SX > X0) s += living(X0, SX, "#f3cdb6", t); s += living(Math.max(SX, X0), X1, LC, t);
  var wav = "M" + X0 + " " + (EPI + 80); for (var w = X0; w < X1; w += 40) wav += " q10 " + (w >= SX ? 16 : 12) + " 20 0 q10 -8 20 0"; s += pth(wav, INK, 2.4);
  s += line(X0, EPI - 6, X1, EPI - 6, INK, 2);
  // طبقة الحماية
  if (SX > X0) s += bricks(X0, SX - 3, nS, "#dcb58f"); s += bricks(Math.max(SX, X0) + 3, X1, nL, mix("#e79a8e", "#e2604f", irr * 0.7), { gap: o.gap });
  // الغدة الدهنية
  var gl = clamp(o.gland || 0);
  if (gl > 0) {
    var gg = pth("M120 " + f(topS - 60) + " L128 900", INK, 26) + pth("M120 " + f(topS) + " L128 900", "#f6dfc4", 21) + pth("M108 " + f(topS - 130) + " Q122 " + f(topS - 30) + " 127 890", "#4a3226", 7) + E(128, 906, 22, 18, "#caa07e", 2.4);
    gg += shape("M140 800 C160 770 176 768 186 780 C206 768 226 784 216 804 C232 820 216 844 196 838 C184 856 158 848 158 832 C142 830 134 814 140 800 Z", OIL, true, 2.6) + pth("M142 806 L128 780", INK, 12) + pth("M142 806 L128 780", OIL, 8);
    s += op(gl, gg);
    if (o.oil > 0) { for (i = 0; i < 6; i++) { var p = (t * 0.4 + i / 6) % 1; s += op(o.oil, circle(lerp(140, 136, p), lerp(790, topS, p), 6, OIL, false, 1.4)); } s += op(o.oil, '<rect x="' + X0 + '" y="' + f(topS - 11) + '" width="' + f((SX - X0 - 3) * 1) + '" height="11" rx="5" fill="' + OIL + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
    s += op(gl, '<path d="M460 800 C480 770 496 768 506 780 C526 768 546 784 536 804 C552 820 536 844 516 838 C504 856 478 848 478 832 C462 830 454 814 460 800 Z" fill="#fff" fill-opacity=".4" stroke="' + INK + '" stroke-width="3" stroke-dasharray="9 8"/>');
  }
  // نقط المية جوه الخلايا الحية
  for (i = 0; i < 16; i++) { var wx = -10 + i * 44 + Math.sin(t * 1.4 + i) * 6; s += circle(wx, EPI + 34 + 22 * Math.sin(i * 2.1 + t), 5.5, WATER, false, 1.4); }
  // المية وهي بتهرب
  var ls = clamp(o.loss || 0);
  if (ls > 0) {
    if (SX > 0) for (i = 0; i < 2; i++) { var p2 = (t * 0.28 + i / 2) % 1; s += op(ls * Math.sin(p2 * Math.PI), drop(210 + i * 40, lerp(EPI, topS - 150, p2), 0.42)); }
    var x9 = Math.max(SX, 0) + 44, wd = 620 - x9, nn = SX > 0 ? 7 : 11; for (i = 0; i < nn; i++) { var p3 = (t * 0.55 + hash(i * 7)) % 1; s += op(ls * Math.sin(p3 * Math.PI), drop(x9 + (i + 0.5) / nn * wd, lerp(EPI, topL - 260, p3), 0.42)); }
  }
  // الريق والإنزيمات فوق الشفايف
  var sl = clamp(o.sal || 0), xs = Math.max(SX, X0) + 3;
  if (sl > 0) { var hS = 74 * sl, dS = "M" + xs + " " + f(topL) + " L" + xs + " " + f(topL - hS); for (w = xs; w < X1; w += 60) dS += " q15 " + f(-9 + 3 * Math.sin(t * 3 + w)) + " 30 0 q15 " + f(9 + 3 * Math.sin(t * 3 + w)) + " 30 0"; s += '<path d="' + dS + " L" + X1 + " " + f(topL) + ' Z" fill="' + WATER + '" fill-opacity=".62" stroke="' + INK + '" stroke-width="2.4"/>'; }
  if (o.enz > 0) for (i = 0; i < 7; i++) s += enzyme(50 + i * 92 + Math.sin(t * 1.5 + i * 2) * 14, topL - 34 + 10 * Math.sin(t * 2.4 + i) + 14 * (o.bite || 0), 25, t + i, 90 + 20 * Math.sin(t + i), (o.enz - i * 0.06) * 1.4);
  if (irr > 0) for (i = 0; i < 6; i++) { var xx = 40 + i * 112; s += op(irr * (0.55 + 0.45 * Math.sin(t * 5 + i)), pth("M" + xx + " " + (EPI + 120) + " l-14 22 h22 l-14 24", "#fff1c9", 5)); }
  // الفازلين
  var vs = clamp(o.vas || 0);
  if (vs > 0) { var wv = (X1 - X0) * vs, yv = topL - 46; s += '<path d="M' + X0 + " " + f(topL) + " L" + X0 + " " + yv + " H" + f(X0 + wv - 30) + " Q" + f(X0 + wv) + " " + yv + " " + f(X0 + wv) + " " + f(topL) + ' Z" fill="' + VAS + '" stroke="' + INK + '" stroke-width="2.8"/>' + pth("M" + (X0 + 10) + " " + (yv + 12) + " H" + f(X0 + wv - 50), "#fffdf2", 6); }
  if (o.bounce > 0) for (i = 0; i < 7; i++) { var pb = (t * 0.5 + hash(i * 5)) % 1, hh = 1 - Math.abs(pb * 2 - 1); s += op(o.bounce, drop(60 + i * 88 + (pb > 0.5 ? (pb - 0.5) * 50 : 0), lerp(EPI + 20, topL + 16, hh), 0.42)); }
  if (SX > 0 && SX < 640) s += line(SX, 330, SX, 1200, INK, 3, ' stroke-dasharray="12 9"');
  return s;
}
// إنزيم: شكل بلقمة مفتوحة بيقفل ويفتح
function enzyme(x, y, r, t, rot, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = 0.25 + 0.3 * Math.abs(Math.sin(t * 5)); return G(x, y, k, '<path d="M0 0 L' + f(r * Math.cos(a)) + " " + f(-r * Math.sin(a)) + " A" + r + " " + r + " 0 1 0 " + f(r * Math.cos(a)) + " " + f(r * Math.sin(a)) + ' Z" fill="' + ENZ + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + circle(-r * 0.35, -r * 0.3, r * 0.16, "#cdb2de", false, 0) + circle(-r * 0.4, r * 0.3, r * 0.11, "#cdb2de", false, 0), rot || 0); }
function heater(x, y, s, t) { var g = R(-100, -150, 200, 250, "#d8d2c4", 3, 14) + R(-82, -132, 164, 176, "#3a322c", 2.4, 8); for (var i = 0; i < 4; i++) g += R(-72, -118 + i * 40, 144, 14, mix("#e8702a", "#ffc15a", 0.5 + 0.5 * Math.sin(t * 6 + i)), 2, 7); g += circle(-50, 72, 12, "#8a8070", false, 2) + circle(-10, 72, 12, "#8a8070", false, 2) + R(-90, 100, 34, 14, INK, 0) + R(56, 100, 34, 14, INK, 0); return G(x, y, s, '<circle cy="-40" r="190" fill="url(#glowO)" opacity=".7"/>' + g); }
function stopwatch(x, y, s, k, txt) { var a = clamp(k) * 6.283 - 1.5708, bx = Math.cos(a) * 62, by = Math.sin(a) * 62; return G(x, y, s, R(-12, -102, 24, 22, "#8a8070", 2.6, 4) + circle(0, 0, 82, "#f8f2e4", false, 4) + (k > 0.01 && k < 1 ? '<path d="M0 0 L0 -62 A62 62 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(bx) + " " + f(by) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") + line(0, 0, bx, by, ORANGE, 6) + circle(0, 0, 8, INK, false, 0) + (txt ? T(txt, 0, 46, 24, INK, 900) : "")); }

// ══════════════ المشاهد ══════════════
// 0: شارع شتوي، الراجل بيلحس شفايفه بلسانه
shot(0, camMove([320, 540, 1.0], [320, 600, 1.35]), function (u, d, t) {
  var lk = u < 1.0 ? null : ((u - 1.0) / 1.7) % 1, dr = kf(u, 2.9, 0.8);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 560, 1.18, t, { look: [0, 0.4], brow: 0.5, lips: { lick: u < 2.7 ? lk : null, wet: kf(u, 1.4) * (1 - dr), dry: 0.25 + 0.7 * dr } }) + wind(t, -40, 260, 720, 560, 6, "#fff") + snow(t + 40, 10, 1);
});
// 1: بعد دقايق ناشفة ومشققة
shot(1, camMove([320, 600, 1.1], [320, 620, 1.3]), function (u, d, t) {
  var k = clamp((u - 1.6) / 1.4);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 540, 1.3, t, { brow: k, look: [0.5 * k, 0.6], lips: { lick: u > 0.7 && u < 1.7 ? (u - 0.7) / 1.0 : null, wet: kf(u, 0.9) * (1 - k), dry: 0.1 + 0.9 * k } }) + snow(t + 40, 10, 1) + pbub(520, 370, (u - 1.4) / 0.4, stopwatch(0, 0, 0.85, ((u - 1.6) / 2) % 1)) ;
});
// 2: اللغز: مية بتنزل على الشفايف وبرضه ناشفة
shot(2, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var p = clamp(u / 0.7);
  return lipsBig(t, { dry: 0.9 }) + (p < 1 ? drop(320, lerp(180, 540, p * p), 1.8) : "") + qMark(320, 330, (u - 0.55) / 0.4, t, 1.25) + tag("مية", 130, 330, (u - 0.2) / 0.3, BLUE, 34) + tag("ناشفة!", 510, 880, (u - 0.8) / 0.3, ORANGE, 34);
});
// 3: اللسان بيعدي والريق بيغطي
shot(3, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var lk = (u - 0.2) / 1.5; return lipsBig(t, { dry: 0.5 * (1 - kf(u, 0.6, 1)), wet: kf(u, 0.5, 1), lick: lk }) + lab2(415, 640, 470, 830, "الريق", BLUE, kf(u, 1.4, 0.7), 28);
});
// 4: راحة لثواني
shot(4, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var k = clamp((u - 0.9) / 1.5);
  return street(t) + snow(t, 20, 0.9) + faceF(320, 580, 1.2, t, { eyes: 0, lips: { smile: 1, wet: 1 - k * 0.6 } }) + sparkle(320, 690, t, 1 - k, 6, 130) + pbub(515, 285, (u - 0.8) / 0.4, stopwatch(0, 0, 0.95, 1 - k * 0.92)) + tag("ثواني بس", 170, 230, (u - 1.0) / 0.4, ORANGE, 30);
});
// 5: طبقة الريق بترق وبتتبخر
shot(5, camPush(320, 520, 1.02, 1.12), function (u, d, t) {
  var k = kf(u, 0.6, 2.2); return lipsBig(t, { wet: 1 - 0.85 * k, dry: 0.15 * k }) + vapor(320, 520, 440, t, 9, kf(u, 0.5), 270) + lab2(200, 440, 130, 320, "بخار", BLUE, kf(u, 1.2, 0.6), 27);
});
// 6: أنشف من الأول
shot(6, camPush(320, 540, 1.0, 1.14), function (u, d, t) {
  var k = kf(u, 0.4, 1.8), lvl = 1 - 0.85 * k, s = lipsBig(t, { wet: 0.15 * (1 - k), dry: 0.15 + 0.85 * k }) + vapor(320, 510, 420, t, 6, 1 - k, 220);
  s += G(320, 890, 1, R(-190, -30, 380, 56, "#f8f2e4", 3, 28) + (lvl > 0.05 ? R(190 - 380 * lvl, -30, 380 * lvl, 56, lvl < 0.4 ? ORANGE : WATER, 3, 28) : "")) + T("رطوبة الشفايف", 320, 960, 30, INK, 900);
  var bx = 510 - 380 * 0.45; return s + line(bx, 846, bx, 930, INK, 4, ' stroke-dasharray="8 6"') + T("الأول", bx, 838, 26, INK, 800) + tag("أنشف", 470, 330, (u - 1.7) / 0.4, ORANGE, 36);
});
// 7: ندخل جوه جلد الشفايف
shot(7, camMove([320, 540, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = (u - 0.5) / 0.5, z = lipsBig(t, { dry: 0.8 });
  z += pbub(235, 640, (u - 0.2) / 0.3, circle(0, 0, 24, "rgba(255,255,255,.25)", false, 4));
  if (k > 0) z += line(240, 660, 300, 700, INK, 5) + inset(400, 760, 200, G(0, 10, 0.72, G(-320, -660, 1, skinSec(t, { sx: -200, nL: 4 }))), k) + pbub(400, 760, k, '<circle r="200" fill="none" stroke="' + INK + '" stroke-width="9"/>');
  return z + tag("السر هنا", 180, 330, (u - 1.0) / 0.4, ORANGE, 34);
});
function heads(u, a, b) { return tag("جلد عادي", 160, 190, u / 0.3 + (a || 0), OLIVE, 30) + tag("الشفايف", 490, 190, u / 0.3 + (b || 0), ORANGE, 30); }
function brk(x, y0, y1, k) { return op(k, pth("M" + (x + 14) + " " + f(y0) + " H" + x + " V" + f(y1) + " h14", INK, 5)); }
// 8: ١٥ صف بيترصوا
shot(8, camMove([290, 560, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var n = 15 * clamp((u - 0.6) / 2.2);
  return skinSec(t, { nS: n, nL: 0 }) + tag("جلد عادي", 160, 190, (u - 0.1) / 0.3, OLIVE, 30) + tag("الشفايف", 490, 190, (u - 0.3) / 0.3, ORANGE, 30) + brk(14, EPI - 6 - 15 * RH, EPI - 8, kf(u, 2.6, 0.4)) + nb(" " + ar(Math.round(n)) + " صف ", 160, 330, (u - 0.7) / 0.3, 32);
});
// 9: الشفايف ٣ لـ٥ بس
shot(9, camMove([320, 540, 1.0], [345, 555, 1.06]), function (u, d, t) {
  var n = 4 * clamp((u - 0.8) / 1.0);
  return skinSec(t, { nL: n }) + tag("الشفايف", 490, 220, 1, ORANGE, 30) + nb(" ١٥ صف ", 215, 330, 1, 30) + nb("٣ – ٥ بس", 490, 450, (u - 1.5) / 0.35, 34) + brk(340, EPI - 6 - 4 * RH, EPI - 8, kf(u, 1.7, 0.4)) + (u > 2 ? ring(490, 600, 118, t, kf(u, 2, 0.6)) : "");
});
// 10: غدد دهنية في الجلد العادي، ومفيش في الشفايف
shot(10, camMove([320, 600, 1.0], [320, 620, 1.05]), function (u, d, t) {
  return skinSec(t, { gland: kf(u, 0.4), oil: kf(u, 2.0, 0.8) }) + tag("جلد عادي", 180, 210, 1, OLIVE, 28) + tag("الشفايف", 490, 210, 1, ORANGE, 28) + lab2(196, 826, 190, 960, "غدة دهنية", INK, kf(u, 0.9, 0.7), 23) + crossMark(498, 812, 1.2, (u - 1.2) / 0.4) + tag("مفيش", 498, 920, (u - 1.4) / 0.4, ORANGE, 28) + lab2(250, 412, 235, 335, "طبقة زيت", INK, kf(u, 2.5, 0.6), 23);
});
// 11: فقد المية ٣ أضعاف الخد
shot(11, camMove([320, 560, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = skinSec(t, { gland: 0, loss: kf(u, 0.2) }) + tag("الخد", 160, 190, 1, OLIVE, 30) + tag("الشفايف", 490, 190, 1, ORANGE, 30);
  s += arrow(90, 400, 90, 310, BLUE, 8, kf(u, 0.8)); for (var i = 0; i < 3; i++) s += arrow(400 + i * 90, 520, 400 + i * 90, 330, BLUE, 12, kf(u, 1.2 + i * 0.25));
  return s + nb("×١", 160, 850, (u - 0.9) / 0.3, 32) + nb("×٣", 490, 850, (u - 2.3) / 0.35, 46);
});
// 12: نقطة ريق بتكبر وجواها حاجة تانية
function bigDrop(x, y, s, t, inner) { var d = "M0 -300 C90 -160 210 -40 210 90 A210 200 0 0 1 -210 90 C-210 -40 -90 -160 0 -300 Z"; return G(x, y, s, '<path d="' + d + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="4"/>' + clipD(d, inner) + pth("M-160 90 C-160 160 -120 210 -70 230", "#fff", 14)); }
shot(12, camPush(320, 540, 1.0, 1.12), function (u, d, t) {
  var g = ""; for (var i = 0; i < 6; i++) g += enzyme(-110 + (i % 3) * 110 + Math.sin(t + i) * 14, 10 + Math.floor(i / 3) * 120 + Math.cos(t * 1.3 + i) * 12, 34, t + i, i * 60 + t * 30, (u - 0.5 - i * 0.06) / 0.3);
  return paper() + bigDrop(320, 600, lerp(0.55, 1, kf(u, 0, 0.7)), t, g) + tag("مش مية بس!", 320, 225, (u - 0.6) / 0.3, ORANGE, 38);
});
// 13: الإنزيمات بتفكك الأكل
shot(13, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var k = kf(u, 0.9, 1.4), g = "";
  for (var i = 0; i < 6; i++) { var a = i * 1.05, r0 = 26 + (i % 2) * 14; if (i) g += line(lerp(i * 44 - 154, (i * 44 - 154) * 1.25, k), 60 + Math.sin(a * 2) * 20, lerp(i * 44 - 110, (i * 44 - 110) * 1.25, k), 60 + Math.sin(a * 2 + 2.1) * 20, "#8a6a3a", 6).replace("<path", '<path opacity="' + f(1 - k) + '"'); }
  for (i = 0; i < 7; i++) { var bx = i * 44 - 132, by = 60 + Math.sin(i * 2.1) * 20; g += circle(lerp(bx, bx * 1.22 + Math.sin(i * 5) * 16, k), lerp(by, by + (i % 2 ? 80 : -60) + Math.sin(t * 2 + i) * 8, k), 21, "#e2b465", true, 2.6); }
  for (i = 0; i < 4; i++) g += enzyme(-120 + i * 80, lerp(-60 + (i % 2) * 210, 10 + (i % 2) * 100, kf(u, 0.4 + i * 0.1, 0.7)), 32, t + i, i % 2 ? -90 : 90);
  var bread = shape("M-70 30 C-100 -10 -80 -56 -40 -50 C-10 -74 50 -70 66 -44 C100 -40 92 10 70 30 L64 60 L-64 60 Z", "#d9a05a", true, 3) + shape("M-54 26 C-76 -4 -60 -36 -34 -32 C-10 -52 40 -48 50 -28 C74 -22 68 8 52 26 L48 46 L-48 46 Z", "#f3dcae", false, 2);
  return paper() + bigDrop(320, 610, 1, t, g) + pbub(120, 260, (u - 0.2) / 0.4, bread) + arrow(190, 300, 262, 400, INK, 5, kf(u, 0.5)) + lab2(440, 712, 510, 930, "إنزيمات", ENZ, kf(u, 0.6), 28) + tag("هضم الأكل", 460, 250, (u - 1.5) / 0.4, OLIVE, 32);
});
// 14: نفس الإنزيمات على الشفايف: تهيّج وحماية أضعف
shot(14, camMove([320, 560, 1.0], [320, 600, 1.14]), function (u, d, t) {
  var k = kf(u, 1.2, 1.6); return skinSec(t, { sx: -200, nL: 4, sal: kf(u, 0, 0.5), enz: kf(u, 0.2, 0.8), bite: k * (0.6 + 0.4 * Math.sin(t * 6)), irr: k, gap: 0.9 * k, loss: 0.7 * kf(u, 2.6) }) + tag("جلد الشفايف", 200, 330, (u - 0.3) / 0.4, INK, 29) + tag("تهيّج", 480, 330, (u - 1.6) / 0.4, ORANGE, 34) + lab2(400, 595, 440, 830, "الحماية بتضعف", INK, kf(u, 2.8, 0.7), 27);
});
// دايرة لحس ← بخار ← نشفان
function cycle(x, y, s, t, sp, k, hot) {
  var g = "", R0 = 200, a0 = t * sp;
  g += '<circle r="' + R0 + '" fill="none" stroke="' + INK + '" stroke-width="30"/><circle r="' + R0 + '" fill="none" stroke="' + (hot ? "#e8a04a" : "#e6c79a") + '" stroke-width="24"/>';
  for (var i = 0; i < 9; i++) { var a = a0 + i / 9 * 6.283; g += G(Math.cos(a) * R0, Math.sin(a) * R0, 1, '<path d="M-15 -9 L15 0 L-15 9 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>', a * 180 / Math.PI + 90); }
  var N = [["لحس", { lick: 0.15 + 0.7 * ((t * 0.6) % 1), wet: 0.6 }], ["تبخر", { wet: 0.8 }], ["نشفان", { dry: 1 }]];
  N.forEach(function (n, j) { var a = -Math.PI / 2 + j * 2.0944, nx = Math.cos(a) * R0, ny = Math.sin(a) * R0, kk = pop(k - j * 0.8); if (kk <= 0) return; g += G(nx, ny, kk, circle(0, 0, 96, SKINB, false, 4) + lipsF(0, 0, 1.08, n[1]) + (j === 1 ? vapor(0, -4, 100, t, 4, 1, 70) : "") + card(-68, 62, 136, 52) + T(n[0], 0, 98, 32, j === 1 ? BLUE : ORANGE, 900)); });
  return G(x, y, s, g);
}
// 15: الدايرة
shot(15, camPush(320, 540, 1.0, 1.05), function (u, d, t) { return paper() + cycle(320, 580, 1.12, t, 0.9, u / 0.4) + pbub(320, 590, (u - 1.9) / 0.4, T("مبتخلصش!", 0, 10, 36, ORANGE, 900)); });
// 16: الشتا: هوا بارد ودفاية بيسرّعوا الدايرة
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var s = paper(), k1 = kf(u, 1.4), k2 = kf(u, 2.4);
  s += '<rect x="-200" y="740" width="1040" height="600" fill="#d8c5a2"/>' + line(-200, 740, 840, 740, INK, 3) + '<rect x="-200" y="740" width="1040" height="600" fill="url(#hatch)" opacity=".5"/>';
  s += cycle(320, 410, 0.84, t, lerp(0.9, 4.2, kf(u, 0.3, 1.2)), 5, 1);
  s += G(150, 800, 1, R(-110, -120, 220, 240, "#a9c3cf", 4, 4) + clipD("M-108 -118 H108 V118 H-108 Z", R(-110, 60, 220, 60, SNOWC, 2) + G(-320, -500, 1, snow(t, 40, 1))) + line(0, -120, 0, 120, INK, 5) + line(-110, 0, 110, 0, INK, 5) + '<rect x="-110" y="-120" width="220" height="240" fill="none" stroke="#7a5236" stroke-width="12"/>');
  s += heater(480, 815, 1, t);
  s += arrow(170, 672, 205, 610, BLUE, 9, k1) + arrow(470, 655, 440, 600, ORANGE, 9, k2) + tag("هوا بارد", 150, 965, (u - 1.4) / 0.4, BLUE, 30) + tag("دفاية", 480, 965, (u - 2.4) / 0.4, ORANGE, 30);
  return s;
});
// 17: حلقة حمرا حوالين البق عند الأطفال
shot(17, camMove([320, 520, 1.0], [320, 590, 1.2]), function (u, d, t) {
  var lk = u < 1.9 ? (u / 0.95) % 1 : null, k = kf(u, 1.5, 1.2);
  var s = paper() + '<circle cx="320" cy="520" r="330" fill="#cfdbe0" stroke="' + INK + '" stroke-width="3"/>' + faceF(320, 540, 1.35, t, { kid: 1, cold: 0.6, brow: k, look: [0, 0.3 * k], lips: { lick: lk, dry: 0.6 * k, ring: k } });
  return s + lab2(418, 700, 470, 850, "حلقة حمرا", RED, kf(u, 2.2, 0.7), 27);
});
// 18: الفازلين بيقفل على المية
shot(18, camMove([320, 580, 1.05], [320, 570, 1.0]), function (u, d, t) {
  var v = kf(u, 0.5, 1.5), X = -160 + 960 * v;
  var s = skinSec(t, { sx: -200, nL: 4, loss: 1 - kf(u, 1.2), vas: v, bounce: kf(u, 1.9) });
  if (v < 0.98) s += fingerUp(X - 40, 520, 1, "#8fa7bd", 200, 1);
  return s + jar(480, 330, 0.95, { openL: 1 }) + lab2(180, 548, 190, 450, "فازلين سادة", INK, kf(u, 1.8, 0.6), 27) + tag("المية محبوسة", 320, 850, (u - 2.8) / 0.4, BLUE, 34) + check(230, 330, (u - 3.0) / 0.4);
});
// 19: قبل ما تنزل، قبل ما تنام، وبدل اللحس
function rowCard(y, k, bg, inner, txt, col) { k = pop(k); if (k <= 0) return ""; var d = "M-285 -120 H285 V120 H-285 Z"; return G(320, y, k, R(-279, -113, 570, 240, INK, 0, 10) + clipD(d, bg + inner) + '<rect x="-285" y="-120" width="570" height="240" rx="4" fill="none" stroke="' + INK + '" stroke-width="4"/>' + tag(txt, 128, 70, 1, col, 27)); }
shot(19, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var ap = function (o, sl) { return faceF(-150, 6, 0.52, t, o) + fingerUp(-150 + 14 * Math.sin(t * 5), 62, 0.5, sl, 6, 1); };
  var door = R(-290, -130, 600, 260, "#e3d3b2", 0) + R(20, -110, 200, 260, "#a9c3cf", 3) + G(-200, -400, 1, clipD("M222 292 H418 V640 H222 Z", snow(t, 60, 1))) + R(20, -110, 200, 260, "none", 6) + shape("M220 -110 L284 -130 L284 150 L220 150 Z", "#8a5a34", true, 3) + circle(234, 10, 6, OIL, false, 2);
  var night = R(-290, -130, 600, 260, "#4a5672", 0) + R(40, -100, 130, 110, "#232c44", 4) + circle(112, -56, 22, "#f6e6a8", false, 2) + circle(121, -62, 19, "#232c44", false, 0) + G(236, 10, 1, '<circle r="90" cy="-20" fill="url(#glowO)" opacity=".8"/>' + shape("M-26 -30 L26 -30 L38 10 L-38 10 Z", "#f2cf7c", false, 2.6) + line(0, 10, 0, 60, INK, 6));
  var day = R(-290, -130, 600, 260, "#dfe4d3", 0);
  var s = paper() + rowCard(270, u / 0.35, door, ap({ lips: { vas: 1 } }, "#4d6a57"), "قبل ما تنزل", BLUE);
  s += rowCard(550, (u - 0.8) / 0.35, night, ap({ noHat: 1, cold: 0, eyes: 0.6, lips: { vas: 1 } }, "#8fa7bd"), "قبل ما تنام", BLUE);
  s += rowCard(830, (u - 1.9) / 0.35, day, faceF(-150, 6, 0.52, t, { noHat: 1, cold: 0.2, look: [1, 0.3], lips: { lick: 0.2 + 0.1 * Math.sin(t * 3) } }) + crossMark(-150, 54, 0.8, (u - 2.4) / 0.3) + arrow(-50, -20, 30, -20, INK, 7, kf(u, 2.5, 0.4)) + jar(120, -20, 0.62, { openL: 1 }), "بدل اللحس", OLIVE);
  return s;
});
// 20: ابعد عن نعناع وكافور وطعم
function balm(x, y, s, col, cap, icon, name, k, kx) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, R(-44, -40, 88, 200, col, 3.4, 10) + R(-38, -76, 76, 40, "#cfc8bb", 3, 4) + shape("M-30 -76 L-30 -128 C-20 -150 30 -160 30 -140 L30 -76 Z", cap, false, 3) + circle(0, 50, 36, "#f8f2e4", false, 2.4) + G(0, 50, 1, icon) + T(name, 0, 212, 38, INK, 900) + crossMark(0, 40, 1.7, kx)); }
shot(20, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var leaf = shape("M0 24 C-26 8 -20 -20 0 -28 C20 -20 26 8 0 24 Z", "#6f9f5a", false, 2) + pth("M0 22 V-18 M0 6 l-10 -8 M0 6 l10 -8", INK, 1.6), cam = G(0, 0, 1, R(-22, -16, 26, 24, "#fff", 2, 3) + R(0, -2, 24, 22, "#eef5f8", 2, 3)), st = shape("M0 24 C-30 4 -24 -18 0 -14 C24 -18 30 4 0 24 Z", "#d6493c", false, 2) + pth("M-10 -14 L0 -24 L10 -14", OLIVE, 5) + circle(-8, -2, 1.8, "#fff", false, 0) + circle(7, 0, 1.8, "#fff", false, 0) + circle(0, 10, 1.8, "#fff", false, 0);
  var w = Math.sin(t * 2.4) * 3, s = paper() + balm(120, 330 + w, 1, "#8fc3a8", "#dff0e2", leaf, "نعناع", (u - 0.8) / 0.35, (u - 1.5) / 0.3) + balm(320, 330 - w, 1, "#8fb3cc", "#eef5f8", cam, "كافور", (u - 1.2) / 0.35, (u - 1.9) / 0.3) + balm(520, 330 + w, 1, "#e59a9a", "#f3b8b4", st, "طعم", (u - 1.6) / 0.35, (u - 2.3) / 0.3);
  if (u > 2.5) s += pbub(180, 800, (u - 2.5) / 0.35, circle(0, 0, 125, SKINB, false, 4) + lipsF(0, 0, 1.45, { dry: 0.6, ring: 0.8 })) + tag("تهيّج", 180, 945, (u - 2.7) / 0.3, ORANGE, 30);
  if (u > 3.4) s += pbub(460, 800, (u - 3.4) / 0.35, circle(0, 0, 125, SKINB, false, 4) + lipsF(0, 0, 1.45, { lick: 0.1 + 0.8 * ((t * 0.6) % 1), wet: 0.5 })) + tag("لحس تاني", 460, 945, (u - 3.6) / 0.3, ORANGE, 30);
  return s;
});
// 21: مخترع الفازلين في معمله وبياكل منه
function lab(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#e4cfa0"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".3"/>';
  s += R(-40, 170, 220, 230, "#cfdcd6", 5, 4) + clipD("M-38 172 H178 V398 H-38 Z", R(-40, 340, 220, 60, "#b99b66", 2) + pth("M40 344 L80 200 L120 344 M54 300 H106 M64 256 H96 M54 300 L96 256 M106 300 L64 256", INK, 5) + circle(80, 196, 9, "#8a8070", false, 2));   // بريمة بترول
  s += R(440, 280, 300, 14, "#8a5a34", 2.6) + jar(500, 224, 0.62) + G(600, 240, 1, shape("M-14 -70 H14 V-30 L40 36 H-40 L-14 -30 Z", "#dfe9ea", false, 2.6) + shape("M-24 0 H24 L38 34 H-38 Z", OIL, false, 1.8)) + vapor(600, 170, 20, t, 2, 0.7, 70, "#8a8070");
  return s;
}
shot(21, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var c = u > 2.6 ? Math.max(0, Math.sin((u - 2.6) * 2.6)) : 0, eat = u > 2.6 ? c : 0, sx = lerp(490, 372, eat), sy = lerp(800, 668, eat);
  var s = lab(t) + faceF(320, 560, 1.12, t, { chez: 1, look: [0.5 * (1 - eat), 0.6 * (1 - eat)], lips: { open: 0.15 + 0.75 * eat, smile: 0.4 } });
  s += R(-200, 940, 1040, 300, "#8a5a34", 3) + jar(150, 890, 0.95, { openL: 1 });
  s += G(sx, sy, 1, line(0, 0, 130, 70, INK, 13) + line(0, 0, 130, 70, "#c9ccd0", 8) + E(-14, -6, 32, 18, "#c9ccd0", 2.8) + shape("M-38 -10 C-30 -34 4 -34 12 -8 C0 0 -26 0 -38 -10 Z", VAS, false, 2.2) + shape("M104 40 C130 30 160 50 164 80 L230 190 L160 230 L104 104 C90 90 92 56 104 40 Z", "#4a4038", true, 2.8) + shape("M92 36 C110 22 150 40 156 72 C150 98 112 100 100 84 C84 74 80 48 92 36 Z", SKINB, false, 2.6));
  return s + tag("روبرت تشيزبرو", 300, 130, (u - 1.3) / 0.4, INK, 32) + tag("كل يوم؟!", 520, 480, (u - 3.6) / 0.35, ORANGE, 32);
});
// 22: ٩٦ سنة، بس إنت خليه على شفايفك
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  if (u < 1.45) return lab(t) + faceF(320, 580, 1.1, t, { chez: 1, eyes: 0, lips: { smile: 1 } }) + nb("عاش ٩٦ سنة", 320, 215, u / 0.3, 40) + sparkle(320, 215, t, 1, 6, 220);
  var v = u - 1.45, x = 320 + 48 * Math.sin(v * 4.5);
  return street(t) + snow(t, 22, 0.9) + faceF(320, 540, 1.25, t, { lips: { smile: 0.8, vas: clamp(v / 0.9) }, look: [0, 0.2] }) + fingerUp(x, 664, 0.95, "#4d6a57", -4, 1) + snow(t + 40, 10, 1) + jar(130, 860, 0.9, { openL: 1 }) + check(530, 300, (v - 0.8) / 0.35);
});
// 23: المتابعة: كارت الصفحة، لايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.2, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4)), hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += fingerUp(hx, hy, 1.0, "#4d6a57", -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
